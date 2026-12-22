'use client';

import { useEffect, useRef } from 'react';
import Icon from '@/components/Icon';
import s from './study.module.css';

export default function Dialog({ title, onClose, children, wide = false }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; if (!d.open) d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className={`${s.dialog} ${wide ? s.dialogWide : ''}`} aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }} onMouseDown={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className={s.dialogIn}>
        <header><h2>{title}</h2><button type="button" onClick={onClose} aria-label="Close"><Icon name="close" size={18} /></button></header>
        {children}
      </div>
    </dialog>
  );
}
