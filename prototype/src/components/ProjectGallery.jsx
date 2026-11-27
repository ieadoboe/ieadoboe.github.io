import { useEffect, useState } from 'react';
import './ProjectGallery.css';

export default function ProjectGallery({ project, onClose }) {
  const { title, tag, color, docs, href } = project;
  const pages = [...docs, ['Overview', '[What the project is and who it’s for]'], ['Outcome', '[What shipped and what changed]']];
  const [idx, setIdx] = useState(0);
  const go = d => setIdx(i => Math.min(pages.length - 1, Math.max(0, i + d)));
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="pg" role="dialog" aria-modal="true" aria-label={`${title} gallery`} style={{ '--c': color }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="pg-bar">
        <div><span className="pg-tag">{tag}</span><h3>{title}</h3></div>
        <div className="pg-actions">
          <a className="pg-link" href={href} onClick={onClose}>View project ↗</a>
          <button className="pg-close" onClick={onClose} aria-label="Close gallery">✕</button>
        </div>
      </div>

      <div className="pg-stage">
        {pages.map(([t, d], i) => {
          const o = i - idx;
          return (
            <article
              key={t}
              className={`pg-page${o === 0 ? ' on' : ''}`}
              style={{ '--o': o, '--a': Math.abs(o), zIndex: 10 - Math.abs(o) }}
              aria-hidden={o !== 0}
              onClick={() => o !== 0 && setIdx(i)}
            >
              <span className="pg-num">{String(i + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}</span>
              <h4>{t}</h4>
              <p>{d}</p>
              <div className="pg-shot">[Screenshot]</div>
              <i /><i /><i className="short" />
            </article>
          );
        })}
        <button className="pg-arrow prev" onClick={() => go(-1)} disabled={idx === 0} aria-label="Previous section">←</button>
        <button className="pg-arrow next" onClick={() => go(1)} disabled={idx === pages.length - 1} aria-label="Next section">→</button>
      </div>

      <div className="pg-dots">
        {pages.map(([t], i) => <button key={t} className={i === idx ? 'on' : ''} onClick={() => setIdx(i)} aria-label={t} />)}
      </div>
    </div>
  );
}
