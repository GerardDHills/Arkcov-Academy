import { json, fail } from '@/lib/classroomApi';
import { getStudent } from '@/lib/study/service';
import { academySources } from '@/lib/study/academy';

export const dynamic = 'force-dynamic';

export async function GET() {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  return json(await academySources(me.id, me.division));
}
