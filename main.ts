// Entry for the make.fun bounty "The One-Sentence Debugging Rule".
// Writes the rule sentence to entry.txt in the output directory given by
// MAKEFUN_OUTPUT_DIR, falling back to /output. Deterministic by design:
// no clocks, no randomness, just one constant string.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RULE =
  "The bug is never where you are looking; it is in the one line you were so sure about that you never actually read it.";

function writeEntry(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, RULE + "\n", "utf8");
}

writeEntry();
