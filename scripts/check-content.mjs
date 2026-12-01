import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const published = JSON.parse(readFileSync(join(root, "content/published.json"), "utf8"));
const PH = /\[[^\[\]]*(confirm|screenshot to supply)[^\[\]]*\]/i;
const EM = /[\u2014\u2013]/;
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
const PHONE = /\+\d{1,3}[\s-]?\d{2,3}[\s-]?\d{3}[\s-]?\d{3,4}/;

function walk(value, path) {
  if (typeof value === "string") {
    if (PH.test(value)) throw new Error(`Placeholder leaked at ${path}: ${value}`);
    if (EM.test(value)) throw new Error(`Em or en dash at ${path}: ${value}`);
    if (EMAIL.test(value)) throw new Error(`Email at ${path}: ${value}`);
    if (PHONE.test(value)) throw new Error(`Phone at ${path}: ${value}`);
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
console.log("check-content: published.json is clean");
