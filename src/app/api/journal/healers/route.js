import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getViewer } from '@/lib/classroom';
import { ensureHealersTable, captureReflections, courseActivity } from '@/lib/journal/healers';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const session = new URL(req.url).searchParams.get('session');
  await ensureHealersTable();
  if (session) {
    const rows = await sql`SELECT ref, body FROM healers_entries WHERE user_id = ${me.id} AND source = 'course' AND starts_with(ref, ${`${session}/`})`;
    return json({ entries: Object.fromEntries(rows.map((r) => [r.ref, r.body])) });
  }
  await captureReflections(me.id);
  const entries = await sql`SELECT id, source, title, place, kind, href, prompt, body, later, later_at, written_at FROM healers_entries
    WHERE user_id = ${me.id} ORDER BY written_at DESC, id DESC LIMIT 2000`;
  return json({ entries });
}

// Write or update the entry for a course activity.
export async function POST(req) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const { key, body } = await req.json().catch(() => ({}));
  const a = courseActivity(key);
  if (!a) return fail('Unknown activity.', 404);
  const text = String(body || '').replace(/\u0000/g, '').trim().slice(0, 8000);
  if (!text) return fail('Write a few words first.');
  await ensureHealersTable();
  await sql`INSERT INTO healers_entries (user_id, source, ref, title, place, kind, href, prompt, body)
    VALUES (${me.id}, 'course', ${key}, ${a.title}, ${a.place}, ${a.kind}, ${a.href}, ${a.prompt}, ${text})
    ON CONFLICT (user_id, source, ref) DO UPDATE SET body = EXCLUDED.body, written_at = NOW()`;
  return json({ ok: true });
}

// "Looking back": a later thought added to an entry. The original stays as written.
export async function PATCH(req) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const { id, later } = await req.json().catch(() => ({}));
  const text = String(later || '').replace(/\u0000/g, '').trim().slice(0, 8000) || null;
  await ensureHealersTable();
  const [r] = await sql`UPDATE healers_entries SET later = ${text}, later_at = CASE WHEN ${text}::text IS NULL THEN NULL ELSE NOW() END
    WHERE id = ${Number(id) || 0} AND user_id = ${me.id} RETURNING later, later_at`;
  return r ? json(r) : fail('Entry not found.', 404);
}
