import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "fix(pricing): 12,408 prices zeroed 16:59, back 17:02";

function validate(line: string, text: string): void {
  if (text.length < 1 || text.length > 100) {
    throw new Error(`entry text must be 1-100 characters, got ${text.length}`);
  }
  if (text !== `${line}\n`) {
    throw new Error("entry text must be the line plus exactly one trailing newline");
  }
  if (line.length === 0 || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single non-empty line without CR/LF");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry line must not contain control characters");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace-only");
  }
  if (line.startsWith(" ") || line.endsWith(" ") || line.startsWith("\t") || line.endsWith("\t")) {
    throw new Error("entry line must not have leading or trailing spaces");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
}

function main(): void {
  const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outputDir =
    rawOutputDir !== undefined && rawOutputDir.trim().length > 0 ? rawOutputDir : "/output";
  const text = `${LINE}\n`;
  validate(LINE, text);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
