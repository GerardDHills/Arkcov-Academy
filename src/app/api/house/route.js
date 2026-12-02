import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getCadet } from '@/lib/houseApi';
import { HOUSES } from '@/lib/houses';

export const dynamic = 'force-dynamic';

export async function GET() {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  return json({ house: me.houseInfo });
}

// Join the house of your top superpower. A cadet chooses once; the Dean can
// change it later (for example after a retake), so points stay with the house
// they were earned for.
export async function POST(req) {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  const { superpower, userId } = await req.json().catch(() => ({}));
  if (!HOUSES[superpower]) return fail('Take the Superpower Assessment to find your house.');
  const target = me.isAdmin && userId ? Number(userId) : me.id;
  if (target === me.id && me.house && !me.isAdmin) return fail(`You are already in the ${HOUSES[me.house].name}.`);
  await sql`UPDATE users SET house = ${superpower}, house_joined_at = NOW() WHERE id = ${target}`;
  return json({ house: HOUSES[superpower] });
}
