// Checks Study Hall's engine: outline -> cards, Markdown round trips, scheduling
// and the review-more-often logic.
// Run: NODE_NO_WARNINGS=1 node --import ./tools/ext-loader.mjs tools/check-study.mjs
import assert from 'node:assert/strict';
import { parseMarkdown, toMarkdown, reconcile, cleanBlocks, plain, tokens } from '../src/lib/study/outline.js';
import { extractCards } from '../src/lib/study/cards.js';
import { detectTopic, TOPIC_IDS } from '../src/lib/study/topics.js';
import { masteryByTopic, targetRetention, weakConcepts, touchesConcept, examPressure, reasonsFor, level } from '../src/lib/study/mastery.js';
import { rate, isDue, recall, dueDate, preview } from '../src/lib/study/schedule.js';
import { SYSTEMS } from '../src/lib/cases/kit.js';
import { ALL_QUESTIONS } from '../src/lib/questions/index.js';

let n = 0;
const ok = (name, fn) => { fn(); n += 1; console.log('  ok', name); };
const cards = (md, title = 'Sickle cell disease', auto = true) => extractCards(parseMarkdown(md), { title, auto });
const fronts = (md, ...a) => cards(md, ...a).map((c) => c.front);

ok('written cards', () => {
  const c = cards('- HbF >> blocks sickling\n- Hydroxyurea :: raises HbF\n- fetal hemoglobin << What does HbF stand for?');
  assert.deepEqual(c.map((x) => [x.front, x.back]), [
    ['HbF', 'blocks sickling'], ['Hydroxyurea', 'raises HbF'], ['raises HbF', 'Hydroxyurea'], ['What does HbF stand for?', 'fetal hemoglobin']]);
});
ok('gene fusions and numbers are not cards', () => {
  assert.deepEqual(fronts('- ETV6::RUNX1 has a good prognosis\n- BCR::ABL1 and WBC >>500'), []);
  assert.deepEqual(fronts('- ETV6::RUNX1 >> favorable'), ['ETV6::RUNX1']);
});
ok('fill in the blank', () => {
  const c = cards('- {{Penicillin}} until age {{5}} prevents sepsis');
  assert.equal(c.length, 2);
  assert.equal(c[0].front, '[ … ] until age 5 prevents sepsis');
  assert.equal(c[1].back, 'Penicillin until age ==5== prevents sepsis');
});
ok('clinical headings become list cards, by heading or by indent', () => {
  const a = cards('## Complications\n- Stroke\n- Acute chest syndrome');
  assert.equal(a[0].front, 'Sickle cell disease: complications?');
  assert.deepEqual(a[0].items, ['Stroke', 'Acute chest syndrome']);
  const b = cards('- Nephrotic syndrome\n  - Causes:\n    - Minimal change disease\n    - FSGS', 'Kidney notes');
  assert.equal(b[0].front, 'Nephrotic syndrome: causes?');
  assert.deepEqual(b[0].path, ['Kidney notes', 'Nephrotic syndrome']);
});
ok('Term: definition is automatic, notes to self are not', () => {
  assert.deepEqual(fronts('- Ferritin: stored iron\n- Note: ask in class\n- MCV = size of the red cell\n- Source: lecture 4\n- see https://x.org'), ['Ferritin', 'MCV']);
  assert.deepEqual(fronts('- Treatment: hydroxyurea, transfusion'), ['Sickle cell disease: treatment?']);
  assert.deepEqual(fronts('- Ferritin: stored iron', 'x', false), []);
  assert.deepEqual(fronts('- [ ] Ferritin: look this up'), []);
});
ok('hyphenated terms are left alone', () => assert.deepEqual(fronts('- HbS-beta thalassemia is common\n- iron-deficiency anemia'), []));
ok('question with bullets', () => assert.deepEqual(cards('- What triggers a crisis?\n  - Cold\n  - Dehydration')[0].items, ['Cold', 'Dehydration']));
ok('list cards skip side notes', () => {
  const c = cards('## Complications\n- Stroke\n- Acute chest syndrome\n- HbF >> blocks sickling\n- {{Penicillin}} until 5\n> Fever is an emergency\n- [ ] ask about TCD');
  assert.deepEqual(c[0].items, ['Stroke', 'Acute chest syndrome']);
  assert.deepEqual(cards('## Differential diagnosis\n- ITP >> low platelets\n- ALL >> blasts')[0].items, ['ITP: low platelets', 'ALL: blasts']);
});
ok('sentences and lesson titles are not cards', () => {
  assert.deepEqual(fronts('- Your body has about 200 kinds of cells: skin, muscle, nerve'), []);
  assert.deepEqual(fronts(`## Lesson 1: What is a cell?\n- ${'A cell is the smallest unit of life and many living things are one single cell. '.repeat(2)}`), []);
});
ok('muted lines make no cards', () => {
  const b = parseMarkdown('- Ferritin: stored iron'); b[0].m = true;
  assert.equal(extractCards(b).length, 0);
});
ok('markdown round trip', () => {
  const md = '# Anemia\n- Small cells\n  - Iron deficiency\n    - Ferritin: low\n- [x] Read chapter\n> Always ask about periods\n---\nPlain text';
  assert.equal(toMarkdown(parseMarkdown(md)), md);
  assert.deepEqual(parseMarkdown('- a\n\t- b\n\t\t- c').map((b) => b.d), [0, 1, 2]);
  assert.deepEqual(parseMarkdown('1. a\n    - b\n2. c').map((b) => b.d), [0, 1, 0]);
});
ok('editing raw markdown keeps card history', () => {
  const a = parseMarkdown('- one\n- two\n- three');
  const b = reconcile(a, parseMarkdown('- zero\n- one\n- two, edited\n- three'));
  assert.equal(b[1].id, a[0].id); assert.equal(b[2].id, a[1].id); assert.equal(b[3].id, a[2].id);
  assert.equal(new Set(b.map((x) => x.id)).size, 4);
});
ok('server cleaning', () => {
  const c = cleanBlocks([{ id: 'abcd1', d: 7, t: 'script', x: 5 }, { id: 'abcd1', x: 'dup' }, null]);
  assert.equal(c[0].d, 0); assert.equal(c[0].t, 'b'); assert.notEqual(c[1].id, 'abcd1'); assert.equal(c.length, 3);
});
ok('inline tokens keep offsets', () => {
  const s = 'a **bold** and [[Iron]] {{x}} >> y';
  for (const t of tokens(s)) assert.equal(s.slice(t.o, t.o + t.x.length), t.x);
  assert.equal(plain('**HbF** is ==high=='), 'HbF is high');
});
ok('topics match the Academy', () => {
  SYSTEMS.forEach((s) => assert.ok(TOPIC_IDS.includes(s), s));
  ALL_QUESTIONS.forEach((q) => assert.ok(TOPIC_IDS.includes(q.system), q.system));
  assert.equal(detectTopic('Nephrotic syndrome'), 'Kidneys & Urinary Tract');
  assert.equal(detectTopic('Sickle cell disease'), 'Blood & Cancer');
  assert.equal(detectTopic('Asthma'), 'Lungs & Breathing');
  assert.equal(detectTopic('My favorite pasta recipes', 'boil water and add salt'), null);
  assert.equal(detectTopic('French Revolution', 'King Louis lost power in 1789'), null);
});

const now = new Date('2026-12-22T15:00:00Z');
const ago = (d) => new Date(now - d * 864e5);
ok('scheduling: again < hard < good < easy, and intervals grow', () => {
  let c = rate(null, 3, 0.9, now); c = rate(c, 3, 0.9, new Date(+now + 6e5));
  const first = dueDate(c, 0.9) - new Date(c.last_review);
  const at = dueDate(c, 0.9); const d = rate(c, 3, 0.9, at);
  assert.ok(dueDate(d, 0.9) - at > first);
  assert.equal(preview(null, 0.9, now).length, 4);
  assert.ok(rate(c, 1, 0.9, at).stability < rate(c, 2, 0.9, at).stability);
  assert.ok(rate(c, 2, 0.9, at).stability < rate(c, 4, 0.9, at).stability);
});
ok('missing questions brings the same cards back sooner', () => {
  const T = 'Kidneys & Urinary Tract';
  const miss = Array.from({ length: 6 }, (_, i) => ({ topic: T, source: 'question', value: 0, at: ago(i) }));
  const ace = miss.map((e) => ({ ...e, value: 1 }));
  const weak = targetRetention(masteryByTopic(miss, +now)[T].mastery);
  const strong = targetRetention(masteryByTopic(ace, +now)[T].mastery);
  assert.ok(weak > 0.9 && strong < 0.9, `${weak} ${strong}`);
  const card = { state: 2, stability: 20, difficulty: 5, reps: 5, lapses: 0, learning_steps: 0, scheduled_days: 20, elapsed_days: 0, last_review: ago(12), due: ago(-8) };
  assert.equal(isDue(card, weak, now), true); // pulled forward
  assert.equal(isDue(card, 0.9, now), false);
  const w = (dueDate(card, weak) - card.last_review) / 864e5; const s = (dueDate(card, strong) - card.last_review) / 864e5;
  console.log(`     same memory: weak topic returns after ${w} days, average 20, strong ${s}`);
  assert.ok(w < 14 && s > 24);
  assert.ok(recall(card, now) < 1);
});
ok('old mistakes fade, one mistake is not "weak"', () => {
  const T = 'Skin';
  const one = masteryByTopic([{ topic: T, source: 'question', value: 0, at: now }], +now)[T];
  assert.equal(level(one).id, 'new');
  const old = masteryByTopic(Array.from({ length: 5 }, () => ({ topic: T, source: 'question', value: 0, at: ago(200) })), +now)[T];
  const fresh = masteryByTopic(Array.from({ length: 5 }, () => ({ topic: T, source: 'question', value: 0, at: now })), +now)[T];
  assert.ok(old.mastery > fresh.mastery + 0.2);
});
ok('easy self-graded cards cannot hide failed assessments', () => {
  const T = 'Blood & Cancer';
  const ev = [...Array.from({ length: 300 }, () => ({ topic: T, source: 'card', value: 1, at: now })), { topic: T, source: 'outside', value: 0.3, at: now }, { topic: T, source: 'sim', value: 0.35, at: now }];
  const m = masteryByTopic(ev, +now)[T];
  assert.ok(m.mastery < 0.72, m.mastery);
});
ok('missed concepts lift matching cards until answered right', () => {
  const ev = [{ source: 'question', topic: 'x', value: 0, words: ['sickle', 'pain'], at: ago(3) }, { source: 'question', topic: 'x', value: 0, words: ['ferritin'], at: ago(3) }, { source: 'question', topic: 'x', value: 1, words: ['ferritin'], at: ago(1) }];
  assert.deepEqual(weakConcepts(ev, +now), ['sickle']);
  assert.ok(touchesConcept('Sickle cell disease: treatment?', ['sickle']));
  assert.ok(!touchesConcept('Pain in the knee', ['sickle']));
});
ok('exam pressure', () => {
  const s = { exam_date: '2026-12-27', exam_topics: ['Skin'] };
  assert.equal(examPressure('Skin', s, +now), 1);
  assert.equal(examPressure('Newborn', s, +now), 0);
  assert.equal(examPressure('Skin', { exam_date: '2026-12-01', exam_topics: [] }, +now), 0);
});
ok('reasons are readable', () => {
  const T = 'Skin';
  const m = masteryByTopic([{ topic: T, source: 'question', value: 0, at: now }, { topic: T, source: 'case', value: 0.45, label: 'The Itchy Night', at: now }], +now)[T];
  assert.deepEqual(reasonsFor(T, m, { due: 4 }, +now), ['Missed 1 of 1 question', '45% on The Itchy Night', '4 cards due']);
});
console.log(`Study Hall engine: ${n} checks passed`);
