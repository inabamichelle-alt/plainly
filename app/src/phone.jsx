// One phone form for the whole app: the country fills in the calling code, and the number must match that country's format
import { useState } from 'preact/hooks';
import { getCountries, getCountryCallingCode, getExampleNumber, parsePhoneNumberFromString as parse, validatePhoneNumberLength } from 'libphonenumber-js/min';
import examples from 'libphonenumber-js/examples.mobile.json';
import { ADDRESSES } from './addresses.js';
import { SERVED_CODES, countryName } from './address.jsx';
import { Btn, Field, Select } from './ui.jsx';

const all = getCountries().filter((c) => ADDRESSES[c]).sort((x, y) => ADDRESSES[x][0].localeCompare(ADDRESSES[y][0], 'en')), served = all.filter((c) => SERVED_CODES.includes(c)), others = all.filter((c) => !SERVED_CODES.includes(c));
export const callingCode = (c) => '+' + getCountryCallingCode(c);
export const phoneCountry = (c) => (all.includes(c) ? c : 'FR');
const plus = (t) => t.trim().replace(/^00\s*/, '+');
const national = (p) => p.formatInternational().replace(/^\+\d+\s*/, '');
const digits = (x) => x.replace(/\D/g, '');
export const examplePhone = (c) => national(getExampleNumber(c, examples));
// The digits people dial in front at home, such as the 0 in 06, which are not part of the international number
const inFront = (c) => { const p = getExampleNumber(c, examples), n = digits(p.formatNational()), i = digits(national(p)); return n !== i && n.endsWith(i) ? n.slice(0, -i.length) : ''; };
const read = (c, v) => { const p = parse(plus(v), c); return p && p.isValid() && '+' + p.countryCallingCode === callingCode(c) ? p : null; };

// Any number is fine, as long as it fits the chosen country
export const checkPhone = ({ c, v = '' }) => {
  const t = v.trim(), ex = ` Example: ${examplePhone(c)}.`;
  if (!t) return 'Type your phone number.';
  if (/[^\d\s()+./\-\u2010-\u2015\u00a0]/.test(t)) return 'A phone number can only have digits.' + ex;
  if (read(c, t)) return '';
  const p = parse(plus(t), c), len = validatePhoneNumberLength(plus(t), c);
  if (p && '+' + p.countryCallingCode !== callingCode(c)) return `This number starts with +${p.countryCallingCode}, but ${countryName(c)} uses ${callingCode(c)}. Check the country or the number.`;
  return (len === 'TOO_LONG' ? `This number is too long for ${countryName(c)}.` : len === 'TOO_SHORT' || len === 'NOT_A_NUMBER' ? `This number is too short for ${countryName(c)}.` : `This doesn't look like a phone number in ${countryName(c)}.`) + ex;
};
export const formatPhone = ({ c, v = '' }) => read(c, v)?.formatInternational() || `${callingCode(c)} ${v.trim()}`;
export const maskPhone = (t) => `${t.split(' ')[0]} ••• •• ${digits(t).slice(-4).replace(/(..)(..)/, '$1 $2')}`;

// value: { c: country code, v: what was typed }
export function PhoneForm({ value: { c, v = '' }, err, onChange }) {
  const [moved, setMoved] = useState(''), front = inFront(c);
  // A number pasted with its own calling code chooses the country by itself
  const type = (t) => {
    const p = /^\s*(\+|00)/.test(t) && parse(plus(t), c);
    if (!p || !p.isValid()) { setMoved(''); return onChange({ c, v: t }); }
    const to = '+' + p.countryCallingCode === callingCode(c) ? c : all.includes(p.country) ? p.country : null;
    if (!to) return onChange({ c, v: t });
    setMoved(to === c ? '' : to); onChange({ c: to, v: national(p) });
  };
  return <><Select req label="Country of your phone number" value={c} onChange={(n) => { setMoved(''); onChange({ c: n, v }); }} groups={[['Countries where Plainly works', served], ['Other countries', others]].map(([g, l]) => [g, l.map((x) => [x, `${ADDRESSES[x][0]} (${callingCode(x)})`])])} />
    <div class="field"><Field req label="Phone number" type="tel" inputmode="tel" pre={callingCode(c)} value={v} max={24} error={err} hint={`For example ${examplePhone(c)}${front ? `, with or without the ${front} in front` : ''}`} onInput={type} />
      <p class="note" role="status">{moved && `We chose ${countryName(moved)}, to match your number.`}</p></div>
    {!v && <Btn small kind="second" onClick={() => onChange({ c, v: examplePhone(c) })}>Use an example number</Btn>}</>;
}
