// Zaman çizelgesi (zaman.json) + çekim listesi (cekimler.js) -> her kare t'nin saf fonksiyonu.
import { THREE, sahneKur, zamanlayici, clamp01, ease } from './stage.js';
import { arayuz } from './ui.js';
import { modelKur, A_PARCASI } from './model.js';
import { masaKur, yumruKur, parcalarKur, dersKur, simKur, vincKur, tahtaKur } from './ekler.js';
import { CEKIM, KAPAK } from './cekimler.js';
import { coz, disliler, KONUM, PIM, zKatman, KATMAN, ARKA_Z, ON_Z } from './duzenek.js';
import { TAU } from './kinematik.js';

const D2R = Math.PI / 180;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const yumusak = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const karis = (a, b, k) => a + (b - a) * k;

export async function baslat() {
  const zaman = await (await fetch('zaman.json', { cache: 'no-store' })).json();
  await document.fonts.ready;
  const st = sahneKur();
  st.renderer.localClippingEnabled = true;
  const { scene, camera } = st;
  const ui = arayuz({ camera });
  const model = modelKur(scene);
  const masa = masaKur(scene);
  const yumru = yumruKur(scene);
  const fragman = parcalarKur(scene);
  const ders = dersKur(scene);
  const sim = simKur(scene);
  const vinc = vincKur(scene);
  const vitrin = tahtaKur(scene);
  const arkaIsik = new THREE.DirectionalLight(0xffd2a0, 0);
  arkaIsik.position.set(300, 430, -420);
  scene.add(arkaIsik);

  // ---------------------------------------------------------- yardımcı çizimler
  const turuncu = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8c1f).multiplyScalar(1.7) });
  const beyaz = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2d8).multiplyScalar(1.4) });
  // l2 üzerinde diş sayma noktaları
  const l2o = model.parcalar.get('l2').o, l2 = disliler.l2;
  const sayNokta = new THREE.InstancedMesh(new THREE.SphereGeometry(0.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), l2.z);
  { const M = new THREE.Matrix4(), r = l2.m * (l2.z / 2 + 0.9); for (let i = 0; i < l2.z; i++) { const a = i * TAU / l2.z; sayNokta.setMatrixAt(i, M.makeTranslation(r * Math.cos(a), r * Math.sin(a), 1.2)); } }
  { const parlak = new THREE.Color(0xfff2d8).multiplyScalar(0.9), soluk = new THREE.Color(0x5f8fbd); for (let i = 0; i < l2.z; i++) sayNokta.setColorAt(i, i < 16 ? parlak : soluk); }
  l2o.add(sayNokta);
  // k eksen işaretleri
  const eksenler = new THREE.Group(); scene.add(eksenler);
  const eks = [beyaz, turuncu].map((m) => { const o = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), m); eksenler.add(o); return o; });
  // "en hızlı nokta" işareti
  const hizliIsaret = new THREE.Group(); scene.add(hizliIsaret);
  { const top = new THREE.Mesh(new THREE.SphereGeometry(3.4, 20, 14), turuncu); top.position.set(68.5, 0, 2.2); hizliIsaret.add(top);
    const yay = new THREE.Mesh(new THREE.RingGeometry(64.5, 72.6, 48, 1, -0.22, 0.44), new THREE.MeshBasicMaterial({ color: 0xff8c1f, transparent: true, opacity: 0.45, side: THREE.DoubleSide })); yay.position.z = 1.2; hizliIsaret.add(yay); }
  // hızlı dönen Ay ibresinin izi
  const iz = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x9fc4e6, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
  scene.add(iz);
  let izAci = null;

  // Ay'ın en hızlı olduğu başlangıç boylamı (bir anomalistik ay taranır)
  const sifir = coz(0);
  const ayBoylam = (y) => -(coz(y).mil.b3 - sifir.mil.b3) / TAU;
  const L0 = (() => { let en = -1, lam = 0; const P = 1 / (239 / 223 * 235 / 19); for (let i = 0; i < 3000; i++) { const y = i / 3000 * P, h = 1e-6, v = (ayBoylam(y + h) - ayBoylam(y - h)) / (2 * h); if (v > en) { en = v; lam = ayBoylam(y); } } return ((lam % 1) + 1) % 1; })();
  const hizAralik = [12.0, 15.09];

  // oyun ve exeligmos ibrelerinin gösterdiği açı (derece, 0..360)
  const kadranAci = (kadran, K) => {
    const a = kadran === 'oyun' ? 180 - (-90 + (K.mil.o - sifir.mil.o) / D2R) : 60 - (K.mil.i - sifir.mil.i) / D2R + 60;
    return ((a % 360) + 360) % 360;
  };
  /** {kadran, bas, enAz, hedef: [[p, açı]]} -> [[p, ilerlenen yıl]]; ibre hep ileri döner */
  function duraklar(d, yil0) {
    let hiz = kadranAci(d.kadran, coz(yil0 + 0.5)) - kadranAci(d.kadran, coz(yil0));
    hiz = ((((hiz + 180) % 360) + 360) % 360 - 180) / 0.5;                       // derece / yıl (işaretli)
    const tur = 360 / Math.abs(hiz), N = [[d.bas, 0]];
    let y = 0, onceki = null;
    for (const [p, hedef] of d.hedef) {
      if (hedef !== onceki) {
        let git = (hedef - kadranAci(d.kadran, coz(yil0 + y))) / hiz;
        git = ((git % tur) + tur) % tur;
        if (onceki === null) while (git < d.enAz) git += tur;
        y += git;
      }
      N.push([p, y]); onceki = hedef;
    }
    return N;
  }

  // ---------------------------------------------------------- çizelge
  const kapak = new URLSearchParams(location.search).get('kapak');
  if (kapak) CEKIM.Kapak = KAPAK[kapak];
  const C = kapak ? [{ id: 'Kapak', bas: 0, son: 1, ara: 0 }] : zaman.cumleler;
  const eksik = C.filter((c) => !CEKIM[c.id]).map((c) => c.id);
  if (eksik.length) console.error('çekimi olmayan cümle: ' + eksik.join(', '));
  const S = C.map((c, i) => ({ c, d: CEKIM[c.id] || CEKIM.Hook_0, t0: i === 0 ? 0 : c.bas - 0.12 }));
  S.forEach((s, i) => { s.t1 = i + 1 < S.length ? S[i + 1].t0 : zaman.sure; s.uzun = s.c.son - s.c.bas + (s.c.ara || 0); });
  // giriş (yıl) ve ders girişi birikimi
  let yilTop = 0.37, dersTop = 0, simTop = 0;
  for (const s of S) {
    s.yil0 = yilTop; s.ders0 = dersTop; s.sim0 = simTop;
    if (s.d.durak) s.durak = duraklar(s.d.durak, yilTop);
    yilTop += s.durak ? s.durak[s.durak.length - 1][1] : s.d.ilerle !== undefined ? s.d.ilerle : (s.d.hiz || 0) * (s.t1 - s.t0);
    if (s.d.ders) { const son = s.d.ders(baglam(s, s.t1, true)); dersTop = son.giris; }
    if (s.c.id === 'Debate_1') simTop = (s.t1 - s.t0);
  }
  function ilerlemeAl(s, t) {
    if (s.durak) {                                           // anahtar noktalar arasında yumuşak geçiş
      const p = clamp01((t - s.c.bas) / (s.c.son - s.c.bas)), N = s.durak;
      if (p <= N[0][0]) return 0;
      for (let i = 1; i < N.length; i++) if (p <= N[i][0]) { const x = (p - N[i - 1][0]) / (N[i][0] - N[i - 1][0]); return N[i - 1][1] + (N[i][1] - N[i - 1][1]) * x * x * (3 - 2 * x); }
      return N[N.length - 1][1];
    }
    if (s.d.ilerle === undefined) return 0;
    const sure = s.c.son - s.c.bas, a = s.c.bas + (s.d.bas ?? 0.05) * sure, b = s.c.bas + (s.d.son ?? 0.95) * sure;
    const x = clamp01((t - a) / (b - a)), r = 0.18;           // yumuşak giriş-çıkışlı, ortası sabit hız
    const k = x < r ? x * x / (2 * r * (1 - r)) : x > 1 - r ? 1 - (1 - x) * (1 - x) / (2 * r * (1 - r)) : (x - r / 2) / (1 - r);
    return s.d.ilerle * k;
  }
  const sira = (t) => { let i = S.length - 1; while (i > 0 && t < S[i].t0) i--; return i; };
  function yilAl(t) {
    const s = S[sira(t)];
    return s.yil0 + (s.d.ilerle !== undefined || s.durak ? ilerlemeAl(s, t) : (s.d.hiz || 0) * (t - s.t0));
  }

  /** bir çekimin o anki bağlamı: ölçülen değerler ve bağlantı noktaları */
  function baglam(s, t, yalnizZaman = false) {
    const c = s.c, sure = c.son - c.bas;
    const b = {
      t, c, p: clamp01((t - c.bas) / sure), tk: Math.max(0, t - c.bas), uzun: s.uzun,
      once: Math.max(0, c.bas - s.t0), dersBas: s.ders0,
    };
    if (yalnizZaman) return b;
    const yil = s.yil0 + (s.d.ilerle !== undefined || s.durak ? ilerlemeAl(s, t) : (s.d.hiz || 0) * (t - s.t0));
    const K = coz(yil), P = model.parcalar;
    const dunya = (x, y, z) => V(x, y, z);
    const yer = (id) => P.get(id).o.getWorldPosition(V(0, 0, 0));
    Object.assign(b, {
      yil, K, ilerleme: ilerlemeAl(s, t),
      ayTur: (K.mil.e25 - coz(s.yil0).mil.e25) / TAU,
      k: K.konum('k1'),
      dunya, ders: dunya, yumruNokta: dunya,
      nokta: (id, o = [0, 0, 0], kay = null) => {
        if (id === 'ayIbre') return P.get(id).o.localToWorld(V(...o));
        const p = yer(id); return p.add(V(kay ? kay[0] : o[0], kay ? kay[1] : o[1], o[2]));
      },
      parcaMerkez: (id) => yer(id),
      kolNokta: () => P.get('kol').o.userData.don.children[1].getWorldPosition(V(0, 0, 0)),
      parcaKenar: (id, derece) => { const r = 0.9 * disliler[id].m * disliler[id].z / 2; return yer(id).add(V(r * Math.cos(derece * D2R), r * Math.sin(derece * D2R), 0.8)); },
      parcaYon: (id, r, a) => yer(id).add(V(r * Math.cos(a), r * Math.sin(a), -1)),
      yuvaNokta: (r) => { const p = yer('k2'), a = K.disli.k2 + PIM.aci; return p.add(V(r * Math.cos(a), r * Math.sin(a), -1.2)); },
      eksenNokta: (i) => { const p = yer(i ? 'k2' : 'k1'); p.z = yer('k2').z - 2.2; return p; },
      sergiNokta: (ad) => model.sergi.get(ad).getWorldPosition(V(0, 0, 0)),
      sarmalNokta: (eks, tur) => { const m = eks === 'n' ? model.META : model.SAR, a = (eks === 'n' ? -1 : 1) * Math.PI / 2 + TAU * tur, r = m.r0 + m.adim * tur + (m.adim - 0.9) / 2; return V(KONUM[eks][0] + r * Math.cos(a), KONUM[eks][1] + r * Math.sin(a), ARKA_Z - 2.4); },
      surguNokta: () => P.get('metonikIbre').o.userData.surgu.getWorldPosition(V(0, 0, 0)),
      oyunNokta: (g) => V(KONUM.o[0] + 7.6 * Math.cos(Math.PI - g * D2R), KONUM.o[1] + 7.6 * Math.sin(Math.PI - g * D2R), ARKA_Z - 2.2),
      exeNokta: (g) => V(KONUM.i[0] + 6.4 * Math.cos(Math.PI - g * D2R), KONUM.i[1] + 6.4 * Math.sin(Math.PI - g * D2R), ARKA_Z - 2.2),
      halkaNokta: (h) => P.get('halka_' + h).o.userData.don.children[0].getWorldPosition(V(0, 0, 0)),
      disUcu: () => { const A = KONUM.b, B = KONUM.l, a = Math.atan2(B[1] - A[1], B[0] - A[0]), r = disliler.b2.m * disliler.b2.z / 2; return V(A[0] + r * Math.cos(a - 0.12), A[1] + r * Math.sin(a - 0.12), zKatman(KATMAN.b2) + 1); },
      enHizliNokta: () => { const a = Math.PI / 2 - TAU * (L0 + 477 / 4237 * yil); return V(68.5 * Math.cos(a), 68.5 * Math.sin(a), ON_Z + 2.2); },
    });
    // oyun ve exeligmos ibrelerinin o an gösterdiği bölüm
    const gorOyun = kadranAci('oyun', K);
    b.oyunYil = Math.floor((((gorOyun - 278) % 360) + 360) % 360 / 90) + 1;
    const gorExe = kadranAci('exe', K);                                          // 0 = saat 5 çizgisi
    b.exeDilim = gorExe < 120 ? 0 : gorExe >= 240 ? 1 : 2;
    b.vur = typeof s.d.vur === 'function' ? s.d.vur(b) : (s.d.vur || []);
    b.hizGosterge = (e, x, y) => {
      const h = 1e-5, v = (ayBoylam(yil + h) - ayBoylam(yil - h)) / (2 * h), k = clamp01((v - hizAralik[0]) / (hizAralik[1] - hizAralik[0]));
      e.yazi('gos', `<div style="width:24vw"><div style="display:flex;justify-content:space-between;font-size:3vh"><span>slower</span><span>faster</span></div><div style="height:2.2vh;border:.25vh solid #bfe0ff;border-radius:2vh;margin-top:1vh;position:relative"><div style="position:absolute;top:-.8vh;left:calc(${(k * 100).toFixed(1)}% - 1.7vh);width:3.4vh;height:3.4vh;border-radius:50%;background:#ff8c1f"></div></div><div style="font-size:2.6vh;color:#cdbb9f;margin-top:1.4vh">computed from the gear model</div></div>`, { x, y, hiza: 'sol', sinif: 'not' });
    };
    b.farkGosterge = (e, x, y) => {
      const d = (K.disli.k2 - K.disli.k1) / D2R, f = ((d + 180) % 360 + 360) % 360 - 180;
      const ad = Math.abs(f) < 0.5 ? 'level' : f * -1 > 0 ? 'ahead' : 'behind';
      // k1'in dönüş yönü: Ay yönünde ilerlemek "ahead"
      const yon = Math.sign((coz(yil + 1e-4).disli.k1 - coz(yil + 1e-4).mil.e34) - (K.disli.k1 - K.mil.e34));
      const g = f * yon, etiket = Math.abs(g) < 0.5 ? 'level' : g > 0 ? 'ahead' : 'behind';
      void ad;
      e.yazi('fark', `<div style="font-size:3vh;color:#cdbb9f">partner wheel is</div><div style="font-family:Georgia;font-size:8vh;color:#ffb55c">${Math.abs(g).toFixed(1)}°</div><div style="font-family:Georgia;font-size:4.6vh">${etiket}</div>`, { x, y, hiza: 'sol', sinif: 'not' });
    };
    b.mesafeGosterge = (e, x, y) => {
      const pim = yer('pim'), m = [yer('k1'), yer('k2')].map((q) => Math.hypot(pim.x - q.x, pim.y - q.y));
      e.yazi('mes', `<div style="font-size:3vh;color:#cdbb9f">pin to pin-wheel center</div><div style="font-family:Georgia;font-size:5.4vh">${m[0].toFixed(1)} mm</div><div style="font-size:3vh;color:#cdbb9f;margin-top:2vh">pin to slot-wheel center</div><div style="font-family:Georgia;font-size:5.4vh;color:#ffb55c">${m[1].toFixed(1)} mm</div>`, { x, y: y + 0.06, sinif: 'not' });
    };
    return b;
  }

  // ---------------------------------------------------------- çekim durumu
  const MEKANIZMA = ['disli', 'mil', 'pimyuva', 'arka', 'on', 'kutu', 'giris', 'gezegen'];
  const DIS = ['yumru', 'parcalar', 'sergi', 'ders', 'kirik', 'sim', 'vinc'];
  const alan = (d) => { const g = d.g || {}; const x = DIS.find((k) => g[k] > 0.01); return x || (d.bos ? 'bos' : 'duzenek'); };
  function durum(s, b) {
    const d = s.d, g = d.g || {}, grup = {}, parca = new Map();
    for (const ad of [...MEKANIZMA, ...DIS]) grup[ad] = g[ad] || 0;
    const sol = !!d.sol, net = new Set(d.net || []);
    for (const [ad, q] of model.parcalar) {
      let o = grup[q.grup] ?? 0;
      if (d.p && d.p[ad] !== undefined) o *= d.p[ad];
      if (ad === 'onLevha') o *= 0.22;
      if (ad === 'arkaLevha') o *= 0.3;
      if (q.grup === 'gezegen') {
        if (d.gezegenYok && !ad.startsWith('direk_')) o = 0;
        if (ad.startsWith('direkR') && !d.halkaYok) o = 0;           // yeniden kurulan direkler yalnız halkasız çerçeve çekiminde
        if (d.halkaYok && (ad.startsWith('halka') || ad === 'dairePlaka' || ad === 'yerKure')) o = 0;
        if (d.gezDisliYok && (ad.startsWith('gz_') || ad === 'dairePlaka')) o = 0;
        if (ad === 'dairePlaka' && !d.plaka) o = 0;
        if (d.halkaSira && ad.startsWith('halka_')) { const n = ['mercury', 'venus', 'sun', 'mars', 'jupiter', 'saturn', 'date'].indexOf(ad.slice(6)); o *= yumusak((b.p - (0.78 + n * 0.028)) / 0.04); }
      }
      if (ad === 'r1') o = grup.gezegen > 0 && grup.disli > 0 && !d.gezegenYok && !d.gezDisliYok ? grup.disli : 0;   // r1'in yeri yalnız 2021 önerisinde belli
      if (ad === 'q1') o = 0;                                                      // Ay evresi dişlisi yalnız sergide
      if (ad === 'delikler' && !(b.vur.includes('delikler'))) o = 0;
      const vur = b.vur.includes(ad) ? 1 : 0;
      parca.set(ad, [o, vur, sol && !net.has(ad) && !vur ? 1 : 0]);
    }
    for (const [ad, q] of model.parcalar) {
      if (!ad.startsWith('mil_') || q.grup !== 'mil') continue;
      const a = ad.slice(4);
      let en = 0;
      for (const [g2, d2] of Object.entries(disliler)) {
        const e = d2.mil.startsWith('e') ? 'e' : d2.mil === 'b3' ? 'b' : d2.mil;
        if (e === a) en = Math.max(en, (parca.get(g2)?.[0] ?? 0) * (parca.get(g2)?.[2] ? 0.15 : 1));
      }
      parca.get(ad)[0] *= Math.min(1, en / Math.max(0.001, grup.disli || 1));
    }
    return {
      ayir: d.ayir || 0,
      grup, parca,
      patlat: typeof d.patlat === 'function' ? d.patlat(b) : (d.patlat || 0),
      tara: d.tara ? d.tara(b) : 0,
      yumruVur: d.yumruVur ? d.yumruVur(b) : 0,
      yumruKucuk: d.yumruKucuk ?? 1,
    };
  }
  const kamera = (s, b, t) => {
    const k = typeof s.d.cam === 'function' ? s.d.cam(b) : s.d.cam;
    return [k[0] + (s.d.sur || 0) * (t - s.t0), ...k.slice(1)];
  };

  function guncelle(t) {
    const i = sira(t), s = S[i], o = i > 0 ? S[i - 1] : null;
    const dyil = yilAl(t) - yilAl(Math.max(0, t - 1 / 30));
    const gec = o ? clamp01((t - s.t0) / 0.85) : 1;
    const patlatA = (q, bq) => (typeof q.d.patlat === 'function' ? q.d.patlat(bq) : (q.d.patlat || 0));
    // düzeneği önce konumlandır (bağlantı noktaları güncel olsun)
    const zb = baglam(s, t, true);
    const patSimdi = patlatA(s, zb), patOnce = o ? patlatA(o, baglam(o, s.t0, true)) : patSimdi;
    const alanDegisti = o && alan(o.d) !== alan(s.d);
    const patlat = alanDegisti ? patSimdi : karis(patOnce, patSimdi, yumusak(gec));
    const ayirSimdi = s.d.ayir || 0, ayirOnce = o ? o.d.ayir || 0 : ayirSimdi;
    const sonuc = model.guncelle({ yil: yilAl(t), dyil, patlat, ayir: karis(ayirOnce, ayirSimdi, yumusak(gec)) });
    scene.updateMatrixWorld();
    const b = baglam(s, t), d1 = durum(s, b);
    const bo = o ? baglam(o, s.t0) : null, d0 = o ? durum(o, bo) : d1;
    const giren = yumusak(clamp01(gec * 2 - 0.9) / 1.1 * 1.0), cikan = 1 - yumusak(clamp01(gec * 1.8));
    const ara = (a, z) => {                                      // görünürlük geçişi
      if (alanDegisti) return gec < 0.5 ? a * (1 - yumusak(gec * 2)) : z * yumusak(gec * 2 - 1);
      if (a > 0 && z === 0) return a * cikan;
      if (a === 0 && z > 0) return z * giren;
      return karis(a, z, yumusak(gec));
    };
    // mekanizma parçaları
    const katman = new Set();
    for (const [ad, q] of model.parcalar) {
      const A = d0.parca.get(ad), Z = d1.parca.get(ad), k = yumusak(gec);
      const op = ara(A[0], Z[0]);
      const vur = alanDegisti ? (gec < 0.5 ? A[1] : Z[1]) : karis(A[1], Z[1], k);
      const solgun = alanDegisti ? (gec < 0.5 ? A[2] : Z[2]) : karis(A[2], Z[2], k);
      let opak = op;
      if (ad === 'pim' || ad === 'mil_k1' || ad === 'mil_k2') opak *= 1 - (sonuc.bul.k1 || 0);
      q.o.userData.ayarla({ opaklik: opak, vurgu: vur, solgun, bulanikOran: sonuc.bul[ad] || 0 });
      q.o.visible = opak > 0.004;
      if (opak > 0.22 && q.o.userData.katman) katman.add(q.o.userData.katman);
    }
    // dış sahneler
    const gr = (ad) => ara(d0.grup[ad], d1.grup[ad]);
    const aktif = (ad) => (d1.grup[ad] > 0 && gec >= 0.5) || (!alanDegisti && d1.grup[ad] > 0) ? [s, b] : [o || s, bo || b];
    const yOpak = gr('yumru');
    { const [q] = aktif('yumru'), D = q === s ? d1 : d0; yumru.guncelle({ opak: yOpak, vurgu: D.yumruVur, tara: D.tara, kucukler: D.yumruKucuk }); }
    { const [q, bq] = aktif('parcalar'); fragman.guncelle({ opak: gr('parcalar'), say: q.d.parcaSay ? q.d.parcaSay(bq) : 82 }); }
    { // 30 dişli sergisi
      const op = gr('sergi'), [q, bq] = aktif('sergi'), vur = q.d.sergiVur ? q.d.sergiVur(bq) : [];
      model.gruplar.sergi.visible = op > 0.004;
      // sol blok: A parçasının 27 dişlisi (aynı ölçekte, kutuya sığacak biçimde); sağ sütun: B, C, D
      const sirali = [...model.sergiSira].filter((ad) => A_PARCASI.includes(ad)).sort((a, c) => model.sergi.get(c).userData.r - model.sergi.get(a).userData.r);
      const SOL = -292, SAG = 138, UST = 96, ALT = -112;
      let olcek = 1.3, yer = [];
      for (; olcek > 0.5; olcek -= 0.02) {
        const en = (SAG - SOL) / olcek;
        let x = 0, y = 0, satir = [], yukseklik = 0;
        yer = [];
        const bitir = () => { const bos = (en - (x - 6)) / 2; satir.forEach((q) => { q.x += bos; yer.push(q); }); y += yukseklik + 6; satir = []; x = 0; yukseklik = 0; };
        for (const ad of sirali) {
          const r = model.sergi.get(ad).userData.r + 1;
          if (x + 2 * r > en && satir.length) bitir();
          satir.push({ ad, x: x + r, y: y + r });
          yukseklik = Math.max(yukseklik, 2 * r);
          x += 2 * r + 6;
        }
        bitir();
        if ((y - 6) * olcek <= UST - ALT) break;
      }
      const hepsi = [...yer.map((q) => [q.ad, SOL + q.x * olcek, UST - q.y * olcek]), ['o1', 205, 60], ['q1', 205, -2], ['r1', 205, -57]];
      for (const [ad, x, y] of hepsi) {
        const g = model.sergi.get(ad);
        g.position.set(x, y, 0); g.rotation.z = 0.35; g.scale.setScalar(olcek);
        const v = vur.includes(ad) ? 1 : 0;
        g.userData.ayarla({ opaklik: op, vurgu: v * 0.55, solgun: vur.length && !v ? 0.35 : 0 });
      }
    }
    const [dq, dbq] = aktif('ders'), [kq, kbq] = aktif('kirik');
    const dp = dq.d.ders ? dq.d.ders(dbq) : { giris: 0 };
    const kp = kq.d.kirik ? kq.d.kirik(kbq) : { otur: 0 };
    ders.guncelle({ opak: gr('ders'), giris: dp.giris, zincir: dp.zincir || 0, parilti: dp.parilti || 0, kirikOpak: gr('kirik'), otur: kp.otur });
    { const [q, bq] = aktif('sim'), p = q.d.sim ? q.d.sim(bq) : { aci: 0 }; sim.guncelle({ opak: gr('sim'), aci: p.aci, sikisti: p.sikisti || 0 }); }
    vinc.guncelle({ opak: gr('vinc'), t: b.tk });
    vitrin.guncelle(Math.max(gr('sergi'), gr('parcalar'), s.d.bos ? yumusak(gec * 2 - 1) : 0));
    if (yOpak > 0.2 || gr('parcalar') > 0.2 || gr('sergi') > 0.2) katman.add('kanit');
    if (gr('ders') > 0.2 || gr('kirik') > 0.2 || gr('sim') > 0.2 || gr('vinc') > 0.2 || s.d.bos) katman.add('cizim');

    // yardımcı çizimler
    const say = s.d.sayDis ? s.d.sayDis(b).n : 0;
    sayNokta.count = say; sayNokta.visible = say > 0;
    eksenler.visible = !!s.d.eksen && gec > 0.6;
    if (eksenler.visible) eks.forEach((e, j) => e.position.copy(b.eksenNokta(j)));
    hizliIsaret.visible = !!s.d.enHizli && gec > 0.6;
    if (hizliIsaret.visible) { hizliIsaret.position.z = ON_Z + 1.4; hizliIsaret.rotation.z = Math.PI / 2 - TAU * (L0 + 477 / 4237 * b.yil); }
    if (say > 0 || eksenler.visible || s.d.eksen) katman.add('cizim');
    // Ay ibresinin izi
    const ay = model.parcalar.get('ayIbre').o, dAy = Math.abs(coz(yilAl(t)).mil.b3 - coz(yilAl(t) - dyil).mil.b3);
    iz.visible = ay.visible && dAy > 0.22;
    if (iz.visible) {
      const boy = Math.min(TAU, dAy);
      if (izAci === null || Math.abs(izAci - boy) > 0.02) { iz.geometry.dispose(); iz.geometry = new THREE.RingGeometry(8, 54, 72, 1, 0, boy); izAci = boy; }
      iz.position.set(0, 0, ON_Z + 4.2); iz.rotation.z = ay.rotation.z;      // ibrenin geldiği yönde (saat yönü dönüş)
    }

    // kamera
    const k1 = kamera(s, b, t);
    let k = k1;
    if (o) {
      const k0 = kamera(o, bo, s.t0);
      if (alanDegisti) {
        const y = yumusak(clamp01(gec * 2 - 1));
        k = gec < 0.5 ? k0 : [k1[0], k1[1], k1[2] * (1.06 - 0.06 * y), k1[3], k1[4], k1[5]];
      } else {
        const w = ease.inOutCubic(clamp01((t - s.t0) / 1.5));
        const fark = ((k1[0] - k0[0] + 540) % 360) - 180;
        k = [k0[0] + fark * w, karis(k0[1], k1[1], w), Math.exp(karis(Math.log(k0[2]), Math.log(k1[2]), w)), karis(k0[3], k1[3], w), karis(k0[4], k1[4], w), karis(k0[5], k1[5], w)];
        // önden arkaya geçerken kutunun yanından dolaşırken yakınlaşma olmasın
        const donus = Math.abs(fark) / 180;
        if (donus > 0.4) k[2] = Math.max(k[2], karis(k[2], 620, Math.sin(Math.PI * w) * donus));
      }
    }
    const [az, el, uz, hx, hy, hz] = k;
    camera.position.set(hx + uz * Math.cos(el * D2R) * Math.sin(az * D2R), hy + uz * Math.sin(el * D2R), hz + uz * Math.cos(el * D2R) * Math.cos(az * D2R));
    camera.lookAt(hx, hy, hz);
    camera.near = Math.max(2, uz * 0.04); camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const arkadan = Math.max(0, -Math.cos(az * D2R));
    arkaIsik.intensity = 1.5 * arkadan;
    st.isik.ana.intensity = 2.7 * (1 - 0.35 * arkadan);
    masa.material.color.setScalar(1 - 0.72 * arkadan);          // arkadan bakışta masa parlamasın
    masa.material.roughness = 0.68 + 0.32 * arkadan;

    // ekran yazıları
    ui.baslat(t);
    const kimlik = (q, bq) => { const set = new Set(); if (q) q.d.ui?.(bq, { yazi: (id) => set.add(id), etiket: (id) => set.add(id) }); return set; };
    const once = o ? kimlik(o, bo) : new Set();
    const n = i + 1 < S.length ? S[i + 1] : null;
    const sonraki = n ? kimlik(n, baglam(n, n.c.son)) : new Set();
    const solma = (id) => (once.has(id) || !o ? 1 : yumusak((t - s.t0 - 0.34) / 0.4)) * (sonraki.has(id) || !n ? 1 : 1 - yumusak((t - (s.t1 - 0.13)) / 0.12));
    s.d.ui?.(b, {
      yazi: (id, html, ayar = {}) => ui.yazi(id, html, { ...ayar, opak: (ayar.opak ?? 1) * solma(id) }),
      etiket: (id, ad, nokta, ayar = {}) => ui.etiket(id, ad, nokta, { ...ayar, opak: (ayar.opak ?? 1) * solma(id) }),
    });
    ui.katmanlar(kapak ? [] : ['kanit', 'kurgu', 'tahmin', 'cizim'].filter((x) => katman.has(x)));
    ui.bitir();
  }

  zamanlayici({ sure: zaman.sure, guncelle, ciz: st.ciz });
}
