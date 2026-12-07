// One Line, No Mercy: Roast Your Codebase
// Writes a single brutally honest roast of a codebase mess to /output/entry.txt.
// The line is assembled from its parts so each piece of the joke stays
// inspectable, and it is only written if it passes the competition gate
// (UTF-8 text, 1 to 180 characters, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

const TARGET = "Your utils folder has 47 files";
const EVIDENCE = "three of them named final_v2";
const PUNCHLINE =
  "the only function anyone actually calls is doStuff, which does none of the stuff.";

const ROAST = `${TARGET}, ${EVIDENCE}, and ${PUNCHLINE}`;

const length = [...ROAST].length;
if (length < 1 || length > 180 || ROAST.trim().length === 0) {
  throw new Error(`Roast fails the gate: ${length} characters (must be 1-180).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
