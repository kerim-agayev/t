// Her cümlenin ekranı: sahneler()[id](u, D). u: cümle başından saniye, D: konuşma süresi. Tablo: ../SENARYO.md
import { yukle } from './karakter.js';
import * as C from './cizim.js';
const { INK, ESKI, YENI, SEN, KREM, HAYIR, EVET, SARI, YAYA_A, YAYA_B, SOLUK, kar, geri, yum, sinir, tuval,
  masa, gir, soluk, yazi, olc, kutu, kart, rozet, etiket, cizgi, ok, tik, carpi, daire, damga, hayir, halka, jeton, KUME, BEN, yer } = C;
let g;

export async function sahneler() {
  const k = await yukle();
  // ---------- karakter ----------
  const resim = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; };
  const pikseller = (img) => { const c = tuval(img.width, img.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); return [c, x, x.getImageData(0, 0, img.width, img.height)]; };
  const sinirlar = (d, G, Y) => { let a = G, b = Y, c = 0, e = 0; for (let y = 0; y < Y; y += 3) for (let x = 0; x < G; x += 3) { const j = (y * G + x) * 4; if (Math.min(d[j], d[j + 1], d[j + 2]) < 225) { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); e = Math.max(e, y); } } return [a, b, c, e]; };
  async function pozYukle(ad) {
    const [renkli, rx, rd] = pikseller(await resim(`poz_${ad}/karakter.png`)), [, , sd] = pikseller(await resim(`poz_${ad}/sira.png`));
    const G = renkli.width, Y = renkli.height, zaman = new Int32Array(G * Y), gri = new ImageData(G, Y);
    for (let i = 0, j = 0; i < G * Y; i++, j += 4) {
      const d = rd.data; if (Math.min(d[j], d[j + 1], d[j + 2]) > 244) d[j] = d[j + 1] = d[j + 2] = 255;
      zaman[i] = sd.data[j] * 256 + sd.data[j + 1];
      gri.data[j] = gri.data[j + 1] = gri.data[j + 2] = .299 * d[j] + .587 * d[j + 1] + .114 * d[j + 2];
    }
    rx.putImageData(rd, 0, 0);
    const c = tuval(G, Y);
    return { renkli, c, cx: c.getContext('2d'), zaman, gri, kutu: sinirlar(rd.data, G, Y) };
  }
  const P = { dusunen: await pozYukle('dusunen'), saskin: await pozYukle('saskin') };
  const anaKutu = sinirlar(pikseller(k.resim)[2].data, k.G, k.Y);
  function koy(img, [x0, , x1, y1], boyKaynak, cx, taban, boy) {
    const s = boy / boyKaynak; g.save(); g.translate(cx, taban); g.scale(s, s); g.translate(-(x0 + x1) / 2, -y1);
    g.globalCompositeOperation = 'multiply'; g.drawImage(img, 0, 0); g.restore();
  }
  function pozCiz(ad, cx, taban, boy, p) {
    const q = P[ad]; if (p <= 0) return;
    let img = q.renkli;
    if (p < 1) {
      const s = sinir(p / .65) * 60100, d = q.gri.data;
      for (let i = 0; i < q.zaman.length; i++) d[i * 4 + 3] = q.zaman[i] <= s ? 255 : 0;
      q.cx.globalAlpha = 1; q.cx.putImageData(q.gri, 0, 0);
      if (p > .65) { q.cx.globalAlpha = sinir((p - .65) / .35); q.cx.drawImage(q.renkli, 0, 0); }
      img = q.c;
    }
    koy(img, q.kutu, q.kutu[3] - q.kutu[1], cx, taban, boy);
  }
  // giriş: 0..1 çizilerek belirir, sonra canlı (göz, baş, el). Ağız oynamaz: anlatıcı karakter değil.
  function canli(cx, taban, boy, giris = 1) {
    if (giris <= 0) return;
    const t = window.__t || 0;
    const img = giris < .6 ? k.ciz(giris / .6) : giris < 1 ? k.boya((giris - .6) / .4)
      : k.poz({ ag: 1, kirp: Math.max(0, 1.5 - Math.abs((t % 2.7) - 1.4) / .085), basAci: 1.5 * Math.sin(t * 1.9), elAci: 2.4 * Math.sin(t * 2.4) });
    koy(img, anaKutu, anaKutu[3] - anaKutu[1], cx, taban, boy);
  }

  // ---------- ortak öğeler ----------
  const O = [540, 540], N = [1380, 540], R = 330;
  const kose = (p = 1) => gir(p, 1650, 62, () => { const m = 'Others stay. I change. Better?', en = olc(m, 32, 700) + 44; kutu(1650 - en / 2, 32, en, 60, 18, KREM, 5); g.strokeStyle = SEN; g.lineWidth = 4; g.beginPath(); g.roundRect(1650 - en / 2, 32, en, 60, 18); g.stroke(); yazi(m, 1650, 64, 32, INK, 700); });
  const soru = (cx, cy, p = 1, s = 1) => gir(p, cx, cy, () => { g.translate(cx, cy); g.scale(s, s); kart(0, 0, 960, 220); g.strokeStyle = SEN; g.lineWidth = 7; g.beginPath(); g.roundRect(-462, -92, 924, 184, 22); g.stroke(); yazi('Others stay. I change.', 0, -38, 66, INK, 700); yazi('Better?', 0, 46, 80, SEN, 700); });
  const grup = (m = {}) => { for (let i = 0; i < 10; i++) { const o = m.konum?.(i) ?? yer(i, ...(m.merkez ?? O), m.s ?? 1); if (!o) continue; jeton(o[0], o[1], m.r ?? 46, m.renk?.(i) ?? ESKI, m.sen && i === BEN ? 'YOU' : ''); } };
  const sayac = (cx, cy, s, b = 58) => { const en = Math.max(220, olc(s, b, 700) + 64); kutu(cx - en / 2, cy - 50, en, 100, 22); yazi(s, cx, cy + 3, b, INK, 700); };
  const duraklat = (x, y, p) => gir(p, x, y, () => { daire(x, y, 56, INK); g.fillStyle = '#fff'; g.fillRect(x - 22, y - 26, 15, 52); g.fillRect(x + 7, y - 26, 15, 52); });
  const cips = (s, x, y, p, dolgu = KREM, renk = INK, b = 40) => gir(p, x, y, () => rozet(s, x, y, b, dolgu, renk));

  // ---------- yayalar ----------
  const UST = 455, ALT = 625;
  const patika = (p = 1) => gir(p, 960, 540, () => { kutu(150, 355, 1620, 370, 40, '#d3bd93', 8); cizgi([[190, 540], [1730, 540]], 'rgba(255,255,255,.55)', 5, [26, 26]); });
  function yaya(x, y, renk, yon) { jeton(x, y, 56, renk); g.fillStyle = renk; g.beginPath(); g.moveTo(x + yon * 106, y); g.lineTo(x + yon * 76, y - 24); g.lineTo(x + yon * 76, y + 24); g.fill(); }
  // A doğuya yürür (solu yukarısı), B batıya yürür (solu aşağısı)
  function yuru(solA, solB, q) {
    const ya = solA ? UST : ALT, yb = solB ? ALT : UST, carp = ya === yb;
    const xa = carp ? Math.min(kar(360, 1560, q), 900) : kar(360, 1560, q), xb = carp ? Math.max(kar(1560, 360, q), 1020) : kar(1560, 360, q);
    yaya(xa, ya, YAYA_A, 1); yaya(xb, yb, YAYA_B, -1);
    if (carp && q > .47) patlama(960, ya - 96, sinir((q - .47) * 8));
    return carp;
  }
  const patlama = (x, y, p) => gir(p, x, y, () => { g.fillStyle = HAYIR; g.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, r = i % 2 ? 34 : 66; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); yazi('!', x, y + 3, 60, '#fff', 700); });
  const duran = (solA, solB) => { const ya = solA ? UST : ALT, yb = solB ? ALT : UST; yaya(560, ya, YAYA_A, 1); yaya(1360, yb, YAYA_B, -1); return [ya, yb]; };
  const yayaTaban = () => { masa(); etiket(); patika(); };
  function miniYol(cx, cy, sol, p, baslik) {
    gir(p, cx, cy, () => { kart(cx, cy, 700, 470); yazi(baslik, cx, cy - 175, 54, INK, 700); kutu(cx - 310, cy - 115, 620, 260, 24, '#d3bd93', 3);
      const ya = cy + (sol ? -45 : 75), yb = cy + (sol ? 75 : -45);
      jeton(cx - 170, ya, 44, YAYA_A); ok(cx - 105, ya, cx + 30, ya, YAYA_A, 9); jeton(cx + 170, yb, 44, YAYA_B); ok(cx + 105, yb, cx - 30, yb, YAYA_B, 9); });
  }

  // ---------- uygulama modeli ----------
  const uTaban = (kosede = true) => { masa(); etiket(); if (kosede) kose(); };
  const halkalar = (altYazi = '', p = 1, y = 0) => { halka(...O, R, ESKI, 'OLD APP'); soluk(p, () => { halka(...N, R, YENI, 'NEW APP'); }); if (altYazi) yazi(altYazi, N[0], N[1] + y, 62, YENI, 700); };
  function baglar(merkez, ben, p, renk = SEN, deger = 1, kopuk = 0) {
    let n = 0; for (let i = 0; i < 10; i++) { if (i === BEN) continue; const q = sinir(p * 10.5 - n++); if (q <= 0) continue; const o = yer(i, ...merkez);
      soluk(1 - kopuk, () => { if (kopuk) cizgi([ben, [kar(ben[0], o[0], .5 - kopuk * .35), kar(ben[1], o[1], .5 - kopuk * .35)]], renk, 6); else cizgi([ben, [kar(ben[0], o[0], q), kar(ben[1], o[1], q)]], renk, 6); }); }
    return n;
  }
  function artilar(merkez, p, metin, renk) { let n = 0; for (let i = 0; i < 10; i++) { if (i === BEN) continue; const q = sinir(p * 10.5 - n++); if (q <= 0) continue; const o = yer(i, ...merkez); gir(q, o[0] + 36, o[1] - 38, () => { daire(o[0] + 36, o[1] - 38, 26, KREM, renk, 4); yazi(metin, o[0] + 36, o[1] - 36, 28, renk, 700); }); } }
  const noHepsi = (merkez, p, dy = -42) => { for (let i = 0; i < 10; i++) { const o = yer(i, ...merkez); hayir(o[0] + 24, o[1] + dy, sinir(p * 12 - i), 30); } };

  // eşik tablosu: satır = senden önce geçen arkadaş sayısı
  const SATIR = [[0, 0, 9], [1, 2, 8], [2, 4, 7], [3, 6, 6], [4, 8, 5]];
  function tablo({ gecen = 0, benGecti = 0, gorunen = [], p = 1, vurgu = null }) {
    uTaban(); const E = [330, 345], Y = [330, 720];
    halka(...E, 185, ESKI, 'OLD APP'); halka(...Y, 150, YENI, 'NEW APP');
    const eski = [[-80, -75], [0, -75], [80, -75], [-120, 0], [-40, 0], [40, 0], [120, 0], [-80, 75], [80, 75]], benEski = [0, 75];
    const yeni = [[-80, -20], [0, -60], [80, -20], [-45, 60]], benYeni = [45, 60];
    for (let i = 0; i < 9 - gecen; i++) jeton(E[0] + eski[i][0], E[1] + eski[i][1], 34, ESKI);
    for (let i = 0; i < gecen; i++) jeton(Y[0] + yeni[i][0], Y[1] + yeni[i][1], 34, YENI);
    jeton(kar(E[0] + benEski[0], Y[0] + benYeni[0], benGecti), kar(E[1] + benEski[1], Y[1] + benYeni[1], benGecti), 34, SEN, 'YOU');
    kutu(690, 140, 1150, 765, 34, KREM, 16);
    yazi('friends already moved', 940, 215, 40, INK, 600); yazi('you switch', 1330, 215, 48, YENI, 700); yazi('you stay', 1650, 215, 48, ESKI, 700);
    cizgi([[740, 265], [1790, 265]], '#e4d9c4', 4);
    SATIR.forEach(([n, a, b], i) => {
      const y = 335 + i * 122, son = i === gorunen[gorunen.length - 1], q = son ? p : 1;
      if (vurgu === i) soluk(q, () => { g.fillStyle = SARI; g.beginPath(); g.roundRect(720, y - 55, 1090, 112, 22); g.fill(); });
      if (!gorunen.includes(i)) { yazi('·', 1330, y, 60, '#cbbfa8'); yazi('·', 1650, y, 60, '#cbbfa8'); soluk(.35, () => yazi(String(n), 940, y, 72, INK, 700)); return; }
      yazi(String(n), 940, y, 76, INK, 700);
      gir(q, 1330, y, () => yazi(String(a), 1330, y, 82, a > b ? YENI : INK, a > b ? 700 : 400));
      gir(q, 1650, y, () => yazi(String(b), 1650, y, 82, b > a ? ESKI : INK, b > a ? 700 : 400));
      if (a === b) cips('tie', 1490, y, q, KREM, INK, 34);
    });
  }

  // yan yana iki resim
  const SOL2 = [520, 590], SAG2 = [1400, 590];
  function ikiResim({ solSayi = 0, sagSayi = 0, p = 1 } = {}) {
    halka(...SOL2, 300, ESKI, 'ALL ON OLD'); grup({ merkez: SOL2, r: 40, s: .95, sen: true });
    soluk(p, () => { halka(...SAG2, 300, YENI, 'ALL ON NEW'); grup({ merkez: SAG2, r: 40, s: .95, sen: true, renk: (i) => (i === BEN ? SEN : YENI) }); });
    if (solSayi) gir(solSayi, SOL2[0], 165, () => { sayac(SOL2[0], 165, '9 each', 66); });
    if (sagSayi) gir(sagSayi, SAG2[0], 165, () => { sayac(SAG2[0], 165, '18 each', 66); });
  }

  // ---------- sayı oyunu ----------
  const OYUNCU = [[230, 300], [430, 300], [630, 300], [830, 300], [230, 670], [430, 670], [630, 670], [830, 670]];
  function oyuncular(sayi, ben = sayi, { x = 0, odeme = null, benOdeme = null, vurgu = false } = {}) {
    OYUNCU.forEach(([a, b], i) => {
      const s = i === 5, v = typeof sayi === 'function' ? sayi(i) : s ? ben : sayi, X = a + x;
      jeton(X, b, 54, s ? SEN : YAYA_B, s ? 'YOU' : '');
      kutu(X - 48, b - 190, 96, 120, 16, s && vurgu ? SARI : v === null ? '#5a4a6e' : KREM, 7);
      yazi(v === null ? '?' : String(v), X, b - 128, 76, v === null ? '#fff' : INK, 700);
      const o = s && benOdeme ? benOdeme : odeme; if (o) rozet(o, X, b + (s ? 140 : 92), 34, KREM, s ? SEN : INK);
    });
  }
  const kural = (satir, p) => satir.forEach(([a, b, renk], i) => { const y = 270 + i * 170; gir(i === satir.length - 1 ? p : 1, 1440, y, () => { kart(1440, y, 780, 140); yazi(a, 1440, y - 24, 62, renk, 700); yazi(b, 1440, y + 36, 40, SOLUK, 600); }); });
  const KURAL = [['start: 60¢', 'everyone gets this', INK], ['+ 20¢ × lowest', 'the lowest number anyone picks', EVET], ['− 10¢ × yours', 'your own number', HAYIR]];
  const hesap = (satirlar, cx = 1440, cy = 480) => { const h = satirlar.length * 100 + 50; kart(cx, cy, 760, h); satirlar.forEach(([s, p, renk = INK, b = 54], i) => gir(p, cx, cy - h / 2 + 75 + i * 100, () => yazi(s, cx, cy - h / 2 + 75 + i * 100, b, renk, 700))); };
  const tTaban = (k_ = true) => { masa(); etiket(); if (k_) kose(); };
  function basamak(p = 1, damgali = 0, ustSoru = 0) {
    for (let n = 1; n <= 7; n++) {
      const x = 330 + (n - 1) * 210, h = 150 + n * 62, q = sinir(p * 8 - (n - 1)); if (q <= 0) continue;
      kutu(x - 85, 800 - h * q, 170, h * q, 18, KREM, 8); yazi(String(n), x, 855, 70, INK, 700);
      soluk(q, () => yazi('$' + (.6 + .1 * n).toFixed(2), x, 800 - h * q + 50, 44, INK, 700));
      tik(x, 800 - h * q + 115, 60, EVET, sinir(damgali * 8 - (n - 1)));
    }
      if (ustSoru) gir(ustSoru, 560, 280, () => { kart(560, 280, 240, 240); yazi('?', 560, 290, 190, SEN, 700); });
  }

  // ---------- deney ----------
  const dTaban = () => { masa(); rozet('Van Huyck, Battalio & Beil · 1990', 380, 70, 34); kose(); };
  const noktalar = (n, x, y, satirda, renk, p = 1, r = 9, ara = 23) => { for (let i = 0; i < n * sinir(p); i++) daire(x + (i % satirda - (satirda - 1) / 2) * ara, y - Math.floor(i / satirda) * ara, r, renk); };
  const GRUP = [16, 16, 14, 15, 16, 16, 14];            // Van Huyck ve ark. 1990, Tablo 1 (s.237)
  const grupYeri = (i) => [i < 4 ? 330 + i * 420 : 540 + (i - 4) * 420, i < 4 ? 370 : 680];
  function gruplar(p = 1, alt = null, altP = 0) {
    GRUP.forEach((n, i) => { const [x, y] = grupYeri(i), q = sinir(p * 8 - i); gir(q, x, y, () => { kart(x, y, 340, 250); yazi('group ' + (i + 1), x, y - 85, 34, SOLUK, 700); noktalar(n, x, y + 5, 8, YAYA_B, 1, 12, 32);
      if (alt) gir(sinir(altP * 8 - i), x, y + 78, () => yazi(alt, x, y + 78, 46, HAYIR, 700)); }); });
  }
  const sutun = (n) => 390 + (n - 1) * 190;
  function eksen() { cizgi([[270, 775], [1650, 775]], INK, 6); for (let n = 1; n <= 7; n++) yazi(String(n), sutun(n), 825, 66, INK, 700); yazi('number picked', 960, 885, 36, SOLUK, 700); }
  const TUR10 = [77, 17, 2, 2, 1, 0, 8];
  function dagilim10(p) { eksen(); TUR10.forEach((n, i) => { const x = sutun(i + 1); noktalar(n, x, 750, 8, n ? (i === 0 ? HAYIR : YAYA_B) : INK, p, 8, 20); soluk(sinir(p * 2 - 1), () => yazi(String(n), x, 750 - Math.ceil(n / 8) * 20 - 28, 52, INK, 700)); }); }

  // ---------- yol ve arabalar ----------
  function araba(x, y, aci, renk, s = 1) {
    g.save(); g.translate(x, y); g.rotate(aci); g.scale(s, s);
    g.fillStyle = INK; for (const [a, b] of [[-42, -40], [26, -40], [-42, 28], [26, 28]]) g.fillRect(a, b, 26, 12);
    kutu(-62, -34, 124, 68, 22, renk, 6); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.roundRect(8, -26, 24, 52, 8); g.fill(); g.beginPath(); g.roundRect(-38, -24, 15, 48, 6); g.fill();
    g.fillStyle = '#ffe58a'; g.fillRect(52, -24, 8, 13); g.fillRect(52, 11, 8, 13); g.restore();
  }
  const asfalt = (x, y, w, h, yatay = true) => { kutu(x, y, w, h, 16, '#5d5750', 8); cizgi(yatay ? [[x + 20, y + h / 2], [x + w - 20, y + h / 2]] : [[x + w / 2, y + 20], [x + w / 2, y + h - 20]], '#f4e9c8', 6, [30, 24]); };
  // yatay yol: doğuya giden için sol = üst, batıya giden için sol = alt
  function trafik(gecis, hareket = 0) {
    asfalt(100, 420, 1720, 290);
    const dogu = kar(492, 638, gecis), bati = kar(638, 492, gecis), L = 1840, don = (v) => 40 + ((v % L) + L) % L;
    g.save(); g.beginPath(); g.rect(100, 420, 1720, 290); g.clip();             // araçlar yolun ucundan girip çıkar
    [0, 920].forEach((a) => araba(don(a + 300 + hareket), dogu, 0, ESKI));
    [0, 920].forEach((a) => araba(don(a + 760 - hareket), bati, Math.PI, YENI));
    g.restore();
  }
  const saat = (s, x = 960, y = 235) => { kutu(x - 150, y - 70, 300, 140, 26, INK, 8); yazi(s, x, y + 5, 90, '#fff', 700); };
  const isvec = () => { masa(); etiket('ILLUSTRATION'); kose(); };

  // ---------- paralar ----------
  const para = (x, y, yuz, r = 80, sx = 1) => { g.save(); g.translate(x, y); g.scale(Math.max(.06, Math.abs(sx)), 1); daire(0, 0, r, '#e3ad2f', '#9c7216', 9); daire(0, 0, r * .72, null, 'rgba(255,255,255,.5)', 5); yazi(yuz, 0, 5, r, INK, 700); g.restore(); };

  const S = {
    // ===== kanca =====
    k1: (u, D) => { masa(); etiket(); halka(...O, R, ESKI, 'OLD APP'); for (let i = 0; i < 10; i++) { const o = yer(i, ...O); gir(yum(u, i * .12, i * .12 + .35), ...o, () => jeton(...o, 46, ESKI)); }
      rozet('10 friends · one chat app', 1380, 540, 54); },
    k2: (u, D) => { masa(); etiket(); halka(...O, R, ESKI, 'OLD APP'); grup(); gir(yum(u, 0, .6), ...N, () => halka(...N, R, YENI, 'NEW APP'));
      gir(yum(u, D * .55, D * .55 + .5), ...N, () => { yazi('×2', N[0], 520, 220, YENI, 700); yazi('per friend', N[0], 670, 52, YENI); }); },
    k3: (u) => { masa(); etiket(); halkalar(); grup(); yazi('×2', N[0], 520, 220, YENI, 700); yazi('per friend', N[0], 670, 52, YENI);
      gir(yum(u, .2, .7), 960, 100, () => { sayac(960, 100, '0 / 10'); }); soluk(yum(u, .5, .9), () => yazi('moved', 960, 180, 40, INK, 700)); },
    k4: (u, D) => { masa(); etiket(); halka(...O, R, ESKI, 'OLD APP'); grup(); gir(yum(u, 0, .4), 1520, 515, () => kart(1520, 515, 520, 800));
      canli(1520, 880, 730, yum(u, .2, Math.min(1.7, D * .75)));
      cips('not lazy', 1065, 400, yum(u, D * .5, D * .5 + .3)); cips('not confused', 1065, 540, yum(u, D * .75, D * .75 + .3)); },
    k5: (u, D) => { masa(); etiket(); soluk(.35, () => { halka(...O, R, ESKI, 'OLD APP'); grup(); halka(...N, R, YENI, 'NEW APP'); });
      gir(yum(u, D * .55, D * .55 + .5), 960, 480, () => { kart(960, 480, 520, 620); yazi('?', 960, 430, 380, SEN, 700); yazi('one question', 960, 700, 60, INK, 700); }); },
    // ===== tek soru =====
    s1: (u, D) => { masa(); etiket(); const gec = yum(u, D * .55, D * .8);
      soluk(1 - gec, () => { kart(620, 500, 560, 800); pozCiz('dusunen', 620, 865, 730, yum(u, 0, 1.4)); cips('your guess?', 1340, 480, yum(u, .3, .7), KREM, SEN, 90); });
      soluk(gec, () => patika()); },
    s2: (u, D) => { yayaTaban(); const q = yum(u, 0, D + .6); yaya(kar(240, 560, q), 540, YAYA_A, 1); yaya(kar(1680, 1360, q), 540, YAYA_B, -1); },
    s3: (u, D) => { yayaTaban(); const q = yum(u, 0, .6); yaya(560, 540, YAYA_A, 1); yaya(1360, 540, YAYA_B, -1);
      const a = yum(u, D * .45, D * .45 + .4), b = yum(u, D * .75, D * .75 + .4);
      for (const [x, yon, renk] of [[560, 1, YAYA_A], [1360, -1, YAYA_B]]) {
        const solY = -yon, sagY = yon;
        ok(x, 540 + solY * 75, x, 540 + solY * 235, renk, 14, a); cips('own left', x + 190, 540 + solY * 150, a, KREM, renk);
        ok(x, 540 + sagY * 75, x, 540 + sagY * 235, renk, 14, b); cips('own right', x + 195, 540 + sagY * 150, b, KREM, renk);
      } },
    s4: (u, D) => { yayaTaban(); const p = u / D, i = p < .29 ? 0 : p < .59 ? 1 : 2, a = [0, .29, .59][i], b = [.29, .59, 1][i], q = yum(u, a * D + .15, kar(a, b, .88) * D);
      const [sa, sb] = [[true, true], [false, false], [true, false]][i], carp = yuru(sa, sb, q);
      rozet(['both keep left', 'both keep right', 'one left, one right'][i], 960, 210, 70);
      if (q > .6) { cips(carp ? 'they bump' : 'they pass', 960, 825, sinir((q - .6) * 5), KREM, carp ? HAYIR : EVET, 60); } },
    s5: (u) => { yayaTaban(); duran(false, false); rozet('both keep right', 960, 210, 70);
      gir(yum(u, .6, 1), 560, 805, () => { kart(560, 815, 120, 130); yazi('?', 560, 820, 100, SEN, 700); ok(560, 745, 560, 695, SEN, 10); }); },
    s6: (u) => { yayaTaban(); duran(false, false); soru(960, 200, yum(u, .1, .6)); },
    s7: (u, D) => { yayaTaban(); const sw = yum(u, D * .15, D * .45), q = yum(u, D * .45, D * .75);
      const ya = kar(ALT, UST, sw), x = kar(560, 900, q), xb = kar(1360, 1020, q);
      soluk(.28, () => yaya(560, ALT, YAYA_A, 1)); yaya(x, ya, YAYA_A, 1); yaya(xb, UST, YAYA_B, -1); patlama(960, UST - 96, yum(u, D * .72, D * .85));
      hayir(x, 780, yum(u, .02, .3), 80); cips('I switch alone', 960, 210, yum(u, 0, .3), KREM, INK, 60); },
    s8: (u, D) => { yayaTaban(); const git = yum(u, 0, D * .45), don = yum(u, D * .6, D * .85), yb = kar(kar(UST, ALT, git), UST, don);
      yaya(560, ALT, YAYA_A, 1); yaya(1360, yb, YAYA_B, -1); if (git > .9 && don < .1) patlama(960, ALT, 1);
      hayir(560, 800, 1, 80); hayir(1360, 800, yum(u, D * .5, D * .75), 80); cips('the other one switches alone', 960, 210, 1, KREM, INK, 60); },
    s9: (u, D) => { yayaTaban(); const q = yum(u, 0, .6); yaya(560, kar(ALT, UST, q), YAYA_A, 1); yaya(1360, kar(UST, ALT, q), YAYA_B, -1);
      rozet('both keep left', 960, 210, 70); hayir(560, 800, yum(u, D * .6, D * .75), 80); hayir(1360, 800, yum(u, D * .75, D * .9), 80); },
    s10: (u, D) => { masa(); etiket(); miniYol(560, 520, true, yum(u, D * .2, D * .2 + .4), 'both left'); miniYol(1360, 520, false, yum(u, D * .35, D * .35 + .4), 'both right');
      cips('2 resting points (without chance)', 960, 170, yum(u, D * .3, D * .3 + .4), KREM, INK, 56);
      damga('STAYS', 560, 745, 54, EVET, yum(u, D * .7, D * .8)); damga('STAYS', 1360, 745, 54, EVET, yum(u, D * .8, D * .9)); },
    s11: (u, D) => { masa(); etiket(); const m = yum(u, D * .72, D + .25);
      soluk((1 - m) * (1 - .65 * yum(u, .1, .5)), () => { miniYol(560, 520, true, 1, 'both left'); miniYol(1360, 520, false, 1, 'both right'); });
      soluk(1 - sinir((m - .85) * 7), () => soru(kar(960, 1650, m), kar(520, 62, m), yum(u, .1, .5), kar(1.1, .45, m))); kose(sinir((m - .85) * 7)); },
    // ===== uygulama =====
    u1: (u) => { uTaban(); halkalar(); grup({ renk: (i) => (i === BEN && u > .8 ? SEN : ESKI), sen: u > .8 }); },
    u2: (u, D) => { uTaban(); halkalar(); const ben = yer(BEN, ...O), p = yum(u, D * .1, D * .75); baglar(O, ben, p); grup({ sen: true, renk: (i) => (i === BEN ? SEN : ESKI) }); artilar(O, p, '+1', SEN);
      gir(yum(u, D * .15, D * .25), 960, 110, () => sayac(960, 110, 'you: ' + Math.min(9, Math.floor(p * 10.5)))); },
    u3: (u) => { uTaban(); halkalar(); baglar(O, yer(BEN, ...O), 1); grup({ sen: true, renk: (i) => (i === BEN ? SEN : ESKI) }); artilar(O, 1, '+1', SEN); sayac(960, 110, 'you: 9');
      gir(yum(u, .5, 1), ...N, () => { yazi('+2', N[0], 480, 200, YENI, 700); yazi('per friend', N[0], 620, 52, YENI); }); },
    u4: (u, D) => { uTaban(); halkalar(); const q = yum(u, D * .35, D * 1.1), a = yer(BEN, ...O), ben = [kar(a[0], N[0], q), kar(a[1], 740, q)], kop = sinir((q - .35) / .5);
      if (kop < 1) baglar(O, ben, 1, SEN, 1, kop); yazi('+2', N[0], 430, 150, YENI, 700); yazi('per friend', N[0], 540, 48, YENI);
      grup({ konum: (i) => (i === BEN ? null : yer(i, ...O)) }); jeton(...ben, 46, SEN, 'YOU'); sayac(960, 110, q < .35 ? 'you: 9' : '9 → ?'); },
    u5: (u, D) => { uTaban(); halkalar(); const ben = [N[0], 740]; yazi('+2', N[0], 430, 150, YENI, 700); yazi('per friend', N[0], 540, 48, YENI);
      grup({ konum: (i) => (i === BEN ? null : yer(i, ...O)) }); jeton(...ben, 46, SEN, 'YOU');
      cips('0 friends here', 1380, 650, yum(u, D * .3, D * .45), KREM, YENI, 40); const dus = yum(u, D * .65, D * .78); if (!dus) sayac(960, 110, '9 → ?'); else gir(.4 + .6 * dus, 960, 110, () => sayac(960, 110, '9 → 0')); },
    u6: (u, D) => { uTaban(); halkalar(); const q = yum(u, D * .15, D * .4), a = yer(BEN, ...O), ben = [kar(N[0], a[0], q), kar(740, a[1], q)];
      grup({ konum: (i) => (i === BEN ? ben : yer(i, ...O)), sen: true, renk: (i) => (i === BEN ? SEN : ESKI) });
      if (u < D * .55) hayir(ben[0] + 24, ben[1] - 42, yum(u, .1, .4), 30); else { hayir(a[0] + 24, a[1] - 42, 1, 30); for (let i = 0, n = 0; i < 10; i++) if (i !== BEN) { const o = yer(i, ...O); hayir(o[0] + 24, o[1] - 42, yum(u, D * .6 + n * .1, D * .6 + n++ * .1 + .25), 30); } }
      gir(yum(u, D * .85, D), 960, 110, () => sayac(960, 110, '10 × NO')); },
    u7: (u, D) => { uTaban(); halkalar(); cips('(imagine)', 960, 110, yum(u, 0, .3), KREM, INK, 54);
      grup({ konum: (i) => { const q = yum(u, .3 + i * .05, D * .8 + i * .05), a = yer(i, ...O), b = yer(i, ...N); return [kar(a[0], b[0], q), kar(a[1], b[1], q) - 140 * Math.sin(Math.PI * q)]; }, sen: true, renk: (i) => (i === BEN ? SEN : u > .3 + i * .05 + D * .4 ? YENI : ESKI) }); },
    u8: (u, D) => { uTaban(); halkalar(); const p = yum(u, .1, D * .75); baglar(N, yer(BEN, ...N), p); grup({ merkez: N, sen: true, renk: (i) => (i === BEN ? SEN : YENI) }); artilar(N, p, '+2', YENI);
      sayac(960, 110, 'you: ' + 2 * Math.min(9, Math.floor(p * 10.5))); gir(yum(u, D * .75, D), ...O, () => rozet('9 × 2 = 18', O[0], O[1], 90)); },
    u9: (u, D) => { uTaban(); halkalar(); const git = yum(u, D * .15, D * .55), don = yum(u, D * .62, D * .75), q = git - don, b = yer(BEN, ...N), a = [O[0], 740], ben = [kar(b[0], a[0], q), kar(b[1], a[1], q)];
      if (q < .05) { baglar(N, ben, 1); } grup({ konum: (i) => (i === BEN ? ben : yer(i, ...N)), sen: true, renk: (i) => (i === BEN ? SEN : YENI) });
      sayac(960, 110, q < .05 ? 'you: 18' : q < .95 ? '18 → ?' : '18 → 0'); cips('0 friends here', O[0], O[1], sinir((q - .8) * 5), KREM, ESKI);
      if (u > D * .75) noHepsi(N, yum(u, D * .76, D)); },
    u10: (u) => { tablo({ p: 1 }); },
    u11: (u, D) => tablo({ gecen: 1, gorunen: [1], p: yum(u, D * .4, D * .6), vurgu: 1 }),
    u12: (u, D) => tablo({ gecen: 2, gorunen: [1, 2], p: yum(u, D * .35, D * .6), vurgu: 2 }),
    u13: (u, D) => tablo({ gecen: 3, gorunen: [1, 2, 3], p: yum(u, D * .35, D * .6), vurgu: 3 }),
    u14: (u, D) => tablo({ gecen: 4, gorunen: [1, 2, 3, 4], p: yum(u, D * .3, D * .55), vurgu: 4 }),
    u15: (u, D) => { tablo({ gecen: 4, benGecti: yum(u, D * .65, D * .9), gorunen: [1, 2, 3, 4], vurgu: 4 }); cips('4 others there → join', 940, 90, yum(u, D * .55, D * .7), SARI, INK, 40); },
    u16: (u, D) => { const q = Math.sin(Math.PI * yum(u, D * .5, D * .95)); tablo({ gecen: 0, benGecti: .22 * q, gorunen: [1, 2, 3, 4, 0], p: yum(u, D * .25, D * .5), vurgu: 0 }); },
    // ===== aha =====
    a1: (u) => { uTaban(); ikiResim({ p: yum(u, .5, 1) }); },
    a2: (u) => { uTaban(); ikiResim({ solSayi: yum(u, .6, 1) }); },
    a3: (u) => { uTaban(); ikiResim({ solSayi: 1, sagSayi: yum(u, .6, 1) }); },
    a4: (u, D) => { uTaban(); const q = yum(u, D * .1, D * .55);
      halka(...SOL2, 300, ESKI, 'OLD APP'); halka(...SAG2, 300, YENI, 'NEW APP'); sayac(SOL2[0], 165, '9 each', 66); sayac(SAG2[0], 165, '18 each', 66);
      for (let i = 0; i < 10; i++) { const a = yer(i, ...SOL2, .95), b = yer(i, ...SAG2, .95); jeton(kar(a[0], b[0], q), kar(a[1], b[1], q), 40, i === BEN ? SEN : q > .5 ? YENI : ESKI, i === BEN ? 'YOU' : ''); if (q > .98) tik(b[0] + 30, b[1] - 34, 36, EVET, yum(u, D * .6 + i * .07, D * .6 + i * .07 + .25)); }
      ok(850, 165, 1080, 165, INK, 14, yum(u, D * .1, D * .4)); cips('if all moved together', 960, 75, yum(u, 0, .3), KREM, INK, 46); },
    a5: (u, D) => { masa(); etiket(); soru(960, 400, yum(u, 0, .4), 1.25);
      gir(yum(u, D * .35, D * .5), 960, 700, () => { rozet('together', 960, 700, 80, KREM, SOLUK); });
      const c = yum(u, D * .6, D * .75); if (c) cizgi([[770, 700], [kar(770, 1150, c), 700]], HAYIR, 14);
      cips('not part of the question', 960, 840, yum(u, D * .75, D * .9), KREM, HAYIR, 46); },
    a6: (u, D) => { uTaban(); halkalar(); const q = yum(u, D * .35, D * .65), a = yer(BEN, ...O);
      grup({ konum: (i) => (i === BEN ? null : yer(i, ...O)) }); jeton(kar(a[0], N[0], q), kar(a[1], N[1], q), 46, SEN, 'YOU');
      cips('you move alone', N[0], 700, yum(u, D * .3, D * .45), KREM, SEN, 48); cips('everyone else stays put', O[0], 125, yum(u, D * .7, D * .85), KREM, ESKI, 44); },
    a7: (u, D) => { masa(); etiket(); const L = [470, 560]; halka(...L, 300, ESKI, 'OLD APP'); grup({ merkez: L, r: 44, sen: true, renk: (i) => (i === BEN ? SEN : ESKI) }); noHepsi(L, yum(u, D * .1, D * .5));
      soluk(yum(u, D * .55, D * .65), () => { cizgi(Array.from({ length: 49 }, (_, i) => [1100 + 220 * Math.cos(i * Math.PI / 24), 480 + 220 * Math.sin(i * Math.PI / 24)]), YENI, 9, [24, 20]); yazi('18', 1100, 450, 190, YENI, 700); yazi('each, not reached', 1100, 590, 40, YENI, 700); });
      ok(790, 400, 880, 385, YENI, 10, yum(u, D * .65, D * .75), [14, 12]); cips('9 each', 470, 125, 1, KREM, INK, 54);
      gir(yum(u, D * .6, D * .7), 1630, 515, () => kart(1630, 515, 480, 790)); pozCiz('saskin', 1630, 875, 700, yum(u, D * .65, D * .65 + 1.4)); },
    // ===== ad =====
    n1: (u, D) => { masa(); gir(yum(u, D * .45, D * .65), 960, 480, () => { kart(960, 480, 1500, 330, INK); yazi('NASH EQUILIBRIUM', 960, 485, 140, '#fff', 700); });
      soluk(1 - yum(u, D * .35, D * .55), () => cips('a resting point like this…', 960, 480, yum(u, .1, .4), KREM, INK, 70)); kose(); },
    n2: (u, D) => { masa(); const q = yum(u, 0, .5); kart(960, kar(480, 250, q), kar(1500, 1300, q), kar(330, 200, q), INK); yazi('NASH EQUILIBRIUM', 960, kar(485, 255, q), kar(140, 110, q), '#fff', 700);
      gir(yum(u, .4, .8), 960, 520, () => { kart(960, 520, 1500, 220); yazi('no one can do better', 960, 475, 74, INK, 700); yazi('by changing only their own choice', 960, 568, 62, SOLUK, 700); });
      soru(960, 790, yum(u, D * .6, D * .75), .85); },
    n3: (u, D) => { masa(); etiket(); ikiResim(); damga('EQUILIBRIUM', SOL2[0], 590, 74, EVET, yum(u, D * .3, D * .42)); damga('EQUILIBRIUM', SAG2[0], 590, 74, EVET, yum(u, D * .75, D * .87)); },
    n4: (u, D) => { masa(); etiket(); ikiResim({ solSayi: 1, sagSayi: 1 }); damga('EQUILIBRIUM', SOL2[0], 590, 74, EVET); damga('EQUILIBRIUM', SAG2[0], 590, 74, EVET);
      cips('= best', 960, 420, yum(u, .2, .5), KREM, INK, 56); const c_ = yum(u, D * .35, D * .5); if (c_) cizgi([[860, 465], [kar(860, 1060, c_), kar(465, 375, c_)]], HAYIR, 12);
      cips('2 without chance', 960, 75, yum(u, D * .7, D * .85), KREM, INK, 46); },
    n5: (u, D) => { masa(); kose(); gir(yum(u, 0, .4), 960, 430, () => { kart(960, 430, 1100, 440); yazi('John Nash', 960, 340, 150, INK, 700); yazi('doctoral student at Princeton', 960, 480, 60, SOLUK, 700); });
      cizgi([[460, 780], [1460, 780]], INK, 8); gir(yum(u, D * .65, D * .8), 960, 780, () => { daire(960, 780, 22, SEN); rozet('1948', 960, 850, 56); }); },
    n6: (u, D) => { masa(); kose(); gir(yum(u, 0, .5), 640, 500, () => { kart(640, 500, 520, 720); g.fillStyle = '#c9bda8'; g.fillRect(450, 215, 380, 30); g.fillRect(540, 262, 200, 16); for (let i = 0; i < 17; i++) g.fillRect(450, 315 + i * 28, i % 5 === 4 ? 240 : 380, 10); });
      rozet('illustration', 640, 892, 30, KREM, SOLUK);
      cips('PNAS, 1950', 1360, 330, yum(u, D * .2, D * .35), KREM, INK, 80); cips('pp. 48–49', 1360, 480, yum(u, D * .35, D * .5), KREM, INK, 60); cips('barely a page long', 1360, 620, yum(u, D * .45, D * .6), KREM, SOLUK, 52); cips('defines the idea', 1360, 760, yum(u, D * .75, D * .9), KREM, SEN, 52); },
    n7: (u, D) => { masa(); kose(); gir(yum(u, .1, .5), 500, 440, () => { kart(500, 440, 560, 360); yazi('finite game', 500, 380, 80, INK, 700); yazi('limited players', 500, 490, 44, SOLUK, 700); yazi('limited options', 500, 550, 44, SOLUK, 700); });
      ok(820, 440, 1030, 440, INK, 16, yum(u, D * .35, D * .5));
      gir(yum(u, D * .45, D * .6), 1410, 440, () => { kart(1410, 440, 660, 360); yazi('at least one', 1410, 390, 88, EVET, 700); yazi('equilibrium', 1410, 500, 80, EVET, 700); });
      cips('if random choices are allowed', 960, 770, yum(u, D * .75, D * .9), SARI, INK, 58); },
    n8: (u, D) => { masa(); kose(); cips('1994 · Nobel memorial prize in economics', 960, 240, yum(u, 0, .4), KREM, INK, 58);
      [['John', 'Harsanyi'], ['John', 'Nash'], ['Reinhard', 'Selten']].forEach(([a, b], i) => { const x = 420 + i * 540; gir(yum(u, D * (i === 1 ? .15 : .55 + i * .08), D * (i === 1 ? .15 : .55 + i * .08) + .4), x, 560, () => { kart(x, 560, 470, 300, i === 1 ? SARI : KREM); yazi(a, x, 515, 60, SOLUK, 700); yazi(b, x, 605, 86, INK, 700); }); }); },
    // ===== sayı oyunu =====
    t1: (u) => { masa(); gir(yum(u, 0, .4), 600, 515, () => kart(600, 515, 600, 800)); canli(600, 880, 730, yum(u, .15, 1.3)); gir(yum(u, .5, .9), 1360, 460, () => { kart(1360, 460, 760, 340); yazi('YOUR TURN', 1360, 400, 110, SEN, 700); yazi('a new game', 1360, 535, 70, INK, 700); }); },
    t2: (u, D) => { tTaban(); oyuncular(u > D * .45 ? null : '', u > D * .45 ? null : '', { x: 0 }); for (let n = 1; n <= 7; n++) gir(yum(u, D * .6 + n * .1, D * .6 + n * .1 + .25), 1050 + n * 105, 480, () => { kutu(1005 + n * 105, 420, 90, 120, 16); yazi(String(n), 1050 + n * 105, 484, 70, INK, 700); });
      cips('pick one, secretly', 1470, 650, yum(u, D * .5, D * .65), KREM, INK, 48); },
    t3: (u) => { tTaban(); oyuncular(null); kural(KURAL.slice(0, 1), yum(u, .3, .7)); },
    t4: (u, D) => { tTaban(); oyuncular(null); kural(KURAL.slice(0, 2), yum(u, .2, .6)); },
    t5: (u) => { tTaban(); oyuncular(null); kural(KURAL, yum(u, .2, .6)); },
    t6: (u, D) => { tTaban(); oyuncular(7, 7, { odeme: u > D * .7 ? '$1.30' : null }); hesap([['everyone picks 7', 1], ['60¢ start', yum(u, D * .2, D * .3)], ['+ 7 × 20¢ = +140¢', yum(u, D * .35, D * .45), EVET], ['− 7 × 10¢ = −70¢', yum(u, D * .5, D * .6), HAYIR], ['= $1.30 each', yum(u, D * .7, D * .8), INK, 70]]); },
    t7: (u, D) => { masa(); etiket(); oyuncular(7, 7, { odeme: '$1.30' }); soru(1440, 360, yum(u, .1, .5), .8); duraklat(1440, 620, yum(u, D * .35, D * .5)); cips('pause and answer', 1440, 760, yum(u, D * .4, D * .55), KREM, INK, 48); },
    t8: (u, D) => { tTaban(); const alti = u > D * .25; oyuncular(7, alti ? 6 : 7, { vurgu: alti }); hesap([['you alone drop to 6', 1], ['lowest: 7  →  ' + (alti ? '6' : '7'), yum(u, D * .45, D * .6), INK, 70]]); },
    t9: (u, D) => { tTaban(); const p = u / D, x = p < .42 ? 6 : p < .68 ? Math.max(1, 5 - Math.floor((p - .42) / .045)) : 7; oyuncular(7, x, { vurgu: x < 7, benOdeme: '$' + (.6 + (x < 7 ? .1 * x : .7)).toFixed(2) });
      hesap([['your number: +10¢', yum(u, D * .02, D * .1), EVET], ['lowest number: −20¢', yum(u, D * .12, D * .2), HAYIR], ['at 6:  $1.20  <  $1.30', yum(u, D * .24, D * .32), INK, 64], ['lower: $1.10 … down to $0.70', yum(u, D * .42, D * .52), SOLUK, 46]], 1440, 420);
      hayir(1260, 760, yum(u, D * .72, D * .8), 80); damga('ALL 7s HOLDS', 1600, 760, 56, EVET, yum(u, D * .86, D * .93)); },
    t10: (u, D) => { tTaban(); oyuncular(1, 1, { odeme: u > D * .6 ? '$0.70' : null }); hesap([['everyone picks 1', 1], ['60¢ + 20¢ − 10¢', yum(u, D * .3, D * .45)], ['= $0.70 each', yum(u, D * .6, D * .72), INK, 70]]); },
    t11: (u, D) => { masa(); etiket(); oyuncular(1, null, { vurgu: false }); soru(1440, 360, yum(u, .1, .5), .8); duraklat(1440, 620, yum(u, D * .55, D * .7)); cips('raise only your number?', 1440, 760, yum(u, .2, .5), KREM, INK, 48); },
    t12: (u, D) => { tTaban(); oyuncular(1, 2, { vurgu: true, benOdeme: '$0.60', odeme: '$0.70' }); hesap([['you alone pick 2', 1], ['lowest is still 1', yum(u, D * .15, D * .3)], ['$0.60  <  $0.70', yum(u, D * .45, D * .6), HAYIR, 70]], 1440, 430); hayir(1440, 760, yum(u, .1, .35), 90); },
    t13: (u) => { tTaban(); oyuncular(1, 1, { odeme: '$0.70' }); damga('EQUILIBRIUM', 1440, 480, 96, EVET, yum(u, .4, .75)); },
    t14: (u, D) => { tTaban(); rozet('everyone picks the same number', 960, 170, 58); basamak(yum(u, 0, D * .6), yum(u, D * .6, D * .95)); },
    t15: (u, D) => { tTaban(); const p = u / D, dus = yum(u, D * .25, D * .42), x = dus < .5 ? 5 : 3;
      oyuncular(3, x, { vurgu: true, benOdeme: '$' + (.6 + .6 - .1 * x).toFixed(2) });
      hesap([['others pick 3, you pick 5', 1], ['$0.70', 1, HAYIR, 70], ['come down to 3: $0.90', yum(u, D * .35, D * .45), EVET, 60]], 1440, 390);
      cips('7 equilibria', 1440, 690, yum(u, D * .65, D * .75), SARI, INK, 80); cips('(no random picks)', 1440, 820, yum(u, D * .7, D * .8), KREM, SOLUK, 44); },
    t16: (u, D) => { tTaban(); basamak(1, 1); gir(yum(u, D * .5, D * .65), 620, 235, () => { kart(620, 235, 800, 230); yazi('Where would real', 620, 190, 70, INK, 700); yazi('players end up?', 620, 280, 70, SEN, 700); }); },
    // ===== deney =====
    d1: (u, D) => { masa(); kose(); gir(yum(u, 0, .5), 960, 450, () => { kart(960, 450, 1300, 620); yazi('American Economic Review · 1990', 960, 225, 50, SOLUK, 700); yazi('“Tacit Coordination Games…”', 960, 330, 74, INK, 700); cizgi([[460, 400], [1460, 400]], '#e4d9c4', 5);
      ['John Van Huyck', 'Raymond Battalio', 'Richard Beil'].forEach((a, i) => gir(yum(u, D * (.1 + i * .14), D * (.1 + i * .14) + .3), 960, 465 + i * 78, () => yazi(a, 960, 465 + i * 78, 60, INK, 700))); });
      cips('university students', 640, 850, yum(u, D * .6, D * .72), KREM, INK, 50); cips('real money', 1340, 850, yum(u, D * .8, D * .92), SARI, INK, 50); },
    d2: (u, D) => { dTaban(); gruplar(yum(u, 0, D * .5)); cips('7 experiments · 107 students', 960, 180, yum(u, D * .35, D * .5), KREM, INK, 56); cips('groups of 14–16', 960, 875, yum(u, D * .75, D * .9), KREM, SOLUK, 38); },
    d3: (u, D) => { dTaban(); gruplar(1); gir(yum(u, 0, .4), 960, 150, () => { kutu(865, 100, 190, 100, 44); g.fillStyle = KREM; g.beginPath(); g.moveTo(905, 192); g.lineTo(885, 232); g.lineTo(960, 196); g.fill(); yazi('…', 960, 135, 90, INK, 700); });
      const c = yum(u, D * .4, D * .65); if (c) cizgi([[850, 220], [kar(850, 1075, c), kar(220, 85, c)]], HAYIR, 16); cips('no negotiation', 1380, 150, yum(u, D * .55, D * .7), KREM, HAYIR, 52); },
    d4: (u, D) => { dTaban(); gruplar(1, 'lowest = ?', yum(u, D * .55, D * .9)); cips('announced after each round: only the lowest number', 960, 180, yum(u, D * .1, D * .3), SARI, INK, 50); },
    d5: (u, D) => { dTaban(); rozet('round 1 · 107 students', 960, 170, 60); eksen(); const a = yum(u, D * .15, D * .45), b = yum(u, D * .6, D * .8), c = yum(u, D * .82, D);
      [2, 5, 5, 18, 34, 10, 33].forEach((n, i) => { const q = i === 6 ? a : i === 0 ? b : c, x = sutun(i + 1), renk = i === 6 ? YENI : i === 0 ? HAYIR : '#a99d8c', vurgu = i === 0 || i === 6;
        noktalar(n, x, 750, 8, renk, q, 9, 21); soluk(q, () => yazi(String(n), x, 750 - Math.ceil(n / 8) * 21 - (vurgu ? 48 : 30), vurgu ? 70 : 44, vurgu ? renk : SOLUK, 700)); }); },
    d6: (u, D) => { dTaban(); gruplar(1); rozet('round ' + Math.min(10, 1 + Math.floor(sinir(u / (D * .85)) * 9.999)) + ' of 10', 960, 180, 72); },
    d7: (u, D) => { dTaban(); gruplar(1, 'lowest: 1', yum(u, D * .35, D * .85)); rozet('round 10', 960, 180, 72); },
    d8: (u, D) => { dTaban(); rozet('round 10 · 107 students', 960, 170, 60); dagilim10(yum(u, 0, D * .65)); gir(yum(u, D * .65, D * .8), 880, 420, () => { rozet('77 picked 1', 880, 420, 70, SARI); ok(720, 450, 520, 560, HAYIR, 12); }); },
    d9: (u, D) => { dTaban(); rozet('round 10 · 107 students', 960, 170, 60); dagilim10(1);
      gir(yum(u, D * .25, D * .38), 1390, 400, () => { rozet('$1.30: needs all 7', 1390, 400, 52, KREM, YENI); ok(1470, 450, sutun(7) - 20, 600, YENI, 11); });
      gir(yum(u, D * .7, D * .82), 790, 400, () => { rozet('$0.70: all 1', 790, 400, 52, KREM, HAYIR); ok(660, 445, 505, 520, HAYIR, 11); });
      cips('most, not everyone', 960, 280, yum(u, .1, .4), SARI, INK, 44); },
    d10: (u, D) => { masa(); etiket('EXAMPLE'); kose(); const dus = yum(u, D * .15, D * .35), pay = Math.round(kar(130, 10, yum(u, D * .25, D * .55)));
      for (let i = 0; i < 7; i++) { const x = 300 + i * 220, tek = i === 3, v = tek && dus > .5 ? 1 : 7; jeton(x, 560, 60, tek ? HAYIR : YAYA_B); kutu(x - 55, 320, 110, 140, 18, tek && dus > .5 ? SARI : KREM, 8); yazi(String(v), x, 393, 90, INK, 700);
        const o = dus <= .5 ? 130 : tek ? 70 : pay; rozet('$' + (o / 100).toFixed(2), x, 690, 44, KREM, o < 130 ? HAYIR : INK); }
      cips('one low number cuts every 7-picker’s pay', 960, 180, yum(u, .1, .4), KREM, INK, 52); cips('picking high only pays if all others pick high', 960, 850, yum(u, D * .65, D * .8), SARI, INK, 50); },
    d11: (u, D) => { dTaban(); gir(yum(u, 0, .4), 960, 410, () => { kart(960, 410, 1100, 360); yazi('one study · students · 1990', 960, 360, 80, INK, 700); yazi('a limit of this evidence', 960, 475, 48, SOLUK, 700); });
      cips('not proof that groups always end up there', 960, 760, yum(u, D * .45, D * .6), SARI, INK, 54); },
    // ===== İsveç =====
    w1: (u, D) => { masa(); etiket(); kose(); miniYol(500, 520, true, yum(u, D * .55, D * .7), 'both left'); miniYol(1420, 520, false, yum(u, D * .65, D * .8), 'both right'); ok(870, 520, 1050, 520, SEN, 18, yum(u, .3, .9)); cips('can a whole group jump?', 960, 180, yum(u, .1, .5), KREM, SEN, 60); },
    w2: (u, D) => { isvec(); [[400, 'all left', false, false, .15], [960, 'all right', true, true, .35], [1520, 'one switches', false, true, .65]].forEach(([x, ad, yukariSag, asagiBatida, a], i) => {
      gir(yum(u, D * a, D * a + .4), x, 520, () => { asfalt(x - 150, 230, 300, 580, false); rozet(ad, x, 165, 50); const q = yum(u, D * a, D);
        const xu = i === 1 || i === 2 ? x + 72 : x - 72, xa = i === 0 ? x + 72 : i === 1 ? x - 72 : x + 72;
        const yu = i === 2 ? kar(740, 590, q) : kar(750, 320, q), ya = i === 2 ? kar(300, 450, q) : kar(290, 720, q);
        araba(xu, yu, -Math.PI / 2, ESKI); araba(xa, ya, Math.PI / 2, YENI);
        if (i === 2) patlama(x + 72, 520, sinir((q - .9) * 10)); else tik(x, 865, 70, EVET, sinir((q - .6) * 3)); if (i === 2) carpi(x, 865, 56, HAYIR, sinir((q - .9) * 10)); }); }); },
    w3: (u, D) => { isvec(); trafik(0, u * 130); rozet('SWEDEN', 960, 200, 100); cips('drove on the left until 1967', 960, 830, yum(u, D * .2, D * .4), KREM, INK, 56); },
    w4: (u, D) => { masa(); etiket('SCHEMATIC'); kose(); [['NORWAY', 'right', 420], ['SWEDEN', 'left', 960], ['FINLAND', 'right', 1500]].forEach(([ad, y_, x], i) => gir(yum(u, i === 1 ? 0 : D * (.2 + i * .1), (i === 1 ? 0 : D * (.2 + i * .1)) + .4), x, 520, () => {
        kart(x, 520, 480, 620, i === 1 ? SARI : KREM); yazi(ad, x, 275, 70, INK, 700); asfalt(x - 130, 340, 260, 360, false); const s = y_ === 'right' ? 1 : -1; araba(x + 62 * s, 520 + 20 * s, -Math.PI / 2, ESKI, .85); araba(x - 62 * s, 520 - 20 * s, Math.PI / 2, YENI, .85); yazi('keeps ' + y_, x, 765, 56, y_ === 'right' ? YENI : ESKI, 700); }));
      rozet('not a map', 960, 890, 30, KREM, SOLUK); },
    w5: (u, D) => { masa(); kose(); cips('1955 · advisory vote on switching', 960, 220, yum(u, 0, .4), KREM, INK, 62); kart(960, 530, 1500, 300); kutu(290, 460, 1340, 120, 24, '#e4d9c4', 3);
      const p = yum(u, D * .3, D * .75); kutu(290, 460, 1340 * .829 * p + 1, 120, 24, HAYIR, 3); yazi((82.9 * p).toFixed(1) + '% NO', 290 + 1340 * .415, 524, 76, '#fff', 700);
      cips('turnout: 53%', 960, 780, yum(u, D * .75, D * .9), KREM, SOLUK, 54); },
    w6: (u, D) => { masa(); kose(); gir(yum(u, 0, .5), 640, 500, () => { kart(640, 500, 640, 620); g.fillStyle = INK; g.beginPath(); g.moveTo(420, 380); g.lineTo(640, 270); g.lineTo(860, 380); g.fill(); for (let i = 0; i < 5; i++) g.fillRect(445 + i * 90, 410, 40, 230); g.fillRect(410, 660, 460, 40); yazi('parliament', 640, 755, 48, SOLUK, 700); });
      cips('1963', 1420, 360, yum(u, .2, .5), KREM, INK, 110); damga('SWITCH ANYWAY', 1420, 600, 76, EVET, yum(u, D * .6, D * .75)); },
    w7: (u, D) => { masa(); kose(); gir(yum(u, D * .25, D * .45), 960, 500, () => { kart(960, 500, 640, 680); kutu(640, 160, 640, 140, 30, HAYIR, 3); yazi('SEPTEMBER 1967', 960, 232, 60, '#fff', 700); yazi('3', 960, 525, 330, INK, 700); yazi('SUNDAY', 960, 765, 80, INK, 700); }); },
    w8: (u, D) => { masa(); kose(); const c = [640, 500], p = yum(u, D * .2, D * .6); daire(...c, 300, KREM, INK, 16);
      g.fillStyle = '#e8664a66'; g.beginPath(); g.moveTo(...c); g.arc(...c, 275, -Math.PI / 2 + Math.PI / 6, -Math.PI / 2 + Math.PI / 6 + p * Math.PI * 5 / 6); g.fill();
      for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6 - Math.PI / 2; yazi(String(i), c[0] + 235 * Math.cos(a), c[1] + 235 * Math.sin(a), 50, INK, 700); } daire(...c, 16, INK);
      cips('01:00 – 06:00', 1370, 390, yum(u, D * .2, D * .35), KREM, INK, 90); cips('general traffic banned', 1370, 540, yum(u, D * .35, D * .5), KREM, HAYIR, 52); cips('longer in some cities', 1370, 680, yum(u, D * .75, D * .9), KREM, SOLUK, 48); },
    w9: (u, D) => { isvec(); const p = u / D, gec = yum(u, D * .3, D * .62), yol_ = 130 * (Math.min(u, D * .18) - D * .18 + Math.max(0, u - D * .72)); trafik(gec, yol_);
      saat(p < .72 ? '04:50' : '05:00'); cips(p < .18 ? 'still on the left' : p < .3 ? 'stop' : p < .72 ? 'carefully cross over' : 'now: drive on the right', 960, 830, 1, p >= .72 ? SARI : KREM, INK, 60); },
    w10: (u, D) => { masa(); etiket('ILLUSTRATION'); kose(); for (let i = 0; i < 12; i++) { const x = 330 + (i % 6) * 252, y = 270 + Math.floor(i / 6) * 270, q = yum(u, .2 + i * .1, .8 + i * .1), sx = Math.cos(Math.PI * q);
        g.save(); g.translate(x, y); cizgi([[0, 60], [0, 130]], '#6b6258', 14); g.scale(Math.max(.05, Math.abs(sx)), 1); daire(0, 0, 90, q < .5 ? ESKI : YENI, '#fff', 12); ok(q < .5 ? 35 : -35, 35, q < .5 ? -35 : 35, -35, '#fff', 15); g.restore(); }
      cips('~360,000 road signs', 960, 800, yum(u, D * .3, D * .5), SARI, INK, 80); },
    w11: (u, D) => { isvec(); trafik(1, 130 * u); cips('nobody moved alone', 960, 220, yum(u, 0, .4), KREM, INK, 70);
      [['law', .35, 400], ['years of preparation', .5, 860], ['one date and time', .7, 1440]].forEach(([s, a, x]) => cips(s, x, 830, yum(u, D * a, D * a + .35), SARI, INK, 50)); },
    // ===== sınır ve bitiş =====
    b1: (u, D) => { masa(); kose(); rozet('the limits', 960, 170, 60);
      gir(yum(u, D * .2, D * .35), 560, 500, () => { kart(560, 500, 680, 420); yazi('does it hold?', 560, 400, 70, INK, 700); tik(560, 580, 180); });
      gir(yum(u, D * .6, D * .75), 1360, 500, () => { kart(1360, 500, 680, 420); yazi('which one happens?', 1360, 400, 64, INK, 700); yazi('?', 1360, 590, 200, SEN, 700); }); },
    b2: (u, D) => { masa(); etiket(); kose(); para(620, 460, 'H', 150); para(1300, 460, 'T', 150); cips('ME', 620, 700, yum(u, D * .3, D * .45), KREM, YAYA_A, 60); cips('YOU', 1300, 700, yum(u, D * .3, D * .45), KREM, SEN, 60);
      cips('match: I win', 600, 840, yum(u, D * .55, D * .65), KREM, YAYA_A, 52); cips('differ: you win', 1320, 840, yum(u, D * .75, D * .85), KREM, SEN, 52); cips('sometimes no fixed choice holds', 960, 180, yum(u, 0, .4), KREM, INK, 56); },
    b3: (u, D) => { masa(); etiket(); kose(); [['H', 'H'], ['H', 'T'], ['T', 'T'], ['T', 'H']].forEach(([a, b], i) => { const x = i % 2 ? 1380 : 540, y = i < 2 ? 330 : 700, q = yum(u, D * i * .2, D * i * .2 + .35), ayni = a === b;
        gir(q, x, y, () => { kart(x, y, 740, 330); para(x - 190, y - 50, a, 78); para(x + 190, y - 50, b, 78); yazi('me', x - 190, y + 62, 36, YAYA_A, 700); yazi('you', x + 190, y + 62, 36, SEN, 700); yazi(ayni ? 'I win' : 'you win', x, y - 50, 50, ayni ? YAYA_A : SEN, 700); yazi(ayni ? 'you want to flip' : 'I want to flip', x, y + 120, 50, INK, 700);
          const fx = ayni ? x + 190 : x - 190; cizgi(Array.from({ length: 21 }, (_, j) => { const t = -2.7 + j * .115; return [fx + 104 * Math.cos(t), y - 50 + 104 * Math.sin(t)]; }), HAYIR, 9); const t = -2.7 + 2.3; ok(fx + 104 * Math.cos(t), y - 50 + 104 * Math.sin(t), fx + 104 * Math.cos(t + .3), y - 50 + 104 * Math.sin(t + .3), HAYIR, 9); }); }); },
    b4: (u, D) => { masa(); etiket(); kose(); const don = Math.cos(u * 7); para(960, 450, don > 0 ? 'H' : 'T', 220, don); cips('50 / 50', 960, 760, yum(u, D * .15, D * .3), SARI, INK, 100); cips('choose at random', 960, 175, yum(u, 0, .4), KREM, INK, 60);
      cips('Nash’s guarantee needs chance', 960, 880, yum(u, D * .65, D * .8), KREM, SEN, 40); },
    b5: (u, D) => { masa(); etiket(); kose(); halka(...O, R, ESKI, ''); grup(); [['habits', .2, 330], ['costs', .35, 500], ['reasons', .5, 670]].forEach(([s, a, y]) => cips(s, 1380, y, yum(u, D * a, D * a + .35), KREM, INK, 76)); cips('left out of the model', 1380, 830, yum(u, D * .7, D * .85), SARI, INK, 52); rozet('a model, not real life', 540, 120, 48); },
    b6: (u, D) => { masa(); gir(yum(u, 0, .35), 450, 515, () => kart(450, 515, 540, 800)); canli(450, 880, 730, yum(u, 0, .9)); soru(1280, 480, yum(u, .2, .6), kar(.85, 1.15, yum(u, .4, D + .5))); },
    b7: (u, D) => { masa(); etiket(); soru(1360, 450, 1, .95); halka(...O, R, ESKI, 'OLD APP'); const p = sinir(u / (D * .95)), i = Math.min(9, Math.floor(p * 10)); const a = yer(i, ...O); daire(a[0], a[1], 66, null, SEN, 10); grup();
      for (let j = 0; j <= i; j++) { const o = yer(j, ...O); gir(1, o[0], o[1], () => { daire(o[0] + 34, o[1] - 36, 23, KREM, SEN, 4); yazi('?', o[0] + 34, o[1] - 34, 32, SEN, 700); }); }
      cips('ask each person', 1360, 720, 1, KREM, INK, 54); },
    b8: (u, D) => { masa(); etiket(); halkalar(); grup(); noHepsi(O, yum(u, .1, D * .35)); yazi('×2', N[0], 520, 220, YENI, 700); yazi('per friend', N[0], 670, 52, YENI);
      damga('NASH EQUILIBRIUM', O[0] + 10, 825, 66, EVET, yum(u, D * .5, D * .65)); cips('even if it is a bad one', 960, 120, yum(u, D * .8, D * .92), SARI, INK, 56); },
    b9: (u, D) => { masa(); gir(yum(u, 0, .45), 960, 490, () => { kart(960, 490, 1300, 640); yazi('What might people around you', 960, 280, 66, INK, 700); yazi('change together, but never alone?', 960, 370, 66, SEN, 700); kutu(430, 480, 1060, 200, 24, '#f0e9da', 3); yazi('your answer…', 480, 540, 48, SOLUK, 600, 'left'); if (Math.floor(u * 2) % 2) { g.fillStyle = INK; g.fillRect(800, 510, 5, 60); } rozet('comments', 1370, 755, 40, SEN, '#fff'); }); },
    b10: (u, D) => { masa(); rozet('NEXT', 960, 150, 70, INK, '#fff'); cips('Where does new money come from?', 960, 285, yum(u, .2, .6), KREM, INK, 76);
      gir(yum(u, .7, 1.2), 960, 630, () => { kart(960, 630, 1100, 480); cizgi([[960, 420], [960, 840]], INK, 6); cizgi([[460, 500], [1460, 500]], INK, 6); yazi('?', 685, 660, 180, YENI, 700); yazi('?', 1235, 660, 180, ESKI, 700); }); },
  };
  // her cümlede güncel tuvale çiz
  return Object.fromEntries(Object.entries(S).map(([id, f]) => [id, (u, D) => { g = C.g; f(u, D); }]));
}
