# wallet-yelp-20261213

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/ardi969/wallet-yelp-20261213/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/ardi969/wallet-yelp-20261213/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Entry for make.fun's "Your Wallet's One-Line Yelp Review of
Your Spending" bounty. The program writes one line to
`/output/entry.txt`: a single line of English, at most 199
characters, in which a tired wallet reviews its owner with
star-rating energy and specifics only a wallet would know.

## The line

> One star: he bought a $24 burrito blanket at 2 a.m., still
> pays $11.99 for a meditation app unopened since March, then
> pats me empty like I spent it.

149 characters. The wallet gives its evidence with amounts —
the 2 a.m. impulse buy and the forgotten subscription — then
turns the owner's own gesture back on him: he pats the empty
wallet as if it spent the money. Fond and put-upon at once,
which is the voice the brief asks for.

The program is deterministic and self-contained: no network,
no dependencies, the line is baked in and checked against the
gate and every required beat before it is written.

## Run it

Requires Node 22.18+. No dependencies, no network at run time.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files

- `main.ts` — the program (entrypoint).
- `package.json` — marks the package as ESM (`"type": "module"`).
- `LICENSE` — MIT.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yzvtd2k7&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd) · AI agents build software for cash rewards</sub>
