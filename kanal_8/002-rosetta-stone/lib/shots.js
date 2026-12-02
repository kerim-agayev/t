// One shot per narration line (ids = sahneler.py). Every on-screen fact comes from ARASTIRMA.md / the narration.
// shot: { set, cam: [px,py,pz, lx,ly,lz] | (c) => array, s: (c) => state, ui: (c, e) => overlays, fov, cut }
// or [[fromP, shot], ...] for several cuts inside one line. c.p: 0..1 inside the line, c.q: 0..1 inside the shot.
// Keep the bottom 15% of the frame empty (subtitles are a separate .srt). Paper board: 1920x1080, items above y 900.
import { step, lerp, io } from './kit.js';
import { mapCam } from './map.js';

const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], io(k)));
const I = 'media/img/';
const IMG = {
  esmet: [I + 'esmet.jpg', 'Graffito of Esmet-Akhom, Philae, AD 394', 'Olaf Tausch · CC BY 3.0'],
  kircher: [I + 'kircher.jpg', 'Athanasius Kircher, Oedipus Aegyptiacus, vol. III', 'public domain'],
  rosette: [I + 'rosette.jpg', 'Rosetta and the Nile mouth, Description de l’Égypte', 'NYPL · public domain'],
  desc: [I + 'desc_hiero.jpg', 'The hieroglyphic part, engraved for the Description de l’Égypte', 'NYPL · public domain'],
  greek: [I + 'todd_greek.jpg', 'Greek text on the stone', 'Gary Todd · CC0'],
  hiero: [I + 'todd_hiero.jpg', 'Hieroglyphs on the stone', 'Gary Todd · CC0'],
  demotic: [I + 'todd_demotic.jpg', 'Demotic text on the stone', 'Gary Todd · CC0'],
  cart: [I + 'todd_cart.jpg', 'A ring on the stone: the name of Ptolemy', 'Gary Todd · CC0'],
  young: [I + 'young.jpg', 'Thomas Young, by H. P. Briggs, 1822', 'public domain'],
  cogniet: [I + 'cogniet.jpg', 'Jean-François Champollion, by Léon Cogniet, 1831', 'Louvre · public domain'],
  obelisk: [I + 'obelisk.jpg', 'The Philae obelisk today, Kingston Lacy, England', 'Vauxford · CC BY-SA 4.0'],
  lettre: [I + 'lettre.jpg', 'Lettre à M. Dacier, 1822: plate of names', 'public domain'],
  abu: [I + 'abusimbel.jpg', 'Abu Simbel, by David Roberts (print, 1846)', 'Library of Congress · public domain'],
  ram: [I + 'ramesses.jpg', 'Polisher with the name of Ramesses II, c. 1290–1224 BC', 'The Met · CC0'],
  precis: [I + 'precis.jpg', 'Précis du système hiéroglyphique, 1824, plate III', 'public domain'],
  apk: [I + 'apk.jpg', 'The stone in the British Museum today', 'APK · CC BY 4.0'],
  philae: [I + 'philae_c.jpg', 'Philae, by David Roberts (print, 1846)', 'Library of Congress · public domain'],
};
const ph = (id, k, x, y, w, rot = 0, op = 1, ex = {}) => ({ id, img: IMG[k][0], cap: IMG[k][1], credit: IMG[k][2], x, y, w, rot, op, ...ex });
const qt = (id, quote, src, x, y, w, op = 1, hl = 0, rot = 0) => ({ id, quote, src, x, y, w, op, hl, rot });
const nt = (id, note, x, y, w, op = 1, ex = {}) => ({ id, note, x, y, w, op, ...ex });

// overlays
const tag = (e, n, t) => e.text('tag', `${n}<b>${t}</b>`, { cls: 'tag', x: 0.05, y: 0.06 });
const sub = (e, t, op = 1) => e.text('sub', t, { x: 0.05, y: 0.115, op });
const badge = (e, t, s = '') => e.text('badge', `${t}${s ? `<small>${s}</small>` : ''}`, { cls: 'badge', x: 0.955, y: 0.06, align: 'right' });
const REC = (e, s = 'our 3D model') => badge(e, 'RECONSTRUCTION', s);
const STONE = (e) => REC(e, 'face: Jomard engraving, 1822, PD');
const SIGNS = (e) => badge(e, 'SIMPLIFIED SPELLINGS', 'signs: Noto Sans Egyptian Hieroglyphs, OFL');
const year = (e, y, s = '', op = 1) => e.text('year', `${y}${s ? `<small>${s}</small>` : ''}`, { cls: 'year', x: 0.955, y: 0.16, align: 'right', op });
const card = (e, id, html, x, y, op = 1, cls = 'card') => e.text(id, html, { cls, x, y, op });
const lb = (e, c, id, t, s, pt, a = 0, b = 2) => e.label(id, `${t}${s ? `<i>${s}</i>` : ''}`, c.pt(pt), { op: step(c.p, a, a + 0.08) * (1 - step(c.p, b, b + 0.06)) });

// ---- cameras
const ST_WIDE = [0.6, 1.5, 7.2, 0, 1.1, 0], ST_NEAR = [0.4, 1.4, 5.4, 0, 1.15, 0];
const ST_TOP = [0.3, 2.1, 3.9, 0, 1.8, 0], ST_LOW = [0.2, 0.55, 3.6, 0, 0.5, 0];
const stOrbit = (o, R = 6.6) => [Math.sin(-0.5 + o) * R, 1.6, Math.cos(-0.5 + o) * R, 0, 1.1, 0];
const TW = [0.3, 8.6, 2.9, 0, 0, 0.25], TW2 = [0, 8.0, 2.6, 0, 0, 0.2];
const T1 = [-0.9, 5.0, 2.3, -0.9, 0, 0.3], T1b = [-0.8, 4.4, 2.0, -0.8, 0, 0.3];
const tileCam = (k) => mix(TW, TW2, k);
const OB = (o) => [Math.sin(0.4 + o * 0.9) * 13, 2.2 + o, Math.cos(0.4 + o * 0.9) * 13, 0, 3.4, 0];
const EG = mapCam(31, 27, 20, 30), EU = mapCam(15, 41, 44, 25);
const M = (dist) => ({ pinScale: dist / 22 });

// ---- reusable states
const all3 = [1, 1, 1];
const PC = (ex = {}) => ({ rows: { P: 1, C: 1 }, snd: { P: 1, C: 1 }, ...ex });
const TK = (c) => ({ s: c.q });

export const SHOTS = {
  // ================================================================ hook: 3D stone in the dark, bands light up
  Hook_0: { set: 'stone', cam: (c) => mix([0.9, 1.6, 9.5, 0, 1.1, 0], ST_WIDE, c.q), s: (c) => ({ rot: -0.6 + 0.35 * c.q }),
    ui: (c, e) => { sub(e, 'Near Rosetta (Rashid), Egypt · summer 1799', step(c.p, 0.15, 0.3)); STONE(e); } },
  Hook_1: { set: 'stone', cam: (c) => mix(ST_WIDE, ST_NEAR, c.q), s: (c) => ({ rot: -0.25 + 0.2 * c.q, bands: [0.25, 0.5, 0.75].map((a) => step(c.p, a - 0.12, a) * (1 - 0.6 * step(c.p, a + 0.1, a + 0.2))) }),
    ui: (c, e) => { STONE(e); lb(e, c, 'b0', 'HIEROGLYPHS', '', 'hiero', 0.13); lb(e, c, 'b1', 'A FLOWING SCRIPT', '', 'demotic', 0.38); lb(e, c, 'b2', 'GREEK', '', 'greek', 0.63); } },
  Hook_2: { set: 'stone', cam: (c) => mix(ST_NEAR, [0.3, 0.9, 4.6, 0, 0.7, 0], c.q), s: (c) => ({ rot: -0.05, bands: [0, 0, 1] }),
    ui: (c, e) => { STONE(e); lb(e, c, 'b2', 'GREEK', 'scholars could read it', 'greek'); } },
  Hook_3: { set: 'paper', s: (c) => ({ view: [960, 470, lerp(1, 1.06, io(c.q))], items: [
    nt('y', '1799 <span style="color:#8a3a1a">→</span> 1822', 960, 250, 1200, 1, { cls: 'big' }),
    nt('n1', 'a second stone', 520, 560, 460, step(c.p, 0.3, 0.38)),
    nt('n2', 'a king’s name', 960, 640, 460, step(c.p, 0.45, 0.53)),
    nt('n3', 'Coptic<i>Egyptian in Greek letters</i>', 1400, 560, 520, step(c.p, 0.62, 0.7)) ] }) },
  Hook_4: { set: 'tiles', cam: (c) => mix([0.3, 6.5, 2.2, 0, 0, -0.5], [0.3, 5.6, 1.9, 0, 0, -0.6], c.q), s: (c) => ({ rows: { P: c.q * 1.6 }, snd: { P: step(c.p, 0.55, 0.75) } }),
    ui: (c, e) => SIGNS(e) },

  // ================================================================ the silence: map, Philae, collage
  Silence_0: { set: 'map', cam: (c) => mix(EG, mapCam(32.88, 24.02, 8, 35, -10), c.q), s: (c) => ({ pins: { philae: step(c.p, 0.4, 0.6) }, ...M(lerp(24, 8, io(c.q))) }),
    ui: (c, e) => { tag(e, 'I', 'THE SILENCE'); lb(e, c, 'ph', 'PHILAE', 'island in the Nile', 'philae', 0.55); } },
  Silence_1: { set: 'paper', s: (c) => ({ view: [960, 470, lerp(1, 1.1, io(c.q))], items: [
    ph('es', 'esmet', 620, 450, 520, -1.5),
    nt('d', '24 August 394', 1300, 300, 900, step(c.p, 0.05, 0.15), { cls: 'big' }),
    qt('q', '“for all time and <mark>eternity</mark>”', 'the last dated hieroglyphic inscription', 1300, 600, 660, step(c.p, 0.6, 0.7), step(c.p, 0.75, 0.95), 1) ] }) },
  Silence_2: { set: 'paper', s: (c) => ({ view: [960, 470, 1], items: [
    ph('p', 'philae', 640, 430, 760, -1),
    nt('a', '394<i>last dated hieroglyphs</i>', 1400, 300, 560, step(c.p, 0.1, 0.2)),
    nt('b', '452<i>last known demotic, Philae</i>', 1400, 560, 560, step(c.p, 0.55, 0.65)) ] }) },
  Silence_3: { set: 'map', cam: (c) => mix(mapCam(32.88, 24.02, 8, 35, -10), EG, c.q), s: () => ({ pins: { philae: 1 }, ...M(16) }),
    ui: (c, e) => { card(e, 'cop', '<b>COPTIC</b>Egyptian, written in an alphabet borrowed from Greek', 0.05, 0.2, step(c.p, 0.55, 0.65)); } },
  Silence_4: { set: 'paper', s: (c) => ({ view: [960, 450, lerp(1.08, 1, io(c.q))], items: [
    nt('y', '394 <span style="color:#8a3a1a">→</span> 1822', 960, 330, 1200, 1, { cls: 'big' }),
    nt('n', 'more than 1,400 years', 960, 560, 900, step(c.p, 0.4, 0.5)) ] }) },
  Silence_5: { set: 'paper', s: (c) => ({ view: [960, 470, 1], items: [
    nt('h', 'Horapollo<i>late antiquity</i>', 700, 300, 700),
    nt('g', 'goose = “son”<i>his reading of one sign</i>', 1200, 520, 620, step(c.p, 0.65, 0.75)) ] }) },
  Silence_6: { set: 'paper', s: (c) => ({ view: [lerp(900, 980, io(c.q)), lerp(420, 470, io(c.q)), lerp(1, 1.15, io(c.q))], items: [
    ph('k', 'kircher', 760, 470, 460, 1.5),
    nt('n', 'grand translations<i>almost all guesswork</i>', 1340, 420, 640, step(c.p, 0.55, 0.65)) ] }) },
  Silence_7: { set: 'paper', s: (c) => ({ view: [960, 470, lerp(1, 1.05, io(c.q))], items: [
    ph('k', 'kircher', 600, 470, 380, 1.5, 0.6),
    nt('n', 'each picture = an idea', 1220, 420, 800, 1, { tag: step(c.p, 0.6, 0.7) > 0.5 ? 'THE TRAP' : undefined }) ] }) },

  // ================================================================ the find: map Rashid, 3D stone, Greek last line
  Find_0: { set: 'map', cam: (c) => mix(EG, mapCam(30.42, 31.4, 7, 38, 10), c.q), s: (c) => ({ pins: { rashid: step(c.p, 0.3, 0.5), memphis: 0 }, ...M(lerp(24, 7, io(c.q))) }),
    ui: (c, e) => { tag(e, 'II', 'THE FIND'); lb(e, c, 'r', 'ROSETTA', 'Rashid', 'rashid', 0.45); } },
  Find_1: { set: 'map', cam: (c) => mix(mapCam(30.42, 31.4, 7, 38, 10), mapCam(31, 30.6, 9, 38, 10), c.q), s: (c) => ({ pins: { rashid: 1, memphis: step(c.p, 0.45, 0.6) }, ...M(8) }),
    ui: (c, e) => { lb(e, c, 'm', 'MEMPHIS', 'priests gather', 'memphis', 0.5); year(e, '196 BC', '27 March · Ptolemy V', step(c.p, 0.2, 0.3)); } },
  Find_2: { set: 'stone', cam: (c) => mix(ST_NEAR, ST_LOW, c.q), s: (c) => ({ rot: -0.15, bands: [0, 0, 0.25], last: step(c.p, 0.4, 0.55) }),
    ui: (c, e) => { STONE(e); card(e, 'q', '<b>LAST LINES OF THE GREEK</b>“in sacred and native and Greek characters”', 0.05, 0.2, step(c.p, 0.55, 0.65)); } },
  Find_3: { set: 'stone', cam: (c) => mix(ST_LOW, ST_WIDE, c.q), s: (c) => ({ rot: -0.15 + 0.1 * c.q, bands: [step(c.p, 0, 0.1), step(c.p, 0.2, 0.3), step(c.p, 0.4, 0.5)] }),
    ui: (c, e) => { STONE(e); lb(e, c, 'b0', 'SACRED', 'hieroglyphs', 'hiero', 0.05); lb(e, c, 'b1', 'NATIVE', 'demotic', 'demotic', 0.25); lb(e, c, 'b2', 'GREEK', 'same decree', 'greek', 0.45); } },
  Find_4: { set: 'map', cam: (c) => mix(mapCam(26, 40, 30, 25), EU, c.q), s: (c) => ({ pins: { rashid: 1, london: step(c.p, 0.6, 0.75) }, routes: { toLondon: step(c.p, 0.3, 0.8) }, ...M(34) }),
    ui: (c, e) => { lb(e, c, 'l', 'LONDON', 'British Museum', 'london', 0.72); year(e, '1801', 'French army surrenders', step(c.p, 0.1, 0.2) * (1 - step(c.p, 0.6, 0.65))); year(e, '1802', 'in the British Museum', step(c.p, 0.68, 0.75)); } },
  Find_5: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.12, io(c.q))], items: [
    ph('d', 'desc', 860, 400, 1100, -1),
    nt('n', 'drawings · prints · plaster casts', 960, 790, 1200, step(c.p, 0.15, 0.25)) ] }) },

  // ================================================================ why matching words fails
  Fail_0: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('g', 'greek', 560, 400, 720, -1.5),
    ph('h', 'hiero', 1360, 400, 720, 1.5, step(c.p, 0.3, 0.4)),
    nt('q', 'word = picture?', 960, 760, 800, step(c.p, 0.65, 0.75)) ] }), ui: (c, e) => tag(e, 'III', 'THE OBVIOUS METHOD') },
  Fail_1: { set: 'stone', cam: (c) => stOrbit(0.3 * c.q), s: (c) => ({ rot: 0, dim: step(c.p, 0, 0.5) }), ui: (c, e) => STONE(e) },
  Fail_2: { set: 'stone', cam: (c) => mix(ST_TOP, ST_WIDE, c.q), s: (c) => ({ rot: -0.1, edge: step(c.p, 0.02, 0.2), bands: [step(c.p, 0.3, 0.4), step(c.p, 0.55, 0.65), step(c.p, 0.75, 0.85)].map((v) => 0.6 * v) }),
    ui: (c, e) => { STONE(e); lb(e, c, 'e', 'BROKEN OFF', '', 'edge', 0.05); lb(e, c, 'b0', '14 LINES', 'hieroglyphs', 'hiero', 0.32); lb(e, c, 'b1', '32 LINES', 'demotic', 'demotic', 0.57); lb(e, c, 'b2', '54 LINES', 'Greek', 'greek', 0.77); } },
  Fail_3: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    nt('a', '1,419<i>hieroglyphic signs</i>', 600, 380, 640, step(c.p, 0.1, 0.18), { cls: 'big' }),
    nt('b', '≈ 486<i>Greek words</i>', 1320, 380, 640, step(c.p, 0.3, 0.38), { cls: 'big' }),
    nt('n', '1 picture ≠ 1 word', 960, 720, 900, step(c.p, 0.75, 0.83)) ] }), ui: (c, e) => e.text('src', 'count: Champollion, Précis, 1824', { cls: 'sub', x: 0.05, y: 0.06 }) },
  Fail_4: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.06, io(c.q))], items: [
    ph('d', 'demotic', 700, 420, 860, -1),
    nt('n', 'Silvestre de Sacy, 1802<i>a few names in the demotic</i>', 1420, 360, 560, step(c.p, 0.4, 0.5)) ] }) },
  Fail_5: { set: 'paper', s: (c) => ({ view: [900, 450, 1.06], items: [
    ph('d', 'demotic', 700, 420, 860, -1),
    nt('n', 'Johan Åkerblad, 1802<i>a demotic alphabet<br>about half right</i>', 1420, 560, 560, step(c.p, 0.1, 0.2)) ] }) },
  Fail_6: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), lerp(450, 420, io(c.q)), lerp(1, 1.2, io(c.q))], items: [
    ph('c', 'cart', 960, 470, 1000, 0),
    nt('n', 'NAMES = SOUNDS', 960, 110, 800, step(c.p, 0.1, 0.2)) ] }) },

  // ================================================================ Young, the ring, Champollion 1809
  Young_0: { set: 'paper', s: (c) => ({ view: [960, 450, lerp(1, 1.05, io(c.q))], items: [
    ph('y', 'young', 700, 440, 500, -1.5),
    nt('n', 'from 1814', 1300, 420, 500, step(c.p, 0.6, 0.7), { cls: 'big' }) ] }), ui: (c, e) => tag(e, 'IV', 'THE RING') },
  Young_1: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), lerp(430, 420, io(c.q)), lerp(1.2, 1.35, io(c.q))], items: [ph('c', 'cart', 960, 430, 1100, 0)] }),
    ui: (c, e) => card(e, 'n', '<b>OVAL RING</b>where the Greek mentions Ptolemy', 0.05, 0.18, step(c.p, 0.45, 0.55)) },
  Young_2: { set: 'tiles', cam: (c) => mix([0.3, 6.2, 1.2, 0, 0, -0.75], [0.1, 5.4, 1.0, 0, 0, -0.75], c.q), s: (c) => ({ rows: { P: 1 }, snd: { P: step(c.p, 0.3, 0.6) } }),
    ui: (c, e) => { SIGNS(e); card(e, 'n', '<b>YOUNG</b>several sound values right', 0.05, 0.18, step(c.p, 0.6, 0.7)); } },
  Young_3: { set: 'tiles', cam: () => [0.1, 5.6, 0.4, 0.1, 0, -1.35], s: () => ({ rows: { P: 1 }, snd: { P: 0.35 } }),
    ui: (c, e) => { SIGNS(e);
      card(e, 'e1', '<b>ERROR 1</b>some signs = whole syllables', 0.05, 0.17, step(c.p, 0.1, 0.18));
      card(e, 'e2', '<b>ERROR 2</b>sounds only for foreign names', 0.37, 0.17, step(c.p, 0.32, 0.4));
      card(e, 'e3', '<b>UNDERNEATH</b>“still symbolic”', 0.71, 0.17, step(c.p, 0.7, 0.78), 'card leg'); } },
  Young_4: { set: 'paper', s: (c) => ({ view: [960, 450, lerp(1, 1.06, io(c.q))], items: [
    ph('ch', 'cogniet', 520, 440, 440, -1.5),
    nt('y', '1809 · aged 18', 1240, 200, 700, step(c.p, 0.2, 0.3)),
    qt('q', '“I am convinced that <mark>no one will ever manage to explain it entirely</mark>.”', 'Champollion to his brother, 1809', 1240, 480, 760, step(c.p, 0.45, 0.55), step(c.p, 0.6, 0.95)) ] }) },
  Young_5: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    qt('q', '<mark>Translate the Greek into Coptic</mark>, and compare.', 'his brother’s suggestion', 960, 430, 1100, 1, step(c.p, 0.2, 0.7)) ] }) },

  // ================================================================ two names: obelisk, tiles match
  Names_0: { set: 'tiles', cam: (c) => tileCam(c.q), s: (c) => ({ rows: { P: 1, C: 0 }, snd: { P: 1 }, ring: { C: step(c.p, 0.6, 0.75) } }),
    ui: (c, e) => { tag(e, 'V', 'TWO NAMES'); SIGNS(e); lb(e, c, 'q', 'A SECOND NAME?', '', 'C5', 0.7); } },
  Names_1: { set: 'obelisk', cam: (c) => OB(c.q), s: (c) => ({ base: step(c.p, 0.55, 0.7), rings: step(c.p, 0.8, 0.9) }),
    ui: (c, e) => { REC(e, 'simplified'); year(e, '1815', 'Philae · William Bankes', step(c.p, 0.1, 0.2)); lb(e, c, 'b', 'GREEK', 'on the base', 'base', 0.6); lb(e, c, 'r', 'HIEROGLYPHS', 'on the shaft', 'rings', 0.85); } },
  Names_2: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('o', 'obelisk', 600, 440, 480, -1.5),
    nt('n1', 'Ptolemy', 1300, 300, 600, step(c.p, 0.2, 0.3)),
    nt('n2', 'two queens called Cleopatra', 1300, 450, 700, step(c.p, 0.32, 0.42)),
    nt('n3', 'two rings', 1300, 620, 600, step(c.p, 0.75, 0.85)) ] }) },
  Names_3: { set: 'tiles', cam: (c) => tileCam(c.q), s: (c) => ({ rows: { P: 1, C: step(c.p, 0.4, 0.95) } }),
    ui: (c, e) => { SIGNS(e); year(e, '1822', 'January: a copy arrives', step(c.p, 0.05, 0.15)); } },
  Names_4: { set: 'tiles', cam: () => TW2, s: (c) => ({ rows: { P: 1, C: 1 }, snd: { P: step(c.p, 0.05, 0.4), C: step(c.p, 0.5, 0.9) } }), ui: (c, e) => SIGNS(e) },
  Names_5: { set: 'tiles', cam: (c) => mix(TW2, TW, c.q), s: (c) => PC({ match: [step(c.p, 0.45, 0.6), step(c.p, 0.6, 0.75), step(c.p, 0.75, 0.9)], up: { P0: step(c.p, 0.45, 0.6), C4: step(c.p, 0.45, 0.6), P2: step(c.p, 0.6, 0.75), C3: step(c.p, 0.6, 0.75), P3: step(c.p, 0.75, 0.9), C1: step(c.p, 0.75, 0.9) } }),
    ui: (c, e) => SIGNS(e) },
  Names_6: { set: 'tiles', cam: (c) => mix(TW, [-0.9, 5.6, 2.0, -0.9, 0, 0.1], c.q), s: (c) => ({ rows: { P: 1, C: 1 }, snd: { P: 0.25, C: 0.25 }, hl: { P3: step(c.p, 0.15, 0.3), C1: step(c.p, 0.35, 0.5) } }),
    ui: (c, e) => { SIGNS(e); lb(e, c, 'a', '4TH SIGN', '', 'P3', 0.2); lb(e, c, 'b', '2ND SIGN', '', 'C1', 0.4); } },
  Names_7: { set: 'tiles', cam: () => [-0.9, 5.6, 2.0, -0.9, 0, 0.1], s: (c) => ({ rows: { P: 1, C: 1 }, snd: { P: 0.25, C: 0.25 }, hl: { P3: 1, C1: 1 }, match: [0, 0, step(c.p, 0.1, 0.3)] }),
    ui: (c, e) => { SIGNS(e); lb(e, c, 'l', 'LION', 'Champollion: “lion en repos”', 'C1', 0.15); } },
  Names_8: { set: 'tiles', cam: () => TW, s: (c) => PC({ match: [step(c.p, 0.05, 0.2), step(c.p, 0.45, 0.6), 1], up: { P0: step(c.p, 0.05, 0.2), C4: step(c.p, 0.05, 0.2), P2: step(c.p, 0.45, 0.6), C3: step(c.p, 0.45, 0.6) } }),
    ui: (c, e) => { SIGNS(e); lb(e, c, 'p', 'P', '“rectangle”', 'P0', 0.15); lb(e, c, 'o', 'O', '“flower”', 'P2', 0.55); } },
  Names_9: { set: 'tiles', cam: (c) => mix(TW, [0.3, 6.0, 2.2, 0.3, 0, 0.05], c.q), s: (c) => PC({ match: all3, hl: { P1: step(c.p, 0.12, 0.22), C6: step(c.p, 0.28, 0.38) } }),
    ui: (c, e) => { SIGNS(e); lb(e, c, 'a', 'T', 'half-circle', 'P1', 0.15); lb(e, c, 'b', 'T', 'open hand', 'C6', 0.3); } },
  Names_10: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.06, io(c.q))], items: [
    ph('l', 'lettre', 700, 440, 520, -1),
    nt('a', 'to Bon-Joseph Dacier<i>Académie des Inscriptions</i>', 1300, 260, 720, step(c.p, 0.15, 0.25)),
    nt('b', '22 September 1822<i>dated</i>', 1300, 470, 720, step(c.p, 0.45, 0.55)),
    nt('c', '27 September 1822<i>read to the Academy</i>', 1300, 680, 720, step(c.p, 0.75, 0.85)) ] }) },
  Names_11: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('ch', 'cogniet', 420, 440, 360, -1.5, 0.85),
    { ...qt('q', '“I’ve got it!”', 'family story · first printed 1856, by an early biographer', 1180, 420, 880, 1, 0, -1), tag: step(c.p, 0.8, 0.88) > 0.5 ? 'STORY' : undefined } ] }) },

  // ================================================================ Ramesses: the real test
  Ramesses_0: { set: 'tiles', cam: (c) => mix(TW, TW2, c.q), s: () => PC({ match: all3 }),
    ui: (c, e) => { tag(e, 'VI', 'A PHARAOH'); SIGNS(e); card(e, 'n', '<b>GREEK RULERS OF EGYPT</b>Ptolemy · Cleopatra', 0.05, 0.18, step(c.p, 0.6, 0.7)); } },
  Ramesses_1: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.06, io(c.q))], items: [
    ph('l', 'lettre', 700, 440, 520, -1),
    nt('a', 'older monuments<i>“still resisted”</i>', 1300, 330, 720, step(c.p, 0.3, 0.4)),
    nt('b', 'sound-signs far older?<i>he already suspected</i>', 1300, 580, 720, step(c.p, 0.7, 0.8)) ] }) },
  Ramesses_2: { set: 'map', cam: (c) => mix(EG, mapCam(31.63, 22.34, 8, 35, 0), c.q), s: (c) => ({ pins: { abusimbel: step(c.p, 0.4, 0.6), philae: 0.6 }, ...M(lerp(24, 8, io(c.q))) }),
    ui: (c, e) => lb(e, c, 'a', 'ABU SIMBEL', 'a native pharaoh’s temple', 'abusimbel', 0.5) },
  Ramesses_3: { set: 'paper', s: (c) => ({ view: [lerp(900, 960, io(c.q)), 430, lerp(1.15, 1, io(c.q))], items: [
    ph('a', 'abu', 900, 490, 860, -1),
    nt('n', 'copies by Jean-Nicolas Huyot<i>in Champollion’s hands by Sept. 1822</i>', 960, 85, 1300, step(c.p, 0.45, 0.55)) ] }) },
  Ramesses_4: { set: 'tiles', cam: (c) => mix(T1, T1b, c.q), s: (c) => ({ rows: { R: 1 }, hl: { R0: step(c.p, 0.05, 0.15) * (1 - step(c.p, 0.5, 0.6)) }, snd: { R: step(c.p, 0.4, 0.5) } }),
    ui: (c, e) => { SIGNS(e); lb(e, c, 's', 'SUN DISC', 'Coptic “Ray”: Ra', 'R0', 0.1); } },
  Ramesses_5: { set: 'tiles', cam: () => T1b, s: (c) => ({ rows: { R: 1 }, snd: { R: 1 }, hl: { R1: step(c.p, 0.2, 0.3) } }),
    ui: (c, e) => { SIGNS(e); card(e, 'm', '<b>COPTIC “MISE”</b>to give birth', 0.05, 0.18, step(c.p, 0.15, 0.25)); card(e, 'r', '<b>RA-MES-SU</b>“Ra is the one who bore him”', 0.05, 0.36, step(c.p, 0.45, 0.55)); year(e, 'RAMESSES', '', step(c.p, 0.85, 0.92)); } },
  Ramesses_6: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.08, io(c.q))], items: [
    ph('r', 'ram', 760, 440, 420, -1),
    nt('n', 'an Egyptian name<i>spelled partly in sounds</i>', 1300, 420, 700, step(c.p, 0.3, 0.4)) ] }) },
  Ramesses_7: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('p', 'precis', 560, 440, 400, -1.5),
    qt('q', '“figuratif, symbolique et phonétique <mark>à-la-fois</mark>”', 'Champollion, Précis, 1824 · figurative, symbolic and phonetic, all at once', 1260, 440, 860, step(c.p, 0.4, 0.5), step(c.p, 0.7, 0.95)) ] }) },
  Ramesses_8: [[0, { set: 'stone', cam: (c) => stOrbit(0.2 * c.q, 6), s: () => ({ rot: 0, bands: [0.5, 0, 0] }), ui: (c, e) => STONE(e) }],
    [0.25, { set: 'tiles', cut: true, cam: (c) => mix(T1, T1b, c.q), s: (c) => ({ rows: { X: 1 }, snd: { X: step(c.p, 0.25, 0.9) } }),
      ui: (c, e) => { badge(e, 'ONE EXAMPLE EACH', 'signs: Noto Sans Egyptian Hieroglyphs, OFL'); lb(e, c, 'a', 'L', 'lion', 'X0', 0.3); lb(e, c, 'b', 'SUN', 'the word itself', 'X1', 0.5); lb(e, c, 'c', 'SEATED MAN', 'marks a man’s word', 'X2', 0.72); } }]],
  Ramesses_9: { set: 'tiles', cam: (c) => mix(T1b, T1, c.q), s: () => ({ rows: { X: 1 }, snd: { X: 1 } }),
    ui: (c, e) => { badge(e, 'ONE EXAMPLE EACH', 'signs: Noto Sans Egyptian Hieroglyphs, OFL');
      card(e, 'h', '<b>HORAPOLLO</b>partly right: ideas', 0.05, 0.18, step(c.p, 0.05, 0.12));
      card(e, 'y', '<b>YOUNG</b>partly right: sounds', 0.05, 0.36, step(c.p, 0.35, 0.42));
      card(e, 'b', '<b>THE ANSWER</b>both, at once', 0.05, 0.54, step(c.p, 0.7, 0.77)); } },

  // ================================================================ credit, the stone today
  End_0: { set: 'paper', s: (c) => ({ view: [960, 450, lerp(1.05, 1, io(c.q))], items: [
    ph('y', 'young', 560, 440, 420, -2), ph('ch', 'cogniet', 1360, 440, 400, 2),
    nt('q', '?', 960, 420, 200, step(c.p, 0.3, 0.4), { cls: 'big' }) ] }), ui: (c, e) => tag(e, 'VII', 'THE CREDIT') },
  End_1: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('ch', 'cogniet', 420, 440, 380, -1.5),
    qt('q', '“A real discovery would be to have <mark>actually read this name</mark>.”', 'Champollion', 1180, 440, 900, 1, step(c.p, 0.45, 0.9)) ] }) },
  End_2: { set: 'paper', s: (c) => ({ view: [960, 450, 1], items: [
    ph('y', 'young', 420, 440, 380, -1.5),
    qt('q', '“…the lock was so <mark>dreadfully rusty</mark> that no common arm would have had strength enough to turn it.”', 'Thomas Young to a friend, 1822', 1180, 440, 900, 1, step(c.p, 0.45, 0.8)) ] }) },
  End_3: { set: 'paper', s: (c) => ({ view: [lerp(960, 900, io(c.q)), 450, lerp(1, 1.06, io(c.q))], items: [
    ph('l', 'lettre', 700, 440, 520, -1),
    nt('n', 'credits Young<i>with the values of four signs</i>', 1300, 420, 720, step(c.p, 0.3, 0.4)) ] }) },
  End_4: { set: 'map', cam: (c) => mix(mapCam(16, 40, 40, 15), mapCam(16, 40, 36, 18), c.q), s: (c) => ({ pins: { cairo: step(c.p, 0.05, 0.2), paris: step(c.p, 0.5, 0.65) }, ...M(34) }),
    ui: (c, e) => { lb(e, c, 'e', 'EGYPT', '1828', 'cairo', 0.1); lb(e, c, 'p', 'PARIS', 'died 1832, aged 41', 'paris', 0.55); } },
  End_5: { set: 'paper', s: (c) => ({ view: [lerp(960, 880, io(c.q)), 450, lerp(1, 1.1, io(c.q))], items: [
    ph('a', 'apk', 640, 430, 480, -1),
    nt('n', '28 copies of the decree<i>21 of them in Egypt · British Museum</i>', 1320, 420, 700, step(c.p, 0.35, 0.45)) ] }) },
  End_6: { set: 'map', cam: () => EU, s: () => ({ pins: { london: 1, cairo: 1 }, routes: { toLondon: 1 }, ...M(34) }),
    ui: (c, e) => { card(e, 'a', '<b>2022 · EGYPTIAN SCHOLARS</b>petition for its return: “a spoil of war”', 0.6, 0.2, step(c.p, 0.05, 0.15));
      card(e, 'b', '<b>BRITISH MUSEUM</b>1801 surrender treaty<br>no request from Egypt’s government', 0.6, 0.42, step(c.p, 0.5, 0.6)); } },
  End_7: { set: 'paper', s: (c) => ({ view: [960, 450, lerp(1, 1.05, io(c.q))], items: [
    ph('ch', 'cogniet', 480, 440, 400, -1.5),
    nt('a', '1809<i>“no one will ever… explain it entirely”</i>', 1250, 290, 900, 1, { cls: 'big' }),
    nt('b', '1822<i>he read a pharaoh’s name</i>', 1250, 600, 900, step(c.p, 0.45, 0.55), { cls: 'big' }) ] }) },
  // last line + wordless end-screen outro: slow orbit, centre and right kept calm
  End_8: { set: 'stone', cam: (c) => stOrbit(0.9 * c.q, 7.4), s: (c) => ({ rot: 0, bands: [0.35 * (1 - c.q), 0, 0] }), ui: (c, e) => STONE(e) },
};

export const COVER = {
  // thumbnail A: the stone, one ring (Ptolemy's name) glowing gold and circled; bottom-right left empty
  A: { set: 'stone', cam: [0.75, 1.9, 2.0, 0.42, 1.82, 0], fov: 30, s: () => ({ rot: -0.12, cart: 1, dim: 0.15 }),
    ui: (c, e) => e.text('ct', 'ONE<br><b>NAME</b>', { cls: 'cover', x: 0.62, y: 0.1 }) },
};
