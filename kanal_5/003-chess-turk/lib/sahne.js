// Zaman çizelgesi (zaman.json) + çekim listesi (cekimler.js) -> her kare t'nin saf fonksiyonu.
import { THREE, sahneKur, zamanlayici, clamp01, ease } from './stage.js';
import { arayuz } from './ui.js';
import { V, mat, ekle } from './yapi.js';
import { turkSet } from './turk.js';
import { viyanaKur, mektupKur, pantoDemoKur, damKur, mancinikKur, ekKur } from './setler.js';
import { CEKIM, KAPAK } from './cekimler.js';

const D2R = Math.PI / 180;
const yumusak = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
// sahne başına gölge alanı (yarım genişlik) ve sis
const ISIK = { dam: { g: 12, sis: [40, 130] }, mancinik: { g: 8, sis: [30, 110] } };
const VARSAYILAN = { g: 7, sis: [30, 110] };

/** İki durum arasında sayısal geçiş: sayı alanları karışır, diğerleri (ve ayrık alanlar) yeni durumdan. */
const AYRIK = ['h', 't', 'tur', 'adam', 'yanlis', 'ic', 'disk', 'panto', 'ray', 'bag', 'parla', 'mikGoster', 'kapakK', 'olculer', 'uzun', 'u', 'cik', 'don'];
function karisim(a, b, k, anahtar = '') {
  if (typeof b === 'number' && typeof a === 'number') return AYRIK.includes(anahtar) ? b : a + (b - a) * k;
  if (b && typeof b === 'object') { const s = Array.isArray(b) ? [...b] : { ...b }; for (const ad of Object.keys(b)) if (a && ad in a) s[ad] = karisim(a[ad], b[ad], k, ad); return s; }
  return b;
}
/** vur / v gibi sözlüklerde eksik anahtarları varsayılanla tamamlar ki geçiş yumuşak olsun. */
function tamamla(a, b) {
  for (const [alan, v0] of [['vur', 0], ['kapi', 0]]) {
    if (!a[alan] && !b[alan]) continue;
    const adlar = new Set([...Object.keys(a[alan] || {}), ...Object.keys(b[alan] || {})]);
    for (const s of [a, b]) { s[alan] = { ...(s[alan] || {}) }; for (const ad of adlar) if (!(ad in s[alan])) s[alan][ad] = v0; }
  }
  for (const ad of ['solgun', 'kesit', 'ust', 'yan', 'cekS', 'kapS', 'makS', 'duvar', 'cek', 'giysi', 'arkaL', 'egil', 'salla', 'kay', 'mik', 'donus']) if (ad in a || ad in b) { a[ad] ??= 0; b[ad] ??= 0; }
  for (const ad of ['turkV', 'dolapV']) if (ad in a || ad in b) { a[ad] ??= 1; b[ad] ??= 1; }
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

  // tahta döşeme
  const koyuluk = [0x6b4a33, 0x5c3f2c, 0x735038, 0x513626];
  for (let i = -30; i <= 30; i++) {
    const p = ekle(scene, new THREE.BoxGeometry(1.15, 0.2, 90), mat('ahsap', { color: koyuluk[((i * 7) % 4 + 4) % 4], roughness: 0.85 }), { x: i * 1.18, y: -0.1, golge: false });
    p.position.z = (i % 3) * 2;
  }
  const setler = { oda: turkSet(scene), viyana: viyanaKur(scene), mektup: mektupKur(scene), panto: pantoDemoKur(scene), dam: damKur(scene), mancinik: mancinikKur(scene) };
  const ek = ekKur(scene);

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
    u: clamp01((t - s.c.bas) / Math.max(0.1, s.c.son + (s.c.ara || 0) - s.c.bas)),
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
    set.guncelle({ ...durum, t });
    ek.guncelle(ad === 'oda' ? { ...durum, t, yan: durum.kor || 0 } : { t });
    // ışık (kamerayla birlikte döner ki arka yüz de aydınlansın) ve sis
    const I = ISIK[ad] || VARSAYILAN, ana = st.isik.ana, g = ana.shadow.camera;
    if (g.right !== I.g) {
      Object.assign(g, { left: -I.g, right: I.g, top: I.g, bottom: -I.g, near: 2, far: 90 });
      g.updateProjectionMatrix();
    }
    ana.target.position.set(0, 2, 0); ana.target.updateMatrixWorld();
    ana.intensity = 2.7 * (1 - 0.7 * (durum.kor || 0)); st.scene.environmentIntensity = 0.62 * (1 - 0.6 * (durum.kor || 0));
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
    const don = (az * 0.8) * D2R, cd = Math.cos(don), sd = Math.sin(don);
    ana.position.set(-14 * cd + 18 * sd, 24, 14 * sd + 18 * cd);
    st.isik.dolgu.position.set(6 * cd + 20 * sd, 5, -6 * sd + 20 * cd);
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
    ui.katmanlar(kapak ? [] : ['kanit', 'kurgu', 'k1857', 'sirali', 'tahmin', 'cizim'].filter((x) => s.d.kat?.includes(x)));
    ui.bitir();
  }

  zamanlayici({ sure: kapak ? 1 : zaman.sure, guncelle, ciz: st.ciz });
}
