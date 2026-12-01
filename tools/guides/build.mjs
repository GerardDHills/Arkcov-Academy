// Builds the printable guides from the live curriculum data:
//   public/guides/arkcov-teachers-guide.pdf          (one book, both programs)
//   public/guides/arkcov-junior-lesson-plans.pdf     (student pages, A5)
//   public/guides/arkcov-senior-lesson-plans.pdf
// Run: node --import ./tools/ext-loader.mjs tools/guides/build.mjs
// Needs Google Chrome (headless) for HTML-to-PDF printing.
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { PROGRAMS, RHYTHM, ACTIVITY } from '../../src/lib/curriculum.js';
import { CASE_BANK } from '../../src/lib/units/caseBank.js';
import { DIAGRAMS, LESSON_FIGURES } from '../../src/lib/diagrams.js';

const ROOT = resolve('.');
const OUT = `${ROOT}/public/guides`;
const TMP = '/tmp/arkcov-guides';
mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });

const cases = new Map();
for (const f of readdirSync('src/lib/cases').filter((x) => x.endsWith('.js') && !['kit.js', 'index.js', 'portraits.js'].includes(x))) {
  const mod = await import(pathToFileURL(`src/lib/cases/${f}`).href);
  for (const c of Object.values(mod)) if (c?.kind === 'case') cases.set(c.data.code, c);
}
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const caseName = (code) => { const c = cases.get(code); return c ? `${c.title} (${c.data.patient.name})` : code; };
const EDITION = 'Edition 1 · December 2026';

const BASE_CSS = `
    * { box-sizing: border-box; }
  body { font-family: Inter, 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2b4f; margin: 0; font-size: 10.5pt; line-height: 1.45; }
  h1, h2, h3, h4 { margin: 0 0 6px; line-height: 1.2; }
  .teal { color: #1f8a8a; } .coral { color: #e4572e; } .muted { color: #5b6472; }
  .pill { display: inline-block; padding: 1px 8px; border-radius: 99px; background: #e3f3f2; color: #1f8a8a; font-weight: 700; font-size: 8.5pt; margin-right: 4px; }
  .break { break-before: page; }
  table { border-collapse: collapse; width: 100%; }
  th, td { text-align: left; vertical-align: top; padding: 5px 7px; border-bottom: 1px solid #e3e6ea; }
  th { font-size: 8.5pt; text-transform: uppercase; letter-spacing: .04em; color: #5b6472; }
  ul, ol { margin: 4px 0 6px; padding-left: 18px; } li { margin: 2px 0; }
`;

function print(html, name, pageCss) {
  const file = `${TMP}/${name}.html`;
  writeFileSync(file, `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}${pageCss}</style></head><body>${html}</body></html>`);
  execFileSync('google-chrome', ['--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer',
    `--print-to-pdf=${OUT}/${name}.pdf`, `file://${file}`], { stdio: 'ignore' });
  console.log('wrote', `public/guides/${name}.pdf`);
}

// ---------------------------------------------------------------------------
// Teacher's guide
// ---------------------------------------------------------------------------
function activityHtml(p, u, se, a) {
  const meta = ACTIVITY[a.kind]?.label || a.kind;
  const figs = (LESSON_FIGURES[`${p.slug}/${u.slug}/${se.slug}/${a.slug}`] || []).map((sl) => DIAGRAMS.find((d) => d.slug === sl));
  return `<div class="act">
    <div class="acthead"><span class="kind">${esc(meta)}</span><b>${esc(a.title)}</b><span class="min">${a.minutes} min${a.soon ? ' · in production' : ''}</span></div>
    ${a.body ? `<p>${esc(a.body)}</p>` : ''}
    ${a.points ? `<ul>${a.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
    ${a.question ? `<p class="think"><b>Discussion question:</b> ${esc(a.question)}</p>` : ''}
    ${a.questions ? `<ol>${a.questions.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
    ${a.caseCode ? `<p class="case">Case: <b>${esc(a.caseCode)}</b> ${esc(caseName(a.caseCode))}</p>` : ''}
    ${a.href && !a.caseCode ? `<p class="muted small">Link: arkcov.academy${esc(a.href)}</p>` : ''}
    ${figs.map((d) => `<p class="muted small">Diagram: ${esc(d.title)} (Appendix C)</p>`).join('')}
  </div>`;
}

function sessionHtml(p, u, se) {
  return `<section class="session">
    <h3><span class="sn">Session ${se.n}</span> ${esc(se.title)}</h3>
    <p class="meta">Week ${se.week} · ${se.mode} · ${se.minutes} minutes · Room: ${esc(se.room)} · Standards: ${se.standards.map(esc).join(', ')}</p>
    <p class="patient">${esc(se.patient)}</p>
    <p><b>Objectives.</b> Cadets will be able to:</p><ul>${se.objectives.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    ${se.activities.map((a) => activityHtml(p, u, se, a)).join('')}
    ${se.teacher ? `<p class="note"><b>Teacher note:</b> ${esc(se.teacher)}</p>` : ''}
  </section>`;
}

function unitHtml(p, u) {
  const bank = CASE_BANK[`${p.slug}/${u.slug}`] || [];
  const linked = u.cases || [];
  return `<article class="unit break">
    <p class="eyebrow">${esc(p.name)} · Unit ${u.n}</p>
    <h2>${esc(u.title)}</h2>
    <table class="facts">
      <tr><th>Anchor patient</th><td>${esc(u.anchor)}${u.caseCode ? ` <span class="pill">${esc(u.caseCode)}</span>` : ''}</td></tr>
      <tr><th>Standards</th><td>${u.standards.map(esc).join(', ')}</td></tr>
      <tr><th>Lab and build</th><td>${esc(u.lab)}</td></tr>
      <tr><th>Game</th><td>${esc(u.game)}</td></tr>
      <tr><th>Guest speaker</th><td>“${esc(u.speaker.talk)}”: ${esc(u.speaker.cover)}</td></tr>
      <tr><th>Badge</th><td>${esc(u.badge)}</td></tr>
      <tr><th>Cases used in sessions</th><td>${linked.map((c) => `<span class="nowrap"><b>${esc(c)}</b> ${esc(caseName(c))}</span>`).join('; ') || 'Cadets choose patients from earlier units.'}</td></tr>
    </table>
    <h4 class="sub">Three-week plan</h4>
    <table class="plan"><tr><th>Week</th><th>Session</th><th>Mode</th><th>Focus</th></tr>
      ${(u.sessions || []).map((se) => `<tr><td>${se.week}</td><td>${se.n}</td><td>${se.mode}</td><td>${esc(se.title)}</td></tr>`).join('')}
    </table>
    ${(u.sessions || []).map((se) => sessionHtml(p, u, se)).join('')}
    ${bank.length ? `<h4 class="sub">Case bank for extra practice</h4><p class="muted small">Assign as warm-ups, extra homework or conference comparisons.</p>
      <table class="bank">${bank.map(([code, title, name, system]) => `<tr><td class="nowrap"><b>${esc(code)}</b></td><td>${esc(title)}</td><td>${esc(name)}</td><td class="muted">${esc(system)}</td></tr>`).join('')}</table>` : ''}
  </article>`;
}

function teachersGuide() {
  const total = PROGRAMS.reduce((n, p) => n + p.units.length, 0);
  const sessions = PROGRAMS.reduce((n, p) => n + p.units.reduce((m, u) => m + (u.sessions || []).length, 0), 0);
  const kinds = Object.entries(ACTIVITY).map(([k, v]) => `<tr><td><b>${esc(v.label)}</b></td><td>${esc({
    video: 'A short patient video that opens the unit. Cadets list clues and questions.',
    explainer: 'A short animated lesson from Nazareth.',
    blackboard: 'A worked math or science problem at the blackboard.',
    lesson: 'Core teaching points with a discussion question. Teach from the points; cadets take notes in their ROUNDS Journal.',
    atlas: 'A guided page in the Arkcov Atlas of the human body.',
    lab: 'Hands-on investigation with data and a claim-evidence-reasoning write-up.',
    build: 'A model, drawing, plan or prototype.',
    homework: 'Independent practice, often a related case solved at home.',
    game: 'A team game in the Gaming Hall that practices the unit’s ideas under pressure.',
    speaker: 'A clinician or scientist talks about their work and takes questions.',
    sim: 'Cadets solve the anchor case in the Simulation Center (Junior or Senior track).',
    conference: 'Teams build and present a case conference, like hospital rounds.',
    check: 'Exit tickets and unit checks.',
    reflect: 'Writing and discussion: questions, claims and debriefs.',
  }[k] || '')}</td></tr>`).join('');

  const glance = PROGRAMS.map((p) => `<h3>${esc(p.name)} <span class="muted">(${esc(p.grades)})</span></h3>
    <p class="muted">${esc(p.order)}</p>
    <table><tr><th>Unit</th><th>Title</th><th>Anchor patient</th><th>Badge</th></tr>
    ${p.units.map((u) => `<tr><td>${u.n}</td><td><b>${esc(u.title)}</b></td><td>${esc(u.anchor)}</td><td>${esc(u.badge)}</td></tr>`).join('')}</table>`).join('');

  // Appendix A: standards index
  const stdMap = new Map();
  for (const p of PROGRAMS) for (const u of p.units) for (const se of u.sessions || []) for (const st of se.standards) {
    if (!stdMap.has(st)) stdMap.set(st, []);
    stdMap.get(st).push(`${p.slug === 'junior' ? 'J' : 'S'}${u.n}.${se.n}`);
  }
  const stdRows = [...stdMap.entries()].sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([st, list]) => `<tr><td class="nowrap"><b>${esc(st)}</b></td><td>${[...new Set(list)].join(', ')}</td></tr>`).join('');

  // Appendix B: case index by system
  const bySys = new Map();
  for (const c of [...cases.values()].sort((a, b) => a.data.code.localeCompare(b.data.code))) {
    if (!bySys.has(c.data.system)) bySys.set(c.data.system, []);
    const units = Object.entries(CASE_BANK).filter(([, l]) => l.some(([code]) => code === c.data.code)).map(([k]) => k);
    for (const p of PROGRAMS) for (const u of p.units) if (u.cases.includes(c.data.code)) units.push(`${p.slug}/${u.slug}`);
    const tags = [...new Set(units)].map((k) => { const [pg, us] = k.split('/'); const pr = PROGRAMS.find((x) => x.slug === pg); const un = pr.units.find((x) => x.slug === us); return `${pg === 'junior' ? 'J' : 'S'}${un.n}`; });
    bySys.get(c.data.system).push(`<tr><td class="nowrap"><b>${esc(c.data.code)}</b></td><td>${esc(c.title)}</td><td>${esc(c.data.patient.name)}, ${esc(c.data.patient.age)}</td><td>${c.data.seniorOnly ? 'Senior only' : 'Both'}</td><td>${tags.join(', ')}</td></tr>`);
  }
  const caseIdx = [...bySys.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([sys, rows]) => `<h3>${esc(sys)} <span class="muted">(${rows.length})</span></h3>
    <table class="bank"><tr><th>Code</th><th>Case</th><th>Patient</th><th>Tracks</th><th>Units</th></tr>${rows.join('')}</table>`).join('');

  const diagrams = DIAGRAMS.map((d) => `<div class="diagram"><img src="file://${ROOT}/public${d.src}" alt="${esc(d.alt)}"><p><b>${esc(d.title)}.</b> <span class="muted">${esc(d.credit)}</span><br><span class="small muted">Used with cases ${d.cases.join(', ')}.</span></p></div>`).join('');

  const html = `
  <section class="cover">
    <p class="eyebrow">Arkcov Academy</p>
    <h1>Teacher’s Guide</h1>
    <p class="lead">The Junior and Senior Cadet Programs: middle and high school science taught through real patients.</p>
    <p class="stats">${total} units · ${sessions} sessions · ${cases.size} patient cases · ${DIAGRAMS.length} teaching diagrams</p>
    <p class="muted">${EDITION}. Founded by Gerard D. Hills, MD.</p>
  </section>

  <section class="break">
    <h2>How to use this guide</h2>
    <p>Every unit in Arkcov Academy teaches required science standards through one patient. Cadets meet the patient, learn the science that patient needs, then solve the case themselves and present it at a case conference. This guide gives you every session: objectives, teaching points, discussion questions, labs, homework, linked cases and unit checks.</p>
    <h3>Program, unit, session, activity</h3>
    <p>Each program is a sequence of units. Each unit runs <b>three weeks</b> in nine sessions: two weekday sessions of about 60 minutes and one Saturday block of about 2 hours each week. Each session is a short list of activities with suggested minutes.</p>
    <table><tr><th>Week</th><th>Theme</th><th>Sessions</th></tr>${RHYTHM.map((w) => `<tr><td>${w.week}</td><td><b>${esc(w.title)}</b></td><td>${w.parts.map(esc).join(' · ')}</td></tr>`).join('')}</table>
    <h3>Activity types</h3>
    <table>${kinds}</table>
    <h3>Cases and tracks</h3>
    <p>Every case has a <b>Junior</b> track (grades 6–8) and a <b>Senior</b> track (grades 9–12). Senior-only cases cover topics such as poisonings, adolescent sexual health and complex hormone conditions; they never appear in the Junior program. Each unit lists the cases used in its sessions and a <b>case bank</b> of extra cases using the same science. Patients are fictional; lab values are illustrative teaching values.</p>
    <h3>Assessment</h3>
    <ul><li><b>Exit tickets</b> close most weekday sessions.</li><li><b>Claim, evidence, reasoning</b> paragraphs follow every lab.</li><li><b>Case scores</b> in the Simulation Center reward reasoning (model, differential and decisions), not just the final answer.</li><li><b>Case conference and unit check</b> on the final Saturday earn the unit badge.</li></ul>
    <h3>The ROUNDS Journal</h3>
    <p>Cadets keep notes in a ROUNDS Journal (a bullet journal works well). The printable student lesson plans for each program give one page per session with objectives, a checklist of activities, the discussion question, exit-ticket and homework prompts, and space for notes.</p>
    <h3>Sensitive topics</h3>
    <p>Some cadets live with the conditions in these cases, or have family who do. Keep language neutral and hopeful, invite personal stories only when cadets want to share, and follow your school’s policies for topics such as mental health, substance use, child protection and sexual health. Cases about eating disorders stay at the level of patterns, with no diet or weight numbers. If a cadet shares a concern about their own safety, follow your school’s reporting procedures.</p>
    <h3>Pieces in production</h3>
    <p>Patient videos, blackboard lectures and some Atlas wings are still being produced. They are marked “in production”; cadets can complete every session without them.</p>
  </section>

  <section class="break"><h2>Programs at a glance</h2>${glance}</section>

  ${PROGRAMS.map((p) => `<section class="break program"><p class="eyebrow">Program</p><h1>${esc(p.name)}</h1><p class="lead">${esc(p.blurb)}</p><p>${esc(p.grades)} · ${esc(p.order)}</p><p>Certificate: <b>${esc(p.certificate)}</b></p></section>${p.units.map((u) => unitHtml(p, u)).join('')}`).join('')}

  <section class="break"><h2>Appendix A: Standards index</h2><p class="muted">Pennsylvania STEELS standard codes and where they are taught (J = Junior, S = Senior; unit.session).</p><table class="bank"><tr><th>Standard</th><th>Sessions</th></tr>${stdRows}</table></section>
  <section class="break"><h2>Appendix B: Case index by body system</h2><p class="muted">Every case in the library, its tracks and the units that use it (directly or in the case bank).</p>${caseIdx}</section>
  <section class="break"><h2>Appendix C: Teaching diagrams</h2><p class="muted">Diagrams adapted from a source are credited. Others are original Arkcov illustrations of general concepts.</p>${diagrams}</section>
  `;
  print(html, 'arkcov-teachers-guide', `
    @page { size: Letter; margin: 16mm 15mm 18mm; @bottom-center { content: counter(page); } }
    @page :first { margin: 0; }
    .cover { height: 279mm; display: flex; flex-direction: column; justify-content: center; background: linear-gradient(160deg, #1d2b4f, #1f8a8a); color: #fff; padding: 40mm 25mm; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .cover h1 { font-size: 46pt; font-weight: 800; } .cover .lead { font-size: 15pt; max-width: 140mm; } .cover .stats { font-size: 12pt; font-weight: 700; margin-top: 18px; } .cover .muted, .cover .eyebrow { color: #cfe9e7; }
    .eyebrow { text-transform: uppercase; letter-spacing: .12em; font-size: 8.5pt; font-weight: 800; color: #1f8a8a; margin: 0 0 4px; }
    h1 { font-size: 26pt; } h2 { font-size: 18pt; margin-bottom: 10px; } h3 { font-size: 12.5pt; margin-top: 14px; } h4.sub { margin-top: 14px; font-size: 11.5pt; color: #1f8a8a; }
    .lead { font-size: 12pt; }
    .program { padding-top: 60mm; }
    .facts th { width: 32mm; } .plan td, .plan th, .bank td, .bank th { padding: 3px 6px; font-size: 9pt; }
    .session { break-inside: auto; border-top: 2px solid #1f8a8a; margin-top: 14px; padding-top: 8px; }
    .session h3 { margin-top: 0; } .sn { color: #e4572e; font-weight: 800; margin-right: 4px; }
    .meta { font-size: 8.5pt; color: #5b6472; margin: 0 0 4px; } .patient { font-style: italic; background: #fcf1de; padding: 6px 9px; border-radius: 6px; margin: 4px 0 6px; }
    .act { margin: 7px 0; padding: 6px 9px; border-left: 3px solid #d9dde3; break-inside: avoid; }
    .act p { margin: 3px 0; } .acthead { display: flex; gap: 8px; align-items: baseline; } .acthead .kind { font-size: 8pt; text-transform: uppercase; font-weight: 800; color: #1f8a8a; letter-spacing: .05em; } .acthead .min { margin-left: auto; font-size: 8.5pt; color: #5b6472; }
    .think { background: #e3f3f2; padding: 4px 8px; border-radius: 5px; } .case { font-size: 9pt; } .note { background: #fdeae4; padding: 6px 9px; border-radius: 6px; }
    .small { font-size: 8.5pt; } .nowrap { white-space: nowrap; }
    .diagram { break-inside: avoid; margin: 10px 0 18px; } .diagram img { width: 100%; border: 1px solid #e3e6ea; border-radius: 6px; } .diagram p { margin: 4px 0; font-size: 9pt; }
  `);
}

// ---------------------------------------------------------------------------
// Student lesson plans (A5, one page per session, bullet-journal friendly)
// ---------------------------------------------------------------------------
function studentPlans(p) {
  const pages = [];
  pages.push(`<section class="cover"><p class="eyebrow">Arkcov Academy · ROUNDS Journal pages</p><h1>${esc(p.name)}</h1><p>${esc(p.grades)}</p>
    <p class="lead">One page for every session. Print, trim and tape them into your bullet journal, or keep them in a binder.</p>
    <ul class="how"><li>Before class: read the patient and the goals.</li><li>During class: tick off each activity and take notes on the dot grid.</li><li>After class: answer the exit ticket and homework prompts.</li></ul>
    <p class="muted small">Name ____________________________ Cohort __________</p></section>`);
  for (const u of p.units) {
    pages.push(`<section class="unitcover"><p class="eyebrow">Unit ${u.n}</p><h2>${esc(u.title)}</h2><p class="patient">${esc(u.anchor)}</p><p><b>Badge:</b> ${esc(u.badge)}</p>
      <p class="label">Three questions I need answered to help this patient</p><div class="lines l3"></div>
      <p class="label">By the end of the unit, my answers</p><div class="lines l4"></div></section>`);
    for (const se of u.sessions || []) {
      const prompts = se.activities.flatMap((a) => [
        ...(a.question ? [['Think', a.question]] : []),
        ...((a.kind === 'check' || a.kind === 'homework') && a.questions ? a.questions.map((q) => [a.kind === 'check' ? 'Check' : 'Homework', q]) : []),
      ]).slice(0, 6);
      pages.push(`<section class="page">
        <div class="top"><span>${esc(p.slug === 'junior' ? 'Junior' : 'Senior')} · Unit ${u.n} · Session ${se.n}</span><span>Week ${se.week} · ${se.mode}</span><span>Date ________</span></div>
        <h3>${esc(se.title)}</h3>
        <p class="patient">${esc(se.patient)}</p>
        <p class="label">Today I will</p>
        <ul class="boxes">${se.objectives.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="label">Activities</p>
        <ul class="boxes acts">${se.activities.map((a) => `<li><b>${esc(ACTIVITY[a.kind]?.label || a.kind)}:</b> ${esc(a.title)} <span class="muted">(${a.minutes} min${a.caseCode ? `, ${esc(a.caseCode)}` : ''})</span></li>`).join('')}</ul>
        <p class="label">Notes</p><div class="dots"></div>
        ${prompts.length ? `<p class="label">Questions</p><ol class="prompts">${prompts.map(([k, q]) => `<li><b>${k}:</b> ${esc(q)}<div class="lines l1"></div></li>`).join('')}</ol>` : ''}
      </section>`);
    }
  }
  print(pages.join(''), `arkcov-${p.slug}-lesson-plans`, `
    @page { size: A5; margin: 10mm 10mm 11mm; }
    body { font-size: 8.6pt; line-height: 1.35; }
    section { break-after: page; }
    section.page { height: 188mm; display: flex; flex-direction: column; overflow: hidden; }
    section.page .dots { flex: 1; min-height: 18mm; height: auto; }
    .cover { padding-top: 30mm; } .cover h1 { font-size: 24pt; font-weight: 800; } .cover .lead { font-size: 10.5pt; } .how li { margin: 4px 0; }
    .eyebrow { text-transform: uppercase; letter-spacing: .1em; font-size: 7pt; font-weight: 800; color: #1f8a8a; margin: 0 0 4px; }
    .unitcover h2 { font-size: 16pt; }
    .top { display: flex; justify-content: space-between; font-size: 7pt; color: #5b6472; border-bottom: 1px solid #d9dde3; padding-bottom: 3px; margin-bottom: 5px; }
    h3 { font-size: 11.5pt; margin: 2px 0 4px; }
    .patient { font-style: italic; background: #fcf1de; padding: 4px 7px; border-radius: 5px; margin: 3px 0 5px; }
    .label { font-weight: 800; font-size: 7.5pt; text-transform: uppercase; letter-spacing: .06em; color: #1f8a8a; margin: 6px 0 2px; }
    ul.boxes { list-style: none; padding-left: 0; margin: 0; } ul.boxes li { padding-left: 15px; position: relative; margin: 1.5px 0; }
    ul.boxes li::before { content: ''; position: absolute; left: 0; top: 2px; width: 8px; height: 8px; border: 1.2px solid #1d2b4f; border-radius: 2px; }
    .acts li { font-size: 8pt; }
    .dots { height: 52mm; background-image: radial-gradient(#b8bec7 0.7px, transparent 0.8px); background-size: 5mm 5mm; border-radius: 4px; }
    .prompts { padding-left: 14px; margin: 0; } .prompts li { margin: 2px 0 4px; font-size: 8pt; }
    .lines { background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 6.4mm, #c9ced6 6.4mm, #c9ced6 6.6mm); }
    .l1 { height: 7mm; } .l3 { height: 21mm; } .l4 { height: 28mm; }
    .small { font-size: 7.5pt; }
  `);
}

teachersGuide();
for (const p of PROGRAMS) studentPlans(p);
