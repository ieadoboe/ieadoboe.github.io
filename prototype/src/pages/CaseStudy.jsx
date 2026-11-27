import TiltedCard from '../rb/TiltedCard.jsx';
import BlurText from '../rb/BlurText.jsx';
import FadeContent from '../rb/FadeContent.jsx';
import { ph } from '../data.js';

const screens = [
  ['[Shopper app screen]', '#DCE4FF', '#EEE7FF'],
  ['[Seller app screen]', '#E2F4EC', '#DCE4FF'],
  ['[Driver app screen]', '#EEE7FF', '#E1F0FA']
];

export default function CaseStudy() {
  return (
    <div className="page">
      <div className="wrap">
        <a className="link-strong" href="#work">← All work</a>
        <div className="tags"><span>Product design</span><span>Full-stack</span><span>iOS + Android</span></div>
        <h1 className="display xl"><BlurText text="Townsquare" delay={80} /></h1>
        <p className="lede">A local marketplace connecting shoppers, sellers and drivers, across three mobile apps and a web platform. I designed and built all of it.</p>
        <dl className="facts">
          <div><dt>Role</dt><dd>Full-stack developer and designer</dd></div>
          <div><dt>Timeline</dt><dd>Nov 2025 to Nov 2026</dd></div>
          <div><dt>Platforms</dt><dd>iOS, Android, web</dd></div>
          <div><dt>Stack</dt><dd>[Your stack]</dd></div>
        </dl>
      </div>
      <div className="wrap">
        <div className="screens">
          {screens.map(([l, a, b]) => (
            <TiltedCard key={l} imageSrc={ph(l, a, b, 390, 844)} altText={l} captionText={l} containerHeight="520px" containerWidth="260px" imageHeight="520px" imageWidth="240px" radius={32} rotateAmplitude={10} floating glare={0.4} />
          ))}
        </div>
      </div>
      <article className="prose">
        <FadeContent><section><p className="eyebrow">The problem</p><h2 className="h2 sm">[One sentence on the gap Townsquare fills]</h2><p className="body-muted">[Who the shoppers and sellers are, what was hard before, and why a marketplace with its own delivery made sense.]</p></section></FadeContent>
        <FadeContent><section><p className="eyebrow">Design</p><h2 className="h2 sm">Three apps, one feel</h2><p className="body-muted">[How you kept the shopper, seller and driver apps consistent: shared components, one design system, decisions per audience.]</p></section></FadeContent>
        <FadeContent><section><p className="eyebrow">Build</p><h2 className="h2 sm">Everything, end to end</h2><ul className="body-muted"><li>[Back end and data model]</li><li>[Payments and payouts]</li><li>[Delivery and driver logistics]</li><li>[Admin tooling]</li><li>[Release to the App Store and Google Play]</li></ul></section></FadeContent>
        <FadeContent><section className="card-white"><p className="eyebrow">What I learned</p><p className="quote">[One honest reflection: something you'd do differently next time.]</p></section></FadeContent>
        <div className="cta-row"><a className="btn btn-dark" href="https://townsquar.com">Visit townsquar.com</a><a className="btn btn-light" href="#">App Store</a><a className="btn btn-light" href="#">Google Play</a></div>
      </article>
      <div className="wrap"><a className="next-card" href="#work"><span><small>Next project</small><strong>LLM tools for research data</strong></span><span className="arrow-btn">→</span></a></div>
    </div>
  );
}
