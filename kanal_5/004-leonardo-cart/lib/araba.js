// Leonardo's self-propelled cart (CA f. 812r), our simplified reconstruction for the "workshop" look.
// ponytail: proportions and part layout are generic (no measured drawing); every shot carries the RECONSTRUCTION badge.
// Units: feet-ish like the other sets; the cart is about 1.9 long and sits on a workbench (top y = 2.2).
// Set also holds: our redrawn sheet (canvas texture), an empty sheet, two lions, a small stage door, a grid.
import { THREE } from './stage.js';
import { clamp01 } from './math.js';
import { V, mat, ekle, kutu, sil, cubuk, grup } from './yapi.js';

const PI = Math.PI;
const ceviz = (color = 0x8a5a34) => mat('ahsap', { color, roughness: 0.62 });
const koyuAhsap = () => mat('ahsap', { color: 0x5e3b22, roughness: 0.7 });
const demir = () => mat('demir');
export const MASA_Y = 2.2;

function masa(kok, w = 9, d = 4.4, y = MASA_Y) {
  kutu(kok, w, 0.18, d, ceviz(0x6e4527), { y: y - 0.09 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) sil(kok, 0.14, y, ceviz(0x4f3018), { x: x * (w / 2 - 0.3), y: y / 2, z: z * (d / 2 - 0.3) });
}

/** Toothed wheel lying flat (crown gear): disc + vertical teeth on the rim. */
function tacCark(ust, r, n, m) {
  const g = new THREE.Group(); ust.add(g);
  sil(g, r, 0.07, m, { y: 0 }, 40);
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; const d = kutu(g, 0.06, 0.09, 0.05, m, { x: r * 0.93 * Math.cos(a), y: 0.075, z: r * 0.93 * Math.sin(a) }); d.rotation.y = -a; }
  return g;
}
const LOB = 5;
/** Petal cams on top of a crown gear: LOB bumps around a smaller radius. */
function kamlar(ust, r, m) {
  const g = new THREE.Group(); ust.add(g);
  for (let i = 0; i < LOB; i++) {
    const a = (i / LOB) * 2 * PI, p = ekle(g, new THREE.SphereGeometry(0.11, 14, 10), m, { x: r * Math.cos(a), y: 0.1, z: r * Math.sin(a) });
    p.scale.set(1.5, 0.5, 0.8); p.rotation.y = -a;
  }
  return g;
}
/** Bent (leaf) spring: a curved strip from a to b, sagging by `bel`. */
function yaprak(ust, m) {
  const o = ekle(ust, new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(), V(), V()), 20, 0.035, 6), m);
  let son = '';
  o.userData.ciz = (a, b, bel) => {
    const iz = bel.toFixed(4); if (iz === son) return; son = iz;
    const c = a.clone().add(b).multiplyScalar(0.5); c.y += bel;
    o.geometry.dispose(); o.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, c, b), 20, 0.035, 6);
  };
  return o;
}
/** Small vertical wheel with pegs (escapement). */
function masaCark(ust, r, m) {
  const g = new THREE.Group(); ust.add(g);
  sil(g, r, 0.05, m, { eksen: 'z' }, 24);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI; sil(g, 0.025, 0.14, m, { x: r * 1.05 * Math.cos(a), y: r * 1.05 * Math.sin(a), z: 0.05, eksen: 'z' }, 8); }
  return g;
}
/** Coiled spring inside a drum (cutaway): a flat spiral tube. */
function sarmal(ust, r, m) {
  const pts = []; for (let i = 0; i <= 160; i++) { const a = i * 0.25, rr = 0.03 + (r - 0.03) * (i / 160); pts.push(V(rr * Math.cos(a), 0, rr * Math.sin(a))); }
  return ekle(ust, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.012, 4), m);
}

/** One cart. kip: 'araba' (leaf springs as motor, lever), 'saat' (drums + escapement), 'kam' (saat + petal cams). */
function araba(ust) {
  const kok = new THREE.Group(); ust.add(kok);
  const P = {};
  const G = (ad) => (P[ad] = grup(kok, { dus: 0 }));
  const govde = G('govde'), cark = G('cark'), drum = G('drum'), yay = G('yay'), esk = G('esk'), kam = G('kam'), kol = G('kol'), mil = G('mil');
  const H = 0.62;
  for (const z of [-0.62, 0.62]) kutu(govde, 1.9, 0.12, 0.12, ceviz(), { y: H, z });
  for (const x of [-0.85, 0, 0.85]) kutu(govde, 0.12, 0.12, 1.36, ceviz(0x7c4f2c), { x, y: H });
  kutu(govde, 1.75, 0.04, 1.2, koyuAhsap(), { y: H + 0.08 });
  P.tekerlek = [];
  for (const z of [-0.78, 0.78]) { const t = new THREE.Group(); t.position.set(-0.55, 0.32, z); govde.add(t); sil(t, 0.32, 0.08, ceviz(0x6a4225), { eksen: 'z' }, 28); sil(t, 0.07, 0.12, demir(), { eksen: 'z' }, 12); for (let i = 0; i < 6; i++) { const s = kutu(t, 0.04, 0.6, 0.04, ceviz(0x5a371e)); s.rotation.z = (i / 6) * PI; } P.tekerlek.push(t); }
  P.on = new THREE.Group(); P.on.position.set(0.85, 0.2, 0); govde.add(P.on);
  { const t = new THREE.Group(); P.on.add(t); sil(t, 0.2, 0.07, ceviz(0x6a4225), { eksen: 'z' }, 24); P.onTeker = t; kutu(P.on, 0.06, 0.42, 0.22, ceviz(), { y: 0.25 }); }
  P.carklar = [-0.42, 0.42].map((z) => { const g = tacCark(cark, 0.36, 28, mat('ahsap', { color: 0xa06a3c })); g.position.set(-0.15, H + 0.14, z); return g; });
  P.sarmal = [-0.42, 0.42].map((z) => {
    const d = ekle(drum, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 32, 1, true, 0.4 * PI, 1.2 * PI), mat('ahsap', { color: 0x7a4a28, side: THREE.DoubleSide }), { x: -0.15, y: H - 0.2, z });
    d.rotation.y = z < 0 ? PI : 0;                                       // open side faces outwards (cutaway)
    const s = new THREE.Group(); s.position.set(-0.15, H - 0.2, z); drum.add(s); sarmal(s, 0.26, mat('demir', { color: 0xb9bcc4 }));
    return s;
  });
  P.yaprak = [];
  for (const z of [-0.36, -0.48, 0.36, 0.48]) {
    sil(yay, 0.04, 0.6, ceviz(0x5a371e), { x: -0.85, y: H + 0.36, z }, 10);
    P.yaprak.push({ o: yaprak(yay, mat('demir', { color: 0x8c8f96, metalness: 0.9, roughness: 0.3 })), z });
  }
  P.masa = [-0.62, 0.62].map((z) => { const g = masaCark(esk, 0.13, demir()); g.position.set(0.3, H + 0.32, z * 0.85); return g; });
  P.kamlar = P.carklar.map((c) => { const k = kamlar(kam, 0.22, mat('ahsap', { color: 0xc58a4a })); k.position.copy(c.position); k.position.y += 0.05; return k; });
  // cam followers: small levers resting on the cam ring, rocking as a lobe passes
  P.izleyici = P.carklar.map((c, i) => {
    const pv = new THREE.Group(); pv.position.set(c.position.x + 0.5, H + 0.2, c.position.z); kam.add(pv);
    cubuk(pv, V(0, 0, 0), V(-0.32, 0.02, 0), 0.025, mat('demir', { color: 0x9a9da4 }));
    sil(pv, 0.04, 0.12, demir(), { y: -0.04 }, 10);
    return pv;
  });
  cubuk(kol, V(0.85, H + 0.1, 0), V(1.35, H + 0.75, 0), 0.03, ceviz(0x5a371e));
  P.carklar.forEach((c) => cubuk(mil, c.position.clone().setY(H + 0.2), c.position.clone().setY(H + 1.3), 0.035, demir()));
  const hepsi = []; kok.traverse((o) => o.isMesh && hepsi.push(o));
  let tel = false;
  const Y0 = { yay: 0.9, cark: 0.45, kam: 0.6, esk: 0.7, kol: 0.3, mil: 0.5, drum: -0.05 };

  /** s: { kip, yol, x, z, don, bel, tik, dumen, olcek, patlat, tel, kamV, milV, drum, vurgu: {part}, solgun: {part}, hepsiSolgun } */
  kok.userData.guncelle = (s) => {
    const kip = s.kip || 'saat', yol = s.yol || 0, pt = s.patlat || 0;
    kok.position.set(s.x ?? 0, MASA_Y, s.z ?? 0); kok.rotation.y = s.don || 0; kok.scale.setScalar(s.olcek || 1);
    P.tekerlek.forEach((t) => (t.rotation.z = -yol / 0.32)); P.onTeker.rotation.z = -yol / 0.2; P.on.rotation.y = s.dumen || 0;
    const ca = yol * 0.6;
    P.carklar.forEach((c, i) => (c.rotation.y = (i ? -1 : 1) * ca));
    P.kamlar.forEach((k, i) => (k.rotation.y = (i ? -1 : 1) * ca));
    P.sarmal.forEach((sp, i) => (sp.rotation.y = (i ? -1 : 1) * ca * 1.6));
    P.izleyici.forEach((pv) => { const f = Math.pow(Math.max(0, Math.cos(LOB * ca)), 6); pv.rotation.y = 0.28 * f; });
    const tik = s.tik ?? yol * 12;
    P.masa.forEach((m) => (m.rotation.z = -Math.floor(tik) * (PI / 3) - 0.2 * clamp01((tik % 1) * 4)));
    for (const { o, z } of P.yaprak) {
      const bel = kip === 'araba' ? 0.35 * (s.bel ?? 1) : 0.18 + 0.05 * Math.sin(tik * PI);
      o.userData.ciz(V(-0.85, H + 0.66, z), V(0.3, H + 0.42, z * 1.25), bel);
    }
    for (const [ad, dy] of Object.entries(Y0)) P[ad].userData.y0 = dy * pt;
    const hs = s.hepsiSolgun || 0;
    const g = (ad, v) => P[ad].userData.ayarla({ v, vurgu: s.vurgu?.[ad] || 0, solgun: Math.max(hs, s.solgun?.[ad] || 0) });
    g('govde', 1); g('cark', 1); g('yay', 1);
    g('drum', kip === 'araba' ? 0 : (s.drum ?? 1));
    g('esk', kip === 'araba' ? 0 : 1);
    g('kam', kip === 'kam' ? (s.kamV ?? 1) : 0);
    g('kol', kip === 'araba' ? 1 : 0);
    g('mil', s.milV || 0);
    if (!!s.tel !== tel) { tel = !!s.tel; for (const o of hepsi) o.material.wireframe = tel; }
  };
  return kok;
}

/* ---------- our redrawn sheet (schematic, NOT a copy of the original) ---------- */
const MUREKKEP = '#4a3120', SICAK = '#ff7a10';
function kagitCiz(g, W, Hh, s) {
  const v = s.vurgu || {};
  g.fillStyle = '#e8d6b0'; g.fillRect(0, 0, W, Hh);
  const r = (x) => ((Math.sin(x * 12.9898) * 43758.5453) % 1 + 1) % 1;
  for (let i = 0; i < 900; i++) { g.globalAlpha = 0.05 + 0.08 * r(i); g.fillStyle = r(i + 7) > 0.5 ? '#c9b083' : '#f3e6c8'; g.beginPath(); g.arc(r(i + 1) * W, r(i + 2) * Hh, 3 + 30 * r(i + 3), 0, 7); g.fill(); }
  g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round';
  if (s.bos) return;
  const kalem = (k, w = 4) => { const a = v[k] || 0; g.strokeStyle = a > 0.05 ? SICAK : MUREKKEP; g.globalAlpha = a > 0.05 ? 0.5 + 0.5 * a : 0.9; g.lineWidth = 1.7 * w * (1 + 0.8 * a); };
  const daire = (x, y, R) => { g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); };
  const disli = (x, y, R, n, sx = 1, sy = 1) => { g.beginPath(); g.ellipse(x, y, R * sx, R * sy, 0, 0, 7); g.stroke(); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI; g.beginPath(); g.moveTo(x + R * sx * Math.cos(a), y + R * sy * Math.sin(a)); g.lineTo(x + (R + 16) * sx * Math.cos(a), y + (R + 16) * sy * Math.sin(a)); g.stroke(); } };
  // view A (oblique), left
  {
    const ox = 230, oy = 640, k = 0.55, dx = 210, dy = -150;   // depth offset
    const A = v.A || 0;
    if (A > 0.05) { g.fillStyle = `rgba(255,140,31,${0.12 * A})`; g.fillRect(90, 250, 860, 760); }
    kalem('govde', 4); g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + 520, oy); g.lineTo(ox + 520 + dx, oy + dy); g.lineTo(ox + dx, oy + dy); g.closePath(); g.stroke();
    kalem('teker', 4); for (const [x, y, R] of [[ox + 90, oy + 60, 85], [ox + 90 + dx, oy + 60 + dy, 85], [ox + 520, oy + 40, 55]]) { g.beginPath(); g.ellipse(x, y, R * k, R, 0, 0, 7); g.stroke(); }
    kalem('cark', 3); disli(ox + 230, oy - 60, 90, 22, 1, 0.42); disli(ox + 230 + dx * 0.7, oy - 60 + dy * 0.7, 90, 22, 1, 0.42);
    kalem('yay', 4); for (const e of [0, 18, dx * 0.7, dx * 0.7 + 18]) { g.beginPath(); g.moveTo(ox + 20 + e, oy - 20 + e * dy / dx); g.quadraticCurveTo(ox + 220 + e, oy - 330 + e * dy / dx, ox + 430 + e, oy - 110 + e * dy / dx); g.stroke(); }
  }
  // view B (from above), right, larger
  {
    const cx = 1480, cy = 720, B = v.B || 0;
    if (B > 0.05) { g.fillStyle = `rgba(255,140,31,${0.12 * B})`; g.fillRect(1010, 230, 950, 1000); }
    kalem('govde', 5); g.strokeRect(cx - 380, cy - 300, 760, 600);
    kalem('teker', 5); for (const y of [-345, 345]) g.strokeRect(cx - 290, cy + y - 22, 220, 44); g.strokeRect(cx + 300, cy - 20, 140, 40);
    // faint circles under the big wheels (drawn very lightly)
    const f = v.soluk || 0;
    g.setLineDash([14, 12]); g.strokeStyle = f > 0.05 ? SICAK : MUREKKEP; g.globalAlpha = f > 0.05 ? 0.4 + 0.6 * f : 0.3; g.lineWidth = 4 * (1 + f);
    for (const y of [-150, 150]) daire(cx - 60 + 14, cy + y + 10, 120);
    g.setLineDash([]);
    kalem('cark', 4); for (const y of [-150, 150]) disli(cx - 60, cy + y, 135, 26);
    kalem('yay', 5); for (const y of [-115, -165, 115, 165]) { g.beginPath(); g.moveTo(cx - 360, cy + y); g.quadraticCurveTo(cx - 40, cy + y * 1.35, cx + 230, cy + y * 1.25); g.stroke(); }
  }
  // small separate petal sketch (C1b), bottom right corner
  {
    const x = 1850, y = 1250; kalem('kam', 3);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI; g.beginPath(); g.ellipse(x + 38 * Math.cos(a), y + 38 * Math.sin(a), 30, 15, a, 0, 7); g.stroke(); }
    daire(x, y, 14);
  }
}
function kagit(ust, bos = false) {
  const W = 2048, Hh = 1448, k = document.createElement('canvas'); k.width = W; k.height = Hh;
  const tex = new THREE.CanvasTexture(k); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: tex, color: 0x8c8274, roughness: 0.95 }); m.userData.sabit = true;
  const o = ekle(ust, new THREE.PlaneGeometry(2.8, 2.8 * Hh / W), m, { golge: false });
  o.rotation.x = -PI / 2; o.receiveShadow = true;
  let son = '';
  o.userData.guncelle = (s) => {
    o.visible = (s.v ?? 1) > 0.01;
    o.position.set(s.x ?? 0, MASA_Y + 0.006 + (s.y || 0), s.z ?? 0); o.rotation.z = s.don ?? 0.04;
    const iz = JSON.stringify(s.vurgu || {});
    if (iz !== son) { son = iz; kagitCiz(k.getContext('2d'), W, Hh, { ...s, bos }); tex.needsUpdate = true; }
  };
  return o;
}

/* ---------- lion: simple gilded figure, chest doors, lilies (our model) ---------- */
function aslan(ust) {
  const kok = new THREE.Group(); ust.add(kok);
  const altin = () => mat('ahsap', { color: 0xd6a24c, roughness: 0.5, metalness: 0.25 });
  const yele = mat('ahsap', { color: 0x7a4418, roughness: 0.8 });
  const govde = ekle(kok, new THREE.CapsuleGeometry(0.33, 0.95, 8, 20), altin(), { y: 1.0 }); govde.rotation.z = PI / 2; govde.scale.set(1, 1, 0.85);
  // head: shaggy mane ring + face + muzzle + ears
  const bas = new THREE.Group(); bas.position.set(0.98, 1.45, 0); kok.add(bas);
  ekle(bas, new THREE.SphereGeometry(0.38, 22, 16), yele, { x: -0.06 }).scale.set(0.7, 1, 1);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI; ekle(bas, new THREE.SphereGeometry(0.13, 10, 8), yele, { x: -0.04, y: 0.36 * Math.sin(a), z: 0.36 * Math.cos(a) }); }
  ekle(bas, new THREE.SphereGeometry(0.24, 20, 14), altin(), { x: 0.14 });
  ekle(bas, new THREE.SphereGeometry(0.12, 14, 10), altin(), { x: 0.34, y: -0.07 }).scale.set(1, 0.8, 1.1);
  for (const z of [-0.16, 0.16]) ekle(bas, new THREE.SphereGeometry(0.06, 10, 8), altin(), { x: 0.08, y: 0.22, z });
  for (const z of [-0.09, 0.09]) ekle(bas, new THREE.SphereGeometry(0.028, 8, 6), mat('koyu'), { x: 0.33, y: 0.06, z });
  const bacak = [];
  for (const [x, z, f] of [[0.48, -0.2, 0], [0.48, 0.2, PI], [-0.48, -0.2, PI], [-0.48, 0.2, 0]]) {
    const pv = new THREE.Group(); pv.position.set(x, 0.85, z); kok.add(pv);
    sil(pv, 0.11, 0.8, altin(), { y: -0.4 }, 12); ekle(pv, new THREE.SphereGeometry(0.13, 12, 8), altin(), { x: 0.04, y: -0.8 }).scale.set(1.3, 0.55, 1);
    bacak.push({ pv, f });
  }
  cubuk(kok, V(-0.75, 1.1, 0), V(-1.1, 0.75, 0), 0.04, altin());
  ekle(kok, new THREE.SphereGeometry(0.09, 10, 8), yele, { x: -1.12, y: 0.72 });
  // chest doors (hinged at the sides of the chest), lilies behind them
  const kapak = [-1, 1].map((sg) => { const pv = new THREE.Group(); pv.position.set(0.8, 1.0, 0.19 * sg); kok.add(pv); kutu(pv, 0.03, 0.4, 0.19, altin(), { z: -0.095 * sg }); return { pv, sg }; });
  const zambak = new THREE.Group(); zambak.position.set(0.74, 1.0, 0); kok.add(zambak);
  const beyaz = mat('ip', { color: 0xf4f0e6, roughness: 0.6 }), sap = mat('ip', { color: 0x557a3a });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 2 * PI, f = new THREE.Group(); f.position.set(0.05, 0.13 * Math.sin(a), 0.12 * Math.cos(a)); zambak.add(f);
    cubuk(f, V(-0.1, 0, 0), V(0.1, 0, 0), 0.01, sap);
    for (let j = 0; j < 3; j++) { const b = (j / 3) * 2 * PI, p = ekle(f, new THREE.SphereGeometry(0.05, 10, 8), beyaz, { x: 0.14, y: 0.04 * Math.sin(b), z: 0.04 * Math.cos(b) }); p.scale.set(1.8, 0.5, 0.7); }
  }
  /** s: { v, x, z, don, adim (steps walked), gogus 0..1 } */
  kok.userData.guncelle = (s) => {
    kok.visible = (s.v ?? 1) > 0.01;
    const ad = s.adim || 0;
    kok.position.set((s.x ?? 0) + ad * 0.42, MASA_Y + 0.02 * Math.abs(Math.sin(ad * PI)), s.z ?? 0); kok.rotation.y = s.don || 0;
    kok.scale.setScalar(s.olcek || 1);
    for (const { pv, f } of bacak) pv.rotation.z = 0.32 * Math.sin(ad * PI + f) * Math.min(1, ad * 4);
    const go = s.gogus || 0;
    for (const { pv, sg } of kapak) pv.rotation.y = sg * 1.6 * go;
    zambak.visible = go > 0.02; zambak.position.x = 0.66 + 0.3 * go; zambak.scale.setScalar(0.3 + 0.7 * go);
  };
  return kok;
}

/* ---------- small stage door (Rosheim's guess) ---------- */
function sahneKapisi(ust) {
  const kok = new THREE.Group(); ust.add(kok);
  const m = ceviz(0x5a371e);
  for (const z of [-0.4, 0.4]) kutu(kok, 0.1, 1.4, 0.1, m, { y: 0.7, z });
  kutu(kok, 0.1, 0.1, 0.9, m, { y: 1.42 });
  const pv = new THREE.Group(); pv.position.set(0, 0.7, -0.35); kok.add(pv);
  kutu(pv, 0.04, 1.3, 0.7, mat('ahsap', { color: 0x9b2f22 }), { z: 0.35 });
  kok.userData.guncelle = (s) => { kok.visible = (s.v ?? 1) > 0.01; kok.position.set(s.x ?? 0, MASA_Y, s.z ?? 0); pv.rotation.y = -1.3 * (s.acik || 0); };
  return kok;
}

/** Point and heading on a path of [x, z] points at fraction u (cart front = local +x). */
const yollar = new Map();
export function yolda(pts, u) {
  const key = JSON.stringify(pts);
  if (!yollar.has(key)) yollar.set(key, new THREE.CatmullRomCurve3(pts.map(([x, z]) => V(x, 0, z))));
  const e = yollar.get(key), p = e.getPointAt(clamp01(u)), t = e.getTangentAt(clamp01(u));
  return { x: p.x, z: p.z, don: Math.atan2(-t.z, t.x), uzun: e.getLength() };
}

/** Workshop set: bench, up to three carts, path line, sheets, lions, stage door, grid. */
export function atolyeKur(scene) {
  const kok = new THREE.Group(); scene.add(kok);
  masa(kok);
  const arabalar = [araba(kok), araba(kok), araba(kok)];
  const iz = ekle(kok, new THREE.TubeGeometry(new THREE.LineCurve3(V(), V(0.01, 0, 0)), 2, 0.02, 4), mat('ip', { color: 0xff8c1f, emissive: 0xff8c1f, emissiveIntensity: 0.6 }), { golge: false });
  const kagitlar = [kagit(kok), kagit(kok, true)];
  const aslanlar = [aslan(kok), aslan(kok)];
  const kapi = sahneKapisi(kok);
  const izgara = new THREE.GridHelper(8.6, 43, 0x9fc4e6, 0x52708a); izgara.position.y = MASA_Y + 0.004; kok.add(izgara);
  let izSon = '';
  const guncelle = (d) => {
    const L = d.arabalar || (d.kip ? [d] : []);
    arabalar.forEach((a, i) => { a.visible = i < L.length && (L[i].v ?? 1) > 0.01; if (a.visible) a.userData.guncelle(L[i]); });
    iz.visible = !!d.iz;
    if (d.iz) { const k2 = JSON.stringify(d.iz); if (k2 !== izSon) { izSon = k2; iz.geometry.dispose(); iz.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(d.iz.map(([x, z]) => V(x, MASA_Y + 0.015, z))), 160, 0.02, 4); } }
    kagitlar.forEach((k, i) => { const s = d.kagitlar?.[i]; if (s) k.userData.guncelle(s); else k.visible = false; });
    aslanlar.forEach((a, i) => { const s = d.aslanlar?.[i]; if (s) a.userData.guncelle(s); else a.visible = false; });
    if (d.kapi) kapi.userData.guncelle(d.kapi); else kapi.visible = false;
    izgara.visible = !!d.izgara;
  };
  const nokta = {
    araba: V(0, MASA_Y + 0.9, 0), yay: V(-0.3, MASA_Y + 1.15, 0.45), drum: V(-0.15, MASA_Y + 0.42, 0.42), cark: V(-0.15, MASA_Y + 0.8, -0.42),
    esk: V(0.3, MASA_Y + 0.94, 0.53),
  };
  return { kok, nokta, guncelle };
}
