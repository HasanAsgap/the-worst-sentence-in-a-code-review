// The Worst Sentence in a Code Review — entry program.
//
// Writes the single worst sentence you could hear in a code review to
// entry.txt. The output directory comes from MAKEFUN_OUTPUT_DIR when the
// grader sets it (falling back to /output); a first argument overrides it
// with a full output path for local checks. The line is a constant — no
// input, no clock, no randomness — so every run produces byte-identical
// output.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "LGTM — the variable is still called temp, the test is still skipped, and the PR description still just says 'fixes stuff'.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry line is ${LINE.length} characters, outside the 1-280 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line is blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("entry line contains a control character");
  }
  const out =
    process.argv[2] ?? `${process.env.MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`;
  const slash = out.lastIndexOf("/");
  if (slash > 0) mkdirSync(out.slice(0, slash), { recursive: true });
  writeFileSync(out, LINE, "utf8");
}

main();
