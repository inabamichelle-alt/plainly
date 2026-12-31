// How money grows, month by month (SDD page 5: SAVE-8 and SAVE-9). Everything comes from the list of movements and today's balance
import { S } from './store.js';
import { TODAY, MONTHS, diffDays, lastDay } from './lib.js';

export const isInterest = (l) => l.name.startsWith('Interest');
export const monthOf = (ym, short) => (short ? MONTHS[+ym.slice(5) - 1].slice(0, 3) + (short === 'year' ? ' ' + ym.slice(0, 4) : '') : `${MONTHS[+ym.slice(5) - 1]} ${ym.slice(0, 4)}`);
const step = (ym, n) => { const k = +ym.slice(0, 4) * 12 + +ym.slice(5) - 1 + n; return `${Math.floor(k / 12)}-${String((k % 12) + 1).padStart(2, '0')}`; };
export const NOW_MONTH = TODAY.slice(0, 7);
// One line for each month, worked out backwards from today: start + in - out + gain = end
export const months = (log, bal, gain = isInterest) => {
  if (!log.length) return [];
  const first = log.reduce((a, l) => (l.ts < a ? l.ts : a), log[0].ts).slice(0, 7), out = []; let end = bal;
  for (let ym = NOW_MONTH; ym >= first; ym = step(ym, -1)) {
    const x = { ym, end, in: 0, out: 0, gain: 0 }; for (const l of log) if (l.ts.startsWith(ym)) { if (gain(l)) x.gain += l.amt; else if (l.amt > 0) x.in += l.amt; else x.out -= l.amt; }
    x.start = end - x.in + x.out - x.gain; end = x.start; out.unshift(x);
  }
  return out;
};
export const SPANS = [[3, '3 months'], [6, '6 months'], [12, '12 months'], [0, 'Since the start']];
export const spansFor = (all) => SPANS.filter(([n]) => !n || n < all.length);
export const total = (l) => ({ start: l[0].start, end: l[l.length - 1].end, in: l.reduce((a, x) => a + x.in, 0), out: l.reduce((a, x) => a + x.out, 0), gain: l.reduce((a, x) => a + x.gain, 0) });
export const saveMonths = () => months(S().save.log, S().save.bal);
export const earnedIn = (n) => { const l = saveMonths().slice(-n); return l.length ? total(l).gain : 0; };
// Interest of this month, day by day until yesterday. It is paid on the last day
export const building = () => { const v = S().save, x = saveMonths().slice(-1)[0]; if (!x) return 0; const from = `${NOW_MONTH}-01`; let sum = 0, b = x.start; const n = diffDays(from, TODAY); for (let d = 1; d <= n; d++) { for (const l of v.log) if (l.ts.startsWith(`${NOW_MONTH}-${String(d).padStart(2, '0')}`)) b += l.amt; sum += b; } return Math.max(0, Math.round((sum * v.rate) / 36500)); };
export const payDay = () => `${NOW_MONTH}-${lastDay(+NOW_MONTH.slice(0, 4), +NOW_MONTH.slice(5))}`;
