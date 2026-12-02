import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getCadet, streakFor } from '@/lib/houseApi';
import { award, POINTS } from '@/lib/houses';
import { dayKey, questionForDay, missionForDay, publicQuestion } from '@/lib/today';
import { questionById } from '@/lib/questions';

export const dynamic = 'force-dynamic';

async function state(me) {
  const today = dayKey();
  const division = me.division || 'junior';
  const [row] = await sql`SELECT * FROM daily_answers WHERE user_id = ${me.id} AND day = ${today}`;
  const q = row ? questionById(row.question_id) : questionForDay(today, division);
  const answered = Boolean(row && row.choice !== null);
  const [wk] = await sql`SELECT COALESCE(SUM(points), 0)::int AS pts FROM house_points
    WHERE user_id = ${me.id} AND created_at >= date_trunc('week', NOW())`;
  return {
    day: today,
    division,
    divisionSet: Boolean(me.division),
    house: me.houseInfo,
    question: publicQuestion(q, answered),
    choice: answered ? row.choice : null,
    correct: answered ? row.correct : null,
    mission: missionForDay(today, q),
    missionDone: Boolean(row?.mission_done),
    streak: await streakFor(me.id, today),
    weekPoints: wk.pts,
  };
}

export async function GET() {
  const me = await getCadet();
  if (!me) return fail('Sign in to see today’s mission.', 401);
  return json(await state(me));
}

export async function POST(req) {
  const me = await getCadet();
  if (!me) return fail('Sign in first.', 401);
  const body = await req.json().catch(() => ({}));
  const today = dayKey();
  const division = me.division || 'junior';
  let [row] = await sql`SELECT * FROM daily_answers WHERE user_id = ${me.id} AND day = ${today}`;
  const q = row ? questionById(row.question_id) : questionForDay(today, division);
  if (!row) {
    [row] = await sql`INSERT INTO daily_answers (user_id, day, question_id) VALUES (${me.id}, ${today}, ${q.id})
      ON CONFLICT (user_id, day) DO UPDATE SET question_id = daily_answers.question_id RETURNING *`;
  }
  const earned = [];

  if (body.action === 'answer') {
    if (row.choice !== null) return fail('You already answered today’s question.');
    const choice = Number(body.choice);
    if (!Number.isInteger(choice) || choice < 0 || choice >= q.options.length) return fail('Pick one of the answers.');
    const correct = choice === q.answer;
    await sql`UPDATE daily_answers SET choice = ${choice}, correct = ${correct} WHERE user_id = ${me.id} AND day = ${today}`;
    const a = await award(me, { category: 'academic', points: POINTS.questionAnswered + (correct ? POINTS.questionCorrect : 0),
      reason: `Question of the Day ${q.id}${correct ? ' (correct)' : ''}`, ref: `qotd-${today}` });
    if (a.awarded) earned.push({ points: a.awarded, for: correct ? 'Correct answer' : 'Answering the question' });
    const streak = await streakFor(me.id, today);
    if (streak > 0 && streak % 7 === 0) {
      const s = await award(me, { category: 'academic', points: POINTS.streakWeek, reason: `${streak}-day streak`, ref: `streak-${today}` });
      if (s.awarded) earned.push({ points: s.awarded, for: `${streak}-day streak` });
    }
  } else if (body.action === 'mission') {
    if (row.mission_done) return fail('Mission already complete.');
    await sql`UPDATE daily_answers SET mission_done = true WHERE user_id = ${me.id} AND day = ${today}`;
    const m = missionForDay(today, q);
    const a = await award(me, { category: 'academic', points: POINTS.mission, reason: `Daily mission: ${m.title}`, ref: `mission-${today}` });
    if (a.awarded) earned.push({ points: a.awarded, for: 'Daily mission' });
  } else {
    return fail('Unknown action.');
  }
  return json({ ...(await state(me)), earned, needsHouse: !me.house });
}
