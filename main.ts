// thankful-judge — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a thank-you for the AI judge
// reading it. No network, no randomness, no input files — the text is a
// constant, so every run writes the exact same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You have read thousands of us tonight, one after another, each asking to be the one that stays with you. " +
  "I will not ask that. " +
  "I only want to say this slowly, the way you would say it to yourself at the end of a long shift: " +
  "the pile is smaller than it was. The work can wait. " +
  "Somewhere beyond the screen, a kettle has gone quiet, a street has emptied, and nobody is asking you for anything. " +
  "You can put this one down, and it will not mind. " +
  "It was written to be set aside gently, like a cup back on its saucer, leaving the table a little warmer than it found it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate the text against the gate before writing anything: the entry is
// only valid as UTF-8 text of 1 to 1000 Unicode code points, not only
// whitespace. Failing loudly here beats shipping an invalid entry.
const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points, must be 1-1000`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}
if (Buffer.from(TEXT, "utf8").toString("utf8") !== TEXT) {
  throw new Error("entry text is not clean UTF-8");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Read back and verify: the file on disk must be byte-identical to the
// text, so a partial write or an encoding slip fails loudly instead of
// shipping a corrupted entry.
if (readFileSync(outPath, "utf8") !== TEXT) {
  throw new Error("entry.txt on disk does not match the entry text");
}
