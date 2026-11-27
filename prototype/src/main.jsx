import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import HomeV2 from './pages/HomeV2.jsx';
import Work from './pages/Work.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import Services from './pages/Services.jsx';
import About from './pages/About.jsx';
import Lab from './pages/Lab.jsx';
import Contact from './pages/Contact.jsx';
import './styles.css';

// Plain "#name" routes, so links survive inside the artifact viewer.
const routes = { '': Home, v2: HomeV2, work: Work, townsquare: CaseStudy, services: Services, about: About, lab: Lab, contact: Contact };
const current = () => window.location.hash.replace(/^#\/?/, '');

function App() {
  const [route, setRoute] = useState(current());
  useEffect(() => {
    const on = () => { setRoute(current()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const Page = routes[route] || Home;
  if (Page === Home) return <Home />;
  return <Layout route={route}><Page key={route} /></Layout>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
