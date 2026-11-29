// Shape, Code, Yellow
import { G, donustur, saydam, kart, serit, yaz, damga, cizgi, halka, ok, carpi, belge, onemli, geceZemin, far, golgeli, rng, ara, kisit, gir, yumusak, LEVHA } from './motor.js';
import { levha, koseler, yol, MODERN, SARI } from './levha.js';
import { koy, gel, rec, asil, kunye, alinti, numune, sekil, yolCiz, dilim, karistir } from './ortak.js';

const acik = () => LEVHA.beyaz;

export const PLAN2 = {
  // ------------------------------------------------------------ şekil
  Shape_0: {
    gecis: 'perde',
    olay: (k) => [0, k.soz('eight sides') - 0.2, k.soz('often'), k.soz('more sides') - 0.2, k.soz('greater')],
    ciz(k) {
      const x = 590, y = 480, r = 320;
      koy(k.pat(0), x, y, () => levha(0, 0, r, { zemin: LEVHA.beyaz, kenar: LEVHA.siyah, dis: LEVHA.beyaz, yazi: '', id: 's0' }));
      const ko = koseler('sekizgen', r), p = k.p(1, 1.5, (v) => v);
      for (let i = 0; i < 8; i++) {
        const v = p * 8 - i; if (v <= 0) continue;
        const a = ko[i], b = ko[(i + 1) % 8], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, u = Math.hypot(mx, my);
        cizgi(x + a[0], y + a[1], x + b[0], y + b[1], v, { kalin: 15, titreme: 2 });
        koy(Math.min(1, v), x + mx / u * (u + 62), y + my / u * (u + 62), () => yaz(String(i + 1), 0, 0, { tur: 'baslik', boy: 54 }));
      }
      koy(k.pat(0), 1420, 200, () => serit('WHY EIGHT?', 0, 0, { boy: 90, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3), 1420, 470, () => serit(['MORE SIDES =', 'MORE DANGER?'], 0, 0, { boy: 86 }));
      if (k.var(2)) damga('populer', 1210, 660, { olcek: 1.25 });
      if (k.var(4)) cizgi(1080, 590, 1770, 580, k.p(4, 0.7), { kalin: 12 });
    },
  },
  Shape_1: {
    olay: (k) => [k.soz('circle') - 0.1, k.soz('railroads') - 0.1, k.soz('eight-sided') - 0.3, k.soz('diamond') - 0.2, k.soz('four') - 0.15],
    ciz(k) {
      damga('populer', 1896, 26, { hiza: 'sag' });
      ok(115, 830, 115, 190, k.p(0, 0.9), { egri: 0, renk: G.T.ink, kalin: 14, uc: 46 });
      koy(k.pat(0), 340, 92, () => serit('MORE DANGER', 0, 0, { boy: 52 }));
      const basamak = (x, y, p) => koy(p, x, y, () => kart(0, 0, 470, 54, { yirtik: true, aci: 0.4, tohum: x }));
      basamak(440, 560, k.pat(0)); basamak(980, 690, k.pat(2)); basamak(1520, 810, k.pat(3));
      koy(k.pat(0), 440, 375, () => sekil('daire', 0, 0, 155, acik(), LEVHA.siyah, 12));
      koy(k.pat(0, 0.6), 440, 375, () => yaz('∞', 0, 0, { tur: 'baslik', boy: 170, renk: LEVHA.siyah, grup: 'sekil440:375' }));
      koy(k.pat(1), 440, 640, () => serit('RAILROAD', 0, 0, { tur: 'mono', boy: 34, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(2), 980, 495, () => sekil('sekizgen', 0, 0, 165, acik(), LEVHA.siyah, 12));
      koy(k.pat(2, 0.6), 980, 495, () => yaz('8', 0, 0, { tur: 'baslik', boy: 150, renk: LEVHA.siyah }));
      koy(k.pat(2), 980, 770, () => serit('STOP', 0, 0, { tur: 'mono', boy: 34, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3), 1520, 600, () => sekil('elmas', 0, 0, 180, acik(), LEVHA.siyah, 12));
      koy(k.pat(4), 1520, 600, () => yaz('4', 0, 0, { tur: 'baslik', boy: 150, renk: LEVHA.siyah }));
    },
  },
  Shape_2: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('square') - 0.1, k.soz('four') - 0.1, k.soz('different job') - 0.1, k.soz('Counting'), k.soz('apart') - 0.3],
    ciz(k) {
      koy(k.pat(0), 600, 430, () => sekil('elmas', 0, 0, 250, acik(), LEVHA.siyah, 14));
      koy(k.pat(0, 0.6), 600, 430, () => yaz('4', 0, 0, { tur: 'baslik', boy: 190, renk: LEVHA.siyah }));
      koy(k.pat(1), 1320, 430, () => sekil('kare', 0, 0, 250, acik(), LEVHA.siyah, 14));
      koy(k.pat(2), 1320, 430, () => yaz('4', 0, 0, { tur: 'baslik', boy: 190, renk: LEVHA.siyah }));
      if (k.var(2)) { halka(600, 430, 120, 130, k.p(2, 0.6)); halka(1320, 430, 120, 130, k.p(2, 0.6)); }
      koy(k.pat(3), 600, 745, () => serit(['PRECAUTION', 'AT ALL TIMES'], 0, 0, { boy: 44, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.q(k.o[3] + 0.35, 0.4), 1320, 745, () => serit(['NOW AND THEN:', 'A LITTLE EXTRA CARE'], 0, 0, { boy: 44, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(4), 960, 104, () => serit('SAME COUNT, DIFFERENT JOB', 0, 0, { boy: 70 }));
      if (k.var(5)) carpi(960, 430, 74, k.p(5, 0.6), { kalin: 22 });
      rec(1880, 800, 'jobs: Hawkins (1992)', { olcek: 0.92 });
    },
  },
  Shape_3: {
    olay: (k) => [0.1, k.soz('circles') - 0.1, k.soz('octagons') - 0.1, k.soz('partly') - 0.2, k.soz('wasting') - 0.1],
    ciz(k) {
      const g = G.g, u = 262;
      const levhaPay = (x, ad, kesP, dusP) => {
        const y = 495;
        kart(x, y, u * 2, u * 2, { renk: '#c9c6bd', doku: true });
        onemli('sac' + x, x, y, u * 2, u * 2);
        const ic = yol(ad, ad === 'sekizgen' ? u / Math.cos(Math.PI / 8) : u);
        if (kesP > 0) { g.save(); g.translate(x, y); g.lineWidth = 9; g.strokeStyle = G.T.ad === 'b' ? '#17181a' : G.T.ink; const c = 2 * Math.PI * u * 1.08; g.setLineDash([c * kesP, c]); g.stroke(ic); g.restore(); }
        if (dusP > 0) {
          for (let i = 0; i < 4; i++) {          // artık köşeler düşer
            const sx = [-1, 1, 1, -1][i], sy = [-1, -1, 1, 1][i];
            g.save(); g.translate(x + sx * dusP * 62, y + sy * dusP * 26 + dusP * dusP * 52); g.translate(sx * u * 0.7, sy * u * 0.7); g.rotate(sx * sy * dusP * 0.2); g.translate(-sx * u * 0.7, -sy * u * 0.7);
            const kose = new Path2D(); kose.rect(sx < 0 ? -u : 0, sy < 0 ? -u : 0, u, u);
            g.clip(kose); const d = new Path2D(); d.rect(-u, -u, 2 * u, 2 * u); d.addPath(ic); g.fillStyle = G.T.vurgu; g.fill(d, 'evenodd'); g.restore();
          }
          g.save(); g.translate(x, y); golgeli(() => { g.fillStyle = LEVHA.beyaz; g.fill(ic); }, 0.7 * dusP); g.lineWidth = 7; g.strokeStyle = LEVHA.siyah; g.stroke(ic); g.restore();
        }
      };
      koy(k.pat(0), 560, 495, () => donustur(-560, -495, 0, 1, () => levhaPay(560, 'daire', k.p(1, 0.8), k.p(4, 0.8, gir))));
      koy(k.pat(0), 1360, 495, () => donustur(-1360, -495, 0, 1, () => levhaPay(1360, 'sekizgen', k.p(2, 0.8), k.p(4, 0.8, gir))));
      if (!k.var(3)) koy(k.pat(0), 960, 104, () => serit('THE RANKING: DOCUMENTED', 0, 0, { boy: 70, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3), 960, 104, () => serit('MOST CUTTING, MOST WASTE', 0, 0, { boy: 70 }));
      koy(k.pat(0), 470, 870, () => serit('ACCORDING TO H. GENE HAWKINS JR.', 0, 0, { tur: 'mono', boy: 30, zemin: G.T.kart, renk: G.T.kartInk, aci: 0 }));
      rec(1860, 840);
    },
  },
  Shape_4: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('also') - 0.1, k.soz('shapes'), k.soz('least') - 0.1],
    ciz(k) {
      const az = { 3: 'daire', 12: 'sekizgen', 22: 'daire', 26: 'sekizgen' }, r = rng(5);
      for (let i = 0; i < 32; i++) {
        const x = 260 + (i % 8) * 200, y = 250 + Math.floor(i / 8) * 165, ozel = az[i];
        const ad = ozel || ['elmas', 'kare', 'elmas'][Math.floor(r() * 3)];
        koy(k.q(k.o[0] + (i % 8) * 0.07, 0.35), x, y, () => {
          if (ozel) { const v = k.p(1, 0.5); donustur(0, 0, 0, 1 + 0.16 * v, () => sekil(ad, 0, 0, 66, v > 0.4 ? G.T.vurgu : LEVHA.beyaz, LEVHA.siyah, 7)); }
          else saydam(1 - 0.5 * k.p(3, 0.6), () => sekil(ad, 0, 0, 66, LEVHA.beyaz, '#57534a', 5));
        });
      }
      koy(k.pat(2), 960, 100, () => serit('FEWEST INSTALLED', 0, 0, { boy: 78 }));
      if (k.var(3)) for (const i of Object.keys(az)) halka(260 + (i % 8) * 200, 250 + Math.floor(i / 8) * 165, 104, 96, k.p(3, 0.7));
      rec(1600, 842);
      koy(1, 700, 872, () => serit('ILLUSTRATION, NOT A COUNT', 0, 0, { tur: 'mono', boy: 30, zemin: G.T.kart, renk: G.T.kartInk, aci: 0 }), 1);
    },
  },
  Shape_5: {
    olay: (k) => [0, k.soz('barely') - 0.1, k.soz('drivers'), k.soz('shape') - 0.1, k.soz("couldn't") - 0.1],
    ciz(k) {
      const g = G.g; geceZemin(); yolCiz(0);
      const x = 1180, y = 420, r = 250;
      g.fillStyle = '#3a3d42'; g.fillRect(x - 13, y + 200, 26, 380);
      const isik = 0.25 + 0.75 * k.p(1, 1.2, yumusak);
      far(300, 1010, x - 60, y + 40, 0.17, isik);
      donustur(x, y, 0, 1, () => {
        g.fillStyle = `rgb(${46 + 52 * isik | 0},${48 + 50 * isik | 0},${52 + 42 * isik | 0})`; g.fill(yol('sekizgen', r));
        // yazı okunmuyor: harf yerine yumuşak lekeler
        for (let i = 0; i < 4; i++) { const gr = g.createRadialGradient(-135 + i * 90, 0, 4, -135 + i * 90, 0, 70); gr.addColorStop(0, `rgba(24,24,26,${0.62 * isik})`); gr.addColorStop(1, 'rgba(24,24,26,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(-135 + i * 90, 0, 52, 84, 0, 0, 7); g.fill(); }
        onemli('gece-levha', 0, 0, r * 1.85, r * 1.85);
      });
      if (k.var(3)) { const ko = koseler('sekizgen', r + 14), p = k.p(3, 0.9, (v) => v); for (let i = 0; i < 8; i++) cizgi(x + ko[i][0], y + ko[i][1], x + ko[(i + 1) % 8][0], y + ko[(i + 1) % 8][1], p * 8 - i, { kalin: 13, titreme: 2 }); }
      koy(k.pat(3), 450, 280, () => serit(['SHAPE:', 'READABLE'], 0, 0, { boy: 70, zemin: G.T.vurgu, renk: G.T.vurguInk }));
      koy(k.pat(4), 450, 560, () => serit(['WORDS:', 'NOT'], 0, 0, { boy: 70, zemin: '#efe9da', renk: '#17181a' }));
      koy(k.pat(1), 1640, 740, () => serit('BARELY LIT', 0, 0, { boy: 52, zemin: '#efe9da', renk: '#17181a', aci: 2 }));
      rec(1896, 26, 'night drawing');
    },
  },
  // ------------------------------------------------------------ 1924 renk kodu
  Code_0: {
    gecis: 'perde',
    olay: (k) => [0.1, k.soz('December') - 0.1, k.soz('national'), k.soz('conference'), k.soz('Washington') - 0.1],
    ciz(k) {
      gel(k.p(0, 0.5), -800, 0, () => belge('k1924_kapak', 440, 485, 440, { aci: -2.5 }));
      asil(60, 26, 'conference report', { hiza: 'sol' });
      koy(k.pat(1), 1330, 180, () => serit('DECEMBER 1924', 0, 0, { boy: 100 }));
      gel(k.p(2, 0.5), 900, 0, () => dilim('k1924_kapak', [0.095, 0.102, 0.875, 0.262], 1290, 485, 920, { aci: 0.7 }));
      if (k.var(3)) cizgi(900, 642, 1690, 650, k.p(3, 0.7), { kalin: 11 });
      gel(k.p(4, 0.5), 900, 0, () => dilim('k1924_kapak', [0.3, 0.832, 0.67, 0.9], 1290, 785, 560, { aci: -0.7 }));
      if (k.var(4)) cizgi(1080, 884, 1500, 878, k.q(k.o[4] + 0.3, 0.6), { kalin: 11 });
    },
  },
  Code_1: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('Secretary') - 0.1, k.soz('Herbert') - 0.15, k.soz('Hoover')],
    ciz(k) {
      const g = G.g, m = G.meta.foto.hoover_kesme, H0 = 800, s = H0 / G.meta.foto.hoover.h, w0 = G.meta.foto.hoover.w * s, x0 = 620 - w0 / 2, y0 = 90;
      const sok = k.p(2, 0.6);
      saydam(1 - sok * 0.84, () => { golgeli(() => { g.fillStyle = '#f4eee0'; g.fillRect(x0 - 12, y0 - 12, w0 + 24, H0 + 24); }); g.drawImage(G.img.hoover_nokta, x0, y0, w0, H0); });
      if (sok > 0) donustur(x0 + (m.x + m.w / 2) * s + 40 * sok, y0 + (m.y + m.h / 2) * s - 6 * sok, 0, 1 + 0.015 * sok, () => g.drawImage(G.img.hoover_kesme, -m.w * s / 2, -m.h * s / 2, m.w * s, m.h * s));
      onemli('hoover', 620, y0 + H0 / 2, w0, H0);
      koy(k.pat(1), 1400, 300, () => serit(['SECRETARY', 'OF COMMERCE'], 0, 0, { boy: 66, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(2), 1400, 510, () => serit('HERBERT HOOVER', 0, 0, { boy: 78 }));
      koy(k.pat(2), 1400, 620, () => serit('on the left, in a 1924 photo', 0, 0, { tur: 'mono', boy: 30, zemin: G.T.kart, renk: G.T.kartInk }));
      gel(k.p(3, 0.5), 0, 500, () => dilim('k1924_kapak', [0.22, 0.45, 0.76, 0.548], 1400, 790, 660, { aci: -1 }));
      kunye('PHOTO: NATIONAL PHOTO CO.', 'PUBLIC DOMAIN', 1896, 24);
      if (k.var(3)) asil(1890, 128, '1924 report');
    },
  },
  Code_2: {
    olay: (k) => [0.1, k.soz('color code') - 0.2, k.soz('red meant') - 0.1, k.soz('stop') - 0.1],
    ciz(k) {
      koy(k.pat(0), 620, 120, () => serit('THE COLOR CODE', 0, 0, { boy: 80 }));
      gel(k.p(0, 0.5), 0, 700, () => belge('k1924_renk', 960, 435, 1560, { kes: [0.85, 0.968], aci: -0.5, vurgu: [['kod', k.p(1, 1.2, (v) => v)], ['kirmizi', k.p(2, 0.6, (v) => v)]] }));
      koy(k.pat(3), 880, 775, () => numune(0, 0, 820, 200, LEVHA.kirmizi, ['RED = STOP'], { boy: 100, aci: -1.2 }));
      asil(1896, 26, 'December 1924');
      if (k.var(3)) rec(1880, 800, 'color swatch');
    },
  },
  Code_3: {
    gecis: 'devam',
    olay: (k) => [0.05, k.soz('white') - 0.1, k.soz('red stop') - 0.1, k.soz('entrances') - 0.1, k.soz('highways')],
    ciz(k) {
      gel(k.p(0, 0.5), -900, 0, () => dilim('k1924_renk2', [0.025, 0.134, 0.997, 0.232], 670, 300, 1220, { aci: -0.6, vurgu: [['beyaz', k.p(1, 0.9, (v) => v)]] }));
      gel(k.p(2, 0.45), -900, 0, () => dilim('k1924_renk2', [0.025, 0.398, 0.997, 0.49], 670, 520, 1220, { aci: 0.5, vurgu: [['durak', k.q(k.o[2] + 0.35, 1.4, (v) => v)]] }));
      koy(k.pat(1), 1580, 430, () => numune(0, 0, 520, 440, LEVHA.kirmizi, ['STOP'], { boy: 150, aci: 2 }));
      koy(k.pat(2), 1580, 750, () => serit('COLORS ONLY', 0, 0, { tur: 'mono', boy: 34, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3), 670, 750, () => serit('AT THROUGH HIGHWAYS', 0, 0, { boy: 70 }));
      asil(60, 26, 'December 1924', { hiza: 'sol' });
      if (k.var(1)) rec(1896, 26, 'colors only');
    },
  },
  Code_4: {
    olay: (k) => [0, k.soz("today's"), k.soz('thirty') - 0.15, k.soz('cross') - 0.25, k.soz('answer A') - 0.05],
    ciz(k) {
      koy(k.pat(0), 400, 360, () => numune(0, 0, 430, 340, LEVHA.kirmizi, ['STOP'], { boy: 120, aci: -2 }));
      koy(k.pat(0), 400, 600, () => serit('1924: RECOMMENDED', 0, 0, { boy: 44, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(1), 1520, 350, () => levha(0, 0, 200, { ...MODERN, id: 'c4' }));
      koy(k.pat(1), 1520, 600, () => serit('1954: THE STANDARD', 0, 0, { boy: 44, zemin: G.T.kart, renk: G.T.kartInk }));
      if (k.var(2)) ok(680, 350, 1250, 350, k.p(2, 0.8), { egri: -90, kalin: 13 });
      koy(k.pat(2), 960, 150, () => serit('30 YEARS', 0, 0, { boy: 100 }));
      koy(k.pat(3), 960, 780, () => { kart(0, 0, 660, 200, { yirtik: true, aci: 1, tohum: 12 }); yaz('A', -240, 0, { tur: 'baslik', boy: 110, renk: G.T.ad === 'b' ? '#0f8c9d' : G.T.vurgu, grup: 'kartA' }); ['NOBODY HAD', 'THOUGHT OF RED'].forEach((s, i) => yaz(s, 80, -34 + i * 68, { tur: 'etiket', boy: 52, renk: G.T.kartInk, grup: 'kartA' })); });
      if (k.var(4)) carpi(960, 780, 105, k.p(4, 0.6), { renk: LEVHA.kirmizi, kalin: 26 });
      rec(1896, 26, 'sign drawing');
    },
  },
  // ------------------------------------------------------------ sarı kazanır
  Yellow_0: {
    gecis: 'perde',
    olay: (k) => [0, k.soz('few weeks') - 0.1, k.soz('state') - 0.1, k.soz('officials'), k.soz('different') - 0.15],
    ciz(k) {
      koy(k.pat(1), 960, 108, () => serit('A FEW WEEKS EARLIER', 0, 0, { boy: 84 }));
      koy(k.pat(0), 1420, 440, () => numune(0, 0, 560, 430, LEVHA.kirmizi, ['RED'], { boy: 140, aci: 1.5 }));
      koy(k.pat(0), 1420, 760, () => serit(['DECEMBER 1924', 'SAFETY CONFERENCE'], 0, 0, { boy: 48, zemin: G.T.kart, renk: G.T.kartInk }));
      gel(k.p(2, 0.55), -1000, 0, () => numune(500, 440, 560, 430, LEVHA.sari, ['YELLOW'], { boy: 104, yaziRenk: LEVHA.siyah, aci: -1.5 }));
      gel(k.p(3, 0.5), -900, 0, () => serit(['NOVEMBER 1924', 'STATE OFFICIALS'], 500, 760, { boy: 48, zemin: G.T.kart, renk: G.T.kartInk }));
      if (k.var(4)) halka(500, 445, 350, 245, k.p(4, 0.7));
      rec(1896, 26, 'summary cards');
    },
  },
  Yellow_1: {
    gecis: 'ileri',
    olay: (k) => [0, k.soz('light up') - 0.2, k.soz('chose red') - 0.15, k.soz("don't") - 0.1, k.soz('lemon') - 0.2],
    ciz(k) {
      const g = G.g; geceZemin();
      koy(k.pat(0), 760, 100, () => serit('STATE OFFICIALS, 1924', 0, 0, { boy: 70, zemin: '#efe9da', renk: '#17181a' }));
      const yan = k.p(2, 0.5);
      koy(k.pat(1), 480, 455, () => {
        g.fillStyle = '#55585e'; g.fillRect(-18, 180, 36, 110);
        golgeli(() => { g.fillStyle = '#3b3e44'; g.beginPath(); g.roundRect(-195, -195, 390, 390, 54); g.fill(); });
        g.strokeStyle = '#8a8e96'; g.lineWidth = 10; g.beginPath(); g.roundRect(-190, -190, 380, 380, 50); g.stroke();
        g.fillStyle = '#17181b'; g.beginPath(); g.arc(0, 0, 160, 0, 7); g.fill();
        g.fillStyle = '#5a1c1c'; g.beginPath(); g.arc(0, 0, 132, 0, 7); g.fill();
        if (yan > 0) saydam(yan, () => {
          const gr = g.createRadialGradient(0, 0, 30, 0, 0, 250); gr.addColorStop(0, '#ff8a70'); gr.addColorStop(0.3, '#ff3b30'); gr.addColorStop(0.52, '#e62b22'); gr.addColorStop(0.54, 'rgba(255,59,48,.30)'); gr.addColorStop(1, 'rgba(255,59,48,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 250, 0, 7); g.fill();
          g.strokeStyle = '#ff5a4a'; g.lineWidth = 12; g.lineCap = 'round';
          for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + Math.PI / 12; g.beginPath(); g.moveTo(Math.cos(a) * 232, Math.sin(a) * 232); g.lineTo(Math.cos(a) * (268 + 8 * Math.sin(k.s * 5 + i)), Math.sin(a) * (268 + 8 * Math.sin(k.s * 5 + i))); g.stroke(); }
        });
        onemli('isikli', 0, 0, 380, 380);
      });
      koy(k.pat(2), 480, 790, () => serit('LIT: RED', 0, 0, { boy: 76, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz }));
      koy(k.pat(3), 1420, 455, () => levha(0, 0, 255, { zemin: karistir('#8f8b7d', LEVHA.sari, k.p(4, 0.7, yumusak)), dis: karistir('#8f8b7d', LEVHA.sari, k.p(4, 0.7, yumusak)), kenar: LEVHA.siyah, yaziRenk: LEVHA.siyah, id: 'y1' }));
      koy(k.pat(4), 1420, 790, () => serit('UNLIT: LEMON YELLOW', 0, 0, { boy: 66, zemin: LEVHA.sari, renk: LEVHA.siyah }));
      rec(1896, 26, 'summary drawing');
    },
  },
  Yellow_2: {
    gecis: 'devam',
    olay: (k) => [0, k.soz('reason') - 0.1, k.soz('unlit') - 0.15, k.soz('see it') - 0.2, k.soz('headlights') - 0.2],
    ciz(k) {
      const g = G.g; geceZemin(); yolCiz(Math.max(0, k.s) * 1.4);
      const yak = k.p(4, 0.8, yumusak), x = 1500, y = 380, sari = karistir('#2c2712', LEVHA.sari, 0.12 + 0.88 * yak);
      g.fillStyle = '#3a3d42'; g.fillRect(x - 10, y + 150, 20, 340);
      levha(x, y, 190, { zemin: sari, dis: sari, kenar: '#14130f', yaziRenk: '#14130f', id: 'y2' });
      far(620, 1060, ara(900, x - 40, yak), ara(620, y + 60, yak), 0.15, 0.55 + 0.45 * k.p(3, 0.5));
      far(1060, 1060, ara(1150, x + 40, yak), ara(640, y + 20, yak), 0.15, 0.55 + 0.45 * k.p(3, 0.5));
      koy(k.pat(1), 560, 110, () => serit('THEIR REASON', 0, 0, { boy: 74, zemin: '#efe9da', renk: '#17181a' }));
      gel(k.p(2, 0.5), -1100, 0, () => alinti(['“…the effectiveness of non-luminous', 'signs depends upon visibility at night', 'under automobile headlights…”'], 'STATE OFFICIALS, 1924 (IN A 1925 REPORT)', 560, 390, { boy: 46 }));
      koy(k.pat(4), 520, 690, () => serit('SEEN BY HEADLIGHTS', 0, 0, { boy: 66, zemin: G.T.vurgu, renk: G.T.vurguInk }));
      rec(1896, 26, 'night drawing, re-typed quote');
    },
  },
  Yellow_3: {
    olay: (k) => [0.1, k.soz('manual') - 0.1, k.soz('rural') - 0.1, k.soz('yellow') - 0.2, k.soz('black') - 0.1],
    ciz(k) {
      const g = G.g;
      gel(k.p(0, 0.55), -900, 0, () => {
        const b = belge('r1927_levha', 470, 480, 820, { kes: [0.24, 0.75] });
        const p = k.p(3, 0.9, yumusak);
        if (p > 0) {        // taranmış çizimin içine sarı: sonradan eklenen renk (ekranda belirtilir)
          const n = [[640, 635], [940, 635], [1145, 840], [1145, 1130], [928, 1338], [635, 1338], [428, 1130], [432, 840]];
          g.save(); g.beginPath(); g.rect(b.X(0.25), b.Y(0.24), (b.X(0.82) - b.X(0.25)) * p, b.h); g.clip();
          g.globalCompositeOperation = 'multiply'; g.fillStyle = LEVHA.sari; g.beginPath();
          n.forEach(([x, y], i) => (i ? g.lineTo(b.X(x / 1500), b.Y(y / 1942)) : g.moveTo(b.X(x / 1500), b.Y(y / 1942)))); g.closePath(); g.fill(); g.restore();
        }
      });
      koy(k.pat(1), 1390, 150, () => serit('1927', 0, 0, { boy: 130 }));
      koy(k.pat(2), 1390, 305, () => serit('RURAL HIGHWAYS', 0, 0, { boy: 54, zemin: G.T.kart, renk: G.T.kartInk }));
      gel(k.p(3, 0.5), 900, 0, () => dilim('r1927_renk', [0.155, 0.628, 0.785, 0.756], 1390, 505, 990, { aci: 0.6, vurgu: [['sari', k.q(k.o[3] + 0.2, 1.0, (v) => v)], ['siyahsari', k.p(4, 0.7, (v) => v)]] }));
      koy(k.pat(4), 1390, 710, () => serit('BLACK ON YELLOW', 0, 0, { boy: 76, zemin: LEVHA.sari, renk: LEVHA.siyah }));
      asil(1880, 822, '1927 manual');
      if (k.var(3)) rec(300, 790, 'yellow added by us', { hiza: 'sol' });
    },
  },
};
