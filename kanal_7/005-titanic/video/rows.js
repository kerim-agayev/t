// One function per narration row of ../SCRIPT.md in table order: rows 1-53 = lines 1-53, row 54 = line 53b,
// rows 55-62 = lines 54-61, row 63 = wordless outro, rows 64-66 = thumbnails A/B/C (8 s each).
import { S, build, add, bg, lab, note, cite, stamp, title, text, card, quote, doc, svg, chalk, T, RED, YEL, P, box, arrow, circ, dyn, model, live, clip, ease, photo, clock, scene3, scr, THREE } from "./engine.js";

const R = {};
const sq = (s, n) => window.SEQ?.[s + "r" + n] ? s + "r" + n : s;   // moving sequence for this row if rendered
const MK = await (await fetch("marks.json", { cache: "no-store" })).json();
const at = (a, inner) => `<g data-at="${a}">${inner}</g>`;
const desk = () => bg("desk");
const punch = (...c) => S.punch = c;   // hard punch-in cuts inside a row (pacing: new picture every few s)
const BR = "British Wreck Commissioner's report, 1912 · US Govt. Printing Office reprint, archive.org";
const BRT = "British Wreck Commissioner's report, 1912 · transcription";
const BRQ = "British Wreck Commissioner's Inquiry · transcription, titanicinquiry.org";
const MN = "model reconstruction · simplified · not to scale";
const mk = (p, s, a, kind = "hl", i = 0, pad = 6) => { const [x, y, w, h] = MK[p][s][i]; return [x - pad, y - 3, w + 2 * pad, h + 6, a, kind]; };
const page = (p, focus, marks, o = {}) => { const [x, y] = MK[p][focus][o.i ?? 0], z = Math.max(o.w ?? 1000, 1000);
  return doc("p" + p, `${BR} · p. ${p - 2}`, { box: [120, 60, 1680, 860], view: [500, y + (o.dy ?? 20), z * 1.12], to: [500, y + (o.dy ?? 20), z * 1.02], marks: marks.map(([s, a, k, i]) => mk(p, s, a, k, i ?? 0)) }); };
const tcard = (kick, body, o = {}) => quote(kick, body, o.src ?? "", { x: o.x ?? 360, y: o.y ?? 300, w: o.w ?? 1200, size: o.size ?? 52, rot: o.rot ?? -1, at: o.at ?? 0, hl: o.hl, z: o.z });
const big = (x, y, t, a, size = 96, extra = "") => text(x, y, t, "big", a, `translate:-50% 0;font-size:${size}px;${extra}`);
const ov = (t, a = .2, y = 740) => big(960, y, t, a, 76, "background:#14181acc;padding:8px 36px");

/* ---------- Three.js schematic hull (same numbers as ti_models.py; 1 unit = 10 ft) ---------- */
const LEN = [46, 45, 51, 51, 54, 57, 57, 57, 60, 36, 69, 57, 63, 54, 57, 36], BOW = 42.5;
const XB = LEN.slice(0, 15).map((_, i) => BOW - LEN.slice(0, i + 1).reduce((a, b) => a + b) / 10);
const TOPS = ["C", "D", "E", "E", "E", "E", "E", "E", "E", "D", "D", "D", "D", "D", "D"];
const DK = { C: [30.5, 43.5, 35.5], D: [20, 33, 25], E: [11, 24, 16] };
const dz = (d, x) => { const [m, b, s] = DK[d], k = Math.min(1, Math.abs(x) / BOW) ** 2; return 3.46 + (m + ((x > 0 ? b : s) - m) * k) / 10; };
const hb = x => { let w = 4.625; if (x > 20) w *= Math.max(.02, 1 - ((x - 20) / (BOW - 20)) ** 1.7); if (x < -30) w *= 1 - .62 * ((-30 - x) / (BOW - 30)) ** 2; return w; };
const C3 = { hull: "#4b5258", wall: "#b8bcc0", top: "#f2c14e", water: "#2f7fd0", red: "#e0503c", ice: "#dbe9f2", sea: "#123048", fix: "#5fd38a" };
const M3 = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, transparent: o.op != null, opacity: o.op ?? 1, emissive: o.em ? c : "#000", emissiveIntensity: o.em ?? 0, side: THREE.DoubleSide });
function plan(r = [-BOW, BOW]) { const s = new THREE.Shape(); const xs = Array.from({ length: 61 }, (_, i) => r[0] + i * (r[1] - r[0]) / 60);
  xs.forEach((x, i) => s[i ? "lineTo" : "moveTo"](x, -hb(x))); [...xs].reverse().forEach(x => s.lineTo(x, hb(x))); return s; }
/* hull group: o.cut = open starboard side (cutaway), o.walls, o.water {k: level 0..1 of C deck}, o.fix 1-4 */
function hull(o = {}) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.ExtrudeGeometry(plan(o.range), { depth: 6.5, bevelEnabled: false, curveSegments: 4 }), M3(o.color ?? C3.hull, { op: o.cut ? .22 : 1 }));
  shell.rotation.x = -Math.PI / 2; g.add(shell);                      // shape x,y -> world x,-z ; extrude along +y (up)
  const walls = [];
  if (o.walls !== false) XB.forEach((x, i) => { const h = dz(TOPS[i], x), w = 2 * hb(x) * .98;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M3(C3.wall)); m.rotation.y = Math.PI / 2; m.position.set(x, h / 2, 0); g.add(m);
    const t = new THREE.Mesh(new THREE.BoxGeometry(.12, .12, w), M3(C3.top, { em: .8 })); t.position.set(x, h, 0); g.add(t); walls.push({ m, t, x, h, w }); });
  const water = {};
  for (const [k, f] of Object.entries(o.water ?? {})) { const x0 = k == 0 ? BOW - 2 : XB[k - 1], x1 = XB[k] ?? -BOW, w = 2 * Math.min(hb(x0), hb(x1)) * .95;
    const m = new THREE.Mesh(new THREE.BoxGeometry(x0 - x1 - .1, 1, w), M3(C3.water, { op: .9, em: .25 })); m.position.set((x0 + x1) / 2, 0, 0); g.add(m); water[k] = { m, f, set: v => { m.scale.y = Math.max(.01, v * 6); m.position.y = m.scale.y / 2; } }; water[k].set(f); }
  return { g, walls, water };
}
const nm = (s, a = .3) => lab(960, 980, s, "dark", a);

// ---------- S1 hook ----------
R[1] = () => { model(sq("b1", 1), [["spill", "over the wall", 0, -170, .55]]); punch([.5, 1.3, 840, 500]); };
R[2] = () => { model(sq("b1w", 2), []); lab(960, 150, "Titanic · 15 April 1912", "dark", .2); punch([.5, 1.25, 1200, 500]); };
R[3] = () => { model(sq("b1w", 3), []); dyn(k => `<text x="1700" y="200" text-anchor="middle" style="font:700 120px Bahnschrift;fill:#f2c14e">${Math.min(16, Math.floor(k * 22))}</text><text x="1700" y="250" text-anchor="middle" style="font:700 30px Bahnschrift;fill:#f2efe4">compartments</text>`); punch([.5, 1.25, 1700, 210]); };
R[4] = () => model(sq("b1", 4), [["spill", "and the next…", 0, -170, .4]]);
R[5] = () => model(sq("b1", 5), []);
const QUIZ = sel => chalk(P("M200 640L1500 640Q1700 640 1760 520L1700 760Q1600 800 1400 800L260 800Q200 760 200 640Z") +
  [0, 1, 2, 3, 4, 5].map(i => P(`M${1560 - i * 210} 560V800`) + T(1660 - i * 210, 730, i + 1, 54)).join("") + T(960, 150, "how many could flood?", 64, YEL) +
  ["A · 2", "B · 4", "C · 6"].map((t, i) => at(.25 + i * .18, T(480 + i * 480, 360, t, 110, i === sel ? YEL : ""))).join("") +
  (sel === 0 ? at(.55, circ(480, 325, 120, "y")) + at(.8, P("M380 420L580 230", "r")) : "") + T(960, 900, "front compartments, simplified", 36));
R[6] = () => QUIZ(-1);
R[7] = () => QUIZ(0);
R[8] = () => model(sq("b1q", 8), [["four", "4 flooded: still afloat", 0, -200, .45]]);
R[9] = () => { model(sq("b1w", 9), []); big(560, 760, "5: too many", .1, 84, "background:#14181acc;padding:6px 30px"); big(1360, 760, "opened: 6", .55, 84, "background:#b8301fdd;padding:6px 30px"); };
// ---------- S2 design and strike ----------
R[10] = () => model(sq("b2", 10), []);
R[11] = () => { model(sq("b2", 11), []); ov("15 bulkheads", .25, 820); };
R[12] = () => model(sq("b2", 12), [["e", "E deck · ~11 ft above the waterline (amidships)", -420, -180, .45]]);
R[13] = () => { model(sq("b2b", 13), [["a", "C", 0, -140, .2], ["b", "D", 0, -140, .4], ["c", "E", 0, -140, .6]]); punch([.22, 1.35, 1350, 380], [.5, 1.2, 1000, 420], [.78, 1, 960, 540]); };
R[14] = () => { model(sq("b4", 14), [["door", "watertight door", 0, -200, .3]]); ov("dropped from the bridge · 25-30 s", .55); };
R[15] = () => { desk(); photo("titanic_1912", 200, 130, 1100, { at: 0, zoom: .1 }); live(u => { }); clock("11:40 p.m.", "14 April 1912").style.opacity = 1; lab(1560, 760, "lookout: “Iceberg right ahead”", "dark", .6); };
R[16] = () => scene3((sc, cam) => {                                       // top-down: ship turns to port, ice off the starboard bow
  const h = hull({ walls: false, color: "#d8d2c2" }); sc.add(h.g); const ice = new THREE.Mesh(new THREE.DodecahedronGeometry(4, 0), M3(C3.ice)); ice.scale.y = .6; sc.add(ice);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), M3(C3.sea)); sea.rotation.x = -Math.PI / 2; sea.position.y = -.1; sc.add(sea);
  const l = lab(0, 0, "ice · schematic", "dark", .1);
  return u => { const yaw = .38 * ease.inOut(clip((u - .25) / .6)); h.g.position.set(-60 + 70 * u, 0, -3 * u * u * 10 * .4); h.g.rotation.y = yaw;
    ice.position.set(52, 1, 9); cam.position.set(10 + 20 * u, 150 - 20 * u, 40); cam.lookAt(10 + 20 * u, 0, 0); const [x, y] = scr(cam, ice.position); l.style.left = x + "px"; l.style.top = y - 90 + "px"; };
}, { note: "schematic · not to scale · no people" });
R[17] = () => scene3((sc, cam) => {                                       // side view: ice slides along the starboard side, ~10 ft above the keel
  const h = hull({ walls: false }); sc.add(h.g); const ice = new THREE.Mesh(new THREE.DodecahedronGeometry(3, 0), M3(C3.ice)); sc.add(ice);
  const line = new THREE.Mesh(new THREE.BoxGeometry(1, .18, .18), M3(C3.red, { em: 1 })); sc.add(line);
  const wl = new THREE.Mesh(new THREE.BoxGeometry(120, .06, .06), M3("#7cc8e8", { em: 1 })); wl.position.set(0, 3.46, 5.2); sc.add(wl);
  lab(1640, 120, "below the waterline", "dark", .5);
  return u => { const k = ease.inOut(clip(u / .8)), x = BOW - 30 * k; ice.position.set(x, 1.2, hb(x) + 3.2); line.scale.x = Math.max(.01, 30 * k); line.position.set(BOW - 15 * k, 1, hb(BOW - 15 * k) + .05);
    cam.position.set(18 - 6 * u, 4, 62); cam.lookAt(18 - 6 * u, 2.5, 0); };
}, { note: "schematic · damage line simplified · not to scale" });
R[18] = () => { page(44, "about 300 feet", [["about 300 feet", .2, "hl"], ["less than 10 seconds", .5, "hl"]], { w: 760, dy: 60 });
  dyn(k => `<rect x="40" y="130" width="250" height="150" fill="#10171be6"/><text x="165" y="245" text-anchor="middle" style="font:700 110px Bahnschrift;fill:#f2c14e">${Math.max(0, 10 - Math.floor(clip((k - .55) / .4) * 10))} s</text>`); };
R[19] = () => model(sq("b2b", 19), ["forepeak", "hold 1", "hold 2", "hold 3", "boiler room 6", "boiler room 5"].map((t, i) => [`c${i}`, t, 0, i % 2 ? 140 : 230, .1 + i * .13, "red"]));
// ---------- S3 not a gash ----------
R[20] = () => chalk(P("M160 520L1500 520Q1720 520 1780 380L1720 700Q1620 740 1400 740L220 740Q160 700 160 520Z") + at(.15, P("M1650 620L500 640", "r")) + at(.12, T(1100, 590, "the gash?", 60, RED)) + at(.6, T(960, 330, "?", 260, YEL)) + T(960, 140, "the picture for decades", 54));
R[21] = () => { desk(); tcard("British Inquiry · Edward Wilding, Harland & Wolff · Q20422 · transcription", `“… the total area through which water was entering the ship, was <mark>somewhere about 12 square feet</mark>.”`, { src: BRQ, x: 260, y: 300, w: 1400, size: 50, at: .05, hl: [.6] }); };
R[22] = () => scene3((sc, cam) => {                                       // 12 sq ft square, then six thin slits, on the hull side
  const h = hull({ walls: false }); sc.add(h.g); const s = .346, sqm = new THREE.Mesh(new THREE.PlaneGeometry(s, s), M3(C3.red, { em: 1 })); sc.add(sqm);
  const sl = [.55, .4, .5, .45, .3, .8].map((f, k) => { const x0 = k ? XB[k - 1] : BOW - 2, x = XB[k] + (x0 - XB[k]) * f, m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .14), M3(C3.red, { em: 1 })); m.position.set(x, 1, hb(x) + .03); sc.add(m); return m; });
  const L = lab(0, 0, "12 sq ft ≈ 1.1 m²", "red", .05), L2 = lab(1500, 860, "882 ft ship", "dark", .3);
  return u => { const k = ease.inOut(clip((u - .15) / .45)), sp = clip((u - .6) / .2); sqm.position.set(30 - 18 * clip(u / .5), 1, hb(20) + .05); sqm.visible = sp < 1; sqm.scale.setScalar(1 - sp * .9);
    sl.forEach(m => m.scale.x = Math.max(.01, sp)); const d = 4 + 70 * k; cam.position.set(28 - 18 * k - 20 * u, 1 + .3 * d, d * .9 + 5); cam.lookAt(28 - 30 * k - 20 * u, 1.5, 0);
    const [x, y] = scr(cam, sqm.position); L.style.left = x + "px"; L.style.top = y - 70 + "px"; L.style.opacity = 1 - sp; };
}, { note: "schematic · opening positions simplified · not to scale" });
R[23] = () => { desk(); tcard("Deseret News / New York Times News Service · 8 April 1997", `Peering through the mud with sound waves, the team found … <mark>a series of six thin openings</mark> across the Titanic's starboard hull. The total area of the damage appears to be <mark>about 12 to 13 square feet</mark> …`, { src: "on the 1996 expedition's sonar survey · newspaper report", x: 220, y: 230, w: 1480, size: 44, at: .05, hl: [.35, .7] }); punch([.32, 1.18, 900, 350], [.55, 1.18, 1020, 600], [.8, 1, 960, 540]); };
R[24] = () => model(sq("b2s", 24), [["slit", "small cuts, six places", 0, -220, .4, "red"]], { note: MN + " · opening positions schematic" });
// ---------- S4 minute by minute ----------
R[25] = () => model(sq("b3", 25), [["r6", "water jets in", 0, -200, .3]]);
R[26] = () => { model(sq("b3", 26), []); svg(at(0, "") + `<path d="M1500 180V700" stroke="#f2c14e" stroke-width="10" marker-end="url(#ah)"/><defs><marker id="ah" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#f2c14e"/></marker></defs>`); lab(1500, 440, "≈ 25 ft head", "dark", .3); lab(1500, 150, "sea surface", "", .1); lab(1500, 730, "openings", "red", .2); };
R[27] = () => { model(sq("b3", 27), [["r6", "≈ 14 ft above the keel", 0, -200, .4]]); clock("0:10", "after the collision"); };
R[28] = () => model(sq("b3", 28), [["r6", "boiler room 6: water pours in", -380, -260, .15], ["r5", "boiler room 5: “a fire hose”", 330, -330, .55]]);
R[29] = () => { model(sq("b3", 29), []); clock("0:40", "after the collision");
  dyn(k => `<text x="1460" y="250" text-anchor="middle" style="font:700 120px Bahnschrift;fill:#f2efe4;paint-order:stroke;stroke:#000;stroke-width:8">${(Math.round(16000 * ease.out(clip(k / .6)) / 100) * 100).toLocaleString("en-US")} t</text><text x="1460" y="310" text-anchor="middle" style="font:700 32px Bahnschrift;fill:#f2c14e">Wilding's estimate · about 400 t/min (our arithmetic)</text>`); };
R[30] = () => model(sq("b3", 30), [["r6", "the wall tops", 0, -230, .3]]);
R[31] = () => model(sq("b1w", 31), []);
R[32] = () => chalk(`<g transform="rotate(-8 960 560)">` + P("M300 420V700H1620V420") + [1, 2, 3, 4, 5].map(i => P(`M${300 + i * 220} 700V${i ? 500 : 420}`)).join("") +
  at(.15, `<rect x="306" y="560" width="208" height="134" style="fill:#2f7fd0aa"/>`) + at(.4, P("M510 500Q540 470 560 540", "y") + `<rect x="526" y="610" width="208" height="84" style="fill:#2f7fd0aa"/>`) + at(.7, P("M730 500Q760 470 780 560", "y") + `<rect x="746" y="650" width="208" height="44" style="fill:#2f7fd0aa"/>`) + `</g>` +
  T(960, 160, "a tilted ice-cube tray", 60, YEL) + T(960, 930, "analogy", 38));
R[33] = () => page(47, "in succession", [["in succession", .45, "hl"]], { w: 700, dy: 0 });
R[34] = () => { model(sq("b1", 34), [["spill", "room 6 full to E deck: overflow", 0, -200, .4]]); clock("1:00", "about"); };
// ---------- S5 could anything have saved her? ----------
R[35] = () => { model(sq("b3", 35), []); big(960, 380, "?", .1, 300, "color:#f2c14e"); };
R[36] = () => chalk(T(960, 150, "pumps", 70, YEL) + at(.1, `<path d="M200 480H1100" style="stroke:#2f7fd0;stroke-width:90;fill:none"/>`) + at(.12, T(640, 400, "water in", 50)) +
  at(.45, `<path d="M1100 680H1700" style="stroke:#2f7fd0;stroke-width:12;fill:none"/>`) + at(.47, T(1400, 640, "pumped out", 46)) + at(.75, T(960, 880, "the inquiry: pumps could not have coped", 50, RED)) + T(960, 990, "schematic", 32));
R[37] = () => model(sq("b4", 37), [["door", "doors shut", -120, -260, .15], ["crest", "water goes over the wall", 200, -230, .55, "red"]]);
const FIXES = ["1 · watertight deck on top", "2 · one taller wall", "3 · walls along the length", "4 · double bottom higher up the sides"];
const four = (focus, a0 = 0) => scene3((sc, cam) => {                     // four copies of the hull schematic, one fix each
  const grid = [[-50, -24], [50, -24], [-50, 24], [50, 24]], parts = [];
  grid.forEach(([gx, gz], i) => {
    const h = hull({ cut: 1, water: { 0: .9, 1: .9, 2: .9, 3: .9, 4: .9, 5: .6 } }); h.g.position.set(gx, 0, gz); sc.add(h.g);
    let fx;
    if (i === 0) { fx = new THREE.Mesh(new THREE.BoxGeometry(XB[0] - XB[8], .12, 8.6), M3(C3.fix, { op: .85, em: .4 })); fx.position.set((XB[0] + XB[8]) / 2, dz("E", 0) + .1, 0); }
    if (i === 1) { const w = XB[5]; fx = new THREE.Mesh(new THREE.BoxGeometry(.2, 1, 9), M3(C3.fix, { em: .4 })); fx.position.set(w, 0, 0); fx.userData.grow = [dz("E", w), dz("C", w)]; }
    if (i === 2) { fx = new THREE.Group(); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(60, 5.5, .15), M3(C3.fix, { op: .8, em: .4 })); m.position.set(2, 2.75, s * 2.9); fx.add(m); } }
    if (i === 3) { fx = new THREE.Group(); for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(70, 1, .15), M3(C3.fix, { op: .85, em: .4 })); m.position.set(5, .5, s * 4.1); fx.add(m); } }
    h.g.add(fx); parts.push({ h, fx, i });
  });
  const labs = FIXES.map((t, i) => lab(0, 0, t, i === focus ? "red" : "dark", a0 + .08 * i));
  return u => {
    parts.forEach(({ fx, i, h }) => { const k = focus === i || focus == null ? ease.inOut(clip((u - .2) / .5)) : 1;
      if (i === 0) fx.position.y = dz("E", 0) + .1 + 6 * (1 - k);
      if (i === 1) { const [a, b] = fx.userData.grow, H = a + (b - a) * k; fx.scale.y = H; fx.position.y = H / 2; }
      if (i === 2) fx.children.forEach(m => m.scale.y = Math.max(.01, k));
      if (i === 3) fx.children.forEach(m => { m.scale.y = 1 + 5 * k; m.position.y = m.scale.y / 2; });
      if (i === 2 && focus === 2) h.g.rotation.x = .08 * Math.sin(Math.PI * clip((u - .5) / .5)); });
    const g = focus == null ? [0, 0] : grid[focus], d = focus == null ? 175 - 15 * u : 85 - 12 * u;
    cam.position.set(g[0] + 10 - 20 * u, d * .95, g[1] + d * .45); cam.lookAt(g[0], 0, g[1]);
    labs.forEach((l, i) => { if (focus != null) { l.style.display = i === focus ? "" : "none"; l.style.left = "960px"; l.style.top = "130px"; return; }
      l.style.left = (i % 2 ? 1440 : 480) + "px"; l.style.top = (i < 2 ? 110 : 560) + "px"; });
  };
}, { note: "schematic · the inquiry's four design changes · not to scale" });
R[38] = () => four(null, .2);
R[39] = () => four(0);
R[40] = () => four(1);
R[41] = () => four(2);
R[42] = () => four(3);
R[43] = () => page(50, "Bulkhead Committee", [["Bulkhead Committee", .4, "hl"]], { w: 700 });
R[44] = () => { desk(); tcard("US Senate inquiry report, 1912 · recommendation · transcription", `The transverse bulkheads forward and abaft the machinery spaces should be continued watertight vertically to the <mark>uppermost continuous structural deck</mark>.`, { src: "US Senate Committee on Commerce, Report No. 806, 28 May 1912", x: 240, y: 300, w: 1440, size: 48, at: .05, hl: [.5] }); };
// ---------- S6 the last two hours ----------
R[45] = () => model(sq("b5", 45), []);
R[46] = () => { model(sq("b5", 46), [["dry", "still dry", 0, -220, .35]]); clock("1:40", "after the collision"); };
R[47] = () => chalk(T(960, 150, "lifeboat places vs people on board", 56, YEL) + at(.1, `<rect x="300" y="330" width="${1178 / 2201 * 1300}" height="140" style="fill:#f2c14e"/>`) + at(.12, T(300, 310, "1,178 places", 60, "text-anchor:start")) +
  at(.5, `<rect x="300" y="560" width="1300" height="140" style="fill:#e0503c"/>`) + at(.52, T(300, 540, "2,201 on board", 60, "text-anchor:start")) + T(960, 880, "British inquiry figures", 38));
R[48] = () => { model(sq("b5", 48), []); clock("2:20 a.m.", "15 April · 2 h 40 min"); punch([.3, 1.35, 1560, 640], [.65, 1.2, 700, 400]); };
R[49] = () => { bg("black"); big(560, 380, "1,490", .1, 170); lab(560, 620, "British inquiry", "dark", .15); big(1360, 380, "1,517", .45, 170); lab(1360, 620, "US Senate inquiry", "dark", .5); };
R[50] = () => page(46, "FINAL EFFECT", [["FINAL EFFECT", .4, "under"]], { w: 760, dy: 120 });
R[51] = () => page(46, "did not break in two", [["did not break in two", .3, "hl"]], { w: 620 });
const seabed = (pieces) => scene3((sc, cam) => {
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(400, 300, 80, 60), M3("#3a4a52")); bed.rotation.x = -Math.PI / 2; sc.add(bed);
  const rings = []; for (let i = 1; i < 9; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(i * 18, .18, 6, 120), M3("#6fb3c8", { em: .6 })); r.rotation.x = Math.PI / 2; r.scale.y = .7; r.position.y = .2; sc.add(r); rings.push(r); }
  const bow = hull({ walls: false, range: [-5, BOW], color: "#d8d2c2" }), st = hull({ walls: false, range: [-BOW, -12], color: "#d8d2c2" });
  for (const [h, clipX, side] of [[bow, 5, 1], [st, -20, -1]]) { h.g.scale.set(.8, .8, .8); sc.add(h.g); h.g.visible = false; h.side = side; }
  const lb = lab(0, 0, "bow", "dark", .2), ls = lab(0, 0, "stern", "dark", .35);
  return (u) => { rings.forEach((r, i) => r.visible = u * 1.3 > i / 9);
    bow.g.visible = st.g.visible = pieces; bow.g.position.set(-20, 1, 10); bow.g.rotation.y = .3; st.g.position.set(40, 1, -25); st.g.rotation.y = 2.6;
    cam.position.set(30 * u - 15, 95 - 15 * u, 85); cam.lookAt(5, 0, -5);
    if (pieces) { const [a, b] = scr(cam, bow.g.position), [c, d] = scr(cam, st.g.position); Object.assign(lb.style, { left: a + "px", top: b - 80 + "px" }); Object.assign(ls.style, { left: c + "px", top: d - 80 + "px" }); } else lb.style.display = ls.style.display = "none"; };
}, { note: pieces ? "schematic · positions and distance not to scale" : "schematic seabed · not real survey data" });
R[52] = () => { seabed(false); lab(960, 900, "found 1985 · about 73 years later", "dark", .4); };
R[53] = () => seabed(true);
R[54] = () => { desk(); tcard("British Inquiry · Frederick Scott, greaser · Q5681 · transcription", `“Do you mean the break was aft of her last funnel?” — “Yes, <mark>just aft of the last funnel</mark>.”`, { src: BRQ, x: 120, y: 160, w: 1100, size: 44, at: .05, hl: [.35], rot: -1.5 });
  tcard("British report · transcription", `“The ship <mark>did not break in two</mark> …” (cites Lightoller, 14075)`, { src: BRT, x: 820, y: 600, w: 980, size: 42, at: .6, hl: [.75], rot: 1.2 }); };
// ---------- S7 seams and the answer ----------
const SEAM = pop => chalk(P("M200 300H900V800H200Z") + P("M900 300H1700V800H900Z") + [380, 470, 560, 650, 740].map((y, i) => at(pop && i < 3 ? .25 + i * .15 : 0, circ(900, y, 22, pop && i < 3 ? "r" : ""))).join("") +
  T(960, 180, pop ? "slag-rich iron can turn brittle in cold water" : "plates held by rivets · about 3 million", 50, YEL) + T(960, 930, "seam, simplified", 36));
R[55] = () => model(sq("b2s", 55), [], { note: MN + " · opening positions schematic" });
R[56] = () => { SEAM(true); punch([.3, 1.5, 900, 560], [.7, 1, 960, 540]); };
R[57] = () => { chalk(T(500, 200, "rivets", 70, YEL) + T(1420, 200, "hull steel", 70, YEL) + P("M960 260V600") + at(.2, T(500, 420, "slag up to 3× today's limit", 42) + T(500, 500, "(NIST)", 36)) + at(.5, T(1420, 420, "not brittle", 42) + T(1420, 500, "(panel of naval architects)", 36)) + at(.8, T(960, 720, "how much did the rivets matter? debated", 48, RED))); punch([.3, 1.8, 300, 290], [.6, 1.8, 1800, 290], [.85, 1, 960, 540]); };
R[58] = () => page(47, "Observations", [["Observations", .3, "under"]], { w: 760, dy: 160 });
R[59] = () => model(sq("b2", 59), [["c4", "≈ 12 sq ft of openings", -260, 170, .15, "red"], ["e", "walls stop at E deck", 0, -200, .6]]);
R[60] = () => model(sq("b1", 60), [["spill", "over the top", 0, -170, .4]]);
R[61] = () => model(sq("b1", 61), []);
R[62] = () => four(null, .1);
R[63] = () => model(sq("b0", 63), [], { note: MN });
// ---------- thumbnails ----------
R[64] = () => { model("b1", []); big(700, 720, "WALLS TOO SHORT", 0, 150, "background:#14181acc;padding:0 40px"); };
R[65] = () => { model("b2s", []); big(760, 150, "ONLY 12 SQ FT?", 0, 160, "background:#14181acc;padding:0 40px"); };
R[66] = () => { model("b1", []); tcard("British report, 1912", `“But she <mark>could not remain afloat</mark> …”`, { src: "", x: 220, y: 560, w: 1000, size: 64, at: 0, hl: [-1], rot: -2 }); };
await build(R);
