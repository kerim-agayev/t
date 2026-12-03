// Camera and overlay helpers for still-image scenes driven by window.seek(t).
// Pure functions of t: no timers, no CSS transitions. Load with <script src="shot.js">.
// Self-check: node shot.js
(function (G) {
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  // progress of the interval [t0, t0 + dur] at time t, 0..1
  const prog = (t, t0, dur) => clamp((t - t0) / dur);
  const ease = {
    linear: p => p,
    inOut: p => p * p * p * (p * (p * 6 - 15) + 10), // smootherstep: travel moves
    sine: p => (1 - Math.cos(Math.PI * p)) / 2,      // gentle drift
    out: p => 1 - (1 - p) ** 3,                      // things entering
    in: p => p ** 3,                                 // things leaving
    back: p => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2, // paper drop with overshoot
  };

  // A view is [cx, cy, w]: centre and width of the visible area, in image pixels.
  // zoom(v0, v1) -> p => view. Optimal zoom + pan path (van Wijk & Nuij 2003),
  // adapted from d3-interpolate zoom.js (ISC, Mike Bostock). rho: how far it pulls out on travel.
  function zoom(v0, v1, rho = Math.SQRT2) {
    const [x0, y0, w0] = v0, [x1, y1, w1] = v1;
    const dx = x1 - x0, dy = y1 - y0, d2 = dx * dx + dy * dy, r2 = rho * rho;
    if (d2 < 1e-12) return p => [x0, y0, w0 * Math.exp(p * Math.log(w1 / w0))];
    const d = Math.sqrt(d2);
    const b0 = (w1 * w1 - w0 * w0 + r2 * r2 * d2) / (2 * w0 * r2 * d);
    const b1 = (w1 * w1 - w0 * w0 - r2 * r2 * d2) / (2 * w1 * r2 * d);
    const r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
    const S = (r1 - r0) / rho;
    return p => {
      const s = p * S;
      const u = w0 / (r2 * d) * (Math.cosh(r0) * Math.tanh(rho * s + r0) - Math.sinh(r0));
      return [x0 + u * dx, y0 + u * dy, w0 * Math.cosh(r0) / Math.cosh(rho * s + r0)];
    };
  }

  // Keep the frame inside the image (no empty edges).
  function fit([cx, cy, w], imgW, imgH, W = 1920, H = 1080) {
    w = Math.min(w, imgW, imgH * W / H);
    const h = w * H / W;
    return [clamp(cx, w / 2, imgW - w / 2), clamp(cy, h / 2, imgH - h / 2), w];
  }

  // CSS transform that shows `view` in a W x H stage. depth > 0 makes a layer react more (2.5D):
  // pass the same view and the move's start view; each layer gets its own scale around the centre.
  function matrix([cx, cy, w], W = 1920, H = 1080) {
    const s = W / w;
    return [s, W / 2 - cx * s, H / 2 - cy * s];
  }
  function layerView(view, start, depth) {
    const k = 1 + depth;
    return [
      start[0] + (view[0] - start[0]) * k,
      start[1] + (view[1] - start[1]) * k,
      start[2] * (view[2] / start[2]) ** k,
    ];
  }
  function place(el, view, W, H) {
    const [s, tx, ty] = matrix(view, W, H);
    el.style.transformOrigin = '0 0';
    el.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
  }

  // Hand-drawn reveal for any SVG path / ellipse / line.
  function draw(el, p) {
    const L = el.getTotalLength();
    el.style.strokeDasharray = L;
    el.style.strokeDashoffset = L * (1 - clamp(p));
    el.style.visibility = p > 0 ? 'visible' : 'hidden';
  }
  // Marker highlight: give the element a flat background-image gradient, sweep its width.
  function highlight(el, p, color = '#f2c14e') {
    el.style.backgroundImage = `linear-gradient(${color},${color})`;
    el.style.backgroundRepeat = 'no-repeat';
    el.style.backgroundSize = `${clamp(p) * 100}% 100%`;
  }
  // Paper card dropping onto the desk.
  function drop(el, p, rot = -2) {
    const e = ease.back(clamp(p));
    el.style.visibility = p > 0 ? 'visible' : 'hidden';
    el.style.transform = `translateY(${(1 - e) * -60}px) scale(${1.12 - 0.12 * e}) rotate(${rot * e}deg)`;
  }
  // Stepped time for cut-paper motion (objects only, never the camera).
  const step = (t, fps = 12) => Math.floor(t * fps + 1e-6) / fps;
  // Deterministic handheld / paper jitter in px.
  const wiggle = (t, amp = 1.5, seed = 0) =>
    amp * (Math.sin(t * 7.3 + seed) + Math.sin(t * 13.1 + seed * 2.7)) / 2;

  const api = { clamp, prog, ease, zoom, fit, matrix, layerView, place, draw, highlight, drop, step, wiggle };
  if (typeof module !== 'undefined') module.exports = api;
  Object.assign(G, { shot: api });

  if (typeof require !== 'undefined' && require.main === module) {
    const assert = require('assert');
    const near = (a, b) => a.forEach((v, i) => assert(Math.abs(v - b[i]) < 1e-6, `${a} != ${b}`));
    for (const [a, b] of [[[500, 400, 1600], [2600, 1500, 400]], [[900, 600, 1800], [900, 600, 500]]]) {
      const z = zoom(a, b);
      near(z(0), a); near(z(1), b);
      for (let p = 0; p <= 1; p += 0.05) assert(z(p).every(Number.isFinite));
      near(layerView(a, a, 0.3), a);
    }
    near(fit([0, 0, 9999], 3000, 2000), [1500, 843.75, 3000]);
    near(matrix([960, 540, 1920]), [1, 0, 0]);
    assert(ease.inOut(0) === 0 && ease.inOut(1) === 1 && Math.abs(ease.back(1) - 1) < 1e-9);
    console.log('shot.js ok');
  }
})(typeof window !== 'undefined' ? window : globalThis);
