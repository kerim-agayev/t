// ---------- build ----------
const still = +new URLSearchParams(location.search).get("n");
const Z = await (await fetch("../zaman.json", { cache: "no-store" })).json();
const ROWS = Z.cumleler.length, shots = [];
for (let n = 1; n <= ROWS; n++) {
  if (still && n !== still) continue;
  S = document.createElement("div"); S.className = "shot"; S.hooks = []; N = n; document.body.appendChild(S);
  R_[n]();
  shots[n] = S;
}
await Promise.all([...document.images].map(i => i.decode().catch(() => console.log("missing", i.src))));
await document.fonts.ready;

// ---------- animation (window.seek(t), everything a function of t) ----------
const { prog, ease, draw, clamp } = window.shot;
// when (fraction of the sentence) each item of a row appears, in the order the row adds them
const AT = { 16: [.03, .27, .48, .76], 19: [.35, .6, .05], 25: [0, .5, .75], 28: [.05, .3, .65], 29: [.1, .55],
  33: [.05, .55, .7], 36: [0, .15, .68], 39: [.05, 0, 0], 57: [.1, .6, .1, .6], 59: [0, .35, .5, .35, .5], 61: [.42, .55, .06],
  64: [0, .45, .12], 81: [.05, .55], 82: [.04, .6] };
const start = Z.cumleler.map((c, i) => i ? c.bas - .15 : 0);
const anims = [];
for (let n = 1; n <= ROWS; n++) {
  const el = shots[n]; if (!el) continue;
  const D = (start[n] ?? Z.sure) - start[n - 1], list = [...el.hooks.map(f => v => f(v, D))];
  const after = (at, f) => list.push(v => f(v - at));
  const kids = [...el.children];
  const base = el.querySelector(":scope>img[data-model]");
  const ink = el.querySelector("g.ink");

  if (ink) { // chalk board: draw strokes and write words one after another
    const parts = [...ink.querySelectorAll("path,rect,circle,ellipse,text")].filter(p => !p.closest(".old"));
    parts.forEach((p, i) => {
      const at = (.02 + .7 * i / parts.length) * D, dur = clamp(1.4 * D / parts.length, .35, 1.1);
      const fill = p.getAttribute("fill");
      if (p.tagName === "text") after(at, v => { const k = ease.sine(prog(v, 0, Math.min(dur, .8))); p.style.clipPath = k < 1 ? `inset(-30% ${(1 - k) * 105}% -30% -5%)` : "none"; p.style.visibility = k > 0 ? "visible" : "hidden"; });
      else if (p.tagName === "rect" && fill) { const w = +p.getAttribute("width"); after(at, v => p.setAttribute("width", w * ease.out(prog(v, 0, .9)))); }
      else if (fill) after(at, v => p.style.opacity = .85 * ease.sine(prog(v, 0, .9)));
      else after(at, v => { const L = p.getTotalLength(); draw(p, L ? ease.sine(prog(v, 0, dur)) : +(v > 0)); });
      if (/v96$/.test(p.getAttribute("d") || "")) // radio needle: sweeps along the dial and settles
        list.push(v => { const k = ease.sine(prog(v, .1 * D, .35 * D)); p.style.translate = `${-210 * (1 - k) + 5 * Math.sin(v * 9) * (1 - .7 * k)}px 0`; });
    });
  }

  // items in DOM order: cards/photos drop, labels pop, loose overlays appear with the next item
  const slots = [];
  let pending = [];
  for (const k of kids) {
    if (k === base || k.matches(".note,.clock,.gl,[data-dyn]") || k.querySelector?.("g.ink")) continue;
    if (k.matches(".tape")) { slots.at(-1)?.push(k); continue; }
    if (k.tagName.toLowerCase() === "svg") { pending.push(k); continue; }
    slots.push([k, ...pending]); pending = [];
  }
  if (pending.length) slots.push(pending);
  slots.forEach((s, i) => {
    const first = i === 0 && s[0].matches(".card,.ph,img") && !AT[n];
    const at = first ? 0 : (AT[n]?.[i] ?? (slots.length > 1 ? .05 + .55 * i / (slots.length - 1) : .05)) * D;
    for (const k of s) {
      const card = k.matches(".card,.ph,.stamp,.title,img");
      after(at, v => {
        const p = prog(v, first ? -.12 : 0, card ? .45 : .3);
        k.style.opacity = ease.out(p);
        if (card) { const e = ease.back(p); k.style.translate = `0 ${(1 - e) * -50}px`; k.style.scale = 1.1 - .1 * e; }
        else if (k.matches(".lab")) k.style.scale = .85 + .15 * ease.back(p);
      });
    }
  });

  // marker highlight and red underline follow the voice
  el.querySelectorAll("mark,.q u").forEach((m, i) => {
    const mark = m.tagName === "MARK";
    if (mark) m.style.background = "linear-gradient(#f2c14e,#f2c14e) no-repeat";
    else { m.style.textDecoration = "none"; m.style.background = "linear-gradient(#b8301f,#b8301f) no-repeat"; }
    after((.35 + .22 * i) * D, v => { const w = ease.sine(prog(v, 0, 1.4)) * 100; m.style.backgroundSize = mark ? `${w}% 100%` : `${w}% 6px`;
      if (!mark) m.style.backgroundPosition = "0 100%"; });
  });
  // photographs keep moving inside their frame
  el.querySelectorAll(".ph .win img, img[src*='H04']").forEach(i => { i.style.transformOrigin = "50% 40%"; list.push(v => i.style.scale = 1 + .13 * ease.sine(prog(v, 0, D))); });

  // camera: one slow move over desk and board rows (3D rows move their own camera)
  if (!base && !el.live) {
    const cam = document.createElement("div"); cam.className = "cam";
    for (const k of [...el.children]) if (!k.matches(".note,.clock")) cam.appendChild(k);
    el.prepend(cam);
    const amount = ink ? .05 : .075, pull = n % 2 === 0, tilt = ink ? 0 : (n % 3 - 1) * .7;
    cam.style.transformOrigin = "50% 47%";
    list.push(v => { const p = ease.sine(prog(v, 0, D)), k = pull ? 1 - p : p; cam.style.scale = 1 + amount * k; cam.style.rotate = `${tilt * (k - .5)}deg`; });
  }
  anims[n] = list;
}
let on = 0;
for (const s of shots) if (s) s.style.display = "none";
// the renderer takes its screenshot after requestAnimationFrame: hold that until swapped frames are decoded
const raf = window.requestAnimationFrame.bind(window);
window.requestAnimationFrame = f => Promise.all(pending3d).then(() => raf(f));
window.seek = t => {
  let n = 1; while (n < ROWS && t >= start[n]) n++;
  if (still) n = still;
  if (n !== on) { if (on) shots[on].style.display = "none"; shots[n].style.display = ""; on = n; }
  pending3d.length = 0;
  for (const f of anims[n]) f(t - start[n - 1]);
  document.body.style.opacity = prog(t, 0, .35) * (1 - prog(t, Z.sure - .8, .8));
};
window.__duration = Z.sure;
window.seek(still ? start[still - 1] + +(new URLSearchParams(location.search).get("v") ?? 3) : 0);
window.READY = window.__ready = true;
