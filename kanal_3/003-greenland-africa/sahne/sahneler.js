// One scene per sentence: scenes()[id](q, t, w). q(a, b): 0..1 progress between fractions a..b of the spoken line
// (12 fps steps); t: seconds since the line began (smooth, for camera and 3D); w(word): fraction where a word starts.
// Scene table with sources: ../SENARYO.md. All areas and ratios are computed here from Natural Earth (see ../harita/hesap.mjs).
import * as M from './motor.js';
const { C, D, W, clamp, smooth, mix, table, view, text, width, panel, chip, tag, fade, pop, arrow, stamp, counter, card, para, bars,
  merc, equalEarth, gallPeters, ortho, shape, graticule, world, area, areaAf, moved, along, pin, globe3, orange3, unwrap3, mercY } = M;
const RAD = Math.PI / 180;

export function scenes() {
  const S = {}, g = () => M.g;
  const start = (o) => { table(); view(o); };
  // ---------- shared pieces ----------
  const HM = () => merc(215, [0, 0], 960, 700, -10);                       // the hook map (same framing in h1 and p1)
  const GE = [-24, 4];                                                    // Greenland's rigid-move target, beside Africa
  const N = D.n;                                                          // 10m features: numbers match harita/hesap.mjs
  const trueRatio = N.af.reduce((s, f) => s + d3.geoArea(f), 0) / d3.geoArea(N.gr);   // 14.03
  const infl = (proj, f) => area(proj, f) / (d3.geoArea(f) * proj.scale() ** 2);      // mean Mercator area stretch
  const inflAf = (proj) => N.af.reduce((s, f) => s + area(proj, f), 0) / (N.af.reduce((s, f) => s + d3.geoArea(f), 0) * proj.scale() ** 2);
  const areaAfN = (proj) => N.af.reduce((s, f) => s + area(proj, f), 0);
  const sec2 = (lat) => 1 / Math.cos(lat * RAD) ** 2;
  const fmt = (x, d = 1) => '×' + x.toFixed(d);
  const hi = (...pairs) => new Map(pairs);
  // same-km² square (side in degrees of latitude), edges densified so parallels stay parallels
  const sq = (lat, lon = -30, side = 8) => {
    const w = side / Math.cos(lat * RAD) / 2, h = side / 2, r = [], n = 24;
    for (let i = 0; i <= n; i++) r.push([lon - w, lat - h + side * i / n]);
    for (let i = 1; i <= n; i++) r.push([lon - w + 2 * w * i / n, lat + h]);
    for (let i = 1; i <= n; i++) r.push([lon + w, lat + h - side * i / n]);
    for (let i = 1; i <= n; i++) r.push([lon + w - 2 * w * i / n, lat - h]);
    return { type: 'Polygon', coordinates: [r] };
  };
  const latLine = (proj, lat, label, color = C.brass, p = 1) => {
    const [, y] = proj([0, lat]); g().save(); g().setLineDash([14, 10]); g().strokeStyle = color; g().lineWidth = 3;
    g().beginPath(); g().moveTo(60, y); g().lineTo(60 + 1800 * p, y); g().stroke(); g().restore();
    if (p > .6) chip(label, 420, y - 30, 26, color);
  };
  const quizCards = (q, cues, glow = -1) => {
    ['A  2', 'B  5', 'C  14'].forEach((s, i) => pop(cues[i], 520 + i * 440, 790, () => {
      const on = i === glow; panel(520 + i * 440 - 170, 720, 340, 140, 22, on ? C.brass : 'rgba(217,178,106,.5)');
      if (on) { g().fillStyle = 'rgba(217,178,106,.22)'; g().fillRect(520 + i * 440 - 170, 720, 340, 140); }
      text(s, 520 + i * 440, 815, 76, on ? C.brass : C.ink, 700);
    }));
  };
  const qTag = (x, y, s, p) => pop(p, x, y, () => chip(s, x, y, 34, C.brass));
  const ship = (x, y, s = 1, a = 0) => {
    g().save(); g().translate(x, y); g().rotate(a); g().scale(s, s); g().fillStyle = C.land; g().strokeStyle = C.navy; g().lineWidth = 3;
    g().beginPath(); g().moveTo(-40, 0); g().lineTo(40, 0); g().lineTo(28, 18); g().lineTo(-28, 18); g().closePath(); g().fill(); g().stroke();
    g().beginPath(); g().moveTo(0, -2); g().lineTo(0, -62); g().lineTo(30, -12); g().closePath(); g().fillStyle = C.brass; g().fill(); g().stroke(); g().restore();
  };
  const compass = (cx, cy, r, heading, p = 1) => {
    g().save(); g().translate(cx, cy); g().strokeStyle = C.brass; g().lineWidth = 4; g().beginPath(); g().arc(0, 0, r, 0, 7); g().stroke();
    ['N', 'E', 'S', 'W'].forEach((s, i) => { const a = i * Math.PI / 2; text(s, Math.sin(a) * (r + 36), -Math.cos(a) * (r + 36) + 14, 40, C.brass, 700); });
    for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, l = i % 4 ? 12 : 26; g().beginPath(); g().moveTo(Math.sin(a) * r, -Math.cos(a) * r); g().lineTo(Math.sin(a) * (r - l), -Math.cos(a) * (r - l)); g().stroke(); }
    g().rotate(heading * RAD * p); g().fillStyle = C.gr; g().beginPath(); g().moveTo(0, -r * .82); g().lineTo(18, 0); g().lineTo(-18, 0); g().fill();
    g().fillStyle = C.land; g().beginPath(); g().moveTo(0, r * .82); g().lineTo(18, 0); g().lineTo(-18, 0); g().fill(); g().restore();
  };
  // rhumb line (constant heading 45°, NE) between A and B: straight on Mercator
  const A = [-75, 13], LOX = (p) => { const y = mercY(A[1]) + p * (mercY(75) - mercY(A[1])); return [A[0] + (y - mercY(A[1])) / RAD, Math.atan(Math.sinh(y)) / RAD]; };
  const B = LOX(1);
  const loxLine = (n = 1) => ({ type: 'LineString', coordinates: d3.range(0, n + .001, .01).map((p) => LOX(Math.min(p, n))) });
  const strokeGeo = (proj, geo, color, lw, dash) => { const path = d3.geoPath(proj, g()); g().save(); if (dash) g().setLineDash(dash); g().beginPath(); path(geo); g().strokeStyle = color; g().lineWidth = lw; g().lineCap = 'round'; g().stroke(); g().restore(); };
  const ruler = (ax, ay, bx, by) => { g().save(); g().translate(ax, ay); g().rotate(Math.atan2(by - ay, bx - ax)); g().globalAlpha = .75; g().fillStyle = C.brass; g().fillRect(-30, 16, Math.hypot(bx - ax, by - ay) + 60, 22); g().restore(); };
  const port = (proj, ll, s) => { const [x, y] = proj(ll); g().fillStyle = C.ink; g().beginPath(); g().arc(x, y, 9, 0, 7); g().fill(); chip(s, x - 40, y + 34, 26); };
  const voteBoard = (cx, cy, p, hl = -1) => {
    panel(cx - 520, cy - 170, 1040, 340, 24);
    text('UN GENERAL ASSEMBLY · 4 SEP 2026', cx, cy - 110, 30, C.brass, 700);
    [['FOR', 164, C.af], ['AGAINST', 1, C.gr], ['ABSTAINED', 6, C.mute]].forEach(([s, n, col], i) => {
      const x = cx - 340 + i * 340; text(s, x, cy - 40, 30, col, 700);
      text(String(Math.round(n * smooth(p))), x, cy + 80, 110, i === hl ? C.brass : C.ink, 700);
    });
  };
  const hall = (cx, cy, s = 1, lit = 0) => { // drawn assembly hall icon: rows of seats
    for (let r = 0; r < 6; r++) for (let i = 0; i <= 14 + r * 3; i++) {
      const a = Math.PI + Math.PI * i / (14 + r * 3), rr = (120 + r * 40) * s, on = ((i * 7 + r * 3) % 5) < lit * 5;
      g().fillStyle = on ? C.af : 'rgba(246,239,224,.4)'; g().beginPath(); g().arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 9 * s, 0, 7); g().fill();
    }
    g().fillStyle = C.brass; g().fillRect(cx - 70 * s, cy - 30 * s, 140 * s, 40 * s);
  };
  const quote = (cx, cy, lines, who, p, w = 1440, size = 46) => pop(p, cx, cy, () => {
    const h = lines.length * size * 1.35 + 130; panel(cx - w / 2, cy - h / 2, w, h, 24);
    lines.forEach((s, i) => text(s, cx, cy - h / 2 + 80 + i * size * 1.35, size, C.ink, 600)); text(who, cx, cy + h / 2 - 34, 30, C.brass, 600);
  });
  const greenAt = (to) => moved(D.gr, D.grC, to);
  const sheet = (x, y, w, h) => { g().fillStyle = '#efe6d2'; g().fillRect(x, y, w, h); g().strokeStyle = 'rgba(0,0,0,.25)'; g().lineWidth = 2; g().strokeRect(x, y, w, h); };
  const clipRect = (x, y, w, h, fn) => { g().save(); g().beginPath(); g().rect(x, y, w, h); g().clip(); fn(); g().restore(); };
  const lock = (cx, cy, closed) => {
    g().strokeStyle = C.brass; g().lineWidth = 12; g().beginPath(); g().arc(cx, cy - 40 - (closed ? 0 : 26), 42, Math.PI, 0); g().stroke();
    g().fillStyle = C.brass; g().beginPath(); g().roundRect(cx - 62, cy - 40, 124, 100, 14); g().fill();
  };
  const cityGrid = (x, y, w, h, z, ang) => { // drawn street grid (illustration)
    clipRect(x, y, w, h, () => {
      g().fillStyle = '#e9e2d2'; g().fillRect(x, y, w, h); g().save(); g().translate(x + w / 2, y + h / 2); g().scale(z, z); g().rotate(ang);
      g().strokeStyle = '#ffffff'; g().lineWidth = 14; for (let i = -12; i <= 12; i++) { g().beginPath(); g().moveTo(i * 70, -900); g().lineTo(i * 70, 900); g().stroke(); g().beginPath(); g().moveTo(-900, i * 70); g().lineTo(900, i * 70); g().stroke(); }
      g().fillStyle = '#b9d8a8'; g().fillRect(-140 + 4, -140 + 4, 132, 132); g().fillStyle = '#9cc3e6'; g().fillRect(70 + 4, 0 + 4, 62, 132); g().restore();
    });
  };

  // ---------- hook ----------
  S.h1 = (q, t, w) => {
    const P = HM(), [gx, gy] = P(D.grC), [ax, ay] = P([20, 5]);
    start({ fx: 960, fy: 450, punch: [[w('Greenland'), 1.45, gx, gy], [w('Africa'), 1.45, ax, ay - 60]] });
    world(P); pop(q(.1, .25), gx + 40, gy + 120, () => chip('GREENLAND', gx + 40, gy + 120, 30, C.gr));
    pop(q(.62, .78), ax, ay - 40, () => chip('AFRICA', ax, ay - 40, 30, C.af));
  };
  S.h2 = (q, t, w) => {
    const P = HM(), [gx, gy] = P(D.grC), to = P([-38, 8]), p = smooth(q(.05, .55));
    start({ zoom: .03, punch: [[w('Africa'), 1.12, 960, 400], [w('bigger'), 1.15, 1300, 320]] });
    world(P, { gr: 'rgba(255,111,89,.25)' });
    g().save(); g().translate((to[0] - gx) * p, (to[1] - gy) * p); shape(P, D.gr, C.gr, C.ink, 2); g().restore();
    const aG = area(P, N.gr), aA = areaAfN(P), m = Math.max(aG, aA);
    pop(q(.5, .62), 1340, 280, () => bars(1060, 90, 560, 'AREA ON THIS MAP', [
      { name: 'Greenland', v: aG / m, label: Math.round(aG / aA * 100) + '%', color: C.gr }, { name: 'Africa', v: aA / m, label: '100%', color: C.af }], q(.55, .8)));
  };
  S.h3 = (q, t, w) => {
    const P = HM(); start({ zoom: .03, punch: [[w('real'), 1.15, 960, 240], [w('Two?'), 1, 960, 470], [w('Five?'), 1, 960, 470], [w('Fourteen?'), 1.18, 960, 600]] });
    fade(.55, () => world(P));
    panel(410, 130, 1100, 170, 24); text('Africa = how many Greenlands?', 960, 238, 62, C.ink, 700);
    quizCards(q, [q(w('Two?'), w('Two?') + .06), q(w('Five?'), w('Five?') + .06), q(w('Fourteen?'), w('Fourteen?') + .06)]);
  };
  S.h4 = (q, t) => {
    const P = HM(); start({ zoom: .035, fx: 960, fy: 790 });
    fade(.4, () => world(P)); quizCards(q, [1, 1, 1]);
    const k = Math.floor(t * 3) % 3; g().strokeStyle = C.ink; g().lineWidth = 5; g().beginPath(); g().roundRect(520 + k * 440 - 176, 714, 352, 152, 24); g().stroke();
    pop(1, 960, 400, () => chip('pick one', 960, 400, 56, C.brass));
  };
  S.h5 = (q, t, w) => {
    const u = w('United Nations'); start({ zoom: .025, punch: [[u, 1.15, 960, 470]] });
    if (q(0, u) < 1) { fade(.35, () => world(HM())); card(960, 260, 'Not just a puzzle', null, q(0, .15), 80); hall(960, 720, .75, q(0, 1) * .3); }
    else { card(960, 240, '4 SEP 2026', 'United Nations General Assembly', 1, 100); hall(960, 740, .85, (Math.floor(t * 6) % 5) / 5); }
  };
  S.h6 = (q, t) => {
    const P = HM(), [gx, gy] = P(D.grC), lift = smooth(q(.2, .7));
    start({ fx: gx, fy: gy, zoom: .04, scale: 1.25 });
    world(P, { gr: 'rgba(255,111,89,.2)' });
    g().save(); g().translate(18 * lift, 26 * lift); shape(P, D.gr, 'rgba(0,0,0,.35)', null); g().restore();
    g().save(); g().translate(gx, gy - 30 * lift); g().scale(1 + .06 * lift, 1 + .06 * lift); g().translate(-gx, -gy); shape(P, D.gr, C.gr, C.ink, 2); g().restore();
  };
  // Greenland moved rigidly south on the globe (left, real 3D) and re-projected on Mercator (right)
  const moveScene = (p, q, extra) => {
    const at = along(D.grC, GE, p), G = greenAt(at), vc = along([-30, 48], [-10, 12], p);
    const Pg = globe3({ cx: 520, cy: 470, r: 340, lon: vc[0] + 6 * Math.sin(M.K.t * .4), lat: vc[1], tex: 'ghost' });
    shape(Pg, G, C.gr, C.ink, 2);
    const P = merc(205, [0, 0], 1390, 650, 10);
    panel(990, 110, 820, 740, 18);
    clipRect(1000, 120, 800, 720, () => { world(P, { gr: false }); shape(P, D.gr, null, 'rgba(255,111,89,.8)', 2); shape(P, G, C.gr, C.ink, 2); });
    text('ON THE MAP', 1030, 168, 30, C.brass, 700, 'left');
    pop(q(.1, .25), 520, 830, () => chip('same land, moved', 520, 830, 30, C.brass));
    extra?.(P, G, Pg);
  };
  S.h7 = (q, t, w) => { start({ scale: 1.2, fx: 520, fy: 470, zoom: .02, punch: [[w('smaller'), 1, 960, 450]] }); moveScene(smooth(q(.05, .97)), q); };
  S.h8 = (q, t, w) => {
    start({ zoom: .02 });
    moveScene(1, q, (P) => {
      pop(q(w('fourteen'), w('fourteen') + .08), 1400, 380, () => counter(1400, 380, 'AFRICA ÷ GREENLAND, REAL', fmt(trueRatio, 0), C.af, 110));
      if (q(w('picked'), 1) > 0) { fade(.92, () => { g().fillStyle = C.sea2; g().fillRect(-200, 650, 2400, 300); }); quizCards(q, [1, 1, 1], 2); }
    });
  };
  S.h9 = (q, t, w) => {
    const P = merc(330, [0, 0], 960, 470, 5), G = greenAt(GE), [gx, gy] = P(GE), [ax, ay] = P([20, 2]);
    start({ zoom: .025, punch: [[w('Greenland'), 1.3, gx, gy]] });
    world(P, { gr: false }); shape(P, G, C.gr, C.ink, 2);
    const n1 = 30 * smooth(q(.05, .35)), n2 = 2.2 * smooth(q(w('Greenland') + .05, .9));
    pop(q(.03, .12), ax + 60, ay + 170, () => counter(ax + 60, ay + 170, 'AFRICA', `${Math.round(n1)} million km²`, C.af, 58));
    pop(q(w('Greenland'), w('Greenland') + .1), gx - 340, gy, () => counter(gx - 340, gy, 'GREENLAND', `${n2.toFixed(1)} million km²`, C.gr, 58));
  };
  S.h10 = (q, t, w) => {
    const why = w('why'), p = smooth(q(0, .3));
    start({ zoom: .025 });
    if (q(0, why) < 1) {
      const P = HM(), G = greenAt(along(GE, D.grC, p));
      world(P, { gr: false }); shape(P, G, C.gr, C.ink, 2);
      pop(q(.05, .2), 960, 160, () => chip('the land never changed', 960, 160, 40, C.brass));
    } else {
      globe3({ cx: 960, cy: 470, r: 330, lon: -20 + t * 8, lat: 30 });
      qTag(520, 300, 'why draw it this way?', q(why, why + .1)); qTag(1400, 640, 'why not draw it right?', q(w('And why'), w('And why') + .1));
    }
  };

  // ---------- orange ----------
  S.o1 = (q, t) => {
    start({ zoom: .015 }); tag('MODEL');
    const p = smooth(q(0, .6)); orange3({ p: 0, at: [mix(-5, 0, p), 0, 0], spin: mix(-260, 0, p) + t * 6, az: 6 * Math.sin(t * .3), el: 14, dist: 6.8 });
    pop(q(.6, .8), 960, 850, () => chip('an orange', 960, 850, 34, C.orange));
  };
  S.o2 = (q, t, w) => {
    const pr = w('press'); start({ zoom: .015, punch: [[pr, 1.2, 960, 460]] }); tag('MODEL');
    orange3({ p: .38 * smooth(q(pr, 1)), spin: t * 10, az: -10 + t * 3, el: 16, dist: 6.5 });
    pop(q(.05, .2), 960, 790, () => chip('grid painted on the skin', 960, 790, 32, C.brass));
  };
  S.o3 = (q, t, w) => {
    const wp = w('warps'); start({ zoom: .02, punch: [[wp, 1.2, 1000, 470]] }); tag('MODEL');
    orange3({ p: mix(.38, 1, smooth(q(0, .6))), wrinkle: smooth(q(wp - .1, wp + .1)), az: 0, el: 50 - t * 2, dist: 12.5, look: [0, -.2, 0] });
    pop(q(.35, .45), 700, 180, () => chip('tears', 700, 180, 36, C.gr)); pop(q(wp, wp + .1), 1250, 180, () => chip('bunches', 1250, 180, 36, C.gr));
  };
  S.o4 = (q, t, w) => {
    const pp = w('Paper'); start({ zoom: .02, punch: [[pp, 1.12, 1200, 470]] });
    globe3({ cx: 600, cy: 440, r: 300, lon: 10 + t * 7, lat: 25 });
    g().save(); g().translate(1450, 470); g().rotate(-.06); sheet(-260, -200, 520, 400); g().restore();
    pop(q(pp, pp + .1), 1450, 740, () => chip('paper: flat', 1450, 740, 34, C.brass));
    pop(q(.35, .5), 600, 800, () => chip('curves every way', 600, 800, 34, C.brass));
  };
  S.o5 = (q, t, w) => {
    const qu = w('question'); start({ zoom: .015, punch: [[qu, 1.4, 960, 250]] }); tag('simplified');
    unwrap3({ s: 2 * smooth(q(0, .7)), lon0: 10, az: 18 * (1 - smooth(q(0, .7))) + 2 * Math.sin(t * .5), el: 6, dist: mix(7.5, 13.5, smooth(q(0, .7))), look: [0, .9 * smooth(q(0, .7)), 0] });
    pop(q(qu, qu + .1), 960, 150, () => chip('squares change size', 960, 150, 34, C.brass));
  };
  S.o6 = (q, t, w) => {
    const sz = w('sizes'); start({ zoom: .02 });
    const one = q(sz, sz + .15) > 0 ? Math.floor(t * 1.5) % 2 : 0;
    [['ANGLES', C.af], ['SIZES', C.gr]].forEach(([s, col], i) => {
      const x = 600 + i * 720; pop(q(i * .3, i * .3 + .12), x, 420, () => { panel(x - 260, 260, 520, 320, 26, col); text(s, x, 470, 96, col, 700); lock(x, 710, one === i); });
    });
    pop(q(.75, .9), 960, 820, () => chip('one map: not both', 960, 820, 36, C.brass));
  };

  // ---------- Mercator's choice ----------
  S.m1 = (q, t) => {
    start({ zoom: .02 }); const P = merc(190, [0, 0], 960, 560, -10), u = smooth(q(.1, .8));
    clipRect(0, 0, 160 + 1600 * u, 1080, () => { sheet(160, 80, 1600, 800); fade(.9, () => world(P, { sea: false, others: '#c9b892', af: false, gr: '#c9b892' })); });
    card(960, 470, '1569', 'Gerardus Mercator, Flemish mapmaker', q(0, .12), 130);
  };
  S.m2 = (q, t) => {
    start({ zoom: .025 }); fade(.35, () => world(HM(), { af: false, gr: C.dim }));
    for (let i = 0; i < 5; i++) { g().strokeStyle = 'rgba(220,230,255,.25)'; g().lineWidth = 3; g().beginPath(); for (let x = 300; x < 1620; x += 10) g().lineTo(x, 640 + i * 40 + Math.sin(x / 50 + t * 3 + i) * 8); g().stroke(); }
    ship(mix(700, 1200, q(0, 1)), 610 + Math.sin(t * 2) * 6, 2.2, Math.sin(t * 1.7) * .05);
    pop(q(.3, .45), 960, 260, () => chip('made for sailing', 960, 260, 44, C.brass));
  };
  S.m3 = (q, t, w) => {
    const ne = w('north-east'); start({ zoom: .025, punch: [[ne, 1.2, 960, 470]] }); tag('MODEL');
    compass(960, 470, 260, 45, smooth(q(ne - .05, ne + .15)));
    pop(q(ne, ne + .1), 1440, 300, () => chip('heading NE, held', 1440, 300, 36, C.gr));
  };
  S.m4 = (q, t) => {
    start({ zoom: .025 }); const Pg = globe3({ cx: 960, cy: 450, r: 380, lon: -28 + t * 3, lat: 38 });
    strokeGeo(Pg, loxLine(smooth(q(.15, .85))), C.gr, 7); port(Pg, A, 'A'); port(Pg, B, 'B');
    pop(q(.6, .75), 1500, 250, () => chip('steady NE course: a curve', 1500, 250, 34, C.gr));
  };
  S.m5 = (q, t, w) => {
    const st = w('straight'); start({ zoom: .02, punch: [[st, 1.1, 960, 450]] });
    if (q(0, st) < 1) { const Pg = globe3({ cx: 960, cy: 450, r: 380, lon: -25 + t * 3, lat: 38 }); strokeGeo(Pg, loxLine(), C.gr, 7); port(Pg, A, 'A'); port(Pg, B, 'B'); return; }
    const P = merc(250, [-22, 46], 960, 470, 0); world(P);
    const r = smooth(q(st + .05, .7)), [ax, ay] = P(A), [bx, by] = P(B);
    ruler(ax, ay, bx, by);
    strokeGeo(P, loxLine(r), C.gr, 7); port(P, A, 'A'); port(P, B, 'B');
    const s = smooth(q(.7, 1)), [sx, sy] = P(LOX(s)); if (q(.7, 1) > 0) ship(sx, sy - 10, .9, 0);
    pop(q(st, st + .1), 1450, 200, () => chip('same course: straight', 1450, 200, 34, C.gr));
  };
  S.m6 = (q, t, w) => {
    const ol = w('outline'); start({ zoom: .025, punch: [[ol, 1.1, 960, 470]] });
    const IS = D.world.find((f) => f.properties.name === 'Iceland');
    const Pg = d3.geoOrthographic().rotate([19, -65]).fitExtent([[300, 280], [760, 640]], IS), Pm = d3.geoMercator().fitExtent([[1160, 280], [1620, 640]], IS);
    shape(Pg, IS, C.land, C.ink, 2); shape(Pm, IS, C.land, C.ink, 2);
    text('on the globe', 530, 740, 34, C.mute, 600); text('on Mercator', 1390, 740, 34, C.mute, 600);
    pop(q(.1, .2), 960, 170, () => chip('small island: same outline', 960, 170, 38, C.af));
    if (q(ol, 1) > 0) for (const [P, x] of [[Pg, 0], [Pm, 1]]) { const [cx, cy] = P([-14.5, 66.2]); g().strokeStyle = C.brass; g().lineWidth = 4; g().beginPath(); g().arc(cx, cy, 40, -Math.PI / 2, 0); g().stroke(); text('90°', cx + 52, cy - 30, 28, C.brass, 700, 'left'); }
  };
  S.m7 = (q, t) => {
    const P = HM(), [gx, gy] = P(D.grC); start({ fx: gx, fy: gy, scale: 1.15, zoom: .04 }); world(P);
    const sw = Math.sin(t * 3) * .15 * (1 - q(.4, 1));
    pop(q(.35, .55), gx + 40, gy, () => { g().save(); g().translate(gx + 40, gy - 40); g().rotate(sw); panel(-130, 0, 260, 110, 16); text('PRICE:', 0, 46, 30, C.brass, 700); text('SIZE', 0, 92, 44, C.gr, 700); g().restore(); });
  };

  // ---------- the stretch ----------
  const meridians = (proj, color, lw = 3) => { for (let l = -180; l < 180; l += 20) strokeGeo(proj, { type: 'LineString', coordinates: d3.range(-89, 89.1, 2).map((f) => [l, f]) }, color, lw); };
  S.s1 = (q, t) => {
    start({ zoom: .02 }); const Pg = globe3({ cx: 960, cy: 470, r: 370, lon: t * 10, lat: 38 });
    meridians(Pg, `rgba(217,178,106,${.4 + .6 * q(.2, .5)})`, 3 + 3 * q(.2, .5));
    const [px, py] = Pg([0, 90]); pop(q(.55, .7), px, py - 40, () => chip('they meet at the pole', px, py - 50, 32, C.brass));
  };
  const SP = () => merc(240, [0, 0], 960, 760, 30);
  const stretchArrows = (P, p, vert) => {
    for (const lat of [10, 30, 50, 60, 70]) {
      const [x, y] = P([-30, lat]), L = 24 * Math.sqrt(sec2(lat)) * p;
      arrow(x, y, x + L * 2.2, y, C.brass, 5); arrow(x, y, x - L * 2.2, y, C.brass, 5);
      if (vert) { arrow(x + 200, y, x + 200, y - L * 1.4, C.gr, 5); arrow(x + 200, y, x + 200, y + L * 1.4, C.gr, 5); }
    }
  };
  S.s2 = (q, t, w) => {
    const st = w('stretched'); start({ zoom: .02, punch: [[st, 1.15, 960, 450]] }); const P = SP();
    world(P); meridians(P, 'rgba(217,178,106,.9)', 3);
    if (q(st, 1) > 0) stretchArrows(P, smooth(q(st, st + .3)), false);
    pop(q(.1, .25), 960, 140, () => chip('meridians: straight, parallel', 960, 140, 36, C.brass));
  };
  S.s3 = (q, t, w) => {
    const ud = w('up and down'); start({ zoom: .02, punch: [[ud, 1.15, 1100, 450]] }); const P = SP();
    world(P); stretchArrows(P, 1, q(ud, 1) > 0);
    pop(q(ud, ud + .1), 1450, 140, () => chip('same stretch up and down', 1450, 140, 34, C.gr));
  };
  const square = (P, lat, col = C.brass) => shape(P, sq(lat), col, C.ink, 2);
  S.s4 = (q, t, w) => {
    const ss = w('same size'); start({ zoom: .02 });
    const Pg = globe3({ cx: q(0, ss) < 1 ? 960 : 480, cy: 470, r: q(0, ss) < 1 ? 380 : 320, lon: -30 + Math.sin(t * .5) * 10, lat: 30 });
    for (const lat of [0, 30, 60]) square(Pg, lat, lat ? 'rgba(217,178,106,.55)' : C.brass);
    if (q(0, ss) >= 1) { panel(940, 110, 880, 780); clipRect(950, 120, 860, 760, () => { const P = merc(230, [0, 0], 1380, 800, 30); world(P); square(P, 0); }); text('ON THE MAP', 980, 170, 30, C.brass, 700, 'left'); }
    pop(q(.1, .25), 480, 830, () => chip('same km² everywhere', q(0, ss) < 1 ? 960 : 480, 830, 30, C.brass));
  };
  const squareScene = (q, t, lat0, lat1, punch) => {
    start({ zoom: .02, fy: 400, punch }); const P = SP(), lat = mix(lat0, lat1, smooth(q(.05, .6)));
    world(P); latLine(P, lat1, lat1 + '°N', C.brass, q(.3, .7)); square(P, 0, 'rgba(217,178,106,.4)'); square(P, lat);
    counter(1520, 300, 'DRAWN SIZE vs EQUATOR', fmt(sec2(lat), lat > 75 ? 0 : 1), C.ink, 96, 440);
  };
  S.s5 = (q, t) => { const P = SP(), [qx, qy] = P([-30, 0]); start({ zoom: .02, punch: [[.25, 1.5, qx, qy]] }); world(P); square(P, 0); counter(1520, 300, 'DRAWN SIZE vs EQUATOR', '×1', C.ink, 96, 440); pop(q(.3, .45), qx, qy - 60, () => chip('real size', qx, qy - 60, 30, C.brass)); };
  S.s6 = (q, t, w) => squareScene(q, t, 0, 60, [[w('four'), 1.3, 1520, 300]]);
  S.s7 = (q, t) => squareScene(q, t, 60, 70);
  S.s8 = (q, t) => squareScene(q, t, 70, 80);
  S.s9 = (q, t, w) => {
    const po = w('poles'); start({ zoom: .02, fy: 200, punch: [[po, 1.25, 960, 200]] }); const P = SP(); world(P);
    const v = q(0, .5) < 1 ? sec2(80 + 9.5 * smooth(q(0, .5))) : Infinity;
    counter(1450, 330, 'DRAWN SIZE vs EQUATOR', v === Infinity ? '∞' : fmt(v, 0), C.ink, 96, 440);
    if (q(po, 1) > 0) { const [, y] = P([0, 84]); g().save(); g().setLineDash([20, 14]); g().strokeStyle = C.gr; g().lineWidth = 5; g().beginPath(); g().moveTo(80, y); g().lineTo(1840, y); g().stroke(); g().restore();
      fade(q(po, po + .2), () => { const gr = g().createLinearGradient(0, y - 120, 0, y); gr.addColorStop(0, C.sea2); gr.addColorStop(1, 'rgba(13,29,49,0)'); g().fillStyle = gr; g().fillRect(0, y - 200, W, 200); });
      pop(q(po + .05, po + .15), 600, y + 50, () => chip('the map has to stop', 600, y + 50, 30, C.gr)); }
  };
  const GP = () => merc(300, [0, 0], 1100, 1070, 40);
  S.s10 = (q, t, w) => {
    const e = w('eighty-four'); start({ zoom: .02, fy: 520, punch: [[e, 1.12, 960, 470]] }); const P = GP(); world(P);
    latLine(P, 60, '60°N', C.brass, q(.3, .55)); latLine(P, 83.6, '83.6°N', C.brass, q(e - .05, e + .15));
  };
  S.s11 = (q, t, w) => {
    const s16 = w('sixteen'); start({ zoom: .02, fy: 520, punch: [[s16, 1.2, 1400, 330]] }); const P = GP(); world(P, { gr: C.gr });
    const path = d3.geoPath(P, g()); g().save(); g().beginPath(); path(D.gr); g().clip();
    const reveal = smooth(q(.05, .6));
    for (let lat = 59; lat < 84; lat++) { const [, y0] = P([0, lat]), [, y1] = P([0, lat + 1]); const k = clamp(Math.log(sec2(lat + .5)) / Math.log(70)); g().fillStyle = `rgba(${255},${Math.round(200 - 170 * k)},${Math.round(120 - 100 * k)},${reveal})`; g().fillRect(0, y1, W, y0 - y1 + 1); }
    g().restore(); shape(P, D.gr, null, C.ink, 2);
    pop(q(s16 - .02, s16 + .08), 1500, 330, () => counter(1450, 330, 'GREENLAND, MEAN STRETCH', fmt(infl(merc(1, [0, 0]), N.gr), 0), C.gr, 110, 520));
  };
  S.s12 = (q, t, w) => {
    const af = w('Africa'); const P = merc(300, [0, 0], 900, 470, -18); start({ zoom: .02, punch: [[af, 1.15, 900, 470]] }); world(P);
    pop(q(.3, .45), 1450, 330, () => counter(1450, 330, 'AFRICA, MEAN STRETCH', fmt(inflAf(merc(1, [0, 0])), 2), C.af, 110, 520));
  };
  S.s13 = (q, t) => {
    start({ zoom: .04 }); fade(.45, () => world(HM()));
    counter(600, 420, 'GREENLAND', fmt(infl(merc(1, [0, 0]), N.gr), 0), C.gr, 130, 480); counter(1320, 420, 'AFRICA', fmt(inflAf(merc(1, [0, 0])), 2), C.af, 130, 480);
    pop(q(.45, .6), 960, 760, () => chip('not huge: far north', 960, 760, 52, C.brass));
  };

  // ---------- round 2 ----------
  const pairMap = (f2, col2) => { const P = HM(); world(P, { af: false, hi: hi([f2, col2]) }); return P; };
  const toN = (f) => ({ [D.gr.id]: N.gr, [D.br.id]: N.br, [D.drc.id]: N.drc, [D.ru.id]: N.ru })[f.id] ?? f;
  const onMap = (P, a, b, na, nb, ca, cb) => { const x = area(P, toN(a)), y = area(P, toN(b)), m = Math.max(x, y); return [{ name: na, v: x / m, label: x >= y ? fmt(x / y) : '', color: ca }, { name: nb, v: y / m, label: y > x ? fmt(y / x) : '', color: cb }]; };
  const real = (a, b, na, nb, ca, cb) => { const x = d3.geoArea(toN(a)), y = d3.geoArea(toN(b)), m = Math.max(x, y); return [{ name: na, v: x / m, label: x >= y ? fmt(x / y) : '', color: ca }, { name: nb, v: y / m, label: y > x ? fmt(y / x) : '', color: cb }]; };
  S.q1 = (q, t) => { start({ zoom: .03 }); const P = pairMap(D.br, C.other); pin(P, D.grC, 'Greenland', 0, 120, 30, C.gr); pin(P, [-52, -10], 'Brazil', 0, 0, 30, C.other); pop(q(.5, .65), 960, 130, () => chip('which is bigger?', 960, 130, 44, C.brass)); };
  S.q2 = (q, t, w) => {
    const re = w('reality'); start({ zoom: .02, punch: [[re, 1.1, 1340, 400]] }); const P = pairMap(D.br, C.other);
    if (q(0, re) < 1) bars(1060, 100, 600, 'AREA ON THIS MAP', onMap(P, D.gr, D.br, 'Greenland', 'Brazil', C.gr, C.other), q(.05, .3));
    else bars(1060, 100, 600, 'REAL AREA', real(D.gr, D.br, 'Greenland', 'Brazil', C.gr, C.other), q(re, re + .3));
  };
  S.q3 = (q, t) => { start({ zoom: .03 }); const P = pairMap(D.drc, C.other); pin(P, D.grC, 'Greenland', 0, 120, 30, C.gr); pin(P, [23, -3], 'DR Congo', 0, 0, 30, C.other); pop(q(.5, .65), 960, 130, () => chip('which is bigger?', 960, 130, 44, C.brass)); };
  S.q4 = (q, t) => { start({ zoom: .025 }); const P = pairMap(D.drc, C.other); bars(1060, 100, 600, 'AREA ON THIS MAP', onMap(P, D.gr, D.drc, 'Greenland', 'DR Congo', C.gr, C.other), q(.05, .4)); };
  S.q5 = (q, t) => {
    start({ zoom: .025 }); pairMap(D.drc, C.other);
    pop(q(0, .1), 1360, 330, () => { panel(1060, 100, 600, 330); text('REAL AREA', 1090, 152, 30, C.brass, 700, 'left');
      [['DR Congo', 2.35, C.other], ['Greenland', 2.17, C.gr]].forEach(([n, v, col], i) => { const y = 200 + i * 100; text(n, 1090, y, 26, C.ink, 600, 'left'); g().fillStyle = col; g().fillRect(1090, y + 12, 360 * v / 2.35 * smooth(q(.1, .5)), 38); text(v.toFixed(2) + ' M km²', 1090 + 360 * v / 2.35 + 14, y + 44, 28, C.ink, 700, 'left'); }); });
  };
  S.q6 = (q, t) => { start({ zoom: .03 }); const P = HM(); world(P, { af: false, gr: C.dim, hi: hi([D.ru, C.gr], [D.br, C.other]) }); pin(P, [95, 62], 'Russia', 0, 0, 30, C.gr); pin(P, [-52, -10], 'Brazil', 0, 0, 30, C.other); pop(q(.4, .55), 960, 130, () => chip('how much bigger?', 960, 130, 44, C.brass)); };
  S.q7 = (q, t) => { start({ zoom: .025 }); const P = HM(); world(P, { af: false, gr: C.dim, hi: hi([D.ru, C.gr], [D.br, C.other]) }); bars(200, 560, 620, 'AREA ON THIS MAP', onMap(P, D.ru, D.br, 'Russia', 'Brazil', C.gr, C.other), q(.1, .5)); };
  S.q8 = (q, t) => {
    start({ zoom: .025 }); const P = HM(); world(P, { af: false, gr: C.dim, hi: hi([D.ru, C.gr], [D.br, C.other]) });
    const a = onMap(P, D.ru, D.br, 'Russia', 'Brazil', C.gr, C.other), b = real(D.ru, D.br, 'Russia', 'Brazil', C.gr, C.other), p = smooth(q(.2, .6));
    bars(200, 560, 620, 'REAL AREA', [{ ...b[0], v: mix(a[0].v, b[0].v, p), label: p > .5 ? b[0].label : a[0].label }, { ...b[1], v: mix(a[1].v, b[1].v, p) }], 1);
  };

  // ---------- your pocket ----------
  const phone = (cx, cy, s, fn) => { g().save(); g().translate(cx, cy); g().scale(s, s); g().fillStyle = '#0a0f18'; g().beginPath(); g().roundRect(-200, -380, 400, 760, 50); g().fill(); g().strokeStyle = C.brass; g().lineWidth = 4; g().stroke(); fn(); g().restore(); };
  S.w1 = (q, t, w) => {
    const td = w('today'); start({ zoom: .025, punch: [[td, 1.1, 960, 470]] });
    fade(.3, () => world(HM()));
    const y = mix(1300, 470, smooth(q(td - .25, td + .05)));
    phone(960, y, .82, () => cityGrid(-180, -350, 360, 700, .8 + t * .03, .25));
    pop(q(.05, .2), 960, 200, () => chip('nobody sails by it?', 960, 200, 40, C.brass)); text('illustration', 1240, 880, 24, C.mute, 500);
  };
  S.w2 = (q, t, w) => {
    const sd = w('standard'); start({ zoom: .02, punch: [[sd, 1.12, 960, 520]] });
    card(960, 200, 'online maps · 2005 →', 'Web Mercator became the standard', q(0, .12), 64);
    const P = merc(150, [0, 0], 960, 560, -10);
    for (let i = 0; i < 16; i++) {
      const cx = i % 4, cy = Math.floor(i / 4), p = smooth(q(sd - .2 + i * .02, sd + i * .02)), dx = (cx - 1.5) * 60 * (1 - p), dy = (cy - 1.5) * 60 * (1 - p) + (1 - p) * 200;
      fade(p, () => { g().save(); g().translate(dx, dy); clipRect(480 + cx * 240, 320 + cy * 140, 236, 136, () => world(P)); g().restore(); });
    }
  };
  S.w3 = (q, t, w) => {
    const co = w('corners'); start({ zoom: .03, punch: [[co, 1.3, 960, 470]] });
    cityGrid(260, 110, 1400, 760, 1.4 + t * .08, 0); text('illustration', 960, 770, 24, 'rgba(16,35,60,.7)', 500);
    pop(q(.25, .4), 960, 230, () => chip('north stays up', 960, 230, 40, C.brass));
    if (q(co, 1) > 0) for (const [x, y] of [[820, 400], [1100, 540], [920, 640]]) { g().strokeStyle = C.gr; g().lineWidth = 6; g().beginPath(); g().moveTo(x, y - 40); g().lineTo(x, y); g().lineTo(x + 40, y); g().stroke(); }
  };
  S.w4 = (q, t, w) => {
    const e = w('eighty-five'); start({ zoom: .02, punch: [[e, 1.35, 960, 150]] });
    const z = mix(6, 1, smooth(q(0, .45))), P = merc(150 * z, [10, mix(50, 30, smooth(q(0, .45)))], 960, 470, 0);
    world(P);
    if (q(e - .05, 1) > 0) { const [, y] = P([0, 85.05]); g().strokeStyle = C.gr; g().lineWidth = 5; g().beginPath(); g().moveTo(0, y); g().lineTo(W, y); g().stroke(); pop(q(e, e + .1), 960, y + 50, () => chip('ends at ~85°N', 960, y + 50, 32, C.gr)); }
  };
  S.w5 = (q, t, w) => {
    const tw = w('tweet'); start({ zoom: .015, punch: [[tw, 1, 960, 400]] });
    const cu = smooth(q(0, tw)); unwrap3({ s: 2 - 2 * cu, lon0: -20, az: 10 * cu + t * 2, el: 10, dist: mix(12.5, 7.5, cu), look: [mix(0, 1.7, smooth(q(tw - .05, tw + .1))), .7 * (1 - cu), 0] });
    card(960, 130, '2018 · desktop', null, q(.05, .15), 54);
    quote(1300, 470, ['"With 3D Globe Mode on', 'Google Maps desktop,', 'Greenland\'s projection is no longer', 'the size of Africa."'], 'Google Maps tweet, 2 Aug 2018', q(tw, tw + .1), 900, 44);
  };

  // ---------- peak ----------
  S.p1 = (q, t) => { const P = HM(); start({ zoom: .025 }); world(P); pop(q(.2, .35), 960, 140, () => chip('the same map as before', 960, 140, 36, C.brass)); };
  const fourteen = (P, n) => { // n copies of Greenland, each moved rigidly to the low latitudes (true area on an equal-area map)
    for (let i = 0; i < n; i++) { const c = i % 5, r = Math.floor(i / 5); shape(P, greenAt([-118 + c * 19, 24 - r * 25]), C.gr, C.ink, 1.5); }
  };
  S.p2 = (q, t, w) => {
    const af = w('Africa'); start({ zoom: .02, punch: [[af, 1.15, 960, 470]] });
    const P = equalEarth(330, 880, 480, 40); shape(P, D.afM, C.af, C.ink, 2);
    const n = Math.round(14 * smooth(q(af - .15, .9))); fourteen(P, n);
    counter(1470, 620, 'GREENLANDS', String(n), C.gr, 100, 240);
    pop(q(.1, .2), 700, 770, () => chip('same area, not same shape', 700, 770, 32, C.brass)); text('equal-area map', 1700, 770, 26, C.mute, 500, 'right');
  };
  S.p3 = (q, t) => {
    start({ zoom: .02 }); orange3({ p: .55 * smooth(q(.3, .9)), spin: t * 8, at: [2.6, 0, 0], az: 0, el: 14, dist: 12, size: .9 });
    card(500, 470, 'Gauss · 1827', 'Carl Friedrich Gauss: no flat map is perfect', q(0, .15), 96);
  };
  S.p4 = (q, t, w) => {
    start({ zoom: .025 }); const s = 'Theorema Egregium', n = Math.round(s.length * smooth(q(.3, .7)));
    panel(360, 300, 1200, 320, 26); text(s.slice(0, n), 960, 450, 100, C.ink, 700);
    pop(q(.75, .85), 960, 560, () => text('= "remarkable theorem"', 960, 560, 52, C.brass, 600));
  };
  S.p5 = (q, t, w) => {
    const me = w('Mercator'); start({ zoom: .025 });
    globe3({ cx: 520, cy: 450, r: 300, lon: t * 9, lat: 25 });
    clipRect(980, 170, 760, 560, () => world(merc(120, [0, 0], 1360, 560, -10)));
    pop(q(.1, .3), 960, 860, () => chip('every flat map is wrong about something', 960, 840, 34, C.brass));
    stamp('SIZE', 1360, 450, 110, C.gr, q(me, me + .15));
  };

  // ---------- equal-area maps ----------
  S.r1 = (q, t, w) => {
    const so = w('Someone'); start({ zoom: .025 });
    if (q(0, so) < 1) { world(HM()); pop(q(.1, .3), 960, 140, () => chip('keep size honest?', 960, 140, 40, C.brass)); return; }
    const off = smooth(q(so, so + .4)) * 1500, P = gallPeters(230, 960, 470, -10);
    world(P);   // the new sheet underneath; the old Mercator sheet slides away on top
    g().save(); g().translate(-off, -off * .25); g().rotate(-off / 3000);
    g().shadowColor = 'rgba(0,0,0,.5)'; g().shadowBlur = 40; g().fillStyle = C.sea2; g().fillRect(140, 30, 1640, 950); g().shadowBlur = 0;
    clipRect(140, 30, 1640, 950, () => world(HM())); g().restore();
  };
  S.r1a = (q, t, w) => {
    const tr = w('true'); const P = gallPeters(185, 960, 380, -10), [gx, gy] = P(D.grC);
    start({ zoom: .02, punch: [[tr, 1.15, gx, gy + 60]] }); world(P);
    card(330, 470, '1973', 'Arno Peters', q(0, .12), 90);
  };
  S.r1b = (q, t, w) => {
    start({ zoom: .025 }); fade(.5, () => world(gallPeters(230, 960, 470, -10)));
    card(800, 380, '1973', 'Arno Peters', 1, 90);
    card(mix(1500, 1100, smooth(q(w('1855'), w('1855') + .15))), 600, '1855', 'James Gall, Scottish clergyman', q(w('1855') - .05, w('1855') + .1), 90);
  };
  S.r1c = (q, t, w) => {
    const bo = w('Boston'); start({ zoom: .025, punch: [[bo, 1, 960, 450]] });
    if (q(0, bo) < 1) { fade(.5, () => world(gallPeters(230, 960, 470, -10))); stamp('UNESCO promoted it', 960, 450, 80, C.brass, q(.05, .25)); return; }
    g().fillStyle = '#d8cdb5'; g().fillRect(-100, -100, 2200, 1300); g().fillStyle = '#a99a7a'; g().fillRect(-100, 780, 2200, 400);
    panel(430, 150, 1060, 560, 8, '#6b4f2a'); clipRect(450, 170, 1020, 520, () => world(gallPeters(162, 960, 430, -10)));
    card(960, 790, 'Boston public schools · 2017', null, q(bo, bo + .12), 50); text('illustration', 1480, 740, 24, '#5a4a30', 500, 'right');
  };
  S.r1d = (q, t, w) => {
    const st = w('stretch'); const P = gallPeters(260, 900, 470, -10), [ax, ay] = P([20, 0]);
    start({ zoom: .02, punch: [[st, 1.4, ax, ay]] }); world(P, { hi: hi([D.br, C.other]) });
    if (q(st, 1) > 0) { const [, y1] = P([0, 37]), [, y2] = P([0, -35]); arrow(ax + 210, ay, ax + 210, y1, C.brass, 6); arrow(ax + 210, ay, ax + 210, y2, C.brass, 6); }
    pop(q(.45, .6), 960, 300, () => chip('shapes stretched long and thin', 960, 300, 34, C.gr));
  };
  S.r1e = (q, t, w) => {
    const rj = w('rejecting'); start({ zoom: .025 });
    card(960, 190, '1989-1990', '7 North American geography groups: a resolution', q(0, .12), 70);
    clipRect(200, 400, 700, 400, () => world(merc(90, [0, 0], 550, 650, -10))); clipRect(1020, 400, 700, 400, () => world(gallPeters(110, 1370, 600, -10)));
    stamp('RECTANGULAR', 550, 600, 60, C.gr, q(rj, rj + .1)); stamp('RECTANGULAR', 1370, 600, 60, C.gr, q(rj + .08, rj + .18));
    pop(q(rj + .2, rj + .3), 960, 830, () => chip('rejecting all rectangular world maps', 960, 830, 30, C.brass));
  };
  const morphPE = (p, scale) => d3.geoProjection((l, f) => { const a = [l * Math.SQRT1_2, Math.sin(f) * Math.SQRT2], b = d3.geoEqualEarthRaw(l, f); return [mix(a[0], b[0], p), mix(a[1], b[1], p)]; }).rotate([-10, 0]).scale(scale).translate([960, 470]);
  S.r2 = (q, t) => {
    start({ zoom: .025 }); world(morphPE(smooth(q(.1, .6)), mix(230, 280, smooth(q(.1, .6)))));
    card(960, 750, 'Equal Earth · 2018', 'Bojan Šavrič, Bernhard Jenny, Tom Patterson', q(.45, .6), 48);
  };
  S.r3 = (q, t, w) => {
    const af = w('Africa'); start({ zoom: .025, punch: [[af, 1.1, 960, 470]] }); const P = equalEarth(280, 960, 470, -10); world(P);
    pop(q(af, af + .1), 1400, 250, () => counter(1400, 250, 'AFRICA ÷ GREENLAND, ON THIS MAP', fmt(areaAfN(P) / area(P, N.gr), 1), C.af, 96, 540));
  };
  S.r4 = (q, t) => {
    const P = equalEarth(280, 960, 470, -10), [x, y] = P([-150, 62]);
    start({ zoom: .03, punch: [[0, 1.7, x + 60, y + 60]] }); world(P, { hi: hi([D.us, C.other]) });
    pop(q(.4, .55), x + 40, y - 90, () => chip('bent near the edge', x + 40, y - 90, 26, C.gr));
  };
  S.r5 = (q, t, w) => {
    const tg = w('Togo'); const P = merc(400, [0, 0], 700, 520, -10), [tx, ty] = P([1, 8.5]);
    start({ zoom: .02, punch: [[tg, 1.15, 1100, 470]] }); world(P, { hi: hi([D.togo, C.brass]) });
    card(1350, 215, 'Feb 2026', 'African Union leaders endorse "Correct the Map"', q(0, .12), 64);
    if (q(tg, 1) > 0) { arrow(tx, ty, 1480, 560, C.brass, 7, smooth(q(tg, tg + .2))); pop(q(tg + .15, tg + .25), 1560, 620, () => chip('Togo → United Nations', 1560, 620, 32)); }
    pop(q(tg, tg + .1), tx - 90, ty + 10, () => chip('Togo', tx - 90, ty + 10, 26));
  };
  S.r6 = (q, t, w) => {
    const us = w('United States'); start({ zoom: .02, punch: [[us, 1.3, 960, 470]] });
    voteBoard(960, 400, q(.1, .6), q(us, 1) > 0 ? 1 : -1);
    pop(q(us, us + .1), 960, 700, () => chip('the one vote against: United States', 960, 700, 34, C.gr));
  };
  S.r7 = (q, t, w) => {
    const en = w('encourages'); start({ zoom: .025 });
    panel(260, 110, 1400, 330, 22); text('"Correct the map"', 960, 190, 56, C.ink, 700);
    para('resolution title: "Correct the map: rebalancing global cartographic representation and promoting equitable representation of the world\'s regions, particularly Africa"', 960, 250, 28, 1300, C.mute, 500);
    stamp('not binding', 600, 560, 54, C.mute, q(.05, .15), -.05); stamp('no ban on Mercator', 1300, 560, 54, C.mute, q(.15, .25), -.05);
    pop(q(en, en + .1), 960, 730, () => { panel(260, 660, 1400, 150, 22, C.af); text('encourages equal-area maps', 960, 730, 50, C.af, 700); text('"when relative size matters" (UN News)', 960, 785, 30, C.mute, 500); });
  };
  S.r8 = (q, t) => {
    start({ zoom: .025 }); const P = merc(250, [-22, 46], 960, 470, 0); world(P);
    const [ax, ay] = P(A), [bx, by] = P(B); ruler(ax, ay, bx, by);
    strokeGeo(P, loxLine(), C.gr, 7); port(P, A, 'A'); port(P, B, 'B');
    const [sx, sy] = P(LOX(smooth(q(.1, .95)))); ship(sx, sy - 10, .9, 0);
    pop(q(.5, .65), 1450, 760, () => chip('straight line = steady compass course', 1450, 760, 32, C.gr));
  };

  // ---------- ending ----------
  S.e1 = (q, t, w) => {
    start({ zoom: .02 });
    orange3({ p: 0, spin: t * 12, at: [-3.1, -.2, 0], az: 0, el: 12, dist: 11, size: .8 });
    globe3({ cx: 960, cy: 470, r: 220, lon: t * 10, lat: 20 });
    g().save(); g().translate(1520, 470); g().rotate(.05); clipRect(-250, -150, 500, 300, () => world(merc(70, [0, 0], 0, 60, -10))); g().restore();
    ['orange', 'globe', 'map'].forEach((s, i) => pop(q(.2 + i * .15, .3 + i * .15), [400, 960, 1520][i], 760, () => chip(s, [400, 960, 1520][i], 760, 32)));
  };
  S.e2 = (q, t, w) => {
    const fo = w('fourteen'); start({ zoom: .025, punch: [[fo, 1.15, 960, 470]] }); const P = equalEarth(420, 860, 470, 0);
    world(P, { gr: false }); shape(P, greenAt(GE), C.gr, C.ink, 2);
    pop(q(fo, fo + .1), 1480, 300, () => counter(1480, 300, 'AFRICA ÷ GREENLAND', fmt(trueRatio, 0), C.af, 110, 420));
    text('true scale (equal-area map)', 860, 830, 28, C.mute, 500);
  };
  S.e3 = (q, t) => {
    const P = HM(); start({ zoom: .02, pan: [0, 26] }); world(P);
    pop(q(.5, .65), 960, 300, () => chip('how far north?', 960, 300, 44, C.brass));
  };
  S.outro = (t) => { table(); view({ zoom: .015 }); globe3({ cx: 420, cy: 470, r: 280, lon: -20 + t * 6, lat: 22 }); };
  return S;
}
