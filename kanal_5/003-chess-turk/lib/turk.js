// Makine modeli: dolap, kapılar, çekmece, çarklar, gizli kapaklar, ray, oyuncu, diskler, pantograf, tahta, Türk figürü.
// Her şey set.guncelle(durum) ile; durum çekimden gelir (cekimler.js). Birim: ayak.
import { THREE } from './stage.js';
import { rng, clamp01 } from './math.js';
import { V, mat, ekle, kutu, sil, cubuk, aralik, grup } from './yapi.js';
import * as M from './mekanik.js';

const { D, BOLME_X: BX, ZEMIN: ZY, ARKA_Z: AZ, CEKMECE: CK, UST, KUCUK, PANTO, OMUZ, KOL } = M;
const v3 = (a) => V(a[0], a[1], a[2]);
const PI = Math.PI;

const M_ = {
  ceviz: (ek = {}) => mat('ahsap', { color: 0x74452a, roughness: 0.55, ...ek }),
  acik: () => mat('ahsap', { color: 0xd9ac72, roughness: 0.6 }),
  pirinc: () => mat('demir', { color: 0xd8a847, metalness: 0.9, roughness: 0.34 }),
  demir: () => mat('demir'),
  cuha: () => mat('kumas', { color: 0x2f5c3c, map: 'kumas', roughness: 1 }),
  kumas: (color) => mat('kumas', { color, map: 'kumas', roughness: 0.95 }),
  fildisi: () => mat('ten', { color: 0xefe4cc, roughness: 0.45 }),
  kizil: () => mat('ten', { color: 0x8e2418, roughness: 0.45 }),
};

function disli(ust, r, dis, kalin, m) {
  const s = new THREE.Shape(), n = dis * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * 2 * PI, q = r * ((i % 4 < 2) ? 1 : 0.87);
    s[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a));
  }
  for (let k = 0; k < 5; k++) {
    const h = new THREE.Path(), a = (k / 5) * 2 * PI;
    h.absarc(r * 0.45 * Math.cos(a), r * 0.45 * Math.sin(a), r * 0.19, 0, 2 * PI, true);
    s.holes.push(h);
  }
  const g = new THREE.Group(); ust.add(g);
  const geo = new THREE.ExtrudeGeometry(s, { depth: kalin, bevelEnabled: false, curveSegments: 10 });
  geo.translate(0, 0, -kalin / 2);
  ekle(g, geo, m);
  sil(g, r * 0.12, kalin * 3, m, { eksen: 'z' }, 12);
  return g;
}

function yaziDoku(ciz, w, h) {
  const k = document.createElement('canvas'); k.width = w; k.height = h;
  ciz(k.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const tahtaDoku = (sayili) => yaziDoku((g, w) => {
  const s = w / 8;
  for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) {
    // tuvalde sol üst köşe: dünyada -x, -z (h1, Türk'ün sağı)
    const gx = (7 - f) * s, gy = r * s, koyu = (f + r) % 2 === 0;
    g.fillStyle = koyu ? '#5a3620' : '#e5cfa6'; g.fillRect(gx, gy, s, s);
    if (sayili) { g.fillStyle = koyu ? '#f1e3c4' : '#3a2414'; g.font = `${s * 0.3}px Georgia`; g.textAlign = 'left'; g.fillText(String(r * 8 + f + 1), gx + s * 0.08, gy + s * 0.32); }
  }
}, 1024, 1024);

/** Satranç taşı: torna profili. boy ölçeği kare boyuna göre. */
const PROFIL = {
  piyon: [[0, 0], [0.34, 0], [0.34, 0.1], [0.15, 0.2], [0.12, 0.55], [0.22, 0.62], [0.08, 0.66], [0.2, 0.82], [0.14, 0.96], [0, 1.0]],
  kale: [[0, 0], [0.38, 0], [0.38, 0.12], [0.23, 0.22], [0.2, 0.78], [0.32, 0.84], [0.32, 1.08], [0.2, 1.08], [0.2, 0.96], [0, 0.96]],
  at: [[0, 0], [0.38, 0], [0.38, 0.12], [0.2, 0.22], [0.16, 0.55], [0, 0.58]],
  fil: [[0, 0], [0.36, 0], [0.36, 0.1], [0.15, 0.24], [0.11, 0.8], [0.23, 0.86], [0.1, 0.9], [0.2, 1.1], [0.1, 1.3], [0.04, 1.34], [0.07, 1.42], [0, 1.46]],
  vezir: [[0, 0], [0.4, 0], [0.4, 0.1], [0.17, 0.25], [0.12, 0.95], [0.26, 1.02], [0.13, 1.08], [0.24, 1.36], [0.08, 1.38], [0.09, 1.5], [0, 1.54]],
  sah: [[0, 0], [0.4, 0], [0.4, 0.1], [0.18, 0.25], [0.14, 1.0], [0.28, 1.08], [0.14, 1.14], [0.22, 1.38], [0.05, 1.4], [0.05, 1.66], [0, 1.68]],
};
function tas(ust, tur, m, boy) {
  const g = new THREE.Group(); ust.add(g);
  ekle(g, new THREE.LatheGeometry(PROFIL[tur].map(([r, y]) => new THREE.Vector2(r * boy, y * boy)), 18), m);
  if (tur === 'at') {
    const bas = kutu(g, boy * 0.26, boy * 0.62, boy * 0.34, m); bas.position.set(0, boy * 0.78, boy * 0.02); bas.rotation.x = 0.25;
    const burun = kutu(g, boy * 0.24, boy * 0.24, boy * 0.42, m); burun.position.set(0, boy * 0.97, boy * 0.24); burun.rotation.x = 0.35;
  }
  if (tur === 'sah') kutu(g, boy * 0.26, boy * 0.08, boy * 0.08, m).position.y = boy * 1.55;
  return g;
}

function mumKur(ust, isik = 3.2) {
  const g = new THREE.Group(); ust.add(g);
  sil(g, 0.11, 0.035, M_.pirinc(), { y: 0.017 });
  sil(g, 0.035, 0.36, M_.fildisi(), { y: 0.21 });
  const alevM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb040).multiplyScalar(2.6) }); alevM.userData.sabit = true;
  const alev = ekle(g, new THREE.SphereGeometry(0.035, 10, 8), alevM, { y: 0.45, golge: false }); alev.scale.y = 2;
  const L = new THREE.PointLight(0xffa64d, isik, 7, 1.6); L.position.y = 0.5; g.add(L);
  g.koy = (p, t) => {
    g.visible = !!p; L.intensity = p ? isik * (1 + 0.08 * Math.sin(t * 17) + 0.05 * Math.sin(t * 29)) : 0;
    if (p) g.position.set(...p);
  };
  g.koy(null, 0);
  return g;
}

/** İki uçlu kapsül (oyuncu ve Türk kolu). */
function kapsul(ust, r1, r2, m) {
  const g = new THREE.Group(); ust.add(g);
  const s = ekle(g, new THREE.CylinderGeometry(r2, r1, 1, 14), m), a = ekle(g, new THREE.SphereGeometry(r1, 14, 10), m), b = ekle(g, new THREE.SphereGeometry(r2, 14, 10), m);
  g.koy = (A, B, o = 1) => { aralik(s, A, B); a.position.copy(A); b.position.copy(B); a.scale.setScalar(o); b.scale.setScalar(o); s.scale.x = s.scale.z = o; return g; };
  return g;
}

function oyuncuKur(ust) {
  const g = grup(ust, { dus: 0 });
  const gomlek = M_.kumas(0xd8d2c2), pantolon = M_.kumas(0x4a4f63), ten = mat('ten'), sac = mat('sac'), pabuc = mat('ten', { color: 0x3a2416 });
  const K = M.KALINLIK;
  const govde = [kapsul(g, K.govde * 0.92, K.govde * 0.95, pantolon), kapsul(g, K.govde * 0.95, K.govde, gomlek)];
  const boyun = kapsul(g, 0.1, 0.1, ten), bas = ekle(g, new THREE.SphereGeometry(K.bas * 0.92, 24, 18), ten);
  const sacM = ekle(g, new THREE.SphereGeometry(K.bas * 0.98, 24, 14, 0, 2 * PI, 0, PI * 0.5), sac);
  const goz = [0, 1].map(() => ekle(g, new THREE.SphereGeometry(0.028, 8, 6), sac));
  const uz = [0, 1].map(() => ({ u: kapsul(g, K.uyluk, K.uyluk * 0.82, pantolon), b: kapsul(g, K.baldir, K.baldir * 0.72, pantolon), p: kapsul(g, 0.085, 0.075, pabuc), k1: kapsul(g, K.kol, K.kol * 0.85, gomlek), k2: kapsul(g, K.kol * 0.8, K.kol * 0.6, gomlek), el: ekle(g, new THREE.SphereGeometry(0.075, 12, 10), ten) }));
  g.poz = (J) => {
    const o = J.boy || 1;
    govde[0].koy(v3(J.kalca), v3(J.bel), o); govde[1].koy(v3(J.bel), v3(J.omuz), o);
    const B = v3(J.bas), yon = V(1, 0, 0);
    if (J.boy) yon.set(0, 1, 0);
    boyun.koy(v3(J.omuz).lerp(B, 0.35), v3(J.omuz).lerp(B, 0.75), o);
    bas.position.copy(B); bas.scale.setScalar(o);
    sacM.position.copy(B); sacM.scale.setScalar(o); sacM.rotation.z = J.boy ? PI / 2 : 0.45;
    goz.forEach((e, i) => { e.position.copy(B).addScaledVector(yon, K.bas * 0.88 * o); e.position.z += (i ? -0.09 : 0.09) * o; });
    for (const i of [0, 1]) {
      const s = i ? -1 : 1, q = uz[i], kok = V(J.kalca[0], J.kalca[1], J.kalca[2] + 0.13 * s), om = [J.omuz[0], J.omuz[1], J.omuz[2] + 0.19 * s];
      const diz = v3(J.diz[i]), ay = v3(J.ayak[i]), el = J.el[i];
      q.u.koy(kok, diz, o); q.b.koy(diz, ay, o); q.p.koy(ay, ay.clone().add(V(J.boy ? 0.04 : 0.06, J.boy ? 0.02 : 0.14, 0)), o);
      const d = v3(M.dirsek(om, el, M.KOL_BOY[0] * o, M.KOL_BOY[1] * o, J.boy ? [0, 1, 0] : [0.1, -1, 0]));
      q.k1.koy(v3(om), d, o); q.k2.koy(d, v3(el), o); q.el.position.copy(v3(el)); q.el.scale.setScalar(o);
    }
  };
  return g;
}

function turkKur(ust) {
  const g = grup(ust, { dus: 0 });
  const kaftan = M_.kumas(0x8e2a22), ic = M_.kumas(0xd7bd83), kurk = M_.kumas(0xe9e1d0), salvar = M_.kumas(0x27426a), ten = mat('ten', { color: 0xc99a70, roughness: 0.55 }), sakal = mat('sac'), turban = M_.kumas(0xf0e9da);
  const Z = -1.58;
  // tabure ve bacaklar
  const alt = new THREE.Group(); g.add(alt); g.userData.alt = alt; // arka kapılar açıkken gizlenir: içeride adam sanılmasın
  kutu(alt, 1.7, 0.16, 0.75, M_.ceviz(), { y: 1.6, z: Z - 0.12 });
  for (const x of [-0.75, 0.75]) for (const z of [Z - 0.42, Z + 0.12]) sil(alt, 0.07, 1.6, M_.ceviz(), { x, y: 0.8, z });
  for (const s of [-1, 1]) {
    kapsul(alt, 0.27, 0.22, salvar).koy(V(0.35 * s, 1.95, Z - 0.1), V(0.98 * s, 1.85, Z + 0.2));
    kapsul(alt, 0.2, 0.12, salvar).koy(V(0.98 * s, 1.85, Z + 0.2), V(1.0 * s, 0.4, -1.28));
    kapsul(alt, 0.13, 0.08, M_.kumas(0x7a5a20)).koy(V(1.0 * s, 0.2, -1.3), V(1.1 * s, 0.14, -1.12));
  }
  // gövde: ön yarım kabuk + açılır arka giysi + içte çarklar
  const prof = [[0.58, 1.72], [0.5, 2.2], [0.46, 2.9], [0.58, 3.6], [0.66, 4.05], [0.5, 4.28], [0.2, 4.4]].map(([r, y]) => new THREE.Vector2(r, y));
  const yarim = (bas, m) => { const o = ekle(g, new THREE.LatheGeometry(prof, 28, bas, PI), m, { z: Z }); o.scale.z = 0.62; m.side = THREE.DoubleSide; return o; };
  yarim(-PI / 2, kaftan);
  const arka = new THREE.Group(); g.add(arka); arka.position.set(0, 4.3, Z);
  { const m = M_.kumas(0x8e2a22); m.side = THREE.DoubleSide; const o = ekle(arka, new THREE.LatheGeometry(prof, 28, PI / 2, PI), m); o.position.y = -4.3; o.scale.z = 0.62; }
  const govdeCark = [[-0.18, 2.55, 0.3, 14], [0.19, 2.95, 0.24, 12], [-0.12, 3.43, 0.33, 16], [0.24, 3.72, 0.18, 10], [0.2, 2.35, 0.17, 9]]
    .map(([x, y, r, n], i) => { const c = disli(g, r, n, 0.05, M_.pirinc()); c.position.set(x, y, Z - 0.1 + (i % 2) * 0.09); return c; });
  kutu(g, 0.16, 2.2, 0.03, ic, { y: 3.1, z: Z + 0.355 });
  const yaka = ekle(g, new THREE.TorusGeometry(0.34, 0.1, 12, 30), kurk, { y: 4.28, z: Z }); yaka.rotation.x = PI / 2; yaka.scale.y = 0.72;
  const kusak = ekle(g, new THREE.TorusGeometry(0.49, 0.09, 10, 36), M_.kumas(0xc9972f), { y: 2.55, z: Z }); kusak.rotation.x = PI / 2; kusak.scale.y = 0.64;
  // baş
  const bas = new THREE.Group(); g.add(bas); bas.position.set(0, 4.42, Z);
  sil(bas, 0.13, 0.22, ten, { y: 0.06 });
  const kafa = ekle(bas, new THREE.SphereGeometry(0.33, 30, 22), ten, { y: 0.4 }); kafa.scale.set(0.92, 1.08, 0.95);
  for (const s of [-1, 1]) {
    ekle(bas, new THREE.SphereGeometry(0.038, 10, 8), M_.fildisi(), { x: 0.11 * s, y: 0.46, z: 0.285 });
    ekle(bas, new THREE.SphereGeometry(0.02, 8, 6), sakal, { x: 0.11 * s, y: 0.46, z: 0.318 });
    cubuk(bas, V(0.04 * s, 0.54, 0.31), V(0.2 * s, 0.55, 0.28), 0.018, sakal);
    kapsul(bas, 0.04, 0.012, sakal).koy(V(0.02 * s, 0.31, 0.33), V(0.27 * s, 0.22, 0.27));
  }
  kapsul(bas, 0.04, 0.03, ten).koy(V(0, 0.45, 0.31), V(0, 0.36, 0.36));
  const cene = ekle(bas, new THREE.SphereGeometry(0.17, 16, 12), sakal, { y: 0.15, z: 0.17 }); cene.scale.set(1.05, 0.8, 0.7);
  for (const [r, kal, y, egik] of [[0.3, 0.13, 0.66, 0.12], [0.27, 0.12, 0.75, -0.14]]) { const t = ekle(bas, new THREE.TorusGeometry(r, kal, 14, 36), turban, { y }); t.rotation.set(PI / 2 + egik * 0.5, egik, 0); }
  ekle(bas, new THREE.SphereGeometry(0.24, 20, 14), M_.kumas(0x8e2a22), { y: 0.84 });
  ekle(bas, new THREE.SphereGeometry(0.06, 12, 10), M_.pirinc(), { y: 0.72, z: 0.42 });
  // kollar
  const kolKur = () => {
    const u = kapsul(g, 0.2, 0.15, kaftan), a = kapsul(g, 0.15, 0.1, kaftan), omuz = ekle(g, new THREE.SphereGeometry(0.22, 18, 14), kaftan);
    const el = new THREE.Group(); g.add(el);
    ekle(el, new THREE.SphereGeometry(0.11, 16, 12), ten).scale.set(1, 0.68, 1.15);
    const bilek = kapsul(el, 0.07, 0.06, kurk);
    const parmak = [0, 1, 2].map((i) => kapsul(el, 0.036, 0.026, ten));
    return (S, H, kavra) => {
      const e = v3(M.dirsek(S, H, KOL.ust, KOL.alt, [S[0] > 0 ? 1 : -1, -0.15, -0.25]));
      const h = v3(H), s = v3(S), bk = h.clone().lerp(e, 0.16);
      omuz.position.copy(s); u.koy(s, e); a.koy(e, bk);
      el.position.copy(h);
      bilek.koy(bk.clone().sub(h), bk.clone().sub(h).multiplyScalar(0.55));
      const ac = 0.12 - 0.072 * kavra;
      parmak.forEach((p, i) => { const q = (i / 3) * 2 * PI + 0.5; p.koy(V(0.065 * Math.cos(q), -0.03, 0.065 * Math.sin(q)), V(ac * Math.cos(q), -0.16, ac * Math.sin(q))); });
    };
  };
  const solKol = kolKur(), sagKol = kolKur();
  sagKol([-OMUZ[0], OMUZ[1], OMUZ[2]], [-1.2, 2.9, -0.74], 0.5);
  g.poz = ({ el = M.MINDER, kavra = 0, egil = 0, salla = 0, giysi = 0, don = 0 } = {}) => {
    solKol(OMUZ, el, kavra);
    bas.rotation.set(egil, salla, 0);
    arka.scale.set(1 + 0.12 * giysi, 1 - 0.86 * giysi, 1 + 0.12 * giysi);
    govdeCark.forEach((c, i) => { c.rotation.z = don * (i % 2 ? -1.4 : 1); });
  };
  return g;
}

export function turkSet(scene) {
  const kok = new THREE.Group(); scene.add(kok);
  const dolap = new THREE.Group(); kok.add(dolap);
  const G = {};
  for (const ad of ['govde', 'on', 'cek', 'sol', 'sag', 'ic', 'kapak', 'ray', 'tahta', 'taslar', 'disk', 'kucuk', 'panto']) G[ad] = grup(dolap, { dus: 0 });
  const xi = D.x - D.duvar, zi = D.z - D.duvar, H = D.ust - D.alt;

  // ---- saydamlaşabilen yüzeyler
  const saydam = { on: [], ust: [], yan: [], cekS: [], kapS: [], bol: [], arka: [], mak: [] };
  const levha = (ust, w, h, d, p, m, kume = null) => {
    const o = kutu(ust, w, h, d, m, p);
    if (kume) {
      const c = new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry), new THREE.LineBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0 }));
      o.add(c); saydam[kume].push({ o, c });
    }
    return o;
  };

  // ---- gövde
  levha(G.govde, 2 * D.x, 0.07, 2 * D.z, { y: D.alt + 0.035 }, M_.ceviz());
  for (const s of [-1, 1]) levha(G.govde, D.duvar, H, 2 * D.z, { x: s * (D.x - D.duvar / 2), y: D.alt + H / 2 }, M_.ceviz(), s > 0 ? 'yan' : null);
  levha(G.govde, 2 * xi, ZY - D.alt, D.duvar, { y: (ZY + D.alt) / 2, z: -D.z + D.duvar / 2 }, M_.ceviz());
  levha(G.govde, 2 * xi, 0.06, D.z - AZ, { y: ZY - 0.03, z: (D.z + AZ) / 2 }, M_.ceviz({ color: 0x4d2f1e }), 'on');
  const ustTahta = levha(G.govde, 2 * D.x + 0.12, 0.07, 2 * D.z + 0.1, { y: D.ust - 0.035 }, M_.ceviz({ color: 0x8a5530 }), 'ust');
  for (const y of [D.ust + 0.002, ZY]) levha(G.on, 2 * D.x, 0.06, 0.05, { y: y - 0.04, z: D.z + 0.01 }, M_.ceviz({ color: 0x9a6236 }), 'on');
  for (const x of [-D.x, BX, D.x]) levha(G.on, 0.07, D.ust - ZY, 0.05, { x: x - Math.sign(x) * 0.035 * (Math.abs(x) > 1 ? 1 : 0), y: (D.ust + ZY) / 2 - 0.03, z: D.z + 0.005 }, M_.ceviz({ color: 0x9a6236 }), 'on');
  for (const x of [-D.x + 0.2, D.x - 0.2]) for (const z of [-D.z + 0.2, D.z - 0.2]) {
    const t = sil(G.govde, 0.125, 0.11, M_.demir(), { x, y: 0.125, z, eksen: 'z' });
    cubuk(G.govde, V(x, 0.12, z), V(x, D.alt, z), 0.045, M_.demir());
  }
  // anahtar (sağ yan)
  const anahtar = new THREE.Group(); G.govde.add(anahtar); anahtar.position.set(D.x + 0.12, 1.65, 0.25);
  { const m = M_.pirinc(); sil(anahtar, 0.035, 0.34, m, { eksen: 'x' }); const h = ekle(anahtar, new THREE.TorusGeometry(0.14, 0.035, 10, 24), m, { x: 0.22 }); h.rotation.y = 0; }

  // ---- kapılar: menteşe grubu + kanat + kulp
  const kapi = (x0, x1, z, yon, ad) => {
    const gp = new THREE.Group(); (z > 0 ? G.on : G.govde).add(gp);
    const w = Math.abs(x1 - x0) - 0.016, s = Math.sign(x1 - x0), y = (D.ust + ZY) / 2 - 0.035, h = D.ust - ZY - 0.1;
    gp.position.set(x0 + 0.008 * s, y, z);
    const kume = z > 0 ? 'on' : null;
    levha(gp, w, h, 0.05, { x: (s * w) / 2 }, M_.ceviz({ color: 0x8c562f }), kume);
    for (const k of [-1, 1]) {
      levha(gp, w - 0.2, 0.035, 0.02, { x: (s * w) / 2, y: k * (h / 2 - 0.12), z: Math.sign(z) * 0.033 }, M_.pirinc(), kume);
      levha(gp, 0.035, h - 0.2, 0.02, { x: (s * w) / 2 + k * (w / 2 - 0.1), z: Math.sign(z) * 0.033 }, M_.pirinc(), kume);
    }
    ekle(gp, new THREE.SphereGeometry(0.045, 12, 10), M_.pirinc(), { x: s * (w - 0.2), z: Math.sign(z) * 0.07 });
    return { gp, aci: yon * 1.95 };
  };
  const ortaSag = (BX + D.x) / 2;
  const kapilar = {
    on1: [kapi(-D.x, BX, D.z + 0.045, -1)],
    on2: [kapi(BX, ortaSag, D.z + 0.045, -1), kapi(D.x, ortaSag, D.z + 0.045, 1)],
    ar1: [kapi(-D.x, BX, -D.z - 0.0, 1)],
    ar2: [kapi(D.x, BX, -D.z - 0.0, -1)],
  };

  // ---- çekmece (dolaptan kısa) + taşlar
  const cek = new THREE.Group(); G.cek.add(cek);
  {
    const w = 2 * xi - 0.04, d = CK.z1 - CK.z0, cz = (CK.z0 + CK.z1) / 2, h = CK.y1 - CK.y0;
    levha(cek, w, 0.04, d, { y: CK.y0 + 0.04, z: cz }, M_.ceviz({ color: 0x5d3a24 }), 'cekS');
    for (const s of [-1, 1]) levha(cek, 0.04, h * 0.75, d, { x: s * (w / 2 - 0.02), y: CK.y0 + h * 0.4, z: cz }, M_.acik(), 'cekS');
    levha(cek, w, h * 0.75, 0.04, { y: CK.y0 + h * 0.4, z: CK.z0 + 0.02 }, M_.acik(), 'arka');
    levha(cek, 2 * D.x - 0.06, ZY - D.alt - 0.1, 0.06, { y: (ZY + D.alt) / 2 - 0.02, z: D.z + 0.02 }, M_.ceviz({ color: 0x8c562f }), 'on');
    for (const x of [-1.0, 1.0]) ekle(cek, new THREE.SphereGeometry(0.055, 12, 10), M_.pirinc(), { x, y: 0.58, z: D.z + 0.09 });
    const r = rng(7), fm = M_.fildisi(), km = M_.kizil(), turler = ['piyon', 'piyon', 'kale', 'at', 'fil', 'vezir', 'sah'];
    for (let i = 0; i < 26; i++) {
      const t = tas(cek, turler[i % 7], i % 2 ? fm : km, 0.14);
      t.position.set(-1.45 + (i % 13) * 0.17 + r() * 0.04, CK.y0 + 0.11, 0.55 + Math.floor(i / 13) * 0.22);
      t.rotation.set(0, r() * 6, PI / 2 * (r() > 0.4 ? 1 : 0));
    }
  }

  // ---- makine aksamı: sol bölme dolu, sağ bölme seyrek (ince pirinç)
  const carklar = [];
  const cark = (ust, x, y, z, r, n, hiz) => { const c = disli(ust, r, n, 0.045, M_.pirinc()); c.position.set(x, y, z); carklar.push([c, hiz]); return c; };
  const solM = new THREE.Group(); G.sol.add(solM);
  {
    const r = rng(21);
    for (const [kat, z] of [0.72, 0.42, 0.12].entries()) for (let i = 0; i < 6; i++) {
      const x = -1.5 + (i % 2) * 0.56 + (r() - 0.5) * 0.18, y = 1.2 + Math.floor(i / 2) * 0.52 + (r() - 0.5) * 0.14, rr = 0.16 + r() * 0.13;
      cark(solM, Math.min(BX - rr - 0.03, Math.max(-xi + rr, x)), Math.min(D.ust - 0.1 - rr, y), z + r() * 0.06, rr, 9 + Math.floor(r() * 9), (r() > 0.5 ? 1 : -1) * (0.5 + r()));
    }
    const pm = M_.pirinc(), dm = M_.demir();
    for (const [y, z, rr] of [[1.18, 0.56, 0.13], [2.35, 0.27, 0.09]]) {
      sil(solM, rr, 0.9, pm, { x: -1.14, y, z, eksen: 'x' });
      for (let i = 0; i < 26; i++) kutu(solM, 0.02, 0.025, 0.025, dm).position.set(-1.55 + i * 0.032, y + rr * Math.sin(i * 2.3), z + rr * Math.cos(i * 2.3));
    }
    for (let i = 0; i < 9; i++) cubuk(solM, V(-1.62 + r() * 0.9, 1.0 + r() * 1.5, r() * 0.8), V(-1.62 + r() * 0.9, 1.1 + r() * 1.45, r() * 0.8), 0.016, i % 2 ? pm : dm);
  }
  const sagM = new THREE.Group(); G.sag.add(sagM);
  {
    const pm = M_.pirinc();
    for (const [x, s] of [[0.0, 1], [1.2, -1]]) {                                      // iki yatay çeyrek daire (K1)
      const y = 1.22, z = 0.5;
      const q = ekle(sagM, new THREE.TorusGeometry(0.5, 0.028, 10, 30, PI / 2), pm, { x, y, z });
      q.rotation.set(-PI / 2, 0, s < 0 ? PI / 2 : 0);
      cubuk(sagM, V(x, y, z), V(x + 0.5 * s, y, z), 0.022, pm); cubuk(sagM, V(x, y, z), V(x, y, z - 0.5), 0.022, pm);
      cubuk(sagM, V(x, ZY, z), V(x, y, z), 0.025, pm);
    }
    cark(sagM, -0.28, 2.2, 0.1, 0.2, 12, 0.8); cark(sagM, 0.1, 2.35, 0.12, 0.14, 9, -1.2); cark(sagM, 1.42, 2.15, 0.1, 0.17, 11, 0.6);
    for (const x of [0.45, 1.0]) {                                                      // yay tamburları
      const b = ekle(sagM, new THREE.CylinderGeometry(0.17, 0.17, 0.16, 28), pm, { x, y: 2.05, z: 0.12 }); b.rotation.x = PI / 2;
      ekle(sagM, new THREE.TorusGeometry(0.09, 0.018, 8, 28), M_.demir(), { x, y: 2.05, z: 0.21 });
    }
  }
  const yastik = new THREE.Group(); G.sag.add(yastik);
  kutu(yastik, 0.5, 0.14, 0.32, M_.kumas(0x8e2a22), { x: 0.2, y: ZY + 0.07, z: 0.6 });
kutu(G.sag, 0.34, 0.04, 0.22, M_.acik(), { x: 0.78, y: ZY + 0.02, z: 0.82 });   // yazılı tablet (K1)
  for (const z of [0.77, 0.82, 0.87]) kutu(G.sag, 0.26, 0.006, 0.018, M_.pirinc(), { x: 0.78, y: ZY + 0.044, z });
  const kutucuk = new THREE.Group(); G.sag.add(kutucuk);
  kutu(kutucuk, 0.34, 0.2, 0.24, M_.acik(), { x: 1.15, y: ZY + 0.1, z: 0.66 });
  for (const g of [solM, sagM]) g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); saydam.mak.push({ o, c: null }); } });
  const arkaTaban = kutu(G.govde, 2 * xi, 0.05, AZ + zi, M_.ceviz({ color: 0x3f281a }), { y: ZY - 0.03, z: (AZ - zi) / 2 });
  // ara bölme (ön yarı)
  const bolme = new THREE.Group(); G.ic.add(bolme); bolme.position.set(BX, 0, D.z - 0.05);
  levha(bolme, 0.04, D.ust - ZY - 0.1, D.z - 0.05 - AZ, { y: (D.ust + ZY) / 2 - 0.04, z: -(D.z - 0.05 - AZ) / 2 }, M_.cuha(), 'bol');

  // ---- ince gizli kapaklar (köşe menteşeli iki kanat) ve sağdaki arka perde
  const yapKapak = () => { const gp = new THREE.Group(); G.kapak.add(gp); gp.position.set(BX, 0, AZ); levha(gp, 1, D.ust - ZY - 0.1, 0.02, { x: 0.5, y: (D.ust + ZY) / 2 - 0.04 }, M_.cuha(), 'kapS'); return gp; };
  const kA = yapKapak(), kB = yapKapak();
  const kapakKoy = (k) => {
    const solBoy = BX + xi, derin = AZ + zi;
    kA.rotation.y = PI - (PI / 2) * k;                 // sola (bölmeyi kapatır) -> arkaya (ara duvar olur)
    kA.scale.x = solBoy + (derin - solBoy) * k;
    kB.rotation.y = (PI / 2) * (1 - k);                // arkada ara duvar -> sağa (büyük bölmeyi kapatır)
    kB.scale.x = derin + (solBoy - derin) * k;
  };

  // ---- ray ve oturak
  const dm = M_.demir();
  for (const z of [-0.74, -0.38]) kutu(G.ray, 2.9, 0.035, 0.05, dm, { x: -0.18, y: D.alt + 0.09, z });
  const oturak = new THREE.Group(); G.ray.add(oturak);
  kutu(oturak, 0.55, 0.08, 0.56, M_.acik(), { y: D.alt + 0.15 });
  for (const z of [-0.18, 0.18]) kutu(oturak, 0.5, 0.05, 0.07, dm, { y: D.alt + 0.1, z });

  // ---- üst tahta ve taşlar
  const ustM = new THREE.MeshStandardMaterial({ map: tahtaDoku(false), roughness: 0.4 });
  const tahtaBoy = 8 * UST.kare;
  const ustYuz = ekle(G.tahta, new THREE.PlaneGeometry(tahtaBoy, tahtaBoy), ustM, { x: UST.x, y: D.ust + 0.004, z: UST.z, golge: false });
  ustYuz.rotation.x = -PI / 2;
  saydam.ust.push({ o: ustYuz, c: null });
  for (const s of [-1, 1]) { kutu(G.tahta, tahtaBoy + 0.1, 0.045, 0.05, M_.acik(), { x: UST.x, y: D.ust + 0.02, z: UST.z + s * (tahtaBoy / 2 + 0.025) }); kutu(G.tahta, 0.05, 0.045, tahtaBoy, M_.acik(), { x: UST.x + s * (tahtaBoy / 2 + 0.025), y: D.ust + 0.02, z: UST.z }); }
  const minder = ekle(G.tahta, new THREE.SphereGeometry(0.2, 20, 12), M_.kumas(0x8e2a22), { x: M.MINDER[0], y: D.ust + 0.05, z: M.MINDER[2] }); minder.scale.y = 0.35;
  const fm = M_.fildisi(), km = M_.kizil();
  const ilk = M.baslangic();
  const taslar = ilk.map((p) => tas(G.taslar, p.tur, p.kim === 'turk' ? km : fm, 0.17));
  const miktas = ilk.map((p) => (p.kim === 'rakip' ? ekle(G.taslar, new THREE.CylinderGeometry(0.035, 0.035, 0.05, 10), M_.demir(), { golge: false }) : null));
  const kucukTas = ilk.map((p) => tas(G.kucuk, p.tur, p.kim === 'turk' ? km : fm, 0.085));
  // at turu pulları
  const tur = M.atTuru();
  const pul = tur.map(([f, r], i) => { const m = new THREE.MeshStandardMaterial({ color: i ? 0xc4261a : 0xffffff, roughness: 0.4, emissive: i ? 0x3a0600 : 0x444444 }); const p = M.kare(UST, f, r); const o = ekle(G.tahta, new THREE.CylinderGeometry(0.06, 0.06, 0.022, 20), m, { x: p[0], y: D.ust + 0.02, z: p[2] }); return o; });
  const izler = tur.slice(1).map((q, i) => { const a = M.kare(UST, ...tur[i]), b = M.kare(UST, ...q); return cubuk(G.tahta, V(a[0], D.ust + 0.035, a[2]), V(b[0], D.ust + 0.035, b[2]), 0.007, new THREE.MeshBasicMaterial({ color: 0x1a0d06 }), 6); });
  // tahtaya konan mıknatıs
  const miknatis = new THREE.Group(); G.tahta.add(miknatis);
  { const k = ekle(miknatis, new THREE.TorusGeometry(0.2, 0.075, 14, 30, PI), mat('demir', { color: 0xb02a1c, metalness: 0.5 }), { y: 0.09 }); k.rotation.x = -PI / 2;
    for (const s of [-1, 1]) sil(miknatis, 0.075, 0.2, M_.demir(), { x: 0.2 * s, y: 0.09, z: 0.1, eksen: 'z' }); }

  // ---- disk mekanizması (tahtanın altı)
  const altYuz = ekle(G.disk, new THREE.PlaneGeometry(tahtaBoy, tahtaBoy), new THREE.MeshStandardMaterial({ map: tahtaDoku(true), roughness: 0.7, emissive: 0x1c120a }), { x: UST.x, y: D.ust - 0.073, z: UST.z, golge: false });
  altYuz.rotation.x = PI / 2; altYuz.scale.y = -1;
  altYuz.material.side = THREE.DoubleSide;
  saydam.ust.push({ o: altYuz, c: null });
  const diskler = [];
  for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
    const p = M.kare(UST, f, r), gp = new THREE.Group(); G.disk.add(gp); gp.position.set(p[0], 0, p[2]);
    const m = mat('demir', { color: 0x9a9aa4, roughness: 0.3 });
    const d = sil(gp, 0.052, 0.022, m, {}, 16), tel = cubuk(gp, V(0, 0, 0), V(0, 1, 0), 0.006, M_.pirinc(), 6);
    diskler[f + 8 * r] = { gp, d, tel, m };
  }
  const halka = [0, 1].map(() => { const o = ekle(G.disk, new THREE.TorusGeometry(0.11, 0.014, 8, 36), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8c1f).multiplyScalar(1.6), depthTest: false, transparent: true }), { golge: false }); o.rotation.x = PI / 2; o.renderOrder = 10; return o; });
  // ---- küçük numaralı tahta, ayak, iç mum
  const kb = 8 * KUCUK.kare;
  const kyuz = ekle(G.kucuk, new THREE.PlaneGeometry(kb, kb), new THREE.MeshStandardMaterial({ map: tahtaDoku(true), roughness: 0.5 }), { x: KUCUK.x, y: KUCUK.y + 0.002, z: KUCUK.z, golge: false });
  kyuz.rotation.x = -PI / 2;
  kutu(G.kucuk, kb + 0.06, 0.05, kb + 0.06, M_.acik(), { x: KUCUK.x, y: KUCUK.y - 0.028, z: KUCUK.z });
  // ---- pantograf (yatay düzlemde, şematik)
  const pm = mat('demir', { color: 0xffc04a, metalness: 0.7, roughness: 0.35, emissive: 0x5a3200 }), cub = () => ekle(G.panto, new THREE.CylinderGeometry(0.03, 0.03, 1, 10), pm);
  const bar = [cub(), cub(), cub(), cub()];
  const eklem = [0, 1, 2, 3, 4, 5].map(() => ekle(G.panto, new THREE.SphereGeometry(0.032, 10, 8), M_.demir()));
  const kalem = ekle(G.panto, new THREE.CylinderGeometry(0.034, 0.012, 1, 10), pm);
  const sicak = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8c1f).multiplyScalar(1.5) });
  const ucNokta = ekle(G.panto, new THREE.SphereGeometry(0.03, 10, 8), sicak, { golge: false });
  const kesik = (n) => Array.from({ length: n }, () => ekle(G.panto, new THREE.CylinderGeometry(0.012, 0.012, 1, 6), sicak, { golge: false }));
  const baglanti = kesik(6), omuzBag = kesik(10);
  const noktali = (dizi, A, B) => dizi.forEach((o, i) => aralik(o, A.clone().lerp(B, i / dizi.length), A.clone().lerp(B, (i + 0.6) / dizi.length)));

  const turk = turkKur(kok);
  const adam = oyuncuKur(dolap);
  const mum1 = mumKur(kok), mum2 = mumKur(kok), icMum = mumKur(dolap, 1.6);
  const icIsik = new THREE.PointLight(0xffd9a8, 0, 6, 1.4); icIsik.position.set(0.2, 1.9, 0.5); dolap.add(icIsik);
  const solIsik = new THREE.PointLight(0xffd9a8, 0, 4, 1.4); solIsik.position.set(-1.1, 1.9, 0.6); dolap.add(solIsik);
  const arkaIsik = new THREE.PointLight(0xffd089, 0, 3.5, 1.4); arkaIsik.position.set(-1.15, 1.7, -1.2); dolap.add(arkaIsik);
  const pencereM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc060).multiplyScalar(1.6), transparent: true });
  const pencere = ekle(dolap, new THREE.CircleGeometry(0.11, 24), pencereM, { x: -1.15, y: 1.75, z: -AZ - 1.0, golge: false });

  const nokta = {};
  const guncelle = (s) => {
    const {
      kapi: ac = {}, cek: cekO = 0, kesit = 0, ust = 0, adam: konum = null, adamV = 1, duvar = 0, ray = 1, ic = 0,
      h = 0, mum = null, mumB = null, isik = 0, arkaL = 0, giysi = 0, anahtar: kur = 0, egil = 0, salla = 0, don = 0, turkV = 1, bacak = 1, dolapV = 1,
      tur: turN = 0, mik = 0, yan = 0, cekS = 0, kapS = 0, kay = 0, makS = 0, vur = {}, solgun = 0, panto = 0, bag = 0, yanlis = null, el: elEk = null, donus = 0, disk = 0, kapakK = null,
    } = s;
    const t = s.t || 0;
    dolap.visible = dolapV > 0.01; dolap.position.y = -(1 - dolapV) * 0.8; dolap.rotation.y = donus; turk.rotation.y = donus;
    for (const [ad, g] of Object.entries(G)) g.userData.ayarla({ vurgu: vur[ad] || 0, solgun: vur[ad] ? 0 : solgun });
    turk.userData.ayarla({ vurgu: vur.turk || 0, solgun: vur.turk ? 0 : solgun });
    adam.userData.ayarla({ vurgu: vur.adam || 0 });
    turk.userData.alt.visible = bacak > 0.5; turk.visible = turkV > 0.01; turk.position.y = -(1 - turkV) * 1.5;
    // kapılar ve çekmece
    for (const [ad, L] of Object.entries(kapilar)) for (const k of L) k.gp.rotation.y = k.aci * (ac[ad] || 0);
    cek.position.z = CK.cek * cekO;
    // saydamlık
    kok.position.x = kay;
    for (const [kume, deger] of [['on', kesit], ['ust', ust], ['yan', yan], ['cekS', cekS], ['kapS', kapS], ['bol', Math.max(duvar, kesit * 0.45)], ['arka', kesit * 0.9], ['mak', makS]]) for (const { o, c } of saydam[kume]) {
      const a = 1 - deger * 0.95, m = o.material;
      const tr = a < 0.999; if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; } m.opacity = a; m.depthWrite = a > 0.5; o.castShadow = a > 0.5; if (c) c.material.opacity = deger * 0.55;
    }
    cek.children.forEach((o) => { if (o.isGroup) o.visible = kesit < 0.5 && cekS < 0.5; });
    // duvarlar tek hacme katlanır
    solM.scale.z = 1 - 0.86 * duvar; solM.position.z = (D.z - 0.08) * 0.86 * duvar;
    sagM.scale.z = 1 - 0.86 * duvar; sagM.position.z = (D.z - 0.08) * 0.86 * duvar;
    for (const g of [yastik, kutucuk]) g.visible = duvar < 0.5;
    solM.visible = sagM.visible = duvar < 0.92; bolme.visible = duvar < 0.92;
    bolme.rotation.y = -(PI / 2) * duvar * 0.985;
    const kk = kapakK ?? clamp01(konum ?? 0);
    kapakKoy(kk);
    G.kapak.visible = ic > 0.5 && duvar < 0.6;
        // makine aksamı döner
    for (const [c, hiz] of carklar) c.rotation.z = don * hiz;
    anahtar.rotation.x = kur * 7; anahtar.visible = kur > 0 && yan < 0.5;
    // iç düzen
    const J = konum === null ? null : M.durus(konum);
    adam.visible = !!J && adamV > 0.01; if (J) adam.poz(J);
    G.ray.visible = ic > 0.5 && ray > 0.5;
    arkaTaban.visible = kesit < 0.3 && yan < 0.5;
    oturak.position.x = J ? J.kalca[0] - 0.02 : -1.35;
    G.disk.visible = disk > 0.5; G.kucuk.visible = ic > 0.5 && duvar > 0.5; G.panto.visible = panto > 0.5;
    icMum.koy(ic > 0.5 && isik > 0 ? [1.45, 0.98, -0.78] : null, t);
    icIsik.intensity = 1.5 * kesit + 1.2 * (ac.on2 || 0); solIsik.intensity = 0.8 * kesit + 0.8 * (ac.on1 || 0);
    arkaIsik.intensity = 2.2 * arkaL; pencere.visible = arkaL > 0.05; pencereM.opacity = arkaL;
    mum1.koy(mum, t); mum2.koy(mumB, t);
    // oyun
    const o = M.oyun(h);
    let el = o.el.slice(), kavra = o.kavra, sal = salla;
    if (yanlis !== null) {                                    // fil kale gibi gider (kural dışı), Türk geri koyar
      const fi = o.tas.findIndex((q) => q.kim === 'rakip' && q.tur === 'fil' && q.f === 5);
      const A = M.kare(UST, 5, 7), B = M.kare(UST, 5, 3), p = yanlis, y = (x) => x * x * (3 - 2 * x), ar = (a, b) => y(clamp01((p - a) / (b - a)));
      const git = ar(0.03, 0.2) - ar(0.62, 0.84);
      const q = o.tas[fi]; q.x = A[0] + (B[0] - A[0]) * git; q.z = A[2] + (B[2] - A[2]) * git; q.y = D.ust + 0.045 + 0.4 * Math.sin(PI * clamp01(git)) * (p > 0.6 ? 1 : 0.6);
      const hedef = [q.x, q.y + 0.22, q.z], gel = ar(0.46, 0.6), cik = ar(0.88, 1);
      el = M.MINDER.map((v, i) => v + (hedef[i] - v) * gel * (1 - cik));
      kavra = ar(0.58, 0.62) * (1 - ar(0.84, 0.88));
      sal += 0.42 * Math.sin(clamp01((p - 0.24) / 0.22) * PI * 4) * (p > 0.24 && p < 0.46 ? 1 : 0);
    }
    if (elEk) el = elEk;
    o.tas.forEach((q, i) => {
      taslar[i].position.set(q.x, q.y, q.z);
      if (miktas[i]) { miktas[i].position.set(q.x, q.y + 0.02, q.z); miktas[i].visible = !!s.mikGoster; }
      const k = M.kare(KUCUK, q.kf, q.kr); kucukTas[i].position.set(k[0], k[1], k[2]);
    });
    turk.poz({ el, kavra, egil, salla: sal, giysi, don });
    G.taslar.visible = !turN;
    pul.forEach((p, i) => { p.visible = i < turN; }); izler.forEach((p, i) => { p.visible = i + 1 < turN; });
    miknatis.visible = mik > 0.01; miknatis.position.set(-1.28, D.ust + 0.9 * (1 - mik), 0.35);
    diskler.forEach((q, i) => {
      const d = o.disk.get(i) || { yukari: 0, salin: 0 };
      const y = d.yukari ? D.ust - 0.09 : D.ust - 0.2;
      q.d.position.set(0.055 * d.salin, y, 0); aralik(q.tel, V(-0.065, D.ust - 0.13, 0), V(0.055 * d.salin, y, 0));
      const parla = s.parla === i ? 1 : 0; q.m.emissive.setRGB(0.6 * parla, 0.22 * parla, 0);
    });
    halka.forEach((o2, i) => { o2.visible = s.parla !== undefined; if (o2.visible) { const p = M.kare(UST, s.parla % 8, s.parla >> 3), d = o.disk.get(s.parla) || { yukari: 0 }; o2.position.set(p[0], i ? D.ust + 0.055 : (d.yukari ? D.ust - 0.1 : D.ust - 0.21), p[2]); } });
    // pantograf: uç, elin plan konumunu izler
    const P = M.pantograf(el[0], el[2]), O = v3(P.O), A = v3(P.A), E = v3(P.E), T = v3(P.T), B = v3(P.B), Dn = v3(P.Dn);
    aralik(bar[0], O, A); aralik(bar[1], A, E); aralik(bar[2], B, T); aralik(bar[3], T, Dn);
    [O, A, E, B, Dn, T].forEach((q, i) => eklem[i].position.copy(q));
    const dip = KUCUK.y + 0.1 + 0.2 * (1 - o.uc);
    aralik(kalem, V(T.x, dip, T.z), T); ucNokta.position.set(T.x, dip, T.z);
    baglanti.forEach((q) => { q.visible = bag > 0.5; }); omuzBag.forEach((q) => { q.visible = bag > 0.5; });
    noktali(baglanti, E, v3(el)); noktali(omuzBag, O, v3(OMUZ));
    Object.assign(nokta, {
      el: v3(el), uc: V(T.x, dip, T.z), pantoE: E, pantoA: A, pivot: O,
      adamBas: J ? v3(J.bas) : V(), adamDiz: J ? v3(J.diz[0]) : V(),
      oturak: V(oturak.position.x, 0.4, -0.38),
    });
  };
  Object.assign(nokta, {
    dolap: V(0, 1.7, 1), cekmece: V(0.9, 0.6, 1.9), cekArka: V(0.5, 0.65, CK.z0), bosluk: V(0.5, 0.6, -0.55), solB: V(-1.15, 1.9, 0.75), sagB: V(0.6, 1.8, 0.2),
    ceyrek: V(0.3, 1.24, 0.35), tablet: V(0.78, 1.02, 0.82), yastik: V(0.2, 1.1, 0.75), kutucuk: V(1.15, 1.15, 0.78), tahta: V(0, 2.8, -0.2), turkBas: V(0, 5.0, -1.3), govde: V(0, 3.1, -1.9),
    anahtar: V(2.0, 1.65, 0.25), kapiSol: V(-1.93, 2.2, 1.5), miknatis: V(-1.28, 2.88, 0.4), mum: V(0.9, 1.5, -1.45), ray: V(0.9, 0.36, -0.38), kapak: V(-0.6, 1.9, AZ), disk: V(0.2, 2.6, -0.1), kucuk: V(KUCUK.x + 0.3, KUCUK.y, KUCUK.z + 0.35), icMum: V(1.45, 1.45, -0.78), pencere: V(-1.15, 1.75, -1.18),
  });
  return { kok, nokta, guncelle };
}
