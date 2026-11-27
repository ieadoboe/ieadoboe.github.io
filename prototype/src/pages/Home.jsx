import { useEffect, useState } from 'react';
import Topography from '../rb/Topography.jsx';
import BlurText from '../rb/BlurText.jsx';
import RotatingText from '../rb/RotatingText.jsx';
import Lanyard from '../rb/Lanyard.jsx';
import LogoLoop from '../rb/LogoLoop.jsx';
import Folder from '../rb/Folder.jsx';
import MagicBento from '../rb/MagicBento.jsx';
import Stepper, { Step } from '../rb/Stepper.jsx';
import Grainient from '../rb/Grainient.jsx';
import ClickSpark from '../rb/ClickSpark.jsx';
import { makeBadge, makeStrap } from '../components/badge.js';
import { projects, orgs } from '../data.js';

export const services = [
  { label: '01', title: 'Products, designed and built', description: 'Web and mobile apps end to end: UX, UI, front end, back end, payments and launch.', colSpan: 2, rowSpan: 2, visual: (
    <svg viewBox="0 0 320 150" width="100%" height="100%" fill="none"><rect x="20" y="14" width="200" height="124" rx="12" stroke="#2340C8" strokeOpacity=".5" strokeWidth="2"/><rect x="34" y="34" width="80" height="10" rx="5" fill="#2340C8" fillOpacity=".5"/><rect x="34" y="54" width="170" height="60" rx="8" fill="#E6ECFF"/><rect x="236" y="30" width="64" height="112" rx="14" stroke="#2340C8" strokeWidth="2" fill="#fff"/><rect x="246" y="46" width="44" height="30" rx="6" fill="#2340C8" fillOpacity=".8"/><rect x="246" y="84" width="44" height="6" rx="3" fill="#2340C8" fillOpacity=".35"/><rect x="246" y="96" width="30" height="6" rx="3" fill="#2340C8" fillOpacity=".35"/></svg>
  ) },
  { label: '02', title: 'AI features that hold up', description: 'Assistants, search over your documents and automations, tested on real use.' },
  { label: '03', title: 'Data that makes sense', description: 'Models, pipelines and dashboards for scientific or operational data.' },
  { label: 'Pricing', title: 'Every project starts with a free call', description: 'Then a clear written quote with scope and timeline.', colSpan: 2 }
];

export default function Home() {
  const [badge, setBadge] = useState(null);
  useEffect(() => {
    document.fonts.ready.then(() => setBadge({ front: makeBadge(), strap: makeStrap() }));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-bg"><Topography lightMode color="#2340C8" opacity={0.55} lineCount={26} tilt={38} speed={0.2} /></div>
        <div className="hero-fade" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="badge-pill"><span className="pulse-dot" />Taking on new projects for 2027</p>
            <h1 className="display">
              <BlurText text="Hi, I'm Isaac." delay={90} />
              <BlurText text="I design & build" delay={90} />
              <span className="rot-line">
                <RotatingText
                  texts={['web apps', 'mobile apps', 'AI features']}
                  rotationInterval={2400}
                  staggerDuration={0.02}
                  mainClassName="rot-main"
                />
              </span>
            </h1>
            <p className="lede">A developer who designs, with AI built into products from day one. Based in St. John's, Newfoundland, trained as a scientist, and happiest turning messy ideas into apps people enjoy.</p>
            <div className="cta-row">
              <ClickSpark className="spark" sparkColor="#2340C8"><a className="btn btn-dark" href="#work">See my work →</a></ClickSpark>
              <a className="btn btn-light" href="#contact">Book a free call</a>
            </div>
          </div>
          <div className="hero-lanyard">
            {badge && (
              <Lanyard frontImage={badge.front} backImage={badge.front} strapImage={badge.strap} strapColor="#2340C8" finish="glossy" size={0.7} anchor="center" />
            )}
          </div>
        </div>
      </section>

      <section className="logos">
        <p className="muted center">Places I've built things for</p>
        <LogoLoop
          logos={orgs.map(o => ({ node: <span className="org">{o}</span>, title: o }))}
          speed={60}
          gap={64}
          logoHeight={34}
          fadeOut
          pauseOnHover
          ariaLabel="Organisations"
        />
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div><p className="eyebrow">Selected work</p><h2 className="h2">Open a folder</h2></div>
          <a className="link-strong" href="#work">All projects →</a>
        </div>
        <div className="folder-grid two">
          {projects.map(p => (
            <article key={p.slug} className="folder-card" style={{ background: p.soft }}>
              <div className="fstage">
                <Folder items={p.docs} label={p.title} color={p.color} theme="light" size={1} />
              </div>
              <div className="folder-meta"><span>{p.tag}</span><span>{p.year}</span></div>
              <h3 className="h3">{p.title}</h3>
              <p className="body-muted">{p.blurb}</p>
              <a className="link-strong" href={p.href}>Read the case study →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><div><p className="eyebrow">How I can help</p><h2 className="h2">From first sketch to the App Store</h2></div></div>
        <MagicBento items={services} theme="light" glowColor="#2340C8" columns={4} rowHeight={190} radius={28} enableStars particleCount={12} enableTilt={false} />
      </section>

      <section className="wrap section">
        <div className="section-head"><div><p className="eyebrow">How we'll work</p><h2 className="h2">Four simple steps</h2></div></div>
        <div className="stepper-wrap"><Stepper theme="light" accentColor="#2340C8" nextButtonText="Next step" completeButtonText="Let's talk" completedContent={<div className="step-body"><h3 className="h3">Ready when you are.</h3><a className="btn btn-dark" href="#contact">Book a free call</a></div>}>
          <Step><div className="step-body"><h3 className="h3">1. Get to know it</h3><p className="body-muted">Your goals, your users, and what success looks like.</p></div></Step>
          <Step><div className="step-body"><h3 className="h3">2. Design it</h3><p className="body-muted">Clickable screens you can try before any code is written.</p></div></Step>
          <Step><div className="step-body"><h3 className="h3">3. Build it</h3><p className="body-muted">Weekly updates you can tap through on your own phone.</p></div></Step>
          <Step><div className="step-body"><h3 className="h3">4. Launch it</h3><p className="body-muted">Release, handover and support while real users arrive.</p></div></Step>
        </Stepper></div>
      </section>

      <section className="wrap section">
        <div className="cta-block">
          <Grainient colors={['#1B2FA8', '#2340C8', '#5B6BEA', '#3A8FD9']} grainAmount={0.06} className="cta-bg" />
          <div className="cta-inner">
            <h2 className="display-sm">Got an idea? Let's make it real.</h2>
            <p className="lede light">Tell me what you're building. I'll reply within a day with questions and next steps.</p>
            <div className="cta-row center">
              <ClickSpark className="spark" sparkColor="#FFFFFF"><a className="btn btn-white" href="#contact">Book a free 30-min call</a></ClickSpark>
              <a className="btn btn-ghost" href="#contact">Send an email</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
