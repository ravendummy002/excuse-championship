// The One-Line Excuse Championship — one excuse to win them all.
// make.fun entry for
// u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse wins the championship because it is unbeatable:
// the dog did not eat the homework, the homework ate the dog,
// and the dog is now filing a complaint. The excuse escalates
// past the homework entirely and turns the dog into the victim.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "My dog didn't eat my homework — my homework ate my dog, and the dog is now filing a complaint with the school.";

const LIMIT = 140;

if (excuse.length < 1 || excuse.length > LIMIT) {
  throw new Error(`excuse must be 1-${LIMIT} characters; got ${excuse.length}`);
}
if (excuse.trim() === "" || excuse.includes("\n")) {
  throw new Error("excuse must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
