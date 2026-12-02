'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import HouseCrest from '@/components/houses/HouseCrest';
import r from '@/components/classroom/room.module.css';
import s from './cup.module.css';

export default function HouseCup() {
  const [d, setD] = useState(null);
  useEffect(() => { fetch('/api/house-cup').then((x) => x.json()).then(setD).catch(() => {}); }, []);
  const max = Math.max(1, ...(d?.table || []).map((h) => h.total));

  return (
    <Scene image="/classroom/rooms/main-auditorium.jpg" dim>
      <div className={r.wrap} style={{ padding: '100px 0 90px' }}>
        <p className={r.eyebrow}>Arkcov Academy · {d ? `Season since ${new Date(`${d.since}T12:00:00`).toLocaleDateString([], { month: 'long', year: 'numeric' })}` : 'House Cup'}</p>
        <h1 className={r.title}>The House Cup</h1>
        <p className={r.lede}>Seven houses, one for each social superpower. Every question answered, mission completed, game played and workout logged adds to your house’s total.</p>

        {d?.mine && (
          <section className={`${r.glass} ${s.mine}`}>
            {d.mine.house ? (
              <>
                <HouseCrest house={d.mine.house} size={72} />
                <div>
                  <p className={r.eyebrow}>Your house</p>
                  <h2>{d.mine.house.name}</h2>
                  <p>You’ve earned <b>{d.mine.total}</b> points this season ({d.mine.wellness} for health and wellness).</p>
                </div>
              </>
            ) : (
              <div>
                <h2>You haven’t joined a house yet</h2>
                <p>Take the Superpower Assessment. Your top superpower decides your house.</p>
                <Link href="/superpower" className={r.btn}>Find my house</Link>
              </div>
            )}
          </section>
        )}

        <section className={`${r.glass} ${s.table}`} aria-label="Standings">
          {(d?.table || []).map((h, i) => (
            <div key={h.key} className={s.row}>
              <span className={s.rank}>{i + 1}</span>
              <HouseCrest house={h} size={40} />
              <div className={s.name}><b>{h.name}</b><small>{h.superpower} · {h.members} cadet{h.members === 1 ? '' : 's'}</small></div>
              <div className={s.bar} aria-hidden="true">
                <i style={{ width: `${(h.academic / max) * 100}%`, background: h.color }} />
                <i style={{ width: `${(h.wellness / max) * 100}%`, background: h.color, opacity: 0.55 }} />
              </div>
              <span className={s.pts}>{h.total}</span>
            </div>
          ))}
          <p className={s.key}><i className={s.solid} /> Academics and missions <i className={s.light} /> Health and wellness</p>
        </section>

        {d && (
          <div className={s.grid}>
            <section className={r.glass} style={{ padding: 20 }}>
              <div className={r.panelHead}><h2>How to earn points</h2><Icon name="award" size={18} /></div>
              <ul className={s.list}>
                <li><b>+{d.points.questionAnswered}</b> Answer Nazareth’s Question of the Day (<b>+{d.points.questionCorrect}</b> more if correct)</li>
                <li><b>+{d.points.mission}</b> Complete the daily mission</li>
                <li><b>+{d.points.streakWeek}</b> Every 7-day streak</li>
                <li><b>+{d.points.sportGame}</b> A school game, approved by your parent or guardian</li>
                <li><b>+{d.points.workout}</b> A workout of 20+ minutes, approved by your parent or guardian</li>
                <li><b>+{d.points.fitbitActiveDay}</b> A Fitbit day with 60+ active minutes</li>
              </ul>
              <p className={r.muted}>Health and wellness points top out at {d.wellnessCap} a week, so every cadet can keep up.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                <Link href="/dashboard" className={r.btn}>Today’s question</Link>
                <Link href="/wellness" className={r.btnGhost}>Log a game or workout</Link>
              </div>
            </section>
            {d.mine?.recent?.length > 0 && (
              <section className={r.glass} style={{ padding: 20 }}>
                <div className={r.panelHead}><h2>Your recent points</h2><Icon name="chart" size={18} /></div>
                <ul className={s.list}>
                  {d.mine.recent.map((p, i) => <li key={i}><b>+{p.points}</b> {p.reason}</li>)}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
    </Scene>
  );
}
