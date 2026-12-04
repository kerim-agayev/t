// Reproducible numbers for ARASTIRMA.md (C-level claims). Run: node hesap.mjs
import { readFileSync } from "node:fs";
import { geoArea, geoMercator, geoPath, geoEqualEarth } from "d3-geo";
import { feature } from "topojson-client";

const topo = JSON.parse(readFileSync("node_modules/world-atlas/countries-10m.json", "utf8"));
const countries = feature(topo, topo.objects.countries).features;
const R = 6371.0088; // mean Earth radius, km (sphere model)

// Africa = African countries and territories by Natural Earth name (as in world-atlas).
const AFRICA = ["Algeria","Angola","Benin","Botswana","Burkina Faso","Burundi","Cameroon","Cabo Verde",
  "Central African Rep.","Chad","Comoros","Congo","Dem. Rep. Congo","Côte d'Ivoire","Djibouti","Egypt",
  "Eq. Guinea","Eritrea","eSwatini","Ethiopia","Gabon","Gambia","Ghana","Guinea","Guinea-Bissau","Kenya",
  "Lesotho","Liberia","Libya","Madagascar","Malawi","Mali","Mauritania","Mauritius","Morocco","Mozambique",
  "Namibia","Niger","Nigeria","Rwanda","São Tomé and Principe","Senegal","Seychelles","Sierra Leone",
  "Somalia","Somaliland","South Africa","S. Sudan","Sudan","Tanzania","Togo","Tunisia","Uganda",
  "W. Sahara","Zambia","Zimbabwe"];
const byName = new Map(countries.map(f => [f.properties.name, f]));
const missing = AFRICA.filter(n => !byName.has(n));
if (missing.length) throw new Error("names not in data: " + missing.join(", "));
const africa = AFRICA.map(n => byName.get(n));
const greenland = byName.get("Greenland");

const sph = f => geoArea(f) * R * R;
const aGr = sph(greenland), aAf = africa.reduce((s, f) => s + sph(f), 0);
console.log(`Sphere area: Greenland ${(aGr/1e6).toFixed(3)} M km2, Africa ${(aAf/1e6).toFixed(2)} M km2, ratio ${(aAf/aGr).toFixed(2)}`);

for (const [name, proj] of [["Mercator", geoMercator()], ["Equal Earth", geoEqualEarth()]]) {
  const p = geoPath(proj);
  const g = p.area(greenland), a = africa.reduce((s, f) => s + p.area(f), 0);
  console.log(`${name}: on-map Africa/Greenland = ${(a/g).toFixed(2)}`);
}

// Mercator area factor: measure a tiny 0.1x0.1 deg cell on the map vs on the sphere, compare with sec^2(lat).
const m = geoPath(geoMercator());
const cell = (lat) => ({ type: "Polygon", coordinates: [[[0,lat],[0,lat+0.1],[0.1,lat+0.1],[0.1,lat],[0,lat]]] });
const eq = m.area(cell(0)) / geoArea(cell(0));
console.log("lat  measured  sec^2");
for (const lat of [0, 20, 40, 60, 66, 70, 75, 80, 83]) {
  const k = (m.area(cell(lat)) / geoArea(cell(lat))) / eq;
  const s = 1 / Math.cos((lat + 0.05) * Math.PI / 180) ** 2;
  console.log(`${String(lat).padStart(3)}  ${k.toFixed(2).padStart(7)}  ${s.toFixed(2).padStart(6)}`);
  if (Math.abs(k / s - 1) > 0.01) throw new Error("sec^2 check failed at " + lat);
}

// Greenland "moved to the Equator": shift its shape south so its centroid latitude is 0 is not a rigid motion
// on a sphere; instead report Greenland's own area-weighted Mercator inflation vs Africa's.
const infl = f => m.area(f) / geoArea(f) / eq;
const inflAf = africa.reduce((s, f) => s + m.area(f), 0) / africa.reduce((s, f) => s + geoArea(f), 0) / eq;
console.log(`Mean Mercator area inflation: Greenland ${infl(greenland).toFixed(1)}x, Africa ${inflAf.toFixed(2)}x`);

// Quiz pairs: true area ratio vs on-map (Mercator) ratio.
const mapArea = (f) => m.area(f);
const pair = (a, b) => {
  const A = byName.get(a), B = byName.get(b);
  if (!A || !B) throw new Error("missing " + a + " / " + b);
  console.log(`${a} vs ${b}: true ${(sph(A)/1e6).toFixed(2)} vs ${(sph(B)/1e6).toFixed(2)} M km2 (x${(sph(A)/sph(B)).toFixed(2)}), on Mercator x${(mapArea(A)/mapArea(B)).toFixed(3)} (inverse ${(mapArea(B)/mapArea(A)).toFixed(1)})`);
};
pair("Dem. Rep. Congo", "Greenland");
pair("Russia", "Brazil");
pair("Canada", "Brazil");
pair("India", "Greenland");
pair("Brazil", "Greenland");
pair("Australia", "Greenland");
pair("Mexico", "Greenland");

