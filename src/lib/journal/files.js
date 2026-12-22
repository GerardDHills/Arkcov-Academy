// Reading what students upload to the Journal. Files are encrypted in the
// student's browser before upload (AES-256-GCM, 12-byte iv first), because Blob
// storage addresses are public to anyone who has them. The key stays in our database.
import { del } from '@vercel/blob';
import { unzipSync, strFromU8 } from 'fflate';

export const MAX_BYTES = 25 * 1024 * 1024;
export const MAX_PAGES = 400;

// Only addresses in our own store, in this student's folder.
export function ownBlob(url, userId) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && !u.port && u.hostname.endsWith('.public.blob.vercel-storage.com') && u.pathname.startsWith(`/journal/${userId}/`) && !u.search;
  } catch { return false; }
}

// Delete from storage, giving up after a few seconds if storage is slow.
export async function removeFile(url) {
  const stop = new AbortController();
  let timer;
  try {
    await Promise.race([del(url, { abortSignal: stop.signal }), new Promise((_, no) => { timer = setTimeout(() => { stop.abort(); no(new Error('storage timed out')); }, 8000); })]);
  } finally { clearTimeout(timer); }
}

export async function openFile(url, secret) {
  const r = await fetch(url, { cache: 'no-store', redirect: 'error' });
  if (!r.ok) throw new Error(`storage ${r.status}`);
  if (Number(r.headers.get('content-length') || 0) > MAX_BYTES + 64) throw new Error('too large');
  const buf = new Uint8Array(await r.arrayBuffer());
  if (buf.length > MAX_BYTES + 64) throw new Error('too large');
  const key = await crypto.subtle.importKey('raw', Buffer.from(secret, 'base64'), 'AES-GCM', false, ['decrypt']);
  return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12)));
}

// Trust the bytes, not the file name.
export function sniff(bytes) {
  const head = strFromU8(bytes.slice(0, 1024), true);
  if (head.includes('%PDF-')) return 'pdf';
  if (head.startsWith('PK\u0003\u0004')) return 'pptx';
  return null;
}

const clean = (s) => String(s || '').replace(/\u0000/g, '').replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 20000);

export async function readPdf(bytes) {
  const { getDocumentProxy, extractText } = await import('unpdf');
  const doc = await getDocumentProxy(new Uint8Array(bytes));
  if (doc.numPages > MAX_PAGES) { const e = new Error(`This PDF has ${doc.numPages} pages. The limit is ${MAX_PAGES}, so split it and upload the part you need.`); e.safe = true; throw e; }
  const { text } = await extractText(doc, { mergePages: false });
  const pages = text.map((t, i) => ({ n: i + 1, text: clean(t) }));
  const chars = pages.reduce((n, p) => n + p.text.length, 0);
  return { pages, scanned: pages.length > 0 && chars / pages.length < 40 };
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const unxml = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e) => {
  if (e[0] !== '#') return ENT[e.toLowerCase()];
  const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1));
  return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
});
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
function rels(xml) {
  const out = {};
  for (const m of String(xml || '').matchAll(/<Relationship\b[^>]*>/g)) out[attr(m[0], 'Id')] = { target: attr(m[0], 'Target') || '', type: attr(m[0], 'Type') || '' };
  return out;
}
const at = (base, target) => { const p = (target.startsWith('/') ? target.slice(1) : `${base}/${target}`).split('/'); const o = []; p.forEach((x) => { if (x === '..') o.pop(); else if (x && x !== '.') o.push(x); }); return o.join('/'); };
// Paragraphs of a text body with their bullet level.
const paras = (xml) => [...xml.matchAll(/<a:p\b[^>]*?(?:\/>|>([\s\S]*?)<\/a:p>)/g)].map((m) => {
  const x = m[1] || '';
  return { d: Math.min(4, Number(x.match(/<a:pPr\b[^>]*\blvl="(\d)"/)?.[1] || 0)), x: unxml([...x.matchAll(/<a:t\b[^>]*>([^<]*)<\/a:t>|<a:br\b[^>]*\/?>/g)].map((t) => t[1] ?? ' ').join('')).replace(/\s+/g, ' ').trim() };
}).filter((p) => p.x);

export function readPptx(bytes) {
  let total = 0;
  const zip = unzipSync(bytes, { filter: (f) => {
    if (!/^ppt\/(presentation\.xml|_rels\/presentation\.xml\.rels|slides\/[^/]+\.xml|slides\/_rels\/[^/]+\.rels|notesSlides\/[^/]+\.xml)$/.test(f.name)) return false;
    total += f.originalSize;
    if (f.originalSize > 8e6 || total > 6e7) throw new Error('presentation too large');
    return true;
  } });
  const get = (n) => (zip[n] ? strFromU8(zip[n]) : '');
  const pres = get('ppt/presentation.xml');
  if (!pres) { const e = new Error('This doesn’t look like a PowerPoint file. In PowerPoint, choose Save As and pick .pptx, or export it as a PDF.'); e.safe = true; throw e; }
  const r = rels(get('ppt/_rels/presentation.xml.rels'));
  const order = [...pres.matchAll(/<p:sldId\b[^>]*>/g)].map((m) => r[attr(m[0], 'r:id')]?.target).filter(Boolean).map((t) => at('ppt', t));
  const pages = order.slice(0, MAX_PAGES).map((name, i) => {
    const xml = get(name);
    let title = ''; const lines = [];
    for (const m of xml.matchAll(/<p:(sp|graphicFrame)\b[\s\S]*?<\/p:\1>/g)) {
      const ph = m[0].match(/<p:ph\b[^>]*>/)?.[0] || '';
      const type = attr(ph, 'type');
      if (['sldNum', 'ftr', 'dt'].includes(type)) continue;
      if (m[1] === 'graphicFrame') {
        for (const row of m[0].matchAll(/<a:tr\b[\s\S]*?<\/a:tr>/g)) { const cells = [...row[0].matchAll(/<a:tc\b[\s\S]*?<\/a:tc>/g)].map((c) => paras(c[0]).map((p) => p.x).join(' ')).filter(Boolean); if (cells.length) lines.push({ d: 0, x: cells.join(' | ') }); }
      } else if (!title && (type === 'title' || type === 'ctrTitle')) title = paras(m[0]).map((p) => p.x).join(' ');
      else lines.push(...paras(m[0]));
    }
    const note = Object.values(rels(get(name.replace('slides/', 'slides/_rels/') + '.rels'))).find((x) => x.type.endsWith('/notesSlide'));
    const notes = note ? [...get(at('ppt/slides', note.target)).matchAll(/<p:sp\b[\s\S]*?<\/p:sp>/g)].filter((m) => /<p:ph\b[^>]*type="body"/.test(m[0])).flatMap((m) => paras(m[0])).map((p) => p.x).join(' ') : '';
    return { n: i + 1, title: title.slice(0, 300), lines: lines.slice(0, 200), notes: notes.slice(0, 4000), text: clean([title, ...lines.map((l) => l.x), notes && `Speaker notes: ${notes}`].filter(Boolean).join('\n')) };
  });
  return { pages, scanned: pages.length > 0 && pages.reduce((n, p) => n + p.text.length, 0) / pages.length < 15 };
}
