/* ================= Powers ================= */
function sweepFx() {
  const s = $('#sweepbar');
  s.classList.remove('go'); void s.offsetWidth; s.classList.add('go');
}
// Picking up a power: a chime, a banner over the board, and the slot lights up.
function flashPower(k) {
  updatePanels();
  const el = $('#pwSlot');
  el.classList.remove('flashy'); void el.offsetWidth; el.classList.add('flashy');
  const how = matchMedia('(pointer:coarse)').matches ? 'tap Power' : 'press ' + $('.powers-panel kbd').textContent;
  announce('POWER READY', `${ORB[k].icon ? ORB[k].icon + ' ' : ''}${ORB[k].name} · ${how}`, 'pow o-' + k);
  sfx('power');
}
function usePower() {
  if (!game || game.over || paused || game.counting || game.me.phase === 'over') return;
  const B = game.me;
  if (B.variant === 'puzzle') {
    if (B.wilds <= 0) { toast('No wildcards left this game', ''); return; }
    const cd = B.powerCool();
    if (cd > 0) { toast(`Wildcard ready in ${(cd / 1000).toFixed(1)}s`, ''); return; }
    if (B.useWild()) { sfx('power'); toast(`★ Wildcard: it becomes the best letter where it lands · ${B.wilds} left`, 'o'); }
    if (game.mode === 'online') netPush();
    return;
  }
  if (!B.power) { toast(B.variant === 'blitz' ? 'No power yet. Score a word with a glowing letter.' : 'No power yet. Score a word with a glowing ⌫ or 🔀 letter.', ''); return; }
  if (B.phase !== 'play') { toast('Wait for the words to clear first', ''); return; }
  const cd = B.powerCool();
  if (cd > 0) { toast(`Power cooling down · ready in ${(cd / 1000).toFixed(1)}s`, ''); return; }
  if (B.power === 'clear') { if (B.useClear()) sfx('clear'); }
  else if (B.power === 'scramble') B.useScramble();
  else if (B.power === 'ignite') B.useIgnite();
  else if (B.power === 'freeze') B.useFreeze();
  if (game.mode === 'online') netPush();
}
$('#pwSlot').onclick = () => usePower();
// Little sound effects, on their own volume (Settings → Sound effects).
const fxOk = () => !!music.ctx && music.ctx.state === 'running' && settings.sfx > 0;
function withFx(fn) { const prev = music.out; music.out = music.fx || prev; try { fn(); } finally { music.out = prev; } }
function sfx(kind) { if (fxOk()) withFx(() => sfxPlay(kind)); }
function sfxPlay(kind) {
  const t = music.ctx.currentTime + 0.01;
  if (kind === 'power') { [0, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', mtof(79 + n), t + i * 0.055, 0.22, 0.09)); noiseHit(t + 0.3, 0.25, 0.05, 9000, 'highpass'); }
  if (kind === 'scramble') { for (let i = 0; i < 8; i++) tone('square', mtof(72 + ((i * 5) % 12) + (i % 2 ? 12 : 0)), t + i * 0.035, 0.05, 0.04); noiseHit(t, 0.3, 0.08, 3000, 'bandpass'); }
  if (kind === 'clear') { noiseHit(t, 0.35, 0.16, 1200, 'lowpass'); tone('sawtooth', 220, t, 0.25, 0.04); }
  if (kind === 'hazard') { tone('square', 196, t, 0.18, 0.06); tone('square', 185, t + 0.2, 0.3, 0.06); }
  if (kind === 'winter') { noiseHit(t, 1.4, 0.12, 700, 'bandpass'); noiseHit(t + 0.4, 1.2, 0.08, 1400, 'bandpass'); }
  if (kind === 'thaw') { [0, 4, 7, 12, 16].forEach((n, i) => tone('triangle', mtof(67 + n), t + i * 0.08, 0.3, 0.07)); }
  if (kind === 'ice') { [0, 7, 3, 10].forEach((n, i) => tone('sine', mtof(96 + n), t + i * 0.03, 0.12, 0.06)); noiseHit(t, 0.15, 0.1, 6000, 'highpass'); }
  if (kind === 'rot') { noiseHit(t, 0.4, 0.14, 400, 'lowpass'); tone('sawtooth', 90, t, 0.3, 0.05); }
  if (kind === 'melt') { noiseHit(t, 0.5, 0.1, 2500, 'highpass'); [0, 5].forEach((n, i) => tone('sine', mtof(84 + n), t + i * 0.09, 0.2, 0.05)); }
  if (kind === 'ignite') { noiseHit(t, 0.6, 0.15, 900, 'bandpass'); tone('sawtooth', 110, t, 0.5, 0.05); tone('triangle', 220, t + 0.1, 0.4, 0.05); }
  if (kind === 'burn') { for (let i = 0; i < 7; i++) noiseHit(t + i * 0.07 + Math.random() * 0.03, 0.07, 0.07, 2200 + Math.random() * 2000, 'bandpass'); noiseHit(t, 0.8, 0.08, 700, 'lowpass'); }
  if (kind === 'crumble') { noiseHit(t, 0.35, 0.12, 300, 'lowpass'); noiseHit(t + 0.08, 0.25, 0.08, 1200, 'bandpass'); tone('sine', 70, t, 0.3, 0.06); }
  if (kind === 'rumble') { noiseHit(t, 1.1, 0.16, 180, 'lowpass'); tone('sine', 48, t, 1.1, 0.08); }
  if (kind === 'shatter') { for (let i = 0; i < 12; i++) noiseHit(t + i * 0.025 + Math.random() * 0.02, 0.12, 0.08, 4000 + Math.random() * 5000, 'highpass'); noiseHit(t, 0.5, 0.16, 500, 'lowpass'); tone('sine', 60, t, 0.5, 0.09); }
  if (kind === 'mult') { [0, 4, 7, 11, 14].forEach((n, i) => tone('triangle', mtof(84 + n), t + i * 0.05, 0.14, 0.06)); }
  if (kind === 'forget') { [12, 7, 3, 0].forEach((n, i) => tone('sine', mtof(74 + n), t + i * 0.1, 0.32, 0.06)); noiseHit(t, 0.7, 0.04, 2500, 'bandpass'); }
  if (kind === 'bounty') { [0, 4, 7, 12, 16, 19].forEach((n, i) => tone('square', mtof(76 + n), t + i * 0.045, 0.12, 0.045)); tone('triangle', mtof(100), t + 0.3, 0.45, 0.06); }
  if (kind === 'blip') { tone('triangle', mtof(88), t, 0.08, 0.04); tone('triangle', mtof(95), t + 0.07, 0.1, 0.04); }
  if (kind === 'chaos') { for (let i = 0; i < 6; i++) tone('sawtooth', mtof(60 + ((i * 7) % 12)), t + i * 0.06, 0.1, 0.05); noiseHit(t, 0.5, 0.1, 1500, 'bandpass'); }
  // Gold Rush: rock breaking, cracking, gold, gems and TNT. Blitz: a clock tile, and Freeze.
  if (kind === 'dig') { noiseHit(t, 0.18, 0.14, 700, 'lowpass'); noiseHit(t + 0.03, 0.12, 0.08, 2400, 'bandpass'); tone('sine', 90, t, 0.18, 0.08); }
  if (kind === 'crack') { noiseHit(t, 0.06, 0.1, 3200, 'bandpass'); noiseHit(t + 0.05, 0.05, 0.06, 1800, 'bandpass'); }
  if (kind === 'gold') { noiseHit(t, 0.15, 0.1, 900, 'lowpass'); [0, 4, 7, 12].forEach((n, i) => { tone('triangle', mtof(84 + n), t + 0.04 + i * 0.045, 0.22, 0.07); tone('sine', mtof(96 + n), t + 0.04 + i * 0.045, 0.12, 0.02); }); }
  if (kind === 'gem') { noiseHit(t, 0.15, 0.1, 900, 'lowpass'); [0, 7, 12, 19, 24].forEach((n, i) => { const q = mtof(86 + n); tone('sine', q, t + 0.04 + i * 0.05, 0.4, 0.06); tone('sine', q * 2.76, t + 0.04 + i * 0.05, 0.15, 0.015); }); }
  if (kind === 'tnt') { noiseHit(t, 0.9, 0.26, 220, 'lowpass'); tone('sine', 48, t, 0.8, 0.16); noiseHit(t + 0.05, 0.4, 0.12, 2600, 'bandpass'); noiseHit(t, 0.12, 0.08, 7000, 'highpass'); }
  if (kind === 'tick') { tone('sine', 2200, t, 0.04, 0.05); tone('sine', 1650, t + 0.09, 0.05, 0.045); [0, 7, 12].forEach((n, i) => tone('triangle', mtof(88 + n), t + 0.16 + i * 0.05, 0.14, 0.04)); }
  if (kind === 'freeze') { noiseHit(t, 0.8, 0.06, 5000, 'highpass'); [24, 19, 12, 7, 0].forEach((n, i) => tone('sine', mtof(84 + n), t + i * 0.06, 0.5, 0.05)); tone('triangle', mtof(60), t, 0.9, 0.05); }
  if (kind === 'emote') { tone('triangle', mtof(86), t, 0.07, 0.035); tone('triangle', mtof(93), t + 0.06, 0.1, 0.035); }
  if (kind === 'ko') { [0, 7, 12, 19].forEach((n, i) => tone('square', mtof(67 + n), t + i * 0.06, 0.16, 0.05)); noiseHit(t, 0.45, 0.12, 900, 'bandpass'); }
  if (kind === 'boom') { noiseHit(t, 0.7, 0.22, 250, 'lowpass'); tone('sine', 55, t, 0.6, 0.12); noiseHit(t + 0.04, 0.3, 0.1, 3000, 'highpass'); }
}

