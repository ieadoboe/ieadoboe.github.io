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
import Folder from '../rb/Folder.jsx';
import FlowingMenu from '../rb/FlowingMenu.jsx';
import { ph } from '../data.js';
import './home.css';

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
const useFolderSize = () => {
  const calc = () => { const w = window.innerWidth; return w < 700 ? Math.min(1.75, (w - 32) / 224 * 0.8) : Math.min(1.4, ((Math.min(w, 892) - 60) / 2) / 224 * 0.8); };
  const [s, set] = useState(calc);
  useEffect(() => { const on = () => set(calc()); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  return s;
};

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

export default function Home() {
  const [open, setOpen] = useState(null);
  const [year, setYear] = useState(null);
  const [q, setQ] = useState(0);
  const [sent, setSent] = useState(false);
  const fsize = useFolderSize();
  useEffect(() => { const t = setInterval(() => setQ(v => (v + 1) % quotes.length), 6000); return () => clearInterval(t); }, []);
  const years = [...new Set(edu.map(e => e[2]))].sort().reverse();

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

      <section className="d-col d-logos">
        <p>Worked with:</p>
        <div>{orgs.map(([o, c]) => <span key={o} style={{ '--c': c }}>{o}</span>)}</div>
      </section>

      <section className="d-col xwide" id="projects">
        <Head title="My work">A few selected works. More projects on <a href="https://github.com/ieadoboe">GitHub</a></Head>
        <div className="f-work">
          {work.map(([tag, t, d, yr, color, href, docs], wi) => (
            <div key={t} className="f-folder">
              <Folder
                items={[['Overview', '[What it is and who it’s for]'], ...docs, ['Outcome', '[What shipped and what changed]']].map(([title, description]) => ({ title, description }))}
                color={color}
                theme="light"
                size={fsize}
                label={yr}
                tabPosition="right"
                focusFit
                cover={
                  <div className={`f-cover${color === "#FFC93C" ? " ink" : ""}`}>
                    <span className="f-tag">{tag}</span>
                    <strong>{t}</strong>
                    <p>{d}</p>
                    <span className="f-open">Click to open <Arrow size={13} /></span>
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </section>

      <section className="d-col xwide" id="skills">
        <Head title="Skill Set">Generalist across design, code and data</Head>
        <div className="f-flow">
          <FlowingMenu
            items={skills.map(([, t], i) => ({ text: t, marquee: TAGS[i], meta: SHORT[i] }))}
            textColor="#FFFFFF" bgColor="#14141F" marqueeBgColor="#FFC93C" marqueeTextColor="#14141F"
            borderColor="rgba(255,255,255,.12)" align="left" showIndex speed={70} ariaLabel="Skills" />
        </div>
      </section>

      <section className="d-col">
        <div className="d-shell">
          <div className="d-steps-head">
            <span className="d-four">4</span>
            <div><strong>Step process</strong><p>A proven workflow for smooth collaboration and good results, whether for a full-time role, an ongoing partnership or a one-off project.</p></div>
            <svg className="d-stairs" viewBox="0 0 120 90" aria-hidden="true">
              {[[0, 84, 24, 84], [24, 84, 24, 62], [24, 62, 50, 62], [50, 62, 50, 40], [50, 40, 78, 40], [78, 40, 78, 18], [78, 18, 106, 18], [106, 18, 106, 0]].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}
            </svg>
          </div>
          {steps.map(([t, d], i) => (
            <div key={t} className={`d-step${i % 2 ? ' flip' : ''}`} style={{ '--c': PAL[i] }}>
              <p className="d-step-l">{i % 2 ? <strong>{t}</strong> : d}</p>
              <div className="d-step-m"><i /><span>0{i + 1}</span></div>
              <p className="d-step-r">{i % 2 ? d : <strong>{t}</strong>}</p>
            </div>
          ))}
          <a className="d-shell-link" href="#" onClick={go('contact')}>Grow your product or work with me <Arrow size={13} /></a>
        </div>
      </section>

      <section className="d-col narrow">
        <div className="d-head left"><h3>Education & Certs.</h3><p>My academic and professional milestones</p></div>
        <div className="d-years">
          {years.map((y, i) => <button style={{ '--c': PAL[i] }} key={y} className={!year || year === y ? 'on' : ''} onClick={() => setYear(year === y ? null : y)}><i />{y}</button>)}
        </div>
        <ul className="d-edu">
          {edu.filter(e => !year || e[2] === year).map(([t, s, y]) => <li key={t}><span>{t}</span><span>{s}</span><span>{y}</span></li>)}
        </ul>
      </section>

      <section className="d-col">
        <div className="d-head left"><h3>Professional Experience</h3></div>
        <div className="d-stats">
          <div><b>5<sup>+</sup></b><span>Years in software<br />& engineering</span></div>
          <div><b>3<sup>+</sup></b><span>Apps and a web<br />platform shipped</span></div>
        </div>
        <div className="d-duo">
          <div className="d-photo"><img src={ph('[Your photo]', '#D9DEEA', '#EEF0F5', 600, 600)} alt="" /></div>
          <div className="d-dark">
            <div className="d-dots">{Array.from({ length: 60 }, (_, i) => <i key={i} className={i < 51 ? 'on' : ''} />)}</div>
            <b>[95]<small>%</small></b>
            <span>[A stat you can back up]<br />[for example, on-time delivery]</span>
          </div>
        </div>
      </section>

      <section className="d-col wide">
        <Head title="There’s proof of work" />
        <div className="d-faces">{['#C9D3FF', '#FFD9C2', '#C8F0DC'].map(c => <i key={c} style={{ background: c }} />)}<i className="d-heart">♥</i></div>
        <p className="d-loved">Trusted by teams<br /><span>who value products that work.</span></p>
        <div className="d-phones">
          <div className="d-ghost" />
          <button className="d-phone" onClick={() => setQ((q + 1) % quotes.length)} aria-label="Next testimonial">
            <span className="d-notch" />
            <div className="d-bars">{quotes.map((_, i) => <i key={i} className={i <= q ? 'on' : ''} />)}</div>
            <Id small />
            <div className="d-quote">
              <span className="d-stars">★★★★★</span>
              <p>{quotes[q][0]}</p>
              <strong>{quotes[q][1]}</strong><small>{quotes[q][2]}</small>
            </div>
          </button>
          <div className="d-ghost" />
        </div>
      </section>

      <section className="d-col">
        <div className="d-promo">
          <Grainient colors={['#7B5CFF', '#FF7AC6', '#FF7A59', '#FFC93C']} grainAmount={0.08} className="d-promo-bg" />
          <div className="d-promo-in">
            <h2>Design sense with an engineer’s rigour</h2>
            <p>I’ve worked with a startup, a mining company and a research lab to ship things people use.</p>
            <a className="d-btn-white" href="#" onClick={go('contact')}>Work with me <span><Arrow size={14} /></span></a>
          </div>
        </div>
      </section>

      <section className="d-col" id="articles">
        <Head title="Articles">Where I share ideas, notes and lessons on design, AI, research and building products.</Head>
        <div className="d-shell soft">
          {posts.map(([t, d, ic], i) => (
            <a style={{ '--c': PAL[i + 1] }} key={t} className="d-post" href="#lab"><span className="d-post-ico"><I icon={ic} size={17} /></span><span>{t}</span><small>{d}</small></a>
          ))}
          <a className="d-shell-link" href="#lab">View all <Arrow size={13} /></a>
        </div>
      </section>

      <section className="d-col">
        <Head title="Stay in the Loop!">Get notes on design, AI, research and building products straight to your inbox.</Head>
        <form className="d-sub-form" onSubmit={e => e.preventDefault()}>
          <I icon={Mail01Icon} size={15} />
          <input type="email" placeholder="Enter your Email" aria-label="Email" />
          <button aria-label="Subscribe"><Arrow size={15} /></button>
        </form>
        <p className="d-fine">Unsubscribe at any time.</p>
      </section>

      <section className="d-col" id="contact">
        <div className="d-foot-id">
          <img src={avatar} alt="" />
          <p className="d-name">Isaac Edem Adoboe</p>
          <p className="d-sub">Design, Full-Stack & AI</p>
          <div className="d-social round">{socials.map(([ic, href, label]) => <a key={label} href={href} aria-label={label}><I icon={ic} size={14} /></a>)}</div>
        </div>
        <div className="d-badge flat">
          <div className="d-badge-in center">
            <h2>Contact me</h2>
            <p className="d-muted">Fill out the form with your enquiry, or reach out directly. I’ll reply within a day.</p>
            {sent ? (
              <p className="d-sent">Thanks! Your message is on its way.</p>
            ) : (
              <form className="d-form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <label><I icon={UserIcon} size={14} /><input placeholder="Name" required /></label>
                <label><I icon={Mail01Icon} size={14} /><input type="email" placeholder="Email" required /></label>
                <label className="area"><I icon={PencilEdit01Icon} size={14} /><textarea placeholder="Your text here" rows={3} /></label>
                <button>Send message</button>
              </form>
            )}
            <p className="d-alt"><I icon={Calendar03Icon} size={14} /> Let’s chat!</p>
            <a className="d-green" href="#contact">Book a 20-minute call</a>
            <p className="d-alt"><I icon={Notebook01Icon} size={14} /> Or send a direct e-mail</p>
            <a className="d-green" href="#contact">[your email]</a>
            <p className="d-copy">© Copyright 2026. All rights reserved.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
