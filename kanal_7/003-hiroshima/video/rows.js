// One function per narration sentence of SENARYO.md (same numbers).
import { build, add, bg, rev, lab, note, cite, clock, stamp, title, text, card, quote, folder, photo, doc, svg, chalk, T, RED, YEL, P, box, circ, arrow, person, house, dyn, model, map, live, rowEl, clip, sm, ease } from "./engine.js";

const R = {};
const desk = () => bg("desk");
const nara = "National Archives / National Security Archive";
const at = (a, inner) => `<g data-at="${a}">${inner}</g>`;

// ---------- places [lon, lat] ----------
const CITY = { Hiroshima: [132.455, 34.385], Kokura: [130.875, 33.883], Niigata: [139.036, 37.916], Nagasaki: [129.874, 32.75], Kyoto: [135.768, 35.012], Yokohama: [139.638, 35.444], Tokyo: [139.69, 35.69] };
const TINIAN = [145.63, 15.0], WASHINGTON = [-77.04, 38.9], POTSDAM = [13.06, 52.4], MOSCOW = [37.62, 55.75];
const OFF = { Hiroshima: [20, -64], Kokura: [-70, -66], Nagasaki: [-130, 4], Niigata: [0, -64], Kyoto: [0, -64], Yokohama: [96, 16] };
const pin = (name, a, o = {}) => ({ p: CITY[name], label: name, off: OFF[name], at: a, ...o });
const JAPAN = [127, 29.5, 144, 41.5], WORLD = [-180, -60, 180, 80];

// ---------- repeated elements ----------
const diary = (o = {}) => card(o.x ?? 330, o.y ?? 260, o.w ?? 860,
  `<div class="kick">Truman diary · transcription</div><div style="font:700 62px 'Courier New';margin:18px 0 26px">July 25, 1945</div>`
  + (o.body ?? [92, 100, 84, 96, 55].map(w => `<div style="height:16px;width:${w}%;background:#1d1b1730;margin:22px 0"></div>`).join("")), { at: o.at ?? 0, rot: o.rot ?? -2, z: o.z ?? 4 });
// the 25 July order: page units, see kaynak/png/060e_01.png
const ORDER = "060e_01";
const order = o => doc(ORDER, `Order to Gen. Spaatz, 25 July 1945 · ${nara}`, o);
const orderCard = (x, y, w, a) => { const el = card(x, y, w, `<img src="../kaynak/png/060e_01.png" style="width:100%;display:block;filter:sepia(.3)">`, { at: a, rot: 3, css: "padding:10px" }); return el; };
const mini = (kind) => kind === "square"
  ? `<svg width="300" height="190" viewBox="0 0 300 190"><circle cx="150" cy="95" r="86" fill="none" stroke="#1d1b17" stroke-width="5"/><rect x="132" y="77" width="36" height="36" fill="#b8301f"/></svg>`
  : "";
const keepCards = (a1, a2) => {
  card(160, 300, 560, `<div class="kick">Keep in mind · 1</div>${mini("square")}<div style="font:700 34px/1.35 'Courier New'">first use: a small military objective inside a much larger area</div>`, { at: a1, rot: -3 });
  card(1160, 380, 520, `<div class="kick">Keep in mind · 2</div><div style="font:700 130px/1.5 'Courier New'">Kyoto</div>`, { at: a2, rot: 4 });
};
const FILES = [["Diary, 25 July", "President"], ["Target list", "May 10–11"], ["Minutes", "May 31"], ["Franck report", "June"], ["Panel reply", "June 16"], ["Petition", "July"], ["Order", "July 25"], ["Groves memo", "August 10"]];

const quoteSplit = (n) => {   // rows 85-87: two broadcasts
  desk();
  quote("Radio broadcast · 15 August · translation", `“The enemy <mark>has begun to employ a new and most cruel bomb</mark>.”`, "Imperial rescript to the people", { x: 70, y: 240, w: 860, size: 46, rot: -1.5, at: 0, hl: [n === 85 ? .35 : -1] });
  if (n >= 86) quote("To soldiers and sailors · 17 August · translation", `“<mark>Now that the Soviet Union has entered the war against us</mark>,” …`, "to fight on would only add to the ravages of war and endanger the empire (paraphrase)", { x: 990, y: 300, w: 860, size: 46, rot: 1.5, at: n === 86 ? .05 : 0, hl: [n === 86 ? .3 : -1] });
};

// ---------- S1 hook ----------
R[1] = () => { desk(); stamp(1330, 190, "25 JULY 1945", .12, 70); diary({ x: 380, y: 270, at: .3 }); note("typeset card · not the original page"); };
R[2] = () => { desk(); diary({ x: 180, y: 100, w: 1560, rot: -.6, body: `<p class="q" style="font-size:62px">… <mark>military objectives</mark> and <mark>soldiers and sailors</mark> are the target and <mark>not women and children</mark>.</p><div class="src">Transcription of Truman’s diary, quoted</div>` });
  rowEl().querySelectorAll("mark").forEach((m, i) => live(u => m.style.backgroundSize = `${100 * ease.sine(clip((u - [.45, .62, .82][i]) * 7))}% 100%`)); };
R[3] = () => { desk(); order({ view: [500, 330, 1350], to: [500, 285, 980], marks: [[660, 192, 140, 30, .5, "circle"]] });
  card(40, 700, 470, `<div class="kick">Diary</div><div style="font:700 46px 'Courier New';margin-top:8px">July 25, 1945</div>`, { at: 0, rot: -4, z: 12 }); };
R[4] = () => { map({ relief: JAPAN, view: [134.6, 34.4, 16, 40], to: [134.2, 34.6, 14.5, 38], pins: [pin("Hiroshima", .42), pin("Kokura", .54), pin("Niigata", .66), pin("Nagasaki", .78)] });
  doc(ORDER, "", { box: [90, 80, 900, 190], view: [500, 442, 700], to: [500, 460, 660], marks: [[300, 447, 112, 26, .4], [412, 447, 75, 26, .52], [488, 447, 76, 26, .64], [610, 447, 98, 26, .76]] });
  cite(`Order of 25 July 1945 · ${nara}`); };
R[5] = () => order({ view: [500, 640, 1250], to: [500, 960, 820], marks: [[262, 886, 545, 22, .45], [206, 905, 215, 22, .62], [530, 1025, 180, 80, .15, "circle"]] });
R[6] = () => { map({ relief: JAPAN, view: [134.2, 34.6, 14.5, 38], to: [133.4, 34.6, 12, 36], pins: [pin("Hiroshima", 0), pin("Kokura", 0, { dim: .35 }), pin("Niigata", 0, { dim: .45 }), pin("Nagasaki", 0, { dim: .55 })] });
  clock("25 July", "1945"); const b = rowEl().querySelector(".clock b"); live(u => b.textContent = u < .6 ? `${Math.min(31, 25 + Math.floor(u * 11))} July` : "6 August"); };
R[7] = () => { desk(); rowEl().cam = "pull";
  FILES.forEach(([n, s], i) => folder(110 + (i % 4) * 450, i < 4 ? 110 : 660, n, s, .05 + i * .05, { w: 370 }));
  title(360, 360, "Hiroshima<br><span style='font-size:62px'>How Was the Decision Made?</span>", .6, "width:1200px;text-align:center"); };
// ---------- S2 built to be used ----------
R[8] = () => { desk(); photo("oak_ridge", 360, 70, 1200, { h: 800, zoom: .14 }); lab(340, 140, "Manhattan Project", "red", .35); };
R[9] = () => { map({ flat: WORLD, view: [-98, 36, 52, 32], to: [-98, 37, 44, 30], note: "map · site positions approximate · dots schematic",
    pins: [{ p: [-84.27, 36.01], label: "Oak Ridge", at: .35 }, { p: [-106.3, 35.88], label: "Los Alamos", at: .5 }],
    dots: Array.from({ length: 5 }, (_, i) => ({ p: [[-119.5, 46.6], [-87.6, 41.9], [-122.2, 37.9], [-74, 40.7], [-83, 42]][i], at: .45 + i * .06, color: "dark" })) });
  clock("0", "PEOPLE · SUMMER 1944"); const b = rowEl().querySelector(".clock b"); live(u => b.textContent = (Math.round(125 * sm((u - .1) * 1.7)) * 1000).toLocaleString("en-US") + (u > .68 ? "+" : "")); };
R[10] = () => model("b10", [["gun", "uranium · gun type", -150, -300, .3], ["imp", "plutonium · implosion", 150, -300, .62]]);
R[11] = () => { model("b11", [["gun", "Little Boy", -120, -290, .35, "red"], ["imp", "Fat Man", 120, -290, .65, "red"]]);
  doc("011_04", "Target Committee summary, May 1945", { box: [560, 60, 800, 220], view: [465, 205, 780], to: [465, 205, 765], marks: [[162, 164, 94, 28, .4, "circle", 1.5], [520, 213, 118, 28, .7, "circle", 1.5]] }); };
R[12] = () => { map({ flat: WORLD, view: [150, 22, 62, 38], to: [149, 16, 46, 36], pins: [{ p: [151.8, 7.42], label: "Truk", at: .55 }, { p: CITY.Tokyo, label: "Tokyo", at: .15, color: "dark", cls: "dark" }] });
  clock("May 1943", "POLICY COMMITTEE"); };
R[13] = () => { map({ flat: WORLD, view: [149, 16, 46, 36], to: [150, 12, 30, 34], pins: [{ p: [151.8, 7.42], label: "Japanese warships at Truk", at: 0 }] });
  card(90, 230, 560, `<div class="kick">Also considered</div><div style="font:700 90px 'Courier New';margin-top:8px">Germany</div><div class="src">judged more likely to learn from a failed bomb</div>`, { at: .45, rot: -3 });
  dyn(u => `<path d="M140 330L610 440" stroke="#c4321f" stroke-width="16" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${sm((u - .68) * 5)} 1" opacity="${u > .68 ? 1 : 0}"/>`, 8); };
R[14] = () => { desk(); photo("truman", 130, 200, 460, { at: .03, rot: -3, h: 540 }); photo("stimson_1945", 700, 160, 540, { at: .5, rot: 1.5, h: 540, cap: "Henry Stimson, Secretary of War (photo: 10 August 1945)" }); photo("groves", 1340, 220, 420, { at: .75, rot: 3, h: 500 });
  clock("April 1945", "A NEW PRESIDENT"); };
R[15] = () => { desk(); photo("groves", 120, 190, 430, { h: 540, rot: -3 }); quote("Groves report, April 1945 · as quoted by the National Security Archive", `“<mark>The target is and was always expected to be Japan.</mark>”`, "National Security Archive, editor’s note", { x: 700, y: 300, w: 1100, size: 66, at: .25, hl: [.5] }); };
R[16] = () => chalk(arrow(160, 560, 1500, 560, "y") + T(600, 500, "assumption: the target is Japan", 62, YEL) + T(300, 640, "before April 1945", 40)
  + at(.35, person(1180, 850) + T(1180, 900, "new President", 46)) + at(.55, T(1560, 360, "truly reopened?", 66, RED) + P("M1240 660Q1380 520 1500 410", "r"))
  + at(.75, T(960, 190, "historians still argue", 78)));
// ---------- S3 the list ----------
R[17] = () => { doc("011_01", `Target Committee summary, 12 May 1945 · ${nara}`, { view: [500, 470, 1300], to: [470, 300, 880], marks: [[95, 243, 690, 24, .5], [480, 325, 335, 24, .65]] }); stamp(1380, 760, "10–11 MAY 1945", .25); };
R[18] = () => doc("011_04", `p. 4 · ${nara}`, { view: [500, 600, 980], to: [500, 700, 880], marks: [[110, 640, 765, 22, .22, "hl", 1.5], [110, 660, 505, 22, .5, "hl", 1.5], [615, 672, 255, 22, .58, "hl", 1.5], [110, 680, 435, 22, .75, "hl", 1.5]] });
R[19] = () => { chalk([[330, "?"], [750, "?"], [1170, "?"], [1590, "?"]].map(([x, q]) => house(x - 80, 660, 1.6) + house(x, 640, 2.1) + house(x + 85, 665, 1.4) + T(x, 480, q, 90, YEL)).join("") + T(960, 220, "ask the Air Forces to reserve them", 66));
  stamp(700, 720, "RESERVED", .65, 96); };
const kyotoMap = (view, to, pins) => map({ relief: JAPAN, view, to, pins });
R[20] = () => { kyotoMap([135, 33.6, 14, 42], [135.6, 34.6, 9, 38], [pin("Kyoto", .25, { label: "1 · Kyoto" })]); clock("1,000,000", "FORMER CAPITAL · POPULATION IN THE MEMO"); };
R[21] = () => doc("011_04", `p. 4 · ${nara}`, { view: [500, 830, 1100], to: [520, 975, 800], marks: [[232, 939, 570, 23, .35, "hl", 1.5], [232, 959, 552, 23, .6, "hl", 1.5]] });
R[22] = () => { map({ relief: [130.4, 32.6, 134.6, 36], view: [132.55, 34.0, 2.8, 45], to: [132.46, 34.3, 2.0, 48], rings: [{ p: CITY.Hiroshima, r: .17, at: .35 }], pins: [pin("Hiroshima", 0)] });
  lab(960, 150, "“adjacent hills… likely to produce a focusing effect”", "dark", .55); };
R[23] = () => { map({ relief: JAPAN, view: [135, 34, 12, 40], to: [135.2, 34.4, 13, 40], pins: [pin("Kyoto", 0, { label: "1 · Kyoto" }), pin("Hiroshima", 0, { label: "2 · Hiroshima" }), pin("Yokohama", .2, { label: "3 · Yokohama" }), pin("Kokura", .55, { label: "4 · Kokura arsenal", off: [-120, -66] })] });
  doc("011_05", "", { box: [90, 80, 560, 220], view: [450, 930, 300], to: [450, 930, 285], marks: [[395, 892, 150, 18, .15], [395, 911, 150, 18, .15], [395, 931, 150, 18, .3], [395, 949, 170, 18, .6]] }); cite(`Target list, p. 5 · ${nara}`); };
R[24] = () => doc("011_06", `p. 6 · ${nara}`, { view: [500, 300, 1050], to: [480, 230, 900], marks: [[75, 198, 775, 19, .45], [75, 218, 780, 19, .6], [75, 237, 330, 19, .75]] });
R[25] = () => { chalk(at(.15, box(900, 500, 110, 110, "r") + T(330, 370, "for the first use:", 44) + T(330, 430, "small, strictly military objective", 46, RED) + P("M540 455L890 545", "r"))
    + at(.4, circ(955, 555, 330, "y") + T(1520, 300, "much larger area", 56, YEL) + T(1520, 365, "open to blast damage", 44, YEL)) + at(.75, T(960, 975, "so poor aim would not waste the bomb", 48)));
  doc("011_06", "", { box: [60, 640, 560, 210], view: [450, 495, 800], to: [450, 495, 780], marks: [[120, 455, 700, 20, .3], [75, 475, 765, 20, .5], [75, 494, 765, 20, .65], [75, 513, 240, 20, .75]] }); note("schematic · inset: Target Committee, section 8"); };
R[26] = () => { desk(); keepCards(.1, .55); };
// ---------- S4 the committee ----------
R[27] = () => { model("b27", [], { note: "model reconstruction · room and seating invented" }); clock("31 May", "INTERIM COMMITTEE"); lab(1500, 150, "chair: Henry Stimson", "dark", .6); };
R[28] = () => model("b28", [["compton", "A. H. Compton", -60, -230, .15], ["lawrence", "E. O. Lawrence", -40, -300, .22], ["oppenheimer", "J. R. Oppenheimer", 0, -230, .32], ["fermi", "E. Fermi", 40, -300, .42], ["marshall", "Gen. George Marshall", 60, -230, .75, "red"]], { note: "model reconstruction · seating invented" });
R[29] = () => doc("018_13", `Interim Committee notes, p. 13 · ${nara}`, { view: [500, 700, 1250], to: [510, 1150, 860], marks: [[604, 1158, 258, 24, .55], [162, 1200, 725, 24, .7]] });
R[30] = () => { doc("018_14", `Interim Committee notes, pp. 13–14 · ${nara}`, { view: [520, 240, 920], to: [520, 285, 860], marks: [[163, 208, 705, 24, .08], [163, 253, 210, 24, .22], [375, 253, 480, 24, .45], [163, 298, 730, 24, .68]] }); };
const factory = P("M840 640V520L900 560V520L960 560V520L1020 560V640Z") + P("M1030 640V430h40v210") + T(960, 705, "vital war plant", 44, YEL);
const ring = Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return house(960 + Math.cos(a) * 440, 575 + Math.sin(a) * 300, 1.1, "y"); }).join("");
R[31] = () => chalk(T(960, 120, "“the most desirable target” — Conant, agreed by Stimson", 54) + at(.35, factory) + at(.65, ring) + at(.8, T(960, 985, "closely surrounded by workers’ houses", 50)));
R[32] = () => { chalk(`<g class="old">` + factory + ring + `</g>` + at(.1, T(960, 120, "“could not concentrate on a civilian area”", 62, RED)));
  card(1440, 560, 400, `<div class="kick">May 10–11</div>${mini("square")}`, { at: .5, rot: 4, z: 12 }); };
// ---------- S5 dissent ----------
R[33] = () => { bg("black"); text(960, 500, "Not everyone agreed.", "big", .1, "translate:-50% -50%;font-size:96px"); };
R[34] = () => { map({ flat: WORLD, view: [-92, 40, 40, 30], to: [-89, 41, 28, 32], pins: [{ p: [-87.63, 41.88], label: "Chicago", at: .2 }] });
  card(1180, 250, 620, `<div class="kick">June 1945 · typeset card</div><div style="font:700 58px/1.3 'Courier New';margin-top:14px">The Franck Report</div><div class="src">against a surprise attack · warned of an arms race</div>`, { at: .35, rot: 2, z: 12 }); };
R[35] = () => { chalk(P("M300 760Q520 640 760 760Z", "y") + P("M520 705Q530 620 500 560M500 560q-80 -20 -110 20M500 560q80 -30 120 10M500 560q-10 -60 40 -80") + P("M150 770q60 30 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0") + at(.2, [1240, 1380, 1520, 1660].map(x => person(x, 760)).join("") + T(1450, 830, "representatives of the United Nations", 40)) + at(.1, T(520, 860, "show the weapon first", 46)));
  quote("Franck Report, June 1945", `“<mark>on the desert or a barren island</mark>”`, "proposal, quoted", { x: 520, y: 100, w: 940, size: 56, at: .45, hl: [.65] }); note("schematic drawing"); };
R[36] = () => doc("025_02", `Scientific Panel, 16 June 1945, p. 2 · ${nara}`, { view: [530, 800, 1300], to: [540, 1095, 850], marks: [[652, 1058, 245, 21, .25], [196, 1079, 695, 21, .35], [196, 1099, 665, 21, .55], [196, 1119, 262, 21, .75]] });
R[37] = () => doc("025_02", `Scientific Panel, 16 June 1945, p. 2 · ${nara}`, { view: [540, 1095, 850], to: [560, 815, 800], dur: .5, marks: [[668, 788, 205, 44, .6, "circle"]] });
R[38] = () => { chalk(T(960, 200, "Interim Committee recommends:", 64) + at(.35, T(960, 440, "use the bomb as soon as possible", 90, YEL)) + at(.7, T(960, 640, "without warning", 110, RED))); stamp(1380, 760, "21 JUNE 1945", .1); };
R[39] = () => { desk(); photo("szilard", 100, 150, 470, { h: 590, rot: -3 }); quote("Petition draft, 3 July 1945 · Leo Szilard", `Such an attack “<mark>could not be justified in the present circumstances</mark>,” and the bomb should not be used, at least not unless Japan first learned the terms and had a chance to surrender.`, "quoted words in quotation marks · rest paraphrased", { x: 690, y: 240, w: 1130, size: 48, at: .15, hl: [.45] }); };
R[40] = () => { desk(); const el = photo("petition_scan", 330, 60, 560, { h: 800, rot: -2, zoom: 0 }); live(u => el.style.left = 330 + 560 * sm((u - .45) * 2.2) + "px");
  const d = card(1500, -20, 500, `<div style="height:1000px"></div>`, { at: 0, rot: 0, z: 6, css: "background:#2b1a0f;border-left:18px solid #4a2f1a" }); add(`<div style="position:absolute;left:44px;top:500px;width:90px;height:26px;background:#b8955d"></div>`, d);
  lab(1680, 330, "never reached him", "red", .75); clock("17 July", "FINAL VERSION"); };
// ---------- S6 the invasion ----------
R[41] = () => { map({ relief: [136, 33, 143, 38], view: [139.6, 34.4, 5, 42], to: [139.7, 35.1, 3.2, 38], pins: [pin("Tokyo", 0, { off: [0, -66] })] });
  clock("83,793", "OFFICIAL DEATH COUNT · MARCH 1945 RAID"); rev(rowEl().querySelector(".clock"), .7); lab(1450, 220, "more than 16 square miles burned", "dark", .35); };
R[42] = () => { map({ relief: [128, 28, 135, 35.2], view: [131.6, 30.2, 6.5, 52], to: [130.9, 31.4, 4.6, 46], pins: [{ p: [130.7, 31.8], label: "Kyushu", at: .45 }] });
  clock("1 November", "FIRST LANDING: KYUSHU"); lab(1450, 240, "18 June: Truman meets his military chiefs", "dark", .1); };
const bars = (x, y, w, rows, max, a0, step) => dyn(u => rows.map(([n, v, l], i) => { const k = sm((u - a0 - i * step) * 4), yy = y + i * 108;
  return `<text x="${x - 20}" y="${yy + 46}" text-anchor="end" style="font:700 34px Bahnschrift">${n}</text><rect x="${x}" y="${yy}" width="${w * v / max * k}" height="66" fill="#f2c14e"/><text x="${x + w * v / max * k + 18}" y="${yy + 46}" style="font:700 34px Bahnschrift;opacity:${k}">${l}</text>`; }).join(""));
R[43] = () => { bg("board"); doc("026_03", "", { box: [40, 150, 1000, 640], view: [545, 1075, 760], to: [545, 1080, 720], marks: [[200, 1008, 335, 30, .2], [200, 1044, 335, 30, .32], [200, 1084, 335, 30, .44], [200, 1120, 345, 48, .56], [200, 1172, 335, 42, .68]] });
  bars(1330, 150, 400, [["Leyte", 17000, "17,000"], ["Luzon", 31000, "31,000"], ["Iwo Jima", 20000, "20,000"], ["Okinawa", 41700, "34,000 + 7,700"], ["Normandy 30 d", 42000, "42,000"]], 52000, .2, .12);
  lab(1460, 780, "US killed, wounded, missing", "dark", .1); cite(`Minutes, 18 June 1945 · ${nara}`); };
R[44] = () => { bg("board"); doc("026_03", "", { box: [260, 90, 1400, 270], view: [510, 1328, 760], to: [510, 1328, 720], marks: [[270, 1309, 580, 20, .15], [203, 1327, 645, 20, .3]] });
  bars(620, 500, 800, [["Luzon", 31000, "31,000"]], 50000, .35, 0);
  dyn(u => { const k = sm((u - .55) * 3.5); return `<text x="600" y="746" text-anchor="end" style="font:700 34px Bahnschrift">Kyushu, 30 days</text><rect x="620" y="700" width="${800 * 31 / 50 * k}" height="66" fill="none" stroke="#f2c14e" stroke-width="6" stroke-dasharray="16 10"/><text x="${640 + 496 * k}" y="746" style="font:700 34px Bahnschrift;opacity:${k}">not more than ≈ 31,000</text>`; });
  note("bar: the paper’s comparison with Luzon"); cite(`Minutes, 18 June 1945 · ${nara}`); };
R[45] = () => { chalk(box(420, 560, 260, 240, "y") + T(550, 860, "≈ 31,000", 56, YEL) + at(.35, box(380, 470, 340, 70, "r") + T(550, 520, "30 days only", 44, RED))
  + at(.65, `<rect class="c" x="1180" y="300" width="260" height="500" stroke-dasharray="20 18" style="stroke:#8a877d"/>` + T(1310, 580, "?", 160) + T(1310, 860, "whole war: far larger numbers", 42) + T(1310, 920, "also cited · disputed", 42, RED)));
  doc("026_03", "", { box: [120, 70, 900, 220], view: [500, 715, 700], to: [500, 715, 680], marks: [[600, 692, 215, 20, .08], [180, 711, 390, 20, .18]] }); note("schematic · ghost bar has no value"); };
R[46] = () => doc("026_04", `Minutes, 18 June 1945, p. 3 · ${nara}`, { view: [500, 520, 1200], to: [515, 355, 800], marks: [[260, 305, 548, 20, .25], [196, 323, 645, 20, .4], [196, 342, 645, 20, .55], [196, 361, 635, 20, .68], [196, 379, 225, 20, .8], [168, 298, 40, 105, .15, "circle"]] });
// ---------- S7 Potsdam ----------
R[47] = () => { desk(); photo("potsdam", 360, 60, 1200, { h: 820, zoom: .13 }); lab(330, 180, "Potsdam, Germany", "red", .3); lab(330, 260, "Churchill · Truman · Stalin", "", .65); };
R[48] = () => { bg("black"); photo("trinity", 340, 70, 1240, { h: 800, zoom: .1, rot: 0 }); clock("16 July", "NEW MEXICO · TEST SITE"); };
const q49 = (a, o) => quote("Diary, 17 July · transcription", `“<mark>Fini Japs when that comes about.</mark>”`, "Truman, on Soviet entry set for 15 August", { x: 100, y: 300, w: 780, size: 52, rot: -2, at: a, ...o });
R[49] = () => { desk(); q49(.04, { x: 440, w: 1050, size: 62, hl: [.6] }); };
R[50] = () => { desk(); q49(0, { hl: [-1] }); quote("Diary, 18 July · transcription", `“Believe Japs will fold before Russia comes in. I am sure they will <mark>when Manhattan appears over their homeland</mark>.”`, "Truman, after discussing the test with Churchill", { x: 960, y: 230, w: 860, size: 48, rot: 1.5, at: .2, hl: [.65] }); stamp(300, 180, "17 JULY", .1); stamp(1420, 120, "18 JULY", .3); };
R[51] = () => { desk(); card(150, 190, 520, `<div class="kick">Manhattan =</div><div style="font:700 80px 'Courier New';margin-top:12px">the bomb</div>`, { at: .05, rot: -4 });
  quote("Stimson diary, 21 July · quoted", `The President was “<mark>tremendously pepped up by it</mark>.”`, "after the full test report arrived", { x: 700, y: 370, w: 1080, size: 62, at: .35, hl: [.7] }); };
R[52] = () => { map({ flat: WORLD, view: [90, 40, 150, 34], to: [90, 42, 135, 32], pins: [{ p: CITY.Tokyo, label: "Tokyo", at: 0 }, { p: MOSCOW, label: "Moscow", at: .25 }], routes: [{ pts: [CITY.Tokyo, [105, 52], [70, 60], MOSCOW], at: .2, dur: .35, lift: 2 }], note: "map · signal line schematic" });
  lab(760, 760, "intercepted by US codebreakers", "red", .15); card(1180, 640, 620, `<div class="kick">Japan’s foreign minister</div><div style="font:700 34px/1.4 'Courier New';margin-top:10px">ruled out anything like unconditional surrender</div>`, { at: .75, rot: 2, z: 12 }); };
R[53] = () => chalk(T(960, 130, "keep the emperor?", 90, YEL) + P("M960 220V780") + at(.15, T(500, 280, "signal that Japan might", 52) + person(500, 640) + T(500, 710, "Stimson and others", 46, YEL))
  + at(.45, T(1420, 280, "resisted", 52, RED) + person(1420, 640) + T(1420, 710, "Byrnes and others", 46, YEL)) + at(.75, T(960, 890, "the assurance", 66) + P("M720 870L1200 870", "r")));
// ---------- S8 Kyoto ----------
R[54] = () => { kyotoMap([135.2, 34.2, 11, 40], [135.7, 34.8, 7, 38], [pin("Kyoto", 0)]); lab(1450, 200, "Stimson: take it off the list", "red", .35); };
R[55] = () => { desk(); photo("stimson_1945", 90, 220, 640, { rot: -2, cap: "Henry Stimson (photo: 10 August 1945)" }); quote("Stimson diary, 24 July · paraphrase", `Such an act might leave <mark>a bitterness</mark> that would make it impossible, after the war, to reconcile Japan <mark>to America rather than to Russia</mark>.`, "paraphrase, not a quotation", { x: 850, y: 250, w: 960, size: 46, at: .15, hl: [.35, .75] }); };
R[56] = () => { map({ relief: JAPAN, view: [134, 34.6, 14.5, 40], to: [133.4, 34.5, 13, 40], pins: [pin("Kyoto", 0, { dim: .25 }), pin("Hiroshima", 0), pin("Kokura", 0), pin("Niigata", 0), pin("Nagasaki", .65)] });
  lab(520, 190, "Truman agreed", "dark", .1); };
R[57] = () => { desk(); diary({ x: 180, y: 130, w: 1560, rot: -.6, body: `<p class="q" style="font-size:66px">… “<mark>The target will be a purely military one.</mark>”</p><div class="src">He wrote that he and Stimson were in accord · transcription</div>` });
  const m = rowEl().querySelector("mark"); live(u => m.style.backgroundSize = `${100 * ease.sine(clip((u - .55) * 3))}% 100%`); };
// ---------- S9 the order ----------
R[58] = () => { map({ flat: WORLD, view: [-30, 34, 112, 32], to: [-31, 38, 104, 30], note: "map · routes schematic", pins: [{ p: WASHINGTON, label: "Washington", at: 0 }, { p: POTSDAM, label: "Potsdam", at: .4 }],
    routes: [{ pts: [WASHINGTON, [-32, 58], POTSDAM], at: .2, dur: .3, lift: 3 }, { pts: [POTSDAM, [-30, 36], WASHINGTON], at: .65, dur: .3, color: "red", lift: 3 }] });
  lab(780, 220, "draft, written by Groves", "", .22); lab(900, 820, "Stimson’s approval sent back", "red", .7); };
R[59] = () => order({ view: [500, 330, 1100], to: [500, 485, 830], marks: [[290, 394, 460, 21, .15], [212, 413, 585, 21, .35], [212, 431, 585, 21, .55], [212, 449, 90, 21, .7]] });
R[60] = () => { const vp = order({ view: [520, 640, 900], to: [520, 648, 760], marks: [[268, 608, 560, 21, .2], [212, 628, 515, 21, .5]] });
  const dim = add(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 52% 12% at 50% 50%,#0000 70%,#000b 100%)"></div>`, vp); live(u => dim.style.opacity = sm(u * 3)); };
R[61] = () => { desk(); orderCard(150, 100, 560, 0); const c = card(640, 380, 1100, `<img src="../kaynak/png/060e_01.png" style="display:none"><div class="kick">Order, paragraph 2</div><p class="q" style="font-size:46px"><mark>Additional bombs will be delivered</mark> on the above targets as soon as made ready by the project staff.</p>`, { at: .1, rot: -1, z: 8 });
  const m = c.querySelector("mark"); live(u => m.style.backgroundSize = `${100 * ease.sine(clip((u - .45) * 3))}% 100%`); stamp(1300, 200, "ONE ORDER", .6, 70); };
R[62] = () => { desk(); stamp(1450, 180, "26 JULY", .1); quote("Potsdam Declaration · 26 July", `“The alternative for Japan is <mark>prompt and utter destruction</mark>.”`, "demanding the unconditional surrender of Japan’s armed forces", { x: 300, y: 330, w: 1300, size: 70, at: .08, hl: [.7] }); };
R[63] = () => { desk(); card(560, 90, 800, `<div class="kick">Potsdam Declaration</div><div style="font:700 50px 'Courier New';margin-top:10px">It did not mention:</div>`, { at: 0, rot: 0 });
  ["atomic bomb", "emperor", "Soviet Union"].forEach((t, i) => card(170 + i * 560, 500, 460, `<div style="font:700 54px 'Courier New';text-align:center;white-space:nowrap">${t}</div>`, { at: .15 + i * .22, rot: [-3, 2, -2][i] }));
  dyn(u => [0, 1, 2].map(i => `<path d="M${200 + i * 560} 570h400" stroke="#c4321f" stroke-width="14" opacity="${u > .3 + i * .22 ? 1 : 0}" pathLength="1" stroke-dasharray="${sm((u - .3 - i * .22) * 7)} 1"/>`).join(""), 8); };
R[64] = () => { desk(); quote("Japan’s prime minister · reported, in translation", `They could only <mark>ignore it</mark>.`, "reported reply: “apparently”", { x: 330, y: 320, w: 1260, size: 66, at: .04, hl: [.65] }); };
// ---------- S10 the sixth of August ----------
R[65] = () => { model("b65", [], { note: "model reconstruction · airfield layout invented" }); clock("31 July", "TINIAN · BOMB READY"); const b = rowEl().querySelector(".clock b"); live(u => b.textContent = u < .55 ? "31 July" : `${Math.min(5, 1 + Math.floor((u - .55) * 12))} August`); lab(1480, 160, "waiting for the weather", "dark", .6); };
R[66] = () => model("b66", [["len", "about 3 metres", 0, -300, .2], ["body", "about 4 tonnes", 330, 250, .6]], { note: "model reconstruction · simplified shape" });
R[67] = () => { model("b67", [["lead", "Enola Gay · Col. Paul Tibbets", 0, -260, .3, "red"], ["f1", "instruments and observers", -100, -200, .75]]); clock("6 August", "EARLY HOURS"); photo("tibbets", 1500, 450, 260, { at: .35, z: 12, rot: 3, cap: "Col. Tibbets, 6 Aug" }); };
R[68] = () => { const h = map({ relief: [128, 12, 150, 38], view: [139, 24, 31, 38], to: [132.8, 33.4, 8.5, 36], zk: .7, move: [0, .75], note: "map model · route schematic", pins: [{ p: TINIAN, label: "Tinian", at: 0 }, pin("Hiroshima", 0)], routes: [{ pts: [TINIAN, [139, 24], CITY.Hiroshima], at: .05, dur: .72, lift: .5 }] });
  clock("08:15", "6 AUGUST · JAPAN TIME"); rev(rowEl().querySelector(".clock"), .75); live(u => h.style.filter = `grayscale(${sm((u - .8) * 8)}) brightness(${1 - .25 * sm((u - .8) * 8)})`); };
R[69] = () => { bg("black"); rowEl().cam = "none"; text(960, 250, "90,000 – 166,000", "big", .25, "translate:-50% -50%"); text(960, 370, "within two to four months · Radiation Effects Research Foundation", "small", .3, "translate:-50% -50%");
  text(960, 620, "≈ 140,000", "big", .7, "translate:-50% -50%"); text(960, 740, "by the end of 1945 · City of Hiroshima", "small", .75, "translate:-50% -50%"); text(960, 100, "estimates of the dead", "small", 0, "translate:-50% -50%"); };
R[70] = () => doc("063_01", `Memo to the Chief of Staff, 6 August 1945 · ${nara}`, { view: [520, 780, 1150], to: [520, 980, 780], marks: [[545, 972, 288, 21, .55, "hl", .8], [208, 992, 125, 21, .75, "hl", .8]] });
R[71] = () => { desk(); quote("Statement in the President’s name · 6 August", `… on Hiroshima, “<mark>an important Japanese Army base</mark>.”`, "White House statement", { x: 260, y: 320, w: 1400, size: 66, at: .1, hl: [.55] }); };
// ---------- S11 the days after ----------
R[72] = () => doc("071_01", `Stimson memo of conference, 8 August 1945 · ${nara}`, { view: [500, 470, 1150], to: [505, 620, 860], marks: [[117, 586, 790, 22, .5, "hl", 1.4], [117, 640, 125, 20, .72, "hl", 1.4]] });
R[73] = () => { map({ flat: WORLD, view: [122, 40, 52, 38], to: [124, 43, 40, 36], note: "map · modern coastlines · arrows schematic", pins: [{ p: [125.3, 43.9], label: "Manchuria", at: .5, color: "dark", cls: "dark", s: .6 }],
    routes: [[[118, 52], [123, 46.5]], [[136, 49], [128, 45.5]], [[111, 45], [120, 43.5]]].map((pts, i) => ({ pts, at: .45 + i * .07, dur: .3, color: "red", w: .16 })) });
  clock("8 August", "SOVIET DECLARATION OF WAR"); lab(1400, 180, "effective 9 August", "dark", .6); };
R[74] = () => { model("b74", [["craft", "B-29 Bockscar · Fat Man aboard", 0, -250, .15]]);
  const before = [...rowEl().children].filter(e => !e.matches(".clock"));
  const h = map({ relief: [128, 30, 134, 35.5], view: [130.6, 33.1, 5.6, 38], to: [130.4, 33.2, 4.8, 36], move: [.55, .45], note: "map model · route schematic", pins: [pin("Kokura", .6, { label: "first target: Kokura", off: [40, -66], dim: .78 }), pin("Nagasaki", .78, { off: [0, -66] })], routes: [{ pts: [CITY.Kokura, [130.9, 32.8], CITY.Nagasaki], at: .65, dur: .25, lift: .7 }] });
  const after = [...rowEl().children].slice([...rowEl().children].indexOf(h) + 1);
  live(u => { const o = sm((u - .52) * 10); h.style.opacity = o; after.forEach(e => e.style.visibility = o > .5 ? "visible" : "hidden"); before.forEach(e => e.style.visibility = o > .5 ? "hidden" : "visible"); }); clock("9 August", "SECOND MISSION"); };
R[75] = () => { bg("black"); rowEl().cam = "none"; text(960, 360, "estimates of the dead · Nagasaki · within two to four months", "small", 0, "translate:-50% -50%"); text(960, 500, "60,000 – 80,000", "big", .25, "translate:-50% -50%"); text(960, 640, "Radiation Effects Research Foundation", "small", .35, "translate:-50% -50%"); };
R[76] = () => { desk(); photo("truman", 100, 170, 440, { h: 560, rot: -3 }); quote("Radio report · 9 August · paraphrase", `Hiroshima was <mark>a military base</mark>, chosen to avoid, <mark>as far as possible</mark>, the killing of civilians.`, "paraphrase of the President’s radio report", { x: 700, y: 280, w: 1100, size: 54, at: .15, hl: [.45, .7] }); };
// ---------- S12 the rule changes ----------
R[77] = () => { desk(); doc("082_01", "", { box: [330, 60, 1260, 860], view: [500, 520, 1050], to: [490, 680, 800], marks: [[690, 734, 100, 28, .6], [175, 773, 130, 28, .65]] }); cite(`Groves to the Chief of Staff, 10 August 1945 · ${nara}`); };
R[78] = () => { desk(); quote("Diary of Henry Wallace, Secretary of Commerce · 10 August", `Truman said he had <mark>given orders to stop atomic bombing</mark>.`, "paraphrase of the diary entry", { x: 300, y: 320, w: 1300, size: 60, at: .04, hl: [.65] }); };
R[79] = () => { desk(); rowEl().cam = "push"; quote("Wallace diary, 10 August 1945 · quoted", `“He said the thought of <mark>wiping out another hundred thousand people was too horrible</mark>. He didn’t like the idea of killing, as he said, ‘<mark>all those kids</mark>.’”`, "University of Iowa Libraries, Henry A. Wallace diary", { x: 250, y: 230, w: 1420, size: 60, rot: 0, at: 0, hl: [.2, .78] }); };
R[80] = () => doc("082_01", `Handwritten note, 10 August 1945 · ${nara}`, { view: [500, 820, 1250], to: [500, 1085, 760], dur: .45, marks: [[160, 975, 690, 245, .55, "circle"]] });
R[81] = () => { bg("black"); doc(ORDER, "", { box: [40, 190, 900, 620], view: [520, 645, 700], to: [520, 645, 660], marks: [[268, 608, 560, 21, .12], [212, 628, 515, 21, .2]] });
  doc("082_01", "", { box: [980, 190, 900, 620], view: [500, 1090, 760], to: [500, 1095, 720], marks: [[160, 975, 690, 245, .55, "circle"]] });
  lab(490, 110, "JULY · “as soon as made ready”", "", .08); lab(1430, 110, "AUGUST · “express authority from the President”", "red", .5); cite(`25 July order · 10 August note · ${nara}`); };
// ---------- S13 two speeches ----------
R[82] = () => chalk(T(960, 110, "Tokyo · early hours of 10 August", 60) + P("M360 620L940 620L900 700L400 700Z") + P("M980 620L1560 620L1520 700L1020 700Z") + [470, 650, 830].map(x => person(x, 600)).join("") + [1090, 1270, 1450].map(x => person(x, 600)).join("")
  + at(.15, T(960, 270, "the leaders were split", 56, RED)) + at(.5, T(960, 830, "Emperor Hirohito: accept Potsdam on one condition", 50, YEL) + T(960, 900, "his powers as sovereign ruler not be harmed", 50, YEL)));
R[83] = () => { desk(); quote("Washington’s answer · cable", `The emperor would be <mark>subject to</mark> the Allied supreme commander.`, "paraphrase", { x: 300, y: 320, w: 1300, size: 62, at: .04, hl: [.55] }); };
R[84] = () => { desk(); card(560, 150, 800, `<div class="kick">Tokyo · August 1945</div><div style="height:420px"></div>`, { at: 0, rot: -1 }); stamp(700, 290, "14 AUGUST: ACCEPT", .15, 60); text(960, 520, "A coup attempt by army officers failed.", "small", .65, "translate:-50% -50%;color:#1d1b17;z-index:12;font:700 30px 'Courier New'"); };
R[85] = () => { quoteSplit(85); photo("rescript", 1120, 250, 580, { at: .3, rot: 3, cap: "Imperial rescript, August 1945" }); clock("12:00", "15 AUGUST · RADIO"); lab(960, 840, "no mention of the Soviet declaration of war", "red", .8); };
R[86] = () => { quoteSplit(86); lab(1420, 820, "no mention of the bomb", "red", .82); };
R[87] = () => { quoteSplit(87); rowEl().cam = "pull"; lab(500, 800, "rescript to the people: the bomb", "red", .15); lab(1420, 800, "rescript to the military: the Soviet entry", "red", .5); title(360, 90, "Two messages. Two emphases.", .05, "width:1200px;text-align:center;font-size:62px"); };
// ---------- S14 what historians dispute ----------
const CLAIM = [
  ["Gar Alperovitz", "Officials saw softer terms and Soviet entry might be enough. Rivalry with Moscow weighed heavily."],
  ["Richard Frank", "Intercepts showed forces preparing a last battle. US leaders did not think peace was at hand."],
  ["Barton Bernstein", "Main aim: end the war quickly. Impressing the Soviets: a bonus."]];
const evidence = n => { bg("board"); title(480, 70, "Was the bomb needed?", n === 88 ? .05 : null, "width:960px;text-align:center;font-size:64px");
  CLAIM.slice(0, n - 87).forEach(([who, c], i) => card([90, 1250, 670][i], [300, 280, 560][i], 580, `<div class="kick">${who}</div><div style="font:700 33px/1.42 'Courier New';margin-top:12px">${c}</div>`, { at: i === n - 88 ? .12 : 0, rot: [-2, 2, -1][i] }));
  if (n >= 89) svg(`<path d="M690 420L1240 400" stroke="#e0503c" stroke-width="5" stroke-dasharray="18 14" fill="none"/>`, 1); };
R[88] = () => evidence(88);
R[89] = () => evidence(89);
R[90] = () => evidence(90);
R[91] = () => { bg("board"); title(420, 60, "What forced the surrender?", .02, "width:1080px;text-align:center;font-size:60px");
  dyn((u, v) => { const a = .16 * Math.sin(v * 1.5) * (u > .15 ? 1 : .2), x = 560 * Math.cos(a), y = 560 * Math.sin(a), pan = (px, py) => `<path class="c" d="M${px} ${py}l-150 220M${px} ${py}l150 220M${px - 170} ${py + 220}h340"/>`;
    return `<path class="c" d="M960 330V760M820 760h280"/><path class="c y" d="M${960 - x} ${330 - y}L${960 + x} ${330 + y}"/>${pan(960 - x, 330 - y)}${pan(960 + x, 330 + y)}`; });
  card(110, 680, 640, `<div class="kick">Sadao Asada</div><div style="font:700 34px/1.4 'Courier New';margin-top:8px">stresses the atomic shock</div>`, { at: .15, rot: -2 });
  card(1170, 660, 660, `<div class="kick">Tsuyoshi Hasegawa</div><div style="font:700 34px/1.4 'Courier New';margin-top:8px">neither blow a knockout; Soviet entry mattered more than the bombs</div>`, { at: .5, rot: 2 }); };
R[92] = () => { desk(); const el = photo("truman", 1180, 170, 400, { h: 520, rot: -2 }); live(u => { const k = sm((u - .5) * 2.2); el.style.left = 1180 + 260 * k + "px"; el.style.scale = 1 - .28 * k; });
  quote("Alex Wellerstein, 2025", `Scholars have long seen Truman as far from “<mark>the decider</mark>”. Groves called his role one of noninterference.`, "historian’s argument", { x: 120, y: 330, w: 1000, size: 46, at: .25, hl: [.5], z: 6 }); };
R[93] = () => { desk(); const c = (x, y, k, t, a, r) => card(x, y, 440, `<div class="kick">${k}</div><div style="font:700 54px/1.3 'Courier New';margin-top:10px">${t}</div>`, { at: a, rot: r });
  c(130, 220, "saved", "Kyoto", .02, -3); c(740, 440, "believed (likely)", "Hiroshima: a military base", .28, 2); c(1360, 220, "learned otherwise", "8 August", .55, -2);
  dyn(u => `<path d="M440 340Q640 620 900 520T1520 330" fill="none" stroke="#c4321f" stroke-width="7" pathLength="1" stroke-dasharray="${sm((u - .15) * 1.6)} 1"/>`, 3);
  lab(960, 860, "Wellerstein’s interpretation · others: misunderstanding or self-deception", "dark", .75); };
R[94] = () => { desk(); photo("truman", 100, 180, 420, { h: 540, rot: -3 }); quote("Truman’s handwritten notes, December 1945 · quoted", `The most terrible decision a man ever had to make was made by him at Potsdam. He and Stimson had weighed it, “<mark>but the President had to decide</mark>.”`, "paraphrase; quoted words in quotation marks", { x: 660, y: 240, w: 1160, size: 48, at: .15, hl: [.75] }); };
R[95] = () => { desk(); quote("Same notes, December 1945 · paraphrase", `Japan was given <mark>fair warning</mark>; the cities picked were ones where <mark>war work</mark> was the main industry.`, "paraphrase", { x: 110, y: 190, w: 960, size: 46, at: 0, hl: [.2, .65] });
  card(1180, 150, 620, `<div class="kick">Potsdam Declaration</div><div style="font:700 38px/1.4 'Courier New';margin-top:10px">no atomic bomb named</div>`, { at: .35, rot: 3 });
  card(1120, 520, 660, `<div class="kick">May 31 · Conant</div><div style="font:700 38px/1.4 'Courier New';margin-top:10px">a war plant surrounded by workers’ houses</div>`, { at: .7, rot: -2 }); };
// ---------- S15 end ----------
R[96] = () => { desk(); stamp(1330, 190, "25 JULY 1945", .35, 70); diary({ x: 380, y: 270, at: 0 }); };
R[97] = () => { desk(); const d = diary({ x: 90, y: 200, w: 820, body: `<p class="q" style="font-size:44px">… <mark>soldiers and sailors</mark> are the target and <mark>not women and children</mark>.</p><div class="src">transcription</div>` });
  const o = card(990, 260, 840, `<div class="kick">Order · same date</div><p class="q" style="font-size:44px"><mark>Hiroshima, Kokura, Niigata and Nagasaki</mark> … <mark>Additional bombs will be delivered</mark> …</p><div class="src">${nara}</div>`, { at: .45, rot: 1.5 });
  [...d.querySelectorAll("mark"), ...o.querySelectorAll("mark")].forEach((m, i) => live(u => m.style.backgroundSize = `${100 * ease.sine(clip((u - [.1, .25, .6, .75][i]) * 6))}% 100%`)); };
const recap = (lit) => [["Target list", "May"], ["Advisory committee", "May 31"], ["Scientists’ objections", "June–July"], ["Kyoto spared", "Secretary of War"], ["The President’s part", "still argued"]].map(([n, s], i) =>
  folder([100, 710, 1320, 400, 1010][i], i < 3 ? 190 : 560, n, s, lit ? null : 0, { w: 480, h: 220 }));
R[98] = () => { desk(); rowEl().cam = "pull"; recap(true).forEach((f, i) => live(u => { const k = sm((u - .05 - i * .18) * 7); f.style.filter = `brightness(${.4 + .6 * k})`; f.style.scale = 1 + .06 * k * (u < .23 + i * .18 ? 1 : 0); })); };
R[99] = () => { desk(); rowEl().cam = "pull"; FILES.forEach(([n, s], i) => folder(110 + (i % 4) * 450, [190, 150, 210, 170, 580, 620, 560, 600][i], n, s, 0, { w: 370 })); lab(960, 480, "in these records: no single meeting found that weighed and settled it all", "dark", .35); };
R[100] = () => { desk(); rowEl().cam = "push"; FILES.forEach(([n, s], i) => folder([60, 90, 1450, 1480, 330, 1180, 40, 1420][i], [90, 640, 70, 660, 30, 720, 370, 360][i], n, s, 0, { w: 370 })); orderCard(690, 90, 540, 0);
  const dim = add(`<div style="position:absolute;inset:0;z-index:14"></div>`); live(u => { const k = sm(u * 1.2); dim.style.background = `radial-gradient(ellipse ${75 - 50 * k}% ${95 - 40 * k}% at 50% 46%,#0000 55%,#000000${(Math.round(120 + 120 * k)).toString(16)} 100%)`; }); };

// ---------- thumbnails: 101 A, 102 B, 103 C (lower right kept empty) ----------
const big = (x, y, html, size = 150, css = "") => add(`<div class="title" style="left:${x}px;top:${y}px;font:700 ${size}px/1.05 Bahnschrift;${css}">${html}</div>`);
R[101] = () => { bg("black"); add(`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 30% 35%,#3a2a20,#0000 70%)"></div>`);
  big(80, 50, "WHO<br>DECIDED?", 290, "background:none;box-shadow:none;color:#f6efdc;padding:0;line-height:.95");
  stamp(1440, 90, "25 JULY 1945", 0, 70);
  const p = add(`<div style="position:absolute;left:-30px;top:665px;width:1980px;height:215px;rotate:-2deg;box-shadow:0 30px 70px #000;border-block:10px solid #f6f2e8"></div>`);
  const v = doc(ORDER, "", { box: [0, 0, 1980, 195], view: [455, 462, 540], to: [455, 462, 540], marks: [[300, 447, 112, 26, 0, "circle"], [412, 447, 75, 26, 0, "circle"], [488, 447, 76, 26, 0, "circle"], [610, 447, 98, 26, 0, "circle"]] });
  v.style.position = "absolute"; p.appendChild(v); };
R[102] = () => { desk(); const c = (x, y, w, r, k, t) => card(x, y, w, `<div class="kick" style="font-size:40px">${k}</div><div style="font:700 78px/1.25 'Courier New';margin-top:20px">${t}</div>`, { at: 0, rot: r });
  c(70, 360, 840, -4, "Diary · 25 July · transcription", "“…not women and children.”"); c(1010, 330, 840, 3, "Order · 25 July · excerpt", "“Additional bombs will be delivered…”");
  big(150, 60, "ONE DAY. TWO PAPERS.", 140); };
R[103] = () => { map({ relief: JAPAN, view: [134.4, 34.8, 13.5, 40], to: [134.4, 34.8, 13.5, 40], note: "map model", pins: ["Hiroshima", "Kokura", "Niigata", "Nagasaki"].map((n, i) => ({ p: CITY[n], at: 0, s: i ? 1.2 : 2.2, color: i ? "#6a6a64" : "red" })) });
  big(70, 60, "FOUR CITIES", 210); };

await build(R);
