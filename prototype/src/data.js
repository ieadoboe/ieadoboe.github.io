export const ph = (label, a = '#DCE4FF', b = '#EEE7FF', w = 800, h = 600) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="50%" font-family="Instrument Sans, sans-serif" font-size="${Math.round(w / 22)}" fill="#4A5260" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`
  );

export const projects = [
  {
    slug: 'townsquare', cat: 'product', title: 'Townsquare', tag: 'Product · Full-stack', year: '2025–2026',
    blurb: 'A local marketplace with three mobile apps and a web platform, designed and coded end to end.',
    color: '#2340C8', soft: '#E6ECFF', href: '#townsquare',
    docs: [
      { title: 'Shopper app', description: 'Browse, order, track' },
      { title: 'Seller app', description: 'Listings and payouts' },
      { title: 'Web platform', description: 'townsquar.com' }
    ]
  },
  {
    slug: 'llm-tools', cat: 'ai', title: 'LLM tools for research data', tag: 'AI · LLM apps', year: '2026',
    blurb: 'LLM-powered applications built at CAIR, Memorial University. [One line on the problem.]',
    color: '#0F8A5F', soft: '#E2F4EC', href: '#work',
    docs: [
      { title: 'Chat interface', description: '[Screenshot]' },
      { title: 'Retrieval', description: '[How it finds answers]' },
      { title: 'Architecture', description: '[Diagram]' }
    ]
  },
  {
    slug: 'surrogates', cat: 'research', title: 'Surrogate-model optimisation', tag: 'Machine learning', year: '[YEAR]',
    blurb: 'Four surrogate models standing in for expensive quantum-chemistry calculations.',
    color: '#6A4BD1', soft: '#EEE7FF', href: '#work',
    docs: [
      { title: 'Model comparison', description: '4 surrogates' },
      { title: 'Convergence', description: '[Plot]' },
      { title: 'Pipeline', description: '[Diagram]' }
    ]
  },
  {
    slug: 'heatwaves', cat: 'research', title: 'Extreme heatwave storylines', tag: 'Climate · Data', year: '2025–2027',
    blurb: 'MSc research: a heatwave catalogue and a pipeline for exploring worse-case versions.',
    color: '#2C7FB8', soft: '#E1F0FA', href: '#work',
    docs: [
      { title: 'Heatwave catalogue', description: 'Historical events' },
      { title: 'Storylines', description: '[Chart]' },
      { title: 'Maps', description: '[Figure]' }
    ]
  }
];

export const orgs = ['Townsquare', 'Memorial University', 'Newmont', 'Volta River Authority', 'Envision Digital', 'KNUST', 'CAIR'];
