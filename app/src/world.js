// Countries, currencies and the sums behind them (SDD page 5: CURR, INTL, TRAV). Nothing is looked up online.
import { S, rateOf, unit, cash, inEur } from './store.js';
import { RATES } from './data.js';
import { ADDRESSES } from './addresses.js';
import { countryName } from './address.jsx';
import { TODAY, addDays, dow, rng, parseAmount, holiday, longDay, eur } from './lib.js';

export const CUR = Object.keys(RATES);
export const nm = (c, many) => (c === 'EUR' ? (many ? 'euros' : 'euro') : RATES[c][many ? 3 : 2]);
export const pre = (c) => (c === 'EUR' ? '€' : RATES[c][0].trim());
export const rateText = (from, to, r = {}) => { const a = r?.[from] ?? rateOf(from), b = r?.[to] ?? rateOf(to), k = b / a, one = from === 'EUR' ? '€1.00' : cash(from, unit(from)), d = to !== 'EUR' && k >= 20 ? 2 : k < 0.1 ? 5 : 4; return `${one} = ${to === 'EUR' ? '€' : RATES[to][0]}${String(+k.toFixed(d)).replace(/^(\d+\.\d)$/, '$10').replace(/^(\d+)$/, k < 100 ? '$1.00' : '$1')}`; };
export const parseIn = (c, raw) => { const p = parseAmount(String(raw).replace(/[£$¥a-z]/gi, '')); if (!p.cents) return p.error?.includes('€0.00') ? { error: 'Type an amount above zero.' } : p; if (unit(c) === 1) return p.cents % 100 ? { error: `${nm(c, 1)} have no decimals. Type a whole number.` } : { ...p, n: p.cents / 100 }; return { ...p, n: p.cents }; };
export const plainAmt = (c, n) => (n / unit(c)).toFixed(unit(c) === 1 ? 0 : 2);
// The fee is 0.5% of what the customer pays, at least €0.50. For €200.00: €1.00, and €199.00 at 0.85 is £169.15
export const quote = (from, to, pay, r = {}) => { const a = r?.[from] ?? rateOf(from), b = r?.[to] ?? rateOf(to), v = (pay / unit(from) / a) * 100, fee = Math.max(50, Math.round(v * 0.005 + 1e-9)), get = Math.max(0, Math.floor(((v - fee) / 100) * b * unit(to) + 1e-6)); return { from, to, pay, get, fee, eurv: Math.round(v), pct: Math.round((fee / v) * 100) }; };
// The smallest payment that gives the other person exactly this amount
export const quoteFor = (from, to, get, r = {}) => { const a = r?.[from] ?? rateOf(from), b = r?.[to] ?? rateOf(to), net = (get / unit(to) / b) * 100; let pay = Math.max(1, Math.floor((Math.max(net + 50, net / 0.995) / 100) * a * unit(from)) - 3), q; do { q = quote(from, to, pay++, r); } while (q.get < get); return { ...q, get }; };

// One year of invented daily rates. It ends at today's rate and touches the lowest and highest of the year once
const made = {};
export const history = (c) => {
  if (made[c]) return made[c]; const [, end, , , lo, hi] = RATES[c], r = rng(c.charCodeAt(0) * 971 + c.charCodeAt(1) * 31), w = [0]; for (let i = 1; i < 366; i++) w.push(w[i - 1] * 0.985 + (r() - 0.5));
  const s = w.map((_, i) => { const l = w.slice(Math.max(0, i - 4), i + 5); return l.reduce((a, b) => a + b, 0) / l.length; }), e = s[365], up = Math.max(...s) - e || 1, dn = e - Math.min(...s) || 1;
  return (made[c] = s.map((v, i) => ({ d: addDays(TODAY, i - 365), v: v >= e ? end + ((v - e) / up) * (hi - end) : end - ((e - v) / dn) * (end - lo) })));
};

// ---------- Where money can be sent ----------
const nonEuro = { GB: 'GBP', US: 'USD', CH: 'CHF', PL: 'PLN', SE: 'SEK', JP: 'JPY', BR: 'BRL' };
export const SENDS = Object.keys(nonEuro), curOf = (c) => nonEuro[c] || (EURO.includes(c) ? 'EUR' : null);
export const EURO = 'AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' ');
const only = (n, what) => (v) => (v.replace(/\D/g, '').length === n ? '' : what);
const iban = (n, c, where) => (v) => { const t = v.toUpperCase().replace(/\s/g, ''); let r = 0; if (!t.startsWith(c)) return `An IBAN from ${countryName(c)} starts with ${c}.`; if (t.length !== n) return `An IBAN from ${countryName(c)} has ${n} characters. This one has ${t.length}. ${where}`; for (const ch of (t.slice(4) + t.slice(0, 4)).replace(/[A-Z]/g, (x) => x.charCodeAt(0) - 55)) r = (r * 10 + +ch) % 97; return r === 1 ? '' : 'Something is mistyped. Compare each group of four with the IBAN you were given.'; };
const aba = (v) => { const d = v.replace(/\D/g, ''); if (d.length !== 9) return 'A routing number has 9 digits. It is at the bottom left of a check, or in the other bank\'s app.'; return [...d].reduce((a, x, i) => a + +x * [3, 7, 1][i % 3], 0) % 10 ? 'This routing number is mistyped. Compare it with the one you were given.' : ''; };
// The details each country needs: key, label, hint, check, example
export const NEEDS = {
  GB: [['sort', 'Sort code', '6 digits, on a bank card or statement', only(6, 'A sort code has 6 digits, for example 60-16-13. It is on a bank card or statement.'), '60-16-13'], ['acc', 'Account number', '8 digits, on a bank card or statement', only(8, 'An account number in the United Kingdom has 8 digits. It is on a bank card or statement.'), '31926819']],
  US: [['route', 'Routing number', '9 digits, also called ABA', aba, '021000021'], ['acc', 'Account number', '4 to 17 digits, on a statement', (v) => (/^\d{4,17}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'An account number in the United States has 4 to 17 digits. It is on a statement.'), '000123456789'], ['addr', 'Address of the person', 'Banks in the United States ask for it', (v) => (v.trim().length > 7 ? '' : 'Type the street, the city, the state and the ZIP code.'), '8 Example Street, Springfield, IL 62701']],
  CH: [['iban', 'IBAN', '21 characters, starts with CH', iban(21, 'CH', 'It is in the other bank\'s app or on a statement.'), 'CH93 0076 2011 6238 5295 7']],
  PL: [['iban', 'IBAN', '28 characters, starts with PL', iban(28, 'PL', 'It is in the other bank\'s app or on a statement.'), 'PL61 1090 1014 0000 0712 1981 2874']],
  SE: [['iban', 'IBAN', '24 characters, starts with SE', iban(24, 'SE', 'It is in the other bank\'s app or on a statement.'), 'SE45 5000 0000 0583 9825 7466']],
  JP: [['bank', 'Bank code', '4 digits, on the bank book', only(4, 'A bank code in Japan has 4 digits. It is on the first page of the bank book.'), '0001'], ['branch', 'Branch code', '3 digits, next to the bank code', only(3, 'A branch code has 3 digits. It is next to the bank code.'), '001'], ['acc', 'Account number', '7 digits', only(7, 'An account number in Japan has 7 digits. If it is shorter, put zeros in front.'), '1234567']],
  BR: [['bank', 'Bank number', '3 digits, on the card or in the app', only(3, 'A bank number in Brazil has 3 digits. It is on the card or in the other bank\'s app.'), '999'], ['branch', 'Branch (agência)', '4 digits', only(4, 'A branch has 4 digits. Leave out the check digit after the hyphen.'), '0001'], ['acc', 'Account with check digit', 'For example 12345-6', (v) => (/^\d{4,12}-?[\dxX]$/.test(v.trim()) ? '' : 'Type the account with its last digit, for example 12345-6.'), '12345-6'], ['cpf', 'CPF, the tax number', '11 digits. Banks in Brazil need it', (v) => { const d = v.replace(/\D/g, ''); return d.length === 11 ? '' : 'A CPF has 11 digits. The person you are paying knows it by heart, or finds it on their identity card.'; }, '000.000.001-91']],
};
export const EXAMPLE = { GB: 'Oliver Hart', US: 'Emma Collins', CH: 'Luca Keller', PL: 'Zofia Nowak', SE: 'Elsa Lind', JP: 'Haruka Sato', BR: 'Rafael Costa' };
export const PURPOSE = { JP: 1, BR: 1 }, REASONS = [['family', 'Helping family or a friend'], ['own', 'My own account'], ['work', 'Paying for work or a service'], ['home', 'Rent or property'], ['gift', 'A gift'], ['study', 'Studies']];
export const THEIRFEE = { US: 1, BR: 1, JP: 1 };
export const whereIs = (a) => `${countryName(a.c).replace(/^the /, 'The ')}, in ${nm(a.cur, 1)}`;
export const accountLine = (a) => NEEDS[a.c]?.filter(([k]) => a.v[k] && k !== 'addr').map(([k, l]) => `${l.replace(/,.*/, '')} ${a.v[k]}`).join(', ') || '';

// ---------- When it arrives ----------
const OFF = { GB: { '2027-03-26': 'Good Friday', '2027-03-29': 'Easter Monday', '2027-05-03': 'the May bank holiday', '2027-05-31': 'the spring bank holiday', '2027-08-30': 'the summer bank holiday' }, US: { '2027-05-31': 'Memorial Day', '2027-06-18': 'Juneteenth', '2027-07-05': 'Independence Day', '2027-09-06': 'Labor Day', '2027-11-25': 'Thanksgiving' }, CH: { '2027-03-26': 'Good Friday', '2027-03-29': 'Easter Monday', '2027-05-06': 'Ascension Day', '2027-05-17': 'Whit Monday' }, PL: { '2027-03-29': 'Easter Monday', '2027-05-03': 'Constitution Day', '2027-05-27': 'Corpus Christi' }, SE: { '2027-03-26': 'Good Friday', '2027-03-29': 'Easter Monday', '2027-05-06': 'Ascension Day', '2027-06-25': 'Midsummer Eve' }, JP: { '2027-03-22': 'Vernal Equinox Day', '2027-04-29': 'Showa Day', '2027-05-03': 'Constitution Day', '2027-05-04': 'Greenery Day', '2027-05-05': "Children's Day" }, BR: { '2027-03-26': 'Good Friday', '2027-04-21': 'Tiradentes Day', '2027-05-27': 'Corpus Christi' } };
// Working days each route takes, and the time in Brussels
const ROUTE = { GB: [0, '12:30'], PL: [0, '16:00'], SE: [1, '12:00'], CH: [1, '12:00'], US: [1, '17:00'], BR: [1, '18:00'], JP: [2, '08:00'] };
export const arrival = (c, from = TODAY) => {
  const [n, time] = ROUTE[c] || [1, '17:00'], why = []; let d = from, left = n;
  const shut = (x) => { if (dow(x) === 0 || dow(x) === 6) return true; const h = OFF[c]?.[x] || (['01-01', '12-25'].includes(x.slice(5)) && holiday(x)); if (h) why.push([x, h]); return !!h; };
  while (shut(d)) d = addDays(d, 1); while (left > 0) { d = addDays(d, 1); if (!shut(d)) left--; }
  return { d, time, why: why.map(([x, h]) => `${longDay(x)} is a bank holiday in ${countryName(c)} (${h}).`).join(' ') };
};

// ---------- Travel ----------
const AREA = { 'North America': 'US CA MX GT BZ HN SV NI CR PA CU DO HT JM BS BB TT GD LC VC AG DM KN AI AW BM BQ CW GL GP KY MQ MS PR SX TC VG VI BL MF PM', 'South America': 'BR AR CL CO PE EC BO PY UY VE GY SR GF FK', Asia: 'JP CN IN TH VN ID MY SG PH KR TW HK MO LK NP BT BD MV MM KH LA BN TL MN KZ KG UZ TM TJ AF PK IR IQ IL PS JO LB SY SA AE QA BH KW OM YE GE AM AZ TR IO', Africa: 'MA TN DZ EG LY SN ML BF NE NG GH CI TG BJ GN GW GM SL LR CV MR CM GA CG CD CF TD GQ ST AO ZA NA BW ZW ZM MW MZ TZ KE UG RW BI ET ER DJ SO SD SS MG MU SC KM RE YT EH LS SZ SH', Oceania: 'AU NZ FJ PG SB VU NC PF WS TO KI TV NR PW MH FM GU MP AS CK NU TK WF NF CC CX' };
const areaOf = {}; for (const [a, l] of Object.entries(AREA)) for (const c of l.split(' ')) areaOf[c] = a;
export const regionOf = (c) => areaOf[c] || 'Europe';
const SOS = { GB: '999 or 112', US: '911', CA: '911', MX: '911', JP: '110 for the police, 119 for an ambulance', BR: '190 for the police, 192 for an ambulance', CH: '117 for the police, 144 for an ambulance', AU: '000', IN: '112', TH: '191 for the police, 1669 for an ambulance', TR: '112', MA: '19 for the police, 15 for an ambulance' }, EU = [...EURO, 'CZ', 'DK', 'HU', 'PL', 'RO', 'SE', 'NO', 'IS', 'LI'];
export const sos = (c) => SOS[c] || (EU.includes(c) ? '112' : ''), inEU = (c) => EU.includes(c) || c === 'CH';
export const allCountries = Object.keys(ADDRESSES).filter((c) => c !== 'BE').sort((x, y) => ADDRESSES[x][0].localeCompare(ADDRESSES[y][0], 'en'));
export const tripCountries = (first) => [['Often chosen', first.map((c) => [c, ADDRESSES[c][0]])], ['All countries', allCountries.filter((c) => !first.includes(c)).map((c) => [c, ADDRESSES[c][0]])]];
export const freeCash = () => Math.max(0, 5 - S().txs.filter((t) => t.type === 'cash' && t.ts >= '2027-03-01' && t.status === 'done').length);
export { inEur, cash, eur, countryName };
