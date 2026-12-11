/* ---------- The Shop screen ---------- */
// The Shop is a screen of its own, dressed in its trader's world. Their door shuts over the menu and opens onto the shop,
// they come in, and the tabs, shelves, price tags, case, side panel and buttons are built from their kit of pixel pieces.
// The door is a canvas over everything at 3 or 4 screen pixels a cell: it shuts (mid swaps what's behind it), holds a
// moment and opens, and the trader's entrance starts as it opens. Calm mode and reduced motion skip it.
const svDoor = { busy: false, quiet: false };
// The music fades out as the door shuts, rests while it's shut (quiet stops the tune) and fades back in as it opens.
function svHush(on, sec) {
  if (!on) svDoor.quiet = false;
  if (!music.ctx || !music.mus) return;
  const t = music.ctx.currentTime, g = music.mus.gain, v = volGain(settings.music);
  g.cancelScheduledValues(t);
  if (on) { g.setValueAtTime(Math.max(0.0001, g.value), t); g.exponentialRampToValueAtTime(0.0001, t + sec); }
  else { g.setValueAtTime(0.0001, t); g.linearRampToValueAtTime(v, t + sec); }
}
const svDoorSize = () => { const cell = Math.max(innerWidth >= 700 ? 4 : 3, Math.ceil(innerWidth / 480), Math.ceil(innerHeight / 300)); return [Math.max(90, Math.ceil(innerWidth / cell)), Math.max(90, Math.ceil(innerHeight / cell)), cell]; };
function svDoorPlay(lookId, mid) {
  if (svDoor.busy) return;
  const P = pxOf(lookId);
  if (!P || !P.door || fxCalm()) { mid(); return; }
  svDoor.busy = true;
  const cv = document.createElement('canvas'); cv.className = 'sv-door'; cv.setAttribute('aria-hidden', 'true');
  const [W, H, cell] = svDoorSize();
  cv.style.width = W * cell + 'px'; cv.style.height = H * cell + 'px';
  document.body.appendChild(cv);
  const SHUT = 520, HOLD = 950, OPEN = 900, t0 = performance.now();
  let ld = null;
  svHush(true, SHUT / 1000);
  let ph = 0, tOpen = 0;
  const end = () => { cv.remove(); if (ld) ld.remove(); if (svDoor.quiet) svHush(false, 0.4); svDoor.busy = false; };
  const frame = now => {
    try {
      let p = 0;
      if (ph === 0) {
        const e = (now - t0) / SHUT;
        if (e < 1) p = 1 - e * e;
        else {
          // Shut: a beat of quiet with a loading mark while the other side is built, then it opens.
          ph = 1; pxPaint(cv, P.door(W, H, 0)); svThud(); svDoor.quiet = true;
          ld = document.createElement('div'); ld.className = 'sv-load'; ld.setAttribute('aria-hidden', 'true'); ld.innerHTML = '<i></i><i></i><i></i>'; document.body.appendChild(ld);
          mid(); dsPx.in0 = Infinity; tOpen = performance.now() + HOLD; requestAnimationFrame(frame); return;
        }
      }
      if (ph === 1) { if (now < tOpen) { requestAnimationFrame(frame); return; } ph = 2; tOpen = now; dsPx.in0 = now; if (ld) { ld.remove(); ld = null; } svHush(false, 1.6); }
      if (ph === 2) { const e = (now - tOpen) / OPEN; if (e >= 1) { end(); return; } p = 1 - Math.pow(1 - e, 3); }
      pxPaint(cv, P.door(W, H, p));
    } catch (err) { const was = ph; end(); if (was === 0) mid(); return; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
function svLeave() { hxScreen(() => closeOv()); }
// While the menu is idle, build your trader's door, room, entrance and kit once, so the first trip into the Shop doesn't
// stall. One piece per idle moment: a long entrance takes a few tenths of a second to build.
var svWarmed = '';
function svWarm() {
  if (fxCalm() || curPage === 'shop' || svDoor.busy) return;
  const l = dsLookSaved(), P = pxOf(l.id); if (!P) return;
  const [W, H] = svDoorSize(), SW = dsPxW(Math.min(innerWidth, 1120)), k = [l.id, W, H, SW].join(':');
  if (svWarmed === k) return;
  svWarmed = k;
  const steps = [() => P.door && P.door(W, H, 0), () => P.scene(SW, 120, 0), () => P.times && P.scene(SW, 120, 0, { in: 0 }), () => svKit(l.id)];
  const next = () => {
    if (svWarmed !== k) return;
    if (curPage === 'shop' || svDoor.busy) { svWarmed = ''; return; }   // the Shop opened first: it builds the rest itself
    const f = steps.shift(); if (!f) return;
    try { f(); } catch (e) { /* drawn again when the Shop opens */ }
    (window.requestIdleCallback || setTimeout)(next, { timeout: 1500 });
  };
  next();
}
setTimeout(() => (window.requestIdleCallback || setTimeout)(svWarm, { timeout: 4000 }), 3000);
$('#tShop').addEventListener('pointerenter', () => setTimeout(svWarm, 0));
// The door landing shut, a sale, a refusal: on the sound-effects volume.
function svThud() { if (fxOk()) withFx(() => { const t = music.ctx.currentTime + 0.01; thump(t, 0.6); noiseHit(t, 0.18, 0.07, 420, 'lowpass'); }); }
function svChime(k) {
  if (!fxOk()) return;
  withFx(() => {
    const t = music.ctx.currentTime + 0.02;
    if (k === 'buy') { [76, 83, 88].forEach((n, i) => { tone('triangle', mtof(n), t + i * 0.07, 0.4, 0.05); tone('sine', mtof(n + 12), t + i * 0.07, 0.2, 0.012); }); noiseHit(t + 0.21, 0.3, 0.018, 7000, 'highpass'); }
    else { tone('square', mtof(50), t, 0.12, 0.03); tone('square', mtof(46), t + 0.13, 0.22, 0.03); }
  });
}
// The trader's reaction to a sale or a refusal, with a line in their bubble for a few seconds. el shakes on a refusal.
function svReact(k, el) {
  const sv = pq('.sv-root'); if (!sv) return;
  const look = svLook(), now = performance.now();
  if (el && k === 'no') { el.classList.remove('sv-shake'); void el.offsetWidth; el.classList.add('sv-shake'); }
  if (k === 'no' && dsPx.act && dsPx.act.k === 'no' && now - dsPx.act.t0 < 700) return;
  dsPx.act = { k, t0: now };
  svChime(k);
  // The bubble is hidden while the trader comes in, so their line waits for them to reach the counter, like their move.
  const T = dsPx.look === look.id && !fxCalm() ? (pxOf(look.id) || {}).times : null;
  const wait = T ? Math.max(0, (isFinite(dsPx.in0) ? dsPx.in0 : now) + T.enter - now) : 0;
  const lines = look[k] || [];
  if (lines.length) {
    clearTimeout(svReact.tm);
    const show = () => {
      const say = pq('.sv-stage .ds-say'); if (!say || pq('.sv-root').dataset.look !== look.id) return;
      setText(say, lines[Math.floor(Math.random() * lines.length)]);
      say.classList.remove('hot'); void say.offsetWidth; say.classList.add('hot');
      svReact.tm = setTimeout(() => { const q = pq('.sv-stage .ds-say'); if (q) { setText(q, dsSay(svLook())); q.classList.remove('hot'); } }, 3400);
    };
    if (wait) svReact.tm = setTimeout(show, wait); else show();
  }
  if (!dsPx.raf) dsPx.raf = requestAnimationFrame(dsPxTick);
}
/* Legendary tiles wear the trader's own slot frame with a gold inlay along its inside edge (svGild) and a gold-edged price
   tag (svGildTag), with a lit case inside (svLit) and a layer of just the gold, brightened, that a glint shows through
   now and then (the CSS moves it). GILD_F is the ring of each kit's slot frame that meets the inside (0 is the outline);
   the inlay is that ring and the one outside it. A kit without one keeps its plain frame. */
const GILD = ['#1e1408', '#3a2810', '#5a3e16', '#7e581e', '#a27226', '#c48e30', '#e0ac40', '#f4cc62', '#fff0b0'];
const GILD_F = { pedlar: 4, copyist: 6, binder: 8, broker: 4, smuggler: 4, owl: 6, astro: 4, kraken: 4, dread: 5, skyship: 5, mole: 5, knight: 5, whale: 4, spider: 5, wizard: 6 };
function svGild(L, f) {
  const { w, h } = L, d = L.d.slice(), hi = new Array(w * h).fill(null);
  const mOf = (x, y) => Math.min(x, y, w - 1 - x, h - 1 - y);
  const sideOf = (x, y) => { const m = mOf(x, y); return m === y ? 't' : m === w - 1 - x ? 'r' : m === h - 1 - y ? 'b' : 'l'; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, m = mOf(x, y);
    if (m > f) { d[i] = null; continue; }   // the inside: the lit case shows through
    if (m < f - 1) continue;
    // The inlay's inner face is lit from below and shaded above, like the frames themselves; its top catches the light.
    const k = m === f ? { t: 3, r: 4, l: 6, b: 7 }[sideOf(x, y)] : { t: 6, r: 4, l: 5, b: 5 }[sideOf(x, y)];
    d[i] = GILD[k]; hi[i] = GILD[Math.min(GILD.length - 1, k + 3)];
  }
  return { L: { w, h, d }, hi: { w, h, d: hi } };
}
function svGildTag(L) {
  const { w, h } = L, d = L.d.slice(), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? null : L.d[y * w + x];
  const edge = (x, y) => !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
  const n = new Map();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = at(x, y); if (c && edge(x, y)) n.set(c, (n.get(c) || 0) + 1); }
  const rim = [...n].sort((a, b) => b[1] - a[1])[0];
  if (rim) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (at(x, y) === rim[0] && edge(x, y)) d[y * w + x] = GILD[!at(x, y - 1) ? 7 : !at(x - 1, y) ? 6 : !at(x + 1, y) ? 4 : 3];
  return { w, h, d };
}
// The lit case: warm light falling from the top middle, in dithered bands, over a deep dark (at 2 screen pixels a cell).
function svLit(on) {
  const W = 200, H = 110, cx = 100, cy = 3, rx = 92, ry = 100, d = new Array(W * H).fill(null);
  const T = on ? ['#6a4920', '#55391a', '#432c15', '#33210f', '#24180c'] : ['#5a3e1c', '#483117', '#382612', '#2a1c0e', '#1e150b'];
  const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const r = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry), k = Math.floor(r * T.length + B4[(y & 3) * 4 + (x & 3)] / 16 - 0.5);
    if (k < T.length) d[y * W + x] = T[Math.max(0, k)];
  }
  return { w: W, h: H, d };
}
let svLitDone = false;
// A look's kit becomes CSS once: its tiles as backgrounds, its frames as 9-slice border images (edges and middles
// repeat), all at 2 screen pixels a cell, and its text colours as --k-* variables.
const svKitDone = new Set();
function svKit(id) {
  if (svKitDone.has(id)) return;
  svKitDone.add(id);
  const P = pxOf(id), K = P && P.kit ? P.kit() : null; if (!K) return;
  const url = L => { const c = document.createElement('canvas'); pxPaint(c, L); return `url(${c.toDataURL('image/png')})`; };
  const cuts = p => { const c = [].concat(p.cut ?? 0); return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c; };
  const S = `.sv-root[data-look="${id}"]`, px = a => a.map(v => v * 2 + 'px').join(' '), vars = [], out = [];
  for (const k of ['wall', 'trim', 'shelf']) if (K[k] && K[k].L) { const L = K[k].L; vars.push(`--k-${k}:${url(L)}`, `--k-${k}-s:${L.w * 2}px ${L.h * 2}px`, `--k-${k}-h:${L.h * 2}px`); }
  for (const [k, v] of Object.entries(K.col || {})) if (/^#[0-9a-f]{3,8}$/i.test(v)) vars.push(`--k-${k}:${v}`);
  out.push(`${S}{${vars.join(';')}}`);
  const nine = (sels, p, w) => {
    if (!p || !p.L) return;
    const c = cuts(p);
    out.push(`${sels.map(q => `${S} ${q}`).join(',')}{border-style:solid;border-color:transparent;border-width:${px(w || c)};border-image:${url(p.L)} ${c.join(' ')} fill / ${px(c)} / 0 repeat;border-radius:0;background:none;box-shadow:none;image-rendering:pixelated}`);
  };
  const slot = ['.ds-it', '.sh-item', '.skin', '.sl-it'];
  nine(slot, K.slot); if (K.slot) nine(slot.map(q => q + '.on'), K.slotOn, cuts(K.slot));
  nine(['.ds-tag'], K.tag); nine(['.ds-case'], K.case); nine(['.sh-side'], K.panel);
  nine(['.sv-tabs button', '.sv-leave', '.btn.ghostb'], K.tab); if (K.tab) nine(['.sv-tabs button[aria-current="true"]'], K.tabOn, cuts(K.tab));
  nine(['.btn:not(.ghostb)'], K.btn);
  if (!svLitDone) { svLitDone = true; out.push(`.sv-root{--lg-lit:${url(svLit(false))};--lg-lit-on:${url(svLit(true))}}`); }
  if (GILD_F[id] != null && K.slot && K.slot.L) {
    const c = cuts(K.slot), bw = px(c), neg = c.map(v => -v * 2 + 'px').join(' ');
    const leg = ['.ds-it.r-legendary', '.sl-it.leg'], on = leg.map(q => q + '.on');
    for (const [sels, G, lit] of [[leg, svGild(K.slot.L, GILD_F[id]), '--lg-lit'], [on, svGild((K.slotOn || K.slot).L, GILD_F[id]), '--lg-lit-on']]) {
      out.push(`${sels.map(q => `${S} ${q}`).join(',')}{border-style:solid;border-color:transparent;border-width:${bw};border-image:${url(G.L)} ${c.join(' ')} fill / ${bw} / 0 repeat;border-radius:0;background:var(${lit}) 50% 0/400px 220px no-repeat border-box,#120d09;box-shadow:none;image-rendering:pixelated}`);
      out.push(`${sels.map(q => `${S} ${q}::after`).join(',')}{content:'';position:absolute;inset:${neg};border-style:solid;border-color:transparent;border-width:${bw};border-image:${url(G.hi)} ${c.join(' ')} / ${bw} / 0 repeat;image-rendering:pixelated}`);
    }
    if (K.tag && K.tag.L) nine(['.ds-it.r-legendary .ds-tag'], { L: svGildTag(K.tag.L), cut: K.tag.cut });
  }
  const el = document.createElement('style'); el.dataset.kit = id; el.textContent = out.join('\n'); document.head.appendChild(el);
}
