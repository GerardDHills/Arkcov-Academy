// Checks the Question of the Day bank: ids, options, answers, explanations, links.
// Run: NODE_NO_WARNINGS=1 node --import ./tools/ext-loader.mjs tools/check-questions.mjs
import { ALL_QUESTIONS, QUESTIONS } from '../src/lib/questions/index.js';
import { QUESTION_CASES } from '../src/lib/questions/links.js';
import { CASE_LIBRARY } from '../src/lib/cases/index.js';
import { questionForDay, missionForDay } from '../src/lib/today.js';
import { HOUSES } from '../src/lib/houseDefs.js';

const errs = [];
const ids = new Set();
const codes = new Set(CASE_LIBRARY.map((c) => c.code));
for (const q of ALL_QUESTIONS) {
  if (ids.has(q.id)) errs.push(`${q.id} duplicate id`); ids.add(q.id);
  if (!['fact', 'board'].includes(q.kind)) errs.push(`${q.id} bad kind`);
  if (q.options.length < 3 || q.options.length > 5) errs.push(`${q.id} options`);
  if (!(q.answer >= 0 && q.answer < q.options.length)) errs.push(`${q.id} answer index`);
  if (new Set(q.options).size !== q.options.length) errs.push(`${q.id} duplicate options`);
  if (!q.why || q.why.length < 30) errs.push(`${q.id} explanation`);
  if (QUESTION_CASES[q.id] && !codes.has(QUESTION_CASES[q.id])) errs.push(`${q.id} links missing case`);
}
const tally = (l, f) => l.reduce((m, q) => ({ ...m, [f(q)]: (m[f(q)] || 0) + 1 }), {});
for (const [t, l] of Object.entries(QUESTIONS)) console.log(t, l.length, tally(l, (q) => q.kind), 'answer positions', tally(l, (q) => 'ABCDE'[q.answer]));
// Rotation: consecutive days cover the whole bank before repeating.
for (const t of ['junior', 'senior']) {
  const seen = new Set();
  for (let i = 0; i < QUESTIONS[t].length; i++) seen.add(questionForDay(new Date(Date.UTC(2026, 11, 1) + i * 864e5).toISOString().slice(0, 10), t).id);
  if (seen.size !== QUESTIONS[t].length) errs.push(`${t} rotation repeats early (${seen.size})`);
}
const d = '2026-12-02';
console.log('Sample', d, questionForDay(d, 'senior').id, missionForDay(d, questionForDay(d, 'senior')));
console.log('Houses', Object.values(HOUSES).map((h) => h.name).join(' | '));
console.log(errs.length ? errs.join('\n') : 'All questions OK');
