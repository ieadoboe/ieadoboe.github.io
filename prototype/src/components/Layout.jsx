import PillNav from '../rb/PillNav.jsx';

const items = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Lab', href: '#lab' },
  { label: 'Say hello', href: '#contact' }
];

export default function Layout({ route, children }) {
  const base = route === 'townsquare' ? 'work' : route;
  const active = items.find(i => i.href === '#' + base)?.href;
  return (
    <>
      <div className="nav-wrap">
        <PillNav
          logo={<span className="mono-mark">IA</span>}
          logoAlt="Home"
          logoHref="#"
          items={items}
          activeHref={active}
          theme="light"
          layout="joined"
          surface="glass"
          highlightColor="#2340C8"
          highlightTextColor="#FFFFFF"
        />
      </div>
      <main>{children}</main>
      <footer className="footer wrap">
        <span>© 2026 Isaac Edem Adoboe · Made in St. John's</span>
        <span className="footer-links">
          <a href="https://github.com/ieadoboe">GitHub</a>
          <a href="https://www.linkedin.com/in/isaacedemadoboe">LinkedIn</a>
          <a href="https://twitter.com/ieadoboe">X</a>
        </span>
      </footer>
    </>
  );
}
