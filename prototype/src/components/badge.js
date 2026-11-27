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
