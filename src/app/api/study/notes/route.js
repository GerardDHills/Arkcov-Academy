import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, ownNote, syncCards } from '@/lib/study/service';
import { academyNote } from '@/lib/study/academy';
import { TEMPLATES } from '@/lib/study/templates';
import { parseMarkdown, cleanBlocks, block } from '@/lib/study/outline';
import { detectTopic, isTopic } from '@/lib/study/topics';

export const dynamic = 'force-dynamic';

// The student's notes and folders (without their text), for the sidebar.
export async function GET() {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const notes = await sql`SELECT n.id, n.parent_id, n.kind, n.title, n.topic, n.favorite, n.trashed_at, n.updated_at,
      (SELECT COUNT(*)::int FROM study_cards c WHERE c.note_id = n.id AND c.active) AS cards
    FROM study_notes n WHERE n.user_id = ${me.id} ORDER BY n.kind, LOWER(n.title), n.id`;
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
  let parent = null;
  if (b.parentId) {
    const p = await ownNote(me.id, b.parentId);
    if (p?.kind === 'folder' && !p.trashed_at) parent = p.id;
  }
  let title = String(b.title || '').trim().slice(0, 200);
  let topic = isTopic(b.topic) ? b.topic : null;
  let blocks = [];
  let source = null;
  if (kind === 'note') {
    if (b.source) {
      const made = await academyNote(me.id, b.source);
      if (!made) return fail('That material is not available. Finish the case first, then add it to your notes.', 404);
      ({ blocks, topic } = made);
      title = made.title.slice(0, 200);
      source = String(b.source).slice(0, 120);
    } else if (b.markdown) {
      blocks = parseMarkdown(String(b.markdown).slice(0, 400000));
      if (!title && blocks[0]?.t === 'h1') { title = blocks[0].x.slice(0, 200); blocks = blocks.slice(1); }
      topic ||= detectTopic(title, blocks.map((x) => x.x).join(' '));
    } else {
      const t = TEMPLATES.find((x) => x.id === b.template);
      if (t && t.id !== 'blank') {
        blocks = t.md.split('\n').map((l) => (l.startsWith('## ') ? block(l.slice(3), 0, 'h2') : block(l.replace(/^- /, ''), 0)));
      } else blocks = [block('')];
      topic ||= detectTopic(title);
    }
    blocks = cleanBlocks(blocks);
    if (!blocks.length) blocks = [block('')];
  }
  const [note] = await sql`INSERT INTO study_notes (user_id, parent_id, kind, title, topic, blocks, source)
    VALUES (${me.id}, ${parent}, ${kind}, ${title || (kind === 'folder' ? 'New folder' : 'Untitled')}, ${topic}, ${JSON.stringify(blocks)}::jsonb, ${source}) RETURNING *`;
  if (kind === 'note') await syncCards(note);
  return json({ id: note.id });
}
