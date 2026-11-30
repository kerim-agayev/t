// Saf hesap (three yok; mekanik_test.mjs de bunu kullanır). Birim: ayak (ft).
// Eksenler: +x izleyicinin sağı, +y yukarı, +z izleyiciye. Türk dolabın arkasında (-z), +z'ye bakar.
// İç düzen K3'e (Mitchell 1857) göre yeniden kurgu; kaynakta ölçü verilmeyen her boyut bizim seçimimiz.
import { clamp01 } from './math.js';

export const D = { x: 1.75, z: 1.0, alt: 0.25, ust: 2.75, duvar: 0.06 };   // K1: 3½ × 2 × 2½ ft (+ tekerlek)
export const BOLME_X = -D.x + (2 * D.x) / 3;                               // dar sol bölme ≈ üçte bir
export const ZEMIN = 0.95;                                                  // üst bölmelerin tabanı
export const ARKA_Z = -0.17;                                                // ince kapak düzlemi; gerisi gizli alan
export const CEKMECE = { z0: -0.13, z1: 0.98, y0: 0.32, y1: 0.9, cek: 0.85 }; // derinlik dolaptan kısa

export const UST = { x: 0, z: -0.2, kare: 0.1875, y: D.ust + 0.045 };        // Türk'ün tahtası (üstte)
export const KUCUK = { x: 0.34, z: -0.5, kare: 0.1, y: 1.45 };               // içerideki numaralı tahta
export const K = UST.kare / KUCUK.kare;                                      // pantograf büyütmesi
/** Plan görünüşünde benzerlik merkezi: E = P + K (T - P) */
export const PIVOT = { x: (K * KUCUK.x - UST.x) / (K - 1), z: (K * KUCUK.z - UST.z) / (K - 1) };
export const PANTO = { y: 2.38, L: 0.98 };

export const OMUZ = [0.62, 4.15, -1.34];
export const KOL = { ust: 1.36, alt: 1.36 };
export const MINDER = [1.17, UST.y + 0.2, -0.45];

/** f: 0..7 (a..h), r: 0..7 (1..8). a sütunu Türk'ün solunda (+x). */
export const kare = (T, f, r) => [T.x + (3.5 - f) * T.kare, T.y, T.z + (r - 3.5) * T.kare];
export const ad2 = (s) => [s.charCodeAt(0) - 97, Number(s[1]) - 1];
export const pantoUc = (hx, hz) => [PIVOT.x + (hx - PIVOT.x) / K, PIVOT.z + (hz - PIVOT.z) / K];

/** İki kollu eklem (3B). kutup: dirseğin çıkacağı yön. */
export function dirsek(A, B, a, b, kutup) {
  const e = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], u = Math.hypot(...e), d = Math.min(a + b - 1e-4, Math.max(Math.abs(a - b) + 1e-4, u));
  for (let i = 0; i < 3; i++) e[i] /= u || 1;
  const c = (a * a + d * d - b * b) / (2 * a * d), s = Math.sqrt(Math.max(0, 1 - c * c));
  const ic = e[0] * kutup[0] + e[1] * kutup[1] + e[2] * kutup[2], p = kutup.map((k, i) => k - ic * e[i]), pl = Math.hypot(...p) || 1;
  return A.map((v, i) => v + e[i] * a * c + (p[i] / pl) * a * s);
}
/** Pantograf noktaları: O sabit, A dirsek, E çıkış, T kalem ucu; BT ve TD çubukları paralelkenar kurar. */
export function pantograf(hx, hz) {
  const O = [PIVOT.x, PANTO.y, PIVOT.z], E = [hx, PANTO.y, hz];
  // dirsek her zaman dolabın içine (sol öne) kırılır
  const A = dirsek(O, E, PANTO.L, PANTO.L, [0.15, 0, 1]);
  const ara = (P, Q) => P.map((v, i) => v + (Q[i] - v) / K);
  const T = ara(O, E), B = ara(O, A), Dn = ara(A, E).map((v, i) => v);
  const Dd = A.map((v, i) => v + (T[i] - B[i]));
  return { O, A, E, T, B, D: Dd, Dn };
}

// ---------------------------------------------------------------- oyun
/** Kısa, kurallı bir açılış (temsili oyun). Türk hep ilk oynar. */
export const HAMLE = [
  { kim: 'turk', a: 'e2', b: 'e4' }, { kim: 'rakip', a: 'e7', b: 'e5' },
  { kim: 'turk', a: 'g1', b: 'f3' }, { kim: 'rakip', a: 'b8', b: 'c6' },
  { kim: 'turk', a: 'f1', b: 'c4' }, { kim: 'rakip', a: 'f8', b: 'c5' },
  { kim: 'turk', a: 'c2', b: 'c3' },
];
const DIZI = ['kale', 'at', 'fil', 'vezir', 'sah', 'fil', 'at', 'kale'];
export function baslangic() {
  const t = [];
  for (let f = 0; f < 8; f++) {
    t.push({ kim: 'turk', tur: DIZI[f], f, r: 0 }, { kim: 'turk', tur: 'piyon', f, r: 1 },
      { kim: 'rakip', tur: DIZI[f], f, r: 7 }, { kim: 'rakip', tur: 'piyon', f, r: 6 });
  }
  return t;
}
const yum = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const karis = (A, B, k) => A.map((v, i) => v + (B[i] - v) * k);
const aralik = (p, a, b) => yum((p - a) / (b - a));
const YUKARI = 0.42;   // elin tahtadan yüksekliği (taş taşırken)
const TUT = 0.2;       // tutma yüksekliği (taşın tepesi)

/**
 * h: hamle zamanı; tam kısım hamle sırası, kesir hamlenin ilerlemesi. -> taş konumları, el, diskler, küçük tahta.
 * Türk hamlesi: 0-.12 küçük tahtada taş, .12-.34 el kaynağa, .34-.44 tutar, .44-.74 taşır, .74-.84 bırakır, .84-1 mindere.
 * Rakip hamlesi: .08-.2 taş kalkar (disk düşer), .2-.55 taşınır, .55-.65 konur (disk kalkar), .72-.9 küçük tahtada kopya.
 */
export function oyun(h) {
  const tas = baslangic().map((p) => ({ ...p, x: kare(UST, p.f, p.r)[0], y: UST.y, z: kare(UST, p.f, p.r)[2], kf: p.f, kr: p.r, dus: -9 }));
  let el = MINDER.slice(), kavra = 0, uc = 0;     // uc: pantograf ucunun delikte oluşu 0..1
  const son = Math.min(HAMLE.length, Math.max(0, h));
  for (let i = 0; i < HAMLE.length && i < son; i++) {
    const m = HAMLE[i], p = Math.min(1, son - i), [af, ar] = ad2(m.a), [bf, br] = ad2(m.b);
    const s = tas.find((q) => q.f === af && q.r === ar && q.kim === m.kim);
    const A = kare(UST, af, ar), B = kare(UST, bf, br);
    const yukari = (P, y) => [P[0], UST.y + y, P[2]];
    if (m.kim === 'turk') {
      if (p >= 0.08) { s.kf = bf; s.kr = br; }
      if (p < 0.34) el = karis(MINDER, yukari(A, YUKARI), aralik(p, 0.12, 0.34));
      else if (p < 0.44) { el = yukari(A, YUKARI - (YUKARI - TUT) * Math.sin(Math.PI * aralik(p, 0.34, 0.44) / 2)); kavra = aralik(p, 0.4, 0.44); }
      else if (p < 0.74) {
        const kalk = aralik(p, 0.44, 0.52), git = aralik(p, 0.52, 0.74);
        el = yukari(karis(A, B, git), TUT + (YUKARI - TUT) * kalk); kavra = 1;
      } else if (p < 0.84) { el = yukari(B, YUKARI - (YUKARI - TUT) * aralik(p, 0.74, 0.8)); kavra = 1 - aralik(p, 0.8, 0.84); }
      else el = karis(yukari(B, TUT), MINDER, aralik(p, 0.84, 1));
      if (p >= 0.84) el[1] += 0.35 * Math.sin(Math.PI * aralik(p, 0.84, 1));
      if (p >= 0.44 && p < 0.82) { s.x = el[0]; s.z = el[2]; s.y = Math.max(UST.y, el[1] - TUT); }
      else if (p >= 0.82) { s.x = B[0]; s.z = B[2]; s.y = UST.y; }
      if (p >= 0.82) { s.f = bf; s.r = br; }
      if (p < 1) uc = Math.max(aralik(p, 0.34, 0.4) * (1 - aralik(p, 0.44, 0.48)), aralik(p, 0.76, 0.8) * (1 - aralik(p, 0.84, 0.88)));
    } else {
      const kalk = aralik(p, 0.08, 0.2), git = aralik(p, 0.2, 0.55), in_ = aralik(p, 0.55, 0.65);
      const P = karis(A, B, git);
      s.x = P[0]; s.z = P[2]; s.y = UST.y + 0.45 * (kalk - in_);
      if (p >= 0.1 && p < 0.62) { s.dus = i + 0.1; s.kalkik = true; s.eskiF = af; s.eskiR = ar; }
      if (p >= 0.62) { s.f = bf; s.r = br; s.kalkik = false; }
      if (p >= 0.8) { s.kf = bf; s.kr = br; }
    }
  }
  // disk: yalnız rakibin (mıknatıslı) taşı karedeyken yukarıda; boşalınca düşüp sönümle salınır
  const disk = new Map();
  for (const s of tas) if (s.kim === 'rakip' && !s.kalkik) disk.set(s.f + 8 * s.r, { yukari: 1, salin: 0 });
  for (let i = 0; i < HAMLE.length && i < son; i++) {
    const m = HAMLE[i]; if (m.kim !== 'rakip') continue;
    const [af, ar] = ad2(m.a), dt = son - (i + 0.1);
    if (dt > 0) disk.set(af + 8 * ar, { yukari: 0, salin: Math.exp(-dt * 2.2) * Math.sin(dt * 26) });
  }
  return { tas, el, kavra, uc, disk };
}

// ---------------------------------------------------------------- at turu (Warnsdorff)
export function atTuru(f = 7, r = 0) {
  const A = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
  const gor = new Set([f + 8 * r]), yol = [[f, r]];
  const komsu = (x, y) => A.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && a < 8 && b >= 0 && b < 8 && !gor.has(a + 8 * b));
  while (yol.length < 64) {
    const [x, y] = yol[yol.length - 1];
    const k = komsu(x, y).map((q) => [komsu(...q).length, Math.hypot(q[0] - 3.5, q[1] - 3.5), q]).sort((p, q) => p[0] - q[0] || q[1] - p[1])[0];
    if (!k) break;
    yol.push(k[2]); gor.add(k[2][0] + 8 * k[2][1]);
  }
  return yol;
}

// ---------------------------------------------------------------- içerideki oyuncu
const ZO = -0.56;
const P = (x, y, z = ZO) => [x, y, z];
/** Gövde noktaları; bacak ve kollar sol/sağ çift. */
function oturan(hx, { el = null, diz = 0.62, dizX = 1.35, ayakX = 2.78 } = {}) {
  const bas = P(hx + 0.46, 1.9);
  return {
    kalca: P(hx, 0.52), bel: P(hx - 0.02, 1.08), omuz: P(hx + 0.2, 1.62), bas,
    diz: [P(hx + dizX, diz, ZO + 0.17), P(hx + dizX, diz, ZO - 0.17)],
    ayak: [P(hx + ayakX, 0.47, ZO + 0.17), P(hx + ayakX, 0.47, ZO - 0.17)],
    el: el || [P(hx + 0.55, 1.12, ZO + 0.19), P(hx + 0.55, 1.12, ZO - 0.19)],
  };
}
export const DURUS = {
  bas: oturan(-1.35),                                     // gösteri başı: dar bölmenin arkasında
  buyuk: oturan(-0.2, { diz: 1.06, dizX: 0.95, ayakX: 1.75 }),                     // kaydıktan sonra: dizler taban açıklığında
  oyun: oturan(-0.78, { diz: 1.06, dizX: 1.05, ayakX: 2.3, el: [P(0.12, 1.5, ZO + 0.19), P(0.0, 1.55, ZO - 0.19)] }),
};
export const KALINLIK = { bas: 0.27, govde: 0.23, uyluk: 0.14, baldir: 0.1, kol: 0.09 };
export const KOL_BOY = [0.8, 0.8];
const ara = (a, b, k) => (Array.isArray(a) ? (Array.isArray(a[0]) ? a.map((v, i) => karis(v, b[i], k)) : karis(a, b, k)) : a + (b - a) * k);
/** konum: 0 başlangıç, 1 büyük bölme, 2 oyun düzeni (ara değerler geçiş). */
export function durus(konum) {
  const k = Math.max(0, Math.min(2, konum)), [A, B, t] = k <= 1 ? [DURUS.bas, DURUS.buyuk, k] : [DURUS.buyuk, DURUS.oyun, k - 1];
  return Object.fromEntries(Object.keys(A).map((n) => [n, ara(A[n], B[n], t)]));
}
/** Oyuncunun kapladığı noktalar (kapsül örnekleri): [x,y,z,yarıçap] */
export function hacim(J) {
  const b = J.boy || 1, cik = [];
  const kap = (a, c, r) => { for (let i = 0; i <= 8; i++) cik.push([...karis(a, c, i / 8), r * b]); };
  kap(J.kalca, J.bel, KALINLIK.govde); kap(J.bel, J.omuz, KALINLIK.govde); kap(J.bas, J.bas, KALINLIK.bas);
  for (const i of [0, 1]) {
    const s = i ? -1 : 1, kok = [J.kalca[0], J.kalca[1], J.kalca[2] + 0.13 * s], om = [J.omuz[0], J.omuz[1], J.omuz[2] + 0.19 * s];
    kap(kok, J.diz[i], KALINLIK.uyluk); kap(J.diz[i], J.ayak[i], KALINLIK.baldir);
    const d = dirsek(om, J.el[i], KOL_BOY[0] * b, KOL_BOY[1] * b, J.boy ? [0, 1, 0] : [0.1, -1, 0]);
    kap(om, d, KALINLIK.kol); kap(d, J.el[i], KALINLIK.kol);
  }
  return cik;
}
