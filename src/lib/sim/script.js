// Turns a Case Library case into (1) the private script the actors receive and
// (2) the answer key the grader uses. The actors' script never names the
// diagnosis; the cadet never receives either.

import { ACTORS } from './cast';

const stage = (data, type) => (data.stages || []).find((s) => s.type === type);
const senior = (st) => st?.modes?.senior || st?.modes?.junior || st || {};

export function doorNote(data, cast) {
  const p = data.patient || {};
  const pro = cast.sex === 'm' ? 'his' : 'her';
  const rel = cast.caregiver ? cast.caregiver.role.replace(/^.*’s /, '') : '';
  const who = rel ? ` · here with ${pro} ${rel}` : '';
  return { name: p.name, age: p.age, concern: p.concern, who };
}

export function actorScript(data, cast) {
  const p = data.patient || {};
  const interview = stage(data, 'interview') || {};
  const exam = stage(data, 'observe') || {};
  const lines = [];
  lines.push(`PATIENT: ${p.name}, age ${p.age}. Reason for visit: ${p.concern}.`);
  if (p.interests?.length) lines.push(`Interests: ${p.interests.join(', ')}.`);
  lines.push('');
  lines.push('CAST FOR THIS SESSION');
  if (cast.patient) lines.push(`- <${ACTORS[cast.patient.actor].label}> plays the patient, ${cast.patient.role}.`);
  else lines.push(`- The patient (${p.name}) is too young to talk; they are present but do not speak. Describe them only through the caregiver.`);
  if (cast.caregiver) lines.push(`- <${ACTORS[cast.caregiver.actor].label}> plays ${cast.caregiver.role}.`);
  lines.push('Use only these voice tags. No other characters speak.');
  lines.push('');
  lines.push('THE SITUATION (what the characters have lived through, in their own understanding)');
  if (data.opening?.scene) lines.push(data.opening.scene);
  if (data.opening?.dialogue) lines.push(`Something the patient or caregiver might say early on: “${data.opening.dialogue}”`);
  lines.push('');
  lines.push('FACTS YOU KNOW (reveal each only when the cadet asks something that reasonably reaches it; put it in your own everyday words)');
  for (const q of interview.questions || []) {
    lines.push(`- If asked “${q.q}” → ${q.who ? `${q.who} answers: ` : ''}${q.a}`);
  }
  lines.push('');
  lines.push('HOW THE BODY FEELS DURING THE EXAM (react to these if examined; never read out numbers or medical terms)');
  for (const f of exam.findings || []) {
    if (f.flag && f.flag !== 'normal') lines.push(`- ${f.label}: ${f.value}`);
  }
  lines.push('');
  lines.push('For anything not covered above, give an ordinary, unremarkable answer that fits the story. Never invent a new symptom, a test result or a diagnosis.');
  return lines.join('\n');
}

export function examFindings(data) {
  const exam = stage(data, 'observe') || {};
  return { text: exam.text || '', findings: exam.findings || [] };
}

export function labResults(data) {
  const labs = stage(data, 'labs');
  if (!labs) return null;
  return { intro: labs.intro || '', results: labs.results || [] };
}

export function answerKey(data) {
  const interview = stage(data, 'interview') || {};
  const ddx = senior(stage(data, 'differential'));
  const decision = senior(stage(data, 'decision'));
  const act = senior(stage(data, 'sequence'));
  const labs = labResults(data);
  const exam = examFindings(data);
  return {
    patient: data.patient,
    keyQuestions: (interview.questions || []).map((q) => ({ q: q.q, answer: q.a, why: q.feedback })),
    exam: exam.findings,
    labs: labs?.results || [],
    differential: (ddx.options || []).map((o) => ({ dx: o.label, fit: o.fit, why: o.why })),
    leading: (ddx.options || []).filter((o) => o.fit === 'leading').map((o) => o.label),
    cantMiss: (ddx.options || []).filter((o) => o.fit === 'cantmiss').map((o) => o.label),
    bestNextStep: (decision.choices || []).filter((c) => c.preferred).map((c) => c.label),
    stabilize: (act.steps || []).map((s) => s.label),
    teachingPoints: data.debrief || null,
  };
}
