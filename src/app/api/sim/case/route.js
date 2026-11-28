import { sql } from '@/lib/db';
import { ensureSimTables } from '@/lib/sim/service';
import { actorScript } from '@/lib/sim/script';

export const dynamic = 'force-dynamic';

// Called by the ElevenLabs actor agent (get_case tool) at the start of a
// session. Returns the private script for the actors. Never the diagnosis.
export async function GET(req) {
  const token = new URL(req.url).searchParams.get('sim_token') || '';
  await ensureSimTables();
  const [s] = await sql`SELECT ss.id, ss.status, ss.script_fetches, ss.cast_json, ss.started_at, ps.data
    FROM sim_sessions ss JOIN program_steps ps ON ps.id = ss.step_id WHERE ss.token = ${token}`;
  const fresh = s && s.status === 'open' && s.script_fetches < 3 && Date.now() - new Date(s.started_at) < 3 * 3600e3;
  if (!fresh) return Response.json({ error: 'No active simulation for this token.' }, { status: 404 });
  await sql`UPDATE sim_sessions SET script_fetches = script_fetches + 1 WHERE id = ${s.id}`;
  return Response.json({ script: actorScript(s.data, s.cast_json) });
}
