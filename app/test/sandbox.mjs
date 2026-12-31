// Opens the built file inside a locked-down frame, like a private preview does
import { chromium } from 'playwright-core'; import { readFileSync } from 'node:fs';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await b.newPage({ viewport: { width: 390, height: 800 } }), e = []; p.on('pageerror', (x) => e.push(String(x)));
const html = readFileSync('dist/index.html', 'utf8');
await p.route('http://preview.test/**', (r) => r.fulfill({ contentType: 'text/html', body: r.request().url().endsWith('/app') ? html : '<iframe sandbox="allow-scripts" src="/app" style="width:390px;height:780px;border:0"></iframe>' }));
await p.goto('http://preview.test/');
const f = p.frameLocator('iframe'); await f.getByRole('button', { name: 'Explore as Nina' }).click(); await f.getByLabel('Your 6-digit passcode').fill('246810'); await f.getByText('Hello Nina, you have').waitFor(); await f.getByRole('button', { name: 'Cards', exact: true }).click(); await f.getByText('Freeze card').waitFor(); await p.waitForTimeout(500); await f.getByRole('button', { name: 'Where it works' }).click(); await p.waitForTimeout(500); await f.getByRole('button', { name: 'Back' }).click(); await f.getByText('Freeze card').waitFor();
await f.locator('.tabs button', { hasText: 'Home' }).click(); await f.getByRole('button', { name: 'My account' }).click(); await f.getByRole('button', { name: 'Account details and documents' }).click(); await f.getByRole('button', { name: 'Proof of account' }).click(); await f.getByRole('button', { name: 'Download' }).click(); await f.getByText('Downloads are off in this preview').waitFor();
console.log('Works inside a locked frame. Errors:', e.length, e[0] || ''); await b.close();
