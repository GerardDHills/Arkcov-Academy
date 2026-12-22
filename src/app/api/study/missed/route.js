import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, syncCards } from '@/lib/study/service';
import { questionById } from '@/lib/questions';
import { block } from '@/lib/study/outline';

export const dynamic = 'force-dynamic';

// Turn a question the student has already answered into a flashcard, kept in one
// "Missed questions" note per topic.
export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const { id } = await req.json().catch(() => ({}));
  const q = questionById(id);
  if (!q) return fail('Question not found.', 404);
  const [answered] = await sql`SELECT 1 AS x FROM study_evidence WHERE user_id = ${me.id} AND source = 'checkup' AND ref LIKE ${`${q.id}@%`}
    UNION SELECT 1 FROM daily_answers WHERE user_id = ${me.id} AND question_id = ${q.id} AND choice IS NOT NULL`;
  if (!answered) return fail('Answer the question first.');
  const source = `missed:${q.system}`;
  let [note] = await sql`SELECT * FROM study_notes WHERE user_id = ${me.id} AND source = ${source} AND trashed_at IS NULL ORDER BY id LIMIT 1`;
  if (!note) {
    [note] = await sql`INSERT INTO study_notes (user_id, title, topic, source) VALUES (${me.id}, ${`Missed questions: ${q.system}`}, ${q.system}, ${source}) RETURNING *`;
  }
  const line = `${q.stem} >> **${q.options[q.answer]}.** ${q.why}`;
  if (!note.blocks.some((b) => b.x.startsWith(q.stem))) {
    [note] = await sql`UPDATE study_notes SET blocks = blocks || ${JSON.stringify([block(line)])}::jsonb, rev = rev + 1, updated_at = NOW() WHERE id = ${note.id} RETURNING *`;
    await syncCards(note);
  }
  return json({ ok: true, noteId: note.id });
}
