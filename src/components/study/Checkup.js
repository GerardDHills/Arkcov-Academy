'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { api } from './api';
import s from './study.module.css';

export default function Checkup({ topic }) {
  const [d, setD] = useState(null);
  const [i, setI] = useState(0);
  const [res, setRes] = useState({});
  const [pick, setPick] = useState(null);
  const [saved, setSaved] = useState({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const load = useCallback((division) => {
    setD(null); setI(0); setRes({}); setPick(null); setSaved({}); setErr('');
    const p = new URLSearchParams({ ...(topic ? { topic } : {}), ...(division ? { division } : {}) });
    api(`checkup?${p}`).then(setD).catch((e) => setErr(e.message));
  }, [topic]);
  useEffect(() => { load(); }, [load]);

  const answer = async (choice) => {
    if (busy || res[i]) return;
    setBusy(true); setPick(choice); setErr('');
    try { const v = await api('checkup', { method: 'POST', body: { id: d.questions[i].id, choice } }); setRes((r) => ({ ...r, [i]: { ...v, choice } })); } catch (e) { setErr(e.message); setPick(null); }
    setBusy(false);
  };
  const keep = async (k) => { try { const v = await api('missed', { method: 'POST', body: { id: d.questions[k].id } }); setSaved((x) => ({ ...x, [k]: v.noteId })); } catch (e) { setErr(e.message); } };

  if (!d) return <div className={s.page}>{err ? <p className={s.error} role="alert">{err}</p> : <p className={s.muted}>Choosing your questions…</p>}</div>;
  const n = d.questions.length;
  const other = d.division === 'senior' ? 'junior' : 'senior';
  if (!n) return (
    <div className={`${s.page} ${s.finish}`}><h1>No questions here yet</h1><p>The {d.division} question bank doesn’t have questions on {topic} yet.</p>
      <div className={s.actions}><button type="button" className="btn btn-navy" onClick={() => load(other)}>Try the {other} bank</button><Link href="/study/checkup" className="btn btn-outline">Mixed check-up</Link></div></div>
  );
  if (i >= n) {
    const right = Object.values(res).filter((r) => r.correct).length;
    const missed = d.questions.map((q, k) => [q, k]).filter(([, k]) => !res[k]?.correct);
    return (
      <div className={`${s.page} ${s.finish}`}>
        <h1>{right} of {n} correct</h1>
        <p>{missed.length ? 'Cards on what you missed will now come back sooner.' : 'A clean sheet. Cards on these topics can wait a little longer.'}</p>
        {err && <p className={s.error} role="alert">{err}</p>}
        {missed.length > 0 && <ul className={s.missed}>{missed.map(([q, k]) => (
          <li key={q.id}><small>{q.system}</small><p>{q.stem}</p><p><b>{q.options[res[k].answer]}</b></p>
            {saved[k] ? <Link href={`/study/notes/${saved[k]}`} className={s.textBtn}>Saved as a card. Open note</Link> : <button type="button" className={s.textBtn} onClick={() => keep(k)}>Make this a flashcard</button>}</li>
        ))}</ul>}
        <div className={s.actions}><Link href="/study/review" className="btn btn-crimson">Review cards</Link><button type="button" className="btn btn-navy" onClick={() => load(d.division)}>Another check-up</button><Link href="/study" className="btn btn-outline">Back to Today</Link></div>
      </div>
    );
  }
  const q = d.questions[i];
  const r = res[i];
  return (
    <div className={`${s.page} ${s.review}`}>
      <div className={s.reviewTop}>
        <span>Question {i + 1} of {n}</span>
        <div className={s.progress} aria-hidden="true"><i style={{ width: `${((i + (r ? 1 : 0)) / n) * 100}%` }} /></div>
        {i === 0 && !r && <button type="button" className={s.textBtn} onClick={() => load(other)}>Switch to {other} questions</button>}
      </div>
      {err && <p className={s.error} role="alert">{err}</p>}
      <article className={s.flash_card}>
        <p className={s.path}>{q.system}</p>
        <h1 className={s.stem}>{q.stem}</h1>
        <div className={s.options}>
          {q.options.map((o, k) => (
            <button key={k} type="button" disabled={Boolean(r) || busy} onClick={() => answer(k)}
              className={r ? (k === r.answer ? s.right : k === r.choice ? s.wrong : '') : pick === k ? s.picked : ''}><span>{'ABCDE'[k]}</span>{o}{r && k === r.answer && <Icon name="check" size={17} title="Correct answer" />}{r && k === r.choice && k !== r.answer && <Icon name="close" size={17} title="Your answer" />}</button>
          ))}
        </div>
        {r && (
          <div className={s.explain} role="status"><b>{r.correct ? 'Correct.' : 'Not quite.'}</b> {r.why}
            <div className={s.explainLinks}>
              {!r.correct && (saved[i] ? <Link href={`/study/notes/${saved[i]}`}>Saved as a card</Link> : <button type="button" className={s.textBtn} onClick={() => keep(i)}>Make this a flashcard</button>)}
              {r.caseCode && <Link href={`/cases/code/${r.caseCode}`}>See a related case</Link>}
            </div></div>
        )}
      </article>
      {r && <button type="button" className="btn btn-navy btn-lg btn-full" onClick={() => { setI(i + 1); setPick(null); }} autoFocus>{i + 1 < n ? 'Next question' : 'See how you did'}</button>}
    </div>
  );
}
