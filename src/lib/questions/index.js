import { JUNIOR_QUESTIONS } from './junior';
import { SENIOR_QUESTIONS } from './senior';
import { QUESTION_CASES } from './links';

// Choices are written with the answer first in many questions, so each
// question's choices are put in a fixed shuffled order (seeded by its id)
// to spread the right answer across A–D. Ordered scales (numbers, ranges)
// keep their order so they still read naturally.
const ORDERED = /^(about |\d|[<>~])/i;
function seeded(id) {
  let h = 2166136261;
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}
function arrange(q) {
  if (q.options.every((o) => ORDERED.test(o))) return q;
  const rnd = seeded(q.id);
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...q, options: idx.map((i) => q.options[i]), answer: idx.indexOf(q.answer) };
}

export const QUESTIONS = { junior: JUNIOR_QUESTIONS.map(arrange), senior: SENIOR_QUESTIONS.map(arrange) };
export const ALL_QUESTIONS = [...QUESTIONS.junior, ...QUESTIONS.senior];
export const questionById = (id) => ALL_QUESTIONS.find((q) => q.id === id) || null;
export const caseFor = (id) => QUESTION_CASES[id] || null;
