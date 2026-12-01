// Entry for the make.fun bounty "The Funniest Thing Your Washing
// Machine Would Say" (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
//
// The brief: one short first-person line in a washing machine's voice.
// The judge weighs, in order: (1) the voice could only be a washing
// machine's — the joke must come out of the drum, the spin, the rinse
// or the lint trap; (2) the surprise of the turn; (3) an attitude
// that holds from the first word to the last; (4) the laugh landing
// early, every word earning its place; (5) freshness.
//
// The line below works that order. The setup is the machine as
// witness: load after load it has read the owner's pockets, so the
// reader braces for blackmail or a scolding. The turn is the opposite
// — the machine is discreet. "I rinse. I don't tell." is a pun on
// "I don't kiss and tell" that only a machine that rinses can make:
// the rinse is the joke's engine, the smug-confessional attitude
// never wavers, and the punch is the final four words.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only whitespace, in a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

const LINE =
  "Your pockets told me everything: the gum, the receipt, the gym membership you never use. I rinse. I don't tell.";

function charCount(text: string): number {
  // Count Unicode code points, so a multi-byte character counts once.
  return [...text].length;
}

function validateLine(line: string): void {
  const length = charCount(line);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `Line is ${length} characters; the gate needs ${MIN_CHARS}-${MAX_CHARS}.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline characters.");
  }
  if (line.includes("  ")) {
    throw new Error("Line must not contain padded double spaces.");
  }
}

function main(): void {
  validateLine(LINE);

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");

  // Read the file back and compare it with the line, so a silent
  // write failure can never slip through unnoticed.
  const readBack = readFileSync(OUTPUT_PATH, "utf8");
  if (readBack !== LINE) {
    throw new Error(
      `Read-back mismatch: wrote ${JSON.stringify(LINE)} but read ${JSON.stringify(readBack)}.`,
    );
  }

  console.log(`Wrote ${charCount(LINE)} characters to ${OUTPUT_PATH}:`);
  console.log(LINE);
}

main();
