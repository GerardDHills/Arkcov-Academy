// The Healer's Journal: every reflection a cadet writes in lessons, cases,
// activities and course sessions, kept for good in one place.
import { sql } from '@/lib/db';
import { PROGRAMS, activityKey } from '@/lib/curriculum';

let ready = false;
export async function ensureHealersTable() {
  if (ready) return;
  await sql`CREATE TABLE IF NOT EXISTS healers_entries (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    source VARCHAR(10) NOT NULL,
    ref VARCHAR(200) NOT NULL,
    title VARCHAR(255) NOT NULL,
    place VARCHAR(200),
    kind VARCHAR(20),
    href TEXT,
    prompt TEXT,
    body TEXT NOT NULL,
    later TEXT,
    later_at TIMESTAMPTZ,
    written_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, source, ref)
  )`;
  await sql`CREATE INDEX IF NOT EXISTS healers_entries_user ON healers_entries (user_id, written_at DESC)`;
  ready = true;
}

// Copy classroom reflections in. step_progress keeps only the latest attempt, so
// this runs before and after each submission and nothing written is ever lost.
// Each different text is its own entry; running it again changes nothing.
export async function captureReflections(userId, stepId = null) {
  await ensureHealersTable();
  await sql`INSERT INTO healers_entries (user_id, source, ref, title, place, kind, href, prompt, body, written_at)
    SELECT sp.user_id, 'step', s.id || ':' || md5(t.body), s.title, COALESCE(p.room, p.title), s.kind, '/classroom/' || p.slug || '/' || s.id,
      COALESCE(s.data->'journal'->>'prompt', s.data->>'prompt'), t.body, sp.updated_at
    FROM step_progress sp JOIN program_steps s ON s.id = sp.step_id JOIN programs p ON p.id = s.program_id,
      LATERAL (SELECT btrim(COALESCE(NULLIF(sp.data->>'journal', ''), sp.data->>'response', '')) AS body) t
    WHERE sp.user_id = ${userId} AND t.body <> '' AND (${stepId}::int IS NULL OR s.id = ${stepId}::int)
    ON CONFLICT (user_id, source, ref) DO NOTHING`;
}

// Course activities a cadet writes about: reflections, and the question that ends a lesson.
const COURSE = new Map();
PROGRAMS.forEach((p) => p.units.forEach((u) => (u.sessions || []).forEach((s) => s.activities.forEach((a) => {
  if (a.soon) return;
  const prompt = a.kind === 'reflect' ? a.body : a.kind === 'lesson' ? a.question : null;
  if (prompt) COURSE.set(activityKey(p, u, s, a), { title: a.title, place: `${p.name}, Unit ${u.n}: ${u.title}`.slice(0, 200), kind: a.kind, href: `/courses/${p.slug}/${u.slug}/${s.slug}`, prompt });
}))));
export const courseActivity = (key) => COURSE.get(key) || null;
