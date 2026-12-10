/* ================= End of game: board finale, then full-screen results ================= */
// The board shatters, a sting plays, then a results page takes over the screen with tabs
// for this run, your match history and your stats, over a laid-back results song.
const endEl = $('#endScr');
let endFxOn = false, endCtx = null, endTab = 'run', endFxRun = 0;
const endHistF = { m: 'all', k: 'all', at: 0 };
const efR = (a, b) => a + Math.random() * (b - a);
const efWait = ms => new Promise(res => setTimeout(res, ms));
function hideEnd() {
  endFxRun++;
  endEl.hidden = true; endEl.className = 'endscr'; endEl.innerHTML = ''; endCtx = null; endFxOn = false;
  well.classList.remove('efx-gone');
  document.querySelectorAll('.efx').forEach(e => e.remove());
}
function endSequence(show) {
  const run = ++endFxRun;
  endFxOn = true;
  const go = () => { if (run !== endFxRun) return; endFxOn = false; try { show(); } catch (e) { console.error(e); } };
  if (fxCalm()) { setTimeout(go, 450); return; }
  runEndFx().then(go, e => { console.error(e); go(); });
}
// Copies every tile on the board into a layer above the page, so they can fly anywhere.
function efTiles(layer) {
  const out = [];
  cellEls.forEach((el, i) => {
    if (!/\b(tile|stone)\b/.test(el.className)) return;
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    const k = el.cloneNode(true);
    k.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0`;
    layer.appendChild(k);
    out.push({ el: k, x: r.left + r.width / 2, y: r.top + r.height / 2, row: Math.floor(i / COLS), col: i % COLS });
  });
  return out;
}
function efShake(el, ms, a0, a1) {
  const ks = [], n = Math.max(2, Math.round(ms / 45));
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n;
    ks.push({ transform: i === n ? 'none' : `translate(${efR(-a, a).toFixed(1)}px,${efR(-a, a).toFixed(1)}px) rotate(${efR(-a, a) * 0.12}deg)` });
  }
  return el.animate(ks, { duration: ms, easing: 'linear' });
}
function efFlash(layer, peak = 0.85, ms = 380) {
  const f = document.createElement('div'); f.className = 'efx-flash'; layer.appendChild(f);
  f.animate([{ opacity: 0 }, { opacity: peak, offset: 0.18 }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' });
}
async function runEndFx() {
  document.querySelectorAll('.efx').forEach(e => e.remove());
  well.classList.remove('efx-gone');
  const layer = document.createElement('div'); layer.className = 'efx'; layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  const T = efTiles(layer);
  if (!T.length) { await efWait(350); return; }
  well.classList.add('efx-gone');
  const box = well.closest('.wellbox') || well, br = well.getBoundingClientRect();
  const cx = br.left + br.width / 2, cy = br.top + br.height / 2;
  await fxShatter(T, box, layer, cx, cy);
}
// Shatter: a white-hot wave runs down the board, the tiles crack and jitter,
// then the whole board bursts and the pieces tumble off under gravity.
async function fxShatter(T, box, layer, cx, cy) {
  sfx('rumble');
  efShake(box, 950, 0.5, 9);
  for (const t of T) {
    const d = t.row * 42 + efR(0, 70);
    t.el.animate([{ transform: 'none', filter: 'brightness(1)' },
      { transform: `scale(1.14) rotate(${efR(-7, 7)}deg)`, filter: 'brightness(2.6) saturate(1.5)', offset: 0.22 },
      { transform: `translate(${efR(-2, 2)}px,${efR(-2, 2)}px) rotate(${efR(-5, 5)}deg)`, filter: 'brightness(1.35) saturate(1.2)' }],
      { duration: Math.max(200, 950 - d), delay: d, fill: 'forwards', easing: 'ease-out' });
  }
  await efWait(950);
  sfx('shatter');
  efFlash(layer, 0.7, 320);
  efShake(box, 520, 16, 0);
  efBurst(T, cx, cy, 1, true);
  await efWait(760);
}
// The board bursts: every tile flies out from the middle and tumbles off under gravity. k: how hard they fly; lit: they glow.
function efBurst(T, cx, cy, k, lit) {
  for (const t of T) {
    const dx = t.x - cx, dy = t.y - cy, dist = Math.hypot(dx, dy) || 1, sp = efR(360, 820) * k;
    const vx = dx / dist * sp + efR(-130, 130) * k, vy = dy / dist * sp * 0.5 - efR(420, 760) * k, spin = efR(-620, 620), g = 2300, dur = efR(950, 1350);
    const ks = [];
    for (let i = 0; i <= 12; i++) {
      const q = i / 12, s = q * dur / 1000;
      ks.push({ transform: `translate(${(vx * s).toFixed(1)}px,${(vy * s + g * s * s / 2).toFixed(1)}px) rotate(${(spin * s).toFixed(1)}deg) scale(${(1.1 - 0.3 * q).toFixed(3)})`, opacity: q < 0.7 ? 1 : 1 - (q - 0.7) / 0.3, ...(lit ? { filter: 'brightness(1.3)' } : {}) });
    }
    t.el.animate(ks, { duration: dur, delay: efR(0, 110), fill: 'forwards', easing: 'linear' });
  }
}
// Knocked out of a battle that goes on: your board takes a red hit and shakes, its tiles go dark row by row under a
// KNOCKED OUT banner and a K.O. stamp, then burst and fall away. Only then does the view move to another player's
// board (spectateTarget waits for koFx). If the match ends meanwhile, its own ending takes over.
// Knocked out of a battle that goes on: your board takes a red hit and shakes, its tiles go dark row by row, then burst
// and fall away, and on the empty board the K.O. lands: a KNOCKED OUT banner and a K.O. stamp. Only then does the view
// move to another player's board (spectateTarget waits for koFx). If the match ends meanwhile, its own ending takes over.
function koSequence(by) {
  const g = game, run = ++endFxRun, all = battlers(), place = rankBattlers().findIndex(p => p.kind === 'me') + 1, pts = g.me.score;
  g.koFx = true;
  const banner = () => { if (game === g && run === endFxRun && !g.over) announce('KNOCKED OUT', `${by ? `by ${nameOf(by, all)} · ` : ''}${pts.toLocaleString()} points`, 'haz', `${ordinal(place)} of ${all.length} so far`); };
  const hit = () => { wellBox.classList.remove('ko-hit'); void wellBox.offsetWidth; wellBox.classList.add('ko-hit'); };
  hit();
  const done = () => {
    if (game !== g) return;
    g.koFx = false;
    wellBox.classList.remove('ko-hit');
    if (run !== endFxRun || g.over) return;
    well.classList.remove('efx-gone');
    document.querySelectorAll('.efx').forEach(e => e.remove());
    if (!fxCalm()) well.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
  };
  if (fxCalm()) { banner(); sfx('hazard'); setTimeout(done, 1800); return; }
  fxKO(() => { banner(); hit(); }, () => run === endFxRun && game === g && !g.over).then(() => setTimeout(done, 120), e => { console.error(e); done(); });
}
// Centres an element's one line of text on its letters (their ink), not the font's line box, which sits high or low in
// some themes' fonts: splits pv/ph px of padding between the sides to suit.
function inkCentre(el, pv, ph) {
  try {
    const cs = getComputedStyle(el), g = document.createElement('canvas').getContext('2d'), txt = el.textContent;
    g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    if ('letterSpacing' in g) g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    const m = g.measureText(cs.textTransform === 'uppercase' ? txt.toUpperCase() : txt), L = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
    const inkY = (L - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    const dy = Math.max(-pv / 2, Math.min(pv / 2, L / 2 - inkY)), dx = Math.max(-ph / 2, Math.min(ph / 2, m.width / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2));
    el.style.padding = `${(pv / 2 + dy).toFixed(1)}px ${(ph / 2 - dx).toFixed(1)}px ${(pv / 2 - dy).toFixed(1)}px ${(ph / 2 + dx).toFixed(1)}px`;
  } catch (e) {}
}
// onKO: the moment the K.O. lands (after the burst); live: whether the knockout is still the thing on screen.
async function fxKO(onKO, live) {
  document.querySelectorAll('.efx').forEach(e => e.remove());
  const layer = document.createElement('div'); layer.className = 'efx'; layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  const T = efTiles(layer), box = wellBox || well, br = well.getBoundingClientRect();
  const cx = br.left + br.width / 2, cy = br.top + br.height / 2;
  well.classList.add('efx-gone');
  const flash = (peak, ms) => { const f = document.createElement('div'); f.className = 'efx-flash ko'; layer.appendChild(f); f.animate([{ opacity: 0 }, { opacity: peak, offset: 0.12 }, { opacity: 0 }], { duration: ms, easing: 'ease-out', fill: 'forwards' }); };
  // The hit, then lights out, top row first.
  sfx('rumble');
  efShake(box, 620, 11, 0.5);
  flash(0.85, 700);
  for (const t of T) t.el.animate([{ filter: 'none', transform: 'none' }, { filter: 'grayscale(1) brightness(.5)', transform: `translateY(2px) rotate(${efR(-3, 3).toFixed(1)}deg)` }],
    { duration: 240, delay: 160 + t.row * 48, fill: 'forwards', easing: 'ease-in' });
  await efWait(160 + ROWS * 48 + 450);
  // The board breaks apart.
  sfx('shatter');
  efBurst(T, cx, cy, 0.7);
  await efWait(700);
  if (!live()) return;
  // On the empty board, the K.O. slams down.
  onKO();
  sfx('hazard');
  efShake(box, 380, 8, 0);
  flash(0.6, 520);
  const st = document.createElement('div'); st.className = 'ko-stamp'; st.textContent = 'K.O.';
  st.style.cssText = `left:${cx}px;top:${cy}px`;
  layer.appendChild(st);
  inkCentre(st, 16, 36);
  st.animate([{ transform: 'translate(-50%,-50%) scale(2.6) rotate(-14deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.92) rotate(-8deg)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)', opacity: 1 }],
    { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1.2)', fill: 'forwards' });
  await efWait(1500);
  st.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1.15) rotate(-8deg)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
  await efWait(380);
}
