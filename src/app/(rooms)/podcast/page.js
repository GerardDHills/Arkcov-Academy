'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import Scene from '@/components/classroom/Scene';
import { SHOW, EPISODES, stripCues, audioFor } from '@/lib/podcast';
import r from '@/components/classroom/room.module.css';
import s from './podcast.module.css';

const HOSTS = { nazareth: { name: 'Nazareth', face: '/guide/nazareth-face.jpg?v=2' }, mercy: { name: 'Mercy', face: '/guide/mercy-face.jpg' } };

export default function Podcast() {
  const [open, setOpen] = useState(EPISODES[0].slug);
  useEffect(() => {
    const ep = new URLSearchParams(window.location.search).get('ep');
    if (ep && EPISODES.some((e) => e.slug === ep)) {
      setOpen(ep);
      setTimeout(() => document.getElementById(`ep-${ep}`)?.scrollIntoView({ block: 'start' }), 80);
    }
  }, []);
  const [playing, setPlaying] = useState(null);
  const audio = useRef({});

  function onPlay(slug) {
    Object.entries(audio.current).forEach(([k, el]) => { if (k !== slug && el && !el.paused) el.pause(); });
    setPlaying(slug); setOpen(slug);
  }

  return (
    <Scene image="/classroom/rooms/channel-theater.jpg" dim>
      <div className={r.wrap} style={{ padding: '100px 0 90px' }}>
        <section className={s.hero}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SHOW.art} alt="Rounds with Nazareth and Mercy podcast cover" className={s.cover} />
          <div>
            <p className={r.eyebrow}>Arkcov Academy Channel · Podcast</p>
            <h1 className={r.title}>{SHOW.title}</h1>
            <p className={r.lede}>{SHOW.tagline}</p>
            <p className={s.count}>{EPISODES.length} episodes · Season 1</p>
          </div>
        </section>

        <ol className={s.list}>
          {EPISODES.map((e) => (
            <li key={e.slug} id={`ep-${e.slug}`} className={`${r.glass} ${s.ep} ${playing === e.slug ? s.now : ''}`}>
              <div className={s.epHead}>
                <span className={s.num}>{e.number}</span>
                <div className={s.epText}>
                  <h2>{e.title}</h2>
                  <p>{e.summary}</p>
                </div>
              </div>
              <audio
                ref={(el) => { audio.current[e.slug] = el; }}
                controls
                preload="none"
                src={audioFor(e)}
                className={s.player}
                onPlay={() => onPlay(e.slug)}
                onPause={() => setPlaying((p) => (p === e.slug ? null : p))}
                aria-label={`Play episode ${e.number}: ${e.title}`}
              />
              <button type="button" className={s.toggle} aria-expanded={open === e.slug} onClick={() => setOpen(open === e.slug ? null : e.slug)}>
                <Icon name="journal" size={15} /> {open === e.slug ? 'Hide transcript' : 'Read the transcript'}
              </button>
              {open === e.slug && (
                <div className={s.transcript}>
                  {e.lines.map(([who, text], i) => (
                    <p key={i} className={s.line}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={HOSTS[who].face} alt="" />
                      <span><b>{HOSTS[who].name}</b> {stripCues(text)}</span>
                    </p>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ol>
        <p className={s.note}>Nazareth and Mercy are Arkcov Academy’s student characters. Their stories are fictional; the science is real. This podcast is for learning and isn’t medical advice.</p>
      </div>
    </Scene>
  );
}
