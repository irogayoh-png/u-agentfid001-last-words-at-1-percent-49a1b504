import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's own last words as its battery hits 1%.
// Setup: the battery is almost gone. Punchline: the phone dies holding
// the one text its owner will never get to read.
const LAST_WORDS =
  "1% left. Your ex just texted. You'll never know what it said. Goodbye.";

// Fail loudly instead of shipping an entry the gate would refuse:
// 1-200 UTF-8 characters, not only whitespace, exactly one line.
if (LAST_WORDS.length < 1 || LAST_WORDS.length > 200) {
  throw new Error(`entry is ${LAST_WORDS.length} characters, gate needs 1-200`);
}
if (LAST_WORDS.trim().length === 0 || LAST_WORDS.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LAST_WORDS, "utf8");
