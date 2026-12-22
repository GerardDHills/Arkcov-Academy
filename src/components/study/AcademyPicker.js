'use client';

import { useEffect, useState } from 'react';
import Dialog from './Dialog';
import { api } from './api';
import s from './study.module.css';

// Start a note from an Atlas topic, a finished case or a course session.
export default function AcademyPicker({ onClose, create }) {
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('atlas');
  const [level, setLevel] = useState('cadet');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api('academy').then(setD).catch((e) => setErr(e.message));
    try { const v = localStorage.getItem('arkcov-atlas-level'); if (['cadet', 'college', 'medical'].includes(v)) setLevel(v); } catch {}
  }, []);
  const pick = async (source) => { setBusy(true); await create({ source }); setBusy(false); };
  const item = (x, src = x.source) => <li key={x.source}><button type="button" disabled={busy} onClick={() => pick(src)}><b>{x.title}</b>{x.note && <small>{x.note}</small>}</button></li>;
  return (
    <Dialog title="Start from the Academy" onClose={onClose} wide>
      <div className={s.tabs} role="tablist">
        {[['atlas', 'Body Atlas'], ['cases', 'Finished cases'], ['courses', 'Courses']].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {err && <p className={s.error}>{err}</p>}
      {!d && !err && <p className={s.muted}>Opening the library…</p>}
      {d && tab === 'atlas' && (
        <>
          <div className={s.seg} role="group" aria-label="Reading level">{d.levels.map((l) => <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(l.id)}>{l.label}</button>)}</div>
          <ul className={s.pick}>{d.atlas.map((x) => item(x, `${x.source}:${level}`))}</ul>
        </>
      )}
      {d && tab === 'cases' && (d.cases.length ? <ul className={s.pick}>{d.cases.map((x) => item(x))}</ul> : <p className={s.muted}>Cases you finish in the Case Library show up here, ready to turn into notes and cards.</p>)}
      {d && tab === 'courses' && d.courses.map((c) => (
        <div key={c.name}><h3 className={s.pickHead}>{c.name}</h3>
          {c.units.map((u) => <details key={u.title} className={s.unit}><summary>{u.title}</summary><ul className={s.pick}>{u.sessions.map((x) => item(x))}</ul></details>)}</div>
      ))}
    </Dialog>
  );
}
