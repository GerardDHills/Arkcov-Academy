'use client';

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { parseMarkdown, parentsOf } from '@/lib/study/outline';
import Inline from './Inline';
import { visible } from './useOutline';
import s from './study.module.css';

const SLASH = [
  { t: 'h1', label: 'Large heading', hint: '#' }, { t: 'h2', label: 'Heading', hint: '##' }, { t: 'h3', label: 'Small heading', hint: '###' },
  { t: 'b', label: 'Bullet', hint: '-' }, { t: 'p', label: 'Plain text', hint: '' }, { t: 'todo', label: 'To-do', hint: '[]' },
  { t: 'pearl', label: 'Clinical pearl', hint: '>' }, { t: 'hr', label: 'Divider', hint: '---' },
  { x: ' >> ', at: 0, label: 'Flashcard: front >> back', hint: 'card' }, { x: ' :: ', at: 0, label: 'Two-way flashcard: term :: meaning', hint: 'card' },
  { x: '{{}}', at: 2, label: 'Fill in the blank: {{answer}}', hint: 'card' },
];
const SHORT = [[/^###\s/, 'h3'], [/^##\s/, 'h2'], [/^#\s/, 'h1'], [/^\[\s?\]\s/, 'todo'], [/^>\s/, 'pearl'], [/^[-*]\s/, 'b']];
const HOLD = { h1: 'Heading', h2: 'Heading', h3: 'Heading', todo: 'To-do', pearl: 'A clinical pearl worth remembering' };

function wrap(el, id, ops, a, z) {
  const { selectionStart: p, selectionEnd: q, value: v } = el;
  const has = v.slice(p - a.length, p) === a && v.slice(q, q + z.length) === z;
  const x = has ? v.slice(0, p - a.length) + v.slice(p, q) + v.slice(q + z.length) : v.slice(0, p) + a + v.slice(p, q) + z + v.slice(q);
  ops.current.patch(id, { x });
  const o = has ? p - a.length : p + a.length;
  ops.current.setFocus(id, o, o + (q - p));
}

function Line({ b, focus, ops, titles }) {
  const el = useRef(null);
  const [menu, setMenu] = useState(0);
  const [wiki, setWiki] = useState(null);
  const size = () => { const t = el.current; if (t) { t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px`; } };
  useLayoutEffect(size, [b.x, b.t, b.d]);
  useLayoutEffect(() => {
    const t = el.current; if (!t) return;
    t.focus({ preventScroll: false }); t.setSelectionRange(focus.pos, focus.end ?? focus.pos);
    focus.live = () => el.current?.selectionStart;
  }, [focus.tick]); // eslint-disable-line react-hooks/exhaustive-deps

  const slash = /^\/[\w ]{0,20}$/.test(b.x) ? SLASH.filter((o) => o.label.toLowerCase().includes(b.x.slice(1).toLowerCase())) : [];
  const found = useMemo(() => {
    if (wiki === null) return [];
    const q = wiki.toLowerCase();
    const hits = titles.filter((t) => t.toLowerCase().includes(q)).slice(0, 7);
    return q && !hits.some((t) => t.toLowerCase() === q) ? [...hits, { create: wiki }] : hits;
  }, [wiki, titles]);
  const options = slash.length ? slash : found;
  useEffect(() => setMenu(0), [options.length]);

  const lookForLink = (t) => { const m = t.value.slice(0, t.selectionStart).match(/\[\[([^\][\n]{0,60})$/); setWiki(m ? m[1] : null); };
  const choose = (o) => {
    if (slash.length) {
      if (o.t === 'hr') { ops.current.patch(b.id, { t: 'hr', x: '' }); ops.current.addLine(); return; }
      if (o.t) { ops.current.patch(b.id, { t: o.t, x: '' }); ops.current.setFocus(b.id, 0); } else { ops.current.patch(b.id, { x: o.x }); ops.current.setFocus(b.id, o.at); }
      return;
    }
    const t = el.current; const p = t.selectionStart; const start = t.value.lastIndexOf('[[', p);
    const name = o.create || o;
    const after = t.value.slice(p).replace(/^\]\]/, '');
    ops.current.patch(b.id, { x: `${t.value.slice(0, start)}[[${name}]]${after}` });
    ops.current.setFocus(b.id, start + name.length + 4); setWiki(null);
  };

  const change = (e) => {
    let x = e.target.value;
    if (b.t === 'b' || b.t === 'p') {
      if (x === '---') { ops.current.patch(b.id, { t: 'hr', x: '' }); ops.current.addLine(); return; }
      const hit = SHORT.find(([re]) => re.test(x) && !re.test(b.x));
      if (hit && e.target.selectionStart <= 4) { ops.current.patch(b.id, { t: hit[1], x: x.replace(hit[0], '') }); ops.current.setFocus(b.id, 0); return; }
    }
    ops.current.patch(b.id, { x }, true); lookForLink(e.target);
  };

  const key = (e) => {
    if (e.nativeEvent.isComposing) return;
    const t = e.target; const { selectionStart: p, selectionEnd: q } = t; const mod = e.metaKey || e.ctrlKey; const o = ops.current;
    const stop = (fn) => { e.preventDefault(); fn(); };
    if (options.length) {
      if (e.key === 'ArrowDown') return stop(() => setMenu((menu + 1) % options.length));
      if (e.key === 'ArrowUp') return stop(() => setMenu((menu + options.length - 1) % options.length));
      if (e.key === 'Enter' || e.key === 'Tab') return stop(() => choose(options[menu]));
      if (e.key === 'Escape') return stop(() => { if (slash.length) o.patch(b.id, { x: '' }); setWiki(null); });
    }
    if (mod && !e.altKey) {
      const k = e.key.toLowerCase();
      if (k === 'z') return stop(() => (e.shiftKey ? o.redo() : o.undo()));
      if (k === 'y') return stop(() => o.redo());
      if (k === 'b') return stop(() => wrap(t, b.id, ops, '**', '**'));
      if (k === 'i') return stop(() => wrap(t, b.id, ops, '*', '*'));
      if (k === 'h' && e.shiftKey) return stop(() => wrap(t, b.id, ops, '==', '=='));
      if (k === 'enter') return stop(() => (b.t === 'todo' ? o.patch(b.id, { done: !b.done }) : o.patch(b.id, { t: 'todo' })));
      if (k === '.') return stop(() => o.patch(b.id, { c: b.c ? undefined : true }));
      return;
    }
    if (e.key === '{' && p !== q) return stop(() => wrap(t, b.id, ops, '{{', '}}'));
    if (e.key === 'Enter' && !e.shiftKey) return stop(() => o.split(b.id, p, q));
    if (e.key === 'Tab') return stop(() => o.indent(b.id, e.shiftKey ? -1 : 1));
    if (e.key === 'Backspace' && p === 0 && q === 0) return stop(() => o.mergeUp(b.id));
    if (e.key === 'Delete' && p === q && p === b.x.length) return stop(() => o.mergeDown(b.id));
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) return stop(() => { o.move(b.id, e.key === 'ArrowUp' ? -1 : 1); o.setFocus(b.id, p); });
    const oneRow = t.scrollHeight < 48;
    if (e.key === 'ArrowUp' && p === q && !e.shiftKey && (oneRow || p === 0)) return stop(() => o.go(b.id, -1, p));
    if (e.key === 'ArrowDown' && p === q && !e.shiftKey && (oneRow || p === b.x.length)) return stop(() => o.go(b.id, 1, p));
    if (e.key === 'ArrowLeft' && p === 0 && q === 0) return stop(() => o.go(b.id, -1, 'end'));
    if (e.key === 'ArrowRight' && p === q && p === b.x.length) return stop(() => o.go(b.id, 1, 0));
    if (e.key === 'Escape') t.blur();
    return undefined;
  };

  const paste = (e) => {
    const text = e.clipboardData.getData('text/plain');
    if (!/\n/.test(text.trim())) return;
    const list = parseMarkdown(text);
    if (!list.length) return;
    e.preventDefault();
    ops.current.paste(b.id, e.target.selectionStart, e.target.selectionEnd, list.map((x) => (x.t === 'p' ? { ...x, t: 'b' } : x)));
  };

  return (
    <div className={s.edit}>
      <textarea ref={el} rows={1} value={b.x} onChange={change} onKeyDown={key} onPaste={paste} spellCheck
        onKeyUp={(e) => lookForLink(e.target)} onClick={(e) => lookForLink(e.target)}
        onBlur={(e) => { if (document.activeElement !== e.target) { setWiki(null); ops.current.blur(b.id); } }}
        className={s.input} placeholder={HOLD[b.t] || 'Write, or type / for options'} aria-label="Outline line" />
      {options.length > 0 && (
        <ul className={s.menu} role="listbox" aria-label={slash.length ? 'Insert' : 'Link to a note'}>
          {options.map((o, i) => (
            <li key={o.label || o.create || o} role="option" aria-selected={i === menu} className={i === menu ? s.menuOn : ''}
              onMouseDown={(e) => { e.preventDefault(); choose(o); }}>
              <span>{o.create ? `Create “${o.create}”` : o.label || o}</span>{o.hint && <kbd>{o.hint}</kbd>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const Row = memo(function Row({ b, focus, ops, hasKids, cards, titles, onWiki, flash }) {
  const click = (e) => {
    if (e.target.closest('a,button')) return;
    const sel = window.getSelection();
    if (sel && !sel.isCollapsed) return; // the student is selecting text to copy
    let pos = b.x.length;
    const r = document.caretPositionFromPoint?.(e.clientX, e.clientY);
    const c = r ? { node: r.offsetNode, off: r.offset } : (() => { const q = document.caretRangeFromPoint?.(e.clientX, e.clientY); return q && { node: q.startContainer, off: q.startOffset }; })();
    const span = c?.node?.nodeType === 3 ? c.node.parentElement.closest('[data-o]') : null;
    if (span && e.currentTarget.contains(span)) pos = Math.min(b.x.length, Number(span.dataset.o) + c.off);
    ops.current.setFocus(b.id, pos);
  };
  const n = cards || 0;
  return (
    <div id={`b-${b.id}`} className={`${s.row} ${s[`t_${b.t}`] || ''} ${b.done ? s.done : ''} ${flash ? s.flash : ''}`} style={{ '--d': b.d }}>
      <div className={s.gutter}>
        {hasKids && (
          <button type="button" className={`${s.fold} ${b.c ? s.folded : ''}`} aria-label={b.c ? 'Show the lines inside' : 'Hide the lines inside'} aria-expanded={!b.c}
            onMouseDown={(e) => e.preventDefault()} onClick={() => ops.current.patch(b.id, { c: b.c ? undefined : true })}>
            <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M3 4.5 6 8l3-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        )}
        {b.t === 'b' && <span className={`${s.dot} ${b.c ? s.dotMore : ''}`} />}
        {b.t === 'todo' && <input type="checkbox" checked={Boolean(b.done)} onChange={() => ops.current.patch(b.id, { done: !b.done })} aria-label={`Done: ${b.x || 'to-do'}`} />}
      </div>
      {b.t === 'hr' ? <div className={s.rule}><hr /><button type="button" onClick={() => ops.current.remove(b.id)} aria-label="Remove divider"><Icon name="close" size={13} /></button></div>
        : focus ? <Line b={b} focus={focus} ops={ops} titles={titles} />
          : <div className={s.text} onMouseUp={click} role="presentation">{b.x ? <Inline text={b.x} onWiki={onWiki} /> : <span className={s.ghost}>{HOLD[b.t] || '\u00a0'}</span>}</div>}
      {(n > 0 || b.m) && (
        <button type="button" className={`${s.badge} ${b.m ? s.badgeOff : ''}`} onMouseDown={(e) => e.preventDefault()}
          onClick={() => ops.current.patch(b.id, { m: b.m ? undefined : true })}
          title={b.m ? 'Cards are off for this line. Click to turn them on.' : `${n} card${n === 1 ? '' : 's'} from this line. Click to turn off.`}>
          <Icon name="quiz" size={13} /><span>{b.m ? 'off' : n}</span>
        </button>
      )}
    </div>
  );
});

const TOOLS = [
  ['undo', 'Undo', (o) => o.undo(), null, '↶'],
  ['out', 'Outdent', (o, id) => o.indent(id, -1), null, '⇤'], ['in', 'Indent', (o, id) => o.indent(id, 1), null, '⇥'],
  ['h', 'Heading', (o, id, b) => o.patch(id, { t: b.t === 'h2' ? 'b' : 'h2' }), null, 'H'],
  ['bold', 'Bold', 'wrap', null, 'B', '**', '**'], ['mark', 'Highlight', 'wrap', null, 'ab', '==', '=='],
  ['todo', 'To-do', (o, id, b) => o.patch(id, { t: b.t === 'todo' ? 'b' : 'todo' }), 'check'],
  ['card', 'Card: front >> back', 'put', null, '>>', ' >> '], ['two', 'Two-way card', 'put', null, '::', ' :: '],
  ['cloze', 'Fill in the blank', 'wrap', null, '{ }', '{{', '}}'],
];

export default function Editor({ outline, cardCounts, titles, onWiki, flash }) {
  const { blocks, focus, ops } = outline;
  const root = useRef(null);
  const shown = useMemo(() => visible(blocks), [blocks]);
  const kids = useMemo(() => { const k = new Set(); parentsOf(blocks).forEach((p) => k.add(p)); return k; }, [blocks]);
  const active = focus && blocks.find((b) => b.id === focus.id);

  const tool = (t) => {
    if (t[0] === 'undo') { ops.current.undo(); return; }
    if (!active) return;
    const el = root.current.querySelector('textarea');
    if (t[2] === 'wrap') wrap(el, active.id, ops, t[5], t[6]);
    else if (t[2] === 'put') {
      const p = el.selectionStart; const x = active.x.slice(0, p).trimEnd() + t[5] + active.x.slice(el.selectionEnd).trimStart();
      ops.current.patch(active.id, { x }); ops.current.setFocus(active.id, active.x.slice(0, p).trimEnd().length + t[5].length);
    } else { const p = el.selectionStart; t[2](ops.current, active.id, active); ops.current.setFocus(active.id, p); }
  };

  return (
    <div ref={root}>
      <div className={s.tools} role="toolbar" aria-label="Formatting">
        {TOOLS.map((t) => (
          <button key={t[0]} type="button" title={t[1]} aria-label={t[1]} disabled={t[0] !== 'undo' && !active} className={s[`tool_${t[0]}`] || ''}
            onMouseDown={(e) => e.preventDefault()} onClick={() => tool(t)}>{t[3] ? <Icon name={t[3]} size={16} /> : t[4]}</button>
        ))}
      </div>
      <div className={s.rows}>
        {shown.map((i) => (
          <Row key={blocks[i].id} b={blocks[i]} focus={focus?.id === blocks[i].id ? focus : null} ops={ops} hasKids={kids.has(i)}
            cards={cardCounts[blocks[i].id]} titles={titles} onWiki={onWiki} flash={flash === blocks[i].id} />
        ))}
      </div>
      <button type="button" className={s.tail} onClick={() => ops.current.addLine()} aria-label="Add a line at the end" />
    </div>
  );
}
