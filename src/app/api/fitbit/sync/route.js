import { json, fail } from '@/lib/classroomApi';
import { getCadet } from '@/lib/houseApi';
import { syncFitbit } from '@/lib/fitbit';

export const dynamic = 'force-dynamic';

export async function POST() {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  try { return json(await syncFitbit(me)); } catch (e) { return fail(e.message); }
}
