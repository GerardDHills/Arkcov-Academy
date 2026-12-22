// Turns Academy material into outline notes: Atlas topics, course sessions and
// finished cases. Students then edit them like any other note.
import { BLOOD, LEVELS, THREAD } from '@/lib/atlas/blood';
import { PROGRAMS } from '@/lib/curriculum';
import { sql } from '@/lib/db';
import { block } from './outline';
import { detectTopic, isTopic } from './topics';

const sentences = (t) => String(t || '').match(/[^.!?]+(?:\.(?=\d)[^.!?]+)*[.!?]+(?:\s|$)|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) || [];
const senior = (st) => st?.modes?.senior || st?.modes?.junior || st || {};

function atlasNote(slug, level) {
  const t = BLOOD.topics.find((x) => x.slug === slug);
  if (!t) return null;
  const lv = LEVELS.some((l) => l.id === level) ? level : 'cadet';
  const out = [];
  for (const [k, name] of [['anatomy', 'Anatomy'], ['physiology', 'Physiology'], ['histology', 'Histology']]) {
    out.push(block(name, 0, 'h2'), ...sentences(t.layers[k][lv]).map((s) => block(s, 0)));
  }
  out.push(block('Pathology', 0, 'h2'));
  t.pathology.forEach((p) => {
    out.push(block(`${p.name} >> ${p.plain}`, 0));
    p.chain.forEach((c, i) => out.push(block(`${THREAD[i]}: ${c}`, 1)));
  });
  out.push(block('Clinical', 0, 'h2'), ...sentences(t.layers.clinical[lv]).map((s) => block(s, 0)));
  out.push(block('Signs and symptoms', 0, 'h2'), ...t.signs.map((s) => block(s, 0)));
  out.push(block('Key tests', 0, 'h2'), ...t.labs.map(([a, b]) => block(`${a} >> ${b}`, 0)));
  return { title: t.title, topic: 'Blood & Cancer', blocks: out };
}

function findSession(key) {
  const [p, u, s] = String(key).split('/');
  const program = PROGRAMS.find((x) => x.slug === p);
  const unit = program?.units.find((x) => x.slug === u);
  const session = unit?.sessions?.find((x) => x.slug === s);
  return session ? { program, unit, session } : null;
}
function sessionNote(key) {
  const f = findSession(key);
  if (!f) return null;
  const { unit, session } = f;
  const lessons = session.activities.filter((a) => a.points?.length);
  if (!lessons.length) return null;
  const out = [block(session.patient, 0, 'pearl'), block('By the end, I can', 0, 'h2'), ...session.objectives.map((o) => block(o, 0, 'todo'))];
  lessons.forEach((l) => {
    out.push(block(l.title, 0, 'h2'), ...l.points.map((x) => block(x, 0)));
    if (l.question) out.push(block(l.question, 0), block('', 1));
  });
  const text = lessons.flatMap((l) => l.points).join(' ');
  return { title: session.title, topic: detectTopic(`${session.title} ${unit.title}`, text) || 'Cells & Biochemistry', blocks: out };
}

// Only cases the student has finished, so a note never gives a case away.
async function caseNote(userId, stepId) {
  const [s] = await sql`SELECT s.code, s.title, s.data FROM step_progress sp JOIN program_steps s ON s.id = sp.step_id
    WHERE sp.user_id = ${userId} AND sp.completed AND s.kind = 'case' AND s.id = ${Number(stepId) || 0}`;
  if (!s) return null;
  const st = (type) => (s.data?.stages || []).find((x) => x.type === type);
  const ddx = senior(st('differential')).options || [];
  const model = senior(st('model'));
  const exam = st('observe')?.findings || [];
  const dx = ddx.find((o) => o.fit === 'leading')?.label || s.title;
  const p = s.data?.patient || {};
  const out = [
    block(`${p.name || 'The patient'}${p.age ? `, ${p.age}` : ''}. ${p.concern || ''}`.trim(), 0, 'pearl'),
    block(`${p.concern || s.title}: what was the leading diagnosis? >> ${dx}`, 0),
  ];
  const abnormal = exam.filter((f) => f.flag && f.flag !== 'normal');
  if (abnormal.length) out.push(block('Exam findings', 0, 'h2'), ...abnormal.map((f) => block(`${f.label}: ${f.value}`, 0, 'b', { m: true })));
  if (model.layers?.length) out.push(block('Mechanism', 0, 'h2'), ...model.layers.map((l) => block(l.label, 0)));
  if (ddx.length) out.push(block('Differential diagnosis', 0, 'h2'), ...ddx.filter((o) => o.fit !== 'unlikely').map((o) => block(`${o.label} >> ${o.why}`, 0)));
  const plan = senior(st('decision')).choices?.find((c) => c.preferred);
  if (plan) out.push(block('What explained the evidence', 0, 'h2'), block(plan.label, 0), block(plan.feedback, 0));
  return { title: `${dx} (${s.code || 'case'})`, topic: isTopic(s.data?.system) ? s.data.system : detectTopic(dx), blocks: out };
}

export async function academyNote(userId, source) {
  const [kind, ...rest] = String(source || '').split(':');
  if (kind === 'atlas') return atlasNote(rest[0], rest[1]);
  if (kind === 'course') return sessionNote(rest.join(':'));
  if (kind === 'case') return caseNote(userId, rest[0]);
  return null;
}

export async function academySources(userId, division) {
  const cases = await sql`SELECT s.id, s.code, s.title, s.data->>'system' AS topic FROM step_progress sp JOIN program_steps s ON s.id = sp.step_id
    WHERE sp.user_id = ${userId} AND sp.completed AND s.kind = 'case' ORDER BY sp.updated_at DESC LIMIT 100`;
  const programs = [...PROGRAMS].sort((a, b) => Number(b.division === division) - Number(a.division === division));
  return {
    atlas: BLOOD.topics.map((t) => ({ source: `atlas:${t.slug}`, title: t.title, note: t.kicker })),
    levels: LEVELS,
    cases: cases.map((c) => ({ source: `case:${c.id}`, title: `${c.code ? `${c.code}: ` : ''}${c.title}`, note: c.topic })),
    courses: programs.map((p) => ({
      name: p.name,
      units: p.units.map((u) => ({
        title: `Unit ${u.n}: ${u.title}`,
        sessions: (u.sessions || []).filter((s) => s.activities.some((a) => a.points?.length)).map((s) => ({ source: `course:${p.slug}/${u.slug}/${s.slug}`, title: s.title, note: `Session ${s.n}` })),
      })).filter((u) => u.sessions.length),
    })),
  };
}
