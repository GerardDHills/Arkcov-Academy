import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, studentModel, loadCards, cardText, newLeftToday, studyStreak } from '@/lib/study/service';
import { isDue, dueDate } from '@/lib/study/schedule';
import { examPressure, level, priorityScore, reasonsFor } from '@/lib/study/mastery';
import { QUESTIONS } from '@/lib/questions';
import { dayKey } from '@/lib/today';

export const dynamic = 'force-dynamic';

// The Study Hall front page: what to review, and which topics to study first.
export async function GET() {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const now = new Date();
  const [model, cards, streak, recent, cases, [done]] = await Promise.all([
    studentModel(me.id, now), loadCards(me.id), studyStreak(me.id),
    sql`SELECT id, title, topic, updated_at FROM study_notes WHERE user_id = ${me.id} AND kind = 'note' AND area = 'study' AND trashed_at IS NULL ORDER BY updated_at DESC LIMIT 6`,
    // One open case per topic the student hasn't finished, as a next step.
    sql`SELECT DISTINCT ON (s.data->>'system') s.data->>'system' AS topic, s.code, s.title FROM program_steps s
      LEFT JOIN step_progress sp ON sp.step_id = s.id AND sp.user_id = ${me.id}
      WHERE s.kind = 'case' AND s.reviewed IS NOT FALSE AND s.code IS NOT NULL AND sp.id IS NULL
        AND (COALESCE(s.data->>'seniorOnly', 'false') <> 'true' OR ${me.division === 'senior' || me.isStaff})
      ORDER BY s.data->>'system', s.sort_order`,
    sql`SELECT COUNT(*)::int AS n FROM study_reviews WHERE user_id = ${me.id} AND to_char(created_at AT TIME ZONE 'America/New_York', 'YYYY-MM-DD') = ${dayKey()}`,
  ]);
  const left = await newLeftToday(me.id, model.settings.new_per_day);
  const by = {};
  const forecast = Array(7).fill(0);
  let due = 0; let fresh = 0; let early = 0;
  for (const c of cards) {
    const t = (by[c.topic] ||= { cards: 0, due: 0, fresh: 0 });
    t.cards += 1;
    if (c.suspended) continue;
    if (!c.fsrs) { fresh += 1; t.fresh += 1; continue; }
    const target = model.targetFor(c.topic, cardText(c.data));
    if (isDue(c.fsrs, target, now)) {
      due += 1; t.due += 1; forecast[0] += 1;
      if (target > 0.9 && !isDue(c.fsrs, 0.9, now)) early += 1;
    } else {
      const d = Math.floor((dueDate(c.fsrs, target, now) - now) / 86400000);
      if (d >= 0 && d < 6) forecast[d + 1] += 1;
    }
  }
  const s = model.settings;
  const examDays = s.exam_date ? Math.ceil((Date.parse(`${s.exam_date}T00:00:00Z`) - Date.parse(`${dayKey(now)}T00:00:00Z`)) / 86400000) : null;
  const bank = QUESTIONS[me.division || 'junior'].reduce((m, q) => ({ ...m, [q.system]: (m[q.system] || 0) + 1 }), {});
  const caseBy = Object.fromEntries(cases.map((c) => [c.topic, { code: c.code, title: c.title }]));
  const names = new Set([...Object.keys(model.mastery), ...Object.keys(by), ...(examDays >= 0 && examDays !== null ? s.exam_topics : [])].filter((x) => x && x !== 'null'));
  const topics = [...names].map((topic) => {
    const m = model.mastery[topic];
    const mine = by[topic] || { cards: 0, due: 0, fresh: 0 };
    const exam = examPressure(topic, s, +now);
    return {
      topic, ...mine, level: level(m), mastery: m?.enough ? Math.round(m.mastery * 100) : null,
      score: priorityScore(m, { due: mine.due, exam }), reasons: reasonsFor(topic, m, { due: mine.due, exam, examDays }, +now),
      questions: bank[topic] || 0, case: caseBy[topic] || null,
    };
  }).sort((a, b) => b.score - a.score);
  return json({
    due, early, fresh: Math.min(fresh, left), waiting: Math.max(0, fresh - left), total: cards.length, doneToday: done.n, streak, forecast, topics, recent,
    settings: { newPerDay: s.new_per_day, examName: s.exam_name, examDate: s.exam_date, examTopics: s.exam_topics, examDays },
    outside: model.evidence.filter((e) => e.source === 'outside').sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 12).map((e) => ({ id: e.id, topic: e.topic, label: e.label, score: Math.round(e.value * 100), at: e.at })),
    division: me.division,
  });
}
