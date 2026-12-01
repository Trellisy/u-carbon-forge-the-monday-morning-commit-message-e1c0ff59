import { mkdirSync, writeFileSync } from "node:fs";

// The Monday Morning Commit Message — one sentence, 1–200 characters,
// in the voice of a git commit message explaining why production broke
// on Monday morning. Setup: Friday's deploy passed every test.
// Payoff: it waited until Monday morning to break production —
// the break is patient, deliberate, almost personal, which is the
// reversal that makes an engineer laugh on a Monday.
const LINE =
  "fix(prod): Friday's deploy passed all tests, then waited until Monday morning to break production";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
