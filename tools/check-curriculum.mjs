// Validates every course session: node --import ./tools/ext-loader.mjs tools/check-curriculum.mjs
import { readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { PROGRAMS, ACTIVITY } from '../src/lib/curriculum.js';
import { ROOMS } from '../src/lib/rooms.js';
import { DIAGRAMS, LESSON_FIGURES } from '../src/lib/diagrams.js';
import { existsSync } from 'node:fs';

const cases = new Map();
for (const f of readdirSync('src/lib/cases').filter((x) => x.endsWith('.js') && !['kit.js', 'index.js', 'portraits.js'].includes(x))) {
  const mod = await import(pathToFileURL(`src/lib/cases/${f}`).href);
  for (const c of Object.values(mod)) if (c?.kind === 'case') cases.set(c.data.code, c);
}
const rooms = new Set(ROOMS.map((r) => r.slug));
const errs = []; let sessions = 0; let acts = 0; const used = new Set();
for (const p of PROGRAMS) for (const u of p.units) {
  const at = `${p.slug} U${u.n}`;
  if (!u.sessions) { errs.push(`${at}: no sessions`); continue; }
  if (u.sessions.length !== 9) errs.push(`${at}: ${u.sessions.length} sessions`);
  for (const code of u.cases) {
    const c = cases.get(code); used.add(code);
    if (!c) errs.push(`${at}: unknown case ${code}`);
    else if (p.slug === 'junior' && c.data.seniorOnly) errs.push(`${at}: senior-only case ${code} in Junior program`);
  }
  for (const s of u.sessions) {
    sessions += 1;
    const where = `${at} ${s.slug}`;
    if (!rooms.has(s.room)) errs.push(`${where}: unknown room ${s.room}`);
    const slugs = new Set(); let mins = 0;
    for (const a of s.activities) {
      acts += 1; mins += a.minutes;
      if (slugs.has(a.slug)) errs.push(`${where}: duplicate activity ${a.slug}`); slugs.add(a.slug);
      if (!ACTIVITY[a.kind]) errs.push(`${where}: unknown kind ${a.kind}`);
      if (a.kind === 'sim' && !a.caseCode) errs.push(`${where}: sim without case`);
    }
    if (mins > s.minutes + 20) errs.push(`${where}: ${mins} min of activities in a ${s.minutes}-min session`);
    for (const st of s.standards) if (!u.standards.some((x) => x === st || x.includes('–') || x.includes(st.split('.').slice(0, 2).join('.')))) errs.push(`${where}: standard ${st} not in unit`);
    if (/—/.test(JSON.stringify(s))) errs.push(`${where}: em dash`);
  }
}
const keys = new Set(PROGRAMS.flatMap((p) => p.units.flatMap((u) => (u.sessions || []).flatMap((se) => se.activities.map((a) => `${p.slug}/${u.slug}/${se.slug}/${a.slug}`)))));
for (const d of DIAGRAMS) {
  if (!existsSync(`public${d.src}`)) errs.push(`diagram ${d.slug}: missing file`);
  for (const c of d.cases) if (!cases.has(c)) errs.push(`diagram ${d.slug}: unknown case ${c}`);
}
for (const [k, list] of Object.entries(LESSON_FIGURES)) {
  if (!keys.has(k)) errs.push(`figure key ${k} matches no activity`);
  for (const sl of list) if (!DIAGRAMS.some((d) => d.slug === sl)) errs.push(`figure ${sl} unknown`);
}
console.log(`${DIAGRAMS.length} diagrams, ${Object.keys(LESSON_FIGURES).length} lesson figures`);
console.log(`${sessions} sessions, ${acts} activities, ${used.size} distinct cases linked, ${errs.length} problems`);
for (const e of errs) console.log(' - ' + e);
process.exit(errs.length ? 1 : 0);
