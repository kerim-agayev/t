// Düzeneğin 3B modeli (mm). Her parça üç katmandan biriyle kurulur (katman.js). Dönüşlerin tamamı
// duzenek.js'teki diş sayılarından hesaplanır. Çizimler bizimdir; tarama veya fotoğraf kopyası değildir.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { parca, kesikCember, RENK } from './katman.js';
import { disliGeo, halkaGeo, levhaGeo, silindirGeo, daire } from './disli3d.js';
import { disProfili, TAU } from './kinematik.js';
import { rng } from './math.js';
import { disliler, miller, KATMAN, KALINLIK, VARSAYIM, zKatman, ARKA_Z, ON_Z, PIM, KONUM, coz, gezegenTuru } from './duzenek.js';

const D2R = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const A_PARCASI = ['a1', 'b1', 'b2', 'b3', 'c1', 'c2', 'd1', 'd2', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'f1', 'f2', 'g1', 'g2',
  'h1', 'h2', 'i1', 'k1', 'k2', 'l1', 'l2', 'm1', 'm2'];                       // 2006: A parçasında 27 dişli
export const DIGER_PARCA = { o1: 'B', q1: 'C', r1: 'D' };
const EK = { a1: { z: 48, m: 0.55 }, q1: { z: 20, m: 0.50 }, r1: { z: 63, m: 0.45 } };

// ------------------------------------------------------------ yardımcılar
const nokta2 = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
function yayDilimi(r0, r1, a0, a1, n = 10, dr = 0) {            // dr: sarmal için uçtaki yarıçap artışı
  const p = [];
  for (let i = 0; i <= n; i++) { const k = i / n; p.push(nokta2(r1 + dr * k, a0 + (a1 - a0) * k)); }
  for (let i = n; i >= 0; i--) { const k = i / n; p.push(nokta2(r0 + dr * k, a0 + (a1 - a0) * k)); }
  const alan = p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0);
  return alan < 0 ? p.reverse() : p;
}
function okGeo(boy, en, kalin = 1.1) {
  return levhaGeo([[-en * 1.6, -en], [boy * 0.86, -en * 0.55], [boy * 0.86, -en * 1.5], [boy, 0], [boy * 0.86, en * 1.5], [boy * 0.86, en * 0.55], [-en * 1.6, en]], [], kalin);
}
const kaydir = (g, x, y, z) => { g.translate(x, y, z); return g; };
/** merkezlenmiş levha geometrisini asıl 2B konumuna koyar */
function yerinde(cevre, kalin, z = 0, pah = 0.12) {
  const s = new THREE.Shape(cevre.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: kalin - 2 * pah, bevelEnabled: true, bevelThickness: pah, bevelSize: pah, bevelOffset: -pah, bevelSegments: 1 });
  g.translate(0, 0, z - (kalin - 2 * pah) / 2);
  return g;
}

export function modelKur(sahne) {
  const parcalar = new Map();                      // ad -> { o, grup }
  const gruplar = {};
  const grup = (ad, ata = sahne) => { const g = new THREE.Group(); g.name = ad; ata.add(g); gruplar[ad] = g; return g; };
  const kaydet = (ad, o, g) => { gruplar[g].add(o); parcalar.set(ad, { o, grup: g }); return o; };

  const duzenek = grup('duzenek');
  for (const g of ['disli', 'mil', 'arka', 'on', 'kutu', 'giris', 'gezegen', 'pimyuva']) grup(g, duzenek);

  // ------------------------------------------------------------ dişliler
  const koyuBronz = new THREE.MeshStandardMaterial({ color: 0x8a6232, metalness: 0.8, roughness: 0.52 });
  const pimMat = new THREE.MeshStandardMaterial({ color: 0xe8c990, metalness: 0.85, roughness: 0.35 });
  const koyuCizik = new THREE.MeshStandardMaterial({ color: 0x4a3418, metalness: 0.7, roughness: 0.6 });
  function disliKur(ad, d) {
    const z = d.z, m = d.m, kalin = KALINLIK[ad] || 1.6, r = m * z / 2;
    const g = new THREE.Group();
    const katman = VARSAYIM.has(ad) ? 'kurgu' : 'kanit';
    let geo;
    if (ad === 'b1') geo = disliGeo(z, m, kalin, { kol: 4, gobek: 9, cember: 7.5, kolEni: 8.5, delik: 3.2 });
    else if (ad === 'e4') geo = levhaGeo(disProfili(z, m), [daire(43, 96).reverse()], kalin);
    else if (ad === 'k2') geo = null;
    else geo = disliGeo(z, m, kalin, { delik: Math.min(2.2, r * 0.18) });
    if (ad === 'k2') {                                           // yuvalı çark
      const a = PIM.aci, ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux, en = 1.05;
      const yuva = [];
      for (let i = 0; i <= 8; i++) { const t = -Math.PI / 2 + Math.PI * i / 8; yuva.push([ux * (11.3 + en * Math.cos(t)) + vx * en * Math.sin(t), uy * (11.3 + en * Math.cos(t)) + vy * en * Math.sin(t)]); }
      for (let i = 0; i <= 8; i++) { const t = Math.PI / 2 + Math.PI * i / 8; yuva.push([ux * (7.9 + en * Math.cos(t)) + vx * en * Math.sin(t), uy * (7.9 + en * Math.cos(t)) + vy * en * Math.sin(t)]); }
      const s = new THREE.Shape(disProfili(z, m).map(([x, y]) => new THREE.Vector2(x, y)));
      s.holes.push(new THREE.Path(daire(2.0, 24).reverse().map(([x, y]) => new THREE.Vector2(x, y))));
      s.holes.push(new THREE.Path(yuva.reverse().map(([x, y]) => new THREE.Vector2(x, y))));
      geo = new THREE.ExtrudeGeometry(s, { depth: kalin - 0.36, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.18, bevelOffset: -0.18, bevelSegments: 1 });
      geo.translate(0, 0, -(kalin - 0.36) / 2);
    }
    const govde = parca(geo, katman, { aci: 40 });
    g.add(govde);
    // göbek ve işaret: dönüşü gözle izlemek için
    const ek = [];
    if (r > 6 && ad !== 'e4') {
      const halka = parca(halkaGeo(Math.max(2.6, r * 0.2), ad === 'k2' ? 2.0 : 0, kalin + 0.5, 32), katman, { aci: 40 });
      g.add(halka); ek.push(halka);
      if (r > 20 && ad !== 'b1') { const o2 = parca(halkaGeo(r * 0.82, r * 0.82 - 0.8, kalin + 0.3, 96, 0), katman, { aci: 40 }); g.add(o2); ek.push(o2); }
    }
    if (r > 8 && ad !== 'b1' && ad !== 'e4' && ad !== 'k2' && ad !== 'k1') {
      const koyu = katman === 'kanit' ? koyuCizik : null;
      const cizik = parca(kaydir(new THREE.BoxGeometry(r * 0.52, 0.9, 0.35), r * 0.48, 0, 0), katman, { aci: 40, doluMat: koyu });
      cizik.position.z = kalin / 2 + 0.1;
      const cizik2 = cizik.clone(); cizik2.position.z = -kalin / 2 - 0.1;
      g.add(cizik); ek.push(cizik);
      const c2 = parca(kaydir(new THREE.BoxGeometry(r * 0.52, 0.9, 0.35), r * 0.48, 0, 0), katman, { aci: 40, doluMat: koyu });
      c2.position.z = -kalin / 2 - 0.1; g.add(c2); ek.push(c2); void cizik2;
    }
    // hızlı dönüş görüntüsü: dişler bulanır (hareket bulanıklığı yerine)
    const bulMat = new THREE.MeshStandardMaterial({ color: 0xb4874c, metalness: 0.8, roughness: 0.45, transparent: true, depthWrite: false });
    const bulanik = new THREE.Group();
    const ic = new THREE.Mesh(new THREE.RingGeometry(ad === 'e4' ? 43 : (ad === 'b1' ? 6 : 1.5), r - 0.75 * m, 96), bulMat);
    const dis = new THREE.Mesh(new THREE.RingGeometry(r - 0.75 * m, r + 0.75 * m, 96), bulMat.clone());
    for (const mm of [ic, dis]) { mm.material.side = THREE.DoubleSide; bulanik.add(mm); }
    bulanik.visible = false;
    g.add(bulanik);

    let son = '';
    g.userData = {
      katman, r,
      ayarla({ opaklik = 1, vurgu = 0, solgun = 0, bulanikOran = 0 } = {}) {
        const iz = [opaklik, vurgu, solgun, bulanikOran].map((x) => x.toFixed(3)).join('|');
        if (iz === son) return;
        son = iz;
        g.visible = opaklik > 0.004;
        const net = opaklik * (1 - bulanikOran * (ad === 'b1' ? 0.7 : 0.55));
        govde.userData.ayarla({ opaklik: net, vurgu, solgun });
        for (const e of ek) e.userData.ayarla({ opaklik: net, vurgu, solgun });
        bulanik.visible = bulanikOran > 0.01;
        const renk = new THREE.Color(0xb4874c).multiplyScalar(1 - 0.72 * solgun).lerp(new THREE.Color(RENK.turuncu), vurgu * 0.8);
        ic.material.color.copy(renk); dis.material.color.copy(renk);
        ic.material.opacity = bulanikOran * opaklik * (ad === 'b1' ? 0.22 : 0.45) * (katman === 'kanit' ? 1 : 0.35);
        dis.material.opacity = bulanikOran * opaklik * 0.4 * (katman === 'kanit' ? 1 : 0.35);
      },
    };
    g.userData.ayarla();
    return g;
  }

  for (const [ad, d] of Object.entries(disliler)) kaydet(ad, disliKur(ad, d), 'disli');
  for (const ad of ['a1', 'q1', 'r1']) kaydet(ad, disliKur(ad, EK[ad]), 'disli');

  // e4 halkasını e3'e bağlayan saplamalar
  const saplama = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const p = parca(silindirGeo(1.6, 2.6, 16), 'kurgu');
    p.position.set(KONUM.e[0] + 46 * Math.cos(i * TAU / 4), KONUM.e[1] + 46 * Math.sin(i * TAU / 4), (zKatman(6) + zKatman(7)) / 2);
    saplama.add(p);
  }
  saplama.userData = { katman: 'kurgu', ayarla: (o) => saplama.children.forEach((c) => c.userData.ayarla(o)) };
  kaydet('saplama', saplama, 'mil');

  // pim (k1 üzerinde, k2 yuvasına girer) ve k eksenleri
  const pim = new THREE.Group();
  const pimGovde = parca(silindirGeo(0.9, 4.4, 20), 'kanit', { doluMat: pimMat });
  pim.add(pimGovde);
  pim.userData = { katman: 'kanit', ayarla: (o) => pimGovde.userData.ayarla(o) };
  kaydet('pim', pim, 'pimyuva');
  for (const k of ['k1', 'k2']) {
    const mil = parca(silindirGeo(k === 'k1' ? 1.5 : 1.1, k === 'k1' ? 3.4 : 3.0, 20), 'kanit', { doluMat: koyuBronz });
    kaydet('mil_' + k, mil, 'pimyuva');
  }

  // miller: uç katmanlar arasında ince çubuk (yeniden kurgu)
  const aralik = {};
  for (const [ad, d] of Object.entries(disliler)) {
    if (d.mil === 'k1' || d.mil === 'k2') continue;
    const a = d.mil.startsWith('e') ? 'e' : d.mil === 'b3' ? 'b' : d.mil;
    const z = zKatman(KATMAN[ad]);
    aralik[a] = aralik[a] ? [Math.min(aralik[a][0], z), Math.max(aralik[a][1], z)] : [z, z];
  }
  for (const a of ['n', 'o', 'g', 'i']) aralik[a][0] = ARKA_Z;
  aralik.b[1] = ON_Z + 3;
  for (const [a, [z0, z1]] of Object.entries(aralik)) {
    const boy = z1 - z0 + 4.4;
    const mil = parca(silindirGeo(a === 'b' ? 2.4 : 1.35, boy, 20), 'kurgu');
    mil.position.set(KONUM[a][0], KONUM[a][1], (z0 + z1) / 2);
    mil.userData.z = [z0 - 2.2, z1 + 2.2];
    kaydet('mil_' + a, mil, 'mil');
  }

  // giriş: a1 taç dişlisi (korunmuş) ve kol (tahmin)
  const a1 = parcalar.get('a1').o;
  const a1r = EK.a1.m * EK.a1.z / 2, b1r = disliler.b1.m * disliler.b1.z / 2;
  const girisKol = new THREE.Group();
  const kolMil = parca(silindirGeo(2.0, 26, 16), 'tahmin', { kesikOlcek: 0.55, aci: 40 });
  kolMil.rotation.y = Math.PI / 2; kolMil.position.set(b1r + 15, 0, -a1r + 0.8);
  const kolBilek = parca(new THREE.BoxGeometry(4.4, 20, 4.4), 'tahmin', { kesikOlcek: 0.55 }); kolBilek.position.set(b1r + 29, 7.5, -a1r + 0.8);
  const kolTut = parca(silindirGeo(3.4, 14, 16), 'tahmin', { kesikOlcek: 0.55, aci: 40 }); kolTut.rotation.y = Math.PI / 2; kolTut.position.set(b1r + 35, 15, -a1r + 0.8);
  girisKol.add(kolMil, kolBilek, kolTut);
  const kolDon = new THREE.Group(); kolDon.position.set(0, 0, -a1r + 0.8);
  for (const c of [kolMil, kolBilek, kolTut]) { c.position.z -= -a1r + 0.8; kolDon.add(c); }
  girisKol.add(kolDon);
  girisKol.userData = { katman: 'tahmin', ayarla: (o) => [kolMil, kolBilek, kolTut].forEach((c) => c.userData.ayarla(o)), don: kolDon };
  kaydet('kol', girisKol, 'giris');

  // ------------------------------------------------------------ arka yüz: levha ve sarmal kadranlar
  // Görünüş açısı (arkadan bakınca, saat 3 = 0, saat yönü tersine) -> model açısı = π - görünüş
  const gor = (g) => Math.PI - g;
  const levhaZ = ARKA_Z - 1.6;
  const arkaLevha = parca(yerinde([[-85, -157], [85, -157], [85, 157], [-85, 157]], 1.2, 0), 'kurgu', { aci: 40 });
  arkaLevha.position.z = levhaZ + 1.2;
  kaydet('arkaLevha', arkaLevha, 'arka');

  const kadranKanit = new THREE.MeshStandardMaterial({ color: 0xa87c42, metalness: 0.75, roughness: 0.5 });
  function sarmal(ad, merkez, r0, adim, tur, hucre, basGor, kanitMerkez) {
    const kanit = [], kurgu = [];
    const aralikA = tur * TAU / hucre;
    for (let i = 0; i < hucre; i++) {
      const s0 = i * aralikA, orta = basGor - (s0 + aralikA / 2);            // görünüşte saat yönü
      const r = r0 + adim * s0 / TAU;
      const poli = yayDilimi(r, r + adim - 0.9, gor(basGor - s0 - aralikA * 0.1), gor(basGor - s0 - aralikA * 0.9), 4, adim * aralikA * 0.8 / TAU);
      const fark = Math.atan2(Math.sin(orta - kanitMerkez), Math.cos(orta - kanitMerkez));
      (Math.abs(fark) < 60 * D2R ? kanit : kurgu).push(yerinde(poli, 0.9, 0, 0.1));
    }
    for (const [liste, katman, son] of [[kanit, 'kanit', 'k'], [kurgu, 'kurgu', 'r']]) {
      const p = parca(mergeGeometries(liste), katman, { aci: 50, doluMat: katman === 'kanit' ? kadranKanit : null });
      p.position.set(merkez[0], merkez[1], levhaZ);
      kaydet(`${ad}_${son}`, p, 'arka');
    }
  }
  const META = { r0: 36.4, adim: 6.4, tur: 5, hucre: 235, bas: -Math.PI / 2 };
  const SAR = { r0: 37.2, adim: 7.4, tur: 4, hucre: 223, bas: Math.PI / 2 };
  sarmal('metonik', KONUM.n, META.r0, META.adim, META.tur, META.hucre, META.bas, -45 * D2R);   // 2008: kalan 1/3, sağ alt
  sarmal('saros', KONUM.g, SAR.r0, SAR.adim, SAR.tur, SAR.hucre, SAR.bas, -10 * D2R);          // Jones 2020: kalan 1/3, sağ yarı

  function yardimciKadran(ad, merkez, r, cizgiGor, katman) {
    const g = new THREE.Group();
    const h = parca(halkaGeo(r, r - 1.3, 0.9, 72), katman, { aci: 50, doluMat: katman === 'kanit' ? kadranKanit : null });
    g.add(h);
    for (const a of cizgiGor) {
      const c = parca(kaydir(new THREE.BoxGeometry(r - 2.6, 0.55, 0.8), (r - 2.6) / 2 + 2.2, 0, 0), katman, { doluMat: katman === 'kanit' ? kadranKanit : null });
      c.rotation.z = gor(a); g.add(c);
    }
    g.position.set(merkez[0], merkez[1], levhaZ);
    g.userData = { katman, ayarla: (o) => g.children.forEach((c) => c.userData.ayarla(o)) };
    kaydet(ad, g, 'arka');
  }
  yardimciKadran('oyunKadrani', KONUM.o, 11.2, [8, 98, 188, 278].map((a) => a * D2R), 'kanit');   // dört bölüm, 8° eğik
  yardimciKadran('exeKadrani', KONUM.i, 10.2, [60, -60, 180].map((a) => a * D2R), 'kanit');       // saat 1, 5, 9

  // ibreler (arka). Her ibre kendi grubunda z ekseninde döner.
  const ibre = (ad, merkez, boy, en, katman, z) => {
    const g = new THREE.Group();
    const p = parca(kaydir(okGeo(boy, en), boy / 2 - 1, 0, 0), katman, { doluMat: katman === 'kanit' ? pimMat : null });
    g.add(p); g.position.set(merkez[0], merkez[1], z);
    g.userData = { katman, ayarla: (o) => p.userData.ayarla(o), govde: p };
    return kaydet(ad, g, z < 0 ? 'arka' : 'on');
  };
  const ibreZ = levhaZ - 1.8;
  const metIbre = new THREE.Group(); metIbre.position.set(KONUM.n[0], KONUM.n[1], ibreZ);
  const metKol = parca(kaydir(new THREE.BoxGeometry(70, 1.5, 0.9), 35, 0, 0), 'kurgu');
  const metSur = parca(new THREE.BoxGeometry(5.2, 3.6, 2.2), 'kanit', { doluMat: pimMat });          // 2006: B parçasında pimli sürgü
  metIbre.add(metKol, metSur);
  metIbre.userData = { katman: 'kanit', surgu: metSur, ayarla: (o) => { metKol.userData.ayarla(o); metSur.userData.ayarla(o); } };
  kaydet('metonikIbre', metIbre, 'arka');
  const sarIbre = new THREE.Group(); sarIbre.position.set(KONUM.g[0], KONUM.g[1], ibreZ);
  const sarKol = parca(kaydir(new THREE.BoxGeometry(69, 1.5, 0.9), 34.5, 0, 0), 'kurgu');
  const sarSur = parca(new THREE.BoxGeometry(5.2, 3.6, 2.2), 'kurgu');
  sarIbre.add(sarKol, sarSur);
  sarIbre.userData = { katman: 'kurgu', surgu: sarSur, ayarla: (o) => { sarKol.userData.ayarla(o); sarSur.userData.ayarla(o); } };
  kaydet('sarosIbre', sarIbre, 'arka');
  ibre('oyunIbre', KONUM.o, 9.4, 0.7, 'kurgu', ibreZ);
  ibre('exeIbre', KONUM.i, 8.6, 0.7, 'kurgu', ibreZ);

  // ------------------------------------------------------------ ön yüz: iki halka, Güneş ve Ay ibreleri
  const tikGeo = new THREE.BoxGeometry(1, 0.16, 0.35);
  function halkaKur(ad, r0, r1, bolum, uzunHer, kanitMerkez) {
    const kanit = [], kurgu = [];
    const sinir = Array.from({ length: Math.ceil(bolum / uzunHer) }, (_, i) => i * uzunHer * TAU / bolum);   // ay / burç sınırları
    const mod = (a) => ((a % TAU) + TAU) % TAU;
    const kesim = [mod(kanitMerkez - 45 * D2R), mod(kanitMerkez + 45 * D2R)];
    const hepsi = [...sinir.map((a) => [a, true]), ...kesim.map((a) => [a, false])].sort((x, y) => x[0] - y[0]);
    hepsi.forEach(([b0, bos0], i) => {
      const [sonraki, bos1] = hepsi[(i + 1) % hepsi.length];
      const b1 = i + 1 < hepsi.length ? sonraki : sonraki + TAU;
      const a0 = b0 + (bos0 ? 0.004 : 0), a1 = b1 - (bos1 ? 0.004 : 0), orta = (a0 + a1) / 2;
      if (a1 - a0 < 0.003) return;
      const fark = Math.atan2(Math.sin(orta - kanitMerkez), Math.cos(orta - kanitMerkez));
      (Math.abs(fark) < 45 * D2R ? kanit : kurgu).push(yerinde(yayDilimi(r0, r1, a0, a1, Math.max(3, Math.ceil((a1 - a0) / 0.03))), 1.1, 0, 0.1));
    });
    for (const [liste, katman, son] of [[kanit, 'kanit', 'k'], [kurgu, 'kurgu', 'r']]) {
      const p = parca(mergeGeometries(liste), katman, { aci: 50, doluMat: katman === 'kanit' ? kadranKanit : null });
      p.position.z = ON_Z;
      kaydet(`${ad}_${son}`, p, 'on');
    }
    const tikMat = new THREE.MeshBasicMaterial({ color: 0x2a1a0a, transparent: true });
    const tik = new THREE.InstancedMesh(tikGeo, tikMat, bolum);
    const q = new THREE.Quaternion(), olcek = new THREE.Vector3(), M = new THREE.Matrix4();
    for (let i = 0; i < bolum; i++) {
      const a = i * TAU / bolum, uz = i % uzunHer === 0 ? r1 - r0 : (r1 - r0) * 0.3;
      q.setFromAxisAngle(V(0, 0, 1), a);
      M.compose(V((r0 + uz / 2) * Math.cos(a), (r0 + uz / 2) * Math.sin(a), ON_Z + 0.65), q, olcek.set(uz, 1, 1));
      tik.setMatrixAt(i, M);
    }
    const g = new THREE.Group(); g.add(tik);
    g.userData = { katman: null, ayarla: ({ opaklik = 1 } = {}) => { g.visible = opaklik > 0.004; tikMat.opacity = opaklik * 0.8; } };
    kaydet(ad + '_cizgi', g, 'on');
  }
  halkaKur('zodyak', 64.5, 72.6, 360, 30, -35 * D2R);       // Jones 2020: yaklaşık çeyreği korunmuş (C parçası)
  halkaKur('misir', 73.6, 82.5, 365, 30, -35 * D2R);        // Mısır takvimi halkası, 365 gün (geleneksel okuma)
  const delikler = new THREE.Group();
  {
    const dg = new THREE.SphereGeometry(0.55, 10, 8);
    const mat = new THREE.MeshBasicMaterial({ color: 0xfff0cf, transparent: true });
    const n = 81;                                            // Budiselic 2020 / Woan 2024: ölçülen 81 delik
    const im = new THREE.InstancedMesh(dg, mat, n);
    const M = new THREE.Matrix4();
    for (let i = 0; i < n; i++) { const a = -77 * D2R + i * TAU / 355; im.setMatrixAt(i, M.makeTranslation(77.4 * Math.cos(a), 77.4 * Math.sin(a), ON_Z + 1.5)); }
    delikler.add(im);
    delikler.userData = { katman: 'kanit', ayarla: ({ opaklik = 1 } = {}) => { delikler.visible = opaklik > 0.004; mat.opacity = opaklik; } };
  }
  kaydet('delikler', delikler, 'on');
  const onLevha = parca(levhaGeo([[-85, -85], [85, -85], [85, 85], [-85, 85]], [daire(83.4, 128).reverse()], 1.0), 'kurgu');
  onLevha.position.z = ON_Z - 0.6; kaydet('onLevha', onLevha, 'on');

  ibre('gunesIbre', KONUM.b, 62, 1.0, 'kurgu', ON_Z + 3.2);
  const ayIbre = ibre('ayIbre', KONUM.b, 55, 1.15, 'kurgu', ON_Z + 4.8);
  const PENCERE = [9.5 * Math.cos(60 * D2R), 9.5 * Math.sin(60 * D2R)];
  const ayTutucu = new THREE.Group(); ayTutucu.position.set(PENCERE[0], PENCERE[1], -0.6); ayTutucu.rotation.z = 60 * D2R;
  const ayTop = new THREE.Group(); ayTutucu.add(ayTop);                       // yerel x = yarıçap yönü
  const ayYuva = parca(levhaGeo(daire(15, 72), [daire(4.3, 32).map(([x, y]) => [x + PENCERE[0], y + PENCERE[1]]).reverse(), daire(3.0, 32).reverse()], 1.0), 'kanit', { doluMat: kadranKanit });
  ayYuva.position.z = -1.2; ayIbre.add(ayYuva);                               // Jones 2020: korunmuş, yerinden oynamış yuva
  const yari = (renk, a) => new THREE.Mesh(new THREE.SphereGeometry(3.6, 24, 18, a, Math.PI), new THREE.MeshStandardMaterial({ color: renk, roughness: 0.5, transparent: true }));
  const ak = yari(0xf4ead2, 0), kara = yari(0x15110d, Math.PI);
  ayTop.add(ak, kara); ayIbre.add(ayTutucu);
  const ayAyar = ayIbre.userData.ayarla;
  ayIbre.userData.ayarla = (o) => { ayAyar(o); ayYuva.userData.ayarla({ ...o, vurgu: 0 }); ayTop.visible = (o.opaklik ?? 1) > 0.05; ak.material.opacity = kara.material.opacity = o.opaklik ?? 1; };
  ayIbre.userData.top = ayTop;

  // ------------------------------------------------------------ gezegen önerisi (Freeth ve ark. 2021): tahmin
  const halkaR = { mercury: 21, venus: 28, sun: 35, mars: 42, jupiter: 49, saturn: 56, date: 61.5 };
  const topRenk = { mercury: 0x5fd0c8, venus: 0x5f8dff, sun: 0xffd34a, mars: 0xff6a4a, jupiter: 0xf0f0f0, saturn: 0xcab27a, date: 0xf2e6c9 };
  for (const [ad, r] of Object.entries(halkaR)) {
    const g = new THREE.Group();
    const h = kesikCember(r, 2.2);
    const topMat = new THREE.MeshStandardMaterial({ color: topRenk[ad], emissive: topRenk[ad], emissiveIntensity: 0.35, roughness: 0.4, transparent: true });
    const top = new THREE.Mesh(new THREE.SphereGeometry(ad === 'sun' ? 2.9 : 2.2, 20, 14), topMat);
    const don = new THREE.Group(); top.position.set(r, 0, 1.6); top.visible = ad !== 'date'; don.add(top); g.add(h, don);
    g.position.z = ON_Z + 2.0;
    g.userData = { katman: 'tahmin', r, don, ayarla: (o) => { g.visible = (o.opaklik ?? 1) > 0.004; h.userData.ayarla(o); topMat.opacity = o.opaklik ?? 1; } };
    kaydet('halka_' + ad, g, 'gezegen');
  }
  // b1 üzerindeki Venüs ve Merkür dişli dizileri (2021 Şekil 3e: 51~44+34~26~63 ve 51~72+89~40~20)
  const diziler = [
    { ad: 'venus', m: 0.45, yon: 180 * D2R, d2: 0, d3: -87 * D2R, z: [51, 44, 34, 26, 63], z0: 5.2 },
    { ad: 'mercury', m: 0.40, yon: 0, d2: 60 * D2R, d3: 0, z: [51, 72, 89, 40, 20], z0: 8.0 },
  ];
  const gezDisli = [];
  for (const d of diziler) {
    const [z1, z2, z3, z4, z5] = d.z, u = (a) => [Math.cos(a), Math.sin(a)];
    const p0 = [0, 0];
    const p2 = u(d.yon).map((v) => v * d.m * (z1 + z2) / 2);
    const y2 = d.yon + d.d2; const p4 = [p2[0] + u(y2)[0] * d.m * (z3 + z4) / 2, p2[1] + u(y2)[1] * d.m * (z3 + z4) / 2];
    const y3 = d.yon + d.d3; const p5 = [p4[0] + u(y3)[0] * d.m * (z4 + z5) / 2, p4[1] + u(y3)[1] * d.m * (z4 + z5) / 2];
    const yer = [p0, p2, p2, p4, p5], katz = [0, 0, 1, 1, 1];
    d.z.forEach((z, i) => {
      const lone = d.ad === 'venus' && i === 4;                 // D parçasındaki 63 dişli (korunmuş) = r1
      if (lone) return;
      const p = parca(disliGeo(z, d.m, 1.0, { delik: 1.2, pah: 0 }), 'tahmin', { aci: 70, kesikOlcek: 1.6 });
      p.position.set(yer[i][0], yer[i][1], d.z0 + katz[i] * 1.4);
      gruplar.gezegen.add(p);
      parcalar.set(`gz_${d.ad}_${i}`, { o: p, grup: 'gezegen' });
      gezDisli.push({ o: p, d, i, yer: yer[i], merkez: yer });
    });
    if (d.ad === 'venus') gezDisli.push({ o: null, d, i: 4, yer: p5, merkez: yer, lone: true });
  }
  {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x5f9c86, emissive: 0x1d3d33, roughness: 0.55, transparent: true });
    const kubbe = new THREE.Mesh(new THREE.SphereGeometry(2.9, 28, 14, 0, TAU, 0, Math.PI / 2), mat); kubbe.rotation.x = Math.PI / 2;
    const cevre = kesikCember(3.6, 2.0); g.add(kubbe, cevre); g.position.z = ON_Z + 5.6;
    g.userData = { katman: 'tahmin', ayarla: (o) => { g.visible = (o.opaklik ?? 1) > 0.004; mat.opacity = o.opaklik ?? 1; cevre.userData.ayarla(o); } };
    kaydet('yerKure', g, 'gezegen');
  }
  const dairePlaka = kesikCember(53, 3.0); dairePlaka.position.z = 12.5;
  kaydet('dairePlaka', dairePlaka, 'gezegen');
  // b1 direkleri (ISAW 4 §2.7: korunan 1 uzun + 2 kısa; Freeth 2021: özgünde 4 uzun + 4 kısa). Açılar şematik, b1'e göre.
  const direkler = [];
  for (const [ad, derece, boy, katman] of [['direk_0', 45, 13, 'kanit'], ['direk_1', 14, 8, 'kanit'], ['direk_2', -16, 8, 'kanit'],
    ['direkR_0', 135, 13, 'kurgu'], ['direkR_1', 225, 13, 'kurgu'], ['direkR_2', 315, 13, 'kurgu'], ['direkR_3', 164, 8, 'kurgu'], ['direkR_4', 196, 8, 'kurgu']]) {
    const p = parca(new THREE.BoxGeometry(3.4, 3.4, boy), katman, katman === 'kanit' ? { doluMat: koyuBronz } : {});
    kaydet(ad, p, 'gezegen');
    direkler.push({ o: p, a: derece * D2R, boy });
  }

  // ------------------------------------------------------------ kutu (ölçü: yaklaşık 31,5 × 19 × 10 cm, belirsiz)
  const kutu = parca(new THREE.BoxGeometry(190, 315, 100), 'kurgu');
  kutu.position.z = -9; kutu.userData.yuz.visible = false;
  kaydet('kutu', kutu, 'kutu');

  // ------------------------------------------------------------ güncelleme
  const _ = {};
  function hizlar(yil, dyil) {
    const a = coz(yil), b = coz(yil - dyil);
    const w = {};
    for (const g of Object.keys(disliler)) w[g] = Math.abs(a.disli[g] - b.disli[g]);       // kare başına radyan
    return w;
  }
  _.guncelle = function ({ yil, dyil = 0, patlat = 0, ayir = 0 }) {
    const s = coz(yil);
    const w = dyil ? hizlar(yil, dyil) : {};
    const zs = (z) => (z < 0 ? z * (1 + patlat * 2.6) : z);
    const bul = {};
    for (const [ad, d] of Object.entries(disliler)) {
      const o = parcalar.get(ad).o, [x, y] = s.konum(d.mil);
      o.position.set(x, y, zs(zKatman(KATMAN[ad])) - (ad === 'k2' || ad === 'e6' ? ayir : 0));
      o.rotation.z = s.disli[ad];
      const dis = (w[ad] || 0) * d.z / TAU;                    // kare başına geçen diş
      bul[ad] = Math.min(1, Math.max(0, (dis - 0.42) / 0.35));
    }
    for (const [ad, p] of parcalar) {
      if (!ad.startsWith('mil_') || !p.o.userData.z) continue;
      const [z0, z1] = p.o.userData.z, a = zs(z0), b = z1 > 0 ? z1 : zs(z1);
      p.o.position.z = (a + b) / 2;
      p.o.scale.z = (b - a) / (z1 - z0);
    }
    saplama.children.forEach((c) => { c.position.z = (zs(zKatman(6)) + zs(zKatman(7))) / 2; c.scale.z = 1 + patlat * 2.6; });
    // pim-yuva
    const k1 = s.konum('k1'), k2 = s.konum('k2'), z7 = zs(zKatman(7)), z8 = zs(zKatman(8)) - ayir;
    const pa = s.disli.k1 + PIM.aci;
    pim.position.set(k1[0] + PIM.R * Math.cos(pa), k1[1] + PIM.R * Math.sin(pa), (z7 + z8) / 2 - 0.9);
    pim.scale.z = (Math.abs(z7 - z8) + 1.9) / 4.4;
    parcalar.get('mil_k1').o.position.set(k1[0], k1[1], z7);
    parcalar.get('mil_k2').o.position.set(k2[0], k2[1], z8 - 0.4);
    // giriş
    const girisA = -s.mil.b * disliler.b1.z / EK.a1.z;
    a1.position.set(b1r + 0.6, 0, -a1r + 0.8); a1.rotation.set(0, Math.PI / 2, 0); a1.rotateZ(girisA);
    girisKol.userData.don.rotation.x = girisA;
    // arka ibreler
    const nA = s.mil.n - coz(0).mil.n, sMet = ((nA / TAU) % 5 + 5) % 5;
    metIbre.rotation.z = -Math.PI / 2 + nA;
    metIbre.userData.surgu.position.x = META.r0 + META.adim * sMet + (META.adim - 0.9) / 2;
    const gA = s.mil.g - coz(0).mil.g, sSar = ((gA / TAU) % 4 + 4) % 4;
    sarIbre.rotation.z = Math.PI / 2 + gA;
    sarIbre.userData.surgu.position.x = SAR.r0 + SAR.adim * sSar + (SAR.adim - 0.9) / 2;
    parcalar.get('oyunIbre').o.rotation.z = -Math.PI / 2 + (s.mil.o - coz(0).mil.o);
    parcalar.get('exeIbre').o.rotation.z = gor(60 * D2R) + (s.mil.i - coz(0).mil.i);
    // ön ibreler
    const gunes = s.mil.b, ay = s.mil.b3 - coz(0).mil.b3;
    parcalar.get('gunesIbre').o.rotation.z = Math.PI / 2 + gunes;
    ayIbre.rotation.z = Math.PI / 2 + ay;
    ayTop.rotation.x = ay - gunes + Math.PI;                    // üst üste: siyah (yeni ay), karşıt: beyaz (Freeth 2021)
    // gezegen halkaları (öneri) ve dizileri
    for (const ad of Object.keys(halkaR)) {
      const tur = ad === 'sun' || ad === 'date' ? yil : gezegenTuru(ad, yil);
      parcalar.get('halka_' + ad).o.userData.don.rotation.z = Math.PI / 2 - TAU * tur;
    }
    for (const d of direkler) { const a = d.a + s.disli.b1; d.o.position.set(58 * Math.cos(a), 58 * Math.sin(a), 1.6 + d.boy / 2); d.o.rotation.z = a; }
    const tb = s.mil.b;
    for (const gd of gezDisli) {
      const [z1, z2, z3, z4, z5] = gd.d.z;
      const r2 = (z1 / z2) * tb;                                // taşıyıcıya (b1) göre
      const r4 = -(z3 / z4) * r2, r5 = -(z4 / z5) * r4;
      const goreli = [-tb, r2, r2, r4, r5][gd.i];
      const cerceve = s.disli.b1, c = Math.cos(cerceve), sn = Math.sin(cerceve), [px, py] = gd.yer;
      const x = px * c - py * sn, y = px * sn + py * c;
      const o = gd.lone ? parcalar.get('r1').o : gd.o;
      if (gd.lone) { _.r1Yer = [x, y, gd.d.z0 + 1.4]; _.r1Aci = tb + goreli; continue; }
      o.position.set(x, y, gd.d.z0 + (gd.i >= 2 ? 1.4 : 0));
      o.rotation.z = tb + goreli;
    }
    const r1 = parcalar.get('r1').o;
    r1.position.set(..._.r1Yer); r1.rotation.z = _.r1Aci;
    return { s, bul };
  };
  // 30 korunmuş dişli, masaya dizilmiş (Fragman sergisi)
  const sergi = grup('sergi');
  const siraAdlari = [...A_PARCASI, 'o1', 'q1', 'r1'];
  const sergiParca = new Map();
  siraAdlari.forEach((ad) => {
    const d = disliler[ad] || EK[ad];
    const o = disliKur(ad, d); sergi.add(o); sergiParca.set(ad, o);
  });
  _.sergi = sergiParca; _.sergiSira = siraAdlari;
  _.parcalar = parcalar;
  _.gruplar = gruplar;
  _.META = META; _.SAR = SAR;
  return _;
}
