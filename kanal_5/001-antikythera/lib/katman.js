// Üç dürüstlük katmanı ve vurgu. Her parça tek bir katmanla kurulur:
//   kanit  (evidence)       : korunan parça. Dolu, mat bronz.
//   kurgu  (reconstruction) : yayımlanmış model. Yarı saydam soluk mavi, ince düz kenar çizgisi.
//   tahmin (guess)          : tartışmalı veya kayıp. Neredeyse boş, kesik çizgili kenar.
// Vurgu (anlatılan parça) turuncudur; katmanın çizgi tarzı korunur (dolu / saydam / kesik).
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { rng } from './math.js';

export const RENK = { turuncu: 0xff8c1f, kurguYuz: 0x9fc4e6, kurguCizgi: 0xbfe0ff, tahminCizgi: 0xf2e6c9 };

export function doku(tohum, taban, lekeler, { adet = 2600, boy = [2, 26], uzun = false, alfa = [0.08, 0.35], px = 512 } = {}) {
  const r = rng(tohum), k = document.createElement('canvas');
  k.width = k.height = px;
  const g = k.getContext('2d');
  g.fillStyle = taban;
  g.fillRect(0, 0, px, px);
  for (let i = 0; i < adet; i++) {
    g.globalAlpha = alfa[0] + r() * (alfa[1] - alfa[0]);
    g.fillStyle = lekeler[Math.floor(r() * lekeler.length)];
    const x = r() * px, y = r() * px, s = boy[0] + r() * r() * (boy[1] - boy[0]);
    for (const dx of [-px, 0, px]) for (const dy of [-px, 0, px]) {      // dikişsiz tekrar
      if (uzun) g.fillRect(x + dx, y + dy, s * 9, 1 + r() * 2);
      else { g.beginPath(); g.arc(x + dx, y + dy, s / 2, 0, 7); g.fill(); }
    }
  }
  const t = new THREE.CanvasTexture(k);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

let bellek = null;
function dokular() {
  if (bellek) return bellek;
  const bronz = doku(7, '#bf945a', ['#8a6634', '#e3c08a', '#9c7840', '#6d8a68', '#eccd98', '#7a5c30'], { adet: 1300, boy: [3, 40], alfa: [0.05, 0.22] });
  bronz.repeat.set(0.021, 0.021);
  return (bellek = { bronz });
}

const cizgiler = [];
export function cizgiMat(renk, kalinlik, kesik, opak = 1) {
  const m = new LineMaterial({ color: renk, linewidth: kalinlik * innerHeight / 1080, transparent: true, opacity: opak, dashed: kesik, depthWrite: false });
  if (kesik) { m.dashSize = 2.6; m.gapSize = 2.0; }
  m.resolution.set(innerWidth, innerHeight);
  cizgiler.push(m);
  return m;
}

function kenarlar(geo, mat, aci) {
  const e = new THREE.EdgesGeometry(geo, aci);
  const g = new LineSegmentsGeometry().setPositions(e.attributes.position.array);
  const c = new LineSegments2(g, mat);
  c.computeLineDistances();
  c.renderOrder = 3;
  return c;
}

/** Tahmin katmanında tek kesik çember (xy düzleminde). */
export function kesikCember(r, kalin = 2.4) {
  const n = 160, p = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2; p.push(r * Math.cos(a), r * Math.sin(a), 0, r * Math.cos(b), r * Math.sin(b), 0); }
  const mat = cizgiMat(RENK.tahminCizgi, kalin, true);
  const c = new LineSegments2(new LineSegmentsGeometry().setPositions(p), mat);
  c.computeLineDistances();
  c.renderOrder = 4;
  const asil = mat.color.clone(), turuncu = new THREE.Color(RENK.turuncu);
  c.userData = { katman: 'tahmin', ayarla({ opaklik = 1, vurgu = 0, solgun = 0 } = {}) { c.visible = opaklik > 0.004; mat.color.copy(asil).lerp(turuncu, vurgu); mat.opacity = 0.95 * opaklik * (1 - 0.75 * solgun); } };
  return c;
}

/**
 * Katmanlı parça: Group döner. userData.ayarla({opaklik, vurgu}) her karede çağrılabilir (t'nin saf fonksiyonu).
 * opaklik 0..1 görünürlük, vurgu 0..1 turuncu parlama.
 */
export function parca(geo, katman = 'kanit', { aci = 32, kesikOlcek = 1, doluMat = null, golge = true } = {}) {
  const grup = new THREE.Group();
  let yuz, cizgi = null, taban;
  if (katman === 'kanit') {
    yuz = doluMat ? doluMat.clone() : new THREE.MeshStandardMaterial({ color: 0xffffff, map: dokular().bronz, metalness: 0.86, roughness: 0.37 });
    taban = { opak: 1, cizgi: 0.55 };
    cizgi = cizgiMat(0xffe6bd, 0.9, false);
  } else if (katman === 'kurgu') {
    yuz = new THREE.MeshStandardMaterial({ color: RENK.kurguYuz, metalness: 0.15, roughness: 0.35, transparent: true, depthWrite: false });
    cizgi = cizgiMat(RENK.kurguCizgi, 1.5, false);
    taban = { opak: 0.20, cizgi: 0.80 };
  } else if (katman === 'tahmin') {
    yuz = new THREE.MeshBasicMaterial({ color: RENK.tahminCizgi, transparent: true, depthWrite: false });
    cizgi = cizgiMat(RENK.tahminCizgi, 2.2, true);
    cizgi.dashScale = kesikOlcek;
    taban = { opak: 0.045, cizgi: 0.95 };
  } else throw new Error('katman: ' + katman);

  const m = new THREE.Mesh(geo, yuz);
  m.castShadow = golge && katman === 'kanit';
  m.receiveShadow = katman === 'kanit';
  m.renderOrder = katman === 'kanit' ? 0 : 2;
  grup.add(m);
  let c = null;
  if (cizgi) { c = kenarlar(geo, cizgi, aci); grup.add(c); }

  const asil = new THREE.Color().copy(yuz.color), turuncu = new THREE.Color(RENK.turuncu);
  const asilCizgi = cizgi ? new THREE.Color().copy(cizgi.color) : null;
  let son = '';
  grup.userData = {
    katman, yuz, cizgi,
    ayarla({ opaklik = 1, vurgu = 0, solgun = 0 } = {}) {
      const iz = `${opaklik.toFixed(3)}|${vurgu.toFixed(3)}|${solgun.toFixed(3)}`;
      if (iz === son) return;
      son = iz;
      grup.visible = opaklik > 0.004;
      yuz.color.copy(asil).multiplyScalar(1 - 0.74 * solgun).lerp(turuncu, vurgu * (katman === 'kanit' ? 0.85 : 0.95));
      if (katman === 'kanit') {
        cizgi.color.copy(asilCizgi).lerp(turuncu, vurgu);
        cizgi.opacity = taban.cizgi * opaklik * (1 - 0.8 * solgun);
        yuz.emissive.copy(turuncu).multiplyScalar(vurgu * 0.30);
        yuz.envMapIntensity = 1 - 0.7 * solgun;
        const saydam = opaklik < 0.999;
        if (yuz.transparent !== saydam) { yuz.transparent = saydam; yuz.needsUpdate = true; }
        yuz.opacity = opaklik;
        m.castShadow = golge && opaklik > 0.5;
      } else {
        if (yuz.emissive) yuz.emissive.copy(turuncu).multiplyScalar(vurgu * 0.35);
        yuz.opacity = (taban.opak + vurgu * (katman === 'kurgu' ? 0.26 : 0.12)) * opaklik * (1 - 0.75 * solgun);
        cizgi.color.copy(asilCizgi).lerp(turuncu, vurgu);
        cizgi.opacity = taban.cizgi * opaklik * (1 - 0.72 * solgun);
      }
    },
  };
  grup.userData.ayarla();
  return grup;
}
