'use client';

import { useCallback, useEffect, useState } from 'react';

// The viewer's finished course activities, with an optimistic toggle.
export default function useCourseProgress() {
  const [done, setDone] = useState(null);
  const [me, setMe] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    fetch('/api/courses/progress').then((x) => x.json())
      .then((d) => { if (d.error) setErr(d.error); else { setDone(new Set(d.done)); setMe(d.me); } })
      .catch(() => setErr('Could not load your progress.'));
  }, []);

  const toggle = useCallback(async (key) => {
    const next = !done?.has(key);
    setDone((s) => { const n = new Set(s); if (next) n.add(key); else n.delete(key); return n; });
    const r = await fetch('/api/courses/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, done: next }) }).catch(() => null);
    if (!r || !r.ok) {
      setDone((s) => { const n = new Set(s); if (next) n.delete(key); else n.add(key); return n; });
      setErr('That didn’t save. Check your connection and try again.');
    }
  }, [done]);

  const count = useCallback((prefix) => (done ? [...done].filter((k) => k.startsWith(prefix)).length : 0), [done]);

  return { done, me, err, toggle, count, ready: Boolean(done) };
}
