'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import useCourseProgress from '@/components/courses/useCourseProgress';
import { programBySlug, unitBySlug, activityKey, ACTIVITY } from '@/lib/curriculum';
import { ROOMS } from '@/lib/rooms';
import { LESSON_FIGURES } from '@/lib/diagrams';
import Figure from '@/components/diagrams/Figure';
import HealersBox, { useSessionEntries } from '@/components/journal/HealersBox';
import SaveToNotes from '@/components/study/SaveToNotes';
import r from '@/components/classroom/room.module.css';
import s from '@/components/courses/courses.module.css';

const roomName = (slug) => ROOMS.find((x) => x.slug === slug)?.room || slug;

function Activity({ a, k, entries, isDone, onToggle, open, setOpen }) {
  const meta = ACTIVITY[a.kind] || { label: a.kind, icon: 'book' };
  const link = a.caseCode ? `/cases/code/${a.caseCode}` : a.href;
  return (
    <article className={`${s.panel} ${s.activity} ${isDone ? s.isDone : ''}`}>
      <button type="button" className={s.actHead} onClick={() => setOpen(open ? null : a.slug)} aria-expanded={open}>
        <span className={s.actIcon}><Icon name={isDone ? 'check' : meta.icon} size={20} /></span>
        <span>
          <small>{meta.label} · {a.minutes} min{a.soon ? ' · in production' : ''}</small>
          <b>{a.title}</b>
        </span>
        <Icon name="arrow" size={16} />
      </button>
      {open && (
        <div className={s.actBody}>
          {a.video && (
            <video className={s.video} src={a.video} poster={a.poster} controls playsInline preload="metadata" />
          )}
          {a.body && <p>{a.body}</p>}
          {a.points && <ul>{a.points.map((x) => <li key={x}>{x}</li>)}</ul>}
          {(LESSON_FIGURES[k] || []).map((slug) => <Figure key={slug} slug={slug} />)}
          {a.question && <p className={s.think}><b>Think: </b>{a.question}</p>}
          {(a.kind === 'reflect' || (a.kind === 'lesson' && a.question)) && !a.soon && (
            <HealersBox k={k} entries={entries} onSaved={() => { if (a.kind === 'reflect' && !isDone) onToggle(k); }} />
          )}
          {a.questions && <ol>{a.questions.map((x) => <li key={x}>{x}</li>)}</ol>}
          {a.tutor && (
            <div className={s.tutor}>
              <Icon name="chat" size={18} />
              <span><b>Nazareth, your tutor:</b> {a.tutor} <span className={s.soon}>Homework help with Nazareth is coming soon.</span></span>
            </div>
          )}
          {a.soon && <p className={s.soon}>This piece is still being produced. You can mark the rest of the session done without it.</p>}
          <div className={s.actions}>
            {link && <Link href={link} className={`${r.btnGhost} ${r.small}`}><Icon name="arrow" size={15} /> {a.caseCode ? 'Open the case' : 'Open'}</Link>}
            {!a.soon && (
              <button type="button" className={`${isDone ? r.btnGhost : r.btn} ${r.small}`} onClick={() => onToggle(k)}>
                <Icon name="check" size={15} /> {isDone ? 'Done (undo)' : 'Mark done'}
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

// One session: objectives, the patient thread and the activities in order.
export default function SessionPage({ params }) {
  const p = programBySlug(params.program);
  const u = unitBySlug(p, params.unit);
  const se = u && u.sessions ? u.sessions.find((x) => x.slug === params.session) : null;
  const { done, me, toggle, err } = useCourseProgress();
  const entries = useSessionEntries(p && u && se ? `${p.slug}/${u.slug}/${se.slug}` : null);
  const [open, setOpen] = useState(se?.activities?.[0]?.slug || null);
  if (!p || !u || !se) notFound();

  const i = u.sessions.indexOf(se);
  const prev = u.sessions[i - 1];
  const next = u.sessions[i + 1];

  return (
    <Scene image={`/classroom/rooms/${se.room}.jpg`} dim>
      <div className={`${r.wrap} ${r.top}`}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <Link href="/courses">Courses</Link> <span>/</span> <Link href={`/courses/${p.slug}`}>{p.name}</Link> <span>/</span>
          <Link href={`/courses/${p.slug}/${u.slug}`}>Unit {u.n}: {u.title}</Link>
        </nav>
        <p className={r.eyebrow}>Session {se.n} · Week {se.week} · {se.mode} · {se.minutes} min</p>
        <h1 className={r.title} style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}>{se.title}</h1>
        <p className={r.lede}>{se.patient}</p>
      </div>

      <div className={r.wrap} style={{ paddingBottom: 96 }}>
        {err && <p className={r.error}>{err}</p>}
        <div className={s.cols}>
          <div className={s.activities}>
            {se.activities.map((a) => {
              const k = activityKey(p, u, se, a);
              return <Activity key={a.slug} a={a} k={k} entries={entries} isDone={Boolean(done?.has(k))} onToggle={toggle} open={open === a.slug} setOpen={setOpen} />;
            })}
            <div className={s.pager}>
              {prev ? <Link href={`/courses/${p.slug}/${u.slug}/${prev.slug}`} className={`${r.btnGhost} ${r.small}`}><Icon name="back" size={15} /> Session {prev.n}</Link> : <span />}
              {next
                ? <Link href={`/courses/${p.slug}/${u.slug}/${next.slug}`} className={`${r.btn} ${r.small}`}>Session {next.n}: {next.title} <Icon name="arrow" size={15} /></Link>
                : <Link href={`/courses/${p.slug}/${u.slug}`} className={`${r.btn} ${r.small}`}>Back to the unit <Icon name="arrow" size={15} /></Link>}
            </div>
          </div>

          <aside className={s.side}>
            <section className={`${s.panel} ${s.box}`}>
              <span className={s.label}>By the end, you can</span>
              <ul>{se.objectives.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            {se.activities.some((a) => a.points) && (
              <section className={`${s.panel} ${s.box}`}>
                <span className={s.label}>Study this session</span>
                <span style={{ fontSize: 14.5 }}>Copy the lesson into Study Hall as an outline you can edit and turn into flashcards.</span>
                <div><SaveToNotes source={`course:${p.slug}/${u.slug}/${se.slug}`} className={`${r.btnGhost} ${r.small}`} /></div>
              </section>
            )}
            <section className={`${s.panel} ${s.box}`}>
              <span className={s.label}>Where we meet</span>
              <span style={{ fontSize: 14.5 }}>{roomName(se.room)}{se.mode === 'Saturday' ? ', live on Saturday' : ''}</span>
              <Link href={`/classroom/${se.room}`} className={`${r.btnGhost} ${r.small}`} style={{ justifySelf: 'start' }}><Icon name="door" size={15} /> Go to the room</Link>
            </section>
            {me?.isStaff && se.teacher && (
              <section className={`${s.panel} ${s.box} ${s.teacher}`}>
                <span className={s.label}>Faculty note</span>
                <span style={{ fontSize: 14, lineHeight: 1.55 }}>{se.teacher}</span>
              </section>
            )}
          </aside>
        </div>
      </div>
    </Scene>
  );
}
