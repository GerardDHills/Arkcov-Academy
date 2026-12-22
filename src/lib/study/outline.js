// The Study Hall outline: a note is a flat list of blocks, each with a depth.
//   { id, d: depth, t: type, x: text, done?, c?: collapsed, m?: cards muted }
// Types: b bullet, p paragraph, h1 h2 h3 headings, todo, pearl (clinical pearl), hr.
// (safe to import in the browser)

export const TYPES = ['b', 'p', 'h1', 'h2', 'h3', 'todo', 'pearl', 'hr'];
export const MAX_DEPTH = 8;
export const MAX_BLOCKS = 2500;
export const MAX_TEXT = 4000;

export function newId() {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  for (let i = 0; i < 9; i++) s += a[Math.floor(Math.random() * 36)];
  return s;
}
export const block = (x = '', d = 0, t = 'b', more = {}) => ({ id: newId(), d, t, x, ...more });

const isHead = (b) => b.t === 'h1' || b.t === 'h2' || b.t === 'h3';
// Headings own the blocks under them even when those are not indented.
export const rank = (b) => b.d * 10 + (isHead(b) ? Number(b.t[1]) : 9);

// parents[i] = index of the block that owns block i, or -1.
export function parentsOf(blocks) {
  const stack = [];
  return blocks.map((b, i) => {
    const r = rank(b);
    while (stack.length && rank(blocks[stack[stack.length - 1]]) >= r) stack.pop();
    const p = stack.length ? stack[stack.length - 1] : -1;
    if (b.t !== 'hr') stack.push(i);
    return p;
  });
}

// ---- Inline text -----------------------------------------------------------
// Tokens keep `o`, the offset of their visible text in the raw string, so a click
// on rendered text can place the caret in the right spot of the raw text.
const INLINE = /(\*\*[^*\n]+\*\*)|(\*[^*\s][^*\n]*\*)|(==[^=\n]+==)|(`[^`\n]+`)|(\[\[[^\]\n]+\]\])|(\[[^\]\n]+\]\(https?:\/\/[^\s)]+\))|(\{\{.+?\}\})|((?<=\s)(?:>>|<<|::)(?=\s|$))/g;
export function tokens(text) {
  const out = [];
  const s = String(text || '');
  let at = 0;
  const push = (t, x, o, extra) => out.push({ t, x, o, ...extra });
  for (const m of s.matchAll(INLINE)) {
    if (m.index > at) push('text', s.slice(at, m.index), at);
    const raw = m[0];
    if (m[1]) push('b', raw.slice(2, -2), m.index + 2);
    else if (m[2]) push('i', raw.slice(1, -1), m.index + 1);
    else if (m[3]) push('mark', raw.slice(2, -2), m.index + 2);
    else if (m[4]) push('code', raw.slice(1, -1), m.index + 1);
    else if (m[5]) push('wiki', raw.slice(2, -2), m.index + 2);
    else if (m[6]) { const k = raw.indexOf(']('); push('link', raw.slice(1, k), m.index + 1, { href: raw.slice(k + 2, -1) }); }
    else if (m[7]) push('cloze', raw.slice(2, -2), m.index + 2);
    else push('sep', raw, m.index);
    at = m.index + raw.length;
  }
  if (at < s.length) push('text', s.slice(at), at);
  return out;
}
export const plain = (text) => tokens(text).map((k) => k.x).join('').replace(/\s+/g, ' ').trim();

// ---- Markdown in and out ---------------------------------------------------
export function toMarkdown(blocks) {
  return blocks.map((b) => {
    const pad = '  '.repeat(b.d);
    const x = b.x.replace(/\n/g, `\n${pad}  `);
    if (b.t === 'hr') return `${pad}---`;
    if (b.t[0] === 'h') return `${pad}${'#'.repeat(Number(b.t[1]))} ${x}`;
    if (b.t === 'todo') return `${pad}- [${b.done ? 'x' : ' '}] ${x}`;
    if (b.t === 'pearl') return `${pad}> ${x}`;
    if (b.t === 'p') return `${pad}${x}`;
    return `${pad}- ${x}`;
  }).join('\n');
}

export function parseMarkdown(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').replace(/\u200b/g, '').split('\n');
  const out = [];
  const indents = []; // open indent widths, so 2-space, 4-space and tab outlines all work
  for (const line of lines) {
    if (!line.trim()) continue;
    const lead = line.match(/^[\t ]*/)[0];
    const w = [...lead].reduce((n, c) => n + (c === '\t' ? 4 : 1), 0);
    while (indents.length && indents[indents.length - 1] >= w) indents.pop();
    const d = Math.min(MAX_DEPTH, indents.length);
    indents.push(w);
    let s = line.trim();
    let t = 'p';
    let more = {};
    let m;
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(s)) { t = 'hr'; s = ''; }
    else if ((m = s.match(/^(#{1,6})\s+(.*)$/))) { t = `h${Math.min(3, m[1].length)}`; s = m[2]; }
    else if ((m = s.match(/^(?:[-*+•]\s+)?\[( |x|X)?\]\s+(.*)$/))) { t = 'todo'; s = m[2]; more = m[1] && m[1] !== ' ' ? { done: true } : {}; }
    else if ((m = s.match(/^(?:[-*+•◦▪]|\d{1,3}[.)])\s+(.*)$/))) { t = 'b'; s = m[1]; }
    else if ((m = s.match(/^>\s+(.*)$/))) { t = 'pearl'; s = m[1]; }
    out.push(block(s.slice(0, MAX_TEXT), d, t, more));
    if (out.length >= MAX_BLOCKS) break;
  }
  return normalize(out);
}

// After editing as raw Markdown, give unchanged lines their old ids back so their
// flashcards keep their review history. Exact matches first, then by position.
export function reconcile(before, after) {
  const pool = new Map();
  before.forEach((b, i) => { const k = `${b.x}`; if (!pool.has(k)) pool.set(k, []); pool.get(k).push(i); });
  const used = new Set();
  const match = after.map((a) => { const i = pool.get(a.x)?.shift(); if (i !== undefined) used.add(i); return i; });
  let last = -1;
  return after.map((a, j) => {
    let i = match[j];
    // An edited line: same slot between two matched neighbors.
    if (i === undefined && last + 1 < before.length && !used.has(last + 1)) { i = last + 1; used.add(i); }
    if (i === undefined) return a;
    last = i;
    const old = before[i];
    return { ...a, id: old.id, ...(old.c ? { c: true } : {}), ...(old.m ? { m: true } : {}) };
  });
}

// Depths can never jump by more than one.
export function normalize(blocks) {
  let prev = -1;
  return blocks.map((b) => {
    const d = Math.max(0, Math.min(b.d, prev + 1, MAX_DEPTH));
    prev = b.t[0] === 'h' && b.t !== 'hr' ? Math.max(d, 0) : d;
    return d === b.d ? b : { ...b, d };
  });
}

// Whatever the browser sends, only clean blocks reach the database.
export function cleanBlocks(input) {
  const seen = new Set();
  const list = (Array.isArray(input) ? input : []).slice(0, MAX_BLOCKS).map((b) => {
    let id = typeof b?.id === 'string' && /^[a-z0-9]{4,20}$/.test(b.id) && !seen.has(b.id) ? b.id : newId();
    seen.add(id);
    return {
      id,
      d: Math.max(0, Math.min(MAX_DEPTH, Math.round(Number(b?.d) || 0))),
      t: TYPES.includes(b?.t) ? b.t : 'b',
      x: String(b?.x ?? '').replace(/\u0000/g, '').slice(0, MAX_TEXT),
      ...(b?.done ? { done: true } : {}),
      ...(b?.c ? { c: true } : {}),
      ...(b?.m ? { m: true } : {}),
    };
  });
  return normalize(list);
}
