// Behaviour tests. Each one starts with a clean browser: node test/run.mjs [code ...], or a part of all of them: node test/run.mjs 1/3
import { chromium } from 'playwright-core';
import { readdirSync } from 'node:fs';
const t0 = Date.now(), tests = []; globalThis.T = (code, what, fn, o = {}) => tests.push({ code, what, fn, o });
for (const f of readdirSync('test/cases').sort()) await import('./cases/' + f);
const want = process.argv.slice(2), part = want[0]?.match(/^(\d)\/(\d)$/), list = part ? tests.filter((t, i) => i % +part[2] === +part[1] - 1) : want.length ? tests.filter((t) => want.some((w) => t.code.split(' ').includes(w) || t.code.startsWith(w + '-') )) : tests;
const br = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const url = 'file://' + process.cwd() + '/dist/index.html', bad = [];
const one = async (t) => {
  const o = t.o, ctx = await br.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, acceptDownloads: true, reducedMotion: 'reduce', javaScriptEnabled: !o.nojs });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  if (!o.slow) await ctx.addInitScript(() => { window.__fast = true; }); if (o.init) await ctx.addInitScript(o.init);
  const p = await ctx.newPage(), errs = []; p.setDefaultTimeout(1500);
  p.on('pageerror', (e) => errs.push(String(e.stack).slice(0, 300))); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  const scope = async () => ((await p.locator('.sheet').count()) ? p.locator('.sheet') : p.locator('.app'));
  const a = {
    p, ctx, errs, w: (ms = 40) => p.waitForTimeout(ms),
    tap: async (...names) => { for (const n of names) { const s = await scope(), e = typeof n === 'string' && n.startsWith('='), nm = e ? n.slice(1) : n; let l = s.locator('button, [role=radio], [role=switch], [role=checkbox], a.link').filter(e ? { hasText: new RegExp('^\\s*' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$') } : { hasText: nm }); if (!(await l.count())) l = s.getByRole('button', { name: nm }); try { await l.first().click(); } catch (x) { throw new Error(`can't tap "${n}". On screen: ${(await a.text()).slice(0, 260)}`); } await p.waitForTimeout(45); } },
    fill: async (l, v) => { const s = await scope(); try { await s.getByLabel(l).first().fill(v); } catch { throw new Error(`no field "${l}". On screen: ${(await a.text()).slice(0, 260)}`); } await p.waitForTimeout(25); },
    text: () => p.evaluate(() => ((document.querySelector('.sheet')?.innerText || '') + ' ' + (document.querySelector('.app')?.innerText || '')).replace(/\s+/g, ' ')),
    see: async (...x) => { const end = Date.now() + 1500; for (const s of x) for (;;) { const t = await a.text(); if (s instanceof RegExp ? s.test(t) : t.includes(s)) break; if (Date.now() > end) throw new Error(`missing "${s}". On screen: ${t.slice(0, 420)}`); await p.waitForTimeout(50); } },
    not: async (...x) => { const t = await a.text(); for (const s of x) if (s instanceof RegExp ? s.test(t) : t.includes(s)) throw new Error(`should not show "${s}"`); },
    go: async (r, q = {}) => { await p.evaluate(([r, q]) => __plainly.go(r, q), [r, q]); await p.waitForTimeout(50); },
    st: (f, x) => p.evaluate(f, x), is: (got, exp, l = '') => { if (JSON.stringify(got) !== JSON.stringify(exp)) throw new Error(`${l} expected ${JSON.stringify(exp)}, got ${JSON.stringify(got)}`); },
    face: () => a.tap('Use fingerprint or face'), bal: (k = 'main') => p.evaluate((k) => __plainly.S().accounts[k].bal, k), reload: async () => { await p.waitForTimeout(160); await p.reload(); await p.waitForTimeout(80); },
  };
  try {
    await p.goto(url, { timeout: 15000 }); if (!o.raw) { await a.tap('Explore as Nina'); await a.fill('Your 6-digit passcode', '246810'); await a.w(60); }
    await t.fn(a); if (errs.length && !o.errs) throw new Error('console: ' + errs[0]);
  } catch (e) { bad.push(t.code); console.log(`FAIL ${t.code} ${t.what}\n     ${e.message.slice(0, 700)}${errs.length ? "\n     console: " + errs[0].slice(0, 300) : ""}`); }
  await ctx.close();
};
const q = [...list]; await Promise.all(Array.from({ length: 8 }, async () => { while (q.length) await one(q.shift()); }));
await br.close(); console.log(`${Math.round((Date.now() - t0) / 1000)} s. `+`${list.length - bad.length} of ${list.length} passed.${bad.length ? ' Failed: ' + bad.join(', ') : ''}`); process.exit(bad.length ? 1 : 0);
