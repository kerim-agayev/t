// Her anlatım cümlesinin çekimi (kimlikler sahneler.py ile aynı). Alanlar:
//   cam  : [yön°, yükseklik°, uzaklık mm, hx, hy, hz] veya (c) => aynı dizi
//   g    : görünen gruplar {grup: opaklık};  p: parça bazında opaklık {ad: 0..1}
//   vur  : turuncu parlayan parçalar (dizi veya (c)=>dizi); net: soluklaşmayan parçalar; sol: diğerleri soluk
//   hiz  : giriş hızı (yıl/sn)  |  ilerle: cümle boyunca ilerlenecek yıl
//   ui   : (c, e) => ekran öğeleri;  e.yazi(id, html, ayar), e.etiket(id, ad, nokta, ayar)
// Görünmeyen alt %15'e ve sağ alttaki katman göstergesine öğe koyma.
import { KONUM, disliler } from './duzenek.js';
import { A_PARCASI } from './model.js';

const AY = ['b2', 'c1', 'c2', 'd1', 'd2', 'e2', 'e5', 'k1', 'k2', 'e6', 'e1', 'b3'];
const YUZ = { disli: 1, mil: 0.7, pimyuva: 1 };
const adim = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
const yumusak = (x) => x * x * (3 - 2 * x);
// b2 ile l1 dişlilerinin temas noktası
const TEMAS = (() => { const A = KONUM.b, B = KONUM.l, d = Math.hypot(B[0] - A[0], B[1] - A[1]), r = disliler.b2.m * disliler.b2.z / 2; return [A[0] + r * (B[0] - A[0]) / d, A[1] + r * (B[1] - A[1]) / d]; })();
const kunye = (e, id, t, y = 0.085) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'kunye' });
const baslik = (e, id, t, y = 0.17, opak = 1) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'orta', opak });
const kart = (e, id, t, x, y, ek = {}) => e.yazi(id, t, { x, y, sinif: 'kart ' + (ek.tur || ''), ...ek });

const secenek = (e, c, secili = null, oran = [1, 1, 1]) => {
  const S = [['A', 'a clock'], ['B', 'a ship-steering tool'], ['C', 'a model of the sky']];
  S.forEach(([h, ad], i) => { if (oran[i] > 0) kart(e, 'secenek' + h, `<b>${h}</b>&nbsp; ${ad}`, 0.755, 0.2 + i * 0.135, { tur: secili === h ? 'secili' : '', opak: oran[i] }); });
};

// renkler model.js topRenk ile aynı; sıra içten dışa
const HALKA = [['Mercury', '#5fd0c8', 0.78], ['Venus', '#5f8dff', 0.808], ['Sun', '#ffd34a', 0.836], ['Mars', '#ff6a4a', 0.864], ['Jupiter', '#f0f0f0', 0.892], ['Saturn', '#cab27a', 0.92]];
const halkaListesi = (e, c) => {
  const satirlar = HALKA.map(([ad, renk, p]) => `<div style="display:flex;align-items:center;gap:1.4vh;opacity:${adim(c.p, p, p + 0.04).toFixed(2)}"><i style="width:2.4vh;height:2.4vh;border-radius:50%;background:${renk}"></i>${ad}</div>`).join('');
  kart(e, 'halkalar', `<div style="display:flex;align-items:center;gap:1.4vh"><i style="width:2.4vh;height:2.4vh;border-radius:50%;background:#5f9c86"></i>Earth (center)</div><div style="display:flex;align-items:center;gap:1.4vh;margin-bottom:.8vh"><i style="width:2.4vh;height:2.4vh;border-radius:50%;background:linear-gradient(90deg,#f4ead2 50%,#15110d 50%);box-shadow:0 0 0 .2vh #cdbb9f"></i>Moon</div><small style="margin:0 0 .8vh">rings, inner to outer</small>${satirlar}<div style="display:flex;align-items:center;gap:1.4vh;opacity:${adim(c.p, 0.948, 0.985).toFixed(2)}"><i style="width:2.4vh;height:2.4vh;border-radius:50%;border:.25vh dashed #f2e6c9;box-sizing:border-box"></i>Date</div>`, 0.14, 0.47, { tur: 'tahmin', opak: adim(c.p, 0.52, 0.6) });
};

const aySayac = (e, c, yil, tur) => {
  e.yazi('sayacAd', 'years of input', { x: 0.055, y: 0.34, hiza: 'sol', sinif: 'kunye' });
  e.yazi('sayacYil', yil.toFixed(1), { x: 0.055, y: 0.44, hiza: 'sol', sinif: 'buyuk', renk: '#f6ead8' });
  e.yazi('sayacAd2', 'Moon wheel turns', { x: 0.055, y: 0.57, hiza: 'sol', sinif: 'kunye' });
  e.yazi('sayacTur', String(Math.round(tur)), { x: 0.055, y: 0.68, hiza: 'sol', sinif: 'buyuk' });
};

const cizelge = (isaret) => {
  const X = (bc) => 40 + (260 - bc) / 220 * 920;
  const ek = (bc, t) => `<line x1="${X(bc)}" y1="92" x2="${X(bc)}" y2="112" stroke="#cdbb9f" stroke-width="3"/><text x="${X(bc)}" y="145" text-anchor="middle" font-size="27" fill="#cdbb9f">${t}</text>`;
  return `<div style="width:76vw"><svg viewBox="0 0 1000 215" style="width:76vw;height:42.8vh;display:block;position:static">
  <line x1="40" y1="102" x2="960" y2="102" stroke="#cdbb9f" stroke-width="3"/>${ek(250, '250 BC')}${ek(200, '200')}${ek(150, '150')}${ek(100, '100')}${ek(50, '50 BC')}
  <rect x="${X(225)}" y="68" width="${X(60) - X(225)}" height="22" rx="11" fill="#f2e6c9" fill-opacity=".18" stroke="#f2e6c9" stroke-width="3" stroke-dasharray="11 8"/>
  <text x="${(X(225) + X(60)) / 2}" y="46" text-anchor="middle" font-size="31" fill="#f6ead8">when it may have been made</text>
  <g opacity="${isaret[0]}"><circle cx="${X(205)}" cy="102" r="11" fill="#ff8c1f"/><text x="${X(205)}" y="188" text-anchor="middle" font-size="27" fill="#ffb55c">205 BC: proposed dial start</text></g>
  <g opacity="${isaret[1]}"><circle cx="${X(60)}" cy="102" r="11" fill="#ff8c1f"/><text x="${X(60) - 20}" y="188" text-anchor="middle" font-size="27" fill="#ffb55c">c. 60 BC: ship sinks</text></g></svg></div>`;
};

export const CEKIM = {
  // ================= 1. kanca
  Hook_0: { cam: [26, 12, 560, 0, -6, 0], g: { yumru: 1 }, sur: -2.4,
    ui: (c, e) => { kunye(e, 'k1900', '1900 · off Antikythera, Greece'); } },
  Hook_1: { cam: [14, 9, 470, 0, -4, 0], g: { yumru: 1 }, sur: -2,
    ui: (c, e) => { kunye(e, 'k1900', '1900 · off Antikythera, Greece'); e.etiket('korozyon', 'corroded bronze', c.yumruNokta(48, 30, 22), { x: 0.8, y: 0.2, katman: 'kanit' }); } },
  Hook_2: { cam: [-9, 6, 345, -4, -4, 8], g: { yumru: 1 }, yumruVur: (c) => yumusak(adim(c.p, 0.62, 0.86)), sur: 1.2,
    ui: (c, e) => { kunye(e, 'k1902', '1902 · museum in Athens'); if (c.p > 0.82) e.etiket('cark', 'gear wheel', c.yumruNokta(-34, 34, 16), { x: 0.16, y: 0.3, katman: 'kanit', sicak: true, opak: adim(c.p, 0.82, 0.9) }); } },
  Hook_3: { cam: [8, 8, 600, 95, -8, 0], g: { yumru: 1 }, sur: 1,
    ui: (c, e) => { baslik(e, 'neydi', 'What was it?', 0.1); secenek(e, c, null, [adim(c.p, 0.15, 0.21), adim(c.p, 0.39, 0.45), adim(c.p, 0.75, 0.81)]); } },
  Hook_4: { cam: [14, 8, 620, 95, -8, 0], g: { yumru: 1 }, sur: 1,
    ui: (c, e) => { baslik(e, 'neydi', 'What was it?', 0.1); secenek(e, c);
      const k = c.t - c.c.son; if (k > 0.1) { const n = 3 - Math.floor((k - 0.1) / 1.05); if (n >= 1) e.yazi('sayim' + n, String(n), { x: 0.14, y: 0.46, sinif: 'buyuk' }); } } },

  // ================= 2. "bilgisayar" iddiası
  Computer_0: { cam: [34, 12, 560, 0, -6, 0], g: { yumru: 1 }, sur: -2,
    ui: (c, e) => { baslik(e, 'iddia', '“The world’s first computer”?', 0.12); } },
  Computer_1: { cam: [22, 10, 600, -60, -6, 0], g: { yumru: 1 }, sur: -1.5,
    ui: (c, e) => { kart(e, 'price', '<b>An Ancient Greek Computer</b><small>Derek de Solla Price · Scientific American · 1959</small>', 0.5, 0.14, { opak: adim(c.p, 0.1, 0.25) }); } },
  Computer_2: { cam: [34, 13, 450, 20, -10, 0], g: { ...YUZ, giris: 1 }, hiz: 0.022, sur: 2,
    ui: (c, e) => { baslik(e, 'program', 'No program to load', 0.12); e.etiket('kol', 'hand crank?', c.kolNokta(), { x: 0.86, y: 0.3, katman: 'tahmin', alt: 'only its socket survives' }); } },
  Computer_3: { cam: [-28, 13, 440, -62, -8, 0], g: { ...YUZ }, hiz: 0.016, sur: 2.5,
    ui: (c, e) => { baslik(e, 'ilk', 'First of its kind? Unknown.', 0.12); kunye(e, 'ilk2', 'fine work suggests earlier devices', 0.21); } },
  Computer_4: { cam: [6, 9, 500, 0, -6, 0], g: { yumru: 1 }, sur: 1.5,
    ui: (c, e) => { baslik(e, 'bulunan', 'What was actually found?', 0.12); } },

  // ================= 3. kalanlar
  Evidence_0: { cam: [0, 14, 700, 0, -18, 0], g: { parcalar: 1 }, parcaSay: (c) => Math.round(82 * adim(c.p, 0.02, 0.42)),
    ui: (c, e) => { e.yazi('say82', `${Math.round(82 * adim(c.p, 0.02, 0.42))} fragments`, { x: 0.045, y: 0.1, hiza: 'sol', sinif: 'orta' }); kunye(e, 'sekil', 'shapes are schematic', 0.18);
      if (c.p > 0.55) kart(e, 'ucte', 'perhaps only <b>⅓</b> survives', 0.76, 0.12, { opak: adim(c.p, 0.55, 0.68) }); } },
  Evidence_1: { cam: [0, 5, 680, 0, -16, 0], g: { sergi: 1 }, sergiVur: (c) => (c.p > 0.41 ? A_PARCASI : []),
    ui: (c, e) => { baslik(e, 'otuz', '30 surviving gear wheels', 0.075);
      if (c.p > 0.42) { kart(e, 'aparca', '<b>27</b> in Fragment A', 0.84, 0.09, { tur: 'secili', opak: adim(c.p, 0.42, 0.5) }); }
      e.yazi('butun', 'drawn whole · many survive only in part', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' });
      if (c.p > 0.72) for (const [ad, h, y] of [['o1', 'B', 0.29], ['q1', 'C', 0.46], ['r1', 'D', 0.61]]) e.etiket('p' + ad, 'Fragment ' + h, c.sergiNokta(ad), { x: 0.925, y, katman: 'kanit', opak: adim(c.p, 0.72, 0.8) }); } },
  Evidence_2: { cam: [32, 14, 850, -24, -16, 7],g: { ...YUZ, kutu: 1 }, hiz: 0.012, sur: -2,
    ui: (c, e) => { baslik(e, 'kutu', 'About the size of a shoebox', 0.1); e.etiket('boy', '≈ 31.5 cm', c.dunya(95, 60, 41), { x: 0.2, y: 0.4, katman: 'kurgu', opak: adim(c.p, 0.35, 0.5) }); e.etiket('en', '≈ 19 cm', c.dunya(20, 157, 41), { x: 0.74, y: 0.13, katman: 'kurgu', opak: adim(c.p, 0.35, 0.5) }); e.etiket('der', '≈ 10 cm', c.dunya(95, -157, -9), { x: 0.74, y: 0.6, katman: 'kurgu', opak: adim(c.p, 0.35, 0.5) }); kunye(e, 'belirsiz', 'original size is uncertain', 0.19); } },
  Evidence_3: { cam: [0, 6, 470, 0, -4, 0], g: { yumru: 1, disli: 1 }, tara: (c) => yumusak(adim(c.p, 0.12, 0.72)), yumruKucuk: 0, sol: false,
    ui: (c, e) => { kunye(e, 'ct', '2005 · 3D X-ray scan');
      const y = [['ΚΟΣΜΟΥ', 'of the cosmos', 0.14, 0.3], ['ΝΕΜΕΑ', 'Nemea (games)', 0.84, 0.24], ['ΥΞΒ', 'the number 462', 0.14, 0.62]];
      y.forEach(([g, t, x, yy], i) => { const o = adim(c.p, 0.62 + i * 0.1, 0.7 + i * 0.1); if (o > 0) kart(e, 'yazi' + i, `<b>${g}</b><small>${t}</small>`, x, yy, { opak: o }); });
      e.yazi('tipo', 'words read from the inscriptions · inside view is schematic', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },
  Evidence_4: { cam: [-6, 4, 150, KONUM.l[0] + 2, KONUM.l[1], -12], g: { disli: 1 }, sol: true, net: ['l2'], vur: ['l2'], p: { d2: 0.0, e3: 0.0, e4: 0.0, b1: 0.0, b2: 0.0, c1: 0, c2: 0, d1: 0, l1: 0, m1: 0.12 },
    sayDis: (c) => ({ ad: 'l2', n: Math.round(53 * yumusak(adim(c.p, 0.15, 0.8))) }),
    ui: (c, e) => { baslik(e, 'say', 'Counting teeth', 0.1); e.yazi('sayi', String(Math.round(53 * yumusak(adim(c.p, 0.15, 0.8)))), { x: 0.14, y: 0.42, sinif: 'buyuk' }); e.yazi('saydis', 'teeth · fitted total', { x: 0.14, y: 0.55, sinif: 'kunye' }); e.yazi('sayNot', 'damaged wheel, drawn whole · bright dots: a surviving sector<br>(size and place schematic) · blue dots: the fitted rest', { x: 0.045, y: 0.785, hiza: 'sol', sinif: 'not dip' }); } },
  Evidence_5: { cam: [-30, 12, 430, 0, -6, 0], g: { ...YUZ }, hiz: 0.014, sur: 2,
    ui: (c, e) => { baslik(e, 'renk', 'Watch the colors', 0.1); e.yazi('sema', 'our drawing: simplified · dark marks show turning', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); e.etiket('kanit', 'solid bronze = survives', c.nokta('b1', [-40, 40, 2]), { x: 0.17, y: 0.3, katman: 'kanit', sicak: true }); } },
  Evidence_6: { cam: [-27, 11, 700, 0, -8, -4], g: { ...YUZ, arka: 1, on: 1, gezegen: 1 }, hiz: 0.012, sur: 1.2, p: { onLevha: 0, ayIbre: 0, gunesIbre: 0, delikler: 0 }, gezDisliYok: true,
    ui: (c, e) => { baslik(e, 'renk', 'Watch the colors', 0.1);
      e.etiket('kanit', 'solid = survives', c.nokta('b1', [-45, -30, 2]), { x: 0.18, y: 0.62, katman: 'kanit' });
      e.etiket('kurgu', 'pale = reconstruction', c.dunya(-70, 120, -38), { x: 0.19, y: 0.28, katman: 'kurgu', opak: adim(c.p, 0.05, 0.2) });
      e.etiket('tahmin', 'dashed = guess or debate', c.dunya(39.6, 39.6, 18.4), { x: 0.78, y: 0.22, katman: 'tahmin', opak: adim(c.p, 0.46, 0.56) }); } },

  // ================= 4. dişli fikri
  Gears_0: { cam: [0, 8, 400, -52, -8, 0], g: { ders: 1 }, ders: (c) => ({ giris: 0.12 * c.tk }),
    ui: (c, e) => { baslik(e, 'ders', 'The one trick', 0.1); e.etiket('z20', '20 teeth', c.ders(-132, 36, 4), { x: 0.15, y: 0.28, katman: 'cizim', opak: adim(c.p, 0.52, 0.6) }); e.etiket('z40', '40 teeth', c.ders(-34, 66, 4), { x: 0.66, y: 0.2, katman: 'cizim', opak: adim(c.p, 0.85, 0.92) }); } },
  Gears_1: { cam: [-8, 6, 215, -98, 4, 0], g: { ders: 1 }, ders: (c) => ({ giris: 0.12 * c.once + 0.06 * c.tk, parilti: 0.5 + 0.5 * Math.sin(c.tk * 9) }),
    ui: (c, e) => { baslik(e, 'bir', 'One tooth pushes one tooth', 0.1); } },
  Gears_2: { cam: [0, 8, 400, -52, -8, 0], g: { ders: 1 }, ders: (c) => ({ giris: c.dersBas + 2 * yumusak(adim(c.p, 0.08, 0.9)) }),
    ui: (c, e) => { const k = 2 * yumusak(adim(c.p, 0.08, 0.9)); e.yazi('kucukAd', 'small wheel', { x: 0.17, y: 0.19, sinif: 'kunye' }); e.yazi('kucukSay', k.toFixed(1) + ' turns', { x: 0.17, y: 0.27, sinif: 'orta' }); e.yazi('buyukAd', 'big wheel', { x: 0.73, y: 0.12, sinif: 'kunye' }); e.yazi('buyukSay', (k / 2).toFixed(1) + (k / 2 === 1 ? ' turn' : ' turns'), { x: 0.73, y: 0.2, sinif: 'orta' }); } },
  Gears_3: { cam: [-24, 18, 520, 12, -6, 0], g: { ders: 1 }, ders: (c) => ({ giris: c.dersBas + 2.2 * c.tk / Math.max(1, c.uzun), zincir: yumusak(adim(c.p, 0.05, 0.35)) }),
    ui: (c, e) => { baslik(e, 'zincir', 'Chain them: ratios multiply', 0.1); kart(e, 'carpim', '½ × ½ = <b>¼</b>', 0.76, 0.11, { opak: adim(c.p, 0.58, 0.68) }); e.yazi('carpimAlt', 'last wheel: one turn for four of the first', { x: 0.76, y: 0.2, sinif: 'not', opak: adim(c.p, 0.72, 0.82) }); } },
  Gears_4: { cam: [-10, 12, 520, 12, -6, 0], g: { ders: 1 }, ders: (c) => ({ giris: c.dersBas + 0.2 * c.tk, zincir: 1 }),
    ui: (c, e) => { baslik(e, 'hesap', 'Count the teeth,<br>and you know the calculation', 0.14); } },
  Gears_5: { cam: [0, 4, 400, 0, -4, 0], g: { kirik: 1 }, kirik: (c) => ({ otur: yumusak(adim(c.p, 0.2, 0.85)) }),
    ui: (c, e) => { baslik(e, 'kirik', 'A broken wheel', 0.1); e.etiket('kalanYay', 'teeth that remain', c.dunya(-30, 78, 4), { x: 0.18, y: 0.3, katman: 'cizim' }); e.etiket('uyanCember', 'even spacing, fitted', c.dunya(83, -24, 4), { x: 0.82, y: 0.3, katman: 'cizim', opak: adim(c.p, 0.3, 0.42) }); e.etiket('tahminKalan', 'estimated rest', c.dunya(-45, -66, 0), { x: 0.18, y: 0.66, katman: 'cizim', opak: adim(c.p, 0.78, 0.86) }); } },

  // ================= 5. Ay zinciri
  Moon_0: { cam: [8, 6, 440, -20, -2, 0], g: { ...YUZ }, hiz: 0.06, sol: true, net: ['b1'], vur: ['b1'],
    ui: (c, e) => { kunye(e, 'gercek', 'back to the mechanism'); e.yazi('sema', 'our drawing: simplified · dark marks show turning', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); e.etiket('anacark', 'main wheel', c.nokta('b1', [0, 0, 2], [-45, 38]), { x: 0.17, y: 0.28, katman: 'kanit', sicak: true, alt: '1 turn = 1 year (as read today)' }); } },
  Moon_1: { cam: [42, 15, 330, 2, 10, -26], g: { disli: 1, mil: 0.8 }, hiz: 0.006, patlat: 0.8, sol: true, net: AY, sur: -1.2,
    p: { mil_b: 0, b1: 0.12, e3: 0.14, e4: 0.14, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, a1: 0, r1: 0, q1: 0, saplama: 0, m1: 0.3, m2: 0, n1: 0, n3: 0, o1: 0, m3: 0.2, l2: 0.3, l1: 0.3 },
    vur: (c) => { const a = [['b2', 0.18], ['c1', 0.33], ['c2', 0.48], ['d1', 0.57], ['d2', 0.72], ['e2', 0.87]]; const son = a.filter(([, p]) => c.p >= p).map(([g]) => g); return son.slice(-2); },
    ui: (c, e) => { baslik(e, 'yol', 'One path through the gears', 0.085); e.yazi('tahminiSayi', 'some tooth counts are best estimates', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); 
      [['b2', '64', 0.14, 0.5, 0.18, 180], ['c1', '38', 0.2, 0.28, 0.33, 140], ['c2', '48', 0.4, 0.17, 0.48, 100], ['d1', '24', 0.72, 0.14, 0.57, 80], ['d2', '127', 0.85, 0.34, 0.72, 15], ['e2', '32', 0.72, 0.69, 0.87, -60]].forEach(([g, z, x, y, p, a]) => { if (c.p >= p - 0.02) e.etiket('d' + g, z + ' teeth', c.parcaKenar(g, a), { x, y, katman: 'kanit', opak: adim(c.p, p - 0.02, p + 0.05), sicak: c.vur.includes(g) }); }); } },
  Moon_2: { cam: [6, 5, 560, -50, -8, 0], g: { ...YUZ }, ilerle: 19, bas: 0.06, son: 0.84, sol: true, net: AY, vur: ['e2', 'b3'],
    ui: (c, e) => { kunye(e, 'carp', '64/38 × 48/24 × 127/32 = 254/19'); aySayac(e, c, c.ilerleme, Math.abs(c.ayTur)); e.yazi('hizli', 'fast-forward', { x: 0.055, y: 0.79, hiza: 'sol', sinif: 'not' }); } },
  Moon_3: { cam: [0, 0, 460, -32, -2, 14], g: { on: 1 }, hiz: 0.012, p: { delikler: 0, gunesIbre: 0 },
    ui: (c, e) => { kunye(e, 'gok', 'Moon pointer on the zodiac dial'); aySayac(e, c, 19, 254); e.etiket('ayib', 'Moon pointer', c.nokta('ayIbre', [34, 0, 1]), { x: 0.87, y: 0.15, katman: 'kurgu', sicak: true }); e.etiket('zod', 'zodiac scale', c.dunya(49, -47, 18), { x: 0.87, y: 0.42, katman: 'kanit', alt: 'about a quarter survives' }); }, vur: ['ayIbre'] },
  Moon_4: { cam: [10, 6, 250, KONUM.d[0], KONUM.d[1] - 6, -10], g: { disli: 1, mil: 0.7 }, hiz: 0.004, sol: true, net: ['d2'], vur: ['d2'], p: { b1: 0.06, b2: 0.25, c1: 0.25, l1: 0, c2: 0.3, d1: 0.3, m1: 0, l2: 0, e3: 0, e4: 0, a1: 0, saplama: 0, m2: 0, n1: 0, n3: 0, o1: 0, m3: 0, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0 },
    ui: (c, e) => { baslik(e, 'yuzyirmi', 'Why 127 teeth?', 0.1); e.etiket('d127', '127 teeth', c.nokta('d2', [-20, -18, 1]), { x: 0.17, y: 0.5, katman: 'kanit', sicak: true }); kart(e, 'iki', '127 × 2 = <b>254</b>', 0.8, 0.28, { opak: adim(c.p, 0.4, 0.55) }); } },

  // ================= 6. pim ve yuva
  Wobble_0: { cam: [0, 0, 460, -32, -2, 14], g: { on: 1 }, hiz: 0.02, vur: ['ayIbre'], p: { delikler: 0, gunesIbre: 0 },
    ui: (c, e) => { baslik(e, 'duzensiz', 'The Moon’s speed changes', 0.1); c.hizGosterge(e, 0.045, 0.45); } },
  Wobble_1: { cam: (c) => [146, 17, 150, c.k[0], c.k[1], -20], ayir: 5, g: { disli: 1, pimyuva: 1 }, hiz: 0.016, sol: true, net: ['k1', 'k2'], vur: ['k2'],
    p: { b1: 0, e1: 0.0, e6: 0.12, e5: 0.18, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, e4: 0.12, m1: 0, l2: 0, m3: 0 },
    ui: (c, e) => { baslik(e, 'iki50', 'Two wheels, 50 teeth each', 0.09); e.yazi('tahminiSayi', 'some tooth counts are best estimates', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' });  e.etiket('ust', '50 teeth', c.parcaYon('k2', 10.5, 2.6), { x: 0.2, y: 0.34, katman: 'kanit', sicak: true }); e.etiket('alt', '50 teeth', c.parcaYon('k1', 10.5, -0.6), { x: 0.2, y: 0.62, katman: 'kanit' }); kunye(e, 'arkadan', 'seen from the back', 0.17); } },
  Wobble_2: { cam: (c) => [153, 19, 108, c.k[0], c.k[1], -21], ayir: 5, g: { disli: 1, pimyuva: 1 }, hiz: 0.012, sol: true, net: ['k1', 'k2', 'pim'], vur: ['pim'],
    p: { b1: 0, e1: 0, e6: 0, e5: 0.1, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, e4: 0.1, m1: 0, l2: 0, m3: 0 },
    ui: (c, e) => { baslik(e, 'pimyuva', 'Pin and slot', 0.09); e.etiket('pimE', 'pin', c.nokta('pim', [0, 0, -2]), { x: 0.17, y: 0.36, katman: 'kanit', sicak: true, alt: 'on one wheel' }); e.etiket('yuvaE', 'slot', c.yuvaNokta(11.6), { x: 0.82, y: 0.3, katman: 'kanit', alt: 'in the other' }); } },
  Wobble_3: { cam: (c) => [180, 0, 88, c.k[0], c.k[1], -19], g: { disli: 1, pimyuva: 1 }, hiz: 0.012, sol: true, net: ['k1', 'k2', 'pim'], vur: ['pim'], eksen: true,
    p: { b1: 0, e1: 0, e6: 0, e5: 0.08, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, e4: 0.08, m1: 0, l2: 0, m3: 0 },
    ui: (c, e) => { baslik(e, 'merkez', 'Two centers, ≈ 1.1 mm apart', 0.09); e.etiket('m1e', 'center: pin wheel', c.eksenNokta(0), { x: 0.2, y: 0.62, katman: 'cizim' }); e.etiket('m2e', 'center: slot wheel', c.eksenNokta(1), { x: 0.2, y: 0.32, katman: 'cizim' }); c.mesafeGosterge(e, 0.84, 0.3); } },
  Wobble_4: { cam: (c) => [158, 14, 135, c.k[0], c.k[1], -20], ayir: 3, g: { disli: 1, pimyuva: 1 }, hiz: 0.016, sol: true, net: ['k1', 'k2', 'pim'], vur: ['k2'],
    p: { b1: 0, e1: 0, e6: 0, e5: 0.1, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, e4: 0.1, m1: 0, l2: 0, m3: 0 },
    ui: (c, e) => { baslik(e, 'onde', 'Ahead, then behind', 0.09); c.farkGosterge(e, 0.045, 0.42); } },
  Wobble_5: { cam: [180, 6, 330, KONUM.e[0] + 4, KONUM.e[1], -14], g: { disli: 1, pimyuva: 1 }, ilerle: 8.8826, bas: 0.1, son: 0.95, sol: true, net: ['e3', 'k1', 'k2'], vur: ['e3'],
    p: { b1: 0, e1: 0, e6: 0, e5: 0.15, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, m1: 0.2, l2: 0.2, pim: 0 },
    ui: (c, e) => { baslik(e, 'tasiyici', 'Carried by a much bigger wheel', 0.09); e.yazi('dokuzAd', 'years', { x: 0.1, y: 0.37, sinif: 'kunye' }); e.yazi('dokuz', c.ilerleme.toFixed(1), { x: 0.1, y: 0.48, sinif: 'buyuk' }); e.yazi('dokuzAlt', 'one turn ≈ 9 years', { x: 0.045, y: 0.62, hiza: 'sol', sinif: 'not' }); e.etiket('e3e', 'carrier wheel', c.nokta('e3', [46, 0, -1]), { x: 0.83, y: 0.22, katman: 'kanit', sicak: true }); } },
  Wobble_6: { cam: [0, 0, 430, -28, -2, 14], g: { on: 1 }, ilerle: 8.8826, bas: 0.12, son: 0.95, p: { ayIbre: 0, gunesIbre: 0, delikler: 0 }, enHizli: true,
    ui: (c, e) => { baslik(e, 'kayar', 'The fast spot moves', 0.09); e.etiket('hizliN', 'Moon moves fastest here', c.enHizliNokta(), { x: 0.86, y: 0.17, katman: 'kurgu', sicak: true }); e.yazi('yil6Ad', 'years', { x: 0.1, y: 0.37, sinif: 'kunye' }); e.yazi('yil6', c.ilerleme.toFixed(1), { x: 0.1, y: 0.48, sinif: 'buyuk' }); } },
  Wobble_7: { cam: (c) => [166, 10, 215, c.k[0] - 12, c.k[1], -18], g: { disli: 1, pimyuva: 1 }, hiz: 0.014, sol: true, net: ['k1', 'k2', 'pim', 'e3'], vur: ['pim'],
    p: { b1: 0, f1: 0, f2: 0, g1: 0, g2: 0, h1: 0, h2: 0, i1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, m1: 0, l2: 0 },
    ui: (c, e) => { kart(e, 'hipp', 'A Moon theory linked to <b>Hipparchus</b><small>2nd century BC · argued in a 2006 study<br>he was not the first to use circle models</small>', 0.36, 0.14, { opak: adim(c.p, 0.15, 0.3) }); } },

  // ================= 7. arka yüz: takvim
  Calendar_0: { cam: [180, 2, 640, 0, -2, -36], g: { arka: 1 }, p: { arkaLevha: 0 }, hiz: 0.35, vur: ['metonikIbre'], sol: true, net: ['metonik_r', 'metonik_k', 'metonikIbre'],
    ui: (c, e) => { kunye(e, 'arkaK', 'the back face'); e.etiket('sarm', '235 lunar months', c.sarmalNokta('n', 4.375), { x: 0.19, y: 0.25, katman: 'kurgu', sicak: true, alt: '19 years · 5 turns', opak: adim(c.p, 0.34, 0.44) }); e.etiket('kalanK', 'surviving part', c.sarmalNokta('n', 3.875), { x: 0.82, y: 0.45, katman: 'kanit', opak: adim(c.p, 0.52, 0.64) }); } },
  Calendar_1: { cam: [180, 4, 300, KONUM.n[0], KONUM.n[1] - 6, -38], g: { arka: 1 }, hiz: 1.25, vur: ['metonikIbre'], sol: true, net: ['metonik_r', 'metonik_k', 'metonikIbre', 'oyunKadrani', 'oyunIbre'], p: { arkaLevha: 0, sarosIbre: 0, saros_r: 0, saros_k: 0 },
    ui: (c, e) => { baslik(e, 'surgu', 'A pointer with a sliding pin', 0.09); e.etiket('surguE', 'sliding pin', c.surguNokta(), { x: 0.17, y: 0.46, katman: 'kanit', sicak: true, alt: 'follows the groove' }); } },
  Calendar_2: { cam: [172, 6, 330, KONUM.n[0], KONUM.n[1] - 8, -38], g: { arka: 1 }, hiz: 0.5, sol: true, net: ['metonik_k'], vur: ['metonik_k'], p: { arkaLevha: 0, sarosIbre: 0, saros_r: 0, saros_k: 0 },
    ui: (c, e) => { kart(e, 'korint', '<b>ΦΟΙΝΙΚΑΙΟΣ</b><small>Phoinikaios · first month of this calendar</small>', 0.25, 0.16, { opak: adim(c.p, 0.15, 0.3) }); kunye(e, 'korintK', 'Corinthian family of calendars', 0.3); } },
  Calendar_3: { cam: [180, 0, 150, KONUM.o[0], KONUM.o[1], -38], g: { arka: 1 }, durak: { kadran: 'oyun', bas: 0.08, enAz: 3, hedef: [[0.86, 323]] }, sol: true, net: ['oyunKadrani', 'oyunIbre'], vur: ['oyunIbre'], p: { arkaLevha: 0, metonikIbre: 0 },
    ui: (c, e) => { baslik(e, 'oyun', 'A four-year games dial', 0.09);
      [['1', 'Isthmia · Olympia', -37, 0.66, 0.76], ['2', 'Nemea · Naa', 53, 0.8, 0.3], ['3', 'Isthmia · Pythia', 143, 0.2, 0.3], ['4', 'Nemea · Halieia', 233, 0.2, 0.66]].forEach(([n, t, a, x, y]) => e.etiket('yil' + n, `year ${n}`, c.oyunNokta(a), { x, y, katman: 'kanit', alt: t, sicak: c.oyunYil === Number(n) })); } },

  // ================= 8. tutulmalar
  Eclipse_0: { cam: [180, 3, 380, 0, -66, -38], g: { arka: 1 }, ilerle: 18.03, bas: 0.08, son: 0.94, sol: true, net: ['saros_r', 'saros_k', 'sarosIbre'], vur: ['sarosIbre'], p: { arkaLevha: 0, metonikIbre: 0, metonik_r: 0.25, metonik_k: 0.25, oyunIbre: 0 },
    ui: (c, e) => { baslik(e, 'saros', 'The eclipse spiral', 0.09); kart(e, 'sarosK', '<b>223</b> months<small>about 18 years and 11 days</small>', 0.83, 0.2); e.yazi('ay223', `month ${Math.min(223, Math.floor(c.ilerleme / 18.03 * 223) + 1)}`, { x: 0.14, y: 0.45, sinif: 'orta' }); } },
  Eclipse_1: { cam: [168, 8, 215, -38, -76, -38], g: { arka: 1 }, hiz: 0.12, sol: true, net: ['saros_k'], vur: ['saros_k'], p: { arkaLevha: 0, metonikIbre: 0, metonik_r: 0, metonik_k: 0, oyunIbre: 0, oyunKadrani: 0, sarosIbre: 0 },
    ui: (c, e) => { kart(e, 'glif', '<b>Σ</b>&nbsp; Moon eclipse possible<br><b>Η</b>&nbsp; Sun eclipse possible<br>and a predicted hour', 0.27, 0.27, { opak: adim(c.p, 0.1, 0.25) }); e.yazi('glifAlt', 'the marks, simplified', { x: 0.27, y: 0.45, sinif: 'not', opak: adim(c.p, 0.2, 0.35) }); } },
  Eclipse_2: { cam: [180, 5, 380, KONUM.e[0], KONUM.e[1] - 8, -16], g: { disli: 1, pimyuva: 1 }, hiz: 0.03, sol: true, net: ['e3', 'k1', 'k2'], vur: ['e3'],
    p: { b1: 0, m2: 0, n1: 0, n3: 0, o1: 0, a1: 0, r1: 0, q1: 0, f1: 0.25, f2: 0.25, g1: 0.25, g2: 0, h1: 0, h2: 0, i1: 0, m1: 0.25, l2: 0.25 },
    ui: (c, e) => { baslik(e, 'ikiis', 'One wheel, two jobs', 0.09); e.etiket('e3d', '223 teeth', c.nokta('e3', [-50, 0, -1]), { x: 0.82, y: 0.46, katman: 'kanit', sicak: true, alt: 'best estimate', opak: adim(c.p, 0.5, 0.58) }); e.etiket('is1', 'job 1: carries pin and slot', c.nokta('k2', [0, 0, -1]), { x: 0.22, y: 0.3, katman: 'kanit', opak: adim(c.p, 0.15, 0.25) }); e.etiket('is2', 'job 2: drives eclipse dial', c.nokta('f1', [0, 0, -1]), { x: 0.2, y: 0.68, katman: 'kanit', opak: adim(c.p, 0.78, 0.86) }); } },
  Eclipse_3: { cam: [180, 3, 420, 0, -64, -38], g: { arka: 1 }, hiz: 0.9, sol: true, net: ['saros_r', 'saros_k', 'sarosIbre', 'exeKadrani', 'exeIbre'], p: { arkaLevha: 0, metonikIbre: 0, metonik_r: 0.2, metonik_k: 0.2, oyunIbre: 0 },
    ui: (c, e) => { kart(e, 'gun', '223 months = 6,585<b> ⅓</b> days', 0.19, 0.16, { opak: adim(c.p, 0.1, 0.25) }); e.yazi('sekiz', 'the extra ⅓ day is about 8 hours', { x: 0.19, y: 0.27, sinif: 'not', opak: adim(c.p, 0.45, 0.6) }); } },
  Eclipse_4: { cam: [180, 0, 135, KONUM.i[0], KONUM.i[1], -38], g: { arka: 1 }, durak: { kadran: 'exe', bas: 0.08, enAz: 0, hedef: [[0.46, 60], [0.54, 60], [0.64, 300], [0.72, 300], [0.84, 180]] }, sol: true, net: ['exeKadrani', 'exeIbre'], vur: ['exeIbre'], p: { arkaLevha: 0, metonikIbre: 0, sarosIbre: 0, saros_r: 0.18, saros_k: 0.18, oyunIbre: 0, metonik_r: 0, metonik_k: 0 },
    ui: (c, e) => { baslik(e, 'exe', 'The three-part dial', 0.09); e.yazi('exeNot', 'drawn whole · most of this dial survives', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' });
      e.etiket('s0', '+ 0 hours', c.exeNokta(0), { x: 0.82, y: 0.34, katman: 'kanit', sicak: c.exeDilim === 0, alt: 'blank sector' });
      e.etiket('s8', '+ 8 hours', c.exeNokta(-120), { x: 0.5, y: 0.76, katman: 'kanit', sicak: c.exeDilim === 1, alt: 'marked 8' });
      e.etiket('s16', '+ 16 hours', c.exeNokta(120), { x: 0.18, y: 0.34, katman: 'kanit', sicak: c.exeDilim === 2, alt: 'marked 16' }); } },

  // ================= 9. gezegenler: öneri
  Planets_0: { cam: [0, 0, 420, 0, -2, 16], g: { on: 1 }, hiz: 0.01, p: { ayIbre: 0.35, gunesIbre: 0.35, delikler: 0 },
    ui: (c, e) => { kunye(e, 'onyazi', 'writing from the front cover'); kart(e, 'ven', '<b>ΥΞΒ</b> = 462<small>years · Venus section</small>', 0.16, 0.28, { opak: adim(c.p, 0.38, 0.5) }); kart(e, 'sat', '<b>ΥΜΒ</b> = 442<small>years · Saturn section</small>', 0.84, 0.28, { opak: adim(c.p, 0.68, 0.8) }); } },
  Planets_1: { cam: [34, 20, 430, 0, -6, 6], g: { disli: 1, gezegen: 1 }, hiz: 0.012, sol: true, net: ['b1', 'direk_0', 'direk_1', 'direk_2'], vur: ['direk_0', 'direk_1', 'direk_2'], gezegenYok: true, sur: -1.5,
    ui: (c, e) => { baslik(e, 'kayip', 'The planet gearing is mostly lost', 0.09); e.etiket('direk', 'stubs of pillars', c.nokta('direk_1', [0, 0, 4]), { x: 0.17, y: 0.3, katman: 'kanit', sicak: true, alt: 'something sat here' }); } },
  Planets_2: { cam: [-18, 14, 420, 0, 2, 18], g: { disli: 0.3, on: 0.55, gezegen: 1 }, hiz: 0.16, p: { delikler: 0, ayIbre: 1, gunesIbre: 0, onLevha: 0 }, halkaSira: true, gezDisliYok: true, sur: 1.5,
    ui: (c, e) => { kunye(e, 'ucl', '2021 proposal · University College London');
      halkaListesi(e, c); } },
  Planets_3: { cam: [-12, 16, 330, -4, 0, 8], g: { disli: 1, gezegen: 1 }, hiz: 0.035, sol: true, net: ['b1', 'r1'], vur: ['r1'], halkaYok: true, sur: 2,
    ui: (c, e) => { baslik(e, 'venus', 'Proposed Venus gears', 0.09); e.etiket('r63', '63 teeth', c.nokta('r1', [0, 0, 1]), { x: 0.17, y: 0.3, katman: 'kanit', sicak: true, alt: 'wheel survives · role proposed<br>place schematic', opak: adim(c.p, 0.62, 0.72) }); e.etiket('oneri', 'proposed gears', c.nokta('gz_venus_1', [0, 6, 0]), { x: 0.82, y: 0.25, katman: 'tahmin' }); } },
  Planets_4: { cam: [48, 14, 440, -20, -4, 4], plaka: true, g: { disli: 1, mil: 0.5, on: 0.6, gezegen: 1 }, hiz: 0.03, sur: -3, p: { onLevha: 0, delikler: 0 },
    ui: (c, e) => { baslik(e, 'oneri', 'A proposal, not a copy', 0.09); kart(e, 'wright', '<b>Michael Wright</b><small>earlier working model · 2002<br>planets built a different way<br>(picture: the 2021 proposal)</small>', 0.17, 0.24, { opak: adim(c.p, 0.4, 0.55) }); } },
  Planets_5: { cam: (c) => [-52 + 104 * yumusak(adim(c.tk, 0, c.uzun)), 14, 690 - 80 * yumusak(adim(c.tk, 0, c.uzun * 0.6)), 0, -22, -6], g: { ...YUZ, arka: 1, on: 1, gezegen: 1, giris: 1 }, hiz: 0.08, p: { onLevha: 0, arkaLevha: 0 },
    patlat: (c) => 0.85 * (1 - yumusak(adim(c.tk, 1.5, c.uzun - 1.2))),
    ui: (c, e) => { e.yazi('birlikte', 'all together', { x: 0.045, y: 0.09, hiza: 'sol', sinif: 'kunye' }); e.yazi('eksikDisli', 'of the proposed planet gears, only Venus and Mercury are drawn', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },

  // ================= 10. tartışmalar
  Debate_0: { cam: [6, 2, 44, TEMAS[0], TEMAS[1], -3], g: { disli: 1 }, hiz: 0.004, sol: true, net: ['b2', 'l1'], p: { b1: 0, l2: 0, m1: 0, c2: 0, d1: 0, d2: 0, e3: 0, e4: 0 },
    ui: (c, e) => { kart(e, 'donerMi', 'Could it turn smoothly?', 0.22, 0.12); e.etiket('ucgen', 'triangular teeth', c.disUcu(), { x: 0.19, y: 0.34, katman: 'kanit', sicak: true, alt: 'we draw them even; measured today, they are not' }); e.yazi('bicim', '2025 preprint: tooth shape alone has a tiny effect', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },
  Debate_1: { cam: [0, 8, 520, -40, -6, 0], g: { sim: 1 }, sim: (c) => ({ aci: 0.55 * c.tk }),
    ui: (c, e) => { kart(e, 'sim', 'Simulation with measured tooth errors<small>Szigety &amp; Arenas · 2025 · preprint</small>', 0.32, 0.13, { opak: adim(c.p, 0.1, 0.25) }); e.yazi('abarti', 'sketch: errors exaggerated', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },
  Debate_2: { cam: [0, 8, 520, -40, -6, 0], g: { sim: 1 }, sim: (c) => { const dur = c.uzun * 0.46; const a = c.once * 0.55 + 0.55 * Math.min(c.tk, dur); const s = adim(c.tk, dur, dur + 0.2); return { aci: a + s * 0.012 * Math.sin(c.tk * 38), sikisti: s }; },
    ui: (c, e) => { kart(e, 'jam', '<b>9 in 10</b> runs jammed<small>30 simulated runs with those errors</small>', 0.32, 0.15, { tur: 'secili', opak: adim(c.p, 0.58, 0.68) }); e.yazi('abarti', 'sketch: errors exaggerated', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },
  Debate_3: { cam: [-14, 6, 330, -3, -3, 8], g: { yumru: 1 }, sur: 1.2,
    ui: (c, e) => { baslik(e, 'uyari', 'The authors’ own caution', 0.09); e.etiket('kor', 'corrosion', c.yumruNokta(-52, 36, 20), { x: 0.17, y: 0.34, katman: 'kanit', alt: 'may have deformed the gears', opak: adim(c.p, 0.25, 0.4) }); kart(e, 'olcum', 'scan limits<small>tooth tips are hard to measure</small>', 0.82, 0.2, { opak: adim(c.p, 0.38, 0.5) }); } },
  Debate_4: { cam: [24, 12, 440, -10, -4, 0], g: { ...YUZ }, hiz: 0.01, sur: 2,
    ui: (c, e) => { baslik(e, 'acik', 'How well did it run when new?', 0.1); kart(e, 'acikK', '<b>open question</b>', 0.18, 0.27, { opak: adim(c.p, 0.7, 0.8) }); } },
  Debate_5: { cam: [-4, 6, 190, 44, -52, 17], g: { on: 1 }, p: { ayIbre: 0, gunesIbre: 0 }, vur: ['delikler'],
    ui: (c, e) => { baslik(e, 'halka', 'The holes under one ring', 0.09); e.etiket('delikE', 'row of peg holes', c.dunya(60, -48, 19), { x: 0.47, y: 0.22, katman: 'kanit', sicak: true, alt: 'only part survives' }); kart(e, 'g365', '<b>365</b>&nbsp; Egyptian calendar<small>Egyptian month names · 12 × 30 days + 5</small>', 0.22, 0.39, { opak: adim(c.p, 0.12, 0.22), tur: 'tahmin' }); kart(e, 'g354', '<b>≈ 354–355</b>&nbsp; holes<small>recent counts · lunar year ≈ 354 days</small>', 0.22, 0.56, { opak: adim(c.p, 0.52, 0.62), tur: 'tahmin' }); e.yazi('tik', 'ring ticks drawn for the 365 reading', { x: 0.045, y: 0.8, hiza: 'sol', sinif: 'not dip' }); } },
  Debate_6: { cam: [0, 5, 680, 0, -16, 0], g: { yumru: 0.001 }, bos: true,
    ui: (c, e) => { baslik(e, 'yas', 'How old is it?', 0.12); e.yazi('cizelge', cizelge([adim(c.p, 0.36, 0.46), adim(c.p, 0.64, 0.74)]), { x: 0.5, y: 0.43, sinif: 'not' }); } },
  Debate_7: { cam: [-24, 12, 470, -52, -4, 0], g: { ...YUZ }, hiz: 0.01, sur: -2,
    ui: (c, e) => { kart(e, 'kim', 'Maker: <b>unknown</b>', 0.22, 0.16); kart(e, 'arsimet', 'Archimedes? Died <b>212 BC</b><small>2008 study: this kind of Moon model came later,<br>but his workshop may have carried on</small>', 0.25, 0.33, { opak: adim(c.p, 0.26, 0.36) }); } },

  // ================= 11. kapanış
  Close_0: { cam: [-26, 12, 720, 80, -6, -6], g: { ...YUZ, arka: 1, on: 1, giris: 1 }, hiz: 0.03, sur: 2, p: { onLevha: 0, arkaLevha: 0 },
    ui: (c, e) => { baslik(e, 'senin', 'Your guess?', 0.1); secenek(e, c, c.p > 0.56 ? 'C' : null); } },
  Close_1: { cam: [24, 11, 650, 0, -18, -6], g: { ...YUZ, arka: 1, on: 1, giris: 1 }, hiz: 0.045, sur: 2.5, p: { onLevha: 0, arkaLevha: 0 },
    ui: (c, e) => { e.yazi('gok', 'one input · many answers', { x: 0.045, y: 0.1, hiza: 'sol', sinif: 'kunye', opak: adim(c.p, 0.22, 0.34) }); e.etiket('kol2', 'hand crank?', c.kolNokta(), { x: 0.87, y: 0.25, katman: 'tahmin' }); } },
  Close_2: { cam: [30, 12, 560, 0, 16, 0], g: { ...YUZ, on: 1, gezegen: 1 }, hiz: 0.025, sur: 3, p: { onLevha: 0 },
    ui: (c, e) => { e.yazi('ana', 'Ideas about the heavens,<br>turned into teeth you can count.', { x: 0.5, y: 0.13, sinif: 'orta', opak: adim(c.p, 0.1, 0.35) }); } },
  Close_3: { cam: [-20, 12, 520, 0, -6, 4], g: { ...YUZ, on: 0.6, gezegen: 1 }, hiz: 0.02, sur: 2, p: { onLevha: 0 },
    ui: (c, e) => { baslik(e, 'soru', 'One missing piece. Which?', 0.1); kart(e, 's1', 'the <b>planet gears</b>', 0.19, 0.4, { tur: 'tahmin', opak: adim(c.p, 0.57, 0.65) }); kart(e, 's2', 'the <b>maker’s name</b>', 0.81, 0.4, { tur: 'tahmin', opak: adim(c.p, 0.8, 0.88) }); } },
  Close_4: { cam: [24, 12, 700, 0, -4, 0], g: { vinc: 1 }, sur: -3,
    ui: (c, e) => { kunye(e, 'sonraki', 'next video', 0.09); baslik(e, 'sonrakiB', 'How did Romans lift<br>huge stones?', 0.2); } },
};

// ================= kapak adayları (?kapak=1..3): tek odak, en çok 3 kelime, sağ alt köşe boş
const kapakYazi = (e, html) => e.yazi('kapakYazi', html, { x: 0.045, y: 0.44, hiza: 'sol', sinif: 'kapakyazi' });
export const KAPAK = {
  1: { cam: [-9, 6, 318, -82, -22, 8], g: { yumru: 1 }, yumruVur: () => 1, ui: (c, e) => kapakYazi(e, 'BRONZE<br><b>COMPUTER?</b>') },
  2: { cam: [24, 10, 372, -78, -14, 0], g: { ...YUZ }, yil: 0.37, ui: (c, e) => kapakYazi(e, '2,000<br><b>YEARS OLD</b>') },
  3: { cam: [-27, 11, 480, -92, -14, -4], g: { ...YUZ, arka: 1, on: 1, gezegen: 1 }, gezDisliYok: true, p: { onLevha: 0, arkaLevha: 0, ayIbre: 0, gunesIbre: 0, delikler: 0 }, ui: (c, e) => kapakYazi(e, 'KNOWN<br>OR<br><b>GUESSED?</b>') },
};
