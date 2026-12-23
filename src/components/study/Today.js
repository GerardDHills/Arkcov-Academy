'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { TOPICS, SUBJECTS } from '@/lib/study/topics';
import Dialog from './Dialog';
import { useStudy } from './Shell';
import { api } from './api';
import s from './study.module.css';

function TopicChecks({ value, set }) {
  return (
    <div className={s.checks}>{[...SUBJECTS, ...TOPICS.filter((t) => t.id !== 'Child Protection')].map((t) => (
      <label key={t.id}><input type="checkbox" checked={value.includes(t.id)} onChange={() => set(value.includes(t.id) ? value.filter((x) => x !== t.id) : [...value, t.id])} /> {t.id}</label>
    ))}</div>
  );
}

function LogScore({ onClose, onSaved }) {
  const [label, setLabel] = useState(''); const [score, setScore] = useState(''); const [topics, setTopics] = useState([]); const [err, setErr] = useState('');
  const send = async (e) => { e.preventDefault(); try { await api('evidence', { method: 'POST', body: { source: 'outside', label, score, topics } }); onSaved(); } catch (x) { setErr(x.message); } };
  return (
    <Dialog title="Log a test score" onClose={onClose} wide>
      <form className={s.form} onSubmit={send}>
        <p className={s.muted}>Class tests, practice exams and board review blocks count too. If your score report breaks down by topic, log each topic separately.</p>
        <label htmlFor="sc-l">What was it?</label><input id="sc-l" value={label} maxLength={120} onChange={(e) => setLabel(e.target.value)} placeholder="Biology unit 3 test" />
        <label htmlFor="sc-s">Percent correct</label><input id="sc-s" type="number" min="0" max="100" inputMode="numeric" value={score} onChange={(e) => setScore(e.target.value)} required style={{ maxWidth: 130 }} />
        <span className={s.legend}>What it covered</span><TopicChecks value={topics} set={setTopics} />
        {err && <p className={s.error} role="alert">{err}</p>}
        <div className={s.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm">Save score</button></div>
      </form>
    </Dialog>
  );
}

function Goals({ settings, onClose, onSaved }) {
  const [n, setN] = useState(settings.newPerDay); const [name, setName] = useState(settings.examName || ''); const [date, setDate] = useState(settings.examDate || ''); const [topics, setTopics] = useState(settings.examTopics || []); const [err, setErr] = useState('');
  const send = async (e) => { e.preventDefault(); try { await api('settings', { method: 'PUT', body: { newPerDay: n, examName: name, examDate: date, examTopics: topics } }); onSaved(); } catch (x) { setErr(x.message); } };
  return (
    <Dialog title="Study goals" onClose={onClose} wide>
      <form className={s.form} onSubmit={send}>
        <label htmlFor="g-n">New cards a day</label><input id="g-n" type="number" min="0" max="100" value={n} onChange={(e) => setN(e.target.value)} style={{ maxWidth: 130 }} />
        <label htmlFor="g-d">Next exam</label>
        <div className={s.inlineForm}><input id="g-d" type="date" value={date} onChange={(e) => setDate(e.target.value)} /><input value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="Name (optional)" aria-label="Exam name" />{date && <button type="button" className="btn btn-outline btn-sm" onClick={() => { setDate(''); setName(''); setTopics([]); }}>Clear</button>}</div>
        {date && <><span className={s.legend}>What it covers (none checked means everything)</span><TopicChecks value={topics} set={setTopics} /></>}
        <p className={s.fine}>In the 60 days before an exam, cards on its topics come back sooner.</p>
        {err && <p className={s.error} role="alert">{err}</p>}
        <div className={s.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm">Save goals</button></div>
      </form>
    </Dialog>
  );
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Today() {
  const { newNote, academy, guide } = useStudy();
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [dialog, setDialog] = useState(null);
  const [more, setMore] = useState(false);
  const load = useCallback(() => { setDialog(null); api('today').then(setD).catch((e) => setErr(e.message)); }, []);
  useEffect(() => { load(); }, [load]);

  if (!d) return <div className={s.page}>{err ? <p className={s.error} role="alert">{err}</p> : <p className={s.muted}>Opening Study Hall…</p>}</div>;
  const ready = d.due + d.fresh;
  const max = Math.max(1, ...d.forecast);
  const topics = more ? d.topics : d.topics.slice(0, 5);
  const link = (t) => encodeURIComponent(t);

  return (
    <div className={s.page}>
      <section className={s.hero}>
        <div>
          <h1>{ready ? `${ready} card${ready === 1 ? '' : 's'} ready` : d.total ? 'You’re caught up' : 'Write it once. Remember it.'}</h1>
          <p>{d.total === 0 ? 'Take notes as an outline and Study Hall turns them into flashcards, then brings each one back right before you’d forget it.'
            : ready ? [d.due ? `${d.due} to review` : null, d.fresh ? `${d.fresh} new` : null, d.early ? `${d.early} back early from topics that need work` : null].filter(Boolean).join(', ') + '.'
              : 'No cards are due. A check-up will show you what to work on next.'}</p>
          <div className={s.actions}>
            {ready > 0 && <Link href="/study/review" className="btn btn-gold">Start review</Link>}
            {d.total === 0 && <button type="button" className="btn btn-gold" onClick={newNote}>Start a note</button>}
            {d.total === 0 && <button type="button" className="btn btn-ghost" onClick={academy}>Start from the Academy</button>}
            {d.total > 0 && <Link href="/study/checkup" className={`btn ${ready ? 'btn-ghost' : 'btn-gold'}`}>Take a check-up</Link>}
          </div>
          {d.total > 0 && <p className={s.heroFine}>{d.doneToday} reviewed today{d.streak > 1 ? `, ${d.streak} days in a row` : ''}{d.waiting ? `. ${d.waiting} new cards wait for later days` : ''}.</p>}
        </div>
        {d.total > 0 && (
          <figure className={s.forecast}>
            <div>{d.forecast.map((n, i) => <span key={i}><em>{n || ''}</em><i style={{ height: `${Math.max(3, (n / max) * 74)}px` }} /><small>{i === 0 ? 'Today' : DAYS[(new Date().getDay() + i) % 7]}</small></span>)}</div>
            <figcaption>Reviews coming up</figcaption>
          </figure>
        )}
      </section>

      <section className={s.block}>
        <header><h2>Study these first</h2><button type="button" className={s.textBtn} onClick={() => setDialog('score')}>Log a test score</button><button type="button" className={s.textBtn} onClick={() => setDialog('goals')}>{d.settings.examDate && d.settings.examDays >= 0 ? `${d.settings.examName}: ${d.settings.examDays} day${d.settings.examDays === 1 ? '' : 's'}` : 'Set goals'}</button></header>
        {d.topics.length === 0 ? (
          <div className={s.empty}><p>Answer a few questions and Study Hall will rank your topics from weakest to strongest, using your cases, daily questions and test scores.</p><Link href="/study/checkup" className="btn btn-navy btn-sm">Take your first check-up</Link></div>
        ) : (
          <ol className={s.topics}>
            {topics.map((t) => (
              <li key={t.topic} className={s[`lv_${t.level.id}`]}>
                <div className={s.topicMain}>
                  <h3>{t.topic}</h3>
                  <p>{t.reasons.length ? t.reasons.join('. ') + '.' : t.cards ? `${t.cards} cards in your notes.` : 'No recent mistakes.'}</p>
                </div>
                <div className={s.meter}>
                  <span>{t.level.label}{t.mastery !== null ? `, ${t.mastery}%` : ''}</span>
                  <div role="img" aria-label={t.mastery !== null ? `Mastery ${t.mastery} percent` : 'Not enough data yet'}><i style={{ width: `${t.mastery ?? 0}%` }} /></div>
                </div>
                <div className={s.topicDo}>
                  {(t.due > 0 || t.fresh > 0) && <Link href={`/study/review?topic=${link(t.topic)}`} className="btn btn-navy btn-sm">Review cards</Link>}
                  {t.questions > 0 && <Link href={`/study/checkup?topic=${link(t.topic)}`} className="btn btn-outline btn-sm">Practice questions</Link>}
                  {t.case && <Link href={`/cases/code/${t.case.code}`} className={s.textBtn}>Try a case: {t.case.title}</Link>}
                  {!t.cards && !t.case && !t.questions && <button type="button" className={s.textBtn} onClick={newNote}>Write a note</button>}
                </div>
              </li>
            ))}
          </ol>
        )}
        {d.topics.length > 5 && <button type="button" className={s.textBtn} onClick={() => setMore(!more)}>{more ? 'Show fewer' : `Show all ${d.topics.length} topics`}</button>}
        {d.topics.length > 0 && <p className={s.fine}>Mastery blends your check-ups, daily questions, cases, simulations, lessons, logged tests and flashcards. Recent work counts most.</p>}
      </section>

      <div className={s.two}>
        <section className={s.block}>
          <header><h2>Recent notes</h2><button type="button" className={s.textBtn} onClick={newNote}>New note</button></header>
          {d.recent.length ? <ul className={s.recent}>{d.recent.map((n) => <li key={n.id}><Link href={`/study/notes/${n.id}`}><Icon name="journal" size={16} /><span><b>{n.title}</b><small>{n.topic || 'No topic yet'}</small></span></Link></li>)}</ul>
            : <p className={s.muted}>Your notes will show here. <button type="button" className={s.textBtn} onClick={guide}>See how notes become cards</button></p>}
        </section>
        <section className={s.block}>
          <header><h2>Logged scores</h2><button type="button" className={s.textBtn} onClick={() => setDialog('score')}>Add</button></header>
          {d.outside.length ? <ul className={s.scores}>{d.outside.map((o) => <li key={o.id}><b>{o.score}%</b><span>{o.label}<small>{o.topic}</small></span><button type="button" aria-label={`Remove ${o.label}, ${o.topic}`} onClick={() => api(`evidence?id=${o.id}`, { method: 'DELETE' }).then(load).catch((e) => setErr(e.message))}><Icon name="close" size={14} /></button></li>)}</ul>
            : <p className={s.muted}>Add scores from school or practice exams, and weak areas there will bring cards back sooner here.</p>}
        </section>
      </div>
      {err && <p className={s.error} role="alert">{err}</p>}
      {dialog === 'score' && <LogScore onClose={() => setDialog(null)} onSaved={load} />}
      {dialog === 'goals' && <Goals settings={d.settings} onClose={() => setDialog(null)} onSaved={load} />}
    </div>
  );
}
