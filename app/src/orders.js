// Buying, selling and the monthly plan (SDD page 6, INVB). Money leaves when an order is confirmed, and comes back if the order ends without being carried out
import { S, act, notify, later } from './store.js';
import { TODAY, NOW, uid, eur, addDays, addMonths, addWorking, longDay } from './lib.js';
import { put } from './saving.js';
import { V, byId, priceOf, orderFee, held } from './investing.js';

const stamp = () => `${TODAY}T${NOW}`, FAST = () => (window.__fast ? 150 : 2600);
export const OPENS = addWorking(TODAY, 1), LIMIT_DAYS = 30;
export const orderOf = (id) => V().orders.find((o) => o.id === id);
export const open = (o) => o.st === 'new' || o.st === 'doing';
export const STATE = { new: 'Received', doing: 'Being carried out', done: 'Done', part: 'Partly done', ended: 'Ended', cancelled: 'Cancelled', stuck: 'Waiting' };
const log = (name, amt, x) => { const v = V(); v.log = [{ id: uid('iv'), ts: stamp(), name, amt, ...x }, ...v.log]; };
export const own = (id, amt, cost = amt) => { const o = V().own, x = o[id] || (o[id] = { val: 0, cost: 0 }); x.val += amt; x.cost += cost; if (x.val <= 0) delete o[id]; };

export const place = ({ prod, side, amt, from = 'main', how = 'now', limit, sim, parts, inner, all }) => act(() => {
  const p = byId(prod), fee = inner ? 0 : orderFee(p, amt), o = { id: uid('o'), prod, side, amt, fee, from, how, limit, sim, parts, inner, all, price: priceOf(prod), ts: stamp(), at: Date.now(), st: 'new', until: how === 'limit' ? addDays(TODAY, LIMIT_DAYS) : null };
  if (side === 'buy' && !inner) put(from, -(amt + fee), p.name, { cat: 'invest' });
  if (sim === 'stop') o.st = 'stuck';
  V().orders = [o, ...V().orders]; run(o); return o;
});
// An order at once moves by itself. One with its own price, or on a closed market, waits
const waits = (o) => o.st === 'stuck' || o.how === 'limit' || o.sim === 'closed';
export const run = (o) => { if (!open(o) || waits(o)) return; later(FAST(), () => { if (o.st === 'new') { o.st = 'doing'; later(FAST(), () => o.st === 'doing' && fill(o)); } }); };
// After a reload, orders that were on their way are finished
export const catchUp = () => { const l = V().orders.filter((o) => open(o) && !waits(o) && Date.now() - o.at > 9000); if (l.length) act(() => l.forEach((o) => fill(o))); };
export const fill = (o) => {
  const p = byId(o.prod), v = V(), diff = o.sim === 'price' ? (o.side === 'buy' ? 1.006 : 0.996) : 1; o.final = o.how === 'limit' ? o.limit : Math.round(o.price * diff); o.end = stamp();
  if (o.side === 'buy') {
    o.got = o.sim === 'part' ? Math.round(o.amt * 0.6) : o.amt; o.st = o.got < o.amt ? 'part' : 'done';
    own(p.id, o.got); if (o.got < o.amt && !o.inner) put(o.from, o.amt - o.got, `${p.name}, not bought`, { cat: 'invest' });
    log(p.name, o.got, { inner: o.inner });
  } else {
    const x = v.own[p.id], want = o.all ? x.val : Math.min(o.amt, x.val), sold = o.sim === 'part' ? Math.round(want * 0.6) : want, k = sold / x.val, cost = Math.round(x.cost * k);
    o.got = Math.round(sold * diff); o.st = sold < want ? 'part' : 'done'; if (o.got !== sold) v.moves.push({ ts: TODAY, amt: o.got - sold, change: true });
    o.cost = cost; o.gain = o.got - cost; own(p.id, -sold, -cost); log(p.name, -o.got, { inner: o.inner });
    if (!o.inner) { o.lands = addWorking(TODAY, 2); v.coming.push({ id: o.id, amt: o.got - o.fee, to: o.from, on: o.lands, name: p.name }); }
  }
  if (!o.inner) notify({ kind: 'invest', title: `${o.side === 'buy' ? 'Bought' : 'Sold'}: ${p.name}`, text: `${eur(o.got)}${o.st === 'part' ? `, part of the ${eur(o.amt)} you asked for` : ''}.${o.lands ? ` The money arrives by ${longDay(o.lands)}.` : ''}`, go: ['order', { id: o.id }] });
};
export const undo = (o, st, why) => { o.st = st; o.end = stamp(); if (o.side === 'buy' && !o.inner) put(o.from, o.amt + o.fee, `${byId(o.prod).name}, order ${st}`, { cat: 'invest' }); if (why) notify({ kind: 'invest', title: why, text: `${byId(o.prod).name}. ${o.side === 'buy' ? `${eur(o.amt + o.fee)} is back where it came from.` : 'Nothing was sold.'}`, go: ['order', { id: o.id }] }); };
export const land = (id) => { const v = V(), x = v.coming.find((y) => y.id === id); if (!x) return; v.coming = v.coming.filter((y) => y.id !== id); put(x.to, x.amt, `Sold: ${x.name}`, { cat: 'invest' }); const o = orderOf(id); if (o) o.landed = true; notify({ kind: 'invest', title: `${eur(x.amt)} arrived`, text: `From selling ${x.name}.`, go: ['order', { id }] }); };

// ---------- The monthly plan ----------
export const planItem = () => S().scheduled.find((x) => x.id === 's-inv');
export const planOn = () => !!(V().plan && planItem());
export const nextPlanDay = (day) => { const d = `${TODAY.slice(0, 8)}${String(day).padStart(2, '0')}`; return d > TODAY ? d : addMonths(d, 1, day); };
export const splitPlan = (amt, mix) => { const l = Object.entries(mix); let rest = amt; return l.map(([id, pc], i) => { const x = i === l.length - 1 ? rest : Math.round((amt * pc) / 100); rest -= x; return [id, x]; }); };
export const setPlan = (x) => { const s = S(), v = V(), was = v.plan; v.plan = { ...(was || {}), ...x, on: true }; s.scheduled = [...s.scheduled.filter((y) => y.id !== 's-inv'), { id: 's-inv', to: 'Investment plan', amt: v.plan.amt, from: v.plan.from || 'main', freq: 'month', day: v.plan.day, next: nextPlanDay(v.plan.day), fixed: 'This is your monthly investment plan.' }]; };
export const stopPlan = (gone) => { const s = S(); s.scheduled = s.scheduled.filter((y) => y.id !== 's-inv'); if (gone) V().plan = null; else V().plan.on = false; };
export const planDay = () => { // the day comes: it is bought, or skipped when there isn't enough money
  const v = V(), it = planItem(); if (!it) return; const day = it.next, short = S().accounts[it.from].bal < it.amt; it.next = addMonths(day, 1, it.day || v.plan.day);
  if (short) { v.plan.skipped = day; notify({ kind: 'invest', title: 'Your investment plan was skipped', text: `There wasn't enough money for ${eur(it.amt)}. There is no fee, and your investments stay as they are. Next try: ${longDay(it.next)}.`, go: ['invest-plan'], attention: true, ref: 'plan', action: 'See my plan' }); return; }
  put(it.from, -it.amt, 'Investment plan', { cat: 'invest' }); splitPlan(it.amt, v.plan.mix).forEach(([id, x]) => own(id, x)); log('Monthly plan', it.amt, { plan: true }); notify({ kind: 'invest', title: `${eur(it.amt)} invested`, text: 'Your monthly plan was carried out.', go: ['invest-history'] });
};
// Prices of everything made of shares move by a percentage (INVM-E1)
export const market = (by) => { const v = V(); let lost = 0; for (const x of held()) if (x.kind === 'shares') { const n = Math.round(x.val * (1 + by / 100)), d = n - x.val; v.own[x.id].val = n; lost += d; } for (const id of ['shares', 'resp', 'emerging', 'norrvik', 'alba', 'kestrel']) v.px[id] = Math.round(priceOf(id) * (1 + by / 100)); if (lost) v.moves.push({ ts: TODAY, amt: lost, change: true }); v.fell = { by, lost }; return lost; };

