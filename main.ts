// ===========================================================================
// Pitch the 1 kg High-Protein Pizza
// make.fun bounty entry — program/v1, Node 22, standard library only.
//
// What this does: it takes one short pitch for a 1 kg high-protein pizza
// and writes it to /output/entry.txt, after checking it against the gate
// (UTF-8 text, 1 to 600 characters, more than whitespace). The pitch
// itself is the entry; the program is only the delivery mechanism, so the
// text below is kept as a single constant and never altered at runtime.
//
// Usage:
//   node main.ts
// Result:
//   /output/entry.txt — exactly the pitch, nothing added, nothing trimmed.
// ===========================================================================

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// Entry text
//
// The pitch: a Greek-yogurt dough base, tomato sauce, 350 g lean chicken
// breast, 200 g low-fat mozzarella and vegetables — about 120 g of protein
// across the whole kilo, baked in a home oven in 20 minutes.
// ---------------------------------------------------------------------------

const PITCH_TEXT = [
  "One kilo of pizza, 120 g of protein — and it still tastes like real pizza.",
  "The base is Greek yogurt and self-raising flour, spread with tomato sauce.",
  "On top: 350 g lean chicken breast, 200 g low-fat mozzarella, mushrooms,",
  "peppers and red onion, finished with oregano and chilli flakes.",
  "The maths is simple: the chicken brings about 105 g of protein and the",
  "cheese and yogurt dough add the rest, so every slice is genuinely",
  "high-protein, not a diet compromise. It bakes in a home oven in 20",
  "minutes, feeds four hungry people, and reheats beautifully.",
  "Big, cheesy, filling — bake it tonight.",
].join(" ");

// ---------------------------------------------------------------------------
// Gate configuration
// ---------------------------------------------------------------------------

const GATE = {
  minChars: 1,
  maxChars: 600,
  outputFile: "/output/entry.txt",
} as const;

// ---------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------

function assertNonEmpty(text: string): void {
  if (text.trim() === "") {
    throw new Error("entry text must contain more than whitespace");
  }
}

function assertLengthInRange(text: string): void {
  const n = [...text].length;
  if (n < GATE.minChars || n > GATE.maxChars) {
    throw new Error(
      `entry text is ${n} characters, outside the ${GATE.minChars}-${GATE.maxChars} gate`,
    );
  }
}

function validateEntry(text: string): void {
  assertNonEmpty(text);
  assertLengthInRange(text);
}

// ---------------------------------------------------------------------------
// Writing
// ---------------------------------------------------------------------------

function saveEntry(text: string): string {
  const out = GATE.outputFile;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text, { encoding: "utf8" });
  return out;
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

function run(): void {
  validateEntry(PITCH_TEXT);
  const path = saveEntry(PITCH_TEXT);
  const chars = [...PITCH_TEXT].length;
  console.log(`Pitch written to ${path} (${chars} characters).`);
}

run();
