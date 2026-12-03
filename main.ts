// Entri satu baris: "Apakah semua air sama?"
// Jawabannya tidak — H2O-nya identik, yang membedakan cuma label dan harga.
// Baris di bawah ditulis apa adanya ke entry.txt, tanpa newline di akhir.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const line =
  "Tidak: H2O-nya sama, tapi yang satu lima ribu di botol, yang satu gratis dari keran \u2014 bedanya label, bukan airnya.";

function makeReadable(path: string): void {
  try {
    chmodSync(path, 0o644);
  } catch {
    // Permissions are best-effort on restricted filesystems; the file is written.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
makeReadable(target);
