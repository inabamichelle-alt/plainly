// One address form for the whole app: the country decides which fields appear, in which order, and which are required
import { useEffect, useRef, useState } from 'preact/hooks';
import { ADDRESSES } from './addresses.js';
import { LOOKUP, findPostcode } from './lookup.js';
import { Btn, Field, LinkBtn, Select } from './ui.jsx';

export const SERVED = ['France', 'Belgium', 'Germany', 'Spain', 'Portugal', 'Italy', 'the Netherlands', 'Luxembourg', 'Ireland', 'Austria'];
const THE = 'US GB NL PH BS GM AE MV MH KM CF CG CD DO FK FO KY SB SC TC VG VI CK MP TF IO'.split(' ');
export const countryName = (c) => (THE.includes(c) ? 'the ' : '') + ADDRESSES[c][0];
const all = Object.keys(ADDRESSES).sort((x, y) => ADDRESSES[x][0].localeCompare(ADDRESSES[y][0], 'en'));
export const codeOf = (name) => all.find((c) => ADDRESSES[c][0] === name.replace(/^the /, ''));
export const SERVED_CODES = SERVED.map(codeOf);
const served = all.filter((c) => SERVED_CODES.includes(c)), others = all.filter((c) => !SERVED_CODES.includes(c));

const CITY = { district: 'District', suburb: 'Suburb', city: 'City' }, ZIP = { zip: 'ZIP code', eircode: 'Eircode', pin: 'PIN code' };
const REGION = { state: 'State', county: 'County', department: 'Department', island: 'Island', parish: 'Parish', emirate: 'Emirate', prefecture: 'Prefecture', oblast: 'Region', area: 'Area', district: 'District', do_si: 'Province or city' };
const PART = { district: 'District', townland: 'Townland', village_township: 'Village or township', neighborhood: 'Neighbourhood' };
export const parts = (c) => {
  const [, lines, req, , ex, types, subs] = ADDRESSES[c], [ct, st, zt, dt] = types.split('/');
  const label = { A: c === 'JP' ? 'City, street and number' : 'Street and number', B: c === 'US' || c === 'CA' ? 'Apartment, suite or unit' : 'Flat, floor or building', C: CITY[ct] || (c === 'US' ? 'City' : 'Town or city'), S: c === 'CA' ? 'Province or territory' : REGION[st] || 'Province', Z: ZIP[zt] || (c === 'CA' ? 'Postal code' : 'Postcode'), D: PART[dt] || 'Suburb' };
  const list = subs ? subs.split('~').map((x) => (x.includes('=') ? [x.slice(0, x.indexOf('=')), `${x.slice(x.indexOf('=') + 1)}`.replace(/ \([A-Z]{2}\)$/, '') + ` (${x.slice(0, x.indexOf('='))})`] : [x, x])) : null;
  return [...lines.matchAll(/%([ADCSZ])/g)].map((x) => x[1]).flatMap((k) => (k === 'A' ? ['A', 'B'] : [k])).map((k) => ({ k, label: label[k], req: k !== 'B' && req.includes(k), items: k === 'S' ? list : null, ex: k === 'Z' ? ex : '' }));
};
// Accepts a postcode typed without its space or hyphen, or with the country letters in front
export const postcode = (c, v) => {
  const [, , , re, ex] = ADDRESSES[c], ok = (x) => new RegExp(`^(?:${re})$`, 'i').test(x), t = v.trim().toUpperCase().replace(/\s+/g, ' ');
  if (!re || ok(t)) return t;
  const bare = t.replace(/^[A-Z]{1,2}-/, ''), raw = bare.replace(/[\s-]/g, ''); if (ok(bare)) return bare; if (ok(raw)) return raw;
  const shape = ex.replace(/[\s-]/g, ''); if (shape.length === raw.length) { let i = 0; const x = [...ex].map((ch) => (/[\s-]/.test(ch) ? ch : raw[i++])).join(''); if (ok(x)) return x; }
  return null;
};
export const checkAddress = (c, v) => {
  const e = {};
  for (const { k, label, req, items, ex } of parts(c)) {
    const t = (v[k] || '').trim();
    if (!t) { if (req) e[k] = items ? `Choose the ${label.toLowerCase()}.` : `Type the ${label.replace(/^[A-Z](?=[a-z])/, (x) => x.toLowerCase())}.`; }
    else if (k === 'Z' && postcode(c, t) === null) e.Z = `This doesn't look like a ${label === 'ZIP code' || label === 'PIN code' ? label : label.toLowerCase()} in ${countryName(c)}. Example: ${ex}.`;
  }
  return e;
};
export const formatAddress = (c, v) => {
  const val = (k) => (k === 'Z' ? postcode(c, v.Z || '') || (v.Z || '').trim() : (v[k] || '').trim().replace(/\s+/g, ' '));
  const lines = ADDRESSES[c][1].split('|').flatMap((l) => (l.includes('%A') ? [l, '%B'] : [l])).map((l) => (/%/.test(l) && [...l.matchAll(/%([A-Z])/g)].every((x) => !val(x[1])) ? '' : l.replace(/%([A-Z])/g, (_, k) => val(k)).replace(/\s+/g, ' ').replace(/^[\s,-]+|[\s,-]+$/g, '')));
  return [...lines.filter(Boolean), ADDRESSES[c][0]].join(', ');
};
const SAMPLE = { FR: ['Rue Exemple 8', '69002', 'Lyon'], BE: ['Sample Avenue 5', '1000', 'Bruxelles'], DE: ['Beispielweg 8', '10115', 'Berlin'], ES: ['Calle Ejemplo 8', '28039', 'Madrid', 'Madrid'], PT: ['Rua Exemplo 8', '1250-096', 'Lisboa'], IT: ['Via Esempio 8', '00144', 'Roma', 'RM'], NL: ['Voorbeeldstraat 8', '1012 AB', 'Amsterdam'], LU: ['Rue Exemple 8', '1111', 'Luxembourg'], IE: ['8 Example Street', '', 'Dublin', 'Co. Dublin'], AT: ['Beispielweg 8', '1010', 'Wien'], US: ['8 Example Street', '95014', 'Cupertino', 'CA'], GB: ['8 Example Street', 'EC1Y 8SY', 'London'] };
export const sample = (c) => { const [A, Z, C, S] = SAMPLE[c] || ['Example Street 8', ADDRESSES[c][4], 'Sampletown'], v = {}; for (const p of parts(c)) v[p.k] = { A, B: '', Z, C, S: S || (p.items ? p.items[0][0] : 'Sample region'), D: p.req ? 'Sample district' : '' }[p.k]; return v; };

// value: { c: country code, by: { [code]: fields } }. Each country keeps what was typed, so switching back loses nothing
export const fieldsOf = (a) => a.by?.[a.c] || {};
export const focusError = () => setTimeout(() => document.querySelector('#main [aria-invalid=true]')?.focus(), 0);
const OTHER = '*';
export function AddressForm({ value, err = {}, onChange }) {
  const { c } = value, v = fieldsOf(value), now = useRef(), [hit, setHit] = useState(null); now.current = { value, onChange };
  const put = (x) => { const { value: w, onChange: f } = now.current; f({ ...w, by: { ...w.by, [w.c]: { ...fieldsOf(w), ...x } } }); };
  const finds = LOOKUP.includes(c), code = finds && v.Z && postcode(c, v.Z), key = code ? c + code : '';
  // A new postcode fills in the town and the region. One that was already there only brings its list of towns
  const typed = useRef('');
  useEffect(() => {
    if (!key) { setHit(null); return; } let on = true;
    findPostcode(c, code).then((r) => {
      if (!on) return; const fill = typed.current === c; typed.current = ''; setHit({ key, ...r, filled: fill && !!r });
      if (fill && r) put({ C: r.towns.length === 1 ? r.towns[0] : '', free: false, own: false, ...(r.region ? { S: r.region } : {}) });
      // An unknown postcode takes away the town of the old one, but never a town the person typed
      else if (fill && !fieldsOf(now.current.value).own) put({ C: '', S: '', free: false });
    }); return () => { on = false; };
  }, [key]);
  const h = hit?.key === key && key ? hit : null, many = h?.towns?.length > 1 && !v.free && (!v.C || h.towns.includes(v.C));
  const list = parts(c), order = finds ? [...'ZCSDAB'].map((k) => list.find((x) => x.k === k)).filter(Boolean) : list;
  const city = list.find((x) => x.k === 'C')?.label.toLowerCase(), region = list.find((x) => x.k === 'S'), said = !h ? '' : !h.towns ? `We don't have this postcode in our list. Please type the ${city} yourself.` : !h.filled ? '' : h.towns.length > 1 ? `This postcode covers ${h.towns.length} places. Choose yours below.` : `We filled in ${[h.towns[0], region?.items?.find((x) => x[0] === h.region)?.[1]].filter(Boolean).join(', ')}. You can change it.`;
  return <><p class="note">Fields with * are required.</p>
    <Select req label="Country" value={c} onChange={(n) => { typed.current = ''; onChange({ ...value, c: n }); }} groups={[['Countries where Plainly works', served], ['Other countries', others]].map(([g, l]) => [g, l.map((x) => [x, ADDRESSES[x][0]])])} />
    {order.map(({ k, label, req, items, ex }) => (k === 'C' && many
      ? <Select key={c + 'C list'} req={req} label={label} value={v.C || ''} error={err.C && `Choose the ${city}.`} empty={`Choose the ${city}`} onChange={(x) => put(x === OTHER ? { C: '', free: true } : { C: x, own: false })} groups={[['', [...h.towns.map((x) => [x, x]), [OTHER, 'Another place, not in this list']]]]} />
      : items ? <Select key={c + k} req={req} label={label} value={v[k] || ''} error={err[k]} empty={`Choose the ${label.toLowerCase()}`} onChange={(x) => put({ [k]: x })} groups={[['', items]]} />
      : <div class="field" key={c + k}><Field req={req} label={label} value={v[k] || ''} max={k === 'Z' ? 12 : 80} error={err[k]} hint={k === 'B' ? 'Leave empty if you have none' : k === 'Z' && ex ? (finds ? `For example ${ex}. We'll fill in the ${city}.` : `For example ${ex}`) : undefined} autocapitalize={k === 'Z' ? 'characters' : undefined} onInput={(x) => { if (k === 'Z') typed.current = c; put({ [k]: x, ...(k === 'C' ? { own: true } : {}) }); }} />
        {k === 'Z' && finds && <p class="note" role="status">{said}</p>}
        {k === 'C' && v.free && h?.towns?.length > 1 && <LinkBtn onClick={() => put({ C: '', free: false, own: false })}>Choose from the list instead</LinkBtn>}</div>))}
    {!Object.values(v).some((x) => x) && <Btn small kind="second" onClick={() => { typed.current = ''; put(sample(c)); }}>Use an example address</Btn>}</>;
}
