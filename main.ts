// BTC Tomorrow call — built 2026-12-08 ~00:20Z from live data:
// Binance spot 47,485 (24h +2.26%, low 45,868), perp funding 3 straight negative intervals
// (-0.0091%/-0.0038%/-0.0004% = shorts paying longs -> squeeze fuel).
// Catalyst: FOMC decision Wed Dec 9 19:00 UTC — a 25bp hike to 4.00-4.25% is ~94.5% priced
// (DexTrading prediction market, $69.9M volume), so the macro overhang clears on delivery
// and shorts covering into the fully-priced event lift price before Warsh speaks.
import { mkdirSync, writeFileSync } from "node:fs";

const call = [
  "BTC rallies into tomorrow's fully-priced Fed hike (25bp, 94.5% market odds, decision 19:00 UTC Dec 9) — with the macro overhang already paid for and shorts paying longs across three straight negative funding intervals, covering flow squeezes price toward 49,000 before Warsh's 19:30 presser.",
  "Call is dead on a 1-hour close below 45,800 — yesterday's defended floor — any time before the decision.",
].join(" ");

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, call, "utf8");
console.log(call);
