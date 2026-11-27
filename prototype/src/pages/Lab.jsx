import SpotlightCard from '../rb/SpotlightCard.jsx';
import BlurText from '../rb/BlurText.jsx';
import FadeContent from '../rb/FadeContent.jsx';

const notes = [
  ['Solving PDEs numerically', 'Scientific computing', 'green'],
  ["A beginner's guide to the DRAC clusters", 'Scientific computing', 'green'],
  ['Fault detection in induction motors', 'AI', 'blue'],
  ['Building my personal website', 'Building in public', 'purple']
];

export default function Lab() {
  return (
    <div className="wrap page">
      <p className="eyebrow">Lab</p>
      <h1 className="display"><BlurText text="Notes, experiments and things I'm figuring out." delay={50} /></h1>
      <p className="lede">Written for future me, shared in case it helps you too.</p>
      <SpotlightCard className="feature" spotlightColor="rgba(157,176,255,0.25)">
        <div className="feature-cover">[Cover image]</div>
        <div className="feature-copy"><span className="tag-solid">Featured note</span><h2 className="h2 sm light">What is MCP, and why should product teams care?</h2><p>A plain-language guide to the Model Context Protocol.</p><a className="link-light" href="#">Read the note →</a></div>
      </SpotlightCard>
      <ul className="note-list">
        {notes.map(([t, tag, c], i) => (
          <FadeContent key={t} delay={i * 60}><li><a href="#"><span className="note-title">{t}</span><span className={'tag tag-' + c}>{tag}</span></a></li></FadeContent>
        ))}
      </ul>
      <div className="subscribe">
        <div><strong className="h3">Get new notes by email</strong><p className="body-muted">One email when something new goes up. No spam.</p></div>
        <form onSubmit={e => e.preventDefault()}><label className="sr" htmlFor="sub">Email address</label><input id="sub" type="email" placeholder="you@example.com" /><button className="btn btn-blue" type="submit">Subscribe</button></form>
      </div>
    </div>
  );
}
