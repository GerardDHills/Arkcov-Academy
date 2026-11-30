import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { json, fail } from '@/lib/classroomApi';
import { PROGRAMS, activityKey } from '@/lib/curriculum';

export const dynamic = 'force-dynamic';

// Every activity key a cadet can mark complete.
const KEYS = new Set(PROGRAMS.flatMap((p) => p.units.flatMap((u) => (u.sessions || []).flatMap((s) => s.activities.filter((a) => !a.soon).map((a) => activityKey(p, u, s, a))))));

let ready = false;
async function ensureTable() {
  if (ready) return;
  await sql`CREATE TABLE IF NOT EXISTS course_progress (
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    item_key VARCHAR(160) NOT NULL,
    completed_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, item_key)
  )`;
  ready = true;
}

// The viewer's finished course activities, plus who they are.
export async function GET() {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  await ensureTable();
  const rows = await sql`SELECT item_key FROM course_progress WHERE user_id = ${me.id}`;
  return json({
    done: rows.map((r) => r.item_key),
    me: { name: me.name, division: me.division, grade: me.grade, isStaff: me.isStaff },
  });
}

// Mark one activity done (or not done).
export async function POST(request) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const { key, done } = await request.json().catch(() => ({}));
  if (!KEYS.has(key)) return fail('Unknown activity.');
  await ensureTable();
  if (done) {
    await sql`INSERT INTO course_progress (user_id, item_key) VALUES (${me.id}, ${key}) ON CONFLICT DO NOTHING`;
  } else {
    await sql`DELETE FROM course_progress WHERE user_id = ${me.id} AND item_key = ${key}`;
  }
  return json({ ok: true });
}
