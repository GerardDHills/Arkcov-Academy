// Simulation Center actors. Like standardized patients at a real sim center,
// four actors take on each case's patient and caregiver roles.

export const ACTORS = {
  jalen: { key: 'jalen', name: 'Jalen Brooks', label: 'Jalen', group: 'teen', sex: 'm', photo: '/sim/jalen.jpg', bio: 'Teen actor. Plays boys and young men.' },
  camila: { key: 'camila', name: 'Camila Reyes', label: 'Camila', group: 'teen', sex: 'f', photo: '/sim/camila.jpg', bio: 'Teen actor. Plays girls and young women.' },
  dana: { key: 'dana', name: 'Dana Whitfield', label: 'Dana', group: 'adult', sex: 'f', photo: '/sim/dana.jpg', bio: 'Adult actor. Plays mothers, grandmothers, women and nurses.' },
  michael: { key: 'michael', name: 'Michael Chen', label: 'Michael', group: 'adult', sex: 'm', photo: '/sim/michael.jpg', bio: 'Adult actor. Plays fathers, grandfathers and men.' },
};

// Patient sex for cases whose art description doesn't say.
const SEX = {
  'CASE-002': 'f', 'CASE-003': 'm', 'CASE-004': 'f', 'CASE-005': 'f', 'CASE-006': 'm', 'CASE-007': 'm', 'CASE-008': 'f',
  'CASE-009': 'm', 'CASE-010': 'm', 'CASE-011': 'm', 'CASE-012': 'f', 'CASE-013': 'f', 'CASE-014': 'm', 'CASE-015': 'm',
  'CASE-016': 'm', 'CASE-017': 'f', 'CASE-018': 'f', 'CASE-019': 'm', 'CASE-020': 'm', 'CASE-021': 'f', 'CASE-022': 'm',
  'CASE-023': 'm', 'CASE-024': 'f', 'CASE-025': 'f', 'CASE-026': 'm', 'CASE-027': 'm', 'CASE-028': 'f', 'CASE-029': 'f',
  'CASE-030': 'f', 'CASE-031': 'f', 'CASE-032': 'm', 'CASE-033': 'm', 'CASE-034': 'm', 'CASE-036': 'f', 'CASE-037': 'f',
  'CASE-038': 'f', 'CASE-039': 'f', 'CASE-041': 'f', 'CASE-042': 'm', 'CASE-043': 'f', 'CASE-048': 'm', 'CASE-052': 'm',
  'CASE-053': 'f', 'CASE-054': 'm', 'CASE-055': 'm', 'CASE-056': 'f', 'CASE-057': 'f', 'CASE-058': 'm', 'CASE-059': 'f',
  'CASE-060': 'm', 'CASE-061': 'f', 'CASE-001': 'm',
};

// Which parent comes along when the case doesn't name a speaker.
const PARENT = {
  'CASE-010': 'dad', 'CASE-012': 'dad', 'CASE-022': 'dad', 'CASE-023': 'dad', 'CASE-019': 'dad', 'CASE-032': 'dad',
  'CASE-048': 'dad', 'CASE-052': 'dad', 'CASE-055': 'dad',
};

// Cases that don't work as a conversation (neonatal resuscitation has no one to interview).
export const NOT_SIMULATABLE = new Set(['CASE-004']);

export function ageYears(age) {
  if (typeof age === 'number') return age;
  const s = String(age || '').toLowerCase();
  const n = parseFloat(s);
  if (/newborn|day|week/.test(s)) return 0;
  if (/month/.test(s)) return Number.isFinite(n) ? n / 12 : 0;
  return Number.isFinite(n) ? n : 30;
}

function caregiverFromLabel(label = '') {
  const s = label.toLowerCase();
  if (/dad|father|grandfather|grandpa|uncle/.test(s)) return 'michael';
  if (/mom|mother|grandmother|grandma|aunt|daughter|nurse|caregiver|sister/.test(s)) return 'dana';
  return null;
}

// Decide who plays whom: { patient: {actor, role}, caregiver: {actor, role} | null }.
export function castFor(code, data) {
  const p = data.patient || {};
  const first = (p.name || 'the patient').replace(/^(Baby|Mr\.|Mrs\.|Ms\.)\s+/, '').split(' ')[0];
  const age = ageYears(p.age);
  const sex = SEX[code] || 'f';
  const interview = (data.stages || []).find((s) => s.type === 'interview') || {};
  const whos = (interview.questions || []).map((q) => q.who).filter(Boolean);
  const speakerLabel = interview.speaker || whos.find((w) => caregiverFromLabel(w)) || '';

  let patient = null;
  if (age >= 20) patient = { actor: sex === 'm' ? 'michael' : 'dana', role: `${p.name}, ${p.age}` };
  else if (age >= 8) patient = { actor: sex === 'm' ? 'jalen' : 'camila', role: `${p.name}, ${p.age}` };

  let caregiver = null;
  const careActor = caregiverFromLabel(speakerLabel) || (PARENT[code] === 'dad' ? 'michael' : null);
  if (age < 8) {
    const a = careActor || 'dana';
    caregiver = { actor: a, role: speakerLabel || `${first}’s ${a === 'michael' ? 'dad' : 'mom'}` };
  } else if ((age < 18 || interview.speaker) && careActor) {
    caregiver = { actor: careActor, role: speakerLabel || `${first}’s ${careActor === 'michael' ? 'dad' : 'mom'}` };
  } else if (age < 13) {
    caregiver = { actor: 'dana', role: `${first}’s mom` };
  }
  // An adult patient never needs a second adult of the same actor.
  if (patient && caregiver && patient.actor === caregiver.actor) caregiver = null;
  return { patient, caregiver, first, age, sex };
}

export function castList(cast) {
  return [cast.patient, cast.caregiver].filter(Boolean).map((c) => ({ ...ACTORS[c.actor], role: c.role }));
}
