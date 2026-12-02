// Arkcov Academy houses and the House Cup.
// Every cadet joins the house of their top social superpower (from the Social
// Superpower Assessment). Points come from daily questions and missions
// (academic) and from real-life sports, workouts and Fitbit activity (wellness).
import { sql as vercelSql } from '@vercel/postgres';
import { sql } from '@/lib/db';

export { HOUSES, HOUSE_ORDER, POINTS, WELLNESS_WEEKLY_CAP } from '@/lib/houseDefs';
import { HOUSES, HOUSE_ORDER, POINTS, WELLNESS_WEEKLY_CAP } from '@/lib/houseDefs';

let ready = false;
export async function ensureHouseTables() {
  if (ready) return;
  await vercelSql`ALTER TABLE users ADD COLUMN IF NOT EXISTS house VARCHAR(20)`;
  await vercelSql`ALTER TABLE users ADD COLUMN IF NOT EXISTS house_joined_at TIMESTAMP`;
  await vercelSql`CREATE TABLE IF NOT EXISTS house_points (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    house VARCHAR(20) NOT NULL,
    category VARCHAR(20) NOT NULL,
    points INTEGER NOT NULL,
    reason TEXT,
    ref VARCHAR(120) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE (user_id, ref)
  )`;
  await vercelSql`CREATE TABLE IF NOT EXISTS daily_answers (
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    day DATE NOT NULL,
    question_id VARCHAR(10) NOT NULL,
    choice INTEGER,
    correct BOOLEAN,
    mission_done BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    PRIMARY KEY (user_id, day)
  )`;
  await vercelSql`CREATE TABLE IF NOT EXISTS activity_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    source VARCHAR(12) NOT NULL,
    kind VARCHAR(40) NOT NULL,
    day DATE NOT NULL,
    minutes INTEGER,
    details JSONB DEFAULT '{}'::jsonb,
    status VARCHAR(12) DEFAULT 'pending',
    approve_token VARCHAR(48),
    decided_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
  )`;
  await vercelSql`CREATE TABLE IF NOT EXISTS fitbit_links (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    fitbit_user VARCHAR(40),
    access_token TEXT,
    refresh_token TEXT,
    expires_at TIMESTAMP,
    last_sync TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
  )`;
  ready = true;
}

// Award points once per ref (idempotent). Wellness points respect the weekly cap.
export async function award(user, { category, points, reason, ref }) {
  if (!user?.house) return { awarded: 0, reason: 'no-house' };
  let pts = points;
  if (category === 'wellness') {
    const [w] = await sql`SELECT COALESCE(SUM(points), 0)::int AS total FROM house_points
      WHERE user_id = ${user.id} AND category = 'wellness' AND created_at >= date_trunc('week', NOW())`;
    pts = Math.max(0, Math.min(points, WELLNESS_WEEKLY_CAP - w.total));
    if (pts === 0) return { awarded: 0, reason: 'weekly-cap' };
  }
  const rows = await sql`INSERT INTO house_points (user_id, house, category, points, reason, ref)
    VALUES (${user.id}, ${user.house}, ${category}, ${pts}, ${reason}, ${ref})
    ON CONFLICT (user_id, ref) DO NOTHING RETURNING id`;
  return { awarded: rows.length ? pts : 0 };
}

// Standings since a date (default: start of the school year, August 1).
export function seasonStart(now = new Date()) {
  const y = now.getUTCMonth() >= 7 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  return `${y}-08-01`;
}

export async function standings(since = seasonStart()) {
  const rows = await sql`SELECT house, category, COALESCE(SUM(points), 0)::int AS pts
    FROM house_points WHERE created_at >= ${since} GROUP BY house, category`;
  const members = await sql`SELECT house, COUNT(*)::int AS n FROM users WHERE house IS NOT NULL GROUP BY house`;
  const out = HOUSE_ORDER.map((k) => ({ ...HOUSES[k], academic: 0, wellness: 0, total: 0, members: 0 }));
  const byKey = Object.fromEntries(out.map((h) => [h.key, h]));
  for (const r of rows) if (byKey[r.house]) {
    const bucket = r.category === 'wellness' ? 'wellness' : 'academic';
    byKey[r.house][bucket] += r.pts; byKey[r.house].total += r.pts;
  }
  for (const m of members) if (byKey[m.house]) byKey[m.house].members = m.n;
  return out.sort((a, b) => b.total - a.total);
}
