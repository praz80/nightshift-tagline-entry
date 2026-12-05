// Nightshift Tagline Contest — entry program.
//
// Writes this entry's single tagline to /output/entry.txt, the only file
// the grader reads. The program is deterministic: no network, no clock,
// no randomness, no reads outside this repository — the same bytes come
// out on every run.
//
// Newline decision: the file is written WITHOUT a trailing newline, so
// the artifact is exactly the tagline itself — 89 characters, inside the
// gate's 1–100 character window with room to spare.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The tagline (13 words). It names Nightshift and the real x402
// agent-payments economy it counts on-chain, makes the concrete claim
// that Nightshift counts every such payment, and carries the honesty
// angle: its numbers are corrected in public.
const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain — and corrects its numbers in public.";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, TAGLINE, "utf8");
