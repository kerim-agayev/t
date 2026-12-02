// Map table: Natural Earth 1:50m land (public domain) drawn on a canvas, laid on a plane; 1 world unit = 1 degree.
// Places glow as pins; routes grow as tubes. Camera helper: mapCam(lon, lat, dist, tilt°, yaw°).
import { THREE, V, mat, mesh, canvasTex, clamp01, ease } from './kit.js';

export const L0 = -18, L1 = 48, B0 = 14, B1 = 64;
const PX = 40;
export const at = (lon, lat, y = 0) => V(lon - (L0 + L1) / 2, y, -(lat - (B0 + B1) / 2));

export const PLACES = {
  rashid: [30.42, 31.40], memphis: [31.25, 29.85], philae: [32.88, 24.02], abusimbel: [31.63, 22.34], cairo: [31.24, 30.04],
  london: [-0.12, 51.51], paris: [2.35, 48.86],
};
export const ROUTES = {
  toLondon: ['rashid', 'london'], toParis: ['london', 'paris'], philaeParis: ['philae', 'paris'], abuParis: ['abusimbel', 'paris'],
};

export async function mapSet() {
  const geo = await (await fetch('media/land50.geojson')).json();
  const nile = await (await fetch('media/nile50.geojson')).json();
  const W = (L1 - L0) * PX, H = (B1 - B0) * PX;
  const tex = canvasTex(W, H, (g) => {
    g.fillStyle = '#211b29'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(232,176,74,.10)'; g.lineWidth = 2;
    for (let lo = -10; lo <= 40; lo += 10) { const x = (lo - L0) * PX; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let la = 20; la <= 60; la += 10) { const y = (B1 - la) * PX; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const path = () => { g.beginPath(); for (const f of geo.features) { const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates; for (const p of polys) for (const ring of p) ring.forEach(([lo, la], i) => { const x = (lo - L0) * PX, y = (B1 - la) * PX; i ? g.lineTo(x, y) : g.moveTo(x, y); }); } };
    path(); g.fillStyle = '#d9c59c'; g.fill('nonzero');
    g.save(); g.clip('nonzero'); // paper mottling on land
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${120 + (i % 60)},${90 + (i % 40)},50,${0.025 + (i % 7) * 0.006})`; const x = (i * 7919) % W, y = (i * 104729) % H; g.beginPath(); g.arc(x, y, 30 + (i % 90), 0, 7); g.fill(); }
    g.restore();
    path(); g.strokeStyle = '#3a2a1c'; g.lineWidth = 3; g.stroke();
    // Nile: Natural Earth 1:50m rivers (public domain)
    g.strokeStyle = '#3d6f8a'; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round';
    for (const f of nile.features) { const ls = f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates; for (const l of ls) { g.beginPath(); l.forEach(([lo, la], i) => { const x = (lo - L0) * PX, y = (B1 - la) * PX; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); } }
  });
  tex.anisotropy = 16;
  const root = new THREE.Group();
  const plane = mesh(new THREE.PlaneGeometry(L1 - L0, B1 - B0), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }), root);
  plane.rotation.x = -Math.PI / 2; plane.receiveShadow = true; plane.castShadow = false;
  root.add(new THREE.HemisphereLight(0xfff0d8, 0x201820, 1.6));
  const sun = new THREE.DirectionalLight(0xffe8c8, 1.2); sun.position.set(-30, 60, 40); root.add(sun);
  // pins
  const pins = {};
  for (const [id, [lo, la]] of Object.entries(PLACES)) {
    const g = new THREE.Group(); g.position.copy(at(lo, la)); root.add(g);
    const m = new THREE.MeshStandardMaterial({ color: 0xe8b04a, emissive: 0x8a5010, emissiveIntensity: 1, transparent: true });
    const head = mesh(new THREE.SphereGeometry(0.35, 20, 12), m, g, 0, 0.9, 0);
    const stem = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8), m, g, 0, 0.45, 0);
    const ring = mesh(new THREE.RingGeometry(0.5, 0.75, 40), new THREE.MeshBasicMaterial({ color: 0xe8b04a, transparent: true, side: THREE.DoubleSide, depthWrite: false }), g, 0, 0.05, 0);
    ring.rotation.x = -Math.PI / 2;
    pins[id] = { g, m, ring, head };
  }
  // routes: arc tubes, revealed with drawRange
  const routes = {};
  for (const [id, [a, b]] of Object.entries(ROUTES)) {
    const p = at(...PLACES[a]), q = at(...PLACES[b]), mid = p.clone().lerp(q, 0.5); mid.y = p.distanceTo(q) * 0.25;
    const curve = new THREE.QuadraticBezierCurve3(p.clone().setY(0.3), mid, q.clone().setY(0.3));
    const geo2 = new THREE.TubeGeometry(curve, 80, 0.16, 8);
    const m = new THREE.MeshBasicMaterial({ color: 0xe8b04a, transparent: true });
    routes[id] = { o: mesh(geo2, m, root), n: geo2.index.count, m };
  }
  const update = (s, t) => {
    for (const [id, p] of Object.entries(pins)) {
      const v = s.pins?.[id] ?? 0;
      p.g.visible = v > 0.01; p.g.scale.setScalar(Math.max(0.01, v) * (s.pinScale || 1));
      p.m.opacity = clamp01(v); const pulse = (t * 0.8 + id.length * 0.13) % 1;
      p.ring.scale.setScalar(1 + 1.5 * pulse); p.ring.material.opacity = 0.6 * (1 - pulse) * clamp01(v);
    }
    for (const [id, r] of Object.entries(routes)) {
      const v = clamp01(s.routes?.[id] ?? 0);
      r.o.visible = v > 0.001; r.o.geometry.setDrawRange(0, Math.floor(r.n * v / 3) * 3);
    }
  };
  const p = {};
  for (const [id, [lo, la]] of Object.entries(PLACES)) p[id] = () => at(lo, la, 1.5);
  return { root, update, p };
}

/** Camera looking at (lon, lat) from dist units away, tilted tilt° from vertical, yaw° around north. */
export function mapCam(lon, lat, dist, tilt = 35, yaw = 0) {
  const c = at(lon, lat), a = (tilt * Math.PI) / 180, y = (yaw * Math.PI) / 180;
  return [c.x + dist * Math.sin(a) * Math.sin(y), dist * Math.cos(a), c.z + dist * Math.sin(a) * Math.cos(y), c.x, 0, c.z];
}
