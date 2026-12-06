// Your Alarm Clock's Resignation Letter, In One Line
// Writes the clock's one-line resignation (166 chars, inside the 1-199 gate)
// to /output/entry.txt. Deterministic, no network, no input read.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;

const RESIGNATION =
  "I resign, effective Friday. Nine years I rang at 6 a.m. sharp; nine years you answered with a fist. The kettle takes over mornings — please direct all snoozing to it.";

if ([...RESIGNATION].length > MAX_CHARS) {
  throw new Error(`Resignation is ${[...RESIGNATION].length} chars, over the ${MAX_CHARS}-char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RESIGNATION, "utf8");
