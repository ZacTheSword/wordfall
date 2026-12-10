binder: () => {
const moth_M = Math, moth_mix = mix;
const moth_R = {
shelf: ['#0e0a0a', '#160f0d', '#201510', '#2d1d14', '#3e281a', '#553621', '#704829'],
bkR: ['#130a0e', '#1e0e13', '#2c131a', '#3e1a22', '#55232a', '#6e2e30'],
bkB: ['#0b0c14', '#10131f', '#161c2e', '#1f283f', '#2b3752', '#3c4a66'],
bkG: ['#0b0f0e', '#101714', '#16201b', '#1e2c24', '#293a2e', '#384c3a'],
bkO: ['#120e0a', '#1c160e', '#2a2014', '#3a2c1a', '#4e3c22', '#68502c'],
bkP: ['#110b12', '#1a111b', '#251827', '#332035', '#432b44', '#563756'],
wb: ['#090a16', '#0f1428', '#161e3c', '#1f2b52', '#2c3c6a', '#40548a'],
wr: ['#14080b', '#240c12', '#36121a', '#4c1a23', '#64242c', '#803436'],
apr: ['#130b09', '#1b110d', '#231610', '#2c1b13', '#362116', '#41281a', '#4c2f1e'],
robe: ['#0c080b', '#140c11', '#1d1118', '#281620', '#341c28', '#442430'],
gold: ['#3a2a12', '#5e4620', '#8a6a2e', '#b38a3e', '#d8b062', '#f2d896'],
fur: ['#2e2230', '#4a3a46', '#6e5a60', '#94806e', '#b8a282', '#d6c4a0', '#efe4c8'],
body: ['#141016', '#1d171f', '#282028', '#362a30', '#47383a', '#5e4a46', '#7a6252'],
chit: ['#0c0a10', '#16121b', '#221b27', '#312735', '#463844', '#625050', '#866e5e'],
eye: ['#050409', '#0b0a14', '#151526', '#22263e', '#36405e', '#566690'],
ant: ['#2e2422', '#463830', '#64503e', '#86704f', '#a89066', '#c8b084', '#e2d0a4'],
lea: ['#170d0b', '#24140f', '#341d15', '#48291b', '#5e3824', '#7a4a2e', '#965e3a'],
bench: ['#110a08', '#1a100c', '#251710', '#332015', '#452b1b', '#5a3922', '#744a2b', '#90603a'],
iron: ['#0a0a0e', '#111118', '#1a1a23', '#252530', '#343442', '#4a4a5a', '#686878'],
paper: ['#3e382f', '#5e5546', '#83785f', '#a89878', '#c9bc9a', '#e2d6b8', '#f4ecd6'],
brass: ['#251a0e', '#3e2c14', '#5e441e', '#86642a', '#ae863a', '#d4ac52', '#f0d486'],
cop: ['#20100c', '#3a1a12', '#58281a', '#7a3a24', '#9c5232', '#bc7048', '#d8946a'],
dye: ['#1c080c', '#330c12', '#52141a', '#741e22', '#96302c', '#b84a3c'],
wax: ['#3a322c', '#5a4e42', '#857560', '#ad9c80', '#cfc0a0', '#e8dcc0', '#faf2de'],
pl: ['#17131a', '#1d181f', '#241d25', '#2c232b', '#352a31', '#403136', '#4d3a3b', '#5c4541', '#6e5248', '#836250'],
win: ['#1a2034', '#212a42', '#2a3552', '#344264', '#415276', '#53668a', '#6e84a4'],
crock: ['#262220', '#3a342e', '#524a40', '#6c6252', '#8a7e68', '#a89c82'],
ox: ['#12070b', '#1d0a10', '#2a0f15', '#38141a', '#481a1f', '#5a2326', '#6e2f2d', '#86413a'],
nv: ['#090a14', '#0e111e', '#141a2b', '#1b2339', '#242e49', '#303c5b', '#3f4d6f'],
cl: ['#0b080e', '#110c15', '#17111c', '#1e1624', '#261c2d', '#302438'],
wal: ['#0c0807', '#140d0a', '#1d130e', '#281a12', '#352218', '#442c1e', '#563826', '#6c4630'],
vel: ['#5a4c3c', '#7e6c56', '#a28e72', '#c4b090', '#dccaa6', '#ebdcbc', '#f6ecd4'],
};
const moth_C = {
fl0: '#fff8e0', fl1: '#ffd868', fl2: '#ff9a30', fl3: '#d8501c', flb: '#4a4a8a',
gem: '#58c6e2', gem2: '#2a82ad', gemh: '#d6f6ff', ruby: '#d9566e',
rim: '#8a96bc', rim2: '#5e6890', moon: '#b4c2de', warm: '#e0904a', wm: '#14121c', wm2: '#2c2836', wm3: '#6a5048', steel: '#a8aec0', steel2: '#eef2fa', eyeh: '#7a8cb8', eyeh2: '#d8e2f4', refl: '#ffc860', refl2: '#ff8a3a',
};
let moth_LUT = null, moth_UP = null;
function moth_lut() {
if (moth_LUT) return moth_LUT;
moth_LUT = {}; moth_UP = new Map();
for (const k in moth_R) moth_R[k].forEach((c, i) => { if (!moth_LUT[c]) moth_LUT[c] = [k, i]; });
for (const c in moth_LUT) { const [k, i] = moth_LUT[c], r = moth_R[k], row = []; for (let n = -6; n <= 6; n++) row.push(r[moth_M.max(0, moth_M.min(r.length - 1, i + n))]); moth_UP.set(c, row); }
return moth_LUT;
}
const moth_bump = function (c, n) {
if (!moth_UP) moth_lut();
const row = c && moth_UP.get(c); return row ? row[moth_M.max(-6, moth_M.min(6, n)) + 6] : c;
};
const moth_cache = new Map();
function moth_memo(key, fn) {
let v = moth_cache.get(key);
if (!v) { if (moth_cache.size > 240) moth_cache.clear(); v = fn(); moth_cache.set(key, v); }
return v;
}
function moth_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx: Int32Array.from(idx), col };
}
function moth_paint(dst, part) {
if (part.idx) { const { idx, col } = part; for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; }
else for (let i = 0; i < part.d.length; i++) if (part.d[i]) dst.d[i] = part.d[i];
}
const moth_ease = s => s <= 0 ? 0 : s >= 1 ? 1 : s * s * (3 - 2 * s);
const moth_q = (v, n) => moth_M.round(v * n) / n;
const moth_inPoly = function (pts, x, y) {
let inside = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const pi = pts[i], pj = pts[j], xi = pi[0], yi = pi[1], xj = pj[0], yj = pj[1];
if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
}
return inside;
};
function moth_time(t) {
const cyc = 9600, u = ((t % cyc) + cyc) % cyc;
let lean = 0;
if (u >= 3400 && u < 5600) lean = moth_ease((u - 3400) / 2200);
else if (u >= 5600 && u < 6100) lean = 1;
else if (u >= 6100 && u < 6240) lean = -0.34;
else if (u >= 6240 && u < 6640) lean = -0.34 * (1 - (u - 6240) / 400);
lean = moth_q(lean, 3);
let st = -1, a = 1;
if (u < 3000) st = u / 3000; else if (u >= 6600) st = (u - 6600) / 3000;
if (st >= 0) {
if (st < 0.3) a = 1 - moth_ease(st / 0.3); else if (st < 0.45) a = 0; else if (st < 0.8) a = moth_ease((st - 0.45) / 0.35); else a = 1;
}
a = moth_q(a, 5);
const wing = moth_q(0.5 - 0.5 * moth_M.cos(2 * moth_M.PI * t / 4800), 3);
const breath = moth_M.sin(2 * moth_M.PI * t / 3200) > 0.2 ? 1 : 0;
const twL = (((t % 3700) + 3700) % 3700) < 160, twR = ((((t + 1900) % 5300) + 5300) % 5300) < 140;
const fk = moth_M.floor(t / 110);
return { lean, a, wing, breath, twL, twR, fk };
}
const moth_TIMES = { enter: 2400, buy: 1300, no: 1200 };
function moth_kf(keys, ms) {
if (ms <= keys[0][0]) return keys[0][1];
for (let i = 1; i < keys.length; i++) if (ms < keys[i][0]) {
const [a, va] = keys[i - 1], [b, vb] = keys[i];
return va + (vb - va) * moth_ease((ms - a) / (b - a));
}
return keys[keys.length - 1][1];
}
const moth_lerp2 = (a, b, k) => [moth_M.round(a[0] + (b[0] - a[0]) * k), moth_M.round(a[1] + (b[1] - a[1]) * k)];
function moth_stitchHand(cx, a) {
const lo = [cx + 9, 85], mid = [cx + 24, 74], hi = [cx + 30, 60];
const w = a < 0.5 ? [lo[0] + (mid[0] - lo[0]) * a * 2, lo[1] + (mid[1] - lo[1]) * a * 2] : [mid[0] + (hi[0] - mid[0]) * (a - 0.5) * 2, mid[1] + (hi[1] - mid[1]) * (a - 0.5) * 2];
return [moth_M.round(w[0]), moth_M.round(w[1])];
}
function moth_pose(T, st, cx) {
const P = { ox: 0, oy: 0, lean: T.lean, breath: T.breath, open: T.wing, rot: 0, sq: 1, wrap: 0, hdx: 0, hdy: 0, ax: 0, ay: 0,
twL: T.twL, twR: T.twR, a: T.a, wL: [cx - 13, 85], wR: moth_stitchHand(cx, T.a), nd: null, onBook: false, glint: 0, tuck: 0 };
if (!st) return P;
if (st.in !== undefined && st.in >= 0 && st.in < moth_TIMES.enter) moth_enter(P, T, st.in, cx);
else if (st.act === 'buy' && st.at >= 0 && st.at < moth_TIMES.buy) moth_buy(P, T, st.at, cx);
else if (st.act === 'no' && st.at >= 0 && st.at < moth_TIMES.no) moth_no(P, T, st.at, cx);
return P;
}
const moth_FLAP = [[0.55, 0.85, 1], [0.1, 1, 0], [-0.45, 0.95, -2], [0.2, 0.7, -1]];
function moth_enter(P, T, ms, cx) {
const LAND = 1380;
P.onBook = ms < 1760;
P.lean = 0;
if (ms < LAND) {
const f = moth_FLAP[moth_M.floor(ms / 62) % 4];
const fl = ms > LAND - 140 ? moth_FLAP[0] : f;
P.rot = fl[0]; P.sq = fl[1]; P.open = 1;
let oy;
if (ms < 480) { const s = ms / 480; oy = -122 + 94 * (1 - (1 - s) ** 2.2); }
else oy = moth_kf([[480, -28], [800, -21], [1080, -25], [LAND, 0]], ms);
P.oy = moth_M.round(oy) + (ms > LAND - 200 ? 0 : fl[2]);
P.ox = moth_M.round(moth_kf([[0, 40], [480, 14], [820, -20], [1060, -16], [LAND, 0]], ms) + (ms < LAND - 220 ? 2 * moth_M.sin(ms / 70) : 0));
P.lean = ms > 640 && ms < 1040 ? moth_q(2 / 3, 3) : ms >= 1040 && ms < 1140 ? moth_q(-1 / 3, 3) : 0;
P.ax = 3; P.ay = -2;
P.tuck = 1;
} else {
const k = ms - LAND;
P.rot = moth_q(moth_kf([[0, 0.55], [260, 0.18], [480, -0.06], [620, 0]], k), 20);
P.sq = moth_q(moth_kf([[0, 0.85], [300, 1.02], [620, 1]], k), 20);
P.open = k < 620 ? moth_q(moth_kf([[0, 1], [620, T.wing]], k), 3) : T.wing;
P.hdy = moth_M.round(moth_kf([[0, 0], [90, 2], [300, 0]], k));
P.ax = moth_M.round(moth_kf([[0, 3], [120, -2], [420, 0]], k));
P.ay = moth_M.round(moth_kf([[0, -2], [120, 2], [420, 0]], k));
P.tuck = 1 - moth_ease(k / 260);
}
const tuckL = [cx - 6 + P.ox, 77 + P.oy], tuckR = [cx + 6 + P.ox, 77 + P.oy], needle = [cx + 6, 88];
if (ms < LAND) { P.wL = tuckL; P.wR = tuckR; return; }
const k = ms - LAND;
P.wL = moth_lerp2([cx - 6, 77], P.wL, moth_ease((k - 60) / 340));
if (ms < 1760) P.wR = moth_lerp2([cx + 6, 77], needle, moth_ease((k - 120) / 280));
else {
const w = moth_ease((ms - 1840) / 560);
P.wR = moth_lerp2(needle, P.wR, w);
P.a = ms < 1840 ? 0 : P.a;
P.lean = moth_q(T.lean * w, 3);
}
}
function moth_buy(P, T, ms, cx) {
P.rot = moth_q(moth_kf([[0, 0], [110, -0.08], [230, 0.5], [350, 0.04], [470, 0.46], [620, 0.12], [700, 0.18], [900, -0.05], [1080, 0]], ms), 20);
P.sq = moth_q(moth_kf([[0, 1], [110, 1.02], [230, 0.86], [350, 1.02], [470, 0.86], [620, 1], [1080, 1]], ms), 20);
P.hdy = moth_M.round(moth_kf([[0, 0], [110, -1], [260, 3], [640, 3], [860, -1], [1040, 0]], ms));
P.ay = moth_M.round(moth_kf([[0, 0], [110, 1], [260, -4], [660, -4], [900, 1], [1120, 0]], ms));
P.ax = moth_M.round(moth_kf([[0, 0], [260, -3], [660, -3], [900, 0]], ms));
if ((ms > 200 && ms < 260) || (ms > 440 && ms < 500)) P.twL = P.twR = true;
const idle = P.wR, dip = [idle[0] - 2, moth_M.min(88, idle[1] + 3)], up = [cx + 35, 50];
if (ms < 140) P.wR = moth_lerp2(idle, dip, moth_ease(ms / 140));
else if (ms < 380) P.wR = moth_lerp2(dip, up, moth_ease((ms - 140) / 240));
else if (ms < 720) P.wR = up;
else P.wR = moth_lerp2(up, idle, moth_ease((ms - 720) / 420));
if (ms >= 140 && ms < 1000) P.a = 1;
P.glint = ms > 380 && ms < 620 ? 1 + moth_M.floor((ms - 380) / 80) : 0;
}
function moth_no(P, T, ms, cx) {
const c = moth_q(moth_kf([[0, 0], [100, -0.08], [190, 1], [300, 2.06], [360, 2], [860, 2], [980, 1], [1090, -0.06], [1200, 0]], ms), 10);
if (c > 1) P.wrap = moth_q(0.25 + 0.75 * c - 0.75, 20);
else P.sq = moth_q(1 - 0.7 * c, 20);
P.hdy = moth_M.round(moth_kf([[0, 0], [100, -1], [300, 2], [380, 1], [860, 1], [1000, -1], [1140, 0]], ms));
P.ax = moth_M.round(moth_kf([[0, 0], [100, -1], [280, 4], [860, 4], [1080, 0]], ms));
P.ay = moth_M.round(moth_kf([[0, 0], [100, -1], [280, 7], [860, 7], [1080, 0]], ms));
if (ms > 400 && ms < 840) P.hdx = moth_M.round(1.6 * moth_M.sin((ms - 400) / 220 * 2 * moth_M.PI));
const k = moth_kf([[0, 0], [120, 0], [260, 1], [900, 1], [1060, 0]], ms);
P.wL = moth_lerp2(P.wL, [cx - 7, 86], k);
P.wR = moth_lerp2(P.wR, [cx + 9, 86], k);
}
let moth_CH = null;
function moth_paintAt(dst, part, ox, oy) {
if (!ox && !oy) return moth_paint(dst, part);
const W = dst.w, H = dst.h, { idx, col } = part, d = dst.d;
for (let k = 0; k < idx.length; k++) {
const i = idx[k], x = i % W + ox, y = ((i / W) | 0) + oy;
if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = col[k];
}
}
function scene_moth(W, H, t, st) {
const R = moth_R, C = moth_C, cx = moth_M.round(W / 2) + moth_M.max(0, moth_M.round((300 - W) * 0.17)), T0 = moth_time(t);
const P = moth_pose(T0, st, cx), T = Object.assign({}, T0, { lean: P.lean, twL: P.twL, twR: P.twR });
const tx = -moth_M.round(T.lean * 2), hx = -moth_M.round(T.lean * 4) + P.hdx, hy = moth_M.round(T.lean * 2) - T.breath + P.hdy;
const bx = cx + tx;
const fx = cx - 42, fy = 80; // candle flame
const flk = (T.fk * 7) % 3 === 0 ? 1 : 0;
const room = moth_memo(`room|${W}|${H}|${cx}`, () => {
const L = Layer(W, H), pane = new Uint8Array(W * H);
moth_bg(L, W, H, cx, pane);
return { d: L.d, pane };
});
const bg = moth_memo(`bg|${W}|${H}|${cx}|${flk}`, () => {
const L = Layer(W, H);
for (let i = 0; i < L.d.length; i++) L.d[i] = room.d[i];
moth_light(L, fx, fy, [[92 + flk, 1], [62 + flk, 2], [40, 3], [23, 4], [11, 5]], 0, 96);
moth_moonglow(L, cx + 88, room.pane);
L.pane = room.pane;
return L;
});
const wl = moth_memo(`w|${W}|${H}|${bx}|${P.open}|${P.rot}|${P.sq}|${P.wrap}`, () => moth_wings(W, H, bx, P.open, fx, fy, P.rot, P.sq, P.wrap));
const hcx = cx + hx, hcy = 36 + hy;
const an = moth_memo(`a|${W}|${H}|${hcx}|${hcy}|${T.lean}|${T.twL}|${T.twR}|${P.ax}|${P.ay}`, () => {
const L = Layer(W, H);
moth_antenna(L, hcx - 4, hcy - 7, -1, T.lean, T.twL, P.ax, P.ay);
moth_antenna(L, hcx + 4, hcy - 7, 1, T.lean, T.twR, P.ax, P.ay);
const add = [];
for (let y = 1; y < hcy - 9; y++) for (let x = 0; x < W; x++) { const c = L.g(x, y); if (c && !L.g(x + 1, y) && !L.g(x + 1, y - 1)) add.push([x, y, moth_mix(c, C.moon, 0.38)]); }
for (const [x, y, c] of add) L.p(x, y, c);
return moth_sparse(L);
});
const by = 58 - T.breath;
const bd = moth_memo(`t|${W}|${H}|${cx}|${bx}|${by}`, () => moth_sparse(moth_body(W, H, cx, bx, by)));
const hd = moth_memo(`h|${W}|${H}|${hcx}|${hcy}|${T.lean > 0.5}`, () => {
const L = Layer(W, H); moth_head(L, hcx, hcy, T); moth_rim(L, hcx, 0.5);
const pre = L.d.slice(); L.outlineSel(0.8);
for (let i = 0; i < L.d.length; i++) if (!pre[i] && L.d[i] && ((i / W) | 0) >= hcy + 7) L.d[i] = null;
return moth_sparse(L);
});
const co = moth_memo(`c|${W}|${H}|${bx}|${by}`, () => { const L = moth_collar(W, H, bx, by); moth_rim(L, bx, 0.3); return moth_sparse(L.outlineSel(0.72)); });
const bk = moth_memo(`b|${W}|${H}|${cx}`, () => { const L = Layer(W, H); moth_book(L, cx); return moth_sparse(L); });
if (!moth_CH || moth_CH.w !== W || moth_CH.h !== H) moth_CH = Layer(W, H); else moth_CH.d.fill(null);
const ch = moth_CH, ox = P.ox, oy = P.oy, front = P.wrap > 0;
for (const part of front ? [an, bd, co] : [wl, an, bd, co, hd]) moth_paintAt(ch, part, ox, oy);
moth_paint(ch, bk);
const sL = [bx - 19 + ox, 64 - T.breath + oy], wL = P.wL;
moth_arm(ch, sL, wL, 17, 14, 1, -1, (L, w, eL) => {
if (P.tuck > 0.5) moth_claws(L, w, [[1, 1]], [[[3, 2], [4, 4], [3, 5]], [[2, 3], [2, 5]]]);
else moth_claws(L, w, [[1, 1], [3, 2]], [[[6, 3], [9, 3], [10, 4]], [[5, 4.5], [6, 5], [7, 5.5]]]);
});
const bookP = [cx + 1, 89];
const pa = P.a, wR = P.wR, sR = [bx + 19 + ox, 64 - T.breath + oy];
let nx = 0, ny = 0;
moth_arm(ch, sR, wR, 18, 15, -1, 1, (L, w, eR) => {
const fdx = w[0] - eR[0], fdy = w[1] - eR[1], fln = moth_M.hypot(fdx, fdy) || 1;
nx = fdx / fln; ny = fdy / fln;
if (P.nd !== null) { nx = moth_M.cos(P.nd); ny = moth_M.sin(P.nd); }
if (P.tuck > 0.5) { moth_claws(L, w, [[-1, 1]], [[[-3, 2], [-4, 4], [-3, 5]], [[-2, 3], [-2, 5]]]); return; }
const cl = (sgn) => [[nx * 2 - ny * sgn * 2, ny * 2 + nx * sgn * 2], [nx * 3.5 - ny * sgn * 1.8, ny * 3.5 + nx * sgn * 1.8], [nx * 4.5 - ny * sgn * 0.6, ny * 4.5 + nx * sgn * 0.6]];
moth_claws(L, w, [], [cl(1), cl(-1)]);
});
if (P.onBook) {
ch.line(cx + 4, 89, cx + 11, 88, R.iron[6]).p(cx + 9, 88, C.steel2).p(cx + 3, 89, R.paper[3]).p(cx + 2, 89, R.paper[3]);
} else {
const pin = [wR[0] + nx * 4.5, wR[1] + ny * 4.5];
const eye = [moth_M.round(pin[0] - nx * 1.5), moth_M.round(pin[1] - ny * 1.5)];
const tip = [moth_M.round(pin[0] + nx * 7), moth_M.round(pin[1] + ny * 7)];
moth_thread(ch, eye, bookP, (1 - pa) * 4 + 0.5, R.paper[3]);
ch.line(moth_M.round(pin[0]), moth_M.round(pin[1]), tip[0], tip[1], R.iron[6]).p(moth_M.round(pin[0] + nx * 4), moth_M.round(pin[1] + ny * 4), C.steel2);
if (P.glint) {
const g = [moth_M.round(pin[0] + nx * (1 + P.glint * 2)), moth_M.round(pin[1] + ny * (1 + P.glint * 2))];
ch.p(g[0], g[1], C.steel2).p(g[0] - 1, g[1], C.moon).p(g[0] + 1, g[1], C.moon).p(g[0], g[1] - 1, C.moon).p(g[0], g[1] + 1, C.moon);
}
}
if (front) { moth_paintAt(ch, wl, ox, oy); moth_paintAt(ch, hd, ox, oy); }
moth_light(ch, fx, fy, [[78 + flk, 1], [42 + flk, 2], [20, 3]], 0, 100);
const fg = moth_memo(`f|${W}|${H}|${cx}|${flk}`, () => {
const L = Layer(W, H);
moth_bench(L, W, H, cx);
moth_light(L, fx, fy, [[64 + flk, 1], [34 + flk, 2], [16, 3]], 0, 99);
return L;
});
const out = Layer(W, H);
for (const part of [bg, ch, fg]) moth_paint(out, part);
for (let k = 0; k < 4; k++) {
const per = 5200 + k * 900, ph = ((t + k * 1700) % per + per) % per / per;
const mx = moth_M.round(fx - 10 + k * 7 + 3 * moth_M.sin(ph * 6.3 + k)), my = moth_M.round(fy + 6 - ph * 34);
const cur = out.g(mx, my);
if (cur && ph > 0.08 && ph < 0.92 && my < 95) out.p(mx, my, ph < 0.5 ? R.paper[4] : R.paper[3]);
}
moth_visitor(out, bg.pane, ch, fg, cx + 88, t);
moth_flame(out, fx, fy, T.fk);
return out;
}
function moth_moonglow(L, wx, pane) {
const W = L.w;
for (let y = 37; y < 92; y++) for (let x = moth_M.max(0, wx - 28); x < moth_M.min(W, wx + 29); x++) {
const i = y * W + x; if (pane[i]) continue;
const d = moth_M.hypot(x + 0.5 - wx, (y + 0.5 - 57) * 0.6);
const k = d < 13 || (d < 15 && dith(x, y)) ? 0.16 : d < 21 || (d < 24 && dith4(x, y)) ? 0.08 : 0;
if (k && L.d[i]) L.d[i] = moth_mix(L.d[i], moth_C.rim2, k);
}
}
function moth_visitor(out, pane, ch, fg, wx, t) {
const u = ((t % 9600) + 9600) % 9600, s = (u - 900) / 4600;
if (s <= 0 || s >= 1) return;
const C = moth_C;
let x = wx + moth_M.round(2 * moth_M.sin(2 * moth_M.PI * s * 1.6 + 0.5)), y = 55 + moth_M.round(6 * moth_M.sin(2 * moth_M.PI * s * 1.3) + 1.2 * moth_M.sin(2 * moth_M.PI * s * 5.1));
if (s < 0.1) y -= moth_M.round((0.1 - s) * 150);
if (s > 0.9) { y -= moth_M.round((s - 0.9) * 160); x += moth_M.round((s - 0.9) * 80); }
if (moth_M.sin(2 * moth_M.PI * s * 7.3) > 0.85) x += 1;
const up = moth_M.floor(t / 85) % 2;
const rows = up ? ['w.....w', 'ww...ww', '.wwbww.', '..vbv..', '...b...'] : ['.......', 'wwwbwww', '.wwbww.', '..vbv..', '...b...'];
const pal = { w: C.wm2, v: C.wm3, b: C.wm };
rows.forEach((row, j) => { for (let i = 0; i < 7; i++) {
const c = pal[row[i]], px = x - 3 + i, py = y - 2 + j; if (!c || px < 0 || py < 0 || px >= out.w) continue;
const k = py * out.w + px; if (pane[k] && !ch.d[k] && !fg.d[k]) out.d[k] = c;
} });
}
function moth_rim(L, cx, k) {
const add = [];
for (let y = 0; y < L.h; y++) for (let x = cx; x < L.w; x++) {
const c = L.g(x, y); if (!c) continue;
const e = moth_lut()[c]; if (!e || (e[0] !== 'fur' && e[0] !== 'body')) continue;
if (y < 48 && (!L.g(x + 1, y) || (!L.g(x, y - 1) && x > cx + 2))) add.push([x, y, moth_mix(c, moth_C.rim, k)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
function moth_lock(L, x0, y0, dx, dy, len, w, k0, ramp, lo = 1, hi = ramp.length - 1) {
const nx = -dy, ny = dx, lit = (nx * -0.62 + ny * 0.5) >= 0 ? 1 : -1, hw = w / 2;
const xa = moth_M.floor(moth_M.min(x0, x0 + dx * len) - w), xb = moth_M.ceil(moth_M.max(x0, x0 + dx * len) + w);
const ya = moth_M.floor(moth_M.min(y0, y0 + dy * len) - w), yb = moth_M.ceil(moth_M.max(y0, y0 + dy * len) + w);
for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
const px = x + 0.5 - x0, py = y + 0.5 - y0, s = px * dx + py * dy, t = (px * nx + py * ny) * lit;
if (s < -hw * 0.7 || s > len) continue;
const half = s < 0 ? moth_M.sqrt(moth_M.max(0, (hw * 0.7) ** 2 - s * s)) / 0.7 : hw * moth_M.pow(moth_M.max(0, 1 - moth_M.pow(s / len, 1.4)), 0.8);
if (moth_M.abs(t) > half) continue;
const edge = half - moth_M.abs(t) < 1;
let k = k0;
if (t > 0 && edge) k += 1;
else if (t < 0 && edge) k -= 2;
else if (t < -half * 0.25) k -= 1;
if (s > len - 2.5) k -= 1;
L.p(x, y, ramp[moth_M.max(lo, moth_M.min(hi, k))]);
}
}
function moth_collar(W, H, bx, by) {
const R = moth_R, F = R.fur, r = rnd(41), base = [bx, by + 2];
const shape = Layer(W, H);
for (const sd of [-1, 1]) shape.poly([[4.5, -32], [13, -36], [20, -32], [24.5, -23], [25.5, -13], [22, -6], [14, -4], [7, -5], [6, -12], [6.5, -19]].map(([x, y]) => [base[0] + sd * x, base[1] + y]), '#000001');
const fur = Layer(W, H);
const light = (x, y) => { const nx = moth_M.max(-1, moth_M.min(1, (x - bx) / 26)), ny = moth_M.max(-1, moth_M.min(1, (y - by + 16) / 18)); return -0.62 * nx + 0.42 * ny + 0.55 * moth_M.sqrt(moth_M.max(0.05, 1 - nx * nx - ny * ny)); };
for (let i = 0; i < shape.d.length; i++) if (shape.d[i]) { const x = i % W, y = (i / W) | 0; fur.d[i] = F[moth_M.max(1, moth_M.min(4, moth_M.round(0.1 + light(x, y) * 3)))]; }
const o = [bx, by + 6], locks = [];
for (let k = 0; k < 150; k++) {
const rad = 10 + r() * 27, deg = 6 + r() * 100;
locks.push([rad, deg, r() < 0.2 ? 1 : 0]);
}
locks.sort((p, q) => q[0] - p[0]);
const buf = [], lk = { p: (x, y, c) => { buf.push(x, y, c); return lk; } };
for (const [rad, deg, big] of locks) for (const sd of [-1, 1]) {
const a = (deg + (r() - 0.5) * 8) * moth_M.PI / 180, dx = moth_M.sin(a) * sd, dy = -moth_M.cos(a) * 1.1;
const dl = moth_M.hypot(dx, dy), ux = dx / dl, uy = dy / dl, x0 = o[0] + dx * rad * 0.8, y0 = o[1] + dy * rad * 0.8;
if (!shape.g(moth_M.round(x0), moth_M.round(y0))) continue;
const k0 = moth_M.round(0.1 + light(x0, y0) * 3 + (r() - 0.5) * 1.2);
const len = big ? 9 + r() * 3 : 4.5 + r() * 4.5, w = big ? 7 + r() : 4 + r() * 2.5;
buf.length = 0;
moth_lock(lk, x0, y0, ux, uy, len, w, k0, F, 1, 5);
const rim = rad > 30 && deg < 80;
for (let k = 0; k < buf.length; k += 3) { const x = buf[k], y = buf[k + 1]; if (x < 0 || y < 0 || x >= W || y >= H) continue; const i = y * W + x; if (shape.d[i] || rim) fur.d[i] = buf[k + 2]; }
}
return fur;
}
function moth_body(W, H, cx, bx, by) {
const R = moth_R, B = R.body, Rb = R.robe, Le = R.lea, P = R.paper, L = Layer(W, H), r = rnd(23);
L.poly([[bx - 25, by + 4], [bx + 25, by + 4], [cx + 30, 98], [cx - 30, 98]], Rb[2]);
L.poly([[cx - 30, 98], [cx + 30, 98], [cx + 32, 108], [cx + 25, 111], [cx + 17, 109], [cx + 8, 112], [cx - 2, 110], [cx - 12, 112], [cx - 21, 109], [cx - 28, 111], [cx - 32, 108]], Rb[2]);
L.with('in', M => {
for (let y = by + 4; y < 114; y++) for (let x = cx - 34; x <= cx + 34; x++) {
if (!M.g(x, y)) continue;
const f = (x - (bx + (cx - bx) * (y - by - 4) / (94 - by))) / 28;
let k = f < -0.62 ? 4 : f < -0.2 ? 3 : f < 0.45 ? 2 : 1;
for (const fo of [-0.78, -0.42, 0.5, 0.82]) { const fx = fo + (y - by) * 0.004 * moth_M.sign(fo); if (moth_M.abs(f - fx) < 0.035) k -= 1; else if (moth_M.abs(f - fx - 0.05 * moth_M.sign(-fo)) < 0.035 && fo < 0) k += 1; }
if (y > 98 && !M.g(x, y + 1)) k = 0; else if (y > 98 && !M.g(x, y + 2)) k = moth_M.min(k, 1) + 1;
M.p(x, y, Rb[moth_M.max(0, moth_M.min(5, k))]);
}
});
L.with('under', M => {
const K = R.chit;
for (const [x0, k1, k2] of [[-10, -3, -1], [-4, -1, 1], [5, 1, -1], [11, 3, 1]]) {
const a = [cx + x0, 108], e = [cx + x0 + k1, 114], f = [cx + x0 + k1 + k2, 118];
M.line(a[0], a[1], e[0], e[1], K[3]).line(e[0], e[1], f[0], f[1], K[2]).p(e[0], e[1], K[4]).p(e[0] - 1, e[1], K[3]);
M.p(f[0] + moth_M.sign(x0), f[1] + 1, K[1]).p(e[0] - moth_M.sign(x0), e[1] - 1, B[4]);
}
});
const chest = Layer(W, H);
for (const [x0, y0, ang, len, w, k] of [[-24, 0, 145, 10, 9, 3], [24, 0, -145, 10, 9, 2], [-18, -2, 158, 10, 9, 4], [18, -2, -158, 10, 9, 2],
[-13, -4, 168, 9, 8, 4], [13, -4, -168, 9, 8, 2], [-5, -15, 175, 6, 7, 3], [5, -15, -175, 6, 7, 2], [0, -14, 180, 6, 7, 3],
[-12, -3, 172, 11, 7, 5], [12, -3, -172, 11, 7, 3], [-6, -6, 176, 11, 7, 5], [6, -6, -176, 11, 7, 4], [0, -7, 180, 11, 7, 5],
[-9, 2, 174, 9, 6, 5], [9, 2, -174, 9, 6, 3], [-3, 1, 178, 9, 6, 4], [3, 1, -178, 9, 6, 4], [-12, 6, 170, 7, 5, 4], [12, 6, -170, 7, 5, 2]]) {
const a = ang * moth_M.PI / 180;
moth_lock(chest, bx + x0, by + y0, moth_M.sin(a), -moth_M.cos(a), len, w, k, B, 1, 6);
}
chest.outlineSel(0.7);
L.put(chest);
const A = R.apr, ap = Layer(W, H), top = by + 8, waist = by + 17;
ap.poly([[bx - 7, top], [bx + 7, top], [bx + 8, waist], [cx + 18, 98], [cx - 18, 98], [bx - 8, waist]], A[3]);
ap.with('in', M => {
for (let y = top; y < 98; y++) {
const q = moth_M.max(0, (y - waist) / (98 - waist)), mx = bx + (cx - bx) * moth_M.max(0, y - top) / (98 - top), half = y < waist ? 7 + (y - top) / (waist - top) : 8 + q * 10;
for (let x = cx - 20; x <= cx + 20; x++) {
if (!M.g(x, y)) continue;
const f = (x - mx) / half;
let k = f < -0.7 ? 5 : f > 0.75 ? 2 : f > 0.4 ? 3 : 4;
M.p(x, y, A[k]);
}
}
M.rect(bx - 7, top, 15, 1, A[6]).rect(bx - 7, top + 1, 15, 1, A[3]);
M.rect(bx - 8, waist, 17, 1, A[2]).rect(bx - 8, waist - 1, 17, 1, A[5]);
for (let x = bx - 4; x <= bx + 5; x += 3) M.p(x, top + 2, A[6]);
for (let y = top + 4; y < waist - 1; y += 3) M.p(bx - 5, y, A[6]);
for (let y = waist + 3; y < 96; y += 4) M.p(moth_M.round(bx - 9 - (y - waist) * 6 / (98 - waist)), y, A[6]);
const px0 = cx - 14, py0 = by + 20;
M.rect(px0, py0, 13, 9, A[3]).rect(px0, py0, 13, 1, A[5]).rect(px0, py0 + 1, 13, 1, A[1]).rect(px0, py0 + 8, 13, 1, A[2]).rect(px0 + 12, py0 + 1, 1, 8, A[2]);
M.p(px0 + 2, py0 + 3, A[5]).p(px0 + 2, py0 + 6, A[5]).p(px0 + 10, py0 + 3, A[4]).p(px0 + 10, py0 + 6, A[4]);
});
const px0 = cx - 14, py0 = by + 20;
ap.rect(px0 + 3, py0 - 6, 2, 7, P[4]).rect(px0 + 3, py0 - 6, 1, 7, P[5]).p(px0 + 4, py0 - 6, P[3]).p(px0 + 3, py0 - 7, P[4]);
ap.rect(px0 + 8, py0 - 4, 3, 5, R.shelf[4]).rect(px0 + 8, py0 - 4, 1, 5, R.shelf[5]).rect(px0 + 10, py0 - 4, 1, 5, R.shelf[2]).rect(px0 + 9, py0 - 6, 1, 2, R.iron[5]).p(px0 + 9, py0 - 7, R.iron[4]);
ap.line(bx - 6, top - 1, bx - 5, top - 12, A[5]).line(bx - 5, top - 1, bx - 4, top - 12, A[3]);
ap.line(bx + 6, top - 1, bx + 5, top - 12, A[4]).line(bx + 5, top - 1, bx + 4, top - 12, A[2]);
ap.rect(bx - 7, top - 3, 2, 2, R.brass[3]).p(bx - 7, top - 3, R.brass[4]).rect(bx + 5, top - 3, 2, 2, R.brass[2]);
ap.outlineSel(0.7);
L.put(ap);
return L.outlineSel(0.72);
}
function moth_arm(dst, s, w, l1, l2, bend, side, hand) {
const x0 = moth_M.min(s[0], w[0]) - 22, y0 = moth_M.min(s[1], w[1]) - 22;
const L = Layer(moth_M.abs(s[0] - w[0]) + 45, moth_M.abs(s[1] - w[1]) + 45);
const ls = [s[0] - x0, s[1] - y0], lw = [w[0] - x0, w[1] - y0], le = moth_ik(ls, lw, l1, l2, bend);
moth_limb(L, ls, le, lw, side);
hand(L, lw, le);
L.outlineSel(0.75);
const W = dst.w, H = dst.h;
for (let y = 0; y < L.h; y++) {
const Y = y + y0; if (Y < 0 || Y >= H) continue;
for (let x = 0; x < L.w; x++) { const c = L.d[y * L.w + x], X = x + x0; if (c && X >= 0 && X < W) dst.d[Y * W + X] = c; }
}
}
function moth_ik(s, w, l1, l2, bend) {
const dx = w[0] - s[0], dy = w[1] - s[1];
const d = moth_M.min(moth_M.hypot(dx, dy), l1 + l2 - 0.01), a = moth_M.atan2(dy, dx);
const b = moth_M.acos(moth_M.max(-1, moth_M.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
return [moth_M.round(s[0] + l1 * moth_M.cos(a + bend * b)), moth_M.round(s[1] + l1 * moth_M.sin(a + bend * b))];
}
function moth_limb(L, s, e, w, side) {
const R = moth_R, K = R.chit, B = R.body;
const seg = (a, b, r0, r1) => {
const vx = b[0] - a[0], vy = b[1] - a[1], ll = moth_M.hypot(vx, vy) || 1, ux = vx / ll, uy = vy / ll;
let nx = -uy, ny = ux; if (nx * -0.62 + ny * 0.5 < 0) { nx = -nx; ny = -ny; }
for (let y = moth_M.floor(moth_M.min(a[1], b[1]) - 3); y <= moth_M.max(a[1], b[1]) + 3; y++) for (let x = moth_M.floor(moth_M.min(a[0], b[0]) - 3); x <= moth_M.max(a[0], b[0]) + 3; x++) {
const px = x + 0.5 - a[0], py = y + 0.5 - a[1], t = moth_M.max(0, moth_M.min(ll, px * ux + py * uy)), q = t / ll;
const ox = px - ux * t, oy = py - uy * t, d = moth_M.hypot(ox, oy), rr = r0 + (r1 - r0) * q;
if (d > rr) continue;
const sd = (ox * nx + oy * ny) / rr;
let k = sd > 0.45 ? 4 : sd > -0.3 ? 3 : 2;
if (sd < -0.7) k = 1;
if (moth_M.abs(t - ll * 0.5) < 0.6 || t < 0.8 || t > ll - 0.8) k -= 1;
L.p(x, y, K[moth_M.max(1, k)]);
}
};
seg(s, e, 1.9, 1.6);
seg(e, w, 1.6, 1.25);
L.ell(e[0], e[1], 2.2, 2.2, K[3]).p(e[0] - 1, e[1], K[5]).p(e[0] - 1, e[1] + 1, K[4]).p(e[0] + 1, e[1] - 1, K[1]);
const ex = e[0] - s[0], ey = e[1] - s[1], fx = w[0] - e[0], fy = w[1] - e[1];
const ox = moth_M.sign(ex - fx) || side, oy = moth_M.sign(ey - fy) || 1;
for (const [ddx, ddy, k] of [[ox * 2, oy * 1, 5], [ox * 3, oy * 2, 4], [ox * 2, oy * 3, 3], [ox * 3, 0, 4]]) L.p(e[0] + ddx, e[1] + ddy, B[k]);
const fl = moth_M.hypot(fx, fy) || 1;
L.p(moth_M.round(e[0] + fx * 0.7 - side * fy / fl * 2.2), moth_M.round(e[1] + fy * 0.7 + side * fx / fl * 2.2), K[3]);
L.p(w[0] - moth_M.round(fx / fl * 1), w[1] - moth_M.round(fy / fl * 1) + 1, B[5]).p(w[0] - moth_M.round(fx / fl * 1) - side, w[1] - moth_M.round(fy / fl), B[4]);
}
function moth_claws(L, w, tarsus, claws) {
const K = moth_R.chit;
let hx = w[0], hy = w[1];
tarsus.forEach(([dx, dy], i) => { hx = w[0] + dx; hy = w[1] + dy; L.rect(moth_M.round(hx) - 1, moth_M.round(hy) - 1, 2, 2, K[3]).p(moth_M.round(hx) - 1, moth_M.round(hy), K[i % 2 ? 4 : 5]); });
claws.forEach((pts, ci) => {
let px = hx, py = hy;
pts.forEach(([ax, ay], i) => {
const qx = w[0] + ax, qy = w[1] + ay, last = i === pts.length - 1;
if (i === 0) { const vx = qx - px, vy = qy - py, vl = moth_M.hypot(vx, vy) || 1; L.line(moth_M.round(px + vy / vl), moth_M.round(py - vx / vl), moth_M.round(qx + vy / vl), moth_M.round(qy - vx / vl), K[2]); }
L.line(moth_M.round(px), moth_M.round(py), moth_M.round(qx), moth_M.round(qy), last ? K[5] : ci ? K[3] : K[4]);
px = qx; py = qy;
});
});
}
function moth_thread(L, a, b, sag, c) {
const n = moth_M.max(moth_M.abs(b[0] - a[0]), moth_M.abs(b[1] - a[1])) * 2 + 2;
let px = null, py = null;
for (let i = 0; i <= n; i++) {
const s = i / n, x = moth_M.round(a[0] + (b[0] - a[0]) * s), y = moth_M.round(a[1] + (b[1] - a[1]) * s + sag * 4 * s * (1 - s));
if (x !== px || y !== py) L.p(x, y, c);
px = x; py = y;
}
}
const moth_EYE = [
'...bbbb...',
'.bbbbbcbb.',
'.bbbbchHb.',
'bbbbbchhcb',
'bbaaaabccb',
'baaaaaabcb',
'baaaaaaabb',
'baaaaaaaab',
'dayaaaaaab',
'darfaaaaab',
'.ddeaaabb.',
'...dddb...',
];
const moth_FRONS = ['lmlmmll', 'nmnmmml', 'nmnnmml', 'mkkmklk', 'mnmmnml', 'onnonnm', 'onmnnnm', 'lnllnll', 'nmnnmnm', 'onoonom', 'ononnnm', 'mllnlml'];
const moth_CROWN = ['........l..m...m..l........', '.......lmlmnmkmnllml.......', '.....klmnmnnmlnnmmnmlk.....'];
const moth_CHIN = ['.......klmlmnnmlmlk........', '..........kllmllk..........'];
function moth_head(L, hx, hy, T) {
const R = moth_R, B = R.body, E = R.eye;
const map = { a: E[0], b: E[1], c: '#141626', d: '#2e2228', e: '#2a120e', f: '#3a1810', h: '#262e4c', H: '#7e8cb0', y: '#ffd070', r: '#c4581c', k: B[2], l: B[3], m: B[4], n: B[5], o: B[6] };
const rows = [...moth_CROWN];
for (let e = 0; e < 12; e++) {
let row = '';
for (let c = 0; c < 27; c++) {
let ch;
if (c < 10) ch = moth_EYE[e][c]; else if (c > 16) ch = moth_EYE[e][c - 17]; else ch = moth_FRONS[e][c - 10];
if (ch === '.' && ((c >= 6 && c <= 9) || (c >= 17 && c <= 20))) ch = e < 3 ? 'm' : 'l';
row += ch;
}
rows.push(row);
}
rows.push(...moth_CHIN);
const x0 = hx - 13, y0 = hy - 8;
rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(x0 + i, y0 + j, map[ch]); }));
if (T.lean > 0.5) for (const ex of [2, 19]) L.p(x0 + ex, y0 + 10, '#7a3a18').p(x0 + ex + 1, y0 + 11, '#ff9a40').p(x0 + ex + 1, y0 + 12, '#7a3a18');
}
function moth_antenna(L, x0, y0, side, lean, tw, ax = 0, ay = 0) {
const A = moth_R.ant;
const p1 = [x0 + side * 2, y0 - 21], p2 = [x0 + side * (26 + ax) - lean * 3, y0 - 18 + ay + lean * 2 - (tw ? 3 : 0)];
const bez = s => [(1 - s) * (1 - s) * x0 + 2 * (1 - s) * s * p1[0] + s * s * p2[0], (1 - s) * (1 - s) * y0 + 2 * (1 - s) * s * p1[1] + s * s * p2[1]];
const N = 80, P = [], cum = [0];
for (let i = 0; i <= N; i++) { P.push(bez(i / N)); if (i) cum.push(cum[i - 1] + moth_M.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
let xa = Infinity, xb = -Infinity, ya = Infinity, yb = -Infinity;
for (const [x, y] of P) { xa = moth_M.min(xa, x); xb = moth_M.max(xb, x); ya = moth_M.min(ya, y); yb = moth_M.max(yb, y); }
for (let y = moth_M.floor(ya - 6); y <= yb + 6; y++) for (let x = moth_M.floor(xa - 6); x <= xb + 6; x++) {
const qx = x + 0.5, qy = y + 0.5;
let j = 0, best = Infinity;
for (let i = 0; i <= N; i++) { const d2 = (P[i][0] - qx) ** 2 + (P[i][1] - qy) ** 2; if (d2 < best) { best = d2; j = i; } }
const d = moth_M.sqrt(best), s = j / N;
const a = P[moth_M.max(0, j - 1)], b = P[moth_M.min(N, j + 1)];
let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = moth_M.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
let nx = ty, ny = -tx; if (ny > 0) { nx = -nx; ny = -ny; }
const outer = (qx - P[j][0]) * nx + (qy - P[j][1]) * ny > 0;
if (j === 0 || j === N) continue;
const prof = moth_M.pow(moth_M.sin(moth_M.PI * moth_M.min(0.97, s * 1.04)), 0.75);
const w = s < 0.1 ? 0.7 : (outer ? 4.4 : 3) * prof;
if (d > w) continue;
if (d < 0.72) { L.p(x, y, s < 0.12 ? A[3] : A[5]); continue; }
const ph = cum[j] - d * 0.85;
if (((moth_M.floor(ph * 0.75) % 2) + 2) % 2) continue;
L.p(x, y, outer ? (d < w * 0.55 ? A[4] : A[3]) : (d < w * 0.55 ? A[3] : A[2]));
}
}
const moth_FORE = [[6, 50], [13, 40], [24, 29], [37, 19], [50, 12], [58, 8.5], [65, 8], [62.5, 12], [61.5, 20], [61, 30], [61, 42], [59, 54], [55, 63], [44, 68], [30, 68], [18, 64], [8, 58]];
const moth_SWIRL = [[40, 31, 2.6, 13], [24, 50, -2.2, 11], [57, 50, 1.8, 10], [52, 17, -1.5, 8], [16, 36, 1.4, 9]];
function moth_marble(u, v) {
let x = u, y = v;
for (const [cu, cv, k, r] of moth_SWIRL) {
const dx = x - cu, dy = y - cv, a = k * moth_M.exp(-(dx * dx + dy * dy) / (r * r)), ca = moth_M.cos(a), sa = moth_M.sin(a);
x = cu + dx * ca - dy * sa; y = cv + dx * sa + dy * ca;
}
return moth_M.sin(0.3 * (x * 0.55 - y * 0.84) + 1.2 * moth_M.sin(0.12 * (x * 0.84 + y * 0.55)) + 0.35 * moth_M.sin(0.25 * y + 0.18 * x));
}
const moth_CURL = [[40, 30, 2.5, 15], [22, 50, -1.9, 11]];
const moth_band = function (u, v) {
let x = u, y = v;
for (let n = 0; n < moth_CURL.length; n++) {
const q = moth_CURL[n], cu = q[0], cv = q[1], k = q[2], r = q[3];
const dx = x - cu, dy = y - cv, a = k * moth_M.exp(-(dx * dx + dy * dy) / (r * r)), ca = moth_M.cos(a), sa = moth_M.sin(a);
x = cu + dx * ca - dy * sa; y = cv + dx * sa + dy * ca;
}
const across = (x - 8) * 0.64 + (y - 56) * 0.77, along = (x - 8) * 0.77 - (y - 56) * 0.64;
return (across + 3.4 * moth_M.sin(along * 0.11 + 0.6)) / 9;
};
function moth_wings(W, H, bx, open, fx, fy, rot = 0, sq = 1, wrap = 0) {
const R = moth_R, root = [8, 56], N = W * H;
let sc = (0.9 + 0.1 * open) * sq, th = (1 - open) * 0.07 + rot, piv = 8;
if (wrap) { th = moth_M.PI - 0.12 * (1 - wrap); sc = 0.14 + 0.66 * wrap; piv = 27; }
const ct = moth_M.cos(th), st = moth_M.sin(th);
const kind = new Int8Array(N), band = new Int16Array(N), RU = new Float32Array(N), RV = new Float32Array(N);
const posed = rot || sq !== 1 || wrap, reach = posed ? 100 : 80, yEnd = moth_M.min(H, posed ? 116 : 100);
let x0 = W, x1 = -1, y0 = H, y1 = -1;
const inPoly = moth_inPoly, bandOf = moth_band, FORE = moth_FORE, floor = moth_M.floor, xs = moth_M.max(0, bx - reach), xe = moth_M.min(W - 1, bx + reach);
let ua = 1e9, ub = -1e9, va = 1e9, vb = -1e9;
for (const [ru, rv] of FORE) { const A = (ru - root[0]) * sc, B = rv - root[1], u = A * ct + B * st + piv, y = -A * st + B * ct + root[1]; ua = moth_M.min(ua, u); ub = moth_M.max(ub, u); va = moth_M.min(va, y); vb = moth_M.max(vb, y); }
const ya = moth_M.max(0, floor(va) - 1), ye = moth_M.min(yEnd - 1, moth_M.ceil(vb) + 1);
for (const side of wrap ? [1, -1] : [-1, 1]) {
const xa2 = moth_M.max(xs, floor(side > 0 ? bx + ua : bx - ub) - 1), xb2 = moth_M.min(xe, moth_M.ceil(side > 0 ? bx + ub : bx - ua) + 1);
for (let y = ya; y <= ye; y++) for (let x = xa2; x <= xb2; x++) {
const u = side * (x + 0.5 - bx); if (!wrap && u < 4) continue;
const du1 = u - piv, dv1 = y + 0.5 - root[1];
const ru = root[0] + (du1 * ct - dv1 * st) / sc, rv = root[1] + du1 * st + dv1 * ct;
if (ru < 5 || ru > 66 || rv < 7 || rv > 69 || !inPoly(FORE, ru, rv)) continue;
const i = y * W + x;
kind[i] = side < 0 ? 1 : 2; band[i] = floor(bandOf(ru, rv)); RU[i] = ru; RV[i] = rv;
if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
}
}
if (x1 < 0) return { idx: new Int32Array(0), col: [] };
x0 = moth_M.max(0, x0 - 2); y0 = moth_M.max(0, y0 - 2); x1 = moth_M.min(W - 1, x1 + 2); y1 = moth_M.min(H - 1, y1 + 2);
const D = new Uint8Array(N);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * W + x; if (kind[i]) D[i] = 9; }
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const i = y * W + x; if (!D[i]) continue;
D[i] = moth_M.min(D[i], x > 0 && kind[i - 1] === kind[i] ? D[i - 1] + 1 : 1, y > 0 && kind[i - W] === kind[i] ? D[i - W] + 1 : 1);
}
for (let y = y1; y >= y0; y--) for (let x = x1; x >= x0; x--) {
const i = y * W + x; if (!D[i]) continue;
D[i] = moth_M.min(D[i], x < W - 1 && kind[i + 1] === kind[i] ? D[i + 1] + 1 : 1, y < H - 1 && kind[i + W] === kind[i] ? D[i + W] + 1 : 1);
}
const V = new Uint8Array(N);
for (let y = y0; y <= moth_M.min(y1, H - 2); y++) for (let x = x0; x <= moth_M.min(x1, W - 2); x++) {
const i = y * W + x; if (!kind[i] || D[i] < 4) continue;
if ((kind[i + 1] === kind[i] && band[i + 1] !== band[i]) || (kind[i + W] === kind[i] && band[i + W] !== band[i])) V[i] = 1;
}
const V2 = V.slice();
for (let y = moth_M.max(1, y0); y <= moth_M.min(y1, H - 2); y++) for (let x = moth_M.max(1, x0); x <= moth_M.min(x1, W - 2); x++) {
const i = y * W + x; if (!V[i]) continue;
const n = V[i - W], so = V[i + W], we = V[i - 1], ea = V[i + 1];
if (n + so + we + ea === 2 && (n || so) && (we || ea)) {
const dy = n ? -W : W, dx = we ? -1 : 1;
if (!V[i + dy + dx]) V2[i] = 0;
}
}
const bw = x1 - x0 + 1, bh = y1 - y0 + 1, out = Layer(bw, bh), od = out.d;
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const i = y * W + x, k = kind[i]; if (!k) continue;
const b = ((band[i] % 2) + 2) % 2, d = D[i];
let c = b === 0 ? R.wr[3] : R.wb[3];
if (V2[i]) c = R.gold[3];
if (d <= 2) c = b === 0 ? R.wr[0] : R.wb[0];
else if (d === 3) c = b === 0 ? R.wr[1] : R.wb[1];
else if (d === 4 && moth_inPoly(moth_FORE, RU[i], RV[i] + 4)) c = R.gold[1];
const er = moth_M.hypot(RU[i] - 40, RV[i] - 30);
if (er < 4.6) c = er < 2 ? R.eye[0] : er < 2.9 ? R.wr[4] : er < 3.8 ? R.gold[3] : R.wb[0];
if (moth_M.abs(RU[i] - 39.4) < 0.6 && moth_M.abs(RV[i] - 29.4) < 0.6) c = R.wr[5];
if (RU[i] < 20 && d > 2) c = moth_bump(c, -1);
if (k === 2) c = moth_bump(c, -1);
od[(y - y0) * bw + x - x0] = c;
}
const add = [];
for (let y = moth_M.max(1, y0); y <= moth_M.min(y1, H - 3); y++) for (let x = moth_M.max(1, x0); x <= moth_M.min(x1, W - 2); x++) {
const i = y * W + x, k = kind[i]; if (!k) continue;
const j = (y - y0) * bw + x - x0, c = od[j];
if (k === 2 && (!kind[i + 1] || !kind[i - W])) { add.push([j, moth_mix(c, moth_C.rim, !kind[i + 1] ? 0.42 : 0.3)]); continue; }
const d = moth_M.hypot(x + 0.5 - fx, (y + 0.5 - fy) * 1.15);
if (d < 74 && (!kind[i + W] || !kind[i + 2 * W])) add.push([j, moth_mix(c, moth_C.warm, d < 48 ? 0.42 : 0.26)]);
else if (d < 56 && (!kind[i + 3 * W] || !kind[i + 5 * W])) add.push([j, moth_mix(c, moth_C.warm, d < 40 ? 0.2 : 0.12)]);
}
for (const [j, c] of add) od[j] = c;
out.outlineSel(0.8);
const idx = [], col = [];
for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const c = od[y * bw + x]; if (c) { idx.push((y + y0) * W + x + x0); col.push(c); } }
return { idx: Int32Array.from(idx), col };
}
function moth_light(L, lx, ly, rings, y0 = 0, y1 = L.h) {
const W = L.w, H = L.h, rmax = moth_M.max(...rings.map(r => r[0]));
const xa = moth_M.max(0, moth_M.floor(lx - rmax)), xb = moth_M.min(W, moth_M.ceil(lx + rmax));
const ya = moth_M.max(y0, moth_M.floor(ly - rmax)), yb = moth_M.min(y1, H, moth_M.ceil(ly + rmax));
const mask = moth_memo(`L|${W}|${H}|${lx}|${ly}|${rings.join(';')}|${y0}|${y1}`, () => {
const M = new Int8Array(W * H);
for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
const d = moth_M.hypot(x + 0.5 - lx, (y + 0.5 - ly) * 1.15);
let b = 0;
for (const [r, k] of rings) if (d < r - 4 || (d < r - 2 && dith(x, y)) || (d < r && dith4(x, y))) b = moth_M.max(b, k);
M[y * W + x] = b;
}
return M;
});
for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
const i = y * W + x, b = mask[i], c = L.d[i];
if (b && c) L.d[i] = moth_bump(c, b);
}
}
function moth_flame(L, x, y, fk) {
const C = moth_C, sw = [0, 0, 1, 0, -1, 0, 0, 1][fk % 8], tall = [0, 1, 0, 0, 1, 0, 1, 0][(fk * 3) % 8];
const fx = moth_M.floor(x);
L.p(fx, y + 4, C.flb).p(fx, y + 3, C.fl2);
L.p(fx - 1, y + 2, C.fl2).p(fx, y + 2, C.fl0).p(fx + 1, y + 2, C.fl2);
L.p(fx - 1, y + 1, C.fl2).p(fx, y + 1, C.fl0).p(fx + 1, y + 1, C.fl1);
L.p(fx, y, C.fl1).p(fx + sw, y - 1, C.fl2);
if (tall) L.p(fx + sw, y - 2, C.fl3);
}
function moth_noise(seed, W, H, cw, chh) {
const r = rnd(seed), gw = moth_M.ceil(W / cw) + 2, gh = moth_M.ceil(H / chh) + 2, g = new Float32Array(gw * gh);
for (let i = 0; i < g.length; i++) g[i] = r();
return (x, y) => {
const gx = x / cw, gy = y / chh, ix = moth_M.floor(gx), iy = moth_M.floor(gy), fx = moth_ease(gx - ix), fy = moth_ease(gy - iy), i = iy * gw + ix;
return (g[i] * (1 - fx) + g[i + 1] * fx) * (1 - fy) + (g[i + gw] * (1 - fx) + g[i + gw + 1] * fx) * fy;
};
}
function moth_map(L, x0, y0, rows, pal) {
rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = pal[row[i]]; if (c) L.p(x0 + i, y0 + j, c); } });
}
function moth_bg(L, W, H, cx, pane) {
const R = moth_R, P = R.pl, S = R.shelf, r = rnd(31);
const n1 = moth_noise(5, W, H, 30, 18), n2 = moth_noise(8, W, H, 11, 8);
for (let y = 0; y < 97; y++) for (let x = 0; x < W; x++) {
const v = n1(x, y) * 0.78 + n2(x, y) * 0.22 - (y < 9 ? 0.12 : 0);
L.d[y * W + x] = P[v > 0.64 ? 4 : v < 0.34 ? 2 : 3];
}
for (const [x0, y0, n, dir] of [[cx - 52, 6, 9, -1], [cx + 46, 4, 8, 1], [cx - 64, 40, 13, -1], [cx + 64, 60, 9, 1], [W - 12, 42, 11, -1]]) {
let x = x0, y = y0;
for (let i = 0; i < n; i++) {
const c = L.g(x, y); if (c) L.p(x, y, moth_bump(c, -1));
y++; if (r() < 0.45) x += dir;
}
}
moth_window(L, cx + 88, pane);
L.rect(0, 0, W, 3, S[2]).rect(0, 2, W, 1, S[3]).rect(0, 3, W, 1, P[1]);
for (let x = ((cx - 20) % 47) - 47; x < W; x += 47) L.rect(x, 0, 1, 3, S[1]);
moth_bookcase(L, 0, cx - 114, r);
moth_tools(L, cx - 112, 50);
const M = Layer(W, H), tx0 = cx + 76, ty = 82;
if (tx0 < W) {
const lx0 = cx + 100, sag = (x) => 41 + moth_M.round(3 * moth_M.sin(moth_M.PI * (x - lx0) / moth_M.max(1, W - lx0)));
for (let x = lx0; x < W; x++) L.p(x, sag(x), S[3]);
L.rect(lx0, 38, 2, 5, S[2]).p(lx0, 38, S[4]);
for (let sx = cx + 138, k = 0; sx + 12 <= W - 1; sx += 16, k++) {
if (k % 4 === 3) continue;
const top = sag(sx + 6) + 1, h = 14 + (sx % 3);
for (let y = top; y < top + h; y++) for (let x = sx; x < sx + 12; x++) {
const m = moth_marble((x - sx) * 2.2 + sx * 0.7, (y - top) * 2.2 + 18);
const mr = moth_marble((x + 1 - sx) * 2.2 + sx * 0.7, (y - top) * 2.2 + 18), md = moth_marble((x - sx) * 2.2 + sx * 0.7, (y + 1 - top) * 2.2 + 18);
let c = m > 0 ? R.wr[1] : R.wb[1];
if ((m > 0) !== (mr > 0) || (m > 0) !== (md > 0)) c = R.gold[1];
if (x === sx + 11 || y === top + h - 1) c = moth_bump(c, -1);
L.p(x, y, c);
}
L.rect(sx, top, 12, 1, R.paper[1]).p(sx + 2, top - 1, S[5]).p(sx + 9, top - 1, S[5]).p(sx + 2, top, S[4]).p(sx + 9, top, S[4]);
for (let y = top + 1; y < top + h + 1; y++) { const c = L.g(sx + 12, y); if (c && moth_lut()[c] && moth_lut()[c][0] === 'pl') L.p(sx + 12, y, moth_bump(c, -1)); }
}
M.rect(tx0, ty, W - tx0, 3, S[3]).rect(tx0, ty, W - tx0, 1, S[5]).rect(tx0, ty + 3, W - tx0, 2, S[2]).rect(tx0, ty + 5, W - tx0, 1, S[1]);
for (let lx = tx0 + 3; lx < W; lx += lx === tx0 + 3 ? 69 : 90) M.rect(lx, ty + 6, 3, 96 - ty - 6, S[2]).rect(lx, ty + 6, 1, 96 - ty - 6, S[3]);
moth_paste(M, cx + 84, ty);
moth_sewframe(M, cx + 100, ty);
if (cx + 172 < W) {
const x0 = cx + 146;
let y = ty;
for (const [ramp, w, h, dx] of [[R.bkB, 23, 4, 0], [R.bkR, 19, 3, 3], [R.bkO, 21, 4, 1], [R.bkG, 16, 3, 4], [R.bkP, 18, 3, 2]]) {
y -= h;
M.rect(x0 + dx, y, w, h, ramp[2]).rect(x0 + dx, y, w, 1, ramp[4]).rect(x0 + dx + w - 1, y + 1, 1, h - 1, ramp[1]).rect(x0 + dx + 2, y + 1, 1, h - 2, R.gold[1]).rect(x0 + dx + w - 4, y + 1, 1, h - 2, R.gold[0]);
}
if (cx + 196 < W) M.poly([[cx + 178, ty], [cx + 184, ty], [cx + 192, ty - 30], [cx + 187, ty - 31]], R.lea[2]).line(cx + 187, ty - 30, cx + 179, ty - 1, R.lea[4]);
}
M.outlineSel(0.62);
const add = [];
for (let y = 30; y < 96; y++) for (let x = tx0; x < W; x++) {
const c = M.g(x, y); if (!c) continue;
if (!M.g(x, y - 1)) add.push([x, y, moth_mix(c, moth_C.rim, 0.28)]);
else if (!M.g(x - 1, y)) add.push([x, y, moth_mix(c, moth_C.rim, 0.16)]);
}
for (const [x, y, c] of add) M.d[y * W + x] = c;
for (let y = ty + 6; y < 97; y++) for (let x = tx0; x < W; x++) { const c = L.g(x, y); if (c && !M.g(x, y)) L.p(x, y, moth_bump(c, -1)); }
L.put(M);
for (let i = 0; i < M.d.length; i++) if (M.d[i]) pane[i] = 0;
}
}
function moth_window(L, cx, pane) {
const R = moth_R, G = R.win, S = R.shelf, W = L.w;
const hw = 6, sp = 51, c = 3, rr = hw + c, bot = 72;
const inA = (x, y, o) => { const dx = x + 0.5 - cx, dy = y + 0.5 - sp; return dy >= 0 ? moth_M.abs(dx) < hw + o : (dx - c) ** 2 + dy * dy < (rr + o) ** 2 && (dx + c) ** 2 + dy * dy < (rr + o) ** 2; };
const hsh = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
for (let y = 37; y < bot; y++) for (let x = cx - hw - 5; x <= cx + hw + 5; x++) {
if (x < 0 || x >= W || !inA(x, y, 3.6)) continue;
const i = y * W + x, dx = x + 0.5 - cx;
if (!inA(x, y, 0)) {
if (!inA(x, y, 2.6)) L.d[i] = S[1];
else if (inA(x, y, 1.1)) L.d[i] = dx < 0 ? G[3] : G[2];
else L.d[i] = dx < 0 ? S[3] : S[2];
continue;
}
pane[i] = 1;
const p = x - cx + y, q = x - cx - y, mp = ((p % 5) + 5) % 5, mq = ((q % 5) + 5) % 5;
if (y === 59) { L.d[i] = S[1]; continue; }
let k = y < 49 ? 5 : y < 59 ? 4 : 3;
if (mp === 0 || mq === 0) { L.d[i] = G[k - 2]; continue; }
const v = hsh(moth_M.floor(p / 5), moth_M.floor(q / 5));
if (v < 0.16) k -= 1;
L.d[i] = G[k];
}
for (let y = 42; y < 53; y++) for (let x = cx - 7; x < cx + 4; x++) {
const i = y * W + x; if (!pane[i]) continue;
const d = moth_M.hypot(x + 0.5 - (cx - 2), y + 0.5 - 48), sh = moth_M.hypot(x + 0.5 - (cx - 0.9), y + 0.5 - 47.1);
if (d < 2.6) L.d[i] = sh > 2 ? moth_C.moon : G[6]; else if (d < 3.7) L.d[i] = G[6];
}
L.rect(cx - hw - 4, bot, 2 * hw + 8, 2, S[2]);
}
function moth_bookcase(L, x0, x1, r) {
const R = moth_R, S = R.shelf, ramps = [R.bkR, R.bkB, R.bkG, R.bkO, R.bkP];
if (x1 - x0 < 10) return;
L.rect(x0, 4, x1 - x0, 92, S[2]);
for (let x = x1 - 9; x > x0; x -= 9) L.rect(x, 4, 1, 92, S[1]);
L.rect(x0, 4, x1 - x0, 2, S[3]).rect(x0, 6, x1 - x0, 1, S[1]);
for (const base of [21, 37, 53, 69, 85]) {
const dim = base < 42 ? 1 : 0;
let x = x0 + 1;
while (x < x1 - 5) {
const roll = r(), ramp = ramps[moth_M.floor(r() * 5)];
if (roll < 0.07) { x += 2 + moth_M.floor(r() * 3); continue; }
if (roll < 0.17 && x + 11 < x1 - 3) {
let y = base;
const n = 2 + moth_M.floor(r() * 2);
for (let j = 0; j < n; j++) { const rp = ramps[moth_M.floor(r() * 5)], w = 9 - j + moth_M.floor(r() * 2), hh = 2 + (r() < 0.3 ? 1 : 0); L.rect(x + j % 2, y - hh, w, hh, rp[2 - dim]).rect(x + j % 2, y - hh, w, 1, rp[4 - dim * 2]).rect(x + j % 2 + w - 1, y - hh + 1, 1, hh - 1, rp[1 - dim]); y -= hh; }
x += 11; continue;
}
const w = 2 + moth_M.floor(r() * 3), h = 9 + moth_M.floor(r() * 6);
if (x + w > x1 - 4) break;
if (roll < 0.25 && x + w + 4 < x1 - 4) {
for (let j = 0; j < h; j++) { const xx = x + moth_M.round(j * 0.45); L.rect(xx, base - 1 - j, w, 1, j === h - 1 ? ramp[4 - dim * 2] : ramp[2 - dim]); L.p(xx + w - 1, base - 1 - j, ramp[1 - dim]); }
x += w + moth_M.round(h * 0.45); continue;
}
L.rect(x, base - h, w, h, ramp[2 - dim]).rect(x + w - 1, base - h, 1, h, ramp[1 - dim]).rect(x, base - h, w, 1, ramp[4 - dim * 2]);
if (!dim && r() < 0.45) L.rect(x, base - h + 2, w - 1, 1, R.gold[1]).rect(x, base - 3, w - 1, 1, R.gold[0]);
x += w;
}
L.rect(x0, base, x1 - x0, 2, S[3 - dim]).rect(x0, base, x1 - x0, 1, S[4 - dim]).rect(x0, base + 2, x1 - x0, 1, S[1]);
}
L.rect(x1 - 3, 4, 3, 92, S[3]).rect(x1 - 1, 4, 1, 92, S[4]).rect(x1 - 3, 4, 1, 92, S[2]);
}
function moth_tools(L, x0, y0) {
const R = moth_R, S = R.shelf, I = R.iron, P = R.paper;
if (x0 + 44 < 0) return;
L.rect(x0, y0, 44, 3, S[3]).rect(x0, y0, 44, 1, S[4]).rect(x0, y0 + 2, 44, 1, S[2]).rect(x0 + 1, y0 + 3, 44, 1, R.pl[1]);
for (const px of [x0 + 4, x0 + 9, x0 + 16, x0 + 21, x0 + 27, x0 + 30, x0 + 36, x0 + 40]) L.p(px, y0 + 1, S[5]);
const pal = { a: I[1], b: I[3], c: R.brass[2], h: I[4], w: S[2], v: S[3], p: P[1], q: P[0], t: R.lea[2], u: R.lea[1], k: S[1] };
moth_map(L, x0 + 1, y0 + 2, ['.aa...aa.', 'a..a.a..a', 'a..a.a..a', '.aaa.aaa.', '...aaa...', '...aca...', '...ahb...', '...ahb...', '...ahb...', '...ahb...', '...ahb...', '...ahb...', '...ah....', '...ah....', '...ah....', '....h....'], pal);
moth_map(L, x0 + 12, y0 + 3, ['.bbbbbbbhh.', 'aaaaaaaahhh', 'aaaaaaaaahh', '.aaaaaaaab.', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....wv.....', '....kk.....'], pal);
moth_map(L, x0 + 25, y0 + 1, ['..kk..', '.k..k.', 'k....k', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', 'pq..pq', '.q..pq', '.....q'], pal);
moth_map(L, x0 + 34, y0 + 1, ['.k...k..', '.w...w..', '.w...w..', '.w...w..', '.w...w..', '.w...w..', '.w..cc..', '.w..cc..', 'cc.tuut.', 'cc.tuut.', 'tut.tut.', 'tut.tut.', 'tut..u..', '.u......'], pal);
}
function moth_sewframe(L, x0, ty) {
const R = moth_R, S = R.shelf, P = R.paper, w = 33;
if (x0 > L.w) return;
L.rect(x0, ty - 4, w, 4, S[3]).rect(x0, ty - 4, w, 1, S[5]).rect(x0, ty - 1, w, 1, S[2]).rect(x0 + w - 1, ty - 3, 1, 3, S[2]);
for (const ux of [x0 + 3, x0 + w - 5]) {
L.rect(ux, ty - 33, 2, 29, S[4]).rect(ux + 1, ty - 33, 1, 29, S[2]);
for (let y = ty - 23; y < ty - 4; y += 2) L.p(ux, y, S[3]).p(ux + 1, y, S[1]);
L.rect(ux - 1, ty - 26, 4, 2, S[5]).rect(ux - 1, ty - 25, 4, 1, S[3]);
L.p(ux, ty - 34, S[5]).p(ux + 1, ty - 34, S[3]);
}
L.rect(x0 + 1, ty - 30, w - 2, 3, S[4]).rect(x0 + 1, ty - 30, w - 2, 1, S[5]).rect(x0 + 1, ty - 28, w - 2, 1, S[2]);
for (let i = 0; i < 4; i++) { const y = ty - 6 - i * 2; L.rect(x0 + 7, y, 19, 2, P[1]).rect(x0 + 7, y, 19, 1, P[2]).p(x0 + 25, y + 1, P[0]); }
L.poly([[x0 + 6, ty - 16], [x0 + 16, ty - 14], [x0 + 16, ty - 13], [x0 + 6, ty - 14]], P[3]);
L.poly([[x0 + 16, ty - 14], [x0 + 27, ty - 16], [x0 + 27, ty - 14], [x0 + 16, ty - 13]], P[2]);
for (const c of [x0 + 10, x0 + 16, x0 + 22]) {
for (let y = ty - 27; y < ty - 4; y++) if (y < ty - 16 || y > ty - 13) L.p(c, y, P[3]);
for (let i = 0; i < 4; i++) L.p(c, ty - 6 - i * 2, R.dye[3]);
}
}
function moth_paste(L, x0, ty) {
const R = moth_R, K = R.crock, P = R.paper, S = R.shelf;
if (x0 > L.w) return;
L.line(x0 + 7, ty - 9, x0 + 10, ty - 18, S[4]).p(x0 + 10, ty - 19, S[5]);
L.rect(x0 + 1, ty - 8, 9, 8, K[2]).rect(x0, ty - 6, 11, 4, K[2]);
L.rect(x0 + 1, ty - 7, 2, 6, K[3]).rect(x0, ty - 6, 1, 4, K[3]).rect(x0 + 8, ty - 7, 2, 6, K[1]).rect(x0 + 10, ty - 6, 1, 4, K[1]);
L.rect(x0, ty - 9, 11, 1, K[4]).rect(x0 + 1, ty - 9, 9, 1, P[4]).p(x0 + 2, ty - 9, P[5]);
L.rect(x0 + 1, ty - 4, 9, 1, K[1]).p(x0 + 1, ty - 4, K[2]);
}
function moth_book(L, cx) {
const R = moth_R, P = R.paper;
L.rect(cx - 13, 91, 27, 6, P[3]);
for (let y = 91; y < 97; y++) L.rect(cx - 13, y, 27, 1, (y & 1) ? P[2] : P[3]);
L.rect(cx - 13, 91, 27, 1, P[4]);
L.poly([[cx - 14, 88], [cx + 1, 90], [cx + 1, 91], [cx - 14, 90]], P[5]);
L.poly([[cx + 1, 90], [cx + 15, 88], [cx + 15, 90], [cx + 1, 91]], P[4]);
L.p(cx + 1, 90, P[2]);
L.outlineSel(0.7);
}
function moth_bench(L, W, H, cx) {
const R = moth_R, B = R.bench, C = moth_C, P = R.paper;
L.rect(0, 96, W, 3, B[3]).rect(0, 96, W, 1, B[4]).rect(0, 99, W, 1, B[5]).rect(0, 100, W, 1, B[2]).rect(0, 101, W, 1, B[0]);
L.rect(0, 102, W, H - 102, B[3]);
const r = rnd(9);
for (let x = 0; x < W; x += 3 + moth_M.floor(r() * 9)) L.p(x, 97 + moth_M.floor(r() * 2), B[2]);
for (let x = -((cx + 3) % 26); x < W; x += 26) { L.rect(x, 102, 1, H - 102, B[1]); L.rect(x + 1, 102, 1, H - 102, B[4]); }
for (let y = 105; y < H; y += 4) for (let x = (y * 7) % 11; x < W; x += 9 + (x * 3) % 7) L.rect(x, y, 3 + (x % 4), 1, B[2]);
L.rect(0, 117, W, 3, B[2]).rect(0, 117, W, 1, B[1]);
L.rect(cx - 22, 104, 45, 10, B[1]).rect(cx - 21, 105, 43, 8, B[3]).rect(cx - 21, 105, 43, 1, B[4]).rect(cx - 21, 112, 43, 1, B[2]);
L.rect(cx - 3, 108, 7, 2, R.brass[2]).rect(cx - 3, 108, 7, 1, R.brass[4]).p(cx - 4, 109, R.brass[1]).p(cx + 4, 109, R.brass[1]);
L.line(cx - 87, 97, cx - 86, 101, R.dye[3]).line(cx - 86, 102, cx - 84, 106, R.dye[2]).p(cx - 83, 107, R.dye[2]);
const k = cx - 44;
L.ell(k + 2, 96, 6.5, 1.8, R.brass[3]).rect(k - 4, 95, 13, 1, R.brass[4]).rect(k - 3, 97, 11, 1, R.brass[1]);
L.rect(k + 8, 93, 2, 1, R.brass[3]).p(k + 9, 94, R.brass[2]).p(k + 10, 94, R.brass[3]);
L.rect(k, 84, 4, 11, R.wax[4]).rect(k, 84, 1, 11, R.wax[5]).rect(k + 3, 84, 1, 11, R.wax[3]).rect(k, 84, 4, 1, R.wax[6]);
L.p(k + 2, 83, R.wax[1]).p(k + 2, 82, R.ant[0]);
L.rect(k - 1, 86, 1, 3, R.wax[5]).p(k - 1, 89, R.wax[4]).rect(k + 4, 85, 1, 2, R.wax[4]).p(k + 4, 87, R.wax[3]);
const g = cx - 64;
L.poly([[g, 88], [g + 10, 88], [g + 9, 96], [g + 1, 96]], R.cop[2]).rect(g + 1, 88, 3, 8, R.cop[3]).rect(g + 1, 89, 1, 6, R.cop[4]).rect(g + 7, 88, 2, 8, R.cop[1]);
L.rect(g - 1, 87, 12, 1, R.cop[4]).rect(g - 1, 88, 12, 1, R.cop[2]).rect(g, 87, 10, 1, P[3]).p(g + 1, 87, P[4]);
L.rect(g + 2, 88, 1, 3, P[3]).p(g + 2, 91, P[2]);
L.line(g + 6, 86, g + 11, 77, R.shelf[4]).line(g + 7, 86, g + 12, 77, R.shelf[3]).rect(g + 5, 86, 3, 1, R.ant[2]).rect(g + 11, 76, 2, 2, R.brass[3]);
L.rect(g + 10, 90, 2, 1, R.cop[2]).rect(g + 11, 91, 1, 3, R.cop[2]);
for (const [sx, dye] of [[cx - 80, 0], [cx - 89, 1]]) {
const ramp = dye ? R.dye : P;
L.rect(sx, 89, 7, 2, B[5]).rect(sx, 89, 7, 1, B[6]).rect(sx, 94, 7, 2, B[4]).rect(sx, 95, 7, 1, B[3]);
L.rect(sx + 1, 91, 5, 3, ramp[3]).rect(sx + 1, 91, 2, 3, ramp[4]).rect(sx + 5, 91, 1, 3, ramp[2]);
for (let x = sx + 1; x < sx + 6; x += 2) L.p(x, 92, ramp[2]);
}
for (let i = 0; i < 6; i++) { const sx = cx - 117 + (i % 2), sy = 95 - i * 2; L.rect(sx, sy, 20, 2, P[3]).rect(sx, sy, 20, 1, P[4]).p(sx + 19, sy + 1, P[2]).p(sx, sy + 1, P[2]); }
L.rect(cx - 112, 82, 11, 3, R.iron[3]).rect(cx - 112, 82, 11, 1, R.iron[5]).rect(cx - 102, 82, 1, 3, R.iron[2]).rect(cx - 109, 80, 5, 1, R.iron[4]).p(cx - 109, 81, R.iron[4]).p(cx - 105, 81, R.iron[3]);
moth_bookpress(L, cx - 163);
moth_press(L, cx + 47);
const q = cx + 78;
L.rect(q, 91, 15, 5, R.lea[3]).rect(q, 91, 15, 1, R.lea[5]).rect(q, 92, 15, 1, R.lea[4]).rect(q, 95, 15, 1, R.lea[1]);
for (let x = q + 2; x < q + 14; x += 4) L.p(x, 93, R.lea[2]);
L.ell(q + 15, 93.5, 2, 2.6, R.lea[2]).p(q + 15, 93, R.lea[0]).p(q + 16, 94, R.lea[4]).p(q + 14, 92, R.lea[5]);
L.poly([[q - 3, 97], [q + 4, 95.5], [q + 9, 96], [q + 7, 97]], R.dye[2]).rect(q - 2, 96, 5, 1, R.dye[3]);
L.poly([[q + 12, 97], [q + 18, 95.5], [q + 22, 96.5], [q + 20, 97]], R.lea[4]);
const d = cx + 127;
L.ell(d + 5, 96, 7, 1.6, R.brass[3]).rect(d - 1, 95, 13, 1, R.brass[4]).rect(d, 97, 11, 1, R.brass[1]);
L.p(d + 2, 94, C.gem).p(d + 3, 94, C.gem2).p(d + 2, 93, C.gemh).p(d + 6, 94, C.ruby).p(d + 7, 94, R.dye[3]).p(d + 5, 93, C.gem).p(d + 8, 93, C.gem2).p(d + 9, 94, C.gem2);
const tl = d + 15, ink = '#231c2c';
const tile = (x, y, ch, pw) => {
L.rect(x, y, 7, 7, P[5]).rect(x, y + 6, 7, 1, P[3]).rect(x + 6, y, 1, 7, P[3]).rect(x, y, 6, 1, P[6]);
L.rect(x, y, 7, 1, pw).rect(x, y, 1, 6, pw).p(x + 6, y, moth_mix(pw, P[3], 0.5));
L.text(x + 2, y + 1, ch, ink);
};
tile(tl, 89, 'A', '#ff7a2a');
tile(tl + 8, 89, 'E', '#6fe3ff');
L.rect(tl + 3, 95, 9, 2, P[4]).rect(tl + 3, 96, 9, 1, P[3]).rect(tl + 3, 95, 9, 1, '#c48bff').p(tl + 11, 96, P[2]);
}
function moth_bookpress(L, x0) {
const R = moth_R, B = R.bench, G = R.gold;
if (x0 + 37 < 0) return;
const f = Layer(L.w, L.h);
f.rect(x0, 92, 37, 4, B[4]).rect(x0, 92, 37, 1, B[6]).rect(x0, 95, 37, 1, B[2]);
let y = 92;
for (const [ramp, h, title] of [[R.bkG, 4, 0], [R.bkR, 7, 1], [R.bkB, 4, 0]]) {
y -= h;
f.rect(x0 + 5, y, 27, h, ramp[3]).rect(x0 + 5, y, 27, 1, ramp[4]).rect(x0 + 5, y + h - 1, 27, 1, ramp[1]).rect(x0 + 31, y, 1, h, ramp[2]);
f.rect(x0 + 7, y + 1, 1, h - 2, G[2]).rect(x0 + 29, y + 1, 1, h - 2, G[2]);
if (title) f.text(x0 + 10, y + 1, 'WORD', G[3]);
}
f.rect(x0 + 1, y - 3, 35, 3, B[4]).rect(x0 + 1, y - 3, 35, 1, B[6]).rect(x0 + 1, y - 1, 35, 1, B[2]);
for (const sx of [x0 + 2, x0 + 33]) {
f.rect(sx, y - 9, 2, 101 - y, B[5]).rect(sx + 1, y - 9, 1, 101 - y, B[3]);
for (let yy = y - 8; yy < y - 4; yy += 2) f.p(sx, yy, B[4]);
f.rect(sx - 1, y - 5, 4, 2, B[5]).rect(sx - 1, y - 5, 4, 1, B[7]).rect(sx - 3, y - 6, 2, 2, B[4]).rect(sx + 3, y - 6, 2, 2, B[4]).p(sx - 3, y - 6, B[6]).p(sx + 3, y - 6, B[6]);
f.p(sx, y - 10, B[6]).p(sx + 1, y - 10, B[4]);
}
f.outlineSel(0.65);
L.put(f);
}
function moth_press(L, p) {
const R = moth_R, I = R.iron, G = R.gold;
const f = Layer(L.w, L.h);
f.ell(p + 14, 76, 14, 10, I[3]).rect(p, 76, 29, 18, I[3]);
f.with('in', M => {
M.ell(p + 14, 77, 9, 6.5, '#000000').rect(p + 5, 77, 19, 17, '#000000');
});
for (let i = 0; i < f.d.length; i++) if (f.d[i] === '#000000') f.d[i] = null;
f.with('in', M => {
M.rect(p + 20, 60, 10, 36, I[2]);
M.rect(p, 60, 2, 36, I[4]);
M.ell(p + 14, 76, 14, 10, I[4], (x, y) => y < 70 && x < p + 18);
});
const lined = [];
for (let y = 64; y < 94; y++) for (let x = p; x <= p + 28; x++) {
if (!f.g(x, y)) continue;
const inner = !f.g(x + 1, y) || !f.g(x - 1, y) || !f.g(x, y + 1);
if (inner && x > p + 1 && x < p + 27 && y > 66) lined.push([x, y]);
}
for (const [x, y] of lined) if ((x + y) % 3) f.p(x, y, G[1]);
f.rect(p - 2, 93, 33, 4, I[3]).rect(p - 2, 93, 33, 1, I[5]).rect(p - 2, 96, 33, 1, I[1]).rect(p + 25, 94, 6, 2, I[2]);
f.rect(p + 11, 63, 7, 4, I[4]).rect(p + 11, 63, 7, 1, I[5]).rect(p + 16, 64, 2, 3, I[2]).p(p + 14, 65, G[3]);
f.rect(p + 13, 56, 3, 26, I[4]).rect(p + 15, 56, 1, 26, I[2]).rect(p + 13, 56, 1, 26, I[5]);
for (let y = 68; y < 81; y += 2) f.rect(p + 13, y, 3, 1, I[2]);
f.rect(p + 2, 56, 25, 2, I[4]).rect(p + 2, 56, 25, 1, I[5]);
f.ell(p + 2, 57, 2.2, 2.2, I[4]).ell(p + 27, 57, 2.2, 2.2, I[3]).p(p + 1, 56, I[6]).p(p + 26, 56, I[4]);
f.rect(p + 6, 81, 17, 3, I[4]).rect(p + 6, 81, 17, 1, I[5]).rect(p + 6, 83, 17, 1, I[2]);
f.rect(p + 7, 84, 15, 1, R.lea[3]).rect(p + 7, 85, 15, 6, R.paper[3]).rect(p + 7, 91, 15, 2, R.lea[2]);
for (let y = 86; y < 91; y += 2) f.rect(p + 7, y, 15, 1, R.paper[2]);
f.rect(p + 21, 85, 1, 6, R.paper[1]);
const mr = [];
for (let y = 54; y < 97; y++) for (let x = p - 2; x <= p + 32; x++) { const c = f.g(x, y); if (c && !f.g(x + 1, y)) mr.push([x, y, moth_mix(c, moth_C.rim, 0.24)]); }
for (const [x, y, c] of mr) f.p(x, y, c);
f.outlineSel(0.65);
L.put(f);
}
const moth_hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function moth_gLine(M, W, H, x0, y0, x1, y1) {
x0 = moth_M.round(x0); y0 = moth_M.round(y0); x1 = moth_M.round(x1); y1 = moth_M.round(y1);
const dx = moth_M.abs(x1 - x0), dy = -moth_M.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
let e = dx + dy;
for (;;) {
if (x0 >= 0 && y0 >= 0 && x0 < W && y0 < H) M[y0 * W + x0] = 1;
if (x0 === x1 && y0 === y1) break;
const e2 = 2 * e;
if (e2 >= dy) { e += dy; x0 += sx; }
if (e2 <= dx) { e += dx; y0 += sy; }
}
}
function moth_gRect(M, W, H, x0, y0, x1, y1) {
moth_gLine(M, W, H, x0, y0, x1, y0); moth_gLine(M, W, H, x0, y1, x1, y1);
moth_gLine(M, W, H, x0, y0, x0, y1); moth_gLine(M, W, H, x1, y0, x1, y1);
}
function moth_gStamp(M, W, H, x0, y0, rows, fx = 1, fy = 1, sc = 1) {
rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '1') for (let b = 0; b < sc; b++) for (let a = 0; a < sc; a++) {
const x = x0 + (i * sc + a) * fx, y = y0 + (j * sc + b) * fy; if (x >= 0 && y >= 0 && x < W && y < H) M[y * W + x] = 1;
} });
}
function moth_gild(L, M, G, shadow) {
const W = L.w, H = L.h, d = L.d;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x;
if (M[i]) {
const lit = (x > 0 && !M[i - 1]) || (y > 0 && !M[i - W]);
d[i] = moth_hash(x, y, 5) < 0.08 ? G[5] : lit ? G[4] : G[3];
} else if ((x > 0 && M[i - 1]) || (y > 0 && M[i - W]) || (x > 0 && y > 0 && M[i - W - 1])) d[i] = shadow;
}
}
const moth_STAMP = [
'1.............1',
'.1....1.1....1.',
'..1..1...1..1..',
'111111.1.111111',
'1....11.11....1',
'1.11..111..11.1',
'1.1.1.111.1.1.1',
'.1....111....1.',
'..1111.1.1111..',
'..1..11111..1..',
'..1...111...1..',
'...111.1.111...',
'.......1.......',
];
const moth_FLEURON = [
'111.1....',
'1.1.1....',
'111..1...',
'..1...1..',
'1..11..1.',
'.1...1...',
'..1...1..',
'...1.....',
'....1....',
];
const moth_DOORS = new Map();
function moth_coverTex(W, H) {
const key = W + 'x' + H;
let v = moth_DOORS.get(key);
if (!v) {
if (moth_DOORS.size > 3) moth_DOORS.clear();
const base = moth_coverBase(W, H), dk = [base.d, null, null];
for (const k of [1, 2]) { const a = new Array(W * H); for (let i = 0; i < W * H; i++) a[i] = moth_bump(base.d[i], -k); dk[k] = a; }
v = dk; moth_DOORS.set(key, v);
}
return v;
}
function moth_coverBase(W, H) {
{
const R = moth_R, O = R.ox, G = R.gold, B = R.brass, L = Layer(W, H), d = L.d, m = moth_M.min(W, H);
const n1 = moth_noise(17, W, H, moth_M.max(14, W / 6), moth_M.max(14, H / 5)), n2 = moth_noise(29, W, H, 7, 6);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const v = n1(x, y) * 0.85 + n2(x, y) * 0.15, sheen = 1 - (x / W * 0.7 + y / H);
let k = 3 + (v > 0.68 ? 1 : v < 0.25 ? -1 : 0) + (sheen > 0.6 || (sheen > 0.54 && dith4(x, y)) ? 1 : 0);
const g = moth_hash(x, y, 1), g2 = moth_hash(x, y + 1, 1);
if (g < 0.045) k -= 1; else if (g2 < 0.045 && moth_hash(x, y, 8) < 0.5) k += 1;
d[y * W + x] = O[moth_M.max(1, moth_M.min(6, k))];
}
for (let x = 0; x < W; x++) { d[x] = O[0]; d[W + x] = O[6]; d[(H - 1) * W + x] = O[0]; d[(H - 2) * W + x] = O[1]; if (moth_hash(x, 0, 3) < 0.3) d[2 * W + x] = O[5]; }
for (let y = 0; y < H; y++) { d[y * W] = O[0]; d[y * W + W - 1] = O[0]; d[y * W + W - 2] = O[1]; }
const gx = moth_M.max(4, moth_M.round(W * 0.05));
for (let y = 1; y < H - 1; y++) { d[y * W + 1] = O[5]; d[y * W + gx] = O[0]; d[y * W + gx + 1] = O[1]; d[y * W + gx - 1] = O[5]; d[y * W + gx + 2] = O[4]; }
const sr = moth_M.ceil(m * 0.09), sr2 = (m * 0.09) ** 2;
for (const [cx0, cy0] of [[0, 0], [W, 0], [0, H], [W, H]]) for (let y = moth_M.max(0, cy0 - sr); y < moth_M.min(H, cy0 + sr); y++) for (let x = moth_M.max(0, cx0 - sr); x < moth_M.min(W, cx0 + sr); x++) {
if ((x - cx0) ** 2 + (y - cy0) ** 2 < sr2 && moth_hash(x, y, 9) < 0.35) d[y * W + x] = moth_bump(d[y * W + x], 1);
}
for (let y = 0; y < H; y++) for (let x = W - 4; x < W; x++) if (moth_hash(x, y, 4) < 0.18) d[y * W + x] = moth_bump(d[y * W + x], 1);
const M = new Uint8Array(W * H), e = moth_M.max(7, moth_M.round(m * 0.075)), l0 = gx + e - 2;
const fx0 = l0, fy0 = e, fx1 = W - 1 - e, fy1 = H - 1 - e;
const zs = m >= 150 ? 2 : 1;
moth_gRect(M, W, H, fx0, fy0, fx1, fy1);
moth_gRect(M, W, H, fx0 + 4, fy0 + 4, fx1 - 4, fy1 - 4);
for (let x = fx0 + 3; x <= fx1 - 3; x += 3) { M[(fy0 + 2) * W + x] = 1; M[(fy1 - 2) * W + x] = 1; }
for (let y = fy0 + 3; y <= fy1 - 3; y += 3) { M[y * W + fx0 + 2] = 1; M[y * W + fx1 - 2] = 1; }
moth_gRect(M, W, H, fx0 + 7, fy0 + 7, fx1 - 7, fy1 - 7);
const fi = 9;
moth_gStamp(M, W, H, fx0 + fi, fy0 + fi, moth_FLEURON, 1, 1, zs); moth_gStamp(M, W, H, fx1 - fi, fy0 + fi, moth_FLEURON, -1, 1, zs);
moth_gStamp(M, W, H, fx0 + fi, fy1 - fi, moth_FLEURON, 1, -1, zs); moth_gStamp(M, W, H, fx1 - fi, fy1 - fi, moth_FLEURON, -1, -1, zs);
const cxm = moth_M.round((fx0 + fx1) / 2), cym = moth_M.round((fy0 + fy1) / 2);
const a = moth_M.max(14, moth_M.round((fx1 - fx0) * 0.2)), b = moth_M.max(14, moth_M.round(moth_M.min((fy1 - fy0) * 0.26, a * 1.3)));
for (const o of [0, 3]) {
moth_gLine(M, W, H, cxm, cym - b + o, cxm + a - o, cym); moth_gLine(M, W, H, cxm + a - o, cym, cxm, cym + b - o);
moth_gLine(M, W, H, cxm, cym + b - o, cxm - a + o, cym); moth_gLine(M, W, H, cxm - a + o, cym, cxm, cym - b + o);
}
for (const [px, py] of [[cxm, cym - b - 3 - zs], [cxm, cym + b + 3 + zs], [cxm - a - 3 - zs, cym], [cxm + a + 3 + zs, cym]]) moth_gStamp(M, W, H, px - moth_M.floor(3 * zs / 2), py - moth_M.floor(3 * zs / 2), ['.1.', '111', '.1.'], 1, 1, zs);
moth_gStamp(M, W, H, cxm - moth_M.floor(15 * zs / 2), cym - moth_M.floor(13 * zs / 2), moth_STAMP, 1, 1, zs);
const bi = 11 + (zs - 1) * 2;
for (let x = fx0 + bi; x <= fx1 - bi; x++) { d[(fy0 + bi) * W + x] = O[1]; d[(fy0 + bi + 1) * W + x] = O[4]; d[(fy1 - bi) * W + x] = O[1]; }
for (let y = fy0 + bi; y <= fy1 - bi; y++) { d[y * W + fx0 + bi] = O[1]; d[y * W + fx0 + bi + 1] = O[4]; d[y * W + fx1 - bi] = O[1]; }
moth_gild(L, M, G, O[1]);
const cs = moth_M.max(8, moth_M.round(m * 0.1));
for (const top of [1, 0]) for (let j = 0; j < cs; j++) for (let i = 0; i < cs - j; i++) {
const x = W - 1 - i, y = top ? j : H - 1 - j;
const edge = i + j === cs - 1 || i === cs - j - 1, k = edge ? 1 : (i === 0 || (top ? j === 0 : j === 0)) ? (top ? 4 : 2) : 3;
d[y * W + x] = B[k + (moth_hash(x, y, 7) < 0.1 ? 1 : 0)];
}
for (const top of [1, 0]) { const rx = W - 1 - moth_M.round(cs * 0.3), ry = top ? moth_M.round(cs * 0.3) : H - 1 - moth_M.round(cs * 0.3); d[ry * W + rx] = B[6]; d[ry * W + rx + 1] = B[1]; d[(ry + 1) * W + rx] = B[1]; }
const cy = moth_M.round(H / 2), sh = moth_M.max(6, moth_M.round(m * 0.05)), sw = moth_M.max(10, moth_M.round(m * 0.09));
for (let y = cy - sh; y <= cy + sh; y++) for (let x = W - sw - 6; x < W; x++) {
const yy = y - (cy - sh), top = yy === 0, bot = y === cy + sh;
d[y * W + x] = top ? O[5] : bot ? O[0] : yy === 1 || y === cy + sh - 1 ? (x % 3 ? O[2] : R.vel[3]) : O[2];
}
for (let y = cy - sh; y <= cy + sh; y++) d[y * W + W - sw - 6] = O[1];
const px0 = W - sw, ph = moth_M.round(sh * 1.4);
for (let y = cy - ph; y <= cy + ph; y++) for (let x = px0; x < W; x++) {
const t = y === cy - ph, bt = y === cy + ph, lf = x === px0;
let k = t || lf ? 5 : bt ? 1 : x === W - 1 ? 2 : 3;
if (y === cy && x > px0 + 2 && x < W - 2) k = 0;
if ((y === cy - 1) && x > px0 + 2 && x < W - 2) k = 2;
d[y * W + x] = B[k];
}
for (const yy of [cy - ph + 2, cy + ph - 2]) { d[yy * W + px0 + 2] = B[6]; d[yy * W + px0 + 3] = B[2]; }
return L;
}
}
function door_moth(W, H, p) {
const L = Layer(W, H), tx = moth_coverTex(W, H);
if (p >= 1) return L;
p = moth_M.max(0, p);
const th = p < 0.2 ? 0.07 * moth_M.sin(moth_M.PI * p / 0.2) : (moth_M.PI / 2) * moth_M.pow((p - 0.2) / 0.8, 1.15);
const c = moth_M.cos(th), s = moth_M.sin(th), f = 1.7 * moth_M.max(W, H), cy = H / 2;
const td = tx[th > 1.0 ? 2 : th > 0.45 ? 1 : 0], d = L.d;
if (th < 1e-6) { for (let i = 0; i < W * H; i++) d[i] = td[i]; return L; }
const edge = moth_R.ox[6], edge2 = moth_R.ox[1];
for (let x = 0; x < W; x++) {
const X = x + 0.5, den = c * f - X * s;
if (den <= 0) break;
const u = X * f / den;
if (u >= W) break;
const ui = u | 0, k = (f + u * s) / f;
const lip = u >= W - 1.6 ? edge : u >= W - 3 ? edge2 : null;
for (let y = 0; y < H; y++) {
const v = cy + (y + 0.5 - cy) * k;
if (v < 0 || v >= H) continue;
const vi = v | 0;
d[y * W + x] = lip && !(vi === 0 || vi === H - 1) ? lip : td[vi * W + ui];
}
}
return L;
}
function moth_piece(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) L.d[y * w + x] = fn(x, y) || null; return L; }
function kit_moth() {
return moth_memo('kit', () => {
const R = moth_R, O = R.ox, N = R.nv, Cl = R.cl, Wd = R.wal, G = R.gold, B = R.brass, V = R.vel, D = R.dye, ink = '#231c2c';
const h = moth_hash;
const wall = moth_piece(48, 48, (x, y) => {
const a = (x + y) % 24, b = (x - y + 48) % 24;
if (a === 0 && b === 0) return G[0];
if (a === 0 || b === 0) return Cl[0];
if (a === 1 || b === 23) return Cl[3];
const w = (y & 1) ? ((x + (y >> 1) * 3) % 6 === 0) : ((x + 3 + (y >> 1) * 3) % 6 === 0);
return w ? Cl[3] : h(x, y, 11) < 0.07 ? Cl[1] : Cl[2];
});
const bead = [[1, 2, 2, 1], [1, 3, 2, 1], [0, 2, 1, 0]];
const trim = moth_piece(32, 12, (x, y) => {
if (y === 0) return O[0];
if (y === 1) return O[6];
if (y === 2) return O[3];
if (y === 3) return h(x, 3, 2) < 0.12 ? G[5] : G[4];
if (y === 4) return O[1];
if (y >= 5 && y <= 7) {
const k = bead[y - 5][x % 4], red = (x >> 2) & 1;
return red ? [D[1], D[3], D[4], D[5]][k] : [V[1], V[3], V[4], V[5]][k];
}
if (y === 8) return O[0];
if (y === 9) return h(x, 9, 2) < 0.12 ? G[5] : G[3];
if (y === 10) return O[2];
return '#07050a';
});
const shelf = moth_piece(32, 12, (x, y) => {
const sx = x - 15, sy = y - 6, ax = moth_M.abs(sx), ay = moth_M.abs(sy);
if (ax <= 1 && ay <= 1) return sx + sy === 0 ? B[1] : sx + sy < 0 ? B[5] : B[3];
if ((ax === 2 && ay <= 1) || (ay === 2 && ax <= 1)) return sx > 0 || sy > 0 ? Wd[5] : Wd[1];
if (y === 0) return Wd[4];
if (y === 1) return Wd[5];
if (y === 2) return Wd[7];
if (y === 3) return Wd[5];
if (y === 10) return Wd[1];
if (y === 11) return '#060406';
const gr = moth_M.sin((x + 3) * 0.39 + y * 1.7) + moth_M.sin(x * 0.196 * 2 + y * 0.9);
return gr > 1.3 ? Wd[4] : gr < -1.25 ? Wd[2] : Wd[3];
});
const cover = (on) => {
const S = 28, L = Layer(S, S), M = new Uint8Array(S * S), d = L.d;
for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
const e = moth_M.min(x, y, S - 1 - x, S - 1 - y), tl = (x <= y ? x : y) === e && (x === e ? y < S - 1 - e : x < S - 1 - e) && (x === e || y === e);
let c;
if (e === 0) c = on ? G[2] : O[0];
else if (e === 1) c = tl ? (on ? G[4] : O[6]) : (on ? G[1] : O[1]);
else if (e === 2) c = tl ? O[5] : O[2];
else if (e < 9) c = on ? O[4] : O[3];
else c = on ? O[3] : O[2];
if (e >= 3 && e < 9 && (x < 9 || x > S - 10) && (y < 9 || y > S - 10) && h(x, y, on ? 13 : 12) < 0.12) c = moth_bump(c, 1);
d[y * S + x] = c;
}
moth_gRect(M, S, S, 4, 4, S - 5, S - 5);
if (on) moth_gRect(M, S, S, 3, 3, S - 4, S - 4);
for (const [cx2, cy2, fx, fy] of [[6, 6, 1, 1], [S - 7, 6, -1, 1], [6, S - 7, 1, -1], [S - 7, S - 7, -1, -1]]) moth_gStamp(M, S, S, cx2, cy2, on ? ['11.', '1.1', '.1.'] : ['1.', '.1'], fx, fy);
moth_gild(L, M, on ? [G[1], G[2], G[3], G[4], G[5], G[5]] : G, on ? O[2] : O[1]);
for (let i = 8; i < S - 8; i++) { d[7 * S + i] = O[1]; d[8 * S + i] = O[on ? 5 : 4]; d[i * S + 7] = O[1]; d[i * S + 8] = O[on ? 5 : 4]; d[(S - 8) * S + i] = O[on ? 5 : 4]; d[i * S + S - 8] = O[on ? 5 : 4]; }
return L;
};
const tag = moth_piece(16, 12, (x, y) => {
const e = moth_M.min(x, y, 15 - x, 11 - y);
if (e === 0) return B[0];
if ((x === 2 || x === 13) && (y === 2 || y === 9)) return B[6];
if (e === 1) return (x === 1 || y === 1) && x < 15 && y < 11 ? B[5] : B[2];
if (e === 2) return (x === 2 || y === 2) ? B[4] : B[3];
if (x === 3 || x === 12) return V[3];
return y === 3 ? V[4] : h(x % 9, y, 3) < 0.05 ? V[4] : V[5];
});
const caseL = moth_piece(48, 48, (x, y) => {
const r = 47 - x, b = 47 - y, grain = (x * 5 + y * 11) % 29 === 0 || (x * 13 + (y >> 2)) % 31 === 0;
if (x === 0 || r === 0 || y === 0 || b === 0) return Wd[0];
const cap = (x < 5 || r < 5) && x > 1 && r > 1;
if (y === 1) return cap ? B[5] : Wd[7];
if (y === 2) return cap ? B[3] : Wd[5];
if (y === 3) return cap ? B[1] : Wd[1];
if (b <= 11) {
if (b === 11) return Wd[7];
if (b === 10) return Wd[5];
if (b === 9) return Wd[1];
if (b === 1) return '#070506';
if (b === 2) return Wd[1];
return grain ? Wd[2] : Wd[4];
}
const hy = y >= 15 && y <= 19 ? y - 15 : y >= 29 && y <= 33 ? y - 29 : -1;
if (hy >= 0 && x >= 6 && x <= 11) return x === 11 ? (hy === 0 ? B[6] : hy === 4 ? B[1] : B[4]) : hy === 0 ? B[5] : hy === 4 ? B[1] : (x === 8 && hy === 2) ? B[1] : B[3];
if (y >= 28 && y <= 34 && r >= 4 && r <= 8) {
const ky = y - 28, kx = r - 4;
if ((kx === 2 && (ky === 2 || ky === 3)) || (ky === 4 && kx >= 1 && kx <= 3 && kx !== 1 && kx !== 3)) return '#0a0608';
return ky === 0 || kx === 4 ? B[5] : ky === 6 || kx === 0 ? B[1] : B[3];
}
if (y <= 13 && x > 11 && r > 11) {
if (y === 4) return Wd[2];
if (y === 13) return Wd[6];
return grain ? Wd[2] : Wd[3];
}
if (b <= 13 && x > 11 && r > 11) return b === 13 ? Wd[1] : Wd[5];
if (x <= 11 || r <= 11 || y <= 13) {
if (x === 1) return Wd[6];
if (r === 1) return Wd[2];
if (x === 11) return Wd[1];
if (r === 11) return Wd[5];
return grain ? Wd[2] : Wd[3];
}
if (y === 14 || x === 12) return y === 14 ? Wd[1] : '#262a3c';
if (y === 15 && x > 12) return x === 13 ? '#3a4058' : x % 9 < 6 ? '#262a3c' : '#1c1e2c';
if (y === 16 || x === 13) return Cl[1];
if (r === 12) return Wd[0];
return Cl[0];
});
const ps = 48, pc = 14;
const panel = (() => {
const L = Layer(ps, ps), M = new Uint8Array(ps * ps), d = L.d;
for (let y = 0; y < ps; y++) for (let x = 0; x < ps; x++) {
const e = moth_M.min(x, y, ps - 1 - x, ps - 1 - y), tl = (x === e || y === e) && x + y < ps - 1;
let c;
if (e === 0) c = N[0];
else if (e === 1) c = tl ? N[6] : N[1];
else if (e === 2) c = tl ? N[4] : N[2];
else if (e === 4 || e === 5) {
const along = (moth_M.min(x, ps - 1 - x) === e ? y : x), ph = (along + (e === 5 ? 1 : 0)) % 4;
c = ph === 0 || ph === 1 && e === 4 ? (tl ? V[3] : V[2]) : ph === 3 && e === 4 ? N[1] : N[3];
} else if (e < 8) c = N[3];
else c = N[2];
if (e >= 13 && h(x % 20, y % 20, 21) < 0.03) c = N[1];
d[y * ps + x] = c;
}
moth_gRect(M, ps, ps, 8, 8, ps - 9, ps - 9);
moth_gild(L, M, G, N[1]);
for (let i = 11; i < ps - 11; i++) { d[11 * ps + i] = N[1]; d[12 * ps + i] = N[4]; d[i * ps + 11] = N[1]; d[i * ps + 12] = N[4]; }
for (const [fx, fy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) {
const x = fx ? ps - 1 - i : i, y = fy ? ps - 1 - j : j, edge = i + j === 6;
d[y * ps + x] = edge ? B[1] : (i === 0 || j === 0) ? (fx || fy ? B[3] : B[5]) : B[4];
if (i === 2 && j === 2) d[y * ps + x] = B[6];
}
return L;
})();
const tabOf = (on) => moth_piece(24, 17, (x, y) => {
const r = 23 - x;
if ((y === 0 && (x < 2 || r < 2)) || (y === 1 && (x < 1 || r < 1))) return null;
const P = on ? V : O, gold = on ? G[3] : G[2];
if (y === 0 || x === 0 || r === 0 || (y === 1 && (x === 1 || r === 1))) return on ? V[0] : O[0];
if (y === 1 || x === 1) return on ? V[6] : O[6];
if (r === 1) return on ? V[2] : O[1];
if (y === 3 || x === 3 || r === 3) return y >= 3 && x >= 3 && r >= 3 ? gold : on ? V[5] : O[4];
if (y === 16) return on ? V[3] : O[1];
return on ? (h(x % 12, y, 4) < 0.05 ? V[4] : V[5]) : (y === 2 || x === 2 ? O[4] : O[3]);
});
const btn = moth_piece(24, 18, (x, y) => {
const r = 23 - x, b = 17 - y;
if (x === 0 || r === 0 || y === 0 || b === 0) return (x === 0 || r === 0) && (y === 0 || b === 0) ? null : B[0];
if (b === 1) return B[1];
if (b === 2) return B[2];
if ((x === 2 || r === 2) && (y === 2 || b === 4)) return y === 2 ? B[6] : B[2];
if (y === 1) return B[6];
if (x === 1) return B[6];
if (r === 1) return B[3];
if (b === 3) return B[3];
if (y === 2) return (x + 3) % 7 < 4 ? B[6] : B[5];
if (b === 4) return B[4];
return h(x % 12, y, 6) < 0.03 ? B[6] : B[5];
});
return {
wall: { L: wall, cut: 0 },
trim: { L: trim, cut: 0 },
shelf: { L: shelf, cut: 0 },
slot: { L: cover(false), cut: 9 },
slotOn: { L: cover(true), cut: 9 },
tag: { L: tag, cut: 4 },
case: { L: caseL, cut: [20, 14, 20, 14] },
panel: { L: panel, cut: pc },
tab: { L: tabOf(false), cut: 6 },
tabOn: { L: tabOf(true), cut: 6 },
btn: { L: btn, cut: 6 },
col: { text: '#ecdfc4', dim: '#b4a184', title: '#e2b866', price: ink, tab: '#ecdfc4', tabOn: ink, btn: ink, accent: '#d8b062' },
};
});
}
const home_moth_M = Math;
const home_moth_cl = (v, a, b) => v < a ? a : v > b ? b : v;
const home_moth_in = (d, r, x, y) => d < r - 4 || (d < r - 2 && dith(x, y)) || (d < r && dith4(x, y));
function home_moth(W, H, where) {
return where === 'game' ? home_moth_game(W, H) : home_moth_menu(W, H);
}
function home_moth_lightRings(lit, W, H, lx, ly, rings, o = {}) {
const M = home_moth_M, ky = o.ky || 1.15, kyUp = o.kyUp || ky, rmax = rings[0][0];
const xa = M.max(0, M.floor(lx - rmax)), xb = M.min(W, M.ceil(lx + rmax));
const ya = M.max(o.y0 || 0, M.floor(ly - rmax / kyUp)), yb = M.min(o.y1 || H, H, M.ceil(ly + rmax / ky));
const cone = o.cone, add = o.add || 1;
for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
const dx = x + 0.5 - lx, dy = y + 0.5 - ly, d = M.hypot(dx, dy * (dy < 0 ? kyUp : ky));
let b = 0;
for (const [r, k] of rings) if (home_moth_in(d, r, x, y)) { b = k; }
if (!b) continue;
if (cone) {
const e = -dy - M.abs(dx) * cone.s - cone.o;
if (e > 2 || (e > 0 && dith(x, y))) b = M.max(0, b - cone.loss);
}
lit[y * W + x] += b * add;
}
}
function home_moth_fill(L, x, y, w, h, c) {
const W = L.w, x0 = home_moth_M.max(0, x), x1 = home_moth_M.min(W, x + w), y0 = home_moth_M.max(0, y), y1 = home_moth_M.min(L.h, y + h), d = L.d;
for (let yy = y0; yy < y1; yy++) d.fill(c, yy * W + x0, yy * W + x1 < yy * W + x0 ? yy * W + x0 : yy * W + x1);
return L;
}
function home_moth_outline(L, x0, y0, x1, y1, k = 0.72, ink = '#0b0a10') {
const W = L.w, d = L.d, add = [], M = home_moth_M;
x0 = M.max(0, x0); y0 = M.max(0, y0); x1 = M.min(W, x1); y1 = M.min(L.h, y1);
for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
const i = y * W + x; if (d[i]) continue;
const n = (y > 0 && d[i - W]) || (x > 0 && d[i - 1]) || (x < W - 1 && d[i + 1]) || (y < L.h - 1 && d[i + W]);
if (n) add.push(i, mix(n, ink, k));
}
for (let j = 0; j < add.length; j += 2) d[add[j]] = add[j + 1];
return L;
}
const home_moth_PC = new Map();
function home_moth_post(c, b, rk, mk, fk) {
if (!c) return c;
if (!rk && !mk && !fk) return b ? moth_bump(c, b) : c;
const key = (((b + 16) * 128 + home_moth_M.round(rk * 100)) * 128 + home_moth_M.round(mk * 100)) * 128 + home_moth_M.round((fk || 0) * 100);
let m = home_moth_PC.get(c);
if (!m) { m = new Map(); home_moth_PC.set(c, m); }
let v = m.get(key);
if (v === undefined) {
v = b ? moth_bump(c, b) : c;
if (rk) v = mix(v, moth_C.rim, rk);
if (mk) v = mix(v, moth_C.rim2, mk);
if (fk) v = mix(v, '#0a080c', fk);
m.set(key, v);
}
return v;
}
function home_moth_plaster(L, W, y0, y1, seed) {
const P = moth_R.pl, n1 = moth_noise(seed, W, y1 + 2, 46, 26), n2 = moth_noise(seed + 3, W, y1 + 2, 13, 9), r = rnd(seed + 7);
for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) {
const v = n1(x, y) * 0.8 + n2(x, y) * 0.2;
L.d[y * W + x] = P[v > 0.76 ? 4 : v < 0.31 ? 2 : 3];
}
const n = home_moth_M.round(W * (y1 - y0) / 5000);
for (let k = 0; k < n; k++) {
let x = home_moth_M.floor(r() * W), y = y0 + home_moth_M.floor(r() * (y1 - y0 - 12));
const len = 6 + home_moth_M.floor(r() * 10), dir = r() < 0.5 ? -1 : 1;
for (let i = 0; i < len && y < y1; i++) { const c = L.g(x, y); if (c) L.p(x, y, moth_bump(c, -1)); y++; if (r() < 0.45) x += dir; }
}
}
function home_moth_wainscot(L, W, yt, yb, off) {
const Wl = moth_R.wal;
home_moth_fill(L, 0, yt, W, yb - yt, Wl[2]);
L.rect(0, yt, W, 1, Wl[1]).rect(0, yt + 1, W, 1, Wl[5]).rect(0, yt + 2, W, 2, Wl[3]).rect(0, yt + 4, W, 1, Wl[1]);
L.rect(0, yb - 4, W, 1, Wl[4]).rect(0, yb - 3, W, 3, Wl[2]).rect(0, yb - 1, W, 1, Wl[0]);
const pw = 26, py0 = yt + 8, py1 = yb - 8;
if (py1 - py0 < 4) return;
for (let x = ((off % pw) + pw) % pw - pw; x < W; x += pw) {
const a = x + 4, b = x + pw - 1;
L.rect(a, py0, b - a, py1 - py0, Wl[3]);
L.rect(a, py0, b - a, 1, Wl[1]).rect(a, py0, 1, py1 - py0, Wl[1]);
L.rect(a + 1, py1 - 1, b - a - 1, 1, Wl[4]).rect(b - 1, py0 + 1, 1, py1 - py0 - 1, Wl[4]);
L.rect(a + 2, py0 + 2, b - a - 4, py1 - py0 - 4, Wl[2]);
}
}
function home_moth_floor(L, W, H, fl, seed) {
const B = moth_R.bench, r = rnd(seed);
home_moth_fill(L, 0, fl, W, H - fl, B[2]);
let y = fl + 1, h = 2, row = 0;
L.rect(0, fl, W, 1, B[0]);
while (y < H) {
L.rect(0, y, W, 1, B[1]);
if (y + 1 < H) L.rect(0, y + 1, W, 1, row % 2 ? B[3] : B[2]);
for (let x = home_moth_M.floor(r() * 40) - 40; x < W; x += 34 + home_moth_M.floor(r() * 40)) L.rect(x, y + 1, 1, h - 1, B[1]).rect(x + 1, y + 1, 1, h - 1, B[3]);
for (let k = 0; k < W / 14; k++) { const gx = home_moth_M.floor(r() * W), gy = y + 2 + home_moth_M.floor(r() * home_moth_M.max(1, h - 2)); if (gy < H) L.rect(gx, gy, 2 + home_moth_M.floor(r() * 5), 1, r() < 0.6 ? B[1] : B[3]); }
y += h; h = home_moth_M.min(h + 1, 7); row++;
}
}
function home_moth_books(L, x0, x1, base, hmax, r, o = {}) {
const R = moth_R, M = home_moth_M, ramps = [R.bkR, R.bkB, R.bkG, R.bkO, R.bkP, R.bkR, R.bkB], G = R.gold;
const hmin = M.max(5, hmax - 6);
let x = x0;
while (x < x1 - 1) {
const roll = r(), ramp = ramps[M.floor(r() * ramps.length)];
if (roll < 0.06) { x += 2 + M.floor(r() * 4); continue; }
if (roll < 0.14 && x + 11 < x1) {
let y = base;
const n = 2 + M.floor(r() * 3);
for (let j = 0; j < n; j++) {
const rp = ramps[M.floor(r() * ramps.length)], w = 9 - j + M.floor(r() * 2), hh = 2 + (r() < 0.3 ? 1 : 0);
if (y - hh < base - hmax) break;
L.rect(x + j % 2, y - hh, w, hh, rp[2]).rect(x + j % 2, y - hh, w, 1, rp[4]).rect(x + j % 2 + w - 1, y - hh + 1, 1, hh - 1, rp[1]);
y -= hh;
}
x += 11; continue;
}
const w = 2 + M.floor(r() * 3), h = hmin + M.floor(r() * (hmax - hmin + 1));
if (x + w > x1) break;
if (roll < 0.21 && x + w + M.round(h * 0.45) < x1) {
for (let j = 0; j < h; j++) { const xx = x + M.round(j * 0.45); L.rect(xx, base - 1 - j, w, 1, j === h - 1 ? ramp[4] : ramp[2]); L.p(xx + w - 1, base - 1 - j, ramp[1]); }
x += w + M.round(h * 0.45); continue;
}
L.rect(x, base - h, w, h, ramp[2]).rect(x + w - 1, base - h, 1, h, ramp[1]).rect(x, base - h, w, 1, ramp[4]);
if (w > 2 && r() < 0.5) L.rect(x, base - h + 2, w - 1, 1, G[1]).rect(x, base - 3, w - 1, 1, G[0]);
else if (w > 2 && r() < 0.25) L.rect(x, base - h + 3, w - 1, 2, R.paper[0]);
x += w;
}
}
function home_moth_case(L, x0, x1, y0, y1, side, seed, o = {}) {
const R = moth_R, S = R.shelf, M = home_moth_M, r = rnd(seed);
const pitch = o.pitch || 17, cab = o.cab ?? (y1 - y0 > 130 ? 24 : 0), bay = o.bay || 34;
home_moth_fill(L, x0, y0, x1 - x0, y1 - y0, S[1]);
for (let x = x0 + 3; x < x1; x += 7) L.rect(x, y0, 1, y1 - y0, S[0]);
const ups = [];
if (side > 0) for (let x = x1 - 3; x > x0 - 3; x -= bay) ups.push(x);
else for (let x = x0; x < x1; x += bay) ups.push(x);
ups.sort((a, b) => a - b);
const bays = [];
let prev = x0 - 40;
for (const u of ups) { bays.push([prev + 3, u]); prev = u; }
bays.push([prev + 3, x1 + 40]);
const plinth = 5, ytop = y0 + 7, yc = y1 - plinth - cab;
const bases = [];
for (let b = yc; b - pitch + 3 > ytop + 6; b -= pitch) bases.push(b);
for (const [a, b] of bays) {
const xa = M.max(a, x0), xb = M.min(b, x1);
if (xb - xa < 3) continue;
for (const base of bases) home_moth_books(L, xa, xb, base, pitch - 4, r);
const tb = bases.length ? bases[bases.length - 1] - pitch + 3 : yc;
if (tb - ytop > 5) home_moth_books(L, xa, xb, tb, M.min(pitch - 4, tb - ytop - 2), r);
}
for (const base of bases.concat(bases.length ? [bases[bases.length - 1] - pitch + 3] : [])) {
L.rect(x0, base, x1 - x0, 2, S[3]).rect(x0, base, x1 - x0, 1, S[4]).rect(x0, base + 2, x1 - x0, 1, S[0]);
}
if (cab) {
L.rect(x0, yc, x1 - x0, cab, S[2]).rect(x0, yc, x1 - x0, 1, S[4]).rect(x0, yc + 1, x1 - x0, 1, S[3]);
for (const [a, b] of bays) {
for (const [da, db] of [[a + 1, M.floor((a + b) / 2) - 1], [M.floor((a + b) / 2) + 1, b - 1]]) {
if (db - da < 6) continue;
const ty = yc + 4, by = yc + cab - 3;
L.rect(da, ty, db - da, by - ty, S[3]).rect(da, ty, db - da, 1, S[1]).rect(da, ty, 1, by - ty, S[1]);
L.rect(da + 1, by - 1, db - da - 1, 1, S[4]).rect(db - 1, ty + 1, 1, by - ty - 1, S[4]);
L.rect(da + 2, ty + 2, db - da - 4, by - ty - 4, S[2]);
}
const mx = M.floor((a + b) / 2);
L.rect(mx, yc + 3, 1, cab - 5, S[1]);
L.p(mx - 2, yc + M.floor(cab / 2), R.brass[3]).p(mx + 2, yc + M.floor(cab / 2), R.brass[3]).p(mx - 2, yc + M.floor(cab / 2) + 1, R.brass[1]).p(mx + 2, yc + M.floor(cab / 2) + 1, R.brass[1]);
}
}
L.rect(x0, y1 - plinth, x1 - x0, plinth, S[2]).rect(x0, y1 - plinth, x1 - x0, 1, S[3]).rect(x0, y1 - 1, x1 - x0, 1, S[0]);
for (const u of ups) {
const lit = side > 0 ? 2 : 0;
L.rect(u, y0, 3, y1 - y0 - plinth, S[3]).rect(u + lit, y0, 1, y1 - y0 - plinth, S[4]).rect(u + 2 - lit, y0, 1, y1 - y0 - plinth, S[2]);
}
L.rect(x0, y0, x1 - x0, 7, S[3]).rect(x0, y0, x1 - x0, 1, S[1]).rect(x0, y0 + 1, x1 - x0, 1, S[4]).rect(x0, y0 + 4, x1 - x0, 1, S[2]).rect(x0, y0 + 5, x1 - x0, 1, S[4]).rect(x0, y0 + 6, x1 - x0, 1, S[0]);
return { bases, yc, ups };
}
function home_moth_ladder(L, xb, yb, xt, yt) {
const S = moth_R.shelf, M = home_moth_M, n = yb - yt;
L.rect(M.min(xt - 4, xt), yt - 1, 16, 1, moth_R.brass[3]).rect(xt - 4, yt, 16, 1, moth_R.brass[1]);
for (let j = 0; j <= n; j++) {
const y = yb - j, x = M.round(xb + (xt - xb) * j / n);
L.p(x, y, S[4]).p(x + 1, y, S[2]);
L.p(x + 8, y, S[4]).p(x + 9, y, S[2]);
if (j > 4 && j % 9 === 0) L.rect(x + 2, y, 6, 1, S[3]).rect(x + 2, y + 1, 6, 1, S[1]);
}
L.p(xt, yt - 2, S[2]).p(xt + 8, yt - 2, S[2]);
}
function home_moth_standpress(L, x0, fl, ph) {
const R = moth_R, B = R.wal, I = R.iron, P = R.paper, M = home_moth_M, Br = R.brass;
const w = 44, top = fl - ph, bedH = M.max(10, M.round(ph * 0.2)), headH = 10;
const bedT = fl - bedH;
L.rect(x0, bedT, w, bedH - 2, B[3]).rect(x0, bedT, w, 1, B[6]).rect(x0, bedT + 1, w, 1, B[5]).rect(x0 + w - 1, bedT + 1, 1, bedH - 3, B[1]);
L.rect(x0 + 4, bedT + 4, w - 8, bedH - 9, B[2]).rect(x0 + 4, bedT + 4, w - 8, 1, B[1]).rect(x0 + 4, bedT + 4, 1, bedH - 9, B[1]).rect(x0 + 5, bedT + bedH - 6, w - 9, 1, B[4]);
L.rect(x0 + 1, fl - 2, 6, 2, B[2]).rect(x0 + w - 7, fl - 2, 6, 2, B[1]).rect(x0 + 7, fl - 2, w - 14, 2, B[0]);
for (const [cx, lit] of [[x0 + 2, 1], [x0 + w - 9, 0]]) {
L.rect(cx, top + 2, 7, bedT - top - 2, B[3]).rect(cx, top + 2, 2, bedT - top - 2, lit ? B[5] : B[4]).rect(cx + 5, top + 2, 2, bedT - top - 2, B[2]).rect(cx + 6, top + 2, 1, bedT - top - 2, B[1]);
for (let y = top + 16; y < bedT - 6; y += 13) L.rect(cx + 2, y, 3, 1, B[2]).p(cx + 3, y + 1, B[4]);
L.rect(cx + 2, bedT - 5, 3, 3, I[3]).p(cx + 2, bedT - 5, I[5]).p(cx + 4, bedT - 3, I[1]);
}
L.rect(x0 - 3, top, w + 6, headH, B[4]).rect(x0 - 3, top, w + 6, 1, B[7]).rect(x0 - 3, top + 1, w + 6, 2, B[6]).rect(x0 - 3, top + headH - 2, w + 6, 1, B[2]).rect(x0 - 3, top + headH - 1, w + 6, 1, B[1]).rect(x0 + w + 2, top + 1, 1, headH - 2, B[2]);
for (let x = x0; x < x0 + w; x += 7) L.p(x, top + 5, B[3]).p(x + 1, top + 5, B[3]);
for (const sx of [x0 + 1, x0 + w - 6]) {
L.rect(sx, top, 5, headH, I[3]).rect(sx, top, 5, 1, I[5]).rect(sx, top + 1, 1, headH - 1, I[4]).rect(sx + 4, top + 1, 1, headH - 1, I[1]);
L.p(sx + 2, top + 3, I[6]).p(sx + 2, top + 7, I[6]).p(sx + 2, top + 4, I[1]).p(sx + 2, top + 8, I[1]);
}
const sx = x0 + w / 2 - 2;
const platT = top + headH + M.max(12, M.round((bedT - top - headH) * 0.32));
L.rect(sx, top - 5, 5, platT - top + 5, I[4]).rect(sx, top - 5, 1, platT - top + 5, I[5]).rect(sx + 3, top - 5, 2, platT - top + 5, I[2]);
for (let y = top + headH + 1; y < platT - 7; y += 2) L.rect(sx, y, 5, 1, I[2]).p(sx + 1, y, I[3]).p(sx, y + 1, I[6]);
L.rect(sx - 2, top - 6, 9, 2, I[3]).rect(sx - 2, top - 6, 9, 1, I[5]).p(sx + 6, top - 5, I[1]);
L.rect(sx - 4, top + 2, 13, 6, I[3]).rect(sx - 4, top + 2, 13, 1, I[5]).rect(sx - 4, top + 3, 1, 5, I[4]).rect(sx + 8, top + 3, 1, 5, I[1]).p(sx - 2, top + 5, I[1]).p(sx + 6, top + 5, I[1]);
const colY = platT - 7;
L.rect(sx - 3, colY, 11, 6, I[3]).rect(sx - 3, colY, 11, 1, I[5]).rect(sx - 3, colY + 1, 1, 5, I[4]).rect(sx + 7, colY + 1, 1, 5, I[1]).p(sx, colY + 3, I[0]).p(sx + 4, colY + 3, I[0]);
L.line(sx + 7, colY + 2, sx + 31, colY + 11, I[5]).line(sx + 7, colY + 3, sx + 31, colY + 12, I[3]).line(sx + 8, colY + 4, sx + 31, colY + 13, I[1]);
L.rect(sx + 30, colY + 10, 4, 4, I[3]).rect(sx + 30, colY + 10, 3, 1, I[5]).p(sx + 33, colY + 13, I[1]);
L.rect(x0 + 9, platT, w - 18, 6, B[4]).rect(x0 + 9, platT, w - 18, 1, B[6]).rect(x0 + 9, platT + 1, w - 18, 1, B[5]).rect(x0 + 9, platT + 5, w - 18, 1, B[1]);
L.rect(x0 + 9, platT + 2, 1, 3, Br[3]).rect(x0 + w - 10, platT + 2, 1, 3, Br[2]);
let y = platT + 6;
const books = [R.bkR, R.bkB, R.ox, R.bkG, R.nv, R.bkR, R.bkO];
for (let k = 0; y < bedT - 3; k++) {
L.rect(x0 + 9, y, w - 18, 2, B[3]).rect(x0 + 9, y, w - 18, 1, B[5]).p(x0 + 9, y, Br[4]).p(x0 + 9, y + 1, Br[2]).p(x0 + w - 10, y, Br[3]).p(x0 + w - 10, y + 1, Br[1]);
y += 2;
const bh = 4 + (k % 3 === 1 ? 2 : k % 2), ramp = books[k % books.length];
if (y + bh > bedT) { L.rect(x0 + 9, y, w - 18, bedT - y, B[2]); break; }
const inset = 1 + (k % 2), bw = w - 18 - inset * 2;
L.rect(x0 + 9 + inset, y, bw, bh, ramp[2]).rect(x0 + 9 + inset, y, bw, 1, ramp[4]).rect(x0 + 9 + inset, y + bh - 1, bw, 1, ramp[1]);
L.rect(x0 + 10 + inset, y + 1, bw - 2, bh - 2, P[2]);
for (let yy = y + 2; yy < y + bh - 1; yy += 2) L.rect(x0 + 10 + inset, yy, bw - 2, 1, P[1]);
L.rect(x0 + 10 + inset, y + 1, bw - 2, 1, P[3]).p(x0 + 8 + inset + bw, y + 1, P[0]);
y += bh;
}
return { top, w, platT, bedT };
}
function home_moth_window(L, pane, cx, top, bot, o = {}) {
const R = moth_R, G = R.win, S = R.shelf, W = L.w, M = home_moth_M;
const hw = o.hw || 13, c = 4, rr = hw + c, sp = top + rr;
const inA = (x, y, ax, hw2, sp2, cc, oo) => {
const dx = x + 0.5 - ax, dy = y + 0.5 - sp2, rr2 = hw2 + cc;
return dy >= 0 ? M.abs(dx) < hw2 + oo : (dx - cc) ** 2 + dy * dy < (rr2 + oo) ** 2 && (dx + cc) ** 2 + dy * dy < (rr2 + oo) ** 2;
};
const lw = (hw - 1) / 2, lsp = sp + M.round(hw * 0.75), lights = [[cx - lw - 1, lw], [cx + lw + 1, lw]];
const ocy = top + M.round(rr * 0.62), ocr = M.max(2.5, hw * 0.3);
const hsh = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const bars = [];
for (let y = bot - 12; y > lsp; y -= 14) bars.push(y);
for (let y = top - 4; y < bot; y++) for (let x = cx - hw - 6; x <= cx + hw + 6; x++) {
if (x < 0 || x >= W || y < 0 || !inA(x, y, cx, hw, sp, c, 3.6)) continue;
const i = y * W + x, dx = x + 0.5 - cx;
if (!inA(x, y, cx, hw, sp, c, 0)) {
if (!inA(x, y, cx, hw, sp, c, 2.6)) L.d[i] = S[1];
else if (inA(x, y, cx, hw, sp, c, 1.1)) L.d[i] = dx < 0 ? G[3] : G[1];
else L.d[i] = dx < 0 ? S[3] : S[2];
continue;
}
let glass = false, lc = 0;
for (const [lx, w2] of lights) if (inA(x, y, lx, w2, lsp, 2, 0)) { glass = true; lc = lx; }
const od = M.hypot(x + 0.5 - cx, y + 0.5 - ocy);
if (od < ocr) { glass = true; lc = cx; }
if (!glass) {
let edge = false;
for (const [lx, w2] of lights) if (inA(x, y, lx, w2, lsp, 2, 1)) edge = true;
if (od < ocr + 1) edge = true;
L.d[i] = edge ? S[2] : S[1];
continue;
}
pane[i] = 1;
if (bars.includes(y)) { L.d[i] = S[1]; continue; }
const p = x - cx + y, q = x - cx - y, mp = ((p % 6) + 6) % 6, mq = ((q % 6) + 6) % 6;
const hgt = (y - top) / (bot - top);
let k = (hgt < 0.35 ? 5 : hgt < 0.7 ? 4 : 3) - (o.dim || 0);
if (mp === 0 || mq === 0) { L.d[i] = G[k - 2]; continue; }
if (hsh(M.floor(p / 6), M.floor(q / 6)) < 0.16) k -= 1;
L.d[i] = G[k];
}
const mx = lights[1][0] + 1, my = lsp - 1;
if (!o.noMoon) for (let y = my - 6; y < my + 6; y++) for (let x = mx - 6; x < mx + 6; x++) {
const i = y * W + x; if (x < 0 || x >= W || y < 0 || !pane[i]) continue;
const d = M.hypot(x + 0.5 - mx, y + 0.5 - my), sh = M.hypot(x + 0.5 - (mx - 1.1), y + 0.5 - (my - 0.9));
if (d < 2.8) L.d[i] = sh > 2.1 ? moth_C.moon : G[6]; else if (d < 4) L.d[i] = G[6];
}
L.rect(cx - hw - 4, bot, 2 * hw + 8, 1, S[4]).rect(cx - hw - 4, bot + 1, 2 * hw + 8, 2, S[2]).rect(cx - hw - 3, bot + 3, 2 * hw + 6, 1, S[0]);
return { mx, my, hw };
}
function home_moth_lamp(L, lx, ly, cb) {
const R = moth_R, I = R.iron, Br = R.brass, X = R.wax;
for (let y = cb; y < ly - 13; y++) {
const k = (y - cb) % 6;
if (k < 3) { if (k === 0 || k === 2) L.p(lx, y, I[4]).p(lx + 1, y, I[2]); else L.p(lx - 1, y, I[4]).p(lx + 2, y, I[2]); }
else L.p(lx, y, I[3]).p(lx + 1, y, I[1]);
}
L.rect(lx - 2, cb, 6, 1, I[3]).rect(lx - 1, cb + 1, 4, 1, I[1]);
L.rect(lx - 1, ly - 13, 4, 1, Br[4]).rect(lx - 2, ly - 12, 6, 2, Br[3]).p(lx - 2, ly - 12, Br[5]).p(lx + 3, ly - 11, Br[1]);
L.poly([[lx - 4, ly - 10], [lx + 6, ly - 10], [lx + 15, ly - 3], [lx - 13, ly - 3]], I[2]);
L.poly([[lx - 4, ly - 10], [lx, ly - 10], [lx - 7, ly - 3], [lx - 13, ly - 3]], I[3]);
L.line(lx - 4, ly - 10, lx - 12, ly - 4, I[4]);
L.line(lx + 6, ly - 10, lx + 14, ly - 4, I[1]);
for (let x = lx - 2; x < lx + 6; x += 3) L.p(x, ly - 8, I[1]);
L.rect(lx - 14, ly - 3, 30, 1, Br[4]).rect(lx - 14, ly - 2, 30, 1, Br[2]).p(lx - 14, ly - 3, Br[5]).p(lx + 15, ly - 2, Br[1]);
L.rect(lx - 11, ly - 1, 24, 1, X[5]).rect(lx - 7, ly - 1, 16, 1, X[6]).p(lx - 12, ly - 1, Br[4]).p(lx + 13, ly - 1, Br[4]);
L.rect(lx - 1, ly, 4, 4, '#f4ecd6').rect(lx - 1, ly, 1, 4, X[5]).rect(lx + 2, ly, 1, 4, X[4]);
L.rect(lx - 2, ly + 4, 6, 1, Br[5]).rect(lx - 2, ly + 5, 6, 1, Br[3]);
L.ell(lx + 1, ly + 7.5, 4.6, 2.4, Br[3]).rect(lx - 2, ly + 6, 3, 1, Br[5]).p(lx - 3, ly + 7, Br[4]).rect(lx + 2, ly + 9, 3, 1, Br[1]).p(lx + 5, ly + 8, Br[1]);
L.p(lx, ly + 10, Br[3]).p(lx + 1, ly + 10, Br[2]).p(lx, ly + 11, Br[4]).p(lx, ly + 12, Br[2]);
}
const home_moth_FLY = [['ww.ww', 'wwbww', '.wbw.'], ['.w.w.', '.wbw.', '..b..'], ['.....', 'wwbww', 'w.b.w']];
const home_moth_REST = [['..l..', '.lbw.', 'lwbww', 'ww.ww'], ['.l.', 'lbw', 'wbw']];
function home_moth_sheet(T, sx, top, w, h, kind, seed, sway, dim = 0) {
const R = moth_R, P = R.paper, S = R.shelf, M = home_moth_M;
const A = [R.wr, R.bkG, R.nv, R.wr][kind % 4], Bb = [R.wb, R.wr, R.ox, R.bkB][kind % 4], vein = kind === 2 ? P[1] : R.gold[2];
const mf = new Int8Array((w + 1) * (h + 1));
if (kind !== 1) for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) mf[j * (w + 1) + i] = moth_marble(i * 2.1 + seed * 53, j * 2.1 + 14 + seed * 37) > 0 ? 1 : 0;
for (let y = top; y < top + h; y++) {
const off = sway ? M.round(sway * (y - top) / h) : 0;
for (let x = sx; x < sx + w; x++) {
let c;
if (kind !== 1) {
const q = (y - top) * (w + 1) + x - sx, m = mf[q] ? 1 : -1, mr = mf[q + 1] ? 1 : -1, md = mf[q + w + 1] ? 1 : -1;
c = m > 0 ? A[2] : Bb[2];
if ((m > 0) !== (mr > 0) || (m > 0) !== (md > 0)) c = vein;
} else c = x === sx + (w >> 1) ? P[1] : P[2];
if (x === sx + w - 1 || y === top + h - 1) c = moth_bump(c, -1);
T.p(x + off, y, dim ? moth_bump(c, dim) : c);
}
}
if (kind !== 1 && seed > 0.5) T.p(sx + w - 1 + (sway > 0 ? 1 : 0), top + h - 1, null).p(sx + w - 2 + (sway > 0 ? 1 : 0), top + h - 1, P[2]).p(sx + w - 1 + (sway > 0 ? 1 : 0), top + h - 2, P[1]);
T.rect(sx, top, w, 1, kind === 1 ? P[4] : P[2]);
for (const px of [sx + 2, sx + w - 3]) T.p(px, top - 2, S[5]).p(px, top - 1, S[4]).p(px, top, S[3]);
}
function home_moth_frame(L, W, H, nb, np, kb) {
const Wl = moth_R.wal;
L.rect(0, 0, W, nb, Wl[1]).rect(0, nb - 1, W, 1, Wl[3]).rect(0, nb - 2, W, 1, Wl[2]);
for (let x = 11; x < W; x += 37) L.rect(x, 1, 5, 1, Wl[0]);
for (const side of [-1, 1]) {
const x0 = side < 0 ? 0 : W - np;
home_moth_fill(L, x0, 0, np, H, Wl[1]);
L.rect(side < 0 ? np - 1 : W - np, nb, 1, H - nb, Wl[3]).rect(side < 0 ? np - 2 : W - np + 1, nb, 1, H - nb, Wl[2]);
for (let y = nb + 30; y < H; y += 47) L.rect(side < 0 ? 1 : W - np + 1, y, np - 3, 1, Wl[0]);
for (let k = 0; k < kb; k++) {
const x = side < 0 ? np + k : W - np - 1 - k, y = nb + kb - k;
L.rect(x, nb, 1, y - nb + 1, Wl[1]).p(x, y + 1, Wl[3]).p(x, y + 2, Wl[0]);
}
}
}
function home_moth_timbers(L, xs, xa, xb, cb, ym, yr) {
const Wl = moth_R.wal, pl = moth_R.pl;
L.rect(xa, ym, xb - xa, 5, Wl[2]).rect(xa, ym, xb - xa, 1, Wl[3]).rect(xa, ym + 4, xb - xa, 1, Wl[1]).rect(xa, ym + 5, xb - xa, 1, pl[1]);
for (const x of xs) {
L.rect(x, cb, 7, yr - cb, Wl[2]).rect(x, cb, 1, yr - cb, Wl[3]).rect(x + 6, cb, 1, yr - cb, Wl[1]).rect(x + 7, cb, 1, yr - cb, pl[1]);
for (const y of [cb + 30, ym + 2, ym + 30]) if (y < yr - 4) L.p(x + 3, y, Wl[0]).p(x + 3, y + 1, Wl[3]);
for (const s of [-1, 1]) for (let k = 0; k < 18; k++) {
const bx = s < 0 ? x - 1 - k : x + 7 + k, by = cb + 19 - k;
L.rect(bx, by, 1, 5, Wl[2]).p(bx, by, Wl[3]).p(bx, by + 5, pl[1]);
}
}
}
function home_moth_typecab(L, x0, fl, h) {
const R = moth_R, B = R.wal, Br = R.brass, P = R.paper, w = 30, top = fl - h;
L.rect(x0, top, w, h, B[3]).rect(x0, top, w, 1, B[6]).rect(x0, top + 1, w, 1, B[5]).rect(x0 + w - 1, top + 1, 1, h - 1, B[1]).rect(x0, top + 1, 1, h - 1, B[4]);
L.rect(x0 - 1, top, w + 2, 2, B[4]).rect(x0 - 1, top, w + 2, 1, B[6]);
for (let y = top + 4; y < fl - 6; y += 6) {
L.rect(x0 + 2, y, w - 4, 5, B[2]).rect(x0 + 2, y, w - 4, 1, B[1]).rect(x0 + 2, y + 4, w - 4, 1, B[4]);
L.rect(x0 + 13, y + 2, 4, 1, Br[3]).p(x0 + 13, y + 2, Br[5]).rect(x0 + 6, y + 1, 3, 2, P[1]).p(x0 + 21, y + 2, Br[1]);
}
L.rect(x0 + 1, fl - 4, w - 2, 4, B[1]).rect(x0 + 1, fl - 4, w - 2, 1, B[3]);
const ink = '#231c2c', tile = (x, y, ch) => { L.rect(x, y, 7, 7, P[5]).rect(x, y + 6, 7, 1, P[3]).rect(x + 6, y, 1, 7, P[3]).rect(x, y, 6, 1, P[6]); L.text(x + 2, y + 1, ch, ink); };
tile(x0 + 5, top - 7, 'O');
tile(x0 + 13, top - 7, 'B');
}
function home_moth_menu(W, H) {
const R = moth_R, C = moth_C, M = home_moth_M, S = R.shelf, P = R.paper, N = W * H;
const L = Layer(W, H), rimK = new Float32Array(N);
const big = H >= 150, wide = W >= 250;
const nb = big ? 6 : 4, np = wide ? 7 : 5, cb = big ? 18 : 13;
const fh = home_moth_cl(M.round(H * 0.085), 10, 24), fl = H - fh, roomH = fl - cb;
const bwL = home_moth_cl(M.round(W * 0.14), 22, 68), bwR = W >= 180 ? home_moth_cl(M.round(W * 0.06), 10, 30) : 0;
const dh = home_moth_cl(M.round(roomH * 0.15), 14, 34);
const ph = home_moth_cl(M.round(roomH * 0.42), 46, 100), pw = 44;
const press = wide && roomH >= 112;
const px = wide ? M.max(np + 5, M.round(bwL / 2) - 18) : 0;
const lx = wide ? px + 22 : M.round(bwL + (W - bwL) * 0.2);
const ly = press ? M.max(cb + 40, fl - ph - 30) : M.round(cb + roomH * 0.36);
const hw = wide ? 13 : 9;
const wx = W - M.max(bwR, np) - 5 - hw - 4;
const tt = fl - home_moth_cl(M.round(roomH * 0.15), 20, 32);
const wTop = cb + home_moth_cl(M.round(roomH * 0.13), 14, 32), wBot = tt - 40;
home_moth_plaster(L, W, 0, fl, 5);
home_moth_floor(L, W, H, fl, 11);
L.rect(0, 0, W, cb, S[1]);
for (let x = 3; x < W; x += 9) L.rect(x, nb, 1, cb - nb - 6, S[0]);
L.rect(0, cb - 6, W, 6, S[2]).rect(0, cb - 6, W, 1, S[3]).rect(0, cb - 1, W, 1, S[0]);
for (let x = 9; x < W; x += 24) L.rect(x, cb - 7, 6, 2, S[1]).rect(x, cb - 5, 6, 1, S[3]);
const leftEnd = press ? M.max(bwL, px + pw + 8) : bwL, rightStart = wx - hw - 30;
{
const xs = [], n = M.max(2, M.round((rightStart - leftEnd) / 110));
for (let k = 1; k < n; k++) xs.push(M.round(leftEnd + (rightStart - leftEnd) * k / n) - 3);
if (rightStart - leftEnd > 70) home_moth_timbers(L, xs, leftEnd - 2, rightStart + 8, cb, cb + M.round(roomH * 0.44), fl - dh);
}
home_moth_wainscot(L, W, fl - dh, fl, bwL);
const pane = new Uint8Array(N);
let win = null;
if (wBot - wTop >= 30) win = home_moth_window(L, pane, wx, wTop, wBot, { hw });
if (wide && rightStart - leftEnd > 150) {
moth_tools(L, leftEnd + 6, fl - dh - 44);
home_moth_typecab(L, rightStart - 40, fl, M.min(76, M.round(roomH * 0.34)));
}
let candle = null;
{
const T = Layer(W, H), B = R.bench;
const ta = wide ? wx - hw - 18 : wx - hw - 12, tb = W - M.max(bwR, np) + 3;
T.rect(ta, tt, tb - ta, 3, B[4]).rect(ta, tt, tb - ta, 1, B[6]).rect(ta, tt + 3, tb - ta, 2, B[2]).rect(ta, tt + 5, tb - ta, 1, B[1]);
for (const lgx of [ta + 2, tb - 6]) T.rect(lgx, tt + 6, 3, fl - tt - 6, B[3]).rect(lgx, tt + 6, 1, fl - tt - 6, B[4]);
T.rect(ta + 4, fl - 9, tb - ta - 8, 2, B[2]).rect(ta + 4, fl - 9, tb - ta - 8, 1, B[3]);
moth_sewframe(T, wx - 16, tt);
const k = ta + 4;
T.ell(k + 2, tt - 1, 5, 1.5, R.brass[3]).rect(k - 3, tt - 2, 11, 1, R.brass[4]).rect(k - 2, tt, 9, 1, R.brass[1]);
T.rect(k + 7, tt - 4, 2, 1, R.brass[3]).p(k + 8, tt - 3, R.brass[2]);
T.rect(k, tt - 9, 4, 7, R.wax[4]).rect(k, tt - 9, 1, 7, R.wax[5]).rect(k + 3, tt - 9, 1, 7, R.wax[3]).rect(k, tt - 9, 4, 1, R.wax[6]);
T.p(k + 2, tt - 10, R.ant[0]).rect(k - 1, tt - 7, 1, 2, R.wax[5]).p(k + 4, tt - 6, R.wax[4]);
candle = [k + 2, tt - 15];
if (wide) {
const ink = '#231c2c', tile = (x, y, ch) => { T.rect(x, y, 7, 7, P[5]).rect(x, y + 6, 7, 1, P[3]).rect(x + 6, y, 1, 7, P[3]).rect(x, y, 6, 1, P[6]); T.text(x + 2, y + 1, ch, ink); };
tile(wx + 19, tt - 7, 'W');
}
T.rect(ta + 7, fl - 8, 18, 8, B[3]).rect(ta + 7, fl - 8, 18, 1, B[5]).rect(ta + 7, fl - 4, 18, 1, B[2]).rect(ta + 24, fl - 7, 1, 7, B[1]);
T.rect(ta + 9, fl - 10, 6, 2, R.lea[4]).rect(ta + 15, fl - 11, 5, 3, R.dye[3]).rect(ta + 20, fl - 10, 4, 2, R.lea[3]);
home_moth_outline(T, ta - 5, tt - 40, tb + 5, H, 0.62);
for (let y = M.max(1, tt - 45); y < H; y++) for (let x = M.max(0, ta - 3); x < M.min(W, tb + 3); x++) { const i = y * W + x; if (T.d[i] && !T.d[i - W]) rimK[i] = 0.22; }
L.put(T);
}
home_moth_case(L, -40, bwL, cb, fl, 1, 3);
if (bwR) home_moth_case(L, W - bwR, W + 40, cb, fl, -1, 4);
if (press) {
const T = Layer(W, H);
home_moth_standpress(T, px, fl, ph);
home_moth_outline(T, px - 6, fl - ph - 9, px + pw + 40, fl + 1, 0.62);
for (let i = 0; i < N; i++) if (T.d[i]) L.d[i] = T.d[i];
for (let y = 0; y < H; y++) for (let x = M.max(0, px - 5); x < M.min(W, px + pw + 40); x++) { const i = y * W + x; if (T.d[i]) rimK[i] = T.g(x + 1, y) ? 0 : 0.2; }
}
for (let y = 0; y < H; y++) for (let x = 0; x < bwL; x++) if (!(press && x >= px - 4)) rimK[y * W + x] = 0;
const LP = Layer(W, H);
home_moth_lamp(LP, lx, ly, cb);
{
const r = rnd(77), pal = { b: R.chit[0], w: R.chit[1], l: R.chit[3] };
const x0 = press ? bwL + 3 : lx - 40, x1 = press ? bwL + 44 : lx + 40;
for (let k = 0, n = 0; k < 30 && n < 5; k++) {
const x = M.round(x0 + r() * (x1 - x0)), y = M.round(ly - 34 + r() * 56);
if (y < cb + 30 || x > rightStart || (!press && M.abs(x - lx) < 16 && M.abs(y - ly) < 14)) continue;
moth_map(LP, x - 2, y - 1, home_moth_REST[n % 2], pal); n++;
}
}
for (let i = 0; i < N; i++) if (LP.d[i]) L.d[i] = LP.d[i];
const before = L.d.slice();
const sheets = [], SL = Layer(W, H);
{
const y0 = cb + 7, sag = M.min(12, W / 40), reach = M.max(60, M.min(W * 0.3, 128));
const lineY = (x) => y0 + M.round(sag * M.sin(M.PI * home_moth_cl((x - np) / M.max(1, W - 2 * np), 0, 1)));
for (let x = np; x < W - np; x++) SL.p(x, lineY(x), S[2]);
for (const x of [np, W - np - 2]) SL.rect(x, y0 - 1, 2, 2, R.iron[3]);
const r = rnd(43);
for (let sx = np + 3 + M.floor(r() * 4); ; ) {
const w = 14 + M.floor(r() * 5), h = 19 + M.floor(r() * 8);
if (sx + w > W - np - 3) break;
const kr = r(), seed = r(), skip = r() < 0.12;
let kind = kr < 0.12 ? 1 : kr < 0.32 ? 3 : kr < 0.47 ? 2 : 0;
if (kind === 1 && M.abs(sx + w / 2 - lx) < 90) kind = 3;
const side = sx < np + reach || sx + w > W - np - reach;
const clearLamp = M.abs(sx + w / 2 - lx) > w / 2 + 3, clearWin = !win || sx > wx + hw + 5 || sx + w < wx - hw - 5;
if (!skip && side && clearLamp && clearWin) {
const top = lineY(sx + (w >> 1)) + 1;
home_moth_sheet(SL, sx, top, w, h, kind, seed, 0);
sheets.push({ sx, top, w, h, kind, seed, front: 1 });
}
sx += w + 1 + M.floor(r() * 6);
}
}
for (let i = 0; i < N; i++) if (SL.d[i]) { L.d[i] = SL.d[i]; rimK[i] = 0; }
const afterSheets = L.d.slice();
home_moth_frame(L, W, H, nb, np, big ? 16 : 10);
for (let y = 0; y < H; y++) for (let x = W - np; x < W; x++) rimK[y * W + x] = x === W - np ? 0.16 : 0;
const lit = new Int8Array(N), moonK = new Float32Array(N);
const half = W / 2, edgeR = M.min(W * 0.33, 150);
const colD = new Float32Array(W);
for (let x = 0; x < W; x++) colD[x] = half - M.abs(x + 0.5 - half);
const rr = half - edgeR;
for (let y = 0; y < H; y++) {
const ay = (y < cb + 22 ? -1 : y < cb + 26 ? -2 : 0) + (y >= H - 4 ? -1 : 0);
for (let x = 0; x < W; x++) {
const dd = colD[x];
const i = y * W + x;
let a = SL.d[i] ? -1 : ay === -2 ? (dith(x, y) ? -1 : 0) : ay;
if (dd >= rr || (dd >= rr - 4 && !home_moth_in(dd, rr, x, y))) a -= 1;
lit[i] = a;
}
}
const shade = (a, b) => { for (let y = fl; y < M.min(H, fl + 4); y++) for (let x = M.max(0, a); x < M.min(W, b); x++) if (y < fl + 2 || dith(x, y)) lit[y * W + x] -= 1; };
shade(0, bwL + 1); if (bwR) shade(W - bwR - 1, W);
if (press) shade(px - 2, px + pw + 3);
if (win) shade(wx - hw - 20, W - bwR);
const lampRings = [[150, 1], [100, 2], [62, 3], [32, 4]];
home_moth_lightRings(lit, W, H, lx, ly + 2, lampRings, { kyUp: 1.9 });
if (candle) home_moth_lightRings(lit, W, H, candle[0], candle[1], [[42, 1], [24, 2], [11, 3]]);
if (win) {
for (let y = M.max(0, wTop - 30); y < fl; y++) for (let x = M.max(0, wx - 60); x < M.min(W, wx + 50); x++) {
const i = y * W + x; if (pane[i]) continue;
const d = M.hypot(x + 0.5 - wx, (y + 0.5 - (wTop + wBot) / 2) * 0.45);
moonK[i] = d < 24 || (d < 27 && dith(x, y)) ? 0.14 : d < 38 || (d < 42 && dith4(x, y)) ? 0.07 : 0;
}
const sl = 0.42, g0 = wTop + hw + 4, ga = wx - hw + 1, gb = wx + hw - 1;
for (let y = g0; y < H - 2; y++) {
const y1 = M.min(y, wBot);
if (y1 <= g0) continue;
const xa = ga - sl * (y - g0), xb = gb - sl * (y - y1);
for (let x = M.max(0, M.floor(xa) - 2); x < M.min(W, M.ceil(xb) + 2); x++) {
const i = y * W + x; if (pane[i]) continue;
const e = M.min(x + 0.5 - xa, xb - x - 0.5), fade = 1 - (y - wBot) / (H - wBot);
if (e < 0 || (e < 1.5 && !dith(x, y))) continue;
const k = y > wBot ? fade : 1;
moonK[i] = M.min(0.26, moonK[i] + (k > 0.55 ? 0.14 : k > 0.3 || dith(x, y) ? 0.09 : 0.05));
}
}
win.shaft = { g0, ga, gb, sl };
}
const raw = L.d.slice();
const LD = LP.d, OD = L.d;
for (let i = 0; i < N; i++) {
if (LD[i]) { lit[i] = 0; rimK[i] = 0; moonK[i] = 0; continue; }
const b = lit[i];
if (rimK[i] || moonK[i]) OD[i] = home_moth_post(raw[i], b, rimK[i], moonK[i]);
else if (b) OD[i] = moth_bump(raw[i], b);
}
let stir = null;
{
let best = null;
for (const s of sheets) if (s.front && (!best || M.abs(s.sx + s.w / 2 - lx) < M.abs(best.sx + best.w / 2 - lx))) best = s;
if (best) stir = [-1, 1].map(sw => {
const T = Layer(W, H), cells = [];
home_moth_sheet(T, best.sx, best.top, best.w, best.h, best.kind, best.seed, sw);
for (let y = best.top - 2; y < best.top + best.h + 1; y++) for (let x = best.sx - 2; x < best.sx + best.w + 2; x++) {
if (x < 0 || x >= W || y < 0 || y >= H) continue;
const i = y * W + x;
if (raw[i] !== afterSheets[i]) continue; // something in front
const own = afterSheets[i] !== before[i] && sheets.every(o => o === best || x < o.sx - 2 || x >= o.sx + o.w + 2 || y < o.top - 2 || y >= o.top + o.h + 1);
const c = T.d[i] || (own ? before[i] : afterSheets[i]);
const f = home_moth_post(c, lit[i], 0, moonK[i]);
if (f !== L.d[i]) cells.push(i, f);
}
return cells;
});
}
const flick = (() => {
const lit2 = new Int8Array(N), cells = [];
home_moth_lightRings(lit2, W, H, lx, ly + 2, [[34, 1]], { kyUp: 1.9 });
const lit3 = new Int8Array(N);
home_moth_lightRings(lit3, W, H, lx, ly + 2, [[32, 1]], { kyUp: 1.9 });
for (let i = 0; i < N; i++) if (lit2[i] && !lit3[i]) { const f = home_moth_post(raw[i], lit[i] + 1, rimK[i], moonK[i]); if (f !== L.d[i]) cells.push(i, f); }
return cells;
})();
const fly = [];
for (let k = 0; k < (wide ? 5 : 3); k++) fly.push({ rx: 9 + k * 4, ry: 4 + k * 1.7, per: 2900 + k * 830, ph: k * 1.9, j: 1 + (k % 3), dir: k % 2 ? 1 : -1 });
const fx = (t) => {
const F = Layer(W, H), d = F.d;
const fk = M.floor(t / 110);
if (moth_hash(fk, 3, 11) < 0.2) for (let k = 0; k < flick.length; k += 2) d[flick[k]] = flick[k + 1];
if (stir) {
const u = ((t % 7400) + 7400) % 7400, s = u < 1600 ? 0 : u < 3000 ? 1 : u < 4400 ? 0 : u < 5600 ? 2 : 0;
if (s) { const cells = stir[s - 1]; for (let k = 0; k < cells.length; k += 2) d[cells[k]] = cells[k + 1]; }
}
const sw = [0, 0, 1, 0, 0, 1, 0, 0][fk % 8];
F.p(lx + sw, ly + 1, '#ffd868').p(lx + sw, ly + 2, '#fff8e0').p(lx + 1, ly + 2, '#ffd868').p(lx + sw, ly, (fk * 3) % 8 < 3 ? '#ff9a30' : '#ffd868');
if (candle) moth_flame(F, candle[0], candle[1], fk + 3);
for (const m of fly) {
const a = m.dir * 2 * M.PI * t / m.per + m.ph;
const x = M.round(lx + 1 + m.rx * M.cos(a) + m.j * M.sin(a * 2.7)), y = M.round(ly + 4 + m.ry * M.sin(a) + m.j * M.cos(a * 3.1));
const dd = M.hypot(x - lx, (y - ly) * 1.3), lv = dd < 11 ? 5 : dd < 18 ? 4 : 3;
moth_map(F, x - 2, y - 1, home_moth_FLY[(M.floor(t / 75) + m.j) % 3], { w: R.fur[lv + 1], b: R.fur[lv - 2] });
}
if (win) for (let k = 0; k < 6; k++) {
const per = 9000 + k * 1700, ph = (((t + k * 2900) % per) + per) % per / per;
const yy = win.shaft.g0 + 20 + M.round(ph * (fl - win.shaft.g0 - 24)), xx = M.round((win.shaft.ga + win.shaft.gb) / 2 - win.shaft.sl * (yy - win.shaft.g0) + 6 * M.sin(ph * 9 + k * 2) + (k - 2.5) * 3);
if (xx >= 0 && xx < W && yy < H && moonK[yy * W + xx] >= 0.08 && !LP.d[yy * W + xx]) d[yy * W + xx] = mix(L.d[yy * W + xx], C.moon, 0.35);
}
if (win) {
const u = ((t % 26000) + 26000) % 26000, s = (u - 4000) / 5200;
if (s > 0 && s < 1) {
let x = win.mx + 4 + M.round(2 * M.sin(2 * M.PI * s * 1.6)), y = win.my + 14 + M.round(7 * M.sin(2 * M.PI * s * 1.2) + 1.5 * M.sin(2 * M.PI * s * 5.1));
if (s < 0.12) y -= M.round((0.12 - s) * 160);
if (s > 0.88) { y -= M.round((s - 0.88) * 170); x += M.round((s - 0.88) * 70); }
if (M.sin(2 * M.PI * s * 7.3) > 0.85) x += 1;
const rows = M.floor(t / 85) % 2 ? ['w.....w', 'ww...ww', '.wwbww.', '..vbv..', '...b...'] : ['.......', 'wwwbwww', '.wwbww.', '..vbv..', '...b...'];
const pal = { w: C.wm2, v: C.wm3, b: C.wm };
rows.forEach((row, j) => { for (let i = 0; i < 7; i++) { const c = pal[row[i]], qx = x - 3 + i, qy = y - 2 + j; if (c && qx >= 0 && qx < W && qy >= 0 && qy < H && pane[qy * W + qx]) d[qy * W + qx] = c; } });
}
}
return F;
};
return { base: L, fx };
}
function home_moth_stub(L, x, fl) {
const R = moth_R, X = R.wax, Br = R.cop;
L.ell(x + 0.5, fl - 1.5, 6, 1.6, Br[3]).rect(x - 5, fl - 2, 12, 1, Br[4]).rect(x - 4, fl - 1, 10, 1, Br[1]);
L.rect(x - 1, fl - 7, 4, 5, X[4]).rect(x - 1, fl - 7, 1, 5, X[5]).rect(x + 2, fl - 7, 1, 5, X[3]).rect(x - 1, fl - 7, 4, 1, X[6]);
L.p(x - 2, fl - 3, X[4]).p(x - 3, fl - 2, X[3]).p(x + 3, fl - 4, X[4]).rect(x + 3, fl - 3, 2, 1, X[3]);
L.p(x + 1, fl - 8, R.ant[0]);
return [x + 1, fl - 13];
}
function home_moth_openbook(L, x, fl) {
const R = moth_R, P = R.paper, T = Layer(L.w, L.h);
T.poly([[x, fl - 3], [x + 9, fl - 4], [x + 10, fl - 1], [x + 1, fl]], R.ox[3]);
T.poly([[x + 10, fl - 4], [x + 19, fl - 3], [x + 18, fl], [x + 10, fl - 1]], R.ox[2]);
T.poly([[x + 1, fl - 4], [x + 9, fl - 6], [x + 10, fl - 3], [x + 2, fl - 2]], P[4]);
T.poly([[x + 10, fl - 6], [x + 18, fl - 4], [x + 17, fl - 2], [x + 10, fl - 3]], P[3]);
T.line(x + 3, fl - 4, x + 8, fl - 5, P[2]).line(x + 12, fl - 5, x + 16, fl - 4, P[2]);
T.line(x + 10, fl - 3, x + 12, fl + 0, R.dye[3]);
home_moth_outline(T, x - 2, fl - 8, x + 22, fl + 3, 0.7);
L.put(T);
}
function home_moth_game(W, H) {
const R = moth_R, C = moth_C, M = home_moth_M, S = R.shelf, N = W * H;
const L = Layer(W, H);
const big = H >= 150, wide = W >= 250;
const nb = big ? 5 : 3, np = wide ? 6 : 4;
const fh = home_moth_cl(M.round(H * 0.07), 8, 18), fl = H - fh;
home_moth_floor(L, W, H, fl, 12);
const hw = wide ? 10 : 7, wx = W - np - hw - (wide ? 14 : 9), wTop = nb + M.round((fl - nb) * 0.12), wBot = fl - M.round((fl - nb) * 0.36);
const gap0 = wx - hw - 7, gap1 = wx + hw + 7;
home_moth_plaster(L, W, nb - 1, fl, 9);
home_moth_case(L, -17, gap0, nb - 1, fl, 1, 21, { bay: 40, cab: 0 });
home_moth_case(L, gap1, W + 23, nb - 1, fl, -1, 22, { bay: 40, cab: 0 });
const pane = new Uint8Array(N);
home_moth_window(L, pane, wx, wTop, wBot, { hw, dim: 1, noMoon: 1 });
{
const Wl = R.wal, cy = wBot + 4;
home_moth_fill(L, gap0, cy, gap1 - gap0, fl - cy, Wl[2]);
L.rect(gap0, cy, gap1 - gap0, 1, Wl[4]).rect(gap0, cy + 1, gap1 - gap0, 1, Wl[3]);
for (let y = cy + 5; y < fl - 4; y += 9) L.rect(gap0 + 2, y, gap1 - gap0 - 4, 1, Wl[1]).rect(wx - 1, y - 4, 3, 1, R.brass[2]);
}
const sx = M.round(home_moth_cl(W * 0.085, 13, 44));
const flame = home_moth_stub(L, sx, fl + 3);
if (wide) {
home_moth_openbook(L, sx + 9, fl + 4);
const T = Layer(W, H);
let y = fl + 2;
for (const [ramp, w, h, dx] of [[R.nv, 20, 4, 0], [R.ox, 17, 3, 2], [R.bkG, 18, 3, 1], [R.bkO, 15, 3, 3]]) {
y -= h;
T.rect(sx - 26 + dx, y, w, h, ramp[2]).rect(sx - 26 + dx, y, w, 1, ramp[4]).rect(sx - 26 + dx + w - 1, y + 1, 1, h - 1, ramp[1]).rect(sx - 24 + dx, y + 1, 1, h - 2, R.gold[1]);
}
home_moth_outline(T, sx - 28, y - 2, sx, fl + 4, 0.7);
L.put(T);
}
if (W >= 160) {
const lad = gap0 - (wide ? 26 : 16), T = Layer(W, H);
home_moth_ladder(T, lad, fl + 1, lad + 12, nb + 22);
home_moth_outline(T, lad - 6, nb + 18, lad + 30, fl + 3, 0.7);
L.put(T);
}
home_moth_frame(L, W, H, nb, np, big ? 12 : 8);
const lit = new Int8Array(N), moonK = new Float32Array(N), fade = new Float32Array(N);
const half = W / 2, rr = half - M.min(W * 0.3, 120), span = fl - nb;
const FK = [0, 0.3, 0.52, 0.7, 0.82];
lit.fill(-1);
for (let y = 0; y < H; y++) {
const v = (fl - y) / M.max(1, span);
let f0 = 0, band = false;
for (const th of [0.28, 0.5, 0.72]) { const e = (v - th) * span; if (e > 2) f0++; else if (e > 0) band = true; }
for (let x = 0; x < W; x++) {
const dd = half - M.abs(x + 0.5 - half), dt = dith(x, y);
let f = f0 + (band && dt ? 1 : 0);
if (dd > rr + 3 || (dd > rr && dt)) f++;
fade[y * W + x] = FK[f > 4 ? 4 : f];
}
}
home_moth_lightRings(lit, W, H, flame[0], flame[1] + 3, [[100, 1], [66, 2], [40, 3], [20, 4], [8, 5]], { ky: 1.1, kyUp: 1.25 });
for (let y = 0; y < H; y++) for (let x = 0; x < M.min(W, flame[0] + 110); x++) { const i = y * W + x; if (lit[i] >= 1) fade[i] = M.max(0, fade[i] - 0.3 * lit[i]); }
const sh = { g0: wTop + hw + 4, ga: wx - hw + 1, gb: wx + hw - 1, sl: 0.5 };
for (let y = M.max(0, wTop - 24); y < fl; y++) for (let x = M.max(0, wx - 44); x < M.min(W, wx + 40); x++) {
const i = y * W + x; if (pane[i]) continue;
const d = M.hypot(x + 0.5 - wx, (y + 0.5 - (wTop + wBot) / 2) * 0.5);
moonK[i] = d < 20 || (d < 23 && dith(x, y)) ? 0.1 : d < 32 || (d < 36 && dith4(x, y)) ? 0.05 : 0;
}
for (let y = sh.g0; y < fl; y++) {
const y1 = M.min(y, wBot), xa = sh.ga - sh.sl * (y - sh.g0), xb = sh.gb - sh.sl * (y - y1), k = 1 - (y - sh.g0) / (fl - sh.g0);
for (let x = M.max(0, M.floor(xa) - 2); x < M.min(W, M.ceil(xb) + 2); x++) {
const i = y * W + x; if (pane[i]) continue;
const e = M.min(x + 0.5 - xa, xb - x - 0.5);
if (e < 0 || (e < 1.5 && !dith(x, y))) continue;
moonK[i] = M.min(0.2, moonK[i] + (k > 0.5 ? 0.08 : k > 0.25 || dith(x, y) ? 0.05 : 0.02));
fade[i] = M.max(0, fade[i] - 0.25);
}
}
for (let i = 0; i < N; i++) if (pane[i]) { fade[i] = 0.38; lit[i] = 0; }
const raw = L.d.slice();
for (let i = 0; i < N; i++) L.d[i] = home_moth_post(raw[i], lit[i], 0, moonK[i], fade[i]);
const flick = (() => {
const a = new Int8Array(N), b = new Int8Array(N), cells = [];
home_moth_lightRings(a, W, H, flame[0], flame[1] + 3, [[22, 1]], { ky: 1.1, kyUp: 1.25 });
home_moth_lightRings(b, W, H, flame[0], flame[1] + 3, [[20, 1]], { ky: 1.1, kyUp: 1.25 });
for (let i = 0; i < N; i++) if (a[i] && !b[i]) { const f = home_moth_post(raw[i], lit[i] + 1, 0, moonK[i], fade[i]); if (f !== L.d[i]) cells.push(i, f); }
return cells;
})();
const fx = (t) => {
const F = Layer(W, H), d = F.d, fk = M.floor(t / 120);
if (moth_hash(fk, 5, 13) < 0.12) for (let k = 0; k < flick.length; k += 2) d[flick[k]] = flick[k + 1];
moth_flame(F, flame[0], flame[1], fk);
{
const a = 2 * M.PI * t / 9400, rx = 13 + 5 * M.sin(2 * M.PI * t / 23000), ry = 7 + 2 * M.sin(2 * M.PI * t / 17000);
const x = M.round(flame[0] + rx * M.cos(a) + 1.5 * M.sin(a * 3.3)), y = M.round(flame[1] - 6 + ry * M.sin(a) + 1.2 * M.cos(a * 2.6));
const dd = M.hypot(x - flame[0], y - flame[1]), lv = dd < 10 ? 4 : dd < 16 ? 3 : 2;
moth_map(F, x - 2, y - 1, home_moth_FLY[M.floor(t / 90) % 3], { w: R.fur[lv + 1], b: R.fur[lv - 2] });
}
for (let k = 0; k < 3; k++) {
const per = 14000 + k * 3100, ph = (((t + k * 5100) % per) + per) % per / per;
const yy = M.round(sh.g0 + 10 + ph * (fl - sh.g0 - 20)), xx = M.round((sh.ga + sh.gb) / 2 - sh.sl * (yy - sh.g0) + 4 * M.sin(ph * 7 + k * 2));
const i = yy * W + xx;
if (xx >= 0 && xx < W && yy < H && moonK[i] >= 0.07 && !pane[i]) d[i] = mix(L.d[i], C.moon, 0.22);
}
{
const u = ((t % 31000) + 31000) % 31000, s = (u - 6000) / 5200;
if (s > 0 && s < 1) {
let x = wx + M.round(3 * M.sin(2 * M.PI * s * 1.4)), y = wTop + hw + 16 + M.round(6 * M.sin(2 * M.PI * s * 1.1));
if (s < 0.15) y -= M.round((0.15 - s) * 140);
if (s > 0.85) { y -= M.round((s - 0.85) * 150); x -= M.round((s - 0.85) * 60); }
const rows = M.floor(t / 95) % 2 ? ['w...w', '.wbw.', '..b..'] : ['.....', 'wwbww', '..b..'];
rows.forEach((row, j) => { for (let i = 0; i < 5; i++) { const qx = x - 2 + i, qy = y - 1 + j, q = qy * W + qx; if (row[i] !== '.' && qx >= 0 && qx < W && qy >= 0 && pane[q]) d[q] = row[i] === 'b' ? C.wm : C.wm2; } });
}
}
return F;
};
return { base: L, fx };
}
return { scene: scene_moth, door: typeof door_moth === 'function' ? door_moth : null, kit: typeof kit_moth === 'function' ? kit_moth : null, times: typeof moth_TIMES === 'object' ? moth_TIMES : null, home: typeof home_moth === 'function' ? home_moth : null };
},
