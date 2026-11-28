import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { json, fail } from '@/lib/classroomApi';
import { ensureSimTables } from '@/lib/sim/service';

export const dynamic = 'force-dynamic';

// Cadet: their own sessions. Faculty with ?review=1: recorded sessions to review.
export async function GET(req) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  await ensureSimTables();
  const review = new URL(req.url).searchParams.get('review') === '1';
  if (review) {
    if (!me.isStaff) return fail('Faculty only.', 403);
    const rows = await sql`SELECT ss.id, ss.case_code, ss.score, ss.status, ss.started_at, ss.reviewed_at, ss.feedback IS NOT NULL AS has_feedback,
        u.name AS cadet_name, u.grade, ps.title AS case_title
      FROM sim_sessions ss JOIN users u ON u.id = ss.user_id JOIN program_steps ps ON ps.id = ss.step_id
      WHERE ss.record = true AND ss.status IN ('ended', 'graded')
      ORDER BY (ss.reviewed_at IS NULL) DESC, ss.started_at DESC LIMIT 100`;
    return json({ sessions: rows });
  }
  const rows = await sql`SELECT ss.id, ss.case_code, ss.score, ss.status, ss.record, ss.started_at, ss.reviewed_at, ps.title AS case_title,
      ps.data->'patient'->>'name' AS patient
    FROM sim_sessions ss JOIN program_steps ps ON ps.id = ss.step_id
    WHERE ss.user_id = ${me.id} AND ss.status IN ('ended', 'graded') ORDER BY ss.started_at DESC LIMIT 50`;
  return json({ sessions: rows });
}
