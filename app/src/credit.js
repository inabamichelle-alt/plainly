// The sums behind borrowing (SDD page 7: CRED, PART, OVER, LOAN, MORT). All rates are invented
import { S, act, addTx, notify, done, afterBills } from './store.js';
import { TODAY, NOW, addDays, addMonths, diffDays, uid, eur, longDay, shortDate, nextWorking } from './lib.js';
import { habits } from './future.js';
import { loanLeft } from './investing.js';

export const COSTS = 'Borrowing money costs money.';
export const RATE = { card: 16.9, parts: 12.9, over: 9.9, loan: 6.4, steps: 6.4, home: 3.4 };
const sum = (l, f) => l.reduce((a, x) => a + f(x), 0);
const tx = (id) => S().txs.find((t) => t.id === id), ok = (t) => t.status === 'done' || t.status === 'pending';

// ---------- Paying back in equal payments ----------
export const payment = (amt, rate, n) => (rate ? Math.round((amt * rate) / 1200 / (1 - (1 + rate / 1200) ** -n)) : Math.ceil(amt / n));
// Each month: interest on what is left, rounded to the cent. The last payment takes what remains (LOAN-E10)
export const table = (amt, rate, pay, first = addMonths(TODAY, 1), day) => { const out = []; let b = amt; for (let k = 0; b > 0 && k < 600; k++) { const i = Math.round((b * rate) / 1200); let p = Math.min(pay, b + i); if (b + i - p < 500) p = b + i; b = b + i - p; out.push({ date: addMonths(first, k, day), pay: p, interest: i, left: b }); } return out; };
export const quote = (amt, n, rate = RATE.loan) => { const pay = payment(amt, rate, n), t = table(amt, rate, pay), interest = sum(t, (x) => x.interest); return { amt, n, rate, pay, interest, total: amt + interest, yearly: ((1 + rate / 1200) ** 12 - 1) * 100, last: t[t.length - 1]?.pay }; };

// ---------- What someone can afford: under 35% of income, and inside what is usually left ----------
export const loans = () => { const s = S(); return [s.loan, ...(s.loans || [])].filter(Boolean); };
export const planOf = (x) => x.per * (x.n - x.made);
export const plans = () => (S().credit?.plans || []).filter((x) => !x.end);
export const debts = () => sum(loans(), (l) => l.pay) + sum(plans(), (x) => x.per) + (S().mortgage?.st === 'paid' ? S().mortgage.pay : 0);
// What is usually left comes from the past months, so what was signed since then is taken off
const since = () => sum(S().loans || [], (l) => l.pay) + sum(plans(), (x) => x.per);
export const means = (own) => { const h = habits(), inc = own?.inc ?? h.inc, left = own ? own.inc - own.cost : h.left === null ? null : h.left - since(); return { inc, left, debts: debts(), max: inc === null ? null : Math.max(0, Math.round(inc * 0.35) - debts()), room: inc === null || left === null ? null : Math.max(0, Math.min(left, Math.round(inc * 0.35) - debts())) }; };
export const canPay = (pay, M = means()) => (M.room === null ? null : pay <= M.room);
// The largest amount whose monthly payment fits, down to the next €100
export const mostFor = (room, n, rate = RATE.loan) => Math.max(0, Math.floor((room * (1 - (1 + rate / 1200) ** -n)) / (rate / 1200) / 10000) * 10000);
// Credit is never offered when money for bills or groceries is short (page 7): a plan comes first
export const short = () => { const s = S(), a = afterBills(); return s.txs.length > 0 && (s.accounts.main.bal < 0 || a.left < 0 || loans().some((l) => l.missed) || !!s.credit?.missed); };

// ---------- Credit card ----------
const K0 = '2027-03-25', K1 = '2027-04-10';
export const cycle = (k = S().credit.k) => ({ from: k ? addDays(addMonths(K0, k - 1), 1) : '2027-02-26', closes: addMonths(K0, k), pays: addMonths(K1, k) });
export const disputed = () => sum(S().disputes.filter((d) => !d.closed && tx(d.tx)?.acc === 'credit'), (d) => d.amt);
export const inPlans = () => sum(plans(), (x) => x.rest);
// The bill is what was used, without purchases paid in parts (only the next part) and without disputed ones
export const partsDue = () => sum(plans(), (x) => partOf(x, x.made));
export const open = () => { const c = S().credit; return Math.max(0, c.used - inPlans() - disputed()); };
export const bill = () => open() + partsDue();
export const least = (b) => (b <= 0 ? 0 : Math.min(b, Math.max(2500, Math.round(b * 0.05)))); // 5% or €25.00, the higher
const share = (c, b) => (c.pay === 'min' ? least(b) : c.pay === 'some' ? Math.min(b, Math.max(least(b), c.some)) : b);
export const payNow = (c = S().credit) => share(c, open()) + partsDue();
// How long it takes to pay a bill, and the interest. The first payment has none yet
export const payoff = (b, f, rate = RATE.card) => { let n = 0, i = 0; while (b > 0 && n < 600) { if (n) { const x = Math.round((b * rate) / 1200); i += x; b += x; } b -= Math.min(b, f(b)); n++; } return { n, interest: i }; };
export const wayOf = (c, b) => (c.pay === 'min' ? payoff(b, least) : c.pay === 'some' ? payoff(b, () => Math.max(2500, c.some)) : { n: b ? 1 : 0, interest: 0 });
// The card's payments that still have to leave the main account, for the bills list and "See it before you decide"
export const cardDue = () => { const c = S().credit; if (!c) return []; let b = open(); const out = [], P = plans(), n = Math.max(0, ...P.map((x) => x.n - x.made)); for (let i = 0; i < 60 && (b > 0 || i < n); i++) { if (i) b += Math.round((b * RATE.card) / 1200); const parts = sum(P, (x) => (i < x.n - x.made ? partOf(x, x.made + i) : 0)), want = share(c, b); b -= want; if (want + parts) out.push({ date: cycle(c.k + i).pays, amt: want + parts }); } return out; };
export const free = () => { const c = S().credit; return Math.max(0, c.limit - c.used); };
export const logCard = (name, amt, kind) => { const c = S().credit; c.log = [{ id: uid('cl'), ts: `${TODAY}T${NOW}`, name, amt, kind }, ...c.log]; };
export const payCard = (cents, from, put, name = 'Credit card, early payment') => act(() => { const c = S().credit; put(from, -cents, name, { cat: 'credit' }); c.used -= cents; logCard(name.replace('Credit card, e', 'E'), cents, 'pay'); if (c.closing && c.used <= 0) { c.closed = true; } });
// The bill is paid from the main account on the 10th. What isn't paid starts to cost interest
export const billDay = () => act(() => {
  const s = S(), c = s.credit, b = bill(), p = payNow(c), own = open(), mine = share(c, own), add = sum(plans(), (x) => partOf(x, x.made) - baseOf(x, x.made));
  if (p > s.accounts.main.bal + overRoom()) { c.missed = { amt: p, on: cycle().pays, tries: 1 }; return notify({ kind: 'card', title: `${eur(p)} for your credit card is missing`, text: `We try again tomorrow, ${longDay(addDays(cycle().pays, 1))}. No fee in the first 5 days.`, go: ['cards', { id: 'credit' }], attention: true, ref: 'card-bill', action: 'See what to do' }); }
  if (p) { addTx({ name: 'Credit card bill', amt: -p, cat: 'credit', type: 'internal' }); c.used += add - p; logCard('Paid from your main account', p, 'pay'); }
  const rest = own - mine, i = Math.round((rest * RATE.card) / 1200); if (i) { c.used += i; logCard('Interest', -i, 'interest'); }
  c.minRun = c.pay === 'min' && rest ? (c.minRun || 0) + 1 : 0; plans().forEach((x) => { x.rest = Math.max(0, x.rest - baseOf(x, x.made)); x.made++; if (x.made >= x.n) x.end = 'done'; });
  c.bills = [{ ...cycle(), total: b, paid: p, interest: i }, ...(c.bills || [])]; c.k++; c.missed = null; done('card-bill'); if (c.closing && c.used <= 0) c.closed = true;
  notify({ kind: 'card', title: p ? `Your credit card bill is paid: ${eur(p)}` : 'Nothing to pay on your credit card', text: rest ? `${eur(rest)} is still owed. ${eur(i)} of interest was added.` : 'No interest.', go: ['cards', { id: 'credit' }] });
});
// The highest limit whose minimum payment still fits the month
export const topLimit = (M = means()) => (M.room === null ? 0 : Math.min(1000000, Math.floor(M.room / 0.05 / 10000) * 10000));

// ---------- Paying in parts ----------
export const PARTS = [[3, 0], [6, RATE.parts], [12, RATE.parts]], MINPART = 6000;
export const split = (amt, n, rate) => { if (!rate) { const per = Math.floor(amt / n), first = amt - per * (n - 1); return { n, rate, per, first, total: amt, extra: 0 }; } const per = payment(amt, rate, n), total = per * n; return { n, rate, per, first: per, total, extra: total - amt }; };
const partOf = (x, k) => (k === 0 ? x.first : x.per);
const baseOf = (x, k) => { if (!x.rate) return partOf(x, k); let b = x.amt; for (let i = 0; i < k; i++) b -= x.per - Math.round((b * x.rate) / 1200); return Math.min(b, k === x.n - 1 ? b : x.per - Math.round((b * x.rate) / 1200)); };
export const nextPart = (x) => partOf(x, x.made);
export const leftToPay = (x) => { let a = 0; for (let k = x.made; k < x.n; k++) a += partOf(x, k); return a; };
export const canSplit = (t) => t.acc === 'credit' && t.amt <= -MINPART && ok(t) && !t.refundOf && !t.parted && diffDays(t.ts, TODAY) <= 30 && !S().txs.some((x) => x.refundOf === t.id) && !S().disputes.some((d) => d.tx === t.id && !d.closed) && t.cat !== 'cash';
export const startPlan = (t, n) => act(() => { const s = S(), q = split(-t.amt, n, PARTS.find((x) => x[0] === n)[1]); t.parted = true; const p = { id: uid('pl'), tx: t.id, name: t.name, amt: -t.amt, ...q, made: 0, rest: -t.amt, on: TODAY }; s.credit.plans.push(p); return p; });
export const partDates = (x) => Array.from({ length: x.n - x.made }, (_, i) => [cycle(S().credit.k + i).pays, partOf(x, x.made + i)]);
// Paying the rest now removes the interest that isn't due yet (PART-4)
export const saveEarly = (x) => leftToPay(x) - x.rest;
export const refundPlan = (x, back) => act(() => { const s = S(), c = s.credit, all = back >= x.rest, paid = sum(Array.from({ length: x.made }, (_, k) => partOf(x, k)), (y) => y); if (all) c.used -= paid - (x.amt - x.rest); addTx({ name: x.name, amt: all ? x.amt : back, cat: tx(x.tx)?.cat || 'shopping', type: 'card', card: tx(x.tx)?.card, acc: 'credit', refundOf: x.tx }); if (all) { x.end = 'refund'; x.back = paid; } else { x.rest -= back; x.was = x.per; const q = split(x.rest, x.n - x.made, x.rate); Object.assign(x, { amt: x.rest, n: q.n, made: 0, per: q.per, first: q.first, total: q.total, extra: q.extra, less: back }); } return c; });

// ---------- Overdraft ----------
export const overRoom = () => { const o = S().over; return o?.on ? o.limit : 0; };
export const perDay = (c) => Math.round((c * RATE.over) / 36500), costFor = (c, d) => Math.round((c * d * RATE.over) / 36500);
export const canUse = (id) => S().accounts[id].bal + (id === 'main' ? overRoom() : 0);
// Told the first time each month (OVER-2). Called after every movement on the main account
export const watchOver = (was) => { const s = S(), b = s.accounts.main.bal; if (b >= 0) { if (s.over) { s.over.since = null; s.over.days = 0; } return; } if (was < 0 || !s.over?.on) return; s.over.since = TODAY; if (s.over.told === TODAY.slice(0, 7)) return; s.over.told = TODAY.slice(0, 7); notify({ kind: 'bills', title: 'You are using your overdraft', text: `Your main account is ${eur(-b)} below zero. That costs ${perDay(-b) ? eur(perDay(-b)) : 'less than €0.01'} a day.`, go: ['overdraft'], attention: true, ref: 'over', action: 'See the cost' }); };

// ---------- Loans ----------
export const MADE = 8, OF = 36;
export const endOf = (l) => { const p = S().scheduled.find((x) => x.id === l.ref); return addMonths(p?.next || '2027-04-05', l.n - 1); };
export const redo = (l) => { l.n = loanLeft(l.bal, l.pay, l.rate).n; const p = S().scheduled.find((x) => x.id === l.ref); if (p) { p.amt = l.pay; p.end = endOf(l); } };
export const dayCost = (l) => Math.round((l.bal * l.rate * diffDays(l.on, TODAY)) / 36500);
export const LOCK = "This payment is part of your loan contract, so it can't be stopped here.";
export const newLoan = (q, why) => act(() => { const s = S(), id = uid('ln'), ref = 's-' + id, first = addMonths('2027-04-05', 0); const l = { id, ref, name: why, amt: q.amt, bal: q.amt, rate: q.rate, pay: q.pay, n: q.n, of: q.n, made: 0, day: 5, on: TODAY, until: addDays(TODAY, 14) }; s.loans = [...(s.loans || []), l]; s.scheduled.push({ id: ref, to: 'Loan payment', amt: q.pay, from: 'main', freq: 'month', day: 5, next: first, end: addMonths(first, q.n - 1), lock: LOCK, loan: id }); addTx({ name: 'Your new loan', amt: q.amt, cat: 'loan', type: 'internal', ref: why }); s.docs = [{ id: uid('d'), type: 'Loan contract', name: `Loan contract, ${eur(q.amt)}`, date: TODAY, lines: [`You borrowed ${eur(q.amt)} at ${q.rate}% a year, ${q.yearly.toFixed(1)}% with everything included.`, `You pay ${eur(q.pay)} a month, ${q.n} times.`, `In total you pay back ${eur(q.total)}.`, 'You can change your mind within 14 days, without a reason.', 'You can repay early at any time, with no fee.'] }, ...s.docs]; s.offer = null; return l; });
export const endLoan = (l, how) => { const s = S(); if (s.loan && s.loan.id === l.id) s.loan = null; else s.loans = s.loans.filter((x) => x.id !== l.id); s.scheduled = s.scheduled.filter((x) => x.id !== l.ref); done(l.ref); if (how !== 'back') s.docs = [{ id: uid('d'), type: 'Loan finished', name: 'Loan finished', date: TODAY, lines: [`Your loan of ${eur(l.amt)} is fully repaid.`, `Last payment: ${longDay(TODAY, true)}.`, 'You owe nothing more on this loan.', 'Keep this document. You may need it if you apply for credit elsewhere.'] }, ...s.docs]; };

// ---------- Mortgage ----------
export const YEARS = [15, 20, 25, 30];
export const homeFor = (pay, years, rate = RATE.home) => { const i = rate / 1200; return pay > 0 ? Math.floor((pay * (1 - (1 + i) ** (-years * 12))) / i / 10000) * 10000 : 0; };
export const homeQuote = (amt, years, rate = RATE.home) => { const pay = payment(amt, rate, years * 12); return { amt, years, rate, pay, total: pay * years * 12, interest: pay * years * 12 - amt }; };
export { sum, shortDate, nextWorking };
