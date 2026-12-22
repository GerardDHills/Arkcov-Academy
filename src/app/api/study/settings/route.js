import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, getSettings } from '@/lib/study/service';
import { isTopic } from '@/lib/study/topics';

export const dynamic = 'force-dynamic';

export async function PUT(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  const s = await getSettings(me.id);
  if (b.newPerDay !== undefined) s.new_per_day = Math.max(0, Math.min(100, Math.round(Number(b.newPerDay) || 0)));
  if (b.examDate !== undefined) {
    if (b.examDate && !(/^\d{4}-\d\d-\d\d$/.test(b.examDate) && !Number.isNaN(Date.parse(b.examDate)))) return fail('Pick a valid exam date.');
    s.exam_date = b.examDate || null;
    s.exam_name = b.examDate ? String(b.examName || '').trim().slice(0, 80) || 'Exam' : null;
    s.exam_topics = b.examDate && Array.isArray(b.examTopics) ? b.examTopics.filter(isTopic) : [];
  }
  await sql`INSERT INTO study_settings (user_id, new_per_day, exam_name, exam_date, exam_topics)
    VALUES (${me.id}, ${s.new_per_day}, ${s.exam_name}, ${s.exam_date}, ${JSON.stringify(s.exam_topics)}::jsonb)
    ON CONFLICT (user_id) DO UPDATE SET new_per_day = EXCLUDED.new_per_day, exam_name = EXCLUDED.exam_name, exam_date = EXCLUDED.exam_date, exam_topics = EXCLUDED.exam_topics`;
  return json({ ok: true });
}
