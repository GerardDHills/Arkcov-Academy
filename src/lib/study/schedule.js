// Spaced repetition with FSRS (ts-fsrs), the open algorithm used by Anki.
// FSRS tracks how long each memory lasts; mastery.js decides how sure we want the
// student to be before a card comes back.
import { fsrs, createEmptyCard, State } from 'ts-fsrs';

const engines = new Map();
function engine(retention) {
  const r = Math.round(retention * 100) / 100;
  if (!engines.has(r)) engines.set(r, fsrs({ request_retention: r, maximum_interval: 365, enable_fuzz: false }));
  return engines.get(r);
}

const revive = (f) => ({ ...f, due: new Date(f.due), last_review: f.last_review ? new Date(f.last_review) : undefined });
export const freshCard = (now = new Date()) => createEmptyCard(now);

// Chance (0 to 1) that the student remembers the card right now.
export function recall(card, now = new Date()) {
  if (!card || card.state === State.New) return 0;
  return engine(0.9).get_retrievability(revive(card), now, false);
}

// Is it time? Learning cards follow their short steps; review cards are due when
// recall drops to the target, which moves as the topic gets stronger or weaker.
export function isDue(card, target, now = new Date()) {
  if (!card) return false;
  if (card.state === State.Learning || card.state === State.Relearning) return new Date(card.due) <= now;
  if (card.state === State.Review) return recall(card, now) <= target;
  return false;
}

export function rate(card, rating, target, now = new Date()) {
  const c = card ? revive(card) : freshCard(now);
  return engine(target).next(c, now, rating).card;
}

// What each button would do, for the labels under the buttons.
export function preview(card, target, now = new Date()) {
  const all = engine(target).repeat(card ? revive(card) : freshCard(now), now);
  return [1, 2, 3, 4].map((g) => span(new Date(all[g].card.due) - now));
}

export function dueDate(card, target, now = new Date()) {
  if (!card || card.state !== State.Review) return card ? new Date(card.due) : null;
  // Days until recall reaches the target, from the last review.
  const days = engine(target).next_interval(card.stability, 0);
  return new Date(new Date(card.last_review).getTime() + days * 86400000);
}

export function span(ms) {
  const m = Math.max(1, Math.round(ms / 60000));
  if (m < 60) return `${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hr`;
  const d = Math.round(h / 24);
  if (d < 31) return `${d} day${d === 1 ? '' : 's'}`;
  const mo = Math.round(d / 30.4);
  return mo < 12 ? `${mo} mo` : `${(d / 365).toFixed(1).replace('.0', '')} yr`;
}
