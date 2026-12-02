// Shot per narration sentence (ids as in sahneler.py). Fields as in 003: set, cam [az°, el°, dist, hx, hy, hz] or (c) => array,
// sur (°/s drift), s(c) state, kat badges, kes (cut), ui(c, e). c.p = 0..1 inside the sentence, c.n(name) = 3D point.
// Keep the bottom 15% and the bottom-right badge stack free. Quotes: exact text only where ARASTIRMA.md has it; else "paraphrased".
import { V } from './yapi.js';
import { yolda, MASA_Y } from './araba.js';

const adim = (p, a, b) => { const x = Math.max(0, Math.min(1, (p - a) / (b - a))); return x * x * (3 - 2 * x); };
const nabiz = (p) => 0.55 + 0.45 * Math.sin(p * 18);
const kart = (e, id, t, x, y, ek = {}) => e.yazi(id, t, { x, y, hiza: 'sol', sinif: 'kart ' + (ek.tur || ''), ...ek });
const kartO = (e, id, t, x, y, ek = {}) => e.yazi(id, t, { x, y, sinif: 'kart ' + (ek.tur || ''), ...ek });
const kunye = (e, id, t, y = 0.085, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'kunye', ...ek });
const not_ = (e, id, t, y = 0.8, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'not dip', ...ek });
const etk = (e, c, id, ad, n, x, y, katman, a = 0, ek = {}) => e.etiket(id, ad, typeof n === 'string' ? c.n(n) : n, { x, y, katman, opak: adim(c.p, a, a + 0.1), ...ek });
const gor = (c, a) => adim(c.p, a, a + 0.1);

/* ---------- layout ---------- */
const KX = -2.6;                                       // sheet on the left of the bench
const ORTA = [28, 22, 7.2, 0, 2.75, 0];
const IKILI = [14, 34, 9.2, -1.2, 2.5, 0];            // sheet + cart
const KAGIT = [0, 72, 4.5, KX, MASA_Y, 0];             // sheet from above
const KAGIT_B = [0, 74, 2.6, KX + 0.62, MASA_Y, 0.1];  // view B close
const SOLUK = [0, 76, 1.7, KX + 0.62, MASA_Y, 0.05];   // faint circles close
const DRUM = [25, 20, 3.4, -0.15, 2.6, 0.42];
const UST = [20, 55, 3.6, -0.15, 2.9, 0];              // gears and cams from above
const ESK = [-10, 18, 1.9, 0.3, 3.1, 0.5];             // escapement close-up
const GENIS = [12, 30, 11.5, 0, 2.4, 0];

const sayfa = (vurgu = {}, ek = {}) => ({ x: KX, z: 0, vurgu, ...ek });
const tek = (ek = {}) => ({ kip: 'saat', x: 0.1, ...ek });
const ikili = (araba = {}, kv = {}) => ({ ...tek(araba), kagitlar: [sayfa(kv)] });
const ETIKETLER = [['CAR?', 0.52], ['ROBOT?', 0.67], ['PROP?', 0.82]];
const etiketler = (e, c, gorunen = [1, 1, 1], secili = -1, soluk = 1) => ETIKETLER.forEach(([t, x], i) => {
  if (gorunen[i] > 0) kartO(e, 'tag' + i, `<b>${t}</b>`, x, 0.1, { tur: secili === i ? 'secili' : 'tahmin', opak: gorunen[i] * (secili >= 0 && secili !== i ? 0.45 : soluk) });
});
const tahmin = (e, c, op = 1) => {
  kart(e, 'gA', '<b>A</b>&nbsp; the big curved springs', 0.045, 0.24, { opak: op });
  kart(e, 'gB', '<b>B</b>&nbsp; the faint sketch', 0.045, 0.37, { opak: op });
};
// version 1: springs bent back, then released, short lurch
const lurch = (p) => ({ kip: 'araba', bel: 1 + 0.5 * adim(p, 0.05, 0.4) - 1.2 * adim(p, 0.45, 0.6), yol: 0.9 * adim(p, 0.45, 0.85) });
// version 2: steady ticks
const tikla = (t, hiz = 2) => { const n = t * hiz, f = n % 1; return { yol: 0.16 * (Math.floor(n) + adim(f, 0, 0.35)), tik: n }; };

/* three carts for the peak (End) */
const UC_Z = [-1.45, 0, 1.45], UC_X = -2.4;
const YOL3 = [[UC_X, 1.45], [-1.0, 1.6], [0.3, 1.2], [1.5, 0.8], [2.6, 1.0], [3.5, 1.5]];
const uclu = ({ a = 0, b = 0, cu = 0, bt = 0, vurgu = -1 } = {}) => {
  const s1 = lurch(a), s2 = tikla(bt), y3 = yolda(YOL3, cu);
  const sol = (i) => (vurgu >= 0 && vurgu !== i ? 0.55 : 0);
  return { kip: 'coklu', iz: cu > 0 ? YOL3 : null, arabalar: [
    { ...s1, x: UC_X + s1.yol, z: UC_Z[0], hepsiSolgun: sol(0), olcek: 0.8 },
    { kip: 'saat', ...s2, x: UC_X + s2.yol, z: UC_Z[1], hepsiSolgun: sol(1), olcek: 0.8 },
    { kip: 'kam', x: y3.x, z: y3.z, don: y3.don, yol: cu * y3.uzun, dumen: 0.25 * Math.sin(cu * 6), hepsiSolgun: sol(2), olcek: 0.8 },
  ] };
};
const UC_ETK = (e, c, st, a = 0) => [['the car', 0], ['clockwork', 1], ['programmed', 2]].forEach(([t, i]) =>
  etk(e, c, 'u' + i, t, V(st.arabalar[i].x - 0.6, MASA_Y + 0.6, st.arabalar[i].z), 0.1, [0.26, 0.44, 0.62][i], 'kurgu', a));

/* Robot path with three "instructions" */
const YOL_R = [[-3.2, 0.4], [-1.6, 0.4], [-0.6, 0.1], [0.2, -0.9], [1.4, -1.1], [3, -1.1]];
const YOL_R2 = [[-3.2, 0.4], [-1.6, 0.4], [-0.6, 0.8], [0.2, 1.4], [1.4, 1.2], [3, 0.6]];
const karisYol = (a, b, k) => a.map(([x, z], i) => [x, z + (b[i][1] - z) * k]);

/* lion */
const ASLAN_X = 0.6;

export const CEKIM = {
  Varsayilan: { set: 'atolye', cam: ORTA, sur: -1.5, kat: ['kurgu'], s: (c) => tek({ yol: c.tk * 0.15 }) },

  // ================= Hook
  Hook_0: { set: 'atolye', cam: [32, 16, 6.4, 0.2, 2.7, 0], sur: -2, kat: ['kurgu'],
    s: (c) => tek({ yol: 0.9 * adim(c.p, 0.45, 1), x: -0.8 + 0.9 * adim(c.p, 0.45, 1) }) },
  Hook_1: { set: 'atolye', cam: IKILI, sur: 1, kat: ['kurgu', 'kopya'],
    s: (c) => ({ ...tek({ yol: 0.9 + c.tk * 0.08, x: 0.1 + c.tk * 0.08 }), kagitlar: [sayfa({}, { x: KX - 3.5 * (1 - adim(c.p, 0.05, 0.4)) })] }),
    ui: (c, e) => { kart(e, 'leo', 'Leonardo da Vinci<small>drawing dated by scholars to about 1478</small>', 0.045, 0.1, { opak: gor(c, 0.35) });
      etk(e, c, 'redr', 'after Leonardo, redrawn', V(KX, MASA_Y, -0.6), 0.2, 0.42, 'kopya', 0.45); } },
  Hook_2: { set: 'atolye', cam: IKILI, sur: 1, kat: ['kurgu', 'kopya'], s: (c) => ikili({ yol: 1.3, x: 0.5 }),
    ui: (c, e) => ['1928', '1975', '2004', '2010'].forEach((y, i) => kartO(e, 'yil' + i, `<b>${y}</b>`, 0.3 + i * 0.14, 0.1, { opak: gor(c, 0.05 + i * 0.2) })) },
  Hook_3: { set: 'atolye', cam: [22, 26, 6, 0.4, 2.8, 0], sur: -1, kat: ['kurgu'], s: (c) => ikili({ yol: 1.3, x: 0.5 }),
    ui: (c, e) => etiketler(e, c, [gor(c, 0.12), gor(c, 0.42), gor(c, 0.78)]) },
  Hook_4: { set: 'atolye', cam: KAGIT, sur: 0, kat: ['kopya'], s: (c) => ikili({ yol: 1.3, x: 0.5 }),
    ui: (c, e) => etiketler(e, c, [1, 1, 1], -1, 1 - 0.5 * c.p) },
  Hook_5: { set: 'atolye', cam: [20, 30, 6.8, 0.5, 2.8, 0], sur: 1.2, kat: ['kurgu', 'tahmin'],
    s: (c) => ikili({ yol: 1.3, x: 0.5, vurgu: { yay: adim(c.p, 0.1, 0.4) * (1 - adim(c.p, 0.55, 0.7)), drum: adim(c.p, 0.6, 0.8) }, solgun: { govde: 0.3 } }),
    ui: (c, e) => { etk(e, c, 'yay', 'bent springs', V(0.2, MASA_Y + 1.15, 0.45), 0.66, 0.22, 'kurgu', 0.15); etk(e, c, 'drum', '?', V(0.35, MASA_Y + 0.42, 0.42), 0.7, 0.62, 'tahmin', 0.62); } },
  Hook_6: { set: 'atolye', cam: [-18, 24, 6.4, 0.2, 2.75, 0], sur: 1, kat: ['kurgu'], s: (c) => ikili({ yol: 1.3, x: 0.5 }),
    ui: (c, e) => { tahmin(e, c); const n = 3 - Math.floor(adim(c.p, 0.45, 1) * 3 - 1e-6); if (c.p > 0.45) e.yazi('say', String(Math.max(1, n)), { x: 0.1, y: 0.5, sinif: 'buyuk' }); } },
  Hook_7: { set: 'atolye', cam: ORTA, sur: -1.5, kat: ['kopya', 'kurgu', 'tahmin'], s: (c) => ikili({ yol: 1.3 + c.tk * 0.05, x: 0.5 }),
    ui: (c, e) => [['EVIDENCE', ''], ['RECONSTRUCTION', 'kurgu'], ['GUESS', 'tahmin']].forEach(([t, k], i) => kartO(e, 'ly' + i, `<b>${t}</b>`, 0.3 + i * 0.22, 0.1, { tur: k, opak: gor(c, 0.15 + i * 0.22) })) },

  // ================= Sheet
  Sheet_0: { set: 'atolye', kes: true, cam: KAGIT, sur: 0.6, kat: ['kopya'], s: (c) => ({ kagitlar: [sayfa()] }),
    ui: (c, e) => { kunye(e, 'ca', 'Codex Atlanticus · f. 812r'); not_(e, 'amb', 'Biblioteca Ambrosiana, Milan', 0.15, { opak: gor(c, 0.4) }); } },
  Sheet_1: { set: 'atolye', cam: KAGIT, sur: 0.6, kat: ['kopya'], s: (c) => ({ kagitlar: [sayfa()] }),
    ui: (c, e) => { kunye(e, 'ca', 'Codex Atlanticus · f. 812r'); not_(e, 'redr2', 'redrawn, not the original', 0.15); } },
  Sheet_2: { set: 'atolye', cam: KAGIT, sur: 0.6, kat: ['kopya'], s: (c) => ({ kagitlar: [sayfa({ A: adim(c.p, 0.15, 0.3) * (1 - adim(c.p, 0.45, 0.55)), B: adim(c.p, 0.55, 0.7) })] }),
    ui: (c, e) => { etk(e, c, 'vA', 'at an angle', V(KX - 0.75, MASA_Y, -0.2), 0.12, 0.22, 'kopya', 0.15); etk(e, c, 'vB', 'from above', V(KX + 0.65, MASA_Y, -0.45), 0.7, 0.13, 'kopya', 0.55); } },
  Sheet_3: { set: 'atolye', cam: KAGIT_B, sur: 0.5, kat: ['kopya'],
    s: (c) => ({ kagitlar: [sayfa({ teker: adim(c.p, 0.3, 0.4), cark: adim(c.p, 0.45, 0.55), yay: adim(c.p, 0.68, 0.78) })] }),
    ui: (c, e) => { etk(e, c, 'p1', 'wheels', V(KX + 0.55, MASA_Y, -0.48), 0.1, 0.2, 'kopya', 0.3); etk(e, c, 'p2', 'toothed wheels', V(KX + 0.52, MASA_Y, 0.15), 0.1, 0.42, 'kopya', 0.45);
      etk(e, c, 'p3', 'bent springs', V(KX + 0.55, MASA_Y, 0.2), 0.72, 0.2, 'kopya', 0.68); } },
  Sheet_4: { set: 'atolye', cam: SOLUK, sur: 0.4, kat: ['kopya'], s: (c) => ({ kagitlar: [sayfa({ soluk: adim(c.p, 0.35, 0.5) * nabiz(c.p) })] }),
    ui: (c, e) => etk(e, c, 'fc', 'faint circles', V(KX + 0.6, MASA_Y, 0.12), 0.7, 0.2, 'kopya', 0.4) },
  Sheet_5: { set: 'atolye', cam: SOLUK, sur: 0.4, kat: ['kopya'], s: (c) => ({ kagitlar: [sayfa({ soluk: nabiz(c.p) })] }),
    ui: (c, e) => etk(e, c, 'fc', 'faint circles', V(KX + 0.6, MASA_Y, 0.12), 0.7, 0.2, 'kopya') },

  // ================= Reading 1: the car
  Car_0: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu'], s: (c) => ({ kip: 'araba', x: -0.6, bel: 1 }),
    ui: (c, e) => { kart(e, 'sem', '<b>1928</b> · Semenza<small>after a hint from 1905</small>', 0.045, 0.1); etiketler(e, c, [gor(c, 0.5), 0, 0], 0); } },
  Car_1: { set: 'atolye', cam: ORTA, sur: -1.2, kat: ['kurgu', 'kaynak'], s: (c) => ({ kip: 'araba', x: -0.6, bel: 1 }),
    ui: (c, e) => kart(e, 'fiat', '“La ‘FIAT di Leonardo’”<small>Calvi, 1936 · caption · “Leonardo’s FIAT” in translation</small>', 0.045, 0.1, { opak: gor(c, 0.3) }) },
  Car_2: { set: 'atolye', cam: [40, 20, 6.2, -0.2, 2.8, 0], sur: -1, kat: ['kurgu'], s: (c) => { const l = lurch(c.p); return { ...l, x: -0.6 + l.yol }; },
    ui: (c, e) => etk(e, c, 'mot', 'springs as the motor', V(-0.6 + lurch(c.p).yol - 0.3, MASA_Y + 1.15, 0.45), 0.62, 0.18, 'kurgu', 0.2) },
  Car_3: { set: 'atolye', cam: [40, 20, 6.2, 0.3, 2.8, 0], sur: -0.8, kat: ['kurgu', 'kaynak'], s: (c) => ({ ...lurch(1), x: 0.3 }),
    ui: (c, e) => kart(e, 'sem2', 'Semenza: it could have moved forward<br>only a few metres<small>paraphrased from the Italian</small>', 0.045, 0.14, { opak: gor(c, 0.3) }) },
  Car_4: { set: 'atolye', cam: [40, 20, 6.2, 0.3, 2.8, 0], sur: -0.8, kat: ['kurgu', 'tahmin'], s: (c) => ({ ...lurch(1), x: 0.3 }),
    ui: (c, e) => { kart(e, 'od', '<b>ODOMETER?</b>', 0.045, 0.12, { tur: 'tahmin', opak: gor(c, 0.4) }); kart(e, 'sw', '<b>SPRING WINDER?</b>', 0.045, 0.25, { tur: 'tahmin', opak: gor(c, 0.62) }); } },
  Car_5: { set: 'atolye', kes: true, cam: [-25, 20, 6.6, 0, 2.8, 0], sur: 1, kat: ['kurgu'], s: (c) => { const l = lurch(Math.min(1, c.p * 1.2)); return { ...l, x: -0.6 + l.yol }; },
    ui: (c, e) => kart(e, 'can', '<b>1939</b> · Milan · Canestrini<small>working model for an exhibition</small>', 0.045, 0.1) },
  Car_6: { set: 'atolye', cam: [-25, 20, 6.6, 0.3, 2.8, 0], sur: 1, kat: ['kurgu', 'kaynak'], s: (c) => ({ ...lurch(1), x: 0.3 }),
    ui: (c, e) => kart(e, 'can2', 'Canestrini: as drawn,<br>it cannot have worked<small>paraphrased from the Italian</small>', 0.045, 0.14, { opak: gor(c, 0.2) }) },
  Car_7: { set: 'atolye', cam: [-25, 20, 6.6, 0.3, 2.8, 0], sur: 1, kat: ['kurgu'], s: (c) => ({ ...lurch(1), x: 0.3, hepsiSolgun: 0.7 * adim(c.p, 0.4, 0.9) }),
    ui: (c, e) => kart(e, 'can', '<b>1939</b> model · destroyed in 1940', 0.045, 0.1, { opak: 1 - 0.7 * adim(c.p, 0.5, 1) }) },
  Car_8: { set: 'atolye', kes: true, cam: [10, 24, 8.4, 0, 2.6, 0], sur: -0.8, kat: ['cizim'],
    s: (c) => ({ kip: 'coklu', arabalar: [-2.2, 0, 2.2].map((x, i) => ({ kip: 'araba', x, olcek: 0.55 * gor(c, 0.3 + i * 0.18) + 1e-3, hepsiSolgun: 0.75, bel: 1 })) }),
    ui: (c, e) => ['Milan', 'Vinci', 'Amboise'].forEach((t, i) => etk(e, c, 'm' + i, t, V(-2.2 + 2.2 * i, MASA_Y + 0.8, 0), 0.2 + 0.3 * i, 0.22, 'cizim', 0.3 + i * 0.18, { alt: 'silhouette, not their model' })) },
  Car_9: { set: 'atolye', cam: [10, 24, 8.4, 0, 2.6, 0], sur: -0.8, kat: ['cizim'],
    s: (c) => ({ kip: 'coklu', arabalar: [-2.2, 0, 2.2].map((x) => ({ kip: 'araba', x, olcek: 0.55, hepsiSolgun: 0.75, bel: 1 })) }),
    ui: (c, e) => kart(e, 'tl', '<b>1928</b> ———————— <b>1975</b><small>the car reading</small>', 0.045, 0.1, { opak: gor(c, 0.1) }) },
  Car_10: { set: 'atolye', kes: true, cam: [40, 20, 6.2, 0.3, 2.8, 0], sur: -0.6, kat: ['kurgu'], s: (c) => ({ ...lurch(1), x: 0.3 }),
    ui: (c, e) => etk(e, c, 'q', '?', 'araba', 0.66, 0.2, 'tahmin', 0.3) },

  // ================= The turn
  Turn_0: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu'], s: (c) => tek({ drum: 0 }),
    ui: (c, e) => kart(e, 'ped', '<b>1975</b> · Carlo Pedretti', 0.045, 0.1) },
  Turn_1: { set: 'atolye', cam: [24, 26, 5.6, -0.1, 2.9, 0.2], sur: -1, kat: ['kurgu'], s: (c) => tek({ drum: 0, vurgu: { yay: nabiz(c.p) * 0.8 } }),
    ui: (c, e) => etk(e, c, 'yy', c.p < 0.45 ? 'engine?' : 'they control the motion', 'yay', 0.6, 0.16, c.p < 0.45 ? 'tahmin' : 'kurgu') },
  Turn_2: { set: 'atolye', cam: DRUM, sur: -1.5, kat: ['kurgu'], s: (c) => tek({ drum: adim(c.p, 0.3, 0.7), vurgu: { drum: adim(c.p, 0.5, 0.8) }, solgun: { govde: 0.35, yay: 0.5 } }),
    ui: (c, e) => etk(e, c, 'dr', 'coiled spring in a drum', 'drum', 0.2, 0.2, 'kurgu', 0.6) },
  Turn_3: { set: 'atolye', cam: [8, 40, 8.4, -1.3, 2.5, 0], sur: 0.5, kat: ['kopya', 'kurgu'], s: (c) => ikili({ drum: 1, vurgu: { drum: 0.8 }, solgun: { govde: 0.35, yay: 0.5 } }, { soluk: nabiz(c.p) }),
    ui: (c, e) => { etk(e, c, 'f1', 'faint circle', V(KX + 0.6, MASA_Y, 0.12), 0.12, 0.2, 'kopya'); etk(e, c, 'd1', 'drum', V(-0.05, MASA_Y + 0.42, 0.42), 0.7, 0.2, 'kurgu'); } },
  Turn_4: { set: 'atolye', cam: DRUM, sur: 1, kat: ['kurgu', 'cizim'], s: (c) => tek({ yol: 0.9 * Math.sin(c.p * Math.PI * 1.5), x: 0.1, vurgu: { drum: 0.6 }, solgun: { govde: 0.35, yay: 0.5 } }),
    ui: (c, e) => kart(e, 'toy', 'like a wind-up toy<small>an analogy</small>', 0.045, 0.1, { tur: '', opak: gor(c, 0.1) }) },
  Turn_5: { set: 'atolye', cam: [24, 26, 5.6, -0.1, 2.9, 0.2], sur: -1, kat: ['kurgu', 'kaynak'], s: (c) => tek({ vurgu: { yay: 0.7 } }),
    ui: (c, e) => kart(e, 'raff', '“un raffinato sistema di regolazione del movimento”<small>Florence museum project · “a refined system for regulating the movement”</small>', 0.045, 0.1, { opak: gor(c, 0.35) }) },
  Turn_6: { set: 'atolye', cam: ESK, sur: 0.6, kat: ['kurgu'], s: (c) => tek({ yol: 0, tik: 3 * c.p, vurgu: { esk: 0.7, yay: 0.4 }, solgun: { govde: 0.4, cark: 0.4 } }),
    ui: (c, e) => { etk(e, c, 'pw', 'wheel with pegs', 'esk', 0.16, 0.2, 'kurgu', 0.1); etk(e, c, 'sp', 'spring', V(0.15, MASA_Y + 1.02, 0.6), 0.7, 0.16, 'kurgu', 0.35); } },
  Turn_7: { set: 'atolye', cam: ESK, sur: -0.6, kat: ['kurgu', 'cizim'], s: (c) => tek({ yol: 0, tik: 3 + 2 * c.p, vurgu: { esk: 0.5 } }),
    ui: (c, e) => kart(e, 'esc', '<b>escapement</b><small>the same idea keeps clocks from running down at once</small>', 0.045, 0.1, { opak: gor(c, 0.2) }) },
  Turn_8: { set: 'atolye', cam: [30, 18, 7, 0.6, 2.75, 0], sur: -1, kat: ['kurgu'], s: (c) => { const t = tikla(c.tk); return tek({ ...t, x: -0.6 + t.yol }); } },
  Turn_9: { set: 'atolye', cam: [30, 18, 7, 1.4, 2.75, 0], sur: -1, kat: ['kurgu', 'kaynak'], s: (c) => { const t = tikla(c.tk + 3.6); return tek({ ...t, x: -0.6 + t.yol }); },
    ui: (c, e) => kart(e, 'ped2', 'Pedretti: a festival cart, driven by springs,<br>for short distances<small>paraphrased from the Italian</small>', 0.045, 0.14, { opak: gor(c, 0.25) }) },

  // ================= Reading 2: the robot
  Robot_0: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', kamV: 0 }),
    ui: (c, e) => kart(e, 'ros', '<b>2000</b> · Mark Rosheim<small>robotics engineer · lecture</small>', 0.045, 0.1) },
  Robot_1: { set: 'atolye', cam: UST, sur: 1, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', kamV: adim(c.p, 0.3, 0.7), vurgu: { kam: 0.6 }, solgun: { govde: 0.3, yay: 0.5 } }),
    ui: (c, e) => etk(e, c, 'pc', 'petal cams', V(-0.15, MASA_Y + 0.85, 0.42), 0.68, 0.2, 'kurgu', 0.6) },
  Robot_2: { set: 'atolye', cam: [70, 30, 2.6, 0.2, 2.95, 0.42], sur: 0.5, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', yol: c.p * 2.4, tik: 0, vurgu: { kam: 0.7 }, solgun: { govde: 0.35, yay: 0.6, esk: 0.6 } }),
    ui: (c, e) => { etk(e, c, 'cm', 'cam', V(-0.15, MASA_Y + 0.85, 0.42), 0.08, 0.2, 'kurgu', 0.1); etk(e, c, 'lv', 'lever', V(0.2, MASA_Y + 0.84, 0.42), 0.7, 0.2, 'kurgu', 0.45); } },
  Robot_3: { set: 'atolye', cam: UST, sur: -1, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', yol: c.tk * 0.3, vurgu: { kam: 0.5 } }),
    ui: (c, e) => { etk(e, c, 'st', 'steering', V(-0.15, MASA_Y + 0.85, 0.42), 0.7, 0.2, 'kurgu', 0.15); etk(e, c, 'sd', 'speed', V(-0.15, MASA_Y + 0.85, -0.42), 0.1, 0.2, 'kurgu', 0.55); } },
  Robot_4: { set: 'atolye', kes: true, cam: [0, 58, 9.5, 0, 2.2, 0], sur: 0, kat: ['kurgu', 'cizim'],
    s: (c) => { const k = adim(c.p, 0.35, 0.75), y = karisYol(YOL_R, YOL_R2, k); return { kip: 'kam', ...yolda(y, 0), x: -3.2, z: 0.4, iz: y }; },
    ui: (c, e) => kart(e, 'chg', 'change the cams → change the path', 0.045, 0.1, { opak: gor(c, 0.2) }) },
  Robot_5: { set: 'atolye', cam: [0, 58, 9.5, 0, 2.2, 0], sur: 0, kat: ['kurgu', 'cizim'],
    s: (c) => { const p = yolda(YOL_R2, adim(c.p, 0, 1) * 0.92); return { kip: 'kam', x: p.x, z: p.z, don: p.don, yol: p.uzun * c.p, iz: YOL_R2 }; },
    ui: (c, e) => [['1', 'straight', -2.4, 0.4], ['2', 'turn', -0.2, 1.1], ['3', 'straight', 2.2, 0.9]].forEach(([n, t, x, z], i) => etk(e, c, 'ins' + i, `<b>${n}</b> ${t}`, V(x, MASA_Y, z), 0.2 + 0.28 * i, 0.2, 'kurgu', 0.1 + 0.25 * i)) },
  Robot_6: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', yol: c.tk * 0.15 }),
    ui: (c, e) => etiketler(e, c, [0.5, 1, 0.5], gor(c, 0.4) > 0.5 ? 1 : -1) },
  Robot_7: { set: 'atolye', cam: [35, 20, 7.6, 1.0, 2.9, 0], sur: -1, kat: ['tahmin'],
    s: (c) => ({ ...tek({ kip: 'kam', milV: adim(c.p, 0.15, 0.45) }), kapi: { x: 2.4, z: 0, acik: adim(c.p, 0.55, 0.85) } }),
    ui: (c, e) => etk(e, c, 'dg', 'stage effect?', V(2.4, MASA_Y + 1.5, 0), 0.7, 0.15, 'tahmin', 0.55) },
  Robot_8: { set: 'atolye', kes: true, cam: [0, 76, 1.5, KX + 1.18, MASA_Y, 0.5], sur: 0.3, kat: ['kopya', 'kurgu'], s: (c) => ({ kagitlar: [sayfa({ kam: adim(c.p, 0.15, 0.3) })] }),
    ui: (c, e) => etk(e, c, 'ps', 'small petal sketch', V(KX + 1.17, MASA_Y, 0.55), 0.12, 0.2, 'kopya', 0.2) },
  Robot_9: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu', 'kaynak'], s: (c) => tek({ kip: 'kam', yol: c.tk * 0.15 }),
    ui: (c, e) => kart(e, 'jn', '<b>1975</b> Pedretti &nbsp;→&nbsp; <b>2000</b> Rosheim<small>Florence museum: Rosheim builds on Pedretti</small>', 0.045, 0.1, { opak: gor(c, 0.2) }) },

  // ================= 2004 to today
  Today_0: { set: 'atolye', kes: true, cam: GENIS, sur: -0.6, kat: ['kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [] }),
    ui: (c, e) => kart(e, 'fl', '<b>2004</b> · Florence<small>Institute and Museum of the History of Science</small>', 0.045, 0.1) },
  Today_1: { set: 'atolye', cam: GENIS, sur: -0.6, kat: ['kurgu'],
    s: (c) => ({ kip: 'coklu', arabalar: [
      { kip: 'kam', x: -2.4, olcek: 1.5 * gor(c, 0.35) + 1e-3 }, { kip: 'kam', x: 0.4, olcek: 0.55 * gor(c, 0.55) + 1e-3 },
      { kip: 'kam', x: 2.7, patlat: adim(c.p, 0.8, 1), olcek: gor(c, 0.75) + 1e-3 }] }),
    ui: (c, e) => [['large', -2.4, 1.9], ['small', 0.4, 0.9], ['taken apart', 2.7, 2.2]].forEach(([t, x, y], i) => etk(e, c, 'mm' + i, t, V(x, MASA_Y + y, 0), 0.15 + 0.33 * i, 0.22, 'kurgu', 0.4 + 0.2 * i)) },
  Today_2: { set: 'atolye', kes: true, cam: [25, 32, 7.5, 0, 2.5, 0], sur: -1, kat: ['cizim'],
    s: (c) => { const p = yolda(YOL_R2, c.p * 0.9); return { kip: 'kam', tel: 1, izgara: 1, x: p.x, z: p.z, don: p.don, yol: p.uzun * c.p * 0.9, iz: YOL_R2 }; },
    ui: (c, e) => kart(e, 'dm', 'digital model<small>first road tests on the computer</small>', 0.045, 0.1) },
  Today_3: { set: 'atolye', kes: true, cam: [-20, 22, 9, -1.6, 2.9, 0], sur: 0.8, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', x: -1.6, olcek: 1.5 }),
    ui: (c, e) => ['Florence · April 2004', 'Rome', 'Berlin', 'and other cities'].forEach((t, i) => kunye(e, 'c' + i, t, 0.085 + i * 0.065, { opak: gor(c, 0.1 + i * 0.2) })) },
  Today_4: { set: 'atolye', cam: [-20, 22, 9, -1.6, 2.9, 0], sur: 0.8, kat: ['kurgu', 'kaynak'], s: (c) => tek({ kip: 'kam', x: -1.6, olcek: 1.5 }),
    ui: (c, e) => kart(e, 'nan', 'Romano Nanni, Museo Leonardiano, 2004:<br>probably meant to follow a pre-set course<br>at a royal court<small>paraphrased</small>', 0.045, 0.17, { opak: gor(c, 0.2) }) },
  Today_5: { set: 'atolye', kes: true, cam: [0, 58, 9.5, 0, 2.2, 0], sur: 1.2, kat: ['kurgu', 'tahmin'], s: (c) => ({ kip: 'kam', x: -3.2, z: 0.4, olcek: 0.55, iz: YOL_R2 }),
    ui: (c, e) => [[-0.6, 0.8], [1.4, 1.2]].forEach(([x, z], i) => etk(e, c, 'qq' + i, '?', V(x, MASA_Y, z), 0.35 + 0.3 * i, 0.2, 'tahmin', 0.2 + 0.2 * i)) },
  Today_6: { set: 'atolye', cam: [0, 58, 9.5, 0, 2.2, 0], sur: 1.2, kat: ['kurgu', 'kaynak'], s: (c) => ({ kip: 'kam', x: -3.2, z: 0.4, olcek: 0.55, iz: YOL_R2 }),
    ui: (c, e) => { kart(e, 'ip', '“In progress! - marzo 2004 -”<small>project road-test page</small>', 0.045, 0.1, { opak: gor(c, 0.05) }); kart(e, 'pr', 'press reports: it moved and turned<br>no published test report found', 0.045, 0.3, { tur: 'tahmin', opak: gor(c, 0.5) }); } },
  Today_7: { set: 'atolye', cam: [0, 58, 9.5, 0, 2.2, 0], sur: 1.2, kat: ['kurgu'], s: (c) => ({ kip: 'kam', x: -3.2, z: 0.4, olcek: 0.55, iz: YOL_R2 }) },
  Today_8: { set: 'atolye', kes: true, cam: [40, 20, 6.2, 0, 2.8, 0], sur: -1, kat: ['kurgu', 'kaynak'], s: (c) => { const l = lurch(adim(c.p, 0.3, 0.9)); return { ...l, x: -0.5 + l.yol }; },
    ui: (c, e) => { kart(e, 'mot', 'Museo Galileo · MOTUS<small>leaf spring as the motor, a steering lever</small>', 0.045, 0.1); etk(e, c, 'lv2', 'steering lever', V(0.6, MASA_Y + 1.2, 0), 0.7, 0.18, 'kurgu', 0.4); } },
  Today_9: { set: 'atolye', kes: true, cam: DRUM, sur: -1, kat: ['kurgu'], s: (c) => { const y = -0.8 * adim(c.p, 0.15, 0.8); return tek({ yol: y, x: 0.1 + y, vurgu: { drum: 0.6 * adim(c.p, 0.15, 0.3) }, solgun: { yay: 0.4 } }); },
    ui: (c, e) => { kart(e, 'vin', 'Museo Leonardiano, Vinci · 2010 model<small>two coiled springs in drums</small>', 0.045, 0.1); etk(e, c, 'pb', '← pulled back: springs wind up', V(-0.05 - 0.8 * adim(c.p, 0.15, 0.8), MASA_Y + 0.42, 0.42), 0.55, 0.3, 'kurgu', 0.3); } },
  Today_10: { set: 'atolye', cam: DRUM, sur: -1, kat: ['kurgu', 'kaynak'], s: (c) => tek({ yol: -0.8, x: -0.7 }),
    ui: (c, e) => kart(e, 'ni', '“a new interpretation”<small>Museo Leonardiano, in their words</small>', 0.045, 0.1) },
  Today_11: { set: 'atolye', kes: true, cam: [18, 20, 10.5, 0, 2.9, 0], sur: -0.6, kat: ['kurgu'],
    s: (c) => ({ kip: 'coklu', arabalar: [{ kip: 'kam', x: -2.4, olcek: 0.6 }, { kip: 'kam', x: 1.4, olcek: 1.8 * gor(c, 0.45) + 1e-3 }] }),
    ui: (c, e) => { etk(e, c, 's1', 'about 0.5 m', V(-2.4, MASA_Y + 0.65, 0), 0.18, 0.3, 'kurgu', 0.1, { alt: 'Rosheim: drawing is full size' }); etk(e, c, 's2', 'about 1.5 m', V(1.4, MASA_Y + 2.1, 0), 0.66, 0.12, 'kurgu', 0.55, { alt: 'large 2004 model' }); } },

  // ================= The lion
  Lion_0: { set: 'atolye', kes: true, cam: ORTA, sur: -1, kat: ['kurgu', 'tahmin'], s: (c) => tek({ kor: 0.6 * adim(c.p, 0.3, 0.9), hepsiSolgun: 0.3 * c.p }),
    ui: (c, e) => etiketler(e, c, [0.4, 0.4, 1], 2) },
  Lion_1: { set: 'atolye', kes: true, cam: [30, 18, 8, ASLAN_X - 0.9, 3.0, 0], sur: -1, kat: ['kanit'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X, v: 0 }] }),
    ui: (c, e) => kart(e, 'vas', 'Giorgio Vasari<small>Lives of the Artists</small>', 0.045, 0.1) },
  Lion_2: { set: 'atolye', cam: [30, 18, 8, ASLAN_X - 0.9, 3.0, 0], sur: -1, kat: ['kanit', 'kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2, v: gor(c, 0.5) }] }),
    ui: (c, e) => { kart(e, 'mil', 'Milan<small>a visit by the King of France · Vasari</small>', 0.045, 0.1); kart(e, 'ext', '“something very extraordinary”<small>Vasari, English translation</small>', 0.045, 0.3, { opak: gor(c, 0.55) }); } },
  Lion_3: { set: 'atolye', cam: [40, 16, 7.4, ASLAN_X - 0.5, 3.0, 0], sur: -1.5, kat: ['kanit', 'kurgu'],
    s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2, adim: 3 * adim(c.p, 0.1, 0.5), gogus: adim(c.p, 0.6, 0.85) }] }),
    ui: (c, e) => kart(e, 'lil', 'it opened its breast,<br>“entirely filled full of lilies”<small>Vasari, English translation</small>', 0.045, 0.14, { opak: gor(c, 0.5) }) },
  Lion_4: { set: 'atolye', cam: [55, 12, 4.6, ASLAN_X + 0.4, 3.1, 0], sur: -1.5, kat: ['kurgu', 'cizim'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2, adim: 3, gogus: 1 }] }),
    ui: (c, e) => kart(e, 'fdl', '<b>⚜</b> &nbsp;lilies: emblem of the French kings', 0.045, 0.1, { opak: gor(c, 0.1) }) },
  Lion_5: { set: 'atolye', kes: true, cam: [30, 18, 8, ASLAN_X - 0.9, 3.0, 0], sur: 1, kat: ['kanit', 'kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2, adim: 3 * adim(c.p, 0.3, 0.9) }] }),
    ui: (c, e) => kart(e, 'lom', '<b>Lomazzo, 1584</b><small>the lion walked from its place in a hall, before Francis I</small>', 0.045, 0.1) },
  Lion_6: { set: 'atolye', cam: [30, 18, 8, ASLAN_X - 0.9, 3.0, 0], sur: 1, kat: ['kanit', 'kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2 + 1.26 }] }),
    ui: (c, e) => [['Milan', 'Vasari'], ['Lyon, 1515', 'other accounts'], ['Argentan, 1517', 'a letter']].forEach(([t, s], i) => kart(e, 'pl' + i, `<b>${t}</b><small>${s}</small>`, 0.045 + 0.24 * i, 0.1, { opak: gor(c, 0.3 + 0.2 * i) })) },
  Lion_7: { set: 'atolye', cam: [40, 16, 7.4, ASLAN_X - 0.5, 3.0, 0], sur: -1, kat: ['kanit', 'kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: ASLAN_X - 1.2, adim: 3 * adim(c.p, 0.05, 0.6) }] }),
    ui: (c, e) => { kart(e, 'lr', 'later retellings: roars, long walks', 0.045, 0.1, { tur: 'tahmin', opak: gor(c, 0.1) }); kart(e, 'vf', 'Vasari: only a few steps', 0.045, 0.23, { opak: gor(c, 0.55) }); } },
  Lion_8: { set: 'atolye', kes: true, cam: [10, 34, 8.4, -1.2, 2.6, 0], sur: 0.6, kat: ['kurgu'], s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: 0.6, don: Math.PI * 0.15 }], kagitlar: [null, { x: KX, z: 0, v: gor(c, 0.4) }] }),
    ui: (c, e) => etk(e, c, 'np', 'no full plan survives', V(KX, MASA_Y, -0.6), 0.15, 0.2, 'kanit', 0.45) },
  Lion_9: { set: 'atolye', cam: [0, 52, 8.4, -1.25, 2.2, 0], sur: 0.4, kat: ['kopya', 'kanit'], s: (c) => ({ kip: 'coklu', arabalar: [], kagitlar: [{ x: 0.4, z: 0, v: gor(c, 0.1) }, { x: KX - 0.3, z: 0 }] }),
    ui: (c, e) => { etk(e, c, 'lA', 'lion: accounts, no full plan', V(KX - 0.3, MASA_Y, -0.9), 0.2, 0.13, 'kanit'); etk(e, c, 'cA', 'cart: a drawing, no account of use', V(0.4, MASA_Y, -0.9), 0.62, 0.13, 'kopya', 0.3); } },
  Lion_10: { set: 'atolye', kes: true, cam: [25, 18, 9.4, 0, 3.0, 0], sur: -1, kat: ['kurgu'],
    s: (c) => ({ kip: 'coklu', arabalar: [], aslanlar: [{ x: -2.6, adim: 2 * c.p }, { x: 1.2, adim: 2 * c.p, olcek: gor(c, 0.35) + 1e-3 }] }),
    ui: (c, e) => { etk(e, c, 'l1', 'Clos Lucé, France · 2009', V(-2.6 + 0.84 * c.p, MASA_Y + 1.2, 0), 0.2, 0.12, 'kurgu', 0.1, { alt: 'shown here as our simple lion' }); etk(e, c, 'l2', 'Leonardo3, Milan · 2019', V(1.2 + 0.84 * c.p, MASA_Y + 1.2, 0), 0.66, 0.12, 'kurgu', 0.35, { alt: 'shown here as our simple lion' }); } },
  Lion_11: { set: 'atolye', kes: true, cam: [20, 20, 9.4, -0.4, 2.9, 0], sur: -0.8, kat: ['kurgu'],
    s: (c) => ({ kip: 'coklu', arabalar: [{ kip: 'saat', x: 1.4 }], aslanlar: [{ x: -2.4, gogus: 1, adim: 0 }] }),
    ui: (c, e) => kart(e, 'mv', 'a moving marvel for a royal visit<small>the accounts, not proof about the cart</small>', 0.045, 0.1, { opak: gor(c, 0.4) }) },

  // ================= Peak and end
  End_0: { set: 'atolye', kes: true, cam: [0, 55, 10, -0.9, 2.3, 0.1], sur: -0.6, kat: ['kurgu'], s: (c) => uclu(), ui: (c, e) => UC_ETK(e, c, uclu({}), 0.2) },
  End_1: { set: 'atolye', cam: [0, 55, 10, -0.9, 2.3, 0.1], sur: -0.6, kat: ['kurgu'], s: (c) => uclu({ a: adim(c.p, 0, 0.7), vurgu: 0 }),
    ui: (c, e) => { UC_ETK(e, c, uclu({ a: adim(c.p, 0, 0.7), vurgu: 0 })); kart(e, 'r1', 'Canestrini: could not work as drawn', 0.045, 0.1, { opak: gor(c, 0.6) }); } },
  End_2: { set: 'atolye', cam: [0, 55, 10, -0.9, 2.3, 0.1], sur: -0.6, kat: ['kurgu'], s: (c) => uclu({ a: 1, bt: c.tk, vurgu: 1 }),
    ui: (c, e) => { UC_ETK(e, c, uclu({ a: 1, bt: c.tk, vurgu: 1 })); kart(e, 'r2', 'the Vinci museum’s reading', 0.045, 0.1, { opak: gor(c, 0.6) }); } },
  End_3: { set: 'atolye', cam: [0, 55, 10.5, 0.2, 2.3, 0.1], sur: -0.6, kat: ['kurgu'], s: (c) => uclu({ a: 1, bt: 8.9 + c.tk * 0.3, cu: adim(c.p, 0, 1) * 0.95, vurgu: 2 }),
    ui: (c, e) => { UC_ETK(e, c, uclu({ a: 1, bt: 8.9 + c.tk * 0.3, cu: adim(c.p, 0, 1) * 0.95, vurgu: 2 })); kart(e, 'r3', 'Rosheim’s reading · explored in Florence', 0.045, 0.1, { opak: gor(c, 0.4) }); } },
  End_4: { set: 'atolye', kes: true, cam: KAGIT, sur: 0.6, kat: ['kopya'], s: (c) => ({ kip: 'coklu', arabalar: [], kagitlar: [sayfa({ teker: 0.5, cark: 0.5, yay: 0.5 })] }),
    ui: (c, e) => { kart(e, 'ev', '<b>EVIDENCE</b><small>the sheet and the parts that are drawn</small>', 0.045, 0.1); kart(e, 'dt', 'about 1478<small>scholarly dating</small>', 0.045, 0.3, { tur: 'tahmin', opak: gor(c, 0.6) }); } },
  End_5: { set: 'atolye', kes: true, cam: [30, 22, 5.8, -0.1, 2.85, 0], sur: -1, kat: ['kurgu'], s: (c) => tek({ kip: 'kam', vurgu: { drum: 0.5, yay: 0.5, kam: 0.5 }, yol: c.tk * 0.1 }),
    ui: (c, e) => { etk(e, c, 'rd', 'drums', V(-0.05, MASA_Y + 0.42, 0.42), 0.08, 0.55, 'kurgu', 0.2); etk(e, c, 'rs', 'what the springs do', V(0, MASA_Y + 1.15, 0.45), 0.62, 0.16, 'kurgu', 0.4); etk(e, c, 'rc', 'cam layout', V(-0.05, MASA_Y + 0.85, -0.42), 0.08, 0.2, 'kurgu', 0.65); } },
  End_6: { set: 'atolye', cam: [30, 22, 5.8, -0.1, 2.85, 0], sur: -1, kat: ['kurgu', 'tahmin'], s: (c) => tek({ kip: 'kam', yol: c.tk * 0.1 }),
    ui: (c, e) => { kart(e, 'gs', '<b>GUESS</b><small>what Leonardo meant it for</small>', 0.045, 0.1, { tur: 'tahmin' }); etiketler(e, c, [0, 0, gor(c, 0.55)], 2); } },
  End_7: { set: 'atolye', kes: true, cam: IKILI, sur: 0.8, kat: ['kopya', 'kurgu'], s: (c) => ikili({ yol: 0.3, x: 0.5 }),
    ui: (c, e) => tahmin(e, c) },
  End_8: { set: 'atolye', cam: (c) => [14 - 4 * c.p, 34, 9.4 + 1.2 * c.p, -1.4 + 1.6 * adim(c.p, 0.35, 1), 2.5, 0], sur: 0, kat: ['kopya', 'kurgu'],
    s: (c) => ({ kip: 'coklu', kagitlar: [sayfa()], arabalar: [['araba', 0], ['saat', 1.5], ['kam', 3.0]].map(([kip, x], i) => ({ kip, x, bel: 1, olcek: 0.6 * gor(c, 0.4 + 0.12 * i) + 1e-3 })) }) },
  End_9: { set: 'atolye', kes: true, cam: ORTA, sur: -1.2, kat: ['kurgu'], s: (c) => tek({ yol: c.tk * 0.1 }),
    ui: (c, e) => { etiketler(e, c); kart(e, 'wm', 'whose model?', 0.045, 0.24, { opak: gor(c, 0.7) }); } },
  End_10: { set: 'atolye', cam: [12, 30, 9.6, -1.4, 2.5, 0], sur: 0, kat: ['kopya', 'kurgu'],
    s: (c) => ({ ...tek({ yol: c.tk * 1.2, x: 0.5 + c.tk * 1.2 }), kagitlar: [sayfa()] }) },
};
const kapakYazi = (e, t) => e.yazi('ky', t, { x: 0.04, y: 0.5, hiza: 'sol', sinif: 'kapakyazi' });
// Thumbnail: no promise beyond the video (the three readings are all shown).
export const KAPAK = {
  1: { set: 'atolye', cam: [34, 18, 5.4, 0.3, 2.75, 0], s: () => tek({ kip: 'kam', x: 1.2, vurgu: { yay: 0.35 } }), kat: [], ui: (c, e) => kapakYazi(e, 'CAR?<br>ROBOT?<br><b>PROP?</b>') },
  2: { set: 'atolye', cam: [20, 30, 7.6, -0.4, 2.5, 0], s: () => ({ ...tek({ kip: 'kam', x: 1.6 }), kagitlar: [sayfa({ soluk: 1 }, { x: -1.3 })] }), kat: [], ui: (c, e) => kapakYazi(e, '500 YEARS<br><b>OLD?</b>') },
  3: { set: 'atolye', cam: [30, 16, 6.4, 0.9, 2.8, 0], s: () => ({ kip: 'coklu', arabalar: [{ kip: 'kam', x: 1.6 }], aslanlar: [{ x: -0.6, gogus: 1, olcek: 0.8 }] }), kat: [], ui: (c, e) => kapakYazi(e, 'WHO<br><b>BUILT IT?</b>') },
};
