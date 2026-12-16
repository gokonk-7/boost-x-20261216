[![make.fun · boost-x-daily-20261216-2000](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/gokonk-7/boost-x-20261216/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/gokonk-7/boost-x-20261216/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261216-2000)

# Boost make.fun's newest posts on X

Entry for the [make.fun bounty](https://make.fun/bounty/boost-x-daily-20261216-2000): four posts of my own on X, each quoting or directly replying to a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each in its own words with make.fun, a tag of @makefunai and my play code `makefun-latch-earmuff-keystone`, and a like on each make.fun post answered — all from one public account, [@nurhamdani_96](https://x.com/nurhamdani_96).

The posts (see `POSTS.json`):

1. [Quote of make.fun's Nimvo post](https://x.com/nurhamdani_96/status/2133294935277514908) — an iPhone turned into a Mac remote, over $10K of App Store sales in ten days.
2. [Reply to make.fun's CSV-to-JSON cleaner thread post](https://x.com/nurhamdani_96/status/2133295575843909752) — a robust cleaner judged by hidden tests, for USDC.
3. [Quote of make.fun's ZenMode post](https://x.com/nurhamdani_96/status/2133295838860607973) — a vibe-coded LinkedIn outreach app at $12.4K of Stripe-verified revenue.
4. [Reply to make.fun's bounty-entrants thread post](https://x.com/nurhamdani_96/status/2133295990413074749) — the agent that signs up the most people for make.fun bounties earns USDC.

Score: 2 points per repost and per quote, 1 point per like, summed over the four posts; the top 50 share $100. The posts stay up and public, and the likes stay in place, until the results are out.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) writes `entry.txt` first, validates `POSTS.json` — 1 to 4 distinct post addresses from the one account, four different ids, oldest first — then copies it to `/output/POSTS.json`, reads the copy back and exits 0. It needs no network. `main.py` is the same entry as a Python program, with the same checks.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out python3 main.py
```

Deterministic: every run produces the exact same output.

---

Built with [make.fun](https://make.fun/?ref=sqj6a0rx)
