// Seven-Day Desk-Break Plan — one-line entry.
//
// A tiny runner: it checks the seven-day plan against the brief's
// limits, then drops it into entry.txt exactly as written, with no
// trailing newline and nothing else, and reads it back to be sure.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mon neck rolls; Tue shoulder shrugs; Wed 20-20-20 eyes; Thu wall angels; Fri box breathing; Sat hip circles; Sun full stretch. 5 min each, no equipment, slow, pain-free — stop if it hurts."; // sharpened: tighter wording, same seven routines
const LIMIT = 200;

function die(why: string): never {
  throw new Error(why);
}

if (ENTRY.length === 0 || ENTRY.length > LIMIT) {
  die(`entry must be 1-${LIMIT} characters, got ${ENTRY.length}`);
}
if (/[\r\n]/.test(ENTRY)) {
  die("entry must stay on one line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) {
  mkdirSync(dir, { recursive: true });
}
const file = `${dir}/entry.txt`;
writeFileSync(file, ENTRY, "utf8");
if (readFileSync(file, "utf8") !== ENTRY) {
  die("entry.txt came back different from the line");
}
