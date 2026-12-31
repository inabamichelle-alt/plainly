// Newly worded questions, by set. Sets 4 (all topics) and 12 (See it before you decide, Explain this letter) are the honest scores:
// they were written before the changes they measure. One word left a rule because of a miss in set 4, nothing else. The other sets were used to improve the matching, so they
// only show that nothing got worse. Investing: sets 13 to 20 were written one after the other, each before the changes that followed it.
// Right on the first try: set 17, 37 of 52; set 18, 90 of 116; set 19, 92 of 115. Set 20, the last one, is the honest score for investing: it has one
// question for every answer, in roundabout wording on purpose. 86 of 116 right, 98 with the choices offered. One of its misses led to more examples later.
// Credit and insurance: set 21 got 55 of 83 right on the first try, then its misses led to more examples. Set 22 is the honest score: 40 of 52 right, 44 with
// the choices offered. Nothing was changed after it.
// No browser needed: node test/assistant-fresh.mjs [folder of the public test questions, see matcher/README.md]
import { build } from 'esbuild'; import { readFileSync } from 'fs';
const page = `globalThis.window=globalThis;const mem={};globalThis.localStorage={getItem:k=>mem[k]??null,setItem(k,v){mem[k]=v},removeItem(k){delete mem[k]}};globalThis.location={hash:'',search:'',href:''};globalThis.matchMedia=()=>({matches:false,addEventListener(){}});globalThis.addEventListener=()=>{};const el={style:{},classList:{add(){},remove(){},toggle(){}},dataset:{},setAttribute(){}};globalThis.document={documentElement:el,body:el,getElementById:()=>({textContent:'{}'}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>({style:{}})};`;
const r = await build({ entryPoints: ['src/assistant.js'], bundle: true, write: false, platform: 'node', format: 'esm', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.woff2': 'dataurl' }, banner: { js: page }, logLevel: 'error' });
const { answer } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].contents).toString('base64'));
const pct = (n, of) => ((100 * n) / of).toFixed(1) + '%', got = (a) => a.code || (a.options ? 'choices ' + a.options.join(' ') : a.later ? 'later stage' : a.miss ? 'no answer' : a.text.slice(0, 60));
const run = (name, Q, U, show) => {
  let ok = 0, offered = 0, honest = 0;
  for (const [q, want] of Q) { const a = answer(q), right = Array.isArray(want) ? want.includes(a.code) || (want.includes('LATE') && a.later) : new RegExp(want).test(a.text), near = !right && Array.isArray(want) && a.options?.some((x) => want.includes(x)); if (right) ok++; else if (near) offered++; if (!right && show) console.log(near ? ' ~' : ' ✗', q, '| want', String(want), '| got', got(a)); }
  for (const q of U) { const a = answer(q); if (a.miss) honest++; else if (show) console.log(' ?', q, '| got', got(a)); }
  console.log(`${name}: ${ok} of ${Q.length} right (${pct(ok, Q.length)}), ${offered} more among the choices (${pct(ok + offered, Q.length)}). Unrelated: ${honest} of ${U.length} answered honestly.`);
};
for (const [k, s] of Object.entries(JSON.parse(readFileSync('test/questions.json', 'utf8')))) run(k + (s.tuned ? ' (used for tuning)' : ' (never used for tuning)'), s.questions, s.unrelated, true);
if (process.argv[2]) { process.env.MATCH_DATA = process.argv[2]; const { load } = await import('../matcher/data.mjs'); const T = load('test'); for (const src of [...new Set(T.map((e) => e.src))]) { const E = T.filter((e) => e.src === src); if (src === 'off') { const h = E.filter((e) => answer(e.q).miss).length; console.log(`public unrelated questions: ${h} of ${E.length} answered honestly (${pct(h, E.length)})`); } else run('public ' + src, E.map((e) => [e.q, e.set]), [], false); } }
