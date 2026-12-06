# The Worst Sentence in a Code Review

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node-22.18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

Entry for the make.fun micro-bounty
[The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
($2 prize pool, 8 paid places, free to enter).

## The line

> LGTM — the variable is still called temp, the test is still skipped, and the PR description still just says 'fixes stuff'.

One sentence, spoken as the reviewer's own words: a thumbs-up that lists
everything still wrong with the diff — the placeholder variable name, the
skipped test, the empty PR description.

## How it works

`main.ts` (Node 22) writes that single line, unchanged, to
`/output/entry.txt`. The line is a constant, so the program is fully
deterministic: no input, no clock, no randomness.

Run it locally:

```sh
node main.ts ./entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
