'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import r from '@/components/classroom/room.module.css';

// A parent or guardian approves a logged game or workout. No account needed.
export default function ApproveActivity({ params }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`/api/approve/${params.token}`).then((x) => x.json()).then((v) => (v.error ? setErr(v.error) : setD(v))).catch(() => setErr('Could not load this request.'));
  }, [params.token]);

  async function decide(decision) {
    setBusy(true);
    const res = await fetch(`/api/approve/${params.token}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ decision }) });
    const v = await res.json();
    setBusy(false);
    if (v.error) setErr(v.error); else setDone(v);
  }

  const status = done?.status || d?.status;
  const stats = Object.entries(d?.details?.stats || {});

  return (
    <Scene image="/classroom/rooms/team-rooms.jpg" dim>
      <main id="main" className={r.wrap} style={{ padding: '60px 0 80px', maxWidth: 760 }}>
        <p className={r.eyebrow}>Arkcov Academy · Parent and guardian approval</p>
        {err && <h1 className={r.title} style={{ fontSize: '2.2rem' }}>{err}</h1>}
        {d && (
          <>
            <h1 className={r.title} style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
              {d.cadet} logged {d.source === 'sport' ? `a ${d.kind} game` : `a ${d.kind.toLowerCase()} workout`}
            </h1>
            <p className={r.lede}>
              On {new Date(`${d.day}T12:00:00`).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
              {d.minutes ? `, ${d.minutes} minutes` : ''}{d.house ? `, for the ${d.house}` : ''}.
            </p>
            <section className={r.glass} style={{ padding: 20, margin: '18px 0' }}>
              {d.details?.school && <p><b>Team:</b> {d.details.school}{d.details.level ? ` (${d.details.level})` : ''}</p>}
              {d.details?.opponent && <p><b>Opponent:</b> {d.details.opponent}</p>}
              {stats.length > 0 && <p><b>Stats:</b> {stats.map(([k, v]) => `${k} ${v}`).join(' · ')}</p>}
              {d.details?.note && <p><b>Note:</b> {d.details.note}</p>}
              <p className={r.muted}>Approving adds health and wellness points to your cadet’s house in the Academy’s House Cup. Please approve only activity that really happened.</p>
            </section>
            {status === 'pending' ? (
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className={r.btn} disabled={busy} onClick={() => decide('approve')}><Icon name="check" size={16} /> Approve</button>
                <button type="button" className={r.btnGhost} disabled={busy} onClick={() => decide('decline')}>This isn’t right</button>
              </div>
            ) : (
              <p className={r.notice} role="status"><Icon name="check" size={18} />
                {status === 'approved' ? `Approved. Thank you!${done?.awarded ? ` ${d.cadet}’s house earned ${done.awarded} points.` : ''}` : 'Declined. No points were added.'}
              </p>
            )}
          </>
        )}
      </main>
    </Scene>
  );
}
