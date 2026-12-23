'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { useStudy, hrefFor } from '@/components/study/Shell';
import { api } from '@/components/study/api';
import Dialog from '@/components/study/Dialog';
import { unlock } from './upload';
import t from '@/components/study/study.module.css';
import s from './journal.module.css';

function MakeCards({ file, onClose, onSaved }) {
  const n = file.pages.length; const word = file.type === 'pdf' ? 'page' : 'slide';
  const [from, setFrom] = useState(1); const [to, setTo] = useState(Math.min(n, 40)); const [count, setCount] = useState(20);
  const [d, setD] = useState(null); const [off, setOff] = useState({}); const [busy, setBusy] = useState(''); const [err, setErr] = useState('');
  const go = async (e) => { e.preventDefault(); setBusy('make'); setErr(''); try { setD(await api(`/api/journal/files/${file.id}/cards`, { method: 'POST', body: { from, to, count } })); setOff({}); } catch (x) { setErr(x.message); } setBusy(''); };
  const chosen = (d?.cards || []).filter((_, i) => !off[i]);
  const keep = async () => { setBusy('save'); setErr(''); try { await api(`/api/journal/files/${file.id}/cards`, { method: 'PUT', body: { cards: chosen } }); onSaved(); } catch (x) { setErr(x.message); setBusy(''); } };
  const edit = (i, k, v) => setD((x) => ({ ...x, cards: x.cards.map((c, j) => (j === i ? { ...c, [k]: v } : c)) }));
  return (
    <Dialog title={d ? 'Choose your cards' : 'Make flashcards'} onClose={onClose} wide>
      {!d ? (
        <form className={t.form} onSubmit={go}>
          <p className={t.muted}>AI reads this part of the file and writes cards from it. You choose which ones to keep.</p>
          {n > 1 && <><span className={t.legend}>Which {word}s?</span>
            <div className={s.range}><input type="number" min="1" max={n} value={from} onChange={(e) => setFrom(e.target.value)} aria-label={`First ${word}`} /> to <input type="number" min="1" max={n} value={to} onChange={(e) => setTo(e.target.value)} aria-label={`Last ${word}`} /> <span className={t.fine}>of {n}</span></div></>}
          <span className={t.legend}>About how many cards?</span>
          <div><div className={t.seg} role="group" aria-label="Number of cards">{[10, 20, 30].map((x) => <button key={x} type="button" aria-pressed={count === x} onClick={() => setCount(x)}>{x}</button>)}</div></div>
          {err && <p className={t.error} role="alert">{err}</p>}
          <div className={t.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm" disabled={Boolean(busy)}>{busy ? 'Reading your file. This can take up to a minute…' : 'Make cards'}</button></div>
        </form>
      ) : (
        <>
          {d.check.length > 0 && <div className={t.verify}><b>Check with your teacher or textbook</b><ul>{d.check.map((c) => <li key={c}>{c}</li>)}</ul></div>}
          {d.cards.length === 0 ? <p className={t.muted}>No new cards came from this part. Try different {word}s.</p> : (
            <>
              <p className={t.muted}>AI can make mistakes. Read each card, fix anything that’s off, and uncheck the ones you don’t want.</p>
              <ul className={`${t.suggest} ${s.editCards}`}>{d.cards.map((c, i) => (
                <li key={i} className={off[i] ? s.off : ''}><input type="checkbox" checked={!off[i]} onChange={() => setOff({ ...off, [i]: !off[i] })} aria-label={`Keep card ${i + 1}`} />
                  <span><textarea rows={1} value={c.front} onChange={(e) => edit(i, 'front', e.target.value)} aria-label={`Card ${i + 1} question`} /><textarea rows={1} value={c.back} onChange={(e) => edit(i, 'back', e.target.value)} aria-label={`Card ${i + 1} answer`} /></span>
                  {c.page && <small>{word} {c.page}</small>}</li>
              ))}</ul>
            </>
          )}
          {err && <p className={t.error} role="alert">{err}</p>}
          <div className={t.dialogFoot}>{d.cards.length > 0 && <button type="button" className="btn btn-crimson btn-sm" disabled={!chosen.length || Boolean(busy)} onClick={keep}>{busy ? 'Saving…' : `Add ${chosen.length} card${chosen.length === 1 ? '' : 's'}`}</button>}
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setD(null)}>Pick other {word}s</button><span className={t.fine}>{d.left} more set{d.left === 1 ? '' : 's'} today</span></div>
        </>
      )}
    </Dialog>
  );
}

export default function FilePage({ id }) {
  const { create, refresh, notes, options } = useStudy();
  const router = useRouter();
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [src, setSrc] = useState(null);
  const [srcErr, setSrcErr] = useState('');
  const [view, setView] = useState('file');
  const [make, setMake] = useState(false);
  const [panel, setPanel] = useState(false);
  const load = useCallback(() => api(`/api/journal/files/${id}`).then((v) => { setD(v); return v; }).catch((e) => { setErr(e.message); return null; }), [id]);
  useEffect(() => {
    let made = null; let gone = false;
    load().then((v) => {
      // Phones can't show a PDF inside a page, so start with its text there.
      if (v?.file.type === 'pdf' && !v.file.scanned && (window.matchMedia('(max-width: 860px)').matches || navigator.pdfViewerEnabled === false)) setView('text');
      return v && unlock(v.file);
    }).then((u) => { made = u; if (gone) { if (u) URL.revokeObjectURL(u); } else setSrc(u); }).catch((e) => setSrcErr(e.message || 'The file could not be opened.'));
    const changed = (e) => { if (e.detail.id === id) load(); };
    window.addEventListener('study:changed', changed);
    return () => { gone = true; if (made) URL.revokeObjectURL(made); window.removeEventListener('study:changed', changed); };
  }, [id, load]);

  if (!d) return <div className={t.page}>{err ? <><p className={t.error} role="alert">{err}</p><Link href="/journal" className="btn btn-outline btn-sm">Back to my classes</Link></> : <p className={t.muted}>Opening your file…</p>}</div>;
  const { file, deck, links } = d; const pdf = file.type === 'pdf'; const word = pdf ? 'page' : 'slide';
  const folder = notes.find((n) => n.id === file.parentId);
  const row = notes.find((n) => n.id === id);
  const cards = deck?.cards || [];
  return (
    <div className={t.noteWrap}>
      <article className={`${t.paper} ${s.filePaper}`}>
        {file.trashed && <p className={t.warn}>This file is in the trash. Restore it from Trash in the sidebar.</p>}
        {err && <p className={t.error} role="alert">{err}</p>}
        <div className={s.fileTop}>
          <div><h1>{file.title}</h1><p>{[folder?.title, file.topic !== folder?.title ? file.topic : null, `${file.pages.length} ${word}${file.pages.length === 1 ? '' : 's'}`].filter(Boolean).join(', ')}</p></div>
          <div className={s.fileActs}>
            {pdf && <div className={t.seg} role="group" aria-label="View"><button type="button" aria-pressed={view === 'file'} onClick={() => setView('file')}>File</button><button type="button" aria-pressed={view === 'text'} onClick={() => setView('text')}>Text</button></div>}
            {src && pdf && <a className={t.iconBtn} href={src} target="_blank" rel="noopener noreferrer" title="Open in a new tab" aria-label="Open in a new tab"><Icon name="eye" size={18} /></a>}
            {src && <a className={t.iconBtn} href={src} download={file.name} title="Download" aria-label="Download"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></svg></a>}
            {row && <button type="button" className={t.iconBtn} onClick={() => options(row)} aria-label="Rename, move or delete">•••</button>}
            <button type="button" className={t.cardsBtn} onClick={() => setPanel(!panel)}><Icon name="quiz" size={16} /> {cards.length}</button>
          </div>
        </div>
        {srcErr && <p className={t.error} role="alert">{srcErr}</p>}
        {pdf && src && <p className={s.phoneHint}><a href={src} target="_blank" rel="noopener noreferrer">Open the full PDF</a> to see its pictures and layout.</p>}
        {pdf && view === 'file' && !srcErr && (src ? <iframe className={s.viewer} src={src} title={file.title} /> : <p className={t.muted}>Unlocking your file…</p>)}
        {(!pdf || view === 'text') && (file.scanned && pdf ? <p className={t.muted}>This PDF is a scan, so there’s no text to show. AI can still read it to make cards.</p>
          : <ol className={s.slides}>{file.pages.map((p) => (
            <li key={p.n} id={`p${p.n}`}><small>{word} {p.n}</small>
              {p.title && <h2>{p.title}</h2>}
              {p.lines ? p.lines.map((l, i) => <p key={i} style={{ paddingLeft: l.d * 20 }} className={s.line}>{l.x}</p>) : <p className={s.pdfText}>{p.text || 'No text on this page.'}</p>}
              {p.notes && <p className={s.speaker}><b>Speaker notes:</b> {p.notes}</p>}
              {!pdf && !p.text && <p className={t.muted}>This slide is only pictures.</p>}</li>
          ))}</ol>)}
        {!pdf && <p className={t.fine}>This shows the words on each slide. Download the file to see its pictures and layout.</p>}
      </article>

      <aside className={`${t.panel} ${panel ? t.panelOpen : ''}`} aria-label="Flashcards and notes for this file">
        <header><h2>{cards.length ? `${cards.length} card${cards.length === 1 ? '' : 's'}` : 'Study this file'}</h2><button type="button" className={t.panelClose} onClick={() => setPanel(false)} aria-label="Close"><Icon name="close" size={17} /></button></header>
        {d.ai ? <button type="button" className={`btn btn-sm btn-full ${cards.length ? 'btn-navy' : 'btn-crimson'}`} onClick={() => setMake(true)}>{cards.length ? 'Make more flashcards' : 'Make flashcards with AI'}</button>
          : <p className={t.muted}>{d.paid ? 'AI flashcards are not connected yet.' : <>AI flashcards come with a Cadet or Family membership. <Link href="/pricing" className={t.textBtn}>See plans</Link></>}</p>}
        {cards.length > 0 && <Link href={`/study/review?note=${deck.id}&all=1`} className="btn btn-crimson btn-sm btn-full" style={{ marginTop: 8 }}>Practice these cards</Link>}
        <button type="button" className={t.aiBtn} style={{ marginTop: 14 }} onClick={() => create({ title: `Notes on ${file.title}`.slice(0, 190), template: 'blank', about: id, parentId: file.parentId, topic: file.topic })}><Icon name="pen" size={16} /> Take notes on this file</button>
        {links.filter((l) => l.id !== deck?.id).length > 0 && <div className={s.linked}><h3>Your notes</h3>{links.filter((l) => l.id !== deck?.id).map((l) => <Link key={l.id} href={hrefFor({ ...l, kind: 'note' })}>{l.title}</Link>)}</div>}
        {cards.length > 0 && <><ul className={t.cards}>{cards.slice(0, 100).map((c) => <li key={c.id}><div className={t.cardMain} style={{ cursor: 'default' }}><b>{c.front}</b><span>{c.back}</span></div></li>)}</ul><Link href={`/journal/notes/${deck.id}`} className={t.textBtn}>Edit these cards</Link></>}
      </aside>
      {make && <MakeCards file={file} onClose={() => setMake(false)} onSaved={() => { setMake(false); load(); refresh(); router.refresh(); }} />}
    </div>
  );
}
