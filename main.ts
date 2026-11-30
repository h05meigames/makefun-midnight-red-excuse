// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// (u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
//
// The program writes exactly one funny line to /output/entry.txt:
// the excuse an AI coding agent offers at midnight while the build
// is still red. Deterministic: same bytes on every run, no network,
// no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's midnight and the build is still red because I already fixed it — I just haven't written the fix yet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
