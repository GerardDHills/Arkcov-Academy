// How Study Hall decides what a student should review more often.
//
// 1. Evidence. Every scored thing the student does is a piece of evidence about a
//    topic, worth 0 to 1, with a weight for how much it tells us.
// 2. Mastery. A weighted average per topic. Older evidence counts for less (half
//    as much every 45 days), and it starts from a neutral 60% so one bad question
//    doesn't brand a topic as weak.
// 3. Target recall. Each card is due when the student's predicted chance of
//    remembering it falls to a target. The target is 90% for an average topic,
//    higher for weak ones (cards come back sooner) and a little lower for strong
//    ones (cards come back later).
// Pure functions, no database: tools/check-study.mjs tests them.

export const HALF_LIFE_DAYS = 45;
export const PRIOR = { value: 0.6, weight: 2 };
export const WEIGHT = { card: 0.35, question: 1, checkup: 1, atlas: 1, lesson: 2, case: 2.5, sim: 3, outside: 4 };
// Flashcards are self-graded and plentiful, so together they can never outweigh this much.
export const CARD_CAP = 5;
export const BASE_RETENTION = 0.9;
export const RATING_VALUE = { 1: 0, 2: 0.6, 3: 1, 4: 1 };

const DAY = 86400000;
export const decay = (at, now) => 0.5 ** (Math.max(0, now - new Date(at).getTime()) / DAY / HALF_LIFE_DAYS);

export function masteryByTopic(evidence, now = Date.now()) {
  const by = {};
  for (const e of evidence) {
    if (!e.topic) continue;
    const t = (by[e.topic] ||= { cardW: 0, cardV: 0, w: 0, v: 0, n: 0, items: [] });
    const w = (WEIGHT[e.source] || 1) * decay(e.at, now);
    if (e.source === 'card') { t.cardW += w; t.cardV += w * e.value; } else { t.w += w; t.v += w * e.value; t.n += 1; }
    t.items.push(e);
  }
  const out = {};
  for (const [topic, t] of Object.entries(by)) {
    const scale = t.cardW > CARD_CAP ? CARD_CAP / t.cardW : 1;
    const W = t.w + t.cardW * scale;
    const V = t.v + t.cardV * scale;
    out[topic] = {
      mastery: (PRIOR.value * PRIOR.weight + V) / (PRIOR.weight + W),
      weight: W,
      enough: W >= 2.5, // below this we say "getting to know you" instead of a level
      items: t.items,
    };
  }
  return out;
}

export function targetRetention(mastery = PRIOR.value, { concept = false, exam = 0 } = {}) {
  let r = BASE_RETENTION + (PRIOR.value - mastery) * 0.1; // 60% mastery -> 90% target
  if (concept) r += 0.02; // the card covers something recently missed
  r += 0.02 * exam; // 0..1 as an exam on this topic gets close
  return Math.max(0.86, Math.min(0.96, r));
}

// 0 far away, 1 in the last week, for topics on the exam.
export function examPressure(topic, settings, now = Date.now()) {
  if (!settings?.exam_date) return 0;
  const topics = settings.exam_topics || [];
  if (topics.length && !topics.includes(topic)) return 0;
  const days = (Date.parse(`${settings.exam_date}T23:59:59Z`) - now) / DAY;
  if (days < 0 || days > 60) return 0;
  return Math.min(1, Math.max(0, 1 - (days - 7) / 53));
}

export function level(m) {
  if (!m || !m.enough) return { id: 'new', label: 'Getting to know you' };
  if (m.mastery < 0.55) return { id: 'weak', label: 'Needs work' };
  if (m.mastery < 0.72) return { id: 'building', label: 'Building' };
  if (m.mastery < 0.86) return { id: 'solid', label: 'Solid' };
  return { id: 'strong', label: 'Strong' };
}

// Plain-language reasons, so a student can always see why a topic is on top.
export function reasonsFor(topic, m, { due = 0, exam = 0, examDays = null } = {}, now = Date.now()) {
  const recent = (m?.items || []).filter((e) => now - new Date(e.at).getTime() < 60 * DAY);
  const out = [];
  const qs = recent.filter((e) => ['question', 'checkup', 'atlas'].includes(e.source));
  const missed = qs.filter((e) => e.value < 0.5).length;
  if (missed) out.push(`Missed ${missed} of ${qs.length} question${qs.length === 1 ? '' : 's'}`);
  const scored = recent.filter((e) => ['case', 'sim', 'lesson', 'outside'].includes(e.source)).sort((a, b) => a.value - b.value);
  if (scored.length && scored[0].value < 0.75) out.push(`${Math.round(scored[0].value * 100)}% on ${scored[0].label || 'a scored activity'}`);
  const cards = recent.filter((e) => e.source === 'card');
  const forgot = cards.filter((e) => e.value === 0).length;
  if (forgot >= 2 && forgot / cards.length >= 0.15) out.push(`Forgot ${forgot} of ${cards.length} recent cards`);
  if (due) out.push(`${due} card${due === 1 ? '' : 's'} due`);
  if (exam > 0 && examDays !== null) out.push(examDays <= 0 ? 'Exam today' : `Exam in ${examDays} day${examDays === 1 ? '' : 's'}`);
  return out;
}

export const priorityScore = (m, { due = 0, exam = 0 } = {}) => (1 - (m?.mastery ?? PRIOR.value)) + Math.min(0.15, due * 0.01) + 0.2 * exam;

// Words too general to say which concept was missed.
const GENERIC = new Set(('pain fever tired chest protein gene genes period heart lung lungs brain blood child baby test kidney skin cell cells water sugar bone bones muscle '
  + 'energy inherit cough rash belly head stomach acute chronic disease syndrome type primary severe infection failure deficiency crisis injury and the with from of in to').split(' '));
export function conceptWords(list) {
  return [...new Set(list.flatMap((k) => String(k || '').toLowerCase().match(/[a-z][a-z0-9-]{3,}/g) || []).filter((w) => !GENERIC.has(w)))];
}
// Concepts missed recently and not yet answered right since.
export function weakConcepts(evidence, now = Date.now()) {
  const latest = new Map();
  for (const e of [...evidence].sort((a, b) => new Date(a.at) - new Date(b.at))) {
    if (e.source === 'card' || !e.words?.length || now - new Date(e.at).getTime() > 60 * DAY) continue;
    for (const w of conceptWords(e.words)) latest.set(w, e.value);
  }
  return [...latest].filter(([, v]) => v < 0.7).map(([w]) => w);
}
export function touchesConcept(text, concepts) {
  if (!concepts.length) return false;
  const s = ` ${String(text).toLowerCase()} `;
  return concepts.some((w) => new RegExp(`[^a-z]${w.replace(/[-]/g, '\\-')}`).test(s));
}
