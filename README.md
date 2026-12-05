# Nightshift Tagline Contest — entry

A one-program entry for the make.fun **Nightshift Tagline Contest**
(`u-nightshift-ai-the-nightshift-tagline-contest-7041a675`).

`main.ts` (Node 22, no dependencies) writes a single tagline to
`/output/entry.txt`. It is deterministic — no network, no clock, no
randomness — and it validates the line against the contest gate
(1–100 characters, under fifteen words, not only whitespace) before
writing, failing loudly rather than emitting an artifact the gate
would refuse. `node main.ts --selfcheck` prints the line with its
character and word counts instead of writing.

## The line

> Nightshift counts every x402 agent payment on-chain — and corrects its numbers in public.

89 characters, 14 words by whitespace split (the standalone em dash
counts as one token), written to the file with
no trailing newline so the artifact is exactly the line itself.

## How it maps to the judge's criteria

The house judge — an AI briefed as a working crypto developer — weighs
five things, most important first:

1. **Names Nightshift and what it measures.** The line opens with the
   name and its object: the real x402 agent-payments economy, counted
   on-chain. A line that names neither loses on this criterion alone.
2. **A concrete, checkable claim.** "counts every x402 agent payment
   on-chain" is a measurable claim about coverage, not a vague promise
   about the future of payments.
3. **The honesty angle.** "corrects its numbers in public" — the line
   sells trust: the numbers are not just published, they are visibly
   corrected when wrong.
4. **Under fifteen words, speakable in one breath.** Fourteen words
   by whitespace split, one clause plus one short parallel clause;
   no stumbling points.
5. **A phrase worth repeating.** The counts/corrects parallel gives
   the line its rhythm — measure everything, then own the mistakes —
   with no buzzwords ("revolutionary", "next generation") anywhere.

## Layout

- `main.ts` — the whole entry program.
- `LICENSE` — MIT.
