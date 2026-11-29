// Vincin saf hesabı (three.js yok; mekanik_test.mjs bunu denetler). Birim: metre, kg.
// Eksenler: x yana, y yukarı, z öne (taşa doğru). Aks x boyunca; çark +x yanında.
// Oranlar Coulton'ın Haterii okumasından: 5 halat kolu, çark çapı aks çapının 12 katı.
// Ölçüler bizim yeniden kurgumuz.

export const ORAN = 12;
export const R = 2.4;                    // yürünen iç yüzey yarıçapı
export const r = R / ORAN;               // halatın sarıldığı etkin yarıçap (aks + halat) = 0.2
export const AKS_R = 0.175;
export const HALAT_R = 0.026;
export const KOL = 5;
export const TAS_KG = 2750;              // 1 m³ mermer (Coulton: 2.75 t/m³)
export const KISI_KG = 70;               // bizim örnek yürüyen
export const YURUME = 0.5;               // m/sn, varsayım (yalnız ekranda "our assumption")

export const AKS = { y: 2.85, z: 0.5, x0: -1.35, x1: 3.25 };
export const CARK = { x: 2.3, en: 1.2, dis: 2.56 };
export const TEPE = { y: 8.2, z: 2.0 };            // iki kerestenin birleştiği nokta
export const AYAK = { x: 1.3, z: -0.3, en: 0.22 };  // kereste taban noktaları (±x)
export const UST = { y: 7.55, z: 2.5 };            // üst blok makara merkezleri
export const ARA = 0.2;                             // komşu halat kolları arası (makara çapı)
export const ALT_FARK = 1.75;                       // alt makara merkezi = taşın tabanı + bu
export const TAS = { x: -0.2, z: 2.5, a: 1.0 };
export const KALDIRMA_MAX = 3.5;
export const CIKRIK = { y: 1.15, z: 0.02 };      // çıkrık kipinde aks (alçakta, iki kereste arasında)

/** Yürünen yol (m) → sarılan halat → taşın yükselmesi. */
export const halatSarilan = (yol) => yol * r / R;
export const yukselme = (yol, n = KOL) => halatSarilan(yol) / n;
export const cekisKg = (yukKg, n = KOL) => yukKg / n;
/** Aksı dengeleyen çember kuvveti (kg-kuvvet), sürtünmesiz. */
export const cemberKuvveti = (yukKg, n = KOL) => yukKg / n * r / R;
/** Ağırlığıyla yükü dengeleyen kişinin alt noktadan açısı (radyan); dengeleyemiyorsa null. */
export function kisiAcisi(yukKg, kisi = 1, kg = KISI_KG, n = KOL) {
  const s = cemberKuvveti(yukKg, n) / (kisi * kg);
  return s <= 1 ? Math.asin(s) : null;
}
/** Verilen açıda duran ağırlığın dengeleyebildiği yük (kg), sürtünmesiz. */
export const dengeYuku = (aci, kisi = 1, kg = KISI_KG, n = KOL) => kisi * kg * Math.sin(aci) * R / r * n;

/**
 * Makara takımının halat yolu (x–y düzlemi). n = yükü taşıyan kol sayısı.
 * Kol k, x = x0 + k*ara. Makara k (kol k ile k+1 arasında) sırayla üst/alt; sonuncusu hep üstte,
 * ondan sonra serbest kol (x = x0 + n*ara) aşağı iner. n tekse ölü uç alt blokta, çiftse üstte.
 */
export function takim(n, { x0, ara, yUst, yAlt, yOlu = null }) {
  const rm = ara / 2;
  const makaralar = [];
  for (let k = 0; k < n; k++) {
    const ust = (n - 1 - k) % 2 === 0;
    makaralar.push({ x: x0 + (k + 0.5) * ara, y: ust ? yUst : yAlt, ust, r: rm });
  }
  const olu = n % 2 === 1 ? 'alt' : 'ust';
  const noktalar = [[x0, olu === 'alt' ? (yOlu ?? yAlt) : (yOlu ?? yUst)]];
  for (const m of makaralar) {
    const adim = 12;
    for (let i = 0; i <= adim; i++) {
      const a = Math.PI * (i / adim);                 // yarım tur
      noktalar.push([m.x - m.r * Math.cos(a), m.y + (m.ust ? 1 : -1) * m.r * Math.sin(a)]);
    }
  }
  return { makaralar, noktalar, olu, serbestX: x0 + n * ara };
}

/** Serbest kolun aks üzerindeki teğet noktası (z, y) — üst makaradan aksa inen düz parça. */
export function teget(eksen = AKS) {
  const zu = UST.z, yu = UST.y;
  // aks merkezinden üst noktaya yön, ona dik (arka-üst taraf); kısa bir yinelemeyle teğet
  let z = eksen.z, y = eksen.y;
  for (let i = 0; i < 6; i++) {
    const uz = zu - z, uy = yu - y, d = Math.hypot(uz, uy);
    z = eksen.z - r * (uy / d); y = eksen.y + r * (uz / d);
  }
  return [z, y];
}

/** Kerestenin y yüksekliğindeki merkez noktası. isaret = ±1. */
export const ayakNoktasi = (isaret, y) => {
  const k = y / TEPE.y;
  return [isaret * AYAK.x * (1 - k), y, AYAK.z + (TEPE.z - AYAK.z) * k];
};
