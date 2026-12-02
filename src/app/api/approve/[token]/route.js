import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { ensureHouseTables, award, POINTS, HOUSES } from '@/lib/houses';
import { SPORTS } from '@/lib/sports';

export const dynamic = 'force-dynamic';

// A parent or guardian approves or declines a logged game or workout from the
// link in their email. No account needed; the token is single-purpose.
async function load(token) {
  await ensureHouseTables();
  if (!token || token.length < 20) return null;
  const [a] = await sql`SELECT a.*, to_char(a.day, 'YYYY-MM-DD') AS day_s, u.name AS cadet, u.house, u.id AS uid
    FROM activity_logs a JOIN users u ON u.id = a.user_id WHERE a.approve_token = ${token}`;
  return a || null;
}

export async function GET(_req, { params }) {
  const a = await load(params.token);
  if (!a) return fail('This link is not valid.', 404);
  return json({
    cadet: a.cadet,
    house: a.house ? HOUSES[a.house]?.name : null,
    source: a.source,
    kind: a.source === 'sport' ? SPORTS[a.kind]?.name || a.kind : a.kind,
    day: a.day_s,
    minutes: a.minutes,
    details: a.details,
    status: a.status,
  });
}

export async function POST(req, { params }) {
  const a = await load(params.token);
  if (!a) return fail('This link is not valid.', 404);
  if (a.status !== 'pending') return json({ status: a.status });
  const { decision } = await req.json().catch(() => ({}));
  const status = decision === 'approve' ? 'approved' : 'declined';
  await sql`UPDATE activity_logs SET status = ${status}, decided_at = NOW() WHERE id = ${a.id}`;
  let awarded = 0;
  if (status === 'approved') {
    const user = { id: a.uid, house: a.house };
    const pts = a.source === 'sport' ? POINTS.sportGame : (a.minutes >= 20 ? POINTS.workout : 0);
    if (pts) {
      const label = a.source === 'sport' ? `${SPORTS[a.kind]?.name || 'School'} game` : `${a.kind} workout`;
      awarded = (await award(user, { category: 'wellness', points: pts, reason: `${label} (${a.day_s})`, ref: `activity-${a.id}` })).awarded;
    }
  }
  return json({ status, awarded });
}
