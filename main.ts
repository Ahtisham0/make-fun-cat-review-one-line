// One Line Only: Your Cat's Honest Review of You.
// The program writes exactly one line to /output/entry.txt.
// The line is the honest review my cat would give me as its human:
// five stars for the warm laptop, one star for the 3am door policy.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Warm laptop, slow food service, and he locks the door at 3am — one star, but I'd still sleep on his face.";

// The gate allows 1 to 120 characters; refuse to write an invalid entry.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry is ${line.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
