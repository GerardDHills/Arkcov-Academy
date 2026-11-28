'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ACTORS } from '@/lib/sim/cast';
import s from './sim.module.css';

const STEPS = [
  ['Knock and introduce yourself', 'Say who you are and why you’re there. Your patient doesn’t know what case you’ll get either — you’ll find out together.'],
  ['Take the history', 'Ask open questions, then follow up. The actors only share what you ask about.'],
  ['Prepare them for the exam', 'Explain what you’re about to do and ask permission. Then tap Examine to see the findings.'],
  ['Order tests that make sense', 'Tap Order labs when you know what you’re looking for.'],
  ['Explain your thinking', 'Tell the patient and family what might be going on, from most to least likely, and what happens next.'],
];

const parseTags = (text) => {
  const out = [];
  const re = /<(Jalen|Camila|Dana|Michael)>([\s\S]*?)<\/\1>/g;
  let m;
  while ((m = re.exec(text))) out.push({ who: m[1].toLowerCase(), text: m[2].trim() });
  if (!out.length && text.trim()) out.push({ who: null, text: text.replace(/<\/?\w+>/g, '').trim() });
  return out;
};

function Lobby({ status, onStart, starting, error }) {
  const [record, setRecord] = useState(false);
  const [past, setPast] = useState([]);
  useEffect(() => { fetch('/api/sim/sessions').then((r) => r.json()).then((d) => setPast(d.sessions || [])).catch(() => {}); }, []);
  const notReady = status && !status.ready.voice;
  return (
    <>
      <section className={s.hero}>
        <img src="/sim/sim-center.jpg" alt="" className={s.heroImg} />
        <div className={s.heroShade} />
        <div className={s.heroText}>
          <p className={s.eyebrow}>Arkcov Teaching Hospital</p>
          <h1 className={s.title}>Simulation Center</h1>
          <p className={s.lede}>Talk with simulated patients and their families out loud, like a real visit. You won’t know the case until you walk in. Ask, examine, test, then explain what you think and what comes next.</p>
        </div>
      </section>

      <div className={s.wrap}>
        <section className={s.section}>
          <h2 className={s.h2}><small>The actors</small>Your standardized patients</h2>
          <p className={s.note}>Real simulation centers hire actors to play patients. Ours are AI actors: each session, one or two of them take on the patient and family roles for your case.</p>
          <div className={s.actors}>
            {Object.values(ACTORS).map((a) => (
              <figure key={a.key} className={s.actor}>
                <img src={a.photo} alt={a.name} />
                <figcaption><b>{a.name}</b><span>{a.bio}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={s.section}>
          <h2 className={s.h2}><small>How it works</small>Five moves of a great encounter</h2>
          <ol className={s.steps}>
            {STEPS.map(([b, t], i) => <li key={b}><span>{i + 1}</span><div><b>{b}</b><p>{t}</p></div></li>)}
          </ol>
          <p className={s.note}>When you end the session, you get a score for history, communication, testing, differential and plan, plus the case reveal.</p>
        </section>

        <section className={`${s.section} ${s.startCard}`}>
          <h2 className={s.h2}><small>Ready?</small>Start a simulation</h2>
          <p className={s.note}>You’ll need a microphone and a quiet room. Use headphones if you can.</p>
          <label className={`${s.check} ${status && !status.canRecord ? s.disabled : ''}`}>
            <input type="checkbox" checked={record} disabled={status && !status.canRecord} onChange={(e) => setRecord(e.target.checked)} />
            <span><b>Record this session for mentor review</b>
              <small>Your audio and transcript are kept so approved Arkcov faculty can review them and give you one-on-one written feedback later. Your guardian is notified. If you don’t record, the audio is deleted after scoring.{status && !status.canRecord ? ' Ask your guardian to add their email to your profile to turn this on.' : ''}</small></span>
          </label>
          {notReady && <p className={s.warn}>The Simulation Center isn’t connected to its voice service yet. Check back soon.</p>}
          {status && status.ready.voice && !status.pool && <p className={s.warn}>No cases have been approved for simulation yet.</p>}
          {error && <p className={s.warn}>{error}</p>}
          <button type="button" className={s.primary} disabled={!status || notReady || !status.pool || starting} onClick={() => onStart(record)}>
            {starting ? 'Preparing the room…' : 'Enter the simulation room'}
          </button>
          {status?.isStaff && <p className={s.note}><Link href="/sim/review">Faculty: review recorded sessions →</Link></p>}
        </section>

        {past.length > 0 && (
          <section className={s.section}>
            <h2 className={s.h2}><small>Your record</small>Past sessions</h2>
            <div className={s.past}>
              {past.map((p) => (
                <Link key={p.id} href={`/sim/results/${p.id}`} className={s.pastRow}>
                  <span><b>{p.case_title}</b><small>{new Date(p.started_at).toLocaleDateString()} · {p.patient}{p.record ? ' · recorded' : ''}{p.reviewed_at ? ' · mentor feedback' : ''}</small></span>
                  <strong>{p.score ?? '—'}</strong>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

function Live({ sim, onDone }) {
  const conv = useRef(null);
  const convId = useRef(null);
  const feed = useRef(null);
  const [phase, setPhase] = useState('door'); // door | connecting | live | ending
  const [lines, setLines] = useState([]);
  const [mode, setMode] = useState('listening');
  const [speaker, setSpeaker] = useState(null);
  const [exam, setExam] = useState(null);
  const [labs, setLabs] = useState(null);
  const [panel, setPanel] = useState(null);
  const [error, setError] = useState('');
  const [secs, setSecs] = useState(0);
  const [muted, setMuted] = useState(false);

  useEffect(() => { if (feed.current) feed.current.scrollTop = feed.current.scrollHeight; }, [lines]);
  useEffect(() => {
    if (phase !== 'live') return undefined;
    const t = setInterval(() => setSecs((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => () => { conv.current?.endSession().catch(() => {}); }, []);
  useEffect(() => { if (secs >= 25 * 60) end(); }, [secs]); // eslint-disable-line react-hooks/exhaustive-deps

  const post = (action, body) => fetch(`/api/sim/session/${sim.token}/${action}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }).then(async (r) => {
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'Something went wrong.');
    return d;
  });

  const begin = async () => {
    setPhase('connecting');
    setError('');
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      const { signedUrl } = await post('connect');
      const { Conversation } = await import('@elevenlabs/client');
      conv.current = await Conversation.startSession({
        signedUrl,
        dynamicVariables: { sim_token: sim.token },
        onConnect: () => setPhase('live'),
        onDisconnect: () => {},
        onError: (m) => setError(typeof m === 'string' ? m : 'Connection problem.'),
        onModeChange: ({ mode: m }) => setMode(m),
        onMessage: ({ message, role, source }) => {
          const r = role || (source === 'ai' ? 'agent' : 'user');
          if (r === 'user') setLines((l) => [...l, { who: 'you', text: message }]);
          else {
            const parts = parseTags(message);
            if (parts.length) setSpeaker(parts[parts.length - 1].who);
            setLines((l) => [...l, ...parts]);
          }
        },
      });
      convId.current = conv.current.getId?.();
    } catch (e) {
      setPhase('door');
      setError(e.name === 'NotAllowedError' ? 'Please allow microphone access to talk with your patient.' : e.message);
    }
  };

  const doExam = async () => {
    setPanel('exam');
    if (!exam) {
      try {
        setExam(await post('exam'));
        conv.current?.sendContextualUpdate('[Stage note: the cadet is now performing the physical examination. React naturally to tender or uncomfortable areas from your script.]');
      } catch (e) { setError(e.message); }
    }
  };
  const doLabs = async () => {
    setPanel('labs');
    if (!labs) {
      try {
        const d = await post('labs');
        setLabs(d.labs || { none: true });
        conv.current?.sendContextualUpdate('[Stage note: the cadet has ordered tests and the results are back on their screen.]');
      } catch (e) { setError(e.message); }
    }
  };
  const end = async () => {
    if (phase === 'ending') return;
    setPhase('ending');
    const id = convId.current || conv.current?.getId?.();
    try { await conv.current?.endSession(); } catch {}
    try {
      const d = await post('finish', { conversationId: id });
      onDone(d.id);
    } catch (e) {
      setError(e.message);
      onDone(sim.id);
    }
  };

  const toggleMute = () => { const m = !muted; setMuted(m); conv.current?.setMicMuted?.(m); };
  const clock = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  const name = (who) => (who === 'you' ? 'You' : ACTORS[who]?.label ? sim.cast.find((c) => c.key === who)?.role || ACTORS[who].label : 'Actor');

  return (
    <div className={s.live}>
      <div className={s.liveTop}>
        <div className={s.door}>
          <small>Door note</small>
          <b>{sim.door.name}, {sim.door.age}</b>
          <span>{sim.door.concern}{sim.door.who}</span>
        </div>
        {phase === 'live' && <div className={s.clock}><i className={s.rec} />{sim.record ? 'Recording · ' : ''}{clock}</div>}
      </div>

      <div className={s.stage}>
        {sim.cast.map((a) => (
          <figure key={a.key} className={`${s.cast} ${phase === 'live' && mode === 'speaking' && speaker === a.key ? s.speaking : ''}`}>
            <img src={a.photo} alt={a.name} />
            <figcaption><b>{a.role}</b><small>played by {a.name}</small></figcaption>
          </figure>
        ))}
      </div>

      {phase === 'door' && (
        <div className={s.doorCard}>
          <p>When you’re ready, knock, walk in and introduce yourself out loud. The actors will wait for you to speak first.</p>
          {error && <p className={s.warn}>{error}</p>}
          <button type="button" className={s.primary} onClick={begin}>Knock and enter</button>
        </div>
      )}
      {phase === 'connecting' && <div className={s.doorCard}><p>Opening the door…</p></div>}

      {(phase === 'live' || phase === 'ending') && (
        <>
          <div className={s.feed} ref={feed} aria-live="polite">
            {lines.length === 0 && <p className={s.hint}>Introduce yourself: “Hi, I’m {'{'}your name{'}'}, a cadet at Arkcov Academy…”</p>}
            {lines.map((l, i) => (
              <p key={i} className={l.who === 'you' ? s.you : s.them}><b>{name(l.who)}</b>{l.text}</p>
            ))}
          </div>

          {panel && (
            <div className={s.panel}>
              <button type="button" className={s.close} onClick={() => setPanel(null)} aria-label="Close">×</button>
              {panel === 'exam' && (exam ? (
                <>
                  <h3>Physical exam</h3>
                  {exam.text && <p className={s.note}>{exam.text}</p>}
                  <table className={s.table}><tbody>{exam.findings.map((f) => (
                    <tr key={f.label} className={f.flag !== 'normal' ? s.flag : ''}><th>{f.label}</th><td>{f.value}</td></tr>
                  ))}</tbody></table>
                </>
              ) : <p>Examining…</p>)}
              {panel === 'labs' && (labs ? (labs.none || !labs.results ? <p>No laboratory tests are part of this case. Use your history and exam.</p> : (
                <>
                  <h3>Lab results</h3>
                  {labs.intro && <p className={s.note}>{labs.intro}</p>}
                  <table className={s.table}><thead><tr><th>Test</th><th>Result</th><th>Reference</th></tr></thead><tbody>{labs.results.map((r) => (
                    <tr key={r.test} className={r.flag !== 'normal' ? s.flag : ''}><th>{r.test}</th><td>{r.value} {r.unit}</td><td>{r.ref}</td></tr>
                  ))}</tbody></table>
                </>
              )) : <p>Running tests…</p>)}
            </div>
          )}

          {error && <p className={s.warn}>{error}</p>}
          <div className={s.controls}>
            <button type="button" className={s.ctl} onClick={toggleMute} aria-pressed={muted}>{muted ? 'Unmute mic' : 'Mute mic'}</button>
            <button type="button" className={s.ctl} onClick={doExam} disabled={phase !== 'live'}>Examine</button>
            <button type="button" className={s.ctl} onClick={doLabs} disabled={phase !== 'live'}>Order labs</button>
            <button type="button" className={s.endBtn} onClick={end} disabled={phase === 'ending'}>{phase === 'ending' ? 'Scoring your session…' : 'End session'}</button>
          </div>
          <p className={s.status}>{phase === 'live' ? (mode === 'speaking' ? `${name(speaker) || 'Actor'} is speaking…` : 'Listening — go ahead and talk.') : 'Wrapping up…'}</p>
        </>
      )}
    </div>
  );
}

export default function SimCenter() {
  const router = useRouter();
  const [status, setStatus] = useState(null);
  const [sim, setSim] = useState(null);
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { fetch('/api/sim/start').then((r) => r.json()).then(setStatus).catch(() => {}); }, []);

  const start = async (record) => {
    setStarting(true);
    setError('');
    try {
      const r = await fetch('/api/sim/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ record }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Could not start.');
      setSim({ ...d, record });
      window.scrollTo(0, 0);
    } catch (e) {
      setError(e.message);
    }
    setStarting(false);
  };

  return (
    <div className={s.page}>
      {sim ? <div className={s.wrap}><Live sim={sim} onDone={(id) => router.push(`/sim/results/${id}`)} /></div> : <Lobby status={status} onStart={start} starting={starting} error={error} />}
    </div>
  );
}
