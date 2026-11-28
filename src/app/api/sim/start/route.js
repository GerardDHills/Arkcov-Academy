import crypto from 'crypto';
import { sql } from '@/lib/db';
import { getViewer, notify, siteUrl } from '@/lib/classroom';
import { ensureSeed } from '@/lib/seedHealers';
import { json, fail } from '@/lib/classroomApi';
import { ensureSimTables, simReady } from '@/lib/sim/service';
import { castFor, castList, NOT_SIMULATABLE } from '@/lib/sim/cast';
import { doorNote } from '@/lib/sim/script';

export const dynamic = 'force-dynamic';

// Status for the Simulation Center lobby.
export async function GET() {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  await ensureSimTables();
  await ensureSeed();
  const pool = await eligible(me);
  return json({
    ready: simReady(),
    pool: pool.length,
    canRecord: Boolean(me.isStaff || me.guardian_email),
    guardianOnFile: Boolean(me.guardian_email),
    isStaff: me.isStaff,
  });
}

async function eligible(me) {
  const rows = await sql`SELECT id, code, data FROM program_steps
    WHERE kind = 'case' AND (reviewed IS NOT FALSE OR ${me.isStaff})
      AND COALESCE((data->>'seniorOnly')::boolean, false) = false
      AND data->>'advisory' IS NULL`;
  return rows.filter((r) => !NOT_SIMULATABLE.has(r.code));
}

// Draw a hidden case, cast it and open a session.
export async function POST(req) {
  const me = await getViewer();
  if (!me) return fail('Please log in.', 401);
  const ready = simReady();
  if (!ready.voice) return fail('The Simulation Center is not connected to its voice service yet.', 503);
  const body = await req.json().catch(() => ({}));
  const record = Boolean(body.record);
  if (record && !me.isStaff && !me.guardian_email) return fail('Recording needs a guardian email on file.', 400);

  await ensureSimTables();
  await ensureSeed();
  const pool = await eligible(me);
  if (!pool.length) return fail('No cases are approved for the Simulation Center yet.', 404);
  const done = new Set((await sql`SELECT step_id FROM sim_sessions WHERE user_id = ${me.id}`).map((r) => r.step_id));
  const fresh = pool.filter((r) => !done.has(r.id));
  const pick = (fresh.length ? fresh : pool)[crypto.randomInt((fresh.length ? fresh : pool).length)];

  const cast = castFor(pick.code, pick.data);
  const token = crypto.randomBytes(24).toString('base64url');
  const [s] = await sql`INSERT INTO sim_sessions (token, user_id, step_id, case_code, cast_json, record)
    VALUES (${token}, ${me.id}, ${pick.id}, ${pick.code}, ${JSON.stringify(cast)}, ${record}) RETURNING id`;

  if (record && me.guardian_email) {
    await notify({
      to: me.guardian_email,
      subject: `${me.name || 'Your cadet'} recorded a Simulation Center session`,
      body: `Hello${me.guardian_name ? ` ${me.guardian_name}` : ''},\n\n${me.name || 'Your cadet'} chose to record a practice session in the Arkcov Academy Simulation Center. In these sessions, cadets interview simulated patients played by AI actors and explain their thinking.\n\nThe recording can be reviewed only by approved Arkcov faculty. If a faculty member leaves written feedback, we will email you a copy. Your cadet can also see the session in their account: ${siteUrl()}/sim/results/${s.id}\n\nArkcov Academy`,
      kind: 'sim_recording',
      refId: s.id,
    });
  }

  return json({
    id: s.id,
    token,
    door: doorNote(pick.data, cast),
    cast: castList(cast),
    hasLabs: Boolean((pick.data.stages || []).some((st) => st.type === 'labs')),
    grading: ready.grading,
  });
}
