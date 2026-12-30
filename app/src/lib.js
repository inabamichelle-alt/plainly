// Dates, money, IBANs. The demo day never moves by itself (SDD page 3).
export const TODAY = '2027-03-18', NOW = '10:30';
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const D = (s) => new Date(s.slice(0, 10) + 'T12:00:00Z');
const iso = (d) => d.toISOString().slice(0, 10);
export const addDays = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
export const diffDays = (a, b) => Math.round((D(b) - D(a)) / 864e5);
export const dow = (s) => D(s).getUTCDay();
export const lastDay = (y, m) => new Date(Date.UTC(y, m, 0, 12)).getUTCDate();
// Same day next month; shorter months use their last day (SEND-E13)
export const addMonths = (s, n, day = +s.slice(8, 10)) => {
  const t = +s.slice(0, 4) * 12 + +s.slice(5, 7) - 1 + n, y = Math.floor(t / 12), m = (t % 12) + 1;
  return `${y}-${String(m).padStart(2, '0')}-${String(Math.min(day, lastDay(y, m))).padStart(2, '0')}`;
};
const easter = (y) => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; return `${y}-${String(Math.floor(n / 31)).padStart(2, '0')}-${String((n % 31) + 1).padStart(2, '0')}`; };
export const holiday = (s) => {
  const md = s.slice(5, 10), e = easter(+s.slice(0, 4));
  return { '01-01': "New Year's Day", '05-01': 'Labour Day', '12-25': 'Christmas Day', '12-26': 'Boxing Day' }[md] || (s === addDays(e, -2) ? 'Good Friday' : s === addDays(e, 1) ? 'Easter Monday' : null);
};
export const working = (s) => dow(s) !== 0 && dow(s) !== 6 && !holiday(s);
export const nextWorking = (s) => { while (!working(s)) s = addDays(s, 1); return s; };
export const prevWorking = (s) => { while (!working(s)) s = addDays(s, -1); return s; };
export const addWorking = (s, n) => { while (n > 0) { s = addDays(s, 1); if (working(s)) n--; } return s; };
export const longDay = (s, year) => `${DAYS[dow(s)]} ${+s.slice(8, 10)} ${MONTHS[+s.slice(5, 7) - 1]}${year || s.slice(0, 4) !== TODAY.slice(0, 4) ? ' ' + s.slice(0, 4) : ''}`;
export const shortDate = (s) => `${+s.slice(8, 10)} ${MONTHS[+s.slice(5, 7) - 1]}${s.slice(0, 4) !== TODAY.slice(0, 4) ? ' ' + s.slice(0, 4) : ''}`;
export const day = (s) => { s = s.slice(0, 10); return s === TODAY ? 'Today' : s === addDays(TODAY, -1) ? 'Yesterday' : s === addDays(TODAY, 1) ? 'Tomorrow' : longDay(s); };
export const monthName = (ym) => `${MONTHS[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;

// Local time of a payment made in another time zone: tz is [place, hours from Brussels] (TRAV-E6)
export const localTime = (t) => (t.tz ? `${String((+t.ts.slice(11, 13) + t.tz[1] + 24) % 24).padStart(2, '0')}:${t.ts.slice(14, 16)}` : t.ts.slice(11, 16));

const nf = new Intl.NumberFormat('en-IE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const eur = (c, sign) => { const a = '€' + nf.format(Math.abs(c) / 100); return c < 0 ? '−' + a : sign && c > 0 ? '+' + a : a; };
export const money = (n, sym) => sym + nf.format(n);

// Accepts a comma or a point. "1.250" and "1,250" are read as 1,250.00 and shown back (page 2).
export const parseAmount = (raw) => {
  const s = String(raw).replace(/[€\s\u00a0]/g, '');
  if (!s) return { empty: true, error: 'Type an amount first.' };
  if (/^[-−]/.test(s)) return { error: "An amount can't be negative. Type it without the minus sign." };
  if (!/^[\d.,]+$/.test(s) || !/\d/.test(s)) return { error: 'Use numbers only, for example 25 or 25.50.' };
  let int, dec = '', read = false;
  const last = Math.max(s.lastIndexOf('.'), s.lastIndexOf(','));
  if (last < 0) int = s;
  else {
    const after = s.length - last - 1, seps = s.replace(/\d/g, '');
    if (after === 3 && /^[1-9]\d{0,2}([.,]\d{3})+$/.test(s) && new Set(seps).size === 1) { int = s.replace(/[.,]/g, ''); read = true; }
    else if (after > 2) return { error: 'An amount has two decimals at most, for example 12.35.' };
    else {
      const head = s.slice(0, last);
      if (/[.,]/.test(head) && !/^\d{1,3}([.,]\d{3})+$/.test(head)) return { error: 'We can\'t read this amount. Try it like this: 1250.00.' };
      int = head.replace(/[.,]/g, ''); dec = s.slice(last + 1); read = /[.,]/.test(head);
    }
  }
  if (int.length > 9) return { error: 'That amount is too large.' };
  const cents = +(int || 0) * 100 + +(dec + '00').slice(0, 2);
  return cents ? { cents, read } : { error: 'Type an amount above €0.00.' };
};

export const IBAN_LEN = { AT: [20, 'Austria'], BE: [16, 'Belgium'], BG: [22, 'Bulgaria'], CY: [28, 'Cyprus'], DE: [22, 'Germany'], EE: [20, 'Estonia'], ES: [24, 'Spain'], FI: [18, 'Finland'], FR: [27, 'France'], GR: [27, 'Greece'], HR: [21, 'Croatia'], IE: [22, 'Ireland'], IT: [27, 'Italy'], LT: [20, 'Lithuania'], LU: [20, 'Luxembourg'], LV: [21, 'Latvia'], MT: [31, 'Malta'], NL: [18, 'the Netherlands'], PT: [25, 'Portugal'], SI: [19, 'Slovenia'], SK: [24, 'Slovakia'] };
// Countries whose IBAN leads to "Send abroad"
export const LATER = { GB: 'the United Kingdom', CH: 'Switzerland', PL: 'Poland', SE: 'Sweden', US: 'the United States', BR: 'Brazil', DK: 'Denmark', NO: 'Norway', CZ: 'Czechia', HU: 'Hungary', RO: 'Romania' };
export const cleanIban = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
export const groups = (s) => cleanIban(s).match(/.{1,4}/g) || [];
export const showIban = (s) => groups(s).join(' ');
const mod97 = (s) => { let r = 0; for (const ch of (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, (c) => c.charCodeAt(0) - 55)) r = (r * 10 + +ch) % 97; return r; };
// Returns { ok, country } or { error, bad: index of the group to look at } (SEND-E3)
export const checkIban = (raw, known = []) => {
  const s = cleanIban(raw), cc = s.slice(0, 2);
  if (!s) return { error: 'Type or paste the IBAN.' };
  if (!/^[A-Z]{2}/.test(s)) return { error: 'An IBAN starts with two letters for the country, for example BE or FR.', bad: 0 };
  if (LATER[cc]) return { error: `This account is in ${LATER[cc]}. It doesn't use the euro, so use "Send abroad" for it.`, bad: 0, abroad: cc };
  const L = IBAN_LEN[cc];
  if (!L) return { error: `We don't know the country code ${cc}. Check the first two letters.`, bad: 0 };
  const near = () => { for (const k of known) { const a = groups(k), b = groups(s); if (a.length === b.length && a[0].slice(0, 2) === cc) { const diff = a.map((g, i) => (g !== b[i] ? i : -1)).filter((i) => i >= 0); if (diff.length === 1) return diff[0]; } } return -1; };
  if (s.length !== L[0]) return { error: `An IBAN from ${L[1]} has ${L[0]} characters. This one has ${s.length}, so ${s.length < L[0] ? 'something is missing' : 'there is something extra'}.`, bad: groups(s).length - 1, length: true };
  if (mod97(s) !== 1) { const b = near(); return { error: b >= 0 ? `Something is wrong in the group ${groups(s)[b]}. Compare it with the IBAN you were given.` : 'Something is mistyped. Compare each group of four with the IBAN you were given.', bad: b }; }
  return { ok: true, country: L[1], iban: s };
};
export const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const lev = (a, b) => {
  if (Math.abs(a.length - b.length) > 3) return 9;
  let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp = p;
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], pp[j - 2] + 1); } pp = p; p = c; }
  return p[b.length];
};
export const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
export const plural = (n, w, ws = w + 's') => `${n} ${n === 1 ? w : ws}`;
export const list = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
let _id = 0;
export const uid = (p = 'x') => p + Date.now().toString(36) + (_id++).toString(36);
