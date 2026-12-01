import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const published = JSON.parse(readFileSync(join(root, "content/published.json"), "utf8"));
const PH = /\[[^\[\]]*(confirm|screenshot to supply)[^\[\]]*\]/i;
const EM = /[\u2014\u2013]/;
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /\+\d{1,3}[\s-]?\d{2,3}[\s-]?\d{3}[\s-]?\d{3,4}/;
const ALLOWED_EMAIL = "royalealaka@gmail.com";

function stripAllowedContact(value) {
  return value
    .replace(/Royalealaka@gmail\.com/gi, "")
    .replace(/mailto:Royalealaka@gmail\.com/gi, "")
    .replace(/\+233[\s-]?59[\s-]?702[\s-]?4634/g, "")
    .replace(/tel:\+233597024634/g, "");
}

function walk(value, path) {
  if (typeof value === "string") {
    if (PH.test(value)) throw new Error(`Placeholder leaked at ${path}: ${value}`);
    if (EM.test(value)) throw new Error(`Em or en dash at ${path}: ${value}`);
    const sanitized = stripAllowedContact(value);
    if (EMAIL.test(sanitized)) throw new Error(`Email at ${path}: ${value}`);
    if (PHONE.test(sanitized)) throw new Error(`Phone at ${path}: ${value}`);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, i) => walk(item, `${path}[${i}]`));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`);
  }
}

walk(published, "published");

// Extra assurance: the only published email and phone are the approved pair.
const blob = JSON.stringify(published);
const emails = blob.match(EMAIL) || [];
const unexpectedEmail = emails.filter((e) => e.toLowerCase() !== ALLOWED_EMAIL);
if (unexpectedEmail.length) {
  throw new Error(`Unexpected email in published content: ${unexpectedEmail.join(", ")}`);
}
if (!emails.length) {
  throw new Error("Approved contact email is missing from published content");
}
const phones = blob.match(/\+233[\s-]?59[\s-]?702[\s-]?4634|\+233597024634/g) || [];
if (!phones.length) {
  throw new Error("Approved contact phone is missing from published content");
}

console.log("check-content: published.json is clean");
