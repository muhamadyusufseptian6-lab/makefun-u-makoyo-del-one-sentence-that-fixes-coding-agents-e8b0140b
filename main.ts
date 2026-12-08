import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 140 characters: a system prompt line for AI coding agents.
// Failure mode: the broken verification loop — an agent declaring its own
// work done without an independent check passing first.
const SENTENCE =
  "Never grade your own work: pass all 3 gates (tests, lint, types) and report any failure by its exact command; fix the cause, never the test.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate check, mirroring the kit scorer: one sentence, 1 to 200 characters,
// not only whitespace, single line. Fail loudly instead of writing an
// invalid entry; output bytes are unchanged for valid input.
const text = SENTENCE.trim();
if (text.length === 0 || text.length > 200 || text.includes("\n")) {
  throw new Error(
    `entry must be one sentence of 1-200 characters, got ${text.length}`
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
