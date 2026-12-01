import { diagramBySlug } from '@/lib/diagrams';
import f from './figure.module.css';

// A teaching diagram with its caption and source credit. Opens full size in a new tab.
export default function Figure({ slug }) {
  const d = diagramBySlug(slug);
  if (!d) return null;
  return (
    <figure className={f.figure}>
      <a href={d.src} target="_blank" rel="noreferrer" aria-label={`Open “${d.title}” full size`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={d.src} alt={d.alt} loading="lazy" />
      </a>
      <figcaption><b>{d.title}</b><span>{d.credit}</span></figcaption>
    </figure>
  );
}
