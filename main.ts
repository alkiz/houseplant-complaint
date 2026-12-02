// main.ts — "The Houseplant's Complaint, One Line"
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb).
//
// The entry's program: writes one text message from a thirsty houseplant
// to its owner to /output/entry.txt. Outside the grading sandbox,
// MAKEFUN_OUTPUT_DIR stands in for /output (the same convention the
// program/v1 harness uses). Deterministic: the line is a constant — no
// clock, no randomness, no input, no environment-dependent order — so every
// run writes the exact same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only white
// space, and a single line of at most 20 words (this line is 89 characters,
// 19 words).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The text, in three beats: the timestamp (day seven — a week without
// water), the loss (my second leaf is gone, addressed to Dave by name),
// then the twist — the plant is not begging, it is running a ransom:
// tap water, or the third leaf goes at dawn. The plant extorts its owner
// with its own leaves, which is why the line is a deadpan accusation
// instead of a cute plea, and why it never mentions photosynthesis,
// drama, or a bare "water me".
const BEATS = [
  'Day seven.', // the timestamp: a week without water
  'My second leaf is gone, Dave —', // the loss, owner named
  'ransom is tap water, or the third goes at dawn.', // the twist: a ransom, not a plea
];

// Join with exactly one space so the three beats read as one text message,
// not three fragments.
const LINE = BEATS.join(' ');

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space, a single line, and at
// most 20 words. Count Unicode code points, not UTF-16 units, so the em-dash
// counts as one character.
const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validateLine(line: string): void {
  const charCount = [...line].length;
  const wordCount = line.trim().split(/\s+/).length;
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('Houseplant line must be a single line (no newline characters)');
  }
  if (charCount === 0 || charCount > MAX_CHARS || line.trim().length === 0) {
    throw new Error(
      `Houseplant line must be 1 to ${MAX_CHARS} characters, got ${charCount}`,
    );
  }
  if (wordCount > MAX_WORDS) {
    throw new Error(
      `Houseplant line must be at most ${MAX_WORDS} words, got ${wordCount}`,
    );
  }
}

validateLine(LINE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
