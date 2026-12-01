'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import Icon from '@/components/Icon';
import {
  GUIDES, DEFAULT_GUIDE, MAP, PLACES, ROUTE, placeName, placeKind, doorsFor, roomKey, lineFor, voiceUrl,
} from '@/lib/walkthrough';
import s from './walkthrough.module.css';

const WALK_MS = 2400;
const ZOOM = 1.9;
const MUTE = 'arkcov-walk-mute';
const isHouse = (slug) => slug?.endsWith('-house');
const ALL_PLACES = [...ROUTE, 'junior-boys-house', 'junior-girls-house', 'senior-mens-house', 'senior-womens-house'];

// Which script line goes with what the cadet is looking at.
function keyFor(phase, place, room) {
  if (phase === 'intro') return 'intro';
  if (phase === 'outro') return 'outro';
  if (phase === 'outside') return isHouse(place) ? 'arrive.house' : `arrive.${place}`;
  if (phase === 'inside') return isHouse(place) ? 'inside.house' : `inside.${place}`;
  if (phase === 'room' && room) return roomKey(room.slug);
  return null;
}

export default function Walkthrough() {
  const { user } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const guide = GUIDES[params.get('guide')] || GUIDES[DEFAULT_GUIDE];
  const pickGuide = (id) => router.replace(`/walkthrough?guide=${id}`, { scroll: false });

  const stage = useRef(null);
  const audio = useRef(null);
  const timer = useRef(null);
  const [view, setView] = useState({ w: 1200, h: 800 });
  const [phase, setPhase] = useState('splash'); // splash | intro | walk | outside | inside | room | outro
  const [place, setPlace] = useState(null);
  const [stop, setStop] = useState(-1); // index in ROUTE while on the guided walk; -1 when exploring
  const [room, setRoom] = useState(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    try { setMuted(localStorage.getItem(MUTE) === '1'); } catch {}
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = stage.current;
    const ro = new ResizeObserver(([e]) => setView({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => { ro.disconnect(); clearTimeout(timer.current); };
  }, []);

  // ---- Camera over the aerial map -------------------------------------------
  const narrow = view.w < 760;
  const base = Math.max(view.w / MAP.w, view.h / MAP.h);
  const near = place && phase !== 'intro' && phase !== 'outro' && phase !== 'splash';
  const zoom = near ? ZOOM : 1;
  const focus = near ? PLACES[place] : { x: 50, y: 50 };
  const camera = useMemo(() => {
    const W = MAP.w * base * zoom; const H = MAP.h * base * zoom;
    const cx = narrow ? 0.5 : 0.62; const cy = narrow ? 0.32 : 0.45;
    let tx = view.w * cx - (focus.x / 100) * W;
    let ty = view.h * cy - (focus.y / 100) * H;
    tx = Math.min(0, Math.max(view.w - W, tx));
    ty = Math.min(0, Math.max(view.h - H, ty));
    return { W, H, tx, ty };
  }, [base, zoom, focus.x, focus.y, view.w, view.h, narrow]);

  // ---- Narration ------------------------------------------------------------
  const key = keyFor(phase, place, room);
  const caption = key ? lineFor(guide.id, key) : '';
  useEffect(() => {
    const a = audio.current;
    if (!a) return undefined;
    a.pause(); setSpeaking(false);
    if (!key || muted || phase === 'splash') return undefined;
    const t = setTimeout(() => {
      a.src = voiceUrl(guide.id, key);
      a.play().catch(() => setSpeaking(false));
    }, phase === 'room' ? 700 : 300);
    return () => clearTimeout(t);
  }, [key, muted, guide.id, phase]);

  const toggleSound = () => {
    const m = !muted; setMuted(m);
    try { localStorage.setItem(MUTE, m ? '1' : '0'); } catch {}
  };

  // ---- Moving around ----------------------------------------------------------
  const walkTo = useCallback((slug, routeIndex = -1) => {
    clearTimeout(timer.current);
    setMapOpen(false); setRoom(null); setStop(routeIndex);
    setPlace(slug); setPhase('walk');
    timer.current = setTimeout(() => setPhase('outside'), reduced ? 250 : WALK_MS);
  }, [reduced]);

  const begin = () => {
    // A tap here unlocks audio on phones for the rest of the walk.
    const a = audio.current;
    if (a && !muted) { a.src = voiceUrl(guide.id, 'intro'); a.play().catch(() => {}); }
    setPhase('intro');
  };
  const nextStop = () => {
    const i = stop + 1;
    if (stop >= 0 && i < ROUTE.length) walkTo(ROUTE[i], i);
    else { setRoom(null); setStop(-1); setPhase('outro'); }
  };
  const prevStop = () => { if (stop > 0) walkTo(ROUTE[stop - 1], stop - 1); };
  const openDoor = (door) => {
    if (door.house) { setPlace(door.slug); setPhase('outside'); return; }
    setRoom(door); setPhase('room');
  };
  const back = useCallback(() => {
    if (phase === 'room') { setRoom(null); setPhase('inside'); }
    else if (phase === 'inside') setPhase('outside');
    else if (mapOpen) setMapOpen(false);
  }, [phase, mapOpen]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') back();
      if (e.key === 'ArrowRight' && stop >= 0 && (phase === 'outside' || phase === 'inside')) nextStop();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  // Arrival slideshow (team photos, sleeping quarters): advance every few seconds.
  const slideCount = place ? (PLACES[place]?.photos?.length || 0) : 0;
  useEffect(() => {
    setSlide(0);
    if (phase !== 'outside' || slideCount < 2 || reduced) return undefined;
    const id = setInterval(() => setSlide((n) => n + 1), 4200);
    return () => clearInterval(id);
  }, [place, phase, slideCount, reduced]);

  const doors = place ? doorsFor(place) : [];
  const guided = stop >= 0;
  const routeDone = guided ? stop : ROUTE.length - 1;
  const enterHref = (href) => (user ? href : `/login?redirect=${encodeURIComponent(href)}`);
  const photos = place ? (PLACES[place]?.photos || (PLACES[place]?.photo ? [PLACES[place].photo] : [])) : [];
  const photo = photos.length ? photos[slide % photos.length] : null;
  const title = phase === 'room' && room ? room.room
    : phase === 'intro' || phase === 'splash' ? 'Campus Walkthrough'
    : phase === 'outro' ? 'You’ve seen it all'
    : place ? placeName(place) : '';

  const pts = ROUTE.map((r) => `${PLACES[r].x},${PLACES[r].y}`);

  return (
    <div ref={stage} className={`${s.stage} ${reduced ? s.still : ''}`} data-phase={phase}>
      <audio ref={audio} preload="auto" onPlay={() => setSpeaking(true)} onPause={() => setSpeaking(false)} onEnded={() => setSpeaking(false)} onError={() => setSpeaking(false)} />

      {/* The aerial campus, moved like a camera */}
      <div className={s.world} style={{ width: camera.W / zoom, height: camera.H / zoom, transform: `translate3d(${camera.tx}px, ${camera.ty}px, 0) scale(${zoom})` }} aria-hidden={phase === 'inside' || phase === 'room'}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MAP.src} alt="Aerial map of the Arkcov Academy campus at BodyWorld" className={s.mapImg} draggable="false" />
        <svg className={s.path} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={pts.join(' ')} className={s.pathAll} vectorEffect="non-scaling-stroke" />
          {routeDone > 0 && <polyline points={pts.slice(0, routeDone + 1).join(' ')} className={s.pathDone} vectorEffect="non-scaling-stroke" />}
        </svg>
        {ALL_PLACES.map((slug) => (
          <button key={slug} type="button" className={`${s.pin} ${slug === place ? s.pinOn : ''}`}
            style={{ left: `${PLACES[slug].x}%`, top: `${PLACES[slug].y}%`, '--z': zoom }}
            onClick={() => walkTo(slug, ROUTE.indexOf(slug) === stop + 1 && guided ? stop + 1 : -1)}
            disabled={phase === 'walk' || phase === 'splash'}
            aria-label={`Walk to ${placeName(slug)}`}>
            <span className={s.pinLabel}>{placeName(slug)}</span>
          </button>
        ))}
        {place && (
          <span className={s.walker} style={{ left: `${PLACES[place].x}%`, top: `${PLACES[place].y}%`, '--z': zoom }} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={guide.face} alt="" />
          </span>
        )}
      </div>

      {/* Arrival: a concept rendering of the building, if there is one */}
      {photo && (
        <div className={`${s.photo} ${phase === 'outside' ? s.photoOn : ''}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={photo} src={photo} alt="" />
        </div>
      )}
      <div className={s.vignette} aria-hidden="true" />

      {/* Top bar */}
      <header className={s.bar}>
        <Link href={user ? '/dashboard' : '/campus'} className={s.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mark.svg" alt="" width="30" height="30" />
          <span>Arkcov Academy <small>Campus Walkthrough</small></span>
        </Link>
        <div className={s.barRight}>
          {guided && <span className={s.count}>Stop {stop + 1} of {ROUTE.length}</span>}
          {phase !== 'splash' && (
            <button type="button" className={s.barBtn} onClick={() => setMapOpen((o) => !o)} aria-label="Buildings" aria-expanded={mapOpen} aria-controls="walk-places">
              <Icon name="map" size={18} /> <span>Buildings</span>
            </button>
          )}
          <button type="button" className={s.barBtn} onClick={toggleSound} aria-label={muted ? 'Turn narration on' : 'Turn narration off'}>
            <Icon name={muted ? 'mute' : 'sound'} size={18} />
          </button>
          <Link href={user ? '/dashboard' : '/campus'} className={s.barBtn} aria-label="Leave the walkthrough"><Icon name="close" size={18} /></Link>
        </div>
      </header>

      {mapOpen && (
        <nav id="walk-places" className={s.places} aria-label="Buildings on campus">
          <p className={s.eyebrow}>Walk to</p>
          <ul>
            {ALL_PLACES.map((slug) => (
              <li key={slug}>
                <button type="button" onClick={() => walkTo(slug)} aria-current={slug === place ? 'location' : undefined}>
                  <b>{placeName(slug)}</b><small>{placeKind(slug)}</small>
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className={s.ghost} onClick={() => walkTo(ROUTE[0], 0)}>Start the guided walk over</button>
        </nav>
      )}

      {/* Inside a building: the doors */}
      {phase === 'inside' && (
        <section className={s.inside} aria-labelledby="walk-inside-title">
          <div className={s.insideBg} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {doors[0]?.art && <img src={doors[0].art} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />}
          </div>
          <div className={s.insideIn}>
            <p className={s.eyebrow}>{placeKind(place)}</p>
            <h1 id="walk-inside-title" className={s.h1}>{placeName(place)}</h1>
            <ul className={s.doors}>
              {doors.map((d, k) => (
                <li key={d.slug} style={{ '--i': k }}>
                  <button type="button" className={s.door} onClick={() => openDoor(d)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {d.art && <img src={d.art} alt="" loading="lazy" onError={(e) => e.currentTarget.setAttribute('data-broken', '')} />}
                    <span className={s.doorIn}>
                      <small>{d.kind}</small>
                      <b>{d.room}</b>
                      <span>{d.text}</span>
                      <em>{d.house ? 'Visit the house' : 'Open the door'} <Icon name="arrow" size={15} /></em>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Inside a room */}
      {phase === 'room' && room && (
        <section className={s.room} aria-labelledby="walk-room-title">
          <div className={s.roomBg} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={room.art} alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </div>
          <div className={s.roomCard}>
            <p className={s.eyebrow}>{placeName(place)} · {room.kind}</p>
            <h1 id="walk-room-title" className={s.h1}>{room.room}</h1>
            <p>{room.text}</p>
            <div className={s.row}>
              <Link href={enterHref(room.href)} className={s.primary}>
                <Icon name="door" size={18} /> {user ? 'Enter the classroom' : 'Log in to enter'}
              </Link>
              <button type="button" className={s.ghost} onClick={back}><Icon name="back" size={16} /> Back to the hallway</button>
            </div>
            {!user && <p className={s.note}>New here? <Link href="/signup">Create a free Recruit account</Link> to step inside.</p>}
          </div>
        </section>
      )}

      {/* The guide */}
      {phase === 'splash' ? (
        <section className={s.splash} aria-labelledby="walk-hi">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={guide.portrait} alt={`${guide.name}, ${guide.role}`} className={s.splashImg} />
          <div className={s.splashBody}>
            <div className={s.pick} role="radiogroup" aria-label="Choose your guide">
              {Object.values(GUIDES).map((g) => (
                <button key={g.id} type="button" role="radio" aria-checked={g.id === guide.id}
                  className={`${s.pickBtn} ${g.id === guide.id ? s.pickOn : ''}`} onClick={() => pickGuide(g.id)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.face} alt="" />
                  <span><b>{g.name}</b><small>{g.role}</small></span>
                </button>
              ))}
            </div>
            <p className={s.eyebrow}>{guide.role}</p>
            <h1 id="walk-hi" className={s.h1}>Walk the campus with {guide.name}</h1>
            {guide.bio && <p>{guide.bio}</p>}
            <p>A guided walk across Arkcov Academy at BodyWorld. Visit every building and step into its classrooms. Turn your sound on.</p>
            <div className={s.row}>
              <button type="button" className={s.primary} onClick={begin}><Icon name="play" size={18} /> Begin the walk</button>
              <button type="button" className={s.ghost} onClick={() => { setPhase('outro'); setMapOpen(true); }}>Explore on my own</button>
            </div>
          </div>
        </section>
      ) : (
        <aside className={`${s.guide} ${phase === 'inside' || phase === 'room' ? s.guideDock : ''}`} aria-live="polite" aria-label={`${guide.name}, your guide`}>
          <div className={s.head}>
            <span className={`${s.face} ${speaking ? s.talking : ''}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guide.face} alt="" />
            </span>
            <div className={s.who}><b>{guide.name}</b><small>{title}</small></div>
            {!muted && key && (
              <button type="button" className={s.iconBtn} onClick={() => { const a = audio.current; if (!a) return; if (speaking) a.pause(); else { a.src = voiceUrl(guide.id, key); a.play().catch(() => {}); } }}
                aria-label={speaking ? 'Pause narration' : 'Play narration'}>
                <Icon name={speaking ? 'record' : 'play'} size={16} />
              </button>
            )}
          </div>
          <p className={s.text}>{phase === 'walk' ? `Walking to the ${placeName(place)}…` : caption}</p>
          <div className={s.actions}>
            {phase === 'intro' && (
              <>
                <button type="button" className={s.primary} onClick={() => walkTo(ROUTE[0], 0)}>Let’s go <Icon name="arrow" size={17} /></button>
                <button type="button" className={s.ghost} onClick={() => setMapOpen(true)}>Choose a building</button>
              </>
            )}
            {phase === 'outside' && (
              <>
                <button type="button" className={s.primary} onClick={() => setPhase('inside')}><Icon name="door" size={17} /> Step inside</button>
                {guided && <button type="button" className={s.ghost} onClick={nextStop}>{stop === ROUTE.length - 1 ? 'Finish' : 'Next stop'} <Icon name="arrow" size={16} /></button>}
                {guided && stop > 0 && <button type="button" className={s.link} onClick={prevStop}>Previous stop</button>}
                {!guided && isHouse(place) && <button type="button" className={s.ghost} onClick={() => walkTo('residence-quad')}>Back to the quad</button>}
              </>
            )}
            {phase === 'inside' && (
              <>
                <button type="button" className={s.ghost} onClick={back}><Icon name="back" size={16} /> Back outside</button>
                {guided && <button type="button" className={s.primary} onClick={nextStop}>{stop === ROUTE.length - 1 ? 'Finish' : 'Next stop'} <Icon name="arrow" size={16} /></button>}
              </>
            )}
            {phase === 'room' && guided && (
              <button type="button" className={s.link} onClick={nextStop}>{stop === ROUTE.length - 1 ? 'Finish the walk' : 'Skip to the next stop'}</button>
            )}
            {phase === 'outro' && (
              <>
                <button type="button" className={s.primary} onClick={() => setMapOpen(true)}><Icon name="map" size={17} /> Pick a building</button>
                {user
                  ? <Link href="/dashboard" className={s.ghost}>Academy Home</Link>
                  : <Link href="/signup" className={s.ghost}>Join the Academy</Link>}
              </>
            )}
          </div>
          {guided && (
            <ol className={s.dots} aria-hidden="true">
              {ROUTE.map((r, k) => <li key={r} className={k === stop ? s.dotOn : k < stop ? s.dotDone : ''} />)}
            </ol>
          )}
        </aside>
      )}
    </div>
  );
}
