'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { api } from './api';

// "Add to my notes" button for Atlas topics and course sessions.
export default function SaveToNotes({ source, className }) {
  const [state, setState] = useState(null);
  const save = async () => {
    setState('busy');
    try { const { id } = await api('notes', { method: 'POST', body: { source } }); setState({ id }); } catch (e) { setState({ err: e.message }); }
  };
  if (state?.id) return <Link href={`/study/notes/${state.id}`} className={className}><Icon name="check" size={15} /> Saved. Open in Study Hall</Link>;
  return (
    <>
      <button type="button" className={className} onClick={save} disabled={state === 'busy'}><Icon name="pen" size={15} /> {state === 'busy' ? 'Saving…' : 'Add to my notes'}</button>
      {state?.err && <span role="alert"> {state.err}</span>}
    </>
  );
}
