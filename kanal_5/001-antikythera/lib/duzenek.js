// Düzenek verisi (milimetre). Sahne ve disli_test.mjs aynı veriyi kullanır.
// Diş sayıları ve kanıt durumu: Freeth ve ark. 2006, Nature Ek Not 3 (dişli tablosu); n3 = 57 ve o1 = 60: 2008 Ek Notları.
// Modül: her bağlı çift için, 2006 tablosundaki iç/dış yarıçapların ortalamasından (pim-yuva çifti eksen
// kaçıklığına göre ayarlı). Aks konumları bu yarıçaplardan hesaplanmış KENDİ yerleşimimizdir (taramadan kopya
// değil): bağlar geçişir, aynı katmanda çakışma yoktur.
import { TAU } from './kinematik.js';

export const MOD = {
  b1: 0.582, b2: 0.484, c1: 0.484, l1: 0.484, c2: 0.451, d1: 0.451, d2: 0.478, e2: 0.478, e1: 0.56, b3: 0.56,
  l2: 0.495, m1: 0.495, m2: 0.513, n1: 0.513, m3: 0.466, e3: 0.466, e4: 0.529, f1: 0.529, e5: 0.512, k1: 0.512,
  k2: 0.534, e6: 0.534, f2: 0.515, g1: 0.515, g2: 0.447, h1: 0.447, h2: 0.440, i1: 0.440, n3: 0.417, o1: 0.417,
};

const Z = {
  b1: 223, b2: 64, b3: 32, c1: 38, c2: 48, d1: 24, d2: 127, e1: 32, e2: 32, e3: 223, e4: 188, e5: 50, e6: 50, f1: 53, f2: 30,
  g1: 54, g2: 20, h1: 60, h2: 15, i1: 60, k1: 50, k2: 50, l1: 38, l2: 53, m1: 96, m2: 15, m3: 27, n1: 53, n3: 57, o1: 60,
};
// korunmuş olmayan (varsayılan) dişliler: 2006 ve 2008 modellerinde kırmızı/italik
export const VARSAYIM = new Set(['m3', 'n1', 'n3']);
// ön yüzden arkaya katman sırası; bağlı çiftler aynı katmanda
export const KATMAN = {
  b1: 0, b2: 1, c1: 1, l1: 1, e1: 2, b3: 2, c2: 3, d1: 3, d2: 4, e2: 4, l2: 5, m1: 5, m3: 6, e3: 6, e4: 7, f1: 7, e5: 7, k1: 7,
  e6: 8, k2: 8, f2: 9, g1: 9, m2: 9, n1: 9, g2: 10, h1: 10, n3: 10, o1: 10, h2: 11, i1: 11,
};
export const zKatman = (k) => (k === 0 ? 0 : -2.8 - (k - 1) * 2.5);
export const KALINLIK = { b1: 2.7, b2: 2.2, m1: 2.0 };
export const ARKA_Z = -36;        // arka kadran levhası
export const ON_Z = 17;           // ön kadran levhası

const K = {
  b: [0, 0], c: [11.557, 21.812], d: [16.088, 37.403], e: [17.911, -0.555], f: [21.294, -64.209], g: [-0.002, -67.995],
  h: [-16.212, -75.54], i: [-24.004, -60.995], l: [-17.073, 17.827], m: [-5.425, 52.816], n: [5.999, 65.996], o: [-18.395, 65.996],
};
const kYon = Math.atan2(15.128 - K.e[1], 38.146 - K.e[0]);
const K1 = [43.442 - K.e[0], -2.432 - K.e[1]];
const K2 = [44.54 - K.e[0], -2.512 - K.e[1]];
export const KONUM = K;
export const PIM = { R: 9.6, kacik: Math.hypot(K2[0] - K1[0], K2[1] - K1[1]) };   // 2006: pim 9,6 mm, kaçıklık yaklaşık 1,1 mm

export const miller = {
  b: { x: K.b[0], y: K.b[1] }, b3: { x: K.b[0], y: K.b[1] }, c: { x: K.c[0], y: K.c[1] }, d: { x: K.d[0], y: K.d[1] },
  e25: { x: K.e[0], y: K.e[1] }, e61: { x: K.e[0], y: K.e[1] }, e34: { x: K.e[0], y: K.e[1] },
  k1: { x: K1[0], y: K1[1], tasiyici: 'e34' }, k2: { x: K2[0], y: K2[1], tasiyici: 'e34' },
  l: { x: K.l[0], y: K.l[1] }, m: { x: K.m[0], y: K.m[1] }, n: { x: K.n[0], y: K.n[1] }, o: { x: K.o[0], y: K.o[1] },
  f: { x: K.f[0], y: K.f[1] }, g: { x: K.g[0], y: K.g[1] }, h: { x: K.h[0], y: K.h[1] }, i: { x: K.i[0], y: K.i[1] },
};

const MIL = {
  b1: 'b', b2: 'b', b3: 'b3', c1: 'c', c2: 'c', d1: 'd', d2: 'd', e1: 'e61', e6: 'e61', e2: 'e25', e5: 'e25', e3: 'e34', e4: 'e34',
  k1: 'k1', k2: 'k2', l1: 'l', l2: 'l', m1: 'm', m2: 'm', m3: 'm', n1: 'n', n3: 'n', o1: 'o', f1: 'f', f2: 'f', g1: 'g', g2: 'g',
  h1: 'h', h2: 'h', i1: 'i',
};
export const disliler = Object.fromEntries(Object.keys(Z).map((g) => [g, { mil: MIL[g], z: Z[g], m: MOD[g] }]));

// pim açısı: başlangıçta pim iki ekseni birleştiren doğru üzerinde (anomali sıfır)
const pimAci = Math.atan2(K2[1] - K1[1], K2[0] - K1[0]);

export function baglarKur(pimFaz = pimAci) {
  return [
    ['dis', 'b2', 'c1'], ['dis', 'c2', 'd1'], ['dis', 'd2', 'e2'],
    ['dis', 'b2', 'l1'], ['dis', 'l2', 'm1'], ['dis', 'm3', 'e3'],
    ['dis', 'e5', 'k1'], ['pimyuva', 'k1', 'k2', { d: PIM.kacik, R: PIM.R, aci: pimFaz }], ['dis', 'k2', 'e6'],
    ['dis', 'e1', 'b3'], ['dis', 'm2', 'n1'], ['dis', 'n3', 'o1'],
    ['dis', 'e4', 'f1'], ['dis', 'f2', 'g1'], ['dis', 'g2', 'h1'], ['dis', 'h2', 'i1'],
  ];
}

// Pim fazı, k1'in diş fazına göre ölçülür; sabit bir sayı olarak bir kez bulunur.
import { cozumle } from './kinematik.js';
const deneme = cozumle({ miller, disliler, baglar: baglarKur(0) }, { b: 0 });
const faz = Math.atan2(K2[1] - K1[1], K2[0] - K1[0]) - (deneme.disli.k1 - deneme.mil.e34);
PIM.aci = faz;
export const tanim = { miller, disliler, baglar: baglarKur(faz) };

/** Giriş: yıl. b1 yılda bir tur, önden bakınca saat yönünde (2006: ön yüzde saat yönü pozitif). */
export const coz = (yil) => cozumle(tanim, { b: -TAU * yil });

// 2021 gezegen önerisi (Freeth ve ark., Şekil 2e): (sinodik tur, yıl). Yalnız "tahmin" katmanında kullanılır.
export const GEZEGEN = {
  mercury: { syn: 1513, yil: 480, ic: true, oran: 0.39 },
  venus: { syn: 289, yil: 462, ic: true, oran: 0.72 },
  mars: { syn: 133, yil: 284, ic: false, oran: 0.66 },
  jupiter: { syn: 315, yil: 344, ic: false, oran: 0.19 },
  saturn: { syn: 427, yil: 442, ic: false, oran: 0.10 },
};
/** Basit taşıyıcı çember + epicycle: gökyüzü boylamı (tur). oran yalnız çizimdeki salınımın büyüklüğüdür. */
export function gezegenTuru(ad, yil) {
  const g = GEZEGEN[ad];
  const syn = yil * g.syn / g.yil;                          // sinodik dönüş sayısı
  const orta = g.ic ? yil : yil - syn;                      // iç gezegen Güneş'le, dış gezegen kendi ortalama hızıyla
  const goreli = g.ic ? syn : yil - orta;                   // taşıyıcıya göre epicycle açısı
  const a = TAU * goreli;
  return orta + Math.atan2(g.oran * Math.sin(a), 1 + g.oran * Math.cos(a)) / TAU;
}
