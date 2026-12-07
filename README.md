# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/hanifestore/one-liner-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/hanifestore/one-liner-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the make.fun bounty
[The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
($2 in USDC, 1 place — winner takes all, free entry).

## The joke

> The office plants are thriving so hard that HR put them on a performance plan for showing the rest of us up.

108 characters, one sentence: the only things thriving in the office
are the plants, and HR — ever the enforcer of mediocrity — has put them
on a performance plan for making everyone else look bad.

## How it works

`main.ts` (Node 22) validates the joke — 1–199 characters, a single line,
exactly one sentence, about office life — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
The joke is a fixed string, so the program is deterministic: every run
produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
