// The only source for names, numbers and dates in the app. Mirrors SDD page 3.
import { TODAY, addDays, nextWorking, prevWorking, rng, lastDay } from './lib.js';

export const VERSION = 8;
export const CATS = {
  groceries: ['Groceries', 'ShoppingBasket'], shopping: ['Shopping', 'ShoppingBag'], eating: ['Eating out', 'Utensils'], transport: ['Transport', 'TramFront'],
  leisure: ['Leisure', 'Ticket'], health: ['Health', 'HeartPulse'], bills: ['Bills and subscriptions', 'ReceiptText'], travel: ['Travel', 'Plane'], cash: ['Cash', 'Banknote'],
};
export const OTHER_CATS = { salary: ['Salary', 'Briefcase'], transfer: ['Transfers', 'ArrowLeftRight'], home: ['Home costs', 'House'], loan: ['Loan', 'Landmark'], invest: ['Investments', 'Sprout'], savings: ['Savings', 'PiggyBank'], topup: ['Money added', 'Plus'], credit: ['Credit card', 'CreditCard'], cover: ['Insurance', 'ShieldCheck'], cashback: ['Cashback', 'Present'], fx: ['Currencies', 'Coins'] };
export const SHOPS = {
  'Marché Vert': ['groceries', 'Rue du Midi, Brussels', 'MARCHE VERT BXL'], 'Café Merle': ['eating', 'Place Sainte-Catherine, Brussels', 'CAFE MERLE'], 'Osteria Nove': ['eating', 'Rue de Flandre, Brussels', 'OSTERIA NOVE SRL'],
  'Maison Fil': ['shopping', 'Rue Neuve, Brussels', 'MAISON FIL'], Novella: ['shopping', 'Galerie du Roi, Brussels', 'NVL RETAIL 0042'], 'Volta Electronics': ['shopping', 'Online', 'VOLTA ELECTRONICS'],
  CityMove: ['transport', 'Brussels', 'CITYMOVE'], 'Pharmacie Lys': ['health', 'Rue Antoine Dansaert, Brussels', 'PHARMACIE LYS'], 'Kino Palace': ['leisure', 'Boulevard Anspach, Brussels', 'KINO PALACE'],
  'Atelier Gym': ['bills', 'Brussels', 'ATELIER GYM'], 'Lumo Mobile': ['bills', 'Online', 'LUMO MOBILE'], 'Tonal Music': ['bills', 'Online', 'TONAL MUSIC'], 'Phone insurance': ['bills', 'Plainly', 'PLAINLY INSURANCE'],
};
export const PEOPLE = [
  { id: 'tomas', name: 'Tomas Riva', plainly: true, trusted: true, phone: '+32 ••• •• 14 08' },
  { id: 'amelie', name: 'Amélie Laurent', iban: 'FR1420041010050500013M02606', phone: '+33 ••• •• 27 51' },
  { id: 'jonas', name: 'Jonas Weber', iban: 'DE89370400440532013000', phone: '+49 ••• •• 90 12' },
  { id: 'marta', name: 'Marta Silva', iban: 'PT50000201231234567890154' },
  { id: 'lucas', name: 'Lucas Peeters', phone: '+32 ••• •• 71 33', noPhonePay: true },
  { id: 'dirk', name: 'Dirk Maes', iban: 'NL91ABNA0417164300' },
  { id: 'priya', name: 'Priya Nair', abroad: { c: 'GB', cur: 'GBP', v: { sort: '60-16-13', acc: '31926819' } } },
];
// Who really owns each sample account, for the name check
export const REGISTRY = {
  FR1420041010050500013M02606: { name: 'Amélie Laurent' }, DE89370400440532013000: { name: 'Jonas Weber' }, PT50000201231234567890154: { name: 'Marta Silva', cant: true },
  ES9121000418450200051332: { name: 'A private person', wrong: true }, NL91ABNA0417164300: { name: 'Dirk Maes', closed: true },
  AT611904300234573201: { name: 'Ines Gruber', slow: true }, IE29AIBK93115212345678: { name: 'Sean Byrne', refuse: true }, BE68539007547034: { name: 'Nina Keller and Tomas Riva' },
};
export const EXAMPLES = [
  ['Amélie Laurent', 'FR14 2004 1010 0505 0001 3M02 606', 'Name matches'], ['Jon Weber', 'DE89 3704 0044 0532 0130 00', 'Name is nearly right'], ['Riverside Rentals', 'ES91 2100 0418 4502 0005 1332', "Name doesn't match"],
  ['Marta Silva', 'PT50 0002 0123 1234 5678 9015 4', "Bank can't check the name"], ['Jonas Weber', 'DE89 3704 0044 0523 0130 00', 'Typing mistake in the IBAN'], ['Nina Keller', 'BE71 0961 2345 6769', 'Your own IBAN'],
  ['Ines Gruber', 'AT61 1904 3002 3457 3201', 'Bank without instant transfers'], ['Sean Byrne', 'IE29 AIBK 9311 5212 3456 78', 'Transfer refused'], ['Dirk Maes', 'NL91 ABNA 0417 1643 00', 'Account closed, money comes back'],
];
export const PRICES = [['Account, no monthly fee', 'No fee'], ['Debit card', 'No fee'], ['Transfers in euros', 'No fee'], ['Instant transfers in euros', 'No fee'], ['Cash withdrawals, first 5 each month', 'No fee'], ['Cash withdrawals after that', '€1.00 each'], ['Paying by card in another currency', 'No fee'], ['Converting money, or sending it in another currency', '0.5%, at least €0.50'], ['Mobile data for a trip, 1 GB for 30 days', '€4.00'], ['Mobile data for a trip, 5 GB for 30 days', '€12.00'], ['Pots, savings and shared account', 'No fee'], ['Credit card, if you pay the bill in full', 'No fee, no interest'], ['Credit card, if you pay less than the bill', '16.9% a year'], ['Paying a purchase in 3 parts', 'No fee, no interest'], ['Paying a purchase in 6 or 12 parts', '12.9% a year'], ['Overdraft, only for the days you use it', '9.9% a year'], ['Personal loan', '6.4% a year, 6.6% with everything included'], ['Repaying a loan early', 'No fee'], ['Phone insurance, from', '€4.80 a month'], ['Home insurance, from', '€9.10 a month'], ['Travel insurance, for one trip, from', '€4.90'], ['Life insurance, from', '€8.40 a month'], ['Car insurance, example price', '€42.00 a month'], ['Buying and selling funds', 'No fee'], ['Looking after your funds, taken from their value', '0.25% a year'], ['Buying or selling a share or a bond', '€1.00 each'], ['Buying or selling crypto', '1% each'], ['Moving investments from another bank', 'No fee'], ['Replacement card by post', 'No fee'], ['Replacement card, express', '€8.00']];
// symbol, rate for one euro, name, more than one, lowest and highest of the year, decimals
export const RATES = {
  GBP: ['£', 0.85, 'British pound', 'British pounds', 0.83, 0.87, 2], USD: ['$', 1.1, 'US dollar', 'US dollars', 1.04, 1.14, 2], CHF: ['CHF ', 0.95, 'Swiss franc', 'Swiss francs', 0.93, 0.98, 2], PLN: ['PLN ', 4.25, 'Polish zloty', 'Polish zlotys', 4.17, 4.36, 2],
  SEK: ['SEK ', 11, 'Swedish krona', 'Swedish kronor', 10.8, 11.45, 2], JPY: ['¥', 160, 'Japanese yen', 'Japanese yen', 153, 167, 0], BRL: ['R$ ', 5.8, 'Brazilian real', 'Brazilian reais', 5.55, 6.15, 2],
};
export const LIMITS = {
  transfer: ['Transfers per day', 500000, 5000000], card: ['Card payments per day', 250000, 1000000], cash: ['Cash withdrawals per day', 50000, 100000], contactless: ['Contactless without PIN, per payment', 5000, 5000], fresh: ['To a new person in the first 24 hours', 100000, 100000],
};

// ---------- Transactions, 1 September 2026 to 18 March 2027 ----------
const TARGET = { '2026-09': 135240, '2026-10': 137615, '2026-11': 134160, '2026-12': 148935, '2027-01': 136230, '2027-02': 141820 };
const time = (r, a, b) => `${String(a + Math.floor(r() * (b - a))).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')}`;

export function makeHistory() {
  const T = [], r = rng(2027);
  let n = 0;
  const add = (date, t, name, amt, o = {}) => { const s = SHOPS[name]; const x = { id: 't' + String(++n).padStart(4, '0'), acc: 'main', ts: `${date}T${t}`, name, amt, status: 'done', ...(s ? { cat: s[0], type: 'card', card: '4821', place: s[1], raw: s[2] } : {}), ...o }; T.push(x); return x; };
  const shop = (date, name, c, o) => add(date, time(r, name === 'Osteria Nove' || name === 'Kino Palace' ? 19 : 8, name === 'Osteria Nove' || name === 'Kino Palace' ? 22 : 19), name, -c, o);
  const dd = (due, name, c, o = {}) => { const d = nextWorking(due); if (d <= TODAY) add(d, '06:00', name, -c, { type: 'dd', card: undefined, due, ...o }); };
  const near = (mid, spread) => Math.round(mid * 100 + (r() - 0.5) * 2 * spread * 100);
  const pick = (from, to) => from + Math.floor(r() * (to - from + 1));

  for (const ym of [...Object.keys(TARGET), '2027-03']) {
    const y = +ym.slice(0, 4), m = +ym.slice(5), last = lastDay(y, m), on = (d) => `${ym}-${String(d).padStart(2, '0')}`, march = ym === '2027-03';
    // The household account Nina shares with Tomas
    add(on(1), '06:00', 'To shared account', -95000, { cat: 'home', type: 'internal', ref: 'Home costs' });
    add(on(1), '06:00', 'Nina Keller', 95000, { acc: 'shared', cat: 'transfer', type: 'internal' });
    add(on(1), '06:05', 'Tomas Riva', 95000, { acc: 'shared', cat: 'transfer', type: 'transfer', person: 'tomas' });
    add(on(1), '07:00', 'Rent', -135000, { acc: 'shared', cat: 'home', type: 'transfer', ref: 'Rent Example Street 12' });
    dd(on(8), 'Energy', 12800, { acc: 'shared', cat: 'home', raw: 'ENERGY SUPPLY BRU' });
    dd(on(12), 'Internet', 4500, { acc: 'shared', cat: 'home', raw: 'INTERNET SERVICE' });
    for (const d of march ? [6, 13, 17] : [4, 10, 16, 22, 27]) shop(on(d), 'Marché Vert', near(74, 16), { acc: 'shared', card: d % 2 ? '4821' : undefined, by: d % 2 ? undefined : 'Tomas Riva' });
    // Fixed movements
    add(on(5), '06:00', 'Loan payment', -18090, { cat: 'loan', type: 'internal' });
    add(on(5), '06:00', 'Investment plan', -10000, { cat: 'invest', type: 'internal' });
    if (!march) {
      add(prevWorking(on(27)), '05:30', 'Musée du Canal', 294000, { cat: 'salary', type: 'transfer', ref: 'Salary' });
      add(on(28), '06:00', 'To savings', -20000, { cat: 'savings', type: 'internal' });
      const tonal = ym < '2027-01' ? 999 : 1099, start = T.length;
      dd(on(20), 'Atelier Gym', 3490); dd(on(21), 'Lumo Mobile', 1900); dd(on(22), 'Phone insurance', 690); dd(on(23), 'Tonal Music', tonal);
      shop(on(1), 'CityMove', 4900, { note: 'Monthly pass' });
      const feb = ym === '2027-02', k = feb ? 0.8 : 1;
      for (let i = 0; i < 8; i++) shop(on(Math.min(last, 2 + i * 3 + pick(0, 2))), 'Marché Vert', near(47, 14) * k | 0);
      for (let i = 0; i < 7; i++) shop(on(Math.min(last, 1 + i * 4 + pick(0, 3))), 'Café Merle', near(11, 5));
      for (let i = 0; i < 3; i++) shop(on(Math.min(last, 5 + i * 8 + pick(0, 4))), 'Osteria Nove', near(40, 12) * k | 0);
      for (let i = 0; i < 3; i++) shop(on(3 + i * 8), 'CityMove', near(8, 4));
      for (let i = 0; i < 3; i++) shop(on(Math.min(last, 6 + i * 7 + pick(0, 3))), 'Kino Palace', near(24, 9) * k | 0);
      for (let i = 0; i < 2; i++) shop(on(9 + i * 12), 'Pharmacie Lys', near(19, 8));
      add(on(11), '17:20', 'Cash withdrawal', -(feb ? 4000 : 6000), { cat: 'cash', type: 'cash', card: '4821', place: 'Cash machine, Gare Centrale, Brussels' });
      if (ym === '2026-10') { add(on(16), '09:14', 'Nordrail', -8600, { cat: 'travel', type: 'card', card: '7730', place: 'Online', raw: 'NORDRAIL TICKETS' }); add(on(17), '20:10', 'Priory Books, Bath', -2400, { cat: 'leisure', type: 'card', card: '4821', place: 'Bath, United Kingdom', raw: 'PRIORY BOOKS', fx: ['GBP', 20.4], c: 'GB', tz: ['Bath', -1] }); }
      if (ym === '2026-12') add(on(12), '11:02', 'Hotel Alba', -12800, { cat: 'travel', type: 'card', card: '4821', place: 'Ghent', raw: 'HOTEL ALBA GENT', firstAmt: -14000 });
      if (ym === '2026-11') { add(on(14), '12:30', 'Amélie Laurent', 2250, { cat: 'transfer', type: 'transfer', person: 'amelie', ref: 'Museum tickets' }); add(on(21), '18:04', 'Jonas Weber', -2250, { cat: 'transfer', type: 'transfer', person: 'jonas', ref: 'Birthday gift' }); }
      if (ym === '2027-01') add(on(14), '16:45', 'Fuel station Est', -5000, { cat: 'transport', type: 'card', card: '4821', place: 'Leuven', raw: 'FUEL EST 118', status: 'released' });
      if (feb) {
        add(on(26), '20:41', 'Vela Air', -34280, { cat: 'travel', type: 'card', card: '1956', acc: 'credit', place: 'Online', raw: 'VELA AIR' });
        add(on(27), '10:12', 'Nordrail', -9800, { cat: 'travel', type: 'card', card: '1956', acc: 'credit', place: 'Online', raw: 'NORDRAIL TICKETS' });
        add(on(28), '18:22', 'Nordrail', -7200, { cat: 'travel', type: 'card', card: '1956', acc: 'credit', place: 'Online', raw: 'NORDRAIL TICKETS' });
        add(on(6), '19:12', 'Jonas Weber', -3200, { cat: 'transfer', type: 'transfer', person: 'jonas', ref: 'Concert ticket' });
        add(on(24), '08:31', 'Café Merle', -640, { double: true }); add(on(24), '08:33', 'Café Merle', -640, { double: true });
      }
      // What remains of the month's total goes to shopping
      const spent = -T.slice(start).filter((t) => CATS[t.cat] && t.status === 'done').reduce((a, t) => a + t.amt, 0);
      const rest = TARGET[ym] - spent, a = Math.round(rest * 0.5), b = Math.round(rest * 0.17);
      shop(on(12), 'Maison Fil', a); shop(on(18), 'Novella', b); shop(on(Math.min(last, 24)), feb ? 'Maison Fil' : 'Volta Electronics', rest - a - b, feb ? {} : { card: '7730' });
    } else {
      const x = (d, t, name, c, o) => add(on(d), t, name, -c, o);
      x(1, '08:02', 'CityMove', 4900, { note: 'Monthly pass' });
      x(2, '18:21', 'Marché Vert', 5230); const fil = x(2, '12:48', 'Maison Fil', 7990);
      x(4, '08:40', 'Café Merle', 860); add(on(4), '21:15', 'Amélie Laurent', -1800, { cat: 'transfer', type: 'transfer', person: 'amelie', ref: 'Taxi home' });
      x(5, '19:55', 'Osteria Nove', 4600); x(5, '17:30', 'Pharmacie Lys', 2130);
      x(6, '20:20', 'Kino Palace', 2350); x(7, '11:05', 'Marché Vert', 3875);
      x(9, '13:12', 'Volta Electronics', 13000, { card: '1956', acc: 'credit' }); add(on(9), '09:00', 'Maison Fil', 3995, { refundOf: fil.id, cat: 'shopping' });
      x(10, '17:48', 'Maison Fil', 6400, { status: 'declined', reason: 'contactless' });
      x(10, '18:30', 'Marché Vert', 4710); x(11, '12:40', 'Café Merle', 1240);
      x(12, '15:22', 'Harbour Gallery', 2500, { cat: 'leisure', type: 'card', card: '4821', place: 'London, United Kingdom', raw: 'HARBOUR GALLERY SHOP', fx: ['GBP', 21.25], c: 'GB', tz: ['London', -1] });
      x(12, '09:05', 'CityMove', 820); x(13, '20:10', 'Osteria Nove', 2660); x(14, '10:30', 'Marché Vert', 4180);
      add(on(14), '22:02', 'Tomas Riva', 2450, { cat: 'transfer', type: 'transfer', person: 'tomas', ref: 'Dinner' });
      x(15, '17:15', 'Novella', 2000); x(16, '18:05', 'Marché Vert', 3440); x(16, '08:55', 'CityMove', 520);
      x(17, '12:20', 'Pharmacie Lys', 1370);
      x(18, '06:10', 'Rail Buffet', 980, { cat: 'eating', type: 'card', card: '4821', place: 'On board, Brussels to Liège', raw: 'RAIL BUFFET', paidOn: on(14) });
      x(18, '09:12', 'Café Merle', 2340, { status: 'pending' });
    }
  }
  return T.filter((t) => t.ts.slice(0, 10) <= TODAY).sort((a, b) => (a.ts < b.ts ? 1 : a.ts > b.ts ? -1 : a.id < b.id ? 1 : -1));
}

const card = (id, name, last4, exp, o = {}) => ({ id, name, last4, exp, frozen: false, status: 'active', pin: '5038', cvc: '417', num: `4000 1234 5678 ${last4}`, sw: { online: true, contactless: true, cash: true, strip: false }, regions: { Europe: true, 'North America': false, 'South America': false, Asia: false, Africa: false, Oceania: false }, gambling: false, ...o });

// The savings account, opened on 10 September 2025: €200.00 on the 28th, a larger amount in June, some money out for the summer, and interest
// on the last day of the month. 2026 adds up to the €187.40 of the yearly document, and the last day to today's €12,400.00
const savingsLog = () => {
  const L = [], add = (ts, name, amt) => L.push({ id: 'sv' + L.length, ts, name, amt }), once = { '2025-09-10': ['From Banque Horizon', 583520], '2026-06-19': ['From main account', 360000], '2026-07-10': ['To main account', -90000] };
  for (let bal = 0, k = 2025 * 12 + 8; k < 2026 * 12 + 8; k++) {
    const ym = `${Math.floor(k / 12)}-${String((k % 12) + 1).padStart(2, '0')}`, n = lastDay(+ym.slice(0, 4), +ym.slice(5)); let sum = 0;
    for (let d = 1; d <= n; d++) { const on = `${ym}-${String(d).padStart(2, '0')}`; if (once[on]) { add(`${on}T10:12`, ...once[on]); bal += once[on][1]; } if (d === 28) { add(`${on}T06:00`, 'From main account', 20000); bal += 20000; } sum += bal; }
    const i = Math.round((sum * 0.02) / 365); add(`${ym}-${n}T23:00`, 'Interest, before tax', i); bal += i;
  }
  L.reverse(); let bal = 1240000; const late = [];
  for (const ym of ['2027-02', '2027-01', '2026-12', '2026-11', '2026-10', '2026-09']) { const n = lastDay(+ym.slice(0, 4), +ym.slice(5)), before = bal - 20000, i = Math.round((before / (1 + (0.02 * n) / 365)) * ((0.02 * n) / 365)); late.push({ id: `sv-${ym}i`, ts: `${ym}-${n}T23:00`, name: 'Interest, before tax', amt: i }, { id: `sv-${ym}`, ts: `${ym}-28T06:00`, name: 'From main account', amt: 20000 }); bal = before - i; }
  return [...late, ...L];
};
// Investments (SDD pages 3 and 6): €1,800.00 on 10 March 2026, then €100.00 on the 5th of 12 months. The ups and downs of each month add up to €208.00
const MOVES = [-1240, 2130, 2890, -3460, 4120, 1780, -5210, 3840, 4670, 2250, 6130, -860, 3760];
const ymAt = (i) => { const k = 2026 * 12 + 2 + i; return `${Math.floor(k / 12)}-${String((k % 12) + 1).padStart(2, '0')}`; };
const noInvest = () => ({ own: {}, log: [], moves: [], px: {}, orders: [], coming: [], plan: null, profile: null, facts: null, tests: [], test: null, know: {}, read: {}, follow: [], lessons: [], practice: null, rec: null, transfers: [] });
const ninaInvest = () => ({ ...noInvest(), own: { shares: { val: 215000, cost: 198000 }, bonds: { val: 105800, cost: 102000 } }, plan: { amt: 10000, day: 5, mix: { shares: 65, bonds: 35 }, on: true }, read: { shares: 1, bonds: 1 },
  log: MOVES.map((_, i) => (i ? { id: 'iv' + i, ts: `${ymAt(i)}-05T06:00`, name: 'Monthly plan', amt: 10000, plan: true } : { id: 'iv0', ts: '2026-03-10T10:20', name: 'First investment', amt: 180000 })).reverse(), moves: MOVES.map((amt, i) => ({ ts: `${ymAt(i)}-18`, amt, change: true })) });
// Cashback on two offers Nina switched on in February (SDD page 7: REWA)
const cashNina = () => ({ on: true, to: 'main', mine: ['nordrail', 'kino'], log: [
  { id: 'cb3', offer: 'kino', shop: 'Kino Palace', buy: 2350, amt: 118, date: '2027-03-06', st: 'wait' }, { id: 'cb2', offer: 'nordrail', shop: 'Nordrail', buy: 7200, amt: 144, date: '2027-02-28', st: 'ok' }, { id: 'cb1', offer: 'nordrail', shop: 'Nordrail', buy: 9800, amt: 196, date: '2027-02-27', st: 'ok' }] });
const base = () => ({ invest: noInvest(), loan: null, loans: [], offer: null, credit: null, over: { on: false, limit: 50000, told: '', since: null, days: 0 }, reviews: {}, wait: {}, mortgage: null, cover: [], claims: [], draft: null, cash: { on: true, to: 'main', mine: [], log: [] },
  people: [], scheduled: [], held: [], requests: [], links: [], group: null, mandates: [], cards: [], disputes: [], notifs: [], budgets: {}, customCats: {}, shopRules: {}, monthStart: 'first', limitChanges: [], limits: { transfer: 500000, card: 250000, cash: 50000, contactless: 5000, fresh: 100000 },
  cur: {}, fx: {}, pots: [], save: { bal: 0, rate: 2, log: [], open: false }, fixed: [], trips: [], sims: [], wires: [], autos: [], rateAlerts: [], roundFloor: 5000, joint: { split: 'half', mine: 50, dual: false, alerts: { in: true, out: false, big: true } }, invite: null, approvals: [], young: null, banks: [], fxSent: 0,
  hidden: false, homeOrder: ['attention', 'latest', 'spending'], homeHide: [], alerts: { in: 'app', out: 'app', bills: 'app', tips: 'off', min: 0, preview: false }, consent: { marketing: false, stats: false }, trustedPerson: null, street: false, biometrics: true, passcodeSet: true,
  devices: [{ id: 'this', name: 'This phone', where: 'Brussels', last: 'Now' }], docs: [], complaints: [], reports: [], quick: { sum: 0, n: 0 }, situations: {}, chat: [], frozenAll: null, life: [], recovered: false,
});

export function makeNina() {
  const S = base();
  return Object.assign(S, {
    id: 'nina', first: 'Nina', initials: 'NK', photo: false, since: 'September 2025', number: 'PL-204-618',
    details: { name: 'Nina Keller', birth: '9 June 1988', email: 'nina.keller@example.com', phone: '+32 ••• •• 62 35', address: 'Example Street 12, 1000 Brussels, Belgium', tax: 'Belgium', cc: 'BE', doc: 'Identity card, valid until 14 February 2031', preferred: 'Nina' }, waiting: {},
    accounts: { main: { id: 'main', name: 'Main account', holder: 'Nina Keller', iban: 'BE71096123456769', bal: 328416 }, shared: { id: 'shared', name: 'Shared account', holder: 'Nina Keller and Tomas Riva', iban: 'BE68539007547034', bal: 114650, with: 'Tomas' } },
    cur: { GBP: { bal: 41225, log: [{ id: 'c1', ts: '2027-03-16T11:42', name: 'Priya Nair', amt: 41225, ref: 'Your part of the cottage, returned' }] }, USD: { bal: 15400, log: [{ id: 'c2', ts: '2027-02-09T16:05', name: 'Hudson Craft Museum', amt: 15400, ref: 'Online talk in January' }] } },
    pots: [
      { id: 'safety', name: 'Safety money', pic: 'safe', bal: 620000, goal: 900000, by: '' }, { id: 'lisbon', name: 'Lisbon trip', pic: 'trip', bal: 84000, goal: 150000, by: '2027-07-01' }, { id: 'laptop', name: 'New laptop', pic: 'tech', bal: 31000, goal: 120000, by: '' },
    ].map((p) => ({ ...p, log: [] })),
    save: { bal: 1240000, rate: 2, open: true, log: savingsLog() }, fixed: [{ id: 'fixed1', amt: 500000, m: 12, rate: 2.6, start: '2026-09-15', end: '2027-09-15', after: 'back' }],
    trips: [{ id: 'london', c: 'GB', from: '2027-03-12', to: '2027-03-12' }, { id: 'bath', c: 'GB', from: '2026-10-16', to: '2026-10-18' }],
    invest: ninaInvest(), basics: { home: 95000, living: 52000 }, loan: { id: 'loan', ref: 's-loan', name: 'Personal loan', amt: 600000, bal: 474924, rate: 5.4, pay: 18090, n: 28, of: 36, made: 8, day: 5, on: '2026-07-06' },
    credit: { limit: 300000, used: 64280, pay: 'full', some: 10000, k: 0, since: '2026-11-16', log: [], plans: [], bills: [] }, cover: [{ id: 'phone', k: 'phone', price: 690, opts: ['theft'], from: '2025-10-22', renew: '2027-10-22' }], cash: cashNina(),
    txs: makeHistory(), people: PEOPLE.map((p) => ({ ...p })), payday: '2027-03-25', salary: 294000,
    cards: [card('debit', 'Debit card', '4821', '09/29', { main: true }), card('online', 'Online debit card', '7730', '02/28', { virtual: true, cvc: '902', sw: { online: true, contactless: false, cash: false, strip: false } }), card('credit', 'Credit card', '1956', '11/30', { credit: true, pin: '7264', cvc: '583', sw: { online: true, contactless: true, cash: false, strip: false } })],
    budgets: { groceries: 35000, shopping: 20000, eating: 18000, transport: 9000, leisure: 12000 },
    mandates: [
      { id: 'gym', name: 'Atelier Gym', amt: 3490, day: 20, acc: 'main', sub: true, last: '2027-02-22', since: 'September 2025', iban: 'BE43068999999501' }, { id: 'lumo', name: 'Lumo Mobile', amt: 1900, day: 21, acc: 'main', sub: true, last: '2027-02-22', since: 'September 2025' },
      { id: 'ins', name: 'Phone insurance', amt: 690, day: 22, acc: 'main', sub: true, last: '2027-02-22', since: 'October 2025' }, { id: 'tonal', name: 'Tonal Music', amt: 1099, was: 999, day: 23, acc: 'main', sub: true, last: '2027-02-23', since: 'November 2025' },
      { id: 'energy', name: 'Energy', amt: 12800, day: 8, acc: 'shared', last: '2027-03-08', since: 'October 2025' }, { id: 'net', name: 'Internet', amt: 4500, day: 12, acc: 'shared', last: '2027-03-12', since: 'October 2025' },
    ],
    scheduled: [
      { id: 's-shared', to: 'Shared account', own: 'shared', amt: 95000, from: 'main', freq: 'month', day: 1, next: '2027-04-01', msg: 'Home costs' }, { id: 's-save', to: 'Savings', amt: 20000, from: 'main', freq: 'month', day: 28, next: '2027-03-28', fixed: 'This money goes to your own savings.' },
      { id: 's-loan', to: 'Loan payment', amt: 18090, from: 'main', freq: 'month', day: 5, next: '2027-04-05', lock: "This payment is part of your loan contract, so it can't be stopped here." }, { id: 's-inv', to: 'Investment plan', amt: 10000, from: 'main', freq: 'month', day: 5, next: '2027-04-05', fixed: 'This is your monthly investment plan.' },
      { id: 's-rent', to: 'Rent', amt: 135000, from: 'shared', freq: 'month', day: 1, next: '2027-04-01', msg: 'Rent Example Street 12' },
    ],
    requests: [{ id: 'r-stranger', dir: 'in', who: 'K. Novak', stranger: true, amt: 4500, reason: 'Parcel delivery fee', status: 'open', date: '2027-03-17' }, { id: 'r-amelie', dir: 'out', who: 'Amélie Laurent', person: 'amelie', amt: 2300, reason: 'Osteria Nove', status: 'paid', got: 2300, date: '2027-03-08', old: true }],
    group: { name: 'Weekend in Ghent', people: ['Nina', 'Amélie', 'Jonas'], items: [{ id: 'g1', by: 'Nina', what: 'Hotel Alba', amt: 12800 }, { id: 'g2', by: 'Amélie', what: 'Dinner', amt: 7450 }, { id: 'g3', by: 'Jonas', what: 'Train snacks', amt: 1860 }], settled: [] },
    devices: [{ id: 'this', name: 'This phone', where: 'Brussels', last: 'Now' }, { id: 'tablet', name: 'Tablet', where: 'Brussels', last: 'Sunday 14 March, 20:41' }],
    notifs: [
      { id: 'n1', kind: 'bills', title: 'Three bills on Monday', text: 'Phone insurance, Atelier Gym and Lumo Mobile will take €60.80 in total.', ts: '2027-03-18T09:00', go: ['bills'], attention: true },
      { id: 'n2', kind: 'request', title: 'K. Novak asks for €45.00', text: "You don't know this person. You don't have to pay.", ts: '2027-03-17T16:20', go: ['request-in', { id: 'r-stranger' }], attention: true, ref: 'r-stranger' },
      { id: 'n3', kind: 'budget', title: '€10.05 left for Shopping', text: 'You planned €200.00 until 31 March.', ts: '2027-03-15T17:15', go: ['budget', { cat: 'shopping' }], attention: true },
      { id: 'n4', kind: 'sec', title: 'A payment was declined', text: 'Maison Fil, €64.00. It was above the €50.00 limit for contactless, so the PIN was needed.', ts: '2027-03-10T17:48', go: ['tx-declined'], read: true },
      { id: 'n5', kind: 'in', title: 'You received €24.50', text: 'From Tomas Riva: Dinner', ts: '2027-03-14T22:02', go: ['tx-name', { name: 'Tomas Riva' }], read: true }, { id: 'n6', kind: 'in', title: 'Refund of €39.95', text: 'From Maison Fil, for your purchase on Tuesday 2 March.', ts: '2027-03-09T09:00', go: ['tx-refund'], read: true },
      { id: 'n7', kind: 'card', title: '3 card payments, €35.30', text: 'Novella, CityMove and Pharmacie Lys.', ts: '2027-03-17T12:21', go: ['transactions', { acc: 'main' }], read: true, group: true }, { id: 'n8', kind: 'doc', title: 'Your February statement is ready', text: 'You can read it or download it.', ts: '2027-03-01T08:00', go: ['documents'], read: true },
    ],
    docs: [{ id: 'd1', type: 'Contract', name: 'Account contract', date: '2025-09-08' }, { id: 'd2', type: 'Contract', name: 'Card conditions', date: '2025-09-08' }, { id: 'd3', type: 'Price change', name: 'Price list 2027, nothing changes for you', date: '2026-12-01' }, { id: 'd4', type: 'Yearly summary', name: 'Summary of fees 2026: €0.00', date: '2027-01-08' }, { id: 'd5', type: 'Interest', name: 'Interest and tax 2026', date: '2027-01-08' }],
  });
}

export function makeAlex(a = {}) {
  const S = base(), name = a.name || 'Alex Martin', first = (a.first || name.split(' ')[0]).trim();
  return Object.assign(S, {
    id: 'alex', first, initials: [first, (a.last ?? 'Martin').trim()].filter(Boolean).map((x) => [...x][0]).join('').toUpperCase(), photo: false, since: 'March 2027', number: 'PL-311-902', manual: a.manual,
    details: { name, birth: a.birth || '14 May 1996', email: a.email || 'alex.martin@example.com', phone: a.phone || '+33 ••• •• 48 20', address: a.address || 'Rue Exemple 8, 69002 Lyon, France', tax: (a.taxes || ['France']).join(', '), cc: a.adr?.c || 'FR', pc: a.pc || 'FR', doc: `${a.doc || 'Identity card'}, valid until 2 May 2033`, preferred: first }, waiting: {},
    accounts: { main: { id: 'main', name: 'Main account', holder: name, iban: 'BE62510007547061', bal: 0 } }, txs: [], payday: null, simpleOffered: true,
    cards: [card('virtual', 'Virtual card', '6604', '03/30', { virtual: true, main: true, cvc: '268' })], devices: [{ id: 'this', name: 'This phone', where: 'Lyon', last: 'Now' }],
    notifs: [{ id: 'w1', kind: 'doc', title: `Welcome, ${first}`, text: 'Your account is open. Add money when you are ready.', ts: `${TODAY}T10:30`, go: ['add-money'], attention: true }],
    docs: [{ id: 'd1', type: 'Contract', name: 'Account contract', date: TODAY }],
  });
}
export const HISTORY_START = '2026-09-01';
export { addDays };
