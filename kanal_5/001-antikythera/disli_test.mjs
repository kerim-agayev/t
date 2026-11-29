// node disli_test.mjs : ekrandaki dönüşü üreten koddan (lib/duzenek.js + lib/kinematik.js) oranları ölçer ve
// yayımlanmış döngülerle karşılaştırır; diş geçişmesini ve katman çakışmasını denetler. Hata varsa çıkış kodu 1.
import { coz, disliler, miller, KATMAN, tanim, PIM, GEZEGEN, gezegenTuru } from './lib/duzenek.js';
import { disProfili, TAU } from './lib/kinematik.js';

let hata = 0;
const bak = (ad, olculen, beklenen, tol = 1e-9) => {
  const iyi = Math.abs(olculen - beklenen) <= tol;
  if (!iyi) hata++;
  console.log(`${iyi ? 'ok  ' : 'HATA'} ${ad.padEnd(62)} ölçülen ${olculen.toFixed(6).padStart(12)}  beklenen ${beklenen.toFixed(6)}`);
};

// ---- 1. dönüş oranları (b1 bir tur = bir yıl). Ön yüzde saat yönü = model açısında eksi.
const s0 = coz(0);
const tur = (mil, yil) => (coz(yil).mil[mil] - s0.mil[mil]) / TAU;
const ONDE = (mil, yil) => -tur(mil, yil);            // önden bakınca saat yönü pozitif
const ARKADA = (mil, yil) => tur(mil, yil);           // arkadan bakınca saat yönü pozitif
bak('b1 (ana çark): 1 yılda 1 tur', ONDE('b', 1), 1);
bak('Ay ortalama zinciri e25: 19 yılda 254 tur, ana çarka ters (2006)', ONDE('e25', 19), -254, 1e-7);
bak('127 dişli: d2/e2 oranı', 127 / 32, disliler.d2.z / disliler.e2.z);
bak('e3: 19 yılda 477/223 tur = (9x53)/(19x223) yıllık (2006)', Math.abs(tur('e34', 19)), 477 / 223, 1e-7);
bak('e3 bir turu (yıl), yaklaşık 9', 1 / Math.abs(tur('e34', 1)), 19 * 223 / 477, 1e-9);
bak('Ay ibresi (b3) uzun dönem ortalaması: yılda 254/19', ONDE('b3', 19 * 223) / (19 * 223), 254 / 19, 1e-4);
bak('Metonik ibre n: 19 yılda 5 tur, arkada saat yönü (2008)', ARKADA('n', 19), 5, 1e-7);
bak('Oyun kadranı o: 4 yılda 1 tur, arkada saat yönünün tersi', ARKADA('o', 4), -1, 1e-7);
const SarosYil = 223 * 19 / 235;
bak('Saros ibresi g: 223 ayda 4 tur, arkada saat yönü', ARKADA('g', SarosYil), 4, 1e-7);
bak('Exeligmos ibresi i: 3 Saros\'ta 1 tur, saat yönü (Jones 2020)', ARKADA('i', 3 * SarosYil), 1, 1e-7);
bak('Exeligmos süresi (yıl) yaklaşık 54', 3 * SarosYil, 54.09, 0.01);
bak('Metonik: 235 ay / 5 tur = tur başına 47 ay', 235 / 5, 47);

// ---- 2. pim ve yuva
bak('pim ekseni kaçıklığı (mm), 2006: yaklaşık 1,1', PIM.kacik, 1.1, 0.01);
let enB = -1e9, enK = 1e9, onceki = null, hizEn = 0, hizAz = 1e9;
const ayliAy = 1 / (239 / 223 * 235 / 19);           // anomalistik ay (yıl)
for (let i = 0; i <= 4000; i++) {
  const y = i / 4000 * ayliAy * 3;
  const fark = ONDE('b3', y) + ONDE('e25', y);       // anomalinin kattığı açı (tur); e1-b3 yönü çevirir
  const d = fark * 360;
  enB = Math.max(enB, d); enK = Math.min(enK, d);
  const lam = ONDE('b3', y);
  if (onceki !== null) { const v = (lam - onceki) / (ayliAy * 3 / 4000); hizEn = Math.max(hizEn, v); hizAz = Math.min(hizAz, v); }
  onceki = lam;
}
const sifir = (enB + enK) / 2;
bak('Ay açısı salınımı yarı genliği (derece), 2006: yaklaşık 6,5', (enB - enK) / 2, Math.asin(1.1 / 9.6) * 180 / Math.PI, 0.05);
console.log(`     (salınım merkezi ${sifir.toFixed(3)}°, hız ${(hizAz).toFixed(2)} ile ${(hizEn).toFixed(2)} tur/yıl arası)`);
if (!(hizEn > hizAz * 1.15)) { hata++; console.log('HATA hız değişimi yok'); }
// salınımın dönemi: ardışık yükselen sıfır geçişleri
const gecis = [];
let on = ONDE('b3', 0) + ONDE('e25', 0) - sifir / 360;
for (let i = 1; i <= 20000; i++) {
  const y = i / 20000 * ayliAy * 12;
  const f = ONDE('b3', y) + ONDE('e25', y) - sifir / 360;
  if (on < 0 && f >= 0) gecis.push(y - (ayliAy * 12 / 20000) * f / (f - on));
  on = f;
}
bak('salınım dönemi = anomalistik ay (yıl)', (gecis.at(-1) - gecis[0]) / (gecis.length - 1), ayliAy, 2e-6);
// en hızlı noktanın gökyüzündeki yeri: Ay ile aynı yönde, e3 hızıyla ilerlemeli
function enHizli(y0) {
  let en = -1, lam = 0;
  for (let i = 0; i < 3000; i++) {
    const y = y0 + i / 3000 * ayliAy, h = 1e-6;
    const v = (ONDE('b3', y + h) - ONDE('b3', y - h)) / (2 * h);
    if (v > en) { en = v; lam = ONDE('b3', y); }
  }
  return ((lam % 1) + 1) % 1;
}
let toplam = 0, p = enHizli(0);
for (let k = 1; k <= 120; k++) { const q = enHizli(k * 0.25); let d = q - p; d -= Math.round(d); toplam += d; p = q; }
bak('en hızlı nokta Ay yönünde ilerliyor (tur/yıl) = 477/4237', toplam / 30, 477 / 4237, 3e-4);

// ---- 3. diş geçişmesi: merkez uzaklığı ve iç içe geçme
console.log('\nbağ            merkez farkı(mm)   en büyük giriş (modül oranı)');
const icinde = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [u, v] = P[j]; if ((b > y) !== (v > y) && x < (u - a) * (y - b) / (v - b) + a) c = !c; } return c; };
const kenaraUzak = (P, x, y) => { let en = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, ay] = P[j], [bx, by] = P[i]; const dx = bx - ax, dy = by - ay; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); en = Math.min(en, Math.hypot(x - ax - t * dx, y - ay - t * dy)); } return en; };
function dunyada(s, g) {
  const D = disliler[g], [cx, cy] = s.konum(D.mil), a = s.disli[g], c = Math.cos(a), n = Math.sin(a);
  return { c: [cx, cy], r: D.m * D.z / 2, P: disProfili(D.z, D.m).map(([x, y]) => [cx + x * c - y * n, cy + x * n + y * c]) };
}
for (const [tip, a, b] of tanim.baglar) {
  if (tip !== 'dis') continue;
  const A = disliler[a], B = disliler[b];
  let enGir = 0, fark = 0;
  for (let k = 0; k < 40; k++) {
    // süren dişli bir diş adımı ilerlesin
    const hiz = Math.abs(coz(1).disli[a] - s0.disli[a]) || 1;
    const y = k / 40 * (TAU / A.z) / hiz;
    const s = coz(y), GA = dunyada(s, a), GB = dunyada(s, b);
    const d = Math.hypot(GA.c[0] - GB.c[0], GA.c[1] - GB.c[1]);
    const beklenen = a === 'k2' ? null : (A.m * A.z + B.m * B.z) / 2;
    if (beklenen !== null) fark = Math.max(fark, Math.abs(d - beklenen));
    const yakin = (P, c, r) => P.filter(([x, y2]) => Math.hypot(x - c[0], y2 - c[1]) < r + 2);
    for (const [x, y2] of yakin(GA.P, GB.c, GB.r)) if (icinde(GB.P, x, y2)) enGir = Math.max(enGir, kenaraUzak(GB.P, x, y2));
    for (const [x, y2] of yakin(GB.P, GA.c, GA.r)) if (icinde(GA.P, x, y2)) enGir = Math.max(enGir, kenaraUzak(GA.P, x, y2));
  }
  const oran = enGir / Math.min(A.m, B.m);
  const sinir = a === 'k2' ? 0.30 : 0.15;
  const iyi = fark < 0.05 && oran < sinir;
  if (!iyi) hata++;
  console.log(`${iyi ? 'ok  ' : 'HATA'} ${(a + '-' + b).padEnd(10)} ${fark.toFixed(4).padStart(10)} ${oran.toFixed(3).padStart(18)}`);
}
// bağ yönü: dıştan geçişen çiftler ters döner
for (const [tip, a, b] of tanim.baglar) {
  if (tip !== 'dis' || ['e5', 'k2'].includes(a)) continue;
  const y = 1e-4, s = coz(y);
  const ra = s.disli[a] - s0.disli[a], rb = s.disli[b] - s0.disli[b];
  if (Math.abs(rb / ra + disliler[a].z / disliler[b].z) > 1e-6) { hata++; console.log('HATA oran', a, b, rb / ra); }
}

// ---- 4. aynı katmanda bağlı olmayan dişliler çakışmasın (taşınan k çarkları bir tur boyunca)
const bagli = new Set(tanim.baglar.flatMap(([, a, b]) => [`${a}|${b}`, `${b}|${a}`]));
const eksen = (g) => (disliler[g].mil.startsWith('e') ? 'e' : disliler[g].mil === 'b3' ? 'b' : disliler[g].mil);
const adlar = Object.keys(disliler);
let enAz = 1e9, enCift = '';
for (let k = 0; k < 72; k++) {
  const s = coz(k / 72 / (477 / 4237));
  for (let i = 0; i < adlar.length; i++) for (let j = i + 1; j < adlar.length; j++) {
    const a = adlar[i], b = adlar[j];
    if (KATMAN[a] !== KATMAN[b] || bagli.has(`${a}|${b}`) || eksen(a) === eksen(b)) continue;
    if (a === 'e4' || b === 'e4') { const o = a === 'e4' ? b : a; if (o === 'k1' || o === 'k2') { const [x, y] = s.konum(disliler[o].mil), [ex, ey] = s.konum('e34'); const bos = 43 - (Math.hypot(x - ex, y - ey) + disliler[o].m * (disliler[o].z / 2 + 0.75)); if (bos < enAz) { enAz = bos; enCift = `halka e4 içi / ${o}`; } continue; } }
    const p1 = s.konum(disliler[a].mil), p2 = s.konum(disliler[b].mil);
    const bos = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]) - disliler[a].m * (disliler[a].z / 2 + 0.75) - disliler[b].m * (disliler[b].z / 2 + 0.75);
    if (bos < enAz) { enAz = bos; enCift = `${a} / ${b}`; }
  }
}
bak(`aynı katmanda en küçük boşluk > 0 (${enCift})`, Math.min(enAz, 0), 0);

// ---- 5. 2021 gezegen dizileri (öneri) sinodik oranı veriyor mu
bak('Venüs 51~44+34~26~63: 289/462', (51 / 44) * (34 / 63), 289 / 462, 1e-12);
bak('Merkür 51~72+89~40~20: 1513/480', (51 / 72) * (89 / 20), 1513 / 480, 1e-12);
for (const [ad, g] of Object.entries(GEZEGEN)) {
  const t = (gezegenTuru(ad, g.yil * 4) - gezegenTuru(ad, 0)) / (g.yil * 4);
  bak(`${ad}: ortalama boylam hızı (tur/yıl)`, t, g.ic ? 1 : 1 - g.syn / g.yil, 2e-3);
}
const dsay = Object.keys(disliler).length;
console.log(`\ndişli sayısı: çizilen ${dsay} (3'ü varsayım: m3, n1, n3) + a1, q1, r1 = ${dsay - 3 + 3} korunmuş`);
console.log(hata ? `\n${hata} HATA` : '\nTÜM DENETİMLER GEÇTİ');
process.exit(hata ? 1 : 0);
