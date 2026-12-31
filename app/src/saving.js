// The sums behind pots and savings (SDD page 5: POTS and SAVE)
import { S, act, addTx, notify, moveOwn, potPut, investTotal } from './store.js';
import { TODAY, NOW, addDays, addMonths, diffDays, lastDay, dow, holiday, nextWorking, MONTHS, uid, longDay, eur } from './lib.js';

const ym = (d) => +d.slice(0, 4) * 12 + +d.slice(5, 7) - 1, endOf = (k) => { const y = Math.floor(k / 12), m = (k % 12) + 1; return `${y}-${String(m).padStart(2, '0')}-${lastDay(y, m)}`; };
// Month ends between today and the day the money is needed
export const monthEnds = (by) => { const o = []; for (let k = ym(TODAY); endOf(k) < by; k++) o.push(endOf(k)); return o; };
export const monthWord = (d) => MONTHS[+d.slice(5, 7) - 1] + (d.slice(0, 4) !== TODAY.slice(0, 4) ? ' ' + d.slice(0, 4) : '');
export const plan = ({ goal, by, bal }) => { const rest = Math.max(0, goal - bal); if (!goal || !rest) return { rest }; if (!by) return { rest }; const e = monthEnds(by); return e.length ? { rest, n: e.length, per: Math.ceil(rest / e.length), first: e[0], last: e[e.length - 1] } : { rest, n: 0, per: rest }; };
export const most = () => (S().salary ? Math.round(S().salary / 4) : 50000); // above this a month, the date counts as too close (POTS-E1)
export const planText = (p) => { const x = plan(p); return !x.rest ? '' : x.n ? `${eur(x.rest)} to go. Save ${eur(x.per)} at the end of ${x.n === 1 ? monthWord(x.first) : `each month from ${monthWord(x.first)} to ${monthWord(x.last)}`}.` : `${eur(x.rest)} to go.`; };
export const laterDate = (rest, per) => { const n = Math.ceil(rest / per); return addDays(endOf(ym(TODAY) + n - 1), 1); };

// ---------- Savings ----------
export const TERMS = [[6, 2.3], [12, 2.6], [24, 2.7]], MIN = 50000, SAFE = 10000000;
export const monthly = (bal, rate) => Math.round((bal * rate) / 100 / 12);
export const fixedInterest = (amt, m, rate) => Math.round((amt * rate * m) / 1200);
const days = (amt, rate, n) => Math.round((amt * rate * n) / 36500);
// Closing early costs 90 days of interest, never more than what was earned (SAVE-E1, E2)
export const early = (f) => { const n = diffDays(f.start, TODAY), earned = days(f.amt, f.rate, n), cost = Math.min(earned, days(f.amt, f.rate, 90)); return { n, earned, cost, keep: earned - cost }; };
// A weekend or bank holiday moves the end to the next working day, with interest for those days (SAVE-E5)
export const endOfFixed = (start, m, amt, rate) => { const due = addMonths(start, m), paid = nextWorking(due), n = diffDays(due, paid); return { due, paid, n, extra: days(amt, rate, n), why: holiday(due) || { 0: 'a Sunday', 6: 'a Saturday' }[dow(due)] }; };
// Everything the European guarantee looks at: own accounts, half of the shared one, pots, savings and other currencies
export const guaranteed = (here) => { const s = S(), half = s.accounts.shared && !s.accounts.shared.broken ? Math.round(s.accounts.shared.bal / 2) : 0; return here - half - investTotal(); };
const savePut = (amt, name) => { const v = S().save; v.bal += amt; v.open = true; v.log = [{ id: uid('v'), ts: `${TODAY}T${NOW}`, name, amt }, ...v.log]; };
export const saveMove = (amt) => moveAny(amt > 0 ? 'main' : 'save', amt > 0 ? 'save' : 'main', Math.abs(amt));
// Everything of your own that money can move between: accounts, savings and pots (SEND-7). What an invited person added to a pot stays theirs
export const places = () => { const s = S(); return [...Object.values(s.accounts).filter((a) => !a.broken).map((a) => ({ id: a.id, name: a.name, low: a.name.toLowerCase(), bal: a.bal, acc: true })), { id: 'save', name: 'Savings account', low: 'savings account', bal: s.save.bal }, ...s.pots.map((p) => ({ id: p.id, name: p.name, low: p.name, bal: p.bal - (p.theirs || 0), pot: p, lock: !!p.lock }))]; };
export const put = (id, n, name, extra) => { const x = places().find((y) => y.id === id) || places()[0]; if (x.acc) addTx({ acc: x.id, name, amt: n, cat: 'savings', type: 'internal', ...extra }); else if (x.pot) potPut(x.pot, n, name); else savePut(n, name); };
export const moveAny = (from, to, amt) => act(() => {
  const l = places(), a = l.find((x) => x.id === from), b = l.find((x) => x.id === to); if (a.acc && b.acc) return moveOwn(from, to, amt);
  const say = (o, n) => `${n > 0 ? 'From' : 'To'} ${o.id === 'save' ? 'savings' : o.low}`; put(b.id, amt, say(a, amt)); put(a.id, -amt, say(b, -amt));
});
export { notify, longDay };
