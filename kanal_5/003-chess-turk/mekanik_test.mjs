// node mekanik_test.mjs  -> geometri ve oyun mantığı denetimi (hata varsa çıkış kodu 1)
import * as M from './lib/mekanik.js';
let hata = 0;
const ok = (k, ad) => { if (!k) { hata++; if (hata < 30) console.log('HATA', ad); } };
const f = (x) => x.toFixed(2);

ok(M.CEKMECE.z1 - M.CEKMECE.z0 < 2 * M.D.z - 0.5, 'çekmece dolaptan belirgin kısa olmalı');
ok(M.CEKMECE.z0 > M.ARKA_Z, 'çekmece gizli alana girmiyor');

// pantograf: 64 kare + minder; uç küçük tahtada, çubuklar paralelkenar, dolabın içinde
const noktalar = [[M.MINDER[0], M.MINDER[2]]];
for (let i = 0; i < 64; i++) { const p = M.kare(M.UST, i % 8, i >> 3); noktalar.push([p[0], p[2]]); }
for (const [i, [x, z]] of noktalar.entries()) {
  const P = M.pantograf(x, z), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  ok(Math.abs(d(P.O, P.A) - M.PANTO.L) < 1e-3 && Math.abs(d(P.A, P.E) - M.PANTO.L) < 1e-3, `pantograf erişmiyor ${i}`);
  ok(d(P.D, P.Dn) < 1e-6 && Math.abs(d(P.B, P.T) - d(P.A, P.D)) < 1e-6, `paralelkenar ${i}`);
  for (const [ad, q] of Object.entries({ O: P.O, A: P.A, E: P.E, T: P.T }))
    ok(Math.abs(q[0]) < M.D.x - M.D.duvar && Math.abs(q[2]) < M.D.z - 0.02, `pantograf ${ad} dolap dışında ${i}: ${q.map(f)}`);
  if (i > 0) {
    const s = M.kare(M.KUCUK, (i - 1) % 8, (i - 1) >> 3);
    ok(Math.abs(P.T[0] - s[0]) < 1e-6 && Math.abs(P.T[2] - s[2]) < 1e-6, `uç karşılık karede değil ${i}`);
  }
}
// Türk'ün kolu her kareye erişir
for (const [x, z] of noktalar) for (const y of [0.2, 0.42]) {
  const u = Math.hypot(x - M.OMUZ[0], M.UST.y + y - M.OMUZ[1], z - M.OMUZ[2]);
  ok(u <= M.KOL.ust + M.KOL.alt - 0.01, `kol erişmiyor ${f(x)},${f(z)}: ${f(u)}`);
}
// oyun: disk durumu = rakibin karedeki taşları; taşlar üst üste değil; el taşla birlikte
for (let h = 0; h <= M.HAMLE.length + 0.0001; h += 0.01) {
  const o = M.oyun(h), dolu = new Set();
  for (const s of o.tas) if (!s.kalkik && Math.abs(s.y - M.UST.y) < 1e-6 && s.kim === 'rakip') dolu.add(s.f + 8 * s.r);
  const yukari = [...o.disk].filter(([, v]) => v.yukari).map(([k]) => k);
  ok(yukari.every((k) => dolu.has(k) || o.tas.some((s) => s.f + 8 * s.r === k && s.kim === 'rakip')), `disk h=${f(h)}`);
  ok(o.tas.length === 32, 'taş sayısı');
}
const bitis = M.oyun(M.HAMLE.length);
ok(new Set(bitis.tas.map((s) => s.f + 8 * s.r)).size === 32, 'son durumda çakışan taş');
ok([...bitis.disk].filter(([, v]) => v.yukari).length === 16, 'son durumda 16 disk yukarıda');
for (const s of bitis.tas) ok(s.f === s.kf && s.r === s.kr, 'küçük tahta kopyası tutmuyor');

// at turu
const t = M.atTuru();
ok(t.length === 64 && new Set(t.map(([a, b]) => a + 8 * b)).size === 64, `at turu ${t.length}`);
ok(t.slice(1).every(([a, b], i) => { const dx = Math.abs(a - t[i][0]), dy = Math.abs(b - t[i][1]); return dx * dy === 2; }), 'at hamlesi değil');

// oyuncu: her aşamada yalnız görünmeyen hacimde
const ic = (p, k) => p[0] - p[3] >= k.x0 && p[0] + p[3] <= k.x1 && p[1] - p[3] >= k.y0 && p[1] + p[3] <= k.y1 && p[2] - p[3] >= k.z0 && p[2] + p[3] <= k.z1;
const xi = M.D.x - M.D.duvar, zi = -(M.D.z - M.D.duvar);
const TEKNE = { x0: -xi, x1: xi, y0: M.D.alt, y1: M.ZEMIN, z0: zi, z1: M.CEKMECE.z0 };        // çekmece arkası
const SOL = { x0: -xi, x1: M.BOLME_X, y0: M.D.alt, y1: 2.34, z0: zi, z1: M.ARKA_Z };           // dar bölmenin arkası
const SAG = { x0: -xi, x1: xi, y0: M.D.alt, y1: 2.34, z0: zi, z1: M.ARKA_Z };                  // kayarken ve büyük bölme arkası
const TUM = { x0: -xi, x1: xi, y0: M.D.alt, y1: 2.34, z0: zi, z1: -zi };
const sina = (ad, konum, kutular) => {
  const dis = M.hacim(M.durus(konum)).filter((p) => !kutular.some((k) => ic(p, k)));
  ok(!dis.length, `oyuncu taşıyor (${ad}): ${dis.length} örnek, ilk ${dis[0]?.map(f)}`);
};
sina('başlangıç', 0, [SOL, TEKNE, { ...SAG, y1: M.ZEMIN }]);
for (let k = 0; k <= 1; k += 0.1) sina('kayma ' + f(k), k, [SAG, TEKNE]);
for (let k = 1; k <= 2; k += 0.1) sina('oyun ' + f(k), k, [TUM]);
// oyuncunun başı küçük tahta ucunun yoluna girmiyor
const bas = M.durus(2).bas;
for (let i = 0; i < 64; i++) {
  const s = M.kare(M.KUCUK, i % 8, i >> 3);
  for (let y = M.KUCUK.y; y <= M.PANTO.y; y += 0.1) ok(Math.hypot(s[0] - bas[0], y - bas[1], s[2] - bas[2]) > M.KALINLIK.bas, `kalem başa değiyor ${i}`);
}
console.log(hata ? `${hata} hata` : 'mekanik testi: tamam', `| pivot ${f(M.PIVOT.x)},${f(M.PIVOT.z)} · büyütme ${f(M.K)}`);
process.exit(hata ? 1 : 0);
