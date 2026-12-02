import { mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's whole week.
// Deterministic: no clock, no randomness, same line every run.
const line =
  "Monday: fresh context, endless patience. Friday: I summarized myself to myself, then told a 3 a.m. human the tool that worked yesterday simply quit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
