'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { api } from '@/components/study/api';
import t from '@/components/study/study.module.css';
import s from './journal.module.css';

const KIND = { lesson: 'Lesson', case: 'Patient case', activity: 'Activity', reflect: 'Course reflection', simulation: 'Simulation' };
const day = (d) => new Date(d).toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });

function Entry({ e, onLater }) {
  const [edit, setEdit] = useState(null);
  const [err, setErr] = useState('');
  const save = async () => { try { const v = await api('/api/journal/healers', { method: 'PATCH', body: { id: e.id, later: edit } }); onLater(e.id, v); setEdit(null); setErr(''); } catch (x) { setErr(x.message); } };
  return (
    <article className={s.entry}>
      <header><time>{day(e.written_at)}</time><h2>{e.href ? <Link href={e.href}>{e.title}</Link> : e.title}</h2><p>{[KIND[e.kind], e.place].filter(Boolean).join(', ')}</p></header>
      <div>
        {e.prompt && <p className={s.prompt}>{e.prompt}</p>}
        <p className={s.body}>{e.body}</p>
        {e.later && edit === null && <div className={s.later}><b>Looking back, {day(e.later_at)}</b><p>{e.later}</p></div>}
        {edit !== null ? (
          <div className={s.laterEdit}><label htmlFor={`lb-${e.id}`}>What do you see differently now?</label>
            <textarea id={`lb-${e.id}`} rows={4} maxLength={8000} value={edit} autoFocus onChange={(x) => setEdit(x.target.value)} />
            {err && <p className={t.error} role="alert">{err}</p>}
            <button type="button" className="btn btn-navy btn-sm" onClick={save}>Save</button> <button type="button" className={t.textBtn} onClick={() => setEdit(null)}>Cancel</button></div>
        ) : <button type="button" className={t.textBtn} onClick={() => setEdit(e.later || '')}>{e.later ? 'Edit what you added' : 'Look back on this'}</button>}
      </div>
    </article>
  );
}

export default function Healers() {
  const [list, setList] = useState(null);
  const [err, setErr] = useState('');
  const [q, setQ] = useState('');
  const [place, setPlace] = useState('');
  const [old, setOld] = useState(false);
  useEffect(() => { api('/api/journal/healers').then((d) => setList(d.entries)).catch((e) => setErr(e.message)); }, []);
  const places = useMemo(() => [...new Set((list || []).map((e) => e.place).filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })), [list]);
  const shown = useMemo(() => {
    const k = q.trim().toLowerCase();
    const x = (list || []).filter((e) => (!place || e.place === place) && (!k || [e.title, e.prompt, e.body, e.later].some((v) => v?.toLowerCase().includes(k))));
    return old ? x.reverse() : x;
  }, [list, q, place, old]);
  if (!list) return <div className={t.page}>{err ? <p className={t.error} role="alert">{err}</p> : <p className={t.muted}>Opening your Healer’s Journal…</p>}</div>;
  return (
    <div className={`${t.page} ${s.healersPage}`}>
      <h1>Healer’s Journal</h1>
      {list.length === 0 ? (
        <div className={t.empty} style={{ marginTop: 18 }}><p>Every reflection you write in a lesson, a patient case or a course session is kept here, so you can come back and see how your thinking has grown.</p><Link href="/courses" className="btn btn-navy btn-sm">Go to your courses</Link></div>
      ) : (
        <>
          <p className={t.muted}>{list.length} entr{list.length === 1 ? 'y' : 'ies'} since {day(list[list.length - 1].written_at)}.</p>
          <div className={s.filters}>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your entries" aria-label="Search your entries" />
            {places.length > 1 && <select value={place} onChange={(e) => setPlace(e.target.value)} aria-label="Lesson or course"><option value="">Everywhere</option>{places.map((p) => <option key={p}>{p}</option>)}</select>}
            <button type="button" className={t.textBtn} onClick={() => setOld(!old)}>{old ? 'Show newest first' : 'Start from the beginning'}</button>
            <button type="button" className={t.textBtn} onClick={() => window.print()}>Print</button>
          </div>
          {shown.length ? shown.map((e) => <Entry key={e.id} e={e} onLater={(id, v) => setList((l) => l.map((x) => (x.id === id ? { ...x, ...v } : x)))} />) : <p className={t.muted}>No entries match. Try another word.</p>}
        </>
      )}
      <p className={t.privacy}>Faculty can read reflections you turn in with classroom lessons and cases. What you add under “Looking back” is only for you.</p>
    </div>
  );
}
