'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { api } from '@/components/study/api';
import r from '@/components/classroom/room.module.css';
import s from './journal.module.css';

// What the cadet has already written in this session.
export function useSessionEntries(session) {
  const [map, setMap] = useState(null);
  useEffect(() => { if (session) api(`/api/journal/healers?session=${encodeURIComponent(session)}`).then((d) => setMap(d.entries)).catch(() => setMap({})); }, [session]);
  const put = useCallback((k, v) => setMap((m) => ({ ...m, [k]: v })), []);
  return { map, put };
}

// Writing space inside a course activity. Saves to the Healer's Journal.
export default function HealersBox({ k, entries, onSaved }) {
  const saved = entries.map?.[k];
  const [text, setText] = useState(null);
  const [state, setState] = useState('');
  const value = text ?? saved ?? '';
  const save = async () => {
    setState('saving');
    try { await api('/api/journal/healers', { method: 'POST', body: { key: k, body: value } }); entries.put(k, value.trim()); setText(null); setState('saved'); onSaved?.(); } catch (e) { setState(e.message); }
  };
  const changed = text !== null && text.trim() !== (saved || '');
  return (
    <div className={s.box}>
      <label htmlFor={`hj-${k}`}><Icon name="pen" size={15} /> Healer’s Journal</label>
      <textarea id={`hj-${k}`} rows={4} value={value} maxLength={8000} disabled={!entries.map} onChange={(e) => { setText(e.target.value); setState(''); }} placeholder="Write your answer in your own words…" />
      <div>
        <button type="button" className={`${r.btn} ${r.small}`} onClick={save} disabled={!value.trim() || !changed || state === 'saving'}>{state === 'saving' ? 'Saving…' : saved ? 'Update entry' : 'Save to my journal'}</button>
        <span role="status">{state === 'saved' || (saved && !changed) ? <>Saved. <Link href="/journal/healers">Open your Healer’s Journal</Link></> : state && state !== 'saving' ? state : ''}</span>
      </div>
    </div>
  );
}
