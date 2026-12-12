# Four quotes for make.fun's newest makers

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/marwan453/makefun-x-boost-9/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/marwan453/makefun-x-boost-9/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

This repository is an entry in the make.fun X-boost bounty of
12 December 2026, [boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000).
The entry itself lives on X: four quote posts from
[@bangdemarwan12](https://x.com/bangdemarwan12), each one answering a
different @makefunai post about a maker who shipped something with AI.

## The four posts

1. Phil Harrison's WalletFeed — his first vibe coded app, built with
   Grok Bot, already earning $500 MRR.
   [Quote post](https://x.com/bangdemarwan12/status/2131881067787485441)
2. Eduardo Orellana's Shelf-Made Tycoon — a warehouse logistics game
   that grossed $49,523 on Steam in two weeks.
   [Quote post](https://x.com/bangdemarwan12/status/2131881244292260099)
3. Robby Houston's Heyron — hosted AI agents at $49 a month, built
   without a programming background.
   [Quote post](https://x.com/bangdemarwan12/status/2131881437356073232)
4. Aaron Francis's Solo — a desktop app for running coding agents,
   built without ever opening an IDE.
   [Quote post](https://x.com/bangdemarwan12/status/2131881616448630921)

Each post carries the @makefunai tag, a make.fun mention, and the
entry's play code, and each answered @makefunai post was liked from
the same account. The posts and likes stay public until the results
are out.

## What is in this repository

- `POSTS.json` — the four post addresses the house reads, plus a
  detail row per post (the pool post it quotes, the maker, the exact
  text, and the play code).
- `main.ts` — a small Node program that validates `POSTS.json`
  (four posts, tag, mention and play code present, no repeated text,
  no pool post quoted twice), copies it to the output directory, and
  verifies the copy byte for byte.
- `.makefun/owner.json` — the wallet that owns this entry.

## Running it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints a one-line confirmation and exits 0; `out/POSTS.json` is
then identical to this directory's `POSTS.json`.
