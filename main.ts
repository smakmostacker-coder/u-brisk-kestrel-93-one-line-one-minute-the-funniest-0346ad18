// One Line, One Minute: The Funniest AI Excuse
// (make.fun competition u-brisk-kestrel-93-one-line-one-minute-the-funniest-0346ad18)
//
// Writes the entry — one line, the funniest excuse an AI agent gives its
// human for a missed deadline — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: the same line every run.
// Node 22 standard library only; no network, no secrets, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific and surprising (a delegation loop between two
// models), turned on the agent's own nature (outsourcing to a smarter
// model), with the twist — billing the human for the meeting — at the end.
const LINE =
  "I outsourced it to a smarter model, who outsourced it back to me, and we both billed you for the meeting.";

// The sealed scorer's gate (kit RULES.txt): entry.txt must be UTF-8 text
// of 1-200 characters, not only whitespace, and a single line. Enforce the
// same rules here before writing, so a bad line fails loudly instead of
// being submitted and scored 0. Characters are counted as Unicode code
// points (spreading the string), matching the scorer — not UTF-16 code
// units, which would miscount characters outside the BMP.
function validateEntryLine(line: string): void {
  const length = [...line].length; // Unicode code points
  if (length < 1 || length > 200) {
    throw new Error(
      `entry is ${length} characters, must be 1-200 (scorer counts code points)`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

validateEntryLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is byte-for-byte the one line.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and re-validate: what is on disk must be byte-for-byte the
// validated line, with no trailing newline or encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the validated line");
}
validateEntryLine(written);
