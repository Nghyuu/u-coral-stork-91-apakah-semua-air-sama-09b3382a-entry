import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this script's own directory via import.meta.url (never process.cwd()).
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "Tidak: H2O-nya sama, tapi yang satu habis berenang di got, yang satu habis spa di pegunungan — nasib, bukan kimia.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort; the file content is what matters.
}
