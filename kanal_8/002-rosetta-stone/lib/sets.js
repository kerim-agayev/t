// 3D sets for video 2. Each set: { root, update(s, t), p: { name: () => Vector3 } }. All labelled "reconstruction" in shots.js.
import { THREE, V, mat, mesh, box, canvasTex, clamp01, ease } from './kit.js';

const GOLD = 0xe8b04a, TEAL = 0x5fb3a8;

// ---------------- the stone: face + outline from the Jomard/Bigand engraving, 1822 (PD), via stil/prep.py ----------------
export async function stoneSet() {
  const root = new THREE.Group();
  const outline = await (await fetch('stil/img/outline.json')).json();
  const shape = new THREE.Shape(outline.pts.map(([u, v]) => new THREE.Vector2(u, v)));
  const SH = 2.2, SW = SH * outline.aspect, SD = SH * 28.4 / 112.3; // depth ratio from WP-RS size (summary level)
  const face = await new THREE.TextureLoader().loadAsync('stil/img/stone_face.png'); face.colorSpace = THREE.SRGBColorSpace; face.anisotropy = 8;
  const faceMat = new THREE.MeshStandardMaterial({ map: face, bumpMap: face, bumpScale: -1.5, roughness: 0.6, color: 0xb8bcc4 });
  const stone = mesh(new THREE.ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false }), [faceMat, mat(0x2b2d31, { roughness: 0.9 })]);
  stone.scale.set(SW, SH, SD); stone.position.set(-SW / 2, 0, -SD / 2);
  const pivot = new THREE.Group(); pivot.add(stone); root.add(pivot);
  const clipFill = (v0, v1, rgb, a) => canvasTex(512, 512, (g, w, h) => {
    g.beginPath(); outline.pts.forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](u * w, (1 - v) * h)); g.closePath(); g.clip();
    const gr = g.createLinearGradient(0, (1 - v1) * h, 0, (1 - v0) * h);
    gr.addColorStop(0, `rgba(${rgb},0)`); gr.addColorStop(0.15, `rgba(${rgb},${a})`); gr.addColorStop(0.85, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, (1 - v1) * h, w, (v1 - v0) * h);
  });
  const overlay = (tex) => { const m = mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), pivot, 0, SH / 2, SD / 2 + 0.004); m.castShadow = false; return m; };
  // bands from the engraving: hieroglyphs top, demotic middle, Greek bottom
  const BANDS = [[0.735, 1.0], [0.43, 0.735], [0, 0.43]];
  const bands = BANDS.map(([v0, v1]) => overlay(clipFill(v0, v1, '232,176,74', 0.2)));
  const last = overlay(clipFill(0.02, 0.1, '232,176,74', 0.5)); // last lines of the Greek (approximate position on the engraving)
  // broken top edge: the outline points in the top band, drawn as a gold line
  const top = outline.pts.filter(([, v]) => v > 0.72).map(([u, v]) => V(u * SW - SW / 2, v * SH, SD / 2 + 0.01));
  const edge = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(top), 120, 0.012, 6), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true }), pivot);
  // one ring (cartouche) in the hieroglyphic band of the engraving, for the cover: centre u .544, v .894 (measured on stone_face.png)
  const CU = 0.544, CV = 0.894, cx = CU * SW - SW / 2, cy = CV * SH;
  const cartGlow = mesh(new THREE.PlaneGeometry(0.1 * SW, 0.022 * SH), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), pivot, cx, cy, SD / 2 + 0.006);
  const cartRing = mesh(new THREE.RingGeometry(0.1, 0.13, 64), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0 }), pivot, cx, cy, SD / 2 + 0.008);
  cartRing.scale.set(0.1 * SW / 0.2 + 0.3, 0.4, 1); cartGlow.castShadow = cartRing.castShadow = false;
  const plinth = box(SW + 0.5, 0.25, SD + 0.6, mat(0x3a2a1c, { roughness: 0.8 }), root, 0, -0.125, 0);
  const floor = mesh(new THREE.PlaneGeometry(40, 40), mat(0x15100c, { roughness: 1 }), root, 0, -0.25, 0); floor.rotation.x = -Math.PI / 2;
  plinth.castShadow = false;
  root.add(new THREE.HemisphereLight(0x4a4a58, 0x0a0606, 0.9));
  const key = new THREE.SpotLight(0xfff0e0, 48, 20, 0.5, 0.6, 1.5); key.position.set(-3.5, 4.5, 4); key.target.position.set(0, 1.1, 0); key.castShadow = true; root.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8fa6d8, 0.8); rim.position.set(4, 2, -3); root.add(rim);
  const pin = (x, y) => { const o = new THREE.Object3D(); o.position.set(x, y, SD / 2); pivot.add(o); return o; };
  const P = { hiero: pin(SW / 2 + 0.1, SH * 0.87), demotic: pin(SW / 2 + 0.1, SH * 0.58), greek: pin(SW / 2 + 0.1, SH * 0.22), last: pin(0, SH * 0.1), edge: pin(-SW * 0.1, SH * 0.98), mid: pin(0, SH / 2), cart: pin(cx, cy) };
  const update = (s) => {
    pivot.rotation.y = s.rot ?? 0;
    bands.forEach((b, i) => { b.material.opacity = clamp01(s.bands?.[i] ?? 0); });
    last.material.opacity = clamp01(s.last ?? 0);
    edge.material.opacity = clamp01(s.edge ?? 0); edge.visible = (s.edge ?? 0) > 0.01;
    cartGlow.material.opacity = 0.8 * clamp01(s.cart ?? 0); cartRing.material.opacity = clamp01(s.cart ?? 0); cartRing.visible = cartGlow.visible = (s.cart ?? 0) > 0.01;
    faceMat.color.setScalar(0.72 * (1 - 0.45 * (s.dim ?? 0)));
  };
  const p = {}; for (const [k, o] of Object.entries(P)) p[k] = () => o.getWorldPosition(new THREE.Vector3());
  return { root, update, p, SW, SH };
}

// ---------------- sign tiles on aged paper (Noto Sans Egyptian Hieroglyphs, OFL) ----------------
const T = 0.4, GAP = 0.06;
// Ptolemy / Cleopatra: ARASTIRMA sect. 9. Ramesses: simplified, Gardiner codes N5 F31 S29 unverified. Types: one example per role.
const ROWS = {
  P: { z: -0.75, name: 'Ptolemy', signs: [[0x132AA, 'P'], [0x133CF, 'T'], [0x1336F, 'O'], [0x130ED, 'L'], [0x1341D, 'M'], [[0x131CB, 0x131CB], 'Y'], [0x132F4, 'S']] },
  C: { z: 0.85, name: 'Cleopatra', signs: [[0x1320E, 'K'], [0x130ED, 'L'], [0x131CB, 'E'], [0x1336F, 'O'], [0x132AA, 'P'], [0x1313F, 'A'], [0x130A7, 'T'], [0x1308B, 'R'], [0x1313F, 'A'], [0x133CF, '–', 1], [0x13187, '–', 1]] },
  R: { z: 0, name: '', signs: [[0x131F3, 'RA'], [0x1311F, 'M'], [0x132F4, 'S'], [0x132F4, 'S']] },
  X: { z: 0, name: '', ring: false, gap: 0.9, signs: [[0x130ED, 'SOUND', 0, '#b07a1c'], [0x131F3, 'WORD', 0, '#2f7f74'], [0x13000, 'SILENT MARKER', 0, '#8a3a1a']] },
};
export async function tilesSet() {
  await document.fonts.load('80px Hiero', '\u{132AA}');
  const root = new THREE.Group();
  const paper = canvasTex(1024, 640, (g, w, h) => {
    g.fillStyle = '#d9c9a3'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(90,60,30,${((i * 7919) % 100) / 2000})`; g.fillRect((i * 7919) % w, (i * 104729) % h, 2 + (i % 6), 2 + (i % 5)); }
    const r = g.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.7); r.addColorStop(0, 'rgba(0,0,0,0)'); r.addColorStop(1, 'rgba(60,35,10,.45)'); g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const table = mesh(new THREE.PlaneGeometry(12, 7.5), new THREE.MeshStandardMaterial({ map: paper, roughness: 0.95 }), root); table.rotation.x = -Math.PI / 2; table.castShadow = false;
  root.add(new THREE.HemisphereLight(0xfff1d6, 0x3a2a1c, 0.7));
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.2); sun.position.set(-3, 6, 3); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 4, bottom: -4 }); root.add(sun);
  const text = (str, font, color, wpx = 512) => {
    const tex = canvasTex(wpx, 128, (g, w, h) => { g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, w / 2, h / 2); });
    const m = mesh(new THREE.PlaneGeometry(wpx / 128 * 0.3, 0.3), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }), root);
    m.rotation.x = -Math.PI / 2; m.castShadow = false; return m;
  };
  const side = new THREE.MeshStandardMaterial({ color: 0xcdbb98, roughness: 0.8 });
  const rows = {};
  for (const [k, R] of Object.entries(ROWS)) {
    const gap = R.gap ?? GAP;
    const tiles = R.signs.map(([cp, sound, quiet, col], i) => {
      const ch = String.fromCodePoint(...[cp].flat());
      const tex = canvasTex(256, 256, (g, w, h) => {
        g.fillStyle = '#e9dcc0'; g.fillRect(0, 0, w, h); g.strokeStyle = col || 'rgba(60,40,20,.35)'; g.lineWidth = col ? 16 : 6; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
        g.fillStyle = quiet ? '#8a7a64' : '#1d1712'; g.font = `${Array.isArray(cp) ? 130 : 190}px Hiero`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, w / 2, h / 2 + 6); g.lineWidth = 3; g.strokeStyle = g.fillStyle; g.strokeText(ch, w / 2, h / 2 + 6);
      });
      const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, emissive: TEAL, emissiveIntensity: 0 });
      const m = mesh(new THREE.BoxGeometry(T, 0.12, T), [side, side, top, side, side, side], root);
      const x = (i - (R.signs.length - 1) / 2) * (T + gap);
      m.position.set(x, 0.06, R.z);
      const lab = text(sound, `600 ${sound.length > 2 ? 40 : 64}px Oswald`, col || (quiet ? '#7d6e5a' : '#2a1e14'));
      lab.position.set(x, 0.002, R.z + T * 1.15);
      return { m, top, lab, x };
    });
    let ring = null, bar = null, nm = null;
    if (R.ring !== false) {
      const w = R.signs.length * (T + gap) + 0.3, h = T + 0.3, r = h / 2;
      const sh = new THREE.Shape(); sh.absarc(-w / 2 + r, 0, r, Math.PI / 2, 3 * Math.PI / 2); sh.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2);
      const hole = new THREE.Path(); hole.absarc(-w / 2 + r, 0, r - 0.05, Math.PI / 2, 3 * Math.PI / 2); hole.absarc(w / 2 - r, 0, r - 0.05, -Math.PI / 2, Math.PI / 2); sh.holes.push(hole);
      const rm = new THREE.MeshBasicMaterial({ color: 0x2a1e14, transparent: true });
      ring = mesh(new THREE.ShapeGeometry(sh, 32), rm, root, 0, 0.003, R.z); ring.rotation.x = -Math.PI / 2; ring.castShadow = false;
      bar = mesh(new THREE.PlaneGeometry(0.05, h), rm, root, w / 2 + 0.06, 0.003, R.z); bar.rotation.x = -Math.PI / 2;
      nm = text(R.name, '64px Fell', '#2a1e14', 640); nm.position.set(-w / 2 - 0.95, 0.002, R.z);
    }
    rows[k] = { tiles, ring, bar, nm, z: R.z };
  }
  // gold match lines Ptolemy <-> Cleopatra: P, O, L
  const MATCH = [[0, 4], [2, 3], [3, 1]];
  const links = MATCH.map(([i, j]) => {
    const a = rows.P.tiles[i], b = rows.C.tiles[j];
    return mesh(new THREE.TubeGeometry(new THREE.LineCurve3(V(a.x, 0.13, ROWS.P.z + T / 2), V(b.x, 0.13, ROWS.C.z - T / 2)), 1, 0.018, 8), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true }), root);
  });
  const update = (s) => {
    for (const [k, r] of Object.entries(rows)) {
      const o = clamp01(s.rows?.[k] ?? 0), snd = clamp01(s.snd?.[k] ?? 0), rg = clamp01(s.ring?.[k] ?? o);
      r.tiles.forEach((t, i) => {
        const oi = clamp01(o * r.tiles.length - i); // tiles appear left to right
        const h = clamp01(s.hl?.[k + i] ?? 0), up = clamp01(s.up?.[k + i] ?? 0);
        t.m.visible = oi > 0.01; t.m.scale.setScalar(Math.max(0.01, ease(oi)));
        t.m.position.y = 0.06 + 0.12 * Math.max(h, up);
        t.top.emissiveIntensity = 0.5 * h;
        t.lab.visible = snd > 0.01 && t.m.visible; t.lab.material.opacity = snd;
      });
      for (const x of [r.ring, r.bar, r.nm]) if (x) { x.visible = rg > 0.01; x.material.opacity = rg; }
    }
    links.forEach((l, i) => { const o = clamp01(s.match?.[i] ?? 0); l.visible = o > 0.01; l.material.opacity = o; });
  };
  const p = {};
  for (const [k, r] of Object.entries(rows)) r.tiles.forEach((t, i) => { p[k + i] = () => V(t.x, 0.3, r.z); });
  return { root, update, p };
}

// ---------------- Philae obelisk (Bankes), plain reconstruction: shaft, pyramidion, base with Greek lines ----------------
export function obeliskSet() {
  const root = new THREE.Group();
  const stoneM = mat(0xb9a48a, { roughness: 0.85 });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(90, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: canvasTex(16, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a5a7a'); gr.addColorStop(0.5, '#e8c89a'); gr.addColorStop(1, '#c9ae82'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }) })); root.add(sky);
  const ground = mesh(new THREE.PlaneGeometry(60, 60), mat(0xc9ae82, { roughness: 1 }), root); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const greek = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#b9a48a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(60,40,20,.55)'; g.lineWidth = 5; for (let y = 40; y < h - 30; y += 22) { g.beginPath(); g.moveTo(50, y); g.lineTo(w - 50 - (y * 37) % 60, y); g.stroke(); } });
  const baseFace = new THREE.MeshStandardMaterial({ map: greek, roughness: 0.85 });
  box(1.5, 1.2, 1.5, [stoneM, stoneM, stoneM, stoneM, baseFace, stoneM], root, 0, 0.6, 0);
  const shaft = mesh(new THREE.CylinderGeometry(0.32 / Math.SQRT2 * 2 * 0.72, 0.32 / Math.SQRT2 * 2, 5.4, 4, 1), stoneM, root, 0, 1.2 + 2.7, 0); shaft.rotation.y = Math.PI / 4;
  const pyr = mesh(new THREE.ConeGeometry(0.32 * 0.72 * Math.SQRT2, 0.5, 4), stoneM, root, 0, 1.2 + 5.4 + 0.25, 0); pyr.rotation.y = Math.PI / 4;
  // two rings (cartouches) on the front face, drawn as gold outlines (positions simplified)
  const ringM = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true });
  const ringGeo = (() => { const w = 0.28, h = 0.9, r = w / 2; const sh = new THREE.Shape(); sh.absarc(0, h / 2 - r, r, 0, Math.PI); sh.absarc(0, -h / 2 + r, r, Math.PI, 2 * Math.PI); const ho = new THREE.Path(); ho.absarc(0, h / 2 - r, r - 0.035, 0, Math.PI); ho.absarc(0, -h / 2 + r, r - 0.035, Math.PI, 2 * Math.PI); sh.holes.push(ho); return new THREE.ShapeGeometry(sh, 24); })();
  const rings = [3.7, 2.6].map((y) => { const zf = 0.32 * (1 - 0.28 * (y - 1.2) / 5.4) + 0.01; const m = mesh(ringGeo, ringM, root, 0, y, zf); m.rotation.x = -0.012; m.castShadow = false; return m; });
  root.add(new THREE.HemisphereLight(0xfff0d8, 0x5a4020, 1.1));
  const sun = new THREE.DirectionalLight(0xffe0b0, 2.6); sun.position.set(-6, 10, 7); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 8, bottom: -2 }); root.add(sun);
  const update = (s) => { ringM.opacity = clamp01(s.rings ?? 0); rings.forEach((r) => { r.visible = ringM.opacity > 0.01; }); baseFace.emissive = new THREE.Color(GOLD); baseFace.emissiveIntensity = 0.35 * clamp01(s.base ?? 0); };
  const p = { base: () => V(0.8, 0.9, 0.75), rings: () => V(0.3, 3.2, 0.3), top: () => V(0, 6.9, 0) };
  return { root, update, p };
}
