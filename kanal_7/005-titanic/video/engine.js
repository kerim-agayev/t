// Scene engine: window.seek(t); everything is a function of t. Rows live in rows.js.
import * as THREE from "../vendor/three.module.min.js";
import "../vendor/shot.js";
const { prog, ease, draw } = window.shot;
export { THREE, ease };
export const clip = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => (1 - Math.cos(Math.PI * clip(x))) / 2;
const lerp = (a, b, k) => a + (b - a) * k;

export let S;                     // current row element
let N;
export const pending = [];        // image decodes the renderer must wait for
export const live = f => S.hooks.push((v, D) => f(clip(v / D), v, D));
export const add = (h, parent = S) => { parent.insertAdjacentHTML("beforeend", h); return parent.lastElementChild; };
export const bg = c => S.classList.add(c);
const at = (x, y, extra = "") => `style="left:${x}px;top:${y}px;${extra}"`;

/* reveal at fraction `a` of the sentence; kind: drop | pop | stamp | fade */
export function rev(el, a, kind = "fade") {
  if (a == null) return el;
  S.hooks.push((v, D) => {
    const p = prog(v - a * D, a ? 0 : -.15, kind === "fade" || kind === "pop" ? .35 : .45), e = ease.back(p);
    el.style.opacity = ease.out(p);
    if (kind === "drop") { el.style.translate = `0 ${(1 - e) * -60}px`; el.style.scale = 1.12 - .12 * e; }
    if (kind === "stamp") el.style.scale = 1.7 - .7 * ease.out(p);
    if (kind === "pop") el.style.scale = .8 + .2 * e;
  });
  return el;
}
export const lab = (x, y, t, cls = "", a, parent) => { const el = add(`<div class="lab ${cls}" ${at(x, y)}>${t}</div>`, parent); if (a != null) S.hooks.push((v, D) => el.style.opacity = prog(v - a * D, 0, .35)); return el; };
export const note = t => add(`<div class="note">${t}</div>`);
export const cite = t => add(`<div class="cite">${t}</div>`);
export const clock = (t, d) => add(`<div class="clock"><span>${d}</span><b>${t}</b></div>`);
export const stamp = (x, y, t, a = .3, size = 52) => rev(add(`<div class="stamp" ${at(x, y, `font-size:${size}px`)}>${t}</div>`), a, "stamp");
export const title = (x, y, t, a = .3, extra = "") => rev(add(`<div class="title" ${at(x, y, extra)}>${t}</div>`), a, "drop");
export const text = (x, y, t, cls = "big", a, extra = "") => rev(add(`<div class="${cls}" ${at(x, y, extra)}>${t}</div>`), a, "pop");
export const card = (x, y, w, h, o = {}) => rev(add(`<div class="card" ${at(x, y, `width:${w}px;transform:rotate(${o.rot ?? -1}deg);z-index:${o.z ?? 4};${o.css ?? ""}`)}>${h}</div>`, o.parent), o.at, "drop");
/* typeset quotation. <mark> spans are highlighted in order, starting at the fractions in o.hl */
export function quote(kick, q, src, o = {}) {
  const el = card(o.x ?? 300, o.y ?? 230, o.w ?? 1320, `<div class="kick">${kick}</div><p class="q" style="font-size:${o.size ?? 52}px">${q}</p><div class="src">${src}</div>`, { at: o.at ?? 0, rot: o.rot, z: o.z });
  el.querySelectorAll("mark").forEach((m, i) => { const a = o.hl?.[i] ?? .3 + .2 * i; S.hooks.push((v, D) => m.style.backgroundSize = `${100 * ease.sine(prog(v - a * D, 0, 1.2))}% 100%`); });
  return el;
}
export const folder = (x, y, name, sub, a, o = {}) => card(x, y, o.w ?? 400,
  `<div class="kick">${sub}</div><div style="font:700 ${o.size ?? 40}px/1.25 'Courier New';margin-top:10px">${name}</div>`,
  { at: a, rot: o.rot ?? ((x + y) % 7 - 3), css: `background:#cfae76;border-top:22px solid #b8955d;min-height:${o.h ?? 190}px;${o.css ?? ""}`, parent: o.parent });

/* photos: [credit, caption] per HAKLAR.md */
const PH = {
  titanic_1912: ["F. G. O. Stuart · public domain (Wikimedia Commons)", "Titanic leaving Southampton, 10 April 1912"],
};
export function photo(id, x, y, w, o = {}) {
  const [cr, cap] = PH[id];
  const el = add(`<div class="ph" ${at(x, y, `width:${w + 32}px;rotate:${o.rot ?? -1.5}deg;z-index:${o.z ?? 2}`)}>
  <div class="win" style="width:${w}px;${o.h ? `height:${o.h}px` : ""}"><img src="../foto/${id}.jpg" width="${w}" style="${o.dy ? `margin-top:${o.dy}px` : ""}"></div>
  <small>${o.cap ?? cap}<br>${cr}${o.h ? " · cropped" : ""}</small></div>`);
  add(`<div class="tape" ${at(w / 2 - 74, -22)} style="position:absolute"></div>`, el).style.cssText = `position:absolute;left:${w / 2 - 74}px;top:-22px`;
  const img = el.querySelector("img"); img.style.transformOrigin = "50% 40%";
  live(u => img.style.scale = 1 + (o.zoom ?? .08) * sm(u));
  return rev(el, o.at ?? 0, "drop");
}

/* real document page. Coordinates in a 1000-wide page space.
   view: [cx, cy, width] (start) and to (end); marks: [x, y, w, h, at, kind, angle] kind: hl | circle | under
   box: screen rectangle of the viewport; dim: darken everything outside the marked block */
export function doc(id, src, o) {
  const [bx, by, bw, bh] = o.box ?? [0, 0, 1920, 1080];
  const vp = add(`<div class="vp" ${at(bx, by, `width:${bw}px;height:${bh}px`)}></div>`);
  const pg = add(`<div class="pg" style="width:1000px"><img src="../kaynak/png/${id}.png"></div>`, vp);
  const ink = [];
  for (const [x, y, w, h, a = .3, kind = "hl", ang = 0] of o.marks ?? []) {
    if (kind === "hl") { const m = add(`<div class="hl" ${at(x, y, `width:${w}px;height:${h}px;rotate:${ang}deg`)}></div>`, pg); ink.push([a, k => m.style.scale = `${k} 1`]); }
    else {
      const d = kind === "circle" ? `M${w * .1} ${h * .25}C${w * .45} ${-h * .2} ${w * 1.08} ${-h * .05} ${w} ${h * .55}C${w * .93} ${h * 1.15} ${w * .08} ${h * 1.15} 0 ${h * .62}C${-w * .03} ${h * .3} ${w * .2} ${h * .05} ${w * .5} ${h * .02}` : `M0 ${h}L${w} ${h}`;
      const s = add(`<svg ${at(x, y, `rotate:${ang}deg`)} width="${w}" height="${h}"><path d="${d}" fill="none" stroke="#c4321f" stroke-width="4" stroke-linecap="round"/></svg>`, pg);
      ink.push([a, k => draw(s.firstElementChild, k)]);
    }
  }
  S.hooks.push((v, D) => {
    const k = sm((v / D - (o.go ?? .05)) / (o.dur ?? .55)), a = o.view, b = o.to ?? [a[0], a[1], a[2] * .96];
    const w = Math.exp(lerp(Math.log(a[2]), Math.log(b[2]), k)) * (1 - .06 * v / D), s = bw / w;   // ponytail: slow push for the whole row, no freeze after the eased move
    pg.style.transform = `translate(${bw / 2 - lerp(a[0], b[0], k) * s}px,${bh / 2 - lerp(a[1], b[1], k) * s}px) scale(${s})`;
    for (const [at_, f] of ink) f(ease.sine(prog(v - at_ * D, 0, 1.1)));
  });
  if (src) cite(src);
  return vp;
}

/* ---------- chalk boards ---------- */
export const svg = (inner, z = 5) => add(`<svg style="left:0;top:0;z-index:${z};pointer-events:none" width="1920" height="1080" viewBox="0 0 1920 1080">${inner}</svg>`);
export const chalk = inner => { bg("board"); return svg(`<filter id="w${N}" filterUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><feTurbulence baseFrequency=".03" numOctaves="2"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter><g class="ink" filter="url(#w${N})">${inner}</g>`, 1); };
export const T = (x, y, t, size = 60, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${size}px;${extra}">${t}</text>`;
export const RED = "fill:#e0503c", YEL = "fill:#f2c14e";
export const P = (d, cls = "") => `<path class="c ${cls}" d="${d}"/>`;
export const box = (x, y, w, h, cls = "") => `<rect class="c ${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
export const circ = (x, y, r, cls = "") => `<circle class="c ${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
export const arrow = (x1, y1, x2, y2, cls = "") => { const a = Math.atan2(y2 - y1, x2 - x1), h = 34, p = d => `${x2 - h * Math.cos(a + d)} ${y2 - h * Math.sin(a + d)}`;
  return P(`M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}`, cls); };
export const person = (x, y, cls = "") => circ(x, y - 190, 38, cls) + P(`M${x} ${y - 150}L${x} ${y - 55}M${x} ${y - 125}L${x - 55} ${y - 80}M${x} ${y - 125}L${x + 55} ${y - 80}M${x} ${y - 55}L${x - 40} ${y}M${x} ${y - 55}L${x + 40} ${y}`, cls);
export const house = (x, y, k = 1, cls = "") => P(`M${x - 30 * k} ${y}v${-34 * k}l${30 * k} ${-28 * k}l${30 * k} ${28 * k}v${34 * k}Z`, cls);
export const dyn = (f, z = 6) => { const el = svg("", z); el.dataset.dyn = 1; S.hooks.push((v, D) => el.innerHTML = f(clip(v / D), v, D)); return el; };

/* ---------- Blender model shots (render/<shot>.jpg or sequence render/seq/<shot>/) ---------- */
export function model(shot, labs = [], o = {}) {
  const seq = window.SEQ?.[shot], still = window.STILL?.[shot.replace(/r\d+$/, "")];
  const fr = i => `render/seq/${shot}/${String(i).padStart(4, "0")}.jpg`;
  const img = add(`<img src="${seq ? fr(0) : "render/" + shot + ".jpg"}" width="1920" height="1080" style="left:0;top:0">`);
  const img2 = seq ? add(`<img src="${fr(Math.min(1, seq.n - 1))}" width="1920" height="1080" style="left:0;top:0;opacity:0">`) : null;
  note(o.note ?? "model reconstruction · simplified · not to scale");
  const items = labs.map(([k, t, dx = 0, dy = -140, a = .2, cls]) => {
    const g = svg(`<path stroke="#efe6cc" stroke-width="4"/><circle r="8" fill="#efe6cc"/>`), l = lab(0, 0, t, cls, a);
    S.hooks.push((v, D) => g.style.opacity = prog(v - a * D, 0, .35)); return { g, l, k, dx, dy };
  });
  const on = [-1, -1], load = (el, i, j) => { if (on[j] === i) return; on[j] = i; const t = new Image(); t.src = fr(i);
    pending.push(t.decode().then(() => { el.src = fr(i); return el.decode(); }).catch(() => console.log("missing", fr(i)))); };
  S.hooks.push(v => {
    let A = still, i0 = 0;
    if (seq) {                                   // loop sequences play back and forth (ping-pong), neighbouring frames cross-fade
      const m = seq.n - 1, x = (v + (o.off ?? 0)) * seq.fps % (2 * m), f = m - Math.abs(x - m); i0 = Math.min(m - 1, Math.floor(f)); const k = f - i0, i1 = i0 + 1;
      load(img, i0, 0); load(img2, i1, 1); img2.style.opacity = k;
      const a = seq.labels[i0], b = seq.labels[i1]; A = {}; for (const q in a) A[q] = [a[q][0] + (b[q][0] - a[q][0]) * k, a[q][1] + (b[q][1] - a[q][1]) * k];
    } else img.style.scale = 1 + .04 * sm(v / 6);
    for (const { g, l, k, dx, dy } of items) {
      const p = A?.[k] ?? [960, 540], lx = clip(p[0] + dx, 280, 1640), ly = clip(p[1] + dy, 110, 880);
      g.firstElementChild.setAttribute("d", `M${p[0]} ${p[1]}L${lx} ${ly}`); g.lastElementChild.setAttribute("cx", p[0]); g.lastElementChild.setAttribute("cy", p[1]);
      l.style.left = lx + "px"; l.style.top = ly + "px";
    }
  });
}

/* ---------- Three.js maps ---------- */
const LAND = [];   // no geographic maps in video 5
const DEM = new Float32Array(4); // no relief in video 4
const DN = 1800, dem = (lon, lat) => {                // bilinear
  const y = clip((44 - lat) / 36) * (DN - 1.001), x = clip((lon - 122) / 36) * (DN - 1.001), i = y | 0, j = x | 0, fy = y - i, fx = x - j, k = i * DN + j;
  return lerp(lerp(DEM[k], DEM[k + 1], fx), lerp(DEM[k + DN], DEM[k + DN + 1], fx), fy);
};
let REN;
const flatCache = {};
function flatTexture([w0, s0, e0, n0]) {
  const key = [w0, s0, e0, n0].join();
  if (flatCache[key]) return flatCache[key];
  const W = 4096, H = Math.round(W * (n0 - s0) / (e0 - w0)), c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), px = (x, y) => [(x - w0) / (e0 - w0) * W, (n0 - y) / (n0 - s0) * H];
  g.fillStyle = "#8fa49d"; g.fillRect(0, 0, W, H);
  const path = new Path2D();
  for (const poly of LAND) for (const ring of poly) { ring.forEach(([x, y], i) => path[i ? "lineTo" : "moveTo"](...px(x, y))); path.closePath(); }
  g.lineJoin = "round"; g.strokeStyle = "#a9bbb2"; g.lineWidth = 26; g.stroke(path);
  g.fillStyle = "#d8c697"; g.fill(path, "evenodd"); g.strokeStyle = "#3d2c18"; g.lineWidth = 3; g.stroke(path);
  g.strokeStyle = "#3d2c1830"; g.lineWidth = 2;
  for (let x = -180; x <= 180; x += 10) { g.beginPath(); g.moveTo(...px(x, n0)); g.lineTo(...px(x, s0)); g.stroke(); }
  for (let y = -80; y <= 80; y += 10) { g.beginPath(); g.moveTo(...px(w0, y)); g.lineTo(...px(e0, y)); g.stroke(); }
  for (let i = 0; i < 26000; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; g.fillStyle = i % 2 ? "#0000000d" : "#ffffff12"; g.fillRect((a - Math.floor(a)) * W, (b - Math.floor(b)) * H, 5, 5); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return flatCache[key] = t;
}
const ramp = (h, stops) => { let i = 1; while (i < stops.length - 1 && h > stops[i][0]) i++; const [a, ca] = stops[i - 1], [b, cb] = stops[i], k = clip((h - a) / (b - a)); return new THREE.Color(ca).lerp(new THREE.Color(cb), k); };
const SEA = [[-10000, "#0a1830"], [-6000, "#163a60"], [-3500, "#266088"], [-1000, "#428ca4"], [-1, "#7cbebc"]];
const GROUND = [[0, "#968a64"], [250, "#bea470"], [900, "#ceb688"], [2200, "#e8dabc"]];
const C = { red: "#c4321f", yellow: "#f2c14e", blue: "#2f6f9f", dark: "#20201c" };

/* o: relief [w, s, e, n] (inside the elevation grid) or flat [w, s, e, n]
   view / to: [lon, lat, height, tilt degrees]; move: [start, duration] as fractions
   pins: [{p, label, at, dim (fraction when it goes grey), color, off [dx,dy], cls}]
   routes: [{pts: [[lon,lat]..], at, dur, color, lift, w, head}]
   rings: [{p, r, at, color}]; dots: [{p, at}] (small unlabelled-by-default markers) */
export function map(o) {
  if (!REN) { REN = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); REN.setSize(1920, 1080); REN.shadowMap.enabled = true; REN.domElement.style.cssText = "position:absolute;left:0;top:0"; }
  const holder = add(`<div></div>`); S.live = true;
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#0b100e");
  const cam = new THREE.PerspectiveCamera(35, 16 / 9, .05, 3000);
  const [w0, s0, e0, n0] = o.relief ?? o.flat, cx = (w0 + e0) / 2, cy = (s0 + n0) / 2;
  const zk = (o.zk ?? 1) * Math.min(1, (e0 - w0) / 16);   // close views need flatter relief
  const height = (lon, lat) => { if (!o.relief) return 0; const h = dem(lon, lat); return h < 0 ? h / 10000 * .9 : .05 + Math.pow(h / 3000, .6) * .75 * zk; };
  const xyz = (lon, lat, up = 0) => new THREE.Vector3(lon - cx, height(lon, lat) + up, cy - lat);
  scene.add(new THREE.AmbientLight("#ffe9c8", o.relief ? .95 : 2.3));
  const sun = new THREE.DirectionalLight("#fff0d8", o.relief ? 2.4 : .9); sun.position.set(-8, 9, 3); scene.add(sun);
  if (o.relief) {
    const nx = Math.round(Math.min(720, Math.max(360, (e0 - w0) * 50))), ny = Math.round(nx * (n0 - s0) / (e0 - w0));
    const g = new THREE.PlaneGeometry(e0 - w0, n0 - s0, nx, ny); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const lon = p.getX(i) + cx, lat = cy - p.getZ(i), h = dem(lon, lat); p.setY(i, height(lon, lat));
      const c = ramp(h, h < 0 ? SEA : GROUND); col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75 })));
  } else {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(e0 - w0, n0 - s0), new THREE.MeshLambertMaterial({ map: flatTexture(o.flat) })); m.rotation.x = -Math.PI / 2; scene.add(m);
  }
  const frame = new THREE.Mesh(new THREE.BoxGeometry(e0 - w0 + 1.2, 1, n0 - s0 + 1.2), new THREE.MeshStandardMaterial({ color: "#2a170c", roughness: .6 })); frame.position.y = -1.05; scene.add(frame);
  const size = o.view[2] / 22;                       // marker size follows the opening view
  const updates = [];
  const mat = c => new THREE.MeshStandardMaterial({ color: C[c] ?? c, roughness: .35, emissive: C[c] ?? c, emissiveIntensity: .25 });
  for (const q of o.pins ?? []) {
    const g = new THREE.Group(), s = size * (q.s ?? 1), m = mat(q.color ?? "red");
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(.04 * s, .04 * s, .9 * s, 10), mat("#b8955d")); stem.position.y = .45 * s;
    const head = new THREE.Mesh(new THREE.SphereGeometry(.22 * s, 24, 16), m); head.position.y = .98 * s;
    const ring = new THREE.Mesh(new THREE.RingGeometry(.32 * s, .4 * s, 48), new THREE.MeshBasicMaterial({ color: C[q.color ?? "red"], transparent: true, side: THREE.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03;
    g.add(stem, head, ring); const home = xyz(...q.p); g.position.copy(home); scene.add(g);
    const l = q.label ? lab(0, 0, q.label, q.cls ?? "") : null;
    updates.push((u, v, D) => {
      const k = prog(v - (q.at ?? 0) * D, q.at ? 0 : -.5, .5), d = q.dim != null ? sm((u - q.dim) * 6) : 0;
      g.visible = k > 0; g.position.y = home.y + (1 - ease.back(k)) * 2 * size;
      m.color.set(C[q.color ?? "red"]).lerp(new THREE.Color("#4a4a46"), d); m.emissive.copy(m.color);
      const f = (v * .7) % 1; ring.scale.setScalar(1 + f * 1.6); ring.material.opacity = (1 - f) * (1 - d);
      if (l) { const w = new THREE.Vector3(home.x, home.y + .98 * s, home.z).project(cam), [dx, dy] = q.off ?? [0, -62];
        l.style.left = (w.x + 1) * 960 + dx + "px"; l.style.top = (1 - w.y) * 540 + dy + "px"; l.style.opacity = k * (1 - .65 * d); }
    });
  }
  for (const d of o.dots ?? []) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(.14 * size, .14 * size, .1 * size, 20), mat(d.color ?? "red")); m.position.copy(xyz(...d.p, .05 * size)); scene.add(m);
    updates.push((u, v, D) => { const k = prog(v - d.at * D, 0, .3); m.visible = k > 0; m.scale.setScalar(ease.back(k)); });
  }
  for (const r of o.routes ?? []) {
    const pts = r.pts.map(([x, y]) => new THREE.Vector3(x - cx, 0, cy - y));
    let curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const dense = curve.getSpacedPoints(200).map((p, i) => p.setY(Math.max(0, height(p.x + cx, cy - p.z)) + .08 * size + (r.lift ?? 0) * Math.sin(i / 200 * Math.PI) * size));
    curve = new THREE.CatmullRomCurve3(dense);
    const g = new THREE.TubeGeometry(curve, 240, (r.w ?? .07) * size, 8), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: C[r.color ?? "yellow"] })); scene.add(m);
    const head = new THREE.Mesh(new THREE.ConeGeometry((r.w ?? .07) * 3.4 * size, (r.w ?? .07) * 8 * size, 20), m.material); scene.add(head);
    updates.push(u => { const k = sm((u - (r.at ?? .1)) / (r.dur ?? .5)); g.setDrawRange(0, Math.floor(240 * k) * 48); head.visible = k > .02 && r.head !== false;
      head.position.copy(curve.getPointAt(k)); head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangentAt(clip(k, .001, .999))); });
  }
  for (const r of o.rings ?? []) {
    const pts = Array.from({ length: 121 }, (_, i) => { const a = i / 120 * Math.PI * 2, lon = r.p[0] + Math.cos(a) * r.r, lat = r.p[1] + Math.sin(a) * r.r * (r.sq ?? .8); return xyz(lon, lat, .06 * size); });
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, .06 * size, 8), m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: C[r.color ?? "yellow"] })); scene.add(m);
    updates.push(u => g.setDrawRange(0, Math.floor(240 * sm((u - r.at) / .35)) * 48));
  }
  const frameAt = (v, D) => {
    const u = clip(v / D); if (REN.domElement.parentNode !== holder) holder.appendChild(REN.domElement);
    const [go, dur] = o.move ?? [0, 1], k = sm((u - go) / dur), a = o.view, b = o.to ?? [a[0], a[1], a[2] * .88, a[3]];
    const q = a.map((x, i) => lerp(x, b[i], k)), t = new THREE.Vector3(q[0] - cx, 0, cy - q[1]), tl = q[3] * Math.PI / 180;
    cam.position.set(t.x, q[2] * Math.cos(tl), t.z + q[2] * Math.sin(tl)); cam.lookAt(t); cam.updateMatrixWorld();
    for (const f of updates) f(u, v, D);
    REN.render(scene, cam);
  };
  S.hooks.push(frameAt);
  note(o.note ?? (o.relief ? "map model · elevation: NOAA · height exaggerated" : "map · coastlines: Natural Earth"));
  return holder;
}

/* ---------- generic Three.js scene: fn(scene, cam, THREE) -> update(u, v, D) ---------- */
export function scene3(fn, o = {}) {
  if (!REN) { REN = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); REN.setSize(1920, 1080); REN.shadowMap.enabled = true; REN.domElement.style.cssText = "position:absolute;left:0;top:0"; }
  const holder = add(`<div></div>`); S.live = true;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(o.bg ?? "#0d1418");
  const cam = new THREE.PerspectiveCamera(o.fov ?? 35, 16 / 9, .05, 3000);
  scene.add(new THREE.AmbientLight("#ffffff", 1.4)); const sun = new THREE.DirectionalLight("#fff3e0", 2.2); sun.position.set(-6, 10, 8); scene.add(sun);
  const upd = fn(scene, cam, THREE);
  S.hooks.push((v, D) => { if (REN.domElement.parentNode !== holder) holder.appendChild(REN.domElement); upd(clip(v / D), v, D); REN.render(scene, cam); });
  note(o.note ?? "schematic · not to scale");
  return holder;
}
/* screen position of a 3D point (for HTML labels) */
export const scr = (cam, p) => { const w = p.clone().project(cam); return [(w.x + 1) * 960, (1 - w.y) * 540]; };

/* ---------- build + animate ---------- */
export async function build(R) {
  const still = +new URLSearchParams(location.search).get("n");
  const Z = await (await fetch("../zaman.json", { cache: "no-store" })).json();
  const ROWS = Math.max(Z.cumleler.length, still),   // rows past the script = thumbnails
     shots = [], anims = [];
  const start = Z.cumleler.map((c, i) => i ? c.bas - .15 : 0);
  for (let n = 1; n <= ROWS; n++) {
    if (still && n !== still) continue;
    S = document.createElement("div"); S.className = "shot"; S.hooks = []; N = n; document.body.appendChild(S);
    R[n]();
    const el = shots[n] = S, D = n > Z.cumleler.length ? 8 : (start[n] ?? Z.sure) - start[n - 1], list = el.hooks.map(f => v => f(v, D));
    const ink = el.querySelector("g.ink");
    if (ink) {                                      // chalk: draw strokes and write words one after another
      const parts = [...ink.querySelectorAll("path,rect,circle,ellipse,text")].filter(p => !p.closest(".old"));
      parts.forEach((p, i) => {
        const a = (p.closest("[data-at]") ? +p.closest("[data-at]").dataset.at + .015 * i / parts.length : .02 + .7 * i / parts.length) * D;
        const dur = clip(1.4 * D / parts.length, .3, 1);
        if (p.tagName === "text") list.push(v => { const k = ease.sine(prog(v - a, 0, Math.min(dur, .8))); p.style.clipPath = k < 1 ? `inset(-30% ${(1 - k) * 105}% -30% -5%)` : "none"; p.style.visibility = k > 0 ? "visible" : "hidden"; });
        else if (p.getAttribute("fill")) list.push(v => p.style.opacity = ease.sine(prog(v - a, 0, .8)));
        else list.push(v => { const L = p.getTotalLength(); draw(p, L ? ease.sine(prog(v - a, 0, dur)) : +(v > a)); });
      });
    }
    if (!el.live && !el.querySelector(".vp,img[src^='render/']")) {   // one slow camera move over desk and board rows
      const cam = document.createElement("div"); cam.className = "cam";
      for (const k of [...el.children]) if (!k.matches(".note,.clock,.cite")) cam.appendChild(k);
      el.prepend(cam);
      const mode = el.cam ?? ["push", "pull", "left", "push", "right"][n % 5], amount = ink ? .05 : .07;
      cam.style.transformOrigin = "50% 47%";
      list.push(v => { const p = ease.sine(prog(v, 0, D));
        if (mode === "none") return;
        cam.style.scale = 1 + (mode === "push" ? amount * p : mode === "pull" ? amount * (1 - p) : amount * .7);
        if (mode === "left" || mode === "right") cam.style.translate = `${(mode === "left" ? 1 : -1) * 34 * (p - .5)}px 0`; });
    }
    if (el.punch) {                                  // hard punch-in cuts: [[u, scale, x, y], ...]; note/clock/cite stay put
      const pw = document.createElement("div"); pw.className = "cam";
      for (const k of [...el.children]) if (!k.matches(".note,.clock,.cite")) pw.appendChild(k);
      el.prepend(pw);
      list.push(v => { let z = [0, 1, 960, 540]; for (const c of el.punch) if (v >= c[0] * D) z = c;
        pw.style.transformOrigin = `${z[2]}px ${z[3]}px`; pw.style.transform = `scale(${z[1]})`; });
    }
    anims[n] = list;
  }
  await Promise.all([...document.images].map(i => i.decode().catch(() => console.log("missing", i.src))));
  await document.fonts.ready;
  for (const s of shots) if (s) s.style.display = "none";
  const raf = window.requestAnimationFrame.bind(window);   // renderer screenshots after rAF: wait for swapped frames
  window.requestAnimationFrame = f => Promise.all(pending).then(() => raf(f));
  let on = 0;
  window.seek = t => {
    let n = 1; while (n < ROWS && t >= start[n]) n++;
    if (still) n = still;
    if (n !== on) { if (on) shots[on].style.display = "none"; shots[n].style.display = ""; on = n; }
    pending.length = 0;
    for (const f of anims[n]) f(t - (start[n - 1] ?? 0));
    document.body.style.opacity = still ? 1 : prog(t, 0, .35) * (1 - prog(t, Z.sure - .8, .8));
  };
  window.__duration = Z.sure;
  const u = +(new URLSearchParams(location.search).get("u") ?? .93);
  window.seek(!still ? 0 : still > Z.cumleler.length ? 8 * u : start[still - 1] + u * ((start[still] ?? Z.sure) - start[still - 1]));
  window.READY = window.__ready = true;
}
export const rowEl = () => S;
