// One function per narration sentence of ../SCRIPT.md (same numbers). Rows 66+ are thumbnails (8 s each, 1920x1080, downscale to 1280x720).
import { build, add, bg, lab, note, cite, stamp, title, text, card, quote, folder, doc, svg, chalk, T, RED, YEL, P, box, arrow, circ, dyn, model, live, rowEl, clip, ease } from "./engine.js";

const R = {};
const sq = (s, n) => window.SEQ?.[s + "r" + n] ? s + "r" + n : s;   // moving sequence for this row if rendered
const MK = await (await fetch("marks.json", { cache: "no-store" })).json();
const at = (a, inner) => `<g data-at="${a}">${inner}</g>`;
const desk = () => bg("desk");
const ROBB = "Robb-Silberman Commission report, 31 March 2005 · US GPO";
// highlight / circle box for text `s` on pdf page `p`, shown at fraction a of the sentence
const mk = (p, s, a, kind = "hl", i = 0, pad = 6) => { const [x, y, w, h] = MK[p][s][i]; return [x - pad, y - 3, w + 2 * pad, h + 6, a, kind]; };
const mid = (p, s, i = 0) => { const [x, y, w, h] = MK[p][s][i]; return [x + w / 2, y + h / 2]; };
// report page, zoomed to a phrase; marks = [[text, a, kind, index]]
const page = (p, focus, marks, o = {}) => { const [, cy] = mid(p, focus, o.i ?? 0), cx = 500, z = Math.max(o.w ?? 0, 780) / 1.12;
  return doc("p" + p, `${ROBB} · PDF p. ${p}`, { box: [120, 70, 1680, 840], view: [cx, cy + (o.dy ?? 20), z * 1.12], to: [cx, cy + (o.dy ?? 20), z * 1.05], marks: marks.map(([s, a, k, i]) => mk(p, s, a, k, i ?? 0)) }); };
const tcard = (kick, body, o = {}) => quote(kick, body, o.src ?? "", { x: o.x ?? 360, y: o.y ?? 300, w: o.w ?? 1200, size: o.size ?? 54, rot: o.rot ?? -1, at: o.at ?? 0, hl: o.hl, z: o.z });
const files = (a = [0, .1, .2], nm = ["FILE 1", "FILE 2", "FILE 3"], sub = ["the tubes", "a paper", "Curveball"]) => nm.forEach((n, i) => folder(160 + i * 560, 380, n, sub[i], a[i], { w: 470, h: 230 }));
const MN = "model reconstruction · simplified · not to scale";

// ---------- S1 hook ----------
R[1] = () => model(sq("b1", 1), [["tube", "high-strength aluminum tube", -40, -190, .25]]);
R[2] = () => { model(sq("b1", 2), []); quote("Powell · UN Security Council · 5 Feb 2003 · transcription", `“… Most U.S. experts think they are intended to serve as <mark>rotors in centrifuges</mark> used to enrich uranium.”`, "White House archive transcript", { x: 880, y: 560, w: 960, size: 38, rot: -1, at: .35, hl: [.6] }); };
R[3] = () => page(3, "dead wrong", [["dead wrong", .45, "circle"]], { w: 700 });
R[4] = () => { desk(); files([.1, .2, .3], ["?", "?", "?"], ["closed", "closed", "closed"]); text(960, 160, "How does that happen?", "big", .05, "translate:-50% 0;font-size:96px"); };
R[5] = () => { desk(); tcard("Commission charter · 2005", `Interviews with policymakers were <mark>“not to review how policymakers subsequently used that information.”</mark>`, { x: 140, y: 120, w: 1000, size: 40, at: .5, rot: -1.5 });
  tcard("Commission · analysts", `The analysts <mark>“universally agreed that in no instance did political pressure”</mark> change their judgments.`, { x: 860, y: 520, w: 940, size: 40, at: .15, rot: 1.2 }); };
R[6] = () => chalk(at(.05, [[300, 300], [420, 600], [300, 860], [1560, 280], [1480, 640], [1560, 880]].map(([x, y]) => arrow(x, y, 940 + (x < 960 ? -90 : 90), 570)).join("")) + at(.5, box(850, 500, 220, 140, "y")) + at(.7, T(960, 760, "many arrows, one small box", 56, YEL)) + T(960, 130, "who lied?  no.  how does a system agree?", 54));
R[7] = () => { desk(); ["the tubes", "a forged paper", "Curveball"].forEach((n, i) => folder(160 + i * 560, 380, `FILE ${i + 1}`, n, .1 + .28 * i, { w: 470, h: 230 })); };
R[8] = () => { desk(); tcard("scope", `Inside this video: the tubes, a forged paper, Curveball.<br>Outside it: the al-Qaeda link, the British dossier, the war itself.`, { x: 300, y: 330, w: 1320, size: 46, at: .1, rot: 0 }); };
// ---------- S2 file 1 ----------
R[9] = () => { desk(); folder(560, 360, "FILE 1", "the tubes", 0, { w: 800, h: 300, size: 72 }); stamp(1280, 300, "FILE 1", .25, 70); };
R[10] = () => { desk(); tcard("October 2002 National Intelligence Estimate · as described in the Commission report", `Baghdad had reconstituted its nuclear weapons program · confidence: <mark>moderate</mark>`, { x: 260, y: 330, w: 1400, size: 52, at: .1, hl: [.6] }); cite(ROBB + " · printed p. 56"); };
R[11] = () => { desk(); tcard("most agencies · paraphrase", `Iraq’s pursuit of high-strength <mark>aluminum tubes</mark>: compelling evidence.`, { x: 120, y: 200, w: 900, size: 44, at: .1, rot: -2 });
  tcard("Department of Energy", `Did not agree.`, { x: 1100, y: 420, w: 600, size: 62, at: .55, rot: 3 }); stamp(1280, 300, "DOE: NO", .7, 48); };
R[12] = () => model(sq("b2c", 12), [["rotor", "ROTOR?", 0, -190, .3]], { note: MN + " · centrifuge housing" });
R[13] = () => chalk(T(960, 200, "the CIA’s reasoning", 60, YEL) + at(.25, T(960, 420, "• the tubes could be used as centrifuge rotors", 56)) + at(.55, T(960, 560, "• Iraq was good at hiding its programs", 56)));
R[14] = () => model(sq("b2r", 14), [["rocket", "ROCKET?", 0, -190, .4, "red"]], { note: MN + " · same tube, different use" });
R[15] = () => { desk(); tcard("Department of Energy · as quoted by the Commission", `Tubes could be modified for rotors, but other conventional military uses were <mark>“more plausible.”</mark>`, { x: 260, y: 330, w: 1400, size: 50, at: .1, hl: [.7] }); cite(ROBB + " · printed p. 57"); };
R[16] = () => { desk(); tcard("State Dept. intelligence bureau · paraphrase", `Agreed with the Department of Energy.`, { x: 90, y: 260, w: 800, size: 46, at: .05, rot: -2 });
  tcard("IAEA · as quoted", `Usable in a gas centrifuge, but <mark>“not directly suited to that use.”</mark>`, { x: 960, y: 480, w: 880, size: 46, at: .55, rot: 2, hl: [.75] }); };
R[17] = () => { desk(); tcard("NGIC · as quoted by the Commission", `A <mark>“very low probability”</mark> that the tubes were for conventional rockets.`, { x: 260, y: 330, w: 1400, size: 52, at: .1, hl: [.55] }); };
R[18] = () => chalk(at(.1, box(240, 400, 400, 200, "r") + T(440, 520, "CIA", 90)) + at(.45, arrow(660, 500, 1160, 500, "y")) + at(.55, box(1180, 400, 520, 200) + T(1440, 520, "policymakers", 66)) + at(.8, T(960, 760, "“tubes are for centrifuges”", 60, YEL)));
R[19] = () => { desk(); quote("Powell · UN Security Council · 5 Feb 2003 · transcription", `“There is controversy about what these tubes are for.” … “<mark>Most U.S. experts think they are intended to serve as rotors in centrifuges used to enrich uranium.</mark>”`, "White House archive transcript", { x: 240, y: 230, w: 1440, size: 50, at: .1, hl: [.55] }); };
R[20] = () => { desk(); tcard("Powell · same speech · paraphrase", `Other experts, and the Iraqis themselves, said the tubes were for <mark>rocket bodies</mark>.`, { x: 120, y: 180, w: 1000, size: 44, at: .05, rot: -1.5, hl: [.5] });
  tcard("Powell · paraphrase", `But why keep refining such specifications for something that, as a rocket, would soon be <mark>blown into shrapnel</mark>?`, { x: 800, y: 540, w: 1000, size: 44, at: .5, rot: 1.5, hl: [.85] }); };
R[21] = () => { model(sq("b2r", 21), [], { note: MN }); quote("Iraq Survey Group · as quoted by the Commission", `Iraq’s effort to procure the tubes is <mark>“best explained by its efforts to produce 81-mm rockets.”</mark> No evidence the tubes were meant for a gas centrifuge.`, ROBB + " · printed p. 52", { x: 700, y: 120, w: 1100, size: 40, at: .15, rot: 1, hl: [.55] }); };
R[22] = () => page(69, "decidedly wrong", [["decidedly wrong", .5, "circle"]], { w: 620 });
R[23] = () => chalk(at(.05, T(520, 330, "COULD IT?", 150) + T(1400, 330, "what for?", 60, YEL)) + at(.45, arrow(700, 400, 1200, 400, "y") + arrow(1200, 440, 700, 440, "y")) + at(.65, T(520, 700, "could it?", 60) + T(1400, 700, "WHAT FOR?", 150, YEL)) + T(960, 150, "the tubes: two questions", 54));
R[24] = () => model(sq("b1", 24), [["tube", "could it?", 0, -200, .3, "red"]]);
// ---------- S3 file 2 ----------
R[25] = () => { desk(); folder(560, 360, "FILE 2", "a paper", 0, { w: 800, h: 300, size: 72 }); stamp(1280, 300, "FILE 2", .25, 70); };
R[26] = () => { desk(); quote("State of the Union · 28 January 2003 · transcription", `“<mark>The British government has learned that Saddam Hussein recently sought significant quantities of uranium from Africa.</mark>”`, "White House archive transcript", { x: 200, y: 280, w: 1520, size: 54, hl: [.5] }); };
R[27] = () => { desk(); quote("State of the Union · 28 January 2003 · transcription", `“The British government has learned that Saddam Hussein recently sought significant quantities of uranium from Africa.”`, "16 words (our count)", { x: 200, y: 230, w: 1520, size: 54, at: 0 });
  dyn(k => { let s = ""; for (let i = 0; i < 16; i++) if (k * 19 > i) s += `<path d="M${420 + i * 66} 690v50" stroke="#f2c14e" stroke-width="8" stroke-linecap="round"/>`; return s + `<text x="960" y="840" text-anchor="middle" style="font-size:90px;fill:#f2c14e">${Math.min(16, Math.floor(k * 19))}</text>`; }); };
R[28] = () => chalk(at(.1, P("M520 380L700 330L900 380L1000 500L930 640L720 690L560 600Z") + T(760, 520, "NIGER", 60) + T(760, 770, "(schematic)", 34)) + at(.5, box(1180, 360, 280, 360, "y") + P("M1220 440h200M1220 500h200M1220 560h200M1220 620h140", "y") + T(1320, 780, "documents", 48)));
R[29] = () => page(93, "forged documents", [["forged documents", .45, "circle", 1]], { i: 1, w: 560, dy: 40 });
R[30] = () => chalk(at(.05, box(160, 400, 380, 200) + T(350, 520, "U.S.", 90)) + at(.35, arrow(560, 500, 1160, 500, "y") + P("M760 430h160v140h-160Z", "y")) + at(.5, box(1180, 400, 560, 200, "r") + T(1460, 520, "IAEA", 90)) + at(.75, T(1460, 760, "FORGERIES", 100, RED)));
R[31] = () => { desk(); card(180, 90, 620, `<div class="kick">letter · our own illustration</div>` + [88, 100, 70, 94, 100, 60, 90, 76].map(w => `<div style="height:16px;width:${w}%;background:#1d1b1730;margin:22px 0"></div>`).join("") + `<div style="height:70px"></div>`, { at: .02, rot: -2, css: "height:760px" });
  ["problems in the letterhead", "forged signatures", "misspelled words", "wrong titles", "odd stamps", "a law that was out of date"].forEach((t, i) => { lab(1180, 170 + i * 120, t, i % 2 ? "" : "dark", .12 + i * .12); }); cite(ROBB + " · printed p. 78"); };
R[32] = () => page(75, "recalled", [["recalled", .5, "hl"]], { w: 560 });
R[33] = () => { desk(); tcard("limits", `We read only the American commission’s account.<br>The sentence credits the British government; we did not examine the British side.`, { x: 300, y: 330, w: 1320, size: 46, at: .1, rot: 0 }); };
R[34] = () => { desk(); folder(220, 380, "FILE 2", "closed", 0, { w: 470, h: 230 }); folder(900, 330, "FILE 3", "Curveball", .35, { w: 800, h: 300, size: 72 }); };
// ---------- S4 file 3 ----------
R[35] = () => { desk(); folder(560, 360, "FILE 3", "the trailers", 0, { w: 800, h: 300, size: 72 }); stamp(1280, 300, "FILE 3", .25, 70); };
R[36] = () => { desk(); quote("Powell · UN Security Council · 5 Feb 2003 · transcription", `“<mark>We have firsthand descriptions of biological weapons factories on wheels and on rails.</mark>”`, "White House archive transcript", { x: 220, y: 300, w: 1480, size: 56, hl: [.5] }); };
R[37] = () => model(sq("b3", 37), [["tr", "model from the description", 0, -170, .2], ["rail", "rail car", 0, -150, .5]], { note: "model built from the description, not a photograph · simplified" });
R[38] = () => { desk(); quote("Powell · UN Security Council · 5 Feb 2003 · transcription", `“Every statement I make today is backed up by sources, <mark>solid sources</mark>.”`, "White House archive transcript", { x: 220, y: 330, w: 1480, size: 56, hl: [.6] }); };
const SRC = (n) => chalk([["1 · Iraqi chemical", "engineer (eyewitness)"], ["2 · Iraqi civil", "engineer"], ["3 · third", "source"], ["4 · Iraqi major,", "defected"]].map(([a, b], i) => at(.12 + i * .17, box(100 + i * 440, 380, 400, 220, i == 3 ? "y" : "") + T(300 + i * 440, 470, a, 40) + T(300 + i * 440, 530, b, 40))).join("") + (n ? at(.55, T(960, 800, "4", 200, YEL)) : "") + T(960, 160, "Powell’s speech: four sources", 58));
R[39] = () => SRC(false);
R[40] = () => SRC(true);
R[41] = () => page(65, "fabricator", [["fabricator", .5, "circle", 0]], { w: 600 });
R[42] = () => chalk(at(.05, [0, 1, 2, 3, 4, 5].map(i => box(560 + i * 14, 300 + i * -14, 520, 300)).join("")) + at(.4, T(1560, 460, "almost 100", 90, YEL) + T(1560, 550, "reports", 56)) + at(.6, T(820, 720, "DIA human intelligence service", 46) + T(820, 790, "Jan 2000 – Sep 2001", 54, YEL)));
R[43] = () => chalk(at(.03, P("M200 540H1720") + [[300, "Jan 2000"], [740, "Sep 2001"], [1180, "5 Feb 2003"], [1600, "Dec 2003"]].map(([x, t]) => P(`M${x} 510v60`) + T(x, 470, t, 46)).join("")) + at(.55, T(1600, 640, "CIA direct access", 40, RED)) + at(.7, arrow(1180, 700, 1560, 700, "r")) + at(.35, T(520, 640, "foreign service handled him", 40, YEL)));
R[44] = () => page(108, "terrible hangover", [["terrible hangover", .45, "hl"]], { w: 620 });
R[45] = () => { page(108, "eve of", [["eve of", .4, "circle"]], { w: 620 }); lab(420, 36, "4 Feb 2003: e-mail · 5 Feb: speech", "dark", .3); };
R[46] = () => chalk(at(.05, box(180, 400, 440, 200) + T(400, 520, "CIA doubts", 62)) + at(.35, arrow(640, 500, 1160, 500, "y") + P("M880 400v200", "r")) + at(.55, box(1200, 400, 520, 200) + T(1460, 520, "the speech", 66)) + at(.75, T(960, 760, "not communicated to Powell before the speech", 50, RED)));
R[47] = () => page(28, "full understanding", [["full understanding", .55, "hl"], ["frailties", .7, "hl"]], { w: 600 });
R[48] = () => model(sq("b3", 48), [["tr", "FERMENTER?  →  HYDROGEN generator", 0, -170, .35], ["rail", "no production systems found", 0, -140, .7]], { note: "model built from the description, not a photograph · simplified" });
R[49] = () => { desk(); tcard("Iraq Survey Group · as described by the Commission · paraphrase", `<mark>No evidence</mark> of biological production systems on road vehicles or railway wagons. Biological stocks destroyed, probably in <mark>1991 and 1992</mark>.`, { x: 220, y: 270, w: 1480, size: 46, at: .1, hl: [.4, .75] }); cite(ROBB + " · printed p. 87"); };
R[50] = () => { desk(); tcard("NPR · 15 February 2011 · as reported", `Curveball told the Guardian he had wanted to bring down Saddam Hussein.`, { x: 300, y: 340, w: 1320, size: 50, at: .1, rot: 0 }); };
R[51] = () => chalk(at(.05, [0, 1, 2, 3].map(i => box(120 + i * 250, 300, 220, 140, i == 3 ? "y" : "") + T(230 + i * 250, 390, String(i + 1), 70)).join("")) + at(.3, P("M120 480Q620 560 1120 480", "y")) + at(.4, T(620, 620, "four sources in the speech", 44)) + at(.48, box(1400, 300, 400, 200, "r") + T(1600, 420, "one source", 62, RED)) + at(.56, T(1600, 560, "behind virtually all", 38) + T(1600, 610, "of the information", 38)));
// ---------- S5 file 4 ----------
R[52] = () => chalk([["THE TUBES", "one question:", "could it?"], ["THE PAPER", "a check", "that came too late"], ["THE FACTORIES", "one man"]].map(([h, a, b], i) => at(.05 + i * .3, T(340 + i * 620, 250, h, 56, YEL) + P(`M${190 + i * 620} 300h300`) + T(340 + i * 620, 480, a, 50) + T(340 + i * 620, 560, b || "", 50) + P(`M${340 + i * 620} 620v180`, "r"))).join(""));
R[53] = () => { desk(); folder(560, 360, "FILE 4", "why the chain held", 0, { w: 800, h: 300, size: 72 }); stamp(1280, 300, "FILE 4", .25, 70); text(960, 150, "So why did the chain hold?", "big", .1, "translate:-50% 0;font-size:90px"); };
R[54] = () => page(3, "serious errors", [["inability to collect", .25, "hl", 0], ["serious errors", .5, "hl"], ["assumptions", .75, "hl"]], { w: 720, dy: 10 });
R[55] = () => chalk([["collection", "Curveball"], ["analysis", "the tubes"], ["assumptions", "never labeled"]].map(([a, b], i) => at(.05 + i * .3, T(300, 280 + i * 230, a, 64, YEL) + arrow(560, 260 + i * 230, 1060, 260 + i * 230, "y") + T(1380, 280 + i * 230, b, 64))).join(""));
R[56] = () => chalk(at(.05, box(160, 360, 640, 260, "y") + T(480, 460, "dissent on record", 56) + T(480, 540, "State Dept. intelligence bureau", 34) + T(480, 590, "(nuclear judgment)", 34)) + at(.5, box(1120, 360, 640, 260, "r") + T(1440, 460, "e-mail", 70) + T(1440, 550, "never reached the speech", 40)));
R[57] = () => page(28, "in no instance", [["in no instance", .3, "hl"], ["skew or alter", .6, "hl"]], { w: 560, dy: 10 });
R[58] = () => page(28, "did not encourage", [["That said", .3, "hl"], ["did not encourage", .65, "hl"]], { w: 560, dy: -20 });
R[59] = () => { desk(); tcard("analysts", `In no instance did political pressure cause them to alter any judgment.`, { x: 90, y: 300, w: 820, size: 44, at: .05, rot: -1.5 });
  tcard("the environment", `It is hard to deny … an environment that did not encourage skepticism.`, { x: 1010, y: 300, w: 820, size: 44, at: .4, rot: 1.5 }); lab(960, 800, "no one ordered a change · but the room did not invite doubt", "dark", .7); };
R[60] = () => chalk(at(0, Array.from({ length: 12 }, (_, i) => circ(180 + (i % 6) * 120, 260 + Math.floor(i / 6) * 120, 36)).join("")) + at(.3, circ(1300, 260, 40, "y") + circ(1300, 380, 40, "y") + circ(1300, 500, 40, "y")) + at(.5, T(1640, 290, "tubes: one question", 36) + T(1640, 410, "paper: one forged set", 36) + T(1640, 530, "factories: one man", 36)) + at(.68, P("M1260 260L960 760M1260 380L960 760M1260 500L960 760", "y") + circ(960, 780, 24, "r")) + at(.82, T(960, 930, "agreement is not evidence when the voices share one source", 46, YEL)));
R[61] = () => { desk(); tcard("one limit", `The Commission looked at how the Intelligence Community reached and communicated its judgments. It did not review how policymakers used them. Neither did we.`, { x: 240, y: 300, w: 1440, size: 44, at: .1, rot: 0 }); };
// ---------- S6 end ----------
R[62] = () => model(sq("b1", 62), []);
R[63] = () => model(sq("b1", 63), [["tube", "ROTOR?", -330, -200, .25], ["tube", "ROCKET?", 330, -200, .6, "red"]]);
R[64] = () => model(sq("b1", 64), [["tube", "a tube", -420, -210, .2], ["tube", "a paper", 0, -260, .5], ["tube", "a man", 420, -210, .8]]);
R[65] = () => { model(sq("b1", 65), []); text(960, 780, "How many voices were there, really?", "big", .3, "translate:-50% 0;font-size:84px;background:#14181acc;padding:10px 40px"); };
// ---------- thumbnails ----------
R[66] = () => { model(sq("b1", 66), [["tube", "CENTRIFUGE?", -300, -230, 0], ["tube", "ROCKET?", 300, -230, 0, "red"]]); text(960, 700, "DEAD WRONG", "big", 0, "translate:-50% 0;font-size:200px;background:#14181acc;padding:0 50px"); };
R[67] = () => { desk(); files([0, 0, 0], ["FILE 1", "FILE 2", "FILE 3"], ["a tube", "a forged paper", "one man"]); text(960, 110, "ONE QUESTION", "big", 0, "translate:-50% 0;font-size:150px"); text(960, 700, "Where intelligence failed", "big", 0, "translate:-50% 0;font-size:100px"); };
R[68] = () => chalk(T(960, 380, "COULD IT?", 260, YEL) + T(960, 700, "or: what for?", 130));
await build(R);
