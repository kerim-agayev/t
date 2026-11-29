// node mekanik_test.mjs  -> makara, çark/aks, yürüyen kişi hesapları ve halatın parçalardan geçmemesi
import * as M from './lib/mekanik.js';

let hata = 0;
const dogru = (ad, kosul, ek = '') => { if (!kosul) hata++; console.log(`${kosul ? 'tamam' : 'HATA '}  ${ad}${ek ? '  ' + ek : ''}`); };
const yakin = (a, b, e = 1e-9) => Math.abs(a - b) <= e;
const boy = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);

console.log('--- makara takımı (sürtünmesiz)');
for (const n of [1, 2, 3, 5]) {
  const T = (kal) => {
    const t = M.takim(n, { x0: 0, ara: 0.2, yUst: 7, yAlt: 2 + kal });
    const son = t.noktalar[t.noktalar.length - 1];
    return { t, sabit: boy(t.noktalar) + son[1] };                      // serbest kol y=0'a kadar
  };
  const a = T(0), b = T(1);
  const fazla = a.sabit - b.sabit;                                      // 1 m kaldırınca serbest tarafta açığa çıkan halat
  dogru(`n=${n}: 1 m kaldırma ${fazla.toFixed(3)} m halat`, yakin(fazla, n, 1e-9), `çekiş = yük/${n}`);
  const ust = a.t.makaralar.filter((m) => m.ust).length, alt = a.t.makaralar.length - ust;
  console.log(`       üstte ${ust}, altta ${alt} makara, ölü uç: ${a.t.olu}`);
  if (n === 3) dogru('trispast: üstte 2, altta 1 (Vitruvius 10.2.3 sayısı)', ust === 2 && alt === 1);
  if (n === 5) dogru('pentaspast: üstte 3, altta 2', ust === 3 && alt === 2);
  const yatay = a.t.makaralar.every((m, i, d) => i === 0 || m.x - d[i - 1].x >= m.r * 2 - 1e-9 || m.ust !== d[i - 1].ust);
  dogru(`n=${n}: aynı bloktaki makaralar çakışmıyor`, yatay);
}

console.log('--- çark ve aks');
dogru('çap oranı 12', yakin(M.R / M.r, 12));
dogru('60 m yürüyüş → 1 m yükselme', yakin(M.yukselme(60), 1, 1e-12));
dogru('12 m yürüyüş → 1 m halat', yakin(M.halatSarilan(12), 1, 1e-12));
dogru('çember kuvveti 2750 kg için ≈45.8 kg', yakin(M.cemberKuvveti(M.TAS_KG), 45.8333, 1e-3), M.cemberKuvveti(M.TAS_KG).toFixed(2));
const y30 = M.dengeYuku(Math.PI / 6);
dogru('70 kg, 30° → 2100 kg', yakin(y30, 2100, 1e-9), y30.toFixed(1));
const t2 = M.kisiAcisi(M.TAS_KG, 2);
dogru('2 yürüyen 2.75 t için açı ≈19°', Math.abs(t2 * 180 / Math.PI - 19.1) < 0.1, (t2 * 180 / Math.PI).toFixed(2) + '°');
// iş korunumu: tırmanılan eşdeğer iş = yükün kazandığı iş
const yol = 60, isGiris = 2 * M.KISI_KG * Math.sin(t2) * yol, isCikis = M.TAS_KG * M.yukselme(yol);
dogru('iş korunumu (giriş = çıkış)', yakin(isGiris, isCikis, 1e-6), `${isGiris.toFixed(1)} = ${isCikis.toFixed(1)} kg·m`);
dogru('Coulton örneği: 5 × 12 × 7 × 50 kg = 21 t', M.KOL * M.ORAN * 7 * 50 === 21000);
console.log(`       ${M.YURUME} m/sn yürüyüşle 1 m: ${(60 / M.YURUME / 60).toFixed(1)} dk`);

console.log('--- 3B yerleşim: halat parçalardan geçiyor mu (kaldırma 0..' + M.KALDIRMA_MAX + ' m)');
for (const [kip, eksen] of [['çark', M.AKS], ['çıkrık', M.CIKRIK]]) for (const n of [3, 5]) {
  const [tz, ty] = M.teget(eksen);
  const uz = M.UST.z - tz, uy = M.UST.y - ty, dot = ((tz - eksen.z) * uz + (ty - eksen.y) * uy) / Math.hypot(uz, uy);
  dogru(`${kip} n=${n}: serbest kol aksa teğet, arka üstte`, Math.abs(dot) < 1e-3 && tz < eksen.z && ty > eksen.y);
  const x = M.TAS.x + n * M.ARA / 2;
  let enAz = 9;
  for (let i = 0; i <= 400; i++) {
    const k = i / 400, y = ty + (M.UST.y - ty) * k, z = tz + (M.UST.z - tz) * k;
    for (const s of [-1, 1]) {
      const [lx, , lz] = M.ayakNoktasi(s, y);
      const d = Math.max(Math.abs(x - lx), Math.abs(z - lz)) - M.AYAK.en / 2 - M.HALAT_R;
      if (y < M.TEPE.y - 0.4) enAz = Math.min(enAz, d);
    }
  }
  dogru(`${kip} n=${n}: serbest kol keresteden uzak`, enAz > 0, enAz.toFixed(3) + ' m');
}
const altMax = M.KALDIRMA_MAX + M.ALT_FARK;
dogru('alt blok en yüksekte üst bloğun altında', altMax + 0.4 < M.UST.y, `${altMax} < ${M.UST.y}`);
let tasAyak = 9;
for (let k = 0; k <= M.KALDIRMA_MAX; k += 0.05) for (const y of [k, k + 0.5, k + 1]) {
  const [, , lz] = M.ayakNoktasi(1, y);
  tasAyak = Math.min(tasAyak, (M.TAS.z - M.TAS.a / 2) - (lz + M.AYAK.en / 2));
}
dogru('taş keresteye değmiyor', tasAyak > 0, tasAyak.toFixed(3) + ' m');
dogru('çark keresteden ve taştan ayrı', M.CARK.x - M.CARK.en / 2 > M.AYAK.x + M.AYAK.en / 2 && M.CARK.x - M.CARK.en / 2 > M.TAS.x + M.TAS.a / 2);
dogru('çark yere değmiyor', M.AKS.y - M.CARK.dis > 0.15, (M.AKS.y - M.CARK.dis).toFixed(2) + ' m');
dogru('yürüyen çarkın içine sığıyor (1.75 m < iç çap)', 1.75 < 2 * M.R - 0.5);
const turEn = M.KALDIRMA_MAX * M.KOL / (2 * Math.PI * M.r) * (M.HALAT_R * 2);
dogru('aksa sarılan halat kereste arasına sığıyor', turEn < 1.1, turEn.toFixed(2) + ' m genişlik');

console.log(hata ? `\n${hata} HATA` : '\nhepsi tamam');
process.exit(hata ? 1 : 0);
