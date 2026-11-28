// Dişli ve halka geometrileri (milimetre). Eksen +z.
import * as THREE from 'three';
import { disProfili, TAU } from './kinematik.js';

const yol = (noktalar, P = THREE.Shape) => { const s = new P(); noktalar.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const daire = (r, n = 40, a0 = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(a0 + i * TAU / n), r * Math.sin(a0 + i * TAU / n)]);

function ver(sekil, kalin, pah) {
  const g = new THREE.ExtrudeGeometry(sekil, { depth: Math.max(0.05, kalin - 2 * pah), bevelEnabled: pah > 0, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: 1, curveSegments: 24 });
  g.center();
  return g;
}

/** kol: kol (parmak) sayısı; gobek: kolların başladığı yarıçap; cember: dış çember genişliği; delik: mil deliği. */
export function disliGeo(z, m, kalin = 1.8, { kol = 0, gobek = 0, cember = 0, delik = 0, kolEni = 0, pah = 0.18 } = {}) {
  const s = yol(disProfili(z, m));
  const r = m * z / 2;
  if (delik) s.holes.push(yol(daire(delik, 24).reverse(), THREE.Path));
  if (kol) {
    const dis = r - 0.75 * m - (cember || r * 0.14), ic = gobek || r * 0.22, en = kolEni || r * 0.13;
    for (let k = 0; k < kol; k++) {
      const a0 = k * TAU / kol, a1 = (k + 1) * TAU / kol, p = [];
      const d0 = Math.asin(en / 2 / dis), d1 = Math.asin(en / 2 / ic);
      for (let i = 0; i <= 24; i++) { const a = a0 + d0 + (a1 - a0 - 2 * d0) * i / 24; p.push([dis * Math.cos(a), dis * Math.sin(a)]); }
      for (let i = 12; i >= 0; i--) { const a = a0 + d1 + (a1 - a0 - 2 * d1) * i / 12; p.push([ic * Math.cos(a), ic * Math.sin(a)]); }
      s.holes.push(yol(p, THREE.Path));
    }
  }
  return ver(s, kalin, pah);
}

export function halkaGeo(rDis, rIc, kalin = 1.5, n = 128, pah = 0.15) {
  const s = yol(daire(rDis, n));
  if (rIc > 0) s.holes.push(yol(daire(rIc, n).reverse(), THREE.Path));
  return ver(s, kalin, pah);
}

/** Verilen 2B çevreden (ve deliklerden) levha. */
export function levhaGeo(cevre, delikler = [], kalin = 2, pah = 0.15) {
  const s = yol(cevre);
  for (const d of delikler) s.holes.push(yol(d, THREE.Path));
  return ver(s, kalin, pah);
}

export { daire };

export function silindirGeo(r, boy, n = 32) {
  const g = new THREE.CylinderGeometry(r, r, boy, n);
  g.rotateX(Math.PI / 2);
  return g;
}
