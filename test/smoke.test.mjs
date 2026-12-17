// Smoke tests: load the built game in headless Chromium and drive it through its test hook (window.__wordfall,
// which only exists on localhost). Network outside this machine is blocked, so the game runs offline:
// no Google Fonts, no Supabase. Any uncaught error or console.error fails the test.
//   npm test            (builds first)
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { execFile } from 'node:child_process';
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

// A fresh page on `file`, with outside requests blocked and errors collected. phone: a 390px touch screen, or 'sideways'.
// saved: what the player's browser already holds (PLAYER skips the welcome and the mode guides).
const PLAYER = { 'wordfall-nick': 'Ana', 'wordfall-tut': '1', 'wordfall-level': 'pro', 'wordfall-rotguide': '1',
  'wordfall-guides': JSON.stringify({ puzzle: 1, bounty: 1, chaos: 1, amnesia: 1, dig: 1, blitz: 1 }) };
async function open(file, { phone = false, saved = {} } = {}) {
  const ctx = await browser.newContext(phone ? { viewport: phone === 'sideways' ? { width: 844, height: 390 } : { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript(s => { for (const [k, v] of Object.entries(s)) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); }, saved);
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
  assert.deepEqual(errors, []);
  await close();
});

// A practice game in `mode`, once the page's opening animation is off the board.
async function practice(page, mode) {
  await page.evaluate(v => { const w = window.__wordfall; w.setVariant(v); w.startSolo('practice', true); }, mode);
  await page.waitForFunction(v => { const g = window.__wordfall.game; return g && g.variant === v && g.me.cur && !document.querySelector('.intro-bg'); }, mode, { timeout: 15000 });
}
const SITE = 'deploy/site/index.html';   // the website build: the one with the viewport tag phones need

test('on a phone the bonus word fits beside its label', async () => {
  const { page, close } = await open(SITE, { phone: true, saved: PLAYER });
  await practice(page, 'classic');
  const r = await page.evaluate(() => {
    const box = s => document.querySelector(s).getBoundingClientRect(), t = document.querySelector('#wotdTiles');
    return { panel: box('#wotdPanel').right, label: box('#wotdLbl').right, first: t.firstElementChild.getBoundingClientRect().left, last: t.lastElementChild.getBoundingClientRect().right };
  });
  assert.ok(r.last <= r.panel + 1 && r.label <= r.first + 1, JSON.stringify(r));
  await close();
});

test('on a phone held sideways the score card keeps its size and Next shows both blocks', async () => {
  const { page, close } = await open(SITE, { phone: 'sideways', saved: { ...PLAYER, 'wordfall-modebest': '{"classic":{"s":12480,"at":1}}' } });
  await practice(page, 'classic');
  const look = score => page.evaluate(async score => {
    window.__wordfall.game.me.score = score; await new Promise(r => setTimeout(r, 300));
    const box = s => document.querySelector(s).getBoundingClientRect(), minis = [...document.querySelectorAll('.next-panel .mini i')].map(e => e.getBoundingClientRect().right);
    return { h: box('#scoreCard').height, best: box('#sBest').right <= box('.sc-chips').left, next: Math.max(...minis) <= box('.next-panel').right };
  }, score);
  const a = await look(0), b = await look(12480);
  assert.equal(a.h, b.h);
  assert.deepEqual([b.best, b.next], [true, true]);
  await close();
});

test('on a phone a swipe moves the block and a tap rotates it', async () => {
  const { page, close } = await open(SITE, { phone: true, saved: PLAYER });
  await practice(page, 'classic');
  const touch = await page.context().newCDPSession(page), w = await page.locator('#well').boundingBox();
  const at = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: w.y + w.height / 2 }] });
  const cur = () => page.evaluate(() => { const B = window.__wordfall.game.me; return { x: B.cur.px, b: JSON.stringify(B.cur.b), n: B.placed }; });
  const mid = w.x + w.width / 2, a = await cur();
  await at('touchStart', mid); await at('touchMove', mid - w.width / 6 * 1.2); await at('touchEnd');
  const b = await cur();
  assert.deepEqual([b.x, b.b, b.n], [a.x - 1, a.b, a.n], 'one column left, not turned');
  await at('touchStart', mid); await at('touchEnd');
  assert.notEqual((await cur()).b, b.b, 'turned');
  await close();
});

test('on a phone a second finger on the board leaves the swipe alone', async () => {
  const { page, close } = await open(SITE, { phone: true, saved: PLAYER });
  await practice(page, 'classic');
  const touch = await page.context().newCDPSession(page), w = await page.locator('#well').boundingBox();
  const mid = w.x + w.width / 2, y = w.y + w.height / 2, other = { x: mid + 40, y: y + 80, id: 2 };
  const send = (type, touchPoints) => touch.send('Input.dispatchTouchEvent', { type, touchPoints });
  const cur = () => page.evaluate(() => { const B = window.__wordfall.game.me; return [B.cur.px, JSON.stringify(B.cur.b)]; });
  const [x, b] = await cur();
  await send('touchStart', [{ x: mid, y, id: 1 }]);
  await send('touchStart', [{ x: mid, y, id: 1 }, other]);
  await send('touchMove', [{ x: mid - w.width / 6 * 1.2, y, id: 1 }, other]);
  await send('touchEnd', []);
  assert.deepEqual(await cur(), [x - 1, b]);
  await close();
});

test('on a phone you can still swipe after a swipe was cut short', async () => {
  const { page, close } = await open(SITE, { phone: true, saved: PLAYER });
  await practice(page, 'classic');
  const touch = await page.context().newCDPSession(page), w = await page.locator('#well').boundingBox();
  const mid = w.x + w.width / 2, at = (type, x) => touch.send('Input.dispatchTouchEvent', { type, touchPoints: x ? [{ x, y: w.y + w.height / 2 }] : [] });
  const px = () => page.evaluate(() => window.__wordfall.game.me.cur.px);
  for (const away of [false, true]) {   // the touch just vanishes, or it vanishes as you switch away from the game
    await at('touchStart', mid);
    await page.evaluate(() => addEventListener('pointercancel', e => e.stopImmediatePropagation(), { capture: true, once: true }));
    await at('touchCancel');
    if (away) { await page.evaluate(() => dispatchEvent(new Event('blur'))); await page.keyboard.press('p'); await page.waitForTimeout(400); }
    const x = await px();
    await at('touchStart', mid); await at('touchMove', mid - w.width / 6 * 1.2); await at('touchEnd');
    assert.equal(await px(), x - 1, away ? 'after switching away' : 'after a lost touch');
  }
  await close();
});

test('on a phone a new power says to tap the Power button', async () => {
  const { page, close } = await open(SITE, { phone: true, saved: PLAYER });
  await practice(page, 'classic');
  await page.evaluate(() => window.__wordfall.game.me.h('earned', 'clear'));
  assert.match(await page.locator('#announce').innerText(), /tap Power/i);
  await close();
});

test('a new player can read the menu tour in the default theme', async () => {
  const { page, close } = await open(SITE, { phone: true });
  await page.locator('#lvCards .lv-card').first().click();
  const bg = await page.locator('.tour .tr-card').evaluate(e => getComputedStyle(e).backgroundColor);
  assert.match(bg, /^rgb\(/, `the card is see-through: ${bg}`);
  await close();
});

test('the pause screen links to every mode\'s guide', async () => {
  const { page, close } = await open('wordfall.html', { saved: PLAYER });
  for (const v of ['puzzle', 'bounty', 'rot', 'chaos', 'amnesia', 'dig', 'blitz']) {
    await practice(page, v);
    await page.keyboard.press('p');
    assert.equal((await page.locator('#mGuide').innerText()).trim(), 'Guide', v);
  }
  await close();
});

test('bests are kept per mode and outlive the 100 runs in History', async () => {
  const run = (i, score, variant = 'blitz') => ({ at: Date.now() - i * 6e5, mode: 'practice', variant, score, words: 3, time: 6e4, pace: 'normal' });
  const runs = [run(1, 9000, 'puzzle'), ...Array.from({ length: 98 }, (_, i) => run(i + 2, 100)), run(100, 7777)];
  const { page, close } = await open('wordfall.html', { saved: { ...PLAYER, 'wordfall-runs': JSON.stringify(runs), 'wordfall-best': '9000' } });
  const best = () => page.locator('#sBest').innerText();
  await practice(page, 'blitz');
  assert.equal(await best(), '7,777');
  // Land a block and leave: the 101st run pushes the 7,777 one out of History.
  await page.keyboard.press('Space');
  await page.waitForFunction(() => window.__wordfall.game.me.placed > 0);
  await page.evaluate(() => { window.__wordfall.game.me.score = 50; });
  await practice(page, 'puzzle');
  assert.equal(await best(), '9,000');
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('wordfall-runs')).some(r => r.score === 7777));
  assert.equal(kept, false);
  await practice(page, 'blitz');
  assert.equal(await best(), '7,777');
  await close();
});

test('the History tile says New best only when the last run beat the record', async () => {
  const runs = scores => JSON.stringify(scores.map((score, i) => ({ at: 1e12 - i * 6e5, mode: 'practice', variant: 'blitz', score, words: 3, time: 6e4, pace: 'normal' })));
  for (const [scores, record, says] of [[[600, 500], null, 'New best!'], [[500, 500], null, 'Last run'], [[500, 100], 7777, 'Last run']]) {
    const { page, close } = await open('wordfall.html', { saved: { ...PLAYER, 'wordfall-runs': runs(scores), ...(record ? { 'wordfall-modebest': JSON.stringify({ blitz: { s: record, at: 1 } }) } : {}) } });
    assert.ok((await page.locator('#hbHist .ha-k').textContent()).includes(says), `${scores} with ${record || 'no older'} record`);
    await close();
  }
});

test('npm run live says so plainly when it cannot reach the site', async () => {
  const gone = http.createServer(); await new Promise(r => gone.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${gone.address().port}/`; await new Promise(r => gone.close(r));
  const r = await new Promise(done => execFile(process.execPath, ['tools/live.mjs', url], { cwd: ROOT }, (err, out, said) => done({ code: err && err.code, said })));
  assert.equal(r.code, 1);
  assert.match(r.said, /^Couldn't reach http.*\n$/);
});

test('a Beat my run link races your friend\'s score', async () => {
  const { page, errors, close } = await open('wordfall.html', { saved: PLAYER });
  const link = await page.evaluate(() => window.__wordfall.ch.pack({ mode: 'practice', variant: 'classic', score: 900, seed: 1234, pace: 'normal', at: Date.now(),
    tl: { solo: 1, t: [0, 10, 20, 30], p: [{ k: 'me', n: 'You', s: [0, 300, 600, 900] }] } }, 'Sam'));
  await page.goto(`${base}/wordfall.html?r=${link}`);
  await page.waitForFunction(() => { const g = window.__wordfall && window.__wordfall.game; return g && g.ch && !g.counting; }, null, { timeout: 30000 });
  const hud = async ms => { await page.evaluate(ms => { window.__wordfall.game.me.elapsed = ms; }, ms); await page.waitForTimeout(300); return (await page.locator('#sBestW').innerText()).replace(/\s+/g, ' '); };
  const live = await hud(20000);
  assert.match(live, /^Sam (59\d|6[0-3]\d)$/, live);
  assert.equal(await hud(40000), 'To beat 900');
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
