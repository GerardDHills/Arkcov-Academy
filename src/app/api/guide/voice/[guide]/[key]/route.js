import { createHash } from 'crypto';
import { NextResponse } from 'next/server';
import { head, put } from '@vercel/blob';
import { GUIDES, lineFor } from '@/lib/walkthrough';

// Narration for the campus walkthrough. Only lines that exist in a guide's
// script can be spoken, so this public route cannot be used to generate
// arbitrary speech. Each line is generated once with ElevenLabs in the guide's
// voice, stored in Vercel Blob, and every later request is a redirect to it.
// Editing a line changes its hash, so the new wording is generated next time.

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const MODEL = 'eleven_multilingual_v2';

export async function GET(_req, { params }) {
  const guide = GUIDES[params.guide];
  const key = decodeURIComponent(params.key || '');
  const text = guide ? lineFor(guide.id, key) : '';
  if (!text) return NextResponse.json({ error: 'No such line' }, { status: 404 });
  if (!process.env.ELEVENLABS_API_KEY || !process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ error: 'Voice is not set up' }, { status: 404 });
  }

  const hash = createHash('sha1').update(`${guide.voiceId}|${MODEL}|${text}`).digest('hex').slice(0, 12);
  const pathname = `guide-voice/${guide.id}/${key.replace(/[^a-z0-9.-]/gi, '_')}-${hash}.mp3`;

  try {
    const found = await head(pathname);
    return NextResponse.redirect(found.url, { headers: { 'Cache-Control': 'public, max-age=86400' } });
  } catch {
    // Not generated yet.
  }

  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${guide.voiceId}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.15 } }),
  });
  if (!r.ok) {
    // Pass through ElevenLabs' short reason code (for example invalid_api_key,
    // missing_permissions or quota_exceeded) so a silent walk is easy to diagnose.
    let reason = '';
    try { const j = await r.json(); reason = j?.detail?.status || ''; } catch {}
    console.error('Guide voice failed', r.status, reason);
    return NextResponse.json({ error: `Voice service ${r.status}`, reason }, { status: 502 });
  }

  const audio = Buffer.from(await r.arrayBuffer());
  const blob = await put(pathname, audio, { access: 'public', contentType: 'audio/mpeg', addRandomSuffix: false, allowOverwrite: true });
  return NextResponse.redirect(blob.url, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
