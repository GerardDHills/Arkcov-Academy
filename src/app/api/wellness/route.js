import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getCadet } from '@/lib/houseApi';
import { notify, newCode, siteUrl } from '@/lib/classroom';
import { SPORTS, WORKOUTS } from '@/lib/sports';
import { WELLNESS_WEEKLY_CAP } from '@/lib/houses';
import { fitbitConfigured } from '@/lib/fitbit';

export const dynamic = 'force-dynamic';

export async function GET() {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  const logs = await sql`SELECT id, source, kind, to_char(day, 'YYYY-MM-DD') AS day, minutes, details, status, created_at
    FROM activity_logs WHERE user_id = ${me.id} ORDER BY day DESC, id DESC LIMIT 40`;
  const [w] = await sql`SELECT COALESCE(SUM(points), 0)::int AS pts FROM house_points
    WHERE user_id = ${me.id} AND category = 'wellness' AND created_at >= date_trunc('week', NOW())`;
  const [fb] = await sql`SELECT fitbit_user, last_sync FROM fitbit_links WHERE user_id = ${me.id}`;
  return json({
    house: me.houseInfo,
    guardian: me.guardian_email ? { name: me.guardian_name, email: me.guardian_email } : null,
    logs,
    weekWellness: w.pts,
    cap: WELLNESS_WEEKLY_CAP,
    fitbit: { configured: fitbitConfigured(), linked: Boolean(fb), lastSync: fb?.last_sync || null },
  });
}

// Log a school game or a workout. Points count once a parent or guardian approves.
export async function POST(req) {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  if (!me.guardian_email) return fail('Add a parent or guardian email first, so they can approve your activity.');
  const b = await req.json().catch(() => ({}));
  const day = String(b.day || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return fail('Pick the date.');
  const d = Date.parse(`${day}T12:00:00Z`);
  if (d > Date.now() + 86400000 || d < Date.now() - 30 * 86400000) return fail('Log activity from the last 30 days.');
  const minutes = Math.max(0, Math.min(600, Math.round(Number(b.minutes) || 0)));
  let source; let kind; let details;
  if (b.type === 'sport') {
    const sport = SPORTS[b.sport];
    if (!sport) return fail('Pick a sport.');
    source = 'sport'; kind = b.sport;
    const stats = {};
    for (const k of sport.stats) { const v = String(b.stats?.[k] ?? '').trim().slice(0, 40); if (v) stats[k] = v; }
    details = { school: String(b.school || '').slice(0, 80), opponent: String(b.opponent || '').slice(0, 80), level: String(b.level || '').slice(0, 30), stats };
  } else if (b.type === 'workout') {
    if (!WORKOUTS.includes(b.workout)) return fail('Pick a workout type.');
    if (minutes < 10) return fail('Log workouts of 10 minutes or more.');
    source = 'workout'; kind = b.workout; details = { note: String(b.note || '').slice(0, 140) };
  } else return fail('Unknown activity.');
  const token = newCode(32);
  const [row] = await sql`INSERT INTO activity_logs (user_id, source, kind, day, minutes, details, approve_token)
    VALUES (${me.id}, ${source}, ${kind}, ${day}::date, ${minutes}, ${JSON.stringify(details)}::jsonb, ${token}) RETURNING id`;
  const what = source === 'sport' ? `a ${SPORTS[kind].name} game` : `a ${kind.toLowerCase()} workout (${minutes} minutes)`;
  const sent = await notify({
    to: me.guardian_email,
    subject: `${me.name} logged ${what} at Arkcov Academy`,
    body: `Hello${me.guardian_name ? ` ${me.guardian_name}` : ''},\n\n${me.name} logged ${what} on ${day} for House Cup wellness points.\n\nPlease review and approve it here:\n${siteUrl()}/approve/${token}\n\nPoints only count after you approve. If this doesn't look right, you can decline it on the same page.\n\nArkcov Academy`,
    kind: 'activity-approval',
    refId: row.id,
  });
  return json({ ok: true, id: row.id, emailed: sent.sent });
}
