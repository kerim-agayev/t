// Videonun taşıyıcısı: levha. Hepsi kodla çizilen yeniden kurgudur (ekranda "RECREATION").
import { G, donustur, yaz, onemli, golgeli, rng, kisit, LEVHA } from './motor.js';

/** Köşeler: sekizgen "iki kenarı dikey" (1935 el kitabındaki tanım). r = dış çemberin yarıçapı. */
export function koseler(sekil, r) {
  if (sekil === 'sekizgen') return [...Array(8)].map((_, i) => { const a = -Math.PI * 7 / 8 + i * Math.PI / 4; return [r * Math.cos(a), r * Math.sin(a)]; });
  if (sekil === 'elmas') return [[0, -r], [r, 0], [0, r], [-r, 0]];
  if (sekil === 'kare') { const u = r * 0.76; return [[-u, -u], [u, -u], [u, u], [-u, u]]; }
  if (sekil === 'ucgen') return [[-r, -r * 0.6], [r, -r * 0.6], [0, r * 1.12]];     // ucu aşağıda
  return [...Array(72)].map((_, i) => [r * Math.cos(i / 36 * Math.PI), r * Math.sin(i / 36 * Math.PI)]);
}
export function yol(sekil, r) { const p = new Path2D(); koseler(sekil, r).forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }

/**
 * Levha çizer (merkez x,y).
 * o: sekil, zemin, kenar (iç çerçeve rengi), dis (dış kenar rengi), yazi, yaziRenk, bant ({renk, yazi, p}),
 *    cizgiler (1927 çizimindeki üst/alt çizgiler), ek ([üst, alt]), aci, olcek, id, boya ({zemin, kenar, yaziRenk, p}), direk
 */
export function levha(x, y, r, o = {}) {
  const g = G.g, sekil = o.sekil || 'sekizgen', id = 'levha:' + (o.id || `${Math.round(x)}`);
  donustur(x, y, o.aci || 0, o.olcek || 1, () => {
    if (o.direk) { golgeli(() => { g.fillStyle = '#77736a'; g.fillRect(-r * 0.055, r * 0.7, r * 0.11, o.direk); }, 0.6); }
    const kat = (zeminRenk, kenarRenk, yaziRenk, golge, dis = o.dis) => {
      const ciz = () => { g.fillStyle = dis || zeminRenk; g.fill(yol(sekil, r)); };
      golge ? golgeli(ciz) : ciz();
      g.fillStyle = zeminRenk; g.fill(yol(sekil, r * 0.975));
      if (kenarRenk) { g.strokeStyle = kenarRenk; g.lineWidth = r * 0.042; g.lineJoin = 'miter'; g.stroke(yol(sekil, r * 0.905)); }
      if (o.cizgiler) { g.fillStyle = kenarRenk; for (const s of [-1, 1]) g.fillRect(-r * 0.86, s * r * 0.33 - r * 0.018, r * 1.72, r * 0.036); }
      if (o.bant && o.bant.p > 0) {
        g.save(); g.clip(yol(sekil, r * 0.975)); g.fillStyle = o.bant.renk; g.fillRect(-r, -r * 0.31, 2 * r * Math.min(1, o.bant.p), r * 0.62); g.restore();
      }
      const metin = o.yazi ?? 'STOP';
      if (metin) {
        const boy = (o.yaziBoy || 0.6) * r;
        const renk = o.bant && o.bant.p > 0.9 ? o.bant.yazi : yaziRenk;
        yaz(metin, 0, o.yaziY || 0, { font: `${o.yaziKalin || 800} ${boy}px ${o.yaziAile || 'Overpass'}`, renk, grup: id });
      }
      if (o.ek) o.ek.forEach((s, i) => yaz(s, 0, (i ? 1 : -1) * r * 0.57, { font: `800 ${r * 0.2}px Overpass`, renk: yaziRenk, grup: id }));
    };
    const z = o.zemin || LEVHA.kirmizi, k = o.kenar === undefined ? LEVHA.beyaz : o.kenar, yr = o.yaziRenk || LEVHA.beyaz;
    kat(z, k, yr, true);
    if (o.boya && o.boya.p > 0) {            // boya rulosu: soldan sağa pürüzlü kenarla yeni renk
      const p = kisit(o.boya.p), uc = -r * 1.15 + p * r * 2.35, rr = rng(77), kes = new Path2D();
      kes.moveTo(-r * 1.2, -r * 1.2);
      for (let yy = -r * 1.2; yy <= r * 1.2; yy += r * 0.09) kes.lineTo(uc + (rr() - 0.5) * r * 0.16 * (p < 0.999 ? 1 : 0) + (p >= 0.999 ? r : 0), yy);
      kes.lineTo(-r * 1.2, r * 1.2); kes.closePath();
      g.save(); g.clip(kes); kat(o.boya.zemin, o.boya.kenar, o.boya.yaziRenk, false, o.boya.dis || o.boya.zemin); g.restore();
    }
    onemli(id, 0, 0, r * 1.86, r * 1.86, id);
  });
}

/** Hazır görünümler */
export const MODERN = { zemin: LEVHA.kirmizi, kenar: LEVHA.beyaz, yaziRenk: LEVHA.beyaz, dis: LEVHA.beyaz };
export const SARI = { zemin: LEVHA.sari, kenar: LEVHA.siyah, yaziRenk: LEVHA.siyah, dis: LEVHA.sari };
export const SARI_KIRMIZI = { zemin: LEVHA.sari, kenar: LEVHA.kirmizi, yaziRenk: LEVHA.kirmizi, dis: LEVHA.sari };
export const BEYAZ = { zemin: LEVHA.beyaz, kenar: LEVHA.siyah, yaziRenk: LEVHA.siyah, dis: LEVHA.beyaz };

/** Yazı biçimindeki nokta dizisi (1935: STOP sözcüğü için kırmızı yansıtıcı düğmeler). */
export function noktaYazi(metin, boy, aralik) {
  const anahtar = `n:${metin}:${boy}:${aralik}`;
  if (!G.onbellek.has(anahtar)) {
    const c = new OffscreenCanvas(Math.ceil(boy * metin.length), Math.ceil(boy * 1.3)), x = c.getContext('2d');
    x.font = `900 ${boy}px Overpass`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.letterSpacing = `${boy * 0.06}px`; x.fillText(metin, c.width / 2, c.height / 2);
    const d = x.getImageData(0, 0, c.width, c.height).data, n = [];
    for (let yy = aralik / 2; yy < c.height; yy += aralik) for (let xx = aralik / 2; xx < c.width; xx += aralik)
      if (d[((yy | 0) * c.width + (xx | 0)) * 4 + 3] > 150) n.push([xx - c.width / 2, yy - c.height / 2]);
    n.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    G.onbellek.set(anahtar, n);
  }
  return G.onbellek.get(anahtar);
}

/** Parlayan yansıtıcı düğme. */
export function dugme(x, y, r, renk, a = 1) {
  if (a <= 0) return;
  const g = G.g; g.save(); g.globalAlpha *= a;
  const gr = g.createRadialGradient(x, y, 0, x, y, r * 3); gr.addColorStop(0, renk); gr.addColorStop(0.34, renk); gr.addColorStop(0.36, renk.replace('1)', '0.28)')); gr.addColorStop(1, renk.replace('1)', '0)'));
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 3, 0, 7); g.fill(); g.restore();
}
