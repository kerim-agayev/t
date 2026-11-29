// Hook, Chaos, Trip
import { G, donustur, saydam, kart, serit, yaz, damga, cizgi, halka, ok, carpi, belge, tamFoto, kesme, onemli, zemin, golgeli, yazitipi, ara, kisit, cik, yumusak, LEVHA } from './motor.js';
import { levha, koseler, yol, MODERN, SARI, BEYAZ } from './levha.js';
import { koy, gel, rec, asil, kunye, alinti, numune, sekil } from './ortak.js';

// güncel levha fotoğrafı (2400x1800) içindeki levha merkezi ve yarı genişliği
const US = { x: 1490, y: 875, yari: 269 };
const US_KOSE = [[575, 246], [664, 256], [724, 324], [733, 417], [679, 483], [580, 475], [515, 408], [509, 307]];
export function usSahne(s, cx, cy, nokta, kagit, kesmeAlfa = 1) {
  const g = G.g, x = cx - US.x * s, y = cy - US.y * s, w = 2400 * s, h = 1800 * s;
  g.drawImage(G.img.us_renk, x, y, w, h);
  saydam(nokta, () => g.drawImage(G.img.us_nokta, x, y, w, h));
  if (kagit > 0) donustur(0, 1140 * (1 - kagit), 0, 1, () => zemin());
  const m = G.meta.foto.us_levha;
  if (kagit > 0 || nokta > 0) saydam(kesmeAlfa, () => g.drawImage(G.img.us_levha, x + m.x * s, y + m.y * s, m.w * s, m.h * s));
  onemli('us-levha', cx, cy, US.yari * 1.9 * s, US.yari * 1.9 * s);
  return { x, y, s, r: US.yari * s };
}
const PD = 'PUBLIC DOMAIN';

export const PLAN1 = {
  Hook_0: {
    gecis: 'yok',
    olay: (k) => [0.35, k.soz('eight'), k.soz('bright') - 0.1, k.soz('one word') - 0.1],
    ciz(k) {
      const z = k.yum(0.7, k.d + 0.05);
      const f = usSahne(ara(0.8, 1.2426, z), ara(1192, 960, z), ara(520, 470, z), k.p(2, 0.5), k.p(3, 0.55));
      const pr = k.p(1, 0.9);
      if (pr > 0) {        // fotoğraftaki levhanın kendi köşeleri (hazirla.py kesme çokgeni), biraz dışarıda
        const ko = US_KOSE.map(([x, y]) => [f.x + (US.x + (x * 2.4 - US.x) * 1.075) * f.s, f.y + (US.y + (y * 2.4 - US.y) * 1.075) * f.s]);
        for (let i = 0; i < 8; i++) { const a = ko[i], b = ko[(i + 1) % 8]; cizgi(a[0], a[1], b[0], b[1], pr * 8 - i, { renk: G.T.vurgu, kalin: 10 }); }
      }
      const mx = f.x + US.x * f.s, my = f.y + US.y * f.s;
      koy(k.pat(0, 0.45), 500, 74, () => serit('WAS IT ALWAYS RED?', 0, 0, { boy: 64 }));
      koy(k.pat(1), 290, 330, () => serit('8 SIDES', 0, 0, { boy: 70, zemin: G.T.kart, renk: G.T.kartInk }));
      if (k.var(1)) ok(440, 350, mx - f.r - 20, my - f.r * 0.35, k.p(1, 0.6), { egri: -50 });
      koy(k.pat(2), 290, 650, () => serit('RED', 0, 0, { boy: 90, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz, aci: 1.5 }));
      koy(k.pat(3), 1640, 640, () => serit('1 WORD', 0, 0, { boy: 70, zemin: G.T.kart, renk: G.T.kartInk }));
      if (k.var(3)) cizgi(mx - f.r * 0.7, my + f.r * 0.44, mx + f.r * 0.7, my + f.r * 0.40, k.p(3, 0.6), { renk: G.T.vurgu, kalin: 14 });
      kunye('PHOTO: M. BUCKAWICKI', 'CC0', 1896, 24);
    },
  },
  Hook_1: {
    gecis: 'devam',
    olay: (k) => [0.1, k.soz('thirty') - 0.2, k.soz('standard'), k.soz('yellow') - 0.45],
    ciz(k) {
      const y = k.yum(k.o[1], k.o[1] + 0.8);
      const x = ara(960, 520, y), r = ara(361, 320, y);
      levha(x, 470, r, { ...MODERN, id: 'h1', boya: { p: k.p(3, 0.75, yumusak), zemin: LEVHA.sari, kenar: LEVHA.siyah, yaziRenk: LEVHA.siyah } });
      rec(x + 130, 830, undefined);
      const p1 = k.p(1, 0.7);
      if (p1 > 0) {
        cizgi(1050, 520, 1800, 520, p1, { renk: G.T.ink, kalin: 10 });
        koy(k.pat(1), 1100, 610, () => yaz('1927', 0, 0, { tur: 'baslik', boy: 76 }));
        koy(k.q(k.o[1] + 0.45, 0.4), 1740, 610, () => yaz('1954', 0, 0, { tur: 'baslik', boy: 76 }));
        for (const xx of [1050, 1800]) cizgi(xx, 485, xx, 555, p1 * 2 - (xx > 1100 ? 1 : 0), { renk: G.T.ink, kalin: 10 });
        koy(k.pat(2), 1420, 390, () => serit(['ALMOST', '30 YEARS'], 0, 0, { boy: 78 }));
      }
      koy(k.pat(3), 1420, 760, () => serit('YELLOW', 0, 0, { boy: 110, zemin: LEVHA.sari, renk: LEVHA.siyah, aci: -2 }));
    },
  },
  Hook_2: {
    olay: (k) => [0, k.soz('guess'), k.soz('open') - 0.1, k.soz('rulebooks')],
    ciz(k) {
      koy(k.pat(0), 480, 240, () => serit(['WHY', 'YELLOW?'], 0, 0, { boy: 128 }));
      koy(k.pat(1), 480, 650, () => levha(0, 0, 190, { ...SARI, id: 'h2' }));
      gel(k.p(1, 0.45), 0, -800, () => belge('r1927_kapak', 1150, 480, 430, { aci: -5 }));
      gel(k.p(2, 0.45), 0, -800, () => belge('s1930_kapak', 1390, 505, 370, { aci: 3.5 }));
      gel(k.p(3, 0.45), 0, -800, () => belge('m1954_kapak', 1625, 465, 440, { aci: -1.5 }));
      if (k.var(1)) asil(1880, 800);
      rec(760, 800, 'sign drawing');
    },
  },
  Hook_3: {
    olay: (k) => [0, k.soz('B:') - 0.1, k.soz('C:') - 0.1, k.soz('night') - 0.2],
    ciz(k) { kartlar(k, [k.pat(0), k.pat(1), k.pat(2)], k.p(1, 2.2, yumusak), k.p(3, 0.8)); koy(k.pat(0), 960, 96, () => serit('MAKE A GUESS', 0, 0, { boy: 72 })); },
  },
  Hook_4: {
    gecis: 'devam',
    olay: (k) => [0, k.d, k.d + 1, k.d + 2],
    ciz(k) {
      kartlar(k, [1, 1, 1], 1, 1);
      koy(k.pat(0), 520, 96, () => serit('PICK ONE', 0, 0, { boy: 78 }));
      for (let n = 0; n < 3; n++) {
        if (k.s >= k.o[n + 1] && (n === 2 || k.s < k.o[n + 2])) {
          const g = G.g, p = kisit((k.u - k.o[n + 1]) / 1);
          koy(k.pat(n + 1, 0.3), 1180, 94, () => { yaz(String(3 - n), 0, 0, { tur: 'baslik', boy: 88 }); g.strokeStyle = G.T.vurgu; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p)); g.stroke(); });
        }
      }
    },
  },
  Chaos_0: {
    gecis: 'perde',
    olay: (k) => [0.3, k.soz('1910s'), k.soz('national') - 0.2, k.soz('road signs')],
    ciz(k) {
      const z = k.yum(0, k.d + 0.4);
      tamFoto('detroit_nokta', ara(1.22, 1.06, z), ara(0.40, 0.56, z), 0.62);
      koy(k.pat(1), 380, 150, () => serit('1910s', 0, 0, { boy: 140 }));
      koy(k.pat(2), 960, 780, () => serit('NO NATIONAL RULEBOOK', 0, 0, { boy: 84 }));
      if (k.var(3)) cizgi(430, 858, 1500, 850, k.p(3, 0.7), { kalin: 13 });
      kunye('PHOTO: DETROIT, 1905-1915', 'DETROIT PUBLISHING CO. / PUBLIC DOMAIN', 1896, 24);
    },
  },
  Chaos_1: {
    olay: (k) => [0, k.soz('first') - 0.1, k.soz('Detroit'), k.soz('1915') - 0.15],
    ciz(k) {
      kart(520, 450, 880, 700, { aci: -2.2 });
      donustur(520, 450, -2.2, 1, () => { const g = G.g; g.drawImage(G.img.detroit_nokta, 260, 0, 1900, 1600, -415, -325, 830, 650); onemli('detroit-baski', 0, 0, 830, 650); });
      koy(k.pat(0), 520, 862, () => serit('DETROIT STREET, 1905-1915. NO SIGN SHOWN.', 0, 0, { tur: 'mono', boy: 27, zemin: G.T.kart, renk: G.T.kartInk, aci: 0.5 }));
      gel(k.p(1, 0.45), 700, 0, () => alinti(['“1915, the first STOP sign', 'appears in Detroit.”'], 'FEDERAL HIGHWAY ADMINISTRATION, MUTCD HISTORY', 1430, 340, { boy: 56, gen: 850 }));
      if (k.var(1)) rec(1896, 26, 're-typed quote');
      koy(k.pat(2), 1140, 700, () => serit('DETROIT', 0, 0, { boy: 66, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3), 1660, 690, () => serit('1915', 0, 0, { boy: 150, aci: 2 }));
      if (k.var(3)) halka(1660, 690, 245, 135, k.p(3, 0.7));
    },
  },
  Chaos_2: {
    olay: (k) => [0, k.soz('historian'), k.soz('little') - 0.1, k.soz('one place'), k.soz('next')],
    ciz(k) {
      gel(k.p(0, 0.45), 0, -500, () => alinti(['“There was, however, little coordination', 'in the use of these devices among', 'the different localities.”'], 'H. GENE HAWKINS JR., ITE JOURNAL, JULY 1992', 760, 260, { boy: 54 }));
      if (k.var(1)) rec(1880, 130, 're-typed quote, map illustration');
      // aynı harita parçaları birbirinden uzaklaşıyor: "bir yerden öbürüne uyum yok" benzetmesi (veri değil)
      const ac = k.p(2, 0.5) * 0.35 + k.p(3, 0.5) * 0.35 + k.p(4, 0.5) * 0.3;
      parcaHarita(960, 660, 0.74, ac);
      koy(k.pat(3), 270, 640, () => serit(['PLACE', 'TO PLACE'], 0, 0, { boy: 56 }));
    },
  },
  Trip_0: {
    gecis: 'perde',
    olay: (k) => [0, k.soz('Minnesota') - 0.1, k.soz('Wisconsin') - 0.1, k.soz('Indiana') - 0.1, k.soz('toured'), k.soz('common')],
    ciz(k) {
      const yer = harita(960, 505, 1.12, { Minnesota: k.p(1), Wisconsin: k.p(2), Indiana: k.p(3) });
      koy(k.pat(0), 960, 90, () => serit('FALL 1922', 0, 0, { boy: 80 }));
      isimKarti(k.pat(1), 'W. F. ROSENWALD', 'MINNESOTA', 330, 210, yer('Minnesota'));
      isimKarti(k.pat(2), 'J. T. DONAGHEY', 'WISCONSIN', 1590, 210, yer('Wisconsin'));
      isimKarti(k.pat(3), 'A. H. HINKLE', 'INDIANA', 1620, 740, yer('Indiana'));
      koy(k.pat(4), 400, 730, () => serit(['SEVERAL', 'STATES'], 0, 0, { boy: 60, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(5), 400, 862, () => serit('ONE SYSTEM?', 0, 0, { boy: 52 }));
      kunye('MAP: NATURAL EARTH', 'names: Hawkins (1992)', 1896, 24);
    },
  },
  Trip_1: {
    gecis: 'devam',
    olay: (k) => [0.1, k.soz('regional') - 0.1, k.soz('heard'), k.soz('agreed') - 0.15],
    ciz(k) {
      const z = k.yum(0, 1.4);
      const g = G.g; g.save(); k.kamera(ara(1, 1.9, z), ara(960, 1120, z), ara(540, 330, z)); harita(960, 505, 1.12, { Minnesota: 1, Wisconsin: 1, Indiana: 1 }, false); g.restore();
      koy(k.pat(0), 330, 180, () => serit('1923', 0, 0, { boy: 150 }));
      gel(k.p(1, 0.45), 900, 0, () => {
        kart(1300, 470, 960, 420, { yirtik: true, aci: 1.2 });
        donustur(1300, 470, 1.2, 1, () => ['MISSISSIPPI VALLEY', 'ASSOCIATION OF STATE', 'HIGHWAY DEPARTMENTS'].forEach((s, i) => yaz(s, 0, -105 + i * 100, { tur: 'baslik', boy: 62, renk: G.T.kartInk, grup: 'mvashd' })));
        rec(1760, 700, 'name card');
      });
      koy(k.pat(2), 330, 420, () => serit(['FINDINGS', 'HEARD'], 0, 0, { boy: 62, zemin: G.T.kart, renk: G.T.kartInk }));
      koy(k.pat(3, 0.35), 480, 770, () => serit('PLAN AGREED', 0, 0, { boy: 96, zemin: G.T.vurgu, renk: G.T.vurguInk, aci: -5 }));
    },
  },
  Trip_2: {
    olay: (k) => [k.soz('circle') - 0.1, k.soz('octagon') - 0.1, k.soz('Diamonds') - 0.1, k.soz('squares') - 0.1, k.soz('caution')],
    ciz(k) {
      saydam(1, () => serit('THE 1923 PLAN', 560, 104, { boy: 76 }));
      const veri = [['daire', 300, 'RAILROAD', 'CROSSING', 0], ['sekizgen', 740, 'STOP', '', 1], ['elmas', 1180, 'CAUTION', '', 2], ['kare', 1620, 'CAUTION', '', 3]];
      for (const [ad, x, a, b, n] of veri) {
        koy(k.pat(n), x, 440, () => sekil(ad, 0, 0, 180, LEVHA.beyaz, LEVHA.siyah, 12));
        koy(k.pat(n), x, 730, () => serit(b ? [a, b] : [a], 0, 0, { boy: 48, zemin: G.T.kart, renk: G.T.kartInk }));
      }
      if (k.var(4)) cizgi(1030, 828, 1790, 822, k.p(4, 0.6), { kalin: 12 });
      rec(1896, 26, 'shapes as listed by Hawkins (1992)');
    },
  },
  Trip_3: {
    gecis: 'devam',
    olay: (k) => [0.05, k.soz('yellow') - 0.15, k.soz('red') - 0.15, k.soz('black on') - 0.2],
    ciz(k) {
      const z = k.yum(0, 0.7);
      for (const [ad, x] of [['daire', 300], ['elmas', 1180], ['kare', 1620]]) saydam(1 - z * 1.4, () => sekil(ad, x + (x - 740) * z, 440, 180, LEVHA.beyaz, LEVHA.siyah, 12));
      levha(ara(740, 960, z), ara(440, 450, z), ara(180, 300, z), { ...BEYAZ, yazi: '', id: 't3' });
      koy(k.pat(0), 960, 105, () => serit('WHAT COLOR?', 0, 0, { boy: 76 }));
      koy(k.pat(1), 330, 440, () => { numune(0, 0, 420, 330, LEVHA.sari, ['YELLOW?'], { boy: 66, yaziRenk: LEVHA.siyah, aci: -2 }); });
      if (k.var(1)) carpi(330, 440, 170, k.p(1, 0.7), { renk: G.T.ink });
      koy(k.pat(2), 1590, 440, () => numune(0, 0, 420, 330, LEVHA.kirmizi, ['RED?'], { boy: 84 }));
      if (k.var(2)) carpi(1590, 440, 170, k.p(2, 0.7), { renk: G.T.ink });
      koy(k.pat(3), 960, 845, () => serit('BLACK ON WHITE', 0, 0, { boy: 76 }));
      rec(1896, 26, 'the 1923 color plan');
    },
  },
};

// ---------------------------------------------------------------- yardımcılar
function kartlar(k, goster, solma, gece) {
  const veri = [['A', ['NOBODY HAD', 'THOUGHT OF RED']], ['B', ['RED PAINT', 'KEPT FADING']], ['C', ['TOO HARD TO', 'SEE AT NIGHT']]];
  veri.forEach(([harf, satir], i) => {
    koy(goster[i], 360 + i * 600, 505, () => {
      kart(0, 0, 520, 640, { yirtik: true, aci: [-1.6, 0.8, -0.6][i], tohum: 300 + i });
      yaz(harf, 0, -205, { tur: 'baslik', boy: 170, renk: G.T.ad === 'b' ? '#0f8c9d' : G.T.vurgu, grup: 'kart' + i });
      satir.forEach((s, j) => yaz(s, 0, -60 + j * 70, { tur: 'etiket', boy: 58, renk: G.T.kartInk, grup: 'kart' + i }));
      const g = G.g;
      if (i === 0) { g.setLineDash([18, 14]); g.strokeStyle = G.T.kartInk; g.lineWidth = 6; g.strokeRect(-90, 100, 180, 160); g.setLineDash([]); yaz('?', 0, 180, { tur: 'baslik', boy: 100, renk: G.T.kartInk, grup: 'kart' + i }); }
      if (i === 1) { g.fillStyle = LEVHA.kirmizi; g.fillRect(-120, 100, 240, 160); g.fillStyle = `rgba(244,236,220,${0.85 * solma})`; g.fillRect(-120 + 240 * (1 - solma), 100, 240 * solma, 160); }
      if (i === 2) { g.fillStyle = '#10141b'; g.fillRect(-120, 100, 240, 160); donustur(0, 180, 0, 1, () => { g.fillStyle = `rgba(181,31,42,${0.85 - 0.6 * gece})`; g.fill(yol('sekizgen', 66)); }); }
    });
  });
}

let haritaYolu = null;
function eyaletYollari() {
  if (!haritaYolu) {
    haritaYolu = {};
    for (const [ad, halkalar] of Object.entries(G.veri.harita.eyalet)) {
      const p = new Path2D(); let sx = 0, sy = 0, n = 0, enb = halkalar.reduce((a, b) => (b.length > a.length ? b : a));
      for (const h of halkalar) { h.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); }
      for (const [x, y] of enb) { sx += x; sy += y; n++; }
      haritaYolu[ad] = { p, m: [sx / n, sy / n] };
    }
  }
  return haritaYolu;
}
/** ABD haritası (merkez, ölçek: 1 = 1000 px genişlik). vurgu: {eyalet: ilerleme}. Dönen: eyalet -> sahne koordinatı */
export function harita(cx, cy, s, vurgu = {}, denetle = true) {
  const g = G.g, Y = G.veri.harita.yukseklik, yollar = eyaletYollari();
  donustur(cx - 500 * s, cy - Y / 2 * s, 0, s, () => {
    golgeli(() => { g.fillStyle = G.T.harita; for (const e of Object.values(yollar)) g.fill(e.p); }, 0.5);
    g.strokeStyle = G.T.haritaCizgi; g.lineWidth = 1.6 / Math.max(1, s * 0.8);
    for (const [ad, e] of Object.entries(yollar)) { g.fillStyle = G.T.harita; g.fill(e.p); if (vurgu[ad] > 0) saydam(vurgu[ad], () => { g.fillStyle = G.T.vurgu; g.fill(e.p); }); g.stroke(e.p); }
    if (denetle) onemli('harita', 500, Y / 2, 1000, Y);     // yakınlaşan harita zemin sayılır
  });
  return (ad) => { const m = yollar[ad].m; return [cx - 500 * s + m[0] * s, cy - Y / 2 * s + m[1] * s]; };
}
function parcaHarita(cx, cy, s, ac) {
  const g = G.g, Y = G.veri.harita.yukseklik, yollar = eyaletYollari();
  donustur(cx - 500 * s, cy - Y / 2 * s, 0, s, () => {
    for (const e of Object.values(yollar)) {
      const dx = (e.m[0] - 500) * 0.16 * ac, dy = (e.m[1] - Y / 2) * 0.12 * ac;
      g.save(); g.translate(dx, dy); golgeli(() => { g.fillStyle = G.T.harita; g.fill(e.p); }, 0.25); g.strokeStyle = G.T.haritaCizgi; g.lineWidth = 1.8; g.stroke(e.p); g.restore();
    }
    onemli('harita-parca', 500, Y / 2, 1000, Y);
  });
}
function isimKarti(p, isim, eyalet, x, y, hedef) {
  if (p <= 0) return;
  const solda = x < hedef[0];
  cizgi(x + (solda ? 170 : -170), y + 30, hedef[0], hedef[1], Math.min(1, p) * 1, { renk: G.T.ink, kalin: 6 });
  koy(p, x, y, () => {
    kart(0, 0, 500, 160, { yirtik: true, aci: solda ? -1.5 : 1.5, tohum: x });
    yaz(isim, 0, -26, { tur: 'etiket', boy: 52, renk: G.T.kartInk, grup: isim });
    yaz(eyalet, 0, 38, { tur: 'mono', boy: 32, renk: G.T.kartInk, grup: isim });
  });
}
