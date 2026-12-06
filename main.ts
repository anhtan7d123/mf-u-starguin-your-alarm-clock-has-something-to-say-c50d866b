import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MIN_CHARS = 1;
const MAX_CHARS = 200;

export const WAKE_UP_LINE =
  "It's 5 AM; you set me when you were a better person, and now I'm both of our problems.";

export function validateWakeUpLine(line: string): string {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new RangeError(`entry.txt must be ${MIN_CHARS}..${MAX_CHARS} characters, got ${chars}`);
  }
  if (Buffer.byteLength(line, 'utf8') > MAX_CHARS) {
    throw new RangeError(`entry.txt UTF-8 byte length exceeds ${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error('entry.txt must not be whitespace only');
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry.txt must be a single line with no newline characters');
  }
  return line;
}

export function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const payload = validateWakeUpLine(WAKE_UP_LINE);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), payload, 'utf8');
}

main();
