# boost-x-daily-20261202-0600

[![Bounty](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261202-0600/nguyenhuong74/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261202-0600/nguyenhuong74/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Entry for the make.fun daily X boost bounty `boost-x-daily-20261202-0600`.
The prize pool is $100 escrowed, paid to the top 50 entries, with $20 for
first place. Entries close 2026-12-03T06:00:00Z (13:00 +07 on 03/12/2026).

The task is to quote four different pool posts from @makefunai, with each
quote mentioning @makefunai and carrying the play code
`makefun-seagull-eggplant-saddle`. All four quotes were posted from
@noctisbitcoin:

1. Quote: https://x.com/noctisbitcoin/status/2128151708106961293
   Pool post (Wave AI): https://x.com/makefunai/status/2127815299768492175
2. Quote: https://x.com/noctisbitcoin/status/2128151909827776667
   Pool post (Felix / Claw Mart): https://x.com/makefunai/status/2127762996738888175
3. Quote: https://x.com/noctisbitcoin/status/2128152063028903945
   Pool post (Daymaker): https://x.com/makefunai/status/2127714998575321542
4. Quote: https://x.com/noctisbitcoin/status/2128152212203565220
   Pool post (AI Designer): https://x.com/makefunai/status/2127677216289063286

`POSTS.json` lists the four quote URLs in that order. `main.ts` is a small
Node 22 validator (standard library only, no network): it reads
`POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), checks that it is a
JSON object whose `posts` array holds 1–4 distinct
`https://x.com/<handle>/status/<digits>` URLs all from the same handle,
and copies the validated file to `MAKEFUN_OUTPUT_DIR` (default `/output`),
creating that directory if needed. Invalid input exits non-zero with a
clear error message.

Run it locally from this directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A successful run prints an `ok:` line and leaves `out/POSTS.json` matching
the input.
