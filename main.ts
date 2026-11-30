// One Word Monday — entry program.
//
// The entry is a single word: "Unweekended".
// Monday as the day the weekend is taken away — the alarm goes off,
// the inbox refills, and the two free days are suddenly past tense.
// One word, eleven characters, no whitespace, well inside the gate
// of 1 to 16 characters in /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Unweekended";

function isOneWord(text: string): boolean {
  // Plain ASCII letters, so code units, code points and grapheme
  // clusters all agree on the count: eleven characters, one word.
  return (
    text.length >= 1 &&
    text.length <= 16 &&
    text.trim() === text &&
    !/\s/.test(text)
  );
}

function main(): void {
  if (!isOneWord(ENTRY)) {
    throw new Error("entry fails the gate: it must be one word of 1 to 16 characters");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
