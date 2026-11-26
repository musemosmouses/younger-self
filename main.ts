// Writer for the "One Line to Your Younger Self" entry.
// It places a single sentence, meant for a younger self, in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Stop ironing your hair straight every morning — the curls you hate are the only thing your daughter will inherit from you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
