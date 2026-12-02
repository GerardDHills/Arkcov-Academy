import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { sql } from '@/lib/db';
import { getCadet } from '@/lib/houseApi';
import { exchangeCode, syncFitbit } from '@/lib/fitbit';
import { siteUrl } from '@/lib/classroom';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  const back = (q) => NextResponse.redirect(`${siteUrl()}/wellness?fitbit=${q}`);
  const me = await getCadet();
  if (!me) return back('signin');
  const url = new URL(req.url);
  const [state, verifier] = String(cookies().get('fitbit_pkce')?.value || '').split('.');
  if (!url.searchParams.get('code') || !state || state !== url.searchParams.get('state')) return back('error');
  try {
    const t = await exchangeCode(url.searchParams.get('code'), verifier);
    const exp = new Date(Date.now() + t.expires_in * 1000).toISOString();
    await sql`INSERT INTO fitbit_links (user_id, fitbit_user, access_token, refresh_token, expires_at)
      VALUES (${me.id}, ${t.user_id}, ${t.access_token}, ${t.refresh_token}, ${exp})
      ON CONFLICT (user_id) DO UPDATE SET fitbit_user = EXCLUDED.fitbit_user, access_token = EXCLUDED.access_token,
        refresh_token = EXCLUDED.refresh_token, expires_at = EXCLUDED.expires_at`;
    await syncFitbit(me).catch(() => null);
    const res = back('connected');
    res.cookies.set('fitbit_pkce', '', { maxAge: 0, path: '/' });
    return res;
  } catch {
    return back('error');
  }
}
