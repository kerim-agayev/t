# python anim.py : video/kare.html (approved stills) + globe.js + anim.js -> index.html (window.seek(t) video)
import re
from pathlib import Path

H = Path(__file__).parent
s = (H / "video/kare.html").read_text(encoding="utf-8")


def rep(a, b):
    global s
    assert a in s, a
    s = s.replace(a, b, 1)


def row(n, body):
    """Replace the code of script row n (up to the next row)."""
    global s
    a = s.index(f"\n{n}() {{") + 1
    b = s.index(f"\n{n + 1}() {{", a - 1) + 1
    s = s[:a] + body.strip() + "\n" + s[b:]


rep('<meta charset="utf-8">\n', '<meta charset="utf-8">\n<base href="video/">\n')
rep("body>*,#s>*{position:absolute}\n#s{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}",
    "html{background:#000}\n.shot,.cam{position:absolute;left:0;top:0;width:1920px;height:1080px}\n"
    ".shot{overflow:hidden;background:#14181a}\n.shot>*,.cam>*{position:absolute}")
rep('<div id="s"></div>\n', '')
seqs = "".join(f'<script src="render/seq/{p.name}"></script>\n' for p in sorted((H / "video/render/seq").glob("r*.js")))
rep('<script src="render/labels.js"></script>\n', f'<script src="render/labels.js"></script>\n{seqs}<script src="../vendor/shot.js"></script>\n')
rep('const S = document.getElementById("s");', '''let S, N;
const pending3d = [];
const clip = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), sm = x => (1 - Math.cos(Math.PI * clip(x))) / 2;
// redrawn every frame: f(u 0..1, seconds, row length) -> svg markup
const dyn = (f, z = 6) => { svg("", z); const el = S.lastElementChild; el.dataset.dyn = 1; S.hooks.push((v, D) => el.innerHTML = f(clip(v / D), v, D)); };
const live = f => S.hooks.push((v, D) => f(clip(v / D), v, D));
const frame = (shot, v) => Math.min(window.SEQ[shot].n - 1, Math.max(0, Math.round(v * 30)));
const anchors = (shot, v) => window.SEQ?.[shot] ? window.SEQ[shot].labels[frame(shot, v)] : window.LABELS[shot];''')
rep('const bg = c => S.className = c;', 'const bg = c => S.classList.add(c);')
rep('<filter id="w" ', '<filter id="w${N}" ')
rep('<g class="ink" filter="url(#w)">', '<g class="ink" filter="url(#w${N})">')

# ---------- Blender shots: frame sequences, labels follow the model ----------
a, b = s.index("function model(shot"), s.index("// ---------- Three.js globe")
s = s[:a] + '''function model(shot, labs = [], n = MODEL) {
  const seq = window.SEQ?.[shot];
  add(`<img data-model src="render/${seq ? `seq/${shot}/0000.jpg` : shot + ".png"}" width="1920" style="left:0;top:0">`);
  const img = S.lastElementChild;
  note(n);
  const items = labs.map(([k, t, dx = 0, dy = -110, cls]) => {
    svg(`<path stroke="#efe6cc" stroke-width="4"/><circle r="8" fill="#efe6cc"/>`); const g = S.lastElementChild;
    lab(0, 0, t, cls); return { g, l: S.lastElementChild, k, dx, dy };
  });
  const place = A => { for (const { g, l, k, dx, dy } of items) {
    const [x, y] = A[k], lx = clip(x + dx, 220, 1700), ly = clip(y + dy, 110, 880);
    g.firstElementChild.setAttribute("d", `M${x} ${y}L${lx} ${ly}`); g.lastElementChild.setAttribute("cx", x); g.lastElementChild.setAttribute("cy", y);
    l.style.left = lx + "px"; l.style.top = ly + "px";
  } };
  place(anchors(shot, 0));
  let on = 0;
  S.hooks.push(v => {
    place(anchors(shot, v));
    if (!seq) return;
    const i = frame(shot, v); if (i === on) return; on = i;
    const src = `render/seq/${shot}/${String(i).padStart(4, "0")}.jpg`, t = new Image(); t.src = src;
    pending3d.push(t.decode().then(() => { img.src = src; return img.decode(); }).catch(() => console.log("missing", src)));
  });
}

''' + s[b:]
a, b = s.index("/* o: view [lat, lon, dist]"), s.index("const satPos = m")
s = s[:a] + (H / "globe.js").read_text(encoding="utf-8") + s[b:]
rep("const track = (m0, m1, turn = true) => Array.from(", "const track = (m0, m1, turn = true) => Object.assign(Array.from(")
rep("turn ? R * 1.008 : o.r); });", "turn ? R * 1.008 : o.r); }), { m: [m0, m1] });")

# ---------- rows with their own motion ----------
row(2, '''2() { const me = [39.2, -76.9], pr = globe({ view: [30, -76, 34], shift: [-420, 60], sat: 2, span: [-7, 3], dots: [{ p: me, r: .14 }] });
  panel(960, 250, 860, 520, "received pitch"); dyn(u => pitch(1130, 330, 630, 360, .06 + .66 * u));
  dyn((u, v) => { const [x, y] = pr(...me); return [0, 1, 2].map(i => { const f = (v * .8 + i / 3) % 1; return `<circle cx="${x}" cy="${y}" r="${30 + 150 * f}" fill="none" stroke="#ffa040" stroke-width="5" opacity="${(1 - f) * Math.min(1, f * 6)}"/>`; }).join(""); });
  const [x, y] = pr(...me); lab(x, y + 70, "receiver", "dark"); pr.pin(me); note("illustration · tone curve schematic"); },''')
row(4, '''4() { model("r04"); const x = 460;
  dyn((u, v) => { const A = anchors("r04", v), a = A.top, b = A.bottom, k = sm((u - .15) * 3), y = a[1] + (b[1] - a[1]) * k;
    return u < .15 ? "" : `<path d="M${a[0]} ${a[1]}H${x - 20}M${x} ${a[1]}V${y}M${x - 18} ${a[1] + 26}L${x} ${a[1]}L${x + 18} ${a[1] + 26}M${x - 18} ${y - 26}L${x} ${y}L${x + 18} ${y - 26}${k > .98 ? `M${b[0]} ${b[1]}H${x - 20}` : ""}" fill="none" stroke="#f2c14e" stroke-width="6"/>`; }, 5);
  lab(x - 120, 540, "58 cm", "red"); },''')
row(6, '''6() { bg("desk"); card(180, 150, 1560, `<div class="kick">File note · keep for later</div><div style="height:560px"></div>`, -.6, 2);
  dyn(u => (`<path d="M520 330V690H1560" fill="none" stroke="#1d1b17" stroke-width="4"/>` + pitch(520, 330, 1040, 360, .1 + .9 * sm(u * 1.35))).replace(/#f2c14e/, "#b8301f").replace(/#f2efe4/g, "#1d1b17").replace(/<text/g, '<text fill="#1d1b17"').replace(/style="font:700 24px Consolas"/g, 'style="font:700 24px Consolas;fill:#1d1b17"'), 5);
  tape(880, 128); stamp(1150, 190, "COME BACK TO THIS"); },''')
row(17, '''17() { model("r17", [["batt", "power supply", 0, -290, "red"]], "reconstruction · inner layout simplified");
  dyn(u => `<rect x="460" y="800" width="1000" height="62" fill="#10171b" stroke="#efe6cc" stroke-width="4"/><rect x="460" y="800" width="${1000 * 51 / 83.6 * sm((u - .3) * 2.4)}" height="62" fill="#f2c14e"/>`, 5);
  lab(765, 831, "51 kg power", "dark"); lab(1265, 831, "rest", "dark"); lab(960, 755, "total 83.6 kg"); },''')
rep('globe({ view: [35, 60, 36], shift: [-380, 40], sat: 8,', 'globe({ view: [35, 60, 36], shift: [-380, 40], sat: 8, span: [-7, 6],')
rep('''  svg(sq(470, 5, "#f2c14e") + sq(700, 10, "#7fd0e8"), 6); lab(''', '''  dyn((u, v) => [[470, 5, "#f2c14e"], [700, 10, "#7fd0e8"]].map(([y, n, c]) => { const p = 760 / n, off = (v * 90) % p;
    return `<clipPath id="sq${y}"><rect x="1000" y="${y - 110}" width="480" height="140"/></clipPath><g clip-path="url(#sq${y})"><path d="M${1000 - off - p} ${y}${Array.from({ length: n + 2 }, () => `h${p / 2}v-80h${p / 2}v80`).join("")}" fill="none" stroke="${c}" stroke-width="7"/></g>`; }).join("")); lab(''')

# row 25: arc grows, counter climbs, warhead breaks up late
rep('lines: [{ pts: arc(0, .93), r: .06 }]', 'lines: [{ pts: arc(0, .93), r: .06, at: .04, dur: .68 }]')
rep('extra: s => { for (let i = 0; i < 14; i++) { const m', 'extra: s => { const bits = []; for (let i = 0; i < 14; i++) { const m')
rep('multiplyScalar(.28)); s.add(m); } } });',
    'multiplyScalar(.28)); s.add(m); bits.push([m, m.position.clone(), arc(.93, .94)[0]]); }\n'
    '      return (u, v) => bits.forEach(([m, to, from], i) => { const k = sm((u - .72) * 4); m.visible = u > .72; m.position.copy(from).lerp(to, k); m.rotation.set(v * (1 + i % 3), v * .7 * i % 6, 0); }); } });')
rep('const p = pr(...a), q = pr(...b); lab(p[0], p[1] + 60, "Tyura-Tam", "dark"); lab(q[0] + 40, q[1] + 70, "Kamchatka", "dark");\n  clock("6,500 km", "21 AUGUST 1957"); lab(q[0] + 60, q[1] - 190, "dummy warhead broke up", "red");',
    'const p = pr(...a), q = pr(...b); lab(p[0], p[1] + 60, "Tyura-Tam", "dark"); pr.pin(a); lab(q[0] + 40, q[1] + 70, "Kamchatka", "dark"); pr.pin(b);\n'
    '  clock("0 km", "21 AUGUST 1957"); const km = S.lastElementChild.querySelector("b"); live(u => km.textContent = (Math.round(65 * sm((u - .04) / .68)) * 100).toLocaleString("en-US") + " km");\n'
    '  lab(q[0] + 60, q[1] - 190, "dummy warhead broke up", "red"); pr.pin(b);')

row(29, '''29() { model("r29", [["late", "engines late to fire", -700, -330, "red"]], "model reconstruction · schematic"); stamp(1230, 300, "FUEL SYSTEM FAULT", 54); },''')
rep('sat: 62, satScale: 1.5,', 'sat: 62, span: [-62, 33], satScale: 1.5,')
rep('sat: PER, turn: false, satScale: 1.4,', 'sat: PER, span: [-17, 2], turn: false, satScale: 1.4,')
rep('const [x, y] = pr(...SITE); lab(x, y + 260, "launch site");', 'const [x, y] = pr(...SITE); lab(x, y + 260, "launch site"); pr.pin(SITE);')
rep('globe({ view: [25, 20, 48], sat: 30,', 'globe({ view: [25, 20, 48], sat: 30, span: [-30, 22], pop: true, move: [-4, -45, 1.1],')

# row 39: the trace pulses in step with the flashes in the render (sin(5 pi u)^4)
a = s.index('  panel(1240, 620, 560, 250, "brightness");')
b = s.index('lab(1520, 845, "one cycle', a)
s = s[:a] + '''  panel(1240, 620, 560, 250, "brightness");
  dyn(u => { const f = x => 810 - 110 * Math.sin(x * Math.PI * 5) ** 4, pt = x => `${1270 + x * 500} ${f(x)}`;
    return `<path d="M${Array.from({ length: Math.floor(u * 200) + 2 }, (_, i) => pt(Math.min(u, i / 200))).join("L")}" fill="none" stroke="#f2c14e" stroke-width="7"/><circle cx="${1270 + u * 500}" cy="${f(u)}" r="12" fill="#e0503c"/>`; }); ''' + s[b:]

rep('globe({ view: [30, 40, 50], sat: 140,', 'globe({ view: [30, 40, 50], sat: 140, span: [-115, 0],')
rep('sat: 40, satScale: 1.3, lines:', 'sat: 40, span: [-34, 28], satScale: 1.3, lines:')
a = s.index('  svg(`<rect x="1130" y="${760 - 460 * 83.6 / 508}"')
b = s.index('  lab(1240, 640, "83.6 kg")', a)
s = s[:a] + '''  dyn(u => { const bar = (x, kg, c, k) => `<rect x="${x}" y="${760 - 460 * kg / 508 * k}" width="220" height="${460 * kg / 508 * k}" fill="${c}"/>`;
    return bar(1130, 83.6, "#ffd9a0", sm((u - .3) * 4)) + bar(1470, 508, "#ff5a32", sm((u - .45) * 3)) + `<path d="M1060 760H1760" stroke="#efe6cc" stroke-width="5"/>`; });
''' + s[b:]
rep('''stamp(1220, 700, "HEARINGS", 60); },''', '''stamp(1220, 700, "HEARINGS", 60);
  const nums = [...S.querySelectorAll(".card .q")].slice(1); live(u => { nums.forEach((q, i) => { const at = [.38, .6][i]; q.style.opacity = clip((u - at) * 20); q.textContent = Math.round([6, 73][i] * sm((u - at) * [5, 3.5][i])); }); }); },''')
rep('globe({ view: [18, -60, 58], shift: [-330, 20], extra: s => { for', 'globe({ view: [18, -60, 58], shift: [-330, 20], move: [14, -50, 1.1], extra: s => { const belts = []; for')
rep('m.rotation.x = Math.PI / 2; s.add(m); } } });',
    'm.rotation.x = Math.PI / 2; s.add(m); belts.push(m); }\n'
    '    return (u, v) => belts.forEach((m, i) => { m.material.opacity = .3 * sm((u - .45 - .1 * i) * 4) * (.85 + .15 * Math.sin(v * 3 + i * 2)); m.scale.setScalar(1 + .025 * Math.sin(v * 2 + i)); }); } });')

# row 71: the viewing cone follows the satellite
a = s.index("\n71() {") + 1
b = s.index('  lab(420, 260, "spy satellites")', a)
s = s[:a] + '''71() { const m0 = 2, g = satGround(m0, false);
  globe({ view: [g[0] - 30, g[1] - 14, 40], shift: [120, 200], sat: m0, span: [-3, 2.5], satScale: 1.6, extra: s => {
      const mat = o => new THREE.MeshBasicMaterial({ color: "#7fd0e8", transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1, 48, 1, true), mat(.3)), foot = new THREE.Mesh(new THREE.TorusGeometry(1.3, .04, 8, 96), mat(1)); s.add(cone, foot);
      return (u, v, craft) => { const p = craft.position, q = p.clone().setLength(R * 1.005), d = p.clone().sub(q), L = d.length();
        cone.scale.y = L; cone.position.copy(q).addScaledVector(d, .5); cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        foot.position.copy(q); foot.lookAt(q.clone().multiplyScalar(2)); foot.scale.setScalar(1 + .05 * Math.sin(v * 5)); }; } });
''' + s[b:]

rep('''74() { bg("board"); lab(960, 130, "back to that sliding tone"); panel(360, 230, 1200, 620, "received pitch"); svg(pitch(580, 320, 880, 430, .62), 6); },''',
    '''74() { bg("board"); lab(960, 130, "back to that sliding tone"); panel(360, 230, 1200, 620, "received pitch"); dyn(u => pitch(580, 320, 880, 430, .08 + .87 * u)); },''')
# row 75: Doppler, seen from beside the moving source: each crest drifts back as it grows
row(75, '''75() { chalk(T(960, 150, "Doppler shift", 90, YEL) + arrow(1150, 520, 1330, 520, "r")
  + T(1630, 760, "ahead: crests squeezed,", 44) + T(1630, 820, "higher pitch", 56, YEL) + T(260, 760, "behind: stretched,", 44) + T(260, 820, "lower pitch", 56, YEL)); note("schematic · Guier and Weiffenbach");
  dyn((u, v) => { const T0 = .5, c = 130, vs = 75, ph = v % T0;
    return Array.from({ length: 8 }, (_, i) => { const age = ph + i * T0, r = c * age; return `<circle cx="${1100 - vs * age}" cy="520" r="${r}" fill="none" stroke="#f2efe4" stroke-width="5" opacity="${clip((340 - r) / 120) * clip(r / 30)}"/>`; }).join("")
      + `<g class="c r" style="fill:none;stroke:#e0503c;stroke-width:6">${ballSat(1100, 520, 24, "r")}</g>`; }, 2); },''')
rep('sat: 78, turn: true,', 'sat: 78, span: [-10, 8], turn: true,')
rep('panel(960, 230, 860, 560, "measured pitch → orbit"); svg(pitch(1130, 310, 630, 390, 1, true), 6);',
    'panel(960, 230, 860, 560, "measured pitch → orbit"); dyn(u => pitch(1130, 310, 630, 390, .08 + .92 * sm(u * 1.3), u > .12));')
rep('sat: 79, turn: true, satScale: 1.4,', 'sat: 79, span: [-9, 6], close: true, turn: true, satScale: 1.4,')
rep('const [x, y] = pr(...me); lab(x, y - 130, "?", "red");', 'const [x, y] = pr(...me); lab(x, y - 130, "?", "red"); pr.pin(me);')
rep('globe({ view: [30, -45, 28], shift: [-250, 0], rings:', 'globe({ view: [30, -45, 28], shift: [-250, 0], close: true, rings:')
rep('g.rotateX(Math.PI / 2 - .6); s.add(g); } });',
    'g.rotateX(Math.PI / 2 - .6); s.add(g); const home = g.position.clone();\n'
    '    return (u, v) => g.position.copy(xyz(me[0], me[1] - 2.4 * (1 - sm(u / .75)), R * 1.03 + .05 * Math.sin(v * 2))); } });')
rep('lab(x, y + 140, "submarine (marker)", "dark");', 'lab(x, y + 140, "submarine (marker)", "dark"); pr.pin(me);')
rep('globe({ view: [39, -77, 24], dots:', 'globe({ view: [39, -77, 24], move: [12, 18, 1.9], span: [-10, 7], dots:')
rep('const [x, y] = pr(...me); lab(x, y + 150, "you are here");', 'const [x, y] = pr(...me); lab(x, y + 150, "you are here"); pr.pin(me);')

# boards that repeat the previous board: those strokes are already there
box = 'P("M760 760L880 320H1040L1160 760Z") + P("M810 580H1110M860 400H1060")'
a = s.index("\n12() {")
s = s[:a] + s[a:].replace(box, f"`<g class=\"old\">` + {box} + `</g>`", 1)
rep('return circ(x, 450, 80, last ? "y" : "") + (i ?', 'return (last ? "" : `<g class="old">`) + circ(x, 450, 80, last ? "y" : "") + (i ?')
rep('T(x, 610, d, 40, YEL) + T(x, 680, n, 36); }).join("")', 'T(x, 610, d, 40, YEL) + T(x, 680, n, 36) + (last ? "" : "</g>"); }).join("")')
rep('chalk(T(960, 150, "changes went much further", 76) +', 'chalk((k ? `<g class="old">` : "<g>") + T(960, 150, "changes went much further", 76) + "</g>" +')

i = s.index("// ---------- build ----------")
j = s.index("</script>", i)
s = s[:i] + (H / "anim.js").read_text(encoding="utf-8") + s[j:]
(H / "index.html").write_text(s, encoding="utf-8")
print("index.html ok")
