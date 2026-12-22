'use client';

import { useCallback, useRef, useState } from 'react';
import { block, normalize, parentsOf, rank, MAX_DEPTH } from '@/lib/study/outline';

// Index just past the indented children of block i.
export const subEnd = (bs, i) => { let j = i + 1; while (j < bs.length && bs[j].d > bs[i].d) j += 1; return j; };
// Everything a collapsed block hides (headings hide the lines below them too).
const foldEnd = (bs, i) => { let j = i + 1; while (j < bs.length && rank(bs[j]) > rank(bs[i])) j += 1; return j; };

export function visible(bs) {
  const out = [];
  for (let i = 0; i < bs.length; i++) { out.push(i); if (bs[i].c) i = foldEnd(bs, i) - 1; }
  return out;
}

// The outline being edited: blocks, where the caret is, and undo history.
export default function useOutline(onEdit) {
  const [blocks, setBlocks] = useState([]);
  const [focus, setFocusState] = useState(null);
  const ref = useRef(blocks);
  const fref = useRef(null);
  const past = useRef([]);
  const future = useRef([]);
  const lastTyping = useRef(null);
  const tick = useRef(0);
  const cb = useRef(onEdit);
  cb.current = onEdit;

  const put = (next) => { ref.current = next; setBlocks(next); };
  const setFocus = useCallback((id, pos = 0, end = pos) => {
    tick.current += 1;
    fref.current = id ? { id, pos, end, tick: tick.current } : null;
    setFocusState(fref.current);
  }, []);
  const blur = useCallback((id) => { if (fref.current?.id === id) setFocus(null); }, [setFocus]);

  const load = useCallback((bs) => { past.current = []; future.current = []; put(bs); setFocus(null); }, [setFocus]);

  // Typing in one line within a second or so is a single undo step.
  const commit = useCallback((next, typing = null) => {
    const now = Date.now();
    const same = typing && lastTyping.current?.id === typing && now - lastTyping.current.at < 1200;
    if (!same) { past.current.push({ blocks: ref.current, focus: fref.current }); if (past.current.length > 200) past.current.shift(); }
    lastTyping.current = typing ? { id: typing, at: now } : null;
    future.current = [];
    put(normalize(next));
    cb.current?.(ref.current);
  }, []);

  const step = (from, to) => {
    const h = from.current.pop();
    if (!h) return;
    to.current.push({ blocks: ref.current, focus: fref.current });
    lastTyping.current = null;
    put(h.blocks);
    if (h.focus) setFocus(h.focus.id, h.focus.pos); else setFocus(null);
    cb.current?.(ref.current);
  };

  const at = (id) => ref.current.findIndex((b) => b.id === id);
  const patch = useCallback((id, p, typing) => commit(ref.current.map((b) => (b.id === id ? { ...b, ...p } : b)), typing ? id : null), [commit]);

  const ops = useRef(null);
  ops.current = {
    patch, setFocus, blur, load, commit, at,
    undo: () => step(past, future),
    redo: () => step(future, past),
    split(id, a, z) {
      const bs = ref.current; const i = at(id); const b = bs[i];
      if (!b.x && b.d > 0 && b.t === 'b') return ops.current.indent(id, -1);
      if (!b.x && b.t !== 'b') return patch(id, { t: 'b', done: undefined });
      const kidsBelow = i + 1 < bs.length && bs[i + 1].d > b.d && !b.c;
      const d = kidsBelow && z >= b.x.length ? b.d + 1 : b.d;
      const n = block(b.x.slice(z), d, b.t === 'todo' ? 'todo' : 'b');
      const next = [...bs];
      // Enter at the very start opens an empty line above and leaves this one intact,
      // so its cards keep their history.
      if (a === 0 && z === 0 && b.x) { next.splice(i, 0, block('', b.d, 'b')); commit(next); return setFocus(id, 0); }
      next[i] = { ...b, x: b.x.slice(0, a) };
      next.splice(b.c ? foldEnd(bs, i) : i + 1, 0, n);
      commit(next); ops.current.reveal(n.id); setFocus(n.id, 0);
    },
    indent(id, by) {
      const bs = ref.current; const i = at(id); const b = bs[i];
      if (by > 0 && (i === 0 || b.d > bs[i - 1].d || b.d >= MAX_DEPTH)) return;
      if (by < 0 && b.d === 0) return;
      const end = subEnd(bs, i);
      const f = fref.current;
      commit(bs.map((x, j) => (j >= i && j < end ? { ...x, d: x.d + by } : x)));
      if (f) setFocus(f.id, f.live?.() ?? f.pos);
    },
    mergeUp(id) {
      const bs = ref.current; const i = at(id); const b = bs[i];
      if (b.t !== 'b') return patch(id, { t: 'b', done: undefined });
      if (i === 0) { if (!b.x && bs.length > 1) { commit(bs.slice(1)); setFocus(bs[1].id, 0); } return; }
      const vis = visible(bs); const p = vis[vis.indexOf(i) - 1] ?? i - 1; const up = bs[p];
      if (up.t === 'hr') { commit(bs.filter((_, j) => j !== p)); return setFocus(id, 0); }
      if (!up.x && !up.c) { // Keep the line that has text (and its cards).
        const next = bs.filter((_, j) => j !== p); commit(next); return setFocus(id, 0);
      }
      const next = [...bs]; next[p] = { ...up, x: up.x + b.x }; next.splice(i, 1);
      commit(next); setFocus(up.id, up.x.length);
    },
    mergeDown(id) {
      const bs = ref.current; const i = at(id); const n = bs[i + 1];
      if (!n || bs[i].c) return;
      const len = bs[i].x.length; const next = [...bs];
      if (n.t === 'hr') next.splice(i + 1, 1);
      else { next[i] = { ...bs[i], x: bs[i].x + n.x }; next.splice(i + 1, 1); }
      commit(next); setFocus(id, len);
    },
    move(id, dir) {
      const bs = ref.current; const i = at(id); const end = subEnd(bs, i); const part = bs.slice(i, end);
      if (dir < 0) {
        let j = i - 1; while (j > 0 && bs[j].d > bs[i].d) j -= 1;
        if (j < 0 || bs[j].d < bs[i].d) return;
        commit([...bs.slice(0, j), ...part, ...bs.slice(j, i), ...bs.slice(end)]);
      } else {
        if (end >= bs.length || bs[end].d < bs[i].d) return;
        const e2 = subEnd(bs, end);
        commit([...bs.slice(0, i), ...bs.slice(end, e2), ...part, ...bs.slice(e2)]);
      }
    },
    go(id, dir, pos) {
      const bs = ref.current; const vis = visible(bs); let k = vis.indexOf(at(id)) + dir;
      while (vis[k] !== undefined && bs[vis[k]].t === 'hr') k += dir;
      const n = bs[vis[k]]; if (n) setFocus(n.id, pos === 'end' ? n.x.length : Math.min(pos, n.x.length));
      return Boolean(n);
    },
    paste(id, a, z, list) {
      const bs = ref.current; const i = at(id); const b = bs[i];
      const items = list.map((x) => ({ ...x, d: x.d + b.d }));
      const next = [...bs];
      if (!b.x.trim()) next.splice(i, 1, { ...items[0], id: b.id }, ...items.slice(1));
      else {
        next[i] = { ...b, x: b.x.slice(0, a) + items[0].x };
        const last = items.length > 1 ? items[items.length - 1] : next[i];
        const tail = b.x.slice(z);
        if (items.length > 1) { items[items.length - 1] = { ...last, x: last.x + tail }; next.splice(i + 1, 0, ...items.slice(1)); } else next[i] = { ...next[i], x: next[i].x + tail };
      }
      commit(next);
      const f = items.length > 1 ? items[items.length - 1] : next[i];
      ops.current.reveal(items.length > 1 ? f.id : b.id);
      setFocus(items.length > 1 ? f.id : b.id, f.x.length);
    },
    remove(id) { const bs = ref.current; const i = at(id); const next = [...bs.slice(0, i), ...bs.slice(subEnd(bs, i))]; commit(next.length ? next : [block('')]); setFocus(null); },
    append(items) { const bs = ref.current; const keep = bs.length === 1 && !bs[0].x ? [] : bs; commit([...keep, ...items]); },
    addLine() {
      const bs = ref.current; const last = bs[bs.length - 1];
      if (last && !last.x && last.t !== 'hr') { ops.current.reveal(last.id); return setFocus(last.id, 0); }
      // Under a folded heading the new line would be hidden, so unfold first.
      const n = block(''); commit([...bs, n]); ops.current.reveal(n.id); setFocus(n.id, 0);
    },
    // Open any folded parents so a line can be shown.
    reveal(id) {
      const bs = ref.current; const par = parentsOf(bs); const open = new Set();
      for (let p = par[at(id)]; p >= 0; p = par[p]) if (bs[p].c) open.add(p);
      if (open.size) put(bs.map((b, i) => (open.has(i) ? { ...b, c: undefined } : b)));
    },
  };
  return { blocks, focus, ops, ref };
}
