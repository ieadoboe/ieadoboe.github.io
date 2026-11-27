import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  SmartPhone01Icon, PaintBoardIcon, SourceCodeIcon, AiBrain01Icon, ChartLineData01Icon, TestTube01Icon,
  DatabaseIcon, Task01Icon, Home01Icon, ArrowUpRight01Icon, Mail01Icon, UserIcon, PencilEdit01Icon,
  Cursor01Icon, Github01Icon, Linkedin01Icon, NewTwitterIcon, Add01Icon, Notebook01Icon, Calendar03Icon
} from '@hugeicons/core-free-icons';
import Grainient from '../rb/Grainient.jsx';
import BizCard from '../components/BizCard.jsx';
import { StaggeredMenu } from '../rb/StaggeredMenu';
import FlowingMenu from '../rb/FlowingMenu.jsx';
import { ph } from '../data.js';
import './home.css';
import './home2.css';

const PAL = ['#4AA8FF', '#FF7A59', '#3DD6A3', '#7B5CFF', '#FFC93C', '#FF7AC6'];
const I = ({ icon, size = 18, ...p }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.6} {...p} />;
const Arrow = ({ size = 16 }) => <I icon={ArrowUpRight01Icon} size={size} />;
const go = id => e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

const avatar = ph('IA', '#C9D3FF', '#E9E2FF', 200, 200);
const socials = [
  [Github01Icon, 'https://github.com/ieadoboe', 'GitHub'],
  [Linkedin01Icon, 'https://www.linkedin.com/in/isaacedemadoboe', 'LinkedIn'],
  [NewTwitterIcon, 'https://twitter.com/ieadoboe', 'X']
];
const orgs = [['Townsquare', '#4AA8FF'], ['CAIR', '#3DD6A3'], ['Memorial', '#7B5CFF'], ['Newmont', '#FF7A59'], ['VRA', '#FFC93C']];

const work = [
  ['Case study', 'Townsquare', 'Local marketplace: three mobile apps and a web platform, designed and built end to end.', '2025–26', '#4AA8FF', '#townsquare', [['Shopper app', 'Browse, order, track'], ['Seller app', 'Listings and payouts'], ['Web platform', 'townsquar.com']]],
  ['AI · LLM apps', 'LLM tools at CAIR', 'LLM-powered apps for a university research data centre.', '2026', '#3DD6A3', '#work', [['Chat interface', '[Screenshot]'], ['Retrieval', '[How it works]'], ['Architecture', '[Diagram]']]],
  ['Machine learning', 'Surrogate models', 'Four ML surrogates standing in for costly simulations.', '[Year]', '#7B5CFF', '#work', [['Model comparison', '4 surrogates'], ['Convergence', '[Plot]'], ['Pipeline', '[Diagram]']]],
  ['Climate research', 'Heatwave storylines', 'MSc research: a catalogue of extreme heat and worse-case versions.', '2025–27', '#FF7A59', '#work', [['Catalogue', 'Historical events'], ['Storylines', '[Chart]'], ['Maps', '[Figure]']]],
  ['AI tooling', 'AI code completion', '[One-line summary of the project.]', '[Year]', '#FFC93C', '#work', [['Demo', '[GIF]'], ['Model', '[Details]'], ['Results', '[Chart]']]]
];
const skills = [
  [SmartPhone01Icon, 'Mobile & Web App Design + Build', 'Designing and building apps people enjoy using, from first sketch to the store listing.'],
  [PaintBoardIcon, 'Product & UI/UX Design', 'User flows, wireframes, design systems and polished interfaces in Figma.'],
  [SourceCodeIcon, 'Full-Stack Development', 'TypeScript, React, Next.js, React Native and Postgres, deployed and maintained.'],
  [AiBrain01Icon, 'AI Features & LLM Apps', 'Retrieval, chat, agents and automations built into real products, not bolted on.'],
  [ChartLineData01Icon, 'Data & Machine Learning', 'Models, pipelines and dashboards in Python and PyTorch, from data cleaning to deployment.'],
  [TestTube01Icon, 'Research & Scientific Computing', 'HPC, simulation and careful experiments: the habits behind decisions that hold up.'],
  [DatabaseIcon, 'Backend & Databases', 'APIs, auth, payments and data models that stay fast as products grow.'],
  [Task01Icon, 'Project Management', 'Scoping, planning and steady delivery, with clear updates along the way.']
];

const SHORT = ['Apps', 'UI/UX', 'Full-stack', 'AI & LLMs', 'Data & ML', 'Research', 'Backend', 'Delivery'];

const TAGS = [
  '✦✦✦ React Native ✦ Next.js ✦ App Store ✦ Prototypes ✦✦✦',
  '✦✦✦ Figma ✦ User flows ✦ Design systems ✦ Usability ✦✦✦',
  '✦✦✦ TypeScript ✦ React ✦ Node ✦ Postgres ✦ APIs ✦✦✦',
  '✦✦✦ LLMs ✦ RAG ✦ Agents ✦ Automations ✦ Evals ✦✦✦',
  '✦✦✦ Python ✦ PyTorch ✦ Pipelines ✦ Dashboards ✦✦✦',
  '✦✦✦ HPC ✦ Simulation ✦ Experiments ✦ Climate data ✦✦✦',
  '✦✦✦ Auth ✦ Payments ✦ Data models ✦ Supabase ✦✦✦',
  '✦✦✦ Scoping ✦ Planning ✦ Roadmaps ✦ Weekly updates ✦✦✦'
];

const steps = [
  ['Discovery', 'Goals, ideas and scope are checked so we agree on what success looks like.'],
  ['Design', 'Flows and screens are designed and tested before any heavy building.'],
  ['Build & Iterate', 'The product is built in small, reviewable steps, with feedback each week.'],
  ['Ship', 'Launch, hand-off and documentation, plus support after release.']
];

const edu = [
  ['MSc Scientific Computing', 'Memorial University', '2027'],
  ['Master of Data Science', 'Memorial University', '2025'],
  ['BSc Electrical Engineering', 'KNUST', '2021'],
  ['[Certificate or course]', '[Issuer]', '2025']
];

const quotes = [
  ['[Short testimonial about working with Isaac: what he built and how it went.]', '[Client name]', '[Role, Company]'],
  ['[Second testimonial, ideally from a manager or teammate.]', '[Name]', '[Role, Company]'],
  ['[Third testimonial, from a research or freelance collaborator.]', '[Name]', '[Role, Organisation]']
];

const posts = [
  ['What is MCP?', 'Jan 6, 2026', AiBrain01Icon],
  ['DeepSeek changes the AI game, and here’s how', 'Feb 7, 2025', ChartLineData01Icon],
  ['Building my portfolio site with Next.js, Tailwind and Velite in 3 weeks', 'Jan 11, 2025', SourceCodeIcon]
];

const menuItems = [['Home', null], ['Projects', 'projects'], ['Skills', 'skills'], ['Articles', 'articles'], ['Contact', 'contact']]
  .map(([label, id]) => ({ label, link: '#', onClick: () => id ? document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo({ top: 0, behavior: 'smooth' }) }));
const menuSocials = [['GitHub', 'https://github.com/ieadoboe'], ['LinkedIn', 'https://www.linkedin.com/in/isaacedemadoboe']].map(([label, link]) => ({ label, link }));

function Nav() {
  const [hide, setHide] = useState(true);
  useEffect(() => {
    const el = document.querySelector('.bc-who');
    if (!el) return setHide(false);
    const io = new IntersectionObserver(([e]) => setHide(e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
  <StaggeredMenu isFixed hamburger className={`f-menu${hide ? ' logo-off' : ''}`} position="right" items={menuItems} socialItems={menuSocials}
    logo={<a href="#" className="f-logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>ISAACADOBOE</a>}
    colors={['#FFC93C', '#FF7A59', '#7B5CFF']} accentColor="#7B5CFF" menuButtonColor="#14141F" openMenuButtonColor="#14141F" changeMenuColorOnOpen />
);
}

const Id = ({ small }) => (
  <div className={`d-id${small ? ' small' : ''}`}>
    <img src={avatar} alt="Isaac Edem Adoboe" />
    <div>
      <p className="d-name">Isaac Edem Adoboe</p>
      <p className="d-sub">Design, Full-Stack Engineering & AI</p>
      <div className="d-social">{socials.map(([ic, href, label]) => <a key={label} href={href} aria-label={label}><I icon={ic} size={16} /></a>)}</div>
    </div>
  </div>
);

const Head = ({ title, children }) => (
  <div className="d-head"><h2>{title}</h2>{children && <p>{children}</p>}</div>
);

const SH = ({ n, title, children }) => (
  <div className="n-sh"><div className="n-sh-title"><h2>{title}</h2><span className="n-idx">{n}</span></div>{children && <p>{children}</p>}</div>
);

export default function Home() {
  const [q, setQ] = useState(0);
  const [sent, setSent] = useState(false);
  useEffect(() => { const t = setInterval(() => setQ(v => (v + 1) % quotes.length), 6000); return () => clearInterval(t); }, []);

  return (
    <div className="d-page fun">
      <Nav />

      <section className="f-hero">
        <div className="f-card"><BizCard /></div>
        <div className="d-col f-intro">
          <div className="d-cta">
            <a className="d-btn-dark" href="#" onClick={go('contact')}>Contact me <span><Arrow /></span></a>
            <a className="d-btn-light" href="#" onClick={go('projects')}>My work</a>
          </div>
        </div>
      </section>

      <section className="n-band" aria-label="Worked with">
        <div className="n-band-track">
          {[0, 1].map(k => (
            <div key={k} aria-hidden={k === 1}>
              {[...orgs, ...orgs].map(([o, c], i) => <span key={i} style={{ '--c': c }}>{o}<i>✦</i></span>)}
            </div>
          ))}
        </div>
      </section>

      <section className="n-wrap" id="projects">
        <SH n="01" title="My work">A few selected works. More on <a href="https://github.com/ieadoboe">GitHub</a>.</SH>
        <div className="n-work">
          {work.map(([tag, t, d, yr, color, href, docs], i) => (
            <a key={t} href={href} className={`n-tile${i === 0 ? ' big' : ''}${color === '#FFC93C' ? ' ink' : ''}`} style={{ '--c': color }}>
              <div className="n-tile-top"><span className="n-pill">{tag}</span><span className="n-year">{yr}</span></div>
              <div className="n-shots">{docs.map(([dt, dd], j) => <div key={dt} style={{ '--j': j }}><b>{dt}</b><small>{dd}</small></div>)}</div>
              <div className="n-tile-bot">
                <div><h3>{t}</h3><p>{d}</p></div>
                <span className="n-round"><Arrow size={20} /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="n-wrap" id="skills">
        <SH n="02" title="Skill set">Generalist across design, code and data.</SH>
        <div className="f-flow">
          <FlowingMenu
            items={skills.map(([, t], i) => ({ text: t, marquee: TAGS[i], meta: SHORT[i] }))}
            textColor="#FFFFFF" bgColor="#14141F" marqueeBgColor="#FFC93C" marqueeTextColor="#14141F"
            borderColor="rgba(255,255,255,.12)" align="left" showIndex speed={70} ariaLabel="Skills" />
        </div>
      </section>

      <section className="n-wrap">
        <SH n="03" title="How I work">Four steps, whether it’s a full-time role, a partnership or a one-off project.</SH>
        <div className="n-steps">
          {steps.map(([t, d], i) => (
            <div key={t} className={`n-step${i === 1 ? ' ink' : ''}`} style={{ '--c': ['#FFC93C', '#FF7A59', '#3DD6A3', '#7B5CFF'][i] }}>
              <span className="n-num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="n-wrap">
        <SH n="04" title="Experience">Numbers I can back up.</SH>
        <div className="n-exp">
          <div className="n-photo"><img src={ph('[Your photo]', '#D9DEEA', '#EEF0F5', 600, 700)} alt="" /></div>
          <div className="n-stats">
            {[['5+', 'Years in software & engineering', '#4AA8FF'], ['3+', 'Apps and a web platform shipped', '#3DD6A3'], ['[95]%', '[A stat you can back up, e.g. on-time delivery]', '#FFC93C']].map(([b, s, c]) => (
              <div key={s} style={{ '--c': c }}><b>{b}</b><span>{s}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="n-wrap">
        <SH n="05" title="Education">Degrees and certificates.</SH>
        <ul className="n-rows">
          {edu.map(([t, s, y], i) => (
            <li key={t} style={{ '--c': PAL[i] }}><span className="n-row-y">{y}</span><span className="n-row-t">{t}</span><span className="n-row-s">{s}</span></li>
          ))}
        </ul>
      </section>

      <section className="n-wrap">
        <SH n="06" title="Kind words" />
        <div className="n-quote">
          <span className="n-mark">“</span>
          <p key={q}>{quotes[q][0]}</p>
          <div className="n-quote-bot">
            <div><strong>{quotes[q][1]}</strong><small>{quotes[q][2]}</small></div>
            <div className="n-quote-nav">
              <span className="n-dots">{quotes.map((_, i) => <i key={i} className={i === q ? 'on' : ''} />)}</span>
              <button className="n-round" onClick={() => setQ((q + quotes.length - 1) % quotes.length)} aria-label="Previous testimonial">←</button>
              <button className="n-round" onClick={() => setQ((q + 1) % quotes.length)} aria-label="Next testimonial">→</button>
            </div>
          </div>
        </div>
      </section>

      <section className="n-wrap" id="articles">
        <SH n="07" title="Articles">Notes on design, AI, research and building products.</SH>
        <ul className="n-rows posts">
          {posts.map(([t, d], i) => (
            <li key={t} style={{ '--c': PAL[i + 1] }}><a href="#lab"><span className="n-row-y">{d}</span><span className="n-row-t">{t}</span><span className="n-round sm"><Arrow size={16} /></span></a></li>
          ))}
        </ul>
        <a className="n-more" href="#lab">All articles <Arrow size={14} /></a>
      </section>

      <section className="n-wrap" id="contact">
        <div className="n-contact">
          <Grainient colors={['#7B5CFF', '#FF7AC6', '#FF7A59', '#FFC93C']} grainAmount={0.08} className="n-contact-bg" />
          <div className="n-contact-in">
            <div className="n-contact-l">
              <span className="n-pill light"><i /> Taking projects for 2027</span>
              <h2>Let’s build something</h2>
              <p>Tell me what you’re working on. I reply within a day.</p>
              <div className="n-contact-btns">
                <a className="n-btn sun" href="#contact">Book a 20-min call <Arrow size={15} /></a>
                <a className="n-btn ghost" href="#contact">[your email]</a>
              </div>
              <div className="n-socials">{socials.map(([ic, href, label]) => <a key={label} href={href} aria-label={label} className="n-round sm"><I icon={ic} size={16} /></a>)}</div>
            </div>
            <div className="n-form">
              {sent ? <p className="n-sent">Thanks! Your message is on its way.</p> : (
                <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                  <input placeholder="Name" required aria-label="Name" />
                  <input type="email" placeholder="Email" required aria-label="Email" />
                  <textarea placeholder="What are you building?" rows={4} aria-label="Message" />
                  <button className="n-btn ink">Send message <Arrow size={15} /></button>
                </form>
              )}
            </div>
          </div>
        </div>
        <div className="n-foot">
          <form className="n-sub" onSubmit={e => e.preventDefault()}>
            <span>Notes in your inbox, now and then</span>
            <div><input type="email" placeholder="Email" aria-label="Email for newsletter" /><button className="n-round sm" aria-label="Subscribe"><Arrow size={16} /></button></div>
          </form>
          <p>© 2026 Isaac Edem Adoboe</p>
        </div>
      </section>
    </div>
  );
}
