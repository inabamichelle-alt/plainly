// The sums and the sentence reader behind "See it before you decide". No browser needed: node test/future.mjs
import { build } from 'esbuild';
const page = `globalThis.window=globalThis;const mem={};globalThis.localStorage={getItem:k=>mem[k]??null,setItem(k,v){mem[k]=v},removeItem(k){delete mem[k]}};globalThis.location={hash:'',search:'',href:''};globalThis.addEventListener=()=>{};globalThis.document={getElementById:()=>null,activeElement:null,querySelector:()=>null};`;
const r = await build({ stdin: { contents: "export * from './src/future.js'; export { S, act } from './src/store.js';", resolveDir: process.cwd() }, bundle: true, write: false, platform: 'node', format: 'esm', jsx: 'automatic', jsxImportSource: 'preact', banner: { js: page }, logLevel: 'error' });
const F = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'));
let bad = 0, n = 0; const is = (what, got, want) => { n++; if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.log(`✗ ${what}\n   want ${JSON.stringify(want)}\n   got  ${JSON.stringify(got)}`); } };
const show = process.argv.includes('show');

const h = F.habits(); is('usual month', [h.inc, h.bills, h.plans, h.use, h.left], [294000, 7179, 143090, 131821, 11910]);
const L = (...x) => F.look(x), once = (amt, from = '2027-03-18', o = {}) => ({ kind: 'once', name: 'x', amt, from, n: 0, ...o }), mon = (amt, o = {}) => ({ kind: 'month', name: 'x', amt, from: '2027-04-01', n: 0, ...o });
if (show) for (const [t, x] of [['nothing', []], ['900', [once(90000)]], ['2000', [once(200000)]], ['3500', [once(350000)]], ['80/m', [mon(8000)]], ['250/m', [mon(25000)]], ['900/m', [mon(90000)]], ['4 days', [{ kind: 'income', amt: 235200, from: '2027-04-01', n: 0 }]], ['no job', [{ kind: 'income', amt: 0, from: '2027-04-01', n: 0 }]]]) { const k = F.look(x); console.log(t, k.kind, 'low', k.low, 'base', k.lowBase, 'left', k.left, 'months', k.months, F.waysOut(x, k).map((w) => w.name)); }

is('a sofa fits', L(once(90000)).kind, 'yes'); is('a large purchase is tight', L(once(200000)).kind, 'tight'); is('too much', L(once(350000)).kind, 'no');
is('every way out really fits', [once(200000), once(350000), mon(25000), mon(90000)].flatMap((x) => { const k = F.look([x]); return F.waysOut([x], k).filter((w) => !['cut', 'plan'].includes(w.id)).filter((w) => { const z = F.look(w.items); return z.first || z.low.bal < z.floor || z.left < 0; }).map((w) => w.name); }), []);
is('one euro less than a purchase', L(once(90000)).lowBase.bal - L(once(90000)).low.bal, 90000);
is('half of a shared cost', L(mon(8000, { half: true })).left, 11910 - 4000);
is('spending more than comes in', L(mon(25000)).left, 11910 - 25000); is('spending less', L({ kind: 'less', name: 'x', amt: 3490, from: '2027-04-01', n: 0 }).kind, 'good');
is('ends by itself', F.dates(mon(500, { n: 6 })).length, 6);

const R = (q) => { const x = F.read(q); return x && [x.kind, x.amt, x.name, x.from, x.n || 0, !!x.half]; };
const Q = [
  ['a sofa for €900', ['once', 90000, 'Sofa', '2027-03-18', 0, false]], ['Can I afford a new laptop for 1200 euros?', ['once', 120000, 'Laptop', '2027-03-18', 0, false]], ['rent goes up €80', ['month', 8000, 'Higher rent', '2027-04-01', 0, true]],
  ['my rent goes up to €1,450', ['month', 10000, 'Higher rent', '2027-04-01', 0, true]], ['the rent rises 5%', ['month', 6750, 'Higher rent', '2027-04-01', 0, true]], ['a gym for €45 a month', ['month', 4500, 'Gym', '2027-04-01', 0, false]], ['car insurance 600 a year', ['month', 5000, 'Car insurance', '2027-04-01', 0, false]],
  ['cancel the gym', ['less', 3490, 'Stop Atelier Gym', '2027-04-01', 0, false]], ['spend €100 less on eating out every month', ['less', 10000, 'Less for eating out', '2027-04-01', 0, false]], ['I work 4 days a week', ['income', 235200, 'A lower income', '2027-04-01', 0, false]], ['work 4 days instead of 5', ['income', 235200, 'A lower income', '2027-04-01', 0, false]],
  ['I lose my job', ['income', 0, 'Without your salary', '2027-04-01', 0, false]], ['earn €400 less', ['income', 254000, 'A lower income', '2027-04-01', 0, false]], ['a raise of €200', ['income', 314000, 'A new income', '2027-04-01', 0, false]], ['my pension will be 1900', ['income', 190000, 'Your pension', '2027-04-01', 0, false]], ['parental leave for 3 months at 1500', ['income', 150000, 'A lower income', '2027-04-01', 3, false]],
  ['a holiday in June for €1.200', ['once', 120000, 'Holiday', '2027-06-01', 0, false]], ['bike €2,600 in 3 months', ['once', 260000, 'Bike', '2027-06-01', 0, false]], ['a car for 12k', ['once', 1200000, 'Car', '2027-03-18', 0, false]], ['coffee €4 every day', ['month', 12167, 'Coffee', '2027-04-01', 0, false]], ['nursery', ['month', null, 'Nursery', '2027-04-01', 0, false]], ['a sofa', ['once', null, 'Sofa', '2027-03-18', 0, false]], ['', null], ['   ', null],
  ['2 tickets for 80 euros', ['once', 8000, 'Tickets', '2027-03-18', 0, false]], ['Pay €50 a month for 12 months for a phone', ['month', 5000, 'Phone', '2027-04-01', 12, false]],
];
for (const [q, w] of Q) is(q, R(q), w);
console.log(`${n - bad} of ${n} right.`); process.exit(bad ? 1 : 0);
