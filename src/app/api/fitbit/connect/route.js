import { NextResponse } from 'next/server';
import { getCadet } from '@/lib/houseApi';
import { fitbitConfigured, pkce, authorizeUrl } from '@/lib/fitbit';
import { siteUrl } from '@/lib/classroom';

export const dynamic = 'force-dynamic';

export async function GET() {
  const me = await getCadet();
  if (!me) return NextResponse.redirect(`${siteUrl()}/login?next=/wellness`);
  if (!fitbitConfigured()) return NextResponse.redirect(`${siteUrl()}/wellness?fitbit=off`);
  const p = pkce();
  const res = NextResponse.redirect(authorizeUrl(p));
  res.cookies.set('fitbit_pkce', `${p.state}.${p.verifier}`, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 600, path: '/' });
  return res;
}
