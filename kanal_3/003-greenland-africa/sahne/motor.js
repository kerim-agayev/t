// Engine for video 3 "Chart table": 2D layer (canvas + d3-geo, Natural Earth) and 3D layer (Three.js, drawn into the 2D canvas).
// Everything is a pure function of time, so render.mjs can seek any frame. Bottom 15 % (y > 918) stays free for viewer captions.
import * as THREE from '../harita/node_modules/three/build/three.module.js';

export const W = 1920, H = 1080, SAFE = 918;
export const C = { sea: '#13294a', sea2: '#0d1d31', ocean: '#1c3d66', grid: 'rgba(220,230,255,.12)', land: '#efe4cc', dim: 'rgba(239,228,204,.34)',
  edge: 'rgba(30,40,60,.55)', gr: '#ff6f59', af: '#2ec4b6', ink: '#f6efe0', mute: 'rgba(246,239,224,.68)', brass: '#d9b26a', orange: '#f28c28',
  panel: 'rgba(10,22,40,.86)', navy: '#10233c', other: '#8fb3ff', red: '#ff5d73' };
export let g;
export const use = (ctx) => (g = ctx);
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const mix = (a, b, p) => a + (b - a) * p;
export const font = (s, w = 600) => `${w} ${s}px Bahnschrift, "Segoe UI", sans-serif`;
const RAD = Math.PI / 180;

// ---------------- data ----------------
export const D = {};
const AFRICA = new Set(['Algeria', 'Angola', 'Benin', 'Botswana', 'Burkina Faso', 'Burundi', 'Cameroon', 'Cabo Verde', 'Central African Rep.', 'Chad', 'Comoros', 'Congo', 'Dem. Rep. Congo', "Côte d'Ivoire", 'Djibouti', 'Egypt', 'Eq. Guinea', 'Eritrea', 'eSwatini', 'Ethiopia', 'Gabon', 'Gambia', 'Ghana', 'Guinea', 'Guinea-Bissau', 'Kenya', 'Lesotho', 'Liberia', 'Libya', 'Madagascar', 'Malawi', 'Mali', 'Mauritania', 'Mauritius', 'Morocco', 'Mozambique', 'Namibia', 'Niger', 'Nigeria', 'Rwanda', 'São Tomé and Principe', 'Senegal', 'Seychelles', 'Sierra Leone', 'Somalia', 'Somaliland', 'South Africa', 'S. Sudan', 'Sudan', 'Tanzania', 'Togo', 'Tunisia', 'Uganda', 'W. Sahara', 'Zambia', 'Zimbabwe']);
let grainCv;
export async function setup() {
  const topo = await (await fetch('../harita/node_modules/world-atlas/countries-50m.json')).json();
  D.all = topojson.feature(topo, topo.objects.countries).features;
  D.world = D.all.filter((f) => f.properties.name !== 'Antarctica');
  const by = (n) => D.all.find((f) => f.properties.name === n);
  Object.assign(D, { gr: by('Greenland'), br: by('Brazil'), drc: by('Dem. Rep. Congo'), ru: by('Russia'), togo: by('Togo'), us: by('United States of America'),
    au: by('Australia'), ca: by('Canada') });
  D.af = D.all.filter((f) => AFRICA.has(f.properties.name));
  D.afM = { type: 'Feature', geometry: topojson.merge(topo, topo.objects.countries.geometries.filter((x) => AFRICA.has(x.properties.name))) };
  const t10 = await (await fetch('../harita/node_modules/world-atlas/countries-10m.json')).json();
  const all10 = topojson.feature(t10, t10.objects.countries).features, by10 = (n) => all10.find((f) => f.properties.name === n);
  D.n = { gr: by10('Greenland'), br: by10('Brazil'), drc: by10('Dem. Rep. Congo'), ru: by10('Russia'), af: all10.filter((f) => AFRICA.has(f.properties.name)) };
  D.grC = [-41, 72.5];          // Greenland, rough centre (used for rigid moves)
  grainCv = Object.assign(document.createElement('canvas'), { width: W, height: H });
  const gc = grainCv.getContext('2d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9000; i++) { gc.fillStyle = r() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)'; gc.fillRect(r() * W, r() * H, 1.5, 1.5); }
  init3d();
}
export const isAf = (f) => AFRICA.has(f.properties?.name);

// ---------------- 2D basics ----------------
export function table() {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createRadialGradient(W / 2, H * .45, 200, W / 2, H / 2, 1200);
  gr.addColorStop(0, C.sea); gr.addColorStop(1, C.sea2);
  g.fillStyle = gr; g.fillRect(0, 0, W, H); g.drawImage(grainCv, 0, 0); g.restore();
}
export function text(s, x, y, size, color = C.ink, w = 600, align = 'center') {
  g.font = font(size, w); g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillStyle = color; g.fillText(s, x, y);
}
export const width = (s, size, w = 600) => { g.font = font(size, w); return g.measureText(s).width; };
export function panel(x, y, w, h, r = 18, border = C.brass) {
  g.fillStyle = C.panel; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
  if (border) { g.strokeStyle = border; g.lineWidth = 2; g.stroke(); }
}
export function chip(s, cx, cy, size = 30, bg = C.brass, fg = C.navy) {
  const w = width(s, size, 700) + size * 1.1, h = size * 1.6;
  g.fillStyle = bg; g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); g.fill();
  text(s, cx, cy + size * .36, size, fg, 700);
}
// camera: K = current sentence clock (set by index.html). Always drifting (zoom >= 1.5 %/s about fx, fy);
// punch: [[fraction of the sentence, scale, fx, fy], ...] hard re-frames at cue words (absolute scale).
export const K = { t: 0, D: 1 };
export function view(o = {}) {
  const { t, D } = K; let k = o.scale ?? 1, fx = o.fx ?? 960, fy = o.fy ?? 450, tx = fx, ty = fy;
  // a punch-in moves its focus half-way to the frame centre, so the detail never lands on an edge
  let last = 0;
  for (const [a, s, x, y] of o.punch ?? []) if (t / D >= a) { k = s; fx = x ?? fx; fy = y ?? fy; tx = (fx + 960) / 2; ty = (fy + 470) / 2; last = a * D; }
  // pacing: a new framing every AUTO s since the last cut (alternate punch-in / back), drift and pan restart with it
  const AUTO = 4.2, seg = Math.floor((t - last) / AUTO), tt = t - last - seg * AUTO, odd = seg % 2;
  const a = odd ? (k < 1.2 ? 1.1 : 1 / 1.1) : 1, PX = 960, PY = 780;   // auto re-frame pivots low, so bottom labels stay above the caption zone
  const s = k * (1 + (o.zoom ?? .022) * tt), px = (o.pan?.[0] ?? 0) * tt, py = (o.pan?.[1] ?? 0) * tt;
  g.setTransform(a * s, 0, 0, a * s, PX + a * (tx - fx * s + px - PX), PY + a * (ty - fy * s + py - PY));
}
// fixed top-left tag (MODEL, simplified ...): drawn without camera drift
export function tag(s) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); chip(s, 70 + width(s, 28, 700) / 2 + 15, 70, 28); g.restore(); }
export function fade(a, fn) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); fn(); g.restore(); }
export function pop(p, cx, cy, fn) {
  if (p <= 0) return; const k = p >= 1 ? 1 : 1 + Math.sin(p * Math.PI) * .12 - (1 - p) * .5;
  g.save(); g.globalAlpha *= clamp(p * 2); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); fn(); g.restore();
}
export function arrow(x1, y1, x2, y2, color = C.brass, lw = 6, p = 1) {
  if (p <= 0) return; const x = mix(x1, x2, p), y = mix(y1, y2, p), a = Math.atan2(y - y1, x - x1), h = lw * 3.5;
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x, y); g.stroke();
  g.fillStyle = color; g.beginPath(); g.moveTo(x + Math.cos(a) * h * .4, y + Math.sin(a) * h * .4);
  g.lineTo(x - Math.cos(a - .5) * h, y - Math.sin(a - .5) * h); g.lineTo(x - Math.cos(a + .5) * h, y - Math.sin(a + .5) * h); g.fill();
}
export function stamp(s, cx, cy, size, color, p, rot = -.12) {
  if (p <= 0) return; const k = mix(2.2, 1, smooth(p));
  g.save(); g.globalAlpha *= clamp(p * 3); g.translate(cx, cy); g.rotate(rot); g.scale(k, k);
  const w = width(s, size, 800) + size; g.strokeStyle = color; g.lineWidth = size * .1;
  g.beginPath(); g.roundRect(-w / 2, -size * .85, w, size * 1.5, 10); g.stroke(); text(s, 0, size * .36, size, color, 800); g.restore();
}
// big value box: label above, value below
export function counter(cx, cy, label, value, color = C.ink, size = 84, w) {
  const ww = w ?? Math.max(width(value, size, 700), width(label, 28, 700)) + 80;
  panel(cx - ww / 2, cy - size * .95 - 40, ww, size * 1.3 + 60);
  text(label, cx, cy - size * .95, 28, C.brass, 700); text(value, cx, cy + size * .28, size, color, 700);
}
// date / title card
export function card(cx, cy, big, small, p = 1, size = 96) {
  pop(p, cx, cy, () => {
    const w = Math.max(width(big, size, 700), small ? width(small, 34, 500) : 0) + 110, h = small ? size * 1.9 : size * 1.4;
    panel(cx - w / 2, cy - h / 2, w, h, 22);
    text(big, cx, cy + (small ? -size * .05 : size * .34), size, C.ink, 700);
    if (small) text(small, cx, cy + size * .72, 34, C.mute, 500);
  });
}
export const wrap = (s, size, max, w = 600) => { const out = ['']; for (const word of s.split(' ')) { const n = (out.at(-1) + ' ' + word).trim(); if (width(n, size, w) > max && out.at(-1)) out.push(word); else out[out.length - 1] = n; } return out; };
export function para(s, cx, y, size, max, color = C.ink, w = 600) { const r = wrap(s, size, max, w); r.forEach((x, i) => text(x, cx, y + i * size * 1.3, size, color, w)); return y + r.length * size * 1.3; }
// horizontal bars card. items: [{name, v (0..1 of max), label, color}]
export function bars(x, y, w, title, items, p = 1) {
  const h = 90 + items.length * 92; panel(x, y, w, h); text(title, x + 30, y + 52, 30, C.brass, 700, 'left');
  items.forEach((it, i) => {
    const by = y + 100 + i * 92, bw = (w - 220) * it.v * smooth(p);
    text(it.name, x + 30, by, 26, C.ink, 600, 'left');
    g.fillStyle = it.color; g.fillRect(x + 30, by + 12, Math.max(4, bw), 38);
    if (p > .5) text(it.label, x + 44 + bw, by + 42, 30, C.ink, 700, 'left');
  });
}

// ---------------- maps ----------------
export const merc = (scale, center, tx = W / 2, ty = 460, rot = 0) => d3.geoMercator().rotate([rot, 0]).center(center).scale(scale).translate([tx, ty]);
export const equalEarth = (scale, tx = W / 2, ty = 470, rot = 0) => d3.geoEqualEarth().rotate([rot, 0]).scale(scale).translate([tx, ty]);
export const gallPeters = (scale, tx = W / 2, ty = 470, rot = 0) => d3.geoProjection((l, f) => [l * Math.SQRT1_2, Math.sin(f) * Math.SQRT2]).rotate([rot, 0]).scale(scale).translate([tx, ty]);
export const ortho = (r, cx, cy, lon, lat) => d3.geoOrthographic().scale(r).translate([cx, cy]).rotate([-lon, -lat]).clipAngle(90);
export function shape(proj, f, fill, stroke = C.edge, lw = 1) {
  const path = d3.geoPath(proj, g); g.beginPath(); path(f);
  if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
export function graticule(proj, color = C.grid, step = 10) {
  g.beginPath(); d3.geoPath(proj, g)(d3.geoGraticule().step([step, step]).extent([[-180, -85], [180.01, 85.01]])()); g.strokeStyle = color; g.lineWidth = 1; g.stroke();
}
// world map. o.hi: Map(feature -> colour); o.gr/o.af false to leave them plain; o.sea draws the ocean rect/sphere
export function world(proj, o = {}) {
  const path = d3.geoPath(proj, g);
  if (o.sea !== false) { g.beginPath(); path({ type: 'Sphere' }); g.fillStyle = C.ocean; g.fill(); }
  if (o.grid !== false) graticule(proj);
  g.lineWidth = 1; g.strokeStyle = C.edge;
  for (const f of (o.antarctica ? D.all : D.world)) {
    let fill = o.others ?? C.dim;
    if (o.af !== false && isAf(f)) fill = C.af;
    if (f === D.gr) { if (o.gr === false) continue; fill = o.gr ?? C.gr; }
    if (o.hi?.has(f)) fill = o.hi.get(f);
    g.beginPath(); path(f); g.fillStyle = fill; g.fill(); g.stroke();
  }
}
export const area = (proj, f) => d3.geoPath(proj).area(f);
export const areaAf = (proj) => D.af.reduce((s, f) => s + area(proj, f), 0);
// rigid move of a feature on the sphere: carries `from` to `to` (both [lon, lat])
export function moved(f, from, to) {
  const r1 = d3.geoRotation([-from[0], -from[1]]), r2 = d3.geoRotation([-to[0], -to[1]]).invert, m = (p) => r2(r1(p));
  const ring = (r) => r.map(m), geo = f.geometry;
  const coords = geo.type === 'Polygon' ? geo.coordinates.map(ring) : geo.coordinates.map((p) => p.map(ring));
  return { type: 'Feature', geometry: { type: geo.type, coordinates: coords } };
}
export const along = (from, to, p) => d3.geoInterpolate(from, to)(p);
// label pinned to a projected point
export function pin(proj, ll, s, dx = 0, dy = 0, size = 28, bg = C.brass, fg = C.navy) { const [x, y] = proj(ll); chip(s, x + dx, y + dy, size, bg, fg); }

// ---------------- 3D ----------------
let R3, scene, camO, camP, globe, globeMat, orange, unwrapM, texCache = {};
const sheetMats = {};
function equirect(kind) {
  if (texCache[kind]) return texCache[kind];
  const cv = Object.assign(document.createElement('canvas'), { width: 4096, height: 2048 }), c = cv.getContext('2d');
  const proj = d3.geoEquirectangular().scale(4096 / (2 * Math.PI)).translate([2048, 1024]), path = d3.geoPath(proj, c);
  if (kind === 'orange') {
    c.fillStyle = C.orange; c.fillRect(0, 0, 4096, 2048);
    let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26000; i++) { c.fillStyle = r() > .5 ? 'rgba(255,190,90,.35)' : 'rgba(150,60,0,.28)'; c.beginPath(); c.arc(r() * 4096, r() * 2048, 2 + r() * 4, 0, 7); c.fill(); }
    c.beginPath(); path(d3.geoGraticule().step([30, 30])()); c.strokeStyle = 'rgba(255,248,230,.9)'; c.lineWidth = 9; c.stroke();
  } else {
    c.fillStyle = C.ocean; c.fillRect(0, 0, 4096, 2048);
    c.beginPath(); path(d3.geoGraticule10()); c.strokeStyle = 'rgba(220,230,255,.2)'; c.lineWidth = 2; c.stroke();
    for (const f of D.all) {
      c.beginPath(); path(f);
      if (f === D.gr && kind === 'ghost') { c.setLineDash([14, 10]); c.strokeStyle = 'rgba(255,111,89,.85)'; c.lineWidth = 5; c.stroke(); c.setLineDash([]); continue; }
      c.fillStyle = f === D.gr ? C.gr : isAf(f) ? C.af : f.properties.name === 'Antarctica' ? '#f4f1ea' : 'rgba(239,228,204,.82)';
      c.fill(); c.strokeStyle = 'rgba(30,40,60,.5)'; c.lineWidth = 2; c.stroke();
    }
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping;
  return (texCache[kind] = t);
}
function init3d() {
  R3 = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  R3.setPixelRatio(1); R3.setSize(W, H, false); R3.outputColorSpace = THREE.SRGBColorSpace; R3.setClearColor(0x000000, 0);
  scene = new THREE.Scene();
  camO = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -5000, 5000); camO.position.z = 3000;
  camP = new THREE.PerspectiveCamera(32, W / H, .1, 200);
  scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const key = new THREE.DirectionalLight(0xfff4e0, 2.4); key.position.set(-.6, .8, 1); scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc4ff, .7); rim.position.set(1, -.2, -.6); scene.add(rim);
  // globe: inner mesh turns in longitude, outer group tilts in latitude (matches d3 ortho(lon, lat))
  globeMat = new THREE.MeshStandardMaterial({ map: equirect('base'), roughness: .85, metalness: 0 });
  const gm = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 80), globeMat);
  globe = new THREE.Group(); globe.add(gm); globe.inner = gm; scene.add(globe);
  orange = buildOrange(); scene.add(orange);
  unwrapM = buildUnwrap(); scene.add(unwrapM);
}
function show(...objs) { for (const o of [globe, orange, unwrapM]) o.visible = objs.includes(o); }
function draw3(cam) { R3.render(scene, cam); g.drawImage(R3.domElement, 0, 0); }
function placeGlobe(o) {
  globe.inner.rotation.set(0, -Math.PI / 2 - o.lon * RAD, 0); globe.rotation.set(o.lat * RAD, 0, 0);
}
// orthographic globe, aligned pixel-exact with ortho(r, cx, cy, lon, lat) overlays. o.tex: 'base' | 'ghost'
export function globe3(o) {
  const { cx, cy, r } = o; globeMat.map = equirect(o.tex ?? 'base'); globeMat.needsUpdate = true;
  // soft halo on the table
  const halo = g.createRadialGradient(cx, cy, r * .9, cx, cy, r * 1.25); halo.addColorStop(0, 'rgba(120,170,255,.25)'); halo.addColorStop(1, 'rgba(120,170,255,0)');
  g.fillStyle = halo; g.beginPath(); g.arc(cx, cy, r * 1.25, 0, 7); g.fill();
  show(globe); globe.position.set(cx - W / 2, H / 2 - cy, 0); globe.scale.setScalar(r); placeGlobe(o);
  draw3(camO);
  return ortho(r, cx, cy, o.lon, o.lat);
}
// perspective camera helper: orbit angle (deg), elevation (deg), distance, look target
function aim(az, el, dist, look = [0, 0, 0], fov = 32) {
  camP.fov = fov; camP.updateProjectionMatrix();
  camP.position.set(look[0] + dist * Math.cos(el * RAD) * Math.sin(az * RAD), look[1] + dist * Math.sin(el * RAD), look[2] + dist * Math.cos(el * RAD) * Math.cos(az * RAD));
  camP.lookAt(...look);
}
// ---- orange: 12 gores that morph from sphere to a flat interrupted layout (sinusoidal widths, so they split apart) ----
const NU = 8, NV = 48;
function buildOrange() {
  const grp = new THREE.Group(), mat = new THREE.MeshStandardMaterial({ map: equirect('orange'), roughness: .55, side: THREE.DoubleSide });
  for (let k = 0; k < 12; k++) {
    const lc = -165 + 30 * k, pos = [], uv = [], idx = [], S = [], F = [];
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
      const dl = -15 + 30 * i / NU, lat = -90 + 180 * j / NV, l = (lc + dl) * RAD, f = lat * RAD;
      S.push(Math.cos(f) * Math.sin(l), Math.sin(f), Math.cos(f) * Math.cos(l));
      F.push(lc * RAD + dl * RAD * Math.cos(f), f, 0, dl / 15);
      pos.push(0, 0, 0); uv.push((lc + dl + 180) / 360, (lat + 90) / 180);
    }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat); m.S = S; m.F = F; grp.add(m);
  }
  return grp;
}
// p: 0 sphere .. 1 flat; wrinkle: bunching ripples near gore edges; spin: sphere turn (deg)
export function orange3(o) {
  show(orange); const p = o.p ?? 0, spin = (o.spin ?? 0) * RAD;
  orange.children.forEach((m, k) => {
    const pk = smooth(clamp(p * 1.5 - (k % 6) * .08 - (k > 5 ? .04 : 0))), a = m.geometry.attributes.position.array, S = m.S, F = m.F;
    for (let n = 0, v = 0; n < S.length; n += 3, v += 4) {
      const x0 = S[n] * Math.cos(spin) + S[n + 2] * Math.sin(spin), z0 = -S[n] * Math.sin(spin) + S[n + 2] * Math.cos(spin), y0 = S[n + 1];
      const e = Math.abs(F[v + 3]), wr = (o.wrinkle ?? 0) * e * e * .035 * Math.sin(F[v + 1] * 12 + F[v] * 5);
      a[n] = mix(x0, F[v], pk); a[n + 1] = mix(y0, F[v + 1], pk); a[n + 2] = mix(z0, F[v + 2] + wr, pk) + Math.sin(pk * Math.PI) * 1.1;
    }
    m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals();
  });
  orange.position.set(...(o.at ?? [0, 0, 0])); orange.scale.setScalar(o.size ?? 1);
  aim(o.az ?? 0, o.el ?? 12, o.dist ?? 9, o.look ?? [0, 0, 0]); draw3(camP);
}
// ---- globe -> cylinder -> flat Mercator (simplified: a picture of the idea, not a literal light projection) ----
const UN = 120, VN = 80, LATMAX = 80;
function buildUnwrap() {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= VN; j++) for (let i = 0; i <= UN; i++) { pos.push(0, 0, 0); uv.push(i / UN, (j / VN * 2 * LATMAX + 90 - LATMAX) / 180); }
  for (let j = 0; j < VN; j++) for (let i = 0; i < UN; i++) { const a = j * (UN + 1) + i, b = a + UN + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const mat = new THREE.MeshStandardMaterial({ map: equirect('base').clone(), roughness: .85, side: THREE.DoubleSide });
  mat.map.wrapS = THREE.RepeatWrapping; mat.map.needsUpdate = true;
  return new THREE.Mesh(geo, mat);
}
export const mercY = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2));
// s: 0 globe, 1 cylinder, 2 flat. lon0 = longitude facing the camera
export function unwrap3(o) {
  show(unwrapM); const s = o.s ?? 0, lon0 = o.lon0 ?? 20, a = unwrapM.geometry.attributes.position.array;
  unwrapM.material.map.offset.x = (lon0 + 180) / 360 - .5;
  const p1 = smooth(clamp(s)), p2 = smooth(clamp(s - 1));
  for (let j = 0, n = 0; j <= VN; j++) for (let i = 0; i <= UN; i++, n += 3) {
    const l = (-180 + 360 * i / UN) * RAD, f = (-LATMAX + 2 * LATMAX * j / VN) * RAD, y = mercY(f / RAD);
    const sx = Math.cos(f) * Math.sin(l), sy = Math.sin(f), sz = Math.cos(f) * Math.cos(l);
    const cx = Math.sin(l), cz = Math.cos(l);
    const x1 = mix(sx, cx, p1), y1 = mix(sy, y, p1), z1 = mix(sz, cz, p1);
    a[n] = mix(x1, l, p2); a[n + 1] = y1; a[n + 2] = mix(z1, 1, p2);
  }
  unwrapM.geometry.attributes.position.needsUpdate = true; unwrapM.geometry.computeVertexNormals();
  unwrapM.rotation.set(0, (o.turn ?? 0) * RAD, 0);
  aim(o.az ?? 0, o.el ?? 8, o.dist ?? 11, o.look ?? [0, 0, 0], o.fov ?? 32); draw3(camP);
}
