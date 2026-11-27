import { useRef, useState } from 'react';
import './BizCard.css';

const qr = Array.from({ length: 81 }, (_, i) => ((i * 37 + (i % 7) * 11) % 5 < 2) || [0, 1, 2, 9, 11, 18, 19, 20, 6, 7, 8, 15, 17, 24, 25, 26, 54, 55, 56, 63, 65, 72, 73, 74].includes(i));

export default function BizCard() {
  const ref = useRef(null);
  const [flip, setFlip] = useState(false);
  const set = (k, v) => ref.current.style.setProperty(k, v);
  const move = e => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    set('--rx', `${(0.5 - y) * 8}deg`); set('--ry', `${(x - 0.5) * 10}deg`);
    set('--mx', `${x * 100}%`); set('--my', `${y * 100}%`);
  };
  const leave = () => { set('--rx', '0deg'); set('--ry', '0deg'); };
  const toggle = () => setFlip(f => !f);
  return (
    <div className="bc-wrap">
      <span className="bc-under one" /><span className="bc-under two" />
      <div ref={ref} className={`bc${flip ? ' flipped' : ''}`} role="button" tabIndex={0} aria-pressed={flip} aria-label="Business card, click to flip"
        onPointerMove={move} onPointerLeave={leave} onClick={toggle} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle())}>
        <div className="bc-inner">
          <div className="bc-face bc-front">
            <div className="bc-top">
              <span className="bc-mark">IA</span>
              <div className="bc-who"><strong>Isaac Edem Adoboe</strong><span>Designer-minded full-stack developer</span></div>
              <span className="bc-loc">St. John’s, NL · Remote<em>Tap to flip ↻</em></span>
            </div>
            <p className="bc-pill"><i /> Available worldwide · taking projects for 2027</p>
            <h1>I design and build web & mobile products <mark>with AI built in.</mark></h1>
            <p className="bc-lede">I’ve designed and shipped three mobile apps and a web platform end to end, and built LLM-powered tools for a university research centre. Trained as a scientist, I bring a researcher’s habits to product work: test the assumptions, then measure what ships.</p>
            <span className="bc-stripe" />
          </div>
          <div className="bc-face bc-back">
            <div className="bc-rows">
              <p><b>Email</b>[your email]</p>
              <p><b>Web</b>[yourdomain].com</p>
              <p><b>GitHub</b>@ieadoboe</p>
              <p><b>LinkedIn</b>/in/isaacedemadoboe</p>
              <span className="bc-avail"><i /> Taking projects for 2027</span>
            </div>
            <div className="bc-qr" aria-hidden="true">{qr.map((on, i) => <i key={i} className={on ? 'on' : ''} />)}</div>
          </div>
        </div>
        <span className="bc-shine" />
      </div>
    </div>
  );
}
