copyist: () => {
const ibis_P = {
ink: '#0d0a12',
stone: ['#130e15', '#1d151b', '#281d20', '#362722', '#493326', '#61442c', '#7d5735', '#9a6e40'],
sky: ['#0d1124', '#12172e', '#181f3a', '#1f2946', '#283453'],
water: ['#080c18', '#0b1222', '#10192c', '#16233a', '#1e2f4a', '#2a405f'],
shore: '#0b0f1e', shore2: '#141a30', town: '#7a5634',
fire: ['#b8662e', '#eba052', '#ffdc96', '#fff6dc'],
haze: '#4a3a46', moon: ['#5a6888', '#a8b6d4', '#dfe6f2'],
hull: ['#0d0a12', '#18131d', '#251e2a', '#3a3040'], rope: '#07060c', sail: ['#1d1a27', '#2b2735', '#3d3848'],
skin: ['#070609', '#0f0d13', '#19161e', '#26222b', '#38313a', '#54443e'],
rim: '#8aa2c8',
bill: ['#08070a', '#121014', '#1e1a1f', '#2e282b', '#463c3a'], billHi: '#806a56',
ring: '#d8c894', iris: '#5a2016', pupil: '#050304', catch: '#fff4dc', sheen: '#8a6a50',
feather: ['#4a4a62', '#75768f', '#a5a6ba', '#d0d0d8', '#f0ece4'],
linen: ['#2c2634', '#433a46', '#5b4f56', '#766863', '#938270', '#b29d80'], linenHi: '#cdb894',
shawl: ['#1e120c', '#341f12', '#52321a', '#734a24', '#966430'], shawlEdge: '#1c2048',
lapis: ['#10183e', '#1b2866', '#2b3f94', '#4865bb'],
turq: ['#16506a', '#2a82ad', '#58c6e2'],
gold: ['#4e3512', '#86621f', '#bb913a', '#e8c972'],
carn: '#9a3e28',
sash: ['#2c0e14', '#4c1820', '#72262c', '#9a3a36'],
reed: ['#4e3c20', '#806838', '#b09460', '#d8bc80'],
wood: ['#0e090b', '#170f10', '#221613', '#301f17', '#43291c', '#5a3822', '#74492a', '#905c32'],
pap: ['#4a3a24', '#76603c', '#a28a5a', '#c8b07c', '#e2cf9c'],
inkMark: '#2a1c1c', rubric: '#9e3426',
wick: ['#2c1e10', '#4a3418', '#6c4e26', '#927036'],
wax: ['#3e0e14', '#6e1a22', '#a02e36', '#d9566e'],
clay: ['#2e1610', '#4e2818', '#74402a', '#9a5a3a', '#bc7a52'],
bronze: ['#22160c', '#432e16', '#6c4c22', '#a07a38', '#d8b064'],
flame: ['#d0642a', '#ffa848', '#ffdc96', '#fff8e6'],
tile: '#e2d6b8', tile2: '#a89878', tileInk: '#231c2c',
arm: ['#1f0e0c', '#3a1a13', '#562618', '#70341f', '#8a4529', '#a45a36'], armHi: '#bd7446',
plaster: ['#171217', '#21191b', '#2d2221', '#3b2c27', '#4b382e', '#5d4636', '#715640', '#87684c', '#9d7a58'],
lime: ['#1b1518', '#272023', '#352b2a', '#463932', '#59493d', '#6e5b4a', '#866f59', '#a0876a', '#bca27e'],
paint: { red: '#a64c32', blue: '#3e7096', green: '#52805a' },
};
const ibis_cache = {};
function ibis_bay(x, y) { return [[0, 0.5], [0.75, 0.25]][y & 1][x & 1]; }
function ibis_q(v, ramp, x, y, d) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += (ibis_bay(x, y) - 0.375) * d;
return ramp[Math.max(0, Math.min(n, Math.round(f)))];
}
function ibis_bez(a, b, c, s) { const u = 1 - s; return [u * u * a[0] + 2 * u * s * b[0] + s * s * c[0], u * u * a[1] + 2 * u * s * b[1] + s * s * c[1]]; }
function ibis_tube(a, b, c, w0, w1, n, pw) {
const L = [], R = [];
for (let i = 0; i <= n; i++) {
const s = i / n, p = ibis_bez(a, b, c, s), q1 = ibis_bez(a, b, c, Math.min(1, s + 0.02)), q0 = ibis_bez(a, b, c, Math.max(0, s - 0.02));
let tx = q1[0] - q0[0], ty = q1[1] - q0[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
const w = (w0 + (w1 - w0) * Math.pow(s, pw || 1)) / 2;
L.push([p[0] - ty * w, p[1] + tx * w]); R.push([p[0] + ty * w, p[1] - tx * w]);
}
return L.concat(R.reverse());
}
function ibis_cyl(L, M, ramp, o) {
o = o || {};
const lx = o.lx === undefined ? 0.6 : o.lx, lz = Math.sqrt(1 - lx * lx), amb = o.amb || 0, gain = o.gain || 1;
for (let y = 0; y < M.h; y++) {
let x = 0;
while (x < M.w) {
if (!M.g(x, y)) { x++; continue; }
let x1 = x; while (x1 + 1 < M.w && M.g(x1 + 1, y)) x1++;
const span = x1 - x + 1;
for (let i = x; i <= x1; i++) {
const n = ((i - x + 0.5) / span) * 2 - 1;
let v = Math.max(0, -lx * n + lz * Math.sqrt(Math.max(0, 1 - n * n)));
v = amb + (1 - amb) * v * gain + (o.bias ? o.bias(i, y) : 0);
L.p(i, y, ibis_q(Math.max(0, Math.min(1, v)), ramp, i, y, o.d || 0));
}
x = x1 + 1;
}
}
}
function ibis_seg(L, M, A, B, ramp, gain) {
const dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy) || 1;
let nx = -dy / len, ny = dx / len; if (ny > 0) { nx = -nx; ny = -ny; }
let o0 = Infinity, o1 = -Infinity; const cells = [];
for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) if (M.g(x, y)) {
const px = x + 0.5 - A[0], py = y + 0.5 - A[1], o = px * nx + py * ny, s = (px * dx + py * dy) / (len * len);
cells.push([x, y, o, s]); o0 = Math.min(o0, o); o1 = Math.max(o1, o);
}
for (const c of cells) {
const k = (c[2] - o0) / Math.max(0.01, o1 - o0); c[2] = k;
const v = (k > 0.74 ? 1 : k > 0.45 ? 0.66 : k > 0.2 ? 0.38 : 0.08) * gain;
L.p(c[0], c[1], ibis_q(v, ramp, c[0], c[1], 0));
}
return cells;
}
function ibis_band(L, cells, s0, s1, P, dim) {
const g = dim ? [P.gold[0], P.gold[0], P.gold[1], P.gold[2]] : P.gold;
for (const [x, y, k, s] of cells) if (s >= s0 && s <= s1) L.p(x, y, k > 0.7 ? g[3] : k > 0.4 ? g[2] : k > 0.15 ? g[1] : g[0]);
}
function ibis_mask(W, H, fn) { const M = Layer(W, H); fn(M); return M; }
function ibis_calm(x, y, W) {
let dx = Math.max(8 - x, 0, x - 96), dy = Math.max(8 - y, 0, y - 40);
const a = 1 - Math.sqrt(dx * dx + dy * dy) / 7;
dx = Math.max(W - 102 - x, 0, x - W + 8); dy = Math.max(10 - y, 0, y - 36);
return 1 - 0.36 * Math.max(0, a, 1 - Math.sqrt(dx * dx + dy * dy) / 7);
}
function ibis_lamp(x, y, FX, FY) { const d = Math.hypot(x + 0.5 - FX, (y + 0.5 - FY) * 1.1); return 0.08 + 0.92 * Math.exp(-d / 62) * (y < FY ? 0.72 : 1); }
function ibis_hash(x, y, s) {
let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177);
h = Math.imul(h ^ (h >>> 13), 1274126177);
return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const ibis_lat = {};
function ibis_noise(x, y, sc, s) {
let T = ibis_lat[s];
if (!T) { T = ibis_lat[s] = new Float32Array(256 * 64); for (let j = 0; j < 64; j++) for (let i = 0; i < 256; i++) T[j * 256 + i] = ibis_hash(i, j, s); }
const fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
const i0 = ix & 255, i1 = (ix + 1) & 255, j0 = (iy & 63) * 256, j1 = ((iy + 1) & 63) * 256;
const a = T[j0 + i0], b = T[j0 + i1], c = T[j1 + i0], d = T[j1 + i1];
return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
}
function ibis_light(x, y, G) {
const ax = x + 0.5 - G.FX, ay = (y + 0.5 - G.FY) * 1.12, bx = x + 0.5 - G.dcx, by = (y + 0.5 - 74) * 0.8;
const d = Math.sqrt(ax * ax + ay * ay), dd = Math.sqrt(bx * bx + by * by);
return 0.16 + 0.84 * Math.exp(-d / 66) * (y < G.FY ? 0.75 : 1) + 0.13 * Math.exp(-dd / 26);
}
function ibis_wall(L, W, H, P, G) {
const flakes = [[G.cx + 40, 21, 10, 5.5], [W - 17, 64, 7, 6], [G.wx0 + 7, 17, 6, 3.5]];
const F = new Uint8Array(W * H);
for (const [fx, fy, rx, ry] of flakes) for (let y = Math.floor(fy - ry - 3); y <= fy + ry + 3; y++) for (let x = Math.floor(fx - rx - 3); x <= fx + rx + 3; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
if (((x + 0.5 - fx) / rx) ** 2 + ((y + 0.5 - fy) / ry) ** 2 + 0.9 * (ibis_noise(x, y, 2.6, 9) - 0.5) < 1) F[y * W + x] = 1;
}
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const calm = ibis_calm(x, y, W), lt = ibis_light(x, y, G);
let v, ramp = P.plaster;
if (F[y * W + x]) {
ramp = P.lime;
const crs = Math.floor((y + 2) / 5);
v = lt * 0.92 + 0.05 * (ibis_noise(x, y, 4, 2) - 0.5);
if ((y + 2) % 5 === 0 || ((x + crs * 6) % 11) === 0) v -= 0.13;
else if ((y + 2) % 5 === 1) v += 0.04;
if (!F[(y - 1) * W + x]) v -= 0.14;
} else {
v = lt * (0.94 + 0.16 * (ibis_noise(x, y, 12, 3) - 0.5) + 0.08 * (ibis_noise(x, y, 4, 4) - 0.5));
if (y > 0 && F[(y - 1) * W + x]) v += 0.13;            // the broken edge below a flake, catching the light
if (x > 0 && F[y * W + x - 1] && x + 0.5 > G.FX) v -= 0.05;
}
L.p(x, y, ibis_q(Math.max(0, v * calm), ramp, x, y, 0.3));
}
for (let x = 0; x < W; x++) { L.p(x, 0, P.plaster[0]); L.p(x, 1, mix(L.g(x, 1), P.plaster[0], 0.55)); }
const paint = (x, y, c, k) => {
if (x < 0 || x >= W || ibis_hash(x, y, 77) < 0.17) return;
const calm = ibis_calm(x, y, W);
L.p(x, y, mix(L.g(x, y), c, k * (calm < 0.99 ? 0.5 : 1) * (0.8 + 0.4 * ibis_noise(x, y, 9, 5))));
};
const C = P.paint;
for (let x = 0; x < W; x++) { paint(x, 3, C.red, 0.58); paint(x, 11, C.blue, 0.55); }
const lotus = ['r.b.r', 'rbbbr', '.rbr.', '..g..', '.ggg.'], bud = ['.....', '..r..', '.rrr.', '..g..', '.ggg.'];
for (let x0 = -3; x0 < W; x0 += 10) [lotus, bud].forEach((m, k) => m.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch !== '.') paint(x0 + k * 5 + i, 5 + j, ch === 'r' ? C.red : ch === 'b' ? C.blue : C.green, 0.6);
})));
}
function ibis_rack(L, W, H, P, G) {
const rx1 = G.wx0 - 26, top = 40, cw = 17, gap = 2, rh = 10, rows = [47, 59, 71, 83];
if (rx1 < -4) return;
const cols = []; for (let x = rx1 - gap - cw; x > -cw - gap; x -= cw + gap) cols.push(x);
const r = rnd(31);
const wv = (x, y, v) => { if (x >= 0 && x < W) L.p(x, y, ibis_q(Math.max(0, Math.min(1, v)) * ibis_calm(x, y, W), P.wood, x, y, 0.25)); };
for (let y = top; y < G.CT; y++) for (let x = 0; x < rx1 + 2; x++) {
const lt = ibis_light(x, y, G) * 1.05;
let v = lt;
if (x >= rx1) v = lt * 1.15 + 0.08 - (x === rx1 + 1 ? 0.06 : 0) - (y === top ? 0.1 : 0);
else if (y < top + 5) v += [0.2, 0.07, 0.04, -0.14, 0.02][y - top];
else if (rows.some(ry => y === ry - 2)) v += 0.12;
wv(x, y, v);
}
const end = (x, y, lit, cap) => {
const f = lit > 0.5 ? 3 : lit > 0.32 ? 2 : 1;
const R = cap ? [P.clay[0], P.clay[1], P.clay[2], P.clay[3], P.clay[4]] : P.pap;
const A = R[f + 1], Cc = R[f], B = R[f - 1], D = cap ? P.clay[0] : P.pap[0];
[[1, 0, A], [2, 0, A], [0, 1, B], [1, 1, Cc], [2, 1, Cc], [3, 1, A], [0, 2, B], [1, 2, Cc], [2, 2, D], [3, 2, A], [1, 3, B], [2, 3, B]]
.forEach(([i, j, c]) => { if (x + i >= 0 && x + i < W) L.p(x + i, y + j, c); });
};
const tags = [];
cols.forEach((x0, ci) => rows.forEach((y0, ri) => {
for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + cw; x++) {
let v = ibis_light(x, y, G) * 0.42;
if (y < y0 + 2) v *= 0.55; if (x >= x0 + cw - 2) v *= 0.7;
wv(x, y, v);
}
const kind = r(), lit = (x, y) => ibis_light(x, y, G) * 1.25;
const nb = kind < 0.12 ? 2 : kind < 0.3 ? 3 : 4, nt = kind < 0.12 ? 0 : kind < 0.45 ? 2 : 3;
for (let k = 0; k < nt; k++) { const x = x0 + 3 + k * 4 + (ri & 1), y = y0 + 3; end(x, y, lit(x, y) * 0.85, r() < 0.14); }
for (let k = 0; k < nb; k++) {
const x = x0 + 1 + k * 4 + (ri & 1 ? 0 : 0), y = y0 + 6, cap = r() < 0.12;
end(x, y, lit(x, y), cap);
if (!cap && r() < 0.3) tags.push([x + 1 + (r() < 0.5 ? 0 : 1), y + 4, r() < 0.3]);
}
if (kind < 0.12) {
const bx = x0 + 9, by = y0 + 7;
L.rect(bx, by, 7, 3, P.pap[2]).rect(bx, by, 7, 1, P.pap[3]).rect(bx, by + 2, 7, 1, P.pap[1]).rect(bx + 3, by, 1, 3, P.wax[1]);
} else if (kind > 0.85) {
for (let x = x0 + 1; x < x0 + 1 + nb * 4; x++) L.p(x, y0 + 8, (x & 1) ? P.wax[1] : P.wax[0]);
}
}));
for (const [x, y, red] of tags) {
if (x < 0 || x + 2 >= W) continue;
const t = red ? [P.wax[2], P.wax[1], P.wax[0]] : [P.pap[4], P.pap[3], P.pap[1]];
L.p(x, y, P.pap[0]).p(x, y + 1, P.pap[0]);
L.rect(x - 1, y + 2, 3, 3, t[1]).rect(x - 1, y + 2, 3, 1, t[0]).p(x + 1, y + 4, t[2]).p(x, y + 3, red ? t[0] : P.inkMark);
}
if (G.wx0 - 17 > 4) ibis_amphora(L, G.wx0 - 17, 75, P, G.FX, G.FY);
}
function ibis_door(L, W, H, P, G) {
const dcx = G.dcx, hw = 23, spr = 62, VY = G.hz, fl = 64, fb = 0.3, LM = P.lime;
const gauge = (Xv, Yv) => {
const fW = Math.abs(Xv) / hw, fF = Yv > 0 ? Yv / fl : 0;
let fV = 0;
if (Yv < 0) { const f = (Yv + Math.sqrt(Yv * Yv + (hw * hw - 1) * (Xv * Xv + Yv * Yv))) / (hw * hw - 1); if (Yv / f < -1) fV = f; }
const f = Math.max(fW, fF, fV, 1e-3);
return [f, f === fW ? 0 : f === fV ? 1 : 2];
};
if (dcx - hw - 5 >= W) return;
const q = (v, ramp, x, y, d) => ibis_q(Math.max(0, Math.min(1, v)), ramp, x, y, d);
for (let y = 30; y < G.CT; y++) for (let x = Math.max(0, dcx - hw - 5); x < Math.min(W, dcx + hw + 5); x++) {
const X = x + 0.5 - dcx, Yd = y + 0.5 - spr, rr = Math.hypot(X, Math.min(0, Yd));
const inOpen = Math.abs(X) < hw && (Yd >= 0 || rr < hw);
const inFrame = !inOpen && (Yd >= 0 ? Math.abs(X) < hw + 4 : rr < hw + 4.2);
const calm = ibis_calm(x, y, W);
if (inFrame) {
let v = ibis_light(x, y, G) * 1.05 + 0.04;
const edgeIn = Yd >= 0 ? Math.abs(X) < hw + 1 : rr < hw + 1.1, edgeOut = Yd >= 0 ? Math.abs(X) >= hw + 3 : rr >= hw + 3.2;
if (Yd < 0) {
const th = Math.atan2(-Yd, X), k = Math.round(th / (Math.PI / 9));
if (Math.abs(th - k * Math.PI / 9) * rr < 0.6 && k > 0 && k < 9) v -= 0.14;
if (Math.abs(th - Math.PI / 2) < 0.1) v += 0.06;
if (-Yd > rr * 0.7 && rr > hw + 2.4) v += 0.08;
} else if (((y - spr) % 9) === 0) v -= 0.12;
if (edgeOut) v -= 0.12;
let c = q(v * calm, LM, x, y, 0.25);
if (edgeIn) c = mix(c, P.flame[0], 0.3);
L.p(x, y, c);
continue;
}
if (!inOpen) continue;
const Xv = X, Yv = y + 0.5 - VY;
const [f, sf] = gauge(Xv, Yv);
let fmin = f, fmax = f;
for (const [ox, oy] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) { const g = gauge(Xv + ox, Yv + oy)[0]; fmin = Math.min(fmin, g); fmax = Math.max(fmax, g); }
const za = 1 / fmax, zb = 1 / Math.max(1e-3, fmin), lv = 0.1 + 0.55 * Math.pow(Math.max(0, Math.min(1, (1 - f) / (1 - fb))), 1.3);
const hit = (a, b, s0, step, n) => { for (let m = 0; m < n; m++) { const u = s0 + step * m; if (u >= a && u < b) return true; } return false; };
let c;
if (f < fb) {
const lampD = Math.hypot(X, (y + 0.5 - (VY - 3)) * 1.3);
let v = 0.42 + 0.4 * Math.exp(-lampD / 6);
c = q(v, P.plaster, x, y, 0.3);
const rx = Math.floor(X + 6), ry = y - 67;
if (ry >= 0 && rx >= 0 && rx < 12) {
const c3 = (rx + (ry >> 2)) % 3, r4 = ry % 4;
if (r4 === 0) c = q(0.52, P.wood, x, y, 0);
else if (r4 === 1 || c3 === 2) c = q(0.2, P.wood, x, y, 0);
else c = (c3 === 0 && r4 === 2) ? P.pap[4] : (c3 === 1 && r4 === 3) ? P.pap[2] : P.pap[3];
}
} else if (sf === 0) {
const ya = (Yv - 0.5) / f, yb = (Yv + 0.5) / f, by = (((Yv / f) + 1) % 9 + 9) % 9;
if (hit(ya, yb, -1, 9, 9)) c = q(lv + 0.16, P.wood, x, y, 0);
else if (zb - za < 0.4 && hit(za, zb, 1, 0.5, 8)) c = q(lv * 0.7, P.wood, x, y, 0);
else if (by > 2.6 && by < 8.2) {
const gapz = zb - za < 0.07 && ((1 / f - 1) * 11 + (by > 5.4 ? 0.5 : 0)) % 1 < 0.25;
c = gapz ? q(lv * 0.5, P.wood, x, y, 0) : q(lv * 0.78 + (by < 5.4 ? 0.03 : -0.03), P.pap, x, y, 0.4);
} else c = q(lv * 0.5, P.wood, x, y, 0.3);
} else if (sf === 1) {
const rib = zb - za < 0.45 && hit(za, zb, 1.5, 0.5, 7);
c = q(lv * 0.72 + (rib ? 0.13 : 0), P.plaster, x, y, 0.3);
} else {
const dx = Xv / f, jl = Math.abs(Math.abs(dx) - 7.5) < 0.5 / f || (zb - za < 0.5 && hit(za, zb, 1.2, 0.4, 8));
c = q(lv * 0.9 - (jl ? 0.1 : 0), LM, x, y, 0.3);
}
L.p(x, y, c);
}
}
function ibis_amphora(L, x, y, P, FX, FY) {
const T = ['#1e0f0e', '#361a14', '#55291b', '#7a3e24', '#9a5630'];
const M = Layer(L.w, L.h);
M.ell(x, y + 12, 5, 9, '#fff').poly([[x - 2, y + 2], [x + 2, y + 2], [x + 3, y + 5], [x - 3, y + 5]], '#fff').rect(x - 2, y, 4, 2, '#fff');
M.poly([[x - 2, y + 19], [x + 2, y + 19], [x, y + 25]], '#fff');
ibis_cyl(L, M, T, { lx: -0.6, amb: 0.02, gain: 0.3 + ibis_lamp(x, y + 10, FX, FY) * 0.9 });
L.rect(x - 2, y, 4, 1, T[3]).rect(x - 3, y + 1, 6, 1, T[1]);
L.line(x - 3, y + 2, x - 6, y + 4, T[1]).line(x - 6, y + 4, x - 5, y + 7, T[1]).line(x + 3, y + 2, x + 6, y + 4, T[2]).line(x + 6, y + 4, x + 5, y + 7, T[2]);
}
function ibis_roll(L, x, y, len, P, lit) {
const i = lit ? 1 : 0;
L.rect(x, y, len, 3, P.pap[2 + i]).rect(x, y, len, 1, P.pap[3 + i]).rect(x, y + 2, len, 1, P.pap[1 + i]);
L.rect(x + len, y, 1, 3, P.pap[1 + i]).p(x + len, y + 1, P.pap[0]).p(x - 1, y + 1, P.pap[2 + i]);
}
function ibis_head(L, P, hx, hy, a, blink) {
const ca = Math.cos(a), sa = Math.sin(a);
const R = (x, y) => [hx + x * ca - y * sa, hy + x * sa + y * ca];
const toLocal = (x, y) => { const dx = x + 0.5 - hx, dy = y + 0.5 - hy; return [dx * ca + dy * sa, -dx * sa + dy * ca]; };
const M = Layer(L.w, L.h);
const SC = [-1.8, -6.8], SR = [7.1, 6.4];
const sk = [];
for (let i = 0; i < 48; i++) { const th = i / 48 * Math.PI * 2; sk.push(R(SC[0] + Math.cos(th) * SR[0], SC[1] + Math.sin(th) * SR[1])); }
M.poly(sk, '#010101');
M.poly([R(-3.2, -12.8), R(-8.3, -9.6), R(-9.2, -3.2), R(-3.8, -1)], '#010101');
M.poly([R(-8.5, -3.5), R(-3.8, 0.5), R(3.5, 0.8), R(4.8, -3.8)], '#010102');
const B0 = [-7.8, -6.3], B1 = [-20, -7.2], B2 = [-27, 8.2];
const bez = s => ibis_bez(R(...B0), R(...B1), R(...B2), s), wOf = s => (6.2 + (0.8 - 6.2) * Math.pow(s, 0.7)) / 2;
M.poly(ibis_tube(R(...B0), R(...B1), R(...B2), 6.2, 0.8, 48, 0.7), '#010103');
const Ld = [-0.55, -0.66, 0.5];
for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) {
const m = M.g(x, y); if (!m) continue;
if (m === '#010103') { L.p(x, y, P.bill[1]); continue; }
const [u, v] = toLocal(x, y);
const nx = Math.max(-1, Math.min(1, (u - SC[0]) / SR[0])), ny = Math.max(-1, Math.min(1, (v - SC[1]) / SR[1])), nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
let lam = Math.max(0, nx * Ld[0] + ny * Ld[1] + nz * Ld[2]);
if (m === '#010102') lam *= 0.45;
let c = ibis_q(Math.min(0.8, lam * 0.92), P.skin, x, y, 0);
if (m === '#010101' && lam > 0.88) c = P.skin[5];
if (m === '#010101' && lam > 0.975) c = P.sheen;
if (nx > 0.5 && ny < 0.6 && (!M.g(x + 1, y) || !M.g(x + 1, y - 1))) c = mix(P.skin[3], P.rim, 0.6);
else if (nx > 0.35 && ny < 0.4 && !M.g(x + 2, y)) c = mix(c, P.rim, 0.25);
L.p(x, y, c);
}
for (let i = 1; i <= 47; i++) {
const s = i / 48, p = bez(s), q = bez(Math.min(1, s + 0.02));
let tx = q[0] - p[0], ty = q[1] - p[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
const w = wOf(s) - 0.6;
const up = [p[0] - ty * w, p[1] + tx * w], dn = [p[0] + ty * w, p[1] - tx * w];
if (wOf(s) > 0.85) L.p(dn[0], dn[1], P.bill[0]);
if (s > 0.08 && s < 0.6 && wOf(s) > 1.3) L.p(p[0] - ty * (w - 1), p[1] + tx * (w - 1), P.bill[2]);
L.p(up[0], up[1], s < 0.1 ? P.bill[3] : s < 0.45 ? P.billHi : s < 0.8 ? P.bill[4] : P.bill[3]);
}
for (let s = 0.0; s < 0.2; s += 0.02) { const p = bez(s); L.p(p[0] + 0.5, p[1] + 1.2, P.bill[0]); }
const [ex, ey] = R(-4.3, -6.8).map(Math.round);
L.p(ex - 2, ey - 2, P.skin[4]).rect(ex - 1, ey - 2, 3, 1, P.skin[5]).p(ex, ey - 3, P.skin[4]).p(ex + 2, ey - 2, P.skin[4]).p(ex - 2, ey - 1, P.skin[3]);
if (blink === 2) {
L.rect(ex - 1, ey - 1, 4, 1, P.skin[0]).rect(ex - 1, ey, 4, 1, P.skin[4]).p(ex + 2, ey, P.skin[3]);
L.p(ex - 1, ey + 1, P.ring).p(ex, ey + 1, P.pupil).p(ex + 1, ey + 1, P.iris).p(ex + 2, ey + 1, mix(P.ring, P.skin[1], 0.5));
} else if (blink) {
L.rect(ex - 1, ey - 1, 4, 1, P.skin[0]).rect(ex - 1, ey, 4, 1, P.skin[4]).rect(ex - 1, ey + 1, 4, 1, P.skin[2]);
} else {
L.rect(ex - 1, ey - 1, 4, 1, P.skin[0]).p(ex + 2, ey - 1, mix(P.ring, P.skin[0], 0.6));
if (a < 0) {
L.p(ex - 1, ey, P.ring).p(ex, ey, P.iris).p(ex + 1, ey, P.catch).p(ex + 2, ey, P.iris).p(ex + 3, ey, mix(P.ring, P.skin[1], 0.5));
L.p(ex - 1, ey + 1, mix(P.ring, P.skin[1], 0.35)).p(ex, ey + 1, P.pupil).p(ex + 1, ey + 1, P.pupil).p(ex + 2, ey + 1, mix(P.ring, P.skin[1], 0.45));
L.p(ex, ey + 2, mix(P.ring, P.skin[1], 0.6)).p(ex + 1, ey + 2, mix(P.ring, P.skin[1], 0.6));
} else {
L.p(ex - 1, ey, P.ring).p(ex, ey, P.catch).p(ex + 1, ey, P.pupil).p(ex + 2, ey, P.iris).p(ex + 3, ey, mix(P.ring, P.skin[1], 0.5));
L.p(ex, ey + 1, mix(P.ring, P.skin[1], 0.4)).p(ex + 1, ey + 1, P.ring).p(ex + 2, ey + 1, mix(P.ring, P.skin[1], 0.55));
}
}
return M;
}
function ibis_geom(W) {
const cx = Math.round(W / 2) + 4;
const wx1 = Math.min(W - 4, cx + 66);
return { cx, FX: cx - 46, FY: 10, wx0: Math.max(4, cx - 70), wx1, wy0: 42, hz: 63, sill: 84, CT: 95, CL: 103, dcx: wx1 + 40 };
}
function ibis_static(W, H, P, G) {
const { cx, FX, FY, wx0, wx1, wy0, hz, sill } = G;
const bg = Layer(W, H);
ibis_wall(bg, W, H, P, G);
const V = Layer(W, H), PX = wx0 + 15;
for (let y = wy0; y < hz; y++) for (let x = wx0; x < wx1; x++) V.p(x, y, ibis_q((y - wy0) / (hz - wy0) * 0.95, P.sky, x, y, 0.5));
const rs = rnd(5);
for (let i = 0; i < 18; i++) { const x = wx0 + Math.floor(rs() * (wx1 - wx0)), y = wy0 + 3 + Math.floor(rs() * (hz - wy0 - 10)); V.p(x, y, rs() < 0.25 ? '#8a96b8' : '#3c4868'); }
const MX = wx1 - 11, MY = wy0 + 6;
glow(V, MX, MY, [[9, P.moon[0], 0.22], [5, P.moon[0], 0.2]]);
V.ell(MX, MY, 2.6, 2.6, P.moon[2]).ell(MX - 1.3, MY - 0.8, 2.3, 2.3, mix(P.sky[1], P.moon[0], 0.3)).p(MX + 1, MY - 2, P.moon[1]).p(MX + 2, MY + 1, P.moon[1]);
const rt = rnd(9);
for (let x = wx0; x < wx1;) {
const w = 3 + Math.floor(rt() * 7), h = Math.floor(rt() * 4) + 1;
for (let i = 0; i < w && x + i < wx1; i++) for (let y = hz - 1 - h; y < hz; y++) V.p(x + i, y, P.shore);
if (h >= 2 && rt() < 0.45) V.p(x + 1 + Math.floor(rt() * Math.max(1, w - 2)), hz - h, P.town);
x += w;
}
V.poly([[PX - 9, hz], [PX - 6, hz - 3], [PX + 6, hz - 3], [PX + 10, hz]], P.shore);
V.rect(PX - 4, hz - 9, 8, 6, P.shore).rect(PX - 3, hz - 13, 6, 4, P.shore).rect(PX - 2, hz - 16, 4, 3, P.shore).rect(PX - 1, hz - 17, 2, 1, P.shore);
V.rect(PX - 4, hz - 9, 8, 1, P.shore2).rect(PX - 3, hz - 13, 6, 1, P.shore2).rect(PX - 2, hz - 16, 4, 1, P.shore2);
V.rect(PX + 3, hz - 8, 1, 5, '#070a14').rect(PX + 2, hz - 12, 1, 3, '#070a14');
for (const y of [hz - 6, hz - 11]) V.p(PX - 1, y, '#3a3036');
glow(V, PX, hz - 18, [[15, P.haze, 0.36], [9, P.fire[0], 0.18], [5, P.fire[1], 0.24]]);
bg.put(V);
const LM = P.lime, fr = (x, y, v) => { if (x >= 0 && x < W) bg.p(x, y, ibis_q(Math.max(0, Math.min(1, v)) * ibis_calm(x, y, W), LM, x, y, 0.25)); };
for (let y = 27; y < wy0; y++) for (let x = wx0 - 11; x < wx1 + 11; x++) {
const lt = ibis_light(x, y, G), wide = y <= 28 ? 11 : y <= 34 ? 10 - Math.floor((y - 29) / 3) : 8;
if (x < wx0 - wide || x >= wx1 + wide) continue;
let v;
if (y === 27) v = lt + 0.18;
else if (y === 28) v = lt + 0.02;
else if (y <= 34) { v = lt * (0.5 + (y - 29) * 0.08); const fx = (x - wx0 + 30) % 3; v += fx === 0 ? -0.08 : fx === 1 ? 0.05 : 0; }
else if (y === 35) v = lt * 0.42;
else if (y <= 37) { v = y === 36 ? lt + 0.12 : lt - 0.08; if (((x - wx0 + 30) % 6) === 0) v -= 0.12; }
else v = lt + (y === 38 ? 0.03 : 0) - (y === wy0 - 1 ? 0.1 : 0);
if (x === wx0 - wide || x === wx1 + wide - 1) v -= 0.1;
fr(x, y, v);
}
bg.rect(wx0, wy0, wx1 - wx0, 2, P.stone[0]).rect(wx0, wy0 + 2, wx1 - wx0, 1, P.stone[1]);
for (let y = wy0; y < sill; y++) {
for (let x = wx0 - 8; x < wx0; x++) {
const i = x - wx0 + 8, j = (y - wy0) % 10 === 0;
fr(x, y, ibis_light(x, y, G) + (i === 6 ? 0.14 : i === 7 ? -0.12 : i === 0 ? -0.12 : 0) - (j && i < 6 ? 0.12 : 0));
}
for (let x = wx1; x < wx1 + 8; x++) {
const i = x - wx1, j = (y - wy0 + 5) % 10 === 0;
fr(x, y, ibis_light(x, y, G) + (i === 0 ? 0.08 : i === 1 ? -0.08 : i === 7 ? -0.12 : 0) - (j && i > 1 ? 0.12 : 0));
}
bg.rect(wx0, y, 2, 1, ibis_q(ibis_light(wx0 + 4, y, G) * 0.85, P.stone, wx0, y, 0.3)).p(wx0 + 2, y, P.stone[1]); bg.rect(wx1 - 2, y, 2, 1, P.stone[1]).p(wx1 - 3, y, P.stone[0]);
}
for (let y = sill; y < G.CT; y++) for (let x = wx0 - 10; x < wx1 + 10; x++) {
const lt = ibis_light(x, y, G);
let v, cool = 0;
if (y <= sill + 2) { v = lt + 0.12 + (y === sill ? 0.06 : 0); if (x >= wx0 - 1 && x < wx1 + 1) cool = (0.25 + 0.55 * (x - wx0) / (wx1 - wx0)) * (1 - (y - sill) * 0.3); }
else if (y === sill + 3) v = lt + 0.02;
else if (y === sill + 4) v = lt * 0.42;
else { if (x < wx0 - 8 || x >= wx1 + 8) continue; v = lt * 0.9 - (((x - wx0) % 34) === 0 || y === sill + 5 ? 0.08 : 0); }
if (x === wx0 - 10 || x === wx1 + 9) v -= 0.1;
let c = ibis_q(Math.max(0, Math.min(1, v)) * ibis_calm(x, y, W), LM, x, y, 0.25);
if (cool > 0) c = mix(c, P.moon[1], cool * 0.42);
bg.p(x, y, c);
}
ibis_rack(bg, W, H, P, G);
const rw = W - (G.dcx + 30);
if (rw > 40) {
const T = Layer(W, H), G2 = Object.assign({}, G, { wx0: rw + 24 });
ibis_wall(T, W, H, P, G2);
ibis_rack(T, W, H, P, G2);
for (let y = 40; y < G.CT; y++) for (let x = 0; x < rw; x++) { const c = T.d[y * W + x]; if (c) bg.d[y * W + W - 1 - x] = c; }
}
ibis_door(bg, W, H, P, G);
for (let y = FY + 2; y < 92; y++) for (let x = FX - 50; x < FX + 50; x++) {
if (x < 0 || x >= W || (x >= wx0 && x < wx1 && y >= wy0 && y < sill)) continue;
const dy = y - FY, half = 6 + dy * 0.62, k = 1 - Math.abs(x + 0.5 - FX) / half;
if (k <= 0) continue;
const a = 0.1 * Math.min(1, k * 2) * Math.exp(-dy / 55) * ibis_calm(x, y, W);
if (a > 0.015 && ((x * 3 + y * 5) % 4 !== 0 || a > 0.05)) bg.p(x, y, mix(bg.g(x, y), P.flame[1], a));
}
const lp = Layer(W, H);
for (let y = 0; y < FY - 3; y++) lp.p(FX + 3, y, y % 3 === 0 ? P.bronze[2] : P.bronze[1]);
lp.line(FX + 3, FY - 3, FX - 1, FY + 1, P.bronze[1]).line(FX + 3, FY - 3, FX + 7, FY + 1, P.bronze[1]);
lp.poly([[FX - 1, FY + 1], [FX + 8, FY + 1], [FX + 7, FY + 4], [FX + 2, FY + 5], [FX, FY + 3]], P.bronze[2]);
lp.rect(FX, FY + 1, 8, 1, P.bronze[4]).rect(FX + 1, FY + 2, 3, 1, P.bronze[3]).rect(FX + 4, FY + 3, 3, 1, P.bronze[1]).p(FX - 1, FY + 1, P.bronze[3]);
lp.p(FX + 3, FY + 5, P.bronze[2]).p(FX + 3, FY + 6, P.bronze[1]);
lp.outlineSel(0.7, P.ink);
glow(bg, FX, FY - 1, [[12, P.flame[1], 0.12], [6, P.flame[1], 0.12]]);
bg.put(lp);
const fg = Layer(W, H), CT = G.CT, CL = G.CL;
const joints = [cx - 95, cx + 97];
const wave = (u, v) => {
if (v >= 7) return true;
if (u < 7 && v >= 6 - 4 * Math.pow(u / 7, 1.6)) return true;
if (u >= 7 && u < 10.5 && v >= 5.5) return true;
const r = Math.hypot(u + 0.5 - 8.6, v + 0.5 - 3.4);
return r > 1.05 && r < 2.5;
};
for (let y = CT; y < H; y++) for (let x = 0; x < W; x++) {
const near = 0.8 * Math.exp(-Math.abs(x + 0.5 - FX) / 100) + 0.25 * Math.exp(-Math.abs(x + 0.5 - G.dcx) / 28);
const jt = joints.includes(x);
let v, c;
if (y <= CL) {
v = 0.3 + 0.42 * near + (y - CT) * 0.012 + 0.07 * (ibis_noise(x, y, 8, 12) - 0.5);
if (y === CT) v -= 0.1; if (y === CL) v += 0.16; if (y === CL - 1) v += 0.04; if (jt && y < CL) v -= 0.14;
c = ibis_q(Math.max(0, Math.min(1, v)), P.lime, x, y, 0.25);
const win = Math.max(0, Math.min(1, (x - wx0) / 6, (wx1 - x) / 6)), shade = Math.min(1, Math.abs(x + 0.5 - (cx + 3)) / 26);
const cool = win * shade * shade * (0.32 - (y - CT) * 0.025);
if (cool > 0) c = mix(c, P.moon[1], cool);
const dw = Math.exp(-Math.abs(x + 0.5 - G.dcx) / 22) * (0.2 - (y - CT) * 0.015);
if (dw > 0.01) c = mix(c, P.flame[0], dw);
} else {
const fy = y - CL - 1, base = 0.16 + 0.26 * near;
v = base;
if (fy === 0) v = base * 0.35;
else if (fy === 2 || fy === 12) v = base + 0.1;
else if (fy === 3 || fy === 13) v = base - 0.06;
else if (fy >= 4 && fy <= 11) {
const u = ((x + 3) % 12 + 12) % 12, vv = fy - 4;
const R = wave(u, vv), up = vv > 0 ? wave(u, vv - 1) : false, dn = vv < 7 ? wave(u, vv + 1) : true;
if (R) v = base + (!up ? 0.16 : !dn ? -0.1 : 0.05);
else v = base - (up ? 0.1 : 0.04);
}
if (jt) v -= 0.12;
c = ibis_q(Math.max(0, Math.min(1, v)), P.lime, x, y, 0.2);
}
fg.p(x, y, c);
}
return { bg, fg };
}
function ibis_props(W, H, P, G, rx) {
const cx = G.cx;
const props = Layer(W, H);
const sL = cx - 32, sR = cx + (rx === undefined ? 23 : rx);
if (sR > sL + 1) {
props.poly([[sL + 1, 96], [sR, 96], [sR + 1, 102], [sL, 102]], P.pap[3]);
props.with('in', L => { L.rect(sL, 96, sR - sL + 2, 1, P.pap[2]); L.rect(sL, 97, sR - sL + 2, 4, P.pap[4]); L.rect(sL, 101, sR - sL + 2, 1, P.pap[3]); });
}
const rm = rnd(13);
for (let x = cx - 8; x < cx + 6; x++) {
const col = (x - sL) % 7; if (col === 0) continue;
for (const y of [97, 99]) if (rm() < 0.6 && x < sR) props.p(x, y, (col === 1 && y === 97) ? P.rubric : P.inkMark);
}
for (let x = sL + 5; x < cx - 22; x++) { if (rm() < 0.55 && x < sR) props.p(x, 98, P.inkMark); if (rm() < 0.45 && x < sR) props.p(x, 100, P.inkMark); }
props.rect(sL - 4, 94, 5, 9, P.pap[3]).rect(sL - 4, 94, 5, 1, P.pap[4]).rect(sL - 4, 95, 1, 7, P.pap[4]).rect(sL, 95, 1, 8, P.pap[1]).rect(sL - 3, 102, 3, 1, P.pap[2]).p(sL - 2, 101, P.pap[0]);
props.line(sL - 4, 98, sL, 98, P.wax[1]).p(sL - 2, 99, P.wax[2]);
props.rect(sR, 94, 5, 9, P.pap[2]).rect(sR, 94, 5, 1, P.pap[3]).rect(sR + 4, 95, 1, 8, P.pap[1]).rect(sR, 102, 4, 1, P.pap[3]).p(sR + 2, 101, P.pap[0]);
if (rx !== undefined && rx !== 23) { const k = ((sR % 4) + 4) % 4; if (k < 3) props.line(sR + 1 + k, 95, sR + 1 + k, 100, P.pap[1]); }
const pl = cx - 66;
if (pl > 2) {
ibis_roll(props, pl, 98, 15, P, true); ibis_roll(props, pl + 16, 98, 13, P, true);
ibis_roll(props, pl + 3, 95, 14, P, true); ibis_roll(props, pl + 18, 95, 10, P, true);
ibis_roll(props, pl + 8, 92, 13, P, true);
for (const [sx, sy, c] of [[pl + 6, 99, 2], [pl + 22, 96, 1], [pl + 13, 93, 2], [pl + 21, 99, 1]]) {
props.rect(sx - 1, sy, 3, 3, P.wax[c]).p(sx - 1, sy, P.wax[3]).p(sx + 1, sy + 2, P.wax[0]);
props.line(sx, sy - 1, sx, sy - 2, '#5a4630');
}
props.line(pl + 1, 100, pl - 1, 103, '#5a4630').rect(pl - 3, 103, 3, 2, P.pap[3]).p(pl - 3, 103, P.lapis[2]);
props.line(pl + 27, 97, pl + 30, 100, '#5a4630').rect(pl + 30, 100, 3, 2, P.pap[3]).p(pl + 32, 100, P.wax[1]);
const st = pl - 10;
if (st > 2) {
props.rect(st, 95, 7, 7, P.clay[2]).rect(st, 95, 7, 1, P.clay[4]).rect(st, 96, 2, 5, P.clay[3]).rect(st + 5, 96, 2, 6, P.clay[1]).rect(st, 101, 7, 1, P.clay[0]);
props.ell(st + 3.5, 92.5, 2.2, 2.2, P.clay[3]).p(st + 2, 91, P.clay[4]).p(st + 4, 94, P.clay[1]).rect(st + 2, 94, 3, 1, P.clay[2]);
props.p(st + 2, 98, P.clay[1]).p(st + 4, 98, P.clay[1]).p(st + 3, 99, P.clay[1]);
}
}
const bkx = cx + 33, bkw = 17, bkb = 101;
if (bkx + bkw < W - 2) {
for (const [ox, oy, lean] of [[1, 81, -1], [4, 78, 0], [7, 80, 1], [10, 77, 1], [13, 81, 2]]) {
const top = bkx + ox + lean;
props.line(bkx + ox, 90, top, oy + 1, P.pap[2]).line(bkx + ox + 1, 90, top + 1, oy + 1, P.pap[1]).line(bkx + ox + 2, 90, top + 2, oy + 1, P.pap[0]);
props.p(top, oy, P.pap[3]).p(top + 1, oy, P.pap[4]).p(top + 2, oy, P.pap[2]).p(top + 1, oy + 1, P.inkMark).p(top, oy + 1, P.pap[3]);
}
props.rect(bkx + 4, 83, 3, 1, P.wax[2]).p(bkx + 6, 84, P.wax[1]).p(bkx + 6, 85, P.wax[1]);
for (let y = 88; y < bkb; y++) {
const ins = y < 90 ? 0 : y > bkb - 3 ? 1 : 0, w = bkw - ins * 2;
for (let x = bkx + ins; x < bkx + ins + w; x++) {
const u = (x - bkx - ins) / w;
let v = 0.75 - u * 0.6 + (y === 88 ? 0.2 : 0) - (y > bkb - 4 ? 0.15 : 0);
if (y > 89 && ((x + (y >> 1) * 2) % 4) === 0) v -= 0.25;
props.p(x, y, ibis_q(Math.max(0, v), P.wick, x, y, 0));
}
}
}
const tx = cx + 54;
if (tx + 18 < W - 2) {
const tile = (x, y, ch) => { props.rect(x, y, 8, 8, P.tile).rect(x, y + 7, 8, 1, P.tile2).rect(x + 7, y, 1, 8, P.tile2).p(x, y, mix(P.tile, P.tile2, 0.4)); props.text(x + (ch === 'W' ? 1 : 2), y + 1, ch, P.tileInk); };
tile(tx, 93, 'W'); tile(tx + 9, 94, 'O');
}
props.outlineSel(0.7, P.ink);
return props;
}
function ibis_body(W, H, P, G, br, ps) {
ps = ps || {};
const { cx } = G, S = 38 - br, LN = 2, ox = cx - LN;
const lean = y => -Math.round(LN * Math.max(0, Math.min(1, (88 - y) / 46)));
const fall = (x, y) => -(y - S) * 0.005;
const back = Layer(W, H), front = Layer(W, H);
const mantleBack = ibis_mask(W, H, M => M.poly([[ox + 11, S], [ox + 18, S + 3], [ox + 25, S + 14], [ox + 26, 80], [ox + 27, 98], [ox + 11, 98], [ox + 10, 66]], '#fff'));
ibis_cyl(back, mantleBack, P.shawl, { lx: 0.6, amb: 0.05, gain: 0.55, bias: (x, y) => -(y - S) * 0.004 });
back.with('in', L => {
for (const [x0, x1] of [[ox + 18, ox + 20], [ox + 22, ox + 24]]) { L.line(x0, S + 14, x1, 97, P.shawl[0]); L.line(x0 - 1, S + 14, x1 - 1, 97, P.shawl[3]); }
L.line(ox + 25, S + 14, ox + 27, 97, P.shawlEdge).line(ox + 24, S + 14, ox + 26, 97, mix(P.shawlEdge, P.shawl[2], 0.5));
});
const armRamp = [...P.arm];
const SR = [ox + 15, S + 7], ER = ps.fE ? [cx + ps.fE[0], ps.fE[1]] : [cx + 20, 73], WR = ps.fW ? [cx + ps.fW[0], ps.fW[1]] : [cx + 24, 89];
const cR = ps.fE ? [(SR[0] + ER[0]) / 2 + 2.5, (SR[1] + ER[1]) / 2 - 2] : [ox + 21, S + 19];
const upR = ibis_mask(W, H, M => M.poly(ibis_tube(SR, cR, ER, 5.6, 5.0, 14), '#fff'));
const loR = ibis_mask(W, H, M => { M.poly(ibis_tube(ER, [(ER[0] + WR[0]) / 2, (ER[1] + WR[1]) / 2], WR, 6.2, 5.4, 12), '#fff'); M.ell(ER[0] - 0.3, ER[1] + 0.3, 2.8, 2.8, '#fff'); });
const AR2 = Layer(W, H);
const cuR = ibis_seg(AR2, upR, SR, ER, armRamp, 0.55), clR = ibis_seg(AR2, loR, ER, WR, armRamp, 0.6);
ibis_band(AR2, cuR, 0.5, 0.6, P, true); ibis_band(AR2, clR, 0.82, 0.92, P, true);
back.put(AR2);
const tp = [[-5, S - 3], [-11, S - 1], [-15, S + 2], [-17, S + 7], [-15, S + 16], [-13, S + 22], [-10, 66], [-10, 72], [-12, 84], [-13, 98], [13, 98], [12, 84], [10, 72], [10, 66], [13, S + 22], [15, S + 16], [17, S + 7], [15, S + 2], [11, S - 1], [5, S - 3]];
const X = (dx, y) => cx + dx + lean(y);
const torso = ibis_mask(W, H, M => M.poly(tp.map(([dx, y]) => [X(dx, y), y]), '#fff'));
ibis_cyl(back, torso, P.linen, { lx: 0.7, amb: 0.04, gain: 0.85, bias: fall });
back.with('in', L => {
L.poly([[X(-16, S + 2), S + 2], [X(-4, S + 2), S + 2], [X(-6, S + 14), S + 14], [X(-15, S + 14), S + 14]], P.linen[4]);
L.poly([[X(-16, S + 2), S + 2], [X(-6, S + 2), S + 2], [X(-7, S + 6), S + 6], [X(-15, S + 6), S + 6]], P.linenHi);
L.line(X(-15, S + 7), S + 7, X(-14, S + 13), S + 13, P.linenHi);
L.poly([[X(4, S + 6), S + 6], [X(16, S + 5), S + 5], [X(13, S + 24), S + 24], [X(4, S + 24), S + 24]], P.linen[1]);
L.poly([[X(9, S + 8), S + 8], [X(16, S + 6), S + 6], [X(13, S + 24), S + 24], [X(10, S + 24), S + 24]], P.linen[0]);
L.rect(X(-12, S + 21), S + 21, 24, 1, P.linen[2]).rect(X(1, S + 21), S + 21, 10, 1, P.linen[1]);
L.line(X(-10, S + 22), S + 22, X(-6, 65), 65, P.linen[2]);
L.line(X(6, S + 22), S + 22, X(2, 65), 65, P.linen[0]);
for (let dx = -9; dx <= 9; dx += 2) L.p(X(dx, 65), 65, dx < 0 ? P.linen[2] : P.linen[0]);
});
back.with('in', L => {
for (let dx = -12; dx <= 12; dx++) {
const x0 = cx + dx, k = (dx + 12) / 24, ridge = (dx & 1) === 0;
const c = ridge ? (k < 0.3 ? P.linen[4] : k < 0.55 ? P.linen[3] : k < 0.78 ? P.linen[2] : P.linen[1]) : (k < 0.3 ? P.linen[2] : k < 0.55 ? P.linen[1] : P.linen[0]);
L.line(x0, 73, x0 + Math.round(dx / 5), 97, c);
}
});
const sash = ibis_mask(W, H, M => M.poly([[cx - 13, 66], [cx + 12, 66], [cx + 12, 72], [cx - 13, 72]], '#fff'));
sash.with('in', M => { for (let i = 0; i < M.d.length; i++) if (!torso.d[i]) M.d[i] = null; });
ibis_cyl(back, sash, P.sash, { lx: 0.65, amb: 0.1, gain: 0.85 });
back.with('in', L => { L.line(cx - 13, 66, cx + 12, 66, P.sash[3]); L.line(cx - 13, 69, cx + 12, 69, P.sash[1]); });
back.rect(cx - 8, 66, 5, 6, P.sash[2]).rect(cx - 8, 66, 2, 2, P.sash[3]).p(cx - 4, 71, P.sash[0]);
back.poly([[cx - 8, 72], [cx - 5, 72], [cx - 4, 90], [cx - 8, 91]], P.sash[2]).line(cx - 5, 73, cx - 5, 90, P.sash[1]).line(cx - 8, 73, cx - 8, 90, P.sash[3]);
back.poly([[cx - 4, 72], [cx - 2, 72], [cx - 1, 85], [cx - 3, 86]], P.sash[1]).line(cx - 2, 73, cx - 2, 85, P.sash[0]);
back.line(cx - 11, 58, cx - 9, 67, P.reed[2]).line(cx - 10, 58, cx - 8, 67, P.reed[1]).p(cx - 11, 57, P.reed[0]);
back.line(cx + 5, 72, cx + 6, 74, P.reed[0]);
back.rect(cx + 5, 74, 4, 14, P.reed[1]).rect(cx + 5, 74, 1, 14, P.reed[2]).rect(cx + 8, 75, 1, 13, P.reed[0]);
back.p(cx + 6, 75, P.ink).p(cx + 7, 75, P.ink).p(cx + 6, 77, P.rubric).p(cx + 7, 77, P.rubric).rect(cx + 6, 80, 2, 6, P.reed[0]);
const SL = [ox - 16, S + 7], EL0 = [cx - 40, 58], EL = ps.nE ? [cx + ps.nE[0], ps.nE[1]] : EL0;
let cL = [ox - 29, S + 10];
if (ps.nE) {
const a0 = Math.atan2(EL0[1] - SL[1], EL0[0] - SL[0]), a1 = Math.atan2(EL[1] - SL[1], EL[0] - SL[0]), d = a1 - a0;
const k = Math.hypot(EL[0] - SL[0], EL[1] - SL[1]) / Math.hypot(EL0[0] - SL[0], EL0[1] - SL[1]);
const c = Math.cos(d), s = Math.sin(d);
const q = [cL[0] - SL[0], cL[1] - SL[1]];
cL = [SL[0] + (q[0] * c - q[1] * s) * k, SL[1] + (q[0] * s + q[1] * c) * k];
}
const upL = ibis_mask(W, H, M => { M.poly(ibis_tube(SL, cL, EL, 6.4, 5.4, 14), '#fff'); M.ell(EL[0], EL[1], 3, 3, '#fff'); });
const AR = Layer(W, H);
const cuL = ibis_seg(AR, upL, SL, EL, armRamp, 0.95);
ibis_band(AR, cuL, 0.5, 0.62, P);
back.put(AR);
let slv = [[ox - 11, S - 1], [ox - 18, S], [ox - 25, S + 4], [ox - 31, S + 10], [ox - 27, S + 15], [ox - 17, S + 11]], pleats = null;
if (ps.nE) {
const len = Math.hypot(EL[0] - SL[0], EL[1] - SL[1]), d = [(EL[0] - SL[0]) / len, (EL[1] - SL[1]) / len], n = [-d[1], d[0]];
const at = (s, o) => [SL[0] + d[0] * len * s + n[0] * o, SL[1] + d[1] * len * s + n[1] * o];
slv = [[ox - 11, S - 1], at(-0.12, 2.5), at(-0.02, 5.2), at(0.56, 6), at(0.6, 1), at(0.56, -4.6), at(0.2, -4.4), [ox - 15, S + 9]];
pleats = [[at(-0.04, 3.8), at(0.55, 4.6), P.linenHi], [at(0.02, 1.6), at(0.57, 2.2), P.linen[4]], [at(0.08, -0.8), at(0.58, -1), P.linen[2]], [at(0.1, -3), at(0.56, -3.2), P.linen[1]]];
}
const sleeveL = ibis_mask(W, H, M => M.poly(slv, '#fff'));
const sleeveR = ibis_mask(W, H, M => M.poly([[ox + 11, S - 1], [ox + 16, S + 1], [ox + 21, S + 8], [ox + 25, S + 19], [ox + 17, S + 22], [ox + 13, S + 11]], '#fff'));
ibis_cyl(back, sleeveR, P.linen, { lx: 0.7, amb: 0.0, gain: 0.7, bias: fall });
ibis_cyl(back, sleeveL, P.linen, { lx: 0.7, amb: 0.1, gain: 1.0, bias: fall });
back.with('in', L => {
if (pleats) { for (const [a, b, c] of pleats) L.line(a[0], a[1], b[0], b[1], c); return; }
L.line(ox - 15, S + 1, ox - 24, S + 5, P.linenHi).line(ox - 17, S + 4, ox - 27, S + 12, P.linen[4]).line(ox - 20, S + 5, ox - 29, S + 11, P.linen[2]).line(ox - 15, S + 7, ox - 24, S + 14, P.linen[1]);
});
if (!ps.nE) { for (let y = S; y < S + 26; y++) for (let x = cx - 38; x < cx + 2; x++) if (sleeveL.g(x, y) && !sleeveL.g(x, y + 1)) back.p(x, y, P.lapis[2]); }
else for (let y = S - 6; y < S + 34; y++) for (let x = cx - 46; x < cx + 4; x++) if (sleeveL.g(x, y) && !sleeveL.g(x, y + 1)) back.p(x, y, P.lapis[2]);
const mantle = ibis_mask(W, H, M => M.poly([[ox + 5, S - 3], [ox + 12, S - 4], [ox + 18, S], [ox + 24, S + 8], [ox + 26, S + 19], [ox + 21, S + 23], [ox + 15, S + 18], [ox + 11, S + 12], [ox + 8, S + 5]], '#fff'));
ibis_cyl(back, mantle, P.shawl, { lx: 0.55, amb: 0.1, gain: 0.95, bias: (x, y) => (S + 4 - y) * 0.02 });
back.with('in', L => {
L.line(ox + 10, S - 2, ox + 17, S + 6, P.shawl[4]).line(ox + 11, S - 1, ox + 19, S + 9, P.shawl[2]);
L.line(ox + 14, S + 3, ox + 21, S + 16, P.shawl[1]).line(ox + 13, S + 4, ox + 19, S + 16, P.shawl[3]);
L.line(ox + 10, S + 6, ox + 15, S + 16, P.shawl[1]);
});
for (let y = S; y < S + 26; y++) for (let x = cx; x < cx + 34; x++) if (mantle.g(x, y) && !mantle.g(x, y + 1)) { back.p(x, y, P.shawlEdge); if (mantle.g(x, y - 1)) back.p(x, y - 1, P.shawl[3]); }
back.outlineSel(0.72, P.ink);
const ruff = ibis_mask(W, H, M => M.poly([[ox - 9, S + 1], [ox - 9, S - 4], [ox - 7, S - 7], [ox - 5, S - 4], [ox - 3, S - 8], [ox - 1, S - 4], [ox + 1, S - 8], [ox + 3, S - 4], [ox + 5, S - 7], [ox + 7, S - 3], [ox + 10, S - 4], [ox + 10, S + 1]], '#fff'));
ibis_cyl(front, ruff, P.feather, { lx: 0.65, amb: 0.08, gain: 0.85, bias: (x, y) => (S - y) * 0.025 });
front.with('in', L => { for (const dx of [-6, -2, 2, 6]) L.p(ox + dx, S - 2, P.feather[1]); });
const ccx = ox, ccy = S - 4, orx = 14.5, ory = 14, irx = 6.8, iry = 4.4;
for (let y = ccy; y <= ccy + ory + 2; y++) for (let x = ox - 17; x <= ox + 17; x++) {
const dx = x + 0.5 - ccx, dy = y + 0.5 - ccy;
const ro = Math.hypot(dx / orx, dy / ory), ri = Math.hypot(dx / irx, dy / iry);
if (dy < 0 || ri < 1) continue;
const u = (dx / orx + 1) / 2, sh = u < 0.42 ? 1 : u < 0.7 ? 0 : -1;
const ang = Math.atan2(dy, dx), seg = Math.floor(ang / 0.2);
let c = null;
if (ro <= 1) {
const k = (ri - 1) / Math.max(0.01, (ri - 1) + (1 - ro) * 2.2);
if (ro > 0.92) c = P.gold[2 + Math.min(1, sh)];
else if (k > 0.64) c = (seg % 2 === 0 && k > 0.72 && k < 0.84) ? P.gold[1 + Math.max(0, sh)] : P.lapis[2 + sh];
else if (k > 0.5) c = P.gold[2 + Math.min(1, sh)];
else if (k > 0.22) c = (seg % 3 === 0) ? P.carn : P.turq[1 + Math.min(1, sh)];
else c = P.gold[1 + Math.max(0, sh)];
} else if (ro < 1.13 && seg % 2 === 0) c = (seg % 4 === 0) ? P.lapis[1 + Math.max(0, sh)] : P.gold[1 + Math.max(0, sh)];
if (c && (back.g(x, y) || front.g(x, y) || dy > 5)) front.p(x, y, c);
}
front.outlineSel(0.72, P.ink);
for (let x = ox - 13; x <= ox + 13; x++) { const yy = Math.round(ccy + ory * Math.sqrt(Math.max(0, 1 - ((x + 0.5 - ccx) / orx) ** 2))) + 3; if (torso.g(x, yy) && !mantle.g(x, yy) && !front.g(x, yy)) front.p(x, yy, x < ox - 3 ? P.linen[2] : P.linen[0]); }
for (const L of [back, front]) {
const rim = [];
for (let y = 20; y < H; y++) for (let x = cx - 40; x < W - 2; x++) {
if (x < cx - 6 && y < 60) continue;
const c = L.g(x, y);
if (c && L.g(x + 1, y) && !L.g(x + 2, y)) rim.push([x, y, mix(c, P.rim, y < S + 10 ? 0.5 : 0.4)]);
}
for (const [x, y, c] of rim) L.p(x, y, c);
}
return { back, front };
}
function ibis_headLayer(W, H, P, G, br, a, blink, hdx, hdy) {
const { cx } = G, S = 38 - br, ox = cx - 2, L = Layer(W, H);
const hx = cx - 6 + (hdx || 0), hy = 26 - br + (hdy || 0);
const neck = ibis_mask(W, H, M => M.poly(ibis_tube([hx + 1, hy - 3], [hx + 2.5, hy + 5], [ox, S], 7.4, 8.6, 12), '#fff'));
ibis_cyl(L, neck, P.skin, { lx: 0.7, amb: 0.08, gain: 0.95 });
for (let y = hy - 3; y < S; y++) for (let x = cx - 18; x < cx + 8; x++) if (neck.g(x, y) && !neck.g(x - 1, y)) { L.p(x, y, P.skin[5]); L.p(x + 1, y, P.skin[4]); break; }
L.with('in', M => { for (const y of [hy + 5, hy + 8]) M.line(hx - 1, y, hx + 2, y + 1, P.skin[1]); });
const HM = ibis_head(L, P, hx, hy, a, blink);
L.outlineSel(0.75, P.ink);
const rim = [];
for (let y = 0; y < H; y++) for (let x = cx - 4; x < cx + 14; x++) { const c = L.g(x, y); if (c && L.g(x + 1, y) && !L.g(x + 2, y)) rim.push([x, y, mix(c, P.rim, 0.5)]); }
for (const [x, y, c] of rim) L.p(x, y, c);
L.top = Layer(W, H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const c = L.d[y * W + x]; if (!c) continue;
if (HM.g(x, y) || ((HM.g(x - 1, y) || HM.g(x + 1, y) || HM.g(x, y - 1) || HM.g(x, y + 1)) && !neck.g(x, y))) L.top.d[y * W + x] = c;
}
return L;
}
const ibis_HM = {
pen: { o: [4, 5], rows: [
'..........lq..',
'..........lq..',
'.........lq...',
'.........lq...',
'.........pq...',
'...hh5...pq...',
'..h55544.pq...',
'.h55554433q...',
'.h5554443321..',
'.h554h43h321r.',
'.h54h43h4321r.',
'..4h43h4h321r.',
'..3.3h3.h21...',
'...2.2.2pq1...',
'....1.1.pq....',
'........pq....',
'........pq....',
'........pq....',
'........n.....',
] },
press: { o: [5, 2], rows: [
'....h22r...',
'...h5322r..',
'..h54322r..',
'..4433221r.',
'.43.3.2.1r.',
'.3.3.2.2.1.',
'.3.2.2.1.1.',
'.2.2.1.1...',
'.0.0.0.0...',
] },
hang: { o: [3, 0], rows: [
'..h54..',
'.h5543.',
'h55h433',
'h5h4432r',
'45h4h32r',
'43h3321r',
'.3.32.1.',
'..2.1...',
] },
grip: { o: [4, 0], rows: [
'...h554...',
'..h55543..',
'.h5h5443r.',
'h55h4h33r.',
'45h4h4332r',
'4.4.3.3.2.',
'3.3.3.2.1.',
'2.2.2.1.1.',
'.1.1.0.0..',
] },
chest: { o: [0, 3], rows: [
'.....h44r..',
'...h55443r.',
'.h555544321',
'h5h5h443321',
'45h4h43h21.',
'.4.3.3.2...',
] },
raise: { o: [3, 8], rows: [
'..hh5r..',
'.h5544r.',
'h5h4432r',
'1222221.',
'h5h4432r',
'1222221.',
'h5h4321r',
'.43321r.',
'..4321..',
] },
};
function ibis_hands(W, H, P, G, pdx, pdy, hp) {
if (hp) return ibis_handsPosed(W, H, P, G, hp);
const { cx } = G, L = Layer(W, H);
const EL = [cx - 40, 58], WL = [cx - 24 + pdx, 82 + pdy];
const armRamp = [...P.arm];
const loL = ibis_mask(W, H, M => { M.poly(ibis_tube(EL, [(EL[0] + WL[0]) / 2, (EL[1] + WL[1]) / 2], WL, 7.0, 6.0, 12), '#fff'); M.ell(EL[0] + 0.3, EL[1] + 0.3, 3.2, 3.2, '#fff'); });
const FA = Layer(W, H);
const clL = ibis_seg(FA, loL, EL, WL, armRamp, 1);
ibis_band(FA, clL, 0.82, 0.93, P);
FA.outlineSel(0.72, P.ink);
for (let y = 0; y < H; y++) for (let x = 1; x < W - 2; x++) { const c = FA.g(x, y); if (c && FA.g(x + 1, y) && !FA.g(x + 2, y) && loL.g(x, y)) FA.p(x, y, mix(c, P.rim, 0.4)); }
L.put(FA);
const HC = { 0: P.arm[0], 1: P.arm[1], 2: P.arm[2], 3: P.arm[3], 4: P.arm[4], 5: P.arm[5], r: mix(P.arm[3], P.rim, 0.55), h: P.armHi, p: P.reed[2], q: P.reed[1], l: P.reed[3], n: P.ink };
const map = (x0, y0, rows, dim) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (HC[k]) L.p(x0 + i, y0 + j, dim && /[2-5h]/.test(k) ? HC[Math.max(0, (k === 'h' ? 4 : +k) - 2)] : HC[k]); }));
map(cx - 28 + pdx, 77 + pdy, ibis_HM.pen.rows);
map(cx + 19, 87, ibis_HM.press.rows, true);
return L;
}
function ibis_handsPosed(W, H, P, G, hp) {
const { cx } = G, L = Layer(W, H);
const EL = hp.nE ? [cx + hp.nE[0], hp.nE[1]] : [cx - 40, 58], WL = hp.nW ? [cx + hp.nW[0], hp.nW[1]] : [cx - 24, 82];
const armRamp = [...P.arm];
const loL = ibis_mask(W, H, M => { M.poly(ibis_tube(EL, [(EL[0] + WL[0]) / 2, (EL[1] + WL[1]) / 2], WL, 7.0, 6.0, 12), '#fff'); M.ell(EL[0] + 0.3, EL[1] + 0.3, 3.2, 3.2, '#fff'); });
const FA = Layer(W, H);
const clL = ibis_seg(FA, loL, EL, WL, armRamp, 1);
ibis_band(FA, clL, 0.82, 0.93, P);
FA.outlineSel(0.72, P.ink);
for (let y = 0; y < H; y++) for (let x = 1; x < W - 2; x++) { const c = FA.g(x, y); if (c && FA.g(x + 1, y) && !FA.g(x + 2, y) && loL.g(x, y)) FA.p(x, y, mix(c, P.rim, 0.4)); }
L.put(FA);
const HC = { 0: P.arm[0], 1: P.arm[1], 2: P.arm[2], 3: P.arm[3], 4: P.arm[4], 5: P.arm[5], r: mix(P.arm[3], P.rim, 0.55), h: P.armHi, p: P.reed[2], q: P.reed[1], l: P.reed[3], n: P.ink };
const map = (x0, y0, rows, dim) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (HC[k]) L.p(x0 + i, y0 + j, dim && /[2-5h]/.test(k) ? HC[Math.max(0, (k === 'h' ? 4 : +k) - 2)] : HC[k]); }));
const pen = (x0, y0, ang, len) => {
const R = Layer(W, H), sx = Math.sin(ang), sy = -Math.cos(ang);
for (let i = 0; i <= len; i++) {
const x = Math.round(x0 + sx * i), y = Math.round(y0 + sy * i);
if (i === len) { R.p(x, y, P.ink); continue; }      // the inked nib, one cell
R.p(x, y, i > len * 0.6 ? P.reed[3] : P.reed[2]); R.p(x + 1, y, P.reed[1]);
}
R.outlineSel(0.5, P.ink);
L.put(R);
};
const h = hp.nh || 'pen', m = ibis_HM[h], x0 = WL[0] - m.o[0], y0 = WL[1] - m.o[1];
if (h === 'raise') pen(x0 + 3, y0 + 2, hp.pa || 0, 15);
else if (h === 'hang') pen(x0 + 4, y0 + 4, -1.25, 11);
else if (h === 'grip') pen(x0 + 7, y0 + 2, 0.5, 9);
else if (h === 'chest') pen(x0 + 2, y0 + 3, -1.95, 9);
map(x0, y0, m.rows);
if (hp.fh !== 'none') map(cx + 19 + (hp.fx || 0), 87 + (hp.fy || 0), ibis_HM.press.rows, true);
return L;
}
function scene_ibis(W, H, t, st) {
const P = ibis_P, G = ibis_geom(W), { cx, FX, FY, wx0, wx1, hz, sill } = G;
const key = W + 'x' + H;
const C = ibis_cache[key] || (ibis_cache[key] = { st: ibis_static(W, H, P, G), fg: {} });
const F = ibis_cache['fig' + H] || (ibis_cache['fig' + H] = { body: {}, head: {}, hands: {} });
const br = (t % 4200) < 2100 ? 0 : 1;
const ph = t % 7600;
const a = ph < 1300 ? -0.08 : ph < 2600 ? -0.11 : ph < 3800 ? -0.14 : ph < 4100 ? 0.02 : ph < 5800 ? 0.15 : ph < 6100 ? 0.04 : -0.08;
const blink = (t % 4900) > 4760 || (ph > 3950 && ph < 4080);
const pp = t % 5300, writing = pp < 1500;
const pdx = writing ? [0, -1, -1, 0, -1, -2, -1, 0][Math.floor(pp / 190) % 8] : 0, pdy = writing ? [0, 0, 1, 0, 0, 1, 0, 0][Math.floor(pp / 190) % 8] : 0;
let Q = null;
if (st && st.in !== undefined && st.in < ibis_TIMES.enter) Q = ibis_enterPose(st.in, W, cx, a);
else if (st && st.act === 'buy' && st.at < ibis_TIMES.buy) Q = ibis_buyPose(st.at, a);
else if (st && st.act === 'no' && st.at < ibis_TIMES.no) Q = ibis_noPose(st.at, a);
const fl = [0, 1, 0, 0, 1, 2, 0][Math.floor(t / 130) % 7], ff = [0, 1, 2, 1, 0, 2, 1, 0, 1][Math.floor(t / 110) % 9];
const sb = Math.round(Math.sin(t / 4300 * Math.PI * 2) * 1.2), lb = Math.round(Math.sin(t / 2100 * Math.PI * 2) * 0.8);
const out = Layer(W, H), src = C.st.bg.d;
for (let i = 0; i < src.length; i++) out.d[i] = src[i];
const inWin = (x, y) => x >= wx0 && x < wx1 && y >= G.wy0 && y < sill;
const wp = (x, y, c) => { if (inWin(x, y)) out.p(x, y, c); };
const wglow = (gx, gy, r, c, k) => { for (let y = Math.floor(gy - r); y <= gy + r; y++) for (let x = Math.floor(gx - r); x <= gx + r; x++) if (inWin(x, y) && (x + 0.5 - gx) ** 2 + (y + 0.5 - gy) ** 2 <= r * r && (r < 4 || dith(x, y))) out.d[y * W + x] = mix(out.d[y * W + x], c, k); };
for (let y = hz; y < sill; y++) {
const k = (y - hz) / (sill - hz), per = 7 + Math.floor(k * 13), len = 1 + Math.floor(k * 4);
const dir = (y & 1) ? 1 : -1, off = Math.floor(t / (380 - k * 120)) * dir + y * 5;
const v = 0.64 - k * 0.5, c0 = ibis_q(v, P.water, 0, y, 0), c1 = ibis_q(v + 0.24, P.water, 0, y, 0), c2 = ibis_q(v - 0.12, P.water, 0, y, 0), row = y * W;
for (let x = wx0; x < wx1; x++) {
const m = ((x + off) % per + per) % per;
out.d[row + x] = (m < len && ((Math.floor((x + off) / per) * 7 + y * 3) % 5) < 3) ? c1 : m === len + 2 ? c2 : c0;
}
}
const refl = (sx, ya, yb, cols, wide) => {
for (let y = ya; y < yb; y++) {
const k = (y - ya) / Math.max(1, yb - ya), hw = 0.5 + k * wide;
const wob = Math.round(Math.sin(y * 1.7 + t / 240) * (0.4 + k));
if (((y * 7 + Math.floor(t / 210) * 3) % 5) >= 2) continue;
for (let x = Math.round(sx - hw + wob); x <= Math.round(sx + hw + wob); x++) wp(x, y, k < 0.35 ? cols[1] : cols[0]);
}
};
for (const [i, lx] of [wx0 + 5, wx0 + 27, wx1 - 29, wx1 - 17, wx1 - 6].entries()) {
const tw = Math.floor(t / (170 + i * 37) + i * 3) % 7, ly = hz - 1 - (i & 1);
wp(lx, ly, tw === 0 ? P.fire[0] : P.fire[1]);
if (tw > 3) wp(lx, ly - 1, mix(P.fire[0], P.sky[2], 0.5));
for (let y = hz + 1; y < hz + 6 + (i % 3) * 2; y++) {
if (((y + Math.floor(t / 260) + i) % 3) === 0) continue;
const wob = Math.round(Math.sin(y * 1.9 + t / 300 + i) * 0.7);
wp(lx + wob, y, mix(P.fire[1], P.water[3], 0.45 + (y - hz) * 0.06));
}
}
const PX = wx0 + 15, PY = hz - 19;
refl(PX, hz + 2, sill - 3, [mix(P.fire[0], P.water[3], 0.62), mix(P.fire[1], P.water[3], 0.3)], 2);
wglow(PX, PY + 1, 5 + (ff ? 1 : 0), P.fire[1], 0.22);
wp(PX - 1, PY + 1, P.fire[1]); wp(PX, PY + 1, P.fire[2]); wp(PX + 1, PY + 1, P.fire[1]); wp(PX - 2, PY + 1, P.fire[0]); wp(PX + 2, PY + 1, P.fire[0]);
wp(PX - 1 + (ff === 2 ? 1 : 0), PY, P.fire[3]); wp(PX + (ff === 1 ? 0 : 1) - 1, PY, P.fire[2]); wp(PX - 1 + ff % 2, PY - 1, ff ? P.fire[2] : P.fire[1]);
if (ff === 2) wp(PX, PY - 2, P.fire[1]);
const S0 = cx + 31, S1 = wx1 + 6, sy = 72 + sb, mx = Math.min(wx1 - 6, cx + 50);
for (let y = G.wy0; y < sy - 2; y++) { wp(mx, y, P.hull[1]); wp(mx + 1, y, P.hull[2]); }
for (let x = mx - 13; x <= mx + 13; x++) { wp(x, G.wy0 + 5 + sb, P.hull[1]); if (Math.abs(x - mx) < 12) { wp(x, G.wy0 + 6 + sb, P.sail[2]); wp(x, G.wy0 + 7 + sb, P.sail[1]); if (x % 4) wp(x, G.wy0 + 8 + sb, P.sail[0]); } }
const rope = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) wp(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), P.rope); };
rope(mx, G.wy0, S0 + 2, sy - 3); rope(mx, G.wy0 + 2, wx1, sy - 8);
for (let y = sy - 3; y < sy + 5; y++) {
const xa = S0 + Math.max(0, (y - (sy + 1)) * 2) + (y < sy - 1 ? 2 : 0);
for (let x = xa; x < S1; x++) wp(x, y, y === sy - 3 ? P.hull[3] : y === sy - 2 ? P.hull[2] : y > sy + 2 ? P.hull[0] : P.hull[1]);
}
for (let x = S0 + 4; x < S1; x += 3) wp(x, sy, P.hull[2]);
for (const [dx, dy] of [[1, -4], [0, -5], [0, -6], [0, -7], [1, -8], [2, -9], [3, -9], [4, -8], [4, -7]]) wp(S0 + dx, sy + dy, P.hull[1]);
for (const [dx, dy] of [[0, -8], [1, -9], [2, -10], [3, -10]]) wp(S0 + dx, sy + dy, P.hull[3]);
for (let x = S0 + 2; x < S1; x++) wp(x, sy - 3, '#4a4258');
for (let x = S0 + 3; x < S1; x++) if ((x + Math.floor(t / 300)) % 3) wp(x, sy + 5, P.water[0]);
const lnx = S0 + 8, lny = sy - 8 + lb;
wp(lnx, sy - 4, P.hull[2]); wp(lnx, sy - 5, P.hull[2]);
wglow(lnx + 0.5, lny + 1.5, 7, P.haze, 0.35); wglow(lnx + 0.5, lny + 1.5, 3.5, P.fire[0], 0.3);
for (let x = lnx - 1; x <= lnx + 1; x++) { wp(x, lny, P.hull[2]); wp(x, lny + 1, P.fire[1]); wp(x, lny + 2, P.fire[1]); wp(x, lny + 3, P.hull[2]); }
wp(lnx, lny + 1, P.fire[3]); wp(lnx, lny + 2, P.fire[2]); wp(lnx, lny - 1, P.hull[1]);
refl(lnx, sy + 6, sill, [mix(P.fire[0], P.water[2], 0.35), P.fire[1]], 1.4);
out.p(FX - 1, FY, P.flame[1]).p(FX - 1, FY - 1, P.flame[3]).p(FX - 1, FY - 2 - (fl ? 1 : 0), fl === 2 ? P.flame[1] : P.flame[2]).p(FX - 2, FY - 1, P.flame[0]);
for (let i = 0; i < 18; i++) {
const sp = 11000 + i * 1300, k = ((t / sp + (i * 0.618) % 1) % 1), dy = 6 + k * 70;
const half = 6 + dy * 0.62, u = ((i * 0.381) % 1) * 1.6 - 0.8 + Math.sin(t / (2600 + i * 300) + i) * 0.12;
const x = Math.round(FX + u * half), y = Math.round(FY + dy + Math.sin(t / (1900 + i * 210) + i * 2) * 1.5);
if (x < 0 || x >= W || y >= H || ibis_calm(x, y, W) < 1) continue;
const wink = 0.55 + 0.45 * Math.sin(t / 420 + i * 1.7);
const a = 0.7 * (1 - Math.abs(u) * 0.6) * Math.exp(-dy / 60) * wink * Math.min(1, k * 8, (1 - k) * 8);
if (a > 0.1) out.p(x, y, mix(out.g(x, y), P.flame[3], a));
}
const FW = ibis_FW, LG = { cx: ibis_C0 };
const fgOf = rx => {
const k = rx === undefined ? 'i' : rx;
if (!C.fg[k]) { const L = Layer(W, H), b = C.st.fg.d; for (let i = 0; i < b.length; i++) L.d[i] = b[i]; L.put(ibis_props(W, H, P, G, rx)); C.fg[k] = L; }
return C.fg[k];
};
const fg = fgOf(Q ? Q.rx : undefined);
const layers = [];
if (!Q) {
const body = F.body[br] || (F.body[br] = ibis_body(FW, H, P, LG, br));
const hk = br + ':' + a + ':' + (blink ? 1 : 0);
const head = F.head[hk] || (F.head[hk] = ibis_headLayer(FW, H, P, LG, br, a, blink));
const nk = pdx + ':' + pdy;
const hands = F.hands[nk] || (F.hands[nk] = ibis_hands(FW, H, P, LG, pdx, pdy));
layers.push(body.back, head, body.front, fg, hands);
} else if (!Q.gone) {
const bk = br + '|' + (Q.body ? JSON.stringify(Q.body) : '');
const body = F.body[bk] || (F.body[bk] = ibis_body(FW, H, P, LG, br, Q.body));
const qa = Q.a === undefined ? a : Q.a, qe = Q.eye === undefined ? (blink ? 1 : 0) : Q.eye;
const hk = br + ':' + qa + ':' + qe + ':' + (Q.hdx || 0) + ':' + (Q.hdy || 0);
const head = F.head[hk] || (F.head[hk] = ibis_headLayer(FW, H, P, LG, br, qa, qe, Q.hdx, Q.hdy));
const nk = Q.hands ? JSON.stringify(Q.hands) : pdx + ':' + pdy;
const hands = F.hands[nk] || (F.hands[nk] = Q.hands ? ibis_hands(FW, H, P, LG, 0, 0, Q.hands) : ibis_hands(FW, H, P, LG, pdx, pdy));
layers.push(body.back, head, body.front);
if (qa < -0.25) layers.push(head.top);
layers.push(fg, hands);
} else layers.push(fg);
const ox = cx - ibis_C0 + (Q && Q.dx || 0), oy = Q && Q.dy || 0, lean = Q && Q.lean || 0;
const od = out.d;
for (const Lr of layers) {
const d = Lr.d, lw = Lr.w;
if (lw === W && Lr === fg) { for (let i = 0; i < d.length; i++) if (d[i]) od[i] = d[i]; continue; }
for (let y = 0; y < H; y++) {
const Y = y + oy; if (Y < 0 || Y >= H) continue;
const sx = ox + (lean ? Math.round(lean * Math.max(0, Math.min(1, (92 - y) / 66))) : 0), row = y * lw, orow = Y * W;
const x0 = Math.max(0, -sx), x1 = Math.min(lw, W - sx);
for (let x = x0; x < x1; x++) { const c = d[row + x]; if (c) od[orow + x + sx] = c; }
}
}
return out;
}
const ibis_TIMES = { enter: 2500, buy: 1350, no: 1200 };
const ibis_FW = 136, ibis_C0 = 68;
const ibis_RX = [-31, -22, -12, -2, 7, 11, 14, 16, 19, 21, 22, 23];
function ibis_rx(v) { let b = ibis_RX[0]; for (const r of ibis_RX) if (Math.abs(r - v) < Math.abs(b - v)) b = r; return b; }
function ibis_key(ms, list) { for (const [u, v] of list) if (ms < u) return v; return list[list.length - 1][1]; }
function ibis_enterPose(ms, W, cx, a) {
const TW = 1500, TD = 360, D = W - cx + 40, v = D / (TW - TD / 2);
if (ms < TW) {
const e = TW - ms, dx = Math.round(e > TD ? v * (e - TD / 2) : v * e * e / (2 * TD));
if (dx >= D - 1) return { gone: true, rx: -31 };
const n = Math.floor(ms / 320), q = Math.floor((ms % 320) / 80);
const swing = q < 2 ? (n & 1 ? 1 : -1) : 0;   // -1 the near arm forward, 1 back, 0 passing
const nE = [[-25, 66], [-21, 67], [-17, 67]][swing + 1], nW = [[-35, 82], [-26, 86], [-14, 86]][swing + 1];
const fE = [[20, 70], [19, 70], [18, 70]][swing + 1], fW = [[24, 97], [21, 97], [17, 97]][swing + 1];
return {
dx, dy: [0, -1, -2, -1][q], a: 0.04, hdx: [-3, -2, -1, 0][q], hdy: [1, 0, 0, 0][q], rx: -31,
body: { nE, fE, fW }, hands: { nE, nW, nh: 'hang', fh: 'none' },
};
}
const m = ms - TW;
if (m < 90) return { dx: -1, lean: -2, a: 0, hdx: -3, rx: -31, body: { nE: [-24, 67], fE: [20, 72], fW: [24, 86] }, hands: { nE: [-24, 67], nW: [-30, 84], nh: 'hang', fy: -5 } };
if (m < 600) {
const roll = m < 320 ? -31 : ibis_rx(-31 + 54 * (1 - Math.pow(1 - Math.min(1, (m - 320) / 240), 2.2)));
const nW = m < 250 ? [-34, 91] : m < 320 ? [-34, 89] : m < 400 ? [-33, 92] : [-34, 91];
const fy = roll < 14 ? -4 : roll < 21 ? -2 : m < 620 && roll === 23 ? (m < 590 ? 1 : 0) : 0;
const hover = fy < 0;
return {
lean: m < 170 ? -1 : 0, a: m < 250 ? -0.08 : m >= 330 && m < 560 ? -0.2 : -0.11, hdx: m < 170 ? -1 : m >= 330 && m < 560 ? 1 : 0, rx: roll,
body: { nE: [-32, 68], fE: hover ? [20, 72] : [20, 73], fW: hover ? [24, 85 + fy] : [24, 89] },
hands: { nE: [-32, 68], nW, nh: 'grip', fy },
};
}
if (m < 700) return { a: -0.11, body: { nE: [-36, 63] }, hands: { nE: [-36, 63], nW: [-31, 78] } };
if (m < 850) return { a: -0.08, body: { nE: [-39, 59] }, hands: { nE: [-39, 59], nW: [-25, 77] } };
if (m < 950) return { a, hands: { nE: [-40, 58], nW: [-24, 83] } };
return null;
}
function ibis_buyPose(ms, a) {
const chest = { body: { nE: [-26, 68] }, hands: { nE: [-26, 68], nW: [-9, 57], nh: 'chest' } };
const mid = { body: { nE: [-33, 64] }, hands: { nE: [-33, 64], nW: [-22, 66] } };
if (ms < 100) return { a: 0.06, hdx: 1, hdy: -1, hands: { nW: [-24, 79] } };
if (ms < 220) return Object.assign({ a: -0.15, hdy: 1 }, mid);
if (ms < 360) return Object.assign({ a: -0.42, hdx: -2, hdy: 3, lean: -1 }, chest);
if (ms < 960) return Object.assign({ a: -0.74, hdx: -4, hdy: ms < 470 ? 7 : 6, lean: -3, eye: ms > 410 && ms < 900 ? 1 : 0 }, chest);
if (ms < 1060) return Object.assign({ a: -0.34, hdx: -2, hdy: 2, lean: -1 }, chest);
if (ms < 1200) return Object.assign({ a: 0.1, hdx: 1, hdy: -1, lean: 1 }, mid);
if (ms < 1300) return { a, hands: { nE: [-40, 58], nW: [-24, 83] } };
return null;
}
function ibis_noPose(ms, a) {
const rx = ibis_key(ms, [[120, 23], [220, 19], [330, 14], [900, 11], [1000, 16], [1080, 21], [1e9, 23]]);
const fx = rx - 23, far = { fE: [20 + Math.round(fx * 0.5), 73], fW: [24 + fx, 89] };
const fh = { fx };
if (ms < 90) return { a: 0.05, hdx: 1, rx, body: far, hands: Object.assign({ nW: [-24, 79] }, fh) };
if (ms < 200) return { a: 0.16, hdx: 2, eye: 2, rx, body: Object.assign({ nE: [-38, 64] }, far), hands: Object.assign({ nE: [-38, 64], nW: [-38, 60] }, fh) };
if (ms < 940) {
const w = ms < 300 ? 0 : ms < 780 ? (Math.floor((ms - 300) / 120) & 1 ? 1 : -1) : ms < 880 ? -0.5 : 0;
return {
a: 0.24, hdx: 2 + (w > 0 ? 1 : 0), eye: 2, rx,
body: Object.assign({ nE: [-36, 66] }, far), hands: Object.assign({ nE: [-36, 66], nW: [-43 + Math.round(w), 46], nh: 'raise', pa: w * 0.4 }, fh),
};
}
if (ms < 1040) return { a: -0.05, hdx: 1, rx, body: Object.assign({ nE: [-38, 60] }, far), hands: Object.assign({ nE: [-38, 60], nW: [-27, 75] }, fh) };
if (ms < 1140) return { a, rx, body: far, hands: Object.assign({ nE: [-40, 58], nW: [-24, 83] }, fh) };
return null;
}
const ibis_doorCache = {};
const ibis_MARKS = {
tall: [['.1', '11', '11', '11', '1.', '1.'], ['.1.', '111', '111', '.1.', '.1.', '111'], ['11.', '.1.', '.11', '..1', '.11', '11.'], ['1.1', '111', '.1.', '.1.', '1.1']],
flat: [['.111.', '1...1', '.111.'], ['1...1', '.111.'], ['11111', '1.1.1'], ['.11..', '1111.', '.1111'], ['1.1.1'], ['111.1'], ['.1...', '1.111', '.1...'], ['1...1', '.1.1.', '..1..']],
thin: [['.11', '1..', '1..', '.11'], ['111', '..1', '.1.', '1..'], ['.1.', '1.1', '.1.'], ['11', '.1', '11', '1.'], ['.1.', '111', '.1.', '.1.']],
};
function ibis_doorSheet(W, H) {
const P = ibis_P, d = new Array(W * H);
const pr = ['#2a1f17', '#43341f', '#5b482d', '#74603d', '#8c784e', '#a38d5e', '#b9a26d', '#ccb67e'];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const lx = (x + 0.5 - W / 2) / (W * 0.62), ly = (y + 0.5 - H * 0.42) / (H * 0.75);
let v = 0.74 - 0.44 * Math.min(1, lx * lx + ly * ly) - 0.16 * Math.max(0, 1 - y / (H * 0.12));
v += 0.07 * (ibis_noise(x * 0.08, y * 0.9, 1, 31) - 0.5) + 0.04 * (ibis_noise(x * 0.9, y * 0.06, 1, 32) - 0.5) + 0.05 * (ibis_hash(x >> 1, y, 33) - 0.5);
d[y * W + x] = ibis_q(Math.max(0, Math.min(1, v)), pr, x, y, 0.35);
}
const at = (x, y) => (x >= 0 && y >= 0 && x < W && y < H) ? d[y * W + x] : null;
const ink = (x, y, c, k) => { const o = at(x, y); if (o) d[y * W + x] = mix(o, c, k); };
for (let x = 37; x < W - 4; x += 74) for (let y = 0; y < H; y++) { ink(x, y, pr[1], 0.35); ink(x + 1, y, pr[7], 0.12); ink(x + 2, y, pr[7], 0.08); }
const C = P.paint, fy = Math.max(6, Math.round(H * 0.06));
for (let x = 4; x < W - 4; x++) { ink(x, fy, C.red, 0.7); ink(x, fy + 9, C.blue, 0.65); ink(x, fy + 10, pr[1], 0.3); }
const lotus = ['r.b.r', 'rbbbr', '.rbr.', '..g..', '.ggg.'], bud = ['.....', '..r..', '.rrr.', '..g..', '.ggg.'];
for (let x0 = 4 + ((W - 8) % 10) / 2 | 0; x0 + 10 <= W - 4; x0 += 10) [lotus, bud].forEach((m, k) => m.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch !== '.') ink(x0 + k * 5 + i, fy + 2 + j, ch === 'r' ? C.red : ch === 'b' ? C.blue : C.green, 0.62);
})));
const top = fy + 15, bot = H - Math.max(22, Math.round(H * 0.13)), cw = 9, n = Math.floor((W - 12) / cw), x0 = Math.floor((W - n * cw) / 2);
const vc = Math.floor(n / 2), vcols = Math.max(2, Math.ceil(Math.max(40, Math.min(84, W * 0.3)) / cw / 2)), vx0 = x0 + (vc - vcols) * cw, vx1 = x0 + (vc + vcols) * cw;
const vs = Math.min((bot - top - 10) / 66, (vx1 - vx0 - 8) / 44), vh = Math.round(vs * 66 + 6), vy0 = top + Math.floor((bot - top - vh) / 2), vy1 = vy0 + vh;
const r = rnd(77);
for (let c = 0; c <= n; c++) for (let y = top - 2; y < bot + 2; y++) { const x = x0 + c * cw; if (x > vx0 && x < vx1 && y > vy0 - 3 && y < vy1 + 3) continue; ink(x, y, pr[0], 0.32); }
for (let x = x0; x <= x0 + n * cw; x++) { ink(x, top - 3, pr[0], 0.45); ink(x, bot + 2, pr[0], 0.45); ink(x, bot + 4, C.red, 0.5); }
const put = (m, x, y, c, k) => m.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') ink(x + i, y + j, c, k); }));
for (let c = 0; c < n; c++) {
const xc = x0 + c * cw + 1, red = r() < 0.28, len = bot - top - (r() < 0.25 ? Math.floor(r() * (bot - top) * 0.5) : 0);
let y = top + 1;
while (y + 6 < top + len) {
if (xc + 8 > vx0 && xc < vx1 && y + 8 > vy0 - 2 && y < vy1 + 2) { y = vy1 + 4; continue; }
const rub = red && y < top + 16, cc = rub ? P.rubric : P.inkMark, k = rub ? 0.78 : 0.55 + r() * 0.2, kind = r();
const pick = a => a[Math.floor(r() * a.length)];
if (kind < 0.3) { const m = pick(ibis_MARKS.tall); put(m, xc + Math.floor((7 - m[0].length) / 2), y, cc, k); y += m.length + 3; }
else if (kind < 0.7) { const m1 = pick(ibis_MARKS.flat), m2 = pick(ibis_MARKS.flat); put(m1, xc + Math.floor((7 - m1[0].length) / 2), y, cc, k); put(m2, xc + Math.floor((7 - m2[0].length) / 2), y + m1.length + 1, cc, k); y += m1.length + m2.length + 4; }
else { const m1 = pick(ibis_MARKS.thin), m2 = pick(ibis_MARKS.thin); put(m1, xc, y, cc, k); put(m2, xc + 4, y, cc, k); y += Math.max(m1.length, m2.length) + 3; }
}
}
for (let x = vx0; x <= vx1; x++) { ink(x, vy0 - 2, pr[0], 0.55); ink(x, vy1 + 2, pr[0], 0.55); ink(x, vy0, C.red, 0.6); ink(x, vy1, C.red, 0.6); }
for (let y = vy0 - 2; y <= vy1 + 2; y++) { ink(vx0, y, pr[0], 0.55); ink(vx1, y, pr[0], 0.55); if (y >= vy0 && y <= vy1) { ink(vx0 + 2, y, C.red, 0.6); ink(vx1 - 2, y, C.red, 0.6); } }
ibis_doorVignette(d, W, H, (vx0 + vx1) / 2 + vs, vy1 - 3, vs, ink);
return d;
}
function ibis_doorVignette(d, W, H, cx, by, s, ink) {
const P = ibis_P, M = Layer(W, H);
const B = (x, y) => [cx + x * s, by + y * s];
M.rect(Math.round(cx - 13 * s), Math.round(by - 4 * s), Math.round(26 * s), Math.max(2, Math.round(4 * s)), '#000001');
for (const lx of [-1, 4]) M.line(...B(lx, -19), ...B(lx + 0.5, -4.5), '#000001', Math.max(1, Math.round(s)));
M.ell(...B(3, -24), 12 * s, 6.8 * s, '#000002');
M.poly([B(9, -29), B(19, -24), B(20, -17), B(15, -19), B(10, -20)], '#000001');
M.poly(ibis_tube(B(-6, -28), B(-12, -36), B(-6, -44), 3.6 * s, 2.6 * s, 14), '#000001');
M.ell(...B(-6, -45), 3 * s, 2.6 * s, '#000001');
M.poly(ibis_tube(B(-8, -45.5), B(-18, -46), B(-21, -34), 2.2 * s, 0.7 * s, 16, 0.8), '#000001');
M.ell(...B(-1, -55), 4 * s, 4 * s, '#000003');
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const m = M.g(x, y); if (!m) continue;
const edge = !M.g(x - 1, y) || !M.g(x + 1, y) || !M.g(x, y - 1) || !M.g(x, y + 1);
if (m === '#000001') ink(x, y, '#18100c', 0.86);
else if (m === '#000002') ink(x, y, edge ? '#18100c' : '#efe6cf', edge ? 0.86 : 0.78);
else ink(x, y, edge ? '#6a2c18' : (x + y) % 5 === 0 ? '#c27a2e' : '#b0682a', 0.8);
}
const w0 = B(-4, -25), w1 = B(10, -21);
for (let i = 0; i <= 12; i++) { const t = i / 12; ink(Math.round(w0[0] + (w1[0] - w0[0]) * t), Math.round(w0[1] + (w1[1] - w0[1]) * t - Math.sin(t * Math.PI) * 3 * s), '#18100c', 0.7); }
const e = B(-6.5, -45.6); ink(Math.round(e[0]), Math.round(e[1]), '#efe6cf', 0.9);
}
function ibis_doorRoll(W, h) {
const P = ibis_P, d = new Array(W * h);
const pr = ['#1e140e', '#3a2a1a', '#5e4a2c', '#86704a', '#ab925e', '#cdb47c', '#e6d3a0'];
for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
const n = (y + 0.5) / h * 2 - 1, lit = Math.sqrt(Math.max(0, 1 - n * n)) * 0.8 - n * 0.35;
let v = 0.16 + 0.66 * Math.max(0, lit);
if (y === 0) v = 0.3;
if (((x * 2 + y * 7) % 23) === 0 && y > 0 && y < h - 1) v -= 0.09;
v += 0.04 * (ibis_hash(x >> 2, y, 41) - 0.5);
d[y * W + x] = ibis_q(Math.max(0, Math.min(1, v)), pr, x, y, 0.3);
}
const capW = Math.max(5, Math.round(h * 0.55));
for (const side of [0, 1]) for (let y = 0; y < h; y++) for (let i = 0; i < capW; i++) {
const x = side ? W - 1 - i : i, n = (y + 0.5) / h * 2 - 1;
let c = P.gold[n < -0.55 ? 3 : n < 0.05 ? 2 : n < 0.6 ? 1 : 0];
if (i === capW - 1 || y === h - 1) c = P.ink;
else if (i === capW - 2) c = n < -0.2 ? P.gold[3] : P.gold[1];
else if (Math.abs(n) < 0.4 && i > 0 && i < capW - 3) c = n < -0.1 ? P.lapis[3] : n < 0.2 ? P.lapis[2] : P.lapis[1];
d[y * W + x] = c;
}
const cx = Math.floor(W / 2);
for (let y = 0; y < h; y++) for (const ox of [-6, -5, 5, 6]) d[y * W + cx + ox] = ((y + ox) & 1) ? P.wax[1] : P.wax[2];
const sr = Math.max(4, h * 0.46), sy = h / 2;
for (let y = 0; y < h; y++) for (let x = Math.floor(cx - sr - 1); x <= cx + sr + 1; x++) {
const dx = x + 0.5 - (cx + 0.5), dy = y + 0.5 - sy, r = Math.hypot(dx, dy);
if (r > sr + 0.5) continue;
let c = r > sr - 0.6 ? P.wax[0] : (dx + dy < -sr * 0.45 ? P.wax[3] : dx + dy < sr * 0.45 ? P.wax[2] : P.wax[1]);
if (Math.abs(r - sr * 0.66) < 0.45) c = dx + dy < 0 ? P.wax[0] : P.wax[3];
d[y * W + x] = c;
}
const k = sr * 0.42;
for (let i = 0; i <= 8; i++) { const t = i / 8, x = Math.round(cx + k - t * 2 * k), y = Math.round(sy - k * 0.4 + t * t * k * 1.2); if (y >= 0 && y < h) d[y * W + x] = P.wax[0]; }
return d;
}
const ibis_TAIL = ['r.r', 'r.r', '.r.r', '.r.r', 'r..r', 'rr.rr', 'RR.RR', 'rr.rr'];
function door_ibis(W, H, p) {
const L = Layer(W, H);
if (p >= 1) return L;
const P = ibis_P, h0 = Math.max(10, Math.min(20, Math.round(H * 0.08)));
const key = W + 'x' + H;
let C = ibis_doorCache[key];
if (!C) { C = ibis_doorCache[key] = { sheet: ibis_doorSheet(W, H), roll: {} }; for (let h = h0; h <= Math.round(h0 * 1.4); h++) C.roll[h] = ibis_doorRoll(W, h); }
const q = Math.max(0, Math.min(1, p)), h = Math.round(h0 * (1 + 0.4 * q));   // it gets fatter as it winds up
const roll = C.roll[h] || (C.roll[h] = ibis_doorRoll(W, h)), tl = ibis_TAIL.length;
const y0 = Math.round((H - h) * (1 - q) - (h + tl + 2) * q);
const d = L.d, sh = C.sheet;
for (let y = 0; y < Math.min(H, y0); y++) for (let x = 0; x < W; x++) d[y * W + x] = sh[y * W + x];
if (y0 - 1 >= 0 && y0 - 1 < H) for (let x = 0; x < W; x++) d[(y0 - 1) * W + x] = mix(d[(y0 - 1) * W + x], '#1a1210', 0.5);
for (let j = 0; j < h; j++) { const y = y0 + j; if (y < 0 || y >= H) continue; for (let x = 0; x < W; x++) d[y * W + x] = roll[j * W + x]; }
for (let j = 0; j < 3; j++) {
const y = y0 + h + j; if (y < 0 || y >= H) continue;
for (let x = 0; x < W; x++) if (j === 0 ? true : j === 1 ? dith(x, y) : dith4(x, y)) d[y * W + x] = j === 0 ? P.ink : '#160f14';
}
const cx = Math.floor(W / 2), sw = q > 0.02 && q < 0.98 ? 1 : 0;
ibis_TAIL.forEach((row, j) => [...row].forEach((ch, i) => {
const y = y0 + h + j, x = cx - 2 + i + (j > 3 ? sw : 0);
if (ch === '.' || y < 0 || y >= H) return;
d[y * W + x] = ch === 'R' ? P.wax[2] : (j + i) & 1 ? P.wax[1] : P.wax[0];
}));
return L;
}
let ibis_kitMemo = null;
function kit_ibis() {
if (ibis_kitMemo) return ibis_kitMemo;
const P = ibis_P, LM = P.lime;
const q = (v, ramp, x, y, d) => ibis_q(Math.max(0, Math.min(1, v)), ramp, x, y, d || 0);
const piece = (w, h, f) => { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) L.p(x, y, f(x, y)); return L; };
const nz = (x, y, s) => ibis_hash(x, y, s) - 0.5;
const wall = piece(48, 48, (x, y) => {
const cr = Math.floor(y / 12), yy = y % 12, off = (cr & 1) ? 12 : 0, bx = Math.floor(((x + off) % 48) / 24), xx = (x + off) % 24;
const bk = ibis_hash(bx, cr, 51);
if (yy === 0 || xx === 0) return LM[0];
let v = 0.2 + bk * 0.07 - yy * 0.006 + 0.035 * nz(x, y, 52) + 0.03 * (ibis_hash(x >> 2, y >> 2, 53) - 0.5);
if (yy === 1) v += 0.06; if (xx === 1) v += 0.025; if (yy === 11) v -= 0.05; if (xx === 23) v -= 0.03;
if ((((x + off) * 3 + y * 2) % 17) === 0 && yy > 2 && yy < 10 && bk > 0.4) v -= 0.06;
return q(v, LM, x, y, 0.3);
});
const C = P.paint;
const lotus = ['r.b.r', 'rbbbr', '.rbr.', '..g..', '.ggg.'], bud = ['.....', '..r..', '.rrr.', '..g..', '.ggg.'];
const trim = piece(40, 10, (x, y) => {
let c = q(0.34 + 0.04 * nz(x, y, 54) + (y === 2 ? 0.05 : 0), P.plaster, x, y, 0.3);
if (y === 0) return P.plaster[0];
if (y === 9) return P.plaster[0];
if (y === 1) return mix(c, C.red, 0.62);
if (y === 8) return mix(c, C.blue, 0.6);
const m = (x % 10) < 5 ? lotus : bud, ch = m[y - 3] ? m[y - 3][x % 5] : '.';
if (ch && ch !== '.') c = mix(c, ch === 'r' ? C.red : ch === 'b' ? C.blue : C.green, 0.55);
return c;
});
const wave = (u, v) => {
if (v >= 7) return true;
if (u < 7 && v >= 6 - 4 * Math.pow(u / 7, 1.6)) return true;
if (u >= 7 && u < 10.5 && v >= 5.5) return true;
const r = Math.hypot(u + 0.5 - 8.6, v + 0.5 - 3.4);
return r > 1.05 && r < 2.5;
};
const shelf = piece(36, 13, (x, y) => {
const n = 0.03 * nz(x, y, 55);
if (y === 0) return q(0.86 + n, LM, x, y);
if (y === 1) return q(0.66 + n, LM, x, y, 0.3);
if (y === 2) return q(0.56 + n, LM, x, y, 0.3);
if (y === 3) return q(0.2, LM, x, y);
if (y === 12) return LM[0];
if (y === 11) return q(0.2, LM, x, y);
const vv = y - 4, u = x % 12, base = 0.36 + n;
let v;
if (vv >= 0 && vv < 7) {
const R = wave(u, vv + 1), up = wave(u, vv), dn = wave(u, vv + 2);
v = R ? base + (!up ? 0.16 : !dn ? -0.1 : 0.04) : base - (up ? 0.12 : 0.05);
} else v = base;
return q(v, LM, x, y, 0.2);
});
const niche = on => piece(28, 28, (x, y) => {
const e = Math.min(x, y, 27 - x, 27 - y), tl = x + y < 27 ? (y <= x ? y === e : x === e) : false;
const n = 0.025 * nz(x, y, 68), G = P.gold;
switch (e) {
case 0: return P.ink;
case 1: return on ? G[tl ? 3 : 1] : q((tl ? 0.66 : 0.24) + n, LM, x, y);
case 2: return on ? G[tl ? 2 : 1] : q((tl ? 0.46 : 0.36) + n, LM, x, y);
case 3: return on ? (tl ? G[0] : G[2]) : q((tl ? 0.14 : 0.5) + n, LM, x, y);
case 4: return on ? P.lapis[tl ? 2 : 1] : q((tl ? 0.4 : 0.32) + n, LM, x, y);
case 5: return q((tl ? 0.1 : 0.44) + n, LM, x, y);
case 6: return on ? mix(LM[3], G[1], 0.45) : q((tl ? 0.32 : 0.26) + n, LM, x, y);
case 7: return q((tl ? 0.04 : 0.36) + n, LM, x, y);
case 8: return q((tl ? 0.02 : 0.2) + n, LM, x, y);
}
const g2 = ibis_hash(x, y, 56);
return on ? (g2 > 0.93 ? P.plaster[2] : P.plaster[1]) : (g2 > 0.93 ? LM[1] : LM[0]);
});
const slot = niche(false), slotOn = niche(true);
const tag = piece(14, 12, (x, y) => {
if ((x === 0 && (y < 2 || y > 9 || y === 5)) || (x === 13 && (y < 1 || y > 10 || y === 4 || y === 8))) return null;
let v = 0.72 + 0.07 * (ibis_hash(0, y, 57) - 0.5) + 0.04 * nz(x, y, 58);
if (y === 0) v += 0.1; if (y === 11) v = 0.2; if (y === 10) v -= 0.18; if (x === 0 || x === 13) v -= 0.22;
let c = q(v, P.pap, x, y, 0.3);
const sx = x - 2, sy = y - 5.5, r = Math.hypot(sx + 0.5, sy);
if (x <= 3 && r < 2.1) c = r > 1.5 ? P.wax[0] : (sx + sy < -0.5 ? P.wax[3] : P.wax[2]);
return c;
});
const cedar = ['#160c0c', '#24130f', '#341c13', '#4a2a19', '#623a21', '#7c4c2a'];
const caseL = piece(48, 48, (x, y) => {
const e = Math.min(x, y, 47 - x, 47 - y), topLeft = x + y < 47 ? (y <= x ? y === e : x === e) : false;
const along = (x === e || 47 - x === e) ? y : x;   // position along this side of the frame
const corner = Math.max(Math.min(x, 47 - x), Math.min(y, 47 - y)) < 7;
if (e === 0) return P.ink;
if (e <= 2) return P.gold[topLeft ? (e === 1 ? 3 : 2) : (e === 1 ? 1 : 0)];
if (corner && e <= 6) {
const cx = x < 24 ? 4.5 : 42.5, cy = y < 24 ? 4.5 : 42.5, r = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
return r < 1.2 ? P.carn : r < 2.2 ? P.lapis[2] : r < 3 ? P.gold[2] : P.gold[0];
}
if (e === 3 || e === 6) return cedar[e === 3 ? 1 : 0];
if (e <= 5) {
const k = along % 5;
return k === 0 ? P.gold[topLeft ? 3 : 2] : (e === 4 ? P.lapis[topLeft ? 3 : 2] : P.lapis[topLeft ? 2 : 1]);
}
if (e === 7) return P.gold[topLeft ? 2 : 1];
if (e === 8) return cedar[0];
let v = 0.22 + 0.08 * (ibis_hash(x, 0, 59) - 0.5) + 0.03 * nz(x, y, 67);
return q(v, cedar, x, y, 0.3);
});
const panel = piece(48, 48, (x, y) => {
const side = Math.min(x, 47 - x), bot = 47 - y;
if (y === 0 || side === 0 || bot === 0) return P.ink;
const lft = x < 24;
if (y <= 10) {
if (y === 1) return q(0.86, LM, x, y);
if (y <= 6) { const f = x % 4; return q(0.4 + (y - 2) * 0.05 + (f === 0 ? -0.12 : f === 1 ? 0.1 : 0), LM, x, y); }
if (y === 7) return q(0.18, LM, x, y);
if (y <= 9) { const b = ((x + y) % 4) === 0; return q((y === 8 ? 0.66 : 0.44) - (b ? 0.18 : 0), LM, x, y); }
return q(0.2, LM, x, y);
}
if (side <= 6 || bot <= 6) {
const e = Math.min(side, bot);
let v = 0.42 + 0.04 * nz(x, y, 60);
if (e === 1) v += lft ? 0.18 : -0.1; if (e === 6) v -= 0.16; if (e === 5) v += (lft && side === 5) ? 0.08 : 0;
if (bot === 1) v = 0.2;
return q(v, LM, x, y, 0.25);
}
const bs = ['#0e0c10', '#16131a', '#1f1b24', '#2a2530'];
let v = 0.36 + 0.12 * nz(x, y, 61) - (y < 14 ? (14 - y) * 0.05 : 0) - (side === 7 ? 0.15 : 0);
if (ibis_hash(x, y, 62) > 0.97) v += 0.35;
return q(v, bs, x, y, 0.2);
});
const tabOf = on => piece(24, 17, (x, y) => {
const side = Math.min(x, 23 - x);
if ((y === 0 && side < 2) || (y === 1 && side < 1)) return null;
if (y === 0 || side === 0 || (y === 1 && side === 1)) return P.ink;
if (on) {
if (y <= 2) return y === 1 ? P.wax[2] : P.wax[1];
let v = 0.74 + 0.06 * (ibis_hash(0, y, 63) - 0.5) + 0.03 * nz(x, y, 64) - (y >= 15 ? 0.12 : 0);
if (side === 1) v -= 0.12;
return q(v, P.pap, x, y, 0.3);
}
let v = 0.3 + 0.03 * nz(x, y, 65) - y * 0.006;
if (y === 1) v += 0.3; if (y === 2) v += 0.12; if (side === 1) v += x < 12 ? 0.12 : -0.08;
return q(v, LM, x, y, 0.3);
});
const tab = tabOf(false), tabOn = tabOf(true);
const fa = ['#10233c', '#173455', '#1f4870', '#2a5c88', '#3a76a4', '#5c98c2', '#9cc6e0'];
const btn = piece(24, 18, (x, y) => {
const side = Math.min(x, 23 - x);
if ((y === 0 || y === 17) && side === 0) return null;
if (y === 0 || side === 0 || y === 17) return P.ink;
if (y >= 15) return y === 16 ? fa[0] : fa[1];       // the tile's side: it stands up off the board
if (y === 1 || side === 1 || y === 14) return P.gold[y === 1 ? 3 : y === 14 ? 1 : x < 12 ? 2 : 1];
let v = 0.42 + 0.03 * nz(x, y, 66) - (y - 2) * 0.012;
if (y === 2) v += 0.22; if (y === 3) v += 0.08; if (y === 13) v -= 0.1;
if (y <= 4 && side >= 2 && side <= 4 && x < 12) v += 0.25;    // the glaze's sheen
return q(v, fa, x, y, 0.3);
});
ibis_kitMemo = {
wall: { L: wall, cut: 0 }, trim: { L: trim, cut: 0 }, shelf: { L: shelf, cut: 0 },
slot: { L: slot, cut: 9 }, slotOn: { L: slotOn, cut: 9 }, tag: { L: tag, cut: 4 },
case: { L: caseL, cut: 14 }, panel: { L: panel, cut: [14, 10, 10, 10] },
tab: { L: tab, cut: 6 }, tabOn: { L: tabOn, cut: 6 }, btn: { L: btn, cut: [6, 6, 6, 6] },
col: { text: '#e8dcc0', dim: '#a8977c', title: '#e8c972', price: '#231c2c', tab: '#cbb894', tabOn: '#231c2c', btn: '#f2e8d0', accent: '#d9566e' },
};
return ibis_kitMemo;
}
const home_ibis_RIM = '#4a4258';
const home_ibis_Math = Math;
const home_ibis_c = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const home_ibis_qv = (() => {
const BAY = [0, 0.5, 0.75, 0.25], rd = Math.round;
return (v, ramp, x, y, d) => {
const n = ramp.length - 1;
let f = (v < 0 ? 0 : v > 1 ? 1 : v) * n;
if (d) f += (BAY[((y & 1) << 1) | (x & 1)] - 0.375) * d;
const i = rd(f);
return ramp[i < 0 ? 0 : i > n ? n : i];
};
})();
const home_ibis_mx = (() => {
const M = new Map(), rd = Math.round;
return (a, b, t) => {
const q = rd(t * 48);
if (q <= 0) return a;
if (q >= 48) return b;
let A = M.get(a); if (!A) M.set(a, A = new Map());
let R = A.get(b); if (!R) A.set(b, R = new Array(49));
return R[q] || (R[q] = mix(a, b, q / 48));
};
})();
const home_ibis_hash = (() => {
const im = Math.imul;
return (x, y, s) => {
let h = im(x | 0, 374761393) ^ im(y | 0, 668265263) ^ im(s | 0, 1274126177);
h = im(h ^ (h >>> 13), 1274126177);
return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
})();
const home_ibis_NZ = {};
function home_ibis_noise(seed) {
const Math = home_ibis_Math;
if (home_ibis_NZ[seed]) return home_ibis_NZ[seed];
const T = new Float32Array(256 * 64), fl = Math.floor;
for (let j = 0; j < 64; j++) for (let i = 0; i < 256; i++) T[j * 256 + i] = home_ibis_hash(i, j, seed);
return (home_ibis_NZ[seed] = (x, y, sc) => {
const fx = x / sc, fy = y / sc, ix = fl(fx), iy = fl(fy), u = fx - ix, v = fy - iy;
const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
const i0 = ix & 255, i1 = (ix + 1) & 255, j0 = (iy & 63) * 256, j1 = ((iy + 1) & 63) * 256;
const a = T[j0 + i0], b = T[j0 + i1], c = T[j1 + i0], d = T[j1 + i1];
return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv;
});
}
function home_ibis(W, H, where) {
const Math = home_ibis_Math;
return where === 'game' ? home_ibis_game(W, H) : home_ibis_menu(W, H);
}
function home_ibis_water(d, W, ya, yb, xa, xb, t, P, m, amp, va, vb, sp, ca, cb) {
const Math = home_ibis_Math;
const qv = home_ibis_qv, fl = Math.floor, lo = ca === undefined ? 1e9 : ca, hi = cb === undefined ? -1 : cb, BAY = [0, 0.5, 0.75, 0.25];
for (let y = ya; y < yb; y++) {
const k = (y - ya) / Math.max(1, yb - ya), per = 7 + fl(k * 13), len = 1 + fl(k * 4);
const dir = (y & 1) ? 1 : -1, off = fl(t / ((420 - k * 140) * sp)) * dir + y * 5;
const v = va + (vb - va) * k, c0 = qv(v, P.water, 0, 0), c1 = qv(v + 0.24 * amp, P.water, 0, 0), c2 = qv(v - 0.12 * amp, P.water, 0, 0);
const nr = P.water.length - 1, f = home_ibis_c(v) * nr, fr = f - fl(f), seam = Math.abs(fr - 0.5) < 0.19, cA = P.water[fl(f)], cB = P.water[Math.min(nr, fl(f) + 1)];
const c1c = qv(v + 0.1 * amp, P.water, 0, 0), c2c = qv(v - 0.05 * amp, P.water, 0, 0), row = y * W;
for (let x = xa; x < xb; x++) {
if (m && !m[row + x]) continue;
const q = x + off, mm = ((q % per) + per) % per, ce = (x - lo < hi - x ? x - lo : hi - x) / 14, calm = ce > 0 && (ce >= 1 || ce > BAY[((y & 1) << 1) | (x & 1)] + 0.12);
d[row + x] = (mm < len && ((((fl(q / per) * 7 + y * 3) % 5) + 5) % 5) < 3) ? (calm ? c1c : c1) : mm === len + 2 ? (calm ? c2c : c2) : seam ? (fr + (BAY[((y & 1) << 1) | (x & 1)] - 0.375) * 0.5 >= 0.5 ? cB : cA) : c0;
}
}
}
function home_ibis_pharos(L, px, by, s, P, ml) {
const Math = home_ibis_Math;
const sh = P.shore, lit = P.shore2, dk = '#070a14', R = ml < 0;
L.poly([[px - 15 * s, by + 0.5], [px - 9 * s, by - 2.5 * s], [px + 8 * s, by - 3 * s], [px + 16 * s, by + 0.5]], sh);
for (let x = Math.round(px + (R ? -8 : -2) * s); x < px + (R ? 2 : 9) * s; x++) L.p(x, Math.round(by - 3 * s), lit);
const face = (y, hw) => { const a = R ? Math.round(px - hw) : Math.round(px + hw * 0.35), b = R ? Math.round(px - hw * 0.35) : Math.round(px + hw) - 1; for (let x = a; x <= b; x++) L.p(x, y, lit); L.p(R ? b + 1 : a - 1, y, dk); };
const b1 = Math.round(by - 3 * s), h1 = Math.round(21 * s), wb = 6.5 * s, wt = 5.2 * s;
L.poly([[px - wb, b1], [px + wb, b1], [px + wt, b1 - h1], [px - wt, b1 - h1]], sh);
for (let y = b1 - h1; y < b1; y++) face(y, wb + (wt - wb) * (b1 - y) / h1);
const t1 = b1 - h1;
L.rect(Math.round(px - wt - 1), t1 - 1, Math.round(2 * wt + 2), 1, lit).rect(Math.round(px - wt - 1), t1, Math.round(2 * wt + 2), 1, sh);
for (const [dy, c] of [[0.3, dk], [0.52, P.town], [0.74, dk]]) L.p(Math.round(px - (R ? -1 : 1)), Math.round(b1 - h1 * dy), c);
const h2 = Math.round(9 * s), w2 = Math.max(2, Math.round(3.4 * s)), t2 = t1 - 1 - h2;
L.rect(px - w2, t2, 2 * w2, h2, sh);
for (let y = t2; y < t2 + h2; y++) face(y, w2);
L.rect(px - w2 - 1, t2 - 1, 2 * w2 + 2, 1, lit);
L.p(px - (R ? -1 : 1), t2 + Math.round(h2 * 0.5), P.town);
const h3 = Math.max(3, Math.round(5 * s)), w3 = Math.max(1, Math.round(1.8 * s)), t3 = t2 - 1 - h3;
L.rect(px - w3, t3, 2 * w3, h3, sh).rect(R ? px - w3 : px, t3, w3, h3, lit);
L.rect(px - w3 - 1, t3 - 1, 2 * w3 + 2, 1, lit);
L.rect(px - 1, t3 - 4, 1, 3, sh);
return [px, t3 - 2];
}
function home_ibis_ship(L, SX, SY, s, P, YY, top, xEnd, mr) {
const Math = home_ibis_Math;
const hh = Math.max(4, Math.round(10 * s)), rim = home_ibis_RIM;
const deck = x => Math.round(SY - hh - Math.max(0, SX + 22 * s - x) * 0.22);
const x0 = Math.max(0, Math.floor(SX - 14 * s)), tw = Math.min(L.w, xEnd) - x0;
const T = Layer(tw, L.h), X = x => x - x0;
for (let x = SX; x < xEnd; x++) {
const yd = deck(x), yb = x < SX + 8 * s ? Math.round(SY - (SX + 8 * s - x) * 1.0) : SY, wl = Math.round(hh * 0.45);
for (let y = yd; y <= yb; y++) {
const j = y - yd;
let c = y >= SY - 1 ? P.hull[0] : P.hull[1];
if (j === 0) c = P.hull[3]; else if (j === 1) c = P.hull[2]; else if (j === wl) c = P.hull[2]; else if (j === wl + 1) c = P.hull[0];
T.p(X(x), y, c);
}
if ((x - SX) % Math.max(3, Math.round(5 * s)) === 0 && x > SX + 12 * s) T.p(X(x), yd + Math.round(hh * 0.25), P.hull[0]);
}
const yd0 = deck(SX);
const a = [X(SX) + 2 * s, yd0 + 1], b = [X(SX) - 10 * s, yd0 - 9 * s], c = [X(SX) - 1 * s, yd0 - 17 * s];
T.poly(ibis_tube(a, b, c, Math.max(2, 3.4 * s), Math.max(1.2, 1.7 * s), 24, 1), P.hull[1]);
const hd = [[c[0], c[1]], [c[0] + 2 * s, c[1] - 0.7 * s], [c[0] + 3.8 * s, c[1] + 0.8 * s], [c[0] + 3.5 * s, c[1] + 2.6 * s]];
for (let i = 0; i + 1 < hd.length; i++) T.line(hd[i][0], hd[i][1], hd[i + 1][0], hd[i + 1][1], P.hull[1], s > 0.9 ? 2 : 1);
const cb0 = Math.round(SX + 17 * s), cb1 = Math.round(SX + 29 * s), chh = Math.max(3, Math.round(6 * s));
for (let x = cb0; x < cb1; x++) {
const yd = deck(x), e = Math.min(x - cb0, cb1 - 1 - x);
for (let y = yd - chh + (e === 0 ? 1 : 0); y < yd; y++) T.p(X(x), y, y === yd - chh + (e === 0 ? 1 : 0) ? P.hull[3] : P.hull[1]);
}
const wx = Math.round((cb0 + cb1) / 2), wy = deck(wx) - Math.round(chh * 0.6);
T.p(X(wx), wy, P.fire[0]).p(X(wx) + 1, wy, P.fire[1]);
if (s > 1.2) T.p(X(wx), wy + 1, P.fire[0]).p(X(wx) + 1, wy + 1, P.fire[0]);
for (let x = Math.round(SX + 1 * s); x < xEnd; x++) { const yd = deck(x); T.p(X(x), yd - 2, rim); if ((x - SX) % 4 === 0) T.p(X(x), yd - 1, P.hull[2]); }
const add = [];
for (let y = Math.max(0, Math.floor(c[1] - 4)); y <= yd0; y++) for (let x = 0; x < X(SX) + 6 * s && x < tw; x++) {
if (!T.g(x, y)) continue;
if (!T.g(x + mr, y) || !T.g(x, y - 1)) add.push([x, y]);
}
for (const [x, y] of add) T.p(x, y, mix(P.hull[3], rim, 0.6));
const MXs = X(Math.round(SX + 36 * s)), mw = s > 0.8 ? 2 : 1;
for (let y = top; y < deck(MXs + x0); y++) { T.p(MXs, y, P.hull[1]); if (mw === 2) T.p(MXs + mr, y, P.hull[3]); }
const yh = Math.round(26 * s);
for (let x = MXs - yh; x <= MXs + yh; x++) {
const e = Math.abs(x - MXs) / yh, dy = Math.round(e * e * 1.5);
T.p(x, YY + dy, P.hull[2]);
if (e < 0.95) { T.p(x, YY + 1 + dy, P.sail[2]); T.p(x, YY + 2 + dy, ((x + x0) % 3) ? P.sail[1] : P.sail[0]); }
if (e < 0.8 && s > 0.7 && ((x + x0) % 4)) T.p(x, YY + 3 + dy, P.sail[0]);
}
const rope = (ax, ay, bx, by) => T.line(ax, ay, bx, by, P.rope);
rope(MXs - yh, YY + 1, MXs, YY - Math.round(12 * s)); rope(MXs + yh, YY + 1, MXs, YY - Math.round(12 * s));
rope(MXs, YY + 4, Math.round(c[0] + 1), Math.round(c[1]));
const lx = Math.round(SX + 12 * s), ly = deck(lx) - Math.max(5, Math.round(8 * s));
T.rect(X(lx), ly + 3, 1, deck(lx) - ly - 3, P.hull[2]);
L.put(T, x0, 0);
return [lx, ly];
}
const home_ibis_BIRD = [
['....##.....', '.....##....', '##########.', '..........#'],
['...........', '...........', '##########.', '....##....#', '...##......'],
['...........', '...........', '##########.', '...####...#'],
];
function home_ibis_birds(out, t, period, x0, x1, y0, span, col, ok) {
const Math = home_ibis_Math;
const ph = (t + period * 0.75) % period, dur = period * 0.6;
if (ph > dur) return;
const k = ph / dur;
for (let i = 0; i < 4; i++) {
const bx = Math.round(x0 - 50 + (x1 - x0 + 100) * k - i * 9 - (i & 1) * 3), by = Math.round(y0 + i * 3 + span * k * 0.25 + Math.sin(t / 900 + i) * 0.8);
const fr = Math.floor(t / 240 + i * 1.7) % 4, F = home_ibis_BIRD[fr === 2 ? 2 : fr === 0 ? 0 : 1];
for (let j = 0; j < F.length; j++) { const row = F[j]; for (let q = 0; q < row.length; q++) if (row[q] === '#') { const x = bx + q, y = by + j; if (ok(x, y)) out.p(x, y, col); } }
}
}
function home_ibis_mg(W, H) {
const Math = home_ibis_Math;
const cx = W / 2, asp = W / H;
const ow = Math.round(W * (0.22 + 0.08 * home_ibis_c(asp - 0.8)));
const ox0 = Math.round(cx - ow), ox1 = W - ox0;
const fy = Math.round(H * 0.835), hz = Math.round(H * 0.6);
const wy = Math.round(hz + (fy - hz) / 1.16);
const oy0 = Math.round(H * 0.25);
const R = Math.round(Math.max(7, Math.min(17, W * 0.065, H * 0.06)));
const AR = Math.max(5, Math.round(H * 0.03));
const jw = Math.max(6, Math.round(Math.min(W, H) * 0.045));
const ccx = Math.round(R * 0.45), colIn = ccx + Math.round(R * 0.95);
const LX = Math.round(colIn + (ox0 - jw - colIn) * 0.22), LY = Math.round(H * 0.44);
const LR = Math.max(26, Math.min(56, H * 0.19));
const F0 = AR + Math.max(4, Math.round(H * 0.035));
const N0 = F0 + 14, N1 = fy - Math.max(14, Math.round(H * 0.1));
const G = { W, H, cx, ow, ox0, ox1, fy, hz, wy, oy0, R, AR, jw, ccx, colIn, LX, LY, LR, F0, N0, N1 };
const ex = Math.exp, sq = Math.sqrt, LXb = W - LX, hc = H * 0.26;
const lf = (x, y) => {
const ax = x + 0.5 - LX, bx = x + 0.5 - LXb, dy = y + 0.5 - LY, ay = dy * (dy < 0 ? 1.3 : 0.85);
const k = ex(-sq(ax * ax + ay * ay) / LR) + ex(-sq(bx * bx + ay * ay) / LR);
const c = (y - AR) / hc, ceil = 0.3 + 0.7 * (c < 0 ? 0 : c > 1 ? 1 : c);
return (0.08 + 0.92 * k * (dy < 0 ? 0.82 : 1)) * ceil;
};
const gw = (W >> 1) + 2, gh = (H >> 1) + 2, LG = new Float32Array(gw * gh), fl = Math.floor;
for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) LG[j * gw + i] = lf(i * 2, j * 2);
G.lt = (x, y) => {
const fx = (x < 0 ? 0 : x > W ? W : x) / 2, fy = (y < 0 ? 0 : y > H ? H : y) / 2, i = fl(fx), j = fl(fy), u = fx - i, v = fy - j, o = j * gw + i;
const a = LG[o], b = LG[o + 1], c = LG[o + gw], d = LG[o + gw + 1];
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
return G;
}
function home_ibis_mview(V, G, P) {
const Math = home_ibis_Math;
const { W, H, ox0, ox1, oy0, hz, wy, fy } = G, u = H / 270, ww = ox1 - ox0, qv = home_ibis_qv, mx = home_ibis_mx, nz = home_ibis_noise(21);
for (let y = oy0; y < hz; y++) {
const k = (y - oy0) / (hz - oy0), v = Math.min(1, 0.04 + k * 0.96);
for (let x = ox0; x < ox1; x++) V.d[y * W + x] = qv(v, P.sky, x, y, 0.5);
}
const MX = Math.round(ox0 + ww * 0.58), MY = Math.round(oy0 + (hz - oy0) * 0.2), mr = Math.max(2.6, 4.2 * u);
const rc = rnd(17);
for (let i = 0; i < 4; i++) {
const cy = Math.round(MY - 4 * u + rc() * (hz - MY) * 0.75), cl = Math.round((24 + rc() * 60) * u), c0 = Math.round(MX - cl * (0.15 + rc() * 0.85));
for (let j = 0; j < 2; j++) for (let x = c0 + j * 4; x < c0 + cl - j * 7; x++) {
if (x < ox0 || x >= ox1) continue;
const y = cy + j, cur = V.g(x, y), near = Math.exp(-Math.abs(x - MX) / (36 * u));
if (cur && (j === 0 || dith(x, y))) V.p(x, y, mix(cur, P.moon[0], 0.1 + 0.2 * near));
}
}
glow(V, MX, MY, [[mr * 5, P.moon[0], 0.14], [mr * 2.6, P.moon[0], 0.18]]);
V.ell(MX, MY, mr, mr, P.moon[2]).ell(MX - mr * 0.5, MY - mr * 0.3, mr * 0.88, mr * 0.88, mix(P.sky[1], P.moon[0], 0.3));
V.p(MX + Math.round(mr * 0.4), MY - Math.round(mr * 0.5), P.moon[1]).p(MX + Math.round(mr * 0.6), MY + Math.round(mr * 0.3), P.moon[1]);
const rs = rnd(5), stars = [];
const ns = Math.round(ww * (hz - oy0) / 110);
for (let i = 0; i < ns; i++) {
const x = ox0 + Math.floor(rs() * ww), y = oy0 + 2 + Math.floor(Math.pow(rs(), 1.5) * (hz - oy0 - 12)), br = rs() < 0.22;
if (Math.hypot(x - MX, y - MY) < mr * 5) continue;
V.p(x, y, br ? '#8a96b8' : '#3c4868');
if (i % 5 === 0) stars.push([x, y, br]);
}
home_ibis_water(V.d, W, hz, wy, ox0, ox1, 0, P, null, 1, 0.64, 0.14, 1);
const snap = V.d.slice();
const rt = rnd(9), lights = [];
for (let x = ox0; x < ox1;) {
const w = 3 + Math.floor(rt() * 9), h = 1 + Math.floor(rt() * 4.5 * u + rt() * 1.5);
for (let i = 0; i < w && x + i < ox1; i++) for (let y = hz - h; y < hz; y++) V.p(x + i, y, P.shore);
if (h >= 3) { for (let i = 0; i < w - 1 && x + i + 1 < ox1; i++) V.p(x + i + 1, hz - h, P.shore2); }
if (h >= 3 && rt() < 0.45) V.p(x + 1 + Math.floor(rt() * Math.max(1, w - 2)), hz - h + 1 + Math.floor(rt() * (h - 2)), P.town);
if (rt() < 0.3) lights.push([x + Math.floor(w / 2), hz - 1]);
x += w;
}
for (const ox of [0.4, 0.43]) {
const x = Math.round(ox0 + ww * ox), h = Math.round(13 * u);
for (let y = hz - h; y < hz; y++) { const two = y >= hz - h + 2; V.p(x, y, P.shore); if (two) V.p(x + 1, y, P.shore2); }
}
const PX = Math.round(ox0 + ww * 0.16), ps = Math.max(0.55, 1.15 * u);
const fire = home_ibis_pharos(V, PX, hz, ps, P, 1);
for (const [fx_, sc] of [[0.34, 1], [0.8, 0.8]]) {
const su = Math.min(u, ww / 260), x = Math.round(ox0 + ww * fx_), hl = Math.max(4, Math.round(26 * su * sc)), mh = Math.round(22 * su * sc);
V.rect(x, hz + 1, hl, Math.max(1, Math.round(2 * su * sc)), P.hull[1]).p(x - 1, hz, P.hull[1]).p(x + hl, hz, P.hull[1]);
V.rect(x + Math.round(hl * 0.55), hz + 1 - mh, 1, mh, P.hull[1]).rect(x + Math.round(hl * 0.55) - Math.round(hl * 0.35), hz + 3 - mh, Math.round(hl * 0.7), 1, P.hull[1]);
}
for (let y = wy; y < fy; y++) for (let x = ox0; x < ox1; x++) {
const j = y - wy;
let v = 0.26 + 0.05 * (nz(x, y, 6) - 0.5) + j * 0.008;
if (j === 0) v = 0.55; else if (j === 1) v = 0.3;
if (j > 1 && ((x - ox0 + (j > (fy - wy) / 2 ? 11 : 0)) % 22) === 0) v -= 0.1;
V.d[y * W + x] = mx(qv(v, P.lime, x, y, 0.25), P.moon[1], j === 0 ? 0.42 : 0.18);
}
const s = Math.max(0.5, Math.min(1.25 * u, ww / 240));
const SX = Math.round(ox0 + ww * 0.66), SY = wy - 1;
const lantern = home_ibis_ship(V, SX, SY, s, P, Math.round(oy0 + (hz - oy0) * 0.14), oy0 - 12, ox1 + 30, 1);
const bs = Math.max(2, Math.round(3 * u));
for (const bx of [Math.round(SX - 16 * s), Math.round(SX + 64 * s)]) {
if (bx < ox0 + 4 || bx > ox1 - 6) continue;
const by = wy + Math.round((fy - wy) * 0.45);
V.rect(bx, by - bs - 1, bs + 1, bs + 1, P.lime[1]).rect(bx, by - bs - 1, bs + 1, 1, mix(P.lime[4], P.moon[1], 0.35)).rect(bx + bs, by - bs, 1, bs, P.lime[0]);
if (bx < SX) { const ex = SX - 1, ey = SY - Math.round(13 * s); for (let i = 0; i <= 16; i++) { const k = i / 16; V.p(Math.round(bx + 1 + (ex - bx - 1) * k), Math.round(by - bs - 1 + (ey - by + bs + 1) * k + Math.sin(k * Math.PI) * 2.5), P.rope); } }
}
const wm = new Uint8Array(W * H);
for (let y = hz; y < wy; y++) for (let x = ox0; x < ox1; x++) { const i = y * W + x; if (V.d[i] === snap[i]) wm[i] = 1; }
G.wm = wm;
return { MX, MY, mr, stars, lights, fire, lantern, ps };
}
function home_ibis_wall(L, G, P) {
const Math = home_ibis_Math;
const { W, ox0, ox1, oy0, fy, AR, F0, N1, jw } = G, d = L.d, lt = G.lt, qv = home_ibis_qv, mx = home_ibis_mx;
const n3 = home_ibis_noise(3), n4 = home_ibis_noise(4), n5 = home_ibis_noise(5), hs = home_ibis_hash;
for (let y = AR; y < fy; y++) for (let x = 0; x < W; x++) {
if (x >= ox0 && x < ox1 && y >= oy0) continue;
let v = lt(x, y) * (0.94 + 0.16 * (n3(x, y, 12) - 0.5) + 0.08 * (n4(x, y, 4) - 0.5));
if (y === AR) v *= 0.3; else if (y === AR + 1) v *= 0.6;
d[y * W + x] = qv(v, P.plaster, x, y, 0.3);
}
const C = P.paint;
const paint = (x, y, c, k) => { if (x < 0 || x >= W || hs(x, y, 77) < 0.17) return; const cur = d[y * W + x]; if (cur) d[y * W + x] = mx(cur, c, k * (0.8 + 0.4 * n5(x, y, 9))); };
for (let x = 0; x < W; x++) { paint(x, F0, C.red, 0.58); paint(x, F0 + 8, C.blue, 0.55); }
const lotus = ['r.b.r', 'rbbbr', '.rbr.', '..g..', '.ggg.'], bud = ['.....', '..r..', '.rrr.', '..g..', '.ggg.'];
for (let x0 = -3; x0 < W; x0 += 10) [lotus, bud].forEach((m, k) => m.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch !== '.') paint(x0 + k * 5 + i, F0 + 2 + j, ch === 'r' ? C.red : ch === 'b' ? C.blue : C.green, 0.6);
})));
for (let y = N1 + 2; y < fy; y++) for (let x = 0; x < W; x++) {
if (x >= ox0 - jw && x < ox1 + jw) continue;
if (y === N1 + 3) paint(x, y, C.red, 0.5);
else if (y === N1 + 5) paint(x, y, C.blue, 0.45);
else if (y > N1 + 6) d[y * W + x] = mx(d[y * W + x], '#2a1410', 0.42 + (y === N1 + 7 ? 0.2 : 0));
}
}
function home_ibis_niches(L, G, P) {
const Math = home_ibis_Math;
const { W, ox0, jw, N0, N1, LX, LY } = G, lt = G.lt, qv = home_ibis_qv;
const NW = 14, NH = 11, PXs = 18, PYs = 15, xr = ox0 - jw - 4;
const LM = P.lime;
const RR = [LM[0], LM[1], LM[2], P.pap[0], P.pap[1], P.pap[2], P.pap[3], P.pap[4]];
const WX = [LM[0], LM[1], P.wax[0], P.wax[1], P.wax[2], P.wax[3]];
const CL = [LM[0], LM[1], P.clay[0], P.clay[1], P.clay[2], P.clay[3], P.clay[4]];
const WD = [P.wood[1], P.wood[2], P.wood[3], P.wood[4], P.wood[5], P.wood[6], P.wood[7]];
const end = (x, y, v, flip, R) => {
const n = R.length - 1, f = Math.max(1, Math.min(n - 1, Math.round(home_ibis_c(v) * n)));
const A = R[f + 1], C = R[f], B = R[f - 1], D = R[Math.max(0, f - 3)];
for (const [i, j, c] of [[1, 0, A], [2, 0, A], [0, 1, B], [1, 1, C], [2, 1, C], [3, 1, A], [0, 2, B], [1, 2, C], [2, 2, D], [3, 2, A], [1, 3, B], [2, 3, B]]) L.p(x + (flip ? 3 - i : i), y + j, c);
};
const lying = (bx, by, bl, lv, lampR) => {
L.rect(bx, by, bl, 3, qv(lv * 0.8, RR, bx, by)).rect(bx, by, bl, 1, qv(lv, RR, bx, by)).rect(bx, by + 2, bl, 1, qv(lv * 0.5, RR, bx, by));
L.p(lampR ? bx + bl - 1 : bx, by + 1, qv(lv * 0.3, RR, bx, by));
};
const recess = (x0, y0, w, h, lampR) => {
for (let yy = y0 - 1; yy <= y0 + h + 1; yy++) for (let xx = x0 - 1; xx <= x0 + w; xx++) {
const inside = xx >= x0 && xx < x0 + w && yy >= y0 && yy < y0 + h, l = lt(xx, yy);
let v;
if (inside) {
const i = xx - x0, jj = yy - y0;
if (jj === 0) v = l * 0.12;
else if (i === 0 || i === w - 1) v = ((i === 0) === lampR) ? l * 0.62 : l * 0.2;
else if (jj === h - 1) v = l * 0.5;
else v = l * (jj === 1 ? 0.14 : 0.24);
} else if (yy === y0 + h) v = l * 1.1 + 0.06;
else if (yy === y0 + h + 1) v = l * 0.7;
else if (yy === y0 - 1) v = l * 0.86;
else v = l * (((xx < x0) === lampR) ? 0.8 : 1.08);
L.p(xx, yy, qv(v, LM, xx, yy, 0.25));
}
};
let shrine = null;
const nRows = Math.floor((N1 - N0 - NH) / PYs) + 1;
if (nRows >= 4) {
let j0 = 0; for (let j = 0; j + 2 < nRows; j++) if (N0 + (j + 2) * PYs + NH <= LY - 3) j0 = j;
const two = xr - NW - PXs > G.colIn + 6 && LX + 8 < xr - NW - PXs - 2;
if (two || LX + 8 < xr - NW - 2) shrine = { j0, two, x0: two ? xr - NW - PXs : xr - NW, y0: N0 + j0 * PYs };
}
for (const side of [0, 1]) {
const r = rnd(side ? 71 : 37), lx = side ? W - LX : LX;
for (let k = 0; ; k++) {
const xl = xr - NW - k * PXs; if (xl + NW + 1 <= 0) break;
for (let j = 0; ; j++) {
const y0 = N0 + j * PYs; if (y0 + NH > N1) break;
if (!side && shrine && (k === 0 || (k === 1 && shrine.two)) && j >= shrine.j0 && j <= shrine.j0 + 2) continue;
const x0 = side ? W - xl - NW : xl, mid = x0 + NW / 2, lampR = lx > mid, flip = !lampR;
recess(x0, y0, NW, NH, lampR);
const kind = r(), lv = lt(mid, y0 + 5) * 1.3;
const cap = () => { const q = r(); return q < 0.04 ? WX : q < 0.1 ? CL : RR; };
if (kind < 0.06) {
lying(x0 + 2, y0 + NH - 4, 8, lv, lampR);
} else if (kind < 0.15) {
lying(x0 + 2, y0 + NH - 4, 10, lv, lampR); lying(x0 + 3, y0 + NH - 7, 8, lv * 0.9, lampR);
L.rect(x0 + 7, y0 + NH - 7, 1, 6, P.wax[1]).p(x0 + 7, y0 + NH - 7, P.wax[2]);
} else if (kind < 0.22) {
const jx = lampR ? x0 + 1 : x0 + NW - 7;
for (let yy = y0 + 3; yy < y0 + NH - 1; yy++) for (let i = 0; i < 6; i++) {
const n = (i + 0.5) / 6 * 2 - 1, f = Math.max(0, (lampR ? n : -n) * 0.6 + Math.sqrt(1 - n * n) * 0.8);
L.p(jx + i, yy, qv(lv * (0.25 + 0.65 * f) - (yy === y0 + 3 ? 0.05 : 0), CL, jx + i, yy, 0.3));
}
L.rect(jx - 1, y0 + 2, 8, 1, qv(lv * 0.95, CL, jx, y0)).rect(jx - 1, y0 + 3, 8, 1, qv(lv * 0.45, CL, jx, y0));
end(lampR ? x0 + 8 : x0 + 2, y0 + NH - 5, lv, flip, RR);
} else if (kind < 0.28) {
for (let q = 0; q < 3; q++) {
const bx = lampR ? x0 + 2 + q * 3 : x0 + NW - 5 - q * 3, by = y0 + 3 + q;
for (let yy = by; yy < y0 + NH - 1; yy++) {
const sl = Math.round((yy - by) / 4) * (lampR ? -1 : 1);
L.p(bx + sl, yy, qv(lv * 0.75, WD, bx, yy)).p(bx + sl + 1, yy, qv(lv * 0.5, WD, bx, yy)).p(bx + sl + (lampR ? 2 : -1), yy, qv(lv * 0.25, WD, bx, yy));
}
L.p(bx, by, qv(lv, WD, bx, by));
}
} else if (kind < 0.55) {
for (let i = 0; i < 3; i++) end(x0 + 1 + i * 4, y0 + NH - 9, lv * 0.82, flip, cap());
for (let i = 0; i < 3; i++) end(x0 + 1 + i * 4, y0 + NH - 5, lv, flip, cap());
} else if (kind < 0.82) {
for (let i = 0; i < 2; i++) end(x0 + 3 + i * 4, y0 + NH - 8, lv * 0.85, flip, cap());
for (let i = 0; i < 3; i++) end(x0 + 1 + i * 4, y0 + NH - 5, lv, flip, cap());
} else {
const nb = kind > 0.92 ? 3 : 2;
for (let i = 0; i < nb; i++) end(x0 + 1 + i * 4 + (nb === 2 && !lampR ? 4 : 0), y0 + NH - 5, lv, flip, cap());
if (nb === 2) lying(lampR ? x0 + 9 : x0 + 2, y0 + NH - 4, 3, lv * 0.7, lampR);
}
if (r() < 0.26) {
const tx = x0 + 3 + Math.floor(r() * (NW - 6)), red = r() < 0.2, tv = lt(tx, y0 + NH + 2) * 1.25;
const T3 = red ? [P.wax[0], P.wax[1], P.wax[2]] : [qv(tv * 0.45, RR, tx, 0), qv(tv * 0.75, RR, tx, 0), qv(tv, RR, tx, 0)];
L.p(tx, y0 + NH - 1, P.pap[0]).p(tx, y0 + NH, P.pap[0]);
L.rect(tx - 1, y0 + NH + 1, 3, 3, T3[1]).rect(tx - 1, y0 + NH + 1, 3, 1, T3[2]).p(tx + 1, y0 + NH + 3, T3[0]);
}
}
}
}
if (shrine) home_ibis_shrine(L, G, P, shrine.x0, shrine.y0, (shrine.two ? NW + PXs : NW) + 2, 2 * PYs + NH, recess);
}
function home_ibis_shrine(L, G, P, x0, y0, w, h, recess) {
const Math = home_ibis_Math;
const lt = G.lt, qv = home_ibis_qv, mx = home_ibis_mx, LM = P.lime;
recess(x0, y0, w, h, true);
for (let y = y0 + 1; y < y0 + Math.round(h * 0.5); y++) for (let x = x0 + 1; x < x0 + w - 1; x++) {
const cur = L.g(x, y); L.p(x, y, mx(cur, '#1a2440', 0.6 - (y - y0) * 0.014));
}
for (const [sx, sy] of [[3, 3], [8, 2], [12, 5], [5, 7], [10, 9], [2, 11], [13, 12], [7, 14]]) if (sx < w - 1) L.p(x0 + sx, y0 + sy, mx(L.g(x0 + sx, y0 + sy), P.gold[2], 0.5));
for (let j = 0; j < 4; j++) for (let x = x0 - 2 - (j === 0 ? 1 : 0); x < x0 + w + 1 + (j === 0 ? 1 : 0); x++) {
const y = y0 - 5 + j, l = lt(x, y);
const v = j === 0 ? l * 1.1 + 0.08 : j === 3 ? l * 0.5 : l * (0.7 + j * 0.1) + (((x - x0) % 3) === 0 ? -0.06 : 0.02);
L.p(x, y, qv(v, LM, x, y, 0.25));
}
for (let y = y0 - 1; y < y0 + h + 1; y++) for (const [x, v] of [[x0 - 2, 0.85], [x0 - 1, 0.6], [x0 + w, 1.0]]) L.p(x, y, qv(lt(x, y) * v + (((y + x) % 4) === 0 ? -0.05 : 0), LM, x, y, 0.25));
const pb = y0 + h - 1, pt = pb - 5;
for (let y = pt; y < pb; y++) for (let x = x0 + 1; x < x0 + w - 1; x++) {
const v = lt(x, y) * (y === pt ? 1.05 : y === pt + 1 ? 0.3 : 0.5) + (x === x0 + 1 ? 0.06 : 0);
L.p(x, y, qv(v, LM, x, y, 0.25));
}
const s = Math.min(0.5, (w - 2) / 41), cx = x0 + w / 2 + 0.5 * s, by = pt;
const B = (x, y) => [cx - x * s, by + y * s];
const M = Layer(L.w, L.h), BLK = '#000001', WHT = '#000002', DSC = '#000003';
for (const lx of [-1, 4]) M.line(...B(lx, -19), ...B(lx + 0.5, -1), BLK, 1);
M.ell(...B(3, -24), 12 * s, 6.8 * s, WHT);
M.poly([B(9, -29), B(19, -24), B(20, -17), B(15, -19), B(10, -20)], BLK);
M.poly(ibis_tube(B(-6, -28), B(-12, -36), B(-6, -44), Math.max(1.6, 3.6 * s), Math.max(1.2, 2.6 * s), 14), BLK);
M.ell(...B(-6, -45), Math.max(1.4, 3 * s), Math.max(1.2, 2.6 * s), BLK);
M.poly(ibis_tube(B(-8, -45.5), B(-18, -46), B(-21, -34), Math.max(1.2, 2.2 * s), 0.7, 16, 0.8), BLK);
M.ell(...B(-1, -57), Math.max(2.4, 5.4 * s), Math.max(2.4, 5.4 * s), DSC);
const WH = ['#2a2226', '#4a3e3a', '#6e604e', '#988468', '#bfa884', '#ddcaa4', '#efe2c4'];
const [bcx, bcy] = B(3, -24), brx = 12 * s, bry = 6.8 * s, [dcx, dcy] = B(-1, -57), dr = Math.max(2.4, 5.4 * s);
for (let y = Math.max(0, y0); y < pb; y++) for (let x = x0; x < x0 + w; x++) {
const m = M.g(x, y); if (!m) continue;
const l = lt(x, y + 4);
let c;
if (m === WHT) {
const nx = (x + 0.5 - bcx) / brx, ny = (y + 0.5 - bcy) / bry, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
let f = Math.max(0, -nx * 0.45 + ny * 0.55 + nz * 0.7);
if (Math.abs(ny + 0.1 - nx * 0.25) < 0.16 && nx > -0.5) f *= 0.6;
c = qv((0.2 + 0.85 * f) * l * 1.35, WH, x, y, 0.3);
} else if (m === DSC) {
const e = Math.hypot(x + 0.5 - dcx, y + 0.5 - dcy) / dr, lo = (x + 0.5 - dcx) - (y + 0.5 - dcy) < 0;
c = e > 0.75 ? P.gold[0] : lo ? P.gold[2] : P.gold[1];
if (e < 0.35 && lo) c = P.gold[3];
} else {
const under = !M.g(x, y + 1), side = !M.g(x - 1, y), top = !M.g(x, y - 1);
c = under || side ? qv(0.25 + l * 0.6, P.bill, x, y) : P.bill[1];
if (top && x > cx + 2 * s && y > dcy + dr) c = P.billHi;
}
L.p(x, y, c);
}
const [ex, ey] = B(-6.6, -45.8); L.p(Math.round(ex), Math.round(ey), P.ring);
}
function home_ibis_door(L, G, P) {
const Math = home_ibis_Math;
const { H, cx, ow, ox0, ox1, oy0, fy, hz, jw } = G, LM = P.lime, lt = G.lt, qv = home_ibis_qv, mx = home_ibis_mx;
const n22 = home_ibis_noise(22), n23 = home_ibis_noise(23);
const rv = Math.max(2, Math.round((cx - ox0) * 0.045)), rs = Math.max(2, Math.round((hz - oy0) * 0.05));
const LH = Math.max(6, Math.round(H * 0.04)), CH = Math.max(5, Math.round(H * 0.034));
G.rv = rv; G.rs = rs; G.LH = LH; G.CH = CH;
for (let y = oy0 - LH; y < fy; y++) for (let k = 0; k < jw; k++) for (const sd of [0, 1]) {
const x = sd ? ox1 + jw - 1 - k : ox0 - jw + k;
let v = lt(x, y) * 1.02 + 0.03;
if (k === 0) v -= 0.1; else if (k === 1) v += 0.04;
if (k === jw - 2) v += 0.13; else if (k === jw - 1) v -= 0.05; else if (k === jw - 3) v -= 0.08;
if (k >= jw - 2 && ((y + k) % 4) === 0) v -= 0.08;
if (k < jw - 3 && k > 0 && ((y - oy0 + (sd ? 6 : 0)) % 12) === 0) v -= 0.1;
L.p(x, y, qv(v, LM, x, y, 0.25));
}
for (let y = oy0; y < fy; y++) for (let x = ox0; x < ox1; x++) {
if (y >= oy0 + rs && x === ox0 + rv) x = ox1 - rv;
const dl = x - ox0, dr = ox1 - 1 - x, dt = y - oy0;
const inL = dl < rv && dl * rs <= dt * rv, inR = dr < rv && dr * rs <= dt * rv, inT = dt < rs && !inL && !inR;
if (!inL && !inR && !inT) continue;
let c;
if (inL) c = mx(qv(0.4 + dl * 0.03 + 0.04 * (n22(x, y, 5) - 0.5) - (((y - oy0) % 12) === 0 ? 0.08 : 0), LM, x, y, 0.3), P.moon[1], 0.26);
else if (inR) c = mx(qv(0.14 + 0.03 * (n22(x, y, 5) - 0.5), LM, x, y, 0.3), P.moon[0], 0.12);
else c = mx(qv(0.16 + dt * 0.02, LM, x, y, 0.3), P.moon[0], 0.15);
L.p(x, y, c);
}
const lx0 = ox0 - jw - 1, lx1 = ox1 + jw + 1, ly0 = oy0 - LH;
for (let y = ly0; y < oy0; y++) for (let x = lx0; x < lx1; x++) {
const j = y - ly0;
let v = lt(x, y) * 1.02 + 0.05 + 0.03 * (n23(x, y, 6) - 0.5);
if (j === 0) v -= 0.12;
if (y === oy0 - 2) v += 0.1; else if (y === oy0 - 1) v -= 0.08;
if (y >= oy0 - 2 && ((x + y) % 4) === 0) v -= 0.08;
if (x === lx0 || x === lx1 - 1) v -= 0.1;
L.p(x, y, qv(v, LM, x, y, 0.25));
}
const C = P.paint, dcy = ly0 + Math.round((LH - 2) / 2), dr = Math.max(1.6, (LH - 2) * 0.36);
const pnt = (x, y, c, k) => { const cur = L.g(x, y); if (cur && home_ibis_hash(x, y, 78) > 0.15) L.p(x, y, mx(cur, c, k)); };
const wl = Math.round(ow * 0.36);
for (let i = 0; i < wl; i++) for (const sd of [-1, 1]) {
const x = Math.round(cx + sd * (dr + 2.5 + i)) - (sd < 0 ? 1 : 0), e = i / wl, hgt = Math.max(1, Math.round((LH - 3) * (1 - e * 0.75)));
for (let j = 0; j < hgt; j++) {
const y = dcy - Math.round((LH - 3) * 0.35) + j + Math.round(e * 1.5);
if (y >= oy0 - 2) continue;
pnt(x, y, j === 0 ? C.blue : j === 1 ? C.red : (i % 2 ? C.green : C.blue), 0.4);
}
}
for (let y = Math.floor(dcy - dr); y <= dcy + dr; y++) for (let x = Math.floor(cx - dr); x <= cx + dr; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - dcy) <= dr) pnt(x, y, C.red, 0.55);
for (const sd of [-1, 1]) { const x = Math.round(cx + sd * (dr + 1.5)) - (sd < 0 ? 1 : 0); pnt(x, dcy, P.gold[2], 0.4); pnt(x, dcy + 1, P.gold[2], 0.4); }
for (let y = ly0 - CH; y < ly0; y++) {
const j = ly0 - 1 - y, ext = Math.round(4 * Math.pow(j / (CH - 1), 1.6));
for (let x = lx0 - 1 - ext; x < lx1 + 1 + ext; x++) {
let v = lt(x, y);
if (j === 0) v = v * 0.5 + 0.02;
else if (j === CH - 1) v = v + 0.18;
else if (j === CH - 2) v = v * 0.45;
else { v = v * (0.52 + (CH - j) * 0.05); const f = ((x - Math.round(cx)) % 3 + 3) % 3; v += f === 0 ? -0.07 : f === 1 ? 0.05 : 0; }
if (x === lx0 - 1 - ext || x === lx1 + ext) v -= 0.08;
L.p(x, y, qv(v, LM, x, y, 0.25));
}
}
}
function home_ibis_floor(L, G, P) {
const Math = home_ibis_Math;
const { W, H, cx, ox0, ox1, fy, hz, jw, LX, LY, LR } = G, D = fy - hz, d = L.d, qv = home_ibis_qv, mx = home_ibis_mx;
const n24 = home_ibis_noise(24), hs = home_ibis_hash, ex = Math.exp, sq = Math.sqrt, fl = Math.floor;
const lamps = [LX + 0.5 - cx, W - LX + 0.5 - cx], a = ox0 + G.rv - cx, b = ox1 - G.rv - cx;
const FL = ['#120d11', '#1a1418', '#231b1d', '#2e2423', '#3b2e29', '#4b3a30', '#5e4938', '#755a43'];
for (let y = fy; y < H; y++) {
const z = D / (y + 0.5 - hz), zp = D / (y - 0.5 - hz), m = fl((1 - z) / 0.14), mp = fl((1 - zp) / 0.14 + 1e-9);
const jrow = y > fy && m !== mp, Zw = (1 - z) * D * 2.6, o = (m & 1) * 0.5, near = 0.45 + 0.55 * z, dz = y - fy;
for (let x = 0; x < W; x++) {
const X = (x + 0.5 - cx) * z, X2 = (x + 1.5 - cx) * z;
const vj = fl(X / 22 + o) !== fl(X2 / 22 + o);
let pool = 0, refl = 0;
for (const lxw of lamps) {
const exx = X - lxw, ez = Zw * 1.5; pool += ex(-sq(exx * exx + ez * ez) / (LR * 0.62));
const sx = (x + 0.5 - cx) - lxw; refl += ex(-(sx * sx) / (6 + dz * 1.2)) * ex(-dz / (LR * 0.22));
}
let v = (0.12 + 0.5 * pool) * near + 0.04 * (n24(x, y, 5) - 0.5) + 0.03 * (hs(fl(X / 22 + o), m, 26) - 0.5);
if (jrow || vj) v -= 0.07;
if (y === fy) v -= 0.05;
let c = qv(v, FL, x, y, 0.35);
if (refl > 0.18 && !jrow) c = mx(c, P.flame[1], Math.min(0.26, refl * 0.3) * (dith(x, y) ? 1 : 0.55));
const sxm = X + Zw * 0.5;
if (sxm > a && sxm < b) {
const e = Math.min(sxm - a, b - sxm);
if (e > 1.5 || dith(x, y)) c = mx(c, P.moon[1], 0.15 * z + (dz < 8 ? (8 - dz) * 0.012 : 0));
}
d[y * W + x] = c;
}
}
for (let x = ox0 - jw - 2; x < ox1 + jw + 2; x++) {
L.p(x, fy, mx(qv(0.36, P.lime, x, fy), P.moon[1], x >= ox0 && x < ox1 ? 0.3 : 0.08));
L.p(x, fy + 1, qv(0.16, P.lime, x, fy + 1));
}
}
function home_ibis_lamp(L, G, FX, FY, sd, P) {
const Math = home_ibis_Math;
const B = P.bronze, T = Layer(24, 22), ox = 4, oy = 11;   // local (ox, oy) = the spout tip
const p = (dx, dy, c) => T.p(ox + dx, oy + dy, c);
const bc = 7.5, rows = [[0, 6.5], [1, 7], [2, 6.4], [3, 5], [4, 2.6]];
for (const [dy, hw] of rows) for (let dx = Math.ceil(bc - hw); dx <= Math.floor(bc + hw); dx++) {
const n = (dx + 0.5 - bc) / hw;
const c = dy === 0 ? (n < 0.2 ? B[4] : B[3]) : dy === 1 ? (n < -0.3 ? B[3] : n < 0.5 ? B[2] : B[1]) : dy === 2 ? (n < -0.5 ? B[2] : B[1]) : B[0];
p(dx, dy, c);
}
p(-1, 0, B[3]); p(0, 0, B[4]); p(1, 0, B[4]); p(0, 1, B[2]); p(1, 1, B[2]); p(-1, 1, B[1]);
p(15, -1, B[2]); p(16, -1, B[3]); p(17, 0, B[2]); p(17, 1, B[1]); p(16, 2, B[1]); p(15, 1, B[1]);
p(7, 5, B[1]); p(8, 5, B[2]); p(7, 6, B[0]);
const ry = -9;
T.line(ox + 1, oy - 1, ox + 7, oy + ry + 1, B[1]); T.line(ox + 14, oy - 1, ox + 8, oy + ry + 1, B[1]);
p(7, ry, B[3]); p(8, ry, B[2]); p(6, ry + 1, B[2]); p(9, ry + 1, B[1]); p(7, ry + 2, B[1]); p(8, ry + 2, B[1]);
T.outlineSel(0.72, P.ink);
for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { const c = T.d[y * T.w + x]; if (c) L.p(FX + sd * (x - ox), FY + y - oy, c); }
const cx = Math.floor(FX + sd * 7.5), top = G.AR, bot = FY + ry - 2;
for (let y = top; y <= bot; y++) {
const k = Math.exp(-(bot - y) / 30), j = (y - top) % 4;
const c1 = home_ibis_qv(0.12 + 0.6 * k, B, 0, 0), c0 = home_ibis_qv(0.04 + 0.3 * k, B, 0, 0);
if (j === 0) { L.p(cx, y, c1); L.p(cx + 1, y, c0); }
else if (j === 2) L.p(cx, y, c1);
else L.p(cx + (j === 1 ? 0 : 1), y, c0);
}
}
function home_ibis_amphora(L, G, x, y, P, lx) {
const Math = home_ibis_Math;
const T = ['#1e0f0e', '#361a14', '#55291b', '#7a3e24', '#9a5630'];
const M = Layer(L.w, L.h);
M.ell(x, y + 12, 5, 9, '#fff').poly([[x - 2, y + 2], [x + 2, y + 2], [x + 3, y + 5], [x - 3, y + 5]], '#fff').rect(x - 2, y, 4, 2, '#fff');
M.poly([[x - 2, y + 19], [x + 2, y + 19], [x, y + 25]], '#fff');
ibis_cyl(L, M, T, { lx, amb: 0.02, gain: 0.3 + G.lt(x, y + 10) * 1.1 });
L.rect(x - 2, y, 4, 1, T[3]).rect(x - 3, y + 1, 6, 1, T[1]);
const a = lx > 0 ? T[2] : T[1], b = lx > 0 ? T[1] : T[2];
L.line(x - 3, y + 2, x - 6, y + 4, a).line(x - 6, y + 4, x - 5, y + 7, a).line(x + 3, y + 2, x + 6, y + 4, b).line(x + 6, y + 4, x + 5, y + 7, b);
}
function home_ibis_props(L, G, P) {
const Math = home_ibis_Math;
const { W, fy, LX, LY, colIn, ox0, jw, N0 } = G, lt = G.lt, qv = home_ibis_qv;
const room = ox0 - jw - colIn;
const RR = [P.lime[0], P.lime[1], P.pap[0], P.pap[1], P.pap[2], P.pap[3], P.pap[4]];
const ax = Math.round(LX + Math.min(30, room * 0.52));
if (ax + 7 < ox0 - jw - 1) home_ibis_amphora(L, G, ax, fy - 21, P, 0.6);
const bw = 10, bh = 9, bx = Math.round(LX + Math.min(6, room * 0.1)), by = fy + 4 - bh;
if (bx + bw < ax - 6 || (bx + bw < ox0 - jw - 1 && ax + 7 >= ox0 - jw - 1)) {
const rolls = [[1, 6, -2], [3, 9, -1], [5, 11, 0], [7, 8, 1], [8, 5, 2]];
for (const [dx, h, lean] of rolls) {
const v = lt(bx + dx, by - h) * 1.5;
for (let j = 1; j < h; j++) {
const x = bx + dx + Math.round(lean * j / 6), y = by - j + 1;
L.p(x, y, qv(v * 0.9, RR, x, y)).p(x + 1, y, qv(v * 0.5, RR, x, y));
}
const x = bx + dx + Math.round(lean * h / 6), y = by - h + 1;
L.p(x, y, qv(v * 1.15, RR, x, y)).p(x + 1, y, qv(v * 0.8, RR, x, y)).p(x, y + 1, qv(v * 0.35, RR, x, y));
}
const WK = [P.wood[1], P.wood[2], P.wood[3], P.reed[0], P.reed[1], P.reed[2], P.reed[3]];
for (let y = by; y < by + bh; y++) {
const k = (y - by) / bh, hw = bw / 2 - k * 1.2, c0 = bx + bw / 2;
for (let x = Math.floor(c0 - hw); x < c0 + hw; x++) {
const n = (x + 0.5 - c0) / hw, f = Math.max(0, -n * 0.65 + Math.sqrt(Math.max(0, 1 - n * n)) * 0.75);
let v = lt(x, y) * (0.3 + 0.95 * f);
if (((x + (y >> 1)) & 1) === 0 && y > by + 1) v -= 0.1;
if (y === by) v += 0.2; else if (y === by + 1) v -= 0.12; else if (((y - by) % 3) === 0) v -= 0.06;
L.p(x, y, qv(v, WK, x, y));
}
}
}
const rl = W - 1 - Math.round(colIn + room * 0.8), top = N0 + 15 * 2 - 3;
if (room > 34) {
const WD = P.wood, gap = 5;
for (let y = top; y < fy + 4; y++) {
const k = (y - top) / (fy + 4 - top), xo = Math.round((1 - k) * 2);
for (const rx of [rl - xo, rl + gap - xo]) {
const v = lt(rx, y);
L.p(rx, y, qv(v * 1.25, WD, rx, y)).p(rx + 1, y, qv(v * 0.6, WD, rx, y));
}
if (((y - top) % 6) === 3) for (let x = rl - xo + 2; x < rl + gap - xo; x++) L.p(x, y, qv(lt(x, y) * 1.1, WD, x, y));
if (((y - top) % 6) === 4) for (let x = rl - xo + 2; x < rl + gap - xo; x++) L.p(x, y, qv(lt(x, y) * 0.35, WD, x, y));
}
const CL = [P.lime[0], P.clay[0], P.clay[1], P.clay[2], P.clay[3], P.clay[4]];
const jc = W - 1 - Math.round(colIn + room * 0.4), jb = fy + 4, jh = 17, jt = jb - jh;
for (let y = jt; y < jb; y++) {
const k = (y - jt) / jh, hw = k < 0.12 ? 3.5 : k < 0.3 ? 3.5 + (k - 0.12) * 14 : k < 0.8 ? 6 : 6 - (k - 0.8) * 9;
for (let x = Math.floor(jc - hw); x < jc + hw; x++) {
const n = (x + 0.5 - jc) / hw, f = Math.max(0, -n * 0.65 + Math.sqrt(Math.max(0, 1 - n * n)) * 0.75);
let v = lt(x, y) * (0.25 + 0.95 * f) * 1.15;
if (y === jt + 2) v -= 0.08;
L.p(x, y, qv(v, CL, x, y, 0.35));
}
}
for (let x = jc - 5; x < jc + 5; x++) { const v = lt(x, jt) * (x < jc ? 1.2 : 0.7); L.p(x, jt - 1, qv(v, CL, x, jt)).p(x, jt, qv(v * 0.55, CL, x, jt)); }
for (let x = jc - 4; x < jc + 4; x++) L.p(x, jt + 4, (x & 1) ? P.reed[1] : P.reed[0]);
for (let j = 0; j < 14; j++) { const x = Math.round(jc + 7 + j * 0.35), y = jb - 1 - j, v = lt(x, y) * 1.25; L.p(x, y, qv(v * 0.8, RR, x, y)).p(x + 1, y, qv(v * 0.45, RR, x, y)); }
L.p(Math.round(jc + 7 + 13 * 0.35), jb - 14, qv(lt(jc, jb) * 1.4, RR, jc, jb));
}
}
function home_ibis_cols(G, P) {
const Math = home_ibis_Math;
const { W, H, R, AR, ccx, LX, LY, LR } = G, LM = P.lime, C = P.paint, qv = home_ibis_qv, mx = home_ibis_mx;
const N = Layer(W, H);
const abH = Math.max(3, Math.round(R * 0.4)), yc0 = AR + abH, yc1 = yc0 + Math.round(R * 1.8);
const yb1 = yc1 + Math.round(R * 0.9), baseB = H - Math.max(2, Math.round(H * 0.012)), baseT = baseB - Math.max(3, Math.round(R * 0.5));
const yf = baseT - Math.round(R * 1.3);
const cw = Math.ceil(ccx + R * 1.8) + 2;
const T = Layer(cw, H);
const lampD = Math.exp(-Math.max(0, LX - ccx - R) / (LR * 1.3));
const lk = y => Math.exp(-Math.abs(y + 0.5 - LY) / (LR * 2.4));
const CR = ['#0e0b0f', '#161115', '#1f181a', '#2a201f', '#382a25', '#4a372c', '#614634', '#7a583e', '#946c48'];
const sh = (x, y, hw, ribs, extra) => {
const n = (x + 0.5 - ccx) / hw; if (n < -1 || n > 1) return null;
const face = Math.sqrt(1 - n * n), side = Math.max(0, n), L = lk(y) * lampD;
let v = 0.06 + 0.08 * face * (0.5 + 0.5 * n) + Math.pow(side, 2.4) * (0.16 + 1.0 * L) + (extra || 0);
if (n > 0.86 && n < 0.97) v += 0.1 * L;
if (ribs) {
const th = Math.asin(n), rr = ((th / Math.PI * ribs) % 1 + 1) % 1;
if (n > -0.2) v += rr < 0.16 ? -0.04 - side * 0.08 : rr > 0.55 ? 0.03 * (1 + side * 3) : 0;
}
return v;
};
const put = (x, y, v, tint, k) => { if (v === null) return; let c = qv(v, CR, x, y, 0.3); if (tint) c = mx(c, tint, k); T.p(x, y, c); };
for (let y = AR; y < yc0; y++) for (let x = 0; x < cw; x++) { const v = sh(x, y, R * 1.05, 0, y === AR ? -0.03 : y === yc0 - 1 ? -0.04 : 0.02); if (v !== null) put(x, y, v); }
for (let y = yc0; y < yc1; y++) {
const t = (y - yc0) / (yc1 - yc0), hw = R * (0.82 + 0.92 * Math.pow(1 - t, 2.1));
for (let x = 0; x < cw; x++) {
const n = (x + 0.5 - ccx) / hw; if (n < -1 || n > 1) continue;
let v = sh(x, y, hw, 0, y === yc0 ? 0.08 : y === yc0 + 1 ? -0.04 : 0.02);
if (t < 0.12 && y !== yc0) v *= 0.72;
const ang = Math.asin(n) / (Math.PI / 2), stem = ((ang * 7 + 0.5) % 1 + 1) % 1;
let tint = null, k = 0;
if (stem < 0.24) { tint = (Math.floor(ang * 7 + 0.5) & 1) ? C.green : C.blue; k = 0.34; }
if (t > 0.66) { const sep = Math.abs(((ang * 5) % 1 + 1) % 1 - 0.5) * 2; if (sep < (t - 0.66) / 0.34) { tint = C.green; k = 0.36; v += 0.02; } }
put(x, y, v, tint, k);
}
}
const bp = Math.max(2, Math.round((yb1 - yc1) / 5));
for (let y = yc1; y < yb1; y++) {
const j = (y - yc1) % bp;
for (let x = 0; x < cw; x++) {
const v = sh(x, y, R * 0.88, 0, j === 0 ? 0.07 : -0.02);
if (v === null) continue;
put(x, y, v, j === 0 ? null : (Math.floor((y - yc1) / bp) % 2 ? C.red : C.blue), 0.3);
}
}
const sx = Math.round(ccx + R * 0.32), sy0 = yb1 + Math.round(R * 0.8), sy1 = yf - Math.round(R * 0.6), rm = rnd(13);
const marks = new Set();
for (let y = sy0; y < sy1;) {
const kind = rm(), pick = a => a[Math.floor(rm() * a.length)];
const m = kind < 0.4 ? pick(ibis_MARKS.tall) : kind < 0.8 ? pick(ibis_MARKS.flat) : pick(ibis_MARKS.thin);
if (y + m.length > sy1) break;
m.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') marks.add((y + j) * cw + sx + i - (m[0].length >> 1)); }));
y += m.length + 2;
}
for (let y = yb1; y < baseT; y++) {
const f = y > yf ? (y - yf) / (baseT - yf) : 0, hw = R * (0.84 - 0.12 * Math.pow(f, 1.4));
for (let x = 0; x < cw; x++) {
let v = sh(x, y, hw, 8, 0);
if (v === null) continue;
const n = (x + 0.5 - ccx) / hw;
let tint = null, k = 0;
if (marks.has(y * cw + x)) v -= 0.08;
else if (marks.has((y - 1) * cw + x) && n > -0.2) v += 0.06;
if (f > 0.12) {
const ang = Math.asin(n) / (Math.PI / 2), sep = Math.abs(((ang * 4) % 1 + 1) % 1 - 0.5) * 2, lim = (f - 0.12) * 1.25;
if (sep < lim) { tint = C.green; k = 0.14; v += sep > lim - 0.16 ? 0.05 : 0.01; }
else if (sep < lim + 0.12) v -= 0.04;
}
put(x, y, v, tint, k);
}
}
for (let y = baseT; y < H; y++) for (let x = 0; x < cw; x++) {
let v = sh(x, y, R * 1.12, 0, y === baseT ? 0.12 : y === baseT + 1 ? 0.04 : -0.01);
if (v === null) continue;
if (y >= baseB) v *= 0.5;
put(x, y, v);
}
for (let y = AR; y < H; y++) { let xe = -1; for (let x = cw - 1; x >= 0; x--) if (T.d[y * cw + x]) { xe = x; break; } if (xe >= 0 && xe + 1 < cw) T.p(xe + 1, y, CR[0]); }
for (let y = 0; y < H; y++) for (let x = 0; x < cw; x++) { const c = T.d[y * cw + x]; if (c) { N.p(x, y, c); N.p(W - 1 - x, y, c); } }
for (let y = 0; y < AR; y++) for (let x = 0; x < W; x++) {
const lx = Math.exp(-Math.abs(x + 0.5 - LX) / (LR * 1.6)) + Math.exp(-Math.abs(x + 0.5 - (W - LX)) / (LR * 1.6));
let v = 0.06 + 0.04 * (home_ibis_hash(x >> 3, y, 25) - 0.5);
if (y === AR - 1) v = 0.14 + 0.3 * lx; else if (y === AR - 2) v = 0.08 + 0.08 * lx; else if (y === AR - 4) v += 0.04;
if (((x - Math.round(W / 2)) % 72 + 72) % 72 === 0 && y < AR - 1) v -= 0.04;
N.p(x, y, qv(v, CR, x, y, 0.3));
}
return N;
}
function home_ibis_menu(W, H) {
const Math = home_ibis_Math;
const P = ibis_P, G = home_ibis_mg(W, H), u = H / 270, mx = home_ibis_mx;
const { ox0, ox1, oy0, hz, wy, LX, LY, LR } = G, ww = ox1 - ox0;
const V = Layer(W, H);
const S = home_ibis_mview(V, G, P);
const F = Layer(W, H);
home_ibis_wall(F, G, P);
home_ibis_niches(F, G, P);
home_ibis_door(F, G, P);
home_ibis_floor(F, G, P);
home_ibis_props(F, G, P);
const N = home_ibis_cols(G, P);
const B = stack(W, H, [V, F]);
const lamps = [[LX, LY, 1], [W - 1 - LX, LY, -1]];
for (const [fx_, fy_] of lamps) {
glow(B, fx_ + 0.5, fy_ - 0.5, [[LR * 0.45, P.flame[1], 0.07], [10, P.flame[1], 0.08], [5, P.flame[2], 0.07]]);
for (let y = fy_ + 4; y < G.fy; y++) for (let x = Math.round(fx_ - 40); x < fx_ + 40; x++) {
if (x < 0 || x >= W || (x >= ox0 && x < ox1 && y >= oy0)) continue;
const dy = y - fy_, half = 5 + dy * 0.55, k = 1 - Math.abs(x + 0.5 - fx_) / half;
if (k <= 0) continue;
const a = 0.09 * Math.min(1, k * 2) * Math.exp(-dy / (LR * 0.9));
if (a > 0.015 && ((x * 3 + y * 5) % 4 !== 0 || a > 0.05)) B.d[y * W + x] = mx(B.d[y * W + x], P.flame[1], a);
}
}
const Rn = Math.round((H - G.fy) * 0.55);
for (let y = G.fy + 2; y < G.fy + 2 + Rn && y < H; y++) {
const a = 0.2 * Math.pow(1 - (y - G.fy - 2) / Rn, 1.5), ys = 2 * G.fy - y + 1, wob = Math.round(Math.sin(y * 1.3) * 0.8);
if (ys < oy0) continue;
for (let x = ox0 + (G.rv || 2); x < ox1 - (G.rv || 2); x++) {
if ((x + y) % 5 === 0 && a < 0.12) continue;
const i = y * W + x, src = B.d[ys * W + x + wob]; if (src) B.d[i] = mx(B.d[i], src, a);
}
}
for (const [fx_, fy_, sd] of lamps) home_ibis_lamp(B, G, fx_, fy_, sd, P);
B.put(N);
const vis = new Uint8Array(W * H), wall = new Uint8Array(W * H), wm = G.wm;
for (let i = 0; i < W * H; i++) { const v = !F.d[i] && !N.d[i] && V.d[i]; vis[i] = v ? 1 : 0; if (!v) wm[i] = 0; wall[i] = N.d[i] ? 0 : 1; }
const ST = B.d.slice();
const [PFX, PFY] = S.fire, pr = Math.max(10, Math.round(26 * u)), LV = 4, halo = [];
for (let y = Math.max(oy0, PFY - pr); y < Math.min(hz, PFY + pr); y++) for (let x = Math.max(ox0, PFX - pr); x < Math.min(ox1, PFX + pr); x++) {
const i = y * W + x; if (!vis[i]) continue;
const dd = Math.hypot(x + 0.5 - PFX, y + 0.5 - PFY); if (dd > pr * 1.1) continue;
const cs = [];
for (let l = 0; l < LV; l++) {
const hk = Math.max(0, 1 - dd / (pr * (0.92 + l * 0.06)));
let c = ST[i];
if (hk > 0) c = mx(c, P.haze, hk * hk * 0.5);
if (hk > 0.6) c = mx(c, P.fire[0], (hk - 0.6) * 0.45);
cs.push(c);
}
halo.push(i, cs);
}
const quay = S.lights.slice(0, 9);
const [LNX, LNY] = S.lantern;
const MX = S.MX;
const GL1 = mix(P.water[4], P.moon[1], 0.22), GL2 = mix(P.moon[1], P.water[4], 0.4);
const R1 = [mix(P.fire[0], P.water[3], 0.6), mix(P.fire[1], P.water[3], 0.32)], R2 = [mix(P.fire[0], P.water[2], 0.4), P.fire[1]];
const qref = [0, 1, 2, 3, 4, 5, 6].map(k => mix(P.fire[1], P.water[3], 0.5 + k * 0.05));
const halfSky = P.sky[3];
const okSky = (x, y) => x >= 0 && x < W && y >= 0 && y < hz && vis[y * W + x] === 1;
const hs = home_ibis_hash;
const dyn = (out, t, live) => {
const d = out.d;
home_ibis_water(d, W, hz, wy, ox0, ox1, t, P, wm, 1, 0.64, 0.14, 1);
for (let y = hz + 1; y < wy; y++) {
const k = (y - hz) / (wy - hz), hw = 1.5 + k * ww * 0.06, row = y * W;
const drift = Math.floor(t / (560 - k * 220)) * ((y & 1) ? 1 : -1);
for (let x = Math.max(0, Math.floor(MX - hw)); x <= MX + hw && x < W; x++) {
if (!wm[row + x]) continue;
const e = Math.abs(x + 0.5 - MX) / hw, h = hs(Math.floor((x + drift) / 2), y, 41);
if (h > 0.45 + e * 0.5) d[row + x] = h > 0.82 + e * 0.12 ? GL2 : GL1;
}
}
const refl = (sx, ya, yb, cols, wide, sp) => {
for (let y = ya; y < yb; y++) {
const k = (y - ya) / Math.max(1, yb - ya), hw = 0.5 + k * wide;
const wob = Math.round(Math.sin(y * 1.7 + t / 300) * (0.4 + k));
if (((y * 7 + Math.floor(t / sp) * 3) % 5) >= 2) continue;
for (let x = Math.round(sx - hw + wob); x <= Math.round(sx + hw + wob); x++) if (x >= 0 && x < W && wm[y * W + x]) d[y * W + x] = k < 0.3 ? cols[1] : cols[0];
}
};
refl(PFX, hz + 1, wy - 1, R1, 2.2, 330);
refl(LNX + 1, Math.max(hz + 1, wy - Math.round((wy - hz) * 0.3)), wy, R2, 1.2, 280);
const ff = [0, 1, 2, 1, 0, 2, 1, 0, 1][Math.floor(t / 120) % 9];
const lvl = Math.max(0, Math.min(LV - 1, Math.round(1.5 + 1.5 * Math.sin(t / 2600 * Math.PI) + (ff === 2 ? 0.5 : 0))));
for (let n = 0; n < halo.length; n += 2) d[halo[n]] = halo[n + 1][lvl];
const fp = (x, y, c) => { if (x >= 0 && x < W && y >= 0 && y < H && vis[y * W + x]) d[y * W + x] = c; };
fp(PFX - 1, PFY + 1, P.fire[1]); fp(PFX, PFY + 1, P.fire[2]); fp(PFX + 1, PFY + 1, P.fire[1]);
fp(PFX - 1 + (ff === 2 ? 1 : 0), PFY, P.fire[3]); fp(PFX + (ff === 1 ? 0 : 1) - 1, PFY, P.fire[2]); fp(PFX, PFY - 1, ff ? P.fire[2] : P.fire[1]);
if (ff === 2) fp(PFX, PFY - 2, P.fire[1]);
quay.forEach(([qx, qy], i) => {
const tw = Math.floor(t / (190 + i * 41) + i * 3) % 7;
fp(qx, qy, tw === 0 ? P.fire[0] : P.fire[1]);
for (let y = hz + 1; y < hz + 4 + (i % 3) * 2; y++) {
if (((y + Math.floor(t / 300) + i) % 3) === 0) continue;
const x = qx + Math.round(Math.sin(y * 1.9 + t / 340 + i) * 0.7);
if (x >= 0 && x < W && wm[y * W + x]) d[y * W + x] = qref[Math.min(6, y - hz)];
}
});
const lf = [0, 1, 0, 0, 1, 2, 0][Math.floor(t / 150) % 7];
for (let x = LNX - 1; x <= LNX + 1; x++) { fp(x, LNY, P.hull[2]); fp(x, LNY + 1, P.fire[1]); fp(x, LNY + 2, lf === 2 ? P.fire[0] : P.fire[1]); fp(x, LNY + 3, P.hull[2]); }
fp(LNX, LNY + 1, lf === 1 ? P.fire[2] : P.fire[3]); fp(LNX, LNY + 2, P.fire[2]); fp(LNX, LNY - 1, P.hull[1]);
S.stars.forEach(([sx, sy, br], i) => { const ph = Math.floor(t / (700 + i * 53) + i * 2) % 6; fp(sx, sy, ph === 0 ? (br ? '#3c4868' : halfSky) : ph === 3 && br ? '#c4cce0' : (br ? '#8a96b8' : '#3c4868')); });
for (const [fx_, fy_, sd] of lamps) {
const fl = [0, 1, 0, 0, 1, 2, 0, 1][Math.floor(t / 130 + (sd < 0 ? 3 : 0)) % 8];
for (let y = fy_ - 4; y <= fy_; y++) for (let x = fx_ - 1; x <= fx_ + 1; x++) d[y * W + x] = ST[y * W + x];
out.p(fx_, fy_, P.flame[1]).p(fx_, fy_ - 1, P.flame[3]).p(fx_, fy_ - 2 - (fl ? 1 : 0), fl === 2 ? P.flame[1] : P.flame[2]).p(fx_ - sd, fy_ - 1, P.flame[0]);
if (fl === 1) out.p(fx_, fy_ - 2, P.flame[2]);
}
if (!live) return;
home_ibis_birds(out, t, 26000, ox0, ox1, oy0 + Math.round((hz - oy0) * 0.3), Math.round((hz - oy0) * 0.2), P.hull[0], okSky);
for (const [fx_, fy_] of lamps) for (let i = 0; i < 14; i++) {
const sp = 12000 + i * 1300, k = ((t / sp + (i * 0.618) % 1) % 1), dy = 4 + k * LR * 1.3;
const half = 5 + dy * 0.55, q = ((i * 0.381) % 1) * 1.6 - 0.8 + Math.sin(t / (2600 + i * 300) + i) * 0.12;
const x = Math.round(fx_ + q * half), y = Math.round(fy_ + dy + Math.sin(t / (1900 + i * 210) + i * 2) * 1.5);
if (x < 0 || x >= W || y >= H || !wall[y * W + x]) continue;
const wink = 0.55 + 0.45 * Math.sin(t / 420 + i * 1.7);
const a = 0.75 * (1 - Math.abs(q) * 0.6) * Math.exp(-dy / (LR * 1.1)) * wink * Math.min(1, k * 8, (1 - k) * 8);
if (a > 0.1) out.p(x, y, mx(ST[y * W + x], P.flame[3], a));
}
};
dyn(B, 0, false);
return { base: B, fx: t => { const O = Layer(W, H); dyn(O, t, true); return O; } };
}
function home_ibis_game(W, H) {
const Math = home_ibis_Math;
const P = ibis_P, u = H / 270, qv = home_ibis_qv, mx = home_ibis_mx;
const hz = Math.round(H * 0.57);
const B = Layer(W, H), d = B.d;
const PX = Math.round(Math.max(20 * u, Math.min(W * 0.13, 66 * u))), ps = Math.max(0.7, 1.5 * u);
const MX = Math.round(W - Math.max(30 * u, W * 0.12)), MY = Math.round(H * 0.15), mr = Math.max(2.6, 3.8 * u);
const calm0 = Math.round(W * 0.27), calm1 = Math.round(W * 0.73);
for (let y = 0; y < hz; y++) { const v = Math.min(1, Math.pow(y / hz, 1.25) * 0.9); for (let x = 0; x < W; x++) d[y * W + x] = qv(v, P.sky, x, y, 0.5); }
const rc = rnd(23);
for (let i = 0; i < 5; i++) {
const cy = Math.round(MY - 12 * u + rc() * hz * 0.5), cl = Math.round((30 + rc() * 80) * u), c0 = Math.round(MX - cl * (0.1 + rc() * 0.9));
for (let j = 0; j < 2; j++) for (let x = c0 + j * 5; x < c0 + cl - j * 9; x++) {
if (x < 0 || x >= W || cy + j < 0 || cy + j >= hz) continue;
const y = cy + j, near = Math.exp(-Math.abs(x - MX) / (50 * u));
if (j === 0 || dith(x, y)) d[y * W + x] = mix(d[y * W + x], P.moon[0], 0.07 + 0.15 * near);
}
}
glow(B, MX, MY, [[mr * 5.5, P.moon[0], 0.12], [mr * 2.8, P.moon[0], 0.15]]);
B.ell(MX, MY, mr, mr, P.moon[2]).ell(MX - mr * 0.5, MY - mr * 0.3, mr * 0.88, mr * 0.88, mix(P.sky[1], P.moon[0], 0.28));
B.p(MX + Math.round(mr * 0.5), MY - Math.round(mr * 0.4), P.moon[1]);
const rs = rnd(15), stars = [];
for (let i = 0; i < Math.round(W * hz / 230); i++) {
const x = Math.floor(rs() * W), y = Math.floor(Math.pow(rs(), 1.7) * (hz - 14)), side = x < calm0 || x > calm1, br = rs() < 0.25 && side;
if (Math.hypot(x - MX, y - MY) < mr * 6) continue;
d[y * W + x] = br ? '#8a96b8' : side ? '#3c4868' : '#2e3958';
if (i % 4 === 0 && side) stars.push([x, y, br]);
}
home_ibis_water(d, W, hz, H, 0, W, 0, P, null, 0.65, 0.55, 0.05, 2.2, calm0, calm1);
const snap = d.slice();
const rt = rnd(19), lights = [], shoreC = mix(P.shore, P.sky[3], 0.22), shoreT = mix(P.shore2, P.sky[3], 0.3);
for (let x = 0; x < W;) {
const w = 3 + Math.floor(rt() * 10), h = 1 + Math.floor(rt() * 3.2 * u + rt() * 1.4);
for (let i = 0; i < w && x + i < W; i++) for (let y = hz - h; y < hz; y++) d[y * W + x + i] = y === hz - h && h > 2 ? shoreT : shoreC;
if (rt() < 0.34 && (x < calm0 || x > calm1)) lights.push([x + Math.floor(w / 2), hz - 1 - Math.floor(rt() * Math.min(2, h))]);
x += w;
}
const [PFX, PFY] = home_ibis_pharos(B, PX, hz, ps, P, -1);
const RH = Math.round(Math.max(30, H * 0.42));
for (let y = Math.max(0, PFY - RH); y < hz; y++) for (let x = Math.max(0, PFX - RH); x < Math.min(W, PFX + RH); x++) {
const dd = Math.hypot(x + 0.5 - PFX, (y + 0.5 - PFY) * 1.25), k = 1 - dd / RH;
if (k <= 0) continue;
const i = y * W + x;
d[i] = mx(d[i], P.haze, k * k * 0.4);
if (k > 0.55) d[i] = mx(d[i], P.fire[0], (k - 0.55) * 0.3);
}
for (const [fx_, sc] of [[0.25, 0.9], [0.47, 0.6], [0.64, 0.75]]) {
const x = Math.round(W * fx_), hl = Math.max(4, Math.round(24 * u * sc)), mh = Math.round(22 * u * sc), c = mix(P.hull[1], P.sky[2], 0.35);
B.rect(x, hz + 1, hl, Math.max(1, Math.round(2 * u * sc)), c).p(x - 1, hz, c).p(x + hl, hz, c);
B.rect(x + Math.round(hl * 0.55), hz + 1 - mh, 1, mh, c).rect(x + Math.round(hl * 0.2), hz + 3 - mh, Math.round(hl * 0.7), 1, c);
}
const s = Math.max(0.8, 2.1 * u), SX = Math.round(W - Math.max(40 * u, W * 0.2)), SY = H - Math.round(H * 0.07);
const [LNX, LNY] = home_ibis_ship(B, SX, SY, s, P, Math.round(H * 0.045), 0, W + 60, -1);
{
const ax = Math.round(SX + 9 * s), ay = SY - Math.round(10 * s) - Math.round(3 * s), bx2 = Math.round(SX - 3 * s), by2 = SY + Math.round(5 * s);
B.line(ax, ay, bx2, by2, P.hull[1], s > 1.4 ? 2 : 1);
for (let i = 0; i < Math.round(6 * s); i++) { const k = i / Math.round(6 * s); B.line(Math.round(bx2 + 1 + k * 2 * s * 0.6), Math.round(by2 - 1 - k * 4 * s * 0.6) + 2, Math.round(bx2 - 1 + k * 2 * s * 0.6), Math.round(by2 - k * 4 * s * 0.6) + 3, P.hull[0]); }
B.line(ax, ay - 1, Math.round(ax - (ax - bx2) * 0.3), Math.round(ay - 1 + (by2 - ay) * 0.3), home_ibis_RIM);
}
const qy = H - Math.round(H * 0.16), qx1 = Math.round(Math.max(22 * u, Math.min(W * 0.12, 64 * u))), n31 = home_ibis_noise(31), hs0 = home_ibis_hash;
const qwl = H - Math.max(2, Math.round(H * 0.03));
const QL = [Math.round(qx1 * 0.66), qy - Math.round(24 * u)];   // the lantern
const CH = Math.max(5, Math.round(8 * u));
for (let y = qy; y < qwl; y++) {
const xe = qx1 + Math.round((y - qy) * 0.1), j = y - qy, cj = j - 3, course = Math.floor(cj / CH), cy = cj - course * CH;
for (let x = 0; x < xe; x++) {
const off = Math.floor(hs0(course, 7, 32) * 20), bwid = 13 + Math.floor(hs0(course, 8, 33) * 9), bi = Math.floor((x + off) / bwid), bxx = (x + off) - bi * bwid;
const joint = cj > 0 && (cy === 0 || bxx === 0), tone = (hs0(bi, course, 34) - 0.5) * 0.05;
const warm = Math.exp(-Math.hypot(x - QL[0], j * 2) / (16 * u)), wet = Math.max(0, 1 - (qwl - y) / (5 * u + 2));
let v = j === 0 ? 0.52 : j === 1 ? 0.4 : j === 2 ? 0.12 : 0.15 + tone - (joint ? 0.07 : 0) - (cy === 1 ? -0.02 : 0) - j * 0.002 - wet * 0.08;
v += 0.03 * (n31(x, y, 5) - 0.5) + (j < 2 ? warm * 0.2 : warm * 0.08);
if (x === xe - 1 && j > 2) v += 0.1;
let c = qv(v, P.lime, x, y, 0.3);
if (j <= 1 || (x === xe - 1 && j > 2)) c = mx(c, P.moon[1], 0.24 * (1 - warm));
if (warm > 0.3 && j < 2) c = mx(c, P.flame[1], warm * 0.2);
if (wet > 0.3) c = mx(c, '#1c2a26', wet * 0.4);
d[y * W + x] = c;
}
}
const lit = (x, y) => 0.25 + 0.75 * Math.exp(-Math.hypot(x - QL[0], y - QL[1] - 8 * u) / (18 * u));
const cw2 = Math.max(7, Math.round(12 * u)), ch2 = Math.max(5, Math.round(8 * u)), cx0 = Math.max(2, Math.round(qx1 * 0.42) - cw2), WD = P.wood;
for (let y = qy - ch2; y < qy; y++) for (let x = cx0; x < cx0 + cw2; x++) {
const top = y === qy - ch2, side = x === cx0 + cw2 - 1, plank = ((y - qy + ch2) % 3) === 0 && !top, post = x === cx0 || x === cx0 + cw2 - 2;
const v = (top ? 0.8 : side ? 0.62 : 0.42) * lit(x, y) - (plank ? 0.12 : 0) + (post && !top ? 0.06 : 0);
d[y * W + x] = qv(v, WD, x, y, 0.3);
}
const RR = [P.lime[0], P.lime[1], P.pap[0], P.pap[1], P.pap[2], P.pap[3], P.pap[4]];
const end4 = (x, y, v) => {
const n = RR.length - 1, f = Math.max(1, Math.min(n - 1, Math.round(home_ibis_c(v) * n)));
for (const [i, jj, k] of [[1, 0, 1], [2, 0, 1], [0, 1, -1], [1, 1, 0], [2, 1, 0], [3, 1, 1], [0, 2, -1], [1, 2, 0], [2, 2, -3], [3, 2, 1], [1, 3, -1], [2, 3, -1]]) {
const xx = x + i, yy = y + jj; if (xx >= 0 && xx < W && yy >= 0) d[yy * W + xx] = RR[Math.max(0, f + k)];
}
};
const rb = qy - ch2 - 4;
for (let i = 0; i < 3; i++) end4(cx0 + 1 + i * 4, rb, lit(cx0 + i * 4, rb) * 1.25);
for (let i = 0; i < 2; i++) end4(cx0 + 3 + i * 4, rb - 3, lit(cx0 + i * 4, rb) * 1.15);
for (let x = cx0 + 1; x < cx0 + 13 && x < cx0 + cw2 + 1; x++) d[(rb + 2) * W + x] = (x & 1) ? P.reed[0] : P.reed[1];
const AM = ['#1e0f0e', '#361a14', '#55291b', '#7a3e24', '#9a5630'], ah = Math.max(8, Math.round(15 * u)), ab = cx0 - 1;
for (let j = 0; j < ah; j++) {
const k = j / ah, hw = Math.max(1.6, 3 * u), w2 = k < 0.12 ? hw * 0.35 : k < 0.62 ? hw : k < 0.82 ? hw * 0.6 : hw * 0.45, y = qy - 1 - j;
const xc = ab - (1 - k) * 2.5 * u + k * 1.5;
for (let x = Math.floor(xc - w2); x < xc + w2; x++) {
if (x < 0) continue;
const n = (x + 0.5 - xc) / Math.max(0.5, w2), f = Math.max(0, n * 0.6 + Math.sqrt(Math.max(0, 1 - n * n)) * 0.7);
d[y * W + x] = qv((0.2 + 0.85 * f) * lit(x, y), AM, x, y, 0.3);
}
}
const pt = QL[1] + 5;
for (let y = pt; y < qy; y++) { d[y * W + QL[0]] = P.wood[3]; d[y * W + QL[0] + 1] = P.wood[1]; }
for (let x = QL[0] - 2; x <= QL[0] + 2; x++) d[(QL[1] - 1) * W + x] = P.bronze[1];
d[(QL[1] - 2) * W + QL[0]] = P.bronze[2];
for (let y = QL[1]; y < QL[1] + 5; y++) { d[y * W + QL[0] - 2] = P.bronze[1]; d[y * W + QL[0] + 2] = P.bronze[0]; }
for (let x = QL[0] - 2; x <= QL[0] + 2; x++) d[(QL[1] + 5) * W + x] = P.bronze[1];
for (let y = QL[1] - 14; y < qy; y++) for (let x = Math.max(0, QL[0] - 14); x < QL[0] + 15; x++) {
const dd = Math.hypot(x + 0.5 - QL[0], y + 0.5 - QL[1] - 2), k = 1 - dd / (10 * u + 5);
if (k > 0) d[y * W + x] = mx(d[y * W + x], P.flame[1], k * k * 0.16);
}
const bx = qx1 - Math.round(4 * u) - 3, bs = Math.max(3, Math.round(4 * u));
B.rect(bx, qy - bs, bs, bs, P.lime[1]).rect(bx, qy - bs, bs, 1, mix(P.lime[4], P.flame[1], 0.2)).rect(bx + bs - 1, qy - bs + 1, 1, bs - 1, P.lime[0]);
const ks = Math.max(0.6, 1.15 * u), kx0 = qx1 + Math.round(5 * ks), kx1 = kx0 + Math.round(34 * ks), ky = H - Math.round(H * 0.035);
for (let x = kx0; x <= kx1; x++) {
const e = (x - kx0) / (kx1 - kx0), lift = Math.pow(Math.abs(e - 0.5) * 2, 3) * 7 * ks, top = Math.round(ky - 3.5 * ks - lift);
for (let y = top; y <= ky && y < H; y++) d[y * W + x] = y === top ? home_ibis_RIM : y === top + 1 ? P.hull[2] : P.hull[0];
}
const kx = kx0 + 1, kyT = Math.round(ky - 3.5 * ks - 7 * ks);
for (let i = 0; i <= 16; i++) { const k = i / 16, x = Math.round(bx + bs + (kx - bx - bs) * k), y = Math.round(qy - bs + 1 + (kyT + 2 - qy + bs) * k + Math.sin(k * Math.PI) * 3 * u); if (x >= 0 && x < W && y < H) d[y * W + x] = P.rope; }
for (let y = 0; y < hz; y++) for (let x = 0; x < W; x++) {
const e = Math.min(x, W - 1 - x) / (W * 0.1), tp = y / (H * 0.14), k = Math.max(0, 1 - Math.min(e, 1)) * 0.2 + Math.max(0, 1 - Math.min(tp, 1)) * 0.22;
if (k > 0.02) d[y * W + x] = mx(d[y * W + x], P.ink, k);
}
const wm = new Uint8Array(W * H);
const st0 = calm0 + Math.round(W * 0.05), st1 = calm1 - Math.round(W * 0.05);
for (let i = hz * W; i < W * H; i++) { const x = i % W; wm[i] = d[i] === snap[i] && (x < st0 || x >= st1) ? 1 : 0; }
const pr = Math.max(8, Math.round(20 * u)), LV = 4, halo = [], ST = d.slice();
for (let y = Math.max(0, PFY - pr); y < Math.min(hz, PFY + pr); y++) for (let x = Math.max(0, PFX - pr); x < Math.min(W, PFX + pr); x++) {
const dd = Math.hypot(x + 0.5 - PFX, y + 0.5 - PFY); if (dd > pr * 1.1) continue;
const i = y * W + x, cs = [];
for (let l = 0; l < LV; l++) {
const hk = Math.max(0, 1 - dd / (pr * (0.9 + l * 0.07)));
let c = ST[i];
if (hk > 0) c = mx(c, P.haze, hk * hk * 0.45);
if (hk > 0.6) c = mx(c, P.fire[0], (hk - 0.6) * 0.5);
cs.push(c);
}
halo.push(i, cs);
}
const GL1 = mix(P.water[3], P.moon[1], 0.12), GL2 = mix(P.moon[1], P.water[3], 0.62);
const R1 = [mix(P.fire[0], P.water[2], 0.55), mix(P.fire[1], P.water[3], 0.3)], R2 = [mix(P.fire[0], P.water[1], 0.45), mix(P.fire[1], P.water[2], 0.2)];
const okSky = (x, y) => x >= 0 && x < W && y >= 0 && y < hz;
const hs = home_ibis_hash;
const dyn = (out, t, live) => {
const o = out.d;
home_ibis_water(o, W, hz, H, 0, W, t, P, wm, 0.65, 0.55, 0.05, 2.2, calm0, calm1);
for (let y = hz + 1; y < H; y++) {
const k = (y - hz) / (H - hz), hw = 1.5 + k * W * 0.04, row = y * W;
const drift = Math.floor(t / (760 - k * 260)) * ((y & 1) ? 1 : -1);
for (let x = Math.max(0, Math.floor(MX - hw)); x <= MX + hw && x < W; x++) {
if (!wm[row + x]) continue;
const e = Math.abs(x + 0.5 - MX) / hw, h = hs(Math.floor((x + drift) / 2), y, 43);
if (h > 0.6 + e * 0.38) o[row + x] = h > 0.9 + e * 0.08 ? GL2 : GL1;
}
}
const refl = (sx, ya, yb, cols, wide, sp) => {
for (let y = ya; y < yb; y++) {
const k = (y - ya) / Math.max(1, yb - ya), hw = 0.5 + k * wide;
const wob = Math.round(Math.sin(y * 1.3 + t / 420) * (0.4 + k * 1.4));
if (((y * 7 + Math.floor(t / sp) * 3) % 5) >= 2) continue;
for (let x = Math.round(sx - hw + wob); x <= Math.round(sx + hw + wob); x++) if (x >= 0 && x < W && wm[y * W + x]) o[y * W + x] = k < 0.25 ? cols[1] : cols[0];
}
};
refl(PFX, hz + 1, H, R1, 3.5 * u + 1, 420);
refl(LNX + 1, SY + 1, H, R2, 1.5, 360);
const ff = [0, 1, 2, 1, 0, 2, 1, 0, 1][Math.floor(t / 140) % 9];
const lvl = Math.max(0, Math.min(LV - 1, Math.round(1.5 + 1.5 * Math.sin(t / 3200 * Math.PI))));
for (let n = 0; n < halo.length; n += 2) o[halo[n]] = halo[n + 1][lvl];
const fp = (x, y, c) => { if (x >= 0 && x < W && y >= 0 && y < H) o[y * W + x] = c; };
fp(PFX - 1, PFY + 1, P.fire[1]); fp(PFX, PFY + 1, P.fire[2]); fp(PFX + 1, PFY + 1, P.fire[1]);
fp(PFX - 1 + (ff === 2 ? 1 : 0), PFY, P.fire[3]); fp(PFX + (ff === 1 ? 0 : 1) - 1, PFY, P.fire[2]); fp(PFX, PFY - 1, ff ? P.fire[2] : P.fire[1]);
const lf = [0, 1, 0, 0, 1, 2, 0][Math.floor(t / 170) % 7], qf = [1, 0, 0, 2, 0, 1, 0, 0][Math.floor(t / 150) % 8];
for (let x = LNX - 1; x <= LNX + 1; x++) { fp(x, LNY, P.hull[2]); fp(x, LNY + 1, P.fire[1]); fp(x, LNY + 2, lf === 2 ? P.fire[0] : P.fire[1]); fp(x, LNY + 3, P.hull[2]); }
fp(LNX, LNY + 1, lf === 1 ? P.fire[2] : P.fire[3]); fp(LNX, LNY + 2, P.fire[2]); fp(LNX, LNY - 1, P.hull[1]);
for (let y = QL[1]; y < QL[1] + 5; y++) for (let x = QL[0] - 1; x <= QL[0] + 1; x++) fp(x, y, y === QL[1] ? P.fire[0] : P.fire[1]);
fp(QL[0], QL[1] + 2, qf === 1 ? P.fire[2] : P.fire[3]); fp(QL[0], QL[1] + 3, P.fire[2]); fp(QL[0] + (qf === 2 ? 1 : -1), QL[1] + 1, P.fire[2]);
lights.forEach(([qx, qy2], i) => { const tw = Math.floor(t / (230 + i * 47) + i * 3) % 8; fp(qx, qy2, tw === 0 ? mix(P.fire[0], P.shore, 0.4) : mix(P.fire[1], P.shore, 0.25)); });
stars.forEach(([sx, sy, br], i) => { const ph = Math.floor(t / (900 + i * 61) + i * 2) % 7; fp(sx, sy, ph === 0 ? ST[sy * W + sx + (sx + 1 < W ? 1 : -1)] : ph === 3 && br ? '#b0bad2' : ST[sy * W + sx]); });
if (!live) return;
home_ibis_birds(out, t, 30000, 0, W, Math.round(H * 0.08), Math.round(H * 0.08), P.hull[0], okSky);
};
dyn(B, 0, false);
return { base: B, fx: t => { const O = Layer(W, H); dyn(O, t, true); return O; } };
}
return { scene: scene_ibis, door: typeof door_ibis === 'function' ? door_ibis : null, kit: typeof kit_ibis === 'function' ? kit_ibis : null, times: typeof ibis_TIMES === 'object' ? ibis_TIMES : null, home: typeof home_ibis === 'function' ? home_ibis : null };
},
