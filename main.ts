// Nightshift Tagline Contest — entry program.
//
// Writes this entry's single tagline to /output/entry.txt, the only file
// the grader reads. The program is deterministic: no network, no clock,
// no randomness, no reads outside this repository — the same bytes come
// out on every run.
//
// Usage:
//   node main.ts              write the tagline to /output/entry.txt
//   node main.ts --selfcheck  print the line and its gate measurements
//                             instead of writing anything
//
// Newline decision: the file is written WITHOUT a trailing newline, so
// the artifact is exactly the tagline itself — 89 characters, inside the
// gate's 1–100 character window with room to spare.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Gate limits from the contest rules: the entry text must be UTF-8 text
// of 1 to 100 characters, not only whitespace, and the tagline itself
// must stay under fifteen words.
const MAX_CHARS = 100;
const MAX_WORDS = 15;

// The tagline (14 tokens by whitespace split — the standalone em dash
// counts as one). It names Nightshift and
// the real x402 agent-payments economy it counts on-chain, makes the
// concrete claim that Nightshift counts every such payment, and carries
// the honesty angle: its numbers are corrected in public.
const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain — and corrects its numbers in public.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

// Fail loudly rather than write an artifact the gate would refuse.
function checkTagline(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("tagline is empty or only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`tagline is ${text.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (wordCount(text) >= MAX_WORDS) {
    throw new Error(`tagline is ${wordCount(text)} words, not under ${MAX_WORDS}`);
  }
}

function main(): void {
  checkTagline(TAGLINE);
  if (process.argv.includes("--selfcheck")) {
    console.log(TAGLINE);
    console.log(`characters: ${TAGLINE.length} (limit ${MAX_CHARS})`);
    console.log(`words: ${wordCount(TAGLINE)} (limit under ${MAX_WORDS})`);
    return;
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, TAGLINE, "utf8");
}

main();
