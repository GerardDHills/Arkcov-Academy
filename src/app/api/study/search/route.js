import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent } from '@/lib/study/service';
import { plain } from '@/lib/study/outline';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const q = String(new URL(req.url).searchParams.get('q') || '').trim().slice(0, 80);
  if (q.length < 2) return json({ results: [] });
  const like = `%${q.replace(/[\\%_]/g, '\\$&')}%`;
  const rows = await sql`SELECT n.id, n.title, n.topic, n.title ILIKE ${like} AS hit,
      (SELECT b->>'x' FROM jsonb_array_elements(n.blocks) b WHERE b->>'x' ILIKE ${like} LIMIT 1) AS line
    FROM study_notes n WHERE n.user_id = ${me.id} AND n.kind = 'note' AND n.trashed_at IS NULL
      AND (n.title ILIKE ${like} OR EXISTS (SELECT 1 FROM jsonb_array_elements(n.blocks) b WHERE b->>'x' ILIKE ${like}))
    ORDER BY hit DESC, n.updated_at DESC LIMIT 30`;
  return json({ results: rows.map((r) => ({ id: r.id, title: r.title, topic: r.topic, line: r.line ? plain(r.line).slice(0, 140) : null })) });
}
