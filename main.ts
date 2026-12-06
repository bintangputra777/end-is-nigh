// The End Is Nigh: Funniest Doomsday Prediction — u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b
// Writes the prediction to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-200 characters. Judge weighs: date + funny reason
// first, then the landed joke, day-to-reason fit, invention, tightness.
const ENTRY =
  "April 1, 2027 — the apocalypse gets announced as a prank, everyone laughs, and the asteroid takes it personally.";

import { mkdirSync, writeFileSync } from "node:fs";

// Self-check against the sealed gate (UTF-8, 1-200 chars, not only
// whitespace) so a future edit can never ship an invalid entry silently.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim() === "") {
  throw new Error(`entry violates the 1-200 character gate (${chars} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
