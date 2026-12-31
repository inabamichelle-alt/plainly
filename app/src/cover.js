// Insurance, claims and cashback (SDD page 7: INSU, CLAI, REWA). All insurers, prices and shops are invented
import { S, act, addTx, notify, spending, period } from './store.js';
import { TODAY, NOW, addDays, addMonths, addWorking, uid, eur, longDay, shortDate } from './lib.js';

// price: cents a month (travel: a trip). opts: [key, name, note, change of the price, needed]
export const COVER = {
  phone: { name: 'Phone insurance', icon: 'Smartphone', price: 690, excess: 5000, most: 'Up to €900.00 a year', yes: ['Breakage, such as a cracked screen', 'Theft'], no: ['Losing it, without a theft', 'Scratches that change nothing'], words: { loss: ['4.2', 'Loss without theft is not insured.', 'If you lose the phone and nobody took it, we don\'t pay.'], scratch: ['4.3', 'Damage that affects appearance only is not insured.', 'If the phone still works as before, scratches aren\'t covered.'] }, opts: [['theft', 'Theft', 'Someone takes your phone', 210], ['new', 'A lower excess, €25.00', 'You pay less yourself after damage', 180]] },
  home: { name: 'Home insurance', icon: 'House', price: 1150, excess: 15000, most: 'Up to €30,000.00 for your things', yes: ['Fire', 'Water, such as a burst pipe', 'Theft', 'Damage to neighbors'], no: ['Damage from a lack of maintenance', 'Leaving the door open'], words: { care: ['6.1', 'Damage caused by insufficient maintenance is excluded.', 'If something broke because it wasn\'t looked after, we don\'t pay.'] }, opts: [['theft', 'Theft', 'Someone breaks in', 240], ['bike', 'Your bicycle, also outside', 'Up to €1,000.00', 190], ['value', 'More for your things, up to €50,000.00', 'If what you own is worth more', 310]] },
  travel: { name: 'Travel insurance', icon: 'Luggage', price: 980, trip: true, excess: 5000, most: 'Up to €100,000.00 for medical costs', yes: ['Medical costs abroad', 'Cancelling because of illness', 'Lost or stolen luggage'], no: ['Trips that started before you bought it', 'Cancelling because you changed your mind'], words: { late: ['3.4', 'Cover does not apply to journeys commenced before purchase.', 'If the trip had already started, it isn\'t covered.'] }, opts: [['cancel', 'Cancelling the trip', 'You are ill before you go', 320], ['bags', 'Luggage', 'Up to €1,500.00', 170]] },
  life: { name: 'Life insurance', icon: 'Heart', price: 840, excess: 0, most: 'Pays €50,000.00 to the people you choose', yes: ['A sum for the people you choose, if you die'], no: ['Health conditions you didn\'t tell us about'], words: { health: ['5.3', 'Undisclosed medical conditions void the benefit.', 'If you hide an illness, we may not pay.'] }, opts: [['more', 'Pay €100,000.00 instead', 'Twice the sum', 760]] },
  car: { name: 'Car insurance', icon: 'Car', price: 4200, quote: true, excess: 25000, most: 'No limit for people you hurt', yes: ['Damage to others', 'Damage to your own car, if you add it'], no: ['Drivers you didn\'t tell us about'], words: { driver: ['2.5', 'Undeclared drivers are not insured.', 'Tell us about everybody who drives the car.'] }, opts: [['own', 'Damage to your own car', 'Also when it was your fault', 2650]] },
};
export const START = { phone: ['theft'], home: ['theft'], travel: ['cancel', 'bags'], life: [], car: [] };
// The example prices include the parts that are on from the start; taking one off makes it cheaper at once (INSU-3)
export const priceOf = (k, opts = START[k], age = 0) => { const c = COVER[k]; return c.price + age + c.opts.reduce((a, [o, , , p]) => a + (opts.includes(o) ? (START[k].includes(o) ? 0 : p) : START[k].includes(o) ? -p : 0), 0); };
export const excessOf = (p) => (p.k === 'phone' && p.opts.includes('new') ? 2500 : COVER[p.k].excess);
export const coverOf = (k) => S().cover.find((x) => x.k === k && !x.gone);
export const active = () => S().cover.filter((x) => !x.gone);
export const buyCover = (k, opts, o = {}) => act(() => {
  const s = S(), c = COVER[k], price = priceOf(k, opts, o.age), x = { id: uid('cv'), k, price, opts, from: TODAY, renew: c.trip ? null : addMonths(TODAY, 12), fresh: true, ...o }; s.cover.push(x);
  if (c.trip) { x.renew = null; addTx({ name: c.name, amt: -price, cat: 'cover', type: 'internal' }); } else s.mandates.push({ id: 'ins-' + x.id, name: c.name, amt: price, day: 22, acc: 'main', sub: true, cover: x.id, since: 'March 2027' });
  s.docs = [{ id: uid('d'), type: 'Insurance contract', name: `${c.name}, contract`, date: TODAY, lines: [`${c.name}: ${eur(price)} ${c.trip ? 'for one trip' : 'a month'}.`, `It covers: ${yesNo(k, opts).yes.join('; ').toLowerCase()}.`, `It doesn't cover: ${yesNo(k, opts).no.join('; ').toLowerCase()}.`, 'You can cancel within 14 days, at no cost.'] }, ...s.docs]; return x;
});
export const mandateOf = (x) => S().mandates.find((b) => b.cover === x.id || (x.id === 'phone' && b.id === 'ins'));
export const inDays = (x) => x.from >= addDays(TODAY, -14);
// Within 14 days everything comes back. Later the cover ends with the month already paid (INSU-5)
export const endCover = (x) => act(() => { const s = S(), b = mandateOf(x), early = inDays(x), c = COVER[x.k]; if (b) b.gone = true; if (early) { x.gone = true; if (c.trip) addTx({ name: c.name, amt: x.price, cat: 'cover', type: 'internal', ref: 'Cancelled within 14 days' }); } else x.ends = '2027-03-21'; s.docs = [{ id: uid('d'), type: 'Insurance ended', name: `${c.name}, end of contract`, date: TODAY, lines: [early ? 'You cancelled within 14 days. Nothing to pay.' : `Your cover ends on ${longDay(x.ends, true)}.`, 'No more payments will be taken.'] }, ...s.docs]; });
// INSU-2: four questions, and "You may not need this" is a real answer
export const NEEDS = [['Do you rent or own your home?', ['I rent', 'I own it', 'I live with family']], ['Does someone depend on your income?', ['Yes', 'No']], ['Will you travel outside your country this year?', ['Yes, abroad', 'No']], ['Do you have a car?', ['Yes', 'No']]];
export const needsOf = (a) => [
  ['home', a[0] < 2, a[0] === 0 ? 'Many rental contracts ask for it. It also pays for damage to your neighbors.' : a[0] === 1 ? 'Repairs after a fire or water damage can cost more than most people have.' : 'You may not need this. Ask if your family\'s insurance includes you.'],
  ['life', a[1] === 0, a[1] === 0 ? 'It helps the people who depend on your income.' : 'You may not need this. Nobody depends on your income.'],
  ['travel', a[2] === 0, a[2] === 0 ? 'It pays for doctors abroad. Check first if you already have cover through work or a card.' : 'You may not need this.'],
  ['car', a[3] === 0, a[3] === 0 ? 'The law requires cover for damage to others.' : 'You don\'t need this.'],
];

// ---------- Claims ----------
export const EVENTS = { phone: [['broke', 'It broke or got wet'], ['stolen', 'It was stolen'], ['loss', 'I lost it'], ['scratch', 'It has scratches']], home: [['water', 'Water damage'], ['fire', 'Fire or smoke'], ['theft', 'Something was stolen'], ['neigh', 'I damaged something of a neighbor'], ['care', 'Something old wore out']], travel: [['ill', 'I got ill or hurt'], ['cancel', 'I had to cancel'], ['bags', 'My luggage is gone'], ['late', 'It happened on a trip that had already started']], life: [['death', 'Someone died']], car: [['crash', 'An accident'], ['own', 'My own car is damaged'], ['driver', 'Someone else was driving']] };
export const PROOFS = [['card', 'A card payment', 'We find it in your history'], ['receipt', 'A receipt'], ['photo', 'A photo of it'], ['box', 'The number on the box']];
export const STEPS = ['Received', 'Being checked', 'Decision', 'Paid'];
export const sendClaim = (d) => act(() => { const s = S(), x = { id: uid('cm'), ref: 'CLM-' + uid('').slice(-5).toUpperCase(), ...d, st: 1, dates: [TODAY], sent: TODAY }; s.claims = [x, ...s.claims]; s.draft = null; return x; });
// What each option adds to the cover. Without the option, that part isn't covered
export const PART = { theft: 'Theft', cancel: 'Cancelling because of illness', bags: 'Lost or stolen luggage', own: 'Damage to your own car, if you add it' };
export const yesNo = (k, opts) => { const off = COVER[k].opts.map((o) => o[0]).filter((o) => PART[o] && !opts.includes(o)).map((o) => PART[o]); return { yes: COVER[k].yes.filter((x) => !off.includes(x)), no: [...off.map((x) => `${x.replace(', if you add it', '')}, because you didn't add it`), ...COVER[k].no] }; };
const NEED = { stolen: 'theft', theft: 'theft', cancel: 'cancel', bags: 'bags', own: 'own' };
export const wordsFor = (k, what, opts) => COVER[k].words[what] || (NEED[what] && !opts.includes(NEED[what]) && COVER[k].opts.some((o) => o[0] === NEED[what]) ? ['1.2', 'Only the options listed in your summary are insured.', `You didn't add this part: ${COVER[k].opts.find((o) => o[0] === NEED[what])[1].toLowerCase()}.`] : null);
export const wordsOf = (x) => wordsFor(x.k, x.what, coverOf(x.k)?.opts || START[x.k]);
export const decide = (x, how) => act(() => {
  const e = excessOf(S().cover.find((y) => y.k === x.k) || { k: x.k, opts: [] }), day = addWorking(TODAY, 5); x.st = 3; x.dates = [TODAY, addWorking(TODAY, 1), day]; x.how = how;
  x.lines = how === 'part' ? [['Repair or new one', x.amt], ['Older than one year, 20% less', -Math.round(x.amt * 0.2)], ['Excess, the part you pay', -e]] : [['Repair or new one', x.amt], ['Excess, the part you pay', -e]]; x.pay = how === 'no' ? 0 : Math.max(0, x.lines.reduce((a, l) => a + l[1], 0));
  notify({ kind: 'cover', title: how === 'no' ? 'We can\'t pay this claim' : `Your claim is accepted: ${eur(x.pay)}`, text: how === 'no' ? 'See the exact line of the contract, and how to challenge it.' : 'See how we worked it out.', go: ['claim', { id: x.id }], attention: true, ref: x.id, action: 'See the decision' });
});
export const payClaim = (x) => act(() => { x.st = 4; x.dates = [...x.dates, addWorking(TODAY, 6)]; addTx({ name: 'Insurance claim', amt: x.pay, cat: 'cover', type: 'internal', ref: x.ref }); notify({ kind: 'in', title: `${eur(x.pay)} from your insurance`, text: `Claim ${x.ref} is paid.`, go: ['claim', { id: x.id }] }); });

// ---------- Cashback ----------
export const OFFERS = [
  { id: 'nordrail', shop: 'Nordrail', what: 'Train tickets', pct: 2, end: '2027-05-31', cat: 'travel', icon: 'TramFront' }, { id: 'kino', shop: 'Kino Palace', what: 'Cinema', pct: 5, end: '2027-04-11', cat: 'leisure', icon: 'Ticket' },
  { id: 'osteria', shop: 'Osteria Nove', what: 'Restaurant', pct: 3, end: '2027-04-30', cat: 'eating', icon: 'Utensils' }, { id: 'vela', shop: 'Vela Air', what: 'Flights', pct: 1, end: '2027-06-30', cat: 'travel', icon: 'Plane' },
  { id: 'novella', shop: 'Novella', what: 'Books', pct: 4, end: '2027-04-30', cat: 'shopping', icon: 'BookOpen' }, { id: 'fil', shop: 'Maison Fil', what: 'Clothes', pct: 6, end: '2027-03-31', cat: 'shopping', icon: 'ShoppingBag' },
];
// An offer isn't promoted when little of the budget for its category is left (REWA-E4)
export const tight = (o) => { const b = S().budgets[o.cat]; return b ? b - (spending(period().from).by[o.cat] || 0) < b * 0.15 : false; };
export const backSum = (st) => S().cash.log.filter((x) => x.st === st).reduce((a, x) => a + x.amt, 0);
export { NOW, shortDate };
