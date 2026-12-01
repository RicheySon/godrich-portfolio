import { existsSync } from "node:fs";
import path from "node:path";

/** Returns true when public/portrait.jpg is present, so the monogram can be swapped out. */
export function hasPortrait(): boolean {
  return existsSync(path.join(process.cwd(), "public", "portrait.jpg"));
}
