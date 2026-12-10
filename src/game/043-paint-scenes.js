// Painting a scene into a canvas: one ImageData per canvas, each colour parsed once.
const PX_COL = new Map();
function pxPaint(c, L) {
  if (c.width !== L.w || c.height !== L.h) { c.width = L.w; c.height = L.h; c._im = null; }
  const g = c.getContext('2d');
  if (!c._im) { c._im = g.createImageData(L.w, L.h); c._u = new Uint32Array(c._im.data.buffer); }
  const u = c._u, d = L.d;
  for (let i = 0; i < d.length; i++) {
    const k = d[i]; let v = PX_COL.get(k);
    if (v === undefined) { const n = k ? parseInt(k.slice(1), 16) : 0; v = k ? (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >>> 16)) >>> 0 : 0; PX_COL.set(k, v); }
    u[i] = v;
  }
  g.putImageData(c._im, 0, 0);
}
// Each look's art: its scene, door, kit and move timings (an older scene file gives just its scene).
const pxOf = id => { const m = PXS(id); return !m ? null : typeof m === 'function' ? { scene: m, door: null, kit: null, times: null } : m; };
// A pixel room draws its scene at 2 screen pixels a cell, as many cells wide as fit (200 to 560: narrower rooms, on
// phones, scale those 200 to fit), 120 high. The sign and the bubble sit over the scene's calm corners. On the Shop's
// stage the trader comes in (from dsPx.in0) and reacts to a sale or a refusal (dsPx.act).
var dsPx = { raf: 0, last: 0, t0: performance.now(), ro: null, look: '', in0: -1e9, act: null, wait: false };
const dsPxW = w => w >= 400 ? Math.min(560, Math.floor(w / 2)) : 200;
function dsPxFit(room) {
  const cv = room.querySelector('canvas'), w = room.clientWidth; if (!cv || !w) return 0;
  const W = dsPxW(w), s = w >= 400 ? 2 : w / 200, k = W + ':' + s;
  if (cv._k !== k) { cv._k = k; cv._W = W; cv.style.width = W * s + 'px'; cv.style.height = 120 * s + 'px'; room.style.height = 120 * s + 'px'; room.style.setProperty('--s', s); }
  return W;
}
// The move the Shop's trader is making, if any: coming in, then a sale ('buy') or a refusal ('no'). A sale or refusal
// made while they're still coming in plays once they reach the counter.
const dsPxActAt = (a, T) => Math.max(a.t0, dsPx.in0 + ((T && T.enter) || 0));
function dsPxSt(P, look, now) {
  if (!P.times || look !== dsPx.look || fxCalm()) return undefined;
  const e = now - dsPx.in0, a = dsPx.act;
  if (e < P.times.enter) return { in: Math.max(0, e) };
  if (a) { const at = now - dsPxActAt(a, P.times); if (at >= 0 && at < (P.times[a.k] || 0)) return { act: a.k, at }; }
  return undefined;
}
function dsPxDraw(cv, now) {
  const room = cv.closest('.ds-room'), P = room && pxOf(cv.dataset.look); if (!P) return;
  const W = dsPxFit(room); if (!W) return;
  if (dsPx.wait && room.closest('.sv-stage')) { room.classList.add('coming'); return; }
  const st = room.closest('.sv-stage') ? dsPxSt(P, cv.dataset.look, now) : undefined;
  room.classList.toggle('coming', !!st && st.in != null);
  pxPaint(cv, P.scene(W, 120, fxCalm() ? 0 : now - dsPx.t0, st));
}
// A card in Shop looks: the middle of the scene at the room's width (so it shares the room's cache), one cell a pixel.
function dsPxThumb(cv, W) {
  const P = pxOf(cv.dataset.look), cw = Math.min(W, Math.floor(cv.clientWidth)); if (!P || cw < 20) return;
  const L = P.scene(W, 120, 0), x0 = Math.floor((W - cw) / 2), d = new Array(cw * 120);
  for (let y = 0; y < 120; y++) for (let x = 0; x < cw; x++) d[y * cw + x] = L.d[y * W + x0 + x];
  pxPaint(cv, { w: cw, h: 120, d });
}
const dsPxNow = () => fxCalm() ? 0 : performance.now() - dsPx.t0;
function dsPxMount() {
  const rooms = [...pqa('.ds-room.px')], thumbs = [...pqa('canvas.sl-th')];
  if (dsPx.ro) dsPx.ro.disconnect();
  if (!rooms.length && !thumbs.length) return;
  // After the page paints: a scene's first frame at a new width builds its cache.
  requestAnimationFrame(() => {
    rooms.forEach(r => { const cv = r.querySelector('canvas'); if (cv && cv.isConnected) dsPxDraw(cv, performance.now()); });
    const host = pq('.sh-main'), shown = rooms.find(r => r.clientWidth), W = dsPxW(shown ? shown.clientWidth : host ? host.clientWidth : 400);
    const next = () => { const cv = thumbs.shift(); if (!cv) return; if (cv.isConnected) dsPxThumb(cv, W); (window.requestIdleCallback || setTimeout)(next, { timeout: 150 }); };
    next();
  });
  // Redrawn a frame later: fitting the room changes its height, which would trip the observer inside its own callback.
  dsPx.ro = new ResizeObserver(es => requestAnimationFrame(() => es.forEach(e => { const cv = e.target.querySelector('canvas'); if (cv && cv.isConnected && e.target.clientWidth) dsPxDraw(cv, performance.now()); })));
  rooms.forEach(r => dsPx.ro.observe(r));
  if (!dsPx.raf && rooms.length) dsPx.raf = requestAnimationFrame(dsPxTick);
}
// About nine frames a second while a pixel room is on screen, twenty while the Shop's trader is moving; calm mode and
// reduced motion keep the first frame.
function dsPxTick(now) {
  const cvs = [...pqa('.ds-room.px canvas')];
  if ((curPage !== 'shop' && curPage !== 'settings') || !cvs.length) { dsPx.raf = 0; return; }
  const T = (dsPx.look && (pxOf(dsPx.look) || {}).times) || {};
  const moving = curPage === 'shop' && (now - dsPx.in0 < (T.enter || 2600) + 400 || (!!dsPx.act && now - dsPxActAt(dsPx.act, T) < (T[dsPx.act.k] || 1600) + 400));
  if (!document.hidden && !fxCalm() && now - dsPx.last >= (moving ? 50 : 110)) { dsPx.last = now; cvs.forEach(cv => dsPxDraw(cv, now)); }
  dsPx.raf = requestAnimationFrame(dsPxTick);
}
// Your shop look: the one you picked if it's yours, else the Book Pedlar. A look you're trying (from Shop looks)
// shows instead until you stop or leave the shop.
const shopLookOwn = l => l.leg ? !!prog().own['look:' + l.id] : !shopLookNode(l) || !!msS().c[shopLookNode(l)];
var dsTry = '';
const dsLookSaved = () => { const l = SHOP_LOOK[store.get('wordfall-shop-look')]; return l && shopLookOwn(l) ? l : SHOP_LOOK.pedlar; };
const dsLook = () => SHOP_LOOK[dsTry] || dsLookSaved();
// The look the Shop wears now: on the Shop looks tab, the one you're looking at.
const svLook = () => curPage === 'shop' && shopCat === 'looks' && SHOP_LOOK[shopPick.looks] ? SHOP_LOOK[shopPick.looks] : dsLook();
const dsSay = l => { dsStock(); return l.say[Math.floor(dsMemo.sr * l.say.length)]; };
// The room: a pixel scene, with the sign and today's line.
function dsRoomHTML(look, say, sign = true) {
  const top = sign ? `<div class="ds-sign"><b>Daily shop</b><span>New stock in <b class="ds-left">${esc(nextDropIn())}</b></span></div><p class="ds-say">${esc(say)}</p>` : '';
  return `<div class="ds-room px" data-look="${look.id}"><canvas data-look="${look.id}" aria-hidden="true"></canvas>${top}</div>`;
}
