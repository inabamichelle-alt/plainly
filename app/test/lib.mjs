import { chromium } from 'playwright-core';
export const start = async (o = {}) => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, deviceScaleFactor: o.dpr || 1, acceptDownloads: true, reducedMotion: 'reduce' });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', (e) => errors.push(String(e.stack).slice(0, 400))); p.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text()));
  p.setDefaultTimeout(4000); await p.goto('file://' + process.cwd() + '/dist/index.html');
  const T = {
    p, b, ctx, errors, shot: (n) => p.screenshot({ path: `shots/${n}.png` }),
    tap: async (t, exact = false) => { await p.waitForTimeout(30); const L = p.locator(session(t)); void L; const r = p.getByRole('button', { name: t, exact }).or(p.getByRole('radio', { name: t, exact })).or(p.getByRole('switch', { name: t, exact })).or(p.getByRole('checkbox', { name: t, exact })).first(); await r.click(); await p.waitForTimeout(40); },
    fill: async (l, v) => { await p.getByLabel(l).first().fill(v); await p.waitForTimeout(20); },
    text: () => p.evaluate(() => (document.querySelector('.sheet') ? document.querySelector('.sheet').innerText + '\n' : '') + document.querySelector('.app').innerText),
    has: async (s) => { const t = (await T.text()).replace(/\s+/g, ' '); return s instanceof RegExp ? s.test(t) : t.includes(s); },
    go: async (r, q = {}) => { await p.evaluate(([r, q]) => __plainly.go(r, q), [r, q]); await p.waitForTimeout(60); },
    st: (f, a) => p.evaluate(f, a),
    nina: async () => { await T.tap('Explore as Nina'); await p.getByLabel('Your 6-digit passcode').fill('246810'); await p.waitForTimeout(80); },
    face: async () => T.tap('Use fingerprint or face'),
  };
  return T;
};
const session = () => 'body';
