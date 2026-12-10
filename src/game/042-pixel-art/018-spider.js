spider: () => {
const spider_P = {
HUMUS: ['#060508', '#0a080b', '#0f0c0e', '#151012', '#1c1516', '#251b1a', '#30231f', '#3c2c25'],
CLAY: ['#09060a', '#10090d', '#180d10', '#221213', '#2e1815', '#3c1f18', '#4d281c', '#623220', '#7a3f26'],
GRAV: ['#08070a', '#0e0d0f', '#151414', '#1d1b1a', '#272420', '#322e27', '#3f3930', '#4e473b', '#605747'],
SAND: ['#0a080a', '#110e0e', '#1a1512', '#241d16', '#30261b', '#3d3120', '#4d3e27', '#604e30', '#76603a'],
SHALE: ['#07080c', '#0c0d13', '#12141b', '#191c25', '#21252f', '#2b2f3b', '#363b49', '#434959', '#535a6b'],
MARL: ['#0a0909', '#121010', '#1b1816', '#25201c', '#312a23', '#3e352b', '#4d4234', '#5e513f', '#73634c'],
COAL: ['#030306', '#06060a', '#0a0a10', '#0f0f17', '#16161f', '#20202b', '#2e2f3c'],
ROCK: ['#07080a', '#0b0d10', '#101316', '#161a1e', '#1d2227', '#252b31', '#2f363d', '#3a424a', '#46505a'],
FLOOR: ['#07060a', '#0c0a0d', '#121012', '#1a1615', '#221d1a', '#2c2520', '#382f27', '#453a2f'],
TIMB: ['#07060a', '#0d0a0d', '#141012', '#1c1616', '#261e1b', '#312720', '#3e3127', '#4d3d2e', '#5f4c38', '#755d44', '#8c7052'],
ROOT: ['#0e0b0c', '#1a1514', '#2a221d', '#3b3027', '#4e4133', '#645441', '#7c6a52', '#968266'],
RUST: ['#0b0709', '#150c0c', '#21120f', '#2f1912', '#3f2116', '#522b1a', '#68361e', '#804425', '#985530'],
IRON: ['#0a0a0e', '#121319', '#1b1d25', '#262933', '#333744', '#444a58', '#5a6170', '#767e8c', '#9aa2ae'],
GOLD: ['#2a1a08', '#4a300c', '#704a12', '#9a6a1a', '#c48e26', '#e4b440', '#f6d872', '#fff2b8'],
QTZ: ['#10161e', '#1a2632', '#28404f', '#3d5e70', '#5e8494', '#8cb0bc', '#bcd8de', '#e6f6f6'],
AMETH: ['#0e0a18', '#1a1230', '#2a1c4a', '#3e2a68', '#563c88', '#7656aa', '#9c7cca', '#c8b0e8', '#eee4ff'],
ROCKC: ['#0a090c', '#121014', '#1a171a', '#242022', '#2f2a2b', '#3b3535', '#484140', '#574f4b', '#685e58', '#7c7068'],
CLOTH: ['#0f0c0b', '#1a1512', '#262019', '#332b21', '#41372a', '#504433', '#61533e', '#74644b', '#887658'],
LEATH: ['#0d0708', '#170c0b', '#22110e', '#2f1812', '#3e2116', '#4f2b1a', '#62371f', '#784526', '#8e552e', '#a86a3a'],
HELM: ['#0f0d0b', '#191611', '#242019', '#312b20', '#3f3729', '#4f4532', '#61563e', '#76694c', '#8e7f5c', '#a8976e'],
BRASS: ['#1e1408', '#3a2810', '#5e4218', '#866024', '#ae8234', '#d0a64c', '#ecca74', '#fff0b4'],
TILE: ['#e2d6b8', '#a89878', '#6e624e'], INK: '#231c2c',
FLAME: ['#c8401c', '#ff7a2a', '#ffb347', '#ffe39a', '#fffbe8'],
PW: [['#6fe3ff', '#2a8fb0', '#e8fdff'], ['#f06bff', '#8e2ea0', '#ffe0ff'], ['#ff7a2a', '#a8401a', '#ffe0c0'], ['#ff6b7d', '#a02c40', '#ffe0e4'], ['#c48bff', '#6a3ea8', '#f0e4ff'], ['#9cff6b', '#4a9a30', '#eaffe0']],
WARM: '#ff9a48', COOL: '#64b4d2', RIM: '#8cc0d6', OUT: '#05040a',
HAIR: ['#040304', '#080608', '#0d0a0b', '#130f10', '#1a1515', '#211b1a', '#29221f', '#322a25', '#3c322b', '#473b32', '#54463a', '#625243'],
TAWNY: ['#1c1612', '#2c231b', '#3f3226', '#544332', '#6b5640', '#836b50', '#9d8462', '#b79e78', '#cfb894'],
GLOSS: ['#030204', '#08060a', '#100c10', '#1a1418', '#262024', '#352d31', '#483e40', '#61575a', '#837a7a'],
FANG: ['#0c0606', '#1c0e0b', '#321a12', '#4c2818', '#6a3a20', '#8c5230', '#b07448', '#d6a678', '#f4dcb8'],
MARK: ['#1e1914', '#30281e', '#463a2b', '#5f4f3a', '#7a674c', '#968260', '#b19c76', '#cab48c', '#e0cea6'],
EYE: ['#020405', '#06100e', '#0b1d19', '#123028', '#1c4a3c', '#2a6c55', '#3f9272', '#62b994', '#94dcb8', '#c8f4dc', '#f2fff6'],
SAC: ['#1a1612', '#2a241c', '#3e3528', '#564a38', '#706049', '#8b795c', '#a69472', '#c0ae8a', '#d8c8a6', '#ece0c4'],
SILK: ['#141318', '#1f1d24', '#2c2931', '#3a3640', '#4a4650', '#5d5862', '#726c74', '#8a8388', '#a59d9e', '#c2b9b4', '#ddd4ca', '#f2ebe0'],
};
function spider_hash(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function spider_vn(x, y, s = 0) {
const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
const a = spider_hash(xi, yi, s), b = spider_hash(xi + 1, yi, s), c = spider_hash(xi, yi + 1, s), d = spider_hash(xi + 1, yi + 1, s);
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const spider_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function spider_bay(x, y) { return (spider_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16; }
function spider_q(ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += (spider_bay(x, y) - 0.5) * d;
return ramp[Math.max(0, Math.min(n, Math.round(f)))];
}
function spider_norm(x, y, z) { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
function spider_dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function spider_ellN(cx, cy, rx, ry, x, y) {
let u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; const r2 = u * u + v * v;
if (r2 > 0.97) { const s = Math.sqrt(0.97 / r2); u *= s; v *= s; }
return spider_norm(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v)));
}
function spider_pip(pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function spider_bbox(pts) {
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
return [Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1) + 1, Math.ceil(y1) + 1];
}
function spider_cr(pts, seg = 3) {
const out = [], n = pts.length;
for (let i = 0; i < n; i++) {
const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
for (let s = 0; s < seg; s++) {
const u = s / seg, u2 = u * u, u3 = u2 * u;
out.push([0, 1].map(k => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3)));
}
}
return out;
}
const spider_mixM = new Map();
function spider_mix(a, b, t) {
const q = Math.round((t < 0 ? 0 : t > 1 ? 1 : t) * 64);
let m = spider_mixM.get(a);
if (!m) { m = new Map(); spider_mixM.set(a, m); }
let r = m.get(b);
if (!r) { r = new Array(65); m.set(b, r); }
return r[q] || (r[q] = mix(a, b, q / 64));
}
const spider_cache = new Map();
function spider_memo(key, fn) {
let v = spider_cache.get(key);
if (!v) { if (spider_cache.size >= 4) spider_cache.delete(spider_cache.keys().next().value); v = fn(); spider_cache.set(key, v); }
return v;
}
function spider_clamp(v, a = 0, b = 1) { return v < a ? a : v > b ? b : v; }
function spider_olBox(T, x0, y0, x1, y1, k, ink) {
const W = T.w, H = T.h, add = [];
x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W - 1, x1 + 1); y1 = Math.min(H - 1, y1 + 1);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
if (T.d[y * W + x]) continue;
const n = T.g(x, y - 1) || T.g(x - 1, y) || T.g(x + 1, y) || T.g(x, y + 1);
if (n) add.push([x, y, mix(n, ink, k)]);
}
for (const [x, y, c] of add) T.d[y * W + x] = c;
}
function spider_overBox(D, S, x0, y0, x1, y1) {
const W = D.w; x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(W - 1, x1 + 1); y1 = Math.min(D.h - 1, y1 + 1);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = S.d[y * W + x]; if (c) D.d[y * W + x] = c; }
}
function spider_over(D, S) { for (let i = 0; i < S.d.length; i++) if (S.d[i]) D.d[i] = S.d[i]; return D; }
function spider_geom(W, H, cx, lights, amb = 0.36) {
const G = { W, H, cx, amb, lights, tab: [] };
for (const l of lights) {
const t = new Float32Array(W * H), sy = l.sy || 1.1;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dx = x + 0.5 - l.x, dy = (y + 0.5 - l.y) * sy;
t[y * W + x] = l.cone ? l.cone(x, y) : Math.exp(-Math.sqrt(dx * dx + dy * dy) / l.rad);
}
G.tab.push(t);
}
return G;
}
function spider_at(G, k, x, y) {
x = Math.floor(x); y = Math.floor(y);
if (x < 0) x = 0; else if (x >= G.W) x = G.W - 1;
if (y < 0) y = 0; else if (y >= G.H) y = G.H - 1;
return G.tab[k][y * G.W + x];
}
function spider_idx(G, x, y) {
x = Math.floor(x); y = Math.floor(y);
if (x < 0) x = 0; else if (x >= G.W) x = G.W - 1;
if (y < 0) y = 0; else if (y >= G.H) y = G.H - 1;
return y * G.W + x;
}
function spider_lit(G, x, y) { const i = spider_idx(G, x, y), Ls = G.lights; let v = G.amb; for (let k = 0; k < Ls.length; k++) v += Ls[k].k * G.tab[k][i]; return v; }
function spider_tint(G, c, x, y, kk = 1) {
const i = spider_idx(G, x, y), Ls = G.lights;
for (let k = 0; k < Ls.length; k++) {
const l = Ls[k]; if (!l.col) continue;
const a = G.tab[k][i];
if (a > 0.06) c = spider_mix(c, l.col, Math.min(l.cap || 0.2, a * (l.ts || 0.2)) * kk);
}
return c;
}
function spider_col(G, ramp, v, x, y, d = 0.4) { return spider_tint(G, spider_q(ramp, v * spider_lit(G, x, y), x, y, d), x, y); }
function spider_dir(G, k, x, y, z = 0) { const l = G.lights[k]; return spider_norm(l.x - x - 0.5, l.y - y - 0.5, (l.z || 0) - z); }
function spider_box(x, y, x0, y0, x1, y1) { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 8); }
function spider_calm(x, y, W) {
if (y >= 48 || (x >= 104 && x <= W - 111)) return 0;
return Math.max(spider_box(x, y, 8, 8, 96, 40), spider_box(x, y, W - 102, 10, W - 8, 36));
}
const spider_BEDS = [['HUMUS', 0.5, 0], ['CLAY', 0.66, 0], ['GRAV', 0.6, 1], ['SAND', 0.78, 1], ['SHALE', 0.62, 0], ['COAL', 0.52, 0], ['MARL', 0.74, 1], ['ROCK', 0.62, 1]];
function spider_bands(u, sc = 1, off = 0) {
const s = Math.sin, fold = 6 * Math.cos(u * 0.0118 + 0.5) + 2.5 * Math.sin(u * 0.031 + 1.3);
const b0 = off + 11 * sc + 1.2 * s(u * 0.083 + 1) + 0.2 * fold;
const b1 = b0 + 9 * sc + 1.5 * s(u * 0.041 + 2) + 0.15 * fold;
const b2 = b1 + 5 * sc + 1.2 * s(u * 0.067 + 4);
const b3 = b2 + 14 * sc + 2 * s(u * 0.029 + 5) + 0.3 * fold;
const b4 = b3 + 13 * sc + 1.5 * s(u * 0.047 + 6) + 0.25 * fold;
const b5 = b4 + 3 * sc + 0.8 * s(u * 0.11 + 7);
const b6 = b5 + 12 * sc + 1.5 * s(u * 0.037 + 8) + 0.2 * fold;
return [b0, b1, b2, b3, b4, b5, b6];
}
function spider_wall(L, G, x0, x1, y0, y1, o = {}) {
const P = spider_P, W = G.W, cx = G.cx, bandsF = o.bands || (u => spider_bands(u)), shift = o.shift || 0, fade = o.fade;
const rampOf = spider_BEDS.map(b => P[b[0]]), key = G.lights[0], mask = o.mask, NL = G.lights.length;
const ya = Math.max(0, y0), yb = Math.min(G.H, y1), RW = W + 2, RH = yb - ya + 2, sd = 3 + (o.seed || 0);
const R = new Float32Array(RW * RH);
for (let j = 0; j < RH; j++) for (let i = 0; i < RW; i++) R[j * RW + i] = spider_vn((i - 1 - cx + shift) * 0.07, (ya + j - 1) * 0.09, sd);
for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
const u = x - cx + shift;
let B = null;
for (let y = ya; y < yb; y++) {
if (mask && !mask(x, y)) continue;
if (!B) B = bandsF(u, x);
let k = 0; while (k < 7 && y >= B[k]) k++;
const bed = spider_BEDS[k], ramp = rampOf[k], alb = bed[1], proud = bed[2], top = k ? B[k - 1] : -9, bot = k < 7 ? B[k] : 999;
const calm = spider_calm(x, y, W), tex = 1 - 0.75 * calm;
let a = alb;
if (k === 0) { a += 0.08 * (spider_vn(u * 0.3, y * 0.4, 21) - 0.5); if (spider_hash(u, Math.floor(y / 3), 22) < 0.05) a += 0.14 * tex; }
else if (k === 1) { a += 0.08 * (spider_vn(u * 0.15, y * 0.25, 23) - 0.5) * tex; if (Math.abs(spider_vn(u * 0.14, y * 0.4, 24) - 0.5) < 0.022 * tex) a -= 0.22; }
else if (k === 2) {
a -= 0.18;
const mid = (B[1] + B[2]) / 2;
for (let i = Math.floor((u + 1000) / 5) - 1; i <= Math.floor((u + 1000) / 5) + 1; i++) {
const pcx = i * 5 - 1000 + 2.5 + (spider_hash(i, 0, 25) - 0.5) * 2, pcy = mid + (spider_hash(i, 1, 25) - 0.5) * 2;
const rx = 1.4 + spider_hash(i, 2, 25) * 1.3, ry = 1 + spider_hash(i, 3, 25) * 0.7;
const dx = (u + 0.5 - pcx) / rx, dy = (y + 0.5 - pcy) / ry;
if (dx * dx + dy * dy <= 1) { a = alb + (0.2 * (dx * 0.5 - dy * 0.8) + spider_hash(i, 4, 25) * 0.1) * tex; break; }
}
} else if (k === 3) { const lam = Math.floor(y + 1.2 * Math.sin(u * 0.05) + 0.6 * Math.sin(u * 0.13 + 1)), m = ((lam % 3) + 3) % 3; a += (m === 0 ? -0.07 : m === 1 ? 0.03 : 0) * tex; }
else if (k === 4) { a += (((y + Math.floor(u * 0.02)) & 1) ? 0.03 : -0.03) * tex; if (spider_hash(u, 0, 31) < 0.05 && spider_vn(u * 0.1, y * 0.25, 32) > 0.45) a -= 0.2 * tex; }
else if (k === 5) { if (spider_hash(u, y, 33) < 0.08) a += 0.3 * tex; }
else if (k === 6) {
const part = Math.abs(y + 0.5 - (top + bot) / 2 - 1.2 * Math.sin(u * 0.07));
if (part < 0.5) a -= 0.2 * tex; else if (part < 1.4 && y + 0.5 > (top + bot) / 2) a += 0.08 * tex;
if (spider_hash(u >> 1, y, 34) < 0.05) a += 0.12 * tex; else if (spider_hash(u, y, 35) < 0.05) a -= 0.1 * tex;
} else {
const c1 = Math.abs(spider_vn(u * 0.08, y * 0.11, 41) - 0.5), c2 = Math.abs(spider_vn(u * 0.15, y * 0.07, 42) - 0.5);
a += 0.08 * (spider_vn(u * 0.05, y * 0.05, 43) - 0.5);
if (c1 < 0.02 * tex || c2 < 0.014 * tex) a = 0.28;
else if (Math.abs(spider_vn(u * 0.08, (y - 1) * 0.11, 41) - 0.5) < 0.02 * tex) a += 0.12;
}
const dt = y + 0.5 - top, db = bot - y - 0.5;
if (proud) { if (dt < 1) a += 0.18; else if (dt < 2) a += 0.07; if (db < 1) a -= 0.2; }
else if (k > 0 && spider_BEDS[k - 1][2] && dt < 2.5) a -= 0.22 * (2.5 - dt) / 2.5;
const ri = (y - ya + 1) * RW + x + 1, gx = R[ri + 1] - R[ri - 1], gy = R[ri + RW] - R[ri - RW];
const li = y * W + x, dlx = key.x - x, dly = key.y - y, dl = Math.sqrt(dlx * dlx + dly * dly) || 1, kk = G.tab[0][li];
const rl = (gx * dlx + gy * dly) / dl * 2.2 * tex;
let lt = G.amb; for (let k = 0; k < NL; k++) lt += G.lights[k].k * G.tab[k][li];
let v = a * lt + rl * (kk + 0.2) * 0.5;
if (fade) v *= fade(x, y);
v = v * (1 - 0.45 * calm) + 0.1 * calm;
L.d[y * W + x] = spider_tint(G, spider_q(ramp, v, x, y, 0.35), x, y);
}
}
}
function spider_post(L, G, x0, y0, y1, w = 8, seed = 0, rimK = 1) {
const P = spider_P, key = G.lights[0];
for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) {
const x = x0 + i, nx = (i + 0.5) / w * 2 - 1, toL = Math.sign(key.x - (x0 + w / 2)) || 1;
let v = 0.56 + 0.36 * nx * toL - 0.2 * nx * nx;
v += (spider_vn(i * 0.9 + seed, y * 0.12, 71) - 0.5) * 0.16;
if (spider_hash(x0 + i, Math.floor(y / 5), 72 + seed) < 0.06) v -= 0.16;
if (i === (toL > 0 ? w - 1 : 0)) v += 0.06; else if (i === 0 || i === w - 1) v -= 0.16;
if ((y - y0) % 23 === 7 && i > 1 && i < w - 2 && spider_hash(x0, y, 73) < 0.5) v -= 0.12;
if (y > y1 - 2) v -= 0.12;
let c = spider_col(G, P.TIMB, v, x, y, 0.4);
if (rimK && i === (toL > 0 ? 0 : w - 1) && G.lights[1] && spider_at(G, 1, x, y) > 0.12) c = spider_mix(c, P.RIM, 0.32 * rimK);
L.p(x, y, c);
}
}
function spider_cap(L, G, x0, x1, y0, h = 7) {
const P = spider_P;
for (let x = x0; x <= x1; x++) for (let j = 0; j < h; j++) {
const y = y0 + j, ny = (j + 0.5) / h * 2 - 1;
let v = 0.4 + 0.26 * ny - 0.16 * ny * ny;
v += (spider_vn(x * 0.12, j * 0.9, 74) - 0.5) * 0.18;
if (j === 0) v -= 0.12;
if (spider_hash(Math.floor(x / 6), j, 75) < 0.07) v -= 0.12;
L.p(x, y, spider_col(G, P.TIMB, v, x, y, 0.4));
}
}
function spider_poles(L, G, x0, x1, ybot) {
const P = spider_P;
for (let x = x0; x <= x1; x++) for (let y = 0; y < ybot; y++) L.p(x, y, spider_col(G, P.HUMUS, 0.32 + 0.1 * spider_vn(x * 0.4, y * 0.4, 76), x, y));
for (let i = 0, px = x0 + 1; px < x1 - 2; i++) {
const r = 2 + spider_hash(i, 0, 77) * 1.1, pcx = px + r, pcy = ybot - r - 0.2;
for (let y = Math.floor(pcy - r); y <= pcy + r; y++) for (let x = Math.floor(pcx - r); x <= pcx + r; x++) {
const dx = x + 0.5 - pcx, dy = y + 0.5 - pcy, d = Math.hypot(dx, dy);
if (d > r) continue;
let v = d > r - 0.8 ? 0.36 : 0.62 - d / r * 0.15;
if (Math.abs(d - r * 0.5) < 0.4) v -= 0.08;
v += (dx * 0.03 + dy * 0.05);
L.p(x, y, spider_col(G, P.TIMB, v, x, y, 0.3));
}
px += r * 2 + 1 + Math.floor(spider_hash(i, 1, 77) * 2);
}
}
function spider_root(L, G, x0, y0, len, seed, k = 1) {
const P = spider_P, key = G.lights[0];
let x = x0;
for (let j = 0; j < len; j++) {
const y = y0 + j, f = j / len;
x += (spider_hash(seed, j, 81) - 0.5) * 0.9 + Math.sin(j * 0.4 + seed) * 0.12;
const wd = f < 0.3 ? 2 : 1, xi = Math.round(x), side = Math.sign(key.x - xi) || 1;
for (let i = 0; i < wd; i++) {
const lit = wd === 2 ? ((i === 1) === (side > 0) ? 0.86 : 0.5) : 0.72;
L.p(xi + i, y, spider_col(G, P.ROOT, lit * k - f * 0.14, xi + i, y, 0.3));
}
if (j > 3 && spider_hash(seed, j, 82) < 0.1) {
const dir = spider_hash(seed, j, 83) < 0.5 ? -1 : 1;
for (let s = 1; s < 4 + spider_hash(seed, j, 84) * 4; s++) L.p(xi + dir * Math.ceil(s * 0.7), y + s, spider_col(G, P.ROOT, 0.56 * k, xi, y + s, 0.3));
}
}
}
function spider_crystals(L, G, cx, cy, X, ramp = spider_P.QTZ, glowCol = '#7ccbe0', glowR = 1, pocket = true) {
const P = spider_P;
if (pocket) for (let y = cy - 6; y <= cy + 8; y++) for (let x = cx - 13; x <= cx + 13; x++) {
const d = Math.hypot((x + 0.5 - cx) / 13, (y + 0.5 - cy - 1.5) / 6.5);
if (d <= 1) L.p(x, y, spider_q(P.ROCK, d > 0.82 ? (y > cy + 1 ? 0.55 : 0.12) : 0.1, x, y));
}
for (const [bx, by, dx0, dy0, len, hw, vb = 0] of X) {
const l = Math.hypot(dx0, dy0), dx = dx0 / l, dy = dy0 / l, px = -dy, py = dx;
const ax = cx + bx, ay = cy + by, tx = ax + dx * len, ty = ay + dy * len, tip = Math.min(2.4, len * 0.3) * (hw > 3 ? 1.5 : 1);
const poly = [[ax + px * hw, ay + py * hw], [tx - dx * tip + px * hw, ty - dy * tip + py * hw], [tx, ty], [tx - dx * tip - px * hw, ty - dy * tip - py * hw], [ax - px * hw, ay - py * hw]];
const [x0, y0, x1, y1] = spider_bbox(poly);
const T = Layer(L.w, L.h);
for (let y = Math.max(0, y0); y <= Math.min(L.h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(L.w - 1, x1); x++) {
if (!spider_pip(poly, x + 0.5, y + 0.5)) continue;
const qx = x + 0.5 - ax, qy = y + 0.5 - ay, al = (qx * dx + qy * dy) / len, ac = (qx * px + qy * py) / hw;
let v = ac > 0.3 ? 0.4 : ac > -0.35 ? 0.86 : 0.62;
if (al > 0.8) v += 0.12;
if (al < 0.25) v -= 0.22 * (0.25 - al) * 4;
if (hw > 3 && Math.abs(ac + 0.35) < 0.12) v += 0.1;
T.p(x, y, spider_q(ramp, v + vb, x, y, 0.25));
}
T.outlineSel(0.8, '#04060a');
spider_over(L, T);
}
if (glowR) for (let y = Math.floor(cy - 26 * glowR); y <= cy + 24 * glowR; y++) for (let x = Math.floor(cx - 30 * glowR); x <= cx + 30 * glowR; x++) {
const c = L.g(x, y); if (!c) continue;
const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy + 4) * 1.15) / glowR;
if (d < 11 || d > 24) continue;
const k = d < 15 ? 0.09 : d < 19 ? 0.05 : (spider_B4[((y & 3) << 2) | (x & 3)] < 5 ? 0.04 : 0);
if (k) L.d[y * L.w + x] = mix(c, glowCol, k);
}
}
function spider_glow(L, x0, y0, r0, r1, k, col, sy = 1.1) {
for (let y = Math.max(0, Math.floor(y0 - r1)); y <= Math.min(L.h - 1, y0 + r1); y++) for (let x = Math.max(0, Math.floor(x0 - r1)); x <= Math.min(L.w - 1, x0 + r1); x++) {
const i = y * L.w + x; if (!L.d[i]) continue;
const dd = Math.hypot(x + 0.5 - x0, (y + 0.5 - y0) * sy);
if (dd < r0 || dd > r1) continue;
if (dd > (r0 + r1) / 2 && !dith(x, y)) continue;
L.d[i] = spider_mix(L.d[i], col, k * (1 - 0.5 * (dd - r0) / (r1 - r0)));
}
}
function spider_lamp(L, G, lx, ly, ring = true) {
const P = spider_P, B = P.BRASS, I = P.IRON;
if (ring) { L.p(lx - 1, ly - 12, B[4]).p(lx, ly - 13, B[5]).p(lx + 1, ly - 13, B[6]).p(lx + 2, ly - 12, B[4]).p(lx + 1, ly - 11, B[3]); }
L.rect(lx - 2, ly - 10, 5, 1, B[6]).rect(lx - 3, ly - 9, 7, 1, B[5]).rect(lx - 3, ly - 8, 7, 1, B[3]);
for (let y = ly - 7; y <= ly - 4; y++) for (let x = lx - 2; x <= lx + 2; x++) L.p(x, y, ((x + y) & 1) ? I[5] : I[3]);
for (let y = ly - 3; y <= ly + 2; y++) for (let x = lx - 3; x <= lx + 3; x++) { const e = x === lx - 3 || x === lx + 3; L.p(x, y, e ? (x < lx ? '#a86a34' : '#d89a4c') : '#f4c070'); }
for (const x of [lx - 3, lx + 3]) for (let y = ly - 7; y <= ly + 2; y++) if (y < ly - 3 || (y & 1)) L.p(x, y, x < lx ? I[4] : I[6]);
L.rect(lx - 4, ly + 3, 9, 1, B[6]).rect(lx - 4, ly + 4, 9, 2, B[4]).rect(lx - 3, ly + 6, 7, 1, B[2]).p(lx + 3, ly + 4, B[6]);
const F = P.FLAME;
L.p(lx, ly, F[4]).p(lx, ly + 1, F[3]).p(lx - 1, ly + 1, F[2]).p(lx + 1, ly + 1, F[2]).p(lx, ly - 1, F[2]).p(lx, ly - 2, F[1]);
}
function spider_candle(L, x, y, dir) {
const P = spider_P, F = P.FLAME;
for (let i = 0; i < 5; i++) L.p(x - dir * (i + 1), y + 4 + (i > 2 ? 1 : 0), spider_q(P.IRON, i === 0 ? 0.7 : 0.45, 0, 0));
L.p(x - 1, y + 3, spider_q(P.IRON, 0.5, 0, 0)).p(x + 1, y + 3, spider_q(P.IRON, 0.6, 0, 0)).p(x, y + 4, spider_q(P.IRON, 0.55, 0, 0));
for (let j = 1; j <= 3; j++) { L.p(x, y + j, '#e8d8b0'); L.p(x + dir, y + j, '#b8a480'); }
L.p(x, y + 1, '#fff0c8').p(x - dir, y + 2, '#d8c8a0');
L.p(x, y, F[4]).p(x, y - 1, F[3]).p(x, y - 2, F[1]);
}
function spider_nugget(L, G, x, y, r) {
const P = spider_P;
for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) {
const d = Math.hypot(i / (r + 0.7), j / (r * 0.8 + 0.4)) + (spider_hash(x + i, y + j, 141) - 0.5) * 0.3;
if (d > 1) continue;
L.p(x + i, y + j, spider_col(G, P.GOLD, 0.6 + i * 0.1 - j * 0.14 + (d < 0.4 ? 0.1 : 0), x + i, y + j, 0.3));
}
L.p(x + 1, y - r + 1, P.GOLD[7]);
}
function spider_tile(L, G, x, y, ch, dirt = 0) {
const P = spider_P, T = P.TILE, dk = c => spider_tint(G, mix(c, '#1a1210', 0.18 + dirt), x, y, 0.6);
L.rect(x, y, 7, 6, dk(T[0])).rect(x + 6, y, 1, 6, dk(T[1])).rect(x, y + 5, 7, 1, dk(T[1])).rect(x, y + 6, 7, 1, dk(T[2]));
L.text(x + 2, y, ch, P.INK);
}
function spider_stone(L, x, y, pw) { const c = spider_P.PW[pw]; L.p(x, y, c[2]).p(x + 1, y, c[0]).p(x, y + 1, c[0]).p(x + 1, y + 1, c[1]).p(x + 2, y + 1, mix(c[1], '#000', 0.4)).p(x - 1, y + 1, mix(c[0], c[1], 0.5)); }
function spider_veil(W, H) { return { W, H, a: new Float32Array(W * H), b: new Float32Array(W * H) }; }
function spider_vp(V, x, y, a, b = 0) {
x = Math.floor(x); y = Math.floor(y);
if (x < 0 || y < 0 || x >= V.W || y >= V.H) return;
const i = y * V.W + x;
if (a > V.a[i]) V.a[i] = a;
if (b > V.b[i]) V.b[i] = b;
}
function spider_thread(V, x0, y0, x1, y1, sag, a, b = 0, gap = 0, seed = 0) {
const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 1.2) + 1;
let px = null, py = null;
for (let i = 0; i <= n; i++) {
const f = i / n, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f + sag * 4 * f * (1 - f);
const xi = Math.round(x), yi = Math.round(y);
if (xi === px && yi === py) continue;
px = xi; py = yi;
if (gap && spider_vn(i * 0.15, seed, 501) < gap) continue;          // old threads, broken in places
spider_vp(V, xi, yi, a, b);
}
}
function spider_sheet(V, pts, a, ang = 0, seed = 0, holes = 0.3, b = 0) {
const [x0, y0, x1, y1] = spider_bbox(pts), ca = Math.cos(ang), sa = Math.sin(ang);
for (let y = Math.max(0, y0); y <= Math.min(V.H - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(V.W - 1, x1); x++) {
if (!spider_pip(pts, x + 0.5, y + 0.5)) continue;
const al = x * ca + y * sa, ac = -x * sa + y * ca;
const fib = spider_vn(al * 0.09, ac * 0.85, 511 + seed), lump = spider_vn(x * 0.06, y * 0.09, 512 + seed);
if (lump < holes) continue;
let k = a * (0.35 + 0.9 * fib) * Math.min(1, (lump - holes) * 5);
if (fib > 0.78) k += a * 0.5;
spider_vp(V, x, y, Math.min(1, k), fib > 0.84 ? b : 0);
}
}
function spider_orb(V, hx, hy, rx, ry, spokes, turns, a, b = 0, seed = 0, rot = 0, gap = 0.25) {
for (let s = 0; s < spokes; s++) {
const ang = rot + s / spokes * Math.PI * 2 + (spider_hash(s, 0, 521 + seed) - 0.5) * 0.25;
spider_thread(V, hx, hy, hx + Math.cos(ang) * rx, hy + Math.sin(ang) * ry, 0, a, b, gap * 0.5, s + seed);
}
const n = Math.round(turns * 140);
let lx = null, ly = null;
for (let i = 0; i < n; i++) {
const f = i / n, ang = rot + f * turns * Math.PI * 2, r = 0.18 + 0.82 * f;
const x = Math.round(hx + Math.cos(ang) * rx * r), y = Math.round(hy + Math.sin(ang) * ry * r);
if (x === lx && y === ly) continue; lx = x; ly = y;
if (spider_vn(i * 0.05, seed, 522) < gap) continue;
spider_vp(V, x, y, a * 0.85, b * 0.7);
}
}
function spider_tangle(V, x0, y0, x1, y1, n, a, seed = 0, b = 0) {
const r = rnd(seed * 7919 + 13);
for (let i = 0; i < n; i++) {
const ax = x0 + r() * (x1 - x0), ay = y0 + r() * (y1 - y0), bx = ax + (r() - 0.5) * 26, by = ay + (r() - 0.5) * 14;
spider_thread(V, ax, ay, bx, by, 1 + r() * 2, a * (0.5 + 0.5 * r()), b * r(), 0.15, i + seed);
}
}
function spider_lay(L, G, V, o = {}) {
const W = G.W, H = G.H, P = spider_P;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, a = V.a[i];
if (a <= 0.01 || !L.d[i]) continue;
const calm = spider_calm(x, y, W), lt = spider_lit(G, x, y) - G.amb, b = V.b[i];
const catchL = spider_clamp(0.18 + 1.1 * lt + b * 0.9);
let v = (0.34 + 0.5 * spider_clamp(lt * 1.2) + b * 0.5) * (1 - 0.5 * calm);
let c = spider_q(o.ramp || P.SILK, Math.min(1, v * (o.bright || 1)), x, y, 0.3);
c = spider_tint(G, c, x, y, 1.8);
L.d[i] = spider_mix(L.d[i], c, Math.min(0.92, a * catchL * (1 - 0.55 * calm)));
}
}
function spider_limb(L, pts, rads, fn, bulge) {
for (let s = 0; s + 1 < pts.length; s++) {
const [ax, ay] = pts[s], [bx, by] = pts[s + 1], r0 = rads[s], r1 = rads[s + 1], bg = bulge ? bulge[s] || 0 : 0;
const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy || 1, len = Math.sqrt(len2), px = -dy / len, py = dx / len;
const rm = Math.max(r0, r1) + bg + 1;
for (let y = Math.floor(Math.min(ay, by) - rm); y <= Math.ceil(Math.max(ay, by) + rm); y++) for (let x = Math.floor(Math.min(ax, bx) - rm); x <= Math.ceil(Math.max(ax, bx) + rm); x++) {
if (x < 0 || y < 0 || x >= L.w || y >= L.h) continue;
const qx = x + 0.5 - ax, qy = y + 0.5 - ay, t = (qx * dx + qy * dy) / len2, tc = t < 0 ? 0 : t > 1 ? 1 : t;
const ex = qx - dx * tc, ey = qy - dy * tc, dist = Math.sqrt(ex * ex + ey * ey);
const r = r0 + (r1 - r0) * tc + bg * Math.sin(Math.PI * tc);
if (dist > r) continue;
const o = spider_clamp((qx * px + qy * py) / r, -1, 1), nz = Math.sqrt(Math.max(0.05, 1 - o * o));
const along = t < 0 ? t * len / r : t > 1 ? (t - 1) * len / r : 0;
fn(x, y, spider_norm(px * o + dx / len * along, py * o + dy / len * along, nz), s, t, o, len);
}
}
}
function spider_fringe(L, G, k, seed, col, len = 2, dirx = 0, diry = 0, box = null) {
const W = L.w, H = L.h, add = [];
const bx0 = box ? Math.max(1, box[0]) : 1, by0 = box ? Math.max(1, box[1]) : 1, bx1 = box ? Math.min(W - 2, box[2]) : W - 2, by1 = box ? Math.min(H - 2, box[3]) : H - 2;
for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
if (L.d[y * W + x]) continue;
const l = L.d[y * W + x - 1], r = L.d[y * W + x + 1], u = L.d[(y - 1) * W + x], d = L.d[(y + 1) * W + x];
if (!(l || r || u || d)) continue;
if (spider_hash(x, y, seed) > k) continue;
const ox = (l ? 1 : 0) - (r ? 1 : 0), oy = (u ? 1 : 0) - (d ? 1 : 0);
add.push([x, y, ox, oy, l || r || u || d]);
}
for (const [x, y, ox, oy, nc] of add) {
const n = 1 + (spider_hash(x, y, seed + 1) < 0.35 ? len - 1 : 0);
for (let j = 0; j < n; j++) {
const xx = x + Math.round((ox + dirx) * j * 0.8), yy = y + Math.round((oy + diry) * j * 0.8);
if (xx < 0 || yy < 0 || xx >= W || yy >= H || L.d[yy * W + xx] && j) continue;
L.d[yy * W + xx] = col ? col(xx, yy, nc, j) : nc;
}
}
}
const spider_LING = {
1: ['l.l', '.a.', 'l.l'],
2: ['l.l.l', '.aAc.', 'l.l.l'],
3: ['.l..l..l.', 'l.l.l.l.l', '.AAaCc...', '.aaaccE..', 'l.l.l.l.l', '.l..l..l.'],
};
function spider_ling(L, G, x, y, s, dir = 1, tone = 0.5, seed = 0, o = {}) {
if (o.ol) { const T = Layer(L.w, L.h); spider_ling(T, G, x, y, s, dir, tone, seed, { ramp: o.ramp }); T.outlineSel(o.ol, spider_P.OUT); for (let i = 0; i < T.d.length; i++) if (T.d[i]) L.d[i] = T.d[i]; return; }
if (s >= 3) return spider_lingK(L, G, x, y, s === 3 ? 1 : 1.35, dir, tone, seed, o.ramp, o.floor, o.sh);
const P = spider_P, spr = spider_LING[s], h = spr.length, w = spr[0].length, x0 = Math.round(x - (w - 1) / 2), y0 = Math.round(y - (h - 1) / 2);
const lit = spider_clamp((o.floor || 0.45) + 0.9 * spider_at(G, 0, x, y) + 0.3 * (G.lights[1] ? spider_at(G, 1, x, y) : 0), 0, 1.4);
const col = { a: tone * 0.8, A: tone, c: tone * 0.7, C: tone * 0.9, E: 0.05, l: tone * 0.55 };
spr.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch === '.') return;
const xx = dir > 0 ? x0 + i : x0 + (w - 1 - i), yy = y0 + j;
let c = ch === 'E' ? P.HAIR[1] : spider_q(o.ramp || P.TAWNY, col[ch] * lit, xx, yy, 0.3);
c = spider_tint(G, c, xx, yy, 0.7);
L.p(xx, yy, c);
}));
}
function spider_lingK(L, G, x, y, k, dir = 1, tone = 0.6, seed = 0, ramp = spider_P.TAWNY, floor = 0.45, sh = 0) {
const P = spider_P, lit = spider_clamp(floor + 0.9 * spider_at(G, 0, x, y) + 0.3 * (G.lights[1] ? spider_at(G, 1, x, y) : 0), 0, 1.4);
if (sh) L.ell(x - 1.2 * k * dir, y + 1.2 * k, 2.4 * k, 1.2 * k, spider_mix(L.g(Math.round(x), Math.round(y + 2 * k)) || '#000000', '#000000', 0.5));
const C = (v, xx, yy) => spider_tint(G, spider_q(ramp, v * lit, xx, yy, 0.3), xx, yy, 0.7);
const hx = x + 0.9 * k * dir, hy = y, legc = tone * 0.72;
for (const sd of [-1, 1]) [[30, 22], [70, 40], [112, 140], [150, 168]].forEach(([a0, a1], i) => {
const A0 = a0 * Math.PI / 180, A1 = a1 * Math.PI / 180, r1 = (2.4 + (i === 0 || i === 3 ? 0.4 : 0)) * k, r2 = (4.4 + (i === 0 || i === 3 ? 0.6 : 0)) * k;
const kx = hx + Math.cos(A0) * r1 * dir, ky = hy + Math.sin(A0) * r1 * sd * 0.75 - 0.6 * k;
const tx = hx + Math.cos(A1) * r2 * dir, ty = hy + Math.sin(A1) * r2 * sd * 0.8 + 0.4 * k;
L.line(Math.round(hx), Math.round(hy), Math.round(kx), Math.round(ky), C(legc, kx, ky));
L.line(Math.round(kx), Math.round(ky), Math.round(tx), Math.round(ty), C(legc * 0.8, tx, ty));
});
L.ell(x - 1.5 * k * dir, y, 1.9 * k, 1.5 * k, C(tone * 0.8, x, y));
L.p(Math.round(x - 1.8 * k * dir), Math.round(y - 0.8 * k), C(tone, x, y));
if (k > 1.2) L.p(Math.round(x - 1.2 * k * dir), Math.round(y - 0.9 * k), C(tone, x, y));
L.ell(hx, hy, 1.2 * k, 1.0 * k, C(tone * 0.68, hx, hy));
L.p(Math.round(hx + 0.6 * k * dir), Math.round(hy - 0.3), P.HAIR[1]);
}
function spider_young(L, G, x, y, k, ang, tone = 0.7, seed = 0, o = {}) {
const P = spider_P, T = Layer(L.w, L.h), ramp = o.ramp || P.SAC, fx = Math.cos(ang), fy = Math.sin(ang);
const lit = spider_clamp((o.floor ?? 0.55) + 0.8 * spider_at(G, 0, x, y) + 0.3 * (G.lights[1] ? spider_at(G, 1, x, y) : 0), 0, 1.35);
const C = (v, xx, yy) => spider_tint(G, spider_q(ramp, v * lit, xx, yy, 0.3), xx, yy, 0.6);
const hx = x + fx * 1.9 * k, hy = y + fy * 1.9 * k, ax = x - fx * 1.8 * k, ay = y - fy * 1.8 * k;
const r = rnd(seed * 13 + 5);
for (const sd of [-1, 1]) [[36, 40], [70, 34], [110, 30], [146, 22]].forEach(([a0, bend], i) => {
const A0 = (a0 + (r() - 0.5) * 14) * Math.PI / 180, A1 = A0 + (i < 2 ? -1 : 1) * bend * Math.PI / 180 * -1;
const c0 = Math.cos(ang + sd * A0), s0 = Math.sin(ang + sd * A0), c1 = Math.cos(ang + sd * A1), s1 = Math.sin(ang + sd * A1);
const l0 = (2.4 + (i === 0 ? 0.3 : 0)) * k, l1 = (2.5 + (i === 0 || i === 3 ? 0.5 : 0)) * k;
const kx = hx + c0 * l0, ky = hy + s0 * l0, tx = kx + c1 * l1, ty = ky + s1 * l1;
T.line(Math.round(hx - 0.5), Math.round(hy - 0.5), Math.round(kx - 0.5), Math.round(ky - 0.5), C(tone * 0.72, kx, ky));
T.line(Math.round(kx - 0.5), Math.round(ky - 0.5), Math.round(tx - 0.5), Math.round(ty - 0.5), C(tone * 0.58, tx, ty));
T.p(Math.round(kx - 0.5), Math.round(ky - 0.5), C(tone * 0.8, kx, ky));
});
const ra = 2.3 * k, rb = 1.9 * k;
for (let yy = Math.floor(ay - ra - 1); yy <= ay + ra + 1; yy++) for (let xx = Math.floor(ax - ra - 1); xx <= ax + ra + 1; xx++) {
const qx = xx + 0.5 - ax, qy = yy + 0.5 - ay, v = (qx * fx + qy * fy) / ra, u = (-qx * fy + qy * fx) / rb;
if (u * u + v * v > 1) continue;
let t = tone * (0.95 - 0.35 * Math.max(0, (qy / ra) * 0.8 + 0.3) + 0.15 * (1 - u * u - v * v));
if (Math.abs(u) < 0.22 && v > -0.6 && v < 0.5) t *= 0.62;                 // the heart-mark
T.p(xx, yy, C(t, xx, yy));
}
for (let yy = Math.floor(hy - 2 * k); yy <= hy + 2 * k; yy++) for (let xx = Math.floor(hx - 2 * k); xx <= hx + 2 * k; xx++) {
const qx = xx + 0.5 - hx, qy = yy + 0.5 - hy, v = (qx * fx + qy * fy) / (1.7 * k), u = (-qx * fy + qy * fx) / (1.5 * k);
if (u * u + v * v > 1) continue;
T.p(xx, yy, C(tone * (0.8 - 0.25 * Math.max(0, qy / k)), xx, yy));
}
T.p(Math.round(hx + fx * 1.0 * k - fy * 0.5 - 0.5), Math.round(hy + fy * 1.0 * k + fx * 0.5 - 0.5), P.HAIR[1]);
if (k >= 1.2) T.p(Math.round(hx + fx * 1.0 * k + fy * 0.5 - 0.5), Math.round(hy + fy * 1.0 * k - fx * 0.5 - 0.5), P.HAIR[1]);
const R = Math.ceil(7 * k) + 2, bx0 = Math.floor(x - R), by0 = Math.floor(y - R), bx1 = Math.ceil(x + R), by1 = Math.ceil(y + R);
spider_olBox(T, bx0, by0, bx1, by1, o.ol ?? 0.7, P.OUT);
if (o.sh) for (let yy = Math.max(0, by0 - 1); yy <= Math.min(L.h - 1, by1 + 2); yy++) for (let xx = Math.max(0, bx0 - 1); xx <= Math.min(L.w - 1, bx1 + 2); xx++) { const i = yy * L.w + xx; if (!T.d[i] && T.g(xx - 1, yy - 1) && L.d[i]) L.d[i] = spider_mix(L.d[i], '#000000', 0.35); }
spider_overBox(L, T, bx0 - 1, by0 - 1, bx1 + 1, by1 + 1);
}
function spider_sac(L, G, x0, y0, rx, ry, seed = 0, torn = 0) {
const P = spider_P, R = P.SAC, T = Layer(L.w, L.h);
for (let y = Math.floor(y0 - ry - 1); y <= y0 + ry + 1; y++) for (let x = Math.floor(x0 - rx - 1); x <= x0 + rx + 1; x++) {
const u = (x + 0.5 - x0) / rx, v = (y + 0.5 - y0) / ry, r2 = u * u + v * v;
if (r2 > 1 + 0.06 * (spider_vn(x * 0.7, y * 0.7, 531 + seed) - 0.5)) continue;
const n = spider_ellN(x0, y0, rx, ry, x, y), l = Math.max(0, spider_dot(n, spider_dir(G, 0, x, y, 6)));
const lk = spider_at(G, 0, x, y), lt = 0.85 + 0.8 * lk + 0.35 * (G.lights[1] ? spider_at(G, 1, x, y) : 0);
let v2 = 0.36 + 0.5 * l * (0.35 + lk * 1.6) + 0.14 * n[2] - 0.2 * Math.max(0, n[1]) + (spider_hash(x, y, 532 + seed) < 0.12 ? -0.05 : 0);
let c;
if (torn && u * torn > 0.1 - 0.25 * Math.abs(v) && Math.abs(v) < 0.62 && r2 < 0.9) {
c = spider_q(P.HAIR, 0.06 + 0.05 * spider_hash(x, y, 533), x, y);                    // the hollow inside
if (u * torn < 0.32 - 0.25 * Math.abs(v)) c = spider_q(R, v2 * lt * 1.1, x, y, 0.3);   // the torn lip
} else {
c = spider_q(R, v2 * lt, x, y, 0.3);
c = spider_tint(G, c, x, y, 1.1);
if (G.lights[1] && n[0] * (G.lights[1].x - x) > 0 && r2 > 0.55) c = spider_mix(c, P.RIM, Math.min(0.4, spider_at(G, 1, x, y) * 1.4));
}
T.p(x, y, c);
}
spider_fringe(T, G, 0.35, 534 + seed, (x, y, nc) => spider_mix(nc, '#000000', 0.15), 1);
T.outlineSel(0.72, P.OUT);
spider_over(L, T);
}
function spider_cocoon(L, G, pts, ang = 0.6, seed = 0, ramp = spider_P.SAC, base = 0.5, show = null) {
const P = spider_P, [x0, y0, x1, y1] = spider_bbox(pts);
const rx = (x1 - x0) / 2, ry = (y1 - y0) / 2, cxm = (x0 + x1) / 2, cym = (y0 + y1) / 2;
const T = Layer(L.w, L.h), inside = (x, y) => spider_pip(pts, x + 0.5, y + 0.5);
const shade = (x, y, add) => {
const n = spider_ellN(cxm, cym, rx + 0.8, ry + 0.8, x, y), l = Math.max(0, spider_dot(n, spider_dir(G, 0, x, y, 8)));
const lk = spider_at(G, 0, x, y), lt = 0.8 + 0.8 * lk + 0.35 * (G.lights[1] ? spider_at(G, 1, x, y) : 0);
let v = (base * 0.55 + 0.45 * l * (0.3 + 1.5 * lk) + 0.08 * n[2] - 0.2 * Math.max(0, n[1]) + add) * lt;
let c = spider_q(ramp, v, x, y, 0.3); c = spider_tint(G, c, x, y, 1.2);
if (G.lights[1] && n[0] * (G.lights[1].x - x) > 0.25 && n[2] < 0.7) c = spider_mix(c, P.RIM, Math.min(0.35, spider_at(G, 1, x, y) * 1.3));
return c;
};
for (let y = Math.max(0, y0); y <= Math.min(L.h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(L.w - 1, x1); x++) {
if (!inside(x, y)) continue;
const c = show ? show(x, y) : null;
T.p(x, y, c || shade(x, y, -0.08 + (spider_vn(x * 0.4, y * 0.4, 541 + seed) - 0.5) * 0.1));
}
const r = rnd(seed * 31 + 7), R = Math.hypot(rx, ry) + 2;
for (const [a, sp] of [[ang, 3.2], [ang + 1.25 + (r() - 0.5) * 0.4, 4.1]]) {
const dx = Math.cos(a), dy = Math.sin(a);
for (let d = -R + r() * sp; d < R; d += sp * (0.75 + r() * 0.5)) {
const ox = cxm - dy * d, oy = cym + dx * d;
let px = null, py = null;
for (let k = -R; k <= R; k += 0.5) {
const x = Math.round(ox + dx * k - 0.5), y = Math.round(oy + dy * k - 0.5);
if (x === px && y === py) continue; px = x; py = y;
if (!inside(x, y)) continue;
if (show && show(x, y) && r() < 0.6) continue;
T.p(x, y, shade(x, y, 0.2));
}
}
}
spider_fringe(T, G, 0.18, 545 + seed, (x, y, nc) => spider_mix(nc, '#000000', 0.2), 2);
T.outlineSel(0.74, P.OUT);
spider_over(L, T);
}
function spider_hairV(G, n, x, y, bias = 0) {
const l = spider_dot(n, spider_dir(G, 0, x, y, 0)), lk = spider_at(G, 0, x, y), g = 1 - n[2];
let v = 0.1 + bias + (0.42 * Math.max(0, l) + 0.55 * Math.pow(g, 1.3) * Math.max(0, l + 0.12)) * (0.3 + 1.7 * lk);
for (let k = 1; k < G.lights.length; k++) if (G.lights[k].body) v += G.lights[k].body * Math.max(0, spider_dot(n, spider_dir(G, k, x, y, 0))) * spider_at(G, k, x, y);
return v;
}
function spider_hairC(G, v, n, x, y, d = 0.45, ramp = spider_P.HAIR) {
let c = spider_q(ramp, v, x, y, d);
const l = spider_dot(n, spider_dir(G, 0, x, y, 0)), lk = spider_at(G, 0, x, y), h = G.her || {};
if (l > 0.15) c = spider_mix(c, h.warm || '#b08058', Math.min(0.16, 0.16 * l * (0.2 + lk * 2.2)));
if (G.lights[1] && h.rimK) {
const L1 = G.lights[1], r = spider_dot(n, spider_dir(G, 1, x, y, 0)), g = 1 - n[2];
const kc = Math.exp(-Math.hypot(x + 0.5 - L1.x, y + 0.5 - L1.y) / (h.rimRad || 60));
const rc = Math.pow(g, 1.6) * Math.max(0, r) * kc * h.rimK;
if (rc > 0.03) c = spider_mix(c, h.rim || spider_P.RIM, Math.min(0.55, rc * 1.3));
}
for (let k = 1; k < G.lights.length; k++) {
const Lk = G.lights[k]; if (!Lk.bodyCol) continue;
const a = spider_at(G, k, x, y) * Math.max(0, spider_dot(n, spider_dir(G, k, x, y, 0)));
if (a > 0.04) c = spider_mix(c, Lk.bodyCol, Math.min(Lk.bodyCap || 0.3, a * 0.8));
}
return c;
}
function spider_leg(W, H, G, pts, w, o = {}) {
const P = spider_P, L = Layer(W, H), M = new Uint8Array(W * H);
const rads = o.rads || [w * 0.96, w * 0.86, w * 0.8, w * 0.6, w * 0.44, w * 0.3];
const bulge = o.bulge || [w * 0.3, w * 0.1, w * 0.12, w * 0.03, 0];
const ring = o.ring ?? 1, bias = o.bias || 0, ringC = o.ringRamp || P.TAWNY, sd = o.seed || 0;
const bandW = o.bandW || [2.6, 1.6, 2.4, 2, 0];
let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
for (const [px, py] of pts) { bx0 = Math.min(bx0, px); by0 = Math.min(by0, py); bx1 = Math.max(bx1, px); by1 = Math.max(by1, py); }
const mg = Math.ceil(Math.max(...rads) + Math.max(...bulge) + 8), box = [Math.floor(bx0) - mg, Math.floor(by0) - mg, Math.ceil(bx1) + mg, Math.ceil(by1) + mg];
L.box = box;
spider_limb(L, pts, rads, (x, y, n, s, t, oo, len) => {
const along = t * len;
let v = spider_hairV(G, n, x, y, bias);
const r = rads[s] + (rads[s + 1] - rads[s]) * spider_clamp(t), lk = spider_at(G, 0, x, y);
const st = spider_vn(along * 0.36 + s * 17, oo * r * 1.1 + s * 5, 601 + sd);      // coarse hair lying down the segment
if (st > 0.62) v += 0.1 + 0.28 * lk * Math.max(0.2, spider_dot(n, spider_dir(G, 0, x, y))); else if (st < 0.36) v -= 0.1;
if (o.streak) v *= st > 0.62 ? 1 + o.streak : st < 0.36 ? 1 - o.streak : 1;
v += (spider_hash(x, y, 602 + sd) - 0.5) * 0.06;
let c;
if (s > 0 && along < 0.9) { c = spider_hairC(G, v * 0.35, n, x, y); }                 // the soft joint
else if (ring && along > len - bandW[s] && along <= len + 0.3) {                // the band of pale hair at its end
const rv = (0.2 + 0.75 * Math.max(0, v - 0.05)) * ring + (spider_hash(x, y, 603 + sd) < 0.25 ? -0.08 : 0);
c = spider_q(ringC, rv * 1.15, x, y, 0.45); c = spider_tint(G, c, x, y, 0.7);
if (G.her && G.her.rimK && G.lights[1]) { const kc = Math.exp(-Math.hypot(x - G.lights[1].x, y - G.lights[1].y) / (G.her.rimRad || 60)); if (oo * (G.lights[1].x - x) > 0.3 && kc > 0.15) c = spider_mix(c, G.her.rim || P.RIM, 0.3); }
} else c = spider_hairC(G, v, n, x, y);
L.p(x, y, c); M[y * W + x] = s + 1;
}, bulge);
spider_fringe(L, G, o.fur ?? 0.26, 611 + sd, (x, y, nc, j) => { const lk = spider_at(G, 0, x, y); return lk > 0.32 && j === 0 && spider_hash(x, y, 612) < 0.35 ? spider_tint(G, spider_q(P.TAWNY, 0.16 + lk * 0.32, x, y), x, y) : spider_mix(nc, '#060406', 0.4 + j * 0.15); }, 2, 0, 0, box);
if (o.spines !== false) for (const s of [2, 3]) {
const [ax, ay] = pts[s], [bx, by] = pts[s + 1], len = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / len, dy = (by - ay) / len;
const nsp = Math.max(1, Math.round(len / 9));
for (let k = 0; k < nsp; k++) for (const side of [-1, 1]) {
if (spider_hash(k, s * 2 + side, 621 + sd) < 0.5) continue;
const f = (k + 0.35 + spider_hash(k, s, 622) * 0.3) / nsp, r = rads[s] + (rads[s + 1] - rads[s]) * f;
const sx = ax + (bx - ax) * f - dy * side * (r + 0.5), sy = ay + (by - ay) * f + dx * side * (r + 0.5);
const lit = spider_at(G, 0, sx, sy);
for (let j = 0; j <= 2; j++) {
const xx = Math.round(sx + (dx * 0.85 - dy * side * 0.5) * j * 1.2), yy = Math.round(sy + (dy * 0.85 + dx * side * 0.5) * j * 1.2);
if (L.g(xx, yy) && j < 1) continue;
L.p(xx, yy, j === 2 && lit > 0.3 ? spider_q(P.TAWNY, 0.4 + lit * 0.4, xx, yy) : spider_q(P.HAIR, 0.04 + lit * 0.1, xx, yy));
}
}
}
if (o.claws !== false) {
const [ax, ay] = pts[4], [bx, by] = pts[5], len = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / len, dy = (by - ay) / len;
L.p(Math.round(bx + dx * 0.6), Math.round(by + dy * 0.6), spider_q(P.FANG, 0.25, 0, 0));
}
spider_olBox(L, box[0], box[1], box[2], box[3], o.ol ?? 0.82, P.OUT);
L.M = M;
return L;
}
function spider_eye(L, G, x0, y0, r, glow, o = {}) {
const P = spider_P, E = P.EYE, kd = spider_dir(G, 0, x0, y0, 0), sx = o.sx || 1, gx = o.gx || 0;
for (let y = Math.floor(y0 - r - 1); y <= y0 + r + 1; y++) for (let x = Math.floor(x0 - r * sx - 1); x <= x0 + r * sx + 1; x++) {
const u = (x + 0.5 - x0) / (r * sx), v = (y + 0.5 - y0) / r, d = Math.hypot(u, v);
if (d > 1.0) continue;
const gd = Math.hypot((u + gx) * 1.05, (v - 0.14) * 1.2) / 0.7;               // the deep glow
const core = glow * Math.pow(spider_clamp(1 - gd), 1.5);
const env = spider_clamp((v - 0.3) * 1.4) * spider_clamp((d - 0.5) * 2.2) * 0.12;      // the floor seen in the dome's foot
let val = 0.05 + 0.05 * (1 - d) + core * (0.5 + 0.24 * Math.min(1, r / 4.3)) + env;
if (v < -0.45) val *= 0.6;
L.p(x, y, spider_q(E, spider_clamp(val), x, y, 0.35));
}
if (o.hood) {
for (let y = Math.floor(y0 - r - 1); y <= y0; y++) for (let x = Math.floor(x0 - r * sx - 1); x <= x0 + r * sx + 1; x++) {
const u = (x + 0.5 - x0) / (r * sx), v = (y + 0.5 - y0) / r, lid = -0.56 + 0.22 * u * u + (o.hoodTilt || 0) * u;
if (Math.hypot(u, v) <= 1.08 && v < lid) L.p(x, y, v > lid - 0.28 ? P.GLOSS[0] : spider_q(P.HAIR, 0.1 + 0.18 * spider_at(G, 0, x, y), x, y, 0.4));
}
}
const top = o.hood ? -0.3 : -0.5;
const gxp = x0 + kd[0] * r * sx * 0.38, gyp = y0 + r * Math.max(top, -0.46 + kd[1] * 0.2);
const cx = Math.round(gxp - 0.5), cy = Math.round(gyp - 0.5);
const dark = glow < 0.02;
if (r >= 3.4) { L.p(cx, cy, dark ? E[4] : '#ffffff').p(cx + (kd[0] >= 0 ? -1 : 1), cy, dark ? E[2] : E[9]); if (!dark) L.p(Math.round(x0 - kd[0] * r * 0.45 - 0.5), Math.round(y0 + r * 0.55 - 0.5), E[5]); }
else if (r >= 1.8) L.p(cx, cy, dark ? E[3] : '#f4fff8');
else L.p(Math.round(x0 - 0.5 + kd[0] * 0.4), Math.round(y0 - 0.8), dark ? E[2] : E[8]);
}
function spider_face(L, G, fx, fy, o = {}) {
const P = spider_P, tn = o.turn || 0, sg = tn < 0 ? -1 : 1, turn = Math.abs(tn), sc = o.scale || 1, big = o.big || 1;
const X = dx => fx + dx * sc * (dx * sg < 0 ? 1 + turn * 0.1 : 1 - turn * 0.38), R = (dx, r) => r * sc * (dx * sg < 0 ? 1 + turn * 0.04 : 1 - turn * 0.16);
const SX = dx => dx * sg < 0 ? 1 : 1 - turn * 0.25;
const bristle = (x, y, len, dy, k, sl = 0) => {                         // a short pale stroke, lit by the lamp
const lk = spider_at(G, 0, x, y);
for (let j = 0; j < len; j++) { const xx = Math.round(x + j * sl), yy = Math.round(y + j * dy); L.p(xx, yy, spider_tint(G, spider_q(P.TAWNY, (0.5 + 0.7 * lk) * k * (1 - j * 0.2), xx, yy, 0.3), xx, yy, 0.6)); }
};
const gr = 4.4 * big, gs = 5.5 * big, ry = gr + 2.2;                   // the great pair's radius and half-spacing; the small row's height
if (o.plate !== false) {
const pr = (o.plate || 1);
for (let y = Math.floor(fy - 11 * sc); y <= fy + (ry + 3) * sc; y++) for (let x = Math.floor(X(-16)); x <= X(16); x++) {
const dxs = x + 0.5 - fx, dx = dxs / (sc * (dxs * sg < 0 ? 1 + turn * 0.1 : 1 - turn * 0.38)), dy = (y + 0.5 - fy) / sc;
const e = Math.pow(Math.abs(dx) / 15.5, 2) + Math.pow((dy - 0.5) / (dy < 0 ? 10.5 : ry + 2.6), 2);
if (e > 1 || spider_hash(x, y, 751) < (e - 0.55) * 2.2) continue;
const lk = spider_at(G, 0, x, y), ang = Math.atan2(dy, dx), st = spider_vn(ang * 6 + 3, Math.hypot(dx, dy) * 0.5, 752);
const li = pr * (0.7 + 0.8 * lk), hs = spider_hash(x, y, 753);
let c;
if (st > 0.6 && hs > 0.3) c = spider_q(P.TAWNY, (0.15 + 0.12 * (1 - e)) * li, x, y, 0.4);        // a pale hair
else c = spider_q(P.HAIR, (0.28 + 0.12 * (1 - e) + (st < 0.36 ? -0.1 : 0)) * li + (hs - 0.5) * 0.08, x, y, 0.4);
L.p(x, y, spider_tint(G, c, x, y, 0.45));
}
}
for (let dx = -9; dx <= 9; dx++) { if (spider_hash(dx, 0, 741) < 0.3) continue; bristle(X(dx), fy + (ry + 2) * sc + (Math.abs(dx) > 6 ? -1 : 0), 2 + (spider_hash(dx, 1, 742) < 0.4 ? 1 : 0), 1, 0.75); }
for (let dy = -4; dy <= 2; dy++) bristle(X(0), fy + dy * sc, 1, 1, 0.5 + (dy & 1) * 0.15);
for (const s of [-1, 1]) {
for (let k = -3; k <= 3; k++) { const dx = s * gs + k * 1.15; if (spider_hash(k, s, 743) < 0.3) continue; bristle(X(dx), fy - (gr + 1.2) * sc - Math.max(0, s * k) * 0.4 + Math.max(0, -s * k) * 0.2, 2, -1, 0.55, s * 0.4); }
for (let k = -1; k <= 1; k++) bristle(X(s * 11 + k), fy - 9.6 * sc, 1 + (k & 1), -1, 0.5);
}
const gl = o.glow || [1, 1, 1], lk = (o.look || 0) * 0.3;          // gl: how lit each group is (row, crown, great); lk: the stare shifts
const E = (dx, dy, r, g, hood, sh = 0) => spider_eye(L, G, X(dx), fy + dy * sc, R(dx, r), g, { sx: SX(dx), gx: (dx < 0 ? 0.1 : -0.1) - sh, hood, hoodTilt: (dx < 0 ? 0.22 : -0.22) + (o.tilt || 0) });
E(-2.3, ry, 1.2, 0.22 * gl[0]); E(2.3, ry, 1.2, 0.22 * gl[0]);           // the row of four under them
E(-6.4, ry - 0.5, 1.15, 0.2 * gl[0]); E(6.4, ry - 0.5, 1.15, 0.2 * gl[0]);
E(-11.4, -5.6, 1.9, 0.3 * gl[1]); E(11.4, -5.6, 1.9, 0.3 * gl[1]);       // the pair up and out on the crown
E(-gs, 0, gr, gl[2], 1, lk); E(gs, 0, gr, gl[2], 1, lk);                // the great pair, under a heavy brow
}
function spider_vignette(L, k = 0.3, fx = L.w / 2, fy = 62) {
const W = L.w, H = L.h, hw = Math.max(W / 2, 168);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dx = (x + 0.5 - fx) / hw, dy = (y + 0.5 - fy) / 80, f = dx * dx * 0.75 + dy * dy * 0.5;
if (f < 0.12) continue;
const i = y * W + x; if (L.d[i]) L.d[i] = spider_mix(L.d[i], '#04030a', k * Math.min(1, Math.pow(f - 0.12, 1.2) * 1.4));
}
}
function spider_geomAB(W, H) {
const cx = Math.round(W / 2), P = spider_P;
const sx0 = cx - 8, sx1 = cx - 96;
const cone = (x, y) => { const f = (y + 10) / 130, ax = sx0 + (sx1 - sx0) * f, w = 20 + 14 * f, d = (x + 0.5 - ax) / w; return Math.exp(-d * d) * (0.95 - 0.25 * f) * (y < 72 ? 1 : Math.max(0, 1 - (y - 72) / 18)); };
const lights = [
{ x: cx + 50, y: 50, z: 24, rad: 72, k: 1.1, col: P.WARM, cap: 0.22, ts: 0.22 },                                  // the lamp on its thread (key)
{ x: cx - 60, y: -150, z: 60, cone, k: 0.62, col: '#9cbcd8', cap: 0.2, ts: 0.26, body: 0.6, bodyCol: '#a8c4dc', bodyCap: 0.12 },  // the shaft
{ x: cx, y: 64, z: 3, rad: 7, k: 0.02, col: '#5cb898', cap: 0.06, ts: 0.3, bodyCol: '#4ea888', bodyCap: 0.06 },     // her eyes' shine
];
for (const [u, y] of [[-112, 50], [114, 48], [-232, 49], [226, 47]]) if (cx + u > -30 && cx + u < W + 30) lights.push({ x: cx + u, y, rad: Math.abs(u) < 150 ? 26 : 21, k: Math.abs(u) < 150 ? 0.6 : 0.5, col: P.WARM, cap: 0.16, ts: 0.16 });
const G = spider_geom(W, H, cx, lights, 0.38);
G.FY = 84; G.CT = 96; G.sx0 = sx0; G.sx1 = sx1;
G.posts = [-102, 94];                                     // the near set's posts (left edges, from cx), 8 wide
G.her = { rimRad: 400, rimK: 0.3, warm: '#b08058', rim: '#a8c8e4' };
G.bl = new Float32Array(H); G.br = new Float32Array(H);
for (let y = 0; y < H; y++) {
let hw = 104 + 7 * Math.sin(y * 0.11 + 1) + 7 * (spider_vn(y * 0.16, 0.5, 991) - 0.5);
if (y < 16) hw = 74 + (hw - 74) * Math.pow(y / 16, 0.7) + 5 * (spider_vn(y * 0.4, 1.5, 992) - 0.5);
if (y > G.FY) hw = -1;
G.bl[y] = cx - hw - 3 * (spider_vn(y * 0.3, 2.5, 993) - 0.5); G.br[y] = cx + hw + 3 * (spider_vn(y * 0.3, 3.5, 994) - 0.5);
}
return G;
}
function spider_inAB(G, x, y) { y = Math.floor(y); return y >= 0 && y < G.H && x + 0.5 > G.bl[y] && x + 0.5 < G.br[y]; }
function spider_hazeAB(y, H) { const f = spider_clamp(y / H); return mix(mix('#3a4c6a', '#141a2c', spider_clamp(f * 1.5)), '#05060b', spider_clamp((f - 0.5) * 1.6)); }
function spider_chasmAB(L, G) {
const P = spider_P, W = G.W, H = G.H, cx = G.cx, inn = (x, y) => spider_inAB(G, x, y);
const Gc = Object.assign({}, G, { lights: [G.lights[1]], tab: [G.tab[1]] });
spider_wall(L, Gc, 0, W, 0, G.FY + 1, { bands: u => spider_bands(u * 0.8, 1.25, -18), seed: 4, mask: inn });
const cliffs = [[64, 0.58, 905, 0.3], [84, 0.36, 906, 0.18]];
for (let y = 0; y <= G.FY; y++) {
const hz = spider_hazeAB(y, H);
for (let x = 0; x < W; x++) {
if (!inn(x, y)) continue;
const i = y * W + x, sh = spider_at(G, 1, x, y), base = L.d[i] || '#000000', au = Math.abs(x + 0.5 - cx), sd = x < cx ? 0 : 1;
let c = spider_mix(base, hz, 0.66), layer = -1, de = 0;
cliffs.forEach(([off, , seed], k) => {
const e = off + 9 * Math.sin(y * (0.07 + k * 0.02) + sd * 3 + k) + 7 * spider_vn(y * 0.1, sd * 5 + k, seed) - (y > 60 ? (y - 60) * (0.5 - k * 0.2) : 0);
if (au > e) { layer = k; de = au - e; }
});
if (layer >= 0) {
const [, hzk] = cliffs[layer];
c = spider_mix(spider_mix(base, '#05060a', 0.2 + layer * 0.15), hz, hzk);
if (de < 1.3) c = spider_mix(c, '#a8c0d8', (layer ? 0.32 : 0.22) * (1.2 - y / H));
else if (de < 3) c = spider_mix(c, '#000000', 0.15);
}
c = spider_mix(c, '#b0cce6', Math.min(0.62, sh * (layer >= 0 ? 0.25 : 0.62)));
L.d[i] = c;
}
}
for (let y = G.FY - 6; y <= G.FY; y++) for (let x = 0; x < W; x++) if (inn(x, y)) L.d[y * W + x] = spider_mix(L.d[y * W + x], '#04050a', 0.2 + 0.1 * (y - G.FY + 6));
}
function spider_galleryAB(L, G) {
const P = spider_P, W = G.W, H = G.H, cx = G.cx, FY = G.FY;
spider_wall(L, G, 0, W, 0, FY, { mask: (x, y) => !spider_inAB(G, x, y) });
for (let y = 0; y <= FY; y++) for (let x = 0; x < W; x++) {
if (spider_inAB(G, x, y)) continue;
const dl = Math.abs(x + 0.5 - G.bl[y]), dr = Math.abs(x + 0.5 - G.br[y]), d = Math.min(dl, dr);
if (d > 3.5 || G.bl[y] > G.br[y]) continue;
const i = y * W + x, left = dl < dr;
if (!L.d[i]) continue;
if (d < 1.2) L.d[i] = spider_mix(L.d[i], left ? '#8aa6c0' : '#c89a68', left ? 0.42 : 0.3 + 0.6 * spider_at(G, 0, x, y));
else if (d < 2.4) L.d[i] = spider_mix(L.d[i], '#000000', 0.35);
}
for (let x = 0; x < W; x++) {
const u = x - cx, ry = 3 + 2.2 * spider_vn(u * 0.07, 0.5, 51) + 1.2 * Math.sin(u * 0.19);
for (let y = 0; y < ry; y++) if (!spider_inAB(G, x, y)) L.p(x, y, spider_q(P.HUMUS, (0.24 + 0.1 * spider_vn(u * 0.3, y * 0.3, 52)) * spider_lit(G, x, y), x, y, 0.4));
}
for (const [pts, seed] of [[[[-180, 66], [-160, 56], [-140, 50], [-122, 40]], 11], [[[-300, 60], [-270, 48], [-240, 50], [-205, 36]], 19], [[[184, 72], [214, 60], [236, 62], [270, 44]], 27]]) {
for (let s = 0; s + 1 < pts.length; s++) {
const [u0, y0] = pts[s], [u1, y1] = pts[s + 1], n = Math.ceil(Math.abs(u1 - u0));
for (let i = 0; i <= n; i++) {
const f = i / n, u = u0 + (u1 - u0) * f, x = Math.round(cx + u), y = Math.round(y0 + (y1 - y0) * f + 0.9 * Math.sin((u + seed) * 0.5));
const rich = spider_vn(u * 0.18 + seed, 0.5, 60); if (rich < 0.3 || !L.g(x, y) || spider_inAB(G, x, y)) continue;
L.p(x, y, spider_col(G, P.QTZ, 0.3 + rich * 0.2, x, y, 0.3)); L.p(x, y + 1, mix(L.g(x, y + 1), '#000000', 0.35));
if (spider_hash(Math.round(u) + seed, 0, 61) < 0.3 * rich) L.p(x, y, spider_col(G, P.GOLD, 0.7, x, y, 0.2));
}
}
}
}
function spider_timberAB(L, G) {
const P = spider_P, W = G.W, cx = G.cx, [pl, pr] = G.posts;
const T = Layer(W, G.H);
spider_post(T, G, cx + pl, 14, 87, 8, 3); spider_post(T, G, cx + pr, 14, 87, 8, 6);
const half = (xa, xb, dir) => {
for (let x = Math.min(xa, xb); x <= Math.max(xa, xb); x++) {
const f = Math.abs(x - xa) / Math.abs(xb - xa), sag = Math.round(f * f * 6), h = 7 - Math.round(f > 0.85 ? (f - 0.85) * 14 : 0);
for (let j = 0; j < h; j++) {
const y = 9 + sag + j, ny = (j + 0.5) / 7 * 2 - 1;
let v = 0.4 + 0.26 * ny - 0.16 * ny * ny + (spider_vn(x * 0.12, j * 0.9, 74) - 0.5) * 0.18;
if (j === 0) v -= 0.12;
T.p(x, y, spider_col(G, P.TIMB, v, x, y, 0.4));
}
if (f > 0.92) for (let s = 0; s < 3; s++) if (spider_hash(x, s, 995) < 0.5) T.p(x + dir * (s + 1), 9 + sag + 2 + s * 2, spider_col(G, P.TIMB, 0.62, x, 12, 0.3));
}
};
half(cx + pl - 8, cx - 60, 1); half(cx + pr + 15, cx + 58, -1);
T.outlineSel(0.7, P.OUT);
spider_poles(L, G, cx + pl - 14, cx - 80, 9); spider_poles(L, G, cx + 76, cx + pr + 22, 9);
spider_over(L, T);
for (const u0 of [-262, 196]) if (cx + u0 + 70 > 0 && cx + u0 - 70 < W) {
spider_poles(L, G, cx + u0 - 6, cx + u0 + 70, 9); spider_cap(L, G, cx + u0 - 7, cx + u0 + 71, 9, 7);
spider_post(L, G, cx + u0, 16, 87, 8, u0 & 7); spider_post(L, G, cx + u0 + 56, 16, 87, 8, 5);
}
const roots = [[-112, 8, 12], [-96, 8, 9], [-58, 9, 16], [-50, 9, 10], [42, 9, 14], [58, 9, 9], [100, 8, 16], [118, 6, 10], [-176, 6, 12], [-190, 6, 22], [178, 6, 18], [236, 6, 24], [-232, 15, 14]];
roots.forEach(([u, y, len], i) => { if (cx + u > -4 && cx + u < W + 4) spider_root(L, G, cx + u, y + 6 * (Math.abs(u) < 70 ? 1 : 0), len, i * 13 + 5); });
}
function spider_roomAB(W, H, G) {
const P = spider_P, L = Layer(W, H), cx = G.cx;
spider_chasmAB(L, G);
spider_galleryAB(L, G);
spider_floorA(L, G);
const PR = Layer(W, H);
spider_tubA(PR, G, cx + 114, cx + 154);
{
const sb = cx - 124;
for (const [a0, a1] of [[[sb - 1, 78], [sb - 13, 48]], [[cx - 134, 88], [cx - 118, 56]]]) {
const n = Math.max(Math.abs(a1[0] - a0[0]), Math.abs(a1[1] - a0[1]));
for (let s = 0; s <= n; s++) { const x = Math.round(a0[0] + (a1[0] - a0[0]) * s / n), y = Math.round(a0[1] + (a1[1] - a0[1]) * s / n); PR.p(x, y, spider_col(G, P.TIMB, 0.62, x, y, 0.2)).p(x + 1, y, spider_col(G, P.TIMB, 0.9, x + 1, y, 0.2)); }
}
for (let y = 77; y <= 88; y++) { const hw = y < 80 ? 1 + (y - 77) : y > 85 ? 4 - (y - 85) : 4; for (let x = sb - hw; x <= sb + hw; x++) PR.p(x, y, spider_col(G, spider_hash(x >> 1, y >> 1, 142) < 0.35 ? P.RUST : P.IRON, 0.46 + (x - sb) * 0.06, x, y, 0.3)); }
const hx = cx - 117, hy = 56;
for (let dx = -10; dx <= 11; dx++) { const dy = Math.round(Math.abs(dx) * 0.28) - 1; PR.p(hx + dx, hy + dy, spider_col(G, P.IRON, 0.75 - Math.abs(dx) * 0.02, hx + dx, hy + dy, 0.2)).p(hx + dx, hy + dy + 1, spider_col(G, P.IRON, 0.35, hx + dx, hy + dy + 1, 0.2)); }
}
spider_cocoon(PR, G, [[cx - 166, 86], [cx - 167, 72], [cx - 162, 66], [cx - 148, 65], [cx - 143, 70], [cx - 142, 86]], 0.7, 5, P.SAC, 0.42);
if (cx - 200 > -20) spider_cocoon(PR, G, [[cx - 232, 87], [cx - 234, 70], [cx - 226, 62], [cx - 214, 64], [cx - 210, 76], [cx - 212, 87]], -0.6, 7, P.SAC, 0.42);
if (cx + 190 < W + 20) spider_cocoon(PR, G, [[cx + 214, 87], [cx + 213, 74], [cx + 220, 66], [cx + 236, 67], [cx + 242, 78], [cx + 240, 87]], 0.4, 9, P.SAC, 0.42);
PR.outlineSel(0.7, P.OUT);
spider_over(L, PR);
spider_timberAB(L, G);
for (const l of G.lights.slice(3)) spider_candle(L, Math.round(l.x), Math.round(l.y), l.x < cx ? -1 : 1);
return L;
}
function spider_floorA(L, G) {
const P = spider_P, W = G.W, cx = G.cx, FY = G.FY, CT = G.CT;
for (let y = FY; y < CT; y++) for (let x = 0; x < W; x++) {
const u = x - cx, dpt = (y - FY) / (CT - FY);
let a = 0.44 + 0.1 * dpt + 0.12 * (spider_vn(u * 0.18, y * 0.7, 101) - 0.5);
if (spider_hash(u, y, 102) < 0.05) a += 0.18;
if (y === FY) a = 0.26;
L.p(x, y, spider_col(G, P.FLOOR, a, x, y));
}
for (let us = -400; us <= 400; us += 9) for (let y = 87; y <= 94; y++) {
const x = Math.round(cx + us * (1 - (94 - y) * 0.011));
if (x < -2 || x > W + 2) continue;
for (let i = 0; i < 3; i++) L.p(x + i, y, spider_col(G, P.TIMB, i === 0 ? 0.5 : i === 2 ? 0.2 : 0.34, x + i, y, 0.3));
}
for (const [ry, hi] of [[88, 0.55], [92, 0.75]]) for (let x = 0; x < W; x++) {
L.p(x, ry, spider_col(G, P.IRON, hi + 0.15 * spider_at(G, 0, x, ry), x, ry, 0.3));
L.p(x, ry + 1, spider_col(G, P.RUST, 0.32, x, ry + 1, 0.3));
L.p(x, ry + 2, spider_col(G, P.FLOOR, 0.14, x, ry + 2));
}
}
function spider_tubA(L, G, x0, x1) {
const P = spider_P, top = 69, bot = 85;
for (let y = top; y <= bot; y++) for (let x = x0; x <= x1; x++) {
const e = (y - top) / (bot - top) * 4;
if (x < x0 + e || x > x1 - e) continue;
const i = x - x0 - e, wdt = x1 - x0 - 2 * e, f = i / wdt;
let v = 0.5 - f * 0.22 - (y - top) * 0.008;
if (i < 1) v = 0.62; if (f > 0.97) v = 0.2;
if (y === top + 2 || y === bot - 2) v += 0.12;
const rs = spider_vn(x * 0.35, y * 0.35, 111);
L.p(x, y, rs > 0.62 ? spider_col(G, P.RUST, v + 0.08, x, y) : spider_col(G, P.IRON, v * 0.85, x, y));
}
for (let x = x0 - 1; x <= x1 + 1; x++) { L.p(x, top - 1, spider_col(G, P.IRON, 0.8, x, top - 1)); L.p(x, top, spider_col(G, P.IRON, 0.42, x, top)); }
for (const wx of [x0 + 8, x1 - 8]) {
for (let y = 84; y <= 92; y++) for (let x = wx - 4; x <= wx + 4; x++) {
const d = Math.hypot(x + 0.5 - wx - 0.5, y + 0.5 - 88.5);
if (d > 4.4) continue;
let v = d > 3.4 ? 0.5 : d < 1.2 ? 0.55 : 0.2;
if (d > 3.4 && (x < wx || y < 88)) v = 0.66;
L.p(x, y, spider_col(G, P.IRON, v, x, y, 0.2));
}
}
const m = [];
for (let i = 0; i <= 12; i++) { const f = i / 12, x = x0 - 1 + (x1 - x0 + 2) * f; m.push([x, top + 1 - (9 * Math.sin(Math.PI * f) + 2 * spider_vn(f * 4, 0, 112))]); }
m.push([x1 - 2, top + 6], [x1 - 6, top + 9], [x0 + 8, top + 8], [x0 + 1, top + 4]);
spider_cocoon(L, G, m, 0.5, 3, spider_P.SAC, 0.46);
}
function spider_markA(u, v) {
const au = Math.abs(u), f = spider_clamp((v + 0.95) / 1.5);
if (f <= 0 || f >= 1) return 0;
const wf = 0.46 * Math.pow(Math.sin(Math.PI * f), 0.6) * (0.7 + 0.3 * f) + 0.035 * Math.sin(v * 17 + 1);
if (au > wf) return 0;
if (au > wf - 0.075) return 3;
if (v > 0.1 && au < 0.075 * Math.sin(Math.PI * spider_clamp((v - 0.1) / 0.45)) + 0.012) return 2;
for (const v0 of [0.08, -0.2, -0.46]) { const d = v - (v0 - 1.0 * au); if (d > 0 && d < 0.09) return 2; }
return 1;
}
function spider_counterA(W, H, G) {
const P = spider_P, L = Layer(W, H), cx = G.cx, CT = G.CT;
for (let y = CT; y < H; y++) for (let x = 0; x < W; x++) {
const u = x - cx;
let v;
if (y < CT + 4) { v = 0.62 + (y - CT) * 0.03 + 0.1 * (spider_vn(u * 0.06, y * 1.2, 801) - 0.5); if (spider_hash(u, y, 802) < 0.05) v -= 0.12; }
else if (y === CT + 4) v = 0.9;
else if (y === CT + 5) v = 0.55;
else {
const gr = spider_vn(u * 0.03, y * 0.55, 803);
v = 0.46 - (y - CT - 6) * 0.012 + (gr - 0.5) * 0.18;
if (Math.abs(spider_vn(u * 0.02, y * 0.3, 804) - 0.5) < 0.012) v = 0.2;            // a check in the timber
if (Math.abs(((u + 1000) % 97) - 48) < 0.6 && y > CT + 6) v -= 0.12;            // butt joints
}
const lit = 0.55 + 0.7 * Math.exp(-Math.hypot(x - G.lights[0].x, (y - G.lights[0].y) * 0.7) / 80);
L.p(x, y, spider_tint(G, spider_q(P.TIMB, v * lit, x, y, 0.4), x, y, 0.8));
}
for (let u = -1000 + 48; u < 1000; u += 97) { const x = cx + u; if (x < -4 || x > W + 4) continue; L.rect(x - 3, CT + 9, 7, 1, spider_col(G, P.IRON, 0.6, x, CT + 9)).rect(x - 3, CT + 10, 7, 1, spider_col(G, P.RUST, 0.3, x, CT + 10)); L.p(x - 3, CT + 11, spider_col(G, P.IRON, 0.4, x, CT + 11)).p(x + 3, CT + 11, spider_col(G, P.IRON, 0.4, x, CT + 11)); }
const V = spider_veil(W, H);
for (const [u0, u1, y0, y1] of [[-170, -60, CT + 1, CT + 3], [-120, -20, CT + 2, CT + 1], [40, 170, CT + 1, CT + 2], [70, 150, CT + 3, CT + 1], [-250, -150, CT + 1, CT + 2], [160, 260, CT + 2, CT + 1]])
spider_thread(V, cx + u0, y0, cx + u1, y1, 1, 0.55, 0.4, 0.12, u0);
{ // the torn sheet: fibres hanging straight down, ragged at the foot
for (let x = cx - 30; x <= cx + 28; x++) {
const e = Math.min(x - (cx - 30), cx + 28 - x), hang = Math.min(e * 1.5 + 2, 9 + 7 * spider_vn(x * 0.25, 0, 805) + (spider_hash(x, 0, 806) < 0.3 ? 3 : 0));
for (let y = CT + 3; y < CT + 4 + hang; y++) {
const fib = spider_vn(x * 0.8, y * 0.08, 807), f = (y - CT - 3) / hang;
if (spider_vn(x * 0.1, y * 0.15, 808) < 0.28) continue;                             // torn holes
spider_vp(V, x, y, (0.1 + 0.3 * fib) * (1 - 0.7 * f), fib > 0.75 ? 0.3 : 0);
}
}
}
spider_lay(L, G, V, { bright: 1.1 });
return L;
}
function spider_waresA(W, H, G) {
const P = spider_P, L = Layer(W, H), cx = G.cx, CT = G.CT;
spider_cocoon(L, G, [[cx - 70, CT], [cx - 71, CT - 9], [cx - 68, CT - 12], [cx - 67, CT - 16], [cx - 65, CT - 16], [cx - 64, CT - 12], [cx - 61, CT - 9], [cx - 61, CT]], 0.9, 11, P.SAC, 0.5);
L.rect(cx - 67, CT - 18, 3, 2, spider_col(G, P.CLOTH, 0.6, cx - 66, CT - 18));      // its cork
spider_cocoon(L, G, [[cx - 96, CT], [cx - 98, CT - 5], [cx - 94, CT - 10], [cx - 86, CT - 11], [cx - 81, CT - 6], [cx - 82, CT]], 0.3, 12, P.SAC, 0.5);
spider_stone(L, cx - 90, CT - 6, 3);
spider_tile(L, G, cx - 124, CT - 7, 'S'); spider_tile(L, G, cx - 117, CT - 7, 'I');
for (let k = 0; k < 3; k++) for (let x = cx - 125; x <= cx - 110; x++) { const y = CT - 6 + k * 2 + Math.round((x - cx + 125) * 0.08); if ((x + k) % 4) L.p(x, y, spider_q(P.SILK, 0.75, x, y)); }
spider_cocoon(L, G, [[cx + 36, CT], [cx + 35, CT - 5], [cx + 40, CT - 7], [cx + 60, CT - 7], [cx + 64, CT - 4], [cx + 63, CT]], 0.2, 13, P.SAC, 0.5);
for (const [dx, dy, r] of [[0, -2, 1], [4, -1, 1], [2, -4, 1], [7, -1, 0], [-3, -1, 0]]) spider_nugget(L, G, cx + 80 + dx, CT + dy, r);
for (let k = 0; k < 6; k++) { const x0 = cx + 75 + k * 3; L.line(x0, CT - 6, x0 + 3, CT - 1, spider_q(P.SILK, 0.7, x0, CT)); }
spider_cocoon(L, G, [[cx + 98, CT], [cx + 97, CT - 6], [cx + 101, CT - 9], [cx + 106, CT - 8], [cx + 108, CT - 3], [cx + 107, CT]], 1.2, 14, P.CLOTH, 0.55);
spider_stone(L, cx + 110, CT - 2, 0); spider_stone(L, cx + 114, CT - 1, 4);
if (cx - 170 > 0) { spider_cocoon(L, G, [[cx - 200, CT], [cx - 202, CT - 8], [cx - 190, CT - 12], [cx - 178, CT - 8], [cx - 180, CT]], 0.5, 15, P.SAC, 0.5); spider_tile(L, G, cx - 168, CT - 7, 'E'); }
if (cx + 150 < W) { spider_cocoon(L, G, [[cx + 160, CT], [cx + 160, CT - 10], [cx + 170, CT - 14], [cx + 182, CT - 10], [cx + 182, CT]], -0.5, 16, P.SAC, 0.5); for (const [dx, dy, r] of [[30, -1, 1], [34, -1, 0]]) spider_nugget(L, G, cx + 160 + dx, CT + dy, r); }
L.outlineSel(0.72, P.OUT);
return L;
}
const spider_TIMES = { enter: 6600 };
const spider_C = { bg: new Map(), part: new Map(), warm: new Set() };
function spider_get(key, fn) { let v = spider_C.part.get(key); if (v === undefined) { v = fn(); spider_C.part.set(key, v); } return v; }
function spider_ease(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
function spider_seg(v, a, b) { return v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); }
function spider_bump(v, a, b) { return v <= a || v >= b ? 0 : Math.sin(Math.PI * (v - a) / (b - a)); }
function spider_vigMap(W, H, fx, k = 0.32, fy = 62) {
const v = new Float32Array(W * H), hw = Math.max(W / 2, 168);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dx = (x + 0.5 - fx) / hw, dy = (y + 0.5 - fy) / 80, f = dx * dx * 0.75 + dy * dy * 0.5;
v[y * W + x] = f < 0.12 ? 0 : k * Math.min(1, Math.pow(f - 0.12, 1.2) * 1.4);
}
return v;
}
function spider_spr(L, vig, box) {
const W = L.w, H = L.h, b = box || [0, 0, W - 1, H - 1], xs = [], ys = [], cs = [];
for (let y = Math.max(0, b[1]); y <= Math.min(H - 1, b[3]); y++) for (let x = Math.max(0, b[0]); x <= Math.min(W - 1, b[2]); x++) {
const i = y * W + x, c = L.d[i]; if (!c) continue;
xs.push(x); ys.push(y); cs.push(vig && vig[i] > 0 ? spider_mix(c, '#04030a', vig[i]) : c);
}
return { xs, ys, cs };
}
function spider_blit(d, W, H, s, dx = 0, dy = 0, y0 = 0, y1 = H - 1) {
const xs = s.xs, ys = s.ys, cs = s.cs;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x < 0 || x >= W || y < y0 || y > y1) continue; d[y * W + x] = cs[k]; }
}
const spider_SILM = new WeakMap();
function spider_silOf(s) { let v = spider_SILM.get(s); if (!v) { v = { xs: s.xs, ys: s.ys, cs: s.cs.map(c => spider_mix(c, '#05060b', 0.8)) }; spider_SILM.set(s, v); } return v; }
function spider_glowB(L, x0, y0, r0, r1, k, col, sy, b) {
const ya = Math.max(0, Math.floor(y0 - r1), b ? b[1] : 0), yb = Math.min(L.h - 1, y0 + r1, b ? b[3] : 1e9);
const xa = Math.max(0, Math.floor(x0 - r1), b ? b[0] : 0), xb = Math.min(L.w - 1, x0 + r1, b ? b[2] : 1e9);
for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
const i = y * L.w + x; if (!L.d[i]) continue;
const dd = Math.hypot(x + 0.5 - x0, (y + 0.5 - y0) * sy);
if (dd < r0 || dd > r1) continue;
if (dd > (r0 + r1) / 2 && !dith(x, y)) continue;
L.d[i] = spider_mix(L.d[i], col, k * (1 - 0.5 * (dd - r0) / (r1 - r0)));
}
}
function spider_lampGlow(L, G, b = null) {
const lx = Math.round(G.lights[0].x), ly = Math.round(G.lights[0].y);
spider_glowB(L, lx + 0.5, ly + 0.5, 4, 17, 0.14, '#ffb050', 1.1, b);
spider_glowB(L, lx + 0.5, ly + 0.5, 12, 44, 0.07, '#ff9a48', 1.1, b);
spider_glowB(L, lx + 0.5, G.CT + 2.5, 0, 66, 0.14, '#ffa050', 2.4, b);
}
function spider_silkStatic(W, H, G) {
const V = spider_veil(W, H), cx = G.cx;
for (const [ax, ay, bx, by, sag] of [[cx - 62, 14, cx - 20, 20, 2], [cx + 60, 14, cx + 20, 20, 2]]) spider_thread(V, ax, ay, bx, by, sag, 0.55, 0.4, 0.06, ax + by);
for (const px of [cx + G.posts[0], cx + G.posts[1]]) for (let k = 0; k < 7; k++) { const y0 = 20 + k * 9 + (px & 3); spider_thread(V, px - 1, y0, px + 9, y0 + 3, 1, 0.55, 0.35, 0, px + k); }
spider_tangle(V, cx + 110, 58, cx + 158, 70, 10, 0.5, 7, 0.3);
spider_tangle(V, cx - 176, 62, cx - 112, 84, 12, 0.45, 9, 0.2);
return V;
}
function spider_silkGroups(W, H, G) {
const cx = G.cx, gs = [];
const vault = (y0, y1, sag, a, seed, xl, xr, ribs) => {
const V = spider_veil(W, H), top = [], bot = [];
for (let i = 0; i <= 18; i++) { const f = i / 18, x = xl + (xr - xl) * f; top.push([x, y0 + (y1 - y0) * f + sag * 0.5 * 4 * f * (1 - f)]); bot.push([x, y0 + (y1 - y0) * f + sag * 4 * f * (1 - f)]); }
spider_sheet(V, top.concat(bot.reverse()), a, 1.2, seed, 0.3, 0.4);
for (let k = 0; k < ribs; k++) { const sg = sag * (0.5 + 0.5 * k / (ribs - 1)); spider_thread(V, xl, y0 + k * 0.6, xr, y1 + k * 0.6, sg, k === ribs - 1 ? 0.9 : 0.6, k === ribs - 1 ? 0.8 : 0.45, k === ribs - 1 ? 0 : 0.12, seed + k); }
for (let k = 1; k < 8; k++) { const f = k / 8, x = xl + (xr - xl) * f, y = y0 + (y1 - y0) * f + sag * 4 * f * (1 - f); spider_thread(V, x, y, x + (spider_hash(k, seed, 9) - 0.5) * 8, y + 6 + spider_hash(k, seed, 10) * 16, 0, 0.45, 0.3, 0.25, k + seed); }
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!spider_inAB(G, x, y)) { V.a[y * W + x] = 0; V.b[y * W + x] = 0; }
gs.push({ V, xl, xr, amp: 1 });
};
vault(6, 5, 10, 0.25, 1, cx - 66, cx + 64, 3);
vault(22, 24, 16, 0.32, 2, cx - 84, cx + 84, 3);
vault(12, 14, 34, 0.42, 3, cx - 104, cx + 104, 4);
vault(40, 36, 30, 0.5, 4, cx - 110, cx + 110, 4);
const ham = (xa, ya, xb, yb, sag, seed, extra) => {
const V = spider_veil(W, H), top = [], bot = [];
for (let i = 0; i <= 12; i++) { const f = i / 12; top.push([xa + (xb - xa) * f, ya + (yb - ya) * f + sag * 0.35 * 4 * f * (1 - f)]); bot.push([xa + (xb - xa) * f, ya + (yb - ya) * f + sag * 4 * f * (1 - f)]); }
spider_sheet(V, top.concat(bot.reverse()), 0.62, 0.06, seed, 0.16, 0.5);
spider_thread(V, xa, ya, xb, yb, sag, 0.8, 0.7, 0, seed);
spider_thread(V, xa, ya, xb, yb, sag * 0.35, 0.55, 0.35, 0.1, seed + 1);
gs.push({ V, xl: Math.min(xa, xb), xr: Math.max(xa, xb), amp: 0.8, extra });
};
const sacs = (L, list, young, big) => {
const P = spider_P, S = Layer(W, H);
for (const [x, y, rx, ry, sd, torn] of list) { for (let yy = y - ry - 5; yy < y - ry; yy++) S.p(x, yy, spider_q(P.SILK, 0.55, x, yy)); spider_sac(S, G, x, y, rx, ry, sd, torn); }
S.outlineSel(0.75, P.OUT); spider_over(L, S);
for (const [x, y] of young) spider_ling(L, G, x, y, 1, -1, 0.6);
for (const [x, y, s, d] of big) spider_ling(L, G, x, y, s, d, 0.5, 0, { ol: 0.6 });
};
ham(cx + G.posts[0], 36, cx - 168, 40, 10, 3, L => sacs(L, [[cx - 124, 52, 4.4, 5.2, 1, 0], [cx - 133, 56, 3.2, 3.8, 2, 0], [cx - 152, 53, 3.8, 4.4, 3, 1]], [[cx - 153, 50], [cx - 156, 54], [cx - 155, 58], [cx - 158, 63]], [[cx - 128, 40, 2, 1]]));
ham(cx + G.posts[1] + 8, 34, cx + 168, 38, 9, 4, L => sacs(L, [[cx + 128, 51, 4, 4.8, 4, 0], [cx + 137, 55, 3, 3.6, 5, 0]], [], [[cx + 126, 38, 2, -1], [cx + 140, 40, 3, 1]]));
if (cx - 200 > -40) ham(cx - 196, 52, cx - 268, 56, 10, 5);
if (cx + 190 < W + 40) ham(cx + 200, 50, cx + 262, 56, 10, 6);
return gs;
}
function spider_groupSpr(room, G, g, vig) {
const W = G.W, H = G.H, T = Layer(W, H);
for (let i = 0; i < W * H; i++) T.d[i] = room.d[i];
spider_lay(T, G, g.V, { bright: 1.05 });
if (g.extra) g.extra(T);
const idx = []; let x0 = W, y0 = H, x1 = 0, y1 = 0;
for (let i = 0; i < W * H; i++) if (T.d[i] !== room.d[i]) { idx.push(i); const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
spider_lampGlow(T, G, [x0, y0, x1, y1]);
const xs = [], ys = [], cs = [], ws = [];
for (const i of idx) {
const x = i % W, y = (i / W) | 0;
xs.push(x); ys.push(y); cs.push(vig[i] > 0 ? spider_mix(T.d[i], '#04030a', vig[i]) : T.d[i]);
ws.push(g.amp * Math.sin(Math.PI * spider_clamp((x + 0.5 - g.xl) / (g.xr - g.xl))));
}
return { xs, ys, cs, ws };
}
function spider_postSacs(L, G) {
const cx = G.cx, P = spider_P, S = Layer(G.W, G.H), [pl, pr] = G.posts;
for (const [x, y, rx, ry, sd] of [[cx + pl + 4, 76, 3.6, 4.2, 7], [cx + pl + 3, 67, 3, 3.6, 8], [cx + pr + 4, 74, 3.4, 4, 9]]) spider_sac(S, G, x, y, rx, ry, sd, 0);
S.outlineSel(0.75, P.OUT);
spider_over(L, S);
}
const spider_WARES = [[-130, -108], [-100, -78], [-74, -58], [33, 66], [72, 92], [95, 118], [-205, -160], [155, 200]];
const spider_YOUNG = [[-52, 3, 3, -1], [-60, 8, 2, -1], [-44, 12, 2, 1], [-140, 3, 3, 1], [120, 2, 3, -1], [26, 7, 2, 1], [70, -9, 2, 1], [-31, -3, 2, -1], [-37, -1, 1, -1], [-41, -4, 2, -1], [-45, 0, 1, -1], [-35, 2, 1, -1], [-39, 4, 1, -1], [-48, -2, 1, -1]];
function spider_bg(W, H) {
const key = W + '|' + H; let B = spider_C.bg.get(key); if (B) return B;
const P = spider_P, G = spider_geomAB(W, H), cx = G.cx, CT = G.CT;
G.drops = [[cx - 90, 6, 30], [cx - 78, 24, 44], [cx - 66, 40, 66], [cx - 84, 52, 74], [cx + 70, 10, 34], [cx + 82, 30, 52], [cx + 64, 50, 70], [cx - 52, 4, 16], [cx + 54, 4, 20]]
.filter(([x, , y1]) => spider_inAB(G, x, y1) && spider_inAB(G, x, y1 + 3));
const vig = spider_vigMap(W, H, cx);
const room = spider_roomAB(W, H, G);
spider_lay(room, G, spider_silkStatic(W, H, G), { bright: 1.05 });
spider_postSacs(room, G);
const groups = spider_silkGroups(W, H, G).map(g => spider_groupSpr(room, G, g, vig));
spider_lampGlow(room, G);
const counter = spider_counterA(W, H, G); spider_lampGlow(counter, G);
const base = new Array(W * H);
for (let i = 0; i < W * H; i++) { const c = counter.d[i] || room.d[i]; base[i] = vig[i] > 0 ? spider_mix(c, '#04030a', vig[i]) : c; }
const wl = spider_waresA(W, H, G); spider_lampGlow(wl, G);
const wares = spider_spr(wl, vig); wares.g = wares.xs.map(x => spider_WARES.findIndex(([a, b]) => x - cx >= a && x - cx <= b));
const lx = Math.round(G.lights[0].x), ly = Math.round(G.lights[0].y), LL = Layer(W, H);
spider_lamp(LL, G, lx, ly); spider_lampGlow(LL, G);
const lamp = spider_spr(LL, vig, [lx - 6, ly - 15, lx + 6, ly + 8]); lamp.xs = lamp.xs.map(x => x - lx); lamp.ys = lamp.ys.map(y => y - ly);
const rl = rnd(5), motes = [];
for (let i = 0; i < 26; i++) { const a = rl() * 6.28, dd = 6 + rl() * 34; motes.push([Math.round(lx + Math.cos(a) * dd), Math.round(ly + Math.sin(a) * dd * 0.8), 0.45 * (1 - dd / 44)]); }
const SL = Layer(W, H); spider_sac(SL, G, cx - 22, CT - 5, 6.2, 5.2, 9, -1); SL.outlineSel(0.75, P.OUT);
const sac = spider_spr(SL, vig);
const young = spider_YOUNG.map(([u, v, s, dir]) => { const YL = Layer(W, H), x = cx + u, y = CT + v; spider_ling(YL, G, x, y, s, dir, 0.7); const sp = spider_spr(YL, null, [x - 6, y - 6, x + 6, y + 6]); sp.x = x; sp.y = y; return sp; });
const drops = G.drops.map(([x, y0, y1]) => { const YL = Layer(W, H); spider_ling(YL, G, x, y1 + 2, spider_hash(x, y1, 931) < 0.6 ? 3 : 2, spider_hash(x, 0, 932) < 0.5 ? 1 : -1, 0.35 + 0.4 * spider_at(G, 1, x, y1), 0, { ol: 0.6 }); const sp = spider_spr(YL, vig, [x - 8, y1 - 6, x + 8, y1 + 10]); sp.x = x; sp.y0 = y0; sp.y1 = y1; return sp; });
const rm = rnd(17), smotes = [];
for (let i = 0; i < 30; i++) smotes.push([rm() * 84, (rm() - 0.5) * 40, 0.6 + rm() * 0.8]);
const gi = [], gw = [];
for (let y = 0; y < 70; y++) for (let x = Math.max(0, cx - 80); x < Math.min(W, cx + 80); x++) {
const w = Math.exp(-Math.pow((x - cx) / 36, 2)) * Math.max(0, 1 - y / 34) * 0.9 + 0.35 * spider_at(G, 1, x, y) * (spider_inAB(G, x, y) ? 1 : 0);
if (w > 0.02) { gi.push(y * W + x); gw.push(w); }
}
const gloom = { i: Int32Array.from(gi), w: Float32Array.from(gw) };
B = { G, vig, base, groups, wares, lamp, motes, sac, young, drops, smotes, gloom };
spider_C.bg.set(key, B);
return B;
}
const spider_LEGS = {
L: [[[-14, 54], [-34, 27], [-38, 25], [-50, 20], [-58, 16], [-62, 14]], [[-18, 59], [-54, 38], [-59, 40], [-76, 46], [-90, 50], [-95, 52]], [[-16, 64], [-46, 46], [-51, 49], [-62, 66], [-68, 82], [-68, 94]], [[-12, 68], [-27, 50], [-31, 52], [-37, 68], [-36, 85], [-32, 97]]],
R: [[[14, 54], [33, 26], [37, 24], [48, 19], [56, 15], [60, 13]], [[18, 59], [55, 39], [60, 41], [76, 46], [89, 49], [93, 51]], [[16, 64], [47, 47], [52, 50], [63, 67], [69, 83], [70, 94]], [[12, 68], [28, 48], [32, 50], [40, 63], [44, 78], [43, 88]]],
};
const spider_FOLD = [
[[-14, -4], [-27, -26], [-29, -24], [-27, -8], [-21, 1], [-16, 3]],
[[-18, 1], [-31, -12], [-33, -10], [-31, 5], [-24, 12], [-17, 14]],
[[-16, 6], [-29, 0], [-31, 2], [-27, 15], [-19, 21], [-12, 23]],
[[-12, 10], [-23, 9], [-25, 11], [-19, 21], [-11, 27], [-6, 28]],
];
const spider_REAR = { L: [[-12, 68], [-30, 52], [-34, 49], [-48, 37], [-58, 25], [-57, 17]], R: [[12, 68], [30, 52], [34, 49], [48, 37], [58, 25], [57, 17]] };
const spider_W0 = [2.2, 2.5, 2.9, 3.3], spider_SEED = { L: [2, 3, 3, 4], R: [11, 12, 13, 14] };
function spider_legPts(G, side, pair, st, by, yi) {
const cx = G.cx, m = side === 'L' ? 1 : -1, fx = 0.58 + 0.42 * Math.abs(Math.cos(yi * Math.PI / 4));
const fin = spider_LEGS[side][pair].map(([u, y]) => [cx + u, y]);
const fold = spider_FOLD[pair].map(([u, y]) => [cx + m * u * fx, 58 + by + y]);
const prox = [1, 0.7, 0.45, 0.2, 0, 0];
const lerp = (a, b, f) => a.map((p, j) => [p[0] + (b[j][0] - p[0]) * f, p[1] + (b[j][1] - p[1]) * f]);
if (st === 'fold') return fold;
if (st === 'jolt') return lerp(fold, fin, 0.3);
if (st === 'reach') { const lift = pair === 0 ? [0, 1, 2, 4, 6, 7] : [0, 2, 4, 7, 9, 10]; return lerp(fold, fin, 0.62).map((p, j) => [p[0], p[1] - lift[j]]); }
if (st === 'near') { const lift = pair === 0 ? [0, 0, 1, 1, 2, 2] : [0, 1, 1, 2, 3, 3]; return lerp(fold, fin, 0.9).map((p, j) => [p[0], p[1] - lift[j]]); }
const set = fin.map((p, j) => [p[0], p[1] + by * prox[j]]);
if (st === 'set') return set;
const rear = spider_REAR[side].map(([u, y], j) => [cx + u, y + by * prox[j]]);
if (st === 'rear1') return lerp(set, rear, 0.5).map((p, j) => [p[0], p[1] - [0, 0, 1, 3, 4, 4][j]]);
return rear;
}
function spider_part_leg(W, H, B, side, pair, st, by, yi) {
const yb = st === 'fold' || st === 'jolt' ? [0, 1, 2, 1, 0][yi] : 0;
return spider_get(['leg', W, H, side, pair, st, by, yb].join('|'), () => {
const G = B.G, L = spider_leg(W, H, G, spider_legPts(G, side, pair, st, by, yb), spider_W0[pair], { seed: spider_SEED[side][pair] });
spider_lampGlow(L, G, L.box);
return spider_spr(L, B.vig, L.box);
});
}
function spider_part_abdomen(W, H, B, by, b, yi) {
return spider_get(['abd', W, H, by, b, yi].join('|'), () => {
const P = spider_P, G = B.G, cx = G.cx, L = Layer(W, H), yaw = yi * Math.PI / 4, cy = Math.cos(yaw), sy = Math.sin(yaw);
const A = { x: cx, y: 33 + by - b * 0.25, rx: 30 * (0.88 + 0.12 * Math.abs(cy)) + b * 0.35, ry: 21 + b * 0.45 };
const mo = sy * 0.6, mw = (0.5 + 0.5 * Math.abs(cy)) * (cy < -0.5 ? 1.12 : 1);
for (let y = Math.floor(A.y - A.ry - 1); y <= Math.ceil(A.y + A.ry + 1); y++) for (let x = Math.floor(A.x - A.rx - 1); x <= Math.ceil(A.x + A.rx + 1); x++) {
const u = (x + 0.5 - A.x) / A.rx, v = (y + 0.5 - A.y) / A.ry, wob = 0.06 * (spider_vn(x * 0.45, y * 0.45, 701) - 0.5);
if (u * u / (1 + 0.14 * Math.max(0, -v)) + v * v > 1 + wob) continue;
const n = spider_ellN(A.x, A.y - 3, A.rx, A.ry + 3, x, y);
let val = spider_hairV(G, n, x, y, -0.01) + (spider_vn(x * 0.7, y * 1.3, 702) - 0.5) * 0.16 + (spider_hash(x, y, 705) - 0.5) * 0.08;
let c = spider_hairC(G, val, n, x, y);
const mk = spider_markA((u - mo) / mw, v), hairy = spider_hash(x, y, 703) < 0.1;
if (mk && !hairy) {
const sh1 = spider_at(G, 1, x, y) * Math.max(0, spider_dot(n, spider_dir(G, 1, x, y)));
const lit = 0.28 + 0.72 * Math.max(0, spider_dot(n, spider_dir(G, 0, x, y))) * (0.3 + spider_at(G, 0, x, y) * 2) + 1.1 * sh1;
const mv = mk === 3 ? 0.66 : mk === 2 ? 0.1 : 0.34;
if (mk === 2) c = spider_hairC(G, val * 0.55, n, x, y);
else { c = spider_q(P.MARK, mv * lit + (spider_vn(x * 0.9, y * 0.9, 704) - 0.5) * 0.1, x, y, 0.45); c = spider_tint(G, c, x, y, 0.6); c = spider_mix(c, '#9cbcd8', Math.min(0.2, sh1 * 0.45)); }
}
L.p(x, y, c);
}
const box = [Math.floor(A.x - A.rx) - 5, Math.floor(A.y - A.ry) - 5, Math.ceil(A.x + A.rx) + 5, Math.ceil(A.y + A.ry) + 5];
spider_fringe(L, G, 0.42, 704, (x, y, nc) => spider_mix(nc, '#0a0709', 0.35), 2, 0, 0, box);
spider_olBox(L, box[0], box[1], box[2], box[3], 0.84, P.OUT);
spider_lampGlow(L, G, box);
return spider_spr(L, B.vig, box);
});
}
function spider_part_carapace(W, H, B, by, yi) {
return spider_get(['car', W, H, by, yi].join('|'), () => {
const P = spider_P, G = B.G, cx = G.cx, L = Layer(W, H), yaw = yi * Math.PI / 4, so = Math.sin(yaw) * 0.45;
const C = { x: cx, y: 58 + by, rx: 19 * (0.9 + 0.1 * Math.abs(Math.cos(yaw))), ry: 12.5 };
for (let y = Math.floor(C.y - C.ry - 1); y <= Math.ceil(C.y + C.ry); y++) for (let x = Math.floor(C.x - C.rx - 1); x <= Math.ceil(C.x + C.rx + 1); x++) {
const u0 = (x + 0.5 - C.x) / C.rx, v = (y + 0.5 - C.y) / C.ry;
if (u0 * u0 * (1 + 0.25 * Math.max(0, v)) + v * v > 1) continue;
const u = u0 - so, n = spider_ellN(C.x, C.y - 2, C.rx, C.ry + 2, x, y);
const fy = -0.3, ang = Math.atan2(v - fy, u), dr = Math.hypot(u, v - fy), au = Math.abs(u);
const st = spider_vn(ang * 5 + 9, dr * 9, 711);
let val = spider_hairV(G, n, x, y, 0.02) + (st > 0.62 ? 0.1 : st < 0.34 ? -0.06 : 0) + (spider_hash(x, y, 713) - 0.5) * 0.06;
const med = au < 0.15 && v > -0.75 && v < 0.05, sub = au > 0.62 && au < 0.84 && v > -0.3 && spider_vn(u * 4, v * 4, 715) > 0.35;
if (!med && !sub && dr > 0.22 && Math.abs(((ang / Math.PI * 4 + 8.5) % 1) - 0.5) < 0.08) val -= 0.08;
if (dr < 0.1) val -= 0.1;
let c = spider_hairC(G, val, n, x, y);
if ((med || sub) && spider_hash(x, y, 714) > 0.2) c = spider_tint(G, spider_q(P.TAWNY, (0.22 + 0.9 * Math.max(0, val - 0.08)) * (med ? 1 : 0.8), x, y, 0.45), x, y, 0.6);
L.p(x, y, c);
}
const box = [Math.floor(C.x - C.rx) - 4, Math.floor(C.y - C.ry) - 4, Math.ceil(C.x + C.rx) + 4, Math.ceil(C.y + C.ry) + 4];
spider_fringe(L, G, 0.3, 712, (x, y, nc) => spider_mix(nc, '#0a0709', 0.3), 1, 0, 0, box);
spider_olBox(L, box[0], box[1], box[2], box[3], 0.86, P.OUT);
spider_lampGlow(L, G, box);
return spider_spr(L, B.vig, box);
});
}
function spider_part_face(W, H, B, by, yi, gl, look) {
return spider_get(['face', W, H, by, yi, gl.join(','), look].join('|'), () => {
const G = B.G, L = Layer(W, H), yaw = yi * Math.PI / 4;
const fx = G.cx + Math.sin(yaw) * 9, fy = 63.5 + by, box = [Math.floor(fx) - 22, Math.floor(fy) - 15, Math.ceil(fx) + 22, Math.ceil(fy) + 13];
spider_face(L, G, fx, fy, { turn: Math.sin(yaw) * 0.85, glow: gl, look });
spider_lampGlow(L, G, box);
return spider_spr(L, B.vig, box);
});
}
function spider_part_jaw(W, H, B, by, yi, fang) {
return spider_get(['jaw', W, H, by, yi, fang].join('|'), () => {
const P = spider_P, G = B.G, cx = G.cx, jaw = Layer(W, H), yaw = yi * Math.PI / 4, sx = Math.sin(yaw) * 6, f = fang / 2;
for (const s of [-1, 1]) {
const jx = cx + sx + s * (5.4 + f * 1.3) * (1 - 0.15 * Math.sin(yaw) * s), jy = 79.5 + by, rx = 5.8 * (1 - 0.18 * Math.sin(yaw) * s), ry = 10.5;
for (let y = Math.floor(jy - ry); y <= jy + ry; y++) for (let x = Math.floor(jx - rx - 1); x <= jx + rx + 1; x++) {
const u = (x + 0.5 - jx) / rx, v = (y + 0.5 - jy) / ry;
if (u * u * (1 + 0.4 * Math.max(0, v)) + v * v > 1) continue;
const n = spider_ellN(jx, jy, rx, ry, x, y), kd = spider_dir(G, 0, x, y), l = spider_dot(n, kd), lk = spider_at(G, 0, x, y);
const bare = v > 0.25 && s * u < 0.25 && Math.abs(u) < 0.75;
let c;
if (!bare) {
const st = spider_vn(x * 1.1 + s * 9, y * 0.35, 721), val = spider_hairV(G, n, x, y, 0.03) + (st > 0.62 ? 0.12 : st < 0.35 ? -0.06 : 0);
c = spider_hairC(G, val, n, x, y);
if (st > 0.78 && v < 0.0) c = spider_tint(G, spider_q(P.TAWNY, 0.14 + val * 0.6, x, y, 0.4), x, y, 0.6);
} else {
const hv = spider_norm(kd[0], kd[1], kd[2] + 1), sp = Math.pow(Math.max(0, spider_dot(n, hv)), 18);
c = spider_q(P.GLOSS, 0.1 + 0.26 * Math.max(0, l) * (0.3 + lk * 1.8) + sp * 0.8, x, y, 0.3);
c = spider_mix(c, '#4ea888', Math.min(0.22, spider_at(G, 2, x, y) * 0.5));
}
if (s * u < -0.82) c = spider_mix(c, '#000000', 0.45);
jaw.p(x, y, c);
}
}
const box = [Math.floor(cx + sx - 16), Math.floor(66 + by), Math.ceil(cx + sx + 16), Math.ceil(100 + by)];
spider_fringe(jaw, G, 0.4, 722, (x, y, nc) => spider_mix(nc, '#0a0709', 0.3), 1, 0, 0, box);
spider_olBox(jaw, box[0], box[1], box[2], box[3], 0.86, P.OUT);
if (f > 0) for (let y = Math.floor(74 + by); y <= 91 + by; y++) {
const c0 = Math.round(cx + sx - 0.5); let l = c0, r = c0;
while (l > c0 - 5 && !jaw.g(l, y)) l--; while (r < c0 + 5 && !jaw.g(r, y)) r++;
if (jaw.g(l, y) && jaw.g(r, y)) for (let x = l + 1; x < r; x++) jaw.p(x, y, y < 82 + by ? '#140b0c' : '#080407');
}
for (const s of [-1, 1]) {
const shut = [[7.6, 86], [7.8, 89.5], [6.4, 92.6], [3.6, 94.4], [1.6, 94.2]], open = [[7.8, 86], [9.8, 88.8], [10.4, 92], [9.4, 95], [7.2, 96.8]];
const pts = shut.map(([u, y], j) => [cx + sx + s * (u + (open[j][0] - u) * f), y + (open[j][1] - y) * f + by]);
for (let i = 0; i < pts.length - 1; i++) {
const [ax, ay] = pts[i], [bx, by2] = pts[i + 1], nn = Math.ceil(Math.hypot(bx - ax, by2 - ay) * 2);
for (let k = 0; k <= nn; k++) {
const ff = k / nn, x = Math.round(ax + (bx - ax) * ff - 0.5), y = Math.round(ay + (by2 - ay) * ff - 0.5), w = f > 0 ? [3, 2, 2, 1][i] : i < 2 ? 2 : 1;
for (let j = 0; j < w; j++) {
const rt = s > 0 ? j === 0 : j === w - 1, lf = s > 0 ? j === w - 1 : j === 0;
const v = f > 0 ? [0.2, 0.34, 0.54, 0.8][i] + (rt ? 0.16 : lf ? -0.12 : 0) : ((j === 0) === (s > 0) ? 0.62 : 0.22) + (i === 1 ? 0.14 : 0) + (i === 3 ? 0.25 : 0);
jaw.p(x - j * s, y, spider_tint(G, spider_q(P.FANG, v, x, y, 0.2), x, y, 0.5));
}
}
}
const [tx, ty] = pts[4];
if (f === 0) { if (s > 0) jaw.p(cx + sx + 1, 94 + by, P.FANG[8]).p(cx + sx + 1, 95 + by, '#d8f0e0'); }
else if (f > 0.9) { const vx = Math.round(tx - 0.5), vy = Math.round(ty + 0.5); jaw.p(vx, vy, '#d8f0e0').p(vx, vy + 1, s > 0 ? '#9cc8b0' : '#6a9a84'); if (s > 0) jaw.p(vx, vy + 2, '#5a8070'); }
}
spider_lampGlow(jaw, G);
return spider_spr(jaw, B.vig, [box[0] - 2, box[1] - 2, box[2] + 2, box[3] + 4]);
});
}
function spider_part_palp(W, H, B, by, yi, s, up) {
return spider_get(['palp', W, H, by, yi, s, up].join('|'), () => {
const G = B.G, cx = G.cx + Math.sin(yi * Math.PI / 4) * 6;
const down = [[10, 70], [15, 77], [16.5, 80], [17.5, 87], [16.5, 92], [15, 96]], lift = [[10, 70], [14.5, 76], [16, 78.5], [17, 84], [15.5, 88.5], [13, 91]];
const L = spider_leg(W, H, G, (up ? lift : down).map(([u, y]) => [cx + s * u, y + by]), 2.4, { seed: 20 + s, spines: false, claws: false, rads: [2.3, 2.1, 2.0, 1.8, 1.7, 1.6], bulge: [0.4, 0, 0.3, 0, 0], bandW: [1.5, 1.2, 1.5, 1.2, 0] });
spider_lampGlow(L, G, L.box);
return spider_spr(L, B.vig, L.box);
});
}
function spider_her(W, H, B, q) {
const by = q.by, yi = q.yaw, sil = q.sil, out = [], S = s => sil ? spider_silOf(s) : s;
const leg = (side, p) => { const st = q.legs[p], rel = st === 'fold'; return [S(spider_part_leg(W, H, B, side, p, st, rel ? 0 : by, yi)), rel ? by : 0, p === 3 ? 1 : 0]; };
out.push([S(spider_part_abdomen(W, H, B, 0, q.breath, yi)), by, 0]);
out.push(leg('L', 0), leg('R', 0), leg('L', 1), leg('R', 1));
out.push([S(spider_part_carapace(W, H, B, 0, yi)), by, 0]);
out.push(leg('L', 2), leg('R', 2), leg('L', 3), leg('R', 3));
if (Math.cos(yi * Math.PI / 4) > 0.2 && !sil) {
out.push([spider_part_palp(W, H, B, 0, yi, -1, q.palp & 1), by, 1], [spider_part_palp(W, H, B, 0, yi, 1, q.palp & 2 ? 1 : 0), by, 1]);
out.push([spider_part_jaw(W, H, B, 0, yi, q.fang), by, 0]);
out.push([spider_part_face(W, H, B, 0, yi, q.eyes, q.look), by, 0]);
}
return out;
}
function spider_look(t) { const c = t % 7400; return c > 5200 && c < 5900 ? -1 : c > 6300 && c < 6900 ? 1 : 0; }
function spider_breath(t) { const f = (t % 3000) / 3000; return f < 0.3 ? 0 : f < 0.5 ? 1 : f < 0.8 ? 2 : 1; }
function spider_palp(t) { return [0, 0, 1, 0, 0, 2, 0, 3, 0, 0][Math.floor(t / 430) % 10]; }
function spider_pose(t, n) {
const q = { here: 1, sil: 0, by: 0, yaw: 0, legs: ['set', 'set', 'set', 'set'], fang: 0, eyes: [1, 1, 1], look: spider_look(t), breath: spider_breath(t), palp: spider_palp(t), line: 1 };
if (n === null) return q;
if (n < 2250) { q.here = 0; q.line = 0; return q; }
q.eyes = [0, 0, 0];
if (n < 6000) { q.breath = 0; q.palp = 0; }
if (n < 6450) q.look = 0;
const fold = ['fold', 'fold', 'fold', 'fold'];
if (n < 2600) { q.sil = 1; q.by = n < 2400 ? -76 : n < 2500 ? -68 : -74; q.yaw = 4; q.legs = fold; return q; }
if (n < 2850) { const f = spider_seg(n, 2600, 2850); q.by = Math.round(-74 + 74 * f * f); q.smear = f > 0.45 ? Math.round(3 + 6 * (f - 0.45) / 0.55) : 0; q.yaw = 4; q.legs = fold; return q; }
if (n < 2980) { q.by = 6; q.yaw = 4; q.legs = ['jolt', 'jolt', 'jolt', 'jolt']; return q; }
if (n < 3160) { q.by = -7; q.yaw = 4; q.legs = fold; return q; }
if (n < 3340) { q.by = 2; q.yaw = 4; q.legs = fold; return q; }
if (n < 3600) { q.yaw = 4; q.legs = fold; return q; }
if (n < 4500) { q.yaw = n < 3800 ? 3 : n < 4050 ? 2 : n < 4300 ? 1 : 0; q.legs = fold; return q; }
q.legs = [0, 1, 2, 3].map(p => { const tr = 4500 + p * 225; return n < tr ? 'fold' : n < tr + 100 ? 'reach' : n < tr + 175 ? 'near' : 'set'; });
if (n >= 5450 && n < 6000) {
const r2 = n >= 5600 && n < 5870;
q.legs[3] = r2 ? 'rear2' : 'rear1'; q.by = r2 ? -6 : -3; q.fang = r2 ? 2 : 1; q.palp = 3;
}
if (n >= 6000) q.eyes = n < 6150 ? [1, 0, 0] : n < 6300 ? [1, 1, 0] : n < 6450 ? [1, 1, 1.3] : [1, 1, 1];
return q;
}
const spider_THUMPS = [[250, 1.5], [1000, 2], [1550, 2.4], [1900, 2.7]];
function spider_shiver(t, n, g) {
let s = 0.75 * Math.sin(2 * Math.PI * t / (2600 + g * 370) + g * 1.7);
if (n !== null) {
let e = 2.4 * spider_ease(spider_seg(n, 1300, 2300)) * (1 - 0.6 * spider_seg(n, 2300, 2700));
for (const [tp, a] of spider_THUMPS) if (n >= tp) e += a * Math.exp(-(n - tp) / 240);
if (n >= 2850) e += 3.4 * Math.exp(-(n - 2850) / 300);
for (const tp of [4675, 4900, 5125, 5350, 5600]) if (n >= tp) e += 1.2 * Math.exp(-(n - tp) / 180);
e *= 1 - spider_ease(spider_seg(n, 5600, spider_TIMES.enter));
s += e * Math.sin(2 * Math.PI * n / (150 + g * 13) + g);
}
return s;
}
function spider_swing(t, n) {
let s = 1.3 * Math.sin(2 * Math.PI * t / 3400);
if (n !== null) {
let a = 1.6 * spider_ease(spider_seg(n, 1300, 2300));
for (const [tp, k] of spider_THUMPS) if (n >= tp) a += 0.75 * k * Math.exp(-(n - tp) / 1400);
if (n >= 2850) a += 2.5 * Math.exp(-(n - 2850) / 900);
a *= 1 - spider_ease(spider_seg(n, 4800, spider_TIMES.enter));
s += a * Math.sin(2 * Math.PI * n / 820);
}
return Math.round(s);
}
function spider_gloom(n) { return n === null ? 0 : spider_ease(spider_seg(n, 1800, 2400)) * (1 - spider_ease(spider_seg(n, 2550, 2950))); }
const spider_GRIT = (() => {
const r = rnd(29), g = [];
for (const [tp] of spider_THUMPS) for (let i = 0; i < 9; i++) g.push([tp + r() * 120, (i % 3 === 0 ? -60 : i % 3 === 1 ? 58 : (r() - 0.5) * 100) + (r() - 0.5) * 5, i % 3 === 2 ? 1 + r() * 4 : 19 + r() * 3, 0.8 + r() * 0.5]);
for (let i = 0; i < 50; i++) { const s = 1300 + 1100 * Math.sqrt(r()), e = r(); g.push([s, e < 0.5 ? (r() - 0.5) * 140 : e < 0.75 ? -60 + r() * 4 : 58 - r() * 4, e < 0.5 ? 2 + r() * 6 : 20 + r() * 2, 0.7 + r() * 0.6]); }
for (let i = 0; i < 26; i++) g.push([2560 + r() * 240, (r() - 0.5) * 70, 1 + r() * 6, 0.9 + r() * 0.5]);
for (let i = 0; i < 16; i++) g.push([4665 + r() * 160, (i & 1 ? -61 : 59) + (r() - 0.5) * 6, 18 + r() * 2, 0.8 + r() * 0.4]);
for (let i = 0; i < 10; i++) g.push([4890 + r() * 140, (i & 1 ? -95 : 93) + (r() - 0.5) * 4, 50 + r() * 4, 0.8 + r() * 0.4]);
return g;
})();
function spider_grit(d, B, n) {
const G = B.G, W = G.W, H = G.H, cx = G.cx, P = spider_P, cols = [P.SAND[6], P.HUMUS[7], P.CLAY[6], P.SAND[5]];
spider_GRIT.forEach(([s, u, y0, v], i) => {
const dt = n - s; if (dt < 0 || dt > 1800) return;
const x = Math.round(cx + u + Math.sin(i * 1.3) * dt * 0.002), y = Math.round(y0 + 0.5 * 0.00011 * v * dt * dt);
const inB = spider_inAB(G, x, Math.min(G.FY, y)), floor = inB ? H : G.CT - 1;
if (y >= floor || y < 0 || x < 0 || x >= W || spider_calm(x, y, W) > 0.2) return;
const c = cols[i & 3];
d[y * W + x] = c;
if (dt * 0.00011 * v > 0.06 && y > 0) d[(y - 1) * W + x] = spider_mix(d[(y - 1) * W + x], c, 0.5);
});
}
const spider_PUFFS = [[4675, -62, 14], [4675, 60, 13], [4900, -95, 52], [4900, 93, 51], [5125, -68, 94], [5125, 70, 94], [5350, -32, 97], [5350, 43, 88], [6000, -32, 97], [6000, 43, 88]];
function spider_dust(d, B, n) {
const G = B.G, W = G.W, H = G.H;
for (const [t0, u, y0] of spider_PUFFS) {
const dt = n - t0; if (dt < 0 || dt > 420) continue;
const r = 1.5 + dt / 70, a = 0.55 * (1 - dt / 420);
for (let k = 0; k < 10; k++) {
const ang = Math.PI * (1 + k / 9), x = Math.round(G.cx + u + Math.cos(ang) * r * 1.4), y = Math.round(y0 - 1 + Math.sin(ang) * r * 0.6 - dt / 160);
if (x < 0 || x >= W || y < 0 || y >= H || spider_hash(k, t0, 41) < 0.25) continue;
d[y * W + x] = spider_mix(d[y * W + x], '#9a8466', a);
}
}
}
const spider_HOPS = [[1020, 1], [1570, 1], [1920, 1], [2200, 1], [2860, 3], [5125, 1], [5350, 2], [6010, 1]];
function spider_hop(n, g) {
if (n === null || g < 0) return 0;
let h = 0;
for (const [t0, a] of spider_HOPS) { const s = t0 + g * 23 + (g & 1) * 30; h = Math.max(h, a * spider_bump(n, s, s + 140)); }
return -Math.round(h);
}
function spider_youngX(i, t, n, x0) {
const s = spider_YOUNG[i][2];
let x = Math.round((s === 1 ? 1.2 : 2.6) * Math.sin(2 * Math.PI * t / (5200 + i * 430) + i));
if (n !== null) {
const out = x0 < 0 ? -1 : 1, D = 170;
x += Math.round(out * D * (spider_ease(spider_seg(n, 400 + i * 55, 1300 + i * 55)) * (1 - spider_ease(spider_seg(n, 5850 + i * 20, 6560)))));
}
return x;
}
function spider_dropY(i, t, n, sp) {
let y = Math.round(0.9 * Math.sin(2 * Math.PI * t / (2300 + i * 310) + i * 2));
if (n !== null) y -= Math.round((sp.y1 - sp.y0 + 12) * spider_ease(spider_seg(n, 500 + i * 110, 1400 + i * 110)) * (1 - spider_ease(spider_seg(n, 6000 + i * 40, 6560))));
return y;
}
function spider_warm(W, H, B) {
const key = W + '|' + H; if (spider_C.warm.has(key)) return; spider_C.warm.add(key);
for (let n = 2250; n < spider_TIMES.enter; n += 25) { const q = spider_pose(0, n); if (q.here) spider_her(W, H, B, q); }
for (let b = 0; b < 3; b++) for (let p = 0; p < 4; p++) for (const lk of [-1, 0, 1]) { const q = spider_pose(0, null); q.breath = b; q.palp = p; q.look = lk; spider_her(W, H, B, q); }
for (let n = 1800; n < 3000; n += 50) scene_spider(W, H, n, { in: n });
}
function scene_spider(W, H, t, st) {
let n = st && typeof st.in === 'number' ? st.in : null;
if (n !== null && n >= spider_TIMES.enter) n = null;
const B = spider_bg(W, H), G = B.G, cx = G.cx, CT = G.CT, P = spider_P;
if (st && st.in === 0) spider_warm(W, H, B);
const q = spider_pose(t, n), out = Layer(W, H), d = out.d, base = B.base;
for (let i = 0; i < W * H; i++) d[i] = base[i];
B.groups.forEach((g, gi) => {
const S = spider_shiver(t, n, gi), xs = g.xs, ys = g.ys, cs = g.cs, ws = g.ws;
for (let k = 0; k < xs.length; k++) { const y = ys[k] + Math.round(ws[k] * S); if (y >= 0 && y < H) d[y * W + xs[k]] = cs[k]; }
});
const gm = spider_gloom(n);
if (gm > 0.01) { const gi = B.gloom.i, gw = B.gloom.w; for (let k = 0; k < gi.length; k++) { const a = gm * gw[k]; if (a > 0.04) d[gi[k]] = spider_mix(d[gi[k]], '#020205', Math.round((a > 0.92 ? 0.92 : a) * 16) / 16); } }
B.drops.forEach((sp, i) => {
const dy = spider_dropY(i, t, n, sp), yb = sp.y1 + 2 + dy;
for (let y = sp.y0; y < yb - 1; y++) if (y >= 0) d[y * W + sp.x] = spider_mix(d[y * W + sp.x], P.SILK[8], 0.5);
if (yb > sp.y0) spider_blit(d, W, H, sp, 0, dy, Math.max(0, sp.y0), H - 1);
});
for (const [y0, off, v] of B.smotes) {
const y = Math.floor((y0 + t * 0.004 * v) % 84), f = (y + 10) / 130, x = Math.round(G.sx0 + (G.sx1 - G.sx0) * f + off);
if (x < 0 || x >= W || !spider_inAB(G, x, y)) continue;
const k = spider_at(G, 1, x, y); if (k > 0.3) d[y * W + x] = spider_mix(d[y * W + x], '#dceaf4', 0.45 * k);
}
const parts = q.here ? spider_her(W, H, B, q) : [];
if (q.here && q.line) {
const sy = 13 + q.by, jit = n !== null && n >= 2850 && n < 3300 ? ((n / 50) & 1) - (((n / 50) & 2) >> 1) : 0;
for (let y = 0; y <= Math.min(sy, CT - 1); y++) { const x = cx + (y > 4 && y < sy - 3 ? jit : 0), i = y * W + x, k = spider_at(G, 1, x, y); d[i] = spider_mix(d[i], spider_calm(x, y, W) > 0.3 ? P.SILK[5] : P.SILK[11], 0.72 + 0.28 * k); if ((y & 7) === 3) d[i] = '#f4f8ff'; }
}
if (q.smear) {
const top = new Int16Array(W).fill(9999);
for (const [s, dy] of parts) { const xs = s.xs, ys = s.ys; for (let j = 0; j < xs.length; j++) { const y = ys[j] + dy; if (y < top[xs[j]]) top[xs[j]] = y; } }
const len = q.smear * 2;
for (let x = 0; x < W; x++) { const t0 = Math.min(top[x], CT); if (t0 > 900) continue; for (let k = 1; k <= len; k++) { const y = t0 - k; if (y < 0) break; d[y * W + x] = spider_mix(d[y * W + x], '#05060b', Math.round(9.6 * (1 - (k - 1) / len)) / 16); } }
}
for (const [s, dy] of parts) spider_blit(d, W, H, s, 0, dy, 0, CT - 1);
{
const lx = Math.round(G.lights[0].x), ly = Math.round(G.lights[0].y), sw = spider_swing(t, n), top = 19, bot = ly - 13;
for (let y = top; y < bot; y++) { const x = lx + 1 + Math.round(sw * (y - top) / (bot - top)), i = y * W + x; d[i] = spider_mix(d[i], '#e8c890', 0.55); }
spider_blit(d, W, H, B.lamp, lx + sw, ly - (Math.abs(sw) > 2 ? 1 : 0));
for (const [x, y, a] of B.motes) if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = spider_mix(d[y * W + x], '#ffd8a0', a);
}
{ const wv = B.wares, hg = spider_WARES.map((_, g) => spider_hop(n, g)); for (let k = 0; k < wv.xs.length; k++) { const y = wv.ys[k] + (wv.g[k] < 0 ? 0 : hg[wv.g[k]]); if (y >= 0 && y < H) d[y * W + wv.xs[k]] = wv.cs[k]; } }
for (const [s, dy, fr] of parts) if (fr) spider_blit(d, W, H, s, 0, dy, CT - 3, H - 1);
spider_blit(d, W, H, B.sac);
B.young.forEach((sp, i) => spider_blit(d, W, H, sp, spider_youngX(i, t, n, sp.x - cx), 0));
if (n !== null) { spider_grit(d, B, n); spider_dust(d, B, n); }
return out;
}
return { scene: scene_spider, door: typeof door_spider === 'function' ? door_spider : get('mole').door, kit: typeof kit_spider === 'function' ? kit_spider : get('mole').kit, times: typeof spider_TIMES === 'object' ? spider_TIMES : null };
}
/* </boss-traders> */
};
const made = {};
const get = id => made[id] || (LOAD[id] ? (made[id] = LOAD[id]()) : null);
return get;
})();
/* </px-scenes> */
