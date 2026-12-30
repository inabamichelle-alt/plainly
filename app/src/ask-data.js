import { S, m } from './store.js';
import { eur } from './lib.js';
export { S, spending, period, total, afterBills, catInfo, allSpendCats, upcoming } from './store.js';
export const eurH = (c, always) => (always ? eur(c) : m(c));
