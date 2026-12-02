// House definitions and point values (safe to import in the browser).
// Every cadet joins the house of their top social superpower.
import { SUPERPOWERS, SUPERPOWER_ORDER } from '@/lib/superpowers';

export const HOUSES = Object.fromEntries(SUPERPOWER_ORDER.map((key) => {
  const p = SUPERPOWERS[key];
  const base = p.identity.replace(/^The /, '');
  const short = base.endsWith('d') ? base : `${base}s`; // Connectors, Vanguard
  return [key, {
    key,
    name: `House of the ${short}`,
    short,
    superpower: p.name,
    identity: p.identity,
    color: p.color,
    emblem: p.emblem,
    motto: p.result,
  }];
}));
export const HOUSE_ORDER = SUPERPOWER_ORDER;

// Points.
export const POINTS = {
  questionAnswered: 5,
  questionCorrect: 5, // bonus on top of answering
  mission: 10,
  streakWeek: 15, // every 7 days in a row
  sportGame: 10,
  workout: 5, // per logged workout of 20+ minutes
  fitbitActiveDay: 5, // 60+ active minutes in a day
};
export const WELLNESS_WEEKLY_CAP = 50;

