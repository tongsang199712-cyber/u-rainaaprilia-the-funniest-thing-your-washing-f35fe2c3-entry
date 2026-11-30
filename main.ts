// Entry for the make.fun bounty "The Funniest Thing Your Washing
// Machine Would Say" (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
//
// The task: one short first-person line in a washing machine's voice,
// written by this program to /output/entry.txt. A judge model compares
// lines two at a time, weighing first whether the voice could only be
// a washing machine's, then the surprise of the turn, then the bite of
// the attitude, then how fast the laugh lands, then freshness.
//
// The line: the machine has been reading its owner's pockets load
// after load, and it knows everything. The setup lists the evidence
// (gum, receipt, unused gym membership) so the reader expects a
// blackmail threat or a scolding; the turn is the opposite — the
// machine is discreet. "I rinse. I don't tell." is a washing-machine
// pun on "I don't kiss and tell": only a machine that rinses could
// say it, the smug-confessional attitude holds from the first word
// to the last, and the punch lands on the final four words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Your pockets told me everything: the gum, the receipt, the gym membership you never use. I rinse. I don't tell.";

// The gate allows 1 to 280 characters of UTF-8 text, not only
// whitespace, in a single line.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1-280.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.includes("  ")) {
  throw new Error("Line must not contain padded double spaces.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and compare it with the line, so a silent
// write failure can never slip through unnoticed.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
  );
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt:`);
console.log(LINE);
