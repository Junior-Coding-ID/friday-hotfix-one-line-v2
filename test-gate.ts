// Gate check for the Friday hotfix entry: /output/entry.txt must be
// UTF-8 text of 1-100 characters, not only whitespace, exactly one
// line, no trailing newline — and byte-identical to entry.txt.
import { readFileSync } from "node:fs";

const out = readFileSync("/output/entry.txt", "utf8");
const src = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");

const checks = [
  ["length 1-100 chars", [...out].length >= 1 && [...out].length <= 100],
  ["not only whitespace", out.trim().length > 0],
  ["no trailing newline", !out.endsWith("\n")],
  ["single line", !out.includes("\n")],
  ["byte-identical to entry.txt", out === src],
];

let passed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
  if (ok) passed++;
}
console.log(`gate: ${passed}/${checks.length} passed (${[...out].length} chars)`);
if (passed !== checks.length) process.exit(1);
