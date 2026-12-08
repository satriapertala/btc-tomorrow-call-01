// BTC Tomorrow call — built from Binance spot/perp data captured 2026-12-08T00:00Z:
// last 47,485 (24h +2.26%, low 45,868, high 48,767), funding intervals -0.0091%/-0.0038%/-0.0004%
// (shorts paying longs -> squeeze fuel), dip buyers defending 45.8k.
import { mkdirSync, writeFileSync } from "node:fs";

const call = [
  "BTC grinds higher into Dec 9 as shorts keep paying longs across three straight negative funding intervals (-0.0091%, -0.0038%, -0.0004%) while dip buyers defend yesterday's 45,800 floor, squeezing price toward 49,200.",
  "A 1-hour close below 45,800 — the low that held on heavy volume — kills the squeeze thesis and this call with it.",
].join(" ");

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, call, "utf8");
console.log(call);
