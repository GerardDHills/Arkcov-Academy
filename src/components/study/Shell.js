'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { TEMPLATES, CLASS_TEMPLATES } from '@/lib/study/templates';
import { SUBJECTS, TOPICS } from '@/lib/study/topics';
import { uploadFile, ACCEPT } from '@/components/journal/upload';
import { api } from './api';
import Dialog from './Dialog';
import AcademyPicker from './AcademyPicker';
import Guide from './Guide';
import s from './study.module.css';

const Ctx = createContext(null);
export const useStudy = () => useContext(Ctx);
export const hrefFor = (n, area = n.area) => (area === 'journal' ? `/journal/${n.kind === 'file' ? 'files' : 'notes'}/${n.id}` : `/study/notes/${n.id}`);

function Tree({ items, parent, depth, ctx }) {
  const list = items.filter((n) => (n.parent_id || null) === parent).sort((a, b) => (a.kind === b.kind ? a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' }) : a.kind === 'folder' ? -1 : 1));
  return list.map((n) => (
    <div key={n.id}>
      <div className={`${s.node} ${ctx.current === n.id ? s.nodeOn : ''} ${ctx.over === n.id ? s.nodeOver : ''}`} style={{ '--d': depth }}
        draggable onDragStart={(e) => { e.dataTransfer.setData('text/study', String(n.id)); e.dataTransfer.effectAllowed = 'move'; }}
        onDragOver={(e) => { if (n.kind === 'folder') { e.preventDefault(); e.stopPropagation(); ctx.setOver(n.id); } }}
        onDragLeave={() => ctx.setOver(null)}
        onDrop={(e) => { if (n.kind === 'folder') { e.preventDefault(); e.stopPropagation(); ctx.setOver(null); if (ctx.area === 'journal' && e.dataTransfer.files.length) { ctx.addFiles([...e.dataTransfer.files], n.id); return; } ctx.move(Number(e.dataTransfer.getData('text/study')), n.id); } }}>
        {n.kind === 'folder' ? (
          <button type="button" className={s.nodeMain} onClick={() => ctx.toggle(n.id)} aria-expanded={Boolean(ctx.open[n.id])}>
            <Icon name="folder" size={16} /><span>{n.title}</span>
          </button>
        ) : (
          <Link className={s.nodeMain} href={hrefFor(n, ctx.area)} aria-current={ctx.current === n.id ? 'page' : undefined}>
            <Icon name={n.kind === 'file' ? (n.file_type === 'pdf' ? 'book' : 'tv') : 'journal'} size={16} /><span>{n.title}</span>{n.cards > 0 && <small>{n.cards}</small>}
          </Link>
        )}
        <button type="button" className={s.nodeMore} aria-label={`Options for ${n.title}`} onClick={() => ctx.menu(n)}>•••</button>
      </div>
      {n.kind === 'folder' && ctx.open[n.id] && (
        items.some((x) => x.parent_id === n.id) ? <Tree items={items} parent={n.id} depth={depth + 1} ctx={ctx} />
          : <p className={s.nodeEmpty} style={{ '--d': depth + 1 }}>Empty. Drag a note here.</p>
      )}
    </div>
  ));
}

function Subject({ id, value, onChange }) {
  return (
    <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
      {!value && <option value="">Choose a subject</option>}
      <optgroup label="School subjects">{SUBJECTS.map((t) => <option key={t.id}>{t.id}</option>)}</optgroup>
      <optgroup label="Medicine">{TOPICS.map((t) => <option key={t.id}>{t.id}</option>)}</optgroup>
    </select>
  );
}

function NewClass({ onClose, create }) {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  return (
    <Dialog title="New class" onClose={onClose}>
      <form className={s.form} onSubmit={(e) => { e.preventDefault(); create({ kind: 'folder', title: name.trim() || topic || 'New class', topic: topic || 'Other Class' }); }}>
        <label htmlFor="nc-name">Class name</label><input id="nc-name" value={name} maxLength={120} autoFocus onChange={(e) => setName(e.target.value)} placeholder="AP Biology, 3rd period" />
        <label htmlFor="nc-sub">Subject</label><Subject id="nc-sub" value={topic} onChange={setTopic} />
        <p className={s.fine}>Notes and files you put in this class take its subject, so Study Hall can show how you’re doing in it.</p>
        <div className={s.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm" disabled={!name.trim() && !topic}>Add class</button></div>
      </form>
    </Dialog>
  );
}

function Options({ item, folders, onClose, act, journal }) {
  const [name, setName] = useState(item.title);
  const inside = (f) => { let p = f; while (p) { if (p.id === item.id) return true; p = folders.find((x) => x.id === p.parent_id); } return false; };
  return (
    <Dialog title={{ folder: journal ? 'Class folder' : 'Folder', file: 'File', note: 'Note' }[item.kind]} onClose={onClose}>
      <form className={s.form} onSubmit={(e) => { e.preventDefault(); act(item, { title: name }); }}>
        <label htmlFor="st-name">Name</label>
        <div className={s.inlineForm}><input id="st-name" value={name} maxLength={200} onChange={(e) => setName(e.target.value)} /><button type="submit" className="btn btn-navy btn-sm">Rename</button></div>
        <label htmlFor="st-move">Folder</label>
        <select id="st-move" value={item.parent_id || ''} onChange={(e) => act(item, { parentId: Number(e.target.value) || null })}>
          <option value="">No folder</option>
          {folders.filter((f) => !inside(f)).map((f) => <option key={f.id} value={f.id}>{f.title}</option>)}
        </select>
        {journal && item.kind !== 'note' && <><label htmlFor="st-sub">Subject</label><Subject id="st-sub" value={item.topic || ''} onChange={(v) => act(item, { topic: v })} /></>}
      </form>
      <div className={s.dialogFoot}>
        {item.kind !== 'folder' && <button type="button" className="btn btn-outline btn-sm" onClick={() => act(item, { favorite: !item.favorite })}>{item.favorite ? 'Remove from favorites' : 'Add to favorites'}</button>}
        <button type="button" className={`btn btn-outline btn-sm ${s.danger}`} onClick={() => act(item, { trashed: true })}>{item.kind === 'folder' ? 'Remove folder' : 'Move to trash'}</button>
      </div>
      {item.kind === 'folder' && <p className={s.fine}>Notes inside a removed folder are kept. They move up one level.</p>}
    </Dialog>
  );
}

function NewNote({ onClose, create, importFiles, folder, setPicker, journal, addFiles }) {
  const file = useRef(null);
  const file2 = useRef(null);
  const [paste, setPaste] = useState(null);
  const [busy, setBusy] = useState(false);
  const go = async (body) => { setBusy(true); try { await create(body); } finally { setBusy(false); } };
  return (
    <Dialog title={folder ? `New note in ${folder.title}` : 'New note'} onClose={onClose} wide>
      {paste === null ? (
        <>
          <div className={s.templates}>
            {(journal ? CLASS_TEMPLATES : TEMPLATES).map((t) => (
              <button key={t.id} type="button" disabled={busy} onClick={() => go({ template: t.id, title: t.title })}><Icon name={t.icon} size={20} /><b>{t.name}</b><small>{t.note}</small></button>
            ))}
          </div>
          <div className={s.dialogFoot}>
            {journal ? <button type="button" className="btn btn-navy btn-sm" onClick={() => file2.current.click()}><Icon name="book" size={16} /> Upload PDF or PowerPoint</button>
              : <button type="button" className="btn btn-outline btn-sm" onClick={setPicker}><Icon name="school" size={16} /> From the Academy</button>}
            <input ref={file2} type="file" accept={ACCEPT} multiple hidden onChange={(e) => addFiles([...e.target.files], folder?.id)} />
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setPaste('')}><Icon name="journal" size={16} /> Paste Markdown</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => file.current.click()}><Icon name="folder" size={16} /> Import Markdown</button>
            <input ref={file} type="file" accept=".md,.markdown,.txt" multiple hidden onChange={(e) => importFiles([...e.target.files])} />
          </div>
          <p className={s.fine}>Imports Markdown (.md) and text files, including Markdown exports from Notion and RemNote.</p>
        </>
      ) : (
        <form className={s.form} onSubmit={(e) => { e.preventDefault(); go({ markdown: paste }); }}>
          <label htmlFor="st-paste">Your Markdown or outline</label>
          <textarea id="st-paste" rows={12} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={journal ? '# Photosynthesis\n- Chlorophyll: pigment that captures light\n- What does it need?\n  - Light\n  - Water\n  - Carbon dioxide' : '# Asthma\n- Definition: reversible airway narrowing\n- Triggers\n  - Cold air\n  - Exercise'} />
          <div className={s.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm" disabled={busy || !paste.trim()}>Make a note</button><button type="button" className="btn btn-outline btn-sm" onClick={() => setPaste(null)}>Back</button></div>
        </form>
      )}
    </Dialog>
  );
}

export default function Shell({ children, area = 'study' }) {
  const journal = area === 'journal';
  const base = journal ? '/journal' : '/study';
  const path = usePathname() || '';
  const router = useRouter();
  const [notes, setNotes] = useState(null);
  const [ai, setAi] = useState(false);
  const [err, setErr] = useState('');
  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState({});
  const [over, setOver] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [q, setQ] = useState('');
  const [hits, setHits] = useState(null);
  const current = Number(path.match(/\/(?:study|journal)\/(?:notes|files)\/(\d+)/)?.[1]) || null;

  const refresh = useCallback(() => api(`notes?area=${area}`).then((d) => { setNotes(d.notes); setAi(d.ai); }).catch((e) => setErr(e.message)), [area]);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { try { setOpen(JSON.parse(localStorage.getItem('arkcov-study-open') || '{}')); } catch {} }, []);
  useEffect(() => { setDrawer(false); }, [path]);
  useEffect(() => {
    if (q.trim().length < 2) { setHits(null); return undefined; }
    const t = setTimeout(() => api(`search?area=${area}&q=${encodeURIComponent(q)}`).then((d) => setHits(d.results)).catch(() => setHits([])), 220);
    return () => clearTimeout(t);
  }, [q, area]);

  const live = useMemo(() => (notes || []).filter((n) => !n.trashed_at), [notes]);
  const trash = (notes || []).filter((n) => n.trashed_at && n.kind !== 'folder');
  const folders = live.filter((n) => n.kind === 'folder');
  const titles = useMemo(() => [...new Set(live.filter((n) => n.kind !== 'folder' && n.title !== 'Untitled').map((n) => n.title))], [live]);

  const run = async (fn) => { setErr(''); try { return await fn(); } catch (e) { setErr(e.message); return null; } };
  const toggle = (id) => setOpen((o) => { const n = { ...o, [id]: !o[id] }; try { localStorage.setItem('arkcov-study-open', JSON.stringify(n)); } catch {} return n; });
  const create = useCallback(async (body) => {
    setErr('');
    try {
      const { id } = await api('notes', { method: 'POST', body: { ...body, area } });
      setDialog(null); await refresh();
      if (body.kind !== 'folder') router.push(`${base}/notes/${id}`); else setOpen((o) => ({ ...o, [id]: true }));
      return id;
    } catch (e) { setErr(e.message); setDialog(null); return null; }
  }, [refresh, router, area, base]);
  const act = (item, patch) => run(async () => {
    await api(`notes/${item.id}`, { method: 'PUT', body: { ...patch, quick: true } });
    setDialog(null); await refresh();
    window.dispatchEvent(new CustomEvent('study:changed', { detail: { id: item.id, ...patch } }));
  });
  const importFiles = (files) => run(async () => {
    let last = null; const bad = [];
    for (const f of files.slice(0, 100)) {
      if (f.size > 400000) { bad.push(f.name); continue; }
      // Notion adds a long id to exported file names; drop it from the title.
      const title = f.name.replace(/\.(md|markdown|txt)$/i, '').replace(/\s+[0-9a-f]{32}$/i, '');
      const md = (await f.text()).replace(new RegExp(`^#\\s+${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\n`), '');
      last = (await api('notes', { method: 'POST', body: { markdown: md || '- ', title, parentId: dialog?.folder?.id, area } })).id;
    }
    setDialog(null); await refresh();
    if (last) router.push(`${base}/notes/${last}`);
    if (bad.length) setErr(`Too large to import: ${bad.join(', ')}. Split files over 400 KB.`);
  });

  const openLink = useCallback(async (title) => {
    const n = live.find((x) => x.kind !== 'folder' && x.title.toLowerCase() === title.toLowerCase());
    if (n) router.push(hrefFor(n, area)); else await create({ title, template: 'blank' });
  }, [live, router, create, area]);

  const [uploads, setUploads] = useState([]);
  // Upload one at a time so a stack of files can't stall the page.
  const addFiles = useCallback(async (files, parentId = null) => {
    setDialog(null); setErr('');
    const list = files.slice(0, 20).map((f, i) => ({ key: `${Date.now()}-${i}`, f, name: f.name, step: 'Waiting', pct: 0 }));
    setUploads((u) => [...u.filter((x) => !x.err), ...list]);
    let last = null;
    for (const x of list) {
      const set = (p) => setUploads((u) => u.map((y) => (y.key === x.key ? { ...y, ...p } : y)));
      try { last = await uploadFile(x.f, parentId, set); setUploads((u) => u.filter((y) => y.key !== x.key)); await refresh(); } catch (e) { set({ err: e.message }); }
    }
    if (list.length === 1 && last) router.push(`/journal/files/${last}`);
    return last;
  }, [refresh, router]);

  const value = useMemo(() => ({ area, base, all: notes, addFiles, newClass: () => setDialog({ type: 'class' }), options: (item) => setDialog({ type: 'options', item }), notes: live, titles, folders, ai, refresh, create, openLink, newNote: (folder) => setDialog({ type: 'new', folder: folder?.id ? folder : null }), guide: () => setDialog({ type: 'guide' }), academy: () => setDialog({ type: 'academy' }) }), [live, titles, ai, refresh, create, openLink, notes, addFiles]); // eslint-disable-line react-hooks/exhaustive-deps
  const ctx = { area, addFiles, current, open, toggle, over, setOver, menu: (n) => setDialog({ type: 'options', item: n }), move: (id, to) => { const n = live.find((x) => x.id === id); if (n && n.id !== to && n.parent_id !== to) act(n, { parentId: to }); } };
  const favs = live.filter((n) => n.favorite);
  const nav = journal ? [['/journal', 'My classes', 'cap'], ['/journal/healers', 'Healer’s Journal', 'heart'], ['/study', 'Study Hall', 'quiz']]
    : [['/study', 'Today', 'home'], ['/study/review', 'Review', 'quiz'], ['/study/checkup', 'Check-up', 'stethoscope'], ['/journal', 'Journal', 'journal']];

  return (
    <Ctx.Provider value={value}>
      <div className={s.shell}>
        <div className={s.mobileBar}>
          <button type="button" onClick={() => setDrawer(true)}><Icon name="folder" size={18} /> Notes</button>
          <nav aria-label={journal ? 'Journal' : 'Study Hall'}>{nav.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{{ 'My classes': 'Classes', 'Healer’s Journal': 'Healer’s' }[l] || l}</Link>)}</nav>
        </div>
        {drawer && <button type="button" className={s.shade} onClick={() => setDrawer(false)} aria-label="Close notes" />}
        <aside className={`${s.side} ${drawer ? s.sideOpen : ''}`} aria-label={journal ? 'Journal' : 'Study Hall'}>
          <Link href={base} className={s.brand}>{journal ? 'Journal' : 'Study Hall'}</Link>
          <nav className={s.nav} aria-label="Pages">
            {nav.map(([h, l, i]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}><Icon name={i} size={17} /> {l}</Link>)}
          </nav>
          <div className={s.search}>
            <label htmlFor="st-search" className="sr-only">Search your notes</label>
            <input id="st-search" type="search" placeholder={journal ? 'Search notes and files' : 'Search notes'} value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className={s.sideHead}>
            <span>{journal ? 'Classes' : 'Notes'}</span>
            <button type="button" onClick={() => (journal ? setDialog({ type: 'class' }) : create({ kind: 'folder' }))} aria-label={journal ? 'New class' : 'New folder'} title={journal ? 'New class' : 'New folder'}><Icon name="folder" size={16} /></button>
            <button type="button" className={s.newBtn} onClick={() => setDialog({ type: 'new' })}><Icon name="pen" size={15} /> New</button>
          </div>
          <div className={s.tree} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (journal && e.dataTransfer.files.length) { addFiles([...e.dataTransfer.files]); return; } ctx.move(Number(e.dataTransfer.getData('text/study')), null); }}>
            {hits ? (
              hits.length ? hits.map((h) => <Link key={h.id} href={hrefFor(h, area)} className={s.hit}><b>{h.title}</b>{h.line && <small>{h.line}</small>}</Link>)
                : <p className={s.nodeEmpty}>No notes match “{q.trim()}”.</p>
            ) : (
              <>
                {favs.length > 0 && <><p className={s.treeLabel}>Favorites</p>{favs.map((n) => <Link key={n.id} href={hrefFor(n, area)} className={`${s.node} ${s.fav} ${current === n.id ? s.nodeOn : ''}`}><Icon name="award" size={15} /><span>{n.title}</span></Link>)}<p className={s.treeLabel}>All notes</p></>}
                {notes === null ? <p className={s.nodeEmpty}>Loading your notes…</p>
                  : live.length ? <Tree items={live.map((n) => (live.some((p) => p.id === n.parent_id) ? n : { ...n, parent_id: null }))} parent={null} depth={0} ctx={ctx} />
                    : <p className={s.nodeEmpty}>No notes yet. Tap New to start one.</p>}
              </>
            )}
          </div>
          <div className={s.sideFoot}>
            <button type="button" onClick={() => setDialog({ type: 'guide' })}><Icon name="book" size={15} /> How cards work</button>
            {trash.length > 0 && <button type="button" onClick={() => setDialog({ type: 'trash' })}><Icon name="close" size={15} /> Trash ({trash.length})</button>}
          </div>
        </aside>
        <div className={s.main}>
          {err && <p className={s.error} role="alert">{err} <button type="button" onClick={() => setErr('')}>Dismiss</button></p>}
          {uploads.length > 0 && (
            <ul className={s.uploads} aria-live="polite">{uploads.map((u) => (
              <li key={u.key} className={u.err ? s.uploadBad : ''}><b>{u.name}</b><span>{u.err || u.step}</span>
                {u.err ? <button type="button" onClick={() => setUploads((x) => x.filter((y) => y.key !== u.key))}>Dismiss</button> : <i><em className={u.moving ? s.moving : ''} style={{ width: `${u.pct}%` }} /></i>}</li>
            ))}</ul>
          )}
          {children}
        </div>
      </div>
      {dialog?.type === 'new' && <NewNote onClose={() => setDialog(null)} journal={journal} addFiles={addFiles} folder={dialog.folder} create={(b) => create({ ...b, parentId: dialog.folder?.id })} importFiles={importFiles} setPicker={() => setDialog({ type: 'academy' })} />}
      {dialog?.type === 'class' && <NewClass onClose={() => setDialog(null)} create={create} />}
      {dialog?.type === 'academy' && <AcademyPicker onClose={() => setDialog(null)} create={create} />}
      {dialog?.type === 'options' && <Options journal={journal} item={dialog.item} folders={folders} act={act} onClose={() => setDialog(null)} />}
      {dialog?.type === 'guide' && <Guide onClose={() => setDialog(null)} />}
      {dialog?.type === 'trash' && (
        <Dialog title="Trash" onClose={() => setDialog(null)}>
          <ul className={s.list}>{trash.map((n) => (
            <li key={n.id}><span>{n.title}</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => act(n, { trashed: false })}>Restore</button>
              <button type="button" className={`btn btn-outline btn-sm ${s.danger}`} onClick={() => setDialog({ type: 'delete', item: n })}>Delete</button></li>
          ))}</ul>
        </Dialog>
      )}
      {dialog?.type === 'delete' && (
        <Dialog title="Delete for good?" onClose={() => setDialog({ type: 'trash' })}>
          <p>“{dialog.item.title}”{dialog.item.kind === 'file' ? ' will be erased. Flashcards you made from it are kept.' : ' and the review history of its cards will be erased.'} This can’t be undone.</p>
          <div className={s.dialogFoot}><button type="button" className="btn btn-crimson btn-sm" onClick={() => run(async () => { await api(`notes/${dialog.item.id}`, { method: 'DELETE' }); await refresh(); setDialog(null); })}>Delete for good</button><button type="button" className="btn btn-outline btn-sm" onClick={() => setDialog({ type: 'trash' })}>Keep it</button></div>
        </Dialog>
      )}
    </Ctx.Provider>
  );
}
