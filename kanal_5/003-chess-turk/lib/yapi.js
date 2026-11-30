// Ortak yapı taşları: dokular, malzemeler, parça grubu (vurgu / soluklaştırma), kiriş, halat, basit insan figürü.
import * as THREE from 'three';
import { rng, clamp01 } from './math.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const TURUNCU = new THREE.Color(0xff8c1f);
const D = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

function doku(tohum, taban, lekeler, { adet = 1500, boy = [2, 24], uzun = false, alfa = [0.08, 0.3], px = 256, tekrar = [1, 1], damar = 0 } = {}) {
  const r = rng(tohum), k = document.createElement('canvas');
  k.width = k.height = px;
  const g = k.getContext('2d');
  g.fillStyle = taban; g.fillRect(0, 0, px, px);
  for (let i = 0; i < adet; i++) {
    g.globalAlpha = alfa[0] + r() * (alfa[1] - alfa[0]);
    g.fillStyle = lekeler[Math.floor(r() * lekeler.length)];
    const x = r() * px, y = r() * px, s = boy[0] + r() * r() * (boy[1] - boy[0]);
    for (const dx of [-px, 0, px]) for (const dy of [-px, 0, px]) {
      if (uzun) g.fillRect(x + dx, y + dy, 1 + r() * 2, s * 7);
      else { g.beginPath(); g.arc(x + dx, y + dy, s / 2, 0, 7); g.fill(); }
    }
  }
  for (let i = 0; i < damar; i++) {                                  // mermer damarı
    g.globalAlpha = 0.28; g.strokeStyle = '#8d8e93'; g.lineWidth = 0.6 + r() * 1.6;
    let x = r() * px, y = r() * px;
    g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 14; j++) { x += 6 + r() * 14; y += (r() - 0.5) * 26; g.lineTo(x, y); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(k);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.repeat.set(...tekrar);
  return t;
}

let bellek = null;
function dokular() {
  return bellek || (bellek = {
    ahsap: doku(3, '#a8743f', ['#6e4520', '#c99358', '#85572c', '#d8a86a'], { uzun: true, adet: 700, boy: [3, 20], alfa: [0.12, 0.4] }),
    mermer: doku(11, '#e7e2d8', ['#cfc9bd', '#f6f2ea', '#bdb8ae'], { adet: 900, boy: [3, 30], damar: 16 }),
    toprak: doku(5, '#7a5a3c', ['#5b412a', '#96724c', '#4b3623', '#a98a63'], { adet: 2600, boy: [1, 12], alfa: [0.15, 0.45], tekrar: [60, 60] }),
    kerpic: doku(8, '#9b7048', ['#7c5636', '#b58a5c', '#6a4a2d'], { adet: 1400, boy: [2, 14] }),
    tas: doku(9, '#b7a68a', ['#958468', '#d0c0a2', '#85765d'], { adet: 1800, boy: [2, 18] }),
    kumas: doku(13, '#ffffff', ['#cccccc', '#aaaaaa'], { adet: 1500, boy: [1, 5] }),
  });
}

const TANIM = {
  ahsap: { map: 'ahsap', roughness: 0.78 },
  ahsapK: { map: 'ahsap', color: 0x9a7a60, roughness: 0.8 },
  demir: { color: 0x4a4a50, metalness: 0.85, roughness: 0.42 },
  mermer: { map: 'mermer', color: 0xb9b6b0, roughness: 0.55 },
  toprak: { map: 'toprak', roughness: 1 },
  kerpic: { map: 'kerpic', roughness: 0.95 },
  tas: { map: 'tas', color: 0xd9d4cc, roughness: 0.92 },
  ip: { color: 0xd9bd85, roughness: 0.9 },
  koyu: { color: 0x120c08, roughness: 1 },
  ten: { color: 0xc08a64, roughness: 0.8 },
  sac: { color: 0x2e1d12, roughness: 0.9 },
};
/** Her çağrı yeni malzeme: parça başına vurgu yapılabilsin. */
export function mat(ad, ek = {}) {
  const d = TANIM[ad] || {};
  const p = { ...d, ...ek };
  if (typeof p.map === 'string') p.map = dokular()[p.map];
  return new THREE.MeshStandardMaterial(p);
}

export function ekle(ust, geo, m, { x = 0, y = 0, z = 0, golge = true } = {}) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = golge; o.receiveShadow = true;
  ust.add(o);
  return o;
}
export const kutu = (ust, w, h, d, m, ek) => ekle(ust, new THREE.BoxGeometry(w, h, d), m, ek);
export const sil = (ust, r, boy, m, ek = {}, dilim = 24) => {
  const o = ekle(ust, new THREE.CylinderGeometry(r, r, boy, dilim), m, ek);
  if (ek.eksen === 'x') o.rotation.z = Math.PI / 2;
  if (ek.eksen === 'z') o.rotation.x = Math.PI / 2;
  return o;
};
/** İki nokta arasına oturan çubuk (silindir ya da kare kiriş); yeniden çağrılabilir. */
export function aralik(o, a, b) {
  D.subVectors(b, a);
  const L = D.length();
  o.position.addVectors(a, b).multiplyScalar(0.5);
  o.scale.y = Math.max(1e-4, L);
  o.quaternion.setFromUnitVectors(UP, D.normalize());
  return o;
}
export const cubuk = (ust, a, b, r, m, dilim = 10) => aralik(ekle(ust, new THREE.CylinderGeometry(r, r, 1, dilim), m), a, b);
export const kiris = (ust, a, b, w, d, m) => aralik(ekle(ust, new THREE.BoxGeometry(w, 1, d), m), a, b);

/**
 * Parça grubu. userData.ayarla({ v: 0..1 görünme (yukarıdan yerine oturur), vurgu, solgun }) her karede çağrılabilir.
 */
export function grup(ust, { dus = 1.2 } = {}) {
  const g = new THREE.Group();
  ust.add(g);
  let mats = null, son = '';
  g.userData.ayarla = ({ v = 1, vurgu = 0, solgun = 0 } = {}) => {
    g.visible = v > 0.004;
    g.position.y = (g.userData.y0 || 0) + dus * Math.pow(1 - clamp01(v), 3);
    const iz = `${vurgu.toFixed(3)}|${solgun.toFixed(3)}`;
    if (iz === son) return;
    son = iz;
    if (!mats) {
      mats = new Set();
      g.traverse((o) => { if (o.isMesh && o.material.color && !o.material.userData.sabit) mats.add(o.material); });
      for (const m of mats) m.userData.asil = m.color.clone();
    }
    for (const m of mats) {
      m.color.copy(m.userData.asil).multiplyScalar(1 - 0.68 * solgun).lerp(TURUNCU, vurgu * 0.55);
      if (m.emissive) m.emissive.copy(TURUNCU).multiplyScalar(vurgu * 0.34);
      m.envMapIntensity = 1 - 0.65 * solgun;
    }
  };
  return g;
}

/**
 * Halat: kısa silindir parçaları. ciz(noktalar, kayma, renkler) — renk şeritleri "kayma" ile akar (halatın hareketi görünür).
 * boya(s) verilirse yol boyunca s metre için turuncu oranı döner.
 */
export function halat(ust, { r = 0.026, adet = 900, adim = 0.08, golge = true } = {}) {
  const geo = new THREE.CylinderGeometry(r, r, 1, 8, 1, true);
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
  const im = new THREE.InstancedMesh(geo, m, adet);
  im.castShadow = golge; im.frustumCulled = false;
  ust.add(im);
  const A = new THREE.Color(0xdcc08a), B = new THREE.Color(0x9c7c4c), C = new THREE.Color(), T = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(), p = V(), a = V(), b = V();
  m.userData.sabit = true;
  return {
    im,
    ciz(noktalar, { kayma = 0, boya = null, solgun = 0 } = {}) {
      let n = 0, yol = 0;
      for (let i = 1; i < noktalar.length; i++) {
        const P = noktalar[i - 1], Q = noktalar[i], L = P.distanceTo(Q);
        const k = Math.max(1, Math.ceil(L / adim));
        for (let j = 0; j < k && n < adet; j++) {
          a.lerpVectors(P, Q, j / k); b.lerpVectors(P, Q, (j + 1) / k);
          D.subVectors(b, a);
          const l = D.length();
          q.setFromUnitVectors(UP, D.normalize());
          T.compose(p.addVectors(a, b).multiplyScalar(0.5), q, s.set(1, l * 1.12, 1));
          im.setMatrixAt(n, T);
          const sm = yol + (j + 0.5) * L / k;
          C.copy((((sm + kayma) / 0.16) % 2 + 2) % 2 < 1 ? A : B);
          if (boya) C.lerp(TURUNCU, boya(sm, i));
          if (solgun) C.multiplyScalar(1 - 0.7 * solgun);
          im.setColorAt(n, C);
          n++;
        }
        yol += L;
      }
      im.count = n;
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    },
  };
}

// ---------------------------------------------------------------- basit insan figürü (ölçek için)
const _e = V(), _p = V();
/** İki kemikli eklem: kök A, hedef T, boylar a ve b, diz/dirsek yönü kutup. -> [eklem, uç] */
function ikiKemik(A, T, a, b, kutup) {
  _e.subVectors(T, A);
  const d = Math.min(a + b - 1e-3, Math.max(Math.abs(a - b) + 1e-3, _e.length()));
  _e.normalize();
  const c = (a * a + d * d - b * b) / (2 * a * d), s = Math.sqrt(Math.max(0, 1 - c * c));
  _p.copy(kutup).addScaledVector(_e, -kutup.dot(_e)).normalize();
  return [A.clone().addScaledVector(_e, a * c).addScaledVector(_p, a * s), A.clone().addScaledVector(_e, d)];
}

const TUNIK = [0xa8562f, 0x7b7a4a, 0xc29a4e, 0x6b5878, 0x8a3b2c, 0x4f6a72, 0xb4825a, 0x2f93b8];
/**
 * Boy ≈ 1.72 m. Yerel eksenler: +z ileri, +y yukarı. poz({ ayak:[sol,sağ], el:[sol,sağ], kalca, egim })
 * (yerel koordinat). Verilmeyen değerler ayakta durma pozudur.
 */
export function figur(ust, renk = 0, { pantolon = null } = {}) {
  const g = new THREE.Group();
  ust.add(g);
  const kumas = mat('ten', { color: TUNIK[renk % TUNIK.length], roughness: 0.95 }), ten = mat('ten'), sac = mat('sac'), pabuc = mat('ten', { color: 0x4a2e1c });
  const parca = (r1, r2, m) => ekle(g, new THREE.CylinderGeometry(r2, r1, 1, 10), m);
  const top = (r, m) => ekle(g, new THREE.SphereGeometry(r, 14, 10), m);
  const bm = pantolon === null ? ten : mat('ten', { color: pantolon, roughness: 0.95 });
  const bacak = [0, 1].map(() => ({ ust: parca(0.095, 0.072, bm), alt: parca(0.07, 0.052, bm), diz: top(0.072, bm), ayak: ekle(g, new THREE.BoxGeometry(0.11, 0.07, 0.25), pabuc) }));
  const kol = [0, 1].map(() => ({ ust: parca(0.062, 0.045, kumas), alt: parca(0.043, 0.032, ten), omuz: top(0.075, kumas), dirsek: top(0.045, ten), el: top(0.045, ten) }));
  const govde = parca(0.17, 0.2, kumas), etek = parca(0.235, 0.165, kumas), boyun = parca(0.052, 0.05, ten);
  const bas = top(0.115, ten), sacM = ekle(g, new THREE.SphereGeometry(0.124, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), sac);
  govde.scale.z = 1;
  const K = V(), O = V(), eg = V(), u = V(), w = V();
  g.poz = ({ ayak = null, el = null, kalca = null, egim = 0.04, bak = 0 } = {}) => {
    K.copy(kalca || V(0, 0.9, 0));
    eg.set(0, Math.cos(egim), Math.sin(egim));
    O.copy(K).addScaledVector(eg, 0.52);
    aralik(govde, K, O); govde.scale.z = 0.72;
    aralik(etek, u.copy(K).addScaledVector(eg, -0.27), w.copy(K).addScaledVector(eg, 0.07)); etek.scale.z = 0.78;
    aralik(boyun, O, u.copy(O).addScaledVector(eg, 0.12));
    bas.position.copy(O).addScaledVector(eg, 0.23);
    sacM.position.copy(bas.position); sacM.rotation.x = -0.5 + egim - bak;
    for (const i of [0, 1]) {
      const s = i ? -1 : 1, b = bacak[i], k = kol[i];
      const kok = V(K.x + 0.095 * s, K.y, K.z);
      const hedef = ayak ? ayak[i] : V(0.12 * s, 0.05, 0);
      const [diz, uc] = ikiKemik(kok, hedef, 0.45, 0.45, V(0, 0, 1));
      aralik(b.ust, kok, diz); aralik(b.alt, diz, uc); b.diz.position.copy(diz);
      b.ayak.position.set(uc.x, uc.y - 0.012, uc.z + 0.055);
      const om = V(O.x + 0.235 * s, O.y - 0.04, O.z);
      const elH = el ? el[i] : V(0.31 * s, O.y - 0.62, 0.03);
      const [dir, eu] = ikiKemik(om, elH, 0.31, 0.31, V(0.5 * s, -0.2, -1));
      aralik(k.ust, om, dir); aralik(k.alt, dir, eu); k.omuz.position.copy(om); k.dirsek.position.copy(dir); k.el.position.copy(eu);
    }
  };
  /** Düz zeminde yürüme: yol (m) fazı belirler. */
  g.yuru = (yol, { adimB = 0.5, egim = 0.1, el = null } = {}) => {
    const ayak = [0, 1].map((i) => {
      const u2 = (((yol / (2 * adimB) + i * 0.5) % 1) + 1) % 1;
      const z = u2 < 0.5 ? adimB / 2 - u2 * 2 * adimB : -adimB / 2 + (u2 - 0.5) * 2 * adimB;
      return V(i ? -0.11 : 0.11, 0.05 + (u2 < 0.5 ? 0 : Math.sin((u2 - 0.5) * 2 * Math.PI) * 0.12), z);
    });
    const sallan = Math.sin(yol / adimB * Math.PI) * 0.16;
    g.poz({ ayak, kalca: V(0, 0.87, 0), egim, el: el || [V(0.3, 0.8, -sallan), V(-0.3, 0.8, sallan)] });
  };
  if (pantolon !== null) etek.visible = false;
  g.poz();
  return g;
}
