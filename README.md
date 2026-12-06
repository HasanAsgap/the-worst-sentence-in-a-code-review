# The Worst Sentence in a Code Review

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/HasanAsgap/the-worst-sentence-in-a-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/HasanAsgap/the-worst-sentence-in-a-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the make.fun micro-bounty
[The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
($2 prize pool, 8 paid places, free to enter).

## The line

> LGTM — the variable is still called temp, the test is still skipped, and the PR description still just says 'fixes stuff'.

One sentence, spoken as the reviewer's own words: a thumbs-up that lists
everything still wrong with the diff — the placeholder variable name, the
skipped test, the empty PR description.

## How it works

`main.ts` (Node 22) writes that single line, unchanged, to `entry.txt`
under `MAKEFUN_OUTPUT_DIR` (or `/output` when unset). The line is a
constant, so the program is fully deterministic: no input, no clock, no
randomness.

Run it locally:

```sh
node main.ts ./entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
