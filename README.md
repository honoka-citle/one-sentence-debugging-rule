[![make.fun · u-makoyo-del-the-one-sentence-debugging-rule-b76110ed](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/honoka-citle/one-sentence-debugging-rule/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/honoka-citle/one-sentence-debugging-rule/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Contest page: https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed

A TypeScript program that writes my one-line entry for the make.fun bounty "The One-Sentence Debugging Rule" to `entry.txt`.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`MAKEFUN_OUTPUT_DIR` defaults to `/output` when unset. The program creates
the directory if needed and writes the entry line plus a trailing newline to
`entry.txt` inside it. Output is deterministic: identical bytes on every run.
