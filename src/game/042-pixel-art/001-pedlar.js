pedlar: () => {
const pedlar_R = {
skin: ['#1c1016', '#2e1a1c', '#462622', '#603426', '#7c4630', '#985a3a', '#b47048', '#cc8a5a', '#e0a670'],
hair: ['#1c181e', '#2c282e', '#423c42', '#5a5254', '#766c6a', '#958a82', '#b4a898', '#d4c8b4'],
hat: ['#0e0c10', '#151217', '#1d181c', '#262022', '#322a28', '#40352e', '#524234', '#68543e'],
cord: ['#0f0e12', '#161519', '#1e1c1e', '#282520', '#343024', '#423c2a', '#544c32', '#685e3a', '#7e7244'],
vest: ['#0e0a10', '#160f18', '#201520', '#2c1c28', '#3a2430', '#4a2e38', '#5c3a40'],
shirt: ['#2a2530', '#3e3840', '#585050', '#766c64', '#968a78', '#b4a68c', '#cec0a0', '#e4d8b8'],
kerch: ['#2a0e14', '#40141a', '#5a1c20', '#782626', '#963430', '#b0463a', '#c45e46'],
strap: ['#140c0c', '#22140f', '#321e14', '#46291a', '#5c3722', '#74472a', '#8c5a34'],
wick: ['#140f0d', '#1e1610', '#2a1f14', '#3a2a1a', '#4c3820', '#604828', '#785c32', '#90703e', '#a8864c'],
umb: ['#0a090e', '#110f16', '#18161f', '#211e2a', '#2c2836', '#3a3546', '#4c465a'],
wool: ['#1e1a1c', '#2e2826', '#433a33', '#5b4f43', '#766755', '#918068', '#ab9a7e'],
bkR: ['#1a0c10', '#2a1016', '#3e161c', '#561e22', '#70282a', '#8c3632', '#a6463a'],
bkG: ['#0c1210', '#121c18', '#1a2a22', '#24382c', '#304836', '#3e5a42', '#4e6c4e'],
bkB: ['#0c0e16', '#121624', '#1a2034', '#242c46', '#303a58', '#3e4a6a', '#505c7c'],
bkO: ['#140e0a', '#20160e', '#302214', '#44301a', '#5a4020', '#725228', '#8c6632'],
bkP: ['#120c12', '#1c121c', '#281a28', '#362236', '#462c44', '#583852', '#6a4660'],
paper: ['#2e2a26', '#4a4238', '#6a5e4c', '#8c7c62', '#ac9a7a', '#c8b896', '#e2d6b8', '#f4ecd6'],
gold: ['#2a1e0e', '#46321a', '#6a4c22', '#92692e', '#b88a3e', '#d8ac56', '#f0cc7c'],
brass: ['#1e150c', '#34240f', '#523a18', '#765422', '#9c722e', '#c0923e', '#dcb258', '#f2d486'],
cloth: ['#0a0f0e', '#0f1614', '#141e1b', '#1a2823', '#22332c', '#2c4036', '#384e40', '#465e4a', '#586e52'],
iron: ['#0a0a0e', '#121218', '#1a1a22', '#24242e', '#30303c', '#40404e', '#56566a'],
ochre: ['#1a1417', '#261e20', '#342824', '#44342a', '#564230', '#6a5236', '#80643e', '#987a4c'],
terra: ['#1a1216', '#281a1c', '#382222', '#4a2c28', '#5e382e', '#744634', '#8c563c', '#a4684a'],
rose: ['#1a1419', '#281e24', '#38282e', '#4a3436', '#5e423e', '#745248', '#8c6454', '#a47862'],
tile: ['#160e12', '#221418', '#341c1c', '#4a2622', '#62322a', '#7c4232', '#94523c'],
shut: ['#0e1210', '#141a17', '#1c241f', '#263028', '#323e33', '#3e4c3e'],
wood: ['#120c0a', '#1c130e', '#281b13', '#382619', '#4a3320', '#5e4228', '#765432', '#8e6640'],
stone: ['#0e0c13', '#15121a', '#1c1821', '#24202a', '#2e2933', '#3a333c', '#484046', '#5a4e50', '#6e5e58', '#86705e', '#a0845f'],
door: ['#0a120f', '#0f1a15', '#15241c', '#1c2f24', '#243c2d', '#2e4a36', '#3a5a40', '#486b4b', '#5a7d57', '#718f66', '#8aa277'],
dwood: ['#1a1613', '#26201b', '#352d25', '#463c31', '#5a4e3f', '#72644f', '#8c7c62'],
amber: ['#0e0c0b', '#171612', '#2a2016', '#40291a', '#5c371c', '#7a4820'],
};
const pedlar_C = {
ink: '#120a0e', eye: '#140b0f', catch: '#f4dcae', mouth: '#2a1214',
fl0: '#fff8e0', fl1: '#ffe08a', fl2: '#ffb040', fl3: '#e86a22', flb: '#5a4a8a',
rimHi: '#8c8ac8', rimLo: '#c48a86', haze: '#5c4464', lit: '#120c10',
tile: '#e2d6b8', tile2: '#a89878', tileInk: '#231c2c',
pw: ['#6fe3ff', '#f06bff', '#ff7a2a', '#ff6b7d', '#c48bff', '#9cff6b'],
gem: '#58c6e2', gem2: '#2a82ad',
mtn: ['#211c36', '#28213e', '#2f2745', '#3a2f4e', '#4a3b5c', '#5a4a68'],
hill: ['#15111f', '#1a1525', '#1f192b'],
town: ['#110e18', '#16121d', '#1c1724', '#231c2c', '#2c2334'],
win: ['#6a3a24', '#c07a3a', '#f0b868'],
star: ['#3e3a62', '#6a6698', '#a8a4cc'],
};
let pedlar_UP = null;
function pedlar_bump(c, n) {
if (!pedlar_UP) {
pedlar_UP = new Map();
for (const k in pedlar_R) pedlar_R[k].forEach((col, i) => {
if (pedlar_UP.has(col)) return;
const r = pedlar_R[k], row = [];
for (let m = -6; m <= 6; m++) row.push(r[Math.max(0, Math.min(r.length - 1, i + m))]);
pedlar_UP.set(col, row);
});
}
const row = c && pedlar_UP.get(c); return row ? row[Math.max(-6, Math.min(6, n)) + 6] : c;
}
const pedlar_cache = new Map();
function pedlar_memo(key, fn) {
let v = pedlar_cache.get(key);
if (!v) { if (pedlar_cache.size > 600) pedlar_cache.clear(); v = fn(); pedlar_cache.set(key, v); }
return v;
}
function pedlar_sparse(L) {
const d = L.d, n = d.length, idx = [], col = [];
for (let i = 0; i < n; i++) { const c = d[i]; if (c) { idx.push(i); col.push(c); } }
return { idx: Int32Array.from(idx), col };
}
function pedlar_paint(dst, part) {
if (part.idx) { const { idx, col } = part; for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; }
else for (let i = 0; i < part.d.length; i++) if (part.d[i]) dst.d[i] = part.d[i];
}
const pedlar_cl = (v, a, b) => Math.max(a, Math.min(b, v));
function pedlar_time(t) {
const u = ((t % 9000) + 9000) % 9000;
let page = -1;
if (u >= 1400 && u < 2000) page = Math.floor((u - 1400) / 120);
else if (u >= 6600 && u < 7200) page = Math.floor((u - 6600) / 120);
let lift = 0;
if (u >= 3800 && u < 3880) lift = 1; else if (u >= 3880 && u < 4280) lift = 2; else if (u >= 4280 && u < 4360) lift = 1;
else if (u >= 4360 && u < 4520) lift = 2; else if (u >= 4520 && u < 4600) lift = 1; else if (u >= 4600 && u < 4760) lift = 2; else if (u >= 4760 && u < 4860) lift = 1;
const spread = (Math.floor(t / 9000) * 2 + (u >= 2000 ? 1 : 0) + (u >= 7200 ? 1 : 0)) % 3;
const breath = Math.sin(2 * Math.PI * t / 4400) > 0.1 ? 1 : 0;
const bk = (((t + 2900) % 4300) + 4300) % 4300, blink = bk < 130 || (((t + 6100) % 11000 + 11000) % 11000) < 110;
const fk = Math.floor(t / 110);
const pg = ((t % 7300) + 7300) % 7300, pigeon = pg < 2400 ? 0 : pg < 2600 ? 1 : pg < 5200 ? 2 : 0;
return { page, lift, breath, blink, fk, pigeon, spread };
}
const pedlar_TIMES = { enter: 2500, buy: 1600, no: 1300 };
function scene_pedlar(W, H, t, st) {
const cx = Math.round(W / 2) + Math.max(0, Math.round((300 - W) * 0.43));
const T = pedlar_time(t), b = T.breath;
const FX = cx + 42, FY = 66; // the lamp flame
const flk = (T.fk * 7) % 3 === 0 ? 1 : 0;
const lit = pedlar_memo(`lit|${W}|${H}|${cx}`, () => {
const base = Layer(W, H); pedlar_bg(base, W, H, cx);
const ground = Layer(W, H); pedlar_ground(ground, W, H, cx); const gs = pedlar_sparse(ground);
const stall = Layer(W, H); pedlar_stall(stall, W, H, cx); const ss = pedlar_sparse(stall);
return [0, 1].map(f => {
const B = Layer(W, H); for (let i = 0; i < B.d.length; i++) B.d[i] = base.d[i];
pedlar_glow(B, FX, FY, 104 + f * 3, 66 + f * 2, 3.6, 50, 97);
const lay = (sp, lamp) => {
const G = Layer(W, H); pedlar_paint(G, sp);
pedlar_glow(G, FX, FY + 4, 98 + f * 3, 58 + f * 2, 4.8, 56, H);
if (lamp) pedlar_lamp(G, cx + 48);
return pedlar_sparse(G);
};
return [B, lay(gs, false), lay(ss, true)];
});
});
const [bg, ground, fg] = lit[flk];
const P = pedlar_pose(cx, st, T);
const pt = pedlar_parts(W, H, cx, FX, FY), n0 = pedlar_cache.size;
pt.warm(st && st.in != null ? pt.WALK : 8, false);
const sh = P.lean ? pedlar_shear(P.lean, H) : null;
const ch = pedlar_memo(`ch|${W}|${H}`, () => Layer(W, H)); ch.d.fill(null);
if (P.legs !== null) pedlar_paintAt(ch, pt.legs(P.legs), P.x, P.y, sh);
pedlar_paintAt(ch, pt.pack(b), P.x, P.y + P.pack, sh);
for (const part of pt.body(b, P.near)) pedlar_paintAt(ch, part, P.x, P.y, sh);
pedlar_paintAt(ch, pt.head(b, P.blink), P.x + P.hx, P.y + P.hy, sh);
const held = pt.held(b, P.far, P.lift, P.page, P.spread);
pedlar_paintAt(ch, held.arm, P.x, P.y, sh);
pedlar_rim(ch, cx + P.x);
if (!st && pedlar_cache.size === n0) pt.warm(0, true);
const out = Layer(W, H);
pedlar_paint(out, bg);
pedlar_paint(out, ground);
pedlar_ambient(out, W, cx, t, T);
pedlar_paint(out, ch);
pedlar_paint(out, fg);
if (held.over) pedlar_paintAt(out, held.over, P.x, P.y, null);
if (P.puff) {
const [k, at] = P.puff, [gx, gm] = pedlar_bookAt(cx, b, 2);
if (at === 'top') pedlar_puff(out, k, gx + P.x, gm - 8 + P.y);
else pedlar_puff(out, k, cx + 31, 95);
}
pedlar_flame(out, FX, FY, T.fk, P.jolt);
return out;
}
function pedlar_pose(cx, st, T) {
const P = { x: 0, y: 0, lean: 0, pack: 0, near: 'pile', far: 'open', lift: T.lift, page: T.page, spread: T.spread,
hx: 0, hy: 0, blink: T.blink, legs: null, puff: null };
if (!st) return P;
const open = lift => { P.far = 'open'; P.lift = Math.max(lift, T.lift); };
const held = (far, lift = 0) => { P.far = far; P.lift = lift; P.page = -1; P.spread = 0; };
if (st.in != null) {
const e = st.in;
if (e >= pedlar_TIMES.enter) return P;
const WALK = 1350, x0 = -(cx + 40), steps = Math.max(2, Math.round(-x0 / 54));
const along = ms => { const u = pedlar_cl(ms / WALK, 0, 1), k = 8 / 7; return u < 0.75 ? u * k : 6 / 7 + k * (u - 0.75) - k * (u - 0.75) ** 2 / 0.5; };
const bob = ms => {
if (ms < 0) ms = 0;
if (ms < WALK) return Math.round(1.6 * Math.cos(2 * Math.PI * along(ms) * steps));
return ms < 1430 ? 2 : ms < 1510 ? 1 : ms < 1600 ? -1 : 0;
};
P.y = bob(e);
P.pack = pedlar_cl(bob(e - 80) - P.y, -2, 2) + (e >= 1510 && e < 1600 ? -1 : e >= 1600 && e < 1680 ? 1 : 0);
P.hy = e < 1680 ? pedlar_cl(bob(e - 50) - P.y, -1, 1) : 0;
if (e < WALK) {
const f = along(e);
P.x = Math.round(x0 * (1 - f));
P.lean = P.y >= 1 ? 4 : 3;
P.legs = Math.round(Math.cos(Math.PI * f * steps) * 2) * 3; // -6, -3, 0, 3, 6
} else P.lean = e < 1430 ? 5 : e < 1510 ? 3 : e < 1600 ? -1 : 0;
if (e >= 1510 && e < 1640) P.blink = true;
P.near = e < 1660 ? 'strap' : e < 1780 ? 'low' : 'pile';
if (e < 1700) held('hug');
else if (e < 1800) held('raise');
else if (e < 1890) held('shut', 1);
else if (e < 1960) held('c1', 2);
else if (e < 2030) held('c3', 2);
else open(e < 2160 ? 2 : e < 2300 ? 1 : 0);
return P;
}
const a = st.at, act = st.act;
if (!(a < (pedlar_TIMES[act] || 0))) return P;
if (act === 'buy') {
if (a < 90) open(2);
else if (a < 170) { held('shut', 2); P.puff = [0, 'top']; }
else if (a < 250) { held('down'); P.lean = 1; }
else if (a < 820) {
held('slap'); P.lean = 1;
if (a < 330) { P.y = 1; P.hy = 1; P.puff = [1, 'cloth']; P.jolt = 1; }
else if (a < 420) { P.hy = 1; P.puff = [2, 'cloth']; P.jolt = 2; }
else if (a < 470) { P.hy = 2; P.blink = true; }
else if (a < 640) { P.hy = 3; P.y = 1; P.blink = true; }
else if (a < 720) { P.hy = -1; }
} else if (a < 900) { held('down'); }
else if (a < 980) held('shut', 1);
else if (a < 1050) held('c1', 1);
else if (a < 1120) held('c3', 2);
else open(a < 1260 ? 2 : a < 1400 ? 1 : 0);
return P;
}
if (act === 'no') {
if (a < 80) { open(2); P.hy = -1; }
else if (a < 1000) {
held('hug'); P.lean = -1;
if (a < 170) P.near = 'rise';
else if (a < 250) P.near = 'wag';
else if (a < 910) {
const k = Math.floor((a - 250) / 110);
P.near = k % 2 ? 'wagR' : 'wagL'; P.hx = k % 2 ? -1 : 1; P.blink = a > 300 && a < 860;
} else P.near = 'wag';
} else if (a < 1070) { held('shut', 1); P.near = 'rise'; }
else if (a < 1140) { held('c1', 1); P.near = 'low'; }
else if (a < 1200) held('c3', 1);
else open(1);
return P;
}
return P;
}
function pedlar_parts(W, H, cx, FX, FY) {
return pedlar_memo(`parts|${W}|${H}|${cx}`, () => {
const k = `${W}|${H}|${cx}`, LIT = [[92, 1], [54, 2], [26, 3]];
const pack = bb => pedlar_memo(`pk|${k}|${bb}`, () => { const L = Layer(W, H); pedlar_pack(L, cx, bb); return pedlar_sparse(L.outlineSel(0.78)); });
const torso = bb => pedlar_memo(`to|${k}|${bb}`, () => {
const B = Layer(W, H); pedlar_torso(B, cx, bb); B.outlineSel(0.78);
pedlar_light(B, FX, FY, LIT, 0, 97);
return pedlar_sparse(B);
});
const arm = (bb, near) => pedlar_memo(`na|${k}|${bb}|${near}`, () => {
const A = Layer(W, H);
if (near === 'pile') { pedlar_nearArm(A, cx, bb); A.outlineSel(0.78); } else { pedlar_nearPose(A, cx, bb, near); pedlar_outline(A, 0.78); }
const B = Layer(W, H); pedlar_copy(B, A);
pedlar_light(B, FX, FY, LIT, 0, 97);
pedlar_armEdges(B, A, cx);
return pedlar_sparse(B);
});
const body = (bb, near) => [torso(bb), arm(bb, near)];
const head = (bb, bl) => pedlar_memo(`hd|${k}|${bb}|${bl}`, () => { const L = Layer(W, H); pedlar_head(L, cx, bb, bl); return pedlar_sparse(L.outlineSel(0.8)); });
const legs = s => pedlar_memo(`lg|${k}|${s}`, () => { const L = Layer(W, H); pedlar_legs(L, cx, s); return pedlar_sparse(pedlar_outline(L, 0.78)); });
const held = (bb, far, lift, page, spread) => pedlar_memo(`fb|${k}|${bb}|${far}|${lift}|${page}|${spread}`, () => {
const F = Layer(W, H), K = Layer(W, H);
let over = null;
if (far === 'open') {
pedlar_farArm(F, cx, bb, lift); F.outlineSel(0.78);
pedlar_light(F, FX, FY, [[40, 1], [20, 2]], 0, 97);
pedlar_book(K, cx, bb, lift, page, spread); K.outlineSel(0.8);
pedlar_copy(F, K);
} else {
const O = Layer(W, H);
const under = pedlar_farPose(F, K, O, cx, bb, far, lift);
pedlar_outline(F, 0.78); pedlar_outline(K, 0.8);
pedlar_light(F, FX, FY, [[40, 1], [20, 2]], 0, 97);
if (under) { pedlar_copy(K, F); pedlar_copy(F, K); } else pedlar_copy(F, K);
if (far === 'slap') over = pedlar_sparse(pedlar_outline(O, 0.8));
}
return { arm: pedlar_sparse(F), over };
});
const jobs = [], B2 = [0, 1];
for (const bb of B2) jobs.push(() => pack(bb), () => body(bb, 'pile'), () => head(bb, false), () => head(bb, true));
for (const bb of B2) jobs.push(() => arm(bb, 'strap'), () => held(bb, 'hug', 0, -1, 0));
for (const s of [-6, -3, 0, 3, 6]) jobs.push(() => legs(s));
const WALK = jobs.length;
for (const bb of B2) jobs.push(() => arm(bb, 'low'), () => held(bb, 'raise', 0, -1, 0), () => held(bb, 'shut', 1, -1, 0), () => held(bb, 'c1', 2, -1, 0), () => held(bb, 'c3', 2, -1, 0));
for (const bb of B2) for (const l of [2, 1]) for (const s of [0, 1, 2]) jobs.push(() => held(bb, 'open', l, -1, s));
for (const bb of B2) {
jobs.push(() => held(bb, 'shut', 2, -1, 0), () => held(bb, 'down', 0, -1, 0), () => held(bb, 'slap', 0, -1, 0), () => held(bb, 'c1', 1, -1, 0), () => held(bb, 'c3', 1, -1, 0));
for (const n of ['rise', 'wag', 'wagL', 'wagR']) jobs.push(() => arm(bb, n));
}
let done = 0;
const warm = (need, quiet) => { while (done < Math.min(need, jobs.length)) jobs[done++](); if (quiet && done < jobs.length) jobs[done++](); };
return { pack, body, head, legs, held, warm, WALK };
});
}
function pedlar_outline(L, k, ink = '#0b0a10') {
const W = L.w, H = L.h, d = L.d;
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let y = 0; y < H; y++) for (let x = 0, r = y * W; x < W; x++) if (d[r + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
if (x1 < 0) return L;
x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W - 1, x1 + 1); y1 = Math.min(H - 1, y1 + 1);
const add = [];
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const i = y * W + x; if (d[i]) continue;
const n = (y > 0 && d[i - W]) || (x > 0 && d[i - 1]) || (x < W - 1 && d[i + 1]) || (y < H - 1 && d[i + W]);
if (n) add.push(i, mix(n, ink, k));
}
for (let j = 0; j < add.length; j += 2) d[add[j]] = add[j + 1];
return L;
}
function pedlar_copy(dst, src) { const a = dst.d, b = src.d; for (let i = 0; i < b.length; i++) if (b[i]) a[i] = b[i]; return dst; }
function pedlar_shear(lean, H) {
const s = new Int16Array(H);
for (let y = 0; y < H; y++) s[y] = Math.round(lean * pedlar_cl((97 - y) / 67, 0, 1.3));
return s;
}
function pedlar_paintAt(dst, part, dx, dy, sh) {
const { idx, col } = part, W = dst.w, H = dst.h, d = dst.d;
if (!dx && !dy && !sh) { for (let k = 0; k < idx.length; k++) d[idx[k]] = col[k]; return; }
for (let k = 0; k < idx.length; k++) {
const i = idx[k], y = (i / W) | 0, x = i - y * W, ny = y + dy, nx = x + dx + (sh ? sh[y] : 0);
if (ny >= 0 && ny < H && nx >= 0 && nx < W) d[ny * W + nx] = col[k];
}
}
function pedlar_puff(L, k, x, y) {
const pts = [
[[-2, 0], [2, 0], [-3, -1], [3, -2], [0, -1], [-1, -2], [1, -3]],
[[-9, 0], [-10, -1], [-9, -2], [-11, 0], [9, 0], [10, -1], [9, -2], [11, 0], [-8, -3], [8, -3]],
[[-12, -1], [-11, -3], [-13, 0], [-10, -4], [-12, -4], [12, -1], [11, -3], [13, 0], [10, -4], [12, -5]],
][k];
for (const [i, j] of pts) { const c = L.g(x + i, y + j); if (c) L.p(x + i, y + j, mix(c, '#efe0bc', k === 2 ? 0.4 : 0.62)); }
}
function pedlar_light(L, lx, ly, rings, y0 = 0, y1 = L.h, only) {
const W = L.w, H = L.h, rmax = Math.max(...rings.map(r => r[0]));
const xa = Math.max(0, Math.floor(lx - rmax)), xb = Math.min(W, Math.ceil(lx + rmax));
const ya = Math.max(y0, Math.floor(ly - rmax)), yb = Math.min(y1, H, Math.ceil(ly + rmax));
const mask = pedlar_memo(`L|${W}|${H}|${lx}|${ly}|${rings.join(';')}|${y0}|${y1}`, () => {
const M = new Int8Array(W * H);
for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
const d = Math.hypot(x + 0.5 - lx, (y + 0.5 - ly) * 1.1);
let k = 0;
for (const [r, s] of rings) if (d < r - 4 || (d < r - 2 && dith(x, y)) || (d < r && dith4(x, y))) k = Math.max(k, s);
M[y * W + x] = k;
}
return M;
});
for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
const i = y * W + x, k = mask[i], c = L.d[i];
if (k && c && (!only || only.d[i])) L.d[i] = pedlar_bump(c, k);
}
}
const pedlar_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function pedlar_glow(L, lx, ly, sx, sy, n, y0, y1) {
const W = L.w, xa = Math.max(0, Math.floor(lx - sx)), xb = Math.min(W, Math.ceil(lx + sx));
y0 = Math.max(y0, Math.floor(ly - sy)); y1 = Math.min(y1, L.h, Math.ceil(ly + sy));
const mask = pedlar_memo(`G|${W}|${L.h}|${lx}|${ly}|${sx}|${sy}|${n}|${y0}|${y1}`, () => {
const M = new Int8Array(W * L.h);
for (let y = y0; y < y1; y++) for (let x = xa; x < xb; x++) {
const d = Math.hypot((x + 0.5 - lx) / sx, (y + 0.5 - ly) / sy);
if (d >= 1) continue;
const v = (1 - d) * n, k = Math.floor(v), fr = v - k, th = (pedlar_BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
M[y * W + x] = k + (fr > 0.45 + th * 0.55 ? 1 : 0);
}
return M;
});
for (let y = y0; y < y1; y++) for (let i = y * W + xa, e = y * W + xb; i < e; i++) { const k = mask[i], c = L.d[i]; if (k && c) L.d[i] = pedlar_bump(c, k); }
}
function pedlar_rim(L, cx) {
const add = [];
for (let y = 0; y < L.h; y++) for (let x = Math.max(0, cx - 60); x < Math.min(L.w, cx + 64); x++) {
const c = L.d[y * L.w + x]; if (!c) continue;
const left = !L.g(x - 1, y), up = !L.g(x, y - 1);
if (!(left && x < cx + 6) && !up) continue;
const rc = mix(pedlar_C.rimHi, pedlar_C.rimLo, pedlar_cl((y - 30) / 30, 0, 1));
add.push([x, y, mix(c, rc, up && left ? 0.5 : 0.36)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
const pedlar_HOUSES = [
{ a: -214, z: -154, roof: 46, ramp: 'ochre', ground: 'portico', peel: [14, 54, 8, 5] },
{ a: -154, z: -108, roof: 52, ramp: 'rose', ground: 'portico', sign: 9 },
{ a: -108, z: -60, roof: 43, ramp: 'terra', ground: 'door', balcony: 7, chimney: 38, smoke: true, peel: [32, 72, 6, 4] },
{ a: -60, z: -38, roof: 57, ramp: 'ochre', ground: 'door' },
{ a: 34, z: 80, roof: 50, ramp: 'rose', ground: 'lit' },
{ a: 80, z: 126, roof: 45, ramp: 'ochre', gable: 5, ground: 'portico', toggle: true },
{ a: 126, z: 176, roof: 52, ramp: 'terra', ground: 'shut', chimney: 12, peel: [24, 58, 6, 4] },
{ a: 176, z: 240, roof: 47, ramp: 'rose', ground: 'portico' },
{ a: -268, z: -214, roof: 53, ramp: 'terra', ground: 'shut', chimney: 30, peel: [10, 60, 7, 4] },
{ a: 240, z: 292, roof: 44, ramp: 'ochre', ground: 'door', balcony: 30, chimney: 8 },
{ a: -330, z: -268, roof: 48, ramp: 'ochre', ground: 'portico' },
{ a: 292, z: 350, roof: 51, ramp: 'rose', ground: 'portico', sign: 9 },
];
const pedlar_hash = (a, b, c) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0); };
function pedlar_windows(cx, h, hi) {
const out = [], x0 = cx + h.a, x1 = cx + h.z, n = Math.max(1, Math.floor((x1 - x0) / 15));
const rows = [h.roof + 6]; if (h.roof + 21 <= 67) rows.push(h.roof + 15);
rows.forEach((wy, r) => { for (let k = 0; k < n; k++) {
if (h.balcony && r === 0 && k === 0) continue;
const wx = Math.round(x0 + (x1 - x0) * (k + 0.5) / n) - 2, q = pedlar_hash(hi, r, k) % 100;
out.push([wx, wy, h.toggle && r === 0 && k === 1 ? 4 : q < 16 ? 3 : q < 40 ? 1 : q < 52 ? 2 : 0]);
} });
return out;
}
function pedlar_bg(L, W, H, cx) {
const C = pedlar_C, R = pedlar_R, S = R.stone;
sky(L, [[0, '#17152d'], [9, '#1a1832'], [16, '#1f1b39'], [22, '#252040'], [27, '#2c2447'], [31, '#35284d'], [35, '#402c52'],
[39, '#4c3156'], [42, '#5c3657'], [45, '#6f3c55'], [48, '#844451'], [51, '#994e4b'], [54, '#ad5b45'], [57, '#bf6940'], [60, '#cc7a44']]);
const rs = rnd(17);
for (let i = 0; i < 46; i++) {
const x = Math.floor(rs() * W), y = 2 + Math.floor(rs() * 28), k = rs();
if ((x >= 4 && x < 100 && y < 44) || (x >= W - 106 && x < W - 4 && y < 40)) continue;
L.p(x, y, k < 0.12 ? C.star[2] : k < 0.45 ? C.star[1] : C.star[0]);
}
const F = Layer(W, H);
const peaks = [[-150, 16, 26], [-112, 19, 22], [-78, 12, 16], [-40, 17, 20], [4, 20, 24], [40, 12, 14], [70, 16, 18], [100, 21, 24], [140, 12, 18], [178, 17, 22],
[-206, 14, 20], [-250, 20, 26], [-296, 13, 18], [218, 15, 20], [258, 19, 24], [300, 12, 18]];
const rj = rnd(3), jag = [];
for (let x = -4; x < W + 8; x += 3 + Math.floor(rj() * 4)) jag.push([x, (rj() - 0.5) * 4.5]);
const jagAt = (x) => { for (let i = 0; i + 1 < jag.length; i++) if (x >= jag[i][0] && x < jag[i + 1][0]) { const s = (x - jag[i][0]) / (jag[i + 1][0] - jag[i][0]); return jag[i][1] + (jag[i + 1][1] - jag[i][1]) * s; } return 0; };
const ridge = new Float32Array(W);
for (let x = 0; x < W; x++) {
let h = 0;
for (const [px, a, s] of peaks) h = Math.max(h, a * Math.max(0, 1 - Math.abs(x - (cx + px)) / s));
let y = 57 - h + jagAt(x);
if (x < 102) y = Math.max(y, 43); if (x >= W - 106) y = Math.max(y, 39);
ridge[x] = y;
}
for (let x = 0; x < W; x++) {
const top = Math.round(ridge[x]);
for (let y = top; y < 76; y++) {
const sl = ridge[Math.min(W - 1, x + 1)] - ridge[Math.max(0, x - 1)];
let k = sl > 0.8 ? 2 : sl < -0.8 ? 0 : 1;
if (y === top) k += 1;
F.p(x, y, C.mtn[pedlar_cl(k, 0, 5)]);
}
}
for (const [px, oy, w] of [[-112, 6, 3], [-40, 7, 4], [70, 6, 3], [100, 5, 4], [140, 5, 2]]) {
const x0 = cx + px - 2, y0 = Math.round(ridge[pedlar_cl(cx + px, 0, W - 1)]) + oy;
for (let j = 0; j < 3; j++) for (let i = 0; i < w - j; i++) {
const x = x0 + i + j, y = y0 + j * 2;
if (x >= 0 && x < W && y > ridge[x] + 1) F.p(x, y, j === 0 ? C.mtn[5] : C.mtn[4]);
}
}
for (let x = 0; x < W; x++) {
const y0 = Math.round(60 - 4 * Math.sin((x - cx) * 0.031 + 1.2) - 2 * Math.sin((x - cx) * 0.083 + 0.4) + ((x * 7) % 3 === 0 ? 1 : 0));
for (let y = y0; y < 86; y++) F.p(x, y, C.hill[y === y0 ? 2 : (y < y0 + 3 ? 1 : 0)]);
}
const rv = rnd(29);
for (let x = cx - 50; x < cx + 44;) {
const w = 5 + Math.floor(rv() * 5), top = 57 + Math.floor(rv() * 5);
F.rect(x, top + 1, w, 72 - top, C.town[1]).rect(x - 1, top, w + 2, 1, C.town[3]).rect(x, top + 1, 1, 72 - top, C.town[2]);
if (rv() < 0.3) F.p(x + 1 + Math.floor(rv() * (w - 2)), top + 3, C.win[1]);
x += w + Math.floor(rv() * 2);
}
for (let y = 72; y < 86; y++) for (let x = cx - 44; x < cx + 38; x++) F.p(x, y, (y + ((x >> 2) & 1)) % 3 === 0 ? S[1] : S[2]);
for (let y = 30; y < 86; y++) {
const a = 0.46 * pedlar_cl((y - 40) / 26, 0, 1) * (y > 72 ? 0.6 : 1);
for (let x = 0; x < W; x++) { const i = y * W + x; if (F.d[i]) F.d[i] = mix(F.d[i], C.haze, a); }
}
L.put(F);
const TX = cx + 47;
L.rect(TX, 30, 9, 30, C.town[2]).rect(TX, 30, 1, 30, C.town[3]).rect(TX + 8, 30, 1, 30, C.town[1]);
L.rect(TX - 1, 22, 11, 1, C.town[3]).rect(TX - 1, 30, 11, 1, C.town[3]).rect(TX, 23, 9, 7, C.town[2]);
L.rect(TX + 3, 24, 3, 6, '#2c2448').p(TX + 3, 24, C.town[2]).p(TX + 5, 24, C.town[2]).rect(TX + 3, 26, 3, 2, C.town[0]).p(TX + 4, 25, C.town[0]);
L.poly([[TX - 1, 22], [TX + 4.5, 15], [TX + 10, 22]], C.town[1]);
L.line(TX - 1, 21, TX + 4, 15, mix(C.town[3], C.rimHi, 0.3));
for (let y = 36; y < 56; y += 8) L.p(TX + 4, y, C.town[0]).p(TX + 4, y + 1, C.town[0]);
pedlar_HOUSES.forEach((h, hi) => pedlar_house(L, W, cx, h, hi));
pedlar_washLine(L, cx - 128, 59, cx - 101, 57);
const rows = [[86, 2, 3], [88, 2, 3], [90, 2, 4], [92, 2, 4], [94, 3, 5]];
rows.forEach(([ry, rh, rw], ri) => {
for (let x = 0; x < W; x++) {
const off = (ri & 1) ? Math.floor(rw / 2) : 0, col = Math.floor((x - cx + 400 + off) / rw), u = (x - cx + 400 + off) % rw;
const q = pedlar_hash(col, ri, 7) % 5, k = q === 0 ? 3 : q === 4 ? 1 : 2;
for (let j = 0; j < rh; j++) {
const y = ry + j, gap = u === rw - 1 || j === rh - 1;
if (!(x >= cx - 44 && x < cx + 38 && y < 88 && !L.g(x, y))) L.p(x, y, gap ? S[1] : j === 0 && rh > 2 ? S[k + 1] : S[k]);
}
}
});
for (const h of pedlar_HOUSES) for (let x = cx + h.a; x < cx + h.z; x++) L.p(x, 86, S[0]);
pedlar_fountain(L, cx - 104, 92);
}
function pedlar_house(L, W, cx, h, hi) {
const R = pedlar_R, P = R[h.ramp], S = R.stone, T = R.tile, Sh = R.shut, Wd = R.wood, C = pedlar_C;
const x0 = cx + h.a, x1 = cx + h.z, base = 86, xm = (x0 + x1) / 2, hw = (x1 - x0) / 2;
if (x1 < -4 || x0 > W + 4) return;
const rl = x => h.gable ? h.roof - Math.round(h.gable * Math.max(0, 1 - Math.abs(x + 0.5 - xm) / hw)) : h.roof;
for (let x = x0; x < x1; x++) for (let y = rl(x) + 2; y < base; y++) {
let k = y < rl(x) + 4 ? 2 : y >= 68 ? 2 : y < 56 || (y < 59 && dith(x, y)) ? 4 : 3;
if (x === x0 || x === x1 - 1) k -= 1;
const n = pedlar_hash(x >> 1, y, hi) % 53;
if (n === 0) k += 1; else if (n < 3) k -= 1;
L.p(x, y, P[pedlar_cl(k, 0, 7)]);
}
for (let x = x0; x < x1; x++) L.p(x, 67, P[4]).p(x, 68, P[1]);
if (h.peel) { const [px, py, pw, ph] = h.peel; pedlar_peel(L, x0 + px, py, pw, ph, P, hi); }
for (let x = x0 - 1; x <= x1; x++) {
const r = rl(Math.min(x1 - 1, Math.max(x0, x)));
L.p(x, r, P[1]).p(x, r + 1, P[0]);
for (let j = 1; j <= 3; j++) L.p(x, r - j, ((x - x0) % 3 === 0) ? T[1] : j === 1 ? T[4] : T[3]);
L.p(x, r - 3, mix((x - x0) % 3 === 0 ? T[2] : T[3], C.rimHi, 0.42));
if ((x - x0) % 3 === 1) L.p(x, r - 1, T[5]);
}
if (h.chimney) {
const chx = x0 + h.chimney, r = rl(chx);
L.rect(chx, r - 9, 3, 6, P[3]).rect(chx + 2, r - 9, 1, 6, P[1]).rect(chx - 1, r - 10, 5, 1, T[3]).p(chx - 1, r - 10, mix(T[3], C.rimHi, 0.4)).p(chx, r - 10, mix(T[3], C.rimHi, 0.4));
}
if (h.gable) { const px = Math.round(xm) - 1, py = rl(Math.round(xm)) + 3; L.rect(px, py, 2, 3, C.lit).p(px, py + 3, P[5]); }
for (const [wx, wy, st] of pedlar_windows(cx, h, hi)) pedlar_window(L, wx, wy, st, P);
if (h.balcony) {
const bx = x0 + h.balcony, by = h.roof + 6;
L.rect(bx - 1, by - 1, 7, 1, P[2]).rect(bx, by, 5, 9, '#24161a').rect(bx + 2, by, 1, 9, '#140c10').rect(bx + 1, by + 1, 1, 3, '#3a2420');
L.rect(bx - 3, by + 9, 11, 1, S[5]).rect(bx - 3, by + 10, 11, 1, S[2]).p(bx - 2, by + 11, S[2]).p(bx + 6, by + 11, S[2]);
for (const [px, fl] of [[bx - 2, 1], [bx + 2, 0], [bx + 6, 1]]) {
L.rect(px, by + 7, 2, 2, T[4]).p(px, by + 7, T[5]);
L.rect(px - 1, by + 5, 4, 2, '#1e2a1e').p(px, by + 5, '#2c3c28').p(px + 1, by + 4, '#24331f');
if (fl) L.p(px - 1, by + 4, R.kerch[4]).p(px + 2, by + 5, R.kerch[3]);
}
L.rect(bx - 3, by + 5, 11, 1, R.iron[3]);
for (let x = bx - 3; x < bx + 8; x += 2) L.rect(x, by + 6, 1, 3, R.iron[2]);
}
if (h.ground === 'portico') {
let x = x0 + 2, n = 0;
while (true) {
const q = pedlar_hash(hi, n, 3), pier = 3 + (q % 2), span = [9, 11, 13, 11, 9][q % 5];
if (x + pier + span > x1 - 2) break;
const c = x + pier + span / 2, r = span / 2, imp = 77;
for (let y = imp - Math.ceil(r); y < base; y++) for (let px = Math.floor(c - r); px <= Math.ceil(c + r); px++) {
const dx = px + 0.5 - c, ey = (y + 0.5 - imp) / 0.85;
if (Math.abs(dx) > r || (y < imp && dx * dx + ey * ey > r * r)) continue;
L.p(px, y, y > base - 3 ? S[1] : S[0]);
}
for (let a = 0; a <= 12; a++) {
const th = Math.PI * a / 12, ax = Math.round(c - 0.5 - Math.cos(th) * (r + 0.6)), ay = Math.round(imp - 0.5 - Math.sin(th) * (r * 0.85 + 0.6));
L.p(ax, ay, a % 3 === 0 ? S[3] : S[5]);
}
L.rect(Math.round(c - r - 1), imp, 1, base - imp, S[4]);
if (h.sign && n === 1) {
const px = Math.round(c - r - 3), py = imp - 6;
L.rect(px - 7, py, 8, 1, R.iron[4]).p(px - 7, py - 1, R.iron[5]).p(px, py + 1, R.iron[3]).p(px - 1, py + 2, R.iron[3]);
L.p(px - 6, py + 1, R.iron[4]).p(px - 2, py + 1, R.iron[4]);
L.rect(px - 8, py + 2, 8, 6, Wd[1]).rect(px - 7, py + 3, 6, 4, Wd[3]).rect(px - 7, py + 3, 6, 1, Wd[4]);
}
x += pier + span; n++;
}
} else if (h.ground === 'door') {
const dx = Math.round(xm) - 3;
L.rect(dx - 1, 74, 7, 12, S[4]).rect(dx, 75, 5, 11, Wd[2]).rect(dx + 2, 75, 1, 11, Wd[1]).p(dx, 75, S[4]).p(dx + 4, 75, S[4]).p(dx + 3, 80, R.brass[3]);
pedlar_window(L, dx + 9, 77, 0, P);
} else if (h.ground === 'lit') {
const dx = Math.round(xm) - 10;
L.rect(dx - 1, 73, 8, 13, S[4]).rect(dx, 74, 6, 12, C.win[0]).rect(dx + 1, 75, 4, 11, '#8a4a2a').rect(dx + 2, 76, 2, 10, C.win[1]);
const wx = dx + 11;
L.rect(wx - 1, 74, 11, 9, S[4]).rect(wx, 75, 9, 7, C.win[0]).rect(wx + 1, 76, 7, 5, C.win[1]).rect(wx + 4, 75, 1, 7, '#4a2a18');
L.p(wx + 2, 77, C.win[2]).rect(wx + 1, 80, 2, 1, '#3a2418').rect(wx + 6, 79, 1, 2, '#3a2418').p(wx + 7, 80, '#3a2418');
} else if (h.ground === 'shut') {
const sx = Math.round(xm) - 9;
L.rect(sx - 1, 72, 14, 14, S[4]);
for (let x = sx; x < sx + 12; x++) for (let y = 73; y < base; y++) L.p(x, y, (x - sx) % 3 === 2 ? Wd[0] : y === 73 ? Wd[3] : Wd[2]);
L.rect(sx, 79, 12, 1, R.iron[3]).p(sx + 6, 79, R.iron[5]);
L.rect(sx + 15, 75, 5, 11, Wd[2]).rect(sx + 14, 74, 7, 1, S[4]);
}
}
function pedlar_window(L, x, y, st, P) {
const Sh = pedlar_R.shut, C = pedlar_C;
L.rect(x - 1, y - 1, 6, 1, P[1]).rect(x, y, 4, 6, C.lit).rect(x - 1, y + 6, 6, 1, P[5]);
const slats = (sx, w) => { for (let j = 0; j < 6; j++) L.rect(sx, y + j, w, 1, j % 2 ? Sh[2] : Sh[3]); };
if (st === 0) { slats(x, 4); L.rect(x + 2, y, 1, 6, Sh[0]); }
else if (st === 2) { slats(x + 2, 2); slats(x - 3, 2); }
else {
slats(x - 3, 2); slats(x + 5, 2);
if (st >= 3) L.rect(x, y, 4, 6, C.win[0]).rect(x + 1, y + 1, 2, 4, C.win[1]).p(x + 1, y + 1, C.win[2]).rect(x, y + 2, 4, 1, '#4a2a18').rect(x + 2, y, 1, 6, '#4a2a18');
}
}
function pedlar_peel(L, x0, y0, w, h, P, hi) {
const S = pedlar_R.stone;
for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) {
const u = (x + 0.5 - x0 - w / 2) / (w / 2), v = (y + 0.5 - y0 - h / 2) / (h / 2), n = (pedlar_hash(x, y, hi + 9) % 100) / 100;
const d = u * u + v * v + (n - 0.5) * 0.6;
if (d > 1.15) continue;
if (d > 0.85) { if (v < 0.2) L.p(x, y, P[6]); continue; }
const row = Math.floor((y - y0) / 2), brick = (y - y0) % 2 === 1 || (x - x0 + (row & 1) * 2) % 4 === 0;
L.p(x, y, brick ? S[1] : (pedlar_hash(x >> 2, row, hi) % 3 === 0 ? S[4] : S[3]));
}
}
function pedlar_washLine(L, xa, ya, xb, yb) {
const R = pedlar_R, at = s => [Math.round(xa + (xb - xa) * s), Math.round(ya + (yb - ya) * s + 3 * 4 * s * (1 - s))];
for (let s = 0; s <= 1; s += 0.02) { const [x, y] = at(s); L.p(x, y, '#3e3438'); }
for (const [s, w, h, c, c2] of [[0.22, 4, 5, '#6a6270', '#7c7482'], [0.5, 3, 4, R.bkB[3], R.bkB[4]], [0.76, 3, 3, R.kerch[2], R.kerch[3]]]) {
const [x, y] = at(s);
L.rect(x - 1, y + 1, w, h, c).rect(x - 1, y + 1, w, 1, c2).p(x, y, R.wood[4]);
if (w === 4) L.rect(x - 2, y + 1, 1, 2, c).rect(x + 3, y + 1, 1, 2, c);
}
}
function pedlar_fountain(L, fc, by) {
const S = pedlar_R.stone;
L.ell(fc, by, 15, 1.6, S[2]).rect(fc - 15, by - 1, 30, 1, S[3]);
for (let y = by - 7; y < by; y++) for (let x = fc - 12; x <= fc + 12; x++) {
const dx = Math.abs(x - fc), k = dx > 9 ? 2 : dx > 4 ? 3 : 4;
L.p(x, y, S[y === by - 1 ? k - 1 : k]);
}
for (const x of [fc - 9, fc - 4, fc + 4, fc + 9]) L.rect(x, by - 7, 1, 6, S[2]);
L.ell(fc, by - 8, 12.5, 2.2, S[6]).ell(fc, by - 8, 10.5, 1.3, '#1a1830');
L.rect(fc - 7, by - 8, 5, 1, '#3c3254').p(fc + 4, by - 8, '#3c3254');
L.rect(fc - 1, by - 17, 3, 9, S[3]).rect(fc - 1, by - 17, 1, 9, S[5]).rect(fc + 1, by - 17, 1, 9, S[2]);
L.ell(fc, by - 18, 4.6, 1.3, S[6]).rect(fc - 3, by - 17, 7, 1, S[3]).rect(fc - 2, by - 16, 5, 1, S[2]);
L.rect(fc, by - 21, 1, 3, S[4]).p(fc, by - 22, S[5]);
for (let y = by - 17; y < by - 9; y++) { L.p(fc - 5, y, '#4a4a6a'); L.p(fc + 5, y, '#4a4a6a'); }
}
function pedlar_pack(L, cx, b) {
const R = pedlar_R, Wk = R.wick, P = R.paper;
const top = 9 - b, bot = 76 - b, ct = cx - 16, cb = cx - 13, rt = 19, rb = 10;
const books = [[-14, 5, 8, -0.42, R.bkB, 1], [-9, 5, 12, -0.2, R.bkR, 0], [-4, 4, 9, -0.05, R.bkO, 1],
[0, 5, 7, 0.08, R.bkG, 0], [5, 4, 11, 0.2, R.bkP, 0], [10, 5, 8, 0.38, R.bkR, 1], [14, 4, 6, 0.62, R.bkG, 0]];
for (const [dx, w, h, a, ramp, edge] of books) {
const bx = ct + dx, by = top + 2, ca = Math.cos(a), sa = Math.sin(a);
const Pt = (u, v) => [bx + u * ca - v * sa, by + u * sa + v * ca];
L.poly([Pt(-w / 2, 2), Pt(w / 2, 2), Pt(w / 2, -h), Pt(-w / 2, -h)], ramp[3]);
L.with('in', M => {
for (let v = -h; v <= 2; v += 0.4) {
if (edge) { for (const u of [-w / 2 + 0.5, -w / 2 + 1.5]) { const [x, y] = Pt(u, v); M.p(x, y, u < -w / 2 + 1 ? R.paper[4] : R.paper[3]); } }
else { const [x0, y0] = Pt(-w / 2 + 0.5, v); M.p(x0, y0, ramp[5]); }
const [x1, y1] = Pt(w / 2 - 0.5, v); M.p(x1, y1, ramp[1]);
}
for (let u = -w / 2 + (edge ? 2 : 0); u <= w / 2; u += 0.4) {
const [x2, y2] = Pt(u, -h + 0.5); M.p(x2, y2, ramp[5]);
if (!edge) { const [x, y] = Pt(u, -h + 2.5); M.p(x, y, R.gold[3]); const [x3, y3] = Pt(u, -h + 5.5); if (h > 9) M.p(x3, y3, R.gold[2]); }
}
});
}
for (let y = top; y <= bot; y++) {
const s = (y - top) / (bot - top), c = ct + (cb - ct) * s, r = rt + (rb - rt) * s;
for (let x = Math.ceil(c - r); x <= Math.floor(c + r); x++) {
const n = (x + 0.5 - c) / r;
const v = y + Math.round(2 * (1 - n * n) * (1 - s)), row = ((v % 3) + 3) % 3, band = Math.floor(v / 3);
const st = (((x + band * 2) % 5) + 5) % 5;
let k = row === 0 ? 1 : st === 0 ? 2 : st === 2 ? 4 : 3;
const ring = (band % 6 === 2);
if (ring) k = ((x + v) % 3 === 0) ? 1 : row === 0 ? 1 : 3;
if (n < -0.82) k += 1; else if (n > 0.25) k -= 1;
if (s > 0.55) k -= 1;
L.p(x, y, Wk[pedlar_cl(k, 0, 8)]);
}
}
for (let x = Math.round(ct - rt - 1); x <= Math.round(ct + rt + 1); x++) {
const n = (x + 0.5 - ct) / (rt + 1), dy = -Math.round(2 * (1 - n * n));
for (let j = 0; j < 3; j++) L.p(x, top + dy + j, Wk[((x + j) % 3 === 0) ? 2 : j === 0 ? 5 : 4]);
L.p(x, top + dy + 3, Wk[0]);
}
const Wo = R.wool, rx0 = cx - 43, rx1 = cx - 20, ry = top + 33, cords = [rx0 + 5, rx0 + 15];
for (let x = rx0; x <= rx1; x++) {
const near = Math.min(...cords.map(c => Math.abs(x - c)));
const rr = near === 0 ? 3 : near === 1 ? 3.6 : 4.3 + 0.3 * Math.sin(x * 0.9);
const yc = ry + (x < rx0 + 4 ? (rx0 + 4 - x) * 0.35 : 0);
for (let y = Math.round(yc - rr); y <= Math.round(yc + rr); y++) {
const n = (y - yc) / rr;
if (Math.abs(n) > 1.05) continue;
let k = n < -0.65 ? 5 : n < -0.15 ? 4 : n < 0.4 ? 3 : n < 0.8 ? 2 : 1;
if (((x * 5 + y * 3) % 7) === 0 && k > 1) k -= 1; // nap of the wool
const stripe = (x - rx0 === 8 || x - rx0 === 9) ? R.kerch : (x - rx0 === 18) ? R.bkB : null;
L.p(x, y, stripe ? stripe[pedlar_cl(k + (stripe === R.bkB ? 1 : 0), 0, 6)] : Wo[k]);
}
}
const ex = rx0, ey = ry + 1.4;
for (let j = -5; j <= 5; j++) for (let i = -3; i <= 2; i++) {
const u = i / 2.6, v = j / 4.6, d = Math.hypot(u, v);
if (d > 1) continue;
const a = Math.atan2(v, u), turn = (d * 2.6 + a / (2 * Math.PI) * 1.0) % 1;
L.p(ex + i, Math.round(ey + j), d > 0.82 ? Wo[3] : turn < 0.3 ? Wo[2] : Wo[5]);
}
L.p(ex, Math.round(ey), Wo[1]);
for (const x of cords) for (let j = -4; j <= 3; j++) L.p(x, ry + j, j < -2 ? R.strap[4] : R.strap[2]);
const ua = [cx - 41, top + 1], ub = [cx - 31, bot + 9];
const ulen = Math.hypot(ub[0] - ua[0], ub[1] - ua[1]), ux = (ub[0] - ua[0]) / ulen, uy = (ub[1] - ua[1]) / ulen;
const U = R.umb;
for (let s = 0; s <= ulen; s += 0.4) {
const f = s / ulen;
const w = s < 4 ? 1.6 : s < 9 ? 1.6 + (s - 4) * 0.9 : 1 + 5.4 * Math.pow(1 - (s - 9) / (ulen - 9), 1.1);
const px = ua[0] + ux * s, py = ua[1] + uy * s;
for (let o = -w / 2; o <= w / 2; o += 0.4) {
const x = Math.round(px - uy * o), y = Math.round(py + ux * o);
if (s < 4) { L.p(x, y, R.strap[2]); continue; }
const twist = (((Math.floor(s * 0.45 - o * 0.9)) % 3) + 3) % 3 === 0;
L.p(x, y, o < -w / 2 + 0.9 ? U[4] : o > w / 2 - 0.9 ? U[1] : twist ? U[1] : U[3]);
}
}
L.p(ub[0], ub[1], R.iron[5]).p(ub[0], ub[1] - 1, R.iron[4]);
for (let o = -3; o <= 3; o++) L.p(Math.round(ua[0] + ux * 17 - uy * o), Math.round(ua[1] + uy * 17 + ux * o), U[6]);
const cr = [[0, 0], [0, -1], [0, -2], [0, -3], [1, -4], [2, -5], [3, -5], [4, -4], [5, -3], [5, -2]];
for (const [i, j] of cr) L.p(ua[0] + i, ua[1] + j, R.strap[3]).p(ua[0] + i - (j < -3 ? 0 : 1), ua[1] + j + (j < -3 ? 1 : 0), R.strap[1]);
L.p(ua[0] + 2, ua[1] - 5, R.strap[5]).p(ua[0] + 3, ua[1] - 5, R.strap[4]).p(ua[0] + 1, ua[1] - 4, R.strap[4]);
for (const sy of [top + 14, top + 47]) {
const s = (sy - top) / (bot - top), c = ct + (cb - ct) * s, r = rt + (rb - rt) * s;
for (let x = Math.round(c - r - 4); x < cx - 6; x++) {
const n = pedlar_cl((x + 0.5 - c) / r, -1, 1), y = sy - Math.round(2 * (1 - n * n) * (1 - s));
L.p(x, y, R.strap[3]).p(x, y + 1, R.strap[1]);
}
}
}
const pedlar_SC = 1.09, pedlar_PY = 30;
function pedlar_lean(y) { return 2.6 * pedlar_cl((97 - y) / 67, 0, 1.3); }
function pedlar_map(cx, b) {
return (dx, y) => [cx + dx * pedlar_SC + pedlar_lean(y), pedlar_PY + (y - pedlar_PY) * pedlar_SC - (y <= 90 ? b : 0)];
}
function pedlar_pen(L, cx, b) {
const m = pedlar_map(cx, b);
const P = pts => pts.map(([x, y]) => m(x, y));
const pt = (x, y, c) => { const [u, v] = m(x, y); L.p(Math.round(u), Math.round(v), c); };
const ln = (x0, y0, x1, y1, c) => { const [a, bb] = m(x0, y0), [d, e] = m(x1, y1); L.line(a, bb, d, e, c); };
const box = (x, y, w, h, c) => L.poly(P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]), c);
return { m, P, pt, ln, box };
}
function pedlar_torso(L, cx, b) {
const R = pedlar_R, C = R.cord, V = R.vest, Sh = R.shirt, K = R.kerch, St = R.strap;
const { m, P, pt, ln, box } = pedlar_pen(L, cx, b);
const M = Layer(L.w, L.h);
M.poly(P([[-6, 44], [-15, 46], [-21, 49], [-23, 54], [-23, 64], [-22, 80], [-21, 97], [19, 97], [19, 80], [20, 62], [20, 54], [17, 48], [11, 45], [5, 44]]), '#000001');
for (let y = 0; y < M.h; y++) {
let x0 = -1, x1 = -1;
for (let x = cx - 34; x < cx + 34; x++) if (M.g(x, y)) { if (x0 < 0) x0 = x; x1 = x; }
if (x0 < 0) continue;
for (let x = x0; x <= x1; x++) {
const n = ((x - x0 + 0.5) / (x1 - x0 + 1)) * 2 - 1;
let k = n < -0.55 ? 1 : n < 0.25 ? 2 : 3;
if (k >= 2 && (x & 1) && y > 52) k -= 1;
L.p(x, y, C[k]);
}
}
box(-5, 39, 9, 7, R.skin[2]); box(-5, 39, 3, 5, R.skin[1]); box(2, 39, 2, 6, R.skin[3]);
L.poly(P([[-6, 44], [6, 44], [5, 46], [3, 56], [1, 56], [-4, 46]]), Sh[4]);
box(-6, 44, 3, 2, Sh[2]); box(3, 44, 3, 1, Sh[5]);
L.poly(P([[-2, 85], [10, 85], [10, 97], [-2, 97]]), R.hat[3]);
box(-2, 86, 12, 2, R.strap[1]); box(-2, 86, 12, 1, R.strap[3]); box(4, 86, 3, 2, R.brass[3]); pt(5, 86, R.brass[5]);
L.poly(P([[-3, 49], [1, 56], [3, 56], [8, 49], [9, 60], [10, 83], [8, 87], [4, 85], [0, 87], [-2, 84], [-2, 62]]), V[2]);
L.with('in', Q => { const [a0, b0] = m(8, 50), [a1, b1] = m(9, 84); Q.line(a0, b0, a1, b1, V[4]); const [c0, d0] = m(9, 52), [c1, d1] = m(10, 84); Q.line(c0, d0, c1, d1, V[3]); const [e0, f0] = m(-2, 52), [e1, f1] = m(-2, 86); Q.line(e0, f0, e1, f1, V[1]); });
ln(4, 56, 4, 85, V[1]);
for (const y of [58, 63, 68, 73, 78]) { pt(3, y, R.brass[4]); pt(3, y + 1, R.brass[2]); }
for (const [x, y] of [[4, 68], [5, 69], [6, 70], [7, 70], [8, 70], [9, 69]]) pt(x, y, R.gold[4]);
box(5, 72, 4, 1, V[1]);
L.poly(P([[-3, 47], [-8, 50], [-4, 62], [-2, 62], [-2, 50]]), C[3]);
L.poly(P([[8, 47], [12, 50], [9, 62], [8, 60]]), C[4]);
ln(-7, 50, -4, 61, C[1]); ln(11, 50, 9, 61, C[2]);
L.poly(P([[-6, 42], [5, 42], [6, 45], [-6, 46]]), K[3]);
box(-6, 43, 4, 3, K[2]); box(3, 42, 3, 2, K[4]);
box(1, 45, 3, 3, K[4]); pt(2, 46, K[5]); pt(1, 47, K[2]);
L.poly(P([[1, 48], [3, 48], [2, 54], [0, 53]]), K[3]);
L.poly(P([[3, 48], [5, 48], [6, 53], [4, 54]]), K[4]);
pt(5, 52, K[5]);
L.poly(P([[-15, 45], [-11, 45], [-15, 66], [-19, 66]]), St[3]);
ln(-11, 45, -15, 66, St[4]); ln(-14, 45, -18, 66, St[1]);
box(-16, 55, 4, 3, R.brass[3]); box(-15, 56, 2, 1, St[1]);
L.poly(P([[10, 45], [13, 46], [17, 64], [15, 64]]), St[3]);
ln(13, 46, 16, 64, St[5]);
box(-19, 82, 11, 2, C[1]); box(-19, 82, 11, 1, C[3]);
box(11, 81, 8, 2, C[2]); box(11, 81, 8, 1, C[4]);
}
function pedlar_nearArm(L, cx, b) {
const R = pedlar_R, C = R.cord, S = R.skin, Sh = R.shirt;
const m = pedlar_map(cx, b);
const sA = m(-20, 51), eA = m(-29, 68);
pedlar_tube(L, sA, eA, 9, 8, (n, f) => n < -0.6 ? C[2] : n < 0.15 ? C[2] : n < 0.62 ? C[3] : C[0]);
const wA = [cx - 21, 85];
pedlar_tube(L, eA, wA, 8, 6, (n, f) => {
const top = n > 0.4, bot = n < -0.45;
if (f < 0.4) return top ? C[4] : bot ? C[1] : C[2];
if (f < 0.6) return top ? Sh[5] : bot ? Sh[2] : Sh[4];
return top ? S[5] : bot ? S[2] : S[4];
});
{ const fx = eA[0] + (wA[0] - eA[0]) * 0.5, fy = eA[1] + (wA[1] - eA[1]) * 0.5; L.line(fx - 2, fy + 2, fx + 2, fy - 2, Sh[2]); }
const px = eA[0] - 2, py = eA[1] - 1;
L.ell(px, py, 2.4, 3.3, R.strap[3]);
L.with('in', Q => { Q.ell(px - 0.6, py - 0.8, 1.4, 2, R.strap[4]); });
for (const [i, j] of [[-2, -2], [-3, 0], [-2, 2], [0, 3], [1, -3]]) L.p(px + i, py + j, R.strap[1]);
L.poly([[cx - 26, 85], [cx - 20, 82.5], [cx - 15, 83.5], [cx - 13, 86], [cx - 13, 89], [cx - 25, 89]], S[4]);
L.rect(cx - 23, 83, 6, 1, S[5]).rect(cx - 19, 84, 4, 1, S[6]).p(cx - 17, 84, S[6]).p(cx - 21, 84, S[5]);
L.rect(cx - 25, 88, 12, 1, S[3]);
for (const x of [cx - 22, cx - 19, cx - 16]) L.p(x, 87, S[3]).p(x, 88, S[1]).p(x, 89, S[1]);
for (const x of [cx - 23, cx - 20, cx - 17, cx - 14]) L.p(x, 86, S[5]);
L.p(cx - 26, 86, S[3]).p(cx - 26, 87, S[2]).p(cx - 25, 87, S[3]);
}
function pedlar_armEdges(B, A, cx) {
const add = [];
for (let y = 40; y < 90; y++) for (let x = cx - 40; x < cx - 8; x++) {
const c = A.g(x, y); if (!c) continue;
const inR = !A.g(x + 1, y), inL = !A.g(x - 1, y);
if (inR && y < 78) add.push([x + 1, y, '#0c0a0e']);
if (inL && y > 50 && y < 76) add.push([x, y, mix(B.g(x, y), pedlar_C.rimLo, 0.4)]);
}
for (const [x, y, c] of add) B.d[y * B.w + x] = c;
}
function pedlar_tube(L, A, B, w0, w1, colour) {
const len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len;
const xs = [A[0], B[0]], ys = [A[1], B[1]], m = Math.max(w0, w1);
for (let y = Math.floor(Math.min(...ys) - m); y <= Math.max(...ys) + m; y++) for (let x = Math.floor(Math.min(...xs) - m); x <= Math.max(...xs) + m; x++) {
const px = x + 0.5 - A[0], py = y + 0.5 - A[1], s = px * ux + py * uy, o = -px * uy + py * ux;
if (s < -0.5 || s > len + 0.5) continue;
const f = pedlar_cl(s / len, 0, 1), w = (w0 + (w1 - w0) * f) / 2;
if (Math.abs(o) > w) continue;
L.p(x, y, colour(o / w * (ux >= 0 ? 1 : -1) * (uy >= 0 ? 1 : 1), f));
}
}
const pedlar_FACE = [
'.ccc34444455556....',
'.bcb3444455bcc5....',
'.bcbbbccc56cdc6....',
'.c3babbbb362235....',
'.43211112461125....',
'.4232EC1357EK36....',
'.42335544575666....',
'.33345654457666....',
'.323345443457665...',
'.333344432445776...',
'..333344324456876..',
'...23c33323332155..',
'...2cbcccdddeeeffe.',
'...2bcdddeeeffgggf.',
'....bcdedcb22cfgf..',
'....2cdc3456653e...',
'.....2c33455665....',
'......1b3d4e5e4....',
'.......1b2c3c3.....',
];
function pedlar_head(L, cx, b, blink) {
const R = pedlar_R, S = R.skin, Hr = R.hair, Ht = R.hat, C = pedlar_C;
const x0 = cx - 6, y0 = 26 - b;
pedlar_FACE.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch === '.') return;
let c;
if (ch >= '0' && ch <= '8') c = S[+ch];
else if (ch >= 'a' && ch <= 'h') c = Hr[ch.charCodeAt(0) - 97];
else if (ch === 'E') c = C.eye; else if (ch === 'C') c = C.catch; else if (ch === 'K') c = S[6]; else if (ch === 'X') c = C.mouth;
if (blink && (ch === 'E' || ch === 'C' || ch === 'K')) c = S[2];
L.p(x0 + i + (j < 9 ? 1 : 0), y0 + j, c);
}));
if (blink) for (const x of [5, 6, 11, 12]) L.p(x0 + x + 1, y0 + 6, S[4]);
const hx = cx + 4, hy = 23 - b, th = 0.075, ct = Math.cos(th), st = Math.sin(th);
const H = Layer(L.w, L.h);
const rot = (x, y) => [hx + x * ct - y * st, hy + x * st + y * ct];
H.poly([[-9.5, 1], [-9.5, -5], [-8.5, -8], [-4, -9], [-1, -8], [2, -10], [6.5, -9], [8.5, -6], [8.5, 1]].map(([x, y]) => rot(x, y)), Ht[3]);
H.with('in', Q => {
for (let y = hy - 12; y <= hy + 2; y++) for (let x = hx - 11; x <= hx + 10; x++) {
const n = ((x + 0.5 - hx) * ct + (y + 0.5 - hy) * st) / 9.5;
Q.p(x, y, Ht[n < -0.6 ? 1 : n < -0.1 ? 2 : n < 0.5 ? 3 : 4]);
}
const ln = (a, bb, c, d, col) => { const [x1, y1] = rot(a, bb), [x2, y2] = rot(c, d); Q.line(x1, y1, x2, y2, col); };
ln(-1, -8, 0, -4, Ht[1]); ln(1, -9, 2, -5, Ht[5]);
ln(5, -8, 6, -7, Ht[5]);
for (let k = -9; k <= 9; k++) { const [x, y] = rot(k, -2), [x2, y2] = rot(k, -1); Q.p(x, y, Ht[1]); Q.p(x2, y2, k > 3 ? Ht[2] : Ht[1]); }
for (let k = -8; k <= -6; k++) for (let j = -3; j <= 0; j++) { const [x, y] = rot(k, j); Q.p(x, y, Ht[0]); }
});
for (let y = hy - 4; y <= hy + 6; y++) for (let x = hx - 20; x <= hx + 20; x++) {
const ux = (x + 0.5 - hx) * ct + (y + 0.5 - hy) * st, uy = -(x + 0.5 - hx) * st + (y + 0.5 - hy) * ct;
const dx = ux / 18.5, dy = (uy - 0.6) / 2.6;
let inb = dx * dx + dy * dy <= 1;
if (!inb && ux >= 7 && ux <= 16 && uy >= 2.6 && uy < 3.6) inb = true; // the front droops over his brow
if (!inb && ux >= 10 && ux <= 14 && uy >= 3.6 && uy < 4.6) inb = true;
if (!inb && ux <= -14 && ux >= -18.5 && uy >= -1.5 && uy < -0.5) inb = true; // the back turns up
if (!inb) continue;
if (H.g(x, y) && uy <= 0.5) continue;
let k = dy < -0.1 ? (dx < -0.2 ? 2 : 3) : dx < -0.35 ? 1 : dx < 0.25 ? 2 : 4;
if (uy >= 2.6) k = dx > 0.35 ? 5 : 3;
H.p(x, y, Ht[k]);
}
{ const [x, y] = rot(-16, 1.5); H.d[Math.round(y) * H.w + Math.round(x)] = null; }
for (let k = 3; k <= 17; k++) { const [x, y] = rot(k, 0.6 + 2.6 * Math.sqrt(Math.max(0, 1 - (k / 18.5) ** 2))); const xi = Math.round(x), yi = Math.round(y); if (H.g(xi, yi)) H.p(xi, yi, Ht[6]); }
L.put(H);
}
function pedlar_bookAt(cx, b, lift) { const [x, y] = pedlar_map(cx, b)(27, 47); return [Math.round(x), Math.round(y) - lift]; }
function pedlar_farArm(L, cx, b, lift) {
const R = pedlar_R, C = R.cord, S = R.skin, Sh = R.shirt;
const m = pedlar_map(cx, b);
const [gx, gm] = pedlar_bookAt(cx, b, lift), bot = gm + 5;
const sA = m(18, 53), eA = m(23, 71);
pedlar_tube(L, sA, eA, 7, 7, (n, f) => C[n > 0.3 ? 3 : 2]);
const wA = [gx - 2, bot + 6];
pedlar_tube(L, eA, wA, 6, 5, (n, f) => f < 0.18 ? C[3] : f < 0.32 ? Sh[n > 0 ? 5 : 3] : S[n > 0.35 ? 5 : n > -0.35 ? 4 : 3]);
L.poly([[gx - 3, bot + 1], [gx + 3, bot + 1], [gx + 2, bot + 5], [gx - 2, bot + 6]], S[4]);
L.rect(gx, bot + 1, 3, 3, S[5]).p(gx + 2, bot + 1, S[6]).p(gx - 3, bot + 1, S[3]).p(gx - 2, bot + 5, S[3]);
}
function pedlar_book(L, cx, b, lift, page, spread) {
const R = pedlar_R, P = R.paper, K = R.bkR;
const [gx, gm] = pedlar_bookAt(cx, b, lift), top = gm - 6, bot = gm + 5;
L.poly([[gx - 10, top + 1], [gx, top + 2], [gx + 10, top], [gx + 10, bot - 1], [gx, bot + 1], [gx - 10, bot]], K[2]);
L.p(gx, bot + 1, K[1]).p(gx - 1, bot + 1, K[3]).p(gx + 1, bot + 1, K[3]);
const left = [[gx - 9, top + 1], [gx - 1, top + 2], [gx - 1, bot], [gx - 9, bot - 1]];
const right = [[gx + 1, top + 2], [gx + 9, top + 1], [gx + 9, bot - 2], [gx + 1, bot]];
L.poly(left, P[4]).poly(right, P[5]);
L.with('in', Q => {
for (let x = gx - 9; x <= gx + 9; x++) {
const near = Math.abs(x - gx) <= 1;
for (let y = top; y <= bot; y++) {
const c = Q.g(x, y); if (c !== P[4] && c !== P[5]) continue;
const ly = y - top;
if (near) Q.p(x, y, P[3]);
else if (ly >= 3 && ly <= bot - top - 3 && ly % 2 === 1 && ((x + ly * 3) % 7) !== 0 && Math.abs(x - gx) > 2 && Math.abs(x - gx) < 8) Q.p(x, y, c === P[5] ? P[3] : P[2]);
}
}
const wx = spread === 1 ? gx + 3 : gx - 7;
if (spread !== 2) Q.rect(wx, top + 3, 5, 5, P[3]).p(wx + 2, top + 4, P[2]).p(wx + 1, top + 5, P[2]).p(wx + 3, top + 5, P[2]).p(wx, top + 6, P[2]).p(wx + 4, top + 6, P[2]).rect(wx + 2, top + 6, 1, 2, P[4]);
});
if (page >= 0) {
const shapes = [
[[gx + 1, top + 2], [gx + 7, top - 1], [gx + 7, bot - 4], [gx + 1, bot]],
[[gx + 1, top + 1], [gx + 4, top - 4], [gx + 4, bot - 6], [gx + 1, bot]],
[[gx, top - 4], [gx + 1, top - 4], [gx + 1, bot], [gx, bot]],
[[gx - 1, top + 1], [gx - 4, top - 4], [gx - 4, bot - 6], [gx - 1, bot]],
[[gx - 1, top + 2], [gx - 7, top - 1], [gx - 7, bot - 4], [gx - 1, bot]],
];
const sh = shapes[page];
L.poly(sh, page === 2 ? P[6] : page < 2 ? P[5] : P[4]);
L.with('in', Q => { for (const [x, y] of sh) Q.p(x, y, P[3]); });
}
const S = R.skin;
L.rect(gx - 3, bot - 2, 2, 2, S[5]).p(gx - 3, bot - 2, S[6]).p(gx - 2, bot - 1, S[4]);
L.rect(gx + 2, bot - 2, 2, 2, S[5]).p(gx + 3, bot - 2, S[6]).p(gx + 2, bot - 1, S[4]);
}
function pedlar_bookShut(L, x0, y0) {
const K = pedlar_R.bkR, G = pedlar_R.gold, P = pedlar_R.paper;
L.rect(x0, y0, 11, 13, K[3]);
L.rect(x0, y0, 2, 13, K[2]).rect(x0, y0 + 1, 1, 12, K[1]);
L.rect(x0 + 10, y0 + 1, 1, 12, K[5]).rect(x0 + 2, y0 + 12, 8, 1, K[1]).rect(x0 + 2, y0 + 1, 8, 1, K[4]);
L.rect(x0 + 1, y0, 9, 1, P[5]).p(x0 + 10, y0, P[4]);
L.rect(x0 + 4, y0 + 3, 5, 1, G[2]).rect(x0 + 4, y0 + 10, 5, 1, G[1]).rect(x0 + 3, y0 + 3, 1, 8, G[1]).rect(x0 + 9, y0 + 3, 1, 8, G[3]);
L.p(x0 + 6, y0 + 6, G[5]).p(x0 + 6, y0 + 5, G[3]).p(x0 + 6, y0 + 7, G[2]).p(x0 + 5, y0 + 6, G[2]).p(x0 + 7, y0 + 6, G[3]);
L.p(x0, y0 + 3, G[2]).p(x0 + 1, y0 + 3, G[3]).p(x0, y0 + 9, G[2]).p(x0 + 1, y0 + 9, G[3]);
}
function pedlar_bookTurn(L, gx, gm, phase) {
const R = pedlar_R, P = R.paper, K = R.bkR, top = gm - 6, bot = gm + 5;
if (phase === 'shut') { pedlar_bookShut(L, gx - 5, top - 1); return; }
L.poly([[gx, top + 2], [gx + 10, top], [gx + 10, bot - 1], [gx, bot + 1]], K[2]);
L.poly([[gx + 1, top + 2], [gx + 9, top + 1], [gx + 9, bot - 2], [gx + 1, bot]], P[5]);
L.with('in', Q => {
for (let y = top + 4; y <= bot - 3; y += 2) for (let x = gx + 3; x <= gx + 7; x++) if (((x + y * 3) % 7) !== 0) Q.p(x, y, P[3]);
Q.rect(gx + 1, top, 1, bot - top + 1, P[3]);
});
if (phase === 'c1') {
L.poly([[gx, top + 1], [gx - 6, top - 3], [gx - 6, bot + 2], [gx, bot + 1]], K[3]);
L.with('in', Q => { Q.rect(gx - 6, top - 3, 1, bot - top + 6, K[5]); Q.line(gx - 4, top, gx - 4, bot, R.gold[2]); });
} else {
L.poly([[gx, top + 2], [gx - 10, top], [gx - 10, bot], [gx, bot + 1]], K[2]);
L.poly([[gx - 1, top + 2], [gx - 9, top + 1], [gx - 9, bot - 1], [gx - 1, bot]], R.bkB[4]);
L.with('in', Q => { for (let y = top + 2; y < bot; y++) for (let x = gx - 9; x < gx - 1; x++) if (((x * 3 + y * 5) % 7) === 0) Q.p(x, y, R.bkB[5]); else if (((x + y * 2) % 9) === 0) Q.p(x, y, R.bkB[2]); });
}
}
function pedlar_farHand(L, x, y) {
const S = pedlar_R.skin;
L.poly([[x - 3, y], [x + 3, y], [x + 2, y + 4], [x - 2, y + 5]], S[4]);
L.rect(x, y, 3, 3, S[5]).p(x + 2, y, S[6]).p(x - 3, y, S[3]).p(x - 2, y + 4, S[3]);
}
function pedlar_farPose(F, K, O, cx, b, far, lift) {
const R = pedlar_R, Cd = R.cord, S = R.skin, Sh = R.shirt, Bk = R.bkR, P = R.paper, m = pedlar_map(cx, b);
if (far === 'shut' || far === 'c1' || far === 'c3') {
pedlar_farArm(F, cx, b, lift);
const [gx, gm] = pedlar_bookAt(cx, b, lift);
pedlar_bookTurn(K, gx, gm, far);
return false;
}
const arm = (e, w) => {
const sA = m(18, 53), eA = m(e[0], e[1]), wA = w.length === 3 ? [w[0], w[1]] : m(w[0], w[1]);
pedlar_tube(F, sA, eA, 7, 7, n => Cd[n > 0.3 ? 3 : 2]);
pedlar_tube(F, eA, wA, 6, 5, (n, f) => f < 0.25 ? Cd[3] : f < 0.42 ? Sh[n > 0 ? 5 : 3] : S[n > 0.35 ? 5 : n > -0.35 ? 4 : 3]);
return wA.map(Math.round);
};
if (far === 'hug') {
const [bx, by] = m(4, 60).map(Math.round);
pedlar_bookShut(K, bx - 5, by - 6);
const [hx, hy] = arm([23, 71], [13, 66]);
F.poly([[hx - 1, hy - 5], [hx + 2, hy - 5], [hx + 2, hy + 2], [hx - 2, hy + 2]], S[4]);
F.rect(hx - 3, hy - 4, 2, 4, S[4]).p(hx - 3, hy - 4, S[5]).p(hx - 3, hy - 2, S[5]).p(hx - 3, hy - 1, S[3]);
F.p(hx + 1, hy - 5, S[5]).p(hx + 1, hy - 4, S[5]).p(hx - 1, hy + 1, S[3]);
return true;
}
if (far === 'raise') {
const [hx, hy] = arm([25, 71], [24, 60]);
pedlar_bookShut(K, hx - 5, hy - 13);
pedlar_farHand(F, hx, hy - 1);
return false;
}
if (far === 'down') {
const [hx, hy] = arm([27, 72], [31, 81]);
K.poly([[hx - 7, hy - 3], [hx + 6, hy - 5], [hx + 8, hy - 2], [hx - 5, hy]], Bk[3]);
K.line(hx - 5, hy, hx + 8, hy - 2, P[4]).line(hx - 7, hy - 3, hx + 6, hy - 5, Bk[5]);
K.p(hx - 5, hy + 1, Bk[1]).line(hx - 4, hy + 1, hx + 8, hy - 1, Bk[1]);
F.rect(hx - 2, hy - 5, 5, 3, S[4]).rect(hx - 1, hy - 6, 4, 1, S[5]).p(hx + 3, hy - 4, S[5]);
return false;
}
if (far === 'slap') {
const y = 95, x0 = cx + 24, w = 15;
arm([26, 74], [cx + 31, 89, 0]);
O.rect(x0, y - 3, w, 1, Bk[5]).rect(x0, y - 2, w, 1, Bk[3]).rect(x0 + 1, y - 1, w - 2, 1, P[4]).rect(x0, y, w, 1, Bk[1]);
O.p(x0, y - 1, Bk[2]).p(x0 + w - 1, y - 1, Bk[2]).rect(x0 + 3, y - 3, 1, 2, R.gold[3]).rect(x0 + 2, y - 1, 2, 1, P[5]);
O.rect(x0 - 1, y + 1, w + 2, 1, R.cloth[1]);
O.poly([[x0 + 4, y - 3], [x0 + 6, y - 6], [x0 + 11, y - 6], [x0 + 13, y - 3]], S[4]);
O.rect(x0 + 6, y - 6, 5, 1, S[5]).p(x0 + 10, y - 5, S[6]).p(x0 + 11, y - 5, S[5]);
for (const x of [x0 + 5, x0 + 7, x0 + 9, x0 + 11]) O.p(x, y - 3, S[3]);
return false;
}
return false;
}
const pedlar_NEAR = {
strap: { e: [-31, 70], w: [-19, 61], hand: 'grip' },
low: { e: [-31, 71], w: [-27, 83], hand: 'hang' },
rise: { e: [-33, 69], w: [-27, 59], hand: 'fist' },
wag: { e: [-25, 74], w: [-15, 58], hand: 'finger', tilt: 0 },
wagL: { e: [-25, 74], w: [-19, 58], hand: 'finger', tilt: -2 },
wagR: { e: [-25, 74], w: [-11, 58], hand: 'finger', tilt: 2 },
};
function pedlar_nearPose(L, cx, b, key) {
const R = pedlar_R, C = R.cord, S = R.skin, Sh = R.shirt, q = pedlar_NEAR[key], m = pedlar_map(cx, b);
const sA = m(-20, 51), eA = m(q.e[0], q.e[1]), wA = m(q.w[0], q.w[1]);
pedlar_tube(L, sA, eA, 9, 8, n => n < 0.15 ? C[2] : n < 0.62 ? C[3] : C[0]);
pedlar_tube(L, eA, wA, 8, 6, (n, f) => {
const top = n > 0.4, bot = n < -0.45;
if (f < 0.45) return top ? C[4] : bot ? C[1] : C[2];
if (f < 0.66) return top ? Sh[5] : bot ? Sh[2] : Sh[4];
return top ? S[5] : bot ? S[2] : S[4];
});
const px = eA[0] - 2, py = eA[1] - 1;
L.ell(px, py, 2.4, 3.3, R.strap[3]);
L.with('in', Q => { Q.ell(px - 0.6, py - 0.8, 1.4, 2, R.strap[4]); });
for (const [i, j] of [[-2, -2], [-3, 0], [-2, 2], [0, 3], [1, -3]]) L.p(px + i, py + j, R.strap[1]);
const hx = Math.round(wA[0]), hy = Math.round(wA[1]);
if (q.hand === 'grip') {
L.rect(hx - 2, hy - 2, 5, 4, S[4]).rect(hx - 1, hy - 2, 4, 1, S[5]).p(hx + 2, hy - 1, S[5]).p(hx + 1, hy - 2, S[6]);
L.p(hx - 1, hy, S[3]).p(hx + 1, hy, S[3]).rect(hx - 2, hy + 1, 5, 1, S[2]).p(hx - 3, hy, S[4]).p(hx - 3, hy - 1, S[3]);
} else if (q.hand === 'hang') {
L.rect(hx - 2, hy, 4, 5, S[4]).rect(hx + 1, hy, 1, 4, S[5]).rect(hx - 2, hy + 4, 4, 1, S[2]).p(hx - 1, hy + 3, S[3]).p(hx, hy + 3, S[3]);
} else if (q.hand === 'fist') {
L.rect(hx - 2, hy - 3, 5, 4, S[4]).rect(hx - 1, hy - 3, 4, 1, S[5]).p(hx + 2, hy - 2, S[5]).rect(hx - 2, hy, 5, 1, S[2]);
} else {
const t = q.tilt;
L.rect(hx - 2, hy - 4, 5, 5, S[4]);
L.p(hx - 2, hy - 4, S[3]).p(hx + 1, hy - 4, S[5]).p(hx + 2, hy - 4, S[4]).p(hx + 1, hy - 3, S[3]).p(hx + 2, hy - 3, S[5]);
L.p(hx - 2, hy - 2, S[4]).p(hx - 1, hy - 2, S[6]).p(hx, hy - 2, S[6]).p(hx + 1, hy - 2, S[5]).p(hx + 2, hy - 2, S[5]);
L.p(hx - 2, hy - 1, S[3]).p(hx - 1, hy - 1, S[3]).rect(hx - 2, hy, 5, 1, S[2]);
for (let j = 5; j <= 11; j++) {
const x = hx - 1 + Math.round(t * (j - 5) / 6);
L.p(x, hy - j, S[5]).p(x + 1, hy - j, j > 8 ? S[7] : S[6]);
}
L.p(hx - 1 + t, hy - 12, S[5]).p(hx + t, hy - 12, S[6]);
}
}
function pedlar_legs(L, cx, s) {
const Hd = pedlar_R.hat, m = pedlar_map(cx, 0);
pedlar_tube(L, m(5, 88), m(5 - s, 126), 9, 8, n => n < -0.45 ? Hd[5] : n > 0.5 ? Hd[1] : Hd[3]);
pedlar_tube(L, m(-8, 88), m(-8 + s, 126), 10, 9, n => n < -0.45 ? Hd[6] : n > 0.5 ? Hd[2] : Hd[4]);
L.with('in', Q => { for (const [hx, k, c] of [[5, -s, Hd[2]], [-8, s, Hd[3]]]) { const a = m(hx + 1, 92), z = m(hx + 1 + k, 126); Q.line(a[0], a[1], z[0], z[1], c); } });
}
function pedlar_ground(L, W, H, cx) {
const S = pedlar_R.stone;
const rows = [[97, 3, 6], [100, 3, 7], [103, 4, 8], [107, 4, 9], [111, 4, 10], [115, 5, 11]];
rows.forEach(([ry, rh, rw], ri) => {
for (let x = 0; x < W; x++) {
const off = (ri & 1) ? Math.floor(rw / 2) : 0, col = Math.floor((x - cx + 600 + off) / rw), u = (x - cx + 600 + off) % rw;
const q = pedlar_hash(col, ri, 11) % 7, k = q < 2 ? 1 : q < 5 ? 2 : 3;
for (let v = 0; v < rh; v++) {
const y = ry + v;
let c;
if (u === rw - 1 || v === rh - 1) c = S[0];
else if ((u === 0 || u === rw - 2) && v === 0) c = S[0];
else c = S[v === 0 ? k + 1 : u === rw - 2 || v === rh - 2 ? Math.max(0, k - 1) : k];
L.p(x, y, c);
}
}
});
const sx0 = cx - 88, sx1 = cx + 92;
for (let x = sx0 - 3; x < sx1 + 3; x++) for (let y = 104; y < H; y++) { const c = L.g(x, y); if (c) L.p(x, y, pedlar_bump(c, -2)); }
}
function pedlar_stall(L, W, H, cx) {
const R = pedlar_R, Cl = R.cloth, S = R.stone, Wd = R.wood, C = pedlar_C;
const sx0 = cx - 88, sx1 = cx + 92;
const hemAt = x => {
let h = 112 + Math.round(1.2 * Math.sin((x - cx) * 0.33 + 0.5 * Math.sin((x - cx) * 0.11)));
const e = Math.min(x - sx0, sx1 - 1 - x);
if (e < 10) h += Math.round((10 - Math.max(0, e)) * 0.5);
return h;
};
for (const lx of [sx0 + 8, sx1 - 9]) { L.line(lx - 4, 106, lx + 3, H - 1, Wd[2]); L.line(lx + 3, 106, lx - 4, H - 1, Wd[1]); }
L.rect(sx0, 95, sx1 - sx0, 2, Cl[4]);
const K = R.kerch, G = R.gold;
for (let x = sx0 - 4; x < sx1 + 4; x++) {
let top = 97, hem;
if (x < sx0) { const d = sx0 - x; top = 97 + d * 4; hem = 117 + (d >= 4 ? 1 : 0); }
else if (x >= sx1) { const d = x - sx1 + 1; top = 97 + d * 4; hem = 117 + (d >= 4 ? 1 : 0); }
else hem = hemAt(x);
const e0 = x - sx0, e1 = sx1 - 1 - x, m = ((x - cx) % 8 + 8) % 8;
for (let y = top; y <= hem; y++) {
let f;
if (e0 < 12) f = Math.sin(e0 * 0.8 - (y - 97) * 0.45);
else if (e1 < 12) f = Math.sin(e1 * 0.8 - (y - 97) * 0.45);
else f = Math.sin((x - cx) * 0.33 + 0.5 * Math.sin((x - cx) * 0.11));
let k = f > 0.55 ? 4 : f > -0.15 ? 3 : f > -0.65 ? 2 : 1;
const sh = f > 0.55 ? 1 : f < -0.65 ? -1 : 0, fh = hem - y;
let c = Cl[k];
if (y === top && x >= sx0 && x < sx1) c = Cl[5];
else if (fh === 0) c = Cl[0];
else if (fh === 1) c = Cl[Math.max(0, k - 1)];
else if (fh === 2 || fh === 8) c = Cl[1];
else if (fh === 3 || fh === 7) c = K[1 + sh];
else if (fh === 6 || fh === 4) c = m === 3 || m === 4 ? K[1 + sh] : G[1 + sh];
else if (fh === 5) c = m === 2 || m === 5 ? K[1 + sh] : m === 3 || m === 4 ? G[Math.max(0, sh)] : G[1 + sh];
L.p(x, y, c);
}
if (((x - cx) & 1) === 0 && hem + 2 < H) L.p(x, hem + 1, Cl[2]).p(x, hem + 2, Cl[1]);
}
pedlar_crate(L, cx - 168, 94, 28, 15, 1);
pedlar_basket(L, cx - 125, 95, 2);
pedlar_stack(L, cx - 112, 112, [[17, 3, R.bkO], [15, 3, R.bkR], [16, 3, R.bkB]]);
pedlar_stack(L, cx + 98, 112, [[18, 3, R.bkP], [16, 4, R.bkG], [17, 3, R.bkO], [14, 3, R.bkR]]);
pedlar_basket(L, cx + 129, 96, 4);
pedlar_crate(L, cx + 144, 93, 26, 16, 3);
if (W > cx + 186) pedlar_cart(L, cx + 186);
pedlar_crate(L, cx - 232, 95, 26, 14, 5);
pedlar_basket(L, cx - 196, 96, 6);
pedlar_stack(L, cx - 33, 96, [[22, 3, R.bkG], [20, 3, R.bkO], [23, 4, R.bkB]]);
const tx = cx - 49;
L.rect(tx, 89, 13, 7, R.bkB[3]).rect(tx, 89, 13, 1, R.bkB[5]).rect(tx, 95, 13, 1, R.bkB[1]).rect(tx + 12, 89, 1, 7, R.bkB[2]);
L.rect(tx + 1, 91, 11, 1, R.gold[2]);
L.poly([[tx, 89], [tx + 13, 89], [tx + 12, 84], [tx + 1, 84]], R.bkB[2]);
L.rect(tx + 1, 84, 11, 1, R.bkB[4]).rect(tx + 2, 88, 9, 1, R.brass[5]).p(tx + 4, 87, R.brass[6]).p(tx + 7, 88, R.brass[4]);
L.rect(tx + 5, 92, 3, 2, R.brass[3]).p(tx + 6, 92, R.brass[5]);
const px = cx - 65;
const tiles = [[0, 92, 0], [4, 92, 2], [8, 92, 5], [2, 88, 1], [6, 88, 3], [4, 84, 4], [11, 93, 0]];
for (const [dx, y, k] of tiles) {
const c = C.pw[k], x = px + dx;
L.rect(x, y, 4, 4, mix(c, '#1a1426', 0.38)).rect(x, y, 4, 3, mix(c, '#1a1426', 0.16)).rect(x, y, 4, 1, mix(c, '#fff4e0', 0.18));
L.p(x + 1, y + 1, mix(c, '#231c2c', 0.6)).p(x + 2, y + 1, mix(c, '#231c2c', 0.6));
}
pedlar_stack(L, cx - 86, 96, [[19, 3, R.bkR], [17, 4, R.bkP], [20, 3, R.bkG], [18, 3, R.bkO], [16, 3, R.bkB]]);
pedlar_stack(L, cx + 57, 96, [[18, 3, R.bkB], [17, 4, R.bkR], [19, 3, R.bkO], [15, 3, R.bkP]]);
pedlar_upright(L, cx + 78, 96, [[4, 12, R.bkG, 0], [4, 13, R.bkB, 0], [5, 11, R.bkR, 1]]);
const ox = cx + 14;
L.poly([[ox, 95], [ox + 6, 93], [ox + 12, 95]], R.paper[5]).rect(ox, 95, 13, 1, R.paper[3]).p(ox + 6, 94, R.paper[3]);
}
function pedlar_crate(L, x, top, w, h, seed) {
const R = pedlar_R, Wd = R.wood, books = [R.bkR, R.bkG, R.bkB, R.bkO, R.bkP];
for (let bx = x + 2, i = 0; bx < x + w - 3; i++) {
const q = pedlar_hash(seed, i, 5), bw = 2 + q % 3, bh = 3 + (q >>> 3) % 5, r = books[(q >>> 6) % 5];
if (bx + bw > x + w - 2) break;
L.rect(bx, top - bh, bw, bh + 1, r[3]).rect(bx, top - bh, 1, bh, r[4]).rect(bx, top - bh, bw, 1, r[5]);
if (bh > 4) L.rect(bx, top - bh + 2, bw, 1, R.gold[2]);
bx += bw;
}
for (let y = top; y < top + h; y++) for (let xx = x; xx < x + w; xx++) {
const v = (y - top) % 5, pl = Math.floor((y - top) / 5);
let c = v === 4 ? Wd[1] : v === 0 ? Wd[5] : Wd[4 - (pl & 1)];
if (xx < x + 2 || xx >= x + w - 2) c = v === 0 && y === top ? Wd[5] : xx === x || xx === x + w - 1 ? Wd[2] : Wd[3];
else if (v !== 4 && pedlar_hash(xx, y, seed) % 11 === 0) c = Wd[3];
L.p(xx, y, c);
}
L.rect(x, top + h, w, 1, R.stone[0]);
}
function pedlar_cart(L, x0) {
const R = pedlar_R, Wd = R.wood, I = R.iron, S = R.stone;
for (let x = x0 - 1; x < x0 + 46; x++) for (let y = 115; y < 120; y++) if (x < x0 + 36 + (y - 115) * 3) L.p(x, y, S[0]);
L.line(x0 + 38, 92, x0 + 64, 111, Wd[1], 2);
pedlar_stack(L, x0 + 5, 90, [[14, 3, R.bkR], [12, 3, R.bkG], [13, 4, R.bkO]]);
pedlar_upright(L, x0 + 21, 90, [[3, 9, R.bkB, 0], [4, 10, R.bkP, 0], [4, 8, R.bkR, 1]]);
L.ell(x0 + 33, 86, 5, 3.5, R.cloth[4]).ell(x0 + 32, 85, 3, 2, R.cloth[5]).p(x0 + 29, 86, R.cloth[2]).p(x0 + 33, 85, R.cloth[6]);
for (let y = 88; y < 100; y++) for (let x = x0; x < x0 + 40; x++) {
const v = y - 88;
let c = v === 0 ? Wd[6] : v === 11 ? Wd[1] : v % 4 === 3 ? Wd[2] : (pedlar_hash(x >> 2, y, 3) % 4 === 0 ? Wd[3] : Wd[4]);
if (x === x0 || x === x0 + 39) c = v === 0 ? Wd[5] : Wd[2];
L.p(x, y, c);
}
for (const sx of [x0 + 1, x0 + 36]) { L.rect(sx, 89, 3, 10, I[2]).rect(sx, 89, 3, 1, I[4]).p(sx + 1, 92, I[5]).p(sx + 1, 96, I[5]); }
L.rect(x0 + 3, 100, 2, 13, Wd[2]).rect(x0 + 3, 100, 1, 13, Wd[3]);
const wx = x0 + 22, wy = 104, r = 11;
for (let y = wy - r - 1; y <= wy + r + 1; y++) for (let x = wx - r - 1; x <= wx + r + 1; x++) {
const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy);
if (d > r + 0.5) continue;
if (d > r - 0.6) L.p(x, y, y < wy ? I[4] : I[2]);
else if (d > r - 2.4) L.p(x, y, y < wy - 4 ? Wd[5] : Wd[3]);
}
for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.2; L.line(wx + Math.cos(a) * 2.5, wy + Math.sin(a) * 2.5, wx + Math.cos(a) * (r - 2), wy + Math.sin(a) * (r - 2), Math.sin(a) < 0 ? Wd[4] : Wd[3]); }
L.ell(wx, wy, 2.6, 2.6, Wd[2]).p(wx, wy, I[5]).p(wx - 1, wy - 1, I[4]);
L.line(x0 + 39, 94, x0 + 66, 115, Wd[4], 2);
L.line(x0 + 40, 94, x0 + 67, 115, Wd[2]).line(x0 + 39, 93, x0 + 66, 114, Wd[5]);
}
function pedlar_basket(L, cxb, top, seed) {
const R = pedlar_R, Wk = R.wick, books = [R.bkB, R.bkO, R.bkR, R.bkG, R.bkP];
for (let i = 0; i < 5; i++) {
const q = pedlar_hash(seed, i, 9), bw = 3 + q % 2, bh = 5 + (q >>> 4) % 5, r = books[(q >>> 7) % 5], bx = cxb - 8 + i * 3 + (q % 2);
const lean = i === 0 ? -1 : i === 4 ? 1 : 0;
for (let j = 0; j <= bh; j++) L.rect(bx + Math.round(lean * j / 4), top - j, bw, 1, j === bh ? r[5] : r[3]);
L.p(bx, top - 1, r[4]);
}
for (let y = top; y < top + 14; y++) {
const s = (y - top) / 14, hw = 9 - s * 1.6;
for (let x = Math.round(cxb - hw); x <= Math.round(cxb + hw); x++) {
const n = (x + 0.5 - cxb) / hw, row = (y - top) % 3, st = ((x + Math.floor((y - top) / 3) * 2) % 4 + 4) % 4;
let k = row === 2 ? 2 : st < 2 ? 5 : 4;
if (n > 0.55) k -= 1; if (n < -0.75) k -= 1;
L.p(x, y, Wk[k]);
}
}
for (let x = cxb - 10; x <= cxb + 10; x++) L.p(x, top, Wk[(x & 1) ? 6 : 5]).p(x, top + 1, Wk[3]);
L.rect(cxb - 7, top + 14, 15, 1, R.stone[0]);
}
function pedlar_ambient(L, W, cx, t, T) {
const C = pedlar_C;
const h = pedlar_HOUSES[2], chx = cx + h.a + h.chimney, chy = h.roof - 10;
if (chx > 96 && chx < W) for (let k = 0; k < 7; k++) {
const p = ((t / 3400 + k / 7) % 1 + 1) % 1;
const x = Math.round(chx + 1 + p * 7 + Math.sin(p * 7 + k * 1.3) * 1.2), y = Math.round(chy - 1 - p * 16);
const c = L.g(x, y); if (c) L.p(x, y, mix(c, '#9a8ea0', 0.4 * (1 - p)));
if (p < 0.45) { const c2 = L.g(x + 1, y); if (c2) L.p(x + 1, y, mix(c2, '#9a8ea0', 0.22)); }
}
if ((((t % 47000) + 47000) % 47000) > 39500) {
for (const [wx, wy, st] of pedlar_windows(cx, pedlar_HOUSES[5], 5)) if (st === 4) L.rect(wx, wy, 4, 6, C.lit).rect(wx + 1, wy + 1, 2, 2, '#1c1418');
}
const fc = cx - 104, by = 92, ft = Math.floor(t / 90);
for (let y = by - 17; y < by - 9; y++) {
if ((y * 3 + ft) % 6 === 0) L.p(fc - 5, y, '#9494b8');
if ((y * 3 + ft + 3) % 6 === 0) L.p(fc + 5, y, '#9494b8');
}
const rp = Math.floor(t / 300) % 4;
L.p(fc - 6 + rp, by - 8, '#4c4268').p(fc + 3 - rp, by - 8, '#4c4268');
pedlar_pigeon(L, cx - 140, 49, T.pigeon);
}
function pedlar_stack(L, x, base, books) {
const G = pedlar_R.gold;
let y = base;
books.forEach(([w, h, r], i) => {
const bx = x + ((i * 3) % 4) - 1;
y -= h;
L.rect(bx, y, w, h, r[3]).rect(bx, y, w, 1, r[5]).rect(bx, y + h - 1, w, 1, r[1]).rect(bx + w - 1, y, 1, h, r[2]).rect(bx, y, 1, h, r[4]);
if (h >= 3) { L.rect(bx + 2, y + 1, 1, h - 2, G[3]); L.rect(bx + w - 4, y + 1, 1, h - 2, G[2]); }
});
}
function pedlar_upright(L, x, base, books) {
const G = pedlar_R.gold;
books.forEach(([w, h, r, lean]) => {
if (lean) {
L.poly([[x, base], [x + w, base], [x + w + 4, base - h + 1], [x + 4, base - h]], r[3]);
L.line(x, base - 1, x + 4, base - h, r[5]);
L.line(x + 2, base - 4, x + 5, base - 9, G[3]);
} else {
L.rect(x, base - h, w, h, r[3]).rect(x, base - h, 1, h, r[5]).rect(x + w - 1, base - h, 1, h, r[1]).rect(x, base - h, w, 1, r[4]);
L.rect(x + 1, base - h + 2, w - 2, 1, G[3]).rect(x + 1, base - 3, w - 2, 1, G[2]);
}
x += w;
});
}
function pedlar_flat(L, x, base, w, r) {
const P = pedlar_R.paper;
L.rect(x, base - 3, w, 1, r[4]).rect(x, base - 2, w, 2, r[2]).rect(x + 1, base - 2, w - 2, 1, P[4]).rect(x + 1, base - 1, w - 2, 1, P[3]);
L.p(x, base - 3, r[5]);
}
function pedlar_lamp(L, lx) {
const B = pedlar_R.brass;
const F = Layer(L.w, L.h);
F.ell(lx, 94.5, 6, 1.8, B[2]).rect(lx - 5, 94, 6, 1, B[5]).rect(lx + 1, 94, 4, 1, B[3]).rect(lx - 4, 96, 9, 1, B[1]);
F.rect(lx - 2, 91, 5, 3, B[2]).rect(lx - 2, 91, 1, 3, B[4]).rect(lx + 2, 91, 1, 3, B[1]);
F.rect(lx - 1, 74, 2, 17, B[1]).rect(lx - 1, 74, 1, 17, B[3]).p(lx - 1, 74, B[1]).p(lx - 1, 75, B[2]);
F.rect(lx - 2, 85, 4, 2, B[2]).p(lx - 2, 85, B[4]).rect(lx - 2, 79, 4, 1, B[2]).p(lx - 2, 79, B[4]);
F.ell(lx, 71, 5, 2.7, B[2]);
F.with('in', Q => { Q.rect(lx - 5, 69, 4, 2, B[5]).rect(lx - 5, 69, 2, 1, B[7]).rect(lx - 4, 72, 9, 2, B[1]).rect(lx + 2, 69, 3, 2, B[3]); });
F.poly([[lx - 4, 70], [lx - 7, 68], [lx - 6, 67], [lx - 3, 69]], B[5]);
F.poly([[lx + 4, 70], [lx + 7, 68], [lx + 6, 67], [lx + 3, 69]], B[2]);
F.rect(lx, 60, 1, 8, B[3]).rect(lx - 1, 60, 1, 8, B[4]);
F.p(lx - 1, 57, B[4]).p(lx + 1, 57, B[2]).p(lx, 56, B[5]).p(lx, 58, B[2]).p(lx - 1, 58, B[3]).p(lx + 1, 58, B[2]).p(lx - 1, 56, B[3]).p(lx + 1, 56, B[2]);
F.rect(lx - 3, 62, 7, 1, B[3]).p(lx - 3, 62, B[5]);
for (let j = 0; j < 3; j++) { F.p(lx - 3, 63 + j, (j & 1) ? B[3] : B[2]); F.p(lx + 3, 63 + j, (j & 1) ? B[2] : B[1]); }
F.rect(lx - 4, 66, 2, 1, B[5]).p(lx + 3, 66, B[2]).p(lx + 4, 66, B[1]);
F.outlineSel(0.62);
L.put(F);
}
function pedlar_flame(L, x, y, fk, jolt) {
const C = pedlar_C;
const sw = jolt === 1 ? -1 : jolt === 2 ? 1 : [0, 0, 1, 0, -1, 0, 0, 1][fk % 8], tall = jolt === 2 ? 1 : jolt === 1 ? 0 : [0, 1, 0, 0, 1, 0, 1, 0][(fk * 3) % 8];
const fx = Math.floor(x);
for (const [i, j] of [[-2, -2], [2, -2], [-2, 0], [2, 0], [0, -5], [-1, -4], [1, -4], [-3, -1], [3, -1]]) { const c = L.g(fx + i, y + j); if (c) L.p(fx + i, y + j, mix(c, '#ffb050', 0.28)); }
L.p(fx, y + 1, C.flb).p(fx, y, C.fl2).p(fx - 1, y, C.fl3).p(fx + 1, y, C.fl3);
L.p(fx - 1, y - 1, C.fl1).p(fx, y - 1, C.fl0).p(fx + 1, y - 1, C.fl1);
L.p(fx - 1, y - 2, C.fl2).p(fx, y - 2, C.fl0).p(fx + 1, y - 2, C.fl2);
L.p(fx + (sw < 0 ? -1 : 0), y - 3, C.fl1).p(fx + (sw > 0 ? 1 : 0), y - 3, C.fl1);
L.p(fx + sw, y - 4, C.fl2);
if (tall) L.p(fx + sw, y - 5, C.fl3);
}
function pedlar_pigeon(L, x, y, st) {
if (x < 2 || x > L.w - 8) return;
const c0 = '#1c1a26', c1 = '#2a2836', c2 = '#3a3848', ir = '#3a4a50';
const sx = st === 2 ? x + 1 : x;
L.rect(sx, y - 3, 5, 2, c1).rect(sx + 1, y - 4, 3, 1, c1).p(sx, y - 2, c0).p(sx + 5, y - 3, c0);
L.rect(sx + 1, y - 3, 3, 1, c2).p(sx + 2, y - 4, ir);
if (st === 1) L.p(sx, y - 5, c1).p(sx - 1, y - 5, c0); else L.p(sx + 4, y - 5, c1).p(sx + 5, y - 5, c0);
L.p(sx + 1, y - 1, c0).p(sx + 3, y - 1, c0);
}
function door_pedlar(W, H, p) {
const out = Layer(W, H);
if (!(p < 1)) return out;
const D = pedlar_memo(`door|${W}|${H}`, () => pedlar_doorBuild(W, H));
const R0 = 0.16;
let th = 0, drop = 0;
if (p <= 0) th = 0;
else if (p < R0) { th = 0.2 * Math.sin(Math.PI * p / R0); drop = p > 0.11 ? 1 : 0; }
else { const q = (p - R0) / (1 - R0); th = Math.PI / 2 * (1 - (1 - q) * (1 - q)); }
if (th <= 0) { for (let i = 0; i < out.d.length; i++) out.d[i] = D.flat.d[i]; return out; }
const c = Math.cos(th), s = Math.sin(th), Dd = 1.4 * Math.max(W, H), d = out.d;
const lit = s > 0.3 ? 3 : 2, dark = s > 0.6 ? 0 : s > 0.2 ? 1 : 2;
for (const side of D.sides) {
let X = side.dir > 0 ? 0 : W, Z = 0;
side.leaves.forEach((lf, k) => {
const X1 = X + side.dir * lf.w * c, Z1 = Z + (k % 2 ? -1 : 1) * lf.w * s;
const s0 = Dd / (Dd + Z), s1 = Dd / (Dd + Z1);
const a = W / 2 + (X - W / 2) * s0, b = W / 2 + (X1 - W / 2) * s1;
const faceR = (side.dir > 0) === (k % 2 === 0), tex = D.tex[faceR ? lit : dark].d;
const lo = Math.min(a, b), hi = Math.max(a, b), rt = D.rt, rb = D.rb;
for (let x = Math.max(0, Math.ceil(lo - 0.5)); x < Math.min(W, Math.ceil(hi - 0.5)); x++) {
let u = (x + 0.5 - a) / (b - a); u = u < 0 ? 0 : u > 0.9999 ? 0.9999 : u;
const sc = s0 + (s1 - s0) * u, uw = (u * lf.w) | 0;
const tx = side.dir > 0 ? lf.x0 + uw : lf.x0 + lf.w - 1 - uw;
const half = H / 2 * sc, y0 = Math.max(0, Math.round(H / 2 - half)), y1 = Math.min(H, Math.round(H / 2 + half));
for (let y = y0; y < y1; y++) {
const t = y - y0 < rt ? y - y0 : y1 - y <= rb ? H - (y1 - y) : y;
const yy = y + drop; if (yy < H) d[yy * W + x] = tex[t * W + tx];
}
}
X = X1; Z = Z1;
});
}
return out;
}
function pedlar_doorBuild(W, H) {
const L = Layer(W, H), half = Math.floor(W / 2), n = Math.max(1, Math.round(half / 72));
const sides = [{ dir: 1, leaves: [] }, { dir: -1, leaves: [] }];
for (let k = 0; k < n; k++) {
const a = Math.round(k * half / n), z = Math.round((k + 1) * half / n);
sides[0].leaves.push({ x0: a, w: z - a });
const ra = W - Math.round((k + 1) * (W - half) / n), rz = W - Math.round(k * (W - half) / n);
sides[1].leaves.push({ x0: ra, w: rz - ra });
}
sides[0].leaves.forEach((lf, k) => pedlar_leaf(L, lf.x0, lf.w, H, { W, hingeL: k === 0, foldL: k > 0, foldR: k < n - 1, meetR: k === n - 1, broken: k === n - 1, seed: k + 1 }));
sides[1].leaves.forEach((lf, k) => pedlar_leaf(L, lf.x0, lf.w, H, { W, hingeR: k === 0, foldR: k > 0, foldL: k < n - 1, meetL: k === n - 1, espag: k === n - 1, seed: 11 + k }));
const tex = [-2, -1, 0, 1].map(k => { if (!k) return L; const T = Layer(W, H); for (let i = 0; i < T.d.length; i++) T.d[i] = pedlar_bump(L.d[i], k); return T; });
const g = pedlar_leafRows(H);
return { flat: L, tex, sides, rt: g.tr + 1, rb: g.br + 1 };
}
function pedlar_leafRows(H) {
const tr = pedlar_cl(Math.round(H * 0.045), 4, 10), br = pedlar_cl(Math.round(H * 0.08), 6, 17);
const mt = Math.round(H * 0.5) - 3, mh = pedlar_cl(Math.round(H * 0.04), 4, 8);
return { tr, br, mt, mh, fields: [[tr + 1, mt - 1], [mt + mh + 1, H - br - 1]] };
}
function pedlar_leaf(L, x0, w, H, o) {
const G = pedlar_R.door, Wd = pedlar_R.dwood, I = pedlar_R.iron, rn = rnd(o.seed * 977 + w * 13 + H);
const sw = pedlar_cl(Math.round(w * 0.1), 3, 7), { tr, br, mt, mh, fields } = pedlar_leafRows(H);
const x1 = x0 + w;
for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) L.p(x, y, G[5]);
const rail = (y, h) => {
L.rect(x0, y, w, h, G[5]).rect(x0, y, w, 1, G[7]).rect(x0, y + h - 1, w, 1, G[3]);
for (let j = 2; j < h - 2; j += 2) { const gx = x0 + 3 + (pedlar_hash(j, y, o.seed) % Math.max(1, w - 14)); L.rect(gx, y + j, 4 + (pedlar_hash(y, j, o.seed) % 7), 1, G[4]); }
};
rail(0, tr); rail(mt, mh); rail(H - br, br);
L.rect(x0, H - 2, w, 2, G[2]);
for (const sx of [x0, x1 - sw]) {
L.rect(sx, 0, sw, H, G[5]).rect(sx, 0, 1, H, G[3]).rect(sx + sw - 1, 0, 1, H, G[7]);
for (let y = 4; y < H - 8; y += 9) { const gx = sx + 1 + (pedlar_hash(sx, y, o.seed) % Math.max(1, sw - 2)); L.rect(gx, y + (pedlar_hash(y, sx, 3) % 5), 1, 3 + (pedlar_hash(sx, y, 9) % 5), G[4]); }
}
const A = pedlar_R.amber, W = o.W;
const field = (ya, yb, broken) => {
const fx0 = x0 + sw, fx1 = x1 - sw;
let j = 0;
for (let y = ya; y < yb; y++, j++) {
const r = j % 4, slat = Math.floor(j / 4), q = pedlar_hash(slat, o.seed, 5) % 9, dk = (q === 0 ? -1 : q === 8 ? 1 : 0) + (y < H * 0.15 ? -1 : 0);
for (let x = fx0; x < fx1; x++) {
let c;
if (r === 3 || (broken === slat && x > fx0 + 1 && x < fx1 - 2)) {
const v = 1 - Math.hypot((x + 0.5 - W * 0.56) / (W * 0.5), (y + 0.5 - H * 0.58) / (H * 0.55));
const th = ((pedlar_BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16 - 0.5) * 0.12, vv = v + th;
const lv = vv > 0.62 ? 4 : vv > 0.36 ? 3 : vv > 0.1 ? 2 : 1;
c = A[lv];
if (broken === slat && r !== 3) c = A[Math.min(5, lv + (r === 0 ? -1 : 1))];
} else {
let k = (r === 0 ? 8 : r === 1 ? 6 : 5) + dk;
if (x >= fx1 - 2) k -= 2;             // in the shadow of the right stile
if (x === fx0) k += 1;
c = G[pedlar_cl(k, 0, 10)];
}
L.p(x, y, c);
}
}
for (let i = 0; i < Math.round((yb - ya) / 14); i++) {
const s = Math.floor(Math.pow(rn(), 0.6) * ((yb - ya) >> 2)), y = ya + s * 4;
if (s === broken) continue;
const cx = rn() < 0.5 ? fx0 + Math.floor(rn() * 6) : fx0 + 3 + Math.floor(rn() * (fx1 - fx0 - 8)), cw = 3 + Math.floor(rn() * 5);
L.rect(cx, y, cw, 1, Wd[5]).p(cx + cw - 1, y, Wd[4]).rect(cx, y + 1, cw - 1, 1, G[4]);
}
L.rect(fx0, ya - 1, fx1 - fx0, 1, G[0]).rect(fx1 - 1, ya - 1, 1, yb - ya + 1, G[1]).rect(fx0, yb, fx1 - fx0, 1, G[8]).rect(fx0 - 1, ya - 1, 1, yb - ya + 2, G[8]);
};
fields.forEach(([fa, fb], i) => field(fa, fb, i === 1 && o.broken ? 3 : -1));
for (let i = 0; i < 6; i++) {
const ex = rn() < 0.5 ? x0 + Math.floor(rn() * sw) : x1 - 1 - Math.floor(rn() * sw), ey = H - br - 30 + Math.floor(rn() * (br + 26));
L.p(ex, ey, Wd[4]).p(ex, ey + 1, Wd[3]).p(ex + (ex < x0 + sw ? 1 : -1), ey + 1, Wd[2]);
}
for (let x = x0 + 1; x < x1 - 1; x++) { const n = pedlar_hash(x >> 1, o.seed, 4) % 7; if (n < 3) L.p(x, H - 3 - (n === 0 ? 1 : 0), n === 2 ? Wd[4] : Wd[3]); }
const nail = (x, y) => L.p(x, y, I[6]).p(x + 1, y, I[3]).p(x, y + 1, I[2]);
if (o.hingeL || o.hingeR) {
for (const hy of [Math.round(tr / 2) - 1, mt + Math.round(mh / 2) - 1, H - br + Math.round(br / 2) - 2]) {
const len = Math.round(w * 0.42), dir = o.hingeL ? 1 : -1, ex = o.hingeL ? x0 : x1 - 1;
for (let i = 0; i < len; i++) {
const x = ex + dir * i, tip = i > len - 4;
L.p(x, hy, I[5]).p(x, hy + 1, I[3]).p(x, hy + 2, I[1]);
if (tip) L.p(x, hy - 1, I[4]).p(x, hy + 3, I[1]);
}
L.p(ex + dir * (len - 1), hy - 1, I[2]).p(ex + dir * (len - 1), hy + 3, I[0]);
for (const i of [3, Math.round(len / 2), len - 3]) nail(ex + dir * i, hy);
L.rect(o.hingeL ? x0 : x1 - 2, hy - 2, 2, 7, I[2]).rect(o.hingeL ? x0 : x1 - 2, hy - 2, 2, 1, I[5]);
}
}
for (const side of [o.foldL ? 'L' : null, o.foldR ? 'R' : null]) {
if (!side) continue;
for (const hy of [Math.round(H * 0.12), Math.round(H * 0.5) + 6, Math.round(H * 0.86)]) {
const x = side === 'L' ? x0 : x1 - 2;
L.rect(x, hy, 2, 6, I[3]).rect(x, hy, 2, 1, I[5]).p(x + (side === 'L' ? 0 : 1), hy + 5, I[1]).p(x + (side === 'L' ? 1 : 0), hy + 2, I[6]);
}
}
if (o.meetR) {
L.rect(x1 - 2, 0, 2, H, G[6]).rect(x1 - 1, 0, 1, H, G[8]).rect(x1 - 3, 0, 1, H, G[2]);
}
if (o.meetL) L.rect(x0, 0, 1, H, G[0]);
if (o.espag) {
const rx = x0 + 2, hy = Math.round(H * 0.5);
L.rect(rx, 0, 2, H, I[3]).rect(rx + 1, 0, 1, H, I[5]).rect(rx, 0, 1, H, I[2]);
for (let gy = Math.round(H * 0.08); gy < H - 4; gy += Math.max(24, Math.round(H * 0.2))) L.rect(rx - 1, gy, 4, 2, I[4]).rect(rx - 1, gy + 1, 4, 1, I[1]).p(rx + 2, gy, I[6]);
L.rect(rx - 1, hy - 4, 4, 9, I[2]).rect(rx - 1, hy - 4, 4, 1, I[5]).rect(rx + 2, hy - 3, 1, 7, I[4]);
L.rect(rx + 3, hy - 1, 2, 2, I[4]);
for (let j = 0; j < 9; j++) L.p(rx + 4 + Math.round(j * 0.35), hy + 1 + j, I[j < 2 ? 5 : 3]).p(rx + 5 + Math.round(j * 0.35), hy + 1 + j, I[1]);
L.rect(rx + 6, hy + 10, 3, 3, I[3]).p(rx + 7, hy + 10, I[6]).p(rx + 8, hy + 11, I[5]).p(rx + 6, hy + 12, I[1]);
}
}
function kit_pedlar() {
return pedlar_memo('kit', () => {
const R = pedlar_R, S = R.stone, Wd = R.wood, Cl = R.cloth, K = R.kerch, G = R.gold, B = R.brass, P = R.paper, I = R.iron, Wk = R.wick;
const ink = '#120c10';
const wall = Layer(48, 48);
{
const cuts = [[0, 17, 31], [8, 22, 40], [3, 15, 29, 41], [11, 27, 37]];
cuts.forEach((cs, ci) => {
const y0 = ci * 12;
cs.forEach((a, bi) => {
const b = bi + 1 < cs.length ? cs[bi + 1] : cs[0] + 48, tone = [3, 2, 3, 3, 2, 3, 2][(ci * 3 + bi) % 7], seed = ci * 10 + bi;
const S = (ci === 1 && bi === 1) ? [R.stone[0], ...R.ochre] : R.stone;
for (let y = y0; y < y0 + 12; y++) for (let x = a; x < b; x++) {
const v = y - y0, u = x - a, wdt = b - a;
let c;
if (v === 11 || u === wdt - 1) c = S[0];
else if (v === 10 || u === wdt - 2 && v > 0) c = S[tone - 1];
else if (v === 0) c = (pedlar_hash(x, ci, 3) % 5 === 0) ? S[tone + 1] : S[tone + 2];
else if (u === 0) c = S[tone + 1];
else {
c = S[tone];
if (v % 3 === 1 && ((x + v + seed) % 5) === 0) c = S[tone - 1];
else if (pedlar_hash(x, y, seed) % 23 === 0) c = S[tone + 1];
}
wall.p(x % 48, y, c);
}
});
});
}
const trim = Layer(32, 12);
for (let x = 0; x < 32; x++) {
const m = x % 8;
const col = [Cl[5], Cl[3], Cl[1], K[1], m === 3 || m === 4 ? G[4] : K[3], m === 2 || m === 5 ? G[3] : m === 3 || m === 4 ? G[5] : K[2], m === 3 || m === 4 ? G[2] : K[3], K[1], Cl[1]];
col.forEach((c, y) => trim.p(x, y, c));
if ((x & 1) === 0) trim.p(x, 9, x % 4 === 0 ? G[2] : K[2]).p(x, 10, x % 4 === 0 ? G[1] : K[1]);
if (x % 4 === 0) trim.p(x, 11, ink);
}
const shelf = Layer(32, 12);
for (let x = 0; x < 32; x++) {
const gr = pedlar_hash(x >> 2, 1, 7) % 3;
shelf.p(x, 0, Wd[7]).p(x, 1, gr === 0 ? Wd[5] : Wd[6]).p(x, 2, Wd[5]).p(x, 3, Wd[2]);
for (let y = 4; y < 9; y++) shelf.p(x, y, (y === 5 || y === 6) ? K[y === 5 ? 3 : 2] : ((x * 5 + y * 3) % 13 === 0 ? Wd[3] : Wd[4]));
shelf.p(x, 9, Wd[1]).p(x, 10, ink);
if (x & 1) shelf.p(x, 11, S[1]);
}
for (const nx of [6, 22]) shelf.p(nx, 7, I[6]).p(nx + 1, 7, I[3]).p(nx, 8, I[2]);
const tray = (on) => {
const L = Layer(28, 28), N = 28, f = 4;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
let c;
const edge = x === 0 || y === 0 || x === N - 1 || y === N - 1;
const inF = x <= f || y <= f || x >= N - 1 - f || y >= N - 1 - f;
if (edge) c = ink;
else if (inF) {
const dl = x, dt = y, dr = N - 1 - x, db = N - 1 - y, m = Math.min(dl, dt, dr, db);
const side = m === dt ? 't' : m === dr ? 'r' : m === db ? 'b' : 'l';
let k = side === 't' ? 5 : side === 'r' ? 4 : side === 'b' ? 3 : 4;
if ((side === 't' || side === 'b') && pedlar_hash(x % 12, y, 5) % 4 === 0) k -= 1;
if ((side === 'l' || side === 'r') && pedlar_hash(x, y % 12, 6) % 4 === 0) k -= 1;
if (m === 1 && side === 't') k = 6;
if (m === f) k = side === 'b' ? 6 : side === 'l' ? 5 : 2;     // the frame's inner faces: lit below, shade above
if (on) k += 1;
c = Wd[pedlar_cl(k, 0, 7)];
if ((dl === dt || dr === dt || dl === db || dr === db) && m > 1 && m < f) c = Wd[2];
} else {
const bx = x - f - 1, by = y - f - 1;
let k = on ? 3 : 2;
if (by < 2 || bx < 1) k -= 1;
else if (((x % 12) * 7 + (y % 12) * 3) % 11 === 0) k += 1;
c = Cl[k];
}
L.p(x, y, c);
}
if (on) {
for (let i = f; i < N - f; i++) { L.p(i, f, G[5]).p(i, N - 1 - f, G[4]).p(f, i, G[4]).p(N - 1 - f, i, G[3]); }
for (let i = 1; i < N - 1; i++) { L.p(i, 0, G[3]).p(i, N - 1, G[1]).p(0, i, G[2]).p(N - 1, i, G[2]); }
for (const [cx, cy] of [[1, 1], [N - 4, 1], [1, N - 4], [N - 4, N - 4]]) { L.rect(cx, cy, 3, 3, B[5]).p(cx + 1, cy + 1, B[7]).p(cx + 2, cy + 2, B[3]); }
for (let i = 4; i < N - 4; i++) L.p(i, 1, B[6]);
}
return L;
};
const tag = Layer(16, 12);
{
tag.rect(0, 1, 16, 11, '#2a2220');
tag.rect(1, 2, 14, 9, P[6]).rect(1, 2, 14, 1, P[7]).rect(1, 9, 14, 1, P[5]).rect(1, 10, 14, 1, P[4]);
for (let x = 2; x < 14; x++) if (pedlar_hash(x, 2, 9) % 5 === 0) tag.p(x, 5 + (x % 3), P[5]); // the paper's tooth
tag.p(14, 2, '#2a2220').p(13, 2, P[4]).p(14, 3, P[4]);       // dog-ear
tag.p(3, 4, P[2]).p(4, 4, P[4]).p(3, 5, P[4]);               // the hole
tag.p(3, 3, Wk[7]).p(2, 2, Wk[7]).p(2, 1, Wk[6]).p(2, 0, Wk[6]).p(3, 0, Wk[4]);
}
const caseL = Layer(48, 48);
{
const N = 48;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
let c;
const side = x < 12 ? 'l' : x >= N - 12 ? 'r' : null, sx = side === 'l' ? x : N - 1 - x;
if (y <= 2) c = y === 0 ? ink : y === 1 ? Wd[6] : Wd[4];
else if (y >= N - 2) c = y === N - 1 ? ink : Wd[5];
else if (side && sx === 0) c = ink;
else if (side && sx === 1) c = side === 'r' ? Wd[5] : Wd[4];
else if (side && sx === 2) c = Wd[2];
else if (y < 16) {
c = y === 15 ? ink : y === 14 ? Wd[1] : y === 3 ? K[2] : (y === 4 || y === 13) ? G[2] : K[1];
if (y === 5 && x > 2 && x < N - 3) c = K[0];
} else if (y >= N - 12) {
const v = y - (N - 12);
c = v === 0 ? Wd[5] : v === 1 ? Wd[3] : v === 2 ? ink : (v === 4 || v === 8) ? G[2] : K[2];
if (v === 6 && (x % 6 === 2)) c = G[3];
if (v === 5 && (x % 6 === 1 || x % 6 === 3)) c = G[2];
if (v === 7 && (x % 6 === 1 || x % 6 === 3)) c = G[2];
} else if (side) {
c = sx === 11 ? ink : sx === 10 ? Wd[side === 'l' ? 5 : 2] : sx === 5 ? G[2] : K[2];
if (sx === 8 && y % 8 === 4) c = G[3];
if ((sx === 7 || sx === 9) && y % 8 === 5) c = Cl[5];
} else {
const pl = (x - 12) % 6;
c = pl === 5 ? ink : (pedlar_hash(x, y >> 1, 4) % 9 === 0 ? Wd[2] : Wd[1]);
if (y === 16) c = '#0a0708';
}
caseL.p(x, y, c);
}
for (const [rx, d] of [[3, 1], [N - 4, -1]]) {
for (const [i, j] of [[0, 9], [1, 8], [2, 8], [3, 9], [4, 10], [5, 10], [6, 9], [7, 8]]) caseL.p(rx + d * i, j, G[2]);
caseL.p(rx + d * 3, 8, K[4]).p(rx + d * 3, 7, K[3]).p(rx + d * 5, 11, Cl[5]).p(rx + d * 6, 11, Cl[4]).p(rx + d * 8, 7, G[3]);
}
for (const [cx, cy, fx, fy] of [[0, 0, 1, 1], [N - 1, 0, -1, 1], [0, N - 1, 1, -1], [N - 1, N - 1, -1, -1]]) {
for (let i = 0; i < 6; i++) { caseL.p(cx + fx * i, cy, B[5]).p(cx + fx * i, cy + fy, B[3]).p(cx, cy + fy * i, B[5]).p(cx + fx, cy + fy * i, B[3]); }
caseL.p(cx + fx, cy + fy, B[7]).p(cx + fx * 4, cy, B[2]).p(cx, cy + fy * 4, B[2]);
}
}
const panel = Layer(48, 48);
{
const N = 48, f = 5;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
let c;
const m = Math.min(x, y, N - 1 - x, N - 1 - y);
if (m === 0) c = ink;
else if (m <= f) {
const side = m === y ? 't' : m === N - 1 - x ? 'r' : m === N - 1 - y ? 'b' : 'l';
let k = side === 't' ? 5 : side === 'b' ? 3 : 4;
if (m === 1 && side === 't') k = 7;
if (m === f) k = side === 'b' || side === 'l' ? 5 : 1;
if ((side === 't' || side === 'b') ? pedlar_hash(x % 16, y, 2) % 5 === 0 : pedlar_hash(x, y % 16, 2) % 5 === 0) k -= 1;
c = Wd[k];
if ((x === y || x === N - 1 - y) && m < f) c = Wd[2];
} else {
c = Cl[2];
if (m <= f + 2 && (y <= f + 2 || x <= f + 2)) c = Cl[1];
else if (((x % 16) * 7 + (y % 16) * 3) % 13 === 0) c = Cl[3];
}
panel.p(x, y, c);
}
for (const [tx, ty] of [[f + 2, f + 2], [N - f - 4, f + 2], [f + 2, N - f - 4], [N - f - 4, N - f - 4]]) panel.p(tx, ty, B[6]).p(tx + 1, ty, B[4]).p(tx, ty + 1, B[3]).p(tx + 1, ty + 1, B[2]);
}
const tab = (on) => {
const L = Layer(24, 17);
for (let y = 0; y < 17; y++) for (let x = 0; x < 24; x++) {
if (y === 0 && (x < 2 || x > 21)) continue;
if (y === 1 && (x === 0 || x === 23)) continue;
let c;
const e = x === 0 || x === 23 || y === 0 || (y === 1 && (x === 1 || x === 22));
if (e) c = ink;
else if (on) c = y === 1 ? P[7] : y >= 13 ? [K[3], G[4], K[2], ink][y - 13] : x === 22 ? P[5] : P[6];
else c = y === 1 ? Cl[6] : y >= 13 ? [K[2], G[2], K[1], ink][y - 13] : x === 22 ? Cl[2] : x === 1 ? Cl[4] : Cl[3];
if (y === 14 && (x % 4 === 1)) c = on ? K[3] : K[2];
L.p(x, y, c);
}
return L;
};
const btn = Layer(24, 18);
for (let y = 0; y < 18; y++) for (let x = 0; x < 24; x++) {
if ((x === 0 || x === 23) && (y === 0 || y >= 16)) continue;
let c;
if (y === 17) c = (x > 0 && x < 23) ? '#0a080c' : null;
else if (x === 0 || x === 23 || y === 0 || y === 16) c = '#1e150c';
else if (y === 1) c = B[7];
else if (y === 15) c = B[2];
else if (y === 14) c = B[3];
else if (x === 1) c = B[6];
else if (x === 22) c = B[3];
else c = y < 7 ? B[6] : y < 12 ? B[5] : B[4];
if (c) btn.p(x, y, c);
}
for (const rx of [3, 20]) btn.p(rx, 8, B[7]).p(rx, 9, B[2]).p(rx - 1, 9, B[3]);
return {
wall: { L: wall, cut: 0 },
trim: { L: trim, cut: 0 },
shelf: { L: shelf, cut: 0 },
slot: { L: tray(false), cut: 8 },
slotOn: { L: tray(true), cut: 8 },
tag: { L: tag, cut: 4 },
case: { L: caseL, cut: [16, 12, 12, 12] },
panel: { L: panel, cut: 14 },
tab: { L: tab(false), cut: 6 },
tabOn: { L: tab(true), cut: 6 },
btn: { L: btn, cut: 6 },
col: { text: '#ece0c4', dim: '#b3a58a', title: '#f0c470', price: '#231c2c', tab: '#dccfb2', tabOn: '#231c2c', btn: '#231c2c', accent: '#c45e46' },
};
});
}
const home_pedlar_K = new Map();
function home_pedlar_memo(key, fn) {
let v = home_pedlar_K.get(key);
if (v === undefined) { if (home_pedlar_K.size > 80) home_pedlar_K.clear(); v = fn(); home_pedlar_K.set(key, v); }
return v;
}
const home_pedlar_MX = new Map();
function home_pedlar_mix(a, b, t) {
const k = a + b + t;
let v = home_pedlar_MX.get(k);
if (v === undefined) { if (home_pedlar_MX.size > 20000) home_pedlar_MX.clear(); v = mix(a, b, t); home_pedlar_MX.set(k, v); }
return v;
}
const home_pedlar_cl = (v, a, b) => Math.max(a, Math.min(b, v));
function home_pedlar_field(x0, y0, w, h, s, seed) {
x0 = Math.floor(x0); y0 = Math.floor(y0); w = Math.max(1, Math.ceil(w)); h = Math.max(1, Math.ceil(h));
const g0x = Math.floor(x0 / s), g0y = Math.floor(y0 / s), gw = Math.ceil(w / s) + 3, gh = Math.ceil(h / s) + 3;
const G = new Float32Array(gw * gh), out = new Float32Array(w * h);
for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) G[j * gw + i] = (pedlar_hash(g0x + i + 500, g0y + j + 500, seed) % 1000) / 1000;
for (let y = 0; y < h; y++) {
const Y = (y0 + y) / s, gy = Math.floor(Y), fy = Y - gy, sy = fy * fy * (3 - 2 * fy), row = (gy - g0y) * gw;
for (let x = 0; x < w; x++) {
const X = (x0 + x) / s, gx = Math.floor(X), fx = X - gx, sx = fx * fx * (3 - 2 * fx), i = row + gx - g0x;
const a = G[i], b = G[i + 1], c = G[i + gw], d = G[i + gw + 1];
out[y * w + x] = a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}
}
return (x, y) => { const X = x - x0, Y = y - y0; return X < 0 || Y < 0 || X >= w || Y >= h ? 0.5 : out[Y * w + X]; };
}
function home_pedlar_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx, col };
}
function home_pedlar_paint(dst, sp) { const d = dst.d, { idx, col } = sp; for (let k = 0; k < idx.length; k++) d[idx[k]] = col[k]; }
function home_pedlar_copy(L) { const o = Layer(L.w, L.h); for (let i = 0; i < L.d.length; i++) o.d[i] = L.d[i]; return o; }
function home_pedlar_put(dst, src) { const a = dst.d, b = src.d; for (let i = 0; i < b.length; i++) if (b[i]) a[i] = b[i]; return dst; }
function home_pedlar_diff(a, b) {
const idx = [], col = [];
for (let i = 0; i < a.d.length; i++) if (b.d[i] && b.d[i] !== a.d[i]) { idx.push(i); col.push(b.d[i]); }
return { idx, col };
}
function home_pedlar_box(L, x0, y0, w, h) {
const idx = [], col = [];
for (let y = Math.max(0, y0); y < Math.min(L.h, y0 + h); y++) for (let x = Math.max(0, x0); x < Math.min(L.w, x0 + w); x++) { const i = y * L.w + x; if (L.d[i]) { idx.push(i); col.push(L.d[i]); } }
return { idx, col };
}
function home_pedlar_haze(L, c, a, keep, i0 = 0, i1 = L.d.length) {
const m = home_pedlar_mixer(c, a), d = L.d;
for (let i = i0; i < i1; i++) { const v = d[i]; if (v && !(keep && keep.has(v))) d[i] = m(v); }
}
function home_pedlar_mixer(b, t) {
const m = new Map();
return a => { let v = m.get(a); if (v === undefined) { v = mix(a, b, t); m.set(a, v); } return v; };
}
function home_pedlar_skyFill(L, bands) {
const W = L.w, d = L.d;
for (let y = 0; y < L.h; y++) {
let bi = 0; for (let i = 0; i < bands.length; i++) if (y >= bands[i][0]) bi = i;
const c = bands[bi][1], nb = bands[bi + 1];
for (let x = 0, i = y * W; x < W; x++, i++) d[i] = nb && y >= nb[0] - 2 && ((x + y) & 1) === 0 ? nb[1] : nb && y === nb[0] - 3 && (x & 1) === 0 && (y & 1) === 0 ? nb[1] : c;
}
}
function home_pedlar(W, H, where) {
return where === 'game' ? home_pedlar_game(W, H) : home_pedlar_menu(W, H);
}
const home_pedlar_DUSK = [[0, '#17152d'], [9, '#1a1832'], [16, '#1f1b39'], [22, '#252040'], [27, '#2c2447'], [31, '#35284d'], [35, '#402c52'],
[39, '#4c3156'], [42, '#5c3657'], [45, '#6f3c55'], [48, '#844451'], [51, '#994e4b'], [54, '#ad5b45'], [57, '#bf6940'], [60, '#cc7a44']];
function home_pedlar_sky(L, hz, k, B0) {
let bands = [];
for (const [y, c] of B0) { const yy = Math.round(hz - 4 - (60 - y) * k); if (yy <= 0) bands = []; bands.push([Math.max(0, yy), c]); }
home_pedlar_skyFill(L, bands);
}
function home_pedlar_stars(L, W, n, ymax, seed, ramp) {
const rs = rnd(seed), out = [];
for (let i = 0; i < n; i++) {
const x = Math.floor(rs() * W), y = 1 + Math.floor(rs() * ymax), q = rs();
const k = q < 0.1 ? 2 : q < 0.4 ? 1 : 0;
L.p(x, y, ramp[k]); out.push([x, y, k]);
}
return out;
}
function home_pedlar_range(L, W, H, base, seed, amp, ramp, haze, hazeA, scars) {
const F = Layer(W, H), rp = rnd(seed), peaks = [], teeth = [];
for (let x = -40 + Math.floor(rp() * 20); x < W + 50;) {
const steep = rp() < 0.5, a = (7 + rp() * 15) * amp;
peaks.push([x, a, steep ? 8 + rp() * 6 : 18 + rp() * 22, steep ? 18 + rp() * 24 : 8 + rp() * 7]);
x += 30 + Math.floor(rp() * 46);
}
for (let x = -10; x < W + 10;) { teeth.push([x, (1 + rp() * 3.2) * Math.min(1.3, amp), 2 + rp() * 4]); x += 4 + Math.floor(rp() * 8); }
const rj = rnd(seed + 1), jag = [];
for (let x = -6; x < W + 12; x += 2 + Math.floor(rj() * 4)) jag.push([x, (rj() - 0.5) * 1.6 * Math.min(1.2, amp)]);
const ridge = new Float32Array(W), HH = new Float32Array(W).fill(1.5), TT = new Float32Array(W);
for (const [px, a, sl, sr] of peaks) for (let x = Math.max(0, Math.floor(px - sl)); x < Math.min(W, Math.ceil(px + sr)); x++) HH[x] = Math.max(HH[x], a * Math.max(0, 1 - (x < px ? (px - x) / sl : (x - px) / sr)));
for (const [px, a, s] of teeth) for (let x = Math.max(0, Math.floor(px - s)); x < Math.min(W, Math.ceil(px + s)); x++) TT[x] = Math.max(TT[x], a * Math.max(0, 1 - Math.abs(x - px) / s));
let j = 0;
for (let x = 0; x < W; x++) {
const h = HH[x], t = TT[x];
while (j + 2 < jag.length && x >= jag[j + 1][0]) j++;
const s = (x - jag[j][0]) / (jag[j + 1][0] - jag[j][0]);
ridge[x] = base - h - t * Math.min(1, h / 10) + (jag[j][1] + (jag[j + 1][1] - jag[j][1]) * s) * Math.min(1, h / 6);
}
for (let x = 0; x < W; x++) {
const top = Math.max(0, Math.round(ridge[x])), sl = ridge[Math.min(W - 1, x + 1)] - ridge[Math.max(0, x - 1)];
const k0 = sl > 0.8 ? 2 : sl < -0.8 ? 0 : 1, c0 = ramp[k0], c1 = ramp[Math.min(ramp.length - 1, k0 + 1)];
for (let y = top; y < Math.min(H, base + 14); y++) F.d[y * W + x] = y === top ? c1 : c0;
}
if (scars) for (const [px, a] of peaks) {
if (a < 11 || pedlar_hash(Math.round(px), 3, seed) % 3 === 0) continue;
const x0 = Math.round(px) + 1, y0 = Math.round(ridge[home_pedlar_cl(x0, 0, W - 1)]) + 3, w = 2 + pedlar_hash(Math.round(px), 5, seed) % 3;
for (let k = 0; k < 4; k++) for (let i = 0; i < w - (k >> 1); i++) {
const x = x0 + i + k, y = y0 + k * 2;
if (x >= 0 && x < W && y > ridge[x] + 1) F.p(x, y, k === 0 ? ramp[ramp.length - 1] : ramp[ramp.length - 2]);
}
}
const mx = {};
for (let y = 0; y < H; y++) {
const a = Math.round(hazeA * home_pedlar_cl((y - (base - 18)) / 20, 0, 1) * 8) / 8;
if (a <= 0) continue;
const m = mx[a] || (mx[a] = home_pedlar_mixer(haze, a));
for (let x = 0, i = y * W; x < W; x++, i++) if (F.d[i]) F.d[i] = m(F.d[i]);
}
home_pedlar_put(L, F);
return ridge;
}
function home_pedlar_hills(L, W, top, bottom, night) {
const C = pedlar_C;
const far = night ? '#13101c' : home_pedlar_mix(C.hill[2], C.haze, 0.36), farTop = night ? '#1a1626' : home_pedlar_mix(C.hill[2], C.haze, 0.55);
const near = night ? '#0e0c15' : C.hill[1], nearTop = night ? '#15121e' : C.hill[2], dark = night ? '#0a0910' : C.hill[0];
const fy = x => Math.round(top - 3.5 * Math.sin(x * 0.041 + 0.7) - 2 * Math.sin(x * 0.13 + 2));
const d = L.d, yb = Math.min(bottom, L.h);
for (let x = 0; x < W; x++) { const y0 = Math.max(0, fy(x)); for (let y = y0; y < yb; y++) d[y * W + x] = y === y0 ? farTop : far; }
const ny = x => Math.round(top + 7 - 4 * Math.sin(x * 0.027 + 2.2) - 1.6 * Math.sin(x * 0.085 + 0.3));
for (let x = 0; x < W; x++) {
const y0 = Math.max(0, ny(x));
for (let y = y0; y < yb; y++) {
let c = y === y0 ? nearTop : near;
if (y > y0 + 1 && (y & 1) === 0 && ((x + (y & 2)) % 4) === 0 && pedlar_hash(x, y, 71) % 3) c = dark;
d[y * W + x] = c;
}
}
const tip = night ? '#1c1828' : home_pedlar_mix(dark, C.rimLo, 0.3);
const cyp = (x, y, h, w) => {
for (let j = 0; j < h; j++) { const ww = j < 2 ? 1 : j > h - 3 ? Math.max(1, w - 1) : w; L.rect(x - (ww >> 1), y - j, ww, 1, dark); }
L.p(x, y - h + 1, tip);
};
const rc = rnd(83);
for (let x = 6 + Math.floor(rc() * 20); x < W - 4; x += 22 + Math.floor(rc() * 44)) {
const n = 1 + Math.floor(rc() * 3);
for (let i = 0; i < n; i++) { const xx = x + i * 3; cyp(xx, ny(xx) + 1, 6 + Math.floor(rc() * 5), 2); }
}
const fx0 = Math.round(W * 0.36), fx1 = fx0 + 22, f0 = fy(fx0) + 8, f1 = fy(fx1) + 1;
for (let i = 0; i <= 5; i++) { const x = Math.round(fx0 + (fx1 - fx0) * i / 6), y = Math.round(f0 + (f1 - f0) * i / 6); cyp(x, y, 3 + (i & 1), 1); }
const hx = fx1 + 3, hy = f1;
L.rect(hx, hy - 3, 7, 3, night ? '#191522' : home_pedlar_mix(C.town[3], C.haze, 0.3)).rect(hx - 1, hy - 4, 9, 1, night ? '#1e1a28' : home_pedlar_mix(pedlar_R.tile[3], C.haze, 0.4));
L.p(hx + 2, hy - 2, C.win[1]);
return { ny, fy, farm: [hx + 2, hy - 2] };
}
function home_pedlar_mist(L, W, y, h, c, a) {
const m1 = home_pedlar_mixer(c, a), m0 = home_pedlar_mixer(c, a * 0.5), d = L.d;
for (let x = 0; x < W; x++) {
const n = Math.sin(x * 0.07) * 1.3 + Math.sin(x * 0.023 + 1.3) * 1.6 + Math.sin(x * 0.17 + 2) * 0.6;
const t0 = Math.round(y - 2 + n), t1 = Math.round(y + n * 0.5), b1 = Math.round(y + h + n * 0.4), b0 = Math.round(y + h + 2 - n * 0.6);
for (let yy = Math.max(0, t0); yy < Math.min(L.h, b0); yy++) {
const i = yy * W + x, v = d[i]; if (!v) continue;
d[i] = yy >= t1 && yy < b1 ? m1(v) : m0(v);
}
}
}
function home_pedlar_town(L, W, H, y0, y1, seed, night, between) {
const R = pedlar_R, C = pedlar_C, T = R.tile;
const n = home_pedlar_cl(Math.round((y1 - y0) / 9), 2, 7);
const ramps = [R.ochre, R.rose, R.terra, R.ochre];
const haze = night ? '#0f0d18' : home_pedlar_mix(C.haze, C.hill[1], 0.35);
const keep = new Set([C.win[0], C.win[1], C.win[2]]), lit = [], M = Layer(W, H);
for (let r = 0; r < n; r++) {
const f = n > 1 ? r / (n - 1) : 1, yr = Math.round(y0 + (y1 - y0) * Math.pow(f, 1.15));
if (between) between(r, yr, n);
const s = 0.7 + 0.9 * f, hz = Math.round(((night ? 0.3 : 0.5) * (1 - f) + (night ? 0.38 : 0.12)) * 8) / 8;
const ra = Math.max(0, yr - 28) * W, rb = Math.min(H, yr + 40) * W;
M.d.fill(null, ra, rb); const rr = rnd(seed + r * 13);
for (let x = -Math.floor(rr() * 14); x < W;) {
const q = rr();
if (q < 0.1 && x > 4) {
const tw = Math.round((8 + rr() * 6) * s), top = yr - Math.round((3 + rr() * 3) * s);
const dk = night ? '#0a0c0c' : '#121614', lt = night ? '#121616' : '#1e2620';
if (rr() < 0.6) {
M.ell(x + tw / 2, top + 1.5 * s, tw / 2, 1.8 * s, dk).rect(x + 1, top + Math.round(0.6 * s), tw - 2, 1, lt);
M.rect(Math.round(x + tw / 2), top + Math.round(3 * s), 1, Math.round(6 * s), '#1a1214');
} else {
const ch = Math.round(12 * s);
for (let j = 0; j < ch; j++) M.rect(Math.round(x + tw / 2) - (j < 2 ? 0 : 1), top + Math.round(5 * s) - j, j < 2 ? 1 : 2, 1, dk);
M.rect(x, top + Math.round(5 * s), tw, Math.round(6 * s), dk);
}
x += tw;
continue;
}
const bw = Math.max(5, Math.round((8 + rr() * 13) * s)), P = ramps[Math.floor(rr() * 4)];
const top = yr - Math.round(rr() * 3 * s), rd = Math.max(2, Math.round(2.6 * s)), wh = Math.round((7 + rr() * 6) * s);
const gable = rr() < 0.26 && bw > 7;
for (let y = top + rd; y < top + rd + wh; y++) for (let xx = x; xx < x + bw; xx++) {
let k = xx === x ? 0 : xx === x + bw - 1 ? 2 : 1;
if (pedlar_hash(xx, y, seed) % 29 === 0) k++;
M.p(xx, y, P[k + 1]);
}
const ww = s > 1.15 ? 2 : 1, wht = s > 1.15 ? 3 : 2, step = s > 1.15 ? 6 : 4;
for (let wx = x + 2; wx + ww <= x + bw - 1; wx += step) for (let wy = top + rd + 2; wy + wht <= top + rd + wh; wy += wht + 3) {
const v = pedlar_hash(wx, wy, seed + 5) % 100;
if (v < 34) continue;
const on = v > (night ? 97 : 90);
M.rect(wx, wy, ww, wht, on ? C.win[1] : C.lit);
if (on) { if (ww > 1) M.p(wx, wy, C.win[2]); lit.push([wx, wy, ww, wht]); }
else if (s > 1.15 && v % 3 === 0) M.rect(wx - 1, wy, 1, wht, R.shut[2]).rect(wx + ww, wy, 1, wht, R.shut[2]);
}
if (gable) {
const hh = Math.max(2, Math.round(bw * 0.2)), xm = x + bw / 2;
for (let y = top + rd - hh; y < top + rd; y++) {
const half = (y - (top + rd - hh) + 1) / hh * bw / 2;
for (let xx = Math.round(xm - half); xx < Math.round(xm + half); xx++) M.p(xx, y, xx < xm ? T[1] : T[2]);
}
M.line(x, top + rd - 1, Math.round(xm) - 1, top + rd - hh, T[3]).line(Math.round(xm), top + rd - hh, x + bw - 1, top + rd - 1, home_pedlar_mix(T[4], C.rimLo, 0.3));
if (s > 1) M.p(Math.round(xm) - 1, top + rd + 1, C.lit);
} else {
for (let y = top; y < top + rd; y++) for (let xx = x - 1; xx <= x + bw; xx++) {
const ch = s > 1.1 && ((xx - x) & 1);
let c = ch ? T[1] : T[2];
if (y === top) c = home_pedlar_mix(T[3], C.rimHi, 0.35);
else if (y === top + rd - 1) c = ch ? T[0] : T[1];
M.p(xx, y, c);
}
if (rr() < 0.3) { const chx = x + 2 + Math.floor(rr() * (bw - 4)); M.rect(chx, top - 3, 2, 3, P[2]).rect(chx - 1, top - 4, 4, 1, T[2]).p(chx - 1, top - 4, home_pedlar_mix(T[3], C.rimHi, 0.35)); }
}
for (let xx = x; xx < x + bw; xx++) M.p(xx, top + rd, P[0]);
x += bw + (rr() < 0.15 ? Math.round(2 * s) : 0);
}
home_pedlar_haze(M, haze, hz, keep, ra, rb);
for (let i = ra; i < rb; i++) if (M.d[i]) L.d[i] = M.d[i];
}
return lit;
}
function home_pedlar_belltower(L, x, top, bottom, night) {
const C = pedlar_C, M = Layer(L.w, L.h), w = 13;
const body = night ? '#14121c' : C.town[3], shade = night ? '#100e17' : C.town[2], dark = night ? '#0b0a11' : C.town[0];
const band = night ? '#1c1a26' : C.town[4], lite = night ? '#2c2a42' : home_pedlar_mix(C.town[4], C.rimLo, 0.4);
const cusp = top + 8, bel = cusp + 3, belB = bel + 12;
M.rect(x, belB, w, bottom - belB, body).rect(x, belB, 3, bottom - belB, shade).rect(x, belB, 1, bottom - belB, dark).rect(x + w - 1, belB, 1, bottom - belB, lite);
for (let y = belB + 13; y < bottom - 2; y += 13) M.rect(x, y, w, 1, band).rect(x, y + 1, w, 1, dark).p(x + w - 1, y, lite);
M.rect(x + 6, belB + 5, 1, 4, dark).rect(x + 6, belB + 18, 1, 4, dark);
M.rect(x - 1, belB, w + 2, 1, lite).rect(x - 1, belB + 1, w + 2, 1, dark);
M.rect(x, bel, w, 12, body).rect(x, bel, 1, 12, dark).rect(x + w - 1, bel, 1, 12, lite);
M.rect(x - 1, bel - 1, w + 2, 1, band).p(x + w, bel - 1, lite).rect(x - 1, bel - 2, w + 2, 1, dark);
for (let j = 0; j < 8; j++) {
const half = Math.round((j + 1) * (w + 2) / 16);
for (let i = -half; i <= half; i++) M.p(x + 6 + i, top + j, i < 0 ? shade : i === half ? lite : body);
}
M.p(x + 6, top - 1, dark).p(x + 6, top - 2, dark).p(x + 6, top - 3, dark).p(x + 5, top - 2, dark).p(x + 7, top - 2, dark);
for (const ax of [x + 2, x + 7]) {
for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) if (!(j === 0 && (i === 0 || i === 3))) M.d[(bel + 2 + j) * M.w + ax + i] = null;
if (ax === x + 2) M.p(ax + 1, bel + 2, dark).p(ax + 2, bel + 2, dark).rect(ax + 1, bel + 3, 2, 2, dark).rect(ax, bel + 5, 4, 1, dark).p(ax + 2, bel + 3, shade);
M.rect(ax, bel + 10, 4, 1, band);
}
home_pedlar_put(L, M);
}
function home_pedlar_church(L, x, y, w, night) {
const C = pedlar_C, T = pedlar_R.tile, S = pedlar_R.stone;
const hz = c => night ? home_pedlar_mix(c, '#15121e', 0.5) : home_pedlar_mix(c, C.haze, 0.28);
const wall = hz(S[5]), shade = hz(S[3]), dk = hz(S[1]), rim = hz(home_pedlar_mix(S[7], C.rimLo, 0.4));
const gh = Math.round(w * 0.36);
L.rect(x + w - 3, y - gh + 4, 24, 3, hz(T[2])).rect(x + w - 3, y - gh + 4, 24, 1, hz(home_pedlar_mix(T[3], C.rimHi, 0.3)));
L.rect(x + w - 3, y - gh + 7, 24, 22, hz(pedlar_R.ochre[2]));
for (let i = w + 2; i < w + 20; i += 5) L.rect(x + i, y - gh + 10, 1, 3, dk);
L.poly([[x - 1, y + 0.5], [x + w / 2, y - gh], [x + w + 1, y + 0.5]], wall);
L.rect(x, y, w, 20, wall).rect(x, y, 2, 20, shade).rect(x + w - 1, y, 1, 20, rim);
L.line(x - 1, y, Math.round(x + w / 2), y - gh, shade).line(Math.round(x + w / 2), y - gh, x + w, y - 1, rim);
L.rect(x, y + 1, w, 1, shade);
const rx = Math.round(x + w / 2);
L.rect(rx - 1, y - 4, 3, 3, dk).p(rx - 2, y - 3, shade).p(rx + 2, y - 3, shade).p(rx, y - 5, shade).p(rx, y - 1, shade).p(rx, y - 3, hz(S[3]));
L.rect(rx - 2, y + 7, 5, 13, dk).p(rx - 2, y + 7, wall).p(rx + 2, y + 7, wall).rect(rx - 3, y + 6, 7, 1, shade);
}
function home_pedlar_geo(W, H) {
const cl = home_pedlar_cl, g = { W, H, cx: W >> 1 };
g.nl = cl(Math.round(W * 0.15), 24, 72);       // the left near house's corner
g.nr = W - cl(Math.round(W * 0.14), 22, 68);   // the right near house's corner
g.hz = H - cl(Math.round(H * 0.34), 36, 96);   // the horizon: the bottom of the amber
g.par = H - cl(Math.round(H * 0.075), 9, 22);  // the parapet's top, where the street drops away
g.k = cl((g.hz - 4) / 60, 0.8, 2.0);           // how far the shop's sky bands are stretched
g.town = g.hz + Math.round((g.par - g.hz) * 0.36); // the far edge of the lower town
return g;
}
function home_pedlar_midHouse(L, o) {
const R = pedlar_R, P = R[o.ramp], T = R.tile, C = pedlar_C;
const { x0, x1, base } = o, xm = (x0 + x1) / 2, hw = (x1 - x0) / 2;
const rl = x => o.gable ? o.roof - Math.round(o.gable * Math.max(0, 1 - Math.abs(x + 0.5 - xm) / hw)) : o.roof;
const N = home_pedlar_field(x0, o.roof - (o.gable || 0), x1 - x0, base - o.roof + (o.gable || 0) + 2, 7, o.seed);
for (let x = Math.max(0, x0); x < Math.min(L.w, x1); x++) for (let y = rl(x) + 2; y < base; y++) {
let k = y < rl(x) + 4 ? 2 : (y - o.roof) > 34 ? 2 : 3;
if (x === x0 || x === x1 - 1) k -= 1;
const n = pedlar_hash(x >> 1, y, o.seed) % 53;
if (n === 0) k += 1; else if (n < 3) k -= 1;
if (N(x, y) < 0.24) k -= 1;
L.p(x, y, P[home_pedlar_cl(k, 0, 7)]);
}
for (let x = x0 - 1; x <= x1; x++) {
const r = rl(Math.min(x1 - 1, Math.max(x0, x)));
L.p(x, r, P[1]).p(x, r + 1, P[0]);
for (let j = 1; j <= 3; j++) L.p(x, r - j, ((x - x0) % 3 === 0) ? T[1] : j === 1 ? T[4] : T[3]);
L.p(x, r - 3, home_pedlar_mix((x - x0) % 3 === 0 ? T[2] : T[3], C.rimHi, 0.42));
if ((x - x0) % 3 === 1) L.p(x, r - 1, T[5]);
}
if (o.chimney != null) {
const chx = x0 + o.chimney, r = rl(chx);
L.rect(chx, r - 9, 3, 6, P[3]).rect(chx + 2, r - 9, 1, 6, P[1]).rect(chx - 1, r - 10, 5, 1, T[3]).p(chx - 1, r - 10, home_pedlar_mix(T[3], C.rimHi, 0.4)).p(chx, r - 10, home_pedlar_mix(T[3], C.rimHi, 0.4));
}
if (o.gable) { const px = Math.round(xm) - 1, py = rl(Math.round(xm)) + 3; L.rect(px, py, 2, 3, C.lit).p(px, py + 3, P[5]); }
const n = Math.max(1, Math.floor((x1 - x0) / 13)), wins = [];
for (let r = 0, wy = o.roof + 6; wy + 7 < base; r++, wy += 13) for (let k = 0; k < n; k++) {
const wx = Math.round(x0 + (x1 - x0) * (k + 0.5) / n) - 2 + ((r * 3 + k) % 3 === 0 ? 1 : 0), q = pedlar_hash(o.seed, r, k) % 100;
const st = q < 12 ? 3 : q < 36 ? 1 : q < 50 ? 2 : 0;
pedlar_window(L, wx, wy, st, P);
wins.push([wx, wy, st, r, k]);
}
return wins;
}
function home_pedlar_leaf(L, x, y, w, h, k, P) {
const D = P || pedlar_R.door;
for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
let c;
if (j === 0 || j === h - 1 || j === (h >> 1)) c = D[3 + k];
else if (i === 0) c = D[3 + k];
else if (i === w - 1) c = D[1 + k];
else c = (j & 1) ? D[4 + k] : D[1 + k];
L.p(x + i, y + j, c);
}
}
function home_pedlar_win(L, x, y, st, P, h = 15, ped = 0) {
const R = pedlar_R, S = R.stone, C = pedlar_C, w = 8, m = y + (h >> 1);
if (ped === 1) for (let j = 0; j < 3; j++) L.rect(x - 3 + j * 2, y - 4 - j, w + 6 - j * 4, 1, j === 2 ? S[6] : S[5]).p(x - 3 + j * 2, y - 4 - j, S[6]);
if (ped === 2) L.rect(x - 3, y - 5, w + 6, 1, S[6]).rect(x - 3, y - 4, w + 6, 1, S[2]);
L.rect(x - 2, y - 3, w + 4, 1, S[6]).rect(x - 2, y - 2, w + 4, 1, S[4]).rect(x - 1, y - 1, w + 2, 1, S[2]);
L.rect(x - 1, y, 1, h, S[4]).rect(x + w, y, 1, h, S[2]);
L.rect(x - 2, y + h, w + 4, 1, S[6]).rect(x - 2, y + h + 1, w + 4, 1, S[2]).rect(x - 1, y + h + 2, w + 2, 1, P[0]);
const glass = () => {
L.rect(x, y, w, h, C.lit);
L.rect(x + 1, y + 1, 2, m - y - 2, '#211a30').rect(x + 5, y + 1, 2, m - y - 2, '#211a30').p(x + 1, y + 1, '#3a2c4a').p(x + 5, y + 1, '#3a2c4a');
L.rect(x + 1, m + 1, 2, y + h - m - 2, '#18121f').rect(x + 5, m + 1, 2, y + h - m - 2, '#18121f');
L.rect(x + 3, y, 2, h, '#0c080c').rect(x, m, w, 1, '#0c080c');
};
const warm = (lace) => {
const W0 = C.win;
L.rect(x, y, w, h, W0[0]).rect(x + 1, y + 1, w - 2, h - 2, W0[1]).rect(x + 2, y + 2, 4, Math.max(2, h - 9), W0[2]);
L.rect(x + 3, y, 2, h, '#4a2a18').rect(x, m, w, 1, '#4a2a18');
if (lace) {
for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) if ((i + j) % 3 !== 1) L.p(x + i, y + j, home_pedlar_mix(R.paper[6], W0[1], i === 2 ? 0.6 : 0.3));
L.rect(x + 5, y + 2, 2, 4, '#3a2418').p(x + 6, y + 5, '#2a1a12');
}
};
if (st === 0) { home_pedlar_leaf(L, x, y, 4, h, 0); home_pedlar_leaf(L, x + 4, y, 4, h, 0); L.rect(x + 3, y, 1, h, R.door[0]); }
else if (st === 2) { glass(); home_pedlar_leaf(L, x - 6, y, 4, h, 1); home_pedlar_leaf(L, x + 4, y, 4, h, 0); }
else if (st === 5) {
const D = pedlar_R.door.map(c => home_pedlar_mix(c, P[3], 0.45));
L.rect(x, y, w, h, home_pedlar_mix(C.lit, P[2], 0.4));
home_pedlar_leaf(L, x, y, 4, h, 1, D);
home_pedlar_leaf(L, x + w + 2, y, 4, h, 1, D);
L.rect(x + 5, y + 2, 2, 4, home_pedlar_mix('#3a2c4a', P[3], 0.4));
}
else {
if (st >= 3) warm(st === 4); else glass();
home_pedlar_leaf(L, x - 6, y, 4, h, 1); home_pedlar_leaf(L, x + w + 2, y, 4, h, 1);
}
}
function home_pedlar_spill(L, x, y, h = 15) {
for (let j = 0; j < 6; j++) for (let i = -2; i < 10; i++) {
const yy = y + h + 3 + j, c = L.g(x + i, yy); if (!c) continue;
const e = Math.abs(i - 3.5) > 4.5 - j * 0.5;
if ((j < 2 && !e) || (j < 4 && !e && pedlar_BAY[(yy & 3) * 4 + ((x + i) & 3)] < 8 - j * 2)) L.p(x + i, yy, pedlar_bump(c, 1));
}
}
function home_pedlar_attic(L, x, y, P) {
const S = pedlar_R.stone;
L.rect(x - 1, y - 1, 6, 1, S[4]).rect(x - 1, y, 1, 5, S[3]).rect(x + 4, y, 1, 5, S[2]).rect(x, y, 4, 5, pedlar_C.lit).rect(x - 1, y + 5, 6, 1, S[5]).rect(x, y + 6, 4, 1, P[0]);
L.p(x + 1, y + 1, '#231c33');
}
function home_pedlar_nearHouse(L, o) {
const R = pedlar_R, P = R[o.ramp], S = R.stone, H = L.h, W = L.w;
const x0 = Math.max(0, o.x0), x1 = Math.min(W, o.x1), gf = H - o.gfH, eave = o.eave;
const fy0 = Math.max(0, eave), N = home_pedlar_field(x0, fy0, x1 - x0, gf - fy0, 11, o.seed), N2 = home_pedlar_field(x0, fy0, x1 - x0, gf - fy0, 4, o.seed + 1);
for (let y = Math.max(0, eave); y < gf; y++) for (let x = x0; x < x1; x++) {
let k = y < gf - (gf - eave) * 0.55 ? 3 : 2;
if (y < eave + 5) k = 2;
if (y < eave + 2) k = 1;
const v = N(x, y), v2 = N2(x, y), n = pedlar_hash(x >> 1, y, o.seed) % 47;
if (v < 0.25) k--; else if (v > 0.82 && v2 > 0.5) k++;
if (v2 > 0.86 && v > 0.5) k++;
if (n === 0) k++; else if (n === 1) k--;
L.d[y * W + x] = P[k < 0 ? 0 : k > 7 ? 7 : k];
}
const rc = rnd(o.seed + 3);
for (let i = 0; i < 3; i++) {
let x = x0 + Math.floor(rc() * (x1 - x0)), y = eave + 10 + Math.floor(rc() * (gf - eave - 30));
for (let j = 0; j < 14 + rc() * 10; j++) { const c = L.g(x, y); if (c) L.p(x, y, pedlar_bump(c, -2)); y++; if (rc() < 0.45) x += rc() < 0.5 ? 1 : -1; }
}
for (let y = Math.max(0, eave + 2); y < gf; y++) {
const c = Math.floor((y - gf) / 6), row = ((y - gf) % 6 + 6) % 6, qw = (c & 1) ? 5 : 8;
const xs = o.side < 0 ? x1 - qw : x0;
for (let i = 0; i < qw; i++) {
const edge = o.side < 0 ? i === 0 : i === qw - 1;
L.p(xs + i, y, row === 5 ? S[1] : row === 0 ? S[5] : edge ? S[2] : S[(i + c) % 5 === 0 ? 4 : 3]);
}
}
for (let x = x0; x < x1; x++) L.p(x, gf - 3, S[6]).p(x, gf - 2, S[4]).p(x, gf - 1, S[1]);
for (let y = gf; y < H; y++) {
const c = Math.floor((y - gf) / 7), row = (y - gf) % 7;
for (let x = x0; x < x1; x++) {
const off = (c & 1) ? 8 : 0, bx = Math.floor((x + off + 200) / 16), u = (x + off + 200) % 16;
let col;
if (row === 6 || u === 15) col = S[1];
else if (row === 0) col = S[4];
else if (u === 0) col = S[3];
else col = S[2 + (pedlar_hash(bx, c, o.seed) % 3 === 0 ? 1 : 0) - (y > H - 6 ? 1 : 0) + (row === 1 && u < 4 ? 1 : 0)];
L.p(x, y, col);
}
}
return { x0, x1, gf, P };
}
function home_pedlar_eave(L, xa, xb, y) {
const R = pedlar_R, T = R.tile, Wd = R.wood, C = pedlar_C;
for (let x = xa; x < xb; x++) {
const m = ((x % 3) + 3) % 3;
L.p(x, y - 8, home_pedlar_mix(m === 0 ? T[2] : T[4], C.rimHi, 0.45));
L.p(x, y - 7, m === 0 ? T[1] : T[4]);
L.p(x, y - 6, m === 0 ? T[0] : T[3]);
L.p(x, y - 5, m === 0 ? T[0] : T[2]);
L.p(x, y - 4, Wd[1]).p(x, y - 3, T[1]).p(x, y - 2, T[0]).p(x, y - 1, Wd[0]);
if (((x % 5) + 5) % 5 === 0) L.p(x, y - 3, Wd[3]).p(x, y - 2, Wd[2]).p(x, y - 1, Wd[2]).p(x, y, Wd[1]);
}
}
function home_pedlar_lantern(L, x, y) {
const I = pedlar_R.iron, C = pedlar_C;
L.rect(x - 1, y - 12, 3, 6, I[2]).p(x - 1, y - 12, I[4]).p(x, y - 9, I[4]);
L.p(x, y - 13, I[3]).rect(x - 5, y - 14, 5, 1, I[3]).p(x - 6, y - 13, I[3]).p(x - 6, y - 12, I[2]).p(x - 5, y - 11, I[2]).p(x - 4, y - 12, I[2]);
L.rect(x + 1, y - 14, 5, 1, I[4]).p(x + 6, y - 13, I[4]).p(x + 1, y - 15, I[5]).p(x + 3, y - 15, I[3]);
L.p(x + 1, y - 13, I[2]).p(x + 2, y - 12, I[2]).p(x + 3, y - 12, I[3]);
const lx = x + 6;
L.p(lx, y - 12, I[3]).p(lx, y - 11, I[4]);
L.rect(lx - 1, y - 10, 3, 1, I[3]).rect(lx - 2, y - 9, 5, 1, I[2]).rect(lx - 3, y - 8, 7, 1, I[4]).p(lx - 3, y - 8, I[5]);
L.rect(lx - 2, y - 7, 5, 8, C.win[1]).rect(lx - 2, y - 7, 1, 8, I[2]).rect(lx + 2, y - 7, 1, 8, I[1]).rect(lx, y - 7, 1, 8, home_pedlar_mix(I[2], C.win[0], 0.5));
L.rect(lx - 3, y + 1, 7, 1, I[3]).rect(lx - 2, y + 2, 5, 1, I[2]).p(lx, y + 3, I[2]).p(lx, y + 4, I[3]);
return [lx, y - 2];
}
function home_pedlar_flame(L, fx, fy, f) {
const C = pedlar_C;
L.rect(fx - 1, fy - 4, 1, 6, f === 1 ? C.win[2] : '#e09a4c').rect(fx + 1, fy - 4, 1, 6, f === 2 ? C.win[2] : C.win[1]);
L.p(fx, fy + 1, C.fl3).p(fx, fy, C.fl2).p(fx, fy - 1, C.fl1).p(fx, fy - 2, f === 1 ? C.fl1 : C.fl0).p(fx, fy - 3, f === 2 ? C.fl0 : C.win[2]);
if (f === 0) L.p(fx, fy - 3, C.fl1);
if (f === 2) L.p(fx, fy - 4, C.fl2);
}
function home_pedlar_shrine(L, x, y, P) {
const R = pedlar_R, S = R.stone, T = R.tile, G = R.gold;
L.rect(x - 2, y - 3, 13, 1, home_pedlar_mix(T[4], pedlar_C.rimHi, 0.35)).rect(x - 1, y - 2, 11, 1, T[3]).rect(x - 2, y - 1, 13, 1, T[1]);
L.rect(x, y, 9, 15, S[5]).rect(x + 1, y + 1, 7, 13, S[1]).p(x + 1, y + 1, S[5]).p(x + 7, y + 1, S[5]);
L.rect(x + 2, y + 2, 5, 9, G[2]).rect(x + 3, y + 3, 3, 7, '#24304e').rect(x + 3, y + 3, 3, 2, R.skin[4]).p(x + 4, y + 3, R.skin[6]);
L.rect(x + 3, y + 5, 3, 5, '#2e3c62').p(x + 4, y + 6, '#3a4c78').p(x + 3, y + 9, '#1c2440').p(x + 5, y + 7, pedlar_C.gem2);
L.p(x + 2, y + 2, G[4]).p(x + 6, y + 2, G[3]).p(x + 4, y + 2, G[5]);
L.rect(x - 1, y + 15, 11, 1, S[6]).rect(x - 1, y + 16, 11, 1, S[3]).rect(x + 1, y + 17, 7, 1, P[0]);
L.p(x + 7, y + 12, '#3a4a2a').p(x + 6, y + 11, R.kerch[3]).p(x + 7, y + 11, R.paper[4]);
return [x + 4, y + 14];
}
function home_pedlar_votive(L, vx, vy, f) {
const K = pedlar_R.kerch, C = pedlar_C;
L.rect(vx - 1, vy - 2, 3, 3, K[3]).p(vx - 1, vy - 2, '#d9566e').p(vx, vy - 1, K[6]).p(vx + 1, vy, K[1]);
L.p(vx, vy - 3, f ? C.fl1 : C.fl2).p(vx, vy - 4, f === 1 ? C.fl3 : C.fl2);
for (const [i, j] of [[-2, -1], [2, -1], [-2, -3], [2, -3], [-1, -5], [1, -5]]) L.p(vx + i, vy + j, f ? '#3a1c1e' : '#301a1e');
}
function home_pedlar_balcony(L, x, y, P) {
const R = pedlar_R, S = R.stone, I = R.iron, T = R.tile;
L.rect(x - 2, y - 3, 12, 1, S[6]).rect(x - 2, y - 2, 12, 1, S[4]).rect(x - 1, y - 1, 10, 1, S[2]);
L.rect(x - 1, y, 1, 21, S[4]).rect(x + 8, y, 1, 21, S[2]).rect(x, y, 8, 21, '#24161a').rect(x + 3, y, 2, 21, '#120a0e');
L.rect(x + 1, y + 1, 2, 7, '#2c2036').rect(x + 5, y + 1, 2, 7, '#2c2036').p(x + 1, y + 1, '#3e2e4a').p(x + 5, y + 1, '#3e2e4a');
L.rect(x - 7, y + 21, 22, 1, S[6]).rect(x - 7, y + 22, 22, 2, S[3]).rect(x - 7, y + 24, 22, 1, S[1]);
for (const bx of [x - 5, x + 11]) L.rect(bx, y + 25, 2, 2, S[2]).p(bx + (bx < x ? 1 : 0), y + 27, S[1]);
L.rect(x - 5, y + 25, 18, 1, P[0]);
for (const [px, fl] of [[x - 6, 1], [x + 1, 0], [x + 9, 1]]) {
L.rect(px, y + 17, 4, 4, T[3]).rect(px, y + 17, 4, 1, T[5]).rect(px + 3, y + 18, 1, 3, T[1]);
L.rect(px - 1, y + 13, 6, 4, '#1a261c').rect(px, y + 12, 4, 1, '#22301e').p(px + 1, y + 13, '#2c3c28').p(px + 3, y + 14, '#2c3c28').p(px - 1, y + 16, '#121a12');
if (fl) L.p(px, y + 12, R.kerch[4]).p(px + 1, y + 11, R.kerch[5]).p(px + 4, y + 13, R.kerch[3]).p(px + 3, y + 12, R.kerch[4]);
}
L.rect(x - 7, y + 11, 22, 1, I[4]).rect(x - 7, y + 12, 22, 1, I[1]);
for (let bx = x - 7; bx < x + 15; bx += 3) L.rect(bx, y + 13, 1, 8, I[2]);
L.rect(x - 7, y + 16, 22, 1, I[2]);
}
function home_pedlar_peel(L, x0, y0, w, h, P, seed) {
const Br = pedlar_R.terra;
for (let y = y0 - 1; y <= y0 + h; y++) for (let x = x0 - 1; x <= x0 + w; x++) {
const u = (x + 0.5 - x0 - w / 2) / (w / 2), v = (y + 0.5 - y0 - h / 2) / (h / 2), n = (pedlar_hash(x, y, seed) % 100) / 100;
const d = u * u + v * v + (n - 0.5) * 0.5;
if (d > 1.1) continue;
if (d > 0.84) { L.p(x, y, v < 0.1 ? P[5] : P[1]); continue; }
const row = Math.floor((y - y0) / 3), mort = (y - y0) % 3 === 2 || (x - x0 + (row & 1) * 3) % 6 === 0;
L.p(x, y, mort ? P[1] : (pedlar_hash(x >> 2, row, seed) % 3 === 0 ? Br[4] : Br[3]));
}
}
function home_pedlar_streaks(L, x, y, w, len, seed) {
for (let i = 0; i < w; i++) {
const q = pedlar_hash(x + i, seed, 31) % 9;
if (q > 2 || i === 0 || i === w - 1) continue;
const ln = Math.round(len * (0.5 + q * 0.3));
for (let j = 0; j < ln; j++) { if (j > ln * 0.6 && !dith(x + i, y + j)) continue; const c = L.g(x + i, y + j); if (c) L.p(x + i, y + j, pedlar_bump(c, -1)); }
}
}
function home_pedlar_pipe(L, x, y0, y1) {
const I = pedlar_R.iron;
for (let y = y0; y < y1; y++) L.p(x, y, I[3]).p(x + 1, y, I[1]);
for (let y = y0 + 6; y < y1; y += 16) L.rect(x - 1, y, 4, 1, I[2]).p(x - 1, y, I[4]);
L.rect(x - 1, y0 - 1, 4, 2, I[2]).p(x - 1, y0 - 1, I[4]);
L.rect(x - 1, y1 - 3, 4, 3, I[2]).p(x + 2, y1 - 1, I[1]);
}
function home_pedlar_door(L, x, y, w, h) {
const R = pedlar_R, S = R.stone, Wd = R.wood, B = R.brass;
const r = w / 2, cx = x + r, ay = y + r;
for (let j = -3; j < h; j++) for (let i = -3; i < w + 3; i++) {
const px = x + i, py = y + j, dx = px + 0.5 - cx, dy = py + 0.5 - ay, d = Math.hypot(dx, dy);
if (py < ay && d > r + 3) continue;
if (py < ay ? d > r : (i < 0 || i >= w)) {
if (py >= ay && (i < -2 || i > w + 1)) continue;
const a = Math.atan2(dy, dx), vs = Math.floor((a + Math.PI) / (Math.PI / 7));
let c = py < ay ? ((vs & 1) ? S[4] : S[3]) : (i < 0 ? (i === -1 ? S[4] : S[3]) : S[2]);
if (py < ay && d > r + 2.2) c = S[5];
if (py < ay && d < r + 0.9) c = S[1];
L.p(px, py, c);
continue;
}
const pl = (i % 4 + 4) % 4;
let c = pl === 3 ? Wd[0] : pl === 0 ? Wd[2] : Wd[1];
if (py > y + h - 3) c = Wd[0];
L.p(px, py, c);
}
for (let j = Math.round(ay) + 2; j < y + h - 2; j += 5) for (let i = 1; i < w; i += 4) L.p(x + i, j, R.iron[4]);
L.p(x + Math.round(w / 2) + 2, y + Math.round(h * 0.55), B[5]).p(x + Math.round(w / 2) + 2, y + Math.round(h * 0.55) + 1, B[3]).p(x + Math.round(w / 2) + 1, y + Math.round(h * 0.55) + 1, B[2]);
L.rect(x - 3, y + h - 1, w + 6, 1, S[5]).p(x - 3, y + h - 1, S[3]);
}
function home_pedlar_bottega(L, x, y, w, h) {
const R = pedlar_R, Wd = R.wood;
home_pedlar_door(L, x, y, w, h);
for (let j = Math.round(y + w / 2); j < y + h - 1; j++) for (let i = 0; i < w; i++) {
const c = L.g(x + i, j);
if (c) L.p(x + i, j, (i % 5 === 4) ? Wd[0] : (j - y) % 9 === 0 ? Wd[3] : (i % 5 === 0 ? Wd[2] : Wd[1]));
}
L.rect(x - 1, y + Math.round(h * 0.6), w + 2, 1, R.iron[3]).p(x + Math.round(w / 2), y + Math.round(h * 0.6), R.iron[5]);
}
function home_pedlar_osteria(L, x, y, w, h) {
const R = pedlar_R, C = pedlar_C, Wd = R.wood, W0 = C.win;
home_pedlar_door(L, x, y, w, h);
const r = w / 2, cx = x + r, ay = y + r;
for (let j = y; j < y + h - 1; j++) for (let i = 0; i < w; i++) {
const px = x + i, dx = px + 0.5 - cx, dy = j + 0.5 - ay;
if (j < ay && dx * dx + dy * dy > r * r) continue;
const d = Math.abs(dx) / r;
L.p(px, j, j > y + h - 6 ? W0[1] : d > 0.75 ? W0[0] : d > 0.4 ? (dith(px, j) ? W0[1] : '#a0602e') : W0[1]);
}
const sy = y + Math.round(h * 0.42);
L.rect(x + 1, sy, w - 2, 1, '#3a2014');
for (let i = 2; i < w - 2; i += 2) L.rect(x + i, sy - 3, 1, 3, i % 4 ? '#2a1a14' : '#1e2a1c').p(x + i, sy - 4, '#2a1a14');
L.rect(x + 1, y + h - 9, w - 5, 5, '#3a2014').rect(x + 1, y + h - 9, w - 5, 1, '#6a3a1e');
L.p(x + w - 3, y + h - 5, '#3a2014').p(x + w - 3, y + h - 4, '#3a2014').rect(x + w - 4, y + h - 6, 3, 1, '#3a2014');
L.p(Math.round(cx), y + 3, W0[2]).p(Math.round(cx) - 1, y + 3, '#ffe08a');
for (let i = 0; i < Math.floor(w / 2); i++) for (let j = Math.round(ay) - 1; j < y + h - 2; j++) if (i % 2 === 0) L.p(x + i, j, j % 4 === 0 ? '#5a2a20' : '#7a3a26');
L.rect(x - 3, y + Math.round(r) + 1, 2, h - Math.round(r) - 2, Wd[2]).rect(x + w + 1, y + Math.round(r) + 1, 2, h - Math.round(r) - 2, Wd[1]);
return [Math.round(cx), y + Math.round(h * 0.55)];
}
function home_pedlar_grate(L, x, y, lit) {
const R = pedlar_R, S = R.stone, C = pedlar_C;
L.rect(x - 2, y - 2, 11, 12, S[4]).rect(x - 1, y - 1, 9, 10, S[1]).rect(x, y, 7, 8, lit ? C.win[0] : C.lit);
if (lit) L.rect(x + 1, y + 1, 5, 6, '#8a4a2a').rect(x + 2, y + 2, 3, 3, C.win[1]);
for (let i = 0; i < 7; i += 2) L.rect(x + i, y - 1, 1, 10, R.iron[3]);
for (let j = 1; j < 8; j += 3) L.rect(x - 1, y + j, 9, 1, R.iron[2]);
L.rect(x - 2, y + 10, 11, 1, S[5]);
}
function home_pedlar_garment(L, x, y, kind, P, s) {
const Wd = pedlar_R.wood;
if (kind === 'sheet') {
const w = 12, h = 14;
for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
const dx = j > 6 ? s : 0, fold = i % 4;
L.p(x + i + dx, y + j, j === 0 ? P[5] : j === h - 1 ? P[2] : fold === 0 ? P[2] : fold === 3 ? P[3] : P[4]);
}
L.p(x, y, Wd[5]).p(x + w - 1, y, Wd[5]);
} else if (kind === 'shirt') {
const w = 7, h = 9;
L.rect(x, y, w, 3, P[4]).rect(x, y, w, 1, P[5]);
L.rect(x - 2, y + 1, 2, 3, P[3]).rect(x + w, y + 1, 2, 3, P[3]).p(x - 2 + (s < 0 ? -1 : 0), y + 4, P[2]).p(x + w + 1 + (s > 0 ? 1 : 0), y + 4, P[2]);
L.rect(x + 1 + s, y + 3, w - 2, h - 3, P[3]).rect(x + 1 + s, y + 3, 1, h - 3, P[4]).p(x + 3 + s, y + 4, P[2]).p(x + 3 + s, y + 6, P[2]);
L.p(x + 1, y, Wd[5]).p(x + w - 2, y, Wd[5]);
} else if (kind === 'trousers') {
const w = 6, h = 12;
L.rect(x, y, w, 3, P[3]).rect(x, y, w, 1, P[4]);
L.rect(x + (s < 0 ? -1 : 0), y + 3, 2, h - 3, P[3]).rect(x + 4 + (s > 0 ? 1 : 0), y + 3, 2, h - 3, P[2]).p(x, y + 3, P[4]);
L.p(x, y, Wd[5]).p(x + w - 1, y, Wd[5]);
} else if (kind === 'cloth') {
const w = 5, h = 7;
L.rect(x, y, w, 2, P[4]).rect(x + s, y + 2, w, h - 2, P[3]).rect(x + s, y + h - 1, w, 1, P[2]).p(x + 1, y + 1, P[5]);
L.p(x, y, Wd[5]).p(x + w - 1, y, Wd[5]);
} else if (kind === 'socks') {
L.rect(x, y, 2, 5, P[3]).rect(x + 1 + s, y + 4, 2, 1, P[3]).p(x, y, Wd[5]);
L.rect(x + 4, y, 2, 5, P[4]).rect(x + 5 + s, y + 4, 2, 1, P[4]).p(x + 4, y, Wd[5]);
}
}
const home_pedlar_GW = { sheet: 12, shirt: 7, trousers: 6, cloth: 5, socks: 6 };
function home_pedlar_line(L, xa, ya, xb, yb, sag) {
const at = s => [Math.round(xa + (xb - xa) * s), Math.round(ya + (yb - ya) * s + sag * 4 * s * (1 - s))];
const n = Math.max(2, Math.abs(xb - xa) * 2);
for (let i = 0; i <= n; i++) { const [x, y] = at(i / n); L.p(x, y, '#2a2230'); }
return at;
}
function home_pedlar_street(L, g) {
const R = pedlar_R, S = R.stone, C = pedlar_C, W = g.W, H = g.H, p = g.par;
const wallH = home_pedlar_cl(Math.round((H - p) * 0.4), 3, 8);
const gap0 = g.cx - 8, gap1 = g.cx + 8;
for (let x = 0; x < W; x++) {
if (x >= gap0 && x < gap1) continue;
L.p(x, p, home_pedlar_mix(S[7], C.rimHi, 0.25)).p(x, p + 1, S[5]).p(x, p + 2, S[2]);
for (let y = p + 3; y < p + 3 + wallH; y++) {
const row = Math.floor((y - p - 3) / 3), u = (x + (row & 1) * 4 + 100) % 9;
L.p(x, y, (y - p - 3) % 3 === 2 || u === 0 ? S[1] : S[pedlar_hash(Math.floor((x + (row & 1) * 4 + 100) / 9), row, 3) % 3 === 0 ? 4 : 3]);
}
}
for (let y = p; y < p + 3 + wallH; y++) {
const st = (y - p) % 3;
for (let x = gap0; x < gap1; x++) L.p(x, y, st === 0 ? S[5] : st === 1 ? S[3] : S[1]);
}
for (const x of [gap0, gap1 - 1]) L.rect(x, p - 4, 1, 4 + 3 + wallH, S[4]).p(x, p - 5, S[6]);
const bx = gap0 - 15;
pedlar_stack(L, bx, p, [[10, 2, R.bkR], [9, 3, R.bkG], [10, 2, R.bkO]]);
L.rect(bx + 4, p - 7, 1, 7, R.paper[4]).p(bx + 4, p - 8, R.paper[5]).p(bx + 5, p - 8, R.paper[3]);
L.line(gap1 - 2, p - 3, gap1 - 6, p + wallH, R.iron[3]);
for (let y = p + 3 + wallH, ri = 0; y < H; ri++) {
const rh = 2 + Math.min(3, ri), rw = 5 + ri * 2;
for (let x = 0; x < W; x++) {
const off = (ri & 1) ? Math.floor(rw / 2) : 0, col = Math.floor((x + 600 + off) / rw), u = (x + 600 + off) % rw;
const q = pedlar_hash(col, ri, 11) % 7, k = q < 2 ? 1 : q < 5 ? 2 : 3;
for (let v = 0; v < rh; v++) L.p(x, y + v, u === rw - 1 || v === rh - 1 ? S[0] : S[v === 0 ? k + 2 : u === rw - 2 ? Math.max(0, k - 1) : k]);
}
y += rh;
}
}
function home_pedlar_torre(L, x0, x1, y1) {
const S = pedlar_R.stone, C = pedlar_C, Wd = pedlar_R.wood;
for (let y = 0; y < y1; y++) for (let x = Math.max(0, x0); x < x1; x++) {
const row = Math.floor(y / 4), u = (x + (row & 1) * 5 + 50) % 10;
let c = (y % 4 === 3 || u === 0) ? S[1] : S[2 + (pedlar_hash(Math.floor((x + (row & 1) * 5 + 50) / 10), row, 2) % 4 === 0 ? 1 : 0)];
if (x === x1 - 1) c = home_pedlar_mix(S[5], C.rimLo, 0.4); else if (x === x1 - 2 && y % 4 !== 3) c = S[3];
else if (x === x0) c = S[1];
L.p(x, y, c);
}
for (let y = 9; y < y1 - 4; y += 17) for (let x = x0 + 5; x < x1 - 4; x += 10) L.rect(x, y, 2, 2, S[0]).p(x, y + 2, S[3]);
const sx = Math.round((x0 + x1) / 2);
if (y1 > 46) { L.rect(sx - 2, y1 - 44, 5, 14, S[0]).p(sx - 2, y1 - 44, S[2]).p(sx + 2, y1 - 44, S[2]).rect(sx - 3, y1 - 30, 7, 1, S[4]).rect(sx - 2, y1 - 45, 5, 1, S[3]); }
if (y1 > 20) L.rect(sx - 8, y1 - 16, 1, 6, S[0]);
if (y1 > 60) L.rect(x1 - 1, y1 - 58, 4, 2, Wd[2]).p(x1 + 2, y1 - 58, Wd[4]);
}
function home_pedlar_roofR(L, x0, eave) {
const R = pedlar_R, T = R.tile, S = R.stone, P = R.rose, Wd = R.wood, C = pedlar_C;
const ax = x0 + 12, aw = 41, ay = eave - 31, ah = 23;
for (let i = 0; i < 4; i++) {
const px = ax + i * 13;
for (let y = ay + 3; y < eave - 8; y++) for (let k = 0; k < 3; k++) L.p(px + k, y, (y - ay) % 3 === 2 ? P[0] : k === 0 ? home_pedlar_mix(P[3], C.rimLo, 0.2) : k === 2 ? P[1] : P[2]);
}
for (let x = ax; x < ax + aw; x++) for (let y = eave - 15; y < eave - 8; y++) {
if (((x - ax) % 13) < 3) continue;
L.p(x, y, y === eave - 15 ? P[4] : y === eave - 14 ? P[2] : (y - eave) % 3 === 0 ? P[0] : P[1]);
}
for (const px of [ax + 5, ax + 21]) L.rect(px, eave - 18, 3, 3, T[3]).p(px, eave - 18, T[5]).rect(px - 1, eave - 21, 5, 3, '#1a261c').p(px + 1, eave - 22, '#22301e');
L.rect(ax - 3, ay, aw + 6, 1, home_pedlar_mix(T[4], C.rimHi, 0.45)).rect(ax - 3, ay + 1, aw + 6, 1, T[3]).rect(ax - 2, ay + 2, aw + 4, 1, T[1]).rect(ax - 1, ay + 3, aw + 2, 1, Wd[0]);
for (let x = ax - 3; x < ax + aw + 3; x += 3) L.p(x, ay + 1, T[1]);
const cx = ax + aw + 6, cy = eave - 26;
L.rect(cx, cy, 6, eave - 8 - cy, S[3]).rect(cx, cy, 1, eave - 8 - cy, home_pedlar_mix(S[5], C.rimLo, 0.2)).rect(cx + 5, cy, 1, eave - 8 - cy, S[1]);
for (let y = cy + 3; y < eave - 8; y += 4) L.rect(cx + 1, y, 4, 1, S[2]);
L.rect(cx - 1, cy - 1, 8, 1, S[5]).p(cx, cy - 2, S[2]).p(cx + 5, cy - 2, S[2]).p(cx, cy - 3, S[2]).p(cx + 5, cy - 3, S[2]);
L.rect(cx - 1, cy - 4, 8, 1, T[2]).rect(cx, cy - 5, 6, 1, T[3]).rect(cx + 1, cy - 6, 4, 1, home_pedlar_mix(T[4], C.rimHi, 0.45));
return { ax, ay, aw, chim: [cx + 2, cy - 3] };
}
function home_pedlar_rim(L, g, eL, eR) {
const C = pedlar_C;
for (let y = Math.max(0, eL); y < g.H; y++) { const c = L.g(g.nl - 1, y); if (c) L.p(g.nl - 1, y, home_pedlar_mix(c, C.rimLo, 0.3)); }
for (let y = Math.max(0, eR); y < g.H; y++) { const c = L.g(g.nr, y); if (c) L.p(g.nr, y, home_pedlar_mix(c, C.rimLo, 0.24)); }
}
const home_pedlar_SWIFT = [
['#.....#', '.#...#.', '..#.#..', '...#...'],
['.......', '##...##', '..###..', '...#...'],
['.......', '.......', '###.###', '...#...'],
];
function home_pedlar_swift(L, x, y, f, small) {
const sp = home_pedlar_SWIFT[f];
sp.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#' && !(small && (i === 0 || i === 6))) L.p(x + i - 3, y + j, '#120e16'); });
}
function home_pedlar_menu(W, H) {
const R = pedlar_R, C = pedlar_C, S = R.stone, g = home_pedlar_geo(W, H), cx = g.cx;
const L = Layer(W, H);
home_pedlar_sky(L, g.hz, g.k, home_pedlar_DUSK);
const starMax = Math.max(8, Math.round(g.hz - 60 * g.k * 0.6));
const stars = home_pedlar_stars(L, W, Math.round(W * starMax / 300), starMax, 17, C.star);
home_pedlar_range(L, W, H, g.hz + 2, 5, 0.75 + 0.3 * g.k, C.mtn, C.haze, 0.5, true);
home_pedlar_range(L, W, H, g.hz + 5, 9, 0.35 + 0.1 * g.k, ['#1e1830', '#231c36', '#28203c', '#30264a'], C.haze, 0.4, false);
const hills = home_pedlar_hills(L, W, g.hz + 2, g.par + 4, false);
home_pedlar_mist(L, W, g.town - 6, 3, home_pedlar_mix(C.haze, '#8a7090', 0.3), 0.32);
const tx = cx + Math.round(W * 0.12) - 5, ttop = g.hz - Math.round(18 + 10 * (g.k - 0.8));
home_pedlar_town(L, W, H, g.town, g.par + 2, 61, false, (r, yr, n) => {
if (r !== Math.floor(n * 0.4)) return;
home_pedlar_church(L, tx - 22, yr - 6, 15, false);
home_pedlar_belltower(L, tx, ttop, yr + 4, false);
});
const M = Layer(W, H), mw = home_pedlar_cl(Math.round(W * 0.09), 16, 44);
const mLroof = g.hz - Math.round(10 + 8 * g.k), mRroof = g.hz - Math.round(14 + 10 * g.k);
home_pedlar_midHouse(M, { x0: g.nl - 10, x1: g.nl + mw, roof: mLroof, base: g.par + 2, ramp: 'terra', seed: 11, chimney: 6 });
const mR = home_pedlar_midHouse(M, { x0: g.nr - mw - 4, x1: g.nr + 12, roof: mRroof, base: g.par + 2, ramp: 'ochre', seed: 23, gable: 5 });
home_pedlar_haze(M, C.haze, 0.125, new Set([C.win[0], C.win[1], C.win[2]]));
home_pedlar_put(L, M);
home_pedlar_street(L, g);
const LFH = [38, 34, 34, 30, 28], LWH = [17, 15, 15, 12, 11], LPED = [1, 2, 0, 0, 0];
const RFH = [36, 33, 33, 29, 27], RWH = [16, 15, 15, 12, 11], RPED = [2, 0, 0, 0, 0];
const tops = fh => { const o = []; let y = H - 34; for (const h of fh) { y -= h; o.push(y); } return o; };
const tL = tops(LFH), tR = tops(RFH), eL = tL[4] - 16, eR = tR[4] - 14;
const wyL = f => tL[f] + LFH[f] - LWH[f] - 9, wyR = f => tR[f] + RFH[f] - RWH[f] - 9;
home_pedlar_torre(L, Math.max(-6, g.nl - 60), Math.max(14, g.nl - 22), eL - 6);
const left = home_pedlar_nearHouse(L, { x0: -60, x1: g.nl, eave: eL, gfH: 34, ramp: 'ochre', seed: 3, side: -1 });
const right = home_pedlar_nearHouse(L, { x0: g.nr, x1: W + 60, eave: eR, gfH: 34, ramp: 'rose', seed: 7, side: 1 });
const roofR = home_pedlar_roofR(L, g.nr, eR);
for (let x = 0; x < g.nl; x++) L.p(x, tL[0] - 1, left.P[5]).p(x, tL[0], left.P[1]);
for (let x = g.nr; x < W; x++) L.p(x, tR[0] - 1, right.P[5]).p(x, tR[0], right.P[1]);
const LF = [[[18, 0], [46, 3], [74, 0]], [[18, 'b'], [46, 'f'], [74, 1]], [[18, 2], [46, 1], [74, 2]], [[18, 3], [46, 0], [74, 3]], [[18, 1], [46, 2], [74, 0]]];
LF.forEach((row, f) => {
const wy = wyL(f), h = LWH[f], j = (f * 2) % 3 - 1;
for (const [dx, st] of row) {
const wx = g.nl - dx - 8 + j;
if (wx < -14) continue;
if (st === 'b') { home_pedlar_balcony(L, wx, tL[f] + LFH[f] - 25, left.P); continue; }
const s = st === 'f' ? 5 : st;
if (s !== 5) home_pedlar_streaks(L, wx - 1, wy + h + 3, 10, 14, f * 7 + dx);
home_pedlar_win(L, wx, wy, s, left.P, h, LPED[f]);
if (s === 3) home_pedlar_spill(L, wx, wy, h);
}
});
for (let x = g.nl - 4 - 14 * 6; x < g.nl - 6; x += 14) if (x > -6) home_pedlar_attic(L, x, eL + 6, left.P);
home_pedlar_peel(L, g.nl - 36, tL[2] + 20, 9, 6, left.P, 4);
home_pedlar_peel(L, g.nl - 64, tL[0] + 4, 7, 5, left.P, 8);
home_pedlar_pipe(L, g.nl - 37, eL + 1, H - 1);
home_pedlar_door(L, g.nl - 28, H - 30, 13, 30);
home_pedlar_grate(L, g.nl - 58, H - 24, false);
const RF = [[[10, 's'], [38, 0], [66, 1]], [[10, 4], [38, 0], [66, 2]], [[10, 0], [38, 3], [66, 0]], [[10, 'w'], [38, 2], [66, 1]], [[10, 1], [38, 0], [66, 3]]];
let toggle = null, vot = null;
RF.forEach((row, f) => {
const wy = wyR(f), h = RWH[f], j = (f % 3) - 1;
for (const [dx, st] of row) {
const wx = g.nr + dx + j;
if (wx > W + 6) continue;
if (st === 's') { vot = home_pedlar_shrine(L, wx - 1, tR[f] + RFH[f] - 22, right.P); continue; }
const s = st === 'w' ? 1 : st;
home_pedlar_streaks(L, wx - 1, wy + h + 3, 10, 12, f * 5 + dx + 40);
home_pedlar_win(L, wx, wy, s, right.P, h, RPED[f]);
if (s >= 3) home_pedlar_spill(L, wx, wy, h);
if (st === 'w') toggle = [wx, wy, h];
}
});
for (let x = g.nr + 8; x < W + 4; x += 14) home_pedlar_attic(L, x, eR + 5, right.P);
home_pedlar_peel(L, g.nr + 22, tR[2] + 18, 10, 7, right.P, 12);
home_pedlar_pipe(L, g.nr + 27, eR + 1, H - 1);
home_pedlar_door(L, g.nr + 8, H - 30, 13, 30);
const ost = home_pedlar_osteria(L, g.nr + 36, H - 30, 17, 30);
const frame = (xa, xb, e, out) => {
for (let y = Math.max(0, e); y < H; y++) for (let x = Math.max(0, xa); x < Math.min(W, xb); x++) {
const ex = out < 0 ? x : W - 1 - x, ey = y - e;
const d = Math.max(ex < 5 ? 1 : 1 - (ex - 5) / 5, ey < 7 ? 1 : 1 - (ey - 7) / 5);
if (d > (pedlar_BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16) { const c = L.d[y * W + x]; L.d[y * W + x] = pedlar_bump(c, -1); }
}
};
frame(0, g.nl, eL, -1); frame(g.nr, W, eR, 1);
home_pedlar_eave(L, -2, g.nl + 7, eL);
home_pedlar_eave(L, g.nr - 7, W + 2, eR);
const lan = [g.nl - 5, H - 40];
const pre = home_pedlar_copy(L);
const light = (Ly, f) => {
pedlar_glow(Ly, lan[0] + 6, lan[1] - 4, 50 + f * 3, 46 + f * 2, 4.2 + f * 0.4, 0, H);
pedlar_glow(Ly, ost[0], ost[1], 22, 20, 2.2, 0, H - 31);
const fp = home_pedlar_lantern(Ly, lan[0], lan[1]);
home_pedlar_rim(Ly, g, eL, eR);
return fp;
};
const [fx, fy] = light(L, 0);
home_pedlar_flame(L, fx, fy, 0);
if (vot) home_pedlar_votive(L, vot[0], vot[1], 0);
const lit1 = home_pedlar_copy(pre); light(lit1, 1);
const noWash = home_pedlar_copy(L);
let wf = 4; while (wf > 1 && Math.min(wyL(wf), wyR(wf)) < 14) wf--;
const wash = [], ya = wyL(wf) + 2, yb = wyR(wf) + 2;
if (Math.min(ya, yb) >= 12) {
L.p(g.nl - 12, ya, R.iron[4]).p(g.nl - 12, ya + 1, R.iron[2]).p(g.nr + 2, yb, R.iron[4]).p(g.nr + 2, yb + 1, R.iron[2]);
const line1 = home_pedlar_line(L, g.nl - 11, ya, g.nr + 1, yb, Math.round(6 + (g.nr - g.nl) * 0.03));
const span = g.nr - g.nl;
for (const [s, kind, P] of [[0.045, 'shirt', R.paper], [0.1, 'cloth', R.kerch], [0.15, 'trousers', R.bkB], [0.8, 'sheet', R.paper], [0.9, 'socks', R.wool], [0.955, 'cloth', R.bkG]]) {
if (span < 90 && s > 0.12 && s < 0.88) continue;
const [x, y] = line1(s);
wash.push([Math.round(x - home_pedlar_GW[kind] / 2), y, kind, P]);
}
}
for (const [x, y, kind, P] of wash) home_pedlar_garment(L, x, y, kind, P, 0);
const lanDiff = home_pedlar_diff(noWash, (() => { home_pedlar_flame(lit1, fx, fy, 0); if (vot) home_pedlar_votive(lit1, vot[0], vot[1], 0); return lit1; })());
const Tw = home_pedlar_copy(noWash);
const washSp = wash.map(([x, y, kind, P]) => [-1, 1].map(s => {
const bx = x - 3, by = y - 1, bw = home_pedlar_GW[kind] + 7, bh = 16;
home_pedlar_garment(Tw, x, y, kind, P, s);
const sp = home_pedlar_box(Tw, bx, by, bw, bh);
for (let yy = Math.max(0, by); yy < Math.min(H, by + bh); yy++) for (let xx = Math.max(0, bx); xx < Math.min(W, bx + bw); xx++) Tw.d[yy * W + xx] = noWash.d[yy * W + xx];
return sp;
}));
let winSp = null;
if (toggle) { const T = home_pedlar_copy(L); home_pedlar_win(T, toggle[0], toggle[1], 3, right.P, toggle[2]); home_pedlar_spill(T, toggle[0], toggle[1], toggle[2]); winSp = home_pedlar_diff(L, T); }
const tw = stars.filter(([x, y, k]) => k > 0 && L.g(x, y) === C.star[k]).slice(0, 14);
const chim = roofR.chim;
return { base: L, fx: (t) => home_pedlar_menuFx(W, H, t, L, { lanDiff, fx, fy, vot, washSp, winSp, tw, chim, sy: Math.round(g.hz - 60 * g.k * 0.6) }) };
}
function home_pedlar_menuFx(W, H, t, B, s) {
const C = pedlar_C, O = Layer(W, H);
const fk = Math.floor(t / 120), f = [0, 1, 0, 2, 0, 0, 1, 2, 0, 1][fk % 10];
if ((fk * 7) % 5 < 2) home_pedlar_paint(O, s.lanDiff);
home_pedlar_flame(O, s.fx, s.fy, f);
if (s.vot) home_pedlar_votive(O, s.vot[0], s.vot[1], ((fk * 3) % 7) < 2 ? 1 : 0);
s.washSp.forEach((sp, i) => {
const u = ((t + i * 350) % 9000 + 9000) % 9000;
if (u < 3000 || u >= 5800) return;
const p = [1, 1, 0, 1, 1, 0, -1][Math.floor((u - 3000) / 400)];
if (p) home_pedlar_paint(O, sp[p < 0 ? 0 : 1]);
});
if (s.winSp) { const u = ((t % 52000) + 52000) % 52000; if (u > 14000) home_pedlar_paint(O, s.winSp); }
s.tw.forEach(([x, y, k], i) => { const u = ((t + i * 1777) % 6100 + 6100) % 6100; if (u < 260) O.p(x, y, C.star[2]); else if (u < 520 && k === 2) O.p(x, y, C.star[1]); });
for (let k = 0; k < 8; k++) {
const p = ((t / 4200 + k / 8) % 1 + 1) % 1;
const x = Math.round(s.chim[0] + 1 - p * 12 + Math.sin(p * 6 + k * 1.7) * 1.3), y = Math.round(s.chim[1] - 2 - p * 20);
const c = B.g(x, y); if (c) O.p(x, y, home_pedlar_mix(c, '#9a8ea0', Math.round(4 * (1 - p)) / 10));
if (p < 0.5) { const c2 = B.g(x + 1, y); if (c2) O.p(x + 1, y, home_pedlar_mix(c2, '#9a8ea0', 0.2)); }
}
const u = ((t % 23000) + 23000) % 23000;
if (u < 5200) {
const p = u / 5200, dir = Math.floor(t / 23000) % 2 ? 1 : -1;
for (let j = 0; j < 4; j++) {
const q = p * 1.25 - j * 0.07;
if (q < 0 || q > 1) continue;
const x0 = dir > 0 ? -12 : W + 12, x = Math.round(x0 + dir * q * (W + 24)), y = Math.round(s.sy + j * 5 + Math.sin(q * 7 + j) * 8 - Math.sin(q * 3.1) * 12);
const fr = Math.floor(t / 70 + j * 2) % 6, fm = fr < 3 ? fr : 1;
home_pedlar_swift(O, x, y, fm, j === 3);
}
}
return O;
}
const home_pedlar_NIGHT = [[0, '#0b0a16'], [14, '#0d0c19'], [24, '#100e1d'], [32, '#131022'], [39, '#161327'], [45, '#19152b'], [50, '#1c1830'],
[54, '#201b34'], [57, '#241e38'], [60, '#28223c']];
const home_pedlar_NT = { star: ['#262440', '#3e3a62', '#6a6698'], moon: ['#cfc6a8', '#e8dfc2', '#f6efd8'], moonDark: '#16142a', halo: '#1e1a34',
rim: '#5c5a8c', mtn: ['#110f1f', '#141224', '#17142a', '#1b1830', '#221e3a', '#2a2644'], haze: '#1c1830' };
function home_pedlar_roofPlane(L, pts, top, along, lit, seed) {
const T = pedlar_R.tile;
const ramp = home_pedlar_memo('RT', () => [T[0], T[1], T[2], T[3], T[4], T[5]].map((c, i) => home_pedlar_mix(i > 3 ? home_pedlar_mix(c, home_pedlar_NT.rim, 0.3) : c, '#16131f', 0.58 - i * 0.04)));
let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
x0 = Math.max(0, Math.floor(x0)); x1 = Math.min(L.w, Math.ceil(x1) + 1); y0 = Math.max(0, Math.floor(y0)); y1 = Math.min(L.h, Math.ceil(y1) + 1);
const M = Layer(x1 - x0 + 2, y1 - y0 + 2); M.poly(pts.map(([x, y]) => [x - x0, y - y0]), '#000000');
const crs = [], len = Math.max(y1, x1) - Math.min(y0, x0) + 4;
for (let v = 0, c = 0, h = 3; v < len + 200; c++) { for (let j = 0; j < h; j++) crs.push([c, j, h]); v += h; h = Math.min(7, 3 + Math.floor(v / 14)); }
for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
if (!M.d[(y - y0) * M.w + (x - x0)]) continue;
const u = along === 'down' ? x : y, v = along === 'down' ? y - top : Math.abs(x - top);
const cw = along === 'down' ? 3 : 2, ch = ((u % cw) + cw) % cw, [c, j, h] = crs[home_pedlar_cl(v, 0, crs.length - 1)];
let k = along === 'down' ? (ch === 0 ? 0 : ch === 1 ? 1 : 2) : (ch === 0 ? 0 : 1);
if (j === h - 1) k = 0;
else if (j === 0 && k > 0) k++;
if (pedlar_hash(Math.floor(u / cw), c, seed) % 11 === 0 && k > 0) k--;
L.p(x, y, ramp[home_pedlar_cl(k + lit, 0, 5)]);
}
}
function home_pedlar_ridge(L, xa, ya, xb, yb) {
const T = pedlar_R.tile, N = home_pedlar_NT, n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya));
for (let i = 0; i <= n; i++) {
const x = Math.round(xa + (xb - xa) * i / n), y = Math.round(ya + (yb - ya) * i / n);
L.p(x, y, i % 3 === 0 ? home_pedlar_mix(T[1], '#1a1830', 0.3) : home_pedlar_mix(T[3], N.rim, 0.35)).p(x, y + 1, home_pedlar_mix(T[1], '#1a1830', 0.3));
if (i % 3 === 1) L.p(x, y - 1, home_pedlar_mix(T[2], N.rim, 0.3));
}
}
function home_pedlar_chimney(L, x, y, h, P) {
const T = pedlar_R.tile, N = home_pedlar_NT, ramp = P.map(c => home_pedlar_mix(c, '#1a1830', 0.3));
L.rect(x, y, 7, h, ramp[2]).rect(x + 5, y, 2, h, home_pedlar_mix(ramp[4], N.rim, 0.25)).rect(x, y, 1, h, ramp[1]);
for (let j = 3; j < h; j += 4) L.rect(x + 1, y + j, 4, 1, ramp[1]);
L.rect(x - 1, y - 1, 9, 1, ramp[4]).p(x, y - 2, ramp[1]).p(x + 6, y - 2, ramp[1]).p(x, y - 3, ramp[1]).p(x + 6, y - 3, home_pedlar_mix(ramp[4], N.rim, 0.3));
L.rect(x - 1, y - 4, 9, 1, home_pedlar_mix(T[2], '#1a1830', 0.3)).rect(x, y - 5, 7, 1, home_pedlar_mix(T[3], '#1a1830', 0.3)).rect(x + 1, y - 6, 5, 1, home_pedlar_mix(T[4], N.rim, 0.4));
L.rect(x + 1, y - 3, 5, 2, '#0a080c');
return [x + 3, y - 4];
}
function home_pedlar_dormer(L, x, y, lit, P) {
const T = pedlar_R.tile, C = pedlar_C, N = home_pedlar_NT, ramp = P.map(c => home_pedlar_mix(c, '#1a1830', 0.3)), S = pedlar_R.stone;
L.rect(x, y, 11, 11, ramp[2]).rect(x + 9, y, 2, 11, home_pedlar_mix(ramp[4], N.rim, 0.2));
L.poly([[x - 2, y + 1], [x + 5.5, y - 5], [x + 13, y + 1]], home_pedlar_mix(T[2], '#1a1830', 0.3));
L.line(x - 2, y, x + 5, y - 5, home_pedlar_mix(T[1], '#1a1830', 0.3)).line(x + 6, y - 5, x + 12, y, home_pedlar_mix(T[4], N.rim, 0.4));
L.rect(x + 2, y + 2, 7, 8, home_pedlar_mix(S[3], '#1a1830', 0.2));
L.rect(x + 3, y + 3, 5, 6, lit ? C.win[1] : C.lit);
if (lit) L.rect(x + 3, y + 3, 5, 6, C.win[0]).rect(x + 4, y + 4, 3, 4, C.win[1]).p(x + 4, y + 4, C.win[2]).rect(x + 5, y + 3, 1, 6, '#4a2a18').rect(x + 3, y + 6, 5, 1, '#4a2a18');
L.rect(x + 1, y + 10, 9, 1, home_pedlar_mix(S[5], N.rim, 0.2));
return [x + 5, y + 6];
}
function home_pedlar_campanile(L, x, w, top, bottom) {
const S = pedlar_R.stone, B = pedlar_R.brass, N = home_pedlar_NT;
const st = S.map(c => home_pedlar_mix(c, '#15121f', 0.38));
const cusp = Math.round(w * 0.55), bel = top + cusp + 4, belH = Math.round(w * 0.95), shaft = bel + belH + 3;
for (let y = shaft; y < bottom; y++) for (let i = 0; i < w; i++) {
const row = Math.floor((y - shaft) / 4), u = (i + (row & 1) * 4) % 8;
let c = (y - shaft) % 4 === 3 || u === 0 ? st[1] : st[2 + (pedlar_hash(Math.floor((i + (row & 1) * 4) / 8), row, 5) % 4 === 0 ? 1 : 0)];
if (i >= w - 3) c = (y - shaft) % 4 === 3 ? st[3] : home_pedlar_mix(st[5], N.rim, 0.3);
if (i === 0) c = st[0];
L.p(x + i, y, c);
}
for (let y = shaft + 22; y < bottom; y += 30) L.rect(x - 1, y, w + 2, 1, st[4]).rect(x - 1, y + 1, w + 2, 1, st[0]).p(x + w, y, home_pedlar_mix(st[6], N.rim, 0.3));
L.rect(x + Math.round(w / 2) - 1, shaft + 8, 2, 8, st[0]);
L.rect(x - 1, shaft - 3, w + 2, 2, st[4]).rect(x - 1, shaft - 1, w + 2, 1, st[0]).rect(x + w - 1, shaft - 3, 2, 2, home_pedlar_mix(st[6], N.rim, 0.35));
L.rect(x, bel, w, belH, st[2]).rect(x + w - 3, bel, 3, belH, home_pedlar_mix(st[5], N.rim, 0.3)).rect(x, bel, 1, belH, st[0]);
const ax = x + 4, aw = w - 8, ar = aw / 2, acx = ax + ar, ay0 = bel + 2 + ar;
for (let y = bel + 2; y < bel + belH; y++) for (let i = 0; i < aw; i++) {
const dx = ax + i + 0.5 - acx, dy = y + 0.5 - ay0;
if (y < ay0 && dx * dx + dy * dy > ar * ar) continue;
L.p(ax + i, y, '#0c0b16');
}
for (let a = 0; a <= 10; a++) { const t = Math.PI * a / 10; L.p(Math.round(acx - 0.5 - Math.cos(t) * (ar + 0.7)), Math.round(ay0 - 0.5 - Math.sin(t) * (ar + 0.7)), a < 5 ? st[3] : st[5]); }
const bx = Math.round(acx), by = bel + 4;
L.rect(bx - 4, by, 9, 1, pedlar_R.wood[2]);
const bh = Math.round(belH * 0.45);
for (let j = 0; j < bh; j++) {
const hw = Math.round(1.5 + j * (aw * 0.26) / bh + (j > bh - 3 ? 1 : 0));
for (let i = -hw; i <= hw; i++) L.p(bx + i, by + 1 + j, i > hw - 2 ? home_pedlar_mix(B[3], N.rim, 0.35) : i > 0 ? B[1] : B[0]);
}
L.rect(bx - Math.round(1.5 + aw * 0.26) - 1, by + bh, Math.round(2 * (1.5 + aw * 0.26)) + 3, 1, B[2]).p(bx + 2, by + 2, home_pedlar_mix(B[4], N.rim, 0.3)).p(bx, by + bh + 1, B[0]);
L.rect(ax, bel + belH - 2, aw, 2, st[3]).rect(ax, bel + belH - 2, aw, 1, st[5]);
L.rect(x - 2, bel - 3, w + 4, 2, st[4]).rect(x - 2, bel - 1, w + 4, 1, st[1]).rect(x + w, bel - 3, 2, 2, home_pedlar_mix(st[6], N.rim, 0.4));
for (let i = 0; i < w; i += 3) L.p(x + i, bel, st[0]);
for (let j = 0; j < cusp; j++) {
const half = Math.round((j + 1) * (w / 2 + 1) / cusp);
for (let i = -half; i <= half; i++) L.p(x + Math.floor(w / 2) + i, top + j + 1, i < -1 ? st[1] : i >= half - 1 ? home_pedlar_mix(st[5], N.rim, 0.35) : st[2]);
}
const cx = x + Math.floor(w / 2), I = pedlar_R.iron;
L.rect(cx, top - 6, 1, 7, I[3]).rect(cx - 2, top - 4, 5, 1, I[3]).p(cx + 1, top - 6, I[5]).p(cx + 2, top - 4, I[5]);
}
function home_pedlar_moon(L, cx, cy, r) {
const N = home_pedlar_NT;
for (let y = Math.floor(cy - r - 5); y <= cy + r + 5; y++) for (let x = Math.floor(cx - r - 5); x <= cx + r + 5; x++) {
const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
if (d <= r) {
const e = Math.hypot(x + 0.5 - cx + r * 0.55, y + 0.5 - cy + r * 0.25);
if (e > r * 0.98) L.p(x, y, d > r - 1 ? N.moon[0] : e > r * 1.3 ? N.moon[2] : N.moon[1]);
else L.p(x, y, N.moonDark);
} else if (d < r + 4 && pedlar_BAY[(y & 3) * 4 + (x & 3)] < (r + 4 - d) * 2.2) L.p(x, y, N.halo);
}
}
function home_pedlar_torreN(L, x, w, top, bottom) {
const S = pedlar_R.stone.map(c => home_pedlar_mix(c, '#191628', 0.3)), N = home_pedlar_NT, C = pedlar_C;
for (let y = top + 6; y < bottom; y++) for (let i = 0; i < w; i++) {
const row = Math.floor(y / 4), u = (i + (row & 1) * 4) % 8;
let c = (y % 4 === 3 || u === 0) ? S[1] : S[2];
if (i >= w - 2) c = y % 4 === 3 ? S[3] : home_pedlar_mix(S[5], N.rim, 0.3);
if (i === 0) c = S[0];
L.p(x + i, y, c);
}
L.rect(x - 1, top + 4, w + 2, 2, S[4]).rect(x + w - 1, top + 4, 2, 2, home_pedlar_mix(S[6], N.rim, 0.35));
for (let i = 0; i < w; i += 3) L.p(x + i, top + 6, S[0]).p(x + i + 1, top + 6, S[3]);
for (let i = -1; i < w + 1; i += 4) L.rect(x + i, top, 2, 4, i >= w - 3 ? home_pedlar_mix(S[5], N.rim, 0.3) : S[3]).p(x + i, top, S[5]);
for (let y = top + 14; y < bottom - 6; y += 15) for (let i = 3; i < w - 3; i += 7) L.rect(x + i, y, 2, 2, S[0]);
const sx = x + Math.round(w / 2) - 1;
L.rect(sx, top + 10, 2, 6, C.win[0]).p(sx, top + 11, C.win[1]).p(sx + 1, top + 12, C.win[1]);
return [sx + 1, top + 13];
}
function home_pedlar_game(W, H) {
const R = pedlar_R, C = pedlar_C, N = home_pedlar_NT, cl = home_pedlar_cl;
const L = Layer(W, H);
const hz = H - cl(Math.round(H * 0.27), 30, 80), k = cl((hz - 4) / 60, 0.8, 2.2);
home_pedlar_sky(L, hz, k, home_pedlar_NIGHT);
const stars = home_pedlar_stars(L, W, Math.round(W * hz / 640), Math.max(8, hz - 24), 29, N.star);
const mx = W - cl(Math.round(W * 0.15), 15, 66), my = cl(Math.round(H * 0.05) + 8, 9, 22);
home_pedlar_moon(L, mx, my, W < 160 ? 4 : 5);
home_pedlar_range(L, W, H, hz + 3, 5, 0.5 + 0.2 * k, N.mtn, N.haze, 0.45, false);
home_pedlar_hills(L, W, hz + 4, H, true);
home_pedlar_mist(L, W, hz + 13, 2, '#1e1a30', 0.4);
home_pedlar_town(L, W, H, hz + 16, H + 6, 77, true, null);
const nlw = cl(Math.round(W * 0.24), 30, 116), tw0 = cl(Math.round(W * 0.045), 12, 22);
const slit = home_pedlar_torreN(L, cl(Math.round(nlw * 0.14), 2, 20), tw0, cl(Math.round(H * 0.16), 12, 48), H);
const wallP = R.ochre.map(c => home_pedlar_mix(c, '#15121f', 0.42));
const eB = H - cl(Math.round(H * 0.4), 40, 112), rB = cl(Math.round(H * 0.06), 7, 16), bx1 = Math.round(nlw * 0.82);
const NB = home_pedlar_field(0, eB, bx1, H - eB, 9, 41);
for (let y = eB; y < H; y++) for (let x = 0; x < bx1; x++) {
const n = pedlar_hash(x >> 1, y, 4) % 23, v = NB(x, y);
let kk = v < 0.3 ? 1 : 2; if (n === 0) kk--; if (n === 1) kk++;
L.p(x, y, x >= bx1 - 2 ? home_pedlar_mix(wallP[4], N.rim, 0.25) : y < eB + 3 ? wallP[0] : wallP[kk]);
}
home_pedlar_roofPlane(L, [[-2, eB - rB], [bx1 - rB, eB - rB], [bx1 + 2, eB], [-2, eB]], eB - rB, 'down', 1, 3);
home_pedlar_roofPlane(L, [[bx1 - rB, eB - rB], [bx1 + 2, eB], [bx1 - 2, eB]], bx1 - rB, 'side', 2, 4);
home_pedlar_ridge(L, -2, eB - rB - 1, bx1 - rB, eB - rB - 1);
home_pedlar_ridge(L, bx1 - rB, eB - rB - 1, bx1 + 2, eB - 1);
for (let x = -2; x < bx1 + 3; x++) L.p(x, eB, '#0a0810').p(x, eB + 1, wallP[0]);
for (let wx = 5, i = 0; wx < bx1 - 9; wx += 17, i++) for (let wy = eB + 8 + (i % 2), r = 0; wy < H - 12; wy += 22, r++) {
const q = pedlar_hash(i, r, 13) % 7, lit = q === 1 || (i === 1 && r === 0);
if (q === 3) { L.rect(wx - 3, wy, 4, 11, R.shut[2]).rect(wx + 1, wy, 4, 11, R.shut[1]).rect(wx - 3, wy + 11, 9, 1, home_pedlar_mix(R.stone[5], N.rim, 0.1)); continue; }
L.rect(wx - 1, wy - 1, 8, 13, home_pedlar_mix(R.stone[4], '#191628', 0.35)).rect(wx, wy, 6, 11, lit ? C.win[0] : C.lit);
if (lit) L.rect(wx + 1, wy + 1, 4, 8, C.win[1]).p(wx + 1, wy + 1, C.win[2]).rect(wx + 3, wy, 1, 11, '#4a2a18').rect(wx, wy + 5, 6, 1, '#4a2a18');
else L.rect(wx - 3, wy, 2, 11, R.shut[2]).rect(wx + 7, wy, 2, 11, R.shut[3]).rect(wx + 1, wy + 1, 1, 4, '#1c1626');
L.rect(wx - 1, wy + 11, 8, 1, home_pedlar_mix(R.stone[6], N.rim, 0.15));
}
const smoke = [];
smoke.push(home_pedlar_chimney(L, cl(Math.round(bx1 * 0.5), 6, 60), eB - rB - 6, 8, R.ochre));
const rA = H - cl(Math.round(H * 0.22), 22, 62);
home_pedlar_roofPlane(L, [[-2, rA], [nlw, rA], [nlw + 14, H + 1], [-2, H + 1]], rA, 'down', 1, 11);
home_pedlar_roofPlane(L, [[nlw, rA], [nlw + 14, H + 1], [nlw + 30, H + 1]], nlw, 'side', 2, 12);
home_pedlar_ridge(L, -2, rA - 1, nlw, rA - 1);
home_pedlar_ridge(L, nlw, rA - 1, nlw + 29, H);
smoke.push(home_pedlar_chimney(L, cl(Math.round(nlw * 0.22), 4, 30), rA - 5, 13, R.rose));
const dx = cl(Math.round(nlw * 0.6), 18, 72), dy = rA + cl(Math.round((H - rA) * 0.28), 5, 20);
const dm = home_pedlar_dormer(L, dx, dy, true, R.ochre);
pedlar_glow(L, dm[0], dm[1] + 4, 18, 13, 1.8, dy + 10, H);
const tw = cl(Math.round(W * 0.065), 16, 30), tX = W - tw - cl(Math.round(W * 0.035), 3, 18);
home_pedlar_campanile(L, tX, tw, cl(Math.round(H * 0.15), 14, 46), H);
const rr = H - cl(Math.round(H * 0.17), 18, 48), rx0 = W - cl(Math.round(W * 0.22), 30, 104);
home_pedlar_roofPlane(L, [[rx0 - 14, H + 1], [rx0, rr], [W + 2, rr], [W + 2, H + 1]], rr, 'down', 1, 21);
home_pedlar_roofPlane(L, [[rx0 - 30, H + 1], [rx0, rr], [rx0 - 14, H + 1]], rx0, 'side', 0, 22);
home_pedlar_ridge(L, rx0, rr - 1, W + 2, rr - 1);
home_pedlar_ridge(L, rx0, rr - 1, rx0 - 29, H);
smoke.push(home_pedlar_chimney(L, rx0 + cl(Math.round(W * 0.05), 8, 26), rr - 4, 11, R.terra));
const tw2 = stars.filter(([x, y, q]) => q > 0 && L.g(x, y) === N.star[q]).slice(0, 8);
return { base: L, fx: t => home_pedlar_gameFx(W, H, t, L, { tw: tw2, smoke, slit }) };
}
function home_pedlar_gameFx(W, H, t, B, s) {
const N = home_pedlar_NT, C = pedlar_C, O = Layer(W, H);
const u = ((t % 5300) + 5300) % 5300;
if (u < 900) { const [sx, sy] = s.slit; O.p(sx, sy - 2, u < 300 ? C.win[0] : C.win[1]).p(sx - 1, sy - 1, u < 600 ? C.win[1] : C.win[0]); }
s.tw.forEach(([x, y, k], i) => { const u = ((t + i * 2311) % 9100 + 9100) % 9100; if (u < 400) O.p(x, y, N.star[k === 2 ? 1 : 2]); });
for (const [cx, cy] of s.smoke) for (let k = 0; k < 6; k++) {
const p = ((t / 6400 + k / 6 + cx * 0.013) % 1 + 1) % 1;
const x = Math.round(cx - p * 8 + Math.sin(p * 5 + k) * 1.2), y = Math.round(cy - 1 - p * 16);
const c = B.g(x, y); if (c) O.p(x, y, home_pedlar_mix(c, '#4a4660', Math.round(3 * (1 - p)) / 10));
}
return O;
}
return { scene: scene_pedlar, door: typeof door_pedlar === 'function' ? door_pedlar : null, kit: typeof kit_pedlar === 'function' ? kit_pedlar : null, times: typeof pedlar_TIMES === 'object' ? pedlar_TIMES : null, home: typeof home_pedlar === 'function' ? home_pedlar : null };
},
