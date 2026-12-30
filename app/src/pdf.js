// A tiny PDF writer, so that statements need no library and no server
import { ask, copy, toast } from './store.js';
const enc = (s) => s.replace(/−/g, '-').replace(/€/g, 'EUR ').replace(/[^\x20-\xff]/g, '?').replace(/([\\()])/g, '\\$1');
export const makePdf = (title, lines) => {
  const pages = [], per = 44; for (let i = 0; i < Math.max(lines.length, 1); i += per) pages.push(lines.slice(i, i + per));
  const objs = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Kids[${pages.map((_, i) => `${4 + i * 2} 0 R`).join(' ')}]/Count ${pages.length}>>`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>'];
  pages.forEach((p, i) => {
    const t = `BT /F1 18 Tf 50 790 Td (${enc('Plainly.  ' + title)}) Tj /F1 10 Tf 0 -18 Td (${enc('Sample from a prototype. Plainly is not a real bank.')}) Tj /F1 11 Tf 0 -10 Td ${p.map((l) => `0 -15 Td (${enc(l)}) Tj`).join(' ')} ET`;
    objs.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5 + i * 2} 0 R>>`, `<</Length ${t.length}>>stream\n${t}\nendstream`);
  });
  let out = '%PDF-1.4\n'; const pos = []; objs.forEach((o, i) => { pos.push(out.length); out += `${i + 1} 0 obj${o}endobj\n`; });
  const x = out.length; out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${pos.map((p) => String(p).padStart(10, '0') + ' 00000 n \n').join('')}trailer<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  return Uint8Array.from(out, (c) => c.charCodeAt(0) & 255);
};
export const saveFile = (name, bytes) => {
  if (window.claude || window.parent !== window) { ask({ title: 'Downloads are off in this preview', text: `The sample file ${name} can be downloaded once the prototype is published on its own page. Everything in it is also on this screen.`, ok: 'OK' }); return; }
  const u = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); toast('Sample PDF downloaded.');
};
