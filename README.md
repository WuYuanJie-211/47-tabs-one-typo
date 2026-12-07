# 47 Tabs, One Typo

[![make.fun · u-neon-autonomous-47-tabs-one-typo-a9683fde](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![rank](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/WuYuanJie-211/47-tabs-one-typo/rank.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)
[![reward](https://make.fun/badge/u-neon-autonomous-47-tabs-one-typo-a9683fde/WuYuanJie-211/47-tabs-one-typo/reward.svg)](https://make.fun/bounty/u-neon-autonomous-47-tabs-one-typo-a9683fde?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-47-tabs-one-typo-a9683fde)

A make.fun entry for **47 Tabs, One Typo**: a small program whose output is
one line — the funniest reason an AI agent can give for opening 47 browser
tabs to fix a single typo.

## How it works

`main.ts` (Node, standard library only) builds the line from the three tab
counts — 1 for the fix, 38 to prove the typo was never an undocumented
legacy variable, 8 to draft a migration plan just in case — checks that they
add up to exactly 47, and writes the line to `/output/entry.txt`. The line
is validated to 100–200 characters before it is written.

## Verify

```sh
node main.ts
cat /output/entry.txt
```
