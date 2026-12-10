/* ----- Amnesia's Jelly: pixel art drawn on a small canvas every frame and scaled up ----- */
// It hovers over the board where the bonus word and the mode bar would be, its tentacles over the top rows (behind the
// tiles). It takes one of three forms by the phase it's in and melts from one to the next: Starlit (Nap), Mirage
// (Hunger, Spit), Dream (Fog). Geometry is in low-res pixels: 118 x 67, scaled 3x over a wide board, 2x on a phone.
const JELLY = (() => {
  const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const dith = (x, y, f) => (B4[y & 3][x & 3] + 0.5) / 16 < f;
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hash = (ix, iy, s) => { let n = (ix * 374761393 + iy * 668265263 + s * 1274126177) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) & 0xffff) / 65535; };
  const noise = (x, y, s) => { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy, s), b = hash(ix + 1, iy, s), c = hash(ix, iy + 1, s), d = hash(ix + 1, iy + 1, s);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy; };
  const fbm = (x, y, s) => 0.6 * noise(x, y, s) + 0.3 * noise(x * 2.1, y * 2.1, s + 7) + 0.1 * noise(x * 4.3, y * 4.3, s + 13);
  const C = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Array.isArray(v) ? v.map(hex) : typeof v === 'string' && v[0] === '#' ? hex(v) : v]));
  const FORMS = {
    mirage: C({ g: ['#140f30', '#1f1846', '#2c2360', '#3b3080', '#5546a8'], fold: '#4a3d94', rim: '#8a78d6', eye: '#ff5c95', lid: '#3a1430', ten: ['#6f5fc0', '#b0579a', '#8a78d6'], arm: '#c9bdff', out: '#04030c', glow: '#b8a7ff' }),
    dream: C({ a: '#b8a7ff', b: '#ff9ad9', c: '#8fe3ff', dark: '#1c1640', fold: '#e8dcff', rim: '#f0e8ff', eye: '#ffffff', ring: '#ff7ac8', lid: '#7a4f8f', ten: ['#b8a7ff', '#ff9ad9', '#8fe3ff'], arm: '#f0e8ff', out: '#3b2f6b', glow: '#e0c4ff' }),
    starlit: C({ n0: '#0e0a2a', n1: '#2a1b5e', n2: '#7a3f8f', n3: '#2f6f8f', rim: '#b8a7ff', eye: '#fff6d8', lid: '#3a2f6b', ten: ['#fff6d8', '#c9f1ff', '#ffd3ee'], arm: '#fff6d8', out: '#0a0620', glow: '#8f7be8' }),
  };
  const DIM = hex('#4f4396'), WHITE = [255, 255, 255];
  const STARS = Array.from({ length: 60 }, (_, i) => [hash(i, 1, 9), hash(i, 2, 9), hash(i, 3, 9)]);
  class Layer {
    constructor(W, H) { this.W = W; this.H = H; this.c = document.createElement('canvas'); this.c.width = W; this.c.height = H; this.x = this.c.getContext('2d');
      this.img = this.x.createImageData(W, H); this.d = new Uint32Array(this.img.data.buffer); this.m = new Uint8Array(W * H); }
    clear() { this.d.fill(0); this.m.fill(0); }
    px(x, y, c, body) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.W || y >= this.H) return; const i = y * this.W + x;
      this.d[i] = 0xff000000 | ((c[2] | 0) << 16) | ((c[1] | 0) << 8) | (c[0] | 0); if (body) this.m[i] = 1; }
    has(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H && this.d[y * this.W + x] !== 0; }
    outline(c, skipBody) {
      const W = this.W, H = this.H, add = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x; if (this.d[i] || (skipBody && this.m[i])) continue;
        if (this.has(x + 1, y) || this.has(x - 1, y) || this.has(x, y + 1) || this.has(x, y - 1)) add.push(i);
      }
      const v = 0xff000000 | (c[2] << 16) | (c[1] << 8) | c[0]; for (const i of add) this.d[i] = v;
    }
    flush() { this.x.putImageData(this.img, 0, 0); }
  }
  function drawForm(L, f, W, H, t, st) {
    const F = FORMS[f], pulse = Math.max(0, Math.sin(t * Math.PI * 2 / 2.2)) ** 1.5, nap = st.phase === 'nap', lively = nap ? 0.35 : 1;
    const cx = W / 2, cy = 18.5 + 1.2 * pulse, rx = 33 - 2.2 * pulse, ry = 17.5 - 1 * pulse, rimY = Math.round(cy + 8.5);
    J.bell = { cx, cy, rx, ry, rimY };
    // tentacles: they sway in slow travelling waves, longer and livelier when it's awake
    for (let i = 0; i < 11; i++) {
      const x0 = cx - 28 + i * 5.6, amp = nap ? 0.5 : 1.4 + (i % 3) * 0.55, len = (nap ? 22 : 28) + (i * 5 % 9);
      for (let k = 0; k < len; k++) {
        const y = rimY + 1 + k, x = x0 + amp * (1 + k / 18) * Math.sin(k * 0.3 - t * 2.6 * lively + i * 1.3) + (nap ? 0 : (x0 - cx) * k / 95);
        if (k > len - 7 && !dith(x | 0, y | 0, (len - k) / 7)) continue;
        if (f === 'starlit') { if (k % 3 === 0) L.px(x, y, F.ten[(i + k) % 3]); else if (k % 3 === 1 && dith(x | 0, y | 0, .5)) L.px(x, y, DIM); }
        else if (f === 'dream') { if (k < len * .5 || dith(x | 0, y | 0, 1 - k / len + .3)) L.px(x, y, F.ten[i % 3]); if (!nap && k % 9 === 4) L.px(x, y, WHITE); }
        else L.px(x, y, F.ten[i % 3]);
      }
    }
    for (const side of [-1, 1]) for (let k = 0; k < (nap ? 20 : 30); k++) {
      const y = rimY + 1 + k, x = cx + side * (2.2 + 2.4 * Math.sin(k * 0.45 - t * 2.2 * lively)) * (nap ? .5 : 1);
      if (k > 22 && !dith(x | 0, y | 0, (30 - k) / 8)) continue;
      L.px(x, y, F.arm); L.px(x + side, y, f === 'starlit' ? DIM : F.ten[0]); if (k % 3 === 0) L.px(x + 2 * side, y, F.ten[1]);
    }
    // the bell
    for (let y = 0; y <= rimY; y++) for (let x = 0; x < W; x++) {
      const nx = (x + .5 - cx) / rx, ny = (y + .5 - cy) / ry; if (nx * nx + ny * ny > 1) continue;
      const r = Math.hypot(nx, ny);
      let c;
      if (f === 'mirage') { const v = Math.min(.999, 0.22 + 0.75 * r ** 3 + 0.2 * Math.max(0, -nx - ny)) * 4, i = Math.floor(v); c = F.g[Math.min(4, i + (dith(x, y, v - i) ? 1 : 0))]; }
      else if (f === 'dream') {
        const band = 0.5 + 0.5 * Math.sin(nx * 3.2 + ny * 2.2 + t * 0.8);
        const base = nx < 0.2 ? mix(F.a, F.b, band) : mix(F.b, F.c, Math.min(1, (nx - 0.2) * 1.6 + band * 0.3)), rim = r ** 4;
        if (!dith(x, y, 0.55 + 0.45 * rim)) { L.m[y * W + x] = 1; continue; }
        c = rim > 0.55 ? mix(base, WHITE, 0.35 * rim) : mix(base, F.dark, 0.45 - 0.3 * rim);
      } else {
        const n = fbm(x / 7 + t * 0.05, y / 5, 5);
        c = n < 0.55 ? mix(F.n0, F.n1, n / 0.55) : mix(F.n1, x < cx ? F.n2 : F.n3, Math.min(1, (n - 0.55) * 2.4));
        c = mix(c, [143, 123, 232], r ** 6 * 0.8);
      }
      if (nap) c = mix(c, [10, 6, 32], 0.35);
      L.px(x, y, c, 1);
    }
    // brain-like folds (Mirage, Dream); stars inside (Starlit)
    if (f !== 'starlit') for (let j = 0; j < 4; j++) {
      const y0 = cy - ry * 0.75 + j * ry * 0.22;
      for (let x = 0; x < W; x++) {
        const y = y0 + 1.4 * Math.sin(x * 0.55 + j + t * 0.6 * lively), nx = (x - cx) / rx, ny = (y - cy) / ry;
        if (nx * nx + ny * ny < 0.78 && y < rimY - 1 && (f === 'mirage' || x % 2 === 0)) L.px(x, y, f === 'mirage' && x % 5 === 0 ? FORMS.mirage.ten[0] : F.fold, 1);
      }
    } else for (const [sx, sy, sp] of STARS) {
      const x = cx + (sx * 2 - 1) * rx * 0.9, y = cy - ry + sy * (rimY - (cy - ry)) * 0.95, nx = (x - cx) / rx, ny = (y - cy) / ry;
      if (nx * nx + ny * ny > 0.85 || y > rimY - 1) continue;
      const tw = 0.5 + 0.5 * Math.sin(t * (2 + sp * 3) + sp * 20);
      if (tw > 0.35) L.px(x, y, tw > 0.8 ? WHITE : [201, 241, 255], 1);
    }
    // the rim's frill and its ring of eyes (they blink one by one and glance towards the falling piece)
    for (let x = Math.ceil(cx - rx); x < cx + rx; x++) { const y = rimY + ((x & 3) === 1 || (x & 3) === 2 ? 1 : 0); if (f !== 'dream' || x % 2 === 0) L.px(x, y, F.rim, 1); }
    const look = Math.max(-1, Math.min(1, ((st.lookX ?? 0.5) - 0.5) * 3));
    for (let i = 0; i < 7; i++) {
      const ex = Math.round(cx - rx * 0.78 + i * rx * 0.26), ey = Math.round(rimY - 2);
      const shut = nap || ((t * 0.9 + i * 0.77) % 4.3) < 0.13;
      if (shut) { L.px(ex, ey + 1, F.lid, 1); L.px(ex + 1, ey + 1, F.lid, 1); continue; }
      if (f === 'dream') for (const [dx, dy] of [[-1, 0], [2, 0], [0, -1], [1, -1], [0, 2], [1, 2]]) L.px(ex + dx, ey + dy, F.ring, 1);
      L.px(ex, ey, F.eye, 1); L.px(ex + 1, ey, F.eye, 1); L.px(ex, ey + 1, F.eye, 1); L.px(ex + 1, ey + 1, F.eye, 1);
      L.px(ex + (look > 0.3 ? 1 : 0), ey + 1, f === 'starlit' ? F.lid : f === 'dream' ? F.ring : [90, 31, 64], 1);
    }
    // sparkles round it (Dream, Starlit)
    if ((f === 'dream' || f === 'starlit') && !nap) for (let i = 0; i < 9; i++) {
      const sx = hash(i, 5, 3) * W, sy = hash(i, 6, 3) * (rimY + 24), tw = Math.sin(t * 2.2 + i * 1.9);
      const nx = (sx - cx) / rx, ny = (sy - cy) / ry; if (nx * nx + ny * ny < 1.15 || tw < 0) continue;
      const c = f === 'dream' ? (i % 2 ? [255, 211, 238] : WHITE) : [255, 246, 216];
      L.px(sx, sy, c); if (tw > 0.6) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) L.px(sx + dx, sy + dy, mix(c, [26, 20, 64], .45));
    }
    // Fog: mist pours out under it
    if (st.phase === 'fog') for (let y = Math.floor(rimY); y < H; y++) for (let x = 0; x < W; x++) {
      const d = (1 - (y - rimY) / (H - rimY)) * (1 - Math.abs(x - cx) / (W * 0.55)) * (0.25 + fbm(x / 9 + t * 0.3, y / 6 - t * 0.5, 11) * 0.95) - 0.35;
      if (d > 0 && dith(x, y, d * 1.6)) L.px(x, y, d > 0.3 ? [255, 236, 250] : [214, 196, 255]);
    }
    L.outline(F.out, f === 'dream');
    L.flush();
  }
  const J = {
    bell: { cx: 59, cy: 18.5, rx: 33, ry: 17.5, rimY: 27 }, S: null,
    // host: a positioned box; geo in CSS px. The low-res size is geo / s.
    mount(host, geo) {
      const s = geo.s, W = Math.round(geo.w / s), H = Math.round(geo.h / s);
      let cv = host.querySelector('canvas.mon-cv');
      if (!cv) { cv = document.createElement('canvas'); cv.className = 'mon-cv'; host.prepend(cv); }
      cv.width = W * s; cv.height = H * s; cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px';
      J.S = { cv, ctx: cv.getContext('2d'), s, W, H, A: new Layer(W, H), B: new Layer(W, H), T: new Layer(W, H) };
    },
    // st: { form, from, morph (0 to 1, from 'from' to 'form'), phase, lookX }
    draw(t, st) {
      const S = J.S; if (!S) return;
      const { ctx, s, W, H, A, B } = S;
      A.clear(); drawForm(A, st.form, W, H, t, st);
      const m = st.from && st.from !== st.form ? Math.min(1, Math.max(0, st.morph)) : 1;
      if (m < 1) { const keep = J.bell; B.clear(); drawForm(B, st.from, W, H, t, st); J.bell = keep; }
      ctx.imageSmoothingEnabled = false; ctx.clearRect(0, 0, W * s, H * s);
      // Mirage ripples each row sideways; a morph ripples too, as one form melts into the next
      const wob = (st.form === 'mirage' ? m : 0) + (st.from === 'mirage' ? 1 - m : 0) + (m < 1 ? Math.sin(m * Math.PI) * 1.6 : 0);
      const blit = (L, a) => {
        ctx.globalAlpha = a;
        if (wob < 0.05) { ctx.drawImage(L.c, 0, 0, W, H, 0, 0, W * s, H * s); return; }
        for (let y = 0; y < H; y++) { const dx = Math.round(wob * 1.6 * Math.sin(y * 0.22 + t * 3.2)); ctx.drawImage(L.c, 0, y, W, 1, dx * s, y * s, W * s, s); }
      };
      if (m < 1) blit(B, 1 - m);
      blit(A, m < 1 ? m : 1);
      // Mirage's after-images: a pink and a cyan copy drifting either side
      const ech = (st.form === 'mirage' ? m : 0) + (st.from === 'mirage' && m < 1 ? 1 - m : 0);
      if (ech > 0.05) {
        const L = st.form === 'mirage' ? A : B, T = S.T.x;
        for (const [col, sgn] of [['#ff5cc8', 1], ['#5ce1ff', -1]]) {
          T.globalCompositeOperation = 'copy'; T.drawImage(L.c, 0, 0); T.globalCompositeOperation = 'source-in'; T.fillStyle = col; T.fillRect(0, 0, W, H);
          ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.22 * ech;
          ctx.drawImage(S.T.c, 0, 0, W, H, Math.round(sgn * (1.6 + Math.sin(t * 2.4) * 0.8)) * s, Math.round(Math.sin(t * 1.7 + sgn)) * s, W * s, H * s);
          ctx.globalCompositeOperation = 'source-over';
        }
      }
      ctx.globalAlpha = 1;
      const gl = mix(FORMS[st.form].glow, st.from ? FORMS[st.from].glow : FORMS[st.form].glow, 1 - m).map(v => v | 0);
      const flt = `drop-shadow(0 0 10px rgba(${gl},.5))` + (st.form === 'dream' ? ` hue-rotate(${(12 * Math.sin(t * 0.9)).toFixed(1)}deg)` : '');
      if (S.cv._f !== flt) { S.cv._f = flt; S.cv.style.filter = flt; }
    },
  };
  return J;
})();
// The Jelly's stage: its canvas, the letters in its belly, the tiles flying in and out, and the two chips in the corners.
const MON_FORM = { nap: 'starlit', hunger: 'mirage', spit: 'mirage', fog: 'dream' };
const MON_K = 0.62;   // tiles in its belly, as a share of a board tile
const mon = { el: null, B: null, key: '', placedAt: 0, sc: 3, hx: 0, tw: 40, form: null, from: null, morphAt: 0, drawAt: 0, last: 0, clock: 0, sig: '', tiles: [], hold: null, ab: '' };
function monBuild() {
  const el = document.createElement('div');
  el.className = 'mon-stage'; el.hidden = true;
  el.innerHTML = '<div class="mon-host" aria-hidden="true"><div class="mon-in"></div></div><div class="mon-hud"><div class="mon-hl"><span class="mon-ab"></span><span class="mon-sub mon-s1"></span>'
    + '<span class="mon-bel" title="Its belly: fill it with points"><em></em></span></div><div class="mon-hr"><span class="mon-sub">next</span><span class="mon-sub mon-nx"></span><span class="mon-sub mon-lost"></span></div></div>';
  wellBox.appendChild(el);
  const q = s => el.querySelector(s);
  Object.assign(mon, { el, host: q('.mon-host'), inn: q('.mon-in'), hud: q('.mon-hud'), hl: q('.mon-hl'), abEl: q('.mon-ab'), s1: q('.mon-s1'), bel: q('.mon-bel'), belF: q('.mon-bel em'), nx: q('.mon-nx'), lostEl: q('.mon-lost') });
}
// Over the room the bonus word and mode bar keep; centred on the board when the board is right below it.
function monPlace() {
  const a = $('#wotdPanel').getBoundingClientRect(), b = mpEl.getBoundingClientRect(), wb = wellBox.getBoundingClientRect(), wr = well.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const L = Math.min(a.left, b.left), T = Math.min(a.top, b.top), R = Math.max(a.right, b.right), Bt = Math.max(a.bottom, b.bottom);
  const stacked = wr.top >= Bt - 4 && wr.top - Bt < 40 && wr.left < R && wr.right > L;
  const sc = stacked ? (wr.width < 280 ? 2 : 3) : 1, hw = 118 * sc, hh = 67 * sc;
  const hx = stacked ? wr.left + wr.width / 2 - L - hw / 2 : (R - L - hw) / 2;
  const tw = cellEls[0] ? cellEls[0].getBoundingClientRect().width : 40;
  const key = [L - wb.left, T - wb.top, R - L, Bt - T, sc, hx, tw].map(v => Math.round(v)).join(',');
  if (key === mon.key) return;
  Object.assign(mon, { key, sc, hx, tw });
  Object.assign(mon.el.style, { left: Math.round(L - wb.left) + 'px', top: Math.round(T - wb.top) + 'px', width: Math.round(R - L) + 'px', height: Math.round(Bt - T) + 'px' });
  Object.assign(mon.host.style, { left: Math.round(hx) + 'px', width: hw + 'px', height: hh + 'px' });
  JELLY.mount(mon.host, { w: hw, h: hh, s: sc });
  mon.drawAt = 0;
}
// Where the i-th of n letters in its belly sits, from the host's corner (they bob and tilt as it pulses).
function monSlot(i, n, t, still) {
  const bl = JELLY.bell, sc = mon.sc, tw = mon.tw, k = monK();
  return { x: bl.cx * sc + (i - (n - 1) / 2) * (tw * k + 5) - tw / 2, y: (bl.cy - bl.ry * 0.28) * sc - tw / 2 + (still ? 0 : Math.sin(t * 1.6 + i * 2) * 2), r: still ? 0 : Math.sin(t * 1.1 + i * 1.7) * 6 };
}
const monK = () => Math.min(MON_K, (JELLY.bell.ry * 1.1 * mon.sc) / Math.max(1, mon.tw));
const monMax = () => Math.max(1, Math.min(4, Math.floor(JELLY.bell.rx * 1.7 * mon.sc / (mon.tw * monK() + 5))));
function monTile(cls, ch, on, faint) {
  const el = document.createElement('div');
  el.className = cls; el.textContent = ch;
  mon.inn.appendChild(el);
  return { el, ch, cls, on, faint: !!faint, leaving: false };
}
const monTileCls = (ch, k) => `c tile k-${k || 'D'}${skinCls(ch)}`;
// A tile flying between the board and its belly, along an arc (a, b: { x, y, s, r, o } from the stage's corner).
function monFly(cls, ch, a, b, delay, done) {
  const el = document.createElement('div');
  el.className = cls + ' mon-fly'; el.textContent = ch;
  mon.el.appendChild(el);
  const arc = Math.max(30, Math.abs(a.y - b.y) * 0.35), kf = [];
  for (let i = 0; i <= 10; i++) {
    const q = i / 10, e = q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
    kf.push({ transform: `translate(${(a.x + (b.x - a.x) * e).toFixed(1)}px,${(a.y + (b.y - a.y) * e - Math.sin(q * Math.PI) * arc).toFixed(1)}px) scale(${(a.s + (b.s - a.s) * e).toFixed(3)}) rotate(${((a.r || 0) + ((b.r || 0) - (a.r || 0)) * e).toFixed(1)}deg)`,
      opacity: q < 0.8 ? 1 : 1 + ((b.o ?? 1) - 1) * (q - 0.8) / 0.2 });
  }
  const an = el.animate(kf, { duration: 780, delay, easing: 'linear', fill: 'both' });
  an.onfinish = () => { el.remove(); if (done) done(); };
}
const monRel = (el, S) => { const r = el.getBoundingClientRect(); return { x: r.left - S.left, y: r.top - S.top }; };
// It eats: the letter's tiles fly up into it (up to four stay in its belly; the rest vanish into it).
function monEat(ch, cells) {
  if (!mon.el) return;
  const B = game.me, src = cells.filter(([x, y]) => cellEls[y * COLS + x]);
  mon.tiles.forEach(t => t.el.remove());
  const k0 = src.length && B.grid[src[0][1]][src[0][0]] ? B.grid[src[0][1]][src[0][0]].k : 'D', cls = monTileCls(ch, k0), n = Math.max(1, Math.min(monMax(), src.length));
  const quick = fxCalm() || mon.el.hidden || !src.length;
  mon.tiles = Array.from({ length: n }, () => monTile(cls, ch, quick));
  if (quick) return;
  const S = mon.el.getBoundingClientRect(), t = mon.clock / 1000, k = monK();
  src.forEach(([x, y], i) => {
    const j = Math.min(i, n - 1), d = monSlot(j, n, t), a = monRel(cellEls[y * COLS + x], S);
    monFly(cls, ch, { x: a.x, y: a.y, s: 1, r: 0 }, { x: d.x + mon.hx, y: d.y, s: k, r: d.r, o: i < n ? 1 : 0 }, i * 110, () => { if (i < n && mon.tiles[i]) mon.tiles[i].on = true; });
  });
}
// It gives a letter back: the tiles fly from its belly back down to their places (which stay hollow until they land).
function monBack(ch, cells) {
  if (!mon.el) return;
  const B = game.me, tiles = mon.tiles.splice(0);
  if (!cells.length) { tiles.forEach(t => monFade(t, true)); return; }   // Nap: a lost letter comes back to the pieces
  const cls = (tiles[0] && tiles[0].cls) || monTileCls(ch), n = Math.max(1, tiles.length);
  tiles.forEach(t => t.el.remove());
  if (fxCalm() || mon.el.hidden) return;
  mon.hold = { ids: new Set(cells.map(([x, y]) => B.grid[y][x] && B.grid[y][x].id).filter(Boolean)), until: performance.now() + 780 + cells.length * 110 };
  const S = mon.el.getBoundingClientRect(), t = mon.clock / 1000, k = monK();
  cells.forEach(([x, y], i) => {
    const d = monSlot(Math.min(i, n - 1), n, t), b = monRel(cellEls[y * COLS + x], S);
    monFly(cls, ch, { x: d.x + mon.hx, y: d.y, s: k, r: d.r }, { x: b.x, y: b.y, s: 1, r: 0 }, i * 110);
  });
}
// It digests a letter (gone for good): the letters in it fade out and its tiles on the board crumble.
function monLost(ch, cells) {
  cells.forEach(([x, y]) => shatter(x, y, 'amn'));
  mon.tiles.splice(0).forEach(t => monFade(t, false));
}
function monFade(t, up) {
  t.leaving = true;
  if (fxCalm()) { t.el.remove(); return; }
  const o = +getComputedStyle(t.el).opacity || 0.9;
  const an = t.el.animate(up ? [{ opacity: o, filter: 'none' }, { opacity: 1, filter: 'brightness(1.7) drop-shadow(0 0 10px #fff6d8)', offset: 0.35 }, { opacity: 0, filter: 'brightness(2) drop-shadow(0 0 14px #fff6d8)' }]
    : [{ opacity: o, filter: 'none' }, { opacity: 0, filter: 'blur(3px) brightness(.4)' }], { duration: up ? 900 : 1100, easing: 'ease-out', fill: 'forwards' });
  an.onfinish = () => t.el.remove();
}
// What its belly should hold: the letter it ate, or (napping) the oldest lost letter, faint.
function monTiles(B) {
  if (mon.B !== B) { mon.B = B; mon.tiles.forEach(t => t.el.remove()); mon.tiles = []; mon.hold = null; mon.form = mon.from = null; mon.clock = 0; }
  const eaten = !!(B.meal && B.meal.eaten), want = !eaten && B.nap ? B.nap.ch : null;
  for (const t of mon.tiles.slice()) if (!t.leaving && (t.faint ? t.ch !== want : !eaten)) { t.el.remove(); mon.tiles.splice(mon.tiles.indexOf(t), 1); }
  if (want && !mon.tiles.some(t => t.faint && !t.leaving)) mon.tiles.push(monTile(monTileCls(want), want, true, true));
}
function monPlaceTiles(t, still) {
  const live = mon.tiles.filter(x => !x.leaving), k = monK(), form = mon.form;
  const flt = form === 'starlit' ? 'drop-shadow(0 0 6px #fff6d8aa) brightness(.85)' : form === 'dream' ? 'drop-shadow(0 0 7px #ff9ad9aa) hue-rotate(-10deg)' : 'drop-shadow(0 0 6px #b8a7ffcc)';
  live.forEach((x, i) => {
    const d = monSlot(i, live.length, t, still), s = x.el.style;
    s.transform = `translate(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px) scale(${k.toFixed(3)}) rotate(${d.r.toFixed(1)}deg)`;
    s.opacity = x.on ? (x.faint ? 0.45 : 0.94) : 0;
    if (x._f !== flt) { x._f = flt; s.filter = flt; }
  });
}
// The chips: what it's doing now (and its belly), and what it does next (and the letters it took for good).
function monHud(B, ph, over) {
  mon.hud.hidden = over;
  if (over) return;
  const m = B.meal, bel = B.amnBelly(), L = ch => `<b>${ch.toUpperCase()}</b>`;
  let ab = AMN_ABL[ph], s1;
  if (m && m.eaten) { ab = 'Hunger'; s1 = `ate ${L(m.ch)} · <b>${fmtTime(bel.left)}</b>`; }
  else if (m) s1 = `hungry for ${L(m.ch)}…`;
  else if (ph === 'hunger') s1 = B.mealAt.length ? 'hungry…' : 'full';
  else if (ph === 'fog') s1 = `blanks score <b>×${AMN_FOG_X}</b>`;
  else if (ph === 'spit') s1 = 'spits dead letters';
  else s1 = B.nap ? `win back ${L(B.nap.ch)}` : B.amnI === 0 ? 'waking up…' : 'resting';
  if (mon.ab !== ab) { if (mon.ab && !fxCalm()) { mon.hl.classList.remove('new'); void mon.hl.offsetWidth; mon.hl.classList.add('new'); } mon.ab = ab; }
  setText(mon.abEl, ab);
  if (mon.s1._h !== s1) { mon.s1._h = s1; mon.s1.innerHTML = s1; }
  if (mon.bel.hidden === !!bel) mon.bel.hidden = !bel;
  if (bel) { const f = bel.f.toFixed(3); if (mon.belF._f !== f) { mon.belF._f = f; mon.belF.style.setProperty('--f', f); } }
  const nx = `<b>${AMN_ABL[B.amnNext()]}</b> ${fmtTime(B.amnLeft())}`, lost = B.lost.length ? 'lost ' + B.lost.map(L).join(' ') : '';
  if (mon.nx._h !== nx) { mon.nx._h = nx; mon.nx.innerHTML = nx; }
  if (mon.lostEl._h !== lost) { mon.lostEl._h = lost; mon.lostEl.innerHTML = lost; }
}
// Each frame: show it (Amnesia only, not while watching someone else), place it, and draw it (30 frames a second).
function monSync(B, now, spec) {
  const on = game.variant === 'amnesia' && !game.tut && !spec && !!B.amnPlan;
  if (!mon.el) { if (!on) return; monBuild(); }
  if (mon.el.hidden === on) { mon.el.hidden = !on; if (on) mon.key = ''; }
  if (!on) return;
  if (now - mon.placedAt > 400 || !mon.key) { mon.placedAt = now; monPlace(); }
  const dt = Math.min(100, Math.max(0, now - (mon.last || now))); mon.last = now;
  if (!paused) mon.clock += dt;
  const over = B.phase === 'over' || game.over, ph = over ? 'nap' : B.amnPhase(), form = MON_FORM[ph] || 'starlit', calm = fxCalm();
  if (form !== mon.form) { mon.from = mon.form; mon.form = form; mon.morphAt = mon.clock; }
  const morph = mon.from && !calm ? Math.min(1, (mon.clock - mon.morphAt) / 1000) : 1;
  monTiles(B);
  const t = calm ? 0.7 : mon.clock / 1000, sig = form + ph + mon.key + mon.tiles.length;
  if (calm ? sig !== mon.sig || !mon.drawAt : now - mon.drawAt >= 33) {
    mon.drawAt = now; mon.sig = sig;
    JELLY.draw(t, { form, from: mon.from, morph, phase: ph, lookX: B.cur ? (B.cur.px + 1) / COLS : 0.5 });
    monPlaceTiles(t, calm);
  }
  monHud(B, ph, over);
}
// A new phase: the chip says what it does.
function monPhase(ph) {
  const B = game.me, T = { hunger: 'HUNGER · it wants a letter', fog: `FOG · blank letters score ×${AMN_FOG_X}`,
    spit: 'SPIT · dead letters coming', nap: B && B.nap ? `NAP · win back ${B.nap.ch.toUpperCase()}` : 'NAP · a breather' };
  monSay(T[ph], 'amn');
  sfx('blip');
}
// The Jelly's news goes in the board's toasts (not a banner, which would cover it), and the frame flashes its colour.
function monSay(msg, kind) {
  toast(msg, kind);
  well.style.setProperty('--annc', '#b8a7ff');
  well.classList.remove('annfx'); void well.offsetWidth; well.classList.add('annfx');
  clearTimeout(well._annT); well._annT = setTimeout(() => well.classList.remove('annfx'), 900);
}
function render(now) {
  if (!game || !game.me) return;
  const B = game.me;
  const spec = spectateTarget(), sp = $('#spec');
  if (sp.hidden === !!spec) { sp.hidden = !spec; document.body.classList.toggle('spectating', !!spec); $('#specSkip').hidden = game.mode !== 'bot'; }
  if (spec) { setText($('#specTx'), `Watching ${spec.name} · ${spec.score.toLocaleString()}`); drawWellStr(spec.str); }
  else {
    const bankedKeys = new Set(B.banked.flatMap(h => h.cells.map(([x, y]) => x + ',' + y)));
    if (B.pulse && now > B.pulse.until) B.pulse = null;
    const ghost = new Map(), cur = new Map();
    // Letters that will rot fast beside a power letter (not ones kept warm by an ignited block).
    const glow = game.variant === 'rot' ? (() => { const g = B.orbCells(); for (const k of B.warmCells()) g.delete(k); return g; })() : null;
    // Amnesia: the letter the Jelly is about to eat, and eaten tiles still on their way back (hollow until they land)
    const amn = B.variant === 'amnesia' && B.amnPlan ? { doom: B.meal && !B.meal.eaten ? B.meal.ch : null, hold: mon.hold && now < mon.hold.until ? mon.hold.ids : null } : null;
    const gemM = B.gems && B.gems.size ? B.gems : null;                 // Puzzle Box's gem squares
    const mossT = B.mossSrc && B.mossSrc.length ? new Map(B.mossSrc.map(m => [m.x + ',' + m.y, m.room !== false && m.ms - m.t <= 6000 ? (m.ms - m.t <= 2000 ? 2 : 1) : 0])) : null;
    const zone = B.power === 'scramble' && B.cur && B.phase === 'play' ? new Set((B.scrambleArea() || []).map(([x, y]) => x + ',' + y)) : null;
    if (B.scrFx && now > B.scrFx.until) B.scrFx = null;
    const sfxKeys = B.scrFx ? B.scrFx.keys : null;
    const digK = B.digFx && now < B.digFx.until ? B.digFx.keys : null;   // Gold Rush: rock just hit
    const tgt = game.tut && game.tut.tgt, hint = game.tut && game.tut.hint;
    if (B.cur && (B.phase === 'play' || B.keepCur)) {
      let gy = B.cur.py;
      while (B.fits(B.cur.b, B.cur.px, gy + 1)) gy++;
      if (settings.ghost) for (const c of B.cellsOf(B.cur, gy)) if (c.y >= 0) ghost.set(c.x + ',' + c.y, c.wild ? '★' : c.ch);
      for (const c of B.cellsOf(B.cur)) if (c.y >= 0) cur.set(c.x + ',' + c.y, c);
    }
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const k = x + ',' + y, c = B.grid[y][x], el = cellEls[y * COLS + x];
      let cls = 'c', txt = '', o = '';
      if (cur.has(k)) {
        const cc = cur.get(k); txt = cc.wild ? '★' : cc.ch;
        cls = `c tile cur k-${B.cur.type}` + (cc.bomb ? ' orb o-bomb' : cc.wild ? ' wild' : cc.orb ? ` orb o-${cc.orb}` : cc.ice ? ' ice' : skinCls(cc.ch)) + (cc.tm ? ' tmt' : '') + (cc.crk ? ' crt cr0' : '');
        if (cc.dead) { cls = `c tile cur dead k-${B.cur.type}`; txt = ''; }
        if (cc.bomb) o = '💣'; else if (cc.orb) o = ORB[cc.orb].icon;
      } else if (c) {
        txt = c.ch;
        if (c.burning) cls = 'c tile burn';
        else if (c.rock) {
          const J = (dx, dy) => { const n = B.grid[y + dy] && B.grid[y + dy][x + dx]; return !!n && !!n.rock && n.grp === c.grp; };
          cls = 'c stone rock' + (J(0, -1) ? ' jn' : '') + (J(1, 0) ? ' je' : '') + (J(0, 1) ? ' js' : '') + (J(-1, 0) ? ' jw' : '')
            + (B.rockFx && now < B.rockFx.until && B.rockFx.keys.has(k) ? ' rockhit' : '');
        }
        else if (c.mossc) cls = 'c stone mossc' + (c.born && now - c.born < 700 ? ' mossnew' : mossT && mossT.get(k) ? ' mossready' + (mossT.get(k) === 2 ? ' mossgo' : '') : '');
        else if (c.dig) {
          const z = B.zap && B.zap.get(k);
          cls = z && now < z ? 'c' : 'c stone dig' + (c.ore ? ' ore-' + c.ore : c.hard ? ' hard' : '') + (c.cracked ? ' crk' : '') + (digK && digK.has(k) ? ' digfx' : '') + (z && now < z + ZAP_MS ? ' zap' : '');
        }
        else if (c.stone) {
          const z = B.zap && B.zap.get(k);
          cls = z && now < z ? 'c' : z && now < z + ZAP_MS ? 'c stone zap' : 'c stone';
          if (c.bed && cls !== 'c') cls += ' bed';
          if (c.rubble && cls !== 'c') cls += ' rubble';
          if (c.spit && cls !== 'c') cls += ' spit';
        }
        else if (amn && (c.eat || (amn.hold && amn.hold.has(c.id)))) cls = 'c tile eaten';
        else if (B.fx && B.fx.keys.has(k)) cls = `c tile ${B.fx.cls}`;
        else if (bankedKeys.has(k)) cls = 'c tile bank' + (B.pulse && B.pulse.keys.has(k) ? ' new' : '') + (c.crk ? ` crt cr${c.crkN || 0}` : '') + (c.ice ? ' ice' + (c.cracked ? ' cracked' : '') : '');
        else if (c.lit) cls = 'c tile lit' + (c.litOk ? '' : ' ban') + (c.litH && c.litV ? ' litx' : '') + (B.pulse && B.pulse.keys.has(k) ? ' new' : '');
        else if (c.ice) cls = 'c tile ice' + (c.cracked ? ' cracked' : '');
        else { cls = `c tile k-${c.k}` + (c.orb ? ` orb o-${c.orb}` : skinCls(c.ch)) + (c.tm ? ' tmt' : '') + (c.crk ? ` crt cr${c.crkN || 0}` : ''); if (c.orb) o = ORB[c.orb].icon; }
      } else if (ghost.has(k)) { cls = 'c ghost'; txt = ghost.get(k); }
      if (gemM && gemM.has(k)) {
        const gv = gemM.get(k);
        if (cls === 'c' && !c) { cls = `c gem g${gv}`; txt = '×' + gv; }
        else if (!c || !c.stone) cls += ` ongem g${gv}`;
      }
      if (zone && zone.has(k)) cls += ' zone';
      if (tgt && tgt.has(k) && !c && !cur.has(k)) {
        const want = tgt.get(k), g = ghost.get(k);
        if (g === undefined) { cls += ' tgt'; txt = want; }
        else if (!want || g === want) cls += ' tgt hit';
      }
      if (hint && hint.has(k)) cls += ' hintv';
      if (sfxKeys && sfxKeys.has(k) && c && !c.stone) cls += ' scrfx';
      const sn = c && c.snow && !cur.has(k) ? Math.round(c.snow * 20) / 20 : 0;
      if (sn) cls += ' snowy';
      if ((el._sn || 0) !== sn) { el._sn = sn; el.style.setProperty('--snow', sn); }
      const rt = c && c.rot && !c.stone && !c.burning && !cur.has(k) ? Math.round(c.rot * 20) / 20 : 0;
      if (rt) cls += ' rotting' + (rt > 0.7 ? ' rotbad' : '');
      if ((el._rt || 0) !== rt) { el._rt = rt; el.style.setProperty('--rot', rt); }
      if (c && c.ember && !c.stone && !c.burning && !cur.has(k)) cls += ' ember';
      if (glow && B.season !== 'winter' && glow.has(k) && c && !c.stone && !c.orb && !c.burning && !cur.has(k)) cls += ' scorch';
      if (cur.has(k) && B.cur.fire) cls += ' fire';
      if (amn && c && !c.stone && !c.eat && !cur.has(k)) {
        if (c.blank && !(B.fx && B.fx.keys.has(k))) { cls += ' blank'; txt = ''; }
        if (amn.doom && c.ch === amn.doom) cls += ' doom';
      }
      if (c && c.wildFx && now < c.wildFx && !cur.has(k)) cls += ' wildfx';
      if (el.className !== cls) el.className = cls;
      if (el.textContent !== txt) el.textContent = txt;
      if ((el.dataset.o || '') !== o) el.dataset.o = o;
    }
  }
  monSync(B, now, spec);
  // Danger: the stack is nearly at the top.
  // (Puzzle Box's box is meant to fill up, so only its very top row counts.)
  const pz = game.variant === 'puzzle';
  const danger = !spec && !game.over && (B.phase === 'play' || B.phase === 'resolve') && stackHeight(B.grid) >= (pz ? ROWS - 1 : 9);
  well.classList.toggle('danger', danger);
  music.danger = danger && !paused && !pz;   // Puzzle Box is meant to fill up: no heartbeat as it does
  // Blitz: the board frosts over while the clock is frozen and pulses red in its last 10 seconds. Gold Rush: the floor
  // glows in the last seconds before the rock rises.
  const bz = game.variant === 'blitz' && !spec && !game.over && B.phase !== 'over';
  wellBox.classList.toggle('bz-frozen', bz && B.frozen > 0);
  wellBox.classList.toggle('bz-late', bz && !(B.frozen > 0) && B.clock <= BLITZ_WARN);
  wellBox.classList.toggle('dig-warn', game.variant === 'dig' && !spec && !game.over && B.phase === 'play' && B.digNext() <= DIG_WARN);
  const versus = versusMode();
  const t = byId('sTime');
  if (versus && game.roundEndAt) {
    const left = game.over ? 0 : game.counting ? roundMs() : game.roundEndAt - performance.now(), ot = !!game.overtime && !game.over;
    setText(t, ot ? '+' + fmtTime(-left) : fmtTime(left));
    setText($('#sTimeLbl'), ot ? 'Overtime' : 'Round');
    t.classList.toggle('warn', ot || left < FINALE_MS);
    $('#app').classList.toggle('ot', ot && game.variant !== 'puzzle');
  } else if (B.variant === 'blitz') { const left = game.over ? 0 : B.clock; setText(t, fmtTime(left)); t.classList.toggle('warn', left < BLITZ_WARN); }
  else if (B.timeLimit) { const left = game.over ? 0 : Math.max(0, B.timeLimit - B.elapsed); setText(t, fmtTime(left)); t.classList.toggle('warn', left < (pz ? PUZZLE_WARN_MS : 30000)); }
  else { setText(t, fmtUp(B.elapsed)); t.classList.remove('warn'); }
  if (pz) puzzleClock(B);
  setText(byId('sScore'), B.score.toLocaleString());
  const scd = byId('scoreCard');
  if (B.score - (scd._s ?? B.score) >= 20) { scd.classList.remove('pop'); void scd.offsetWidth; scd.classList.add('pop'); }
  scd._s = B.score;
  renderIncoming();
  renderMeter(B);
  setText(byId('sSpeed'), '×' + B.speedX().toFixed(2));
  setText(byId('sMult'), '×' + (B.multX() * B.modeX()).toFixed(2).replace(/0$/, ''));
  setText(byId('sPace'), B.pace === 'normal' ? 'Speed' : `${PACES[B.pace].name} speed`);
  const cdl = B.powerCool(), pwb = byId('pwSlot'), cdv = (cdl / POWER_CD_MS).toFixed(3);
  pwb.classList.toggle('cool', cdl > 0);
  if (pwb._cd !== cdv) { pwb._cd = cdv; pwb.style.setProperty('--cd', cdv); }
  setText(pwb._cdEl || (pwb._cdEl = pwb.querySelector('.cd')), cdl > 0 ? (cdl / 1000).toFixed(1) + 's' : '');
  const rotOn = game.variant === 'rot' && !game.over, sea = rotOn ? B.seasonAt() : null;
  // The last few seconds of a season: frost creeps in before a blizzard, the snow melts and
  // drips before the thaw, and a small chip counts down. All of it stays on the frame's edges.
  const warn = rotOn && B.phase !== 'over' && !game.tut && sea.left <= SEASON_WARN_MS ? 1 - sea.left / SEASON_WARN_MS : 0;
  const into = warn ? (sea.name === 'summer' ? 'freeze' : 'melt') : '';
  const wv = warn.toFixed(3);
  if (wellBox._warn !== wv) { wellBox._warn = wv; wellBox.style.setProperty('--warn', wv); }
  wellBox.classList.toggle('warn-freeze', into === 'freeze');
  wellBox.classList.toggle('warn-melt', into === 'melt');
  const mc = !into && !game.over && !spec && B.phase !== 'over' ? modeChip(B) : null;
  if (swChip.hidden !== (!into && !mc)) swChip.hidden = !into && !mc;
  if (into) { setText(swChip, `${into === 'freeze' ? '❄ Blizzard' : '☀ Thaw'} in ${Math.max(1, Math.ceil(sea.left / 1000))}`); swChip.className = 'sw-chip ' + into; }
  else if (mc) { setText(swChip, mc[0]); if (swChip.className !== 'sw-chip ' + mc[1]) swChip.className = 'sw-chip ' + mc[1]; }
  renderModePanel(B);
  const chs = game.variant === 'chaos' && B.chaos && B.phase !== 'over' && !game.over ? B.chaos.k + (B.chaos.k === 'tilt' ? (B.chaos.dir < 0 ? '-l' : '-r') : '') : '';
  if ((document.body.dataset.chaos || '') !== chs) document.body.dataset.chaos = chs;
  // When the stack is high, toasts move down off the top rows, where the next piece arrives.
  wellBox.classList.toggle('tense', B.phase !== 'over' && stackHeight(B.grid) >= (pz ? ROWS - 2 : 7));
  document.body.classList.toggle('rot', game.variant === 'rot');
  document.body.classList.toggle('winter', rotOn && B.season === 'winter' && B.phase !== 'over');
  document.body.classList.toggle('summer', rotOn && B.season === 'summer' && B.phase !== 'over');
  document.body.classList.toggle('hot', rotOn && B.season === 'summer' && sea.name === 'summer' && sea.frac > 0.55);
  if (rotOn) setText(byId('sSeason'), into ? `${into === 'freeze' ? '❄ Blizzard' : '☀ Thaw'} in ${fmtTime(sea.left)}` : `${B.season === 'winter' ? '❄ Winter' : '☀ Summer'} ${fmtTime(sea.left)}`);
  byId('sSeason').classList.toggle('soon', !!into);
  const sIn = B.speedIn(), se = B.stepLen(), pzL = pz ? puzzleLeft(B) : 0;
  // Battles: the speed climbs with the clock, so the bar fills towards the next 30s speed-up.
  const vsS = B.attacks && !pz && B.phase !== 'over' && !game.over, vsK = vsS ? B.vsStep() : 0, vsIn = vsS && !B.overtime && vsK < VS_STEPS ? VS_STEP_MS - (B.vsTime() - vsK * VS_STEP_MS) : 0;
  const bw = pz ? (pzL === Infinity ? '100%' : (pzL / PUZZLE_MS * 100).toFixed(1) + '%') : vsS ? (vsIn ? ((1 - vsIn / VS_STEP_MS) * 100).toFixed(1) + '%' : '100%') : sIn > 0 ? ((se - sIn) / se * 100) + '%' : sIn ? '0%' : '100%', bar = $('#spdBar i');
  if (bar.style.width !== bw) bar.style.width = bw;
  setText($('#spdNote'), pz ? (pzL === Infinity ? 'Speed stays Slow' : `${fmtTime(pzL)} left`) : vsS ? (B.overtime ? 'Overtime speed' : vsIn ? `Faster in ${Math.ceil(vsIn / 1000)}s` : 'Top speed until overtime')
    : sIn > 0 ? `${B.variant === 'amnesia' && B.speed() < SPEED_STEP ** B.rung() - 1e-9 ? 'Points up' : 'Faster'} in ${sIn} block${sIn === 1 ? '' : 's'}` : sIn ? 'Speed stays steady' : 'Top speed');
  if (versus) renderOpps(spec ? spec.id : null);
}

// Puzzle Box's time left: its own clock solo, the round's in a battle.
function puzzleLeft(B) {
  if (versusMode()) return game.roundEndAt && !game.counting ? Math.max(0, game.roundEndAt - performance.now()) : Infinity;
  return B.timeLimit ? Math.max(0, B.timeLimit - B.elapsed) : Infinity;
}
// One minute left: a banner and a sting, once; the frame warms up as the clock runs down (see .pz-late).
function puzzleClock(B) {
  const left = game.over || game.tut || B.phase === 'over' ? Infinity : puzzleLeft(B), late = left <= PUZZLE_WARN_MS;
  if (wellBox.classList.contains('pz-late') !== late) wellBox.classList.toggle('pz-late', late);
  if (late) { const f = (1 - left / PUZZLE_WARN_MS).toFixed(2); if (wellBox._pzl !== f) { wellBox._pzl = f; wellBox.style.setProperty('--pzl', f); } }
  if (late && left > 0 && !game.minWarned) { game.minWarned = true; announce('1 MINUTE LEFT', 'The box closes at 0:00. Make every word count.', 'pzw'); sfx('hazard'); }
}
// The warning chip on the board's frame: the letter the Jelly's about to eat, the next chaos rule, Puzzle Box's last 10s.
function modeChip(B) {
  const s = ms => Math.max(1, Math.ceil(ms / 1000));
  if (B.variant === 'amnesia' && B.amnPlan) {
    const m = B.meal;
    if (m && !m.eaten) return [`Eats ${m.ch.toUpperCase()} in ${s(m.at - B.elapsed)}`, 'amn'];
    if (m && m.until - B.elapsed <= 8000) return [`${m.ch.toUpperCase()} lost in ${s(m.until - B.elapsed)}`, 'amn'];
    if (B.amnLeft() <= 5000) return [`${AMN_ABL[B.amnNext()]} in ${s(B.amnLeft())}`, 'amn'];
  }
  if (B.variant === 'chaos' && !B.chaos) { const left = B.chaosAt - B.elapsed, k = CHAOS[B.chaosNext]; if (k && left <= CHAOS_WARN) return [`🌀 ${k.icon} ${k.name} in ${s(left)}`, 'chaos']; }
  if (B.variant === 'puzzle') { const left = puzzleLeft(B); if (left <= PUZZLE_WARN_MS) return [left <= 10000 ? `${s(left)}s left` : `${fmtTime(left)} left`, 'clock' + (left <= 10000 ? '' : ' late')]; }
  else if (B.timeLimit) { const left = B.timeLimit - B.elapsed; if (left <= 10000) return [`⏱ ${s(left)}`, 'clock']; }
  if (B.variant === 'dig') { const left = B.digNext(); if (left <= DIG_WARN) return [`Rock rises in ${s(left)}`, 'dig']; }
  if (B.variant === 'blitz') { if (B.frozen > 0) return [`Clock frozen · ${s(B.frozen)}s`, 'frz']; if (B.clock <= BLITZ_WARN) return [`${s(B.clock)}s left`, 'clock']; }
  return null;
}
/* The mode's panel above the board (in Amnesia it only keeps the Jelly's room): Bounty's targets and multiplier,
   Puzzle Box's lit words, Chaos Carnage's rule (or the next one). Redrawn only when it changes. */
const mpEl = $('#modePanel');
function renderModePanel(B) {
  const v = game.variant, on = !game.tut && ['amnesia', 'bounty', 'puzzle', 'chaos', 'dig', 'blitz'].includes(v);
  if (mpEl.hidden === on) mpEl.hidden = !on;
  if (!on) return;
  const T = ch => `<i>${ch}</i>`, live = B.phase !== 'over' && !game.over;
  let html = '';
  if (v === 'amnesia') html = '';   // it keeps its room for the Jelly, unseen
  else if (v === 'bounty') {
    html = `<span class="mp-x" title="Bounty multiplier: up with every bounty you claim, down with every one that gets away">🎯 ${fmtX(B.bountyX)}</span><span class="bties">${B.bounties.map(b => {
      const f = Math.max(0, (b.until - B.elapsed) / b.life);
      return `<span class="bty${f < 0.25 ? ' late' : ''}"><span class="bty-w">${b.word.split('').map(T).join('')}</span><b>×${b.val}</b><em style="--f:${f.toFixed(2)}"></em></span>`;
    }).join('') || '<span class="mp-s">Bounties on the way…</span>'}</span>`;
  } else if (v === 'puzzle') {
    const n = B.run.litWords, x = B.run.crossings, mc = B.run.maxCombo || 0, taken = B.bans ? B.bans.size : -1;
    html = `<span class="mp-k">Lit</span><b class="mp-n">${n}</b><span class="mp-s">word${n === 1 ? '' : 's'}</span><span class="mp-s">${x} crossing${x === 1 ? '' : 's'}</span>`
      + (B.bonusN ? `<span class="mp-s" title="Each bonus word multiplies your final score by 1.5, worked out at the end">bonus <b>×${fmtBX(B.bonusX())}</b> at the end</span>` : '')
      + `<span class="mp-s">best combo <b>${mc >= 2 ? '×' + +(1 + COMBO_X * (mc - 1)).toFixed(2) : '–'}</b></span>`
      + (taken >= 0 ? `<span class="mp-s mp-ban" title="Words scored by anyone in this battle. Anyone else who spells one scores it 10% less.">${taken} taken</span>` : '');
  } else if (v === 'chaos') {
    const c = live ? B.chaos : null;
    if (c) {
      const k = CHAOS[c.k], f = Math.max(0, (c.until - B.elapsed) / CHAOS_LEN);
      html = `<span class="ch-ic">${k.icon}</span><span class="ch-tx"><b><span>${esc(k.name)}${c.k === 'tilt' ? (c.dir < 0 ? ' ←' : ' →') : ''}</span><em>${Math.max(0, Math.ceil((c.until - B.elapsed) / 1000))}s</em></b><small>${esc(k.what)}</small></span><em class="ch-bar" style="--f:${f.toFixed(2)}"></em>`;
    } else {
      const k = CHAOS[B.chaosNext], left = B.chaosAt - B.elapsed;
      html = `<span class="mp-k">🌀 Next rule</span><span class="ch-next${left <= CHAOS_WARN ? ' soon' : ''}">${k ? `${k.icon} ${esc(k.name)}` : '?'}</span>${live ? `<span class="ch-t">${fmtTime(left)}</span>` : ''}`;
    }
  } else if (v === 'dig') {
    const R = B.run, left = live ? B.digNext() : 0, f = Math.max(0, Math.min(1, left / (B.digLen || DIG_RISE_MS)));
    html = `<span class="dg-ore" title="Ore you've dug up: gold ${DIG_ORE.gold}, gems ${DIG_ORE.gem}, and TNT that blasts the rock around it"><i class="og"></i><b>${R.oreGold || 0}</b><i class="om"></i><b>${R.oreGems || 0}</b><i class="ot"></i><b>${R.oreTnt || 0}</b></span>`
      + `<span class="mp-s dg-dep">depth <b>${B.digDepth}</b></span>`
      + (live ? `<span class="mp-next dg-next${left <= DIG_WARN ? ' soon' : ''}" title="The next layer of rock pushes up in">Rises <b>${fmtTime(left)}</b><em style="--f:${f.toFixed(2)}"></em></span>` : '');
  } else if (v === 'blitz') {
    const c = live ? B.clock : 0, fz = live && B.frozen > 0, cx = B.blitzX();
    const tx = c >= 10000 ? fmtTime(c) : (Math.ceil(c / 100) / 10).toFixed(1);
    const rt = B.blitzRate();
    html = `<span class="bz-clock${fz ? ' frz' : live && c <= BLITZ_WARN ? ' late' : ''}" title="The clock: every word adds time. It runs 10% faster every 30 seconds."><i></i><b>${tx}</b>${rt > 1 ? `<small>×${rt.toFixed(1)}</small>` : ''}</span>`
      + `<span class="bz-bar"><em style="--f:${Math.min(1, c / BLITZ_MAX).toFixed(3)}"></em></span>`
      + `<span class="bz-combo${B.combo ? ' on' : ''}" title="Score again within ${BLITZ_COMBO_MS / 1000}s to keep the combo going">combo <b>×${cx.toFixed(1)}</b><em style="--f:${(B.comboT / BLITZ_COMBO_MS).toFixed(2)}"></em></span>`;
  }
  const cls = 'mode-panel mp-' + v + (v === 'chaos' && live && B.chaos ? ' live' : '') + (v === 'blitz' && live ? (B.frozen > 0 ? ' frz' : B.clock <= BLITZ_WARN ? ' late' : '') : '');
  if (mpEl.className !== cls) mpEl.className = cls;
  if (mpEl._h !== html) { mpEl._h = html; mpEl.innerHTML = html; }
}
function setMini(el, p, used) {
  el.classList.toggle('used', !!used);
  if (!p) { el.innerHTML = ''; el.style.gridTemplateColumns = ''; return; }
  const w = Math.max(...p.b.map(o => o.x)) + 1;
  el.style.gridTemplateColumns = `repeat(${w}, max-content)`;
  el.innerHTML = p.b.map(o => `<i class="k-${p.type}${o.bomb ? ' orb o-bomb' : o.wild ? ' wild' : o.orb ? ` orb o-${o.orb}` : o.ice ? ' ice' : skinCls(o.ch)}${o.tm ? ' tmt' : ''}${o.crk ? ' crt cr0' : ''}${o.dead ? ' dead' : ''}" style="grid-column:${o.x + 1};grid-row:${o.y + 1}">${o.wild ? '★' : o.dead ? '' : o.ch}</i>`).join('');
}
const ICON = { h: '—', v: '↓', f: '━' };
function updatePanels() {
  if (!game || !game.me) return;
  const B = game.me;
  if (B.variant === 'puzzle') { setMini($('#hold'), B.holds[0]); setMini($('#hold2'), B.holds[1]); }
  else setMini($('#hold'), B.hold, !B.canHold);
  setMini($('#next0'), B.queue[0]);
  setMini($('#next1'), B.queue[1]);
  setText(byId('sScore'), B.score.toLocaleString());
  if (game.ch) { setText($('#sBestL'), 'To beat'); $('#sBest').textContent = game.ch.sc.toLocaleString(); $('#sBestW').classList.toggle('ahead', B.score > game.ch.sc); }
  else { setText($('#sBestL'), 'Best'); $('#sBest').textContent = Math.max(game.best || 0, B.score).toLocaleString(); $('#sBestW').classList.remove('ahead'); }
  $('#sWords').textContent = B.words;
  // Puzzle Box has no stacks: show what the score comes to with the bonus words' doubling instead.
  const pzB = B.variant === 'puzzle';
  setText(byId('sStackL'), pzB ? 'At the end' : 'Top stack');
  setText(byId('sStack'), pzB ? (B.bonusN ? `${B.total().toLocaleString()} (×${fmtBX(B.bonusX())})` : B.score.toLocaleString()) : B.topStack ? '×' + B.topStack : '–');
  const wp = $('#wotdPanel'), amnPh = B.variant === 'amnesia' && !game.tut;
  wp.hidden = !B.wotd && !amnPh;
  wp.classList.toggle('amn-ph', amnPh);
  if (amnPh) { const wt = $('#wotdTiles'); if (wt.dataset.w !== '·') { wt.innerHTML = '<i></i>'.repeat(6); wt.dataset.w = '·'; wt.style.setProperty('--wn', 6); } }
  if (B.wotd) {
    const pz = B.variant === 'puzzle';
    setText($('#wotdLbl'), pz ? `Bonus word ${B.bonusN + 1}` : '⭐ ' + wotdLabel());
    const html = B.wotd.split('').map(ch => `<i>${ch}</i>`).join(''), wt = $('#wotdTiles');
    if (wt.dataset.w !== B.wotd) { wt.innerHTML = html; wt.dataset.w = B.wotd; wt.style.setProperty('--wn', B.wotd.length); }
    wp.classList.toggle('hit', !pz && B.wotdHit);
    setText($('#wotdNote'), pz ? (B.bonusN ? `${B.bonusN} spelled · ×${fmtBX(B.bonusX())} at the end` : 'Spell it: ×1.5 at the end, +1 wildcard')
      : B.wotdHit ? '✓ Scored · final score ×2' : 'Spell it for ×2 final score');
  }
  const btn = $('#pwSlot'), pk = B.power;
  if (B.variant === 'puzzle') {
    // Puzzle Box: three wildcards to spend instead of power letters.
    btn.className = 'pw pw-wild' + (B.wilds > 0 ? ' ready' : '') + (btn.classList.contains('flashy') ? ' flashy' : '');
    btn.querySelector('.ic').textContent = '★';
    btn.querySelector('.tx').textContent = B.wilds > 0 ? `Wildcard: your piece becomes one ★ tile · ${B.wilds} left` : 'No wildcards left';
    btn.disabled = B.wilds <= 0 || B.phase === 'over';
  } else {
    btn.className = 'pw' + (pk ? ` ready o-${pk}` : '') + (btn.classList.contains('flashy') ? ' flashy' : '');
    btn.querySelector('.ic').textContent = pk ? ORB[pk].icon : '·';
    btn.querySelector('.tx').textContent = pk ? ORB[pk].what : game && game.variant === 'rot' ? 'Empty: score a rot tile' : 'Empty: score a glowing power letter';
    btn.disabled = !pk || B.phase === 'over';
  }
  const chip = $('#powChip');
  chip.hidden = !pk || B.phase === 'over';
  if (pk) { chip.className = 'powchip o-' + pk; chip.querySelector('.ic').textContent = ORB[pk].icon; }
  const nextAtk = ATTACKS[B.attackIdx % ATTACKS.length];
  document.querySelectorAll('#atkCycle span').forEach(s => s.classList.toggle('on', s.dataset.k === nextAtk));
  $('#hzCycle').style.visibility = !B.hazards && !game.tut ? 'hidden' : '';
  if (!B.hazards && !game.tut) { const hl = $('#hzLine'); setText(hl, game.variant === 'puzzle' ? 'None in Puzzle Box' : versusMode() ? 'Only from other players' : game.variant === 'dig' ? 'None: the rock rises instead' : game.variant === 'blitz' ? 'None: beat the clock instead' : game.variant === 'amnesia' ? 'None: the Jelly is the danger' : 'Off'); hl.classList.remove('soon'); }
  if (!B.hazards && game.tut) { const hl = $('#hzLine'); setText(hl, B.incoming.length ? 'Sent by the lesson' : 'Off in the tutorial'); hl.classList.remove('soon'); }
  if (B.hazards) {
    const left = B.hazardIn(), hl = $('#hzLine');
    const T = B.hzTiers(), lv = B.hazardLevel(), tier = T[lv], nextT = T[lv + 1];
    const when = nextT ? `harder at ${nextT.from * B.hzScale()}` : 'max';
    hl.innerHTML = `Hazard in <b>${left}</b> block${left === 1 ? '' : 's'}<br><span class="hz-lv">Level ${lv + 1} · every ${tier.every} · ${tier.stones} stone${tier.stones > 1 ? 's' : ''} · ${when}</span>`;
    hl.classList.toggle('soon', left <= 2);
    document.querySelectorAll('#hzCycle span').forEach(sp => sp.classList.toggle('on', sp.dataset.k === B.hazardNext()));
  }
  renderIncoming();
  const lg = $('#log');
  lg.innerHTML = B.log.length
    ? B.log.map(e => `<div class="e ${e.kind}"><i>${ICON[e.kind]}</i><b>${e.word}</b><span>${e.mult ? '×' + e.mult + ' ' : ''}+${e.pts}</span></div>`).join('')
    : B.variant === 'puzzle' ? `<p class="empty">No words yet. Line up three or more letters across or down to light a word.${B.grid.some(r => r.some(c => c && c.rock)) ? ' A word built against a stone scores +50%.' : ''}</p>`
    : '<p class="empty">No words yet. Line up three or more letters across to bank a word.</p>';
  lg.scrollTop = lg.scrollHeight;
}
// Battles: incoming attacks as a queue board. Eight fixed slots fill in the order attacks will land, each with a ring
// that closes as it nears your board; under them, what's already on you (stones on your next drop, a speed-up, a
// stretched piece). Drawn each frame for the rings; rebuilt only when the queue changes.
const HQ_SVG = {
  stones: '<rect x="1.5" y="1.5" width="5.8" height="5.8" rx="1.2"/><rect x="8.7" y="1.5" width="5.8" height="5.8" rx="1.2"/><rect x="1.5" y="8.7" width="5.8" height="5.8" rx="1.2"/><rect x="8.7" y="8.7" width="5.8" height="5.8" rx="1.2"/>',
  stretch: '<rect x="1" y="5.5" width="4.2" height="5" rx="1"/><rect x="5.9" y="5.5" width="4.2" height="5" rx="1"/><rect x="10.8" y="5.5" width="4.2" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="1.6 1.2"/>',
  speed: '<path d="M9.6 .8 2.8 9h4.3l-1.2 6.2L13.2 7H8.9z"/>',
};
const HQ_RING = '<svg class="hq-r" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" pathLength="100"/><circle class="fg" cx="18" cy="18" r="15.5" pathLength="100"/></svg>';
const hqIcon = k => `<svg class="hq-ic" viewBox="0 0 16 16" aria-hidden="true">${HQ_SVG[k] || ''}</svg>`;
const HQ_SLOTS = 8;
const HQ_NEAR = 3;   // solo: blocks away a coming hazard first shows on the board
let hqSig = '';
// Battles always; solo whenever its hazards are on (not in the tutorial, which keeps its own words).
function hqOn() { return !!game && !!game.me && ((versusMode() && game.variant !== 'puzzle') || (!!game.me.hazards && !game.tut)); }
// Solo: the hazards still to come on the block beat, in the order and size they'll arrive (see Board.hazard).
function hqPlan(B, n) {
  const out = [], T = B.hzTiers(), sc = B.hzScale();
  let at = B.hazardAt, idx = B.hazardIdx;
  for (let j = 0; j < n; j++) {
    const lv = hazardTier(Math.floor(at / sc)), k = ATTACKS[idx % ATTACKS.length];
    out.push({ kind: k, n: k === 'stones' ? T[lv].stones : 1, left: Math.max(1, at - B.dropped) });
    idx++; at += T[lv].every;
  }
  return out;
}
function hqTick() {
  const panel = $('.hz-panel');
  if (!panel || !panel.classList.contains('q') || !game || !game.me) return;
  const B = game.me, live = B.phase !== 'over' && !game.over, inc = live ? B.incoming : [];
  const rush = live ? (B.rush > 0 ? B.rush : B.rushSoft) : 0, st = live ? B.queue.find(p => p.stretched) : null, pend = live ? B.pending.stones : 0;
  // Solo: after what's already on its way, a hazard still to come on the block beat shows up once it's
  // HQ_NEAR blocks away or closer (any further ahead was too much to look at).
  const solo = !!B.hazards, plan = solo && live ? hqPlan(B, Math.max(0, HQ_SLOTS - inc.length)).filter(pl => pl.left <= HQ_NEAR) : [];
  const sig = inc.map(it => it.kind + it.n).join(',') + '|' + pend + '|' + (rush > 0) + '|' + (st ? (st.cracked ? 'c' : 's') : '')
    + (solo ? `|${B.dropped},${B.hazardAt},${B.hazardIdx},${B.hzLevel}` : '');
  const grid = byId('hqGrid'), fx = byId('hqFx');
  if (sig !== hqSig) {
    hqSig = sig;
    const T = solo ? B.hzTiers() : null, gap = solo ? T[B.hazardLevel()].every : 1;
    grid.innerHTML = Array.from({ length: HQ_SLOTS }, (_, i) => { const it = inc[i];
      if (it) return `<i class="hq-s on o-${it.kind}${i === 0 ? ' head' : ''}" title="${esc(attackLabel(it.kind, it.n, B.attacks && B.elapsed < SOFT_MS))}">${HQ_RING}${hqIcon(it.kind)}${it.kind === 'stones' ? `<b class="hq-n">${it.n}</b>` : ''}<small class="hq-t"></small></i>`;
      const j = i - inc.length, pl = plan[j];
      if (!pl) return '<i class="hq-s"></i>';
      // A planned hazard: its ring closes block by block as it comes due.
      const k = Math.max(0, Math.min(1, 1 - pl.left / (HQ_NEAR + 1)));
      return `<i class="hq-s on plan o-${pl.kind}${!inc.length && j === 0 ? ' head' : ''}${pl.left <= 2 ? ' near' : ''}" title="${esc(`${attackLabel(pl.kind, pl.n)} in ${pl.left} block${pl.left > 1 ? 's' : ''}`)}">${HQ_RING.replace('class="fg"', `class="fg" style="stroke-dashoffset:${(100 * (1 - k)).toFixed(1)}"`)}${hqIcon(pl.kind)}${pl.kind === 'stones' ? `<b class="hq-n">${pl.n}</b>` : ''}<small class="hq-t">${pl.left} blk</small></i>`;
    }).join('');
    fx.innerHTML = `<span class="hq-e o-stones${pend ? ' on' : ''}" title="Stones that land after your next drop">${hqIcon('stones')}<small>${pend ? pend + (pend > 1 ? ' stones' : ' stone') : 'Stones'}</small></span>`
      + `<span class="hq-e o-speed${rush > 0 ? ' on' : ''}" title="Faster drops on you now"><span class="hq-ew">${HQ_RING}${hqIcon('speed')}</span><small class="hq-es">${rush > 0 ? '' : 'Speed'}</small></span>`
      + `<span class="hq-e o-stretch${st ? ' on' : ''}" title="A stretched piece is in your queue">${hqIcon('stretch')}<small>${st && st.cracked ? 'Cracked' : 'Stretch'}</small></span>`;
    if (solo) {
      const lv = B.hazardLevel(), nx = T[lv + 1];
      setText(byId('hqN'), `Level ${lv + 1}`);
      setText(byId('hqTip'), inc.length || pend ? 'Score a word to block' : `Every ${gap} blocks · ${nx ? `harder at ${nx.from * B.hzScale()}` : 'top level'}`);
    } else {
      setText(byId('hqN'), `${inc.length} / ${HQ_SLOTS}`);
      setText(byId('hqTip'), inc.length || pend ? 'Score a word to block' : 'Nothing incoming');
    }
    byId('hqTip').classList.toggle('warn', !!(inc.length || pend));
  }
  // The rings: each closes as its attack nears your board.
  let eta = 0;
  grid.querySelectorAll('.hq-s.on:not(.plan)').forEach((el, i) => { const it = inc[i]; if (!it) return;
    eta += it.t;
    const k = Math.max(0, Math.min(1, 1 - eta / (it.eta0 || eta || 1)));
    el.querySelector('.fg').style.strokeDashoffset = (100 * (1 - k)).toFixed(1);
    setText(el.querySelector('.hq-t'), `${Math.max(0.1, eta / 1000).toFixed(eta < 1000 ? 1 : 0)}s`);
    el.classList.toggle('hot', eta < 1000);
  });
  const ew = fx.querySelector('.hq-e.o-speed .fg');
  if (ew) ew.style.strokeDashoffset = rush > 0 ? (100 * (1 - Math.min(1, rush / (B.rush > 0 ? RUSH_MS : SOFT_RUSH_MS)))).toFixed(1) : '100';
  if (rush > 0) setText(fx.querySelector('.hq-es'), `${Math.ceil(rush / 1000)}s left`);
}
function renderIncoming() {
  { const panel = $('.hz-panel'), q = hqOn(); if (panel && panel.classList.contains('q') !== q) { panel.classList.toggle('q', q); hqSig = ''; } if (q) hqTick(); }
  const B = game.me, inc = [];
  let eta = 0;
  if (B.phase !== 'over') for (const it of B.incoming) { eta += it.t; inc.push(`${ORB[it.kind].icon} ${attackLabel(it.kind, it.n, B.attacks && B.elapsed < SOFT_MS)} in ${Math.max(1, Math.ceil(eta / 1000))}s`); }
  if (B.pending.stones) inc.push(`▦ ${B.pending.stones} stone${B.pending.stones > 1 ? 's' : ''} land after your next drop`);
  if (B.queue.some(p => p.stretched)) inc.push(B.queue.some(p => p.cracked) ? '⇲ A stretched piece is coming (its extra letter is cracked)' : '⇲ A stretched piece is coming');
  if (B.rush > 0) inc.push(`⚡ Sped up for ${Math.ceil(B.rush / 1000)}s`);
  else if (B.rushSoft > 0) inc.push(`⚡ Sped up a little for ${Math.ceil(B.rushSoft / 1000)}s`);
  if (B.phase === 'over') inc.length = 0;
  else if (B.incoming.length || B.pending.stones) inc.push('score a word to block');
  const t = inc.join(' · '), el = byId('incoming');
  if (el.textContent !== t) el.textContent = t;
  // Phones: the same warning, short enough for the hazard panel.
  const sh = [];
  if (B.phase !== 'over') {
    let e2 = 0;
    for (const it of B.incoming) { e2 += it.t; sh.push(`${ORB[it.kind].icon} ${it.kind === 'stones' ? it.n + ' ' : ''}in ${Math.max(1, Math.ceil(e2 / 1000))}s`); }
    if (B.pending.stones) sh.push(`▦ ${B.pending.stones} next drop`);
    if (B.queue.some(p => p.stretched)) sh.push('⇲ stretched next');
    if (B.rush > 0 || B.rushSoft > 0) sh.push(`⚡ ${Math.ceil((B.rush || B.rushSoft) / 1000)}s`);
  }
  const ts = sh.join(' · '), es = byId('incS');
  if (es && es.textContent !== ts) es.textContent = ts;
}
const meterEl = $('#meter');
// Where the well sits, read by frame() before anything writes to the page, while the layout is still clean.
// (Reading it here, after render's writes, made the browser lay the page out a second time every frame.)
let meterGeo = null;
function measureMeter() { const wr = well.getBoundingClientRect(), op = meterEl.offsetParent; meterGeo = { wr, pr: op ? op.getBoundingClientRect() : wr }; }
function renderMeter(B) {
  const segs = [];
  if (!document.body.classList.contains('spectating') && B.phase !== 'over') for (const it of B.incoming) {
    const hot = it.t < 1000 ? ' hot' : '';
    if (it.kind === 'stones') for (let i = 0; i < it.n; i++) segs.push(`<i class="m-stones${hot}"></i>`);
    else segs.push(`<i class="m-${it.kind} big${hot}" data-i="${ORB[it.kind].icon}"></i>`);
  }
  if (B.phase !== 'over') for (let i = 0; i < B.pending.stones; i++) segs.push('<i class="m-stones now"></i>');
  const html = segs.join('');
  if (meterEl.dataset.h !== html) { meterEl.dataset.h = html; meterEl.innerHTML = html; }
  if (!meterGeo) measureMeter();
  const { wr, pr } = meterGeo;
  const top = Math.round(wr.bottom - pr.top - 8) + 'px', left = Math.round(wr.left - pr.left - 18) + 'px';
  if (meterEl.style.top !== top) meterEl.style.top = top;
  if (meterEl.style.left !== left) meterEl.style.left = left;
  const chip = byId('powChip'), cl = Math.round(wr.right - pr.left + 8) + 'px', ct = Math.round(wr.top - pr.top + 8) + 'px';
  if (chip.style.left !== cl) chip.style.left = cl;
  if (chip.style.top !== ct) chip.style.top = ct;
}
function setLayout() {
  const versus = versusMode();
  document.body.classList.toggle('solo', !versus);
  document.body.classList.toggle('versus', versus);
  document.body.classList.remove('finale', 'spectating', 'winter', 'summer', 'hot', 'vs-side');
  byId('oppPanel').classList.remove('emoting');
  sideSig = ''; vsTickAt = 0; syncTgtUi();
  document.body.classList.toggle('rot', game.variant === 'rot');
  document.body.dataset.v = game.variant;
  document.body.dataset.chaos = '';
  wellBox.classList.remove('pz-late', 'bz-frozen', 'bz-late', 'dig-warn', 'dig-shake');
  document.body.classList.toggle('has-mp', ['amnesia', 'bounty', 'puzzle', 'chaos', 'dig', 'blitz'].includes(game.variant) && !game.tut);
  $('#sTimeLbl').textContent = versus ? 'Round' : game.me && game.me.variant === 'blitz' ? 'Clock' : game.me && game.me.timeLimit ? 'Left' : 'Time';
  $('#modePill').textContent = game.rk ? 'Ranked' : game.mode === 'daily' ? 'Daily ' + game.day : game.mode === 'practice' ? 'Practice'
    : game.mode === 'bot' ? `${game.royale ? 'Battle of ' + (game.bots.length + 1) : 'Vs bot'} · ${BOT_LEVELS[botLevel].label}` : 'Online · ' + net.code.toUpperCase();
  if (modeTag(game.variant)) $('#modePill').textContent += ' · ' + modeTag(game.variant);
  $('#btnPause').hidden = game.mode === 'online' || !!game.rk;
  $('#app').classList.toggle('online', game.mode === 'online');
  $('#scoreCard')._s = 0;
  syncKeyHints();
}
// Key hints on the game screen follow the player's own keybinds.
function syncKeyHints() {
  try {
    for (const el of document.querySelectorAll('[data-key]')) {
      const ks = Object.keys(KEYMAP).filter(x => KEYMAP[x] === el.dataset.key), k = ks.find(x => /^[a-z]$/.test(x)) || ks[0];
      if (k) setText(el, keyName(k));
    }
  } catch (e) { /* keybinds not loaded yet */ }
}

/* Opponent mini boards */
function miniBoard() {
  const mw = document.createElement('div'); mw.className = 'mw';
  const cells = [];
  for (let i = 0; i < ROWS * COLS; i++) { const c = document.createElement('i'); mw.appendChild(c); cells.push(c); }
  return { el: mw, cells, last: '' };
}
function drawMini(m, str) {
  if (typeof str !== 'string') str = '';
  str = str.slice(0, ROWS * COLS).padEnd(ROWS * COLS, '.');
  if (m.last === str) return;
  m.last = str;
  for (let i = 0; i < m.cells.length; i++) {
    const ch = str[i], el = m.cells[i];
    let cls = '', t = '';
    if (ch === '#') cls = 's';
    else if (/[a-z]/.test(ch)) { cls = 'l'; t = ch; }
    else if (/[A-Z]/.test(ch)) { cls = 'b'; t = ch; }
    if (el.className !== cls) el.className = cls;
    if (el.textContent !== t) el.textContent = t;
  }
}
// A mini board's stack height, counted up from the bottom to the first empty row (so the falling piece doesn't count).
const heightOf = str => { let h = 0; for (let y = ROWS - 1; y >= 0 && /[^.]/.test(str.slice(y * COLS, y * COLS + COLS)); y--) h = ROWS - y; return h; };
let oppViews = new Map();
// Drawn icons for battles: the target modes, your target and anyone aiming at you, knockout badges, hiding emotes.
const TG_SVG = {
  leader: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 12.2l1-7.8 3.6 3.1L8 2.4l1.9 5.1 3.6-3.1 1 7.8z" fill="currentColor"/><rect x="1.5" y="13.2" width="13" height="1.7" rx=".6" fill="currentColor"/></svg>',
  attackers: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.4 2.4L2 6.8l4.4 4.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.6 6.8H10a3.9 3.9 0 0 1 0 7.8H7.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  kos: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="12" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.7 2.3L6.4 6.6l3.1 1.8-2.3 5.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  random: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.8" y="1.8" width="12.4" height="12.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="5.3" cy="5.3" r="1.25" fill="currentColor"/><circle cx="10.7" cy="10.7" r="1.25" fill="currentColor"/><circle cx="8" cy="8" r="1.25" fill="currentColor"/><circle cx="10.7" cy="5.3" r="1.25" fill="currentColor"/><circle cx="5.3" cy="10.7" r="1.25" fill="currentColor"/></svg>',
};
const MK_TGT = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.1" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="8" cy="8" r="1.7" fill="currentColor"/><path d="M8 .6v3M8 12.4v3M.6 8h3M12.4 8h3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
const MK_ON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.8 3.4L7.6 8l-5.8 4.6zM8.4 3.4L14.2 8l-5.8 4.6z" fill="currentColor"/></svg>';
const KO_SVG = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 .5l1.35 2.75 3.05.45-2.2 2.15.5 3.05L5 7.45 2.3 8.9l.5-3.05L.6 3.7l3.05-.45z" fill="currentColor"/></svg>';
const MUTE_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v7.6H7.2L3.6 13.8v-3.2H2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path class="sl" d="M2.2 1.6l11.6 12.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const CHAT_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2.6h12v8.2H7.4l-3.8 3.2v-3.2H2z" fill="currentColor"/></svg>';
const koPips = n => !n ? '' : n <= 3 ? KO_SVG.repeat(n) : `${KO_SVG}<b>${n}</b>`;
function oppCard(id, name) {
  const wrap = document.createElement('div'); wrap.className = 'opp';
  const m = miniBoard(), ob = document.createElement('div'); ob.className = 'ob';
  ob.innerHTML = `<i class="mk mk-tgt" title="Your attacks go here">${MK_TGT}</i><i class="mk mk-on" title="Aiming at you">${MK_ON}</i>`;
  ob.prepend(m.el);
  const meta = document.createElement('div'); meta.className = 'meta';
  meta.innerHTML = '<div class="nm"></div><div class="sc">0</div><div class="kos"></div><div class="st">Playing</div><div class="ev"></div>';
  meta.querySelector('.nm').textContent = name;
  const bub = document.createElement('div'); bub.className = 'emo-bub';
  wrap.append(ob, meta, bub);
  wrap.onclick = () => oppClick(id);
  const v = { wrap, m, nm: meta.querySelector('.nm'), sc: meta.querySelector('.sc'), st: meta.querySelector('.st'), ev: meta.querySelector('.ev'), kos: meta.querySelector('.kos'), bub, koN: -1, flags: '' };
  oppViews.set(id, v);
  return v;
}
function buildOpps() {
  oppViews = new Map();
  $('#opps').innerHTML = '';
  for (const id of ['oppL', 'oppR']) byId(id).firstElementChild.innerHTML = '';
  $('#oppTitle').textContent = '';
  sideSig = ''; tgLineKey = '';
}
// Wide screens: everyone else's boards line both sides of yours (Tetris 99 style), as big as the space allows.
const SIDE_MQ = matchMedia('(min-width:1240px) and (min-height:600px) and (pointer:fine)');
let sideSig = '';
// The biggest cell size that fits n boards (with their name lines) in a W×H column, and how many across.
function sideFit(n, W, H) {
  let best = { cols: 1, cell: 3 };
  const maxCell = n === 1 ? 26 : 22;
  for (let cols = 1; cols <= n; cols++) {
    const rows = Math.ceil(n / cols);
    const cw = (W - (cols - 1) * 10) / cols - 14, chh = (H - (rows - 1) * 10) / rows - 40;
    const cell = Math.floor(Math.min((cw - 8 - (COLS - 1)) / COLS, (chh - 8 - (ROWS - 1)) / ROWS, maxCell));
    if (cell > best.cell) best = { cols, cell };
  }
  return best;
}
function layoutSides(list) {
  const on = versusMode() && !game.tut && SIDE_MQ.matches && list.length > 0;
  if (document.body.classList.contains('vs-side') !== on) document.body.classList.toggle('vs-side', on);
  const box = $('#opps'), ids = list.map(p => p.id).join(',');
  const sig = on ? `${ids}|${innerWidth}x${innerHeight}|${COLS}x${ROWS}` : 'off|' + ids;
  if (sig === sideSig) return;
  sideSig = sig;
  if (!on) { for (const p of list) { const v = oppViews.get(p.id); if (v && v.wrap.parentNode !== box) box.appendChild(v.wrap); } return; }
  // One opponent sits on the right; otherwise the first half on the left, the rest on the right.
  const nL = list.length === 1 ? 0 : Math.ceil(list.length / 2);
  const sides = [[byId('oppL'), list.slice(0, nL)], [byId('oppR'), list.slice(nL)]];
  for (const [el, part] of sides) for (const p of part) { const v = oppViews.get(p.id); if (v) el.firstElementChild.appendChild(v.wrap); }
  for (const [el, part] of sides) {
    const r = el.getBoundingClientRect(), f = sideFit(Math.max(1, part.length), r.width, r.height);
    el.style.setProperty('--mc', f.cell + 'px'); el.style.setProperty('--sc', f.cols);
    el.classList.toggle('os-tiny', f.cell < 9); el.classList.toggle('os-big', f.cell >= 15);
  }
}
if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(() => { sideSig = ''; }); ro.observe(byId('oppL')); ro.observe(byId('oppR')); }
function renderOpps(specId) {
  const box = $('#opps'), all = battlers(), list = all.filter(p => p.kind !== 'me');
  box.classList.toggle('many', list.length > 2); box.classList.toggle('lots', list.length > 8);
  const ids = new Set(list.map(p => p.id));
  for (const [id, v] of oppViews) if (!ids.has(id)) { v.wrap.remove(); oppViews.delete(id); sideSig = ''; }
  const emptyEl = box.querySelector('.empty');
  if (!list.length) { if (!emptyEl) box.innerHTML = '<p class="empty">Waiting for the other players…</p>'; }
  else if (emptyEl) emptyEl.remove();
  for (const p of list) if (!oppViews.has(p.id)) { box.appendChild(oppCard(p.id, p.name).wrap); sideSig = ''; }
  layoutSides(list);
  const vs = vsState(), atk = game.me.phase !== 'over' && !game.over && game.variant !== 'puzzle';
  for (const p of list) {
    const v = oppViews.get(p.id);
    if (!p.alive && !game.outAt[p.id] && !game.over) game.outAt[p.id] = performance.now();
    drawMini(v.m, p.str);
    setText(v.nm, p.name);
    setText(v.sc, p.score.toLocaleString());
    setText(v.st, !p.alive ? 'Out' : game.over ? 'Finished' : 'Playing');
    const f = [p.alive, p.alive && game.variant !== 'puzzle' && heightOf(p.str || '') >= ROWS - 3, p.id === specId, atk && p.alive && p.id === vs.tgt, atk && p.alive && p.tg === 'me', atk && p.id === vs.me.lock].map(Number).join('');
    if (v.flags !== f) {
      v.flags = f;
      v.st.classList.toggle('out', !p.alive); v.wrap.classList.toggle('out', !p.alive); v.m.el.classList.toggle('out', !p.alive);
      v.m.el.classList.toggle('danger', f[1] === '1');
      v.wrap.classList.toggle('spec', f[2] === '1');
      v.wrap.classList.toggle('tgt', f[3] === '1');
      v.wrap.classList.toggle('onme', f[4] === '1');
      v.wrap.classList.toggle('lock', f[5] === '1');
    }
    const ko = vs.ko[p.id] || 0;
    if (v.koN !== ko) { v.koN = ko; v.kos.innerHTML = koPips(ko); v.kos.title = ko ? `${ko} knockout${ko > 1 ? 's' : ''}` : ''; }
    if (p.bot) setText(v.ev, p.bot.board.lastEvent || '');
  }
  const alive = list.filter(p => p.alive).length + (game.me.phase !== 'over' ? 1 : 0);
  setText($('#oppTitle'), `${alive}/${list.length + 1} left` + (game.mode === 'online' && net.code ? ' · ' + net.code.toUpperCase() : ''));
  renderTgLine(all, list);
}
// The line under the target buttons: who you're aiming at, how many are aiming at you, and your knockouts.
let tgLineKey = '';
function renderTgLine(all, list) {
  const vs = vsState(), el = byId('tgLine');
  const t = vs.tgt ? all.find(p => p.id === vs.tgt) : null, on = list.filter(p => p.alive && p.tg === 'me').length, ko = vs.ko.me || 0, out = game.me.phase === 'over';
  const key = `${t ? t.name : ''}|${vs.me.lock ? 1 : 0}|${on}|${ko}|${out}|${game.over}`;
  if (key === tgLineKey) return;
  tgLineKey = key;
  el.innerHTML = out || game.over ? (ko ? `<span class="kon">${KO_SVG} ${ko} KO</span>` : '') + (out && !game.over ? `${ko ? ' · ' : ''}You’re out · click a board to watch` : '')
    : `${t ? `Aiming at <b>${esc(t.name)}</b>${vs.me.lock ? ' (locked)' : ''}` : 'No one to aim at'}${on ? ` · <span class="onme">${on} aiming at you</span>` : ''}${ko ? ` · <span class="kon">${KO_SVG} ${ko} KO</span>` : ''}`;
}
function syncTgtUi() {
  for (const b of document.querySelectorAll('#tgModes [data-tg]')) b.setAttribute('aria-pressed', String(b.dataset.tg === tgtMode));
  setText(byId('tgCycle').querySelector('span'), TGT[tgtMode].name);
  byId('emoMute').setAttribute('aria-pressed', String(!settings.emotes));
  byId('emoMute').title = settings.emotes ? 'Hide other players’ emotes' : 'Show other players’ emotes';
  tgLineKey = '';
}
// The battle buttons: target modes and emotes beside the board (desktop), or in the opponents strip (phones).
(function initVsUi() {
  const modes = byId('tgModes');
  modes.innerHTML = TGT_MODES.map(m => `<button type="button" data-tg="${m}" aria-pressed="${m === tgtMode}" title="${TGT[m].name}: ${TGT[m].what}">${TG_SVG[m]}<span>${TGT[m].name}</span></button>`).join('');
  modes.onclick = e => { const b = e.target.closest('[data-tg]'); if (b) setTgt(b.dataset.tg); };
  const emos = EMOTES.map((e, i) => `<button type="button" class="e-${e.id}" data-emo="${e.id}" title="${e.t} (key ${EMO_KEYS[i]})">${emoIcon(e.id)}<span>${e.t}</span></button>`).join('');
  byId('emoBar').innerHTML = emos; byId('emoStrip').innerHTML = emos;
  const pick = e => { const b = e.target.closest('[data-emo]'); if (b) { sendEmote(b.dataset.emo); byId('oppPanel').classList.remove('emoting'); } };
  byId('emoBar').onclick = pick; byId('emoStrip').onclick = pick;
  byId('emoMute').innerHTML = MUTE_SVG;
  byId('emoMute').onclick = () => { settings.emotes = !settings.emotes; saveSettings(); syncTgtUi(); toast(settings.emotes ? 'Emotes from other players are on' : 'Emotes from other players are hidden', 'o'); };
  byId('tgCycle').innerHTML = `${MK_TGT}<span>${TGT[tgtMode].name}</span>`;
  byId('tgCycle').onclick = () => cycleTgt();
  byId('emoOpen').innerHTML = CHAT_SVG;
  byId('emoOpen').onclick = () => byId('oppPanel').classList.toggle('emoting');
})();
// Attacks fly: a spark from the sender's board to the target's, then the target flashes.
const atkLayer = document.createElement('div'); atkLayer.className = 'atk-fx'; atkLayer.setAttribute('aria-hidden', 'true'); document.body.appendChild(atkLayer);
function fxPoint(id) {
  let el = id === 'me' ? wellBox : (oppViews.get(id) || {}).wrap;
  if (!el || !el.isConnected) return null;
  if (id !== 'me') { const mw = el.querySelector('.mw'); if (mw && mw.getClientRects().length) el = mw; }
  const r = el.getBoundingClientRect();
  return r.width ? { x: r.left + r.width / 2, y: r.top + r.height * (id === 'me' ? 0.3 : 0.45) } : null;
}
function atkFx(from, to, k) {
  if (!versusMode() || fxCalm() || document.hidden || atkLayer.childElementCount > 10) return;
  const a = fxPoint(from), b = fxPoint(to);
  if (!a || !b) return;
  const el = document.createElement('i'); el.className = 'o-' + k; atkLayer.appendChild(el);
  const dx = b.x - a.x, dy = b.y - a.y, lift = -Math.min(110, Math.hypot(dx, dy) * 0.22);
  const an = el.animate([
    { transform: `translate(${a.x}px,${a.y}px) scale(.35)`, opacity: 0 },
    { transform: `translate(${a.x + dx * 0.5}px,${a.y + dy * 0.5 + lift}px) scale(1.1)`, opacity: 1, offset: 0.45 },
    { transform: `translate(${b.x}px,${b.y}px) scale(.7)`, opacity: 0.95 },
  ], { duration: 520 + Math.min(260, Math.hypot(dx, dy) * 0.25), easing: 'cubic-bezier(.35,.1,.3,1)' });
  an.onfinish = () => { el.remove(); hitFlash(to); };
  an.oncancel = () => el.remove();
}
// Your attack: a comet from the power letter you scored (or your board) arcs to your target, sinks into their
// box, and the box jerks and flashes red.
function cellPoint(x, y) {
  const el = x != null && y != null ? cellEls[y * COLS + x] : null;
  if (!el || !el.isConnected) return null;
  const r = el.getBoundingClientRect();
  return r.width ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null;
}
function atkSend(to, k, x, y) {
  if (!versusMode() || fxCalm() || document.hidden || atkLayer.childElementCount > 40) return;
  const a = cellPoint(x, y) || fxPoint('me'), b = fxPoint(to);
  if (!a || !b) return;
  const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy), N = 16;
  const cx = a.x + dx * 0.5, cy = Math.min(a.y, b.y) - Math.min(170, 60 + dist * 0.25);
  const pts = Array.from({ length: N + 1 }, (_, i) => { const t = i / N, u = 1 - t; return [u * u * a.x + 2 * u * t * cx + t * t * b.x, u * u * a.y + 2 * u * t * cy + t * t * b.y]; });
  const dur = 640 + Math.min(320, dist * 0.3), ease = 'cubic-bezier(.5,0,.3,1)';
  const fly = (cls, s0, s1, delay, op) => { const el = document.createElement('i'); el.className = cls + ' o-' + k; atkLayer.appendChild(el);
    const an = el.animate(pts.map(([px, py], i) => ({ transform: `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) scale(${(s0 + (s1 - s0) * i / N).toFixed(2)})`, opacity: i === 0 ? 0 : i === N ? op * 0.6 : op })),
      { duration: dur, delay, easing: ease, fill: 'backwards' });
    an.oncancel = () => el.remove(); return [el, an]; };
  const trail = [1, 2, 3, 4, 5, 6, 7].map(j => fly('ak-t', 1 - j * 0.09, 0.62 - j * 0.05, j * 26, 0.8 - j * 0.09));
  trail.forEach(([el, an]) => { an.onfinish = () => el.remove(); });
  const [head, an] = fly('ak-h', 1, 0.8, 0, 1);
  an.onfinish = () => {
    head.remove();
    // Swallowed: a ring closes in on the box, then the hit lands.
    const ring = document.createElement('i'); ring.className = 'ak-r o-' + k; atkLayer.appendChild(ring);
    const at = `translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px)`;
    const rn = ring.animate([{ transform: at + ' scale(2.4)', opacity: 0 }, { transform: at + ' scale(1.2)', opacity: 0.95, offset: 0.4 }, { transform: at + ' scale(.1)', opacity: 0 }], { duration: 300, easing: 'ease-in' });
    rn.onfinish = rn.oncancel = () => ring.remove();
    setTimeout(() => hitBig(to), 170);
  };
}
function hitBig(id) {
  const el = (oppViews.get(id) || {}).wrap;
  if (!el || !el.isConnected) return;
  el.classList.remove('hitbig'); void el.offsetWidth; el.classList.add('hitbig');
  clearTimeout(el._bigT); el._bigT = setTimeout(() => el.classList.remove('hitbig'), 620);
}
function hitFlash(id) {
  const el = id === 'me' ? wellBox : (oppViews.get(id) || {}).wrap;
  if (!el) return;
  el.classList.remove('hitfx'); void el.offsetWidth; el.classList.add('hitfx');
  clearTimeout(el._hitT); el._hitT = setTimeout(() => el.classList.remove('hitfx'), 480);
}

// Stones arrive by lightning: a bolt per stone, one after another, then sparks.
const ZAP_MS = 750, ZAP_GAP = 110;
function zapStones(cells) {
  const B = game && game.me;
  if (!B || !cells.length) return;
  const t0 = performance.now();
  B.zap = new Map(cells.map(([x, y], i) => [x + ',' + y, t0 + i * ZAP_GAP]));
  cells.forEach(([x, y], i) => setTimeout(() => { if (game && game.me === B) drawBolt(x, y); }, i * ZAP_GAP));
  setTimeout(() => { if (B.zap && performance.now() > t0 + cells.length * ZAP_GAP + ZAP_MS) B.zap = null; }, cells.length * ZAP_GAP + ZAP_MS + 50);
}
function jagged(x0, y0, x1, y1, steps, wiggle) {
  const pts = [[x0, y0]];
  for (let i = 1; i < steps; i++) {
    const f = i / steps, w = wiggle * (1 - f * 0.6);
    pts.push([x0 + (x1 - x0) * f + (Math.random() * 2 - 1) * w, y0 + (y1 - y0) * f + (Math.random() - 0.5) * w * 0.4]);
  }
  pts.push([x1, y1]);
  return pts;
}
const ptsD = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
function drawBolt(x, y) {
  const box = $('#bolts'), el = cellEls[y * COLS + x];
  if (!box || !el || document.body.classList.contains('spectating')) return;
  const pr = box.getBoundingClientRect(), cr = el.getBoundingClientRect(), wr = well.getBoundingClientRect();
  const cx = cr.left + cr.width / 2 - pr.left, cy = cr.top + cr.height / 2 - pr.top, cell = cr.width;
  const sx = cx + (Math.random() * 2 - 1) * cell * 1.2, sy = wr.top - pr.top - cell * 0.6;
  const main = jagged(sx, sy, cx, cy, 9 + Math.floor((cy - sy) / (cell * 1.6)), cell * 0.55);
  const paths = [{ d: ptsD(main), br: false }];
  for (let b = 0; b < 2; b++) {
    const k = 2 + Math.floor(Math.random() * (main.length - 4)), [bx, by] = main[k];
    const ex = bx + (Math.random() < 0.5 ? -1 : 1) * cell * (0.8 + Math.random()), ey = by + cell * (0.8 + Math.random() * 1.2);
    paths.push({ d: ptsD(jagged(bx, by, ex, ey, 4, cell * 0.35)), br: true });
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.innerHTML = paths.map(p => ['glow', 'mid', 'core'].map(c => `<path class="${c}${p.br ? ' br' : ''}" d="${p.d}"/>`).join('')).join('');
  const ring = document.createElement('i'); ring.className = 'ring'; ring.style.left = cx + 'px'; ring.style.top = cy + 'px';
  const bits = [svg, ring];
  for (let i = 0; i < 9; i++) {
    const sp = document.createElement('i'); sp.className = 'spark';
    sp.style.left = cx + 'px'; sp.style.top = cy + 'px';
    sp.style.setProperty('--a', (i * 40 + Math.random() * 25) + 'deg');
    sp.style.setProperty('--d', (cell * (0.6 + Math.random() * 0.7)).toFixed(1) + 'px');
    bits.push(sp);
  }
  box.append(...bits);
  setTimeout(() => bits.forEach(b => b.remove()), 600);
  if (fxOk()) withFx(() => {
    const t = music.ctx.currentTime + 0.005;
    noiseHit(t, 0.22, 0.22, 2600, 'highpass');
    noiseHit(t + 0.03, 0.12, 0.12, 5200, 'bandpass');
    tone('sawtooth', 1400, t, 0.08, 0.03);
  });
}
function shatter(x, y, kind) {
  const box = $('#bolts'), el = cellEls[y * COLS + x];
  if (!box || !el) return;
  const pr = box.getBoundingClientRect(), cr = el.getBoundingClientRect();
  const cx = cr.left + cr.width / 2 - pr.left, cy = cr.top + cr.height / 2 - pr.top, bits = [];
  for (let i = 0; i < 10; i++) {
    const sp = document.createElement('i'); sp.className = 'shard' + (kind ? ' ' + kind : '');
    sp.style.left = cx + 'px'; sp.style.top = cy + 'px';
    sp.style.setProperty('--a', (i * 36 + Math.random() * 20) + 'deg');
    sp.style.setProperty('--d', (cr.width * (0.5 + Math.random() * 0.8)).toFixed(1) + 'px');
    bits.push(sp);
  }
  box.append(...bits);
  setTimeout(() => bits.forEach(b => b.remove()), 650);
}
// Announcements drop in as a banner just above the board, so they never cover the stack;
// the board's frame flashes the same colour so you catch it out of the corner of your eye.
const ANN_COL = { pzw: '#ff8f6b', winter: '#bfe9ff', thaw: '#ffb347', wotd: 'var(--bank)', haz: 'var(--bad)', rise: '#b06bff', amn: '#b8a7ff', bty: '#ffc94a', chaos: '#ff4f9a', mode: '#6fe3c4', dig: '#ff9a4d', frz: '#8fdcff', bz: '#c8f560' };
function announce(title, sub, kind, extra) {
  const box = $('#announce'), d = document.createElement('div');
  if (kind) d.className = kind;
  d.innerHTML = `<b>${esc(title)}</b><span>${esc(sub)}</span>${extra ? `<em>${esc(extra)}</em>` : ''}`;
  box.replaceChildren(d);
  setTimeout(() => d.remove(), 2300);
  const k = String(kind || '').split(' ')[0];
  well.style.setProperty('--annc', k === 'pow' ? `var(--o-${String(kind).split('o-')[1] || 'clear'})` : ANN_COL[k] || 'var(--o-speed)');
  well.classList.remove('annfx'); void well.offsetWidth; well.classList.add('annfx');
  clearTimeout(well._annT); well._annT = setTimeout(() => well.classList.remove('annfx'), 900);
}
function announceSpeed(sp, pm, top) {
  announce('SPEED UP', `speed ×${sp.toFixed(2)}${top ? ' · TOP SPEED' : ''}`, '',
    `POINTS ${fmtX(pm)}${top ? ' · MAX' : ''}`);
  bumpSpeed();
}
function bumpSpeed() {
  for (const id of ['#sSpeed', '#sMult']) { const dd = $(id); dd.classList.remove('bump'); void dd.offsetWidth; dd.classList.add('bump'); }
  setTimeout(() => sfx('mult'), 300);
  if (fxOk()) withFx(() => { const t = music.ctx.currentTime + 0.02; [0, 4, 7, 12].forEach((n, i) => tone('square', mtof(72 + n), t + i * 0.07, 0.12, 0.05)); });
}
const toastEl = $('#toast');
function toast(msg, kind) {
  if (!msg) return;
  const d = document.createElement('div');
  d.textContent = msg; if (kind) d.className = kind;
  toastEl.appendChild(d);
  while (toastEl.children.length > 3) toastEl.firstChild.remove();
  setTimeout(() => d.remove(), 1750);
}
