import { getViewer } from '@/lib/classroom';
import { fail } from '@/lib/classroomApi';
import { sessionForViewer } from '@/lib/sim/access';
import { conversationAudio } from '@/lib/sim/service';

export const dynamic = 'force-dynamic';

// Recorded audio, streamed only to the cadet and approved faculty.
export async function GET(req, { params }) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const s = await sessionForViewer(params.id, me);
  if (!s || !s.record || !s.conversation_id || s.audio_deleted) return fail('No recording.', 404);
  const r = await conversationAudio(s.conversation_id);
  if (!r.ok) return fail('Recording unavailable.', 502);
  return new Response(r.body, { headers: { 'Content-Type': r.headers.get('content-type') || 'audio/mpeg', 'Cache-Control': 'private, no-store' } });
}
