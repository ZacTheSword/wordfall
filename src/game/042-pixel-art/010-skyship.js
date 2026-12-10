skyship: () => {
const skyship_R = {
sky: ['#0c1222', '#10182b', '#141f35', '#192741', '#1f304c', '#263a57', '#2f4460', '#3b4e69', '#4a5770', '#5b6075', '#6e6878', '#837178', '#9a7c78', '#b28a76', '#c89a74', '#daac78', '#e8be82'],
cloud: ['#1b1c31', '#22243c', '#2b2d48', '#363654', '#42405e', '#504967', '#60526e', '#715b72', '#846575', '#987076', '#ac7c77', '#c08a78', '#d29a7c', '#e0ac82', '#ecc08e', '#f4d29e'],
rock: ['#141220', '#1b1829', '#231f33', '#2c263d', '#363046', '#423a50', '#50465a', '#605262'],
skin: ['#1c0f14', '#2e171b', '#442022', '#5c2c28', '#763b2e', '#904c35', '#a85f3e', '#c0744a', '#d48c58', '#e4a66a'],
hair: ['#17151b', '#24212a', '#353139', '#48434b', '#5d575d', '#746c6e', '#8c8381', '#a69b94', '#c0b4a8'],
cap: ['#080a12', '#0c0f19', '#121621', '#181d2b', '#202736', '#293142', '#333c50', '#404a60'],
visor: ['#06060a', '#0e0e14', '#1a1a22', '#2e2c34', '#4a4448'],
coat: ['#0d0808', '#140c0b', '#1b100e', '#241612', '#2e1c16', '#3a231a', '#472b1f', '#563425', '#683f2b', '#7c4b31', '#925837', '#aa683f'],
fleece: ['#231c19', '#352b24', '#4a3d31', '#61503f', '#79654f', '#917b60', '#a99172', '#bfa684', '#d3bb97', '#e3cfac'],
scarf: ['#261408', '#3a1f0b', '#53300f', '#6d4013', '#885217', '#a1641c', '#b77722', '#c98b2c', '#d89f39', '#e4b34c'],
vest: ['#0a0f13', '#0f161c', '#141e26', '#1b2730', '#23313b', '#2c3c47', '#374852'],
belt: ['#100a08', '#1a110c', '#261811', '#342116', '#432b1c'],
wood: ['#0d0a0a', '#140f0e', '#1c1513', '#251c18', '#30241e', '#3c2d24', '#4a372b', '#5a4332', '#6c5039', '#805f42', '#95704c', '#aa8258'],
crate: ['#100d0c', '#181411', '#211b16', '#2b241c', '#372e23', '#44392a', '#534532', '#63523b', '#755f44', '#886e4e', '#9c7e59', '#b08f65'],
rope: ['#16110c', '#221a12', '#2f2419', '#3e3020', '#4f3e2a', '#624e35', '#765e40', '#8a704c', '#9e8358', '#b29664'],
brass: ['#1a1208', '#2c1e0c', '#432e12', '#5e4018', '#7c5620', '#9a6e2a', '#b88834', '#d4a442', '#e8c05a', '#f6dc84'],
iron: ['#0a0a0e', '#121218', '#1c1c24', '#272730', '#33333e', '#42424e', '#545460'],
canvas: ['#0a0a0f', '#100f16', '#16151d', '#1d1b24', '#25222b', '#2e2a33', '#38323b', '#433b43', '#50464c', '#5e5156'],
paper: ['#2a2520', '#3b352d', '#4f473b', '#665c4b', '#7f735d', '#9a8c70', '#b5a684', '#cfc09c', '#e2d6b8'],
pen: ['#1c1510', '#3a2a1c', '#5e3a22', '#7a4a26', '#9c5e2c', '#b8743a'],
ribbon: ['#2a0c10', '#481418', '#6a1e20', '#8c2a28', '#a83a30'],
};
const skyship_C = {
ink: '#0c080b', eye: '#130a0e', catch: '#f6e4c4', mouth: '#3a1a1c',
rim: '#9aa6d0', rim2: '#c4c8e4', sun: '#f4c47a',
glass: ['#10222a', '#1c3a44', '#2c5862', '#4a8686', '#8cc0b4', '#e6f2e0'],
tile: '#e2d6b8', tile2: '#a89878', tileInk: '#231c2c',
pow: ['#6fe3ff', '#ff7a2a'],
gem: ['#0e2a3a', '#1a4e66', '#2a82ad', '#58c6e2', '#a8ecfa', '#f0fcff'],
bird: '#221d2e',
};
const skyship_cache = new Map();
function skyship_memo(key, fn) {
let v = skyship_cache.get(key);
if (!v) { if (skyship_cache.size > 400) skyship_cache.clear(); v = fn(); skyship_cache.set(key, v); }
return v;
}
function skyship_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
const I = Int32Array.from(idx);
return { idx: I, col, xs: Int16Array.from(I, i => i % L.w), ys: Int16Array.from(I, i => Math.floor(i / L.w)) };
}
function skyship_paint(dst, part, dx = 0, dy = 0, tall = false) {
const { idx, col } = part;
if (!dx && !dy && !tall) { for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; return; }
const { xs, ys } = part, w = dst.w, h = dst.h;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x >= 0 && y >= 0 && x < w && y < h) dst.d[y * w + x] = col[k]; }
}
const skyship_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const skyship_bay = (x, y) => (skyship_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
function skyship_q(ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += (skyship_bay(x, y) - 0.5) * d;
return ramp[Math.max(0, Math.min(n, Math.round(f)))];
}
const skyship_hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const skyship_cl = (v, a, b) => Math.max(a, Math.min(b, v));
function skyship_map(L, x0, y0, rows, pal) {
for (let j = 0; j < rows.length; j++) {
const row = rows[j];
for (let i = 0; i < row.length; i++) {
const ch = row[i]; if (ch === '.') continue;
const c = pal[ch]; if (!c) continue;
L.p(x0 + i, y0 + j, typeof c === 'function' ? c(x0 + i, y0 + j) : c);
}
}
}
function skyship_fillMask(L, M, fn) { for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) { const k = M.d[y * M.w + x]; if (k) { const c = fn(x, y, k); if (c) L.p(x, y, c); } } }
function skyship_tube(L, A, B, w0, w1, fn) {
const len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len;
const nx = -uy, ny = ux, side = (nx * -0.85 + ny * -0.5) >= 0 ? 1 : -1;
const m = Math.max(w0, w1) / 2 + 1;
const x0 = Math.floor(Math.min(A[0], B[0]) - m), x1 = Math.ceil(Math.max(A[0], B[0]) + m);
const y0 = Math.floor(Math.min(A[1], B[1]) - m), y1 = Math.ceil(Math.max(A[1], B[1]) + m);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const px = x + 0.5 - A[0], py = y + 0.5 - A[1], s = px * ux + py * uy, o = px * nx + py * ny;
if (s < -0.6 || s > len + 0.6) continue;
const f = skyship_cl(s / len, 0, 1), w = (w0 + (w1 - w0) * f) / 2;
if (Math.abs(o) > w) continue;
const c = fn(x, y, (o / w) * side, f);
if (c) L.p(x, y, c);
}
}
function skyship_box(x, y, x0, y0, x1, y1) { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 8); }
function skyship_calm(x, y, W) {
if (y >= 46) return 1;
return 1 - Math.max(skyship_box(x, y, 8, 8, 96, 40), skyship_box(x, y, W - 102, 10, W - 8, 36));
}
function skyship_geom(W, H) {
const cx = Math.round(W / 2) + Math.max(0, Math.round((300 - W) * 0.17));
return {
cx, HZ: 62, SX: -26, SY: 60, // the horizon (at rest), the sun just off the left edge
RT: 79, // the far rail's top
wheel: [cx + 80, 70], isle: cx - 104, ship2: [cx + 112, 48],
};
}
function skyship_time(t) {
const cyc = 13600, u = ((t % cyc) + cyc) % cyc;
const at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; };
const arm = at(u, [[0, 0], [5200, 1], [5340, 2], [8560, 1], [8720, 0]]);
const tube = at(u, [[0, 0], [5480, 1], [5600, 2], [8240, 1], [8400, 0]]);
const down = (u >= 2100 && u < 3250) || (u >= 10900 && u < 11700) ? 1 : 0;
let blink = [1300, 4400, 9600, 12500].some(s => u >= s && u < s + 140);
if (arm === 2) blink = false;
const head = arm === 2 ? 3 : blink ? 2 : down ? 1 : 0;
const needle = Math.round(Math.sin(t / 640) * 1.1 + Math.sin(t / 230) * (down ? 0.9 : 0.3));
const bp = ((t % 4400) + 4400) % 4400, breath = bp < 2000 ? 1 : 0;
const bob = Math.round(2.2 * Math.sin(2 * Math.PI * t / 6800));
const bob2 = Math.round(1.4 * Math.sin(2 * Math.PI * t / 5100 + 1.7)); // the other ship, on its own swell
const wf = Math.floor(t / 130) & 3, cf = Math.floor(t / 180) % 3, pf = Math.floor(t / 115) & 3, chart = Math.floor(t / 260) % 3;
const sway = Math.sin(2 * Math.PI * t / 3300), swing = Math.sin(2 * Math.PI * t / 2700);
const flap = Math.floor(t / 160) % 3;
return { arm, tube, head, needle, breath, bob, bob2, wf, cf, pf, chart, sway, swing, flap, down };
}
const skyship_TIMES = { enter: 5000, buy: 1500, no: 1300 };
const skyship_EN = { r0: 250, r1: 1050, thr: 1180, thrB: 1280, cat: 1420, reach: 1620, step: 1720, pull: 1820, rail: 1920, slip: 2040, sink: 2100, look: 2150, out: 2420, crouch: 2520, spring: 2610, air: 2670, land: 2810, land2: 2900, stand: 2990, walk: 3050, plant: 4290 };
function skyship_pose(T, st) {
const P = { man: 1, my: 0, near: 0, far: T.arm, tube: T.tube, head: T.head, gog: 0, hx: 0, hy: T.head === 1 ? 1 : 0, glint: -1, tail: 1 };
const at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; };
const idle = () => { P.far = T.arm; P.tube = T.tube; P.head = T.head; P.hy = T.head === 1 ? 1 : 0; P.hx = 0; P.gog = 0; };
if (st && st.in !== undefined && st.in < skyship_TIMES.enter) {
const e = Math.max(0, st.in);
if (e < skyship_EN.plant) { P.man = 0; return P; }
const a = e - skyship_EN.plant;
P.my = at(a, [[0, 3], [70, 1], [140, 0]]);
P.near = at(a, [[0, 2], [430, 1], [600, 0]]);
P.far = at(a, [[0, 10], [90, 9], [210, 8], [350, 10], [420, 0]]);
P.tube = 0;
P.gog = a < 210 ? 1 : 0;
P.head = a >= 230 && a < 310 ? 2 : 0;
P.hy = 0;
if (a >= 670) idle();
} else if (st && st.act === 'buy' && st.at < skyship_TIMES.buy) {
const a = Math.max(0, st.at);
P.near = a < 1050 ? 1 : 0;
P.far = at(a, [[0, 0], [70, 1], [170, 4], [580, 5], [800, 1], [920, 0]]);
P.tube = 0;
P.hy = at(a, [[0, 0], [240, 1], [300, 2], [470, 1], [540, 0]]);
P.head = a >= 290 && a < 450 ? 2 : 0;
P.my = a >= 170 && a < 260 ? 1 : 0;
if (a >= 580 && a < 800) P.glint = (a - 580) / 220;
if (a >= 1150) idle();
} else if (st && st.act === 'no' && st.at < skyship_TIMES.no) {
const a = Math.max(0, st.at);
P.near = a < 1020 ? 1 : 0;
P.far = at(a, [[0, 0], [60, 1], [140, 6], [290, 7], [440, 6], [590, 7], [740, 1], [860, 0]]);
P.tube = 0;
P.hx = at(a, [[0, 0], [140, -1], [290, 1], [440, -1], [590, 1], [740, 0]]);
P.head = a >= 140 && a < 740 ? 2 : 0;
P.hy = 0;
P.my = a >= 60 && a < 160 ? 1 : 0;
if (a >= 1100) idle();
}
return P;
}
function skyship_pending(W, H, G) {
const list = [];
for (const b of [0, 1]) {
for (const f of [1, 4, 5, 6, 7]) list.push(['far', b, f, 0]);
list.push(['near', b, 1]);
}
return list;
}
function skyship_part(W, H, G, k) {
if (k[0] === 'far') return skyship_memo(`far|${W}|${H}|${k[1]}|${k[2]}|${k[3]}`, () => skyship_sparse(skyship_farArm(W, H, G, k[1], k[2], k[3])));
return skyship_memo(`near|${W}|${H}|${k[1]}|${k[2]}`, () => skyship_sparse(skyship_nearArm(W, H, G, k[1], k[2])));
}
function skyship_enterList(W, H, G) {
return skyship_memo(`enterList|${W}|${H}`, () => {
const A = [], B = [], sp = (fn) => () => skyship_sparse(fn());
for (const k of ['skiff', 'throwA', 'throwB', 'haul', 'reach', 'stepup', 'pull', 'onrail', 'look', 'crouch', 'spring', 'air']) A.push([`rig|${k}`, () => skyship_rig(k), 1]);
for (let f = 0; f < 4; f++) A.push([`rigw|scarf|${f}`, () => skyship_rigWind('scarf', f), 1]);
for (let f = 0; f < 3; f++) { A.push([`rigw|tail|${f}`, () => skyship_rigWind('tail', f), 1]); A.push([`skiff|${f}`, () => skyship_skiff(f), 1]); }
A.push([`deck|${W}|${H}`, sp(() => { const L = Layer(W, H); skyship_deckFill(L, W, H); return L; })]);
A.push([`fgN|${W}|${H}`, sp(() => skyship_counter(W, H, G, 1))]);
for (const k of ['land', 'land2', 'stand', 'wA', 'wB', 'wC', 'wD']) B.push([`rig|${k}`, () => skyship_rig(k), 1]);
B.push([`fg|${W}|${H}`, sp(() => skyship_counter(W, H, G))]);
for (const b of [0, 1]) {
B.push([`body|${W}|${H}|${b}`, sp(() => skyship_body(W, H, G, b))]);
for (const [h, g] of [[0, 1], [0, 0], [2, 0]]) B.push([`head|${W}|${H}|${b}|${h}|${g}`, sp(() => skyship_head(W, H, G, b, h, g))]);
for (const n of [2, 1, 0]) B.push([`near|${W}|${H}|${b}|${n}`, sp(() => skyship_nearArm(W, H, G, b, n))]);
for (const f of [10, 9, 8, 0]) B.push([`far|${W}|${H}|${b}|${f}|0`, sp(() => skyship_farArm(W, H, G, b, f, 0))]);
for (let f = 0; f < 4; f++) {
B.push([`scarf|${W}|${H}|${b}|${f}`, sp(() => skyship_scarf(W, H, G, b, f))]);
B.push([`scarfEnd|${W}|${H}|${b}|${f}`, sp(() => skyship_scarfEnd(W, H, G, b, f))]);
}
for (let f = 0; f < 2; f++) B.push([`braid|${W}|${H}|${b}|${f}`, sp(() => skyship_braid(W, H, G, b, f))]);
}
for (let f = 0; f < 3; f++) { B.push([`tail|${W}|${H}|${f}`, sp(() => skyship_tail(W, H, G, f))]); B.push([`chart|${W}|${H}|${f}`, sp(() => skyship_chartCorner(W, H, G, f))]); }
return { A, B };
});
}
function skyship_build(it) { if (!skyship_cache.has(it[0])) { if (it[2]) it[1](); else skyship_memo(it[0], it[1]); } }
function scene_skyship(W, H, t, st) {
const G = skyship_geom(W, H), T = skyship_time(t), b = T.breath;
const P = skyship_pose(T, st), n0 = skyship_cache.size;
const E = st && st.in !== undefined && st.in < skyship_EN.plant ? skyship_enter(G, Math.max(0, st.in)) : null;
if (E && st.in <= 0) { const Q = skyship_enterList(W, H, G); for (const it of Q.A) skyship_build(it); for (const it of Q.B) skyship_build(it); }
const F = E && E.fig;
if (!E && skyship_fcache.size) skyship_fcache.clear(); // she's at the counter: the shrunk figures aren't needed
const far = skyship_memo(`far|${W}|${H}`, () => skyship_far(W, H, G));
const out = Layer(W, H), od = out.d, fd = far.d;
const off = 4 - T.bob;
for (let y = 0; y < H; y++) { const r = (y + off) * W, o = y * W; for (let x = 0; x < W; x++) od[o + x] = fd[r + x]; }
const strips = skyship_memo(`strips|${W}|${H}`, () => skyship_strips(W, H, G));
skyship_drawStrip(out, strips.A, strips.cls, Math.floor(t / 300), T.bob);
skyship_drawStrip(out, strips.B, strips.cls, Math.floor(t / 95), T.bob);
const s2 = skyship_memo(`ship2|${W}|${H}`, () => skyship_sparse(skyship_ship2(W, H, G)));
skyship_paint(out, s2, 0, T.bob + T.bob2);
skyship_birds(out, G, t, T.bob);
if (E && E.skiff) skyship_drawSkiff(out, E.skiff, 'back');
if (F && F.mode !== 'deck') skyship_drawFig(out, F);
if (E && E.skiff) skyship_drawSkiff(out, E.skiff, 'hull');
const ship = skyship_memo(`ship|${W}|${H}`, () => skyship_sparse(skyship_ship(W, H, G)));
skyship_paint(out, ship);
skyship_lines(out, W, G, T);
const pen = skyship_memo(`pennant|${W}|${H}|${T.pf}`, () => skyship_sparse(skyship_pennant(W, H, G, T.pf)));
skyship_paint(out, pen);
if (E && E.line) skyship_drawLine(out, E.line);
if (F && F.mode === 'split') skyship_drawFig(out, F, 80); // over the rail: what is above its cap is in front of it
if (P.man) {
const my = P.my;
const body = skyship_memo(`body|${W}|${H}|${b}`, () => skyship_sparse(skyship_body(W, H, G, b)));
const head = skyship_memo(`head|${W}|${H}|${b}|${P.head}|${P.gog}`, () => skyship_sparse(skyship_head(W, H, G, b, P.head, P.gog)));
const scarf = skyship_memo(`scarf|${W}|${H}|${b}|${T.wf}`, () => skyship_sparse(skyship_scarf(W, H, G, b, T.wf)));
const near = skyship_part(W, H, G, ['near', b, P.near]);
const farA = skyship_part(W, H, G, ['far', b, P.far, P.tube]);
const scarfEnd = skyship_memo(`scarfEnd|${W}|${H}|${b}|${T.wf}`, () => skyship_sparse(skyship_scarfEnd(W, H, G, b, T.wf)));
const braid = skyship_memo(`braid|${W}|${H}|${b}|${T.flap & 1}`, () => skyship_sparse(skyship_braid(W, H, G, b, T.flap & 1)));
if (P.tail) skyship_paint(out, skyship_memo(`tail|${W}|${H}|${T.cf}`, () => skyship_sparse(skyship_tail(W, H, G, T.cf))), 0, my);
skyship_paint(out, scarfEnd, 0, my);
skyship_paint(out, body, 0, my);
skyship_paint(out, head, P.hx, P.hy + my);
skyship_paint(out, scarf, 0, my);
skyship_paint(out, near, 0, my);
skyship_paint(out, braid, 0, my);
skyship_paint(out, farA, 0, my);
}
if (F && F.mode === 'deck') {
skyship_paint(out, skyship_memo(`deck|${W}|${H}`, () => { const L = Layer(W, H); skyship_deckFill(L, W, H); return skyship_sparse(L); }));
skyship_drawFig(out, F);
skyship_paint(out, skyship_memo(`fgN|${W}|${H}`, () => skyship_sparse(skyship_counter(W, H, G, 1))));
} else {
const fg = skyship_memo(`fg|${W}|${H}`, () => skyship_sparse(skyship_counter(W, H, G)));
skyship_paint(out, fg);
}
const ch = skyship_memo(`chart|${W}|${H}|${T.chart}`, () => skyship_sparse(skyship_chartCorner(W, H, G, T.chart)));
skyship_paint(out, ch);
if (P.man && P.near === 0 && P.my === 0) skyship_needle(out, G, T.needle);
if (P.glint >= 0) skyship_glint(out, G.cx + 42, 22 - b, P.glint);
if (E && skyship_cache.size === n0) for (const it of skyship_enterList(W, H, G).B) if (!skyship_cache.has(it[0])) { skyship_build(it); break; }
if (!st && skyship_cache.size === n0) {
for (const k of skyship_memo(`pend|${W}|${H}`, () => skyship_pending(W, H, G))) {
const key = k[0] === 'far' ? `far|${W}|${H}|${k[1]}|${k[2]}|${k[3]}` : `near|${W}|${H}|${k[1]}|${k[2]}`;
if (!skyship_cache.has(key)) { skyship_part(W, H, G, k); break; }
}
}
return out;
}
function skyship_enter(G, e) {
const N = skyship_EN, cx = G.cx, o = { skiff: null, fig: null, line: null };
const at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; };
if (e >= N.r0 && e < N.sink + 700) {
let y, x = cx - 106, f = 2, wisp = -1;
if (e < N.r1) {
const u = (e - N.r0) / (N.r1 - N.r0);
y = 73 + 80 * Math.pow(1 - u, 2.4);
f = u < 0.6 ? (Math.floor(e / 80) & 1) : 1;
if (u > 0.45) wisp = (u - 0.45) / 0.55 * 0.6;
} else if (e < N.sink) {
y = at(e, [[N.r1, 73], [N.r1 + 90, 74], [N.r1 + 170, 76], [N.r1 + 250, 77], [N.r1 + 330, 76]]);
if (e < N.r1 + 260) wisp = 0.6 + (e - N.r1) / 260 * 0.4;
if (e >= N.r1 + 330 && Math.sin((e - N.r1 - 330) / 150) < -0.55) y = 77; // riding the air, a slow bob
if (e >= N.cat + 120 && e < N.cat + 190) { x += 1; y = 77; } // hauled in, it knocks against the rail
} else {
const k = (e - N.sink) / 650;
y = 76 + 100 * k * k;
f = Math.floor(e / 90) & 1;
}
o.skiff = { x, y: Math.round(y), f, wisp };
}
const sk = o.skiff || { x: cx - 106, y: 76 };
const wfR = Math.floor(e / 85) & 3, cfR = Math.floor(e / 100) % 3, wf = Math.floor(e / 130) & 3, cf = Math.floor(e / 160) % 3;
const fig = (pose, x, y, s, mode, w = wf, c = cf) => ({ pose, x, y, s, mode, wf: w, cf: c });
if (e < N.r0) o.fig = null;
else if (e < N.step) {
const pose = e < N.thr ? 'skiff' : e < N.thrB ? 'throwA' : e < N.cat + 40 ? 'throwB' : e < N.reach ? 'haul' : 'reach';
o.fig = fig(pose, sk.x + 50, sk.y + 7, 0.21, 'behind');
} else if (e < N.pull) o.fig = fig('stepup', sk.x + 50, sk.y + 7, 0.21, 'split');
else if (e < N.rail) o.fig = fig('pull', cx - 57, 81, 0.21, 'split', wfR, cfR);
else if (e < N.crouch) o.fig = fig(e >= N.look && e < N.out ? 'look' : 'onrail', cx - 58, 79, 0.21, 'deck', wfR, cfR);
else if (e < N.spring) o.fig = fig('crouch', cx - 58, 79, 0.21, 'deck', wfR, cfR);
else if (e < N.air) o.fig = fig('spring', cx - 58, 77, 0.21, 'deck', wfR, cfR);
else if (e < N.land) {
const u = (e - N.air) / (N.land - N.air);
o.fig = fig('air', cx - 58 - 3 * u, 77 - 10 * u + 29 * u * u, 0.21 + 0.018 * u, 'deck', wfR, cfR);
} else if (e < N.walk) o.fig = fig(e < N.land2 ? 'land' : e < N.stand ? 'land2' : 'stand', cx - 61, 96, 0.228, 'deck');
else {
const u = (e - N.walk) / (N.plant - N.walk), z0 = 1 / 0.228, z1 = 1 / 0.93, z = z0 + (z1 - z0) * u, s = 1 / z;
const wx = -61 * z0 * Math.max(0, (z - 1.16) / (z0 - 1.16));
o.fig = fig(['wA', 'wB', 'wC', 'wD'][Math.floor((e - N.walk) / 155) & 3], cx + wx * s, 81.2 + 64.8 * s, s, 'deck');
}
const knot = [cx - 74, 69], hand = (F) => { const h = skyship_POSES[F.pose].nh; return [F.x + h[0] * F.s, F.y + (h[1] - 146) * F.s]; };
if (e >= N.thrB && e < N.cat) {
const u = (e - N.thrB) / (N.cat - N.thrB), h = hand(o.fig);
const b = [h[0] + (knot[0] - h[0]) * u, h[1] + (knot[1] - h[1]) * u - 8 * Math.sin(Math.PI * u)];
o.line = { a: h, b, sag: 1 + 2 * u, loop: 1 };
} else if (e >= N.cat && e < N.reach) o.line = { a: knot, b: hand(o.fig), sag: e < N.cat + 80 ? 2 : 0, knot: 1 };
else if (e >= N.reach && e < N.slip) o.line = { a: knot, b: [sk.x + 40, sk.y - 1], sag: 0, knot: 1 };
else if (e >= N.slip && e < N.slip + 160) {
const k = (e - N.slip) / 160;
o.line = { a: [sk.x + 40, sk.y - 1], b: [knot[0] + 3 * k, knot[1] + 13 * k * k], sag: 2 + 2 * k, loop: 1 };
}
return o;
}
const skyship_fcache = new Map();
function skyship_fmemo(key, fn) {
let v = skyship_fcache.get(key);
if (!v) { if (skyship_fcache.size > 240) skyship_fcache.clear(); v = fn(); skyship_fcache.set(key, v); }
return v;
}
function skyship_drawFig(out, F, clip = 1e9) {
const q = skyship_POSES[F.pose], s = Math.round(F.s * 400) / 400, [tx, ty] = q.t;
const fx = Math.round(F.x), fy = Math.round(F.y);
const tail = skyship_fmemo(`t|${F.cf}|${tx}|${ty}|${s}`, () => skyship_shrink(skyship_rigWind('tail', F.cf), s, tx, ty));
const scarf = skyship_fmemo(`s|${F.wf}|${tx}|${ty}|${s}`, () => skyship_shrink(skyship_rigWind('scarf', F.wf), s, tx, ty));
const body = skyship_fmemo(`b|${F.pose}|${s}`, () => skyship_shrink(skyship_rig(F.pose), s));
skyship_putFig(out, tail, fx, fy, clip);
skyship_putFig(out, scarf, fx, fy, clip);
skyship_putFig(out, body, fx, fy, clip);
}
function skyship_drawLine(out, ln) {
const R = skyship_R, [ax, ay] = ln.a, [bx, by] = ln.b, n = Math.ceil(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) * 1.5) + 1;
let px = null, py = null;
for (let i = 0; i <= n; i++) {
const u = i / n, x = Math.round(ax + (bx - ax) * u), y = Math.round(ay + (by - ay) * u + ln.sag * 4 * u * (1 - u));
if (x === px && y === py) continue;
out.p(x, y, (i & 2) ? R.rope[7] : R.rope[5]);
px = x; py = y;
}
if (ln.loop) { const x = Math.round(bx), y = Math.round(by); out.p(x - 1, y, R.rope[6]).p(x + 1, y, R.rope[4]).p(x, y - 1, R.rope[7]).p(x, y + 1, R.rope[3]); }
if (ln.knot) { const [x, y] = ln.a; out.p(x - 1, y, R.rope[8]).p(x + 1, y, R.rope[5]).p(x - 1, y + 1, R.rope[6]).p(x + 1, y + 1, R.rope[3]).p(x, y + 1, R.rope[4]); }
}
function skyship_glint(out, x, y, k) {
const r = k < 0.3 ? 2 + Math.round(k * 6) : Math.max(0, Math.round(4 - (k - 0.3) * 6));
const c0 = '#fff6d8', c1 = '#f0c870';
out.p(x, y, c0);
for (let i = 1; i <= r; i++) { const c = i === 1 ? c0 : c1; out.p(x + i, y, c).p(x - i, y, c).p(x, y + i, c).p(x, y - i, c); }
if (r >= 2) out.p(x + 1, y + 1, c1).p(x - 1, y - 1, c1).p(x + 1, y - 1, c1).p(x - 1, y + 1, c1);
}
const skyship_RW = 144, skyship_RH = 196, skyship_RX = 66, skyship_RG = { cx: 66 };
function skyship_ik(A, B, l1, l2, s) {
const dx = B[0] - A[0], dy = B[1] - A[1], d0 = Math.hypot(dx, dy) || 1, ux = dx / d0, uy = dy / d0;
const d = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(d0, l1 + l2 - 0.01));
const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
const J = [A[0] + ux * a - uy * h * s, A[1] + uy * a + ux * h * s];
const ex = B[0] - J[0], ey = B[1] - J[1], el = Math.hypot(ex, ey) || 1;
return [J, [J[0] + ex / el * l2, J[1] + ey / el * l2]];
}
function skyship_finish(L, rim, k) {
const W = L.w, H = L.h, d = L.d;
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let i = 0; i < d.length; i++) if (d[i]) { const x = i % W, y = (i - x) / W; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
if (x1 < 0) return null;
if (rim) {
const tint = rim > 0 ? skyship_C.sun : skyship_C.rim, add = [];
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const c = d[y * W + x]; if (!c) continue;
const nx = x - rim; if (nx < 0 || nx >= W || !d[y * W + nx]) add.push(y * W + x, mix(c, tint, k));
}
for (let i = 0; i < add.length; i += 2) d[add[i]] = add[i + 1];
}
const add = [];
const X0 = Math.max(0, x0 - 1), X1 = Math.min(W - 1, x1 + 1), Y0 = Math.max(0, y0 - 1), Y1 = Math.min(H - 1, y1 + 1);
for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
if (d[y * W + x]) continue;
const n = (y > 0 && d[(y - 1) * W + x]) || (x > 0 && d[y * W + x - 1]) || (x < W - 1 && d[y * W + x + 1]) || (y < H - 1 && d[(y + 1) * W + x]);
if (n) add.push(y * W + x, mix(n, skyship_C.ink, 0.72));
}
for (let i = 0; i < add.length; i += 2) d[add[i]] = add[i + 1];
return [X0, Y0, X1, Y1];
}
function skyship_rigLeg(hip, ank, toe, near) {
const R = skyship_R, L = Layer(skyship_RW, skyship_RH), base = near ? 0.06 : -0.12;
const [kn, ak] = skyship_ik(hip, ank, 23, 21, -1);
const cloth = (x, y, a) => skyship_q(R.vest, 0.4 + base + (a > 0.4 ? 0.2 : a < -0.3 ? -0.16 : 0), x, y, 0.4);
skyship_tube(L, hip, kn, 11, 9, cloth);
skyship_tube(L, kn, ak, 9, 8, cloth);
const leather = (x, y, a) => skyship_q(R.belt, 0.56 + base + (a > 0.3 ? 0.34 : a < -0.3 ? -0.26 : 0), x, y);
skyship_tube(L, [ak[0], ak[1] - 6], [ak[0], ak[1] + 2], 9, 9, leather);
const c = Math.cos(toe), sn = Math.sin(toe);
skyship_tube(L, [ak[0] - 3 * c, ak[1] + 3 - 3 * sn], [ak[0] + 8 * c, ak[1] + 3 + 8 * sn], 7, 5, leather);
L.box = skyship_finish(L, 1, near ? 0.4 : 0.2);
return { L, kn };
}
function skyship_rigArm(sh, hand, bend, near, c) {
const R = skyship_R, L = Layer(skyship_RW, skyship_RH);
const [el, wr] = skyship_ik(sh, hand, 19, 17, bend);
const lit = near ? 0.12 : 0;
skyship_tube(L, sh, el, 9, 8, (x, y, a, s) => skyship_q(R.coat, (a > 0.4 ? 0.58 : a > -0.3 ? 0.38 : 0.2) + lit + (s < 0.12 ? 0.04 : 0), x, y, 0.4));
skyship_tube(L, el, wr, 8, 7, (x, y, a, s) => {
let v = (a > 0.35 ? 0.56 : a > -0.35 ? 0.36 : 0.18) + lit;
if (s < 0.14 && a < 0.2) v = 0.16;
if (s > 0.74) v = s < 0.8 ? 0.14 : a > 0 ? 0.66 + lit : 0.42 + lit;
return skyship_q(R.coat, v, x, y, 0.4);
});
const ux = (wr[0] - el[0]) / 17, uy = (wr[1] - el[1]) / 17, hx = Math.round(wr[0] + ux * 2.5), hy = Math.round(wr[1] + uy * 2.5);
const pal = { k: R.skin[4], s: R.skin[6], S: R.skin[7 + (near ? 1 : 0)], T: R.skin[9], d: R.skin[3], b: R.brass[3], B: R.brass[7] };
if (c) skyship_map(L, hx - 3, hy - 3, ['.bBBb.', 'bBBBBb', 'kSSsBs', 'kSTssd', '.kddd.'], pal);
else skyship_map(L, hx - 2, hy - 2, ['.kSs.', 'kSTss', 'kSssd', '.kdd.'], pal);
L.box = skyship_finish(L, near ? 1 : -1, near ? 0.44 : 0.4);
return L;
}
function skyship_rigSkirt(wx0, wx1, wy, kn, hy, near) {
const R = skyship_R, L = Layer(skyship_RW, skyship_RH);
const h0 = kn[0] - (near ? 14 : 8), h1 = kn[0] + (near ? 8 : 14);
L.poly([[wx0, wy], [wx1, wy], [h1 + 1, hy], [h0 - 2, hy + 1]], '#000001');
const cs = L.d.slice(), ya = Math.max(0, Math.floor(wy)), yb = Math.min(skyship_RH - 1, Math.ceil(hy) + 2);
for (let y = ya; y <= yb; y++) {
let x0 = -1, x1 = -1;
for (let x = 0; x < skyship_RW; x++) if (cs[y * skyship_RW + x]) { if (x0 < 0) x0 = x; x1 = x; }
if (x0 < 0) continue;
for (let x = x0; x <= x1; x++) {
if (!cs[y * skyship_RW + x]) continue;
const u = (x - x0) / Math.max(1, x1 - x0);
let v = (near ? 0.64 : 0.4) - u * 0.32 + Math.sin(x * 0.7 + y * 0.05) * 0.06;
if (near && x === x1) v = 0.72; // the near front edge in the sun
if (y >= hy - 1) v -= 0.16;
L.d[y * skyship_RW + x] = skyship_q(R.coat, v, x, y, 0.45);
}
}
L.box = skyship_finish(L, 0, 0);
return L;
}
const skyship_POSES = {
skiff: { t: [0, 0], nh: [-13, 74], fh: [27, 88], nf: [-6, 140, 0], ff: [7, 139, 0] },
throwA: { t: [2, 1], nh: [8, 88], fh: [26, 84], nf: [-6, 140, 0], ff: [7, 139, 0], nbend: -1 },
throwB: { t: [-3, -1], nh: [-38, 30], fh: [28, 72], nf: [-6, 140, 0], ff: [8, 139, 0.2] },
haul: { t: [3, 1], nh: [-9, 64], fh: [4, 72], nf: [-7, 140, 0], ff: [7, 139, 0], fbend: 1 },
reach: { t: [1, 0], nh: [-20, 84], fh: [20, 46], nf: [-1, 132, 0.4], ff: [7, 139, 0], fbend: -1 },
stepup: { t: [2, 2], nh: [-22, 80], fh: [20, 46], nf: [1, 121, 0], ff: [7, 139, 0.2], fbend: -1 },
pull: { t: [1, 0], nh: [-21, 84], fh: [25, 55], nf: [0, 130, 0], ff: [9, 145, 0.7], fbend: -1 },
onrail: { t: [0, 0], nh: [-21, 86], fh: [33, 27], nf: [-4, 140, 0], ff: [6, 140, 0], fbend: -1 },
look: { t: [2, 2], nh: [-19, 88], fh: [33, 27], nf: [-4, 140, 0], ff: [6, 140, 0], fbend: -1, h: [2, 2] },
crouch: { t: [5, 15], nh: [10, 98], fh: [36, 74], nf: [-4, 140, 0], ff: [6, 140, 0] },
spring: { t: [0, -3], nh: [-14, 44], fh: [34, 36], nf: [-2, 143, 0.8], ff: [8, 143, 0.8] },
air: { t: [0, 0], nh: [-32, 62], fh: [42, 56], nf: [-1, 128, 0.4], ff: [11, 126, 0.3] },
land: { t: [2, 21], nh: [-10, 106], fh: [30, 102], nf: [-12, 140, 0], ff: [11, 140, 0] },
land2: { t: [1, 9], nh: [-17, 96], fh: [27, 94], nf: [-11, 140, 0], ff: [10, 140, 0] },
stand: { t: [0, 0], nh: [-21, 88], fh: [23, 88], nf: [-8, 140, 0], ff: [7, 140, 0], nc: 1 },
wA: { t: [0, 2], nh: [-25, 80], fh: [20, 94], nf: [1, 143, -0.3], ff: [3, 135, 0.6], nc: 1, nb: 1 },
wB: { t: [0, -1], nh: [-20, 86], fh: [22, 88], nf: [-2, 140, 0], ff: [5, 131, 0.3], nc: 1 },
wC: { t: [0, 2], nh: [-12, 94], fh: [27, 80], nf: [-6, 135, 0.6], ff: [6, 144, -0.3], nc: 1, fb: 1 },
wD: { t: [0, -1], nh: [-20, 88], fh: [22, 86], nf: [-4, 131, 0.3], ff: [4, 140, 0], nc: 1 },
};
function skyship_rig(name) {
return skyship_memo(`rig|${name}`, () => {
const q = skyship_POSES[name], W = skyship_RW, H = skyship_RH, cx = skyship_RX, G = skyship_RG;
const out = Layer(W, H), [tx, ty] = q.t, A = (p) => [cx + p[0], p[1]];
const put = (L) => { const b = L.box; if (!b) return; for (let y = b[1]; y <= b[3]; y++) for (let x = b[0]; x <= b[2]; x++) { const c = L.d[y * W + x]; if (c) out.d[y * W + x] = c; } };
const part = (k, fn) => skyship_memo(`rigp|${k}`, () => skyship_sparse(fn()));
const shN = [cx - 17 + tx, 51 + ty], shF = [cx + 17 + tx, 51 + ty];
const nArm = () => skyship_rigArm(shN, A(q.nh), q.nbend || 1, true, q.nc);
const fArm = () => skyship_rigArm(shF, A(q.fh), q.fbend || 1, false, 0);
if (q.fb) put(fArm());
if (q.nb) put(nArm());
const lF = skyship_rigLeg([cx + 6 + tx, 97 + ty], A(q.ff), q.ff[2], false);
const lN = skyship_rigLeg([cx - 6 + tx, 97 + ty], A(q.nf), q.nf[2], true);
put(lF.L); put(lN.L);
const hem = (kn) => Math.round(113 + ty - Math.max(0, 118 + ty - kn[1]) * 0.6);
put(skyship_rigSkirt(cx - 1 + tx, cx + 20 + tx, 80 + ty, lF.kn, hem(lF.kn), false));
put(skyship_rigSkirt(cx - 21 + tx, cx + 2 + tx, 80 + ty, lN.kn, hem(lN.kn), true));
const body = part('body', () => { const L = skyship_body(W, H, G, 0); for (let i = 85 * W; i < L.d.length; i++) L.d[i] = null; return L; });
skyship_paint(out, body, tx, ty);
const h = q.h || [0, 0];
skyship_paint(out, part('head', () => skyship_head(W, H, G, 0, 0, 1)), tx + h[0], ty + h[1]);
skyship_paint(out, part('scarf', () => skyship_scarf(W, H, G, 0, 1)), tx, ty);
if (!q.nb) put(nArm());
skyship_paint(out, part('braid', () => skyship_braid(W, H, G, 0, 1)), tx, ty);
if (!q.fb) put(fArm());
const gl = Layer(W, H); skyship_glassL(gl, cx + 23 + tx, 82 + ty, cx + 31 + tx, 94 + ty, 1);
const gb = skyship_finish(gl, 0, 0);
for (let y = gb[1]; y <= gb[3]; y++) for (let x = gb[0]; x <= gb[2]; x++) { const i = y * W + x; if (gl.d[i] && !out.d[i]) out.d[i] = gl.d[i]; }
return skyship_rigBox(out);
});
}
function skyship_rigBox(L) {
let x0 = L.w, y0 = L.h, x1 = -1, y1 = -1;
const pal = [], at = new Map(), ix = new Int16Array(L.d.length).fill(-1);
for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
const c = L.d[y * L.w + x]; if (!c) continue;
if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
let k = at.get(c); if (k === undefined) { k = pal.length; pal.push(c); at.set(c, k); }
ix[y * L.w + x] = k;
}
const rgb = new Float32Array(pal.length * 4);
pal.forEach((c, k) => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; rgb.set([r, g, b, (r * 3 + g * 6 + b) / 10], k * 4); });
return { ix, pal, rgb, w: L.w, h: L.h, x0, y0, x1, y1 };
}
function skyship_rigWind(kind, f) {
return skyship_memo(`rigw|${kind}|${f}`, () => {
const W = skyship_RW, H = skyship_RH, G = skyship_RG;
return skyship_rigBox(kind === 'scarf' ? skyship_scarfEnd(W, H, G, 0, f) : skyship_tail(W, H, G, f));
});
}
function skyship_shrink(S, s, ox = 0, oy = 0) {
const RX = skyship_RX, thr = s < 0.3 ? 0.34 : s < 0.5 ? 0.42 : 0.5, { ix, rgb, pal } = S, SW = S.w, SH = S.h;
const X0 = Math.floor((S.x0 + ox - RX) * s) - 1, X1 = Math.ceil((S.x1 + 1 + ox - RX) * s) + 1;
const Y0 = Math.floor((S.y0 + oy - 146) * s) - 1, Y1 = Math.ceil((S.y1 + 1 + oy - 146) * s) + 1;
const w = X1 - X0 + 1, h = Y1 - Y0 + 1, o = new Int16Array(w * h).fill(-1);
const sx0 = new Int32Array(w + 1);
for (let X = 0; X <= w; X++) sx0[X] = Math.floor(RX + (X + X0) / s) - ox;
for (let Y = 0; Y < h; Y++) {
const ya = Math.floor(146 + (Y + Y0) / s) - oy, yb = Math.max(ya + 1, Math.floor(146 + (Y + Y0 + 1) / s) - oy);
for (let X = 0; X < w; X++) {
const xa = sx0[X], xb = Math.max(xa + 1, sx0[X + 1]);
let n = 0, m = 0, k = 0, r = 0, g = 0, b = 0, dark = -1;
for (let y = ya; y < yb; y++) {
if (y < 0 || y >= SH) { n += xb - xa; continue; }
for (let x = xa; x < xb; x++) {
n++;
if (x < 0 || x >= SW) continue;
const c = ix[y * SW + x]; if (c < 0) continue;
m++;
if (rgb[c * 4 + 3] < 26) { dark = c; continue; }
k++; r += rgb[c * 4]; g += rgb[c * 4 + 1]; b += rgb[c * 4 + 2];
}
}
if (!m || m < n * thr) continue;
if (!k) { o[Y * w + X] = dark; continue; }
r /= k; g /= k; b /= k;
let best = -1, bd = 1e9;
for (let y = Math.max(0, ya); y < Math.min(SH, yb); y++) for (let x = Math.max(0, xa); x < Math.min(SW, xb); x++) {
const c = ix[y * SW + x]; if (c < 0 || rgb[c * 4 + 3] < 26) continue;
const dd = (rgb[c * 4] - r) ** 2 + (rgb[c * 4 + 1] - g) ** 2 + (rgb[c * 4 + 2] - b) ** 2;
if (dd < bd) { bd = dd; best = c; }
}
o[Y * w + X] = best;
}
}
const xs = [], ys = [], col = [], ink = skyship_inkOf(S);
for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) {
const c = o[Y * w + X];
if (c >= 0) { xs.push(X + X0); ys.push(Y + Y0); col.push(pal[c]); continue; }
const nb = Y > 0 && o[(Y - 1) * w + X] >= 0 ? o[(Y - 1) * w + X] : X > 0 && o[Y * w + X - 1] >= 0 ? o[Y * w + X - 1] : X < w - 1 && o[Y * w + X + 1] >= 0 ? o[Y * w + X + 1] : Y < h - 1 && o[(Y + 1) * w + X] >= 0 ? o[(Y + 1) * w + X] : -1;
if (nb >= 0) { xs.push(X + X0); ys.push(Y + Y0); col.push(ink[nb]); }
}
return { xs: Int16Array.from(xs), ys: Int16Array.from(ys), col };
}
function skyship_inkOf(S) {
if (!S.ink) S.ink = S.pal.map(c => mix(c, skyship_C.ink, 0.74));
return S.ink;
}
function skyship_putFig(out, F, fx, fy, clip = 1e9, above = -1e9) {
const W = out.w, H = out.h, d = out.d;
for (let k = 0; k < F.xs.length; k++) {
const x = F.xs[k] + fx, y = F.ys[k] + fy;
if (x >= 0 && y >= 0 && x < W && y < H && y <= clip && y >= above) d[y * W + x] = F.col[k];
}
}
const skyship_SAIL = ['#2a2030', '#3b2c38', '#4f3a40', '#654a48', '#7c5c50', '#946e5a', '#ab8266', '#c09672', '#d2aa80', '#e0bf92', '#ecd4aa'];
function skyship_skiff(f) {
return skyship_memo(`skiff|${f}`, () => {
const R = skyship_R, B = Layer(76, 72), Hl = Layer(76, 72), Y = 58, xb = 4, xs = 66, xm = 16;
const top = (x) => { const u = (x - xb) / (xs - xb); return Y + 1 - 7 * Math.pow(Math.max(0, 0.2 - u) / 0.2, 1.6) - 3 * Math.pow(Math.max(0, u - 0.88) / 0.12, 2); };
const bot = (x) => { const u = (x - xb) / (xs - xb); return Y + 11 - 8 * Math.pow(1 - Math.min(1, u / 0.32), 2) - 5 * Math.pow(Math.max(0, u - 0.78) / 0.22, 2); };
const tack = [xm + 2, Y - 6], throat = [xm + 2, Y - 34], peak = [xm + 21, Y - 50], clew = [xm + 25, Y - 7];
const belly = [1, 3, 5][f], sag = [3, 1, 0][f], pts = [tack, throat];
for (let i = 0; i <= 18; i++) {
const k = i / 18, x = peak[0] + (clew[0] - peak[0]) * k, y = peak[1] + (clew[1] - peak[1]) * k;
const flap = f === 0 ? Math.sin(k * 14) * 1.6 : f === 1 ? Math.sin(k * 7) * 0.6 : 0;
pts.push([x + belly * Math.sin(Math.PI * k) + flap, y]);
}
for (let i = 1; i < 6; i++) { const k = i / 6; pts.push([clew[0] + (tack[0] - clew[0]) * k, tack[1] - 1 + sag * Math.sin(Math.PI * k)]); }
const S = Layer(76, 72);
S.poly(pts, '#000001');
for (let y = 0; y < 72; y++) {
let x0 = -1, x1 = -1;
for (let x = 0; x < 76; x++) if (S.d[y * 76 + x]) { if (x0 < 0) x0 = x; x1 = x; }
if (x0 < 0) continue;
for (let x = x0; x <= x1; x++) {
if (!S.d[y * 76 + x]) continue;
const a = (x - x0) / Math.max(1, x1 - x0), h = (Y - 6 - y) / 44; // across from the luff; up from the foot
let v = 0.74 - 0.4 * Math.pow(a, 1.2) - h * 0.1;
if (f === 2) v += 0.1 * Math.sin(Math.PI * Math.min(1, a * 1.6)) - (a > 0.62 && a < 0.74 ? 0.1 : 0);
if (f === 0) v += ((x * 2 + y + 3) % 8 < 2 ? -0.18 : (x * 2 + y + 3) % 8 < 4 ? 0.06 : 0); // shivering folds
if (f === 1 && (x + y) % 9 === 0 && a > 0.4) v -= 0.12;
if ((x - xm) % 5 === 0 && a > 0.08) v -= 0.05; // the cloths' seams
if (x === x1) v -= 0.14; // the leech's tabling
if (x === x0) v += 0.08;
let c = skyship_q(skyship_SAIL, v, x, y, 0.6);
if (h > 0.62 && h < 0.7) c = skyship_q(R.scarf, 0.86 - a * 0.5, x, y); // a saffron band, like her scarf
if (x >= xm + 12 && x <= xm + 16 && y >= Y - 21 && y <= Y - 16) c = skyship_q(skyship_SAIL, v - 0.14, x, y); // a patch
S.d[y * 76 + x] = c;
}
}
for (let i = 0; i < S.d.length; i++) if (S.d[i]) B.d[i] = S.d[i];
B.line(throat[0], throat[1], peak[0], peak[1], R.wood[6]);
B.line(throat[0] + 1, throat[1], peak[0] + 1, peak[1], R.wood[3]);
for (let x = xm; x <= clew[0] + 3; x++) { B.p(x, Y - 7, R.wood[7]); B.p(x, Y - 6, R.wood[3]); }
for (let y = Y - 51; y < Y + 2; y++) { B.p(xm, y, R.wood[7]); B.p(xm + 1, y, R.wood[3]); }
B.p(xm, Y - 52, R.brass[8]).p(xm + 1, Y - 52, R.brass[5]);
B.outlineSel(0.72, skyship_C.ink);
B.line(xm, Y - 50, xb + 1, Y - 10, R.rope[4]);
B.line(clew[0] + 3, Y - 6, xs - 8, Y - 2, R.rope[5]);
for (let i = 1; i <= 5; i++) B.p(xm + 1 + i, Y - 52 + ((i + f) % 3 === 0 ? 1 : 0), R.scarf[i < 3 ? 7 : 5]);
for (let x = xb; x <= xs; x++) {
const t0 = Math.round(top(x)), b0 = Math.round(bot(x)), u = (x - xb) / (xs - xb);
for (let y = t0; y <= b0; y++) {
const j = y - t0, k = Math.floor(j / 3);
let v = 0.6 - k * 0.07 - u * 0.12 + (skyship_hash(x >> 2, k, 91) - 0.5) * 0.06;
if (j % 3 === 2) v -= 0.14; // the lap of each strake
if (j === 0) v = 0.88 - u * 0.12;
let c = skyship_q(R.wood, v, x, y, 0.4);
if (j === 2) c = skyship_q(R.scarf, 0.66 - u * 0.24, x, y);
if (y === b0) c = R.wood[1];
Hl.p(x, y, c);
}
}
for (const [x, y, c] of [[xb, Y - 7, 7], [xb - 1, Y - 8, 8], [xb - 1, Y - 9, 8], [xb, Y - 10, 7], [xb + 1, Y - 10, 5], [xb + 1, Y - 9, 3], [xb, Y - 8, 4]]) Hl.p(x, y, R.wood[c]);
for (let y = Y - 11; y < Y - 1; y++) { Hl.p(xs - 1, y, R.wood[7]); Hl.p(xs, y, R.wood[3]); }
Hl.rect(xs - 2, Y - 16, 4, 5, R.brass[4]).rect(xs - 1, Y - 15, 2, 3, '#f4c47a').p(xs - 1, Y - 15, '#fff0c0').p(xs - 2, Y - 17, R.brass[7]).p(xs - 1, Y - 17, R.brass[6]);
Hl.line(xs - 2, Y - 3, xs - 9, Y - 6, R.wood[6]);
Hl.outlineSel(0.72, skyship_C.ink);
return { back: skyship_sparse(B), hull: skyship_sparse(Hl) };
});
}
function skyship_drawSkiff(out, k, part) {
skyship_paint(out, skyship_skiff(k.f)[part], k.x, k.y - 58);
if (part !== 'hull' || k.wisp < 0) return;
const R = skyship_R.cloud, w = k.wisp;
for (let i = 0; i < 4; i++) {
const r = (4.6 - (i & 1)) * (1 - w) + 0.6, px = k.x + 12 + 15 * i + w * 9, py = k.y - 2 + w * 14 + (i & 1) * 3;
if (r < 1) continue;
for (let y = Math.floor(py - r); y <= py + r; y++) for (let x = Math.floor(px - r * 1.6); x <= px + r * 1.6; x++) {
const dx = (x + 0.5 - px) / (r * 1.6), dy = (y + 0.5 - py) / r, d = dx * dx + dy * dy;
if (d > 1 || (d > 0.6 && skyship_hash(x, y, i + 7) > 0.55)) continue;
out.p(x, y, R[Math.max(6, Math.min(15, Math.round(13 - dy * 2.4 - dx * 1.2 - w * 3)))]);
}
}
}
function skyship_skyV(x, y, G) {
const v = skyship_cl(y / G.HZ, 0, 1.2);
let s = 0.06 + 0.5 * Math.pow(v, 1.7);
const dx = (x - G.SX) / 200, dy = (y - G.SY) / 40;
s += 0.46 * Math.exp(-(dx * dx + dy * dy) * 1.3);
const e = Math.exp(-Math.pow((y - (G.HZ - 4)) / 5, 2)) * (1 - Math.exp(-dx * dx * 0.8));
s -= 0.06 * e;
return s;
}
function skyship_warm(x, y, G) {
const dx = (x - G.SX) / 230, dy = (y - G.SY) / 70;
return 2.5 * Math.exp(-(dx * dx + dy * dy) * 1.1);
}
function skyship_puff(B, w, h, px, py, rx, ry, base, span, wrap, seed) {
for (let y = Math.floor(py - ry); y <= Math.ceil(py + ry); y++) {
if (y < 0 || y >= h) continue;
for (let x = Math.floor(px - rx); x <= Math.ceil(px + rx); x++) {
const dx = (x + 0.5 - px) / rx, dy = (y + 0.5 - py) / ry, d2 = dx * dx + dy * dy;
if (d2 > 1) continue;
const nz = Math.sqrt(1 - d2);
const lam = Math.max(0, -0.74 * dx - 0.4 * dy + 0.54 * nz);
let v = base + span * lam - (d2 > 0.82 && dy > 0 ? 0.6 : 0);
v += (skyship_bay(x, y) - 0.5) * 0.9 + (skyship_hash(x, y, seed) - 0.5) * 0.4;
let xx = x;
if (wrap) xx = ((x % w) + w) % w; else if (x < 0 || x >= w) continue;
B[y * w + xx] = 1 + skyship_cl(Math.round(v), 0, 15);
}
}
}
function skyship_far(W, H, G) {
const R = skyship_R, FH = H + 8, OFF = 4, L = Layer(W, FH);
for (let r = 0; r < FH; r++) { const y = r - OFF; for (let x = 0; x < W; x++) L.d[r * W + x] = skyship_q(R.sky, skyship_skyV(x, y, G), x, y, 0.7); }
const rs = rnd(41);
for (let i = 0; i < W / 9; i++) {
const x = Math.floor(rs() * W), y = Math.floor(rs() * 30) + 1;
if (skyship_calm(x, y, W) < 0.9 || x < 120) continue;
const r = y + OFF;
L.d[r * W + x] = mix(L.d[r * W + x], '#aab4d0', 0.35 + rs() * 0.3);
}
const B = new Uint8Array(W * FH);
const rr = rnd(7);
const towers = [[G.cx - 150, 26, 24, 0.9], [G.cx - 58, 14, 16, 0.6], [G.cx + 62, 20, 26, 0.75], [G.cx + 150, 30, 30, 0.85], [G.cx + 240, 22, 22, 0.7], [G.cx - 250, 20, 26, 0.8]];
for (const [tx, th, tw, k] of towers) {
const lobes = Math.round(tw * th / 30);
const pts = [];
for (let i = 0; i < lobes; i++) {
const s = rr(), hgt = s * th; // up the tower
const wAt = tw * (1 - 0.55 * Math.pow(s, 1.4));
pts.push([tx + (rr() - 0.5) * wAt, G.HZ + OFF + 2 - hgt, 3 + rr() * 4 * (1 - s * 0.5)]);
}
pts.sort((a, b) => a[1] - b[1]);
for (const [px, py, r] of pts) skyship_puff(B, W, FH, px, py, r * 1.15, r, 5.6 * k + 1.6, 7, false, 3);
}
for (let k = 0; k < 16; k++) {
const y = G.HZ + OFF + k * 1.6 + k * k * 0.12, rx = 3 + k * 1.3, ry = 1.2 + k * 0.45;
let x = -rx + rr() * rx;
while (x < W + rx) {
const rw = rx * (0.7 + rr() * 0.7);
skyship_puff(B, W, FH, x, y + (rr() - 0.5) * ry, rw, ry * (0.8 + rr() * 0.5), 7.6 - k * 0.32, 2.4 + k * 0.3, false, 5);
x += rw * (1.1 + rr() * 0.6);
}
}
for (let r = 0; r < FH; r++) for (let x = 0; x < W; x++) {
const i = B[r * W + x]; if (!i) continue;
const y = r - OFF, cls = Math.floor(skyship_warm(x, y, G) + skyship_bay(x, y) * 0.99);
L.d[r * W + x] = R.cloud[Math.min(15, i - 1 + cls)];
}
skyship_island(L, W, G, OFF);
return L;
}
function skyship_island(L, W, G, OFF) {
const R = skyship_R, ix = G.isle, iy = 47 + OFF, M = Layer(W, L.h);
M.ell(ix, iy, 17, 3.2, '#000001');
M.poly([[ix - 16, iy], [ix + 16, iy], [ix + 10, iy + 5], [ix + 5, iy + 9], [ix + 1, iy + 15], [ix - 2, iy + 10], [ix - 7, iy + 8], [ix - 12, iy + 4]], '#000002');
M.poly([[ix - 9, iy + 5], [ix - 6, iy + 5], [ix - 7, iy + 11]], '#000002');
M.poly([[ix + 7, iy + 4], [ix + 10, iy + 4], [ix + 8, iy + 9]], '#000002');
skyship_fillMask(L, M, (x, y, k) => {
const u = (x - ix) / 17;
if (k === '#000001') {
const top = y < iy - 1;
return top ? (u < -0.5 ? '#5a6440' : '#3e4838') : (u < -0.6 ? R.rock[6] : R.rock[3]);
}
let v = 0.3 - u * 0.15 - (y - iy) * 0.012 + (skyship_hash(x >> 1, y, 9) - 0.5) * 0.12;
if (u < -0.55) v += 0.22;
return skyship_q(R.rock, v, x, y, 0.5);
});
L.line(ix + 6, iy - 3, ix + 6, iy - 9, R.rock[1]).p(ix + 5, iy - 7, R.rock[1]).p(ix + 7, iy - 6, R.rock[1]).p(ix + 5, iy - 5, R.rock[1]).p(ix + 7, iy - 4, R.rock[1]).p(ix + 4, iy - 4, R.rock[1]);
L.rect(ix - 9, iy - 8, 3, 6, R.rock[2]).p(ix - 9, iy - 9, R.rock[2]).p(ix - 9, iy - 8, R.rock[5]).p(ix - 9, iy - 7, R.rock[4]);
for (const [dx, n] of [[-4, 4], [3, 3], [-10, 2]]) for (let j = 0; j < n; j++) L.p(ix + dx + (j > 1 ? 1 : 0), iy + 9 + j + (dx === 3 ? 2 : 0), R.rock[1]);
}
function skyship_strips(W, H, G) {
const mk = (P, h, y0, seed, rows) => {
const B = new Uint8Array(P * h), rr = rnd(seed);
for (const [yy, rx, ry, base, span, gap, fringe] of rows) {
let x = rr() * P;
const x1 = x + P;
while (x < x1) {
const rw = rx * (0.6 + rr() * 0.8);
if (rr() > gap) {
const n = 2 + Math.floor(rr() * 3);
for (let i = 0; i < n; i++) skyship_puff(B, P, h, x + (i - (n - 1) / 2) * rw * 0.7, yy - y0 + (rr() - 0.5) * ry, rw * 0.6, ry * (0.7 + rr() * 0.6), base, span, true, seed);
if (fringe) for (let k = 0; k < rw * 1.6; k++) {
const fx = Math.floor(x - rw * 1.4 + k * 1.8), fy = Math.round(yy - y0 + ry * 0.5);
const xx = ((fx % P) + P) % P;
if (fy >= 0 && fy < h && !B[fy * P + xx] && ((fx + fy) & 1)) B[fy * P + xx] = 1 + Math.max(0, Math.round(base - 1));
}
}
x += rw * (1.6 + rr() * 1.2);
}
}
return { B, P, h, y0 };
};
const A = mk(640, 30, G.HZ - 2, 11, [[G.HZ + 3, 9, 2.4, 6.2, 4.4, 0.25, 1], [G.HZ + 8, 13, 3.2, 5.2, 5.8, 0.3, 1]]);
const Bn = mk(720, 44, G.HZ + 4, 23, [[G.HZ + 13, 18, 4, 4.2, 7.2, 0.35, 1], [G.HZ + 22, 26, 5.5, 3.4, 8, 0.3, 1], [G.HZ + 34, 30, 7, 2.8, 8.4, 0.25, 0]]);
const cls = new Uint8Array(W * (H + 8));
for (let y = -4; y < H + 4; y++) for (let x = 0; x < W; x++) cls[(y + 4) * W + x] = Math.floor(skyship_warm(x, y, G) + skyship_bay(x, y) * 0.99);
return { A, B: Bn, cls };
}
function skyship_drawStrip(out, S, cls, dx, bob) {
const W = out.w, H = out.h, R = skyship_R.cloud, { B, P, h, y0 } = S;
for (let r = 0; r < h; r++) {
const y = y0 + r + bob; if (y < 0 || y >= H) continue;
const row = r * P, cr = (y + 4) * W, o = y * W;
for (let x = 0; x < W; x++) {
const sx = (((x - dx) % P) + P) % P, i = B[row + sx];
if (i) out.d[o + x] = R[Math.min(15, i - 1 + cls[cr + x])];
}
}
}
function skyship_ship2(W, H, G) {
const L = Layer(W, H), [sx, sy] = G.ship2, R = skyship_R;
const M = Layer(W, H);
M.ell(sx, sy, 12, 3.6, '#000001');
M.poly([[sx + 9, sy - 1], [sx + 15, sy - 5], [sx + 16, sy - 4], [sx + 13, sy]], '#000002');
M.poly([[sx + 9, sy + 1], [sx + 15, sy + 4], [sx + 16, sy + 3], [sx + 13, sy]], '#000002');
M.rect(sx - 4, sy + 5, 7, 2, '#000003');
skyship_fillMask(L, M, (x, y, k) => {
const u = (x - sx) / 12, w = (y - sy) / 3.6;
if (k === '#000003') return y === sy + 5 ? R.rock[4] : R.rock[2];
let v = 0.42 - u * 0.12 - w * 0.22;
if (k === '#000002') v = 0.3;
if (u < -0.7 && w < 0.4) v += 0.25;
return skyship_q(R.cloud, v * 0.62, x, y, 0.4);
});
L.p(sx - 3, sy + 4, R.rock[3]).p(sx + 2, sy + 4, R.rock[3]).p(sx - 2, sy + 5, '#e8b060');
for (let x = sx - 9; x <= sx + 9; x += 6) L.p(x, sy - 2, skyship_R.cloud[3]);
return L;
}
function skyship_birds(out, G, t, bob) {
const ink = skyship_C.bird, ink2 = mix(ink, skyship_R.cloud[6], 0.4);
const F = [['p...p', '.p.p.', '..p..'], ['.....', 'pp.pp', '..p..'], ['..p..', '.p.p.', 'p...p']];
const birds = [[G.cx + 78, 57, 0, 1], [G.cx + 88, 53, 900, 0.8], [G.cx + 96, 59, 1700, 0.9]];
for (const [bx, by, ph, sp] of birds) {
const tt = t + ph, k = Math.floor(tt / 170) % 6;
const fr = F[k < 3 ? [0, 1, 2][k] : 1];
const x = Math.round(bx + 3 * Math.sin(tt / 2300 * sp)), y = Math.round(by + 1.5 * Math.sin(tt / 1700 * sp)) + bob;
for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) if (fr[j][i] === 'p') out.p(x + i - 2, y + j - 1, j === 2 ? ink : ink2);
}
}
function skyship_envEdge(x, G) {
const d = Math.abs(x - G.cx);
let e = 11 - Math.pow(Math.max(0, d - 120), 2) / 640;
const k = (((x - G.cx - 12) % 24) + 24) % 24, c = Math.max(0, 1 - Math.abs(k - 12) / 6);
e += 2.4 * c * c;
return e;
}
function skyship_ship(W, H, G) {
const L = Layer(W, H);
skyship_envelope(L, W, G);
skyship_rigging(L, W, G);
skyship_rail(L, W, H, G);
skyship_cargo(L, W, H, G);
skyship_wheel(L, G);
return L;
}
function skyship_envelope(L, W, G) {
const R = skyship_R;
for (let x = 0; x < W; x++) {
const e = Math.floor(skyship_envEdge(x, G));
if (e < 0) continue;
const warm = Math.exp(-Math.pow((x - G.SX) / 260, 2));
const gore = (((x - G.cx) % 17) + 17) % 17;
for (let y = 0; y <= e; y++) {
const fb = e - y, calm = skyship_calm(x, y, W);
let v = 0.16 + 0.34 * Math.exp(-fb / 3.4) + 0.16 * warm * Math.exp(-fb / 5);
if (gore === 0) v -= 0.08; else if (gore === 1) v += 0.04;
const n1 = ((x + y * 2) % 12 + 12) % 12, n2 = ((x - y * 2) % 12 + 12) % 12;
if (fb < 7 && fb > 2 && (n1 === 0 || n2 === 0)) v -= 0.1;
if (fb <= 2) v += 0.06; // the reinforced band
if (fb === 3) v -= 0.08; // its stitched seam
if (fb === 0) v += 0.18 + 0.2 * warm; // the lower edge catching the sun
v = 0.22 + (v - 0.22) * (0.45 + 0.55 * calm);
L.p(x, y, skyship_q(R.canvas, v, x, y, 0.6));
}
}
}
function skyship_riggingPts(W, G) {
const pts = [];
for (let k = -12; k <= 12; k++) {
const x = G.cx + 24 + 24 * k;
if (x < -10 || x > W + 10) continue;
if (Math.abs(x - G.cx) < 30) continue;
const e = skyship_envEdge(x, G);
if (e < 2) continue;
pts.push([x, Math.round(e) + 1, Math.round(x + (x - G.cx) * 0.1), G.RT]);
}
return pts;
}
function skyship_rigging(L, W, G) {
const R = skyship_R;
for (const [x0, y0, x1, y1] of skyship_riggingPts(W, G)) {
const n = Math.max(Math.abs(x1 - x0), y1 - y0);
for (let i = 0; i <= n; i++) {
const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n);
const calm = skyship_calm(x, y, W);
L.p(x, y, mix(R.rope[(y & 3) === 0 ? 4 : 3], R.sky[3], 0.5 * (1 - calm)));
}
const dx = Math.round(x0 + (x1 - x0) * 0.88), dy = Math.round(y0 + (y1 - y0) * 0.88);
L.rect(dx - 1, dy - 1, 3, 3, R.wood[4]).p(dx - 1, dy - 1, R.wood[7]).p(dx, dy, R.wood[1]).p(dx + 1, dy + 1, R.wood[2]);
}
}
function skyship_rail(L, W, H, G) {
const R = skyship_R, RT = G.RT;
const warm = (x) => 0.14 * Math.exp(-Math.pow((x - G.SX) / 240, 2));
for (let x = 0; x < W; x++) {
const g = skyship_hash(x >> 2, 0, 31) * 0.06 + (skyship_hash(x, 1, 32) > 0.9 ? -0.05 : 0);
L.p(x, RT, skyship_q(R.wood, 0.72 + warm(x) + g, x, RT));
L.p(x, RT + 1, skyship_q(R.wood, 0.52 + warm(x) + g, x, RT + 1));
L.p(x, RT + 2, skyship_q(R.wood, 0.44 + g, x, RT + 2));
L.p(x, RT + 3, skyship_q(R.wood, 0.2, x, RT + 3));
for (let y = RT + 12; y < RT + 17; y++) {
const v = y === RT + 12 ? 0.5 : y === RT + 13 ? 0.38 : y === RT + 14 ? 0.3 : 0.16;
L.p(x, y, skyship_q(R.wood, v + g + warm(x) * 0.5, x, y));
}
}
const prof = [1, 2, 2, 1, 1, 1, 2, 2]; // half-widths down the post
for (let bx = ((G.cx % 7) + 7) % 7 - 7; bx < W + 7; bx += 7) {
for (let j = 0; j < 8; j++) {
const y = RT + 4 + j, hw = prof[j];
for (let i = -hw; i <= hw - 1; i++) {
const x = bx + i, s = (i + hw) / (2 * hw - 1 || 1);
const v = s < 0.34 ? 0.62 + warm(x) : s < 0.7 ? 0.4 : 0.22;
L.p(x, y, skyship_q(R.wood, v - (j === 0 ? 0.1 : 0), x, y));
}
}
}
}
function skyship_crate(L, x, y, w, h, R, seed) {
for (let i = 0; i < w; i++) L.p(x + i, y, skyship_q(R, 0.66, x + i, y));
for (let j = 1; j < h; j++) for (let i = 0; i < w; i++) {
const X = x + i, Y = y + j;
let v = 0.42 + (skyship_hash(X, Math.floor((j - 1) / 4), seed) - 0.5) * 0.08;
if ((j - 1) % 4 === 3) v = 0.2; // the gap between boards
if (i < 2) v = (j - 1) % 4 === 3 ? 0.36 : 0.62; // the end batten in the sun
if (i === w - 1 || i === w - 2) v -= 0.12;
if (j === h - 1) v -= 0.1;
L.p(X, Y, skyship_q(R, v, X, Y, 0.3));
}
L.p(x, y + 1, skyship_R.iron[5]).p(x + 1, y + 1, skyship_R.iron[4]).p(x + w - 1, y + 1, skyship_R.iron[2]).p(x, y + h - 1, skyship_R.iron[3]);
}
function skyship_barrel(L, x, y, w, h) {
const R = skyship_R;
for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
const X = x + i, Y = y + j, n = (i + 0.5) / w * 2 - 1, bulge = 1 - Math.pow((j + 0.5) / h * 2 - 1, 2) * 0.15;
if (Math.abs(n) > bulge + 0.02) continue;
let v = 0.62 - n * 0.36 - (j === 0 ? -0.06 : 0);
let c = skyship_q(R.wood, v, X, Y, 0.4);
if (j === 2 || j === h - 3 || j === Math.floor(h / 2)) c = skyship_q(R.iron, v * 0.9 + 0.1, X, Y);
L.p(X, Y, c);
}
}
function skyship_net(L, x0, y0, x1, y1, inside) {
const R = skyship_R;
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
if (inside && !inside(x, y)) continue;
const a = ((x + y) % 5 + 5) % 5, b = ((x - y) % 5 + 5) % 5;
if (a === 0 || b === 0) { const c = L.g(x, y); if (c) L.p(x, y, a === 0 && b === 0 ? R.rope[7] : mix(c, R.rope[5], 0.6)); }
}
}
function skyship_cargo(L, W, H, G) {
const R = skyship_R, cx = G.cx, RT = G.RT;
const stack = (x, alt) => {
skyship_crate(L, x, RT - 1, 26, 16, R.crate, 3 + alt);
if (alt) skyship_crate(L, x + 9, RT - 10, 14, 9, R.crate, 6);
else skyship_crate(L, x + 4, RT - 14, 18, 13, R.crate, 4);
L.line(x + 4, RT - 13, x + 22, RT + 14, R.rope[5]).line(x + 22, RT - 13, x + 4, RT + 14, R.rope[4]);
L.line(x, RT + 4, x + 26, RT + 4, R.rope[5]);
L.p(x + 13, RT, R.rope[7]).p(x + 12, RT + 1, R.rope[6]);
};
stack(cx - 100, 0);
skyship_barrel(L, cx - 124, RT + 1, 12, 15);
stack(cx - 260, 1);
skyship_barrel(L, cx - 226, RT + 1, 12, 15);
skyship_barrel(L, cx - 212, RT + 3, 11, 13);
const bx = cx + 108;
for (let y = RT - 6; y < RT + 15; y++) for (let x = bx - 3; x <= bx + 3; x++) L.p(x, y, skyship_q(R.wood, x < bx - 1 ? 0.6 : x < bx + 2 ? 0.42 : 0.24, x, y));
for (let y = RT - 14; y < RT - 6; y++) for (let x = bx - 5; x <= bx + 5; x++) {
const n = (x - bx) / 5.5, dy = (y - (RT - 6)) / 8;
if (n * n + dy * dy > 1.05) continue;
L.p(x, y, skyship_q(R.brass, 0.72 - n * 0.4 - (y === RT - 7 ? 0.3 : 0), x, y, 0.4));
}
L.p(bx - 3, RT - 12, R.brass[9]).p(bx - 2, RT - 13, R.brass[8]);
L.rect(bx - 5, RT - 10, 1, 2, R.brass[3]).rect(bx + 5, RT - 10, 1, 2, R.brass[2]);
skyship_barrel(L, cx + 156, RT + 1, 12, 15);
skyship_crate(L, cx + 172, RT + 2, 22, 13, R.crate, 8);
skyship_crate(L, cx + 206, RT - 9, 24, 24, R.crate, 9);
L.line(cx + 208, RT - 8, cx + 228, RT + 14, R.rope[4]).line(cx + 228, RT - 8, cx + 208, RT + 14, R.rope[5]);
const coil = (x) => {
for (let y = RT - 3; y <= RT + 11; y++) for (let X = x - 6; X <= x + 6; X++) {
const dx = (X + 0.5 - x) / 6, dy = (y + 0.5 - (RT + 4)) / 7.5, r = Math.sqrt(dx * dx + dy * dy);
if (r > 1 || r < 0.5) continue;
const turn = Math.floor((r - 0.5) * 8) & 1, lit = -dx * 0.6 - dy * 0.3;
L.p(X, y, skyship_q(R.rope, 0.42 + lit * 0.3 + (turn ? -0.12 : 0.06) + (r > 0.92 ? -0.1 : 0), X, y, 0.3));
}
L.p(x - 1, RT - 3, R.rope[8]).p(x, RT - 4, R.rope[6]).p(x + 1, RT - 3, R.rope[4]); // the turn over the rail
};
coil(cx - 140); coil(cx + 136); coil(cx + 254);
}
function skyship_wheel(L, G) {
const R = skyship_R, [wx, wy] = G.wheel;
for (let y = wy; y < G.RT + 15; y++) for (let x = wx - 2; x <= wx + 2; x++) L.p(x, y, skyship_q(R.wood, x === wx - 2 ? 0.62 : x === wx + 2 ? 0.2 : 0.4, x, y));
for (let k = 0; k < 8; k++) {
const a = k * Math.PI / 4 + 0.2, ca = Math.cos(a), sa = Math.sin(a);
for (let r = 2; r <= 17; r += 0.5) {
const x = Math.round(wx + ca * r), y = Math.round(wy + sa * r);
const lit = ca < -0.3 ? 0.66 : ca > 0.3 ? 0.3 : 0.48;
if (r > 13.5) { L.p(x, y, skyship_q(R.wood, lit + 0.06, x, y)); if (r > 14.5 && r < 16) L.p(x + (sa > 0.5 ? 1 : 0), y + (Math.abs(ca) > 0.5 ? 1 : 0), skyship_q(R.wood, lit - 0.14, x, y)); }
else L.p(x, y, skyship_q(R.wood, lit - 0.04, x, y));
}
}
for (let y = wy - 14; y <= wy + 14; y++) for (let x = wx - 14; x <= wx + 14; x++) {
const dx = x + 0.5 - wx, dy = y + 0.5 - wy, r = Math.sqrt(dx * dx + dy * dy);
if (r > 10.4 && r <= 12.6) {
const l = (-dx * 0.8 - dy * 0.5) / r;
const c = r < 11.3 ? skyship_q(R.brass, 0.5 + l * 0.32, x, y, 0.4) : skyship_q(R.wood, 0.44 + l * 0.26, x, y, 0.4);
L.p(x, y, c);
}
if (r <= 2.6) L.p(x, y, skyship_q(R.brass, 0.62 - dx * 0.12 - dy * 0.08, x, y));
}
L.p(wx - 1, wy - 1, R.brass[9]);
}
function skyship_lines(out, W, G, T) {
const R = skyship_R, cx = G.cx;
const pts = skyship_riggingPts(W, G);
const sA = pts.find(p => p[0] === cx - 72) || null, sB = pts.find(p => p[0] === cx - 120) || null;
const onStay = (p, f) => [p[0] + (p[2] - p[0]) * f, p[1] + (p[3] - p[1]) * f];
if (sA && sB) {
const A = onStay(sB, 0.36), B2 = onStay(sA, 0.5);
const mx = (A[0] + B2[0]) / 2 + 3 + T.sway * 2.2, my = (A[1] + B2[1]) / 2 + 9 - Math.abs(T.sway) * 1.2;
let px = null, py = null;
for (let i = 0; i <= 40; i++) {
const s = i / 40, x = (1 - s) * (1 - s) * A[0] + 2 * s * (1 - s) * mx + s * s * B2[0], y = (1 - s) * (1 - s) * A[1] + 2 * s * (1 - s) * my + s * s * B2[1];
const X = Math.round(x), Y = Math.round(y);
if (X !== px || Y !== py) out.p(X, Y, R.rope[Y > (A[1] + B2[1]) / 2 + 4 ? 3 : 5]);
px = X; py = Y;
}
}
const bx = cx + 44, top = Math.round(skyship_envEdge(bx, G)) + 1, len = 24;
const ang = T.swing * 0.07, ex = bx + Math.sin(ang) * len, ey = top + Math.cos(ang) * len;
out.line(bx, top, Math.round(ex), Math.round(ey), R.rope[4]);
const X = Math.round(ex), Y = Math.round(ey);
out.rect(X - 1, Y, 3, 5, R.wood[5]).p(X - 1, Y, R.wood[8]).p(X - 1, Y + 1, R.wood[7]).p(X + 1, Y + 3, R.wood[2]).p(X + 1, Y + 4, R.wood[2]).p(X, Y + 2, R.brass[7]);
out.p(X, Y + 5, R.iron[5]).p(X + 1, Y + 6, R.iron[4]).p(X, Y + 7, R.iron[3]);
}
function skyship_pennant(W, H, G, f) {
const L = Layer(W, H), R = skyship_R;
const px = G.cx - 74, py = 17, len = 24;
for (let i = 0; i < len; i++) {
const s = i / len, hw = 2.6 * (1 - s) + 0.4;
const wave = Math.sin(i * 0.42 - f * Math.PI / 2) * (0.4 + s * 1.8);
const yc = py + 2 + wave - s * 2;
for (let y = Math.round(yc - hw); y <= Math.round(yc + hw); y++) {
const top = y <= yc - hw + 1, crest = Math.cos(i * 0.42 - f * Math.PI / 2) > 0.3;
let v = 0.42 + (top ? 0.16 : 0) + (crest ? 0.14 : -0.06) - s * 0.08;
if (Math.abs(y - yc) < 0.6 && i > 3) v = 0.2; // a dark stripe down its length
L.p(px + 1 + i, y, mix(skyship_q(R.scarf, v, px + i, y), skyship_R.sky[4], 0.35 * (1 - skyship_calm(px + i, y, W))));
}
}
L.p(px, py, R.rope[6]).p(px, py + 1, R.rope[4]).p(px, py + 4, R.rope[4]);
return L;
}
function skyship_rimR(L, x0, x1, y0, y1, k = 0.4) {
const add = [];
for (let y = Math.max(0, y0); y < Math.min(L.h, y1); y++) for (let x = x0; x < x1; x++) {
const c = L.g(x, y); if (!c) continue;
if (!L.g(x + 1, y)) add.push([x, y, mix(c, skyship_C.rim, k)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
function skyship_rimL(L, x0, x1, y0, y1, k = 0.4) {
const add = [];
for (let y = Math.max(0, y0); y < Math.min(L.h, y1); y++) for (let x = x0; x < x1; x++) {
const c = L.g(x, y); if (!c) continue;
if (!L.g(x - 1, y)) add.push([x, y, mix(c, skyship_C.sun, k)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
function skyship_body(W, H, G, b) {
const R = skyship_R, cx = G.cx, L = Layer(W, H), M = Layer(W, H);
const Y = (y) => y < 72 ? y - b : y;
const P = (pts) => pts.map(([x, y]) => [cx + x, Y(y)]);
M.poly(P([[-11, 46], [-17, 48], [-20, 51], [-21, 58], [-20, 70], [-18, 79], [-20, 86], [-22, 97], [22, 97], [20, 86], [18, 79], [19, 70], [20, 58], [19, 51], [16, 48], [11, 46]]), '#000001');
M.poly(P([[-5, 49], [5, 49], [4, 64], [2, 79], [-2, 79], [-4, 64]]), '#000002');
M.poly(P([[-11, 48], [-5, 50], [-4, 64], [-7, 58], [-11, 53]]), '#000003');
M.poly(P([[11, 48], [5, 50], [4, 64], [7, 58], [11, 53]]), '#000004');
skyship_fillMask(L, M, (x, y, k) => {
const u = x - cx;
if (k === '#000002') {
let v = 0.6 - (u + 5) * 0.04 + ((x - cx + 30) % 3 === 0 ? -0.1 : 0);
if (y < Y(52)) v -= 0.12; // in the shade of the scarf
return skyship_q(R.vest, v, x, y, 0.4);
}
if (k === '#000003' || k === '#000004') {
const v = k === '#000003' ? 0.76 - (y - 48) * 0.006 : 0.4 + (u > 8 ? 0.06 : 0);
return skyship_q(R.coat, v, x, y, 0.5);
}
const n = (u + 21) / 42;
let v = 0.64 - n * 0.44;
if (y < 79) {
if (u > -12 && u < -9 && y > 60) v += 0.08;
if (u > 9 && u < 12 && y > 60) v += 0.08;
} else {
const f = Math.sin((u + 0.08 * (y - 82) * Math.sign(u)) * 0.62);
v += f * 0.08 * Math.min(1, (y - 82) / 8);
if (u >= 2 && u <= 3) v = 0.16; // the far skirt in the shadow of the near one
if (u === 1) v = 0.7; // the near front edge
}
if (y < Y(52)) v += 0.1; // the shoulders
if (y > 92) v -= 0.06;
return skyship_q(R.coat, v, x, y, 0.45);
});
for (let x = cx - 20; x <= cx + 20; x++) for (let y = 79; y <= 82; y++) {
if (!L.g(x, y)) continue;
const u = x - cx;
L.p(x, y, skyship_q(R.belt, (y === 79 ? 0.95 : y === 82 ? 0.3 : 0.6) - (u + 20) * 0.006, x, y));
}
skyship_map(L, cx - 3, 78, [
'BbbbbB',
'b.dd.b',
'B.dd.b',
'bbbbbb',
'.BbbB.',
].map(r => r), { B: R.brass[8], b: R.brass[5], d: R.belt[1] });
L.p(cx + 4, 83, R.belt[3]).p(cx + 4, 84, R.belt[2]).p(cx + 5, 85, R.belt[2]);
for (const by of [58, 64, 70]) { L.p(cx - 7, Y(by), R.brass[8]).p(cx - 6, Y(by), R.brass[5]).p(cx - 7, Y(by) + 1, R.brass[4]).p(cx - 6, Y(by) + 1, R.brass[2]); }
for (let x = cx + 9; x < cx + 17; x++) { L.p(x, 88, skyship_q(R.coat, 0.46, x, 88)); L.p(x, 89, skyship_q(R.coat, 0.1, x, 89)); }
for (let x = cx - 16; x < cx - 9; x++) { L.p(x, 88, skyship_q(R.coat, 0.7, x, 88)); L.p(x, 89, skyship_q(R.coat, 0.22, x, 89)); }
for (const by of [56, 61, 66, 71, 76]) L.p(cx - 1, Y(by), R.brass[7]).p(cx - 1, Y(by) + 1, R.brass[3]);
for (const [x, y] of [[-3, 72], [-4, 73], [-5, 74], [-6, 76], [-7, 78], [-8, 80], [-9, 82], [-10, 84], [-11, 86]]) L.p(cx + x, y < 72 ? Y(y) : y, (x & 1) ? R.brass[7] : R.brass[5]);
const C = Layer(W, H);
C.poly(P([[-4, 45], [-8, 40], [-12, 38], [-15, 41], [-17, 46], [-16, 51], [-11, 53], [-6, 50]]), '#000001');
C.poly(P([[4, 45], [8, 40], [12, 38], [15, 41], [16, 46], [15, 51], [10, 53], [6, 50]]), '#000002');
const add = [];
for (let y = 30; y < 60; y++) for (let x = cx - 20; x <= cx + 20; x++) if (!C.g(x, y) && (C.g(x - 1, y) || C.g(x + 1, y) || C.g(x, y - 1)) && skyship_hash(x, y, 5) > 0.55) add.push([x, y, C.g(x - 1, y) || C.g(x + 1, y) || C.g(x, y - 1)]);
for (const [x, y, k] of add) C.p(x, y, k);
skyship_fillMask(L, C, (x, y, k) => {
const u = x - cx, curl = skyship_hash(x >> 1, (y + (x & 1)) >> 1, 17), fine = skyship_hash(x, y, 18);
let v = k === '#000001' ? 0.7 - (u + 17) * 0.012 : 0.42 - (u - 4) * 0.02;
v += (curl > 0.62 ? 0.12 : curl < 0.25 ? -0.12 : 0) + (fine > 0.88 ? 0.08 : 0);
if (k === '#000001' && u > -8) v -= 0.14; // its inside, toward the neck
if (k === '#000002' && u < 8) v -= 0.12;
return skyship_q(R.fleece, v, x, y, 0.4);
});
skyship_rimR(L, cx + 4, cx + 30, Y(38), 96, 0.4);
skyship_rimL(L, cx - 30, cx - 4, Y(38), 96, 0.42);
L.outlineSel(0.72, skyship_C.ink);
return L;
}
function skyship_tail(W, H, G, f) {
const R = skyship_R, cx = G.cx, L = Layer(W, H);
const reach = [3, 7, 10][f], ripple = [0, 2, 1][f];
const edge = (y) => { const s = (y - 80) / 17; return 21 + s * (6 + reach) + Math.sin(y * 0.55 + f * 2.1) * (0.6 + s * 1.4); };
const pts = [[18, 79]];
for (let y = 80; y <= 97; y++) pts.push([edge(y + ripple * 0), y]);
pts.push([18, 97]);
L.poly(pts.map(([x, y]) => [cx + x, y]), R.coat[3]);
L.with('in', (Q) => {
for (let y = 79; y < 98; y++) for (let x = cx + 16; x < cx + 46; x++) {
const u = edge(y) - (x - cx);
let v = 0.26 + (u < 4 ? 0.1 : 0) + (u < 1.5 ? 0.12 : 0) + (Math.sin((y + f * 3) * 0.5 + x * 0.3) > 0.7 ? 0.06 : 0);
Q.p(x, y, skyship_q(R.coat, v, x, y, 0.4));
}
});
skyship_rimR(L, cx + 16, cx + 48, 79, 97, 0.5);
L.outlineSel(0.72, skyship_C.ink);
return L;
}
const skyship_FACE = [
/* y31 */   '.hiIIi78888877665...',
/* y32 */   '.iIIih78888887665...',
/* y33 */   '.IIih6788bbb87bb655.',
/* y34 */   '.Iihi5676ddd67d545..',
/* y35 */   '.hiiiI76dEEc7E445...',
/* y36 */   '.hihIi768776577545..',
/* y37 */   '.hihi6899876678654..',
/* y38 */   '.hihh67888776678764.',
/* y39 */   'hhihe566777654433...',
/* y40 */   'hIih666776654u55....',
/* y41 */   'hiih536666555mmm5...',
/* y42 */   '.hhj542566655ll4....',
/* y43 */   '.....43256665564....',
/* y44 */   '......443356655.....',
/* y45 */   '.......4433443......',
/* y46 */   '........44444.......',
];
function skyship_head(W, H, G, b, st, gog = 0) {
const R = skyship_R, C = skyship_C, S = R.skin, Hr = R.hair, cx = G.cx, L = Layer(W, H);
const x0 = cx - 10, y0 = 31 - b;
const pal = {
0: S[0], 1: S[1], 2: S[2], 3: S[3], 4: S[4], 5: S[5], 6: S[6], 7: S[7], 8: S[8], 9: S[9],
k: mix(S[3], '#3c4670', 0.2), j: mix(S[2], '#2c3458', 0.22), r: mix(S[5], C.rim, 0.3),
h: Hr[2], i: Hr[4], I: Hr[7], E: C.eye, c: C.catch, b: Hr[3], d: S[2], m: mix(C.mouth, S[3], 0.25), l: mix(S[7], '#c85e5e', 0.36), u: mix(S[5], '#9a3c44', 0.36), e: R.brass[8], A: S[5],
};
const rows = skyship_FACE.map(r => r.replace(/ /g, ''));
skyship_map(L, x0, y0, rows, pal);
const ey = y0 + 4;
if (st === 1) { L.p(cx, ey, S[5]).p(cx + 1, ey, C.eye).p(cx + 2, ey, S[4]).p(cx + 1, ey - 1, Hr[2]).p(cx, ey - 1, S[4]); L.p(cx + 4, ey, S[4]).p(cx + 5, ey, C.eye); }
if (st === 2 || st === 3) { L.p(cx, ey, S[4]).p(cx + 1, ey, Hr[1]).p(cx + 2, ey, Hr[1]); L.p(cx + 4, ey, Hr[1]).p(cx + 5, ey, S[3]); L.p(cx + 1, ey + 1, S[6]); }
if (st === 3) { L.p(cx - 1, ey + 1, S[5]).p(cx, ey - 1, S[6]); } // the cheek pushed up under the shut eye
skyship_cap(L, G, b, gog);
if (gog) skyship_gogDown(L, G, b);
skyship_rimR(L, cx + 2, cx + 16, 18, 31 - b, 0.3);
skyship_rimL(L, cx - 14, cx - 4, 18, 46, 0.4);
L.outlineSel(0.74, C.ink);
return L;
}
function skyship_cap(L, G, b, gog = 0) {
const R = skyship_R, C = skyship_C, cx = G.cx, oy = -b, M = Layer(L.w, L.h);
const P = (pts) => pts.map(([x, y]) => [cx + x, y + oy]);
M.poly(P([[-11, 31], [-12, 26], [-11, 22], [-6, 19.5], [3, 19], [9, 20.5], [11, 23], [10, 27], [9, 31]]), '#000001');
M.poly(P([[-11, 28], [9.5, 27], [9.5, 31], [-11, 31.5]]), '#000002'); // the band
M.poly(P([[2, 30], [9, 29], [14, 30.5], [15, 32], [10, 32.5], [3, 32]]), '#000003'); // the visor
skyship_fillMask(L, M, (x, y, k) => {
const u = x - cx, yy = y - oy;
if (k === '#000003') {
const top = !M.g(x, y - 1) || M.g(x, y - 1) !== '#000003';
if (top) return u < 9 ? mix(R.visor[3], skyship_C.sun, 0.25) : R.visor[3];
return yy >= 32 ? R.visor[0] : R.visor[1];
}
let v = 0.5 - (u + 11) * 0.018 + (yy < 22 ? 0.1 : 0);
if (k === '#000002') v = 0.3 - (u + 11) * 0.01 + (yy === 28 ? 0.12 : 0);
if (u < -9) v += 0.16;
return skyship_q(R.cap, v, x, y, 0.5);
});
for (let x = cx + 2; x <= cx + 10; x++) L.p(x, 29 + oy, (x & 1) ? R.brass[6] : R.brass[4]);
if (gog) return; // the goggles are down over her eyes (the entrance): the strap goes round below the cap
for (let x = cx - 11; x < cx - 1; x++) { L.p(x, 25 + oy, R.belt[3]); L.p(x, 26 + oy, R.belt[1]); }
skyship_map(L, cx - 2, 22 + oy, [
'.bBb..bb.',
'bgGgbbgGb',
'BgFgB.bgb',
'bggdbbgdb',
'.bbb..bb.',
], { b: R.brass[4], B: R.brass[7], g: C.glass[2], G: C.glass[4], F: C.glass[5], d: C.glass[1] });
}
function skyship_gogDown(L, G, b) {
const R = skyship_R, C = skyship_C, cx = G.cx, oy = -b;
for (let x = cx - 11; x < cx - 2; x++) { L.p(x, 34 + oy, R.belt[3]); L.p(x, 35 + oy, R.belt[1]); }
L.p(cx - 11, 33 + oy, R.belt[2]);
skyship_map(L, cx - 3, 32 + oy, [
'.bBBb.bb.',
'bgGFgbgGb',
'BgGggBggb',
'bggdgbgdb',
'.bbbb.bb.',
], { b: R.brass[4], B: R.brass[7], g: C.glass[2], G: C.glass[4], F: C.glass[5], d: C.glass[1] });
}
function skyship_scarf(W, H, G, b, f) {
const R = skyship_R, cx = G.cx, L = Layer(W, H);
const Y = (y) => y - b;
const M = Layer(W, H);
M.poly([[cx - 9, Y(47)], [cx - 4, Y(46)], [cx + 3, Y(46)], [cx + 8, Y(47)], [cx + 9, Y(52)], [cx + 3, Y(55)], [cx - 4, Y(55)], [cx - 9, Y(52)]], '#000001');
const sw = [0, 1, 1, 0][f];
M.poly([[cx - 6, Y(52)], [cx - 1, Y(53)], [cx - 1 + sw, Y(70)], [cx - 6 + sw, Y(69)]], '#000002');
skyship_fillMask(L, M, (x, y, k) => {
const u = x - cx;
let v;
if (k === '#000001') {
const lap = Y(50) + Math.round((u + 9) * 0.16);
v = 0.62 - (u + 9) * 0.022 + (y === lap ? -0.24 : y === lap + 1 ? 0.1 : 0) + (y < Y(47) ? -0.12 : 0);
if (!(u & 1) && v > 0.36) v -= 0.06; // ribs of the knit
} else {
v = 0.54 - (u + 6) * 0.04 - (y > Y(64) && y < Y(67) ? 0.26 : 0);
if ((y & 1) && v > 0.36) v -= 0.05;
}
return skyship_q(R.scarf, v, x, y, 0.4);
});
for (let x = cx - 6 + sw; x <= cx - 1 + sw; x += 2) L.p(x, Y(70), R.scarf[3]);
L.outlineSel(0.7, skyship_C.ink);
return L;
}
function skyship_scarfEnd(W, H, G, b, f) {
const R = skyship_R, cx = G.cx, L = Layer(W, H), Y = (y) => y - b;
const ph = f * Math.PI / 2;
const P0 = [cx + 10, Y(47)], P1 = [cx + 20, Y(49)], P2 = [cx + 31, Y(43)], P3 = [cx + 48, Y(45)];
const bz = (t, k) => { const u = 1 - t; return u * u * u * P0[k] + 3 * u * u * t * P1[k] + 3 * u * t * t * P2[k] + t * t * t * P3[k]; };
const N = 100;
let end = null;
for (let n = 0; n <= N; n++) {
const s = n / N, x = bz(s, 0), y0 = bz(s, 1);
const dx = bz(Math.min(1, s + 0.01), 0) - bz(Math.max(0, s - 0.01), 0), dy = bz(Math.min(1, s + 0.01), 1) - bz(Math.max(0, s - 0.01), 1);
const dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
const arc = s * 42;
const wave = Math.sin(arc * 0.34 - ph) * (0.4 + s * 3.2);
const tw = Math.cos(arc * 0.2 - ph * 0.8 + 1.1);
const hw = 0.5 + 1.6 * Math.abs(tw) * (1 - s * 0.25);
const xc = x + nx * wave, yc = y0 + ny * wave;
const crest = Math.cos(arc * 0.34 - ph);
for (let o = -hw; o <= hw; o += 0.5) {
const X = Math.round(xc + nx * o), Yy = Math.round(yc + ny * o), a = o / (hw + 0.01);
let v;
if (Math.abs(tw) < 0.3) v = 0.3; // edge-on where it twists
else if (tw > 0) v = 0.5 + (a < -0.45 ? 0.14 : a > 0.5 ? -0.16 : 0) + crest * 0.08;
else v = 0.26 + (a < -0.4 ? 0.06 : 0);
if ((s > 0.8 && s < 0.84) || (s > 0.88 && s < 0.91)) v -= 0.2; // two bands near the end
if (((X + Yy) & 1) && v > 0.4) v -= 0.05;
L.p(X, Yy, skyship_q(R.scarf, v * 0.92, X, Yy, 0.4));
}
end = [xc, yc, nx, ny, hw];
}
const [ex, ey, nx, ny] = end;
for (let k = -1; k <= 1; k++) {
const sx = ex + nx * k * 1.2, sy = ey + ny * k * 1.2, l = 2 + ((k + f) & 1);
for (let j = 1; j <= l; j++) L.p(Math.round(sx + j), Math.round(sy + (j === l ? ((f + k) & 1 ? 1 : -1) * 0.6 : 0)), R.scarf[j === l ? 2 : 4]);
}
skyship_rimR(L, cx + 8, cx + 60, 30, 60, 0.22);
L.outlineSel(0.7, skyship_C.ink);
return L;
}
function skyship_braid(W, H, G, b, f) {
const R = skyship_R, cx = G.cx, L = Layer(W, H), Hr = R.hair;
const path = [[-7, 39], [-10, 44], [-12, 50], [-13, 55], [-13, 62]];
for (let y = 39; y <= 62; y++) {
let x = -13;
for (let i = 0; i + 1 < path.length; i++) { const [ax, ay] = path[i], [bx, by] = path[i + 1]; if (y >= ay && y <= by) { x = ax + (bx - ax) * (y - ay) / (by - ay); break; } }
const X = Math.round(cx + x), Yy = y - b, k = (y - 39) % 4, seg = Math.floor((y - 39) / 4) & 1;
const w = y > 58 ? 1 : 2; // it tapers to the tie
for (let i = -w; i <= w - (y > 58 ? 0 : 1); i++) {
const lobe = seg ? i - (-w) : (w - 1) - i;
let v = 0.4 + (i < 0 ? 0.28 : 0.04) + (k === 1 ? 0.12 : 0) - (k === 3 ? 0.26 : 0) - (k === 0 && lobe === 0 ? 0.12 : 0);
L.p(X + i, Yy, skyship_q(Hr, v, X + i, Yy));
}
}
const tx = Math.round(cx - 13), ty = 63 - b;
L.p(tx - 1, ty, R.belt[3]).p(tx, ty, R.belt[4]).p(tx + 1, ty, R.belt[2]);
const tuft = f ? ['.ii.', 'iIIh', 'Ih.h', 'h...'] : ['.iI.', 'iIIh', 'h.Ih', '...h'];
skyship_map(L, tx - 2, ty + 1, tuft, { i: Hr[5], I: Hr[7], h: Hr[3] });
L.outlineSel(0.72, skyship_C.ink);
return L;
}
function skyship_nearArm(W, H, G, b, pose = 0) {
const R = skyship_R, C = skyship_C, cx = G.cx, L = Layer(W, H);
const S = [cx - 17, 51 - b], E = pose === 2 ? [cx - 23, 69] : [cx - 25, 72], Wr = pose === 2 ? [cx - 22, 85] : [cx - 21, 90];
skyship_tube(L, S, E, 9, 8, (x, y, a, s) => {
let v = a > 0.4 ? 0.7 : a > -0.3 ? 0.46 : 0.24;
if (s < 0.12) v += 0.06;
return skyship_q(R.coat, v, x, y, 0.4);
});
skyship_tube(L, E, Wr, 8, 7, (x, y, a, s) => {
let v = a > 0.35 ? 0.66 : a > -0.35 ? 0.42 : 0.2;
if (s < 0.14 && a < 0.2) v = 0.16; // the crease inside the elbow
if (s > 0.74) v = s < 0.8 ? 0.14 : a > 0 ? 0.78 : 0.5; // the turned-back cuff
return skyship_q(R.coat, v, x, y, 0.4);
});
const Sk = R.skin, Br = R.brass, Pp = R.paper;
if (pose === 2) {
skyship_map(L, cx - 26, 84, [
'..bBBb..',
'.bBBBBb.',
'kSSsBbs.',
'kSTsssd.',
'kSssssd.',
'.kddd...',
], { b: Br[3], B: Br[7], k: Sk[4], s: Sk[6], S: Sk[8], T: Sk[9], d: Sk[3] });
} else {
skyship_map(L, cx - 24, 84, [
'...bBBBBb...',
'..bBpppppBb.',
'.lbppppppqBs',
'llbppppppqbs',
'llbppppppqbs',
'.lbBpppppqbs',
'..bbBBBBbbss',
'.kssbbbbssss',
'kSSSsssssssd',
'kSSssssssdd.',
'.kkdddddd...',
], pose === 0 ? { b: Br[3], B: Br[7], p: Pp[7], q: Pp[5], l: Br[5], k: Sk[4], s: Sk[6], S: Sk[8], d: Sk[3] }
: { b: Br[3], B: Br[7], p: Br[6], q: Br[4], k: Sk[4], s: Sk[6], S: Sk[8], d: Sk[3] });
if (pose === 0) L.p(cx - 18, 85, Pp[4]).p(cx - 18, 89, Pp[4]); // ticks at north and south
else { L.p(cx - 19, 86, Br[9]).p(cx - 18, 87, Br[8]).p(cx - 17, 88, Br[3]).p(cx - 20, 88, Br[4]).p(cx - 16, 86, Br[4]); } // the lid's boss and an engraved ring
}
skyship_rimL(L, cx - 34, cx - 10, 40, 96, 0.46);
L.outlineSel(0.72, C.ink);
return L;
}
function skyship_needle(out, G, n) {
const ox = G.cx - 18, oy = 87, R = skyship_R;
const k = ((n % 3) + 3) % 3;
const red = [[[0, -2], [0, -1]], [[1, -2], [0, -1]], [[-1, -2], [0, -1]]][k], tail = [[[0, 1], [0, 2]], [[0, 1], [-1, 2]], [[0, 1], [1, 2]]][k];
for (const [x, y] of red) out.p(ox + x, oy + y, R.ribbon[4]);
for (const [x, y] of tail) out.p(ox + x, oy + y, R.iron[3]);
out.p(ox, oy, R.iron[1]);
}
function skyship_glassL(L, x0, y0, x1, y1, segs) {
const R = skyship_R, C = skyship_C;
const len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
for (let i = 0; i <= len; i++) {
const s = i / len, x = x0 + ux * i, y = y0 + uy * i;
const seg = Math.min(segs - 1, Math.floor(s * segs));
const hw = 1 + seg * 0.5 + (segs === 1 ? 0.5 : 0);
for (let o = -hw; o <= hw; o += 0.5) {
const X = Math.round(x - uy * o), Y = Math.round(y + ux * o);
const a = -o / hw;
let v = a > 0.3 ? 0.82 : a > -0.3 ? 0.58 : 0.32;
const edge = Math.abs(s * segs - Math.round(s * segs)) * len / segs < 0.8 && s > 0.05 && s < 0.95;
let c = skyship_q(R.brass, v - (edge ? 0.22 : 0), X, Y);
if (seg === segs - 1 && s > 0.98 - 0.4 / segs && s < 0.98 - 0.15 / segs && segs > 1) c = skyship_q(R.belt, 0.9 - (a < 0 ? 0.5 : 0), X, Y);
L.p(X, Y, c);
}
}
L.p(Math.round(x1), Math.round(y1), C.glass[4]);
}
function skyship_farArm(W, H, G, b, arm, tube) {
const R = skyship_R, C = skyship_C, cx = G.cx, L = Layer(W, H);
const S = [cx + 17, 51 - b];
const sleeve = (A, B2, w0, w1, cuff) => skyship_tube(L, A, B2, w0, w1, (x, y, a, s) => {
let v = a > 0.4 ? 0.56 : a > -0.3 ? 0.36 : 0.18;
if (cuff && s > 0.78) v = s < 0.84 ? 0.12 : a > 0 ? 0.64 : 0.4;
return skyship_q(R.coat, v, x, y, 0.4);
});
const glass = (x0, y0, x1, y1, segs) => skyship_glassL(L, x0, y0, x1, y1, segs);
const fist = (fx, fy, map) => skyship_map(L, fx, fy, map, { k: R.skin[4], s: R.skin[6], S: R.skin[7], T: R.skin[9], d: R.skin[3] });
if (arm === 0) {
const E = [cx + 31, 66], Wr = [cx + 23, 80];
sleeve(S, E, 9, 8, false);
sleeve(E, Wr, 8, 7, true);
glass(cx + 23, 82, cx + 31, 94, 1);
fist(cx + 18, 77, ['.kSSs..', 'kSTTss.', 'kSTsssd', 'kSssssd', '.kssdd.', '..kdd..']);
} else if (arm === 1) {
const E = [cx + 31, 62], Wr = [cx + 24, 53];
sleeve(S, E, 9, 8, false);
sleeve(E, Wr, 8, 7, true);
glass(cx + 12, 52, cx + 28, 47, 1);
fist(cx + 19, 47, ['.kss..', 'kSSss.', 'kSTssd', '.kddd.']);
} else if (arm === 4) {
sleeve(S, [cx + 29, 46 - b], 9, 8, false);
sleeve([cx + 29, 46 - b], [cx + 19, 33 - b], 8, 7, true);
glass(cx + 17, 28 - b, cx + 20, 14 - b, 1);
fist(cx + 14, 27 - b, ['.kss..', 'kSSss.', 'kSTssd', 'kSsssd', '.kddd.']);
} else if (arm === 5) {
sleeve(S, [cx + 31, 50 - b], 9, 8, false);
sleeve([cx + 31, 50 - b], [cx + 32, 37 - b], 8, 7, true);
glass(cx + 33, 32 - b, cx + 42, 22 - b, 1);
fist(cx + 29, 31 - b, ['.kss..', 'kSSss.', 'kSTssd', 'kSsssd', '.kddd.']);
} else if (arm === 8 || arm === 9 || arm === 10) {
glass(cx + 23, 82, cx + 31, 94, 1);
if (arm === 9) {
sleeve(S, [cx + 31, 50 - b], 9, 8, false);
sleeve([cx + 31, 50 - b], [cx + 15, 39 - b], 8, 7, true);
fist(cx + 9, 34 - b, ['..kss.', '.kSSss', 'kSTssd', 'kSsssd', '.kddd.']);
} else if (arm === 8) {
sleeve(S, [cx + 30, 43 - b], 9, 8, false);
sleeve([cx + 30, 43 - b], [cx + 15, 28 - b], 8, 7, true);
fist(cx + 8, 21 - b, ['.kss..', 'kSSss.', 'kSTssd', 'kSsssd', '.kddd.']);
} else {
sleeve(S, [cx + 32, 64], 9, 8, false);
sleeve([cx + 32, 64], [cx + 27, 76], 8, 7, true);
fist(cx + 22, 74, ['.kSSs..', 'kSTTss.', 'kSTsssd', '.kssdd.']);
}
} else if (arm === 6 || arm === 7) {
const fx = arm === 6 ? cx + 23 : cx + 28;
sleeve(S, [cx + 35, 58], 9, 8, false);
sleeve([cx + 35, 58], [fx + 4, 47 - b], 8, 7, true);
if (arm === 6) glass(fx + 2, 42 - b, fx - 6, 27 - b, 1); else glass(fx + 3, 42 - b, fx + 12, 28 - b, 1);
fist(fx, 41 - b, ['.kss..', 'kSSss.', 'kSTssd', 'kSsssd', '.kddd.']);
} else {
const E = [cx + 27, 51], Wr = [cx + 15, 41];
const len = [12, 20, 28][tube];
glass(cx + 4, 36 - b, cx + 4 + len, 34 - b, tube + 1);
sleeve(S, E, 9, 8, false);
sleeve(E, Wr, 8, 7, true);
fist(cx + 10, 33 - b, ['..kss.', '.kSSss', 'kSTsss', 'kSsssd', '.kddd.']);
}
skyship_rimR(L, cx + 4, cx + 50, 20, 96, 0.42);
L.outlineSel(0.72, C.ink);
return L;
}
function skyship_deckFill(L, W, H) {
for (let y = 94; y < H; y++) for (let x = 0; x < W; x++) {
const v = 0.22 + (y - 94) * 0.004 + ((x + (y >> 3) * 5) % 23 === 0 ? -0.08 : 0);
L.p(x, y, skyship_q(skyship_R.wood, v, x, y, 0.4));
}
}
function skyship_counter(W, H, G, noDeck = 0) {
const R = skyship_R, C = skyship_C, cx = G.cx, L = Layer(W, H);
if (!noDeck) skyship_deckFill(L, W, H);
skyship_sideCargo(L, W, H, G);
const x0 = cx - 50, x1 = cx + 50, top = 96;
for (let x = x0 - 3; x <= x1 + 3; x++) {
const g = skyship_hash(x >> 3, 2, 61) * 0.05, grain = skyship_hash(x, 3, 63) > 0.8 ? -0.07 : 0;
L.p(x, top, skyship_q(R.crate, 0.9 + g, x, top));
L.p(x, top + 1, skyship_q(R.crate, 0.76 + g + grain, x, top + 1));
L.p(x, top + 2, skyship_q(R.crate, 0.7 + g + (skyship_hash(x, 4, 64) > 0.85 ? -0.08 : 0), x, top + 2));
L.p(x, top + 3, skyship_q(R.crate, 0.54 + g, x, top + 3));
L.p(x, top + 4, skyship_q(R.crate, 0.14, x, top + 4));
}
L.p(x0 - 3, top + 1, R.crate[11]).p(x0 - 3, top + 2, R.crate[9]).p(x0 - 3, top + 3, R.crate[8]);
const braceY = (x) => 116 - (x - (x0 + 5)) * (14 / (x1 - x0 - 10));
for (let y = top + 5; y < H; y++) for (let x = x0; x <= x1; x++) {
const j = y - top - 5, bd = j % 5;
let v = 0.4 + (skyship_hash(x >> 2, Math.floor(j / 5), 62) - 0.5) * 0.08 - j * 0.005 + (skyship_hash(x, y, 65) > 0.9 ? -0.06 : 0);
if (bd === 4) v = 0.16;
if (bd === 0) v += 0.05;
const by = braceY(x);
const onRail = (y >= top + 5 && y <= top + 8) || (y >= 113 && y <= 116);
const onBrace = y >= by - 1.5 && y <= by + 1.5 && x > x0 + 4 && x < x1 - 4;
if (onRail || onBrace) {
const yy = onRail ? (y <= top + 8 ? y - top - 5 : y - 113) : y - (by - 1.5);
v = yy < 0.9 ? 0.66 : yy < 2.6 ? 0.5 : 0.34;
} else if (y >= by + 1.5 && y < by + 3 && x > x0 + 4 && x < x1 - 4 && !(y >= 113 && y <= 116)) v = 0.14; // the brace's shadow
if (x - x0 < 5) v = (x - x0 === 4) ? 0.14 : 0.68 - (x - x0) * 0.04; // the near end batten, in the sun
else if (x1 - x < 5) v = (x1 - x === 4) ? 0.1 : 0.3;
L.p(x, y, skyship_q(R.crate, v, x, y, 0.3));
}
for (const ix of [x0, x1 - 4]) for (const iy of [top + 5, 113]) { L.rect(ix, iy, 5, 4, R.iron[3]); L.rect(ix, iy, 5, 1, R.iron[5]); L.p(ix + 2, iy + 2, R.iron[6]); }
L.rect(cx - 3, top + 4, 6, 5, R.iron[3]); L.rect(cx - 3, top + 4, 6, 1, R.iron[5]); L.rect(cx - 1, top + 6, 2, 2, R.iron[1]); L.p(cx - 1, top + 6, R.brass[6]);
const lash = (ax, ay, bx2, by2) => {
const n = Math.max(Math.abs(bx2 - ax), Math.abs(by2 - ay));
for (let i = 0; i <= n; i++) {
const x = Math.round(ax + (bx2 - ax) * i / n), y = Math.round(ay + (by2 - ay) * i / n);
L.p(x, y, (i % 3 === 0) ? R.rope[8] : R.rope[6]).p(x + 1, y, (i % 3 === 1) ? R.rope[3] : R.rope[4]).p(x + 2, y, R.rope[1]);
}
};
lash(x0 + 9, top - 1, x0 + 3, H);
lash(x1 - 11, top - 1, x1 - 5, H);
for (const lx of [x0 + 9, x1 - 11]) { L.p(lx, top - 1, R.rope[8]).p(lx + 1, top - 1, R.rope[7]).p(lx + 2, top - 1, R.rope[5]); L.rect(lx - 1, top + 8, 4, 3, R.rope[6]); L.p(lx, top + 8, R.rope[9]).p(lx + 2, top + 10, R.rope[2]); }
const roll = (rx, ry, w) => {
for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) L.p(rx + i, ry + j, skyship_q(R.paper, [0.7, 0.56, 0.4, 0.2][j] - (i > w - 4 ? 0.08 : 0) - (i < 2 ? -0.06 : 0), rx + i, ry + j));
L.p(rx, ry + 1, R.paper[3]).p(rx, ry + 2, R.paper[2]).p(rx + 1, ry + 1, R.paper[5]);
L.p(rx + w - 1, ry + 1, R.paper[4]).p(rx + w - 1, ry + 2, R.paper[2]);
for (let j = 0; j < 4; j++) L.p(rx + Math.floor(w / 2), ry + j, R.ribbon[j < 2 ? 4 : 2]);
};
roll(cx - 46, 92, 20);
roll(cx - 42, 88, 16);
const mx = cx - 44, my = top;
const coast = (x, y) => (y - my) - 2 - 3.2 * Math.sin((x - mx) * 0.5) - (x - mx) * 0.28; // > 0: sea
for (let y = my; y < my + 12; y++) for (let x = mx; x < mx + 17; x++) {
const j = y - my, sea = coast(x, y) > 0;
let v = j === 0 ? 0.66 : j < 2 ? 0.56 : 0.5 - (x - mx) * 0.008 - (j > 9 ? 0.06 : 0) + (skyship_hash(x >> 1, y >> 1, 66) > 0.8 ? -0.05 : 0);
let c = skyship_q(R.paper, v, x, y);
if (sea && j > 1) c = mix(c, '#4a6a78', 0.3);
if (j > 1 && Math.abs(coast(x, y)) < 0.7) c = R.pen[2];
L.p(x, y, c);
}
for (const [x, y] of [[3, 9], [5, 8], [7, 8], [9, 7], [11, 6]]) L.p(mx + x, my + y, R.ribbon[3]);
L.p(mx + 13, my + 8, R.pen[2]).p(mx + 12, my + 9, R.pen[2]).p(mx + 14, my + 9, R.pen[2]).p(mx + 13, my + 10, R.pen[2]).p(mx + 13, my + 9, R.ribbon[4]);
for (let x = mx; x < mx + 17; x++) if ((x & 3) === 1) L.p(x, my + 11, R.paper[2]); // a ragged foot
const tx = cx + 21, ty = 86;
const tiles = [['S', 0, 0], ['K', 6, 1], ['Y', 12, -1]];
for (const [ch2, dx, pw] of tiles) {
const X = tx + 1 + dx;
L.rect(X, ty, 5, 7, C.tile).rect(X + 4, ty + 1, 1, 6, C.tile2).rect(X, ty, 5, 1, pw >= 0 ? C.pow[pw] : '#f0e6cc');
L.text(X + 1, ty + 1, ch2, C.tileInk);
}
for (let x = tx; x < tx + 20; x++) for (let y = ty + 5; y < 96; y++) L.p(x, y, skyship_q(R.wood, y === ty + 5 ? 0.86 : y === ty + 6 ? 0.66 : x < tx + 2 ? 0.6 : 0.42, x, y));
L.p(tx, ty + 5, R.wood[11]).p(tx + 19, ty + 6, R.wood[3]);
const gx = cx + 42, gy = 89;
for (let y = gy - 4; y < gy; y++) for (let x = gx; x < gx + 9; x++) L.p(x, y, skyship_q(R.coat, y === gy - 4 ? 0.5 : 0.22, x, y));
for (let y = gy; y < 96; y++) for (let x = gx; x < gx + 9; x++) {
let c = skyship_q(R.coat, (x < gx + 2 ? 0.62 : 0.42) - (y > 93 ? 0.08 : 0), x, y);
if ((x === gx || x === gx + 8) && (y === gy || y === 95)) c = skyship_q(R.brass, x === gx ? 0.8 : 0.5, x, y);
else if (y === gy + 2) c = skyship_q(R.brass, x < gx + 3 ? 0.7 : 0.46, x, y);
L.p(x, y, c);
}
const gem = (x, y, ramp) => L.p(x, y, ramp[5]).p(x + 1, y, ramp[3]).p(x, y + 1, ramp[2]).p(x + 1, y + 1, ramp[1]);
gem(gx + 2, gy - 1, C.gem); gem(gx + 5, gy - 1, ['#2a0a10', '#5a1420', '#9a2838', '#d9566e', '#f08898', '#ffd8e0']); gem(gx + 3, gy - 2, C.gem);
gem(gx - 4, 94, C.gem);
L.p(gx - 4, 93, C.gem[5]);
return L;
}
function skyship_sideCargo(L, W, H, G) {
const R = skyship_R, cx = G.cx;
const seqL = ['sacks', 'crate', 'coil', 'barrel', 'crate', 'sacks', 'chest', 'crate', 'barrel', 'coil', 'crate'];
const seqR = ['barrel', 'chest', 'crate', 'sacks', 'coil', 'crate', 'barrel', 'sacks', 'crate', 'coil', 'crate'];
const rr = rnd(77);
const D = 0.82; // the near cargo sits darker than the counter
const crate = (x, top, w) => {
for (let i = 0; i < w; i++) L.p(x + i, top, skyship_q(R.crate, 0.62 * D, x + i, top));
for (let y = top + 1; y < H; y++) for (let i = 0; i < w; i++) {
const X = x + i, j = y - top - 1;
let v = 0.4 + (skyship_hash(X >> 2, Math.floor(j / 5), 71) - 0.5) * 0.08;
if (j % 5 === 4) v = 0.18;
if (i < 3) v = j % 5 === 4 ? 0.3 : 0.58 - i * 0.04;
if (i >= w - 2) v -= 0.12;
L.p(X, y, skyship_q(R.crate, v * D, X, y, 0.3));
}
L.p(x, top + 1, R.iron[4]).p(x + 1, top + 1, R.iron[3]).p(x + w - 1, top + 1, R.iron[2]);
const ry = top + 5 + Math.floor(rr() * 4);
for (let i = 0; i < w; i++) L.p(x + i, ry, (i & 1) ? R.rope[5] : R.rope[4]).p(x + i, ry + 1, R.rope[1]);
const kx = x + 3 + Math.floor(rr() * (w - 6));
L.rect(kx, ry - 1, 2, 3, R.rope[5]).p(kx, ry - 1, R.rope[7]).p(kx + 1, ry + 2, R.rope[2]);
};
const sacks = (x, top, w) => {
const n = w > 20 ? 2 : 1;
for (let k = 0; k < n; k++) {
const sw = w / n + 1, sx = x + k * (w / n) - (k ? 1 : 0), sy = top + (k & 1 ? 2 : 0);
for (let X = Math.floor(sx); X < sx + sw; X++) {
const t = (X + 0.5 - sx) / sw, bump = Math.sin(t * Math.PI * 2.2 + k) * 0.8;
let yt = Math.round(sy + 5 - 4.4 * Math.pow(Math.sin(Math.PI * t), 0.45) + bump);
if (Math.abs(t - 0.5) < 0.09) yt = sy - 1; // the tied neck
for (let Y = yt; Y < H; Y++) {
const crease = Math.abs(Y - (sy + 9 + Math.round(Math.sin(t * Math.PI) * 2))) < 0.6;
let v = 0.52 - (t - 0.5) * 0.5 + (Y < yt + 2 ? 0.08 : 0) - (crease ? 0.14 : 0) - (Y > sy + 16 ? 0.06 : 0);
if (skyship_hash(X, Y, 72) > 0.86) v -= 0.06;
L.p(X, Y, skyship_q(R.crate, v * D, X, Y, 0.5));
}
}
const nx = Math.round(sx + sw / 2);
L.p(nx - 1, sy, R.rope[6]).p(nx, sy, R.rope[5]).p(nx, sy - 1, R.crate[6]).p(nx - 1, sy - 1, R.crate[7]);
}
};
const barrel = (x, top, w) => {
for (let y = top; y < H; y++) for (let i = 0; i < w; i++) {
const X = x + i, n = (i + 0.5) / w * 2 - 1;
let v = (0.56 - n * 0.36) * D - (y === top ? -0.08 : 0);
let c = skyship_q(R.wood, v, X, y, 0.4);
if ((y - top) % 9 === 2 || (y - top) % 9 === 3) c = skyship_q(R.iron, v + 0.08, X, y);
if (y === top) c = skyship_q(R.wood, 0.5, X, y);
L.p(X, y, c);
}
};
const coil = (x, top, w) => {
for (let y = top + 4; y < H; y++) for (let i = 0; i < w; i++) L.p(x + i, y, skyship_q(R.wood, 0.2, x + i, y));
const ccx = x + w / 2, base = top + 12;
for (let k = 0; k < 5; k++) {
const yy = base - k * 1.6, rx = w / 2 - k * 0.3;
L.ell(ccx, yy, rx, 2.6, R.rope[k & 1 ? 3 : 5]);
for (let i = -Math.floor(rx); i <= rx; i++) L.p(Math.round(ccx + i), Math.round(yy - 2), skyship_q(R.rope, (k & 1 ? 0.5 : 0.7) - (i / rx) * 0.2, 0, 0));
}
L.ell(ccx + 0.5, base - 7, w / 2 - 5, 1.2, R.rope[1]);
L.p(Math.round(ccx + w / 2 - 2), base - 4, R.rope[7]);
};
const chest = (x, top, w) => {
for (let y = top; y < H; y++) for (let i = 0; i < w; i++) {
const X = x + i, j = y - top;
let v = j < 3 ? 0.6 - j * 0.08 : 0.38 - (i > w - 3 ? 0.1 : 0) + (i < 2 ? 0.16 : 0);
let c = skyship_q(R.coat, v * D + 0.06, X, y, 0.3);
if (i === 2 || i === w - 3 || j === 3) c = skyship_q(R.brass, (i === 2 ? 0.66 : 0.42) * D, X, y);
L.p(X, y, c);
}
L.rect(x + Math.floor(w / 2) - 1, top + 4, 3, 3, R.brass[6]).p(x + Math.floor(w / 2), top + 5, R.iron[1]);
};
const draw = { crate, sacks, barrel, coil, chest };
const width = { crate: [22, 30], sacks: [18, 24], barrel: [11, 13], coil: [14, 16], chest: [18, 20] };
for (const [seq, dir] of [[seqL, -1], [seqR, 1]]) {
let x = cx + dir * 53, i = 0;
while (dir < 0 ? x > -4 : x < W + 4) {
const kind = seq[i % seq.length], [w0, w1] = width[kind], w = w0 + Math.floor(rr() * (w1 - w0 + 1));
const top = kind === 'coil' ? 102 : kind === 'barrel' ? 99 + Math.floor(rr() * 2) : 100 + Math.floor(rr() * 4);
draw[kind](dir < 0 ? x - w : x, top, w);
x += dir * (w + 1);
i++;
}
}
}
function skyship_chartCorner(W, H, G, f) {
const L = Layer(W, H), R = skyship_R, mx = G.cx - 44, my = 96;
const lift = [0, 1, 2][f];
for (let j = 0; j <= lift; j++) for (let i = 0; i < 4 - j; i++) L.p(mx + 13 + i + j, my + 11 - j + 1, skyship_q(R.paper, 0.4 + j * 0.12, 0, 0));
if (lift) L.p(mx + 16, my + 12 - lift, R.paper[6]);
return L;
}
const skyship_IRIS = 9;
function skyship_irisGeo(W, H) {
const N = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) N[y * W + x] = (skyship_hash(x >> 2, y >> 2, 801) - 0.5) * 0.07 + (skyship_hash(x, y, 802) > 0.94 ? -0.05 : 0);
const DK = ['#140d06', '#21150a', '#30200e', '#432d12', '#5a3d17', '#734f1d', '#8e6425', '#a97a2e', '#c4963c', '#e2b858', '#f6d886'];
const VG = DK.map(c => mix(c, '#2e5a50', 0.4));
return { N, DK, VG, cx: W / 2, cy: H / 2, Rmax: Math.hypot(W / 2, H / 2) + 2 };
}
function door_skyship(W, H, p) {
p = Math.max(0, Math.min(1, p));
const out = Layer(W, H);
if (p >= 1) return out;
const n = skyship_IRIS, g = skyship_memo(`iris|${W}|${H}`, () => skyship_irisGeo(W, H)), DK = g.DK, VG = g.VG, NZ = g.N, B4 = skyship_B4;
const amax = g.Rmax / Math.cos(Math.PI / n) + 3;
let a;
if (p < 0.04) a = -0.6;
else if (p < 0.12) a = 3.5 * Math.sin(Math.PI * (p - 0.04) / 0.08) - 0.6;
else { const s = (p - 0.12) / 0.88; a = amax * (1 - Math.pow(1 - s, 1.35)); }
const rot = 1.15 * (1 - p) + 0.3; // the blades turn as they close
const jd = p >= 0.02 && p < 0.07 ? 1 : 0; // the clank: the whole plate judders down a cell
const ux = new Float32Array(n), uy = new Float32Array(n), lt = new Float32Array(n);
for (let k = 0; k < n; k++) {
const th = rot + k * 2 * Math.PI / n;
ux[k] = Math.cos(th); uy[k] = Math.sin(th);
lt[k] = 0.42 + 0.17 * (-ux[k] * 0.7 - uy[k] * 0.7) + ((k & 1) ? -0.04 : 0.03);
}
const calmY = H * 0.88, d = out.d, c = new Float32Array(n), last = DK.length - 1, inv2 = 1 / (g.Rmax * g.Rmax);
for (let y = 0; y < H; y++) {
const vy = y + 0.5 - jd - g.cy, by = (y & 3) << 2, calm = y >= calmY;
for (let x = 0; x < W; x++) {
const vx = x + 0.5 - g.cx;
let any = false;
for (let k = 0; k < n; k++) { const v = vx * ux[k] + vy * uy[k] - a; c[k] = v; if (v > 0) any = true; }
if (!any) continue;
let m = -1;
for (let k = 0; k < n; k++) if (c[k] > 0 && c[k === n - 1 ? 0 : k + 1] <= 0) { m = k; break; }
if (m < 0) { const ang = Math.atan2(vy, vx) - rot; m = ((Math.floor(ang / (2 * Math.PI / n) + 0.5) % n) + n) % n; }
const cm = c[m], cn = c[m === n - 1 ? 0 : m + 1];
let v = lt[m] + NZ[y * W + x], verd = false;
const rr = (vx * vx + vy * vy) * inv2; if (rr > 0.4) v -= 0.2 * Math.min(1, (rr - 0.4) / 0.6); // the housing's shadow toward the rim
if (cm < 1.2) v = 0.86; // the bevelled leading edge
else if (cm < 2.4) v += 0.14;
if (cn > -3 && cn <= 0) v -= 0.26 * (1 + cn / 3); // the shadow of the blade lying over it
if (!calm && cm > 6) {
const band = cm % 18;
if (band < 1) { v -= 0.12; verd = true; } // engraved lines parallel to the edge, verdigris in them
else if (band < 2) v += 0.05;
if (cm > 7.7 && cm < 10.3) { // a row of rivets along each blade
const tpos = -vx * uy[m] + vy * ux[m], rv = ((tpos % 11) + 11) % 11;
if (rv < 2.2) v = rv < 1.1 && cm < 9 ? 0.9 : 0.12;
}
}
let i = (v * last + (B4[by | (x & 3)] / 16 - 0.47) * 0.6 + 0.5) | 0;
i = i < 0 ? 0 : i > last ? last : i;
d[y * W + x] = verd ? VG[i] : DK[i];
}
}
if (a < 1.5) {
const bx = g.cx, by = g.cy + jd, r = Math.max(2.5, Math.min(W, H) * 0.035);
for (let y = Math.floor(by - r - 1); y <= by + r + 1; y++) for (let x = Math.floor(bx - r - 1); x <= bx + r + 1; x++) {
const dx = x + 0.5 - bx, dy = y + 0.5 - by, rr = Math.hypot(dx, dy);
if (rr > r + 0.5 || x < 0 || y < 0 || x >= W || y >= H) continue;
const l = (-dx - dy) / (r * 1.4);
d[y * W + x] = rr > r - 0.6 ? DK[1] : skyship_q(DK, 0.62 + l * 0.34, x, y);
}
}
return out;
}
function skyship_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
const skyship_kq = (ramp, v, x, y, d = 0) => skyship_q(ramp, Math.max(0, Math.min(1, v)), x, y, d);
function skyship_kWall() {
const R = skyship_R, N = 48;
return skyship_kp(N, N, (x, y) => {
const a = (x + 2 * y) % 24, b = ((x - 2 * y) % 24 + 24) % 24;
if (a === 0 && b === 0) return R.rope[4];
if (a === 0 || b === 0) return skyship_kq(R.rope, 0.22 + (a === 0 ? 0.04 : 0), x, y);
if (a === 1 || b === 23) return R.canvas[2]; // the net's shadow on the canvas
let v = 0.42 + (skyship_hash(x >> 3, y >> 2, 901) - 0.5) * 0.06;
if (x % 16 === 0) v = 0.24; else if (x % 16 === 1) v = 0.52; // a gore seam, its lit lap
return skyship_kq(R.canvas, v * 0.9, x, y, 0.4);
});
}
function skyship_kTrim() {
const R = skyship_R, w = 48, h = 11;
return skyship_kp(w, h, (x, y) => {
const k = ((x % 24) + 24) % 24, c = Math.max(0, 1 - Math.abs(k - 12) / 7), edge = 6 + Math.round(3.4 * c * c);
if (y > edge) {
if (k >= 11 && k <= 13 && y <= edge + 2) return y === edge + 2 ? (k === 12 ? R.brass[4] : null) : (k === 12 ? null : (k === 11 ? R.brass[8] : R.brass[4]));
return null;
}
if (y === 3) return (x % 3 === 0) ? R.rope[7] : (x % 3 === 1 ? R.rope[5] : R.rope[3]);
if (y === 4) return R.rope[1];
let v = y === 0 ? 0.3 : 0.48 + (y === edge ? 0.34 : 0) - (y === edge - 1 ? 0.04 : 0);
if (y === 1 && x % 4 === 0) v = 0.62; // stitches
return skyship_kq(R.canvas, v, x, y, 0.3);
});
}
function skyship_kShelf() {
const R = skyship_R, w = 32, h = 12;
return skyship_kp(w, h, (x, y) => {
if (y === 11) return dith(x, y) ? R.canvas[0] : null;
if (y === 10) return R.canvas[0];
if (y === 4 || y === 5) {
if (x % 16 === 7) return y === 4 ? R.brass[9] : R.brass[2];
return skyship_kq(R.brass, y === 4 ? 0.78 : 0.46, x, y);
}
let v = y === 0 ? 0.88 : y === 1 ? 0.74 : y === 2 ? 0.6 : y === 3 ? 0.5 : y === 9 ? 0.14 : 0.4 - (y - 6) * 0.04;
if (y > 5 && y < 9 && skyship_hash(Math.floor((x + y * 7) / 7), y, 911) < 0.2) v -= 0.06;
if (y === 2 && skyship_hash(x >> 1, 2, 912) < 0.12) v -= 0.12; // grain
return skyship_kq(R.wood, v, x, y);
});
}
function skyship_kSlot(on) {
const R = skyship_R, N = 28;
return skyship_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (ex + ey < 2) return null; // rounded outer corners
if (e === 0 || ex + ey === 2) return on ? '#3a2408' : '#0b0908';
const lift = on ? 0.16 : 0;
if (e <= 5) {
const tl = (x < N / 2 && ex === e) || (y < N / 2 && ey === e);
let v = e === 1 ? (tl ? 0.86 : 0.3) : e === 5 ? (tl ? 0.22 : 0.62) : 0.5 + (tl ? 0.06 : -0.04);
const along = ex === e ? y : x;
if (e === 3 && ((ex <= 3 && ey <= 3) || (along % 6 === 3 && along > 6 && along < N - 7))) v = on ? 0.98 : 0.86;
if (e === 4 && ((ex <= 4 && ey <= 4 && ex + ey === 7) || (along % 6 === 4 && along > 6 && along < N - 7))) v = 0.18;
return skyship_kq(R.brass, (v + lift) * (on ? 1 : 0.6), x, y);
}
if (e <= 7) {
if (ey === e && y > N / 2) return on ? (e === 6 ? '#c87a44' : '#7a4430') : (e === 6 ? '#232840' : '#181c2e');
return e === 6 ? '#07080e' : '#0e1120';
}
return on ? '#161c32' : '#121628'; // dusk through the glass: calm and dark
});
}
function skyship_kTag() {
const R = skyship_R, w = 16, h = 12;
return skyship_kp(w, h, (x, y) => {
if (x < 3) { // the ring
const d = Math.hypot(x + 0.5 - 2, y + 0.5 - 6);
return d > 0.9 && d < 2.1 ? (y < 6 ? R.brass[8] : R.brass[4]) : null;
}
const ex = Math.min(x - 3, w - 1 - x), ey = Math.min(y, h - 1 - y);
if (ex + ey < 1) return null;
if (ex === 0 || ey === 0) return y === 0 ? R.brass[3] : R.brass[1];
if (y === 1) return R.brass[9];
if (y === h - 2) return R.brass[4];
if (x === 4) return x === 4 && (y === 3 || y === h - 4) ? R.brass[2] : R.brass[8];
if (x === w - 2) return R.brass[5];
return R.brass[7];
});
}
function skyship_kCase() {
const R = skyship_R, N = 48, MA = ['#140808', '#200c0b', '#2e130f', '#3e1b14', '#50241a', '#642e1f', '#7a3a26', '#904a30'];
const VEL = ['#071214', '#0b1a1d', '#102428', '#163034', '#1d3c40', '#264a4e'];
return skyship_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (e === 0) return '#0a0606';
if (ex <= 8 && ey <= 8 && ex + ey <= 11) { // brass corner caps with a screw
if (ex === 4 && ey === 4) return R.brass[9];
if (ex === 5 && ey === 5) return R.brass[2];
if (ex + ey === 11 || ex === 8 || ey === 8) return R.brass[2];
return skyship_kq(R.brass, 0.58 + (x < N / 2 && y < N / 2 ? 0.12 : 0), x, y);
}
if (e <= 5) {
const along = ex === e ? y : x;
let v = 0.5 + (e === 1 ? 0.3 : e === 5 ? -0.32 : 0) + (y < N / 2 && ey === e ? 0.08 : 0) + (skyship_hash(along >> 3, e, 921) < 0.25 ? -0.06 : 0);
return skyship_kq(MA, v, x, y);
}
let v = 0.42 + ((x + y) % 4 === 0 ? 0.06 : 0);
if (ey === e && y < N / 2 && ey <= 13) v = 0.08 + (ey - 6) * 0.015;
else if (e <= 8 && ey !== e) v = 0.24;
let c = skyship_kq(VEL, v, x, y);
if (x > N - 14 && y > N - 14 && e > 5) { const s = x + y - (2 * N - 18); if (s === 0 || s === 2) c = mix(c, '#cfe8e8', 0.4); }
return c;
});
}
function skyship_kPanel() {
const R = skyship_R, N = 48;
return skyship_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (e === 0) return '#0b0807';
if (e <= 2) return skyship_kq(R.brass, e === 1 ? ((x < N / 2 && ex === e) || (y < N / 2 && ey === e) ? 0.82 : 0.4) : 0.56, x, y);
const sx = x < N / 2 ? 8 : N - 9, sy = 8, dx = Math.abs(x - sx), dy = Math.abs(y - sy);
if (y < N / 2 && ((dx === 0 && dy <= 2) || (dy === 0 && dx <= 2) || (dx === 1 && dy === 1))) return dx + dy === 0 ? R.brass[9] : dx + dy === 1 ? R.brass[7] : R.brass[4];
if (e === 3) return '#0a0706';
if (e <= 5) return skyship_kq(R.wood, e === 4 ? 0.5 : 0.36, x, y);
if (e === 6) return R.brass[4]; // the inlay
if (e === 7) return '#0c0908';
const grain = skyship_hash(Math.floor(x / 9), y, 931);
return skyship_kq(R.wood, 0.24 + (grain < 0.2 ? -0.04 : grain > 0.9 ? 0.03 : 0), x, y);
});
}
function skyship_kTab(on) {
const R = skyship_R, w = 24, h = 17;
return skyship_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return on ? '#3a2008' : '#0c0a0e';
if (y === 1) return on ? R.scarf[9] : R.canvas[7];
if (y === h - 2) return (x % 2) ? R.rope[on ? 4 : 2] : R.rope[on ? 6 : 3]; // the roped hem
if ((x === 3 || x === w - 4) && y === 4) return R.brass[8];
if ((x === 3 || x === w - 4) && y === 5) return R.brass[2];
const v = 0.5 + (((x + y * 3) % 7 === 0) ? -0.06 : 0) + (y < 4 ? 0.06 : 0);
return on ? skyship_kq(R.scarf, v + 0.22, x, y) : skyship_kq(R.canvas, v + 0.06, x, y);
});
}
function skyship_kBtn() {
const R = skyship_R, w = 24, h = 18;
return skyship_kp(w, h, (x, y) => {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 1 - y);
if (ex + ey < 3) return null;
if (ex === 0 || ey === 0 || ex + ey === 3) return '#20140a';
if (y >= h - 4) return y === h - 4 ? R.brass[4] : R.brass[2];
if (y === 1 || (ex === 1 && x < w / 2) || ex + ey === 4) return R.brass[9];
if (ex === 1) return R.brass[5];
if ((ex === 3 || ey === 3) && y < h - 4) return R.brass[5]; // the engraved border
return y < 6 ? R.brass[8] : R.brass[7];
});
}
function kit_skyship() {
return skyship_memo('kit', () => ({
wall: { L: skyship_kWall(), cut: 0 },
trim: { L: skyship_kTrim(), cut: 0 },
shelf: { L: skyship_kShelf(), cut: 0 },
slot: { L: skyship_kSlot(0), cut: 8 },
slotOn: { L: skyship_kSlot(1), cut: 8 },
tag: { L: skyship_kTag(), cut: [3, 3, 3, 6] },
case: { L: skyship_kCase(), cut: 14 },
panel: { L: skyship_kPanel(), cut: 14 },
tab: { L: skyship_kTab(0), cut: 6 },
tabOn: { L: skyship_kTab(1), cut: 6 },
btn: { L: skyship_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#ece4d4', dim: '#aeabbd', title: '#f0c76a', price: '#24140a', tab: '#ddd4c2', tabOn: '#24140a', btn: '#24140a', accent: '#e4b34c' },
}));
}
const home_skyship_cache = new Map();
function home_skyship_memo(k, fn) {
let v = home_skyship_cache.get(k);
if (!v) { if (home_skyship_cache.size > 24) home_skyship_cache.clear(); v = fn(); home_skyship_cache.set(k, v); }
return v;
}
const home_skyship_cl = (v, a, b) => (v < a ? a : v > b ? b : v);
const home_skyship_q = (ramp, v, x, y, d) => {
const n = ramp.length - 1, f = Math.round(v * n + (d ? (skyship_B4[((y & 3) << 2) | (x & 3)] - 7.5) / 16 * d : 0));
return ramp[f < 0 ? 0 : f > n ? n : f];
};
function home_skyship_geom(W, H, where) {
const menu = where === 'menu', cx = Math.round(W / 2), cl = home_skyship_cl;
if (menu) {
const RT = H - Math.round(cl(H * 0.125, 18, 34)); // the far rail's top
const HZ = RT - Math.round(cl(H * 0.2, 18, 56)); // the horizon
return {
menu, W, H, cx, RT, HZ, SX: -Math.round(W * 0.03), SY: HZ + 3, sc: cl(HZ / 100, 0.8, 1.8), EB: Math.round(cl(H * 0.028, 4, 8)),
sky: { s0: 0.05, s1: 0.5, p: 1.8, sg: 0.46, gx: W * 0.42 + 40, gy: HZ * 0.3 + 8 },
};
}
const HZ = Math.round(H * 0.7);
return {
menu, W, H, cx, RT: H + 60, HZ, SX: -Math.round(W * 0.08), SY: HZ + 6, sc: cl(HZ / 110, 0.8, 1.7), EB: 0,
sky: { s0: 0.02, s1: 0.4, p: 2.4, sg: 0.2, gx: W * 0.3 + 40, gy: HZ * 0.14 + 8 },
};
}
function home_skyship_skyV(x, y, G) {
const P = G.sky, v = home_skyship_cl(y / G.HZ, 0, 1.2), dx = (x - G.SX) / P.gx, dy = (y - G.SY) / P.gy;
return P.s0 + P.s1 * Math.pow(v, P.p) + P.sg * Math.exp(-dx * dx) * Math.exp(-dy * dy) - 0.05 * Math.exp(-Math.pow((y - G.HZ + 6) / 8, 2)) * (1 - Math.exp(-dx * dx * 0.8));
}
function home_skyship_sky(L, G) {
const { exp, pow } = Math, W = G.W, H = G.H, P = G.sky, R = skyship_R.sky, n = R.length - 1, B4 = skyship_B4, d = L.d;
const ex = new Float32Array(W), es = new Float32Array(W);
for (let x = 0; x < W; x++) { const dx = (x - G.SX) / P.gx; ex[x] = exp(-dx * dx); es[x] = 1 - exp(-dx * dx * 0.8); }
for (let y = 0; y < H; y++) {
const v = home_skyship_cl(y / G.HZ, 0, 1.2), a = P.s0 + P.s1 * pow(v, P.p), dy = (y - G.SY) / P.gy;
const g = P.sg * exp(-dy * dy), e = 0.05 * exp(-pow((y - G.HZ + 6) / 8, 2)), o = y * W, by = (y & 3) << 2;
for (let x = 0; x < W; x++) {
const f = ((a + g * ex[x] - e * es[x]) * n + (B4[by | (x & 3)] - 7.5) / 16 * 0.7 + 0.5) | 0;
d[o + x] = R[f < 0 ? 0 : f > n ? n : f];
}
}
}
function home_skyship_light(G) {
const { exp } = Math, W = G.W, H = G.H, m = G.menu;
const wx = new Float32Array(W), wy = new Float32Array(H + 8), dim = new Float32Array(W);
for (let x = 0; x < W; x++) {
const dx = (x - G.SX) / (W * 0.5 + 30), u = (x - G.cx) / (W * (m ? 0.2 : 0.24));
wx[x] = (m ? 2.6 : 1.2) * exp(-dx * dx * 1.1);
dim[x] = (m ? 2.4 : 1.6) * exp(-u * u) + (m ? 0 : 1.6);
}
for (let y = -4; y < H + 4; y++) { const dy = (y - G.SY) / (G.HZ * 0.45 + 10); wy[y + 4] = exp(-dy * dy * 1.1); }
return { wx, wy, dim };
}
function home_skyship_tint(L, B, G, Lt) {
const W = G.W, H = G.H, R = skyship_R.cloud, B4 = skyship_B4, d = L.d, { wx, wy, dim } = Lt;
for (let y = 0; y < H; y++) {
const o = y * W, by = (y & 3) << 2, w = wy[y + 4];
for (let x = 0; x < W; x++) {
const i = B[o + x]; if (!i) continue;
const b = (B4[by | (x & 3)] + 0.5) / 16 * 0.99, k = i - 1 + ((wx[x] * w + b) | 0) - ((dim[x] + b) | 0);
d[o + x] = R[k < 0 ? 0 : k > 15 ? 15 : k];
}
}
if (!G.menu && G.moon) {
const mx = G.moon[0], ink = skyship_C.rim;
for (let y = G.HZ - 1; y < H; y++) {
const wd = 2.5 + (y - G.HZ) * 0.3, fade = Math.exp(-(y - G.HZ) / (H - G.HZ) * 1.6), by = (y & 3) << 2;
for (let x = Math.max(0, Math.floor(mx - wd * 2.5)); x <= Math.min(W - 1, mx + wd * 2.5); x++) {
const i = B[y * W + x]; if (!i || i < 5) continue;
const u = (x - mx) / wd, mp = Math.exp(-u * u) * fade * ((i - 4) / 8), b = (B4[by | (x & 3)] + 0.5) / 16;
if (mp * 1.6 > b) d[y * W + x] = mix(d[y * W + x], ink, 0.22 + mp * 0.25);
}
}
}
}
function home_skyship_stars(L, G) {
const rs = rnd(G.menu ? 41 : 43), W = G.W, n = Math.round(W * G.HZ / (G.menu ? 650 : 340)), out = [];
for (let i = 0; i < n; i++) {
const x = Math.floor(rs() * W), y = Math.floor(Math.pow(rs(), 1.3) * G.HZ * 0.8), b = rs();
if (home_skyship_skyV(x, y, G) > 0.3) continue;
L.p(x, y, mix(L.g(x, y), '#b4bcd8', 0.2 + b * 0.36));
if (b > 0.96) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = L.g(x + dx, y + dy); if (c) L.p(x + dx, y + dy, mix(c, '#8c96b8', 0.16)); }
out.push([x, y, b]);
}
return out;
}
function home_skyship_cirrus(L, G) {
const R = skyship_R.cloud, W = G.W, H = G.H, rr = rnd(G.menu ? 19 : 21), m = G.menu, cl = home_skyship_cl, B4 = skyship_B4, d = L.d;
const rows = m ? [[0.27, -0.12, 0.2]] : [[0.2, -0.1, 0.22]];
for (const [fy, fx0, fx1] of rows) {
const y0 = G.HZ * fy, x0 = W * fx0, x1 = W * fx1;
for (let x = x0; x < x1;) {
const u = (x - x0) / (x1 - x0), env = Math.sin(Math.PI * home_skyship_cl(u, 0, 1));
const rx = (4 + rr() * 9) * (0.5 + env * 0.7), ry = 1 + rr() * 1.2 * env + (m ? 0.3 : 0), cy = y0 + (rr() - 0.5) * 3 + Math.sin(x * 0.02) * 2;
for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let X = Math.floor(x - rx); X <= x + rx; X++) {
if (X < 0 || X >= W || y < 0 || y >= H) continue;
const dx = (X + 0.5 - x) / rx, dy = (y + 0.5 - cy) / ry, d2 = dx * dx + dy * dy;
const b = (B4[((y & 3) << 2) | (X & 3)] + 0.5) / 16;
if (d2 > 1 || (d2 > 0.45 && b < (d2 - 0.45) * 1.8)) continue;
const k = Math.exp(-Math.pow((X - G.SX) / (W * 0.5), 2));
const v = (m ? 2.2 : 1.4) + k * (m ? 6.5 : 3) * (0.5 + 0.5 * cl(dy + 0.3, 0, 1)) + (1 - d2) * 0.8 + (b - 0.5) * 1.1;
d[y * W + X] = R[Math.round(cl(v, 0, 15))];
}
x += rx * (1.1 + rr() * 1.6);
}
}
}
function home_skyship_moon(L, G) {
const [mx, my, r] = G.moon, M = G.menu ? ['#6e6274', '#8a7a86', '#a49096', '#baa4a2', '#cbb7ae'] : ['#5a6478', '#76809a', '#949eb4', '#aeb6c8', '#c4cad8'];
for (let y = Math.floor(my - r - 5); y <= my + r + 5; y++) for (let x = Math.floor(mx - r - 5); x <= mx + r + 5; x++) {
const dx = x + 0.5 - mx, dy = y + 0.5 - my, dd = Math.sqrt(dx * dx + dy * dy), c = L.g(x, y);
if (!c) continue;
if (dd > r) { if (dd < r + 4.5 && skyship_bay(x, y) < 0.55 - (dd - r) * 0.12) L.p(x, y, mix(c, M[3], 0.07)); continue; }
const mx2 = dx / r, my2 = dy / r;
const mare = (Math.pow(mx2 + 0.25, 2) + Math.pow(my2 + 0.2, 2) < 0.16) || (Math.pow(mx2 - 0.3, 2) + Math.pow(my2 + 0.35, 2) < 0.06) || (Math.pow(mx2 - 0.15, 2) + Math.pow(my2 - 0.35, 2) < 0.07);
const v = 3.6 - Math.pow(dd / r, 3) * 1.2 - (mare ? 1.2 : 0) + (skyship_bay(x, y) - 0.5) * 0.9;
L.p(x, y, mix(M[Math.round(home_skyship_cl(v, 0, 4))], c, G.menu ? 0.18 : 0.28));
}
}
function home_skyship_puff(B, w, h, px, py, rx, ry, base, span, wrap, seed) {
const { floor, ceil, sqrt } = Math, B4 = skyship_B4, hash = skyship_hash;
for (let y = floor(py - ry); y <= ceil(py + ry); y++) {
if (y < 0 || y >= h) continue;
for (let x = floor(px - rx); x <= ceil(px + rx); x++) {
const dx = (x + 0.5 - px) / rx, dy = (y + 0.5 - py) / ry, d2 = dx * dx + dy * dy;
if (d2 > 1) continue;
const nz = sqrt(1 - d2), lam = -0.74 * dx - 0.4 * dy + 0.54 * nz;
let v = base + span * (lam > 0 ? lam : 0) - (d2 > 0.82 && dy > 0 ? 0.6 : 0);
v += (B4[((y & 3) << 2) | (x & 3)] - 7.5) / 16 * 0.9 + (hash(x, y, seed) - 0.5) * 0.4;
let xx = x;
if (wrap) xx = ((x % w) + w) % w; else if (x < 0 || x >= w) continue;
const k = (v + 0.5) | 0;
B[y * w + xx] = 1 + (v < 0 ? 0 : k > 15 ? 15 : k);
}
}
}
function home_skyship_towers(G) {
const W = G.W, HZ = G.HZ;
if (G.menu) return [
[W * 0.03, HZ * 0.3, 30, 0.95], [W * 0.21, HZ * 0.15, 20, 0.75], [W * 0.4, HZ * 0.06, 16, 0.5],
[W * 0.62, HZ * 0.08, 20, 0.45], [W - W * 0.25, HZ * 0.17, 22, 0.55], [W - W * 0.05, HZ * 0.27, 28, 0.6],
];
return [[W * 0.05, HZ * 0.16, 26, 0.6], [W * 0.32, HZ * 0.05, 16, 0.4], [W * 0.68, HZ * 0.05, 20, 0.35], [W - W * 0.08, HZ * 0.14, 26, 0.4]];
}
function home_skyship_sea(B, G) {
const { sqrt, pow, floor, max, min, round } = Math, W = G.W, H = G.H, m = G.menu, rr = rnd(m ? 5 : 6), B4 = skyship_B4, cl = home_skyship_cl;
const D = (m ? G.RT + 18 : H + 2) - G.HZ, K = m ? 12 : 11, sc = sqrt(G.sc), yMax = m ? min(H - 1, G.RT + 16) : H - 1;
const banks = [];
for (let k = 0; k <= K; k++) {
const f = k / K, y0 = G.HZ + 1 + D * pow(f, 1.5), r0 = (1.8 + k * 1.25) * sc;
const heads = [];
for (let x = -r0 * 2 + rr() * r0; x < W + r0 * 2;) { const big = rr() > 0.85 ? 1.7 : 1, r = r0 * (0.5 + rr() * 0.9) * big; heads.push([x, y0 + (rr() - 0.4) * r0 * 0.5 - (big > 1 ? r0 * 0.3 : 0), r]); x += r * (0.7 + rr() * 1.1); }
const top = new Float32Array(W).fill(1e9);
for (const [hx, hy, r] of heads) for (let X = max(0, floor(hx - r)); X <= min(W - 1, hx + r); X++) {
const dx = (X + 0.5 - hx) / r, t = hy - r * 0.48 * sqrt(max(0, 1 - dx * dx));
if (t < top[X]) top[X] = t;
}
banks.push({ k, y0, heads, top });
}
for (const { k, y0, heads, top } of banks) {
const base = m ? 7.2 - k * 0.52 : 5.6 - k * 0.5, span = m ? 3 + k * 0.1 : 2.2 + k * 0.08, fall = m ? 2.2 + k * 1.1 : 3 + k * 1.7;
const yEnd = min(yMax, round(y0 + fall * 2.6 + 6)), next = k < K ? banks[k + 1].top : null;
for (let X = 0; X < W; X++) {
const t = round(top[X]); if (t > H) continue;
const e = next && next[X] < 1e8 ? min(yEnd, round(next[X]) + 1) : yEnd;
for (let Y = max(0, t); Y <= e; Y++) {
const v = base - 0.6 - (Y - t) / fall + (B4[((Y & 3) << 2) | (X & 3)] - 7.5) / 16 * 0.9;
B[Y * W + X] = 1 + cl(round(v), 0, 15);
}
}
for (const [hx, hy, r] of heads) {
const ry = r * 0.48, ir = 1 / r, iry = 1 / ry;
for (let Y = max(0, floor(hy - ry)); Y <= min(yMax, hy + ry * 0.5); Y++) {
const dy = (Y + 0.5 - hy) * iry, fade = cl((0.5 - dy) / 0.9, 0, 1), body = base - 0.6 - (Y - (hy - ry)) / fall, by = (Y & 3) << 2, o = Y * W;
for (let X = max(0, floor(hx - r)); X <= min(W - 1, hx + r); X++) {
const dx = (X + 0.5 - hx) * ir, d2 = dx * dx + dy * dy;
if (d2 > 1) continue;
const lam = max(0, -0.72 * dx - 0.52 * dy + 0.46 * sqrt(1 - d2));
const v = body + (span * lam * lam * 1.4 + 0.6) * fade + (B4[by | (X & 3)] - 7.5) / 16 * 0.9;
B[o + X] = 1 + cl(round(v), 0, 15);
}
}
}
}
}
function home_skyship_clouds(L, G, Lt) {
const W = G.W, H = G.H, m = G.menu, sc = G.sc, B = new Uint8Array(W * H), rr = rnd(m ? 7 : 9);
for (const [tx, th, tw0, k] of home_skyship_towers(G)) {
const tw = tw0 * sc, lobes = Math.round(tw * th / (26 * sc)), pts = [];
for (let i = 0; i < lobes; i++) {
const s = rr(), hgt = s * th, wAt = tw * (1 - 0.55 * Math.pow(s, 1.4));
pts.push([tx + (rr() - 0.5) * wAt, G.HZ + 3 - hgt, (3 + rr() * 4 * (1 - s * 0.5)) * Math.sqrt(sc)]);
}
pts.sort((a, b) => a[1] - b[1]);
for (const [px, py, r] of pts) home_skyship_puff(B, W, H, px, py, r * 1.15, r, 5.6 * k + (m ? 1.6 : 0.6), m ? 7 : 5, false, 3);
}
home_skyship_sea(B, G);
home_skyship_tint(L, B, G, Lt);
}
function home_skyship_isle(L, G, ix, iy, a, haze) {
const R = skyship_R, W = G.W, H = G.H, M = Layer(W, H), rr = rnd(33), th0 = Math.max(1.5, a * 0.13), depth = a * 1.3;
for (let x = Math.floor(ix - a); x <= ix + a; x++) {
const u = (x + 0.5 - ix) / a; if (Math.abs(u) > 1) continue;
const cone = Math.max(0, 1 - Math.pow(Math.abs(u + 0.18) / 1.12, 1.3));
const lumps = 0.22 * Math.exp(-Math.pow((u + 0.62) / 0.14, 2)) + 0.16 * Math.exp(-Math.pow((u - 0.42) / 0.12, 2)) + 0.1 * Math.exp(-Math.pow((u - 0.78) / 0.08, 2));
const rag = (skyship_hash(x >> 1, 0, 51) - 0.5) * a * 0.14 + (skyship_hash(x, 1, 52) > 0.82 ? a * 0.08 : 0);
let bot = iy + 2 + depth * (cone * 0.92 + lumps) + rag;
const step = Math.max(2, Math.round(a * 0.12)); if (Math.abs(u) > 0.35) bot = iy + Math.floor((bot - iy) / step) * step + (skyship_hash(Math.floor((bot - iy) / step), 3, 53) > 0.5 ? 1 : 0);
for (let y = Math.round(iy - Math.sqrt(1 - u * u) * th0); y <= bot; y++) M.p(x, y, y < iy + 1 ? '#000001' : '#000002');
}
for (const [du, dy, rw] of [[-0.6, 0.62, 0.09], [0.44, 0.52, 0.07], [-0.24, 1.08, 0.05], [0.12, 1.02, 0.04]]) M.ell(ix + du * a, iy + depth * dy, Math.max(1.2, a * rw), Math.max(1.5, a * rw * 1.6), '#000002');
const out = Layer(W, H), x0 = Math.max(0, Math.floor(ix - a - 2)), x1 = Math.min(W - 1, Math.ceil(ix + a + 2)), y0 = Math.max(0, Math.floor(iy - a)), y1 = Math.min(H - 1, Math.ceil(iy + depth * 1.3 + 4));
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const k = M.g(x, y); if (!k) continue;
const u = (x + 0.5 - ix) / a, edgeL = !M.g(x - 1, y), edgeT = !M.g(x, y - 1), edgeR = !M.g(x + 1, y);
if (k === '#000001') { out.p(x, y, edgeT ? (u < -0.3 ? '#6a7048' : u < 0.4 ? '#4a5040' : '#3a4038') : (u < -0.5 ? '#3e4838' : '#2a302c')); continue; }
const sp = Math.max(2, Math.round(a * 0.1)), strata = Math.floor((y - iy) / sp);
let v = 0.2 - u * 0.06 - (y - iy) / depth * 0.08 + (skyship_hash(strata, x >> 2, 9) - 0.5) * 0.08 + ((y - iy) % sp === 0 ? -0.06 : 0);
if (edgeL) v += 0.44; else if (!M.g(x - 2, y) && u < 0.2) v += 0.16;
if (edgeR) v += 0.08;
let c = home_skyship_q(R.rock, v, x, y, 0.5);
if (edgeL && u < 0 && skyship_hash(x, y, 8) > 0.35) c = '#a8806a';
if (edgeR && u > 0.3) c = mix(c, skyship_C.rim, 0.18);
out.p(x, y, c);
}
for (let i = 0; i < Math.round(a * 0.5); i++) {
const x = Math.round(ix + (rr() - 0.5) * 1.4 * a);
let y = Math.round(iy); while (M.g(x, y + 1)) y++;
const n = 2 + Math.floor(rr() * a * 0.2);
if (y > iy) for (let j = 1; j <= n; j++) out.p(x + (j > n * 0.6 && rr() > 0.5 ? 1 : 0), y + j, R.rock[1]);
}
const tx = Math.round(ix - a * 0.34), tw = Math.max(3, Math.round(a * 0.15)), th = Math.max(6, Math.round(a * 0.6)), ty = Math.round(iy - th0);
for (let y = ty - th - 2; y <= ty; y++) for (let x = tx; x < tx + tw; x++) {
const top = ty - th + (x === tx + tw - 1 ? 3 : x === tx + 1 ? -2 : x === tx ? 1 : 0);
if (y < top) continue;
out.p(x, y, x === tx ? R.rock[6] : (x === tx + tw - 1 ? R.rock[1] : R.rock[2]));
}
const wy = ty - Math.round(th * 0.55), wx = tx + Math.floor(tw / 2);
out.p(wx, wy, '#f0c070').p(wx, wy + 1, '#b06a34');
for (const [pu, ph] of [[0.22, 0.42], [0.44, 0.3], [-0.62, 0.22]]) {
const px = Math.round(ix + pu * a), py = Math.round(iy - Math.sqrt(1 - pu * pu) * th0), h = Math.max(4, Math.round(a * ph));
for (let j = 0; j < h; j++) { const w = Math.floor((j / h) * 2.3); for (let i = -w; i <= w; i++) out.p(px + i, py - h + j + 1, i === -w && j > 1 ? R.rock[3] : R.rock[1]); }
}
const d = L.d;
for (let i = 0; i < out.d.length; i++) if (out.d[i]) d[i] = haze > 0 ? mix(out.d[i], d[i], haze) : out.d[i];
return { lip: [Math.round(ix + a * 0.64), Math.round(iy)], keel: [Math.round(ix - a * 0.2), Math.round(iy + depth)] };
}
function home_skyship_falls(out, F, t) {
const R = skyship_R.cloud, [x0, y0] = F.lip, len = F.len, ph = Math.floor(t / 80), cl = home_skyship_cl, B4 = skyship_B4;
for (let j = 0; j < len; j++) {
const s = j / len, y = y0 + j, x = Math.round(x0 + Math.min(2.4, Math.sqrt(j) * 0.9) + j * 0.05 + s * s * len * 0.05);
const streak = ((j - ph) % 7 + 7) % 7, b = (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
if (s > 0.42 && b < (s - 0.42) * 1.9) continue; // breaking up into mist
const v = F.hi - s * 6 + (streak === 0 ? 1.5 : streak === 4 ? -1.2 : 0);
const w = s < 0.18 ? 3 : s < 0.45 ? 2 : 1;
out.p(x, y, R[Math.round(cl(v, 0, 15))]);
if (w > 1) out.p(x + 1, y, R[Math.round(cl(v - 2.2, 0, 15))]);
if (w > 2) out.p(x + 2, y, R[Math.round(cl(v - 4, 0, 15))]);
if (s > 0.5 && ((j + ph) % 3) === 0) out.p(x + (((j >> 1) & 1) ? 1 : -1), y, R[Math.round(cl(v - 2, 0, 15))]);
}
out.p(x0 - 1, y0, R[Math.round(cl(F.hi - 1, 0, 15))]).p(x0, y0, R[Math.round(cl(F.hi, 0, 15))]);
}
function home_skyship_chain(L, A, B, sag) {
const R = skyship_R, n = Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) * 1.3);
let px = null, py = null, k = 0;
for (let i = 0; i <= n; i++) {
const s = i / n, x = Math.round(A[0] + (B[0] - A[0]) * s + sag * 4 * s * (1 - s) * 0.3), y = Math.round(A[1] + (B[1] - A[1]) * s);
if (x === px && y === py) continue;
px = x; py = y; k++;
L.p(x, y, (k % 3 === 0) ? R.rock[0] : (k % 3 === 1 ? R.rock[4] : R.rock[2]));
if (k % 3 === 1) L.p(x + 1, y, R.rock[1]);
}
}
function home_skyship_airship(W, H, sx, sy, s, haze) {
const R = skyship_R, L = Layer(W, H), len = Math.round(18 * s), rh = Math.max(3, Math.round(4.2 * s));
for (let x = sx - len; x <= sx + len; x++) {
const u = (x - sx) / len, half = rh * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, Math.abs(u) - 0.25) / 0.75, u < 0 ? 2.2 : 1.6)));
for (let y = Math.round(sy - half); y <= Math.round(sy + half * 0.9); y++) {
const w = (y - sy) / rh;
let v = 0.42 - u * 0.12 - w * 0.2;
if (u < -0.65) v += 0.2;
if (y === Math.round(sy - half)) v += 0.08;
if (((x - sx + 40) % Math.max(4, Math.round(5 * s))) === 0 && Math.abs(u) < 0.8) v -= 0.08;
L.p(x, y, home_skyship_q(R.cloud, v * 0.6, x, y, 0.4));
}
}
const fx = sx + len - Math.round(3 * s);
L.poly([[fx - 2 * s, sy - rh * 0.5], [fx + 3 * s, sy - rh * 1.5], [fx + 4 * s, sy - rh * 1.2], [fx + 3 * s, sy - rh * 0.3]], R.cloud[3]);
L.poly([[fx - 2 * s, sy + rh * 0.5], [fx + 3 * s, sy + rh * 1.5], [fx + 4 * s, sy + rh * 1.2], [fx + 3 * s, sy + rh * 0.3]], R.cloud[2]);
const gy = Math.round(sy + rh + 2 * s), gw = Math.round(8 * s), gx = sx - Math.round(gw / 2) - Math.round(2 * s);
for (const lx of [gx + 1, gx + gw - 2]) for (let y = Math.round(sy + rh * 0.8); y < gy; y++) L.p(lx, y, R.rock[3]);
L.rect(gx, gy, gw, Math.max(2, Math.round(2.2 * s)), R.rock[2]).rect(gx, gy, gw, 1, R.rock[5]);
L.p(gx - 1, gy + 1, R.rock[2]);
for (let x = gx + 1; x < gx + gw - 1; x += 2) L.p(x, gy + 1, '#e8b060');
L.p(gx + gw, gy, R.rock[4]).p(gx + gw + 1, gy - 1, R.rock[3]).p(gx + gw + 1, gy + 1, R.rock[3]);
if (haze) for (let i = 0; i < L.d.length; i++) if (L.d[i] && L.d[i] !== '#e8b060') L.d[i] = mix(L.d[i], skyship_R.sky[6], haze);
return L;
}
function home_skyship_far(W, H, G, Lt) {
const L = Layer(W, H), d = L.d;
home_skyship_sky(L, G);
G.stars = home_skyship_stars(L, G);
home_skyship_cirrus(L, G);
home_skyship_moon(L, G);
home_skyship_clouds(L, G, Lt);
const T = Layer(W, H);
skyship_island(T, W, { isle: G.isle2[0] }, G.isle2[1] - 47);
for (let i = 0; i < T.d.length; i++) if (T.d[i]) d[i] = mix(T.d[i], d[i], G.menu ? 0.4 : 0.55);
const [ix, iy, a] = G.isle;
if (G.menu) home_skyship_chain(L, [Math.round(ix - a * 0.2), Math.round(iy + a * 0.9)], [Math.round(ix - a * 1.1), G.HZ + 6], a * 0.5);
const I = home_skyship_isle(L, G, ix, iy, a, G.menu ? 0 : 0.42);
G.falls = { lip: I.lip, len: Math.round((G.HZ + 4 - I.lip[1]) * (G.menu ? 1 : 0.55)), hi: G.menu ? 12 : 8 };
return L;
}
function home_skyship_envEdge(x, G) {
const k = (((x - G.cx - 12) % 24) + 24) % 24, c = Math.max(0, 1 - Math.abs(k - 12) / 6);
return G.EB + 2.4 * c * c;
}
function home_skyship_envelope(L, G) {
const R = skyship_R, W = G.W;
for (let x = 0; x < W; x++) {
const e = Math.floor(home_skyship_envEdge(x, G)), warm = Math.exp(-Math.pow((x - G.SX) / (W * 0.5), 2));
const gore = (((x - G.cx) % 17) + 17) % 17;
for (let y = 0; y <= e; y++) {
const fb = e - y;
let v = 0.1 + 0.28 * Math.exp(-fb / 3.4) + 0.14 * warm * Math.exp(-fb / 5);
if (gore === 0) v -= 0.07; else if (gore === 1) v += 0.03;
const n1 = ((x + y * 2) % 12 + 12) % 12, n2 = ((x - y * 2) % 12 + 12) % 12;
if (fb < 7 && fb > 2 && (n1 === 0 || n2 === 0)) v -= 0.08;
if (fb <= 2) v += 0.05;
if (fb === 3) v -= 0.08;
if (fb === 0) v += 0.14 + 0.2 * warm;
L.p(x, y, home_skyship_q(R.canvas, v, x, y, 0.6));
}
}
}
function home_skyship_shrouds(L, G) {
const R = skyship_R, W = G.W, sp = Math.round(home_skyship_cl(W * 0.035, 9, 17));
const top = [W - 10, -Math.round(G.H * 0.45)], foot = [W - 6, W - 6 - sp, W - 6 - 2 * sp].map(x => [x, G.RT - 2]);
const at = (f, y) => f[0] + (top[0] - f[0]) * (f[1] - y) / (f[1] - top[1]);
G.shroud = (y) => at(foot[2], y);
for (let k = 0; k + 1 < foot.length; k++) {
const A = foot[k], B = foot[k + 1];
for (let y = A[1] - 12; y > G.EB + 6; y -= 6) {
const xa = Math.round(at(B, y)) + 2, xb = Math.round(at(A, y)) - 1;
if (xb - xa < 2) continue;
for (let x = xa; x <= xb; x++) {
const mid = Math.abs(x - (xa + xb) / 2) < (xb - xa) * 0.3 ? 1 : 0;
L.p(x, y + mid, R.rope[3]).p(x, y + mid + 1, R.rope[1]);
}
}
}
for (const f of foot) {
for (let y = Math.max(0, G.EB - 1); y <= f[1] - 7; y++) {
const x = Math.round(at(f, y));
L.p(x - 1, y, mix(R.rope[4], skyship_C.sun, 0.12)).p(x, y, R.rope[(y % 3) === 0 ? 3 : 2]).p(x + 1, y, mix(R.rope[2], skyship_C.rim, 0.25));
}
const [fx, fy] = f;
L.rect(fx - 1, fy - 8, 4, 3, R.wood[4]).p(fx - 1, fy - 8, R.wood[7]).p(fx + 2, fy - 6, R.wood[1]).p(fx, fy - 7, R.wood[1]);
L.rect(fx - 1, fy - 2, 4, 3, R.wood[4]).p(fx - 1, fy - 2, R.wood[7]).p(fx + 2, fy, R.wood[1]).p(fx, fy - 1, R.wood[1]);
for (let y = fy - 5; y < fy - 2; y++) L.p(fx - 1, y, R.rope[5]).p(fx + 1, y, R.rope[4]).p(fx + 2, y, R.rope[2]);
L.rect(fx, fy + 1, 2, 8, R.iron[3]).p(fx, fy + 1, R.iron[5]).p(fx, fy + 5, R.iron[5]);
}
}
function home_skyship_furl(L, G) {
const R = skyship_R, S = skyship_SAIL, W = G.W, H = G.H, cl = home_skyship_cl;
const y0 = G.EB + Math.round(cl(H * 0.03, 4, 9)), xe = Math.round(cl(W * 0.14, 26, 66)), T = Math.round(cl(H * 0.04, 6, 11));
G.yard = [xe, y0];
const gs = []; for (let x = -6, i = 0; x < xe - 6; i++) { gs.push(x); x += Math.round(T * 1.4) + ((i * 7) % 4); }
gs.push(xe - 1);
const bunt = xe * 0.4;
for (let g = 0; g + 1 < gs.length; g++) {
const a = gs[g], b = gs[g + 1], mid = (a + b) / 2, full = 1 - Math.min(1, Math.abs(mid - bunt) / (xe * 0.9));
const dep = T * (0.7 + 0.35 * full);
for (let x = a; x <= b; x++) {
const s = (x - a) / (b - a), bulge = Math.pow(Math.sin(Math.PI * s), 0.5);
const top = y0 + 1 - Math.round(bulge * 1.4), bot = y0 + Math.round(dep * (0.62 + 0.38 * bulge));
for (let y = top; y <= bot; y++) {
const j = (y - top) / Math.max(1, bot - top);
let v = 0.12 + j * 0.3 + (0.5 - s) * 0.12 + bulge * 0.08 - (y === bot ? 0.1 : 0) - (y === top ? 0.06 : 0);
const c1 = (y - top) - s * dep * 0.9 - 1, c2 = c1 + dep * 0.45;
if ((Math.abs(c1) < 0.6 || Math.abs(c2) < 0.6) && s > 0.1 && s < 0.9) v -= 0.11;
else if ((Math.abs(c1 + 1) < 0.6 || Math.abs(c2 + 1) < 0.6) && s > 0.1 && s < 0.9 && j > 0.3) v += 0.06;
L.p(x, y, home_skyship_q(S, v * 0.82, x, y, 0.5));
}
}
}
for (let x = -1; x <= xe + 7; x++) {
const arm = x > xe;
L.p(x, y0 - 2, R.wood[arm ? 2 : 3]).p(x, y0 - 1, R.wood[arm ? 4 : 5]).p(x, y0, R.wood[arm ? 3 : 4]);
if (!arm) L.p(x, y0 + 1, R.wood[1]);
}
L.p(xe + 8, y0 - 1, R.iron[4]).p(xe + 8, y0, R.iron[3]).p(xe + 2, y0 - 2, R.iron[3]).p(xe + 2, y0 - 1, R.iron[4]);
for (let g = 1; g + 1 < gs.length; g++) {
const x = gs[g];
for (let y = y0 - 2; y <= y0 + Math.round(T * 0.62); y++) L.p(x - 1, y, R.rope[1]).p(x, y, R.rope[(y & 1) ? 6 : 4]).p(x + 1, y, R.rope[2]);
}
for (const lx of [Math.round(xe * 0.3), xe + 4]) for (let y = 0; y < y0 - 2; y++) L.p(lx, y, R.rope[(y & 1) ? 3 : 4]);
}
function home_skyship_block(out, G, t) {
const R = skyship_R, [xe, y0] = G.yard, len = Math.round(home_skyship_cl(G.H * 0.12, 14, 32));
const ang = Math.sin(2 * Math.PI * t / 3900) * 0.06 + 0.04, bx = xe + 4, ex = bx + Math.sin(ang) * len, ey = y0 + 1 + Math.cos(ang) * len;
out.line(bx, y0 + 1, Math.round(ex), Math.round(ey), R.rope[3]);
const X = Math.round(ex), Y = Math.round(ey);
out.rect(X - 1, Y, 3, 5, R.wood[4]).p(X - 1, Y, R.wood[8]).p(X - 1, Y + 1, R.wood[7]).p(X + 1, Y + 3, R.wood[1]).p(X + 1, Y + 4, R.wood[1]).p(X, Y + 2, R.brass[6]);
out.p(X, Y + 5, R.iron[5]).p(X + 1, Y + 6, R.iron[4]).p(X, Y + 7, R.iron[3]).p(X - 1, Y + 6, R.iron[2]);
}
function home_skyship_deck(L, G) {
const R = skyship_R.wood, W = G.W, H = G.H, y0 = G.RT + 17, bx0 = ((G.cx % 7) + 7) % 7, q = home_skyship_q, hash = skyship_hash, d = L.d;
const seams = new Set(); for (let s = y0 + 2, k = 1; s < H; k++) { seams.add(Math.round(s)); s += 2 + k * 1.1; }
const warm = new Float32Array(W); for (let x = 0; x < W; x++) warm[x] = Math.exp(-Math.pow((x - G.SX) / (W * 0.4), 2));
for (let y = y0; y < H; y++) {
const j = y - y0, seam = seams.has(y), after = seams.has(y - 1), lit = j < 16 ? 0.12 * (1 - j / 16) : 0;
for (let x = 0; x < W; x++) {
let v = seam ? 0.06 : 0.17 + j * 0.002 + (hash(Math.floor((x + j * 13) / 37), j >> 2, 81) - 0.5) * 0.05 + (after ? 0.04 : 0);
const ph = ((((x - j * 1.4) - bx0) % 7) + 7) % 7;
if (!seam && lit && ph >= 1.5 && ph < 4.5) v += lit * warm[x];
d[y * W + x] = q(R, v, x, y, 0.4);
}
}
}
function home_skyship_railCargo(L, G) {
const R = skyship_R, W = G.W, RT = G.RT, xr = W - Math.round(home_skyship_cl(W * 0.19, 40, 96));
skyship_crate(L, xr, RT - 1, 22, 18, R.crate, 8);
skyship_crate(L, xr + 4, RT - 11, 14, 10, R.crate, 4);
L.line(xr + 3, RT - 10, xr + 19, RT + 16, R.rope[5]).line(xr + 19, RT - 10, xr + 3, RT + 16, R.rope[4]);
skyship_barrel(L, xr - 13, RT + 2, 11, 15);
}
function home_skyship_bitt(L, G) {
const R = skyship_R, H = G.H, cl = home_skyship_cl, x0 = Math.round(cl(G.W * 0.025, 2, 14)), top = G.RT - Math.round(cl(G.H * 0.04, 5, 12)), pw = 8;
const post = (px) => {
for (let y = top; y < H; y++) for (let x = px; x < px + pw; x++) {
const i = x - px;
let v = i === 0 ? 0.52 : i === 1 ? 0.4 : i >= pw - 2 ? 0.1 : 0.22;
if (y === top) v = 0.48; else if (y === top + 1) v = 0.32; else if (y === top + 2) v -= 0.06;
v += (skyship_hash(x, y >> 3, 90) - 0.5) * 0.04 - (y - top) * 0.002;
L.p(x, y, home_skyship_q(R.wood, v, x, y, 0.3));
}
L.rect(px, top + 4, pw, 2, R.iron[2]).rect(px, top + 4, 1, 2, R.iron[5]).p(px + 1, top + 4, R.iron[4]);
};
post(x0); post(x0 + pw + 7);
for (let x = x0 + pw; x < x0 + pw + 7; x++) L.p(x, top + 9, R.wood[6]).p(x, top + 10, R.wood[4]).p(x, top + 11, R.wood[2]).p(x, top + 12, R.wood[1]);
for (let k = 0; k < 3; k++) {
const y = top + 14 + k * 4;
L.line(x0 - 1, y, x0 + 2 * pw + 8, y + 3, R.rope[k & 1 ? 4 : 6]).line(x0 - 1, y + 1, x0 + 2 * pw + 8, y + 4, R.rope[2]);
L.line(x0 - 1, y + 3, x0 + 2 * pw + 8, y, R.rope[5]).line(x0 - 1, y + 4, x0 + 2 * pw + 8, y + 1, R.rope[1]);
}
G.bitt = [x0 + 2 * pw + 6, top + 13];
const cx0 = x0 + 2 * pw + 9, ct = H - Math.round(cl(H * 0.075, 10, 20));
for (let y = ct; y < H; y++) for (let x = cx0; x < cx0 + 24; x++) {
const i = x - cx0, j = y - ct;
let v = j === 0 ? 0.5 : (j % 5 === 0 ? 0.12 : 0.3 + (skyship_hash(x >> 2, Math.floor(j / 5), 93) - 0.5) * 0.06);
if (i < 3 && j > 0) v = j % 5 === 0 ? 0.24 : 0.44 - i * 0.04;
if (i >= 22) v -= 0.1;
L.p(x, y, home_skyship_q(R.crate, v * 0.8, x, y, 0.3));
}
L.p(cx0, ct + 1, R.iron[5]).p(cx0 + 1, ct + 1, R.iron[4]).p(cx0 + 23, ct + 1, R.iron[2]);
const ry = ct + 4; for (let i = 0; i < 24; i++) L.p(cx0 + i, ry, (i & 1) ? R.rope[5] : R.rope[4]).p(cx0 + i, ry + 1, R.rope[1]);
const ccx = cx0 + 34, cb = H + 1;
for (let k = 0; k < 4; k++) {
const yy = cb - k * 2, rx = 9 - k * 0.4;
L.ell(ccx, yy, rx, 3, R.rope[k & 1 ? 2 : 3]);
for (let i = -Math.floor(rx); i <= rx; i++) L.p(Math.round(ccx + i), Math.round(yy - 3), home_skyship_q(R.rope, (k & 1 ? 0.38 : 0.52) - (i / rx) * 0.2, 0, 0, 0));
}
L.ell(ccx + 0.5, cb - 8, 4, 1.2, R.rope[1]);
}
function home_skyship_lanternPost(L, G) {
const R = skyship_R, C = skyship_C, W = G.W, H = G.H, cl = home_skyship_cl;
const px = W - Math.round(cl(W * 0.04, 4, 18)) - 7, top = G.RT - Math.round(cl(H * 0.14, 20, 40));
for (let y = top; y < H; y++) for (let x = px; x < px + 7; x++) {
const i = x - px;
let v = i === 0 ? 0.44 : i === 1 ? 0.32 : i >= 5 ? 0.1 : 0.2;
if (y === top) v = 0.46; else if (y === top + 1) v = 0.3;
let c = home_skyship_q(R.wood, v + (skyship_hash(x, y >> 3, 91) - 0.5) * 0.04, x, y, 0.3);
if (i === 6) c = mix(c, C.rim, 0.22);
L.p(x, y, c);
}
L.rect(px - 1, top - 2, 9, 2, R.wood[5]).rect(px - 1, top - 2, 9, 1, R.wood[7]);
L.rect(px, G.RT + 4, 7, 2, R.iron[2]).p(px, G.RT + 4, R.iron[5]);
const ay = top + 4, ax = px - 13;
for (let x = ax; x < px; x++) L.p(x, ay, R.iron[4]).p(x, ay + 1, R.iron[2]);
L.line(px - 1, ay + 8, px - 9, ay + 2, R.iron[3]);
L.p(px - 9, ay + 3, R.iron[3]).p(px - 10, ay + 3, R.iron[2]);
L.p(ax, ay - 1, R.iron[5]).p(ax - 1, ay - 1, R.iron[3]);
G.lantern = [ax, ay + 2];
const bx = px - 17, bt = H - 15;
for (let y = bt; y < H; y++) for (let i = 0; i < 13; i++) {
const X = bx + i, n = (i + 0.5) / 13 * 2 - 1;
let c = home_skyship_q(R.wood, (0.48 - n * 0.32) * 0.78, X, y, 0.4);
if ((y - bt) % 9 === 3 || (y - bt) % 9 === 4) c = home_skyship_q(R.iron, 0.46 - n * 0.24, X, y, 0);
if (y === bt) c = home_skyship_q(R.wood, 0.36, X, y, 0);
L.p(X, y, c);
}
const ty = bt - 5;
L.rect(bx - 2, ty + 4, 18, 1, R.wood[7]).rect(bx - 2, ty + 5, 18, 1, R.wood[3]);
[['R', -1, 0], ['Q', 5, 1], ['E', 11, 0]].forEach(([ch, dx, dy]) => { const X = bx + dx, Y = ty - 3 + dy; L.rect(X, Y, 5, 7, C.tile).rect(X + 4, Y + 1, 1, 6, C.tile2).rect(X, Y + 6, 5, 1, C.tile2).rect(X, Y, 5, 1, '#f0e6cc'); L.text(X + 1, Y + 1, ch, C.tileInk); });
}
function home_skyship_lantern(out, G, f) {
const R = skyship_R, [lx, ly] = G.lantern;
const fl = [['#fff0c0', '#f4c47a', '#c47a34'], ['#fff6d8', '#f6d08a', '#d08a3c'], ['#f6dc9c', '#e8a860', '#a05a2c']][f];
out.p(lx, ly, R.iron[4]).p(lx, ly + 1, R.iron[3]);
out.rect(lx - 2, ly + 2, 5, 1, R.brass[5]).p(lx - 2, ly + 2, R.brass[7]).rect(lx - 1, ly + 1, 3, 1, R.brass[4]);
for (let y = ly + 3; y < ly + 10; y++) for (let x = lx - 2; x <= lx + 2; x++) {
const edge = x === lx - 2 || x === lx + 2;
out.p(x, y, edge ? (x < lx ? R.brass[6] : R.brass[2]) : (y === ly + 3 ? '#a86c34' : '#d89850'));
}
out.p(lx, ly + 5, fl[0]).p(lx, ly + 6, fl[0]).p(lx, ly + 4, f === 1 ? fl[1] : '#d89850').p(lx - 1, ly + 6, fl[1]).p(lx + 1, ly + 6, fl[1]).p(lx, ly + 7, fl[1]).p(lx, ly + 8, fl[2]);
out.rect(lx - 2, ly + 10, 5, 1, R.brass[5]).p(lx + 2, ly + 10, R.brass[2]).p(lx - 2, ly + 10, R.brass[7]);
}
function home_skyship_near(W, H, G) {
const L = Layer(W, H);
home_skyship_deck(L, G);
skyship_rail(L, W, H, G);
home_skyship_railCargo(L, G);
home_skyship_shrouds(L, G);
home_skyship_envelope(L, G);
home_skyship_furl(L, G);
home_skyship_bitt(L, G);
home_skyship_lanternPost(L, G);
return L;
}
function home_skyship_strips(G) {
const W = G.W, H = G.H, m = G.menu, sc = Math.sqrt(G.sc);
const mk = (P, h, y0, seed, rows) => {
const B = new Uint8Array(P * h), rr = rnd(seed);
for (const [yy, rx, ry, base, span, gap, fringe] of rows) {
let x = rr() * P;
const x1 = x + P;
while (x < x1) {
const rw = rx * (0.6 + rr() * 0.8);
if (rr() > gap) {
const n = 2 + Math.floor(rr() * 3);
for (let i = 0; i < n; i++) home_skyship_puff(B, P, h, x + (i - (n - 1) / 2) * rw * 0.7, yy - y0 + (rr() - 0.5) * ry, rw * 0.6, ry * (0.7 + rr() * 0.6), base, span, true, seed);
if (fringe) for (let k = 0; k < rw * 1.6; k++) {
const fx = Math.floor(x - rw * 1.4 + k * 1.8), fy = Math.round(yy - y0 + ry * 0.5), xx = ((fx % P) + P) % P;
if (fy >= 0 && fy < h && !B[fy * P + xx] && ((fx + fy) & 1)) B[fy * P + xx] = 1 + Math.max(0, Math.round(base - 1));
}
}
x += rw * (1.6 + rr() * 1.2);
}
}
return { B, P, h, y0 };
};
const D = (m ? G.RT + 16 : H) - G.HZ, Z = G.HZ;
const A = m ? mk(640, Math.round(D * 0.3 + 10), Z - 3, 11, [[Z + 3, 9 * sc, 2.2 * sc, 6.2, 4, 0.3, 1], [Z + 5 + D * 0.1, 13 * sc, 3 * sc, 5.2, 5, 0.35, 1]])
: mk(640, Math.round(D * 0.3 + 8), Z - 3, 11, [[Z + 3, 10 * sc, 2 * sc, 4.6, 3.4, 0.35, 1], [Z + 5 + D * 0.12, 14 * sc, 2.6 * sc, 4, 3.6, 0.45, 1]]);
const Bn = m ? mk(720, Math.round(D * 0.75 + 12), Z + 2, 23, [[Z + D * 0.24, 18 * sc, 3.6 * sc, 4, 6.4, 0.4, 1], [Z + D * 0.48, 26 * sc, 5 * sc, 3.2, 7, 0.4, 1]])
: mk(720, Math.round(D * 0.9 + 6), Z + 2, 23, [[Z + D * 0.45, 22 * sc, 4 * sc, 2.6, 5, 0.5, 1], [Z + D * 0.8, 30 * sc, 5 * sc, 2, 5.4, 0.5, 0]]);
return { A, B: Bn };
}
function home_skyship_drawStrip(out, S, Lt, dx) {
const W = out.w, H = out.h, R = skyship_R.cloud, { B, P, h, y0 } = S, d = out.d, B4 = skyship_B4, { wx, wy, dim } = Lt;
for (let r = 0; r < h; r++) {
const y = y0 + r; if (y < 0 || y >= H) continue;
const row = r * P, o = y * W, by = (y & 3) << 2, w = wy[y + 4];
let sx = (((-dx) % P) + P) % P;
for (let x = 0; x < W; x++, sx++) {
if (sx >= P) sx -= P;
const i = B[row + sx];
if (i) { const b = (B4[by | (x & 3)] + 0.5) / 16 * 0.99, k = i - 1 + ((wx[x] * w + b) | 0) - ((dim[x] + b) | 0); d[o + x] = R[k < 0 ? 0 : k > 15 ? 15 : k]; }
}
}
}
function home_skyship_pennant(W, H, G, f) {
const L = Layer(W, H), R = skyship_R, [xe, y0] = G.yard, px = xe + 8, py = y0 + 1, len = Math.round(home_skyship_cl(W * 0.06, 16, 30));
for (let i = 0; i < len; i++) {
const s = i / len, hw = 2.2 * (1 - s) + 0.4;
const wave = Math.sin(i * 0.42 - f * Math.PI / 2) * (0.4 + s * 1.8);
const yc = py + 2 + wave + s * 3;
for (let y = Math.round(yc - hw); y <= Math.round(yc + hw); y++) {
const top = y <= yc - hw + 1, crest = Math.cos(i * 0.42 - f * Math.PI / 2) > 0.3;
let v = 0.36 + (top ? 0.14 : 0) + (crest ? 0.12 : -0.06) - s * 0.12;
if (Math.abs(y - yc) < 0.6 && i > 3) v = 0.16;
L.p(px + 1 + i, y, home_skyship_q(R.scarf, v, px + i, y, 0));
}
}
L.p(px, py, R.rope[6]).p(px, py + 1, R.rope[4]).p(px, py + 4, R.rope[4]);
return home_skyship_box(L, px - 1, py - 4, px + len + 3, py + 12);
}
function home_skyship_box(L, x0, y0, x1, y1) {
const idx = [], col = [], W = L.w;
for (let y = Math.max(0, y0); y <= Math.min(L.h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(W - 1, x1); x++) { const c = L.d[y * W + x]; if (c) { idx.push(y * W + x); col.push(c); } }
const I = Int32Array.from(idx);
return { idx: I, col, xs: Int16Array.from(I, i => i % W), ys: Int16Array.from(I, i => Math.floor(i / W)) };
}
function home_skyship_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx: Int32Array.from(idx), col };
}
function home_skyship(W, H, where) {
return home_skyship_memo(`${W}|${H}|${where}`, () => {
const G = home_skyship_geom(W, H, where), m = G.menu, cl = home_skyship_cl;
const ia = Math.round(cl(Math.min(W * 0.06, G.HZ * 0.14), 9, 24));
G.isle = m ? [Math.round(cl(W * 0.1, 15, 52)), Math.round(G.HZ * 0.44), ia] : [Math.round(cl(W * 0.11, 16, 60)), Math.round(G.HZ * 0.46), Math.round(ia * 0.8)];
G.isle2 = m ? [W - Math.round(cl(W * 0.22, 40, 100)), G.HZ - Math.round(G.HZ * 0.06)] : [W - Math.round(cl(W * 0.24, 40, 110)), G.HZ - Math.round(G.HZ * 0.05)];
G.moon = m ? [W - Math.round(cl(W * 0.1, 26, 48)), Math.round(G.HZ * 0.74), Math.round(cl(W * 0.016, 4, 8))] : [W - Math.round(cl(W * 0.13, 24, 62)), Math.round(G.HZ * 0.26), Math.round(cl(W * 0.012, 4, 6))];
G.ship2 = m ? [W - Math.round(cl(W * 0.16, 34, 80)), Math.round(G.HZ * 0.5)] : [W - Math.round(cl(W * 0.2, 40, 100)), Math.round(G.HZ * 0.6)];
G.pen = Math.round(G.EB + 12 + H * 0.05);
const Lt = home_skyship_light(G);
const far = home_skyship_far(W, H, G, Lt);
const near = m ? home_skyship_near(W, H, G) : null;
const base = near ? stack(W, H, [far, near]) : far;
const skX = Math.round(cl(W * 0.04, 0, 20)) + 4, skY = G.RT - Math.round(cl(H * 0.05, 7, 15)), skiff = m && H >= 150; // too big for short screens
if (m) {
const lt = Layer(W, H); home_skyship_lantern(lt, G, 0);
for (let i = 0; i < lt.d.length; i++) if (lt.d[i]) base.d[i] = lt.d[i];
glow(base, G.lantern[0] + 0.5, G.lantern[1] + 7, [[13, '#e8a050', 0.12], [7, '#f0b060', 0.14]]);
}
const nearS = near ? home_skyship_sparse(near) : null;
const strips = home_skyship_strips(G);
const s2 = skyship_sparse(home_skyship_airship(W, H, G.ship2[0], G.ship2[1], m ? cl(G.HZ / 130, 0.8, 1.2) : 0.7, m ? 0.15 : 0.35));
const tw = G.stars.filter(s => s[2] > 0.5).slice(0, m ? 10 : 8);
const pens = m ? [0, 1, 2, 3].map(f => home_skyship_pennant(W, H, G, f)) : null;
const birdsG = { cx: W - Math.round(cl(W * 0.22, 46, 110)) - 88 }, birdsY = Math.round(G.HZ * 0.36) - 56;
const fx = (t) => {
const out = Layer(W, H), d = out.d;
for (let i = 0; i < tw.length; i++) {
const [x, y] = tw[i], h = skyship_hash(i, Math.floor(t / 900 + i * 2.3), 77);
if (h > 0.72) out.p(x, y, mix(far.g(x, y), '#dce0f4', 0.3)); else if (h < 0.16) out.p(x, y, home_skyship_q(skyship_R.sky, home_skyship_skyV(x, y, G), x, y, 0.7));
}
skyship_paint(out, s2, Math.round((m ? 4 : 3) * Math.sin(2 * Math.PI * t / 90000)), Math.round(1.1 * Math.sin(2 * Math.PI * t / 5100 + 1.7)), true);
if (m) skyship_birds(out, birdsG, t, birdsY);
home_skyship_falls(out, G.falls, m ? t : t * 0.6);
home_skyship_drawStrip(out, strips.A, Lt, Math.floor(t / (m ? 320 : 800)));
home_skyship_drawStrip(out, strips.B, Lt, Math.floor(t / (m ? 120 : 380)));
let bob = 0;
if (skiff) {
bob = Math.round(1.3 * Math.sin(2 * Math.PI * t / 5600));
const sk = skyship_skiff(2);
skyship_paint(out, sk.back, skX, skY + bob - 58, true);
skyship_paint(out, sk.hull, skX, skY + bob - 58, true);
}
if (nearS) { const { idx, col } = nearS; for (let k = 0; k < idx.length; k++) if (d[idx[k]]) d[idx[k]] = col[k]; }
if (skiff) {
const A = [skX + 4, skY + bob - 6], B2 = G.bitt;
let px = null, py = null;
for (let i = 0; i <= 60; i++) {
const s = i / 60, x = Math.round(A[0] + (B2[0] - A[0]) * s), y = Math.round(A[1] + (B2[1] - A[1]) * s + 5 * s * (1 - s));
if (x !== px || y !== py) out.p(x, y, skyship_R.rope[(i & 3) ? 5 : 7]).p(x, y + 1, skyship_R.rope[2]);
px = x; py = y;
}
}
if (m) {
skyship_paint(out, pens[Math.floor(t / 115) & 3]);
home_skyship_block(out, G, t);
home_skyship_lantern(out, G, (skyship_hash(Math.floor(t / 130), 0, 5) * 3) | 0);
}
return out;
};
return { base, fx };
});
}
return { scene: scene_skyship, door: typeof door_skyship === 'function' ? door_skyship : null, kit: typeof kit_skyship === 'function' ? kit_skyship : null, times: typeof skyship_TIMES === 'object' ? skyship_TIMES : null, home: typeof home_skyship === 'function' ? home_skyship : null };
},
