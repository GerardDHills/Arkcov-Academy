import { sql } from '@/lib/db';
import { getViewer, notify, siteUrl } from '@/lib/classroom';
import { json, fail } from '@/lib/classroomApi';
import { sessionForViewer } from '@/lib/sim/access';
import { castList } from '@/lib/sim/cast';
import { doorNote, answerKey } from '@/lib/sim/script';
import { gradeSession } from '@/lib/sim/service';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(req, { params }) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const s = await sessionForViewer(params.id, me);
  if (!s) return fail('Not found.', 404);
  return json({
    session: {
      id: s.id, code: s.case_code, title: s.case_title, status: s.status, record: s.record, score: s.score,
      started_at: s.started_at, ended_at: s.ended_at, result: s.result, transcript: s.transcript || [],
      door: doorNote(s.case_data, s.cast_json), cast: castList(s.cast_json),
      hasAudio: Boolean(s.record && s.conversation_id && !s.audio_deleted),
      feedback: s.feedback, reviewer: s.reviewer_name, reviewed_at: s.reviewed_at,
      cadet: me.isStaff ? s.cadet_name : undefined,
    },
    me: { isStaff: me.isStaff, isOwner: s.user_id === me.id },
  });
}

// Faculty feedback, visible to the cadet and sent to the guardian.
export async function PUT(req, { params }) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  if (!me.isStaff) return fail('Faculty only.', 403);
  const s = await sessionForViewer(params.id, me);
  if (!s) return fail('Not found.', 404);
  const { feedback } = await req.json().catch(() => ({}));
  const text = String(feedback || '').trim().slice(0, 5000);
  if (!text) return fail('Write some feedback first.');
  await sql`UPDATE sim_sessions SET feedback = ${text}, reviewer_id = ${me.id}, reviewed_at = NOW() WHERE id = ${s.id}`;
  const link = `${siteUrl()}/sim/results/${s.id}`;
  await notify({ to: s.cadet_email, subject: 'Feedback on your Simulation Center session', body: `${me.name || 'Your mentor'} reviewed your session and left feedback:\n\n${text}\n\nSee it here: ${link}`, kind: 'sim_feedback', refId: s.id });
  if (s.guardian_email) {
    await notify({ to: s.guardian_email, subject: `Faculty feedback for ${s.cadet_name || 'your cadet'}`, body: `${me.name || 'An Arkcov faculty member'} reviewed ${s.cadet_name || 'your cadet'}'s Simulation Center session and left this feedback:\n\n${text}\n\nSee the session: ${link}`, kind: 'sim_feedback', refId: s.id });
  }
  return json({ ok: true });
}

// Score again from the saved transcript (for sessions whose automatic scoring failed).
export async function POST(req, { params }) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const s = await sessionForViewer(params.id, me);
  if (!s) return fail('Not found.', 404);
  if (s.user_id !== me.id && !me.isStaff) return fail('Not allowed.', 403);
  if (s.status === 'graded') return json({ ok: true });
  if (s.status !== 'ended') return fail('This session has not ended yet.', 409);
  const transcript = Array.isArray(s.transcript) ? s.transcript : [];
  const events = Array.isArray(s.result?.events) ? s.result.events : [];
  let result = null;
  try {
    result = await gradeSession({ key: answerKey(s.case_data), transcript, events });
  } catch (e) {
    return fail(`Scoring failed again (${String(e.message).slice(0, 200)}).`, 502);
  }
  if (!result) return fail('Scoring is not connected yet.', 503);
  result.events = events;
  await sql`UPDATE sim_sessions SET status = 'graded', result = ${JSON.stringify(result)}, score = ${result.total} WHERE id = ${s.id}`;
  return json({ ok: true });
}
