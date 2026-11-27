import { useState } from 'react';
import Folder from '../rb/Folder.jsx';
import BlurText from '../rb/BlurText.jsx';
import FadeContent from '../rb/FadeContent.jsx';
import { projects } from '../data.js';

const filters = [['all', 'All'], ['product', 'Product'], ['ai', 'AI'], ['research', 'Research']];

export default function Work() {
  const [f, setF] = useState('all');
  const list = f === 'all' ? projects : projects.filter(p => p.cat === f);
  return (
    <div className="wrap page">
      <p className="eyebrow">Work</p>
      <h1 className="display"><BlurText text="Products, tools and research I've built." delay={60} /></h1>
      <p className="lede">Click a folder to peek inside, then open the case study.</p>
      <div className="chips" role="group" aria-label="Filter projects">
        {filters.map(([k, l]) => (
          <button key={k} type="button" className={'chip' + (f === k ? ' on' : '')} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <div className="folder-grid two">
        {list.map((p, i) => (
          <FadeContent key={p.slug} delay={i * 80}>
            <article className="folder-card" style={{ background: p.soft }}>
              <div className="fstage"><Folder items={p.docs} label={p.title} color={p.color} theme="light" /></div>
              <div className="folder-meta"><span>{p.tag}</span><span>{p.year}</span></div>
              <h2 className="h3">{p.title}</h2>
              <p className="body-muted">{p.blurb}</p>
              <a className="link-strong" href={p.href}>Read the case study →</a>
            </article>
          </FadeContent>
        ))}
      </div>
    </div>
  );
}
