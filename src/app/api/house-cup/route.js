import { sql } from '@/lib/db';
import { json } from '@/lib/classroomApi';
import { getCadet } from '@/lib/houseApi';
import { ensureHouseTables, standings, seasonStart, POINTS, WELLNESS_WEEKLY_CAP } from '@/lib/houses';

export const dynamic = 'force-dynamic';

export async function GET() {
  await ensureHouseTables();
  const me = await getCadet().catch(() => null);
  const since = seasonStart();
  const table = await standings(since);
  let mine = null;
  if (me) {
    const [t] = await sql`SELECT COALESCE(SUM(points), 0)::int AS total,
      COALESCE(SUM(points) FILTER (WHERE category = 'wellness'), 0)::int AS wellness
      FROM house_points WHERE user_id = ${me.id} AND created_at >= ${since}`;
    const recent = await sql`SELECT points, reason, category, created_at FROM house_points
      WHERE user_id = ${me.id} ORDER BY created_at DESC LIMIT 12`;
    mine = { house: me.houseInfo, total: t.total, wellness: t.wellness, recent };
  }
  return json({ since, table, mine, points: POINTS, wellnessCap: WELLNESS_WEEKLY_CAP });
}
