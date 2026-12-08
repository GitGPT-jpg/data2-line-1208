import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = "Every variable is data2 now: when something breaks, there is exactly one suspect, and I can interrogate it in milliseconds.";

if (text.length > 200) {
  throw new Error(`Entry too long: ${text.length} chars (limit 200)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
