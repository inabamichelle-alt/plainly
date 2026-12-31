// A small language model, made for this app (matcher/README.md). It knows about 12,000 words by meaning, reads a question with two
// small layers and says how likely each prepared answer is. It runs on the phone, sends nothing anywhere and writes no text of its own
import M from './mind.json';
import { words } from './words.js';
import { lev } from './lib.js';
const AT = new Uint8Array(128); [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'].forEach((c, i) => { AT[c.charCodeAt(0)] = i; });
const K = 64, H = 128, O = 128, LONG = 32, C = M.c.length, F = 4 * H + H + K, LIST = M.words.split(' ');
let m = null; // unpacked at the first question
const six = (t, s) => { const n = s.length, v = new Float32Array(t.length); for (let i = 0; i < v.length; i++) v[i] = (AT[t.charCodeAt(i)] - 31) * s[i % n]; return v; };
const open = () => {
  const e = new Float32Array(LIST.length * K), t = M.e; for (let i = 0, j = 0; j < e.length; i += 2) { const n = AT[t.charCodeAt(i)] * 64 + AT[t.charCodeAt(i + 1)]; for (let b = 8; b >= 0 && j < e.length; b -= 4, j++) e[j] = (((n >> b) & 15) - 7) * M.es[(j / K) | 0]; }
  m = { e, at: new Map(LIST.map((w, i) => [w, i])) }; for (const k of ['p', 'c1', 'c2', 'a', 'o', 'k', 's']) m[k] = six(M[k], M[k + 's']);
};
const spelled = {}; // a word with a typing mistake counts as the closest word it knows
const find = (w) => { if (m.at.has(w)) return m.at.get(w); if (w.length < 4) return -1; if (w in spelled) return spelled[w]; let b = -1, d = w.length > 7 ? 2.1 : 1.1; LIST.forEach((v, i) => { if (v.length < 4 || v[0] !== w[0] || Math.abs(v.length - w.length) > 2) return; const x = lev(w, v); if (x < d) { d = x; b = i; } }); return (spelled[w] = b); };
// Every word together with the words next to it, through one layer
const layer = (x, n, d, W, b) => { const h = new Float32Array(n * H); for (let i = 0; i < n; i++) for (let s = -1; s < 2; s++) { const r = i + s; if (r < 0 || r >= n) continue; for (let j = 0; j < d; j++) { const v = x[r * d + j]; if (!v) continue; const w = ((s + 1) * d + j) * H; for (let k = 0; k < H; k++) h[i * H + k] += v * W[w + k]; } } for (let i = 0; i < n; i++) for (let k = 0; k < H; k++) h[i * H + k] = Math.max(0, h[i * H + k] + b[k]); return h; };
export const chances = (q) => {
  if (!m) open(); const t = words(q).slice(0, LONG).map(find), n = t.length, z = new Float32Array(C); if (!n) return z;
  const x = new Float32Array(n * K), y = new Float32Array(n * K); t.forEach((w, i) => { for (let j = 0; j < K; j++) { const v = w < 0 ? 0 : m.e[w * K + j]; x[i * K + j] = v; y[i * K + j] = v + m.p[i * K + j]; } });
  const h = layer(y, n, K, m.c1, M.b1), g = layer(h, n, H, m.c2, M.b2); for (let i = 0; i < g.length; i++) g[i] += h[i];
  const f = new Float32Array(F); for (let a = 0; a < 4; a++) { const s = t.map((_, i) => { let v = 0; for (let k = 0; k < H; k++) v += g[i * H + k] * m.a[k * 4 + a]; return v; }), mx = Math.max(...s), u = s.map((v) => Math.exp(v - mx)), sum = u.reduce((p, v) => p + v, 0); for (let i = 0; i < n; i++) for (let k = 0; k < H; k++) f[a * H + k] += (u[i] / sum) * g[i * H + k]; }
  for (let k = 0; k < H; k++) { let v = -1e9; for (let i = 0; i < n; i++) v = Math.max(v, g[i * H + k]); f[4 * H + k] = v; } for (let j = 0; j < K; j++) { let v = 0; for (let i = 0; i < n; i++) v += x[i * K + j]; f[5 * H + j] = v / n; }
  const o = Float32Array.from(M.ob); for (let i = 0; i < F; i++) if (f[i]) { for (let k = 0; k < O; k++) o[k] += f[i] * m.o[i * O + k]; for (let k = 0; k < C; k++) z[k] += f[i] * m.s[i * C + k]; }
  for (let i = 0; i < O; i++) for (let k = 0; k < C; k++) z[k] += o[i] * m.k[i * C + k];
  let mx = -1e9, s = 0; for (let k = 0; k < C; k++) { z[k] += M.kb[k]; mx = Math.max(mx, z[k]); } for (let k = 0; k < C; k++) { z[k] = Math.exp(z[k] - mx); s += z[k]; } for (let k = 0; k < C; k++) z[k] /= s; return z;
};
export const NAMES = M.c;
