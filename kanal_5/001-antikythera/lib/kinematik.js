// Saf hesap (three yok): diş profili ve dişli zinciri açıları. Hem sahne hem disli_test.mjs bunu kullanır,
// böylece ekrandaki dönüş ile denetlenen oran aynı koddan gelir. Uzunluk birimi milimetre, açı radyan.

export const TAU = Math.PI * 2;
const sar = (a) => a - TAU * Math.round(a / TAU);

/**
 * Üçgene yakın (tepesi hafif kesik) dişler. z diş, m modül (diş adımı / pi). Hatve yarıçapı m*z/2,
 * diş tepesi r+h/2, diş dibi r-h/2. Dönüş: [[x,y], ...] kapalı çevre; 0. dişin tepesi +x ekseninde.
 */
export function disProfili(z, m, { h = 1.5, dip = 0.80, tepe = 0.14 } = {}) {
  const r = m * z / 2, H = h * m, ad = TAU / z, p = [];
  const nokta = (rr, a) => p.push([rr * Math.cos(a), rr * Math.sin(a)]);
  for (let k = 0; k < z; k++) {
    const a = k * ad;
    nokta(r - H / 2, a - ad * dip / 2);
    nokta(r + H / 2, a - ad * tepe / 2);
    nokta(r + H / 2, a + ad * tepe / 2);
    nokta(r - H / 2, a + ad * dip / 2);
  }
  return p;
}

/**
 * Düzenek tanımı:
 *   miller: { ad: { x, y, tasiyici?: mil } }   tasiyici verilirse x,y taşıyıcı mil eksenine göre (taşıyıcı çerçevesinde)
 *   disliler: { ad: { mil, z, m, ... } }
 *   baglar: [ ['dis', suren, surulen], ['pimyuva', suren, surulen, {d, R, aci}] ]   sıra: sürülen mil, kullanılmadan önce çözülür
 * cozumle(tanim, {mil: açı}) -> { mil: {...açı}, disli: {...mutlak açı} }.
 * Her açı giriş açısının saf fonksiyonudur; kare sırasından bağımsızdır.
 */
export function cozumle(tanim, girisler) {
  const { miller, disliler, baglar } = tanim;
  const milAci = { ...girisler };
  const faz = {};                       // dişlinin miline göre sabit açısı
  const konum = (ad) => {               // milin dünya konumu
    const M = miller[ad];
    if (!M.tasiyici) return [M.x, M.y];
    const [cx, cy] = konum(M.tasiyici), a = milAci[M.tasiyici] ?? 0;
    return [cx + M.x * Math.cos(a) - M.y * Math.sin(a), cy + M.x * Math.sin(a) + M.y * Math.cos(a)];
  };
  const mutlak = (g) => (milAci[disliler[g].mil] ?? 0) + (faz[g] ?? 0);

  for (const [tur, a, b, ek] of baglar) {
    const A = disliler[a], B = disliler[b];
    const mA = miller[A.mil], mB = miller[B.mil];
    const C = mA.tasiyici || mB.tasiyici || null;           // ikisi de bu çerçevede çözülür
    const aC = C ? (milAci[C] ?? 0) : 0;
    if (milAci[A.mil] === undefined) throw new Error(`süren mil çözülmedi: ${A.mil} (${a} -> ${b})`);
    // süren dişlinin ve iki eksenin taşıyıcı çerçevesindeki değerleri
    // taşıyıcı çerçevesinde sabit mil yalnız taşıyıcıyla eşeksenliyse kullanılabilir (merkez [0,0])
    const yerel = (M) => (M.tasiyici || !C ? [M.x, M.y] : (Math.hypot(M.x - miller[C].x, M.y - miller[C].y) < 1e-6 ? [0, 0] : null));
    const pA = yerel(mA), pB = yerel(mB);
    if (!pA || !pB) throw new Error(`taşıyıcılı bağda sabit mil taşıyıcıyla eşeksenli olmalı: ${a} -> ${b}`);
    const tA = mutlak(a) - aC;
    let tB;
    if (tur === 'dis') {
      const fi = Math.atan2(pB[1] - pA[1], pB[0] - pA[0]);
      tB = fi + Math.PI + (fi - tA) * A.z / B.z - Math.PI / B.z;   // diş, boşluğa denk gelir
    } else {                            // pim ve yuva: pim A üzerinde R yarıçapında, B ekseni d kadar kaçık
      const aci = ek.aci ?? 0;
      const px = pA[0] + ek.R * Math.cos(tA + aci), py = pA[1] + ek.R * Math.sin(tA + aci);
      const yon = Math.atan2(py - pB[1], px - pB[0]) - aci;
      tB = tA + sar(yon - tA);          // sürekli kalsın
    }
    if (milAci[B.mil] === undefined) { milAci[B.mil] = tB + aC; faz[b] = 0; } else faz[b] = tB + aC - milAci[B.mil];
  }
  const disliAci = {};
  for (const g of Object.keys(disliler)) disliAci[g] = mutlak(g);
  return { mil: milAci, disli: disliAci, faz, konum };
}
