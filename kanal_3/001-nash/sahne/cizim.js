// Masa üstü model: ortak parçalar. Karenin alt %15'ine (y > 918) önemli içerik konmaz.
import { tuval, yum, sinir } from './karakter.js';
export { tuval, yum, sinir };

export const INK = '#2b2622', ESKI = '#e8664a', YENI = '#1f8f9e', SEN = '#7a4fb3', KREM = '#fffdf6',
  HAYIR = '#b3261e', EVET = '#2f7d4a', SARI = '#ffe58a', YAYA_A = '#c98a14', YAYA_B = '#4b5d8a', SOLUK = '#8a7f73';
export let g;
export const ata = (c) => { g = c; };
export const kar = (a, b, p) => a + (b - a) * p;
export const geri = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2);

let zemin;
export async function kur() {
  const f = new FontFace('Masa', 'url(yazi.ttf)', { weight: '300 700' }); document.fonts.add(await f.load());
  zemin = tuval(1920, 1080); const z = zemin.getContext('2d');
  let tohum = 7; const rast = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
  z.fillStyle = '#ecd9b4'; z.fillRect(0, 0, 1920, 1080);
  for (let i = 0; i < 520; i++) { const y = rast() * 1080, x = rast() * 1920; z.strokeStyle = `rgba(140,95,45,${.04 + rast() * .09})`; z.lineWidth = 1 + rast() * 3; z.beginPath(); z.moveTo(x, y); z.bezierCurveTo(x + 150, y - 5, x + 300, y + 8, x + 460, y + (rast() - .5) * 8); z.stroke(); }
  const v = z.createRadialGradient(960, 480, 300, 960, 540, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(60,35,10,.22)'); z.fillStyle = v; z.fillRect(0, 0, 1920, 1080);
}
export const masa = () => g.drawImage(zemin, 0, 0);

// p ile beliren öğe: (x,y) merkezli büyüyerek gelir
export function gir(p, x, y, fn) {
  if (p <= 0) return;
  g.save(); g.globalAlpha *= sinir(p * 1.6); g.translate(x, y); const s = .72 + .28 * geri(p); g.scale(s, s); g.translate(-x, -y); fn(); g.restore();
}
export function soluk(a, fn) { if (a <= 0) return; g.save(); g.globalAlpha *= a; fn(); g.restore(); }
export function yazi(s, x, y, b = 48, r = INK, w = 600, h = 'center') {
  g.font = `${w} ${b}px Masa`; g.fillStyle = r; g.textAlign = h; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
export const olc = (s, b, w = 600) => { g.font = `${w} ${b}px Masa`; return g.measureText(s).width; };
const golge = (a, k) => { g.shadowColor = `rgba(50,30,10,${a})`; g.shadowBlur = k * 1.6; g.shadowOffsetX = k * .5; g.shadowOffsetY = k; };
export function kutu(x, y, w, h, r = 20, dolgu = KREM, k = 10) { g.save(); golge(.25, k); g.fillStyle = dolgu; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); g.restore(); }
export const kart = (cx, cy, w, h, dolgu = KREM) => kutu(cx - w / 2, cy - h / 2, w, h, 30, dolgu, 14);
export function rozet(s, x, y, b = 44, dolgu = KREM, renk = INK, w = 700) {
  const en = olc(s, b, w) + b * 1.2; kutu(x - en / 2, y - b * .85, en, b * 1.7, b * .5, dolgu, 6); yazi(s, x, y + b * .04, b, renk, w); return en;
}
export const etiket = (s = 'MODEL') => rozet(s, 60 + (olc(s, 36, 700) + 43) / 2, 70, 36);

export function cizgi(noktalar, renk = INK, en = 6, kesik = null) {
  g.save(); g.strokeStyle = renk; g.lineWidth = en; g.lineCap = g.lineJoin = 'round'; if (kesik) g.setLineDash(kesik);
  g.beginPath(); noktalar.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); g.restore();
}
export function ok(x0, y0, x1, y1, renk = INK, en = 10, p = 1, kesik = null) {
  if (p <= 0) return;
  const x = kar(x0, x1, p), y = kar(y0, y1, p), a = Math.atan2(y1 - y0, x1 - x0), u = en * 3;
  cizgi([[x0, y0], [x - Math.cos(a) * u * .5, y - Math.sin(a) * u * .5]], renk, en, kesik);
  g.fillStyle = renk; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(a - .5) * u, y - Math.sin(a - .5) * u); g.lineTo(x - Math.cos(a + .5) * u, y - Math.sin(a + .5) * u); g.fill();
}
export const tik = (x, y, s, renk = EVET, p = 1) => gir(p, x, y, () => cizgi([[x - s * .5, y], [x - s * .12, y + s * .38], [x + s * .55, y - s * .4]], renk, s * .24));
export const carpi = (x, y, s, renk = HAYIR, p = 1) => gir(p, x, y, () => { cizgi([[x - s / 2, y - s / 2], [x + s / 2, y + s / 2]], renk, s * .24); cizgi([[x + s / 2, y - s / 2], [x - s / 2, y + s / 2]], renk, s * .24); });
export function daire(x, y, r, dolgu, kenar = null, en = 6) { g.beginPath(); g.arc(x, y, r, 0, 7); if (dolgu) { g.fillStyle = dolgu; g.fill(); } if (kenar) { g.strokeStyle = kenar; g.lineWidth = en; g.stroke(); } }
export function damga(s, x, y, b, renk, p = 1, aci = -.08) {
  if (p <= 0) return;
  g.save(); g.globalAlpha *= sinir(p * 2); g.translate(x, y); g.rotate(aci); const k = 1 + .6 * (1 - sinir(p)) ** 2; g.scale(k, k);
  const en = olc(s, b, 700) + b * .9; kutu(-en / 2, -b * .78, en, b * 1.56, b * .3, KREM, 5);
  g.strokeStyle = renk; g.lineWidth = b * .11; g.beginPath(); g.roundRect(-en / 2 + b * .13, -b * .65, en - b * .26, b * 1.3, b * .22); g.stroke();
  yazi(s, 0, b * .04, b, renk, 700); g.restore();
}
export const hayir = (x, y, p = 1, b = 44) => damga('NO', x, y, b, HAYIR, p);

export function halka(x, y, r, renk, ad) {
  g.save(); golge(.18, 8); daire(x, y, r, renk + '33'); g.restore();
  daire(x, y, r, null, renk, 10);
  if (ad) rozet(ad, x, y - r - 1, 44, renk, '#fff');
}
const jetonlar = new Map();
export function jeton(x, y, r, renk, ad = '') {
  const anahtar = renk + r;
  if (!jetonlar.has(anahtar)) {
    const c = tuval(Math.ceil(r * 4), Math.ceil(r * 4)), onceki = g, m = r * 2; g = c.getContext('2d');
    g.save(); golge(.35, r * .22); daire(m, m, r, renk); g.restore();
    daire(m, m, r * .72, null, 'rgba(255,255,255,.55)', r * .09);
    daire(m, m - r * .17, r * .19, '#fff'); g.beginPath(); g.arc(m, m + r * .38, r * .34, Math.PI, 0); g.fill();
    g = onceki; jetonlar.set(anahtar, c);
  }
  g.drawImage(jetonlar.get(anahtar), x - r * 2, y - r * 2);
  if (ad) rozet(ad, x, y + r + 28, 28, INK, '#fff');
}
export const KUME = [[-150, -90], [0, -125], [150, -90], [-195, 55], [-65, 20], [70, 25], [195, 55], [-110, 155], [30, 165], [150, 150]];
export const BEN = 8;
export const yer = (i, cx, cy, s = 1) => [cx + KUME[i][0] * s, cy + KUME[i][1] * s];
