import { sql } from '@/lib/db';
import { ensureSimTables } from './service';

export async function sessionByToken(token, userId) {
  await ensureSimTables();
  const [s] = await sql`SELECT ss.*, ps.data AS case_data, ps.title AS case_title
    FROM sim_sessions ss JOIN program_steps ps ON ps.id = ss.step_id
    WHERE ss.token = ${String(token || '')} AND ss.user_id = ${userId}`;
  return s || null;
}

// Owner, approved faculty, or nobody.
export async function sessionForViewer(id, me) {
  await ensureSimTables();
  const [s] = await sql`SELECT ss.*, ps.data AS case_data, ps.title AS case_title, u.name AS cadet_name, u.email AS cadet_email,
      u.guardian_email, u.guardian_name, r.name AS reviewer_name
    FROM sim_sessions ss JOIN program_steps ps ON ps.id = ss.step_id JOIN users u ON u.id = ss.user_id
    LEFT JOIN users r ON r.id = ss.reviewer_id
    WHERE ss.id = ${Number(id) || 0}`;
  if (!s) return null;
  if (s.user_id !== me.id && !me.isStaff) return null;
  return s;
}

export const secondsSince = (from, to = new Date()) => (from ? Math.max(0, Math.round((new Date(to) - new Date(from)) / 1000)) : 0);
