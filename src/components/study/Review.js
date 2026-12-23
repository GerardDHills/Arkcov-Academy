'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Inline from './Inline';
import { api } from './api';
import s from './study.module.css';

const RATE = [[1, 'Forgot'], [2, 'Hard'], [3, 'Good'], [4, 'Easy']];

export default function Review({ topic, note, all }) {
  const [queue, setQueue] = useState(null);
  const [counts, setCounts] = useState(null);
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const t0 = useRef(Date.now());
  const lock = useRef(false);

  const load = useCallback(() => {
    const p = new URLSearchParams({ ...(topic ? { topic } : {}), ...(note ? { note } : {}), ...(all ? { all: '1' } : {}) });
    return api(`review?${p}`).then((d) => { setQueue(d.queue); setCounts(d.counts); setShow(false); t0.current = Date.now(); }).catch((e) => setErr(e.message));
  }, [topic, note, all]);
  useEffect(() => { load(); }, [load]);

  const card = queue?.[0];
  const rate = useCallback(async (r) => {
    if (lock.current || !card) return;
    lock.current = true; setBusy(true); setErr('');
    try {
      const v = await api('review', { method: 'POST', body: { id: card.id, rating: r, reps: card.reps, ms: Date.now() - t0.current } });
      setQueue((q) => {
        const rest = q.slice(1);
        // Cards still being learned come around again later in this session.
        if (v.soon && !v.repeat) rest.splice(Math.min(rest.length, r === 1 ? 4 : 10), 0, v.card);
        return rest;
      });
      setLog((l) => [...l, { r, topic: card.topic }]); setShow(false); t0.current = Date.now();
    } catch (e) { setErr(e.message); if (e.status === 404) setQueue((q) => q.slice(1)); }
    lock.current = false; setBusy(false);
  }, [card]);
  const undo = useCallback(async () => {
    if (lock.current || !log.length) return;
    lock.current = true;
    try { const v = await api('review', { method: 'DELETE' }); setQueue((q) => [v.card, ...q.filter((c) => c.id !== v.card.id)]); setLog((l) => l.slice(0, -1)); setShow(false); } catch (e) { setErr(e.message); }
    lock.current = false;
  }, [log.length]);
  const pause = async () => { try { await api('cards', { method: 'PATCH', body: { id: card.id, suspended: true } }); setQueue((q) => q.filter((c) => c.id !== card.id)); setShow(false); } catch (e) { setErr(e.message); } };

  useEffect(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
      if (e.key === 'z') { undo(); return; }
      if (!card) return;
      const onButton = e.target.closest?.('button, a');
      if (!show && (e.key === ' ' || e.key === 'Enter') && !onButton) { e.preventDefault(); setShow(true); } else if (show && '1234'.includes(e.key)) rate(Number(e.key));
      else if (show && e.key === ' ' && !onButton) { e.preventDefault(); rate(3); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [card, show, rate, undo]);

  if (!queue) return <div className={s.page}>{err ? <p className={s.error} role="alert">{err}</p> : <p className={s.muted}>Gathering your cards…</p>}</div>;

  if (!card) {
    const forgot = log.filter((x) => x.r === 1);
    const worst = Object.entries(forgot.reduce((m, x) => ({ ...m, [x.topic]: (m[x.topic] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0];
    return (
      <div className={`${s.page} ${s.finish}`}>
        <h1>{log.length ? 'Session complete' : 'Nothing to review right now'}</h1>
        {log.length > 0 ? <p>You reviewed {log.length} card{log.length === 1 ? '' : 's'} and remembered {log.length - forgot.length}.{worst ? ` ${worst[0]} was the toughest, so those cards will come back sooner.` : ''}</p>
          : <p>{counts?.waiting ? `${counts.waiting} new card${counts.waiting === 1 ? ' is' : 's are'} waiting for tomorrow. You can raise your daily limit on the Today page.` : 'Cards show up here when it’s time to see them again. Add to your notes to make more.'}</p>}
        <div className={s.actions}>
          {log.length > 0 && <button type="button" className="btn btn-crimson" onClick={load}>Check for more</button>}
          <Link href={`/study/checkup${topic ? `?topic=${encodeURIComponent(topic)}` : ''}`} className="btn btn-navy">Take a check-up</Link>
          <Link href="/study" className="btn btn-outline">Back to Today</Link>
          {log.length > 0 && <button type="button" className={s.textBtn} onClick={undo}>Undo last card</button>}
        </div>
      </div>
    );
  }

  return (
    <div className={`${s.page} ${s.review}`}>
      <div className={s.reviewTop}>
        <span>{queue.length} left{topic ? ` in ${topic}` : ''}</span>
        <div className={s.progress} aria-hidden="true"><i style={{ width: `${(log.length / (log.length + queue.length)) * 100}%` }} /></div>
        <button type="button" className={s.textBtn} onClick={undo} disabled={!log.length}>Undo</button>
      </div>
      {err && <p className={s.error} role="alert">{err}</p>}
      <article className={s.flash_card} aria-live="polite">
        <p className={s.path}>{card.path.join(' › ')}</p>
        {card.why && <p className={s.why}><Icon name="bolt" size={14} /> {card.why}</p>}
        <div className={s.front}>{show && card.kind === 'cloze' ? <Inline text={card.back} card /> : <Inline text={card.front} card />}</div>
        {show && card.kind !== 'cloze' && (card.items ? <ul className={s.back}>{card.items.map((x, i) => <li key={i}>{x}</li>)}</ul> : <div className={s.back}><Inline text={card.back} card /></div>)}
        {!show && card.items && <p className={s.hint}>{card.items.length} thing{card.items.length === 1 ? '' : 's'} to recall</p>}
      </article>
      {!show ? <button type="button" className={`btn btn-navy btn-lg btn-full`} onClick={() => setShow(true)}>Show answer</button> : (
        <div className={s.rates} role="group" aria-label="How well did you remember?">
          {RATE.map(([n, l]) => <button key={n} type="button" disabled={busy} className={s[`r${n}`]} onClick={() => rate(n)}><b>{l}</b><small>{card.next[n - 1]}</small></button>)}
        </div>
      )}
      <div className={s.reviewFoot}>
        <Link href={`/${card.area === 'journal' ? 'journal' : 'study'}/notes/${card.noteId}#${card.block}`}><Icon name="journal" size={14} /> {card.note}</Link>
        <button type="button" className={s.textBtn} onClick={pause}>Pause this card</button>
        <span className={s.kbd}>Space to flip, 1 to 4 to rate</span>
      </div>
    </div>
  );
}
