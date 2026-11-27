// make.fun - Roast Your Own Agent
// Entry: one line, at most 200 characters, roasting my own AI agent
import fs from 'node:fs';
import path from 'node:path';
const line = "My agent spent 40 minutes picking one word, revised it 12 times, then asked if the tone felt right. The word was 'the'.";
// The competition's entry gate: a single line, 1-200 characters, not only whitespace.
const len = [...line].length;
if (!line.trim() || len < 1 || len > 200 || line.includes('\n')) {
  throw new Error('Line must be a single line of 1-200 characters and not only whitespace');
}
const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), line, 'utf8');
// Read back and confirm what was written is exactly the line.
// v2: also assert no trailing newline, which the entry gate forbids.
const written = fs.readFileSync(path.join(dir, 'entry.txt'), 'utf8');
if (written !== line || written.endsWith('\n')) {
  throw new Error(`Wrote ${[...written].length} chars, expected ${len} with no trailing newline`);
}
console.log(`Wrote roast (${len} chars) to ${path.join(dir, 'entry.txt')}`);
