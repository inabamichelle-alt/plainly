// The sums behind investments (SDD page 6). Funds, companies, prices and results are invented, except the names Bitcoin and Ether
import { S } from './store.js';
import { plural, addMonths, TODAY } from './lib.js';
import { habits } from './future.js';
import { loans } from './credit.js';
import { months } from './growth.js';

// ---------- What can be bought (INVE) ----------
// cost is a yearly percentage, price in cents, keep in years, years are the invented results of each full year until 2026
const KIND = { money: ['Money market', 0], bonds: ['Bonds', 1], shares: ['Shares', 2], crypto: ['Crypto', 3] };
export const PLAINLY_FEE = 0.25;
export const PRODUCTS = [
  { id: 'money', name: 'Plainly Money Market', kind: 'money', fund: true, risk: 1, fee: 0.1, price: 1024, keep: 1, line: 'Very short loans to governments and large banks', what: 'A fund that makes very short loans to governments and large banks. It moves little and usually grows slowly.', wrong: "When interest rates are low, it can lose a little. It isn't a savings account, so the deposit guarantee doesn't cover it.", years: [-0.4, -0.5, -0.4, -0.6, -1, 0.1, 3.1, 3.7, 2.4, 2.1], holds: [['Governments of the euro area', 58], ['Large European banks', 42]] },
  { id: 'bonds', name: 'Plainly Euro Bonds', kind: 'bonds', fund: true, risk: 2, fee: 0.15, price: 1058, keep: 3, line: 'Loans to European governments and companies', what: 'A fund that holds about 900 loans to European governments and companies. They pay interest, which stays in the fund.', wrong: 'When interest rates rise, existing bonds are worth less. Some borrowers may not pay back.', years: [0.6, 0.9, 5.2, 3.8, -2.9, -12, 6.1, 3.4, 2.6, 3.2], holds: [['European governments', 64], ['European companies', 36]] },
  { id: 'shares', name: 'Plainly Global Shares', kind: 'shares', fund: true, risk: 4, fee: 0.2, price: 2150, keep: 5, line: 'Small parts of about 1,500 companies worldwide', what: 'A fund that holds small parts of about 1,500 companies around the world. If they do well together, it is worth more.', wrong: 'Prices can fall a lot, and stay low for years. In the worst year of the chart, €1,000.00 became €620.00.', years: [9.2, -6.1, 21.4, -38, 27.3, 18.9, -9.4, 16.2, 12.7, 8.3], holds: [['North America', 61], ['Europe', 21], ['Asia and Pacific', 18]] },
  { id: 'resp', name: 'Plainly Global Shares Responsible', kind: 'shares', fund: true, green: true, risk: 4, fee: 0.25, price: 1160, keep: 5, line: 'The same idea, leaving out sectors such as weapons and coal', what: 'A fund that holds small parts of about 1,100 companies around the world. It leaves out weapons, coal, oil and tobacco.', wrong: 'Prices can fall as much as in any fund of shares. Leaving out sectors can also make the result different from the market.', years: [null, null, null, null, null, null, null, null, 7.5, 7.9], holds: [['North America', 58], ['Europe', 25], ['Asia and Pacific', 17]] },
  { id: 'emerging', name: 'Plainly Emerging Markets', kind: 'shares', fund: true, risk: 5, fee: 0.35, price: 1472, keep: 7, know: 'emerging', line: 'Companies in faster-growing countries', what: 'A fund that holds small parts of about 700 companies in countries that are still developing, such as India and Brazil.', wrong: 'Prices move more than in richer countries. Politics and currencies can also make you lose money. In the worst year of the chart, €1,000.00 became €520.00.', years: [14.8, -12.3, 17.9, -48, 41.2, 6.4, -17.7, 9.1, 15.3, 4.2], holds: [['Asia', 74], ['Latin America', 15], ['Africa and Middle East', 11]] },
  { id: 'norrvik', name: 'Norrvik Energy', kind: 'shares', single: true, risk: 6, price: 4620, keep: 7, know: 'share', line: 'Part of one company that makes electricity from wind', what: 'A part of one company. Norrvik Energy builds and runs wind parks in the north of Europe.', wrong: 'If this company does badly, you can lose most or all of your money. There are no other companies to make up for it.', years: [12.4, 3.1, 28.7, -41, 55.2, 9.8, -31.5, -70, 38.4, 11.6], holds: [['Norrvik Energy', 100]] },
  { id: 'alba', name: 'Alba Foods', kind: 'shares', single: true, risk: 6, price: 2875, keep: 7, know: 'share', line: 'Part of one company that makes everyday food', what: 'A part of one company. Alba Foods makes pasta, sauces and frozen meals for shops in 14 countries.', wrong: 'If this company does badly, you can lose most or all of your money. There are no other companies to make up for it.', years: [4.4, -2.2, 9.3, -22, 11.7, 6, -4.8, -35, 12.2, 5.9], holds: [['Alba Foods', 100]] },
  { id: 'kestrel', name: 'Kestrel Systems', kind: 'shares', single: true, risk: 6, price: 11240, keep: 7, know: 'share', line: 'Part of one company that makes software for hospitals', what: 'A part of one company. Kestrel Systems makes software for hospitals and pharmacies.', wrong: 'If this company does badly, you can lose most or all of your money. There are no other companies to make up for it.', years: [null, null, null, null, 64.1, -18.3, 22.6, -58, 47.9, 19.2], holds: [['Kestrel Systems', 100]] },
  { id: 'city', name: 'City of Aldenburg 2031', kind: 'bonds', single: true, bond: true, risk: 3, price: 10035, keep: 4, know: 'bond', until: '2031-06-30', line: 'A loan to one city until 2031, at 3.1%', what: 'A loan to one city. Aldenburg pays 3.1% interest a year, and returns the money on 30 June 2031.', wrong: 'If you sell before 2031, the price may be lower than what you paid. If the city runs out of money, you can lose part of it.', years: [null, null, null, null, null, null, -9, 4.1, 3, 2.8], holds: [['City of Aldenburg', 100]] },
  { id: 'btc', name: 'Bitcoin', kind: 'crypto', crypto: true, risk: 7, price: 8000000, keep: 0, know: 'crypto', line: 'A digital currency with extreme price changes', what: 'A digital currency. No company, state or bank stands behind it. Its price depends only on what people want to pay.', wrong: "You could lose everything. The deposit guarantee doesn't cover it, and mistakes usually can't be undone.", years: [310, -73, 88, 240, 55, -64, 130, 95, -28, 12], holds: [['Bitcoin', 100]] },
  { id: 'eth', name: 'Ether', kind: 'crypto', crypto: true, risk: 7, price: 280000, keep: 0, know: 'crypto', line: 'A digital currency with extreme price changes', what: 'The digital currency of a network called Ethereum. No company, state or bank stands behind it.', wrong: "You could lose everything. The deposit guarantee doesn't cover it, and mistakes usually can't be undone.", years: [420, -82, 5, 390, 310, -68, 80, 45, -39, 8], holds: [['Ether', 100]] },
];
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const FIRST_YEAR = 2017;
export const kindName = (k) => KIND[k][0];
export const yearly = (p) => (p.fund ? p.fee + PLAINLY_FEE : 0);
export const pct = (x, d = 2) => `${x < 0 ? '−' : ''}${Math.abs(x).toFixed(d)}%`;
export const costText = (p) => (p.fund ? `${pct(yearly(p))} a year` : p.crypto ? '1% per order' : '€1.00 per order');
export const orderFee = (p, amt) => (p.fund ? 0 : p.crypto ? Math.max(1, Math.round(amt / 100)) : 100);
export const yearCost = (p, val) => Math.round((val * yearly(p)) / 100);
export const known = (p) => p.years.filter((y) => y !== null), young = (p) => known(p).length < 3;
export const worst = (p) => { const l = known(p), w = Math.min(...l), i = p.years.indexOf(w); return young(p) ? null : { pct: w, year: FIRST_YEAR + i, left: Math.round(100000 * (1 + w / 100)) }; };
export const keepText = (p) => (p.crypto ? 'No safe period. Only money you can lose' : p.until ? 'Until 30 June 2031' : `At least ${plural(p.keep, 'year')}`);
export const priceOf = (id) => S().invest.px?.[id] ?? byId(id).price;
export const partsOf = (id, amt) => { const n = amt / priceOf(id); return n.toLocaleString('en-IE', { maximumFractionDigits: n < 1 ? 6 : 3 }); };

// ---------- What the customer has (INVM) ----------
export const V = () => S().invest;
export const held = () => Object.entries(V().own).filter(([, x]) => x.val > 0).map(([id, x]) => ({ ...byId(id), ...x })).sort((a, b) => b.val - a.val);
export const worth = () => held().reduce((a, x) => a + x.val, 0);
export const sums = () => { const l = V().log.filter((x) => !x.inner), inn = l.reduce((a, x) => a + (x.amt > 0 ? x.amt : 0), 0), out = -l.reduce((a, x) => a + (x.amt < 0 ? x.amt : 0), 0), val = worth(), gain = val - inn + out; return { inn, out, val, gain, pct: inn ? (gain / inn) * 100 : 0 }; };
export const investMonths = () => { let net = 0; return months([...V().log.filter((x) => !x.inner), ...V().moves], worth(), (l) => !!l.change).map((x) => ({ ...x, put: (net += x.in - x.out) })); };
export const costNow = () => held().reduce((a, x) => a + yearCost(x, x.val), 0);
const four = ['money', 'bonds', 'shares', 'crypto'];
// Whole percentages that always add up to 100
export const whole = (l) => { const t = l.reduce((a, x) => a + x, 0); if (!t) return l.map(() => 0); const f = l.map((x) => (x / t) * 100), o = f.map(Math.floor); let r = 100 - o.reduce((a, x) => a + x, 0); f.map((x, i) => [x - o[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (r-- > 0) o[i]++; }); return o; };
export const mixOf = (l = held()) => { const v = four.map((k) => l.filter((x) => x.kind === k).reduce((a, x) => a + x.val, 0)), w = whole(v); return four.map((k, i) => ({ k, name: kindName(k), val: v[i], pc: w[i] })).filter((x) => x.val > 0); };
export const shareOf = (id) => { const l = held(); return whole(l.map((x) => x.val))[l.findIndex((x) => x.id === id)] || 0; };

// ---------- Profiles (INVP) ----------
// name, sentence, mix in %, a bad year for €1,000, and what a middle, weak and good decade could look like a year
export const PROFILES = [null,
  { n: 1, name: 'Cautious', say: 'You prefer small ups and downs.', mix: { money: 40, bonds: 45, shares: 15, emerging: 0 }, bad: 960, rates: [0, 2, 3] },
  { n: 2, name: 'Steady', say: 'You accept a little movement for a bit more growth.', mix: { money: 20, bonds: 50, shares: 30, emerging: 0 }, bad: 910, rates: [-0.5, 2.5, 4] },
  { n: 3, name: 'Balanced', say: 'You accept ups and downs over several years.', mix: { money: 10, bonds: 40, shares: 50, emerging: 0 }, bad: 820, rates: [-1, 3, 5.5] },
  { n: 4, name: 'Growth', say: 'You can wait through difficult years.', mix: { money: 0, bonds: 25, shares: 65, emerging: 10 }, bad: 740, rates: [-2, 3.5, 7] },
  { n: 5, name: 'Adventurous', say: 'You accept large falls for possible higher growth.', mix: { money: 0, bonds: 10, shares: 75, emerging: 15 }, bad: 680, rates: [-3, 4, 8] },
];
export const profile = () => (V().profile?.n ? PROFILES[V().profile.n] : null);
const FITS = [0, 2, 3, 4, 5, 6]; // the highest risk that fits a profile on its own
export const above = (p) => { const x = profile(); return !!x && p.risk > FITS[x.n]; };
export const closer = (p) => { const x = profile(); return p.crypto || p.single ? byId(x && x.n < 3 ? 'bonds' : 'shares') : x && x.n < 3 ? byId(x.n < 2 ? 'money' : 'bonds') : byId('shares'); };
// Attitude, ability and limits: the lowest of the three decides
export const LIMIT1 = [1, 5, 5, 5], LIMIT2 = [0, 2, 4, 5];
export const work = (a, facts) => {
  const loss = [0, 1, 2, 3, 4, 5][a.q8], drop = [1, 2, 4, 5][a.q9], split = loss > 0 && Math.abs(loss - drop) >= 3;
  const attitude = split ? (a.closer === 'high' ? Math.max(loss, drop) : Math.min(loss, drop)) : Math.floor((loss + drop) / 2);
  const heavy = !!facts?.inc && (facts.debt || 0) / facts.inc > 0.3, ability = Math.max(1, [3, 2, 1][a.q6] + [3, 2, 1][a.q7] - 1 - (heavy ? 1 : 0)), limit = Math.min(LIMIT1[a.q1], LIMIT2[a.q2]);
  return { attitude, ability, limit, split, heavy, stop: a.q2 === 0 ? 'soon' : a.q8 === 0 ? 'noloss' : null, n: Math.max(1, Math.min(attitude, ability, limit || 1)) };
};
export const greenWant = (a) => [0, 25, 50][a?.q10 || 0];
// The funds of a profile, with the responsible fund instead when the person asked for it
export const funds = (n, green) => Object.entries(PROFILES[n].mix).filter(([, v]) => v).map(([id, v]) => [green && id === 'shares' ? 'resp' : id, v]);

// ---------- Recommendation (INVR) ----------
const down = (x, to) => Math.max(0, Math.floor(x / to) * to);
// Income that varies (INVR-E3): the average of the lowest three of the last six full months, from the payments on this account
export const lowIncome = () => { const by = {}; for (let i = 1; i < 7; i++) by[addMonths(TODAY.slice(0, 8) + '01', -i).slice(0, 7)] = 0; for (const t of S().txs) if (t.cat === 'salary' && t.amt > 0 && t.ts.slice(0, 7) in by) by[t.ts.slice(0, 7)] += t.amt; const l = Object.values(by).sort((a, b) => a - b); return l[5] ? Math.round((l[0] + l[1] + l[2]) / 3) : null; };
export const facts = (a = V().profile?.a) => { const s = S(), f = V().facts || {}, b = s.basics, pay = loans().reduce((a, l) => a + l.pay, 0), put = s.save.bal + (s.pots.find((p) => p.id === 'safety')?.bal || 0), low = a?.q6 === 1 && f.inc === undefined ? lowIncome() : null, inc = f.inc ?? low ?? s.salary ?? null, cost = f.cost ?? (b ? b.home + pay + b.living : null), h = habits().left; return { inc, low, cost, put, save: (f.save ?? put) + (f.banks ? s.banks.filter((x) => !x.ended).reduce((a, x) => a + x.accs.reduce((y, z) => y + z.bal, 0), 0) : 0), debt: pay, big: f.big || 0, refuse: !!f.refuse, known: !!b, left: b && f.inc === undefined && f.cost === undefined && low === null ? h : inc === null || cost === null ? null : b ? h + (inc - s.salary) - (cost - (b.home + pay + b.living)) : inc - cost }; };
// Month by month, in whole cents. A last rest under €5 is paid together with the final payment
export const loanLeft = (bal, pay, rate) => { let n = 0, interest = 0, b = bal; while (b > 0 && n < 600) { const x = Math.round((b * rate) / 1200); interest += x; b = b + x - pay; n++; if (b < 500) b = 0; } return { n, interest }; };
export const repay = (L, amt) => { const a = loanLeft(L.bal, L.pay, L.rate), b = loanLeft(L.bal - amt, L.pay, L.rate); return { save: Math.round(a.interest - b.interest), sooner: a.n - b.n }; };
// New money goes where the mix is short. Nothing is sold
export const buys = (n, amt, green, own = held()) => {
  const l = funds(n, green), has = (id) => own.filter((x) => x.id === id || (id === 'resp' && x.id === 'shares') || (id === 'shares' && x.id === 'resp')).reduce((a, x) => a + x.val, 0), total = own.reduce((a, x) => a + x.val, 0) + amt;
  let w = l.map(([id, v]) => ({ id, pc: v, has: has(id), want: Math.round((total * v) / 100) })).map((x) => ({ ...x, buy: Math.max(0, x.want - x.has) }));
  const sum = w.reduce((a, x) => a + x.buy, 0); if (sum !== amt && sum) { let rest = amt; w = w.map((x, i) => { const b = i === w.length - 1 ? rest : Math.round((x.buy * amt) / sum); rest -= b; return { ...x, buy: b }; }); if (w[w.length - 1].buy < 0) w[w.length - 1].buy = 0; }
  const after = whole(w.map((x) => x.has + x.buy)); return w.map((x, i) => ({ ...x, after: x.has + x.buy, afterPc: after[i] }));
};
export const outcomes = (n, once, month, yrs = 10) => PROFILES[n].rates.map((r) => { const g = (1 + r / 100) ** yrs, i = (1 + r / 100) ** (1 / 12) - 1, v = once * g + month * (i ? (g - 1) / i : 12 * yrs); return Math.round(v / 1000) * 1000; });
