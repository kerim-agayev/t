// Her anlatım cümlesinin çekimi (kimlikler sahneler.py ile aynı). Alanlar:
//   set : sahne adı (vinc, blok, rampa, delik, sikisma, levye, makara, sutun, satranc)
//   cam : [yön°, yükseklik°, uzaklık m, hx, hy, hz] ya da (c) => dizi;  sur: yön kayması °/sn
//   s   : (c) => sahne durumu;  kat: katman rozetleri;  kes: true ise aynı sette de kararıp keser
//   ui  : (c, e) => ekran öğeleri (e.yazi, e.etiket). c.p cümle içi 0..1, c.q çekim içi 0..1, c.n(ad) 3B nokta.
// Görüntünün alt %15'ine ve sağ alttaki katman rozetine öğe koyma.
import * as M from './mekanik.js';

const adim = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
const kunye = (e, id, t, y = 0.085, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'kunye', ...ek });
const baslik = (e, id, t, y = 0.17, ek = {}) => e.yazi(id, t, { x: 0.045, y, hiza: 'sol', sinif: 'orta', ...ek });
const kart = (e, id, t, x, y, ek = {}) => e.yazi(id, t, { x, y, sinif: 'kart ' + (ek.tur || ''), ...ek });
const dip = (e, id, t, ek = {}) => e.yazi(id, t, { x: 0.045, y: 0.805, hiza: 'sol', sinif: 'not dip', ...ek });
const sayi = (x, h = 0) => x.toLocaleString('en-US', { minimumFractionDigits: h, maximumFractionDigits: h });

/** Canlı gösterge: satırlar [ad, değer yazısı, oran 0..1, tür] */
const olcek = (e, id, satirlar, { x = 0.045, y = 0.45, alt = '', opak = 1 } = {}) =>
  e.yazi(id, `<div class="olcek">${satirlar.map(([ad, deger, oran, tur = '']) => `<u>${ad}</u><b>${deger}</b><s class="${tur}"><i style="width:${(Math.max(0, Math.min(1, oran)) * 100).toFixed(1)}%"></i></s>`).join('')}${alt ? `<small>${alt}</small>` : ''}</div>`, { x, y, hiza: 'sol', opak });

const secenek = (e, secili = null, oran = [1, 1, 1]) => {
  [['A', '1 meter'], ['B', '10 meters'], ['C', '60 meters']].forEach(([h, ad], i) => { if (oran[i] > 0) kart(e, 'secenek' + h, `<b>${h}</b>&nbsp; ${ad}`, 0.17, 0.36 + i * 0.135, { tur: secili === h ? 'secili' : '', opak: oran[i] }); });
};

const zaman = (e, isaret, y = 0.14) => e.yazi('zaman', `<div style="display:flex;align-items:center;gap:1.6vw">
  <div class="kart${isaret === 0 ? ' secili' : ''}" style="position:static"><b>c. 515 BC</b><small>cranes in common use in Greece</small></div>
  <div style="width:9vw;height:.35vh;background:#cdbb9f"></div>
  <div class="kart${isaret === 1 ? ' secili' : ''}" style="position:static"><b>late 1st century BC</b><small>Vitruvius writes</small></div></div>`, { x: 0.5, y });

// ---------------------------------------------------------------- vinç yardımcıları
const aciHesap = (a, kisi) => M.kisiAcisi(M.TAS_KG * a * a * a, Math.max(1, kisi)) ?? 0.5;
/** Çarklı vinç durumu: yürüyen açısı taş ağırlığına ve kişi sayısına göre (sürtünmesiz denge). */
const carkli = (ek = {}) => {
  const a = ek.a ?? 1, kisi = ek.yuruyen ?? 1;
  return { kip: 'cark', n: 5, a, yuruyen: kisi, aci: aciHesap(a, kisi), lift: 0.6, ...ek };
};
const cikrikli = (ek = {}) => ({ kip: 'cikrik', n: 3, lift: 0.3, a: 1, ...ek });
const gizli = (...adlar) => Object.fromEntries(adlar.map((a) => [a, 0]));

const GENIS = [38, 9, 25, 0.6, 3.9, 0.4];
const YAKIN = [64, 7, 13.5, 1.7, 2.5, -0.2];           // çarkta yürüyen
const YAN = [90, 3, 13, 2.3, 2.75, 0.3];               // çarka yandan

export const CEKIM = {
  // ================= 1. kanca
  Hook_0: { set: 'vinc', cam: [76, 5, 11.5, 1.9, 2.3, -0.1], sur: -1.6, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.35 + 0.014 * c.tk, yardimci: 0 }), ui: () => {} },
  Hook_1: { set: 'vinc', cam: [40, 9, 24, 0.6, 3.8, 0.4], sur: -1.4, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.55 + 0.012 * c.tk, vur: { kereste: c.p > 0.18 && c.p < 0.36 ? 1 : 0, ip: c.p >= 0.36 && c.p < 0.52 ? 1 : 0, masa: c.p >= 0.52 && c.p < 0.66 ? 1 : 0, cark: c.p >= 0.7 ? 0.5 : 0 } }),
    ui: (c, e) => { baslik(e, 'motorsuz', 'No engine', 0.12);
      [['timber', 'ayakAlt', 0.17, 0.46, 0.18], ['rope', 'halatUst', 0.17, 0.27, 0.36], ['iron', 'masa', 0.17, 0.74, 0.52], ['footsteps', 'yuruyen', 0.82, 0.38, 0.7]]
        .forEach(([ad, n, x, y, p]) => { if (c.p >= p) e.etiket('h' + ad, ad, c.n(n), { x, y, katman: 'kurgu', opak: adim(c.p, p, p + 0.08) }); }); } },
  Hook_2: { set: 'vinc', cam: [30, 7, 25, -3.4, 3.9, 0.8], sur: 1.2, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.65 + 0.012 * c.tk }),
    ui: (c, e) => { kunye(e, 'luc', 'Lucretius · 1st century BC<br>a comparison in his poem', 0.1);
      e.yazi('latin', '<i>…per trocleas et tympana…</i>', { x: 0.045, y: 0.2, hiza: 'sol', sinif: 'orta', renk: '#ffb55c', opak: adim(c.p, 0.18, 0.3) });
      baslik(e, 'ceviri', '“With pulleys and wheels, a machine<br>moves many things of great weight,<br>and lifts them with light effort.”', 0.38, { opak: adim(c.p, 0.4, 0.55) });
      kunye(e, 'ceviriNot', 'our translation', 0.54, { opak: adim(c.p, 0.55, 0.65) }); } },
  Hook_3: { set: 'vinc', cam: [52, 9, 19, -0.5, 3.1, 0.2], sur: -1, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.75 + 0.012 * c.tk, vur: { tas: c.p > 0.5 ? 0.6 : 0 } }),
    ui: (c, e) => { baslik(e, 'tahmin', 'Your guess', 0.12);
      e.etiket('bir', 'raise it 1 meter', c.n('tas'), { x: 0.17, y: 0.58, katman: 'kurgu', opak: adim(c.p, 0.55, 0.68) });
      e.etiket('kac', 'how far must you walk?', c.n('yuruyen'), { x: 0.8, y: 0.2, katman: 'kurgu', opak: adim(c.p, 0.3, 0.42) }); } },
  Hook_4: { set: 'vinc', cam: [52, 9, 19, -0.5, 3.1, 0.2], sur: -1, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.85 + 0.01 * c.tk }),
    ui: (c, e) => { baslik(e, 'tahmin', 'Walk how far to lift 1 meter?', 0.12); secenek(e, null, [adim(c.p, 0.02, 0.08), adim(c.p, 0.24, 0.3), adim(c.p, 0.46, 0.52)]);
      const k = c.t - c.c.son; if (k > 0.1) { const n = 3 - Math.floor((k - 0.1) / 1.05); if (n >= 1) e.yazi('sayim' + n, String(n), { x: 0.86, y: 0.3, sinif: 'buyuk' }); } } },

  // ================= 2. sorun
  Stone_0: { set: 'blok', cam: [8, 9, 8.2, -0.5, 0.95, 0], sur: 2, kat: ['cizim'],
    s: () => ({ tasi: 0, hava: 0 }),
    ui: (c, e) => { baslik(e, 'sorun', 'The problem', 0.12);
      e.etiket('kup', '1 m³ of marble', c.n('buyuk'), { x: 0.18, y: 0.45, katman: 'cizim', opak: adim(c.p, 0.25, 0.35) });
      kart(e, 'agir', '≈ <b>2.75 t</b><small>metric tons</small>', 0.84, 0.46, { opak: adim(c.p, 0.6, 0.7) }); } },
  Stone_1: { set: 'blok', cam: [4, 12, 11, 0.1, 0.95, 0], sur: 1.4, kat: ['tahmin', 'cizim'],
    s: (c) => ({ tasi: adim(c.p, 0.0, 0.3), hava: 0 }),
    ui: (c, e) => { kunye(e, 'coulton', 'J. J. Coulton’s estimate', 0.09);
      e.etiket('dort', 'four men with poles: about 450 kg', c.n('kucuk'), { x: 0.25, y: 0.23, katman: 'tahmin', opak: adim(c.p, 0.45, 0.55) });
      e.etiket('buyukE', 'our block: about 2,750 kg', c.n('buyuk'), { x: 0.76, y: 0.23, katman: 'cizim', opak: adim(c.p, 0.82, 0.9) }); } },
  Stone_2: { set: 'rampa', cam: [24, 15, 20, -2.0, 1.0, 0], sur: 0.9, kat: ['cizim'],
    s: (c) => ({ kur: 1, s: 0.1 + 0.88 * adim(c.p, 0.1, 0.82), adamSay: 8, yol: c.tk * 0.5, kaldirac: c.p > 0.8 ? c.tk : 0 }),
    ui: (c, e) => { kunye(e, 'misir', 'ancient Egypt', 0.09); baslik(e, 'rampaB', 'The ramp', 0.17);
      e.etiket('toprak', 'earth and mud brick', c.n('rampa'), { x: 0.2, y: 0.7, katman: 'cizim', opak: adim(c.p, 0.3, 0.4) });
      e.etiket('kaldir', 'then lever it into place', c.n('yuk'), { x: 0.76, y: 0.22, katman: 'cizim', opak: adim(c.p, 0.82, 0.9) });
      dip(e, 'rampaNot', 'schematic · slope drawn at 1 : 8'); } },
  Stone_3: { set: 'rampa', cam: [14, 17, 21, -1.8, 1.0, 0], sur: 0.9, kat: ['tahmin', 'cizim'],
    s: (c) => ({ kur: 1, s: 0.25 + 0.3 * c.p, adamSay: 4 + Math.round(10 * adim(c.p, 0.55, 0.95)), yol: c.tk * 0.5 }),
    ui: (c, e) => { baslik(e, 'sinir', 'No fixed limit', 0.12); kunye(e, 'sinirN', 'Coulton: unlike a winch crane', 0.21);
      kart(e, 'ekle', 'heavier stone?<br><b>add more people</b>', 0.78, 0.22, { opak: adim(c.p, 0.72, 0.82) }); } },
  Stone_4: { set: 'rampa', cam: [30, 18, 26, -3.4, 0.8, 0], sur: 1.2, kat: ['cizim'],
    s: (c) => ({ kur: c.p < 0.5 ? 1 - adim(c.p, 0.24, 0.48) : adim(c.p, 0.66, 0.96), s: 0.2, adamSay: 6 }),
    ui: (c, e) => { baslik(e, 'bedel', c.p < 0.24 ? 'Build it' : c.p < 0.62 ? 'Clear it away' : 'Build another', 0.12); } },
  Stone_5: { set: 'blok', cam: [-14, 6, 8.5, -0.6, 1.6, 0], sur: 2.5, kat: ['cizim'],
    s: (c) => ({ tasi: 0, hava: 1.5 * adim(c.q, 0.05, 0.9) }),
    ui: (c, e) => { baslik(e, 'duz', 'Straight up,<br>with fewer people?', 0.18); } },

  // ================= 3. Roma'dan eski
  Older_0: { set: 'delik', cam: [0, 14, 9.5, 0, 1.25, 0], sur: 1.4, kat: ['kanit', 'cizim'],
    s: () => ({ kip: 'iki', ac: 1, sok: 0, aski: 0 }),
    ui: (c, e) => { e.yazi('icat', 'The Romans didn’t invent the crane', { x: 0.5, y: 0.14, sinif: 'orta', opak: adim(c.p, 0.15, 0.3) }); } },
  Older_1: { set: 'delik', cam: [12, 20, 7.6, 0, 0.9, 0], sur: -1.2, kat: ['kanit', 'cizim'],
    s: () => ({ kip: 'iki', ac: 1, sok: 0, aski: 0 }),
    ui: (c, e) => { baslik(e, 'delikB', 'Holes in Greek building blocks', 0.1);
      e.etiket('md', 'holes for iron tongs', c.n('masaDelik'), { x: 0.2, y: 0.7, katman: 'kanit', opak: adim(c.p, 0.4, 0.5) });
      e.etiket('ld', 'hole for a lewis', c.n('lewisDelik'), { x: 0.76, y: 0.24, katman: 'kanit', opak: adim(c.p, 0.72, 0.82) });
      dip(e, 'sema', 'our drawing · right block cut open'); } },
  Older_2: { set: 'delik', cam: [4, 11, 9.2, 0, 1.35, 0], sur: 1, kat: ['kanit', 'cizim'],
    s: (c) => ({ kip: 'iki', ac: 1 - adim(c.p, 0.05, 0.22), sok: adim(c.p, 0.02, 0.34), aski: adim(c.p, 0.25, 0.5), lw: 0.75 * adim(c.p, 0.36, 0.55) }),
    ui: (c, e) => { baslik(e, 'asili', 'The stone hung from a rope', 0.1);
      kart(e, 'yaygin', 'common after<br><b>c. 515 BC</b>', 0.5, 0.73, { opak: adim(c.p, 0.62, 0.72) }); } },
  Older_3: { set: 'delik', cam: [-10, 12, 11.5, 0, 1.0, 0], sur: 1.6, kat: ['tahmin', 'cizim'],
    s: (c) => ({ kip: 'boy', kucuk: adim(c.p, 0.42, 0.68) }),
    ui: (c, e) => { kunye(e, 'arg', 'Coulton’s argument', 0.09); baslik(e, 'kucukB', 'Cranes spread, blocks shrink', 0.17);
      e.etiket('ufak', 'sizes a crane could manage', c.n('kucuk'), { x: 0.8, y: 0.34, katman: 'tahmin', opak: adim(c.p, 0.72, 0.82) });
      dip(e, 'sema2', 'schematic'); } },
  Older_4: { set: 'vinc', cam: [30, 12, 29, 0.4, 4.6, 0.4], sur: 2, kat: ['kurgu'],
    s: () => cikrikli({ lift: 0.1 }),
    ui: (c, e) => { zaman(e, c.p > 0.4 ? 1 : 0, 0.12); kunye(e, 'kitap', 'On Architecture, book 10', 0.24, { opak: adim(c.p, 0.6, 0.7) }); } },

  // ================= 4. iskelet (Vitruvius: üç makaralı vinç)
  Frame_0: { set: 'vinc', cam: [26, 10, 27, 0.2, 4.0, 0.4], sur: 1.6, kat: ['kanit', 'kurgu'], kes: true,
    s: (c) => cikrikli({ lift: 0, v: { kereste: adim(c.p, 0.04, 0.35), gergi: adim(c.p, 0.68, 0.88), ...gizli('ustBlok', 'altBlok', 'masa', 'tas', 'aks', 'ip') } }),
    ui: (c, e) => { baslik(e, 'iskelet', 'The frame', 0.1); kunye(e, 'v102', 'Vitruvius 10.2', 0.19);
      e.etiket('iki', 'two timbers', c.n('kereste'), { x: 0.17, y: 0.42, katman: 'kanit', opak: adim(c.p, 0.3, 0.4) });
      e.etiket('gergiE', 'stay ropes', c.n('gergi'), { x: 0.83, y: 0.36, katman: 'kanit', opak: adim(c.p, 0.82, 0.9) }); } },
  Frame_1: { set: 'vinc', cam: [16, 7, 22, 0, 4.4, 1.2], sur: 1.2, kat: ['kanit', 'kurgu'],
    s: (c) => cikrikli({ lift: 0, v: { ustBlok: adim(c.p, 0.0, 0.2), altBlok: adim(c.p, 0.58, 0.76), tas: adim(c.p, 0.6, 0.62), masa: adim(c.p, 0.8, 0.96), aks: 0, ip: adim(c.p, 0.64, 0.96) } }),
    ui: (c, e) => { baslik(e, 'makB', 'Blocks and pulleys', 0.1);
      e.etiket('ustB', 'upper block', c.n('ustBlok'), { x: 0.18, y: 0.26, katman: 'kanit', opak: adim(c.p, 0.22, 0.32) });
      e.etiket('altB', 'lower block', c.n('altBlok'), { x: 0.18, y: 0.6, katman: 'kanit', opak: adim(c.p, 0.76, 0.86) });
      dip(e, 'duzen', 'layout simplified: pulleys drawn side by side'); } },
  Frame_2: { set: 'vinc', cam: [126, 14, 13, 0.1, 1.5, 0.5], sur: -1.4, kat: ['kanit', 'kurgu'],
    s: (c) => cikrikli({ lift: 0.34 * adim(c.p, 0.55, 1), cikrik: c.p > 0.4 ? 4 : 0, v: { aks: adim(c.p, 0.0, 0.2), ip: 1 }, vur: { kollar: c.p > 0.45 && c.p < 0.75 ? 1 : 0 } }),
    ui: (c, e) => { baslik(e, 'cikrikB', 'The windlass', 0.1);
      e.etiket('aksE', 'turning axle', c.n('cikrik'), { x: 0.17, y: 0.36, katman: 'kanit', opak: adim(c.p, 0.2, 0.3) });
      e.etiket('kolE', 'handspikes', c.n('kolu'), { x: 0.17, y: 0.58, katman: 'kanit', opak: adim(c.p, 0.5, 0.6) }); } },
  Frame_3: { set: 'vinc', cam: [10, 4, 9, -0.2, 6.9, 2.4], sur: 3, kat: ['kurgu'],
    s: (c) => cikrikli({ lift: 0.34 + 0.05 * c.tk, cikrik: 4 }),
    ui: (c, e) => { baslik(e, 'neden', 'Why the little wheels?', 0.1); } },

  // ================= 5. makaralar
  Pulleys_0: { set: 'makara', cam: [0, 2, 12.6, -1.5, 2.85, 0], kat: ['cizim'],
    s: (c) => ({ n: 1, lift: 0.9 * adim(c.p, 0.45, 0.95) }),
    ui: (c, e) => { baslik(e, 'tek', 'One fixed pulley', 0.1);
      e.etiket('cek', 'pull down ↓', c.n('serbest'), { x: 0.82, y: 0.42, katman: 'cizim', opak: adim(c.p, 0.55, 0.65) });
      e.etiket('yuk', 'load goes up ↑', c.n('yuk'), { x: 0.2, y: 0.5, katman: 'cizim', opak: adim(c.p, 0.78, 0.86) }); } },
  Pulleys_1: { set: 'makara', cam: [0, 2, 12.6, -1.5, 2.85, 0], kat: ['kanit', 'cizim'],
    s: (c) => ({ n: 1, lift: 0.3 + 1.2 * adim(c.p, 0.3, 0.95), kovaKip: true }),
    ui: (c, e) => { kart(e, 'asur', '<b>Assyria · 9th century BC</b><small>a relief shows a pulley drawing water<br>earliest evidence Coulton cites</small>', 0.2, 0.2, { opak: adim(c.p, 0.15, 0.3) }); dip(e, 'bizim', 'our drawing, not the relief'); } },
  Pulleys_2: { set: 'makara', cam: [0, 2, 12.6, -1.5, 2.85, 0], kat: ['cizim'],
    s: (c) => ({ n: 1, lift: 0.5 + 0.25 * adim(c.p, 0.3, 0.9) }),
    ui: (c, e) => { baslik(e, 'yok', 'No force saved', 0.1);
      olcek(e, 'olc1', [['load', '1,000 kg', 1, 'tas'], ['your pull', '1,000 kg', adim(c.p, 0.5, 0.7)]], { y: 0.46, alt: 'ideal: no friction, rope weight ignored', opak: adim(c.p, 0.25, 0.4) }); } },
  Pulleys_3: { set: 'makara', cam: [0, 2, 12.6, -1.5, 2.85, 0], kat: ['cizim'],
    s: (c) => ({ n: 2, lift: 0.0, kol: 2 * adim(c.p, 0.55, 0.9) }),
    ui: (c, e) => { baslik(e, 'iki', 'A pulley on the load', 0.1);
      e.etiket('hareketli', 'moves with the load', c.n('altM'), { x: 0.2, y: 0.74, katman: 'cizim', opak: adim(c.p, 0.2, 0.3) });
      kart(e, 'ikiKol', '<b>2</b> stretches share it', 0.2, 0.34, { opak: adim(c.p, 0.72, 0.82) }); } },
  Pulleys_4: { set: 'makara', cam: [0, 2, 12.6, -1.5, 2.85, 0], kat: ['cizim'],
    s: (c) => ({ n: 2, lift: adim(c.p, 0.35, 0.95), kol: 2 }),
    ui: (c, e) => { baslik(e, 'bedel2', 'Half the force, twice the rope', 0.1); const l = adim(c.p, 0.35, 0.95);
      olcek(e, 'olc2', [['your pull', '500 kg', 0.5], ['rope pulled in', `${sayi(2 * l, 1)} m`, 2 * l / 5], ['load raised', `${sayi(l, 1)} m`, l / 5, 'tas']], { y: 0.5, alt: '1,000 kg load · ideal' }); } },
  Pulleys_5: { set: 'makara', cam: [0, 2, 12.6, -1.3, 2.85, 0], kat: ['kanit', 'cizim'],
    s: (c) => ({ n: 3, lift: 0, kol: 3 * adim(c.p, 0.62, 0.95) }),
    ui: (c, e) => { baslik(e, 'tri', 'Trispast', 0.1); kunye(e, 'tri2', 'Vitruvius: three pulleys', 0.19);
      e.etiket('alttaki', '1 below', c.n('altM'), { x: 0.85, y: 0.55, katman: 'kanit', opak: adim(c.p, 0.36, 0.44) });
      e.etiket('ustteki', '2 above', c.n('ustM'), { x: 0.85, y: 0.3, katman: 'kanit', opak: adim(c.p, 0.48, 0.56) });
      kart(e, 'ucKol', '<b>3</b> stretches', 0.17, 0.45, { opak: adim(c.p, 0.75, 0.85) });
      dip(e, 'duzen2', 'layout simplified'); } },
  Pulleys_6: { set: 'makara', cam: [0, 2, 12.9, -1.5, 2.85, 0], kat: ['kanit', 'cizim'],
    s: (c) => ({ n: 5, lift: adim(c.p, 0.45, 0.98), kol: 5 * adim(c.p, 0.05, 0.38) }),
    ui: (c, e) => { baslik(e, 'penta', 'Pentaspast', 0.1); kunye(e, 'penta2', '2 below · 3 above', 0.19); const l = adim(c.p, 0.45, 0.98);
      olcek(e, 'olc5', [['your pull', '200 kg', 0.2], ['rope pulled in', `${sayi(5 * l, 1)} m`, l], ['load raised', `${sayi(l, 1)} m`, l / 5, 'tas']], { y: 0.52, alt: '1,000 kg load · ideal', opak: adim(c.p, 0.4, 0.5) }); } },
  Pulleys_7: { set: 'makara', cam: [14, 4, 12, -1.5, 2.85, 0], sur: 1.5, kat: ['cizim'],
    s: (c) => ({ n: 5, lift: 1 + 0.06 * c.tk, kol: 5 }),
    ui: (c, e) => { baslik(e, 'surtunme', 'Real pulleys rub', 0.1);
      olcek(e, 'olcS', [['ideal pull', '200 kg', 0.2], ['real pull', 'more than 200 kg', 0.2 + 0.1 * adim(c.p, 0.4, 0.8)]], { y: 0.45, alt: 'how much more depends on the rig' }); } },

  // ================= 6. çıkrık
  Windlass_0: { set: 'vinc', cam: [122, 15, 10.5, 0.2, 1.4, 0.5], sur: -1.5, kat: ['kanit', 'kurgu'],
    s: (c) => cikrikli({ lift: 0.3 + 0.03 * c.tk, cikrik: 4, vur: { kollar: c.p > 0.2 ? 1 : 0 } }),
    ui: (c, e) => { baslik(e, 'kalB', 'Each handspike is a lever', 0.1); e.etiket('kolL', 'handspike', c.n('kolu'), { x: 0.17, y: 0.32, katman: 'kanit', opak: adim(c.p, 0.25, 0.35) }); } },
  Windlass_1: { set: 'levye', cam: [6, 8, 8.4, 0.5, 0.95, 0], sur: 1.4, kat: ['kanit', 'cizim'],
    s: (c) => ({ bas: adim(c.p, 0.45, 0.85) }),
    ui: (c, e) => { kunye(e, 'v103', 'Vitruvius 10.3', 0.09); baslik(e, 'levyeB', 'The crowbar', 0.17);
      e.etiket('pivot', 'pivot', c.n('dayanak'), { x: 0.45, y: 0.76, katman: 'cizim', opak: adim(c.p, 0.3, 0.4) });
      e.etiket('uzakE', 'push far from it', c.n('uzak'), { x: 0.76, y: 0.22, katman: 'cizim', opak: adim(c.p, 0.45, 0.55) }); } },
  Windlass_2: { set: 'vinc', cam: [138, 18, 11.5, 1.1, 1.3, 0.9], sur: 1.6, kat: ['tahmin', 'kurgu'],
    s: (c) => cikrikli({ lift: 0.5 + 0.025 * c.tk, cikrik: 4 }),
    ui: (c, e) => { kunye(e, 'ornek', 'Coulton’s example', 0.09);
      kart(e, 'x10', 'windlass <b>× 10</b>', 0.19, 0.24, { tur: 'tahmin', opak: adim(c.p, 0.3, 0.42) });
      kart(e, 'x6', '6 pulleys <b>× 6</b>', 0.19, 0.39, { tur: 'tahmin', opak: adim(c.p, 0.75, 0.85) }); dip(e, 'uc', 'our model draws 3 pulleys, not 6'); } },
  Windlass_3: { set: 'vinc', cam: [116, 22, 12, 0.5, 1.1, 1.5], sur: 1.4, kat: ['tahmin', 'kurgu'],
    s: (c) => cikrikli({ lift: 0.62 + 0.025 * c.tk, cikrik: 4 }),
    ui: (c, e) => { kunye(e, 'ornek', 'Coulton’s example · 4 men', 0.09);
      kart(e, 'alti', '≈ <b>6 t</b><small>on paper, before friction</small>', 0.19, 0.28, { tur: 'tahmin', opak: adim(c.p, 0.45, 0.55) }); dip(e, 'uc', 'our model draws 3 pulleys, not 6'); } },
  Windlass_4: { set: 'vinc', cam: [150, 18, 12.5, -0.6, 1.2, 0.2], sur: 1.2, kat: ['kurgu'],
    s: (c) => cikrikli({ lift: 0.74 + 0.02 * c.tk, cikrik: 5 }),
    ui: (c, e) => { baslik(e, 'engel', 'No room on the axle', 0.1); } },
  Windlass_5: { set: 'vinc', cam: [34, 10, 22, 0.4, 3.4, 0.4], sur: 2, kat: ['kurgu'],
    s: (c) => cikrikli({ lift: 0.82 + 0.012 * c.tk, cikrik: 4 }),
    ui: (c, e) => { kart(e, 'kaldirac', 'more <b>leverage</b>', 0.18, 0.3, { opak: adim(c.p, 0.3, 0.42) }); kart(e, 'guc', 'more <b>power</b>', 0.82, 0.3, { opak: adim(c.p, 0.55, 0.65) }); } },

  // ================= 7. büyük çark
  Wheel_0: { set: 'vinc', cam: [48, 13, 17, 0.9, 2.6, -0.2], sur: -1.6, kat: ['kanit', 'kurgu'], kes: true,
    s: (c) => ({ kip: 'tambur', n: 5, lift: 0.4, a: 1, irgatKisi: 0, v: { tambur: adim(c.p, 0.45, 0.75), irgat: 0 }, vur: { tambur: c.p > 0.7 ? 0.7 : 0 } }),
    ui: (c, e) => { baslik(e, 'agirY', 'Much heavier loads', 0.1); kunye(e, 'v1025', 'Vitruvius 10.2', 0.19);
      e.etiket('tamburE', 'large drum on the axle', c.n('tambur'), { x: 0.8, y: 0.24, katman: 'kanit', opak: adim(c.p, 0.75, 0.85) }); dip(e, 'sade', 'simplified: drum to one side, single rows of pulleys'); } },
  Wheel_1: { set: 'vinc', cam: (c) => (c.p < 0.5 ? [64, 17, 23, 1.2, 2.2, -2.2] : [66, 8, 15, 1.7, 2.6, -0.2]), sur: -1, kat: ['kanit', 'kurgu'],
    s: (c) => (c.p < 0.53
      ? { kip: 'tambur', n: 5, lift: 0.4 + 0.008 * c.tk, a: 1, irgatKisi: 4 }
      : carkli({ lift: 0.45 + 0.014 * c.tk, a: 0.9, v: { cark: adim(c.p, 0.53, 0.68) }, vur: { cark: c.p > 0.68 && c.p < 0.85 ? 0.6 : 0 } })),
    ui: (c, e) => {
      if (c.p < 0.53) dip(e, 'sade', 'simplified: drum to one side, single rows of pulleys');
      if (c.p < 0.5) { e.etiket('irgatE', 'capstan', c.n('irgat'), { x: 0.8, y: 0.24, katman: 'kanit', opak: adim(c.p, 0.15, 0.25) }); baslik(e, 'yol1', 'Option 1: a capstan', 0.1); }
      else { baslik(e, 'yol2', 'Option 2: walk inside', 0.1); if (c.p > 0.7) e.etiket('carkE', 'treading drum', c.n('cark'), { x: 0.17, y: 0.28, katman: 'kanit', opak: adim(c.p, 0.7, 0.8) }); } } },
  Wheel_2: { set: 'vinc', cam: [74, 6, 21, 0.9, 3.4, -0.6], sur: -0.8, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.6 + 0.012 * c.tk, yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { kart(e, 'haterii', '<b>Tomb of the Haterii</b><small>a family of builders · via Labicana, Rome<br>early 2nd century AD · Vatican Museums</small>', 0.22, 0.2, { opak: adim(c.p, 0.2, 0.35) }); dip(e, 'degil', 'our model, not a copy of the carving', { opak: adim(c.p, 0.3, 0.4) }); } },
  Wheel_3: { set: 'vinc', cam: [64, 9, 18, 1.0, 2.9, -0.2], sur: 1.4, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.68 + 0.012 * c.tk, yuruyen: 2, yardimci: 3, vur: { cark: c.p > 0.3 ? 0.55 : 0 } }),
    ui: (c, e) => { baslik(e, 'kabartma', 'A great wheel, with people working it', 0.1); } },
  Wheel_4: { set: 'vinc', cam: [30, 6, 21, -1.3, 3.7, 0.8], sur: 0.7, kat: ['kanit', 'tahmin', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.75, kol: 5 * adim(c.p, 0.18, 0.5), solgun: c.p > 0.18 && c.p < 0.55 ? 0.6 : 0, vur: { cark: c.p > 0.62 ? 0.4 : 0, aks: c.p > 0.8 ? 1 : 0 } }),
    ui: (c, e) => { kunye(e, 'oku', 'the relief taken literally<br>J. J. Coulton', 0.1);
      kart(e, 'bes', '<b>5</b> strands of rope', 0.19, 0.25, { opak: adim(c.p, 0.4, 0.5) });
      kart(e, 'oniki', 'wheel : axle = <b>12 : 1</b><small>diameters</small>', 0.19, 0.42, { opak: adim(c.p, 0.82, 0.9) }); } },
  Wheel_5: { set: 'vinc', cam: [44, 10, 25, -0.3, 3.9, 0.4], sur: 1.6, kat: ['kurgu', 'tahmin'],
    s: (c) => carkli({ a: 0.9, lift: 0.75 + 0.01 * c.tk }),
    ui: (c, e) => { baslik(e, 'plan', 'A carving isn’t a blueprint', 0.1);
      kart(e, 'bir1', 'frame<small>Vitruvius, written description</small>', 0.18, 0.34, { opak: adim(c.p, 0.55, 0.65) });
      kart(e, 'bir2', 'proportions<small>one reading of the relief</small>', 0.18, 0.54, { tur: 'tahmin', opak: adim(c.p, 0.75, 0.85) }); } },
  Wheel_6: { set: 'vinc', cam: [90, 2, 15.5, 2.3, 2.9, 1.5], kat: ['kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.8 + 0.2 * adim(c.p, 0.08, 0.92) }),
    ui: (c, e) => { const k = adim(c.p, 0.08, 0.92); baslik(e, 'on2', 'Walk 12 m, wind 1 m', 0.1);
      olcek(e, 'olcW', [['you walk', `${sayi(12 * k, 1)} m`, k], ['rope wound on the axle', `${sayi(k, 2)} m`, k / 12, 'tas']], { y: 0.46, alt: 'ideal geometry · shown faster than walking pace' }); } },
  Wheel_7: { set: 'vinc', cam: [38, 6, 17, -1.6, 3.6, 1.4], sur: 1, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 1.0 + 0.2 * adim(c.p, 0.25, 0.92), kol: 5 }),
    ui: (c, e) => { const k = adim(c.p, 0.25, 0.92); baslik(e, 'beste', 'Shared by 5 stretches', 0.1);
      olcek(e, 'olcB', [['rope taken in', `${sayi(k, 2)} m`, k], ['stone rises', `${sayi(0.2 * k, 2)} m`, 0.2 * k, 'tas']], { y: 0.46, alt: 'ideal geometry' }); } },
  Wheel_8: { set: 'vinc', cam: [58, 8, 20, -0.9, 3.4, 0.4], sur: -1, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 1.2 }),
    ui: (c, e) => { e.yazi('carpim', '12 × 5', { x: 0.2, y: 0.24, sinif: 'buyuk', opak: adim(c.p, 0.05, 0.15) }); e.yazi('esit', '= 60', { x: 0.2, y: 0.43, sinif: 'buyuk', opak: adim(c.p, 0.7, 0.8) });
      kart(e, 'altmis', 'force at the rim<br>multiplied <b>60 ×</b><small>ideal: no friction</small>', 0.2, 0.65, { opak: adim(c.p, 0.75, 0.85) }); } },
  Wheel_9: { set: 'vinc', cam: [90, 2, 11, 2.3, 2.1, 0.2], kat: ['kurgu', 'cizim'],
    s: () => ({ ...carkli({ a: 0.9141, lift: 1.2, aci: Math.PI / 6 }), aciGoster: 1 }),
    ui: (c, e) => { baslik(e, 'biri', 'One walker', 0.1); kunye(e, 'ornekB', 'our example', 0.19);
      e.etiket('kg', '70 kg', c.n('yuruyen'), { x: 0.16, y: 0.4, katman: 'cizim', opak: adim(c.p, 0.25, 0.35) });
      e.etiket('derece', '30° from the bottom', c.n('aciYay'), { x: 0.84, y: 0.42, katman: 'cizim', opak: adim(c.p, 0.55, 0.65) }); } },
  Wheel_10: { set: 'vinc', cam: [66, 6, 18, -0.6, 3.0, 0.4], sur: -0.8, kat: ['kurgu', 'cizim'],
    s: () => carkli({ a: 0.9141, lift: 1.2, aci: Math.PI / 6 }),
    ui: (c, e) => { baslik(e, 'denge', 'Body weight alone', 0.1);
      olcek(e, 'olcD', [['walker', '70 kg', 0.033], ['stone held', `≈ ${sayi(2.1 * adim(c.p, 0.4, 0.75), 1)} t`, adim(c.p, 0.4, 0.75), 'tas']], { y: 0.44, alt: 'on paper: no friction' }); } },
  Wheel_11: { set: 'vinc', cam: [54, 10, 23, -1.6, 3.7, 0.4], sur: 1.2, kat: ['tahmin', 'kurgu'],
    s: (c) => carkli({ a: 0.9141, lift: 1.2 + 0.01 * c.tk, yuruyen: 2 }),
    ui: (c, e) => { kunye(e, 'yedi', 'Coulton’s arithmetic', 0.09);
      const ikon = Array.from({ length: 7 }, (_, i) => `<svg viewBox="0 0 20 44" style="position:static;width:2.6vh;height:5.7vh;display:inline-block;margin-right:.7vh;opacity:${adim(c.p, 0.04 + i * 0.025, 0.08 + i * 0.025).toFixed(2)}"><circle cx="10" cy="7" r="6" fill="#ffb55c"/><path d="M3 16h14l-2 15h-2l1 13h-3l-1-11-1 11H6l1-13H5z" fill="#ffb55c"/></svg>`).join('');
      kart(e, 'ikonlar', `${ikon}<small>7 men · 50 kg of force each, at the rim</small>`, 0.22, 0.25, { tur: 'tahmin' });
      kart(e, 'carp7', '7 × 50 × 12 × 5<br>= <b>21 t</b><small>theoretical maximum</small>', 0.22, 0.52, { tur: 'tahmin', opak: adim(c.p, 0.72, 0.82) }); dip(e, 'iki2', 'our model shows 2 walkers'); } },
  Wheel_12: { set: 'vinc', cam: [36, 11, 25, -0.6, 3.9, 0.4], sur: 1.4, kat: ['tahmin', 'kurgu'],
    s: (c) => carkli({ a: 0.9141, lift: 1.25 + 0.012 * c.tk, yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { kart(e, 'surt', 'friction: <b>much less</b> than 21 t', 0.22, 0.2, { tur: 'tahmin', opak: adim(c.p, 0.02, 0.12) });
      kart(e, 'otuz', '<b>20–30 t</b><small>Coulton’s estimate with 6 pulleys,<br>a larger wheel and more men</small>', 0.22, 0.42, { tur: 'tahmin', opak: adim(c.p, 0.6, 0.7) });
      dip(e, 'modelN', 'our model keeps 5 pulleys'); } },

  // ================= 8. taşı tutmak
  Grip_0: { set: 'sikisma', cam: [10, 12, 8, -0.1, 0.8, 0], sur: 1.8, kat: ['cizim'],
    s: (c) => ({ in: adim(c.p, 0.25, 0.8) }),
    ui: (c, e) => { baslik(e, 'tut', 'How do you let go?', 0.1);
      e.etiket('sikis', 'rope trapped', c.n('sikisan'), { x: 0.3, y: 0.78, katman: 'cizim', opak: adim(c.p, 0.8, 0.88) }); } },
  Grip_1: { set: 'vinc', cam: [24, 14, 6.6, -0.2, 1.75, 2.5], sur: 1.6, kat: ['kanit', 'kurgu'], kes: true,
    s: (c) => carkli({ a: 1, lift: 0.55 * adim(c.p, 0.82, 1), yuruyen: 2, v: { masa: adim(c.p, 0.1, 0.6), gergi: 0 }, vur: { masa: c.p > 0.15 ? 0.7 : 0 } }),
    ui: (c, e) => { kunye(e, 'v102m', 'Vitruvius 10.2', 0.09); baslik(e, 'masaB', 'Iron tongs', 0.17);
      e.etiket('delikE', 'points sit in bored holes', c.n('masaDelikV'), { x: 0.78, y: 0.34, katman: 'kanit', opak: adim(c.p, 0.65, 0.75) }); } },
  Grip_2: { set: 'delik', cam: [0, 6, 4.4, 0, 0.92, 0], sur: 1.4, kat: ['kanit', 'cizim'],
    s: (c) => ({ kip: 'lewis', sok: adim(c.p, 0.15, 0.9) }),
    ui: (c, e) => { baslik(e, 'lewisB', 'The lewis', 0.1);
      e.etiket('genis', 'hole wider at the bottom', c.n('lewisDelik'), { x: 0.82, y: 0.6, katman: 'kanit', opak: adim(c.p, 0.6, 0.7) });
      dip(e, 'lewisN', 'schematic cut-away · a three-piece type'); } },
  Grip_3: { set: 'delik', cam: [-12, 16, 4.8, 0, 0.8, 0], sur: 1.8, kat: ['kanit', 'cizim'],
    s: (c) => ({ kip: 'lewis', sok: 1 - adim(c.p, 0.1, 0.55) }),
    ui: (c, e) => { baslik(e, 'kalanB', 'The hole stays behind', 0.1, { opak: adim(c.p, 0.4, 0.5) }); } },

  // ================= 9. zirve
  Run_0: { set: 'vinc', cam: [34, 11, 26, 0.2, 3.9, 0.4], sur: 2.2, kat: ['kurgu'],
    s: (c) => carkli({ a: 1, lift: 0, yuruyen: 0, solgun: c.p < 0.92 ? 0.55 : 0, kol: c.p > 0.36 && c.p < 0.56 ? 5 : 0,
      vur: { kereste: c.p > 0.1 && c.p < 0.23 ? 1 : 0, ip: c.p >= 0.23 && c.p < 0.36 ? 1 : 0, gergi: c.p >= 0.23 && c.p < 0.36 ? 1 : 0, ustBlok: c.p >= 0.36 && c.p < 0.56 ? 1 : 0, altBlok: c.p >= 0.36 && c.p < 0.56 ? 1 : 0, cark: c.p >= 0.58 && c.p < 0.78 ? 0.7 : 0, masa: c.p >= 0.78 && c.p < 0.92 ? 1 : 0 } }),
    ui: (c, e) => { baslik(e, 'hep', 'All together', 0.1); } },
  Run_1: { set: 'vinc', cam: [52, 9, 22, -0.8, 3.1, 0.2], sur: -1.2, kat: ['kurgu'],
    s: (c) => carkli({ a: 1, lift: 0, yuruyen: c.p > 0.62 ? 2 : 0, yardimci: 2, vur: { tas: c.p < 0.55 ? 0.5 : 0 } }),
    ui: (c, e) => { e.etiket('mkup', '1 m³ marble ≈ 2.75 t', c.n('tas'), { x: 0.19, y: 0.32, katman: 'kurgu', opak: adim(c.p, 0.15, 0.25) });
      e.etiket('ikiY', '2 walkers', c.n('yuruyen'), { x: 0.8, y: 0.2, katman: 'kurgu', opak: adim(c.p, 0.68, 0.78) }); } },
  Run_2: { set: 'vinc', cam: (c) => [56 - 22 * c.q, 8 + 3 * c.q, 23, -1.5, 3.2, 0.2], kat: ['kurgu'],
    s: (c) => carkli({ a: 1, lift: adim(c.q, 0.04, 0.96), yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { const k = adim(c.q, 0.04, 0.96);
      olcek(e, 'olcR', [['walked inside the wheel', `${sayi(60 * k)} m`, k], ['stone raised', `${sayi(k, 2)} m`, k / 60, 'tas']], { y: 0.32, alt: 'ideal geometry · fast-forward · bars on one scale' }); } },
  Run_3: { set: 'vinc', cam: [34, 11, 23, -1.5, 3.2, 0.2], sur: 1, kat: ['kurgu'],
    s: (c) => carkli({ a: 1, lift: 1 + 0.012 * c.tk, yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { olcek(e, 'olcF', [['stone in the air', '2,750 kg', 1, 'tas'], ['force needed at the rim', '≈ 46 kg', 1 / 60 * adim(c.p, 0.25, 0.45)]], { y: 0.34, alt: 'kg of force · two walkers share it · no friction', opak: adim(c.p, 0.05, 0.18) }); } },
  Run_4: { set: 'vinc', cam: [20, 9, 24, 0.3, 3.9, 0.4], sur: 2.4, kat: ['kurgu'],
    s: (c) => carkli({ a: 1, lift: 1.1 + 0.012 * c.tk, yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { e.yazi('ana', 'Less force,<br>paid for with more distance.', { x: 0.045, y: 0.16, hiza: 'sol', sinif: 'orta', opak: adim(c.p, 0.15, 0.35) }); } },

  // ================= 10. sınır: Trajan Sütunu
  Limit_0: { set: 'sutun', cam: [30, 7, 88, -9, 18.5, 0], sur: 1.2, kat: ['kanit', 'cizim'],
    s: () => ({}),
    ui: (c, e) => { baslik(e, 'trajan', 'Trajan’s Column', 0.12, { opak: adim(c.p, 0.4, 0.5) }); kunye(e, 'adanis', 'Rome · dedicated AD 113', 0.21, { opak: adim(c.p, 0.75, 0.85) });
      dip(e, 'cizimS', 'our simplified drawing · carving and statue left out'); } },
  Limit_1: { set: 'sutun', cam: [22, 6, 80, 0, 21, 0], sur: 1.4, kat: ['kanit', 'cizim'],
    s: (c) => ({ vurB: c.p > 0.5 ? 1 : 0 }),
    ui: (c, e) => { e.etiket('tam', 'drums ≈ 29–33 t each', c.n('tambur'), { x: 0.76, y: 0.55, katman: 'kanit', opak: adim(c.p, 0.12, 0.22) });
      e.etiket('basl', 'capital block ≈ 53–56 t', c.n('baslik'), { x: 0.76, y: 0.15, katman: 'kanit', sicak: true, opak: adim(c.p, 0.55, 0.65) }); } },
  Limit_2: { set: 'sutun', cam: [4, 4, 88, 0, 18.5, 0], sur: 1.2, kat: ['kanit', 'cizim'],
    s: (c) => ({ vurB: 1, olcu: adim(c.p, 0.25, 0.6) }),
    ui: (c, e) => { e.etiket('yuk34', '≈ 34 m', c.n('olcuOrta'), { x: 0.24, y: 0.4, katman: 'kanit', sicak: true, opak: adim(c.p, 0.55, 0.65) }); } },
  Limit_3: { set: 'sutun', cam: [-12, 5, 84, -7, 19, 0], sur: 1, kat: ['kanit', 'tahmin', 'cizim'],
    s: () => ({ vurB: 1 }),
    ui: (c, e) => { olcek(e, 'olcT', [['one wheel crane (Coulton)', '20–30 t', 0.5 * adim(c.p, 0.4, 0.6)], ['the capital block', '53–56 t', adim(c.p, 0.05, 0.25) * 0.93, 'tas']], { y: 0.36, alt: 'estimates · two cranes together could lift more' }); } },
  Limit_4: { set: 'sutun', cam: [34, 12, 108, -4, 19, 0], sur: 1.5, kat: ['kanit', 'tahmin', 'cizim'],
    s: (c) => ({ kafesOpak: adim(c.p, 0.3, 0.55) }),
    ui: (c, e) => { kart(e, 'lanc', '<b>Lynne Lancaster, 1999</b><small>a hypothetical lifting device, based partly on<br>what timbers, ropes and capstans could bear</small>', 0.2, 0.2, { tur: 'tahmin', opak: adim(c.p, 0.1, 0.25) });
      dip(e, 'kafesN', 'dashed shape: our sketch of the idea, not her design', { opak: adim(c.p, 0.4, 0.5) }); } },
  Limit_5: { set: 'sutun', cam: [52, 10, 100, -3, 19, 0], sur: 1.5, kat: ['kanit', 'tahmin', 'cizim'],
    s: () => ({ kafesOpak: 1, vurB: 1 }),
    ui: (c, e) => { baslik(e, 'nasil', 'Exactly how?<br>Still unproven.', 0.2, { opak: adim(c.p, 0.3, 0.45) });
      dip(e, 'kafesN', 'dashed shape: our sketch of the idea, not her design'); } },

  // ================= 11. bildiklerimiz
  Known_0: { set: 'vinc', kat: ['kanit', 'kurgu'],
    cam: (c) => { const k = adim(c.p, 0.62, 0.74) * (1 - adim(c.p, 0.84, 0.92)), a = [40, 10, 25, -1.2, 3.9, 0.4], b = [58, 15, 27, -0.4, 2.8, -2.0]; return a.map((x, i) => x + (b[i] - x) * k); },
    s: (c) => {
      const vur = { kereste: c.p > 0.28 && c.p < 0.45 ? 1 : 0, ustBlok: c.p >= 0.45 && c.p < 0.58 ? 1 : 0, altBlok: c.p >= 0.45 && c.p < 0.58 ? 1 : 0, kollar: c.p >= 0.58 && c.p < 0.71 ? 1 : 0, irgat: c.p >= 0.71 && c.p < 0.85 ? 0.8 : 0, cark: c.p >= 0.85 ? 0.7 : 0 };
      if (c.p < 0.71) return cikrikli({ lift: 0.6 + 0.012 * c.tk, cikrik: 4, vur });
      if (c.p < 0.85) return { kip: 'tambur', n: 5, a: 1, lift: 0.6 + 0.008 * c.tk, irgatKisi: 4, vur };
      return carkli({ a: 1, lift: 0.6 + 0.012 * c.tk, yuruyen: 2, vur });
    },
    ui: (c, e) => { kunye(e, 'bil', 'written down: Vitruvius', 0.09);
      [['frames', 0.28], ['pulleys', 0.45], ['windlasses', 0.58], ['capstans', 0.71], ['treading drums', 0.85]].forEach(([t, p], i) => kart(e, 'b' + i, t, 0.14, 0.22 + i * 0.12, { opak: adim(c.p, p, p + 0.07) })); if (c.p >= 0.71 && c.p < 0.85) dip(e, 'sade', 'simplified: drum to one side, single rows of pulleys'); } },
  Known_1: { set: 'vinc', cam: [66, 7, 17, 1.2, 2.8, -0.2], sur: 1.4, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.75 + 0.012 * c.tk, yuruyen: 2, yardimci: 2, vur: { cark: 0.7 * adim(c.p, 0.3, 0.5) } }),
    ui: (c, e) => { kart(e, 'rel', 'a relief<small>Tomb of the Haterii: a great wheel on a crane</small>', 0.22, 0.2); dip(e, 'degil', 'our model, not a copy of the carving'); } },
  Known_2: { set: 'delik', cam: [10, 16, 8, -0.6, 0.9, 0], sur: 1.4, kat: ['kanit', 'cizim'],
    s: () => ({ kip: 'iki', ac: 1, sok: 0, aski: 0 }),
    ui: (c, e) => { e.etiket('delikK', 'iron gripped here', c.n('masaDelik'), { x: 0.2, y: 0.72, katman: 'kanit', opak: adim(c.p, 0.2, 0.35) });
      e.etiket('delikL', 'and here', c.n('lewisDelik'), { x: 0.78, y: 0.22, katman: 'kanit', opak: adim(c.p, 0.5, 0.65) }); dip(e, 'sema3', 'our drawing · right block cut open'); } },
  Known_3: { set: 'vinc', cam: [26, 11, 25, -1.2, 3.9, 0.4], sur: 1.8, kat: ['kurgu', 'tahmin'],
    s: (c) => carkli({ a: 1, lift: 0.75 + 0.012 * c.tk, yuruyen: 2, yardimci: 2 }),
    ui: (c, e) => { kunye(e, 'tahB', 'reconstruction or estimate', 0.09);
      [['sizes in our model', 0.08], ['how many people', 0.35], ['real lifting power', 0.52]].forEach(([t, p], i) => kart(e, 't' + i, t, 0.18, 0.24 + i * 0.13, { tur: 'tahmin', opak: adim(c.p, p, p + 0.08) })); } },
  Known_4: { set: 'vinc', cam: [70, 6, 15, -0.2, 2.6, 1.4], sur: -1, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.9 + 0.012 * c.tk, yuruyen: 2 }),
    ui: (c, e) => { baslik(e, 'kim', 'Who worked it?', 0.1);
      kart(e, 'vat', '“…a sort of crane which is powered<br>by a large wheel worked by <b>slaves</b>”<small>Vatican Museums, on the Haterii relief</small>', 0.27, 0.34, { opak: adim(c.p, 0.45, 0.58) }); } },
  Known_5: { set: 'vinc', cam: [70, 6, 15, -0.2, 2.6, 1.4], sur: -1, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 0.96 + 0.012 * c.tk, yuruyen: 2 }),
    ui: (c, e) => { baslik(e, 'kim', 'Who worked it?', 0.1);
      kart(e, 'vat', '“…a sort of crane which is powered<br>by a large wheel worked by <b>slaves</b>”<small>Vatican Museums, on the Haterii relief</small>', 0.27, 0.34);
      kart(e, 'tekil', '“several of its workers wear the <b>pileus</b>”<br>a freed slave’s cap<br>“may have been freed by will”<small>J. Trimble 2018, p. 338, quoted in Different Visions</small>', 0.28, 0.6, { opak: adim(c.p, 0.3, 0.42) });
      dip(e, 'baslik2', 'our model · the carved caps are not drawn', { opak: adim(c.p, 0.4, 0.5) }); } },
  Known_6: { set: 'vinc', cam: [52, 10, 24, -1.2, 3.8, 0.4], sur: 1.6, kat: ['kanit', 'kurgu'],
    s: (c) => carkli({ a: 0.9, lift: 1.02 + 0.012 * c.tk, yuruyen: 2 }),
    ui: (c, e) => { kart(e, 'tek', 'one carving ≠ every crane', 0.19, 0.3, { opak: adim(c.p, 0.1, 0.25) }); } },

  // ================= 12. kapanış
  Close_0: { set: 'vinc', cam: [52, 9, 19, -0.5, 3.1, 0.2], sur: -1, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.5 + 0.014 * c.tk }),
    ui: (c, e) => { baslik(e, 'senin', 'Your guess?', 0.12); secenek(e, c.p > 0.3 ? 'C' : null);
      kart(e, 'cevap', '≈ <b>60 m</b> walked<br>= <b>1 m</b> lifted<small>this crane · ideal geometry</small>', 0.82, 0.26, { opak: adim(c.p, 0.55, 0.68) }); } },
  Close_1: { set: 'vinc', cam: [70, 5, 12, 1.9, 2.3, -0.3], sur: -1.8, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.6 + 0.016 * c.tk }),
    ui: (c, e) => { e.yazi('sabir', 'Patience,<br>turned into height.', { x: 0.045, y: 0.16, hiza: 'sol', sinif: 'orta', opak: adim(c.p, 0.3, 0.55) }); } },
  Close_2: { set: 'vinc', cam: [44, 10, 23, 0.6, 3.6, 0.4], sur: 1.6, kat: ['kurgu'],
    s: (c) => carkli({ a: 0.8, lift: 0.7 + 0.014 * c.tk, yardimci: 1 }),
    ui: (c, e) => { baslik(e, 'hangi', 'Which job would you take?', 0.1);
      kart(e, 's1', 'walk <b>inside the wheel</b>', 0.82, 0.34, { opak: adim(c.p, 0.15, 0.28) });
      kart(e, 's2', 'help <b>guide the stone</b>', 0.18, 0.34, { opak: adim(c.p, 0.58, 0.7) }); } },
  Close_3: { set: 'satranc', cam: [22, 20, 6.6, 0, 0.95, 0], sur: -2.4, kat: ['cizim'],
    s: () => ({}),
    ui: (c, e) => { kunye(e, 'sonraki', 'next video', 0.09); baslik(e, 'satrancB', 'The chess machine<br>that fooled Europe', 0.2); dip(e, 'temsil', 'our drawing'); } },
};

// ================= kapak adayları (?kapak=1..3): tek odak, en çok 3 kelime, sağ alt köşe boş
const kapakYazi = (e, html, y = 0.44) => e.yazi('kapakYazi', html, { x: 0.04, y, hiza: 'sol', sinif: 'kapakyazi' });
export const KAPAK = {
  1: { set: 'vinc', cam: [44, 7, 21, -2.4, 3.9, 0.4], s: () => carkli({ a: 1, lift: 1.5, yuruyen: 2, yardimci: 2 }), kat: [], ui: (c, e) => kapakYazi(e, 'NO<br><b>ENGINE</b>') },
  2: { set: 'vinc', cam: [74, 4, 12.5, 1.9, 2.8, 2.0], s: () => carkli({ a: 0.8, lift: 1.1 }), kat: [], ui: (c, e) => kapakYazi(e, 'WALK<br>TO <b>LIFT</b>', 0.42) },
  3: { set: 'vinc', cam: [40, -1, 16, -2.4, 3.7, 1.6], s: () => carkli({ a: 1, lift: 2.4, yuruyen: 2, yardimci: 2, v: { gergi: 0 } }), kat: [], ui: (c, e) => kapakYazi(e, 'TONS<br>BY <b>FOOT</b>') },
};
