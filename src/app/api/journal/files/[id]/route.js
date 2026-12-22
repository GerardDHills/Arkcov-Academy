import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, ownNote, loadCards, studentModel, cardStatus } from '@/lib/study/service';
import { aiReady } from '@/lib/study/ai';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const n = await ownNote(me.id, params.id);
  if (!n || n.kind !== 'file') return fail('This file could not be found.', 404);
  const like = `%[[${n.title.replace(/[\\%_]/g, '\\$&')}]]%`;
  const [[f], [deck], links] = await Promise.all([
    sql`SELECT url, secret, name, type, size, pages, scanned, created_at FROM study_files WHERE note_id = ${n.id}`,
    sql`SELECT id, title FROM study_notes WHERE user_id = ${me.id} AND source = ${`file:${n.id}`} AND trashed_at IS NULL ORDER BY id LIMIT 1`,
    sql`SELECT DISTINCT n.id, n.title, n.area FROM study_notes n, jsonb_array_elements(n.blocks) b
      WHERE n.user_id = ${me.id} AND n.area = 'journal' AND n.trashed_at IS NULL AND b->>'x' ILIKE ${like} ORDER BY n.title LIMIT 50`,
  ]);
  if (!f) return fail('This file could not be found.', 404);
  const [cards, model] = deck ? await Promise.all([loadCards(me.id, deck.id), studentModel(me.id)]) : [[], null];
  return json({
    file: { id: n.id, title: n.title, topic: n.topic, parentId: n.parent_id, trashed: Boolean(n.trashed_at), ...f },
    deck: deck ? { id: deck.id, cards: cards.map((c) => ({ ...cardStatus(c, model), front: c.data.front, back: c.data.back })) } : null,
    links, ai: aiReady() && me.paid, paid: me.paid,
  });
}
