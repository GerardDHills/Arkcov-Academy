'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import HouseCrest from '@/components/houses/HouseCrest';
import { SPORTS, WORKOUTS } from '@/lib/sports';
import r from '@/components/classroom/room.module.css';
import s from './wellness.module.css';

const today = () => new Date().toLocaleDateString('en-CA');
const STATUS = { pending: 'Waiting for parent approval', approved: 'Approved', declined: 'Not approved' };
const FITBIT_MSG = {
  connected: 'Fitbit connected. Your last 7 days were synced.',
  error: 'Fitbit didn’t connect. Please try again.',
  off: 'Fitbit isn’t switched on for the Academy yet.',
};

function Wellness() {
  const params = useSearchParams();
  const [d, setD] = useState(null);
  const [tab, setTab] = useState('sport');
  const [msg, setMsg] = useState(FITBIT_MSG[params.get('fitbit')] || '');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [g, setG] = useState({ sport: 'basketball', day: today(), minutes: '', school: '', opponent: '', level: 'Varsity', stats: {} });
  const [w, setW] = useState({ workout: 'Practice', day: today(), minutes: '30', note: '' });
  const [guard, setGuard] = useState({ guardian_name: '', guardian_email: '' });

  const load = () => fetch('/api/wellness').then((x) => x.json()).then((v) => (v.error ? setErr(v.error) : setD(v))).catch(() => {});
  useEffect(() => { load(); }, []);

  async function post(url, body, method = 'POST') {
    setBusy(true); setErr(''); setMsg('');
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
    const v = await res.json().catch(() => ({}));
    setBusy(false);
    if (v.error) { setErr(v.error); return null; }
    await load();
    return v;
  }

  const sport = SPORTS[g.sport];
  const capPct = d ? Math.min(100, (d.weekWellness / d.cap) * 100) : 0;

  return (
    <Scene image="/classroom/rooms/team-rooms.jpg" dim>
      <div className={r.wrap} style={{ padding: '100px 0 90px' }}>
        <p className={r.eyebrow}>Sports Complex · Health and wellness</p>
        <h1 className={r.title}>Sports & Wellness</h1>
        <p className={r.lede}>Healers take care of their own bodies too. Log your school games and workouts, or connect a Fitbit, to earn health and wellness points for your house.</p>

        {d && (
          <section className={`${r.glass} ${s.top}`}>
            {d.house ? <HouseCrest house={d.house} size={56} /> : null}
            <div className={s.meter}>
              <p className={r.eyebrow}>This week</p>
              <b>{d.weekWellness} of {d.cap} wellness points</b>
              <div className={s.track}><i style={{ width: `${capPct}%`, background: d.house?.color || 'var(--gold)' }} /></div>
              {!d.house && <p className={r.muted}>Points count once you join a house. <Link href="/superpower">Find my house</Link></p>}
            </div>
            <Link href="/house-cup" className={r.btnGhost}>House Cup</Link>
          </section>
        )}

        {msg && <p className={r.notice} role="status"><Icon name="check" size={18} /> {msg}</p>}
        {err && <p className={r.error} role="alert">{err}</p>}

        {d && !d.guardian && (
          <section className={`${r.glass} ${s.panel}`}>
            <div className={r.panelHead}><h2>First, add a parent or guardian</h2><Icon name="family" size={18} /></div>
            <p className={r.muted}>Your parent or guardian gets an email to approve each game or workout before it counts. That keeps the House Cup fair for everyone.</p>
            <div className={s.formRow}>
              <label className={r.field}>Their name<input value={guard.guardian_name} onChange={(e) => setGuard({ ...guard, guardian_name: e.target.value })} /></label>
              <label className={r.field}>Their email<input type="email" value={guard.guardian_email} onChange={(e) => setGuard({ ...guard, guardian_email: e.target.value })} /></label>
            </div>
            <button type="button" className={r.btn} disabled={busy} onClick={() => post('/api/classroom/me', guard, 'PATCH')}>Save</button>
          </section>
        )}

        <div className={s.grid}>
          <section className={`${r.glass} ${s.panel}`}>
            <div className={s.tabs} role="tablist">
              <button type="button" role="tab" aria-selected={tab === 'sport'} onClick={() => setTab('sport')}>School game</button>
              <button type="button" role="tab" aria-selected={tab === 'workout'} onClick={() => setTab('workout')}>Workout</button>
            </div>

            {tab === 'sport' ? (
              <div className={s.form}>
                <div className={s.formRow}>
                  <label className={r.field}>Sport
                    <select value={g.sport} onChange={(e) => setG({ ...g, sport: e.target.value, stats: {} })}>
                      {Object.entries(SPORTS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
                    </select>
                  </label>
                  <label className={r.field}>Game date<input type="date" value={g.day} max={today()} onChange={(e) => setG({ ...g, day: e.target.value })} /></label>
                </div>
                <div className={s.formRow}>
                  <label className={r.field}>Your school or team<input value={g.school} onChange={(e) => setG({ ...g, school: e.target.value })} /></label>
                  <label className={r.field}>Opponent<input value={g.opponent} onChange={(e) => setG({ ...g, opponent: e.target.value })} /></label>
                </div>
                <div className={s.formRow}>
                  <label className={r.field}>Level
                    <select value={g.level} onChange={(e) => setG({ ...g, level: e.target.value })}>
                      {['Middle school', 'Freshman', 'JV', 'Varsity', 'Club or travel'].map((x) => <option key={x}>{x}</option>)}
                    </select>
                  </label>
                  <label className={r.field}>Minutes played<input type="number" min="0" value={g.minutes} onChange={(e) => setG({ ...g, minutes: e.target.value })} /></label>
                </div>
                <p className={s.sub}>Your stats</p>
                <div className={s.stats}>
                  {sport.stats.map((k) => (
                    <label key={k} className={r.field}>{k}<input value={g.stats[k] || ''} onChange={(e) => setG({ ...g, stats: { ...g.stats, [k]: e.target.value } })} /></label>
                  ))}
                </div>
                <button type="button" className={r.btn} disabled={busy || !d?.guardian}
                  onClick={async () => { const v = await post('/api/wellness', { type: 'sport', ...g }); if (v) { setMsg(`Game logged. ${v.emailed ? 'We emailed' : 'We’ll email'} your parent or guardian to approve it.`); setG({ ...g, stats: {}, opponent: '', minutes: '' }); } }}>
                  Log this game
                </button>
              </div>
            ) : (
              <div className={s.form}>
                <div className={s.formRow}>
                  <label className={r.field}>Workout
                    <select value={w.workout} onChange={(e) => setW({ ...w, workout: e.target.value })}>{WORKOUTS.map((x) => <option key={x}>{x}</option>)}</select>
                  </label>
                  <label className={r.field}>Date<input type="date" value={w.day} max={today()} onChange={(e) => setW({ ...w, day: e.target.value })} /></label>
                  <label className={r.field}>Minutes<input type="number" min="10" value={w.minutes} onChange={(e) => setW({ ...w, minutes: e.target.value })} /></label>
                </div>
                <label className={r.field}>Note (optional)<input value={w.note} maxLength={140} onChange={(e) => setW({ ...w, note: e.target.value })} /></label>
                <p className={r.muted}>Workouts of 20 minutes or more earn points once approved. Apple Watch users can log workouts here.</p>
                <button type="button" className={r.btn} disabled={busy || !d?.guardian}
                  onClick={async () => { const v = await post('/api/wellness', { type: 'workout', ...w }); if (v) setMsg(`Workout logged. ${v.emailed ? 'We emailed' : 'We’ll email'} your parent or guardian to approve it.`); }}>
                  Log this workout
                </button>
              </div>
            )}
          </section>

          <section className={`${r.glass} ${s.panel}`}>
            <div className={r.panelHead}><h2>Fitbit</h2><Icon name="pulse" size={18} /></div>
            {!d ? null : !d.fitbit.configured ? (
              <p className={r.muted}>Fitbit syncing is coming soon. Until then, log your workouts by hand.</p>
            ) : d.fitbit.linked ? (
              <>
                <p className={r.muted}>Connected{d.fitbit.lastSync ? `, last synced ${new Date(d.fitbit.lastSync).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : ''}. Every day with 60 or more active minutes earns points automatically.</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className={r.btn} disabled={busy} onClick={async () => { const v = await post('/api/fitbit/sync'); if (v) setMsg(v.earned ? `Synced. +${v.earned} wellness points.` : 'Synced. No new points this time.'); }}>Sync now</button>
                  <button type="button" className={r.btnGhost} disabled={busy} onClick={() => post('/api/fitbit/disconnect')}>Disconnect</button>
                </div>
              </>
            ) : (
              <>
                <p className={r.muted}>Connect your Fitbit and every day with 60 or more active minutes earns points automatically. If you’re under 13, a parent sets this up from your family Fitbit account.</p>
                <a href="/api/fitbit/connect" className={r.btn}>Connect Fitbit</a>
              </>
            )}
            <p className={s.apple}><b>Apple Watch?</b> Apple only shares Health data with iPhone apps, so it will connect when the Academy iPhone app arrives. For now, log workouts by hand.</p>
          </section>
        </div>

        {d?.logs?.length > 0 && (
          <section className={`${r.glass} ${s.panel}`} style={{ marginTop: 18 }}>
            <div className={r.panelHead}><h2>Your activity</h2><Icon name="calendar" size={18} /></div>
            <ul className={s.logs}>
              {d.logs.map((l) => (
                <li key={l.id}>
                  <span className={s.when}>{new Date(`${l.day}T12:00:00`).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                  <span className={s.what}>
                    <b>{l.source === 'sport' ? `${SPORTS[l.kind]?.name || l.kind} game${l.details?.opponent ? ` vs ${l.details.opponent}` : ''}` : l.source === 'fitbit' ? `Fitbit: ${l.minutes} active minutes` : `${l.kind}, ${l.minutes} min`}</b>
                    {l.source === 'sport' && Object.keys(l.details?.stats || {}).length > 0 && <small>{Object.entries(l.details.stats).map(([k, v]) => `${k}: ${v}`).join(' · ')}</small>}
                  </span>
                  <span className={`${s.status} ${s[l.status]}`}>{l.source === 'fitbit' ? 'From Fitbit' : STATUS[l.status]}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Scene>
  );
}

export default function WellnessPage() {
  return <Suspense fallback={null}><Wellness /></Suspense>;
}
