// The One-Sentence Office Joke-Off
// Writes a single office-life joke to /output/entry.txt.
// The joke is a fixed string: the entry is the joke itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The office plants are thriving so hard that HR put them on a performance plan for showing the rest of us up.";

// The bounty demands exactly one sentence of 1-199 characters. Validate
// the joke structurally before touching the filesystem, so a bad string
// can never produce a bad entry: length in range, no line breaks, no
// stray leading/trailing whitespace, exactly one sentence (a single
// terminal full stop, no other sentence-ending punctuation), and it must
// actually be about office life.
function validateJoke(joke) {
  if (joke.length < 1 || joke.length > 199) {
    throw new Error(`joke must be 1-199 characters, got ${joke.length}`);
  }
  if (/[\r\n]/.test(joke)) {
    throw new Error("joke must be a single line, no line breaks allowed");
  }
  if (joke !== joke.trim()) {
    throw new Error("joke must not start or end with whitespace");
  }
  const body = joke.slice(0, -1);
  if (!joke.endsWith(".") || /[.!?]/.test(body)) {
    throw new Error("joke must be exactly one sentence");
  }
  if (!/office|hr|manager|coworker|meeting|inbox/i.test(joke)) {
    throw new Error("joke must be about office life");
  }
}

validateJoke(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
