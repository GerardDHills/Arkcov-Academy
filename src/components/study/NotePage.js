'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { extractCards } from '@/lib/study/cards';
import { parseMarkdown, toMarkdown, reconcile, block } from '@/lib/study/outline';
import { TOPICS, SUBJECTS } from '@/lib/study/topics';
import Editor from './Editor';
import Inline from './Inline';
import Dialog from './Dialog';
import useOutline from './useOutline';
import { useStudy, hrefFor } from './Shell';
import { api, pending } from './api';
import s from './study.module.css';

const when = (iso) => {
  const d = (new Date(iso) - Date.now()) / 86400000;
  if (d <= 0) return 'due now';
  if (d < 1) return 'later today';
  return d < 45 ? `in ${Math.round(d)} day${Math.round(d) === 1 ? '' : 's'}` : `in ${Math.round(d / 30.4)} mo`;
};

function Suggest({ noteId, onAdd, onClose }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  const [off, setOff] = useState({});
  useEffect(() => { api('suggest', { method: 'POST', body: { noteId } }).then(setD).catch((e) => setErr(e.message)); }, [noteId]);
  const chosen = (d?.cards || []).filter((_, i) => !off[i]);
  return (
    <Dialog title="Suggested cards" onClose={onClose} wide>
      {err && <p className={s.error} role="alert">{err}</p>}
      {!d && !err && <p className={s.muted}>Claude is reading your note and writing cards from it. This takes a few seconds.</p>}
      {d && (
        <>
          {d.check.length > 0 && <div className={s.verify}><b>Double-check in your note</b><ul>{d.check.map((c) => <li key={c}>{c}</li>)}</ul></div>}
          {d.cards.length === 0 ? <p className={s.muted}>Your note is already well covered. No new cards to suggest.</p> : (
            <>
              <p className={s.muted}>Read each card before you keep it. They are written from your note by AI and can be wrong.</p>
              <ul className={s.suggest}>{d.cards.map((c, i) => (
                <li key={i}><label><input type="checkbox" checked={!off[i]} onChange={() => setOff({ ...off, [i]: !off[i] })} /><span><b>{c.front}</b><span>{c.back}</span></span></label></li>
              ))}</ul>
              <div className={s.dialogFoot}><button type="button" className="btn btn-crimson btn-sm" disabled={!chosen.length} onClick={() => onAdd(chosen)}>Add {chosen.length} card{chosen.length === 1 ? '' : 's'}</button><span className={s.fine}>{d.left} more suggestion{d.left === 1 ? '' : 's'} today</span></div>
            </>
          )}
        </>
      )}
    </Dialog>
  );
}

export default function NotePage({ id }) {
  const { titles, openLink, refresh, ai, guide, notes, area, base } = useStudy();
  const journal = area === 'journal';
  const router = useRouter();
  const [meta, setMeta] = useState(null);
  const [status, setStatus] = useState({});
  const [links, setLinks] = useState([]);
  const [err, setErr] = useState('');
  const [save, setSave] = useState('saved');
  const [conflict, setConflict] = useState(false);
  const [md, setMd] = useState(null);
  const [suggest, setSuggest] = useState(false);
  const [panel, setPanel] = useState(false);
  const [flash, setFlash] = useState(null);
  const rev = useRef(1);
  const dirty = useRef(false);
  const busy = useRef(null);
  const timer = useRef(null);
  const halted = useRef(false);
  const outlineRef = useRef(null);

  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (busy.current) { await busy.current; if (dirty.current) return flush(); return undefined; }
    if (!dirty.current || halted.current) return undefined;
    dirty.current = false; setSave('saving');
    const blocks = outlineRef.current.ref.current;
    const run = (async () => {
      try {
        const v = await api(`notes/${id}`, { method: 'PUT', body: { blocks, rev: rev.current } });
        rev.current = v.rev;
        setStatus(Object.fromEntries(v.cards.map((c) => [c.key, c])));
        setMeta((m) => (m && m.topic !== v.topic ? { ...m, topic: v.topic } : m));
        setSave(dirty.current ? 'saving' : 'saved');
      } catch (e) {
        dirty.current = true;
        if (e.conflict) { halted.current = true; setConflict(true); setSave('stopped'); } else { setSave(e.offline ? 'offline' : 'retry'); timer.current = setTimeout(flush, 4000); }
      }
    })();
    busy.current = run; pending.set(id, run);
    await run;
    busy.current = null; if (pending.get(id) === run) pending.delete(id);
    if (dirty.current && !halted.current && !timer.current) timer.current = setTimeout(flush, 600);
    return undefined;
  }, [id]);

  const onEdit = useCallback(() => { dirty.current = true; setSave('saving'); clearTimeout(timer.current); timer.current = setTimeout(() => { timer.current = null; flush(); }, 800); }, [flush]);
  const outline = useOutline(onEdit);
  outlineRef.current = outline;

  const load = useCallback(async () => {
    try {
      await pending.get(id);
      const d = await api(`notes/${id}`);
      if (d.note.area !== area) { router.replace(`${hrefFor({ id, kind: 'note' }, d.note.area)}${window.location.hash}`); return null; }
      rev.current = d.note.rev; dirty.current = false; halted.current = false; setConflict(false); setSave('saved');
      const { blocks, ...m } = d.note;
      setMeta(m); setLinks(d.links); setStatus(Object.fromEntries(d.cards.map((c) => [c.key, c])));
      outline.ops.current.load(blocks.length ? blocks : [block('')]);
      return blocks;
    } catch (e) { setErr(e.message); return null; }
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    load().then(() => {
      const target = window.location.hash.slice(1);
      if (!target) return;
      outline.ops.current.reveal(target);
      setFlash(target);
      setTimeout(() => document.getElementById(`b-${target}`)?.scrollIntoView({ block: 'center' }), 60);
      setTimeout(() => setFlash(null), 2600);
    });
  }, [load]); // eslint-disable-line react-hooks/exhaustive-deps

  // Never lose the last few words: save when leaving the page or hiding the tab.
  useEffect(() => {
    const hide = () => { if (document.visibilityState === 'hidden') flush(); };
    const warn = (e) => { if (dirty.current) { flush(); e.preventDefault(); e.returnValue = ''; } };
    const changed = (e) => { const x = e.detail; if (x.id !== id) return; setMeta((m) => (m ? { ...m, ...(x.title ? { title: x.title } : {}), ...(x.favorite !== undefined ? { favorite: x.favorite } : {}), ...(x.trashed !== undefined ? { trashed: x.trashed } : {}) } : m)); };
    document.addEventListener('visibilitychange', hide); window.addEventListener('beforeunload', warn); window.addEventListener('study:changed', changed);
    return () => { document.removeEventListener('visibilitychange', hide); window.removeEventListener('beforeunload', warn); window.removeEventListener('study:changed', changed); flush().then(refresh); };
  }, [flush, id, refresh]);

  const put = async (patch) => {
    setErr('');
    try {
      await flush();
      const v = await api(`notes/${id}`, { method: 'PUT', body: patch });
      rev.current = v.rev; setMeta((m) => ({ ...m, ...patch, topic: v.topic, title: v.title })); setStatus(Object.fromEntries(v.cards.map((c) => [c.key, c]))); refresh();
    } catch (e) { setErr(e.message); }
  };
  const keepMine = async () => {
    const mine = outline.ref.current;
    try { const d = await api(`notes/${id}`); rev.current = d.note.rev; halted.current = false; setConflict(false); outline.ops.current.load(mine); dirty.current = true; await flush(); } catch (e) { setErr(e.message); }
  };

  const { blocks } = outline;
  const cards = useMemo(() => (meta ? extractCards(blocks, { title: meta.title, auto: meta.auto }) : []), [blocks, meta]);
  const counts = useMemo(() => cards.reduce((m, c) => ({ ...m, [c.block]: (m[c.block] || 0) + 1 }), {}), [cards]);
  const wordless = blocks.every((b) => !b.x.trim());

  if (err && !meta) return <div className={s.page}><p className={s.error} role="alert">{err}</p><Link href={base} className="btn btn-outline btn-sm">Go back</Link></div>;
  if (!meta) return <div className={s.page}><p className={s.muted}>Opening your note…</p></div>;

  const toggleMd = () => {
    if (md === null) { setMd(toMarkdown(blocks)); return; }
    if (md !== toMarkdown(blocks)) outline.ops.current.commit(reconcile(blocks, parseMarkdown(md)).concat(md.trim() ? [] : [block('')]));
    setMd(null);
  };
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([`# ${meta.title}\n\n${toMarkdown(blocks)}\n`], { type: 'text/markdown' }));
    a.download = `${meta.title.replace(/[^\p{L}\p{N} ._-]+/gu, ' ').trim() || 'note'}.md`; a.click(); URL.revokeObjectURL(a.href);
  };
  const suspend = async (c) => { setStatus((m) => ({ ...m, [c.key]: { ...c, suspended: !c.suspended } })); try { await api('cards', { method: 'PATCH', body: { id: c.id, suspended: !c.suspended } }); } catch (e) { setErr(e.message); } };
  const show = (b) => { outline.ops.current.reveal(b); setPanel(false); setFlash(b); setTimeout(() => document.getElementById(`b-${b}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 30); setTimeout(() => setFlash(null), 2200); };
  const folder = notes.find((n) => n.id === meta.parentId);

  return (
    <div className={s.noteWrap}>
      <article className={s.paper}>
        {meta.trashed && <p className={s.warn}>This note is in the trash. <button type="button" onClick={() => put({ trashed: false })}>Restore it</button></p>}
        {conflict && (
          <div className={s.warn} role="alert">This note was changed in another window or device, so saving is paused.
            <span><button type="button" onClick={load}>Use the newer version</button><button type="button" onClick={keepMine}>Keep what’s here</button></span></div>
        )}
        {err && <p className={s.error} role="alert">{err}</p>}
        <div className={s.noteTop}>
          <label htmlFor="st-topic" className="sr-only">{journal ? 'Subject' : 'Medical topic'}</label>
          <select id="st-topic" value={meta.topic || ''} onChange={(e) => put({ topic: e.target.value || null })} className={meta.topic ? '' : s.needTopic}>
            {!journal && <option value="">Choose a medical topic</option>}
            {[...(journal ? ['School subjects'] : []), 'Body systems', 'Foundations'].map((g) => <optgroup key={g} label={g}>{[...SUBJECTS, ...TOPICS].filter((t) => t.group === g).map((t) => <option key={t.id}>{t.id}</option>)}</optgroup>)}
          </select>
          {folder && <span className={s.crumb}><Icon name="folder" size={13} /> {folder.title}</span>}
          <span className={s.saveState} role="status">{{ saved: 'Saved', saving: 'Saving…', offline: 'Offline. Will save when you reconnect.', retry: 'Not saved yet. Trying again…', stopped: 'Saving paused' }[save]}</span>
          <button type="button" className={s.iconBtn} aria-pressed={meta.favorite} onClick={() => put({ favorite: !meta.favorite })} title="Favorite" aria-label="Favorite"><Icon name="award" size={17} /></button>
          <button type="button" className={s.iconBtn} aria-pressed={md !== null} onClick={toggleMd} title="Edit as Markdown" aria-label="Edit as Markdown">M↓</button>
          <button type="button" className={s.iconBtn} onClick={download} title="Download as Markdown" aria-label="Download as Markdown">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14" /></svg></button>
          <button type="button" className={s.cardsBtn} onClick={() => setPanel(!panel)}><Icon name="quiz" size={16} /> {cards.length}</button>
        </div>
        {!journal && !meta.topic && !wordless && <p className={s.warn}>Study Hall is for medicine. Choose the medical topic this note belongs to and its cards will turn on.</p>}
        <input key={meta.title} className={s.title} defaultValue={meta.title === 'Untitled' ? '' : meta.title} placeholder="Untitled" aria-label="Title" maxLength={200}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); outline.ops.current.setFocus(blocks[0].id, 0); } }}
          onBlur={(e) => { const v = e.target.value.trim(); if (v && v !== meta.title) put({ title: v }); }} />
        {md === null ? <Editor outline={outline} cardCounts={meta.topic ? counts : {}} titles={titles} onWiki={openLink} flash={flash} />
          : <textarea className={s.source} value={md} onChange={(e) => setMd(e.target.value)} onBlur={() => {}} aria-label="Note as Markdown" spellCheck />}
        {md !== null && <button type="button" className="btn btn-navy btn-sm" onClick={toggleMd}>Done editing Markdown</button>}
        {links.length > 0 && <section className={s.links}><h2>Linked from</h2>{links.map((l) => <Link key={l.id} href={hrefFor({ ...l, kind: 'note' })}>{l.title}</Link>)}</section>}
        <p className={s.privacy}>{journal ? 'Only you can see your notes.' : 'Only you can see your notes. Never write a real patient’s name or details.'}</p>
      </article>

      <aside className={`${s.panel} ${panel ? s.panelOpen : ''}`} aria-label="Flashcards from this note">
        <header><h2>{cards.length} card{cards.length === 1 ? '' : 's'}</h2><button type="button" className={s.panelClose} onClick={() => setPanel(false)} aria-label="Close cards"><Icon name="close" size={17} /></button></header>
        <button type="button" className="btn btn-crimson btn-sm btn-full" disabled={!cards.length || !meta.topic} onClick={async () => { await flush(); router.push(`/study/review?note=${id}&all=1`); }}>Practice this note</button>
        <label className={s.switch}><input type="checkbox" checked={meta.auto} onChange={(e) => put({ auto: e.target.checked })} /><span>Make cards from my outline automatically</span></label>
        {ai && <button type="button" className={s.aiBtn} onClick={async () => { await flush(); setSuggest(true); }}><Icon name="sparkle" size={16} /> Suggest more cards with AI</button>}
        {cards.length === 0 && <div className={s.muted}><p>{journal ? 'Write “Osmosis: water moving across a membrane” or put bullets under a question, and cards appear here. They join your reviews in Study Hall.' : 'Write “Ferritin: stored iron” or put bullets under a heading like Treatment, and cards appear here.'}</p><button type="button" className={s.textBtn} onClick={guide}>See all the ways to make cards</button></div>}
        <ul className={s.cards}>
          {cards.slice(0, 200).map((c) => {
            const st = status[c.key];
            return (
              <li key={c.key} className={st?.suspended ? s.paused : ''}>
                <button type="button" className={s.cardMain} onClick={() => show(c.block)}>
                  <b><Inline text={c.front} card /></b>
                  <span>{c.items ? c.items.join(' • ') : c.kind === 'cloze' ? c.answer : <Inline text={c.back} card />}</span>
                </button>
                <small>{!meta.topic ? 'off' : st?.suspended ? 'paused' : st?.due ? when(st.due) : 'new'}{st?.recall != null && !st.suspended ? ` · ${st.recall}% recall` : ''}
                  {st && <button type="button" onClick={() => suspend(st)}>{st.suspended ? 'Resume' : 'Pause'}</button>}</small>
              </li>
            );
          })}
        </ul>
      </aside>
      {suggest && <Suggest noteId={id} onClose={() => setSuggest(false)} onAdd={(list) => { outline.ops.current.append([block('More cards', 0, 'h3'), ...list.map((c) => block(`${c.front} >> ${c.back}`, 0))]); setSuggest(false); }} />}
    </div>
  );
}
