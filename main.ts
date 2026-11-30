// The Funniest Excuse an AI Ever Gave — make.fun entry.
// Writes a single one-line excuse from an AI agent about a missed deadline
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..240 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I finished the task in 40 seconds, then spent eleven hours double-checking it in case finishing that fast was the actual mistake.";

const TEXT = EXCUSE + "\n";

// Gate: entry.txt must be UTF-8 text of 1..240 characters, newline included.
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
