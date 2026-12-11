/* ================= Music (synthesised live, no audio files) ================= */
// An original 4-bar chiptune loop in A minor: Am – F – C – G. Bass, arpeggio, drums,
// and a lead melody every other pass. Tempo climbs with your level and when you're sped up.
// Player settings: volumes, ghost piece, reduced motion. Keys live in KEYMAP.
const settings = Object.assign({ music: 80, sfx: 85, lastMusic: 80, ghost: true, calm: false }, loadJSON('wordfall-settings', {}));
if (!store.get('wordfall-settings') && store.get('wordfall-music') === 'off') settings.music = 0;
for (const k of ['music', 'sfx', 'lastMusic']) settings[k] = Math.max(0, Math.min(100, Math.round(+settings[k]) || 0));
settings.ghost = settings.ghost !== false; settings.calm = settings.calm === true; 
// Held left/right: das = how long before the piece starts sliding, arr = ms between steps (0 slides straight to the wall).
const DAS_MIN = 50, DAS_MAX = 300, ARR_MAX = 100;
settings.das = Number.isFinite(+settings.das) ? Math.max(DAS_MIN, Math.min(DAS_MAX, Math.round(+settings.das))) : 150;
settings.arr = Number.isFinite(+settings.arr) ? Math.max(0, Math.min(ARR_MAX, Math.round(+settings.arr))) : 35;
// Held soft drop: ms between each row it moves down (lower is faster).
const SOFT_MIN = 20, SOFT_MAX = 300, SOFT_DEF = 80;
settings.soft = Number.isFinite(+settings.soft) ? Math.max(SOFT_MIN, Math.min(SOFT_MAX, Math.round(+settings.soft / 10) * 10)) : SOFT_DEF;
settings.softHold = settings.softHold !== false;
settings.emotes = settings.emotes !== false;   // other players' emotes (bots stay quiet too when off)
const saveSettings = () => store.set('wordfall-settings', JSON.stringify(settings));
const volGain = v => 1.25 * Math.pow(v / 100, 1.6);
function applyVolumes() {
  if (!music.ctx || !music.mus) return;
  const t = music.ctx.currentTime;
  music.mus.gain.setTargetAtTime(volGain(settings.music), t, 0.04);
  music.fx.gain.setTargetAtTime(volGain(settings.sfx), t, 0.04);
}
document.documentElement.classList.toggle('calm', settings.calm);
const music = { ctx: null, out: null, mus: null, fx: null, noise: null, get on() { return settings.music > 0; }, playing: false, timer: null, step: 0, nextT: 0, bpm: 120, key: 0, danger: false };
const CHORDS = [{ r: 45, t: 3 }, { r: 41, t: 4 }, { r: 48, t: 4 }, { r: 43, t: 4 }];
const MELODY = [
  76, 0, 74, 72, 69, 0, 72, 74,
  72, 0, 69, 0, 65, 67, 69, 0,
  67, 0, 72, 76, 74, 0, 72, 0,
  71, 0, 74, 0, 79, 77, 76, 74,
];
// Rot & Thaw has a song per season. The two are one theme in two moods: winter plays the
// summer tune in the minor over the same chord shapes, on the same bar grid, and they
// crossfade over 8 seconds around each change while the tempo glides between them.
// Each builds in layers as the season goes on (music.sFrac runs 0 → 1) and starts fuller
// from the second cycle on (music.late).
const SEASON_SONGS = {
  // Blizzard, D minor: Dm – A – B♭ – Gm. A 16th-note string ostinato drives from the first beat
  // (you're holding out, not resting), over a heartbeat, wind and icy bells. Then an ice-crack
  // backbeat and taiko toms, then trembling strings. Late blizzards add brass stabs and doubling.
  winter: {
    chords: [{ r: 38, t: 3 }, { r: 33, t: 4 }, { r: 34, t: 4 }, { r: 31, t: 3 }],
    bells: [77, 0, 76, 77, 81, 0, 77, 76, 76, 0, 73, 76, 81, 0, 76, 0, 74, 0, 73, 74, 77, 0, 74, 73, 70, 0, 74, 77, 79, 81, 82, 0],
    ost: [0, 12, 0, 7, 0, 12, 0, 'T', 0, 12, 0, 7, 12, 7, 1, 0],
  },
  // Summer, D major: D – A – Bm – G. Four-on-the-floor, rolling bass and arp from the first beat;
  // claps and the melody come in within seconds, 16th hats once it's hot. Late summers start
  // with claps and melody, and add offbeat piano chords, a ride and a pumping bass.
  summer: {
    chords: [{ r: 38, t: 4 }, { r: 45, t: 4 }, { r: 47, t: 3 }, { r: 43, t: 4 }],
    melody: [78, 0, 76, 78, 81, 0, 78, 76, 76, 0, 73, 76, 81, 0, 76, 0, 74, 0, 73, 74, 78, 0, 74, 73, 71, 0, 74, 78, 79, 81, 83, 0],
    arp: [0, 7, 12, 7, 0, 7, 12, 16, 0, 7, 12, 7, 19, 16, 12, 7],
  },
};
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function ensureAudio() {
  if (music.ctx) { if (music.ctx.state === 'suspended') music.ctx.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    const c = new AC();
    music.ctx = c;
    const master = c.createGain(); master.gain.value = audioAway() ? 0.0001 : 0.5; master.connect(c.destination);
    music.master = master;
    music.mus = c.createGain(); music.mus.gain.value = volGain(settings.music); music.mus.connect(master);
    music.fx = c.createGain(); music.fx.gain.value = volGain(settings.sfx); music.fx.connect(master);
    music.out = music.mus;
    const buf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    music.noise = buf;
  } catch { music.ctx = null; }
}
// All sound goes quiet while the tab is hidden or you've clicked off the page (another
// window, or outside the game's frame), then comes back when you return: a quick fade, then
// the audio engine is suspended so nothing rings on in the background.
function audioAway() { return document.hidden || !document.hasFocus(); }
function syncAudioFocus() {
  const c = music.ctx, m = music.master;
  if (!c || !m) return;
  const away = audioAway(), now = c.currentTime, g = m.gain;
  clearTimeout(music.susT);
  g.cancelScheduledValues(now); g.setValueAtTime(Math.max(0.0001, g.value), now);
  if (away) {
    g.linearRampToValueAtTime(0.0001, now + 0.08);
    music.susT = setTimeout(() => { if (audioAway() && c.state === 'running') c.suspend().catch(() => {}); }, 150);
  } else {
    if (c.state === 'suspended') c.resume().catch(() => {});
    g.linearRampToValueAtTime(0.5, now + 0.3);
  }
}
addEventListener('blur', syncAudioFocus);
addEventListener('focus', syncAudioFocus);
document.addEventListener('visibilitychange', syncAudioFocus);
addEventListener('pointerdown', ensureAudio, true);
addEventListener('keydown', ensureAudio, true);
function tone(type, freq, t, dur, vol) {
  const c = music.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(music.out);
  o.start(t); o.stop(t + dur + 0.02);
}
function noiseHit(t, dur, vol, freq, kind) {
  const c = music.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = music.noise; f.type = kind; f.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(music.out);
  s.start(t); s.stop(t + dur + 0.02);
}
function stab(type, freq, t, dur, vol, cut) {
  const c = music.ctx, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 2;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(music.out);
  o.start(t); o.stop(t + dur + 0.02);
}
function pad(notes, t, dur, vol, cut) {
  const c = music.ctx, f = c.createBiquadFilter(), g = c.createGain();
  f.type = 'lowpass'; f.frequency.setValueAtTime(cut * 0.5, t); f.frequency.linearRampToValueAtTime(cut, t + dur * 0.6);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + dur * 0.35);
  g.gain.linearRampToValueAtTime(0.0001, t + dur);
  f.connect(g); g.connect(music.out);
  notes.forEach((n, i) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = n; o.detune.value = (i % 2 ? 7 : -7); o.connect(f); o.start(t); o.stop(t + dur + 0.05); });
}
// Howling wind: looping noise through a narrow band that sweeps up and back down.
function wind(t, dur, vol, lo, hi) {
  const c = music.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = music.noise; s.loop = true;
  f.type = 'bandpass'; f.Q.value = 7;
  f.frequency.setValueAtTime(lo, t); f.frequency.exponentialRampToValueAtTime(hi, t + dur * 0.55); f.frequency.exponentialRampToValueAtTime(lo, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.5); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(music.out);
  s.start(t); s.stop(t + dur + 0.05);
}
function crash(t, vol) { noiseHit(t, 1.4, vol, 6000, 'highpass'); noiseHit(t, 0.45, vol * 0.6, 2400, 'bandpass'); }
function tom(t, freq, vol) {
  const c = music.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(freq * 1.8, t); o.frequency.exponentialRampToValueAtTime(freq, t + 0.08);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
  o.connect(g); g.connect(music.out); o.start(t); o.stop(t + 0.4);
}
// A sweep of filtered noise from lo to hi Hz, swelling into the next season.
function riser(t, dur, vol, lo, hi) {
  const c = music.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = music.noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 4;
  f.frequency.setValueAtTime(lo, t); f.frequency.exponentialRampToValueAtTime(hi, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.95); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.03);
  s.connect(f); f.connect(g); g.connect(music.out); s.start(t); s.stop(t + dur + 0.05);
}
function kick(t) {
  const c = music.ctx, o = c.createOscillator(), g = c.createGain();
  o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
  g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  o.connect(g); g.connect(music.out); o.start(t); o.stop(t + 0.2);
}
function thump(t, vol) {
  const c = music.ctx, o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(75, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.16);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
  o.connect(g); g.connect(music.out); o.start(t); o.stop(t + 0.24);
}
// Each season's song plays on its own bus so the two can crossfade (music.mixW: 0 summer, 1 winter).
function musicBus(name) {
  const c = music.ctx; let b = music[name];
  if (!b || b.context !== c) { b = c.createGain(); b.gain.value = 0; b.connect(music.out); music[name] = b; }
  return b;
}
// Sounds that follow the board: crackling while something burns, glassy sparkles that grow
// with the ice on the board, a run of glass notes when ice shatters, and trembling strings
// as the stack nears the top.
function playCues(s, t, spb, root) {
  const st = s % 16, k = music.key;
  if (music.burn) {
    if (Math.random() < 0.7) noiseHit(t + Math.random() * spb * 0.8, 0.012 + Math.random() * 0.02, 0.025 + Math.random() * 0.035, 2500 + Math.random() * 5000, 'highpass');
    if (Math.random() < 0.18) noiseHit(t, 0.05, 0.05, 300 + Math.random() * 300, 'bandpass');
  }
  if (music.ice > 0 && st % 2 === 1 && Math.random() < Math.min(0.75, 0.12 * music.ice)) {
    const sc = [0, 7, 12, 14, 19, 24];
    tone('sine', mtof(root + 48 + k + sc[Math.floor(Math.random() * sc.length)]), t, spb * 3, 0.014 + 0.002 * Math.min(8, music.ice));
  }
  if (music.chime) {
    music.chime = 0;
    [12, 7, 2, 0, -5].forEach((d, i) => { const f = mtof(root + 48 + k + d), at = t + i * spb * 0.5; tone('sine', f, at, spb * 2.5, 0.05); tone('sine', f * 2.76, at, spb * 0.8, 0.01); });
  }
  const h = music.mode === 'puzzle' ? 0 : music.stack || 0;   // no trembling strings as Puzzle Box fills
  if (h >= 7) { const p = Math.min(1, (h - 6) / 5); stab('sawtooth', mtof(root + 36 + k + (st % 2)), t, spb * 0.9, 0.012 + 0.03 * p, 1400 + 2200 * p); }
}
function playStep(s, t, spb) {
  if (music.shop) {
    const base = music.out;
    music.out = musicBus('busShop');
    try { playShop(s, t, spb); } finally { music.out = base; }
    return;
  }
  if (music.results) {
    const base = music.out;
    music.out = musicBus('busR');
    try { playResults(s, t, spb); } finally { music.out = base; }
    return;
  }
  if (music.season) {
    const base = music.out, xw = music.mixW || 0, gS = Math.cos(xw * Math.PI / 2), gW = Math.sin(xw * Math.PI / 2);
    const bS = musicBus('busS'), bW = musicBus('busW');
    bS.gain.setTargetAtTime(gS, t, 0.12); bW.gain.setTargetAtTime(gW, t, 0.12);
    try {
      if (gS > 0.02) { music.out = bS; music.sFrac = music.fS; music.sLeft = music.leftS; music.late = music.lateS; playSummer(s, t, spb); }
      if (gW > 0.02) { music.out = bW; music.sFrac = music.fW; music.sLeft = music.leftW; music.late = music.lateW; playWinter(s, t, spb); }
    } finally { music.out = base; }
    // A soft shimmer swells into the thaw.
    if (!music.rose && music.season === 'winter' && music.leftW > 0.3 && music.leftW < 3.2) { music.rose = true; riser(t, music.leftW, 0.035, 900, 6000); }
    playCues(s, t, spb, 38);
    return;
  }
  playCues(s, t, spb, 45);
  const ms = { puzzle: playPuzzle, bounty: playBounty, chaos: playChaos, amnesia: playAmnesia, dig: playDig, blitz: playBlitz }[music.mode];
  if (ms) { ms(s, t, spb); return; }
  const st = s % 16, ch = CHORDS[Math.floor((s % 64) / 16)], k = music.key;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.7 : 0.45);
  if (st === 0 || st === 8 || st === 10) kick(t);
  if (st === 4 || st === 12) noiseHit(t, 0.09, 0.14, 1800, 'bandpass');
  if (st % 2 === 1) noiseHit(t, 0.03, 0.05, 7000, 'highpass');
  if (st % 2 === 0) tone('triangle', mtof(ch.r + k + (st % 4 === 2 ? 12 : 0)), t, spb * 1.8, 0.22);
  tone('square', mtof(ch.r + k + 24 + [0, ch.t, 7, 12][st % 4]), t, spb * 0.7, 0.03);
  if (s >= 64 && st % 2 === 0) { const n = MELODY[Math.floor((s % 64) / 2)]; if (n) tone('square', mtof(n + k), t, spb * 1.7, 0.06); }
}
function playWinter(s, t, spb) {
  const W = SEASON_SONGS.winter, st = s % 16, bar = Math.floor((s % 64) / 16), ch = W.chords[bar], k = music.key, late = music.late;
  const f = music.sFrac || 0, lvl = late ? (f < 0.35 ? 1 : 2) : f < 0.2 ? 0 : f < 0.55 ? 1 : 2;
  const r = ch.r + k, last = music.sLeft > 0 && music.sLeft < 16 * spb;
  // Heartbeat on 1 and 3, harder as the cold drags on (and when you're in danger); taiko toms answer it.
  const hb = 0.5 + 0.2 * f + (music.danger ? 0.2 : 0) + (late ? 0.1 : 0);
  if (st === 0 || st === 8) thump(t, hb);
  if (st === 3 || st === 11) thump(t, hb * 0.55);
  if (lvl >= 1 && (st === 6 || st === 14)) tom(t, 110, 0.2);
  if (lvl >= 2 && (st === 10 || st === 13 || st === 15)) tom(t, st === 15 ? 165 : 130, 0.16);
  // Wind gusts, one per bar, howling higher later in the storm.
  if (st === 0) wind(t, spb * 16, 0.045 + 0.05 * f, 300 + 80 * bar, 1100 + 1300 * f);
  // Low drone and a dark string pad that opens up over the season.
  if (st === 0) {
    tone('triangle', mtof(r + 12), t, spb * 16, 0.13);
    pad([r + 12, r + 12 + ch.t, r + 19].map(mtof), t, spb * 16, 0.022 + 0.03 * f + (late ? 0.015 : 0), 500 + 1500 * f);
  }
  // String ostinato, 16ths from the first beat: root, octave, fifth, and a cold half step.
  const o = W.ost[st], on = o === 'T' ? ch.t : o;
  stab('sawtooth', mtof(r + 12 + on), t, spb * 0.55, (st % 4 === 0 ? 0.06 : 0.038) * (lvl ? 1.15 : 1), 650 + 900 * f + (late ? 500 : 0));
  if (late) stab('sawtooth', mtof(r + 24 + on), t, spb * 0.45, 0.016, 1800 + 1000 * f);
  // A ticking clock, then an ice-crack backbeat.
  if (st % 2 === 0 || lvl >= 2) noiseHit(t, 0.02, st % 4 === 0 ? 0.045 : 0.025, 9500, 'highpass');
  if (lvl >= 1 && st === 12) { noiseHit(t, 0.1, 0.11, 2600, 'bandpass'); noiseHit(t, 0.04, 0.05, 8000, 'highpass'); }
  if (lvl >= 2 && st === 4) noiseHit(t, 0.08, 0.07, 2600, 'bandpass');
  // Late blizzards: brass stabs on the whole chord, hit on 1 and the "and" of 3.
  if (late && (st === 0 || st === 10)) [0, ch.t, 7].forEach(n => stab('sawtooth', mtof(r + 24 + n), t, spb * 2.2, 0.026, 1500 + 1200 * f));
  // Trembling strings: 16ths rocking a half step apart.
  if (lvl >= 2) stab('sawtooth', mtof(r + 24 + (st >= 8 ? ch.t : 0) + (st % 2 ? 1 : 0) + 12), t, spb * 0.9, 0.022, 1600 + 1200 * f);
  // The summer tune in the minor, on icy bells (slightly out-of-tune overtone for a glassy ring).
  const n = st % 2 === 0 ? W.bells[Math.floor((s % 64) / 2)] : 0;
  if (n && (lvl >= 1 || st % 4 === 0)) {
    const fq = mtof(n + k + 12);
    tone('sine', fq, t, spb * 5, 0.058); tone('sine', fq * 2.76, t, spb * 1.4, 0.011);
    if (late) tone('triangle', mtof(n + k), t, spb * 1.6, 0.03);
  }
  // Holding out for the thaw: a soft roll and climbing toms through the last bar.
  if (last) { const p = 1 - music.sLeft / (16 * spb); noiseHit(t, 0.05, 0.015 + 0.05 * p, 1800, 'bandpass'); if (st % 4 === 0) tom(t, 110 + 80 * p, 0.05 + 0.06 * p); }
}
function playSummer(s, t, spb) {
  const S = SEASON_SONGS.summer, st = s % 16, bar = Math.floor((s % 64) / 16), ch = S.chords[bar], k = music.key, late = music.late;
  const f = music.sFrac || 0, lvl = late ? (f < 0.3 ? 1 : 2) : f < 0.12 ? 0 : f < 0.45 ? 1 : 2;
  const r = ch.r + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.7 : 0.45);
  // Four on the floor, with an extra push into the next bar once it's hot.
  if (st % 4 === 0 || (lvl === 2 && st === 14)) kick(t);
  // Claps on 2 and 4, and a snare fill at the end of each 4-bar phrase.
  if (lvl >= 1 && (st === 4 || st === 12)) { noiseHit(t, 0.12, 0.16, 1900, 'bandpass'); noiseHit(t, 0.05, 0.06, 5000, 'highpass'); }
  if (lvl >= 1 && bar === 3 && st >= 12) noiseHit(t, 0.07, 0.06 + 0.02 * (st - 12), 2200, 'bandpass');
  // Hats: open on the offbeat, closed 16ths once it heats up; a ride shimmer in late summers.
  if (st % 4 === 2) noiseHit(t, 0.09, 0.06, 7000, 'highpass');
  else if (lvl >= 2 || st % 2 === 0) noiseHit(t, 0.02, 0.035, 9500, 'highpass');
  if (late && st % 2 === 0) noiseHit(t, 0.3, 0.016, 6000, 'highpass');
  // Rolling octave bass, 16ths the whole way; late summers pump on the offbeat.
  stab('sawtooth', mtof(r + (st % 2 ? 12 : 0)), t, spb * 0.85, late && st % 4 === 2 ? 0.11 : 0.085, 800 + 1100 * f + (late ? 400 : 0));
  // Bright arpeggio.
  const ar = S.arp[st]; stab('square', mtof(r + 24 + (ar === 16 ? ch.t + 12 : ar === 19 ? 19 : ar)), t, spb * 0.7, 0.028, 2600 + 2400 * f);
  // Late summers: offbeat piano-style chord stabs.
  if (late && st % 4 === 2) [12, 12 + ch.t, 19].forEach(n => stab('square', mtof(r + 12 + n), t, spb * 0.9, 0.015, 2400));
  // Lead melody within seconds of the thaw, doubled an octave up when it's hot.
  if (lvl >= 1 && st % 2 === 0) {
    const n = S.melody[Math.floor((s % 64) / 2)];
    if (n) { stab('square', mtof(n + k), t, spb * 1.6, 0.05, 3200); if (lvl === 2 || late) tone('triangle', mtof(n + k + 12), t, spb * 0.9, 0.022); }
  }
  // The blizzard's coming: wind rising under the last stretch.
  if (f > 0.85 && st === 0) wind(t, spb * 16, 0.05, 600, 2400);
}
// The newer modes each have a song of their own on the main theme (A minor: Am, F, C, G), and each builds with what
// the mode is doing (music.mi runs 0 → 1). Puzzle Box is a lo-fi study beat (82 bpm) that tightens a little in the last
// minute. Bounty is a spaghetti western: a gallop, twangy guitar and a whistled tune, with a whip crack for every
// bounty caught. Chaos Carnage is a funfair organ that changes costume with every rule (a siren warns of the next).
// Amnesia is a fading dream: soft piano and a music box that forgets a note of its tune for every letter forgotten.
const MODE_SONGS = {
  bounty: { chords: [{ r: 45, t: 3 }, { r: 43, t: 4 }, { r: 41, t: 4 }, { r: 40, t: 4 }],
    whistle: [76, 0, 0, 79, 81, 0, 79, 76, 74, 0, 0, 72, 74, 0, 0, 0, 76, 0, 0, 79, 81, 0, 84, 83, 80, 0, 0, 0, 76, 0, 0, 0] },
  amnesia: { chords: [{ r: 45, v: [0, 3, 7, 10] }, { r: 41, v: [0, 4, 7, 11] }, { r: 48, v: [0, 4, 7, 11] }, { r: 43, v: [0, 4, 7, 9] }] },
};
// The same few tune notes go first every time, so the music box forgets the way the board does.
const AMN_DROP = MELODY.map((n, i) => [n ? hashStr('amn-note:' + i) % 1000 / 1000 : 2, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
// Puzzle Box: a bright, bouncy falling-block puzzle tune of its own, in A minor with the harmonic minor's G sharp.
// A clear stepwise lead on a soft square wave, a bass that bounces between octaves on every eighth, and chip
// drums: the classic shape of the genre (about 120 bpm, 4/4, i–V and iv–V). Eight bars of the main tune (A),
// and every third time round a higher, longer-lined second part (B). It builds as the clock runs: drums from
// the first loop, a marimba arpeggio from about a minute and a half, and in the last minute it speeds up,
// the hats run in sixteenths and the lead doubles an octave up. Every word you light rings a chime that climbs
// the scale, so a combo plays a little run and the tune answers what you build.
const PZ_SONG = (() => {
  const A = [[76, 2], [69, 1], [71, 1], [72, 2], [71, 1], [69, 1], [68, 2], [71, 1], [76, 1], [74, 3], [72, 1],
    [72, 1], [71, 1], [69, 1], [72, 1], [76, 2], [81, 2], [77, 1], [76, 1], [74, 1], [77, 1], [76, 2], [71, 2],
    [69, 2], [72, 1], [77, 1], [76, 2], [74, 1], [72, 1], [76, 2], [72, 1], [76, 1], [79, 2], [76, 2],
    [77, 1], [76, 1], [74, 1], [72, 1], [74, 2], [77, 2], [76, 3], [74, 1], [71, 2], [68, 2]];
  const B = [[81, 6], [79, 1], [77, 1], [79, 2], [74, 2], [71, 2], [74, 2], [76, 6], [74, 1], [72, 1], [69, 2], [72, 2], [76, 2], [81, 2],
    [77, 4], [81, 2], [77, 2], [79, 1], [77, 1], [76, 1], [74, 1], [71, 4], [68, 2], [71, 2], [76, 2], [80, 2], [83, 4], [0, 4]];
  // 64 eighths: [note, length in eighths] where a note starts, null while it rings.
  const ex = m => { const o = []; for (const [n, l] of m) { o.push([n, l]); for (let i = 1; i < l; i++) o.push(null); } return o; };
  // The chord on each half bar: [root, third above it].
  const hA = [[45, 3], [45, 3], [40, 4], [40, 4], [45, 3], [45, 3], [38, 3], [40, 4], [41, 4], [41, 4], [48, 4], [48, 4], [38, 3], [38, 3], [40, 4], [40, 4]];
  const hB = [[41, 4], [41, 4], [43, 4], [43, 4], [48, 4], [48, 4], [45, 3], [45, 3], [38, 3], [38, 3], [43, 4], [43, 4], [40, 4], [40, 4], [40, 4], [40, 4]];
  return { A: ex(A), B: ex(B), hA, hB, chime: [69, 71, 72, 74, 76, 77, 80, 81, 83, 84, 86, 88] };
})();
function playPuzzle(s, t, spb) {
  const P = PZ_SONG, st = s % 16, k = music.key, f = music.mi || 0, late = f >= 0.8;
  if (s === 0 || !music.pzLoop) music.pzLoop = (music.pzLoop || 0) + 1;
  const loop = music.pzLoop, secB = loop % 3 === 0, ch = (secB ? P.hB : P.hA)[Math.floor(s / 8)], r = ch[0] + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.6 : 0.4);
  // Bass: root and its octave on alternate eighths, the fifth below to turn each bar round.
  if (s % 2 === 0) {
    const e = (s / 2) % 8, br = (r >= 43 ? r - 12 : r), n = e === 7 ? br + 7 : br + (e % 2 ? 12 : 0);
    tone('triangle', mtof(n), t, spb * 1.7, 0.2); stab('square', mtof(n), t, spb * 1.2, 0.045, 700 + 500 * f);
  }
  // Chip drums: kick on one and three, a snare on two and four, hats on the eighths (sixteenths in the last minute).
  if (loop > 1 || f > 0.04) {
    if (st === 0 || st === 8 || (f > 0.55 && st === 10)) kick(t);
    if (st === 4 || st === 12) { noiseHit(t, 0.08, 0.1, 2300, 'bandpass'); noiseHit(t, 0.03, 0.045, 6500, 'highpass'); }
    if (st % 2 === 0 || late) noiseHit(t, 0.02, st % 4 === 2 ? 0.032 : 0.02, 8500, 'highpass');
  }
  // The lead: a soft square with a triangle under it; an octave up as well in the last minute.
  if (s % 2 === 0) {
    const m = (secB ? P.B : P.A)[s / 2];
    if (m && m[0]) {
      const q = mtof(m[0] + k), d = spb * 2 * m[1] * 0.9;
      stab('square', q, t, d, 0.052, 2200 + 1400 * f); tone('triangle', q, t, d, 0.03);
      if (late) stab('square', q * 2, t, d * 0.7, 0.014, 4200);
    }
  }
  // Marimba arpeggio through the chord, from about a minute and a half in.
  if (f > 0.3 || loop > 5) { const ar = [0, 7, 12, ch[1] + 12][st % 4] + (st >= 8 ? 7 : 0), q = mtof(r + 12 + ar); tone('sine', q, t, spb * 1.1, 0.03); tone('sine', q * 4, t, spb * 0.2, 0.004); }
  // Moss growing: a soft leafy rustle and a low pluck. A gem word: a quick sparkle up the chord.
  if (music.pzRustle) { music.pzRustle = 0; noiseHit(t, 0.35, 0.05, 1400, 'bandpass'); noiseHit(t + 0.06, 0.25, 0.03, 2600, 'bandpass'); tone('triangle', mtof(r - 5), t, spb * 3, 0.07); }
  if (music.pzGlint) { music.pzGlint = 0; [0, 7, 12, 19].forEach((d, i) => { const q = mtof(r + 36 + d); tone('sine', q, t + i * spb * 0.5, spb * 2, 0.04); tone('sine', q * 2.76, t + i * spb * 0.5, spb * 0.5, 0.01); }); }
  // A chime for each word lit, climbing the scale word by word (a combo plays a run).
  if (music.pzChime) {
    const n = Math.min(5, music.pzChime); music.pzChime = 0;
    for (let i = 0; i < n; i++) {
      const at = t + i * spb, q = mtof(P.chime[(music.pzRun = ((music.pzRun || 0) + 1) % P.chime.length)] + k + 12);
      tone('sine', q, at, spb * 3, 0.06); tone('sine', q * 2.76, at, spb * 0.8, 0.012);
    }
  }
}
function playBounty(s, t, spb) {
  const B = MODE_SONGS.bounty, st = s % 16, bar = Math.floor((s % 64) / 16), ch = B.chords[bar], k = music.key, f = music.mi || 0, r = ch.r + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.6 : 0.4);
  // Gallop: da-da-DUM on every beat.
  if (st % 4 === 0) thump(t, 0.6); else if (st % 4 === 2 || st % 4 === 3) noiseHit(t, 0.04, 0.05 + 0.04 * f, 900, 'bandpass');
  if (f > 0.35 && (st === 4 || st === 12)) { noiseHit(t, 0.1, 0.12, 2000, 'bandpass'); noiseHit(t, 0.03, 0.05, 6000, 'highpass'); }
  // Twangy guitar: root, fifth, octave picked in eighths, ringing out.
  if (st % 2 === 0) stab('sawtooth', mtof(r + [0, 7, 12, 7][(st / 2) % 4]), t, spb * 1.8, 0.075, 1500 + 900 * f);
  if (st === 0) tone('triangle', mtof(r - 12), t, spb * 8, 0.2);
  // Whistled tune with a canyon echo, once a bounty is up.
  if (f > 0.05 && st % 2 === 0) { const n = B.whistle[Math.floor((s % 64) / 2)]; if (n) { const q = mtof(n + k); tone('sine', q, t, spb * 2.2, 0.075); tone('sine', q, t + spb * 3, spb * 1.6, 0.022); } }
  // High noon: an anvil ting at the end of each bar when the run multiplier is up.
  if (f > 0.6 && st === 14) { tone('sine', 2093, t, 0.4, 0.03); tone('sine', 2093 * 2.6, t, 0.15, 0.009); }
  if (music.whip) { music.whip = 0; noiseHit(t, 0.06, 0.16, 5000, 'highpass'); const c = music.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(2600, t); o.frequency.exponentialRampToValueAtTime(300, t + 0.12); g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14); o.connect(g); g.connect(music.out); o.start(t); o.stop(t + 0.16); }
}
function playChaos(s, t, spb) {
  const st = s % 16, ch = CHORDS[Math.floor((s % 64) / 16)], k = music.key, rule = music.rule || '', r = ch.r + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.6 : 0.4);
  if (music.ruleNew) { music.ruleNew = 0; crash(t, 0.08); thump(t, 0.4); }
  // The siren: the next rule is coming.
  if (music.warn && (st === 0 || st === 8)) tone('square', st === 0 ? 880 : 660, t, spb * 3.5, 0.03);
  if (music.warn && !music.warned && music.warnLeft > 0.4) { music.warned = true; riser(t, music.warnLeft, 0.022, 600, 3000); }
  const sparse = rule === 'drought', heavy = rule === 'giants' || rule === 'rockslide';
  // Oom-pah: bass on the beat, organ chord on the offbeat, a kick on 1 and 3 (every beat, with a clap, under a rule).
  if (st % 4 === 0) tone('triangle', mtof(r - 12 + (st === 8 ? 7 : 0) - (heavy ? 12 : 0)), t, spb * 1.5, 0.24);
  if (!sparse && st % 4 === 2) [12, 12 + ch.t, 19].forEach(n => stab('square', mtof(r + n), t, spb * 1.2, 0.028, 2200));
  if (st % 8 === 0 || (rule && st % 4 === 0)) kick(t);
  if (rule && (st === 4 || st === 12)) noiseHit(t, 0.1, 0.1, 1800, 'bandpass');
  if (rule === 'bombs' && (st === 0 || st === 6 || st === 12)) tom(t, st === 12 ? 90 : 120, 0.2);
  if (rule === 'rockslide' && Math.random() < 0.5) noiseHit(t, 0.08, 0.04, 200 + Math.random() * 300, 'lowpass');
  if (rule === 'hyper' || rule === 'jackpot' || st % 2 === 0) noiseHit(t, 0.02, 0.04, 8500, 'highpass');
  // The calliope tune (played backwards under the Backwards rule), wobbling under Tilt, sparkling under Wildcards.
  if (st % 2 === 0) {
    const i = Math.floor((s % 64) / 2), n = MELODY[rule === 'backwards' ? 31 - i : i];
    if (n && !sparse) { const det = rule === 'tilt' ? (st % 4 ? 30 : -30) : 0, q = mtof(n + k + det / 100); stab('square', q, t, spb * 1.5, 0.05, 3000); tone('triangle', q * 2, t, spb * 0.8, 0.018); }
  }
  if (rule === 'wild' && st % 2 === 1) stab('square', mtof(r + 36 + [0, 7, 12, 16][(st >> 1) % 4]), t, spb * 0.6, 0.018, 5000);
  if (rule === 'jackpot' && (st === 0 || st === 6)) [0, ch.t, 7].forEach(n => stab('sawtooth', mtof(r + 24 + n), t, spb * 2.4, 0.03, 2600));
}
function playAmnesia(s, t, spb) {
  const A = MODE_SONGS.amnesia, st = s % 16, bar = Math.floor((s % 64) / 16), ch = A.chords[bar], k = music.key, f = music.mi || 0, r = ch.r + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.55 : 0.35);
  // A slow heartbeat and a hazy pad.
  if (st === 0 || st === 10) thump(t, st === 0 ? 0.42 : 0.25);
  if (st === 0) pad(ch.v.slice(0, 3).map(n => mtof(r + 12 + n)), t, spb * 16, 0.045 + 0.015 * f, 900 + 600 * f);
  if (f > 0.3 && (st === 4 || st === 12)) noiseHit(t, 0.12, 0.04, 1600, 'bandpass');
  // Soft piano: the chord rising and falling in eighths.
  if (st % 2 === 0) { const n = ch.v[[0, 1, 2, 3, 2, 1, 2, 1][(st / 2) % 8]], q = mtof(r + 24 + n); tone('sine', q, t, spb * 3, 0.05); tone('triangle', q * 2, t, spb * 0.5, 0.007); }
  // The music box: one more note of the tune gone for every letter forgotten, leaving a faint echo where it was.
  if (st % 2 === 0) {
    const i = Math.floor((s % 64) / 2), n = MELODY[i];
    if (n) {
      const lost = AMN_DROP.indexOf(i) < (music.amnN || 0), q = mtof(n + k + 12);
      if (!lost) { tone('sine', q, t, spb * 5, 0.065); tone('sine', q * 2.76, t, spb * 1.2, 0.012); }
      else tone('sine', q, t + spb, spb * 3, 0.009);
    }
  }
  // A swell before each letter goes, and a slipping chirp when it does.
  if (!music.swelled && music.swellLeft > 0.4 && music.swellLeft < 3.2) { music.swelled = true; riser(t, music.swellLeft, 0.026, 400, 2400); }
  if (music.forget) { music.forget = 0; const c = music.ctx, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(1200, t); o.frequency.exponentialRampToValueAtTime(260, t + 0.6); g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7); o.connect(g); g.connect(music.out); o.start(t); o.stop(t + 0.75); }
}
// Gold Rush: a mining-town hoedown in E minor (Em, C, D, B). A minecart rattles along underneath: boom-chick bass, a
// clickety-clack on the rails and a banjo picking through the chords, then a harmonica tune once the ore starts
// paying. It gets busier the deeper you dig (music.mi runs 0 → 1), the rails rumble in the seconds before rock
// rises, and every rise lands with a boom.
MODE_SONGS.dig = { chords: [{ r: 40, t: 3 }, { r: 36, t: 4 }, { r: 38, t: 4 }, { r: 35, t: 4 }],
  tune: [76, 0, 79, 76, 74, 0, 71, 0, 72, 0, 76, 72, 71, 0, 0, 0, 74, 0, 78, 74, 72, 0, 69, 0, 71, 0, 75, 78, 76, 0, 0, 0],
  roll: [0, 7, 12, 0, 7, 12, 'T', 7] };
function playDig(s, t, spb) {
  const D = MODE_SONGS.dig, st = s % 16, bar = Math.floor((s % 64) / 16), ch = D.chords[bar], k = music.key, f = music.mi || 0, r = ch.r + k;
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.6 : 0.4);
  // Boom-chick: root and fifth on the beat, a brushed snare on two and four.
  if (st % 4 === 0) tone('triangle', mtof(r - 12 + (st % 8 ? 7 : 0)), t, spb * 2.6, 0.22);
  if (st === 0 || st === 8) thump(t, 0.42);
  if (st === 4 || st === 12) { noiseHit(t, 0.09, 0.09, 2600, 'bandpass'); noiseHit(t, 0.03, 0.035, 7000, 'highpass'); }
  // The minecart on the rails: clickety-clack into every bar, and into every half bar once you're deep.
  if (st === 14 || st === 15 || (f > 0.45 && (st === 6 || st === 7))) noiseHit(t, 0.025, 0.05, 4200, 'bandpass');
  if (st % 2 === 1) noiseHit(t, 0.015, 0.018 + 0.012 * f, 9000, 'highpass');
  // Banjo roll: a bright pluck through the chord in eighths (sixteenths once you're deep).
  if (st % 2 === 0 || f > 0.6) {
    const o = D.roll[(st >> (f > 0.6 ? 0 : 1)) % 8], q = mtof(r + 24 + (o === 'T' ? ch.t + 12 : o));
    stab('square', q, t, spb * 0.7, 0.026, 3200); tone('triangle', q, t, spb * 0.45, 0.025);
  }
  // A pickaxe ringing on the backbeat once you're a few layers down.
  if (f > 0.25 && st === 12) { tone('square', 1760, t, 0.06, 0.012); tone('sine', 2637, t, 0.18, 0.016); tone('sine', 3951, t, 0.08, 0.006); }
  // The harmonica tune, from the second time round (or as soon as the first ore pays out).
  if ((s >= 64 || music.digGot) && st % 2 === 0) {
    const n = D.tune[Math.floor((s % 64) / 2)];
    if (n) { const q = mtof(n + k); stab('square', q, t, spb * 1.7, 0.034, 1900); stab('sawtooth', q, t, spb * 1.4, 0.012, 1200); }
  }
  // The rails rumble before rock rises; the rise lands with a boom.
  if (music.digWarn && st % 4 === 0) { tom(t, 70 + 10 * (st / 4), 0.12); noiseHit(t, 0.3, 0.03, 160, 'lowpass'); }
  if (music.digRose) { music.digRose = 0; thump(t, 0.8); noiseHit(t, 1.2, 0.12, 140, 'lowpass'); crash(t + spb * 2, 0.04); }
}
// Blitz: a breakbeat against the clock in A minor (Am, F, G, E). A clock ticks through it, the arpeggio and drums pile
// on as the clock runs down (music.mi runs 0 → 1), the last 10 seconds bring a heartbeat and an alarm, and while
// Freeze holds the clock the drums drop out and the music hangs in the air.
MODE_SONGS.blitz = { chords: [{ r: 45, t: 3 }, { r: 41, t: 4 }, { r: 43, t: 4 }, { r: 40, t: 4 }],
  arp: [0, 7, 12, 'T', 12, 7, 'T', 7, 0, 7, 12, 'T', 19, 'T', 12, 7] };
function playBlitz(s, t, spb) {
  const Z = MODE_SONGS.blitz, st = s % 16, bar = Math.floor((s % 64) / 16), ch = Z.chords[bar], k = music.key, f = music.mi || 0, r = ch.r + k;
  const ar = o => o === 'T' ? ch.t + 12 : o;
  if (music.bzFrozen) {
    // Time stands still: a held chord, a slow glassy arpeggio, and the clock goes quiet.
    if (st === 0) { pad([r + 12, r + 12 + ch.t, r + 19, r + 24].map(mtof), t, spb * 16, 0.04, 2200); tone('triangle', mtof(r - 12), t, spb * 16, 0.12); }
    if (st % 4 === 0) { const q = mtof(r + 36 + ar(Z.arp[st])); tone('sine', q, t, spb * 4, 0.035); tone('sine', q * 2.76, t, spb, 0.008); }
    return;
  }
  if (music.danger && (st === 0 || st === 3)) thump(t, st === 0 ? 0.6 : 0.4);
  // Breakbeat: kick, kick-snare and ghost notes; a snare roll into every fourth bar once the clock is low.
  if (st === 0 || st === 6 || st === 10) kick(t);
  if (st === 4 || st === 12) { noiseHit(t, 0.11, 0.13, 2000, 'bandpass'); noiseHit(t, 0.04, 0.06, 6500, 'highpass'); }
  if (f > 0.3 && (st === 7 || st === 15)) noiseHit(t, 0.05, 0.04, 2200, 'bandpass');
  if (f > 0.55 && bar === 3 && st >= 12) noiseHit(t, 0.06, 0.05 + 0.015 * (st - 12), 2400, 'bandpass');
  // The clock: tick and tock on the eighths, sixteenths once time is short.
  if (st % 2 === 0 || f > 0.7) tone('sine', st % 4 === 0 ? 1900 : 1400, t, 0.03, st % 4 === 0 ? 0.03 : 0.02);
  // Driving bass in eighths.
  if (st % 2 === 0) stab('sawtooth', mtof(r - 12 + (st % 8 === 6 ? 12 : 0)), t, spb * 1.6, 0.09, 700 + 900 * f);
  // The arpeggio, brighter and busier as the clock falls.
  if (st % 2 === 0 || f > 0.4) stab('square', mtof(r + 24 + ar(Z.arp[st])), t, spb * 0.7, 0.022 + 0.012 * f, 2400 + 2600 * f);
  // A chord hit on the downbeat of every bar.
  if (st === 0) [12, 12 + ch.t, 19].forEach(n => stab('sawtooth', mtof(r + n), t, spb * 3, 0.02 + 0.012 * f, 2000));
  // The last 10 seconds: a heartbeat and a two-note alarm.
  if (music.bzLate) {
    if (st === 0 || st === 3 || st === 8 || st === 11) thump(t, 0.5);
    if (st === 0 || st === 8) { tone('square', 1320, t, spb * 1.5, 0.022); tone('square', 990, t + spb * 2, spb * 1.5, 0.02); }
  }
}
// Results: a laid-back chill-hop groove for the end screen. Same chords as the main theme
// (A minor, F, C, G) in softer, jazzier voicings, swung hats, a warm sub bass, electric-piano
// comping and vinyl crackle. After four bars the main melody comes back on a soft lead with a
// dotted-eighth echo. Rot & Thaw runs add a few icy bells.
const RESULTS_SONG = {
  chords: [{ r: 45, v: [3, 7, 10, 14] }, { r: 41, v: [4, 7, 11, 14] }, { r: 48, v: [4, 7, 11, 14] }, { r: 43, v: [4, 9, 10, 14] }],
  comp: [2, 6, 11],
};
function playResults(s, t, spb) {
  const R = RESULTS_SONG, st = s % 16, bar = Math.floor((s % 64) / 16), ch = R.chords[bar], r = ch.r;
  const sw = st % 4 === 2 ? spb * 0.32 : 0; // swing on the off-eighths
  // Soft kick, a little behind the beat on the "and" of 2; a rimshot backbeat.
  if (st === 0 || st === 7 || st === 10) thump(t, st === 0 ? 0.55 : 0.38);
  if (st === 4 || st === 12) { noiseHit(t, 0.13, 0.075, 1500, 'bandpass'); tone('triangle', 340, t, 0.05, 0.03); }
  if (bar === 3 && st === 15) noiseHit(t, 0.08, 0.04, 1500, 'bandpass');
  // Swung closed hats, an open one into each bar.
  if (st % 2 === 0) noiseHit(t + sw, st === 14 ? 0.16 : 0.025, st === 14 ? 0.03 : 0.024 + (st % 4 === 0 ? 0.008 : 0), 8500, 'highpass');
  // Vinyl crackle.
  if (Math.random() < 0.4) noiseHit(t + Math.random() * spb, 0.006, 0.006 + Math.random() * 0.012, 2500 + Math.random() * 4000, 'highpass');
  // Warm pad for the whole bar.
  if (st === 0) pad(ch.v.slice(0, 3).map(n => mtof(r + 12 + n)), t, spb * 16, 0.032, 1300);
  // Sub bass: root, a push on the "and" of 2, the octave, and the fifth leading on.
  const bass = { 0: [0, 5], 7: [0, 2], 10: [12, 2], 14: [7, 2] }[st];
  if (bass) tone('triangle', mtof(r - 12 + bass[0]), t, spb * bass[1], 0.19);
  // Electric piano: three upper notes of the chord, a tine on top, swung.
  if (R.comp.includes(st)) {
    const at = t + sw, len = st === 11 ? spb * 4 : spb * 3;
    ch.v.slice(1).forEach(n => { const f = mtof(r + 24 + n); tone('sine', f, at, len, 0.03); tone('triangle', f * 2, at, spb * 0.6, 0.005); });
  }
  // The main tune, from the fifth bar on, with an echo.
  if (s >= 64 && st % 2 === 0) {
    const n = MELODY[Math.floor((s % 64) / 2)];
    if (n) {
      const f = mtof(n), at = t + sw;
      tone('triangle', f, at, spb * 3.2, 0.06); tone('sine', f * 2, at, spb * 1.2, 0.012);
      tone('triangle', f, at + spb * 3, spb * 2.4, 0.02);
    }
  }
  // Rot & Thaw: icy bells on the third beat of every other bar.
  if (music.resRot && st === 8 && bar % 2 === 1) { const f = mtof(r + 36 + ch.v[3]); tone('sine', f, t, spb * 8, 0.03); tone('sine', f * 2.76, t, spb * 2, 0.007); }
}
// The Shop: one tune in each trader's own costume, on its own bus, faded in as you come through the door. The Book
// Pedlar plays it as a Tuscan street band (mandolin tremolo, accordion and an oom-pah bass with a tambourine), the
// Harbour Copyist on a harp over a drone and a frame drum in a Phrygian mode, the Moth Binder on harpsichord over a
// ticking clock, the Corvid Broker as a swung clarinet with a walking bass, brushes and the odd coin, and the Book
// Smuggler on a low fiddle with a soft stomp and the wind outside the barn.
const SHOP_SONG = (() => {
  // The tune in steps of each look's scale (0 is the root, 7 the octave up), an eighth each; null holds or rests.
  const A = [4, null, 2, 4, 7, null, 4, 2, 5, null, 4, 2, 0, null, 2, null, 3, null, 5, 7, 8, 7, 5, 3, 4, null, 6, 4, 1, null, null, null];
  const B = [7, null, 9, 7, 4, null, 2, 4, 5, null, 7, 5, 2, null, 0, null, 3, 5, 7, null, 5, 3, 2, 1, 0, null, null, null, null, null, null, null];
  const len = m => m.map((n, i) => { if (n == null) return 0; let k = 1; while (i + k < m.length && m[i + k] == null && k < 6) k++; return k * 2; });
  return { A, B, lA: len(A), lB: len(B), ch: [0, 5, 3, 4],
    looks: { pedlar: { root: 62, sc: [0, 2, 4, 5, 7, 9, 11], bpm: 112 }, copyist: { root: 62, sc: [0, 1, 4, 5, 7, 8, 10], bpm: 92 },
      binder: { root: 57, sc: [0, 2, 3, 5, 7, 8, 11], bpm: 86 }, broker: { root: 55, sc: [0, 2, 3, 5, 7, 9, 10], bpm: 100 },
      smuggler: { root: 52, sc: [0, 2, 3, 5, 7, 8, 10], bpm: 76 }, owl: { root: 50, sc: [0, 2, 3, 5, 7, 9, 10], bpm: 72 },
      astro: { root: 57, sc: [0, 2, 4, 6, 7, 9, 11], bpm: 96 }, kraken: { root: 50, sc: [0, 2, 3, 5, 7, 8, 10], bpm: 80 },
      dread: { root: 48, sc: [0, 1, 3, 5, 7, 8, 10], bpm: 66 }, skyship: { root: 60, sc: [0, 2, 4, 5, 7, 9, 10], bpm: 120 },
      mole: { root: 55, sc: [0, 2, 4, 5, 7, 9, 10], bpm: 104 } },
    // New traders play their world-mate's arrangement for now.
    alias: { knight: 'dread', whale: 'kraken', spider: 'mole', wizard: 'owl' } };
})();
const shopDeg = (L, d) => L.root + 12 * Math.floor(d / 7) + L.sc[((d % 7) + 7) % 7];
function playShop(s, t, spb) {
  const S = SHOP_SONG, id = S.alias[music.shop] || music.shop, L = S.looks[id] || S.looks.pedlar, st = s % 16, bar = Math.floor((s % 64) / 16);
  const sB = s >= 64, mi = (s % 64) >> 1, mel = st % 2 === 0 ? (sB ? S.B : S.A)[mi] : null, len = mel == null ? 0 : (sB ? S.lB : S.lA)[mi] * spb;
  const ch = [0, 2, 4].map(k => shopDeg(L, S.ch[bar] + k)), n = mel == null ? 0 : mtof(shopDeg(L, mel) + 12);
  if (id === 'copyist') {
    if (st === 0 && bar % 2 === 0) { tone('triangle', mtof(L.root - 24), t, spb * 32, 0.1); tone('sine', mtof(L.root - 17), t, spb * 32, 0.035); }
    if (st === 0 || st === 6 || st === 10) thump(t, st === 0 ? 0.5 : 0.32);
    if (st === 4 || st === 12 || st === 14) noiseHit(t, 0.05, st === 12 ? 0.06 : 0.035, 3400, 'bandpass');
    if (st % 4 === 2) tone('triangle', mtof(ch[(st >> 2) % 3]), t, spb * 2.2, 0.022);
    if (n) { tone('triangle', n, t, Math.max(spb * 2, len) * 1.2, 0.065); tone('sine', n * 2, t, spb * 0.7, 0.014); }
    if (bar === 3 && st === 8) tone('sine', mtof(L.root + 36), t, spb * 6, 0.01);
  } else if (id === 'binder') {
    if (st % 2 === 0) stab('square', mtof(ch[[0, 2, 1, 2][(st >> 1) % 4]] - 12), t, spb * 1.4, 0.028, 2400);
    if (st % 4 === 0) noiseHit(t, 0.012, st % 8 === 0 ? 0.032 : 0.022, st % 8 === 0 ? 9000 : 6500, 'highpass');
    if (st === 0) tone('triangle', mtof(ch[0] - 24), t, spb * 14, 0.11);
    if (n) { stab('square', n, t, Math.min(len, spb * 3), 0.042, 3600); stab('sawtooth', n * 2, t, spb * 0.5, 0.008, 4200); }
  } else if (id === 'broker') {
    const sw = st % 4 === 2 ? spb * 0.34 : 0;
    if (st % 4 === 0) { tone('triangle', mtof([ch[0], ch[1], ch[2], ch[1] + 1][st >> 2] - 24), t, spb * 2.6, 0.17); noiseHit(t, 0.02, 0.02, 900, 'lowpass'); }
    if (st % 2 === 0) noiseHit(t + sw, 0.07, st % 8 === 4 ? 0.04 : 0.016, 4200, 'bandpass');
    if (st === 0 || st === 6) ch.forEach(c => tone('triangle', mtof(c), t + (st === 6 ? spb * 0.34 : 0), spb * 1.4, 0.016));
    if (n) { tone('triangle', n, t + sw, Math.max(spb * 1.5, len * 0.9), 0.055); tone('sine', n * 3, t + sw, Math.max(spb, len * 0.5), 0.006); }
    if (bar === 3 && st === 14 && !sB) { tone('sine', 2093, t, 0.6, 0.02); tone('sine', 5651, t, 0.18, 0.007); }
  } else if (id === 'smuggler') {
    if (st === 0 || st === 8) thump(t, st === 0 ? 0.45 : 0.3);
    if (st === 0 && bar === 0) wind(t, spb * 64, 0.028, 280, 900);
    if (st === 0) { stab('sawtooth', mtof(ch[0] - 12), t, spb * 15, 0.026, 800); stab('sawtooth', mtof(ch[2] - 12), t, spb * 15, 0.014, 700); }
    if (n) { stab('sawtooth', n, t, Math.max(spb * 2, len), 0.034, 1500); stab('sawtooth', n * 1.004, t, Math.max(spb * 2, len), 0.014, 1200); }
    if (st === 12 && bar % 2 === 1) noiseHit(t, 0.03, 0.02, 6000, 'highpass');
  } else if (id === 'owl') {
    // A slow processional: a low drone, a hand bell every other bar, the tune on soft flutes.
    if (st === 0 && bar % 2 === 0) { tone('sine', mtof(L.root - 24), t, spb * 32, 0.09); tone('triangle', mtof(L.root - 17), t, spb * 32, 0.03); }
    if (st === 0) { tone('sine', mtof(ch[0] + 24), t, spb * 10, 0.018); tone('sine', mtof(ch[0] + 31), t, spb * 6, 0.006); }
    if (st === 8) ch.forEach(c => tone('triangle', mtof(c - 12), t, spb * 7, 0.012));
    if (n) { tone('sine', n, t, Math.max(spb * 2.5, len * 1.3), 0.06); tone('triangle', n, t, Math.max(spb * 2, len), 0.016); }
  } else if (id === 'astro') {
    // Cold arpeggios over a long pad, with a sonar blip at the end of each phrase.
    if (st === 0) pad(ch.map(c => mtof(c - 12)), t, spb * 16, 0.03, 1400);
    stab('square', mtof(ch[[0, 1, 2, 1][st % 4]] + (st % 8 >= 4 ? 12 : 0)), t, spb * 0.8, 0.014, 2600);
    if (st % 4 === 0) tone('sine', mtof(ch[0] - 24), t, spb * 3, 0.13);
    if (st % 4 === 2) noiseHit(t, 0.02, 0.012, 9500, 'highpass');
    if (n) { tone('sine', n, t, Math.max(spb * 2, len), 0.05); tone('triangle', n * 2.001, t, Math.max(spb, len * 0.6), 0.01); }
    if (bar === 3 && st === 14) tone('sine', 1760, t, 0.5, 0.012);
  } else if (id === 'kraken') {
    // Down in the hold: a slow swell of low strings, wobbling chords and bubbles rising.
    if (st === 0) { tone('sine', mtof(ch[0] - 24), t, spb * 16, 0.12); stab('sawtooth', mtof(ch[0] - 12), t, spb * 15, 0.016, 520); }
    if (st === 4 || st === 12) ch.forEach((c, i) => { tone('triangle', mtof(c), t, spb * 3.5, 0.011); tone('triangle', mtof(c) * 1.006, t + i * 0.02, spb * 3.5, 0.008); });
    if (st % 8 === 3 || (st === 14 && bar % 2)) [0, 1, 2].forEach(i => tone('sine', 900 + 260 * i + 90 * bar, t + i * 0.06, 0.07, 0.008));
    if (n) { tone('triangle', n, t, Math.max(spb * 2, len) * 1.15, 0.055); tone('sine', n * 0.997, t, Math.max(spb * 2, len), 0.02); }
  } else if (id === 'dread') {
    // A crypt: a low drone, a slow heartbeat, a dripping bell and the tune on a dark reed.
    if (st === 0 && bar % 2 === 0) { stab('sawtooth', mtof(L.root - 24), t, spb * 32, 0.03, 300); tone('sine', mtof(L.root - 24), t, spb * 32, 0.07); }
    if (st === 0 || st === 3) thump(t, st === 0 ? 0.42 : 0.26);
    if (st === 10 && bar % 2 === 1) tone('sine', mtof(L.root + 36 + (bar === 3 ? 1 : 0)), t, spb * 4, 0.009);
    if (n) { stab('sawtooth', n / 2, t, Math.max(spb * 2, len), 0.04, 900); tone('triangle', n / 2, t, Math.max(spb * 2, len), 0.02); }
  } else if (id === 'skyship') {
    // A deck band: an oom-pah bass, squeezebox chords on the off beats and a bright reed on the tune.
    if (st % 4 === 0) tone('triangle', mtof((st % 8 === 0 ? ch[0] : ch[2]) - 24), t, spb * 1.6, 0.17);
    if (st % 4 === 2) ch.forEach(c => { stab('sawtooth', mtof(c - 12), t, spb * 1.3, 0.011, 1900); stab('square', mtof(c - 12) * 1.004, t, spb * 1.3, 0.008, 1700); });
    if (st % 2 === 1) noiseHit(t, 0.02, 0.009, 8000, 'highpass');
    if (n) { stab('sawtooth', n, t, Math.max(spb * 1.5, len), 0.03, 2600); stab('square', n * 1.005, t, Math.max(spb * 1.5, len), 0.016, 2200); }
  } else if (id === 'mole') {
    // A mine shaft: a walking bass, a pick on the off beats and a whistled tune.
    if (st % 2 === 0) tone('triangle', mtof([ch[0], ch[1], ch[2], ch[1]][(st >> 1) % 4] - 24), t, spb * 1.7, 0.15);
    if (st % 4 === 2) { noiseHit(t, 0.03, 0.03, 3800, 'bandpass'); tone('sine', 2200 + 180 * (st >> 2), t, 0.05, 0.012); }
    if (st === 0 && bar === 0) thump(t, 0.4);
    if (n) { tone('sine', n * 2, t, Math.max(spb * 1.6, len), 0.034); tone('sine', n * 2 * 1.01, t + 0.02, Math.max(spb, len * 0.6), 0.008); }
  } else {
    if (st === 0 || st === 8) tone('triangle', mtof(ch[0] - 24), t, spb * 2.5, 0.2);
    if (st === 4 || st === 12) tone('triangle', mtof(ch[2] - 24), t, spb * 2, 0.15);
    if (st % 4 === 2) { ch.forEach(c => stab('square', mtof(c - 12), t, spb * 1.1, 0.014, 1700)); noiseHit(t, 0.05, 0.03, 8000, 'highpass'); }
    else if (st % 2 === 1) noiseHit(t, 0.02, 0.01, 9000, 'highpass');
    if (n) { const k = Math.max(2, Math.round(len / (spb / 2))); for (let i = 0; i < k; i++) stab('square', n, t + i * spb / 2, spb * 0.45, i ? 0.022 : 0.034, 3000); }
  }
}
// Game-over sting, on the sound-effects volume. A win or a new best gets a rising fanfare
// that lands on a bright chord with sparkles; otherwise a gentle falling phrase settles on a
// warm F major 7, so the end feels like a breather rather than a fail buzzer.
function endSting(kind) {
  if (!fxOk()) return;
  withFx(() => {
    const t = music.ctx.currentTime + 0.05;
    if (kind === 'win') {
      [67, 72, 76, 79, 84].forEach((n, i) => { stab('square', mtof(n), t + i * 0.085, 0.3, 0.06, 3600); tone('triangle', mtof(n - 12), t + i * 0.085, 0.25, 0.04); });
      const c = t + 0.48;
      [48, 55, 60, 64, 67, 74].forEach(n => tone('triangle', mtof(n), c, 2.4, 0.045));
      pad([60, 64, 67, 71].map(mtof), c, 2.6, 0.05, 2600);
      crash(c, 0.09); thump(c, 0.7);
      [88, 91, 96, 100, 103].forEach((n, i) => tone('sine', mtof(n), c + 0.12 + i * 0.09, 0.9, 0.014));
    } else {
      [76, 72, 69, 67].forEach((n, i) => { const at = t + i * 0.2; tone('triangle', mtof(n), at, 0.5, 0.07); tone('sine', mtof(n + 12), at, 0.25, 0.012); });
      const c = t + 0.85;
      [29, 41, 45, 48, 52, 55].forEach(n => tone('triangle', mtof(n), c, 2.6, 0.045));
      pad([53, 57, 60, 64].map(mtof), c, 3, 0.045, 1800);
      thump(c, 0.65); noiseHit(c, 1.6, 0.04, 5000, 'highpass');
      [81, 84, 88].forEach((n, i) => tone('sine', mtof(n), c + 0.3 + i * 0.16, 1.2, 0.012));
    }
  });
}
function schedule() {
  const c = music.ctx;
  if (!c) return;
  const spb = 60 / music.bpm / 4;
  if (music.nextT < c.currentTime) music.nextT = c.currentTime + 0.03;
  while (music.nextT < c.currentTime + 0.15) {
    playStep(music.step, music.nextT, spb);
    music.nextT += spb;
    music.step = (music.step + 1) % 128;
  }
}
function musicTick() {
  const live = !!game && !paused && !game.over && (game.me.phase !== 'over' || versusMode());
  const res = !endEl.hidden && !titleShown();
  if (res !== !!music.results) {
    music.results = res;
    if (res && music.ctx) {
      // Start the song from the top, slow, and bring it in gently under the sting.
      music.step = 0; music.bpm = 84;
      const b = musicBus('busR'), now = music.ctx.currentTime;
      b.gain.cancelScheduledValues(now); b.gain.setValueAtTime(0.0001, now);
      b.gain.setValueAtTime(0.0001, now + 0.9); b.gain.linearRampToValueAtTime(1, now + 4);
    }
  }
  // The Shop: its own tune, from the top, faded in as the door opens.
  const shp = curPage === 'shop' && openOv === pgEl ? svLook().id : '';
  if (shp !== (music.shop || '')) {
    if (shp && !music.shop && music.ctx) {
      music.step = 0; music.bpm = (SHOP_SONG.looks[shp] || SHOP_SONG.looks.pedlar).bpm;
      const b = musicBus('busShop'), now = music.ctx.currentTime;
      b.gain.cancelScheduledValues(now); b.gain.setValueAtTime(0.0001, now); b.gain.linearRampToValueAtTime(1, now + 1.8);
    } else if (!shp) music.step = 0;
    music.shop = shp;
  }
  const want = music.on && !!music.ctx && music.ctx.state === 'running' && !audioAway() && !svDoor.quiet && (titleShown() || live || res);
  if (want && !music.playing) { music.playing = true; music.nextT = music.ctx.currentTime + 0.05; music.timer = setInterval(schedule, 40); }
  else if (!want && music.playing) { music.playing = false; clearInterval(music.timer); }
  const fin = !titleShown() && !!game && !!game.finale && !game.over;
  music.key = fin ? 3 : 0;
  const was = music.season, on = !titleShown() && !!game && game.variant === 'rot' && !game.over && game.me.phase !== 'over';
  const B = game && game.me, sa = on ? B.seasonAt() : null;
  music.season = sa ? sa.name : null;
  if (music.season !== was) music.rose = false;
  if (sa) {
    // Crossfade over SX seconds either side of each change; each song knows which season it's
    // playing (a summer tail, the summer itself, or a preview of the next one).
    const SX = 4, into = sa.frac * (sa.name === 'summer' ? B.sumMs : B.winMs) / 1000, left = sa.left / 1000;
    const n = Math.floor(B.elapsed / (B.sumMs + B.winMs)), L = c => fin || c >= 1;
    if (sa.name === 'summer') {
      const tail = n > 0 && into < SX;
      music.mixW = left < SX ? 0.5 * (1 - left / SX) : tail ? 0.5 * (1 - into / SX) : 0;
      Object.assign(music, { fS: sa.frac, leftS: left, lateS: L(n), fW: tail ? 1 : 0, leftW: 0, lateW: L(tail ? n - 1 : n) });
    } else {
      const head = into < SX;
      music.mixW = head ? 0.5 + 0.5 * into / SX : left < SX ? 0.5 + 0.5 * left / SX : 1;
      Object.assign(music, { fW: sa.frac, leftW: left, lateW: L(n), fS: head ? 1 : 0, leftS: 0, lateS: head ? L(n) : true });
    }
  }
  // The newer modes: how far in (Puzzle Box's clock, Amnesia's letters), what's up (Bounty's bounties, Chaos's rule).
  const live2 = !titleShown() && !!B && !game.over && B.phase !== 'over';
  music.mode = live2 && ['puzzle', 'bounty', 'chaos', 'amnesia', 'dig', 'blitz'].includes(game.variant) ? game.variant : null;
  // Puzzle Box goes by the round clock, so a battle's shared 5:00 counts too.
  if (music.mode === 'puzzle') {
    const left = puzzleLeft(B); music.mi = left === Infinity ? Math.min(1, B.elapsed / PUZZLE_MS) : Math.min(1, Math.max(0, 1 - left / PUZZLE_MS));
    const lw = B.run.litWords || 0;
    if (lw > (music.pzLit ?? lw)) music.pzChime = (music.pzChime || 0) + lw - music.pzLit;
    music.pzLit = lw;
    const mg = B.run.mossGrown || 0, gw = B.run.gemWords || 0;
    if (mg > (music.pzMossN ?? mg)) music.pzRustle = 1;
    if (gw > (music.pzGemN ?? gw)) music.pzGlint = 1;
    music.pzMossN = mg; music.pzGemN = gw;
  }
  else if (music.mode === 'bounty') {
    music.mi = Math.min(1, (B.bountyX - 1) / 3 + B.bounties.length * 0.15);
    if ((B.run.bounties || 0) > (music.bN || 0)) music.whip = 1;
    music.bN = B.run.bounties || 0;
  } else if (music.mode === 'chaos') {
    const rule = B.chaos ? B.chaos.k : '';
    if (rule && rule !== music.rule) { music.ruleNew = 1; music.warned = false; }
    music.rule = rule; music.warnLeft = rule ? 99 : (B.chaosAt - B.elapsed) / 1000;
    music.warn = music.warnLeft < CHAOS_WARN / 1000; music.mi = rule ? 1 : 0.4;
  } else if (music.mode === 'amnesia') {
    // Each letter the Jelly holds (eaten now, or lost) drops notes from the tune; it swells before it eats.
    const n = (B.lost ? B.lost.length : 0) + (B.meal && B.meal.eaten ? 1 : 0);
    if (n > (music.amnL ?? n)) { music.forget = 1; music.swelled = false; }
    const nx = B.phase === 'play' && B.meal && !B.meal.eaten ? (B.meal.at - B.elapsed) / 1000 : 99;
    music.amnL = n; music.amnN = n * 3; music.mi = Math.min(1, n / 5); music.swellLeft = nx;
  } else if (music.mode === 'dig') {
    music.mi = Math.min(1, B.digDepth / 10);
    music.digWarn = B.phase === 'play' && B.digNext() <= DIG_WARN;
    if (B.digDepth > (music.digD ?? B.digDepth)) music.digRose = 1;
    music.digD = B.digDepth;
    if ((B.run.oreGold || 0) + (B.run.oreGems || 0) > 0) music.digGot = 1;
  } else if (music.mode === 'blitz') {
    music.mi = Math.min(1, Math.max(0, 1 - B.clock / BLITZ_START));
    music.bzFrozen = B.frozen > 0; music.bzLate = !music.bzFrozen && B.clock <= BLITZ_WARN;
  }
  if (!music.mode) { music.bN = 0; music.rule = ''; music.amnN = music.amnL = undefined; music.warned = music.swelled = false; }
  if (music.mode !== 'dig') { music.digD = undefined; music.digWarn = false; music.digGot = 0; music.digRose = 0; }
  if (music.mode !== 'blitz') music.bzFrozen = music.bzLate = false;
  if (music.mode !== 'puzzle') { music.pzLoop = 0; music.pzLit = music.pzMossN = music.pzGemN = undefined; music.pzChime = music.pzRustle = music.pzGlint = 0; }
  // What the board is doing, for the cues.
  const busy = !titleShown() && !!B && !game.over && B.phase !== 'over';
  music.burn = busy && (B.burnLeft > 0 || !!(B.cur && B.cur.fire) || B.grid.some(r => r.some(c => c && c.burning)));
  music.ice = busy ? B.grid.reduce((n, r) => n + r.filter(c => c && c.ice).length, 0) : 0;
  music.stack = busy ? stackHeight(B.grid) : 0;
  if (music.playing) {
    const TS = 2 + 22 * (music.fS || 0) + (music.lateS ? 6 : 0), TW = -2 + 10 * (music.fW || 0) + (music.lateW ? 6 : 0);
    const rot = !music.season ? 0 : Math.round(TS * (1 - music.mixW) + TW * music.mixW);
    const mi = music.mi || 0, base = { puzzle: 120 + Math.round(10 * mi) + (mi >= 0.8 ? 10 : 0), bounty: 112 + Math.round(10 * mi), chaos: 118 + (music.rule ? 12 : 0) + (music.rule === 'hyper' ? 16 : 0), amnesia: 90 + Math.round(10 * mi), dig: 104 + Math.round(12 * mi), blitz: 132 + Math.round(24 * mi) - (music.bzFrozen ? 44 : 0) }[music.mode] || 116;
    const want = music.results ? 84 : music.shop ? (SHOP_SONG.looks[music.shop] || SHOP_SONG.looks.pedlar).bpm : titleShown() ? 104 : base + Math.max(-6, Math.min(32, Math.round((game.me.speedX() - 1) * 8))) + (game.me.rush > 0 ? 14 : game.me.rushSoft > 0 ? 7 : 0) + (fin ? 18 : 0) + rot;
    // Glide to the new tempo over about half a second instead of jumping.
    music.bpm += (want - music.bpm) * (Math.abs(want - music.bpm) < 0.5 ? 1 : 0.12);
  }
}
// M and the in-game button mute or restore the music volume.
function toggleMusic() {
  if (settings.music > 0) { settings.lastMusic = settings.music; settings.music = 0; }
  else settings.music = settings.lastMusic || 80;
  saveSettings();
  ensureAudio(); applyVolumes();
  syncMusicBtn();
  const r = $('#sMusic'); if (r) { r.value = settings.music; setText($('#sMusicV'), settings.music + '%'); }
}
function syncMusicBtn() {
  const b = $('#btnMusic');
  b.textContent = music.on ? '♪ Music on' : '♪ Music off';
  b.setAttribute('aria-pressed', String(music.on));
}
$('#btnMusic').onclick = toggleMusic;
syncMusicBtn();

