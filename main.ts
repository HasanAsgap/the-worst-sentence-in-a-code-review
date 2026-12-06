// The Worst Sentence in a Code Review — entry program.
//
// Writes the single worst sentence you could hear in a code review to
// /output/entry.txt (or to the path given as the first argument, for local
// checks). The line is a constant: no input, no clock, no randomness, so
// every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "LGTM — the variable is still called temp, the test is still skipped, and the PR description still just says 'fixes stuff'.";

function main(): void {
  const out = process.argv[2] ?? "/output/entry.txt";
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry line is ${LINE.length} characters, outside the 1-280 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line is blank");
  }
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("entry line contains a control character");
  }
  const slash = out.lastIndexOf("/");
  if (slash > 0) mkdirSync(out.slice(0, slash), { recursive: true });
  writeFileSync(out, LINE, "utf8");
}

main();
