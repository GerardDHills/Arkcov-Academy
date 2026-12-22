// One place for Study Hall and Journal card writing with Claude: daily limit,
// the request, and cleaning what comes back. Server only.
import { sql } from '@/lib/db';
import { dayKey } from '@/lib/today';

const MODEL = process.env.STUDY_CARD_MODEL || process.env.SIM_GRADER_MODEL || 'claude-sonnet-5-5';
export const PER_DAY = 10;
export const aiReady = () => Boolean(process.env.ANTHROPIC_API_KEY);

const tool = (max) => ({
  name: 'save_cards',
  description: 'Save the suggested flashcards.',
  input_schema: {
    type: 'object',
    properties: {
      ok: { type: 'boolean', description: 'False when the material is outside what the instructions allow.' },
      cards: { type: 'array', maxItems: max, items: { type: 'object', properties: { front: { type: 'string' }, back: { type: 'string' }, page: { type: 'integer', description: 'Page or slide the fact comes from, when pages are numbered.' } }, required: ['front', 'back'] } },
      check: { type: 'array', maxItems: 5, items: { type: 'string' } },
    },
    required: ['ok', 'cards', 'check'],
  },
});

// Returns { cards, check, left } or throws an Error with `status` and a safe message.
const stop = (message, status) => { const e = new Error(message); e.status = status; return e; };
export async function writeCards(me, { system, content, max = 15, refused }) {
  if (!aiReady()) throw stop('Card suggestions are not connected yet.', 503);
  if (!me.paid) throw stop('AI flashcards come with a Cadet or Family membership.', 403);
  const day = dayKey();
  const [use] = await sql`INSERT INTO study_ai_use (user_id, day, n) VALUES (${me.id}, ${day}, 1)
    ON CONFLICT (user_id, day) DO UPDATE SET n = study_ai_use.n + 1 WHERE study_ai_use.n < ${PER_DAY} RETURNING n`;
  if (!use) throw stop(`You’ve used today’s ${PER_DAY} AI card sets. They reset tomorrow.`, 429);
  let out;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: MODEL, max_tokens: 6000, system, tools: [tool(max)], tool_choice: { type: 'auto' }, messages: [{ role: 'user', content }] }),
      signal: AbortSignal.timeout(52000),
    });
    if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`);
    out = (await r.json()).content?.find((c) => c.type === 'tool_use' && c.name === 'save_cards')?.input;
    if (!out) throw new Error('no cards returned');
  } catch (e) {
    console.error('AI cards:', e.message);
    await sql`UPDATE study_ai_use SET n = GREATEST(0, n - 1) WHERE user_id = ${me.id} AND day = ${day}`;
    throw stop('The cards didn’t come through. Please try again in a minute.', 502);
  }
  if (out.ok === false) throw stop(refused, 422);
  return {
    cards: (Array.isArray(out.cards) ? out.cards : []).map(tidyCard).filter((c) => c.front && c.back).slice(0, max),
    check: (Array.isArray(out.check) ? out.check : []).map((x) => String(x).slice(0, 300)).slice(0, 5),
    left: PER_DAY - use.n,
  };
}

// Keep card markers out of the text so each card saves as one clean line.
const tidy = (s) => String(s || '').replace(/\s+(>>|<<|::)(?=\s|$)/g, ' ').replace(/\{\{|\}\}/g, '').replace(/\s+/g, ' ').trim().slice(0, 600);
export const tidyCard = (c) => ({ front: tidy(c?.front), back: tidy(c?.back), page: Number.isInteger(c?.page) && c.page > 0 ? c.page : null });
