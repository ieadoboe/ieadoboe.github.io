import { useState } from 'react';
import BlurText from '../rb/BlurText.jsx';
import ClickSpark from '../rb/ClickSpark.jsx';

const types = ['A new app', 'AI features', 'Design help', 'Data work', 'Something else'];

export default function Contact() {
  const [picked, setPicked] = useState({});
  const [sent, setSent] = useState(false);
  return (
    <div className="wrap page split top">
      <section>
        <p className="eyebrow">Contact</p>
        <h1 className="display"><BlurText text="Let's build something good." delay={60} /></h1>
        <p className="lede">Tell me a little about your idea. I read every message myself and reply within one working day.</p>
        <a className="contact-row" href="#"><span className="ico blue"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></svg></span><span><strong>Book a free 30-min call</strong><small>Pick a time that suits you</small></span></a>
        <a className="contact-row" href="#"><span className="ico green"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span><span><strong>Email me directly</strong><small>[your business email]</small></span></a>
        <p className="muted"><span className="pulse-dot" /> St. John's, Newfoundland · UTC−3:30</p>
      </section>
      <section className="form-card">
        {sent ? (
          <div className="sent"><div className="check">✓</div><h2 className="h3">Thanks, message received!</h2><p className="body-muted">I'll reply within one working day.</p><button className="btn btn-light" onClick={() => { setSent(false); setPicked({}); }}>Send another</button></div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
            <div className="two-inputs">
              <label>Your name<input type="text" autoComplete="name" /></label>
              <label>Email<input type="email" autoComplete="email" /></label>
            </div>
            <fieldset><legend>What do you need help with?</legend>
              <div className="chips">{types.map(t => (<button type="button" key={t} className={'chip' + (picked[t] ? ' on blue' : '')} aria-pressed={!!picked[t]} onClick={() => setPicked({ ...picked, [t]: !picked[t] })}>{t}</button>))}</div>
            </fieldset>
            <label>When would you like to start?<select><option>As soon as possible</option><option>In the next month</option><option>In 2 to 3 months</option><option>Just exploring</option></select></label>
            <label>Tell me about it<textarea rows={5} placeholder="What are you building, and who is it for?" /></label>
            <ClickSpark className="spark" sparkColor="#2340C8" sparkCount={12}><button className="btn btn-blue wide" type="submit">Send message</button></ClickSpark>
          </form>
        )}
      </section>
    </div>
  );
}
