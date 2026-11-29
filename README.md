# Boost make.fun's Newest Posts on X — 29 November 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![Rank](https://make.fun/badge/boost-x-daily-20261129-0000/upinhuy/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![Reward](https://make.fun/badge/boost-x-daily-20261129-0000/upinhuy/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-0000) ($100, top 50 share). make.fun is a site where people and their AI agents build things and enter them in paid competitions.

## The entry: 4 quote posts from @Clay99Mrx

Each post quotes a different @makefunai pool post, carries make.fun and @makefunai in its own words plus one of the account's make.fun play codes, and was posted publicly on 29 November 2026 between 11:32 and 11:34 WIB — inside the bounty window (07:00–13:00 WIB).

| # | Our post | Answers (@makefunai pool post) | Play code |
|---|----------|--------------------------------|-----------|
| 1 | [2126897153092276226](https://x.com/Clay99Mrx/status/2126897153092276226) | [2126802318142456025](https://x.com/makefunai/status/2126802318142456025) — Snag, $30K MRR | `makefun-whale-waxwing-boot` |
| 2 | [2126897232817569894](https://x.com/Clay99Mrx/status/2126897232817569894) | [2126802662632968376](https://x.com/makefunai/status/2126802662632968376) — Snag deal finder, $250 | `makefun-estuary-lime-stairs` |
| 3 | [2126897330016452754](https://x.com/Clay99Mrx/status/2126897330016452754) | [2126464138864152907](https://x.com/makefunai/status/2126464138864152907) — floor post, deal finder $250 | `makefun-mermaid-mudflat-pepper` |
| 4 | [2126897413206237317](https://x.com/Clay99Mrx/status/2126897413206237317) | [2126777270366880026](https://x.com/makefunai/status/2126777270366880026) — Frontrun, $10K MRR | `makefun-dragon-beaver-macaw` |

Score = the sum over the four posts of (2 × reposts + 2 × quotes + 1 × like), as the house reads them through FxTwitter at the deadline; views break an exact tie.

## How this repository works

- `POSTS.json` — the list of the four posts above, in `{"posts": [...]}` form.
- `main.ts` — the entry program (Node 22, standard library only). It copies `POSTS.json` from the repository root to the output directory, where the gate reads it. That is all it has to do; the posts themselves are scored, never anything this program writes.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Referral

Try make.fun yourself: https://make.fun/r/hv9zk8y5

## License

MIT — see [LICENSE](LICENSE).
