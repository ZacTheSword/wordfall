/* ================= Screen transitions ================= */
const fxCalm = () => settings.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let xferBusy = false, xferRevealAt = 0, xferGen = 0;
// A game's loading screen keeps to a fixed clock on every screen and device, so the players in an online
// match see their boards (and count down) together: the tiles fill the screen in XF_FILL, it fades into the
// loading scene over XF_DARK and holds for XF_HOLD, then the tiles drop away, XF_REVEAL after the start.
const XF_FILL = 950, XF_DARK = 240, XF_HOLD = 1400, XF_REVEAL = XF_FILL + 40 + XF_DARK + XF_HOLD;
// The loading screen's tip: the mode's rule, or for Classic one of the basics.
const LOAD_TIPS = {
  rot: 'Seasons swap every 40 seconds · Summer speeds up, Blizzards slow everything down',
  amnesia: 'A jellyfish eats your letters · score fast to fill its belly and get them back',
  bounty: 'Spell the bounty words above your board · every claim raises your multiplier',
  chaos: 'A new rule takes over every 35 seconds · the panel above your board names it',
  dig: 'Score words against the rock to break it · gold, gems and TNT pay out · the rock rises, a little sooner each time',
  blitz: 'Every word adds time to the clock · clock tiles add 4 seconds · run out and the game is over',
};
const CLASSIC_TIPS = ['Line up a word of 3 to 5 letters across and it turns gold and banks',
  'Spell a word down through gold words to cash them all in at once',
  'A down word scores more for every gold word it crosses',
  'Spell the word of the day across or down to double your final score',
  'Score a word with a glowing letter to earn its power',
  'Every 10 blocks the game gets faster and words score more'];
const loadTip = (v, vs) => (vs && MODE_TIP[v]) || LOAD_TIPS[v] || MODE_TIP[v] || CLASSIC_TIPS[(Math.random() * CLASSIC_TIPS.length) | 0];
// A game's loading screen: a night sky over the moving grid floor with letters drifting down, the mode and
// a tip, WORDFALL spelled out tile by tile as it loads (turning gold, banked, once it's done), and the
// headphones note. The sky, sun and horizon are drawn once; the rest each frame. Returns draw(a, p, e):
// a is how strongly it covers the screen, p how far it has loaded (0-1), e the time in ms.
function loadScene(o) {
  const { g, W, H, dpr, col, uiFont, dispFont, rr, calm, label } = o;
  const hexA = (c, a) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c);
    if (!m) return c;
    const h = m[1].length === 3 ? m[1].replace(/./g, x => x + x) : m[1], n = parseInt(h, 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  };
  const cv = (n, d) => cssVar(n) || d;
  const sky = [cv('--sky1', '#100e24'), cv('--sky2', '#1b1440'), cv('--sky3', '#2c1745'), cv('--bg', '#14122a')];
  const sun = [cv('--sun1', '#f1cf74'), cv('--sun2', '#ff8d5e'), cv('--sun3', '#e2566c')], gc = cv('--gridc', '#c48bff');
  const v = MODES[o.variant] ? o.variant : null, mc = v ? modeCol(v) : col.vert, name = v ? MODES[v].name.toUpperCase() : '';
  const HZ = Math.round(H * 0.66), FH = H - HZ;
  const hasLS = 'letterSpacing' in g, ls = px => { if (hasLS) g.letterSpacing = px + 'px'; };
  // Sizes follow the screen, within limits, so small screens keep readable text.
  const u = Math.max(0.6, Math.min(1.2, W / 430, H / 800)), pad = 20, gp = n => Math.round(n * u);
  const chipF = Math.max(10, gp(12)), tipF = Math.max(12, gp(14.5)), capF = Math.max(10, gp(11.5));
  const TS = Math.round(Math.min(46 * u, (W - pad * 2) / 9)), TG = Math.round(TS * 0.14), phS = gp(36), chipH = Math.round(chipF * 2.1);
  // The longest lines shrink to fit narrow screens.
  const PH_TXT = 'BEST EXPERIENCED WITH HEADPHONES', HINT = 'Music is off · press M or tap Music to turn it on';
  const fit = (txt, wt, size, spacing) => {
    let s = size;
    for (;;) { g.font = `${wt} ${s}px ${uiFont}`; ls(spacing ? s * spacing : 0); if (s <= 9 || g.measureText(txt).width <= W - pad * 2) break; s--; }
    ls(0);
    return s;
  };
  const phF = fit(PH_TXT, 800, Math.max(11, gp(13.5)), 0.12), hintF = fit(HINT, 600, Math.max(10, gp(12)), 0);
  let labF = Math.round(Math.min(58 * u, W / 7));
  for (;;) { g.font = `400 ${labF}px ${dispFont}`; if (labF <= 20 || g.measureText(label.toUpperCase()).width <= W - pad * 3) break; labF--; }
  g.font = `600 ${tipF}px ${uiFont}`;
  const tipW = Math.min(W - pad * 2, 520 * u), fits = s => g.measureText(s).width <= tipW;
  const wrap = s => {
    const out = []; let line = '';
    for (const w of s.split(' ')) { const t = line ? line + ' ' + w : w; if (line && !fits(t)) { out.push(line); line = w; } else line = t; }
    if (line) out.push(line);
    return out;
  };
  const tip = o.tip || '', parts = tip.split(' · ');
  const tipLines = !tip ? [] : fits(tip) ? [tip] : parts.length <= 3 && parts.every(fits) ? parts : wrap(tip.replace(/ · /g, ' · ')).slice(0, 3);
  const tipLH = Math.round(tipF * 1.45);
  // Layout: the mode chip, label, tip, WORDFALL tiles and their caption sit in the sky; the headphones note on the floor.
  const topH = (v ? chipH + gp(14) : 0) + labF + gp(12) + tipLines.length * tipLH + gp(26) + TS + gp(14) + capF;
  const phH = phS + gp(10) + phF + gp(12) + hintF;
  let y = Math.max(pad, Math.round((HZ - topH) / 2));
  const top0 = y, Y = {};
  if (v) { Y.chip = y + chipH / 2; y += chipH + gp(14); }
  Y.lab = y + labF / 2; y += labF + gp(12);
  Y.tip = y + tipLH / 2; y += tipLines.length * tipLH + gp(26);
  Y.tiles = y; y += TS + gp(14);
  Y.cap = y + capF / 2; y += capF;
  const midTop = (top0 + y) / 2;
  y = Math.max(y + gp(16), Math.min(H - pad - phH, Math.round(HZ + Math.max(gp(20), (FH - phH) * 0.3))));
  Y.ph = y + phS / 2; y += phS + gp(10);
  Y.phT = y + phF / 2; y += phF + gp(12);
  Y.hint = y + hintF / 2;

  // Drawn once, in software: sky, stars, the striped sun on the horizon, the floor's lines running to the horizon,
  // the horizon line, and shade behind the text.
  const bgc = document.createElement('canvas');
  bgc.width = Math.round(W * dpr); bgc.height = Math.round(H * dpr);
  const b = bgc.getContext('2d', { willReadFrequently: true }); b.scale(dpr, dpr);
  let gr = b.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, sky[0]); gr.addColorStop(0.48, sky[1]); gr.addColorStop(0.66, sky[2]); gr.addColorStop(1, sky[3]);
  b.fillStyle = gr; b.fillRect(0, 0, W, H);
  b.fillStyle = '#fff';
  for (let i = 0; i < 70; i++) { const s = Math.random() < 0.85 ? 1 : 1.8; b.globalAlpha = 0.12 + Math.random() * 0.5; b.fillRect(Math.random() * W, Math.random() * HZ * 0.75, s, s); }
  const D = Math.min(W * 0.62, 520, HZ * 0.95), top = HZ - D * 0.62, sy = top + D / 2;
  gr = b.createRadialGradient(W / 2, sy, D * 0.2, W / 2, sy, D);
  gr.addColorStop(0, hexA(sun[1], 0.3)); gr.addColorStop(1, hexA(sun[1], 0));
  b.globalAlpha = 1; b.fillStyle = gr; b.fillRect(0, 0, W, HZ);
  b.save(); b.beginPath();
  for (const [a0, a1] of [[0, 0.52], [0.55, 0.61], [0.65, 0.7], [0.75, 0.79]]) b.rect(W / 2 - D / 2, top + a0 * D, D, (a1 - a0) * D);
  b.clip();
  gr = b.createLinearGradient(0, top, 0, top + D);
  gr.addColorStop(0, sun[0]); gr.addColorStop(0.52, sun[1]); gr.addColorStop(1, sun[2]);
  b.globalAlpha = 0.6; b.fillStyle = gr; b.beginPath(); b.arc(W / 2, sy, D / 2, 0, Math.PI * 2); b.fill();
  b.restore();
  const sp = Math.max(48, 86 * u), NV = Math.ceil(W / 2 / sp) * 4;
  gr = b.createLinearGradient(0, HZ, 0, H);
  gr.addColorStop(0, hexA(gc, 0)); gr.addColorStop(0.25, hexA(gc, 0.3)); gr.addColorStop(1, hexA(gc, 0.6));
  b.beginPath();
  for (let j = -NV; j <= NV; j++) { b.moveTo(W / 2 + j * sp * 0.04, HZ + FH * 0.04); b.lineTo(W / 2 + j * sp, H); }
  b.strokeStyle = gr; b.lineWidth = 1.5; b.stroke();
  b.fillStyle = col.vert; b.shadowColor = col.vert; b.shadowBlur = 18; b.globalAlpha = 0.75; b.fillRect(0, HZ - 1, W, 2);
  b.shadowBlur = 0; b.globalAlpha = 1;
  gr = b.createRadialGradient(W / 2, midTop, 0, W / 2, midTop, Math.max(W * 0.5, topH));
  gr.addColorStop(0, 'rgba(6,5,15,.62)'); gr.addColorStop(1, 'rgba(6,5,15,0)');
  b.fillStyle = gr; b.fillRect(0, 0, W, H);
  const dg = Math.hypot(W, H) / 2;
  gr = b.createRadialGradient(W / 2, H / 2, dg * 0.55, W / 2, H / 2, dg);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.5)');
  b.fillStyle = gr; b.fillRect(0, 0, W, H);
  let hxBg = null;
  if (hx.kid) try {
    const [hw, hh, hc] = svDoorSize(), hb = hxHome(hx.kid, hw, hh, 'menu'), tc = document.createElement('canvas'); pxPaint(tc, hb.base);
    const X = hb.fx ? hb.fx(0) : null; if (X) { const o2 = document.createElement('canvas'); pxPaint(o2, X); tc.getContext('2d').drawImage(o2, 0, 0); }
    b.imageSmoothingEnabled = false; b.globalAlpha = 1; b.drawImage(tc, 0, 0, hw * hc, hh * hc); hxBg = tc;
    gr = b.createRadialGradient(W / 2, H * .42, 0, W / 2, H * .42, Math.max(W, H) * .62);
    gr.addColorStop(0, 'rgba(7,6,12,.78)'); gr.addColorStop(.55, 'rgba(7,6,12,.5)'); gr.addColorStop(1, 'rgba(7,6,12,.2)');
    b.fillStyle = gr; b.fillRect(0, 0, W, H);
  } catch (e) { hxBg = null; }

  // Each frame: the floor's cross lines rolling toward you (fading toward the horizon), and letters drifting down the sky.
  const floor = (e, a) => {
    const ph = calm ? 0.5 : (e / 1600) % 1;
    g.strokeStyle = gc; g.lineWidth = 1.5;
    for (let i = 0; i < 18; i++) {
      const yy = HZ + FH / (1 + (i + 1 - ph) * 0.55), f = (yy - HZ) / FH;
      g.globalAlpha = a * (f < 0.25 ? 0.3 * f / 0.25 : 0.3 + 0.3 * (f - 0.25) / 0.75);
      g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke();
    }
  };
  const LET = 'WORDFALLSPELLBANKCASHGOLD';
  const rain = calm ? [] : Array.from({ length: 16 }, (_, i) => ({ x: (i + 0.2 + Math.random() * 0.6) / 16 * W, y0: Math.random() * (HZ + 80),
    s: (16 + Math.random() * 22) * u, v: 45 + Math.random() * 70, r0: Math.random() * 6.3, vr: (Math.random() - 0.5) * 1.4,
    ch: LET[(Math.random() * LET.length) | 0], gold: Math.random() < 0.3, al: 0.14 + Math.random() * 0.2 }));
  const drift = (e, a) => {
    for (const d of rain) {
      const yy = (d.y0 + e * d.v / 1000) % (HZ + 80) - 40, f = Math.min(1, (HZ - yy) / 70);
      if (f <= 0) continue;
      g.save(); g.globalAlpha = a * d.al * f; g.translate(d.x, yy); g.rotate(d.r0 + d.vr * e / 1000);
      g.fillStyle = d.gold ? col.bank : col.tile; rr(-d.s / 2, -d.s / 2, d.s, d.s, d.s * 0.18); g.fill();
      g.fillStyle = col.ink; g.font = `800 ${Math.round(d.s * 0.52)}px ${uiFont}`; g.fillText(d.ch, 0, 1);
      g.restore();
    }
  };
  // WORDFALL: each tile drops into its slot as loading goes on; when the word is complete it banks gold.
  const WORD = 'WORDFALL', rx = W / 2 - (WORD.length * TS + (WORD.length - 1) * TG) / 2;
  const P0 = 0.06, PS = 0.085, PF = 0.13, PB = P0 + (WORD.length - 1) * PS + PF + 0.03;
  const back = q => 1 + 2.7 * (q - 1) ** 3 + 1.7 * (q - 1) ** 2;
  const tileAt = (x, yy, s, ch, gold, glow) => {
    if (glow) { const al = g.globalAlpha; g.globalAlpha = al * glow; g.fillStyle = col.bank; rr(x - 4, yy - 4, s + 8, s + 8, s * 0.24); g.fill(); g.globalAlpha = al; }
    g.fillStyle = gold ? col.bank : col.tile; rr(x, yy, s, s, s * 0.16); g.fill();
    g.fillStyle = gold ? col.edge : 'rgba(0,0,0,.18)'; g.fillRect(x + s * 0.1, yy + s * 0.84, s * 0.8, s * 0.07);
    g.fillStyle = col.ink; g.font = `800 ${Math.round(s * 0.5)}px ${uiFont}`; g.fillText(ch, x + s / 2, yy + s / 2 + 1);
  };
  // Headphones with sound waves rolling out from both ears.
  const phones = (cx, cy, s, e, a) => {
    g.save(); g.lineCap = 'round';
    for (const side of [-1, 1]) for (let k = 0; k < 2; k++) {
      const w = calm ? 0.25 + k * 0.4 : (e / 1100 + k * 0.5) % 1, ang = side < 0 ? Math.PI : 0;
      g.globalAlpha = a * (1 - w) * 0.9; g.strokeStyle = col.vert; g.lineWidth = Math.max(1.5, s * 0.07);
      g.beginPath(); g.arc(cx + side * s * 0.4, cy + s * 0.18, s * (0.3 + w * 0.45), ang - 0.6, ang + 0.6); g.stroke();
    }
    g.globalAlpha = a; g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = Math.max(2, s * 0.12);
    g.beginPath(); g.arc(cx, cy + s * 0.06, s * 0.42, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    const cw = s * 0.24, chh = s * 0.44;
    rr(cx - s * 0.52, cy - s * 0.04, cw, chh, cw * 0.45); g.fill();
    rr(cx + s * 0.52 - cw, cy - s * 0.04, cw, chh, cw * 0.45); g.fill();
    g.restore();
  };
  g.font = `700 ${capF}px ${uiFont}`; ls(capF * 0.2);
  const capX = W / 2 - g.measureText('LOADING...').width / 2;
  ls(0);
  return (a, p, e) => {
    if (a <= 0) return;
    p = Math.min(1, Math.max(0, p));
    g.globalAlpha = a; g.drawImage(bgc, 0, 0, W, H);
    if (!hxBg) floor(e, a);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    drift(e, a);
    g.globalAlpha = a;
    if (v) {
      g.font = `800 ${chipF}px ${uiFont}`; ls(chipF * 0.16);
      const cw = g.measureText(name).width + chipF * 2.4;
      g.fillStyle = hexA(mc, 0.16); rr(W / 2 - cw / 2, Y.chip - chipH / 2, cw, chipH, chipH / 2); g.fill();
      g.strokeStyle = mc; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = mc; g.fillText(name, W / 2 + chipF * 0.08, Y.chip + 1);
      ls(0);
    }
    g.font = `400 ${labF}px ${dispFont}`; g.shadowColor = col.acc; g.shadowBlur = 24; g.fillStyle = '#fff';
    g.fillText(label.toUpperCase(), W / 2, Y.lab); g.shadowBlur = 0;
    if (tipLines.length) {
      g.font = `600 ${tipF}px ${uiFont}`; g.fillStyle = 'rgba(255,255,255,.86)';
      tipLines.forEach((l, i) => g.fillText(l, W / 2, Y.tip + i * tipLH));
    }
    const banked = p >= PB, flash = banked ? Math.max(0, 1 - (p - PB) / 0.1) : 0;
    for (let i = 0; i < WORD.length; i++) {
      const x = rx + i * (TS + TG), q = Math.min(1, Math.max(0, (p - P0 - i * PS) / PF));
      if (q <= 0) { g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1.5; rr(x + 0.75, Y.tiles + 0.75, TS - 1.5, TS - 1.5, TS * 0.16); g.stroke(); continue; }
      g.globalAlpha = a * Math.min(1, q * 2.5);
      tileAt(x, calm ? Y.tiles : Y.tiles - (1 - back(q)) * TS * 1.8, TS, WORD[i], banked, banked ? 0.22 + 0.4 * flash : 0);
      if (flash > 0) { g.globalAlpha = a * flash * 0.7; g.fillStyle = '#fff'; rr(x, Y.tiles, TS, TS, TS * 0.16); g.fill(); }
      g.globalAlpha = a;
    }
    g.font = `700 ${capF}px ${uiFont}`; ls(capF * 0.2);
    if (banked) { g.fillStyle = col.bank; g.fillText('GET READY', W / 2 + capF * 0.1, Y.cap); }
    else { g.fillStyle = col.vert; g.textAlign = 'left'; g.fillText('LOADING' + '.'.repeat(1 + ((e / 300) | 0) % 3), capX, Y.cap); g.textAlign = 'center'; }
    ls(0);
    phones(W / 2, Y.ph, phS, e, a);
    g.font = `800 ${phF}px ${uiFont}`; ls(phF * 0.12); g.fillStyle = '#fff';
    g.fillText(PH_TXT, W / 2 + phF * 0.06, Y.phT);
    ls(0);
    if (!music.on) { g.font = `600 ${hintF}px ${uiFont}`; g.fillStyle = col.bank; g.fillText(HINT, W / 2, Y.hint); }
    g.globalAlpha = 1;
  };
}
// Screen change: letters rain down and pile up over the screen, it goes dark (or, starting a game, into the
// loading screen), the next screen loads underneath, then either the letters drop away as it brightens
// ('drop'), or the title intro takes over ('intro', used for the menu). go may be null when the screen
// already changed. opts: start (show the loading screen without go), t0 (the clock's start), variant, vs.
function playTransition(label, go, opts = {}) {
  if (xferBusy) return;
  xferBusy = true;
  const after = opts.after || 'drop', T0 = opts.t0 || performance.now();
  const cv = document.createElement('canvas');
  cv.className = 'xfer'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const g = cv.getContext('2d'); g.scale(dpr, dpr);
  const col = { tile: cssVar('--tile') || '#f2e9d6', ink: cssVar('--ink') || '#1b1930', bank: cssVar('--bank') || '#f1cf74', edge: cssVar('--bankedge') || '#b8902f', vert: cssVar('--vert') || '#7fd6ff', clear: cssVar('--o-clear') || '#7dffb0', scr: cssVar('--o-scramble') || '#d68cff', acc: cssVar('--accent') || '#ff8a5c' };
  const uiFont = cssVar('--f-ui') || 'sans-serif', dispFont = cssVar('--f-display') || 'Impact, sans-serif';
  const DARK = '#06050f';
  let holdPause = false, went = false;
  const gen = xferGen;
  const doGo = () => {
    if (went) return; went = true;
    if (!go || gen !== xferGen) return;   // an online match started meanwhile: it wins
    try { go(); } catch (e) { console.error(e); }
    if (game && !paused && !game.counting && modal.hidden && titleEl.hidden) { paused = true; holdPause = true; }
  };
  const finish = () => {
    cv.remove(); xferBusy = false;
    if (holdPause && game && !game.over && modal.hidden && titleEl.hidden) paused = false;
  };
  // Starting a game shows the loading screen, on the fixed clock above.
  const startGame = !!label && (!!opts.start || (!!go && after === 'drop'));
  if (startGame) xferRevealAt = T0 + XF_REVEAL;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const calm = fxCalm();
  const scene = startGame ? loadScene({ g, W, H, dpr, col, uiFont, dispFont, rr, calm, label, variant: opts.variant, tip: opts.variant ? loadTip(opts.variant, !!opts.vs) : '' }) : null;
  // What covers the screen at strength a: the loading screen for a game (p: how far it has loaded), else plain dark.
  const shade = (a, p, e) => {
    if (a <= 0) return;
    if (scene) { scene(a, p, e); return; }
    g.fillStyle = DARK; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
  };
  // A trader's menu theme: their door shuts instead of the letters falling, the loading screen (or the dark, back to the
  // menu) comes up over it, and it opens on the next screen, on the same clock.
  const hxDoorP = calm ? null : hxDoorOf();
  if (hxDoorP) {
    const [DW, DH, cell] = svDoorSize(), dv = document.createElement('canvas');
    dv.className = 'xfer-door'; dv.setAttribute('aria-hidden', 'true');
    dv.style.width = DW * cell + 'px'; dv.style.height = DH * cell + 'px';
    document.body.insertBefore(dv, cv);
    const SHUT = XF_FILL, DARK_AT = SHUT + 40, GO_AT = DARK_AT + XF_DARK, HOLD = startGame ? XF_HOLD : label ? 260 : 420, OUT_AT = GO_AT + HOLD, OPEN = 900;
    const shadeOn = startGame || after === 'intro';
    let last = -1, shut = false, intro = false;
    const paint = p => { const k = Math.round(p * 90); if (k === last) return; last = k; try { pxPaint(dv, hxDoorP.door(DW, DH, p)); } catch (err) { /* a door that fails just leaves the dark */ } };
    const step = now => {
      const e = Math.max(0, now - T0);
      g.clearRect(0, 0, W, H);
      if (e < OUT_AT) {
        const q = Math.min(1, e / SHUT); paint(1 - q * q);
        if (q >= 1 && !shut) { shut = true; svThud(); }
        if (shadeOn) shade(Math.min(1, Math.max(0, (e - DARK_AT) / XF_DARK)), (e - DARK_AT) / (OUT_AT - DARK_AT), e);
        if (e >= GO_AT) doGo();
        requestAnimationFrame(step); return;
      }
      doGo();
      const oe = e - OUT_AT, q = oe / OPEN;
      if (q >= 1) { dv.remove(); finish(); return; }
      if (after === 'intro' && !intro) { intro = true; playIntro('return'); }
      paint(1 - Math.pow(1 - q, 3));
      if (shadeOn) shade(Math.max(0, 1 - oe / 380), 1, e);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    return;
  }
  if (calm) {
    const HOLDC = startGame ? XF_REVEAL - 220 : 80;
    const step = now => {
      const e = Math.max(0, now - T0);
      g.clearRect(0, 0, W, H);
      const a = e < 220 ? e / 220 : e < 220 + HOLDC ? 1 : Math.max(0, 1 - (e - 220 - HOLDC) / 260);
      shade(a, (e - 220) / HOLDC, e);
      if (e >= 220) doGo();
      if (e < 220 + HOLDC + 260) requestAnimationFrame(step); else finish();
    };
    requestAnimationFrame(step);
    return;
  }
  // Tiles: rows fill from the bottom up, each column a little out of step.
  const S = Math.max(40, Math.min(70, Math.round(Math.min(W, H) / 8.5)));
  const cols = Math.ceil(W / S) + 1, rows = Math.ceil(H / S) + 1, ox = (W - cols * S) / 2;
  const LET = 'WORDFALLSPELLACROSSCASHINDOWNTHEINERAT';
  const tiles = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const rr = Math.random();
    tiles.push({ x: ox + c * S, ty: H - (r + 1) * S, r, d: r * 38 + Math.random() * 140 + Math.abs(c - cols / 2) * 5, od: r * 22 + Math.random() * 90,
      ch: LET[(Math.random() * LET.length) | 0], kind: rr < 0.62 ? 'tile' : rr < 0.86 ? 'bank' : rr < 0.93 ? 'vert' : rr < 0.97 ? 'clear' : 'scr' });
  }
  // The fill keeps to the clock: the last tile lands at XF_FILL on any screen.
  const FALL = 300, dMax = Math.max(1, ...tiles.map(t => t.d));
  for (const t of tiles) t.d *= (XF_FILL - FALL) / dMax;
  const fillEnd = XF_FILL;
  const DARK_AT = fillEnd + 40, DARK_MS = XF_DARK, GO_AT = DARK_AT + DARK_MS, HOLD = startGame ? XF_HOLD : label ? 260 : 120, OUT_AT = GO_AT + HOLD;
  const DROP = 420, OUT_MS = after === 'drop' ? Math.max(...tiles.map(t => t.od)) + DROP : 260;
  const fill = { tile: [col.tile, '#0003', col.ink], bank: [col.bank, col.edge, col.ink], vert: [col.vert, '#0004', col.ink], clear: [col.tile, '#0003', col.ink], scr: [col.tile, '#0003', col.ink] };
  const drawTile = (t, y) => {
    const p = 2, w = S - p * 2, f = fill[t.kind];
    if (t.kind === 'clear' || t.kind === 'scr') { g.shadowColor = t.kind === 'clear' ? col.clear : col.scr; g.shadowBlur = 14; }
    g.fillStyle = f[0]; rr(t.x + p, y + p, w, w, S * 0.14); g.fill(); g.shadowBlur = 0;
    g.fillStyle = f[1]; g.fillRect(t.x + p + 3, y + p + w - S * 0.1, w - 6, S * 0.07);
    g.fillStyle = t.kind === 'clear' ? col.clear : t.kind === 'scr' ? col.scr : f[2];
    g.font = `800 ${Math.round(S * 0.46)}px ${uiFont}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(t.ch, t.x + S / 2, y + S / 2 + 1);
  };
  let thudN = 0, outSfx = false, introGo = false;
  if (fxOk()) withFx(() => { const t = music.ctx.currentTime + 0.01; noiseHit(t, fillEnd / 1000, 0.05, 600, 'lowpass'); });
  const step = now => {
    const e = Math.max(0, now - T0);
    g.clearRect(0, 0, W, H);
    if (e < OUT_AT) {
      if (e < GO_AT + 1) {
        for (const t of tiles) {
          const p = (e - t.d) / FALL;
          if (p <= 0) continue;
          drawTile(t, p >= 1 ? t.ty : -S + (t.ty + S) * p * p);
        }
        const landed = tiles.filter(t => e - t.d >= FALL).length;
        if (fxOk() && landed > thudN + tiles.length / 6) { thudN = landed; withFx(() => { const t = music.ctx.currentTime + 0.005; noiseHit(t, 0.08, 0.06, 300 + landed, 'lowpass'); }); }
      }
      shade(Math.min(1, Math.max(0, (e - DARK_AT) / DARK_MS)), (e - DARK_AT) / (OUT_AT - DARK_AT), e);
      if (e >= GO_AT) doGo();
      requestAnimationFrame(step);
      return;
    }
    doGo();   // a slow device can skip past the go window in one frame; never skip starting the game
    const q = (e - OUT_AT) / OUT_MS;
    if (q >= 1) { finish(); return; }
    if (after === 'intro') {
      // The title intro is already under this layer; fade the dark away to hand over.
      if (!introGo) { introGo = true; playIntro('return'); }
      g.fillStyle = DARK; g.globalAlpha = 1 - q; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
      requestAnimationFrame(step);
      return;
    }
    // Brighten while the pile drops away through the floor, bottom rows first.
    if (!outSfx && fxOk()) { outSfx = true; withFx(() => { const t = music.ctx.currentTime + 0.01; noiseHit(t, 0.5, 0.06, 900, 'lowpass'); }); }
    const oe = e - OUT_AT;
    for (const t of tiles) {
      const p = Math.max(0, (oe - t.od) / DROP);
      if (p >= 1) continue;
      drawTile(t, t.ty + (H - t.ty + S) * p * p);
    }
    shade(Math.max(0, 1 - oe / Math.min(OUT_MS, 380)), 1, e);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// Title intro: the WORDFALL letters fill the screen, then shrink back into the top bar.
// 'boot' drops the letters in one by one; 'return' (after a match) pops the title in quickly.
let introEl = null, booted = false;
function playIntro(kind) {
  if (introEl) { introEl.remove(); introEl = null; }
  const real = $('.t-top .t-logo');
  // Deep Dive's opening dive has its own WORDFALL in the sky, so these letters stay out of the way.
  if (!real || fxCalm() || document.documentElement.classList.contains('dv-intro')) { real && (real.style.visibility = ''); return; }
  const ov = document.createElement('div');
  ov.className = 'intro'; ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '<div class="intro-bg"></div>';
  const logo = real.cloneNode(true);
  logo.removeAttribute('aria-label'); logo.classList.add('intro-logo');
  ov.appendChild(logo);
  document.body.appendChild(ov);
  introEl = ov;
  real.style.visibility = 'hidden';
  const r = real.getBoundingClientRect();
  Object.assign(logo.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  const k = Math.max(1.5, Math.min(3.4, (innerWidth * 0.78) / r.width, (innerHeight * 0.4) / r.height));
  const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
  const big = `translate(${dx}px, ${dy}px) scale(${k})`;
  logo.style.transform = big;
  const spans = [...logo.querySelectorAll('span')];
  const boot = kind === 'boot';
  const inMs = boot ? 520 + spans.length * 80 : 300, hold = boot ? 420 : 260, fly = boot ? 720 : 560;
  if (boot) spans.forEach((sp, i) => sp.animate([{ translate: `0 ${-innerHeight / k - 60}px`, opacity: 0 }, { translate: '0 6px', opacity: 1, offset: 0.78 }, { translate: '0 0', opacity: 1 }], { duration: 520, delay: i * 80, easing: 'cubic-bezier(.3,.1,.5,1)', fill: 'backwards' }));
  else logo.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${k * 0.6})`, opacity: 0 }, { transform: big, opacity: 1 }], { duration: inMs, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
  if (boot && fxOk()) withFx(() => { const t = music.ctx.currentTime + 0.05; spans.forEach((_, i) => tone('triangle', mtof(64 + [0, 3, 7, 10, 12, 15, 19, 24][i]), t + i * 0.08 + 0.38, 0.12, 0.05)); });
  const flyAt = inMs + hold;
  logo.animate([{ transform: big }, { transform: 'none' }], { duration: fly, delay: flyAt, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });
  ov.querySelector('.intro-bg').animate([{ opacity: 1 }, { opacity: 0 }], { duration: fly * 0.9, delay: flyAt + fly * 0.1, easing: 'ease-in', fill: 'forwards' });
  setTimeout(() => { if (introEl !== ov) return; real.style.visibility = ''; ov.remove(); introEl = null; }, flyAt + fly + 30);
}

