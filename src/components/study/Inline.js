'use client';

import { Fragment } from 'react';
import { tokens } from '@/lib/study/outline';
import s from './study.module.css';

const SEP = { '>>': ['→', 'front to back card'], '<<': ['←', 'back to front card'], '::': ['↔', 'card in both directions'] };

// Renders one line of outline text. data-o marks where each piece starts in the
// raw text so clicking puts the caret where you clicked.
export default function Inline({ text, onWiki, card = false }) {
  return tokens(text).map((k, i) => {
    if (k.t === 'b') return <strong key={i} data-o={k.o}>{k.x}</strong>;
    if (k.t === 'i') return <em key={i} data-o={k.o}>{k.x}</em>;
    if (k.t === 'mark') return <mark key={i} data-o={k.o} className={s.mark}>{k.x}</mark>;
    if (k.t === 'code') return <code key={i} data-o={k.o} className={s.code}>{k.x}</code>;
    if (k.t === 'cloze') return <span key={i} data-o={k.o} className={card ? undefined : s.cloze}>{k.x}</span>;
    if (k.t === 'link') return <a key={i} data-o={k.o} href={k.href} target="_blank" rel="noopener noreferrer" className={s.link}>{k.x}</a>;
    if (k.t === 'sep') return card ? <Fragment key={i}> </Fragment> : <span key={i} data-o={k.o} className={s.sep} title={SEP[k.x][1]}>{SEP[k.x][0]}</span>;
    if (k.t === 'wiki') return onWiki && !card
      ? <button key={i} type="button" data-o={k.o} className={s.wiki} onMouseUp={(e) => e.stopPropagation()} onClick={() => onWiki(k.x)}>{k.x}</button>
      : <span key={i} data-o={k.o}>{k.x}</span>;
    return <span key={i} data-o={k.o}>{k.x}</span>;
  });
}
