import { start } from './lib.mjs';
const T = await start({ dpr: 1 }); await T.shot('00-welcome'); await T.tap('Explore as Nina'); await T.shot('01-sign'); await T.p.getByLabel('Your 6-digit passcode').fill('246810'); await T.p.waitForTimeout(200);
const full = async (n) => { const h = await T.p.evaluate(() => document.getElementById('main').scrollHeight + 110); await T.p.setViewportSize({ width: 390, height: Math.max(844, Math.min(h, 4000)) }); await T.p.waitForTimeout(80); await T.shot(n); await T.p.setViewportSize({ width: 390, height: 844 }); };
await T.shot('02-home'); await full('02-home-full');
for (const [n, r, q] of [['03-payments', 'payments'], ['04-cards', 'cards'], ['05-ask', 'ask'], ['06-account', 'my-account'], ['07-send', 'send'], ['08-spending', 'spending'], ['09-bills', 'bills'], ['10-tx', 'transactions'], ['11-help', 'help'], ['12-personal', 'personal-details'], ['13-trends', 'trends'], ['14-budget', 'budget']]) { await T.go(r, q); await full(n); }
await T.st(() => __plainly.go('tx', { id: __plainly.S().txs[1].id })); await full('15-txdetail');
console.log(T.errors); await T.b.close();
