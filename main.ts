// The Worst Sentence in a Code Review — entry program.
//
// Writes the single worst sentence someone could hear in a code review
// to entry.txt inside $MAKEFUN_OUTPUT_DIR. No trailing newline, so the
// file holds exactly the line and nothing else.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One sentence, said as the line itself: a reviewer who has run out of
// anything to say except "why", eighty-three times over.
const line =
  "I left 84 comments on your pull request, and 83 of them just say 'why'.";

// Gate sanity check: the entry must be UTF-8 text of 1 to 280 characters,
// and more than whitespace.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error("entry line fails the 1-280 character gate");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The grader reads the file as another user; if the chmod cannot be
  // applied the default mode still leaves the file readable in practice.
}
