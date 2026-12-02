import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Satu baris jawaban: apakah semua air sama, dan kenapa.
// Jawabannya "tidak" — rumusnya sama, nasibnya yang beda.
const LINE =
  "Tidak: H2O-nya sama, tapi yang satu habis berenang di got, yang satu habis spa di pegunungan — nasib, bukan kimia.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output folder");
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

try {
  chmodSync(entryPath, 0o644);
} catch {
  // Some filesystems do not support chmod; the file is already written.
}
