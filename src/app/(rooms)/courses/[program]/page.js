'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import useCourseProgress from '@/components/courses/useCourseProgress';
import { programBySlug, unitTotal, unitPrefix } from '@/lib/curriculum';
import r from '@/components/classroom/room.module.css';
import s from '@/components/courses/courses.module.css';

// One program: its units in order.
export default function ProgramPage({ params }) {
  const p = programBySlug(params.program);
  const { count, err } = useCourseProgress();
  if (!p) notFound();

  return (
    <Scene image={p.image} dim>
      <div className={`${r.wrap} ${r.top}`}>
        <nav className={s.crumbs} aria-label="Breadcrumb"><Link href="/courses">Courses</Link> <span>/</span> <span>{p.name}</span></nav>
        <p className={r.eyebrow}>{p.grades}</p>
        <h1 className={r.title}>{p.name.replace(' Program', '')} <em>Program</em></h1>
        <p className={r.lede}>{p.blurb}</p>
        <p className={r.muted} style={{ fontSize: 14, marginTop: 8 }}>Suggested order: {p.order}</p>
      </div>

      <div className={r.wrap} style={{ paddingBottom: 96 }}>
        {err && <p className={r.error}>{err}</p>}
        <div className={s.units}>
          {p.units.map((u) => {
            const total = unitTotal(u);
            const n = count(unitPrefix(p, u));
            const complete = total > 0 && n >= total;
            return (
              <Link key={u.slug} href={`/courses/${p.slug}/${u.slug}`} className={`${s.panel} ${s.unit}`}>
                <span className={s.unitNum}>{u.n}</span>
                <div>
                  <h3>{u.title}</h3>
                  <p>{u.anchor}</p>
                </div>
                <div className={s.unitSide}>
                  <span className={`${s.status} ${complete ? s.done : u.sessions ? s.ready : s.dev}`}>
                    {complete ? `${u.badge} earned` : u.sessions ? 'Ready' : 'In development'}
                  </span>
                  {total > 0 && !complete && <span className={s.barLabel}>{n} of {total} done</span>}
                  <span className={s.meta}><span><Icon name="award" size={13} /> {u.badge}</span></span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </Scene>
  );
}
