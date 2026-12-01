// Builds geo.js from public data. Run: node geo_prep.js <dir with downloaded geojson> (URLs in ../HAKLAR.md)
const fs = require("fs"), path = require("path");
const dir = process.argv[2], load = n => require(path.resolve(dir, n)).features;
const rings = g => g.type === "Polygon" ? g.coordinates : g.type === "MultiPolygon" ? g.coordinates.flat()
  : g.type === "LineString" ? [g.coordinates] : g.coordinates;
function simp(p, tol) { // Douglas-Peucker
  if (p.length < 3) return p;
  const [a, b] = [p[0], p[p.length - 1]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
  let m = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = L ? Math.abs(dy * (p[i][0] - a[0]) - dx * (p[i][1] - a[1])) / L : Math.hypot(p[i][0] - a[0], p[i][1] - a[1]);
    if (d > m) { m = d; k = i; }
  }
  return m > tol ? simp(p.slice(0, k + 1), tol).slice(0, -1).concat(simp(p.slice(k), tol)) : [a, b];
}
const round = r => r.map(p => [+p[0].toFixed(5), +p[1].toFixed(5)]);
const inView = r => r.some(p => p[0] > -2 && p[0] < 30 && p[1] > 42 && p[1] < 58);
const polys = (f, tol) => rings(f.geometry).filter(inView).map(r => round(simp(r, tol))).filter(r => r.length > 3);

const countries = load("countries.json").filter(f => f.properties.ADM0_A3 !== "DEU")
  .map(f => ({ id: f.properties.ADM0_A3, r: polys(f, .02) })).filter(c => c.r.length);
const states = load("states.json").filter(f => f.properties.iso_a2 === "DE");
const EAST = ["DE-BB", "DE-MV", "DE-SN", "DE-ST", "DE-TH"];
const code = f => f.properties.iso_3166_2;
const east = [], west = [];
for (const f of states) (EAST.includes(code(f)) ? east : code(f) === "DE-BE" ? [] : west).push(...polys(f, 0));
// inner-German border: East state edges that touch West state vertices
const key = p => p[0].toFixed(2) + "," + p[1].toFixed(2), wk = new Set(west.flat().flatMap(p => {
  const o = []; for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) o.push(key([p[0] + i * .01, p[1] + j * .01])); return o; }));
const border = [];
for (const r of east) { let run = []; for (const p of r) { if (wk.has(key(p))) run.push(p); else { if (run.length > 2) border.push(run); run = []; } } if (run.length > 2) border.push(run); }

const ot = load("ortsteile.json"), isWest = f => {
  const s = f.properties.sch, b = s.slice(6, 8), n = f.properties.nam;
  return ["04", "05", "06", "07", "08", "12"].includes(b) || n === "Kreuzberg" || (b === "01" && n !== "Mitte");
};
const bw = [], be = [];
// ponytail: West-Staaken (GDR-run from 1951) removed by a straight cut at lon 13.14; use sector line data if a close-up needs it
const cut = (r, x0) => r.flatMap((p, i) => { const q = r[(i + 1) % r.length], a = p[0] >= x0, b = q[0] >= x0, o = a ? [p] : [];
  if (a !== b) o.push([x0, p[1] + (q[1] - p[1]) * (x0 - p[0]) / (q[0] - p[0])]); return o; });
for (const f of ot) (isWest(f) ? bw : be).push(...rings(f.geometry).map(r => f.properties.nam === "Staaken" ? cut(r, 13.14) : r).map(r => round(simp(r, .0004))));
const km = (a, b) => Math.hypot((a[0] - b[0]) * 111.32 * Math.cos(52.5 * Math.PI / 180), (a[1] - b[1]) * 111.2);
const eastPts = be.flat().length ? ot.filter(f => !isWest(f)).flatMap(f => rings(f.geometry).flat()) : [];
const inner = [], outer = []; let li = 0, lo = 0;
for (const f of load("a_grenzmauer.json")) for (const r of rings(f.geometry)) {
  for (let i = 1; i < r.length; i++) {
    const a = r[i - 1], b = r[i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const isIn = eastPts.some(p => km(m, p) < .35);
    (isIn ? inner : outer).push(round([a, b])); isIn ? li += km(a, b) : lo += km(a, b);
  }
}
const lines = n => load(n).flatMap(f => rings(f.geometry).map(r => round(simp(r, .0001))));
console.log("wall km: inner", li.toFixed(1), "outer", lo.toFixed(1), "total", (li + lo).toFixed(1), "| border runs", border.length);
fs.writeFileSync(path.join(__dirname, "geo.js"), "window.GEO=" + JSON.stringify({ countries, east, west, border, bw, be, inner, outer, hinter: lines("b_hinterlandmauer.json") }));
