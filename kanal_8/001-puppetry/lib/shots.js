// One shot per narration sentence (ids = sahneler.py). Every on-screen fact comes from ARASTIRMA.md.
// shot: { set, cam: [px,py,pz, lx,ly,lz] | (c) => array, s: (c) => state, ui: (c, e) => overlays, fov, cut }
// or [[fromP, shot], ...] for several cuts inside one sentence. c.p: 0..1 inside the sentence, c.tk: s since shot start.
// Keep the bottom 15% of the frame empty (subtitles are a separate .srt).
import { step, lerp, io } from './kit.js';
import { mapCam } from './map.js';

const mix = (a, b, k) => a.map((v, i) => lerp(v, b[i], io(k)));
const I = 'media/img/';
const IMG = {
  met: [I + 'met_546440.jpg', 'Figurine of a pygmy dance leader, ivory, H. 6.5 cm, Lisht, c. 1950–1885 BC', 'The Met 34.1.130 · public domain'],
  pupi: [I + 'Angelica_et_Carlo_Magno_Lipari_jpg.jpg', 'Opera dei Pupi puppets (modern photo, Lipari)', 'Ji-Elle · CC BY-SA 3.0'],
  pupi2: [I + 'Via_bara_all_olivella_teatro_dei_pupi_cuticchio_JP.jpg', 'A pupi theatre in Palermo today', 'HowRapid · public domain'],
  china: [I + '_Young_Lady_19th_century_shadow_puppet_from_Sichua.jpg', 'Chinese shadow figure, Sichuan, 19th c.', 'Lin Liu-Hsin Museum · photo Hiart · CC0'],
  wayang: ['stil/img/wayang_kulit_ch.jpg', 'Wayang kulit figure, Java, 19th c.', 'Cooper Hewitt 1935-15-1 · CC0'],
  wayangRP: [I + 'wajang_rp.jpg', 'Wayang figure, photographed 1857–1880', 'Rijksmuseum RP-F-F01025-CH · CC0'],
  golek: [I + 'COLLECTIE_TROPENMUSEUM_Houten_wajang_golek_pop_TMn.jpg', 'Wooden wayang golek puppet, before 1914', 'Tropenmuseum / Wereldmuseum Amsterdam · CC BY-SA 3.0'],
  pepys: [I + 'Samuel_Pepys_jpg.jpg', 'Samuel Pepys, by John Hayls, 1666', 'public domain'],
  pulci: [I + 'Pulcinella_Puppet_18th_century_CH_18298211_jpg.jpg', 'Pulcinella puppet, Italy, 18th c.', 'Cooper Hewitt · public domain'],
  cruik: [I + 'cruikshank.jpg', 'Punch and Judy, illustrated by George Cruikshank, 1828', 'public domain'],
  guignol: [I + 'guignol.jpg', 'Guignol glove puppet, Lyon, 19th c.', 'BnF · public domain'],
  vent: [I + 'Miss_Madeline_Rosa_Ventriloquist_Evanion_collectio.jpg', 'Ventriloquist poster, 1883', 'British Library, Evanion collection · CC0'],
  mario: [I + 'Theatervoorstelling_met_muzikanten_en_marionet_RP_.jpg', 'Marionette show with musicians, 1888', 'Rijksmuseum RP-P-1951-142 · CC0'],
};
const ph = (id, k, x, y, w, rot = 0, op = 1) => ({ id, img: IMG[k][0], cap: IMG[k][1], credit: IMG[k][2], x, y, w, rot, op });
const qt = (id, quote, src, x, y, w, op = 1, hl = 0, rot = 0) => ({ id, quote, src, x, y, w, op, hl, rot });
const nt = (id, note, x, y, w, op = 1, ex = {}) => ({ id, note, x, y, w, op, ...ex });

// overlays
const tag = (e, n, t) => e.text('tag', `${n}<b>${t}</b>`, { cls: 'tag', x: 0.05, y: 0.06 });
const sub = (e, t, op = 1) => e.text('sub', t, { x: 0.05, y: 0.115, op });
const badge = (e, t, s = '') => e.text('badge', `${t}${s ? `<small>${s}</small>` : ''}`, { cls: 'badge', x: 0.955, y: 0.06, align: 'right' });
const REC = (e, s = 'our 3D model') => badge(e, 'RECONSTRUCTION', s);
const year = (e, y, s = '', op = 1) => e.text('year', `${y}${s ? `<small>${s}</small>` : ''}`, { cls: 'year', x: 0.955, y: 0.16, align: 'right', op });
const card = (e, id, html, x, y, op = 1, cls = 'card') => e.text(id, html, { cls, x, y, op });
const lb = (e, c, id, t, s, pt, a = 0, b = 2) => e.label(id, `${t}${s ? `<i>${s}</i>` : ''}`, c.pt(pt), { op: step(c.p, a, a + 0.08) * (1 - step(c.p, b, b + 0.06)) });

// ---- cameras
const SH_FRONT = [0, 1.6, 5.6, 0, 1.55, 0];
const shOrbit = (o) => { const a = o * 2.25, R = 5.6 - 0.4 * o; return [Math.sin(a) * R, 1.6 + 0.6 * o, Math.cos(a) * R, 0, 1.55, -0.7 * o]; };
const MA_FRONT = [0, 0.55, 3.3, 0, 0.55, 0], MA_TOP = [1.3, 2.05, 2.3, 0, 1.0, 0];
const PU_FRONT = [0.4, 1.1, 3.3, 0, 1.0, 0], PU_HIGH = [1.9, 2.0, 2.9, 0, 1.15, 0];
const GO_FRONT = [0, 1.0, 2.4, 0, 0.95, 0], GO_LOW = [0.9, 0.35, -1.7, 0, 0.75, 0];
const BU_WIDE = [2.6, 1.8, 5.4, 0, 1.0, 0], BU_FRONT = [0.6, 1.3, 4.6, 0, 1.0, 0], BU_HEAD = [6.9, 1.5, 2.4, 6, 1.25, 0];
const GL_FRONT = [0, 1.8, 3.8, 0, 1.75, 0], GL_SIDE = [2.8, 1.7, 1.9, 0, 1.5, 0], GL_CLOSE = [4.25, 1.38, 1.7, 4, 1.32, 0], SWZ = [-4, 1.4, 0.55, -4, 1.2, 0];
const VE = [0.75, 1.0, 1.25, 0, 0.92, 0];
const FO_SIDE = [3.6, 1.75, 3.2, 0, 1.4, 0.6], FO_TV = [0, 2.0, 2.1, 0, 2.0, 0], TEA = [6.5, 1.3, 1.0, 6, 0.98, 0];
const pins = (ids, c, a = 0) => Object.fromEntries(ids.map((id, i) => [id, step(c.p, a + i * 0.08, a + i * 0.08 + 0.1)]));
const M = (dist) => ({ pinScale: dist / 22 });

// ---- reusable shots
const shadowFront = (ex = {}) => ({ set: 'shadow', cam: (c) => mix(SH_FRONT, [0, 1.6, 4.9, 0, 1.55, 0], c.q), s: () => ({ fig: 'wayang' }), ui: (c, e) => REC(e, 'figure: Cooper Hewitt, CC0'), ...ex });
const montage = (set, cam, s = () => ({})) => ({ set, cam, s, ui: (c, e) => REC(e) });

export const SHOTS = {
  // ================================================================ hook
  Hook_0: { set: 'shadow', cam: (c) => mix([0, 1.6, 6.4, 0, 1.55, 0], SH_FRONT, c.q), s: () => ({ fig: 'wayang' }),
    ui: (c, e) => { sub(e, 'Plato · Republic, Book VII', step(c.p, 0.3, 0.45)); REC(e, 'figure: Cooper Hewitt, CC0'); } },
  Hook_1: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.12, io(c.q))], items: [
    qt('plato', '“…a low wall built along the way, <mark>like the screen which marionette players have in front of them</mark>…”', 'Plato, Republic VII · trans. B. Jowett', 960, 470, 1250, step(c.p, 0, 0.08), step(c.p, 0.55, 0.95)) ] }),
    ui: () => {} },
  Hook_2: { set: 'shadow', cam: (c) => shOrbit(0.5 * io(c.q)), s: () => ({ fig: 'wayang' }), ui: (c, e) => { sub(e, 'An image borrowed from a puppet show'); REC(e, 'figure: Cooper Hewitt, CC0'); } },
  Hook_3: { set: 'shadow', cam: (c) => shOrbit(lerp(0.5, 1, io(c.q))), s: () => ({ fig: 'wayang' }),
    ui: (c, e) => { REC(e, 'figure: Cooper Hewitt, CC0'); lb(e, c, 'l1', 'LAMP', 'the only light', 'lamp', 0.4); lb(e, c, 'l2', 'SCREEN', 'stretched cloth', 'screen', 0.5); lb(e, c, 'l3', 'FIGURE', 'flat, cut leather', 'fig', 0.6); } },
  Hook_4: [
    [0, { set: 'paper', s: (c) => ({ view: [960, 520, 1], items: [nt('q1', 'How old?', 560, 420, 420, step(c.p, 0.0, 0.06), { cls: 'big' }), nt('q2', 'Who first?', 1300, 420, 440, step(c.p, 0.12, 0.18), { cls: 'big' }), nt('q3', 'Why do they still fool us?', 960, 640, 1100, step(c.p, 0.26, 0.32), { cls: 'big' })] }) }],
    [0.42, montage('marionette', MA_TOP, () => ({ open: true }))],
    [0.5, montage('glove', GL_FRONT)],
    [0.57, montage('golek', GO_FRONT)],
    [0.64, shadowFront({ cam: SH_FRONT })],
  ],
  Hook_5: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [
    ...['Strings', 'Shadows', 'Rods', 'Three puppeteers', 'Gloves', 'Mouths'].map((k, i) => nt('k' + i, k, 330 + (i % 3) * 630, 300 + Math.floor(i / 3) * 170, 520, step(c.p, 0.05 + i * 0.05, 0.1 + i * 0.05))),
    qt('date', '9 May 1662', 'keep this date', 960, 760, 520, step(c.p, 0.62, 0.7), 0, -3) ] }), ui: () => {} },

  // ================================================================ origins
  Origins_0: { set: 'map', cam: (c) => mix(mapCam(40, 28, 95, 25), mapCam(45, 28, 80, 28), c.q), s: () => ({ ...M(80) }),
    ui: (c, e) => { tag(e, 'I', 'BEFORE THE RECORD'); card(e, 'c0', '<b>WHERE DID PUPPETS BEGIN?</b>Nobody knows.', 0.05, 0.17, step(c.p, 0.15, 0.25)); } },
  Origins_1: { set: 'map', cam: (c) => mix(mapCam(45, 28, 80, 28), mapCam(31.2, 29.6, 16, 35), c.q), s: (c) => ({ pins: { lisht: step(c.p, 0.3, 0.45) }, ...M(16) }),
    ui: (c, e) => { tag(e, 'I', 'BEFORE THE RECORD'); lb(e, c, 'lisht', 'LISHT, EGYPT', 'burial, c. 1950–1885 BC', 'lisht', 0.5); } },
  Origins_2: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [ph('met', 'met', 520, 520, 520, -2, step(c.p, 0, 0.06)),
    qt('metq', '“A young Egyptian woman named Hepy was given an automaton consisting of a board with pygmy figures that could be <mark>turned by pulling strings</mark> fastened around their bases.”', 'The Metropolitan Museum of Art, object 34.1.130', 1300, 520, 820, step(c.p, 0.12, 0.2), step(c.p, 0.55, 0.85))] }) },
  Origins_3: { set: 'paper', s: (c) => ({ view: [lerp(960, 560, io(c.q * 1.4)), 520, lerp(1, 1.7, io(c.q * 1.4))], items: [ph('met', 'met', 520, 520, 520, -2),
    qt('metq', '“A young Egyptian woman named Hepy was given an automaton consisting of a board with pygmy figures that could be <mark>turned by pulling strings</mark> fastened around their bases.”', 'The Metropolitan Museum of Art, object 34.1.130', 1300, 520, 820, 1 - step(c.q, 0, 0.4), 1),
    nt('toy', 'A mechanical toy<i>not a theatre</i>', 520, 870, 420, step(c.p, 0.15, 0.25))] }) },
  Origins_4: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [
    qt('hdt', '“…images a cubit high, <mark>pulled by strings</mark>, which the women carry round to the villages.”', 'Herodotus, Histories 2.48 · trans. G. Rawlinson', 900, 480, 1100, step(c.p, 0, 0.07), step(c.p, 0.45, 0.75), -1),
    nt('hn', 'Egyptian festival figures', 900, 760, 700, step(c.p, 0.15, 0.25))] }) },
  Origins_5: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.08, c.q)], items: [
    nt('xn', 'A showman from Syracuse<i>at a dinner party</i>', 960, 300, 900, step(c.p, 0, 0.08)),
    qt('xen', '“Fools, in faith. <mark>They give me a livelihood by coming to view my marionettes.</mark>”', 'Xenophon, Symposium 4.55 · Loeb trans.', 960, 560, 1150, step(c.p, 0.3, 0.38), step(c.p, 0.6, 0.95), 1)] }) },
  Origins_6: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [
    qt('ari', '“The movements of animals may be compared with those of <mark>automatic puppets</mark>…”', 'Aristotle, On the Motion of Animals 7 · trans. A. S. L. Farquharson', 960, 500, 1150, step(c.p, 0, 0.08), step(c.p, 0.4, 0.85))] }) },
  Origins_7: { set: 'map', cam: (c) => mix(mapCam(50, 28, 60, 30), mapCam(78, 22, 28, 32), c.q), s: (c) => ({ pins: { india: step(c.p, 0.1, 0.25) }, ...M(28) }),
    ui: (c, e) => { tag(e, 'I', 'BEFORE THE RECORD'); lb(e, c, 'ind', 'INDIA', '', 'india', 0.2); card(e, 'sut', '<b>SUTRADHARA</b>“threadholder”: the puppet player<br>and the stage manager of Sanskrit drama', 0.05, 0.17, step(c.p, 0.35, 0.45)); } },
  Origins_8: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [
    qt('pis', '“…<mark>the Indian drama was developed out of the puppet-play</mark>…”', 'Richard Pischel, The Home of the Puppet-Play · lecture 1900, English 1902', 960, 460, 1200, step(c.p, 0, 0.08), step(c.p, 0.3, 0.6)),
    nt('one', 'One scholar’s theory', 960, 730, 700, step(c.p, 0.75, 0.85))] }) },
  Origins_9: { set: 'map', cam: (c) => mix(mapCam(78, 22, 28, 32), mapCam(45, 30, 75, 28), c.q), s: (c) => ({ pins: { india: 1, lisht: step(c.p, 0.3, 0.4), athens: step(c.p, 0.35, 0.45), syracuse: step(c.p, 0.4, 0.5) }, ...M(60) }),
    ui: (c, e) => { tag(e, 'I', 'BEFORE THE RECORD'); } },

  // ================================================================ marionette
  Mario_0: { set: 'marionette', cam: (c) => mix([0, 0.55, 3.8, 0, 0.5, 0], MA_FRONT, c.q), s: () => ({}), ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); sub(e, 'What the audience sees'); REC(e); } },
  Mario_1: { set: 'marionette', cam: (c) => mix(MA_FRONT, MA_TOP, c.q * 1.3), s: (c) => ({ open: c.q > 0.15 }),
    ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); sub(e, 'What is really there'); REC(e); lb(e, c, 'ctl', 'CONTROL', 'held in the hand', 'ctl', 0.55); lb(e, c, 'str', 'STRINGS', 'one to each part', 'strings', 0.4); } },
  Mario_2: { set: 'marionette', cam: (c) => mix(MA_TOP, [-1.4, 2.0, 2.4, 0, 0.9, 0], c.q), s: () => ({ open: true }), ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); REC(e); } },
  Mario_3: { set: 'map', cam: (c) => mix(mapCam(14, 40, 40, 30), mapCam(14.2, 37.8, 9, 35), c.q), s: (c) => ({ pins: { palermo: step(c.p, 0.4, 0.5), catania: step(c.p, 0.45, 0.55) }, ...M(9) }),
    ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); year(e, 'early 1800s', 'Opera dei Pupi, Sicily', step(c.p, 0.5, 0.6)); lb(e, c, 'pa', 'PALERMO', '', 'palermo', 0.5); lb(e, c, 'ca', 'CATANIA', '', 'catania', 0.55); } },
  Mario_4: { set: 'paper', s: (c) => ({ view: [lerp(960, 1010, c.q), 540, lerp(1, 1.06, c.q)], items: [ph('pupi', 'pupi', 560, 540, 500, -2, step(c.p, 0, 0.06)),
    nt('car', 'The knights of Charlemagne', 1300, 360, 800, step(c.p, 0.1, 0.2)),
    qt('orl', 'Orlando Furioso', 'Renaissance epic, printed 1516', 1300, 600, 640, step(c.p, 0.55, 0.65), 0, 2)] }) },
  Mario_5: { set: 'pupi', cam: (c) => mix(PU_FRONT, PU_HIGH, c.q), s: () => ({}),
    ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); REC(e, 'after WEPA (UNIMA) description'); lb(e, c, 'hr', 'IRON ROD', 'to the head', 'headRod', 0.1, 0.36); lb(e, c, 'ar', 'IRON ROD', 'to the sword arm', 'armRod', 0.38, 0.62); lb(e, c, 'st', 'STRINGS', 'the rest', 'str', 0.6); } },
  Mario_6: { set: 'pupi', cam: [0.2, 1.0, 4.6, 0.05, 0.8, 0], s: () => ({ two: true, closed: true }),
    ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); REC(e, 'sizes: WEPA (UNIMA)'); lb(e, c, 'k1', 'PALERMO', 'up to ~1 m · ~8 kg', 'k1', 0.05); lb(e, c, 'k2', 'CATANIA', 'up to 1.4 m · 16 kg+', 'k2', 0.5); } },
  Mario_7: { set: 'pupi', cam: (c) => mix([-1.6, 0.6, 3.2, 0, 1.0, 0], [1.6, 0.5, 3.0, 0, 1.0, 0], c.q), s: () => ({}), ui: (c, e) => { tag(e, 'II', 'STRINGS FROM ABOVE'); REC(e); } },

  // ================================================================ shadow play
  Shadow_0: { set: 'shadow', cam: [0, 1.6, 6.6, 0, 1.55, 0], s: () => ({ fig: 'wayang' }), ui: (c, e) => tag(e, 'III', 'LIGHT AND LEATHER') },
  Shadow_1: { set: 'shadow', cam: (c) => mix([0, 1.6, 6.6, 0, 1.55, 0], SH_FRONT, c.q), s: () => ({ fig: 'wayang' }), ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); sub(e, 'What the audience sees'); REC(e, 'figure: Cooper Hewitt, CC0'); } },
  Shadow_2: { set: 'shadow', cam: (c) => shOrbit(io(c.q * 1.3)), s: () => ({ fig: 'wayang' }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); sub(e, 'What is really there'); REC(e, 'figure: Cooper Hewitt, CC0'); lb(e, c, 'l1', 'LAMP', '', 'lamp', 0.3); lb(e, c, 'l2', 'SCREEN', 'stretched cotton', 'screen', 0.45); lb(e, c, 'l3', 'FIGURE', 'flat leather', 'fig', 0.6); lb(e, c, 'l4', 'ROD', '', 'rod', 0.75); } },
  Shadow_3: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [ph('china', 'china', 960, 520, 420, 2, step(c.p, 0, 0.1))] }) },
  Shadow_4: { set: 'paper', s: (c) => ({ view: [lerp(960, 1060, c.q), 540, 1], items: [ph('china', 'china', 520, 520, 420, 2),
    { ...nt('han', 'A Han emperor<i>his dead wife Li · a tent · an alchemist</i>', 1250, 380, 800, step(c.p, 0.0, 0.08)), tag: 'LEGEND' },
    nt('late', 'Called the origin<i>only centuries later</i>', 1250, 680, 700, step(c.p, 0.5, 0.6))] }) },
  Shadow_5: { set: 'map', cam: (c) => mix(mapCam(100, 30, 60, 28), mapCam(114.3, 34.8, 20, 35), c.q), s: (c) => ({ pins: { kaifeng: step(c.p, 0.3, 0.4) }, ...M(20) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); year(e, '1147', 'Song dynasty memoir', step(c.p, 0.45, 0.55)); lb(e, c, 'kf', 'KAIFENG', 'professional shadow players', 'kaifeng', 0.6); } },
  Shadow_6: { set: 'map', cam: (c) => mix(mapCam(70, 32, 70, 28), mapCam(37, 32, 26, 35), c.q), s: (c) => ({ pins: { kaifeng: 1, mosul: step(c.p, 0.2, 0.3), cairo: step(c.p, 0.05, 0.15) }, routes: { mosulCairo: step(c.p, 0.3, 0.55) }, ...M(26) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); year(e, '13th c.', 'Ibn Daniyal, Cairo', step(c.p, 0.1, 0.2)); lb(e, c, 'ca', 'CAIRO', 'three shadow plays', 'cairo', 0.4); lb(e, c, 'mo', 'MOSUL', '', 'mosul', 0.25);
      card(e, 'ib', '<b>IBN DANIYAL</b>the only complete Arabic plays<br>from the Middle Ages that survive', 0.05, 0.17, step(c.p, 0.7, 0.8)); } },
  Shadow_7: { set: 'map', cam: (c) => mix(mapCam(37, 32, 26, 35), mapCam(30, 35.5, 30, 32), c.q), s: (c) => ({ pins: { cairo: 1, mosul: 1 - step(c.p, 0, 0.1), istanbul: step(c.p, 0.6, 0.7) }, routes: { mosulCairo: 1 - step(c.p, 0, 0.1), cairoIst: step(c.p, 0.62, 0.85) }, ...M(30) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); badge(e, 'DEBATED', 'Turkish Ministry of Culture'); year(e, '1517', 'Selim I conquers Egypt', step(c.p, 0.6, 0.7));
      card(e, 'tw', '<b>TWO VIEWS</b>with migrations<br>or with artists brought back from Egypt', 0.05, 0.17, step(c.p, 0.3, 0.4)); } },
  Shadow_8: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [{ ...nt('ev', 'Evliya Çelebi<i>says Selim I watched a shadow play in Cairo</i>', 960, 420, 1000, step(c.p, 0, 0.08)), tag: 'CLAIM' },
    nt('ev2', 'mixes imagination with fact', 960, 680, 800, step(c.p, 0.5, 0.6))] }) },
  Shadow_9: { set: 'shadow', cam: (c) => shOrbit(lerp(0.2, 1, io(c.q))), s: () => ({ fig: 'karagoz' }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); sub(e, 'Karagöz'); REC(e, 'generic figure, our design'); lb(e, c, 'f', 'FIGURE', 'camel or ox hide', 'fig', 0.15); lb(e, c, 'r', 'ROD', '', 'rod', 0.4); lb(e, c, 's', 'SCREEN', 'cotton', 'screen', 0.55); lb(e, c, 'l', 'LAMP', '', 'lamp', 0.7); } },
  Shadow_10: { set: 'shadow', cam: (c) => mix(SH_FRONT, [0, 1.55, 4.6, 0, 1.5, 0], c.q), s: () => ({ fig: 'pair' }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); sub(e, 'Karagöz and Hacivat'); REC(e, 'generic figures, our design'); } },
  Shadow_11: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [{ ...nt('bu', 'Bursa<i>two workers on a mosque · the work delayed · put to death</i>', 960, 380, 1150, step(c.p, 0, 0.08)), tag: 'LEGEND' },
    nt('wh', 'Which sultan?<i>Orhan (Ministry of Culture) · Bayezid I (other accounts)</i>', 960, 680, 1100, step(c.p, 0.7, 0.8))] }) },
  Shadow_12: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.05, c.q)], items: [qt('un', 'Karagöz', 'UNESCO intangible cultural heritage list · 2009', 960, 500, 760, step(c.p, 0, 0.1))] }) },
  Shadow_13: { set: 'map', cam: (c) => mix(mapCam(70, 20, 80, 28), mapCam(110.4, -7.6, 18, 35), c.q), s: (c) => ({ pins: { java: step(c.p, 0.4, 0.5) }, ...M(18) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); lb(e, c, 'jv', 'JAVA', 'wayang', 'java', 0.5); } },
  Shadow_14: [
    [0, { set: 'shadow', cam: (c) => mix(shOrbit(1), shOrbit(0.85), c.q), s: () => ({ fig: 'wayang' }),
      ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); sub(e, 'Wayang kulit'); REC(e, 'figure: Cooper Hewitt, CC0'); lb(e, c, 'f', 'FLAT LEATHER FIGURE', '', 'fig', 0.05); lb(e, c, 's', 'BACK-LIT SCREEN', '', 'screen', 0.2); lb(e, c, 'r', 'THE DALANG', 'one master puppeteer', 'rod', 0.35); } }],
    [0.55, { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.05, c.q)], items: [ph('wy', 'wayang', 640, 540, 360, -2), ph('wr', 'wayangRP', 1260, 520, 640, 2, step(c.p, 0.6, 0.66)), nt('gm', 'with a gamelan orchestra', 1260, 880, 700, step(c.p, 0.75, 0.82))] }) }],
  ],
  Shadow_15: { set: 'map', cam: (c) => mix(mapCam(110.4, -7.6, 18, 35), mapCam(110.4, -7.6, 14, 40, 15), c.q), s: () => ({ pins: { java: 1 }, ...M(15) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); year(e, 'early 10th c.', 'royal charter mentions wayang'); card(e, 'un', '<b>UNESCO</b>flourished for about ten centuries', 0.05, 0.17, step(c.p, 0.5, 0.6)); } },
  Shadow_16: { set: 'map', cam: (c) => mix(mapCam(80, 22, 70, 30), mapCam(72, 20, 100, 25), c.q), s: (c) => ({ pins: pins(['kaifeng', 'cairo', 'istanbul', 'java'], c, 0.05), ...M(90) }),
    ui: (c, e) => { tag(e, 'III', 'LIGHT AND LEATHER'); card(e, 'q', '<b>TRAVELLED, OR INVENTED TWICE?</b>We don’t know.', 0.05, 0.17, step(c.p, 0.6, 0.7)); } },

  // ================================================================ rod puppet
  Rod_0: { set: 'golek', cam: (c) => mix([0, 1.0, 3.0, 0, 0.95, 0], GO_FRONT, c.q), s: () => ({ turn: 0.3 }), ui: (c, e) => { tag(e, 'IV', 'RODS FROM BELOW'); REC(e, 'after V&A description'); } },
  Rod_1: { set: 'paper', s: (c) => ({ view: [960, lerp(560, 500, c.q), lerp(1, 1.12, c.q)], items: [ph('gk', 'golek', 760, 540, 560, -2, step(c.p, 0, 0.08)), nt('gn', 'Wayang golek<i>carved soft wood · round · a swivelling neck</i>', 1380, 520, 700, step(c.p, 0.25, 0.35))] }) },
  Rod_2: { set: 'golek', cam: (c) => mix(GO_FRONT, GO_LOW, c.q * 1.2), s: (c) => ({ see: step(c.p, 0.2, 0.4), turn: 0.4 }),
    ui: (c, e) => { tag(e, 'IV', 'RODS FROM BELOW'); REC(e, 'after V&A description'); lb(e, c, 'cr', 'CENTRAL ROD', 'up to the head', 'central', 0.45); lb(e, c, 'hr', 'HAND ROD', '', 'handRod', 0.7); } },
  Rod_3: { set: 'golek', cam: (c) => mix([0.6, 1.1, 1.6, 0, 1.05, 0], [-0.4, 1.1, 1.5, 0, 1.05, 0], c.q), s: () => ({ turn: 1.2, see: 0 }), ui: (c, e) => { tag(e, 'IV', 'RODS FROM BELOW'); REC(e, 'after V&A description'); } },

  // ================================================================ Bunraku
  Bunraku_0: [
    [0, { set: 'marionette', cam: MA_TOP, s: () => ({ open: true }), ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); sub(e, 'Above the stage'); REC(e); } }],
    [0.42, { set: 'golek', cam: GO_LOW, s: () => ({ see: 1 }), ui: (c, e) => { sub(e, 'below it'); REC(e); } }],
    [0.7, { set: 'shadow', cam: shOrbit(1), s: () => ({ fig: 'wayang' }), ui: (c, e) => { sub(e, 'or behind a screen'); REC(e); } }],
  ],
  Bunraku_1: { set: 'bunraku', cam: (c) => mix([3.5, 2.2, 7, 0, 1.0, 0], BU_WIDE, c.q), s: () => ({}), ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e); } },
  Bunraku_2: { set: 'map', cam: (c) => mix(mapCam(125, 34, 50, 28), mapCam(135.5, 34.7, 14, 35), c.q), s: (c) => ({ pins: { osaka: step(c.p, 0.1, 0.2) }, ...M(14) }),
    ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); year(e, '1684', 'Takemoto-za, Osaka', step(c.p, 0.15, 0.25)); lb(e, c, 'os', 'OSAKA', 'Takemoto Gidayu · Chikamatsu', 'osaka', 0.3); } },
  Bunraku_3: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.06, c.q)], items: [qt('son', 'The Love Suicides at Sonezaki', 'Chikamatsu Monzaemon · first staged 1703', 960, 440, 1100, step(c.p, 0, 0.1)), nt('tw', 'ordinary townspeople<i>not heroes</i>', 960, 700, 700, step(c.p, 0.5, 0.6))] }) },
  Bunraku_4: { set: 'bunraku', cam: (c) => mix(BU_WIDE, [1.6, 1.5, 4.6, 0, 1.0, 0], c.q), s: () => ({}), ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e, 'after Japan Arts Council'); year(e, '1734', '“it is said”', step(c.p, 0.1, 0.2)); } },
  Bunraku_5: { set: 'bunraku', cam: (c) => mix([1.6, 1.5, 4.6, 0, 1.0, 0], [-1.8, 1.6, 4.2, 0, 1.0, 0], c.q), s: () => ({}),
    ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e, 'after Japan Arts Council'); lb(e, c, 'm', 'MAIN', 'torso, head, right hand', 'main', 0.05, 0.48); lb(e, c, 'l', 'LEFT', 'left hand', 'left', 0.5); lb(e, c, 'f', 'FEET', 'bent over', 'foot', 0.75); } },
  Bunraku_6: { set: 'bunraku', cam: (c) => mix([-1.8, 1.6, 4.2, 0, 1.0, 0], [-3.2, 2.0, 2.6, 0, 1.0, 0], c.q), s: () => ({}),
    ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e, 'after Japan Arts Council'); card(e, 'yr', '<b>IT IS SAID</b>10 years on the feet<br>10 years on the left hand<br>then the head', 0.05, 0.17, step(c.p, 0.35, 0.45)); } },
  Bunraku_7: { set: 'bunraku', cam: (c) => mix([7.4, 1.6, 3.0, 6, 1.25, 0], BU_HEAD, c.q), s: () => ({ blink: 1, head: true }),
    ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e, 'after Japan Arts Council'); card(e, 'sz', '<b>THE PUPPETS</b>mostly wood · 130–150 cm long<br>some over 10 kg', 0.05, 0.17, step(c.p, 0.0, 0.1));
      lb(e, c, 'lv', 'LEVERS', 'on the grip', 'hLever', 0.5); lb(e, c, 'ey', 'EYES, EYEBROWS', 'pulled by strings', 'hEye', 0.65); } },
  Bunraku_8: { set: 'bunraku', cam: (c) => mix([0, 1.3, 5.2, 0, 1.0, 0], BU_FRONT, c.q), s: () => ({}), ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); sub(e, 'In full view'); REC(e); } },
  Bunraku_9: { set: 'bunraku', cam: (c) => mix([1.2, 1.9, 2.6, 0, 1.4, -0.4], [-0.6, 1.9, 2.4, 0, 1.4, -0.4], c.q), s: () => ({}),
    ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e, 'after Japan Arts Council'); card(e, 'bk', '“the color black is understood<br>to symbolize invisibility”<b style="margin:.8vh 0 0">JAPAN ARTS COUNCIL</b>', 0.05, 0.17, step(c.p, 0.35, 0.45)); } },
  Bunraku_10: { set: 'bunraku', cam: (c) => mix(BU_FRONT, [0.9, 1.5, 2.4, 0.1, 1.35, 0.3], c.q), s: () => ({}), ui: (c, e) => { tag(e, 'V', 'THREE PEOPLE, ONE PUPPET'); REC(e); } },
  Bunraku_11: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [
    nt('u', 'Uemura Bunrakuken<i>a joruri school in Osaka</i>', 420, 420, 620, step(c.p, 0, 0.08)), nt('z', 'Bunrakuza<i>Meiji era</i>', 960, 600, 520, step(c.p, 0.35, 0.45)), qt('b', 'Bunraku', 'the name of the art', 1480, 440, 520, step(c.p, 0.75, 0.85), 0, 2)] }) },

  // ================================================================ glove
  Glove_0: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1.2, 1, io(c.q))], items: [qt('date', '9 May 1662', 'remember?', 960, 520, 620, 1, 0, -3)] }), ui: (c, e) => tag(e, 'VI', 'A HAND INSIDE') },
  Glove_1: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [ph('pep', 'pepys', 470, 540, 420, -2, step(c.p, 0, 0.06)),
    qt('pq', '“Thence to see a Italian puppet play that is within the rayles there, which is very pretty, <mark>the best that ever I saw</mark>, and great resort of gallants.”', 'Samuel Pepys, diary, 9 May 1662 · Covent Garden', 1240, 520, 900, step(c.p, 0.15, 0.25), step(c.p, 0.6, 0.9))] }) },
  Glove_2: { set: 'paper', s: (c) => ({ view: [lerp(960, 1100, c.q), 540, lerp(1, 1.1, c.q)], items: [ph('pep', 'pepys', 470, 540, 420, -2),
    qt('bo', 'Signor Bologna, <mark>alias Pollicinella</mark>', 'the showman, per the V&A', 1240, 520, 900, step(c.p, 0.3, 0.4), step(c.p, 0.6, 0.85))] }) },
  Glove_3: { set: 'marionette', cam: (c) => mix([1.0, 1.6, 3.0, 0, 0.9, 0], MA_TOP, c.q), s: () => ({ open: true }),
    ui: (c, e) => { tag(e, 'VI', 'A HAND INSIDE'); REC(e, 'generic marionette'); sub(e, 'Marionettes, not gloves'); card(e, 'wh', '<b>OCTOBER 1662 · WHITEHALL</b>a show for the King:<br>a gold chain and medal', 0.05, 0.17, step(c.p, 0.4, 0.5)); } },
  Glove_4: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [ph('pul', 'pulci', 560, 540, 420, 2, step(c.p, 0, 0.06)), nt('pn', 'Pulcinella → Punch', 1300, 400, 700, step(c.p, 0.25, 0.35)), qt('300', '1962', 'Covent Garden celebrates 300 years of Punch', 1300, 640, 640, step(c.p, 0.6, 0.7), 0, -2)] }) },
  Glove_5: { set: 'paper', s: (c) => ({ view: [lerp(900, 760, c.q), 540, lerp(1, 1.12, c.q)], items: [ph('cr', 'cruik', 720, 540, 640, -1, step(c.p, 0, 0.06)), qt('85', '1785', 'earliest record of a glove Punch', 1420, 480, 520, step(c.p, 0.55, 0.65), 0, 2)] }) },
  Glove_6: { set: 'glove', cam: (c) => mix([4.7, 1.45, 2.0, 4, 1.32, 0], GL_CLOSE, c.q), s: (c) => ({ glove: step(c.p, 0.15, 0.35) }),
    ui: (c, e) => { tag(e, 'VI', 'A HAND INSIDE'); REC(e, 'after WEPA (UNIMA)'); lb(e, c, 'i', 'INDEX FINGER', 'the head', 'index', 0.35); lb(e, c, 't', 'THUMB', 'one arm', 'thumb', 0.5); lb(e, c, 'm', 'MIDDLE FINGER', 'the other arm', 'middle', 0.6); } },
  Glove_7: { set: 'glove', cam: (c) => mix(GL_FRONT, GL_SIDE, c.q * 1.2), s: (c) => ({ see: step(c.p, 0.4, 0.65) }),
    ui: (c, e) => { tag(e, 'VI', 'A HAND INSIDE'); REC(e); lb(e, c, 'b', 'PORTABLE BOOTH', '', 'booth', 0.1); lb(e, c, 'p', 'PUPPETEER', 'hidden inside', 'man', 0.7); } },
  Glove_8: [
    [0, { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [qt('jj', 'Joan → <mark>Judy</mark>', 'by 1818', 960, 500, 640, step(c.p, 0, 0.08), step(c.p, 0.1, 0.3))] }), ui: (c, e) => tag(e, 'VI', 'A HAND INSIDE') }],
    [0.4, { set: 'glove', cam: (c) => mix([-3.6, 1.5, 0.9, -4, 1.22, 0], SWZ, c.q), s: () => ({}),
      ui: (c, e) => { tag(e, 'VI', 'A HAND INSIDE'); REC(e, 'after WEPA (UNIMA)'); lb(e, c, 'sw', 'SWAZZLE', 'two metal strips around a tape', 'swazzle', 0.6); } }],
  ],
  Glove_9: [
    [0, { set: 'map', cam: (c) => mix(mapCam(2, 48, 30, 30), mapCam(4.8, 45.8, 12, 35), c.q), s: (c) => ({ pins: { london: 1, lyon: step(c.p, 0.15, 0.25) }, ...M(12) }),
      ui: (c, e) => { tag(e, 'VI', 'A HAND INSIDE'); year(e, 'c. 1808', 'Lyon', step(c.p, 0.2, 0.3)); lb(e, c, 'ly', 'LYON', 'Laurent Mourguet', 'lyon', 0.3); } }],
    [0.42, { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.08, c.q)], items: [ph('gu', 'guignol', 700, 540, 400, -2), nt('gn', 'Guignol<i>dressed as a silk weaver</i>', 1300, 520, 620, step(c.p, 0.6, 0.7))] }) }],
  ],

  // ================================================================ modern
  Modern_0: { set: 'foam', cam: (c) => mix([4.2, 2.0, 3.2, 0, 1.2, 0.3], FO_SIDE, c.q), s: () => ({ frame: 0 }), ui: (c, e) => { tag(e, 'VII', 'MOUTHS AND OBJECTS'); REC(e, 'generic puppet, our design'); } },
  Modern_1: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [ph('vp', 'vent', 560, 540, 420, -2, step(c.p, 0, 0.06)), qt('vl', '<mark>venter</mark> belly + <mark>loquor</mark> to speak', 'Latin: ventriloquism', 1300, 460, 760, step(c.p, 0.25, 0.35), step(c.p, 0.35, 0.6)), nt('bl', 'an old belief:<i>the voice came from the stomach</i>', 1300, 720, 700, step(c.p, 0.7, 0.8))] }) },
  Modern_2: { set: 'vent', cam: (c) => mix([0.2, 1.0, 1.8, 0, 0.95, 0], VE, c.q), s: (c) => ({ see: step(c.p, 0.15, 0.3) }),
    ui: (c, e) => { tag(e, 'VII', 'MOUTHS AND OBJECTS'); REC(e, 'after WEPA (UNIMA)'); lb(e, c, 'st', 'STICK', 'from the neck', 'stick', 0.2, 0.45); lb(e, c, 'lv', 'LEVER', 'opens the jaw', 'lever', 0.45, 0.62); lb(e, c, 'jw', 'SLOT JAW', '', 'jaw', 0.5, 0.72); lb(e, c, 'hd', 'THE HAND', 'in the figure’s back', 'back', 0.75); } },
  Modern_3: { set: 'paper', s: (c) => ({ view: [960, 540, lerp(1, 1.05, c.q)], items: [qt('55', '1955', 'Sam and Friends · a Washington TV station', 960, 440, 760, step(c.p, 0, 0.08)), nt('jh', 'Jim Henson<i>a university student</i>', 960, 700, 700, step(c.p, 0.3, 0.4))] }) },
  Modern_4: { set: 'paper', s: (c) => ({ view: [960, 540, 1], items: [nt('ct', 'his mother’s old coat', 620, 480, 700, step(c.p, 0.3, 0.4)), nt('pp', '+ two halves of a ping-pong ball', 1300, 620, 800, step(c.p, 0.6, 0.7))] }) },
  Modern_5: { set: 'foam', cam: (c) => mix(FO_SIDE, [3.3, 1.7, 2.9, 0, 1.45, 0.6], c.q), s: (c) => ({ frame: step(c.p, 0.55, 0.65) }),
    ui: (c, e) => { tag(e, 'VII', 'MOUTHS AND OBJECTS'); REC(e, 'after WEPA (UNIMA)'); lb(e, c, 'mo', 'ONE HAND', 'head and mouth', 'mouth', 0.2); lb(e, c, 'ro', 'THIN RODS', 'to the arms', 'rods', 0.38); lb(e, c, 'fr', 'BOTTOM OF FRAME', '', 'frame', 0.6); lb(e, c, 'mn', 'TV MONITOR', '', 'monitor', 0.8); } },
  Modern_6: { set: 'foam', fov: 22, cam: (c) => mix([0, 2.0, 2.15, 0, 2.0, 0], FO_TV, c.q), s: () => ({ frame: 0, monitor: 0 }), ui: (c, e) => { tag(e, 'VII', 'MOUTHS AND OBJECTS'); sub(e, 'What the camera sees'); REC(e, 'generic puppet, our design'); } },
  Modern_7: { set: 'foam', cam: (c) => mix([7.0, 1.5, 1.6, 6, 1.0, 0], TEA, c.q), s: () => ({ monitor: 0 }),
    ui: (c, e) => { tag(e, 'VII', 'MOUTHS AND OBJECTS'); REC(e); card(e, 'ob', '<b>OBJECT THEATRE</b>spread from France in the 1980s', 0.05, 0.17, step(c.p, 0.15, 0.25)); } },

  // ================================================================ end
  End_0: { set: 'map', cam: (c) => mix(mapCam(70, 25, 90, 28), mapCam(65, 25, 110, 24), c.q), s: () => ({ pins: { athens: 1, syracuse: 1, lisht: 1, india: 1, kaifeng: 1, cairo: 1, istanbul: 1, java: 1, palermo: 1, osaka: 1, london: 1, lyon: 1 }, ...M(100) }), ui: () => {} },
  End_1: [
    [0, { set: 'shadow', cam: shOrbit(0.9), s: () => ({ fig: 'wayang' }), ui: (c, e) => REC(e) }],
    [0.2, { set: 'glove', cam: GL_CLOSE, s: () => ({ glove: 0.6 }), ui: (c, e) => REC(e) }],
    [0.4, { set: 'pupi', cam: PU_HIGH, s: () => ({}), ui: (c, e) => REC(e) }],
    [0.55, { set: 'marionette', cam: MA_TOP, s: () => ({ open: true }), ui: (c, e) => REC(e) }],
    [0.7, { set: 'bunraku', cam: BU_WIDE, s: () => ({}), ui: (c, e) => REC(e) }],
  ],
  End_2: { set: 'shadow', cam: (c) => mix(shOrbit(0.4), SH_FRONT, c.q), s: () => ({ fig: 'pair' }), ui: (c, e) => REC(e, 'generic figures, our design') },
  End_3: { set: 'shadow', cam: (c) => mix(SH_FRONT, [0, 1.6, 6.4, 0, 1.55, 0], c.q), s: () => ({ fig: 'pair' }), ui: () => {} },
};

/** Thumbnail candidates: ?cover=A */
export const COVER = {
  A: { set: 'shadow', cam: [0.6, 1.55, 4.3, 0, 1.5, 0], s: () => ({ fig: 'wayang' }), ui: (c, e) => e.text('ct', 'WHO<br><b>MOVES IT?</b>', { cls: 'cover', x: 0.05, y: 0.08 }) },
};
