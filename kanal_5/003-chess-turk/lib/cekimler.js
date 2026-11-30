// Her anlatım cümlesinin çekimi (kimlikler sahneler.py ile aynı). Alanlar:
//   set : sahne (oda, viyana, mektup, panto, dam, mancinik)
//   cam : [yön°, yükseklik°, uzaklık ft, hx, hy, hz] ya da (c) => dizi;  sur: yön kayması °/sn
//   s   : (c) => sahne durumu;  kat: katman rozetleri;  kes: true ise kararıp keser
//   ui  : (c, e) => ekran öğeleri. c.p cümle içi 0..1, c.u cümle + sonraki mola 0..1, c.n(ad) 3B nokta.
// Görüntünün alt %15'ine ve sağ alttaki katman rozetine öğe koyma.
import * as M from './mekanik.js';

const adim = (p, a, b) => { const x = Math.max(0, Math.min(1, (p - a) / (b - a))); return x * x * (3 - 2 * x); };
const ara = (p, a, b) => a + (b - a) * Math.max(0, Math.min(1, p));
const kunye = (e, id, t, y = 0.085, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'kunye', ...ek });
const baslik = (e, id, t, y = 0.2, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'orta', ...ek });
const kart = (e, id, t, x, y, ek = {}) => e.yazi(id, t, { x, y, sinif: 'kart ' + (ek.tur || ''), ...ek });
const not_ = (e, id, t, y = 0.8, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'not dip', ...ek });
const etk = (e, c, id, ad, n, x, y, katman, a = 0, ek = {}) => e.etiket(id, ad, c.n(n), { x, y, katman, opak: adim(c.p, a, a + 0.1), ...ek });

const GENIS = [14, 13, 13.5, 0, 2.75, -0.3];
const ON = [7, 15, 9.6, 0, 2.05, 0];
const KESIT = [9, 17, 8.4, -0.05, 1.75, 0];
const ARKA = [180, 17, 10, 0, 2.0, -0.3];

const HEPSI = { on1: 1, on2: 1, ar1: 1, ar2: 1 };
const KAPALI = { on1: 0, on2: 0, ar1: 0, ar2: 0 };
const oda = (ek = {}) => ({ kapi: { ...KAPALI, ...(ek.kapi || {}) }, h: 0, don: 0, ...ek, ...(ek.kapi ? { kapi: { ...KAPALI, ...ek.kapi } } : {}) });
/** Kesit: ön yüz saydam, iç düzen görünür. */
const kesit = (ek = {}) => oda({ kesit: 1, cekS: 0.9, kapS: 0.6, makS: 0.55, ic: 1, isik: 1, solgun: 0, ...ek });

const secenek = (e, c, { gor = [1, 1, 1], secili = null, soluk = [] } = {}) =>
  [['A', 'a magnet, from outside'], ['B', 'a child inside'], ['C', 'a grown adult inside']].forEach(([h, ad], i) => {
    if (gor[i] > 0) kart(e, 'sec' + h, `<b>${h}</b>&nbsp; ${ad}`, 0.045, 0.2 + i * 0.125, { hiza: 'sol', tur: secili === h ? 'secili' : '', opak: gor[i] * (soluk.includes(h) ? 0.5 : 1) });
  });
/** Willis'in gördüğü açılış sırası. */
const sira = (e, c, kadar, parla = null) => ['front door', 'back door behind it', 'drawer', 'the other doors'].forEach((ad, i) => {
  if (i < kadar) kart(e, 'sira' + i, `<b>${i + 1}</b>&nbsp; ${ad}`, 0.045, 0.2 + i * 0.125, { hiza: 'sol', tur: parla === i ? 'secili' : '' });
});

export const CEKIM = {
  // ================= kanca
  Hook_0: { set: 'oda', cam: [16, 12, 11, -0.55, 2.75, 0], sur: -1.4, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: 1, on2: 1 }, mum: [ara(c.p * 1.15, -1.25, 1.2), M.ZEMIN, 0.78], solgun: 0 }),
    ui: (c, e) => { kunye(e, 'yil', '1783', 0.1); baslik(e, 'sapka', 'No space to hide<br>“even … my hat”', 0.24, { opak: adim(c.p, 0.55, 0.7) }); not_(e, 'kim', 'Windisch, a friend of the builder', 0.37, { opak: adim(c.p, 0.62, 0.75) }); } },
  Hook_1: { set: 'oda', cam: [24, 27, 10.6, 0, 3.15, -0.4], sur: -2, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: 1, on2: 1 }, h: ara(c.u * 1.05, 0, 1) }),
    ui: () => {} },
  Hook_2: { set: 'oda', cam: [-10, 12, 11.5, -0.55, 2.5, -0.2], sur: 2.2, kat: ['kurgu'],
    s: (c) => oda({ kapi: HEPSI, h: 1, egil: 0.05, bacak: 0 }),
    ui: (c, e) => { baslik(e, 'turk', 'The Turk', 0.14); e.yazi('soru', '?', { x: 0.84, y: 0.3, sinif: 'buyuk', opak: adim(c.p, 0.55, 0.7) }); baslik(e, 'nerede', 'Where does the<br>thinking come from?', 0.32, { opak: adim(c.p, 0.55, 0.72) }); } },

  // ================= Viyana
  Vienna_0: { set: 'viyana', kes: true, cam: [6, 30, 11.5, -0.7, 2.4, 0], sur: 1.4, kat: ['cizim'],
    s: () => ({ cark: 0 }),
    ui: (c, e) => { kunye(e, 'y1769', '1769 · Vienna'); baslik(e, 'gosteri', 'A show of<br>magnet tricks', 0.2, { opak: adim(c.p, 0.3, 0.42) }); kart(e, 'tac', '♛ <b>Empress Maria Theresa</b><small>in the audience</small>', 0.8, 0.14, { opak: adim(c.p, 0.6, 0.72) }); } },
  Vienna_1: { set: 'viyana', cam: [0, 14, 11, -0.9, 2.9, -0.4], sur: -1.2, kat: ['kanit', 'cizim'],
    s: (c) => ({ cark: adim(c.p, 0.1, 0.8) }),
    ui: (c, e) => { kunye(e, 'ipucu', 'Kempelen drops a hint'); baslik(e, 'aldat', '“… the deception<br>more complete”', 0.24, { opak: adim(c.p, 0.55, 0.7) }); not_(e, 'win', 'Windisch, English edition, 1784', 0.38, { opak: adim(c.p, 0.6, 0.75) }); } },
  Vienna_2: { set: 'oda', kes: true, cam: [18, 13, 13, -0.7, 2.7, -0.3], sur: -1.6, kat: ['kurgu'],
    s: (c) => oda({ dolapV: adim(c.p, 0.2, 0.55), turkV: adim(c.p, 0.5, 0.85) }),
    ui: (c, e) => { baslik(e, 'alti', 'Six months later', 0.16, { opak: adim(c.p, 0.35, 0.5) }); } },
  Vienna_3: { set: 'mektup', kes: true, cam: [-8, 46, 10.5, -0.7, 2.3, 0], sur: 1.6, kat: ['cizim'],
    s: () => ({}),
    ui: (c, e) => { kunye(e, 'kvw', 'K. G. von Windisch'); baslik(e, 'mek', 'Letters, 1783', 0.2); not_(e, 'dost', 'a friend of Kempelen', 0.3, { opak: adim(c.p, 0.3, 0.45) }); } },
  Vienna_4: { set: 'mektup', cam: [-2, 40, 9.5, -0.9, 2.3, 0], sur: 1.2, kat: ['kanit', 'cizim'],
    s: () => ({}),
    ui: (c, e) => { kart(e, 'alinti', '“’Tis a deception! granted;<br>but such an one as does<br><b>honor to human nature</b>”<small>Windisch · English edition, 1784</small>', 0.5, 0.35); } },

  // ================= tahmin
  Guess_0: { set: 'oda', kes: true, cam: [-14, 13, 12, -1.5, 2.6, -0.2], sur: 1, kat: ['kurgu'],
    s: () => oda({ mik: 1 }),
    ui: (c, e) => { baslik(e, 'nasil', 'How did it work?', 0.09); secenek(e, c, { gor: [adim(c.p, 0.45, 0.55), 0, 0] }); } },
  Guess_1: { set: 'oda', cam: [-8, 13, 12, -1.5, 2.6, -0.2], sur: 1, kat: ['kurgu'],
    s: () => oda({ mik: 1 }),
    ui: (c, e) => { baslik(e, 'nasil', 'How did it work?', 0.09); secenek(e, c, { gor: [1, adim(c.p, 0.02, 0.1), adim(c.p, 0.5, 0.6)] }); } },
  Guess_2: { set: 'oda', cam: [-2, 13, 12, -1.5, 2.6, -0.2], sur: 1, kat: ['kurgu'],
    s: () => oda({ mik: 1 }),
    ui: (c, e) => { baslik(e, 'nasil', 'Pick one now', 0.09); secenek(e, c);
      const k = c.t - c.c.son; if (k > 0.05) { const n = 3 - Math.floor((k - 0.05) / 1.1); if (n >= 1) e.yazi('sayim' + n, String(n), { x: 0.85, y: 0.3, sinif: 'buyuk' }); } } },

  // ================= inceleme
  Show_0: { set: 'oda', kes: true, cam: [26, 17, 11.6, 0, 1.9, 0], sur: -1.2, kat: ['kurgu'],
    s: (c) => oda({ olculer: Math.floor(ara(adim(c.p, 0.05, 0.62), 0, 3.4)), kay: -0.7 * Math.sin(Math.PI * adim(c.p, 0.7, 1)), turkV: 1 }),
    ui: (c, e) => { kunye(e, 'olc', 'The cabinet');
      [['3½ ft long', 0.12], ['2 ft deep', 0.3], ['2½ ft high', 0.47]].forEach(([t, a], i) => kart(e, 'ol' + i, `<b>${t}</b>`, 0.045, 0.19 + i * 0.1, { hiza: 'sol', opak: adim(c.p, a, a + 0.07) }));
      not_(e, 'teker', 'on casters', 0.5, { opak: adim(c.p, 0.75, 0.85) }); } },
  Show_1: { set: 'oda', cam: [14, 33, 9.4, -0.2, 1.4, 0.5], sur: -1, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: adim(c.p, 0.05, 0.3) }, cek: adim(c.p, 0.42, 0.66) }),
    ui: (c, e) => { etk(e, c, 'kapi1', 'front door', 'kapiSol', 0.14, 0.2, 'kurgu', 0.12); etk(e, c, 'cek', 'drawer · ivory chessmen', 'cekmece', 0.82, 0.7, 'kurgu', 0.7); } },
  Show_2: { set: 'oda', cam: [-4, 12, 6.6, -0.75, 1.8, 0.3], sur: 1.4, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: 1 }, don: c.t * 0.5, vur: { sol: adim(c.p, 0.4, 0.6) * 0.5 } }),
    ui: (c, e) => { kart(e, 'ucte', '≈ <b>⅓</b> of the box', 0.17, 0.2, { opak: adim(c.p, 0.2, 0.32) });
      etk(e, c, 'cark', 'wheels · cylinders · levers', 'solB', 0.8, 0.28, 'kurgu', 0.62); } },
  Show_3: { set: 'oda', cam: [6, 15, 7.4, 0.35, 1.75, 0.3], sur: -1.2, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: 1, on2: adim(c.p, 0.0, 0.2) }, don: c.t * 0.5 }),
    ui: (c, e) => { etk(e, c, 'az', 'wheels · spring barrels', 'sagB', 0.84, 0.17, 'kurgu', 0.35); etk(e, c, 'cey', 'two flat quarter circles', 'ceyrek', 0.15, 0.3, 'kurgu', 0.55);
      etk(e, c, 'yas', 'cushion', 'yastik', 0.17, 0.75, 'kurgu', 0.7); etk(e, c, 'kut', 'box', 'kutucuk', 0.85, 0.58, 'kurgu', 0.76); etk(e, c, 'tab', 'tablet', 'tablet', 0.62, 0.77, 'kurgu', 0.84); } },
  Show_4: { set: 'oda', kes: true, cam: [168, 14, 8.6, 0.2, 1.8, -0.4], sur: 3, kat: ['kurgu'],
    s: (c) => oda({ kapi: { ar1: adim(c.p, 0.02, 0.2), ar2: adim(c.p, 0.1, 0.3) }, turkV: 0, mum: [ara(adim(c.p, 0.4, 0.9), -0.4, 0.7), M.ZEMIN, -0.55] }),
    ui: (c, e) => { kunye(e, 'arka', 'From the back'); not_(e, 'gizli', 'figure hidden in this view'); } },
  Show_5: { set: 'oda', cam: [196, 13, 9, 0.2, 3.35, -1.5], sur: -3, kat: ['kurgu'],
    s: (c) => oda({ giysi: adim(c.p, 0.03, 0.25), don: c.t * 0.6, turkV: 1 }),
    ui: (c, e) => { etk(e, c, 'govde', 'full of wheelwork', 'govde', 0.18, 0.25, 'kurgu', 0.35); kart(e, 'kedi', '<s>a hidden kitten</s><small>“no room”, said Windisch</small>', 0.82, 0.28, { opak: adim(c.p, 0.72, 0.84) }); } },
  Show_6: { set: 'oda', kes: true, cam: [-16, 14, 10, -0.9, 2.1, 0], sur: 1.6, kat: ['kurgu'],
    s: () => oda({ kapi: HEPSI, cek: 0.8, bacak: 0 }),
    ui: (c, e) => { kunye(e, 'ilk', 'Windisch’s first guess'); kart(e, 'cocuk', c.p > 0.78 ? '<s>a child, 10–12</s>' : 'a child, <b>10–12</b>?', 0.17, 0.25, { opak: adim(c.p, 0.12, 0.24) }); not_(e, 'vaz', 'given up after searching', 0.35, { opak: adim(c.p, 0.82, 0.92) }); } },
  Show_7: { set: 'oda', cam: [38, 19, 12, 0, 2.7, -0.4], sur: -2, kat: ['kurgu'],
    s: (c) => { const k = 1 - adim(c.p, 0.0, 0.2); return oda({ bacak: k > 0.05 ? 0 : 1, kapi: { on1: k, on2: k, ar1: k, ar2: k }, cek: 0.8 * k, anahtar: c.p > 0.22 ? adim(c.p, 0.25, 0.55) + 0.001 : 0, h: adim(c.p, 0.58, 1), don: c.t * 0.4 }); },
    ui: (c, e) => { etk(e, c, 'kur', 'wound with a key', 'anahtar', 0.85, 0.6, 'kurgu', 0.28); etk(e, c, 'sol', 'left hand', 'el', 0.82, 0.24, 'kurgu', 0.66); } },
  Show_8: { set: 'oda', cam: [14, 9, 7.8, -0.35, 4.0, -0.9], sur: -1.5, kat: ['kurgu'],
    s: (c) => { const salin = (a, b, n) => (c.p > a && c.p < b ? 0.3 * Math.sin((c.p - a) / (b - a) * n * Math.PI) ** 2 : 0); return oda({ h: 1, egil: salin(0.34, 0.56, 2) + salin(0.66, 0.96, 3) }); },
    ui: (c, e) => { kunye(e, 'once', 'It always moved first');
      kart(e, 'vezir', 'queen threatened<br><b>2 nods</b>', 0.17, 0.3, { opak: adim(c.p, 0.34, 0.44), tur: c.p < 0.62 ? 'secili' : '' });
      kart(e, 'sah', 'check<br><b>3 nods</b>', 0.17, 0.52, { opak: adim(c.p, 0.66, 0.76), tur: c.p >= 0.66 ? 'secili' : '' }); } },
  Show_9: { set: 'oda', cam: [18, 30, 9, -0.2, 3.5, -0.5], sur: -1, kat: ['kurgu'],
    s: (c) => oda({ h: 1, yanlis: Math.min(1, c.u * 1.04) }),
    ui: (c, e) => { kunye(e, 'yanlis', 'A wrong move'); kart(e, 'ceza', 'piece put back<br><b>you lose the turn</b>', 0.17, 0.3, { opak: adim(c.p, 0.72, 0.84) }); } },
  Show_10: { set: 'oda', kes: true, cam: [0, 66, 6.2, -0.75, 2.8, -0.2], kat: ['kurgu', 'cizim'],
    s: (c) => oda({ tur: 1 + Math.floor(63 * adim(c.p, 0.08, 0.96)), egil: 0 }),
    ui: (c, e) => { kunye(e, 'at', 'Knight’s tour'); kart(e, 'say', `<b>${1 + Math.floor(63 * adim(c.p, 0.08, 0.96))}</b> / 64<small>one possible route</small>`, 0.045, 0.24, { hiza: 'sol' }); } },
  Show_11: { set: 'oda', kes: true, cam: [-22, 25, 9.4, -0.8, 3.1, -0.3], sur: 2, kat: ['kurgu'],
    s: (c) => oda({ mik: adim(c.p, 0.15, 0.45), h: ara(adim(c.p, 0.5, 1), 1, 1.75) }),
    ui: (c, e) => { kunye(e, 'mk', 'A magnet?'); etk(e, c, 'nal', 'strong magnet on the box', 'miknatis', 0.18, 0.28, 'kurgu', 0.4); not_(e, 'gore', 'anyone could try it, says Windisch', 0.8, { opak: adim(c.p, 0.65, 0.78) }); } },

  // ================= Willis
  Willis_0: { set: 'oda', kes: true, cam: [-20, 12, 13, -1.1, 2.7, -0.3], sur: 1.4, kat: ['kurgu'],
    s: () => oda({ h: 1.75 }),
    ui: (c, e) => { kunye(e, 'ing', 'England · c. 1819'); baslik(e, 'mael', 'Maelzel<br>exhibits the Turk', 0.21, { opak: adim(c.p, 0.15, 0.3) }); kart(e, 'willis', '<b>Robert Willis</b><small>“An Attempt to Analyse…”, 1821</small>', 0.045, 0.45, { hiza: 'sol', opak: adim(c.p, 0.6, 0.72) }); } },
  Willis_1: { set: 'oda', cam: [-6, 12, 8, -0.2, 1.8, 0.3], sur: 1.4, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: 1, on2: 1 }, don: c.t * 1.4 }),
    ui: (c, e) => { kart(e, 'tekrar', 'wheels: <b>repeat</b> ✓', 0.17, 0.17, { opak: adim(c.p, 0.1, 0.22) }); kart(e, 'sec', 'wheels: <b>choose</b> ✗', 0.17, 0.29, { opak: adim(c.p, 0.4, 0.52) }); kart(e, 'zihin', 'Chess needs<br><b>a mind</b>', 0.84, 0.23, { opak: adim(c.p, 0.72, 0.84) }); not_(e, 'arg', 'Willis’s argument', 0.8); } },
  Willis_2: { set: 'oda', cam: [34, 20, 11, -0.4, 2.8, -0.4], sur: -1.8, kat: ['kurgu'],
    s: (c) => oda({ anahtar: 0.5, h: ara(c.p, 1.75, 4.9), don: c.t * 0.5 }),
    ui: (c, e) => { kart(e, 'hamle', 'wound again after <b>3</b> moves<br>or not for <b>63</b><br>key seemed to turn the same', 0.2, 0.24, { opak: adim(c.p, 0.45, 0.58) }); not_(e, 'wg', 'observed, says Willis', 0.8, { opak: adim(c.p, 0.6, 0.72) }); } },
  Willis_3: { set: 'oda', kes: true, cam: [172, 17, 9.6, 0, 1.9, -0.4], sur: 2, kat: ['kurgu'],
    s: () => oda({ kapi: { on1: 1, on2: 1 }, cek: 0.8, turkV: 0 }),
    ui: (c, e) => { kart(e, 'win', '<b>Windisch</b><small>everything open at once</small>', 0.18, 0.2, { opak: adim(c.p, 0.05, 0.15) }); kart(e, 'ciz', '<b>Kempelen’s drawing</b><small>two back doors shut, says Willis</small>', 0.8, 0.2, { opak: adim(c.p, 0.52, 0.64) }); not_(e, 'gizli', 'figure hidden in this view'); } },
  Willis_4: { set: 'oda', kes: true, cam: [-10, 52, 10.6, -1.0, 1.8, -0.1], sur: 0.8, kat: ['kurgu'],
    s: (c) => oda({ kapi: { on1: adim(c.p, 0.05, 0.14), ar1: adim(c.p, 0.18, 0.25) - adim(c.p, 0.3, 0.36), on2: adim(c.p, 0.52, 0.62), ar2: adim(c.p, 0.52, 0.62) }, cek: 0.8 * adim(c.p, 0.37, 0.47), turkV: 0 }),
    ui: (c, e) => { kunye(e, 'ayni', 'Always the same order'); sira(e, c, c.p < 0.05 ? 0 : c.p < 0.18 ? 1 : c.p < 0.37 ? 2 : c.p < 0.52 ? 3 : 4); not_(e, 'gizli', 'figure hidden in this view'); } },
  Willis_5: { set: 'oda', cam: [-4, 38, 10.2, -1.0, 1.8, -0.1], sur: 1, kat: ['kurgu', 'tahmin'],
    s: () => oda({ kapi: { on1: 1 }, cek: 0.8, turkV: 0 }),
    ui: (c, e) => { kunye(e, 'neden', 'Why should order matter?'); sira(e, c, 4, Math.floor(c.t * 2.5) % 4); e.yazi('soru', '?', { x: 0.82, y: 0.3, sinif: 'buyuk', opak: adim(c.p, 0.65, 0.78) }); not_(e, 'gizli', 'figure hidden in this view'); } },

  // ================= içerisi (1857)
  Inside_0: { set: 'oda', kes: true, cam: [-18, 14, 11.5, -1.1, 2.3, -0.2], sur: 1.4, kat: ['kurgu'],
    s: () => oda({ h: 1 }),
    ui: (c, e) => { kunye(e, 'y57', 'Chess Monthly · 1857'); baslik(e, 'mitc', 'Dr. John K.<br>Mitchell', 0.23, { opak: adim(c.p, 0.05, 0.18) }); not_(e, 'baba', 'bought and restored the Turk', 0.38, { opak: adim(c.p, 0.3, 0.45) }); } },
  Inside_1: { set: 'oda', cam: KESIT, sur: 1.2, kat: ['k1857'],
    s: (c) => { const k = adim(c.p, 0.45, 0.85); return kesit({ kesit: k, cekS: 0.9 * k, kapS: 0.6 * k, makS: 0.4 * k, h: 1 }); },
    ui: (c, e) => { baslik(e, 'yandi', 'The original<br>burned', 0.17, { opak: adim(c.p, 0.05, 0.18) }); not_(e, 'rec', 'our reconstruction · order of events after G. Allen', 0.8, { opak: adim(c.p, 0.55, 0.68) }); } },
  Inside_2: { set: 'oda', kes: true, cam: [84, 14, 7.4, 0, 1.25, 0.35], sur: -0.6, kat: ['k1857'],
    s: (c) => kesit({ kesit: 0, cekS: 0.93, kapS: 0, makS: 0, yan: 1, cek: 0.85 * (adim(c.p, 0.08, 0.3) - adim(c.p, 0.45, 0.65)), ray: 0, vur: { cek: adim(c.p, 0.6, 0.75) * 0.5 } }),
    ui: (c, e) => { kunye(e, 'once', 'First: the drawer'); etk(e, c, 'bos', 'empty space behind it', 'bosluk', 0.82, 0.22, 'k1857', 0.55); not_(e, 'wil', 'Willis had suspected this gap', 0.8, { opak: adim(c.p, 0.8, 0.9) }); } },
  Inside_3: { set: 'oda', cam: [24, 36, 7.2, 0.15, 0.85, -0.3], sur: -1.6, kat: ['k1857'],
    s: (c) => kesit({ vur: { ray: adim(c.p, 0.15, 0.35) * 0.7 }, solgun: 0.35 }),
    ui: (c, e) => { etk(e, c, 'ray', 'iron rails', 'ray', 0.16, 0.74, 'k1857', 0.2); etk(e, c, 'otu', 'low sliding seat', 'oturak', 0.16, 0.24, 'k1857', 0.55); } },
  Inside_4: { set: 'oda', cam: [-26, 14, 7.6, -0.1, 1.8, 0.3], sur: 3, kat: ['k1857'],
    s: (c) => oda({ kapi: { on1: 1, on2: 1 }, vur: { sol: 0.45, sag: 0.45 } }),
    ui: (c, e) => { etk(e, c, 'ince', 'very thin brass', 'solB', 0.16, 0.22, 'k1857', 0.1); not_(e, 'sus', 'for show: they did not make the moves', 0.8, { opak: adim(c.p, 0.55, 0.68) }); } },
  Inside_5: { set: 'oda', cam: [16, 22, 7.8, -0.1, 1.6, -0.1], sur: -0.8, kat: ['sirali'],
    s: () => kesit({ adam: 1, kapS: 0.85, makS: 0.85, solgun: 0.0, vur: { adam: 0.12 } }),
    ui: (c, e) => { kunye(e, 'basla', 'At the start'); etk(e, c, 'oyn', 'the player', 'adamBas', 0.84, 0.22, 'k1857', 0.15); not_(e, 'kpl', 'large doors shut · inside view', 0.8, { opak: adim(c.p, 0.35, 0.48) }); } },
  Inside_6: { set: 'oda', kes: true, cam: [190, 13, 8, -0.35, 1.75, -0.5], sur: -2, kat: ['sirali'],
    s: (c) => oda({ ic: 1, adam: 1, adamV: 0, kapi: { on1: 1, ar1: 1 }, arkaL: adim(c.p, 0.3, 0.55), turkV: 0 }),
    ui: (c, e) => { kunye(e, 'arkai', 'From the back'); etk(e, c, 'isi', 'candlelight in the small section', 'pencere', 0.8, 0.22, 'k1857', 0.45); kart(e, 'kimse', 'nobody to be seen', 0.2, 0.3, { opak: adim(c.p, 0.8, 0.9) }); not_(e, 'gizli', 'figure hidden in this view'); } },
  Inside_7: { set: 'oda', kes: true, cam: [14, 24, 8, -0.1, 1.6, -0.2], sur: -0.8, kat: ['sirali'],
    s: (c) => kesit({ adam: 1 - adim(c.p, 0.3, 0.75), kapakK: 1 - adim(c.p, 0.6, 0.95), kapS: 0.78, makS: 0.85, kapi: { on1: 1 }, cek: 0.8 * adim(c.p, 0.03, 0.22), vur: { adam: 0.12 } }),
    ui: (c, e) => { kunye(e, 'kay', 'Drawer out · he slides'); etk(e, c, 'diz', 'the player', 'adamBas', 0.84, 0.22, 'k1857', 0.35); etk(e, c, 'kpk', 'thin hidden doors', 'kapak', 0.16, 0.7, 'k1857', 0.75); } },
  Inside_8: { set: 'oda', cam: ON, sur: 0.8, kat: ['sirali'],
    s: (c) => { const k = adim(c.p, 0.62, 0.8), a = adim(c.p, 0.02, 0.2); return kesit({ kesit: k, cekS: 0.9 * k, kapS: 0.6 * k, makS: 0.55 * k, adam: 0, bacak: 0, cek: 0.8, kapi: { on1: 1, on2: a, ar2: a }, mumB: [0.55, 1.0, 1.55] }); },
    ui: (c, e) => { etk(e, c, 'bosb', 'looks almost empty', 'sagB', 0.84, 0.22, 'k1857', 0.25); not_(e, 'sey', c.p > 0.62 ? 'inside view: still hidden' : 'what the audience sees'); } },
  Inside_9: { set: 'oda', kes: true, cam: [12, 27, 8.2, -0.1, 1.65, -0.1], sur: -1, kat: ['k1857'],
    s: (c) => kesit({ adam: 2 * adim(c.p, 0.55, 0.95), duvar: adim(c.p, 0.25, 0.7), vur: { adam: 0.12 }, don: c.p > 0.1 ? c.t : 0 }),
    ui: (c, e) => { kunye(e, 'kapa', 'Everything closed'); baslik(e, 'tek', 'One large space', 0.2, { opak: adim(c.p, 0.72, 0.85) }); not_(e, 'ses', 'the noisy works cover the sound', 0.8, { opak: adim(c.p, 0.4, 0.52) }); } },
  // ================= tahtayı görmek
  Board_0: { set: 'oda', kes: true, cam: [18, -17, 6, -0.1, 2.1, -0.4], sur: -1.5, kat: ['k1857'],
    s: () => kesit({ duvar: 1, adam: 2, disk: 1, h: 1, kapS: 1 }),
    ui: (c, e) => { kunye(e, 'icer', 'Inside'); etk(e, c, 'mumi', 'a light burns', 'icMum', 0.84, 0.62, 'k1857', 0.35); etk(e, c, 'alt', 'underside of the board', 'disk', 0.82, 0.14, 'k1857', 0.65); } },
  Board_1: { set: 'oda', cam: [6, -24, 4.4, 0, 2.55, -0.2], sur: 2.4, kat: ['k1857'],
    s: () => kesit({ duvar: 1, disk: 1, h: 1, solgun: 0.2 }),
    ui: (c, e) => { kunye(e, 'her', 'Under each square'); etk(e, c, 'dsk', 'iron disc on a balanced lever', 'disk', 0.18, 0.75, 'k1857', 0.4); } },
  Board_2: { set: 'oda', kes: true, cam: [30, 21, 3.0, -0.12, 2.68, -0.08], sur: -1.2, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, disk: 1, ust: 0.86, mikGoster: 1, parla: 36, h: ara(adim(c.p, 0.1, 0.9), 1.02, 1.75) }),
    ui: (c, e) => { kunye(e, 'koy', 'Put a piece down'); not_(e, 'mgn', 'the visitor’s pieces hide magnets', 0.17); not_(e, 'zip', 'the disc below jumps up', 0.8, { opak: adim(c.p, 0.65, 0.78) }); } },
  Board_3: { set: 'oda', cam: [22, 17, 3.0, 0.36, 2.68, 0.3], sur: 1.4, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, disk: 1, ust: 0.86, mikGoster: 1, parla: 57, h: ara(c.p, 3.0, 3.5) }),
    ui: (c, e) => { kunye(e, 'kaldir', 'Lift it'); not_(e, 'dus', 'the disc drops and swings', 0.8, { opak: adim(c.p, 0.3, 0.42) }); } },
  Board_4: { set: 'oda', kes: true, cam: [16, 19, 4.3, 0.1, 1.4, -0.45], sur: -1.2, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, disk: 1, adam: 2, h: ara(adim(c.p, 0.1, 0.8), 3.7, 4.13), solgun: 0 }),
    ui: (c, e) => { kunye(e, 'kop', 'He copies every move'); etk(e, c, 'kck', 'small numbered board', 'kucuk', 0.82, 0.72, 'k1857', 0.25); } },
  Board_5: { set: 'oda', cam: [12, 4, 7.6, -0.1, 2.35, -0.2], sur: 1.4, kat: ['k1857'],
    s: () => kesit({ duvar: 1, disk: 1, adam: 2, ust: 0.8, mikGoster: 1, h: 4.13, vur: { disk: 0.6 } }),
    ui: (c, e) => { kunye(e, 'hes', 'In this account'); baslik(e, 'rap', 'Magnets <i>report</i><br>the moves', 0.22, { opak: adim(c.p, 0.4, 0.55) }); not_(e, 'surmez', 'they don’t drive the arm', 0.37, { opak: adim(c.p, 0.15, 0.3) }); } },

  // ================= kol
  Arm_0: { set: 'panto', kes: true, cam: [0, 6, 11.5, -0.6, 3.0, 0], sur: 0.7, kat: ['cizim'],
    s: (c) => ({ u: c.u * 1.02 }),
    ui: (c, e) => { kunye(e, 'pnt', 'Pantograph'); etk(e, c, 'kk', 'small path', 'T', 0.16, 0.74, 'cizim', 0.45); etk(e, c, 'bb', 'same shape, larger', 'E', 0.82, 0.17, 'cizim', 0.62); } },
  Arm_1: { set: 'oda', kes: true, cam: [22, 17, 4.9, 0.15, 1.8, -0.45], sur: -1.2, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, adam: 2, panto: 1, h: ara(adim(c.p, 0.05, 0.9), 4.12, 4.4), vur: { panto: 0.2 }, ust: 0.8 }),
    ui: (c, e) => { etk(e, c, 'uc', 'lower point', 'uc', 0.17, 0.3, 'k1857', 0.15); not_(e, 'far', 'accounts of the arm differ', 0.8, { opak: adim(c.p, 0.5, 0.65) }); } },
  Arm_2: { set: 'oda', cam: [10, 21, 8.6, 0, 2.6, -0.4], sur: -1, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, adam: 2, panto: 1, bag: 1, ust: 0.85, h: ara(adim(c.p, 0.05, 0.95), 4.4, 4.72) }),
    ui: (c, e) => { etk(e, c, 'el', 'hand above', 'el', 0.84, 0.18, 'k1857', 0.25); etk(e, c, 'uc', 'the matching square', 'uc', 0.16, 0.7, 'k1857', 0.5); not_(e, 'sema', 'linkage drawn schematically'); } },
  Arm_3: { set: 'oda', cam: [26, 22, 5.0, -0.05, 3.15, -0.4], sur: -1.4, kat: ['k1857'],
    s: (c) => kesit({ duvar: 0.0, kesit: 0.0, cekS: 0, kapi: { on1: 1, on2: 0 }, adam: null, h: ara(c.p * 1.1, 4.72, 4.9), don: c.t * 2.4 }),
    ui: (c, e) => { etk(e, c, 'parm', 'a slight twist works the fingers', 'el', 0.82, 0.2, 'k1857', 0.1); not_(e, 'gur', 'noisy wheels, just for sound', 0.8, { opak: adim(c.p, 0.6, 0.72) }); } },
  Arm_4: { set: 'oda', kes: true, cam: [14, 15, 9.4, -0.1, 2.85, -0.4], sur: 0.5, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, adam: 2, panto: 1, bag: 1, disk: 1, ust: 0.75, mikGoster: 1, h: ara(c.p, 5.0, 5.9) }),
    ui: (c, e) => { kunye(e, 'hep', 'All together'); kart(e, 'a1', '1 · you move', 0.045, 0.2, { hiza: 'sol', tur: c.p < 0.5 ? 'secili' : '' }); kart(e, 'a2', '2 · discs report', 0.045, 0.31, { hiza: 'sol', tur: c.p >= 0.5 ? 'secili' : '', opak: adim(c.p, 0.45, 0.55) }); } },
  Arm_5: { set: 'oda', cam: [18, 15, 9.4, -0.1, 2.85, -0.4], sur: 0.5, kat: ['k1857'],
    s: (c) => kesit({ duvar: 1, adam: 2, panto: 1, bag: 1, disk: 1, ust: 0.75, mikGoster: 1, h: c.u < 0.12 ? ara(c.u / 0.12, 5.9, 6.0) : ara((c.u - 0.12) / 0.86, 6.0, 7.0), don: c.t * 0.6 }),
    ui: (c, e) => { kunye(e, 'hep', 'All together'); kart(e, 'a3', '3 · small board', 0.045, 0.2, { hiza: 'sol', tur: c.u < 0.3 ? 'secili' : '' }); kart(e, 'a4', '4 · lower point', 0.045, 0.31, { hiza: 'sol', tur: c.u >= 0.3 && c.u < 0.5 ? 'secili' : '', opak: adim(c.u, 0.2, 0.3) }); kart(e, 'a5', '5 · the Turk moves', 0.045, 0.42, { hiza: 'sol', tur: c.u >= 0.5 ? 'secili' : '', opak: adim(c.u, 0.4, 0.5) }); } },
  Arm_6: { set: 'oda', kes: true, cam: [-14, 14, 12.5, 0, 2.6, -0.3], sur: 1.6, kat: ['kurgu'],
    s: () => oda({ h: 7 }),
    ui: (c, e) => { baslik(e, 'fark', 'Accounts differ', 0.09); kart(e, 'm', '<b>Mitchell, 1857</b><small>a pantograph linkage</small>', 0.17, 0.3, { opak: adim(c.p, 0.1, 0.22) }); kart(e, 'w', '<b>Willis, 1821</b><small>the player’s own arm inside</small>', 0.82, 0.3, { opak: adim(c.p, 0.4, 0.52) }); } },

  // ================= oyuncular
  Players_0: { set: 'oda', kes: true, cam: [22, 13, 12.5, -1.0, 2.7, -0.3], sur: -1.4, kat: ['kurgu'],
    s: () => oda({ h: 7 }),
    ui: (c, e) => { kunye(e, 'c1810', 'c. 1810'); baslik(e, 'eug', 'Eugène de<br>Beauharnais', 0.23, { opak: adim(c.p, 0.1, 0.22) }); kart(e, 'frank', '<b>30,000</b> francs', 0.045, 0.43, { hiza: 'sol', opak: adim(c.p, 0.65, 0.78) }); } },
  Players_1: { set: 'oda', cam: [34, 13, 12.5, -1.0, 2.7, -0.3], sur: -1.4, kat: ['kurgu'],
    s: () => oda({ h: 7 }),
    ui: (c, e) => { kunye(e, 'yol', 'Back on the road'); baslik(e, 'maelz', 'Maelzel', 0.2); kart(e, 'am', '<b>1826</b> → America', 0.045, 0.33, { hiza: 'sol', opak: adim(c.p, 0.5, 0.65) }); } },
  Players_2: { set: 'oda', kes: true, cam: [-6, 10, 14.5, 0.9, 3.0, 0], sur: 1.2, kat: ['cizim'],
    s: () => oda({ uzun: 1, h: 7 }),
    ui: (c, e) => { kunye(e, 'en', 'His strongest player'); baslik(e, 'sch', 'Schlumberger', 0.2, { opak: adim(c.p, 0.35, 0.48) }); kart(e, 'alti', 'about <b>6 ft</b> tall', 0.045, 0.33, { hiza: 'sol', opak: adim(c.p, 0.65, 0.78) }); } },
  Players_3: { set: 'dam', kes: true, cam: [-12, 9, 21, -0.5, 5.4, 0], sur: 1.5, kat: ['cizim'],
    s: () => ({ cik: 0 }),
    ui: (c, e) => { kunye(e, 'balt', 'Baltimore · 1827'); etk(e, c, 'genc', 'two youths', 'genc', 0.17, 0.28, 'cizim', 0.35); etk(e, c, 'pen', 'a window', 'pencere', 0.83, 0.2, 'cizim', 0.7); not_(e, 'dam', 'on a shed roof', 0.8, { opak: adim(c.p, 0.15, 0.25) }); } },
  Players_4: { set: 'dam', kes: true, cam: [3, 7, 15.5, 0, 5.8, -1.5], sur: -1, kat: ['cizim'],
    s: (c) => ({ cik: adim(c.p, 0.12, 0.9) }),
    ui: (c, e) => { kunye(e, 'gor', 'What they said they saw'); etk(e, c, 'san', 'top of the chest open', 'sandik', 0.17, 0.6, 'cizim', 0.3); etk(e, c, 'adm', 'a tall man in shirtsleeves', 'adam', 0.82, 0.18, 'cizim', 0.65); } },
  Players_5: { set: 'dam', cam: [-4, 10, 19, 0, 5.4, -1], sur: 0.8, kat: ['cizim'],
    s: () => ({ cik: 1 }),
    ui: (c, e) => { kart(e, 'g1', '<b>Baltimore Gazette</b><small>prints the story</small>', 0.22, 0.3, { opak: adim(c.p, 0.03, 0.14) }); kart(e, 'g2', '<b>A major Washington paper</b><small>called it a publicity trick</small>', 0.72, 0.3, { opak: adim(c.p, 0.4, 0.52) }); baslik(e, 'sondu', 'The story faded.', 0.55, { opak: adim(c.p, 0.82, 0.92) }); } },
  Players_6: { set: 'oda', kes: true, cam: [-8, 13, 12, -1.5, 2.6, -0.2], sur: 1, kat: ['kurgu'],
    s: () => oda({ mik: 1 }),
    ui: (c, e) => { baslik(e, 'cvp', 'In Maelzel’s America', 0.09); secenek(e, c, { secili: 'C', soluk: ['A', 'B'] }); not_(e, 'kd', 'Kempelen’s own day: much less certain', 0.66, { opak: adim(c.p, 0.5, 0.65) }); } },

  // ================= kapanış
  Close_0: { set: 'oda', kes: true, cam: [20, 12, 13, -0.7, 2.8, -0.3], sur: -1.6, kat: ['cizim'],
    s: (c) => oda({ kor: 0.2 + 0.8 * adim(c.p, 0.1, 0.8) }),
    ui: (c, e) => { kunye(e, 'y54', '1854 · Philadelphia'); baslik(e, 'ates', 'Fire reaches<br>the museum', 0.22, { opak: adim(c.p, 0.2, 0.35) }); } },
  Close_1: { set: 'oda', cam: [30, 14, 13, -0.7, 2.8, -0.3], sur: -1.2, kat: ['cizim'],
    s: (c) => { const k = 1 - adim(c.u, 0.68, 1.0) * 0.999; return oda({ kor: 1, turkV: k, dolapV: k }); },
    ui: (c, e) => { kunye(e, 'tar', 'Could it have been saved?'); kart(e, 'allen', '<b>G. Allen, 1859</b><small>there was time</small>', 0.2, 0.24, { opak: adim(c.p, 0.12, 0.24) }); kart(e, 'mit', '<b>1857 account</b><small>the way up was impassable</small>', 0.78, 0.24, { opak: adim(c.p, 0.55, 0.68) }); } },
  Close_2: { set: 'oda', kes: true, cam: [-10, 48, 10.6, -1.0, 1.8, -0.1], sur: 1, kat: ['kurgu'],
    s: (c) => { const k = (a) => 1 - adim(c.p, a, a + 0.12); return oda({ kapi: { on1: k(0.7), ar1: 0, on2: k(0.25), ar2: k(0.25) }, cek: 0.8 * k(0.4), turkV: 0 }); },
    ui: (c, e) => { kunye(e, 'belki', 'Perhaps'); sira(e, c, 4, c.p < 0.25 ? null : c.p < 0.4 ? 3 : c.p < 0.55 ? 2 : c.p < 0.7 ? 1 : 0); not_(e, 'gizli', 'figure hidden in this view'); } },
  Close_3: { set: 'oda', cam: [14, 15, 10.6, -0.9, 2.3, 0], sur: -2, kat: ['kurgu'],
    s: () => oda({}),
    ui: (c, e) => { baslik(e, 'hangi', 'Which door would you<br>ask to see first?', 0.17); } },
  Close_4: { set: 'mancinik', kes: true, cam: [-14, 9, 17, -1.4, 3.1, 0], sur: 1.4, kat: ['cizim'],
    s: (c) => ({ u: adim(c.u, 0.45, 0.95) }),
    ui: (c, e) => { kunye(e, 'sonraki', 'Next time'); baslik(e, 'bold', 'How can a falling<br>weight throw<br>a boulder?', 0.27); not_(e, 'temsil', 'our drawing'); } },
};

// ================= kapak adayları (?kapak=1..3): tek odak, en çok 3 kelime, sağ alt köşe boş
const kapakYazi = (e, html, y = 0.42) => e.yazi('kapakYazi', html, { x: 0.04, y, hiza: 'sol', sinif: 'kapakyazi' });
export const KAPAK = {
  1: { set: 'oda', cam: [14, 11, 11.6, -1.85, 2.5, -0.3], s: () => kesit({ duvar: 1, adam: 2, h: 0.55, vur: { adam: 0.1 } }), kat: [], ui: (c, e) => kapakYazi(e, 'WHO’S<br><b>INSIDE?</b>') },
  2: { set: 'oda', cam: [22, 14, 12, -1.9, 2.45, -0.4], s: () => oda({ bacak: 0, kapi: HEPSI, h: 0.55, cek: 0.5 }), kat: [], ui: (c, e) => kapakYazi(e, 'THE CHESS<br><b>TRICK</b>') },
  3: { set: 'oda', cam: [-16, 14, 11.8, -1.9, 2.45, -0.2], s: () => oda({ bacak: 0, kapi: HEPSI }), kat: [], ui: (c, e) => kapakYazi(e, 'WHERE IS<br><b>HE?</b>') },
};
