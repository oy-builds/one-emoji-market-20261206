import { mkdirSync, writeFileSync } from "node:fs";

// One emoji for the market today, 6 December 2026.
//
// Bitcoin fell below $42,000 — its worst week since the FTX collapse,
// ninth straight weekly loss, Fear & Greed at 6 — after the NSA warned
// that quantum computing could break the cryptography securing it.
// The week's story is not "number go down". It is "the lock is open".
const OPEN_LOCK = "\u{1F513}";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", OPEN_LOCK, "utf8");
