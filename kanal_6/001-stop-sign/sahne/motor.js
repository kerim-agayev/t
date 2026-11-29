// Çizim motoru: yükleme, zaman yardımcıları, kâğıt kolaj araçları ve yerleşim kaydı.
// Her kare t'nin saf fonksiyonudur; rastgelelik yalnız tohumludur.
import { TEMALAR, FONTLAR, LEVHA } from './tema.js';

export const G = { c: null, g: null, W: 1920, H: 1080, olcek: 1, T: TEMALAR.a, img: {}, veri: {}, meta: null, kayit: [], oynak: 0, onbellek: new Map() };
export const ALT_SINIR = 918;                 // karenin alt %15'i boş kalır (izleyicinin açtığı altyazı için)

export const kisit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ara = (a, b, p) => a + (b - a) * p;
export const cik = (x) => 1 - (1 - x) ** 3;
export const gir = (x) => x ** 3;
export const yumusak = (x) => x * x * (3 - 2 * x);
export const geri = (x) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
export const adimla = (t, fps = 12) => Math.floor(t * fps + 1e-6) / fps;
export function rng(tohum) { let s = (tohum * 2654435761) % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
export const ozet = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 17);

// ------------------------------------------------------------------ yükleme
export async function yukle(stil) {
  G.T = TEMALAR[stil] || TEMALAR.a;
  G.c = document.getElementById('c');
  G.c.width = innerWidth; G.c.height = innerHeight;
  G.g = G.c.getContext('2d');
  G.olcek = G.c.width / G.W;
  await Promise.all(FONTLAR.map(async ([aile, dosya, kalin]) => {
    const f = new FontFace(aile, `url(varlik/font/${dosya})`, { weight: kalin });
    await f.load(); document.fonts.add(f);
  }));
  G.meta = await (await fetch('varlik/varlik.json')).json();
  G.veri.harita = await (await fetch('varlik/harita/abd.json')).json();
  const liste = [];
  for (const ad of Object.keys(G.meta.belge)) liste.push([ad, `varlik/belge/${ad}.jpg`]);
  for (const ad of Object.keys(G.meta.foto)) {
    if (G.meta.foto[ad].kaynak) liste.push([ad, `varlik/foto/${ad}.png`]);
    else { liste.push([`${ad}_renk`, `varlik/foto/${ad}_renk.jpg`]); liste.push([`${ad}_nokta`, `varlik/foto/${ad}_nokta.jpg`]); }
  }
  for (const ad of ['zemin_a', 'zemin_b', 'zemin_c', 'kart', 'gece']) liste.push([ad, `varlik/doku/${ad}.jpg`]);
  for (const i of [0, 1]) liste.push([`gren_${i}`, `varlik/doku/gren_${i}.png`]);
  await Promise.all(liste.map(async ([ad, yol]) => {
    const im = new Image(); im.src = yol; await im.decode(); G.img[ad] = im;
  }));
}

export const yazitipi = (tur, boy, kalin) => {
  const f = G.T[tur] || { aile: tur, kalin: 700 };
  return `${kalin || f.kalin} ${boy * (f.olcek || 1)}px ${f.aile}`;
};

// ------------------------------------------------------------------ yerleşim kaydı
function kutuHesapla(x0, y0, x1, y1) {
  const m = G.g.getTransform(), s = G.olcek;
  const k = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [(m.a * x + m.c * y + m.e) / s, (m.b * x + m.d * y + m.f) / s]);
  const xs = k.map((p) => p[0]), ys = k.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
export function kaydet(tur, ad, x0, y0, x1, y1, grup) {
  G.kayit.push({ tur, ad, kutu: kutuHesapla(x0, y0, x1, y1), alfa: G.g.globalAlpha, grup: grup || ad, oynak: G.oynak > 0 });
}
/** Alt bölgeye girmemesi ve üstüne yazı binmemesi gereken görsel (merkez, boyut). */
export const onemli = (ad, cx, cy, w, h, grup) => kaydet('gorsel', ad, cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, grup);

// ------------------------------------------------------------------ temel çizim
export function donustur(x, y, aci, olcek, f) {
  const g = G.g; g.save(); g.translate(x, y); if (aci) g.rotate(aci * Math.PI / 180); if (olcek !== 1) g.scale(olcek, olcek); f(); g.restore();
}
export function saydam(a, f) { if (a <= 0.001) return; const g = G.g; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); }

/** Yazı çizer ve kutusunu yerleşim denetimine yazar. y = optik orta. */
export function yaz(metin, x, y, o = {}) {
  const g = G.g;
  g.save();
  g.font = o.font || yazitipi(o.tur || 'etiket', o.boy || 48, o.kalin);
  g.textAlign = o.hiza || 'center'; g.textBaseline = 'alphabetic';
  if (o.aralik) g.letterSpacing = `${o.aralik}px`;
  const m = g.measureText(metin);
  const yuk = m.actualBoundingBoxAscent, alt = m.actualBoundingBoxDescent;
  const by = y + (yuk - alt) / 2;
  g.fillStyle = o.renk || G.T.ink;
  g.fillText(metin, x, by);
  const sol = x - m.actualBoundingBoxLeft, sag = x + m.actualBoundingBoxRight;
  kaydet('yazi', metin, sol, by - yuk, sag, by + alt, o.grup);
  g.restore();
  return m.width;
}
export function olc(metin, font, aralik) { const g = G.g; g.save(); g.font = font; if (aralik) g.letterSpacing = `${aralik}px`; const w = g.measureText(metin).width; g.restore(); return w; }

export function yirtikYol(w, h, tohum, diş = 7, adim = 26) {
  const r = rng(tohum), p = new Path2D();
  const x0 = -w / 2, y0 = -h / 2;
  p.moveTo(x0, y0 + r() * diş);
  for (let x = x0 + adim; x < w / 2; x += adim * (0.6 + r() * 0.8)) p.lineTo(x, y0 + (r() - 0.5) * diş * 2);
  p.lineTo(w / 2, y0 + (r() - 0.5) * diş);
  p.lineTo(w / 2 - r() * diş, h / 2 - r() * diş);
  for (let x = w / 2 - adim; x > x0; x -= adim * (0.6 + r() * 0.8)) p.lineTo(x, h / 2 + (r() - 0.5) * diş * 2);
  p.lineTo(x0 + r() * diş, h / 2);
  p.closePath();
  return p;
}
export function golgeli(f, guc = 1) {
  const g = G.g; g.save();
  g.shadowColor = `rgba(24,16,6,${0.34 * guc})`; g.shadowBlur = 26 * G.olcek * guc; g.shadowOffsetY = 12 * G.olcek * guc; g.shadowOffsetX = 4 * G.olcek * guc;
  f(); g.restore();
}
/** Kâğıt kart (merkez koordinatlı). */
export function kart(x, y, w, h, o = {}) {
  donustur(x, y, o.aci || 0, o.olcek || 1, () => {
    const g = G.g, p = o.yirtik ? yirtikYol(w, h, o.tohum || ozet(w + 'x' + h), o.dis || 6) : (() => { const q = new Path2D(); q.rect(-w / 2, -h / 2, w, h); return q; })();
    golgeli(() => { g.fillStyle = o.renk || G.T.kart; g.fill(p); }, o.golge ?? 1);
    kaydet('kagit', 'kart', -w / 2, -h / 2, w / 2, h / 2);
    if (!o.renk || o.doku) { g.save(); g.clip(p); g.globalAlpha *= 0.55; g.globalCompositeOperation = 'multiply'; g.drawImage(G.img.kart, -w / 2 - 20, -h / 2 - 20, w + 40, h + 40); g.restore(); }
    if (o.icerik) o.icerik(g);
  });
}
/** Yırtık kâğıt şerit üstünde yazı. satirlar: dizi veya tek metin. Merkez koordinatlı. */
export function serit(satirlar, x, y, o = {}) {
  const dizi = Array.isArray(satirlar) ? satirlar : [satirlar];
  const tur = o.tur || 'baslik', boy = o.boy || 76, font = o.font || yazitipi(tur, boy, o.kalin);
  const sy = boy * (o.satirYuk || 1.2);
  const gen = Math.max(...dizi.map((s) => olc(s, font, o.aralik))) + boy * (o.ic ?? 0.9);
  const yuk = sy * dizi.length + boy * 0.35;
  let cx = x;
  if (o.hiza === 'sol') cx = x + gen / 2; else if (o.hiza === 'sag') cx = x - gen / 2;
  donustur(cx, y, o.aci ?? -1.2, o.olcek || 1, () => {
    const g = G.g, p = yirtikYol(gen, yuk, ozet(dizi.join('')), 5);
    golgeli(() => { g.fillStyle = o.zemin || G.T.serit; g.fill(p); }, 0.8);
    kaydet('kagit', 'serit:' + dizi[0], -gen / 2, -yuk / 2, gen / 2, yuk / 2, o.grup || dizi.join(' '));
    dizi.forEach((s, i) => yaz(s, 0, (i - (dizi.length - 1) / 2) * sy, { font, renk: o.renk || G.T.seritInk, grup: o.grup || dizi.join(' '), aralik: o.aralik }));
  });
  return gen;
}
const DAMGA = { belge: 'ORIGINAL DOCUMENT', canlandirma: 'RECREATION', populer: 'POPULAR EXPLANATION' };
/** Dürüstlük damgası veya fotoğraf künyesi. x,y = sol üst (hiza:'sag' ise sağ üst). */
export function damga(tur, x, y, o = {}) {
  const g = G.g, boy = tur === 'foto' ? 25 : 30, font = yazitipi('mono', boy);
  const metin = o.metin || DAMGA[tur], ek = o.ek;
  const gen = Math.max(olc(metin, font), ek ? olc(ek, yazitipi('mono', 24, 500)) : 0) + 30, yuk = ek ? 84 : boy + 24;
  const x0 = o.hiza === 'sag' ? x - gen : x;
  donustur(x0 + gen / 2, y + yuk / 2, o.aci ?? (tur === 'foto' ? 0 : -2), o.olcek || 1, () => {
    const renk = G.T.damga[tur];
    golgeli(() => { g.fillStyle = G.T.ad === 'b' ? '#1b1e21' : G.T.kart; g.fillRect(-gen / 2, -yuk / 2, gen, yuk); }, 0.45);
    kaydet('kagit', 'damga:' + metin, -gen / 2, -yuk / 2, gen / 2, yuk / 2, 'damga' + x + ':' + y);
    if (tur !== 'foto') { g.strokeStyle = renk; g.lineWidth = 4; g.strokeRect(-gen / 2 + 3, -yuk / 2 + 3, gen - 6, yuk - 6); }
    yaz(metin, 0, ek ? -16 : 0, { font, renk, grup: 'damga' + x + ':' + y });
    if (ek) yaz(ek, 0, 20, { font: yazitipi('mono', 24, 500), renk, grup: 'damga' + x + ':' + y });
  });
}

// ------------------------------------------------------------------ elle çizilen işaretler
function parcali(noktalar, p, renk, kalin) {
  const g = G.g;
  if (p <= 0) return;
  let top = 0; const u = [];
  for (let i = 1; i < noktalar.length; i++) { const d = Math.hypot(noktalar[i][0] - noktalar[i - 1][0], noktalar[i][1] - noktalar[i - 1][1]); u.push(d); top += d; }
  let kalan = top * Math.min(1, p);
  g.save(); g.strokeStyle = renk || G.T.vurgu; g.lineWidth = kalin || 9; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(...noktalar[0]);
  for (let i = 1; i < noktalar.length && kalan > 0; i++) {
    const o = Math.min(1, kalan / u[i - 1]);
    g.lineTo(ara(noktalar[i - 1][0], noktalar[i][0], o), ara(noktalar[i - 1][1], noktalar[i][1], o)); kalan -= u[i - 1];
  }
  g.stroke(); g.restore();
}
export function cizgi(x1, y1, x2, y2, p, o = {}) {
  const r = rng(ozet([x1, y1, x2, y2].join())), n = 10, k = o.titreme ?? 4;
  const dizi = [...Array(n + 1)].map((_, i) => [ara(x1, x2, i / n) + (r() - 0.5) * k, ara(y1, y2, i / n) + (r() - 0.5) * k + Math.sin(i / n * Math.PI) * (o.egri || 0)]);
  parcali(dizi, p, o.renk, o.kalin);
}
export function halka(cx, cy, rx, ry, p, o = {}) {
  const r = rng(ozet([cx, cy, rx].join())), n = 56, bas = -2.4;
  const dizi = [...Array(n + 1)].map((_, i) => { const a = bas + i / n * Math.PI * 2.12, s = 1 + (r() - 0.5) * 0.025 + i / n * 0.035; return [cx + Math.cos(a) * rx * s, cy + Math.sin(a) * ry * s]; });
  parcali(dizi, p, o.renk, o.kalin);
}
export function ok(x1, y1, x2, y2, p, o = {}) {
  const ex = o.egri ?? 60, mx = (x1 + x2) / 2 - (y2 - y1) / Math.hypot(x2 - x1, y2 - y1) * ex, my = (y1 + y2) / 2 + (x2 - x1) / Math.hypot(x2 - x1, y2 - y1) * ex;
  const n = 24, dizi = [...Array(n + 1)].map((_, i) => { const t = i / n; return [(1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2, (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2]; });
  parcali(dizi, p, o.renk, o.kalin);
  if (p >= 0.98) {
    const a = Math.atan2(y2 - my, x2 - mx), u = o.uc || 30;
    parcali([[x2 - u * Math.cos(a - 0.5), y2 - u * Math.sin(a - 0.5)], [x2, y2], [x2 - u * Math.cos(a + 0.5), y2 - u * Math.sin(a + 0.5)]], 1, o.renk, o.kalin);
  }
}
export function carpi(x, y, r, p, o = {}) {
  cizgi(x - r, y - r, x + r, y + r, p * 2, { renk: o.renk, kalin: o.kalin || 16 });
  cizgi(x + r, y - r, x - r, y + r, p * 2 - 1, { renk: o.renk, kalin: o.kalin || 16 });
}

// ------------------------------------------------------------------ fotoğraf ve belge
export function belgeYer(ad, cx, cy, w) { const m = G.meta.belge[ad], h = w * m.h / m.w; return { w, h, x: cx - w / 2, y: cy - h / 2 }; }
/**
 * Belge sayfası (kâğıt). o: aci, olcek, vurgu: [[ad, p], ...], kes: [üst, alt] (sayfa oranı: yalnız bu dilim), isimsiz
 * Dönen değer: oran koordinatını sahne koordinatına çeviren yer bilgisi.
 */
export function belge(ad, cx, cy, w, o = {}) {
  const g = G.g, m = G.meta.belge[ad], [k0, k1] = o.kes || [0, 1];
  const h = w * m.h * (k1 - k0) / m.w;
  donustur(cx, cy, o.aci || 0, o.olcek || 1, () => {
    golgeli(() => { g.fillStyle = '#f4eee0'; g.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20); });
    g.drawImage(G.img[ad], 0, m.h * k0, m.w, m.h * (k1 - k0), -w / 2, -h / 2, w, h);
    for (const [isim, p] of o.vurgu || []) {
      if (p <= 0) continue;
      const kutular = m.vurgu[isim]; const top = kutular.reduce((a, k) => a + (k[2] - k[0]), 0); let kalan = top * Math.min(1, p);
      for (const [a0, b0, a1, b1] of kutular) {
        if (kalan <= 0) break;
        const gen = Math.min(a1 - a0, kalan); kalan -= a1 - a0;
        const x = -w / 2 + a0 * w, y = -h / 2 + (b0 - k0) / (k1 - k0) * h, yh = (b1 - b0) / (k1 - k0) * h;
        g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = G.T.ad === 'b' ? 'rgba(47,196,214,.42)' : G.T.isaret; g.fillRect(x - 3, y, gen * w + 6, yh); g.restore();
        g.fillStyle = G.T.ad === 'b' ? '#0f8c9d' : G.T.vurgu; g.fillRect(x - 3, y + yh - 1, gen * w + 6, Math.max(3, w / 300));
      }
    }
    onemli('belge:' + ad, 0, 0, w, h, o.grup || 'belge:' + ad);
  });
  return { w, h, X: (a) => cx + (a - 0.5) * w * (o.olcek || 1), Y: (b) => cy + ((b - k0) / (k1 - k0) - 0.5) * h * (o.olcek || 1) };
}
/** Fotoğrafı kareyi kaplayacak şekilde, (odakX, odakY) kaynak oranı merkezde, z yakınlığıyla çizer. */
export function tamFoto(ad, z = 1, odakX = 0.5, odakY = 0.5, o = {}) {
  const im = G.img[ad], kap = Math.max(G.W / im.width, G.H / im.height) * z;
  const w = im.width * kap, h = im.height * kap;
  const x = kisit(G.W / 2 - odakX * w, G.W - w, 0), y = kisit(G.H / 2 - odakY * h, G.H - h, 0);
  saydam(o.alfa ?? 1, () => { G.g.drawImage(im, x, y, w, h); kaydet('tam', ad, 0, 0, 1920, 1080); });   // yalnız boş kare denetimi için
  return { x, y, s: kap };
}
/** Kesme (saydam PNG) fotoğraf parçası: merkez ve yükseklik. */
export function kesme(ad, cx, cy, yukseklik, o = {}) {
  const im = G.img[ad], w = yukseklik * im.width / im.height;
  donustur(cx, cy, o.aci || 0, o.olcek || 1, () => { G.g.drawImage(im, -w / 2, -yukseklik / 2, w, yukseklik); onemli('kesme:' + ad, 0, 0, w * 0.9, yukseklik * 0.92, o.grup || 'kesme:' + ad); });
  return w;
}

// ------------------------------------------------------------------ zemin, gren, gece
export function zemin(ad) { G.g.drawImage(G.img[ad || G.T.zemin], 0, 0, G.W, G.H); }
export function gren(t) { saydam(0.55, () => G.g.drawImage(G.img[`gren_${Math.floor(t * 12) % 2}`], 0, 0, G.W, G.H)); }
export function geceZemin() { G.g.drawImage(G.img.gece, 0, 0, G.W, G.H); }
/** Far ışığı konisi (kaynak noktadan hedefe). */
export function far(x, y, hx, hy, yarim, guc = 1) {
  if (guc <= 0) return;
  const g = G.g, a = Math.atan2(hy - y, hx - x), u = Math.hypot(hx - x, hy - y) * 1.35;
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [genislik, alfa] of [[yarim, 0.10], [yarim * 0.66, 0.10], [yarim * 0.36, 0.11]]) {
    const gr = g.createRadialGradient(x, y, 0, x, y, u);
    gr.addColorStop(0, `rgba(255,236,186,${alfa * guc})`); gr.addColorStop(0.72, `rgba(255,236,186,${alfa * 0.8 * guc})`); gr.addColorStop(1, 'rgba(255,236,186,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(x, y); g.arc(x, y, u, a - genislik, a + genislik); g.closePath(); g.fill();
  }
  g.restore();
}
export { LEVHA };
