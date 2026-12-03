// Wallet Horoscopes for Next Week — make.fun bounty
// u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969
//
// Writes a single-line horoscope for next week for a crypto wallet
// to /output/entry.txt, then reads it back and verifies it matches.
//
// Gate (from the bounty rules):
//   - UTF-8, 1-140 characters
//   - max 20 words
//   - exactly one line, not only whitespace
//   - a horoscope for next week for a crypto wallet

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Next week, Mercury retrogrades your portfolio: your bags pump Tuesday, dump Thursday, and your gas fees outlive your gains.";

const OUT_PATH = "/output/entry.txt";

// Validate before writing anything.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
const words = ENTRY.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`entry must be at most 20 words, got ${words.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// Write without a trailing newline so the file holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");

// Read back and confirm the file holds exactly what we wrote.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: /output/entry.txt does not match entry");
}

console.log(`Wrote ${OUT_PATH} (${ENTRY.length} chars, ${words.length} words):`);
console.log(written);
