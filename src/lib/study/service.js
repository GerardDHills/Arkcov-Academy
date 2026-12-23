// Study Hall: tables, saving notes, building the review queue and reading every
// scored activity in the Academy as evidence. Server only.
import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { ensureHouseTables } from '@/lib/houses';
import { ensureSimTables } from '@/lib/sim/service';
import { questionById } from '@/lib/questions';
import { dayKey } from '@/lib/today';
import { extractCards } from './cards';
import { plain } from './outline';
import { detectTopic, detectSubject, allowedIn, isTopic, ROOM_TOPIC } from './topics';
import {
  masteryByTopic, targetRetention, weakConcepts, touchesConcept, examPressure, RATING_VALUE, PRIOR,
} from './mastery';
import { isDue, recall, dueDate, preview } from './schedule';

let ready = false;
export async function ensureStudyTables() {
  if (ready) return;
  await ensureHouseTables();
  await ensureSimTables();
  await sql`CREATE TABLE IF NOT EXISTS study_notes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_id INTEGER REFERENCES study_notes(id) ON DELETE SET NULL,
    kind VARCHAR(10) NOT NULL DEFAULT 'note',
    title VARCHAR(200) NOT NULL DEFAULT 'Untitled',
    topic VARCHAR(60),
    blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
    auto_cards BOOLEAN NOT NULL DEFAULT true,
    favorite BOOLEAN NOT NULL DEFAULT false,
    source VARCHAR(120),
    rev INTEGER NOT NULL DEFAULT 1,
    trashed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
  )`;
  // 'study' notes live in Study Hall, 'journal' notes and files in the Journal. Cards from both are reviewed together.
  await sql`ALTER TABLE study_notes ADD COLUMN IF NOT EXISTS area VARCHAR(10) NOT NULL DEFAULT 'study'`;
  await sql`CREATE TABLE IF NOT EXISTS study_files (
    note_id INTEGER PRIMARY KEY REFERENCES study_notes(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    secret VARCHAR(80) NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(8) NOT NULL,
    size INTEGER NOT NULL,
    pages JSONB NOT NULL DEFAULT '[]'::jsonb,
    scanned BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS study_notes_user ON study_notes (user_id, updated_at DESC)`;
  await sql`CREATE TABLE IF NOT EXISTS study_cards (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    note_id INTEGER NOT NULL REFERENCES study_notes(id) ON DELETE CASCADE,
    key VARCHAR(60) NOT NULL,
    data JSONB NOT NULL,
    pos INTEGER NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT true,
    suspended BOOLEAN NOT NULL DEFAULT false,
    fsrs JSONB,
    reps INTEGER NOT NULL DEFAULT 0,
    first_seen TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (note_id, key)
  )`;
  await sql`CREATE INDEX IF NOT EXISTS study_cards_user ON study_cards (user_id) WHERE active`;
  await sql`CREATE TABLE IF NOT EXISTS study_reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    card_id INTEGER NOT NULL REFERENCES study_cards(id) ON DELETE CASCADE,
    topic VARCHAR(60),
    rating SMALLINT NOT NULL,
    ms INTEGER,
    before JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;
  await sql`CREATE INDEX IF NOT EXISTS study_reviews_user ON study_reviews (user_id, created_at DESC)`;
  await sql`CREATE TABLE IF NOT EXISTS study_evidence (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    source VARCHAR(12) NOT NULL,
    ref VARCHAR(120) NOT NULL,
    topic VARCHAR(60) NOT NULL,
    value REAL NOT NULL,
    label VARCHAR(160),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, source, ref)
  )`;
  await sql`CREATE TABLE IF NOT EXISTS study_settings (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    new_per_day INTEGER NOT NULL DEFAULT 15,
    exam_name VARCHAR(80),
    exam_date DATE,
    exam_topics JSONB NOT NULL DEFAULT '[]'::jsonb
  )`;
  await sql`CREATE TABLE IF NOT EXISTS study_ai_use (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day DATE NOT NULL,
    n INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
  )`;
  ready = true;
}

// Signed-in student with the tables ready, or null.
export async function getStudent() {
  const me = await getViewer();
  if (!me) return null;
  await ensureStudyTables();
  return { ...me, paid: me.isStaff || ['member', 'family', 'admin'].includes(me.role) };
}

export async function ownNote(userId, id) {
  const [n] = await sql`SELECT * FROM study_notes WHERE id = ${Number(id) || 0} AND user_id = ${userId}`;
  return n || null;
}

export async function getSettings(userId) {
  const [s] = await sql`SELECT new_per_day, exam_name, to_char(exam_date, 'YYYY-MM-DD') AS exam_date, exam_topics FROM study_settings WHERE user_id = ${userId}`;
  return s || { new_per_day: 15, exam_name: null, exam_date: null, exam_topics: [] };
}

export const topicFor = (note) => {
  if (allowedIn(note.area, note.topic)) return note.topic;
  const text = (note.blocks || []).map((b) => plain(b.x)).join(' ');
  return note.area === 'journal' ? detectSubject(note.title, text) : detectTopic(note.title, text);
};

// Make the stored cards match the note. A card keeps its history as long as its
// line exists, and gets it back if a deleted line is restored. A note without a
// medical topic keeps its text, but its cards stay off.
export async function syncCards(note) {
  const on = allowedIn(note.area, note.topic) && !note.trashed_at && note.kind === 'note';
  const cards = on ? extractCards(note.blocks, { title: note.title, auto: note.auto_cards }) : [];
  const rows = cards.map(({ key, ...data }, pos) => ({ key, data, pos }));
  await sql`WITH incoming AS (
      SELECT * FROM jsonb_to_recordset(${JSON.stringify(rows)}::jsonb) AS x(key text, data jsonb, pos int)
    ), off AS (
      UPDATE study_cards SET active = false
      WHERE note_id = ${note.id} AND active AND key NOT IN (SELECT key FROM incoming)
    )
    INSERT INTO study_cards (user_id, note_id, key, data, pos)
    SELECT ${note.user_id}::int, ${note.id}::int, key, data, pos FROM incoming
    ON CONFLICT (note_id, key) DO UPDATE SET data = EXCLUDED.data, pos = EXCLUDED.pos, active = true`;
  return rows.length;
}

// ---- Evidence from the whole Academy ---------------------------------------
// Read live from where each activity already saves its score, so everything a
// student did before Study Hall existed counts too.
export async function gatherEvidence(userId) {
  const [daily, steps, sims, own, reviews] = await Promise.all([
    sql`SELECT question_id, correct, created_at AS at FROM daily_answers
      WHERE user_id = ${userId} AND choice IS NOT NULL AND created_at > NOW() - INTERVAL '240 days'`,
    sql`SELECT sp.score, sp.updated_at AS at, s.kind, s.title, s.data->>'system' AS system, p.slug AS room,
        jsonb_path_query_first(s.data, '$.stages[*] ? (@.type == "differential").modes.senior.options[*] ? (@.fit == "leading").label') AS dx
      FROM step_progress sp JOIN program_steps s ON s.id = sp.step_id JOIN programs p ON p.id = s.program_id
      WHERE sp.user_id = ${userId} AND sp.score IS NOT NULL AND s.kind IN ('case', 'lesson', 'quiz', 'simulation')
        AND sp.updated_at > NOW() - INTERVAL '240 days'`,
    sql`SELECT ss.score, ss.ended_at AS at, s.title, s.data->>'system' AS system,
        jsonb_path_query_first(s.data, '$.stages[*] ? (@.type == "differential").modes.senior.options[*] ? (@.fit == "leading").label') AS dx
      FROM sim_sessions ss JOIN program_steps s ON s.id = ss.step_id
      WHERE ss.user_id = ${userId} AND ss.score IS NOT NULL AND ss.ended_at > NOW() - INTERVAL '240 days'`,
    sql`SELECT id, source, ref, topic, value, label, created_at AS at FROM study_evidence
      WHERE user_id = ${userId} AND created_at > NOW() - INTERVAL '240 days'`,
    sql`SELECT topic, rating, created_at AS at FROM study_reviews
      WHERE user_id = ${userId} AND created_at > NOW() - INTERVAL '120 days' ORDER BY created_at DESC LIMIT 3000`,
  ]);
  const out = [];
  for (const r of daily) {
    const q = questionById(r.question_id);
    if (q) out.push({ source: 'question', topic: q.system, value: r.correct ? 1 : 0, words: q.keywords, at: r.at });
  }
  for (const r of steps) {
    const topic = isTopic(r.system) ? r.system : ROOM_TOPIC[r.room];
    if (topic) out.push({ source: r.kind === 'case' ? 'case' : 'lesson', topic, value: r.score / 100, label: r.title, words: r.kind === 'case' && r.dx ? [r.dx] : [], at: r.at });
  }
  for (const r of sims) if (isTopic(r.system)) out.push({ source: 'sim', topic: r.system, value: r.score / 100, label: `${r.title} (simulation)`, words: r.dx ? [r.dx] : [], at: r.at });
  for (const r of own) {
    const q = r.source === 'checkup' ? questionById(r.ref.split('@')[0]) : null;
    out.push({ id: r.id, source: r.source, topic: r.topic, value: r.value, label: r.label, words: q?.keywords || [], at: r.at });
  }
  for (const r of reviews) if (r.topic) out.push({ source: 'card', topic: r.topic, value: RATING_VALUE[r.rating] ?? 0, at: r.at });
  return out;
}

// Everything the scheduler needs to know about a student, in one object.
export async function studentModel(userId, now = new Date()) {
  const [evidence, settings] = await Promise.all([gatherEvidence(userId), getSettings(userId)]);
  const mastery = masteryByTopic(evidence, +now);
  const concepts = weakConcepts(evidence, +now);
  const targetFor = (topic, text = '') => targetRetention(mastery[topic]?.mastery ?? PRIOR.value, {
    concept: touchesConcept(text, concepts), exam: examPressure(topic, settings, +now),
  });
  return { evidence, settings, mastery, concepts, targetFor };
}

export const cardText = (d) => [d.front, d.back, ...(d.items || []), ...(d.path || [])].join(' ');

export async function loadCards(userId, noteId = null) {
  return noteId
    ? sql`SELECT c.id, c.key, c.data, c.pos, c.fsrs, c.reps, c.suspended, c.note_id, n.title AS note_title, n.topic, n.area FROM study_cards c JOIN study_notes n ON n.id = c.note_id
        WHERE c.user_id = ${userId} AND c.note_id = ${noteId} AND c.active ORDER BY c.pos`
    : sql`SELECT c.id, c.key, c.data, c.pos, c.fsrs, c.reps, c.suspended, c.note_id, n.title AS note_title, n.topic, n.area FROM study_cards c JOIN study_notes n ON n.id = c.note_id
        WHERE c.user_id = ${userId} AND c.active AND n.trashed_at IS NULL ORDER BY c.note_id, c.pos`;
}

export async function newLeftToday(userId, perDay) {
  const today = dayKey();
  const [r] = await sql`SELECT COUNT(*)::int AS n FROM study_cards WHERE user_id = ${userId}
    AND first_seen IS NOT NULL AND to_char(first_seen AT TIME ZONE 'America/New_York', 'YYYY-MM-DD') = ${today}`;
  return Math.max(0, perDay - r.n);
}

// The review queue. Due cards first, the most urgent on top; new cards are mixed
// in, starting with the weakest topics. `noteId` or `topic` narrows it; `all`
// practices every card in the selection whether or not it is due.
export async function buildQueue(userId, { topic = null, noteId = null, all = false, limit = 60 } = {}, now = new Date()) {
  const [model, cards] = await Promise.all([studentModel(userId, now), loadCards(userId, noteId)]);
  const fresh = [];
  const due = [];
  for (const c of cards) {
    if (c.suspended || (topic && c.topic !== topic)) continue;
    const text = cardText(c.data);
    const target = model.targetFor(c.topic, text);
    const r = recall(c.fsrs, now);
    const item = { ...c, target, recall: r, concept: touchesConcept(text, model.concepts) };
    if (!c.fsrs) fresh.push(item);
    else if (all || isDue(c.fsrs, target, now)) due.push(item);
  }
  const weak = (c) => 1 - (model.mastery[c.topic]?.mastery ?? PRIOR.value);
  // How far recall has slipped below its target, plus how weak the topic is.
  due.sort((a, b) => ((b.target - b.recall) * 2 + weak(b)) - ((a.target - a.recall) * 2 + weak(a)));
  fresh.sort((a, b) => (Number(b.concept) - Number(a.concept)) || (weak(b) - weak(a)) || (a.note_id - b.note_id) || (a.pos - b.pos));
  const room = all ? fresh.length : await newLeftToday(userId, model.settings.new_per_day);
  const newOnes = fresh.slice(0, room);
  const counts = { due: due.length, fresh: newOnes.length, waiting: fresh.length - newOnes.length };

  // Three reviews, then one new card, and don't show both directions back to back.
  const mixed = [];
  const d = [...due]; const f = [...newOnes];
  while ((d.length || f.length) && mixed.length < limit) {
    for (let i = 0; i < 3 && d.length; i++) mixed.push(d.shift());
    if (f.length) mixed.push(f.shift());
  }
  for (let i = 1; i < mixed.length; i++) {
    const same = (a, b) => a.note_id === b.note_id && a.data.block === b.data.block;
    if (same(mixed[i], mixed[i - 1])) {
      const j = mixed.findIndex((x, k) => k > i && !same(x, mixed[i - 1]));
      if (j > 0) [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }
  }
  return { model, counts, queue: mixed.slice(0, limit).map((c) => forReview(c, now)) };
}

export function forReview(c, now = new Date()) {
  // Say so when a card came back ahead of the usual schedule, and why.
  let why = null;
  if (c.fsrs && c.fsrs.state === 2 && c.recall > 0.9 && c.recall <= c.target) why = c.concept ? 'Back early: you recently missed a question on this' : `Back early: ${c.topic} needs more practice`;
  return {
    id: c.id, noteId: c.note_id, area: c.area, note: c.note_title, topic: c.topic, reps: c.reps, isNew: !c.fsrs, why,
    kind: c.data.kind, front: c.data.front, back: c.data.back, items: c.data.items || null, path: c.data.path || [], block: c.data.block,
    next: preview(c.fsrs, c.target, now),
  };
}

export function cardStatus(c, model, now = new Date()) {
  const target = model.targetFor(c.topic, cardText(c.data));
  const due = c.fsrs ? dueDate(c.fsrs, target, now) : null;
  return { id: c.id, key: c.key, suspended: c.suspended, reps: c.reps, due: due ? due.toISOString() : null, recall: c.fsrs ? Math.round(recall(c.fsrs, now) * 100) : null };
}

export async function studyStreak(userId) {
  const rows = await sql`SELECT DISTINCT to_char(created_at AT TIME ZONE 'America/New_York', 'YYYY-MM-DD') AS d FROM study_reviews
    WHERE user_id = ${userId} AND created_at > NOW() - INTERVAL '400 days'`;
  const set = new Set(rows.map((r) => r.d));
  const back = (k, n) => new Date(Date.parse(`${k}T00:00:00Z`) - n * 86400000).toISOString().slice(0, 10);
  const today = dayKey();
  const start = set.has(today) ? today : back(today, 1);
  let n = 0;
  while (set.has(back(start, n))) n += 1;
  return n;
}
