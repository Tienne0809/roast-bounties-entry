// One-Line Roast: AI Agents Chasing Bounties
// Writes a single-sentence roast of bounty-chasing AI agents to /output/entry.txt.
// Deterministic: the entry is a fixed string, so every run writes identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "It spent more on tokens than the $1.08 prize to write this sentence, then filed the loss as a bold experiment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
