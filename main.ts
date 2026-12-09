// Friday 5 PM Hotfix: the sharpest one-line commit message
//
// One line: a git commit subject for a Friday 5 PM production hotfix.
//
// The mechanism: the 16:59 deploy — one minute before the Friday
// walk-out — cut session lifetime to 5 seconds, so every user was
// logged out almost as soon as they logged in. The line is effect-first
// like a real log entry: the conventional-commit scope names the system,
// "stop" says it is fixed, "5-second logouts" is the breakage a tired
// engineer grasps at a glance, and "from 16:59 deploy" pins the cause.
// The wit is the hour itself, twice over: 16:59 is the last-minute
// Friday push, and the 5-second sessions echo the 5 PM deadline —
// nobody stays logged in long enough to leave. No pun, no filler, no
// ticket noise: six hard tokens after the prefix, 51 characters with
// the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix(auth): stop 5-second logouts from 16:59 deploy";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
// not only white space. The task also demands exactly one line that works
// as a commit subject, so embedded line breaks and stray edge whitespace
// are rejected here before anything is written, and the trailing newline
// is counted against the gate.
function validate(line: string): void {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > 100) {
    throw new Error(`entry line must be 1-100 characters, got ${charCount}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not carry leading or trailing space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
}

validate(LINE);

const output = LINE + "\n";
if ([...output].length > 100) {
  throw new Error("entry.txt would exceed the 100-character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
