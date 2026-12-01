// Transaction model (dollars). Every number on a bank page comes from here; each step must balance.
export const NAMES = ['Maya', 'Leo', 'Noor', 'Sam'];
const start = () => ({ reserves: 50, loans: [], deposits: [['Others', 40]], capital: 10, hole: 0 });
export const sum = (rows) => rows.reduce((t, r) => t + r[1], 0);
export const owns = (b) => b.reserves + sum(b.loans);
export const owes = (b) => sum(b.deposits) + b.capital;
export const money = (s) => sum(s.A.deposits) + sum(s.B.deposits);
export const reserves = (s) => s.A.reserves + s.B.reserves;
function check(s) {
  for (const b of [s.A, s.B]) if (owns(b) !== owes(b)) throw new Error('page does not balance');
  return s;
}
const lend = (s, bank, who, n) => { const t = structuredClone(s); t[bank].loans.push([who, n]); t[bank].deposits.push([who, n]); return check(t); };
function pay(s, from, payer, to, payee, n) {
  const t = structuredClone(s), row = t[from].deposits.find((r) => r[0] === payer);
  if (!row || row[1] < n) throw new Error('payer cannot pay');
  row[1] -= n; t[from].deposits = t[from].deposits.filter((r) => r[1] > 0); t[to].deposits.push([payee, n]);
  t[from].reserves -= n; t[to].reserves += n; return check(t);
}
function repay(s, bank, who) {
  const t = structuredClone(s), n = t[bank].loans.find((r) => r[0] === who)[1], row = t[bank].deposits.find((r) => r[0] === who);
  t[bank].loans = t[bank].loans.filter((r) => r[0] !== who); row[1] -= n;
  t[bank].deposits = t[bank].deposits.filter((r) => r[1] > 0); return check(t);
}

export const s0 = check({ A: start(), B: start() });
export const s1 = lend(s0, 'A', 'Maya', 30);
export const s2 = pay(s1, 'A', 'Maya', 'B', 'Leo', 30);
export const s2n = lend(s2, 'B', 'Noor', 30);
export const s3 = pay(s2n, 'B', 'Noor', 'A', 'Sam', 30);
export const s3m = pay(s3, 'A', 'Sam', 'A', 'Maya', 30);
export const s4 = repay(s3m, 'A', 'Maya');

// "What if" branch: Noor never repays. Capital absorbs first, the rest is a hole.
const loss = s4.B.loans[0][1];
export const writtenOff = { ...structuredClone(s4.B), loans: [] };
export const bust = { ...structuredClone(writtenOff), capital: Math.max(0, s4.B.capital - loss), hole: Math.max(0, loss - s4.B.capital) };

// Guard the figures the narration states.
const expect = (ok, what) => { if (!ok) throw new Error('narration mismatch: ' + what); };
expect(money(s0) === 80 && reserves(s0) === 100, 'start');
expect(money(s1) === 110 && owns(s1.A) === 80, 'loan');
expect(s2.A.reserves === 20 && s2.B.reserves === 80 && money(s2) === 110, 'payment');
expect(money(s3) === 140 && s3.A.reserves === 50 && s3.B.reserves === 50, 'two loans');
expect(money(s4) === 110 && owns(s4.A) === 50 && owes(s4.A) === 50, 'repayment');
expect(owns(writtenOff) === 50 && sum(writtenOff.deposits) === 70 && bust.hole === 20, 'default');
