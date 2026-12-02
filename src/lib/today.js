// Today's mission and Nazareth's Question of the Day.
// Every cadet in a division gets the same question each day (so friends can
// talk about it), cycling through the bank in a fixed shuffled order.
import { QUESTIONS, caseFor } from '@/lib/questions';

const TZ = 'America/New_York';
export function dayKey(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}
const dayNumber = (key) => Math.floor(Date.parse(`${key}T00:00:00Z`) / 86400000);

// Deterministic shuffle (mulberry32) so the order is fixed but not grouped by topic.
function shuffled(list, seed) {
  let t = seed;
  const rnd = () => { t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const ORDER = { junior: shuffled(QUESTIONS.junior, 2008), senior: shuffled(QUESTIONS.senior, 2027) };

export function questionForDay(key, division = 'junior') {
  const list = ORDER[division === 'senior' ? 'senior' : 'junior'];
  return list[((dayNumber(key) % list.length) + list.length) % list.length];
}

// Rotating daily missions. `href` may use {case} for the question's related case.
const MISSIONS = [
  { id: 'case', title: 'Solve a patient case', text: 'Work through the case linked to today’s question, start to finish.', href: '/cases/code/{case}', fallback: '/cases' },
  { id: 'atlas', title: 'Explore the Body Atlas', text: 'Open the Atlas to today’s body system and read one section you haven’t seen.', href: '/atlas' },
  { id: 'journal', title: 'Write in your journal', text: 'In your Cadet Passport, write two sentences about something you learned today.', href: '/passport' },
  { id: 'move', title: 'Move for 20 minutes', text: 'Walk, practice, dance or play: 20 minutes of activity. Log it in Sports & Wellness.', href: '/wellness' },
  { id: 'superpower', title: 'Practice your superpower', text: 'Do one small thing today that uses your social superpower, and notice how it felt.', href: '/superpower' },
  { id: 'teach', title: 'Teach someone', text: 'Explain today’s question to a friend or family member in your own words.', href: null },
  { id: 'lesson', title: 'Take a lesson', text: 'Finish one lesson in your courses.', href: '/courses' },
];

export function missionForDay(key, question) {
  const m = MISSIONS[((dayNumber(key) * 3) % MISSIONS.length + MISSIONS.length) % MISSIONS.length];
  const code = question ? caseFor(question.id) : null;
  const href = m.href?.includes('{case}') ? (code ? m.href.replace('{case}', code) : m.fallback) : m.href;
  return { ...m, href };
}

// Public shape of a question: hide the answer until the cadet has answered.
export function publicQuestion(q, reveal) {
  return {
    id: q.id, kind: q.kind, system: q.system, stem: q.stem, options: q.options,
    ...(reveal ? { answer: q.answer, why: q.why } : {}),
    caseCode: caseFor(q.id),
  };
}
