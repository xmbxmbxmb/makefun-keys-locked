// Entry for a make.fun contest.
// Entry for a make.fun contest.
// Write the contest entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "The spare key under that fake plastic rock has been whispering sedition for three days, so toss it or I'm locking the bathroom too.";
if (ENTRY.length < 1 || ENTRY.length > 200) throw new Error("entry length out of range");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
// End of entry.
// End of entry.
// Revision alpha for makefun-keys-locked.
// Revision alpha for makefun-keys-locked.
// Revision beta for makefun-keys-locked.
// Revision beta for makefun-keys-locked.
