import { sql } from '@/lib/db';
import { getViewer } from '@/lib/classroom';
import { json, fail } from '@/lib/classroomApi';
import { signedUrl, fetchConversation, cleanTranscript, gradeSession, deleteConversation } from '@/lib/sim/service';
import { examFindings, labResults, answerKey } from '@/lib/sim/script';
import { sessionByToken, secondsSince } from '@/lib/sim/access';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// connect | exam | labs | finish
export async function POST(req, { params }) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const s = await sessionByToken(params.token, me.id);
  if (!s) return fail('Session not found.', 404);
  const body = await req.json().catch(() => ({}));

  if (params.action === 'connect') {
    if (s.status !== 'open') return fail('This session has ended.', 409);
    try {
      return json({ signedUrl: await signedUrl() });
    } catch (e) {
      return fail('Could not reach the voice service. Try again in a moment.', 502);
    }
  }

  if (params.action === 'exam') {
    if (!s.exam_at) await sql`UPDATE sim_sessions SET exam_at = NOW() WHERE id = ${s.id}`;
    return json(examFindings(s.case_data));
  }

  if (params.action === 'labs') {
    if (!s.labs_at) await sql`UPDATE sim_sessions SET labs_at = NOW() WHERE id = ${s.id}`;
    return json({ labs: labResults(s.case_data) });
  }

  if (params.action === 'finish') {
    if (s.status === 'graded') return json({ id: s.id });
    const conversationId = String(body.conversationId || s.conversation_id || '').slice(0, 80);
    await sql`UPDATE sim_sessions SET status = 'ended', ended_at = COALESCE(ended_at, NOW()), conversation_id = ${conversationId || null} WHERE id = ${s.id}`;
    let transcript = [];
    let startedAt = s.started_at;
    if (conversationId) {
      const conv = await fetchConversation(conversationId);
      transcript = cleanTranscript(conv);
      const startUnix = conv?.metadata?.start_time_unix_secs;
      if (startUnix) startedAt = new Date(startUnix * 1000);
    }
    const events = [];
    if (s.exam_at) events.push({ kind: 'EXAM button pressed (cadet viewed physical exam findings)', t: secondsSince(startedAt, s.exam_at) });
    if (s.labs_at) events.push({ kind: 'LABS button pressed (cadet viewed lab results)', t: secondsSince(startedAt, s.labs_at) });
    events.sort((a, b) => a.t - b.t);

    let result = null;
    let error = null;
    try {
      result = await gradeSession({ key: answerKey(s.case_data), transcript, events });
    } catch (e) {
      error = String(e.message).slice(0, 300);
    }
    if (!result) result = { pending: true, error: error || 'Scoring is not connected yet.' };
    result.events = events;

    // Unrecorded sessions keep only the transcript and score here; the audio is deleted.
    let audioDeleted = false;
    if (!s.record && conversationId) audioDeleted = await deleteConversation(conversationId).catch(() => false);

    await sql`UPDATE sim_sessions SET status = ${result.pending ? 'ended' : 'graded'}, transcript = ${JSON.stringify(transcript)},
      result = ${JSON.stringify(result)}, score = ${result.pending ? null : result.total}, audio_deleted = ${audioDeleted}
      WHERE id = ${s.id}`;
    return json({ id: s.id });
  }

  return fail('Unknown action.', 404);
}
