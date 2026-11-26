import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rejected Olympic Sports — one funny single-line sport the Olympics turned down.
// Beat 1: a weirdly specific community (212 retired postmen of Swindon).
// Beat 2: a concrete mechanism with a second number (wheelie bins, 40 mph).
// Beat 3: a consequence already in motion (the council painted the finish line).
const ENTRY =
  "The 212 retired postmen of Swindon race wheelie bins down the bypass at 40 mph, and the council has already painted the finish line.";

// Gate self-check: the sealed scorer requires /output/entry.txt to be UTF-8
// text of 1 to 200 characters, not only white space, and the brief wants a
// single line. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
