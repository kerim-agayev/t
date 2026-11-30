// Yan sahneler ve ekler: Viyana masası, mektup, pantograf gösterimi, sundurma, mancınık silueti, ölçü çizgileri, kor.
// Hepsi temsili çizim; belge veya müze nesnesi kopyası değil.
import { THREE } from './stage.js';
import { rng, clamp01 } from './math.js';
import { V, mat, ekle, kutu, sil, cubuk, kiris, aralik, figur } from './yapi.js';

const PI = Math.PI;
const ceviz = (color = 0x74452a) => mat('ahsap', { color, roughness: 0.6 });
const pirinc = () => mat('demir', { color: 0xd8a847, metalness: 0.9, roughness: 0.34 });
const duz = (color, ek = {}) => mat('kumas', { color, map: 'kumas', ...ek });

function set(scene) { const kok = new THREE.Group(); scene.add(kok); return { kok, nokta: {}, guncelle: () => {} }; }
function masa(kok, w = 6, d = 3, y = 2.2) {
  kutu(kok, w, 0.16, d, ceviz(), { y });
  for (const x of [-1, 1]) for (const z of [-1, 1]) sil(kok, 0.11, y, ceviz(0x5a3420), { x: x * (w / 2 - 0.25), y: y / 2, z: z * (d / 2 - 0.25) });
}

/** Viyana: mıknatıs gösterisi masası, pusula iğneleri, yavaşça beliren çarklar. */
export function viyanaKur(scene) {
  const s = set(scene), k = s.kok;
  masa(k, 6.4, 3.2);
  const nal = new THREE.Group(); k.add(nal);
  { const t = ekle(nal, new THREE.TorusGeometry(0.34, 0.11, 14, 30, PI), mat('demir', { color: 0xa82a1c, metalness: 0.5 })); t.rotation.x = -PI / 2;
    for (const x of [-0.34, 0.34]) sil(nal, 0.11, 0.34, mat('demir'), { x, z: 0.17, eksen: 'z' }); }
  const igne = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = -1.7 + i * 0.85, z = 0.15 + j * 0.75;
    sil(k, 0.24, 0.07, pirinc(), { x, y: 2.32, z }); sil(k, 0.2, 0.012, duz(0xf0e6cf), { x, y: 2.362, z });
    const g = new THREE.Group(); g.position.set(x, 2.39, z); k.add(g);
    kutu(g, 0.19, 0.015, 0.035, mat('demir', { color: 0xb0281a }), { x: 0.095 }); kutu(g, 0.19, 0.015, 0.035, mat('demir'), { x: -0.095 });
    igne.push([g, x, z]);
  }
  const carklar = [[-0.6, 3.5, 0.5, 16], [0.42, 3.72, 0.34, 11], [1.08, 3.4, 0.4, 13]].map(([x, y, r, n]) => {
    const g = new THREE.Group(); g.position.set(x, y, -0.9); k.add(g);
    const m = pirinc(); ekle(g, new THREE.TorusGeometry(r * 0.82, r * 0.09, 8, 40), m);
    for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; const d = kutu(g, r * 0.2, r * 0.13, 0.08, m, { x: r * 0.95 * Math.cos(a), y: r * 0.95 * Math.sin(a) }); d.rotation.z = a; }
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI; cubuk(g, V(0, 0, 0), V(r * 0.8 * Math.cos(a), r * 0.8 * Math.sin(a), 0), r * 0.05, m); }
    return g;
  });
  s.guncelle = ({ t = 0, cark = 0 }) => {
    const nx = 1.7 * Math.sin(t * 0.55), nz = -0.75 + 0.15 * Math.cos(t * 0.8);
    nal.position.set(nx, 2.4, nz);
    for (const [g, x, z] of igne) g.rotation.y = -Math.atan2(nz - z, nx - x);
    carklar.forEach((g, i) => { g.visible = cark > 0.02; g.scale.setScalar(Math.max(0.01, clamp01(cark * 3 - i))); g.rotation.z = (i % 2 ? -1.35 : 1) * t * 0.5; });
  };
  Object.assign(s.nokta, { nal: V(0, 2.5, -0.7), cark: V(0.4, 3.7, -0.9) });
  return s;
}

export function mektupKur(scene) {
  const s = set(scene), k = s.kok;
  masa(k, 6, 3.4);
  const r = rng(4), kagit = duz(0xe9dcbc), murekkep = mat('sac', { color: 0x2a1a0e });
  for (const [x, z, a] of [[-0.9, -0.2, 0.14], [0.5, 0.15, -0.07]]) {
    const g = new THREE.Group(); g.position.set(x, 2.29 + (x > 0 ? 0.012 : 0), z); g.rotation.y = a; k.add(g);
    kutu(g, 1.5, 0.012, 2.0, kagit);
    for (let i = 0; i < 17; i++) { let u = -0.62; while (u < 0.55) { const w = 0.06 + r() * 0.16; kutu(g, Math.min(w, 0.62 - u), 0.004, 0.018, murekkep, { x: u + w / 2, y: 0.01, z: -0.82 + i * 0.1 }); u += w + 0.045; } }
  }
  sil(k, 0.17, 0.26, mat('demir', { color: 0x23232a }), { x: 1.9, y: 2.41, z: -0.6 });
  cubuk(k, V(1.9, 2.5, -0.6), V(2.45, 3.4, -0.2), 0.018, kagit);
  sil(k, 0.1, 0.5, duz(0xefe4cc), { x: -2.2, y: 2.53, z: -0.8 });
  const alev = ekle(k, new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb040).multiplyScalar(2.4) }), { x: -2.2, y: 2.9, z: -0.8, golge: false }); alev.scale.y = 2;
  const L = new THREE.PointLight(0xffa64d, 6, 9, 1.5); L.position.set(-2.2, 3.1, -0.6); k.add(L);
  s.guncelle = ({ t = 0 }) => { L.intensity = 6 + 0.5 * Math.sin(t * 17) + 0.3 * Math.sin(t * 29); };
  return s;
}

/** Pantograf gösterimi: dik duran tahtada küçük yol, aynı biçimin büyüğü. Büyütme 2, hesapla. */
export function pantoDemoKur(scene) {
  const s = set(scene), k = s.kok, KB = 2.2;
  kutu(k, 8.4, 4.6, 0.16, ceviz(0x6a4028), { y: 3.0, z: -0.12 });
  kutu(k, 8.0, 4.2, 0.02, duz(0xe6d8b6), { y: 3.0, z: -0.025 });
  const O = V(-3.5, 1.5, 0.1), merkez = V(-1.9, 2.15, 0);
  const yol = (u) => { const a = u * 2 * PI; return V(merkez.x + 0.5 * Math.cos(a), merkez.y + 0.38 * Math.sin(2 * a) + 0.16 * Math.sin(a), 0.01); };
  const buyuk = (p) => V(O.x + KB * (p.x - O.x), O.y + KB * (p.y - O.y), 0.01);
  const N = 120, iz = (m, fn, r) => Array.from({ length: N }, (_, i) => cubuk(k, fn(yol(i / N)), fn(yol((i + 1) / N)), r, m, 6));
  const kucukIz = iz(mat('sac', { color: 0x2a1a0e }), (p) => p, 0.018), buyukIz = iz(mat('ten', { color: 0xb0281a }), buyuk, 0.03);
  const m = pirinc(), bar = [0, 1, 2, 3].map(() => ekle(k, new THREE.CylinderGeometry(0.045, 0.045, 1, 10), m));
  const eklem = [0, 1, 2, 3, 4, 5].map((i) => sil(k, i === 0 ? 0.13 : 0.08, 0.16, mat('demir', i === 5 || i === 2 ? { color: 0xff8c1f } : {}), { eksen: 'z' }));
  s.guncelle = ({ u = 0 }) => {
    const T0 = yol(u % 1), E = buyuk(T0); E.z = 0.1; const T = V(T0.x, T0.y, 0.1), L = 3.3;
    const d = E.clone().sub(O), L2 = Math.min(d.length(), 2 * L - 0.01), n = V(-d.y, d.x, 0).normalize();
    const A = O.clone().addScaledVector(d, 0.5).addScaledVector(n, Math.sqrt(L * L - L2 * L2 / 4));
    const B = O.clone().lerp(A, 1 / KB), Dn = A.clone().lerp(E, 1 / KB);
    aralik(bar[0], O, A); aralik(bar[1], A, E); aralik(bar[2], B, T); aralik(bar[3], T, Dn);
    [O, A, E, B, Dn, T].forEach((p, i) => eklem[i].position.copy(p));
    const adet = Math.min(N, Math.floor(u * N));
    kucukIz.forEach((o, i) => { o.visible = i < adet; }); buyukIz.forEach((o, i) => { o.visible = i < adet; });
    Object.assign(s.nokta, { T, E, O });
  };
  return s;
}

/** Baltimore: pencereli duvar, sundurma damı, iki genç; içeride üstü açılan sandık ve çıkan adam. */
export function damKur(scene) {
  const s = set(scene), k = s.kok;
  const duvar = mat('kerpic', { color: 0x8a5540 });
  // duvar (pencere boşluklu): pencere x∈[-1.8,1.8], y∈[4.2,9.0]
  kutu(k, 14, 18, 0.5, duvar, { x: -8.8, y: 9 }); kutu(k, 14, 18, 0.5, duvar, { x: 8.8, y: 9 });
  kutu(k, 3.6, 4.2, 0.5, duvar, { y: 2.1 }); kutu(k, 3.6, 9, 0.5, duvar, { y: 13.5 });
  const cerceve = ceviz(0x2e1b0e);
  for (const x of [-1.8, 1.8]) kutu(k, 0.2, 4.9, 0.62, cerceve, { x, y: 6.6 });
  for (const y of [4.2, 9.0]) kutu(k, 3.8, 0.2, 0.62, cerceve, { y });
  // sundurma damı (üst üste tahtalar) ve direkleri
  for (let i = 0; i < 8; i++) kutu(k, 13, 0.14, 0.55, ceviz(i % 2 ? 0x4a3a2c : 0x5a4634), { y: 3.35 - i * 0.07, z: 0.5 + i * 0.5 });
  for (const x of [-6, 6]) sil(k, 0.16, 2.8, cerceve, { x, y: 1.4, z: 4.0 });
  const S = 2.9, genc = [-3.0, 3.0].map((x, i) => { const f = figur(k, i ? 5 : 1, { pantolon: 0x2c2c36 }); f.scale.setScalar(S); f.position.set(x, 3.3, 1.15); f.rotation.y = i ? PI + 0.85 : PI - 0.85; return f; });
  // oda: pencerenin arkasında sandık, çıkan adam, kapağı açan gösterici
  const oda = new THREE.Group(); oda.position.set(0, 0, -2.6); k.add(oda);
  kutu(oda, 12, 0.3, 4, ceviz(0x55341f), { y: 3.05 }); kutu(oda, 12, 12, 0.3, mat('kerpic', { color: 0x9a7a55 }), { y: 8, z: -2.4 });
  const sandik = new THREE.Group(); sandik.position.set(-0.15, 3.2, 0); oda.add(sandik);
  for (const [w, h, d, x, y, z] of [[2.8, 1.6, 0.08, 0, 0.8, 0.8], [2.8, 1.6, 0.08, 0, 0.8, -0.8], [0.08, 1.6, 1.6, -1.4, 0.8, 0], [0.08, 1.6, 1.6, 1.4, 0.8, 0]]) kutu(sandik, w, h, d, ceviz(0x8c562f), { x, y, z });
  const kapak = new THREE.Group(); kapak.position.set(0, 1.6, -0.8); sandik.add(kapak); kutu(kapak, 2.85, 0.09, 1.65, ceviz(0x9a6236), { z: 0.82 });
  const adam = figur(oda, 0, { pantolon: 0x33303a }); adam.scale.setScalar(2.75);
  adam.traverse((o) => { if (o.isMesh && o.material.color.getHex() === 0xa8562f) o.material.color.set(0xf2eee2); });
  const gosterici = figur(oda, 3, { pantolon: 0x222230 }); gosterici.scale.setScalar(2.9); gosterici.position.set(2.1, 3.2, 0.4); gosterici.rotation.y = -0.9;
  const L = new THREE.PointLight(0xffc27a, 40, 12, 1.5); L.position.set(0.4, 8.4, -1.6); k.add(L);
  s.guncelle = ({ t = 0, cik = 0 }) => {
    const y = clamp01(cik);
    kapak.rotation.x = -1.9 * clamp01(y * 3);
    const yuk = clamp01(y * 1.5 - 0.35);
    adam.position.set(-0.55, 1.7 + 2.2 * yuk, 0); adam.visible = y > 0.2;
    adam.poz({ el: [V(0.34, 0.95 + 0.1 * yuk, 0.2), V(-0.34, 0.95 + 0.1 * yuk, 0.2)], egim: 0.35 * (1 - yuk) + 0.05 });
    gosterici.poz({ el: [V(0.2, 1.25, 0.45), V(-0.3, 0.85, 0.1)], egim: 0.12 });
    genc.forEach((f, i) => f.poz({ egim: 0.38 + 0.02 * Math.sin(t * 1.3 + i), kalca: V(0, 0.7, 0), ayak: [V(0.14, 0.05, 0.3), V(-0.14, 0.05, -0.25)] }));
  };
  Object.assign(s.nokta, { genc: V(-3.0, 7.0, 1.2), pencere: V(1.7, 8.6, 0.3), adam: V(-0.55, 7.2, -2.6), sandik: V(-1.2, 4.75, -1.8) });
  return s;
}

/** Karşı ağırlıklı mancınık silueti (temsili, ölçek yok). */
export function mancinikKur(scene) {
  const s = set(scene), k = s.kok, m = ceviz(0x7a5232);
  for (const z of [-0.7, 0.7]) {
    kiris(k, V(-1.9, 0.15, z), V(0, 3.2, z), 0.22, 0.22, m); kiris(k, V(1.9, 0.15, z), V(0, 3.2, z), 0.22, 0.22, m);
    kiris(k, V(-2.4, 0.15, z), V(2.4, 0.15, z), 0.24, 0.24, m);
  }
  sil(k, 0.13, 1.8, mat('demir'), { y: 3.2, eksen: 'z' });
  const kol = new THREE.Group(); kol.position.set(0, 3.2, 0); k.add(kol);
  kiris(kol, V(-1.2, 0, 0), V(3.6, 0, 0), 0.24, 0.2, m);
  const agir = new THREE.Group(); agir.position.set(-1.2, 0, 0); kol.add(agir);
  kutu(agir, 1.2, 1.0, 1.0, mat('tas'), { y: -0.95 }); cubuk(agir, V(0, 0, 0), V(-0.4, -0.45, 0), 0.04, mat('ip')); cubuk(agir, V(0, 0, 0), V(0.4, -0.45, 0), 0.04, mat('ip'));
  const ip = ekle(k, new THREE.CylinderGeometry(0.025, 0.025, 1, 8), mat('ip')), tas_ = ekle(k, new THREE.SphereGeometry(0.28, 16, 12), mat('tas'));
  s.guncelle = ({ u = 0 }) => {
    const a = -0.75 + 1.75 * clamp01(u) ** 2;       // kol yukarı döner
    kol.rotation.z = a; agir.rotation.z = -a;
    const uc = V(3.6 * Math.cos(a), 3.2 + 3.6 * Math.sin(a), 0), b = -0.2 + 2.4 * clamp01(u) ** 2;
    const t = V(uc.x - 1.5 * Math.cos(b), Math.max(0.3, uc.y - 1.5 * Math.sin(b + 0.5)), 0);
    aralik(ip, uc, t); tas_.position.copy(t);
  };
  return s;
}

/** Dolap sahnesine ekler: ölçü çizgileri, kor, uzun boylu oyuncu figürü ile boy çizgisi. */
export function ekKur(scene) {
  const olcu = new THREE.Group(); scene.add(olcu);
  const om = new THREE.MeshBasicMaterial({ color: 0xff8c1f });
  const cizgi = (a, b, uc) => { const g = new THREE.Group(); olcu.add(g); cubuk(g, a, b, 0.018, om); for (const p of [a, b]) cubuk(g, p.clone().addScaledVector(uc, -0.14), p.clone().addScaledVector(uc, 0.14), 0.018, om); return g; };
  const cz = [cizgi(V(-1.75, 0.1, 1.45), V(1.75, 0.1, 1.45), V(0, 0, 1)), cizgi(V(2.15, 0.1, -1), V(2.15, 0.1, 1), V(1, 0, 0)), cizgi(V(-2.15, 0.25, 1.05), V(-2.15, 2.75, 1.05), V(1, 0, 0))];
  const boy = new THREE.Group(); scene.add(boy);
  const f = figur(boy, 5, { pantolon: 0x2c2c36 }); f.scale.setScalar(3.5); f.position.set(3.6, 0, 0.2); f.rotation.y = -0.35;
  cubuk(boy, V(4.9, 0, 0.2), V(4.9, 6, 0.2), 0.02, om);
  for (let i = 0; i <= 6; i++) cubuk(boy, V(4.78, i, 0.2), V(5.02, i, 0.2), 0.02, om);
  const r = rng(54), N = 260, korM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff6a14).multiplyScalar(2.2) });
  const kor = new THREE.InstancedMesh(new THREE.SphereGeometry(0.025, 6, 4), korM, N); scene.add(kor); kor.frustumCulled = false;
  const tane = Array.from({ length: N }, () => ({ x: (r() - 0.5) * 11, z: (r() - 0.5) * 6 - 0.5, y: r(), v: 0.5 + r() * 1.3, f: r() * 7, b: 0.4 + r() * 1.3 }));
  const atesler = [[-4, 1, -2.5], [4.2, 0.6, -1.5], [0.5, 0.4, -4]].map((p) => { const L = new THREE.PointLight(0xff5a10, 0, 16, 1.4); L.position.set(...p); scene.add(L); return L; });
  const T = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(), p = V();
  return {
    guncelle({ t = 0, olculer = 0, uzun = 0, yan = 0, kay = 0 }) {
      olcu.visible = olculer > 0; olcu.position.x = kay; cz.forEach((g, i) => { g.visible = olculer > i; });
      boy.visible = uzun > 0;
      if (uzun > 0) f.poz({ egim: 0.02 });
      kor.visible = yan > 0.01;
      tane.forEach((k, i) => {
        const y = ((k.y + t * k.v * 0.13) % 1) * 7;
        p.set(k.x + 0.35 * Math.sin(t * 1.4 + k.f + y), y, k.z);
        T.compose(p, q, s.setScalar(k.b * yan * (1 - y / 8))); kor.setMatrixAt(i, T);
      });
      kor.instanceMatrix.needsUpdate = true;
      atesler.forEach((L, i) => { L.intensity = yan * 45 * (1 + 0.25 * Math.sin(t * (7 + i * 2.3)) + 0.15 * Math.sin(t * (13 + i))); });
    },
  };
}
