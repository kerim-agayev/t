// Çizgi karakter motoru: tek görselden çizilerek belirme, renk, göz kırpma, ağız, baş, el, kukla yürüyüşü; ayrıca basit figür.
export const sinir = (v) => Math.max(0, Math.min(1, v));
export const yum = (t, a, b) => { const p = sinir((t - a) / (b - a)); return p * p * (3 - 2 * p); };
export const tuval = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const cokgen = (g, p) => { g.beginPath(); p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); };
const MUREKKEP = '#17130f';

export async function yukle() {
  const resimYukle = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; };
  const al = (u) => fetch(u).then((r) => r.json());
  const [resim, sira, veri, T] = await Promise.all([resimYukle('karakter.png'), resimYukle('sira.png'), al('veri.json'), al('karakter.json')]);
  const font = new FontFace('El', 'url(yazi.ttf)'); document.fonts.add(await font.load());
  const G = resim.width, Y = resim.height;
  const oku = (img) => { const c = tuval(G, Y), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0); return g.getImageData(0, 0, G, Y).data; };
  const rd = oku(resim), sd = oku(sira);
  const ti = (T.tenNoktasi[1] * G + T.tenNoktasi[0]) * 4, ten = `rgb(${rd[ti]},${rd[ti + 1]},${rd[ti + 2]})`;
  const zaman = new Int32Array(G * Y), cizgi = new ImageData(G, Y);
  for (let i = 0, j = 0; i < G * Y; i++, j += 4) {
    zaman[i] = sd[j] * 256 + sd[j + 1];
    cizgi.data[j] = cizgi.data[j + 1] = cizgi.data[j + 2] = Math.min(255, .299 * rd[j] + .587 * rd[j + 1] + .114 * rd[j + 2]);
  }
  // neredeyse beyaz zemin tam beyaz yapılır; yoksa çarpımlı yerleştirmede soluk bir dikdörtgen görünür
  const temiz = tuval(G, Y), tg = temiz.getContext('2d'), td = new ImageData(new Uint8ClampedArray(rd), G, Y);
  for (let j = 0; j < td.data.length; j += 4) if (Math.min(td.data[j], td.data[j + 1], td.data[j + 2]) > 244) td.data[j] = td.data[j + 1] = td.data[j + 2] = 255;
  tg.putImageData(td, 0, 0);
  const katman = (p) => { const c = tuval(G, Y), g = c.getContext('2d'); cokgen(g, p); g.clip(); g.drawImage(temiz, 0, 0); return c; };
  const govde = tuval(G, Y), gg = govde.getContext('2d');
  gg.drawImage(temiz, 0, 0); gg.fillStyle = '#fff';
  for (const p of [T.bas, T.el]) { cokgen(gg, p); gg.fill(); }
  gg.fillRect(0, T.bacakUst, G, Y - T.bacakUst);                      // bacaklar ve çizili gölge ayrı
  const bas = katman(T.bas), el = katman(T.el), bacak = T.bacaklar.map(katman);
  const [cizim, basAn, kisi, boyaT, maske] = [0, 1, 2, 3, 4].map(() => tuval(G, Y));
  const cg = cizim.getContext('2d'), bg = basAn.getContext('2d'), kg = kisi.getContext('2d'), bo = boyaT.getContext('2d'), mg = maske.getContext('2d');

  function goz(g, k) {
    if (k < .02) return;
    for (const p of T.gozler) {
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const kenar = y0 + (y1 - y0) * .68 * k, mx = (x0 + x1) / 2;
      g.save(); cokgen(g, p); g.clip(); g.fillStyle = ten;
      g.beginPath(); g.moveTo(x0 - 3, y0 - 3); g.lineTo(x1 + 3, y0 - 3); g.lineTo(x1 + 3, kenar); g.quadraticCurveTo(mx, kenar + 11 * k, x0 - 3, kenar); g.fill();
      if (k > .85) g.fillRect(x0 - 3, kenar - 2, x1 - x0 + 6, y1 - kenar + 6);
      g.restore();
      g.strokeStyle = MUREKKEP; g.lineWidth = 3.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 2, kenar); g.quadraticCurveTo(mx, kenar + 11 * k, x1 - 2, kenar); g.stroke();
    }
  }
  // k: 1 = görseldeki açık ağız, 0 = kapalı gülümseme
  function agiz(g, k) {
    if (k >= .98) return;
    const [[ax, ay], [bx, by]] = T.agizKose, ust = (ay + by) / 2;
    g.fillStyle = ten; cokgen(g, T.agiz); g.fill(); g.lineWidth = 5; g.strokeStyle = ten; g.stroke();
    g.strokeStyle = MUREKKEP; g.lineCap = 'round';
    if (k > .15) { g.save(); g.translate(0, ust); g.scale(1, k); g.translate(0, -ust); cokgen(g, T.agiz); g.clip(); g.drawImage(temiz, 0, 0); g.restore(); }
    else { g.lineWidth = 4; g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, ust + 15, bx, by); g.stroke(); }
  }
  const dondur = (g, img, [x, y], aci) => { g.save(); g.translate(x, y); g.rotate(aci * Math.PI / 180); g.translate(-x, -y); g.drawImage(img, 0, 0); g.restore(); };

  // yürüyüş: bacaklar yatay şeritlerle bükülür; ADIM kaynak pikselinde yarı adım genliği
  const ADIM = 70, KALDIR = 42;
  function bacakCiz(g, img, faz, guc) {
    const y0 = T.bacakUst, SERIT = 4;
    for (let y = y0 - 40; y < Y; y += SERIT) {                    // 40 px bindirme: gövde zıplayınca boşluk kalmaz
      const s = sinir((y - y0) / (T.ayakY - y0)), hava = Math.max(0, Math.cos(faz));
      const dx = guc * (ADIM * Math.sin(faz) * Math.pow(s, 1.25) + 16 * hava * Math.sin(Math.PI * s));
      const dy = -guc * KALDIR * hava * s * s;
      g.drawImage(img, 0, y, G, SERIT + 1.5, dx, y + dy, G, SERIT + 1.5);
    }
  }

  return {
    G, Y, T, ADIM, resim: temiz,
    poz({ kirp = 0, ag = 1, basAci = 0, elAci = 0, faz = 0, guc = 0 } = {}) {
      bg.clearRect(0, 0, G, Y); bg.drawImage(bas, 0, 0); goz(bg, sinir(kirp)); agiz(bg, sinir(ag));
      kg.globalCompositeOperation = 'source-over'; kg.fillStyle = '#fff'; kg.fillRect(0, 0, G, Y);
      kg.globalCompositeOperation = 'darken';
      const zipla = -12 * guc * Math.abs(Math.cos(faz));               // gövde adımla inip kalkar
      bacakCiz(kg, bacak[0], faz, guc); bacakCiz(kg, bacak[1], faz + Math.PI, guc);
      kg.save(); kg.translate(0, zipla);
      kg.drawImage(govde, 0, 0); dondur(kg, basAn, T.basMerkez, basAci); dondur(kg, el, T.elMerkez, elAci);
      kg.restore();
      return kisi;
    },
    ciz(p) {                                                             // 0..1 çizgiler belirir
      const s = p * 60100, d = cizgi.data;
      for (let i = 0; i < zaman.length; i++) d[i * 4 + 3] = zaman[i] <= s ? 255 : 0;
      cg.putImageData(cizgi, 0, 0); return cizim;
    },
    boya(p) {                                                            // 0..1 renk fırça darbeleriyle gelir
      mg.clearRect(0, 0, G, Y); mg.lineCap = 'round'; mg.lineWidth = Y / 8.8; mg.strokeStyle = '#000';
      const N = 15; let k = p * N;
      for (let i = 0; i < N && k > 0; i++, k--) {
        const y = -60 + i * (Y + 340) / N, u = Math.min(1, k), a = i % 2 ? [G + 156, y - 40] : [-160, y + 130], b = i % 2 ? [-160, y + 130] : [G + 156, y - 40];
        mg.beginPath(); mg.moveTo(...a); mg.lineTo(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); mg.stroke();
      }
      bo.globalCompositeOperation = 'source-over'; bo.clearRect(0, 0, G, Y); bo.drawImage(temiz, 0, 0);
      bo.globalCompositeOperation = 'destination-in'; bo.drawImage(maske, 0, 0);
      kg.globalCompositeOperation = 'source-over'; kg.fillStyle = '#fff'; kg.fillRect(0, 0, G, Y); kg.drawImage(this.ciz(1), 0, 0); kg.drawImage(boyaT, 0, 0);
      return kisi;
    },
    // sahneye yerleştir: x = karakterin orta noktası, zemin = ayak tabanı (sahne koordinatı)
    yerlestir(g, img, x, zemin, olcek, { golge = true, ayna = false } = {}) {
      g.save(); g.translate(x, zemin); g.scale(ayna ? -olcek : olcek, olcek); g.translate(-T.merkezX, -T.tabanY);
      if (golge) { g.fillStyle = 'rgba(40,30,20,.16)'; g.beginPath(); g.ellipse(T.merkezX, T.tabanY - 22, 285, 30, 0, 0, 7); g.fill(); }
      g.globalCompositeOperation = 'multiply'; g.drawImage(img, 0, 0); g.restore();
    },
    kalemNoktasi(p) {
      let i = veri.yol.findIndex((q) => q[0] > p); if (i < 0) i = veri.yol.length - 1;
      let x = 0, y = 0, n = 0; for (let k = Math.max(0, i - 4); k <= Math.min(veri.yol.length - 1, i + 3); k++) { x += veri.yol[k][1]; y += veri.yol[k][2]; n++; }
      return [x / n, y / n];
    },
  };
}

// ---- basit çizim yardımcıları (ayrıntılı karakter gerekmeyen sahneler) ----
export function yol(g, noktalar, p = 1, kalin = 7, renk = MUREKKEP) {
  if (p <= 0) return;
  const L = [0]; for (let i = 1; i < noktalar.length; i++) L.push(L[i - 1] + Math.hypot(noktalar[i][0] - noktalar[i - 1][0], noktalar[i][1] - noktalar[i - 1][1]));
  const hedef = L[L.length - 1] * Math.min(1, p); g.strokeStyle = renk; g.lineWidth = kalin; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(...noktalar[0]);
  for (let i = 1; i < noktalar.length; i++) {
    if (L[i] <= hedef) g.lineTo(...noktalar[i]);
    else { const u = sinir((hedef - L[i - 1]) / (L[i] - L[i - 1])); g.lineTo(noktalar[i - 1][0] + (noktalar[i][0] - noktalar[i - 1][0]) * u, noktalar[i - 1][1] + (noktalar[i][1] - noktalar[i - 1][1]) * u); break; }
  }
  g.stroke();
}
export const yay = (x, y, r, a = 0, b = 2 * Math.PI, n = 40, e = 2) => Array.from({ length: n + 1 }, (_, i) => { const q = a + (b - a) * i / n; return [x + (r + e * Math.sin(q * 5)) * Math.cos(q), y + (r + e * Math.cos(q * 4)) * Math.sin(q)]; });
// Sprouts tarzı basit renkli figür: (x, zemin), boy piksel; p çizilme, salla el sallama zamanı
export function basitFigur(g, x, zemin, boy, { p = 1, renk = '#d9663c', salla = null, mutlu = true } = {}) {
  if (p <= 0) return;
  const r = boy * .15, bas = zemin - boy + r, boyun = bas + r, kalca = zemin - boy * .36, omuz = boyun + boy * .07;
  g.fillStyle = renk; g.globalAlpha = yum(p, .1, .5); g.beginPath(); g.arc(x, bas, r, 0, 7); g.fill(); g.globalAlpha = 1;
  yol(g, yay(x, bas, r), yum(p, 0, .35), 6);
  const w = boy * .05, uzuv = (n, a, b) => { yol(g, n, yum(p, a, b), w + 9); yol(g, n, yum(p, a, b), w, renk); };
  uzuv([[x, boyun], [x - 4, kalca]], .3, .5);
  uzuv([[x - 4, kalca], [x - boy * .13, zemin - boy * .17], [x - boy * .15, zemin]], .45, .7);
  uzuv([[x - 4, kalca], [x + boy * .11, zemin - boy * .18], [x + boy * .13, zemin]], .55, .8);
  uzuv([[x, omuz], [x - boy * .17, omuz + boy * .12], [x - boy * .2, omuz + boy * .28]], .65, .85);
  const s = salla === null ? null : Math.sin(salla * 11);
  uzuv([[x, omuz], [x + boy * .18, omuz + (s === null ? boy * .12 : -boy * .02)], s === null ? [x + boy * .21, omuz + boy * .28] : [x + boy * (.25 + .07 * s), omuz - boy * .2]], .75, .95);
  if (p > .6) { g.fillStyle = MUREKKEP; for (const d of [-.35, .3]) { g.beginPath(); g.arc(x + r * d, bas - r * .12, r * .09, 0, 7); g.fill(); }
    yol(g, mutlu ? yay(x, bas + r * .15, r * .45, .35, 2.75, 14, 0) : yay(x, bas + r * .75, r * .45, 3.6, 5.8, 14, 0), yum(p, .6, 1), 4.5); }
}
