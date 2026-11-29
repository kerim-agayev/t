// Night, Turn, Why, World, Close
import { G, donustur, saydam, kart, serit, yaz, cizgi, halka, ok, carpi, belge, onemli, geceZemin, far, golgeli, ara, kisit, cik, gir, yumusak, LEVHA } from './motor.js';
import { levha, koseler, yol, noktaYazi, dugme, MODERN, SARI, SARI_KIRMIZI } from './levha.js';
import { koy, gel, rec, asil, kunye, alinti, numune, yolCiz, dilim } from './ortak.js';
import { usSahne, harita } from './planlar1.js';

const SOL = { hiza: 'sol' };
const ACIK = { zemin: '#efe9da', renk: '#17181a' };
const kartRengi = () => ({ zemin: G.T.kart, renk: G.T.kartInk });
const vurguKoyu = () => (G.T.ad === 'b' ? '#0f8c9d' : G.T.vurgu);

/** Ters üçgen levha (yield / B,2b içi / Japonya). */
function ucgen(x, y, r, dis, ic, icOran, satirlar = [], o = {}) {
  const g = G.g;
  donustur(x, y, o.aci || 0, 1, () => {
    golgeli(() => { g.fillStyle = dis; g.fill(yol('ucgen', r)); }, o.golge ?? 1);
    if (ic) { g.fillStyle = ic; g.fill(yol('ucgen', r * icOran)); }
    if (o.kenar) { g.strokeStyle = o.kenar; g.lineWidth = r * 0.042; g.stroke(yol('ucgen', r * 0.9)); }
    for (const [s, yy, boy, renk, aile] of satirlar) yaz(s, 0, yy * r, { font: `${aile ? 700 : 800} ${boy * r}px ${aile || 'Overpass'}`, renk, grup: 'ucgen' + x });
    onemli('ucgen' + x, 0, r * 0.26, r * 1.9, r * 1.65, 'ucgen' + x);
  });
}
const yieldSari = (x, y, r) => ucgen(x, y, r, LEVHA.sari, null, 1, [['YIELD', -0.34, 0.27, LEVHA.siyah], ['RIGHT', -0.07, 0.17, LEVHA.siyah], ['OF WAY', 0.13, 0.14, LEVHA.siyah]], { kenar: LEVHA.siyah });
const yieldKirmizi = (x, y, r) => ucgen(x, y, r, LEVHA.kirmizi, LEVHA.beyaz, 0.62, [['YIELD', -0.18, 0.2, LEVHA.kirmizi]]);

/** Küçük göz ve güneş simgeleri. */
function goz(x, y, renk = G.T.ink) { const g = G.g; donustur(x, y, 0, 1, () => { g.strokeStyle = renk; g.lineWidth = 11; g.beginPath(); g.moveTo(-85, 0); g.quadraticCurveTo(0, -80, 85, 0); g.quadraticCurveTo(0, 80, -85, 0); g.stroke(); g.fillStyle = renk; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.fill(); }); }
function gunes(x, y, don, renk = G.T.ink) { const g = G.g; donustur(x, y, don, 1, () => { g.strokeStyle = renk; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 36, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(Math.cos(a) * 56, Math.sin(a) * 56); g.lineTo(Math.cos(a) * 82, Math.sin(a) * 82); g.stroke(); } }); }

export const PLAN3 = {
  // ------------------------------------------------------------ gece
  Night_0: {
    gecis: 'perde',
    olay: (k) => [0.1, k.soz('night') - 0.2, k.soz('black letters') - 0.1, k.soz('glow') - 0.2],
    ciz(k) {
      geceZemin();
      const isik = k.p(1, 1.0, yumusak);
      far(60, 1040, 700, 520, 0.2, 0.2 + 0.8 * isik);
      saydam(0.55 + 0.45 * isik, () => levha(700, 465, 300, { ...SARI, id: 'n0' }));
      if (k.var(2)) { halka(700, 465, 250, 135, k.p(2, 0.8), { renk: '#efe9da', kalin: 11 }); ok(1060, 800, 920, 600, k.q(k.o[2] + 0.4, 0.5), { egri: -60, renk: '#efe9da', kalin: 10 }); }
      gel(k.p(3, 0.5), 900, 0, () => alinti(['“…the black letters cannot', 'be made luminous at night.”'], 'MANUAL ON STREET TRAFFIC SIGNS, 1930', 1430, 330, { boy: 50 }));
      koy(k.pat(2), 1360, 790, () => serit('NO GLOW', 0, 0, { boy: 100, ...ACIK }));
      rec(1896, 26, 'night drawing, re-typed quote');
    },
  },
  Night_1: {
    gecis: 'devam',
    olay: (k) => [k.soz('black band') - 0.25, k.soz('STOP') - 0.2, k.soz('white') - 0.05, k.soz('three') - 0.15, k.soz('colors') - 0.05],
    ciz(k) {
      geceZemin(); far(60, 1040, 700, 520, 0.2, 1);
      levha(700, 465, 300, { ...SARI, id: 'n1', bant: { renk: LEVHA.siyah, yazi: LEVHA.beyaz, p: k.p(0, 0.8, yumusak) } });
      koy(k.pat(0), 700, 100, () => serit('A BLACK BAND', 0, 0, { boy: 72, ...ACIK }));
      if (k.var(2)) halka(700, 465, 240, 130, k.p(2, 0.6), { renk: '#efe9da', kalin: 10 });
      const cip = (p, y, renk, s, yr) => koy(p, 1430, y, () => numune(0, 0, 380, 170, renk, [s], { boy: 100, yaziRenk: yr, aci: 1 }));
      cip(k.pat(3), 260, LEVHA.sari, '1', LEVHA.siyah);
      cip(k.q(k.o[3] + 0.25, 0.35), 475, '#0b0b0c', '2', LEVHA.beyaz);
      cip(k.q(k.o[3] + 0.5, 0.35), 690, LEVHA.beyaz, '3', LEVHA.siyah);
      koy(k.pat(4), 1430, 840, () => serit('THREE COLORS', 0, 0, { boy: 50, ...ACIK }));
      rec(1896, 26, 'sign drawing');
    },
  },
  Night_2: {
    olay: (k) => [0.1, k.soz('manual') - 0.1, k.soz('city') - 0.15, k.soz('red letters') - 0.25, k.soz('yellow') - 0.1],
    ciz(k) {
      gel(k.p(0, 0.5), -900, 0, () => dilim('s1930_renk', [0.125, 0.232, 0.855, 0.359], 650, 480, 1200, { aci: -0.6, vurgu: [['liste', k.p(3, 0.9, (v) => v)]] }));
      koy(k.pat(1), 520, 105, () => serit('1930', 0, 0, { boy: 110 }));
      koy(k.pat(2), 1000, 110, () => serit('CITY STREETS', 0, 0, { boy: 52, ...kartRengi() }));
      koy(k.pat(3), 1555, 480, () => levha(0, 0, 260, { ...SARI_KIRMIZI, id: 'n2' }));
      koy(k.pat(4), 1555, 790, () => serit('RED ON YELLOW', 0, 0, { boy: 58 }));
      asil(1896, 26, '1930 manual');
      if (k.var(3)) rec(1896, 128, 'sign drawing');
    },
  },
  Night_3: {
    gecis: 'devam',
    olay: (k) => [0.05, k.soz('white on red') - 0.1, k.soz('At night') - 0.05, k.soz("red wasn") - 0.1, k.soz('lit letters') - 0.1, k.soz('white', 1) - 0.1],
    ciz(k) {
      const g = G.g;
      koy(k.pat(1), 620, 100, () => serit('WHITE ON RED?', 0, 0, { boy: 66 }));
      gel(k.p(0, 0.5), 0, -500, () => dilim('s1930_renk', [0.078, 0.682, 0.915, 0.762], 960, 285, 1480, { aci: 0.4, vurgu: [['beyaz', k.q(k.o[2], 2.2, (v) => v)]] }));
      const gece = k.p(2, 0.7, yumusak), soluk = k.p(3, 1.0, yumusak), isik = k.p(4, 0.6);
      koy(k.pat(1, 0.4), 960, 640, () => {
        kart(0, 0, 1280, 470, { renk: gece > 0.5 ? '#0d1118' : '#aeb6bd', golge: 1 });
        const r = 175, kir = Math.round(ara(181, 34, soluk)), yes = Math.round(ara(31, 20, soluk)), mav = Math.round(ara(42, 28, soluk));
        const renk = `rgb(${kir},${yes},${mav})`;
        if (isik > 0) { const gr = g.createRadialGradient(0, 0, 30, 0, 0, 280); gr.addColorStop(0, `rgba(255,250,235,${0.34 * isik})`); gr.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 280, 0, 7); g.fill(); }
        levha(0, 0, r, { zemin: renk, dis: renk, kenar: null, yaziRenk: LEVHA.beyaz, id: 'n3' });
      });
      koy(k.pat(3), 540, 640, () => serit(['RED:', 'HARD TO SEE'], 0, 0, { boy: 42, ...ACIK }));
      koy(k.pat(5), 1370, 640, () => serit(['LETTERS:', 'WHITE, NOT RED'], 0, 0, { boy: 40, ...ACIK }));
      asil(1896, 26, '1930 manual');
      if (k.var(1)) rec(1896, 800, 'night drawing');
    },
  },
  Night_4: {
    olay: (k) => [0.1, k.soz('first manual') - 0.1, k.soz('kept') - 0.1, k.soz('black or red') - 0.1, k.soz('red letters') - 0.1],
    ciz(k) {
      gel(k.p(0, 0.5), -800, 0, () => belge('m1935_kapak', 330, 462, 400, { aci: -2 }));
      koy(k.pat(1), 330, 840, () => serit('1935', 0, 0, { boy: 76 }));
      gel(k.p(2, 0.5), 900, 0, () => dilim('m1935_madde', [0.045, 0.155, 0.875, 0.322], 1230, 300, 1240, { aci: 0.5, vurgu: [['renk', k.p(3, 1.0, (v) => v)], ['yansitici', k.q(k.o[3] + 1.0, 0.8, (v) => v)]] }));
      koy(k.pat(3), 940, 660, () => levha(0, 0, 185, { ...SARI, id: 'n4a' }));
      koy(k.pat(4), 1450, 660, () => levha(0, 0, 185, { ...SARI_KIRMIZI, id: 'n4b' }));
      koy(k.pat(4), 1195, 660, () => yaz('OR', 0, 0, { tur: 'baslik', boy: 60 }));
      asil(60, 26, '1935 manual, 1937 print', SOL);
      if (k.var(3)) rec(1896, 826, 'sign drawings');
    },
  },
  Night_5: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('reflectors') - 0.2, k.soz('little') - 0.1, k.soz('meant') - 0.1, k.soz('STOP') - 0.15],
    ciz(k) {
      geceZemin();
      const x = 960, y = 465, r = 350;
      levha(x, y, r, { zemin: '#453a14', dis: '#453a14', kenar: '#0d0b06', yazi: '', id: 'n5' });
      const nok = noktaYazi('STOP', 180, 18), a = k.q(k.o[1], k.o[4] - k.o[1] + 0.4, (v) => v), goz2 = Math.floor(a * nok.length);
      for (let i = 0; i < goz2; i++) dugme(x + nok[i][0], y + nok[i][1], 6.5, 'rgba(255,66,52,1)');
      const ko = koseler('sekizgen', r * 0.835), p = k.p(3, 1.1, (v) => v);
      for (let i = 0; i < 8; i++) { const A = ko[i], B = ko[(i + 1) % 8]; for (let j = 0; j < 7; j++) if (p * 56 > i * 7 + j) dugme(x + ara(A[0], B[0], j / 7), y + ara(A[1], B[1], j / 7), 5.5, 'rgba(255,248,226,1)'); }
      koy(k.pat(1), 300, 300, () => serit(['RED:', 'THE WORD'], 0, 0, { boy: 66, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz }));
      koy(k.pat(3), 1620, 620, () => serit(['WHITE:', 'THE BORDER'], 0, 0, { boy: 62, ...ACIK }));
      koy(k.pat(0), 960, 862, () => serit('AS WRITTEN IN THE 1935 MANUAL', 0, 0, { tur: 'mono', boy: 30, ...ACIK, aci: 0 }));
      rec(1896, 26, 'night drawing');
    },
  },
  Night_6: {
    olay: (k) => [0.1, k.soz('government') - 0.15, k.soz('confirmed') - 0.15, k.soz('black on yellow') - 0.15, k.soz('best') - 0.1],
    ciz(k) {
      gel(k.p(0, 0.5), 0, 700, () => belge('m1935_deney', 960, 495, 1300, { kes: [0.22, 0.72], aci: -0.4, vurgu: [['deney', k.q(k.o[1], k.o[3] - k.o[1], (v) => v)], ['sonuc', k.p(3, 1.4, (v) => v)]] }));
      koy(k.pat(1), 800, 120, () => serit('GOVERNMENT TESTS', 0, 0, { boy: 70 }));
      koy(k.pat(4), 960, 842, () => serit('BLACK ON YELLOW: BEST', 0, 0, { boy: 66, zemin: LEVHA.sari, renk: LEVHA.siyah }));
      koy(k.pat(2), 190, 842, () => serit('SAID 1935', 0, 0, { tur: 'mono', boy: 34, ...kartRengi() }));
      asil(1896, 26, '1935 manual, 1937 print');
    },
  },
  // ------------------------------------------------------------ dönüş
  Turn_0: {
    gecis: 'perde',
    olay: (k) => [0.15, k.soz('September') - 0.2, k.soz('update') - 0.15, k.soz('red') - 0.45, k.soz('white') - 0.1],
    ciz(k) {
      const z = k.yum(0, k.o[3]);
      levha(960, 500, ara(310, 345, z), { ...SARI, id: 'zirve', boya: { p: k.p(3, 1.0, yumusak), zemin: LEVHA.kirmizi, kenar: LEVHA.beyaz, yaziRenk: LEVHA.beyaz, dis: LEVHA.beyaz } });
      koy(k.pat(1), 960, 92, () => serit('SEPTEMBER 1954', 0, 0, { boy: 84 }));
      gel(k.p(2, 0.5), 600, 0, () => belge('m1954_kapak', 1640, 600, 310, { aci: 3 }));
      if (k.var(2)) asil(1896, 806, '1954 revisions');
      koy(k.pat(3), 320, 430, () => serit('RED', 0, 0, { boy: 150, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz, aci: -3 }));
      koy(k.pat(4), 330, 640, () => serit(['WHITE', 'LETTERS'], 0, 0, { boy: 66, ...kartRengi() }));
      rec(1896, 26, 'sign drawing');
    },
  },
  Turn_1: {
    gecis: 'ileri',
    olay: (k) => [0.1, k.soz('yellow') - 0.1, k.soz('choice') - 0.1, k.soz('generally') - 0.15, k.soz('largely') - 0.1, k.soz('one thing') - 0.1],
    ciz(k) {
      const g = G.g, z = k.yum(0, k.d + 0.3);
      g.save(); k.kamera(ara(1.0, 1.045, z), 960, 500);
      belge('m1954_dur', 960, 495, 1520, { kes: [0.27, 0.4625], vurgu: [['anlasilan', k.p(3, 0.6, (v) => v) * 0.34 + k.p(4, 0.6, (v) => v) * 0.32 + k.p(5, 0.8, (v) => v) * 0.34]] });
      g.restore();
      koy(k.pat(1), 780, 140, () => serit('ABOUT THE OLD YELLOW', 0, 0, { boy: 70 }));
      koy(k.pat(2), 390, 800, () => serit('“THE ORIGINAL DECISION”', 0, 0, { tur: 'mono', boy: 36, ...kartRengi() }));
      koy(k.pat(5), 1390, 800, () => serit('ONE MAIN REASON', 0, 0, { boy: 62, zemin: G.T.vurgu, renk: G.T.vurguInk }));
      asil(1896, 26, '1954 revisions');
    },
  },
  Turn_2: {
    olay: (k) => [0.05, k.soz('no red') - 0.1, k.soz("fade") - 0.2, k.soz('open') - 0.1, k.soz("answer B") - 0.05],
    ciz(k) {
      const g = G.g, sol = k.p(2, 1.6, yumusak);
      koy(k.pat(0), 560, 450, () => {
        numune(0, 0, 760, 560, LEVHA.kirmizi, [], { aci: -1.5 });
        saydam(0.9 * sol, () => { const gr = g.createLinearGradient(-360, -260, 360, 260); gr.addColorStop(0, 'rgba(236,214,200,0.98)'); gr.addColorStop(1, 'rgba(236,214,200,0.55)'); g.fillStyle = gr; g.fillRect(-360, -258, 720, 516); });
      });
      koy(k.pat(3), 560, 820, () => serit('FADING, ILLUSTRATED', 0, 0, { tur: 'mono', boy: 32, ...kartRengi() }));
      if (k.var(3)) gunes(985, 150, k.s * 14);
      gel(k.p(1, 0.5), 900, 0, () => alinti(['“…the unavailability of red', 'pigments that would not', 'fade on exposure.”'], '1954 REVISIONS TO THE MANUAL', 1390, 320, { boy: 52 }));
      koy(k.pat(4), 1390, 700, () => { kart(0, 0, 640, 220, { yirtik: true, aci: -1, tohum: 41 }); yaz('B', -225, 0, { tur: 'baslik', boy: 130, renk: vurguKoyu(), grup: 'kartB' }); ['RED PAINT', 'KEPT FADING'].forEach((s, i) => yaz(s, 80, -36 + i * 72, { tur: 'etiket', boy: 56, renk: G.T.kartInk, grup: 'kartB' })); });
      if (k.var(4)) halka(1390, 700, 355, 135, k.q(k.o[4] + 0.2, 0.7));
      rec(1896, 26, 're-typed quote');
    },
  },
  Turn_3: {
    gecis: 'devam',
    olay: (k) => [0.05, k.soz('generally') - 0.2, k.soz('1954') - 0.15, k.soz('decision') - 0.15, k.soz('decades') - 0.1],
    ciz(k) {
      let d;
      koy(k.pat(0, 0.45), 960, 300, () => { d = dilim('m1954_dur', [0.075, 0.314, 0.405, 0.346], 0, 0, 1260, { aci: 0 }); });
      if (k.var(1)) cizgi(960 - 480, 366, 960 + 470, 360, k.p(1, 0.8), { kalin: 15 });
      koy(k.pat(1), 960, 130, () => serit('NOTICE THE WORDS', 0, 0, { boy: 64 }));
      const g = G.g, y = 620;
      if (k.var(2)) { g.fillStyle = G.T.ink; g.beginPath(); g.arc(1530, y, 22, 0, 7); g.fill(); }
      koy(k.pat(2), 1530, y + 110, () => serit('1954', 0, 0, { boy: 90 }));
      ok(1490, y - 16, 450, y - 16, k.p(3, 1.0), { egri: 110, kalin: 12 });
      if (k.var(3)) { g.fillStyle = G.T.vurgu; g.beginPath(); g.arc(400, y, 22, 0, 7); g.fill(); }
      koy(k.pat(3), 400, y + 110, () => serit('1920s', 0, 0, { boy: 90, ...kartRengi() }));
      koy(k.pat(4), 960, 800, () => serit('DECADES APART', 0, 0, { boy: 66, zemin: G.T.vurgu, renk: G.T.vurguInk }));
      asil(1896, 26, '1954 revisions');
    },
  },
  Turn_4: {
    olay: (k) => [0.05, k.soz('earlier') - 0.2, k.soz('something') - 0.15, k.soz('driver') - 0.2, k.soz('actually') - 0.1],
    ciz(k) {
      koy(k.pat(0), 1050, 105, () => serit('WHAT A DRIVER COULD SEE', 0, 0, { boy: 68 }));
      const satir = (p, y, yil) => koy(p, 205, y, () => serit(yil, 0, 0, { boy: 70, ...kartRengi() }));
      satir(k.pat(1), 300, '1924');
      gel(k.p(1, 0.5), 900, 0, () => alinti(['“…depends upon visibility at night…”'], 'STATE OFFICIALS, 1924 (IN A 1925 REPORT)', 1070, 300, { boy: 58, gen: 1240, aci: 0.6 }));
      satir(k.pat(2), 520, '1930');
      gel(k.p(2, 0.5), 900, 0, () => dilim('s1930_renk', [0.078, 0.682, 0.915, 0.762], 1070, 515, 1250, { aci: -0.5, vurgu: [['beyaz', k.q(k.o[2] + 0.3, 0.9, (v) => v)]] }));
      satir(k.pat(3), 725, '1935');
      gel(k.p(3, 0.5), 900, 0, () => dilim('m1935_deney', [0.094, 0.372, 0.928, 0.535], 1070, 725, 1250, { aci: 0.4, vurgu: [['sonuc', k.q(k.o[3] + 0.3, 0.9, (v) => v)]] }));
      if (k.var(4)) cizgi(700, 297, 1450, 294, k.p(4, 0.6), { kalin: 9 });
      rec(1896, 26, '1924 re-typed');
      asil(60, 26, '1930; 1935 (1937 print)', SOL);
    },
  },
  Turn_5: {
    gecis: 'ileri',
    olay: (k) => [0.05, k.soz('mattered') - 0.2, k.soz('period') - 0.15, k.soz('night visibility') - 0.1, k.soz('fading') - 0.1],
    ciz(k) {
      const g = G.g, X = (yil) => 200 + (yil - 1920) * 38, y = 500;
      koy(k.pat(1), 780, 110, () => serit('BOTH MAY HAVE MATTERED', 0, 0, { boy: 66 }));
      cizgi(160, y, 1780, y, k.p(0, 0.9), { renk: G.T.ink, kalin: 10, titreme: 2 });
      [1920, 1930, 1940, 1950, 1960].forEach((yil, i) => { koy(k.q(k.o[0] + i * 0.12, 0.35), X(yil), y + 70, () => yaz(String(yil), 0, 0, { tur: 'mono', boy: 34 })); if (k.var(0)) cizgi(X(yil), y - 16, X(yil), y + 16, k.q(k.o[0] + i * 0.12, 0.3), { renk: G.T.ink, kalin: 7 }); });
      const igne = (p, yil, yy, satirlar, o) => { if (p <= 0) return; cizgi(X(yil), y, X(yil), yy + (yy < y ? 70 : -70), p, { renk: G.T.ink, kalin: 6 }); koy(p, X(yil), yy, () => serit(satirlar, 0, 0, { boy: 40, ...o })); g.fillStyle = G.T.vurgu; g.beginPath(); g.arc(X(yil), y, 17, 0, 7); g.fill(); };
      const cRenk = { zemin: G.T.vurgu, renk: G.T.vurguInk };
      igne(k.pat(3), 1924, 385, ['C: NIGHT', '1924'], cRenk);
      igne(k.q(k.o[3] + 0.4, 0.4), 1930, 265, ['C: NIGHT', '1930'], cRenk);
      igne(k.pat(4), 1954, 700, ['B: FADING', '1954'], { zemin: LEVHA.kirmizi, renk: LEVHA.beyaz });
      koy(k.pat(2), 700, 840, () => serit('IN THE PERIOD DOCUMENTS I OPENED', 0, 0, { boy: 50, ...kartRengi() }));
      rec(1896, 26, 'our timeline');
    },
  },
  // ------------------------------------------------------------ neden şimdi
  Why_0: {
    gecis: 'perde',
    olay: (k) => [0.1, k.soz('durability') - 0.15, k.soz('porcelain') - 0.15, k.soz('used red') - 0.1, k.soz('years') - 0.1],
    ciz(k) {
      const g = G.g;
      harita(640, 420, 0.9, { California: k.p(0, 0.6) });
      koy(k.pat(0), 940, 100, () => serit('CALIFORNIA', 0, 0, { boy: 80 }));
      koy(k.pat(2), 1520, 410, () => {
        numune(0, 0, 520, 420, LEVHA.kirmizi, [], { aci: 1.5 });
        g.save(); const gr = g.createLinearGradient(-230, -190, 130, 150); gr.addColorStop(0.28, 'rgba(255,255,255,0)'); gr.addColorStop(0.42, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.08)'); gr.addColorStop(0.58, 'rgba(255,255,255,0.28)'); gr.addColorStop(0.68, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(-248, -198, 496, 396); g.restore();
      });
      koy(k.pat(2), 1520, 665, () => serit('PORCELAIN ENAMEL', 0, 0, { boy: 48, ...kartRengi() }));
      gel(k.p(1, 0.5), 0, 500, () => belge('m1954_dur', 960, 800, 1480, { kes: [0.423, 0.5025], vurgu: [['kaliforniya', k.q(k.o[2], k.o[4] - k.o[2], (v) => v)]] }));
      kunye('MAP: NATURAL EARTH', 'color sample: illustration', 60, 26, SOL);
      asil(1896, 26, '1954 revisions');
    },
  },
  Why_1: {
    olay: (k) => [0.1, k.soz('dependable') - 0.15, k.soz('arrived') - 0.1, k.soz('departments') - 0.2, k.soz('leaning') - 0.1, k.soz('toward') - 0.05],
    ciz(k) {
      koy(k.pat(0), 960, 125, () => serit('1954', 0, 0, { boy: 120 }));
      gel(k.p(1, 0.5), -1400, 0, () => belge('m1954_dur', 960, 345, 1520, { kes: [0.458, 0.566], vurgu: [['yeni', k.q(k.o[1] + 0.3, 1.6, (v) => v)]] }));
      for (let i = 0; i < 7; i++) {
        const x = 270 + i * 230, don = k.q(k.o[4] + i * 0.14, 0.4, yumusak), kirmiziMi = don > 0.5;
        koy(k.q(k.o[3] + i * 0.07, 0.35), x, 630, () => donustur(0, 0, 0, 1, () => { const g = G.g; g.scale(Math.max(0.06, Math.abs(Math.cos(don * Math.PI))), 1); levha(0, 0, 100, { ...(kirmiziMi && i < 6 ? MODERN : SARI), id: 'w1' + i }); }));
      }
      koy(k.pat(3), 960, 842, () => serit('A TREND, ILLUSTRATED: NOT A COUNT', 0, 0, { tur: 'mono', boy: 30, ...kartRengi(), aci: 0 }));
      asil(60, 26, '1954 revisions', SOL);
      rec(1896, 26, 'sign drawings');
    },
  },
  Why_2: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('federal') - 0.15, k.soz('fade-resistant') - 0.15, k.soz('also') - 0.1, k.soz('night') - 0.15],
    ciz(k) {
      geceZemin();
      const isik = k.p(3, 0.9, yumusak);
      far(80, 1040, 1420, 450, 0.17, 0.15 + 0.85 * isik);
      koy(k.pat(0), 1420, 450, () => saydam(0.45 + 0.55 * isik, () => levha(0, 0, 290, { ...MODERN, id: 'w2f' })));
      koy(k.pat(1), 560, 120, () => serit('A FEDERAL HISTORY ADDS', 0, 0, { boy: 60, ...ACIK }));
      gel(k.p(2, 0.5), -900, 0, () => alinti(['“…new fade-resistant finishes', 'that could also provide', 'nighttime visibility.”'], 'FEDERAL HIGHWAY ADMINISTRATION, MUTCD HISTORY', 580, 400, { boy: 52 }));
      koy(k.pat(4), 580, 720, () => serit('NIGHT VISIBILITY, TOO', 0, 0, { boy: 62, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz }));
      rec(1896, 26, 'night drawing, re-typed quote');
    },
  },
  Why_3: {
    olay: (k) => [0.1, k.soz('traffic light') - 0.25, k.soz('had to') - 0.1, k.soz('lit or') - 0.1, k.soz('letters') - 0.1],
    ciz(k) {
      const g = G.g;
      koy(k.pat(0), 440, 460, () => {
        golgeli(() => { g.fillStyle = '#232426'; g.beginPath(); g.roundRect(-135, -340, 270, 680, 46); g.fill(); });
        const yan = k.p(1, 0.35);
        [['#5a1c1c', '#ff3b30'], ['#4d3f12', null], ['#123d26', null]].forEach(([koyu, acik], i) => {
          const yy = -210 + i * 210;
          g.fillStyle = koyu; g.beginPath(); g.arc(0, yy, 86, 0, 7); g.fill();
          if (acik && yan > 0) { saydam(yan, () => { const gr = g.createRadialGradient(0, yy, 20, 0, yy, 170); gr.addColorStop(0, acik); gr.addColorStop(0.5, acik); gr.addColorStop(0.52, 'rgba(255,59,48,.32)'); gr.addColorStop(1, 'rgba(255,59,48,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, yy, 170, 0, 7); g.fill(); }); }
        });
        onemli('isik', 0, 0, 270, 680);
      });
      koy(k.pat(2), 1390, 440, () => levha(0, 0, 285, { ...MODERN, id: 'w2' }));
      if (k.var(1)) cizgi(570, 250, 1125, 345, k.q(k.o[1] + 0.2, 0.6), { kalin: 12 });
      koy(k.q(k.o[1] + 0.4, 0.4), 840, 296, () => serit('MATCHES', 0, 0, { boy: 62 }));
      const par = k.p(3, 0.5);
      if (par > 0) [[-150, -35], [-62, 28], [30, -42], [128, 20], [178, -30]].forEach(([dx, dy], i) => dugme(1390 + dx, 440 + dy, 9, 'rgba(255,252,236,1)', par * (0.45 + 0.55 * Math.abs(Math.sin(k.s * 4 + i * 1.9)))));
      koy(k.pat(4), 1390, 815, () => serit('STILL: LIT OR REFLECTIVE', 0, 0, { boy: 48 }));
      rec(1896, 26, 'drawing');
    },
  },
  Why_4: {
    gecis: 'devam',
    olay: (k) => [0, k.soz('dropped') - 0.1, k.soz('bands') - 0.2, k.soz('Extra') - 0.1, k.soz('banned') - 0.1],
    ciz(k) {
      const veri = [
        [420, { ...SARI }, 1],
        [930, { ...SARI, bant: { renk: LEVHA.siyah, yazi: LEVHA.beyaz, p: 1 } }, 2],
        [1500, { ...SARI, ek: ['STATE', 'HIGHWAY'], yaziBoy: 0.5 }, 4],
      ];
      veri.forEach(([x, gorunum, n], i) => {
        const at = n === 1 ? k.q(k.o[1] + i * 0.2, 0.45, gir) : k.p(n, 0.45, gir);
        koy(k.q(k.o[0] + i * 0.08, 0.35), x, 430 + at * 46, () => saydam(1 - 0.35 * at, () => levha(0, 0, 205, { ...gorunum, aci: at * (i % 2 ? 9 : -9), id: 'w3' + i })));
        const cz = n === 1 ? k.q(k.o[1] + i * 0.2, 0.5) : k.p(n, 0.5);
        if (cz > 0) carpi(x, 440 + at * 46, 105, cz, { renk: G.T.ink, kalin: 20 });
      });
      koy(k.pat(1), 675, 120, () => serit('DROPPED', 0, 0, { boy: 80 }));
      koy(k.pat(4), 1500, 120, () => serit('BANNED', 0, 0, { boy: 70, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz, aci: 2 }));
      gel(k.p(3, 0.45), 0, 400, () => belge('m1954_dur', 960, 785, 1520, { kes: [0.9095, 0.9585], vurgu: [['yazi', k.q(k.o[3] + 0.3, 1.2, (v) => v)]] }));
      asil(60, 26, '1954 revisions', SOL);
      rec(1240, 60, 'sign drawings');
    },
  },
  Why_5: {
    olay: (k) => [0.1, k.soz('same update') - 0.15, k.soz('new sign') - 0.1, k.soz('yield') - 0.15, k.soz('yellow') - 0.15],
    ciz(k) {
      koy(k.pat(0), 630, 175, () => serit('THE TWIST', 0, 0, { boy: 88 }));
      gel(k.p(1, 0.5), -900, 0, () => belge('m1954_ver', 630, 485, 1080, { kes: [0.22, 0.52], aci: -0.8, vurgu: [['yeni', k.q(k.o[2], 2.0, (v) => v)]] }));
      koy(k.pat(1), 630, 770, () => serit('SAME UPDATE: 1954', 0, 0, { boy: 56, ...kartRengi() }));
      koy(k.pat(3), 1550, 390, () => yieldSari(0, 0, 295));
      koy(k.pat(4), 1550, 815, () => serit('NEW, AND YELLOW', 0, 0, { boy: 52, zemin: LEVHA.sari, renk: LEVHA.siyah }));
      asil(60, 26, '1954 revisions', SOL);
      rec(1896, 26, 'sign drawing');
    },
  },
  Why_6: {
    gecis: 'devam',
    olay: (k) => [0, k.soz('change') - 0.15, k.soz('red and') - 0.1, k.soz('until') - 0.1, k.soz('1971') - 0.1],
    ciz(k) {
      const g = G.g, z = k.yum(0, 0.8), x = ara(1550, 960, z), y = ara(390, 395, z), r = ara(295, 330, z), p = k.p(1, 1.1, yumusak);
      yieldSari(x, y, r);
      if (p > 0) { g.save(); g.beginPath(); g.rect(x - r * 1.1, y - r, r * 2.2 * p, r * 2.4); g.clip(); yieldKirmizi(x, y, r); g.restore(); }
      koy(k.pat(2), 320, 430, () => serit(['RED AND', 'WHITE'], 0, 0, { boy: 70, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz }));
      koy(k.pat(4), 1580, 440, () => serit('1971', 0, 0, { boy: 150, aci: 2 }));
      if (k.var(4)) halka(1580, 440, 245, 135, k.p(4, 0.7));
      koy(k.pat(3), 320, 660, () => serit('NOT UNTIL...', 0, 0, { boy: 52, ...kartRengi() }));
      rec(1896, 26, 'sign drawing');
    },
  },
  // ------------------------------------------------------------ dünya
  World_0: {
    gecis: 'perde',
    olay: (k) => [0, k.soz('octagon') - 0.15, k.soz('universal') - 0.15, k.soz('Not') - 0.05],
    ciz(k) {
      const g = G.g, d = k.p(2, 1.0, (v) => v);
      if (d > 0) { g.save(); g.translate(960, 490); g.strokeStyle = G.T.soluk; g.lineWidth = 6; for (const [rx, ry] of [[400, 400], [250, 400], [90, 400], [400, 150]]) { g.beginPath(); g.ellipse(0, 0, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * d); g.stroke(); } g.beginPath(); g.moveTo(-400 * d, 0); g.lineTo(400 * d, 0); g.stroke(); g.restore(); }
      koy(k.pat(0), 960, 490, () => levha(0, 0, 300, { ...MODERN, id: 'v0', aci: -3 * k.p(3, 0.4) }));
      koy(k.pat(1), 365, 210, () => serit('UNIVERSAL?', 0, 0, { boy: 84 }));
      koy(k.pat(3), 1580, 740, () => serit('NOT QUITE', 0, 0, { boy: 92, zemin: G.T.vurgu, renk: G.T.vurguInk, aci: -6 }));
      rec(1896, 26, 'sign drawing');
    },
  },
  World_1: {
    olay: (k) => [0.05, k.soz('treaty') - 0.15, k.soz('1968') - 0.15, k.soz('offered') - 0.1, k.soz('two') - 0.1],
    ciz(k) {
      const g = G.g;
      koy(k.pat(0), 760, 100, () => serit('A UNITED NATIONS TREATY', 0, 0, { boy: 62 }));
      gel(k.p(1, 0.5), 0, -600, () => {
        kart(960, 330, 1320, 270, { yirtik: true, aci: -0.8, tohum: 68 });
        donustur(960, 330, -0.8, 1, () => {
          yaz('CONVENTION ON ROAD SIGNS AND SIGNALS', 0, -48, { tur: 'etiket', boy: 64, renk: G.T.kartInk, grup: 'antlasma' });
          yaz('concluded at Vienna, 8 November 1968', 0, 54, { tur: 'alinti', boy: 46, renk: G.T.kartInk, grup: 'antlasma' });
        });
      });
      if (k.var(2)) cizgi(1130, 424, 1420, 418, k.p(2, 0.6), { kalin: 11 });
      for (const [i, x] of [[0, 640], [1, 1280]]) koy(k.q(k.o[3 + i], 0.4), x, 680, () => { g.setLineDash([26, 18]); g.strokeStyle = G.T.ink; g.lineWidth = 8; g.strokeRect(-190, -175, 380, 350); g.setLineDash([]); yaz(String(i + 1), 0, 0, { tur: 'baslik', boy: 190, grup: 'yuva' + i }); onemli('yuva' + i, 0, 0, 380, 350, 'yuva' + i); });
      rec(1896, 26, 're-typed title');
    },
  },
  World_2: {
    gecis: 'devam',
    olay: (k) => [0, k.soz('white') - 0.2, k.soz('other') - 0.15, k.soz('red border') - 0.1, k.soz('triangle') - 0.15],
    ciz(k) {
      const g = G.g;
      koy(k.pat(0), 560, 450, () => levha(0, 0, 295, { ...MODERN, yazi: k.var(1) ? 'STOP' : '', id: 'v2a' }));
      koy(k.pat(2), 1360, 450, () => {
        golgeli(() => { g.fillStyle = LEVHA.beyaz; g.beginPath(); g.arc(0, 0, 285, 0, 7); g.fill(); });
        const a = k.p(3, 0.8, (v) => v);
        if (a > 0) { g.strokeStyle = LEVHA.kirmizi; g.lineWidth = 40; g.beginPath(); g.arc(0, 0, 262, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * a); g.stroke(); }
        onemli('b2b', 0, 0, 540, 540, 'ucgen0');
        if (k.var(4)) saydam(k.p(4, 0.4), () => ucgen(0, -14, 214, LEVHA.kirmizi, LEVHA.beyaz, 0.8, [['STOP', -0.27, 0.34, LEVHA.siyah]], { golge: 0 }));
      });
      koy(k.pat(0), 560, 820, () => serit('MODEL B, 2a', 0, 0, { tur: 'mono', boy: 40, ...kartRengi() }));
      koy(k.pat(2), 1360, 820, () => serit('MODEL B, 2b', 0, 0, { tur: 'mono', boy: 40, ...kartRengi() }));
      koy(k.pat(2), 960, 450, () => yaz('OR', 0, 0, { tur: 'baslik', boy: 70 }));
      rec(1896, 26, 'drawn from the treaty text');
    },
  },
  World_3: {
    olay: (k) => [0.05, k.soz('neither') - 0.25, k.soz('red triangle') - 0.1, k.soz('Newer') - 0.1, k.soz('STOP', 1) - 0.1],
    ciz(k) {
      const g = G.g, s = 700 / 1800, m = G.meta.foto.tokyo_levha;
      gel(k.p(0, 0.5), -900, 0, () => { golgeli(() => { g.fillStyle = '#f4eee0'; g.fillRect(48, 140, 724, 724); }); g.drawImage(G.img.tokyo_renk, 60, 152, 700, 700); onemli('tokyo-baski', 410, 502, 700, 700); });
      const kaldir = k.p(1, 0.8, yumusak);
      if (kaldir > 0) donustur(ara(60 + (m.x + m.w / 2) * s, 1060, kaldir), ara(152 + (m.y + m.h / 2) * s, 480, kaldir), 0, ara(s, 0.92, kaldir), () => { g.drawImage(G.img.tokyo_levha, -m.w / 2, -m.h / 2, m.w, m.h); onemli('tokyo-levha', 0, 0, m.w * 0.9, m.h * 0.9, 'tokyo'); });
      koy(k.pat(2), 1590, 395, () => ucgen(0, 0, 270, LEVHA.beyaz, LEVHA.kirmizi, 0.9, [['止まれ', -0.3, 0.34, LEVHA.beyaz, 'MPlus'], ...(k.var(3) ? [['STOP', 0.07, 0.2, LEVHA.beyaz]] : [])]));
      koy(k.pat(0), 1180, 150, () => serit('JAPAN', 0, 0, { boy: 90 }));
      koy(k.pat(4), 1590, 815, () => serit('NEWER SIGNS: + STOP', 0, 0, { boy: 44, ...kartRengi() }));
      kunye('PHOTO: NESNAD', 'CC BY 3.0, resized, cut-out', 60, 26, SOL);
      rec(1896, 26, 'sign drawing');
    },
  },
  // ------------------------------------------------------------ kapanış
  Close_0: {
    gecis: 'perde',
    olay: (k) => [0.1, k.soz('corner') - 0.15, k.soz('red') - 0.15, k.soz('without') - 0.15, k.soz('twice') - 0.15],
    ciz(k) {
      const g = G.g, z = k.yum(0.2, k.d + 0.2), f = usSahne(ara(1.2426, 0.8, z), ara(960, 1192, z), ara(470, 520, z), 0, 0);
      const mx = f.x + 1490 * f.s, my = f.y + 875 * f.s;
      if (k.var(2)) halka(mx, my, f.r * 1.28, f.r * 1.2, k.p(2, 0.9), { renk: '#ffffff', kalin: 11 });
      koy(k.pat(1), 380, 190, () => serit('YOUR CORNER', 0, 0, { boy: 66, ...kartRengi() }));
      koy(k.pat(3), 380, 450, () => serit('RED', 0, 0, { boy: 120, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz, aci: -2 }));
      koy(k.pat(4), 410, 690, () => serit('WON TWICE', 0, 0, { boy: 96 }));
      kunye('PHOTO: M. BUCKAWICKI', 'CC0', 1896, 24);
    },
  },
  Close_1: {
    gecis: 'devam',
    olay: (k) => [k.soz('see') - 0.25, k.soz('And') - 0.1, k.soz('color') - 0.05, k.soz('last') - 0.1],
    ciz(k) {
      usSahne(0.8, 1192, 520, 0, 0);
      const madde = (p, y, s, simge) => koy(p, 400, y, () => { kart(0, 0, 640, 220, { yirtik: true, aci: -1, tohum: y }); donustur(-200, 0, 0, 1, simge); yaz(s, 90, 0, { tur: 'baslik', boy: 96, renk: G.T.kartInk, grup: s }); });
      madde(k.pat(0), 330, 'SEEN', () => goz(0, 0, G.T.kartInk));
      madde(k.pat(2), 620, 'LASTS', () => gunes(0, 0, k.s * 20, G.T.kartInk));
      if (k.var(1)) halka(400, 330, 355, 140, k.p(1, 0.6));
      if (k.var(3)) halka(400, 620, 355, 140, k.p(3, 0.6));
      kunye('PHOTO: M. BUCKAWICKI', 'CC0', 1896, 24);
    },
  },
  Close_2: {
    olay: (k) => [0.05, k.soz('object') - 0.15, k.soz('used') - 0.1, k.soz('Tell') - 0.15, k.soz('comments') - 0.1],
    ciz(k) {
      const g = G.g;
      koy(k.pat(0), 640, 190, () => serit('YOUR TURN', 0, 0, { boy: 96 }));
      gel(k.p(1, 0.5), -900, 0, () => {
        kart(640, 530, 1000, 420, { yirtik: true, aci: -1.2, tohum: 212 });
        donustur(640, 530, -1.2, 1, () => ['WHAT USED TO LOOK', 'COMPLETELY', 'DIFFERENT?'].forEach((s, i) => yaz(s, 0, -118 + i * 118, { tur: 'baslik', boy: 70, renk: G.T.kartInk, grup: 'soru' })));
      });
      const p = k.p(2, 1.2, (v) => v);
      if (p > 0) { cizgi(1340, 300, 1790, 292, p * 4, { renk: G.T.ink, kalin: 9 }); cizgi(1790, 292, 1796, 740, p * 4 - 1, { renk: G.T.ink, kalin: 9 }); cizgi(1796, 740, 1332, 748, p * 4 - 2, { renk: G.T.ink, kalin: 9 }); cizgi(1332, 748, 1340, 300, p * 4 - 3, { renk: G.T.ink, kalin: 9 }); }
      koy(k.pat(3), 1565, 520, () => { yaz('?', 0, 0, { tur: 'baslik', boy: 260, renk: G.T.vurgu, grup: 'soru' }); onemli('soru-cerceve', 0, 0, 440, 440, 'soru'); });
      koy(k.pat(4), 960, 842, () => serit('TELL ME IN THE COMMENTS', 0, 0, { boy: 52, zemin: G.T.vurgu, renk: G.T.vurguInk }));
    },
  },
  Close_3: {
    gecis: 'ileri',
    olay: (k) => [0.05, k.soz('keyboard') - 0.15, k.soz('fingers') - 0.15, k.soz('really') - 0.15, k.soz('slow') - 0.1],
    ciz(k) {
      const g = G.g;
      koy(k.pat(0), 300, 120, () => serit('NEXT TIME', 0, 0, { boy: 74 }));
      ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].forEach((sira, r) => [...sira].forEach((harf, i) => {
        const x = 300 + r * 48 + i * 146, y = 448 + r * 152, ilk = r === 0 && i < 6, vur = ilk ? k.q(k.o[2] + i * 0.13, 0.2) * (1 - k.q(k.o[2] + i * 0.13 + 0.25, 0.2)) : 0;
        koy(k.q(k.o[1] + (i + r * 2) * 0.05, 0.3), x, y + vur * 12, () => {
          golgeli(() => { g.fillStyle = ilk && k.var(3) ? G.T.vurgu : '#232426'; g.beginPath(); g.roundRect(-65, -65, 130, 130, 26); g.fill(); });
          yaz(harf, 0, 0, { tur: 'baslik', boy: 62, renk: '#f4eee0', grup: 'tus' + harf });
          onemli('tus' + harf, 0, 0, 130, 130, 'tus' + harf);
        });
      }));
      koy(k.pat(4), 960, 262, () => serit('BUILT TO SLOW YOU DOWN?', 0, 0, { boy: 78 }));
      rec(1896, 26, 'keyboard drawing');
    },
  },
};
