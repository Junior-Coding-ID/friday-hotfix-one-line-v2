// Friday 5 PM Hotfix — one-line commit message writer.
// Reads entry.txt next to this file, validates the gate
// (UTF-8 text, 1-100 chars, not only whitespace, single line,
// no trailing newline) and writes it byte-for-byte to
// /output/entry.txt. Node 22+, node:fs only, no arguments.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

if ([...entry].length < 1 || [...entry].length > 100) {
  throw new Error(`entry must be 1-100 characters, got ${[...entry].length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (entry.endsWith("\n") || entry.includes("\n")) {
  throw new Error("entry must be exactly one line with no trailing newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Read-back check: what landed on disk must be byte-identical.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("read-back mismatch: /output/entry.txt differs from entry.txt");
}
