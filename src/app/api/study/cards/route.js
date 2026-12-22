import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent } from '@/lib/study/service';

export const dynamic = 'force-dynamic';

// Pause a card (it stays in the note but stops coming up), or bring it back.
export async function PATCH(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  const rows = await sql`UPDATE study_cards SET suspended = ${Boolean(b.suspended)} WHERE id = ${Number(b.id) || 0} AND user_id = ${me.id} RETURNING id`;
  return rows.length ? json({ ok: true }) : fail('Card not found.', 404);
}
