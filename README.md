# boostx-1204

[![boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/a5044673838-gif/boostx-1204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/a5044673838-gif/boostx-1204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(2026-12-04 round, $100 across the top 50): four quote posts from
@ibx1112599, each answering a different @makefunai pool post with its own
words, carrying make.fun / @makefunai and the play code
`makefun-kettle-tiger-fern`, each pool post liked and the likes kept.

`main.ts` (Node 22, standard library only) validates `POSTS.json` and
copies it to `/output/POSTS.json`. The posts themselves are the entry.

## The posts

| # | Our post | Answers (@makefunai) |
|---|----------|----------------------|
| 1 | https://x.com/ibx1112599/status/2128866496109785587 | https://x.com/makefunai/status/2128745973161902250 |
| 2 | https://x.com/ibx1112599/status/2128868647670362586 | https://x.com/makefunai/status/2128683009801175095 |
| 3 | https://x.com/ibx1112599/status/2128870683111494104 | https://x.com/makefunai/status/2128705995912396808 |
| 4 | https://x.com/ibx1112599/status/2128872799800541321 | https://x.com/makefunai/status/2128576452794986530 |

All four were posted 2026-12-04 22:58–23:23 CST, 8–9 minutes apart, and
each pool post was liked from @ibx1112599 before submitting.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/POSTS.json (the same 4 post addresses)
```
