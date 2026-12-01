// Lists every narration line for every guide (and the mp3 each one needs) so
// edited lines can be re-recorded. Missing recordings are flagged.
// Run: NODE_NO_WARNINGS=1 node --import ./tools/ext-loader.mjs tools/guide-voice-lines.mjs
import { existsSync } from 'node:fs';
import { SCRIPTS, GUIDES, lineFor } from '../src/lib/walkthrough.js';
const keys = Object.keys(SCRIPTS.nazareth);
let missing = 0;
for (const g of Object.keys(GUIDES)) for (const k of keys) {
  const file = `public/guide/voice/${g}/${k}.mp3`;
  const ok = existsSync(file);
  if (!ok) missing++;
  console.log(`${ok ? '  ' : '✗ '}${file}\t${lineFor(g, k)}`);
}
console.log(missing ? `${missing} recordings missing` : 'All recordings present');
