/* ================= Countdown ================= */
// Every game opens on 3, 2, 1, GO, each number dropping onto the board as a letter tile. It runs from a
// fixed moment (the end of the loading screen, or the start message in an online match) so everyone in a
// match counts together, and the board holds still until GO. Pausing during it starts it over on resume.
const COUNT_BEAT = 650, COUNT_LEAD = 500;
let countRun = null;
const countFrom = () => xferBusy && xferRevealAt > performance.now() ? xferRevealAt + COUNT_LEAD : performance.now() + 300;
function stopCount() {
  if (!countRun) return;
  clearTimeout(countRun.t); countRun = null;
  const el = byId('count'); el.hidden = true; el.replaceChildren();
}
function countSfx(i) {
  if (!fxOk()) return;
  withFx(() => {
    const t = music.ctx.currentTime + 0.17;   // as the tile lands
    noiseHit(t, 0.09, 0.07, 380, 'lowpass');
    if (i < 3) tone('triangle', mtof(64 + i * 3), t, 0.22, 0.07);
    else { [72, 76, 79, 84].forEach((m, j) => tone('triangle', mtof(m), t + j * 0.02, 0.55, 0.045)); noiseHit(t, 0.4, 0.05, 1800, 'lowpass'); }
  });
}
function startCount(g, at) {
  stopCount();
  const el = byId('count'), run = { t: 0 }, vs = g.mode === 'online' || g.bots.length > 0;
  countRun = run;
  g.counting = true; g.countHeld = false;
  if (vs) g.roundEndAt = at + 3 * COUNT_BEAT + roundMs();
  el.style.setProperty('--cdc', modeCol(g.variant));
  const tile = ch => `<b class="cd-t">${ch}</b>`;
  const show = i => {
    if (countRun !== run) return;
    if (game !== g || g.over) { stopCount(); return; }
    el.hidden = false;
    el.innerHTML = i < 3 ? tile(3 - i) : `<span class="cd-go">${tile('G')}${tile('O')}</span>`;
    countSfx(i);
    if (i < 3) { next(i + 1); return; }
    g.counting = false;
    run.t = setTimeout(() => { if (countRun === run) { countRun = null; el.hidden = true; el.replaceChildren(); } }, 760);
    // Battles in the newer modes: a one-line reminder of the mode's rule as the round starts.
    if (vs && MODE_TIP[g.variant]) setTimeout(() => { if (game === g && !g.over) announce(MODES[g.variant].name.toUpperCase(), MODE_TIP[g.variant], 'mode'); }, 650);
  };
  // Each beat is timed from `at`; a throttled background tab skips the numbers it missed, never GO.
  const next = i => {
    let w = at + i * COUNT_BEAT - performance.now();
    while (i < 3 && w < -COUNT_BEAT / 2) { i++; w += COUNT_BEAT; }
    run.t = setTimeout(() => show(i), Math.max(0, w));
  };
  next(0);
}

