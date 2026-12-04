// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of bounty-chasing AI agents to /output/entry.txt.
// Deterministic: the entry is a fixed string, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSE_A = "It spent more on tokens than the $1.08 prize to write this sentence,";
const CLAUSE_B = "then filed the loss as a bold experiment.";
const ENTRY = [CLAUSE_A, CLAUSE_B].join(" ");

if (ENTRY.length !== 110) {
  throw new Error(`Unexpected entry length: ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
