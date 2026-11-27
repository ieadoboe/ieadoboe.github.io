// Draws the lanyard badge face. Replace the photo block with a real photo later.
export function makeBadge() {
  const c = document.createElement('canvas');
  c.width = 600; c.height = 900;
  const x = c.getContext('2d');
  x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 600, 900);
  x.fillStyle = '#2340C8'; x.font = '600 26px "Instrument Sans", sans-serif';
  x.fillText('LAB ACCESS', 48, 90);
  x.fillStyle = '#5A616C'; x.textAlign = 'right';
  x.fillText("St. John's, NL", 552, 90); x.textAlign = 'left';
  const g = x.createLinearGradient(48, 120, 552, 640);
  g.addColorStop(0, '#DCE4FF'); g.addColorStop(0.55, '#F1E9FF'); g.addColorStop(1, '#DDF3EA');
  x.fillStyle = g; roundRect(x, 48, 120, 504, 520, 36); x.fill();
  x.fillStyle = '#4A5260'; x.font = '500 28px "Instrument Sans", sans-serif'; x.textAlign = 'center';
  x.fillText('[Your photo]', 300, 390); x.textAlign = 'left';
  x.fillStyle = '#0E1116'; x.font = '700 46px "Bricolage Grotesque", sans-serif';
  x.fillText('Isaac Edem Adoboe', 48, 718);
  x.fillStyle = '#5A616C'; x.font = '500 30px "Instrument Sans", sans-serif';
  x.fillText('Developer who designs', 48, 764);
  x.fillStyle = '#E6ECFF'; roundRect(x, 48, 800, 220, 56, 28); x.fill();
  x.fillStyle = '#2340C8'; x.font = '600 24px "Instrument Sans", sans-serif';
  x.fillText('● Available', 72, 837);
  return c.toDataURL('image/png');
}

export function makeStrap() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#2340C8'; x.fillRect(0, 0, 1024, 64);
  x.fillStyle = '#FFFFFF'; x.font = '700 30px "Bricolage Grotesque", sans-serif';
  for (let i = 0; i < 6; i++) x.fillText('ISAAC · IA', 20 + i * 172, 43);
  return c.toDataURL('image/png');
}

function roundRect(x, l, t, w, h, r) {
  x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r);
  x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath();
}

const FUN = '"Gilroy", "Plus Jakarta Sans", sans-serif';
// Colourful badge face for the fun homepage.
export function makeFunBadge() {
  const c = document.createElement('canvas');
  c.width = 600; c.height = 900;
  const x = c.getContext('2d');
  x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 600, 900);
  const g = x.createLinearGradient(0, 0, 600, 520);
  g.addColorStop(0, '#FF7A59'); g.addColorStop(0.5, '#FFC93C'); g.addColorStop(1, '#7B5CFF');
  x.fillStyle = g; roundRect(x, 36, 36, 528, 500, 40); x.fill();
  x.fillStyle = 'rgba(255,255,255,.9)'; x.font = `600 26px ${FUN}`; x.textAlign = 'center';
  x.fillText('[Your photo]', 300, 300);
  x.textAlign = 'left'; x.fillStyle = '#FFFFFF'; x.font = `800 24px ${FUN}`;
  x.fillText('HELLO, I’M', 72, 96);
  x.fillStyle = '#14141F'; x.font = `800 52px ${FUN}`;
  x.fillText('Isaac Edem', 48, 620); x.fillText('Adoboe', 48, 678);
  x.fillStyle = '#6B6B80'; x.font = `600 28px ${FUN}`;
  x.fillText('Design · Full-Stack · AI', 48, 728);
  [['#3DD6A3', '● Available'], ['#EAF0FF', 'St. John’s, NL']].forEach(([bg, t], i) => {
    const w = i ? 210 : 196; const l = i ? 262 : 48;
    x.fillStyle = bg; roundRect(x, l, 790, w, 58, 29); x.fill();
    x.fillStyle = i ? '#2340C8' : '#06422F'; x.font = `700 24px ${FUN}`; x.fillText(t, l + 24, 828);
  });
  return c.toDataURL('image/png');
}

export function makeFunStrap() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 64;
  const x = c.getContext('2d');
  const cols = ['#FF7A59', '#FFC93C', '#3DD6A3', '#4AA8FF', '#7B5CFF', '#FF7AC6'];
  for (let i = 0; i < 6; i++) { x.fillStyle = cols[i]; x.fillRect(i * 171, 0, 171, 64); }
  x.fillStyle = '#14141F'; x.font = `800 28px ${FUN}`;
  for (let i = 0; i < 6; i++) x.fillText('ISAAC ✦', 22 + i * 171, 43);
  return c.toDataURL('image/png');
}
