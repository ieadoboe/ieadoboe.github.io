import { useEffect, useMemo } from 'react';
import CircularGallery from '../rb/CircularGallery.jsx';
import './ProjectGallery.css';

// Placeholder slide: a coloured PNG with a label. Swap for real screenshots later.
const shot = (label, color, i) => {
  const c = document.createElement('canvas');
  c.width = 800; c.height = 1000;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 800, 1000);
  g.addColorStop(0, color); g.addColorStop(1, i % 2 ? '#14141F' : '#FFFFFF');
  x.fillStyle = g; x.fillRect(0, 0, 800, 1000);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.arc(400, 440, 200, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#fff'; x.textAlign = 'center';
  x.font = '800 54px "Gilroy", "Plus Jakarta Sans", sans-serif'; x.fillText(label, 400, 460);
  x.font = '600 30px "Gilroy", "Plus Jakarta Sans", sans-serif'; x.fillText('[Screenshot]', 400, 520);
  return c.toDataURL('image/png');
};

export default function ProjectGallery({ project, onClose }) {
  const { title, tag, color, docs, href } = project;
  const items = useMemo(
    () => [...docs, ['Overview', ''], ['Outcome', '']].map(([t, d], i) => ({ image: shot(t, color, i), text: t, description: d })),
    [project]
  );
  useEffect(() => {
    const key = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div className="pg" role="dialog" aria-modal="true" aria-label={`${title} gallery`} style={{ '--c': color }}>
      <div className="pg-bar">
        <div><span className="pg-tag">{tag}</span><h3>{title}</h3></div>
        <div className="pg-actions">
          <a className="pg-link" href={href} onClick={onClose}>View project ↗</a>
          <button className="pg-close" onClick={onClose} aria-label="Close gallery">✕</button>
        </div>
      </div>
      <div className="pg-stage">
        <CircularGallery items={items} bend={2.4} textColor="#ffffff" borderRadius={0.06} font='800 28px "Plus Jakarta Sans"' scrollEase={0.06} />
      </div>
      <p className="pg-hint">Drag or scroll to browse · click a slide to open it · Esc to close</p>
    </div>
  );
}
