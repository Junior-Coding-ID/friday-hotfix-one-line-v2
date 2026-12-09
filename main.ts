import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const entry = readFileSync(entryPath, "utf8");

// Gate lokal bounty: 1-100 karakter, tanpa newline di dalam baris,
// tanpa spasi di awal/akhir (subjek commit harus bersih).
if (
  entry.length < 1 ||
  entry.length > 100 ||
  entry.includes("\n") ||
  entry !== entry.trim()
) {
  process.stderr.write(`gate FAIL: panjang ${entry.length} karakter\n`);
  process.exit(1);
}

process.stdout.write(entry);
