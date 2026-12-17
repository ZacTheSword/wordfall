// Smoke tests: load the built game in headless Chromium and drive it through its test hook (window.__wordfall,
// which only exists on localhost). Network outside this machine is blocked, so the game runs offline:
// no Google Fonts, no Supabase. Any uncaught error or console.error fails the test.
//   npm test            (builds first)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let server, base, browser;

before(async () => {
  server = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});
after(async () => { await browser?.close(); server?.close(); });

// A fresh page on `file`, with outside requests blocked and errors collected.
async function open(file) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR_/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.route(u => !u.href.startsWith(base), r => r.abort());
  await page.goto(`${base}/${file}`);
  await page.waitForFunction(() => window.__wordfall && window.__wordfall.DICT, null, { timeout: 30000 });
  return { page, errors, close: () => ctx.close() };
}

test('the game boots with its dictionary and no errors', async () => {
  const { page, errors, close } = await open('wordfall.html');
  const words = await page.evaluate(() => window.__wordfall.DICT.size);
  assert.ok(words > 20000, `dictionary has ${words} words`);
  await page.waitForTimeout(1500);
  assert.deepEqual(errors, []);
  await close();
});

test('every menu page opens', async () => {
  const { page, errors, close } = await open('wordfall.html');
  for (const id of ['lb', 'quests', 'hist', 'online', 'settings', 'guide', 'shop']) {
    await page.evaluate(id => window.__wordfall.openPage(id), id);
    await page.waitForFunction(id => window.__wordfall.curPage === id, id, { timeout: 10000 });
    await page.waitForTimeout(id === 'shop' ? 3000 : 300);   // the Shop opens behind its trader's door
    const body = await page.locator('#pgBody').innerText();
    assert.ok(body.trim().length > 0, `page ${id} is empty`);
  }
  assert.deepEqual(errors, []);
  await close();
});

test('a solo practice game runs and takes input', async () => {
  const { page, errors, close } = await open('wordfall.html');
  await page.evaluate(() => window.__wordfall.startSolo('practice', true));
  await page.waitForFunction(() => window.__wordfall.game && window.__wordfall.game.me, null, { timeout: 10000 });
  for (let i = 0; i < 6; i++) { await page.keyboard.press('ArrowLeft'); await page.keyboard.press('Space'); await page.waitForTimeout(250); }
  await page.waitForTimeout(1500);
  const st = await page.evaluate(() => { const g = window.__wordfall.game; return { mode: g.mode, placed: g.me.placed, pieces: g.me.pieceCount }; });
  assert.equal(st.mode, 'practice');
  assert.ok(st.placed > 0 || st.pieces > 1, `no pieces landed: ${JSON.stringify(st)}`);
  assert.deepEqual(errors, []);
  await close();
});

test('on a phone, swipes on the board move the piece and a tap rotates it', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.route(u => !u.href.startsWith(base), r => r.abort());
  // A returning player, so the first-visit level picker doesn't cover the board.
  await page.addInitScript(() => { localStorage.setItem('wordfall-level', 'pro'); localStorage.setItem('wordfall-tour', 'done'); });
  await page.goto(`${base}/deploy/site/index.html`);
  await page.waitForFunction(() => window.__wordfall && window.__wordfall.DICT, null, { timeout: 30000 });
  await page.evaluate(() => window.__wordfall.startSolo('practice', true));
  await page.waitForFunction(() => { const g = window.__wordfall.game; return g && !g.counting && g.me.phase === 'play' && g.me.cur; }, null, { timeout: 10000 });
  const cdp = await ctx.newCDPSession(page);
  const touch = async pts => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: pts[0][0], y: pts[0][1] }] });
    for (const [x, y] of pts.slice(1)) { await page.waitForTimeout(30); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] }); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const box = await page.locator('#well').boundingBox(), cell = box.width / 6, x = box.x + box.width / 2, y = box.y + box.height / 2;
  // The opening screen fades out over the board first.
  await page.waitForFunction(([x, y]) => { const e = document.elementFromPoint(x, y); return e && e.closest('.wellbox'); }, [x, y], { timeout: 15000 });
  const cur = () => page.evaluate(() => { const c = window.__wordfall.game.me.cur; return { px: c.px, shape: JSON.stringify(c.b.map(o => [o.x, o.y])) }; });
  const a = await cur();
  await touch([[x - cell, y], [x, y], [x + cell * 0.6, y]]);
  const b = await cur();
  assert.equal(b.px, a.px + 1, 'a swipe of about a cell and a half moves one column right');
  await touch([[x, y]]);
  assert.notEqual((await cur()).shape, b.shape, 'a tap rotates the piece');
  assert.deepEqual(errors, []);
  await ctx.close();
});

test('a battle against bots runs', async () => {
  const { page, errors, close } = await open('wordfall.html');
  await page.evaluate(() => { const w = window.__wordfall; w.startBot(Object.keys(w.BOT_LEVELS)[0], 1); });
  await page.waitForFunction(() => window.__wordfall.game && window.__wordfall.game.bots && window.__wordfall.game.bots.length > 0, null, { timeout: 15000 });
  await page.waitForTimeout(5000);
  assert.deepEqual(errors, []);
  await close();
});

test('the Netlify build loads', async () => {
  assert.ok(fs.existsSync(path.join(ROOT, 'deploy/site/index.html')), 'run npm run build:site first');
  const { page, errors, close } = await open('deploy/site/index.html');
  await page.waitForTimeout(1500);
  const samples = await page.locator('#tSamples').count();
  assert.equal(samples, 0, 'artifact-only Samples button should be left out of the Netlify build');
  assert.ok(await page.locator('head meta[name=description]').count(), 'the Netlify build describes the game for search results and shared links');
  assert.ok(await page.evaluate(() => document.querySelector('link[rel=icon]').href.startsWith('data:image/svg+xml')), 'the Netlify build has a tab icon');
  assert.deepEqual(errors, []);
  await close();
});

test('the Netlify build accepts supabase-js under its pinned hash', async () => {
  // Serve the package's own file where the page asks the CDN for it; a wrong hash makes the browser refuse it.
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const umd = fs.readFileSync(path.join(ROOT, 'node_modules/@supabase/supabase-js/dist/umd/supabase.js'));
  await page.route(u => !u.href.startsWith(base), r => /cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2\.45\.4\/dist\/umd\/supabase\.js$/.test(r.request().url())
    ? r.fulfill({ status: 200, contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body: umd })
    : r.abort());
  await page.goto(`${base}/deploy/site/index.html`);
  await page.waitForFunction(() => window.supabase && typeof window.supabase.createClient === 'function', null, { timeout: 15000 });
  assert.deepEqual(errors, []);
  await ctx.close();
});
