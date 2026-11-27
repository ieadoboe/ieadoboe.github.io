import TiltedCard from '../rb/TiltedCard.jsx';
import BlurText from '../rb/BlurText.jsx';
import FadeContent from '../rb/FadeContent.jsx';
import LogoLoop from '../rb/LogoLoop.jsx';
import { ph } from '../data.js';

const timeline = [
  ['2025 – 2026', 'Full-Stack Developer', 'Townsquare: designed and built three apps and a web platform'],
  ['2026', 'Research data centre', 'CAIR, Memorial University: LLM-powered applications'],
  ['2025 – now', 'MSc Scientific Computing', 'Memorial University: heatwave research'],
  ['2024 – 2025', 'Master of Data Science', 'Memorial University'],
  ['2021 – 2024', 'IT, end-user support to technology portfolio', 'Newmont'],
  ['2021 – 2022', 'Web Developer', 'Envision Digital'],
  ['2017 – 2021', 'BSc Electrical Engineering', 'KNUST, with internships at the Volta River Authority and Fredmef']
];
const tools = ['Figma', 'TypeScript', 'Next.js', 'React Native', 'Postgres', 'Python', 'PyTorch', 'LLM APIs', 'HPC'];

export default function About() {
  return (
    <div className="wrap page">
      <section className="split">
        <div>
          <p className="eyebrow">About</p>
          <h1 className="display"><BlurText text="Engineer by training, designer by habit." delay={60} /></h1>
          <p className="lede">I studied electrical engineering at KNUST in Ghana, worked in tech at Newmont, and moved to St. John's for graduate school. Somewhere along the way I realised my favourite part of every project was making it feel good to use.</p>
          <p className="body-muted">Today I design and build web and mobile products, with a researcher's habits: start with a question, test the assumptions, and measure what ships.</p>
          <div className="cta-row"><a className="btn btn-dark" href="#">Download résumé (PDF)</a><a className="btn btn-light" href="#contact">Get in touch</a></div>
        </div>
        <div className="center-col">
          <TiltedCard imageSrc={ph('[Portrait]', '#DCE4FF', '#F1E9FF', 600, 750)} altText="Portrait of Isaac" captionText="Isaac Edem Adoboe" containerHeight="460px" containerWidth="360px" imageHeight="450px" imageWidth="360px" radius={32} rotateAmplitude={12} glare={0.5} floating />
        </div>
      </section>
      <section className="section split">
        <div><p className="eyebrow">The path so far</p><h2 className="h2">Power plants, mines, labs and apps</h2></div>
        <ol className="timeline">
          {timeline.map(([w, t, d], i) => (
            <FadeContent key={t} delay={i * 60}><li><span className="when">{w}</span><strong>{t}</strong><span className="body-muted">{d}</span></li></FadeContent>
          ))}
        </ol>
      </section>
      <section className="section">
        <h2 className="h2">Tools I reach for</h2>
        <p className="muted">[Confirm these: swap in your actual stack.]</p>
        <LogoLoop logos={tools.map(t => ({ node: <span className="tool-chip">{t}</span>, title: t }))} speed={40} gap={16} logoHeight={44} fadeOut pauseOnHover ariaLabel="Tools" />
      </section>
    </div>
  );
}
