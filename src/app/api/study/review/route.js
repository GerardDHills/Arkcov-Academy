import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, buildQueue, studentModel, cardText, forReview } from '@/lib/study/service';
import { rate, recall } from '@/lib/study/schedule';
import { touchesConcept } from '@/lib/study/mastery';
import { isTopic } from '@/lib/study/topics';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const q = new URL(req.url).searchParams;
  const topic = isTopic(q.get('topic')) ? q.get('topic') : null;
  const { queue, counts } = await buildQueue(me.id, { topic, noteId: Number(q.get('note')) || null, all: q.get('all') === '1', limit: 60 });
  return json({ queue, counts });
}

const oneCard = async (userId, id) => (await sql`SELECT c.*, n.title AS note_title, n.topic, n.area FROM study_cards c JOIN study_notes n ON n.id = c.note_id
  WHERE c.id = ${Number(id) || 0} AND c.user_id = ${userId}`)[0];

function present(card, model, now) {
  const text = cardText(card.data);
  return forReview({ ...card, target: model.targetFor(card.topic, text), recall: recall(card.fsrs, now), concept: touchesConcept(text, model.concepts) }, now);
}

// Rate a card. `reps` is the count the browser saw, so a double tap counts once.
export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  const rating = Number(b.rating);
  if (![1, 2, 3, 4].includes(rating)) return fail('Pick one of the four ratings.');
  const card = await oneCard(me.id, b.id);
  if (!card || !card.active) return fail('This card is no longer in your notes.', 404);
  const now = new Date();
  const model = await studentModel(me.id, now);
  if (Number(b.reps) !== card.reps) return json({ ok: true, repeat: true, card: present(card, model, now), due: card.fsrs?.due });
  const target = model.targetFor(card.topic, cardText(card.data));
  const next = rate(card.fsrs, rating, target, now);
  const [saved] = await sql`UPDATE study_cards SET fsrs = ${JSON.stringify(next)}::jsonb, reps = reps + 1, first_seen = COALESCE(first_seen, NOW())
    WHERE id = ${card.id} AND reps = ${card.reps} RETURNING *`;
  if (!saved) return json({ ok: true, repeat: true, card: present(card, model, now), due: card.fsrs?.due });
  await sql`INSERT INTO study_reviews (user_id, card_id, topic, rating, ms, before)
    VALUES (${me.id}, ${card.id}, ${card.topic}, ${rating}, ${Math.max(0, Math.min(600000, Math.round(Number(b.ms) || 0)))}, ${JSON.stringify(card.fsrs || null)}::jsonb)`;
  return json({ ok: true, due: next.due, soon: new Date(next.due) - now < 20 * 60000, card: present({ ...card, ...saved }, model, now) });
}

// Undo the last rating.
export async function DELETE() {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const [last] = await sql`SELECT * FROM study_reviews WHERE user_id = ${me.id} AND created_at > NOW() - INTERVAL '1 hour' ORDER BY id DESC LIMIT 1`;
  if (!last) return fail('Nothing to undo.');
  await sql`UPDATE study_cards SET fsrs = ${last.before ? JSON.stringify(last.before) : null}::jsonb, reps = GREATEST(0, reps - 1),
    first_seen = CASE WHEN reps <= 1 THEN NULL ELSE first_seen END WHERE id = ${last.card_id} AND user_id = ${me.id}`;
  await sql`DELETE FROM study_reviews WHERE id = ${last.id}`;
  const card = await oneCard(me.id, last.card_id);
  const now = new Date();
  return json({ ok: true, card: present(card, await studentModel(me.id, now), now) });
}
