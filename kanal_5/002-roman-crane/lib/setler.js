// Vinç dışındaki sahneler. Her kur(ust) -> { kok, nokta, guncelle(s) }; s alanları sahneye özgü, hepsi t'nin saf fonksiyonu.
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import * as M from './mekanik.js';
import { V, mat, ekle, kutu, sil, cubuk, kiris, aralik, grup, halat, figur } from './yapi.js';
import { rng, clamp01 } from './math.js';

const yum = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const yeni = (ust) => { const g = new THREE.Group(); ust.add(g); return g; };

/** Uzatılmış çokgen (x–y kesiti, z kalınlığı ortalı). */
function kesit(ust, noktalar, kalinlik, m, delik = null) {
  const s = new THREE.Shape(noktalar.map(([x, y]) => new THREE.Vector2(x, y)));
  if (delik) s.holes.push(new THREE.Path(delik.map(([x, y]) => new THREE.Vector2(x, y))));
  const g = new THREE.ExtrudeGeometry(s, { depth: kalinlik, bevelEnabled: false });
  g.translate(0, 0, -kalinlik / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 0.5);
  return ekle(ust, g, m);
}

// ================================================================ 1. mermer küp, ölçek insanları, sırıkla taşıma
export function blokKur(ust) {
  const kok = yeni(ust), nokta = {};
  const buyuk = yeni(kok);
  kutu(buyuk, 1, 1, 1, mat('mermer'), { y: 0.5 });
  const olcek = figur(kok, 0);
  const tasima = yeni(kok);
  const kucuk = 0.55;                                                  // ≈ 0.45 t (0.55³ × 2.75)
  kutu(tasima, kucuk, kucuk, kucuk, mat('mermer'), { y: 0.55 });
  for (const z of [-0.37, 0.37]) cubuk(tasima, V(-1.5, 1.32, z), V(1.5, 1.32, z), 0.045, mat('ahsap'));
  for (const x of [-0.2, 0.2]) for (const z of [-0.37, 0.37]) cubuk(tasima, V(x, 1.31, z), V(x * 1.1, 0.8, z * 0.55), 0.016, mat('ip'));
  const tasiyan = [[-1.2, -0.37], [-1.2, 0.37], [1.2, -0.37], [1.2, 0.37]].map(([x, z], i) => {
    const f = figur(tasima, i + 1); f.position.set(x, 0, z * 1.75); f.rotation.y = Math.PI / 2; return f;
  });
  return {
    kok, nokta,
    guncelle({ tasi = 0, hava = 0, yol = 0, kisi = 1 }) {
      buyuk.position.set(tasi > 0.01 ? 2.3 * yum(tasi) : 0, hava, 0);
      buyuk.rotation.y = 0.45;
      olcek.visible = kisi > 0.5; olcek.position.set(buyuk.position.x + 1.25, 0, 0.35); olcek.rotation.y = -0.5; olcek.poz();
      tasima.visible = tasi > 0.01; tasima.position.set(-2.2, -2.2 * (1 - yum(tasi)), 0);
      tasiyan.forEach((f, i) => {
        // omuzdaki sırık: figür +x yönüne bakar, sırık omuz hizasında
        const s = f.position.z > 0 ? 1 : -1;
        f.position.z = s * 0.58;
        f.poz({ egim: 0.14, kalca: V(0, 0.84, 0), el: [V(0.28 * 1, 1.3, 0.2), V(-0.28, 1.3, 0.2)] });
      });
      Object.assign(nokta, { buyuk: V(buyuk.position.x, hava + 1.0, 0.4), kucuk: V(-2.2, 0.85, 0.3) });
    },
  };
}

// ================================================================ 2. rampa (eğim 1:8)
export function rampaKur(ust) {
  const kok = yeni(ust), nokta = {};
  const H = 2, L = 16, X1 = 2.5, X0 = X1 - L;
  const govde = yeni(kok);
  kesit(govde, [[X0, 0], [X1, 0], [X1, H]], 3.2, mat('kerpic'));
  for (let i = 1; i < 9; i++) { const y = i * H / 9, x = X0 + L * i / 9; kutu(govde, X1 - x, 0.016, 0.01, mat('ahsapK', { map: null, color: 0x4d321d }), { x: (x + X1) / 2, y, z: 1.605, golge: false }); }
  const duvar = yeni(kok);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) kutu(duvar, 1.18, 0.49, 3.1, mat('tas'), { x: X1 + 0.62 + j * 1.2 + (i % 2) * 0.05, y: 0.25 + i * 0.5, z: 0 });
  const yuk = yeni(kok);
  kutu(yuk, 1, 0.75, 0.9, mat('mermer'), { y: 0.55 });
  const merdane = [-0.38, 0, 0.38].map((x) => { const g = yeni(yuk); g.position.set(x, 0.09, 0); sil(g, 0.09, 1.15, mat('ahsap'), { eksen: 'z' }, 14); kutu(g, 0.13, 0.025, 0.02, mat('ahsapK'), { z: 0.585 }); return g; });
  const ip = [halat(kok, { r: 0.025, adet: 300, adim: 0.15 }), halat(kok, { r: 0.025, adet: 300, adim: 0.15 })];
  const adam = Array.from({ length: 14 }, (_, i) => figur(kok, i));
  const levye = cubuk(kok, V(0, 0, 0), V(0, 1, 0), 0.035, mat('demir'));
  const levyeci = figur(kok, 5);
  return {
    kok, nokta,
    guncelle({ kur = 1, s = 0.3, adamSay = 6, yol = 0, kaldirac = 0 }) {
      govde.scale.y = Math.max(0.001, kur); govde.visible = kur > 0.01;
      const egim = Math.atan2(H * kur, L);
      const yer = (x) => (x >= X1 ? H : Math.max(0, (x - X0) / L * H * kur));
      const x = X0 + 1.2 + s * (L - 1.8);
      yuk.visible = kur > 0.6;
      yuk.position.set(x, yer(x), 0); yuk.rotation.z = x < X1 - 0.7 ? egim : egim * clamp01((X1 - x) / 0.7);
      let sonX = x;
      merdane.forEach((g) => { g.rotation.z = -(x - X0) / 0.09; });
      adam.forEach((f, i) => {
        f.visible = i < adamSay && kur > 0.6;
        const sira = Math.floor(i / 2), z = i % 2 ? -0.55 : 0.55, ax = x + 1.7 + sira * 0.95;
        f.position.set(ax, yer(ax), z); f.rotation.y = Math.PI / 2;
        if (!f.visible) return;
        sonX = Math.max(sonX, ax);
        f.yuru(yol + i * 0.37, { egim: 0.38, adimB: 0.35, el: [V(-Math.sign(z) * 0.02 + 0.1, 0.98, -0.22), V(-0.1, 0.98, -0.22)] });
      });
      ip.forEach((h, i) => {
        const z = i ? -0.45 : 0.45;
        h.im.visible = yuk.visible;
        const pts = [V(x + 0.6, yer(x + 0.6) + 0.25, z * 0.7)];
        for (let ax = x + 1.7; ax <= sonX + 0.01; ax += 0.95) pts.push(V(ax - 0.25, yer(ax - 0.25) + 0.98, z * 0.82));
        h.ciz(pts);
      });
      levye.visible = levyeci.visible = kaldirac > 0.01;
      if (levye.visible) {
        const d = Math.sin(kaldirac * 9) * 0.07;
        aralik(levye, V(x - 0.4, H + 0.08, 0.9), V(x - 1.5, H * kur + 0.75 - d, 1.15));
        levyeci.position.set(x - 1.85, yer(x - 1.85), 1.2); levyeci.rotation.y = 1.5;
        levyeci.poz({ egim: 0.35, el: [V(0.1, 0.9 - d, 0.42), V(-0.1, 0.9 - d, 0.42)] });
      }
      Object.assign(nokta, { rampa: V(X0 + L * 0.62, H * 0.62 * kur, 1.6), yuk: V(x, yer(x) + 1.0, 0.45), duvar: V(X1 + 2.4, H, 1.55) });
    },
  };
}

// ---------------------------------------------------------------- demir parçaları: maşa ve lewis
function masaYap(ust, gen) {
  const g = yeni(ust), m = mat('demir');
  const kollar = [-1, 1].map((s) => {
    const k = yeni(g); k.userData.s = s;
    cubuk(k, V(0, 0, 0), V(s * (gen / 2 + 0.13), -0.42, 0), 0.032, m);
    cubuk(k, V(s * (gen / 2 + 0.13), -0.42, 0), V(s * (gen / 2 + 0.13), -0.68, 0), 0.032, m);
    cubuk(k, V(s * (gen / 2 + 0.14), -0.68, 0), V(s * (gen / 2 - 0.07), -0.68, 0), 0.026, m);
    return k;
  });
  ekle(g, new THREE.TorusGeometry(0.07, 0.022, 8, 20), m, { y: 0.05 });
  g.userData.ac = (a) => kollar.forEach((k) => { k.rotation.z = k.userData.s * a * 0.26; });
  return g;
}
const LEWIS = { agiz: 0.12, dip: 0.21, derin: 0.38 };
function lewisYap(ust) {
  const g = yeni(ust), m = mat('demir');
  const alt = -LEWIS.derin + 0.012;
  const sol = yeni(g), sag = yeni(g), orta = yeni(g);
  kesit(sol, [[-0.2, alt], [-0.042, alt], [-0.042, 0.2], [-0.115, 0.2], [-0.115, 0]], 0.16, m);
  kesit(sag, [[0.042, alt], [0.2, alt], [0.115, 0], [0.115, 0.2], [0.042, 0.2]], 0.16, m);
  kesit(orta, [[-0.04, alt], [0.04, alt], [0.04, 0.2], [-0.04, 0.2]], 0.17, m);
  const halka = yeni(g);
  sil(halka, 0.022, 0.34, mat('demir', { color: 0x73737a }), { y: 0.15, z: 0.0, eksen: 'x' });
  ekle(halka, new THREE.TorusGeometry(0.17, 0.028, 8, 24, Math.PI), mat('demir'), { y: 0.15 });
  /** sok: 0..1 sırayla iki dış parça (ortadan girip yana kayar), sonra orta, sonra mil. */
  g.userData.sok = (p) => {
    const koy = (o, a, b, kay) => {
      const k = clamp01((p - a) / (b - a)), in_ = yum(k / 0.65), yan = yum((k - 0.65) / 0.35);
      o.visible = k > 0; o.position.set(kay * (1 - yan), (1 - in_) * 0.75, 0);
    };
    koy(sol, 0.0, 0.34, 0.078); koy(sag, 0.3, 0.64, -0.078); koy(orta, 0.6, 0.86, 0);
    const h = yum((p - 0.84) / 0.16); halka.visible = h > 0; halka.position.y = (1 - h) * 0.4;
  };
  return g;
}
/** Üstünde lewis deliği olan blok; ön yarısı kesilip alınmış gibi (kesit görünür). */
function lewisBlok(ust, gen = 1.5, yuk = 0.8) {
  const g = yeni(ust), m = mat('mermer');
  const { agiz: a, dip: d, derin: h } = LEWIS;
  const on = kesit(g, [[-gen / 2, -yuk], [gen / 2, -yuk], [gen / 2, 0], [a, 0], [d, -h], [-d, -h], [-a, 0], [-gen / 2, 0]], 0.5, m);
  on.position.z = -0.25;
  kesit(g, [[-d, -h], [d, -h], [a, 0], [-a, 0]], 0.02, mat('koyu')).position.z = -0.13;
  return g;
}

// ================================================================ 3. delikler (Yunan blokları) ve lewis / maşa yakın planı
export function delikKur(ust) {
  const kok = yeni(ust), nokta = {};
  // A: yan yüzlerinde maşa delikleri olan blok
  const A = yeni(kok), mA = masaYap(kok, 1.2), ipA = cubuk(kok, V(0, 0, 0), V(0, 1, 0), 0.028, mat('ip'));
  kutu(A, 1.2, 0.8, 0.8, mat('tas'), { y: 0.4 });
  for (const s of [-1, 1]) kutu(A, 0.012, 0.11, 0.12, mat('koyu'), { x: s * 0.603, y: 0.6 });
  const onDelik = kutu(A, 0.11, 0.11, 0.012, mat('koyu'), { x: 0, y: 0.6, z: 0.403 }); onDelik.visible = false;
  // B: lewis deliği (kesit)
  const B = yeni(kok), lb = lewisBlok(B, 1.4, 0.8), lw = lewisYap(B), ipB = cubuk(B, V(0, 0, 0), V(0, 1, 0), 0.028, mat('ip'));
  lb.position.y = 0.8; lw.position.set(0, 0.8, -0.2);
  // küçük bloklar yığını
  const kucukler = yeni(kok);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3 - (i % 2); j++) kutu(kucukler, 0.74, 0.48, 0.7, mat('tas'), { x: (j - 1 + (i % 2) * 0.5) * 0.78, y: 0.25 + i * 0.5, z: 0 });
  const buyukB = yeni(kok); kutu(buyukB, 2.4, 1.5, 1.0, mat('tas'), { y: 0.75 });
  const hayalet = { mats: null };
  return {
    kok, nokta,
    guncelle({ kip = 'iki', aski = 0, sok = 1, ac = 0, lw: lwUp = 0, kucuk = 0 }) {
      const iki = kip === 'iki';
      A.visible = mA.visible = ipA.visible = iki || kip === 'masa';
      B.visible = iki || kip === 'lewis';
      kucukler.visible = buyukB.visible = kip === 'boy';
      const ax = iki ? -1.35 : 0, bx = iki ? 1.35 : 0;
      const yA = aski * 0.75;
      A.position.set(ax, yA, 0);
      mA.position.set(ax, yA + 1.28 + ac * 0.55, 0); mA.userData.ac(ac);
      aralik(ipA, V(ax, mA.position.y + 0.1, 0), V(ax, 5.5, 0));
      ipA.visible = A.visible && (aski > 0.01 || ac < 0.5);
      B.position.set(bx, lwUp, 0);
      lw.userData.sok(sok);
      aralik(ipB, V(0, 1.12, -0.2), V(0, 5.5, -0.2)); ipB.visible = sok > 0.98;
      if (kip === 'boy') {
        buyukB.position.set(-2.0 - 0.0, 0, -0.2); buyukB.visible = true;
        buyukB.scale.setScalar(1 - 0.18 * kucuk);
        kucukler.position.set(1.7, -2.4 * (1 - yum(kucuk)), 0.2); kucukler.visible = kucuk > 0.02;
      }
      Object.assign(nokta, { masaDelik: V(ax + 0.62, yA + 0.6, 0.15), lewisDelik: V(bx + 0.17, 0.52 + lwUp, 0), lewis: V(bx - 0.1, 0.95 + lwUp, -0.1), masa: V(ax - 0.55, mA.position.y - 0.25, 0), buyuk: V(-2.0, 1.2, 0.35), kucuk: V(1.7, 1.2, 0.55) });
    },
  };
}

// ---- tutma: altından halat geçen blok yere iner, halat sıkışır
export function sikismaKur(ust) {
  const kok = yeni(ust), nokta = {};
  kutu(kok, 1.5, 0.7, 0.9, mat('tas'), { x: -0.78, y: 0.35 });
  const komsuUst = kutu(kok, 1.5, 0.7, 0.9, mat('tas'), { x: -0.78, y: 1.05 });
  komsuUst.visible = false;
  kutu(kok, 3.4, 0.5, 1.1, mat('tas', { color: 0xb0a090 }), { x: 0, y: -0.25 });
  const blok = yeni(kok); kutu(blok, 1.4, 0.8, 0.9, mat('mermer'), { y: 0.4 });
  const ip = halat(kok, { r: 0.032, adet: 200, adim: 0.08 });
  return {
    kok, nokta,
    guncelle({ in: p = 0 }) {
      const y = 0.07 + 1.5 * (1 - yum(p));
      blok.position.set(0.72, y, 0);
      const x0 = 0.72 - 0.73, x1 = 0.72 + 0.73;
      ip.ciz([V(0.72, 3.6, 0), V(x0, y + 0.8, 0.43), V(x0, y - 0.036, 0.43), V(x1, y - 0.036, 0.43), V(x1, y + 0.8, 0.43), V(0.72, 3.6, 0)]);
      Object.assign(nokta, { sikisan: V(x0 + 0.3, y - 0.036, 0.47), ip: V(x1, y + 0.5, 0.43) });
    },
  };
}

// ================================================================ 4. levye
export function levyeKur(ust) {
  const kok = yeni(ust), nokta = {};
  const F = V(0, 0.22, 0);                                             // dayanak
  kesit(kok, [[-0.2, 0], [0.2, 0], [0, 0.2]], 0.5, mat('tas', { color: 0x8d7a5c }));
  const tasG = yeni(kok); tasG.position.set(-1.35, 0, 0); kutu(tasG, 1.08, 1.0, 1.0, mat('mermer'), { x: 0.54, y: 0.5 });
  const cubukM = cubuk(kok, V(0, 0, 0), V(0, 1, 0), 0.042, mat('demir'));
  const adam = figur(kok, 1);
  return {
    kok, nokta,
    guncelle({ bas = 0 }) {
      const aci = (20 - 12 * yum(bas)) * Math.PI / 180;
      const uc = V(F.x - 0.5 * Math.cos(aci), F.y - 0.5 * Math.sin(aci), 0), son = V(F.x + 2.7 * Math.cos(aci), F.y + 2.7 * Math.sin(aci), 0);
      aralik(cubukM, uc, son);
      // taşın alt kenarı çubuğun üstüne oturur: ya uçta ya da taşın köşesinde değer, çubuk taşın içine girmez
      const ucta = Math.atan2(uc.y + 0.045, uc.x + 1.35), kosede = Math.asin((F.y - 0.28 * Math.tan(aci) + 0.045) / 1.08);
      tasG.rotation.z = Math.max(0, ucta, kosede);
      const egim = 0.15 + 0.4 * yum(bas), yer = V(son.x - 0.17, 0, -0.44);
      adam.position.copy(yer); adam.rotation.y = 0;                    // çubuğa dönük; iki el çubuğun üstünde
      const elde = (x) => V(x - yer.x, F.y + (x - F.x) * Math.tan(aci) + 0.03, 0.43);
      adam.poz({ egim, kalca: V(0, 0.9 - 0.14 * yum(bas), -0.05), el: [elde(son.x - 0.02), elde(son.x - 0.34)] });
      Object.assign(nokta, { dayanak: V(0, 0.18, 0.25), uzak: V(son.x, son.y, 0), tas: V(-0.85, 0.95, 0.5) });
    },
  };
}

// ================================================================ 5. makara şeması (x–y düzlemi)
export function makaraKur(ust) {
  const kok = yeni(ust), nokta = {};
  const d = 0.56, yUst = 4.5, yAlt0 = 1.75;
  const m = mat('ahsap'), md = mat('demir');
  kutu(kok, 5.2, 0.3, 0.4, m, { y: 5.35, z: -0.2 });
  for (const x of [-2.45, 2.45]) kutu(kok, 0.25, 5.4, 0.3, mat('ahsapK'), { x, y: 2.7, z: -0.45 });
  const cark = () => {
    const g = yeni(kok), r = d / 2;
    sil(g, r - 0.03, 0.09, mat('ahsap'), { eksen: 'z' });
    for (const z of [-0.056, 0.056]) sil(g, r + 0.025, 0.024, mat('ahsapK'), { z, eksen: 'z' });
    kutu(g, r * 1.7, 0.04, 0.02, md, { z: 0.075 }); kutu(g, 0.04, r * 1.7, 0.02, md, { z: 0.075 });
    sil(g, 0.045, 0.22, md, { eksen: 'z' });
    const aski = cubuk(kok, V(0, 0, 0), V(0, 1, 0), 0.03, md);
    g.userData.aski = aski;
    return g;
  };
  const ustler = [cark(), cark(), cark()], altlar = [cark(), cark()];
  const altBar = kutu(kok, 1, 0.14, 0.24, mat('ahsapK'), {});
  const yukG = yeni(kok);
  kutu(yukG, 0.95, 0.75, 0.75, mat('mermer'), { y: -0.375 });
  const kova = yeni(kok);
  ekle(kova, new THREE.CylinderGeometry(0.3, 0.23, 0.5, 20, 1, true), mat('ahsap', { side: THREE.DoubleSide }), { y: -0.25 });
  sil(kova, 0.23, 0.04, mat('ahsapK'), { y: -0.49 });
  sil(kova, 0.275, 0.03, mat('demir', { color: 0x3c6f8a, metalness: 0.2 }), { y: -0.07 });
  const yukIp = cubuk(kok, V(0, 0, 0), V(0, 1, 0), 0.026, mat('ip'));
  const ip = halat(kok, { r: 0.034, adet: 500, adim: 0.09 });
  const adam = figur(kok, 4);
  const kangal = Array.from({ length: 10 }, (_, i) => { const o = ekle(kok, new THREE.TorusGeometry(0.3, 0.034, 8, 40), mat('ip'), { y: 0.04 + i * 0.05 }); o.rotation.x = Math.PI / 2; return o; });
  return {
    kok, nokta,
    /** n: yükü taşıyan kol; lift: yükselme (m); kol: yanan kol sayısı; kovaKip: yük yerine kova */
    guncelle({ n = 1, lift = 0, kol = 0, kovaKip = false }) {
      const x0 = -n * d / 2 - 0.15, yAlt = yAlt0 + lift;
      const t = M.takim(n, { x0, ara: d, yUst, yAlt, yOlu: n % 2 === 1 ? yAlt - (n > 1 ? 0.46 : 0) : 5.2 });
      const sarilan = n * lift;
      const U = t.makaralar.filter((q) => q.ust), A = t.makaralar.filter((q) => !q.ust);
      const koy = (liste, hedef, ust_) => liste.forEach((o, i) => {
        const q = hedef[i];
        o.visible = !!q; o.userData.aski.visible = !!q;
        if (!q) return;
        o.position.set(q.x, q.y, 0); o.rotation.z = (ust_ ? -1 : 1) * sarilan / (d / 2) * (0.8 - i * 0.2);
        aralik(o.userData.aski, V(q.x, q.y, -0.12), V(q.x, ust_ ? 5.25 : q.y - 0.42, -0.12));
      });
      koy(ustler, U, true); koy(altlar, A, false);
      const pts = t.noktalar.map(([x, y]) => V(x, y, 0));
      const sx = t.serbestX;
      pts.push(V(sx, 0.08, 0));
      ip.ciz(pts, {
        boya: kol ? (sm, i) => { const p = pts[i - 1], q = pts[i]; if (Math.abs(p.x - q.x) > 0.01) return 0; const k = Math.round((p.x - x0) / d); return k < n ? clamp01(kol - k) : 0; } : null,
      });
      // yük: n=1'de doğrudan kol 0'da, yoksa alt bloğun altında
      const orta = n === 1 ? x0 : x0 + (n - 1) * d / 2;
      altBar.visible = n > 1;
      altBar.position.set(orta, yAlt - 0.46, -0.04); altBar.scale.x = Math.max(0.5, (n - 1) * d + 0.2);
      const yukUst = n === 1 ? yAlt : yAlt - 0.85;
      yukG.visible = !kovaKip; kova.visible = kovaKip;
      (kovaKip ? kova : yukG).position.set(orta, yukUst, 0);
      aralik(yukIp, V(orta, yukUst, 0), V(orta, n === 1 ? yAlt + 0.001 : yAlt - 0.5, 0)); yukIp.visible = n > 1;
      adam.position.set(sx + 0.72, 0, -0.05); adam.rotation.y = -Math.PI / 2;
      const el = (faz) => { const u = (((sarilan * 1.4 + faz) % 1) + 1) % 1; const y = u < 0.7 ? 1.75 - u / 0.7 * 0.7 : 1.05 + (u - 0.7) / 0.3 * 0.7; return y; };
      adam.poz({ egim: 0.1, el: [V(0.03, el(0), 0.6), V(-0.03, el(0.5), 0.6)] });
      kangal.forEach((o, i) => { o.visible = i < Math.floor(sarilan * 2); o.position.x = sx - 0.05; o.position.z = 0.32; });
      Object.assign(nokta, { yuk: V(orta - 0.45, yukUst - 0.35, 0.4), serbest: V(sx, 2.75, 0), ustM: V(U[0].x, yUst + 0.25, 0.1), altM: V((A[0] || t.makaralar[0]).x, (A[0] || t.makaralar[0]).y - 0.2, 0.1), kolOrta: V(x0, (yUst + yAlt) / 2, 0), orta: V(orta, yukUst - 0.35, 0.4) });
    },
  };
}

// ================================================================ 6. Trajan Sütunu (ölçüler Coulston; süsleme çizilmedi)
export function sutunKur(ust) {
  const kok = yeni(ust), nokta = {};
  const m = mat('mermer', { color: 0xd8d2c6 });
  kutu(kok, 6.2, 0.5, 6.2, m, { y: 0.25 });
  kutu(kok, 5.3, 3.9, 5.3, m, { y: 2.45 });
  kutu(kok, 5.9, 0.89, 5.9, m, { y: 4.85 });
  ekle(kok, new THREE.TorusGeometry(1.9, 0.43, 14, 48), m, { y: 5.72 }).rotation.x = Math.PI / 2;
  const alt = 6.15, ust_ = 33.55, h = (ust_ - alt) / 17;
  for (let i = 0; i < 17; i++) {
    const cap = (k) => 3.68 - (3.68 - 3.29) * k;
    ekle(kok, new THREE.CylinderGeometry(cap((i + 1) / 17) / 2, cap(i / 17) / 2, h - 0.05, 48), m, { y: alt + h * (i + 0.5) });
    sil(kok, cap(i / 17) / 2 - 0.05, 0.07, mat('koyu', { color: 0x6c6358 }), { y: alt + h * i });
  }
  const baslik = grup(kok, { dus: 0 });
  const mb = mat('mermer', { color: 0xe4ded2 });
  ekle(baslik, new THREE.CylinderGeometry(2.0, 1.66, 0.8, 48), mb, { y: ust_ + 0.4 });
  kutu(baslik, 4.34, 0.72, 4.34, mb, { y: ust_ + 1.16 });
  for (const [y, r_] of [[35.9, 1.5], [36.95, 1.35]]) sil(kok, r_, 1.0, m, { y }, 40);
  const adam = [0, 1, 2, 3].map((i) => { const f = figur(kok, i); f.position.set([4.6, 5.4, -5.2, 4.2][i], 0, [3.0, 2.2, 3.6, 4.4][i]); f.rotation.y = [-2.2, -1.9, 2.3, -2.6][i]; return f; });
  // varsayımsal kaldırma düzeneği: yalnız kesik çizgiler
  const p = [], seg = (a, b) => p.push(...a, ...b);
  const W = 5.2, Y = 41;
  for (const x of [-W, W]) for (const z of [-W, W]) seg([x, 0, z], [x, Y, z]);
  for (let y = 6; y <= Y; y += 7) for (const s of [-W, W]) { seg([-W, y, s], [W, y, s]); seg([s, y, -W], [s, y, W]); }
  for (const x of [-W, W]) for (const z of [-W, W]) seg([x, Y, z], [0, 39.6, 0]);
  const irgatlar = [[-11, 6], [11, 7], [-10, -8], [12, -6]];
  for (const [x, z] of irgatlar) {
    seg([x, 0, z], [x, 1.8, z]);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; seg([x, 1.2, z], [x + Math.cos(a) * 2, 1.2, z + Math.sin(a) * 2]); }
    seg([x, 1.4, z], [x > 0 ? W : -W, 0.4, z > 0 ? W : -W]); seg([x > 0 ? W : -W, 0.4, z > 0 ? W : -W], [x > 0 ? W : -W, Y, z > 0 ? W : -W]);
  }
  const cm = new LineMaterial({ color: 0xf2e6c9, linewidth: 2.4 * innerHeight / 1080, transparent: true, dashed: true, depthWrite: false });
  cm.dashSize = 0.55; cm.gapSize = 0.4; cm.resolution.set(innerWidth, innerHeight);
  const kafes = new LineSegments2(new LineSegmentsGeometry().setPositions(p), cm);
  kafes.computeLineDistances(); kok.add(kafes);
  return {
    kok, nokta,
    guncelle({ vurT = 0, vurB = 0, kafesOpak = 0 }) {
      adam.forEach((f) => f.poz());
      baslik.userData.ayarla({ vurgu: vurB });
      kafes.visible = kafesOpak > 0.01; cm.opacity = kafesOpak;
      Object.assign(nokta, { tambur: V(1.75, 15, 0.6), baslik: V(2.1, 34.8, 2.1), baslikAlt: V(-3.1, 33.55, 0), zemin: V(-3.1, 0, 0), kafes: V(-W, 27, W), irgat: V(irgatlar[1][0], 1.8, irgatlar[1][1]) });
    },
    olcu: null,
  };
}

// ================================================================ 7. sıradaki video: satranç dolabı (bizim temsili çizimimiz)
export function satrancKur(ust) {
  const kok = yeni(ust), nokta = {};
  const m = mat('ahsapK', { color: 0x8a5a3a }), md = mat('demir', { color: 0xb08d4a });
  kutu(kok, 2.4, 0.95, 1.05, m, { y: 0.62 });
  kutu(kok, 2.55, 0.08, 1.18, mat('ahsap'), { y: 1.14 });
  for (const x of [-0.8, 0, 0.8]) { kutu(kok, 0.72, 0.72, 0.03, mat('ahsap', { color: 0xb98a5c }), { x, y: 0.64, z: 0.535 }); sil(kok, 0.025, 0.04, md, { x: x + 0.25, y: 0.64, z: 0.565, eksen: 'z' }); }
  for (const x of [-1.1, 1.1]) for (const z of [-0.45, 0.45]) sil(kok, 0.07, 0.14, md, { x, y: 0.08, z });
  const a = 0.09;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) kutu(kok, a, 0.012, a, mat('ten', { color: (i + j) % 2 ? 0x2a1c12 : 0xe6d3ac }), { x: (i - 3.5) * a, y: 1.186, z: (j - 3.5) * a, golge: false });
  const r = rng(21);
  for (let i = 0; i < 16; i++) {
    const x = (Math.floor(r() * 8) - 3.5) * a, z = (Math.floor(r() * 8) - 3.5) * a, mm = mat('ten', { color: i % 2 ? 0x3a2416 : 0xf0e2c0, roughness: 0.4 });
    ekle(kok, new THREE.CylinderGeometry(0.012, 0.028, 0.08 + (i % 3) * 0.025, 12), mm, { x, y: 1.23 + (i % 3) * 0.012, z });
    ekle(kok, new THREE.SphereGeometry(0.019, 10, 8), mm, { x, y: 1.28 + (i % 3) * 0.025, z });
  }
  return { kok, nokta, guncelle() { Object.assign(nokta, { dolap: V(0.8, 0.64, 0.56) }); } };
}
