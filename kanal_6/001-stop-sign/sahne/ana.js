// Zaman çizelgesi -> sahne: her cümle bir "plan" (shot). Geçişler, olay zamanları ve yerleşim denetimi.
import { G, ALT_SINIR, yukle, zemin, gren, kisit, cik, gir, geri, yumusak, adimla, yaz, kart, yirtikYol, golgeli } from './motor.js';
import { PLAN1 } from './planlar1.js';
import { PLAN2 } from './planlar2.js';
import { PLAN3 } from './planlar3.js';
import { KAPAKLAR } from './kapak.js';

const q = new URLSearchParams(location.search);
const denetim = q.has('denetim'), boz = q.has('boz');
await yukle(q.get('stil') || 'a');
const zaman = await (await fetch('zaman.json')).json();
const plan = await (await fetch('plan.json')).json();
const S = { ...PLAN1, ...PLAN2, ...PLAN3 };
const C = zaman.cumleler;
const eksik = C.filter((c) => !S[c.id]).map((c) => c.id);
if (eksik.length) console.error('YERLESIM plani olmayan cumle: ' + eksik.join(', '));

const kesme = C.map((c, i) => (i ? c.bas - Math.min(0.28, (c.bas - C[i - 1].son) / 2) : 0));
const bitis = C.map((_, i) => (i + 1 < C.length ? kesme[i + 1] : zaman.sure));

/** Sözcüğün yaklaşık söylenme anı (cümle başından sn): harf konumu oranı. Final sesle de aynı kural. */
function sozBul(metin, d) {
  return (sozcuk, kacinci = 0) => {
    let i = -1;
    for (let n = 0; n <= kacinci; n++) { i = metin.toLowerCase().indexOf(sozcuk.toLowerCase(), i + 1); if (i < 0) throw new Error(`sozcuk yok: "${sozcuk}" / ${metin}`); }
    return (i / metin.length) * d * 0.96;
  };
}
const sabit = C.map((c, i) => {
  const d = c.son - c.bas, soz = sozBul(c.metin, d), p = S[c.id];
  const o = p ? p.olay({ d, soz, ara: c.ara }) : [0];
  // kesmede boş ekran kalmasın: sahnenin ilk öğesi geçişle birlikte gelmeye başlar
  if (i && o[0] < 0.6) o[0] = Math.min(o[0], kesme[i] - c.bas - 0.1);
  return { d, soz, o };
});

function baglam(i, t) {
  const c = C[i], { d, soz, o } = sabit[i], u = t - c.bas, s = adimla(t) - c.bas;
  const x = (bas, sure) => kisit((s - bas) / sure);
  return {
    t, u, s, d, o, soz, ara: c.ara, bas: kesme[i] - c.bas, son: bitis[i] - c.bas,
    /** i. olaydan beri ilerleme (12 kare/sn adımlı) */
    p: (n, sure = 0.4, egri = cik) => { const v = x(o[n], sure); return v <= 0 ? 0 : egri(v); },
    /** i. olayda yaylanarak belirme (ölçek için) */
    pat: (n, sure = 0.4) => { const v = x(o[n], sure); return v <= 0 ? 0 : geri(v); },
    q: (an, sure = 0.4, egri = cik) => { const v = x(an, sure); return v <= 0 ? 0 : egri(v); },
    var: (n) => s >= o[n] - 1e-6,
    /** kamera için yumuşak ilerleme (adımsız) */
    yum: (a, b) => yumusak(kisit((u - a) / (b - a))),
    kamera: (z, fx, fy) => { const g = G.g; g.translate(960, 540); g.scale(z, z); g.translate(-fx, -fy); },
  };
}

function bul(t) { let i = 0; while (i + 1 < C.length && t >= kesme[i + 1]) i++; return i; }

function perdeCiz(x) {           // sahne arası yırtık kâğıt perde
  const g = G.g;
  g.save(); g.translate(x + 1080, 540);
  const p = yirtikYol(2160, 1240, 41, 26, 60);
  golgeli(() => { g.fillStyle = G.T.serit; g.fill(p); }, 1.4);
  g.restore();
}

window.seek = (t) => {
  const g = G.g;
  g.setTransform(G.olcek, 0, 0, G.olcek, 0, 0);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  G.kayit = []; G.oynak = 0;
  const i = bul(t), c = C[i], p = S[c.id], k = baglam(i, t);
  const giris = t - kesme[i], cikis = bitis[i] - t;
  const tip = p?.gecis || 'kay', sonraki = i + 1 < C.length ? (S[C[i + 1].id]?.gecis || 'kay') : null;
  zemin();
  g.save();
  if (tip === 'kay' && i && giris < 0.42) g.translate(300 * (1 - cik(giris / 0.42)), 0);
  if (sonraki === 'kay' && cikis < 0.22) g.translate(-300 * gir(1 - cikis / 0.22), 0);
  if (tip === 'ileri' && giris < 0.45) { const s = 0.88 + 0.12 * cik(giris / 0.45); g.translate(960, 500); g.scale(s, s); g.translate(-960, -500); }
  if (sonraki === 'ileri' && cikis < 0.2) { const s = 1 + 0.14 * gir(1 - cikis / 0.2); g.translate(960, 500); g.scale(s, s); g.translate(-960, -500); }
  if (p) p.ciz(k);
  g.restore();
  if (sonraki === 'perde' && cikis < 0.3) perdeCiz(1960 - 2020 * gir(1 - cikis / 0.3) - 20 * (1 - cikis / 0.3));
  if (tip === 'perde' && giris < 0.34) perdeCiz(-60 - 2200 * cik(giris / 0.34));
  gren(t);
  if (boz) {      // denetimi sınamak için bilerek bozulmuş kare
    yaz('THIS LINE SITS IN THE CAPTION ZONE', 960, 1000, { boy: 54, grup: 'boz1' });
    yaz('OVERLAPPING WORDS', 600, 300, { boy: 80, grup: 'boz2' });
    yaz('OVERLAPPING WORDS', 640, 318, { boy: 80, grup: 'boz3' });
    yaz('OFF THE EDGE', 1880, 200, { boy: 60, grup: 'boz4' });
    yaz('HIDDEN UNDER PAPER', 1400, 640, { boy: 54, grup: 'boz5' });
    kart(1400, 640, 700, 150);
  }
  if (denetim) denetle(t, c.id, giris > 0.5 && cikis > 0.32);
};

const bildirilen = new Set();
function bildir(t, id, mesaj) { const a = id + mesaj; if (bildirilen.has(a)) return; bildirilen.add(a); console.error(`YERLESIM t=${t.toFixed(2)} ${id} ${mesaj}`); }
function denetle(t, id, oturmus) {
  const K = G.kayit.filter((k) => k.alfa > 0.25 && !k.oynak && k.tur !== 'tam');
  const yazilar = K.filter((k) => k.tur === 'yazi');
  for (const k of K) {
    const [x0, y0, x1, y1] = k.kutu, ad = k.ad.slice(0, 40);
    if (!oturmus) continue;
    if (y1 > ALT_SINIR && y0 < 1080) bildir(t, id, `alt bolge (${k.tur}) "${ad}" y=${Math.round(y1)}`);
    if (k.tur === 'yazi') {
      if (x0 < 18 || x1 > 1902 || y0 < 10) bildir(t, id, `kenar "${ad}" [${Math.round(x0)},${Math.round(y0)},${Math.round(x1)}]`);
      if (y1 - y0 < 15) bildir(t, id, `kucuk yazi "${ad}" yukseklik=${Math.round(y1 - y0)}`);
    }
  }
  for (let a = 0; a < yazilar.length; a++) for (let b = a + 1; b < yazilar.length; b++) {
    const A = yazilar[a], B = yazilar[b];
    if (A.grup === B.grup) continue;
    const w = Math.min(A.kutu[2], B.kutu[2]) - Math.max(A.kutu[0], B.kutu[0]), h = Math.min(A.kutu[3], B.kutu[3]) - Math.max(A.kutu[1], B.kutu[1]);
    if (w <= 0 || h <= 0) continue;
    const alan = (k) => (k.kutu[2] - k.kutu[0]) * (k.kutu[3] - k.kutu[1]);
    if (w * h > 0.04 * Math.min(alan(A), alan(B))) bildir(t, id, `binisme "${A.ad.slice(0, 30)}" ~ "${B.ad.slice(0, 30)}"`);
  }
  if (!oturmus) return;
  // sonradan çizilen kâğıt veya görsel, başka gruptaki bir yazıyı örtüyor mu?
  for (let a = 0; a < K.length; a++) {
    const A = K[a]; if (A.tur !== 'yazi') continue;
    for (let b = a + 1; b < K.length; b++) {
      const B = K[b]; if (B.tur === 'yazi' || B.grup === A.grup) continue;
      const w = Math.min(A.kutu[2], B.kutu[2]) - Math.max(A.kutu[0], B.kutu[0]), h = Math.min(A.kutu[3], B.kutu[3]) - Math.max(A.kutu[1], B.kutu[1]);
      if (w > 0 && h > 0 && w * h > 0.1 * (A.kutu[2] - A.kutu[0]) * (A.kutu[3] - A.kutu[1])) bildir(t, id, `ortulu yazi "${A.ad.slice(0, 30)}" <- ${B.ad.slice(0, 30)}`);
    }
  }
}
if (denetim) {        // olaysız an ve düzen tekrarı denetimi
  const olaylar = [];
  C.forEach((c, i) => {
    olaylar.push({ t: kesme[i], id: c.id });
    for (const o of sabit[i].o) { const a = c.bas + o; if (a >= kesme[i] && a < bitis[i]) olaylar.push({ t: a, id: c.id }); }
  });
  olaylar.push({ t: zaman.sure, id: 'son' });
  olaylar.sort((a, b) => a.t - b.t);
  let enUzun = 0;
  for (let i = 1; i < olaylar.length; i++) {
    const g = olaylar[i].t - olaylar[i - 1].t;
    enUzun = Math.max(enUzun, g);
    if (g > 4) console.error(`YERLESIM t=${olaylar[i - 1].t.toFixed(2)} ${olaylar[i - 1].id} olaysiz aralik ${g.toFixed(1)} sn`);
  }
  console.log(`olay sayisi ${olaylar.length}, en uzun olaysiz aralik ${enUzun.toFixed(2)} sn`);
  window.__enUzun = enUzun;
  // geçiş anında boş ekran: damga dışında görünen hiçbir öğe yok mu? (perde geçişinde perde açıldıktan sonra bakılır)
  C.forEach((c, i) => {
    if (!i) return;
    for (const dt of S[c.id]?.gecis === 'perde' ? [0.36, 0.5] : [0.02, 0.18, 0.35]) {
      window.seek(kesme[i] + dt);
      const gorunen = G.kayit.filter((k) => k.alfa > 0.25 && !String(k.grup).startsWith('damga') && k.kutu[2] > 60 && k.kutu[0] < 1860 && k.kutu[3] > 60 && k.kutu[1] < 1020);
      if (!gorunen.length) { console.error(`YERLESIM t=${(kesme[i] + dt).toFixed(2)} ${c.id} bos gecis karesi (+${dt} sn)`); break; }
    }
  });
  C.forEach((c, i) => {
    if (!i) return;
    const a = plan[C[i - 1].id], b = plan[c.id];
    if (a && b && a.duzen === b.duzen && a.hareket === b.hareket) console.error(`YERLESIM t=${c.bas.toFixed(2)} ${c.id} onceki cumleyle ayni duzen ve hareket (${a.duzen} / ${a.hareket})`);
  });
}

window.__duration = zaman.sure;
const kapak = q.get('kapak');
if (kapak) {                      // kapak adayı: zaman çizelgesi yok, tek kare
  window.seek = () => { const g = G.g; g.setTransform(G.olcek, 0, 0, G.olcek, 0, 0); G.kayit = []; KAPAKLAR[kapak](); gren(0); };
}
window.seek(0);
window.__ready = true;
if (q.has('canli')) { const t0 = performance.now(), b = Number(q.get('t') || 0); (function don() { window.seek((b + (performance.now() - t0) / 1000) % zaman.sure); requestAnimationFrame(don); })(); }
