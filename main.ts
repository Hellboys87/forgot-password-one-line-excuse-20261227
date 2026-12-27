import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a foolproof memory trick that backfired twice.
const excuse =
  "I set it to our wedding anniversary so I'd never forget again. " +
  "Three wrong guesses later, my wife knows I forgot that too.";

// The competition allows exactly one line of 1-140 characters.
function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 140) {
    throw new Error(`excuse must be 1-140 chars, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  return trimmed;
}

function main(): void {
  const line = validate(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, `${line}\n`, "utf8");
}

main();
