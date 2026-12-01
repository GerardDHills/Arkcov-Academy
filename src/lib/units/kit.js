// Small helpers for writing unit sessions in the same shape as Junior Unit 1.
// Every unit follows the nine-session RHYTHM in curriculum.js:
// week 1 meet the patient (two weekday lessons, a Saturday lesson + Atlas),
// week 2 learn and build (lab, build + homework, Saturday speaker + game),
// week 3 solve and present (simulation, conference prep, Saturday conference + check).
// Pieces marked `soon` (patient videos, blackboard lectures, Atlas pages not yet
// built) are listed so teachers can see the plan, but cadets can finish without them.

const TUTOR = 'Ask Nazareth for a hint. He will help you think it through, but he won’t give you the answer.';
const READY_ATLAS = '/atlas/blood/';

export const video = (slug, title, body, minutes = 5) => ({ slug, kind: 'video', title, minutes, soon: true, body });
export const lesson = (slug, title, minutes, points, question) => ({ slug, kind: 'lesson', title, minutes, points, question });
export const board = (slug, title, minutes, body) => ({ slug, kind: 'blackboard', title, minutes, soon: true, body });
export const atlas = (slug, title, minutes, href, body) => ({
  slug, kind: 'atlas', title, minutes, href, ...(href.startsWith(READY_ATLAS) ? {} : { soon: true }), ...(body ? { body } : {}),
});
export const reflect = (slug, title, minutes, body) => ({ slug, kind: 'reflect', title, minutes, body });
export const build = (slug, title, minutes, body) => ({ slug, kind: 'build', title, minutes, body });
export const lab = (slug, title, minutes, body) => ({ slug, kind: 'lab', title, minutes, body });
export const check = (slug, title, minutes, questions) => ({ slug, kind: 'check', title, minutes, questions });
export const exit = (questions) => check('exit', 'Exit ticket', 5, questions);
export const homework = (slug, title, minutes, questions, tutor = TUTOR) => ({ slug, kind: 'homework', title, minutes, questions, tutor });
// A related case solved at home or in class; opens the case in the Case Library.
export const caseFile = (slug, title, minutes, caseCode, body, kind = 'homework') => ({ slug, kind, title, minutes, caseCode, body });
export const speaker = (title, body, minutes = 45) => ({ slug: 'talk', kind: 'speaker', title, minutes, body });
export const game = (title, body, minutes = 60) => ({ slug: 'game', kind: 'game', title, minutes, href: '/classroom/gaming-hall', body });
export const sim = (slug, title, minutes, caseCode, body) => ({ slug, kind: 'sim', title, minutes, caseCode, body });
export const conference = (slug, title, minutes, body) => ({ slug, kind: 'conference', title, minutes, body });

const MINUTES = { Weekday: 60, Saturday: 120 };
const WEEK = (n) => Math.ceil(n / 3);

// s(n, room, title, standards, objectives, patient, activities, teacher?)
export const s = (n, room, title, standards, objectives, patient, activities, teacher) => {
  const mode = n % 3 === 0 ? 'Saturday' : 'Weekday';
  return {
    n, slug: `s${n}`, week: WEEK(n), minutes: MINUTES[mode], mode, room,
    title, standards, objectives, patient, activities, ...(teacher ? { teacher } : {}),
  };
};

// Every case code a unit links to, for the alignment PDF and the checker.
export const unitCases = (sessions) => [...new Set(sessions.flatMap((x) => x.activities.map((a) => a.caseCode).filter(Boolean)))];
