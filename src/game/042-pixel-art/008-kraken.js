kraken: () => {
const kraken_M = Math;
const kraken_P = {
SEA: ['#02070c', '#040d15', '#06141e', '#081b27', '#0b2330', '#0f2c39', '#143643', '#1b424d', '#235059', '#2e6066', '#3e7474', '#548a84'],
WOOD: ['#05080a', '#0a0e10', '#0f1515', '#151d1b', '#1c2622', '#24302a', '#2e3b32', '#3a483c', '#4a5848', '#5e6c56', '#788464', '#94a078'],
SAND: ['#0c1313', '#131d1c', '#1b2826', '#253430', '#31423b', '#3f5148', '#526253', '#6a7862', '#8a9478'],
WEED: ['#050d09', '#09150d', '#0f2013', '#162c18', '#1f3b1d', '#2b4c22', '#3b5f28', '#4f7430', '#6a8a3a'],
BARN: ['#141a19', '#262f2c', '#3c4842', '#56645a', '#7a8678', '#a0aa98', '#c6cebc'],
IRON: ['#0a0b0c', '#131414', '#1c1b1a', '#28221f', '#382a22', '#4a3426', '#5e422c'],
BRASS: ['#14120b', '#252110', '#3a3317', '#534a20', '#6e632c', '#8c803c', '#ac9f56', '#cec27e'],
VERD: ['#0d211f', '#13302b', '#1b423a', '#26574b', '#346c5c', '#4a8270'],
COP: ['#140b0a', '#22120e', '#341b15', '#48251b', '#5c3122', '#723f2a', '#8a5034', '#a46642'],
TERRA: ['#120c0d', '#1d1311', '#2a1a17', '#38221d', '#462a23', '#56342b', '#664033'],
PAGE: ['#20241f', '#30352c', '#454a3a', '#5e604a', '#7a7a5e', '#969276', '#b2ac8e'],
BK: [['#0b1416', '#112022', '#182d2e', '#223c3b', '#2e4c48'], ['#170a0e', '#251015', '#36171c', '#4a2124', '#5e2e2c'], ['#16130a', '#241e10', '#352c18', '#493d22', '#5e512e']],
SK: ['#0a0610', '#110813', '#1a0b18', '#250f1c', '#311320', '#3e1824', '#4d1e28', '#5d262d', '#703033', '#843d39', '#9a4e42', '#b26852', '#c88868'],
SU: ['#22111b', '#381f27', '#523035', '#6e4744', '#8c6254', '#a87e68', '#c29c80', '#d8ba9a'],
CUP: ['#14060e', '#260c16', '#3a1620'],
RIM: ['#1e4a52', '#2c6668', '#3e8480', '#5ca698', '#86c8b2'],
IRIS: ['#2c1604', '#56320a', '#8a5812', '#b8821e', '#dcac36', '#f2d264', '#fff0b0'],
PUP: '#020104',
SPEC: '#eafff6',
SHAFT: '#bfeedb',
CAUS: ['#7cc6b4', '#aee6d2', '#dcfff0'],
TILE: ['#e2d6b8', '#a89878', '#6e624e'], INK: '#231c2c',
GEM: ['#6fe3ff', '#f06bff', '#ff7a2a', '#ff6b7d', '#c48bff', '#9cff6b'],
};
const kraken_LK = [-0.5, -0.72, 0.48];   // key light: the shafts, from the upper left and a little in front
function kraken_env(kx, x, y) {
const dx = x - (kx - 30), dy = y - 38, d = kraken_M.hypot(dx, dy * 1.2);
return kraken_M.max(0, 1 - d / 70) * 1.3 - kraken_M.max(0, y - 76) / 16 - kraken_M.max(0, x - kx - 20) / 60;
}
function kraken_h(n) { let x = (n | 0) * 374761393; x = (x ^ (x >>> 13)) * 1274126177; return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
function kraken_h2(x, y) { return kraken_h(x * 7919 + y * 104729 + 13); }
function kraken_norm(x, y, z) { const l = kraken_M.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
function kraken_cl(v, a, b) { return v < a ? a : v > b ? b : v; }
const kraken_mixC = new Map();
function kraken_mx(a, b, t) {
if (t <= 0.015) return a; if (t >= 0.985) return b;
t = kraken_M.round(t * 40) / 40;
const k = a + b + t; let v = kraken_mixC.get(k);
if (!v) { if (kraken_mixC.size > 80000) kraken_mixC.clear(); v = mix(a, b, t); kraken_mixC.set(k, v); }
return v;
}
const kraken_HEX = Array.from({ length: 256 }, (_, i) => (i < 16 ? '0' : '') + i.toString(16)), kraken_pc = new Map();
function kraken_int(c) { let v = kraken_pc.get(c); if (v === undefined) { if (kraken_pc.size > 30000) kraken_pc.clear(); v = parseInt(c.slice(1), 16); kraken_pc.set(c, v); } return v; }
function kraken_mxf(a, b, t) {
const A = kraken_int(a), B = kraken_int(b), ar = A >> 16, ag = (A >> 8) & 255, ab = A & 255;
return '#' + kraken_HEX[(ar + ((B >> 16) - ar) * t + 0.5) | 0] + kraken_HEX[(ag + (((B >> 8) & 255) - ag) * t + 0.5) | 0] + kraken_HEX[(ab + ((B & 255) - ab) * t + 0.5) | 0];
}
function kraken_pip(pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function kraken_cr(pts, seg, closed) {
const out = [], n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[kraken_cl(i, 0, n - 1)];
const last = closed ? n : n - 1;
for (let i = 0; i < last; i++) {
const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
for (let s = 0; s < seg; s++) {
const u = s / seg, u2 = u * u, u3 = u2 * u, o = [];
for (let k = 0; k < p1.length; k++) o.push(0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3));
out.push(o);
}
}
if (!closed) out.push(pts[n - 1].slice());
return out;
}
function kraken_bbox(pts) {
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const p of pts) { x0 = kraken_M.min(x0, p[0]); y0 = kraken_M.min(y0, p[1]); x1 = kraken_M.max(x1, p[0]); y1 = kraken_M.max(y1, p[1]); }
return [kraken_M.floor(x0) - 1, kraken_M.floor(y0) - 1, kraken_M.ceil(x1) + 1, kraken_M.ceil(y1) + 1];
}
function kraken_fill(L, pts, fn) {
const [x0, y0, x1, y1] = kraken_bbox(pts);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (kraken_pip(pts, x + 0.5, y + 0.5)) { const c = fn(x, y); if (c) L.p(x, y, c); }
}
function kraken_calm(W, x, y) {
const a = x >= 4 && x < 100 && y >= 4 && y < 44, b = x >= W - 106 && x < W - 4 && y >= 6 && y < 40;
return a || b;
}
const kraken_G = { f: 160, vy: 54, A: 1.45, C: 0.5, FL: 0.62, SL: 0.5, p: 5, Z0: 0.62, DZ: 0.5, WZ: 0.08, D: 0.06, ZEND: 13 };
const kraken_DECKHOLES = [[-0.62, -0.32, 1.66, 2.02], [0.48, 0.7, 1.64, 1.86], [-0.2, 0.05, 2.7, 2.95]];
const kraken_BREACH = { y0: -0.42, y1: 0.2, z0: 1.7, z1: 2.95 };
function kraken_breachAt(Y, Z) {
const B = kraken_BREACH;
if (Y < B.y0 - 0.05 || Y > B.y1 + 0.05) return false;
const s = kraken_M.floor((Y + 2) / 0.09), r = kraken_h(s * 31 + 5), r2 = kraken_h(s * 17 + 11);
const top = (B.y1 - Y) / (B.y1 - B.y0);          // 0 at the top of the hole, 1 at the bottom
const za = B.z0 + r * 0.22 + (1 - kraken_M.min(top, 1 - top) * 2) * 0.25, zb = B.z1 - r2 * 0.3 - (1 - kraken_M.min(top, 1 - top) * 2) * 0.35;
return Y >= B.y0 && Y <= B.y1 && Z > za && Z < zb;
}
function kraken_shaftList(kx) {
const G = kraken_G, out = [];
for (const [a, b, z0, z1] of kraken_DECKHOLES) {
const X = (a + b) / 2, Z = (z0 + z1) / 2;
out.push([kx + G.f * X / Z, G.vy - G.f * G.C / Z, G.f * (b - a) / Z * 0.42, a < -0.5 ? 1 : a > 0.3 ? 0.62 : 0.3]);
}
out.push([kx - 134, -12, 6, 0.75], [kx + 128, -10, 5.5, 0.6], [kx - 236, -14, 5, 0.5], [kx + 232, -12, 4.5, 0.5]);
return out;
}
const kraken_SLOPE = 0.36;
function kraken_shaftAt(S, W, x, y) {
let a = 0;
for (const [x0, y0, w, s] of S) {
if (y < y0) continue;
const dy = y - y0, c = x0 + kraken_SLOPE * dy, hw = w * (1 + dy / 120), u = kraken_M.abs(x + 0.5 - c) / hw;
const fin = kraken_M.min(1, (dy + 1) / 6);
if (u < 1.6) a += s * fin * (u < 1 ? 1 - u * u * 0.55 : (1.6 - u) / 0.6 * 0.45) * (1 - (y - y0) / 200);
}
if (kraken_calm(W, x, y)) a *= 0.4;
return a;
}
function kraken_room(W, H, kx) {
const G = kraken_G, P = kraken_P, WD = P.WOOD, SEA = P.SEA, SA = P.SAND, S = kraken_shaftList(kx), N = W * H;
const kind = new Uint8Array(N), id = new Int32Array(N), dep = new Float32Array(N), val = new Float32Array(N), aux = new Float32Array(N);
const Lk = kraken_norm(-0.45, 0.85, -0.3);
const PW = 0.085, PD = 0.12, LP = 1.35;
const ribOK = (k, X, Y) => {
if (Y < -G.SL + 0.02) return false;
if (k === 3 && X > 0 && Y > -0.34 && Y < 0.1) return false;            // snapped in the hole
if (k === 3 && X > 0 && Y >= 0.1 && Y < 0.16 && kraken_h(kraken_M.floor(Y * 200)) < 0.5) return false;
if (k === 9 && Y > 0.2 && X < 0) return false;
return true;
};
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, dx = (x + 0.5 - kx) / G.f, dy = (G.vy - y - 0.5) / G.f;
const B = dy >= 0 ? G.C : G.FL, xn = kraken_M.abs(dx) / G.A, yn = kraken_M.abs(dy) / B;
const g = kraken_M.pow(kraken_M.pow(xn, G.p) + kraken_M.pow(yn, G.p), 1 / G.p), Zs = g > 1e-6 ? 1 / g : 999;
let Zsl = dy < 0 ? (G.SL - 0.04 * kraken_M.sin(dx * 9)) / -dy : 999;
const Zi = (1 - G.D) * Zs;
let k = kraken_M.floor((Zi - G.Z0) / G.DZ), Zk = G.Z0 + k * G.DZ, K = 0, Z = Zs;
if (k >= 0 && Zi - Zk <= G.WZ && Zk < G.ZEND && ribOK(k, dx * Zi, dy * Zi)) { K = 3; Z = Zi; }
else {
const k2 = k + 1, Zk2 = G.Z0 + k2 * G.DZ;
if (Zk2 <= Zs && Zk2 < G.ZEND && ribOK(k2, dx * Zk2, dy * Zk2)) { K = 4; Z = Zk2; k = k2; }
}
if (Zsl < Z) { K = 5; Z = Zsl; }
if (Z > G.ZEND) { K = 9; Z = G.ZEND; }
if (!K) {
const X = dx * Zs, Y = dy * Zs, ax = kraken_M.abs(X) / G.A, ay = kraken_M.abs(Y) / B;
if (dy > 0 && ax > 0.9 && ay > 0.8) K = 8;
else if (ax >= ay) K = 1; else K = 2;
if (K === 1 && X > 0 && kraken_breachAt(Y, Zs)) K = 6;
if (K === 2) for (const [a, b, z0, z1] of kraken_DECKHOLES) {
const s = kraken_M.floor((X + 5) / PD), j = kraken_h(s * 13 + 1) * 0.12;
if (X > a && X < b && Zs > z0 + j && Zs < z1 - j * 0.7) K = 7;
}
}
kind[i] = K; dep[i] = Z;
const X = dx * Z, Y = dy * Z;
let n;
if (K === 4) { n = [0, 0, -1]; id[i] = 1000 + k; aux[i] = 0; }
else if (K === 5) { n = [0, 1, 0]; id[i] = 5; aux[i] = Z; }
else if (K === 1 || K === 3 || K === 8 || K === 2) {
const sx = kraken_M.sign(X), sy = kraken_M.sign(Y), px = kraken_M.pow(kraken_M.abs(X) / G.A, G.p - 1) / G.A, py = kraken_M.pow(kraken_M.abs(Y) / B, G.p - 1) / B;
n = kraken_norm(-sx * px, -sy * py, 0);
if (K === 3) { id[i] = 2000 + k; aux[i] = 0; }
else if (K === 8) { id[i] = 3000 + (X > 0 ? 1 : 0); aux[i] = 0; }
else if (K === 1) {
const s = kraken_M.floor((Y + 2) / PW), off = kraken_h(s * 7 + (X > 0 ? 3 : 0)) * LP, seg = kraken_M.floor((Z + off) / LP);
id[i] = 10000 + s * 50 + seg + (X > 0 ? 5000 : 0); aux[i] = ((Y + 2) / PW) % 1;
} else {
const s = kraken_M.floor((X + 5) / PD), off = kraken_h(s * 11 + 1) * LP, seg = kraken_M.floor((Z + off) / LP);
id[i] = 30000 + s * 50 + seg; aux[i] = ((X + 5) / PD) % 1;
}
} else { n = [0, 0, -1]; id[i] = K; }
let v = 0.2 + 0.42 * kraken_M.max(0, n[0] * Lk[0] + n[1] * Lk[1] + n[2] * Lk[2]);
if (K === 2 || K === 8) v -= 0.06;
v += kraken_shaftAt(S, W, x, y) * (K === 5 ? 0.7 : 0.45);
if (X > 0 && (K === 1 || K === 3 || K === 4)) { const dz = Z - 2.3, dyy = Y + 0.1; v += kraken_M.max(0, 1 - kraken_M.hypot(dz * 1.1, dyy * 2.2)) * 0.25; }
val[i] = v;
}
const L = Layer(W, H), hole = new Uint8Array(N);
const fogOf = Z => kraken_cl(1 - kraken_M.exp(-(Z - 0.9) * 0.42), 0.12, 0.92);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, K = kind[i], Z = dep[i];
let c;
if (K === 6 || K === 9 || K === 7) {
hole[i] = K;
const dy = (G.vy - y - 0.5) / G.f;
if (K === 7) {
const dyc = (G.vy - y - 0.5) / G.f;
c = kraken_mx(SEA[9], P.SHAFT, kraken_cl(0.5 - kraken_M.abs((x + 0.5 - kx) / G.f / dyc * G.C + 0.56) * 1.4, 0.15, 0.5));
}
else {
let si = dy > 0.12 ? 8 : dy > 0.05 ? 7 : dy > -0.02 ? 6 : dy > -0.1 ? 5 : 4;
c = SEA[K === 9 ? 2 : si];
if (K === 6) {
const sx = (x - kx) * 0.5, ground = 0.03 + kraken_M.sin(sx * 0.21) * 0.025 + kraken_M.sin(sx * 0.53 + 1) * 0.012;
if (-dy > ground + 0.05) c = SEA[2]; else if (-dy > ground) c = SEA[3];
const kp = ((x - kx) % 9 + 9) % 9, kh = kraken_h(kraken_M.floor((x - kx) / 9) + 40);
if (kh < 0.55 && kp === 4 && -dy > ground - 0.05 - kh * 0.12) c = SEA[3];
if (kraken_M.abs(((x - kraken_SLOPE * y - kx) % 19 + 19) % 19 - 9) < 1.4 && dy > -0.06) c = SEA[si + 1];
}
}
L.p(x, y, c); continue;
}
let v = val[i];
const up = y > 0 ? id[i - W] : id[i], lf = x > 0 ? id[i - 1] : id[i], dn = y < H - 1 ? id[i + W] : id[i], rt = x < W - 1 ? id[i + 1] : id[i];
let e = 0;
if (K === 1 || K === 2) {
if (up !== id[i] || lf !== id[i]) e = -2;                           // seams and butt joints
else if (aux[i] > 0.42 && aux[i] < 0.5 && kraken_h(id[i]) < 0.5) e = -1;   // grain, running down the hold
if (e === 0 && (dn !== id[i] || rt !== id[i]) && kind[i + (dn !== id[i] ? W : 1)] === K) e = 0.6;
v += (kraken_h(id[i] * 3 + 1) - 0.5) * 0.08;
} else if (K === 4) {
const nb = [up, lf, dn, rt];
if (up !== id[i] || lf !== id[i]) e = 1.2;
if (dn !== id[i] || rt !== id[i]) e = -1;
if (kraken_h2(kraken_M.floor(x / 2), y) < 0.12) e -= 0.6;
} else if (K === 3) {
if (up !== id[i] && kind[i - W] !== 3) e = -1;
v -= 0.05;
} else if (K === 8) {
if (up !== id[i] || dn !== id[i]) e = -1.5;
}
if ((x > 0 && dep[i - 1] < Z - 0.2 && kind[i - 1] !== 5 && kind[i - 1] < 6) || (y > 0 && dep[i - W] < Z - 0.2 && kind[i - W] < 6)) e -= 1.5;
let c2;
if (K === 5) {
const rp = (Z * 7 + kraken_M.sin(x * 0.07) * 0.6) % 1;
let si = kraken_M.round(1 + v * 7 + (rp < 0.25 ? 0.7 : rp > 0.7 ? -0.5 : 0));
if (kraken_h2(x, y) < 0.05) si -= 1;
c2 = SA[kraken_cl(si, 0, 8)];
} else {
c2 = WD[kraken_cl(kraken_M.round(1 + v * 8 + e), 0, 10)];
}
const fog = fogOf(Z) * (K === 5 ? 0.85 : 1);
c = kraken_mx(c2, kraken_mx(SEA[5], SEA[2], kraken_cl((Z - 1.6) / 7, 0, 1)), kraken_M.min(0.95, fog + kraken_cl((Z - 4) / 12, 0, 0.1)));
if (kraken_calm(W, x, y)) c = kraken_mx(c, SEA[2], 0.3);
L.p(x, y, c);
}
for (const [Y, Z, rho] of [[-0.06, 1.95, 0.085], [-0.02, 1.2, 0.06]]) {
const px = kx - G.f * G.A / Z, py = G.vy - G.f * Y / Z, ry = G.f * rho / Z, rx = G.f * G.A * rho / (Z * Z);
for (let y = kraken_M.floor(py - ry - 2); y <= py + ry + 2; y++) for (let x = kraken_M.floor(px - rx - 2); x <= px + rx + 2; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const u = (x + 0.5 - px) / rx, v = (y + 0.5 - py) / ry, d = kraken_M.hypot(u, v);
if (d > 1.35) continue;
let c;
if (d > 1.0) { const a = kraken_M.atan2(v, u); c = P.BRASS[kraken_cl(kraken_M.round(1.6 + kraken_M.cos(a - 0.6) * 1.4), 0, 5)]; if (d > 1.24) c = P.BRASS[0]; }
else {
let si = v < -0.3 ? 8 : v < 0.2 ? 7 : 6;
if (u > -0.6 && u < -0.2 && v > -0.75 && v < -0.2) si += 2;          // a glint on the glass
if (kraken_M.abs(u * 0.7 + v - 0.15) < 0.09 && u > -0.2) si = 4;       // a crack across it
c = kraken_mx(SEA[kraken_cl(si, 0, 11)], '#3a6a48', 0.25);
}
L.p(x, y, kraken_mx(c, SEA[4], kraken_cl(1 - kraken_M.exp(-(Z - 0.9) * 0.42), 0.12, 0.9) * 0.75 + 0.1));
hole[y * W + x] = 0;
}
}
return { L, hole, kind, dep };
}
function kraken_counter(L, W, H, kx) {
const P = kraken_P, WD = P.WOOD, S = kraken_shaftList(kx), IR = P.IRON, BA = P.BARN;
for (let x = 0; x < W; x++) {
const sh = kraken_shaftAt(S, W, x, 97);
for (let y = 96; y < H; y++) {
let c;
const jo = ((x - kx + 1000) % 97 + 97) % 97;
if (y === 96) c = WD[kraken_cl(5 + kraken_M.round(sh * 3), 5, 9)];
else if (y <= 98) c = WD[kraken_cl((y === 98 ? 6 : 7) + kraken_M.round(sh * 3), 5, 10)];
else if (y === 99) c = WD[kraken_cl(8 + kraken_M.round(sh * 2), 7, 11)];                 // the worn front edge catches the light
else if (y === 100) c = WD[2];
else if (y <= 110) {
let i = y < 103 ? 5 : y < 107 ? 4 : 3;
if (kraken_h2(kraken_M.floor(x / 6), y) < 0.13) i -= 1;
if (kraken_h2(kraken_M.floor(x / 11) + 50, y) < 0.08) i += 1;
if (jo === 0) i = 1; else if (jo === 1) i += 1;
c = WD[kraken_cl(i, 0, 8)];
} else if (y === 111) c = WD[1];
else {
let i = y < 114 ? 3 : 2;
if (kraken_h2(kraken_M.floor(x / 7) + 9, y) < 0.12) i -= 1;
c = WD[kraken_cl(i, 0, 6)];
}
if (jo === 0 && y < 99 && y > 96) c = WD[3];
L.p(x, y, c);
}
}
for (let x = 0; x < W; x++) {
if (kraken_h(x * 3 + 1) < 0.92) L.p(x, 105, kraken_mx(L.g(x, 105), '#050708', 0.45));
const jo = ((x - kx + 1000) % 97 + 97) % 97;
if (jo === 12 || jo === 86) { L.p(x, 102, WD[7]).p(x, 103, WD[2]); L.p(x, 108, WD[6]).p(x, 109, WD[2]); }
if (kraken_h(x * 7 + 5) < 0.05) for (let k = 0; k < 4; k++) L.p(x + k, 101 + (k >> 1), WD[6]);
}
for (let k = -4; k <= 4; k++) {
const sx = kx + 97 * k + 40;
for (let y = 100; y < H; y++) for (let i = 0; i < 5; i++) {
const x = sx + i; if (x < 0 || x >= W) continue;
let c = i === 0 ? IR[1] : i === 4 ? IR[1] : IR[2 + (kraken_h2(x, y >> 1) < 0.3 ? 1 : 0)];
if (y === 100) c = IR[1];
L.p(x, y, c);
}
for (const by of [104, 115]) {
L.p(sx + 2, by, IR[6]).p(sx + 1, by, IR[5]).p(sx + 2, by + 1, IR[2]);
for (let y = by + 2; y < by + 6 + (k & 1) * 3; y++) L.p(sx + 2 + ((y >> 2) & 1) - 1 + 1, y, kraken_mx(L.g(sx + 2, y) || IR[3], IR[5], 0.5));
}
}
const rr = rnd(77);
for (let n = 0; n < W / 34; n++) {
const cx = kraken_M.floor(rr() * W), m = 2 + kraken_M.floor(rr() * 4);
for (let j = 0; j < m; j++) kraken_barnacle(L, cx + kraken_M.floor(rr() * 9) - 4, 116 + kraken_M.floor(rr() * 4), rr() < 0.35 ? 2 : 1);
}
for (let n = 0; n < W / 60; n++) {
const cx = kraken_M.floor(rr() * W), len = 3 + kraken_M.floor(rr() * 6);
for (let j = 0; j < len; j++) { L.p(cx + (j > 3 ? 1 : 0), 100 + j, P.WEED[j < 2 ? 4 : 3]); if (j % 3 === 1) L.p(cx + 2, 100 + j, P.WEED[2]); }
}
}
function kraken_barnacle(L, x, y, s) {
const B = kraken_P.BARN.map(c => kraken_mx(c, '#0c1a1c', 0.3));
if (s === 1) { L.p(x, y, B[4]).p(x + 1, y, B[2]).p(x, y - 1, B[5]).p(x + 1, y - 1, B[1]); return; }
L.rect(x - 1, y, 4, 1, B[2]).p(x - 1, y, B[4]).p(x, y, B[5]).p(x + 2, y, B[1]);
L.p(x - 1, y - 1, B[4]).p(x, y - 1, B[0]).p(x + 1, y - 1, B[1]).p(x + 2, y - 1, B[2]);
L.p(x, y - 2, B[6]).p(x + 1, y - 2, B[3]);
}
function kraken_armPath(pts, curl) {
const sp = kraken_cr(pts, 8, false), out = [];
for (const q of sp) out.push({ x: q[0], y: q[1], r: q[2], sd: q[3] });
if (curl) {
const n = out.length, a0 = out[n - 1], b0 = out[n - 2];
let ang = kraken_M.atan2(a0.y - b0.y, a0.x - b0.x), x = a0.x, y = a0.y;
const steps = kraken_M.round(curl.len / 0.5);
for (let i = 1; i <= steps; i++) {
const u = i / steps, k = curl.k0 + (curl.k1 - curl.k0) * u * u;
ang += k * 0.5; x += kraken_M.cos(ang) * 0.5; y += kraken_M.sin(ang) * 0.5;
out.push({ x, y, r: a0.r + ((curl.r1 || 0.55) - a0.r) * kraken_M.pow(u, 0.8), sd: a0.sd + ((curl.sd !== undefined ? curl.sd : a0.sd) - a0.sd) * u });
}
}
const res = [out[0]]; let acc = 0;
for (let i = 1; i < out.length; i++) {
const a = res[res.length - 1], b = out[i], d = kraken_M.hypot(b.x - a.x, b.y - a.y);
if (d >= 0.45 || i === out.length - 1) res.push(b);
}
for (let i = 0; i < res.length; i++) {
const a = res[kraken_M.max(0, i - 1)], b = res[kraken_M.min(res.length - 1, i + 1)], l = kraken_M.hypot(b.x - a.x, b.y - a.y) || 1;
res[i].tx = (b.x - a.x) / l; res[i].ty = (b.y - a.y) / l;
if (i) acc += kraken_M.hypot(res[i].x - res[i - 1].x, res[i].y - res[i - 1].y);
res[i].s = acc;
}
return res;
}
function kraken_armDraw(W, H, smp, o) {
const P = kraken_P, SK = P.SK, SU = P.SU, CUP = P.CUP, LK = kraken_LK, len = smp[smp.length - 1].s;
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const q of smp) { x0 = kraken_M.min(x0, q.x - q.r); y0 = kraken_M.min(y0, q.y - q.r); x1 = kraken_M.max(x1, q.x + q.r); y1 = kraken_M.max(y1, q.y + q.r); }
x0 = kraken_M.floor(x0) - 4; y0 = kraken_M.floor(y0) - 4; x1 = kraken_M.ceil(x1) + 4; y1 = kraken_M.ceil(y1) + 4;
const bw = x1 - x0 + 1, bh = y1 - y0 + 1, n = bw * bh;
const best = new Float32Array(n).fill(9), bq = new Float32Array(n), bs = new Float32Array(n), bj = new Int32Array(n), col = new Array(n).fill(null), sOf = new Float32Array(n).fill(-1);
for (let j = 0; j + 1 < smp.length; j++) {
const a = smp[j], b = smp[j + 1], ex = b.x - a.x, ey = b.y - a.y, l2 = ex * ex + ey * ey || 1e-6, rr = kraken_M.max(a.r, b.r) + 1;
const xa = kraken_M.floor(kraken_M.min(a.x, b.x) - rr), xb = kraken_M.ceil(kraken_M.max(a.x, b.x) + rr), ya = kraken_M.floor(kraken_M.min(a.y, b.y) - rr), yb = kraken_M.ceil(kraken_M.max(a.y, b.y) + rr);
for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
const px = x + 0.5, py = y + 0.5;
let t = ((px - a.x) * ex + (py - a.y) * ey) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
const cx = a.x + ex * t, cy = a.y + ey * t, r = a.r + (b.r - a.r) * t, dX = px - cx, dY = py - cy, d = kraken_M.sqrt(dX * dX + dY * dY), m = d / kraken_M.max(0.5, r);
const k = (y - y0) * bw + (x - x0);
if (k < 0 || k >= n || m >= best[k]) continue;
best[k] = m;
const tx = a.tx + (b.tx - a.tx) * t, ty = a.ty + (b.ty - a.ty) * t;
const cr = tx * (py - cy) - ty * (px - cx);
bq[k] = kraken_M.min(1, m) * (cr < 0 ? 1 : -1); bs[k] = a.s + (b.s - a.s) * t; bj[k] = j;
}
}
const root = o.root || 0, gl = o.glow;
for (let k = 0; k < n; k++) {
if (best[k] > 1) continue;
const x = x0 + (k % bw), y = y0 + kraken_M.floor(k / bw), q = bq[k], sm = smp[bj[k]], s = bs[k], u = s / len;
const nx = sm.ty, ny = -sm.tx, qz = kraken_M.sqrt(kraken_M.max(0, 1 - q * q));
const N = [nx * q, ny * q, qz];
let lit = N[0] * LK[0] + N[1] * LK[1] + N[2] * LK[2];
const th = kraken_M.asin(q), ph = sm.sd * kraken_M.PI / 2, under = kraken_M.cos(th - ph);
let v = 2.8 + lit * 6;
if (s < root) v -= (1 - s / root) * 2.4;                     // into the shadow under the head
if (o.shade) v += o.shade(x, y);
if (o.env) v += o.env(x, y);
const r = sm.r;
let tex = 0;
if (r > 1.8) {
const ring = (s / kraken_M.max(2.2, r * 0.62) + q * q * 0.7 + kraken_h(kraken_M.floor(s / 7) + (o.seed || 0)) * 0.3) % 1;
if (ring < 0.3 && under < 0.55) tex = -1.2;
const bl = kraken_h(kraken_M.floor(s / 5.5) * 7 + kraken_M.floor(th * 2.2 + 3) * 13 + (o.seed || 0));
if (bl < 0.3 && tex === 0) tex = -0.7;
const pk = kraken_M.floor(s / 2.3), pj = kraken_M.floor(th * r * 0.45 + (pk & 1) * 0.5);
if (kraken_h(pk * 71 + pj * 29 + (o.seed || 0)) < 0.05 && under < 0.3 && lit > 0.3) { const fs = s / 2.3 - pk; if (fs > 0.3 && fs < 0.7) tex = 1.2; }
}
const hv = N[0] * -0.29 + N[1] * -0.42 + N[2] * 0.86;
let c;
if (under > 0.74 && r > 1.1) {
const vi = kraken_cl(kraken_M.round(1.8 + lit * 3.2 + (s < root ? -(1 - s / root) * 2 : 0) + (o.shade ? o.shade(x, y) * 0.8 : 0)), 0, 6);
c = SU[vi];
} else {
c = SK[kraken_cl(kraken_M.round(v + tex * 0.9), 0, 12)];
if (hv > 0.92 && tex > 1 && s > root) c = hv > 0.97 ? '#e8cdb8' : SK[12];
else if (hv > 0.975 && tex === 0 && s > root && r > 2 && kraken_h2(x, y) < 0.35) c = SK[11];
}
if (N[0] > 0.8 && s > root) c = kraken_mx(c, P.RIM[3], 0.45 * (N[0] - 0.8) / 0.2 + 0.1);
if (gl) {
const gd = kraken_M.hypot(x + 0.5 - gl[0], y + 0.5 - gl[1]);
if (gd < gl[3]) { const f = (1 - gd / gl[3]); c = kraken_mx(c, gl[2], f * f * 0.55 * (0.4 + 0.6 * kraken_M.max(0, -(N[0] * (x + 0.5 - gl[0]) + N[1] * (y + 0.5 - gl[1])) / (gd || 1) + 0.3))); }
}
col[k] = c; sOf[k] = s;
}
const put = (x, y, c, s) => { const k = (y - y0) * bw + (x - x0); if (x < x0 || y < y0 || x > x1 || y > y1) return; col[k] = c; if (sOf[k] < 0) sOf[k] = s; };
let s = o.sStart || 4, row = 0;
const sucked = new Uint8Array(n);
while (s < len - 0.8) {
const j = kraken_M.min(smp.length - 1, kraken_M.round(s / len * (smp.length - 1)));
let sm = smp[j];
for (let jj = kraken_M.max(0, j - 6); jj < kraken_M.min(smp.length, j + 6); jj++) if (kraken_M.abs(smp[jj].s - s) < kraken_M.abs(sm.s - s)) sm = smp[jj];
const r = sm.r, sr = kraken_M.max(0.5, r * 0.4), two = r > 2.4;
const off = two ? (row & 1 ? 0.42 : -0.42) : 0, ph = sm.sd * kraken_M.PI / 2 + off, cz = kraken_M.cos(ph);
if (cz > -0.12) {
const nx = sm.ty, ny = -sm.tx, qc = kraken_M.sin(ph), push = r * qc * 0.96 + sr * 0.42 * qc * kraken_M.abs(qc);
const cx = sm.x + nx * push, cy = sm.y + ny * push, a = sr, b = kraken_M.max(0.42, sr * kraken_M.max(0.4, kraken_M.abs(cz)));
const lit = (nx * qc) * LK[0] + (ny * qc) * LK[1] + cz * LK[2];
if (sr < 0.95) {
put(kraken_M.floor(cx), kraken_M.floor(cy), SU[kraken_cl(kraken_M.round(3 + lit * 3), 1, 7)], sm.s);
} else {
const R = kraken_M.ceil(sr) + 2;
for (let yy = kraken_M.floor(cy - R); yy <= cy + R; yy++) for (let xx = kraken_M.floor(cx - R); xx <= cx + R; xx++) {
const ux = xx + 0.5 - cx, uy = yy + 0.5 - cy, al = ux * sm.tx + uy * sm.ty, ac = ux * nx + uy * ny, rho = kraken_M.hypot(al / a, ac / b);
const side = (ux * LK[0] + uy * LK[1]) / (kraken_M.hypot(ux, uy) || 1);   // the rim's lit half faces the light
if (rho > 1.02) {
if (rho < 1.5 && side < -0.25) { const k = (yy - y0) * bw + (xx - x0); if (xx >= x0 && yy >= y0 && xx <= x1 && yy <= y1 && col[k] && sOf[k] >= 0 && !sucked[k]) { col[k] = kraken_mxTo(col[k], '#0a0410', 0.45); sucked[k] = 1; } }
continue;
}
let cc;
if (rho < 0.52 && sr >= 1.1 && cz > 0.15) cc = side > 0.1 ? CUP[0] : CUP[1];
else cc = SU[kraken_cl(kraken_M.round(4 + lit * 2.4 + side * 1.4 - (rho > 0.86 && side < 0 ? 1 : 0)), 1, 7)];
put(xx, yy, cc, sm.s);
const k = (yy - y0) * bw + (xx - x0); if (k >= 0 && k < n) sucked[k] = 2;
}
}
}
s += kraken_M.max(1.25, r * (two ? 0.5 : 0.9)); row++;
}
const ink = '#06020a', add = [];
for (let k = 0; k < n; k++) {
if (col[k]) continue;
const x = k % bw, y = kraken_M.floor(k / bw);
let nb = -1;
for (const [ddx, ddy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) {
const xx = x + ddx, yy = y + ddy; if (xx < 0 || yy < 0 || xx >= bw || yy >= bh) continue;
const kk = yy * bw + xx; if (col[kk] && (nb < 0 || sOf[kk] > sOf[nb])) nb = kk;
}
if (nb >= 0 && sOf[nb] >= root) add.push([k, kraken_mxTo(col[nb], ink, 0.78)]);
}
for (const [k, c] of add) col[k] = c;
const idx = [], cs = [], fi = [], fc = [], s0 = o.split || Infinity;
for (let k = 0; k < n; k++) if (col[k]) {
const x = x0 + (k % bw), y = y0 + kraken_M.floor(k / bw);
if (x < 0 || y < 0 || x >= W || y >= H) continue;
idx.push(y * W + x); cs.push(col[k]);
let front = sOf[k] >= s0;
if (!front && sOf[k] < 0) for (const kk of [k - 1, k + 1, k - bw, k + bw]) if (kk >= 0 && kk < n && sOf[kk] >= s0) front = true;
if (front) { fi.push(y * W + x); fc.push(col[k]); }
}
return { idx: Int32Array.from(idx), col: cs, front: { idx: Int32Array.from(fi), col: fc } };
}
function kraken_vn(x, y, sd) {
const xi = kraken_M.floor(x), yi = kraken_M.floor(y), fx = x - xi, fy = y - yi, h = kraken_h;
const a = h(xi * 57 + yi * 131 + sd), b = h((xi + 1) * 57 + yi * 131 + sd), c = h(xi * 57 + (yi + 1) * 131 + sd), d = h((xi + 1) * 57 + (yi + 1) * 131 + sd);
const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
}
const kraken_EYE = { x: -14, y: 57 };            // the near eye, relative to (kx, 0)
function kraken_body(W, H, kx, br, lean) {
lean = lean || 0;
const P = kraken_P, SK = P.SK, L = Layer(W, H), part = new Uint8Array(W * H);   // 1 mantle 2 head 3 near eye mound 4 siphon 5 far eye mound 6 web
const LK = kraken_LK;
const mcx = kx + 11 - lean * 8, mcy = 38 - br * 0.8 - lean * 3, mrx = 22 + br * 1.4, mry = 27.5 + br * 1.2, tilt = -0.6 + lean * 0.5;
const ct = kraken_M.cos(tilt), st = kraken_M.sin(tilt);
const mpts = [];
for (let i = 0; i < 56; i++) {
const a = i / 56 * kraken_M.PI * 2;
const lump = 1 + 0.03 * kraken_M.sin(a * 3 + 1.2) + 0.018 * kraken_M.sin(a * 5 + 0.4) + 0.012 * kraken_M.sin(a * 9 + 2);
let lx = kraken_M.cos(a) * mrx * lump, ly = kraken_M.sin(a) * mry * lump;
if (ly < 0) lx *= 1 - (-ly / mry) * 0.2;                      // narrower toward the end: a sack, not a ball
if (ly < 0) lx += (-ly / mry) * (-ly / mry) * 3;               // its end sags back a little
mpts.push([mcx + lx * ct - ly * st, mcy + lx * st + ly * ct]);
}
const mLocal = (x, y) => { const dx = x + 0.5 - mcx, dy = y + 0.5 - mcy; return [dx * ct + dy * st, -dx * st + dy * ct]; };
const mN = (x, y) => {
const [lx, ly] = mLocal(x, y);
let u = lx / (mrx + 1.5), v = ly / (mry + 1); const r2 = u * u + v * v;
if (r2 > 0.97) { const k = kraken_M.sqrt(0.97 / r2); u *= k; v *= k; }
return kraken_norm(u * ct - v * st, u * st + v * ct, kraken_M.sqrt(kraken_M.max(0, 1 - u * u - v * v)));
};
const hcx = kx - 4, hcy = 62, hrx = 21, hry = 11;
const E = { x: kx + kraken_EYE.x, y: kraken_EYE.y }, F = { x: kx + 14, y: 57 };
const hpts = [];
for (let i = 0; i < 40; i++) {
const a = i / 40 * kraken_M.PI * 2;
hpts.push([hcx + kraken_M.cos(a) * hrx * (1 + 0.05 * kraken_M.cos(a * 2)), hcy + kraken_M.sin(a) * hry * (kraken_M.sin(a) > 0 ? 1.15 : 1)]);
}
const wpts = [[kx - 22, 63], [kx - 31, 72], [kx - 27, 78], [kx - 22, 79.5], [kx - 15, 84], [kx - 6, 82], [kx + 2, 85.5], [kx + 11, 84], [kx + 19, 80], [kx + 27, 74], [kx + 25, 64]];
const inMound = (x, y, c, r) => kraken_M.hypot(x + 0.5 - c.x, (y + 0.5 - c.y) * 1.08) <= r;
const tag = (x, y, v) => { if (x >= 0 && y >= 0 && x < W && y < H) { part[y * W + x] = v; L.d[y * W + x] = '#000000'; } };
kraken_fill(L, mpts, (x, y) => { tag(x, y, 1); return null; });
kraken_fill(L, wpts, (x, y) => { tag(x, y, 6); return null; });
kraken_fill(L, hpts, (x, y) => { tag(x, y, 2); return null; });
for (let y = F.y - 8; y <= F.y + 8; y++) for (let x = F.x - 8; x <= F.x + 8; x++) if (inMound(x, y, F, 4.6)) tag(x, y, 5);
const sw = 1 - br, sx0 = kx + 13, sy0 = 65, sx1 = kx + 22 + sw * 1.2, sy1 = 69 + sw * 0.6, srr = 2.5 + sw * 0.7;
for (let y = sy0 - 5; y <= sy1 + 5; y++) for (let x = sx0 - 2; x <= sx1 + 4; x++) {
const ex = sx1 - sx0, ey = sy1 - sy0, l2 = ex * ex + ey * ey; let t = ((x + 0.5 - sx0) * ex + (y + 0.5 - sy0) * ey) / l2; t = kraken_cl(t, 0, 1);
const d = kraken_M.hypot(x + 0.5 - sx0 - ex * t, y + 0.5 - sy0 - ey * t), rr = srr * (1 - t * 0.2);
if (d <= rr) tag(x, y, 4);
}
for (let y = E.y - 10; y <= E.y + 10; y++) for (let x = E.x - 10; x <= E.x + 10; x++) if (inMound(x, y, E, 8.4)) tag(x, y, 3);
const x0 = kraken_M.max(0, kx - 42), x1 = kraken_M.min(W, kx + 46);
for (let y = 0; y < 92; y++) for (let x = x0; x < x1; x++) {
const i = y * W + x, pt = part[i];
if (!pt) continue;
let N, v, tex = 0;
if (pt === 1) {
N = mN(x, y);
const [lx, ly] = mLocal(x, y), fold = ly / mry;
{ const hf = (a, b) => kraken_vn(a / 7 + 30, b / 6 + 30, 41) * 0.8 + kraken_vn(a / 3 + 9, b / 3 + 9, 43) * 0.2;
const gx = hf(lx + 1, ly) - hf(lx - 1, ly), gy = hf(lx, ly + 1) - hf(lx, ly - 1), sx = gx * ct - gy * st, sy = gx * st + gy * ct;
N = kraken_norm(N[0] - sx * 1.9, N[1] - sy * 1.9, N[2]); }
const lit = N[0] * LK[0] + N[1] * LK[1] + N[2] * LK[2];
v = lit > 0.88 ? 8.4 : lit > 0.7 ? 7.6 : lit > 0.52 ? 6.8 : lit > 0.32 ? 6 : lit > 0.12 ? 5 : lit > -0.06 ? 4 : lit > -0.2 ? 3 : 2;
if (lit > -0.12 && lit < 0.02) v -= 1;                         // the core shadow along the terminator
v += kraken_env(kx, x, y) * 0.8;
for (const [c0, k0, l0, l1] of [[-4, 0.012, -6, 16], [9, 0.008, -18, 10]]) {
const g = lx - (c0 + ly * ly * k0 + kraken_M.sin(ly * 0.22 + c0) * 1.2);
if (ly > l0 && ly < l1) { if (g > -0.5 && g < 0.5) tex = -1.4; else if (g >= -1.5 && g <= -0.5 && tex === 0) tex = 0.7; }
}
const bn = kraken_vn(lx / 5.5 + 9, ly / 4.5 + 9, 11) * 0.7 + kraken_vn(lx / 2.4 + 3, ly / 2.4 + 3, 5) * 0.3;
if (bn < 0.32 && tex === 0) tex = -0.8;
if (fold > 0.5) { const f = (ly - lx * lx * 0.012 + br * 0.8) % 4.6; if (f < 1) tex = -1.6; else if (f < 2) tex = 0.7; }
else if (fold > 0.2 && tex === 0) { const f = (ly - lx * lx * 0.01 + kraken_M.sin(lx * 0.5) * 0.8) % 3.1; if (f < 0.6 && kraken_h2(kraken_M.floor(lx / 3) + 70, kraken_M.floor(ly / 3)) < 0.55) tex = -0.8; }
const wk = kraken_M.floor((lx + 60) / 3.6), wj = kraken_M.floor((ly + 60 + (wk & 1) * 1.8) / 3.6), wh = kraken_h(wk * 97 + wj * 13 + 3);
const fx = (lx + 60) / 3.6 - wk, fy = (ly + 60 + (wk & 1) * 1.8) / 3.6 - wj;
if (wh < 0.11 && fold < 0.45 && tex === 0) { if (fy < 0.4 && fx > 0.25 && fx < 0.75) tex = 1.4; else if (fy < 0.75 && fx > 0.25 && fx < 0.75) tex = -1.2; }
for (const [a0, b0] of [[-0.6, -2]]) {
const d = ly - (lx * a0 + b0 - 10);
if (lx > -12 && lx < 6 && kraken_M.abs(d) < 0.5) tex = 1.9;
else if (lx > -12 && lx < 6 && d > 0.5 && d < 1.3) tex = -1.1;
}
} else if (pt === 2 || pt === 4 || pt === 6) {
let u = (x + 0.5 - hcx) / (hrx + 1), w = (y + 0.5 - hcy) / (hry + 2); const r2 = u * u + w * w; if (r2 > 0.97) { const k = kraken_M.sqrt(0.97 / r2); u *= k; w *= k; }
N = kraken_norm(u, w, kraken_M.sqrt(kraken_M.max(0, 1 - u * u - w * w)) * 0.9);
if (pt === 4) { const ex = sx1 - sx0, ey = sy1 - sy0, l = kraken_M.hypot(ex, ey), nx = -ey / l, ny = ex / l, q = kraken_cl(((x + 0.5 - sx0) * nx + (y + 0.5 - sy0) * ny) / srr, -1, 1); N = kraken_norm(nx * q, ny * q, kraken_M.sqrt(1 - q * q)); }
v = 2.9 + (N[0] * LK[0] + N[1] * LK[1] + N[2] * LK[2]) * 5 + kraken_env(kx, x, y) * 0.7;
if (pt === 6) { v = 1.6 - (y - 66) * 0.04; const f = ((x - kx) * 0.5 + (y - 64) * 0.25 * kraken_M.sign(x - kx)) % 5; if (f > 0 && f < 1) v -= 0.8; else if (f >= 1 && f < 2) v += 0.6; }
else v -= kraken_M.max(0, (y - 63) / 7) * 1.7;                // shadow under the head, down into the web
const bn = kraken_vn((x - kx) / 4 + 20, y / 3.5, 23);
if (bn < 0.33) tex = -0.9;
const wk = kraken_M.floor((x - kx + 60) / 3), wj = kraken_M.floor((y + (wk & 1) * 1.5) / 3);
if (pt === 2 && kraken_h(wk * 41 + wj * 19) < 0.14 && y < 64) { const fy = (y + (wk & 1) * 1.5) / 3 - wj; tex = fy < 0.4 ? 1.3 : -1; }
} else {
const c = pt === 3 ? E : F, rr = pt === 3 ? 8.4 : 4.6;
let u = (x + 0.5 - c.x) / (rr + 1), w = (y + 0.5 - c.y) / (rr + 1); const r2 = u * u + w * w; if (r2 > 0.97) { const k = kraken_M.sqrt(0.97 / r2); u *= k; w *= k; }
N = kraken_norm(u, w, kraken_M.sqrt(kraken_M.max(0, 1 - u * u - w * w)) * 0.75);
v = 3.1 + (N[0] * LK[0] + N[1] * LK[1] + N[2] * LK[2]) * 5.2 + kraken_env(kx, x, y) * 0.7;
const d = kraken_M.hypot(x + 0.5 - c.x, (y + 0.5 - c.y) * 1.08), ang = kraken_M.atan2(y + 0.5 - c.y, x + 0.5 - c.x);
if (pt === 3 && d > 6.4 && kraken_M.abs(((ang + 3.2) * 2.6) % 1 - 0.5) < 0.1 && y > c.y - 1) tex = -1.2;
if (pt === 3 && kraken_M.abs(d - 7.6) < 0.5 && y > c.y + 2) tex = -1;
if (pt === 3 && d < 6.6 && tex === 0) tex = 0.9;
}
let c = SK[kraken_cl(kraken_M.round(v + tex), 0, 12)];
const hv = N[0] * -0.29 + N[1] * -0.42 + N[2] * 0.86;
if (tex > 1.2 && tex < 1.8 && hv > 0.88) c = hv > 0.94 ? '#e8cdb8' : SK[12];
if (tex >= 1.8) c = kraken_mx(SK[kraken_cl(kraken_M.round(v + 1.4), 0, 12)], P.SU[4], 0.3);   // scar tissue: paler, smoother
if (N[0] > 0.8 && pt !== 6) c = kraken_mx(c, P.RIM[3], 0.1 + 0.45 * (N[0] - 0.8) / 0.2);
L.d[i] = c;
}
const pl = part, ink = '#06020a';
for (let y = 1; y < 92; y++) for (let x = kraken_M.max(1, x0); x < kraken_M.min(W - 1, x1); x++) {
const i = y * W + x, pt = pl[i], dn = pl[i + W], up = pl[i - W], lf = pl[i - 1], rt = pl[i + 1];
if (pt === 1 && (dn === 2 || dn === 3 || dn === 5 || rt === 3 || lf === 3 || rt === 5 || lf === 5)) L.d[i] = kraken_mx(L.d[i], ink, 0.78);
if (pt === 2 && (up === 3 || up === 5 || lf === 3 || rt === 5 || lf === 4 || up === 4)) L.d[i] = kraken_mx(L.d[i], ink, 0.7);
if (pt === 6 && (up === 2 || up === 4)) L.d[i] = kraken_mx(L.d[i], ink, 0.8);
if (pt === 1 && dn === 6) L.d[i] = kraken_mx(L.d[i], ink, 0.6);
}
for (let y = kraken_M.floor(sy1 - srr); y <= sy1 + srr; y++) for (let x = kraken_M.floor(sx1 - 1); x <= sx1 + 2; x++) {
if (kraken_M.hypot((x + 0.5 - sx1 - 0.4) * 1.6, y + 0.5 - sy1) < srr * 0.6 && part[y * W + x] === 4) L.d[y * W + x] = P.CUP[x > sx1 ? 0 : 1];
}
L.outlineSel(0.8, '#06020a');
const idx = [], col = [];
for (let i = 0; i < W * H; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
const cIdx = [], cCol = [], cK = [];
for (let y = 0; y < 60; y++) for (let x = x0; x < x1; x++) {
const i = y * W + x; if (part[i] !== 1 || !L.d[i]) continue;
const N = mN(x, y), up = -N[1] * 0.8 - N[0] * 0.5, e = kraken_env(kx, x, y);
if (up < 0.4 || e < 0.25) continue;
cIdx.push(i); cCol.push(kraken_mx(L.d[i], P.CAUS[1], kraken_M.min(0.42, 0.12 + up * 0.22 + e * 0.1))); cK.push(x * 4096 + y);
}
return { idx: Int32Array.from(idx), col, E, F, caus: { idx: Int32Array.from(cIdx), col: cCol, xy: Int32Array.from(cK) } };
}
function kraken_eye(W, H, kx, lid, look) {
look = look || 0;
const P = kraken_P, SK = P.SK, IR = P.IRIS, out = [], put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) out.push(y * W + x, c); };
const ex = kx + kraken_EYE.x, ey = kraken_EYE.y, rx = 5.5, ry = 5.2;
const lidY = ey - ry + [3.2, 5.4, 7.8, 10.2, 1.9][lid];          // the lid's lower edge
const lowY = ey + ry - [1.2, 1.4, 1.8, 2.2, 0.9][lid];          // the lower lid rises a little as it shuts
for (let y = kraken_M.floor(ey - ry - 3); y <= ey + ry + 2; y++) for (let x = kraken_M.floor(ex - rx - 2); x <= ex + rx + 2; x++) {
const u = (x + 0.5 - ex) / rx, w = (y + 0.5 - ey) / ry, d = kraken_M.hypot(u, w);
if (d > 1.32) continue;
let c = null;
const yy = y + 0.5;
if (d <= 1 && yy > lidY && yy < lowY) {
const pu = kraken_M.abs(x + 0.5 - ex - 0.3 - look * 1.6) <= 2.6 && yy >= ey + 0.1 && yy < ey + 2.1;
if (pu) c = P.PUP;
else {
let v = 3.6 - d * 1.4 + w * 2.1 + u * 0.4;
if (d > 0.86) v = 1;
if (kraken_h2(kraken_M.floor(kraken_M.atan2(w, u) * 5 + 20), kraken_M.floor(d * 3)) < 0.28) v -= 1;   // striations
if (yy < lidY + 1.1) v -= 1.6;                        // the lid's shadow on the eye
c = IR[kraken_cl(kraken_M.round(v), 0, 6)];
}
} else if (d <= 1.06 && yy > lidY - 0.2 && yy < lowY + 0.6) c = SK[0];
if (c) put(x, y, c);
}
for (let x = kraken_M.floor(ex - rx - 1.6); x <= ex + rx + 1.6; x++) {
const u = (x + 0.5 - ex) / (rx + 1.4); if (kraken_M.abs(u) > 1) continue;
const ly = lidY + u * u * 0.6 * (lid < 3 ? 1 : 0.3) + u * (lid < 3 ? 1.1 : 0.4);   // the lid slants down toward the inner corner: a cold, weighing look
const yl = kraken_M.floor(ly);
put(x, yl, '#08030a');
put(x, yl - 1, SK[kraken_cl(kraken_M.round(7.4 - u * 2 - u * u * 3), 2, 10)]);
put(x, yl - 2, SK[kraken_cl(kraken_M.round(5.4 - u * 1.4 - u * u * 2), 2, 9)]);
}
for (let x = kraken_M.floor(ex - rx + 0.5); x <= ex + rx - 0.5; x++) {
const u = (x + 0.5 - ex) / rx; if (kraken_M.abs(u) > 0.95) continue;
const yl = kraken_M.floor(lowY + 0.3 - u * u * 1.2);
put(x, yl, SK[kraken_cl(kraken_M.round(5 + u), 3, 7)]);
put(x, yl + 1, SK[3]);
}
if (lid < 2 || lid === 4) { put(kraken_M.floor(ex - 2), kraken_M.floor(lidY + 1), P.SPEC); put(kraken_M.floor(ex - 1), kraken_M.floor(lidY + 1), '#9fd8c4'); }
for (let x = kraken_M.floor(ex - 7); x <= ex + 6; x++) {
const u = (x + 0.5 - ex) / 6.8; if (kraken_M.abs(u) > 1) continue;
const yb = kraken_M.floor(ey - 6.6 + u * u * 1.6 + u * 1.3);
put(x, yb, SK[kraken_cl(kraken_M.round(8.8 - u * 2.6 - u * u * 3.4), 2, 11)]);
put(x, yb + 1, SK[kraken_cl(kraken_M.round(4 - u * 1.2 - u * u * 2), 1, 7)]);
for (let yy = yb + 2; yy < kraken_M.floor(lidY + u * 1.1) - 2; yy++) put(x, yy, SK[2]);
}
const ink = '#06020a';
const horn = (pts) => {
for (const [dx, dy] of pts) for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1]]) { const hit = pts.some(([a, b]) => a === dx + ox && b === dy + oy); if (!hit) put(ex + dx + ox, ey + dy + oy, ink); }
pts.forEach(([dx, dy], i) => put(ex + dx, ey + dy, SK[i === 0 ? 6 : 7]));
};
horn([[0, -8], [1, -9], [2, -9]]);
horn([[-4, -8], [-4, -9]]);
return out;
}
function kraken_eyeFar(W, H, F, lid) {
const P = kraken_P, SK = P.SK, IR = P.IRIS, out = [], put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) out.push(y * W + x, c); };
const ex = F.x + 1.8, ey = F.y + 0.8, rx = 1.4, ry = 2.2, lidY = ey - ry + [2.4, 3, 3.8, 4.8, 1.8][lid];
for (let y = kraken_M.floor(ey - ry - 1); y <= ey + ry + 1; y++) for (let x = kraken_M.floor(ex - rx - 1); x <= ex + rx + 1; x++) {
const u = (x + 0.5 - ex) / rx, w = (y + 0.5 - ey) / ry, d = kraken_M.hypot(u, w);
if (d > 1.15) continue;
if (y + 0.5 < lidY - 1) continue;
if (y + 0.5 < lidY) { put(x, y, '#08030a'); continue; }
if (d > 0.95) { put(x, y, SK[0]); continue; }
const pu = kraken_M.abs(y + 0.5 - ey - 0.4) < 0.7 && kraken_M.abs(x + 0.5 - ex) < 1.8;
put(x, y, pu ? P.PUP : IR[kraken_cl(kraken_M.round(2.4 + w * 1.5 - d), 0, 5)]);
}
for (let x = kraken_M.floor(ex - rx - 1); x <= ex + rx; x++) { put(x, kraken_M.floor(lidY) - 2, SK[6]); put(x, kraken_M.floor(lidY) - 3, SK[4]); }
return out;
}
function kraken_shadeN(nx, ny, nz, base, k) { return base + (nx * kraken_LK[0] + ny * kraken_LK[1] + nz * kraken_LK[2]) * k; }
function kraken_rimmed(c, nx, a) { return nx > 0.7 ? kraken_mx(c, kraken_P.RIM[3], a * (nx - 0.7) / 0.3 + 0.08) : c; }
function kraken_gem(put, x, y, col, s) {
const dk = mix(col, '#0a0614', 0.5), md = mix(col, '#0a0614', 0.22), lt = mix(col, '#ffffff', 0.45);
if (s === 1) { put(x, y, lt); put(x + 1, y, col); put(x, y + 1, col); put(x + 1, y + 1, dk); return; }
if (s === 2) {
put(x + 1, y, lt); put(x, y + 1, lt); put(x + 1, y + 1, '#ffffff'); put(x + 2, y + 1, col);
put(x, y + 2, md); put(x + 1, y + 2, col); put(x + 2, y + 2, dk); put(x + 1, y + 3, dk);
return;
}
const rows = [[1, 3], [0, 4], [0, 4], [0, 4], [1, 3], [2, 2]];
rows.forEach(([a, b], j) => { for (let i = a; i <= b; i++) { let c = col; if (i <= 1 && j <= 2) c = lt; if (i >= 3 && j >= 2) c = md; if (j >= 4) c = dk; if (i === 4 && j >= 1) c = dk; put(x + i, y + j, c); } });
put(x + 1, y + 1, '#ffffff'); put(x + 2, y + 1, lt);
}
function kraken_halo(d, W, H, cx, cy, col, r, k, mask) {
for (let y = kraken_M.floor(cy - r); y <= cy + r; y++) for (let x = kraken_M.floor(cx - r); x <= cx + r; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const dd = kraken_M.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.1) / r; if (dd >= 1) continue;
const i = y * W + x; if (mask && mask[i]) continue;
let f = (1 - dd) * (1 - dd) * k;
if (dd > 0.6 && ((x + y) & 1)) f *= 0.5;
if (d[i]) d[i] = kraken_mxf(d[i], col, f);
}
}
function kraken_book(L, x0, y1, w, h, cs, kind, seed) {
const P = kraken_P, PG = P.PAGE;
for (let x = x0; x < x0 + w; x++) {
const u = (x + 0.5 - x0) / w, bow = kraken_M.round(kraken_M.sin(u * kraken_M.PI) * (h > 4 ? 1.4 : 1)), top = y1 - h - bow, bot = y1 + (kind ? kraken_M.round(kraken_M.sin(u * kraken_M.PI) * 0.6) : 0);
for (let y = top; y < bot; y++) {
const v = (y - top) / (bot - top);
let c;
if (kind === 1) {
if (y === top || y === bot - 1) c = cs[y === top ? 3 : 1];
else {
const wave = kraken_M.sin(x * 0.9 + y * 2.1 + seed) * 0.5 + kraken_M.sin(x * 0.37 + seed * 2) * 0.4;
let i = kraken_M.round(4 - v * 2.5 + wave + (u < 0.15 ? 0.6 : u > 0.85 ? -0.8 : 0));
if (((y + kraken_M.round(kraken_M.sin(x * 0.7 + seed) * 0.8)) % 2) === 0) i -= 1;
if (v > 0.66) i -= 1;                            // the tide line
c = PG[kraken_cl(i, 0, 6)];
}
} else {
let i = y === top ? 4 : v < 0.35 ? 3 : v < 0.75 ? 2 : 1;
if (u < 0.08) i = kraken_M.min(4, i + 1); if (u > 0.92) i = kraken_M.max(0, i - 1);
if (kraken_vn(x * 0.5 + seed, y * 0.5, 7) < 0.3) i = kraken_M.max(0, i - 1);      // water stains
c = cs[i];
if (kraken_M.abs(u - 0.22) < 0.04 || kraken_M.abs(u - 0.78) < 0.04) c = cs[kraken_M.max(0, i - 2)];   // raised bands
}
L.p(x, y, kraken_rimmed(c, (u - 0.5) * 2, 0.3));
}
}
}
function kraken_waresBase(L0, W, H, kx) {
const P = kraken_P, TE = P.TERRA, BK = P.BK, L = Layer(W, H);
kraken_book(L, kx - 96, 96, 28, 6, BK[0], 0, 1);
kraken_book(L, kx - 94, 90, 24, 6, BK[1], 1, 3);
kraken_book(L, kx - 93, 83, 21, 5, BK[2], 0, 5);
kraken_book(L, kx - 91, 77, 17, 4, BK[1], 1, 7);
kraken_barnacle(L, kx - 93, 95, 1); kraken_barnacle(L, kx - 72, 95, 2);
kraken_amphora(L, kx - 130, 89, 1);
kraken_amphora(L, kx + 128, 96, 0);
kraken_amphora(L, kx - 168, 96, 0);
kraken_amphora(L, kx + 176, 89, 1);
kraken_chest(L, kx - 222, 96);
kraken_lantern(L, kx + 222, 96);
kraken_book(L, kx + 140, 96, 20, 5, BK[2], 1, 9);
kraken_book(L, kx + 142, 91, 16, 4, BK[0], 0, 11);
kraken_amphora(L, kx - 262, 96, 0);
kraken_amphora(L, kx + 258, 96, 0);
L.outlineSel(0.75);
for (let i = 0; i < W * H; i++) if (L.d[i]) { const far = kraken_M.min(1, kraken_M.abs((i % W) - kx) / 220); L0.d[i] = kraken_mx(L.d[i], '#0c2630', 0.24 + far * 0.22); }
}
function kraken_amphora(L, x, y, lying) {
const TE = kraken_P.TERRA, B = kraken_P.BARN;
const len = 25, ease = k => k * k * (3 - 2 * k);
const prof = u => u < 0.05 ? 2.4 : u < 0.2 ? 1.5 : u < 0.34 ? 1.5 + kraken_M.sqrt((u - 0.2) / 0.14) * 3.8 : u < 0.58 ? 5.3 - (u - 0.34) * 1.2 : u < 0.9 ? 5 - ease((u - 0.58) / 0.32) * 3.9 : u < 0.96 ? 1.3 : 0.9;
const put = (i, j, c) => lying ? L.p(x + i, y + 6 + j - 5, c) : L.p(x + j, y - len + i, c);
for (let i = 0; i <= len; i++) {
const u = i / len, r = prof(u);
for (let j = -kraken_M.ceil(r); j <= kraken_M.ceil(r); j++) {
const q = (j + 0.5) / (r + 0.5); if (kraken_M.abs(q) > 1) continue;
const nz = kraken_M.sqrt(1 - q * q);
const lit = lying ? kraken_shadeN(0, q * 0.9, nz, 3.3, 3.6) : kraken_shadeN(q * 0.9, -0.15, nz, 3.3, 3.6);
const px = lying ? x + i : x + j, py = lying ? y + 1 + j : y - len + i;
let v = lit - (kraken_vn(px * 0.6, py * 0.6, 4) < 0.3 ? 1 : 0);
if (u < 0.05 && kraken_M.abs(q) < 0.45) v = 0;                               // the dark mouth
if (kraken_M.abs(u - 0.05) < 0.02) v -= 1;
let c = TE[kraken_cl(kraken_M.round(v), 0, 6)];
if (kraken_vn(px * 0.4 + 7, py * 0.4, 9) > 0.74) c = kraken_mx(c, B[3], 0.45);     // crust
put(i, j, kraken_rimmed(c, lying ? 0 : q, 0.35));
}
}
for (const sd of [-1, 1]) {
if (lying && sd > 0) continue;
const pts = [[3, 2.4], [3, 3.6], [4, 4.3], [5, 4.6], [6, 4.6], [7, 4.4], [8, 4.2]];
pts.forEach(([i, r], k) => put(i, sd * kraken_M.round(r), TE[k < 3 ? 4 : 3]));
}
}
function kraken_chest(L, x, y) {
const WD = kraken_P.WOOD, IR = kraken_P.IRON;
for (let j = 0; j < 9; j++) for (let i = 0; i < 20; i++) {
let c = WD[j === 0 ? 7 : j < 4 ? 5 : 4]; if (i === 0) c = WD[6]; if (i === 19) c = WD[2]; if (j === 8) c = WD[2];
if (i === 4 || i === 15) c = IR[j === 0 ? 5 : 3];
if (j === 3 && (i === 9 || i === 10)) c = IR[5];
L.p(x + i, y - 9 + j, c);
}
for (let i = 0; i < 20; i++) { L.p(x + i + 1, y - 13, WD[6]); L.p(x + i + 1, y - 12, WD[4]); L.p(x + i, y - 11, WD[3]); L.p(x + i, y - 10, '#030506'); if (i === 4 || i === 15) { L.p(x + i + 1, y - 13, IR[4]); L.p(x + i + 1, y - 12, IR[3]); } }
kraken_barnacle(L, x + 2, y - 1, 2); kraken_barnacle(L, x + 17, y - 1, 1);
}
function kraken_lantern(L, x, y) {
const IR = kraken_P.IRON;
for (let j = 0; j < 13; j++) for (let i = -4; i <= 4; i++) {
let c;
if (j < 2) c = IR[j === 0 ? 4 : 3]; else if (j > 10) c = IR[3];
else if (kraken_M.abs(i) === 4 || i === 0) c = IR[2];
else c = j < 6 ? (i < 0 ? '#3a5a48' : '#2a4438') : (i < 0 ? '#2c4a3c' : '#1e3430');
L.p(x + i, y - 13 + j, c);
}
L.p(x, y - 15, IR[3]).p(x - 1, y - 14, IR[3]).p(x + 1, y - 14, IR[2]).p(x - 2, y - 9, '#6a9a80');
}
function kraken_waresMid(W, H, kx) {
const P = kraken_P, BR = P.BRASS, VD = P.VERD, CO = P.COP, L = Layer(W, H);
const bx = kx + 55, top = 78, bot = 96;
const prof = y => { const u = (y - top) / (bot - top); return u < 0.08 ? 4.6 : u < 0.2 ? 5.6 : u < 0.62 ? 5.8 + u * 1.1 : 6.5 + (u - 0.62) / 0.38 * 2.3; };
for (let y = top; y < bot; y++) {
const r = prof(y);
for (let x = kraken_M.floor(bx - r); x <= bx + r; x++) {
const q = (x + 0.5 - bx) / r; if (kraken_M.abs(q) > 1) continue;
const u = (y - top) / (bot - top), lip = u > 0.84;
let i = kraken_shadeN(q, lip ? 0.2 : -0.35, kraken_M.sqrt(1 - q * q), 2.4, 4);
if (y === top) i += 1;
if (lip && y === bot - 3) i += 1.2;
if (y === bot - 1) i -= 1.5;
if (kraken_M.abs(u - 0.5) < 0.04 || kraken_M.abs(u - 0.58) < 0.03) i -= 1.2;       // the cast bands
let c = BR[kraken_cl(kraken_M.round(i), 0, 7)];
if (kraken_vn(x * 0.45 + 2, y * 0.5, 13) > 0.6 && !(lip && y === bot - 3)) c = VD[kraken_cl(kraken_M.round(i - 0.8), 0, 5)];   // verdigris
if (kraken_M.abs(q) > 0.97 && q < 0) c = BR[1];
L.p(x, y, kraken_rimmed(c, q, 0.5));
}
}
for (const [dx, dy, c] of [[-2, -1, 3], [-1, -2, 4], [0, -2, 4], [1, -2, 3], [2, -1, 2], [-2, 0, 2], [2, 0, 1]]) L.p(bx + dx, top + dy, BR[c]);
L.p(bx + 1, top + 5, BR[6]).p(bx - 3, top + 4, BR[7]);
kraken_barnacle(L, bx + 4, bot - 2, 1);
const cx = kx + 73, cy = 90;
for (let y = cy - 9; y <= cy - 1; y++) for (let x = cx - 1; x <= cx + 6; x++) {        // the open lid, leaning back
const d = kraken_M.hypot((x + 0.5 - cx - 2.6) * 1.1, y + 0.5 - cy + 5); if (d > 4.3) continue;
L.p(x, y, d > 3.3 ? BR[2] : BR[1]);
}
for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = kraken_M.hypot(dx, dy);
if (d > 5.6 || y > 95) continue;
if (d > 4.2) { const a2 = kraken_M.atan2(dy, dx); L.p(x, y, BR[kraken_cl(kraken_M.round(3.6 - kraken_M.cos(a2 + 0.9) * 2.6), 1, 7)]); }
else L.p(x, y, d > 3.6 ? '#6e6a56' : (dy < -1 && dx < 0 ? '#c8c4aa' : '#a8a48c'));
}
for (const [dx, dy] of [[0, -3], [0, 3], [-3, 0], [3, 0]]) L.p(cx + dx, cy + dy, '#4a4636');
L.p(cx + 1, cy - 2, '#a83a2e').p(cx + 1, cy - 1, '#c8483a').p(cx, cy, '#2a241c').p(cx - 1, cy + 1, '#5a5444').p(cx - 1, cy + 2, '#5a5444');   // the needle
L.p(cx, cy - 7, BR[4]).p(cx - 1, cy - 7, BR[3]).p(cx + 1, cy - 7, BR[2]).p(cx, cy - 8, BR[3]);
L.p(cx - 3, cy - 3, '#eef0d8');
const hx = kx + 96, hy = 81;
const verd = (x, y) => kraken_vn(x * 0.55 + 3, y * 0.14, 31) > 0.64 || kraken_vn(x * 0.3, y * 0.3 + 9, 37) > 0.78;
for (let y = 88; y < 96; y++) {                           // breastplate, shoulders rounded
const v = (y - 88) / 8, w2 = 9 + v * 3.5 + (y > 89 ? 0.8 : 0);
for (let x = kraken_M.floor(hx - w2); x <= hx + w2; x++) {
const q = (x + 0.5 - hx) / w2;
let i = kraken_shadeN(q * 0.9, -0.55 + v * 0.4, 0.55, 3.3, 3.2);
if (y >= 93) i = kraken_shadeN(q * 0.9, 0, 0.8, 3.4, 2.6);
let c = y >= 93 ? BR[kraken_cl(kraken_M.round(i), 0, 7)] : CO[kraken_cl(kraken_M.round(i), 0, 7)];
if (y === 93) c = BR[kraken_cl(kraken_M.round(i + 1), 0, 7)];
if (y === 95) c = BR[kraken_cl(kraken_M.round(i - 1.5), 0, 7)];
if (y === 94 && ((x - hx + 41) % 4 === 0)) c = BR[6];                 // studs round the rim
if (y >= 93 && y <= 94 && ((x - hx + 41) % 4 === 1)) c = BR[1];
if (y < 93 && verd(x, y)) c = VD[kraken_cl(kraken_M.round(i - 0.6), 0, 5)];
L.p(x, y, kraken_rimmed(c, q, 0.5));
}
}
for (let y = hy - 10; y <= 89; y++) for (let x = hx - 10; x <= hx + 10; x++) {     // the bonnet
const dx = (x + 0.5 - hx) / 9.2, dy = (y + 0.5 - hy) / 9.6, d = dx * dx + dy * dy;
if (d > 1) continue;
const nz = kraken_M.sqrt(1 - d);
const i = kraken_shadeN(dx, dy, nz, 3.0, 4.6);
let c = CO[kraken_cl(kraken_M.round(i), 0, 7)];
if (i > 6.3 && i < 7.2) c = CO[7];
if (verd(x, y) && i < 6) c = VD[kraken_cl(kraken_M.round(i - 0.6), 0, 5)];
L.p(x, y, kraken_rimmed(c, dx, 0.6));
}
for (let x = hx - 8; x <= hx + 8; x++) {                // the neck ring
const q = (x + 0.5 - hx) / 8;
L.p(x, 88, BR[kraken_cl(kraken_M.round(kraken_shadeN(q, -0.4, 0.8, 3.6, 3)), 0, 7)]);
L.p(x, 89, BR[kraken_cl(kraken_M.round(kraken_shadeN(q, 0.3, 0.8, 2.6, 2.4)), 0, 7)]);
}
for (let y = hy - 6; y <= hy + 6; y++) for (let x = hx - 6; x <= hx + 6; x++) {
const d = kraken_M.hypot(x + 0.5 - hx, y + 0.5 - hy - 0.5);
if (d > 5.4) continue;
if (d < 3.5) L.p(x, y, d < 2.6 ? '#04070a' : '#0a1214');
else { const a = kraken_M.atan2(y + 0.5 - hy - 0.5, x + 0.5 - hx); L.p(x, y, BR[kraken_cl(kraken_M.round(3.8 - kraken_M.cos(a + 0.9) * 2.4), 1, 7)]); }
}
for (const [dx, dy] of [[-5, -2], [4, -2], [-5, 3], [4, 3]]) L.p(hx + dx, hy + dy, BR[2]);   // the guard's bolts
L.p(hx - 2, hy - 4, BR[7]).p(hx - 3, hy - 3, BR[6]);
for (let y = hy - 4; y <= hy + 4; y++) for (let x = hx - 10; x <= hx - 6; x++) {
const d = kraken_M.hypot((x + 0.5 - hx + 8) * 1.7, y + 0.5 - hy - 0.4); if (d > 3.7) continue;
L.p(x, y, d > 2.6 ? BR[x < hx - 8 ? 4 : 2] : (y < hy - 1 ? '#3a6a66' : '#1a3436'));
}
L.p(hx - 9, hy - 2, '#9ad0c0');
for (const [dx, dy, c] of [[4, -9, 3], [5, -10, 4], [5, -11, 5], [6, -12, 5], [7, -12, 4], [8, -12, 3], [9, -12, 2], [6, -11, 2], [9, -11, 1], [10, -12, 2], [10, -11, 1]]) L.p(hx + dx, hy + dy, BR[c]);
kraken_barnacle(L, hx + 5, hy + 6, 2); kraken_barnacle(L, hx - 10, 94, 1);
L.outlineSel(0.75);
const idx = [], col = [];
for (let i = 0; i < W * H; i++) if (L.d[i]) { idx.push(i); col.push(kraken_mx(L.d[i], '#0c2630', 0.18)); }
return { idx: Int32Array.from(idx), col };
}
const kraken_CLAM = { x: 0, y: 92 };
function kraken_clam(W, H, kx, shut) {
shut = shut || 0;
const P = kraken_P, G = P.GEM, L = Layer(W, H), cx = kx + kraken_CLAM.x, cy = kraken_CLAM.y;
const SH = ['#141418', '#22222a', '#323240', '#444352', '#5a5666', '#726c7c', '#8e8696'];
if (!shut) for (let y = cy - 12; y <= cy; y++) for (let x = cx - 13; x <= cx + 13; x++) {
const dx = (x + 0.5 - cx) / 13, dy = (cy - y - 0.5) / 11;
const rimY = 1 - dx * dx;
if (dy > rimY || dy < 0) continue;
const ang = kraken_M.atan2(dy * 11, dx * 13), rib = kraken_M.abs(((ang * 5.5) % 1 + 1) % 1 - 0.5);
let i = 2.4 + dy * 1.6 - dx * 0.8 + (rib < 0.18 ? -1 : rib > 0.38 ? 0.7 : 0);
if (dy > rimY - 0.12) i += 1.2;
L.p(x, y, SH[kraken_cl(kraken_M.round(i), 0, 6)]);
}
for (let y = cy - 2; y <= cy + 1; y++) for (let x = cx - 12; x <= cx + 12; x++) L.p(x, y, y === cy - 2 ? '#4a3e56' : '#2a2234');
const put = (x, y, c) => L.p(x, y, c);
{ const tx = cx + 1, ty = cy - 7, T = P.TILE;
for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) {
let c = j === 6 || i === 6 ? T[1] : T[0];
if (j === 6 && i === 6) c = T[2];
if (i === 0 && j < 6) c = mix(T[0], '#ffffff', 0.15);
if (kraken_vn((tx + i) * 0.6, (ty + j) * 0.6, 51) < 0.3) c = mix(c, '#7a8c80', 0.3);
L.p(tx + i, ty + j, c);
}
L.text(tx + 2, ty + 1, 'Q', P.INK); }
kraken_gem(put, cx - 8, cy - 5, G[1], 3);
kraken_gem(put, cx - 3, cy - 3, G[2], 2);
kraken_gem(put, cx + 8, cy - 3, G[5], 2);
kraken_gem(put, cx + 11, cy - 1, G[4], 1);
kraken_gem(put, cx - 11, cy - 2, G[3], 1);
if (shut) {
const hh = [0, 8, 5, 3][shut];
for (let x = cx - 13; x <= cx + 13; x++) {
const u = (x + 0.5 - cx) / 13, fl = kraken_M.abs(kraken_M.sin((x - cx) * 0.62)), top = cy - 1 - kraken_M.round(hh * (1 - u * u)) - kraken_M.round(fl * 0.8);
for (let y = top; y <= cy; y++) {
const ang = kraken_M.atan2(cy - y, (x - cx) * 0.8), rib = kraken_M.abs(((ang * 5.5) % 1 + 1) % 1 - 0.5);
let i = 3.6 - (y - top) * 0.25 - u * 0.9 + (rib < 0.18 ? -1 : rib > 0.38 ? 0.6 : 0);
if (y === top) i = 5.4 - (u > 0.4 ? 1 : 0);
L.p(x, y, kraken_rimmed(SH[kraken_cl(kraken_M.round(i), 0, 6)], u, 0.35));
}
if (shut === 3 && kraken_M.abs(u) < 0.6 && kraken_h(x) < 0.5) L.p(x, cy, mix(G[1], '#1a0a20', 0.3));   // the gems' light through the seam
}
}
for (let x = cx - 13; x <= cx + 13; x++) {
const u = (x + 0.5 - cx) / 13, fl = kraken_M.abs(kraken_M.sin((x - cx) * 0.62)), lipY = cy - 1 + kraken_M.round(fl * 1.6) + kraken_M.round(u * u * 2);
for (let y = lipY; y <= cy + 5 - kraken_M.round(u * u * 3); y++) {
let i = 4.6 - (y - lipY) * 0.7 - u * 0.8 + (fl > 0.7 ? 0.6 : 0);
if (y === lipY) i = 6 - (u > 0.4 ? 1 : 0);
L.p(x, y, kraken_rimmed(SH[kraken_cl(kraken_M.round(i), 0, 6)], u, 0.35));
}
}
L.outlineSel(0.75);
const idx = [], col = [];
for (let i = 0; i < W * H; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx: Int32Array.from(idx), col };
}
function kraken_arms(kx, T, v) {
const S = kraken_M.sin, C = kraken_M.cos, tau = kraken_M.PI * 2;
const w = (per, off) => S((T / per + off) * tau);
const A = {};
{ const a = w(6400, 0), b = w(6400, 0.25), lf = v ? v.lift : 0, tk = v ? v.tuck : 0;
const P1 = [[kx - 8, 72, 7.2, -0.5], [kx - 24, 75, 5.6, -0.55], [kx - 38 + a * 0.6, 70, 4.8, -0.6], [kx - 46 + a, 61, 4, -0.65], [kx - 48 + a * 1.4, 52 + b * 0.6, 3.3, -0.8]];
P1[2][1] -= lf * 3; P1[3][0] += lf * 1; P1[3][1] -= lf * 7; P1[4][0] += lf * 2; P1[4][1] -= lf * 11;
P1[2][0] += tk * 2; P1[2][1] += tk * 3; P1[3][0] += tk * 5; P1[3][1] += tk * 8; P1[4][0] += tk * 9; P1[4][1] += tk * 14;
A.F1 = [P1, { len: 24 - tk * 5, k0: 0.05 + tk * 0.1, k1: 0.34 + b * 0.04 + tk * 0.3, r1: 0.7, sd: -1 }]; }
{ const a = w(8400, 0.3);
A.F3 = [[[kx - 14, 70, 7, 0.85], [kx - 30, 77, 5.4, 0.9], [kx - 48, 76, 4.6, 0.9], [kx - 64, 71 + a * 0.4, 3.9, 0.9], [kx - 75, 70 + a * 0.6, 3.2, 0.85]], { len: 13, k0: -0.05, k1: -0.36 - a * 0.06, r1: 0.6, sd: 0.6 }]; }
{ const a = w(9200, 0.1), b = w(9200, 0.35);
A.F2 = [[[kx - 11, 68, 9, 0.6], [kx - 22, 81, 7.4, 0.55], [kx - 36, 90, 6.2, 0.5], [kx - 50, 94, 5.2, 0.5], [kx - 58 + b * 0.5, 100, 4.4, 0.45]], { len: 33 + a, k0: -0.07, k1: -0.5 - a * 0.07, r1: 0.6, sd: 0.3 }]; }
{ const a = w(7600, 0.6), b = w(7600, 0.85);
A.F4 = [[[kx + 11, 70, 8, -0.75], [kx + 19, 82, 6.6, -0.8], [kx + 25, 91, 5.4, -0.85], [kx + 33, 95, 4.4, -0.9], [kx + 40, 94 + b * 0.3, 3.6, -0.9]], { len: 12, k0: -0.05, k1: -0.42 - a * 0.08, r1: 0.6, sd: -0.6 }]; }
{ const a = w(10400, 0.45);
A.F5 = [[[kx + 14, 66, 6.8, -0.75], [kx + 29, 70, 5.6, -0.8], [kx + 41, 78, 4.6, -0.8], [kx + 50, 85 + a * 0.3, 3.9, -0.85], [kx + 59, 86, 3.4, -0.9], [kx + 63.5, 83, 2.9, -0.95]], { len: 11, k0: -0.04, k1: -0.36 - a * 0.06, r1: 0.6, sd: -1 }]; }
{ const a = w(5600, 0.2);
A.F6 = [[[kx + 12, 72, 6.4, -0.85], [kx + 26, 82, 5.4, -0.9], [kx + 44, 88, 4.4, -0.9], [kx + 64, 89 + a * 0.3, 3.6, -0.9], [kx + 80, 87, 3.1, -0.9], [kx + 88, 85, 2.8, -0.9]], null]; }
{ const a = w(5600, 0.2), b = w(5600, 0.45);
A.F6t = [[[kx + 96, 82, 2.6, -0.3], [kx + 99, 85, 2.4, -0.35], [kx + 102 + b * 0.4, 86, 2.1, -0.5]], { len: 10, k0: -0.08, k1: -0.5 - a * 0.1, r1: 0.5, sd: -0.9 }]; }
{ const a = w(7000, 0.7), b = w(7000, 0.95);
A.B1 = [[[kx + 20, 63, 5.6, 0.5], [kx + 33, 59, 4.8, 0.55], [kx + 41 + b * 0.5, 48, 4, 0.6], [kx + 43 + b, 37, 3.2, 0.6]], { len: 20, k0: -0.06, k1: -0.36 - a * 0.06, r1: 0.6, sd: 0.8 }]; }
return A;
}
const kraken_SHIM = 3600, kraken_NPH = 18;          // the shafts' shimmer loop and how many steps it's cut into
function kraken_time(t) {
const T = ((t % 1e9) + 1e9) % 1e9;
const br = kraken_M.round((0.5 - 0.5 * kraken_M.cos(T / 4600 * kraken_M.PI * 2)) * 7) / 7;
const u = T % 7400;
let lid = 0;
if (u >= 6000 && u < 6760) { const k = u - 6000; lid = k < 110 ? 1 : k < 230 ? 2 : k < 440 ? 3 : k < 580 ? 2 : 1; }
else if (u >= 2600 && u < 3900) lid = 1;
const ph = kraken_M.floor((T % kraken_SHIM) / kraken_SHIM * kraken_NPH);
return { T, br, lid, ph };
}
const kraken_ARMPER = { B1: 7000, F1: 6400, F2: 9200, F3: 8400, F4: 7600, F5: 10400, F6: 5600, F6t: 5600 };
const kraken_ARMSTEPS = 32;
function kraken_armT(name, T) { const per = kraken_ARMPER[name], st = per / kraken_ARMSTEPS; return kraken_M.floor((T % per) / st) * st; }
function kraken_caustic(x, y, p) {
const a = x * 0.36 + 1.6 * kraken_M.sin(y * 0.27 + p) + 0.8 * kraken_M.sin(x * 0.13 - y * 0.08 + p * 0.7);
const b = y * 0.5 + x * 0.12 + 1.4 * kraken_M.sin(x * 0.21 - p * 1.3) + 0.6 * kraken_M.sin(y * 0.4 + p);
return kraken_M.min(kraken_M.abs(kraken_M.sin(a)), kraken_M.abs(kraken_M.sin(b)));
}
const kraken_mxT = new Map();
function kraken_mxTo(c, to, k) {
const key = to + k; let tab = kraken_mxT.get(key);
if (!tab) { tab = new Map(); kraken_mxT.set(key, tab); }
let v = tab.get(c); if (v === undefined) { if (tab.size > 20000) tab.clear(); v = kraken_mx(c, to, k); tab.set(c, v); }
return v;
}
function kraken_phaseBase(st, W, H, kx, ph) {
const P = kraken_P, S = kraken_shaftList(kx), d = st.d.slice(), p = ph / kraken_NPH * kraken_M.PI * 2;
const A = new Float64Array(W * 100);
for (const [x0, y0, w, s] of S) for (let y = kraken_M.max(0, kraken_M.ceil(y0)); y < 100; y++) {
const dy = y - y0, c = x0 + kraken_SLOPE * dy, hw = w * (1 + dy / 120) * (1 + 0.07 * kraken_M.sin(dy * 0.09 - p));
const fin = kraken_M.min(1, (dy + 1) / 6), fall = 1 - dy / 160, pulse = 0.82 + 0.18 * kraken_M.sin(dy * 0.11 - p), amp = s * fin * fall;
const xa = kraken_M.max(0, kraken_M.floor(c - 1.25 * hw - 1)), xb = kraken_M.min(W - 1, kraken_M.ceil(c + 1.25 * hw));
for (let x = xa; x <= xb; x++) {
const off = x + 0.5 - c, u = kraken_M.abs(off) / hw;
if (u >= 1.25) continue;
const ray = 0.78 + 0.22 * kraken_M.sin(off / hw * 5.2 + p * 0.5 + x0);
A[y * W + x] += amp * ray * pulse * (u < 1 ? 1 - u * u * 0.6 : (1.25 - u) / 0.25 * 0.4);
}
}
for (let y = 0; y < 100; y++) for (let x = 0; x < W; x++) {
const i = y * W + x;
let a = A[i];
if (a <= 0.02) continue;
if (kraken_calm(W, x, y)) a *= 0.35;
if (st.mask[i] === 2) a *= 0.25;                     // the wares on the counter: barely
let k = kraken_M.min(0.42, a * 0.3);
k = kraken_M.round(k * 25) / 25;
if (k < 0.04) continue;
d[i] = kraken_mxTo(d[i], P.SHAFT, k);
}
for (let y = 60; y < 100; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, m = st.mask[i];
if (m !== 3 && m !== 4) continue;
const l = kraken_shaftAt(S, W, x, y);
if (l < 0.25) continue;
const c = kraken_caustic(x, y * (m === 3 ? 2.2 : 1.4), p);
if (c < 0.16) d[i] = kraken_mx(d[i], P.CAUS[l > 0.7 ? 2 : 1], kraken_M.min(0.75, l * 0.7));
else if (c < 0.3) d[i] = kraken_mx(d[i], P.CAUS[0], kraken_M.min(0.4, l * 0.35));
}
kraken_weed(d, st, W, H, kx, p);
return d;
}
function kraken_weed(d, st, W, H, kx, p) {
const P = kraken_P, WE = P.WEED;
const strands = [[-150, 8, 22, 1, 0], [-118, 14, 14, 1, 1], [-84, 5, 18, 1, 2], [68, 9, 16, 1, 3], [104, 6, 24, 1, 4], [140, 12, 12, 1, 5], [-205, 4, 30, 1, 6], [196, 6, 28, 1, 7], [250, 3, 22, 1, 8], [-250, 6, 20, 1, 9],
[-138, 96, 26, -1, 10], [-112, 96, 18, -1, 11], [118, 96, 22, -1, 12], [134, 96, 30, -1, 13], [-190, 96, 34, -1, 14], [206, 96, 30, -1, 15], [-236, 96, 22, -1, 16], [244, 96, 26, -1, 17]];
for (const [rx, y0, len, dir, sd] of strands) {
const x0 = kx + rx;
if (x0 < -10 || x0 > W + 10) continue;
for (let j = 0; j < len; j++) {
const f = j / len, y = y0 + dir * j;
const sway = kraken_M.sin(p + sd * 1.7 + j * 0.16) * f * f * (dir > 0 ? 2.2 : 3) + kraken_M.sin(sd * 3.1) * f * 2;
const x = kraken_M.round(x0 + sway), wd = dir > 0 ? (f < 0.8 ? 2 : 1) : (f < 0.15 ? 2 : f < 0.9 ? 3 : 1);
for (let k = 0; k < wd; k++) {
const xx = x + k - (wd > 2 ? 1 : 0); if (xx < 0 || xx >= W || y < 0 || y >= H) continue;
const i = y * W + xx; if (st.mask[i] === 2 || kraken_calm(W, xx, y)) continue;
let c = WE[kraken_cl(2 + (k === 0 ? 1 : 0) + (dir < 0 && f > 0.4 ? 1 : 0) + ((j + sd) % 5 === 0 ? 1 : 0), 0, 8)];
d[i] = kraken_mx(c, '#0c2630', 0.25 + (dir > 0 ? 0.15 : 0));
}
if (dir < 0 && j % 4 === 2 && f > 0.2) { const xx = x + ((j >> 2) & 1 ? 2 : -2); if (xx >= 0 && xx < W && st.mask[y * W + xx] !== 2) d[y * W + xx] = kraken_mx(WE[4], '#0c2630', 0.25); }
}
}
}
function kraken_bubbles(d, W, H, kx, T) {
const P = kraken_P, put = (x, y, c, k) => { x = kraken_M.round(x); y = kraken_M.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; d[i] = k >= 1 ? c : kraken_mxf(d[i], c, k); };
const src = [[kx + 106, 68, 900, 5, 2, 26], [kx - 128, 87, 2600, 3, 1, 36], [kx + 40, 82, 5200, 2, 2, 46], [kx - 60, 84, 4300, 3, 3, 38], [kx + 150, 88, 3100, 3, 1, 40], [kx - 190, 86, 3700, 3, 2, 44]];
src.forEach(([sx, sy, per, n, big, life], si) => {
for (let b = 0; b < n; b++) {
const t0 = (T + si * 977 + b * per / n) % per, age = t0 / per;
const rise = t0 / 1000 * (11 + (b % 3) * 2.5);
if (rise > life) continue;
const y = sy - rise, x = sx + kraken_M.sin(t0 / 260 + b * 2 + si) * (0.6 + rise * 0.04) + (b % 2 ? 1 : -1) * rise * 0.05;
if (kraken_calm(W, kraken_M.round(x), kraken_M.round(y))) continue;
const sz = (b === 0 && big > 1) ? 3 : (b % 3 === 1 ? 2 : 1);
const fade = rise > life - 6 ? 0.5 : 1;
if (sz === 1) put(x, y, '#9cd8cc', 0.7 * fade);
else if (sz === 2) { put(x, y, '#c8f2e8', 0.85 * fade); put(x + 1, y, '#6aa8a0', 0.6 * fade); put(x, y + 1, '#6aa8a0', 0.6 * fade); put(x + 1, y + 1, '#3e7874', 0.4 * fade); }
else { for (const [dx, dy] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) put(x + dx, y + dy, '#8ccac0', 0.65 * fade); put(x, y, '#e4fff6', 0.9 * fade); }
}
});
}
function kraken_motes(d, W, H, kx, T, S) {
for (let i = 0; i < 34; i++) {
const per = 9000 + (i * 1373) % 6000, ph = ((T + i * 2311) % per) / per;
const x0 = kraken_h(i * 7 + 1) * W, y0 = kraken_h(i * 13 + 2) * 96;
const x = kraken_M.round(x0 + kraken_M.sin(ph * 6.28 + i) * 4 + ph * 6), y = kraken_M.round(y0 + ph * 9 - 4);
if (x < 0 || y < 0 || x >= W || y >= 96) continue;
const l = kraken_shaftAt(S, W, x, y);
if (l < 0.3) continue;
const k = y * W + x;
d[k] = kraken_mxf(d[k], '#dcfff0', kraken_M.min(0.6, l * 0.5) * (ph < 0.1 ? ph * 10 : ph > 0.9 ? (1 - ph) * 10 : 1));
}
}
const kraken_cache = { st: new Map(), base: new Map(), body: new Map(), eye: new Map(), arm: new Map(), out: new Map() };
function kraken_memo(map, key, fn) {
let v = map.get(key);
if (v === undefined) { if (map.size > 900) map.clear(); v = fn(); map.set(key, v); }
return v;
}
function kraken_static(W, H, kx) {
const room = kraken_room(W, H, kx), L = room.L, mask = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) if (room.kind[i] === 5) mask[i] = 4;
kraken_counter(L, W, H, kx);
for (let x = 0; x < W; x++) for (let y = 96; y < 100; y++) mask[y * W + x] = 3;
const before = L.d.slice();
kraken_waresBase(L, W, H, kx);
for (let i = 0; i < W * H; i++) if (L.d[i] !== before[i]) mask[i] = 2;
const mid = kraken_waresMid(W, H, kx), clam = kraken_clam(W, H, kx);
for (const k of mid.idx) mask[k] = 2;
for (const k of clam.idx) mask[k] = 2;
return { d: L.d, mask, mid, clam, kind: room.kind };
}
const kraken_ARMO = { B1: 7, F1: 1, F2: 2, F3: 3, F4: 4, F5: 5, F6: 6, F6t: 9 };
function kraken_armPx(W, H, kx, name, T, v) {
const Tq = kraken_armT(name, T), vk = v && (v.lift || v.tuck) ? '|' + v.lift + '|' + v.tuck : '';
return kraken_memo(kraken_cache.arm, W + '|' + name + '|' + Tq + vk, () => kraken_armBuild(W, H, kx, name, kraken_arms(kx, Tq, vk ? v : null)[name]));
}
function kraken_armBuild(W, H, kx, name, def, noGlow) {
{
const [pts, curl] = def;
const smp = kraken_armPath(pts, curl), o = { root: name === 'F6t' ? 0 : 7, seed: kraken_ARMO[name], env: (x, y) => kraken_env(kx, x, y) * 0.9 };
const glowClam = (x, y) => { const d = kraken_M.hypot(x - kx, (y - 90) * 1.3); return d < 24 ? (1 - d / 24) * 1.1 : 0; };
if (name === 'F2' || name === 'F4') o.shade = glowClam;
let gem = null;
if (name === 'F1') {
const tail = smp.slice(-40); let gx = 0, gy = 0; for (const q of tail) { gx += q.x; gy += q.y; }
gem = [gx / tail.length, gy / tail.length]; if (!noGlow) o.glow = [gem[0], gem[1], kraken_P.GEM[0], 14];
o.split = smp[smp.length - 1].s - 6;
}
const px = kraken_armDraw(W, H, smp, o); px.gem = gem;
return px;
}
}
const kraken_ENTER = 'swim';   // the entrance: 'swim' (it swims in through the hole in the side), 'camo' (the first one: it was there all along, camouflaged)
const kraken_TIMES = { enter: kraken_ENTER === 'swim' ? 4800 : 2400, buy: 1500, no: 1300 };
function kraken_ease(k) { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); }
function kraken_key(ms, keys) {
if (ms <= keys[0][0]) return keys[0][1];
for (let i = 1; i < keys.length; i++) if (ms < keys[i][0]) { const [a, va] = keys[i - 1], [b, vb] = keys[i]; return va + (vb - va) * kraken_ease((ms - a) / (b - a)); }
return keys[keys.length - 1][1];
}
function kraken_move(tm, st) {
const q = { dy: 0, br: tm.br, lid: tm.lid, tint: null, tk: 0, rev: -1, eye: 1, gem: 1, lift: 0, tuck: 0, clam: 0, burst: -1, ink: -1 };
if (!st) return q;
const K = kraken_key, b = tm.br;
if (st.in != null) {
const m = st.in;
if (m >= kraken_TIMES.enter || kraken_ENTER === 'swim') return q;   // the swim is drawn on its own (kraken_enterFrame)
q.rev = K(m, [[0, -0.1], [420, -0.1], [1450, 1.06]]);
q.eye = m >= 260 ? 1 : 0;
if (m < 1900) q.lid = m < 400 ? 3 : m < 520 ? 2 : m < 660 ? 1 : 0;
q.dy = kraken_M.round(K(m, [[0, 6], [450, 6], [1350, -2], [1750, 1], [2050, 0]]));
const be = K(m, [[0, 0], [450, 0], [1350, 1.3], [1850, 0.7]]);
q.br = be + (b - be) * kraken_ease((m - 1850) / 500);
q.tint = '#0c0410'; q.tk = K(m, [[1250, 0], [1450, 0.4], [1950, 0]]);
q.gem = K(m, [[0, 0], [1350, 0], [1500, 2.2], [1900, 1]]);
q.lift = K(m, [[1350, 0], [1550, 0.6], [2150, 0]]);
if (m >= 1450 && m < 2400) q.burst = m - 1450;
return q;
}
const m = st.at, act = st.act;
if (m == null || m >= (kraken_TIMES[act] || 0)) return q;
if (act === 'buy') {
q.dy = kraken_M.round(K(m, [[0, 0], [180, 2], [520, -4], [950, -3], [1220, 1], [1420, 0]]));
q.br = K(m, [[0, b], [180, 0], [520, 1.4], [950, 1.15], [1450, b]]);
q.tint = '#b8442a'; q.tk = K(m, [[150, 0], [480, 0.34], [1000, 0.26], [1400, 0]]);
if (m >= 150 && m < 1250) q.lid = m < 600 ? 1 : m < 950 ? 2 : 1;
q.lift = K(m, [[0, 0], [200, 0], [520, 1], [1000, 1], [1380, 0]]);
q.gem = K(m, [[0, 1], [420, 1], [560, 2.4], [850, 1.5], [1350, 1]]);
if (m >= 460) q.burst = m - 460;
} else if (act === 'no') {
q.dy = kraken_M.round(K(m, [[0, 0], [110, -2], [330, 4], [420, 3], [950, 3], [1220, 0]]));
q.br = K(m, [[0, b], [110, kraken_M.min(1.2, b + 0.4)], [330, 0], [950, 0], [1280, b]]);
q.tint = '#0a0410'; q.tk = K(m, [[90, 0], [330, 0.46], [950, 0.4], [1260, 0]]);
if (m < 1120) q.lid = m < 140 ? 4 : 2;
q.clam = kraken_M.round(K(m, [[110, 0], [240, 3], [290, 2.3], [340, 3], [960, 3], [1180, 0]]));
q.tuck = K(m, [[90, 0], [360, 1], [950, 1], [1260, 0]]);
q.gem = 1 - q.tuck * 0.75;
if (m >= 300 && m < 1300) q.ink = m - 300;
}
return q;
}
function kraken_burst(d, W, H, x0, y0, ms) {
for (let i = 0; i < 12; i++) {
const t0 = ms - i * 45; if (t0 < 0) continue;
const rise = t0 / 1000 * (26 + (i % 4) * 6), y = kraken_M.round(y0 - rise), x = kraken_M.round(x0 + (i % 3 - 1) * 2 + kraken_M.sin(t0 / 140 + i) * (1 + rise * 0.06) + (i & 1 ? 1 : -1) * rise * 0.12);
if (rise > 44 || y < 0 || x < 0 || x >= W || kraken_calm(W, x, y)) continue;
const big = i % 4 === 0, k = y * W + x;
if (big) { for (const [dx, dy] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H) d[yy * W + xx] = kraken_mxf(d[yy * W + xx], '#9cd8cc', 0.7); } d[k] = '#e4fff6'; }
else { d[k] = kraken_mxf(d[k], '#c8f2e8', 0.85); if (x + 1 < W) d[k + 1] = kraken_mxf(d[k + 1], '#6aa8a0', 0.5); }
}
}
function kraken_ink(d, W, H, x0, y0, ms) {
const f = ms / 1000, fade = ms < 300 ? 1 : kraken_M.max(0, 1 - (ms - 300) / 700), gro = 1 - (1 - kraken_M.min(1, f * 2.2)) ** 2;
for (let b = 0; b < 7; b++) {
if (ms < b * 30) break; // the puffs leave the siphon one after another
const r = 1.5 + gro * (10 + b * 2.4), cx = x0 + 3 + gro * (12 + b * 6) + b * 2 + f * 6, cy = y0 - gro * (3 + b * 3.4) + (b % 2) * 3 - f * 4;
for (let y = kraken_M.floor(cy - r); y <= cy + r; y++) for (let x = kraken_M.floor(cx - r); x <= cx + r; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const dd = kraken_M.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.2) / r; if (dd >= 1) continue;
const n = kraken_vn(x * 0.35 + b, y * 0.35 - f * 2, 61);
let k = (1 - dd * dd) * 1.9 * fade * kraken_M.min(1, (ms - b * 30) / 120) * (0.5 + n * 0.7);
if (k < 0.12) continue;
k = kraken_M.min(0.9, kraken_M.round(k * 5) / 5);
d[y * W + x] = kraken_mxf(d[y * W + x], '#05020a', k);
}
}
}
function kraken_revNoise(W, H, kx) {
const n = new Float32Array(W * H), ex = kx + kraken_EYE.x, ey = kraken_EYE.y;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const b = kraken_vn(x / 6, y / 5, 71) * 0.7 + kraken_vn(x / 2.5, y / 2.5, 73) * 0.22 + kraken_h2(x, y) * 0.08;
n[y * W + x] = b * 0.5 + kraken_M.min(1, kraken_M.hypot(x - ex, (y - ey) * 1.3) / 95) * 0.5;
}
return n;
}
const kraken_SWP = [
{ c: 0.35, sp: 0.1, wv: 0.0, jet: 0 },     // 0 glide: arms trailing together
{ c: 0.0, sp: 0.5, wv: 0.2, jet: 0 },      // 1 fill: the mantle swells, the arms open
{ c: -0.3, sp: 1.0, wv: 0.4, jet: 0 },     // 2 flare: mantle full, arms flared, the web open
{ c: 1.0, sp: 0.3, wv: 0.55, jet: 1 },     // 3 jet: the mantle squeezes, the arms whip back
{ c: 0.8, sp: 0.0, wv: 0.7, jet: 0.5 },    // 4 streak: arms tight together behind it, a spear
{ c: 0.55, sp: 0.06, wv: 0.85, jet: 0 },   // 5 coast
{ c: -0.2, sp: 1.35, wv: 0.3, jet: 0 },    // 6 brake: reared up, arms spread forward like a parachute
];
function kraken_swimmer(pose, s, th) {
const M = kraken_M, P = kraken_P, SK = P.SK, LK = kraken_LK, Q = kraken_SWP[pose];
const R = M.ceil(84 * s) + 6, BW = R * 2 + 1, O = R;
const L = Layer(BW, BW), part = new Uint8Array(BW * BW);
const hx = -M.cos(th), hy = -M.sin(th), dx = M.sin(th), dy = -M.cos(th);   // heading (to the mantle's tip), dorsal
const sc = (u, v) => [O + (hx * u + dx * v) * s, O + (hy * u + dy * v) * s];
const c = Q.c, sp = Q.sp, ts = M.max(s, 0.72);                                 // texture: no finer than this
const ROOTS = [[8.5, 0.95, 0], [3.5, 0.35, 0], [-2, -0.3, 0], [-7, -0.9, 0], [6.5, 0.7, 1], [1.5, 0.08, 1], [-4, -0.5, 1], [-9, -1.0, 1]];
const armPts = [];
const drawArm = i => {
const [vr, fb, near] = ROOTS[i];
const a0 = fb * (0.2 + 1.0 * M.min(1, sp)) + (sp > 1 ? fb * (sp - 1) * 1.6 : 0);
const Lr = 72 * (1 - 0.1 * M.min(1, sp)) * [0.96, 0.88, 1.0, 0.92, 1.02, 0.9, 1.0, 0.95][i] * (Q.jet === 1 ? 1.04 : 1);
const bend = sp > 1 ? 0.25 : sp > 0.6 ? 0.55 : Q.jet ? 0.9 : 0.4;   // how far the tips swing back into the wake
const A = 4.6 * (1 - 0.55 * M.min(1, sp)) * (Q.jet === 1 ? 1.3 : 1), r0 = near ? 6.4 : 5.4, fq = 0.85 + 0.15 * (i % 3);
const pts = [], loc = [];
let u = -8, v = vr;
for (let k = 0; k <= 5; k++) {
const f = k / 5, al = a0 * (1 - bend * f);
if (k) { u -= M.cos(al) * Lr / 5; v += M.sin(al) * Lr / 5; }
const wave = A * M.sin((f * fq - Q.wv) * M.PI * 2 + i * 1.1) * f;
const uu = u + M.sin(al) * wave, vv = v + M.cos(al) * wave, [x, y] = sc(uu, vv);
loc.push([uu, vv]);
pts.push([x, y, M.max(0.7, (r0 * M.pow(1 - f, 1.05) + 0.7 * f) * s), 0]);
}
const inner = fb > 0.05 ? [-dx, -dy] : [dx, dy];
for (let k = 0; k <= 5; k++) {
const a = pts[M.max(0, k - 1)], b = pts[M.min(5, k + 1)], tl = M.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / tl, ty = (b[1] - a[1]) / tl;
const sdm = sp > 0.6 ? 0.95 : near ? 1.25 : 1.5;     // trailing, the pale mouth side is turned in, out of sight
pts[k][3] = (ty * inner[0] - tx * inner[1]) > 0 ? sdm : -sdm;
}
const a = pts[4], b = pts[5], tx = b[0] - a[0], ty = b[1] - a[1], out = sp > 0.6 ? -1 : (i % 2 ? 1 : -1);
const turn = M.sign(tx * inner[1] * out - ty * inner[0] * out) || 1;
const curl = { len: (9 + 5 * M.min(1, sp)) * s, k0: 0, k1: turn * (sp > 0.6 ? 0.55 : Q.jet === 1 ? 0.14 : 0.3 + 0.1 * (i % 3)) / s, r1: 0.5 };
const smp = kraken_armPath(pts, curl);
const suck = near && sp > 0.6;
const px = kraken_armDraw(BW, BW, smp, { root: 6 * s, seed: 21 + i, shade: near ? () => 0.3 : () => -1.3, sStart: suck ? 9 * s : 1e9 });
for (let k = 0; k < px.idx.length; k++) { L.d[px.idx[k]] = px.col[k]; part[px.idx[k]] = near ? 6 : 5; }
armPts[i] = loc;
};
for (let i = 0; i < 4; i++) drawArm(i);
if (sp > 0.3) {
const order = [4, 0, 5, 1, 6, 2, 7, 3].sort((a, b) => ROOTS[b][1] - ROOTS[a][1]), poly = [sc(-4, 9)];
const reach = M.min(0.45, 0.18 + sp * 0.2), kk = reach * 5, k0 = M.floor(kk), fr = kk - k0;
const pathOf = i => {
if (armPts[i]) return armPts[i];
const [vr, fb] = ROOTS[i], a0 = fb * (0.2 + 1.0 * M.min(1, sp)) + (sp > 1 ? fb * (sp - 1) * 1.6 : 0), Lr = 72 * (1 - 0.1 * M.min(1, sp)), bend = sp > 1 ? 0.25 : 0.55;
const loc = []; let u = -8, v = vr;
for (let k = 0; k <= 5; k++) { const f = k / 5, al = a0 * (1 - bend * f); if (k) { u -= M.cos(al) * Lr / 5; v += M.sin(al) * Lr / 5; } loc.push([u, v]); }
return loc;
};
const pt = i => { const A = pathOf(i), p = A[k0], q = A[M.min(5, k0 + 1)]; return [p[0] + (q[0] - p[0]) * fr, p[1] + (q[1] - p[1]) * fr]; };
for (let j = 0; j < order.length; j++) {
const a = pt(order[j]); poly.push(sc(a[0], a[1]));
if (j + 1 < order.length) { const b = pt(order[j + 1]); poly.push(sc((a[0] + b[0]) / 2 * 0.62 - 8 * 0.38, (a[1] + b[1]) / 2 * 0.62)); }
}
poly.push(sc(-4, -9));
const ox = O + hx * -8 * s, oy = O + hy * -8 * s;
kraken_fill(L, poly, (x, y) => {
const ang = M.atan2(y + 0.5 - oy, x + 0.5 - ox), rr = M.hypot(x + 0.5 - ox, y + 0.5 - oy) / s;
const ray = M.abs(((ang * 8 / M.PI) % 1 + 1) % 1 - 0.5);
let v = 2.2 - rr * 0.02 + (ray < 0.12 ? -0.8 : 0) + (kraken_vn(x / 3, y / 3, 81) - 0.5) * 0.8;
part[y * BW + x] = 7;
return SK[kraken_cl(M.round(v), 1, 5)];
});
}
const u0 = 7, Lm = 46 * (1 + 0.06 * c), Wm = 20 * (1 - 0.22 * c);
const wOf = t => t <= 0 ? Wm * 0.6 : t >= 1 ? 0 : Wm * M.pow(M.sin(M.PI * (0.2 + 0.8 * t)), 0.4) * (0.86 + 0.14 * M.sin(M.PI * t));
const vcOf = t => 3 + t * 3;
const HU = 0, HV = 0.5, HRU = 12.5, HRV = 13;
const SX0 = [-1, -8.5], SX1 = [-9 - Q.jet * 3, -12.5 - Q.jet * 1], SR = 2.9 + Q.jet * 0.6;
const N = (a, b, z) => kraken_norm(hx * a + dx * b, hy * a + dy * b, z);
for (let y = 0; y < BW; y++) for (let x = 0; x < BW; x++) {
const rx = x + 0.5 - O, ry = y + 0.5 - O, u = (rx * hx + ry * hy) / s, v = (rx * dx + ry * dy) / s;
if (u < -16 || u > u0 + Lm + 1) continue;
let pt = 0, n = null, tex = 0;
{ const ex = SX1[0] - SX0[0], ey = SX1[1] - SX0[1], l2 = ex * ex + ey * ey; let t = ((u - SX0[0]) * ex + (v - SX0[1]) * ey) / l2; t = kraken_cl(t, 0, 1);
const d = M.hypot(u - SX0[0] - ex * t, v - SX0[1] - ey * t), rr = SR * (1 - t * 0.15);
if (d <= rr) { pt = 4; const l = M.sqrt(l2), nu = -ey / l, nv = ex / l, q = kraken_cl(((u - SX0[0]) * nu + (v - SX0[1]) * nv) / rr, -1, 1); n = N(nu * q, nv * q, M.sqrt(1 - q * q)); if (t > 0.86 && M.abs(q) < 0.55) tex = -9; } }
const hu = (u - HU) / HRU, hv = (v - HV) / HRV, inHead = hu * hu + hv * hv <= 1;
if (!pt && inHead) { pt = 2; const k = M.sqrt(M.max(0, 1 - hu * hu - hv * hv)) * 0.9; n = N(hu, hv, k); }
if (!pt) {
const t = (u - u0) / Lm, w = wOf(t);
if (t > -0.15 && t <= 1 && M.abs(v - vcOf(t)) <= w) {
pt = 1;
const nv = (v - vcOf(t)) / w, dw = (wOf(t + 0.02) - wOf(t - 0.02)) / (0.04 * Lm);
n = N(-dw * 0.9, nv, M.sqrt(M.max(0, 1 - nv * nv)));
const tu = u * ts, tv = (v - vcOf(t)) * ts;
const bn = kraken_vn(tu / 5.5 + 9, tv / 4.5 + 9, 11) * 0.7 + kraken_vn(tu / 2.4 + 3, tv / 2.4 + 3, 5) * 0.3;
if (bn < 0.32) tex = -0.8;
for (const k of [0.42, -0.3]) { const g = nv - k; if (M.abs(g) * w * ts < 0.5 && t > 0.15 && t < 0.85) tex = -1.3; else if (g * w * ts > 0.5 && g * w * ts < 1.4 && t > 0.15 && t < 0.85 && tex === 0) tex = 0.6; }
if (c > 0.5 && t > 0.02 && t < 0.28 && ((u - u0) * ts + M.sin(nv * 2) * 0.8) % 2.6 < 0.7 && M.abs(nv) < 0.85) tex = -0.7;
const wk = M.floor((tu + 60) / 3.6), wj = M.floor((tv + 60 + (wk & 1) * 1.8) / 3.6), fx = (tu + 60) / 3.6 - wk, fy = (tv + 60 + (wk & 1) * 1.8) / 3.6 - wj;
if (kraken_h(wk * 97 + wj * 13 + 3) < 0.11 && tex === 0) { if (fy > 0.6 && fx > 0.25 && fx < 0.75) tex = 1.4; else if (fy > 0.25 && fx > 0.25 && fx < 0.75) tex = -1.2; }
{ const a = (t - 0.42) / 0.2, d = nv - (0.78 - a * 0.25); if (a > 0 && a < 1 && M.abs(d) * w * ts < 0.55) tex = 1.9; else if (a > 0 && a < 1 && d < 0 && -d * w * ts < 1.3 && tex === 0) tex = -1.1; }
}
}
if (!pt) continue;
if (pt === 2) {
const tu = u * ts, tv = v * ts, bn = kraken_vn(tu / 4 + 20, tv / 3.5, 23);
if (bn < 0.33) tex = -0.9;
const wk = M.floor((tu + 60) / 3), wj = M.floor((tv + 60 + (wk & 1) * 1.5) / 3);
if (kraken_h(wk * 41 + wj * 19) < 0.14 && v > 0) tex = ((tv + 60 + (wk & 1) * 1.5) / 3 - wj) > 0.6 ? 1.3 : -1;
}
const lit = n[0] * LK[0] + n[1] * LK[1] + n[2] * LK[2];
let val;
if (pt === 1) { val = lit > 0.88 ? 8.4 : lit > 0.7 ? 7.6 : lit > 0.52 ? 6.8 : lit > 0.32 ? 6 : lit > 0.12 ? 5 : lit > -0.06 ? 4 : lit > -0.2 ? 3 : 2; if (lit > -0.12 && lit < 0.02) val -= 1; val += c * -0.4; }
else val = 2.9 + lit * 5.2 + (pt === 2 ? 0.3 : 0);
let col;
if (tex === -9) col = P.CUP[1];
else {
col = SK[kraken_cl(M.round(val + (tex > -9 ? tex : 0)), 0, 12)];
const hv = n[0] * -0.29 + n[1] * -0.42 + n[2] * 0.86;
if (tex > 1.2 && tex < 1.8 && hv > 0.88) col = hv > 0.94 ? '#e8cdb8' : SK[12];
if (tex >= 1.8) col = kraken_mx(SK[kraken_cl(M.round(val + 1.4), 0, 12)], P.SU[4], 0.3);
if (pt === 4) col = kraken_mx(col, P.SU[3], 0.25);
if (n[0] > 0.8) col = kraken_mx(col, P.RIM[3], 0.1 + 0.45 * (n[0] - 0.8) / 0.2);
}
L.d[y * BW + x] = col; part[y * BW + x] = pt;
}
const ink = '#06020a', add = [];
for (let y = 1; y < BW - 1; y++) for (let x = 1; x < BW - 1; x++) {
const i = y * BW + x, p0 = part[i];
if (!p0) continue;
for (const j of [i - 1, i + 1, i - BW, i + BW]) {
const p1 = part[j];
if ((p0 === 1 && p1 === 2) || (p0 === 2 && p1 === 4) || ((p0 === 5 || p0 === 7) && (p1 === 1 || p1 === 2))) { add.push(i); break; }
}
}
for (const i of add) L.d[i] = kraken_mx(L.d[i], ink, 0.75);
const sip = [];
for (let i = 0; i < part.length; i++) if (part[i] === 4) sip.push(i, L.d[i]);
for (let i = 4; i < 8; i++) drawArm(i);
for (let k = 0; k < sip.length; k += 2) { const i = sip[k]; L.d[i] = sip[k + 1]; part[i] = 4; }
for (let k = 0; k < sip.length; k += 2) { const i = sip[k]; if (part[i - 1] !== 4 || part[i + 1] !== 4 || part[i - BW] !== 4 || part[i + BW] !== 4) { if (part[i - 1] === 6 || part[i + 1] === 6 || part[i - BW] === 6 || part[i + BW] === 6) L.d[i] = kraken_mx(L.d[i], ink, 0.7); } }
{
const [ex, ey] = sc(3, 6.5), re = M.max(2.3, 5.2 * s), lidY = ey - re * 0.3;
for (let y = M.floor(ey - re - 2); y <= ey + re + 1; y++) for (let x = M.floor(ex - re - 1); x <= ex + re + 1; x++) {
const d = M.hypot(x + 0.5 - ex, y + 0.5 - ey) / re; if (d > 1.18) continue;
let col;
if (d > 1 || y + 0.5 < lidY) col = y + 0.5 < lidY && d <= 1 ? (y + 1.5 >= lidY ? '#08030a' : SK[6]) : SK[1];
else if (M.abs(y + 0.5 - ey - re * 0.15) < M.max(0.5, re * 0.2) && M.abs(x + 0.5 - ex + re * 0.15) < re * 0.62) col = P.PUP;
else { const w = (y + 0.5 - ey) / re; col = P.IRIS[kraken_cl(M.round(3.6 - d * 1.4 + w * 2), 1, 6)]; if (y + 0.5 < lidY + 1) col = P.IRIS[2]; }
L.d[y * BW + x] = col;
}
if (re > 2.6) L.d[M.floor(lidY + 1) * BW + M.floor(ex - re * 0.45)] = P.SPEC;
for (const [hu0, hv0, len] of [[2, 12.5, 2.6], [5.5, 12, 2]]) {
const [x0, y0] = sc(hu0, hv0), [x1, y1] = sc(hu0 - len * 0.7, hv0 + len);
for (let k = 0; k <= 4; k++) { const x = M.round(x0 + (x1 - x0) * k / 4), y = M.round(y0 + (y1 - y0) * k / 4); if (x >= 0 && y >= 0 && x < BW && y < BW) L.d[y * BW + x] = SK[k < 2 ? 6 : 8]; }
}
}
L.outlineSel(0.8, ink);
const xs = [], ys = [], cs = [];
let bot = -99;
for (let y = 0; y < BW; y++) for (let x = 0; x < BW; x++) { const cc = L.d[y * BW + x]; if (!cc) continue; xs.push(x - O); ys.push(y - O); cs.push(cc); bot = M.max(bot, y - O); }
const [sx, sy] = sc(SX1[0] - 1.5, SX1[1] - 0.5);
return { x: Int16Array.from(xs), y: Int16Array.from(ys), col: cs, siph: [sx - O, sy - O], bot };
}
const kraken_SWSEG = [
[380, 1, 0.52, -0.04], [540, 2, 0.52, -0.04], [700, 3, 0.52, -0.06], [800, 4, 0.54, -0.08], [960, 5, 0.54, -0.08], [1140, 0, 0.56, -0.06],
[1300, 1, 0.58, -0.04], [1450, 2, 0.58, -0.04], [1620, 3, 0.6, -0.16], [1720, 4, 0.62, -0.18], [1880, 5, 0.64, -0.12], [2060, 0, 0.66, -0.04],
[2200, 1, 0.68, 0.08], [2340, 2, 0.7, 0.16], [2500, 3, 0.74, 0.38], [2600, 4, 0.8, 0.58], [2760, 6, 0.9, 1.25],
];
const kraken_SWEND = 2960;           // from here it's the trader's own body, braking
const kraken_SWPATH = [[380, 142, 58], [700, 134, 59, 'io'], [1300, 94, 63, 'o3'], [1620, 90, 65, 'io'], [2200, 48, 75, 'o3'], [2500, 42, 74, 'io'], [2960, 4, 56, 'o3']];
const kraken_JETS = [700, 1620, 2500];
function kraken_swimAt(m) {
if (m < kraken_SWSEG[0][0] || m >= kraken_SWEND) return null;
let g = kraken_SWSEG[0]; for (const q of kraken_SWSEG) if (m >= q[0]) g = q;
const K = kraken_SWPATH; let i = 1; while (i < K.length - 1 && m >= K[i][0]) i++;
const a = K[i - 1], b = K[i], f = kraken_cl((m - a[0]) / (b[0] - a[0]), 0, 1), e = b[3] === 'o3' ? 1 - (1 - f) ** 3 : b[3] === 'io' ? kraken_ease(f) : f;
return { pose: g[1], s: g[2], th: g[3], x: a[1] + (b[1] - a[1]) * e, y: a[2] + (b[2] - a[2]) * e };
}
function kraken_armPoses(kx) {
return {
S: {
F1: [[[kx - 8, 72, 7.2, -0.5], [kx - 26, 73, 5.6, -0.55], [kx - 44, 68, 4.6, -0.6], [kx - 58, 61, 3.8, -0.65], [kx - 67, 52, 3.1, -0.8]], { len: 14, k0: 0.02, k1: 0.42, r1: 0.6, sd: -1 }],
F3: [[[kx - 14, 70, 7, 0.85], [kx - 31, 79, 5.4, 0.9], [kx - 48, 86, 4.6, 0.9], [kx - 63, 89, 3.9, 0.9], [kx - 76, 86, 3.2, 0.85]], { len: 12, k0: 0.02, k1: 0.42, r1: 0.6, sd: 0.6 }],
F2: [[[kx - 11, 68, 9, 0.6], [kx - 22, 83, 7.4, 0.55], [kx - 34, 97, 6.2, 0.5], [kx - 46, 106, 5.2, 0.5], [kx - 58, 110, 4.4, 0.45]], { len: 14, k0: 0.02, k1: 0.45, r1: 0.6, sd: 0.3 }],
F4: [[[kx + 11, 70, 8, -0.75], [kx + 21, 85, 6.6, -0.8], [kx + 32, 98, 5.4, -0.85], [kx + 45, 105, 4.4, -0.9], [kx + 57, 107, 3.6, -0.9]], { len: 12, k0: -0.02, k1: -0.45, r1: 0.6, sd: -0.6 }],
F5: [[[kx + 14, 66, 6.8, -0.75], [kx + 30, 66, 5.6, -0.8], [kx + 45, 62, 4.6, -0.8], [kx + 57, 56, 3.9, -0.85], [kx + 65, 49, 3.4, -0.9], [kx + 69, 43, 2.9, -0.95]], { len: 11, k0: -0.02, k1: -0.42, r1: 0.6, sd: -1 }],
F6: [[[kx + 12, 72, 6.4, -0.85], [kx + 27, 81, 5.4, -0.9], [kx + 43, 87, 4.4, -0.9], [kx + 58, 88, 3.6, -0.9], [kx + 70, 84, 3.1, -0.9], [kx + 77, 78, 2.8, -0.9]], { len: 10, k0: -0.02, k1: -0.45, r1: 0.5, sd: -0.9 }],
B1: [[[kx + 20, 63, 5.6, 0.5], [kx + 35, 55, 4.8, 0.55], [kx + 47, 43, 4, 0.6], [kx + 53, 30, 3.2, 0.6]], { len: 16, k0: -0.02, k1: -0.4, r1: 0.6, sd: 0.8 }],
},
R: {
F1: [[[kx - 8, 72, 7.2, -0.6], [kx - 22, 73, 5.6, -0.8], [kx - 30, 79, 4.8, -1], [kx - 25, 85, 4, -1.1], [kx - 16, 84, 3.3, -1.1]], { len: 7, k0: 0, k1: -0.35, r1: 0.7, sd: -1 }],
F3: [[[kx - 14, 70, 7, 0.85], [kx - 30, 75, 5.4, 0.9], [kx - 47, 70, 4.6, 0.9], [kx - 61, 62, 3.9, 0.9], [kx - 71, 58, 3.2, 0.85]], { len: 12, k0: -0.02, k1: -0.22, r1: 0.6, sd: 0.6 }],
F5: [[[kx + 14, 66, 6.8, -0.75], [kx + 29, 65, 5.6, -0.8], [kx + 42, 66, 4.6, -0.8], [kx + 52, 70, 3.9, -0.85], [kx + 60, 72, 3.4, -0.9], [kx + 66, 72, 2.9, -0.95]], { len: 10, k0: -0.02, k1: -0.28, r1: 0.6, sd: -1 }],
F6: [[[kx + 12, 72, 6.4, -0.85], [kx + 27, 80, 5.4, -0.9], [kx + 45, 83, 4.4, -0.9], [kx + 63, 81, 3.6, -0.9], [kx + 78, 76, 3.1, -0.9], [kx + 88, 73, 2.8, -0.9]], { len: 8, k0: -0.02, k1: -0.3, r1: 0.5, sd: -0.9 }],
},
G: {
F1: [[[kx - 8, 72, 7.2, -0.6], [kx - 22, 76, 5.6, -0.8], [kx - 29, 84, 4.8, -1], [kx - 22, 89, 4, -1.1], [kx - 13, 88, 3.3, -1.1]], { len: 17, k0: -0.08, k1: -0.62, r1: 0.7, sd: -1 }],
},
T: {
F6t: [[[kx + 96, 82, 2.6, -0.3], [kx + 97.5, 83.5, 2.4, -0.35], [kx + 99, 84.5, 2.1, -0.5]], { len: 4, k0: -0.08, k1: -0.4, r1: 0.6, sd: -0.9 }],
},
};
}
function kraken_lerpArm(a, b, f) {
const pts = a[0].map((p, i) => p.map((v, k) => v + (b[0][i][k] - v) * f));
const ca = a[1], cb = b[1];
const curl = ca && cb ? { len: ca.len + (cb.len - ca.len) * f, k0: ca.k0 + (cb.k0 - ca.k0) * f, k1: ca.k1 + (cb.k1 - ca.k1) * f, r1: ca.r1, sd: cb.sd } : (f < 0.5 ? ca : cb);
return [pts, curl];
}
function kraken_armE(W, H, kx, name, pose) {
return kraken_memo(kraken_cache.arm, 'E|' + W + '|' + name + '|' + pose, () => {
const A = kraken_armPoses(kx), idle = kraken_arms(kx, 0, null)[name];
let def;
if (pose === 'H') def = kraken_lerpArm(A.S[name], idle, 0.55);
else if (pose === 'L') def = kraken_arms(kx, 0, { lift: 0, tuck: 1 }).F1;
else def = A[pose][name];
return kraken_armBuild(W, H, kx, name, def, pose === 'R' || pose === 'S');
});
}
const kraken_ARRIVE = {
F2: [[2960, 'S'], [3220, 'H'], [3360, 'I']],
F4: [[2960, 'S'], [3240, 'H'], [3380, 'I']],
F1: [[2960, 'S'], [3300, 'R'], [3480, 'G'], [3660, 'L'], [3840, 'I']],
F3: [[2960, 'S'], [3440, 'R'], [3660, 'I']],
F5: [[2960, 'S'], [3580, 'R'], [3800, 'I']],
F6: [[2960, 'S'], [3720, 'R'], [3960, 'I']],
F6t: [[4080, 'T'], [4240, 'I']],
B1: [[2960, 'S'], [3620, 'H'], [3880, 'I']],
};
function kraken_arrPose(name, m) { let p = null; for (const [t0, q] of kraken_ARRIVE[name]) if (m >= t0) p = q; return p; }
const kraken_GEMREST = [-5, 85];      // the gem, in the clam, before it's picked up
const kraken_PUFFS = [[700, 104, 84], [1880, 66, 90], [2080, 40, 90], [2240, 28, 90], [2520, 30, 88], [3380, -52, 95], [3400, 38, 95]];
function kraken_silt(d, W, S, x0, y0, age, onTop) {
const life = onTop ? 1000 : 1600;
if (age < 0 || age > life) return;
const f = age / 1000, k = (age < 120 ? age / 120 : 1) * kraken_M.max(0, 1 - age / life), rx = 4 + f * (onTop ? 14 : 24), ry = 2.5 + f * (onTop ? 4 : 8), cy = y0 - f * (onTop ? 4 : 8);
for (let y = kraken_M.floor(cy - ry - 2); y <= cy + ry; y++) for (let x = kraken_M.floor(x0 - rx - 2); x <= x0 + rx + 2; x++) {
if (x < 0 || y < 0 || x >= W || y >= (onTop ? 97 : 96)) continue;
const j = y * W + x; if (S.mask[j] === 2) continue;
const dd = kraken_M.hypot((x + 0.5 - x0) / rx, (y + 0.5 - cy) / ry); if (dd >= 1) continue;
const n = kraken_vn(x / 3 + f * 2, y / 2.5 - f, 91);
let a = (1 - dd * dd) * k * (0.5 + n * 0.8); a = kraken_M.round(kraken_M.min(0.75, a) * 8) / 8;
if (a > 0.05) d[j] = kraken_mxf(d[j], n > 0.55 ? kraken_P.SAND[7] : kraken_P.SAND[6], a);
}
}
function kraken_crack(S, W, H, kx) {
const wx = new Int16Array(H).fill(-1), K = S.kind;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (K[y * W + x] === 6) { wx[y] = x; break; }
let first = -1, last = -1;
for (let y = 0; y < H; y++) if (wx[y] >= 0) { if (first < 0) first = y; last = y; }
for (let y = 0; y < H; y++) if (wx[y] < 0) wx[y] = first < 0 ? kx + 88 : wx[y < first ? first : last];
return wx;
}
function kraken_entBubbles(d, W, H, x0, y0, ms, n, sd, vx, vy) {
const M = kraken_M;
for (let i = 0; i < n; i++) {
const t0 = ms - i * 35; if (t0 < 0) continue;
const life = 650 + kraken_h(sd * 31 + i) * 450; if (t0 > life) continue;
const up = t0 / 1000 * (22 + kraken_h(sd * 17 + i) * 18), push = 1 - M.exp(-t0 / 220), wob = (kraken_h(sd * 7 + i) - 0.5) * 7;
const x = M.round(x0 + (vx + wob * 0.3) * push + M.sin(t0 / 150 + i) * 1.1 + wob * 0.4), y = M.round(y0 + (vy + wob * 0.2) * push - up);
if (x < 1 || y < 1 || x >= W - 2 || y >= H - 2 || kraken_calm(W, x, y)) continue;
const k = y * W + x, end = t0 > life - 140;
if (i % 4 === 0 && !end) { for (const [dx, dy] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) d[(y + dy) * W + x + dx] = kraken_mxf(d[(y + dy) * W + x + dx], '#9cd8cc', 0.65); d[k] = '#e4fff6'; }
else if (i % 3 === 1 && !end) { d[k] = kraken_mxf(d[k], '#c8f2e8', 0.85); d[k + 1] = kraken_mxf(d[k + 1], '#6aa8a0', 0.5); d[k + W] = kraken_mxf(d[k + W], '#6aa8a0', 0.5); }
else d[k] = kraken_mxf(d[k], '#c8f2e8', end ? 0.4 : 0.8);
}
}
function kraken_entBack(d, W, H, kx, S, m) {
if (m > 60 && m < 1400) kraken_entBubbles(d, W, H, kx + 110, 84, m - 60, 6, 3, -2, 0);
}
function kraken_entSilt(d, W, H, kx, S, m) {
for (const [m0, x, y] of kraken_PUFFS) if (m0 < kraken_SWEND) kraken_silt(d, W, S, kx + x, y, m - m0, false);
}
function kraken_entFront(d, W, H, kx, S, m, dy) {
for (const j0 of kraken_JETS) if (m >= j0 && m < j0 + 1600) {
const q = kraken_swimAt(j0), Q = kraken_memo(kraken_cache.body, 'SW|' + q.pose + '|' + q.s + '|' + q.th, () => kraken_swimmer(q.pose, q.s, q.th));
kraken_entBubbles(d, W, H, kraken_M.round(kx + q.x + Q.siph[0]), kraken_M.round(q.y + Q.siph[1]), m - j0, 14, j0, kraken_M.cos(q.th) * 16, kraken_M.sin(q.th) * 16);
}
if (m >= 3340 && m < 4900) kraken_entBubbles(d, W, H, kx + 25, 68 + dy, m - 3340, 10, 7, 6, 1);
for (const [m0, x, y] of kraken_PUFFS) if (m0 >= kraken_SWEND) kraken_silt(d, W, S, kx + x, y, m - m0, true);
}
function kraken_swimFrame(d, W, H, kx, S, m) {
const sw = kraken_swimAt(m), SL = kraken_shaftList(kx);
if (!sw) return;
const P = kraken_memo(kraken_cache.body, 'SW|' + sw.pose + '|' + sw.s + '|' + sw.th, () => kraken_swimmer(sw.pose, sw.s, sw.th));
const ox = kraken_M.round(kx + sw.x), oy = kraken_M.round(sw.y);
{ const fy = 91, gap = fy - (oy + P.bot), k = kraken_cl(1 - gap / 30, 0, 1) * 0.4, rx = 26 * sw.s, sx = ox + 10 * sw.s;
if (k > 0.04) for (let y = fy - 2; y <= fy + 2; y++) for (let x = kraken_M.floor(sx - rx); x <= sx + rx; x++) {
if (x < 0 || x >= W) continue; const j = y * W + x; if (S.mask[j] !== 4) continue;
const dd = kraken_M.hypot((x - sx) / rx, (y - fy) / 2.6); if (dd < 1) d[j] = kraken_mxf(d[j], '#05080c', kraken_M.round(k * (1 - dd * dd) * 6) / 6);
} }
const wx = ox > kx + 70 ? (S.crack || (S.crack = kraken_crack(S, W, H, kx))) : null;
const xs = P.x, ys = P.y, cs = P.col, mk = S.mask, K = S.kind, SH = kraken_P.SHAFT, SEA = kraken_P.SEA[3];
for (let i = 0; i < xs.length; i++) {
const x = ox + xs[i], y = oy + ys[i];
if (x < 0 || y < 0 || x >= W || y >= 96) continue;
const j = y * W + x;
if (mk[j] === 2) continue;
if (wx && x >= wx[y] && K[j] !== 6) continue;
let c = cs[i];
const a = kraken_shaftAt(SL, W, x, y);
if (a > 0.35) c = kraken_mxf(c, SH, kraken_M.round(kraken_M.min(0.3, (a - 0.35) * 0.3) * 20) / 20);
if (wx && x >= wx[y]) c = kraken_mxf(c, SEA, 0.4);        // still outside the hull, in the deep blue
d[j] = c;
}
}
function kraken_arrive(m, tm) {
const K = kraken_key;
const dy = kraken_M.round(K(m, [[2960, -8], [3340, 1], [3480, 0]]));
const lean = m < 3400 ? 1 : m < 3620 ? 0.5 : 0;
let br = K(m, [[2960, 1.3], [3340, 1.0], [3600, 1.15], [3900, 0.85]]);
br = br + (tm.br - br) * kraken_ease((m - 3900) / 700);
let lid, look;
if (m < 3160) { lid = 4; look = 0; }
else if (m < 3500) { lid = 0; look = -1; }
else if (m < 4150) { lid = 1; look = -1; }
else if (m < 4400) { lid = 0; look = 0; }
else if (m < 4560) { lid = 1; look = 0; }
else { lid = tm.lid; look = 0; }
return { dy, lean, br, lid, look };
}
function kraken_enterFrame(out, W, H, kx, S, m, tm, draw) {
const d = out.d, N = W * H, P = kraken_P, T = tm.T;
kraken_entBack(d, W, H, kx, S, m);
if (m > 0 && m < kraken_SWEND) kraken_landPrep(W, H, kx, S, T - m, m);
if (m < kraken_SWEND) {
kraken_swimFrame(d, W, H, kx, S, m);
kraken_entSilt(d, W, H, kx, S, m);
draw(S.mid, true); draw(S.clam, true);
kraken_restGem(out, d, W, H, kx);
kraken_halo(d, W, H, kx - 3, 89, P.GEM[1], 15, 0.3);
kraken_bubbles(d, W, H, kx, T);
kraken_entFront(d, W, H, kx, S, m, 0);
return;
}
kraken_entSilt(d, W, H, kx, S, m);
const A = kraken_arrive(m, tm), aoff = A.dy * W;
const put = pl => { const ix = pl.idx, c = pl.col; for (let i = 0; i < ix.length; i++) { const j = ix[i] + aoff; if (j >= 0 && j < N) d[j] = c[i]; } };
const arm = name => { const p = kraken_arrPose(name, m); if (!p) return null; return p === 'I' ? kraken_armPx(W, H, kx, name, T, name === 'F1' ? { lift: 0, tuck: 0 } : undefined) : kraken_armE(W, H, kx, name, p); };
const putA = name => { const a = arm(name); if (a) put(a); return a; };
putA('B1');
const brq = kraken_M.round(A.br * 7) / 7;
const body = A.lean ? kraken_memo(kraken_cache.body, W + '|' + brq + '|L' + A.lean, () => kraken_body(W, H, kx, brq, A.lean)) : kraken_memo(kraken_cache.body, W + '|' + brq, () => kraken_body(W, H, kx, brq));
put(body);
{ const c = body.caus, p = tm.ph / kraken_NPH * kraken_M.PI * 2;
for (let k = 0; k < c.idx.length; k++) { const x = c.xy[k] >> 12, y = c.xy[k] & 4095, j = c.idx[k] + aoff; if (j >= 0 && j < N && kraken_caustic(x * 0.8, y * 1.1, p) < 0.085) d[j] = c.col[k]; } }
put(kraken_eyePx(W, H, kx, A.lid, A.look));
putA('F3'); putA('F6');
draw(S.mid, true);
putA('F5'); putA('F6t');
const p1 = kraken_arrPose('F1', m), f1 = arm('F1'), late = p1 === 'R' || p1 === 'G', held = p1 === 'G' || p1 === 'L' || p1 === 'I';
let g = null;
const withGem = () => {
put(f1);
if (held) { g = [f1.gem[0], f1.gem[1] + A.dy]; kraken_gem((x, y, c) => out.p(x, y, c), kraken_M.round(g[0] - 2), kraken_M.round(g[1] - 3), P.GEM[0], 3); }
put(f1.front);
};
if (!late) withGem();
putA('F4'); putA('F2');
draw(S.clam, true);
if (!held) kraken_restGem(out, d, W, H, kx);
if (late) withGem();
kraken_halo(d, W, H, kx - 3, 89, P.GEM[1], 15, 0.3);
if (g) { kraken_halo(d, W, H, g[0], g[1], P.GEM[0], 10, kraken_M.min(0.75, 0.38)); out.p(kraken_M.round(g[0] - 1), kraken_M.round(g[1] - 2), '#ffffff'); }
kraken_bubbles(d, W, H, kx, T);
kraken_entFront(d, W, H, kx, S, m, A.dy);
}
function kraken_eyePx(W, H, kx, lid, look) {
return kraken_memo(kraken_cache.eye, W + '|' + lid + (look ? '|' + look : ''), () => {
const e = kraken_eye(W, H, kx, lid, look).concat(kraken_eyeFar(W, H, { x: kx + 14, y: 57 }, lid)), idx = [], col = [];
for (let i = 0; i < e.length; i += 2) { idx.push(e[i]); col.push(e[i + 1]); }
return { idx: Int32Array.from(idx), col };
});
}
function kraken_restGem(out, d, W, H, kx) {
const x = kx + kraken_GEMREST[0], y = kraken_GEMREST[1];
kraken_gem((xx, yy, c) => out.p(xx, yy, c), x - 2, y - 3, kraken_P.GEM[0], 3);
kraken_halo(d, W, H, x, y, kraken_P.GEM[0], 8, 0.3);
}
function kraken_warmTasks(W, H, kx, S) {
const q = [], body = (k, lean) => () => lean ? kraken_memo(kraken_cache.body, W + '|' + k + '|L' + lean, () => kraken_body(W, H, kx, k, lean)) : kraken_memo(kraken_cache.body, W + '|' + k, () => kraken_body(W, H, kx, k));
if (kraken_ENTER === 'swim') {
q.push(() => { S.crack = S.crack || kraken_crack(S, W, H, kx); });
for (const [, pose, s, th] of kraken_SWSEG) q.push(() => kraken_memo(kraken_cache.body, 'SW|' + pose + '|' + s + '|' + th, () => kraken_swimmer(pose, s, th)));
}
for (let k = 0; k < kraken_NPH; k++) q.push(() => kraken_memo(kraken_cache.base, W + '|' + H + '|' + k, () => kraken_phaseBase(S, W, H, kx, k)));
if (kraken_ENTER === 'swim') {
const seen = new Set(), tm0 = { br: 0.5, lid: 0 };
for (let m = kraken_SWEND; m < kraken_TIMES.enter; m += 20) {
const A = kraken_arrive(m, tm0), brq = kraken_M.round(A.br * 7) / 7;
const add = (key, fn) => { if (!seen.has(key)) { seen.add(key); q.push(fn); } };
if (A.lean) add('b' + brq + A.lean, body(brq, A.lean));
if (A.look) add('e' + A.lid + A.look, () => kraken_eyePx(W, H, kx, A.lid, A.look));
for (const name of Object.keys(kraken_ARRIVE)) { const p = kraken_arrPose(name, m); if (p && p !== 'I') add(name + p, () => kraken_armE(W, H, kx, name, p)); }
}
}
for (let k = 0; k <= 10; k++) q.push(body(k / 7, 0));
for (let k = 1; k <= 3; k++) q.push(() => kraken_memo(kraken_cache.body, W + '|clam' + k, () => kraken_clam(W, H, kx, k)));
return q;
}
function kraken_warmStep(W, H, kx, S, ms) {
if (!S.wq) { S.wq = kraken_warmTasks(W, H, kx, S); ms = 1e9; }   // the first time (ahead, while the menu is idle): all of it
const t0 = Date.now();
while (S.wq.length && Date.now() - t0 < ms) S.wq.shift()();
}
function kraken_landPrep(W, H, kx, S, T0, m) {
if (S.lp0 !== T0) {
S.lp0 = T0; S.lp = [];
for (const name of Object.keys(kraken_ARRIVE)) {
const land = kraken_ARRIVE[name].find(a => a[1] === 'I')[0], step = kraken_ARMPER[name] / kraken_ARMSTEPS;
for (let ms = land; ms < kraken_TIMES.enter + step; ms += step) S.lp.push([name, T0 + ms, ms]);
}
S.lp.sort((a, b) => a[2] - b[2]);
}
if (S.lp.length) { const [name, T] = S.lp.shift(); kraken_armPx(W, H, kx, name, T, name === 'F1' ? { lift: 0, tuck: 0 } : undefined); }
}
const kraken_tintT = new Map();
function scene_kraken(W, H, t, st) {
const kx = kraken_M.round(W / 2) + kraken_M.max(0, kraken_M.round((300 - W) * 0.17)), P = kraken_P, tm = kraken_time(t), T = tm.T;
const S = kraken_memo(kraken_cache.st, W + '|' + H, () => kraken_static(W, H, kx));
const base = kraken_memo(kraken_cache.base, W + '|' + H + '|' + tm.ph, () => kraken_phaseBase(S, W, H, kx, tm.ph));
const q = kraken_move(tm, st), N = W * H;
const out = st ? Layer(W, H) : kraken_memo(kraken_cache.out, W + '|' + H, () => Layer(W, H)), d = out.d;
out.mode = 'over';
for (let i = 0; i < N; i++) d[i] = base[i];
kraken_motes(d, W, H, kx, T, kraken_shaftList(kx));
const off = q.dy * W, tk = q.tk > 0.02 ? kraken_M.round(q.tk * 20) / 20 : 0;
const noise = q.rev > -1 ? (S.noise || (S.noise = kraken_revNoise(W, H, kx))) : null;
if (st && st.in === 0) kraken_warmStep(W, H, kx, S, 25);
const draw = (pl, plain) => {
const ix = pl.idx; let c = pl.col;
if (tk && !plain) {
const key = q.tint + tk; pl.tc = pl.tc || new Map();
let cc = pl.tc.get(key);
if (!cc) {
if (pl.tc.size > 24) pl.tc.clear();
let tab = kraken_tintT.get(key); if (!tab) { if (kraken_tintT.size > 60) kraken_tintT.clear(); tab = new Map(); kraken_tintT.set(key, tab); }
cc = new Array(c.length);
for (let i = 0; i < c.length; i++) { const v = c[i]; let r = tab.get(v); if (r === undefined) { r = kraken_mxf(v, q.tint, tk); tab.set(v, r); } cc[i] = r; }
pl.tc.set(key, cc);
}
c = cc;
}
if (!noise || plain) { for (let i = 0; i < ix.length; i++) { const j = ix[i] + off; if (j >= 0 && j < N) d[j] = c[i]; } return; }
for (let i = 0; i < ix.length; i++) {
const j = ix[i] + off; if (j < 0 || j >= N) continue;
const a = (q.rev - noise[j]) * 6;
if (a <= 0) continue;
d[j] = a >= 1 ? c[i] : kraken_mxf(d[j], kraken_mxf(c[i], '#0a0410', 0.45), a > 0.66 ? 0.75 : a > 0.33 ? 0.5 : 0.25);
}
};
const arm = (name, v) => { const a = kraken_armPx(W, H, kx, name, T, v); draw(a); return a; };
if (st && st.in != null && kraken_ENTER === 'swim' && st.in < kraken_TIMES.enter) { kraken_enterFrame(out, W, H, kx, S, kraken_M.max(0, st.in), tm, draw); return out; }
arm('B1');
const brq = kraken_M.round(q.br * 7) / 7;
const body = kraken_memo(kraken_cache.body, W + '|' + brq, () => kraken_body(W, H, kx, brq));
draw(body);
if (!noise && !tk) {
const c = body.caus, p = tm.ph / kraken_NPH * kraken_M.PI * 2;
for (let k = 0; k < c.idx.length; k++) { const x = c.xy[k] >> 12, y = c.xy[k] & 4095, j = c.idx[k] + off; if (j >= 0 && j < N && kraken_caustic(x * 0.8, y * 1.1, p) < 0.085) d[j] = c.col[k]; }
}
if (q.eye) {
const eye = kraken_memo(kraken_cache.eye, W + '|' + q.lid, () => {
const e = kraken_eye(W, H, kx, q.lid).concat(kraken_eyeFar(W, H, body.F, q.lid)), idx = [], col = [];
for (let i = 0; i < e.length; i += 2) { idx.push(e[i]); col.push(e[i + 1]); }
return { idx: Int32Array.from(idx), col };
});
if (noise && q.rev < 0.35) {
const gold = new Set(P.IRIS.concat([P.PUP, P.SPEC, '#9fd8c4']));
for (let i = 0; i < eye.idx.length; i++) if (gold.has(eye.col[i])) { const j = eye.idx[i] + off; if (j >= 0 && j < N) d[j] = eye.col[i]; }
} else draw(eye, true);
}
arm('F3'); arm('F6');
draw(S.mid, true);
arm('F5'); arm('F6t');
const lq = kraken_M.round(q.lift * 4) / 4, tq = kraken_M.round(q.tuck * 4) / 4;
const f1 = kraken_armPx(W, H, kx, 'F1', T, { lift: lq, tuck: tq }), gx = f1.gem[0], gy = f1.gem[1] + q.dy;
const gemOn = q.gem > 0.05 && (!noise || q.rev > 0.85);
draw(f1);
if (gemOn) kraken_gem((x, y, c) => out.p(x, y, tq ? kraken_mxf(c, '#0a0614', tq * 0.6) : c), kraken_M.round(gx - 2), kraken_M.round(gy - 3), P.GEM[0], 3);
draw(f1.front);
arm('F4'); arm('F2');
const clam = q.clam ? kraken_memo(kraken_cache.body, W + '|clam' + q.clam, () => kraken_clam(W, H, kx, q.clam)) : S.clam;
draw(clam, true);
const glow = noise ? kraken_cl((q.rev - 0.7) / 0.35, 0, 1) * kraken_M.min(1, q.gem) : 1;
if (glow > 0.02) kraken_halo(d, W, H, kx - 3, 89, P.GEM[1], 15, 0.3 * glow * (q.clam ? 0.25 : 1));
if (gemOn) {
kraken_halo(d, W, H, gx, gy, P.GEM[0], 10 + (q.gem > 1 ? (q.gem - 1) * 4 : 0), kraken_M.min(0.75, 0.38 * q.gem * (1 - q.tuck * 0.8)));
if (!tq) out.p(kraken_M.round(gx - 1), kraken_M.round(gy - 2), '#ffffff');
if (q.gem > 1.6) {   // a flash: a four-point glint off the gem
const r = kraken_M.round((q.gem - 1.2) * 3), cx = kraken_M.round(gx - 1), cy = kraken_M.round(gy - 2);
for (let k = 1; k <= r; k++) for (const [dx, dy] of [[k, 0], [-k, 0], [0, k], [0, -k]]) { const x = cx + dx, y = cy + dy; if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = kraken_mxf(d[y * W + x], '#e8fdff', k === r ? 0.45 : 0.85); }
}
}
kraken_bubbles(d, W, H, kx, T);
if (q.burst >= 0) kraken_burst(d, W, H, kx + 25, 68 + q.dy, q.burst);
if (q.ink >= 0) kraken_ink(d, W, H, kx + 25, 69 + q.dy, q.ink);
return out;
}
const kraken_DI = ['#05080a', '#0a1013', '#0f171a', '#141f22', '#1a282a', '#223233', '#2c3d3c', '#394a47', '#4a5b55', '#60706a'];
const kraken_DSK = 10;                      // the weed fringe that trails below the hatch (seen only while it's up)
function kraken_hatch(W, H) {
const L = Layer(W, H + kraken_DSK), d = L.d, DI = kraken_DI, P = kraken_P, h2 = kraken_h2, vn = kraken_vn, mx = kraken_mx;
const yb0 = H - kraken_M.round(H * 0.13), bh = kraken_M.max(3, kraken_M.round(H * 0.025));
const n = kraken_M.max(3, kraken_M.round(yb0 / 36)), rowH = yb0 / n, pw = kraken_M.max(26, kraken_M.round(W / 3.3));
const rowOf = y => kraken_M.min(n - 1, kraken_M.floor(y / rowH)), lapY = r => kraken_M.round(r * rowH);
const seamX = r => { const o = (r % 2) ? kraken_M.round(pw * 0.55) : kraken_M.round(pw * 0.1); const xs = []; for (let x = o; x < W; x += pw) if (x > 4 && x < W - 5) xs.push(x); return xs; };
const ramp = v => DI[kraken_M.max(0, kraken_M.min(DI.length - 1, kraken_M.round(v * (DI.length - 1))))];
const ram = (v, x, y) => { const f = v * (DI.length - 1), i = kraken_M.floor(f), fr = f - i; return DI[kraken_M.max(0, kraken_M.min(DI.length - 1, i + (fr > 0.5 + (h2(x, y) - 0.5) * 0.5 ? 1 : 0)))]; };
const RUST = ['#2a1c16', '#3a2419', '#4c2e1e'], VG = P.VERD;
for (let y = 0; y < H; y++) {
const r = y < yb0 ? rowOf(y) : n, ly = y < yb0 ? y - lapY(r) : y - yb0, rh = y < yb0 ? lapY(r + 1) - lapY(r) : H - yb0;
const sx = y < yb0 ? seamX(r) : [];
for (let x = 0; x < W; x++) {
let v;
if (y >= H - bh) { const k = y - (H - bh); v = k === 0 ? 0.62 : k === 1 ? 0.4 : k === bh - 1 ? 0.08 : 0.3; d[y * W + x] = ram(v + (h2(x, y) - 0.5) * 0.06, x, y); continue; }
if (y >= yb0) { // the bottom plate: plain and dark, calm under the loading marks
v = ly === 0 ? 0.05 : ly === 1 ? 0.5 : ly === 2 ? 0.36 : 0.2 + vn(x / 9, y / 6, 41) * 0.08 - (ly / rh) * 0.06;
d[y * W + x] = ram(v, x, y); continue;
}
let seg = 0; for (const s of sx) if (x > s) seg++;
const u = (x + y * 0.5) / kraken_M.max(W, 120), sh = kraken_M.pow(kraken_M.max(0, kraken_M.sin(u * kraken_M.PI * 3.2 + 0.6)), 6) * (1 - y / H);
v = 0.34 - (y / H) * 0.14 - (ly / rh) * 0.1 + (kraken_h(r * 31 + seg * 7 + 5) - 0.5) * 0.08 + sh * 0.24 + (vn(x / 7, y / 5, 31) - 0.5) * 0.08 + (h2(x, y) - 0.5) * 0.06;
if (ly === 0) v = 0.04; else if (ly === 1) v = 0.66; else if (ly === 2) v = 0.5;
else if (ly === rh - 1) v -= 0.08;
for (const s of sx) { if (x === s) v = 0.04; else if (x === s + 1) v = kraken_M.max(v, 0.54); else if (x === s - 1) v -= 0.1; }
let c = ram(kraken_M.max(0, v), x, y);
const g = vn(x / 3.5, y / 16, 33) * 0.8 + kraken_M.max(0, 1 - ly / 10) * 0.25;
if (ly > 2 && g > 0.68) c = mx(c, v > 0.4 ? VG[3] : VG[1], kraken_M.min(0.45, (g - 0.68) * 2.5));
d[y * W + x] = c;
}
}
const put = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H + kraken_DSK && c) d[y * W + x] = c; };
const rivet = (x, y) => { put(x, y, DI[8]); put(x + 1, y, DI[6]); put(x, y + 1, DI[5]); put(x + 1, y + 1, DI[2]); put(x + 2, y + 1, DI[1]); put(x + 1, y + 2, DI[1]); };
const rs = rnd(9071);
const streak = (x, y) => { // rust bleeding down from a rivet
const len = 3 + kraken_M.floor(rs() * 9);
for (let k = 0; k < len; k++) { const yy = y + 3 + k; if (yy >= yb0 - 1) break; const i = yy * W + x; d[i] = kraken_mxf(d[i], RUST[2 - kraken_M.min(2, kraken_M.floor(k / 3))], 0.55 - k / len * 0.4); }
};
for (let r = 0; r < n; r++) {
const y0 = lapY(r), y1 = lapY(r + 1), sx = seamX(r);
if (r > 0) for (let x = 3 + (r % 2) * 3; x < W - 2; x += 6) { rivet(x, y0 + 3); if (rs() < 0.12) streak(x, y0 + 3); }
for (const s of sx) for (let y = y0 + 8; y < y1 - 3; y += 6) { rivet(s - 4, y); rivet(s + 3, y); if (rs() < 0.1) streak(s + 3, y); }
}
for (let x = 4; x < W - 2; x += 8) rivet(x, yb0 + 3);
const cx = kraken_M.round(W / 2), cy = kraken_M.round(H * 0.42), R = kraken_M.max(10, kraken_M.min(30, kraken_M.round(kraken_M.min(W, H) * 0.16))), rt = kraken_M.max(3, kraken_M.round(R * 0.24)), Ri = R - rt;
const B = P.BRASS, S = P.SEA;
for (let y = cy - R - 3; y <= cy + R + 3; y++) for (let x = cx - R - 3; x <= cx + R + 3; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, dd = kraken_M.hypot(dx, dy), i = y * W + x;
if (x < 0 || x >= W || y < 0 || y >= H) continue;
if (dd >= R && dd < R + 2.2 && dx + dy > -R * 0.3) { d[i] = kraken_mxf(d[i], DI[0], 0.6); continue; } // cast shadow, lower right
if (dd >= R) continue;
if (dd >= Ri) { // the brass ring: a rounded section lit from the upper left
const u = (dd - Ri) / rt, bulge = kraken_M.sin(u * kraken_M.PI), lit = -(dx * 0.6 + dy * 0.8) / dd;
let v = 0.24 + bulge * 0.2 + lit * (0.3 * (u < 0.5 ? -1 : 1)) + (h2(x, y) - 0.5) * 0.08;
if (u > 0.92 || u < 0.08) v -= 0.16;
let c = B[kraken_M.max(0, kraken_M.min(B.length - 1, kraken_M.round(v * (B.length - 1))))];
const gg = vn(x / 4, y / 4, 37); if (gg > 0.5) c = mx(c, VG[2 + (v > 0.45 ? 2 : 0)], kraken_M.min(0.8, (gg - 0.5) * 3));
d[i] = c; continue;
}
const t = (dy / Ri + 1) / 2, shade = kraken_M.max(0, 1 - (Ri - dd) / 3) * kraken_M.max(0, -dy / Ri + 0.3);
let v = 0.8 - t * 0.62 - kraken_M.hypot(dx + Ri * 0.35, dy + Ri * 0.4) / Ri * 0.16 - shade * 0.35;
d[i] = S[kraken_M.max(1, kraken_M.min(S.length - 1, kraken_M.round(v * 10 + (h2(x, y) - 0.5) * 0.6)))];
}
{
const NS = 90, pts = [];
for (let k = 0; k <= NS; k++) {
const u = k / NS; let ax, ay;
if (u < 0.55) { const v = u / 0.55; ax = cx - Ri * 1.25 + v * Ri * 1.45; ay = cy + Ri * 0.85 - v * Ri * 0.55 - kraken_M.sin(v * kraken_M.PI) * Ri * 0.12; }
else { const v = (u - 0.55) / 0.45, a = kraken_M.PI * 0.5 - v * kraken_M.PI * 1.7, rr = Ri * 0.36 * (1 - v * 0.7); ax = cx + Ri * 0.2 + kraken_M.cos(a) * rr; ay = cy - Ri * 0.06 + kraken_M.sin(a) * rr; }
pts.push([ax, ay, kraken_M.max(1, Ri * (0.3 - u * 0.24))]);
}
const sk = new Map();
pts.forEach(([ax, ay, ar], k) => {
for (let y = kraken_M.floor(ay - ar); y <= ay + ar; y++) for (let x = kraken_M.floor(ax - ar); x <= ax + ar; x++) {
if (kraken_M.hypot(x + 0.5 - cx, y + 0.5 - cy) >= Ri - 0.5) continue;
const e = kraken_M.hypot(x + 0.5 - ax, y + 0.5 - ay) / ar; if (e > 1) continue;
const key = y * W + x, o = sk.get(key); if (o && o.e <= e) continue;
sk.set(key, { e, up: (y + 0.5 - ay) < 0, k });
}
});
for (const [key, o] of sk) d[key] = o.e > 0.72 && o.up ? '#2a4650' : o.e > 0.6 && !o.up ? '#101a20' : '#05090e';
for (let k = 3; k < NS - 4; k += 5) {
const [ax, ay, ar] = pts[k], [bx, by] = pts[k + 1], tx = bx - ax, ty = by - ay, tl = kraken_M.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl;
const sx = kraken_M.round(ax + nx * ar * 0.75 - 0.5), sy = kraken_M.round(ay + ny * ar * 0.75 - 0.5);
if (kraken_M.hypot(sx + 0.5 - cx, sy + 0.5 - cy) < Ri - 1) { put(sx, sy, '#5a6c68'); if (ar > 3) put(sx + 1, sy, '#34443f'); }
}
}
for (let k = 0; k < kraken_M.round(Ri * 0.6); k++) { put(cx - kraken_M.round(Ri * 0.55) + k, cy - kraken_M.round(Ri * 0.1) - k, k % 4 === 3 ? S[10] : '#a8d8cc'); }
for (let k = 0; k < kraken_M.round(Ri * 0.3); k++) put(cx - kraken_M.round(Ri * 0.3) + k, cy - kraken_M.round(Ri * 0.45) - k + 1, S[9]);
const nb = R > 18 ? 12 : 8;
for (let k = 0; k < nb; k++) {
const a = k / nb * kraken_M.PI * 2 + 0.26, bx = kraken_M.round(cx + kraken_M.cos(a) * (Ri + rt / 2) - 0.5), by = kraken_M.round(cy + kraken_M.sin(a) * (Ri + rt / 2) - 0.5);
put(bx, by, B[7]); put(bx + 1, by, B[4]); put(bx, by + 1, B[3]); put(bx + 1, by + 1, B[1]);
}
const dyy = cy, lug = (x0, s) => {
for (let y = dyy - 5; y <= dyy + 5; y++) for (let x = 0; x < 7; x++) { const xx = x0 + x * s; put(xx, y, y === dyy - 5 ? DI[9] : y >= dyy + 4 ? DI[1] : x === 0 ? DI[2] : x === 6 ? DI[3] : DI[6]); }
put(x0 + 3 * s, dyy - 3, DI[2]); put(x0 + 3 * s, dyy + 3, DI[2]);
for (let y = dyy - 4; y <= dyy + 6; y++) put(x0 + 7 * s, y, DI[1]);
};
lug(2, 1); lug(W - 3, -1);
const rb = rnd(9113);
for (let r = 1; r < n; r++) {
const y0 = lapY(r), cnt = kraken_M.max(1, kraken_M.round(W / 90));
for (let c = 0; c < cnt; c++) {
const x = 6 + kraken_M.floor(rb() * (W - 14));
if (kraken_M.hypot(x - cx, y0 - cy) < R + 8) continue;
const m = 2 + kraken_M.floor(rb() * 4);
for (let k = 0; k < m; k++) kraken_barnacle(L, x + kraken_M.floor(rb() * 9) - 3, y0 - 1 + kraken_M.floor(rb() * 2), rb() < 0.5 ? 1 : 2);
const wl = 3 + kraken_M.floor(rb() * 7), wx = x + kraken_M.floor(rb() * 6);
for (let k = 0; k < wl; k++) put(wx + kraken_M.round(kraken_M.sin(k * 0.7 + x) * 1.1), y0 + 1 + k, P.WEED[kraken_M.max(2, 7 - kraken_M.floor(k / 2))]);
}
}
if (W >= 150) {
const s = 'HOLD', paint = '#7e8c84';
L.text(8, kraken_M.round(rowH * 0.45), s, paint);
for (let y = 0; y < rowH; y++) for (let x = 6; x < 30; x++) { const i = y * W + x; if (d[i] === paint) d[i] = h2(x, y) < 0.3 ? kraken_mx(DI[4], paint, 0.35) : kraken_mx(DI[4], paint, 0.75); }
}
for (let x = 0; x < W; x++) {
const w = kraken_h2(x >> 1, 5), len = w > 0.62 ? 2 + kraken_M.floor((w - 0.62) * 26) : 0;
for (let k = 0; k < len; k++) put(x + (k > 3 ? kraken_M.round(kraken_M.sin(x * 1.7 + k * 0.6)) : 0), H + k, P.WEED[kraken_M.max(1, 5 - kraken_M.floor(k * 0.5)) - (k === 0 ? 0 : (x & 1))]);
}
const top = new Float32Array(W), sn = new Float32Array(W * 24);
for (let x = 0; x < W; x++) { top[x] = 0.55 + kraken_vn(x / 9, 3, 77) * 0.45; for (let j = 0; j < 24; j++) sn[j * W + x] = 0.6 + kraken_vn(x / 5, j / 4, 79) * 0.5; }
return { L, cx, cy, R, yb0, top, sn };
}
function door_kraken(W, H, p) {
p = kraken_M.max(0, kraken_M.min(1, p));
const A = kraken_memo(kraken_cache.st, 'door|' + W + '|' + H, () => kraken_hatch(W, H));
const out = kraken_memo(kraken_cache.out, 'door|' + W + '|' + H, () => Layer(W, H));
if (p >= 1) { out.d.fill(null); return out; }
const SK = kraken_DSK, TH = H + SK;
const g = p <= 0.35 ? 0 : (p - 0.35) / 0.65;
const bounce = p < 0.35 && p > 0.22 ? kraken_M.round(kraken_M.max(2, H / 50) * kraken_M.sin(kraken_M.PI * (0.35 - p) / 0.13)) : 0;
const jx = p < 0.24 && p >= 0.12 ? (kraken_M.floor(p * 60) % 2 ? 1 : -1) : 0;
const off = -kraken_M.round(g * TH) - bounce, d = out.d, S = A.L.d;
for (let y = 0; y < H; y++) {
const sy = y - off, dr = y * W;
if (sy < 0 || sy >= TH) { d.fill(null, dr, dr + W); continue; }
const sr = sy * W;
if (jx === 0) for (let x = 0; x < W; x++) d[dr + x] = S[sr + x];
else for (let x = 0; x < W; x++) { const sx = x - jx; d[dr + x] = sx >= 0 && sx < W ? S[sr + sx] : null; }
}
{
const lift = p <= 0.03 ? 0 : p >= 0.12 ? 1 : kraken_ease((p - 0.03) / 0.09), y0 = A.cy + off, DI = kraken_DI, BR = kraken_P.BRASS;
for (const s of [1, -1]) {
const px = (s > 0 ? 5 : W - 6) + jx, ang = s > 0 ? -1.4 * lift : kraken_M.PI + 1.4 * lift, len = kraken_M.max(8, kraken_M.round(kraken_M.min(W, H) * 0.09));
const ex = px + kraken_M.cos(ang) * len, ey = y0 + kraken_M.sin(ang) * len;
out.line(px, y0 + 2, ex, ey + 2, DI[0]);
out.line(px, y0 + 1, ex, ey + 1, DI[3]);
out.line(px, y0, ex, ey, DI[8]);
out.rect(px - 2, y0 - 2, 4, 4, BR[3]).p(px - 2, y0 - 2, BR[6]).p(px - 1, y0 - 2, BR[5]).p(px - 2, y0 - 1, BR[5]).p(px + 1, y0 + 1, BR[1]).p(px - 1, y0 - 1, BR[4]);
}
}
if (p > 0.01 && p < 0.36) {
const s = (0.36 - p) / 0.35, k = kraken_M.sin(kraken_M.PI * kraken_M.min(1, s * 1.15)), rs = rnd(7741), nP = 8 + kraken_M.round(W / 10), SA = kraken_P.SAND;
const by = H - 1 + off, ch = kraken_M.round(kraken_M.min(22, H * 0.1) * k);
const TP = A.top, SN = A.sn;
for (let y = kraken_M.max(0, by - ch); y <= kraken_M.min(H - 1, by); y++) {
const j = kraken_M.min(23, by - y);
for (let x = 0; x < W; x++) {
const th = ch * TP[x], a = (th - (by - y)) / kraken_M.max(1, th);
if (a <= 0) continue;
const i = y * W + x; if (!d[i]) continue;
const t = kraken_M.round(kraken_M.min(0.7, a * 1.4) * k * SN[j * W + x] * 6);
if (t > 0) d[i] = kraken_mxf(d[i], SA[4], t / 6);
}
}
for (let i = 0; i < nP; i++) {
const x0 = rs() * W, sp = (rs() - 0.5) * 2, hgt = 2 + rs() * kraken_M.min(18, H * 0.09);
const x = kraken_M.round(x0 + sp * 6 * k), y = kraken_M.round(by - hgt * k), big = rs() < 0.35 && W > 150 ? 2 : 1;
if (k < 0.15 && rs() < 0.6) continue;
const c = rs() < 0.4 ? SA[7] : rs() < 0.6 ? SA[6] : SA[5];
if (y >= 0 && y < H) out.rect(x, y, big, big, c);
}
}
return out;
}
function kraken_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
function kraken_pn(x, y, w, h, gx, gy, sd) {
const u = (x / w) * gx, v = (y / h) * gy, xi = kraken_M.floor(u), yi = kraken_M.floor(v), fx = u - xi, fy = v - yi;
const H = (a, b) => kraken_h((((a % gx) + gx) % gx) * 57 + (((b % gy) + gy) % gy) * 131 + sd);
const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
return (H(xi, yi) + (H(xi + 1, yi) - H(xi, yi)) * ux) * (1 - uy) + (H(xi, yi + 1) + (H(xi + 1, yi + 1) - H(xi, yi + 1)) * ux) * uy;
}
const kraken_KW = ['#040707', '#070b0c', '#0a1011', '#0d1415', '#111a1a', '#162120', '#1c2926', '#23332e', '#2d3f37', '#3a4d42', '#4c5e50', '#62725f'];
const kraken_KO = ['#0b0c09', '#12130e', '#1a1b14', '#24241a', '#2f2e21', '#3b3828', '#484330', '#57503a', '#686046', '#7c7355', '#928866'];
function kraken_kr(R, v, x, y) { const f = kraken_cl(v, 0, 0.999) * R.length, i = kraken_M.floor(f); return R[kraken_M.min(R.length - 1, i + ((f - i) > 0.35 + kraken_h2(x, y) * 0.3 ? 1 : 0))]; }
function kraken_kWall() {
const w = 48, h = 48, ph = 8, K = kraken_KW;
return kraken_kp(w, h, (x, y) => {
const r = kraken_M.floor(y / ph), ly = y % ph, bx = (r * 19) % w;
if (ly === 0) return K[0];
if (x === bx) return K[0];
let v = 0.2 + (ly === 1 ? 0.07 : 0) - (ly === ph - 1 ? 0.06 : 0) + (kraken_h(r * 13 + (x > bx ? 1 : 0)) - 0.5) * 0.05;
v += (kraken_pn(x, y, w, h, 6, 12, 211) - 0.5) * 0.08 + (kraken_pn(x, y * 4, w, h * 4, 24, 4, 223) - 0.5) * 0.06;
if (x === (bx + 1) % w) v += 0.06;
const tn = (x - (bx + 24 + (r % 2) * 6) % w + w) % w;
if (tn <= 1 && (ly === 3 || ly === 4)) return tn === 0 && ly === 3 ? K[5] : K[1];
return kraken_kr(K, v, x, y);
});
}
function kraken_kTrim() {
const w = 32, h = 10, O = kraken_KO, B = kraken_P.BARN, G = kraken_P.WEED, R = ['#1a1a12', '#3a3524', '#5c5438', '#7e7450'];
return kraken_kp(w, h, (x, y) => {
if (x >= 20 && x <= 26 && y <= 6) { const a = (x - 20 + y) % 3; return y === 0 ? R[3] : a === 0 ? R[0] : a === 1 ? R[2] : R[1]; }
const clump = (x >= 4 && x <= 7) || (x >= 13 && x <= 14);
if (y === 0) return clump ? (kraken_h2(x, 0) < 0.5 ? B[5] : B[3]) : O[6];
if (y === 1) return clump ? (kraken_h2(x, 1) < 0.5 ? B[2] : B[4]) : O[9];
if (y <= 5) { const v = 0.62 - (y - 2) * 0.1 + (kraken_pn(x, y * 4, w, 40, 6, 4, 231) - 0.5) * 0.16; return kraken_kr(O, v, x, y); }
if (y === 6) return O[1];
const wd = kraken_h(x * 31 + 7), len = wd > 0.55 ? kraken_M.floor((wd - 0.55) * 8) + 1 : 0;
if (y - 7 < len) return G[kraken_M.max(2, 5 - (y - 7))];
return y === 7 ? kraken_KW[0] : null;
});
}
function kraken_kShelf() {
const w = 32, h = 10, O = kraken_KO, I = kraken_DI;
return kraken_kp(w, h, (x, y) => {
const strap = x >= 26 && x <= 28;
if (y === 0) return strap ? I[8] : O[10];
if (y === 1) return strap ? I[6] : O[8];
if (y >= 8) return y === 8 ? O[0] : kraken_KW[1];
if (strap) { if (y === 4 && x === 27) return I[9]; if (y === 5 && x === 27) return I[1]; return x === 28 ? I[2] : I[4]; }
if (y === 7) return O[2];
if (x === 11 && y > 1) return O[2];
if (x === 12 && y > 1) return O[5];
const v = 0.66 - (y - 2) * 0.06 + (kraken_pn(x, y * 4, w, 40, 4, 8, 241) - 0.5) * 0.16;
return kraken_kr(O, v, x, y);
});
}
function kraken_kSlot(on) {
const w = 28, h = 28, W = kraken_P.WOOD, B = kraken_P.BRASS, V = kraken_P.VERD;
const mid = on ? ['#0c1a1e', '#0e1e22'] : ['#070d0f', '#091012'];
return kraken_kp(w, h, (x, y) => {
const ex = kraken_M.min(x, w - 1 - x), ey = kraken_M.min(y, h - 1 - y), e = kraken_M.min(ex, ey);
if (e === 0) return kraken_KW[0];
if (ex <= 6 && ey <= 6 && e <= 2) {
if ((ex === 4 && ey === 1) || (ex === 1 && ey === 4)) return on ? B[2] : '#0a0c08';
const lit = (y < h / 2 ? 1 : 0) + (x < w / 2 ? 1 : 0);
if (on) return lit === 2 ? '#f2dc8a' : lit === 1 ? B[7] : B[5];
return kraken_h2(x, y) < 0.3 ? V[3] : lit === 2 ? B[5] : lit === 1 ? B[4] : B[3];
}
if (e <= 4) { // the frame: planks, lit on the top and left
const top = ey === y && ey <= ex, left = ex === x && ex < ey, bot = !top && ey < ex && y > h / 2, right = !left && !top && !bot;
let v = top ? 0.55 : left ? 0.45 : bot ? 0.22 : 0.3;
if (e === 1) v += top || left ? 0.15 : -0.05;
if (e === 4) v -= 0.12;
v += (kraken_pn(top || bot ? x : y, e, 28, 8, 7, 2, 251) - 0.5) * 0.12 + (on ? 0.14 : 0);
return kraken_KO[kraken_M.max(1, kraken_M.min(on ? 10 : 8, kraken_M.round(v * 11)))];
}
if (e === 5) return on ? (y < 7 || x < 7 ? '#2a4a4c' : '#14262a') : kraken_KW[0];
if (on && e === 6 && ey === y && y === 6) return '#1a3436';
return mid[(x + y) % 7 === 0 ? 1 : 0];
});
}
function kraken_kTag() {
const w = 16, h = 12, B = kraken_P.BRASS, V = kraken_P.VERD;
return kraken_kp(w, h, (x, y) => {
const ex = kraken_M.min(x, w - 1 - x), ey = kraken_M.min(y, h - 1 - y);
if (ex === 0 && ey === 0) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return x === 0 && (y < 3 || y > h - 4) ? null : B[1];
if (x <= 4 && kraken_M.hypot(x - 2.5, y - 5.5) < 1.3) return '#06090a';
if (x === 1 || y === 1) return B[7];
if (y === h - 2 || x === w - 2) return B[4];
if ((ex <= 2 && ey <= 2) && kraken_h2(x, y) < 0.5) return V[4];
return B[6];
});
}
function kraken_kCase() {
const w = 48, h = 48, I = kraken_DI, B = kraken_P.BRASS, S = kraken_P.SEA;
return kraken_kp(w, h, (x, y) => {
const ex = kraken_M.min(x, w - 1 - x), ey = kraken_M.min(y, h - 1 - y), e = kraken_M.min(ex, ey), cut = 14;
if (e === 0) return I[0];
if (ex <= 9 && ey <= 9 && e <= 3) {
if ((ex === 6 && ey === 2) || (ex === 2 && ey === 6)) return B[7];
return (y < h / 2) ? (e === 1 ? B[6] : B[5]) : (e === 1 ? B[4] : B[3]);
}
if (y >= 4 && y <= 13 && ex >= 4) { if (y === 4) return I[1]; if (y === 13) return I[7]; return (x + y) % 9 === 0 ? I[3] : I[2]; }
if (e <= 3) { // the iron frame, rivets along it
const along = ey === e ? x : y, top = ey === e && y < h / 2, left = ex === e && x < w / 2;
if (e === 2 && along % 6 === 3) return I[9];
if (e === 2 && along % 6 === 4) return I[2];
return e === 1 ? (top || left ? I[8] : I[4]) : e === 3 ? I[1] : (top || left ? I[6] : I[4]);
}
if (e === 4) return I[0];
if (e === 5) return y < h / 2 && ey === e ? S[5] : S[2];
return (x * 3 + y * 5) % 23 === 0 ? S[3] : S[2];
});
}
function kraken_kPanel() {
const w = 48, h = 48, R = ['#16140c', '#3a3220', '#5e5232', '#84744a', '#a69466'], W = kraken_P.WOOD;
return kraken_kp(w, h, (x, y) => {
const ex = kraken_M.min(x, w - 1 - x), ey = kraken_M.min(y, h - 1 - y), e = kraken_M.min(ex, ey);
if (e === 0) return kraken_KW[0];
if (e <= 4) { // the rope: twisted strands, laid along the edge, lit from above
const along = ey === e ? x : y, a = (along + (ey === e ? e : -e) + 60) % 4, top = ey === e && y < h / 2, left = ex === e && x < w / 2;
if (ex <= 4 && ey <= 4) return e === 4 ? R[0] : R[kraken_M.max(1, 3 - kraken_M.abs(e - 2.5) | 0)];
if (e === 4) return R[0];
const v = (a === 0 ? 1 : a === 1 ? 3 : 2) + (e === 1 ? -1 : 0) + (top || left ? 1 : 0) - (!top && !left ? 1 : 0);
return R[kraken_M.max(0, kraken_M.min(4, v))];
}
if (e === 5) return W[1];
if (e === 6 && (ey === e && y < h / 2)) return W[4];
if ((ex === 8 && ey === 8)) return kraken_P.BRASS[7];
if ((ex === 7 && ey === 8) || (ex === 8 && ey === 9)) return kraken_P.BRASS[3];
const v = 0.16 + (kraken_pn(x, y * 3, w, h * 3, 6, 24, 261) - 0.5) * 0.06;
return kraken_kr(kraken_KW, v, x, y);
});
}
function kraken_kTab(on) {
const w = 24, h = 17, W = kraken_P.WOOD, B = kraken_P.BRASS, I = kraken_DI;
return kraken_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return on ? B[1] : kraken_KW[0];
if ((x === 3 || x === w - 4) && y === 4) return on ? B[7] : I[8];
if ((x === 3 || x === w - 4) && y === 5) return on ? B[3] : W[1];
if (on) { if (y === 1) return '#e8dc98'; if (y === h - 2) return B[4]; if (x === 1) return B[7]; return y < 5 ? B[7] : B[6]; }
if (y === 1) return W[7]; if (y === h - 2) return W[2];
const v = 0.38 + (kraken_pn(x, y * 4, w, h * 4, 4, 8, 271) - 0.5) * 0.12;
return W[kraken_M.max(3, kraken_M.min(6, kraken_M.round(v * 11)))];
});
}
function kraken_kBtn() {
const w = 24, h = 18, B = kraken_P.BRASS;
return kraken_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return '#0c0a05';
if ((x === 3 || x === w - 4) && (y === 3 || y === h - 7)) return '#f2e6a8';
if ((x === 3 || x === w - 4) && (y === 4 || y === h - 6)) return B[3];
if (y >= h - 4) return y === h - 4 ? B[4] : B[2];
if (y === 1) return '#eadc96';
if (x === 1) return B[7];
if (x === w - 2) return B[5];
return y < 6 ? B[7] : B[6];
});
}
function kit_kraken() {
return kraken_memo(kraken_cache.st, 'kit', () => ({
wall: { L: kraken_kWall(), cut: 0 },
trim: { L: kraken_kTrim(), cut: 0 },
shelf: { L: kraken_kShelf(), cut: 0 },
slot: { L: kraken_kSlot(0), cut: 8 },
slotOn: { L: kraken_kSlot(1), cut: 8 },
tag: { L: kraken_kTag(), cut: [3, 3, 3, 5] },
case: { L: kraken_kCase(), cut: 14 },
panel: { L: kraken_kPanel(), cut: 14 },
tab: { L: kraken_kTab(0), cut: 6 },
tabOn: { L: kraken_kTab(1), cut: 6 },
btn: { L: kraken_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#d8e6dc', dim: '#93aca4', title: '#e8c66a', price: '#1a1408', tab: '#c8d8d0', tabOn: '#14120b', btn: '#14120b', accent: '#6fe3ff' },
}));
}
const home_kraken_lib = (() => {
const _h = kraken_h, _cl = kraken_cl, M = Math;
const _h2 = (x, y) => _h(x * 7919 + y * 104729 + 13);
const _vn = (x, y, sd) => {
const xi = M.floor(x), yi = M.floor(y), fx = x - xi, fy = y - yi;
const a = _h(xi * 57 + yi * 131 + sd), b = _h((xi + 1) * 57 + yi * 131 + sd), c = _h(xi * 57 + (yi + 1) * 131 + sd), d = _h((xi + 1) * 57 + (yi + 1) * 131 + sd);
const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
};
const NPH = 12, SHIM = 4800, SLOPE = 0.36;
const hexC = new Map();
function hex(n) { let s = hexC.get(n); if (s === undefined) { if (hexC.size > 60000) hexC.clear(); s = '#' + (0x1000000 | n).toString(16).slice(1); hexC.set(n, s); } return s; }
function int(c) { return parseInt(c.slice(1), 16); }
function mi(a, b, t) {
if (t <= 0) return a; if (t >= 1) return b;
const ar = a >> 16, ag = (a >> 8) & 255, ab = a & 255;
return (((ar + ((b >> 16) - ar) * t + 0.5) | 0) << 16) | (((ag + (((b >> 8) & 255) - ag) * t + 0.5) | 0) << 8) | ((ab + ((b & 255) - ab) * t + 0.5) | 0);
}
const q40 = t => M.round(t * 40) / 40;
const PAL = {};
function pal(name) { let v = PAL[name]; if (!v) v = PAL[name] = kraken_P[name].map(int); return v; }
const ink = (c, k) => hex(mi(int(c), 0x050608, k));
function box(x0, y0, w, h) {
x0 = M.round(x0); y0 = M.round(y0); w = M.max(1, M.round(w)); h = M.max(1, M.round(h));
const S = Layer(w, h), o = { S, x0, y0, w, h };
o.p = (x, y, c) => { S.p(x - x0, y - y0, c); return o; };
o.rect = (x, y, rw, rh, c) => { S.rect(x - x0, y - y0, rw, rh, c); return o; };
o.each = fn => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = S.d[j * w + i]; if (c) fn(x0 + i, y0 + j, c, j * w + i); } };
return o;
}
function geo(W, H) {
const D = 0.075, C = 0.5, vy = M.round(H * 0.4);
const f = (vy + 3) / ((1 - D) * C), mx = M.max(5, M.round(W * 0.035));
const A = (W / 2 - mx) / (f * (1 - D)), SL = (H * 0.86 - vy) / f;
return {
W, H, cx: W / 2, vy, f, A, C, FL: SL * 1.3, SL, Z0: 1, DZ: 0.36, WZ: 0.07, D, ZEND: 9, PW: 10 / f, PD: 12 / f, LP: 1.2,
breach: { y0: -0.3, y1: 0.2, z0: 1.07, z1: 1.62 },
slats: { y0: 0.1, y1: 0.4, z0: 1.03, z1: 1.8 },
holes: [[0.42, 0.7, 1.26, 1.44], [-0.34, -0.1, 1.9, 2.15], [0.04, 0.22, 2.9, 3.1]],
ports: [[-0.04, 1.3, 0.05], [-0.02, 1.86, 0.045]],
};
}
const wallX = (g, Y) => { const B = Y >= 0 ? g.C : g.FL, u = M.min(1, M.abs(Y) / B); return g.A * M.sqrt(M.sqrt(1 - u * u * u * u)); };
const scr = (g, Xn, Y, Z) => [g.cx + g.f * g.A * Xn / Z, g.vy - g.f * Y / Z];
function gaps(g) {
const S = g.slats, out = [], span = S.z1 - S.z0;
for (let s = M.floor((S.y0 + 2) / g.PW); s <= M.floor((S.y1 + 2) / g.PW); s++) {
if (_h(s * 13 + 5) > 0.55) continue;
const za = S.z0 + span * _h(s * 3 + 1) * 0.28, zb = S.z1 - span * _h(s * 5 + 2) * 0.45;
const a0 = _h(s * 9 + 4) < 0.5 ? 0 : 0.2 + _h(s * 11) * 0.3, a1 = a0 > 0 ? 1 : 0.55 + _h(s * 17) * 0.3;
if (zb - za > 0.12) out.push([s, za, zb, a0, a1]);
}
return out;
}
function shafts(g) {
const out = [], G = gaps(g);
if (G.length) {
let ya = 0; for (const [s] of G) ya += s * g.PW - 2 + g.PW / 2; ya /= G.length;
for (const [za, zb, st] of [[1.06, 1.3, 1], [1.36, 1.7, 0.62]]) {
const z = (za + zb) / 2, X = wallX(g, ya), x0 = g.cx - g.f * X / z, y0 = g.vy - g.f * (ya + 0.05) / z, x1 = g.cx - g.f * X / za, x2 = g.cx - g.f * X / zb;
out.push([x0, y0, M.abs(x2 - x1) * 0.4, st, z, g.vy + g.f * g.SL / z]);
}
}
g.holes.forEach(([a, b, z0, z1], k) => {
const z = (z0 + z1) / 2, [x0, y0] = scr(g, (a + b) / 2, g.C, z);
out.push([x0, y0, g.f * g.A * (b - a) / z * 0.42, k === 0 ? 0.7 : 0.3, z, g.vy + g.f * g.SL / z]);
});
return out;
}
function field(S, W, H, ph) {
const A = new Float32Array(W * H), live = ph != null, p = live ? ph / NPH * M.PI * 2 : 0;
for (const [x0, y0, w, s, , yEnd] of S) for (let y = M.max(0, M.ceil(y0)); y < M.min(H, yEnd + 6); y++) {
const dy = y - y0, c = x0 + SLOPE * dy, hw = w * (1 + dy / (H * 0.7)) * (live ? 1 + 0.07 * M.sin(dy * 0.07 - p) : 1);
const fin = M.min(1, (dy + 1) / 8), fall = M.max(0, 1 - dy / (H * 1.3)), land = y > yEnd ? M.max(0, 1 - (y - yEnd) / 6) : 1;
const pulse = live ? 0.87 + 0.13 * M.sin(dy * 0.08 - p) : 0.92, amp = s * fin * fall * land * pulse;
const xa = M.max(0, M.floor(c - 1.3 * hw - 1)), xb = M.min(W - 1, M.ceil(c + 1.3 * hw));
for (let x = xa; x <= xb; x++) {
const off = x + 0.5 - c, u = M.abs(off) / hw;
if (u >= 1.25) continue;
const ray = live ? 0.78 + 0.22 * M.sin(off / hw * 5.2 + p * 0.5 + x0) : 0.88;
A[y * W + x] += amp * ray * (u < 1 ? 1 - u * u * 0.6 : (1.25 - u) / 0.25 * 0.4);
}
}
return A;
}
function rag(g, Y, Z, Y0, Y1, Za, Zb, sd) {
if (Y < Y0 || Y > Y1) return false;
const s = M.floor((Y + 2) / g.PW), r = _h(s * 31 + sd), r2 = _h(s * 17 + sd + 6), t = (Y - Y0) / (Y1 - Y0), e = 1 - M.min(t, 1 - t) * 2;
const a = ((Y + 2) / g.PW) % 1, span = Zb - Za;           // a: across the plank, for the slant of its broken end
return Z > Za + span * (r * 0.2 + e * e * 0.3 + a * 0.05) && Z < Zb - span * (r2 * 0.2 + e * e * 0.34 + (1 - a) * 0.05);
}
function ribOK(g, k, X, Y) {
if (Y < -g.SL + 0.004) return false;
const BR = g.breach, Zk = g.Z0 + k * g.DZ;
if (X > 0 && Zk > BR.z0 + 0.02 && Zk < BR.z1 - 0.02) {
const a = BR.y0 + 0.05 + _h(k * 7 + 1) * 0.07, b = BR.y1 - 0.04 - _h(k * 7 + 2) * 0.07;
if (Y > a && Y < b) return false;
if (Y > a - 0.03 && Y <= a && _h2(M.floor(Y * 300), k) < 0.5) return false;   // splinters
if (Y < b + 0.03 && Y >= b && _h2(M.floor(Y * 300), k + 9) < 0.5) return false;
}
return true;
}
function siltY(g, X) { const xw = (X < 0 ? -X : X) / g.A; return xw <= 0.6 ? g.SL : g.SL - 0.05 * (xw >= 1 ? 1 : (xw - 0.6) / 0.4); }
function ray(g, R, x, y) {
const W = g.W, H = g.H, A = g.A, D = g.D, Z0 = g.Z0, DZ = g.DZ, ZEND = g.ZEND, BR = g.breach, Lk = R.Lk;
const i = y * W + x, dx = (x + 0.5 - g.cx) / g.f, dy = (g.vy - y - 0.5) / g.f;
const B = dy >= 0 ? g.C : g.FL, xn = (dx < 0 ? -dx : dx) / A, yn = (dy < 0 ? -dy : dy) / B, x2 = xn * xn, y2 = yn * yn;
const gg = M.sqrt(M.sqrt(x2 * x2 + y2 * y2)), Zs = gg > 1e-6 ? 1 / gg : 999;
let Zsl = 999;
if (dy < -1e-4) { Zsl = g.SL / -dy; Zsl = siltY(g, dx * Zsl) / -dy; Zsl = siltY(g, dx * Zsl) / -dy; }
const Zi = (1 - D) * Zs;
let k = M.floor((Zi - Z0) / DZ), Zk = Z0 + k * DZ, K = 0, Z = Zs, rad = 0;
if (k >= 0 && Zi - Zk <= g.WZ && Zk < ZEND && ribOK(g, k, dx * Zi, dy * Zi)) { K = 3; Z = Zi; rad = (Zi - Zk) / g.WZ; }
else {
const k2 = k + 1, Zk2 = Z0 + k2 * DZ;
if (Zk2 <= Zs && Zk2 < ZEND && ribOK(g, k2, dx * Zk2, dy * Zk2)) { K = 4; Z = Zk2; k = k2; rad = (gg * Zk2 - (1 - D)) / D; }
}
if (Zsl < Z) { K = 5; Z = Zsl; }
if (Z > ZEND) { K = 9; Z = ZEND; }
const X0 = dx * Zs, Y0 = dy * Zs;
if (!K) {
const ax = (X0 < 0 ? -X0 : X0) / A, ay = (Y0 < 0 ? -Y0 : Y0) / B;
if (dy > 0 && ax > 0.88 && ay > 0.82) K = 8;
else if (ax >= ay) K = 1; else K = 2;
if (K === 1 && X0 > 0 && rag(g, Y0, Zs, BR.y0, BR.y1, BR.z0, BR.z1, 5)) K = 6;
if (K === 1 && X0 < 0 && Y0 > g.slats.y0 && Y0 < g.slats.y1) {
const s = M.floor((Y0 + 2) / g.PW), a = ((Y0 + 2) / g.PW) % 1;
for (let n = 0; n < R.gaps.length; n++) { const q = R.gaps[n]; if (q[0] === s && a >= q[3] && a <= q[4] && Zs > q[1] + a * 0.06 && Zs < q[2] - (1 - a) * 0.08) K = 7; }
}
if (K === 2) for (let n = 0; n < g.holes.length; n++) {
const o = g.holes[n], s = M.floor((X0 + 5) / g.PD), j = _h(s * 13 + 1) * 0.4 * (o[3] - o[2]);
if (X0 / A > o[0] && X0 / A < o[1] && Zs > o[2] + j && Zs < o[3] - j * 0.7) K = 7;
}
}
R.kind[i] = K; R.dep[i] = Z; R.rad[i] = rad;
const X = dx * Z, Y = dy * Z;
let nx = 0, ny = 0, nz = -1;
if (K === 4) { R.id[i] = 1000 + k; R.aux[i] = k; }
else if (K === 5) { nx = 0; ny = 1; nz = 0; R.id[i] = 5; R.aux[i] = Z; }
else if (K === 1 || K === 3 || K === 8 || K === 2) {
const ux = (X < 0 ? -X : X) / A, uy = (Y < 0 ? -Y : Y) / B, px = ux * ux * ux / A, py = uy * uy * uy / B, l = M.sqrt(px * px + py * py) || 1;
nx = (X > 0 ? -px : px) / l; ny = (Y > 0 ? -py : py) / l; nz = 0;
if (K === 3) { R.id[i] = 2000 + k; R.aux[i] = k; }
else if (K === 8) { R.id[i] = 3000 + (X > 0 ? 1 : 0); R.aux[i] = 0; }
else if (K === 1) {
const s = M.floor((Y + 2) / g.PW), off = _h(s * 7 + (X > 0 ? 3 : 0)) * g.LP, seg = M.floor((Z + off) / g.LP);
R.id[i] = 10000 + s * 50 + seg + (X > 0 ? 5000 : 0); R.aux[i] = ((Y + 2) / g.PW) % 1;
} else {
const s = M.floor((X + 5) / g.PD), off = _h(s * 11 + 1) * g.LP, seg = M.floor((Z + off) / g.LP);
R.id[i] = 30000 + s * 50 + seg; R.aux[i] = ((X + 5) / g.PD) % 1;
}
} else R.id[i] = K;
const dot = nx * Lk[0] + ny * Lk[1] + nz * Lk[2];
let v = 0.2 + 0.42 * (dot > 0 ? dot : 0);
if (K === 2 || K === 8) v -= 0.06;
if (K === 5) v = 0.12 + (v - 0.14) * 0.6 - M.max(0, (y - g.vy) / (H - g.vy) - 0.5) * 0.34;   // the silt: dimmer, darkest close to us
if ((K === 4 || K === 3) && k === 0) v -= 0.13;                 // the nearest frame stands against the light
if (Z > 1.04) v += R.SF[i] * (K === 5 ? 0.5 : 0.3);
if (X > 0 && K !== 9) { const a = (Z - 1.35) * 1.5, b = (Y + 0.05) * 2.2, d = a * a + b * b; if (d < 1) R.glo[i] = (1 - M.sqrt(d)) * (K === 5 ? 0.6 : K === 2 ? 0.4 : 1); }
if (X < 0 && (K === 1 || K === 3 || K === 4 || K === 8 || K === 2)) { const a = (Z - 1.3) * 1.6, b = (Y - 0.26) * 3, d = a * a + b * b; if (d < 1) v += (1 - M.sqrt(d)) * 0.2; }
R.val[i] = v;
}
function tint(g, R, x, y) {
const W = g.W, H = g.H, i = y * W + x, kind = R.kind, id = R.id, dep = R.dep, K = kind[i], Z = dep[i], SEA = R.SEA;
if (K === 7) {
if (kind[i - W] !== 7) return mi(SEA[10], R.SH, 0.45);          // the top of a gap: the brightest
if (kind[i + W] !== 7) return SEA[6];                             // its bottom: the plank's edge in shadow
return _h2(x >> 1, y >> 2) < 0.08 ? SEA[9] : mi(SEA[8], SEA[9], q40(_cl(0.7 - (y / H) * 1.2, 0, 0.7)));
}
if (K === 9) { const t = (g.vy - y) / (H * 0.2); return t > 0.4 ? SEA[3] : t > -0.2 ? SEA[2] : SEA[1]; }
if (K === 6) {
if (kind[i - 1] === 1 || kind[i - 1] === 3 || kind[i - 1] === 4) return mi(R.WD[6], R.RIM[2], 0.35);
return outside(g, R, x, y);
}
let v = R.val[i], e = 0;
const me = id[i], up = y > 0 ? id[i - W] : me, lf = x > 0 ? id[i - 1] : me, dn = y < H - 1 ? id[i + W] : me, rt = x < W - 1 ? id[i + 1] : me;
if (K === 1 || K === 2) {
if (up !== me || lf !== me) e = -2;
else if (R.aux[i] > 0.42 && R.aux[i] < 0.5 && _h(me) < 0.5) e = -1;
if (e === 0 && (dn !== me || rt !== me) && kind[i + (dn !== me ? W : 1)] === K) e = 0.6;
v += (_h(me * 3 + 1) - 0.5) * 0.08;
const a = kind[i - 1], b = kind[i + 1], c = kind[i - W], d = kind[i + W];
if (a === 7 || b === 7 || c === 7 || d === 7) e += 2.4;
else if (a === 6 || b === 6 || c === 6 || d === 6) e -= 2.5;
else if (kind[i + 2] === 6 || kind[i - 2] === 6 || kind[i - 2 * W] === 6 || kind[i + 2 * W] === 6) e -= 1.2;
} else if (K === 4 || K === 3) {
if (K === 4) { if (up !== me || lf !== me) e = 1.2; if (dn !== me || rt !== me) e = -1; }
else { if (up !== me && kind[i - W] !== 3) e = -1; v -= 0.05; }
const r = R.rad[i], gr = (r * (K === 4 ? 6 : 3) + _vn(x * 0.08, y * 0.08, 41) * 1.6) % 1;
if (gr < 0.14) e -= 0.8; else if (gr > 0.9) e += 0.4;
if (_h2(x >> 1, y) < 0.1) e -= 0.6;
if (R.aux[i] === 0) { if (_vn(x * 0.3, y * 0.3, 43) > 0.72) e -= 0.8; if (_h2(x, y >> 1) < 0.06) e += 1; }
} else if (K === 8) {
if (up !== me || dn !== me) e = -1.5;
}
if ((x > 0 && dep[i - 1] < Z - 0.2 && kind[i - 1] !== 5 && kind[i - 1] < 6) || (y > 0 && dep[i - W] < Z - 0.2 && kind[i - W] < 6)) e -= 1.5;
let c2;
if (K === 5) {
const X = (x + 0.5 - g.cx) / g.f * Z, rp = (Z * 15 + M.sin(X * 7) * 0.5 + _vn(X * 9, Z * 4, 21) * 0.8) % 1;
let si = v * 7 + 1 + (rp < 0.16 ? 0.55 : rp > 0.75 ? -0.35 : 0) - (_vn(X * 5 + 3, Z * 3, 23) < 0.3 ? 0.5 : 0);
si = M.round(si); if (_h2(x, y) < 0.05) si -= 1;
c2 = R.SA[_cl(si, 0, 8)];
} else c2 = R.WD[_cl(M.round(1 + v * 8 + e), 0, 10)];
const gl = R.glo[i];
if (gl > 0.05) c2 = mi(c2, R.RIM[K === 5 ? 1 : 2], q40(M.min(0.5, gl * 0.45)));
const zk = M.min(999, (Z * 100) | 0), fog = R.FA[zk] * (K === 5 ? 0.85 : 1);
return mi(c2, R.FC[zk], q40(M.min(0.95, fog)));
}
function outside(g, R, x, y) {
const SEA = R.SEA, f = g.f, ox = (x - g.cx) / f, dy = (g.vy - y - 0.5) / f;
let si = dy > 0.12 ? 8 : dy > 0.05 ? 7 : dy > -0.02 ? 6 : 5;
if (dy < 0.12 && dy > 0.05 && ((x + y) & 1) && dy > 0.1) si = 8;
const ground = -0.075 + M.sin(ox * 9) * 0.012 + M.sin(ox * 23 + 1) * 0.005;
if (dy < ground) si = dy > ground - 0.008 ? 6 : dy > ground - 0.04 ? 4 : 3;
const sx = ox * f, cell = M.floor(sx / 7), kh = _h(cell + 40), kp = sx - cell * 7, top = ground + 0.05 + kh * 0.14;
if (kh < 0.4 && dy < top && dy > ground - 0.01 && M.abs(kp - 3.5 - M.sin(dy * 60 + kh * 9) * 1.3) < 0.6) si = M.min(si, 4);
if (dy > ground && M.abs((((x - SLOPE * y) % 15) + 15) % 15 - 7) < 1.2) si += 1;
return SEA[_cl(si, 0, 11)];
}
let primed = false;
function hold(g) {
if (!primed && g.W * g.H > 20000) { primed = true; hold(geo(96, 54)); hold(geo(60, 90)); }
const P = kraken_P, SEA = pal('SEA'), W = g.W, H = g.H, N = W * H, cx = g.cx, vy = g.vy, f = g.f, A = g.A;
const S = shafts(g), SF = field(S, W, H, null);
const fogOf = Z => _cl(1 - M.exp(-(Z - 1.02) * 0.5), 0, 0.93);
const R = { kind: new Uint8Array(N), id: new Int32Array(N), dep: new Float32Array(N), val: new Float32Array(N), aux: new Float32Array(N), glo: new Float32Array(N), rad: new Float32Array(N),
Lk: kraken_norm(-0.45, 0.85, -0.3), SF, SEA, WD: pal('WOOD'), SA: pal('SAND'), RIM: pal('RIM'), SH: int(P.SHAFT), gaps: gaps(g),
FA: new Float32Array(1000), FC: new Int32Array(1000) };
for (let k = 0; k < 1000; k++) { const Z = k / 100; R.FA[k] = fogOf(Z); R.FC[k] = mi(SEA[4], SEA[2], _cl((Z - 1.4) / 5, 0, 1)); }
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) ray(g, R, x, y);
const d = new Int32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) d[y * W + x] = tint(g, R, x, y);
const BRA = pal('BRASS'), VER = pal('VERD'), GL = int('#2c5440');
g.ports.forEach(([Y, Z, rho], n) => {
const X = wallX(g, Y), px = cx - f * X / Z, py = vy - f * Y / Z, ry = f * rho / Z, rx = f * X * rho / (Z * Z);
for (let y = M.floor(py - ry - 3); y <= py + ry + 3; y++) for (let x = M.floor(px - rx - 3); x <= px + rx + 3; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const i = y * W + x; if (R.dep[i] < Z - 0.12) continue;
const u = (x + 0.5 - px) / rx, v = (y + 0.5 - py) / ry, r = M.sqrt(u * u + v * v);
if (r > 1.42) continue;
let c;
if (r > 1.0) {
const a = M.atan2(v, u); c = BRA[_cl(M.round(1.6 + M.cos(a + 2.4) * 1.6), 0, 5)];
if (_vn(x * 0.5, y * 0.5, 47 + n) > 0.6) c = VER[_cl(M.round(1.5 + M.cos(a + 2.4)), 0, 4)];
if (r > 1.3) c = BRA[0];
if (r > 1.1 && r < 1.22 && M.abs(((a + 7) * 8 / (M.PI * 2)) % 1 - 0.5) < 0.09) c = BRA[4];      // bolts
} else {
let si = v < -0.4 ? 6 : v < 0.3 ? 5 : 4;
if (u > -0.62 && u < -0.2 && v > -0.75 && v < -0.3) si += 2;
if (n === 0 && M.abs(u * 0.7 + v - 0.1) < 0.12 && u > -0.3) si = 2;
c = mi(SEA[_cl(si, 0, 11)], GL, 0.35);
}
d[i] = mi(c, SEA[4], q40(fogOf(Z) * 0.8));
R.kind[i] = 10;
}
});
return { d, kind: R.kind, dep: R.dep, rad: R.rad, aux: R.aux, S, SF, fogOf };
}
function amph(L, x, y, s, ang) {
const TE = kraken_P.TERRA, B = kraken_P.BARN, len = 25 * s, ease = k => k * k * (3 - 2 * k);
const prof = u => u < 0.05 ? 2.4 : u < 0.2 ? 1.5 : u < 0.34 ? 1.5 + M.sqrt((u - 0.2) / 0.14) * 3.8 : u < 0.58 ? 5.3 - (u - 0.34) * 1.2 : u < 0.9 ? 5 - ease((u - 0.58) / 0.32) * 3.9 : u < 0.96 ? 1.3 : 0.9;
const ax = M.sin(ang), ay = -M.cos(ang), qx = M.cos(ang), qy = M.sin(ang), R = 5.6 * s;
const x0 = M.floor(M.min(x, x + ax * len) - R - 2), x1 = M.ceil(M.max(x, x + ax * len) + R + 2), y0 = M.floor(M.min(y, y + ay * len) - R - 2), y1 = M.ceil(M.max(y, y + ay * len) + R + 2);
for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
const rx = px + 0.5 - x, ry = py + 0.5 - y, along = rx * ax + ry * ay, across = rx * qx + ry * qy, u = 1 - along / len;
if (u < 0 || u > 1) continue;
const r = prof(u) * s, q = across / (r + 0.5); if (M.abs(q) > 1) continue;
const nz = M.sqrt(1 - q * q);
let v = kraken_shadeN(qx * q * 0.9 + ax * 0.1, qy * q * 0.9 - 0.15, nz, 3.3, 3.6) - (_vn(px * 0.5, py * 0.5, 4) < 0.3 ? 1 : 0);
if (u < 0.05 && M.abs(q) < 0.5) v = 0;
if (M.abs(u - 0.05) < 0.02) v -= 1;
let c = TE[_cl(M.round(v), 0, 6)];
if (_vn(px * 0.35 + 7, py * 0.35, 9) > 0.72) c = kraken_mx(c, B[3], 0.45);
L.p(px, py, kraken_rimmed(c, q * qx, 0.35));
}
for (const sd of [-1, 1]) {
const pts = [[0.1, 2.4], [0.13, 3.6], [0.17, 4.3], [0.21, 4.6], [0.25, 4.6], [0.29, 4.4], [0.33, 4.2]];
pts.forEach(([u, r], k) => { const al = (1 - u) * len, ac = sd * (r * s + 0.6); L.p(x + ax * al + qx * ac, y + ay * al + qy * ac, TE[k < 3 ? 4 : 3]); if (s > 1.3) L.p(x + ax * al + qx * (ac + sd), y + ay * al + qy * (ac + sd), TE[2]); });
}
}
function chest(L, x, y, w, h) {
const WD = kraken_P.WOOD, IR = kraken_P.IRON, BR = kraken_P.BRASS, bands = [M.round(w * 0.14), M.round(w * 0.86) - 2];
const dp = M.max(3, M.round(h * 0.32)), dw = M.max(2, M.round(dp * 0.9)), top = y - h, bh = M.max(3, M.round(h / 3));
const lh = M.round(h * 0.85);
for (let j = 0; j < lh; j++) for (let i = 0; i < w; i++) {
const sag = M.round((i / w) * (i / w) * 3), xx = x + dw + i + M.round(j * 0.15), yy = top - dp - j + sag;
let c = WD[j === lh - 1 ? 7 : j === lh - 2 ? 3 : j > lh * 0.6 ? 5 : 4];
if (j < 2) c = WD[2];
if ((j % M.max(3, M.round(lh / 3))) === 0 && j > 0 && j < lh - 2) c = WD[2];
if (i === 0) c = WD[6]; if (i === w - 1) c = WD[1]; if (i === w - 2) c = WD[3];
if (i >= bands[0] && i <= bands[0] + 1) c = IR[j === lh - 1 ? 5 : 2];
if (i >= bands[1] && i <= bands[1] + 1) c = IR[j === lh - 1 ? 5 : 2];
if (_vn(i * 0.5, j * 0.5, 61) < 0.25) c = WD[2];
L.p(xx, yy, c);
}
for (let i = 0; i < dw; i++) for (let j = 0; j < h; j++) {
const xx = x + w + i, yy = y - j - M.round(i * dp / dw);
let c = WD[j === h - 1 ? 4 : 2]; if (i === dw - 1) c = WD[1];
if (j > 0 && j % bh === 0) c = WD[1];
L.p(xx, yy, c);
}
for (let j = 1; j <= dp; j++) for (let i = 0; i < w; i++) {
const xx = x + i + M.round(j * dw / dp), yy = top - j;
let c = (j === dp || i === 0 || i === w - 1) ? WD[5] : '#040607';
if (j === dp - 1 && i > 0 && i < w - 1 && _h(i * 3) < 0.6) c = BR[_h(i * 7) < 0.4 ? 3 : 2];
if (j === dp - 2 && i > 2 && i < w - 3 && _h(i * 5 + 1) < 0.3) c = BR[1];
if ((i === bands[0] || i === bands[1]) && j === dp) c = IR[5];
L.p(xx, yy, c);
}
for (let i = 0; i < w; i++) L.p(x + i, top, WD[7]);
for (let j = 1; j < h; j++) for (let i = 0; i < w; i++) {
const brd = M.floor(j / bh), lj = j % bh;
let c = WD[lj === 0 ? 2 : lj === 1 ? 6 : 5 - (brd > 1 ? 1 : 0)];
if (i === 0) c = WD[lj === 0 ? 3 : 7]; if (i === w - 1) c = WD[2];
if (_vn(i * 0.35, j * 0.6 + brd * 5, 17) < 0.26) c = WD[3];
if (brd === 1 && i > w * 0.62 && i < w * 0.8 && lj > 0) c = lj === 1 ? WD[1] : '#050708';
const b0 = i >= bands[0] && i <= bands[0] + 1, b1 = i >= bands[1] && i <= bands[1] + 1;
if (b0 || b1) c = IR[(i === bands[0] || i === bands[1]) ? 4 : 2];
if ((b0 || b1) && j % 4 === 2) c = IR[6];
if (M.abs(i - w / 2 + 0.5) < 2.5 && j < 6) c = j === 0 ? IR[5] : IR[j === 5 ? 1 : 4];
if (M.abs(i - w / 2 + 0.5) < 0.6 && j > 1 && j < 4) c = '#050405';
L.p(x + i, y - h + j, c);
}
kraken_barnacle(L, x + 3, y - 2, 2); kraken_barnacle(L, x + w - 6, y - 3, 1); kraken_barnacle(L, x + w + 1, y - 4, 2);
return { mouth: [x + M.round(dw * 0.4) + 2, top - dp + 1, w - 4] };
}
function tile(L, x, y, ch) {
const T = kraken_P.TILE, I = kraken_P.INK;
for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) {
const yy = y + j - M.round(i * 0.22);
let c = j < 8 ? T[0] : T[1];
if (i === 0 && j < 8) c = '#efe6cc';
if (i === 8 && j < 8) c = T[1];
if (j === 7 && i < 8) c = '#c8bc9c';
if (j >= 8) c = T[2];
if (_h2(x + i + 40, yy) < 0.12 && j < 7) c = '#cabe9e';
L.p(x + i, yy, c);
}
const gl = GLYPH[ch]; if (gl) gl.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') L.p(x + 3 + i, y + 1 + j - M.round((3 + i) * 0.22), I); }));
}
const GEMS = { blue: ['#58c6e2', '#2a82ad'], ruby: ['#d9566e', '#8e2a40'] };
function gem(L, x, y, k, big) {
const [a, b] = GEMS[k], lt = mix(a, '#ffffff', 0.5);
if (big) { L.p(x + 1, y, lt).p(x, y + 1, lt).p(x + 1, y + 1, '#ffffff').p(x + 2, y + 1, a).p(x, y + 2, a).p(x + 1, y + 2, a).p(x + 2, y + 2, b).p(x + 1, y + 3, b); return; }
L.p(x, y, lt).p(x + 1, y, a).p(x, y + 1, a).p(x + 1, y + 1, b);
}
function plank(L, x0, y0, x1, y1, wd) {
const WD = kraken_P.WOOD, n = M.max(M.abs(x1 - x0), M.abs(y1 - y0));
for (let k = 0; k <= n; k++) {
const x = M.round(x0 + (x1 - x0) * k / n), y = M.round(y0 + (y1 - y0) * k / n);
for (let j = 0; j < wd; j++) L.p(x, y + j, WD[j === 0 ? 6 : j === wd - 1 ? 2 : (_h(k * 3 + j) < 0.2 ? 3 : 4)]);
if (k === n) for (let j = 0; j < wd; j++) L.p(x + 1, y + j, WD[j === 0 ? 3 : 1]);
}
}
function stones(L, list) {
const B = kraken_P.BARN, SA = kraken_P.SAND;
for (const [cx, cy, rx, ry, sd] of list) for (let y = M.floor(cy - ry); y <= cy + ry; y++) for (let x = M.floor(cx - rx); x <= cx + rx; x++) {
const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, r = u * u + v * v + (_vn(x * 0.4, y * 0.4, sd) - 0.5) * 0.3;
if (r > 1) continue;
const nz = M.sqrt(M.max(0, 1 - u * u - v * v));
let k = kraken_shadeN(u, v, nz, 2, 3.4);
if (_vn(x * 0.5 + sd, y * 0.5, 77) > 0.68) k -= 0.8;
if (r > 0.82 && v > 0) k -= 0.7;
let c = mix(mix(B[_cl(M.round(k), 0, 5)], '#1c2a22', 0.3), '#081210', 0.42);
if (_h2(x + sd, y) < 0.05) c = mix(B[3], '#081210', 0.5);
if (_vn(x * 0.7, y * 0.7, sd + 5) > 0.74 && v < 0) c = mix(kraken_P.WEED[3], '#081210', 0.4);     // weed on their tops
L.p(x, y, c);
}
}
function lantern(L, x, y, s, sw) {
const IR = kraken_P.IRON, len = M.round(14 * s), bx = x + sw, by = y + len;
for (let k = 0; k <= len; k++) { const xx = M.round(x + sw * k / len); L.p(xx, y + k, k % 2 ? IR[2] : IR[4]); }
const hw = M.max(3, M.round(4 * s)), hh = M.max(8, M.round(11 * s));
L.p(bx, by, IR[4]).p(bx - 1, by + 1, IR[3]).p(bx + 1, by + 1, IR[2]);
for (let j = 0; j < 3; j++) for (let i = -hw + 2 - j; i <= hw - 2 + j; i++) L.p(bx + i, by + 2 + j, IR[j === 0 ? 5 : i < 0 ? 4 : 2]);
for (let j = 0; j < hh; j++) for (let i = -hw; i <= hw; i++) {
let c = j < hh * 0.5 ? (i < 0 ? '#3d5c4a' : '#2a4438') : (i < 0 ? '#2e4a3c' : '#1c302a');
if (_vn(i * 0.6, j * 0.5, 71) < 0.3) c = '#23392f';
if (M.abs(i) === hw || i === 0) c = IR[i < 0 ? 3 : 2];
if (j === 0 || j === hh - 1) c = IR[3];
if (i === -hw + 1 && j > 1 && j < hh * 0.45) c = '#58806a';
if (i === hw - 1 && j > 2 && j < hh - 2) c = mix(c, kraken_P.RIM[2], 0.3);
L.p(bx + i, by + 5 + j, c);
}
for (let i = -hw + 1; i <= hw - 1; i++) L.p(bx + i, by + 5 + hh, IR[i < 0 ? 3 : 1]);
L.p(bx, by + 6 + hh, IR[2]);
}
function menuStatic(W, H) {
const P = kraken_P, g = geo(W, H), R = hold(g), N = W * H;
const { d, kind, dep, fogOf } = R, SA = pal('SAND');
const shrink = _cl(g.A / 0.9, 0.55, 1);
const put = (Z, bx, fn, sink) => {
const L = box(M.round(bx[0]), M.round(bx[1]), M.round(bx[2]), M.round(bx[3])); fn(L);
const clip = () => { if (sink) L.each((x, y, c, j) => { if (y > sink(x)) L.S.d[j] = null; }); };
clip(); L.S.outlineSel(0.75); clip();
const fc = int(kraken_mx(P.SEA[4], P.SEA[2], _cl((Z - 1.4) / 5, 0, 1))), fg = q40(M.min(0.9, fogOf(Z) + 0.08));
const low = new Int32Array(W).fill(-1);
L.each((x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; if (dep[i] <= Z - 0.08) return; d[i] = mi(int(c), fc, fg); dep[i] = Z; kind[i] = 11; low[x] = M.max(low[x], y); });
if (sink) for (let x = 0; x < W; x++) if (low[x] >= 0 && low[x] + 1 < H) {
const i = (low[x] + 1) * W + x; if (kind[i] === 5) d[i] = mi(d[i], SA[7], 0.3);
if (low[x] + 2 < H && kind[i + W] === 5 && _h(x) < 0.5) d[i + W] = mi(d[i + W], SA[6], 0.15);
}
};
const at = (Xn, Z) => { const [x] = scr(g, Xn, 0, Z); return [M.round(x), M.round(g.vy + g.f * siltY(g, Xn * g.A) / Z)]; };
const u = Z => g.f / Z / 240 * shrink;       // 1 = the shop's scale at the near frame on a desktop
const line = (x0, y0, x1, y1) => x => y0 + (y1 - y0) * _cl((x - x0) / M.max(1, x1 - x0), 0, 1);
const bub = [];
{ const Z = 1.1, [x, y] = at(-0.93, Z), s = u(Z) * 1.4, w = M.round(36 * s), hh = M.round(17 * s);
let mouth;
const sk = line(x, y - M.round(2 * s), x + w, y + M.round(1 * s));
put(Z, [x - 3, y - hh * 2.4, w * 1.4, hh * 2.8], L => { mouth = chest(L, x, y + M.round(3 * s), w, hh).mouth; }, sk);
put(Z - 0.01, [x - 4, y - hh * 2, w + 16, hh * 2.4], L => {
gem(L, mouth[0] + 2, mouth[1] - 1, 'blue', true); gem(L, mouth[0] + 8, mouth[1], 'ruby', false); gem(L, mouth[0] + mouth[2] - 9, mouth[1], 'blue', false);
gem(L, x + w + 4, y - 2, 'ruby', false);
});
put(Z - 0.02, [x + w + 4, y - 12, 18, 20], L => tile(L, x + w + 8, y - 6, 'K'), line(x + w + 6, y - 1, x + w + 18, y - 3));
bub.push([x + w + 13, y - 2, 4300, 2, 1, Z]);
}
{ const Z = 1.16, [x, y] = at(0.84, Z), s = u(Z) * 1.6; put(Z, [x - 14 * s, y - 30 * s, 30 * s, 40 * s], L => amph(L, x, y + M.round(6 * s), s, 0.2), line(x - 12 * s, y - 1, x + 12 * s, y + 1)); bub.push([x + M.round(5 * s), y - M.round(20 * s), 2600, 3, 2, Z]); }
{ const Z = 1.55, [x, y] = at(0.88, Z), s = u(Z) * 1.5; put(Z, [x - 20 * s, y - 14 * s, 50 * s, 22 * s], L => amph(L, x + M.round(14 * s), y - M.round(1 * s), s, -1.5), line(x - 30, y + 1, x + 30, y)); }
{ const Z = 0.97, s = u(Z) / u(1.1), yb = g.vy + g.f * siltY(g, g.A) / Z, xl = scr(g, -0.86, 0, Z)[0], xr = scr(g, 0.86, 0, Z)[0];
const L1 = [[xl + 2 * s, yb + 12 * s, 15 * s, 12 * s, 3], [xl + 24 * s, yb + 21 * s, 10 * s, 8 * s, 5], [xl - 14 * s, yb + 22 * s, 13 * s, 10 * s, 7], [xl + 40 * s, yb + 29 * s, 7 * s, 5 * s, 9]];
const L2 = [[xr - 4 * s, yb + 14 * s, 16 * s, 12 * s, 11], [xr - 28 * s, yb + 24 * s, 10 * s, 8 * s, 13], [xr + 16 * s, yb + 25 * s, 13 * s, 10 * s, 15], [xr - 46 * s, yb + 30 * s, 6 * s, 4 * s, 17]];
for (const Ls of [L1, L2]) { const sk = x => Ls.reduce((m, q) => M.max(m, q[1] + q[3] * 0.35), 0); put(Z, [Ls[0][0] - 70 * s, yb - 4 * s, 140 * s, 60 * s], L => stones(L, Ls), x => { let m = 1e9; for (const q of Ls) if (M.abs(x - q[0]) < q[2]) m = M.min(m, q[1] + q[3] * 0.45 + M.sin(x * 0.7) * 0.8); return m; }); }
}
const rr = rnd(91), fw = M.max(30, M.round(W * 0.09));
for (const bx0 of [0, W - fw]) {
const LB = box(bx0, M.floor(g.vy), fw, H - M.floor(g.vy));
for (let n = 0; n < 12; n++) {
const x = bx0 + M.floor(rr() * fw), y = M.floor(g.vy + rr() * (H - g.vy)), i = y * W + x;
if (kind[i] !== 4 || R.aux[i] !== 0) continue;
for (let m = 0; m < 3 + M.floor(rr() * 4); m++) kraken_barnacle(LB, x + M.floor(rr() * 7) - 3, y + M.floor(rr() * 6), rr() < 0.4 ? 2 : 1);
}
LB.each((x, y, c) => { if (x < 0 || x >= W || y >= H) return; const i = y * W + x; if (kind[i] === 4 && R.aux[i] === 0) d[i] = mi(int(c), 0x0c1a1c, 0.55); });
}
const lz = 1.12, [lx, ly] = scr(g, 0.8, g.C * (1 - g.D), lz);
return { g, d, kind, dep, S: R.S, SF: R.SF, fogOf, bub, lan: [M.round(lx), M.round(M.max(ly, -2)), lz, u(lz) * 1.6] };
}
function weedPx(st, ph) {
const P = kraken_P, WE = P.WEED, g = st.g, W = g.W, H = g.H, out = [], p = ph / NPH * M.PI * 2;
for (const [Xn, Z, len, dir, sd] of st.weed) {
const [x0, yy] = scr(g, Xn, dir > 0 ? g.C * (1 - g.D) : 0, Z), y0 = dir > 0 ? yy : g.vy + g.f * siltY(g, Xn * g.A) / Z;
const sc = 1.2 / Z, L = M.round(len * sc), fc = kraken_mx(P.SEA[4], P.SEA[2], _cl((Z - 1.4) / 5, 0, 1)), fg = st.fogOf(Z);
for (let j = 0; j < L; j++) {
const fr = j / L, y = M.round(y0 + dir * j);
const sway = M.sin(p + sd * 1.7 + j * 0.12) * fr * fr * (dir > 0 ? 2.2 : 3.2) * sc + M.sin(sd * 3.1) * fr * 3 * sc;
const x = M.round(x0 + sway), wd = M.max(1, M.round((dir > 0 ? (fr < 0.8 ? 2 : 1) : (fr < 0.15 ? 2 : fr < 0.9 ? 3 : 1)) * M.min(1.4, sc)));
for (let k = 0; k < wd; k++) {
const xx = x + k - (wd > 2 ? 1 : 0); if (xx < 0 || xx >= W || y < 0 || y >= H) continue;
const i = y * W + xx; if (st.dep[i] < Z - 0.06) continue;
const c = WE[_cl(1 + (k === 0 ? 1 : 0) + (dir < 0 && fr > 0.5 ? 1 : 0) + ((j + sd) % 5 === 0 ? 1 : 0), 0, 8)];
out.push(i, kraken_mx(c, fc, M.min(0.9, fg + 0.22)));
}
if (dir < 0 && j % 4 === 2 && fr > 0.2) { const xx = x + ((j >> 2) & 1 ? 2 : -2); if (xx >= 0 && xx < W && y >= 0 && y < H && st.dep[y * W + xx] >= Z - 0.06) out.push(y * W + xx, kraken_mx(WE[4], fc, M.min(0.9, fg + 0.3))); }
}
}
const [lx, ly, lz, ls] = st.lan, L = box(lx - 12 * ls - 4, ly - 2, 24 * ls + 8, 40 * ls + 6);
lantern(L, lx, ly, ls, M.round(M.sin(p) * 1.4));
L.S.outlineSel(0.75);
const fc = kraken_mx(P.SEA[4], P.SEA[2], _cl((lz - 1.4) / 5, 0, 1)), fg = M.min(0.9, st.fogOf(lz) + 0.05);
L.each((x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; if (st.dep[i] > lz - 0.05) out.push(i, kraken_mx(c, fc, fg)); });
return out;
}
function menuPrep(st) {
const g = st.g, W = g.W, H = g.H, N = W * H;
st.weed = [[-0.93, 1.0, 34, 1, 14], [0.94, 1.0, 30, 1, 15], [-0.86, 1.36, 26, 1, 0], [-0.7, 1.72, 18, 1, 1], [-0.4, 2.08, 14, 1, 2], [0.4, 1.36, 20, 1, 3], [0.84, 1.72, 30, 1, 4], [0.3, 2.44, 12, 1, 5],
[-0.97, 1.22, 30, -1, 6], [-0.7, 1.2, 22, -1, 7], [-0.56, 1.06, 30, -1, 8], [0.96, 1.3, 26, -1, 9], [0.66, 1.06, 40, -1, 10], [0.78, 1.5, 24, -1, 11], [-0.5, 2.3, 18, -1, 12], [0.46, 2.6, 16, -1, 13]];
const U = new Uint8Array(N);
for (const [x0, y0, w, , , yEnd] of st.S) for (let y = M.max(0, M.ceil(y0)); y < M.min(H, yEnd + 6); y++) {
const dy = y - y0, c = x0 + SLOPE * dy, hw = w * (1 + dy / (H * 0.7)) * 1.08;
for (let x = M.max(0, M.floor(c - 1.3 * hw - 1)); x <= M.min(W - 1, M.ceil(c + 1.3 * hw)); x++) U[y * W + x] = 1;
}
st.pools = st.S.map(([x0, y0, w, s, z, yEnd]) => [x0 + SLOPE * (yEnd - y0), yEnd, w * (1 + (yEnd - y0) / (H * 0.7)) * 0.95, s, z]);
for (const [px, py, r] of st.pools) for (let y = M.floor(py - r * 0.5); y <= py + r * 0.5; y++) for (let x = M.floor(px - r * 1.5); x <= px + r * 1.5; x++) if (x >= 0 && y >= 0 && x < W && y < H) U[y * W + x] = 1;
st.weedPh = [weedPx(st, 0)];                 // the other phases are built on the first frame
const idx = []; for (let i = 0; i < N; i++) if (U[i]) idx.push(i);
st.U = Int32Array.from(idx);
st.at = new Int32Array(N).fill(-1); st.pool = new Float32Array(st.U.length);
for (let n = 0; n < st.U.length; n++) {
const i = st.U[n], x = i % W, y = (i - x) / W; st.at[i] = n;
if (st.kind[i] !== 5) continue;
let l = 0;
for (const [px, py, r, s] of st.pools) { const a = (x + 0.5 - px) / (r * 1.5), b = (y + 0.5 - py) / (r * 0.5), e = M.sqrt(a * a + b * b); if (e < 1) l += (1 - e) * s; }
st.pool[n] = l;
}
}
function menuPhase(st, ph) {
const P = kraken_P, g = st.g, W = g.W, H = g.H, U = st.U, p = ph / NPH * M.PI * 2, cau = kraken_caustic;
const A = field(st.S, W, H, ph), col = new Array(U.length), SH = int(P.SHAFT), CA = pal('CAUS');
for (let n = 0; n < U.length; n++) {
const i = U[n], K = st.kind[i], Z = st.dep[i];
let c = st.d[i];
const l = st.pool[n];
if (l > 0.1) {
const x = i % W, y = (i - x) / W, q = cau(x * 0.7, y * 1.6, p);
if (q < 0.09 && l > 0.15) c = mi(c, CA[l > 0.6 ? 2 : 1], M.round(M.min(0.55, l * 0.7) * 20) / 20);
else if (q < 0.17) c = mi(c, CA[0], M.round(M.min(0.3, l * 0.4) * 20) / 20);
}
let a = A[i];
if (Z < 1.03) a = 0;                       // the nearest frame is in front of the light
if (K === 11) a *= 0.5;
if (a > 0.03) { const k = M.round(M.min(0.42, a * 0.32) * 25) / 25; if (k >= 0.04) c = mi(c, SH, k); }
col[n] = hex(c);
}
return col;
}
function menu(W, H) {
const st = menuStatic(W, H), N = W * H;
menuPrep(st);
const phases = [menuPhase(st, 0)];
const base = Layer(W, H);
for (let i = 0; i < N; i++) base.d[i] = hex(st.d[i]);
for (let n = 0; n < st.U.length; n++) base.d[st.U[n]] = phases[0][n];
const w0 = st.weedPh[0]; for (let j = 0; j < w0.length; j += 2) base.d[w0[j]] = w0[j + 1];
st.hd = base.d.slice();
let bare = null;          // the cells the weed ever covers outside the shafts, with their colour when it's gone
const sea = []; for (let i = 0; i < N; i++) if (st.kind[i] === 6) sea.push(i);
st.sea = Int32Array.from(sea);
const fx = t => {
const T = ((t % 1e9) + 1e9) % 1e9, ph = M.floor((T % SHIM) / SHIM * NPH);
if (phases.length < NPH) {
for (let k = 1; k < NPH; k++) { phases[k] = menuPhase(st, k); st.weedPh[k] = weedPx(st, k); }
const seen = new Uint8Array(N); bare = [];
for (const w of st.weedPh) for (let j = 0; j < w.length; j += 2) { const i = w[j]; if (!seen[i] && st.at[i] < 0) { seen[i] = 1; bare.push(i, hex(st.d[i])); } }
}
const L = Layer(W, H), d = L.d, col = phases[ph], U = st.U, wp = st.weedPh[ph];
for (let n = 0; n < U.length; n++) d[U[n]] = col[n];
for (let j = 0; j < bare.length; j += 2) d[bare[j]] = bare[j + 1];
for (let j = 0; j < wp.length; j += 2) d[wp[j]] = wp[j + 1];
arm(st, d, T);
fish(st, d, T);
motes(st, d, T);
bubbles(st, d, T);
return L;
};
return { base, fx };
}
function bubbles(st, d, T) {
const g = st.g, W = g.W, H = g.H;
const put = (x, y, c, k, Z) => { x = M.round(x); y = M.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; if (st.dep[i] < Z - 0.1) return; d[i] = k >= 1 ? c : kraken_mxf(d[i] || st.hd[i], c, k); };
st.bub.forEach(([sx, sy, per, n, big, Z], si) => {
const life = 70 / Z;
for (let b = 0; b < n; b++) {
const t0 = (T + si * 977 + b * per / n) % per, rise = t0 / 1000 * (12 + (b % 3) * 2.5) / Z;
if (rise > life) continue;
const y = sy - rise, x = sx + M.sin(t0 / 260 + b * 2 + si) * (0.6 + rise * 0.04) + (b % 2 ? 1 : -1) * rise * 0.05;
const sz = (b === 0 && big > 1) ? 3 : (b % 3 === 1 ? 2 : 1), fade = rise > life - 8 ? 0.5 : 1;
if (sz === 1) put(x, y, '#9cd8cc', 0.7 * fade, Z);
else if (sz === 2) { put(x, y, '#c8f2e8', 0.85 * fade, Z); put(x + 1, y, '#6aa8a0', 0.6 * fade, Z); put(x, y + 1, '#6aa8a0', 0.6 * fade, Z); put(x + 1, y + 1, '#3e7874', 0.4 * fade, Z); }
else { for (const [dx, dy] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) put(x + dx, y + dy, '#8ccac0', 0.65 * fade, Z); put(x, y, '#e4fff6', 0.9 * fade, Z); }
}
});
}
function motes(st, d, T) {
const g = st.g, W = g.W, H = g.H, n = M.round(W * H / 2400);
for (let i = 0; i < n; i++) {
const per = 9000 + (i * 1373) % 6000, ph = ((T + i * 2311) % per) / per;
const x0 = _h(i * 7 + 1) * W, y0 = _h(i * 13 + 2) * H;
const x = M.round(x0 + M.sin(ph * 6.28 + i) * 4 + ph * 6), y = M.round(y0 + ph * 10 - 5);
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const k = y * W + x, l = st.SF[k];
if (l < 0.3 || st.dep[k] < 1.03) continue;
d[k] = kraken_mxf(d[k] || st.hd[k], '#dcfff0', M.min(0.6, l * 0.5) * (ph < 0.1 ? ph * 10 : ph > 0.9 ? (1 - ph) * 10 : 1));
}
}
function fish(st, d, T) {
const g = st.g, W = g.W, H = g.H, per = 23000, run = 15000, m = (T + 6000) % per;
if (m > run) return;
const Z = 2.1, k = m / run;
const cx0 = W + 30 - k * (W + 60), cy0 = g.vy + g.f / Z * 0.06 + M.sin(k * 5) * 6;
const fc = st.fogOf(Z), body = kraken_mx('#2a3c3a', kraken_P.SEA[3], fc * 0.6), belly = kraken_mx('#6e8c84', kraken_P.SEA[4], fc * 0.6);
for (let f = 0; f < 9; f++) {
const ox = (_h(f * 5 + 1) - 0.5) * 34 + f * 2, oy = (_h(f * 5 + 2) - 0.5) * 16;
const x = M.round(cx0 + ox + M.sin(T / 700 + f) * 1.5), y = M.round(cy0 + oy + M.sin(T / 900 + f * 2) * 1.2);
const pix = [[0, 0, body], [1, 0, body], [2, 0, body], [3, -1, body], [3, 1, body], [1, 1, belly], [0, -1, body]];
for (const [dx, dy, c] of pix) {
const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
const i = yy * W + xx; if (st.dep[i] < Z) continue;
d[i] = c;
}
}
}
function arm(st, d, T) {
const g = st.g, W = g.W, per = 31000, run = 7600, m = (T + 14000) % per;
if (m > run || !st.sea.length) return;
const k = m / run, SEA = kraken_P.SEA;
if (!st.seaBox) { let x0 = W, x1 = 0, y0 = g.H, y1 = 0; for (const i of st.sea) { const x = i % W, y = (i - x) / W; x0 = M.min(x0, x); x1 = M.max(x1, x); y0 = M.min(y0, y); y1 = M.max(y1, y); } st.seaBox = [x0, x1, y0, y1]; }
const [x0, x1, y0, y1] = st.seaBox, bw = x1 - x0 + 1, bh = y1 - y0 + 1, ease = k * k * (3 - 2 * k);
const pts = [];
for (let s = 0; s <= 1.0001; s += 0.025) {
const curl = s > 0.7 ? (s - 0.7) / 0.3 : 0;
let px = x0 + bw * (-0.75 + ease * 1.5 + M.min(s, 0.7) * 0.85 + 0.1 * M.sin(s * 4 + k * 5)), py = y0 + bh * (1.35 - ease * 0.6 - M.min(s, 0.7) * 1.05);
if (curl > 0) { const a = -1.05 + curl * (2.6 + M.sin(k * 5) * 0.4), rr2 = bw * 0.2 * (1 - curl * 0.45); px += M.cos(a) * rr2 - M.cos(-1.05) * rr2; py += M.sin(a) * rr2 - M.sin(-1.05) * rr2; }
pts.push([px, py, M.max(1.1, bw * (0.2 * (1 - s) + 0.022))]);
}
for (let n = 0; n < pts.length; n++) {
const [px, py, r] = pts[n], nx = n + 1 < pts.length ? pts[n + 1] : pts[n - 1], tx = (nx[0] - px) * (n + 1 < pts.length ? 1 : -1), ty = (nx[1] - py) * (n + 1 < pts.length ? 1 : -1), tl = M.hypot(tx, ty) || 1;
const ox = -ty / tl, oy = tx / tl;                 // the normal: + is the arm's upper side
for (let y = M.floor(py - r); y <= py + r; y++) for (let x = M.floor(px - r); x <= px + r; x++) {
if (x < x0 || x > x1 || y < y0 || y > y1) continue;
const ax = x + 0.5 - px, ay = y + 0.5 - py; if (ax * ax + ay * ay > r * r) continue;
const i = y * W + x; if (st.kind[i] !== 6) continue;
const off = (ax * ox + ay * oy) / r;
let c = SEA[1];
if (off < -0.6) c = SEA[3];                                           // the upper side, lit from above
else if (off > 0.5) c = SEA[0];                                       // the underside, in its own shadow
if (n % 2 === 0 && n < pts.length - 3 && M.abs(off - 0.4) < 0.17 && M.abs((ax * ty - ay * tx) / tl) < M.max(0.8, r * 0.18)) c = SEA[6];   // a sucker
d[i] = c;
}
}
}
function gameStatic(W, H) {
const N = W * H, SEA = pal('SEA'), WD = pal('WOOD'), SA = pal('SAND'), BA = pal('BARN'), WE = pal('WEED'), PG = pal('PAGE'), k = M.min(H / 270, W / 300);
const d = new Int32Array(N), wat = new Int32Array(N), plane = new Uint8Array(N);
const by = vv => H - vv * k;                  // units up from the bottom -> screen row
const bay = [0, 0.5, 0.75, 0.25];
const rays = [[0.03, 7, 0.9], [0.12, 12, 0.7], [0.2, 4, 0.6], [0.5, 9, 0.35], [0.74, 6, 0.45], [0.86, 10, 0.5]];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const t = y / H, gx = (x / W - 0.08) * 1.1, gy = t * 1.5, gl = M.max(0, 1 - M.sqrt(gx * gx + gy * gy));
const v = 5.2 - t * 5.4 + gl * 0.9;
const q = v + (bay[(x & 1) + ((y & 1) << 1)] - 0.375) * 0.22, si = _cl(M.floor(q), 0, 8);
let c = SEA[si], ra = 0;
for (const [r0, w, st] of rays) { const cc = r0 * W + SLOPE * y, u2 = M.abs(x - cc) / (w * k * (1 + t)); if (u2 < 1) ra += (1 - u2 * u2) * st; }
ra *= M.max(0, 1 - t * 1.3);
if (ra > 0.04) c = mi(c, SEA[8], M.round(M.min(0.22, ra * 0.16) * 50) / 50);
wat[y * W + x] = d[y * W + x] = c;
}
const put = (x, y, c, pl, hz) => { x = M.round(x); y = M.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; if (plane[i] > pl) return; d[i] = mi(c, wat[i], q40(hz)); plane[i] = pl; };
for (let x = 0; x < W; x++) {
const u = x / W, edge = M.max(0, M.abs(u - 0.5) - 0.1) / 0.4;
const top = (6 + edge * 70 + M.sin(x * 0.05 / k) * 5 + M.sin(x * 0.13 / k + 2) * 2) * k;
for (let y = M.max(0, M.floor(H - top)); y < H; y++) { const i = y * W + x; d[i] = mi(wat[i], SEA[y < H - top + 1 ? 4 : 3], y < H - top + 1 ? 0.45 : 0.4); plane[i] = 1; }
}
const ledge = (x, side) => { const u = side < 0 ? x / k : (W - x) / k; return u < 150 ? 48 - u * 0.06 + M.sin(u * 0.2) * 1.5 : u < 215 ? 39 - (u - 150) * 0.6 : 0; };
for (let x = 0; x < W; x++) for (const side of [-1, 1]) {
const top = by(ledge(x, side));
for (let y = M.max(0, M.floor(top)); y < H; y++) {
const dy = y - top, n = _vn(x * 0.12 / k, y * 0.2 / k, side > 0 ? 81 : 83);
let c = SA[_cl(M.round(2.2 - dy / (10 * k) + (n - 0.5) * 1.4), 0, 4)];
if (dy < 1) c = SA[4]; else if (dy < 2) c = SA[3];
put(x, y, c, 2, 0.3 + M.min(0.4, dy / (50 * k)));
}
}
const sheer = u => u < 30 ? 200 - u * 0.2 : u < 38 ? 194 - (u - 30) * 2.6 : 173 - (u - 38) * 0.66 - M.max(0, u - 70) * 0.12;
const keel = u => u < 44 ? 50 + 52 * M.pow(1 - u / 44, 1.6) : 46;          // the hull's underside: the stern overhangs
const HZ = 0.3;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const u = x / k, vv = (H - y) / k;
if (u > 112) continue;
const top = sheer(u), bot = M.max(keel(u), ledge(x, -1) - 4);
if (vv < bot || vv > top) continue;
const span = top - bot, sp = (top - vv) / M.max(8, span), ns = M.max(4, M.round(span / 6.5));
const st = M.floor(sp * ns), ly = (sp * ns) % 1, endU = 104 - _h(st * 7 + 3) * 22 - (st < 2 ? 8 : 0);
if (u > endU) continue;
const butt = ((u + st * 37) % 71) < 0.9 && st % 2 === 0;
let c = ly < 0.14 || butt ? WD[1] : ly < 0.3 ? WD[3] : WD[2];
if (_vn(u * 0.07, vv * 0.07, 91) > 0.7 && ly >= 0.14) c = WD[3];
if (top - vv < 1.2) c = WD[6]; else if (top - vv < 2.4) c = WD[4];          // the lit rail along the top
if (vv - bot < 1.5 && keel(u) > ledge(x, -1)) c = WD[1];                  // the counter's dark underside
if (u > endU - 1.4) c = WD[1];                                              // the broken ends
if (u < 30 && vv > 176 && vv < 187 && u > 5 && (u - 5) % 9 < 5.5) c = (u - 5) % 9 < 1 ? WD[4] : SEA[1];
if (u < 37 && M.abs(vv - 172) < 1) c = WD[5];
for (const gu of [50, 66, 82]) if (u > gu && u < gu + 6 && M.abs(vv - (sheer(gu) - 20)) < 3) c = u < gu + 1 || vv > sheer(gu) - 18 ? WD[1] : SEA[0];
if (u < 1.5) c = WD[1];
put(x, y, c, 3, HZ);
}
for (let vv = ledge(8 * k, -1) - 2; vv < keel(8) + 2; vv += 0.5) for (let j = 0; j < M.round(7 * k); j++) put((5 + j / k) * k, by(vv), WD[j === 0 ? 4 : j > 5 * k ? 1 : 2], 3, HZ + 0.03);
{ const gu = 66, gv = sheer(gu) - 23; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) put((gu + i + j * 0.5) * k, by(gv - j - i * 0.3), WD[i === 0 ? 4 : 2], 3, HZ); }
for (let u = 2; u < 30; u += 4) for (let vv = 200; vv < 206; vv++) put(u * k, by(vv), WD[vv === 205 ? 5 : 2], 3, HZ);
for (let u = 0; u < 31; u += 0.5) put(u * k, by(206), WD[5], 3, HZ);
for (let r = 0; r < 5; r++) {
const u0 = 94 + r * 11, top = 160 - r * 12 - _h(r * 5) * 16;
for (let vv = ledge(u0 * k, -1) - 2; vv < top; vv += 0.5) {
const f2 = (vv - 40) / (160 - 40), uc = u0 - M.pow(M.max(0, f2), 1.7) * 20, w = M.max(2, M.round((4.5 - f2 * 1.5) * k));
for (let j = 0; j < w; j++) put(uc * k + j, by(vv), WD[j === 0 ? 5 : j === w - 1 ? 1 : 2], 3, HZ + 0.04);
}
}
const md = [0.47, 0.88], mb = [56, 170];
for (let t = 0; t <= 300; t += 0.5) {
const u = mb[0] + md[0] * t, vv = mb[1] + md[1] * t, w = M.max(2, M.round((6 - t / 100) * k));
for (let j = 0; j < w; j++) put(u * k + j - w / 2, by(vv), WD[j === 0 ? 6 : j === 1 ? 4 : j === w - 1 ? 1 : 2], 3, HZ + 0.06);
}
const yc = [mb[0] + md[0] * 112, mb[1] + md[1] * 112], ydir = [0.86, -0.5];
for (let t = -64; t <= 26; t += 0.5) {
const droop = t < 0 ? t * t * 0.006 : 0, u = yc[0] + ydir[0] * t, vv = yc[1] + ydir[1] * t - droop;
for (let j = 0; j < M.max(2, M.round(3 * k)); j++) put(u * k, by(vv) + j, WD[j === 0 ? 5 : 2], 3, HZ + 0.06);
}
for (let n = 0; n < 6; n++) {
const t0 = -56 + n * 11, len = 18 + _h(n * 9) * 26, wdt = 3 + _h(n * 3) * 4;
for (let j = 0; j < len; j++) for (let w = 0; w < wdt * (1 - j / len * 0.7); w++) {
const droop = t0 < 0 ? t0 * t0 * 0.006 : 0, u = yc[0] + ydir[0] * (t0 + w) + M.sin(j * 0.2 + n) * 1.5, vv = yc[1] + ydir[1] * (t0 + w) - droop - 2 - j;
if (_h2(M.round(u), M.round(vv)) < 0.12 * (j / len)) continue;
put(u * k, by(vv), PG[w < 1 ? 3 : 2], 3, 0.55);
}
}
for (const [A, B, sg] of [[[yc[0] - 55, yc[1] + 28], [70, 168], 10], [[yc[0] + 22, yc[1] - 11], [100, 140], 22], [[mb[0] + md[0] * 220, mb[1] + md[1] * 220], [24, 196], 26]]) {
for (let t = 0; t <= 1; t += 0.004) { const u = A[0] + (B[0] - A[0]) * t, vv = A[1] + (B[1] - A[1]) * t - M.sin(t * M.PI) * sg; put(u * k, by(vv), WD[1], 3, HZ + 0.1); }
}
const rock = u => {
const b0 = u < 18 ? 188 - u * 0.6 : u < 30 ? 177 - (u - 18) * 2.6 : u < 46 ? 146 - (u - 30) * 0.4 : u < 62 ? 140 - (u - 46) * 2 : u < 92 ? 108 - (u - 62) * 0.5 : 93 - 72 * M.pow((u - 92) / 40, 1.7);
return b0 + (_vn(u * 0.12, 3, 89) - 0.5) * 12 + (_vn(u * 0.45, 5, 93) - 0.5) * 4;
};
for (let x = 0; x < W; x++) {
const u = (W - x) / k; if (u > 132) continue;
const top = rock(u), tl = rock(u + 1 / k), slope = (top - tl) * k;     // > 0: rising toward the edge, faces up and left
for (let y = M.max(0, M.floor(by(top))); y < H; y++) {
const vv = (H - y) / k; if (vv < 26) break;
const ft = top - vv;
let c = BA[1];
const sv = vv + u * 0.12 + M.sin(u * 0.2) * 1.2, sl = sv % 17;          // strata, tilted a little, broken
if (sl < 0.9 && _vn(u * 0.12, M.floor(sv / 17), 95) > 0.5) c = BA[0];
else if (sl > 16 && _vn(u * 0.12, M.floor(sv / 17), 95) > 0.5) c = BA[2];
if (ft < 1.3) c = BA[slope > 0.2 ? 4 : 3];
else if (ft < 2.6 && slope > 0.1) c = BA[2];
if (_h2(x, y) < 0.02) c = BA[2];
put(x, y, mi(c, 0x0a1616, 0.3), 3, 0.36);
}
}
const kelp = [];
const add = (u, side, hgt, near, sd) => kelp.push({ x: side < 0 ? u * k : W - u * k, y: by(side < 0 ? ledge(u * k, -1) - 2 : M.max(ledge(W - u * k, 1), u < 122 ? rock(u) - 5 : 0)), h: hgt * k, near, sd });
add(16, 1, 240, 0, 1); add(34, 1, 216, 0, 2); add(56, 1, 176, 0, 3); add(76, 1, 160, 0, 4); add(100, 1, 132, 0, 5); add(124, 1, 100, 0, 6); add(144, 1, 70, 0, 7);
add(134, -1, 96, 0, 8); add(150, -1, 70, 0, 9);
add(4, 1, 210, 1, 10); add(8, -1, 140, 1, 11);
return { W, H, k, d, wat, plane, kelp, SEA, WE };
}
function kelpPx(st, K, p, out) {
const { W, H, k, WE } = st, sway = M.sin(p + K.sd * 1.3);
const put = (x, y, c) => { x = M.round(x); y = M.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; out.push(i, K.near ? mi(c, 0x040a0a, 0.62) : mi(c, st.wat[i], 0.34)); };
const nr = K.near ? 2 : 3;
for (let r = 0; r < nr; r++) {
const hh = K.h * (1 - r * 0.22) * (0.9 + _h(K.sd * 7 + r) * 0.2), n = M.round(hh), ph = _h(K.sd * 3 + r) * 6, lean = (r - (nr - 1) / 2) * 7 * k;
for (let j = 0; j < n; j++) {
const f = j / n, x = K.x + lean * M.sqrt(f) + M.sin(j * 0.05 / k + ph) * (2 + 5 * f) * k + sway * f * f * (K.near ? 6 : 4) * k, y = K.y - j;
const w = M.max(1, M.round((K.near ? 4 : 2.6) * k * (f < 0.85 ? 1 : (1 - f) / 0.15 + 0.3)));
for (let q = 0; q < w; q++) put(x + q, y, WE[q === 0 ? 5 : q === w - 1 ? 2 : 3]);
if (j > 10 && (j + r * 7) % M.max(9, M.round(22 * k)) === 0) put(x - 1, y, WE[6]);
}
}
}
function game(W, H) {
const st = gameStatic(W, H), N = W * H, NP = 12, PER = 6400;
const phs = [];
for (let ph = 0; ph < NP; ph++) { const out = []; for (const K of st.kelp) kelpPx(st, K, ph / NP * M.PI * 2, out); phs.push(out); }
const U = new Uint8Array(N); for (const o of phs) for (let j = 0; j < o.length; j += 2) U[o[j]] = 1;
const idx = []; for (let i = 0; i < N; i++) if (U[i]) idx.push(i);
const at = new Int32Array(N).fill(-1); idx.forEach((i, n) => { at[i] = n; });
const cols = phs.map(o => { const c = idx.map(i => hex(st.d[i])); for (let j = 0; j < o.length; j += 2) c[at[o[j]]] = hex(o[j + 1]); return c; });
const base = Layer(W, H);
for (let i = 0; i < N; i++) base.d[i] = hex(st.d[i]);
idx.forEach((i, n) => { base.d[i] = cols[0][n]; });
const hd = base.d.slice();
const oct = [0, 1].map(pose => {
const k = st.k * 1.25, L = [];
for (let y = -6; y <= 6; y++) for (let x = -9; x <= 7; x++) { const a = (x + 1) / 8, b = y / (pose ? 5.2 : 4.4); if (a * a + b * b <= 1) L.push([M.round(x * k), M.round(y * k)]); }
for (let a = 0; a < 6; a++) {
const ang = (a - 2.5) * (pose ? 0.2 : 0.06), len = (pose ? 18 : 24) * k;
for (let t = 0; t <= len; t += 0.5) { const x = 6 * k + t * M.cos(ang), y = t * M.sin(ang) + M.sin(t / k * 0.3 + a) * (pose ? 1 : 0.4) * k; L.push([M.round(x), M.round(y)]); if (t < len * 0.4) L.push([M.round(x), M.round(y) + 1]); }
}
return L;
});
const fx = t => {
const T = ((t % 1e9) + 1e9) % 1e9, ph = M.floor((T % PER) / PER * NP);
const Ly = Layer(W, H), dd = Ly.d, col = cols[ph];
for (let n = 0; n < idx.length; n++) dd[idx[n]] = col[n];
const n = M.round(W * H / 1400);
for (let i = 0; i < n; i++) {
const far = _h(i * 3 + 7), per = 26000 + far * 30000, ph2 = ((T + i * 4111) % per) / per;
const x = M.round(_h(i * 7 + 1) * W + M.sin(ph2 * 9 + i) * 3 * st.k), y = M.round((_h(i * 13 + 2) + ph2) * H * 1.1 - H * 0.05) % H;
if (x < 0 || x >= W || y < 0) continue;
const j = y * W + x, a = (0.12 + (1 - far) * 0.22) * (ph2 < 0.08 ? ph2 / 0.08 : ph2 > 0.92 ? (1 - ph2) / 0.08 : 1);
dd[j] = kraken_mxf(dd[j] || hd[j], '#a8d4c8', a);
}
for (let b = 0; b < 3; b++) {
const per = 7000, m = (T + b * 1900) % per, rise = m / 1000 * 9 * st.k;
const x = M.round((70 + b * 9) * st.k + M.sin(m / 300 + b) * 1.2), y = M.round(H - 150 * st.k - rise);
if (y < 0 || x >= W || m > 5200) continue;
const j = y * W + x; dd[j] = kraken_mxf(dd[j] || hd[j], '#9cd8cc', 0.45);
}
const per = 37000, run = 16000, m = (T + 20000) % per;
if (m < run) {
const q = m / run, pose = (M.floor(m / 1100) % 2), x0 = W + 40 * st.k - q * (W + 80 * st.k), y0 = H * 0.2 + M.sin(q * 3) * 8 * st.k - q * 20 * st.k;
for (const [dx, dy] of oct[pose]) {
const x = M.round(x0 + dx), y = M.round(y0 + dy); if (x < 0 || y < 0 || x >= W || y >= H) continue;
const j = y * W + x; dd[j] = hex(mi(st.wat[j], st.SEA[0], 0.32));
}
}
return Ly;
};
return { base, fx };
}
return { menu, game, geo, hold, menuStatic, menuPrep, menuPhase };
})();
function home_kraken(W, H, where) {
return where === 'game' ? home_kraken_lib.game(W, H) : home_kraken_lib.menu(W, H);
}
return { scene: scene_kraken, door: typeof door_kraken === 'function' ? door_kraken : null, kit: typeof kit_kraken === 'function' ? kit_kraken : null, times: typeof kraken_TIMES === 'object' ? kraken_TIMES : null, home: typeof home_kraken === 'function' ? home_kraken : null };
},
