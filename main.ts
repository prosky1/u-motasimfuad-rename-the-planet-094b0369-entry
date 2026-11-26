// Rename the Planet — entry emitter.
// Gate (per RULES.txt): /output/entry.txt must be UTF-8 text, 1..200 chars,
// not only white space. This program emits one planet one-liner.

import { mkdir, readFile, writeFile } from "node:fs/promises";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// The one-liner this entry ships: a funny new name for Venus plus the why.
const PLANET_LINE =
  "Venus is now 'The Group Chat': 464 degrees, acid rain, and it spins backwards so it can read its own messages.";

function screenLine(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    throw new Error(
      `line length ${trimmed.length} outside ${MIN_CHARS}..${MAX_CHARS}`,
    );
  }
  if (!/\S/.test(candidate)) {
    throw new Error("line is only white space");
  }
}

// Post-write audit: the bytes on disk must decode as UTF-8 and match the
// intended line exactly, so a truncated or mojibake write fails loudly here
// instead of silently scoring 0 at the gate.
async function auditWrittenFile(): Promise<void> {
  const raw = await readFile(OUTPUT_FILE);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  if (decoded !== PLANET_LINE) {
    throw new Error("written file does not match the intended line");
  }
  screenLine(decoded);
}

async function emitEntry(): Promise<void> {
  screenLine(PLANET_LINE);
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_FILE, PLANET_LINE, "utf8");
  await auditWrittenFile();
}

await emitEntry();
