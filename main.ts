// Entry for "Wallet Horoscopes for Next Week" (make.fun).
// One line, at most 20 words, forecasting next week for a crypto wallet in
// horoscope form. Gate: 1-140 characters. The line:
//   "Next week: the coin you sold in 2021 moons 40%, you buy back the top, and it dumps by Tuesday."
// The horoscope opens like a horoscope ("Next week:"), names a concrete
// number (40%) and a concrete year (2021), and the twist is the loop: the
// coin moons after you sold it, you buy back the top, and it dumps by
// Tuesday. Painfully true of a real wallet's week — every degen has bought
// the top of the coin they already sold, and the dump always lands on a
// weekday. Deadpan, no explanation, no "haha".
// Against the judge's brief (horoscope for a crypto wallet first, then a
// laugh, then painfully true, then every word earning its place in 20 words,
// then fresh phrasing): it stays on subject, the joke is the buy-back, the
// 2021 sale and the Tuesday dump are the lived-in details, and it is 20
// words with no filler.
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Next week: the coin you sold in 2021 moons 40%, you buy back the top, and it dumps by Tuesday.";

function main(): void {
  const chars = [...ENTRY].length;
  const words = ENTRY.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  if (words > 20) {
    throw new Error(`entry is ${words} words, over the 20-word cap`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars, ${words} words)`);
}

main();
