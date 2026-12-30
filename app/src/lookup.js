// Finds the towns and the region of a postcode, inside the page itself: nothing is sent anywhere
let raw; const ready = {};
const data = async () => {
  if (raw) return raw;
  if (!document.getElementById('postcodes')?.nextSibling && document.readyState === 'loading') await new Promise((ok) => document.addEventListener('DOMContentLoaded', ok, { once: true }));
  return (raw = JSON.parse(document.getElementById('postcodes').textContent));
};
const open = async (c) => {
  const [n, z] = (await data())[c], bytes = Uint8Array.from(atob(z), (x) => x.charCodeAt(0)), text = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(), map = new Map(); let r = '';
  for (const l of text.split('\n')) { const [a, t] = l.split('|'), [k, g] = a.split('@'); if (g !== undefined) r = g; map.set(k, [t, r]); }
  return { n, map };
};
export const LOOKUP = ['FR', 'BE', 'DE', 'ES', 'PT', 'IT', 'NL', 'LU', 'IE', 'AT', 'US', 'CH'];
// -> { towns, region }, or null when the postcode isn't in the list or an old browser can't open the lists
export const findPostcode = async (c, code) => {
  try { const d = await (ready[c] ||= open(c)), x = d.map.get(code.replace(/[\s-]/g, '').slice(0, d.n)); return x ? { towns: x[0].split('^'), region: x[1] } : null; } catch { return null; }
};
