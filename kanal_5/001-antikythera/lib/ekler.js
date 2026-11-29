// Düzenek dışı sahne öğeleri: masa, parça A çizimi ve 82 parça, iki dişli dersi, hata örneği, sıradaki videonun vinci.
// Hepsi bizim çizimimiz. Rastgelelik tohumlu.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { parca, doku, RENK } from './katman.js';
import { disliGeo, halkaGeo, levhaGeo, silindirGeo, daire } from './disli3d.js';
import { cozumle, disProfili, TAU } from './kinematik.js';
import { rng } from './math.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function masaKur(sahne) {
  const t = doku(3, '#2b190d', ['#120903', '#452a16', '#1f1208', '#503320'], { adet: 1300, uzun: true, alfa: [0.08, 0.4] });
  t.repeat.set(4, 6);
  const m = new THREE.Mesh(new THREE.BoxGeometry(1500, 30, 900), new THREE.MeshStandardMaterial({ map: t, roughness: 0.68, metalness: 0 }));
  m.position.set(0, -190, -60);
  m.receiveShadow = true;
  sahne.add(m);
  return m;
}

// ---------------------------------------------------------------- paslı parçalar
function gurultu(tohum) {
  const r = rng(tohum), N = 32, T = Array.from({ length: N * N * N }, () => r() * 2 - 1);
  const al = (x, y, z) => T[(((x % N) + N) % N) + N * ((((y % N) + N) % N) + N * (((z % N) + N) % N))];
  const y = (a) => a * a * (3 - 2 * a);
  return (x, yy, z) => {
    const i = Math.floor(x), j = Math.floor(yy), k = Math.floor(z), u = y(x - i), v = y(yy - j), w = y(z - k);
    const L = THREE.MathUtils.lerp;
    return L(L(L(al(i, j, k), al(i + 1, j, k), u), L(al(i, j + 1, k), al(i + 1, j + 1, k), u), v),
      L(L(al(i, j, k + 1), al(i + 1, j, k + 1), u), L(al(i, j + 1, k + 1), al(i + 1, j + 1, k + 1), u), v), w);
  };
}

function kaya(tohum, ex, ey, ez, ayrinti = 5, duzOn = null) {
  const g = new THREE.IcosahedronGeometry(1, ayrinti * 4);
  const n = gurultu(tohum), p = g.attributes.position, renk = new Float32Array(p.count * 3), c = new THREE.Color();
  const paslar = [new THREE.Color(0x3f4d3c), new THREE.Color(0x6a5738), new THREE.Color(0x4a4032), new THREE.Color(0x61705a), new THREE.Color(0x7d6c4a)];
  const q = V(0, 0, 0);
  for (let i = 0; i < p.count; i++) {
    q.fromBufferAttribute(p, i);
    const s = 1 + 0.17 * n(q.x * 2.1, q.y * 2.1, q.z * 2.1) + 0.07 * n(q.x * 6 + 7, q.y * 6, q.z * 6) + 0.04 * n(q.x * 17, q.y * 17 + 3, q.z * 17);
    let x = q.x * ex * s, y = q.y * ey * s, z = q.z * ez * s;
    if (duzOn !== null && z > duzOn) z = duzOn + (z - duzOn) * 0.12;
    p.setXYZ(i, x, y, z);
    const k = n(q.x * 2.6 + 11, q.y * 2.6, q.z * 2.6) * 1.5 + n(q.x * 11, q.y * 11 + 5, q.z * 11) * 1.1 + n(q.x * 26, q.y * 26, q.z * 26) * 0.7;
    const a = Math.max(0, Math.min(0.999, (k + 1.6) / 3.2)) * (paslar.length - 1), j = Math.floor(a);
    c.copy(paslar[j]).lerp(paslar[Math.min(paslar.length - 1, j + 1)], a - j);
    renk.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(renk, 3));
  g.computeVertexNormals();
  return g;
}

export function yumruKur(sahne) {
  const kok = new THREE.Group(); sahne.add(kok);
  const leke = doku(19, '#cfc4ad', ['#8d8168', '#efe7d2', '#6f6650', '#a89c80'], { adet: 2600, boy: [3, 30], alfa: [0.15, 0.55] });
  leke.repeat.set(3, 2);
  const mat = () => new THREE.MeshStandardMaterial({ vertexColors: true, map: leke, roughness: 0.86, metalness: 0.18 });
  const ana = new THREE.Group(); kok.add(ana);
  const govdeGeo = kaya(41, 88, 76, 17, 14, 10);
  const dolu = new THREE.Mesh(govdeGeo, mat()), hayalet = new THREE.Mesh(govdeGeo, mat());
  dolu.castShadow = true; dolu.receiveShadow = true;
  hayalet.material.transparent = true; hayalet.material.depthWrite = false; hayalet.material.opacity = 0;
  ana.add(dolu, hayalet);
  // yüzeyde görünen dört kollu çark (korunan parçanın çizimi)
  const cark = new THREE.Group(); cark.position.set(-3, -2, 12.6); cark.rotation.z = 0.38; ana.add(cark);
  const carkParca = parca(disliGeo(223, 0.56, 2.7, { kol: 4, gobek: 10, cember: 8, kolEni: 9, delik: 3 }), 'kanit');
  cark.add(carkParca);
  const gobek = parca(halkaGeo(8, 0, 5, 40), 'kanit'); cark.add(gobek);
  // çarkın bir bölümünü örten kabuklar
  const kabuklar = new THREE.Group(); ana.add(kabuklar);
  const yer = [[-48, 34, 19, 14, 3.5], [55, -22, 15, 22, 4], [28, 50, 22, 11, 3.5], [-38, -44, 24, 12, 3.5], [60, 26, 9, 13, 3], [-62, -4, 11, 18, 3.5], [8, -60, 15, 8, 3]];
  yer.forEach(([x, y, ex, ey, ez], i) => { const m = new THREE.Mesh(kaya(60 + i, ex, ey, ez, 5), mat()); m.position.set(x, y, 11); m.castShadow = true; kabuklar.add(m); });
  const kucuk = new THREE.Group(); kok.add(kucuk);
  [[-126, -70, 20, 15, 8], [118, 62, 15, 19, 7], [124, -66, 13, 10, 6]].forEach(([x, y, ex, ey, ez], i) => {
    const m = new THREE.Mesh(kaya(90 + i, ex, ey, ez, 5), mat()); m.position.set(x, y, -4); m.castShadow = true; kucuk.add(m);
  });
  const kesA = new THREE.Plane(V(1, 0, 0), 1e4), kesB = new THREE.Plane(V(-1, 0, 0), -1e4);
  const tumDolu = [dolu, ...kabuklar.children];
  for (const m of tumDolu) m.material.clippingPlanes = [kesA];
  hayalet.material.clippingPlanes = [kesB];
  const tarama = new THREE.Mesh(new THREE.PlaneGeometry(70, 200), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  tarama.rotation.y = Math.PI / 2; kok.add(tarama);
  return {
    kok, cark,
    /** vurgu: yüzeydeki çark; tara: 0..1 tarama ilerlemesi (soldan sağa), taramanın geçtiği yer saydamlaşır */
    guncelle({ opak = 1, vurgu = 0, tara = 0, kucukler = 1 }) {
      kok.visible = opak > 0.004;
      const x = tara <= 0 ? -1e4 : -105 + 210 * tara;
      kesA.constant = -x; kesB.constant = x;                 // dolu: x'in sağında, hayalet: solunda
      hayalet.material.opacity = 0.10 * opak;
      hayalet.visible = tara > 0;
      for (const m of [...tumDolu, ...kucuk.children]) { m.material.transparent = opak < 0.999; m.material.opacity = opak; }
      carkParca.userData.ayarla({ opaklik: opak * (tara > 0 ? 0 : 1), vurgu });
      gobek.userData.ayarla({ opaklik: opak * (tara > 0 ? 0 : 1), vurgu });
      kucuk.visible = kucukler > 0.5 && tara <= 0;
      tarama.material.opacity = tara > 0 && tara < 1 ? 0.16 * opak : 0;
      tarama.position.x = x;
    },
  };
}

/** 82 parça: A (büyük), B-G (6 orta), 1-75 (küçük). Şekiller temsili. */
export function tahtaKur(sahne) {
  const t = doku(51, '#2a2019', ['#15100c', '#3d3026', '#1f1812'], { adet: 3000, boy: [2, 14], alfa: [0.15, 0.5] });
  t.repeat.set(3, 2);
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.96, metalness: 0, transparent: true });
  const m = new THREE.Mesh(new THREE.BoxGeometry(640, 330, 6), mat);
  m.receiveShadow = true; m.position.set(0, -14, -22); sahne.add(m);
  return { guncelle(o) { m.visible = o > 0.004; mat.opacity = o; } };
}

export function parcalarKur(sahne) {
  const kok = new THREE.Group(); sahne.add(kok);
  const leke = doku(23, '#cfc4ad', ['#8d8168', '#efe7d2', '#6f6650'], { adet: 1800, boy: [3, 24], alfa: [0.15, 0.5] });
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, map: leke, roughness: 0.86, metalness: 0.18, transparent: true });
  const liste = [];
  const ekle = (ex, ey, x, y, tohum, ad) => { const m = new THREE.Mesh(kaya(tohum, ex, ey, Math.max(3, Math.min(ex, ey) * 0.25), ex > 30 ? 8 : 3), mat); m.position.set(x, y, 0); m.castShadow = true; kok.add(m); liste.push({ m, ad }); };
  ekle(62, 54, -170, 48, 301, 'A');
  [[34, 29, -62, 76], [30, 34, 18, 74], [26, 22, 90, 80], [27, 20, 152, 70], [22, 24, 210, 82], [20, 18, -58, 14]].forEach(([ex, ey, x, y], i) => ekle(ex, ey, x, y, 310 + i, 'BCDEFG'[i]));
  const r = rng(77);
  for (let i = 0; i < 75; i++) {
    const s = i < 18 ? 0 : i - 18;
    const x = i < 18 ? 5 + (i % 9) * 29 : -228 + (s % 17) * 28.5 + (Math.floor(s / 17) % 2) * 6;
    const y = i < 18 ? 24 - Math.floor(i / 9) * 27 : -40 - Math.floor(s / 17) * 25;
    ekle(6 + r() * 6, 5 + r() * 6, x + (r() - 0.5) * 5, y + (r() - 0.5) * 4, 400 + i, String(i + 1));
  }
  return {
    kok, liste,
    guncelle({ opak = 1, say = 82 }) {
      kok.visible = opak > 0.004;
      mat.opacity = opak;
      liste.forEach((p, i) => { p.m.visible = i < say; });
    },
  };
}

// ders ve örnek çizimleri: nötr gri; bronz yalnız korunan parçalara ayrılmıştır
const griMat = () => new THREE.MeshStandardMaterial({ color: 0xa39d95, metalness: 0.35, roughness: 0.55 });
const ornek = (geo) => parca(geo, 'kanit', { doluMat: griMat() });

// ---------------------------------------------------------------- iki dişli dersi
export function dersKur(sahne) {
  const m = 3.2;
  const kok = new THREE.Group(); sahne.add(kok);
  const D = m * (20 + 40) / 2;
  const tanim = {
    miller: { a: { x: -132, y: 6 }, b: { x: -132 + D, y: 6 }, c: { x: -132 + D + D * Math.cos(-0.12), y: 6 + D * Math.sin(-0.12) } },
    disliler: { k1: { mil: 'a', z: 20, m }, b1: { mil: 'b', z: 40, m }, k2: { mil: 'b', z: 20, m }, b2: { mil: 'c', z: 40, m } },
    baglar: [['dis', 'k1', 'b1'], ['dis', 'k2', 'b2']],
  };
  const z = { k1: 0, b1: 0, k2: 7.5, b2: 7.5 };
  const nesne = {};
  for (const [ad, d] of Object.entries(tanim.disliler)) {
    const g = new THREE.Group();
    g.add(ornek(disliGeo(d.z, d.m, 6, { delik: 3.5, kol: d.z === 40 ? 4 : 0, cember: 9, gobek: 11, kolEni: 8, pah: 0.4 })));
    const isaret = new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), new THREE.MeshStandardMaterial({ color: 0x1a0f06, roughness: 0.4 }));
    isaret.position.set(m * d.z / 2 - 8, 0, 4); g.add(isaret);
    const M = tanim.miller[d.mil]; g.position.set(M.x, M.y, z[ad]); kok.add(g); nesne[ad] = g;
  }
  for (const M of Object.values(tanim.miller)) { const p = ornek(silindirGeo(3.4, 26, 20)); p.position.set(M.x, M.y, 2); kok.add(p); }
  // temas dişini gösteren küçük parıltı
  const temas = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(RENK.turuncu).multiplyScalar(2.2), transparent: true }));
  temas.position.set(-132 + m * 10, 6, 5); kok.add(temas);

  // kırık çark: korunan yay (dolu), dişlerden geçen çember (kesik), tahmin edilen kalan (soluk)
  const kirik = new THREE.Group(); sahne.add(kirik);
  const zk = 53, mk = 3.2, rk = mk * zk / 2, P = disProfili(zk, mk);
  const acik = (a0, a1, ic) => {
    const dis = P.filter(([x, y]) => { let a = Math.atan2(y, x); if (a < a0) a += TAU; return a >= a0 && a <= a1; })
      .sort((p, q) => { const f = ([x, y]) => { let a = Math.atan2(y, x); if (a < a0) a += TAU; return a; }; return f(p) - f(q); });
    const geri = []; for (let i = 24; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 24; const k = ic * (1 + 0.07 * Math.sin(i * 2.3) * (i > 0 && i < 24 ? 1 : 0)); geri.push([k * Math.cos(a), k * Math.sin(a)]); }
    return [...dis, ...geri];
  };
  const kalan = ornek(levhaGeo(acik(0.55, 2.75, rk * 0.52), [], 6, 0.4));
  const tamam = parca(levhaGeo(disProfili(zk, mk), [daire(rk * 0.52, 96).reverse()], 4, 0), 'kurgu', { aci: 70 });
  tamam.position.z = -1.6;
  const cember = parca(halkaGeo(rk + 0.05, rk - 0.05, 0.1, 140, 0), 'tahmin', { aci: 60, kesikOlcek: 0.5 });
  cember.position.z = 4;
  // levhaGeo merkezler: korunan yayı gerçek yerine koy
  kalan.children[0].geometry.computeBoundingBox();
  {
    const pts = acik(0.55, 2.75, rk * 0.52);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    kalan.position.set((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, 0);
  }
  kirik.add(tamam, kalan, cember);
  return {
    kok, kirik, nesne, tanim, m, rk,
    /** giris: küçük dişlinin dönüşü (tur) */
    guncelle({ opak = 0, giris = 0, zincir = 0, parilti = 0, kirikOpak = 0, otur = 0 }) {
      kok.visible = opak > 0.004;
      const s = cozumle(tanim, { a: -TAU * giris });
      for (const [ad, d] of Object.entries(tanim.disliler)) {
        nesne[ad].rotation.z = s.disli[ad];
        const gorunur = ad === 'k1' || ad === 'b1' ? 1 : zincir;
        nesne[ad].visible = gorunur > 0.01;
        nesne[ad].scale.setScalar(ad === 'k1' || ad === 'b1' ? 1 : 0.6 + 0.4 * zincir);
        nesne[ad].children[0].userData.ayarla({ opaklik: opak * gorunur });
      }
      const mc = kok.children.filter((c) => c.userData.ayarla);
      mc.forEach((c, i) => c.userData.ayarla({ opaklik: opak * (i === 2 ? zincir : 1) }));
      temas.material.opacity = parilti * opak;
      temas.visible = parilti > 0.02;
      kirik.visible = kirikOpak > 0.004;
      kalan.userData.ayarla({ opaklik: kirikOpak });
      cember.userData.ayarla({ opaklik: kirikOpak * Math.min(1, otur * 2) });
      tamam.userData.ayarla({ opaklik: kirikOpak * Math.max(0, otur * 2 - 1) });
      return { kucuk: giris, buyuk: -(s.mil.b ?? 0) / TAU, son: (s.mil.c ?? 0) / TAU };
    },
  };
}

// ---------------------------------------------------------------- hatalı dişler (abartılı örnek)
export function simKur(sahne) {
  const kok = new THREE.Group(); sahne.add(kok);
  const z = 28, m = 4, r = m * z / 2;
  const bozuk = (tohum) => {
    const rr = rng(tohum), kay = Array.from({ length: z }, () => (rr() - 0.5) * 0.42 * TAU / z), boy = Array.from({ length: z }, () => 1 + (rr() - 0.5) * 0.1);
    return disProfili(z, m, { h: 1.6 }).map(([x, y], i) => { const k = Math.floor(i / 4), a = Math.atan2(y, x) + kay[k], d = Math.hypot(x, y) * (i % 4 === 1 || i % 4 === 2 ? boy[k] : 1); return [d * Math.cos(a), d * Math.sin(a)]; });
  };
  const nesne = [bozuk(5), bozuk(9)].map((P, i) => {
    const g = new THREE.Group();
    const p = ornek(levhaGeo(P, [daire(7, 32).reverse()], 7, 0.4));
    g.add(p);
    const cizgi = ornek(new THREE.BoxGeometry(r * 0.6, 3, 1)); cizgi.position.set(r * 0.4, 0, 4.2); g.add(cizgi);
    g.position.set(i ? r + 0.8 : -r - 0.8, 0, 0); kok.add(g); return { g, p, cizgi };
  });
  const isik = new THREE.Mesh(new THREE.SphereGeometry(5, 20, 14), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff4a1a).multiplyScalar(2.4), transparent: true }));
  isik.position.set(0, 0, 6); kok.add(isik);
  return {
    kok,
    /** aci: sürücü açısı (rad); sikisti: 0..1 sıkışma anı sonrası */
    guncelle({ opak = 0, aci = 0, sikisti = 0 }) {
      kok.visible = opak > 0.004;
      nesne[0].g.rotation.z = aci;
      nesne[1].g.rotation.z = -aci + Math.PI / z;
      for (const n of nesne) { n.p.userData.ayarla({ opaklik: opak, vurgu: sikisti * 0.5 }); n.cizgi.userData.ayarla({ opaklik: opak }); }
      isik.material.opacity = sikisti * opak; isik.visible = sikisti > 0.02; isik.scale.setScalar(0.7 + 0.5 * sikisti);
    },
  };
}

// ---------------------------------------------------------------- sıradaki video: ayaklı çarklı vinç (temsili)
export function vincKur(sahne) {
  const kok = new THREE.Group(); sahne.add(kok);
  const t = doku(31, '#8a5a2e', ['#2a1606', '#b07a45', '#4c2d14'], { adet: 600, uzun: true });
  t.repeat.set(0.05, 0.05);
  const ahsap = new THREE.MeshStandardMaterial({ map: t, roughness: 0.75, transparent: true });
  const tas = new THREE.MeshStandardMaterial({ color: 0xb8ab97, roughness: 0.95, transparent: true });
  const halat = new THREE.MeshStandardMaterial({ color: 0xd9bd85, roughness: 0.8, transparent: true });
  const ic = new THREE.Group(); ic.scale.setScalar(30); ic.position.set(15, -140, 0); kok.add(ic);
  const cubuk = (a, b, r, mat, ata = ic) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 12), mat); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); o.castShadow = true; ata.add(o); return o; };
  const tepe = V(2.7, 8.2, 0);
  for (const z of [-1.15, 1.15]) cubuk(V(0, 0, z), V(tepe.x, tepe.y + 0.35, z * 0.14), 0.17, ahsap);
  for (const k of [0.16, 0.46, 0.76]) { const z = 1.15 * (1 - 0.86 * k); cubuk(V(tepe.x * k, 8.55 * k, -z - 0.1), V(tepe.x * k, 8.55 * k, z + 0.1), 0.085, ahsap); }
  for (const z of [-2.4, 2.4]) cubuk(tepe, V(-5.2, 0.1, z), 0.035, halat);
  const teker = new THREE.Group(); teker.position.set(0.72, 2.25, 1.7); ic.add(teker);
  for (const z of [-0.45, 0.45]) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.085, 10, 60), ahsap); h.position.z = z; teker.add(h);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; cubuk(V(0, 0, z), V(Math.cos(a) * 1.95, Math.sin(a) * 1.95, z), 0.055, ahsap, teker); }
  }
  for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; const o = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.98), ahsap); o.position.set(Math.cos(a) * 1.9, Math.sin(a) * 1.9, 0); o.rotation.z = a + Math.PI / 2; teker.add(o); }
  cubuk(V(0.72, 2.25, -1.0), V(0.72, 2.25, 2.4), 0.12, ahsap);
  const ip = cubuk(V(tepe.x + 0.12, 3.5, 0), V(tepe.x + 0.12, 8.1, 0), 0.035, halat);
  cubuk(V(0.72, 2.25, 0), V(tepe.x + 0.12, 8.1, 0), 0.035, halat);
  const yuk = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.0, 1.1), tas); yuk.castShadow = true; ic.add(yuk);
  return {
    kok,
    guncelle({ opak = 0, t = 0 }) {
      kok.visible = opak > 0.004;
      for (const m of [ahsap, tas, halat]) m.opacity = opak;
      const k = Math.min(1.8, t * 0.4);
      teker.rotation.z = -k * 1.1;
      yuk.position.set(tepe.x + 0.12, 2.3 + k, 0);
      ip.scale.y = (8.1 - (2.8 + k)) / 4.6; ip.position.y = (8.1 + 2.8 + k) / 2;
    },
  };
}
