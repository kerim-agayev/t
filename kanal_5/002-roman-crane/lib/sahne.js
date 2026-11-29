// Zaman çizelgesi (zaman.json) + çekim listesi (cekimler.js) -> her kare t'nin saf fonksiyonu.
import { THREE, sahneKur, zamanlayici, clamp01, ease } from './stage.js';
import { arayuz } from './ui.js';
import * as M from './mekanik.js';
import { V, mat, ekle, cubuk, aralik } from './yapi.js';
import { vincKur } from './vinc.js';
import { blokKur, rampaKur, delikKur, sikismaKur, levyeKur, makaraKur, sutunKur, satrancKur } from './setler.js';
import { CEKIM, KAPAK } from './cekimler.js';

const D2R = Math.PI / 180;
const yumusak = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
// sahne başına gölge alanı (yarım genişlik), ışık uzaklığı katsayısı ve sis
const ISIK = { sutun: { g: 34, k: 3.2, sis: [90, 260] }, rampa: { g: 15, k: 1.3, sis: [38, 120] }, vinc: { g: 12, k: 1, sis: [38, 130] } };
const VARSAYILAN = { g: 6, k: 1, sis: [28, 90] };

/** İki durum arasında sayısal geçiş: sayı alanları karışır, diğerleri yeni durumdan. */
function karisim(a, b, k, anahtar = '') {
  if (typeof b === 'number' && typeof a === 'number') return ['n', 'yuruyen', 'cikrik', 'yardimci', 'irgatKisi', 'adamSay'].includes(anahtar) ? b : a + (b - a) * k;
  if (b && typeof b === 'object') { const s = { ...b }; for (const ad of Object.keys(b)) if (a && ad in a) s[ad] = karisim(a[ad], b[ad], k, ad); return s; }
  return b;
}
/** vur / v gibi sözlüklerde eksik anahtarları varsayılanla tamamlar ki geçiş yumuşak olsun. */
function tamamla(a, b) {
  for (const [alan, v0] of [['vur', 0], ['v', 1]]) {
    if (!a[alan] && !b[alan]) continue;
    const adlar = new Set([...Object.keys(a[alan] || {}), ...Object.keys(b[alan] || {})]);
    for (const s of [a, b]) { s[alan] = { ...(s[alan] || {}) }; for (const ad of adlar) if (!(ad in s[alan])) s[alan][ad] = v0; }
  }
  for (const ad of ['solgun', 'kol']) if (ad in a || ad in b) { a[ad] ??= 0; b[ad] ??= 0; }
}

export async function baslat() {
  const zaman = await (await fetch('zaman.json', { cache: 'no-store' })).json();
  await document.fonts.ready;
  const st = sahneKur();
  const { scene, camera } = st;
  const ui = arayuz({ camera });
  const karart = document.createElement('div');
  karart.id = 'karart';
  document.body.insertBefore(karart, document.getElementById('ui'));

  const yer = ekle(scene, new THREE.CircleGeometry(220, 64), mat('toprak', { color: 0x8a7a68 }), { golge: false });
  yer.rotation.x = -Math.PI / 2; yer.position.y = -0.002;

  const setler = {
    vinc: vincKur(scene), blok: blokKur(scene), rampa: rampaKur(scene), delik: delikKur(scene), sikisma: sikismaKur(scene),
    levye: levyeKur(scene), makara: makaraKur(scene), sutun: sutunKur(scene), satranc: satrancKur(scene),
  };

  // çarkta açı göstergesi: alt nokta ve yürüyen yönünde iki çizgi + yay
  const gosterge = new THREE.Group(); setler.vinc.kok.add(gosterge);
  { const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8c1f).multiplyScalar(1.4) });
    const merkez = V(M.AKS.x1 + 0.1, M.AKS.y, M.AKS.z), uc = (a, r) => V(merkez.x, merkez.y - r * Math.cos(a), merkez.z - r * Math.sin(a));
    const a = Math.PI / 6;
    cubuk(gosterge, merkez, uc(0, M.R), 0.028, sm); cubuk(gosterge, merkez, uc(a, M.R), 0.028, sm);
    for (let i = 0; i < 16; i++) cubuk(gosterge, uc(a * i / 16, 1.35), uc(a * (i + 1) / 16, 1.35), 0.028, sm);
    gosterge.userData.yay = uc(a / 2, 1.35); }
  // Trajan sütunu yükseklik çizgisi
  const olcu = new THREE.Group(); setler.sutun.kok.add(olcu);
  const olcuM = new THREE.MeshBasicMaterial({ color: 0xff8c1f });
  const olcuC = cubuk(olcu, V(0, 0, 0), V(0, 1, 0), 0.1, olcuM);
  const olcuUc = [cubuk(olcu, V(-4.9, 0.1, 0), V(-3.3, 0.1, 0), 0.1, olcuM), cubuk(olcu, V(-4.9, 33.55, 0), V(-2.0, 33.55, 0), 0.1, olcuM)];

  const kapak = new URLSearchParams(location.search).get('kapak');
  if (kapak) CEKIM.Kapak = KAPAK[kapak];
  const C = kapak ? [{ id: 'Kapak', bas: 0, son: 1, ara: 0 }] : zaman.cumleler;
  const eksik = C.filter((c) => !CEKIM[c.id]).map((c) => c.id);
  if (eksik.length) console.error('çekimi olmayan cümle: ' + eksik.join(', '));
  const S = C.map((c, i) => ({ c, d: CEKIM[c.id] || CEKIM.Hook_0, t0: i === 0 ? 0 : c.bas - 0.12 }));
  S.forEach((s, i) => { s.t1 = i + 1 < S.length ? S[i + 1].t0 : (kapak ? 1 : zaman.sure); s.kes = i > 0 && (s.d.set !== S[i - 1].d.set || !!s.d.kes); });
  const sira = (t) => { let a = 0, z = S.length - 1; while (a < z) { const m = (a + z + 1) >> 1; if (S[m].t0 <= t) a = m; else z = m - 1; } return a; };

  const baglam = (s, t) => ({
    id: s.c.id, c: s.c, t, tk: Math.max(0, t - s.t0),
    p: clamp01((t - s.c.bas) / Math.max(0.1, s.c.son - s.c.bas)),
    q: clamp01((t - s.t0) / Math.max(0.1, s.t1 - s.t0)),
    n: (ad) => setler[s.d.set].nokta[ad] || V(),
  });
  const kamera = (s, b) => {
    const k = typeof s.d.cam === 'function' ? s.d.cam(b) : s.d.cam;
    return [k[0] + (s.d.sur || 0) * b.tk, ...k.slice(1)];
  };

  function guncelle(t) {
    const i = sira(t), s = S[i], o = i > 0 ? S[i - 1] : null, n = i + 1 < S.length ? S[i + 1] : null;
    const b = baglam(s, t);
    const surekli = o && !s.kes;
    const bo = surekli ? baglam(o, s.t0) : null;
    const k = yumusak((t - s.t0) / 0.8);
    // sahne durumu
    const ad = s.d.set, set = setler[ad];
    for (const [a2, q] of Object.entries(setler)) q.kok.visible = a2 === ad;
    let durum = s.d.s(b);
    if (surekli && k < 1) { const once = o.d.s(bo), simdi = durum; if (once.kip === simdi.kip) { tamamla(once, simdi); durum = karisim(once, simdi, k); } }
    set.guncelle(durum);
    gosterge.visible = ad === 'vinc' && !!durum.aciGoster;
    if (ad === 'vinc') {
      set.nokta.aciYay = gosterge.userData.yay;
      set.nokta.masaDelikV = V(M.TAS.x + (durum.a || 1) / 2, (durum.lift || 0) + 0.8 * (durum.a || 1), M.TAS.z);
    }
    if (ad === 'sutun') {
      const h = 33.55 * (durum.olcu || 0);
      olcu.visible = h > 0.05;
      aralik(olcuC, V(-4.1, 0, 0), V(-4.1, Math.max(0.05, h), 0));
      olcuUc[1].visible = h > 33;
      set.nokta.olcuOrta = V(-4.1, 18, 0);
    }
    // ışık ve sis
    const I = ISIK[ad] || VARSAYILAN, ana = st.isik.ana, g = ana.shadow.camera;
    if (g.right !== I.g) {
      Object.assign(g, { left: -I.g, right: I.g, top: I.g, bottom: -I.g, near: 2, far: 90 * I.k });
      g.updateProjectionMatrix();
    }
    ana.position.set(-14 * I.k, 24 * I.k + (ad === 'sutun' ? 20 : 0), 18 * I.k);
    ana.target.position.set(0, ad === 'sutun' ? 16 : 1, 0); ana.target.updateMatrixWorld();
    scene.fog.near = I.sis[0]; scene.fog.far = I.sis[1];
    // kamera
    const k1 = kamera(s, b);
    let kk = k1;
    if (surekli) {
      const k0 = kamera(o, bo), w = ease.inOutCubic(clamp01((t - s.t0) / 1.5)), fark = ((k1[0] - k0[0] + 540) % 360) - 180;
      kk = [k0[0] + fark * w, k0[1] + (k1[1] - k0[1]) * w, Math.exp(Math.log(k0[2]) + (Math.log(k1[2]) - Math.log(k0[2])) * w), k0[3] + (k1[3] - k0[3]) * w, k0[4] + (k1[4] - k0[4]) * w, k0[5] + (k1[5] - k0[5]) * w];
    }
    const [az, el, uz, hx, hy, hz] = kk;
    camera.position.set(hx + uz * Math.cos(el * D2R) * Math.sin(az * D2R), hy + uz * Math.sin(el * D2R), hz + uz * Math.cos(el * D2R) * Math.cos(az * D2R));
    camera.lookAt(hx, hy, hz);
    camera.updateMatrixWorld();
    scene.updateMatrixWorld();
    // kesmede kısa kararma
    let koyu = 0;
    if (s.kes) koyu = Math.max(koyu, 0.9 * (1 - yumusak((t - s.t0) / 0.4)));
    if (n && n.kes) koyu = Math.max(koyu, 0.9 * yumusak((t - (s.t1 - 0.2)) / 0.2));
    karart.style.opacity = koyu.toFixed(3);
    // ekran yazıları
    ui.baslat(t);
    const kimlik = (q, bq) => { const kume = new Set(); q.d.ui?.(bq, { yazi: (id) => kume.add(id), etiket: (id) => kume.add(id) }); return kume; };
    const once = surekli ? kimlik(o, bo) : new Set();
    const sonraki = n && !n.kes ? kimlik(n, baglam(n, n.c.son)) : new Set();
    const solma = (id) => (once.has(id) || !o ? 1 : yumusak((t - s.t0 - 0.3) / 0.4)) * (sonraki.has(id) || !n ? 1 : 1 - yumusak((t - (s.t1 - 0.14)) / 0.12));
    s.d.ui?.(b, {
      yazi: (id, html, ayar = {}) => ui.yazi(id, html, { ...ayar, opak: (ayar.opak ?? 1) * solma(id) }),
      etiket: (id, ad2, nokta, ayar = {}) => ui.etiket(id, ad2, nokta, { ...ayar, opak: (ayar.opak ?? 1) * solma(id) }),
    });
    ui.katmanlar(kapak ? [] : ['kanit', 'kurgu', 'tahmin', 'cizim'].filter((x) => s.d.kat?.includes(x)));
    ui.bitir();
  }

  zamanlayici({ sure: kapak ? 1 : zaman.sure, guncelle, ciz: st.ciz });
}
