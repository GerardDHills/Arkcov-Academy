'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import HouseCrest from '@/components/houses/HouseCrest';
import { GUIDE } from '@/lib/tour';
import s from './today.module.css';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

// Dashboard card: Nazareth's Question of the Day, today's mission, streak and house.
export default function TodayCard() {
  const [d, setD] = useState(null);
  const [pick, setPick] = useState(null);
  const [busy, setBusy] = useState(false);
  const [earned, setEarned] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch('/api/today').then((r) => r.json()).then((v) => { if (!v.error) setD(v); }).catch(() => {});
  }, []);

  async function send(body) {
    setBusy(true); setErr('');
    const r = await fetch('/api/today', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const v = await r.json();
    setBusy(false);
    if (v.error) return setErr(v.error);
    setD(v); setEarned(v.earned || []);
  }

  if (!d) return null;
  const q = d.question;
  const answered = d.choice !== null && d.choice !== undefined;

  return (
    <section className={s.card} aria-labelledby="today-title">
      <header className={s.head}>
        <div>
          <p className={s.eyebrow}>Today’s mission · {new Date(`${d.day}T12:00:00`).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          <h2 id="today-title">Nazareth’s Question of the Day</h2>
        </div>
        <div className={s.meta}>
          <span className={s.streak} title="Days in a row"><Icon name="bolt" size={16} /> {d.streak} day{d.streak === 1 ? '' : 's'}</span>
          {d.house ? (
            <Link href="/house-cup" className={s.house}><HouseCrest house={d.house} size={26} /><span>{d.house.short}<small>{d.weekPoints} pts this week</small></span></Link>
          ) : (
            <Link href="/superpower" className={s.house}><span>Find your house<small>Take the Superpower Assessment</small></span></Link>
          )}
        </div>
      </header>

      <div className={s.body}>
        <div className={s.qcol}>
          <div className={s.asker}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={GUIDE.face} alt="" />
            <p><b>Nazareth</b> {q.kind === 'board' ? 'brought a patient case today.' : 'has a science question for you.'} <span className={s.tag}>{q.kind === 'board' ? 'Board-style' : 'STEM fact'} · {q.system}</span></p>
          </div>
          <p className={s.stem}>{q.stem}</p>
          <div className={s.opts} role="group" aria-label="Answer choices">
            {q.options.map((o, i) => {
              const state = answered ? (i === q.answer ? s.right : i === d.choice ? s.wrong : '') : '';
              return (
                <button key={i} type="button" className={`${s.opt} ${state}`} aria-pressed={pick === i}
                  disabled={answered || busy} onClick={() => setPick(i)}>
                  <span className={s.key}>{LETTERS[i]}</span>{o}
                </button>
              );
            })}
          </div>
          {!answered && (
            <button type="button" className={s.btn} disabled={pick === null || busy} onClick={() => send({ action: 'answer', choice: pick })}>
              Lock in my answer
            </button>
          )}
          {answered && (
            <div className={s.explain}>
              <p><b>{d.correct ? 'Correct!' : 'Not quite.'}</b> {q.why}</p>
              {q.caseCode && <Link href={`/cases/code/${q.caseCode}`} className={s.link}>See it in a patient case <Icon name="arrow" size={15} /></Link>}
            </div>
          )}
        </div>

        <aside className={s.mission}>
          <p className={s.eyebrow}>Daily mission</p>
          <h3>{d.mission.title}</h3>
          <p>{d.mission.text}</p>
          {d.mission.href && <Link href={d.mission.href} className={s.link}>Go <Icon name="arrow" size={15} /></Link>}
          {d.missionDone ? (
            <p className={s.done}><Icon name="check" size={16} /> Mission complete</p>
          ) : (
            <button type="button" className={s.btnGhost} disabled={busy} onClick={() => send({ action: 'mission' })}>I did it</button>
          )}
        </aside>
      </div>

      {earned.length > 0 && (
        <p className={s.earned} role="status">
          {earned.map((e) => `+${e.points} ${e.for}`).join(' · ')}{d.house ? ` for the ${d.house.name}` : ''}
        </p>
      )}
      {!d.house && (answered || d.missionDone) && <p className={s.note}>Join a house to turn today’s work into House Cup points. <Link href="/superpower">Take the assessment</Link>.</p>}
      {!d.divisionSet && <p className={s.note}>Set your grade on your profile so Nazareth asks questions for your level.</p>}
      {err && <p className={s.err}>{err}</p>}
    </section>
  );
}
