// "See it before you decide": the next 12 months of the main account, with and without a choice. Sums only, no guesses about prices or interest
import { S, m, spending, upcoming } from './store.js';
import { TODAY, addDays, addMonths, diffDays, prevWorking, plain, parseAmount, shortDate, eur, MONTHS } from './lib.js';

const FULL = ['2026-09', '2026-10', '2026-11', '2026-12', '2027-01', '2027-02'];
export const FLOOR = 50000, PERIODS = 12;
export const floorOf = () => S().keep ?? FLOOR;
const sum = (l, f) => l.reduce((a, x) => a + f(x), 0);
const perMonth = (p) => (p.freq === 'week' ? (p.amt * 52) / 12 : p.freq === 'year' ? p.amt / 12 : p.freq === 'month' ? p.amt : 0);

// What usually comes in and goes out. `inc` and `day` are null when the account is too new to know: then the person tells us
export const habits = () => {
  const s = S(), t = s.typical || {}, known = s.txs.some((x) => x.ts < '2026-12-01');
  const billed = sum(s.mandates.filter((b) => b.acc === 'main' && b.last), (b) => b.amt);
  const inc = s.payday && s.salary ? s.salary : t.inc ?? null, use = known ? Math.max(0, Math.round(sum(FULL, (ym) => spending(ym + '-01', ym + '-31').total) / FULL.length) - billed) : t.out ?? null;
  const bills = sum(s.mandates.filter((b) => b.acc === 'main' && !b.gone && !b.blocked && !(b.pot && s.pots.some((p) => p.id === b.pot))), (b) => b.amt), plans = Math.round(sum(s.scheduled.filter((p) => p.from === 'main'), perMonth)), share = sum(s.pots.filter((p) => p.share), (p) => p.share);
  return { inc, use, bills, plans, share, known, left: inc === null || use === null ? null : Math.round(inc * (1 - share / 100)) - bills - plans - use };
};
// The day money comes in, 12 times and once more to close the last period
const paydays = () => { const first = S().payday || prevWorking(TODAY < '2027-03-25' ? '2027-03-27' : '2027-04-27'); return Array.from({ length: PERIODS + 1 }, (_, i) => (i ? prevWorking(addMonths(first.slice(0, 8) + '01', i, 27)) : first)); };
export const nextPay = () => paydays()[0];
export const firstOfNext = (n = 1) => addMonths(TODAY.slice(0, 8) + '01', n, 1);

// ---------- One choice ----------
// kind: once (pays once), month (pays every month), less (spends less every month), income (a new monthly income). amt in cents, from a date, n months if it ends
export const mineOf = (x) => (x.half ? Math.round(x.amt / 2) : x.amt);
export const lasts = (x) => (x.n ? addMonths(x.from, x.n) : null);
const active = (x, d) => d >= x.from && (!x.n || d < lasts(x));
export const dates = (x) => { const out = []; for (let i = 0; i < (x.kind === 'once' ? 1 : x.n || 40); i++) out.push(x.kind === 'once' ? x.from : addMonths(x.from, i)); return out; };

const run = (items) => {
  const s = S(), h = habits(), P = paydays(), end = addDays(P[PERIODS], -1), at = {}, add = (d, a) => { at[d < TODAY ? TODAY : d] = (at[d < TODAY ? TODAY : d] || 0) + a; };
  for (const b of upcoming(diffDays(TODAY, end))) if (b.acc === 'main' && !b.blocked) add(b.date, -b.amt);
  for (const d of P.slice(0, -1)) { const x = items.filter((y) => y.kind === 'income' && active(y, d)).pop(), inc = x ? x.amt : h.inc; add(d, Math.round(inc * (1 - h.share / 100))); }
  for (const x of items) if (x.kind !== 'income' && x.src !== 'save') for (const d of dates(x)) if (d <= end) add(d, x.kind === 'less' ? mineOf(x) : -mineOf(x));
  const out = []; let bal = s.accounts.main.bal + (at[TODAY] || 0), day = TODAY, i = 0, low = { bal, date: TODAY };
  while (day <= end) {
    if (bal < low.bal) low = { bal, date: day };
    day = addDays(day, 1);
    if (day === P[i]) { out.push({ ...low, end: bal, month: day.slice(0, 7) }); i++; if (i > PERIODS) break; low = { bal: Infinity, date: day }; }
    bal += (at[day] || 0) - (h.use * 12) / 365;
  }
  if (out.length <= PERIODS) out.push({ ...low, end: bal, month: P[PERIODS].slice(0, 7) });
  return out.slice(0, PERIODS).map((x) => ({ ...x, bal: Math.round(x.bal), end: Math.round(x.end) }));
};
const least = (l) => l.reduce((a, x) => (x.bal < a.bal ? x : a));
// The amount left over in a normal month once the choice is running
const leftWith = (items, h) => { const last = [...items].filter((x) => x.kind === 'income' && !x.n).pop(); return h.left + (last ? Math.round((last.amt - h.inc) * (1 - h.share / 100)) : 0) + sum(items.filter((x) => !x.n && (x.kind === 'month' || x.kind === 'less')), (x) => (x.kind === 'less' ? mineOf(x) : -mineOf(x))); };

export const look = (items) => {
  const h = habits(), floor = floorOf(), base = run([]), next = run(items), low = least(next), lowBase = least(base), left = leftWith(items, h), first = next.find((x) => x.bal < 0), helps = items.length > 0 && items.every((x) => x.kind === 'less' || (x.kind === 'income' && x.amt >= h.inc));
  const months = left < 0 && !first ? PERIODS + Math.floor(Math.max(0, next[PERIODS - 1].end) / -left) : null;
  const kind = helps ? 'good' : first ? (lowBase.bal < 0 ? 'already' : 'no') : low.bal < floor ? (lowBase.bal < floor && lowBase.bal - low.bal <= 0 ? 'yes' : 'tight') : left < 0 && h.left >= 0 ? 'slow' : 'yes';
  return { kind, base, next, low, lowBase, left, leftBase: h.left, first, months, floor, h };
};
// The bars show six paydays, and move along when the choice starts later
export const shown = (items) => { const P = paydays(), d = items.map((x) => x.from).sort()[0] || TODAY; let i = P.findIndex((x) => x > d); if (i < 0) i = PERIODS; return Math.min(PERIODS - 6, Math.max(0, i - 1)); };

const fits = (r) => !r.first && r.low.bal >= r.floor && (r.left >= 0 || r.leftBase < 0);
// Ways to make a choice fit. Never a loan
export const waysOut = (items, r) => {
  const s = S(), out = [], i = items.findIndex((x) => x.kind === 'once' && x.src !== 'save'), swap = (k, y) => items.map((x, j) => (j === k ? { ...x, ...y } : x));
  if (!['no', 'tight', 'slow'].includes(r.kind)) return out;
  if (i >= 0) {
    const x = items[i]; const P = paydays();
    for (const d of P.slice(0, PERIODS - 1)) { if (d <= x.from) continue; const w = swap(i, { from: d }); if (fits(look(w))) { out.push({ id: 'wait', icon: 'Calendar', name: `Wait until ${shortDate(d)}`, note: 'Right after payday, the amount fits', items: w }); break; } }
    if (!s.street && s.save.open && s.save.bal >= mineOf(x)) { const w = swap(i, { src: 'save' }); if (fits(look(w))) out.push({ id: 'save', icon: 'PiggyBank', name: 'Take it from your savings', save: s.save.bal - mineOf(x), cost: Math.round((mineOf(x) * s.save.rate) / 100), items: w }); }
    const room = Math.floor((mineOf(x) + r.low.bal - r.floor) / 1000) * 1000 * (x.half ? 2 : 1); if (room >= 2000 && fits(look(swap(i, { amt: room })))) out.push({ id: 'lower', icon: 'Minus', name: `Spend up to ${eur(room)}`, note: 'The most that fits today', items: swap(i, { amt: room }) });
  }
  const k = items.findIndex((x) => x.kind === 'month');
  if (k >= 0) { let a = 0, b = Math.floor(items[k].amt / 500); while (a < b) { const c = Math.ceil((a + b) / 2); if (fits(look(swap(k, { amt: c * 500 })))) a = c; else b = c - 1; } if (a > 0 && a * 500 < items[k].amt) out.push({ id: 'max', icon: 'Minus', name: `Up to ${eur(a * 500)} a month`, note: 'The most that fits every month', items: swap(k, { amt: a * 500 }) }); }
  // The monthly investment can be paused at any time without a fee, so it comes before any subscription
  const plan = !items.some((x) => x.kind === 'income' || x.ref === 's-inv') && s.scheduled.find((x) => x.id === 's-inv');
  if (plan) out.push({ id: 'plan', icon: 'TrendingUp', name: 'Try it without your monthly investment', note: `${eur(plan.amt)} a month stays in your account. You can pause it at any time`, items: [...items, { id: 'cutplan', ref: 's-inv', kind: 'less', name: 'Pause your investment plan', amt: plan.amt, from: firstOfNext() }] });
  const cut = !items.some((x) => x.kind === 'income') && s.mandates.filter((b) => b.sub && !b.blocked && !b.gone && b.acc === 'main' && !items.some((x) => x.ref === b.id)).sort((a, b) => b.amt - a.amt)[0];
  if (cut) out.push({ id: 'cut', icon: 'ReceiptText', name: `Try it without ${cut.name}`, note: `${eur(cut.amt)} a month less to pay`, items: [...items, { id: 'cut' + cut.id, ref: cut.id, kind: 'less', name: `Stop ${cut.name}`, amt: cut.amt, from: firstOfNext() }] });
  return out;
};

// ---------- Reading a sentence such as "a sofa for €900" ----------
const HOW = /\b(?:a|per|each|every) (year|month|week|day)\b|\b(yearly|annual(?:ly)?|monthly|weekly|daily)\b/, STOP = new Set('a an the my our i id im we to for of at and or can could should would will want like buy buying get getting have having pay paying spend spending afford what if happens happen it is this that costs cost costing worth about around with from on in by new euros euro eur per each every month monthly year yearly week weekly day daily more less please plainly money extra do does me go goes going up down now today next after payday months years start starting be there are take taking cancel stop stopping cut drop give without paying old another some just really enough account maybe think thinking had'.split(' '));
const NUM = { a: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, nine: 9, twelve: 12 };
const count = (x) => NUM[x] ?? +x;
export const read = (q) => {
  const s = S(), h = habits(), t = plain(q).replace(/[’']/g, '').replace(/\binstead of \S+/g, '').replace(/\s+/g, ' ').trim(); if (!t) return null;
  // The amount: next to a euro sign if there is one, otherwise a number that isn't a time, a percentage or a count of days
  const euro = t.match(/€ ?(\d[\d.,]*\d|\d)(k\b)?|(\d[\d.,]*\d|\d)(k)? ?(?:€|euros?\b|eur\b)/), bare = [...t.matchAll(/(\d[\d.,]*\d|\d)(k\b)?(?! ?(?:%|percent|months?\b|years?\b|weeks?\b|hours?\b|days?\b|minutes?\b|th\b|st\b|nd\b|rd\b))/g)].filter((x) => !/\bin $/.test(t.slice(0, x.index)) || +x[1] < 1900).pop();
  const got = euro || bare, raw = got ? (got[1] || got[3]) : '', a = raw ? parseAmount(raw) : {}, amt0 = a.cents ? a.cents * ((euro ? got[2] || got[4] : got[2]) ? 1000 : 1) : null;
  const pct = t.match(/(\d{1,3}) ?(?:%|percent)/), rent = /\b(rent|landlord)\b/.test(t), w = t.match(HOW), every = w && ({ y: 'year', a: 'year', m: 'month', w: 'week', d: 'day' }[(w[1] || w[2])[0]]);
  const money = /\b(rent|price|bill|insurance|energy|groceries)\b/.test(t), leave = /\b(lose|losing|lost|quit|leave|leaving|without) (my |a )?(job|work)\b|\bunemploy/.test(t), days = t.match(/\b(two|three|four|2|3|4) days( a week)?\b/);
  const income = leave || (!money && /\b(salary|earn|earned|earning|income|wages?|raise|pay rise|pay cut|pension|retire|retired|part.?time|fewer hours|less hours|parental leave|maternity|paternity|sabbatical|work less|working less|promotion|paid (more|less))\b/.test(t)) || (!money && !!days && /\bwork/.test(t));
  const mandate = s.mandates.find((b) => !b.gone && !b.blocked && plain(b.name).split(' ').some((x) => x.length > 2 && x !== 'phone' && new RegExp(`\\b${x}\\b`).test(t))), stop = /\b(cancel|stop|quit|give up|without|get rid of|end)\b/.test(t), less = stop || /\b(spend less|save on|cut|cheaper|goes down|lower|less on|reduce)\b/.test(t);
  // When it starts, and how long it lasts
  const inN = t.match(/\bin (\d{1,2}|a|one|two|three|four|five|six|nine|twelve) months?\b/), inM = MONTHS.findIndex((x) => new RegExp(`\\b(?:in|from|until|by) ${x.toLowerCase()}\\b`).test(t)), dur = t.match(/\bfor (\d{1,2}|a|one|two|three|four|five|six|nine|twelve) months?\b/), yr = t.match(/\bfor (a|one) year\b/);
  const mon = inM >= 0 ? `${inM + 1 > 3 ? 2027 : 2028}-${String(inM + 1).padStart(2, '0')}-01` : null, far = mon || (inN ? firstOfNext(Math.min(11, count(inN[1]))) : /\bnext month\b/.test(t) ? firstOfNext() : null), n = dur ? count(dur[1]) : yr ? 12 : 0;
  const words = q.replace(/[€?!.,]*\d[\d.,]*k?%?/g, ' ').replace(/[€?!,.]/g, ' ').split(/\s+/).filter(Boolean), clean = (x) => plain(x).replace(/[’']/g, '');
  let i = 0, j = words.length; while (i < j && STOP.has(clean(words[i]))) i++; while (j > i && (STOP.has(clean(words[j - 1])) || NUM[clean(words[j - 1])] || MONTHS.some((x) => x.toLowerCase() === clean(words[j - 1])))) j--;
  const nm = words.slice(i, j).join(' ').slice(0, 40), cap = (x) => (x ? x[0].toUpperCase() + x.slice(1) : '');
  if (income) {
    const back = /\b(\d|less|cut|fewer|lower|drop)\b/.test(t) && /\b(less|cut|fewer|lower|drop)\b/.test(t), up = /\b(more|raise|rise|extra|promotion)\b/.test(t), base = h.inc || 0;
    const v = leave && !amt0 ? 0 : days && !amt0 ? Math.round((base * count(days[1])) / 5) : pct && !amt0 ? Math.round(base * (1 + ((back ? -1 : 1) * +pct[1]) / 100)) : amt0 === null ? null : back ? Math.max(0, base - amt0) : up ? base + amt0 : every === 'year' ? Math.round(amt0 / 12) : amt0;
    return { kind: 'income', name: leave ? 'Without your salary' : /pension|retire/.test(t) ? 'Your pension' : v !== null && v < base ? 'A lower income' : 'A new income', amt: v, from: far || firstOfNext(), n };
  }
  const each = every === 'year' && amt0 ? Math.round(amt0 / 12) : every === 'week' && amt0 ? Math.round((amt0 * 52) / 12) : every === 'day' && amt0 ? Math.round((amt0 * 365) / 12) : amt0;
  const now = rent ? s.scheduled.find((p) => p.to === 'Rent')?.amt : mandate && /\b(up|rise|rises|increase|increases|more|expensive)\b/.test(t) ? mandate.amt : null;
  if (less && (each || mandate) && !/\bcut\b.*\bhair\b/.test(t)) return { kind: 'less', name: mandate && stop ? `Stop ${mandate.name}` : cap(nm) ? `Less for ${nm}` : 'Spending less', amt: each || mandate.amt, from: far || firstOfNext(), n, ref: mandate && stop ? mandate.id : undefined };
  if (now && /\b(up|rise|rises|increase|increases|higher|more)\b/.test(t)) return { kind: 'month', name: rent ? 'Higher rent' : `${mandate.name} costs more`, amt: pct && !amt0 ? Math.round((now * +pct[1]) / 100) : each && / to (€ ?)?\d/.test(t) && each > now ? each - now : each, from: far || firstOfNext(), n, half: !!s.accounts.shared && (rent || mandate?.acc === 'shared') };
  if (every || rent || n > 1 || /\b(subscription|membership|insurance|nursery|childcare|lease|leasing|contract|phone plan|instal?ments?)\b/.test(t)) return { kind: 'month', name: cap(nm) || (rent ? 'Rent' : 'Monthly cost'), amt: each, from: far || firstOfNext(), n, half: rent && !!s.accounts.shared };
  return { kind: 'once', name: cap(nm) || 'One payment', amt: amt0, from: far || (/\bafter payday\b/.test(t) ? nextPay() : TODAY), n: 0 };
};

const monthOf = (d) => MONTHS[+d.slice(5, 7) - 1] + (d.slice(0, 4) !== TODAY.slice(0, 4) ? ' ' + d.slice(0, 4) : '');
// The answer in one title and one or two sentences
export const verdict = (r, items) => {
  const low = r.low, each = items.every((x) => x.kind === 'once'), kept = m(low.bal), on = low.date === TODAY ? 'today' : `on ${shortDate(low.date)}`;
  if (r.kind === 'good') return ['Yes. This leaves you more', `You would have ${m(r.left - r.leftBase)} more every month. That's ${m((r.left - r.leftBase) * 12)} a year.`];
  if (r.kind === 'already') return ['Not yet. Money is already short', `Even without this, your main account would go below zero in ${monthOf(r.lowBase.date)}.`];
  if (r.kind === 'no') return [`Not yet. You would be short in ${monthOf(r.first.date)}`, `On ${shortDate(r.first.date)}, your main account would be ${m(-r.first.bal)} below zero.`];
  if (r.kind === 'tight') return [`You can, but ${monthOf(low.date)} will be tight`, `You would have ${kept} left ${on}. That's less than the ${m(r.floor)} you want to keep.`];
  if (r.kind === 'slow' && r.months > 60) return ['It fits, with nothing left to save', `You would spend ${m(-r.left)} a month more than comes in. Your money covers that for years, but you can't put anything aside.`];
  if (r.kind === 'slow') return ['It fits now, but not for long', `You would spend ${m(-r.left)} a month more than comes in. Your main account would be empty after about ${r.months > 36 ? `${Math.floor(r.months / 12)} years` : `${r.months} months`}.`];
  return items.length && items.every((x) => x.src === 'save') ? ['Yes, your savings can pay for this', `Your main account stays as it is. You would have ${m(S().save.bal - items.reduce((a, x) => a + mineOf(x), 0))} left in savings.`] : ['Yes, this fits', `${each ? '' : `You would have ${m(r.left)} left over each month. `}The lowest point of the next 12 months would be ${kept}, ${on}.`];
};
