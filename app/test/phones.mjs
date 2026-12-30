// Every country: its example number passes in each way people write it, and an empty, short, long or foreign one is refused
import { build } from 'esbuild'; import { mkdtempSync } from 'node:fs'; import { tmpdir } from 'node:os';
const out = mkdtempSync(tmpdir() + '/tel-') + '/a.mjs'; await build({ stdin: { contents: "export * from './src/phone.jsx'; export { ADDRESSES } from './src/addresses.js'", resolveDir: '.' }, bundle: true, format: 'esm', platform: 'node', outfile: out, jsx: 'automatic', jsxImportSource: 'preact', loader: { '.json': 'json', '.woff2': 'dataurl' }, logLevel: 'error', banner: { js: 'globalThis.addEventListener ||= () => {}; globalThis.document ||= { addEventListener() {}, documentElement: {} }; globalThis.history ||= {}; globalThis.window ||= globalThis;' } });
const m = await import(out), bad = [], none = []; let n = 0;
for (const c in m.ADDRESSES) {
  if (m.phoneCountry(c) !== c) { none.push(m.ADDRESSES[c][0]); continue; } n++;
  const e = m.examplePhone(c), cc = m.callingCode(c), intl = m.formatPhone({ c, v: e });
  for (const v of [e, e.replace(/\D/g, ''), e.replace(/\s/g, '-'), `${cc} ${e}`, `00${cc.slice(1)}${e.replace(/\D/g, '')}`]) { const x = m.checkPhone({ c, v }); if (x) bad.push([c, v, x]); else if (m.formatPhone({ c, v }) !== intl) bad.push([c, v, m.formatPhone({ c, v }), intl]); }
  for (const v of ['', ' ', '1', '12345678901234567890', 'abc', e + 'x']) if (!m.checkPhone({ c, v })) bad.push([c, v, 'accepted']);
  if (!intl.startsWith(cc + ' ') || !m.maskPhone(intl).startsWith(cc + ' •••')) bad.push([c, intl, m.maskPhone(intl)]);
}
for (const [c, v, ok] of [['FR', '01 23 45 67 89', 1], ['FR', '+33 (0)6 12 34 56 78', 1], ['BE', '02 555 12 12', 1], ['ES', '612 34 56 78', 1], ['ES', '112 34 56 78', 0], ['IT', '06 1234 5678', 1], ['US', '(201) 555-0123', 1], ['US', '123 456 7890', 0], ['GB', '020 7946 0958', 1], ['PT', '912 345 67', 0], ['BR', '11 96123-4567', 1]]) if (!m.checkPhone({ c, v }) !== !!ok) bad.push([c, v, m.checkPhone({ c, v })]);
console.log(`${n} countries, ${bad.length} problems. No phone code of their own: ${none.join(', ')}`); bad.slice(0, 15).forEach((x) => console.log(JSON.stringify(x))); process.exit(bad.length ? 1 : 0);
