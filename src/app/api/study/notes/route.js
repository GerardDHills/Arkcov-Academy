import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, ownNote, syncCards } from '@/lib/study/service';
import { academyNote } from '@/lib/study/academy';
import { TEMPLATES, CLASS_TEMPLATES } from '@/lib/study/templates';
import { parseMarkdown, cleanBlocks, block } from '@/lib/study/outline';
import { detectTopic, detectSubject, allowedIn } from '@/lib/study/topics';

export const dynamic = 'force-dynamic';

// The student's notes and folders (without their text), for the sidebar.
export async function GET(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const area = new URL(req.url).searchParams.get('area') === 'journal' ? 'journal' : 'study';
  const notes = await sql`SELECT n.id, n.parent_id, n.kind, n.title, n.topic, n.favorite, n.trashed_at, n.updated_at,
      (SELECT COUNT(*)::int FROM study_cards c WHERE c.note_id = n.id AND c.active) AS cards,
      (SELECT f.type FROM study_files f WHERE f.note_id = n.id) AS file_type, n.source
    FROM study_notes n WHERE n.user_id = ${me.id} AND n.area = ${area} ORDER BY n.kind, LOWER(n.title), n.id`;
  return json({ notes, ai: Boolean(process.env.ANTHROPIC_API_KEY) && me.paid });
}

// New note: blank, from a template, from pasted Markdown, or from the Academy.
export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  const [{ n }] = await sql`SELECT COUNT(*)::int AS n FROM study_notes WHERE user_id = ${me.id}`;
  if (n >= 3000) return fail('You have reached 3,000 notes. Empty your trash to make room.');
  const kind = b.kind === 'folder' ? 'folder' : 'note';
  const area = b.area === 'journal' ? 'journal' : 'study';
  const guess = area === 'journal' ? detectSubject : detectTopic;
  let parent = null;
  let folderTopic = null;
  if (b.parentId) {
    const p = await ownNote(me.id, b.parentId);
    if (p?.kind === 'folder' && p.area === area && !p.trashed_at) { parent = p.id; folderTopic = p.topic; }
  }
  let title = String(b.title || '').trim().slice(0, 200);
  let topic = allowedIn(area, b.topic) ? b.topic : folderTopic; // a class folder passes its subject down
  let blocks = [];
  let source = null;
  if (kind === 'note') {
    if (b.source && area === 'study') {
      const made = await academyNote(me.id, b.source);
      if (!made) return fail('That material is not available. Finish the case first, then add it to your notes.', 404);
      ({ blocks, topic } = made);
      title = made.title.slice(0, 200);
      source = String(b.source).slice(0, 120);
    } else if (b.markdown) {
      blocks = parseMarkdown(String(b.markdown).slice(0, 400000));
      if (!title && blocks[0]?.t === 'h1') { title = blocks[0].x.slice(0, 200); blocks = blocks.slice(1); }
      topic ||= guess(title, blocks.map((x) => x.x).join(' '));
    } else {
      const t = (area === 'journal' ? CLASS_TEMPLATES : TEMPLATES).find((x) => x.id === b.template);
      if (t && t.id !== 'blank') {
        blocks = t.md.split('\n').map((l) => (l.startsWith('## ') ? block(l.slice(3), 0, 'h2') : block(l.replace(/^- /, ''), 0)));
      } else blocks = [block('')];
      topic ||= guess(title);
    }
    if (b.about && area === 'journal') {
      // Notes taken on an uploaded file link back to it.
      const f = await ownNote(me.id, b.about);
      if (f?.kind === 'file') blocks = [block(`From [[${f.title}]]`, 0, 'p'), ...blocks];
    }
    blocks = cleanBlocks(blocks);
    if (!blocks.length) blocks = [block('')];
  }
  const [note] = await sql`INSERT INTO study_notes (user_id, parent_id, kind, title, topic, blocks, source, area)
    VALUES (${me.id}, ${parent}, ${kind}, ${title || (kind === 'folder' ? 'New folder' : 'Untitled')}, ${topic}, ${JSON.stringify(blocks)}::jsonb, ${source}, ${area}) RETURNING *`;
  if (kind === 'note') await syncCards(note);
  return json({ id: note.id });
}
