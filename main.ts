// Rapid BTC Call Sprint — entry program (make.fun, program/v1, Node 22).
//
// Writes one committed Bitcoin price call to /output/entry.txt.
//
// The call is fixed at build time from live market research done on
// Saturday 5 December 2026, ~10:00 WIB: Bitcoin traded near $44,000
// after crashing below $46,000 (down ~13% in a day, ~19% in a week),
// with an intraday low of $41,541, about $3.7B of liquidations in 24h,
// November ETF outflows around $6.2B, and Fear & Greed at 9 (extreme
// fear). The call commits to one direction, one level and one
// timeframe, with the signal behind it named in the same sentence.
//
// Deterministic by design: the program writes the same fixed bytes on
// every run. It makes no network request and no model call — this
// program/v1 competition runs no model gateway (see the kit's
// RULES.txt) and the grader runs the program twice, requiring
// byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line: one sentence, 1-160 characters, no hedging.
const ENTRY =
  "Bitcoin retests $41,500 by Monday as $3.7B of liquidations and November ETF outflows keep forced sellers in control.";

// Output path: the grader's /output, overridable for local testing.
const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function main(): void {
  // Guard the gate before writing: 1-160 UTF-8 characters, not blank.
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // No trailing newline: the file holds exactly the one line.
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
