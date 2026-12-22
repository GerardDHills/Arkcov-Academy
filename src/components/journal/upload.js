// Encrypts a file in the browser, sends it to storage, then asks the server to read it.
import { upload } from '@vercel/blob/client';
import { api } from '@/components/study/api';

export const ACCEPT = '.pdf,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation';
const MAX = 25 * 1024 * 1024;
const b64 = (u) => btoa(String.fromCharCode(...u));

export async function uploadFile(file, parentId, set = () => {}) {
  if (/\.ppt$/i.test(file.name)) throw new Error('This is an older PowerPoint file. Open it, choose Save As, pick .pptx, and upload that.');
  if (!/\.(pdf|pptx)$/i.test(file.name)) throw new Error('The Journal takes PDF and PowerPoint (.pptx) files.');
  if (file.size > MAX) throw new Error(`This file is ${Math.round(file.size / 1048576)} MB. The limit is 25 MB.`);
  if (!file.size) throw new Error('This file is empty.');
  set({ step: 'Getting ready', pct: 4 });
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
  const sealed = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await file.arrayBuffer());
  const me = await fetch('/api/auth/me').then((r) => r.json()).catch(() => null);
  if (!me?.user?.id) throw new Error('Please log in again to upload.');
  // No live percentage: the storage library streams the upload for that, and streaming
  // fails on school networks that filter traffic. A plain upload works everywhere.
  set({ step: 'Uploading', pct: 45, moving: true });
  let blob;
  try {
    blob = await upload(`journal/${me.user.id}/${crypto.randomUUID()}`, new Blob([iv, sealed], { type: 'application/octet-stream' }), {
      access: 'public', handleUploadUrl: '/api/journal/upload', contentType: 'application/octet-stream',
    });
  } catch (e) {
    // The storage library hides the server's reason, so ask for it in plain words.
    const r = await fetch('/api/journal/upload', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'blob.generate-client-token', payload: { pathname: `journal/${me.user.id}/${crypto.randomUUID()}`, callbackUrl: `${window.location.origin}/api/journal/upload`, clientPayload: null, multipart: false } }) }).then((x) => x.json()).catch(() => null);
    throw new Error(r?.error && !/token|blob/i.test(r.error) ? r.error : 'The upload didn’t finish. Check your connection and try again.');
  }
  set({ step: 'Reading the file', pct: 88 });
  const v = await api('/api/journal/files', { method: 'POST', body: { url: blob.url, secret: b64(raw), name: file.name, parentId } });
  return v.id;
}

// Download and unlock a file for its owner. Returns a private in-browser address.
export async function unlock({ url, secret, type }) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('The file could not be downloaded. Please try again.');
  const buf = new Uint8Array(await r.arrayBuffer());
  const key = await crypto.subtle.importKey('raw', Uint8Array.from(atob(secret), (c) => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
  const open = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12));
  return URL.createObjectURL(new Blob([open], { type: type === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.presentationml.presentation' }));
}
