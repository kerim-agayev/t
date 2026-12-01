// ---------- build ----------
const q = new URLSearchParams(location.search);
const still = +q.get("n");
const Z = still ? null : await (await fetch("../zaman.json", { cache: "no-store" })).json();
const shots = [];
for (const n of still ? [still] : Array.from({ length: 62 }, (_, i) => i + 1)) {
  S = document.createElement("div"); S.className = "shot"; N = n; document.body.appendChild(S);
  R[n]();
  shots[n] = S;
}
await Promise.all([...document.images].map(i => i.decode()));
for (const i of document.querySelectorAll("img[data-sy]")) i.style.marginTop = -i.dataset.sy * i.height + "px";
await document.fonts.ready;

// ---------- animation (window.seek(t), everything a function of t) ----------
if (!still) {
  const { prog, ease, draw } = window.shot;
  // when (fraction of the sentence) the first and last item of a shot appear
  const SPAN = { default: [.04, .6], 3: [.06, .86], 32: [.05, .7], 40: [.05, .75], 53: [0, .75], 58: [.02, .62] };
  const cues = Z.cumleler;
  const start = cues.map((c, i) => i ? c.bas - .15 : 0);
  const anims = [];
  for (let n = 1; n <= 62; n++) {
    const el = shots[n], D = (start[n] ?? Z.sure) - start[n - 1], list = [];
    const after = (at, f) => list.push(u => f(u - at));
    const [a0, a1] = SPAN[n] ?? SPAN.default;
    const kids = [...el.children];
    const base = kids.find(k => k.tagName === "IMG" && (k.dataset.map || /render\//.test(k.getAttribute("src"))) && parseFloat(k.style.left || 0) === 0 && +k.getAttribute("width") === 1920);
    const ink = el.querySelector("g.ink");

    if (ink) { // chalk board: draw strokes and write words one after another
      const parts = [...ink.querySelectorAll("path,rect,circle,ellipse,text")];
      const per = n === 60 ? 3 : 1, groups = Math.ceil(parts.length / per);
      // row 60: one chain link per spoken sentence (position by character offset)
      const text = cues[n - 1].metin, offs = [0, ...[...text.matchAll(/\. /g)].map(m => (m.index + 2) / text.length)];
      const spoken = cues[n - 1].son - cues[n - 1].bas;
      parts.forEach((p, i) => {
        const g = Math.floor(i / per);
        const at = n === 60 ? .15 + offs[Math.min(g, offs.length - 1)] * spoken + (i % per) * .12 : (.02 + .72 * i / parts.length) * D;
        const dur = Math.max(.35, Math.min(1.1, .72 * D / groups * 1.6));
        if (p.tagName === "text") after(at, v => { const k = ease.sine(prog(v, 0, Math.min(dur, .8))); p.style.clipPath = k < 1 ? `inset(-30% ${(1 - k) * 105}% -30% -5%)` : "none"; p.style.visibility = k > 0 ? "visible" : "hidden"; });
        else if (p.hasAttribute("stroke-dasharray")) after(at, v => p.style.opacity = prog(v, 0, .4));
        else { const L = p.getTotalLength(); after(at, v => draw(p, L ? ease.sine(prog(v, 0, dur)) : +(v > 0))); }
      });
    }

    // items in DOM order: cards/photos drop, labels pop, loose overlays fade with the next item
    const slots = [];
    let pending = [];
    for (const k of kids) {
      if (k === base || k.matches(".note,.clock") || k.querySelector?.("g.ink")) continue;
      if (k.matches(".tape")) { slots.at(-1)?.push(k); continue; }
      if (k.tagName.toLowerCase() === "svg") { pending.push(k); continue; }
      slots.push([k, ...pending]); pending = [];
    }
    // model(): one svg of leader lines added after its labels -> split into (line, dot) pairs
    const labs = slots.filter(s => s[0].matches(".lab"));
    const lead = base && pending.find(s => s.children.length === labs.length * 2 && s.querySelectorAll(":scope>circle").length === labs.length);
    if (lead) {
      const c = [...lead.children];
      labs.forEach((s, i) => s.push(c[2 * i], c[2 * i + 1]));
      pending = pending.filter(s => s !== lead);
    }
    if (pending.length) slots.push(pending);
    slots.forEach((s, i) => {
      const isCard = s[0].matches(".card,.ph,img");
      const first = i === 0 && isCard;
      let at = (slots.length > 1 ? a0 + (a1 - a0) * i / (slots.length - 1) : a0) * D;
      if (first) at = 0;
      if (n === 58) at = s[0].matches(".ph") ? .6 * D : 0; // card opens the sentence, photo on "dancing"
      if (n === 62) at = (s[0].textContent.includes("standing") ? .08 : .52) * D;
      for (const k of s) {
        const card = k.matches(".card,.ph,.stamp,img");
        after(at, v => {
          const p = prog(v, first ? -.12 : 0, card ? .45 : .3);
          k.style.opacity = ease.out(p);
          if (card) { const e = ease.back(p); k.style.translate = `0 ${(1 - e) * -50}px`; k.style.scale = 1.1 - .1 * e; }
          else if (k.matches(".lab")) k.style.scale = .85 + .15 * ease.back(p);
        });
      }
    });

    // marker highlight follows the voice
    el.querySelectorAll("mark").forEach((m, i) => {
      m.style.background = "linear-gradient(#f2c14e,#f2c14e) no-repeat";
      after((.35 + .17 * i) * D, v => m.style.backgroundSize = `${ease.sine(prog(v, 0, 1)) * 100}% 100%`);
    });

    // barrier: closed -> raised (dissolve between two renders of the same camera)
    const swap = { 2: ["cp_down", .62], 56: ["cp_mass", .68] }[n];
    if (swap) {
      const old = new Image(); old.src = `render/${swap[0]}.png`; old.width = 1920; old.style.cssText = "left:0;top:0";
      base.after(old); await old.decode();
      after(swap[1] * D, v => old.style.opacity = 1 - ease.sine(prog(v, 0, .9)));
    }
    if (n === 17) { // alarm blink
      const [x, y] = L.fence.alarm;
      base.insertAdjacentHTML("afterend", `<div style="left:${x - 60}px;top:${y - 60}px;width:120px;height:120px;border-radius:60px;background:radial-gradient(#ff3020cc,#ff302000 70%)"></div>`);
      const g = base.nextElementSibling; after(.45 * D, v => g.style.opacity = v > 0 ? .5 + .5 * Math.sin(v * 9) : 0);
    }
    if (n === 20) after(.5 * D, v => base.style.filter = `brightness(${.72 + .28 * ease.sine(prog(v, 0, 1.2))})`); // lamps come on

    // camera: one slow move per picture shot; notes and clock stay fixed
    if (!ink) {
      const cam = document.createElement("div"); cam.className = "cam";
      for (const k of [...el.children]) if (!k.matches(".note,.clock")) cam.appendChild(k);
      el.prepend(cam);
      const amount = n === 62 ? .16 : base ? .055 : .025, pull = n === 62 || n % 3 === 0;
      const l0 = cam.querySelector(":scope>.lab");
      cam.style.transformOrigin = n !== 62 && base && l0 ? `${(960 + parseFloat(l0.style.left)) / 2}px ${(540 + parseFloat(l0.style.top)) / 2}px` : "50% 48%";
      list.push(u => { const p = ease.sine(prog(u, .25, D - .5)); cam.style.scale = 1 + amount * (pull ? 1 - p : p); });
    }
    anims[n] = list;
  }
  let on = 0;
  for (let n = 1; n <= 62; n++) shots[n].style.display = "none";
  window.seek = t => {
    let n = 1; while (n < 62 && t >= start[n]) n++;
    if (n !== on) { if (on) shots[on].style.display = "none"; shots[n].style.display = ""; on = n; }
    for (const f of anims[n]) f(t - start[n - 1]);
    document.body.style.opacity = prog(t, 0, .35) * (1 - prog(t, Z.sure - .8, .8));
  };
  window.__duration = Z.sure;
  window.seek(0);
}
window.READY = window.__ready = true;
