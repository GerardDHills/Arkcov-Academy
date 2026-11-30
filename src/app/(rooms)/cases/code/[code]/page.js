import { redirect } from 'next/navigation';
import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { ensureSeed } from '@/lib/seedHealers';

export const dynamic = 'force-dynamic';

// Stable link to a case by its code (e.g. /cases/code/CASE-062), so courses
// can point at a case without knowing its database id.
export default async function CaseByCode({ params }) {
  const me = await getViewer();
  if (!me) redirect('/login');
  await ensureSeed();
  const code = String(params.code || '').toUpperCase();
  const [c] = await sql`SELECT s.id, s.reviewed, p.slug FROM program_steps s JOIN programs p ON p.id = s.program_id
    WHERE s.code = ${code} AND s.kind = 'case' LIMIT 1`;
  if (!c || (c.reviewed === false && !me.isStaff)) redirect(`/cases?pending=${encodeURIComponent(code)}`);
  redirect(`/classroom/${c.slug}/${c.id}`);
}
