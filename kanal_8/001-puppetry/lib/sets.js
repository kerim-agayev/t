// 3D sets. Each: { root, p: { name: () => Vector3 }, update(s, t) }. s = state from the shot list.
// Own geometry (Three.js primitives), generic designs: reconstructions to explain mechanisms, no real character likeness.
import { THREE, V, mat, mesh, box, ball, cyl, cap, canvasTex, stripes, lines, rod, figure, walk, wp, ease, clamp01, lerp } from './kit.js';

const WOOD = 0x4a2c16, DARK = 0x16110f, VELVET = 0x5a1620, IRON = 0x3a3d42, BLACK = 0x0d0c0f;
const room = (root, { floor = 0x1a120c, size = 30 } = {}) => {
  const f = mesh(new THREE.PlaneGeometry(size, size), mat(floor, { roughness: 0.95 }), root);
  f.rotation.x = -Math.PI / 2;
  root.add(new THREE.HemisphereLight(0x3a3248, 0x0a0606, 0.6));
};
const spot = (root, x, y, z, tx, ty, tz, i = 30, color = 0xffe2b8, angle = 0.5) => {
  const s = new THREE.SpotLight(color, i, 0, angle, 0.5, 1.6);
  s.position.set(x, y, z); s.target.position.set(tx, ty, tz);
  s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0004;
  root.add(s, s.target); return s;
};
const P = (o) => () => wp(o);

/** Proscenium stage used by marionette and pupi sets. */
function stage(root, { w = 3, top = 1.15, depth = 1.6 } = {}) {
  box(w + 0.6, 0.6, depth, mat(WOOD, { roughness: 0.8 }), root, 0, -0.3, 0);
  const bd = mesh(new THREE.PlaneGeometry(w + 0.6, 3), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, W, H) => {
    const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, '#1c2238'); r.addColorStop(0.7, '#3a3a50'); r.addColorStop(1, '#2a2018');
    g.fillStyle = r; g.fillRect(0, 0, W, H);
    g.fillStyle = '#141420'; for (let i = 0; i < 7; i++) { const x = i * 80 + 10, h2 = 60 + (i * 37) % 70; g.fillRect(x, H * 0.72 - h2, 46, h2); g.fillRect(x + 8, H * 0.72 - h2 - 18, 10, 18); g.fillRect(x + 28, H * 0.72 - h2 - 18, 10, 18); }
  }), roughness: 0.9 }), root);
  bd.position.set(0, 1.2, -depth / 2 + 0.05);
  const vel = new THREE.MeshStandardMaterial({ map: stripes('#5a1620', '#4a111a', 24), roughness: 0.85 });
  return [box(0.3, top + 0.8, 0.12, vel, root, -w / 2 - 0.15, (top + 0.8) / 2, depth / 2 - 0.1),
    box(0.3, top + 0.8, 0.12, vel, root, w / 2 + 0.15, (top + 0.8) / 2, depth / 2 - 0.1),
    box(w + 0.6, 0.45, 0.12, vel, root, 0, top + 0.22, depth / 2 - 0.1),
    box(w + 0.7, 0.06, 0.16, mat(0xb08030, { metalness: 0.6, roughness: 0.4 }), root, 0, top, depth / 2 - 0.06)];
}

// ---------------------------------------------------------------- marionette (strings from above)
export function marionetteSet() {
  const root = new THREE.Group(); room(root); const front = stage(root);
  spot(root, 1.5, 3.2, 3, 0, 0.4, 0, 40); spot(root, -2, 3.5, 1.5, 0, 1.2, 0, 14, 0xb8c8ff);
  const f = figure({ h: 0.72, cloth: 0x2f5a7a, legs: 0x2a2620, skin: 0xe0bc94 });
  root.add(f.root);
  box(0.16, 0.025, 0.11, mat(0x1a1a1a), f.j.head, 0, 0.12, 0); // hat brim
  cyl(0.045, 0.05, 0.07, mat(0x1a1a1a), f.j.head, 0, 0.16, 0);
  const ctl = new THREE.Group(); root.add(ctl);
  const W = mat(0xc89a60, { roughness: 0.6 });
  box(0.04, 0.03, 0.34, W, ctl); box(0.2, 0.03, 0.035, W, ctl, 0, 0.0, 0);
  const leg = new THREE.Group(); leg.position.z = 0.17; ctl.add(leg); box(0.26, 0.025, 0.03, W, leg);
  const hb = new THREE.Group(); hb.position.set(0, 0.04, -0.06); ctl.add(hb); box(0.3, 0.02, 0.025, W, hb);
  const end = (g, x, z) => { const o = new THREE.Object3D(); o.position.set(x, 0, z); g.add(o); return o; };
  const C = { hL: end(ctl, -0.1, 0), hR: end(ctl, 0.1, 0), back: end(ctl, 0, -0.17), kL: end(leg, -0.13, 0), kR: end(leg, 0.13, 0), aL: end(hb, -0.15, 0), aR: end(hb, 0.15, 0) };
  const arm = new THREE.Group(); ctl.add(arm);
  cap(0.035, 0.08, mat(0xc9966c), arm, 0, 0.05, 0); cap(0.04, 0.9, mat(0x2a2a30), arm, 0, 0.55, -0.1).rotation.x = 0.25;
  const str = lines(root, 0xf3e6c8, 1.6, 0.9);
  spot(root, 0.5, 2.8, -3, 0, 0.8, 0, 26, 0xffe2b8, 0.6);
  const update = (s, t) => {
    for (const o of front) o.visible = !s.open;
    const ph = t * 3.2 * (s.walk ?? 1);
    const x = s.x ?? (0.5 * Math.sin(t * 0.35));
    f.root.position.set(x, 0, 0);
    f.pose(s.walk === 0 ? { shL: [-0.2, 0.1], shR: [-1.2 * (s.wave || 0), 0.3], elR: -0.4 } : walk(ph, s.walk ?? 1));
    f.root.rotation.y = s.turn ?? 0.35 * Math.cos(t * 0.35);
    ctl.position.set(x, 1.75 + 0.01 * Math.sin(ph * 2), 0.02);
    ctl.rotation.set(0.05 * Math.sin(ph), f.root.rotation.y, 0);
    leg.rotation.z = (s.walk ?? 1) * 0.3 * Math.sin(ph);
    root.updateMatrixWorld(true);
    str.set([[C.hL, f.pt.headL], [C.hR, f.pt.headR], [C.back, f.pt.back], [C.kL, f.pt.kneeL], [C.kR, f.pt.kneeR], [C.aL, f.pt.handL], [C.aR, f.pt.handR]].map(([a, b]) => [wp(a), wp(b)]));
  };
  return { root, update, p: { ctl: () => wp(ctl).add(V(0, 0.05, 0)), head: P(f.pt.top), hand: P(f.pt.handR), knee: P(f.pt.kneeL), strings: () => wp(ctl).lerp(wp(f.pt.headR), 0.5) } };
}

// ---------------------------------------------------------------- Opera dei Pupi (iron rods + strings)
function knight(h, colour) {
  const steel = mat(0xb8bcc4, { metalness: 0.85, roughness: 0.3 }), gold = mat(0xc9a040, { metalness: 0.8, roughness: 0.35 });
  const f = figure({ h, clothMat: steel, legs: 0x8a8e96, skin: 0xd9b48c, headMat: steel });
  const plume = cyl(0.002, 0.03 * h, 0.16 * h, mat(colour), f.j.head, 0, 0.2 * h, -0.02 * h); plume.rotation.x = -0.5;
  box(0.1 * h, 0.012 * h, 0.012 * h, gold, f.j.head, 0, 0.075 * h, 0.065 * h); // visor slit trim
  const skirt = cyl(0.12 * h, 0.17 * h, 0.16 * h, mat(colour, { roughness: 0.8 }), f.j.pelvis, 0, -0.04 * h, 0, 8);
  skirt.scale.z = 0.6;
  const sh = cyl(0.12 * h, 0.12 * h, 0.015 * h, mat(colour, { metalness: 0.3, roughness: 0.5 }), f.j.elL, 0.03 * h, -0.09 * h, 0.03 * h);
  sh.rotation.z = Math.PI / 2; cyl(0.03 * h, 0.03 * h, 0.02 * h, gold, sh, 0, 0.01 * h, 0);
  const sw = new THREE.Group(); f.pt.handR.add(sw);
  box(0.012 * h, 0.42 * h, 0.03 * h, steel, sw, 0, 0.2 * h, 0.02 * h); box(0.1 * h, 0.015 * h, 0.02 * h, gold, sw, 0, -0.005 * h, 0.02 * h);
  sw.rotation.x = -1.2;
  return f;
}
export function pupiSet() {
  const root = new THREE.Group(); room(root); const front = stage(root, { top: 1.6, w: 3.2 });
  spot(root, 1.8, 3.6, 3.2, 0, 0.6, 0, 46); spot(root, -2.2, 3, 1, 0, 1.2, 0, 14, 0xb8c8ff);
  const k1 = knight(1.0, 0xa02020), k2 = knight(1.4, 0x20508a);
  root.add(k1.root, k2.root);
  const iron = mat(IRON, { metalness: 0.7, roughness: 0.45 });
  const mk = (k) => ({ head: rod(root, 0.009, iron), arm: rod(root, 0.006, iron), str: lines(root, 0xf3e6c8, 1.5, 0.85), grip: cap(0.035, 0.08, mat(0xc9966c), root) });
  const R1 = mk(k1), R2 = mk(k2);
  const ruler = new THREE.Group(); root.add(ruler);
  box(0.03, 1.4, 0.03, mat(0xe8dcc0), ruler, 0, 0.7, 0);
  for (let i = 0; i <= 14; i++) box(i % 5 ? 0.04 : 0.08, 0.006, 0.032, mat(0x201810), ruler, 0.02, i * 0.1, 0);
  const pose = (k, R, t, x, act) => {
    k.root.position.set(x, 0, 0);
    const sw = act * (0.5 + 0.5 * Math.sin(t * 2.4));
    k.pose({ shR: [-0.4 - 1.6 * sw, 0.35], elR: -0.5, shL: [-0.6, 0.25], elL: -1.1, hipL: 0.15 * Math.sin(t * 2.4) * act, hipR: -0.15 * Math.sin(t * 2.4) * act, head: [0.05, 0.15 * Math.sin(t), 0], lean: -0.08 * sw });
    k.root.rotation.y = act ? 0.25 * Math.sin(t * 0.7) - 0.2 : 0.15;
    root.updateMatrixWorld(true);
    const ht = wp(k.pt.top), hr = wp(k.pt.handR), hl = wp(k.pt.handL);
    const top = V(ht.x, 2.75, ht.z - 0.05);
    R.head.set(ht.clone().add(V(0, -0.05, 0)), top); R.arm.set(hr, V(hr.x + 0.05, 2.7, hr.z - 0.1));
    R.grip.position.copy(top).add(V(0, 0.04, 0));
    R.str.set([[V(hl.x - 0.02, 2.7, hl.z - 0.1), hl]]);
  };
  const update = (s, t) => {
    for (const o of front) o.visible = !!s.closed;
    const two = !!s.two;
    k2.root.visible = R2.head.o.visible = R2.arm.o.visible = R2.grip.visible = two; R2.str.o.visible = two;
    ruler.visible = two;
    if (two) { pose(k1, R1, t, -0.55, 0); pose(k2, R2, t, 0.6, 0); ruler.position.set(0, 0, 0.1); }
    else pose(k1, R1, t, 0, 1);
  };
  return { root, update, p: { headRod: () => wp(k1.pt.top).add(V(0, 0.45, 0)), armRod: () => wp(k1.pt.handR).lerp(V(wp(k1.pt.handR).x, 2.7, 0), 0.4), str: () => wp(k1.pt.handL).add(V(-0.02, 0.4, -0.05)), k1: () => wp(k1.pt.top).add(V(0, 0.08, 0)), k2: () => wp(k2.pt.top).add(V(0, 0.08, 0)), shield: () => wp(k1.j.elL) } };
}

// ---------------------------------------------------------------- shadow screen (style frame golge.html)
/** Generic Ottoman-style shadow figure, own drawing: translucent coloured hide with punched holes. */
function shadowFigureTex(variant) {
  return canvasTex(512, 900, (g, W, H) => {
    g.translate(W / 2, 0);
    const col = variant ? ['#8a3a1c', '#d2a040', '#2e5a6a'] : ['#3a5a2a', '#c04a28', '#d8b050'];
    g.globalAlpha = 0.92;
    // hat
    g.fillStyle = '#1a1210'; g.beginPath();
    if (variant) { g.ellipse(0, 120, 70, 95, 0, Math.PI, 0); g.fill(); g.fillRect(-90, 112, 180, 22); }
    else { g.ellipse(-10, 110, 60, 80, -0.25, Math.PI, 0); g.fill(); g.beginPath(); g.arc(0, 108, 74, 0, Math.PI); g.fill(); }
    // face
    g.fillStyle = '#e0b88a'; g.beginPath(); g.ellipse(10, 185, 58, 62, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(60, 170); g.lineTo(98, 196); g.lineTo(60, 205); g.fill(); // nose
    g.fillStyle = '#1a1210'; g.beginPath(); g.ellipse(0, 238, 46, variant ? 40 : 22, 0, 0, Math.PI); g.fill(); // beard
    g.beginPath(); g.arc(30, 172, 9, 0, 7); g.fill();
    // tunic
    g.fillStyle = col[0]; g.beginPath(); g.moveTo(-70, 260); g.lineTo(80, 260); g.lineTo(120, 600); g.lineTo(-110, 600); g.closePath(); g.fill();
    g.fillStyle = col[1]; g.fillRect(-90, 380, 190, 30);
    g.fillStyle = col[2]; g.beginPath(); g.moveTo(-110, 600); g.lineTo(120, 600); g.lineTo(130, 760); g.lineTo(-120, 760); g.fill();
    // arm (forward)
    g.fillStyle = col[0]; g.save(); g.translate(60, 290); g.rotate(-0.9); g.fillRect(-18, 0, 36, 170); g.fillStyle = '#e0b88a'; g.beginPath(); g.arc(0, 180, 22, 0, 7); g.fill(); g.restore();
    // legs + shoes
    g.fillStyle = '#5a3a22'; g.fillRect(-60, 760, 40, 90); g.fillRect(30, 760, 40, 90);
    g.fillStyle = '#1a1210'; g.fillRect(-70, 840, 70, 26); g.fillRect(25, 840, 80, 26);
    // punched holes
    g.globalCompositeOperation = 'destination-out';
    for (let y = 300; y < 740; y += 34) for (let x = -80; x < 100; x += 34) if (((x + y) / 34) % 2 === 0) { g.beginPath(); g.arc(x + 10, y, 5, 0, 7); g.fill(); }
  });
}
export async function shadowSet() {
  const root = new THREE.Group();
  const floor = mesh(new THREE.PlaneGeometry(30, 30), mat(0x1a120c, { roughness: 0.95 }), root); floor.rotation.x = -Math.PI / 2;
  root.add(new THREE.HemisphereLight(0x2c2638, 0x0a0606, 0.5));
  const wayang = await new THREE.TextureLoader().loadAsync('stil/img/wayang_cut.png'); wayang.colorSpace = THREE.SRGBColorSpace;
  const texA = shadowFigureTex(0), texB = shadowFigureTex(1);
  const glow = canvasTex(640, 440, (g) => {
    const r = g.createRadialGradient(320, 150, 10, 320, 200, 400);
    r.addColorStop(0, '#fff3cf'); r.addColorStop(0.4, '#f3cf8a'); r.addColorStop(1, '#8a5626');
    g.fillStyle = r; g.fillRect(0, 0, 640, 440); g.globalAlpha = 0.06; g.fillStyle = '#5a3a1a'; for (let y = 0; y < 440; y += 3) g.fillRect(0, y, 640, 1);
  });
  const SW = 3.0, SH = 2.2, SY = 1.5;
  mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: glow, side: THREE.DoubleSide }), root, 0, SY, 0).castShadow = false;
  const wood = mat(WOOD, { roughness: 0.75 });
  for (const [w, h, x, y] of [[SW + 0.2, 0.1, 0, SY + SH / 2 + 0.05], [SW + 0.2, 0.1, 0, SY - SH / 2 - 0.05], [0.1, SH + 0.2, -SW / 2 - 0.05, SY], [0.1, SH + 0.2, SW / 2 + 0.05, SY]]) box(w, h, 0.08, wood, root, x, y, 0);
  for (const sx of [-1, 1]) box(0.1, 0.4, 0.1, wood, root, sx * (SW / 2 + 0.05), 0.1, 0);
  const LAMP = V(-0.2, 2.35, -1.3);
  const lamp = new THREE.Group(); lamp.position.copy(LAMP); root.add(lamp);
  const brass = mat(0xb08030, { emissive: 0x5a3810, metalness: 0.6, roughness: 0.4 });
  lamp.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 12, 0, 7, Math.PI / 2, Math.PI / 2), brass));
  cyl(0.008, 0.008, 1.4, brass, lamp, 0, 0.7, 0);
  const flame = ball(0.05, new THREE.MeshBasicMaterial({ color: 0xffe2a0 }), lamp, 0, 0.1, 0); flame.scale.set(0.6, 1.6, 0.6);
  const halo = mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (q) => { const rr = q.createRadialGradient(64, 64, 2, 64, 64, 64); rr.addColorStop(0, 'rgba(255,220,150,.9)'); rr.addColorStop(1, 'rgba(255,180,90,0)'); q.fillStyle = rr; q.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), lamp, 0, 0.1, 0);
  const light = new THREE.PointLight(0xffc27a, 9, 8, 1.4); light.position.copy(LAMP).add(V(0, 0.1, 0)); root.add(light);
  const FIG_Z = -0.22;
  const k = (LAMP.z - 0.005) / (LAMP.z - FIG_Z);
  const ironRod = mat(0x6a4a2a, { roughness: 0.6 });
  const mkFig = () => {
    const fig = mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.8 }), root);
    const sh = mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }), root); sh.renderOrder = 2; sh.castShadow = false;
    const r = rod(root, 0.008, ironRod), hand = cap(0.06, 0.18, mat(0x8a5a3a), root);
    return { fig, sh, r, hand };
  };
  const F = [mkFig(), mkFig()];
  const setTex = (o, tex, H, colour) => {
    const W = H * tex.image.width / tex.image.height;
    if (o.fig.material.map !== tex) { o.fig.material.map = tex; o.fig.material.needsUpdate = true; o.sh.material.map = tex; o.sh.material.needsUpdate = true; }
    o.fig.scale.set(W, H, 1);
    o.sh.material.color.set(colour ? 0xffffff : 0x000000); o.sh.material.opacity = colour ? 0.95 : 0.85;
    o.H = H;
  };
  const place = (o, x, y, rz, flip, karagoz) => {
    o.fig.position.set(x, y, FIG_Z); o.fig.rotation.set(0, flip ? Math.PI : 0, rz);
    o.sh.position.set(LAMP.x + (x - LAMP.x) * k, LAMP.y + (y - LAMP.y) * k, 0.006);
    o.sh.scale.set(o.fig.scale.x * k * (flip ? -1 : 1), o.fig.scale.y * k, 1); o.sh.rotation.z = rz;
    // Karagöz: rod from behind into the figure; wayang: central rod from below
    const a = karagoz ? V(x, y + 0.05, FIG_Z - 0.01) : V(x + 0.02, y - o.H / 2 + 0.05, FIG_Z - 0.01);
    const b = karagoz ? V(x + 0.05, y - 0.15, FIG_Z - 0.75) : V(x + 0.02, y - o.H / 2 - 0.55, FIG_Z - 0.05);
    o.r.set(a, b); o.hand.position.copy(b); o.hand.rotation.x = karagoz ? 1.2 : 0;
  };
  const update = (s, t) => {
    const kind = s.fig || 'wayang', pair = kind === 'pair';
    const kar = kind !== 'wayang';
    setTex(F[0], kind === 'wayang' ? wayang : texA, kind === 'wayang' ? 1.95 : 1.2, kar);
    setTex(F[1], texB, 1.2, true);
    for (const p of ['fig', 'sh', 'hand']) F[1][p].visible = pair;
    F[1].r.o.visible = pair;
    const w = s.walk ?? 1;
    if (pair) {
      const a = Math.sin(t * 2.2), b = Math.sin(t * 2.2 + 1.7);
      place(F[0], -0.55 + 0.04 * a, 1.45 + 0.05 * Math.abs(a), 0.06 * a, false, true);
      place(F[1], 0.55 + 0.04 * b, 1.45 + 0.05 * Math.abs(b), -0.06 * b, true, true);
    } else {
      const x = -0.2 + 0.45 * Math.sin(t * 0.45) * w, y = (kar ? 1.45 : 1.5) + 0.04 * Math.sin(t * 2.1) * w;
      place(F[0], x, y, 0.05 * Math.sin(t * 1.3) * w, false, kar);
    }
    const fl = 0.5 + 0.5 * Math.sin(t * 9) * Math.sin(t * 3.7);
    light.intensity = 8 + 2 * fl; flame.scale.y = 1.4 + 0.4 * fl; halo.material.opacity = 0.8 + 0.2 * fl;
  };
  return { root, update, p: { lamp: () => LAMP.clone().add(V(0, 0.25, 0)), screen: () => V(1.0, 0.75, 0), fig: () => F[0].fig.position.clone().add(V(-0.15, F[0].H / 2 + 0.05, 0)), rod: () => F[0].hand.position.clone().add(V(0.1, -0.05, 0)), figB: () => F[1].fig.position.clone().add(V(0, F[1].H / 2 + 0.05, 0)) } };
}

// ---------------------------------------------------------------- wayang golek (rods from below)
export function golekSet() {
  const root = new THREE.Group(); room(root, { floor: 0x140e0a });
  spot(root, 1.2, 2.6, 2.6, 0, 1.0, 0, 30); spot(root, -1.5, 0.2, 1.5, 0, 0.9, 0, 10, 0xb8c8ff); spot(root, 1.2, 0.3, -2.2, 0, 0.6, 0, 26, 0xffe2b8, 0.7);
  const ledge = box(2.4, 0.62, 0.2, mat(0x4a3a2a, { roughness: 0.9 }), root, 0, 0.31, 0.4); // plain stage ledge (no claim about its material)
  ledge.castShadow = false;
  const g = new THREE.Group(); root.add(g);
  const wood = mat(0x9a6a3a, { roughness: 0.55 }), gold = mat(0xc9a040, { metalness: 0.7, roughness: 0.35 }), red = mat(0x8a1a1a);
  const f = figure({ h: 0.62, skin: 0xb07a40, cloth: 0x1a3a5a, noLegs: true, headMat: wood, slim: 0.9 });
  f.root.position.y = 0.6; g.add(f.root);
  cyl(0.05, 0.03, 0.06, gold, f.j.head, 0, 0.1, 0).scale.z = 0.8; // crown
  box(0.012, 0.03, 0.03, red, f.j.head, 0, 0.055, 0.05); // nose ridge
  const skirt = mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.42, 20, 1, true), new THREE.MeshStandardMaterial({ map: stripes('#7a3a1a', '#c9a040', 18), side: THREE.DoubleSide, transparent: true, opacity: 1, roughness: 0.85 }), f.j.pelvis, 0, -0.17, 0);
  const central = rod(root, 0.012, mat(0x6a4a2a)), rL = rod(root, 0.004, mat(0x3a2a1a)), rR = rod(root, 0.004, mat(0x3a2a1a));
  const hand = cap(0.05, 0.12, mat(0xc9966c), root), hL = cap(0.03, 0.06, mat(0xc9966c), root);
  const update = (s, t) => {
    ledge.visible = !(s.see > 0.5);
    skirt.material.opacity = 1 - 0.75 * (s.see || 0); skirt.material.depthWrite = !(s.see > 0.5);
    const turn = (s.turn ?? 1) * 0.9 * Math.sin(t * 1.1);
    g.position.x = 0.25 * Math.sin(t * 0.4);
    f.pose({ head: [0.05, turn, 0], shL: [-0.5 - 0.4 * Math.sin(t * 1.7), 0.3], elL: -0.9, shR: [-0.3 + 0.3 * Math.sin(t * 1.3), 0.25], elR: -0.6, twist: 0.15 * Math.sin(t * 0.8) });
    root.updateMatrixWorld(true);
    const nk = wp(f.j.neck), base = V(nk.x, 0.05, nk.z + 0.02);
    central.set(base, nk); hand.position.copy(base).add(V(0, 0.02, 0));
    const a = wp(f.pt.handL), b = wp(f.pt.handR);
    const la = V(a.x - 0.15, 0.25, a.z + 0.12), lb = V(b.x + 0.15, 0.25, b.z + 0.12);
    rL.set(la, a); rR.set(lb, b); hL.position.copy(la);
  };
  return { root, update, p: { head: () => wp(f.pt.top), central: () => wp(f.j.pelvis).add(V(0, -0.3, 0)), handRod: () => wp(f.pt.handR).lerp(V(wp(f.pt.handR).x + 0.15, 0.25, 0), 0.5), neck: () => wp(f.j.neck) } };
}

// ---------------------------------------------------------------- Bunraku (three visible puppeteers)
export function bunrakuSet() {
  const root = new THREE.Group(); room(root, { floor: 0x1e1610 });
  spot(root, 2.2, 4.2, 4, 0, 1.0, 0, 70); spot(root, -3, 3, 0.5, 0, 1.3, 0, 22, 0xb8c8ff);
  const rim = new THREE.DirectionalLight(0xc8d8ff, 1.6); rim.position.set(-2, 3, -4); root.add(rim);
  // back wall (plain gold screen), lit so black costumes read as silhouettes
  mesh(new THREE.PlaneGeometry(10, 4.5), mat(0xb08a50, { roughness: 0.9 }), root, 0, 2.2, -1.8);
  spot(root, 0, 4, 1, 0, 1.5, -1.8, 30, 0xffd8a0, 0.8);
  const kim = mat(0x9a2a3a, { roughness: 0.8 }), obi = mat(0xc9a040, { roughness: 0.6 });
  const pup = figure({ h: 1.4, skin: 0xf0e0d0, cloth: 0x9a2a3a, legs: 0x2a2a40, slim: 0.85, headR: 0.06 });
  root.add(pup.root);
  cyl(0.15, 0.24, 0.55, kim, pup.j.pelvis, 0, -0.08, 0, 20).scale.z = 0.75; // kimono skirt
  box(0.3, 0.1, 0.19, obi, pup.j.torso, 0, 0.12, 0);
  ball(0.1, mat(0x141010), pup.j.head, 0, 0.11, -0.02).scale.set(1.05, 0.8, 1.0); // hair
  const blk = mat(BLACK, { roughness: 0.95 });
  const mkMan = (h) => {
    const m = figure({ h, clothMat: blk, legs: BLACK, skin: BLACK, headMat: blk, slim: 1.15 });
    cyl(0.16 * h * 0.6, 0.2 * h * 0.6, 0.5 * h * 0.6, blk, m.j.pelvis, 0, -0.1 * h, 0, 16); // hakama-like skirt
    root.add(m.root); return m;
  };
  const main = mkMan(1.8), left = mkMan(1.72), foot = mkMan(1.7);
  const armR = (m, s) => rod(root, 0.045, blk);
  const A = { mainR: armR(), mainL: armR(), leftR: armR(), footL: armR(), footR: armR() };
  const sh = (m, s) => wp(m.j['sh' + s]);
  // head close-up object (separate, at x = 6)
  const H = new THREE.Group(); H.position.set(6, 1.4, 0); root.add(H); H.visible = false;
  spot(root, 7.5, 3, 3, 6, 1.4, 0, 40, 0xffe2b8, 0.4);
  const head = ball(0.22, mat(0xf0e0d0, { roughness: 0.5 }), H, 0, 0.25, 0); head.scale.set(0.85, 1.05, 0.9);
  ball(0.235, mat(0x141010), H, 0, 0.33, -0.04).scale.set(0.9, 0.85, 0.95);
  const eyes = [], brows = [];
  for (const s of [-1, 1]) {
    eyes.push(ball(0.028, mat(0x101010, { roughness: 0.2 }), H, s * 0.075, 0.27, 0.17));
    const b = box(0.07, 0.012, 0.01, mat(0x101010), H, s * 0.075, 0.33, 0.185); brows.push(b);
  }
  cyl(0.03, 0.035, 0.75, mat(0x8a6a4a), H, 0, -0.33, 0); // grip stick (dogushi)
  const lev = [box(0.012, 0.06, 0.012, mat(0xc9a040, { metalness: 0.6 }), H, 0.04, -0.25, 0.03), box(0.012, 0.06, 0.012, mat(0xc9a040, { metalness: 0.6 }), H, -0.04, -0.35, 0.03)];
  const hstr = lines(root, 0xf3e6c8, 2, 0.95);
  const update = (s, t) => {
    const g = 0.5 + 0.5 * Math.sin(t * 1.3), stepP = t * 1.6;
    pup.root.position.set(0.15 * Math.sin(t * 0.5), 0.18 + 0.01 * Math.sin(stepP * 2), 0.3);
    pup.root.rotation.y = 0.35 + 0.15 * Math.sin(t * 0.5);
    pup.pose({ head: [0.25 * g, 0.3 * Math.sin(t * 0.7), -0.15 * g], lean: 0.12 * g, shR: [-0.6 - 0.6 * g, 0.2], elR: -1.4 * g, shL: [-0.9 * g, 0.35], elL: -1.6 * g, hipL: 0.25 * Math.sin(stepP), hipR: -0.25 * Math.sin(stepP), knL: 0.25 * Math.max(0, Math.sin(stepP)), knR: 0.25 * Math.max(0, -Math.sin(stepP)) });
    root.updateMatrixWorld(true);
    const pr = pup.root.position, ry = pup.root.rotation.y;
    const off = (dx, dz) => V(pr.x + dx * Math.cos(ry) + dz * Math.sin(ry), 0, pr.z - dx * Math.sin(ry) + dz * Math.cos(ry));
    const m0 = off(0.25, -0.5); main.root.position.copy(m0); main.root.rotation.y = ry; main.pose({ lean: 0.1, head: [0.35, 0, 0] });
    const l0 = off(-0.85, -0.25); left.root.position.copy(l0); left.root.rotation.y = ry + 0.5; left.pose({ lean: 0.25, head: [0.4, 0, 0] });
    const f0 = off(0.55, -0.1); foot.root.position.set(f0.x, -0.55, f0.z); foot.root.rotation.y = ry; foot.pose({ lean: 0.9, head: [0.2, 0, 0], hipL: -1.3, hipR: -1.3, knL: 1.8, knR: 1.8 });
    root.updateMatrixWorld(true);
    for (const m of [main, left, foot]) for (const sd of ['L', 'R']) m.j['sh' + sd].visible = false;
    A.mainR.set(sh(main, 'R'), wp(pup.pt.handR)); A.mainL.set(sh(main, 'L'), wp(pup.pt.back));
    A.leftR.set(sh(left, 'R'), wp(pup.pt.handL));
    A.footL.set(sh(foot, 'L'), wp(pup.pt.footL).add(V(0, 0.05, 0))); A.footR.set(sh(foot, 'R'), wp(pup.pt.footR).add(V(0, 0.05, 0)));
    // head close-up: lever pulls eyes and brows
    H.visible = !!s.head;
    const lv = 0.5 + 0.5 * Math.sin(t * 2.2);
    lev[0].position.y = -0.25 - 0.03 * lv; lev[1].position.y = -0.35 - 0.03 * (1 - lv);
    for (const b of brows) b.position.y = 0.33 + 0.02 * lv;
    for (const e of eyes) e.scale.y = 1 - 0.7 * (1 - lv) * (s.blink || 0);
    hstr.set([[wp(lev[0]).add(V(0, 0.03, 0)), wp(brows[0])], [wp(lev[0]).add(V(0, 0.03, 0)), wp(brows[1])], [wp(lev[1]).add(V(0, 0.03, 0)), wp(eyes[0])], [wp(lev[1]).add(V(0, 0.03, 0)), wp(eyes[1])]]);
    hstr.o.material.opacity = s.strings ?? 0.95; hstr.o.visible = !!s.head;
  };
  return { root, update, p: { head: () => wp(pup.pt.top), main: () => wp(main.pt.top), left: () => wp(left.pt.top), foot: () => wp(foot.pt.top), pupHand: () => wp(pup.pt.handR), pupFoot: () => wp(pup.pt.footL), hHead: () => V(6, 1.98, 0), hEye: () => wp(eyes[1]), hLever: () => wp(lev[0]), hGrip: () => V(6, 0.85, 0) } };
}

// ---------------------------------------------------------------- glove puppet booth + glove close-up + swazzle
function hand(parent, skin, sc = 1) {
  const S = mat(skin);
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(sc);
  box(0.09, 0.1, 0.035, S, g, 0, 0, 0);
  const fing = {};
  // index up (into head), thumb and middle out (arms), ring + little folded
  fing.index = cap(0.011, 0.07, S, g, -0.0, 0.1, 0);
  fing.thumb = cap(0.012, 0.05, S, g, -0.06, 0.04, 0.01); fing.thumb.rotation.z = 1.1;
  fing.middle = cap(0.011, 0.06, S, g, 0.055, 0.06, 0); fing.middle.rotation.z = -0.9;
  cap(0.01, 0.02, S, g, 0.03, 0.055, 0.02).rotation.x = 1.4; cap(0.009, 0.015, S, g, 0.042, 0.045, 0.02).rotation.x = 1.4;
  cap(0.035, 0.18, S, g, 0, -0.14, 0); // wrist
  return { g, fing };
}
function glovePuppet(parent, sc = 1, cloth = 0xb02020, clear = false) {
  const g = new THREE.Group(); parent.add(g); g.scale.setScalar(sc);
  const skin = clear ? new THREE.MeshStandardMaterial({ color: 0xf0c8a0, roughness: 0.5, transparent: true }) : mat(0xf0c8a0, { roughness: 0.5 });
  const head = new THREE.Group(); head.position.y = 0.16; g.add(head);
  ball(0.055, skin, head, 0, 0.0, 0).scale.set(0.95, 1.05, 1);
  const nose = cap(0.017, 0.04, mat(0xd07060), head, 0, -0.005, 0.06); nose.rotation.x = 1.2;
  cap(0.012, 0.03, mat(0xd07060), head, 0, -0.045, 0.045).rotation.x = -0.8; // chin
  cyl(0.004, 0.055, 0.09, mat(cloth), head, 0, 0.07, -0.01).rotation.x = -0.4; // jester cap
  ball(0.014, mat(0xe8d050), head, 0, 0.12, -0.04);
  const body = mesh(new THREE.CylinderGeometry(0.045, 0.085, 0.2, 20, 1, true), new THREE.MeshStandardMaterial({ color: cloth, side: THREE.DoubleSide, transparent: true, roughness: 0.85 }), g, 0, 0.05, 0);
  const arms = [-1, 1].map((s) => { const a = cap(0.018, 0.05, body.material, g, s * 0.08, 0.1, 0); a.rotation.z = -s * 1.0; ball(0.017, skin, a, 0, -0.045, 0); return a; });
  return { g, head, body, arms };
}
export function gloveSet() {
  const root = new THREE.Group(); room(root, { floor: 0x2a2418 });
  root.add(new THREE.HemisphereLight(0x9ab0d0, 0x2a2018, 0.9));
  spot(root, 2, 4, 4, 0, 1.6, 0, 45);
  // booth (striped), front wall can turn see-through
  const cloth = new THREE.MeshStandardMaterial({ map: stripes('#c03030', '#efe4cc', 10), transparent: true, roughness: 0.9, side: THREE.DoubleSide });
  const B = new THREE.Group(); root.add(B);
  const BW = 0.9, BD = 0.7, BH = 1.55;
  const front = box(BW, BH, 0.02, cloth, B, 0, BH / 2, BD / 2);
  box(BW, 0.5, 0.02, cloth, B, 0, BH + 0.5 + 0.25, BD / 2);
  box(0.02, 2.3, BD, cloth, B, -BW / 2, 1.15, 0); const side = box(0.02, 2.3, BD, cloth, B, BW / 2, 1.15, 0);
  box(BW, 2.3, 0.02, cloth, B, 0, 1.15, -BD / 2);
  box(BW + 0.08, 0.06, 0.12, mat(WOOD), B, 0, BH + 0.03, BD / 2 + 0.03); // playboard
  box(BW + 0.06, 0.08, BD + 0.06, mat(0xc03030), B, 0, 2.32, 0);
  // puppeteer inside: own block figure, arms up
  const man = figure({ h: 1.7, cloth: 0x3a4a5a, legs: 0x2a2a30 });
  man.root.position.set(0, 0, -0.05); B.add(man.root);
  man.pose({ shL: [-2.75, 0.25], elL: -0.15, shR: [-2.75, -0.05], elR: -0.15, head: [-0.25, 0, 0] });
  const pupR = glovePuppet(man.pt.handR, 1.2, 0xb02020), pupL = glovePuppet(man.pt.handL, 1.2, 0x2a5a9a);
  for (const p of [pupR, pupL]) { p.g.rotation.x = Math.PI; p.g.position.y = 0.0; }
  // glove close-up at x = 4
  const C = new THREE.Group(); C.position.set(4, 1.2, 0); root.add(C);
  spot(root, 5, 2.6, 2.5, 4, 1.3, 0, 30, 0xffe2b8, 0.4); spot(root, -3, 2.6, 2.5, -4, 1.2, 0, 26, 0xffe2b8, 0.35);
  const hd = hand(C, 0xd9a882, 2.2), gp = glovePuppet(C, 2.2, 0xb02020, true);
  const gpMats = new Set(); gp.g.traverse((o) => { if (o.material) { o.material.transparent = true; gpMats.add(o.material); } });
  gp.g.position.y = -0.02;
  // swazzle at x = -4: two metal strips bound around a tape
  const SZ = new THREE.Group(); SZ.position.set(-4, 1.2, 0); root.add(SZ);
  const metal = mat(0xd0d4d8, { metalness: 0.5, roughness: 0.3 });
  box(0.3, 0.012, 0.11, metal, SZ, 0, 0.012, 0); box(0.3, 0.012, 0.11, metal, SZ, 0, -0.012, 0);
  box(0.3, 0.004, 0.06, mat(0xf0ead8), SZ, 0, 0, 0);
  for (const x of [-0.11, 0.11]) box(0.025, 0.035, 0.115, mat(0xe8dcc0, { roughness: 0.9 }), SZ, x, 0, 0); // thread binding
  const update = (s, t) => {
    const see = s.see || 0;
    cloth.opacity = 1 - 0.8 * see; cloth.depthWrite = see < 0.5;
    for (const [i, p] of [pupR, pupL].entries()) {
      p.head.rotation.set(0.25 * Math.sin(t * 2.5 + i * 2), 0.5 * Math.sin(t * 1.4 + i), 0);
      p.arms.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * (1.0 + 0.4 * Math.sin(t * 3 + i + k)); });
    }
    man.j.shR.rotation.z = 0.05 * Math.sin(t * 1.2);
    for (const m of gpMats) { m.opacity = 1 - 0.75 * (s.glove || 0); m.depthWrite = !(s.glove > 0.5); }
    const w = Math.sin(t * 2.4);
    hd.fing.thumb.rotation.z = 1.1 + 0.25 * w; hd.fing.middle.rotation.z = -0.9 - 0.25 * w;
    gp.arms[0].rotation.z = 1.0 + 0.25 * w; gp.arms[1].rotation.z = -1.0 - 0.25 * w;
    gp.head.rotation.y = 0.3 * Math.sin(t * 1.1);
    SZ.rotation.set(0.5 + 0.1 * Math.sin(t * 0.6), t * 0.4, 0);
  };
  return { root, update, p: { booth: () => V(0, 2.45, 0.35), hands: () => wp(man.pt.handR).add(V(0, 0.45, 0)), man: () => wp(man.j.neck), index: () => V(4, 1.5, 0.05), thumb: () => V(4 - 0.17, 1.2 + 0.1, 0.05), middle: () => V(4 + 0.17, 1.2 + 0.12, 0.05), swazzle: () => V(-4, 1.32, 0) } };
}

// ---------------------------------------------------------------- ventriloquist figure (slot jaw, neck stick, lever)
export function ventSet() {
  const root = new THREE.Group(); room(root, { floor: 0x1a1410 });
  spot(root, 1.5, 3, 3, 0, 1.0, 0, 34); spot(root, -2, 2, -1, 0, 1.0, 0, 14, 0xb8c8ff);
  cyl(0.22, 0.22, 0.04, mat(WOOD), root, 0, 0.62, 0); for (const a of [0, 2.1, 4.2]) cyl(0.02, 0.02, 0.62, mat(WOOD), root, 0.15 * Math.cos(a), 0.31, 0.15 * Math.sin(a));
  const G = new THREE.Group(); G.position.y = 0.64; root.add(G);
  const suit = new THREE.MeshStandardMaterial({ color: 0x2a3a5a, transparent: true, roughness: 0.8 });
  const skin = mat(0xf0c8a0, { roughness: 0.45 });
  const torso = mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.34, 20, 1, true), suit, G, 0, 0.2, 0); torso.material.side = THREE.DoubleSide;
  mesh(new THREE.CircleGeometry(0.11, 20), suit, G, 0, 0.37, 0).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const a = cap(0.03, 0.2, suit, G, s * 0.14, 0.2, 0.02); a.rotation.z = s * 0.15; const l = cap(0.035, 0.3, suit, G, s * 0.06, 0.03, 0.18); l.rotation.x = Math.PI / 2; const l2 = cap(0.03, 0.26, suit, G, s * 0.06, -0.16, 0.34); }
  const head = new THREE.Group(); head.position.y = 0.45; G.add(head);
  const upper = ball(0.1, skin, head, 0, 0.06, 0); upper.scale.set(0.95, 1.0, 0.95);
  ball(0.104, mat(0x5a3018), head, 0, 0.1, -0.015).scale.set(0.95, 0.75, 0.95); // hair
  for (const s of [-1, 1]) { ball(0.018, mat(0xffffff), head, s * 0.035, 0.08, 0.085); ball(0.009, mat(0x101010), head, s * 0.035, 0.08, 0.1); }
  const jaw = box(0.1, 0.045, 0.08, skin, head, 0, -0.03, 0.025); // slot jaw drops straight down
  box(0.1, 0.004, 0.005, mat(0x301010), head, 0, -0.005, 0.068);
  const stick = cyl(0.012, 0.012, 0.36, mat(0x8a6a4a), G, 0, 0.27, 0);
  const lever = box(0.012, 0.012, 0.06, mat(0xc9a040, { metalness: 0.6 }), G, 0, 0.16, 0.02);
  const str = lines(root, 0xf3e6c8, 2, 0.9);
  const hnd = cap(0.04, 0.09, mat(0xc9966c), G, 0, 0.12, -0.05);
  const update = (s, t) => {
    const see = s.see || 0;
    suit.opacity = 1 - 0.8 * see; suit.depthWrite = see < 0.5;
    const talk = Math.max(0, Math.sin(t * 9) * Math.sin(t * 2.3));
    jaw.position.y = -0.03 - 0.03 * talk;
    lever.rotation.x = -0.5 * talk;
    head.rotation.set(0.05 * Math.sin(t * 1.1), 0.4 * Math.sin(t * 0.7), 0);
    stick.rotation.y = head.rotation.y;
    root.updateMatrixWorld(true);
    str.set(see > 0.3 ? [[wp(lever), wp(jaw)]] : []);
    hnd.visible = see > 0.3;
  };
  return { root, update, p: { stick: () => V(0, 0.95, 0), lever: () => wp(lever), jaw: () => wp(jaw).add(V(0.06, 0, 0.05)), head: () => wp(head).add(V(0, 0.18, 0)), back: () => V(0, 0.8, -0.1) } };
}

// ---------------------------------------------------------------- foam mouth puppet for TV + object theatre teacup
export function foamSet(renderer) {
  const root = new THREE.Group(); room(root, { floor: 0x1c1a20 });
  root.add(new THREE.HemisphereLight(0x8a96b0, 0x201a18, 0.7));
  spot(root, 0.5, 3.5, 3, 0, 1.6, 0, 40); spot(root, -2, 3, -0.5, 0, 1.6, 0, 12, 0xb8c8ff);
  // generic foam puppet: round head, hinged mouth, rod arms (no resemblance to any known character)
  const P0 = new THREE.Group(); P0.position.set(0, 2.05, 0); root.add(P0);
  const foam = mat(0xd07a2a, { roughness: 1 }), mouthIn = mat(0x5a1018, { roughness: 1 });
  const top = new THREE.Group(); P0.add(top); const bot = new THREE.Group(); P0.add(bot);
  const tp = mesh(new THREE.SphereGeometry(0.16, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), foam, top); tp.scale.set(1.1, 1.0, 1.0);
  mesh(new THREE.CircleGeometry(0.16, 32), mouthIn, top, 0, -0.001, 0).rotation.x = Math.PI / 2;
  const bt = mesh(new THREE.SphereGeometry(0.16, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), foam, bot); bt.scale.set(1.1, 0.5, 1.0);
  mesh(new THREE.CircleGeometry(0.16, 32), mouthIn, bot, 0, 0.001, 0).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) { const e = ball(0.035, mat(0xf4f0e8), top, s * 0.06, 0.12, 0.1); ball(0.016, mat(0x101010), e, 0, 0, 0.03); }
  const body = cyl(0.11, 0.17, 0.5, mat(0x3a7a6a, { roughness: 1 }), P0, 0, -0.32, -0.02);
  const arms = [-1, 1].map((s) => { const a = cap(0.025, 0.28, mat(0x3a7a6a, { roughness: 1 }), P0, s * 0.18, -0.25, 0.02); a.rotation.z = s * 0.3; return a; });
  const rods = [rod(root, 0.004, mat(0x202020)), rod(root, 0.004, mat(0x202020))];
  const man = figure({ h: 1.6, cloth: 0x2a2a30, legs: 0x1a1a20 });
  man.root.position.set(0, 0, -0.35); root.add(man.root);
  const arm = rod(root, 0.045, mat(0x2a2a30)), arm2 = rod(root, 0.04, mat(0x2a2a30));
  // TV camera, frame edge, monitor
  const cam = new THREE.Group(); cam.position.set(0, 2.0, 2.6); root.add(cam);
  box(0.28, 0.24, 0.45, mat(0x2a2a2e, { metalness: 0.4 }), cam); cyl(0.07, 0.08, 0.2, mat(0x111111), cam, 0, 0, -0.3).rotation.x = Math.PI / 2;
  for (const a of [0, 2.1, 4.2]) { const l = cyl(0.015, 0.015, 1.5, mat(0x333333), cam, 0.3 * Math.cos(a), -1.0, 0.3 * Math.sin(a)); l.rotation.set(0.15 * Math.sin(a), 0, -0.15 * Math.cos(a)); l.scale.y = 1.35; }
  const frame = mesh(new THREE.PlaneGeometry(1.6, 2.8), new THREE.MeshBasicMaterial({ color: 0xe8b04a, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), root, 0, 1.72, 1.1); frame.rotation.x = -Math.PI / 2; frame.castShadow = false;
  spot(root, 2.5, 1.6, 2.5, 0, 1.1, -0.2, 22, 0xffe2b8, 0.6);
  const tvCam = new THREE.PerspectiveCamera(22, 16 / 9, 0.1, 20); tvCam.position.set(0, 2.0, 2.1); tvCam.lookAt(0, 2.0, 0);
  const rt = new THREE.WebGLRenderTarget(640, 360); rt.texture.colorSpace = THREE.SRGBColorSpace;
  const mon = new THREE.Group(); mon.position.set(0.55, 0.55, 0.15); mon.rotation.y = Math.PI - 0.3; mon.rotation.x = -0.25; root.add(mon);
  box(0.62, 0.4, 0.3, mat(0x2a2a2e), mon); mesh(new THREE.PlaneGeometry(0.54, 0.31), new THREE.MeshBasicMaterial({ map: rt.texture }), mon, 0, 0, 0.152);
  box(0.06, 0.55, 0.06, mat(0x333333), root, 0.55, 0.12, 0.15);
  // object theatre: a teacup on a table (x = 6)
  const T = new THREE.Group(); T.position.set(6, 0, 0); root.add(T);
  spot(root, 7, 2.8, 2, 6, 0.95, 0, 30, 0xffe2b8, 0.4);
  box(1.4, 0.05, 0.8, mat(0x6a4a2a), T, 0, 0.9, 0); for (const sx of [-0.6, 0.6]) for (const sz of [-0.3, 0.3]) box(0.05, 0.9, 0.05, mat(0x4a2c16), T, sx, 0.45, sz);
  const cup = new THREE.Group(); T.add(cup);
  const china = mat(0xf2efe8, { roughness: 0.25 });
  mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.09, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.25, side: THREE.DoubleSide }), cup, 0, 0.045, 0);
  cyl(0.05, 0.05, 0.005, china, cup, 0, 0.002, 0); const handle = mesh(new THREE.TorusGeometry(0.03, 0.007, 8, 20, Math.PI * 1.2), china, cup, 0.075, 0.05, 0); handle.rotation.z = -Math.PI * 0.6;
  cyl(0.11, 0.09, 0.012, china, T, 0, 0.93, 0);
  const spoon = new THREE.Group(); T.add(spoon); box(0.012, 0.004, 0.16, mat(0xc0c4c8, { metalness: 0.9, roughness: 0.25 }), spoon, 0, 0, 0); ball(0.022, mat(0xc0c4c8, { metalness: 0.9, roughness: 0.25 }), spoon, 0, 0, 0.09).scale.set(1, 0.3, 1.3);
  const fingers = cap(0.03, 0.08, mat(0xd9a882), T);
  const update = (s, t) => {
    const talk = Math.max(0, Math.sin(t * 8) * Math.sin(t * 2.1 + 0.5));
    top.rotation.x = -0.45 * talk; P0.rotation.y = 0.35 * Math.sin(t * 0.8); P0.position.y = 2.05 + 0.02 * Math.sin(t * 1.6);
    arms[0].rotation.z = -0.3 - 0.4 * Math.max(0, Math.sin(t * 1.5)); arms[1].rotation.z = 0.3 + 0.3 * Math.max(0, Math.sin(t * 1.2 + 1));
    man.pose({ shR: [-2.4, 0.05], elR: -0.3, shL: [-1.3, 0.3], elL: -0.6, head: [-0.1, 0.35, 0], lean: 0.12 });
    root.updateMatrixWorld(true);
    const hb = wp(P0).add(V(0, -0.55, 0));
    arm.set(wp(man.j.shR), hb); arm2.set(wp(man.j.shL), V(0.25, 1.45, 0.25));
    man.j.shR.visible = man.j.shL.visible = false;
    for (const [i, a] of arms.entries()) { const tip = a.localToWorld(V(0, -0.16, 0)); rods[i].set(tip, V(0.25, 1.45, 0.25)); }
    frame.material.opacity = 0.3 * (s.frame ?? 0); frame.visible = (s.frame ?? 0) > 0.01;
    if (s.monitor !== 0 && renderer) { root.updateMatrixWorld(true); const was = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(root.parent, tvCam); renderer.setRenderTarget(was); }
    // teacup hops and turns, spoon follows
    const hop = Math.max(0, Math.sin(t * 2.6));
    cup.position.set(0.25 * Math.sin(t * 0.6), 0.94 + 0.06 * hop, 0); cup.rotation.set(0, t * 0.5, 0.15 * Math.sin(t * 2.6));
    spoon.position.set(-0.3, 0.935 + 0.02 * Math.max(0, Math.sin(t * 2.6 + 1.5)), 0.1); spoon.rotation.y = 0.6 + 0.2 * Math.sin(t);
    fingers.position.set(cup.position.x + 0.02, cup.position.y + 0.17, 0.02); fingers.visible = !!s.hand;
  };
  return { root, update, p: { mouth: () => wp(P0).add(V(0.2, 0.05, 0.1)), rods: () => V(0.25, 1.65, 0.2), man: () => wp(man.pt.top).add(V(0, 0.05, 0)), monitor: () => wp(mon).add(V(0, 0.25, 0)), camera: () => wp(cam).add(V(0, 0.2, 0)), frame: () => V(0, 1.72, 2.3), cup: () => V(6, 1.15, 0), puppet: () => wp(P0).add(V(0, 0.22, 0)) } };
}
