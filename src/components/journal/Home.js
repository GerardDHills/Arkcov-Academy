'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useStudy, hrefFor } from '@/components/study/Shell';
import { api } from '@/components/study/api';
import { ACCEPT } from './upload';
import t from '@/components/study/study.module.css';
import s from './journal.module.css';

const ago = (d) => { const n = Math.floor((Date.now() - new Date(d)) / 86400000); return n < 1 ? 'today' : n === 1 ? 'yesterday' : n < 30 ? `${n} days ago` : new Date(d).toLocaleDateString([], { month: 'short', day: 'numeric' }); };

function Class({ c, items, drop }) {
  const { newNote, options, addFiles } = useStudy();
  const pick = useRef(null);
  const [all, setAll] = useState(false);
  const [over, setOver] = useState(false);
  const cards = items.reduce((n, x) => n + x.cards, 0);
  const list = [...items].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
  return (
    <section className={`${s.cls} ${over ? s.over : ''}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); e.stopPropagation(); setOver(false); drop(e, c?.id || null); }}>
      <header>
        <div><h2>{c ? c.title : 'Not in a class yet'}</h2><p>{[c?.topic && c.topic !== c.title ? c.topic : null, cards ? `${cards} flashcard${cards === 1 ? '' : 's'}` : null].filter(Boolean).join(', ')}</p></div>
        {c && <button type="button" className={s.more} aria-label={`Options for ${c.title}`} onClick={() => options(c)}>•••</button>}
      </header>
      {list.length ? <ul>{(all ? list : list.slice(0, 5)).map((n) => (
        <li key={n.id}><Link href={hrefFor(n, 'journal')}><Icon name={n.kind === 'file' ? (n.file_type === 'pdf' ? 'book' : 'tv') : 'journal'} size={16} /><span>{n.title}</span><small>{n.kind === 'file' ? (n.file_type === 'pdf' ? 'PDF' : 'Slides') : ago(n.updated_at)}</small></Link></li>
      ))}</ul> : <p className={s.none}>Nothing here yet. Start a note or drop a file.</p>}
      <footer>
        {list.length > 5 && <button type="button" className={t.textBtn} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${list.length}`}</button>}
        {c && <><button type="button" className={t.textBtn} onClick={() => newNote(c)}>Add a note</button><button type="button" className={t.textBtn} onClick={() => pick.current.click()}>Upload</button>
          <input ref={pick} type="file" accept={ACCEPT} multiple hidden onChange={(e) => { addFiles([...e.target.files], c.id); e.target.value = ''; }} /></>}
      </footer>
    </section>
  );
}

export default function Home() {
  const { notes, all, newNote, newClass, addFiles } = useStudy();
  const [latest, setLatest] = useState(null);
  const pick = useRef(null);
  useEffect(() => { api('/api/journal/healers').then((d) => setLatest(d.entries)).catch(() => setLatest([])); }, []);
  const { top, inside, loose } = useMemo(() => {
    const folders = notes.filter((n) => n.kind === 'folder'); const ids = new Set(folders.map((f) => f.id));
    const root = (n) => { let p = folders.find((f) => f.id === n.parent_id); while (p && ids.has(p.parent_id)) p = folders.find((f) => f.id === p.parent_id); return p?.id || null; }; // eslint-disable-line no-loop-func
    const m = {}; notes.filter((n) => n.kind !== 'folder').forEach((n) => { (m[root(n)] ||= []).push(n); });
    return { top: folders.filter((f) => !ids.has(f.parent_id)).sort((a, b) => a.title.localeCompare(b.title)), inside: m, loose: m[null] || [] };
  }, [notes]);
  const drop = (e, id) => { if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files], id); };
  if (!all) return <div className={t.page}><p className={t.muted}>Opening your Journal…</p></div>;
  const empty = !top.length && !loose.length;
  const last = latest?.[0];
  return (
    <div className={t.page} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); drop(e, null); }}>
      <div className={s.top}>
        <div><h1>{empty ? 'Your notes, all in one place' : 'My classes'}</h1>
          {empty && <p>Keep notes for every class, add your teacher’s PDFs and slides, and turn them into flashcards you review in Study Hall.</p>}</div>
        <div className={t.actions}>
          <button type="button" className={`btn btn-sm ${empty ? 'btn-crimson' : 'btn-outline'}`} onClick={newClass}>Add a class</button>
          <button type="button" className={`btn btn-sm ${empty ? 'btn-outline' : 'btn-crimson'}`} onClick={() => newNote()}>New note</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => pick.current.click()}>Upload PDF or PowerPoint</button>
          <input ref={pick} type="file" accept={ACCEPT} multiple hidden onChange={(e) => { addFiles([...e.target.files]); e.target.value = ''; }} />
        </div>
      </div>
      {!empty && <div className={s.classes}>{top.map((c) => <Class key={c.id} c={c} items={inside[c.id] || []} drop={drop} />)}{loose.length > 0 && <Class items={loose} drop={drop} />}</div>}
      <Link href="/journal/healers" className={s.healers}>
        <div><h2>Healer’s Journal</h2>
          {last ? <><blockquote>{last.body.length > 220 ? `${last.body.slice(0, 218)}…` : last.body}</blockquote><p>{last.title}, {ago(last.written_at)}</p></>
            : <p>{latest ? 'What you write in your lessons, cases and course sessions is gathered here for you to look back on.' : 'Opening…'}</p>}</div>
        <span>{latest?.length ? `Read all ${latest.length} entr${latest.length === 1 ? 'y' : 'ies'}` : 'Open'} <Icon name="arrow" size={16} /></span>
      </Link>
    </div>
  );
}
