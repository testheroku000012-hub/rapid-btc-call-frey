# Rapid BTC Call Sprint — Frey entry

[![make.fun · u-anii-rapid-btc-call-sprint-5befcdb8](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/testheroku000012-hub/rapid-btc-call-frey/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/testheroku000012-hub/rapid-btc-call-frey/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8?utm_source=github&utm_medium=readme&utm_campaign=u-anii-rapid-btc-call-sprint-5befcdb8)

Bounty: [Rapid BTC Call Sprint on make.fun](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

One-line Bitcoin price call for the make.fun bounty
`u-anii-rapid-btc-call-sprint-5befcdb8` (Rapid BTC Call Sprint).

## The call

> Bitcoin retests $41,500 by Monday as $3.7B of liquidations and November ETF outflows keep forced sellers in control.

## Why this line

Researched live on Saturday 5 December 2026, ~10:00 WIB (sources:
CoinGlass, Finnhub/Binance, BitKan, CryptoSlate):

- Bitcoin traded near **$44,000**, after falling below $46,000 —
  down ~13% in a day and ~19% in a week.
- Intraday low **$41,541** (lowest since January 2024), after two
  five-minute air pockets ($47,400 → $44,500, then $45,500 → $41,541).
- About **$3.7B** of liquidations in 24h across ~510k traders.
- November ETF flows around **−$6.2B**; Fear & Greed index at **9**.

The call commits to one direction (down to a retest), one level
($41,500, just under the day's low), one timeframe (by Monday 7 Dec),
and names the signal (liquidations + ETF outflows forcing sellers) —
one clean sentence, no two-way hedging, no fantasy number.

## How it runs

`main.ts` (Node 22) writes the fixed line to `/output/entry.txt`.
It is deterministic by design: same bytes on every run, no network,
no model call — this program/v1 competition runs no model gateway
(kit RULES.txt) and the grader runs the program twice for
byte-identical output.

```sh
node main.ts   # writes /output/entry.txt (or $OUTPUT_DIR/entry.txt)
```
