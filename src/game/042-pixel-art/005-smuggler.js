smuggler: () => {
const smuggler_R = {
log: ['#09070a', '#0e0b0e', '#141012', '#1b1615', '#231c19', '#2d241e', '#392d24', '#48392c', '#5a4734', '#70583e', '#886b4a'],
chink: ['#050405', '#080708', '#0c0a0b', '#110e0e', '#171312', '#1e1916', '#27201b'],
hay: ['#0c0a07', '#14100a', '#1d170d', '#282011', '#352a15', '#46381a', '#5a4820', '#715b28', '#8c7232', '#a88a3e', '#c4a44e'],
wood: ['#0a0706', '#100b09', '#17100c', '#1f1610', '#291d14', '#352619', '#43301f', '#553e27', '#6a4e30', '#82603a', '#9c7446', '#b48a56'],
iron: ['#08080b', '#0e0e12', '#15151b', '#1e1e26', '#292932', '#363641', '#474753', '#5c5c68', '#76767f'],
coat: ['#08070a', '#0c0a0e', '#110e13', '#171319', '#1e1920', '#262027', '#302830', '#3c3239', '#4b3e42', '#5c4d4c', '#705f58'],
lin: ['#1a100a', '#24160c', '#301e10', '#3e2714', '#4e3218', '#603e1d', '#744c23', '#8a5c2a', '#a06e34', '#b6823f', '#c9964c'],
vest: ['#0a0809', '#0f0c0c', '#151111', '#1c1716', '#241d1b', '#2e2521', '#3a2f28', '#483930'],
skin: ['#160d0f', '#201214', '#2d1919', '#3d221f', '#502d25', '#653a2c', '#7c4a34', '#955c3e', '#ad6f4a', '#c48558', '#d89d6c', '#e8b787'],
hair: ['#080506', '#0d0909', '#130d0c', '#1a120f', '#221713', '#2c1e17', '#38261c', '#463022'],
fur: ['#080607', '#0d0a0b', '#130f0f', '#1a1414', '#221a18', '#2c221d', '#382b23', '#46362b', '#574333', '#6a523d'],
scarf: ['#120a0b', '#1a0e10', '#241315', '#30191a', '#3d201f', '#4b2925', '#5b332c', '#6c3e33', '#7e4a3b', '#915845', '#a36850'],
sack: ['#0e0b08', '#16110c', '#1f1810', '#292014', '#352a1a', '#433520', '#544227', '#67512f', '#7c6239', '#927543'],
moon: ['#0b0f1d', '#10162a', '#161e38', '#1e2848', '#28355a', '#34446e', '#435684', '#566c9a', '#6e86b0', '#8ca2c4', '#aec0d8', '#d2deea', '#eef3f8'],
brass: ['#1a120a', '#2a1e0f', '#3e2c14', '#5a4019', '#7a5822', '#9c742e', '#bf923e', '#ddb15a', '#f0d080'],
silver: ['#16161b', '#24242b', '#36363f', '#4c4c56', '#66666f', '#84848c', '#a6a6ad', '#cacacf'],
cop: ['#1e0f0a', '#2e170e', '#442214', '#5e2f1a', '#7a3f22', '#96522c', '#b06838', '#c8804a'],
bkR: ['#14080a', '#1f0c0f', '#2d1115', '#3d171b', '#501f22', '#652a2a', '#7c3632', '#92453a'],
bkG: ['#070d0b', '#0b1511', '#101e18', '#16291f', '#1d3528', '#264432', '#31543c', '#3e6646'],
bkB: ['#0a0c14', '#0f121e', '#151a2a', '#1c2338', '#252e48', '#303c5a', '#3e4c6c', '#4e5e80'],
bkP: ['#100a10', '#180f18', '#221522', '#2e1c2d', '#3b243a', '#4a2e48', '#5b3a58', '#6e4868'],
bkO: ['#140e08', '#1e150c', '#2a1d10', '#382815', '#48331b', '#5b4222', '#70522b', '#866434'],
bkK: ['#0b0a0c', '#121014', '#19161b', '#211d23', '#2a252c', '#353037', '#423b43', '#50484f'],
gilt: ['#2a1e0c', '#46321a', '#6a4e24', '#937030', '#b89040', '#d8b058'],
horse: ['#0c0708', '#140b0b', '#1e110e', '#2a1812', '#372016', '#46291a', '#57331f', '#6b3f25', '#804c2c', '#965a34', '#aa6a3e'],
paper: ['#2a2520','#3b352d', '#4f473b', '#665c4b', '#7f735d', '#9a8c70', '#b5a684', '#cfc09c', '#e2d6b8'],
};
const smuggler_C = {
ink: '#0b080b', out: '#140c0f', rim: '#7d93bf', rim2: '#a9bcdc', rimD: '#3e4b6c',
fl0: '#fffbe8', fl1: '#ffe08a', fl2: '#ffab42', fl3: '#e2652a', glass: '#ffc35c', glass2: '#e8903a', glassD: '#a45a26',
eye: '#0a0708', catch: '#f6e6c8', white: '#8e7a6c',
tile: '#e2d6b8', tile2: '#a89878', tileInk: '#231c2c',
pow: ['#6fe3ff', '#f06bff', '#ff7a2a', '#9cff6b', '#c48bff', '#ff6b7d'],
snow: '#e4ecf4', snow2: '#a8b8d0', breath: '#c8d0dc',
};
const smuggler_TIMES = { enter: 2200, buy: 1500, no: 1200 };
const smuggler_cache = new Map();
function smuggler_memo(key, fn) {
let v = smuggler_cache.get(key);
if (!v) { if (smuggler_cache.size > 420) smuggler_cache.clear(); v = fn(); smuggler_cache.set(key, v); }
return v;
}
let smuggler_lampK = 1;
function smuggler_dark(fn) { const k = smuggler_lampK; smuggler_lampK = 0; try { return fn(); } finally { smuggler_lampK = k; } }
function smuggler_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
const I = Int32Array.from(idx);
return { idx: I, col, w: L.w, xs: Int16Array.from(I, i => i % L.w), ys: Int16Array.from(I, i => Math.floor(i / L.w)) };
}
function smuggler_paint(dst, part, dx = 0, dy = 0) {
if (part.idx && (dx || dy)) {
const { xs, ys, col } = part, w = dst.w, h = dst.h;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x >= 0 && y >= 0 && x < w && y < h) dst.d[y * w + x] = col[k]; }
} else if (part.idx) { const { idx, col } = part; for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; }
else for (let i = 0; i < part.d.length; i++) if (part.d[i]) dst.d[i] = part.d[i];
}
const smuggler_ease = s => s <= 0 ? 0 : s >= 1 ? 1 : s * s * (3 - 2 * s);
const smuggler_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const smuggler_bay = (x, y) => (smuggler_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const smuggler_q = ((B4, M) => function (ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return ramp[M.max(0, M.min(n, M.round(f)))];
})(smuggler_B4, Math);
const smuggler_hash = ((imul) => (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; })(Math.imul);
function smuggler_lamp(x, y, LX, LY, k = 60) { if (!smuggler_lampK) return 0; const dx = x + 0.5 - LX, dy = (y + 0.5 - LY) * 1.1; return smuggler_lampK * Math.exp(-Math.sqrt(dx * dx + dy * dy) / k); }
function smuggler_box(x, y, x0, y0, x1, y1) { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 8); }
function smuggler_calm(x, y, W) {
if (y >= 48 || (x >= 104 && x <= W - 111)) return 1; // out of reach of both boxes (the same value, sooner)
return 1 - 0.32 * Math.max(smuggler_box(x, y, 8, 8, 96, 40), smuggler_box(x, y, W - 102, 10, W - 8, 36));
}
function smuggler_fillMask(L, M, fn) { for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) if (M.d[y * M.w + x]) { const c = fn(x, y); if (c) L.p(x, y, c); } }
function smuggler_geom(W, H) {
const cx = Math.round(W / 2) + Math.max(0, Math.round((300 - W) * 0.17));
const PL = cx - 58, PR = cx + 55, PW = 7;
return {
cx, LX: cx + 33, LY: 41,
BY: 3, PL, PR, PW, LOFT: 44, // the crossbeam's top, the two posts, the lofts' floor
winX: cx - 69, winY: 12, // the gable window (left of the posts, right of the sign)
doorX0: cx - 152, gapX0: cx - 130, gapX1: PL, doorY: 53, // the jamb, the opening, the lintel's underside
stallX: cx + 62, stallY: 74, ladX: cx + 100, cartX: cx + 112,
};
}
function smuggler_time(t) {
const cyc = 11200, u = ((t % cyc) + cyc) % cyc;
const look = u >= 3600 && u < 5500 ? 1 : 0;
const turn = u >= 3900 && u < 5150 ? 1 : 0;
let open = 0;
if (u >= 6000 && u < 7300) open = smuggler_ease((u - 6000) / 1300);
else if (u >= 7300 && u < 8700) open = 1;
else if (u >= 8700 && u < 10200) open = 1 - smuggler_ease((u - 8700) / 1500);
open = Math.round(open * 3);
const blink = [1500, 5300, 9900].some(s => u >= s && u < s + 140);
const bp = ((t % 4600) + 4600) % 4600;
const breath = bp < 2000 ? 1 : 0;
const pp = ((t % 9200) + 9200) % 9200;
const puff = pp >= 2000 && pp < 3300 ? (pp - 2000) / 1300 : -1;
const sway = Math.round(Math.sin(2 * Math.PI * t / 2700) * 1.3);
const fk = Math.floor(t / 110);
const flk = [0, 1, 0, 0, 1, 1, 0, 1, 0][fk % 9];
const he = ((t % 7300) + 7300) % 7300;
const ear = (he >= 1200 && he < 1550) || (he >= 1900 && he < 2150) ? 1 : 0;
const hb = ((t % 6100) + 6100) % 6100;
const hpuff = hb >= 4000 && hb < 5100 ? (hb - 4000) / 1100 : -1;
return { look, turn, open, blink, breath, puff, sway, fk, flk, ear, hpuff };
}
function scene_smuggler(W, H, t, st) {
const G = smuggler_geom(W, H), T = smuggler_time(t);
const P = smuggler_pose(W, G, T, st);
if (P.reveal < 0) return smuggler_compose(W, H, G, T, t, P, P.dark);
const D = smuggler_compose(W, H, G, T, t, P, 1), out = smuggler_compose(W, H, G, T, t, P, 0);
const r = P.reveal, gx = P.lp.fx - 0.5, gy = P.lp.fy + 8.5, B4 = smuggler_B4, od = out.d, dd = D.d;
for (let y = 0; y < H; y++) {
const dy = (y + 0.5 - gy) * 1.1, dy2 = dy * dy, row = y * W, by = (y & 3) << 2;
for (let x = 0; x < W; x++) {
const dx = x + 0.5 - gx, rr = r - (B4[by | (x & 3)] + 0.5) * (14 / 16); // the edge, dithered
if (rr <= 0 || dx * dx + dy2 > rr * rr) od[row + x] = dd[row + x];
}
}
return out;
}
function smuggler_compose(W, H, G, T, t, P, dk) {
const b = T.breath, k = dk ? 'D' : 'L';
const run = (fn) => dk ? smuggler_dark(fn) : fn();
const bg = smuggler_memo(`bg|${W}|${H}|${k}`, () => run(() => smuggler_bg(W, H, G)));
const horse = smuggler_memo(`horse|${W}|${H}|${T.ear}|${k}`, () => run(() => smuggler_sparse(smuggler_horse(W, H, G, T.ear))));
const stall = smuggler_memo(`stall|${W}|${H}|${k}`, () => run(() => smuggler_sparse(smuggler_stallFront(W, H, G))));
const floor = smuggler_memo(`floor|${W}|${H}|${k}`, () => run(() => smuggler_sparse(smuggler_floor(W, H, G))));
const fg = smuggler_memo(`fg|${W}|${H}|${k}`, () => run(() => smuggler_sparse(smuggler_counter(W, H, G))));
const out = Layer(W, H);
smuggler_paint(out, bg);
smuggler_snow(out, G, t);
smuggler_paint(out, horse);
if (T.hpuff >= 0) smuggler_horsePuff(out, G, T.hpuff);
smuggler_paint(out, stall);
if (P.man) {
const ps = P.ps, pk = `${ps.closed}|${ps.hand}|${ps.elbow}|${ps.book}|${ps.arm}|${ps.ady}`;
const body = smuggler_memo(`body|${W}|${H}|${b}|${P.o}|${pk}|${k}`, () => run(() => smuggler_sparse(smuggler_body(W, H, G, b, P.o, ps))));
const head = smuggler_memo(`head|${W}|${H}|${b}|${P.turn}|${P.look}|${P.blink}|${k}`, () => run(() => smuggler_sparse(smuggler_headLayer(W, H, G, b, P.turn, P.look, P.blink))));
smuggler_paint(out, body, P.mx, P.my);
smuggler_paint(out, head, P.mx + P.hx, P.my + P.hy);
smuggler_lantern(out, G, b, P.sway, T.fk, T.flk, P.lp);
if (T.puff >= 0) smuggler_puff(out, G, b, P.turn, T.puff, P.mx + P.hx, P.my + P.hy);
}
smuggler_paint(out, floor);
if (P.man) smuggler_legs(out, G, P.mx, P.stride);
smuggler_paint(out, fg);
return out;
}
function smuggler_elbow(hand) {
const S = [-20, 47.5], Wr = [hand[0] + 1.5, hand[1] - 2], l1 = 20, l2 = 15;
const dx = Wr[0] - S[0], dy = Wr[1] - S[1], d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
const th = Math.atan2(dy, dx), a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
const e1 = [S[0] + l1 * Math.cos(th + a), S[1] + l1 * Math.sin(th + a)], e2 = [S[0] + l1 * Math.cos(th - a), S[1] + l1 * Math.sin(th - a)];
const e = e1[0] < e2[0] ? e1 : e2;
return [Math.round(e[0]), Math.round(e[1])];
}
function smuggler_pose(W, G, T, st) {
const P = {
man: 1, mx: 0, my: 0, stride: 0, o: T.open, ps: smuggler_POSE0,
turn: T.turn, look: T.look, blink: T.blink, hx: 0, hy: 0,
sway: T.sway, wick: 1, lp: null, dark: 0, reveal: -1,
};
const pose = (o) => Object.assign({}, smuggler_POSE0, o);
const at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; }; // held keys
const swing = (ms, t0, a) => ms < t0 ? 0 : Math.round(a * Math.exp(-(ms - t0) / 260) * Math.cos((ms - t0) / 1000 * 2 * Math.PI * 2.6));
if (st && st.in !== undefined && st.in < smuggler_TIMES.enter) {
const e = Math.max(0, st.in), cx = G.cx;
const x0 = -(cx + 46), WALK = 880, DEC = 260, v = -x0 / (WALK - DEC / 2);
if (e < WALK) {
const d = e < WALK - DEC ? v * e : v * (WALK - DEC) + v * (e - WALK + DEC) - v * (e - WALK + DEC) ** 2 / (2 * DEC);
P.mx = Math.min(0, Math.round(x0 + d));
const step = Math.floor(e / 220);
P.stride = step % 2 ? 2 : 1;
P.my = (e % 220) < 80 ? 1 : 0; // down on each footfall
} else P.mx = at(e, [[WALK, 1], [940, 2], [1020, 1], [1100, 0]]);
P.ps = pose({ closed: 1, arm: 2 });
P.wick = 0;
P.dark = 1;
P.turn = e < 640 ? 1 : 0;
P.look = e < 940 ? 1 : 0;
P.blink = (e >= 720 && e < 800) ? 1 : 0;
P.sway = e < WALK ? -2 : swing(e, WALK, 3);
const UP = 1000, FL = UP + 230;
if (e >= UP) {
const arm = at(e, [[UP, [2, 0]], [UP + 70, [1, 0]], [UP + 150, [0, 2]], [UP + 250, [0, 1]], [UP + 330, [0, 0]]]);
P.ps = pose({ closed: 1, arm: arm[0], ady: arm[1] });
P.wick = at(e, [[UP, 0], [UP + 150, 0.5], [FL, 2], [FL + 170, 1]]);
P.sway = swing(e, UP + 70, 2);
if (e >= FL) P.blink = e < FL + 110 ? 1 : 0;
if (e >= FL) { P.dark = 0; P.reveal = e < FL + 310 ? 16 + (W + 60) * (1 - Math.pow(1 - (e - FL) / 310, 2)) : -1; }
}
const OP = 1580;
if (e >= OP) {
P.turn = T.turn; P.look = T.look; P.blink = T.blink;
const c = at(e, [[OP, 'C'], [OP + 80, 'H'], [OP + 160, 3], [OP + 280, 1], [OP + 420, 0]]);
if (c === 'C') { P.ps = pose({ closed: 1 }); P.my = 1; }
else if (c === 'H') { P.ps = smuggler_POSE0; P.o = -14; }
else { P.ps = smuggler_POSE0; P.o = T.open + c; }
P.sway = T.sway + swing(e, OP + 80, 2);
}
if (e >= OP + 420) P.sway = T.sway;
} else if (st && st.act === 'buy' && st.at < smuggler_TIMES.buy) {
const a = Math.max(0, st.at);
P.turn = a >= 120 && a < 300 ? 1 : 0;
P.look = at(a, [[0, 1], [300, 2], [420, 0]]);
P.blink = 0;
const h = at(a, [[0, null], [420, 'reach'], [580, 'pull'], [680, 'mid'], [760, 'out'], [1060, 'back'], [1160, 2], [1260, 1], [1350, 0]]);
const HANDS = { reach: [[-30, 73], 0], pull: [[-27, 64], 1], mid: [[-19, 72], 1], out: [[-11, 77], 1], back: [[-24, 70], 0] };
if (typeof h === 'string') { const [hand, book] = HANDS[h]; P.ps = pose({ hand, elbow: smuggler_elbow(hand), book }); P.o = -8; }
else if (h !== null) P.o = T.open + h;
P.hy = at(a, [[0, 0], [840, 1], [890, 2], [980, 1], [1060, 0]]);
if (a >= 880 && a < 1000) P.blink = 1;
P.my = a >= 800 && a < 1000 ? 1 : 0;
P.sway = T.sway + swing(a, 800, 1);
if (a >= 1350) { P.turn = T.turn; P.look = T.look; P.blink = T.blink; P.sway = T.sway; }
} else if (st && st.act === 'no' && st.at < smuggler_TIMES.no) {
const a = Math.max(0, st.at);
const c = at(a, [[0, 2], [110, 'H'], [160, 'C'], [800, 'H'], [880, 2], [980, 1], [1080, 0]]);
if (c === 'C') P.ps = pose({ closed: 1 });
else if (c === 'H') P.o = -14;
else P.o = T.open + c;
P.my = a >= 160 && a < 300 ? 1 : 0;
P.turn = at(a, [[0, 0], [300, 1], [420, 0], [540, 1], [660, 0]]);
P.hx = at(a, [[0, 0], [300, 0], [420, 1], [540, 0], [660, 1], [740, 0]]);
P.look = 0; P.blink = 0;
P.sway = T.sway + swing(a, 160, 3);
if (a >= 1080) { P.turn = T.turn; P.look = T.look; P.blink = T.blink; P.sway = T.sway; }
}
const A = smuggler_ARMR[P.ps.arm], b = T.breath;
if (P.ps.arm || P.ps.ady || P.mx || P.my || P.wick !== 1) P.lp = { fx: G.cx + A.fist[0] + 4 + P.mx, fy: A.fist[1] - P.ps.ady - b + 6 + P.my, wick: P.wick };
if (P.reveal >= 0 && !P.lp) P.lp = { fx: G.cx + 34, fy: 33 - b, wick: P.wick };
return P;
}
function smuggler_bg(W, H, G) {
const R = smuggler_R, L = Layer(W, H);
const lamp = (x, y) => smuggler_lamp(x, y, G.LX, G.LY, 60);
const calm = (x, y) => smuggler_calm(x, y, W);
for (let y = 0; y < G.BY; y++) for (let x = 0; x < W; x++) L.p(x, y, smuggler_q(R.log, (x % 11 === 0 ? 0.3 : 0.42) * (0.5 + lamp(x, y)) * calm(x, y), x, y, 0.5));
smuggler_wall(L, W, G, lamp, calm);
smuggler_window(L, W, G, lamp, calm);
smuggler_door(L, W, H, G, lamp, calm);
smuggler_loft(L, W, G, 0, G.PL, lamp, calm, 7);
smuggler_loft(L, W, G, G.PR + G.PW, W, lamp, calm, 13);
smuggler_corner(L, W, H, G, lamp, calm);
smuggler_cart(L, W, H, G, lamp);
smuggler_ladder(L, G, lamp, calm);
smuggler_frame(L, W, G, lamp, calm);
smuggler_moonbeam(L, W, G);
smuggler_moonWash(L, W, H, G);
return L;
}
function smuggler_wall(L, W, G, lamp, calm) {
const R = smuggler_R, top = G.BY + 6, pitch = 7, rl = rnd(11);
const logs = [];
for (let k = 0; k * pitch + top < 97; k++) logs.push({ ph: rl() * 40, c0: Math.floor(rl() * W), cl: 6 + Math.floor(rl() * 18), kx: Math.floor(rl() * W), jx: Math.floor(rl() * W) });
for (let y = top; y < 96; y++) {
const k = Math.floor((y - top) / pitch), p = (y - top) % pitch, lg = logs[k];
for (let x = 0; x < W; x++) {
const light = Math.min(1.3, 0.5 + lamp(x, y) * 1.3) * calm(x, y);
if (p === 0) { L.p(x, y, smuggler_q(R.chink, (0.5 + (smuggler_hash(x >> 1, y, 5) > 0.75 ? 0.12 : 0)) * light, x, y, 0.5)); continue; }
const n = (p - 3.5) / 2.5; // -1 at the top of the round, +1 underneath
const face = y > G.LY ? -n : n * 0.7; // the side of the round turned to the lamp
let v = 0.62 - 0.28 * n * n + 0.2 * face;
const g = smuggler_hash(Math.floor((x + lg.ph) / 8), k * 7 + p, 3);
if (g < 0.16) v -= 0.08; else if (g > 0.9) v += 0.06;
if (p === 3 && x >= lg.c0 && x < lg.c0 + lg.cl) v -= 0.24; // a check split along the log
if (Math.abs(x - lg.kx) <= 1 && p >= 2 && p <= 4) v -= x === lg.kx && p === 3 ? 0.32 : 0.12; // a knot
if (x === lg.jx) v = 0.16; else if (x === lg.jx + 1 || x === lg.jx + 2) v += 0.1; // two logs butt: end grain
L.p(x, y, smuggler_q(R.log, v * light, x, y, 0.5));
}
}
}
function smuggler_window(L, W, G, lamp, calm) {
if (G.winX < 97) return; // narrow screens: it would sit under the sign
const R = smuggler_R, x0 = G.winX, y0 = G.winY, w = 10, h = 10;
for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) {
const edge = y === y0 - 1 || y === y0 + h || x === x0 - 1 || x === x0 + w;
if (edge) { L.p(x, y, smuggler_q(R.wood, (y === y0 + h ? 0.5 : 0.36) * (0.4 + lamp(x, y) * 1.2) * calm(x, y), x, y)); continue; }
let c = smuggler_q(R.moon, 0.26 + (y - y0) * 0.025, x, y, 0.6);
if (x === x0 + 5 || y === y0 + 5) c = smuggler_q(R.wood, 0.22, x, y);
else if ((x - x0 + y - y0) < 2 || (x0 + w - 1 - x) + (y0 + h - 1 - y) < 2) c = R.moon[8]; // frost
L.p(x, y, c);
}
L.p(x0 + 2, y0 + 2, R.moon[10]).p(x0 + 8, y0 + 7, R.moon[9]);
}
function smuggler_loft(L, W, G, x0, x1, lamp, calm, seed) {
if (x1 - x0 < 2) return;
const R = smuggler_R, by = G.LOFT, rb = rnd(seed);
const lit = (ramp, v, x, y, d = 0.4) => smuggler_q(ramp, v * Math.min(1.2, 0.5 + lamp(x, y) * 1.25) * calm(x, y), x, y, d);
for (const [cy, off, skip] of [[by - 7, 0, 0], [by - 14, 8, 0.3]]) {
for (let bx = x0 - off - Math.floor(rb() * 6); bx < x1;) {
const bw = 15 + Math.floor(rb() * 6);
if (rb() < skip) { bx += bw; continue; }
for (let y = cy; y < cy + 7; y++) for (let x = Math.max(x0, bx); x < Math.min(x1, bx + bw); x++) {
const j = y - cy, i = x - bx;
let v = j === 0 ? 0.82 : j === 1 ? 0.66 : j === 6 ? 0.26 : 0.56 - j * 0.02;
const s = smuggler_hash(x, Math.floor(y / 2) + (x & 3), seed);
if (j > 1 && j < 6) v += s > 0.78 ? 0.1 : s < 0.2 ? -0.1 : 0; // the cut straw
if (i === 4 || i === bw - 6) v = j === 0 ? 0.46 : 0.22; // twine
if (i === bw - 2) v -= 0.2; // the bale's side, turning away
if (i === bw - 1) v = 0.08; // the gap to the next
L.p(x, y, lit(R.hay, v, x, y));
}
bx += bw;
}
}
for (let x = x0; x < x1; x++) {
L.p(x, by, lit(R.wood, 0.56, x, by)).p(x, by + 1, lit(R.wood, 0.44, x, by + 1)).p(x, by + 2, lit(R.wood, 0.4, x, by + 2)).p(x, by + 3, lit(R.wood, 0.34, x, by + 3)).p(x, by + 4, lit(R.wood, 0.14, x, by + 4));
if (smuggler_hash(x, by, 6) > 0.6) for (let j = 0; j < 1 + Math.floor(smuggler_hash(x, by, 7) * 4); j++) L.p(x, by + 5 + j, lit(R.hay, 0.5 - j * 0.06, x, by + 5 + j, 0));
}
}
function smuggler_door(L, W, H, G, lamp, calm) {
const R = smuggler_R, { doorX0, gapX0, gapX1, doorY } = G;
if (gapX1 < 0) return;
const lit = (ramp, v, x, y, d = 0.4) => smuggler_q(ramp, v * (0.5 + lamp(x, y) * 1.2) * calm(x, y), x, y, d);
for (let y = doorY - 3; y < doorY; y++) for (let x = doorX0; x < gapX1; x++) L.p(x, y, lit(R.wood, y === doorY - 1 ? 0.16 : 0.4, x, y));
for (let y = doorY; y < 96; y++) for (let x = doorX0; x < doorX0 + 4; x++) L.p(x, y, lit(R.wood, x === doorX0 + 3 ? 0.5 : 0.3, x, y));
smuggler_night(L, W, G);
const lx0 = doorX0 + 4, lw = gapX0 - lx0;
for (let x = lx0; x < gapX0; x++) {
const s = (x - lx0) / Math.max(1, lw), yt = Math.round(doorY - s * 4);
const plank = Math.floor(Math.pow(s, 0.8) * 5), edge = Math.floor(Math.pow((x + 1 - lx0) / Math.max(1, lw), 0.8) * 5) !== plank;
for (let y = yt; y < 96; y++) {
let v = edge ? 0.2 : 0.48 + s * 0.1;
if (smuggler_hash(x, y >> 2, 12) < 0.1) v -= 0.05;
L.p(x, y, lit(R.wood, v, x, y));
}
}
if (lw > 6) {
for (const by of [doorY + 4, 86]) for (let x = lx0; x < gapX0; x++) { const s = (x - lx0) / lw, y = by - Math.round(s * (by === 86 ? 1 : 3)); L.p(x, y, lit(R.wood, 0.66, x, y)).p(x, y + 1, lit(R.wood, 0.52, x, y)).p(x, y + 2, lit(R.wood, 0.16, x, y)); }
L.line(lx0 + 1, 85, gapX0 - 2, doorY + 7, lit(R.wood, 0.62, gapX0, 70, 0));
L.line(lx0 + 1, 86, gapX0 - 2, doorY + 8, lit(R.wood, 0.14, gapX0, 70, 0));
}
for (let y = doorY - 4; y < 96; y++) { L.p(gapX0 - 1, y, R.moon[6]); L.p(gapX0 - 2, y, R.moon[3]); }
}
function smuggler_night(L, W, G) {
const R = smuggler_R, { gapX0, gapX1, doorY } = G, x0 = Math.max(0, gapX0), x1 = Math.min(W, gapX1);
const hz = 72, span = gapX1 - gapX0;
for (let y = doorY; y < 96; y++) for (let x = x0; x < x1; x++) {
let c;
if (y < hz) c = smuggler_q(R.moon, 0.1 + (y - doorY) / (hz - doorY) * 0.2, x, y, 0.7);
else {
const drift = Math.sin((x - gapX0) * 0.09 + (y - hz) * 0.5) * 0.03;
c = smuggler_q(R.moon, 0.46 + (y - hz) / (96 - hz) * 0.26 + drift, x, y, 0.7);
}
L.p(x, y, c);
}
const rs = rnd(19);
for (let i = 0; i < span / 3; i++) { const x = gapX0 + Math.floor(rs() * span), y = doorY + 1 + Math.floor(rs() * (hz - doorY - 8)); if (x >= x0 && x < x1) L.p(x, y, rs() < 0.3 ? R.moon[11] : R.moon[7]); }
const mx = gapX0 + Math.round(span * 0.24), my = doorY + 8;
for (let y = my - 9; y <= my + 9; y++) for (let x = mx - 9; x <= mx + 9; x++) {
if (x < x0 || x >= x1 || y < doorY || y >= hz) continue;
const d = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
if (d <= 3.2) L.p(x, y, d < 1.8 && x <= mx ? R.moon[12] : R.moon[11]);
else if (d < 6 || (d < 9 && dith(x, y))) L.p(x, y, mix(L.g(x, y), R.moon[6], d < 6 ? 0.35 : 0.2));
}
if (mx - 1 >= x0) L.p(mx + 1, my - 1, R.moon[10]).p(mx, my + 1, R.moon[10]);
const rt = rnd(23);
for (let tx = gapX0 - 4; tx < gapX1 + 4;) {
const th = 7 + Math.floor(rt() * 9), tw = 3 + Math.floor(th * 0.35), base = hz + 1 + Math.floor(rt() * 2);
for (let j = 0; j < th; j++) {
const y = base - j, tier = j % 3, half = Math.max(0, Math.round((tw * (1 - j / th)) - tier * 0.6));
for (let x = tx - half; x <= tx + half; x++) {
if (x < x0 || x >= x1 || y < doorY) continue;
L.p(x, y, x === tx - half && tier === 0 && j > 1 ? R.moon[4] : R.moon[1]);
}
}
tx += 4 + Math.floor(rt() * 6);
}
const fy = (x) => Math.round(84 - (x - gapX0) / span * 6);
for (let x = x0; x < x1; x++) {
const y = fy(x);
L.p(x, y - 3, R.moon[9]).p(x, y - 2, R.moon[2]).p(x, y + 1, R.moon[3]);
if ((x - gapX0) % 11 === 3) for (let j = -5; j < 4; j++) L.p(x, y + j, R.moon[j < -3 ? 9 : 2]);
}
for (let i = 0; i < 11; i++) {
const s = i / 10, x = Math.round(gapX0 + span * (0.5 + s * 0.36) + (i & 1 ? 2 : -1) * (1 - s * 0.5)), y = Math.round(94 - s * 8 + s * s * 2);
if (x < x0 || x >= x1 - 2) continue;
const near = s < 0.45;
L.p(x, y, R.moon[near ? 3 : 4]); if (near) L.p(x + 1, y, R.moon[4]);
if (s < 0.75 && x + (near ? 2 : 1) < x1) L.p(x + (near ? 2 : 1), y, R.moon[5]);
if (near) L.p(x, y - 1, R.moon[9]).p(x + 1, y - 1, R.moon[9]);
}
for (let x = x0; x < x1; x++) L.p(x, 95, R.wood[3]);
}
function smuggler_corner(L, W, H, G, lamp, calm) {
const R = smuggler_R, x1 = G.doorX0;
if (x1 < 6) return;
const lit = (ramp, v, x, y) => smuggler_q(ramp, v * (0.52 + lamp(x, y) * 1.2) * calm(x, y), x, y, 0.4);
const rh = rnd(77);
let h = 18;
for (let x = 0; x < x1; x++) {
h = Math.max(12, Math.min(26, h + (rh() - 0.5) * 3));
const ty = Math.round(96 - h);
for (let y = ty; y < 96; y++) {
const str = smuggler_hash(Math.floor(x / 2) + Math.floor(y / 4) * 3, y >> 1, 21);
L.p(x, y, lit(R.hay, 0.44 + (y - ty < 2 ? 0.14 : 0) + (str > 0.72 ? 0.1 : str < 0.22 ? -0.1 : 0), x, y));
}
}
for (const [sx, sy, w, hh] of [[x1 - 22, 78, 14, 18], [x1 - 12, 82, 12, 14]]) {
if (sx + w < 0) continue;
const M = Layer(W, H);
M.poly([[sx + 2, sy + 4], [sx + w * 0.35, sy + 1], [sx + w * 0.5, sy - 2], [sx + w * 0.65, sy + 1], [sx + w - 2, sy + 4], [sx + w, sy + hh], [sx, sy + hh]], '#000001');
smuggler_fillMask(L, M, (x, y) => { const nx = (x + 0.5 - sx) / w; return lit(R.sack, 0.42 + (nx - 0.5) * 0.24 - (y - sy) * 0.008 + ((x + y * 2) % 6 === 0 ? -0.06 : 0), x, y); });
}
}
function smuggler_frame(L, W, G, lamp, calm) {
const R = smuggler_R, { PL, PR, PW, BY } = G;
const lit = (v, x, y, d = 0.4) => smuggler_q(R.wood, v * Math.min(1.35, 0.56 + lamp(x, y) * 1.4) * calm(x, y), x, y, d);
for (let x = 0; x < W; x++) for (let y = BY; y < BY + 6; y++) {
const j = y - BY, g = smuggler_hash(Math.floor(x / 6), y, 31);
let v = j === 0 ? 0.24 : j === 5 ? 0.6 : 0.42 + (g < 0.18 ? -0.08 : g > 0.86 ? 0.06 : 0);
L.p(x, y, lit(v, x, y));
}
const brace = (ax, ay, bx2, by2) => { for (let k = 0; k < 4; k++) L.line(ax + k, ay, bx2 + k, by2, lit(k === 0 ? 0.56 : k === 3 ? 0.16 : 0.38, (ax + bx2) / 2, (ay + by2) / 2, 0)); };
brace(PL + PW, 24, PL + PW + 12, BY + 6);
brace(PR - 4, 24, PR - 16, BY + 6);
for (const px of [PL, PR]) {
if (px + PW < 0 || px > W) continue;
const lampLeft = G.LX < px;
for (let y = BY + 6; y < 96; y++) for (let x = px; x < px + PW; x++) {
const i = x - px, near = lampLeft ? i : PW - 1 - i; // 0 = the edge toward the lamp
let v = near === 0 ? 0.36 : near === 1 ? 0.78 : near < PW - 2 ? 0.52 : near === PW - 2 ? 0.3 : 0.14;
const g = smuggler_hash(x, Math.floor(y / 5), 33);
if (g < 0.14) v -= 0.07;
let c = lit(v, x, y);
if (px === PL && i <= 1 && y > G.doorY - 8) c = mix(c, R.moon[7], i === 0 ? 0.4 : 0.2); // the door's moonlight
L.p(x, y, c);
}
L.p(px + 3, 60, R.wood[2]).p(px + 3, 59, lit(0.8, px, 59));
}
}
function smuggler_moonbeam(L, W, G) {
if (G.winX < 97) return;
const R = smuggler_R, x0 = G.winX, y0 = G.winY + 11, y1 = G.LOFT + 1, bales = G.LOFT - 14;
for (let y = y0; y < y1; y++) {
const s = (y - y0) / (y1 - y0), a = x0 - 1 - s * 9, b = x0 + 10 - s * 4;
for (let x = Math.floor(a); x < Math.ceil(b); x++) {
const c = L.g(x, y); if (!c) continue;
const e = Math.min(x + 0.5 - a, b - x - 0.5); // how far inside the shaft
if (e <= 0) continue;
const k = (y >= bales ? 0.32 : smuggler_bay(x, y) < 0.25 ? 0.12 : 0.03) * Math.min(1, e / 2.5);
L.d[y * W + x] = mix(c, R.moon[8], k * smuggler_calm(x, y, W));
}
}
}
function smuggler_horse(W, H, G, ear) {
const R = smuggler_R, C = smuggler_C, L = Layer(W, H), hx = G.stallX + 1, hy = 47;
const lamp = (x, y) => smuggler_lamp(x, y, G.LX, G.LY, 60);
const P = (pts) => pts.map(([x, y]) => [hx + x, hy + y]);
const M = Layer(W, H);
M.poly(P([[17, 3], [23, 6], [28, 14], [29, 24], [13, 24], [14, 13]]), '#000003'); // neck
M.ell(hx + 15, hy + 11, 5.5, 5, '#000002'); // jaw
M.poly(P([[11, 3], [17, 3], [19, 8], [17, 13], [10, 18], [7, 21], [2, 21], [0, 18], [1, 15], [6, 9]]), '#000001'); // face
M.poly(P([[11, 4], [12, -2], [14, 3]]), '#000004'); // near ear
M.poly(P(ear ? [[16, 3], [21, -1], [19, 4]] : [[15, 3], [17, -2], [18, 3]]), '#000005'); // far ear
smuggler_fillMask(L, M, (x, y) => {
const k = M.g(x, y), u = x - hx, w = y - hy, light = Math.min(1.25, 0.42 + lamp(x, y) * 1.3);
let v;
if (k === '#000001') { const front = u - (11 - (w - 3) * 0.62); v = front < 2 ? 0.8 : front < 5 ? 0.6 : 0.44; }
else if (k === '#000002') { const nx = (u - 15) / 5.5, ny = (w - 11) / 5; v = 0.5 - nx * 0.22 - ny * 0.12 - (nx * nx + ny * ny > 0.75 ? 0.12 : 0); }
else if (k === '#000003') v = 0.3 - (u - 14) * 0.01;
else v = k === '#000004' ? 0.62 : 0.42;
return smuggler_q(R.horse, v * light, x, y, 0.4);
});
for (let y = 15; y < 22; y++) for (let x = 0; x < 8; x++) { const c = L.g(hx + x, hy + y); if (c && x + (21 - y) * 0.4 < 6.5) L.p(hx + x, hy + y, smuggler_q(R.horse, (x < 2 ? 0.34 : 0.2) * (0.6 + lamp(hx, hy + y)), x, y)); }
for (let w = 5; w < 17; w++) { const x = Math.round(11.5 - (w - 4) * 0.68); L.p(hx + x, hy + w, smuggler_q(R.paper, (w < 9 ? 0.62 : 0.5) * Math.min(1.2, 0.4 + lamp(hx, hy + w)), x, w)); if (w > 6 && w < 13) L.p(hx + x + 1, hy + w, smuggler_q(R.paper, 0.36, x, w)); }
L.p(hx + 12, hy + 8, C.eye).p(hx + 13, hy + 8, C.eye).p(hx + 12, hy + 7, R.horse[1]).p(hx + 13, hy + 7, R.horse[1]).p(hx + 12, hy + 8, C.catch);
L.p(hx + 1, hy + 18, '#0a0607').p(hx + 2, hy + 18, R.horse[1]).line(hx + 3, hy + 20, hx + 6, hy + 20, '#0a0607');
L.p(hx + 12, hy + 1, R.horse[2]).p(hx + 12, hy + 2, R.horse[2]);
const mane = [[13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 3], [19, 3], [20, 4], [21, 4], [22, 5], [23, 6], [24, 7], [25, 8], [26, 10], [27, 12], [28, 14]];
for (const [x, y] of mane) { L.p(hx + x, hy + y, R.hair[1]).p(hx + x, hy + y + 1, R.hair[2]); if ((x & 1) === 0) L.p(hx + x, hy + y - 1, R.hair[3]); }
L.p(hx + 11, hy + 4, R.hair[2]).p(hx + 12, hy + 4, R.hair[1]).p(hx + 11, hy + 5, R.hair[1]); // forelock
const rope = (x, y, v) => { if (L.g(hx + x, hy + y)) L.p(hx + x, hy + y, smuggler_q(R.sack, v * Math.min(1.2, 0.45 + lamp(hx + x, hy + y) * 1.2), x, y)); };
for (const [x, y] of [[3, 15], [4, 15], [5, 14], [6, 14], [7, 14], [8, 13], [9, 13]]) rope(x, y, 0.7);
for (const [x, y] of [[10, 12], [11, 11], [12, 10], [13, 10], [14, 9], [15, 7], [15, 6], [16, 5], [16, 4]]) rope(x, y, 0.56);
rope(9, 14, 0.36); rope(10, 13, 0.4);
L.outlineSel(0.72, C.ink);
return L;
}
function smuggler_stallFront(W, H, G) {
const R = smuggler_R, L = Layer(W, H), x0 = G.stallX, x1 = G.stallX + 36, y0 = G.stallY;
const lamp = (x, y) => smuggler_lamp(x, y, G.LX, G.LY, 60);
const lit = (v, x, y) => smuggler_q(R.wood, v * Math.min(1.25, 0.42 + lamp(x, y) * 1.3), x, y, 0.4);
for (let y = y0; y < 96; y++) for (let x = x0; x < Math.min(W, x1); x++) {
const j = y - y0, i = x - x0;
let v = j === 0 ? 0.7 : j === 1 ? 0.52 : j === 2 ? 0.16 : (i % 6 === 0 ? 0.16 : 0.4 - (i % 6 === 5 ? 0.06 : 0));
L.p(x, y, lit(v, x, y));
}
L.line(x0 + 1, 94, x1 - 3, y0 + 4, lit(0.56, x0 + 18, 82)); L.line(x0 + 1, 95, x1 - 3, y0 + 5, lit(0.16, x0 + 18, 82));
for (let y = G.LOFT + 5; y < 96; y++) for (let x = x1 - 2; x < Math.min(W, x1 + 2); x++) L.p(x, y, lit(x === x1 - 2 ? 0.6 : 0.3, x, y));
return L;
}
function smuggler_horsePuff(L, G, ph) {
const x0 = G.stallX + 1, y0 = 47 + 19, dy = Math.round(ph * 4);
const pts = ph < 0.25 ? [[0, 0], [1, 0]] : ph < 0.6 ? [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2]] : [[0, 0], [2, 0], [1, 1], [3, 1], [2, 2]];
const k = ph < 0.6 ? 0.5 : 0.5 - (ph - 0.6);
for (const [px, py] of pts) { const x = x0 + px, y = y0 + dy + py, c = L.g(x, y); if (c && x >= G.PR + G.PW && y < G.stallY) L.p(x, y, mix(c, smuggler_C.breath, k)); }
}
function smuggler_ladder(L, G, lamp, calm) {
const R = smuggler_R, x0 = G.ladX, x1 = G.ladX + 8;
if (x0 > L.w) return;
for (let y = G.LOFT - 4; y < 96; y++) for (const [x, v0] of [[x0, 0.5], [x0 + 1, 0.24], [x1, 0.54], [x1 + 1, 0.22]]) L.p(x, y, smuggler_q(R.wood, v0 * (0.5 + lamp(x, y) * 1.2) * calm(x, y, L.w), x, y, 0.4));
for (let y = G.LOFT; y < 96; y += 7) for (let x = x0 + 2; x < x1; x++) { L.p(x, y, smuggler_q(R.wood, 0.5 * (0.5 + lamp(x, y) * 1.2), x, y, 0)); L.p(x, y + 1, smuggler_q(R.wood, 0.18 * (0.5 + lamp(x, y) * 1.2), x, y, 0)); }
}
function smuggler_cart(L, W, H, G, lamp) {
const R = smuggler_R, x0 = G.cartX;
if (x0 > W) return;
const lit = (ramp, v, x, y, d = 0.35) => smuggler_q(ramp, v * (0.52 + lamp(x, y) * 1.2), x, y, d);
let h = 6;
const rh = rnd(5);
for (let x = x0 + 2; x < W; x++) {
h = Math.max(4, Math.min(12, h + (rh() - 0.45) * 2.4));
const ty = Math.round(66 - h);
for (let y = ty; y < 66; y++) { const str = smuggler_hash(Math.floor(x / 2) + Math.floor(y / 3) * 5, y >> 1, 15); L.p(x, y, lit(R.hay, 0.36 + (y - ty < 2 ? 0.12 : 0) + (str > 0.72 ? 0.1 : str < 0.2 ? -0.1 : 0), x, y, 0.5)); }
}
for (let x = x0; x < W; x++) {
L.p(x, 66, lit(R.wood, 0.6, x, 66)).p(x, 67, lit(R.wood, 0.38, x, 67));
for (let y = 68; y < 74; y++) L.p(x, y, lit(R.wood, (y === 73 ? 0.16 : 0.34) - (smuggler_hash(x >> 3, y, 41) < 0.2 ? 0.05 : 0), x, y));
}
const hx0 = x0 + 3, hx1 = Math.min(W, x0 + 52);
for (let x = x0; x < W; x++) for (let y = 74; y < 81; y++) L.p(x, y, R.log[1]);
const ramps = [R.bkR, R.bkG, R.bkO, R.bkB, R.bkP, R.bkK, R.bkR, R.bkO], rb = rnd(17);
for (let x = hx0; x < hx1;) {
const w = 2 + (rb() < 0.3 ? 1 : 0), ramp = ramps[Math.floor(rb() * ramps.length)], top = 75 + Math.floor(rb() * 2);
for (let i = 0; i < w && x + i < hx1; i++) for (let y = top; y < 81; y++) L.p(x + i, y, lit(ramp, i === w - 1 ? 0.86 : 0.6, x + i, y, 0));
if (rb() < 0.5) L.p(x, top + 1, lit(R.gilt, 0.84, x, top, 0));
x += w;
}
for (let x = hx1; x < W; x++) for (let y = 74; y < 81; y++) L.p(x, y, lit(R.wood, y === 74 ? 0.42 : 0.28, x, y));
for (let x = x0; x < W; x++) { L.p(x, 81, lit(R.wood, 0.36, x, 81)); L.p(x, 82, R.log[2]); }
for (let k = 0; k < 4; k++) L.line(hx0 + 1, 82 + k, hx0 + 34, 92 + k, lit(R.wood, k === 0 ? 0.56 : k === 3 ? 0.16 : 0.32, hx0 + 18, 88, 0));
L.p(hx0 + 1, 82, R.iron[6]);
L.line(hx1 - 2, 95, hx1 + 3, 73, lit(R.iron, 0.54, hx1, 84, 0));
const wx = x0 + 47, wy = 84, wr = 11.5;
for (let y = wy - 12; y <= wy + 12; y++) for (let x = wx - 12; x <= wx + 12; x++) {
if (x < 0 || x >= W || y > 95) continue;
const dx = x + 0.5 - wx, dy = y + 0.5 - wy, d = Math.sqrt(dx * dx + dy * dy), side = -dx / d;
let c = null;
if (d < wr && d >= wr - 1.2) c = lit(R.iron, 0.4 + side * 0.24 + (dy < 0 ? 0.08 : 0), x, y, 0);
else if (d < wr - 1.2 && d >= wr - 3.4) c = lit(R.wood, 0.42 + side * 0.18 + (d < wr - 2.6 ? -0.12 : 0), x, y, 0);
else if (d < 2.6) c = lit(R.wood, d < 1.2 ? 0.2 : 0.5 + side * 0.15, x, y, 0);
else if (d < wr - 3.4) {
const a = Math.atan2(dy, dx) / (Math.PI / 3), fr = a - Math.round(a);
if (Math.abs(fr) * d * Math.PI / 3 < 0.9) c = lit(R.wood, 0.46 + side * 0.12, x, y, 0);
}
if (c) L.p(x, y, c);
}
}
function smuggler_moonWash(L, W, H, G) {
const R = smuggler_R, gx = (G.gapX0 + G.gapX1) / 2, gy = 86;
const out = [];
for (let y = 20; y < 96; y++) for (let x = 0; x < Math.min(W, G.gapX1 + 30); x++) {
if (x >= G.gapX0 && x < G.gapX1 && y >= G.doorY) continue;
const c = L.g(x, y); if (!c) continue;
const dx = (x + 0.5 - gx) * (x > G.gapX1 ? 2.6 : 0.9), dy = (y + 0.5 - gy) * (y < gy ? 1.5 : 1.2);
const m = Math.exp(-Math.sqrt(dx * dx + dy * dy) / 48) * smuggler_calm(x, y, W);
const up = L.g(x, y - 1) !== c && smuggler_hash(x, y, 93) < 0.6 ? 0.12 : 0;
let k = m * 0.26 + up * m;
if (k < 0.05) { if (k < 0.025 || !dith(x, y)) continue; k = 0.05; }
out.push([x, y, mix(c, R.moon[7], Math.min(0.5, k))]);
}
for (const [x, y, c] of out) L.d[y * W + x] = c;
}
function smuggler_snow(L, G, t) {
const R = smuggler_R, { gapX0, gapX1, doorY } = G, span = gapX1 - gapX0;
if (gapX1 < 0) return;
for (let k = 0; k < 26; k++) {
const per = 3800 + (k % 6) * 650, ph = (((t + k * 977) % per) + per) % per / per;
const x = Math.round(gapX0 + ((k * 7.3) % (span + 8)) - 4 + ph * 7 + Math.sin(ph * 8 + k) * 1.6);
const y = Math.round(doorY + ph * (96 - doorY));
const inGap = x >= gapX0 && x < gapX1 && x >= 0;
if (!inGap && !(k % 5 === 0 && x >= gapX1 && x < gapX1 + 10)) continue;
L.p(x, y, k % 3 === 0 ? smuggler_C.snow : smuggler_C.snow2);
}
}
function smuggler_lit(G, x, y) { return 0.34 + 1.0 * smuggler_lamp(x, y, G.LX, G.LY, 62); }
function smuggler_map(L, x0, y0, rows, pal) {
rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.' || ch === ' ') continue; const c = pal[ch]; if (!c) continue; L.p(x0 + i, y0 + j, typeof c === 'function' ? c(x0 + i, y0 + j) : c); } });
}
function smuggler_tube(L, A, B, w0, w1, fn) {
const dx = B[0] - A[0], dy = B[1] - A[1], len2 = dx * dx + dy * dy || 1, len = Math.sqrt(len2);
let nx = -dy / len, ny = dx / len; if (ny > 0) { nx = -nx; ny = -ny; }
const r = Math.max(w0, w1) / 2 + 1;
for (let y = Math.floor(Math.min(A[1], B[1]) - r); y <= Math.ceil(Math.max(A[1], B[1]) + r); y++)
for (let x = Math.floor(Math.min(A[0], B[0]) - r); x <= Math.ceil(Math.max(A[0], B[0]) + r); x++) {
const px = x + 0.5 - A[0], py = y + 0.5 - A[1];
const s = Math.max(0, Math.min(1, (px * dx + py * dy) / len2));
const qx = px - s * dx, qy = py - s * dy, hw = (w0 + (w1 - w0) * s) / 2;
if (qx * qx + qy * qy > hw * hw) continue;
const c = fn(x, y, (qx * nx + qy * ny) / hw, s);
if (c) L.p(x, y, c);
}
}
function smuggler_flapEdge(y, o) {
const s = Math.max(0, (y - 52) / 40);
let x = -20 - 29 * Math.pow(Math.min(1, s), 0.82) - o * Math.min(1, s * 1.4);
if (y > 91) x += (y - 91) * (y - 91) * 0.22;
return x;
}
const smuggler_POSE0 = { closed: 0, hand: null, elbow: null, book: 0, arm: 0, ady: 0 };
function smuggler_body(W, H, G, b, o, ps = smuggler_POSE0) {
const R = smuggler_R, C = smuggler_C, cx = G.cx, L = Layer(W, H);
const Y = (y) => y < 70 ? y - b : y; // the chest and shoulders lift on the breath
const P = (pts) => pts.map(([x, y]) => [cx + x, Y(y)]);
const lit = (x, y) => smuggler_lit(G, x, y);
const M = Layer(W, H);
M.poly(P([[-2, 44], [-8, 42], [-17, 43], [-22, 46], [-23, 51], [-19, 53], [-8, 49]]), '#000001');
M.poly(P([[-2, 44], [7, 42], [17, 43], [22, 46], [25, 52], [25, 70], [27, 96], [-3, 96], [-4, 72], [-3, 52]]), '#000002');
if (ps.closed) return smuggler_bodyClosed(L, M, G, b, ps, Y, P, lit);
M.poly(P([[-8, 46], [-2, 46], [-3, 72], [-4, 96], [-12, 96], [-10, 72], [-8, 54]]), '#000003');
const flap = [[-8, 47], [-19, 51]];
for (let y = 52; y <= 96; y++) flap.push([smuggler_flapEdge(y, o), y]);
flap.push([-12, 96], [-10, 72], [-8, 54]);
M.poly(P(flap), '#000004');
const hand = [cx + Math.round(smuggler_flapEdge(63, o)) + 1, Y(63)];
const hemX = cx + smuggler_flapEdge(95, o);
const folds = [[hemX + 6, 96], [hemX + 14, 96], [hemX + 24, 96]].map(([fx, fy]) => {
const ax = hand[0] + 2, ay = hand[1] + 2, dx = fx - ax, dy = fy - ay, len = Math.sqrt(dx * dx + dy * dy);
return [ax, ay, dx, dy, len];
});
const drape = (x, y) => {
let d0 = 0;
for (const [ax, ay, dx, dy, len] of folds) {
const px = x + 0.5 - ax, py = y + 0.5 - ay, s = (px * dx + py * dy) / (len * len);
if (s < 0.06 || s > 1.05) continue;
const side = (px * dy - py * dx) / len; // + is to the right of the fold (toward the body and the lamp)
const w = 0.5 + s * 1.3, k = Math.min(1, s * 3);
if (side > -w && side <= 0.4) d0 = Math.min(d0, -0.24 * k);
else if (side > 0.4 && side < 0.4 + w * 0.9) d0 = Math.max(d0, 0.1 * k);
}
return d0;
};
smuggler_fillMask(L, M, (x, y) => {
const u = x - cx, k = M.g(x, y);
if (k === '#000001') {
const v = 0.38 + (y < Y(45) ? 0.06 : 0) - (u < -19 ? 0.08 : 0) - (y > Y(50) ? 0.1 : 0);
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.5);
}
if (k === '#000002') {
const fa = 11 + (y - 56) * 0.04, fb = 18 + (y - 56) * 0.09;
let v = 0.34;
if (u >= fa - 3 && u < fa - 1) v = 0.16; else if (u >= fa - 1 && u < fa + 1) v = 0.6; else if (u >= fa + 1 && u < fa + 2) v = 0.46;
if (u >= fb - 3 && u < fb - 1) v = 0.18; else if (u >= fb - 1 && u < fb + 1) v = 0.66; else if (u >= fb + 1 && u < fb + 2) v = 0.5;
if (u >= 23) v = 0.86;
if (y < Y(53)) v = 0.42 + (u > 12 ? 0.16 : 0) + (u > 19 ? 0.1 : 0); // the chest under the collar
if (u > 19 && y >= Y(53) && y < 62) v = 0.2 + (u > 23 ? 0.34 : 0); // in the shadow of the raised arm
if (y > 91) v -= 0.06;
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.45);
}
if (k === '#000003') {
const v = 0.44 + (u > -6 ? 0.1 : 0) - (u < -9 ? 0.14 : 0);
return smuggler_q(R.vest, v * lit(x, y), x, y, 0.4);
}
let v = 0.66 + drape(x, y) - (u > -16 ? 0.12 : 0) - (u > -13 ? 0.1 : 0) - (y < Y(55) ? 0.08 : 0);
return smuggler_q(R.lin, v * lit(x, y), x, y, 0.5);
});
for (let y = Y(52); y < 96; y++) { L.p(cx - 3, y, smuggler_q(R.coat, 0.1, 0, 0)); L.p(cx - 2, y, smuggler_q(R.coat, 0.5 * lit(cx - 2, y), cx, y)); }
for (const by of [58, 66, 74, 82, 90]) { const x = cx - 1, y = Y(by); L.p(x, y, R.wood[6]).p(x + 1, y, R.wood[8]).p(x, y + 1, R.wood[3]).p(x + 1, y + 1, R.wood[5]); }
for (let x = cx + 12; x < cx + 22; x++) { L.p(x, 86, smuggler_q(R.coat, 0.7 * lit(x, 86), x, 86)); L.p(x, 87, smuggler_q(R.coat, 0.12, 0, 0)); }
for (const by of [52, 58, 64, 70, 76]) L.p(cx - 6, Y(by), R.iron[6]).p(cx - 6, Y(by) + 1, R.iron[2]);
smuggler_books(L, M, G, b, o, Y, drape);
for (let y = hand[1] + 3; y < 96; y++) {
const s = (y - hand[1]) / (96 - hand[1]);
const ex = cx + Math.round(smuggler_flapEdge(y + b * (y < 70 ? 1 : 0), o));
const wv = Math.sin(y * 0.55 + 1.2);
const bw = Math.round(2 + s * 2.5 + (wv > 0.3 ? 1.5 : 0));
for (let i = 0; i < bw; i++) {
const x = ex + i;
let v = i === 0 ? 0.32 : i === bw - 1 ? 0.16 : (wv > 0.3 && i === 1 ? 0.5 : 0.28);
let c = smuggler_q(R.coat, v * lit(x, y), x, y);
if (i === 0) c = mix(c, C.rim, 0.3); // the moon along its outer rim
L.p(x, y, c);
}
}
L.line(cx - 8, Y(46), cx - 19, Y(51), smuggler_q(R.coat, 0.5 * lit(cx - 14, 50), 0, 0));
L.line(cx - 8, Y(47), cx - 19, Y(52), smuggler_q(R.lin, 0.3, 0, 0));
if (ps.hand) smuggler_armL(L, G, b, o, [cx + ps.hand[0], Y(ps.hand[1])], [cx + ps.elbow[0], Y(ps.elbow[1])], ps.book);
else smuggler_armL(L, G, b, o, hand);
return smuggler_bodyTop(L, G, b, ps, Y);
}
function smuggler_bodyTop(L, G, b, ps, Y) {
const C = smuggler_C, cx = G.cx;
smuggler_scarf(L, G, b);
smuggler_armR(L, G, b, ps.arm, ps.ady);
smuggler_map(L, cx - 21, Y(42), ['....ab..', '.aaab...', 'ab......'], { a: C.snow2, b: C.snow });
smuggler_map(L, cx + 11, Y(41), ['.ab..', 'aaab.'], { a: C.snow2, b: C.snow });
smuggler_rim(L, cx - 4, 70);
L.outlineSel(0.72, C.ink);
return L;
}
function smuggler_bodyClosed(L, M, G, b, ps, Y, P, lit) {
const R = smuggler_R, C = smuggler_C, cx = G.cx;
M.poly(P([[-8, 47], [-19, 51], [-23, 53], [-24, 70], [-26, 96], [1, 96], [-1, 72], [-4, 58], [-6, 50]]), '#000005');
const edge = (y) => y < 58 ? -6 + (y - 50) * 0.25 : -4 + (y - 58) * (4 / 38); // the wrapped half's front edge
const hand = [cx - 6, Y(59)];
const folds = [[cx - 25, 84], [cx - 20, 96], [cx - 11, 96]].map(([fx, fy]) => {
const ax = hand[0] - 1, ay = hand[1] + 1, dx = fx - ax, dy = fy - ay, len = Math.sqrt(dx * dx + dy * dy);
return [ax, ay, dx, dy, len];
});
const pull = (x, y) => {
let d0 = 0;
for (const [ax, ay, dx, dy, len] of folds) {
const px = x + 0.5 - ax, py = y + 0.5 - ay, s = (px * dx + py * dy) / (len * len);
if (s < 0.1 || s > 1.05) continue;
const side = (px * dy - py * dx) / len; // + is up and to the right of the fold (toward the lamp)
const w = 0.6 + s * 1.2, k = Math.min(1, s * 2.5);
if (side > -w && side <= 0.3) d0 = Math.min(d0, -0.14 * k);
else if (side > 0.3 && side < 0.3 + w) d0 = Math.max(d0, 0.12 * k);
}
return d0;
};
smuggler_fillMask(L, M, (x, y) => {
const u = x - cx, k = M.g(x, y);
if (k === '#000001') {
const v = 0.38 + (y < Y(45) ? 0.06 : 0) - (u < -19 ? 0.08 : 0) - (y > Y(50) ? 0.1 : 0);
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.5);
}
if (k === '#000002') {
const fa = 11 + (y - 56) * 0.04, fb = 18 + (y - 56) * 0.09;
let v = 0.34;
if (u >= fa - 3 && u < fa - 1) v = 0.16; else if (u >= fa - 1 && u < fa + 1) v = 0.6; else if (u >= fa + 1 && u < fa + 2) v = 0.46;
if (u >= fb - 3 && u < fb - 1) v = 0.18; else if (u >= fb - 1 && u < fb + 1) v = 0.66; else if (u >= fb + 1 && u < fb + 2) v = 0.5;
if (u >= 23) v = 0.86;
if (y < Y(53)) v = 0.42 + (u > 12 ? 0.16 : 0) + (u > 19 ? 0.1 : 0);
if (u > 19 && y >= Y(53) && y < 62) v = 0.2 + (u > 23 ? 0.34 : 0);
if (y > 91) v -= 0.06;
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.45);
}
let v = 0.4 + pull(x, y) + (u > -10 ? 0.06 : 0) - (u < -20 ? 0.1 : 0) - (y < Y(54) ? 0.06 : 0);
if (y > 91) v -= 0.06;
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.45);
});
for (let y = Y(50); y < 96; y++) {
const ex = cx + Math.round(edge(y + (y < 70 ? b : 0)));
L.p(ex, y, smuggler_q(R.coat, 0.62 * lit(ex, y), ex, y)).p(ex + 1, y, smuggler_q(R.coat, 0.1, 0, 0));
}
for (let x = cx + 12; x < cx + 22; x++) { L.p(x, 86, smuggler_q(R.coat, 0.7 * lit(x, 86), x, 86)); L.p(x, 87, smuggler_q(R.coat, 0.12, 0, 0)); }
for (let x = cx - 21; x < cx - 12; x++) { L.p(x, 84, smuggler_q(R.coat, 0.56 * lit(x, 84), x, 84)); L.p(x, 85, smuggler_q(R.coat, 0.1, 0, 0)); }
L.p(cx - 1, Y(53), R.wood[6]).p(cx, Y(53), R.wood[8]).p(cx - 1, Y(54), R.wood[3]).p(cx, Y(54), R.wood[5]);
L.line(cx - 8, Y(46), cx - 19, Y(51), smuggler_q(R.coat, 0.5 * lit(cx - 14, 50), 0, 0));
L.line(cx - 8, Y(47), cx - 19, Y(52), smuggler_q(R.lin, 0.3, 0, 0));
smuggler_armL(L, G, b, 0, [hand[0], hand[1]], [cx - 23, Y(64)], 0);
return smuggler_bodyTop(L, G, b, ps, Y);
}
function smuggler_books(L, M, G, b, o, Y, drape) {
const R = smuggler_R, C = smuggler_C, cx = G.cx;
const lit = (x, y) => smuggler_lit(G, x, y);
const inL = (x, y) => M.g(x, y) === '#000004';
const ramps = [R.bkR, R.bkG, R.bkB, R.bkO, R.bkP, R.bkR, R.bkG, R.bkK, R.bkO, R.bkB];
const rr = rnd(57);
const xi = cx - 11;
let n = 0;
for (const [top, h] of [[56, 7], [65, 8], [74, 8], [83, 8]]) {
const xo = cx + Math.round(smuggler_flapEdge(top + h, o)) + 3;
const span = Math.max(1, xi - xo);
const sag = (x) => { const t = Math.max(0, Math.min(1, (xi - x) / span)); return Math.round(2 * Math.sin(Math.PI * t) + 3.2 * t * t); };
let x = xo;
const empty = 4 + Math.floor(rr() * Math.max(1, span - 8));
while (x < xi) {
const w = rr() < 0.35 ? 3 : 2, ramp = ramps[(Math.floor(rr() * ramps.length) + n) % ramps.length], drop = Math.floor(rr() * 3);
const gap = Math.abs(x - (xo + empty)) < 2 && w === 2;
n++;
if (!gap) for (let i = 0; i < w; i++) {
const xx = x + i, base = Y(top + h) + sag(xx), ttop = Y(top) + sag(xx) + drop;
for (let y = ttop; y < base; y++) {
if (!inL(xx, y)) continue;
let v = (i === w - 1 ? 0.95 : i === 0 ? 0.56 : 0.78) + drape(xx, y) * 1.4;
if (y === ttop) v += 0.14;
let c = smuggler_q(ramp, v * lit(xx, y), xx, y);
if ((y === ttop + 1 || y === base - 2) && i < w - 1 && ramp !== R.bkK && ramp !== R.bkO) c = smuggler_q(R.gilt, (0.85 + drape(xx, y)) * lit(xx, y), xx, y);
L.p(xx, y, c);
}
if (inL(xx, base)) L.p(xx, base, smuggler_q(R.lin, 0.26 * lit(xx, base), xx, base));
}
x += w;
}
for (let xx = xo - 2; xx < xi; xx++) {
const y = Y(top + h) + sag(xx) - 2;
if (!inL(xx, y)) continue;
L.p(xx, y, smuggler_q(R.bkO, (0.72 + drape(xx, y)) * lit(xx, y), xx, y));
L.p(xx, y + 1, smuggler_q(R.bkO, 0.36 * lit(xx, y), xx, y));
if ((xx - xo) % 5 === 0) L.p(xx, y, smuggler_q(R.paper, 0.74 * lit(xx, y), xx, y));
}
}
const px0 = cx - 27, py = 91;
const tiles = [[0, C.pow[0], 1], [4, C.pow[1], 0], [8, C.pow[4], 2]];
for (const [i, col, up] of tiles) {
const tx = px0 + 1 + i, ty = py - 4 - up, k = lit(tx, ty);
const dim = (c, t) => mix(c, '#1a120c', t + (1 - k) * 0.4);
L.rect(tx, ty, 4, 4, dim(C.tile, 0.25)).rect(tx, ty, 4, 1, dim(col, 0.2)).p(tx + 3, ty + 1, dim(C.tile2, 0.2)).p(tx + 3, ty + 2, dim(C.tile2, 0.2)).p(tx + 1, ty + 2, dim(C.tileInk, 0));
}
for (let x = px0; x < px0 + 14; x++) for (let y = py; y < 96; y++) {
const v = y === py ? 0.86 : x === px0 || x === px0 + 13 ? 0.5 : 0.66;
L.p(x, y, smuggler_q(R.lin, v * lit(x, y), x, y, 0.4));
}
for (let x = px0 + 1; x < px0 + 13; x += 2) L.p(x, py + 1, smuggler_q(R.lin, 0.36, x, 0));
}
function smuggler_armL(L, G, b, o, hand, elbow, book) {
const R = smuggler_R, C = smuggler_C, cx = G.cx;
const lit = (x, y) => smuggler_lit(G, x, y);
const Y = (y) => y - b;
const [hx, hy] = hand;
const S = [cx - 20, Y(47.5)], E = elbow || [cx - 39 - o, Y(54.5)], Wr = [hx + 1.5, hy - 2];
smuggler_tube(L, S, E, 7.5, 6.5, (x, y, a, s) => {
let v = a > 0.45 ? 0.5 : a > -0.2 ? 0.32 : 0.16;
let c = smuggler_q(R.coat, v * lit(x, y), x, y, 0.4);
if (a > 0.72 && s > 0.15) c = mix(c, C.rim, 0.25);
return c;
});
const up = elbow ? 0.2 : 0;
if (elbow) {
const sh = smuggler_q(R.coat, 0.05, 0, 0);
L.with('in', () => smuggler_tube(L, [E[0] + 1, E[1] + 2], [Wr[0], Wr[1] + 2.5], 6.5, 5.5, () => sh));
}
smuggler_tube(L, E, Wr, 6.5, 5.5, (x, y, a, s) => {
let v = a > 0.4 ? 0.42 + up : a > -0.3 ? 0.28 + up * 0.3 : 0.14 - up * 0.3;
if (s < 0.16 && a < 0) v = 0.1;
if (s > 0.68) v = s < 0.74 ? 0.12 : a > 0 ? 0.52 : 0.34;
let c = smuggler_q(R.coat, v * lit(x, y), x, y, 0.4);
if (a > 0.7 && s < 0.3) c = mix(c, C.rim, 0.25);
else if (elbow && a > 0.66 && s < 0.7) c = mix(c, C.rim, smuggler_lampK ? 0.16 : 0.3); // posed across him: the moon along its top
return c;
});
if (book) {
const bx = hx - 1, by = hy - 11, bw = 12, bh = 14;
const bl = (ramp, v, x, y) => smuggler_q(ramp, Math.min(1, v * lit(x, y)), x, y);
for (let y = by; y < by + bh; y++) for (let x = bx; x < bx + bw; x++) {
const i = x - bx, j = y - by;
let c = bl(R.bkR, (j === 0 ? 1.0 : i === 0 ? 0.5 : 0.74) + i * 0.015, x, y);
if (j === bh - 1 || i === bw - 1) c = bl(R.paper, j === bh - 1 && i === bw - 1 ? 0.4 : 0.72, x, y);
else if (j === bh - 2 || i === bw - 2) c = bl(R.bkR, 0.36, x, y);
else if (((i === 2 || i === bw - 4) && j >= 2 && j <= bh - 4) || ((j === 2 || j === bh - 4) && i >= 2 && i <= bw - 4)) c = bl(R.gilt, 1.05, x, y);
else if ((Math.abs(i - 5.5) + Math.abs(j - 5.5) < 1.6)) c = bl(R.gilt, 0.95, x, y); // a little lozenge stamped in the middle
L.p(x, y, c);
}
L.p(bx + 8, by + bh, smuggler_q(R.scarf, 0.9 * lit(bx, by), 0, 0)).p(bx + 8, by + bh + 1, smuggler_q(R.scarf, 0.7 * lit(bx, by), 0, 0)).p(bx + 9, by + bh + 2, smuggler_q(R.scarf, 0.6 * lit(bx, by), 0, 0));
}
smuggler_map(L, hx - 3, hy - 4, [
'..kss..',
'.kssSs.',
'kSsssSt',
'kdssSst',
'kSsssS.',
'kdsssS.',
'.kSssS.',
'..kds..',
], { k: (x, y) => mix(smuggler_q(R.skin, 0.5 * lit(x, y), x, y), C.rim, 0.4), s: (x, y) => smuggler_q(R.skin, 0.6 * lit(x, y), x, y), S: (x, y) => smuggler_q(R.skin, 0.8 * lit(x, y), x, y), d: (x, y) => smuggler_q(R.skin, 0.34 * lit(x, y), x, y), t: (x, y) => smuggler_q(R.skin, 0.7 * lit(x, y), x, y) });
}
const smuggler_ARMR = [
{ E: [42, 48.5], Wr: [38, 33.5], fist: [30, 27] },
{ E: [37, 61], Wr: [36, 49.5], fist: [28, 43] },
{ E: [27, 62], Wr: [31, 72], fist: [26, 72] },
];
function smuggler_armR(L, G, b, arm = 0, ady = 0) {
const R = smuggler_R, cx = G.cx;
const lit = (x, y) => smuggler_lit(G, x, y);
const Y = (y) => y - b;
const A = smuggler_ARMR[arm], dk = smuggler_lampK === 0;
if (arm || ady) {
const S = [cx + 19, Y(47.5)], E = [cx + A.E[0], Y(A.E[1] - ady)], Wr = [cx + A.Wr[0], Y(A.Wr[1] - ady)];
smuggler_tube(L, S, E, 7.5, 6.5, (x, y, a) => smuggler_q(R.coat, (a > 0.42 ? 0.7 : a > -0.25 ? 0.42 : 0.18) * lit(x, y), x, y, 0.4));
smuggler_tube(L, E, Wr, 6.5, 6, (x, y, a, s) => {
let v = a > 0.3 ? 0.74 : a > -0.35 ? 0.46 : 0.2;
if (s < 0.14) v -= 0.1;
if (s > 0.72) v = s < 0.78 ? 0.18 : a > 0 ? 0.86 : 0.56;
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.4);
});
const sk = (i) => R.skin[Math.max(0, i - (dk ? 4 : 0))];
const pal = { K: sk(2), k: sk(4), s: sk(5), m: sk(6), l: sk(8), L: sk(10), T: sk(7), t: sk(9), N: sk(11) };
const fx = cx + A.fist[0], fy = Y(A.fist[1] - ady);
if (arm === 2) {
smuggler_map(L, fx, fy, [
'..KKKKKK..',
'.KkkkkkkK.',
'KkssssssmK',
'KsmmmmmmlK',
'KlTTTTTTlK',
'.KLLLLLLK.',
'..KKKKKK..',
], pal);
} else smuggler_map(L, fx, fy, ['.KKKKKKKK.', 'KmmkmmkmmK', 'KllkllkllK', 'KTTTTTNklK', 'KtttttssmK', '.KLLLLLLmK', '..KKKKKKK.'], pal);
return;
}
const S = [cx + 19, Y(47.5)], E = [cx + 42, Y(48.5)], Wr = [cx + 38, Y(33.5)];
smuggler_tube(L, S, E, 7.5, 6.5, (x, y, a, s) => {
let v = a > 0.42 ? 0.86 : a > -0.25 ? 0.46 : 0.18;
if (s > 0.86 && a < 0.42) v -= 0.12;
if (s > 0.42 && s < 0.48 && a > -0.25) v = 0.26; // a fold across the sleeve
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.4);
});
smuggler_tube(L, E, Wr, 6.5, 6, (x, y, a, s) => {
let v = a > 0.3 ? 0.84 : a > -0.35 ? 0.5 : 0.22;
if (s < 0.14 && a > 0) v = 0.3; // the crease where it folds at the elbow
if (s > 0.7) v = s < 0.76 ? 0.18 : a > 0 ? 0.92 : 0.6;
return smuggler_q(R.coat, v * lit(x, y), x, y, 0.4);
});
const fx = cx + 30, fy = Y(27);
smuggler_map(L, fx, fy, [
'.KKKKKKKK.',
'KmmkmmkmmK',
'KllkllkllK',
'KTTTTTNklK',
'KtttttssmK',
'.KLLLLLLmK',
'..KKKKKKK.',
], dk ? { K: R.skin[0], k: R.skin[1], s: R.skin[1], m: R.skin[2], l: R.skin[3], L: R.skin[5], T: R.skin[3], t: R.skin[4], N: R.skin[6] }
: { K: R.skin[2], k: R.skin[4], s: R.skin[5], m: R.skin[6], l: R.skin[8], L: R.skin[10], T: R.skin[7], t: R.skin[9], N: R.skin[11] });
}
function smuggler_scarf(L, G, b) {
const R = smuggler_R, cx = G.cx;
const lit = (x, y) => smuggler_lit(G, x, y);
const Y = (y) => y < 70 ? y - b : y;
const M = Layer(L.w, L.h);
M.poly([[cx - 11, Y(42)], [cx - 6, Y(39)], [cx + 6, Y(39)], [cx + 11, Y(41)], [cx + 11, Y(47)], [cx + 3, Y(51)], [cx - 7, Y(50)], [cx - 11, Y(46)]], '#000001');
M.poly([[cx + 1, Y(47)], [cx + 8, Y(47)], [cx + 9, Y(62)], [cx + 9, 79], [cx + 2, 80], [cx + 2, Y(62)]], '#000002');
smuggler_fillMask(L, M, (x, y) => {
const u = x - cx;
let v;
if (M.g(x, y) === '#000001') {
const turn = y < Y(45) ? (y - Y(39)) / 6 : (y - Y(45)) / 6; // 0 top .. 1 bottom of each turn
v = 0.42 + (u > -2 ? 0.12 : 0) + (u > 4 ? 0.12 : 0) + (turn > 0.45 && turn < 0.85 ? 0.1 : 0) - (turn < 0.2 ? 0.16 : 0);
if (u < -6) v -= 0.1;
} else {
v = u >= 7 ? 0.72 : u >= 5 ? 0.58 : u >= 3 ? 0.44 : 0.3;
if (y === 75) return smuggler_q(R.paper, (0.3 + (u > 4 ? 0.14 : 0)) * lit(x, y), x, y);
}
return smuggler_q(R.scarf, v * lit(x, y), x, y, 0.4);
});
L.p(cx + 4, Y(51), R.scarf[2]).p(cx + 5, Y(52), R.scarf[3]);
for (let x = cx + 2; x < cx + 9; x++) if (x & 1) { L.p(x, 80, smuggler_q(R.scarf, 0.5 * lit(x, 80), x, 80)); L.p(x, 81, smuggler_q(R.scarf, 0.34 * lit(x, 81), x, 81)); }
}
function smuggler_rim(L, xMax, yMax, k = 0.42, yMin = 0) {
const add = [];
for (let y = Math.max(0, yMin); y < Math.min(L.h, yMax); y++) for (let x = 0; x < xMax; x++) {
const c = L.g(x, y); if (!c) continue;
if (!L.g(x - 1, y)) add.push([x, y, mix(c, smuggler_C.rim, k)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
const smuggler_FACE = {
rest: {
x0: -11,
rows: [
'.....aaaaaaaaaaaaaaa....',
'...kaaaaaaabbbccbbhhh...',
'...khhhabcbhhhhhccbhh...',
'...k222abdc1111cccbrro..',
'...kbaaabecbaabdddcrqo..',
'...kbbbaaedcdeeeddcrqo..',
'...kbbbaaedcdeeeddcrqo..',
'...kbbaaadedcdddddcro...',
'...Oabaaceecbbbcccbho...',
'...Oaabanccbabbcbbhho...',
'....OhihhiijjJjiiihho...',
'....OhinnnnnnjJjiiho....',
'....OhihhllljjjjiihO....',
'.....OhiiijjjjJjiiO.....',
'.....OhhiijjJjjiiiO.....',
'......OhhiijjjiiiO......',
'.......OhhiijiiO........',
'........hhiiihO.........',
],
eyes: [[0, 3, 'sEEg', 'EEgs', 's--s', 'sgEE'], [-7, 3, 'sEE', 'EEs', '--s', 'sgE']],
cap: -1, mouth: [-4, 11],
},
turn: {
x0: -12,
rows: [
'......aaaaaaaaaaaaaaa...',
'...kbbaaaabbbbchhhhhho..',
'..Okhhhbcccccdhhhhhhho..',
'...Oaaaaacdddcrrqhhhho..',
'..Okkbbcdeeedcrrqhhho...',
'.Okkbbcdeeeedcrrqhho....',
'.Okkbbcdeeeedcrrqhho....',
'Okkabbcdddddccqrqho.....',
'kcaabbccccbbbbhhho......',
'.Onabbbccbbbhhhho.......',
'.Ouuihijjihhhhho........',
'..OnnhijJjiihho.........',
'.Oulhijjjjiiho..........',
'.OuiijjJjjiiho..........',
'..Ouiijjjiiiho..........',
'...Ouiijjihho...........',
'....Ohiiihho............',
'.....Ohhho..............',
],
eyes: [[-8, 3, 'gEEs', 'gEEs', 's--s']],
cap: -2, mouth: [-10, 11],
},
};
const smuggler_HY = 26; // the face maps' top row
function smuggler_headLayer(W, H, G, b, turn, look, blink) {
const R = smuggler_R, C = smuggler_C, cx = G.cx, L = Layer(W, H);
const F = turn ? smuggler_FACE.turn : smuggler_FACE.rest, oy = smuggler_HY - b;
const S = R.skin, Hh = R.hair, dk = smuggler_lampK === 0;
const pal = dk
? { a: S[1], b: S[2], c: S[3], d: S[4], e: S[5], k: mix(S[3], C.rim, 0.42), u: mix(Hh[2], C.rim, 0.3), r: '#3d1d18', q: '#26110f', h: Hh[0], i: Hh[1], j: Hh[2], J: Hh[3], n: '#0a0506', l: S[3], O: '#120a0b', o: '#0a0607', 1: S[1], 2: S[1] }
: { a: S[3], b: S[5], c: S[7], d: S[9], e: S[11], k: mix(S[5], C.rim, 0.42), u: mix(Hh[3], C.rim, 0.35), r: '#7c3a30', q: '#4c2320', h: Hh[1], i: Hh[3], j: Hh[5], J: Hh[7], n: '#160a0b', l: S[7], O: '#1c1012', o: '#0d0809', 1: S[3], 2: S[3] };
smuggler_map(L, cx + F.x0, oy, F.rows, pal);
const glint = turn || dk ? C.rim2 : C.catch;
for (const [ex, row, open, side, shut, away] of F.eyes) {
const pat = blink ? shut : look === 2 && away ? away : look ? side : open;
for (let i = 0; i < pat.length; i++) {
const ch = pat[i], x = cx + ex + i, y = oy + row;
L.p(x, y, ch === 'E' ? C.eye : ch === 'g' ? glint : ch === '-' ? Hh[dk ? 1 : 2] : S[dk ? 1 : 4]);
}
}
smuggler_cap(L, G, b, F.cap);
smuggler_rim(L, cx + 2, 45, 0.3, smuggler_HY + 1 - b);
L.outlineSel(0.75, C.ink);
return L;
}
function smuggler_cap(L, G, b, s) {
const R = smuggler_R, C = smuggler_C, cx = G.cx, oy = -b;
const lit = (x, y) => smuggler_lit(G, x, y);
const M = Layer(L.w, L.h);
const Pc = (pts) => pts.map(([x, y]) => [cx + x, y + oy]);
M.poly(Pc([[-10 + s, 16], [-6 + s, 12], [6 + s, 12], [10 + s, 15], [11, 20], [-10, 20]]), '#000001'); // crown
M.poly(Pc([[-14, 22], [-14, 17], [-11 + s, 13], [-5 + s, 11], [-1 + s, 11], [-3 + s, 13], [-9 + s, 18], [-10, 22]]), '#000002'); // far tab
M.poly(Pc([[14, 22], [14, 17], [11 + s, 13], [5 + s, 11], [1 + s, 11], [3 + s, 13], [9 + s, 18], [10, 22]]), '#000005'); // near tab
M.poly(Pc([[-13, 21], [-12, 20], [12, 20], [13, 21], [13, 27], [-13, 27]]), '#000003'); // band
const isTab = (k) => k === '#000002' || k === '#000005';
smuggler_fillMask(L, M, (x, y) => {
const u = x - cx, k = M.g(x, y), yy = y - oy;
const curl = smuggler_hash(x >> 1, (y + (x & 1)) >> 1, 61), fine = smuggler_hash(x, y, 62);
const band = k === '#000003';
let v = 0.3 + u * 0.02 + (curl > 0.6 ? (band ? 0.15 : 0.12) : curl < 0.25 ? (band ? -0.13 : -0.1) : 0) + (fine > 0.86 ? 0.08 : 0);
if (band) v += 0.24 + (yy === 20 ? 0.14 : 0) + (yy === 21 ? 0.06 : 0) - (yy === 26 ? 0.2 : 0);
else if (k === '#000002') v += 0.08;
else if (k === '#000005') v += 0.2;
else v -= 0.16;
if (isTab(k)) {
const nb = [M.g(x - 1, y), M.g(x + 1, y), M.g(x, y - 1), M.g(x, y + 1)];
if (nb.includes('#000001')) v = 0.08;
else if (!nb[0] || !nb[1] || !nb[2]) v += 0.12;
}
let c = smuggler_q(R.fur, v * lit(x, y), x, y, 0.5);
if (u < -11 && k !== '#000001') c = mix(c, C.rim, 0.22); // the moon on the far side
return c;
});
smuggler_map(L, cx - 2 + s, 9 + oy, [
'.c.C.',
'c.k.C',
'.cKC.',
'.c.C.',
], { c: R.sack[4], C: R.sack[6], k: R.sack[3], K: R.sack[2] });
smuggler_map(L, cx - 13 + s, 11 + oy, [
'.......c..',
'....cbbc..',
'...cbbbdd.',
'..dddd....',
], { b: C.snow, c: C.snow2, d: smuggler_R.moon[6] });
smuggler_map(L, cx + 3 + s, 11 + oy, ['cd'], { c: C.snow2, d: smuggler_R.moon[6] });
}
function smuggler_lantern(L, G, b, sway, fk, flk, lp) {
const R = smuggler_R, C = smuggler_C, cx = G.cx;
const fx = lp ? lp.fx : cx + 34, fy = lp ? lp.fy : 33 - b, wick = lp ? lp.wick : 1;
const lx = fx - 1 + sway; // the body swings, the bail stays in the fist
const dim = wick < 1, Br = (i) => R.brass[Math.max(0, i - (wick === 0 ? 3 : dim ? 1 : 0))], Ir = (i) => R.iron[Math.max(0, i - (wick === 0 ? 2 : 0))];
L.p(fx - 5, fy - 5, Ir(7)).p(fx - 6, fy - 4, Ir(5)).p(fx + 6, fy - 5, Ir(6)).p(fx + 7, fy - 4, Ir(4));
L.line(fx - 6, fy - 3, lx - 3, fy + 2, Ir(6)).line(fx + 7, fy - 3, lx + 3, fy + 2, Ir(5));
L.rect(lx - 1, fy + 2, 3, 1, Br(5)).rect(lx - 3, fy + 3, 7, 1, Br(7)).rect(lx - 3, fy + 4, 7, 1, Br(4));
const gy = fy + 5, flick = [0, 1, 0, 0, 1, 0, 2, 0][fk % 8];
const gl = wick === 0 ? ['#1c140f', '#2a1d14', '#3a2616'] : wick < 1 ? [C.glassD, '#c0702e', '#d88a3a'] : wick > 1 ? [C.glass2, C.glass, C.fl1] : [C.glassD, C.glass2, C.glass];
for (let y = gy; y < gy + 7; y++) for (let x = lx - 3; x <= lx + 3; x++) {
const e = Math.abs(x - lx), edge = e === 3 || y === gy + 6;
L.p(x, y, edge ? (x < lx ? gl[0] : gl[1]) : gl[2]);
}
if (wick === 0) {
L.p(lx, gy + 4, C.fl3).p(lx, gy + 5, '#5a6ab0').p(lx - 2, gy + 1, smuggler_R.moon[6]);
} else if (wick < 1) {
L.p(lx, gy + 3, C.fl2).p(lx, gy + 4, C.fl1).p(lx - 1, gy + 4, C.fl2).p(lx + 1, gy + 4, C.fl2).p(lx, gy + 5, C.fl3);
} else {
L.p(lx, gy + 2, C.fl1).p(lx, gy + 3, C.fl0).p(lx, gy + 4, C.fl0).p(lx - 1, gy + 4, C.fl1).p(lx + 1, gy + 4, C.fl1).p(lx, gy + 5, C.fl2);
if (wick > 1) L.p(lx, gy + 1, C.fl0).p(lx, gy + 2, C.fl0).p(lx - 1, gy + 3, C.fl1).p(lx + 1, gy + 3, C.fl1).p(lx, gy, C.fl1);
else {
if (flick !== 1) L.p(lx, gy + 1, C.fl1);
if (flick === 2) L.p(lx + 1, gy + 1, C.fl2).p(lx, gy + 1, C.fl0);
}
}
for (let y = gy; y < gy + 7; y++) { L.p(lx - 2, y, Ir(4)); L.p(lx + 2, y, Ir(5)); }
L.rect(lx - 3, gy + 2, 7, 1, mix(gl[1], Ir(4), 0.5));
L.rect(lx - 4, gy + 7, 9, 1, Br(6)).rect(lx - 4, gy + 8, 9, 2, Br(4)).rect(lx - 3, gy + 10, 7, 1, Br(2));
L.p(lx + 3, gy + 8, Br(7)).p(lx - 4, gy + 8, Br(3));
if (wick === 0) return;
const gcx = lx + 0.5, gcy = gy + 3.5, big = wick > 1 ? 3 : wick < 1 ? -2 : 0;
for (let y = gy - 6 - Math.max(0, big); y < gy + 14 + Math.max(0, big); y++) for (let x = lx - 8 - Math.max(0, big); x <= lx + 8 + Math.max(0, big); x++) {
const d = Math.hypot(x + 0.5 - gcx, (y + 0.5 - gcy) * 0.9);
const r0 = 6.2 + flk * 0.8 + big, r1 = 8.5 + flk + big;
if (d < 4.2 || d > r1) continue;
if (x >= lx - 4 && x <= lx + 4 && y >= gy - 3 && y < gy + 11) continue;
const c = L.g(x, y); if (!c) continue;
if (d < r0 || dith(x, y)) L.d[y * L.w + x] = mix(c, '#ffb24c', (d < r0 ? 0.22 : 0.12) * (wick > 1 ? 1.6 : 1));
}
}
function smuggler_puff(L, G, b, turn, ph, ox = 0, oy = 0) {
const C = smuggler_C, cx = G.cx + ox;
const F = turn ? smuggler_FACE.turn : smuggler_FACE.rest;
const dir = -1, x0 = cx + F.mouth[0] - 1, y0 = smuggler_HY + F.mouth[1] - b + oy;
const dx = Math.round(ph * 8) * dir, dy = -Math.round(ph * 5);
const pts = ph < 0.2 ? [[0, 0], [1, 0], [1, -1]] : ph < 0.55 ? [[0, 0], [1, 0], [2, 0], [1, -1], [2, -1], [3, -1], [2, -2]] : [[1, 0], [3, 0], [2, -1], [4, -1], [3, -2], [1, -2]];
const k = ph < 0.55 ? 0.6 : 0.6 - (ph - 0.55) * 1.1;
for (const [px, py] of pts) {
const x = x0 + dx + px * dir, y = y0 + dy + py, c = L.g(x, y);
if (c) L.p(x, y, mix(c, C.breath, k * (px === 0 || py === -2 ? 0.7 : 1)));
}
}
function smuggler_floor(W, H, G) {
const R = smuggler_R, L = Layer(W, H);
const lamp = (x, y) => smuggler_lamp(x, y, G.LX, G.LY, 62);
const xl = (y) => G.gapX0 + 22 + (y - 104) * 0.7, xr = (y) => G.gapX1 - 8 + (y - 104) * 1.5;
const inMoon = (x, y) => y >= 104 && x >= xl(y) && x < xr(y);
for (let y = 104; y < H; y++) for (let x = 0; x < W; x++) {
const v = 0.2 + smuggler_hash(x >> 1, y, 71) * 0.05 + (y - 104) * 0.004;
let c = smuggler_q(R.wood, v * (0.6 + lamp(x, y) * 0.9), x, y, 0.5);
if (inMoon(x, y)) {
const e = Math.min(x - xl(y), xr(y) - x), soft = e < 2 ? (dith(x, y) ? 0.5 : 0.2) : 1;
c = mix(c, '#505662', (0.3 - (y - 104) * 0.008) * soft);
}
L.p(x, y, c);
}
const rs = rnd(91);
for (let i = 0; i < W / 3; i++) {
const x = Math.floor(rs() * W), y = 107 + Math.floor(rs() * 12), y2 = y + (rs() < 0.5 ? 0 : 1);
const pale = (c) => mix(c, '#5c6270', 0.45); // straw in the moonlight: greyed, not blue
L.p(x, y, inMoon(x, y) ? pale(R.hay[4]) : R.hay[3]).p(x + 1, y2, inMoon(x + 1, y2) ? pale(R.hay[3]) : R.hay[2]);
}
return L;
}
function smuggler_legs(L, G, dx, stride) {
const R = smuggler_R, cx = G.cx + dx, H = L.h;
const sw = stride === 1 ? 2 : stride === 2 ? -2 : 0;
for (let y = 104; y < 113; y++) for (let x = cx - 20 - (y - 104) * 0.3 + (y > 108 ? sw : 0); x < cx + 26 + (y - 104) * 0.2 + (y > 108 ? sw : 0); x++) L.p(x, y, smuggler_q(R.coat, 0.2 - (y - 104) * 0.008, x, y, 0.5));
const boots = stride === 0 ? [[cx - 13, 113], [cx + 6, 113]] : stride === 1 ? [[cx - 17, 114], [cx + 9, 112]] : [[cx - 9, 112], [cx + 3, 114]];
for (const [bx, by] of boots) for (let y = by; y < H; y++) for (let x = bx; x < bx + 10; x++) L.p(x, y, smuggler_q(R.coat, x - bx > 6 ? 0.22 : 0.12, x, y));
}
function smuggler_counter(W, H, G) {
const R = smuggler_R, C = smuggler_C, cx = G.cx, L = Layer(W, H);
const lamp = (x, y) => smuggler_lamp(x, y, G.LX, G.LY, 62);
const lit = (ramp, v, x, y, d = 0.4) => smuggler_q(ramp, v * (0.4 + lamp(x, y) * 1.25), x, y, d);
for (const bcx of [cx - 50, cx + 76]) {
const sd = G.LX > bcx ? 1 : -1, moonSide = bcx < G.LX;
for (let y = 103; y < H; y++) {
const ty = (y + 0.5 - 113) / 12, hw = 11 + 2.6 * (1 - ty * ty);
for (let x = Math.floor(bcx - hw); x < Math.ceil(bcx + hw); x++) {
const nx = Math.max(-0.999, Math.min(0.999, (x + 0.5 - bcx) / hw)), nz = Math.sqrt(1 - nx * nx);
const diff = Math.max(0, nx * sd * 0.62 + nz * 0.78);
const st = Math.floor((Math.asin(nx) / Math.PI + 0.5) * 10), st2 = Math.floor((Math.asin(Math.min(0.999, (x + 1.5 - bcx) / hw)) / Math.PI + 0.5) * 10);
let v = 0.12 + 0.62 * Math.pow(diff, 1.4);
if (st !== st2) v -= 0.09; // the seam between two staves
else if (smuggler_hash(st, y >> 2, 81) < 0.2) v -= 0.04;
const bl = 0.66 + lamp(x, y) * 1.1;
let c = smuggler_q(R.wood, v * bl, x, y, 0.4);
for (const h0 of [107, 115]) {
const hy = h0 + Math.round(1.4 * nz);
if (y === hy) c = smuggler_q(R.iron, (0.24 + 0.62 * diff) * bl, x, y, 0.3);
else if (y === hy + 1) c = smuggler_q(R.iron, (0.12 + 0.3 * diff) * bl, x, y, 0.3);
else if (y === hy + 2) c = smuggler_q(R.wood, v * bl * 0.55, x, y, 0.3);
}
if (y < 106) c = mix(c, '#0c0807', (106 - y) * 0.22); // the plank's shadow over its top
if (moonSide && nx < -0.62) c = mix(c, R.moon[7], Math.min(0.5, (-nx - 0.62) * 1.3));
else if (!moonSide && nx > 0.8) c = mix(c, R.moon[4], 0.25);
L.p(x, y, c);
}
}
for (const h0 of [107, 115]) { const rx = Math.round(bcx + sd * 5); L.p(rx, h0 + 1, R.iron[8]); }
}
const wav = (x) => Math.round(1.1 * Math.sin(x * 0.11) + 0.8 * Math.sin(x * 0.037 + 1));
for (let x = 0; x < W; x++) {
const bot = 104 + wav(x);
for (let y = 96; y <= bot + 1; y++) {
let v;
if (y === 96) v = 0.6; else if (y === 97) v = 0.54; else if (y === 98) v = 0.48; else if (y === 99) v = 0.88; else if (y === 100) v = 0.58;
else v = 0.46 - (y - 101) * 0.03;
const g = smuggler_hash(Math.floor((x + y * 13) / 9), y, 73);
if (y <= 98 && g < 0.15) v -= 0.1;
if (y === 99 && smuggler_hash(x >> 2, 9, 76) < 0.15) v -= 0.2; // dents in the edge
if (y > 100 && g < 0.2) v -= 0.06; else if (y > 100 && g > 0.85) v += 0.05;
if (y > 100 && smuggler_hash(Math.floor(x / 3), 0, 74) < 0.08) v -= 0.07; // adze marks
if (y >= bot) v = 0.12 + smuggler_hash(x, y, 75) * 0.1; // bark
L.p(x, y, lit(R.wood, v, x, y, 0.5));
}
}
for (const kx of [cx - 31, cx + 23, cx + 97, cx - 104]) {
if (kx < 2 || kx > W - 3) continue;
L.ell(kx, 103, 2.4, 1.5, lit(R.wood, 0.2, kx, 103, 0)).p(kx, 103, lit(R.wood, 0.08, kx, 103, 0)).p(kx - 2, 102, lit(R.wood, 0.5, kx, 103, 0));
}
const ck = cx + 50;
for (let x = ck; x < ck + 22; x++) L.p(x, 102 + (x > ck + 11 ? 1 : 0), R.wood[1]);
for (const nx of [cx - 46, cx - 56, cx + 70, cx + 84]) L.p(nx, 97, R.iron[6]).p(nx, 98, R.iron[2]);
smuggler_sackBooks(L, G, lit);
smuggler_tilePile(L, G, lit);
smuggler_coins(L, G, lit);
return L;
}
function smuggler_sackBooks(L, G, lit) {
const R = smuggler_R, cx = G.cx, sx = cx + 42;
const M = Layer(L.w, L.h);
M.poly([[sx + 3, 84], [sx + 9, 80], [sx + 21, 79], [sx + 29, 82], [sx + 33, 89], [sx + 32, 96], [sx + 3, 96], [sx + 1, 90]], '#000001');
smuggler_fillMask(L, M, (x, y) => {
const nx = (x + 0.5 - (sx + 17)) / 16, ny = (y + 0.5 - 88) / 9;
let v = 0.56 - nx * 0.12 - ny * 0.26 + ((x + y) % 3 === 0 ? -0.07 : 0) + ((x * 3 + y) % 5 === 0 ? 0.04 : 0);
if (nx * nx + ny * ny > 0.85) v -= 0.1;
return lit(R.sack, v, x, y, 0.4);
});
L.line(sx + 13, 81, sx + 16, 89, smuggler_q(R.sack, 0.2, 0, 0)).line(sx + 23, 81, sx + 26, 88, smuggler_q(R.sack, 0.18, 0, 0));
L.line(sx + 14, 81, sx + 17, 88, lit(R.sack, 0.7, sx + 14, 84));
L.ell(sx + 3.5, 89.5, 2.2, 4.6, R.sack[0]);
for (let y = 85; y < 95; y++) L.p(sx + 6, y, lit(R.sack, (y & 1) ? 0.6 : 0.4, sx + 6, y, 0));
L.p(sx + 7, 86, R.cop[4]).p(sx + 7, 87, R.cop[3]).p(sx + 8, 88, R.cop[3]).p(sx + 8, 89, R.cop[2]);
L.rect(sx - 13, 93, 14, 3, lit(R.bkG, 0.5, sx - 6, 93)).rect(sx - 13, 93, 14, 1, lit(R.bkG, 0.86, sx - 6, 93)).rect(sx - 12, 94, 12, 1, lit(R.paper, 0.75, sx - 6, 94)).rect(sx - 13, 95, 14, 1, lit(R.bkG, 0.3, sx - 6, 95));
L.poly([[sx - 10, 92], [sx + 0, 87], [sx + 2, 89], [sx - 9, 94]], lit(R.bkR, 0.56, sx - 4, 90));
L.line(sx - 9, 92, sx + 0, 87, lit(R.bkR, 0.92, sx - 4, 90));
L.line(sx - 8, 93, sx + 1, 89, lit(R.paper, 0.7, sx - 4, 90));
L.p(sx - 5, 90, lit(R.gilt, 0.8, sx - 5, 90)).p(sx - 4, 90, lit(R.gilt, 0.8, sx - 5, 90));
L.rect(sx + 1, 83, 6, 9, lit(R.bkB, 0.5, sx + 3, 86)).rect(sx + 1, 83, 6, 1, lit(R.bkB, 0.9, sx + 3, 86)).rect(sx + 6, 84, 1, 8, lit(R.bkB, 0.28, sx + 3, 86)).rect(sx + 2, 85, 4, 1, lit(R.gilt, 0.7, sx + 3, 86));
L.p(sx + 1, 84, lit(R.bkB, 0.7, sx + 3, 86));
}
function smuggler_tilePile(L, G, lit) {
const R = smuggler_R, C = smuggler_C, cx = G.cx;
const dk = '#1a1210';
const dim = (c, x, y, t = 0) => mix(c, dk, Math.min(0.7, t + (1 - smuggler_lamp(x, y, G.LX, G.LY, 62)) * 0.45));
const flat = (x, y, col) => {
L.rect(x, y, 7, 1, dim(C.tile, x, y, 0.05)).rect(x, y + 1, 7, 1, dim(C.tile2, x, y, 0.05)).rect(x, y + 2, 7, 1, dim(col, x, y, 0.2));
L.p(x + 6, y + 2, dim(col, x, y, 0.4));
};
const stand = (x, y, col, ch) => {
L.rect(x, y, 7, 8, dim(col, x, y, 0.45));
L.rect(x + 1, y + 1, 5, 6, dim(C.tile, x, y, 0.08)).rect(x + 1, y + 6, 5, 1, dim(C.tile2, x, y, 0.08)).rect(x + 5, y + 1, 1, 5, dim(C.tile2, x, y, 0.15));
const g = GLYPH[ch]; g.forEach((row, j) => [...row].forEach((bit, i) => { if (bit === '1' && j < 5) L.p(x + 2 + i - (row.length > 3 ? 1 : 0), y + 1 + j, C.tileInk); }));
};
const tx = cx - 9;
flat(tx, 93, C.pow[0]); flat(tx + 7, 93, C.pow[2]);
flat(tx + 3, 90, C.pow[4]);
stand(tx + 11, 85, C.pow[1], 'X');
}
function smuggler_coins(L, G, lit) {
const R = smuggler_R, cx = G.cx;
const coin = (x, y, ramp) => { L.rect(x, y, 4, 1, ramp[6]).rect(x, y + 1, 4, 1, ramp[3]).p(x + 3, y, ramp[4]); };
const x = cx + 14;
coin(x, 94, R.silver); coin(x, 92, R.silver); coin(x + 1, 90, R.silver);
coin(x + 6, 94, R.cop); coin(x - 6, 94, R.silver);
}
const smuggler_DW = smuggler_R.wood.map((c, i) => mix(c, smuggler_R.moon[Math.min(12, i + 1)], 0.2));
function smuggler_leaf(Wl, H, right, Wfull) {
const R = smuggler_R, C = smuggler_C, DW = smuggler_DW, L = Layer(Wl, H + 2);
const rh = Math.max(6, Math.min(13, Math.round(H * 0.06)));                  // the track's header
const fw = Math.max(4, Math.min(9, Math.round(Math.min(Wfull, H) * 0.045))); // the frame boards
const pw = Math.max(5, Math.min(13, Math.round(Wl / 6)));                    // the planks
const yb = rh, ybot = H - fw - 3, ym = Math.round(yb + (ybot - yb) * 0.46);
const X = (u) => right ? Wl - 1 - u : u; // from the outer edge to screen x
const P = (x, y, c) => L.p(x, y + 1, c);
const light = (x, y) => 1.16 - 0.34 * (y / H) - 0.14 * ((right ? Wfull - Wl + x : x) / Wfull);
const cold = new Map(DW.map((c) => [c, mix(c, R.moon[8], 0.22)])); // the edges that catch the moon go cold
const q = (v, x, y) => {
const c = smuggler_q(DW, Math.max(0, Math.min(1, v * light(x, y))), x, y, 0.5);
return v > 0.8 ? cold.get(c) : c;
};
const bw = fw;
const braces = [[yb + fw, ym], [ym + fw, ybot]].map(([y0, y1]) => {
const ax = X(fw + bw / 2), ay = y1 - bw / 2, bx = X(Wl - fw - bw / 2), by = y0 + bw / 2;
const len = Math.hypot(bx - ax, by - ay), mx = (ax + bx) / 2, my = (ay + by) / 2;
const n = (x, y) => ((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / len;
return { y0, y1, n, upS: Math.sign(n(mx, my - 6)) };
});
const rails = [yb, ym, ybot];
const railY = new Int16Array(H + 2).fill(-1), shY = new Int8Array(H + 2), braceY = new Array(H + 2).fill(null);
for (let y = 0; y < H; y++) {
for (const r of rails) { if (y >= r && y < r + fw) railY[y + 1] = r; if (y === r + fw) shY[y + 1] = 2; else if (y === r + fw + 1 && !shY[y + 1]) shY[y + 1] = 1; }
for (const B of braces) if (y >= B.y0 && y < B.y1) braceY[y + 1] = B;
}
const PL = [];
for (let i = 0; i * pw < Wl + pw * 5; i++) PL.push({ tone: (smuggler_hash(i, 3, right ? 401 : 402) - 0.5) * 0.16, g1: 2 + Math.floor(smuggler_hash(i, 4, 403) * (pw - 3)), g2: 2 + Math.floor(smuggler_hash(i, 5, 403) * (pw - 3)) });
const colStile = new Int8Array(Wl), colLx = new Int16Array(Wl), colPl = new Array(Wl);
for (let x = 0; x < Wl; x++) {
const u = right ? Wl - 1 - x : x;
colStile[x] = u < fw || u >= Wl - fw ? 1 : 0;
colLx[x] = (x - fw + pw * 4) % pw;
colPl[x] = PL[Math.floor((x - fw + pw * 4) / pw) % PL.length];
}
const D = L.d;
for (let y = -1; y <= H; y++) {
const row = (y + 1) * Wl;
if (y < rh) {
for (let x = 0; x < Wl; x++) D[row + x] = q(0.3 + (y <= 0 ? 0.1 : 0) - (y === rh - 1 ? 0.16 : 0) + (smuggler_hash(x >> 3, 1, 409) < 0.2 ? -0.05 : 0), x, y);
continue;
}
const rail = railY[y + 1], B = braceY[y + 1], sh = shY[y + 1];
for (let x = 0; x < Wl; x++) {
let v;
const gr = smuggler_hash(x, y >> 2, 404);
if (colStile[x]) {
const sxL = x < fw ? x : x - (Wl - fw); // from the stile's left
v = 0.58 + (sxL === 0 ? 0.26 : sxL === 1 ? 0.1 : sxL === fw - 1 ? -0.34 : 0) + (gr < 0.1 ? -0.06 : 0);
if (rail >= 0 && y === rail && sxL > 0 && sxL < fw - 1) v += 0.06; // the rail's end grain butting the stile
} else if (rail >= 0) {
const j = y - rail;
v = 0.6 + (j === 0 ? 0.28 : j === 1 ? 0.1 : j === fw - 1 ? -0.36 : 0) + (smuggler_hash(x >> 2, rail, 405) < 0.15 ? -0.06 : 0) + (gr < 0.08 ? -0.05 : 0);
} else {
const bn = B ? B.n(x + 0.5, y + 0.5) : 99;
if (Math.abs(bn) < bw / 2) {
const up = Math.sign(bn) === B.upS, e = bw / 2 - Math.abs(bn);
v = 0.56 + (e < 1 ? (up ? 0.3 : -0.32) : e < 2 && up ? 0.08 : 0) + (gr < 0.1 ? -0.05 : 0);
} else {
const lx = colLx[x], pl = colPl[x];
v = 0.5 + pl.tone;
if (lx === 0) v = 0.1; else if (lx === 1) v += 0.16; else if (lx === pw - 1) v -= 0.07;
else if ((lx === pl.g1 || lx === pl.g2) && smuggler_hash(x, y >> 3, 406) < 0.55) v -= 0.08;
if (sh === 2) v -= 0.22; else if (sh === 1) v -= 0.1;
if (B && Math.sign(bn) !== B.upS && Math.abs(bn) < bw / 2 + 1.6) v -= 0.16;
if (x === fw) v -= 0.14; else if (x === fw + 1) v -= 0.06;
}
}
D[row + x] = q(v, x, y);
}
}
const rk = rnd(right ? 631 : 632);
for (let i = 0; i < 3 + Math.floor(Wl * H / 4000); i++) {
const x = Math.floor(fw + 2 + rk() * (Wl - 2 * fw - 4)), y = Math.floor(yb + fw + 2 + rk() * (ybot - yb - fw - 4));
if (rails.some((r) => y >= r - 2 && y < r + fw + 2)) continue;
P(x, y, q(0.12, x, y)); P(x + 1, y, q(0.2, x, y)); P(x, y - 1, q(0.34, x, y)); P(x, y + 1, q(0.62, x, y)); P(x - 1, y, q(0.3, x, y));
}
for (let x = 0; x < Wl; x++) {
P(x, rh - 3, smuggler_q(R.iron, 0.86, x, 0)); P(x, rh - 2, smuggler_q(R.iron, 0.52, x, 0)); P(x, rh - 1, smuggler_q(R.iron, 0.14, x, 0));
if ((x + (right ? Wfull - Wl : 0)) % 20 === 9) { P(x, rh - 2, R.iron[8]); P(x, rh - 1, R.iron[1]); }
}
const sh = Math.max(3, Math.round(fw * 0.4)); // a strap's width
for (const f of [0.2, 0.8]) {
const hx = Math.round(Wl * f), wr = Math.max(2, Math.round(rh * 0.42)), wy = rh - 3 - wr;
for (let y = wy - wr - 1; y <= rh - 3; y++) for (let x = hx - wr - 1; x <= hx + wr + 1; x++) {
const dx = x + 0.5 - hx, dy = y + 0.5 - wy, d = Math.hypot(dx, dy);
if (d > wr + 0.4 || y < -1) continue;
P(x, y, d < 1.2 ? R.iron[8] : d < 2 ? R.iron[2] : d > wr - 0.8 ? smuggler_q(R.iron, 0.78 - (dx + dy) / wr * 0.3, x, y) : smuggler_q(R.iron, 0.46 - (dx + dy) / wr * 0.16, x, y));
}
P(hx - 1, wy - wr - 1, C.snow2); P(hx, wy - wr - 1, C.snow); P(hx + 1, wy - wr, C.snow2);
const s0 = hx - Math.floor(sh / 2), y1 = yb + fw + Math.round(fw * 1.4);
for (let y = wy; y < y1; y++) for (let i = 0; i < sh; i++) P(s0 + i, y, smuggler_q(R.iron, i === 0 ? 0.76 : i === sh - 1 ? 0.16 : 0.42, s0 + i, y));
for (let i = 0; i < sh; i++) P(s0 + i, y1, smuggler_q(R.iron, 0.1, 0, 0));
for (const by of [yb + Math.round(fw / 2), y1 - Math.round(fw * 0.7)]) { P(hx, by, R.iron[8]); P(hx, by + 1, R.iron[1]); }
}
for (const r of rails) for (let x = fw + 2; x < Wl - fw - 1; x += pw) {
const nx = x + Math.floor(pw / 2) - 1;
if (nx >= Wl - fw) continue;
for (const ny of [r + 1, r + fw - 3]) { P(nx, ny, smuggler_q(R.iron, 0.7, nx, ny)); P(nx, ny + 1, smuggler_q(R.iron, 0.12, nx, ny)); }
}
for (let y = rh; y < H; y++) {
if (right) P(0, y, mix(q(0.9, 0, y), R.moon[9], 0.2));
else P(Wl - 1, y, '#2a170c');
}
{
const hx = right ? fw + 3 : Wl - fw - 5, h0 = ym - Math.round(fw * 2.4), h1 = ym - 3;
for (let y = h0; y <= h1; y++) { P(hx, y, smuggler_q(R.iron, 0.7, hx, y)); P(hx + 1, y, smuggler_q(R.iron, 0.32, hx, y)); P(hx + 2, y, q(0.18, hx + 2, y)); }
for (const y of [h0 - 1, h1 + 1]) { P(hx - 1, y, R.iron[7]); P(hx, y, R.iron[6]); P(hx + 1, y, R.iron[4]); P(hx + 2, y, R.iron[2]); P(hx + 3, y, q(0.14, hx + 3, y)); }
}
if (right) {
const kx = Math.round(fw * 2.6), ky = ym + Math.round(fw / 2) - 1;
smuggler_map(L, kx - 2, ky - 2 + 1, ['abbbc', 'a...c', 'a...c', 'dddde'], { a: R.iron[7], b: R.iron[6], c: R.iron[3], d: R.iron[4], e: R.iron[2] });
}
for (let i = 0; i < 2; i++) {
const x = Math.floor(fw + 4 + rk() * (Wl - 2 * fw - 8)), y = Math.floor(ym + fw + 4 + rk() * Math.max(1, ybot - ym - fw - 10));
smuggler_map(L, x - 1, y - 1 + 1, ['.ab.', 'acda', '.ba.'], { a: DW[1], b: '#3a1a0c', c: '#f0b050', d: '#b8622a' });
}
for (const r of [ym, ybot]) for (let x = 0; x < Wl; x++) {
const gx = (right ? Wfull - Wl : 0) + x, n = Math.sin(gx * 0.41 + r) + Math.sin(gx * 0.13 + r * 0.7) * 0.8 + smuggler_hash(gx, r, 408) * 0.6;
if (n > 0.2) { P(x, r, n > 0.7 ? C.snow : C.snow2); P(x, r + 1, R.moon[8]); if (n > 1.2) P(x, r - 1, n > 1.5 ? C.snow : C.snow2); }
}
for (let x = 0; x < Wl; x++) {
const gx = (right ? Wfull - Wl : 0) + x, hd = 3 + Math.round(1.2 + Math.sin(gx * 0.07) * 1.4 + Math.sin(gx * 0.23 + 1) * 0.8 + H * 0.01);
for (let y = H - hd; y <= H; y++) P(x, y, y === H - hd ? C.snow : y === H - hd + 1 ? '#c8d4e4' : smuggler_q(R.moon, 0.82 - (y - H + hd) * 0.05, x, y, 0.6));
}
return { w: Wl, h: H + 2, d: L.d, ym, fw, yb, rh };
}
function door_smuggler(W, H, p) {
p = Math.max(0, Math.min(1, p));
const LW = Math.ceil(W / 2), RW = W - LW;
const A = smuggler_memo(`doorL|${W}|${H}`, () => smuggler_leaf(LW, H, 0, W));
const B = smuggler_memo(`doorR|${W}|${H}`, () => smuggler_leaf(RW, H, 1, W));
const out = Layer(W, H);
if (p >= 1) return out;
const g = p <= 0.2 ? 0 : 1 - Math.pow((1 - p) / 0.8, 2);
const bounce = p < 0.2 && p > 0.12 ? Math.round(3 * Math.sin(Math.PI * (0.2 - p) / 0.08)) : 0;
const jd = p < 0.15 && p >= 0.08 ? 1 : 0;
const offL = Math.round(g * LW) + Math.ceil(bounce / 2), offR = Math.round(g * RW) + Math.floor(bounce / 2);
const d = out.d;
const blit = (S, x0) => {
const xa = Math.max(0, x0), xb = Math.min(W, x0 + S.w);
if (xa >= xb) return;
for (let y = 0; y < H; y++) {
const sr = (y + 1 - jd) * S.w - x0, dr = y * W;
for (let x = xa; x < xb; x++) d[dr + x] = S.d[sr + x];
}
};
blit(A, -offL);
blit(B, LW + offR);
if (offL === 0 && offR === 0) for (let y = A.yb + 1; y < H - 4; y++) {
const w = smuggler_hash(1, (y - jd) >> 1, 407);
if (w > 0.55) d[y * W + LW - 1] = w > 0.86 ? '#b8622a' : '#6a3214';
}
{
const fw = A.fw, px = LW - offL - fw - Math.round(fw * 0.6), py = A.ym + Math.round(fw / 2) - 1 + jd;
const lift = p <= 0.03 ? 0 : p >= 0.08 ? 1 : (p - 0.03) / 0.05, ang = -1.25 * lift;
const len = fw * 2 + Math.round(fw * 1.6) + 2;
const ex = px + Math.cos(ang) * len, ey = py + Math.sin(ang) * len;
const I = smuggler_R.iron;
out.line(px, py + 2, ex, ey + 2, I[1]);
out.line(px, py + 1, ex, ey + 1, I[4]);
out.line(px, py, ex, ey, I[7]);
out.rect(px - 1, py - 1, 3, 3, I[5]).p(px - 1, py - 1, I[8]).p(px, py, I[1]).p(px + 1, py + 1, I[2]);
}
if (p > 0.02 && p < 0.24) {
const k = (0.24 - p) / 0.22, rs = rnd(733), n = 10 + Math.round(H / 12), big = W > 160 ? 2 : 1;
for (let i = 0; i < n; i++) {
const y0 = A.rh + rs() * (H * 0.85), side = rs() < 0.5 ? -1 : 1, vx = side * (3 + rs() * (W * 0.06)), vy = -2 + rs() * 6;
const x = Math.round(LW + vx * k), y = Math.round(y0 + vy * k + 18 * k * k);
const col = rs() < 0.5 ? smuggler_C.snow : smuggler_C.snow2;
if (k < 0.9 || rs() < 0.6) out.rect(x, y, big, big, col);
}
for (let i = 0; i < n; i++) {
const x = Math.round(rs() * W), y = Math.round(A.rh + (H * 0.5) * k * (0.4 + rs()));
if (x >= LW - offL - 1 && x < LW + offR + 1) continue; // nothing falls in the gap
out.p(x, y, rs() < 0.5 ? smuggler_C.snow : smuggler_C.snow2);
}
}
return out;
}
function smuggler_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
const smuggler_kq = (ramp, v, x, y, d = 0) => smuggler_q(ramp, Math.max(0, Math.min(1, v)), x, y, d);
function smuggler_kWall() {
const R = smuggler_R, N = 48, pitch = 8;
return smuggler_kp(N, N, (x, y) => {
const k = Math.floor(y / pitch), p = y % pitch;
if (p === 0) return smuggler_kq(R.chink, 0.62 + (smuggler_hash(x >> 1, y, 501) > 0.7 ? 0.14 : 0), x, y);
const n = (p - 4) / 3.5;
let v = 0.5 - 0.2 * n * n - 0.08 * n;
const g = smuggler_hash(Math.floor((x + k * 13) / 7) % 7, k * 8 + p, 502);
if (g < 0.16) v -= 0.06; else if (g > 0.9) v += 0.04;
const jx = (k * 19 + 7) % N, cx0 = (k * 29 + 20) % N;
if (x === jx) v = 0.14; else if (x === (jx + 1) % N) v += 0.08;
if (p === 4 && ((x - cx0 + N) % N) < 9) v -= 0.12; // a check split along the log
return smuggler_kq(R.log, v * 0.66, x, y);
});
}
function smuggler_kTrim() {
const R = smuggler_R, w = 48, h = 10;
return smuggler_kp(w, h, (x, y) => {
const lash = x >= 30 && x < 35;
if (y <= 5) {
if (lash && y >= 1) { const t = (x + y) % 3; return smuggler_kq(R.sack, y === 5 ? 0.2 : t === 0 ? 0.36 : t === 1 ? 0.66 : 0.52, x, y, 0); }
let v = y === 0 ? 0.76 : y === 1 ? 0.58 : y === 5 ? 0.16 : 0.44;
if (y > 1 && y < 5 && smuggler_hash(x >> 2, y, 511) < 0.2) v -= 0.08;
if (y === 3 && (x === 8 || x === 20)) return R.iron[6];
if (y === 4 && (x === 8 || x === 20)) return R.iron[1];
return smuggler_kq(R.wood, v, x, y);
}
const len = Math.floor(smuggler_hash(x, 0, 512) * 5) - (lash ? 2 : 0);
if (y - 6 >= len) return null;
if (y === 6 && lash) return smuggler_kq(R.sack, 0.24, x, y, 0);
return smuggler_kq(R.hay, 0.5 - (y - 6) * 0.07 + (smuggler_hash(x, 1, 513) > 0.6 ? 0.1 : 0), x, y, 0);
});
}
function smuggler_kShelf() {
const R = smuggler_R, w = 32, h = 12;
return smuggler_kp(w, h, (x, y) => {
if (y === 11) return dith(x, y) ? smuggler_R.log[0] : null;
if (y === 10) return smuggler_R.log[0];
let v = y === 0 ? 0.86 : y === 1 ? 0.64 : y === 2 ? 0.58 : y === 3 ? 0.74 : y === 9 ? 0.16 : 0.42 - (y - 4) * 0.02;
const g = smuggler_hash(Math.floor((x + y * 5) / 6), y, 521);
if (y > 3 && y < 9) { if (g < 0.18) v -= 0.07; else if (g > 0.88) v += 0.05; }
if (y === 3 && smuggler_hash(x >> 2, 3, 522) < 0.15) v -= 0.18; // dents in the front edge
if ((x === 5 || x === 21) && y === 6) return R.iron[6];
if ((x === 5 || x === 21) && y === 7) return R.iron[1];
if (x === 13 && y >= 5 && y <= 6) v = 0.16; // a knot
return smuggler_kq(R.wood, v, x, y);
});
}
function smuggler_kSlot(on) {
const R = smuggler_R, N = 28, b = 5, lift = on ? 0.18 : 0;
return smuggler_kp(N, N, (x, y) => {
if (x === 0 || y === 0 || x === N - 1 || y === N - 1) return on ? '#3a2410' : '#0a0706';
const inX = x > b && x < N - 1 - b, inY = y > b && y < N - 1 - b;
if (inX && inY) {
const ix = x - b - 1, iy = y - b - 1, jx = N - 2 - b - x, jy = N - 2 - b - y;
let v = 0.19 + ((y - 8) % 6 === 0 ? -0.06 : 0);
if (ix === 0 || iy === 0) v = 0.07; else if (jx === 0 || jy === 0) v = 0.12;
let c = smuggler_kq(R.wood, v + (on ? 0.03 : 0), x, y);
if (on && (ix === 1 || iy === 1) && jx > 0 && jy > 0) c = mix(c, '#c07030', 0.3);
return c;
}
const side = x <= b || x >= N - 1 - b;
let v;
if (side) {
const i = x <= b ? x - 1 : x - (N - 1 - b);
v = 0.5 + (i === 0 ? 0.22 : i === b - 1 ? -0.26 : 0) + (smuggler_hash(x, y >> 3, 531) < 0.2 ? -0.06 : 0);
if (y === 1) v += 0.16;
if (y === N - 2) v -= 0.2;
} else {
const j = y <= b ? y - 1 : y - (N - 1 - b);
v = 0.52 + (j === 0 ? 0.24 : j === b - 1 ? -0.28 : 0) + (smuggler_hash(x >> 3, y, 532) < 0.2 ? -0.06 : 0);
}
let c = smuggler_kq(on ? R.wood : R.wood, (v + lift) * (on ? 1 : 0.86), x, y);
const nail = (x === 3 || x === N - 4) && (y === 3 || y === N - 4);
if (nail) return on ? R.brass[7] : R.iron[6];
if (on) {
const cxn = x <= 5 || x >= N - 6, cyn = y <= 5 || y >= N - 6;
if (cxn && cyn) {
const ex = x <= 5 ? x : N - 1 - x, ey = y <= 5 ? y : N - 1 - y;
if (ex + ey <= 7) c = smuggler_kq(R.brass, 0.72 + (ex === 1 || ey === 1 ? 0.2 : 0) - (ex + ey === 7 ? 0.36 : 0), x, y, 0);
if (ex === 3 && ey === 3) c = R.brass[8];
}
}
return c;
});
}
function smuggler_kTag() {
const R = smuggler_R, w = 16, h = 12;
const pap = ['#e8dcbe', '#d6c8a2', '#c8b890', '#a89670', '#7f6f52'];
return smuggler_kp(w, h, (x, y) => {
const clip = Math.max(0, 2 - y, y - (h - 3)); // the clipped corners at the left end
if (x < clip) return null;
const ex = 3, ey = 6, d = Math.hypot(x + 0.5 - ex, y + 0.5 - ey);
if (x === 0) return y === 6 ? R.sack[6] : y === 7 ? R.sack[4] : null;
if (x === clip) return pap[3];
if (d < 1) return R.sack[7];
if (d < 1.6) return x < ex ? R.sack[4] : pap[3];
if (d < 2.2) return pap[2];
if (y === 0) return pap[0];
if (y === h - 1) return pap[4];
if (x === w - 1) return pap[3];
if (y === 1) return pap[0];
return (x * 7 + y * 3) % 11 === 0 ? pap[2] : pap[1];
});
}
function smuggler_kCase() {
const R = smuggler_R, N = 48;
return smuggler_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey), top = y < N / 2;
if (e === 0) return '#0a0706';
if (e <= 2) return smuggler_kq(R.iron, (e === 1 ? 0.6 : 0.36) + (y <= 2 || x <= 2 ? 0.14 : 0) - (y >= N - 3 ? 0.12 : 0), x, y);
if (ex <= 9 && ey <= 9 && ex + ey <= 12) {
if ((ex === 5 && ey === 4) || (ex === 4 && ey === 7) || (ex === 7 && ey === 4)) return R.iron[8];
if (ex + ey === 12 || ex === 9 || ey === 9) return R.iron[1];
return smuggler_kq(R.iron, 0.5 + (ex + ey < 7 ? 0.08 : 0), x, y);
}
if (e <= 6) {
const along = ex < ey ? y : x;
let v = 0.56 + (e === 3 ? 0.18 : e === 6 ? -0.2 : 0) + (smuggler_hash(along >> 2, e, 541) < 0.2 ? -0.06 : 0);
if (along % 16 === 0 && e > 3) v = 0.2;
return smuggler_kq(R.wood, v, x, y);
}
if (top && ey < ex && ey <= 13) { if (ey === 13) return '#120708'; return smuggler_kq(R.scarf, 0.14 + (ey - 7) * 0.02 + ((x + y) % 4 === 0 ? 0.03 : 0), x, y); }
if (ex <= 9 && ex < ey) return smuggler_kq(R.scarf, ex === 9 ? 0.1 : 0.16, x, y);
if (!top && ey === 7) return '#120708';
return smuggler_kq(R.scarf, 0.28 + ((x + y) % 4 === 0 ? 0.06 : 0), x, y);
});
}
function smuggler_kPanel() {
const R = smuggler_R, N = 48;
return smuggler_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
const along = ex === e ? y : x;
if (e === 0) return '#0b080b';
const bx = x < N / 2 ? 9 : N - 10, by = 9, bd = Math.hypot(x - bx, y - by);
if (y < N / 2 && bd < 2.3) {
if ((x === bx - 1 || x === bx + 1) && y === by) return R.wood[2];
return smuggler_kq(R.wood, bd < 1 ? 0.66 : 0.52 - (x - bx + y - by) * 0.08, x, y, 0);
}
if (e === 1) return smuggler_kq(R.coat, 0.46, x, y);
if (e <= 4) return smuggler_kq(R.lin, e === 2 ? 0.8 : e === 3 ? 0.62 : 0.42, x, y);
if (e === 5) return '#0d0a0e';
if (e === 7 && along % 4 < 2) return smuggler_kq(R.lin, 0.5, x, y, 0);
if (e === 8 && along % 4 === 1) return '#0d0a0e';
return smuggler_kq(R.coat, 0.3 + ((x * 2 + y) % 5 === 0 ? 0.03 : 0), x, y, 0);
});
}
function smuggler_kTab(on) {
const R = smuggler_R, w = 24, h = 17;
const lit = ['#3a2410', '#d8b47a', '#b8905c', '#ab8452', '#6a4a28'], dk = ['#0a0706', R.wood[7], R.wood[5], R.wood[4], R.wood[2]];
const P = on ? lit : dk;
return smuggler_kp(w, h, (x, y) => {
const corner = (x === 0 || x === w - 1) && (y === 0 || y === h - 1);
if (corner) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return P[0];
if ((x === 3 || x === w - 4) && (y === 4 || y === h - 5)) return on ? R.brass[7] : R.iron[6];
if ((x === 3 || x === w - 4) && (y === 5 || y === h - 4)) return P[4];
if (y === 1) return P[1];
if (y === h - 2) return P[4];
return smuggler_hash(Math.floor((x + y * 7) / 5), y, 551) < 0.2 ? P[3] : P[2];
});
}
function smuggler_kBtn() {
const R = smuggler_R, w = 24, h = 18;
return smuggler_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return '#24180a';
if ((x === 3 || x === w - 4) && (y === 3 || y === h - 7)) return R.brass[8];
if ((x === 3 || x === w - 4) && (y === 4 || y === h - 6)) return R.brass[3];
if (y >= h - 4) return y === h - 4 ? R.brass[4] : R.brass[2]; // the lip: the plate's thickness
if (y === 1) return R.brass[8];
if (x === 1) return R.brass[7];
if (x === w - 2) return R.brass[5];
return y < 6 ? R.brass[7] : R.brass[6];
});
}
function kit_smuggler() {
return smuggler_memo('kit', () => ({
wall: { L: smuggler_kWall(), cut: 0 },
trim: { L: smuggler_kTrim(), cut: 0 },
shelf: { L: smuggler_kShelf(), cut: 0 },
slot: { L: smuggler_kSlot(0), cut: 8 },
slotOn: { L: smuggler_kSlot(1), cut: 8 },
tag: { L: smuggler_kTag(), cut: [3, 3, 3, 6] },
case: { L: smuggler_kCase(), cut: 14 },
panel: { L: smuggler_kPanel(), cut: 14 },
tab: { L: smuggler_kTab(0), cut: 6 },
tabOn: { L: smuggler_kTab(1), cut: 6 },
btn: { L: smuggler_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#eadfc8', dim: '#a89a82', title: '#e8b860', price: '#2a1a10', tab: '#dccdb0', tabOn: '#1c1008', btn: '#2a1808', accent: '#ffab42' },
}));
}
function home_smuggler(W, H, where) {
return where === 'game' ? home_smuggler_game(W, H) : home_smuggler_menu(W, H);
}
const home_smuggler_M = Math;
const home_smuggler_cl = (v, a, b) => v < a ? a : v > b ? b : v;
function home_smuggler_layer(w, h) {
const L = Layer(w, h), d = L.d;
L.p = (x, y, c) => { if (x < 0 || y < 0 || !c) return L; x = x | 0; y = y | 0; if (x < w && y < h) d[y * w + x] = c; return L; };
return L;
}
const home_smuggler_mixC = new Map();
function home_smuggler_mix(a, b, t) {
t = ((t * 100 + 0.5) | 0) / 100;
const k = a + b + t;
let c = home_smuggler_mixC.get(k);
if (!c) { if (home_smuggler_mixC.size > 20000) home_smuggler_mixC.clear(); c = mix(a, b, t); home_smuggler_mixC.set(k, c); }
return c;
}
function home_smuggler_geom(W, H) {
const cl = home_smuggler_cl, r = home_smuggler_M.round;
const floorH = cl(r(H * 0.15), 12, 42), FY = H - floorH;      // the foot of the wall
const LOFT = home_smuggler_M.max(16, FY - home_smuggler_M.max(52, r(H * 0.44)));     // the loft's floor (the door's lintel under it)
const TB = H >= 200 ? 9 : H >= 140 ? 7 : 5;                    // the near tie beam across the top
const WP = home_smuggler_M.max(TB + 4, r(LOFT * 0.34));                   // the wall plate: the roof's underside above it
const np = W >= 400 ? 10 : W >= 180 ? 6 : 4;                  // the near posts
const dW = cl(r(W * 0.115), 26, 56);
const dX0 = np - 3, dX1 = dX0 + dW, leafX = dX1 - r(dW * (W < 200 ? 0.28 : 0.36)), dTop = LOFT + 8;
const stallY = FY - cl(r((FY - LOFT) * 0.36), 22, 44);
const LX = W - np - (W >= 400 ? 15 : W >= 280 ? 7 : 11), // (on laptops it hangs near the post, to show beside the cards)
LY = stallY - cl(r((FY - LOFT) * 0.17), 12, 22);
const hox = LX - 48, hoy = stallY - 70;                         // the horse sprite's offset (see home_smuggler_horse)
const sX0 = hox + 2;                                            // the stall's left post
const ladX = sX0 - 17;
const crX0 = W - np - (W >= 200 ? 40 : 28);                     // the crates
const winX = dX1 + 8, winY = WP + 5;                            // the gable window
return { W, H, FY, LOFT, WP, TB, np, dW, dX0, dX1, leafX, dTop, stallY, LX, LY, hox, hoy, sX0, ladX, crX0, winX, winY,
hasWin: LOFT - WP >= 30 && winX + 12 < W * 0.4, hasLad: ladX > dX1 + 40, hasFork: dX1 + 44 < sX0 - 34,
hasScy: W >= 300 && FY - LOFT >= 70, hasRope: W >= 300 && FY - LOFT >= 70 };
}
function home_smuggler_menu(W, H) {
const q = smuggler_q;
const G = home_smuggler_geom(W, H);
const B = home_smuggler_layer(W, H);                 // the barn without the horse and the lantern
const occ = new Uint8Array(W * H);     // cells standing in front of the horse
const WM = new Float32Array(W * H);
{ const M = home_smuggler_M; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - G.LX, dy = (y + 0.5 - G.LY) * 1.1; WM[y * W + x] = M.exp(-M.sqrt(dx * dx + dy * dy) / 72); } }
G.wm = (x, y) => { x = x | 0; y = y | 0; return (x >= 0 && y >= 0 && x < W && y < H) ? WM[y * W + x] : smuggler_lamp(x, y, G.LX, G.LY, 72); };
const lit = (ramp, v, x, y, amb = 0.4, d = 0.4) => { const l = amb + G.wm(x, y) * 1.5; return q(ramp, v * (l > 1.35 ? 1.35 : l), x, y, d); };
home_smuggler_roof(B, G, lit);
home_smuggler_wall(B, G, lit);
if (G.hasWin) home_smuggler_window(B, G, lit);
home_smuggler_bales(B, G, lit);
home_smuggler_loftBeam(B, G, lit);
if (G.hasScy) home_smuggler_scythe(B, G, lit);
if (G.hasRope) home_smuggler_rope(B, G, lit);
home_smuggler_door(B, G, lit);
home_smuggler_stall(B, G, lit);
if (G.hasLad) home_smuggler_ladder(B, G, lit);
home_smuggler_floor(B, G, lit);
home_smuggler_sacks(B, G, lit);
if (G.hasFork) home_smuggler_fork(B, G, lit);
home_smuggler_crates(B, G, lit, occ);
if (G.hasWin) home_smuggler_beam(B, G);
home_smuggler_moonWash(B, G);
home_smuggler_halo(B, G);
home_smuggler_horseShadow(B, G, occ);
home_smuggler_near(B, G, occ);
const horse = (ear, dip) => smuggler_memo(`hs-horse|${W}|${H}|${ear}|${dip}`, () => home_smuggler_horse(G, ear, dip));
const base = home_smuggler_layer(W, H);
for (let i = 0; i < B.d.length; i++) base.d[i] = B.d[i];
for (const [i, c] of horse(0, 0)) if (!occ[i]) base.d[i] = c;
const under = home_smuggler_layer(W, H); // what the lantern hangs in front of
for (let i = 0; i < base.d.length; i++) under.d[i] = base.d[i];
home_smuggler_lantern(base, under, G, 0, 0, 0, 0);
const box = home_smuggler_horseBox(G);
return {
base,
fx(t) {
const O = home_smuggler_layer(W, H);
home_smuggler_doorSnow(O, G, t);
if (G.hasWin) home_smuggler_motes(O, base, G, t);
home_smuggler_patrol(O, base, G, t);
const he = ((t % 7300) + 7300) % 7300, ear = (he >= 1200 && he < 1550) || (he >= 1900 && he < 2150) ? 1 : 0;
const hd = ((t % 9700) + 9700) % 9700, dip = hd >= 5200 && hd < 6900 ? 1 : 0;
const hb = ((t % 6100) + 6100) % 6100, puff = hb >= 4000 && hb < 5200 ? (hb - 4000) / 1200 : -1;
if (ear || dip || puff >= 0) {
for (const i of box) if (!occ[i]) O.d[i] = B.d[i];
for (const [i, c] of horse(ear, dip)) if (!occ[i]) O.d[i] = c;
if (puff >= 0) home_smuggler_horsePuff(O, base, G, puff, dip);
}
const sway = home_smuggler_M.round(home_smuggler_M.sin(2 * home_smuggler_M.PI * t / 3100) * 1.4);
const fk = home_smuggler_M.floor(t / 120), flk = [0, 1, 0, 0, 1, 1, 0, 1, 0][fk % 9];
home_smuggler_lantern(O, under, G, sway, fk, flk, 1);
return O;
},
};
}
function home_smuggler_roof(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, WP, TB } = G;
const bandOf = new Int16Array(WP + 1), posIn = new Int16Array(WP + 1), hOf = [];
let y = WP - 1, k = 0, h = 4;
while (y >= 0) { const hh = home_smuggler_M.round(h); for (let j = 0; j < hh && y >= 0; j++, y--) { bandOf[y] = k; posIn[y] = hh - 1 - j; } hOf.push(hh); k++; h = home_smuggler_M.min(9, h + 0.7); }
const rp = home_smuggler_M.max(40, home_smuggler_M.round(W / 8)), pur = home_smuggler_M.round(TB + (WP - TB) * 0.45);
for (let y = 0; y < WP; y++) {
const b = bandOf[y], p = posIn[y], bh = hOf[b], rw = 4 + home_smuggler_M.round((WP - y) / home_smuggler_M.max(1, WP) * 3);
for (let x = 0; x < W; x++) {
const rx = ((x + 17) % rp + rp) % rp;
let v;
if (y >= pur - 2 && y <= pur + 2) v = y === pur - 2 ? 0.56 : y === pur + 2 ? 0.1 : 0.36 + (hs(x >> 3, y, 600) < 0.2 ? -0.05 : 0); // the purlin
else if (rx < rw) {
const toLamp = x < G.LX ? rw - 1 - rx : rx;
v = toLamp === 0 ? 0.62 : toLamp === 1 ? 0.42 : toLamp === rw - 1 ? 0.1 : 0.32;
} else {
v = p === 0 ? 0.08 : p === bh - 1 ? 0.28 : 0.2 + (hs(home_smuggler_M.floor((x + b * 17) / 7), b, 601) - 0.5) * 0.07;
if (rx === rw || rx === rw + 1) v -= 0.07;
if (y === pur + 3 || y === pur + 4) v -= 0.06;
if (p === 0 && hs(x >> 2, b, 602) > 0.965) { L.p(x, y, R.moon[hs(x >> 2, b, 604) > 0.5 ? 2 : 1]); continue; } // a chink
}
L.p(x, y, lit(R.wood, v, x, y, 0.4, 0.5));
}
}
}
function home_smuggler_wall(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, WP, FY } = G, pitch = 7, rl = rnd(11);
const logs = [];
for (let k = 0; WP + k * pitch < FY + pitch; k++) logs.push({ ph: rl() * 40, c0: home_smuggler_M.floor(rl() * W), cl: 6 + home_smuggler_M.floor(rl() * 18), kx: home_smuggler_M.floor(rl() * W), jx: home_smuggler_M.floor(rl() * W) });
for (let y = WP; y < FY; y++) {
const k = home_smuggler_M.floor((y - WP) / pitch), p = (y - WP) % pitch, lg = logs[k];
for (let x = 0; x < W; x++) {
if (p === 0) { L.p(x, y, lit(R.chink, 0.5 + (hs(x >> 1, y, 5) > 0.75 ? 0.12 : 0), x, y, 0.4, 0.5)); continue; }
const n = (p - 3.5) / 2.5, face = y > G.LY ? -n : n * 0.7;
let v = 0.62 - 0.28 * n * n + 0.2 * face;
const g = hs(home_smuggler_M.floor((x + lg.ph) / 8), k * 7 + p, 3);
if (g < 0.16) v -= 0.08; else if (g > 0.9) v += 0.06;
if (p === 3 && x >= lg.c0 && x < lg.c0 + lg.cl) v -= 0.24;
if (home_smuggler_M.abs(x - lg.kx) <= 1 && p >= 2 && p <= 4) v -= x === lg.kx && p === 3 ? 0.32 : 0.12;
if (x === lg.jx) v = 0.16; else if (x === lg.jx + 1 || x === lg.jx + 2) v += 0.1;
L.p(x, y, lit(R.log, v, x, y, 0.38, 0.5));
}
}
for (let x = 0; x < W; x++) for (let y = WP - 2; y < WP + 2; y++) {
const j = y - WP + 2, g = hs(home_smuggler_M.floor(x / 6), y, 605);
L.p(x, y, lit(R.wood, (j === 0 ? 0.2 : j === 3 ? 0.12 : 0.4) + (g < 0.18 ? -0.06 : 0), x, y, 0.38));
}
}
function home_smuggler_window(L, G, lit) {
const R = smuggler_R, x0 = G.winX, y0 = G.winY, w = 10, h = 11;
for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) {
const edge = y === y0 - 1 || y === y0 + h || x === x0 - 1 || x === x0 + w;
if (edge) { L.p(x, y, lit(R.wood, y === y0 + h ? 0.62 : 0.34, x, y, 0.5)); continue; }
let c = smuggler_q(R.moon, 0.24 + (y - y0) * 0.022, x, y, 0.6);
if (x === x0 + 5 || y === y0 + 5) c = smuggler_q(R.wood, 0.2, x, y);
else if ((x - x0 + y - y0) < 2 || (x0 + w - 1 - x) + (y0 + h - 1 - y) < 2) c = R.moon[8];
L.p(x, y, c);
}
L.p(x0 + 2, y0 + 2, R.moon[10]).p(x0 + 8, y0 + 8, R.moon[9]).p(x0 + 3, y0 + 7, R.moon[7]);
for (let x = x0; x < x0 + w; x++) if (smuggler_hash(x, 3, 606) > 0.3) L.p(x, y0 + h - 1, R.moon[x & 1 ? 9 : 10]);
}
function home_smuggler_bales(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, LOFT, WP } = G, rb = rnd(7);
const maxRows = home_smuggler_M.max(1, home_smuggler_M.floor((LOFT - WP - 4) / 7));
const want = (x) => {
const s = x / W;
let n = s < 0.26 ? 3.6 - s * 3 : s > 0.7 ? 2.4 + (s - 0.7) * 10 : 1.3 + home_smuggler_M.sin(s * 13) * 0.45;
if (G.hasWin && x > G.winX - 14 && x < G.winX + 22) n = home_smuggler_M.min(n, home_smuggler_M.max(1, home_smuggler_M.floor((LOFT - G.winY - 16) / 7)));
if (G.hasLad && x > G.ladX - 6 && x < G.ladX + 16) n = 0;
return home_smuggler_M.min(maxRows, n);
};
const top = new Int16Array(W).fill(LOFT), list = [];
for (let r = 0; r < maxRows; r++) {
const cy = LOFT - 7 * (r + 1);
for (let bx = -home_smuggler_M.floor(rb() * 10) - (r & 1) * 8; bx < W;) {
const end = rb() < 0.22, bw = end ? 9 + home_smuggler_M.floor(rb() * 2) : 15 + home_smuggler_M.floor(rb() * 6), a = home_smuggler_M.max(0, bx + 2), b = home_smuggler_M.min(W - 1, bx + bw - 3);
const ok = want(bx + bw / 2) > r + (rb() < 0.25 ? 0.6 : 0) && top[a] === cy + 7 && top[b] === cy + 7;
if (ok) { list.push([bx, cy, bw, end]); for (let x = home_smuggler_M.max(0, bx); x < home_smuggler_M.min(W, bx + bw); x++) top[x] = cy; }
bx += bw;
}
}
const has = new Uint8Array(W * L.h);
for (const [bx, cy, bw] of list) for (let y = cy; y < cy + 7; y++) for (let x = home_smuggler_M.max(0, bx); x < home_smuggler_M.min(W, bx + bw); x++) has[y * W + x] = 1;
for (const [bx, cy, bw, end] of list) for (let y = cy; y < cy + 7; y++) for (let x = home_smuggler_M.max(0, bx); x < home_smuggler_M.min(W, bx + bw); x++) {
const j = y - cy, i = x - bx, covered = y > 0 && has[(y - 1) * W + x];
let v;
if (end) {
v = j === 0 ? (covered ? 0.46 : 0.7) : j === 6 ? 0.24 : 0.5 + (hs(x, y, 9) - 0.5) * 0.28;
if (i === 2 || i === bw - 4) v = j === 0 ? 0.5 : 0.26;
if (i === bw - 2) v -= 0.16;
} else {
v = j === 0 ? (covered ? 0.5 : 0.82) : j === 1 ? (covered ? 0.48 : 0.66) : j === 6 ? 0.26 : 0.56 - j * 0.02;
const s = hs(x, home_smuggler_M.floor(y / 2) + (x & 3), 7);
if (j > 1 && j < 6) v += s > 0.78 ? 0.1 : s < 0.2 ? -0.1 : 0;
if (i === 4 || i === bw - 6) v = j === 0 ? 0.46 : 0.22;
if (i === bw - 2) v -= 0.2;
}
if (i === bw - 1) v = 0.08;
L.p(x, y, lit(R.hay, v, x, y, 0.36));
}
for (let x = 0; x < W; x++) if (top[x] === LOFT && !(G.hasLad && x > G.ladX - 6 && x < G.ladX + 16)) {
const hh = home_smuggler_M.floor(hs(x >> 1, 1, 607) * 3);
for (let y = LOFT - hh; y < LOFT; y++) L.p(x, y, lit(R.hay, 0.4 + (y === LOFT - hh ? 0.12 : 0), x, y, 0.36));
}
}
function home_smuggler_loftBeam(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, LOFT } = G, by = LOFT;
for (let x = 0; x < W; x++) {
const g = hs(home_smuggler_M.floor(x / 7), 2, 608) < 0.18 ? -0.06 : 0;
L.p(x, by, lit(R.wood, 0.6, x, by)).p(x, by + 1, lit(R.wood, 0.44 + g, x, by + 1)).p(x, by + 2, lit(R.wood, 0.4 + g, x, by + 2))
.p(x, by + 3, lit(R.wood, 0.36 + g, x, by + 3)).p(x, by + 4, lit(R.wood, 0.14, x, by + 4));
if (G.hasLad && x > G.ladX - 6 && x < G.ladX + 16) continue;
if (hs(x, by, 6) > 0.6) for (let j = 0; j < 1 + home_smuggler_M.floor(hs(x, by, 7) * 4); j++) L.p(x, by + 5 + j, lit(R.hay, 0.5 - j * 0.06, x, by + 5 + j, 0.36, 0));
}
for (let x = 23; x < W; x += 61) L.p(x, by + 2, R.iron[6]).p(x, by + 3, R.iron[2]);
}
function home_smuggler_scythe(L, G, lit) {
const R = smuggler_R, sx = home_smuggler_M.round(G.W * 0.3), sy = G.LOFT + home_smuggler_M.round((G.FY - G.LOFT) * 0.3), len = 46;
for (let i = 0; i <= len; i++) {
const x = sx + i, y = home_smuggler_M.round(sy - home_smuggler_M.sin(i / len * home_smuggler_M.PI) * 2 - i * 0.04);
L.p(x, y, lit(R.wood, 0.5, x, y, 0.4, 0)).p(x, y + 1, lit(R.wood, 0.22, x, y, 0.4, 0)).p(x, y + 2, R.log[1]);
}
for (const gx of [sx + 14, sx + 32]) { const gy = home_smuggler_M.round(sy - home_smuggler_M.sin((gx - sx) / len * home_smuggler_M.PI) * 2 - (gx - sx) * 0.04); L.p(gx, gy - 1, lit(R.wood, 0.46, gx, gy, 0.4, 0)).p(gx, gy - 2, lit(R.wood, 0.3, gx, gy, 0.4, 0)); }
for (const px of [sx + 6, sx + 38]) L.p(px, sy - 3, lit(R.wood, 0.6, px, sy, 0.4, 0)).p(px + 1, sy - 3, lit(R.wood, 0.24, px, sy, 0.4, 0));
const bl = 34;
for (let i = 0; i <= bl; i++) {
const k = i / bl, x = sx - 2 + i, y = home_smuggler_M.round(sy + 3 + home_smuggler_M.sin(k * home_smuggler_M.PI * 0.9) * 7 - k * 2), th = home_smuggler_M.max(1, home_smuggler_M.round(3.4 * (1 - k)));
for (let j = 0; j < th; j++) L.p(x, y + j, j === 0 ? R.iron[3] : R.iron[2]);
L.p(x, y + th, k > 0.42 && k < 0.56 ? R.iron[6] : R.iron[4]);
}
L.line(sx - 2, sy + 1, sx - 2, sy + 3, R.iron[3]);
}
function home_smuggler_rope(L, G, lit) {
const R = smuggler_R, cx = home_smuggler_M.round(G.W * 0.64), cy = G.LOFT + home_smuggler_M.round((G.FY - G.LOFT) * 0.34), rx = 5.5, ry = 8;
for (let y = home_smuggler_M.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = home_smuggler_M.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = home_smuggler_M.sqrt(dx * dx + dy * dy);
if (d < 0.62 || d > 1.12) continue;
const t = (x + y * 2) % 4, v = (d > 1.0 ? 0.2 : d < 0.72 ? 0.24 : t === 0 ? 0.26 : 0.46) + (dy < 0 ? 0.08 : 0);
L.p(x, y, lit(R.sack, v, x, y, 0.42, 0));
}
L.p(cx, cy - ry - 2, lit(R.wood, 0.6, cx, cy, 0.42, 0)).p(cx + 1, cy - ry - 2, lit(R.wood, 0.3, cx, cy, 0.42, 0));
for (let j = 0; j < 7; j++) L.p(cx + 2 + (j > 3 ? 1 : 0), cy + ry + 1 + j, lit(R.sack, j & 1 ? 0.3 : 0.44, cx, cy, 0.42, 0));
}
function home_smuggler_door(L, G, lit) {
const R = smuggler_R, C = smuggler_C, hs = smuggler_hash, { dX0, dX1, leafX, dTop, FY, LOFT } = G;
home_smuggler_night(L, G);
const DW = smuggler_DW, fw = 3;
const rail = [dTop + 1, home_smuggler_M.round((dTop + FY) / 2) - 1, FY - 6];
for (let y = dTop; y < FY; y++) for (let x = leafX; x < dX1; x++) {
const i = x - leafX;
if (i < 2) { L.p(x, y, i === 0 ? R.moon[7] : R.moon[3]); continue; }
let v;
const rj = rail.find((r) => y >= r && y < r + fw);
if (rj !== undefined) v = y === rj ? 0.5 : y === rj + fw - 1 ? 0.16 : 0.36;
else {
const pl = (i - 2) % 6;
v = pl === 0 ? 0.1 : pl === 1 ? 0.38 : 0.3 + (hs(home_smuggler_M.floor((i - 2) / 6), 4, 609) - 0.5) * 0.08;
if (rail.some((r) => y === r + fw)) v -= 0.1;
}
L.p(x, y, smuggler_q(DW, v * 0.9, x, y, 0.4));
}
for (let pIdx = 0; pIdx < 2; pIdx++) {
const y0 = rail[pIdx] + fw, y1 = rail[pIdx + 1];
for (let k = 0; k < 3; k++) L.line(leafX + 3 + k, y1 - 1, dX1 - 4 + k, y0, smuggler_q(DW, k === 0 ? 0.48 : k === 2 ? 0.12 : 0.32, 0, 0));
}
for (let y = LOFT + 5; y < dTop; y++) for (let x = home_smuggler_M.max(0, dX0 - 2); x < dX1 + 5; x++) L.p(x, y, lit(R.wood, y === dTop - 1 ? 0.12 : y === LOFT + 5 ? 0.22 : 0.4, x, y));
for (let y = dTop; y < FY; y++) for (let x = dX1; x < dX1 + 5; x++) {
const i = x - dX1;
L.p(x, y, lit(R.wood, i === 0 ? 0.62 : i === 1 ? 0.44 : i === 4 ? 0.14 : 0.34 - (hs(x, y >> 2, 610) < 0.12 ? 0.06 : 0), x, y));
}
for (let x = home_smuggler_M.max(0, dX0 - 2); x < dX1 + 5; x++) { L.p(x, FY - 2, lit(R.wood, 0.5, x, FY - 2)); L.p(x, FY - 1, lit(R.wood, 0.22, x, FY - 1)); }
for (let x = home_smuggler_M.max(0, dX0); x < leafX + 3; x++) {
const hh = home_smuggler_M.round(1.2 + home_smuggler_M.sin(x * 0.5) * 0.8 + hs(x, 1, 611) * 1.2);
for (let j = 0; j < hh; j++) L.p(x, FY - 1 - j, j === hh - 1 ? C.snow2 : R.moon[7]);
}
}
function home_smuggler_night(L, G) {
const R = smuggler_R, { dX0, leafX, dTop, FY } = G;
const x0 = home_smuggler_M.max(0, dX0), x1 = leafX, y0 = dTop, y1 = FY - 2, span = x1 - x0;
const hz = y0 + home_smuggler_M.round((y1 - y0) * 0.62);
G.hzN = hz;
for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
let c;
if (y < hz) c = smuggler_q(R.moon, 0.06 + (y - y0) / (hz - y0) * 0.26, x, y, 0.7);
else c = smuggler_q(R.moon, 0.44 + (y - hz) / (y1 - hz) * 0.24 + home_smuggler_M.sin(x * 0.2 + (y - hz) * 0.45) * 0.03, x, y, 0.7);
L.p(x, y, c);
}
const rs = rnd(19);
for (let i = 0; i < span * (hz - y0) / 64; i++) { const x = x0 + home_smuggler_M.floor(rs() * span), y = y0 + 1 + home_smuggler_M.floor(rs() * (hz - y0 - 10)); L.p(x, y, rs() < 0.25 ? R.moon[11] : rs() < 0.5 ? R.moon[8] : R.moon[6]); }
const mx = x0 + home_smuggler_M.round(span * 0.6), my = y0 + home_smuggler_M.round((hz - y0) * 0.26);
for (let y = my - 10; y <= my + 10; y++) for (let x = mx - 10; x <= mx + 10; x++) {
if (x < x0 || x >= x1 || y < y0 || y >= hz) continue;
const d = home_smuggler_M.hypot(x + 0.5 - mx, y + 0.5 - my);
if (d <= 3.3) L.p(x, y, d < 1.9 && x <= mx ? R.moon[12] : R.moon[11]);
else if (d < 6.5 || (d < 10 && dith(x, y))) L.p(x, y, home_smuggler_mix(L.g(x, y), R.moon[6], d < 6.5 ? 0.32 : 0.18));
}
L.p(mx + 1, my - 1, R.moon[10]).p(mx, my + 1, R.moon[10]);
const rt = rnd(23);
for (let tx = x0 - 4; tx < x1 + 4;) {
const th = 8 + home_smuggler_M.floor(rt() * 11), tw = 3 + home_smuggler_M.floor(th * 0.33), base = hz + 1 + home_smuggler_M.floor(rt() * 2);
for (let j = 0; j < th; j++) {
const y = base - j, tier = j % 3, half = home_smuggler_M.max(0, home_smuggler_M.round((tw * (1 - j / th)) - tier * 0.6));
for (let x = tx - half; x <= tx + half; x++) { if (x < x0 || x >= x1 || y < y0) continue; L.p(x, y, x === tx - half && tier === 0 && j > 1 ? R.moon[4] : R.moon[1]); }
}
tx += 4 + home_smuggler_M.floor(rt() * 5);
}
const fy = (x) => home_smuggler_M.round(hz + (y1 - hz) * 0.5 - (x - x0) / home_smuggler_M.max(1, span) * 4);
for (let x = x0; x < x1; x++) {
const y = fy(x);
L.p(x, y - 3, R.moon[9]).p(x, y - 2, R.moon[2]).p(x, y + 1, R.moon[3]);
if ((x - x0) % 11 === 5) for (let j = -5; j < 4; j++) L.p(x, y + j, R.moon[j < -3 ? 9 : 2]);
}
const sx = x0 + home_smuggler_M.round(span * 0.22), sb = hz + home_smuggler_M.round((y1 - hz) * 0.32), st = sb - home_smuggler_M.min(26, home_smuggler_M.round((y1 - y0) * 0.22));
if (sx > G.np + 3) home_smuggler_cross(L, sx, st, sb);
for (let i = 0; i < 12; i++) {
const s = i / 11, x = home_smuggler_M.round(x0 + span * (0.36 + s * 0.46) + (i & 1 ? 2 : -1) * (1 - s * 0.5)), y = home_smuggler_M.round(y1 - 2 - s * (y1 - hz) * 0.42);
if (x < x0 || x >= x1 - 2) continue;
const near = s < 0.5;
L.p(x, y, R.moon[near ? 3 : 4]); if (near) L.p(x + 1, y, R.moon[4]);
if (near) L.p(x, y - 1, R.moon[9]).p(x + 1, y - 1, R.moon[9]);
}
}
function home_smuggler_stall(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, sX0, stallY, FY, LOFT } = G;
for (let y = LOFT + 5; y < stallY; y++) for (let x = sX0 + 1; x < home_smuggler_M.min(W, sX0 + 7); x++) { const c = L.g(x, y); if (c) L.p(x, y, home_smuggler_mix(c, '#07060a', (sX0 + 7 - x) * 0.1)); }
for (let y = stallY; y < FY; y++) for (let x = sX0; x < W; x++) {
const j = y - stallY, i = x - sX0;
const v = j === 0 ? 0.72 : j === 1 ? 0.52 : j === 2 ? 0.16 : (i % 6 === 0 ? 0.16 : 0.4 - (i % 6 === 5 ? 0.06 : 0) + (hs(i >> 3, y >> 3, 612) - 0.5) * 0.06);
L.p(x, y, lit(R.wood, v, x, y, 0.4));
}
const bx1 = home_smuggler_M.min(W - 2, sX0 + 40);
L.line(sX0 + 5, FY - 2, bx1, stallY + 4, lit(R.wood, 0.58, (sX0 + bx1) / 2, (stallY + FY) / 2, 0.4));
L.line(sX0 + 5, FY - 1, bx1, stallY + 5, lit(R.wood, 0.16, (sX0 + bx1) / 2, (stallY + FY) / 2, 0.4));
for (let y = LOFT + 5; y < FY; y++) for (let x = sX0 - 4; x < sX0 + 1; x++) {
const i = x - sX0 + 4;
L.p(x, y, lit(R.wood, i === 4 ? 0.66 : i === 3 ? 0.48 : i === 0 ? 0.12 : 0.32, x, y, 0.42));
}
for (let x = sX0 + 1; x < sX0 + 8; x++) L.p(x, stallY + 6, R.iron[x === sX0 + 1 ? 6 : 4]).p(x, stallY + 7, R.iron[1]);
L.p(sX0 + 2, stallY + 6, R.iron[7]);
const bx = sX0 - 2, by = stallY - 12;
L.p(bx, by, R.iron[6]);
for (let j = 1; j < 9; j++) L.p(bx - (j > 6 ? 1 : 0), by + j, lit(R.vest, 0.7, bx, by, 0.5, 0)).p(bx + 2, by + j + 1, lit(R.vest, 0.5, bx, by, 0.5, 0));
L.p(bx + 1, by + 9, R.iron[6]).p(bx + 1, by + 10, R.iron[3]);
}
function home_smuggler_ladder(L, G, lit) {
const R = smuggler_R, x0 = G.ladX, x1 = G.ladX + 9, top = G.LOFT - 9, FY = G.FY;
for (let y = top; y < FY; y++) {
const lean = home_smuggler_M.round((FY - y) / (FY - top) * 2);
for (const [x, v] of [[x0, 0.52], [x0 + 1, 0.24], [x1, 0.56], [x1 + 1, 0.22]]) L.p(x - lean, y, lit(R.wood, v, x, y, 0.4));
}
for (let y = top + 4; y < FY - 2; y += 7) {
const lean = home_smuggler_M.round((FY - y) / (FY - top) * 2);
for (let x = x0 + 2; x < x1; x++) { L.p(x - lean, y, lit(R.wood, 0.54, x, y, 0.4, 0)); L.p(x - lean, y + 1, lit(R.wood, 0.18, x, y, 0.4, 0)); }
}
}
function home_smuggler_floor(L, G, lit) {
const R = smuggler_R, hs = smuggler_hash, { W, H, FY, dX0, leafX } = G;
const xl = (y) => dX0 + 3 + (y - FY) * 0.7, xr = (y) => leafX + (y - FY) * 1.6;
G.inMoon = (x, y) => y >= FY && x >= xl(y) && x < xr(y);
const vx = W * 0.5, vy = FY - 110, pitch = 9;
const u = (x, y) => (vx + (x - vx) * (FY - vy) / (y - vy)) / pitch; // which board, at the wall
for (let y = FY; y < H; y++) {
const depth = (y - FY) / home_smuggler_M.max(1, H - FY);
for (let x = 0; x < W; x++) {
const b = home_smuggler_M.floor(u(x, y)), seam = b !== home_smuggler_M.floor(u(x + 1, y));
let v = 0.27 + (hs(b, 0, 70) - 0.5) * 0.06 + hs(x >> 1, y, 71) * 0.04 + depth * 0.05 - (seam ? 0.1 : 0);
if (!seam && home_smuggler_M.floor(u(x - 1, y)) !== b) v += 0.04; // the board's lit edge
if (y === FY) v = 0.1; else if (y === FY + 1) v -= 0.06;
if (((y - FY) + home_smuggler_M.floor(hs(b, 1, 72) * 20)) % 23 === 0 && hs(b, y, 73) > 0.3) v -= 0.08;
let c = lit(R.wood, v, x, y, 0.46, 0.5);
if (G.inMoon(x, y)) {
const e = home_smuggler_M.min(x - xl(y), xr(y) - x), soft = e < 2 ? (dith(x, y) ? 0.5 : 0.2) : 1;
c = home_smuggler_mix(c, seam ? '#3e4352' : '#5a6070', (0.34 - depth * 0.12) * soft);
}
L.p(x, y, c);
}
}
const rs = rnd(91);
for (let i = 0; i < W * (H - FY) / 30; i++) {
const x = home_smuggler_M.floor(rs() * W), y = FY + 2 + home_smuggler_M.floor(rs() * (H - FY - 2)), y2 = y + (rs() < 0.5 ? 0 : 1);
const pale = (c) => home_smuggler_mix(c, '#5c6270', 0.45);
L.p(x, y, G.inMoon(x, y) ? pale(R.hay[4]) : lit(R.hay, 0.42, x, y, 0.36, 0)).p(x + 1, y2, G.inMoon(x + 1, y2) ? pale(R.hay[3]) : lit(R.hay, 0.3, x, y, 0.36, 0));
}
const tx0 = leafX + 4, tx1 = G.crX0 - 12;
for (let i = 0; tx0 + i * 7 < tx1; i++) {
const x = tx0 + i * 7, y = FY + 4 + (i & 1 ? 3 : 0) + home_smuggler_M.round(i * 0.12), k = home_smuggler_M.max(0, 0.5 - i * 0.03);
if (k <= 0.05) break;
for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]) { const c = L.g(x + dx, y + dy); if (c) L.p(x + dx, y + dy, home_smuggler_mix(c, '#07060a', k * (dy ? 0.7 : 1))); }
const c2 = L.g(x + 1, y - 1); if (c2 && i < 5) L.p(x + 1, y - 1, home_smuggler_mix(c2, R.moon[8], 0.3 * k));
}
}
function home_smuggler_sack(L, x0, yb, w, h, s, lean, lit) {
const R = smuggler_R, M = home_smuggler_M, hs = smuggler_hash, cx = x0 + w / 2, top = yb - h;
for (let y = top; y < yb; y++) {
const t = (y - top) / h;
let hw = w / 2 * (0.42 + 0.58 * M.sin(M.min(1, t * 1.6 + 0.12) * M.PI / 2)) * (1 - M.max(0, t - 0.9) * 0.9);
hw += M.sin(t * 9 + s) * 0.5 + (hs(y, s, 620) - 0.5) * 0.5;
const ox = (1 - t) * lean * 1.5;
for (let x = M.floor(cx + ox - hw); x < M.ceil(cx + ox + hw); x++) {
const nx = (x + 0.5 - cx - ox) / M.max(1, hw);
let v = 0.52 - nx * 0.12 - nx * nx * 0.16 - M.max(0, t - 0.55) * 0.3 + (t < 0.25 ? 0.06 : 0);
if ((x + y * 2 + s) % 5 === 0) v -= 0.05;
if (hs(x >> 2, y >> 2, s + 630) < 0.15) v -= 0.06; // the lump of a book's corner
let c = lit(R.sack, v, x, y, 0.56);
if (nx < -0.6 && t < 0.7 && (nx < -0.85 || smuggler_bay(x, y) < 0.5)) c = home_smuggler_mix(c, R.moon[6], 0.2);
L.p(x, y, c);
}
}
const mx = M.round(cx + lean * 1.5), my = top;
for (const [dx, dy, v] of [[0, -1, 0.5], [0, -2, 0.56], [lean, -3, 0.6], [lean * 2, -3, 0.5], [lean * 3, -2, 0.42], [lean * 2, -2, 0.36], [-lean, -2, 0.4]]) L.p(mx + dx, my + dy, lit(R.sack, v, mx, my, 0.56, 0));
L.p(mx - 1, my, lit(R.paper, 0.5, mx, my, 0.5, 0)).p(mx, my, lit(R.paper, 0.62, mx, my, 0.5, 0)).p(mx + 1, my, lit(R.paper, 0.4, mx, my, 0.5, 0));
L.line(mx - 1, my + 3, M.round(x0 + w * 0.3), yb - 3, lit(R.sack, 0.22, x0, yb, 0.56, 0));
L.line(mx, my + 3, M.round(x0 + w * 0.34), yb - 4, lit(R.sack, 0.6, x0, yb, 0.56, 0));
}
function home_smuggler_sacks(L, G, lit) {
const R = smuggler_R, { dX1, FY, H } = G, sx = dX1 + 7, big = H >= 160 ? 1 : 0.8, r = home_smuggler_M.round;
home_smuggler_sack(L, sx + 12, FY + 4, r(16 * big), r(18 * big), 2, 1, lit);
home_smuggler_sack(L, sx, FY + 6, r(18 * big), r(21 * big), 1, -1, lit);
home_smuggler_sack(L, sx + 23, FY + 7, r(14 * big), r(14 * big), 3, 1, lit);
const bx = sx + 9, by = FY + 1;
L.rect(bx, by, 4, 2, lit(R.bkG, 0.5, bx, by, 0.5)).rect(bx, by, 4, 1, lit(R.bkG, 0.8, bx, by, 0.5)).p(bx + 3, by + 1, lit(R.paper, 0.6, bx, by, 0.5));
L.p(bx - 1, by, lit(R.sack, 0.14, bx, by, 0.5)).p(bx + 4, by + 1, lit(R.sack, 0.14, bx, by, 0.5));
}
function home_smuggler_fork(L, G, lit) {
const R = smuggler_R, x0 = G.dX1 + 34, y0 = G.FY + 3, len = home_smuggler_M.min(70, home_smuggler_M.round((G.FY - G.LOFT) * 0.66)), lean = home_smuggler_M.round(len * 0.1);
for (let j = 0; j <= len; j++) {
const x = home_smuggler_M.round(x0 + lean * j / len), y = y0 - j;
L.p(x, y, home_smuggler_mix(lit(R.wood, 0.62, x, y, 0.5, 0), R.moon[6], 0.12)).p(x + 1, y, lit(R.wood, 0.3, x, y, 0.5, 0));
}
const hx = x0 + lean, hy = y0 - len;
L.rect(hx - 4, hy, 10, 2, lit(R.wood, 0.36, hx, hy, 0.5, 0)).rect(hx - 4, hy, 10, 1, home_smuggler_mix(lit(R.wood, 0.64, hx, hy, 0.5, 0), R.moon[6], 0.1));
for (const [dx, bend] of [[-4, -1], [0, 0], [5, 1]]) for (let j = 1; j <= 11; j++) {
const x = hx + dx + home_smuggler_M.round(bend * j * j / 60), y = hy - j;
L.p(x, y, j === 11 ? lit(R.wood, 0.3, x, y, 0.5, 0) : home_smuggler_mix(lit(R.wood, 0.56, x, y, 0.5, 0), R.moon[6], 0.1));
}
}
function home_smuggler_horseShadow(L, G, occ) {
const W = G.W, cells = home_smuggler_horse(G, 0, 0), on = new Set(cells.map(([i]) => i)), f = 1.32, lx = G.LX, ly = G.LY - 2;
let x0 = W, x1 = 0, y0 = G.H, y1 = 0;
for (const [i] of cells) { const x = i % W, y = (i / W) | 0; x0 = home_smuggler_M.min(x0, x); x1 = home_smuggler_M.max(x1, x); y0 = home_smuggler_M.min(y0, y); y1 = home_smuggler_M.max(y1, y); }
for (let y = home_smuggler_M.floor(ly + (y0 - ly) * f) - 1; y < G.stallY; y++) for (let x = home_smuggler_M.floor(lx + (x0 - lx) * f) - 1; x <= x1; x++) {
if (x < 0 || y < 0 || x >= W || occ[y * W + x]) continue;
const sx = home_smuggler_M.round(lx + (x + 0.5 - lx) / f - 0.5), sy = home_smuggler_M.round(ly + (y + 0.5 - ly) / f - 0.5);
if (!on.has(sy * W + sx)) continue;
const c = L.g(x, y); if (c) L.d[y * W + x] = home_smuggler_mix(c, '#08060a', 0.5);
}
}
function home_smuggler_crates(L, G, lit, occ) {
const R = smuggler_R, C = smuggler_C, hs = smuggler_hash, { W, H, FY } = G;
const mark = (x, y) => { if (x >= 0 && y >= 0 && x < W && y < H) occ[y * W + x] = 1; };
const P = (x, y, c) => { L.p(x, y, c); mark(x, y); };
const crate = (x0, y0, w, h, tH, seed) => {
for (let y = y0; y < y0 + tH; y++) for (let x = x0 + 1; x < x0 + w - 1; x++) {
const j = y - y0;
P(x, y, lit(R.wood, j === 0 ? 0.64 : (x - x0) % 7 === 0 ? 0.4 : 0.8 - j * 0.04, x, y, 0.4, 0.3));
}
for (let y = y0 + tH; y < y0 + tH + h; y++) for (let x = x0; x < x0 + w; x++) {
const i = x - x0, j = y - y0 - tH;
let v;
if (j === 0) v = 0.86;
else if (i < 3 || i >= w - 3 || j < 3 || j >= h - 3) v = (i === 0 || j === 1) ? 0.66 : (i === w - 1 || j === h - 1) ? 0.12 : (i === 2 || i === w - 3 || j === 2 || j === h - 3) ? 0.36 : 0.52;
else { const sl = (j - 3) % 4; v = sl === 3 ? 0.1 : sl === 0 ? 0.48 : 0.38 + (hs(i >> 2, (j - 3) >> 2, seed) - 0.5) * 0.08; }
P(x, y, lit(R.wood, v, x, y, 0.4, 0.3));
}
for (const [nx, ny] of [[x0 + 1, y0 + tH + 2], [x0 + w - 2, y0 + tH + 2], [x0 + 1, y0 + tH + h - 2], [x0 + w - 2, y0 + tH + h - 2]]) P(nx, ny, R.iron[7]);
};
const x1 = W - G.np + 2, bw = x1 - G.crX0, bh = home_smuggler_cl(home_smuggler_M.round((FY - G.stallY) * 0.42), 12, 17);
const by = FY + 5 - bh - 3;
const sw = home_smuggler_M.round(bw * 0.66), sx = G.crX0 + 2, sh = home_smuggler_M.round(bh * 0.7), sy = by - sh;
crate(G.crX0, by, bw, bh, 3, 613);
crate(sx, sy, sw, sh, 0, 614);
const ramps = [R.bkR, R.bkG, R.bkO, R.bkB, R.bkP, R.bkK], rb = rnd(29);
for (let x = sx + 2; x < sx + sw - 2;) {
const w = 2 + (rb() < 0.35 ? 1 : 0), ramp = ramps[home_smuggler_M.floor(rb() * ramps.length)], top = sy - 2 - home_smuggler_M.floor(rb() * 3);
for (let i = 0; i < w && x + i < sx + sw - 2; i++) for (let y = top; y < sy + 1; y++) P(x + i, y, lit(ramp, y === top ? 0.95 : i === 0 ? 0.8 : 0.58, x + i, y, 0.45, 0));
if (rb() < 0.5) P(x, top + 2, lit(R.gilt, 0.8, x, top, 0.45, 0));
x += w;
}
const dim = (c) => home_smuggler_mix(c, '#1a1210', 0.32);
const tx = sx + sw - 8, ty = sy - 6;
for (let y = ty; y < ty + 6; y++) for (let x = tx; x < tx + 5; x++) P(x, y, dim(y === ty + 5 || x === tx + 4 ? C.tile2 : C.tile));
[[1, 1], [1, 2], [1, 3], [1, 4], [2, 1], [3, 2], [3, 3], [3, 4]].forEach(([i, j]) => { if (j < 5) P(tx + (i > 2 ? 3 : i), ty + j, C.tileInk); });
P(sx + 5, sy - 1, '#d9566e'); P(sx + 6, sy - 1, '#8e2c44'); P(sx + 5, sy - 2, '#f0a0b0');
const ox = G.crX0 - 12, oy = FY + 2;
const bk = [[R.bkG, 0], [R.bkR, 1], [R.bkO, 0], [R.bkB, -1]];
bk.forEach(([ramp, off], k) => {
const y = oy + k * 3 - 9;
for (let x = ox + off; x < ox + off + 12; x++) for (let j = 0; j < 3; j++) {
const i = x - ox - off;
P(x, y + j, i >= 10 ? lit(R.paper, j === 1 ? 0.6 : 0.4, x, y, 0.45, 0) : lit(ramp, j === 0 ? 0.86 : j === 2 ? 0.32 : 0.6, x, y, 0.45, 0));
}
});
for (let j = -9; j < 3; j++) P(ox + 5, oy + j, lit(R.sack, j === -9 ? 0.8 : 0.55, ox, oy, 0.45, 0));
P(ox + 4, oy - 10, lit(R.sack, 0.6, ox, oy, 0.45, 0)); P(ox + 6, oy - 10, lit(R.sack, 0.6, ox, oy, 0.45, 0));
}
function home_smuggler_beam(L, G) {
const R = smuggler_R, { W, winX, winY, LOFT } = G, y0 = winY + 12, y1 = LOFT + 1;
const hay = new Set(R.hay);
for (let y = y0; y < y1; y++) {
const s = (y - y0) / (y1 - y0), a = winX - 1 - s * 10, b = winX + 10 - s * 5;
for (let x = home_smuggler_M.floor(a); x < home_smuggler_M.ceil(b); x++) {
const c = L.g(x, y); if (!c) continue;
const e = home_smuggler_M.min(x + 0.5 - a, b - x - 0.5); if (e <= 0) continue;
const k = (hay.has(c) ? 0.3 : smuggler_bay(x, y) < 0.25 ? 0.12 : 0.04) * home_smuggler_M.min(1, e / 2.5) * (1 - s * 0.3);
L.d[y * W + x] = home_smuggler_mix(c, R.moon[8], k);
}
}
G.beam = { y0, y1, a: (y) => winX - 1 - (y - y0) / (y1 - y0) * 10, b: (y) => winX + 10 - (y - y0) / (y1 - y0) * 5 };
}
function home_smuggler_moonWash(L, G) {
const R = smuggler_R, { W, H, dX0, dX1, leafX, dTop, FY } = G, gx = (dX0 + leafX) / 2, gy = FY - 6;
const out = [];
for (let y = G.LOFT - 10; y < H; y++) for (let x = 0; x < home_smuggler_M.min(W, dX1 + 90); x++) {
if (x >= dX0 && x < dX1 && y >= dTop && y < FY - 2) continue;
if (G.inMoon(x, y)) continue;
const c = L.g(x, y); if (!c) continue;
const dx = (x + 0.5 - gx) * (x > dX1 ? 1.4 : 0.8), dy = (y + 0.5 - gy) * (y < gy ? 1.3 : 0.9);
const m = home_smuggler_M.exp(-home_smuggler_M.sqrt(dx * dx + dy * dy) / 46);
const up = L.g(x, y - 1) !== c && smuggler_hash(x, y, 93) < 0.6 ? 0.12 : 0;
let k = m * 0.3 + up * m;
if (k < 0.05) { if (k < 0.025 || !dith(x, y)) continue; k = 0.05; }
out.push([x, y, home_smuggler_mix(c, R.moon[7], home_smuggler_M.min(0.5, k))]);
}
for (const [x, y, c] of out) L.d[y * W + x] = c;
}
function home_smuggler_halo(L, G) {
const { W, LX, LY } = G;
for (let y = LY - 26; y < LY + 30; y++) for (let x = LX - 28; x < LX + 28; x++) {
const c = L.g(x, y); if (!c) continue;
const d = home_smuggler_M.hypot(x + 0.5 - LX, (y + 0.5 - LY) * 1.05);
if (d > 26 || d < 8) continue;
const k = 0.11 * (1 - (d - 8) / 18);
if (k < 0.03 || (smuggler_bay(x, y) > k * 9)) continue;
L.d[y * W + x] = home_smuggler_mix(c, '#ffb24c', home_smuggler_M.min(0.12, k + 0.02));
}
}
function home_smuggler_near(L, G, occ) {
const R = smuggler_R, hs = smuggler_hash, { W, H, np, TB } = G;
const dk = (v, x, y) => smuggler_q(R.wood, v * home_smuggler_M.min(1.1, 0.4 + G.wm(x, y) * 1.1), x, y, 0.4);
for (let y = 0; y < TB; y++) for (let x = 0; x < W; x++) {
const g = hs(home_smuggler_M.floor(x / 9), y, 615) < 0.16 ? -0.04 : 0, j = TB - 1 - y;
L.p(x, y, dk((j === 0 ? 0.12 : j === 1 ? 0.46 : j === 2 ? 0.3 : 0.2) + g, x, y));
}
for (const x0 of [0, W - np]) for (let x = x0; x < x0 + np; x++) L.p(x, TB, R.iron[2]).p(x, TB + 1, R.iron[1]);
const bl = home_smuggler_M.min(30, home_smuggler_M.round(H * 0.11)), bt = np >= 8 ? 5 : 4;
for (const s of [0, 1]) for (let k = 0; k < bt; k++) {
const ax = s ? W - np - 1 : np, ay = TB + bl - k, bx = s ? W - np - bl + k - 1 : np + bl - k, by = TB;
const v = k === bt - 1 ? (s ? 0.66 : 0.46) : k === 0 ? 0.1 : 0.26;
L.line(ax, ay, bx, by, dk(v, (ax + bx) / 2, (ay + by) / 2));
}
for (const s of [0, 1]) for (let y = TB; y < H; y++) for (let i = 0; i < np; i++) {
const x = s ? W - np + i : i, toMid = s ? i : np - 1 - i;
let v = toMid === 0 ? 0.2 : toMid === 1 ? (s ? 0.62 : 0.36) : toMid === 2 ? 0.26 : 0.18 - (toMid === np - 1 ? 0.06 : 0);
if (toMid > 2 && hs(x >> 1, home_smuggler_M.floor(y / 7), 616) < 0.14) v -= 0.05;
let c = dk(v, x, y);
if (!s && toMid <= 1 && y > G.dTop - 14) c = home_smuggler_mix(c, R.moon[toMid ? 7 : 3], toMid ? 0.42 : 0.3);
L.p(x, y, c);
occ[y * W + x] = 1;
}
for (const s of [0, 1]) { const x = s ? W - np + home_smuggler_M.floor(np / 2) : home_smuggler_M.floor(np / 2), y = home_smuggler_M.round(H * 0.55); L.p(x, y, dk(0.5, x, y)).p(x, y + 1, dk(0.06, x, y)); }
}
function home_smuggler_horse(G, ear, dip) {
const TW = 40, TH = 78, W = G.W;
const S = smuggler_horse(TW, TH, { stallX: 3, LX: 40 + G.hox - G.LX, LY: G.LY - G.hoy }, ear);
const out = [];
for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
const c = S.d[y * TW + x]; if (!c) continue;
const X = G.hox + TW - 1 - x, Y = G.hoy + y + dip;
if (Y >= G.stallY || X < 0 || X >= W || Y < 0) continue;
out.push([Y * W + X, c]);
}
return out;
}
function home_smuggler_horseBox(G) {
const out = [];
for (let y = G.hoy + 42; y < G.stallY; y++) for (let x = G.hox + 3; x < G.hox + 40; x++) if (x >= 0 && x < G.W && y >= 0) out.push(y * G.W + x);
return out;
}
function home_smuggler_horsePuff(O, base, G, ph, dip) {
const x0 = G.hox + 34, y0 = G.hoy + 66 + dip, dy = home_smuggler_M.round(ph * 3), dx = home_smuggler_M.round(ph * 4);
const pts = ph < 0.25 ? [[0, 0], [1, 0]] : ph < 0.6 ? [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2]] : [[0, 0], [2, 0], [1, 1], [3, 1], [2, 2]];
const k = ph < 0.6 ? 0.45 : 0.45 - (ph - 0.6);
for (const [px, py] of pts) {
const x = x0 + dx + px, y = y0 + dy + py;
if (y >= G.stallY || x >= G.LX - 13) continue; // clear of the lantern's box
const c = O.g(x, y) || base.g(x, y); if (c) O.p(x, y, home_smuggler_mix(c, smuggler_C.breath, home_smuggler_M.round(k * 20) / 20));
}
}
function home_smuggler_lantern(L, under, G, sway, fk, flk, fx) {
const R = smuggler_R, C = smuggler_C, W = G.W;
const px = G.LX, py = G.LOFT + 5, lx = G.LX + sway, cy = G.LY - 8; // the hook; the globe's centre line; the cap
if (fx) for (let y = py; y < cy + 26; y++) for (let x = G.LX - 13; x < G.LX + 14; x++) { const c = under.g(x, y); if (c) L.p(x, y, c); }
L.p(px, py, R.iron[7]).p(px + 1, py, R.iron[3]).p(px, py + 1, R.iron[5]);
const n = cy - 3 - (py + 2);
for (let j = 0; j <= n; j++) {
const y = py + 2 + j, x = home_smuggler_M.round(px + sway * j / home_smuggler_M.max(1, n));
if (j % 3 === 1) L.p(x - 1, y, R.iron[5]).p(x + 1, y, R.iron[3]); else L.p(x, y, R.iron[j % 3 ? 6 : 4]);
}
L.p(lx, cy - 3, R.iron[7]).line(lx - 1, cy - 2, lx - 3, cy + 1, R.iron[6]).line(lx + 1, cy - 2, lx + 3, cy + 1, R.iron[4]);
L.rect(lx - 1, cy + 1, 3, 1, R.brass[5]).rect(lx - 3, cy + 2, 7, 1, R.brass[7]).rect(lx - 3, cy + 3, 7, 1, R.brass[4]);
const gy = cy + 4, flick = [0, 1, 0, 0, 1, 0, 2, 0][fk % 8];
const gl = [C.glassD, C.glass2, C.glass];
for (let y = gy; y < gy + 7; y++) for (let x = lx - 3; x <= lx + 3; x++) {
const e = home_smuggler_M.abs(x - lx), edge = e === 3 || y === gy + 6;
L.p(x, y, edge ? (x < lx ? gl[1] : gl[0]) : gl[2]);
}
L.p(lx, gy + 2, C.fl1).p(lx, gy + 3, C.fl0).p(lx, gy + 4, C.fl0).p(lx - 1, gy + 4, C.fl1).p(lx + 1, gy + 4, C.fl1).p(lx, gy + 5, C.fl2);
if (flick !== 1) L.p(lx, gy + 1, C.fl1);
if (flick === 2) L.p(lx - 1, gy + 1, C.fl2).p(lx, gy + 1, C.fl0);
for (let y = gy; y < gy + 7; y++) { L.p(lx - 2, y, R.iron[5]); L.p(lx + 2, y, R.iron[4]); }
L.rect(lx - 3, gy + 2, 7, 1, home_smuggler_mix(gl[1], R.iron[4], 0.5));
L.rect(lx - 4, gy + 7, 9, 1, R.brass[6]).rect(lx - 4, gy + 8, 9, 2, R.brass[4]).rect(lx - 3, gy + 10, 7, 1, R.brass[2]);
L.p(lx - 3, gy + 8, R.brass[7]).p(lx + 4, gy + 8, R.brass[3]);
const gcx = lx + 0.5, gcy = gy + 3.5, r0 = 6.4 + flk * 0.8, r1 = 9 + flk;
for (let y = gy - 7; y < gy + 15; y++) for (let x = lx - 10; x <= lx + 10; x++) {
const d = home_smuggler_M.hypot(x + 0.5 - gcx, (y + 0.5 - gcy) * 0.9);
if (d < 4.2 || d > r1) continue;
if (x >= lx - 4 && x <= lx + 4 && y >= gy - 3 && y < gy + 11) continue;
const c = under.g(x, y); if (!c) continue;
if (L.g(x, y) !== c) continue; // the chain and the lantern stay as they are
if (d < r0 || dith(x, y)) L.d[y * W + x] = home_smuggler_mix(c, '#ffb24c', d < r0 ? 0.22 : 0.12);
}
}
function home_smuggler_doorSnow(O, G, t) {
const R = smuggler_R, C = smuggler_C, { dX0, dX1, leafX, dTop, FY, np } = G, w = dX1 - dX0 + 6, hh = FY - dTop;
const n = home_smuggler_M.round(w * hh / 60);
for (let k = 0; k < n; k++) {
const per = 5200 + (k % 7) * 640, ph = (((t + k * 977) % per) + per) % per / per;
const far = k % 3 !== 0;
const x = home_smuggler_M.round(dX0 - 3 + ((k * 0.618 * w) % w) + ph * (far ? 4 : 8) + home_smuggler_M.sin(ph * 7 + k) * 1.4);
const y = home_smuggler_M.round(dTop + ph * (hh + (k % 5 === 0 ? 10 : 0)));
if (x < np || y < dTop) continue;
if (y >= FY - 2) {
if (k % 5 !== 0 || y > FY + 6) continue;
O.p(x + (y - FY) * 2, y, R.moon[9]);
continue;
}
if (x >= dX1) continue;
const onLeaf = x >= leafX;
O.p(x, y, onLeaf ? (far ? R.moon[4] : R.moon[6]) : far ? R.moon[8] : (k % 2 ? C.snow : C.snow2));
}
}
function home_smuggler_motes(O, base, G, t) {
const R = smuggler_R, b = G.beam; if (!b) return;
for (let k = 0; k < 7; k++) {
const s = ((t / (21000 + k * 2300) + k * 0.37) % 1), y = home_smuggler_M.round(b.y0 + 2 + s * (b.y1 - b.y0 - 10));
const a = b.a(y), bb = b.b(y), x = home_smuggler_M.round(a + 2 + ((home_smuggler_M.sin(t / (3400 + k * 500) + k * 2.1) + 1) / 2) * home_smuggler_M.max(1, bb - a - 4));
const c = base.g(x, y); if (!c) continue;
const fade = home_smuggler_M.min(1, home_smuggler_M.min(s, 1 - s) * 6);
O.p(x, y, home_smuggler_mix(c, R.moon[10], home_smuggler_M.round(0.45 * fade * 10) / 10));
}
}
function home_smuggler_patrol(O, base, G, t) {
const per = 29000, u = ((t % per) + per) % per, dur = 13000, hz = G.hzN;
if (u >= dur || hz === undefined) return;
const x0 = home_smuggler_M.max(G.np, G.dX0), x1 = G.leafX, s = u / dur;
const x = home_smuggler_M.round(x1 + 2 - s * (x1 - x0 + 6)), y = hz - 1 + (home_smuggler_M.floor(u / 520) % 2);
if (x < x0 || x >= x1) return;
const fade = home_smuggler_M.min(1, s * 8, (1 - s) * 8);
O.p(x, y, home_smuggler_mix('#3a2a1c', '#ffb24c', home_smuggler_M.round(fade * 10) / 10));
for (const dx of [-1, 1]) { const c = base.g(x + dx, y); if (c && x + dx >= x0 && x + dx < x1) O.p(x + dx, y, home_smuggler_mix(c, '#c07a38', home_smuggler_M.round(0.3 * fade * 10) / 10)); }
}
function home_smuggler_game(W, H) {
const R = smuggler_R, C = smuggler_C, q = smuggler_q, hs = smuggler_hash, cl = home_smuggler_cl;
const L = home_smuggler_layer(W, H);
const hz = home_smuggler_M.round(H * 0.5);                                  // the far edge of the field
const mx = home_smuggler_M.round(cl(W * 0.17, 24, 84)), my = cl(home_smuggler_M.round(H * 0.11), 9, 26); // the moon
const midCalm = (x) => { const d = home_smuggler_M.abs(x + 0.5 - W / 2) / (W / 2); return home_smuggler_M.min(1, 0.5 + d * 0.8); }; // the middle stays low
for (let y = 0; y < hz; y++) for (let x = 0; x < W; x++) {
const d = home_smuggler_M.hypot(x + 0.5 - mx, (y + 0.5 - my) * 1.2);
L.p(x, y, q(R.moon, 0.06 + (y / hz) * 0.18 + home_smuggler_M.max(0, 0.2 - d / 240), x, y, 0.7));
}
for (let y = 2; y < hz - 10; y++) for (let x = 0; x < W; x++) {
const n = home_smuggler_M.sin(x * 0.017 + y * 0.42) * 0.6 + home_smuggler_M.sin(x * 0.031 - y * 0.2 + 2) * 0.7 + home_smuggler_M.sin(y * 0.73) * 0.5;
if (n < 1.32) continue;
if (n < 1.5 && !dith(x, y)) continue;
const d = home_smuggler_M.hypot(x + 0.5 - mx, (y + 0.5 - my) * 1.2);
L.p(x, y, q(R.moon, 0.16 + (y / hz) * 0.12 + home_smuggler_M.max(0, 0.16 - d / 420) * midCalm(x), x, y, 0.5));
}
const rs = rnd(41);
for (let i = 0; i < W * hz / 110; i++) {
const x = home_smuggler_M.floor(rs() * W), y = home_smuggler_M.floor(rs() * (hz - 14)), r = rs();
if (home_smuggler_M.hypot(x - mx, y - my) < 22 || rs() > midCalm(x) - 0.1) continue;
L.p(x, y, r < 0.12 ? R.moon[10] : r < 0.45 ? R.moon[7] : R.moon[5]);
}
for (let y = my - 16; y <= my + 16; y++) for (let x = mx - 16; x <= mx + 16; x++) {
const d = home_smuggler_M.hypot(x + 0.5 - mx, y + 0.5 - my), c = L.g(x, y); if (!c) continue;
if (d <= 3.6) L.p(x, y, d < 2.2 && x <= mx ? R.moon[12] : R.moon[11]);
else if (d < 7) L.p(x, y, home_smuggler_mix(c, R.moon[7], 0.3));
else if (d < 12 && dith(x, y)) L.p(x, y, home_smuggler_mix(c, R.moon[6], 0.2));
}
L.p(mx + 1, my - 1, R.moon[10]).p(mx, my + 1, R.moon[10]);
for (let y = hz; y < H; y++) for (let x = 0; x < W; x++) {
const s = (y - hz) / (H - hz);
const swell = home_smuggler_M.sin(x * 0.012 + 0.6) * home_smuggler_M.sin(y * 0.05) * 0.03;
let v = 0.46 - s * 0.1 + swell;
v = 0.4 + (v - 0.4) * midCalm(x);
L.p(x, y, q(R.moon, v, x, y, 0.8));
}
const woods = (seed, base, hMin, hMax, col, edge) => {
const rt = rnd(seed);
for (let tx = -6; tx < W + 6;) {
const th = hMin + home_smuggler_M.floor(rt() * (hMax - hMin)), tw = 2 + home_smuggler_M.floor(th * 0.3), b0 = base + home_smuggler_M.floor(rt() * 2);
for (let j = 0; j < th; j++) {
const y = b0 - j, tier = j % 3, half = home_smuggler_M.max(0, home_smuggler_M.round((tw * (1 - j / th)) - tier * 0.6));
for (let x = tx - half; x <= tx + half; x++) L.p(x, y, x === tx - half && tier === 0 && j > 1 ? edge : col);
}
tx += 3 + home_smuggler_M.floor(rt() * 5);
}
};
woods(51, hz - 1, 5, 12, R.moon[3], R.moon[4]);
woods(52, hz + 1, 7, 17, R.moon[1], R.moon[3]);
for (let x = 0; x < W; x++) L.p(x, hz + 2, q(R.moon, 0.3, x, hz + 2, 0.8));
for (let y = hz - 14; y < hz + 3; y++) for (let x = 0; x < W; x++) {
const k = 0.16 * (1 - home_smuggler_M.abs(y - (hz - 3)) / 11);
if (k <= 0.02 || (k < 0.08 && !dith(x, y))) continue;
const c = L.g(x, y); if (c) L.d[y * W + x] = home_smuggler_mix(c, R.moon[5], k);
}
const bw = cl(home_smuggler_M.round(W * 0.27), 58, 124), gx = W - home_smuggler_M.round(bw * 0.36), bBase = hz + home_smuggler_M.round((H - hz) * 0.3);
home_smuggler_barnOut(L, W, H, gx, bw, bBase);
const sx = home_smuggler_M.round(cl(W * 0.24, 30, 110)), sb = hz + home_smuggler_M.round((H - hz) * 0.24), st = sb - home_smuggler_M.round(cl(H * 0.1, 12, 26));
home_smuggler_cross(L, sx, st, sb);
const fx0 = -4, fy0 = H - home_smuggler_M.round((H - hz) * 0.3), fx1 = home_smuggler_M.round(W * 0.4), fy1 = hz + home_smuggler_M.round((H - hz) * 0.1);
const fAt = (x) => (x - fx0) / (fx1 - fx0);
for (let x = home_smuggler_M.max(0, fx0); x < fx1; x++) {
const s = fAt(x), y = home_smuggler_M.round(fy0 + (fy1 - fy0) * s), sc = 1 - s * 0.75, k = home_smuggler_M.max(0, home_smuggler_M.min(1, (1 - s) * 1.5));
const rail = (dy, c) => { const yy = home_smuggler_M.round(y + dy * sc), cur = L.g(x, yy); if (cur) L.p(x, yy, home_smuggler_mix(cur, c, k)); };
rail(-10, R.moon[9]); rail(-9, R.moon[2]); rail(-4, R.moon[8]); rail(-3, R.moon[2]);
if (sc > 0.55) { rail(-8, R.moon[1]); rail(-2, R.moon[1]); }
}
for (let i = 0; i < 10; i++) {
const x = home_smuggler_M.round(fx0 + 6 + (fx1 - fx0 - 6) * home_smuggler_M.pow(i / 10, 0.85)); if (x >= fx1 - 2) break;
const s = fAt(x), y = home_smuggler_M.round(fy0 + (fy1 - fy0) * s), sc = 1 - s * 0.75, k = home_smuggler_M.max(0, home_smuggler_M.min(1, (1 - s) * 1.5));
const ph = home_smuggler_M.round(15 * sc), pw = home_smuggler_M.max(1, home_smuggler_M.round(3 * sc));
for (let j = -ph; j < home_smuggler_M.round(4 * sc); j++) for (let w = 0; w < pw; w++) { const cur = L.g(x + w, y + j); if (cur) L.p(x + w, y + j, home_smuggler_mix(cur, j <= -ph + (sc > 0.6 ? 1 : 0) ? R.moon[10] : w === 0 ? R.moon[4] : R.moon[1], k)); }
}
const trees = [[home_smuggler_M.round(cl(W * 0.015, 2, 8)), H + 6, home_smuggler_M.round(H * 0.97)], [home_smuggler_M.round(cl(W * 0.1, 18, 52)), H + 3, home_smuggler_M.round(H * 0.62)]];
for (const [tx, tb, th] of trees) {
const r = home_smuggler_M.min(th * 0.16, W * 0.12) * 1.5;
for (let y = H - home_smuggler_M.round(r * 0.5); y < H; y++) for (let x = tx - 4; x < tx + r * 1.6; x++) {
const dx = (x - tx - r * 0.5) / (r * 1.1), dy = (y - H + 2) / (r * 0.3), d = dx * dx + dy * dy;
const c = L.g(x, y); if (!c || d > 1 || (d > 0.6 && !dith(x, y))) continue;
L.p(x, y, home_smuggler_mix(c, R.moon[1], 0.3));
}
}
for (const [tx, tb, th] of trees) home_smuggler_spruce(L, tx, tb, th, home_smuggler_M.round(home_smuggler_M.min(th * 0.16, W * 0.12)), 61 + tx);
for (let x = 0; x < W; x++) {
const m = midCalm(x), hh = home_smuggler_M.round(3 + (home_smuggler_M.sin(x * 0.045) * 2 + home_smuggler_M.sin(x * 0.13 + 1) * 1.2) * m + (1 - m) * -1.5);
for (let y = H - hh; y < H; y++) L.p(x, y, y === H - hh ? R.moon[m > 0.8 ? 8 : 7] : q(R.moon, 0.4 - (y - H + hh) * 0.035, x, y, 0.6));
}
const rw = rnd(77);
for (let i = 0; i < W / 9; i++) {
const x = home_smuggler_M.floor(rw() * W); if (midCalm(x) < 0.92) continue;
const h = 3 + home_smuggler_M.floor(rw() * 7), lean = rw() < 0.5 ? -1 : 1;
for (let j = 0; j < h; j++) L.p(x + (j > h * 0.6 ? lean : 0), H - 3 - j, j === h - 1 ? R.moon[3] : '#0d1020');
}
const base = L;
const win = home_smuggler_barnWin(W, gx, bw, bBase);
return {
base,
fx(t) {
const O = home_smuggler_layer(W, H);
const n = home_smuggler_M.round(W * H / 650);
for (let k = 0; k < n; k++) {
const far = k % 3 !== 0, per = far ? 17000 + (k % 5) * 1500 : 12000 + (k % 4) * 1300;
const ph = (((t + k * 1733) % per) + per) % per / per;
const x = home_smuggler_M.round(((k * 0.618 * W * 1.1) % (W + 10)) - 5 + ph * (far ? 6 : 12) + home_smuggler_M.sin(ph * 6 + k) * 2);
const y = home_smuggler_M.round(-2 + ph * (H + 4));
if (x < 0 || x >= W || y < 0 || y >= H) continue;
const m = midCalm(x);
if (m < 0.8 && (k % 5) > 1) continue;
O.p(x, y, home_smuggler_mix(base.g(x, y), far ? R.moon[8] : C.snow2, far ? home_smuggler_M.round(0.4 * m * 10) / 10 : home_smuggler_M.round(0.7 * m * 10) / 10));
}
const fk = home_smuggler_M.floor(t / 140), f = [0, 1, 0, 0, 2, 0, 1, 0, 0][fk % 9];
if (f) for (const [i, c1, c2] of win) O.d[i] = f === 1 ? c1 : c2;
return O;
},
};
}
function home_smuggler_barnOut(L, W, H, gx, bw, base) {
const R = smuggler_R, C = smuggler_C, hs = smuggler_hash, DW = smuggler_DW, cl3 = home_smuggler_cl;
const x0 = gx - home_smuggler_M.round(bw / 2), x1 = gx + home_smuggler_M.round(bw / 2);
const eave = base - home_smuggler_M.round(bw * 0.34), ridge = eave - home_smuggler_M.round(bw * 0.4);
const roofY = (x) => ridge + home_smuggler_M.abs(x + 0.5 - gx) * ((eave - ridge) / (bw / 2 + 6));
for (let y = base; y < home_smuggler_M.min(H, base + 8); y++) for (let x = x0 + 4 + (y - base) * 2; x < W; x++) { const c = L.g(x, y); if (c) L.p(x, y, home_smuggler_mix(c, R.moon[1], 0.35)); }
for (let y = ridge; y < base; y++) for (let x = x0; x < home_smuggler_M.min(W, x1); x++) {
if (y < roofY(x) + 2) continue;
let v;
if (y < eave) { const i = (x - x0) % 5; v = i === 0 ? 0.1 : 0.3 + (i === 1 ? 0.06 : 0) + (hs(home_smuggler_M.floor((x - x0) / 5), y >> 3, 706) - 0.5) * 0.06; }
else {
const p = (y - eave) % 6, n = (p - 2.5) / 2.5;
v = p === 0 ? 0.08 : 0.34 - 0.14 * n * n + (hs(home_smuggler_M.floor(x / 9), home_smuggler_M.floor((y - eave) / 6), 701) - 0.5) * 0.06;
}
v *= 1.05 - (x - x0) / bw * 0.25;
L.p(x, y, smuggler_q(DW, v, x, y, 0.4));
}
for (const cx of [x0 - 4, x1 - 1]) for (let y = eave; y < base; y++) {
const p = (y - eave) % 6;
for (let i = 0; i < 5; i++) {
const x = cx + i; if (x >= W) continue;
const lit = p === 1 || (p === 2 && i < 2);
L.p(x, y, p === 0 ? DW[1] : lit ? (cx < gx ? R.moon[6] : R.moon[4]) : smuggler_q(DW, 0.3 - i * 0.03, x, y));
}
}
for (let x = x0 - 7; x < home_smuggler_M.min(W, x1 + 7); x++) {
const ry = home_smuggler_M.round(roofY(x)), left = x < gx;
for (let y = ry - 5; y < ry + 3; y++) {
const j = y - ry;
let c;
if (j < -3) c = left ? R.moon[10] : R.moon[8];
else if (j < 0) c = left ? R.moon[9] : R.moon[7];
else if (j === 0) c = left ? R.moon[7] : R.moon[5];
else c = j === 1 ? DW[2] : DW[1];
if (j === -5 && hs(x, 1, 707) < 0.4) continue;
L.p(x, y, c);
}
if (hs(x, 3, 702) > 0.8 && x > x0 - 6) for (let j = 0; j < 1 + home_smuggler_M.floor(hs(x, 4, 702) * 3); j++) L.p(x, ry + 3 + j, j ? R.moon[4] : R.moon[6]); // icicles
}
const dw = home_smuggler_M.round(bw * 0.46), dx0 = gx - home_smuggler_M.round(dw / 2), dTop = base - home_smuggler_M.round(bw * 0.3);
for (let y = dTop; y < base; y++) for (let x = dx0; x < home_smuggler_M.min(W, dx0 + dw); x++) {
const i = x - dx0, edge = i === 0 || i === dw - 1 || y === dTop;
const brace = home_smuggler_M.abs((x < gx ? (x - dx0) / (gx - dx0) : (dx0 + dw - x) / (dx0 + dw - gx)) - (base - y) / (base - dTop)) < 0.06;
const v = edge ? 0.12 : brace ? 0.4 : i % 5 === 0 ? 0.12 : 0.26;
L.p(x, y, smuggler_q(DW, v, x, y, 0.4));
}
for (let y = dTop + 1; y < base; y++) if (gx < W && hs(1, y >> 1, 703) > 0.25) L.p(gx, y, hs(2, y, 704) > 0.55 ? '#c86c30' : '#6a3214');
L.rect(dx0, dTop - 1, dw, 1, R.moon[7]);
const wx = gx - 4, wy = home_smuggler_M.round(eave - (eave - ridge) * 0.42) - 4;
for (let y = wy - 6; y < wy + 14; y++) for (let x = wx - 6; x < wx + 14; x++) {
const c = L.g(x, y); if (!c) continue;
const d = home_smuggler_M.hypot(x + 0.5 - (wx + 4), y + 0.5 - (wy + 4));
if (d < 9 && d > 4 && (d < 6.5 || dith(x, y))) L.p(x, y, home_smuggler_mix(c, '#c4783a', d < 6.5 ? 0.18 : 0.1));
}
for (let y = wy - 1; y < wy + 9; y++) for (let x = wx - 1; x < wx + 9; x++) {
if (x >= W) continue;
const edge = y === wy - 1 || y === wy + 8 || x === wx - 1 || x === wx + 8;
if (edge) { L.p(x, y, y === wy + 8 ? R.moon[8] : DW[2]); continue; }
const d = home_smuggler_M.hypot(x + 0.5 - (wx + 4.5), y + 0.5 - (wy + 5));
let c = d < 2 ? C.fl1 : d < 3.6 ? C.glass : C.glass2;
if (x === wx + 4 || y === wy + 4) c = '#3a1e10';
L.p(x, y, c);
}
const fl = home_smuggler_M.round(cl3(bw * 0.18, 8, 20));
for (let y = base; y < home_smuggler_M.min(H, base + fl); y++) {
const s = (y - base) / fl, half = 1 + s * fl * 0.9;
for (let x = home_smuggler_M.round(gx - half); x <= gx + half; x++) {
const c = L.g(x, y); if (!c || x >= W) continue;
const e = 1 - home_smuggler_M.abs(x + 0.5 - gx) / (half + 0.5), k = 0.4 * home_smuggler_M.pow(e, 0.7) * (1 - s);
if (k < 0.04 || (k < 0.1 && !dith(x, y))) continue;
L.p(x, y, home_smuggler_mix(c, '#c4783a', k));
}
}
for (let x = x0 - 5; x < W; x++) {
if (x > dx0 && x < dx0 + dw) continue;
const hh = 2 + home_smuggler_M.round(1.5 + home_smuggler_M.sin(x * 0.2) * 1.2 + hs(x, 5, 705) * 1.2);
for (let y = base - hh; y < base + 2; y++) L.p(x, y, y === base - hh ? R.moon[9] : R.moon[7]);
}
const sx = x0 - 34, sy = base + 4;
if (sx > 2) {
for (let x = sx; x < sx + 24; x++) {
const i = x - sx, hump = home_smuggler_M.round(home_smuggler_M.sin(home_smuggler_M.min(1, i / 23) * home_smuggler_M.PI) * 4) + 3;
for (let y = sy - 2 - hump; y < sy - 2; y++) {
const j = y - (sy - 2 - hump);
L.p(x, y, j === 0 ? (i < 14 ? R.moon[9] : R.moon[7]) : j === 1 ? R.moon[5] : smuggler_q(DW, 0.26 - j * 0.02 + (i % 7 === 0 ? -0.06 : 0), x, y));
}
}
for (const rx of [sx + 7, sx + 16]) for (let y = sy - 8; y < sy - 2; y++) L.p(rx, y, smuggler_q(R.sack, 0.36, rx, y));
for (let x = sx - 3; x < sx + 26; x++) L.p(x, sy - 2, DW[2]).p(x, sy - 1, DW[5]).p(x, sy, DW[1]);
for (const kx of [sx + 2, sx + 12, sx + 22]) L.p(kx, sy - 2, DW[4]);
L.p(sx - 4, sy - 2, DW[5]).p(sx - 5, sy - 3, DW[6]).p(sx - 5, sy - 4, R.moon[6]).p(sx - 4, sy - 5, R.moon[7]).p(sx - 3, sy - 5, DW[4]).p(sx - 3, sy - 4, DW[2]);
for (let x = sx - 4; x < sx + 28; x++) if (smuggler_hash(x, 9, 708) > 0.4) L.p(x, sy + 1, R.moon[2]);
}
for (let i = 0; i < 16; i++) {
const x = home_smuggler_M.round(gx - 5 - i * 6 + (i & 1 ? 1 : -1)), y = home_smuggler_M.round(base + 4 + i * 0.8 + (i & 1));
if (x < 0 || y >= H) continue;
L.p(x, y, R.moon[3]).p(x + 1, y, R.moon[4]).p(x, y - 1, R.moon[8]);
}
}
function home_smuggler_barnWin(W, gx, bw, base) {
const C = smuggler_C, eave = base - home_smuggler_M.round(bw * 0.34), ridge = eave - home_smuggler_M.round(bw * 0.4);
const wx = gx - 4, wy = home_smuggler_M.round(eave - (eave - ridge) * 0.42) - 4, out = [];
for (let y = wy; y < wy + 8; y++) for (let x = wx; x < wx + 8; x++) {
if (x < 0 || x >= W || x === wx + 4 || y === wy + 4) continue;
const d = home_smuggler_M.hypot(x + 0.5 - (wx + 4.5), y + 0.5 - (wy + 5));
if (d < 3.6) out.push([y * W + x, d < 2 ? C.glass : C.glass2, d < 2 ? C.fl0 : C.fl1]);
}
return out;
}
function home_smuggler_cross(L, sx, st, sb) {
const R = smuggler_R, h = sb - st, aw = home_smuggler_M.max(3, home_smuggler_M.round(h * 0.2)), ay = st + home_smuggler_M.max(5, home_smuggler_M.round(h * 0.3)), thick = h > 30 ? 2 : 1;
for (let y = st + 2; y <= sb; y++) for (let i = 0; i < thick; i++) L.p(sx + i, y, i ? R.moon[0] : R.moon[1]);
for (let x = sx - aw; x <= sx + aw + thick - 1; x++) { L.p(x, ay, R.moon[1]); L.p(x, ay - 1, x <= sx ? R.moon[9] : R.moon[7]); if (thick > 1) L.p(x, ay + 1, R.moon[0]); }
const rw = 2 + thick;
for (let i = 0; i <= rw; i++) { L.p(sx - i, st + i, i ? R.moon[9] : R.moon[10]); L.p(sx + thick - 1 + i, st + i, R.moon[7]); }
for (let i = 1; i < rw; i++) for (let x = sx - i + 1; x < sx + thick - 1 + i; x++) L.p(x, st + i, R.moon[1]);
L.p(sx, st - 2, R.moon[2]).p(sx - 1, st - 3, R.moon[2]).p(sx + 1, st - 3, R.moon[2]).p(sx, st - 4, R.moon[2]).p(sx, st - 1, R.moon[1]);
L.p(sx - 1, sb + 1, R.moon[3]).p(sx + thick, sb + 1, R.moon[3]);
}
function home_smuggler_spruce(L, tx, tb, th, maxW, seed) {
const R = smuggler_R, hs = smuggler_hash, n = home_smuggler_M.max(4, home_smuggler_M.round(th / 20));
for (let y = tb - home_smuggler_M.round(th * 0.08); y < tb; y++) L.p(tx, y, '#0a0a12').p(tx + 1, y, '#07070d');
for (let i = 0; i < n; i++) {
const s0 = i / n * 0.94, s1 = home_smuggler_M.min(1, s0 + 1.7 / n), bot = home_smuggler_M.round(tb - s0 * th), top = home_smuggler_M.round(tb - s1 * th);
const hb = maxW * home_smuggler_M.pow(1 - s0, 1.05) + 1, hgt = home_smuggler_M.max(3, bot - top);
for (let y = top; y <= bot + 3; y++) {
const f = (y - top) / hgt;
const hw = hb * (0.12 + 0.88 * home_smuggler_M.pow(home_smuggler_M.min(1, f), 0.8));
const xa = home_smuggler_M.floor(tx - hw), xb = home_smuggler_M.ceil(tx + hw);
for (let x = xa; x <= xb; x++) {
const u = (x + 0.5 - tx) / hw;
const edge = bot + home_smuggler_M.round(home_smuggler_M.abs(u) * 2.2) - home_smuggler_M.floor(hs(x >> 1, i, seed) * 3);
if (y > edge || home_smuggler_M.abs(u) > 1.02) continue;
const outer = home_smuggler_M.abs(u) > 1 - 2.2 / hw, under = y >= edge - 1;
let c = hs(x, y, seed + 3) < 0.3 ? '#0d1224' : '#0a0e1c';
if (under) c = '#06080f';
else if (outer && u < 0 && f < 0.5) c = hs(x, y, seed + 1) < 0.25 ? R.moon[6] : R.moon[8];
else if (outer && u < 0 && f < 0.75) c = R.moon[3];
else if (outer && u > 0 && f < 0.85) c = hs(x, y, seed + 2) < 0.5 ? R.moon[3] : '#141a30';
else if (u < -0.2 && f < 0.7 && hs(x >> 1, y >> 1, seed + 4) > 0.86) c = R.moon[5]; // snow caught on the boughs
L.p(x, y, c);
}
}
}
L.p(tx, tb - th - 1, '#0a0e1c').p(tx, tb - th - 2, R.moon[6]);
}
return { scene: scene_smuggler, door: typeof door_smuggler === 'function' ? door_smuggler : null, kit: typeof kit_smuggler === 'function' ? kit_smuggler : null, times: typeof smuggler_TIMES === 'object' ? smuggler_TIMES : null, home: typeof home_smuggler === 'function' ? home_smuggler : null };
},
