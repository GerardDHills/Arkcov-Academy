'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import HouseCrest from './HouseCrest';
import s from './houses.module.css';

// Shown on the superpower results: join the house of your top superpower.
export default function HouseJoin({ powers, houses }) {
  const [state, setState] = useState({ loading: true });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch('/api/house').then(async (r) => {
      if (r.status === 401) return setState({ signedOut: true });
      const d = await r.json();
      setState({ house: d.house || null });
    }).catch(() => setState({ error: true }));
  }, []);

  async function join(key) {
    setBusy(true);
    const r = await fetch('/api/house', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ superpower: key }) });
    const d = await r.json();
    setBusy(false);
    if (d.house) setState({ house: d.house, justJoined: true });
    else setState((x) => ({ ...x, msg: d.error }));
  }

  if (state.loading || state.error) return null;
  const options = powers.map((k) => houses[k]).filter(Boolean);

  return (
    <section className={s.join} aria-labelledby="house-join">
      {state.house ? (
        <div className={s.joinRow}>
          <HouseCrest house={state.house} size={64} />
          <div>
            <p className={s.eyebrow}>{state.justJoined ? 'Welcome home' : 'Your house'}</p>
            <h2 id="house-join">{state.house.name}</h2>
            <p>Every daily question, mission, game and workout you log earns points for your house in the House Cup.</p>
          </div>
          <Link href="/house-cup" className={s.btn}>See the House Cup</Link>
        </div>
      ) : (
        <>
          <p className={s.eyebrow}>Your house</p>
          <h2 id="house-join">Your superpower decides your house</h2>
          <p>Every cadet joins the house of their top superpower and earns points for it in the House Cup.{options.length > 1 ? ' You have more than one top power, so you choose.' : ''}</p>
          {state.signedOut ? (
            <Link href="/signup" className={s.btn}>Join the Academy to claim your house</Link>
          ) : (
            <div className={s.joinChoices}>
              {options.map((h) => (
                <button key={h.key} type="button" className={s.choice} disabled={busy} onClick={() => join(h.key)}>
                  <HouseCrest house={h} size={44} />
                  <span><b>Join the {h.name}</b><small>{h.superpower} · {h.identity}</small></span>
                </button>
              ))}
            </div>
          )}
          {state.msg && <p className={s.err}>{state.msg}</p>}
        </>
      )}
    </section>
  );
}
