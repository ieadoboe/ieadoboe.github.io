import { useRef, useState } from 'react';
import './BizCard.css';

const qr = Array.from({ length: 81 }, (_, i) => ((i * 37 + (i % 7) * 11) % 5 < 2) || [0, 1, 2, 9, 11, 18, 19, 20, 6, 7, 8, 15, 17, 24, 25, 26, 54, 55, 56, 63, 65, 72, 73, 74].includes(i));

export default function BizCard() {
  const ref = useRef(null);
  const [flip, setFlip] = useState(false);
  const move = e => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    ref.current.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    ref.current.style.setProperty('--ry', `${(x - 0.5) * 18}deg`);
    ref.current.style.setProperty('--mx', `${x * 100}%`);
    ref.current.style.setProperty('--my', `${y * 100}%`);
  };
  const leave = () => { ref.current.style.setProperty('--rx', '0deg'); ref.current.style.setProperty('--ry', '0deg'); };
  return (
    <div className="bc-wrap">
      <span className="bc-under one" /><span className="bc-under two" />
      <button ref={ref} className={`bc${flip ? ' flipped' : ''}`} onPointerMove={move} onPointerLeave={leave} onClick={() => setFlip(!flip)} aria-label="Business card, click to flip">
        <div className="bc-inner">
          <div className="bc-face bc-front">
            <div className="bc-top"><span className="bc-mark">IA</span><span className="bc-loc">St. John’s, NL · Remote</span></div>
            <div className="bc-name"><strong>Isaac Edem Adoboe</strong><span>Designer-minded full-stack developer</span></div>
            <div className="bc-tags">{['Product design', 'Web & mobile', 'AI features'].map(t => <i key={t}>{t}</i>)}</div>
            <span className="bc-hint">Tap to flip ↻</span>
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
      </button>
    </div>
  );
}
