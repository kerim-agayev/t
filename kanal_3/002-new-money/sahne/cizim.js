// "Banker's table": felt, ledger pages, coins, slips and small props. Keep y > 918 free for viewer captions.
import { sum, owns, owes } from './model.js';

export const INK = '#2b2622', PAPER = '#f7efdc', LOAN = '#d9603f', DEP = '#16808c', CAP = '#7d4a86', GOLD = '#f2bd3d', MUTE = '#8a8071', BAD = '#b3261e', GOOD = '#2f7d4a', GREY = '#a79e90';
export const WHO = { Maya: '#c4476b', Leo: '#4b6cb0', Noor: '#6d8b2f', Sam: '#b06a24' };
export let g;
export const use = (c) => { g = c; };
export const clamp = (v) => Math.max(0, Math.min(1, v));
export const smooth = (v) => { const p = clamp(v); return p * p * (3 - 2 * p); };
export const mix = (a, b, p) => a + (b - a) * p;
const back = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2);
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

let cloth;
export async function setup() {
  const f = new FontFace('Masa', 'url(yazi.ttf)', { weight: '300 700' }); document.fonts.add(await f.load());
  cloth = canvas(1920, 1080); const z = cloth.getContext('2d');
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  z.fillStyle = '#1f5644'; z.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 34000; i++) { z.fillStyle = rnd() < .5 ? 'rgba(0,20,10,.16)' : 'rgba(190,230,200,.07)'; z.fillRect(rnd() * 1920, rnd() * 1080, 2 + rnd() * 3, 2); }
  const v = z.createRadialGradient(960, 440, 250, 960, 540, 1200); v.addColorStop(0, 'rgba(255,240,200,.08)'); v.addColorStop(1, 'rgba(0,10,5,.5)'); z.fillStyle = v; z.fillRect(0, 0, 1920, 1080);
}
export const table = () => g.drawImage(cloth, 0, 0);

export function fade(a, fn) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); fn(); g.restore(); }
// appear by growing around (x, y)
export function pop(p, x, y, fn) {
  if (p <= 0) return;
  g.save(); g.globalAlpha *= clamp(p * 1.6); g.translate(x, y); const s = .75 + .25 * back(p); g.scale(s, s); g.translate(-x, -y); fn(); g.restore();
}
export const font = (size, w = 600) => { g.font = `${w} ${size}px Masa`; };
export function text(s, x, y, size = 44, color = INK, w = 600, align = 'center') {
  font(size, w); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
export const width = (s, size, w = 600) => { font(size, w); return g.measureText(s).width; };
const shadow = (a, k) => { g.shadowColor = `rgba(0,15,8,${a})`; g.shadowBlur = k * 1.6; g.shadowOffsetX = k * .5; g.shadowOffsetY = k; };
export function box(x, y, w, h, r, fill, k = 8) { g.save(); shadow(.35, k); g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.restore(); }
export const card = (cx, cy, w, h, fill = PAPER) => box(cx - w / 2, cy - h / 2, w, h, 26, fill, 14);
export function ring(x, y, w, h, r, color, dash = [], line = 8) { g.save(); g.strokeStyle = color; g.lineWidth = line; g.setLineDash(dash); g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); g.restore(); }
export function chip(s, x, y, size = 40, fill = PAPER, color = INK) {
  const w = width(s, size, 700) + size * 1.3; box(x - w / 2, y - size * .85, w, size * 1.7, size * .45, fill, 6); text(s, x, y + size * .05, size, color, 700); return w;
}
export const tag = (s = 'MODEL', fill = PAPER, color = INK) => { const w = width(s, 38, 700) + 60; box(50, 56, w, 70, 16, fill, 5); text(s, 50 + w / 2, 93, 38, color, 700); };
export const corner = (s, fill = '#ffe2d8', color = BAD) => { const w = width(s, 38, 700) + 56; box(1870 - w, 56, w, 70, 16, fill, 5); text(s, 1870 - w / 2, 93, 38, color, 700); };

export function line(pts, color = INK, w = 6, dash = null) {
  g.save(); g.strokeStyle = color; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; if (dash) g.setLineDash(dash);
  g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); g.restore();
}
export function arrow(x0, y0, x1, y1, color = PAPER, w = 12, p = 1) {
  if (p <= 0.02) return;
  const x = mix(x0, x1, p), y = mix(y0, y1, p), a = Math.atan2(y1 - y0, x1 - x0), u = w * 2.8;
  line([[x0, y0], [x - Math.cos(a) * u * .6, y - Math.sin(a) * u * .6]], color, w);
  g.fillStyle = color; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(a - .5) * u, y - Math.sin(a - .5) * u); g.lineTo(x - Math.cos(a + .5) * u, y - Math.sin(a + .5) * u); g.fill();
}
export function dot(x, y, r, fill, edge = null, w = 6) { g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = w; g.stroke(); } }
export const tick = (x, y, p = 1, r = 28) => pop(p, x, y, () => { dot(x, y, r, GOOD, '#fff', 4); line([[x - r * .5, y], [x - r * .12, y + r * .38], [x + r * .52, y - r * .36]], '#fff', r * .24); });
export const cross = (x, y, s, p = 1) => pop(p, x, y, () => { line([[x - s, y - s], [x + s, y + s]], BAD, s * .34); line([[x + s, y - s], [x - s, y + s]], BAD, s * .34); });

export function coin(x, y, r = 32, label = '$10') {
  g.save(); shadow(.4, 5); dot(x, y, r, GOLD); g.restore();
  dot(x, y, r * .74, null, '#b9831a', 4); text(label, x, y + 2, r * .72, '#6b4a08', 700);
}
export function slip(x, y, w, h, color, name, n, size = 34) {
  box(x, y, w, h, 12, color, 5); const cy = y + h / 2 + 2;
  if (n === undefined) text(name, x + w / 2, cy, size, '#fff', 700);
  else { text(name, x + 22, cy, size, '#fff', 600, 'left'); text('$' + n, x + w - 22, cy, size + 4, '#fff', 700, 'right'); }
}
function person(x, y, r, color = '#fff') { dot(x, y - r * .38, r * .34, color); g.beginPath(); g.arc(x, y + r * .62, r * .62, Math.PI, 0); g.fillStyle = color; g.fill(); }
export function token(name, x, y, r = 70, label = true) {
  g.save(); shadow(.4, r * .15); dot(x, y, r, WHO[name] || '#5c6b66'); g.restore();
  dot(x, y, r * .8, null, 'rgba(255,255,255,.5)', r * .07); person(x, y - r * .05, r * .72);
  if (label) chip(name.toUpperCase(), x, y + r + 34, 32);
}

// ---------- ledger page ----------
export const PW = 840, PH = 690, PY = 190, AX = 90, BX = 990;
const tall = (n) => 14 + n * 2.6;
export function layout(b, x, y = PY) {
  const half = PW / 2, pad = 26, cw = half - pad * 1.6, top = y + 148;
  const resH = 2 * 68 + 78; // room for two coin rows on every page, so loans never jump
  const L = { x, y, half, pad, cw, lx: x + pad, rx: x + half + pad * .6, res: { x: x + pad, y: top, w: cw, h: resH }, coins: [], loans: {}, deposits: {} };
  for (let i = 0; i < b.reserves / 10; i++) L.coins.push([x + pad + 36 + (i % 4) * (cw - 72) / 3, top + 76 + Math.floor(i / 4) * 68]);
  let l = top + resH + 14;
  for (const [who, n] of b.loans) { L.loans[who] = { x: L.lx, y: l, w: cw, h: tall(n) }; l += tall(n) + 10; }
  L.hole = { x: L.lx, y: l, w: cw, h: 130 };
  let r = top;
  for (const [who, n] of b.deposits) { const h = who === 'Others' ? 122 : tall(n); L.deposits[who] = { x: L.rx, y: r, w: cw, h }; r += h + 10; }
  L.capital = { x: L.rx, y: r, w: cw, h: Math.max(44, tall(b.capital)) };
  return L;
}
// the four $10 customer deposits as a 2 x 2 block
export function others(r, show = 4) {
  const w = (r.w - 8) / 2, h = (r.h - 8) / 2;
  for (let i = 0; i < 4; i++) pop(show - i, r.x + (i % 2) * (w + 8) + w / 2, r.y + Math.floor(i / 2) * (h + 8) + h / 2, () => {
    const x = r.x + (i % 2) * (w + 8), y = r.y + Math.floor(i / 2) * (h + 8);
    box(x, y, w, h, 10, DEP, 4); person(x + 34, y + h / 2, 24); text('$10', x + w - 20, y + h / 2 + 2, 34, '#fff', 700, 'right');
  });
}
/** o: x, y, columns {owns, owes}, coins (count shown), resText, skip: [names], skipCap, skipLoans: [names],
 *  othersShown, capital (0..1), totals: 'show' | 'none' | 'settle', electronic (label) */
export function page(name, b, o = {}) {
  const x = o.x ?? AX, y = o.y ?? PY, L = layout(b, x, y), half = L.half;
  box(x, y, PW, PH, 22, PAPER, 16);
  text(name, x + half, y + 48, 52, INK, 700);
  text('OWNS', x + half / 2, y + 112, 38, MUTE, 700); text('OWES', x + half * 1.5, y + 112, 38, MUTE, 700);
  g.fillStyle = INK; g.fillRect(x + 20, y + 134, PW - 40, 4); g.fillRect(x + half - 2, y + 92, 4, PH - 190);
  const coins = o.coins ?? b.reserves / 10;
  if (coins > 0) {
    text(o.resText ?? 'Reserves $' + b.reserves, x + half / 2, L.res.y + 22, 34, '#8a6410', 700);
    L.coins.slice(0, Math.ceil(coins)).forEach(([cx, cy], i) => pop(coins - i, cx, cy, () => coin(cx, cy)));
    if (o.electronic !== false) text('drawing: reserves are electronic', x + half / 2, L.res.y + L.res.h - 12, 23, MUTE, 600);
  }
  for (const [who, n] of b.loans) if (!o.skipLoans?.includes(who)) { const r = L.loans[who]; slip(r.x, r.y, r.w, r.h, LOAN, 'Loan: ' + who, n); }
  if (b.hole) { const r = L.hole; ring(r.x, r.y, r.w, r.h, 14, BAD, [18, 12]); text('missing $' + b.hole, r.x + r.w / 2, r.y + r.h / 2, 46, BAD, 700); }
  for (const [who, n] of b.deposits) if (!o.skip?.includes(who)) { const r = L.deposits[who]; if (who === 'Others') others(r, o.othersShown ?? 4); else slip(r.x, r.y, r.w, r.h, DEP, who, n); }
  const c = o.capital ?? 1;
  if (!o.skipCap) {
    const r = L.capital;
    if (b.capital) pop(c, r.x + r.w / 2, r.y + r.h / 2, () => slip(r.x, r.y, r.w, r.h, CAP, "Owners' capital", b.capital, 28));
    else text("Owners' capital: $0", r.x + r.w / 2, r.y + 28, 34, CAP, 700);
  }
  const t = o.totals ?? 'show';
  if (t !== 'none') {
    g.fillStyle = INK; g.fillRect(x + 20, y + PH - 92, PW - 40, 4);
    const left = owns(b), right = owes(b) - 0;
    if (t === 'settle') text('payment not settled yet', x + half, y + PH - 46, 38, MUTE, 700);
    else { text('$' + left, x + half / 2, y + PH - 46, 50, INK, 700); text('$' + right, x + half * 1.5, y + PH - 46, 50, left === right ? INK : BAD, 700); }
  }
  return L;
}
export const mark = (r, p = 1, color = GOLD) => pop(p, r.x + r.w / 2, r.y + r.h / 2, () => ring(r.x - 7, r.y - 7, r.w + 14, r.h + 14, 18, color));

// counters over the two banks; value is a string
export function counter(x, label, value, color, o = {}) {
  box(x, 36, 620, 112, 56, o.grey ? '#d8d2c3' : PAPER, 8); text(label, x + 36, o.note ? 72 : 94, 31, o.grey ? '#6f675b' : MUTE, 700, 'left');
  if (o.note) text(o.note, x + 36, 117, 28, BAD, 700, 'left');
  text(value, x + 585, 95, value.includes('→') ? 46 : 54, o.grey ? '#8f877a' : color, 700, 'right');
  if (o.glow > 0) pop(o.glow, x + 310, 92, () => ring(x - 8, 28, 636, 128, 64, GOLD));
}

// ---------- props ----------
export function bank(x, y, s = 1, name = 'BANK') { // building, centred on (x, y)
  g.save(); g.translate(x, y); g.scale(s, s);
  g.save(); shadow(.35, 12); g.fillStyle = PAPER; g.beginPath(); g.moveTo(-190, -70); g.lineTo(0, -180); g.lineTo(190, -70); g.closePath(); g.fill(); g.restore();
  box(-175, -62, 350, 190, 8, PAPER, 10);
  for (let i = 0; i < 4; i++) { g.fillStyle = '#cdbf9f'; g.fillRect(-142 + i * 80, -40, 44, 148); }
  box(-200, 122, 400, 34, 8, PAPER, 8); text(name, 0, -98, name.length > 8 ? 33 : 42, INK, 700); g.restore();
}
export function bike(x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const wx of [-90, 90]) { dot(wx, 30, 62, null, PAPER, 11); dot(wx, 30, 7, PAPER); }
  line([[-90, 30], [-35, -45], [45, -45], [0, 30], [-90, 30]], GOLD, 11); line([[0, 30], [-35, -45]], GOLD, 11); line([[90, 30], [45, -45], [38, -75], [68, -80]], GOLD, 11); line([[-35, -45], [-42, -68]], GOLD, 11); line([[-62, -70], [-24, -70]], GOLD, 13);
  g.restore();
}
export function fence(x, y, p = 1) { // painted from left to right
  for (let i = 0; i < 7; i++) {
    const px = x - 168 + i * 56, painted = p * 7 > i;
    g.save(); shadow(.35, 5); g.fillStyle = painted ? '#f4f1ea' : '#a9835a'; g.beginPath(); g.moveTo(px - 20, y + 80); g.lineTo(px - 20, y - 55); g.lineTo(px, y - 80); g.lineTo(px + 20, y - 55); g.lineTo(px + 20, y + 80); g.fill(); g.restore();
  }
  box(x - 200, y - 22, 400, 18, 6, '#8d6b46', 3); box(x - 200, y + 40, 400, 18, 6, '#8d6b46', 3);
}
export function banknotes(x, y) {
  for (let i = 2; i >= 0; i--) { const bx = x - 150 + i * 22, by = y - 75 - i * 22; box(bx, by, 280, 140, 14, '#9cc79a', 6); ring(bx + 16, by + 16, 248, 108, 10, '#3f7a4a', [], 5); dot(bx + 140, by + 70, 34, null, '#3f7a4a', 5); text('$', bx + 140, by + 73, 46, '#3f7a4a', 700); }
}
export function dial(x, y, r, value) { // value 0..1
  g.save(); shadow(.4, 10); dot(x, y, r, PAPER); g.restore();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (.75 + i * .15); line([[x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72], [x + Math.cos(a) * r * .87, y + Math.sin(a) * r * .87]], MUTE, 7); }
  const a = Math.PI * (.75 + value * 1.5); line([[x, y], [x + Math.cos(a) * r * .66, y + Math.sin(a) * r * .66]], BAD, 15); dot(x, y, 22, INK);
  text('low', x - r * .45, y + r * .68, 30, MUTE, 700); text('high', x + r * .45, y + r * .68, 30, MUTE, 700);
}
export function satellite(x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-.35);
  for (const px of [-190, 70]) { box(px, -42, 120, 84, 8, '#4b6cb0', 6); for (let i = 1; i < 4; i++) line([[px + i * 30, -42], [px + i * 30, 42]], '#cfe0ff', 3); }
  line([[-70, 0], [70, 0]], PAPER, 9); box(-45, -55, 90, 110, 16, GOLD, 8); g.restore();
}
export function phone(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(-85, -165, 170, 330, 30, INK, 10); box(-72, -140, 144, 270, 12, '#cfe9d8', 0); dot(0, -20, 26, BAD); line([[0, -20], [0, 30]], BAD, 10); dot(0, 148, 8, MUTE); g.restore(); }
