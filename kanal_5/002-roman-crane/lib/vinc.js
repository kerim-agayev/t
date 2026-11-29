// Yeniden kurgu vinç: Vitruvius 10.2'deki parçalar + Haterii kabartmasının Coulton okumasındaki oranlar.
// Bütün hareket mekanik.js'den gelir: aks açısı = sarılan halat / etkin yarıçap.
import * as THREE from 'three';
import * as M from './mekanik.js';
import { V, mat, ekle, kutu, sil, cubuk, kiris, aralik, grup, halat, figur } from './yapi.js';

const CIKRIK = M.CIKRIK;
const IRGAT = { x: 1.85, z: -5.6 };
const TAMBUR = { x: 1.85, r: 0.95 };
const SARIM = 0.052;

function makaraCarki(ust, m, mDemir) {
  const g = new THREE.Group();
  ust.add(g);
  const rm = M.ARA / 2;
  sil(g, rm - 0.022, 0.07, m, { eksen: 'z' });
  for (const z of [-0.042, 0.042]) sil(g, rm + 0.012, 0.014, m, { z, eksen: 'z' });
  sil(g, 0.022, 0.17, mDemir, { eksen: 'z' });
  kutu(g, rm * 1.5, 0.018, 0.016, mDemir, { z: 0.052 });
  return g;
}

export function vincKur(ust) {
  const kok = new THREE.Group();
  ust.add(kok);
  const P = {};                                                       // adlı parçalar
  const G = (ad, o) => (P[ad] = grup(kok, o));

  // ---------------- iki kereste ve tepe cıvatası
  { const g = G('kereste'), m = mat('ahsap');
    for (const s of [-1, 1]) kiris(g, V(s * M.AYAK.x, 0, M.AYAK.z), V(s * 0.02, M.TEPE.y + 0.25, M.TEPE.z + 0.06), M.AYAK.en, M.AYAK.en, m);
    sil(g, 0.07, 0.62, mat('demir'), { y: M.TEPE.y, z: M.TEPE.z, eksen: 'x' });
    for (const s of [-1, 1]) kutu(g, 0.55, 0.14, 0.5, mat('ahsapK'), { x: s * M.AYAK.x, y: 0.07, z: M.AYAK.z }); }
  // ---------------- gergi halatları ve kazıklar
  { const g = G('gergi', { dus: 0.4 }), m = mat('ahsapK');
    const tepe = V(0, M.TEPE.y + 0.2, M.TEPE.z);
    for (const s of [-1, 1]) {
      const arka = V(s * 3.4, 0.35, -8.2), on = V(s * 3.2, 0.3, 8.6);
      kiris(g, V(arka.x, -0.15, arka.z + 0.3), V(arka.x, 0.6, arka.z - 0.15), 0.18, 0.18, m);
      kiris(g, V(on.x, -0.15, on.z - 0.3), V(on.x, 0.55, on.z + 0.15), 0.18, 0.18, m);
      const sarkik = [];
      for (let i = 0; i <= 14; i++) { const k = i / 14, p = tepe.clone().lerp(on, k); p.y -= Math.sin(Math.PI * k) * 1.1; sarkik.push(p); }
      halat(g, { r: 0.022, adet: 100, adim: 0.2 }).ciz([arka, V(s * 0.12, tepe.y, tepe.z)]);      // arka gergi gergin
      halat(g, { r: 0.022, adet: 100, adim: 0.2 }).ciz(sarkik);                                   // ön gergi gevşek (Vitruvius 10.2.3)
    } }
  // ---------------- üst blok
  const ustMak = [];
  { const g = G('ustBlok'), m = mat('ahsapK'), md = mat('demir');
    const yb = M.UST.y + 0.2;
    const govde = kutu(g, 1.0, 0.13, 0.22, m, { x: M.TAS.x, y: yb, z: M.UST.z });
    const yan = [kutu(g, 0.06, 0.34, 0.2, m, { y: M.UST.y + 0.03, z: M.UST.z }), kutu(g, 0.06, 0.34, 0.2, m, { y: M.UST.y + 0.03, z: M.UST.z })];
    cubuk(g, V(0, M.TEPE.y, M.TEPE.z + 0.05), V(M.TAS.x, yb + 0.05, M.UST.z), 0.05, mat('ip'));
    for (let i = 0; i < 3; i++) ustMak.push(makaraCarki(g, mat('ahsap'), md));
    P.ustBlok.userData.genislet = (n) => { const w = n * M.ARA + 0.16; govde.scale.x = w; yan[0].position.x = M.TAS.x - w / 2; yan[1].position.x = M.TAS.x + w / 2; }; }
  // ---------------- alt blok (taşla birlikte yükselir)
  const altMak = [];
  const alt = new THREE.Group(); kok.add(alt);
  { const g = (P.altBlok = grup(alt)), m = mat('ahsapK'), md = mat('demir');
    const govde = kutu(g, 1.0, 0.12, 0.22, m, { x: M.TAS.x, y: -0.2, z: M.UST.z });
    for (let i = 0; i < 2; i++) altMak.push(makaraCarki(g, mat('ahsap'), md));
    sil(g, 0.035, 0.12, md, { x: M.TAS.x, y: -0.31, z: M.UST.z });
    P.altBlok.userData.genislet = (n) => { govde.scale.x = n * M.ARA + 0.1; }; }
  // ---------------- demir maşa
  const masa = new THREE.Group(); kok.add(masa);
  const maMat = mat('demir');
  const maParca = (() => { const g = (P.masa = grup(masa)); const l = []; for (let i = 0; i < 4; i++) l.push(ekle(g, new THREE.CylinderGeometry(0.028, 0.028, 1, 8), maMat)); l.push(ekle(g, new THREE.TorusGeometry(0.06, 0.02, 8, 20), maMat)); return l; })();
  // ---------------- taş (kenarı a, kg = 2750 a³)
  const tas = new THREE.Group(); kok.add(tas);
  { const g = (P.tas = grup(tas, { dus: 0 }));
    kutu(g, 1, 1, 1, mat('mermer'), { y: 0.5 });
    for (const s of [-1, 1]) kutu(g, 0.012, 0.09, 0.09, mat('koyu'), { x: s * 0.502, y: 0.8 }); }
  // ---------------- aks, yataklar, dış destek (çark kipi)
  const aksK = new THREE.Group(); kok.add(aksK);                       // yüksekliği kipe göre
  const aksD = new THREE.Group(); aksK.add(aksD);                      // dönen kısım
  const sarili = [];
  { const g = (P.aks = grup(aksK, { dus: 0 })); g.add(aksD);
    const m = mat('ahsap'), md = mat('demir');
    const boru = sil(aksD, M.AKS_R, 1, m, { eksen: 'x' });
    const bantlar = [];
    for (let i = 0; i < 5; i++) bantlar.push(sil(aksD, M.AKS_R + 0.012, 0.07, md, { eksen: 'x' }));
    const isaret = kutu(aksD, 0.02, 0.05, 0.05, md, {});
    const yatak = [-1, 1].map((s) => kutu(g, 0.3, 0.34, 0.46, mat('ahsapK'), {}));
    P.aks.userData.boy = (x0, x1, yb) => {
      boru.scale.y = x1 - x0; boru.position.x = (x0 + x1) / 2;
      const bx = [x0 + 0.06, -0.55, 0.62, 1.25, x1 - 0.06]; bantlar.forEach((b, i) => { b.position.x = Math.min(x1, bx[i]); });
      isaret.position.set(x0 - 0.005, 0.1, 0);
      const lx = M.AYAK.x * (1 - yb / M.TEPE.y);
      yatak[0].position.set(-lx, -0.0, 0); yatak[1].position.set(lx, 0, 0);
    }; }
  // halat sarımı (tambur üstünde helis)
  const helisKur = (eksen) => {
    const [z, y] = M.teget(eksen);
    const a0 = Math.atan2(y - eksen.y, z - eksen.z), tur = 16, N = tur * 36, pts = [];
    for (let i = 0; i <= N; i++) { const k = i / 36, a = a0 - Math.PI * 2 * k; pts.push(V(-SARIM * k, M.r * Math.sin(a), M.r * Math.cos(a))); }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), N, M.HALAT_R, 6, false);
    const o = ekle(aksD, geo, mat('ip'), {});
    return { o, N, teget: [z, y] };
  };
  const helis = { cark: helisKur(M.AKS), cikrik: helisKur(CIKRIK) };
  const destek = G('destek', { dus: 0 });
  { const m = mat('ahsapK'); const x = M.AKS.x1 - 0.12;
    kiris(destek, V(x, 0, M.AKS.z + 0.04), V(x, M.AKS.y - 0.12, M.AKS.z), 0.17, 0.17, m);
    kutu(destek, 0.3, 0.2, 0.46, m, { x, y: M.AKS.y - 0.1, z: M.AKS.z });
    kutu(destek, 0.55, 0.14, 0.9, m, { x, y: 0.07, z: M.AKS.z }); }
  // ---------------- el çubukları (çıkrık)
  const kolUc = [];
  { const g = (P.kollar = grup(aksD, { dus: 0 })), m = mat('ahsap');
    for (const x of [-1.5, 1.5]) for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + (x > 0 ? Math.PI / 4 : 0);
      cubuk(g, V(x, 0, 0), V(x, Math.sin(a) * 0.82, Math.cos(a) * 0.82), 0.035, m);
    }
    for (const x of [-1.5, 1.5]) sil(g, 0.13, 0.16, m, { x, eksen: 'x' }); }
  // ---------------- büyük çark
  const cark = new THREE.Group(); aksD.add(cark);
  { const g = (P.cark = grup(cark, { dus: 0 })); const m = mat('ahsap'), mk = mat('ahsapK');
    const halka = new THREE.Shape(); halka.absarc(0, 0, M.CARK.dis, 0, Math.PI * 2, false);
    const ic = new THREE.Path(); ic.absarc(0, 0, M.R + 0.02, 0, Math.PI * 2, true); halka.holes.push(ic);
    const hg = new THREE.ExtrudeGeometry(halka, { depth: 0.1, bevelEnabled: false, curveSegments: 72 });
    hg.rotateY(Math.PI / 2);
    for (const x of [-M.CARK.en / 2, M.CARK.en / 2 - 0.1]) ekle(g, hg, m, { x: M.CARK.x + x });
    const N = 24, boy = 2 * Math.PI * (M.R + 0.05) / N;     // az sayıda geniş tahta: hızlı dönüşte ters dönüyor görünmesin
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2;
      const t = kutu(g, M.CARK.en - 0.12, 0.05, boy * 0.88, i % 2 ? m : mk, { x: M.CARK.x, y: (M.R + 0.028) * Math.cos(a), z: (M.R + 0.028) * Math.sin(a) });
      t.rotation.x = a;
    }
    for (const x of [-M.CARK.en / 2 + 0.05, M.CARK.en / 2 - 0.05]) {
      const dis = x > 0, adet = dis ? 6 : 8;
      for (let i = 0; i < adet; i++) { const a = i / adet * Math.PI * 2 + 0.2; kiris(g, V(M.CARK.x + x, 0, 0), V(M.CARK.x + x, (M.R + 0.05) * Math.cos(a), (M.R + 0.05) * Math.sin(a)), dis ? 0.05 : 0.07, dis ? 0.065 : 0.1, mk); }
      sil(g, 0.34, 0.12, m, { x: M.CARK.x + x, eksen: 'x' });
    } }
  // ---------------- ırgat düzeni: aks üstünde büyük tambur + yerdeki ırgat
  const tambur = new THREE.Group(); aksD.add(tambur);
  { const g = (P.tambur = grup(tambur, { dus: 0 })), m = mat('ahsap');
    sil(g, TAMBUR.r, 0.5, m, { x: TAMBUR.x, eksen: 'x' }, 40);
    for (const s of [-1, 1]) sil(g, TAMBUR.r + 0.14, 0.07, mat('ahsapK'), { x: TAMBUR.x + s * 0.28, eksen: 'x' }, 40); }
  const irgat = G('irgat', { dus: 0 });
  const irgatD = new THREE.Group(); irgatD.position.set(IRGAT.x, 0, IRGAT.z); irgat.add(irgatD);
  const irgatHalat = halat(irgat, { r: 0.03, adet: 120, adim: 0.14 });
  { const m = mat('ahsap');
    sil(irgatD, 0.28, 1.7, m, { y: 0.85 });
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; cubuk(irgatD, V(0, 1.15, 0), V(Math.cos(a) * 1.7, 1.15, Math.sin(a) * 1.7), 0.05, m); }
    kutu(irgat, 1.4, 0.18, 1.4, mat('ahsapK'), { x: IRGAT.x, y: 0.09, z: IRGAT.z }); }
  const irgatAdam = [0, 1, 2, 3].map((i) => figur(irgat, i + 2));
  // ---------------- halat ve kişiler
  const ip = halat(kok, { r: M.HALAT_R, adet: 700, adim: 0.08 });
  const yuruyen = [7, 2, 0].map((r) => figur(kok, r));
  const cikrikAdam = [0, 1, 2, 3, 4].map((i) => figur(kok, i + 1));
  const yardimci = [0, 1, 2].map((i) => figur(kok, i + 4));

  const merkez = (n) => M.TAS.x - n * M.ARA / 2;

  function yuruyenKoy(f, x, aci, yol, adimB = 0.5) {
    const yz = (t, ic = 0) => V(0, M.AKS.y - (M.R - ic) * Math.cos(t), M.AKS.z - (M.R - ic) * Math.sin(t));
    const o = yz(aci);
    f.position.set(x, o.y, o.z); f.rotation.y = Math.PI;
    const ayak = [0, 1].map((i) => {
      const u = (((yol / (2 * adimB) + i * 0.5) % 1) + 1) % 1;
      const a = u < 0.5 ? adimB / 2 - u * 2 * adimB : -adimB / 2 + (u - 0.5) * 2 * adimB;
      const p = yz(aci + a / M.R, 0.07 + (u < 0.5 ? 0 : Math.sin((u - 0.5) * 2 * Math.PI) * 0.14));
      return V(i ? -0.11 : 0.11, p.y - o.y, -(p.z - o.z));
    });
    const s = Math.sin(yol / adimB * Math.PI) * 0.18;
    f.poz({ ayak, kalca: V(0, 0.86, 0.02), egim: 0.1 + aci * 0.5, el: [V(0.31, 0.86, 0.16 - s), V(-0.31, 0.86, 0.16 + s)] });
  }

  const nokta = {};
  return {
    kok, P, nokta,
    /**
     * s: { kip: 'cikrik'|'tambur'|'cark', n, lift, a (taş kenarı), aci, yuruyen (kişi), cikrik (kişi), irgatKisi,
     *      yardimci, v: {ad: 0..1}, vur: {ad: 0..1}, solgun (vurgulanmayanlar), kol (yanan halat kolu sayısı) }
     */
    guncelle(s) {
      const kip = s.kip || 'cark', n = s.n || M.KOL, lift = s.lift || 0, a = s.a || 1;
      const eksen = kip === 'cikrik' ? CIKRIK : M.AKS;
      const sarilan = lift * n, aksAci = -sarilan / M.r;
      const v = s.v || {}, vur = s.vur || {};
      const solgunDeger = s.solgun || 0;
      aksK.position.set(0, eksen.y, eksen.z);
      aksD.rotation.x = aksAci;
      P.aks.userData.boy(kip === 'cikrik' ? -1.65 : M.AKS.x0, kip === 'cikrik' ? 1.65 : M.AKS.x1, eksen.y);
      const goster = { kereste: 1, gergi: 1, ustBlok: 1, altBlok: 1, masa: 1, tas: 1, aks: 1, destek: kip === 'cikrik' ? 0 : 1, kollar: kip === 'cikrik' ? 1 : 0, cark: kip === 'cark' ? 1 : 0, tambur: kip === 'tambur' ? 1 : 0, irgat: kip === 'tambur' ? 1 : 0 };
      for (const [ad, g] of Object.entries(P)) {
        const gv = goster[ad] ? (v[ad] ?? 1) : 0;
        g.userData.ayarla({ v: gv, vurgu: vur[ad] || 0, solgun: vur[ad] ? 0 : solgunDeger });
      }
      // makaralar
      const x0 = merkez(n), yAlt = lift + M.ALT_FARK + (a - 1);
      const t = M.takim(n, { x0, ara: M.ARA, yUst: M.UST.y, yAlt, yOlu: n % 2 ? yAlt - 0.2 : M.UST.y + 0.2 });
      const ustler = t.makaralar.filter((m) => m.ust), altlar = t.makaralar.filter((m) => !m.ust);
      ustMak.forEach((o, i) => { o.visible = i < ustler.length; if (ustler[i]) { o.position.set(ustler[i].x, ustler[i].y, M.UST.z); o.rotation.z = -sarilan / (M.ARA / 2) * (1 - i / 3); } });
      altMak.forEach((o, i) => { o.visible = i < altlar.length; if (altlar[i]) { o.position.set(altlar[i].x, 0, M.UST.z); o.rotation.z = sarilan / (M.ARA / 2) * (0.7 - i / 4); } });
      P.ustBlok.userData.genislet(n); P.altBlok.userData.genislet(n);
      alt.position.y = yAlt;
      tas.position.set(M.TAS.x, lift, M.TAS.z); tas.scale.setScalar(a);
      // maşa: alt bloktan taşın iki yan deliğine
      { const ust = V(M.TAS.x, yAlt - 0.38, M.UST.z), deligY = lift + 0.8 * a;
        maParca[4].position.set(M.TAS.x, yAlt - 0.37, M.UST.z);
        [-1, 1].forEach((k, i) => {
          const dirsek = V(M.TAS.x + k * (a / 2 + 0.13), lift + a + 0.07, M.TAS.z);
          const uc = V(M.TAS.x + k * (a / 2 + 0.12), deligY, M.TAS.z);
          aralik(maParca[i * 2], ust, dirsek); aralik(maParca[i * 2 + 1], dirsek, uc);
        });
        if (!maParca.uclar) maParca.uclar = [-1, 1].map(() => ekle(P.masa, new THREE.CylinderGeometry(0.028, 0.014, 1, 8), maMat));
        [-1, 1].forEach((k, i) => aralik(maParca.uclar[i], V(M.TAS.x + k * (a / 2 + 0.13), deligY, M.TAS.z), V(M.TAS.x + k * (a / 2 - 0.03), deligY, M.TAS.z))); }
      // halat sarımı ve serbest kol
      for (const [k, h] of Object.entries(helis)) h.o.visible = (k === 'cikrik') === (kip === 'cikrik') && (v.ip ?? 1) > 0.5;
      const h = helis[kip === 'cikrik' ? 'cikrik' : 'cark'];
      const tur = 0.6 + sarilan / (2 * Math.PI * M.r);
      h.o.position.x = t.serbestX + 0.6 * SARIM;
      h.o.geometry.setDrawRange(0, Math.min(h.N, Math.floor(tur * 36)) * 36);
      const pts = t.noktalar.map(([x, y]) => V(x, y, M.UST.z));
      const [z, y] = h.teget;
      pts.push(V(t.serbestX + (0.6 - tur) * SARIM, y, z));
      ip.im.visible = (v.ip ?? 1) > 0.004;
      const kol = s.kol ?? 0;
      if (ip.im.visible) {
        const yanan = (sm, i) => {
          const p = pts[i - 1], q = pts[i];
          if (Math.abs(p.x - q.x) > 0.01 || Math.abs(p.z - q.z) > 0.01) return 0;
          const k = Math.round((p.x - x0) / M.ARA);
          return k < n ? Math.max(0, Math.min(1, kol - k)) : 0;
        };
        const gorunen = (v.ip ?? 1) < 0.999 ? pts.slice(0, Math.max(2, Math.ceil(pts.length * v.ip))) : pts;
        ip.ciz(gorunen, { kayma: 0, boya: kol ? yanan : null, solgun: vur.ip || kol ? 0 : solgunDeger });
      }
      // ırgat halatı ve adamları
      if (kip === 'tambur') {
        const bas = V(TAMBUR.x, M.AKS.y + TAMBUR.r, M.AKS.z), son = V(IRGAT.x + 0.3, 1.45, IRGAT.z + 0.05);
        irgatHalat.ciz([bas, son], { kayma: -sarilan * TAMBUR.r / M.r });
        const donus = sarilan * (TAMBUR.r / M.r) / 0.28;
        irgatD.rotation.y = donus;
        irgatAdam.forEach((f, i) => {
          const q = i / 4 * Math.PI * 2 - donus + 0.28;
          f.visible = i < (s.irgatKisi ?? 4);
          f.position.set(IRGAT.x + Math.cos(q) * 1.5, 0, IRGAT.z + Math.sin(q) * 1.5);
          f.rotation.y = Math.atan2(Math.sin(q), -Math.cos(q));
          f.yuru(donus * 1.5 + i * 0.3, { egim: 0.28, el: [V(0.2, 1.15, 0.45), V(-0.2, 1.15, 0.45)] });
        });
      }
      // çarkta yürüyenler (aci: alt noktadan, radyan)
      const kisi = kip === 'cark' ? (s.yuruyen ?? 0) : 0;
      const aci = s.aci ?? 0.33, yol = (s.yol ?? lift * 60);
      yuruyen.forEach((f, i) => {
        f.visible = i < kisi;
        if (f.visible) yuruyenKoy(f, M.CARK.x + (kisi === 1 ? 0 : (i === 0 ? -0.27 : i === 1 ? 0.27 : 0)), aci + (i === 2 ? 0.3 : 0), yol + i * 0.27);
      });
      // çıkrık başındakiler: el çubuğu ucunda iter
      const ck = kip === 'cikrik' ? (s.cikrik ?? 0) : 0;
      cikrikAdam.forEach((f, i) => {
        f.visible = i < ck;
        if (!f.visible) return;
        if (i === 4) { f.position.set(-2.9, 0, -0.9); f.rotation.y = 1.25; f.poz({ egim: 0.02 }); return; }
        const sag = i >= 2, on = i % 2;
        const x = (sag ? 1 : -1) * (1.5 + 0.02), z = eksen.z + (on ? 0.95 : -0.95);
        f.position.set(x, 0, z); f.rotation.y = on ? Math.PI : 0;
        const d = Math.sin(sarilan * 2.2 + i * 1.7) * 0.16;
        f.poz({ egim: 0.3, kalca: V(0, 0.84, -0.04), ayak: [V(0.17, 0.05, 0.22), V(-0.17, 0.05, -0.3)], el: [V(0.12, 1.2 + d, 0.42), V(-0.12, 1.18 + d, 0.4)] });
      });
      // çarkın dışındaki yardımcılar (taşa yön veren)
      const ym = s.yardimci ?? 0;
      yardimci.forEach((f, i) => {
        f.visible = i < ym;
        if (!f.visible) return;
        const yer = [[-1.9, 3.2, 2.2], [1.1, 3.9, -2.7], [-2.6, 0.6, 1.2]][i];
        f.position.set(yer[0], 0, yer[1]); f.rotation.y = yer[2];
        f.poz({ el: [V(0.2, 1.25, 0.38), V(-0.2, 1.22, 0.38)], egim: 0.08 });
      });
      // etiket noktaları
      Object.assign(nokta, {
        kereste: V(-M.AYAK.x * 0.45, M.TEPE.y * 0.55, M.AYAK.z + (M.TEPE.z - M.AYAK.z) * 0.55),
        tepe: V(0, M.TEPE.y + 0.2, M.TEPE.z),
        gergi: V(-1.66, 3.15, 5.3),
        ayakAlt: V(-M.AYAK.x * 0.75, M.TEPE.y * 0.25, M.AYAK.z + (M.TEPE.z - M.AYAK.z) * 0.25),
        halatUst: V(x0, M.UST.y - 1.4, M.UST.z),
        ustBlok: V(M.TAS.x - n * M.ARA / 2, M.UST.y + 0.15, M.UST.z),
        altBlok: V(M.TAS.x - n * M.ARA / 2, yAlt - 0.1, M.UST.z),
        masa: V(M.TAS.x - a / 2 - 0.13, lift + a + 0.05, M.TAS.z),
        tas: V(M.TAS.x - a / 2, lift + a * 0.4, M.TAS.z + a / 2),
        tasUst: V(M.TAS.x, lift + a, M.TAS.z),
        cikrik: V(0.75, eksen.y + 0.12, eksen.z),
        kolu: V(1.5, eksen.y + Math.sin(Math.PI / 4 - aksAci) * 0.7, eksen.z + Math.cos(Math.PI / 4 - aksAci) * 0.7),
        aks: V(1.3, eksen.y, eksen.z),
        cark: V(M.CARK.x + 0.6, M.AKS.y + M.CARK.dis * 0.72, M.AKS.z - M.CARK.dis * 0.66),
        tambur: V(TAMBUR.x, M.AKS.y + TAMBUR.r, M.AKS.z),
        irgat: V(IRGAT.x, 1.75, IRGAT.z),
        yuruyen: V(M.CARK.x, M.AKS.y - M.R + 1.5, M.AKS.z - M.R * Math.sin(aci)),
        halatKol: V(x0, (M.UST.y + yAlt) / 2, M.UST.z),
        yardimci: V(-1.9, 1.75, 3.2),
      });
    },
  };
}
