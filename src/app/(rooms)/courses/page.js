'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import useCourseProgress from '@/components/courses/useCourseProgress';
import { PROGRAMS, RHYTHM, programTotal, activityKey, doable } from '@/lib/curriculum';
import r from '@/components/classroom/room.module.css';
import s from '@/components/courses/courses.module.css';

// The first session in the program with an unfinished activity.
function nextSession(p, done) {
  for (const u of p.units) {
    for (const se of u.sessions || []) {
      if (doable(se).some((a) => !done?.has(activityKey(p, u, se, a)))) return { u, se };
    }
  }
  return null;
}

// Courses home: the Junior and Senior Cadet Programs, the cadet's own first.
export default function CoursesHome() {
  const { me, done, err, count } = useCourseProgress();
  const [picked, setPicked] = useState(null);
  const [saving, setSaving] = useState(false);
  const mine = picked || me?.division;

  const setGrade = async (g) => {
    setSaving(true);
    const res = await fetch('/api/classroom/me', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grade: Number(g) }) }).catch(() => null);
    setSaving(false);
    if (res?.ok) setPicked(Number(g) >= 9 ? 'senior' : 'junior');
  };
  const programs = [...PROGRAMS].sort((a, b) => (b.division === mine) - (a.division === mine));

  return (
    <Scene image="/classroom/rooms/junior-classrooms.jpg" dim>
      <div className={`${r.wrap} ${r.top}`}>
        <p className={r.eyebrow}>Arkcov Academy</p>
        <h1 className={r.title}>Your <em>Courses</em></h1>
        <p className={r.lede}>School science, taught through patients. Every unit opens with a real case, teaches the science you need to solve it, and ends with you solving it in the Simulation Center and presenting it to the faculty.</p>
      </div>

      <div className={r.wrap} style={{ paddingBottom: 96 }}>
        {err && <p className={r.error}>{err}</p>}
        {me && !me.division && !picked && !me.isStaff && (
          <div className={r.notice} style={{ marginBottom: 18, alignItems: 'center', flexWrap: 'wrap' }}>
            <Icon name="cap" size={18} />
            <span style={{ flex: 1, minWidth: 220 }}>What grade are you in? We’ll open your program first.</span>
            <select aria-label="Your grade" defaultValue="" onChange={(e) => setGrade(e.target.value)} disabled={saving}
              style={{ font: 'inherit', padding: '8px 12px', borderRadius: 10, background: '#0E1A3A', color: '#F6EEDF', border: '1px solid rgba(230,194,122,.4)' }}>
              <option value="" disabled>Choose a grade</option>
              {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Grade {g}</option>)}
            </select>
          </div>
        )}

        <div className={r.notice} style={{ marginBottom: 18, alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <Icon name="journal" size={18} />
          <span style={{ flex: 1, minWidth: 220 }}>Printable ROUNDS Journal pages: one page per session to use with your bullet journal.</span>
          <a className={`${r.btnGhost} ${r.small}`} href="/guides/arkcov-junior-lesson-plans.pdf" download>Junior pages (PDF)</a>
          <a className={`${r.btnGhost} ${r.small}`} href="/guides/arkcov-senior-lesson-plans.pdf" download>Senior pages (PDF)</a>
          {me?.isStaff && <a className={`${r.btn} ${r.small}`} href="/guides/arkcov-teachers-guide.pdf" download>Teacher’s Guide (PDF)</a>}
        </div>

        <div className={s.programs}>
          {programs.map((p) => {
            const total = programTotal(p);
            const n = count(`${p.slug}/`);
            const next = done ? nextSession(p, done) : null;
            const isMine = p.division === mine;
            return (
              <Link key={p.slug} href={`/courses/${p.slug}`} className={`${s.panel} ${s.program} ${isMine ? s.mine : ''}`}>
                <div className={s.programArt}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" />
                  <div className={s.badges}>
                    <span className={`${r.tag} ${isMine ? s.chipMine : ''}`}>{isMine ? 'Your program' : p.grades}</span>
                    {isMine && <span className={r.tag}>{p.grades}</span>}
                  </div>
                </div>
                <div className={s.programBody}>
                  <h2>{p.name}</h2>
                  <p>{p.blurb}</p>
                  <div className={s.meta}>
                    <span><Icon name="book" size={14} /> {p.units.length} units</span>
                    <span><Icon name="calendar" size={14} /> 3 weeks each</span>
                    <span><Icon name="award" size={14} /> {p.certificate}</span>
                  </div>
                  {total > 0 && (
                    <div style={{ display: 'grid', gap: 6 }}>
                      <div className={s.bar}><i style={{ width: `${Math.round((100 * n) / total)}%` }} /></div>
                      <div className={s.barLabel}><span>{n} of {total} activities done</span><span>{Math.round((100 * n) / total)}%</span></div>
                    </div>
                  )}
                  <span className={r.btn} style={{ justifySelf: 'start', marginTop: 4 }}>
                    {next ? `Continue: Unit ${next.u.n}, Session ${next.se.n}` : 'Open the program'} <Icon name="arrow" size={17} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <section className={`${s.panel} ${s.box}`} style={{ marginTop: 22 }}>
          <span className={s.label}>How every unit works</span>
          <div className={s.sessions}>
            {RHYTHM.map((w) => (
              <div key={w.week}>
                <b style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Week {w.week}: {w.title}</b>
                <ul style={{ marginTop: 8 }}>{w.parts.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Scene>
  );
}
