// Small fetch helper for Study Hall: returns data or throws an Error with a
// message that is safe to show.
export async function api(path, { method = 'GET', body, keepalive } = {}) {
  let r;
  try {
    r = await fetch(path.startsWith('/') ? path : `/api/study/${path}`, { method, keepalive, ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}) });
  } catch {
    const e = new Error('You seem to be offline. Your work is kept here and will save when you reconnect.'); e.offline = true; throw e;
  }
  const v = await r.json().catch(() => ({ error: 'Something went wrong. Please try again.' }));
  if (!r.ok || v.error) { const e = new Error(v.error || 'Something went wrong.'); e.status = r.status; e.conflict = v.conflict; throw e; }
  return v;
}
// Saves still on their way when the student moves to another page.
export const pending = new Map();
