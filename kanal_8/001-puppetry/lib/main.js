// Timeline (zaman.json) + shot list (shots.js) -> every frame is a pure function of t. Contract: window.seek(t), __duration, __ready.
import { THREE, clamp01, ease, io } from './kit.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { marionetteSet, pupiSet, shadowSet, golekSet, bunrakuSet, gloveSet, ventSet, foamSet } from './sets.js';
import { mapSet } from './map.js';
import { paperLayer } from './paper.js';
import { SHOTS, COVER } from './shots.js';

const CSS = `
#ui{position:fixed;inset:0;pointer-events:none;color:#efe4cc}
#ui .o{position:absolute;box-sizing:border-box}
.tag{font:500 3vh Oswald;letter-spacing:.18em;color:#e8b04a;white-space:nowrap;background:rgba(12,10,16,.78);padding:.5vh 1.2vh;border-radius:.4vh;margin-left:-1.2vh}
.tag b{color:#efe4cc;font-weight:400;margin-left:.6em}
.sub{font:2.8vh Fell;color:#efe4cc;white-space:nowrap;background:rgba(12,10,16,.78);padding:.3vh 1.2vh;border-radius:.4vh;margin-left:-1.2vh;margin-top:.8vh}
.dark .sub,.dark .tag b{color:#22160c}.dark .tag{color:#8a3a1a}.dark .tag,.dark .sub{background:none}
.badge{font:600 1.7vh Oswald;letter-spacing:.16em;padding:.6vh 1.2vh;border:.2vh solid #e8b04a;color:#e8b04a;background:rgba(12,10,16,.8);white-space:nowrap;text-align:right}
.badge small{display:block;font:400 1.4vh Oswald;letter-spacing:.08em;color:#b8a888}
.lbl{transform:translate(-50%,-100%);font:500 2.4vh Oswald;letter-spacing:.14em;color:#efe4cc;white-space:nowrap;background:rgba(12,10,16,.85);padding:.6vh 1.4vh .8vh;border-radius:.4vh;text-align:center}
.lbl i{display:block;font:2.1vh Fell;letter-spacing:0;color:#e8b04a;font-style:normal}
.lbl::after{content:"";position:absolute;left:50%;top:100%;width:.2vh;height:3.4vh;background:#e8b04a}
.year{font:11vh Fell;color:#e8b04a;line-height:1;white-space:nowrap;background:rgba(12,10,16,.82);padding:1.2vh 2.2vh 1.4vh;border-radius:.6vh;text-align:right}
.year small{display:block;font:500 2.4vh Oswald;letter-spacing:.16em;color:#efe4cc}
.card{background:rgba(12,10,16,.86);border-left:.5vh solid #e8b04a;padding:1.6vh 2.4vh;font:3.6vh/1.25 Fell;color:#efe4cc;max-width:42vw}
.card b{font:500 2vh Oswald;letter-spacing:.14em;color:#e8b04a;display:block;margin-bottom:.6vh;font-weight:500}
.card.leg{border-left-color:#c05a3a}
.title{font:9vh/1.05 Fell;color:#efe4cc;text-shadow:0 .4vh 2vh #000;white-space:nowrap}
.cover{font:700 15vh/0.95 Oswald;letter-spacing:.02em;color:#fff;text-shadow:0 .6vh 0 #000,0 0 4vh #000;white-space:nowrap}
.cover b{color:#e8b04a;font-weight:700}
#dip{position:fixed;inset:0;background:#0c0a10;opacity:0;pointer-events:none}
`;

export async function start() {
  const zaman = await (await fetch('zaman.json', { cache: 'no-store' })).json();
  await document.fonts.ready;
  const W = innerWidth, H = innerHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(devicePixelRatio || 1); renderer.setSize(W, H);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0c0a10);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.35;
  const cam = new THREE.PerspectiveCamera(34, W / H, 0.05, 400);
  const sets = { marionette: marionetteSet(), pupi: pupiSet(), shadow: await shadowSet(), golek: golekSet(), bunraku: bunrakuSet(), glove: gloveSet(), vent: ventSet(), foam: foamSet(renderer), map: await mapSet() };
  for (const s of Object.values(sets)) { s.root.visible = false; scene.add(s.root); }
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const ui = document.createElement('div'); ui.id = 'ui'; document.body.appendChild(ui);
  const paper = paperLayer();
  const dip = document.createElement('div'); dip.id = 'dip'; document.body.insertBefore(dip, ui);
  await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));

  // expand shots: a shot may be [[fromP, shot], ...] = several cuts inside one sentence
  const cover = new URLSearchParams(location.search).get('cover');
  const C = cover ? [{ id: 'Cover', bas: 0, son: 1 }] : zaman.cumleler;
  const S = [];
  C.forEach((c, i) => {
    const d = cover ? COVER[cover] : SHOTS[c.id];
    if (!d) console.error('no shot for ' + c.id);
    const parts = Array.isArray(d) ? d : [[0, d || SHOTS.Hook_0]];
    const t0 = i === 0 ? 0 : c.bas - 0.12;
    parts.forEach(([f, sd]) => S.push({ c, d: sd, t0: f ? c.bas + f * (c.son - c.bas) : t0 }));
  });
  S.forEach((s, i) => { s.t1 = i + 1 < S.length ? S[i + 1].t0 : (cover ? 1 : zaman.sure); s.cut = i > 0 && (s.d.set !== S[i - 1].d.set || !!s.d.cut); });
  const find = (t) => { let a = 0, z = S.length - 1; while (a < z) { const m = (a + z + 1) >> 1; if (S[m].t0 <= t) a = m; else z = m - 1; } return a; };
  const ctx = (s, t) => ({ id: s.c.id, t, tk: Math.max(0, t - s.t0), p: clamp01((t - s.c.bas) / Math.max(0.1, s.c.son - s.c.bas)), q: clamp01((t - s.t0) / Math.max(0.1, s.t1 - s.t0)), pt: (name) => sets[s.d.set].p[name]() });
  const camOf = (s, c) => (typeof s.d.cam === 'function' ? s.d.cam(c) : s.d.cam);

  // HTML elements: created on demand, hidden when not called this frame
  const els = new Map();
  let used;
  const el = (id, cls) => { let d = els.get(id); if (!d) { d = document.createElement('div'); ui.appendChild(d); els.set(id, d); } d.className = 'o ' + cls; used.add(id); return d; };
  const put = (d, html) => { if (d._h !== html) { d.innerHTML = html; d._h = html; } };
  const ids = (s, c) => { const k = new Set(); s.d.ui?.(c, { text: (id) => k.add(id), label: (id) => k.add(id) }); return k; };

  function update(t) {
    const i = find(t), s = S[i], o = i > 0 ? S[i - 1] : null, n = S[i + 1];
    const c = ctx(s, t), cont = o && !s.cut;
    const set = s.d.set;
    for (const [k, v] of Object.entries(sets)) v.root.visible = k === set;
    paper.show(set === 'paper');
    ui.classList.toggle('dark', set === 'paper');
    let view = null;
    if (set === 'paper') paper.render(s.d.s(c));
    else {
      sets[set].update(s.d.s ? s.d.s(c) : {}, t);
      let k = camOf(s, c);
      if (cont) { const k0 = camOf(o, ctx(o, s.t0)), w = io((t - s.t0) / 1.4); k = k.map((v, j) => v + (k0[j] - v) * (1 - w)); }
      cam.position.set(k[0], k[1], k[2]); cam.lookAt(k[3], k[4], k[5]);
      cam.fov = s.d.fov || 34; cam.updateProjectionMatrix();
      scene.updateMatrixWorld(true);
      if (set === 'map') { const d = cam.position.y; cam.near = Math.max(0.05, d * 0.02); cam.far = d * 30; cam.updateProjectionMatrix(); } else { cam.near = 0.05; cam.far = 400; cam.updateProjectionMatrix(); }
      renderer.render(scene, cam);
      view = cam;
    }
    // cut dip
    let k = 0;
    if (s.cut) k = Math.max(k, 0.9 * (1 - ease((t - s.t0) / 0.35)));
    if (n && n.cut) k = Math.max(k, 0.9 * ease((t - (n.t0 - 0.18)) / 0.18));
    dip.style.opacity = k.toFixed(3);
    // overlays
    used = new Set();
    const before = cont ? ids(o, ctx(o, s.t0)) : new Set(), after = n && !n.cut ? ids(n, ctx(n, n.t0 + 0.01)) : new Set();
    const fade = (id) => (before.has(id) ? 1 : ease((t - s.t0 - 0.25) / 0.4)) * (after.has(id) || !n ? 1 : 1 - ease((t - (n.t0 - 0.15)) / 0.15));
    s.d.ui?.(c, {
      text(id, html, { x = 0.05, y = 0.08, cls = 'sub', align = 'left', op = 1 } = {}) {
        const d = el(id, cls); put(d, html);
        d.style.left = x * 100 + '%'; d.style.top = y * 100 + '%';
        d.style.transform = align === 'right' ? 'translateX(-100%)' : align === 'center' ? 'translateX(-50%)' : '';
        d.style.opacity = (op * fade(id)).toFixed(3);
      },
      label(id, html, pt, { op = 1 } = {}) {
        if (!view) return;
        const d = el(id, 'lbl'); put(d, html);
        const v = pt.clone().project(view);
        d.style.left = (v.x * 0.5 + 0.5) * 100 + '%'; d.style.top = `calc(${(-v.y * 0.5 + 0.5) * 100}% - 3.4vh)`;
        d.style.opacity = (op * fade(id) * (v.z < 1 ? 1 : 0)).toFixed(3);
      },
    });
    for (const [id, d] of els) d.style.display = used.has(id) ? 'block' : 'none';
  }
  const sure = cover ? 1 : zaman.sure;
  window.__duration = sure;
  window.seek = (t) => update(t);
  const q = new URLSearchParams(location.search);
  if (q.has('live')) { const b0 = performance.now() - Number(q.get('t') || 0) * 1000; const loop = () => { update(((performance.now() - b0) / 1000) % sure); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  else update(Number(q.get('t') || 0));
  window.__sets = sets;
  window.__ready = true;
}
