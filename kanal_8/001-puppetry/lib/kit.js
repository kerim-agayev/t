// Shared helpers: math, materials, jointed puppet figure, thick lines (strings, rods).
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
export { THREE };

export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const ease = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
export const io = (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const step = (p, a, b) => ease((p - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const cache = new Map();
/** Standard material, cached by key. */
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o }));
  return cache.get(k);
}
export function mesh(geo, m, parent, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  parent?.add(o);
  return o;
}
export const box = (w, h, d, m, p, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, p, x, y, z);
export const ball = (r, m, p, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 20), m, p, x, y, z);
export const cyl = (r1, r2, h, m, p, x, y, z, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, p, x, y, z);
export const cap = (r, len, m, p, x, y, z) => mesh(new THREE.CapsuleGeometry(r, len, 6, 14), m, p, x, y, z);

/** Canvas texture helper. */
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
/** Vertical stripes (booth cloth, curtains). */
export const stripes = (a, b, n = 8) => canvasTex(256, 16, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w / n, 0, w / n + 1, h); } });

/** Thick world-space-ish lines (pixel width). set(pairs) takes [[v0, v1], ...]. */
export function lines(parent, color = 0xe8dcc0, width = 2, opacity = 1) {
  const g = new LineSegmentsGeometry();
  const m = new LineMaterial({ color, linewidth: width, transparent: opacity < 1, opacity, worldUnits: false });
  m.resolution.set(innerWidth, innerHeight);
  const o = new LineSegments2(g, m); o.frustumCulled = false; parent.add(o);
  let n = -1;
  return {
    o,
    set(pairs) {
      const a = new Float32Array(pairs.length * 6);
      pairs.forEach(([p, q], i) => { a.set([p.x, p.y, p.z, q.x, q.y, q.z], i * 6); });
      if (pairs.length !== n) { o.geometry.dispose(); o.geometry = new LineSegmentsGeometry(); n = pairs.length; }
      o.geometry.setPositions(a);
      o.visible = pairs.length > 0;
    },
  };
}

/** Rod (cylinder) spanning two points. */
export function rod(parent, r, m) {
  const o = cyl(r, r, 1, m, parent);
  const up = V(0, 1, 0);
  return {
    o,
    set(a, b) {
      const d = b.clone().sub(a), L = d.length();
      o.position.copy(a).addScaledVector(d, 0.5);
      o.scale.set(1, Math.max(L, 1e-4), 1);
      o.quaternion.setFromUnitVectors(up, d.normalize());
    },
  };
}

/** Jointed figure, feet at y=0 when standing. h = total height. Returns { root, j (joints), pt (attach points), pose(p) }. */
export function figure({ h = 1, skin = 0xd9b48c, cloth = 0x7a2f2a, legs = 0x3a2a20, headR = 0.075, slim = 1, noLegs = false, headMat = null, clothMat = null } = {}) {
  const S = mat(skin), C = clothMat || mat(cloth), L = mat(legs);
  const root = new THREE.Group();
  const j = {}, pt = {};
  const hip = 0.5 * h, tor = 0.3 * h, ua = 0.16 * h, la = 0.15 * h, th = 0.235 * h, sh = 0.235 * h;
  const sw = 0.11 * h * slim, r = headR * h;
  j.pelvis = new THREE.Group(); j.pelvis.position.y = hip; root.add(j.pelvis);
  j.torso = new THREE.Group(); j.pelvis.add(j.torso);
  box(sw * 2.1, tor, 0.09 * h * slim, C, j.torso, 0, tor / 2, 0);
  j.neck = new THREE.Group(); j.neck.position.y = tor; j.torso.add(j.neck);
  cyl(0.025 * h, 0.025 * h, 0.05 * h, S, j.neck, 0, 0.02 * h, 0);
  j.head = new THREE.Group(); j.head.position.y = 0.04 * h; j.neck.add(j.head);
  const head = ball(r, headMat || S, j.head, 0, r, 0); head.scale.set(0.9, 1.1, 0.95);
  j.headMesh = head;
  pt.headL = new THREE.Object3D(); pt.headL.position.set(-r * 0.9, r * 1.2, 0); j.head.add(pt.headL);
  pt.headR = new THREE.Object3D(); pt.headR.position.set(r * 0.9, r * 1.2, 0); j.head.add(pt.headR);
  pt.top = new THREE.Object3D(); pt.top.position.set(0, r * 2.2, 0); j.head.add(pt.top);
  pt.back = new THREE.Object3D(); pt.back.position.set(0, tor * 0.7, -0.05 * h); j.torso.add(pt.back);
  for (const s of ['L', 'R']) {
    const x = (s === 'L' ? -1 : 1) * sw * 1.15;
    const sh1 = new THREE.Group(); sh1.position.set(x, tor * 0.92, 0); j.torso.add(sh1); j['sh' + s] = sh1;
    cap(0.028 * h * slim, ua - 0.05 * h, C, sh1, 0, -ua / 2, 0);
    const el = new THREE.Group(); el.position.y = -ua; sh1.add(el); j['el' + s] = el;
    cap(0.024 * h * slim, la - 0.04 * h, S, el, 0, -la / 2, 0);
    const hand = new THREE.Object3D(); hand.position.y = -la; el.add(hand); pt['hand' + s] = hand;
    ball(0.03 * h, S, el, 0, -la, 0);
    if (noLegs) continue;
    const hp = new THREE.Group(); hp.position.set(x * 0.5, 0, 0); j.pelvis.add(hp); j['hip' + s] = hp;
    cap(0.035 * h * slim, th - 0.06 * h, L, hp, 0, -th / 2, 0);
    const kn = new THREE.Group(); kn.position.y = -th; hp.add(kn); j['kn' + s] = kn;
    const kp = new THREE.Object3D(); kp.position.set(0, 0, 0.03 * h); kn.add(kp); pt['knee' + s] = kp;
    cap(0.03 * h * slim, sh - 0.05 * h, L, kn, 0, -sh / 2, 0);
    box(0.06 * h, 0.03 * h, 0.12 * h, L, kn, 0, -sh + 0.005 * h, 0.03 * h);
    const ft = new THREE.Object3D(); ft.position.set(0, -sh, 0.03 * h); kn.add(ft); pt['foot' + s] = ft;
  }
  if (!noLegs) box(sw * 2.1, 0.06 * h, 0.09 * h * slim, C, j.pelvis, 0, 0, 0);
  /** p: { lean, head:[x,y,z], shL:[x,z], elL, shR, elR, hipL, knL, hipR, knR, bob } radians. */
  function pose(p = {}) {
    j.pelvis.position.y = hip + (p.bob || 0) * h;
    j.torso.rotation.set(p.lean || 0, p.twist || 0, p.side || 0);
    const hd = p.head || [0, 0, 0]; j.head.rotation.set(hd[0], hd[1], hd[2] || 0);
    for (const s of ['L', 'R']) {
      const a = p['sh' + s] || [0, 0]; j['sh' + s].rotation.set(a[0], 0, (s === 'L' ? -1 : 1) * (a[1] || 0.08));
      j['el' + s].rotation.set(p['el' + s] || 0, 0, 0);
      if (noLegs) continue;
      j['hip' + s].rotation.set(p['hip' + s] || 0, 0, 0);
      j['kn' + s].rotation.set(p['kn' + s] || 0, 0, 0);
    }
  }
  pose();
  return { root, j, pt, pose, h };
}

/** Walk cycle pose at phase ph (radians). */
export function walk(ph, a = 1) {
  const s = Math.sin(ph), c = Math.cos(ph);
  return {
    hipL: 0.45 * s * a, hipR: -0.45 * s * a,
    knL: Math.max(0, -c) * 0.7 * a, knR: Math.max(0, c) * 0.7 * a,
    shL: [-0.35 * s * a, 0.1], shR: [0.35 * s * a, 0.1], elL: -0.2, elR: -0.2,
    bob: 0.008 * Math.abs(Math.cos(ph)) * a, head: [0, 0, 0.03 * s * a],
  };
}

export const wp = (o) => o.getWorldPosition(new THREE.Vector3());
