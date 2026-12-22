// Turns outline text into flashcards. Runs in the browser (live preview) and on
// the server (the source of truth) from the same code.
//
// Written by the student:
//   front >> back        one-way card
//   back << front        one-way card, asked from the right side
//   term :: definition   card in both directions
//   text {{hidden}} text fill in the blank
//   question >>          with bullets underneath: list card
// Made automatically (can be turned off per note or per line):
//   Term: definition,  Term = definition,  Term - definition
//   A clinical heading (Causes, Treatment, Complications...) with bullets under it
//   A line ending in "?" with bullets under it
//
// The markers need a space on both sides, so gene fusions like BCR::ABL1 and
// values like >>500 are left alone.
import { parentsOf, plain } from './outline';

// Clinical headings that make sense as "What is the ___ of <condition>?"
const ASPECTS = [
  'definition', 'overview', 'cause', 'causes', 'root cause', 'etiology', 'mechanism', 'mechanism of action', 'pathophysiology', 'pathogenesis',
  'risk factors', 'triggers', 'epidemiology', 'inheritance', 'genetics', 'signs', 'symptoms', 'signs and symptoms', 'signs & symptoms',
  'presentation', 'clinical presentation', 'clinical features', 'features', 'findings', 'physical exam', 'exam findings', 'exam', 'history',
  'diagnosis', 'workup', 'tests', 'key tests', 'labs', 'lab findings', 'imaging', 'histology', 'smear', 'differential', 'differential diagnosis',
  'treatment', 'management', 'acute management', 'therapy', 'first-line treatment', 'initial steps', 'emergency treatment', 'prevention', 'screening', 'monitoring',
  'complications', 'prognosis', 'outcomes', 'indications', 'uses', 'contraindications', 'side effects', 'adverse effects', 'toxicity', 'antidote',
  'interactions', 'dosing', 'class', 'examples', 'types', 'classification', 'stages', 'function', 'functions', 'location', 'blood supply', 'innervation',
  'origin', 'insertion', 'action', 'structure', 'layers', 'red flags', 'when to get help', 'transmission', 'virulence factors', 'normal range',
  'high in', 'low in', 'what breaks', 'under the microscope', 'what the patient feels', "can't miss", 'leading diagnosis',
];
const ASPECT = new Set(ASPECTS);
const bare = (s) => plain(s).replace(/[:?]+$/, '').trim();
export const isAspect = (s) => ASPECT.has(bare(s).toLowerCase().replace(/’/g, "'"));

// "Label: text" lines that are notes to self rather than facts to learn.
const NOT_TERMS = /^(note|notes|nb|todo|to do|reminder|remember|source|sources|ref|reference|references|link|links|see|see also|page|pages|chapter|lecture|date|time|author|title|http|https|question|answer|q|a|e\.?g|i\.?e|ex|example)$/i;

const SEP = /\s(>>|<<|::)(?:\s|$)/;
const TERM = /^([^:=]{2,70}?)(?::\s+|\s+(?:=|–|—|-)\s+)(\S[\s\S]*)$/;

export function parseLine(x) {
  const s = String(x || '').trim();
  const m = s.match(SEP);
  if (m) return { sep: m[1], left: s.slice(0, m.index).trim(), right: s.slice(m.index + m[0].length).trim() };
  return null;
}

// The short name of a block when it is used as a breadcrumb or a subject.
function label(x) {
  const p = parseLine(x);
  let s = plain(p ? (p.sep === '<<' ? p.right || p.left : p.left) : x);
  if (!p) { const m = s.match(TERM); if (m && m[1].split(' ').length <= 8) s = m[1]; }
  s = s.replace(/[:?]+$/, '').trim();
  return s.length > 90 ? `${s.slice(0, 88)}…` : s;
}
// A line as it should read on the back of a list card.
const itemText = (x) => {
  const p = parseLine(x);
  if (!p) return plain(x);
  const [a, b] = [plain(p.left), plain(p.right)];
  return b ? `${a}: ${b}` : a;
};

export function extractCards(blocks, { title = '', auto = true } = {}) {
  const parent = parentsOf(blocks);
  const kids = blocks.map(() => []);
  parent.forEach((p, i) => { if (p >= 0 && blocks[i].t !== 'hr' && plain(blocks[i].x)) kids[p].push(i); });
  const name = title.trim() || 'Untitled';
  const cards = [];

  blocks.forEach((b, i) => {
    if (b.m || b.t === 'hr' || !b.x.trim()) return;
    const chain = [];
    for (let p = parent[i]; p >= 0; p = parent[p]) if (blocks[p].x.trim()) chain.unshift(blocks[p].x);
    const path = [name, ...chain.map(label)].filter((s, k, a) => s && s !== a[k - 1]);
    // What this line is about: the nearest thing above it that isn't a clinical heading.
    const subject = [...chain].reverse().map(label).find((s) => s && !isAspect(s)) || name;
    const add = (v, kind, front, back, more = {}) => {
      const f = String(front).trim();
      const list = Array.isArray(back) ? back.filter(Boolean) : null;
      const bk = list ? '' : String(back).trim();
      if (!f || (list ? !list.length : !bk)) return;
      cards.push({ key: `${b.id}:${v}`, block: b.id, kind, front: f, back: bk, ...(list ? { items: list } : {}), path, ...more });
    };
    // The answers on a list card. Pearls, to-dos and fill-in lines are side notes, and
    // a stray written card isn't part of the list unless most of the list is cards.
    const children = () => {
      const list = kids[i].map((k) => blocks[k]).filter((k) => !['pearl', 'todo'].includes(k.t) && !/\{\{.+?\}\}/.test(k.x));
      const written = list.filter((k) => parseLine(k.x));
      return (written.length * 2 > list.length ? list : list.filter((k) => !parseLine(k.x))).map((k) => itemText(k.x)).slice(0, 15);
    };

    // Fill in the blank: one card per {{blank}}.
    if (/\{\{.+?\}\}/.test(b.x)) {
      const src = b.x.replace(/\s(>>|<<|::)(?=\s|$)/g, ' ');
      const all = [...src.matchAll(/\{\{(.+?)\}\}/g)];
      all.forEach((m, n) => {
        const show = (hide) => { let k = -1; return src.replace(/\{\{(.+?)\}\}/g, (_, w) => { k += 1; return k === n ? (hide ? '[ … ]' : `==${w}==`) : w; }); };
        add(`c${n}`, 'cloze', show(true), show(false), { answer: plain(m[1]) });
      });
      return;
    }

    const p = parseLine(b.x);
    if (p) {
      const ask = (s) => (isAspect(s) ? `${subject}: ${bare(s).toLowerCase()}?` : s);
      if (p.sep === '>>' && !p.right) add('l', 'list', ask(p.left), children());
      else if (p.sep === '>>') add('f', 'basic', ask(p.left), p.right);
      else if (p.sep === '<<') add('r', 'basic', p.right, p.left);
      else if (p.right) { add('f', 'basic', ask(p.left), p.right); add('r', 'basic', p.right, p.left, { reverse: true }); }
      return;
    }
    if (!auto || b.t === 'todo') return;

    const text = plain(b.x);
    if (kids[i].length && isAspect(text)) { add('l', 'list', `${subject}: ${bare(text).toLowerCase()}?`, children(), { auto: true }); return; }
    // A lesson title that happens to be a question, with paragraphs under it, isn't a card.
    const short = b.t[0] !== 'h' || (kids[i].length <= 7 && children().every((x) => x.length <= 90));
    if (kids[i].length && short && /\?$/.test(text)) { add('l', 'list', text, children(), { auto: true }); return; }
    if (b.t[0] === 'h') return;
    const m = b.x.trim().match(TERM);
    if (m) {
      const term = plain(m[1]).replace(/^\d+[.)]\s*/, '');
      const ok = term && term.split(' ').length <= 6 && !NOT_TERMS.test(term) && !/[.;,!]$/.test(term) && /[a-z]/i.test(term) && plain(m[2]).length >= 2;
      // "HbS-beta" style hyphens have no spaces, so they never reach here.
      if (ok) add('f', 'basic', isAspect(term) ? `${subject}: ${bare(term).toLowerCase()}?` : m[1].trim(), m[2], { auto: true });
    }
  });
  return cards.slice(0, 1500);
}
