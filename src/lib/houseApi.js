import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { ensureHouseTables, HOUSES } from '@/lib/houses';

// Signed-in cadet with their house (null when they haven't joined one yet).
export async function getCadet() {
  const me = await getViewer();
  if (!me) return null;
  await ensureHouseTables();
  const [u] = await sql`SELECT house FROM users WHERE id = ${me.id}`;
  return { ...me, house: u?.house || null, houseInfo: u?.house ? HOUSES[u.house] || null : null };
}

// Consecutive days with an answer, ending today (or yesterday if today isn't done yet).
export async function streakFor(userId, today) {
  const rows = await sql`SELECT to_char(day, 'YYYY-MM-DD') AS d FROM daily_answers
    WHERE user_id = ${userId} AND day > (${today}::date - 400) ORDER BY day DESC`;
  const set = new Set(rows.map((r) => r.d));
  const step = (k, n) => new Date(Date.parse(`${k}T00:00:00Z`) - n * 86400000).toISOString().slice(0, 10);
  let start = set.has(today) ? today : step(today, 1);
  let n = 0;
  while (set.has(step(start, n))) n++;
  return n;
}
