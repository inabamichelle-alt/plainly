// Ranks the prepared answers for a question. Every word carries points for each answer, learned from example questions
// (matcher/train.mjs), and a question that looks like one of our own examples gets extra points. No AI service, works offline
import M from './match.json';
import { features } from './words.js';
const SC = 14, HALF = 44, A = Object.fromEntries([...M.a].map((c, i) => [c, i])), points = (c) => { const x = (A[c] - HALF) / SC; return x * Math.abs(x); }, OWN = [], df = {}, known = new Set(Object.keys(M.w)), usual = new Set(M.u.split(' ')), at = Object.fromEntries(M.c.map((c, i) => [c, i]));
for (const [c, t] of Object.entries(M.p)) for (const q of t.split(';')) { const f = features(q, null, usual); OWN.push({ c, f: new Set(f) }); for (const x of f) { df[x] = (df[x] || 0) + 1; known.add(x); } }
const idf = (f) => (Math.log(1 + OWN.length / (df[f] || 0.5)) * (f.includes(' ') ? 0.5 : f[0] === '#' ? 0.6 : 1)) ** 2;
for (const o of OWN) { o.w = 0; for (const f of o.f) o.w += idf(f); }
export const NEAR = 4, RULE = 4;
// Returns [[chance, code], ...], best first. Two codes are not answers: OFF (nothing to do with a bank) and LATE (a later stage)
export const rank = (q, hint) => {
  const F = features(q, known, usual), x = F.filter((f) => M.w[f]), s = 1 / Math.sqrt(x.length || 1), v = M.b.map((b) => b / 20), sim = {}; let wq = 0;
  for (const f of x) { const r = M.w[f]; let k = 0; for (let i = 0; i < r.length; i += 2) { k += A[r[i]]; v[k] += points(r[i + 1]) * s; } }
  for (const f of F) wq += idf(f);
  for (const o of OWN) { let c = 0; for (const f of F) if (o.f.has(f)) c += idf(f); if (c) sim[o.c] = Math.max(sim[o.c] || 0, c / Math.sqrt(wq * o.w)); }
  for (const c in sim) if (c in at) v[at[c]] += NEAR * sim[c];
  if (hint in at) v[at[hint]] += RULE;
  const mx = Math.max(...v), t = v.reduce((a, b) => a + Math.exp(b - mx), 0); return v.map((b, i) => [Math.exp(b - mx) / t, M.c[i]]).sort((a, b) => b[0] - a[0]);
};
