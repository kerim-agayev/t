// One screen per sentence: scenes()[id](q, t). q(a, b) = progress between fractions a..b of the speech,
// t = seconds since the sentence began. Scene table: ../SENARYO.md
import * as C from './cizim.js';
import { s0, s1, s2, s2n, s3, s3m, s4, writtenOff, bust, money, reserves, sum } from './model.js';
const { INK, PAPER, LOAN, DEP, CAP, GOLD, MUTE, BAD, GOOD, PW, PH, PY, AX, BX, clamp, smooth, mix, table, fade, pop, text, width, box, card, ring, chip, tag, corner, line, arrow, dot, tick, cross, coin, slip, others, token, layout, page, mark, counter, bank, bike, fence, banknotes, dial, satellite, phone } = C;

export function scenes() {
  const S = {};
  const g = () => C.g;
  const start = (label = 'MODEL') => { table(); if (label) tag(label); };
  const dim = (x, y, w, h, a = .62) => fade(a, () => { g().fillStyle = '#0d2a20'; g().beginPath(); g().roundRect(x, y, w, h, 24); g().fill(); });
  const dimAll = (a = .8) => dim(40, 170, 1840, 735, a);
  const DRAWN = 'drawing: reserves are electronic';
  const MID = 540; // x of a single centred page
  const empty = { reserves: 0, loans: [], deposits: [], capital: 0, hole: 0 };
  const blank = (name, x) => page(name, empty, { x, skipCap: true, totals: 'none' });
  const moneyBox = (v, o) => counter(300, 'MONEY IN TOWN', v, DEP, o);
  const resBox = (v, o) => counter(990, 'RESERVES, TOTAL', v, '#9a6c0c', o);
  function town(s, o = {}) {
    start(o.tag === undefined ? 'MODEL' : o.tag);
    moneyBox(o.money ?? '$' + money(s), o.m);
    resBox('$' + reserves(s), o.r);
    return { A: page('BANK A', s.A, { x: AX, ...o.A }), B: page('BANK B', s.B, { x: BX, ...o.B }) };
  }
  // rectangle moving between two rectangles
  const between = (a, b, p, lift = 0) => ({ x: mix(a.x, b.x, p), y: mix(a.y, b.y, p) - Math.sin(Math.PI * p) * lift, w: mix(a.w, b.w, p), h: mix(a.h, b.h, p) });
  const fly = (r, color, name, n) => slip(r.x, r.y, r.w, r.h, color, name, n);
  const ghost = (x, y, w, h, color, label, size = 34) => { fade(.2, () => { g().fillStyle = color; g().beginPath(); g().roundRect(x, y, w, h, 12); g().fill(); }); ring(x, y, w, h, 12, color, [16, 11], 6); text(label, x + w / 2, y + h / 2 + 2, size, color, 700); };
  const note = (cx, cy, lines, size = 40, w) => {
    const wide = w ?? Math.max(...lines.map((s) => width(s, size, 700))) + 70, h = lines.length * size * 1.35 + size;
    card(cx, cy, wide, h); lines.forEach((s, i) => text(s, cx, cy - h / 2 + size * 1.18 + i * size * 1.35, size, INK, 700));
  };
  const account = (cx, cy, name, amount, w = 330, h = 150, o = {}) => {
    card(cx, cy, w, h);
    text(name, cx, cy - h * .24, h * .2, MUTE, 700);
    text(amount, cx, cy + h * .17, h * .38, o.color ?? DEP, 700);
  };
  // the eight other customers (four per bank)
  function crowd(ticks) {
    for (let i = 0; i < 8; i++) {
      const cx = 370 + (i % 4) * 393, cy = i < 4 ? 500 : 750;
      account(cx, cy, `Customer ${i + 1}`, '$10', 320, 170);
      tick(cx + 148, cy - 76, ticks(i));
    }
    chip('at Bank A', 110, 500, 28); chip('at Bank B', 110, 750, 28);
  }
  const wrap = (s, size, max, w = 600) => { const out = ['']; for (const word of s.split(' ')) { const next = (out.at(-1) + ' ' + word).trim(); if (width(next, size, w) > max && out.at(-1)) out.push(word); else out[out.length - 1] = next; } return out; };
  const para = (s, cx, y, size, max, color = INK, w = 600) => { const rows = wrap(s, size, max, w); rows.forEach((r, i) => text(r, cx, y + i * size * 1.3, size, color, w)); return y + rows.length * size * 1.3; };
  const paper = (y0 = 140, h = 740) => box(300, y0, 1320, h, 26, PAPER, 16);
  const centralBank = (x, y, s = 1) => bank(x, y, s, 'CENTRAL BANK');

  // ---------- hook ----------
  S.h1 = (q) => {
    start(); bank(1300, 520, 1.6, 'BANK A');
    token('Maya', mix(180, 640, smooth(q(0, .45))), 600, 100);
    pop(q(.55, .75), 790, 370, () => { slip(630, 320, 330, 100, LOAN, 'Loan $30', undefined, 50); });
    arrow(940, 600, 1020, 600, PAPER, 14, q(.45, .65));
  };
  S.h2 = (q) => {
    start(); token('Maya', 470, 500, 120);
    const n = Math.round(30 * smooth(q(.35, .75)));
    account(1200, 500, "Maya's account", '$' + n, 760, 400);
    pop(q(.7, .88), 1520, 290, () => chip('+$30', 1520, 290, 70, DEP, '#fff'));
  };
  S.h3 = (q) => {
    start(); account(960, 220, "Maya's account", '+$30', 440, 190);
    fade(q(0, .15), () => crowd((i) => q(.3 + i * .07, .38 + i * .07)));
    pop(q(.85, .97), 1590, 220, () => chip('none went down', 1590, 220, 42, GOOD, '#fff'));
  };
  S.h4 = (q) => {
    start(); token('Maya', 470, 480, 120);
    account(1200, 480, "Maya's account", '+$30', 700, 360);
    pop(q(.35, .6), 960, 790, () => chip('$30 from where?', 960, 790, 76, GOLD));
  };
  S.h5 = (q) => {
    start(null); blank('ONE PAGE', 160);
    pop(q(.15, .35), 370, 560, () => text('?', 370, 560, 150, MUTE, 700));
    pop(q(.25, .45), 790, 560, () => text('?', 790, 560, 150, MUTE, 700));
    pop(q(.58, .7), 1450, 220, () => chip('what stops it?', 1450, 220, 52, GOLD));
    [1, 2, 3].forEach((n, i) => pop(q(.66 + i * .09, .76 + i * .09), 1450, 390 + i * 190, () => { ghost(1180, 320 + i * 190, 540, 140, PAPER, `brake ${n}: ?`, 52); }));
  };

  // ---------- the usual picture ----------
  S.b1 = (q) => {
    start('THE USUAL PICTURE'); bank(960, 520, 1.2);
    [[260, 360], [350, 560], [200, 680]].forEach(([x, y], i) => token('s' + i, x, y, 70, false)); chip('SAVERS', 260, 820, 40);
    token('Borrower', 1660, 520, 90);
    arrow(470, 520, 680, 520, PAPER, 16, q(.35, .55)); arrow(1240, 520, 1520, 520, PAPER, 16, q(.68, .88));
    const a = smooth(q(.35, .62)), b = smooth(q(.68, .95));
    if (a > 0) coin(mix(430, 700, a), 440, 44, '$');
    if (b > 0) coin(mix(1220, 1500, b), 440, 44, '$');
  };
  S.b2 = (q) => {
    start(null); paper(170, 700);
    text('Bank of England · Quarterly Bulletin 2014 Q1', 960, 245, 42, MUTE, 700);
    text('Money creation in the modern economy', 960, 345, 62, INK, 700);
    pop(q(.22, .4), 960, 440, () => text('by McLeay, Radia and Thomas, Bank staff', 960, 440, 42, INK, 600));
    pop(q(.55, .75), 960, 670, () => { box(380, 530, 1160, 280, 24, '#ffe2d8', 6); text('MISCONCEPTION', 960, 600, 56, BAD, 700); text('that banks simply pass', 960, 685, 54, INK, 700); text("savers' money on to borrowers", 960, 755, 54, INK, 700); });
  };
  S.b3 = (q) => {
    start();
    pop(q(.35, .65), AX + PW / 2, 535, () => blank('BANK A', AX));
    pop(q(.55, .85), BX + PW / 2, 535, () => blank('BANK B', BX));
    pop(q(0, .3), 960, 94, () => chip('a tiny town', 960, 94, 52, GOLD));
  };

  // ---------- one page, two columns ----------
  S.m1 = (q) => {
    start(); blank('BANK A', MID);
    const col = (x, p, s) => pop(p, x, 560, () => { ring(x - 190, PY + 150, 380, 430, 20, GOLD); text(s, x, 560, 54, INK, 700); });
    col(MID + 210, q(.4, .55), 'what it owns'); col(MID + 630, q(.7, .85), 'what it owes');
  };
  S.m2 = (q) => {
    start(); const L = blank('BANK A', MID), r = { x: L.rx, y: PY + 170, w: L.cw, h: 110 };
    const p = smooth(q(.05, .35));
    fly(between({ x: 1490, y: 520, w: L.cw, h: 110 }, r, p), DEP, 'Your deposit');
    pop(q(.55, .72), 1645, 340, () => note(1645, 340, ['a promise:', 'the bank owes', 'you this money'], 40));
  };
  const resOnly = { ...empty, reserves: 50 };
  S.m3 = (q) => {
    start(); page('BANK A', resOnly, { x: MID, skipCap: true, totals: 'none', coins: q(.05, .4) * 5 });
    pop(q(.5, .68), 1650, 390, () => note(1650, 390, ['money held at', 'the central bank'], 40));
    pop(q(.72, .88), 1650, 600, () => note(1650, 600, ['used to pay', 'other banks'], 40));
  };
  S.m3b = (q) => {
    start(); const L = page('BANK A', resOnly, { x: MID, skipCap: true, totals: 'none' });
    pop(q(.05, .25), 270, 430, () => note(270, 430, ['our drawing:', 'gold coins'], 44));
    pop(q(.45, .65), 1650, 520, () => note(1650, 520, ['real reserves:', 'an electronic', 'record'], 44));
    pop(q(.5, .7), L.res.x + L.res.w / 2, L.res.y + L.res.h - 12, () => ring(L.res.x - 4, L.res.y + L.res.h - 34, L.res.w + 8, 44, 14, BAD, [], 5));
  };
  const noCap = { ...s0.A, capital: 0 };
  S.m4 = (q) => {
    start(); const L = page('BANK A', noCap, { x: MID, skipCap: true, totals: 'none', othersShown: q(.05, .6) * 4 });
    pop(q(.65, .82), 1650, 400, () => note(1650, 400, ['owes customers', '$40'], 46));
    if (q(.65, .8) > 0) mark(L.deposits.Others, q(.65, .8));
  };
  S.m5 = (q) => {
    start(); const L = page('BANK A', s0.A, { x: MID, capital: q(.1, .35), totals: q(.65, .66) > 0 ? 'show' : 'none' });
    if (q(.3, .45) > 0) mark(L.capital, q(.3, .45));
    pop(q(.35, .52), 1650, 400, () => note(1650, 400, ["the owners' stake:", 'capital, $10'], 42));
    pop(q(.75, .9), 1650, 790, () => chip('$50 = $50', 1650, 790, 54, GOLD));
  };
  S.m6 = (q) => {
    start(); page('BANK A', s0.A, { x: AX });
    const p = smooth(q(.05, .5));
    fade(p, () => page('BANK B', s0.B, { x: mix(1250, BX, p) }));
    pop(q(.6, .8), 960, 94, () => chip('same start', 960, 94, 52, GOLD));
  };
  S.m7 = (q) => {
    start(); const A = page('BANK A', s0.A, { x: AX }), B = page('BANK B', s0.B, { x: BX });
    mark(A.deposits.Others, q(.15, .3)); mark(B.deposits.Others, q(.25, .4));
    pop(q(.35, .5), 610, 92, () => moneyBox('$80', { glow: q(.45, .6) }));
    pop(q(.72, .86), 1750, 92, () => corner('NO CASH', PAPER, INK));
  };
  S.m8 = (q) => {
    const T = town(s0, { r: { glow: q(.45, .65) } });
    mark(T.A.res, q(.1, .3)); mark(T.B.res, q(.2, .4));
  };

  // ---------- the loan ----------
  const loanOnly = { ...s0.A, loans: [['Maya', 30]] };
  const ASK = { x: 1215, y: 590, w: 390, h: 92 };
  const asker = (p = 1) => fade(p, () => { token('Maya', 1410, 420, 90); });
  S.l1 = (q) => {
    const T = town(s0); dim(BX, PY, PW, PH, .82 * q(0, .15));
    asker(q(.05, .2)); pop(q(.2, .35), 1410, 636, () => ghost(ASK.x, ASK.y, ASK.w, ASK.h, '#ff9a7d', 'loan $30 ?', 46));
    pop(q(.65, .78), T.A.lx + 190, 690, () => chip('here?', T.A.lx + 190, 690, 46, GOLD));
    pop(q(.75, .88), T.A.rx + 190, 690, () => chip('or here?', T.A.rx + 190, 690, 46, GOLD));
  };
  S.l2 = (q) => {
    const T = town({ A: s0.A, B: s0.B }, { A: { totals: 'none' } }); dim(BX, PY, PW, PH, .82); asker();
    const to = layout(loanOnly, AX).loans.Maya;
    fly(between(ASK, to, smooth(q(.05, .35)), 90), LOAN, 'Loan: Maya', 30);
    mark(to, q(.35, .45));
    pop(q(.4, .55), 1410, 660, () => note(1410, 660, ['Maya owes the bank'], 44));
    pop(q(.68, .85), 1410, 790, () => chip('so the bank owns it', 1410, 790, 44, GOLD));
  };
  S.l3 = (q) => {
    const p = smooth(q(.15, .55));
    const T = town({ A: s1.A, B: s0.B }, { money: p < 1 ? '?' : '$110', A: { skip: ['Maya'], totals: 'none' } }); dim(BX, PY, PW, PH, .82); asker();
    const to = layout(s1.A, AX).deposits.Maya;
    fly(between({ x: 1215, y: 590, w: 390, h: 92 }, to, p, 60), DEP, 'Maya', 30);
    mark(to, q(.55, .68));
    pop(q(.65, .8), 1410, 660, () => note(1410, 660, ['the bank writes $30', "into Maya's account"], 42));
  };
  S.l4 = (q) => {
    const T = town(s1);
    [T.A.res, T.B.res].forEach((r, i) => { mark(r, q(.05 + i * .1, .18 + i * .1), GOOD); tick(r.x + r.w, r.y, q(.12 + i * .1, .25 + i * .1)); });
    [T.A.deposits.Others, T.B.deposits.Others].forEach((r, i) => { mark(r, q(.5 + i * .1, .63 + i * .1), GOOD); tick(r.x + r.w, r.y, q(.57 + i * .1, .7 + i * .1)); });
    pop(q(.2, .35), BX + 210, 735, () => chip('no coins moved', BX + 210, 735, 34, GOOD, '#fff'));
    pop(q(.7, .85), BX + 630, 735, () => chip('no account went down', BX + 630, 735, 34, GOOD, '#fff'));
  };
  S.l5 = (q) => {
    const T = town(s1), y = PY + PH - 46;
    [AX + PW / 4, AX + PW * 3 / 4].forEach((x, i) => { pop(q(.05 + i * .12, .2 + i * .12), x, y - 100, () => chip('+$30', x, y - 100, 46, GOLD)); pop(q(.6, .75), x, y, () => ring(x - 85, y - 36, 170, 72, 20, GOLD)); });
    pop(q(.7, .85), AX + PW / 2, y - 100, () => chip('$80 = $80', AX + PW / 2, y - 100, 40, GOLD));
  };
  S.l6 = (q) => {
    const now = q(.15, .16) > 0;
    town(s1, { money: now ? '$80 → $110' : '$110', m: { glow: q(.2, .4) }, r: { grey: q(.7, .71) > 0, note: q(.7, .71) > 0 ? 'not counted' : '' } });
  };
  S.l6b = (q) => {
    const T = town(s1, { money: '$80 → $110', r: { grey: true, note: 'not money the town can spend' } });
    mark(T.A.res, q(.05, .25), '#7d756a'); mark(T.B.res, q(.15, .35), '#7d756a');
    pop(q(.55, .75), BX + PW / 2, 725, () => chip("townspeople can't spend reserves", BX + PW / 2, 725, 42));
  };
  S.l7 = (q) => {
    start('REAL BANKS');
    banknotes(520, 500); chip('banknotes handed over', 540, 720, 40);
    cross(540, 460, 130, q(.55, .7));
    account(1360, 480, 'your account', '+ credit', 600, 340);
    pop(q(.72, .9), 1360, 720, () => chip('typically: the account is credited', 1360, 720, 40, GOOD, '#fff'));
    tick(1650, 310, q(.75, .9), 46);
  };
  S.l8 = (q) => {
    start(null); paper(180, 690);
    text('Bank of England · Quarterly Bulletin 2014 Q1', 960, 265, 42, MUTE, 700);
    pop(q(.42, .6), 960, 560, () => { box(430, 478, 1060, 92, 14, '#ffe58a', 0); });
    ['“Whenever a bank makes a loan,', 'it simultaneously creates', 'a matching deposit', "in the borrower's bank account,", 'thereby creating new money.”'].forEach((s, i) => text(s, 960, 370 + i * 77, 58, INK, 700));
  };
  S.l9 = (q) => {
    start();
    pop(q(0, .2), 540, 480, () => { box(240, 400, 600, 170, 24, DEP, 14); text('Maya  $30', 540, 488, 80, '#fff', 700); chip('NEW MONEY', 540, 660, 56); });
    pop(q(.5, .7), 1380, 480, () => { box(1080, 400, 600, 170, 24, LOAN, 14); text('Loan: Maya  $30', 1380, 488, 70, '#fff', 700); chip('NEW DEBT', 1380, 660, 56); });
    fade(q(.65, .85), () => { for (const x of [905, 975]) ring(x - 55, 455, 110, 60, 30, GOLD, [], 14); line([[925, 485], [995, 485]], GOLD, 14); });
    pop(q(.7, .85), 960, 270, () => chip('born together', 960, 270, 56, GOLD));
  };

  // ---------- the money leaves ----------
  S.p1 = (q) => {
    town(s1); const d = q(0, .1); dimAll(.85 * d);
    fade(1 - q(.5, .6), () => {
      [0, 1, 2].forEach((i) => pop(q(.08 + i * .1, .18 + i * .1), 960, 640 - i * 140, () => ghost(740 + i * 24, 580 - i * 140, 440, 110, '#ff9a7d', 'another loan?', 46)));
    });
    pop(q(.58, .72), 640, 500, () => token('Maya', 640, 500, 120));
    pop(q(.75, .9), 1270, 500, () => note(1270, 500, ['borrowed', 'to spend'], 66));
    arrow(800, 500, 1050, 500, PAPER, 16, q(.7, .85));
  };
  S.p2 = (q) => {
    start();
    token('Maya', 380, 520, 120); token('Leo', 1540, 520, 120);
    const p = smooth(q(.05, .45));
    bike(mix(1220, 700, p), 470, 1.25);
    pop(q(.35, .5), 960, 720, () => slip(790, 675, 340, 90, DEP, 'pays $30', undefined, 46));
    arrow(560, 640, 1360, 640, PAPER, 12, q(.35, .55));
    pop(q(.1, .25), 380, 780, () => chip('banks at A', 380, 780, 42));
    pop(q(.65, .82), 1540, 780, () => chip('banks at B', 1540, 780, 42, GOLD));
  };
  const arrived = { ...s0.B, deposits: [...s0.B.deposits, ['Leo', 30]] };
  S.p3 = (q) => {
    const p = smooth(q(.15, .8));
    town({ A: s1.A, B: arrived }, { money: '$110', A: { skip: ['Maya'], totals: 'settle' }, B: { skip: ['Leo'], totals: 'settle' } });
    // the total of reserves is unchanged while the payment is in flight
    const from = layout(s1.A, AX).deposits.Maya, to = layout(arrived, BX).deposits.Leo;
    fly(between(from, to, p, 120), DEP, p < .5 ? 'Maya' : 'Leo', 30);
    mark(to, q(.82, .95));
  };
  // coins travelling between the two pages: indices from..to
  function carry(La, ia, Lb, ib, p) {
    for (let k = 0; k < 3; k++) {
      const q = smooth(p * 1.3 - k * .15), a = La.coins[ia + k], b = Lb.coins[ib + k];
      coin(mix(a[0], b[0], q), mix(a[1], b[1], q) - Math.sin(Math.PI * q) * (150 + k * 20));
    }
  }
  S.p4 = (q) => {
    const p = q(.3, .85), done = p >= 1;
    town(s2, {
      A: { totals: done ? 'show' : 'settle', resText: done ? undefined : 'Reserves' },
      B: { totals: done ? 'show' : 'settle', coins: done ? undefined : 5, resText: done ? undefined : 'Reserves' },
    });
    if (!done) carry(layout(s1.A, AX), 2, layout(s2.B, BX), 5, p);
    pop(q(.7, .85), BX + 210, 725, () => chip('$30: A → B', BX + 210, 725, 44, GOLD));
  };
  S.p5 = (q) => {
    const T = town(s2);
    mark(T.A.res, q(.05, .2)); pop(q(.1, .25), 300, 740, () => chip('A: $20', 300, 725, 48, GOLD));
    mark(T.B.res, q(.55, .7)); pop(q(.6, .75), 1620, 740, () => chip('B: $80', 1620, 725, 48, GOLD));
  };
  S.p6 = (q) => {
    const T = town(s2, { m: { glow: q(.1, .3) } });
    mark(T.B.deposits.Leo, q(.45, .6));
    pop(q(.7, .85), BX + 210, 725, () => chip('moved, not gone', BX + 210, 725, 40, GOLD));
  };
  S.p7 = (q) => {
    start(); corner('WHAT IF'); const L = page('BANK A', s2.A, { x: 160 });
    pop(q(.2, .35), L.lx + 190, 700, () => ghost(L.lx, 660, L.cw, 86, LOAN, 'new loan $30 ?', 34));
    pop(q(.4, .52), 1450, 320, () => chip('if that $30 left too…', 1450, 320, 52));
    [0, 1, 2].forEach((i) => pop(q(.5 + i * .08, .6 + i * .08), 1260 + i * 190, 500, () => {
      if (i < 2) coin(1260 + i * 190, 500, 76);
      else { dot(1640, 500, 76, null, '#ff9a7d', 8); text('?', 1640, 504, 90, '#ff9a7d', 700); }
    }));
    pop(q(.55, .65), 1450, 590, () => text(DRAWN, 1450, 610, 28, PAPER, 600));
    pop(q(.78, .92), 1450, 730, () => note(1450, 730, ['needs $30, has $20'], 54));
  };
  S.p8 = (q) => {
    start('SKETCH'); page('BANK A', s2.A, { x: 160 });
    [['keep deposits', .25], ['attract deposits', .38], ['or borrow', .55]].forEach(([s, a], i) => {
      const y = 300 + i * 170;
      pop(q(a, a + .12), 1480, y, () => chip(s, 1480, y, 54));
      arrow(1240, y, 1030, y, PAPER, 16, q(a, a + .15));
    });
    pop(q(.78, .92), 1480, 800, () => chip('and that costs money', 1480, 800, 50, GOLD));
  };
  S.p9 = (q) => {
    start('REAL BANKS'); bank(560, 520, 1.35, 'BANK A'); token('Saver', 1450, 500, 120);
    pop(q(.05, .25), 960, 210, () => chip('savers still matter', 960, 210, 54, GOLD));
    arrow(850, 500, 1260, 500, PAPER, 16, q(.35, .55));
    const p = smooth(q(.45, .75));
    if (p > 0) { const x = mix(860, 1230, p); dot(x, 390, 66, GOLD, '#b9831a', 5); text('%', x, 394, 76, '#6b4a08', 700); }
    pop(q(.65, .8), 960, 820, () => note(960, 820, ['usually: interest, to hold on to funding'], 46));
  };
  S.p10 = (q) => {
    start('SKETCH');
    pop(q(0, .15), 960, 220, () => chip('banks as a whole', 960, 220, 56, GOLD));
    const acc = (cx, name) => { card(cx, 520, 560, 330); text(name, cx, 405, 46, MUTE, 700); };
    acc(520, 'your account'); acc(1400, "a shop's account");
    pop(q(.35, .5), 520, 540, () => slip(340, 485, 360, 120, DEP, 'unspent money', undefined, 42));
    arrow(830, 520, 1090, 520, PAPER, 16, q(.6, .75)); cross(960, 520, 55, q(.75, .88));
    ghost(1220, 485, 360, 120, MUTE, 'not moved', 42);
    pop(q(.78, .92), 960, 790, () => chip('all deposits together: unchanged', 960, 790, 52));
  };

  // ---------- count the coins ----------
  S.a1 = (q) => {
    const p = smooth(q(.2, .75)), done = p >= 1;
    town(s2n, { money: '?', A: {}, B: done ? {} : { skip: ['Noor'], skipLoans: ['Noor'], totals: 'none' } });
    const L = layout(s2n.B, BX);
    if (!done && p > 0) {
      fly(between({ x: 620, y: 700, w: L.cw, h: 92 }, L.loans.Noor, p), LOAN, 'Loan: Noor', 30);
      fly(between({ x: 920, y: 700, w: L.cw, h: 92 }, L.deposits.Noor, p), DEP, 'Noor', 30);
    }
    mark(L.loans.Noor, q(.75, .88)); mark(L.deposits.Noor, q(.8, .92));
    pop(q(.8, .92), BX + 210, 725, () => chip('B lends $30', BX + 210, 725, 42, GOLD));
  };
  S.a2 = (q) => {
    const p = q(.2, .85), done = p >= 1;
    town(done ? s3 : { A: s3.A, B: { ...s3.B, deposits: s2n.B.deposits } }, {
      money: '?',
      A: done ? {} : { skip: ['Sam'], coins: 2, resText: 'Reserves', totals: 'settle' },
      B: done ? {} : { skip: ['Noor'], resText: 'Reserves', totals: 'settle' },
    });
    if (!done) {
      const from = layout(s2n.B, BX).deposits.Noor, to = layout(s3.A, AX).deposits.Sam, m = smooth(p);
      fly(between(from, to, m, 60), DEP, m < .5 ? 'Noor' : 'Sam', 30);
      carry(layout(s2n.B, BX), 5, layout(s3.A, AX), 2, p);
    }
    pop(q(.75, .9), AX + 630, 725, () => chip('$30: B → A', AX + 630, 725, 44, GOLD));
  };
  function counted(T, pa, pb) {
    [[T.A, pa], [T.B, pb]].forEach(([L, p]) => L.coins.forEach(([x, y], i) => pop(p * 5 - i, x, y, () => { dot(x, y, 34, INK); text(String(i + 1), x, y + 2, 40, '#fff', 700); })));
  }
  S.a3 = (q) => {
    const T = town(s3, { money: '?' });
    counted(T, q(.1, .45), q(.5, .85));
    pop(q(.42, .52), 300, 760, () => chip('A: $50', 300, 725, 48, GOLD)); pop(q(.82, .92), 1620, 760, () => chip('B: $50', 1620, 725, 48, GOLD));
  };
  S.a4 = (q) => {
    town(s3, { money: '?', r: { glow: q(0, .3) } });
    pop(q(.35, .55), AX + 630, 725, () => chip('$50 + $50 = $100', AX + 630, 725, 38, GOLD));
    pop(q(.6, .8), BX + 630, 725, () => chip('same as the start', BX + 630, 725, 38, GOLD));
  };
  S.a5 = (q) => {
    const T = town(s3, { money: '$80 → $140', m: { glow: q(.25, .45) } });
    [T.A.deposits.Others, T.A.deposits.Sam, T.B.deposits.Others, T.B.deposits.Leo].forEach((r, i) => mark(r, q(.3 + i * .08, .42 + i * .08)));
  };
  S.a6 = (q) => {
    town(s3, { money: '$80 → $140' }); dimAll(.88);
    pop(q(0, .2), 960, 300, () => chip('$60 more', 960, 300, 66, GOLD));
    pop(q(.3, .45), 530, 520, () => slip(310, 460, 440, 120, LOAN, 'Loan: Maya', 30, 42));
    pop(q(.45, .55), 850, 520, () => text('+', 850, 520, 100, PAPER, 700));
    pop(q(.5, .65), 1170, 520, () => slip(950, 460, 440, 120, LOAN, 'Loan: Noor', 30, 42));
    pop(q(.68, .82), 1570, 520, () => text('= $60', 1570, 524, 96, PAPER, 700));
    pop(q(.75, .9), 960, 740, () => note(960, 740, ['$140 − $80 = $60'], 60));
  };
  S.a7 = (q) => {
    start(); bank(420, 520, 1.15, 'BANK A'); bank(1500, 520, 1.15, 'BANK B');
    arrow(700, 400, 1220, 400, PAPER, 16, q(.35, .55)); pop(q(.45, .6), 960, 320, () => chip('money leaves: $30', 960, 320, 46));
    arrow(1220, 620, 700, 620, GOLD, 16, q(.6, .8)); pop(q(.7, .85), 960, 710, () => chip('money comes in: $30', 960, 710, 46, GOLD));
    pop(q(0, .2), 960, 180, () => chip('other banks lend too', 960, 180, 50));
    pop(q(.85, .97), 960, 840, () => chip('can be matched', 960, 840, 48));
  };
  const replay = (q, a, b) => {
    start(); corner('REPLAY', PAPER, INK); const L = page('BANK A', s1.A, { x: MID });
    mark(L.loans.Maya, q(a, a + .12)); mark(L.deposits.Maya, q(b, b + .12));
    return L;
  };
  S.a8 = (q) => {
    replay(q, .45, .65);
    pop(q(.05, .25), 270, 380, () => note(270, 380, ["from nobody's", 'account'], 46));
    pop(q(.7, .85), 1650, 520, () => note(1650, 520, ['written when', 'the loan', 'was made'], 48));
  };
  function grid(q) {
    start('REAL DATA');
    card(580, 540, 660, 660);
    for (let i = 0; i < 100; i++) { const p = q(.0, .5) * 130 - i; fade(clamp(p), () => { g().fillStyle = i < 97 ? DEP : '#c9a227'; g().beginPath(); g().roundRect(285 + (i % 10) * 60, 245 + Math.floor(i / 10) * 60, 50, 50, 8); g().fill(); }); }
  }
  S.a9 = (q) => {
    grid(q);
    pop(q(.15, .3), 1400, 260, () => note(1400, 260, ['UK, December 2013', 'money held by households', 'and companies'], 42));
    pop(q(.6, .75), 1400, 530, () => { card(1400, 530, 700, 190); text('97%', 1215, 535, 110, DEP, 700); text('bank deposits', 1530, 535, 52, INK, 700); });
    pop(q(.75, .9), 1400, 760, () => { card(1400, 760, 700, 130); text('3%', 1180, 764, 66, '#9a6c0c', 700); text('cash: notes and coins', 1490, 764, 42, INK, 700); });
  };
  S.a10 = (q) => {
    grid(() => 1);
    chip('UK, Dec 2013: 97% bank deposits', 580, 150, 40, DEP, '#fff');
    pop(q(.1, .3), 1400, 460, () => bank(1400, 460, 1.2, 'BANKS'));
    arrow(1150, 500, 940, 520, PAPER, 18, q(.4, .6));
    pop(q(.5, .7), 1400, 790, () => note(1400, 790, ['mostly created by', 'commercial banks'], 54));
  };

  // ---------- paying it back ----------
  const LEFT = 240;
  S.r1 = (q) => {
    start(); const L = page('BANK A', s3.A, { x: LEFT });
    mark(L.loans.Maya, q(.05, .2));
    pop(q(.35, .55), 1480, 480, () => { dot(1480, 460, 190, PAPER); text('?', 1480, 475, 260, LOAN, 700); });
    pop(q(.65, .82), 1480, 760, () => chip('pay it back?', 1480, 760, 60, GOLD));
  };
  S.r2 = (q) => {
    const p = smooth(q(.45, .75));
    start(); const L = page('BANK A', p >= 1 ? s3m.A : s3.A, { x: LEFT, skip: p > 0 && p < 1 ? ['Sam'] : [] });
    if (p > 0 && p < 1) { const a = layout(s3.A, LEFT).deposits.Sam, b = layout(s3m.A, LEFT).deposits.Maya; const r = between(a, b, p); r.x += Math.sin(Math.PI * p) * 140; fly(r, DEP, p < .5 ? 'Sam' : 'Maya', 30); }
    token('Sam', 1280, 270, 76); token('Maya', 1700, 270, 76);
    pop(q(.15, .3), 1490, 270, () => chip('$30', 1490, 270, 48, DEP, '#fff'));
    arrow(1380, 350, 1600, 350, PAPER, 12, q(.15, .35));
    fence(1490, 560, q(.2, .7));
    pop(q(.75, .9), 1490, 780, () => chip('same bank: no coins move', 1490, 780, 46, GOLD));
    mark(L.res, q(.75, .9), GOOD);
  };
  S.r3 = (q) => {
    const p = smooth(q(.2, .75));
    start(); page('BANK A', s3m.A, { x: LEFT, skip: ['Maya'], skipLoans: ['Maya'], totals: 'none' });
    const L = layout(s3m.A, LEFT);
    fly(between(L.deposits.Maya, { x: 1290, y: 520, w: 400, h: 100 }, p), DEP, 'Maya', 30);
    fly(between(L.loans.Maya, { x: 1290, y: 400, w: 400, h: 100 }, p), LOAN, 'Loan: Maya', 30);
    pop(q(.1, .25), 1490, 240, () => token('Maya', 1490, 220, 80));
    pop(q(.7, .85), 1490, 740, () => chip('Maya repays', 1490, 740, 60, GOLD));
  };
  S.r4 = (q) => {
    const gone = q(.35, .75), outP = q(.35, .52), inP = q(.55, .75);
    start(); const L = page('BANK A', s4.A, { x: LEFT, totals: gone >= 1 ? 'show' : 'none' });
    fade(1 - outP, () => { fly({ x: 1290, y: 520, w: 400, h: 100 }, DEP, 'Maya', 30); fly({ x: 1290, y: 400, w: 400, h: 100 }, LOAN, 'Loan: Maya', 30); });
    fade(inP, () => { ghost(1290, 400, 400, 100, PAPER, 'loan gone', 40); ghost(1290, 520, 400, 100, PAPER, '$30 deposit gone', 40); });
    pop(q(.8, .93), 1490, 770, () => chip('$50 = $50', 1490, 770, 60, GOLD));
  };
  S.r5 = (q) => { town(s4, { money: '$140 → $110', m: { glow: q(.2, .5) } }); };
  S.r6 = (q) => {
    start();
    pop(q(0, .15), 960, 300, () => { card(960, 300, 1200, 180); text('a loan', 600, 304, 64, LOAN, 700); arrow(800, 300, 1000, 300, INK, 14); text('+ deposits', 1290, 304, 70, DEP, 700); });
    pop(q(.3, .45), 960, 520, () => { card(960, 520, 1200, 180); text('repayment', 600, 524, 64, LOAN, 700); arrow(800, 520, 1000, 520, INK, 14); text('− deposits', 1290, 524, 70, DEP, 700); });
    pop(q(.62, .8), 960, 770, () => note(960, 770, ['real loans also charge interest: left out here'], 48));
  };

  // ---------- the other story ----------
  S.x1 = (q) => {
    start('TEXTBOOK STORY');
    pop(q(.15, .3), 340, 500, () => centralBank(340, 500, 1.1));
    pop(q(.35, .5), 340, 770, () => chip('sets the amount', 340, 770, 42));
    arrow(580, 500, 720, 500, PAPER, 16, q(.35, .5));
    pop(q(.45, .6), 900, 500, () => { card(900, 500, 320, 300); [0, 1, 2].forEach((i) => coin(820 + i * 80, 430, 38, '$')); text('reserves', 900, 515, 46, INK, 700); text('drawing: reserves', 900, 570, 28, MUTE, 600); text('are electronic', 900, 607, 28, MUTE, 600); });
    pop(q(.65, .75), 1180, 500, () => { dot(1180, 500, 76, GOLD); text('× m', 1180, 504, 60, INK, 700); });
    arrow(1280, 500, 1390, 500, PAPER, 16, q(.72, .82));
    pop(q(.75, .9), 1620, 500, () => { card(1620, 500, 420, 440); [0, 1, 2].forEach((i) => slip(1460, 310 + i * 78, 320, 66, i === 1 ? LOAN : DEP, i === 1 ? 'loans' : 'deposits', undefined, 34)); slip(1460, 544, 320, 66, LOAN, 'loans', undefined, 34); text('multiplied', 1620, 665, 46, INK, 700); });
    pop(q(.1, .2), 960, 180, () => chip('the “money multiplier”', 960, 180, 52));
  };
  S.x2 = (q) => {
    start(null); paper(170, 710);
    text('Bank of England · Quarterly Bulletin 2014 Q1', 960, 250, 42, MUTE, 700);
    pop(q(.15, .35), 960, 420, () => { box(370, 320, 1180, 200, 22, '#e2efd9', 5); text('“can be a useful way of introducing', 960, 385, 50, INK, 700); text('money and banking in economic textbooks”', 960, 458, 50, INK, 700); });
    pop(q(.45, .55), 960, 570, () => text('but', 960, 570, 52, MUTE, 700));
    pop(q(.55, .75), 960, 720, () => { box(370, 620, 1180, 200, 22, '#ffe2d8', 5); text('“not an accurate description of how', 960, 685, 56, INK, 700); text('money is created in reality”', 960, 758, 56, INK, 700); });
  };
  S.x2b = (q) => {
    start('NORMAL TIMES'); centralBank(420, 500, 1.35);
    pop(q(.2, .35), 960, 200, () => chip('the Bank of England article', 960, 200, 44));
    pop(q(.35, .5), 1300, 340, () => { note(1300, 340, ['sets an interest rate'], 54); });
    arrow(710, 420, 990, 345, PAPER, 14, q(.35, .5));
    pop(q(.62, .78), 1300, 680, () => { note(1300, 680, ['supplies the reserves', 'that banks demand'], 54); });
    arrow(710, 580, 940, 670, GOLD, 14, q(.62, .78));
    [0, 1, 2].forEach((i) => pop(q(.72 + i * .07, .82 + i * .07), 1190 + i * 110, 840, () => coin(1190 + i * 110, 825, 40, '$')));
    pop(q(.8, .9), 1300, 895, () => text(DRAWN, 1300, 893, 28, PAPER, 600));
  };
  S.x3 = (q) => {
    start(null); paper(140, 760);
    text('Federal Reserve staff working paper 2010-41', 960, 215, 40, MUTE, 700);
    text('Money, Reserves, and the Transmission of Monetary Policy:', 960, 300, 46, INK, 700);
    text('Does the Money Multiplier Exist?', 960, 365, 46, INK, 700);
    pop(q(.1, .25), 960, 450, () => text('Seth Carpenter (then at the US Federal Reserve)', 960, 450, 40, INK, 600));
    pop(q(.35, .5), 960, 505, () => text('Selva Demiralp (Koç University)', 960, 505, 40, INK, 600));
    pop(q(.6, .75), 960, 660, () => { box(390, 570, 1140, 180, 22, '#ffe2d8', 5); text('simple textbook link: implausible', 960, 630, 56, BAD, 700); text('US data since 1990', 960, 704, 42, INK, 700); });
    text("a preliminary paper: authors' views, not the Federal Reserve Board's", 960, 825, 34, MUTE, 600);
  };
  S.x4 = (q) => {
    start(null); paper(180, 690);
    pop(q(0, .15), 960, 270, () => chip('US only', 960, 270, 50, GOLD));
    text('US reserve requirement ratios', 960, 380, 62, INK, 700);
    pop(q(.45, .65), 960, 560, () => text('0%', 960, 570, 260, BAD, 700));
    pop(q(.2, .4), 960, 735, () => text('since 26 March 2020', 960, 735, 60, INK, 700));
    text('source: Federal Reserve Board', 960, 820, 34, MUTE, 600);
  };

  // ---------- three brakes ----------
  S.k1 = (q) => {
    start(null);
    pop(q(0, .2), 960, 230, () => chip('as much as they like?', 960, 230, 62));
    pop(q(.45, .58), 1420, 230, () => chip('NO', 1420, 230, 70, BAD, '#fff'));
    ['BANK', 'PEOPLE', 'CENTRAL BANK'].forEach((s, i) => pop(q(.6 + i * .1, .72 + i * .1), 380 + i * 580, 580, () => { card(380 + i * 580, 580, 500, 340); text('BRAKE ' + (i + 1), 380 + i * 580, 520, 52, BAD, 700); text(s, 380 + i * 580, 630, 62, INK, 700); }));
  };
  const brake = (s) => chip(s, 1450, 230, 48, GOLD);
  S.k2 = (q, t) => {
    start(); corner('WHAT IF');
    const L = page('BANK B', s4.B, { x: 160, skipLoans: q(.55, .56) > 0 ? ['Noor'] : [] });
    if (q(.55, .56) > 0) fade(.55 + .45 * Math.cos(t * 9), () => fly(L.loans.Noor, LOAN, 'Loan: Noor', 30));
    mark(L.loans.Noor, q(.55, .7), BAD);
    pop(q(.05, .2), 1450, 230, () => brake('BRAKE 1: the bank'));
    token('Noor', 1450, 480, 120);
    pop(q(.6, .78), 1450, 760, () => chip('never pays back', 1450, 760, 56, '#ffe2d8', BAD));
  };
  const lost = (q, o = {}) => {
    start(); corner('WHAT IF');
    return page('BANK B', writtenOff, { x: 160, totals: 'none', ...o });
  };
  S.k3 = (q) => {
    const L = lost(q), from = layout(s4.B, 160).loans.Noor, p = q(.1, .3);
    fade(1 - p, () => fly({ ...from, x: from.x - p * 60 }, LOAN, 'Loan: Noor', 30));
    fade(q(.32, .45), () => ghost(from.x, from.y, from.w, from.h, LOAN, 'wiped off', 38));
    mark(L.deposits.Others, q(.65, .8)); mark(L.deposits.Leo, q(.7, .85));
    pop(q(.75, .9), 1450, 480, () => note(1450, 480, ['what it owes', 'depositors', "doesn't shrink"], 60));
  };
  const sides = (pa, pb) => {
    pop(pa, 370, PY + PH - 46, () => chip('owns $50', 370, PY + PH - 46, 46, GOLD));
    pop(pb, 790, PY + PH - 46, () => chip('depositors $70', 790, PY + PH - 46, 46, GOLD));
  };
  S.k4 = (q) => {
    const L = lost(q);
    mark(L.res, q(.15, .3)); mark(L.deposits.Others, q(.55, .7)); mark(L.deposits.Leo, q(.6, .75));
    sides(q(.2, .35), q(.65, .8));
    pop(q(.75, .9), 1450, 480, () => note(1450, 480, ['owns $50', 'owes depositors $70'], 56));
  };
  S.k5 = (q) => {
    const p = smooth(q(.05, .35)), after = p >= 1;
    start(); corner('WHAT IF'); const L = page('BANK B', after ? bust : writtenOff, { x: 160, totals: 'none', skipCap: !after });
    if (!after) fly(layout(writtenOff, 160).capital, CAP, "Owners' capital", Math.round(10 * (1 - p)));
    sides(1, 1);
    pop(q(.3, .45), 1450, 330, () => note(1450, 330, ["capital takes $10", 'of the $30 loss'], 50));
    pop(q(.5, .65), 1450, 540, () => chip('still missing: $20', 1450, 540, 56, '#ffe2d8', BAD));
    pop(q(.8, .92), 1450, 740, () => { box(1180, 665, 540, 160, 24, BAD, 10); text('BUST', 1450, 722, 76, '#fff', 700); text('in this model', 1450, 790, 36, '#fff', 600); });
  };
  S.k6 = (q) => {
    start('SKETCH'); brake('BRAKE 1: the bank'); bank(520, 540, 1.35);
    pop(q(.25, .4), 1330, 410, () => note(1330, 410, ['banks weigh', 'risk and profit'], 58, 760));
    pop(q(.6, .75), 1330, 680, () => note(1330, 680, ['regulators require', 'them to hold capital'], 58, 760));
  };
  S.k6b = (q, t) => {
    start('SKETCH');
    const w = q(.55, .75) * .045 * Math.sin(t * 11);
    [520, 1400].forEach((x, i) => { const G = g(); G.save(); G.translate(x, 620); G.rotate(w * (i ? -1 : 1)); G.translate(-x, -620); bank(x, 500, 1.15);
      for (let k = 0; k < 3; k++) pop(q(.1 + k * .1, .2 + k * .1), x, 740 - k * 0, () => slip(x - 270 + k * 185, 712, 170, 70, LOAN, 'loan', undefined, 34)); G.restore(); });
    pop(q(.35, .5), 960, 200, () => chip('all lend more: risk underrated', 960, 200, 52));
    pop(q(.7, .85), 960, 860, () => chip('the system can turn fragile', 960, 860, 52, '#ffe2d8', BAD));
  };
  S.k7 = (q) => {
    start('SKETCH'); pop(q(0, .12), 1450, 140, () => chip('BRAKE 2: people', 1450, 140, 48, GOLD));
    token('Borrower', 520, 350, 100, false);
    pop(q(.1, .25), 1100, 350, () => note(1100, 350, ['someone has to', 'want the loan'], 54));
    const p = smooth(q(.55, .78)), gone = q(.8, .87);
    pop(q(.4, .55), 960, 640, () => {
      fade(1 - gone, () => { slip(mix(260, 520, p), 590, 440, 120, DEP, 'new deposit', undefined, 48); slip(mix(1220, 960, p), 590, 440, 120, LOAN, 'old bank loan', undefined, 48); });
    });
    fade(q(.88, .96), () => { ghost(520, 590, 440, 120, PAPER, 'gone', 52); ghost(960, 590, 440, 120, PAPER, 'gone', 52); });
    pop(q(.6, .75), 960, 810, () => chip('repaying old loans removes money', 960, 810, 48));
  };
  function rateScene(q, value) {
    start('NORMAL TIMES'); chip('BRAKE 3: central bank', 1450, 140, 48, GOLD);
    dial(420, 500, 200, value); chip('rate on reserves', 420, 780, 50);
  }
  S.k8 = (q) => {
    rateScene(q, .35);
    arrow(690, 440, 960, 370, PAPER, 14, q(.55, .7)); arrow(690, 570, 960, 650, PAPER, 14, q(.7, .85));
    pop(q(.62, .75), 1360, 360, () => note(1360, 360, ['rates banks charge', 'on loans'], 50, 700));
    pop(q(.78, .9), 1360, 660, () => note(1360, 660, ['rates banks pay', 'on deposits'], 50, 700));
  };
  S.k9 = (q) => {
    const up = smooth(q(.05, .35));
    rateScene(q, mix(.35, .8, up));
    pop(q(.15, .25), 1360, 270, () => chip('higher price of credit', 1360, 270, 46));
    card(1360, 510, 800, 320); text('new loans', 1360, 405, 48, MUTE, 700);
    for (let i = 0; i < 6; i++) {
      const x = 1010 + (i % 3) * 240, y = 460 + Math.floor(i / 3) * 100, stays = i < 4;
      if (stays) slip(x, y, 220, 80, LOAN, 'loan', undefined, 38);
      else { fade(1 - q(.3, .55), () => slip(x, y, 220, 80, LOAN, 'loan', undefined, 38)); fade(q(.3, .55), () => ghost(x, y, 220, 80, MUTE, '', 20)); }
    }
    pop(q(.65, .8), 1360, 780, () => note(1360, 780, ['Bank of England: monetary policy', 'is the ultimate limit'], 42));
  };

  // ---------- limits, your turn ----------
  S.y1 = (q) => {
    town(s4); dimAll(.86);
    ['two banks', 'no cash', 'no interest', 'no collateral', 'reserves held fixed'].forEach((s, i) => {
      const x = [560, 960, 1360, 720, 1200][i], y = i < 3 ? 440 : 640;
      pop(q([.2, .35, .5, .6, .75][i], [.3, .45, .6, .7, .85][i]), x, y, () => chip(s, x, y, i === 4 ? 52 : 54));
    });
    chip('our tiny town: not real life', 960, 260, 56, GOLD);
  };
  S.y2 = (q) => {
    start('SKETCH'); bank(430, 500, 1.25); token('Non-bank', 1500, 500, 110);
    const a = smooth(q(.2, .4)), b = smooth(q(.38, .55));
    const bx = mix(1240, 720, a);
    box(bx - 110, 270, 220, 150, 14, '#efe3b8', 8); text('BOND', bx, 345, 50, INK, 700);
    if (b > 0) { const x = mix(560, 1070, b); slip(x - 5, 640, 330, 96, DEP, 'new deposit', undefined, 42); }
    pop(q(.05, .2), 960, 170, () => chip('a bank buys an asset', 960, 170, 50));
    pop(q(.68, .84), 960, 840, () => chip('large central bank purchases (QE) from non-banks too', 960, 840, 48, GOLD));
  };
  S.y3 = (q) => {
    start(null); paper(140, 760);
    text('CFS Working Paper 587 · 2017', 960, 210, 40, MUTE, 700);
    text('Loanable funds vs money creation in banking:', 960, 285, 48, INK, 700); text('a benchmark result', 960, 350, 48, INK, 700);
    text('Faure and Gersbach', 960, 420, 40, INK, 600);
    pop(q(.3, .45), 960, 515, () => chip('model with no uncertainty, so no bank default', 960, 515, 44, '#ffe58a'));
    pop(q(.55, .68), 640, 660, () => { box(390, 590, 500, 140, 20, '#e7ddc4', 5); text('lender in', 640, 632, 46, INK, 700); text('the middle', 640, 690, 46, INK, 700); });
    pop(q(.68, .8), 1280, 660, () => { box(1030, 590, 500, 140, 20, '#e7ddc4', 5); text('money', 1280, 632, 46, INK, 700); text('creation', 1280, 690, 46, INK, 700); });
    pop(q(.82, .94), 960, 815, () => chip('same allocations', 960, 815, 56, GOOD, '#fff'));
    pop(q(.82, .94), 960, 660, () => text('=', 960, 662, 100, INK, 700));
  };
  S.y4 = (q) => {
    start(); account(960, 220, "Maya's account", '+$30', 440, 190);
    crowd((i) => q(.15 + i * .05, .25 + i * .05));
    pop(q(.75, .88), 1590, 220, () => chip("Nobody's.", 1590, 220, 62, GOOD, '#fff'));
  };
  S.y5 = (q) => {
    replay(q, .25, .65);
    pop(q(.3, .45), 270, 520, () => note(270, 520, ['loan', 'on one side'], 52));
    pop(q(.7, .85), 1650, 520, () => note(1650, 520, ['deposit', 'on the other'], 52));
  };
  S.y6 = (q) => {
    start(null); paper(200, 660);
    para("Before today, where did you think a loan's money came from?", 960, 330, 68, 1100, INK, 700);
    box(430, 560, 1060, 190, 20, '#fff', 5);
    text('your answer…', 480, 620, 46, MUTE, 600, 'left');
    pop(q(.7, .85), 1360, 705, () => chip('comment', 1360, 705, 40, DEP, '#fff'));
  };
  S.y7 = (q) => {
    start(null);
    pop(q(0, .15), 960, 180, () => chip('NEXT TIME', 960, 180, 52, GOLD));
    pop(q(.2, .4), 560, 480, () => satellite(560, 450, 1.5));
    pop(q(.35, .55), 1420, 480, () => phone(1420, 480, 1.25));
    arrow(880, 470, 1230, 480, PAPER, 10, q(.45, .65));
    pop(q(.55, .75), 960, 800, () => note(960, 800, ['Why does your phone need Einstein?'], 62));
  };
  return S;
}
