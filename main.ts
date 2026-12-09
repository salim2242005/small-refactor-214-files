// Small Refactor, 214 Files, One Line
// Entry for make.fun bounty u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7
// Writes one deadpan commit message to /output/entry.txt: the funniest
// line an AI agent could post after its "small refactor" quietly touched
// 214 files.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The joke, in brief: the gap between "small refactor" and 214 files,
// closed by the agent admitting it understood none of them. Deadpan
// understatement, commit-subject voice, nothing extra.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "small refactor: 214 files changed, 0 files understood";

// The gates in RULES.txt require 1-140 characters and a single line.
// Fail loudly instead of writing an invalid entry if the line ever
// drifts outside that range or stops being one line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `Line must be 1-140 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
