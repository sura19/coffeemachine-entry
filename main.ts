// Coffee Machine Slow Monday — one-line excuse entry.
// Writes a single deterministic line to /output/entry.txt (Node 22, stdlib only).

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Someone descaled me Sunday, skipped the rinse, so this Monday I'm dripping slowly, in Morse code: cup one tastes like a pickle's memoir.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
