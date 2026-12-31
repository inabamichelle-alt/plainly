import { useLayoutEffect, useState } from 'preact/hooks';
import { makeNina, makeAlex, CATS, OTHER_CATS, VERSION, LIMITS, RATES } from './data.js';
import { cardDue, watchOver } from './credit.js';
import { TODAY, NOW, eur, uid, addDays, addMonths, nextWorking, day, longDay, diffDays, plain } from './lib.js';

const KEY = 'plainly';
export const freshPrefs = () => ({ size: 1, simple: false, contrast: false, calm: false, dyslexia: false });
const fresh = () => ({ v: VERSION, entered: false, active: 'nina', signed: false, nina: makeNina(), alex: null, open: null, nav: [{ r: 'home', p: {}, f: {} }], prefs: freshPrefs(), offline: false, sign: { tries: 0, rounds: 0, until: 0 } });
export let root = fresh();
export const session = { modal: [], toast: null, other: false, idle: 0, blocked: false, note: null };
let subs = new Set(), timer, tabId = uid('tab');

export const S = () => root[root.active] || root.nina;
export const refresh = () => subs.forEach((f) => f({}));
export const useStore = () => { const [, set] = useState({}); useLayoutEffect(() => { subs.add(set); return () => subs.delete(set); }, []); };
const saveNow = () => { if (session.other) return; try { localStorage.setItem(KEY, JSON.stringify(root)); } catch { session.blocked = true; } };
const save = () => { clearTimeout(timer); timer = setTimeout(saveNow, 120); };
export const act = (fn) => { const r = fn(S(), root); save(); refresh(); return r; };

export const load = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); if (d && d.v === VERSION && d.nina) { root = d; const o = d.open; /* the phone used to be a step of its own */ if (o && o.v !== 2) { delete o.a.phone; o.step = [0, 1, 2, 2, 3][o.step] ?? 4; o.sub = ''; o.edit = false; } o && (o.v = 2); } else session.note = 'The prototype was updated, so it started fresh.'; }
  } catch { session.blocked = true; }
  addEventListener('pagehide', saveNow);
  try {
    // The newest tab wins; the older one offers to refresh (PRO-E3)
    const ch = new BroadcastChannel('plainly');
    ch.onmessage = (e) => { if (e.data !== tabId) { saveNow(); session.other = true; refresh(); } };
    ch.postMessage(tabId);
  } catch { /* not supported */ }
};
export const resetAll = (keepEntered) => { const prefs = root.prefs; root = fresh(); root.prefs = keepEntered ? prefs : freshPrefs(); root.entered = !!keepEntered; root.signed = !!keepEntered; session.modal = []; session.note = null; saveNow(); refresh(); };

// ---------- Moving around ----------
let depth = 0, waiting = false, routes = {}; try { depth = history.state?.d || 0; } catch { /* sandboxed */ }
export const setRoutes = (r) => { routes = r; };
const push = () => { try { history.pushState({ d: depth + 1 }, ''); depth++; } catch { /* sandboxed */ } };
const TABS = ['home', 'payments', 'cards', 'grow', 'ask'];
// Reads out the new screen's title, unless the person has already pressed something on it: then the focus stays with them
let presses = 0;
for (const e of ['keydown', 'pointerdown']) addEventListener(e, () => { presses++; }, true);
export const scrollTop = () => { const at = presses; setTimeout(() => { const m = document.getElementById('main'); if (!m) return; m.scrollTop = 0; if (presses === at) m.querySelector('h1')?.focus({ preventScroll: true }); else if (m.contains(document.activeElement)) document.activeElement.scrollIntoView({ block: 'nearest' }); }, 0); };
export const top = () => root.nav[root.nav.length - 1];
export const go = (r, p = {}) => {
  session.modal = [];
  if (!routes[r]) { root.nav = [{ r: 'home', p: {}, f: {} }]; toast("We couldn't find that page."); save(); refresh(); return; }
  if (r === 'ask' && top().r !== 'ask') p = { from: top().r, ...p };
  if (TABS.includes(r)) root.nav = r === 'home' ? [{ r, p, f: {} }] : [{ r: 'home', p: {}, f: {} }, { r, p, f: {} }];
  else root.nav = [...root.nav, { r, p, f: {} }];
  push(); save(); refresh(); scrollTop();
};
export const helpGo = (p = {}) => { const from = top().r; root.nav = [...root.nav, { r: 'ask', p: { from, pushed: true, ...p }, f: {} }]; push(); save(); refresh(); scrollTop(); };
export const swap = (r, p = {}) => { root.nav = [...root.nav.slice(0, -1), { r, p, f: {} }]; save(); refresh(); scrollTop(); };
// Back goes one step back inside a task; a task opened halfway (for example with a person already chosen) is left instead
const inTask = (t) => t.f.step > 0 && t.f.prev?.length > 0 && !t.f.done && !t.f.noBack;
const popNow = () => { if (session.modal.length) { closeModal(); return; } const t = top(); if (inTask(t)) { t.f = { ...t.f, step: t.f.prev[t.f.prev.length - 1], prev: t.f.prev.slice(0, -1) }; } else if (root.nav.length > 1) root.nav = root.nav.slice(0, -1); save(); refresh(); scrollTop(); };
export const back = () => {
  const t = top(), leaving = !inTask(t);
  const run = () => { popNow(); if (depth > 0) { depth--; waiting = true; try { history.back(); } catch { waiting = false; } } };
  if (leaving && t.f.dirty && !t.f.done) ask({ title: 'Leave without finishing?', text: 'What you typed here will be lost.', ok: 'Leave', cancel: 'Stay here', danger: true }).then((y) => y && run());
  else run();
};
export const leave = (n = 1) => { root.nav = root.nav.length > n ? root.nav.slice(0, -n) : [{ r: 'home', p: {}, f: {} }]; save(); refresh(); scrollTop(); };
// Every history entry knows its depth. The answer to our own history.back() can come late on a slow phone, and must not go back twice
addEventListener('popstate', (e) => { const d = e.state?.d || 0; if (d >= depth) { if (d === depth) waiting = false; else if (!waiting) depth = d; return; } depth = d; waiting = false; if (root.signed || root.open?.on) popNow(); });
// A form that survives a reload: its values live in the navigation entry (PRO-E2)
export const useF = (init) => {
  const t = top();
  for (const k in init) if (!(k in t.f)) t.f[k] = init[k];
  return new Proxy(t.f, { get: (o, k) => (k === 'set' ? (x, scroll) => { const n = { ...t.f, ...x }; if ('step' in x && x.step !== t.f.step) { n.prev = [...(t.f.prev || []), t.f.step]; if (x.replace) n.prev = t.f.prev; scroll = true; } t.f = n; save(); refresh(); if (scroll) scrollTop(); } : t.f[k]) });
};

// ---------- Dialogs and short notes ----------
let toastTimer;
export const toast = (msg) => { session.toast = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => { session.toast = null; refresh(); }, 5000); refresh(); };
let lastFocus;
export const openModal = (m) => new Promise((res) => { if (!session.modal.length) lastFocus = document.activeElement; session.modal = [...session.modal, { ...m, res }]; refresh(); });
export const closeModal = (v = false) => { const m = session.modal[session.modal.length - 1]; if (!m) return; session.modal = session.modal.slice(0, -1); refresh(); m.res(v); if (!session.modal.length) { const at = presses; setTimeout(() => presses === at && lastFocus?.isConnected && lastFocus.focus?.({ preventScroll: true }), 0); } };
export const ask = (o) => openModal({ kind: 'ask', ...o });
export const confirmYou = (what) => openModal({ kind: 'level2', what });
export const offlineStop = () => { if (!root.offline) return false; ask({ title: 'You are offline', text: 'Money can only move with an internet connection. Nothing was sent. Your details are kept.', ok: 'Turn the internet back on', cancel: 'Close' }).then((y) => y && act((s, r) => { r.offline = false; toast('You are back online.'); })); return true; };
export const copy = async (text, what) => { try { await navigator.clipboard.writeText(text); toast(`${what} copied.`); } catch { ask({ title: what, text: 'Your browser didn\'t allow copying. Select the text below instead.', select: text, ok: 'Close' }); } };

// ---------- What the numbers mean ----------
export const m = (c, sign) => (S().hidden ? '€••••' : eur(c, sign));
export const unit = (c) => 10 ** (RATES[c]?.[6] ?? 2);
export const rateOf = (c) => (c === 'EUR' ? 1 : S().fx?.[c] ?? RATES[c][1]);
export const cash = (c, n, sign) => { const d = RATES[c]?.[6] ?? 2, a = (c === 'EUR' ? '€' : RATES[c][0]) + (Math.abs(n) / 10 ** d).toLocaleString('en-IE', { minimumFractionDigits: d, maximumFractionDigits: d }); return n < 0 ? '−' + a : sign && n > 0 ? '+' + a : a; };
export const mc = (c, n, sign) => (S().hidden ? (c === 'EUR' ? '€' : RATES[c][0]) + '••••' : cash(c, n, sign));
export const inEur = (c, n) => Math.round((n / unit(c) / rateOf(c)) * 100);
export const hid = (t) => (S().hidden ? String(t).replace(/(€|£|\$|¥|CHF |PLN |SEK )\d[\d,]*(\.\d+)?/g, '$1••••') : t); // hides amounts inside sentences too
export const catInfo = (c) => { const s = S(); return s.customCats[c] || CATS[c] || OTHER_CATS[c] || ['Other', 'Circle']; };
export const isSpendCat = (c) => !!(CATS[c] || S().customCats[c]);
export const allSpendCats = () => ({ ...CATS, ...S().customCats });
export const counts = (t) => t.acc !== 'shared' && isSpendCat(t.cat) && (t.status === 'done' || t.status === 'pending') && !t.excluded;
// Only Nina's part counts when a purchase was split (BUDG-E7)
export const ownPart = (t) => -t.amt - (t.split ? t.split.parts.filter((p) => !p.me && p.status !== 'declined').reduce((a, p) => a + p.amt, 0) : 0);
export const spendParts = (t) => (t.parts ? t.parts.map((p) => [p.cat, p.amt]) : [[t.cat, ownPart(t)]]);
export const spending = (from, to = TODAY) => {
  const by = {}; let total = 0; const items = [];
  for (const t of S().txs) { const d = t.ts.slice(0, 10); if (d < from || d > to || !counts(t)) continue; items.push(t); for (const [c, a] of spendParts(t)) { by[c] = (by[c] || 0) + a; total += a; } }
  return { total, by, items };
};
export const period = () => { const s = S(); return s.monthStart === 'payday' && s.payday ? { from: s.paid ? TODAY : '2027-02-26', to: addDays(s.payday, -1), label: 'since payday' } : { from: '2027-03-01', to: '2027-03-31', label: 'in March' }; };
export const prevPeriod = () => (S().monthStart === 'payday' ? { from: '2027-01-27', to: addDays('2027-01-27', diffDays(period().from, TODAY)) } : { from: '2027-02-01', to: '2027-02-18' });
// Everything at Plainly, then everything at other banks (SDD page 3, LINK-2). A child's money is never part of it
const add = (l, f) => l.reduce((x, y) => x + f(y), 0);
export const fxTotal = () => add(Object.entries(S().cur), ([c, x]) => inEur(c, x.bal));
export const potsTotal = () => add(S().pots, (p) => p.bal - (p.theirs || 0)); // what an invited person added is theirs (POTS-E6)
export const savedTotal = () => S().save.bal + add(S().fixed, (f) => f.amt);
// Investments: what is owned, orders that still wait, and money from a sale that is on its way
export const investedNow = () => add(Object.values(S().invest.own), (x) => x.val);
export const investWait = () => add(S().invest.orders.filter((o) => o.side === 'buy' && !o.inner && ['new', 'doing'].includes(o.st)), (o) => o.amt);
export const investComing = () => add(S().invest.coming, (x) => x.amt);
export const investTotal = () => investedNow() + investWait() + investComing();
export const here = () => investTotal() + add(Object.values(S().accounts).filter((a) => !a.broken), (a) => a.bal) + fxTotal() + potsTotal() + savedTotal();
export const elsewhere = () => add(S().banks.filter((b) => !b.ended), (b) => add(b.accs, (a) => a.bal));
export const total = () => here() + elsewhere();
export const accName = (id) => { const s = S(); return s.accounts[id]?.name || (id === 'credit' ? 'Credit card' : id === 'cur' ? 'Other currencies' : s.pots.find((p) => p.id === id)?.name || (id === 'save' ? 'Savings account' : id === 'shared' ? 'Shared account, closed' : 'Closed pot')); };
export const upcoming = (days = 30, until) => { // bills paid from a pot carry the pot's id, so they don't count against the main account
  const s = S(), end = until ? addDays(until, -1) : addDays(TODAY, days), out = [];
  for (const b of s.mandates) { if (b.gone) continue; let due = `2027-03-${String(b.day).padStart(2, '0')}`; for (let i = 0; i < 14; i++, due = addMonths(due, 1, b.day)) { const date = nextWorking(due); if (date > TODAY && date <= end && !(b.paidEarly === due)) out.push({ id: b.id + due, kind: 'dd', ref: b.id, name: b.name, amt: i < 2 && b.nextAmt && due === (b.nextDue || due) ? b.nextAmt : b.amt, date, due, acc: b.pot && s.pots.some((p) => p.id === b.pot) ? b.pot : b.acc, blocked: b.blocked || (b.max && b.amt > b.max) }); } }
  for (const p of s.scheduled) { let d = p.next, n = 0; while (d <= end && n < 60 && (!p.end || d <= p.end)) { if (d > TODAY) out.push({ id: p.id + d, kind: 'planned', ref: p.id, name: p.to, amt: p.amt, date: d, due: d, acc: p.from }); if (p.freq === 'once') break; d = nextRepeat(d, p); n++; } }
  for (const x of cardDue()) if (x.date > TODAY && x.date <= end) out.push({ id: 'credit' + x.date, kind: 'credit', ref: 'credit', name: 'Credit card bill', amt: x.amt, date: x.date, due: x.date, acc: 'main' });
  return out.sort((a, b) => (a.date + a.kind < b.date + b.kind ? -1 : 1));
};
export const nextRepeat = (d, p) => (p.freq === 'week' ? addDays(d, 7) : addMonths(d, p.freq === 'year' ? 12 : 1, p.day || +d.slice(8, 10)));
export const afterBills = () => { const s = S(), bills = upcoming(30, s.payday || addDays(TODAY, 31)).filter((b) => b.acc === 'main' && !b.blocked), sum = bills.reduce((a, b) => a + b.amt, 0); return { bills, sum, left: s.accounts.main.bal - sum, payday: s.payday }; };
const real = (t) => t.status !== 'declined' && t.status !== 'released' && t.status !== 'refused';
export const sentToday = () => S().txs.filter((t) => t.out && t.ts.startsWith(TODAY) && real(t)).reduce((a, t) => a - t.amt, 0) + (S().fxSent || 0);
export const cardToday = () => S().txs.filter((t) => t.type === 'card' && t.ts.startsWith(TODAY) && real(t) && t.amt < 0 && !t.paidOn).reduce((a, t) => a - t.amt, 0);
export const transferLimit = () => { const s = S(); return s.street ? Math.min(20000, s.limits.transfer) : s.limits.transfer; };
export const applyLimits = () => act((s) => { for (const c of s.limitChanges) s.limits[c.k] = c.val; s.limitChanges = []; });
export const statement = (acc, from, to) => {
  let close = S().accounts[acc].bal; const items = [];
  for (const t of S().txs) { if (t.acc !== acc || !real(t)) continue; const d = t.ts.slice(0, 10); if (d > to) close -= t.amt; else if (d >= from) items.push(t); }
  const inn = items.filter((t) => t.amt > 0).reduce((a, t) => a + t.amt, 0), out = items.filter((t) => t.amt < 0).reduce((a, t) => a + t.amt, 0);
  return { items: items.reverse(), inn, out, close, open: close - inn - out };
};
export const matchTx = (t, q) => { const s = plain(q.trim()); if (!s) return true; const num = s.replace(/[€\s]/g, '').replace(',', '.'); return plain([t.name, t.raw, t.note, t.ref, (t.tags || []).join(' '), catInfo(t.cat)[0], t.place].filter(Boolean).join(' ')).includes(s) || (/^\d+(\.\d*)?$/.test(num) && (Math.abs(t.amt) / 100).toFixed(2).startsWith(num)); };

// ---------- Actions that move money ----------
export const notify = (n) => { const s = S(); s.notifs = [{ id: uid('n'), ts: `${TODAY}T${NOW}`, ...n }, ...s.notifs]; if (!n.silent) toast(hid(n.title)); };
export const addTx = (t) => { const s = S(), x = { id: uid('t'), acc: 'main', ts: `${TODAY}T${NOW}`, status: 'done', at: Date.now(), ...t }; s.txs = [x, ...s.txs]; if (real(x) && x.acc === 'credit' && s.credit) s.credit.used -= x.amt; if (real(x) && s.accounts[x.acc]) { const was = s.accounts[x.acc].bal; s.accounts[x.acc].bal += x.amt; if (x.acc === 'main') watchOver(was); } if (x.type === 'card' && x.amt < 0 && x.acc === 'main' && real(x)) roundUp(x); return x; };
// Rounding up card payments into a pot (POTS-3). It pauses when little money is left (POTS-E2)
const roundUp = (t) => {
  const s = S(), p = s.pots.find((y) => y.round), up = (100 - (-t.amt % 100)) % 100; if (!p || !up) return;
  if (s.accounts.main.bal - up < s.roundFloor) { if (!p.paused) { p.paused = true; notify({ kind: 'save', silent: true, title: 'Rounding up is paused', text: `Your main account is under ${eur(s.roundFloor)}. It starts again when there is more money.`, go: ['pot', { id: p.id }] }); } return; }
  p.paused = false; potMove(p, up, `Rounded up, ${t.name}`);
};
// Money between the main account and a pot. Plus puts money in, minus takes it out
export const potPut = (p, amt, name, by) => { p.bal += amt; if (by) p.theirs = (p.theirs || 0) + amt; p.log = [{ id: uid('l'), ts: `${TODAY}T${NOW}`, name: name || (amt > 0 ? 'From main account' : 'To main account'), amt, by }, ...p.log]; if (p.goal && p.bal >= p.goal && !p.reached) { p.reached = true; notify({ kind: 'save', title: `You reached your goal for ${p.name}`, text: `${eur(p.bal)} is ready. Spend it, keep it, or start another pot.`, go: ['pot', { id: p.id }], attention: true, ref: p.id, action: 'See your pot' }); } return p; };
export const potMove = (p, amt, name, by) => { potPut(p, amt, name, by); if (!by) addTx({ name: amt > 0 ? `To ${p.name}` : `From ${p.name}`, amt: -amt, cat: 'savings', type: 'internal', ref: name }); return p; };
// The salary arrives, and the pots that take a share of it get their part (POTS-3)
export const salaryIn = () => { const s = S(), t = addTx({ name: 'Musée du Canal', amt: s.salary, cat: 'salary', type: 'transfer', ref: 'Salary' }), put = s.pots.filter((p) => p.share); put.forEach((p) => potMove(p, Math.round((s.salary * p.share) / 100), `${p.share}% of your salary`)); return { t, put: put.reduce((a, p) => a + Math.round((s.salary * p.share) / 100), 0) }; };
export const isFresh = (p) => !!p && !p.plainly && p.addedToday;
export const sendMoney = ({ person, amt, from, msg, when, name }) => act((s) => {
  const t = addTx({ acc: from, name: person.name || name, amt: -amt, cat: 'transfer', type: 'transfer', person: person.id, ref: msg || '', out: true, status: when?.standard ? 'pending' : 'done', arrives: when?.standard });
  person.last = t.at; return t;
});
export const moveOwn = (from, to, amt) => act((s) => { const A = s.accounts; addTx({ acc: to, name: A[from].name, amt, cat: 'transfer', type: 'internal' }); return addTx({ acc: from, name: `To ${A[to].name.toLowerCase()}`, amt: -amt, cat: to === 'shared' ? 'home' : 'transfer', type: 'internal' }); });
export const replaceCard = (old, why) => {
  const s = S(); old.status = 'blocked'; old.frozen = true; old.why = why;
  const n = String(2000 + Math.floor(Math.random() * 7000));
  const v = { ...JSON.parse(JSON.stringify(old.credit ? old : s.cards.find((c) => !c.credit) || s.cards[0])), id: uid('c'), name: 'Virtual card', last4: n, num: `4000 1234 5678 ${n}`, virtual: true, main: false, status: 'active', frozen: false, why: undefined, exp: '03/28', cvc: String(110 + Math.floor(Math.random() * 800)), sw: { online: true, contactless: true, cash: false, strip: false } };
  if (old.credit) { v.name = 'Virtual credit card'; v.credit = true; v.main = false; delete v.acc; s.cards.push(v); if (!old.virtual) { const k = String(2000 + Math.floor(Math.random() * 7000)); s.cards.push({ ...JSON.parse(JSON.stringify(v)), id: uid('c'), name: 'Credit card', last4: k, num: `4000 1234 5678 ${k}`, virtual: false, status: 'ordered', exp: '03/31', delivery: 1, sw: { online: true, contactless: true, cash: false, strip: false } }); } return v; }
  v.credit = false; s.cards.push(v);
  if (!old.virtual) { const k = String(2000 + Math.floor(Math.random() * 7000)); s.cards.unshift({ ...JSON.parse(JSON.stringify(v)), id: uid('c'), name: 'Debit card', last4: k, num: `4000 1234 5678 ${k}`, virtual: false, main: true, status: 'ordered', exp: '03/31', delivery: 1, sw: { online: true, contactless: true, cash: true, strip: false } }); old.main = false; }
  return v;
};
export const emergencyOn = () => act((s) => { s.frozenAll = { cards: s.cards.map((c) => [c.id, c.frozen]), devices: s.devices, held: s.held }; s.cards.forEach((c) => { c.frozen = true; }); s.devices = s.devices.filter((d) => d.id === 'this'); notify({ kind: 'sec', title: 'Everything is stopped', text: 'Cards are frozen, outgoing payments are stopped and other devices are signed out.', go: ['emergency'], attention: true, tag: 'emergency' }); });
export const emergencyOff = () => act((s) => { const p = s.frozenAll; if (!p) return; s.cards.forEach((c) => { const o = p.cards.find((x) => x[0] === c.id); if (o) c.frozen = o[1]; }); s.devices = p.devices; s.held = p.held; s.frozenAll = null; s.notifs.forEach((n) => { if (n.tag === 'emergency') { n.done = true; n.attention = false; } }); });
export const done = (tag) => S().notifs.forEach((n) => { if (n.tag === tag || n.ref === tag) { n.done = true; n.attention = false; n.read = true; } });
export const later = (ms, fn) => { const who = root.active, st = S(); setTimeout(() => { if (root.active === who && S() === st) act(fn); }, ms); };
export const startAlex = (a) => { root.alex = makeAlex(a); root.active = 'alex'; root.known = [...new Set([...(root.known || []), 'alex'])]; root.signed = true; root.entered = true; root.nav = [{ r: 'home', p: {}, f: {} }]; save(); refresh(); };
// Signing out keeps this phone known, so the next time a passcode is enough. "Use another account" is on that page
export const signOut = () => ask({ title: 'Sign out?', text: 'Your money and settings stay as they are. You need your passcode to come back.', ok: 'Sign out', cancel: 'Stay' }).then((y) => { if (!y) return; act((x, r) => { r.signed = false; r.nav = [{ r: 'home', p: {}, f: {} }]; }); toast('You are signed out.'); scrollTop(); });
// Lets someone in, and remembers that this phone belongs to them
export const signIn = (id = root.active) => act((s, r) => { const lost = r.newPhone && r.active === id; r.newPhone = false; r.active = id; r.entered = true; r.signed = true; r.login = null; r.noFace = false; r.sign = { tries: 0, rounds: 0, until: 0 }; r.known = [...new Set([...(r.known || []), id])]; if (lost) { S().recovered = true; notify({ kind: 'sec', title: 'Is your lost phone still signed in?', text: 'Sign it out, so nobody can open Plainly on it.', go: ['devices'], attention: true, ref: 'lost', action: 'See my devices' }); } });
// One more wrong passcode. After five, a wait of 15 minutes; after that happened twice, only identity helps (SIGN-E1)
export const wrongPass = () => { const g = root.sign, n = g.tries + 1, out = n >= 5, must = out && g.rounds + 1 >= 2; act((x, r) => { r.sign = out ? { tries: 0, rounds: g.rounds + 1, until: must ? 0 : Date.now() + 9e5 } : { ...g, tries: n }; }); return { left: 5 - n, must }; };
export const enterNina = () => act((s, r) => { r.entered = true; r.active = 'nina'; r.signed = false; r.nav = [{ r: 'home', p: {}, f: {} }]; });
export { LIMITS, day, longDay };
