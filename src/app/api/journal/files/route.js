import { sql } from '@/lib/db';
import { json, fail } from '@/lib/classroomApi';
import { getStudent, ownNote } from '@/lib/study/service';
import { detectSubject, isTopic } from '@/lib/study/topics';
import { ownBlob, openFile, removeFile, sniff, readPdf, readPptx } from '@/lib/journal/files';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

// After the browser finishes uploading: read the file's text and file it in the Journal.
export async function POST(req) {
  const me = await getStudent();
  if (!me) return fail('Please log in.', 401);
  const b = await req.json().catch(() => ({}));
  if (!ownBlob(b.url, me.id) || !/^[A-Za-z0-9+/]{43}=$/.test(b.secret || '')) return fail('That upload could not be found. Please try again.');
  const [used] = await sql`SELECT 1 AS x FROM study_files WHERE url = ${b.url}`;
  if (used) return fail('That file is already in your Journal.', 409);
  const drop = async (msg) => { await removeFile(b.url).catch((e) => console.error('Journal file cleanup:', e.message)); return fail(msg, 422); };
  let bytes; let type; let read;
  try {
    bytes = await openFile(b.url, b.secret);
    type = sniff(bytes);
    if (!type) return drop('The Journal takes PDF and PowerPoint (.pptx) files. Older .ppt files need to be saved as .pptx first.');
    read = type === 'pdf' ? await readPdf(bytes) : readPptx(bytes);
  } catch (e) {
    console.error('Journal file:', e.message);
    return drop(e.safe ? e.message : /password/i.test(`${e.name} ${e.message}`) ? 'This PDF is locked with a password. Save a copy without one and try again.' : 'This file could not be opened. It may be damaged. Try exporting it again.');
  }
  const name = String(b.name || 'File').replace(/[\u0000-\u001f]/g, '').slice(0, 250);
  const title = name.replace(/\.(pdf|pptx)$/i, '').replace(/[[\]]/g, '').replace(/_/g, ' ').trim().slice(0, 200) || 'File';
  let parent = null;
  if (b.parentId) { const p = await ownNote(me.id, b.parentId); if (p?.kind === 'folder' && p.area === 'journal' && !p.trashed_at) parent = p; }
  const topic = (parent && isTopic(parent.topic) && parent.topic) || detectSubject(title, read.pages.slice(0, 6).map((p) => p.text).join(' '));
  const [n] = await sql`WITH n AS (
      INSERT INTO study_notes (user_id, parent_id, kind, title, topic, area) VALUES (${me.id}, ${parent?.id || null}, 'file', ${title}, ${topic}, 'journal') RETURNING id
    ) INSERT INTO study_files (note_id, url, secret, name, type, size, pages, scanned)
    SELECT id, ${b.url}, ${b.secret}, ${name}, ${type}, ${bytes.length}, ${JSON.stringify(read.pages)}::jsonb, ${read.scanned} FROM n RETURNING note_id`;
  return json({ id: n.note_id });
}
