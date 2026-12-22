import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent } from '@/lib/study/service';
import { isTopic } from '@/lib/study/topics';
import { BLOOD } from '@/lib/atlas/blood';
import { dayKey } from '@/lib/today';
import { newId } from '@/lib/study/outline';

export const dynamic = 'force-dynamic';

export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  // Atlas quick check: graded here from the chosen answer; the first try each day counts.
  if (b.source === 'atlas') {
    const q = BLOOD.topics.find((t) => t.slug === b.slug)?.quiz?.[Number(b.index)];
    if (!q || !Number.isInteger(b.choice)) return fail('Question not found.', 404);
    await sql`INSERT INTO study_evidence (user_id, source, ref, topic, value, label)
      VALUES (${me.id}, 'atlas', ${`${b.slug}#${Number(b.index)}@${dayKey()}`}, 'Blood & Cancer', ${b.choice === q.answer ? 1 : 0}, 'Atlas quick check') ON CONFLICT (user_id, source, ref) DO NOTHING`;
    return json({ ok: true });
  }
  // A score from somewhere else: a class test, a practice exam, a board review block.
  const score = Number(b.score);
  const label = String(b.label || '').trim().slice(0, 120) || 'Outside test';
  const topics = [...new Set(Array.isArray(b.topics) ? b.topics : [])].filter(isTopic).slice(0, 8);
  if (!topics.length) return fail('Choose at least one topic the test covered.');
  if (b.score === '' || b.score === null || !(score >= 0 && score <= 100)) return fail('Enter a score from 0 to 100.');
  const ref = newId();
  for (const t of topics) {
    await sql`INSERT INTO study_evidence (user_id, source, ref, topic, value, label) VALUES (${me.id}, 'outside', ${`${ref}:${t}`}, ${t}, ${score / 100}, ${label})`;
  }
  return json({ ok: true });
}

// Remove a score the student logged by hand.
export async function DELETE(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const id = Number(new URL(req.url).searchParams.get('id')) || 0;
  await sql`DELETE FROM study_evidence WHERE id = ${id} AND user_id = ${me.id} AND source = 'outside'`;
  return json({ ok: true });
}
