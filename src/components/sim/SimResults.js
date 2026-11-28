'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import s from './sim.module.css';

const AREAS = [
  ['history', 'History', 25],
  ['communication', 'Communication', 15],
  ['testing', 'Exam & testing', 20],
  ['differential', 'Differential', 25],
  ['plan', 'Plan', 15],
];

export default function SimResults({ id }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [fb, setFb] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [rescoring, setRescoring] = useState(false);
  const [rescoreErr, setRescoreErr] = useState('');

  const load = () => fetch(`/api/sim/sessions/${id}`).then(async (r) => {
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || 'Not found.');
    setData(d);
    setFb(d.session.feedback || '');
  }).catch((e) => setError(e.message));
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveFeedback = async () => {
    setSaving(true);
    const r = await fetch(`/api/sim/sessions/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ feedback: fb }) });
    setSaving(false);
    if (r.ok) { setSaved(true); load(); } else setError((await r.json()).error || 'Could not save.');
  };

  const rescore = async () => {
    setRescoring(true); setRescoreErr('');
    const r = await fetch(`/api/sim/sessions/${id}`, { method: 'POST' });
    const d = await r.json().catch(() => ({}));
    setRescoring(false);
    if (r.ok) load(); else setRescoreErr(d.error || 'Scoring failed again.');
  };

  if (error) return <div className={s.page}><div className={`${s.wrap} ${s.top}`}><p className={s.warn}>{error}</p><Link href="/sim">Back to the Simulation Center</Link></div></div>;
  if (!data) return <div className={s.page}><div className={`${s.wrap} ${s.top}`}><p className={s.note}>Loading your results…</p></div></div>;

  const { session: x, me } = data;
  const r = x.result || {};
  const graded = !r.pending && typeof x.score === 'number';

  return (
    <div className={s.page}>
      <div className={`${s.wrap} ${s.top}`}>
        <nav className={s.crumbs}><Link href="/sim">Simulation Center</Link><span>/</span><span>Results</span></nav>
        <p className={s.eyebrow}>{x.cadet ? `${x.cadet} · ` : ''}{new Date(x.started_at).toLocaleString()}</p>
        <h1 className={s.title}>{x.title}</h1>
        <p className={s.lede}>{x.door.name}, {x.door.age} · {x.door.concern}</p>

        <div className={s.resultTop}>
          <div className={s.scoreRing} style={{ '--p': graded ? x.score : 0 }}>
            <b>{graded ? x.score : '—'}</b><small>of 100</small>
          </div>
          <div className={s.areas}>
            {AREAS.map(([k, label, max]) => {
              const v = r.scores?.[k];
              return (
                <div key={k} className={s.area}>
                  <span>{label}</span>
                  <i><em style={{ width: `${graded ? Math.round((v / max) * 100) : 0}%` }} /></i>
                  <b>{graded ? `${v}/${max}` : '—'}</b>
                </div>
              );
            })}
          </div>
        </div>

        {!graded && (
          <div className={s.warn}>
            <p>{r.error ? 'This session couldn’t be scored automatically.' : 'Scoring is not available yet.'} Your transcript is saved{x.record ? ' and a mentor can still review it' : ''}.</p>
            {r.error && x.status === 'ended' && x.transcript.length > 0 && (me.isOwner || me.isStaff) && (
              <p style={{ marginTop: 10 }}><button type="button" className={s.primary} onClick={rescore} disabled={rescoring}>{rescoring ? 'Scoring…' : 'Score it now'}</button></p>
            )}
            {rescoreErr && <p>{rescoreErr}</p>}
          </div>
        )}

        {graded && (
          <>
            {r.match && <p className={s.match}>{r.match}</p>}
            {r.case_reveal && (
              <section className={s.reveal}>
                <small>Case reveal</small>
                <p>{r.case_reveal}</p>
              </section>
            )}
            <div className={s.twoCol}>
              <section className={s.box}>
                <h3>What you did well</h3>
                <ul>{(r.strengths || []).map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
              <section className={s.box}>
                <h3>To work on</h3>
                <ul>{(r.improve || []).map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            </div>
            {r.missed_questions?.length > 0 && (
              <section className={s.box}>
                <h3>Questions worth asking next time</h3>
                <ul>{r.missed_questions.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            )}
          </>
        )}

        <section className={s.box}>
          <h3>Mentor review</h3>
          {x.feedback ? (
            <div className={s.feedback}><p>{x.feedback}</p><small>{x.reviewer ? `— ${x.reviewer}` : ''}{x.reviewed_at ? `, ${new Date(x.reviewed_at).toLocaleDateString()}` : ''}</small></div>
          ) : (
            <p className={s.note}>{x.record ? 'Recorded for review. A mentor will leave feedback here, and your guardian receives a copy.' : 'This session wasn’t recorded, so it isn’t in the mentor review queue.'}</p>
          )}
          {me.isStaff && x.record && (
            <div className={s.fbForm}>
              <label htmlFor="fb">Your feedback for this cadet (shared with the cadet and their guardian)</label>
              <textarea id="fb" rows={6} value={fb} onChange={(e) => { setFb(e.target.value); setSaved(false); }} />
              <button type="button" className={s.primary} onClick={saveFeedback} disabled={saving || !fb.trim()}>{saving ? 'Saving…' : saved ? 'Saved' : 'Send feedback'}</button>
            </div>
          )}
        </section>

        {x.hasAudio && (
          <section className={s.box}>
            <h3>Recording</h3>
            <audio controls preload="none" src={`/api/sim/sessions/${x.id}/audio`} className={s.audio} />
          </section>
        )}

        <section className={s.box}>
          <h3>Transcript</h3>
          {x.transcript.length === 0 && <p className={s.note}>No conversation was captured.</p>}
          <div className={s.transcript}>
            {x.transcript.map((l, i) => (
              <p key={i} className={l.who === 'cadet' ? s.you : s.them}>
                <b>{l.who === 'cadet' ? 'Cadet' : 'Actors'} <small>{Math.floor(l.t / 60)}:{String(l.t % 60).padStart(2, '0')}</small></b>
                {l.who === 'cadet' ? l.text : l.text.replace(/<(\w+)>/g, '$1: ').replace(/<\/\w+>/g, ' ')}
              </p>
            ))}
          </div>
        </section>

        <div className={s.row}>
          <Link href="/sim" className={s.primary}>Try another simulation</Link>
          {me.isStaff && <Link href="/sim/review" className={s.ctl}>Review queue</Link>}
        </div>
      </div>
    </div>
  );
}
