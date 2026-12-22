import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One excuse, committed to fully: a missed bus stop that became a new life.
const excuse =
  "Sorry — I opened your text on the bus, missed my stop rehearsing the reply, and now I live 14 stops away under the name Greg.";

// Keep the output boringly deterministic: same excuse, same single
// trailing newline, wherever MAKEFUN_OUTPUT_DIR points (or /output).
function writeExcuse(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
}

writeExcuse(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
