// Validates every case file in src/lib/cases: node tools/check-cases.mjs
// Run with: node --import ./tools/ext-loader.mjs tools/check-cases.mjs
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { SYSTEMS } from '../src/lib/cases/kit.js';
import { ROOMS } from '../src/lib/rooms.js';

const dir = 'src/lib/cases';
const skip = new Set(['kit.js', 'index.js', 'portraits.js']);
const rooms = new Set(ROOMS.map((r) => r.slug));
const errs = []; const codes = new Map(); const firsts = new Map(); const all = []; let n = 0;
const bad = (c, m) => errs.push(`${c.code || '?'} ${c.title || ''}: ${m}`);

for (const f of readdirSync(dir).filter((x) => x.endsWith('.js') && !skip.has(x)).sort()) {
  const mod = await import(pathToFileURL(`${dir}/${f}`).href);
  for (const [name, c] of Object.entries(mod)) {
    if (!c || c.kind !== 'case') continue;
    n += 1; all.push([c.code, c]);
    const d = c.data;
    if (codes.has(c.code)) bad(c, `duplicate code (also ${codes.get(c.code)})`); codes.set(c.code, `${f}:${name}`);
    const first = d.patient.name.replace(/^(Baby|Commander|Mrs\.|Mr\.|Dr\.) /, '').split(' ')[0];
    if (firsts.has(first) && first !== 'Grace') bad(c, `first name ${first} already used by ${firsts.get(first)}`); firsts.set(first, c.code);
    if (!rooms.has(c.room)) bad(c, `unknown room ${c.room}`);
    if (!SYSTEMS.includes(d.system)) bad(c, `unknown system ${d.system}`);
    if (!existsSync(`public${d.patient.scene}`)) bad(c, `missing image ${d.patient.scene}`);
    for (const k of ['title', 'summary', 'founder_notes']) if (!c[k]) bad(c, `missing ${k}`);
    for (const k of ['opening', 'debrief', 'specialty']) if (!d[k]) bad(c, `missing ${k}`);
    for (const k of ['science', 'pearl', 'human', 'closing']) if (!d.debrief?.[k]) bad(c, `debrief missing ${k}`);
    const txt = JSON.stringify(c);
    if (/—/.test(txt.replace(/"—"/g, ""))) bad(c, "contains an em dash");
    for (const s of d.stages) {
      if (s.type === 'interview') { if (s.questions.length < s.min) bad(c, 'fewer questions than min'); s.questions.forEach((q) => { if (!q.q || !q.a || !q.feedback) bad(c, `incomplete question ${q.q}`); }); }
      for (const t of ['junior', 'senior']) {
        const m = s.modes?.[t]; if (!m) { if (s.modes) bad(c, `${s.id} missing ${t}`); continue; }
        if (s.type === 'observe' || s.type === 'decision') {
          if (!m.prompt || !m.choices?.length) bad(c, `${s.id}/${t} empty`);
          if (m.choices.filter((x) => x.preferred).length !== 1) bad(c, `${s.id}/${t} needs exactly one preferred choice`);
        }
        if (s.type === 'model') {
          const ids = new Set(m.layers.map((l) => l.id));
          m.clues.forEach((cl) => { if (!ids.has(cl.layer)) bad(c, `model/${t} clue ${cl.id} -> unknown layer ${cl.layer}`); });
          if (m.layers.length < 3 || m.clues.length < 4) bad(c, `model/${t} too small`);
        }
        if (s.type === 'differential') {
          if (!m.options.some((o) => o.fit === 'leading')) bad(c, `ddx/${t} no leading option`);
          if (m.options.length < m.min) bad(c, `ddx/${t} fewer options than min`);
          m.options.forEach((o) => { if (!['leading', 'possible', 'cantmiss', 'unlikely'].includes(o.fit)) bad(c, `ddx/${t} bad fit ${o.fit}`); });
        }
        if (s.type === 'sequence' && m.steps.length < 3) bad(c, `act/${t} too few steps`);
      }
      if (s.type === 'labs') s.results.forEach((r) => { if (!['normal', 'abnormal', 'high', 'low', 'note'].includes(r.flag)) bad(c, `lab flag ${r.flag}`); });
    }
  }
}
// Summaries and openings should not name a different library patient.
for (const [code, c] of all) {
  const own = c.data.patient.name;
  const text = `${c.summary} ${c.data.opening?.scene || ''}`;
  for (const [first, other] of firsts) {
    if (other !== code && !own.includes(first) && first.length > 2 && new RegExp(`\\b${first}(’s|\\b)`).test(text)) {
      errs.push(`${code} ${c.title}: mentions ${first} (patient of ${other})`);
    }
  }
}
console.log(`${n} cases checked, ${errs.length} problems`);
errs.forEach((e) => console.log(' -', e));
if (errs.length) process.exit(1);
// Every exported case must be registered in index.js.
{
  const idx = readFileSync(`${dir}/index.js`, 'utf8');
  const missing = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.js') && !skip.has(x))) {
    for (const m of readFileSync(`${dir}/${f}`, 'utf8').matchAll(/export const ([A-Z0-9_]+) = makeCase/g)) {
      if (!new RegExp(`\\b${m[1]}\\b[^]*\\b${m[1]}\\b`).test(idx)) missing.push(`${f}:${m[1]}`);
    }
  }
  if (missing.length) { console.log('Not registered in index.js:', missing.join(', ')); process.exit(1); }
}
