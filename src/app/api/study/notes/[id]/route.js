import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, ownNote, syncCards, topicFor, loadCards, studentModel, cardStatus } from '@/lib/study/service';
import { removeFile } from '@/lib/journal/files';
import { cleanBlocks } from '@/lib/study/outline';
import { allowedIn } from '@/lib/study/topics';

export const dynamic = 'force-dynamic';

const shape = (n) => ({ id: n.id, area: n.area, title: n.title, topic: n.topic, blocks: n.blocks, auto: n.auto_cards, favorite: n.favorite, parentId: n.parent_id, rev: n.rev, trashed: Boolean(n.trashed_at), source: n.source, updatedAt: n.updated_at });

export async function GET(_req, { params }) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const note = await ownNote(me.id, params.id);
  if (!note || note.kind !== 'note') return fail('This note could not be found.', 404);
  const like = `%[[${note.title.replace(/[\\%_]/g, '\\$&')}]]%`;
  const [cards, model, links] = await Promise.all([
    loadCards(me.id, note.id),
    studentModel(me.id),
    sql`SELECT DISTINCT n.id, n.title, n.area FROM study_notes n, jsonb_array_elements(n.blocks) b
      WHERE n.user_id = ${me.id} AND n.id <> ${note.id} AND n.trashed_at IS NULL AND b->>'x' ILIKE ${like} ORDER BY n.title LIMIT 50`,
  ]);
  return json({ note: shape(note), cards: cards.map((c) => cardStatus(c, model)), links });
}

export async function PUT(req, { params }) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const old = await ownNote(me.id, params.id);
  if (!old) return fail('This note could not be found.', 404);
  const b = await req.json().catch(() => ({}));
  const n = { ...old };
  if (typeof b.title === 'string') n.title = b.title.replace(/[[\]]/g, '').trim().slice(0, 200) || 'Untitled';
  if (b.blocks !== undefined && old.kind === 'note') {
    // Another tab or device saved since this one loaded: never overwrite silently.
    if (Number(b.rev) !== old.rev) return json({ error: 'This note changed in another window.', conflict: true }, 409);
    n.blocks = cleanBlocks(b.blocks);
  }
  if (b.topic !== undefined) n.topic = allowedIn(old.area, b.topic) ? b.topic : null;
  if (typeof b.auto === 'boolean') n.auto_cards = b.auto;
  if (typeof b.favorite === 'boolean') n.favorite = b.favorite;
  if (typeof b.trashed === 'boolean') n.trashed_at = b.trashed ? new Date() : null;
  if (b.parentId !== undefined) {
    let p = b.parentId ? await ownNote(me.id, b.parentId) : null;
    if (b.parentId && (!p || p.kind !== 'folder' || p.area !== old.area)) return fail('Pick a folder.');
    n.parent_id = p?.id || null;
    // A folder can't be moved inside itself.
    for (let hops = 0; p && hops < 60; hops++) {
      if (p.id === old.id) return fail('A folder can’t go inside itself.');
      p = p.parent_id ? await ownNote(me.id, p.parent_id) : null;
    }
  }
  if (n.kind === 'note' && !n.topic && b.topic === undefined) n.topic = topicFor(n);
  const bump = b.blocks !== undefined ? 1 : 0;
  const [saved] = await sql`UPDATE study_notes SET title = ${n.title}, topic = ${n.topic}, blocks = ${JSON.stringify(n.blocks)}::jsonb, auto_cards = ${n.auto_cards},
      favorite = ${n.favorite}, trashed_at = ${n.trashed_at ? new Date(n.trashed_at).toISOString() : null}, parent_id = ${n.parent_id}, rev = rev + ${bump}, updated_at = NOW()
    WHERE id = ${old.id} AND rev = ${old.rev} RETURNING *`;
  if (!saved) return json({ error: 'This note changed in another window.', conflict: true }, 409);

  if (old.kind === 'folder' && typeof b.trashed === 'boolean') {
    // Trashing a folder keeps its notes: they move up a level.
    if (b.trashed) await sql`UPDATE study_notes SET parent_id = ${old.parent_id} WHERE parent_id = ${old.id} AND user_id = ${me.id}`;
  }
  // Renaming a note keeps the [[links]] that point to it working.
  if (old.kind !== 'folder' && saved.title !== old.title && old.title !== 'Untitled') {
    const a = `[[${old.title}]]`;
    const others = await sql`SELECT * FROM study_notes WHERE user_id = ${me.id} AND id <> ${old.id} AND kind = 'note' AND strpos(blocks::text, ${JSON.stringify(a).slice(1, -1)}) > 0`;
    for (const o of others) {
      const blocks = o.blocks.map((x) => (x.x.includes(a) ? { ...x, x: x.x.split(a).join(`[[${saved.title}]]`) } : x));
      const [u] = await sql`UPDATE study_notes SET blocks = ${JSON.stringify(blocks)}::jsonb, rev = rev + 1 WHERE id = ${o.id} AND rev = ${o.rev} RETURNING *`;
      if (u) await syncCards(u);
    }
  }
  if (saved.kind !== 'note') return json({ ok: true });
  const count = await syncCards(saved);
  if (b.quick) return json({ ok: true, rev: saved.rev, topic: saved.topic, count });
  const [cards, model] = await Promise.all([loadCards(me.id, saved.id), studentModel(me.id)]);
  return json({ ok: true, rev: saved.rev, topic: saved.topic, title: saved.title, count, cards: cards.map((c) => cardStatus(c, model)) });
}

// Permanent, and only from the trash.
export async function DELETE(_req, { params }) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const note = await ownNote(me.id, params.id);
  if (!note) return fail('This note could not be found.', 404);
  if (!note.trashed_at) return fail('Move the note to the trash first.');
  if (note.kind === 'file') {
    const [f] = await sql`SELECT url FROM study_files WHERE note_id = ${note.id}`;
    try { if (f) await removeFile(f.url); } catch (e) { console.error('Journal file cleanup:', e.message); return fail('The file could not be deleted right now. Please try again.', 502); }
  }
  await sql`DELETE FROM study_notes WHERE id = ${note.id}`;
  return json({ ok: true });
}
