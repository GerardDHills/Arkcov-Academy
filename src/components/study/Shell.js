'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { TEMPLATES } from '@/lib/study/templates';
import { api } from './api';
import Dialog from './Dialog';
import AcademyPicker from './AcademyPicker';
import Guide from './Guide';
import s from './study.module.css';

const Ctx = createContext(null);
export const useStudy = () => useContext(Ctx);

function Tree({ items, parent, depth, ctx }) {
  const list = items.filter((n) => (n.parent_id || null) === parent).sort((a, b) => (a.kind === b.kind ? a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' }) : a.kind === 'folder' ? -1 : 1));
  return list.map((n) => (
    <div key={n.id}>
      <div className={`${s.node} ${ctx.current === n.id ? s.nodeOn : ''} ${ctx.over === n.id ? s.nodeOver : ''}`} style={{ '--d': depth }}
        draggable onDragStart={(e) => { e.dataTransfer.setData('text/study', String(n.id)); e.dataTransfer.effectAllowed = 'move'; }}
        onDragOver={(e) => { if (n.kind === 'folder') { e.preventDefault(); e.stopPropagation(); ctx.setOver(n.id); } }}
        onDragLeave={() => ctx.setOver(null)}
        onDrop={(e) => { if (n.kind === 'folder') { e.preventDefault(); e.stopPropagation(); ctx.setOver(null); ctx.move(Number(e.dataTransfer.getData('text/study')), n.id); } }}>
        {n.kind === 'folder' ? (
          <button type="button" className={s.nodeMain} onClick={() => ctx.toggle(n.id)} aria-expanded={Boolean(ctx.open[n.id])}>
            <Icon name="folder" size={16} /><span>{n.title}</span>
          </button>
        ) : (
          <Link className={s.nodeMain} href={`/study/notes/${n.id}`} aria-current={ctx.current === n.id ? 'page' : undefined}>
            <Icon name="journal" size={16} /><span>{n.title}</span>{n.cards > 0 && <small>{n.cards}</small>}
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

function Options({ item, folders, onClose, act }) {
  const [name, setName] = useState(item.title);
  const inside = (f) => { let p = f; while (p) { if (p.id === item.id) return true; p = folders.find((x) => x.id === p.parent_id); } return false; };
  return (
    <Dialog title={item.kind === 'folder' ? 'Folder' : 'Note'} onClose={onClose}>
      <form className={s.form} onSubmit={(e) => { e.preventDefault(); act(item, { title: name }); }}>
        <label htmlFor="st-name">Name</label>
        <div className={s.inlineForm}><input id="st-name" value={name} maxLength={200} onChange={(e) => setName(e.target.value)} /><button type="submit" className="btn btn-navy btn-sm">Rename</button></div>
        <label htmlFor="st-move">Folder</label>
        <select id="st-move" value={item.parent_id || ''} onChange={(e) => act(item, { parentId: Number(e.target.value) || null })}>
          <option value="">No folder</option>
          {folders.filter((f) => !inside(f)).map((f) => <option key={f.id} value={f.id}>{f.title}</option>)}
        </select>
      </form>
      <div className={s.dialogFoot}>
        {item.kind === 'note' && <button type="button" className="btn btn-outline btn-sm" onClick={() => act(item, { favorite: !item.favorite })}>{item.favorite ? 'Remove from favorites' : 'Add to favorites'}</button>}
        <button type="button" className={`btn btn-outline btn-sm ${s.danger}`} onClick={() => act(item, { trashed: true })}>{item.kind === 'folder' ? 'Remove folder' : 'Move to trash'}</button>
      </div>
      {item.kind === 'folder' && <p className={s.fine}>Notes inside a removed folder are kept. They move up one level.</p>}
    </Dialog>
  );
}

function NewNote({ onClose, create, importFiles, folder, setPicker }) {
  const file = useRef(null);
  const [paste, setPaste] = useState(null);
  const [busy, setBusy] = useState(false);
  const go = async (body) => { setBusy(true); try { await create(body); } finally { setBusy(false); } };
  return (
    <Dialog title={folder ? `New note in ${folder.title}` : 'New note'} onClose={onClose} wide>
      {paste === null ? (
        <>
          <div className={s.templates}>
            {TEMPLATES.map((t) => (
              <button key={t.id} type="button" disabled={busy} onClick={() => go({ template: t.id, title: t.title })}><Icon name={t.icon} size={20} /><b>{t.name}</b><small>{t.note}</small></button>
            ))}
          </div>
          <div className={s.dialogFoot}>
            <button type="button" className="btn btn-outline btn-sm" onClick={setPicker}><Icon name="school" size={16} /> From the Academy</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setPaste('')}><Icon name="journal" size={16} /> Paste Markdown</button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => file.current.click()}><Icon name="folder" size={16} /> Import files</button>
            <input ref={file} type="file" accept=".md,.markdown,.txt" multiple hidden onChange={(e) => importFiles([...e.target.files])} />
          </div>
          <p className={s.fine}>Imports Markdown (.md) and text files, including Markdown exports from Notion and RemNote.</p>
        </>
      ) : (
        <form className={s.form} onSubmit={(e) => { e.preventDefault(); go({ markdown: paste }); }}>
          <label htmlFor="st-paste">Your Markdown or outline</label>
          <textarea id="st-paste" rows={12} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={'# Asthma\n- Definition: reversible airway narrowing\n- Triggers\n  - Cold air\n  - Exercise'} />
          <div className={s.dialogFoot}><button type="submit" className="btn btn-crimson btn-sm" disabled={busy || !paste.trim()}>Make a note</button><button type="button" className="btn btn-outline btn-sm" onClick={() => setPaste(null)}>Back</button></div>
        </form>
      )}
    </Dialog>
  );
}

export default function Shell({ children }) {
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
  const current = Number(path.match(/\/study\/notes\/(\d+)/)?.[1]) || null;

  const refresh = useCallback(() => api('notes').then((d) => { setNotes(d.notes); setAi(d.ai); }).catch((e) => setErr(e.message)), []);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { try { setOpen(JSON.parse(localStorage.getItem('arkcov-study-open') || '{}')); } catch {} }, []);
  useEffect(() => { setDrawer(false); }, [path]);
  useEffect(() => {
    if (q.trim().length < 2) { setHits(null); return undefined; }
    const t = setTimeout(() => api(`search?q=${encodeURIComponent(q)}`).then((d) => setHits(d.results)).catch(() => setHits([])), 220);
    return () => clearTimeout(t);
  }, [q]);

  const live = useMemo(() => (notes || []).filter((n) => !n.trashed_at), [notes]);
  const trash = (notes || []).filter((n) => n.trashed_at && n.kind === 'note');
  const folders = live.filter((n) => n.kind === 'folder');
  const titles = useMemo(() => [...new Set(live.filter((n) => n.kind === 'note' && n.title !== 'Untitled').map((n) => n.title))], [live]);

  const run = async (fn) => { setErr(''); try { return await fn(); } catch (e) { setErr(e.message); return null; } };
  const toggle = (id) => setOpen((o) => { const n = { ...o, [id]: !o[id] }; try { localStorage.setItem('arkcov-study-open', JSON.stringify(n)); } catch {} return n; });
  const create = useCallback(async (body) => {
    setErr('');
    try {
      const { id } = await api('notes', { method: 'POST', body });
      setDialog(null); await refresh();
      if (body.kind !== 'folder') router.push(`/study/notes/${id}`);
      return id;
    } catch (e) { setErr(e.message); setDialog(null); return null; }
  }, [refresh, router]);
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
      last = (await api('notes', { method: 'POST', body: { markdown: md || '- ', title, parentId: dialog?.folder?.id } })).id;
    }
    setDialog(null); await refresh();
    if (last) router.push(`/study/notes/${last}`);
    if (bad.length) setErr(`Too large to import: ${bad.join(', ')}. Split files over 400 KB.`);
  });

  const openLink = useCallback(async (title) => {
    const n = live.find((x) => x.kind === 'note' && x.title.toLowerCase() === title.toLowerCase());
    if (n) router.push(`/study/notes/${n.id}`); else await create({ title, template: 'blank' });
  }, [live, router, create]);

  const value = useMemo(() => ({ notes: live, titles, folders, ai, refresh, create, openLink, newNote: () => setDialog({ type: 'new' }), guide: () => setDialog({ type: 'guide' }), academy: () => setDialog({ type: 'academy' }) }), [live, titles, ai, refresh, create, openLink]); // eslint-disable-line react-hooks/exhaustive-deps
  const ctx = { current, open, toggle, over, setOver, menu: (n) => setDialog({ type: 'options', item: n }), move: (id, to) => { const n = live.find((x) => x.id === id); if (n && n.id !== to && n.parent_id !== to) act(n, { parentId: to }); } };
  const favs = live.filter((n) => n.favorite);
  const nav = [['/study', 'Today', 'home'], ['/study/review', 'Review', 'quiz'], ['/study/checkup', 'Check-up', 'stethoscope']];

  return (
    <Ctx.Provider value={value}>
      <div className={s.shell}>
        <div className={s.mobileBar}>
          <button type="button" onClick={() => setDrawer(true)}><Icon name="folder" size={18} /> Notes</button>
          <nav aria-label="Study Hall">{nav.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{l}</Link>)}</nav>
        </div>
        {drawer && <button type="button" className={s.shade} onClick={() => setDrawer(false)} aria-label="Close notes" />}
        <aside className={`${s.side} ${drawer ? s.sideOpen : ''}`} aria-label="Study Hall">
          <Link href="/study" className={s.brand}>Study Hall</Link>
          <nav className={s.nav} aria-label="Study Hall pages">
            {nav.map(([h, l, i]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}><Icon name={i} size={17} /> {l}</Link>)}
          </nav>
          <div className={s.search}>
            <label htmlFor="st-search" className="sr-only">Search your notes</label>
            <input id="st-search" type="search" placeholder="Search notes" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className={s.sideHead}>
            <span>Notes</span>
            <button type="button" onClick={() => create({ kind: 'folder' })} aria-label="New folder" title="New folder"><Icon name="folder" size={16} /></button>
            <button type="button" className={s.newBtn} onClick={() => setDialog({ type: 'new' })}><Icon name="pen" size={15} /> New</button>
          </div>
          <div className={s.tree} onDragOver={(e) => e.preventDefault()} onDrop={(e) => ctx.move(Number(e.dataTransfer.getData('text/study')), null)}>
            {hits ? (
              hits.length ? hits.map((h) => <Link key={h.id} href={`/study/notes/${h.id}`} className={s.hit}><b>{h.title}</b>{h.line && <small>{h.line}</small>}</Link>)
                : <p className={s.nodeEmpty}>No notes match “{q.trim()}”.</p>
            ) : (
              <>
                {favs.length > 0 && <><p className={s.treeLabel}>Favorites</p>{favs.map((n) => <Link key={n.id} href={`/study/notes/${n.id}`} className={`${s.node} ${s.fav} ${current === n.id ? s.nodeOn : ''}`}><Icon name="award" size={15} /><span>{n.title}</span></Link>)}<p className={s.treeLabel}>All notes</p></>}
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
          {children}
        </div>
      </div>
      {dialog?.type === 'new' && <NewNote onClose={() => setDialog(null)} create={create} importFiles={importFiles} setPicker={() => setDialog({ type: 'academy' })} />}
      {dialog?.type === 'academy' && <AcademyPicker onClose={() => setDialog(null)} create={create} />}
      {dialog?.type === 'options' && <Options item={dialog.item} folders={folders} act={act} onClose={() => setDialog(null)} />}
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
          <p>“{dialog.item.title}” and the review history of its cards will be erased. This can’t be undone.</p>
          <div className={s.dialogFoot}><button type="button" className="btn btn-crimson btn-sm" onClick={() => run(async () => { await api(`notes/${dialog.item.id}`, { method: 'DELETE' }); await refresh(); setDialog(null); })}>Delete for good</button><button type="button" className="btn btn-outline btn-sm" onClick={() => setDialog({ type: 'trash' })}>Keep it</button></div>
        </Dialog>
      )}
    </Ctx.Provider>
  );
}
