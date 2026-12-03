// One-Star Earth: An Alien's Verdict
// u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1
//
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// Deterministic: the same text on every run. Node stdlib only, no network,
// no input files, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// The verdict: 205 characters, 2 sentences. A weary interstellar critic
// (four hundred worlds reviewed) checks in, finds the front desk cannot
// explain the single-use plastic water, and files the only honest rating.
const ENTRY =
  "Check-in took four billion years of evolution, and still nobody at the " +
  "front desk could explain why the drinking water arrives in single-use " +
  "plastic. One star \u2014 lovely sunsets, residents not house-trained.";

// Gate: the entry must be UTF-8 text of 1-250 characters, not only
// whitespace. Validate before writing so a bad constant can never ship.
const length = [...ENTRY].length;
if (length < 1 || length > 250 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${length} is outside the 1-250 gate`);
}
if (ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0).length > 2) {
  throw new Error("entry must be at most two sentences");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
