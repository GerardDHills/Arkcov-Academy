import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, studentModel } from '@/lib/study/service';
import { QUESTIONS, questionById, caseFor } from '@/lib/questions';
import { dayKey, questionForDay } from '@/lib/today';
import { isTopic } from '@/lib/study/topics';
import { PRIOR } from '@/lib/study/mastery';

export const dynamic = 'force-dynamic';
const SIZE = 10;

// A 10-question check-up from the Academy bank. It leans toward weak topics and
// questions not seen lately, and never gives away today's Question of the Day.
export async function GET(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const p = new URL(req.url).searchParams;
  const topic = isTopic(p.get('topic')) ? p.get('topic') : null;
  const division = ['junior', 'senior'].includes(p.get('division')) ? p.get('division') : me.division || 'junior';
  const [model, seen] = await Promise.all([
    studentModel(me.id),
    sql`SELECT split_part(ref, '@', 1) AS id, MAX(created_at) AS at, (ARRAY_AGG(value ORDER BY created_at DESC))[1] AS value FROM study_evidence
      WHERE user_id = ${me.id} AND source = 'checkup' GROUP BY 1`,
  ]);
  const last = Object.fromEntries(seen.map((r) => [r.id, r]));
  const today = questionForDay(dayKey(), me.division || 'junior').id;
  const score = (q) => {
    const weak = 1 - (model.mastery[q.system]?.mastery ?? PRIOR.value);
    const l = last[q.id];
    const days = l ? (Date.now() - new Date(l.at)) / 86400000 : 999;
    const rest = days < 1 ? -5 : l && l.value > 0.5 ? Math.min(0, days / 30 - 1) : 0;
    return weak * 1.5 + rest + Math.random() * 0.5;
  };
  const pool = QUESTIONS[division].filter((q) => q.id !== today && (!topic || q.system === topic)).map((q) => [score(q), q]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
  // A mixed check-up samples widely: at most three questions from any one topic.
  const per = {};
  const picked = pool.filter((q) => { per[q.system] = (per[q.system] || 0) + 1; return topic || per[q.system] <= 3; }).slice(0, SIZE);
  return json({
    division, topic,
    questions: picked.map((q) => ({ id: q.id, system: q.system, kind: q.kind, stem: q.stem, options: q.options })),
  });
}

export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  const q = questionById(b.id);
  const choice = Number(b.choice);
  if (!q || !Number.isInteger(choice) || choice < 0 || choice >= q.options.length) return fail('Pick one of the answers.');
  if (q.id === questionForDay(dayKey(), me.division || 'junior').id) return fail('That is today’s Question of the Day. Answer it on your Academy Home.');
  const correct = choice === q.answer;
  await sql`INSERT INTO study_evidence (user_id, source, ref, topic, value, label) VALUES (${me.id}, 'checkup', ${`${q.id}@${dayKey()}`}, ${q.system}, ${correct ? 1 : 0}, 'Check-up')
    ON CONFLICT (user_id, source, ref) DO NOTHING`;
  return json({ correct, answer: q.answer, why: q.why, caseCode: caseFor(q.id) });
}
