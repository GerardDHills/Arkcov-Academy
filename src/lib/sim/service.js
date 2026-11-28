// Simulation Center: sessions, ElevenLabs conversation access and grading.

import { sql } from '@/lib/db';
import { ensureClassroomTables } from '@/lib/classroom';

export const SIM_AGENT_ID = process.env.ELEVENLABS_SIM_AGENT_ID || 'agent_9401m8hgbxcde7780pqtkp7xmwss';
const EL = 'https://api.elevenlabs.io/v1';
const GRADER_MODEL = process.env.SIM_GRADER_MODEL || 'claude-sonnet-5-5';

export const simReady = () => ({ voice: Boolean(process.env.ELEVENLABS_API_KEY), grading: Boolean(process.env.ANTHROPIC_API_KEY) });

let ready = false;
export async function ensureSimTables() {
  if (ready) return;
  await ensureClassroomTables();
  await sql`CREATE TABLE IF NOT EXISTS sim_sessions (
    id SERIAL PRIMARY KEY,
    token VARCHAR(48) UNIQUE NOT NULL,
    user_id INTEGER NOT NULL,
    step_id INTEGER NOT NULL,
    case_code VARCHAR(20),
    cast_json JSONB,
    record BOOLEAN DEFAULT false,
    status VARCHAR(20) DEFAULT 'open',
    script_fetches INTEGER DEFAULT 0,
    conversation_id VARCHAR(80),
    exam_at TIMESTAMP,
    labs_at TIMESTAMP,
    started_at TIMESTAMP DEFAULT NOW(),
    ended_at TIMESTAMP,
    transcript JSONB,
    result JSONB,
    score INTEGER,
    audio_deleted BOOLEAN DEFAULT false,
    reviewer_id INTEGER,
    feedback TEXT,
    reviewed_at TIMESTAMP
  )`;
  await sql`CREATE INDEX IF NOT EXISTS sim_sessions_user ON sim_sessions (user_id, started_at DESC)`;
  ready = true;
}

function elHeaders() {
  return { 'xi-api-key': process.env.ELEVENLABS_API_KEY };
}

export async function signedUrl() {
  const r = await fetch(`${EL}/convai/conversation/get-signed-url?agent_id=${SIM_AGENT_ID}`, { headers: elHeaders(), cache: 'no-store' });
  if (!r.ok) throw new Error(`ElevenLabs ${r.status}`);
  return (await r.json()).signed_url;
}

// The transcript can take a few seconds to settle after the call ends.
export async function fetchConversation(id, { tries = 8 } = {}) {
  for (let i = 0; i < tries; i++) {
    const r = await fetch(`${EL}/convai/conversations/${id}`, { headers: elHeaders(), cache: 'no-store' });
    if (r.ok) {
      const c = await r.json();
      if (c.status === 'done' || c.status === 'failed' || i === tries - 1) return c;
    }
    await new Promise((res) => setTimeout(res, 2000));
  }
  return null;
}

export async function conversationAudio(id) {
  return fetch(`${EL}/convai/conversations/${id}/audio`, { headers: elHeaders(), cache: 'no-store' });
}

export async function deleteConversation(id) {
  const r = await fetch(`${EL}/convai/conversations/${id}`, { method: 'DELETE', headers: elHeaders() });
  return r.ok;
}

// Keep only what was said, labeling who said it.
export function cleanTranscript(conv) {
  return (conv?.transcript || [])
    .filter((t) => t.message && (t.role === 'user' || t.role === 'agent'))
    .map((t) => ({
      who: t.role === 'user' ? 'cadet' : 'actors',
      t: Math.round(t.time_in_call_secs || 0),
      text: String(t.message).trim(),
    }));
}

const RUBRIC = `You are a fair, encouraging clinical skills examiner at Arkcov Academy, scoring a middle or high school cadet's simulated patient encounter with standardized-patient actors. Score against the case answer key, at the level of a motivated teenager, not a physician. Reward reasoning that is sensible even if wording is informal.

Score five areas (whole numbers):
1. history (0-25): asked the questions that matter for this case (compare to keyQuestions), followed up on answers, avoided leading questions.
2. communication (0-15): introduced themself, explained what they were going to do and asked permission before the exam ("prepared the patient"), plain language, empathy, checked understanding.
3. testing (0-20): chose to examine and order tests at sensible moments; requested studies that fit the problem; did not skip what was needed or order things without reason. Use the event log (EXAM and LABS lines) to see whether and when they used those buttons.
4. differential (0-25): explained to the patient/family a ranked list of possible causes; credit for naming the leading diagnosis (or a plain-language equivalent) and any can't-miss diagnoses; partial credit for reasonable alternatives.
5. plan (0-15): told the patient/family a reasonable next step and plan that matches bestNextStep and stabilize (if any), including urgency when it is an emergency.

Record your scoring by calling the submit_score tool exactly once, with no other reply. Give each area a whole number (no arithmetic or ranges); the total is added up for you.`;

// The grade comes back through a tool call, so the API hands us a parsed object
// instead of free text we have to parse (free text broke on things like "total":18+12+...).
const SCORE_TOOL = {
  name: 'submit_score',
  description: "Record the cadet's scores and feedback for this encounter.",
  input_schema: {
    type: 'object',
    properties: {
      scores: {
        type: 'object',
        properties: {
          history: { type: 'integer', minimum: 0, maximum: 25 },
          communication: { type: 'integer', minimum: 0, maximum: 15 },
          testing: { type: 'integer', minimum: 0, maximum: 20 },
          differential: { type: 'integer', minimum: 0, maximum: 25 },
          plan: { type: 'integer', minimum: 0, maximum: 15 },
        },
        required: ['history', 'communication', 'testing', 'differential', 'plan'],
      },
      match: { type: 'string', description: 'How close the cadet came to the case, one sentence.' },
      leading_named: { type: 'boolean', description: 'Did the cadet name the leading diagnosis (or a plain-language equivalent)?' },
      strengths: { type: 'array', items: { type: 'string' } },
      improve: { type: 'array', items: { type: 'string' } },
      missed_questions: { type: 'array', items: { type: 'string' }, description: "Up to 4 important questions they didn't ask." },
      case_reveal: { type: 'string', description: 'Two or three sentences revealing the diagnosis and the key clues, written to the cadet.' },
    },
    required: ['scores', 'match', 'leading_named', 'strengths', 'improve', 'missed_questions', 'case_reveal'],
  },
};

// Last-resort reader for a text reply: strips arithmetic like 18+12 and trailing commas.
function looseJson(text) {
  const m = text.match(/\{[\s\S]*\}/);
  if (!m) throw new Error('Grader returned no score');
  try { return JSON.parse(m[0]); } catch {
    return JSON.parse(m[0].replace(/"total"\s*:\s*[^,}]*/g, '"total":0').replace(/,\s*([}\]])/g, '$1'));
  }
}

export async function gradeSession({ key, transcript, events }) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const convo = transcript.map((l) => `[${l.t}s] ${l.who === 'cadet' ? 'CADET' : 'ACTORS'}: ${l.text}`).join('\n');
  const log = events.map((e) => `[${e.t}s] ${e.kind}`).join('\n') || '(none)';
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: GRADER_MODEL,
      max_tokens: 2000,
      system: RUBRIC,
      tools: [SCORE_TOOL],
      // This model rejects forced tool_choice ('tool'/'any'), so ask for the tool and fall back to text.
      tool_choice: { type: 'auto' },
      messages: [{ role: 'user', content: `ANSWER KEY:\n${JSON.stringify(key)}\n\nEVENT LOG:\n${log}\n\nTRANSCRIPT:\n${convo || '(the cadet did not speak)'}` }],
    }),
  });
  if (!r.ok) throw new Error(`Grader ${r.status}: ${(await r.text()).slice(0, 200)}`);
  const out = await r.json();
  const call = (out.content || []).find((c) => c.type === 'tool_use' && c.name === 'submit_score');
  const res = call?.input && typeof call.input === 'object'
    ? { ...call.input }
    : looseJson((out.content || []).map((c) => c.text || '').join(''));
  const s = res.scores || {};
  const cap = { history: 25, communication: 15, testing: 20, differential: 25, plan: 15 };
  for (const k of Object.keys(cap)) s[k] = Math.max(0, Math.min(cap[k], Math.round(Number(s[k]) || 0)));
  res.scores = s;
  res.total = Object.values(s).reduce((a, b) => a + b, 0);
  for (const k of ['strengths', 'improve', 'missed_questions']) if (!Array.isArray(res[k])) res[k] = [];
  return res;
}
