// Finds the prepared answer for a question. Runs in the browser, costs nothing (SDD page 8).
import DATA from './answers.json';
import { S, eurH, spending, period, total, afterBills, catInfo, allSpendCats, upcoming } from './ask-data.js';
import { plain, lev, longDay, showIban, MONTHS, plural, list, shortDate, parseAmount, TODAY } from './lib.js';
import { GLOSSARY } from './screens/help.jsx';

const STAGE = 1;
// Two answers mention later stages, so stage 1 words them without those
for (const a of DATA.answers) { if (a.code === 'QA-3') a.answer = "I can explain the app, find things, and answer questions about your money."; if (a.code === 'QA-31') a.answer = 'The account, card and euro transfers have no fee. You pay for some extras, such as express delivery of a new card (€8.00).'; }
// More everyday wording, found while testing
const EXTRA = { 'QA-22': ['why was my card declined', 'my card does not work in a shop'], 'QA-35': ['what can i spend until payday', 'how much can i still spend'], 'QA-27': ['where is my contract', 'how do i get a statement', 'where is my bank statement'], 'QA-243': ['can someone help my mother with her account', 'help my father with his account'], 'QA-229': ['i cant log in', 'login problem'], 'QA-34': ['shared account balance'], 'QA-249': ['the app is too complicated', 'make it easier to use'], 'QA-252': ['i need to talk to a human', 'speak with someone'], 'QA-196': ['proof that i paid someone'], 'QA-244': ['getting divorced'], 'QA-256': ['set a limit for a category', 'spend less than an amount each month'], 'QA-219': ['is there a fee for taking out cash', 'take money out of a machine', 'withdrawal cost'], 'QA-206': ['delete a saved contact', 'remove a person', 'saved people', 'rename a contact'], 'QA-19': ['monthly payment to my landlord', 'pay my rent automatically', 'send the same amount every month', 'schedule a payment'], 'QA-213': ['charged me twice', 'paid twice', 'double payment', 'the shop took too much'], 'QA-238': ['turn off marketing emails', 'stop notifications'], 'QA-223': ['order a new card', 'get a new card'], 'QA-215': ['card just for online shopping', 'create a virtual card', 'see my card number'], 'QA-5': ['who can see my data'], 'QA-23': ['change the maximum i can send', 'send more than my limit'], 'QA-257': ['change category', 'this purchase is in the wrong group'], 'QA-255': ['find an old purchase', 'see my transactions', 'payment history'], 'QA-29': ['change my phone number', 'change my email'], 'QA-12': ['someone stole my mobile'], 'QA-20': ['ask a friend to pay me back', 'my friend owes me money'],
 'QA-2': ['are you a real person', 'are you human', 'am i talking to a robot'] };
for (const a of DATA.answers) if (EXTRA[a.code]) a.alsoAskedAs = [...a.alsoAskedAs, ...EXTRA[a.code]];
export const ALL = DATA.answers.filter((a) => a.stage <= STAGE), LATER = DATA.answers.filter((a) => a.stage > STAGE), FALLBACK = DATA.fallback;
export const byCode = Object.fromEntries(DATA.answers.map((a) => [a.code, a]));
const STOP = new Set('a an the is are do does did i im my me to of in on for it its and or you your u what whats how can could would should will be been this that there here if so with at from please about have has had was were want need tell show like just any some ive id am get give'.split(' '));
const SYN = [['freeze', 'block', 'lock', 'suspend', 'disable'], ['money', 'cash', 'funds'], ['transfer', 'send', 'pay', 'wire'], ['bill', 'bills', 'invoice'], ['big', 'bigger', 'large', 'larger', 'enlarge'], ['text', 'letters', 'font', 'writing'], ['scam', 'scammed', 'fraud', 'scammer', 'swindle', 'tricked'], ['stolen', 'stole', 'robbed', 'theft', 'nicked'], ['lost', 'lose', 'misplaced', 'missing'], ['refund', 'reimburse', 'repay'], ['fee', 'fees', 'cost', 'costs', 'price', 'charge', 'charges'], ['declined', 'refused', 'rejected'], ['passcode', 'password'], ['spend', 'spent', 'spending'], ['salary', 'wage', 'wages', 'paycheck', 'payday'], ['shop', 'store', 'merchant'], ['mobile', 'cellphone', 'smartphone', 'phone'], ['change', 'edit', 'update', 'modify'], ['complaint', 'complain', 'unhappy'], ['old', 'elderly']];
const MAP = {}; SYN.forEach((g) => g.forEach((w) => { MAP[w] = g[0]; }));
const stem = (w) => { if (MAP[w]) return MAP[w]; let x = w; if (x.length > 6 && x.endsWith('ing')) x = x.slice(0, -3); else if (x.length > 6 && x.endsWith('ed')) x = x.slice(0, -2); else if (x.length > 4 && x.endsWith('ies')) x = x.slice(0, -3) + 'y'; else if (x.length > 3 && x.endsWith('s') && !x.endsWith('ss')) x = x.slice(0, -1); return MAP[x] || x; };
const raw = (s) => plain(s).replace(/[’']/g, '').match(/[a-z0-9€%]+/g) || [];
const toks = (s) => { const r = raw(s), k = r.filter((w) => !STOP.has(w)); return (k.length ? k : r).map(stem); };
const DOCS = DATA.answers.map((a) => ({ a, ph: [a.question.replace(/\[.*?\]/g, ''), ...a.alsoAskedAs].map((p) => ({ set: new Set(toks(p)), txt: raw(p).join(' ') })) }));
const df = {}; DOCS.forEach((d) => { new Set(d.ph.flatMap((p) => [...p.set])).forEach((w) => { df[w] = (df[w] || 0) + 1; }); });
const vocab = Object.keys(df), idf = (w) => (df[w] ? Math.log(1 + DOCS.length / df[w]) : common.has(w) ? 6 : 3); // a word we have never seen says little, unless it is clearly about something else
const common = new Set(raw('weather sky blue green red moon sun learn lose guitar weight invented tokyo today tomorrow recipe cook football music film movie song president capital city country write poem code python translate joke time date hungry love hate pasta pizza game news dog cat car house flight hotel book best good bad make tall old many who when where why which word'));
const fix = (w) => { if (df[w] || w.length < 4 || common.has(w) || /\d/.test(w)) return w; let b = w, d = w.length > 7 ? 2.1 : 1.1; for (const v of vocab) { if (v.length < 4 || v[0] !== w[0]) continue; const x = lev(w, v); if (x < d) { d = x; b = v; } } return b; };
const score = (q, only) => {
  const Q = new Set(toks(q).map(fix)), txt = raw(q).join(' '), W = (s) => { let t = 0; s.forEach((w) => { t += idf(w); }); return t; }, wq = W(Q), out = [];
  for (const d of DOCS) { if (only && !only(d.a)) continue; let b = 0; for (const p of d.ph) { if (p.txt === txt) { b = 1; break; } const c = new Set([...p.set].filter((w) => Q.has(w))); if (!c.size) continue; const wc = W(c), s = (2 * wc) / (wq + W(p.set)); const cover = wc / wq; b = Math.max(b, s * 0.82 + cover * 0.13); } if (b) out.push([b, d.a]); }
  return out.sort((x, y) => y[0] - x[0]);
};
const DANGER = [[/\b(on the phone|calling me|called me|is calling|call from (my |the )?bank|caller|(bank|plainly) (just )?(called|rang|phoned))\b/, 'QA-9'], [/(did ?n.?t|did not|never|havent|have not) (make|made|do|did|buy|bought|pay|paid|authori[sz]e|recogni[sz]e) (this|that|it|any|the)|(unknown|strange|unrecogni[sz]ed) (payment|purchase|charge|transaction)|do ?n.?t recogni[sz]e/, 'QA-8'], [/\b(scam|scammed|scammer|conned|defrauded)\b/, 'QA-10'], [/phone (was |is |got )?(stolen|lost)|(stole|lost|robbed).{0,12}phone/, 'QA-12'], [/card (was |is |got |has been )?(stolen|lost)|(stole|lost|cant find|can.t find|robbed).{0,14}(card|wallet)/, 'QA-7'], [/(can.?t|cannot|unable to) (pay|afford)|(struggling|drowning|behind) (with|on|in)? ?(my )?(money|bills|rent|debt)?|broke\b|in debt/, 'QA-13']];
const SELF = /\b(kill myself|suicid|end my life|want to die|don.?t want to live|hurt(ing)? myself|self.?harm|harm(ing)? myself|better off dead|no reason to live)/;
const RUDE = /\b(fuck|shit|stupid|idiot|useless|bastard|crap|asshole|damn you|dumb|moron|piece of)\b/;
const LANG = [['fr', /\b(bonjour|comment|je|mon|ma|mes|argent|carte|combien|est-ce|pourquoi|merci|compte|virement|quel|quelle|suis|avoir|payer)\b/g, "Dans ce prototype, je ne comprends que l'anglais."], ['es', /\b(hola|cómo|como|mi|dinero|tarjeta|cuánto|cuanto|quiero|gracias|cuenta|dónde|donde|puedo|enviar|por qué|está|tengo)\b/g, 'En este prototipo solo entiendo inglés.'], ['pt', /\b(olá|ola|meu|minha|dinheiro|cartão|cartao|quanto|quero|obrigad[oa]|conta|onde|posso|enviar|não|nao|você|saldo|está)\b/g, 'Neste protótipo, só entendo inglês.'], ['de', /\b(hallo|wie|ich|mein|meine|geld|karte|wieviel|viel|danke|konto|wo|kann|überweisen|nicht|bitte|warum|ist|habe)\b/g, 'In diesem Prototyp verstehe ich nur Englisch.']];

// Answers that read the current numbers, so they change when money moves
const catWords = { groceries: /grocer|supermarket|food shop/, eating: /eating out|restaurant|cafe|coffee|dining|meals?\b/, transport: /transport|bus|tram|metro|train ticket/, shopping: /shopping|clothes/, leisure: /leisure|cinema|fun|entertainment/, health: /health|pharmac|medicine/, travel: /travel|flights?|holiday/, bills: /subscriptions? cost|spend on (my )?(bills|subscriptions)/, cash: /\bcash\b/ };
const shops = () => [...new Set(S().txs.filter((t) => t.type === 'card').map((t) => t.name))];
const span = (q) => {
  const p = plain(q), y = p.match(/\b(20\d\d)\b/), mi = MONTHS.findIndex((x) => new RegExp(`\\b${x.toLowerCase()}\\b`).test(p) || new RegExp(`\\b${x.slice(0, 3).toLowerCase()}\\b`).test(p));
  if (/last month/.test(p)) return { from: '2027-02-01', to: '2027-02-28', txt: 'in February' };
  if (mi >= 0 && !(mi === 4 && !/\bin may\b/.test(p))) { const year = y ? +y[1] : mi <= 2 ? 2027 : 2026, ym = `${year}-${String(mi + 1).padStart(2, '0')}`; return ym < '2026-09' || ym > '2027-03' ? { out: `${MONTHS[mi]} ${year}` } : { from: ym + '-01', to: ym === '2027-03' ? TODAY : ym + '-31', txt: `in ${MONTHS[mi]}${year === 2026 ? ' 2026' : ''}` }; }
  if (y && +y[1] < 2026) return { out: y[1] };
  return { from: period().from, to: TODAY, txt: period().label === 'in March' ? 'in March so far' : period().label, now: true };
};
export const dynamic = (code, q = '') => {
  const s = S(), sp = spending(period().from), top = Object.entries(sp.by).sort((a, b) => b[1] - a[1]), nina = s.id === 'nina';
  switch (code) {
    case 'QA-14': return { text: `Your main account IBAN is ${showIban(s.accounts.main.iban)}. You can always find it at the top of My account.`, card: [['Account holder', s.accounts.main.holder], ['BIC', 'PLNYBEB1']] };
    case 'QA-34': return { text: s.accounts.shared ? `You have ${eurH(s.accounts.main.bal)} in your main account, and ${eurH(s.accounts.shared.bal)} in the account you share with Tomas.` : `You have ${eurH(s.accounts.main.bal)} in your main account.`, card: [['Together', eurH(total())]] };
    case 'QA-35': { const a = afterBills(); return a.bills.length ? { text: `After ${plural(a.bills.length, 'bill')} of ${eurH(a.sum)} in total, you have ${eurH(a.left)} ${a.payday ? `until payday, on ${longDay(a.payday)}` : 'for the next 30 days'}.` } : { text: `No bills are due. You have ${eurH(a.left)} to spend.` }; }
    case 'QA-36': return !s.payday ? { text: "I don't see a regular salary on this account yet." } : s.paid ? { text: `Your salary already arrived today. The next one should come on ${longDay(s.payday)}.` } : null;
    case 'QA-37': return { text: `${eurH(sp.total)} ${nina && !s.paid ? 'from 1 to 18 March' : 'so far'}. This doesn't include home costs, savings or your loan.` };
    case 'QA-38': return top.length ? { text: `${catInfo(top[0][0])[0]}, with ${eurH(top[0][1])}.${top[1] ? ` Then ${top.slice(1, 3).map(([c, v]) => `${catInfo(c)[0]}, ${eurH(v)}`).join(', and ')}.` : ''}` } : { text: "You haven't spent anything yet." };
    case 'QA-41': { const l = upcoming(30, s.payday || undefined).filter((b) => b.acc === 'main'); return { text: l.length ? `${plural(l.length, 'bill')} before payday, ${eurH(l.reduce((a, b) => a + b.amt, 0))} in total.` : 'No bills are due before payday.', card: l.slice(0, 6).map((b) => [`${b.name}, ${shortDate(b.date)}`, eurH(b.amt)]) }; }
    case 'QA-42': { const l = s.mandates.filter((x) => x.sub && !x.blocked); return { text: l.length ? `You have ${l.length} subscriptions, ${eurH(l.reduce((a, b) => a + b.amt * 12, 0))} a year.${l.some((x) => x.was) ? ' Tonal Music went up by €1.00 a month in January.' : ''}` : 'You have no subscriptions.', card: l.map((b) => [b.name, `${eurH(b.amt)} a month`]) }; }
    case 'QA-43': { const b = Object.entries(s.budgets).map(([c, v]) => [c, (sp.by[c] || 0) / v]).sort((x, y) => y[1] - x[1])[0]; return { text: `${b ? `You've used ${Math.round(b[1] * 100)}% of your ${catInfo(b[0])[0]} budget. ` : ''}Your subscriptions are another place to look. I won't judge: you decide what matters.` }; }
    case 'QA-39': case 'QA-40': return null;
  }
  return null;
};
const spendOn = (q) => {
  const p = plain(q); if (!/spen[dt]|cost|how much|total/.test(p)) return null;
  const shop = shops().find((n) => p.includes(plain(n)) || (n.includes(' ') && plain(n).split(' ').some((w) => w.length > 4 && !['music', 'mobile', 'station', 'example'].includes(w) && p.includes(w)))), cat = shop ? null : Object.keys(catWords).find((c) => catWords[c].test(p)) || Object.entries(S().customCats).find(([, v]) => p.includes(plain(v[0])))?.[0];
  const t = span(q);
  if (t.out && (shop || cat || /spen[dt]/.test(p))) return { code: 'QA-37', text: `I can see payments from September 2026 to today, so not ${t.out}. The closest I have is September 2026.`, button: { label: 'See transactions', go: ['transactions', {}] }, ask: 'How much did I spend in September 2026?' };
  if (!shop && !cat) { if (/spen[dt]/.test(p) && !t.now) { const x = spending(t.from, t.to); return { code: 'QA-37', text: `${eurH(x.total)} ${t.txt}. This doesn't include home costs, savings or your loan.`, button: { label: 'See spending', go: ['spending', {}] } }; } return null; }
  if (shop) { const l = S().txs.filter((x) => x.name === shop && x.acc === 'main' && x.amt < 0 && ['done', 'pending'].includes(x.status) && (t.now || (x.ts.slice(0, 10) >= t.from && x.ts.slice(0, 10) <= t.to))); return { code: 'QA-40', text: `${eurH(-l.reduce((a, x) => a + x.amt, 0))} at ${shop} ${t.now ? 'since September 2026' : t.txt}, in ${plural(l.length, 'purchase')}.`, button: { label: 'See payments', go: ['transactions', { q: shop }] } }; }
  const x = spending(t.from, t.to), v = x.by[cat] || 0, b = S().budgets[cat]; return { code: 'QA-39', text: `You spent ${eurH(v)} on ${catInfo(cat)[0].toLowerCase()} ${t.txt}${t.now && b ? `, from a budget of ${eurH(b)}` : ''}.`, button: { label: 'See details', go: t.now ? ['category', { cat }] : ['transactions', { cat }] } };
};
const when = (q) => {
  const p = plain(q); if (/\b(card|works?|use) .*\b(japan|usa|america|abroad|brazil|asia|africa|thailand|travel|another country|foreign|london|new york)/.test(p)) return { text: 'Your card works in Europe now. For other parts of the world, switch them on first. If a shop offers euros or the local currency, choose the local currency.', button: { label: 'Where my card works', go: ['card-where', {}] } };
  if (!/\b(when|what day|what time|what date|next)\b/.test(p)) return null;
  const u = upcoming(40).find((b) => plain(b.name).split(' ').some((w) => w.length > 3 && !['main', 'account', 'payment', 'phone', 'plan'].includes(w) && p.includes(w)) || (/\bgym\b/.test(p) && b.ref === 'gym'));
  return u ? { code: 'QA-41', text: `${u.name} takes ${eurH(u.amt)} on ${longDay(u.date)}.`, button: { label: 'See upcoming bills', go: ['bills', {}] } } : null;
};
const people = (q) => {
  const p = plain(q); if (!/\b(payments?|transactions?|transfers?|paid|sent)\b/.test(p) || !/\b(show|see|find|list|did|have|how much|when|last)\b/.test(p)) return null;
  const w = S().people.find((x) => plain(x.name).split(' ').some((n) => new RegExp(`\\b${n}\\b`).test(p))); if (!w) return null;
  const l = S().txs.filter((t) => t.person === w.id), t = l[0]; return { text: t ? `You have ${plural(l.length, 'payment')} with ${w.name}. The last one was ${eurH(Math.abs(t.amt))} ${t.amt < 0 ? 'to' : 'from'} them, on ${longDay(t.ts)}.` : `You have no payments with ${w.name} yet.`, button: { label: 'See payments', go: ['transactions', { q: w.name }] } };
};
const whoIs = (q) => {
  const m = plain(q).match(/^(?:what|who)(?: is|'?s)\s+(.+?)\??$/), shop = m && shops().find((n) => plain(n) === m[1].trim()); if (!shop) return null;
  const l = S().txs.filter((t) => t.name === shop && t.type === 'card'), t = l[0]; return { code: 'QA-44', text: `${shop} is in your category ${catInfo(t.cat)[0]}${t.place ? `. You paid there at: ${t.place}` : ''}. Shops can use another name for payments, and this one uses ${t.raw || shop.toUpperCase()}. You have ${plural(l.length, 'payment')} there.`, button: { label: 'See payments', go: ['transactions', { q: shop }] } };
};
const act = (q) => {
  const m = plain(q).match(/^(?:please |can you |could you |i want to |id like to )?(send|pay|transfer|request|ask)\b(.*)/); if (!m || /^(how|what|when)/.test(plain(q))) return null;
  const n = m[2].match(/(?:€|eur(?:os?)?\s*)?(\d[\d.,]*)\s*(?:€|eur(?:os?)?)?/), a = n && parseAmount(n[1].replace(/[.,]$/, '')), who = S().people.find((p) => plain(p.name).split(' ').some((w) => m[2].includes(w)));
  if (/riverside/.test(m[2])) return { text: `I prepared it${a?.cents ? ` for ${eurH(a.cents, 1)}` : ''}. I never move money myself, so please check everything first.`, button: { label: 'Check the transfer', go: ['send', { name: 'Riverside Rentals', iban: 'ES91 2100 0418 4502 0005 1332', amt: a?.cents ? (a.cents / 100).toFixed(2) : '' }] } };
  if (!who || (!a?.cents && !/\bto\b|\bfrom\b/.test(m[2]) && m[1] !== 'pay')) return null; const req = m[1] === 'request' || m[1] === 'ask';
  return { text: `I prepared ${req ? 'a request to' : 'a transfer to'} ${who.name}${a?.cents ? ` for ${eurH(a.cents, 1)}` : ''}. I never move money myself, so you check and confirm it.`, button: { label: req ? 'Go to the request' : 'Check the transfer', go: [req ? 'request' : 'send', { person: who.id, amt: a?.cents ? (a.cents / 100).toFixed(2) : '' }] } };
};
const fromEntry = (a, q) => ({ code: a.code, text: a.answer, button: a.button && { label: a.button.label, target: a.button.target }, related: a.related, urgent: a.urgent, ...(dynamic(a.code, q) || {}) });
const SUGG = { home: ['QA-35', 'QA-38', 'QA-14', 'QA-1'], payments: ['QA-15', 'QA-11', 'QA-18', 'QA-25'], cards: ['QA-21', 'QA-22', 'QA-8', 'QA-23'] };
const AREA = { send: 'payments', bills: 'payments', mandates: 'payments', mandate: 'payments', request: 'payments', people: 'payments', person: 'payments', 'planned-list': 'payments', 'pay-bill': 'payments', move: 'payments', 'card-pin': 'cards', 'card-where': 'cards', 'card-number': 'cards', 'card-new': 'cards', 'card-replace': 'cards' };
export const suggestions = (from) => SUGG[from] || SUGG[AREA[from]] || SUGG.home;
const near = (q) => { const l = score(q, (a) => a.stage <= STAGE && a.topic !== 'Small talk').slice(0, 3).map((x) => x[1].code); for (const c of ['QA-35', 'QA-15', 'QA-21', 'QA-1']) if (l.length < 3 && !l.includes(c)) l.push(c); return l; };
export function answer(q, state = {}) {
  const p = plain(q).replace(/[’']/g, "'").trim(), n = p.replace(/'/g, '');
  if (SELF.test(p)) return { kind: 'care', text: "I'm only a prototype, and you deserve support from a person right now. If you are in danger, call your local emergency services, or 112 in Europe. You can also talk to someone you trust, or to a crisis helpline in your country. Please don't stay alone with this." };
  if (/\b\d{4,8}\b/.test(p) && /\b(passcode|pin|password|code|cvv|cvc)\b/.test(p) && !/not? (work|arriv)/.test(p)) return { kind: 'secret', text: "Please never share a code here. I hid it. Plainly never asks for your passcode or PIN." };
  if (/\b(?:\d[ -]?){13,19}\b/.test(p) && !/[a-z]{2}\d{2}/.test(p.replace(/\s/g, ''))) return { kind: 'secret', text: 'That looks like a card number, so I hid it. Please never share it here.' };
  if (!/[a-z0-9]/.test(p)) return { text: 'Hi! What would you like to know?', related: suggestions(state.from).slice(0, 3) };
  if (/^[\d\s.,€]+$/.test(p)) return { text: "That's a number. What would you like to know about it?", related: suggestions(state.from).slice(0, 3) };
  for (const [re, code] of DANGER) if (re.test(n) && !/^(what|who|how) (is|are|does|do|to|can)\b.*(scam|fraud)/.test(n)) { if (code === 'QA-10' && /spot|recogni|avoid|protect/.test(n)) break; const a = fromEntry(byCode[code], q); return { ...a, urgent: true }; }
  if (RUDE.test(p)) return { text: "I'm sorry this is frustrating. Would you like another way to get help?", button: { label: 'Get help another way', target: 'help' } };
  let best = null; for (const [c, re, t] of LANG) { const k = new Set(p.match(re) || []).size + new Set(q.toLowerCase().match(re) || []).size; if (k >= 3 && (!best || k > best[0])) best = [k, t]; }
  if (best && !/\b(the|what|how much|where|my|is)\b/.test(p)) return { kind: 'lang', text: `${best[1]} In this prototype I only understand English.`, related: suggestions(state.from).slice(0, 3) };
  if (/\b(my|his|her|their)? ?(mother|mom|mum|father|dad|husband|wife|partner|friend|son|daughter|brother|sister|neighbou?r)('?s)? (account|balance|money|savings|spending)/.test(p)) return { text: `I only know ${S().first}'s demo account, so I can't see anyone else's money.`, related: ['QA-34', 'QA-235', 'QA-243'] };
  // Two questions in one message: answer the first, offer the second (ASK-E4)
  const two = q.split(/\?\s*(?:and\s+)?|\s+and (?=how|what|where|when|why|can|do)\b/i).map((x) => x.trim()).filter((x) => x.length > 5);
  if (two.length === 2 && !state.inner) { const a = answer(two[0], { ...state, inner: true }), b = answer(two[1], { ...state, inner: true }); if (!a.miss && !b.miss && a.code !== b.code && !a.options) return { ...a, second: two[1][0].toUpperCase() + two[1].slice(1).replace(/\?$/, '') + '?' }; }
  const does = act(q); if (does) return does;
  const sp = spendOn(q) || whoIs(q) || when(q) || people(q); if (sp) return sp;
  const mean = n.match(/(?:what (?:does|do|is|are|s)|whats|meaning of|define|explain)\s+(?:an? |the |by )?"?([a-z ]+?)"?(?: mean| stand for)?\??$/) || (n.split(' ').length <= 2 ? [0, n.replace(/\?/g, '')] : null);
  const R = score(q), A = R.filter((x) => x[1].stage <= STAGE && (x[1].topic !== 'Small talk' || x[0] >= 0.75)), L = R.filter((x) => x[1].stage > STAGE), a = A[0], l = L[0];
  const g = mean && GLOSSARY.find(([w]) => plain(w) === mean[1].trim() || plain(w) + 's' === mean[1].trim());
  if (a && a[0] >= 0.88) return fromEntry(a[1], q);
  if (g && !(a && a[0] > 0.8)) return { text: `${g[0]}: ${g[1][0].toLowerCase() === g[1][0] ? g[1] : g[1]}`, button: { label: 'See the word list', go: ['glossary', {}] }, related: near(q) };
  const T = toks(q), odd = T.filter((w) => !df[fix(w)]).length / Math.max(T.length, 1) >= 0.5 ? 0.15 : 0; // mostly unknown words: ask for a better match
  if (l && l[0] >= 0.6 + odd && (!a || l[0] > a[0] + 0.02)) return { later: true, text: "That isn't part of this version of the prototype yet. Today I can help with your account, payments, cards, bills and spending.", related: near(q) };
  if (a && a[0] >= 0.56 + odd) { const close = A.filter((x) => x[0] >= a[0] - 0.05).slice(0, 3); if (close.length > 1 && a[0] < 0.8) return { options: close.map((x) => x[1].code), text: 'Did you mean one of these?' }; return fromEntry(a[1], q); }
  if (a && a[0] >= 0.46 + odd) { const o = A.slice(0, 3).filter((x) => x[0] >= 0.38).map((x) => x[1].code); return { options: o, text: o.length > 1 ? 'Did you mean one of these?' : 'Did you mean this?', soft: true }; }
  return { miss: true, text: FALLBACK, related: near(q) };
}
