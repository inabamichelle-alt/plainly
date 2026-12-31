// Learns how much each word says about each answer, and writes src/match.json. Usage: node matcher/train.mjs [--dev]
// Needs two free public collections of example questions in MATCH_DATA (see matcher/README.md). The app doesn't need them
import { build } from 'esbuild'; import { writeFileSync } from 'fs'; import { load, own } from './data.mjs';
const dev = process.argv.includes('--dev'), STAGE = 4, r = await build({ entryPoints: [new URL('../src/words.js', import.meta.url).pathname], bundle: true, write: false, format: 'esm', platform: 'node', jsx: 'automatic', jsxImportSource: 'preact', loader: { '.json': 'json' } });
const { features } = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const P = own(STAGE), X = load('train'), held = [], D = []; for (const e of X) (dev && rnd() < 0.15 ? held : D).push(e); for (const e of P) (dev && rnd() < 0.12 ? held : D).push(e);
const classes = [...new Set(D.flatMap((e) => e.set))], ci = Object.fromEntries(classes.map((c, i) => [c, i])), K = classes.length;
const seen = {}, about = (e) => e.src !== 'off'; for (const e of D) if (about(e)) for (const w of new Set(features(e.q).filter((f) => !/[ #]/.test(f)))) seen[w] = (seen[w] || 0) + 1;
const USUAL = Object.keys(seen).filter((w) => seen[w] > 1), usual = new Set(USUAL);
const cnt = {}; for (const e of D) { e.f = features(e.q, null, usual); for (const x of e.f) cnt[x] = (cnt[x] || 0) + (e.src === 'own' ? 1.01 : 0.5); }
const feats = Object.keys(cnt).filter((x) => cnt[x] >= (x.includes(' ') ? 1.4 : 0.9)), fi = Object.fromEntries(feats.map((f, i) => [f, i])), N = feats.length;
const df = new Float64Array(N); for (const e of D) { e.x = e.f.map((f) => fi[f]).filter((i) => i !== undefined); e.y = e.set.map((c) => ci[c]); for (const i of e.x) df[i]++; }
const cc = {}; for (const e of D) cc[e.c + e.src] = (cc[e.c + e.src] || 0) + 1;
const W = new Float32Array(N * K), G = new Float32Array(N * K).fill(1e-6), B = new Float32Array(K), GB = new Float32Array(K).fill(1e-6), L2 = +(process.env.L2 || 2e-5), LR = +(process.env.LR || 0.3), EP = +(process.env.EP || 15);
// A topic with many examples of ours doesn't outweigh the others (OWNCAP)
const OFFW = +(process.env.OFFW || 0.15), LATEW = +(process.env.LATEW || 0.05), CAP = +(process.env.CAP || 20), own1 = +(process.env.OWN || 3), OWNCAP = +(process.env.OWNCAP || 15), z = new Float32Array(K);
const L1 = +(process.env.L1 || 0.02);
for (let ep = 0; ep < EP; ep++) { if (ep > 2 && L1) for (let q = 0; q < W.length; q++) { const t = (L1 * LR) / Math.sqrt(G[q]) , v = W[q]; W[q] = v > t ? v - t : v < -t ? v + t : 0; }
  for (let i = D.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [D[i], D[j]] = [D[j], D[i]]; }
  for (const e of D) { const s = 1 / Math.sqrt(e.x.length || 1), w = e.src === 'own' ? own1 * Math.min(1, OWNCAP / cc[e.c + e.src]) : e.c === 'OFF' ? own1 : e.src === 'off' ? OFFW : e.src === 'late' ? LATEW : Math.min(1, CAP / cc[e.c + e.src]); let mx = -1e9; for (let k = 0; k < K; k++) { let v = B[k]; for (const i of e.x) v += W[i * K + k] * s; z[k] = v; if (v > mx) mx = v; } let t = 0; for (let k = 0; k < K; k++) { z[k] = Math.exp(z[k] - mx); t += z[k]; } for (let k = 0; k < K; k++) z[k] /= t; let ps = 0; for (const y of e.y) ps += z[y]; // several right answers share the credit
    for (let k = 0; k < K; k++) { let g = z[k]; if (e.y.includes(k)) g -= z[k] / Math.max(ps, 1e-9); if (Math.abs(g) < 1e-4) continue; g *= w; GB[k] += g * g; B[k] -= LR * g / Math.sqrt(GB[k]); for (const i of e.x) { const q = i * K + k, h = g * s + L2 * W[q]; G[q] += h * h; W[q] -= LR * h / Math.sqrt(G[q]); } } } }
// Keep the weights that matter, as whole numbers
// Each word becomes a short text: two characters for each answer it speaks for (steps to the next answer, points as a square root)
const CUT = +(process.env.CUT || 0.3), SC = 14, AB = [...Array(94)].map((_, i) => String.fromCharCode(33 + i)).filter((c) => !'"\\<&'.includes(c)).join(''), HALF = 44, M = {}; let kept = 0;
for (let i = 0; i < N; i++) { let row = '', last = 0; for (let k = 0; k < K; k++) { const v = Math.max(-HALF, Math.min(HALF, Math.round(Math.sign(W[i * K + k]) * Math.sqrt(Math.abs(W[i * K + k])) * SC))); if (Math.abs(W[i * K + k]) < CUT || !v) continue; while (k - last > 88) { row += AB[88] + AB[HALF]; last += 88; } row += AB[k - last] + AB[v + HALF]; last = k; kept++; } if (row) M[feats[i]] = row; }
const p = {}; for (const e of D) if (e.set[0] !== 'OFF' && (e.src === 'own' || String(e.c).startsWith('QA-'))) p[e.set[0]] = (p[e.set[0]] ? p[e.set[0]] + ';' : '') + e.q.replace(/;/g, ',');
const model = { a: AB, c: classes, b: [...B].map((v) => Math.round(v * 20)), w: M, p, u: USUAL.join(' ') }, txt = JSON.stringify(model); console.log(D.length, 'examples,', K, 'answers,', Object.keys(M).length, 'words,', kept, 'weights,', Math.round(txt.length / 1024), 'KB');
writeFileSync(dev ? `/tmp/matchdata/dev${process.pid}.json` : new URL('../src/match.json', import.meta.url).pathname, txt);
if (dev) { writeFileSync(`/tmp/matchdata/held${process.pid}.json`, JSON.stringify({ held: held.map((e) => ({ q: e.q, set: e.set, src: e.src, c: e.c })), own: D.filter((e) => e.src === 'own' || e.c.startsWith?.('QA-')).map((e) => ({ q: e.q, c: e.set[0] })) })); console.log('model', process.pid); }
