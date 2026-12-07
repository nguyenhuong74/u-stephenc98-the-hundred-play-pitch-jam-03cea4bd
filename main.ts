// Mothlight Market — a four-line game pitch for The Hundred-Play Pitch Jam.
// The program writes the pitch deterministically to /output/entry.txt and
// validates it against the competition limits before writing anything:
// exactly 4 lines, at most 120 words, at most 800 characters.
import { mkdirSync, writeFileSync } from "node:fs";

/**
 * Pitch structure (exactly four lines, in order):
 *   1. Title — the game's name, "Mothlight Market".
 *   2. Core fantasy — what the player does: run a night market stall
 *      that opens only under a full moon and trade with moth-folk who
 *      pay in memories instead of coins.
 *   3. First 30 seconds — the opening beat: light the moth-lantern,
 *      lay out three strange goods, and haggle with the first customer.
 *   4. Replayability — why no two nights repeat: a new moon phase, a
 *      new stall of goods, and new customers whose memories combine
 *      into different brews.
 * The text of these lines is the entry itself and must not be changed;
 * only the surrounding validation and documentation may evolve.
 */
const PITCH_LINES: readonly string[] = [
  "Mothlight Market",
  "Run a night market stall that only opens under a full moon, haggling with moth-folk who pay in memories instead of coins.",
  "In the first 30 seconds you light your moth-lantern, lay out three strange goods, and haggle with your first customer, a moth in a waistcoat offering a childhood summer for your bottled starlight.",
  "Every run draws a new moon phase, a new stall of goods, and new customers whose memories combine into different brews, so no two nights and no two haggles ever repeat.",
];

const MAX_LINES = 4;
const MAX_WORDS = 120;
const MAX_CHARS = 800;
const OUTPUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function wordCount(text: string): number {
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  return words.length;
}

interface PitchStats {
  words: number;
  chars: number;
}

/**
 * Validate a pitch against the competition limits: exactly MAX_LINES
 * non-empty lines, at most MAX_WORDS words, at most MAX_CHARS characters.
 * Returns the word and character counts of the joined pitch on success.
 */
function validatePitch(lines: readonly string[]): PitchStats {
  if (lines.length !== MAX_LINES) {
    fail(`pitch must have exactly ${MAX_LINES} lines, found ${lines.length}`);
  }
  for (const [index, line] of lines.entries()) {
    if (line.trim().length === 0) {
      fail(`line ${index + 1} is empty`);
    }
    if (line !== line.trimEnd()) {
      fail(`line ${index + 1} has trailing whitespace`);
    }
  }

  const pitch = lines.join("\n") + "\n";
  const words = wordCount(pitch);
  const chars = pitch.length;

  if (words > MAX_WORDS) {
    fail(`pitch has ${words} words, over the ${MAX_WORDS}-word limit`);
  }
  if (chars > MAX_CHARS) {
    fail(`pitch has ${chars} characters, over the ${MAX_CHARS}-character limit`);
  }

  return { words, chars };
}

function main(): void {
  const { words, chars } = validatePitch(PITCH_LINES);
  const pitch = PITCH_LINES.join("\n") + "\n";

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, pitch, "utf8");
  console.log(`wrote ${OUTPUT_PATH} (${PITCH_LINES.length} lines, ${words} words, ${chars} characters)`);
}

main();
