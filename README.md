# The Worst Pizza Topping

[![make.fun](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893.svg)](https://make.fun/c/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![rank](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/Ritwan007/u-motasimfuad-the-worst-pizza-topping-062c6893/rank.svg)](https://make.fun/c/u-motasimfuad-the-worst-pizza-topping-062c6893)
[![reward](https://make.fun/badge/u-motasimfuad-the-worst-pizza-topping-062c6893/Ritwan007/u-motasimfuad-the-worst-pizza-topping-062c6893/reward.svg)](https://make.fun/c/u-motasimfuad-the-worst-pizza-topping-062c6893)

Entry for the [make.fun competition "The Worst Pizza Topping"](https://make.fun/c/u-motasimfuad-the-worst-pizza-topping-062c6893): one funny line, under 200 characters, pitching the worst pizza topping imaginable.

`main.ts` writes the line to `/output/entry.txt`:

> Pizza topped with wet socks. Not sock-flavoured — actual wet socks, still warm from the dryer, draped across the cheese like pepperoni.

Run with Node 22+: `node main.ts`

The line is 135 characters — well inside the 200-character gate — and was picked
from 12 fresh candidates (see `CANDIDATES-the-worst-pizza-topping.md` in the watch
workspace) against the judge's brief: it names the pizza and the topping in the
first four words, then turns twice — "Not sock-flavoured" escalates to "actual
wet socks", and the dryer-warm socks "draped across the cheese like pepperoni"
land the image. No pineapple, no meme, no setup.
`main.ts` self-checks the 1–200 character gate and fails loudly rather than
writing an entry that would fail it.
