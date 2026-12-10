classic: () => {
const classic_R = {
sky: ['#0a091d', '#0e0c25', '#130f2d', '#191236', '#20153f', '#281847', '#311b4e', '#3c1e53', '#482157', '#552559', '#62295a', '#702e5a', '#7e3459', '#8c3c58', '#9a4656', '#a75254', '#b26052', '#bc6f52', '#c58055', '#cd925a', '#d4a462', '#dab56c'],
sun: ['#f2dc9c', '#eecb84', '#e9b872', '#e3a266', '#dc8c5f', '#d3775d', '#c8645f', '#b95562', '#a64a64'],
ind: ['#060512', '#0a0919', '#0d0b1f', '#110f28', '#161331', '#1d1a3a', '#242049', '#2c2757', '#363065', '#413a74', '#4a4585', '#5c5499', '#7468ab', '#9584bf', '#b6a3d2'],
floor: ['#07061a', '#0a0820', '#0e0a27', '#130c2e', '#180e35', '#1f113c', '#271443', '#311849', '#3c1d4f', '#4a2354', '#592a58', '#6a325a', '#7b3b5b'],
gridC: ['#120d2a', '#181033', '#1f143e', '#28184a', '#321d57', '#3e2364', '#4b2a71', '#5a327d', '#6a3b88', '#7c4692', '#8f539b', '#a262a2', '#b574a8'],
gridW: ['#2a1235', '#3a173f', '#4c1d48', '#5f2450', '#732c56', '#88365a', '#9c425c', '#ae4f5c', '#bf5f5c', '#cd725d', '#d8885f', '#e09f66', '#e6b470'],
tile: ['#231c2c', '#3a2f3a', '#56494d', '#75675f', '#8f806c', '#a89878', '#c4b696', '#d6c9aa', '#e2d6b8', '#eee5cc', '#f7f0de'],
gold: ['#1e1408', '#33220c', '#4e3412', '#6c4818', '#8c5e1f', '#ac772a', '#c99138', '#e2ad4c', '#f3c463', '#ffd27a', '#ffe4a8'],
gem: ['#0b1d2a', '#12344a', '#1a4e66', '#2a82ad', '#58c6e2', '#a8ecfa'],
star: ['#3c3866', '#5e5890', '#8a84b8', '#bdb6de', '#ece6ff', '#fff4dc'],
pow: ['#6fe3ff', '#f06bff', '#ff7a2a', '#ff6b7d', '#c48bff', '#9cff6b'],
ink: '#231c2c',
};
const classic_cache = new Map();
function classic_memo(key, fn) {
let v = classic_cache.get(key);
if (v === undefined) { if (classic_cache.size > 120) classic_cache.clear(); v = fn(); classic_cache.set(key, v); }
return v;
}
const classic_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const classic_BO = Float32Array.from(classic_B4, b => (b + 0.5) / 16 - 0.5);
function classic_q(ramp, v, x, y, d) {
const n = ramp.length - 1;
let f = v * n + 0.5;
if (d) f += classic_BO[((y & 3) << 2) | (x & 3)] * d;
return ramp[f < 1 ? 0 : f >= n ? n : f | 0];
}
const classic_hash = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const classic_cl = (v, a, b) => v < a ? a : v > b ? b : v;
function classic_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
function classic_side(x, y, w, h) {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 1 - y), e = Math.min(ex, ey);
return [e, ey === e ? (y < h / 2 ? 't' : 'b') : (x < w / 2 ? 'l' : 'r'), ex, ey];
}
function classic_kPanel() {
const I = classic_R.ind, N = 40, C = 10;
return classic_kp(N, N, (x, y) => {
const [e, s, ex, ey] = classic_side(x, y, N, N);
if (ex + ey < 2) return null;
if (e === 0 || ex + ey === 2) return I[0];
const T = s === 't', B = s === 'b', Lf = s === 'l';
if (e === 1) return T ? I[11] : B ? I[5] : Lf ? I[9] : I[7];
if (e === 2) return T ? I[8] : B ? I[4] : Lf ? I[7] : I[6];
if (e === 3) return I[1];
if (e === 4) return T ? I[1] : B ? I[6] : Lf ? I[2] : I[4];
if (ey === 5 && y < N / 2) return I[2];
if ((ex === 6 && ey >= 6 && ey <= 8) || (ey === 6 && ex >= 6 && ex <= 8)) return I[6];
const gx = x >= C && x < N - C && (x - C) % 10 === 4, gy = y >= C && y < N - C && (y - C) % 10 === 4;
if (gx && gy) return I[5];
if (gx || gy) return I[4];
return I[3];
});
}
function classic_kCase() {
const I = classic_R.ind, Gd = classic_R.gold, Gm = classic_R.gem, N = 48, C = 15;
return classic_kp(N, N, (x, y) => {
const [e, s, ex, ey] = classic_side(x, y, N, N);
if (ex + ey < 2) return null;
const dx = ex - 3, dy = ey - 3, m = Math.abs(dx) + Math.abs(dy);
if (m <= 3 && ex >= 1 && ey >= 1) {
if (m === 3) return Gd[2];
const gx = x < N / 2 ? dx : -dx, gy = y < N / 2 ? dy : -dy; // facets lit from the top left, whichever corner
if (m === 0) return Gm[5];
if (gy < 0 || (gy === 0 && gx < 0)) return m === 1 ? Gm[5] : Gm[4];
return m === 1 ? Gm[3] : Gm[2];
}
if (e === 0 || ex + ey === 2) return I[0];
const T = s === 't', B = s === 'b', Lf = s === 'l';
if (e === 1) return T ? Gd[9] : B ? Gd[5] : Lf ? Gd[8] : Gd[6];
if (e === 2) return T ? Gd[7] : B ? Gd[4] : Lf ? Gd[6] : Gd[5];
const along = (s === 't' || s === 'b') ? x : y, mid = along >= C && along < N - C;
if (e === 3) return mid && (along - C) % 6 === 3 ? (T || Lf ? Gd[8] : Gd[6]) : T ? Gd[4] : Gd[3];
if (e === 4) return T ? Gd[3] : B ? Gd[7] : Lf ? Gd[5] : Gd[4];
if (e === 5) return I[0];
if (e === 6) return T ? I[1] : B ? Gd[3] : Lf ? I[2] : I[4];
if (e === 7 && T) return I[2];
if (e === 7 && B) return '#2a1d30';
const gx = x >= C && x < N - C && (x - C) % 9 === 5, gy = y >= C && y < N - C && (y - C) % 9 === 5;
if (gx && gy) return I[5];
if (gx || gy) return I[4];
return I[3];
});
}
function classic_kSlot(on) {
const I = classic_R.ind, Gd = classic_R.gold, N = 28;
const g1 = '#4a3042', g2 = '#2c2142';
return classic_kp(N, N, (x, y) => {
const [e, s, ex, ey] = classic_side(x, y, N, N);
if (ex + ey < 2) return null;
if (e === 0 || ex + ey === 2) return on ? Gd[1] : I[0];
const T = s === 't', B = s === 'b', Lf = s === 'l';
if (on) {
if (e === 1) return T ? Gd[10] : B ? Gd[5] : Lf ? Gd[8] : Gd[6];
if (e === 2) return T ? Gd[8] : B ? Gd[4] : Lf ? Gd[6] : Gd[5];
if (e === 3) return Gd[2];
if (e === 4) return T ? I[2] : B ? Gd[6] : Lf ? Gd[4] : Gd[3];
if (e === 5) return g1;
if (e === 6) return g2;
return I[5];
}
if (e === 1) return T ? I[10] : B ? I[4] : Lf ? I[8] : I[6];
if (e === 2) return T ? I[7] : B ? I[4] : Lf ? I[6] : I[5];
if (e === 3) return I[1];
if (e === 4) return T ? I[1] : B ? I[7] : Lf ? I[3] : I[5];
return ey === 5 && T ? I[3] : I[4];
});
}
function classic_kTag() {
const Tl = classic_R.tile, w = 16, h = 12;
return classic_kp(w, h, (x, y) => {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 1 - y);
if (ex + ey < 1) return null;
if (ex === 0 || ey === 0 || ex + ey === 1) return Tl[0];
if (y === h - 2) return Tl[3];
if (y === h - 3) return Tl[5];
if (y === 1) return Tl[10];
if (x === 1) return Tl[9];
if (x === w - 2) return Tl[7];
return Tl[8];
});
}
function classic_kTab(on) {
const I = classic_R.ind, Tl = classic_R.tile, w = 24, h = 17;
return classic_kp(w, h, (x, y) => {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 1 - y);
if (ex + ey < 2) return null;
if (ex === 0 || ey === 0 || ex + ey === 2) return on ? Tl[0] : I[0];
if (on) {
if (y >= h - 4) return [Tl[5], Tl[4], Tl[3]][y - (h - 4)];
if (y === 1) return Tl[10];
if (x === 1) return Tl[9];
if (x === w - 2) return Tl[7];
return Tl[8];
}
if (y >= h - 4) return [I[4], I[3], I[2]][y - (h - 4)];
if (y === 1) return Tl[6];
if (y === 2) return I[9];
if (x === 1) return I[8];
if (x === w - 2) return I[5];
return I[7];
});
}
function classic_kBtn() {
const Tl = classic_R.tile, I = classic_R.ind, w = 24, h = 18;
return classic_kp(w, h, (x, y) => {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 2 - y);
if (y === h - 1) return x > 1 && x < w - 2 ? I[0] : null;
if (ex + ey < 2) return null;
if (ex === 0 || ey === 0 || ex + ey === 2) return Tl[0];
if (y >= h - 6) return [Tl[5], Tl[4], Tl[3], Tl[2]][y - (h - 6)];
if (y === 1) return Tl[10];
if (x === 1) return Tl[9];
if (x === w - 2) return Tl[7];
return y < 6 ? Tl[9] : Tl[8];
});
}
function classic_kTrim() {
const I = classic_R.ind, Gd = classic_R.gold, w = 32, h = 9;
return classic_kp(w, h, (x, y) => [I[0], I[11], I[8], I[6], x % 16 === 8 ? Gd[8] : Gd[5], I[5], I[3], I[0], dith(x, y) ? I[0] : null][y]);
}
function classic_kShelf() {
const I = classic_R.ind, w = 32, h = 10;
return classic_kp(w, h, (x, y) => {
const div = x % 16 === 0;
return [div ? I[9] : I[11], div ? I[6] : I[9], div ? I[5] : I[8], I[6], I[1], I[5], I[5], I[4], I[0], dith(x, y) ? I[0] : null][y];
});
}
function classic_kWall() {
const I = classic_R.ind, N = 96, P = 12, ABC = 'AEIORSTLNDWFQZ';
return classic_kp(N, N, (x, y) => {
const cx = Math.floor(x / P), cy = Math.floor(y / P), u = x % P, v = y % P, h = classic_hash(cx, cy, 77);
const ghost = h < 0.13;
if (u === P - 1 || v === P - 1) return I[1];
if (v === 0) return ghost ? I[4] : I[3];
if (u === 0) return ghost ? I[3] : I[2];
if (ghost && h < 0.05) {
const g = GLYPH[ABC[Math.floor(classic_hash(cx, cy, 78) * ABC.length)]], gx = u - 4, gy = v - 3;
if (g && gx >= 0 && gy >= 0 && gx < g[0].length && gy < 5 && g[gy][gx] === '1') return I[5];
}
return ghost ? I[3] : I[2];
});
}
function kit_classic() {
return classic_memo('kit', () => ({
wall: { L: classic_kWall(), cut: 0 },
trim: { L: classic_kTrim(), cut: 0 },
shelf: { L: classic_kShelf(), cut: 0 },
slot: { L: classic_kSlot(0), cut: 8 },
slotOn: { L: classic_kSlot(1), cut: 8 },
tag: { L: classic_kTag(), cut: [3, 3, 4, 3] },
case: { L: classic_kCase(), cut: 15 },
panel: { L: classic_kPanel(), cut: 10 },
tab: { L: classic_kTab(0), cut: 6 },
tabOn: { L: classic_kTab(1), cut: 6 },
btn: { L: classic_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#ece8f4', dim: '#9a95c6', title: '#ffd27a', price: '#231c2c', tab: '#d9d0c0', tabOn: '#231c2c', btn: '#231c2c', accent: '#ff8d5e' },
}));
}
function home_classic_geom(W, H, game) {
const tall = H > W * 1.2;
const HZ = Math.round(H * (tall ? 0.6 : 0.64));
const FH = H - HZ;
const u = Math.max(0.36, Math.min(H, W * 0.75) / 270);
const sunR = Math.max(16, Math.round(Math.min(H * 0.27, W * 0.3)));
return {
W, H, HZ, FH, u, game, cx: W / 2,
sunR, sunCY: HZ - Math.round(sunR * 0.42),
A: FH * 1.7, Sb: Math.max(16, FH * 0.62),
B: Math.max(8, Math.round(24 * u)),
T: game ? 9000 : 4200,
};
}
function home_classic_skyRow(y, G) {
const t = classic_cl(y / G.HZ, 0, 1), h = (G.HZ - y) / G.HZ;
if (G.game) return [0.03 + 0.2 * Math.pow(t, 2.4) + 0.05 * Math.exp(-Math.pow(h / 0.06, 2)), 0.1 * Math.pow(t, 5)];
return [0.02 + 0.6 * Math.pow(t, 1.8) + 0.12 * Math.exp(-Math.pow(h / 0.07, 2)), 0.28 * Math.exp(-Math.pow(h / 0.55, 2) * 1.6)];
}
function home_classic_skyCol(x, G) {
const dx = (x - G.cx) / (G.W * (G.game ? 0.6 : 0.5));
return Math.exp(-dx * dx * (G.game ? 2 : 1.1));
}
function home_classic_skyField(G) {
const { W, HZ } = G, sv = new Float32Array(W * HZ), ex = new Float32Array(W);
for (let x = 0; x < W; x++) ex[x] = home_classic_skyCol(x, G);
for (let y = 0; y < HZ; y++) { const [a, b] = home_classic_skyRow(y, G), o = y * W; for (let x = 0; x < W; x++) sv[o + x] = a + b * ex[x]; }
return sv;
}
function home_classic_gap(y, G) {
const y0 = G.sunCY - G.sunR * 0.12, D = G.HZ - y0;
if (y < y0) return 0;
const p = (y + 0.5 - y0) / D, n = 5, f = (p * n) % 1;
return f > 1 - (0.16 + 0.42 * p) ? 1 : 0;
}
const home_classic_CLOUDS = [
[0.5, 0.06, 0.15, 8], [0.7, 0.16, 0.19, 7], [0.84, 0.03, 0.1, 6], [0.35, 0.2, 0.08, 5],
[0.56, 0.93, 0.16, 8], [0.74, 0.81, 0.18, 7], [0.88, 0.98, 0.09, 6], [0.4, 0.84, 0.08, 5],
];
function home_classic_clouds(sk, cm, G) {
const { W, HZ, u } = G;
home_classic_CLOUDS.forEach(([fy, fx, hl, th], k) => {
const rr = rnd(100 + k), yb = Math.round(HZ * fy), xc = W * fx, len = W * hl, t = Math.max(2, th * Math.max(0.6, u));
const parts = [[xc, len, t, yb, k]];
const n = 1 + Math.floor(rr() * 2);
for (let i = 0; i < n; i++) parts.push([xc + (rr() - 0.5) * len * 0.9, len * (0.2 + rr() * 0.25), t * (0.7 + rr() * 0.4), yb - Math.round(t * 0.45), k * 10 + i + 1]);
const x0 = Math.max(0, Math.floor(xc - len * 1.5)), x1 = Math.min(W - 1, Math.ceil(xc + len * 1.5));
for (let x = x0; x <= x1; x++) {
let top = 1e9, bot = -1e9;
for (const [pc, pl, pt, pb, ps] of parts) {
const s = Math.abs(x + 0.5 - pc) / pl; if (s >= 1) continue;
const wl = (12 + (ps % 4) * 4) * Math.max(0.6, u), ph = (x + ps * 13) / wl, li = Math.floor(ph), f = ph - li;
const lump = 0.4 + (0.3 + 0.45 * classic_hash(li, ps, 31)) * Math.sqrt(Math.max(0, 1 - (2 * f - 1) * (2 * f - 1)));
const tt = Math.round(pt * Math.pow(1 - s * s, 0.5) * lump);
if (tt < 1) continue;
top = Math.min(top, pb - tt + 1); bot = Math.max(bot, pb);
}
if (bot < top) continue;
const side = Math.exp(-Math.pow((x - G.cx) / (W * 0.45), 2)), hgt = Math.max(1, bot - top);
for (let y = Math.max(0, top); y <= Math.min(HZ - 1, bot); y++) {
const i = y * W + x, q = (bot - y) / hgt, warm = 0.15 + 0.06 * (y / HZ) + 0.05 * side;
sk[i] = sv0(i) + warm * Math.pow(1 - q, 1.6) - 0.08 * q; cm[i] = 1;
}
}
});
function sv0(i) { return G.sv[i] - (home_classic_gap(Math.floor(i / W), G) ? 0.05 : 0); }
}
function home_classic_build(W, H, game) {
const R = classic_R, G = home_classic_geom(W, H, game);
const { HZ, FH, cx, u } = G;
const L = Layer(W, H), d = L.d;
const occ = new Uint8Array(W * H); // 0 sky, 1 far range, 2 mesas, 3 near towers, 4 floor, 5 sun
const sv = home_classic_skyField(G), hz = new Float32Array(W);
for (let x = 0; x < W; x++) hz[x] = sv[(HZ - 1) * W + x];
G.sv = sv; G.hz = hz;
const sk = sv.slice(), cm = new Uint8Array(W * HZ);
if (!game) {
for (let y = 0; y < HZ; y++) if (home_classic_gap(y, G)) for (let x = 0; x < W; x++) sk[y * W + x] -= 0.05;
home_classic_clouds(sk, cm, G);
}
for (let y = 0; y < HZ; y++) for (let x = 0; x < W; x++) d[y * W + x] = classic_q(R.sky, sk[y * W + x], x, y, 0.9);
if (!game) {
const { sunCY, sunR } = G, top = sunCY - sunR;
for (let y = Math.floor(top); y < HZ; y++) {
if (y < 0 || home_classic_gap(y, G)) continue;
const dy = y + 0.5 - sunCY, half = Math.sqrt(Math.max(0, sunR * sunR - dy * dy));
const s = (y + 0.5 - top) / (HZ - top);
for (let x = Math.ceil(cx - half - 0.5); x <= Math.floor(cx + half - 0.5); x++) {
if (x < 0 || x >= W) continue;
const i = y * W + x;
if (cm[i]) { d[i] = classic_q(R.sun, s + (sk[i] < sv[i] ? 0.25 : -0.1), x, y, 0.6); occ[i] = 5; continue; }
d[i] = classic_q(R.sun, s * 0.98, x, y, 0.9); occ[i] = 5;
}
}
}
const ridge = new Int16Array(W);
for (let x = 0; x < W; x++) {
const e = Math.abs(x - cx) / (W / 2);
const n = Math.sin(x * 0.083 + 1.3) * 0.5 + Math.sin(x * 0.029 + 0.4) * 0.9 + Math.abs(Math.sin(x * 0.17)) * 0.5 + (classic_hash(x >> 1, 3, 9) - 0.5) * 0.25;
ridge[x] = Math.round(HZ - Math.max(0.5, u) * (2 + 30 * Math.pow(e, 2.4) + 5 * n * (0.25 + e)));
}
for (let x = 0; x < W; x++) {
const toSun = x < cx ? 1 : -1, lit = ridge[x + toSun] !== undefined && ridge[x + toSun] > ridge[x];
for (let y = Math.max(0, ridge[x]); y < HZ; y++) {
const i = y * W + x, base = hz[x] * (game ? 0.62 : 0.74);
let v = base - (y - ridge[x]) * 0.003;
if (y === ridge[x]) v += game ? 0.03 : 0.08;
else if (lit && y - ridge[x] < 3 && !game) v += 0.03;
d[i] = classic_q(R.sky, v, x, y, 0.6); occ[i] = 1;
}
}
const T = home_classic_towers(G);
const shd = new Float32Array(W * H);
for (const [xa, xb, g] of T.wedges) {
const ra = (xa - cx) / (g - HZ), rb = (xb - cx) / (g - HZ);
for (let y = g - 1; y < H; y++) {
const lo = Math.floor(cx + ra * (y - HZ)) - 1, hi = Math.ceil(cx + rb * (y - HZ)) + 1;
for (let x = Math.max(0, lo); x <= Math.min(W - 1, hi); x++) {
const r = (x + 0.5 - cx) / (y - HZ), m = Math.min(r - ra, rb - r) * (y - HZ);
let s = m >= 1 ? 1 : m >= 0 ? 0.6 : m > -1 ? (dith(x, y) ? 0.4 : 0) : 0;
s *= 0.55 + 0.45 * Math.exp(-(y - g) / (FH * 0.5));
if (y < g + 2 && x >= xa - 1 && x <= xb) s = 1;
shd[y * W + x] = Math.max(shd[y * W + x], s);
}
}
}
G.shd = shd;
const fr = new Float32Array(FH + 1);
for (let r = 0; r <= FH; r++) { const z = r / FH; fr[r] = 0.04 + (game ? 0.42 : 0.72) * Math.pow(1 - z, 12) + (r === 1 ? 0.22 : r === 2 ? 0.1 : r === 3 ? 0.04 : 0) * (game ? 0.5 : 1); }
G.fr = fr;
for (let y = HZ; y < H; y++) {
const r = y - HZ, z = r / FH;
const v0 = fr[r];
let rw = 0, ri = 0, dash = false;
if (!game && z < 0.5 && r >= 1) {
rw = G.sunR * (0.95 - 0.6 * z) * (0.8 + 0.35 * classic_hash(r, 0, 3));
ri = Math.pow(1 - z / 0.5, 1.4);
dash = classic_hash(r, 1, 4) < 0.78 - z && !home_classic_gap(HZ - r * 1.6, G);
}
for (let x = 0; x < W; x++) {
const i = y * W + x;
let v = v0;
if (dash) {
const q = Math.abs(x + 0.5 - cx) / rw;
if (q < 1 && classic_hash((x + r * 7) >> 2, r, 5) < 0.82) v += 0.62 * ri * (1 - q * q);
}
v *= 1 - 0.65 * shd[i];
d[i] = classic_q(R.floor, v, x, y, 0.9); occ[i] = 4;
}
}
for (let x = 0; x < W; x++) d[HZ * W + x] = classic_q(R.sky, hz[x] + (game ? 0.04 : 0.1), x, HZ, 0.6);
const vl = new Uint8Array(W * H);
const J = Math.ceil(W / G.Sb * 3) + 2;
for (let j = -J; j <= J; j++) {
for (let y = HZ + 1; y < H; y++) {
const dy = y - HZ, xa = cx + j * G.Sb * dy / FH, xb = cx + j * G.Sb * (dy + 1) / FH;
if ((xa < -2 && xb < -2) || (xa > W + 1 && xb > W + 1)) continue;
const p = G.Sb * dy * dy / (FH * Math.sqrt(dy * dy + (xa - cx) * (xa - cx)));
const a = classic_cl((p - 1.2) / 5, 0, 1);
if (a <= 0.02) continue;
let lo = Math.round(Math.min(xa, xb)), hi = Math.round(Math.max(xa, xb));
if (hi > lo) hi -= 1;
for (let x = Math.max(0, lo); x <= Math.min(W - 1, hi); x++) {
const i = y * W + x;
vl[i] = 1;
d[i] = home_classic_lineCol(x, y, home_classic_lineV(y, a, G) * (1 - 0.55 * shd[i]), G);
}
}
}
home_classic_drawBlocks(L, occ, T.far, 2, G);
home_classic_drawBlocks(L, occ, T.mid, 2, G);
home_classic_drawBlocks(L, occ, T.near, 3, G);
const stars = [], rs = rnd(17 + (game ? 5 : 0));
const nStars = Math.round(W * HZ / (game ? 330 : 420));
for (let i = 0; i < nStars; i++) {
const x = Math.floor(rs() * W), y = Math.floor(Math.pow(rs(), 1.3) * HZ * 0.82), b = rs();
const j = y * W + x;
if (occ[j] || cm[j]) continue;
const v = sk[j];
if (v > (game ? 0.2 : 0.3)) continue;
let k = Math.floor(b * b * b * 4.6 + (game ? 0.2 : 0.6)) - (v > 0.16 ? 1 : 0);
if (k < 0) continue;
k = Math.min(R.star.length - 1, k);
d[j] = R.star[k];
stars.push([x, y, k]);
}
const F = home_classic_fxData(occ, vl, G, stars);
F.base = L; F.mixC = new Map();
return { base: L, fx: (t) => home_classic_fx(t, F, G) };
}
function home_classic_lineV(y, a, G) {
const z = (y - G.HZ) / G.FH, f = G.fr[y - G.HZ] * 0.62, top = (G.game ? 0.2 : 0.4) + (G.game ? 0.1 : 0.34) * z;
return f + (Math.max(f, top) - f) * a;
}
function home_classic_gridRamps() {
const R = classic_R;
return classic_memo('gridM', () => [0, 0.34, 0.67, 1].map(w => R.gridC.map((c, k) => mix(c, R.gridW[k], w))));
}
function home_classic_lineCol(x, y, v, G) {
if (G.game) return classic_q(classic_R.gridC, v, x, y, 0.7);
if (!G.wx) { G.wx = new Float32Array(G.W); for (let i = 0; i < G.W; i++) { const dx = (i - G.cx) / (G.sunR * 0.95); G.wx[i] = Math.exp(-dx * dx); } G.M = home_classic_gridRamps(); }
const w = G.wx[x] * (1 - (y - G.HZ) / G.FH * 0.7);
return classic_q(G.M[w > 0.76 ? 3 : w > 0.45 ? 2 : w > 0.15 ? 1 : 0], v + w * 0.12, x, y, 0.7);
}
function home_classic_towers(G) {
const { W, HZ, FH, B } = G;
const near = [], mid = [], far = [], wedges = [];
const gy = HZ + Math.round(FH * 0.3);
const clear = G.cx - G.sunR * 0.8;
const col = (out, x0, ground, sizes, offs, letters, tilt, side, scale, hz) => {
if (out !== near && x0 + scale * 1.1 > clear) return;
let y = ground, first = true;
sizes.forEach((s, k) => {
const sz = Math.max(3, Math.round(s * scale)), x = x0 + Math.round(offs[k] * scale);
const X = side < 0 ? x : W - x - sz;
out.push({ x: X, y: y - sz, s: sz, a: k === sizes.length - 1 ? tilt * -side : 0, ch: letters[k], side, hz });
if (first && out === near) wedges.push([X, X + sz, ground]);
first = false;
y -= sz;
});
};
col(near, Math.round(-0.42 * B), gy, [1, 0.96, 1, 0.9, 0.94, 0.84], [0, 0.07, -0.04, 0.1, 0.02, -0.06], 'WQRKEM', 0, -1, B, 0);
col(near, Math.round(0.62 * B), gy + Math.round(B * 0.1), [1, 0.92, 0.82], [0, -0.05, 0.08], 'AZD', 14, -1, B, 0);
col(near, Math.round(-0.34 * B), gy - Math.round(B * 0.06), [0.98, 1, 0.92, 0.96, 0.86], [0, -0.06, 0.05, -0.02, 0.06], 'SLOTX', 0, 1, B, 0);
col(near, Math.round(0.68 * B), gy + Math.round(B * 0.12), [1, 0.9, 0.86, 0.8], [0, 0.06, -0.04, 0.05], 'FYNH', -7, 1, B, 0);
near.push({ x: Math.round(1.62 * B), y: gy + Math.round(B * 0.1) - Math.round(0.62 * B), s: Math.round(0.62 * B), a: 18, ch: 'U', side: -1, hz: 0, cream: true });
for (const bk of near) if (bk.side > 0 && bk.a) bk.cream = true;
const mg = HZ + 1, b = Math.max(4, Math.round(B * 0.42)), bf = Math.max(3, Math.round(B * 0.24));
const mesa = (out, x0, n, side, letters, tilt, sc, hz) => col(out, x0, mg, new Array(n).fill(0).map((_, k) => k % 3 === 2 ? 0.9 : 1), new Array(n).fill(0).map((_, k) => ((k * 37) % 5 - 2) * 0.05), letters, tilt, side, sc, hz);
let x = Math.round(2.2 * B);
mesa(mid, x, 3, -1, 'ERT', 0, b, 1); mesa(mid, x + b, 5, -1, 'UIOPA', 0, b, 1); mesa(mid, x + 2 * b, 4, -1, 'SDGH', 6, b, 1);
mesa(mid, x + Math.round(3.7 * b), 7, -1, 'JKLZXCV', 9, b, 1);
x += Math.round(5.4 * b);
mesa(far, x, 4, -1, 'A', 0, bf, 2); mesa(far, x + bf, 6, -1, 'A', 0, bf, 2); mesa(far, x + 3 * bf, 2, -1, 'A', 0, bf, 2);
mesa(far, x + 6 * bf, 3, -1, 'A', 0, bf, 2); mesa(far, x + 7 * bf, 2, -1, 'A', 0, bf, 2);
x = Math.round(2.15 * B);
mesa(mid, x, 6, 1, 'CVBNMW', 0, b, 1); mesa(mid, x + b, 4, 1, 'QAZX', 0, b, 1);
mesa(mid, x + Math.round(2.9 * b), 3, 1, 'SWE', -7, b, 1); mesa(mid, x + Math.round(3.9 * b), 2, 1, 'RF', 0, b, 1);
x += Math.round(5.6 * b);
mesa(far, x, 3, 1, 'A', 0, bf, 2); mesa(far, x + bf, 7, 1, 'A', -6, bf, 2); mesa(far, x + 2 * bf, 4, 1, 'A', 0, bf, 2);
mesa(far, x + 5 * bf, 2, 1, 'A', 0, bf, 2); mesa(far, x + 7 * bf, 4, 1, 'A', 0, bf, 2);
return { near, mid, far, wedges };
}
function home_classic_drawBlocks(L, occ, blocks, plane, G) {
const { W, H, HZ, game, sv, hz } = G, R = classic_R, I = R.ind, d = L.d;
const id = new Int16Array(W * H).fill(-1), lu = new Float32Array(W * H), lv = new Float32Array(W * H), cells = [];
blocks.forEach((bk, k) => {
const a = bk.a * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), s = bk.s, h = s / 2;
const ccx = bk.x + h, ccy = bk.y + h, rr = Math.max(1.1, s * 0.13), ext = Math.ceil(h * 1.5) + 1;
for (let y = Math.floor(ccy - ext); y <= ccy + ext; y++) for (let x = Math.floor(ccx - ext); x <= ccx + ext; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const dx = x + 0.5 - ccx, dy = y + 0.5 - ccy;
const pu = dx * ca + dy * sa + h, pv = -dx * sa + dy * ca + h;
if (pu < 0 || pv < 0 || pu >= s || pv >= s) continue;
const qx = Math.max(rr - pu, pu - (s - rr), 0), qy = Math.max(rr - pv, pv - (s - rr), 0);
if (qx * qx + qy * qy > rr * rr) continue;
if (s >= 10 && !bk.cream && (pv < 1 || (bk.side < 0 ? pu < 1 : pu > s - 1)) && classic_hash(x, y, 51 + k) < 0.09) continue;
const i = y * W + x;
if (id[i] < 0) cells.push(i);
id[i] = k; lu[i] = pu; lv[i] = pv;
}
});
const inP = (x, y) => x >= 0 && y >= 0 && x < W && y < H && id[y * W + x] >= 0;
for (const i of cells) {
const x = i % W, y = (i - x) / W, k = id[i];
const bk = blocks[k], s = bk.s, pu = lu[i], pv = lv[i];
const toSun = bk.side < 0 ? 1 : -1;
const glyphS = s >= 18 ? 2 : 1, gw = 3 * glyphS, gh = 5 * glyphS;
const foot = Math.max(1, Math.round(s * 0.14));
const g = s >= 8 && bk.hz < 2 ? GLYPH[bk.ch] : null;
const gx = Math.floor(x - bk.x - (s - gw) / 2), gy = Math.floor(y - bk.y - (s - foot - gh) / 2);
const inG = (a, b) => g && a >= 0 && b >= 0 && a < gw && b < gh && g[Math.floor(b / glyphS)][Math.floor(a / glyphS)] === '1';
const letter = inG(gx, gy), under = !letter && inG(gx, gy - 1);
const sunOpen = !inP(x + toSun, y) && occ[y * W + x + toSun] !== 3;
const topOpen = !inP(x, y - 1) && (y === 0 || occ[(y - 1) * W + x] !== 3);
const seamTop = inP(x, y - 1) && id[(y - 1) * W + x] !== k;
const seamSide = inP(x - toSun, y) && id[y * W + x - toSun] !== k;
const skyAt = y < HZ ? sv[y * W + Math.max(0, Math.min(W - 1, x + 2 * toSun))] : hz[x] * Math.max(0.5, 0.85 - (y - HZ) * 0.02);
const sideF = toSun > 0 ? pu / s : 1 - pu / s, upF = 1 - pv / s;
let c;
if (plane === 3 && bk.cream) {
const Tl = R.tile;
let k = (game ? 1 : 4) + (sideF > 0.75 ? 1 : 0) + (upF > 0.85 ? 1 : 0);
if (pv >= s - foot) k = game ? 1 : 2;
else if (pv >= s - foot - 1) k = game ? 0 : 3;
c = letter ? R.ink : Tl[k];
if (seamTop || seamSide) c = Tl[1];
if (sunOpen) c = game ? Tl[2] : y < HZ ? Tl[9] : Tl[6];
else if (topOpen) c = game ? Tl[3] : Tl[7];
} else if (plane === 3) {
let v = (game ? 0.07 : 0.12) + (game ? 0.06 : 0.12) * sideF * sideF + 0.06 * upF;
if (pv >= s - foot) v = game ? 0.04 : 0.07;
else if (pv >= s - foot - 1) v = 0.02;
if (letter) v = 0.01; else if (under) v += game ? 0.07 : 0.12;
if (seamTop || seamSide) v = 0;
c = classic_q(I, v, x, y, 0.25);
if (sunOpen) c = classic_q(R.sky, skyAt + (game ? 0.0 : (y < HZ ? 0.14 : 0.04)), x, y);
else if (!game && y < HZ && !inP(x + 2 * toSun, y) && occ[y * W + x + 2 * toSun] !== 3) c = classic_q(R.sky, skyAt * 0.42, x, y);
else if (topOpen) c = game ? I[5] : I[8];
else if (!game && !inP(x, y - 2) && !seamTop) c = I[5];
} else {
const far = bk.hz === 2, base = hz[x] * (game ? (far ? 0.48 : 0.36) : (far ? 0.56 : 0.42));
let v = base + 0.03 * upF + 0.03 * sideF;
if (pv >= s - foot) v -= 0.04;
if (letter) v -= 0.06;
if (seamTop || seamSide) v -= far ? 0.05 : 0.09;
if (sunOpen) v = base + (game ? 0.05 : far ? 0.12 : 0.2);
else if (topOpen) v = base + (game ? 0.03 : far ? 0.05 : 0.09);
c = classic_q(R.sky, v, x, y, 0.5);
}
d[i] = c; occ[i] = plane;
}
}
function home_classic_fxData(occ, vl, G, stars) {
const { W, H, HZ, FH, game, A, shd } = G, R = classic_R;
const minRow = 2, hRow = [], hLow = [];
for (let y = HZ + minRow; y < H; y++) {
const dy = y - HZ, z = dy / FH, sp = dy * dy / A, a = classic_cl((sp - 0.7) / 3.5, 0, 1);
if (a <= 0.02) continue;
const row = new Array(W).fill(null), low = z > 0.55 ? new Array(W).fill(null) : null;
for (let x = 0; x < W; x++) {
const i = y * W + x;
if (occ[i] !== 4) continue;
const v = home_classic_lineV(y, a, G) * (1 - 0.55 * shd[i]) + (vl[i] ? 0.1 : 0);
row[x] = home_classic_lineCol(x, y, v, G);
if (low) low[x] = home_classic_lineCol(x, y, v * 0.62, G);
}
hRow[y] = row; hLow[y] = low;
}
const rt = rnd(5), tw = [];
for (const s of stars) if (s[2] >= 1 && rt() < (game ? 0.3 : 0.45)) tw.push({ i: s[1] * W + s[0], k: s[2], per: 2600 + rt() * 4200, ph: rt() * 6.283 });
const tiles = [], rr = rnd(game ? 31 : 23), LET = 'WORDFALLTHINERASOUTE';
const n = game ? Math.max(4, Math.round(8 * Math.min(1, W / 360))) : Math.max(7, Math.round(22 * Math.min(1, W / 420)));
for (let i = 0; i < n; i++) {
const k = rr(), near = !game && k > 0.5;
const size = game ? Math.round(5 + k * 4) : Math.round(6 + k * 8);
let x;
if (game) { const left = i % 2 === 0, band = Math.max(size + 2, Math.round(W * 0.13)); x = left ? Math.round(rr() * (band - size)) : W - band + Math.round(rr() * (band - size)); }
else x = Math.round(((i + 0.15 + rr() * 0.7) / n) * W - size / 2);
const lim = near ? H : HZ, travel = lim + size * 2;
const dur = game ? 30000 + rr() * 12000 : 21000 - k * 9000 + rr() * 5000;
const kind = rr() < (game ? 0.1 : 0.17) ? 'orb' : rr() < 0.4 ? 'bank' : 'tile';
const a0 = (rr() * 40 - 20) * Math.PI / 180, a1 = (rr() * 90 - 45) * Math.PI / 180;
tiles.push({ x, size, near, lim, travel, dur, ph: rr(), kind, a0, a1, ch: LET[Math.floor(rr() * LET.length)],
alpha: game ? 0.24 + k * 0.24 : 0.4 + k * 0.5, pow: R.pow[Math.floor(rr() * R.pow.length)], rot: new Map() });
}
for (const t of tiles) t.spr = home_classic_tileSprite(t.size, t.kind, t.ch, t.pow);
return { hRow, hLow, minRow, tw, tiles, occ };
}
const home_classic_F57 = {
W: ['1...1', '1...1', '1...1', '1.1.1', '1.1.1', '11.11', '1...1'], O: ['.111.', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'],
R: ['1111.', '1...1', '1...1', '1111.', '1.1..', '1..1.', '1...1'], D: ['1111.', '1...1', '1...1', '1...1', '1...1', '1...1', '1111.'],
F: ['11111', '1....', '1....', '1111.', '1....', '1....', '1....'], A: ['.111.', '1...1', '1...1', '11111', '1...1', '1...1', '1...1'],
L: ['1....', '1....', '1....', '1....', '1....', '1....', '11111'], T: ['11111', '..1..', '..1..', '..1..', '..1..', '..1..', '..1..'],
H: ['1...1', '1...1', '1...1', '11111', '1...1', '1...1', '1...1'], I: ['.111.', '..1..', '..1..', '..1..', '..1..', '..1..', '.111.'],
N: ['1...1', '11..1', '1.1.1', '1.1.1', '1..11', '1...1', '1...1'], E: ['11111', '1....', '1....', '1111.', '1....', '1....', '11111'],
S: ['.1111', '1....', '1....', '.111.', '....1', '....1', '1111.'], U: ['1...1', '1...1', '1...1', '1...1', '1...1', '1...1', '.111.'] };
function home_classic_tileSprite(s, kind, ch, pow) {
const R = classic_R, Tl = R.tile, out = [];
const foot = Math.max(1, Math.round(s * 0.14)), rad = s >= 10 ? 2 : 1;
const face = kind === 'bank' ? [R.gold[10], R.gold[9], R.gold[8]] : kind === 'orb' ? [mix(pow, '#ffffff', 0.55), pow, mix(pow, '#000000', 0.2)] : [Tl[10], Tl[9], Tl[8]];
const ft = kind === 'bank' ? [R.gold[6], R.gold[5]] : kind === 'orb' ? [mix(pow, '#000000', 0.35), mix(pow, '#000000', 0.5)] : [R.gem[4], R.gem[3]];
for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
const ex = Math.min(x, s - 1 - x), ey = Math.min(y, s - 1 - y);
if (ex + ey < rad) continue;
let c;
if (kind === 'orb' && (ex === 0 || ey === 0)) c = '#fff6e8';
else if (y >= s - foot) c = y === s - 1 ? ft[1] : ft[0];
else if (y === 0 || (kind === 'orb' && y === 1)) c = face[0];
else c = x === s - 1 ? face[2] : face[1];
out.push([x, y, c]);
}
if (kind !== 'orb') {
const faceH = s - foot - 1, big = s >= 11 && home_classic_F57[ch];
const rows = big ? home_classic_F57[ch] : GLYPH[ch];
if (rows && faceH >= rows.length) {
const gw = rows[0].length + (s >= 13 ? 1 : 0), gx = Math.floor((s - gw) / 2), gy = 1 + Math.floor((faceH - rows.length) / 2);
rows.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') { out.push([gx + i, gy + j, R.ink]); if (s >= 13) out.push([gx + i + 1, gy + j, R.ink]); } }));
} else if (faceH >= 3) out.push([s >> 1, 1 + (faceH >> 1), Tl[5]]);
}
return out;
}
function home_classic_turn(spr, s, a) {
const m = Math.ceil(s * 1.42) + 1, c1 = (s - 1) / 2, c2 = (m - 1) / 2, ca = Math.cos(a), sa = Math.sin(a), grid = new Array(s * s), out = [];
for (const [x, y, c] of spr) grid[y * s + x] = c;
for (let v = 0; v < m; v++) for (let u = 0; u < m; u++) {
const dx = u - c2, dy = v - c2, x = Math.round(dx * ca + dy * sa + c1), y = Math.round(-dx * sa + dy * ca + c1);
if (x < 0 || y < 0 || x >= s || y >= s) continue;
const c = grid[y * s + x]; if (c) out.push([u, v, c]);
}
return { m, out };
}
function home_classic_fx(t, F, G) {
const { W, H, HZ, A, T } = G, L = Layer(W, H), d = L.d;
const ph = ((t / T) % 1 + 1) % 1;
for (let n = 1; n < 600; n++) {
const s = n - ph; if (s <= 0) continue;
const y = Math.round(HZ + A / s);
if (y >= H) continue;
if (y - HZ < F.minRow) break;
const row = F.hRow[y]; if (!row) continue;
const o = y * W;
for (let x = 0; x < W; x++) { const c = row[x]; if (c) d[o + x] = c; }
const low = F.hLow[y];
if (low && y + 1 < H) { const oo = o + W; for (let x = 0; x < W; x++) { const c = low[x]; if (c && !d[oo + x]) d[oo + x] = c; } }
}
const R = classic_R;
for (const s of F.tw) {
const k = Math.max(0, Math.min(R.star.length - 1, s.k + Math.round(Math.sin(t / s.per * 6.283 + s.ph) * 1.1)));
d[s.i] = R.star[k];
}
const base = F.base.d, mixC = F.mixC, STEP = Math.PI / 30;
for (const tl of F.tiles) {
const q = ((t / tl.dur + tl.ph) % 1 + 1) % 1, y0 = Math.round(q * tl.travel) - tl.size * 2;
const ai = Math.round((tl.a0 + (tl.a1 - tl.a0) * q) / STEP);
let r = tl.rot.get(ai); if (!r) { r = home_classic_turn(tl.spr, tl.size, ai * STEP); tl.rot.set(ai, r); }
const off = (r.m - tl.size) >> 1, x0 = tl.x - off, ya = y0 - off, aq = Math.round(tl.alpha * 8);
for (const [x, y, c] of r.out) {
const X = x0 + x, Y = ya + y;
if (X < 0 || Y < 0 || X >= W || Y >= tl.lim) continue;
const i = Y * W + X;
if (!tl.near && (F.occ[i] === 2 || F.occ[i] === 3)) continue;
const b = d[i] || base[i], key = c + b + aq;
let m = mixC.get(key); if (!m) { m = mix(b, c, aq / 8); mixC.set(key, m); }
d[i] = m;
}
}
return L;
}
function home_classic(W, H, where) {
return classic_memo('home' + W + 'x' + H + where, () => home_classic_build(W, H, where === 'game'));
}
return { kit: typeof kit_classic === 'function' ? kit_classic : null, home: typeof home_classic === 'function' ? home_classic : null };
},
