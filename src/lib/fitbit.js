// Fitbit Web API (OAuth 2.0 with PKCE). Turn on by registering a "Server" app at
// dev.fitbit.com and setting FITBIT_CLIENT_ID and FITBIT_CLIENT_SECRET in Vercel.
// Redirect URL to register: <site>/api/fitbit/callback. Scope: activity.
// Apple Watch needs an iPhone app (HealthKit has no web API), so it isn't here.
import crypto from 'node:crypto';
import { sql } from '@/lib/db';
import { siteUrl } from '@/lib/classroom';
import { award, POINTS } from '@/lib/houses';

export const fitbitConfigured = () => Boolean(process.env.FITBIT_CLIENT_ID && process.env.FITBIT_CLIENT_SECRET);
export const redirectUri = () => `${siteUrl()}/api/fitbit/callback`;
export const ACTIVE_MINUTES_GOAL = 60; // moderate-to-vigorous minutes a day, the youth activity guideline

const b64url = (buf) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export function pkce() {
  const verifier = b64url(crypto.randomBytes(48));
  const challenge = b64url(crypto.createHash('sha256').update(verifier).digest());
  return { verifier, challenge, state: b64url(crypto.randomBytes(16)) };
}

export function authorizeUrl({ challenge, state }) {
  const p = new URLSearchParams({
    response_type: 'code', client_id: process.env.FITBIT_CLIENT_ID, scope: 'activity',
    code_challenge: challenge, code_challenge_method: 'S256', redirect_uri: redirectUri(), state,
  });
  return `https://www.fitbit.com/oauth2/authorize?${p}`;
}

async function tokenRequest(params) {
  const basic = Buffer.from(`${process.env.FITBIT_CLIENT_ID}:${process.env.FITBIT_CLIENT_SECRET}`).toString('base64');
  const r = await fetch('https://api.fitbit.com/oauth2/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.errors?.[0]?.message || `Fitbit ${r.status}`);
  return j;
}

export async function exchangeCode(code, verifier) {
  return tokenRequest({ client_id: process.env.FITBIT_CLIENT_ID, grant_type: 'authorization_code', code, code_verifier: verifier, redirect_uri: redirectUri() });
}

async function freshToken(link) {
  if (new Date(link.expires_at).getTime() > Date.now() + 60000) return link.access_token;
  const t = await tokenRequest({ grant_type: 'refresh_token', refresh_token: link.refresh_token });
  await sql`UPDATE fitbit_links SET access_token = ${t.access_token}, refresh_token = ${t.refresh_token},
    expires_at = ${new Date(Date.now() + t.expires_in * 1000).toISOString()} WHERE user_id = ${link.user_id}`;
  return t.access_token;
}

// Pull the last 7 days of activity summaries. Each day with 60+ fairly/very
// active minutes earns wellness points once (device data, so no approval step).
export async function syncFitbit(user) {
  const [link] = await sql`SELECT * FROM fitbit_links WHERE user_id = ${user.id}`;
  if (!link) throw new Error('Fitbit is not connected.');
  const token = await freshToken(link);
  const days = [];
  for (let i = 0; i < 7; i++) days.push(new Date(Date.now() - i * 86400000).toISOString().slice(0, 10));
  let earned = 0; const summary = [];
  for (const day of days) {
    const r = await fetch(`https://api.fitbit.com/1/user/-/activities/date/${day}.json`, { headers: { Authorization: `Bearer ${token}` } });
    if (!r.ok) continue;
    const s = (await r.json()).summary || {};
    const active = (s.fairlyActiveMinutes || 0) + (s.veryActiveMinutes || 0);
    summary.push({ day, active, steps: s.steps || 0 });
    await sql`INSERT INTO activity_logs (user_id, source, kind, day, minutes, details, status, decided_at)
      SELECT ${user.id}::int, 'fitbit', 'Fitbit day', ${day}::date, ${active}::int, ${JSON.stringify({ steps: s.steps || 0 })}::jsonb, 'approved', NOW()
      WHERE NOT EXISTS (SELECT 1 FROM activity_logs WHERE user_id = ${user.id}::int AND source = 'fitbit' AND day = ${day}::date)`;
    await sql`UPDATE activity_logs SET minutes = ${active}::int, details = ${JSON.stringify({ steps: s.steps || 0 })}::jsonb
      WHERE user_id = ${user.id} AND source = 'fitbit' AND day = ${day}::date`;
    if (active >= ACTIVE_MINUTES_GOAL) {
      earned += (await award(user, { category: 'wellness', points: POINTS.fitbitActiveDay, reason: `Fitbit: ${active} active minutes (${day})`, ref: `fitbit-${day}` })).awarded;
    }
  }
  await sql`UPDATE fitbit_links SET last_sync = NOW() WHERE user_id = ${user.id}`;
  return { earned, summary };
}
