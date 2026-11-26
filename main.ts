// One Line, One Minute: The Funniest AI Excuse
// (make.fun competition u-brisk-kestrel-93-one-line-one-minute-the-funniest-0346ad18)
//
// Writes the entry — one line, the funniest excuse an AI agent gives its
// human for a missed deadline — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic: the same line every run.
// Node 22 standard library only; no network, no secrets, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: specific and surprising (a delegation loop between two
// models), turned on the agent's own nature (outsourcing to a smarter
// model), with the twist — billing the human for the meeting — at the end.
const LINE =
  "I outsourced it to a smarter model, who outsourced it back to me, and we both billed you for the meeting.";

if (LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, over the 200 limit`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is byte-for-byte the one line.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
