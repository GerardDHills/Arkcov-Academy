import { NextResponse } from 'next/server';
import { handleUpload } from '@vercel/blob/client';
import { sql } from '@/lib/db';
import { getStudent } from '@/lib/study/service';
import { MAX_BYTES } from '@/lib/journal/files';

export const dynamic = 'force-dynamic';
const LIMIT = { free: 5, paid: 300 };

// One-time token so a student's browser can upload an (already encrypted) file
// straight to Blob storage, only into that student's own folder.
export async function POST(request) {
  try {
    const result = await handleUpload({
      body: await request.json(), request,
      onBeforeGenerateToken: async (pathname) => {
        const me = await getStudent();
        if (!me) throw new Error('Please log in.');
        if (!new RegExp(`^journal/${me.id}/[a-z0-9-]{10,60}$`).test(pathname)) throw new Error('Unexpected file location.');
        const [{ n }] = await sql`SELECT COUNT(*)::int AS n FROM study_notes WHERE user_id = ${me.id} AND kind = 'file'`;
        const max = me.paid ? LIMIT.paid : LIMIT.free;
        if (n >= max) throw new Error(me.paid ? `You have ${max} files. Delete some from your trash to add more.` : `The free plan holds ${max} files. A Cadet membership holds ${LIMIT.paid}.`);
        return { allowedContentTypes: ['application/octet-stream'], maximumSizeInBytes: MAX_BYTES + 64, addRandomSuffix: true };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
