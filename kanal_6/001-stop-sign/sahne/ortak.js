// Planların paylaştığı küçük bileşenler.
import { G, donustur, saydam, kart, serit, yaz, damga, onemli, golgeli, yazitipi, olc, kisit, ara, LEVHA } from './motor.js';
import { yol } from './levha.js';

/** p>0 ise (x,y) çevresinde büyüyerek beliren öğe; f(0,0) civarına çizer. */
export function koy(p, x, y, f, bas = 1.18) { if (p <= 0) return; donustur(x, y, 0, bas - (bas - 1) * p, () => saydam(Math.min(1, p * 3), f)); }
/** p ilerlemesiyle verilen yönden kayarak gelen öğe. */
export function gel(p, dx, dy, f) {
  if (p <= 0) return;
  if (p < 0.999) G.oynak++;            // yolda olan öğe yerleşim denetimine girmez (oturunca girer)
  donustur(dx * (1 - p), dy * (1 - p), 0, 1, () => saydam(Math.min(1, p * 3), f));
  if (p < 0.999) G.oynak--;
}

export const rec = (x = 1896, y = 26, ek, o = {}) => damga('canlandirma', x, y, { hiza: 'sag', ek, ...o });
export const asil = (x = 1896, y = 26, ek, o = {}) => damga('belge', x, y, { hiza: 'sag', ek, ...o });
export const kunye = (metin, ek, x = 1896, y = 26, o = {}) => damga('foto', x, y, { hiza: 'sag', metin, ek, ...o });

/** Alıntı kartı: satırlar + kaynak. Merkez koordinatlı. */
export function alinti(satirlar, kaynak, x, y, o = {}) {
  const boy = o.boy || 52, font = yazitipi('alinti', boy), kf = yazitipi('mono', 25, 500);
  const gen = o.gen || Math.max(...satirlar.map((s) => olc(s, font)), olc(kaynak, kf)) + 90;
  const sy = boy * 1.28, yuk = satirlar.length * sy + 120;
  kart(x, y, gen, yuk, { yirtik: true, aci: o.aci ?? -0.8, tohum: satirlar[0].length * 7 });
  donustur(x, y, o.aci ?? -0.8, 1, () => {
    satirlar.forEach((s, i) => yaz(s, 0, -yuk / 2 + 56 + i * sy, { font, renk: G.T.kartInk, grup: 'alinti' + kaynak }));
    yaz(kaynak, 0, yuk / 2 - 38, { font: kf, renk: G.T.ad === 'b' ? '#4c4a42' : G.T.soluk, grup: 'alinti' + kaynak });
  });
  return { gen, yuk };
}

/** Boya numunesi: yırtık kâğıtta renk lekesi, içinde isteğe bağlı yazı. */
export function numune(x, y, w, h, renk, satirlar = [], o = {}) {
  kart(x, y, w, h, { renk, yirtik: true, dis: 9, aci: o.aci ?? 1.2, tohum: w + h });
  donustur(x, y, o.aci ?? 1.2, 1, () => {
    const boy = o.boy || 90;
    satirlar.forEach((s, i) => yaz(s, 0, (i - (satirlar.length - 1) / 2) * boy * 1.15, { tur: o.tur || 'baslik', boy, renk: o.yaziRenk || LEVHA.beyaz, grup: 'numune' + x + y }));
    onemli('numune' + x, 0, 0, w, h, 'numune' + x + y);
  });
}

/** Gece sahnesinde yol: ufka giden iki kenar çizgisi ve kesik orta çizgi. */
export function yolCiz(kayma = 0) {
  const g = G.g; g.save();
  g.fillStyle = '#10141b'; g.beginPath(); g.moveTo(760, 560); g.lineTo(1160, 560); g.lineTo(1960, 1080); g.lineTo(-40, 1080); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(214,210,196,.5)'; g.lineWidth = 7;
  for (const [a, b] of [[770, 20], [1150, 1900]]) { g.beginPath(); g.moveTo(a, 566); g.lineTo(b, 1080); g.stroke(); }
  for (let i = 0; i < 7; i++) {
    const z = ((i + kayma) % 7) / 7, y = 566 + z * z * 520, h = 8 + z * z * 80;
    g.fillStyle = `rgba(233,200,90,${0.25 + z * 0.5})`; g.fillRect(960 - 3 - z * 8, y, 6 + z * 16, h);
  }
  g.restore();
}

/** Küçük şekil (dolu veya çerçeveli). */
export function sekil(ad, x, y, r, dolgu, kenar, kalin = 6) {
  const g = G.g; donustur(x, y, 0, 1, () => { const p = yol(ad, r); if (dolgu) golgeli(() => { g.fillStyle = dolgu; g.fill(p); }, 0.5); if (kenar) { g.strokeStyle = kenar; g.lineWidth = kalin; g.stroke(p); } onemli('sekil' + x + ':' + y, 0, 0, r * 1.7, r * 1.7); });
}

/** Belge görüntüsünden dikdörtgen dilim: [x0,y0,x1,y1] oran, merkez ve genişlik. */
export function dilim(ad, [a0, b0, a1, b1], cx, cy, w, o = {}) {
  const g = G.g, m = G.meta.belge[ad], sw = (a1 - a0) * m.w, sh = (b1 - b0) * m.h, h = w * sh / sw;
  donustur(cx, cy, o.aci || 0, 1, () => {
    golgeli(() => { g.fillStyle = '#f4eee0'; g.fillRect(-w / 2 - 12, -h / 2 - 12, w + 24, h + 24); });
    g.drawImage(G.img[ad], a0 * m.w, b0 * m.h, sw, sh, -w / 2, -h / 2, w, h);
    g.save(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip();
    for (const [isim, p] of o.vurgu || []) {
      if (p <= 0) continue;
      let kalan = m.vurgu[isim].reduce((t, k) => t + (k[2] - k[0]), 0) * Math.min(1, p);
      for (const [x0, y0, x1, y1] of m.vurgu[isim]) {
        if (kalan <= 0) break;
        const gen = Math.min(x1 - x0, kalan) / (a1 - a0) * w; kalan -= x1 - x0;
        const x = -w / 2 + (x0 - a0) / (a1 - a0) * w, y = -h / 2 + (y0 - b0) / (b1 - b0) * h, yh = (y1 - y0) / (b1 - b0) * h;
        g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = G.T.ad === 'b' ? 'rgba(47,196,214,.42)' : G.T.isaret; g.fillRect(x - 3, y, gen + 6, yh); g.restore();
        g.fillStyle = G.T.ad === 'b' ? '#0f8c9d' : G.T.vurgu; g.fillRect(x - 3, y + yh - 1, gen + 6, Math.max(3, w / 300));
      }
    }
    g.restore();
    onemli('dilim:' + ad + b0, 0, 0, w, h, 'belge:' + ad);
  });
  return { w, h, X: (a) => cx + ((a - a0) / (a1 - a0) - 0.5) * w, Y: (b) => cy + ((b - b0) / (b1 - b0) - 0.5) * h };
}

/** İki #rrggbb rengi arasında karışım. */
export function karistir(a, b, p) { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(ara(v, B[i], kisit(p))).toString(16).padStart(2, '0')).join(''); }

/** Zaman çizgisinde yıl noktası. */
export function yilNoktasi(x, y, yil, p) {
  koy(p, x, y, () => { const g = G.g; g.fillStyle = G.T.ink; g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill(); yaz(yil, 0, 66, { tur: 'baslik', boy: 52 }); });
}
