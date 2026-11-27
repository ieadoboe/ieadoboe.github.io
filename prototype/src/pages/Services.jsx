import MagicBento from '../rb/MagicBento.jsx';
import SpotlightCard from '../rb/SpotlightCard.jsx';
import BlurText from '../rb/BlurText.jsx';
import ClickSpark from '../rb/ClickSpark.jsx';
import { services } from './HomeV2.jsx';

const ways = [
  ['Project', 'A fixed scope with a clear finish line, such as an MVP or a redesign.'],
  ['Monthly partner', 'An ongoing block of design and development time each month.'],
  ['Advice session', 'A focused call to review a product, a plan or an AI idea.']
];
const faq = [
  ['How does pricing work?', 'After a free 30-minute call I send a written quote with the scope, timeline and price. No surprises later.'],
  ['How long does a typical project take?', '[Your typical range, for example a few weeks for a prototype and a few months for a full app.]'],
  ['Do you work with clients outside Canada?', "Yes. I'm on Newfoundland time (UTC−3:30) and overlap well with North America and Europe."],
  ['Who owns the code?', 'You do, once the project is paid for. Everything lives in your accounts from day one.']
];

export default function Services() {
  return (
    <div className="wrap page">
      <p className="eyebrow">Services</p>
      <h1 className="display"><BlurText text="I help founders and teams ship products people love." delay={50} /></h1>
      <p className="lede">You work directly with me from the first call to launch day. No account managers, no handovers.</p>
      <div className="section"><MagicBento items={services} theme="light" glowColor="#2340C8" columns={4} rowHeight={200} radius={28} enableStars particleCount={12} /></div>
      <section className="section">
        <h2 className="h2">Ways to work together</h2>
        <div className="three">
          {ways.map(([t, d], i) => (
            <SpotlightCard key={t} className={'way' + (i === 1 ? ' dark' : '')} spotlightColor={i === 1 ? 'rgba(157,176,255,0.25)' : 'rgba(35,64,200,0.12)'}>
              {i === 1 && <span className="tag-solid">Most popular</span>}
              <h3 className="h3">{t}</h3><p>{d}</p><strong className="price">Priced by quote</strong>
            </SpotlightCard>
          ))}
        </div>
      </section>
      <section className="section two-col">
        <h2 className="h2">Questions people ask</h2>
        <div className="faq">
          {faq.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}<span className="chev">+</span></summary><p>{a}</p></details>))}
        </div>
      </section>
      <div className="blue-block"><h2 className="display-sm">Not sure which fits? Let's talk.</h2><ClickSpark className="spark" sparkColor="#fff"><a className="btn btn-white" href="#contact">Book a free 30-min call</a></ClickSpark></div>
    </div>
  );
}
