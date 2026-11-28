'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import s from './sim.module.css';

export default function SimReview() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    fetch('/api/sim/sessions?review=1').then(async (r) => {
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Faculty only.');
      setRows(d.sessions);
    }).catch((e) => setError(e.message));
  }, []);
  return (
    <div className={s.page}>
      <div className={`${s.wrap} ${s.top}`}>
        <nav className={s.crumbs}><Link href="/sim">Simulation Center</Link><span>/</span><span>Review</span></nav>
        <p className={s.eyebrow}>Faculty</p>
        <h1 className={s.title}>Recorded sessions</h1>
        <p className={s.lede}>Cadets chose to record these sessions for one-on-one written feedback. Your feedback is shared with the cadet and emailed to their guardian.</p>
        {error && <p className={s.warn}>{error}</p>}
        {rows && rows.length === 0 && <p className={s.note}>No recorded sessions yet.</p>}
        <div className={s.past}>
          {(rows || []).map((p) => (
            <Link key={p.id} href={`/sim/results/${p.id}`} className={s.pastRow}>
              <span><b>{p.cadet_name || 'Cadet'} · {p.case_title}</b><small>{new Date(p.started_at).toLocaleString()}{p.grade ? ` · grade ${p.grade}` : ''} · {p.reviewed_at ? 'feedback sent' : 'needs review'}</small></span>
              <strong>{p.score ?? '—'}</strong>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
