'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import useCourseProgress from '@/components/courses/useCourseProgress';
import { programBySlug, unitBySlug, RHYTHM, activityKey, doable } from '@/lib/curriculum';
import { CASE_BANK } from '@/lib/units/caseBank';
import r from '@/components/classroom/room.module.css';
import s from '@/components/courses/courses.module.css';

// One unit: the patient, what it covers, and its nine sessions by week.
export default function UnitPage({ params }) {
  const p = programBySlug(params.program);
  const u = unitBySlug(p, params.unit);
  const { done, err } = useCourseProgress();
  if (!p || !u) notFound();

  const bank = CASE_BANK[`${p.slug}/${u.slug}`] || [];
  const weeks = RHYTHM.map((w) => ({ ...w, sessions: (u.sessions || []).filter((se) => se.week === w.week) }));

  return (
    <Scene image={u.image} dim>
      <div className={`${r.wrap} ${r.top}`}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <Link href="/courses">Courses</Link> <span>/</span> <Link href={`/courses/${p.slug}`}>{p.name}</Link> <span>/</span> <span>Unit {u.n}</span>
        </nav>
        <p className={r.eyebrow}>Unit {u.n} · 3 weeks · 9 sessions</p>
        <h1 className={r.title} style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}>{u.title}</h1>
      </div>

      <div className={r.wrap} style={{ paddingBottom: 96 }}>
        {err && <p className={r.error}>{err}</p>}
        <div className={s.hero}>
          <section className={`${s.panel} ${s.anchor}`}>
            <small>Your patient</small>
            <blockquote>{u.anchor}</blockquote>
            <p className={r.muted} style={{ margin: 0, fontSize: 14.5 }}>You’ll learn the science this patient needs, then solve the case yourself in the Simulation Center.</p>
            {u.caseCode && (
              <Link href={`/cases/code/${u.caseCode}`} className={`${r.btnGhost} ${r.small}`} style={{ justifySelf: 'start' }}>
                <Icon name="stethoscope" size={15} /> Open the case
              </Link>
            )}
          </section>
          <aside className={`${s.panel} ${s.facts}`}>
            <div><small className={s.label}>Badge</small><span>{u.badge}</span></div>
            <div><small className={s.label}>Lab and build</small><span>{u.lab}</span></div>
            <div><small className={s.label}>Game</small><span>{u.game}</span></div>
            <div><small className={s.label}>Guest speaker</small><span>“{u.speaker.talk}”: {u.speaker.cover}</span></div>
          </aside>
        </div>

        {!u.sessions && (
          <div className={r.notice} style={{ marginTop: 22 }}>
            <Icon name="clock" size={18} />
            <span>This unit’s sessions are being written. It will follow the same three weeks as every unit: meet the patient, learn and build, then solve and present.</span>
          </div>
        )}

        <div className={s.weeks}>
          {weeks.map((w) => (
            <section key={w.week} className={s.week}>
              <h2><em>Week {w.week}</em>{w.title}</h2>
              <div className={s.sessions}>
                {w.sessions.length > 0 ? w.sessions.map((se) => {
                  const acts = doable(se);
                  const n = acts.filter((a) => done?.has(activityKey(p, u, se, a))).length;
                  const complete = acts.length > 0 && n === acts.length;
                  return (
                    <Link key={se.slug} href={`/courses/${p.slug}/${u.slug}/${se.slug}`} className={`${s.panel} ${s.session}`}>
                      <span className={s.label}>Session {se.n} · {se.mode}</span>
                      <b>{se.title}</b>
                      <div className={s.meta}>
                        <span><Icon name="clock" size={13} /> {se.minutes} min</span>
                        <span><Icon name="book" size={13} /> {se.activities.length} {se.activities.length === 1 ? 'activity' : 'activities'}</span>
                        {complete ? <span className={`${s.status} ${s.done}`}>Done</span> : n > 0 ? <span>{n} of {acts.length} done</span> : null}
                      </div>
                    </Link>
                  );
                }) : w.parts.map((part, i) => (
                  <div key={part} className={`${s.panel} ${s.session} ${s.planned}`}>
                    <span className={s.label}>Session {(w.week - 1) * 3 + i + 1}</span>
                    <b>{part}</b>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {bank.length > 0 && (
          <section className={s.week} style={{ marginTop: 36 }}>
            <h2><em>Case bank</em>More patients for this unit</h2>
            <p className={r.muted} style={{ margin: '0 0 14px', fontSize: 14.5 }}>
              These cases use the same science. Teachers can assign them as extra homework, warm-ups or conference comparisons; cadets can solve them any time.
            </p>
            <div className={s.sessions}>
              {bank.map(([code, title, name, system]) => (
                <Link key={code} href={`/cases/code/${code}`} className={`${s.panel} ${s.session}`}>
                  <span className={s.label}>{code} · {system}</span>
                  <b>{title}</b>
                  <div className={s.meta}><span><Icon name="stethoscope" size={13} /> {name}</span></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </Scene>
  );
}
