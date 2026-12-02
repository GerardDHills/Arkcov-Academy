import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getCadet } from '@/lib/houseApi';

export const dynamic = 'force-dynamic';

export async function POST() {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  const [l] = await sql`DELETE FROM fitbit_links WHERE user_id = ${me.id} RETURNING access_token`;
  if (l?.access_token && process.env.FITBIT_CLIENT_ID) {
    const basic = Buffer.from(`${process.env.FITBIT_CLIENT_ID}:${process.env.FITBIT_CLIENT_SECRET}`).toString('base64');
    await fetch('https://api.fitbit.com/oauth2/revoke', { method: 'POST', headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token: l.access_token }) }).catch(() => null);
  }
  return json({ ok: true });
}
