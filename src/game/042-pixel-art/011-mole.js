mole: () => {
const mole_P = {
FUR: ['#07060b', '#0c0b11', '#121118', '#19171f', '#211e28', '#2a2632', '#35303d', '#423b48', '#524955', '#665a62', '#7e6f72', '#9a8882'],
GRIZ: ['#34323a', '#4e4c54', '#6e6b70', '#928e8e', '#b8b2aa', '#dcd5c6', '#f2ecdc'],
PINK: ['#3a141c', '#5e2230', '#86343f', '#ac4d55', '#cc6b6c', '#e48c86', '#f4b0a4', '#ffd8cc'],
CLAW: ['#1a1410', '#30271e', '#4e412d', '#746244', '#9c875e', '#c2ad80', '#e2d4aa', '#f8f0d6'],
SKIN: ['#1c1117', '#2c1a21', '#3f262c', '#55343a', '#6c4548', '#875a59', '#a2716c'],
LEATH: ['#0d0708', '#170c0b', '#22110e', '#2f1812', '#3e2116', '#4f2b1a', '#62371f', '#784526', '#8e552e', '#a86a3a'],
HELM: ['#0f0d0b', '#191611', '#242019', '#312b20', '#3f3729', '#4f4532', '#61563e', '#76694c', '#8e7f5c', '#a8976e'],
BRASS: ['#1e1408', '#3a2810', '#5e4218', '#866024', '#ae8234', '#d0a64c', '#ecca74', '#fff0b4'],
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
GEM: ['#0a2232', '#123e58', '#1c6386', '#2a82ad', '#58c6e2', '#9ae8f6', '#e2fbff'],
QTZ: ['#10161e', '#1a2632', '#28404f', '#3d5e70', '#5e8494', '#8cb0bc', '#bcd8de', '#e6f6f6'],
ROCKC: ['#0a090c', '#121014', '#1a171a', '#242022', '#2f2a2b', '#3b3535', '#484140', '#574f4b', '#685e58', '#7c7068'],
CLOTH: ['#0f0c0b', '#1a1512', '#262019', '#332b21', '#41372a', '#504433', '#61533e', '#74644b', '#887658'],
TILE: ['#e2d6b8', '#a89878', '#6e624e'],
INK: '#231c2c',
FLAME: ['#c8401c', '#ff7a2a', '#ffb347', '#ffe39a', '#fffbe8'],
WARM: '#ff9a48', COOL: '#64b4d2', RIM: '#8cc0d6', OUT: '#05040a',
PW: [['#6fe3ff', '#2a8fb0', '#e8fdff'], ['#f06bff', '#8e2ea0', '#ffe0ff'], ['#ff7a2a', '#a8401a', '#ffe0c0'], ['#ff6b7d', '#a02c40', '#ffe0e4'], ['#c48bff', '#6a3ea8', '#f0e4ff'], ['#9cff6b', '#4a9a30', '#eaffe0']],
};
function mole_hash(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function mole_vn(x, y, s = 0) {
const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
const a = mole_hash(xi, yi, s), b = mole_hash(xi + 1, yi, s), c = mole_hash(xi, yi + 1, s), d = mole_hash(xi + 1, yi + 1, s);
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const mole_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function mole_q(ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return ramp[Math.max(0, Math.min(n, Math.round(f)))];
}
function mole_norm(x, y, z) { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
function mole_dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
const mole_KEY = mole_norm(0.66, -0.42, 0.62);
function mole_ellN(cx, cy, rx, ry, x, y) {
let u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; const r2 = u * u + v * v;
if (r2 > 0.97) { const s = Math.sqrt(0.97 / r2); u *= s; v *= s; }
return mole_norm(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v)));
}
function mole_pip(pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function mole_bbox(pts) {
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
return [Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1) + 1, Math.ceil(y1) + 1];
}
function mole_cr(pts, seg = 3) {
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
function mole_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx: Int32Array.from(idx), col, w: L.w };
}
function mole_paint(d, part, W, H, dx = 0, dy = 0) {
const { idx, col } = part;
if (!dx && !dy) { for (let k = 0; k < idx.length; k++) d[idx[k]] = col[k]; return; }
for (let k = 0; k < idx.length; k++) {
const i = idx[k], x = i % W + dx, y = (i / W | 0) + dy;
if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = col[k];
}
}
const mole_cache = new Map();
function mole_memo(key, fn) {
let v = mole_cache.get(key);
if (!v) {
const kind = key.split('|')[0], same = [...mole_cache.keys()].filter(k => k.split('|')[0] === kind);
if (same.length >= 4) mole_cache.delete(same[0]);
v = fn(); mole_cache.set(key, v);
}
return v;
}
function mole_geom(W, H) {
const cx = Math.round(W / 2) - 6 + Math.max(0, Math.round((300 - W) * 0.22));
const G = {
cx, W, H,
LX: cx + 48, LY: 53,          // the safety lamp's flame (key light)
CX: cx - 88, CY: 61,          // the quartz crystals (rim light)
FY: 84,                       // the foot of the wall; the floor runs from here to the ledge
CT: 96,                       // the ledge's top
posts: [-61, 52],             // the near set of timbers: the posts' left edges (from cx)
tun: 116,                     // the side drift's left post (from cx)
cand: [[cx - 196, 49], [cx + 194, 47]].filter(([x]) => x > -30 && x < W + 30),   // candles in spikes on the far posts
};
const n = W * H, lamp = new Float32Array(n), cool = new Float32Array(n), cand = new Float32Array(n);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x;
let dx = x + 0.5 - G.LX, dy = (y + 0.5 - G.LY) * 1.12; lamp[i] = Math.exp(-Math.sqrt(dx * dx + dy * dy) / 56);
dx = x + 0.5 - G.CX; dy = (y + 0.5 - G.CY) * 1.2; cool[i] = Math.exp(-Math.sqrt(dx * dx + dy * dy) / 22);
let k = 0;
for (let c = 0; c < G.cand.length; c++) { const ex = x + 0.5 - G.cand[c][0], ey = (y + 0.5 - G.cand[c][1]) * 1.15, d2 = ex * ex + ey * ey; if (d2 < 8100) k += Math.exp(-Math.sqrt(d2) / 21); }
cand[i] = k;
}
G.tl = { lamp, cool, cand };
return G;
}
function mole_at(G, tab, x, y) {
x = Math.floor(x); y = Math.floor(y);
if (x < 0) x = 0; else if (x >= G.W) x = G.W - 1;
if (y < 0) y = 0; else if (y >= G.H) y = G.H - 1;
return tab[y * G.W + x];
}
function mole_lamp(G, x, y) { return mole_at(G, G.tl.lamp, x, y); }
function mole_cool(G, x, y) { return mole_at(G, G.tl.cool, x, y); }
function mole_cand(G, x, y) { return mole_at(G, G.tl.cand, x, y); }
function mole_lit(G, x, y) { return 0.36 + 0.95 * mole_lamp(G, x, y) + 0.3 * mole_cool(G, x, y) + 0.5 * mole_cand(G, x, y); }
const mole_mixM = new Map();
function mole_mix(a, b, t) {
const q = Math.round(t * 64), k = a + b + q;
let v = mole_mixM.get(k);
if (v === undefined) { if (mole_mixM.size > 50000) mole_mixM.clear(); v = mix(a, b, q / 64); mole_mixM.set(k, v); }
return v;
}
function mole_tint(G, c, x, y, k = 1) {
const l = mole_lamp(G, x, y) + 0.5 * mole_cand(G, x, y), q = mole_cool(G, x, y);
if (l > 0.06) c = mole_mix(c, mole_P.WARM, Math.min(0.2, l * 0.2) * k);
if (q > 0.1) c = mole_mix(c, mole_P.COOL, Math.min(0.26, q * 0.3) * k);
return c;
}
function mole_col(G, ramp, v, x, y, d = 0.4) { return mole_tint(G, mole_q(ramp, v * mole_lit(G, x, y), x, y, d), x, y); }
function mole_box(x, y, x0, y0, x1, y1) { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 8); }
function mole_calm(x, y, W) {
if (y >= 48 || (x >= 104 && x <= W - 111)) return 0;
return Math.max(mole_box(x, y, 8, 8, 96, 40), mole_box(x, y, W - 102, 10, W - 8, 36));
}
const mole_BEDS = [['HUMUS', 0.5, 0], ['CLAY', 0.66, 0], ['GRAV', 0.6, 1], ['SAND', 0.78, 1], ['SHALE', 0.62, 0], ['COAL', 0.52, 0], ['MARL', 0.74, 1], ['ROCK', 0.62, 1]];
function mole_bands(u) {
const s = Math.sin, fold = 6 * Math.cos(u * 0.0118 + 0.5) + 2.5 * Math.sin(u * 0.031 + 1.3);
const b0 = 11 + 1.2 * s(u * 0.083 + 1) + 0.2 * fold;
const b1 = b0 + 9 + 1.5 * s(u * 0.041 + 2) + 0.15 * fold;
const b2 = b1 + 5 + 1.2 * s(u * 0.067 + 4);
const b3 = b2 + 14 + 2 * s(u * 0.029 + 5) + 0.3 * fold;
const b4 = b3 + 13 + 1.5 * s(u * 0.047 + 6) + 0.25 * fold;
const b5 = b4 + 3 + 0.8 * s(u * 0.11 + 7);
const b6 = b5 + 12 + 1.5 * s(u * 0.037 + 8) + 0.2 * fold;
return [b0, b1, b2, b3, b4, b5, b6];
}
function mole_relief(u, y) { return mole_vn(u * 0.07, y * 0.09, 3); }
function mole_wall(L, G) {
const P = mole_P, W = G.W, cx = G.cx, FY = G.FY, RW = W + 2;
const rampOf = mole_BEDS.map(b => P[b[0]]), TL = G.tl;
const R = new Float32Array(RW * (FY + 2));                           // the face's swell and dip, sampled once
for (let y = -1; y <= FY; y++) for (let x = -1; x <= W; x++) R[(y + 1) * RW + x + 1] = mole_relief(x - cx, y);
for (let x = 0; x < W; x++) {
const u = x - cx, B = mole_bands(u);
for (let y = 0; y < FY; y++) {
let k = 0; while (k < 7 && y >= B[k]) k++;
const bed = mole_BEDS[k], ramp = rampOf[k], alb = bed[1], proud = bed[2], top = k ? B[k - 1] : -9, bot = k < 7 ? B[k] : 999;
const calm = mole_calm(x, y, W), tex = 1 - 0.75 * calm;
let a = alb;
if (k === 0) {                 // humus: black, fibrous, rootlets
a += 0.08 * (mole_vn(u * 0.3, y * 0.4, 21) - 0.5);
if (mole_hash(u, Math.floor(y / 3), 22) < 0.05) a += 0.14 * tex;
} else if (k === 1) {          // red clay: smooth, mottled, a few cracks
a += 0.08 * (mole_vn(u * 0.15, y * 0.25, 23) - 0.5) * tex;
if (Math.abs(mole_vn(u * 0.14, y * 0.4, 24) - 0.5) < 0.022 * tex) a -= 0.22;
} else if (k === 2) {          // gravel: pebbles in a dark matrix
a -= 0.18;
const mid = (B[1] + B[2]) / 2;
for (let i = Math.floor((u + 1000) / 5) - 1; i <= Math.floor((u + 1000) / 5) + 1; i++) {
const pcx = i * 5 - 1000 + 2.5 + (mole_hash(i, 0, 25) - 0.5) * 2, pcy = mid + (mole_hash(i, 1, 25) - 0.5) * 2;
const rx = 1.4 + mole_hash(i, 2, 25) * 1.3, ry = 1 + mole_hash(i, 3, 25) * 0.7;
const dx = (u + 0.5 - pcx) / rx, dy = (y + 0.5 - pcy) / ry;
if (dx * dx + dy * dy <= 1) { a = alb + (0.2 * (dx * 0.5 - dy * 0.8) + mole_hash(i, 4, 25) * 0.1) * tex; break; }
}
} else if (k === 3) {          // ochre sand in fine laminae
const lam = Math.floor(y + 1.2 * Math.sin(u * 0.05) + 0.6 * Math.sin(u * 0.13 + 1)), m = ((lam % 3) + 3) % 3;
a += (m === 0 ? -0.07 : m === 1 ? 0.03 : 0) * tex;
} else if (k === 4) {          // grey shale: thin laminae, joints
a += (((y + Math.floor(u * 0.02)) & 1) ? 0.03 : -0.03) * tex;
if (mole_hash(u, 0, 31) < 0.05 && mole_vn(u * 0.1, y * 0.25, 32) > 0.45) a -= 0.2 * tex;
} else if (k === 5) {          // coal: near black, glossy specks
if (mole_hash(u, y, 33) < 0.08) a += 0.3 * tex;
} else if (k === 6) {          // buff limestone: thick beds, a parting, shell grit
const part = Math.abs(y + 0.5 - (top + bot) / 2 - 1.2 * Math.sin(u * 0.07));
if (part < 0.5) a -= 0.2 * tex; else if (part < 1.4 && y + 0.5 > (top + bot) / 2) a += 0.08 * tex;
if (mole_hash(u >> 1, y, 34) < 0.05) a += 0.12 * tex; else if (mole_hash(u, y, 35) < 0.05) a -= 0.1 * tex;
} else {                       // hard grey rock, blocky, cracked
const c1 = Math.abs(mole_vn(u * 0.08, y * 0.11, 41) - 0.5), c2 = Math.abs(mole_vn(u * 0.15, y * 0.07, 42) - 0.5);
a += 0.08 * (mole_vn(u * 0.05, y * 0.05, 43) - 0.5);
if (c1 < 0.02 * tex || c2 < 0.014 * tex) a = 0.28;
else if (Math.abs(mole_vn(u * 0.08, (y - 1) * 0.11, 41) - 0.5) < 0.02 * tex) a += 0.12;
}
const dt = y + 0.5 - top, db = bot - y - 0.5;
if (proud) { if (dt < 1) a += 0.18; else if (dt < 2) a += 0.07; if (db < 1) a -= 0.2; }
else if (k > 0 && mole_BEDS[k - 1][2] && dt < 2.5) a -= 0.22 * (2.5 - dt) / 2.5;
const ri = (y + 1) * RW + x + 1, gx = R[ri + 1] - R[ri - 1], gy = R[ri + RW] - R[ri - RW];
const dlx = G.LX - x, dly = G.LY - y, dl = Math.sqrt(dlx * dlx + dly * dly) || 1;
const rel = (gx * dlx + gy * dly) / dl * 2.2 * tex;
const li = y * W + x, lk = TL.lamp[li], ck = TL.cool[li], dk = TL.cand[li];
let v = a * (0.36 + 0.95 * lk + 0.3 * ck + 0.5 * dk) + rel * (lk + 0.2) * 0.5;
v = v * (1 - 0.45 * calm) + 0.1 * calm;
let c = mole_q(ramp, v, x, y, 0.35);
const wl = lk + 0.5 * dk;
if (wl > 0.06) c = mole_mix(c, P.WARM, Math.min(0.2, wl * 0.2));
if (ck > 0.1) c = mole_mix(c, P.COOL, Math.min(0.26, ck * 0.3));
L.d[li] = c;
}
}
}
function mole_roofY(u) { return 3 + 2.2 * mole_vn(u * 0.07, 0.5, 51) + 1.2 * Math.sin(u * 0.19); }
function mole_roof(L, G) {
const P = mole_P, W = G.W, cx = G.cx;
for (let x = 0; x < W; x++) {
const u = x - cx, ry = mole_roofY(u);
for (let y = 0; y < ry; y++) L.p(x, y, mole_q(P.HUMUS, (0.24 + 0.1 * mole_vn(u * 0.3, y * 0.3, 52)) * mole_lit(G, x, y), x, y, 0.4));
L.p(x, Math.floor(ry), mole_q(P.HUMUS, 0.12, x, 0));
}
}
function mole_vein(L, G, pts, glints, seed = 0) {
const P = mole_P, cx = G.cx;
for (let s = 0; s + 1 < pts.length; s++) {
const [u0, y0] = pts[s], [u1, y1] = pts[s + 1], n = Math.ceil(Math.max(Math.abs(u1 - u0), Math.abs(y1 - y0)));
for (let i = 0; i <= n; i++) {
const f = i / n, u = u0 + (u1 - u0) * f, wob = 0.9 * Math.sin((u + seed) * 0.5) + 0.6 * Math.sin((u + seed) * 1.3);
const x = Math.round(cx + u), y = Math.round(y0 + (y1 - y0) * f + wob);
if (!L.g(x, y)) continue;
const rich = mole_vn(u * 0.18 + seed, 0.5, 60);                 // the seam pinches and swells
if (rich < 0.3) continue;
L.p(x, y, mole_col(G, P.QTZ, 0.3 + rich * 0.2, x, y, 0.3));
if (rich > 0.62) L.p(x, y - 1, mole_col(G, P.QTZ, 0.26, x, y - 1, 0.3));
L.p(x, y + 1, mix(L.g(x, y + 1), '#000000', 0.35));
const h = mole_hash(Math.round(u) + seed, 0, 61);
if (h < 0.3 * rich) {                                                  // a fleck or a nugget of gold
L.p(x, y, mole_col(G, P.GOLD, 0.7, x, y, 0.2));
if (h < 0.08) { L.p(x + 1, y, mole_col(G, P.GOLD, 0.5, x + 1, y, 0.2)).p(x, y - 1, mole_col(G, P.GOLD, 0.86, x, y - 1, 0.2)); glints.push([x, y - 1, 1]); }
}
}
}
}
function mole_wallGem(L, G, u, y, pw, glints) {
const P = mole_P, x = G.cx + u, c = P.PW[pw];
for (const [dx, dy] of [[-1, 0], [-1, 1], [2, 0], [2, 1], [0, 2], [1, 2], [0, -1], [1, -1]]) L.p(x + dx, y + dy, mix(L.g(x + dx, y + dy) || '#000000', '#000000', 0.45));
L.p(x, y, c[0]).p(x + 1, y, mix(c[0], c[1], 0.5)).p(x, y + 1, c[1]).p(x + 1, y + 1, mix(c[1], '#000000', 0.4));
glints.push([x, y, 2, c[2]]);
}
function mole_ammonite(L, G, u, y0, r) {
const P = mole_P, x0 = G.cx + u;
for (let y = Math.floor(y0 - r - 1); y <= y0 + r + 1; y++) for (let x = Math.floor(x0 - r - 1); x <= x0 + r + 1; x++) {
const dx = x + 0.5 - x0, dy = y + 0.5 - y0, d = Math.hypot(dx, dy);
if (d > r + 0.4) continue;
const ang = Math.atan2(dy, dx), turn = (ang + Math.PI) / (2 * Math.PI);
const sp = Math.log(Math.max(0.6, d)) / Math.log(2.1) - turn, fr = sp - Math.floor(sp);
let v = 0.8 - dy / r * 0.12 + dx / r * 0.1;
if (fr < 0.2) v = 0.34;                                            // the groove between whorls
else if (fr < 0.36) v = 1.08;                                      // the lit rim of the next whorl
else if (Math.floor(ang * 8 + sp * 3) % 2 === 0) v -= 0.12;        // ribs
if (d > r - 0.6) v = dy < 0 ? 0.3 : 1;                             // sunk into the rock: shadow above, lit lip below
L.p(x, y, mole_col(G, P.MARL, v, x, y, 0.2));
}
}
function mole_fish(L, G, u, y0) {
const P = mole_P, x0 = G.cx + u;
const rows = ['..........b.b.b.b..b......', '.aab....b.b.b.b.b.b.b...b.', 'acdcbbcbcbcbcbcbcbcbcbcb.c', '.abb....b.b.b.b.b.b.b...b.', '..........b.b.b.b.b.......'];
rows.forEach((r, j) => [...r].forEach((ch, i) => {
if (ch === '.') return;
const x = x0 + i, y = y0 + j;
L.p(x, y, mole_col(G, P.SHALE, { a: 0.5, b: 0.72, c: 0.9, d: 0.2 }[ch], x, y, 0.2));
if (ch !== 'd' && !L.g(x, y + 1)) return;
if (ch !== 'd') L.p(x, y + 1, mix(L.g(x, y + 1), '#000000', 0.25));
}));
}
function mole_crystals(L, G) {
const P = mole_P, cx = G.CX, cy = G.CY;
for (let y = cy - 6; y <= cy + 8; y++) for (let x = cx - 13; x <= cx + 13; x++) {
const d = Math.hypot((x + 0.5 - cx) / 13, (y + 0.5 - cy - 1.5) / 6.5);
if (d <= 1) L.p(x, y, mole_q(P.ROCK, d > 0.82 ? (y > cy + 1 ? 0.55 : 0.12) : 0.1, x, y));
}
const X = [[-1, 4, -0.15, -1, 16, 2.6], [4, 4, 0.4, -1, 12, 2.3], [-6, 5, -0.75, -0.7, 10, 2.1], [9, 6, 0.95, -0.45, 8, 1.8], [-10, 6, -1, -0.2, 7, 1.6], [2, 6, 0.1, -1, 7, 1.8], [-3, 6, -0.4, -1, 6, 1.6]];
for (const [bx, by, dx0, dy0, len, hw] of X) {
const l = Math.hypot(dx0, dy0), dx = dx0 / l, dy = dy0 / l, px = -dy, py = dx;
const ax = cx + bx, ay = cy + by, tx = ax + dx * len, ty = ay + dy * len;
const poly = [[ax + px * hw, ay + py * hw], [tx - dx * 2.4 + px * hw, ty - dy * 2.4 + py * hw], [tx, ty], [tx - dx * 2.4 - px * hw, ty - dy * 2.4 - py * hw], [ax - px * hw, ay - py * hw]];
const [x0, y0, x1, y1] = mole_bbox(poly);
const T = Layer(L.w, L.h);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
if (!mole_pip(poly, x + 0.5, y + 0.5)) continue;
const qx = x + 0.5 - ax, qy = y + 0.5 - ay, al = (qx * dx + qy * dy) / len, ac = (qx * px + qy * py) / hw;
let v = ac > 0.3 ? 0.4 : ac > -0.35 ? 0.86 : 0.62;               // three faces: shadow, the bright front, lit by the lamp
if (al > 0.8) v += 0.12;
if (al < 0.25) v -= 0.22 * (0.25 - al) * 4;
T.p(x, y, mole_q(P.QTZ, v, x, y, 0.25));
}
T.outlineSel(0.8, '#04060a');
for (let i = 0; i < T.d.length; i++) if (T.d[i]) L.d[i] = T.d[i];
}
for (let y = cy - 26; y <= cy + 24; y++) for (let x = cx - 30; x <= cx + 30; x++) {
const c = L.g(x, y); if (!c) continue;
const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy + 4) * 1.15);
if (d < 11 || d > 24) continue;
const k = d < 15 ? 0.09 : d < 19 ? 0.05 : (mole_B4[((y & 3) << 2) | (x & 3)] < 5 ? 0.04 : 0);
if (k) L.d[y * L.w + x] = mix(c, '#7ccbe0', k);
}
}
function mole_post(L, G, x0, y0, y1, w = 8, seed = 0) {
const P = mole_P;
for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) {
const x = x0 + i, nx = (i + 0.5) / w * 2 - 1;
const toL = Math.sign(G.LX - (x0 + w / 2)) || 1;           // the lamp's side
let v = 0.56 + 0.36 * nx * toL - 0.2 * nx * nx;
const gr = mole_vn(i * 0.9 + seed, y * 0.12, 71);           // grain and checks
v += (gr - 0.5) * 0.16;
if (mole_hash(x0 + i, Math.floor(y / 5), 72 + seed) < 0.06) v -= 0.16;
if (i === (toL > 0 ? w - 1 : 0)) v += 0.06; else if (i === 0 || i === w - 1) v -= 0.16;
if ((y - y0) % 23 === 7 && i > 1 && i < w - 2 && mole_hash(x0, y, 73) < 0.5) v -= 0.12;  // axe marks
if (y > y1 - 2) v -= 0.12;
let c = mole_col(G, P.TIMB, v, x, y, 0.4);
if (i === (toL > 0 ? 0 : w - 1) && mole_cool(G, x, y) > 0.12) c = mix(c, P.RIM, 0.32);   // the crystals' light on its far side
L.p(x, y, c);
}
}
function mole_cap(L, G, x0, x1, y0, h = 7) {
const P = mole_P;
for (let x = x0; x <= x1; x++) for (let j = 0; j < h; j++) {
const y = y0 + j, ny = (j + 0.5) / h * 2 - 1;
let v = 0.4 + 0.26 * ny - 0.16 * ny * ny;                    // lit from below: the lamp hangs under it
v += (mole_vn(x * 0.12, j * 0.9, 74) - 0.5) * 0.18;
if (j === 0) v -= 0.12;
if (mole_hash(Math.floor(x / 6), j, 75) < 0.07) v -= 0.12;
L.p(x, y, mole_col(G, P.TIMB, v, x, y, 0.4));
}
}
function mole_poles(L, G, x0, x1, ybot) {
const P = mole_P;
for (let x = x0; x <= x1; x++) for (let y = 0; y < ybot; y++) L.p(x, y, mole_col(G, P.HUMUS, 0.32 + 0.1 * mole_vn(x * 0.4, y * 0.4, 76), x, y));
for (let i = 0, px = x0 + 1; px < x1 - 2; i++) {
const r = 2 + mole_hash(i, 0, 77) * 1.1, pcx = px + r, pcy = ybot - r - 0.2;
for (let y = Math.floor(pcy - r); y <= pcy + r; y++) for (let x = Math.floor(pcx - r); x <= pcx + r; x++) {
const dx = x + 0.5 - pcx, dy = y + 0.5 - pcy, d = Math.hypot(dx, dy);
if (d > r) continue;
let v = d > r - 0.8 ? 0.36 : 0.62 - d / r * 0.15;            // the cut end: rings, bark rim
if (Math.abs(d - r * 0.5) < 0.4) v -= 0.08;
v += (dx * 0.03 + dy * 0.05);
L.p(x, y, mole_col(G, P.TIMB, v, x, y, 0.3));
}
px += r * 2 + 1 + Math.floor(mole_hash(i, 1, 77) * 2);
}
}
function mole_root(L, G, x0, y0, len, seed, k = 1) {
const P = mole_P;
let x = x0;
for (let j = 0; j < len; j++) {
const y = y0 + j, f = j / len;
x += (mole_hash(seed, j, 81) - 0.5) * 0.9 + Math.sin(j * 0.4 + seed) * 0.12;
const wd = f < 0.3 ? 2 : 1, xi = Math.round(x);
const side = Math.sign(G.LX - xi) || 1;
for (let i = 0; i < wd; i++) {
const lit = wd === 2 ? ((i === 1) === (side > 0) ? 0.86 : 0.5) : 0.72;
L.p(xi + i, y, mole_col(G, P.ROOT, lit * k - f * 0.14, xi + i, y, 0.3));
}
if (j > 3 && mole_hash(seed, j, 82) < 0.1) {                 // a side rootlet
const dir = mole_hash(seed, j, 83) < 0.5 ? -1 : 1;
for (let s = 1; s < 4 + mole_hash(seed, j, 84) * 4; s++) L.p(xi + dir * Math.ceil(s * 0.7), y + s, mole_col(G, P.ROOT, 0.56 * k, xi, y + s, 0.3));
}
if (j === len - 1 && mole_hash(seed, 0, 85) < 0.4) L.p(xi, y + 1, mole_col(G, P.HUMUS, 0.8, xi, y + 1)).p(xi + 1, y + 1, mole_col(G, P.HUMUS, 0.6, xi, y + 1)).p(xi, y + 2, mole_col(G, P.HUMUS, 0.5, xi, y + 2));   // a clod of soil caught at the tip
}
}
function mole_drift(L, G, glow) {
const P = mole_P, cx = G.cx, x0 = cx + G.tun, x1 = x0 + 46, top = 39, FY = G.FY;
const VX = x0 + 24, VY = 60;
for (let y = top + 5; y <= FY + 3; y++) for (let x = x0 + 5; x < x1 - 5; x++) {
const s = Math.max(Math.abs(x + 0.5 - VX) / (x1 - 5 - VX), Math.abs(y + 0.5 - VY) / (FY + 3 - VY));   // 1 at the mouth, 0 deep in
let v = 0.08 + 0.3 * s * s + (mole_vn(x * 0.3, y * 0.3, 91) - 0.5) * 0.12 * s;
const fg = Math.hypot(x + 0.5 - (VX + 1), (y + 0.5 - (VY + 2)) * 1.3);  // the far lamp's light
v += 0.5 * Math.exp(-fg / 7) * glow;
let c = mole_q(y > VY + 2 + (FY - VY) * 0.1 ? P.FLOOR : P.HUMUS, v, x, y, 0.5);
if (fg < 14) c = mix(c, P.WARM, 0.25 * Math.exp(-fg / 6) * glow);
L.p(x, y, c);
}
for (const s of [0.66, 0.42, 0.26]) {
const fx0 = Math.round(VX + (x0 - VX) * s), fx1 = Math.round(VX + (x1 - 1 - VX) * s), ft = Math.round(VY + (top - VY) * s), fb = Math.round(VY + (FY + 2 - VY) * s);
const pw = Math.max(1, Math.round(6 * s)), v = 0.1 + s * 0.3 + (s === 0.42 ? 0.18 * glow : 0);
for (let y = ft; y <= fb; y++) for (let i = 0; i < pw; i++) { L.p(fx0 + i, y, mole_q(P.TIMB, v + (i === pw - 1 ? 0.06 : 0), fx0 + i, y, 0.4)); L.p(fx1 - i, y, mole_q(P.TIMB, v - (i === pw - 1 ? 0.04 : 0), fx1 - i, y, 0.4)); }
for (let x = fx0; x <= fx1; x++) for (let j = 0; j < Math.max(1, Math.round(5 * s)); j++) L.p(x, ft + j, mole_q(P.TIMB, v + (j ? 0.05 : -0.03), x, ft + j, 0.4));
}
const lx = VX + 1, ly = VY - 1;
L.p(lx, Math.round(VY + (top - VY) * 0.42) + 2, mole_q(P.IRON, 0.3, 0, 0)).p(lx, ly - 2, mole_q(P.IRON, 0.35, 0, 0));
L.p(lx, ly - 1, P.BRASS[3]).p(lx, ly, P.FLAME[3]).p(lx, ly + 1, P.BRASS[2]);
for (const side of [-1, 1]) {
const bx = VX + side * 12;
for (let y = VY + 3; y <= FY + 4; y++) {
const t = (y - VY) / (FY + 4 - VY), x = Math.round(VX + (bx - VX) * t + side * 0.5);
L.p(x, y, mole_q(P.IRON, 0.25 + 0.4 * t + (mole_lamp(G, x, y) * 0.5), x, y));
}
}
for (let y = VY + 5; y <= FY + 3; y += 2 + Math.round((y - VY) / 10)) {
const t = (y - VY) / (FY + 4 - VY);
for (let x = Math.round(VX - 13 * t); x <= Math.round(VX + 13 * t); x++) if (!L.g(x, y) || true) L.p(x, y, mole_q(P.TIMB, 0.12 + 0.2 * t, x, y));
}
mole_post(L, G, x0, top, FY + 2, 6, 3); mole_post(L, G, x1 - 6, top, FY + 2, 6, 5);
mole_cap(L, G, x0 - 3, x1 + 2, top - 1, 6);
}
function mole_floor(L, G) {
const P = mole_P, W = G.W, cx = G.cx, FY = G.FY, CT = G.CT;
for (let y = FY; y < CT; y++) for (let x = 0; x < W; x++) {
const u = x - cx, dpt = (y - FY) / (CT - FY);
let a = 0.44 + 0.1 * dpt + 0.12 * (mole_vn(u * 0.18, y * 0.7, 101) - 0.5);
if (mole_hash(u, y, 102) < 0.05) a += 0.18;
if (y === FY) a = 0.26;
L.p(x, y, mole_col(G, P.FLOOR, a, x, y));
}
for (let us = -400; us <= 400; us += 9) {
for (let y = 87; y <= 94; y++) {
const x = Math.round(cx + us * (1 - (94 - y) * 0.011));
if (x < -2 || x > W + 2) continue;
for (let i = 0; i < 3; i++) L.p(x + i, y, mole_col(G, P.TIMB, i === 0 ? 0.5 : i === 2 ? 0.2 : 0.34, x + i, y, 0.3));
}
}
for (const [ry, hi] of [[88, 0.55], [92, 0.75]]) for (let x = 0; x < W; x++) {
L.p(x, ry, mole_col(G, P.IRON, hi + 0.15 * mole_lamp(G, x, ry), x, ry, 0.3));
L.p(x, ry + 1, mole_col(G, P.RUST, 0.32, x, ry + 1, 0.3));
L.p(x, ry + 2, mole_col(G, P.FLOOR, 0.14, x, ry + 2));
}
}
function mole_tub(L, G, glints) {
const P = mole_P, x0 = G.cx + 66, x1 = G.cx + 112, top = 69, bot = 85;
const edge = y => (y - top) / (bot - top) * 4;
for (let y = top; y <= bot; y++) for (let x = x0; x <= x1; x++) {
const e = edge(y);
if (x < x0 + e || x > x1 - e) continue;
const i = x - x0 - e, wdt = x1 - x0 - 2 * e, f = i / wdt;
let v = 0.5 - f * 0.22 - (y - top) * 0.008;
if (i < 1) v = 0.62; if (f > 0.97) v = 0.2;
if (Math.abs(i - wdt * 0.5) < 0.6) v -= 0.14;                     // the seam
if (y === top + 2 || y === bot - 2) v += 0.12;                     // the bands
if ((y === top + 2 || y === bot - 2) && Math.round(i) % 5 === 2) { L.p(x, y, mole_col(G, P.IRON, 0.7, x, y)); continue; }
const rs = mole_vn(x * 0.35, y * 0.35, 111);
let c = rs > 0.62 ? mole_col(G, P.RUST, v + 0.08, x, y) : mole_col(G, P.IRON, v * 0.85, x, y);
L.p(x, y, c);
}
for (let x = x0 - 1; x <= x1 + 1; x++) { L.p(x, top - 1, mole_col(G, P.IRON, 0.8 - (x - x0) * 0.006, x, top - 1)); L.p(x, top, mole_col(G, P.IRON, 0.42, x, top)); }
for (let x = x0 + 1; x <= x1 - 1; x++) {
const f = (x - x0) / (x1 - x0), hgt = 6 * Math.sin(Math.PI * Math.min(1, f * 1.05)) + 2 * mole_vn(x * 0.3, 0, 112);
for (let y = Math.round(top - 1 - hgt); y < top - 1; y++) {
const lump = mole_vn(x * 0.55, y * 0.55, 113), edgeL = mole_vn((x - 1) * 0.55, (y - 1) * 0.55, 113);
let v = 0.36 + (lump - edgeL) * 1.6 + (lump > 0.6 ? 0.1 : 0);
let c = mole_col(G, lump > 0.5 ? P.ROCK : P.GRAV, v + 0.2, x, y);
if (mole_hash(x, y, 114) < 0.06) { c = mole_col(G, P.GOLD, 0.75, x, y, 0.2); if (mole_hash(x, y, 115) < 0.5) glints.push([x, y, 1]); }
L.p(x, y, c);
}
}
for (const wx of [x0 + 8, x1 - 8]) {
for (let y = 84; y <= 92; y++) for (let x = wx - 4; x <= wx + 4; x++) {
const d = Math.hypot(x + 0.5 - wx - 0.5, y + 0.5 - 88.5);
if (d > 4.4) continue;
let v = d > 3.4 ? 0.5 : d < 1.2 ? 0.55 : 0.2;
if (d > 3.4 && (x < wx || y < 88)) v = 0.66;
if (d <= 3.4 && d > 1.2 && (Math.abs(x - wx) < 0.6 || Math.abs(y - 88) < 0.6)) v = 0.38;
L.p(x, y, mole_col(G, P.IRON, v, x, y, 0.2));
}
L.rect(wx - 2, 83, 5, 2, mole_col(G, P.IRON, 0.3, wx, 83));
}
L.rect(x0 - 4, 80, 4, 2, mole_col(G, P.IRON, 0.5, x0 - 3, 80)).rect(x1 + 1, 80, 4, 2, mole_col(G, P.IRON, 0.3, x1 + 2, 80));
}
function mole_lampBody(L, G) {
const P = mole_P, lx = G.LX, ly = G.LY, B = P.BRASS, I = P.IRON;
L.p(lx + 3, ly - 12, I[4]).p(lx + 4, ly - 12, I[6]).p(lx + 5, ly - 12, I[3]);   // the spike in the post
L.p(lx - 1, ly - 12, B[4]).p(lx, ly - 13, B[5]).p(lx + 1, ly - 13, B[6]).p(lx + 2, ly - 12, B[4]).p(lx + 1, ly - 11, B[3]); // the ring
L.rect(lx - 2, ly - 10, 5, 1, B[6]).rect(lx - 3, ly - 9, 7, 1, B[5]).rect(lx - 3, ly - 8, 7, 1, B[3]); // the top
for (let y = ly - 7; y <= ly - 4; y++) for (let x = lx - 2; x <= lx + 2; x++) L.p(x, y, ((x + y) & 1) ? I[5] : I[3]); // the gauze
for (let y = ly - 3; y <= ly + 2; y++) for (let x = lx - 3; x <= lx + 3; x++) {    // the glass
const e = x === lx - 3 || x === lx + 3;
L.p(x, y, e ? (x < lx ? '#a86a34' : '#d89a4c') : '#f4c070');
}
for (const x of [lx - 3, lx + 3]) for (let y = ly - 7; y <= ly + 2; y++) if (y < ly - 3 || (y & 1)) L.p(x, y, x < lx ? I[4] : I[6]); // the pillars
L.rect(lx - 4, ly + 3, 9, 1, B[6]).rect(lx - 4, ly + 4, 9, 2, B[4]).rect(lx - 3, ly + 6, 7, 1, B[2]).p(lx + 3, ly + 4, B[6]); // the oil pot
}
function mole_flame(d, W, G, fk) {
const P = mole_P, lx = G.LX, ly = G.LY, F = P.FLAME, k = [0, 1, 0, 2, 1, 0, 0, 1, 2][fk % 9];
const put = (x, y, c) => { d[y * W + x] = c; };
put(lx, ly, F[4]); put(lx, ly + 1, F[3]); put(lx - 1, ly + 1, F[2]); put(lx + 1, ly + 1, F[2]);
put(lx, ly - 1, k === 2 ? F[3] : F[2]);
if (k === 1) put(lx + 1, ly - 1, F[2]);
if (k !== 2) put(lx, ly - 2, F[1]);
}
function mole_candles(d, W, G, t) {
const F = mole_P.FLAME;
G.cand.forEach(([x, y], i) => {
if (x < 1 || x >= W - 1) return;
const k = [0, 1, 0, 0, 2, 1, 0, 1][(Math.floor(t / 130) + i * 3) % 8];
d[y * W + x] = F[4]; d[(y - 1) * W + x] = F[3]; d[(y - 2) * W + x + (k === 2 ? 1 : 0)] = F[k === 1 ? 2 : 1];
if (k === 1) d[(y - 3) * W + x] = F[0];
});
}
function mole_glow(d, mask, W, H, x0, y0, r0, r1, k, col) {
for (let y = Math.max(0, Math.floor(y0 - r1)); y <= Math.min(H - 1, y0 + r1); y++) for (let x = Math.max(0, Math.floor(x0 - r1)); x <= Math.min(W - 1, x0 + r1); x++) {
const i = y * W + x; if (mask && mask[i]) continue;
const dd = Math.hypot(x + 0.5 - x0, (y + 0.5 - y0) * 1.1);
if (dd < r0 || dd > r1) continue;
if (dd > (r0 + r1) / 2 && !dith(x, y)) continue;
d[i] = mix(d[i], col, k);
}
}
function mole_handle(L, G, x0, y0, x1, y1) {
const P = mole_P, n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
for (let s = 0; s <= n; s++) {
const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
L.p(x, y, mole_col(G, P.TIMB, 0.62, x, y, 0.2)).p(x + 1, y, mole_col(G, P.TIMB, 0.95, x + 1, y, 0.2)).p(x + 2, y, mix(mole_col(G, P.TIMB, 0.4, x + 2, y, 0.2), P.RIM, 0.3 * Math.min(1, mole_cool(G, x, y) * 3)));
}
}
function mole_tools(L, G) {
const P = mole_P, cx = G.cx;
const sb = cx - 108;
mole_handle(L, G, sb - 1, 76, sb - 13, 47);
const gx = sb - 13, gy = 47;
for (const [dx, dy] of [[-2, -3], [-1, -4], [0, -4], [1, -4], [2, -4], [3, -3], [-2, -2], [3, -2], [-2, -1], [3, -1]]) L.p(gx + dx, gy + dy, mole_col(G, P.TIMB, dy === -4 ? 0.8 : 0.5, gx + dx, gy + dy, 0.2));
for (let y = 75; y <= 88; y++) {
const hw = y < 78 ? 1 + (y - 75) : y > 85 ? 4 - (y - 85) : 4, xc = sb + Math.round((y - 75) * 0.08);
for (let x = xc - hw; x <= xc + hw; x++) {
let v = 0.46 + (x - xc) * 0.06 + (y < 78 ? 0.12 : 0) - (y === 88 ? 0.2 : 0);
if (mole_hash(x, y, 141) < 0.2) v -= 0.12;
L.p(x, y, mole_col(G, mole_hash(x >> 1, y >> 1, 142) < 0.35 ? P.RUST : P.IRON, v, x, y, 0.3));
}
}
const p0 = [cx - 118, 88], p1 = [cx - 102, 55];
mole_handle(L, G, p0[0], p0[1], p1[0], p1[1]);
const hx = p1[0] + 1, hy = p1[1];
const head = [[-10, 4, 0.3], [-9, 2, 0.5], [-8, 1, 0.6], [-6, 0, 0.7], [-4, -1, 0.75], [-2, -1, 0.8], [0, -1, 0.85], [2, -1, 0.85], [4, -1, 0.8], [6, 0, 0.8], [8, 1, 0.72], [10, 2, 0.6], [11, 4, 0.4]];
for (const [dx, dy, v] of head) { L.p(hx + dx, hy + dy, mole_col(G, P.IRON, v, hx + dx, hy + dy, 0.2)); L.p(hx + dx + 1, hy + dy, mole_col(G, P.IRON, v, hx + dx, hy + dy, 0.2)); L.p(hx + dx, hy + dy + 1, mole_col(G, P.IRON, v * 0.5, hx + dx, hy + dy, 0.2)); }
L.rect(hx - 1, hy - 2, 3, 4, mole_col(G, P.IRON, 0.45, hx, hy)).p(hx - 1, hy - 2, mole_col(G, P.IRON, 0.8, hx, hy));
for (const [dx, dy] of head) if (dx > -6) L.p(hx + dx, hy + dy, mix(L.g(hx + dx, hy + dy), P.RIM, 0.45));
for (let y = 76; y <= 86; y++) { const x = sb + 4 + Math.round((y - 75) * 0.08) - (y < 78 ? 4 - (y - 75) : 0); L.p(x, y, mix(L.g(x, y) || P.RIM, P.RIM, 0.4)); }
}
function mole_spider(L, G, x, y, dir) {
const P = mole_P;
for (let i = 0; i < 5; i++) L.p(x - dir * (i + 1), y + 4 + (i > 2 ? 1 : 0), mole_q(P.IRON, i === 0 ? 0.7 : 0.45, 0, 0));
L.p(x - 1, y + 3, mole_q(P.IRON, 0.5, 0, 0)).p(x + 1, y + 3, mole_q(P.IRON, 0.6, 0, 0)).p(x, y + 4, mole_q(P.IRON, 0.55, 0, 0));
for (let j = 1; j <= 3; j++) { L.p(x, y + j, '#e8d8b0'); L.p(x + dir, y + j, '#b8a480'); }
L.p(x, y + 1, '#fff0c8').p(x - dir, y + 2, '#d8c8a0');                    // a run of wax
}
function mole_sack(L, G, x0, y1, w, h, seed) {
const P = mole_P;
for (let y = y1 - h; y <= y1; y++) for (let x = x0; x <= x0 + w; x++) {
const f = (y - (y1 - h)) / h, half = w / 2 * (0.55 + 0.45 * Math.sin(Math.min(1, f * 1.3) * Math.PI / 2)), cxs = x0 + w / 2;
if (Math.abs(x + 0.5 - cxs) > half) continue;
const nx = (x + 0.5 - cxs) / half;
let v = 0.5 + nx * 0.2 - f * 0.1 - nx * nx * 0.2;
if (f < 0.22 && ((x + y) & 1)) v -= 0.12;                                // gathered at the neck
if (Math.abs(Math.sin(x * 0.9 + y * 0.3 + seed)) < 0.12 && f > 0.3) v -= 0.1;
L.p(x, y, mole_col(G, P.CLOTH, v, x, y, 0.3));
}
const cxs = Math.round(x0 + w / 2);
L.p(cxs - 1, y1 - h + 3, mole_col(G, P.ROOT, 0.8, cxs, y1 - h)).p(cxs, y1 - h + 3, mole_col(G, P.ROOT, 0.9, cxs, y1 - h)).p(cxs + 1, y1 - h + 3, mole_col(G, P.ROOT, 0.7, cxs, y1 - h));
}
function mole_far(L, G, glints) {
const P = mole_P, cx = G.cx, W = G.W;
for (const [x, y] of G.cand) mole_spider(L, G, x, y, x < cx ? 1 : -1);
if (cx - 180 > 0) {
mole_sack(L, G, cx - 252, 87, 13, 15, 1); mole_sack(L, G, cx - 240, 88, 15, 18, 2); mole_sack(L, G, cx - 226, 87, 12, 12, 3);
const rx = cx - 232, ry = 54;                                            // the riddle: a round wooden frame, a wire mesh
for (let y = ry - 9; y <= ry + 9; y++) for (let x = rx - 9; x <= rx + 9; x++) {
const d = Math.hypot(x + 0.5 - rx, (y + 0.5 - ry) * 1.05);
if (d > 8.6) continue;
if (d > 7) L.p(x, y, mole_col(G, P.TIMB, y < ry ? 0.7 : 0.4, x, y, 0.2));
else if (((x + 99) % 3 === 0) || ((y + 99) % 3 === 0)) L.p(x, y, mole_col(G, P.IRON, 0.5, x, y, 0.2));
}
L.p(rx, ry - 10, mole_q(P.IRON, 0.6, 0, 0));
}
if (cx + 200 < W) {
for (let x = cx + 210; x <= cx + 252; x++) {
const f = (x - (cx + 210)) / 42, hgt = 15 * Math.sin(Math.PI * f) * (0.85 + 0.15 * Math.sin(x * 0.4)) + 2;
for (let y = Math.round(G.FY + 2 - hgt); y <= G.FY + 3; y++) {
const lump = mole_vn(x * 0.5, y * 0.5, 301), up = mole_vn((x - 1) * 0.5, (y - 1) * 0.5, 301);
L.p(x, y, mole_col(G, lump > 0.55 ? P.ROCK : P.GRAV, 0.42 + (lump - up) * 1.4 + (y < G.FY + 2 - hgt + 1 ? 0.12 : 0), x, y, 0.3));
}
}
mole_handle(L, G, cx + 236, 70, cx + 242, 50);
for (const [x0, y0, w, h] of [[cx + 262, 70, 20, 17], [cx + 266, 56, 15, 14]]) {
for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
let v = 0.5 + ((y - y0) % 5 === 0 ? -0.18 : 0) + (x === x0 || x === x0 + w - 1 ? -0.1 : 0) + (y === y0 ? 0.16 : 0);
if (Math.abs((x - x0) - (y - y0) * w / h) < 0.8) v += 0.1;              // the brace
L.p(x, y, mole_col(G, P.TIMB, v, x, y, 0.3));
}
}
}
}
function mole_room(W, H, G) {
const P = mole_P, L = Layer(W, H), cx = G.cx, glints = [];
mole_wall(L, G);
mole_roof(L, G);
mole_vein(L, G, [[-58, 44], [-44, 30], [-30, 22], [-22, 14]], glints, 3);
mole_vein(L, G, [[62, 66], [78, 56], [96, 50], [112, 40]], glints, 11);
mole_vein(L, G, [[-280, 60], [-250, 48], [-215, 50], [-185, 36]], glints, 19);
mole_vein(L, G, [[184, 72], [214, 60], [236, 62], [270, 44]], glints, 27);
const lime = u => { const B = mole_bands(u); return Math.round((B[5] + B[6]) / 2); };
mole_ammonite(L, G, -134, lime(-134), 6.5);
mole_ammonite(L, G, -232, lime(-232), 4.5);
mole_ammonite(L, G, 236, lime(236) + 1, 3.5);
{ const B = mole_bands(176); mole_fish(L, G, 176, Math.round((B[3] + B[4]) / 2) - 2); }
mole_crystals(L, G);
for (const [u, y, pw] of [[-70, 47, 1], [-36, 26, 2], [34, 26, 4], [104, 60, 3], [-156, 79, 5], [-212, 44, 5], [222, 30, 0], [-262, 74, 2], [252, 68, 1]]) mole_wallGem(L, G, u, y, pw, glints);
mole_drift(L, G, 1);
mole_floor(L, G);
const [pl, pr] = G.posts;
mole_poles(L, G, cx + pl - 6, cx + pr + 14, 9);
mole_cap(L, G, cx + pl - 7, cx + pr + 15, 9, 7);
mole_post(L, G, cx + pl, 16, 87, 8, 1);
mole_post(L, G, cx + pr, 16, 87, 8, 2);
for (const u0 of [-262, 196]) {
if (cx + u0 + 70 < 0 || cx + u0 - 70 > W) continue;
mole_poles(L, G, cx + u0 - 6, cx + u0 + 62, 9);
mole_cap(L, G, cx + u0 - 7, cx + u0 + 63, 9, 7);
mole_post(L, G, cx + u0, 16, 87, 8, u0 & 7);
mole_post(L, G, cx + u0 + 56, 16, 87, 8, (u0 >> 2) & 7);
}
const PR = Layer(W, H);
mole_tub(PR, G, glints);
mole_tools(PR, G);
mole_far(PR, G, glints);
PR.outlineSel(0.7, P.OUT);
for (let i = 0; i < PR.d.length; i++) if (PR.d[i]) L.d[i] = PR.d[i];
mole_lampBody(L, G);
const roots = [[-50, 16, 14], [-45, 16, 24], [-39, 16, 10], [-30, 16, 15], [24, 16, 9], [29, 16, 12], [37, 16, 22], [44, 16, 17], [48, 16, 9], [-57, 15, 7], [64, 16, 9],
[-84, 6, 9], [-108, 6, 6], [74, 6, 5], [168, 6, 14], [-176, 6, 12], [-190, 6, 22], [-205, 6, 9], [178, 6, 18], [188, 6, 10], [236, 6, 24], [246, 6, 8], [-232, 15, 14], [-246, 15, 9]];
roots.forEach(([u, y, len], i) => { if (cx + u > -4 && cx + u < W + 4) mole_root(L, G, cx + u, y, len, i * 13 + 5); });
L.glints = glints;
return L;
}
function mole_ledge(W, H, G) {
const P = mole_P, L = Layer(W, H), cx = G.cx, CT = G.CT, glints = [];
for (let y = CT; y < H; y++) for (let x = 0; x < W; x++) {
const u = x - cx;
let v;
if (y < CT + 4) {                       // the worn top, seen from above
v = 0.66 + (y - CT) * 0.04 + 0.08 * (mole_vn(u * 0.15, y * 0.8, 121) - 0.5);
if (mole_hash(u, y, 122) < 0.04) v -= 0.12;
} else if (y === CT + 4) v = 0.92;       // the front edge catches the lamp
else if (y === CT + 5) v = 0.6;
else {                                   // the front: beds of stone, a chisel-dressed face
const lam = y + 1.5 * Math.sin(u * 0.03) + 0.8 * Math.sin(u * 0.11 + 2), bed = Math.floor(lam / 5);
v = 0.5 - (y - CT - 6) * 0.012 + ((bed & 1) ? 0.05 : -0.03);
const fr = lam - bed * 5;
if (fr < 0.7) v -= 0.14; else if (fr < 1.6) v += 0.06;         // the seams between beds, lit under
if (mole_hash(Math.floor((u + bed * 3) / 4), bed, 123) < 0.12 && fr > 1.6) v -= 0.06;
if (Math.abs(mole_vn(u * 0.05, y * 0.18, 124) - 0.5) < 0.011) v = 0.18;   // a crack
}
const lit = 0.5 + 0.75 * Math.exp(-Math.hypot(x - G.LX, (y - G.LY) * 0.7) / 80);
L.p(x, y, mole_tint(G, mole_q(P.ROCKC, v * lit, x, y, 0.4), x, y, 0.8));
}
const c0 = cx - 17, c1 = cx + 60;
for (let x = c0; x <= c1; x++) {
const e = Math.min(x - c0, c1 - x), hang = Math.min(e + 2, 7 + Math.round(1.5 * Math.sin(x * 0.4) + (mole_hash(x, 0, 131) < 0.3 ? 1 : 0)));
const back = CT - 1 + (e < 3 ? 3 - e : 0) + (mole_vn(x * 0.2, 0, 134) > 0.6 ? 1 : 0);
for (let y = back; y < CT + 5 + hang; y++) {
const u = x - c0, top = y < CT + 4;
let v = top ? 0.56 + 0.05 * Math.sin(u * 0.3) : 0.42 - (y - CT - 4) * 0.015;
if (top && y === back) v = 0.46;
if (y === CT + 4) v = 0.68;
if (!top) v += 0.1 * Math.sin(u * 0.55);                      // folds where it hangs
if (((x + y) & 1) && mole_hash(x, y, 132) < 0.5) v -= 0.05;   // the weave
if (y === CT + 4 + hang) v -= 0.16;
if (e < 1) v -= 0.14;
L.p(x, y, mole_col(G, P.CLOTH, v, x, y, 0.3));
}
if (mole_hash(x, 1, 133) < 0.4) L.p(x, CT + 5 + hang, mole_col(G, P.CLOTH, 0.28, x, CT + 5 + hang));
}
const PF = Layer(W, H);
mole_finds(PF, G, glints);
PF.outlineSel(0.72, P.OUT);
for (let i = 0; i < PF.d.length; i++) if (PF.d[i]) L.d[i] = PF.d[i];
L.glints = glints;
return L;
}
function mole_nugget(L, G, x, y, r, glints) {
const P = mole_P;
for (let j = -r; j <= r; j++) for (let i = -r - 1; i <= r + 1; i++) {
const d = Math.hypot(i / (r + 0.7), j / (r * 0.8 + 0.4)) + (mole_hash(x + i, y + j, 141) - 0.5) * 0.3;
if (d > 1) continue;
const v = 0.6 + i * 0.1 - j * 0.14 + (d < 0.4 ? 0.1 : 0);
L.p(x + i, y + j, mole_col(G, P.GOLD, v, x + i, y + j, 0.3));
}
L.p(x + 1, y - r + 1, P.GOLD[7]);
glints.push([x + 1, y - r + 1, 1]);
}
function mole_tile(L, G, x, y, ch, dirt = 0) {
const P = mole_P, T = P.TILE, dk = c => mole_tint(G, mix(c, '#1a1210', 0.18 + dirt), x, y, 0.6);
L.rect(x, y, 7, 6, dk(T[0])).rect(x + 6, y, 1, 6, dk(T[1])).rect(x, y + 5, 7, 1, dk(T[1])).rect(x, y + 6, 7, 1, dk(T[2]));
L.text(x + 2, y, ch, P.INK);
if (dirt) { L.p(x, y + 4, dk('#3a2a1e')).p(x + 1, y + 5, dk('#3a2a1e')).p(x + 5, y + 4, dk('#4a3626')); }
}
function mole_finds(L, G, glints) {
const P = mole_P, cx = G.cx, CT = G.CT;
{
const px = cx - 138, py = CT - 2;
for (let y = py - 4; y <= py + 2; y++) for (let x = px - 13; x <= px + 13; x++) {
const dx = (x + 0.5 - px) / 13, dy = (y + 0.5 - py) / 3.6;
const d = dx * dx + dy * dy;
if (d > 1) continue;
let v = d > 0.7 ? (dy < 0 ? 0.62 : 0.32) : 0.22 + dx * 0.05;
L.p(x, y, mole_col(G, P.IRON, v, x, y, 0.3));
}
for (let x = px - 11; x <= px + 11; x++) L.p(x, py + 3, mole_col(G, P.IRON, 0.16, x, py + 3));
for (const [dx, dy, r] of [[-6, -1, 1], [-2, -2, 2], [3, -1, 1], [6, -2, 1], [0, 0, 1], [-9, 0, 0], [8, 0, 0]]) mole_nugget(L, G, px + dx, py + dy, r, glints);
}
{
const bx = cx - 116, by = CT - 8, LE = P.LEATH;
for (let y = by; y < by + 5; y++) for (let x = bx + (by + 5 - y); x < bx + 24 + (by + 5 - y); x++)    // the cover, seen from above
L.p(x, y, mole_col(G, LE, 0.62 + (x - bx) * 0.004 + (mole_vn(x * 0.4, y * 0.6, 151) - 0.5) * 0.3, x, y, 0.3));
for (let y = by + 5; y < by + 9; y++) for (let x = bx; x < bx + 24; x++) {                           // the fore-edge of the pages
const pg = y === by + 5 || y === by + 8;
L.p(x, y, pg ? mole_col(G, LE, 0.46, x, y) : mole_col(G, P.CLOTH, 0.7 + ((x + y) & 1 ? 0.06 : 0) - (mole_hash(x, y, 152) < 0.2 ? 0.2 : 0), x, y, 0.2));
}
for (let y = by + 1; y < by + 9; y++) L.p(bx + 24 + Math.max(0, by + 5 - y - 1), y, mole_col(G, LE, 0.3, bx + 24, y));
L.rect(bx + 10, by + 5, 3, 3, P.BRASS[4]).p(bx + 10, by + 5, P.BRASS[6]).p(bx + 12, by + 7, P.BRASS[2]);   // the clasp
for (const [dx, dy] of [[4, 1], [5, 2], [9, 3], [15, 1], [18, 2], [19, 1]]) L.p(bx + dx, by + dy, mole_col(G, P.HUMUS, 0.7, bx + dx, by + dy));
for (let i = 0; i < 9; i++) L.p(bx + 14 + i, by + 2 + Math.round(Math.sin(i * 0.8)), mole_col(G, P.ROOT, 0.6, bx + 14 + i, by + 2));
glints.push([bx + 10, by + 5, 1]);
}
{
const tx = cx - 86;
for (let x = tx - 3; x <= tx + 16; x++) {
const hgt = Math.round(3.5 * Math.sin(Math.PI * (x - tx + 3) / 20) + mole_hash(x, 0, 161));
for (let y = CT - hgt; y < CT; y++) L.p(x, y, mole_col(G, P.HUMUS, 0.62 + (mole_hash(x, y, 162) < 0.3 ? 0.18 : 0) - (y - CT + hgt) * 0.04, x, y, 0.4));
}
mole_tile(L, G, tx, CT - 11, 'Z', 0.05);
mole_tile(L, G, tx + 9, CT - 6, 'K', 0.12);
}
{
const gx = cx + 42;
mole_nugget(L, G, gx, CT - 2, 1, glints); mole_nugget(L, G, gx + 5, CT - 1, 1, glints); mole_nugget(L, G, gx + 2, CT - 4, 1, glints);
const stone = (x, y, pw) => { const c = P.PW[pw]; L.p(x, y, c[2]).p(x + 1, y, c[0]).p(x, y + 1, c[0]).p(x + 1, y + 1, c[1]).p(x + 2, y + 1, mix(c[1], '#000', 0.4)).p(x - 1, y + 1, mix(c[0], c[1], 0.5)); glints.push([x, y, 2, c[2]]); };
stone(gx + 10, CT - 2, 3); stone(gx + 15, CT - 1, 4);
}
{
const gx = cx + 82, fy = CT - 7, c = P.PW[4];
for (let y = fy; y <= CT - 1; y++) for (let x = gx - 9; x <= gx + 9; x++) {
const dx = (x + 0.5 - gx) / 9, dy = (y + 0.5 - fy) / (CT - fy);
if (dx * dx + dy * dy > 1) continue;
L.p(x, y, mole_col(G, P.ROCKC, 0.5 - dx * 0.16 - dy * 0.18 + (mole_hash(x, y, 171) < 0.25 ? -0.1 : 0), x, y, 0.3));
}
for (let y = fy - 4; y <= fy + 4; y++) for (let x = gx - 9; x <= gx + 9; x++) {
const dx = (x + 0.5 - gx) / 8.6, dy = (y + 0.5 - fy) / 3.6, d = Math.hypot(dx, dy);
if (d > 1) continue;
let col;
if (d > 0.86) col = mole_col(G, P.ROCKC, 0.7, x, y);
else if (d > 0.68) col = mole_col(G, P.QTZ, 0.78, x, y, 0.2);
else if (d > 0.3) {                                             // the far wall of the hollow faces us and shows its points
const f = mole_hash(x, y, 172);
col = dy < 0.1 ? (f < 0.22 ? c[2] : f < 0.6 ? c[0] : mix(c[0], c[1], 0.5)) : (f < 0.3 ? c[1] : mix(c[1], '#140a20', 0.45));
} else col = mix(c[1], '#100818', 0.6);
L.p(x, y, col);
}
glints.push([gx - 3, fy - 2, 2, '#f8eeff'], [gx + 2, fy - 2, 2, '#f8eeff']);
}
if (cx - 170 > 0) {
const tx = cx - 204, ty = CT - 5;
for (let x = tx; x < tx + 28; x++) for (let y = ty; y < CT; y++) {
const wall = y === ty || x === tx || x === tx + 27 || (x - tx) % 9 === 0;
L.p(x, y, mole_col(G, P.TIMB, wall ? (y === ty ? 0.85 : 0.6) : 0.3, x, y, 0.2));
}
[[P.GOLD, 0.7], [P.QTZ, 0.7], [P.RUST, 0.7]].forEach(([r, v], i) => { const x = tx + 3 + i * 9; for (const [dx, dy] of [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 0], [4, 2], [0, 2], [1, 2], [2, 2], [3, 2]]) L.p(x + dx, ty + dy + 1, mole_col(G, r, v - dy * 0.12 + dx * 0.04, x + dx, ty + dy, 0.3)); glints.push([x + 1, ty + 1, 1]); });
const bk = [[P.LEATH, 0.6, 26, 4], [P.SHALE, 0.7, 24, 3], [P.CLAY, 0.8, 27, 4]];
let by = CT;
for (const [r, v, w, h] of bk) { const bx = cx - 252 + (w === 24 ? 2 : 0); by -= h; for (let y = by; y < by + h; y++) for (let x = bx; x < bx + w; x++) L.p(x, y, mole_col(G, x > bx + w - 4 ? P.CLOTH : r, (y === by ? v + 0.15 : v) - (x === bx ? 0.2 : 0), x, y, 0.3)); L.p(bx + 4, by + 1, P.BRASS[4]); }
}
if (cx + 150 < G.W) {
const mx = cx + 168;
for (let y = CT - 7; y < CT; y++) for (let x = mx; x < mx + 6; x++) L.p(x, y, mole_col(G, P.IRON, y === CT - 7 ? 0.8 : 0.55 + (x - mx) * 0.04 - (x === mx + 5 ? 0.2 : 0), x, y, 0.3));
for (const [dx, dy] of [[6, 2], [7, 3], [7, 4], [6, 5]]) L.p(mx + dx, CT - 7 + dy, mole_col(G, P.IRON, 0.5, mx + 6, CT - 5));
const sx = cx + 196;
mole_sack(L, G, sx, CT - 1, 12, 9, 7);
for (const [dx, dy, r] of [[14, -1, 1], [18, -1, 0], [16, -3, 0], [21, 0, 0]]) mole_nugget(L, G, sx + dx, CT + dy, r, glints);
for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [1, 2], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [7, 2], [5, 2]]) L.p(cx + 232 + dx, CT - 3 + dy, mole_col(G, P.BRASS, 0.7 - dy * 0.15, cx + 232, CT - 3, 0.2));   // an old key
glints.push([cx + 233, CT - 3, 1]);
}
{
const hx = cx + 104, hy = CT - 3;
L.line(hx, hy + 1, hx + 22, hy - 2, mole_col(G, P.TIMB, 0.7, hx + 10, hy)).line(hx, hy + 2, hx + 22, hy - 1, mole_col(G, P.TIMB, 0.36, hx + 10, hy));
for (const [dx, dy, v] of [[-3, -3, 0.5], [-2, -2, 0.7], [-1, -1, 0.8], [-1, 0, 0.7], [-1, 1, 0.6], [-1, 2, 0.5], [-1, 3, 0.4], [-2, 4, 0.3], [0, -1, 0.5], [0, 0, 0.6], [0, 3, 0.36], [0, 4, 0.3], [-3, -4, 0.4]])
L.p(hx + dx, hy + dy, mole_col(G, P.IRON, v, hx + dx, hy + dy, 0.2));
}
}
function mole_fur(G, n, x, y, bias = 0) {
const P = mole_P, l = mole_dot(n, mole_KEY), g = 1 - n[2];
let v = 0.1 + 0.36 * Math.max(0, l) + 0.72 * Math.pow(g, 1.5) * Math.max(0, l + 0.15) + bias;
v += (mole_vn(x * 0.6, y * 0.9, 7) - 0.5) * 0.08;                 // the nap
const lk = mole_lamp(G, x, y);
let c = mole_q(P.FUR, v * (0.5 + 0.85 * lk), x, y, 0.5);
if (l > 0.2) c = mole_mix(c, '#a87058', Math.min(0.16, 0.12 * l * (0.4 + lk)));
const kc = Math.exp(-Math.hypot(x + 0.5 - G.CX, y + 0.5 - G.CY) / 60), rc = g * g * Math.max(0, -n[0] * 0.9 - n[1] * 0.25) * kc;
if (rc > 0.04) c = mole_mix(c, '#6e9cb6', Math.min(0.42, rc * 1.1));
return c;
}
function mole_body(W, H, G, b) {
const P = mole_P, cx = G.cx, L = Layer(W, H), M = new Uint8Array(W * H);
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= W || y >= H || !c) return; L.d[y * W + x] = c; M[y * W + x] = m; };
const Y = y => y < 92 ? y - b : y;
const fill = (pts, fn, m) => { const [x0, y0, x1, y1] = mole_bbox(pts); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (mole_pip(pts, x + 0.5, y + 0.5)) put(x, y, fn(x, y), m); };
const Pt = pts => pts.map(([u, y]) => [cx + u, Y(y)]);
const lamp = (x, y) => 0.55 + 0.75 * mole_lamp(G, x, y);
const bodyN = (x, y) => mole_ellN(cx - 3, Y(70), 44, 38, x, y);
const body = Pt(mole_cr([[-4, 37], [-16, 35], [-28, 38], [-37, 46], [-42, 57], [-45, 70], [-47, 82], [-46, 92], [-44, 99], [41, 99], [41, 88], [40, 76], [37, 64], [31, 55], [22, 49], [10, 44]], 3));
fill(body, (x, y) => mole_fur(G, bodyN(x, y), x, y), 1);
const apron = Pt(mole_cr([[-14, 51], [-5, 49.5], [6, 49.5], [15, 51.5], [20, 64], [23, 80], [24, 99], [-26, 99], [-25, 80], [-21, 64]], 2));
const inApron = (x, y) => mole_pip(apron, x + 0.5, y + 0.5);
fill(apron, (x, y) => {
const u = x - cx, n = bodyN(x, y), nn = mole_norm(n[0] * 0.75, n[1] * 0.6, n[2] + 0.25);
let v = 0.22 + 0.6 * Math.max(0, mole_dot(nn, mole_KEY));
v += 0.07 * Math.sin(u * 0.45 + (y - 50) * 0.07) * Math.min(1, Math.max(0, (y - 58) / 18));   // slack folds
if (!inApron(x - 1, y) || !inApron(x + 1, y)) v -= 0.08;
if (mole_vn(x * 0.3, y * 0.25, 201) > 0.7) v -= 0.07;                          // soil stains
if (mole_vn(x * 0.9, y * 0.9, 202) > 0.82) v += 0.07;                          // scuffs
return mole_q(P.LEATH, v * lamp(x, y), x, y, 0.45);
}, 3);
for (let y = Y(52); y < 97; y++) for (let x = cx - 28; x <= cx + 26; x++) {
if (M[y * W + x] !== 3) continue;
const edge = !inApron(x - 2, y) || !inApron(x + 2, y) || !inApron(x, y - 2);
if (edge && inApron(x - 1, y) && inApron(x + 1, y) && inApron(x, y - 1) && ((x + y) % 3 === 0)) put(x, y, mole_q(P.LEATH, 0.66 * lamp(x, y), x, y), 3);
}
{
const p0 = cx - 15, p1 = cx + 9, w = p1 - p0, pt = Y(76), pb = 92;
const top = x => pt + Math.round(1.4 * Math.sin(Math.PI * (x - p0) / w));
for (let j = 0; j < 8; j++) for (let i = 0; i < 5; i++) {
const x = cx - 11 + i - Math.round(j * 0.45), y = pt + 2 - j;
const back = i === 4, v = back ? 0.62 : j > 5 ? 0.82 - i * 0.04 : 0.66 - (i & 1) * 0.12;
put(x, y, back ? mole_q(P.TIMB, v * lamp(x, y), x, y) : mole_q(P.CLAW, v * lamp(x, y), x, y, 0.2), 4);
}
for (let j = 0; j < 9; j++) { const x = cx + 3 + Math.round(j * 0.4), y = pt + 2 - j; put(x, y, mole_q(P.TIMB, 0.5 * lamp(x, y), x, y), 4); put(x + 1, y, mole_q(P.TIMB, 0.85 * lamp(x, y), x, y), 4); }
for (let i = -3; i <= 4; i++) { const x = cx + 7 + i, y = pt - 7 + Math.round(i * -0.35); put(x, y, mole_q(P.IRON, (0.8 - Math.abs(i) * 0.04) * lamp(x, y), x, y), 4); put(x, y + 1, mole_q(P.IRON, 0.42 * lamp(x, y), x, y), 4); }
put(cx + 3, pt - 8, mole_q(P.IRON, 0.9, 0, 0), 4);
for (let x = p0; x <= p1; x++) for (let y = top(x); y <= pb; y++) {
const u = x - p0, bl = (u < 2 || u > w - 2) && y > pb - 2;
if (bl) continue;
let v = 0.44 + u * 0.01 + (y - pt) * 0.008 + 0.05 * Math.sin(u * 0.7 + 1);
if (y === top(x)) v = 0.66; else if (y === top(x) + 1) v = 0.3;
if ((u === 1 || u === w - 1 || y === pb - 1) && y > top(x) + 2 && ((x + y) & 1)) v += 0.2;    // stitching
if (u === 0 || u === w) v -= 0.16;
if (mole_vn(x * 0.45, y * 0.4, 203) > 0.74) v -= 0.07;
put(x, y, mole_q(P.LEATH, v * lamp(x, y), x, y, 0.3), 3);
}
put(p0 + 1, top(p0 + 1) + 1, P.BRASS[4], 4); put(p1 - 1, top(p1 - 1) + 1, P.BRASS[5], 4);
}
{
const x0 = cx - 12, y0 = Y(58), sh = [[0, 0], [7, 0], [8, 5], [1, 6]];
for (let j = -1; j <= 7; j++) for (let i = -1; i <= 9; i++) {
const x = x0 + i, y = y0 + j, ins = mole_pip(sh, i + 0.5, j + 0.5);
if (!ins) continue;
const ed = !mole_pip(sh, i - 0.5, j + 0.5) || !mole_pip(sh, i + 1.5, j + 0.5) || !mole_pip(sh, i + 0.5, j - 0.5) || !mole_pip(sh, i + 0.5, j + 1.5);
let v = 0.5 + i * 0.012;
if (ed) v = ((i + j) & 1) ? 0.3 : 0.62;
put(x, y, mole_q(P.LEATH, v * lamp(x, y), x, y, 0.3), 3);
}
}
{
for (let j = 0; j < 12; j++) { const x = cx - 3 - Math.round(Math.sin(j * 0.22) * 2), y = Y(53 + j); put(x, y, mole_q(P.CLOTH, (j & 1 ? 0.5 : 0.75) * lamp(x, y), x, y), 4); }
const lx = cx - 5, ly = Y(64);
const loupe = ['.bcc..', 'bhffc.', 'chgfd.', '.chfb.', '..bba.', '...aa.'];
const lc = { a: P.BRASS[2], b: P.BRASS[4], c: P.BRASS[5], d: P.BRASS[6], f: '#9cc8d4', g: '#f4fcff', h: '#3e5866' };
loupe.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') put(lx + i, ly + j, lc[ch], 4); }));
}
for (let i = 0; i < 11; i++) { const x = cx - 14 - Math.round(i * 0.6), y = Y(51 - i); put(x, y, mole_q(P.LEATH, 0.5 * lamp(x, y), x, y), 3); put(x - 1, y, mole_q(P.LEATH, 0.26, x, y), 3); }
put(cx - 13, Y(52), P.BRASS[5], 4); put(cx + 13, Y(52), P.BRASS[6], 4);
for (let y = Y(66); y <= 88; y++) for (let x = cx + 20; x <= cx + 43; x++) {
const d = Math.hypot((x + 0.5 - (cx + 31)) / 10, (y + 0.5 - (Y(76))) / 10.5);
if (d > 1) continue;
const a = bodyN(x, y), e = mole_ellN(cx + 31, Y(76), 10, 10.5, x, y), n = mole_norm(a[0] + e[0] * 0.6, a[1] + e[1] * 0.6, a[2] + e[2] * 0.6);
put(x, y, mole_fur(G, n, x, y, 0.02), 2);
}
for (let y = Y(70); y <= 86; y++) {                                       // the crease where the arm folds against the body
const x = cx + 21 + Math.round((y - Y(70)) * 0.25);
if (M[y * W + x] === 2) put(x, y, mole_q(P.FUR, 0.08, x, y), 2);
}
const was = L.d.slice(), em = (x, y) => x < 0 || y < 0 || x >= W || y >= H || !was[y * W + x];
for (let y = 0; y < 96; y++) for (let x = cx - 52; x < cx + 6; x++) {
const i = y * W + x; if (!was[i]) continue;
if (em(x - 1, y)) { L.d[i] = mix(was[i], P.RIM, 0.42); if (!em(x + 1, y) && M[i + 1] !== 4) L.d[i + 1] = mix(was[i + 1], P.RIM, 0.16); }
else if (em(x, y - 1) && x < cx - 16) L.d[i] = mix(was[i], P.RIM, 0.3);
}
for (let y = 40; y < 96; y++) for (let x = cx; x < cx + 46; x++) {
const i = y * W + x; if (!was[i] || !em(x + 1, y)) continue;
L.d[i] = mix(L.d[i], '#e0a070', 0.34);
}
L.outlineSel(0.86, P.OUT);
return L;
}
function mole_head(W, H, G, b, blink, sn, spec = 0) {
const P = mole_P, cx = G.cx, L = Layer(W, H), M = new Uint8Array(W * H);
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= W || y >= H || !c) return; L.d[y * W + x] = c; M[y * W + x] = m; };
const fill = (pts, fn, m) => { const [x0, y0, x1, y1] = mole_bbox(pts); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (mole_pip(pts, x + 0.5, y + 0.5)) put(x, y, fn(x, y), m); };
const lift = sn === 1 ? 1 : 0;
const Pt = pts => pts.map(([u, y]) => [cx + u, y - b - (u > 22 ? lift : 0)]);
const lamp = (x, y) => 0.6 + 0.7 * mole_lamp(G, x, y);
const face = Pt(mole_cr([[-17, 27], [-19.5, 34], [-19, 42], [-15, 49], [-7, 53.5], [3, 54.5], [11, 52.5], [18, 49.5], [24, 47.5], [27.5, 46.5], [28.5, 44], [27, 41.5], [21, 39], [14, 35.5], [9, 30], [3, 26], [-7, 24]], 3));
const skN = (x, y) => mole_ellN(cx - 2, 37 - b, 20, 17, x, y);
const A = [cx + 7, 41 - b], T = [cx + 28, 44.5 - b - lift], ax = T[0] - A[0], ay = T[1] - A[1], al = Math.hypot(ax, ay);
const cone = (x, y) => {
const px = x + 0.5 - A[0], py = y + 0.5 - A[1], t = (px * ax + py * ay) / (al * al);
const r = 6.2 * (1 - Math.max(0, t)) + 2.7 * Math.max(0, t), pd = (px * -ay + py * ax) / al;   // + below the axis
const k = Math.max(-0.97, Math.min(0.97, pd / r));
return { n: mole_norm(-ay / al * k, ax / al * k, Math.sqrt(1 - k * k) + 0.08), t, k, inside: Math.abs(pd) < r + 0.3 };
};
fill(face, (x, y) => {
const u = x - cx, s = cone(x, y), onSn = u > 6 && s.inside && s.t > -0.05;
const n = onSn ? s.n : skN(x, y), l = mole_dot(n, mole_KEY), gr = 1 - n[2];
const edge = 0.5 + (mole_hash(x, y >> 1, 211) - 0.5) * 0.14;
if (onSn && s.t > edge) {
let v = 0.3 + 0.55 * Math.max(0, l);
if (s.k > 0.55) v -= 0.12;
if (s.t > 0.62 && ((x * 2 + y) % 4 === 0)) v -= 0.07;            // fine creases round the snout
return mole_q(P.PINK, v * lamp(x, y), x, y, 0.4);
}
let v = 0.14 + 0.48 * Math.max(0, l) + 0.4 * gr * gr * Math.max(0, l + 0.3);
let g = 0;
if (onSn) g = Math.min(1, 0.55 + s.t * 0.9) * (s.k < 0.2 ? 1 : 0.7);
else if (u > 2) g = 0.4 + (u - 2) * 0.05;
else if (u > -8 && y + b > 43) g = 0.26 + (u + 8) * 0.012;
else if (y + b > 48) g = 0.16;
const sv = (0.14 + 0.6 * Math.max(0, l) + 0.3 * gr * gr * Math.max(0, l + 0.3)) * lamp(x, y);
const h = mole_vn(x * 0.7, y * 0.35, 213);
let c = mole_q(P.FUR, v * lamp(x, y), x, y, 0.5);
if (g > 0) c = mix(c, mole_q(P.GRIZ, sv * (0.78 + h * 0.3), x, y, 0.4), Math.min(0.72, g * (0.55 + h * 0.4)));
if (l > 0.2) c = mix(c, '#a26c52', 0.09 * l);
return c;
}, 1);
for (const [u, y] of [[6, 50], [7, 50], [8, 49], [9, 49], [10, 48], [11, 48], [12, 48], [13, 48], [14, 47], [15, 47], [16, 47]]) {
put(cx + u, y - b, '#120a0e', 5);
if (u > 6 && u < 15) put(cx + u, y + 1 - b, mole_q(P.GRIZ, (0.42 + (u > 9 && u < 13 ? 0.1 : 0)) * lamp(cx + u, y), cx + u, y), 5);
}
put(cx + 13, 49 - b, '#cdbd8a', 5);
{
const sx = Math.round(T[0] + 2), sy = Math.round(T[1]), fl = sn === 1 ? 1 : sn === 2 ? -1 : 0, rays = 10;
const SL = Layer(W, H);
for (let i = 0; i < rays; i++) {
const a = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / rays, ca = Math.cos(a), sa = Math.sin(a);
if (ca < -0.45) continue;                                       // the ones turned back into the snout are hidden
const len = 5.2 + fl * 1.2 + (i % 2) * 0.7 - (ca < 0.1 ? 0.5 : 0), lt = ca * 0.6 - sa * 0.5;
let last = null;
for (let r = 1.2; r <= len + 0.01; r += 0.2) {
const x = Math.round(sx + ca * r * 0.8), y = Math.round(sy + sa * r * (fl < 0 ? 0.85 : 1)), f = r / len;
const v = f > 0.8 ? 0.86 + lt * 0.1 : 0.5 + f * 0.24 + lt * 0.12;
SL.p(x, y, mole_q(P.PINK, v * lamp(x, y), x, y, 0.2));
last = [x, y];
}
if (last) SL.p(last[0], last[1], mole_q(P.PINK, (0.95 + lt * 0.05) * lamp(last[0], last[1]), 0, 0));
}
for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) SL.p(sx + x, sy + y, P.PINK[(y < 0 && x >= 0) ? 5 : 4]);
SL.p(sx, sy, '#3a1220').p(sx + 1, sy + 1, '#5a1e2c');
SL.outlineSel(0.82, P.OUT);
for (let i = 0; i < SL.d.length; i++) if (SL.d[i]) { L.d[i] = SL.d[i]; M[i] = 6; }
}
const sb = b - spec, n0 = [cx + 4.5, 36.5 - sb], n1 = [cx + 14.5, 36 - sb];      // spec: how far they've slipped down his nose
{
const ring = (lx, ly, rx, ry) => {
for (let y = Math.floor(ly - ry - 1); y <= ly + ry + 1; y++) for (let x = Math.floor(lx - rx - 1); x <= lx + rx + 1; x++) {
const d = Math.hypot((x + 0.5 - lx) / rx, (y + 0.5 - ly) / ry);
if (d > 1.12) continue;
const i = y * W + x;
if (d > 0.8) put(x, y, P.BRASS[(x + 0.5 - lx) - (y + 0.5 - ly) * 0.6 > 0.5 ? 6 : (x + 0.5 - lx) - (y + 0.5 - ly) * 0.6 > -1.5 ? 4 : 2], 8);
else if (L.d[i]) put(x, y, mix(L.d[i], '#d0a478', 0.16), 8);    // the glass catches a little of the lamp
else put(x, y, mole_q(P.FUR, 0.3, x, y), 8);
}
};
ring(n0[0], n0[1], 4.1, 4.1);
ring(n1[0], n1[1], 2.7, 3.9);
put(cx + 9, 35 - sb, P.BRASS[4], 8); put(cx + 10, 34 - sb, P.BRASS[5], 8); put(cx + 11, 34 - sb, P.BRASS[5], 8); put(cx + 12, 35 - sb, P.BRASS[4], 8);
for (let i = 0; i < 10; i++) put(cx - 1 - i, 35 - sb - Math.round(i * 0.25 + (spec ? i * spec * -0.12 : 0)), P.BRASS[i < 3 ? 3 : 2], 8);
if (blink) {
for (const u of [3, 4, 5, 6]) put(cx + u, 37 - b, mole_q(P.FUR, 0.5, 0, 0), 9);
for (const u of [3, 4, 5]) put(cx + u, 36 - b, mole_q(P.FUR, 0.32, 0, 0), 9);
for (const u of [14, 15]) put(cx + u, 37 - b, mole_q(P.FUR, 0.48, 0, 0), 9);
} else {
put(cx + 4, 36 - b, '#040205', 9); put(cx + 5, 36 - b, '#040205', 9); put(cx + 4, 37 - b, '#100a12', 9); put(cx + 5, 37 - b, '#1c121a', 9);
put(cx + 5, 36 - b, '#f8e6c0', 9);
put(cx + 15, 36 - b, '#040205', 9); put(cx + 15, 37 - b, '#140c16', 9);
}
put(cx + 7, 34 - sb, '#fff0d0', 8); put(cx + 6, 33 - sb, '#e8c898', 8); put(cx + 2, 39 - sb, mix(P.BRASS[3], '#d0a478', 0.3), 8);
put(cx + 16, 34 - sb, '#ffe6b8', 8);
}
const tuft = (x0, y0, rows) => {
const TL = Layer(W, H);
rows.forEach((r, j) => [...r].forEach((ch, i) => {
if (ch === '.') return; const x = x0 + i, y = y0 + j - b;
TL.p(x, y, mole_q(P.GRIZ, { a: 0.28, b: 0.44, c: 0.6, d: 0.76, e: 0.92 }[ch] * lamp(x, y) + 0.05, x, y, 0.2));
}));
const body = TL.d.slice();
TL.outlineSel(0.7, P.OUT);
for (let i = 0; i < TL.d.length; i++) {
if (body[i]) { L.d[i] = body[i]; M[i] = 7; }
else if (TL.d[i] && L.d[i] && M[i] !== 8 && M[i] !== 9) L.d[i] = mix(L.d[i], P.OUT, 0.6);   // its edge, on the face
}
};
tuft(cx - 6, 29, ['a.b.........', '.bccbc.b.c..', '.abcdddcdcb.', '...bccdeedcb', '........bc.c']);
tuft(cx + 11, 29, ['...b.c..b.', '.abcdcdc..', 'abcddeedc.', '....bcd.cb', '.......b..']);
{
const H0 = P.HELM, ocx = cx - 2, base = u => 25.5 - (u - ocx + cx) * 0.11;   // the dome meets the brim along a tilted line
const hN = (x, y) => mole_ellN(ocx, 22 - b, 15, 11.5, x, y);
for (let y = 9 - b; y <= 30 - b; y++) for (let x = ocx - 16; x <= ocx + 16; x++) {
const u = x - cx, d = Math.hypot((x + 0.5 - ocx) / 14.6, (y + 0.5 - (22 - b)) / 11.2);
if (d > 1 || y + b > base(u)) continue;
const n = hN(x, y), l = mole_dot(n, mole_KEY);
let v = 0.18 + 0.62 * Math.max(0, l) + 0.22 * (1 - n[2]) * Math.max(0, l);
const rd = (x + 0.5 - ocx) - 3 + 0.55 * (y + b - 11);            // the ridge, front to back
if (Math.abs(rd) < 0.7) v += 0.18; else if (rd > 0.7 && rd < 1.8) v -= 0.1;
if (y + b > base(u) - 2.2) v -= 0.16;                            // the band
if (y + b > base(u) - 2.2 && y + b <= base(u) - 1.2) v += 0.06;
if (mole_vn(x * 0.35, y * 0.35, 221) > 0.73) v -= 0.1;            // dents
if (mole_vn(x * 1.1, y * 1.1, 222) > 0.84) v += 0.1;              // scuffs
put(x, y, mole_q(H0, v * lamp(x, y), x, y, 0.4), 10);
}
for (let x = ocx - 21; x <= ocx + 20; x++) {
const u = x - cx, e = (x + 0.5 - ocx) / 20.5;
if (Math.abs(e) > 1) continue;
const y0 = Math.floor(base(u)) - b, y1 = Math.round(base(u) + 2.6 * Math.sqrt(1 - e * e)) - b;
for (let y = y0; y <= y1; y++) {
let v = y === y1 ? 0.2 : 0.5 + e * 0.18 + (y === y0 ? 0.08 : 0);
put(x, y, mole_q(H0, v * lamp(x, y), x, y, 0.3), 10);
}
}
const lx = cx + 6, ly = 14 - b, Bm = P.BRASS;
for (let y = ly + 2; y <= ly + 8; y++) for (let x = lx - 1; x <= lx + 1; x++) put(x, y, Bm[x === lx - 1 ? 2 : x === lx ? 4 : 5] , 11);
put(lx, ly + 1, Bm[5], 11); put(lx, ly, Bm[6], 11); put(lx - 1, ly + 1, Bm[3], 11); put(lx + 1, ly + 1, Bm[4], 11);
put(lx - 1, ly + 9, Bm[1], 11); put(lx, ly + 9, Bm[2], 11); put(lx + 1, ly + 9, Bm[2], 11);
const dish = ['.oo..', 'ocdo.', 'odeFo', 'odFWo', 'ocdeo', 'obco.', '.oo..'];
const dc = { b: Bm[3], c: Bm[4], d: Bm[5], e: Bm[6], F: P.FLAME[2], W: P.FLAME[4] };
dish.forEach((r, j) => [...r].forEach((ch, i) => {
if (ch === '.') return;
const x = lx + 2 + i, y = ly + 1 + j;
put(x, y, ch === 'o' ? Bm[(i >= 3) !== (j >= 3) ? 6 : (j < 3 ? 5 : 2)] : dc[ch], ch === 'F' || ch === 'W' ? 12 : 11);
}));
}
const was = L.d.slice(), em = (x, y) => x < 0 || y < 0 || x >= W || y >= H || !was[y * W + x];
for (let y = 0; y < 60; y++) for (let x = cx - 26; x < cx + 8; x++) {
const i = y * W + x; if (!was[i] || M[i] === 8 || M[i] === 9 || M[i] === 11 || M[i] === 7) continue;
if (em(x - 1, y)) L.d[i] = mix(was[i], P.RIM, 0.45);
else if (em(x, y - 1) && x < cx - 6) L.d[i] = mix(was[i], P.RIM, 0.3);
}
L.outlineSel(0.86, P.OUT);
for (const [u0, y0, u1, y1] of [[22, 47, 32, 52], [20, 48, 27, 55], [23, 46, 35, 48], [19, 41, 27, 37]]) {
const n = Math.max(Math.abs(u1 - u0), Math.abs(y1 - y0));
for (let s = 1; s <= n; s++) {
const x = Math.round(cx + u0 + (u1 - u0) * s / n), y = Math.round(y0 - b + (y1 - y0) * s / n);
if (M[y * W + x]) continue;
L.p(x, y, s > n - 3 ? '#4e4848' : '#7c7672');
}
}
return L;
}
const mole_PAW = ['#1b1217', '#2d1f26', '#423037', '#594148', '#71545a', '#8a6a6c', '#a38180', '#bb9a95', '#d2b4ac', '#e6cdc3'];
const mole_HV = mole_norm(mole_KEY[0], mole_KEY[1], mole_KEY[2] + 1);
function mole_skin(L, M, G, blobs, o = {}) {
const W = G.W;
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
for (const b of blobs) { x0 = Math.min(x0, b[0] - b[2]); x1 = Math.max(x1, b[0] + b[2]); y0 = Math.min(y0, b[1] - b[3]); y1 = Math.max(y1, b[1] + b[3]); }
for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) {
if (x < 0 || x >= W || y < 0 || y >= G.H) continue;
let h1 = -9, h2 = -9, n = null;
for (const [bx, by, rx, ry, z0 = 0, rz = 1, flat = 1, tone = 0] of blobs) {
const u = (x + 0.5 - bx) / rx, v = (y + 0.5 - by) / ry, r2 = u * u + v * v;
if (r2 > 1) continue;
const s = Math.sqrt(1 - r2), h = z0 + rz * s;
if (h > h1) { h2 = h1; h1 = h; n = [u, v, s * flat, tone]; } else if (h > h2) h2 = h;
}
if (!n) continue;
const N = mole_norm(n[0], n[1], n[2]), l = mole_dot(N, mole_KEY), sp = Math.pow(Math.max(0, mole_dot(N, mole_HV)), 16);
const lit = 0.52 + 0.6 * mole_lamp(G, x, y) + 0.25 * mole_cool(G, x, y);
let v = (0.12 + 0.56 * Math.max(0, l) + 0.14 * N[2] + n[3]) * lit + sp * 0.2;
if (h2 > -9 && h1 - h2 < 0.1) v -= 0.14;                                  // the crease between two pads
if (N[1] > 0.72) v -= 0.07;                                                // the underside, turned from the light
if (o.wrinkle && N[2] > 0.55 && n[3] >= 0 && ((x * 2 + y * 7) % 9 === 0) && mole_hash(x, y, 241) < 0.6) v -= 0.09;
let c = mole_q(mole_PAW, v, x, y, 0.45);
if (N[0] < -0.55) { const q = mole_cool(G, x, y); if (q > 0.04) c = mole_mix(c, mole_P.RIM, Math.min(0.4, q * 1.6)); }
c = mole_tint(G, c, x, y, 0.55);
L.p(x, y, c); M[y * W + x] = 1;
}
}
function mole_claw(L, M, G, id, P0, P1, P2, w0, o = {}) {
const W = G.W, pts = [];
for (let i = 0; i <= 28; i++) { const s = i / 28, a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s; pts.push([a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1]]); }
const [bx0, by0, bx1, by1] = mole_bbox(pts), pad = Math.ceil(w0 / 2) + 1, soil = o.soil ?? 0.84;
const sg = []; for (let i = 0; i < 28; i++) { const ex = pts[i + 1][0] - pts[i][0], ey = pts[i + 1][1] - pts[i][1], ll = ex * ex + ey * ey || 1; sg.push([pts[i][0], pts[i][1], ex, ey, ll, Math.sqrt(ll)]); }
const cb = [bx0 - w0 / 2 - 0.6, by0 - w0 / 2 - 0.6, bx1 + w0 / 2 + 0.6, by1 + w0 / 2 + 0.6];
for (let y = by0 - pad; y <= by1 + pad; y++) for (let x = bx0 - pad; x <= bx1 + pad; x++) {
if (x < 0 || x >= W || y < 0 || y >= G.H) continue;
const px = x + 0.5, py = y + 0.5;
if (px < cb[0] || px > cb[2] || py < cb[1] || py > cb[3]) continue;          // nowhere near it
let best = 1e9, bi = 0, bf = 0;
for (let i = 0; i < 28; i++) {
const g = sg[i];
let f = ((px - g[0]) * g[2] + (py - g[1]) * g[3]) / g[4]; f = f < 0 ? 0 : f > 1 ? 1 : f;
const qx = px - (g[0] + g[2] * f), qy = py - (g[1] + g[3] * f), dd = qx * qx + qy * qy;
if (dd < best) { best = dd; bi = i; bf = f; }
}
const g = sg[bi]; best = Math.hypot(px - (g[0] + g[2] * bf), py - (g[1] + g[3] * bf));
const bs = (bi + bf) / 28, bt = [g[2] / g[5], g[3] / g[5]], sd = ((px - g[0]) * g[3] - (py - g[1]) * g[2]) / g[5];
const hw = Math.max(0.5, (w0 / 2) * (1 - 0.78 * Math.pow(bs, 1.5)));
if (best > hw + 0.08 || (bs >= 0.999 && best > 0.6)) continue;
const t = Math.max(-1, Math.min(1, sd / hw)), pxn = bt[1], pyn = -bt[0];       // across the claw
const N = mole_norm(pxn * t * 0.85, pyn * t * 0.85, Math.sqrt(1 - t * t * 0.7)), l = mole_dot(N, mole_KEY);
const lit = 0.72 + 0.5 * mole_lamp(G, x, y) + 0.2 * mole_cool(G, x, y);
let v = (0.42 + 0.52 * Math.max(0, l)) * lit;
if (l > 0.82 && bs > 0.12 && bs < 0.75) v += 0.12;                               // the shine down its length
if (Math.abs(t) < 0.18 && bs > 0.2 && bs < 0.7) v -= 0.06;                       // the groove of a flat horn
if (bs < 0.1) v -= 0.16; else if (bs < 0.3 && o.roll) v += 0.1;                                                        // the root, in the finger's shade
if (bs > soil) v = 0.28 + (l > 0.5 ? 0.06 : 0);                                  // soil at the tip
let c = mole_q(mole_P.CLAW, v, x, y, 0.3);
const i = y * W + x, under = M[i];
if (under >= 10 && under !== id && Math.abs(t) > 0.6) c = mole_P.CLAW[1];     // where it lies over the next claw
L.p(x, y, mole_tint(G, c, x, y, 0.45)); M[i] = id;
}
}
function mole_bristle(L, G, pts) { for (const [x, y] of pts) L.p(Math.round(x), Math.round(y), mole_q(mole_P.GRIZ, 0.62 * (0.6 + 0.7 * mole_lamp(G, x, y)), 0, 0)); }
function mole_handL(W, H, G) {
const cx = G.cx, CT = G.CT, L = Layer(W, H), M = new Uint8Array(W * H);
const fing = [[-46, 1.2, -3.2, 8], [-40, 0.7, -2.2, 10], [-34, 0.3, -1.2, 11], [-28, 0, -0.3, 10], [-22.5, 0, 0.4, 8]];
fing.forEach(([u, dy, f, len], i) => {
const kx = cx + u, ky = CT + 1 + dy;
mole_claw(L, M, G, 10 + i, [kx, ky], [kx + f * 0.15, ky + len * 0.55], [kx + f, ky + len], i === 2 ? 6 : 5.4, { soil: 0.82, roll: 1 });
});
const blobs = [[cx - 33, CT - 4.5, 15.5, 6.5, 0, 1, 1.5, 0.02]];                                   // the back of the paw
fing.forEach(([u, dy], i) => {
blobs.push([cx + u + 0.2, CT - 0.2 + dy, 3.1, 4.4, 0.4, 0.66, 1.25, 0.03]);                     // the finger, knuckle to the edge
});
mole_skin(L, M, G, blobs, { wrinkle: 1 });
mole_bristle(L, G, [[cx - 49, CT - 6], [cx - 48, CT - 8], [cx - 46, CT - 9], [cx - 20, CT - 9], [cx - 18, CT - 7]]);
L.outlineSel(0.86, mole_P.OUT);
for (let y = CT - 15; y <= CT - 6; y++) for (let x = cx - 44; x <= cx - 22; x++) {
const dd = Math.hypot((x + 0.5 - (cx - 31)) / 9.5, (y + 0.5 - (CT - 10.5)) / 3.6);
if (dd > 1) continue;
const n = mole_ellN(cx - 32, CT - 9, 12, 7, x, y); L.p(x, y, mole_fur(G, mole_norm(n[0] - 0.2, n[1] - 0.3, n[2] + 0.5), x, y, 0.05));
}
return L;
}
function mole_handR(W, H, G, dx) {
const cx = G.cx + dx, L = Layer(W, H), M = new Uint8Array(W * H);
const cl = [
[[cx - 2, 84.4], [cx - 5, 85.2], [cx - 6.6, 88.4], 4],
[[cx + 2, 84.8], [cx - 0.6, 86.2], [cx - 1.8, 89.4], 4],
[[cx + 5.6, 86.8], [cx + 3.6, 88], [cx + 2.4, 91], 3.8],
[[cx + 8.2, 90], [cx + 6.8, 92], [cx + 5.6, 95], 3.6],
[[cx + 9.8, 93.4], [cx + 9.2, 96], [cx + 8.4, 99], 3.4]];
cl.forEach(([a, b, c, w], i) => mole_claw(L, M, G, 10 + i, a, b, c, w, { soil: 0.84, roll: 1 }));
const blobs = [
[cx + 10.5, 81.6, 10, 5.4, 0, 1, 1.5, 0.02],                                  // the back of the paw, arched over the stone
[cx + 17, 80.5, 6, 5, 0, 0.95, 1.3, 0.01],
[cx - 1.4, 83.3, 2.6, 2.4, 0.42, 0.6, 1, 0.05], [cx + 2.5, 83.6, 2.6, 2.5, 0.42, 0.62, 1, 0.04],   // the fingers, knuckled over its top
[cx + 6.1, 85.6, 2.6, 2.5, 0.42, 0.6, 1, 0.02], [cx + 8.7, 88.8, 2.5, 2.4, 0.4, 0.58, 1, 0],
[cx + 10.3, 92.2, 2.4, 2.3, 0.38, 0.56, 1, -0.03]];
mole_skin(L, M, G, blobs, { wrinkle: 1 });
mole_bristle(L, G, [[cx + 4, 76], [cx + 7, 75], [cx + 1, 77], [cx + 18, 87], [cx + 15, 88]]);
L.outlineSel(0.86, mole_P.OUT);
for (let y = 72; y <= 88; y++) for (let x = cx + 14; x <= cx + 37; x++) {          // the wrist: fur from the arm, ragged over the paw
const dd = Math.hypot((x + 0.5 - (cx + 24)) / (8 + (mole_hash(y, 0, 243) < 0.5 ? 0.8 : 0)), (y + 0.5 - 79.5) / 6.2);
if (dd > 1) continue;
const n = mole_ellN(cx + 24, 79.5, 9, 7, x, y); L.p(x, y, mole_fur(G, mole_norm(n[0] + 0.1, n[1] - 0.4, n[2] + 0.4), x, y, 0.1));
}
return L;
}
function mole_stone(W, H, G, glint) {
const P = mole_P, L = Layer(W, H), x0 = G.cx - 10, y0 = G.CT - 10, Gm = P.GEM;
const rows = ['.....ddee.....', '...bccdeeff...', '..abcdeeefff..', '.aabcdeeeffed.', 'aabbcdddeeedcb', 'aabbccddddccb.', '.aabbcccccbb..', '..aaabbbbba...', '....aaaa......'];
rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') L.p(x0 + i, y0 + j, Gm['abcdef'.indexOf(ch)]); }));
for (const [i, j] of [[0, 4], [1, 4], [0, 5], [1, 5], [1, 6], [2, 6], [2, 7], [3, 7], [4, 8], [5, 8], [1, 3], [2, 5], [3, 6], [4, 7]]) L.p(x0 + i, y0 + j, mix(P.CLAY[(i + j) % 2 ? 6 : 7], '#000', 0.1));
if (glint) L.p(x0 + 7, y0 + 5, '#ffffff').p(x0 + 6, y0 + 5, Gm[6]).p(x0 + 8, y0 + 5, Gm[6]).p(x0 + 7, y0 + 4, Gm[6]).p(x0 + 7, y0 + 6, Gm[6]).p(x0 + 5, y0 + 5, Gm[5]).p(x0 + 9, y0 + 5, Gm[5]);
L.outlineSel(0.8, P.OUT);
return L;
}
function mole_time(t) {
const cyc = 9600, u = ((t % cyc) + cyc) % cyc;
const bp = ((t % 4200) + 4200) % 4200, b = bp < 2100 ? 1 : 0;
const blink = [2300, 6900, 7180].some(s => u >= s && u < s + 130) ? 1 : 0;
let sn = 0;
for (const [s0, s1] of [[3500, 4300], [8200, 8650]]) if (u >= s0 && u < s1) sn = [1, 2, 1, 0, 1, 2, 0][Math.floor((u - s0) / 85) % 7];
let rx = 0, rake = 0;
if (u >= 300 && u < 2700) { const p = ((u - 300) % 600) / 600; rx = p < 0.5 ? -Math.round(p * 2 * 3) : -Math.round((1 - p) * 2 * 3); rake = (u - 300) / 600 | 0; }
if (u >= 5200 && u < 6400) { const p = ((u - 5200) % 600) / 600; rx = p < 0.5 ? -Math.round(p * 2 * 3) : -Math.round((1 - p) * 2 * 3); }
const glint = (u >= 2800 && u < 3050) || (u >= 6500 && u < 6700);
const fk = Math.floor(t / 110);
return { u, b, blink, sn, rx, glint, fk };
}
function mole_crumbs(d, W, G, t) {
const P = mole_P, x0 = G.cx - 10, y0 = G.CT - 5;
for (const [st, en] of [[300, 2700], [5200, 6400]]) {
const u = ((t % 9600) + 9600) % 9600;
if (u < st || u > en + 500) continue;
for (let k = 0; k < 6; k++) {
const born = st + k * 380 + (k % 2) * 90, age = u - born;
if (age < 0 || age > 420 || born > en) continue;
const f = age / 420, x = Math.round(x0 - 1 - f * (3 + k % 3)), y = Math.round(y0 + f * f * 5 - 2 + (k % 2));
if (x >= 0 && x < W) d[y * W + x] = k % 2 ? "#b07448" : "#d09a64";
}
}
}
function mole_trickle(d, stop, W, G, t) {
const P = mole_P, x = G.cx + 40, top = 17, bot = G.CT - 1, per = 9600, fall = 620;
const u = ((t % per) + per) % per, c0 = t - u;
const spawns = [];
for (let s = 3050; s < 5300; s += 45) spawns.push(s);
spawns.push(7400, 7720, 8150, 1200);
for (const c of [c0, c0 - per]) for (const s of spawns) {
const age = t - (c + s);
if (age < 0 || age > fall) continue;
const f = age / fall, y = Math.round(top + (bot - top) * f * f), k = s / 45 | 0;
const xx = x + (mole_hash(k, 0, 401) < 0.3 ? 1 : 0), i = y * W + xx;
if (y >= stop) continue;
d[i] = mole_hash(k, 1, 401) < 0.4 ? '#f0c690' : '#a8825a';               // grains catching the lamp
if (f > 0.25) d[i - W] = mix(d[i - W], '#a8825a', 0.35);                  // a little streak as they speed up
if (s === 3050 && y + 1 < stop) d[i + W] = mix(d[i + W], '#6a5038', 0.7);  // a clod leads it
}
}
function mole_twinkle(d, W, glints, t) {
glints.forEach(([x, y, kind, col], i) => {
const per = 2100 + (i * 977) % 2900, ph = (((t + i * 1531) % per) + per) % per;
if (ph >= 160 || x < 0 || x >= W) return;
const k = y * W + x, c = kind === 2 ? col : '#fff4c8';
d[k] = c;
if (ph < 80) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, j = (y + dy) * W + xx; if (xx >= 0 && xx < W) d[j] = mix(d[j], c, 0.5); }
});
}
function mole_parts(W, H) {
return mole_memo(`parts|${W}|${H}`, () => {
const G = mole_geom(W, H), room = mole_room(W, H, G), sp = L => mole_sparse(L);
const lg = mole_ledge(W, H, G), ledge = sp(lg); ledge.glints = lg.glints;
const base = [0, 1, 2].map(fl => { const d = room.d.slice(); mole_glow(d, null, W, H, G.LX + 0.5, G.LY + 0.5, 3, 16 + fl * 1.5, 0.12 + fl * 0.03, '#ffb050'); return d; });
const body = [0, 1].map(b => sp(mole_body(W, H, G, b)));
const head = {}, stop = {};
for (const b of [0, 1]) for (const bl of [0, 1]) for (const sn of [0, 1, 2]) {
const k = b + '|' + bl + '|' + sn, h = sp(mole_head(W, H, G, b, bl, sn));
head[k] = h;
const x = G.cx + 40, cover = new Set();
for (const part of [body[b], h]) for (const i of part.idx) if (i % W === x || i % W === x + 1) cover.add(i / W | 0);
let y = 17; while (y < G.CT && !cover.has(y)) y++;
stop[k] = y;
}
const hr = {}; for (const rx of [0, -1, -2, -3]) hr[rx] = sp(mole_handR(W, H, G, rx));
return { G, room, ledge, base, body, head, stop, hr, hl: sp(mole_handL(W, H, G)), stone: [0, 1].map(g => sp(mole_stone(W, H, G, g))) };
});
}
const mole_TIMES = { enter: 5000, buy: 1500, no: 1250 };
function mole_sm(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
function mole_k(keys, u) {
if (u <= keys[0][0]) return keys[0][1];
for (let i = 1; i < keys.length; i++) if (u < keys[i][0]) { const [a, va] = keys[i - 1], [b, vb] = keys[i]; return va + (vb - va) * mole_sm((u - a) / (b - a)); }
return keys[keys.length - 1][1];
}
function mole_paintC(d, part, W, H, dx, dy, ymax) {
const { idx, col } = part;
for (let k = 0; k < idx.length; k++) {
const i = idx[k], x = i % W + dx, y = (i / W | 0) + dy;
if (x >= 0 && y >= 0 && x < W && y < ymax && y < H) d[y * W + x] = col[k];
}
}
function mole_clods(d, W, H, x0, y0, age, n, seed, spread = 1) {
const P = mole_P, r = rnd(seed);
for (let i = 0; i < n; i++) {
const vx = (r() - 0.5) * 2 * (14 + 22 * r()) * spread, vy = -(20 + 34 * r()), dl = r() * 120, big = r() < 0.35, c = r();
const a = (age - dl) / 1000; if (a < 0 || a > 0.9) continue;
const x = Math.round(x0 + (r() - 0.5) * 10 + vx * a), y = Math.round(y0 + vy * a + 95 * a * a);
const col = c < 0.3 ? P.CLAY[7] : c < 0.6 ? '#6a5038' : c < 0.85 ? P.HUMUS[7] : '#a8825a';
for (const [ex, ey] of big ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[0, 0]]) { const xx = x + ex, yy = y + ey; if (xx >= 0 && xx < W && yy >= 0 && yy < H) d[yy * W + xx] = col; }
}
}
function mole_puff(d, W, H, x0, y0, age, dur, n, seed, w = 1) {
if (age < 0 || age > dur) return;
const r = rnd(seed), f = age / dur;
for (let i = 0; i < n; i++) {
const side = i % 2 ? 1 : -1, sp = (3 + r() * 7) * w, up = 1 + r() * 3, c = r() < 0.5 ? '#8a7258' : '#b89c78';
if (r() < f * 0.9) continue;                                    // thinning out
const x = Math.round(x0 + side * sp * Math.sqrt(f) + (r() - 0.5) * 2), y = Math.round(y0 - up * Math.sin(Math.PI * Math.min(1, f * 1.3)));
if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = mole_mix(d[y * W + x], c, 0.75 - f * 0.4);
}
}
function mole_mound(d, W, G, h, wdt, seed) {
if (h < 0.5) return;
const P = mole_P, cx = G.cx - 2, base = G.CT;
for (let y = Math.floor(base - h); y < base; y++) for (let x = Math.floor(cx - wdt); x <= cx + wdt; x++) {
if (x < 0 || x >= W) continue;
const u = (x + 0.5 - cx) / wdt, top = base - h * (1 - u * u) - (mole_hash(x, seed, 451) - 0.5) * 1.6;
if (y + 0.5 < top) continue;
const lit = Math.max(0, Math.min(1, 1 - (y + 0.5 - top) / 3)) * (u > -0.2 ? 1 : 0.5);
let v = 0.62 + 0.38 * lit + (mole_hash(x, y, 452 + seed) - 0.5) * 0.3;
const clay = mole_hash(x >> 1, y >> 1, 453) < 0.35;
let c = mole_q(clay ? P.CLAY : P.FLOOR, v * (0.85 + 0.6 * mole_lamp(G, x, y)), x, y, 0.5);
if (lit > 0.6 && mole_hash(x, y, 454) < 0.3) c = clay ? '#8a5034' : '#7a6248';      // crumbs on its crown catching the lamp
if (y + 0.5 - top < 1.2) c = mole_mix(c, "#b89068", 0.5);
d[y * W + x] = c;
}
}
function mole_pose(st, T) {
const Q = { by: 0, bx: 0, hx: 0, hy: 0, blink: T.blink, sn: T.sn, lx: 0, ly: 0, rx: 0, ry: 0, sx: 0, sy: 0, glow: 1, flare: 0, fx: null, idle: true, hands: true, body: true };
if (!st) return Q;
const at = st.at || 0;
if (st.act === 'buy') {
if (at >= mole_TIMES.buy) return Q;
const u = at; Q.idle = false; Q.fx = { kind: 'buy', u };
Q.by = Math.round(mole_k([[0, 0], [170, -3], [430, 3], [700, 3], [980, -1], [1200, 0]], u));
Q.hy = Math.round(mole_k([[0, 0], [160, -1], [420, 2], [700, 2], [980, 0]], u));
Q.ry = Math.round(mole_k([[0, 0], [150, -2], [300, -11], [380, 1], [420, 0], [510, -8], [590, 1], [630, 0]], u));
Q.rx = Math.round(mole_k([[0, 0], [300, 2], [430, 0], [520, 2], [640, 0]], u));
Q.sy = 0;
Q.flare = mole_k([[0, 0], [380, 0], [460, 1], [900, 0.6], [1300, 0]], u);
if (u >= 1000 && u < 1340) Q.sn = [1, 2, 1, 0][Math.floor((u - 1000) / 85) % 4];
if (u > 420 && u < 760) Q.blink = 1;                                // eyes shut, satisfied
return Q;
}
if (st.act === 'no') {
if (at >= mole_TIMES.no) return Q;
const u = at; Q.idle = false; Q.fx = { kind: 'no', u };
Q.hx = Math.round(mole_k([[0, 0], [120, 1], [260, -4], [420, 4], [580, -3], [730, 2], [880, 0]], u));
Q.hy = Math.round(mole_k([[0, 0], [120, -1], [880, -1], [1050, 0]], u));
Q.by = Math.round(mole_k([[0, 0], [120, -1], [880, -1], [1050, 0]], u));
const pull = mole_k([[0, 0], [90, -1], [300, 5], [380, 4], [900, 4], [1150, 0]], u);
Q.rx = Math.round(pull); Q.sx = Q.rx; Q.ry = Math.round(mole_k([[0, 0], [300, -1], [900, -1], [1150, 0]], u)); Q.sy = Q.ry;
if (u > 100 && u < 900) Q.sn = 2;
if (u > 250 && u < 760) Q.blink = 1;
Q.ly = Math.round(mole_k([[0, 0], [190, -5], [290, 1], [330, 0]], u));       // and the other slaps down, flat: no
return Q;
}
return Q;
}
function scene_mole(W, H, t, st) {
if (st && st.in != null) { if (st.in < mole_DIG.idle) return mole_dig(W, H, t, Math.max(0, st.in)); st = null; }
const S = mole_parts(W, H), G = S.G, T = mole_time(t), Q = mole_pose(st, T);
const hk = T.b + '|' + Q.blink + '|' + Q.sn, CT = G.CT;
const fl = [0, 1, 0, 2, 1, 0, 0, 1, 2][T.fk % 9], base = S.base[fl];
const out = Layer(W, H), d = out.d;
for (let i = 0; i < W * H; i++) d[i] = base[i];
mole_twinkle(d, W, S.room.glints, t);
mole_flame(d, W, G, T.fk);
mole_candles(d, W, G, t);
if (Q.idle) {
mole_trickle(d, S.stop[hk], W, G, t);
mole_paint(d, S.body[T.b], W, H);
mole_paint(d, S.head[hk], W, H);
const hf = [0, 1, 1, 0, 2, 0, 1, 0, 0, 2, 1][Math.floor(t / 90) % 11];
mole_glow(d, null, W, H, G.cx + 11.5, 18.5 - T.b, 2.2, 5.5 + hf * 0.6, 0.1 + hf * 0.04, '#fff2c8');
mole_paint(d, S.ledge, W, H);
mole_twinkle(d, W, S.ledge.glints, t + 700);
mole_paint(d, S.stone[T.glint ? 1 : 0], W, H);
mole_crumbs(d, W, G, t);
mole_paint(d, S.hl, W, H);
mole_paint(d, S.hr[T.rx], W, H);
return out;
}
const fx = Q.fx, u = fx.u;
mole_trickle(d, Q.body ? Math.min(CT, S.stop[hk] + Math.max(0, Q.by)) : CT, W, G, t);
if (Q.body) {
const ym = Q.by > 0 ? CT : H;
mole_paintC(d, S.body[T.b], W, H, Q.bx, Q.by, ym);
mole_paintC(d, S.head[hk], W, H, Q.bx + Q.hx, Q.by + Q.hy, ym);
if (Q.glow) {
const hf = [0, 1, 1, 0, 2, 0, 1, 0, 0, 2, 1][Math.floor(t / 90) % 11], gx = G.cx + 11.5 + Q.bx + Q.hx, gy = 18.5 - T.b + Q.by + Q.hy;
mole_glow(d, null, W, H, gx, gy, 2.2, 5.5 + hf * 0.6 + Q.flare * 4, 0.1 + hf * 0.04 + Q.flare * 0.16, '#fff2c8');
}
}
mole_paint(d, S.ledge, W, H);
mole_twinkle(d, W, S.ledge.glints, t + 700);
if (Q.sx || Q.sy) mole_paint(d, S.stone[0], W, H, Q.sx, Q.sy); else mole_paint(d, S.stone[T.glint ? 1 : 0], W, H);
if (Q.body) {
mole_paint(d, S.hl, W, H, Q.lx, Q.ly); mole_paint(d, S.hr[T.rx], W, H, Q.rx, Q.ry);
}
if (fx.kind === 'buy') {
for (const [s, sd] of [[380, 481], [590, 482]]) {
mole_puff(d, W, H, G.cx + 6, CT, u - s, 380, 10, sd, 1);
const a = u - s; if (a >= 0 && a < 420) {                                // gold sparks jump from the counter
const r = rnd(sd + 9);
for (let i = 0; i < 5; i++) { const vx = (r() - 0.5) * 30, vy = -(22 + r() * 18), f = a / 1000, x = Math.round(G.cx + 8 + vx * f), y = Math.round(CT - 3 + vy * f + 60 * f * f);
if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = (a + i * 40) % 160 < 80 ? mole_P.GOLD[7] : mole_P.GOLD[5]; }
}
}
}
if (fx.kind === 'no') {
mole_puff(d, W, H, G.cx - 34, CT + 1, u - 300, 360, 10, 491, 1.2);
for (const [s, side] of [[260, -1], [580, -1]]) {
const a = u - s; if (a < 0 || a > 320) continue;
const r = rnd(s), f = a / 320, sx0 = G.cx + 29 + Q.bx + Q.hx, sy0 = 45 - T.b + Q.by + Q.hy;
for (let i = 0; i < 10; i++) { const x = Math.round(sx0 + 2 + (5 + r() * 9) * Math.sqrt(f)), y = Math.round(sy0 + (r() - 0.5) * 8 * f + 2 * f);
if (r() < f * 0.7) continue; if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = mole_mix(d[y * W + x], '#e8dcc8', 0.85 - f * 0.5); }
}
}
return out;
}
function mole_gate(W, H) {
const P = mole_P, L = Layer(W, H), d = L.d;
const bh = Math.max(9, Math.min(18, Math.round(H / 9))), calm = H - Math.max(8, Math.round(H * 0.13));
const sw = Math.max(4, Math.min(7, Math.round(W / 40))), sx = [Math.round(W * 0.2) - (sw >> 1), W - Math.round(W * 0.2) - (sw >> 1)];
const shoe = Math.max(3, Math.round(H / 60));
const beamOf = y => { const k = Math.floor((H - shoe - 1 - y) / bh); return [k, (H - shoe - 1 - y) - k * bh]; };   // [index from the bottom, rows up from its foot]
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x;
if (y >= H - shoe) {                                                         // the iron shoe
const r = y - (H - shoe), v = r === 0 ? 0.78 : r === 1 ? 0.5 : 0.34 - (r - 2) * 0.05;
d[i] = mole_q(P.IRON, v + (mole_hash(x >> 2, r, 501) < 0.15 ? -0.08 : 0), x, y, 0.3); continue;
}
const [k, r] = beamOf(y), top = bh - 1 - r;                                  // top: rows down from the beam's top
const warm = 0.78 + 0.34 * Math.exp(-Math.hypot((x - W * 0.62) / (W * 0.7), (y + H * 0.15) / (H * 0.9)));
let v;
if (top === 0) v = 0.12;                                                     // the gap between two beams
else if (top === 1) v = 0.86;                                                // the top arris catching the lamp
else if (top === 2) v = 0.7;
else if (r === 0) v = 0.26;                                                  // the underside
else if (r === 1) v = 0.36;
else {
v = 0.52 + (mole_vn(x * 0.06 + k * 31, y * 0.85, 502 + k) - 0.5) * 0.3;     // long grain
if (mole_vn(x * 0.5 + k * 7, y * 0.3, 503) > 0.78) v -= 0.08;               // checks in the timber
if (y < calm && mole_hash(Math.floor(x / 9), k, 504) < 0.05 && mole_hash(x, y, 505) < 0.5) v += 0.1;   // adze marks
}
v += (mole_hash(k, 0, 506) - 0.5) * 0.12;                                     // each prop a little different
if (x < 3 || x >= W - 3) v -= 0.12;                                          // the shaft guides' shadow at the sides
d[i] = mole_q(P.TIMB, v * warm, x, y, 0.5);
}
const rr = rnd(511 + W * 7 + H);
for (let n = 0; n < Math.round(W * H / 2600); n++) {
const x = Math.round(rr() * (W - 10)) + 5, y = Math.round(rr() * (calm - 12)) + 4, [, r] = beamOf(y);
if (r < 3 || r > bh - 5) continue;
L.ell(x, y, 2, 1, P.TIMB[3]).p(x, y, P.TIMB[1]).p(x - 2, y - 1, P.TIMB[7]);
}
for (const x0 of sx) {
for (let y = 0; y < H - shoe; y++) {
for (let j = 0; j < sw; j++) { const v = j === 0 ? 0.74 : j === sw - 1 ? 0.3 : 0.5 - j * 0.03 + (mole_hash(x0 + j, y >> 2, 512) < 0.12 ? 0.06 : 0); d[y * W + x0 + j] = mole_q(mole_hash(x0 + j, y >> 3, 513) < 0.2 ? P.RUST : P.IRON, v, x0 + j, y, 0.3); }
if (x0 + sw < W) d[y * W + x0 + sw] = mole_q(P.TIMB, 0.16, 0, 0);
}
for (let y = H - shoe - 1 - Math.floor(bh / 2); y > 0; y -= bh) {
if (y >= calm - 2) continue;
const cx = x0 + (sw >> 1) - 1;
L.p(cx, y, P.IRON[8]).p(cx + 1, y, P.IRON[6]).p(cx, y + 1, P.IRON[5]).p(cx + 1, y + 1, P.IRON[2]);
}
}
const pw = Math.max(20, Math.min(46, Math.round(W * 0.19))) & ~1, ph = Math.max(13, Math.round(pw * 0.62)), px = (W - pw) >> 1, py = Math.round(Math.min(calm - ph - 6, H * 0.4 - ph / 2));
for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) {
const e = Math.min(x, y, pw - 1 - x, ph - 1 - y);
let v = e === 0 ? (x === 0 || y === 0 ? 0.86 : 0.3) : 0.6 + (mole_vn(x * 0.4, y * 0.4, 521) - 0.5) * 0.14 - y / ph * 0.12;
d[(py + y) * W + px + x] = mole_q(P.BRASS, v, px + x, py + y, 0.4);
}
L.rect(px - 1, py - 1, pw + 2, 1, P.TIMB[1]).rect(px - 1, py + ph, pw + 2, 1, P.TIMB[1]).rect(px - 1, py, 1, ph, P.TIMB[1]).rect(px + pw, py, 1, ph, P.TIMB[1]);
for (const [x, y] of [[2, 2], [pw - 3, 2], [2, ph - 3], [pw - 3, ph - 3]]) L.p(px + x, py + y, P.BRASS[2]).p(px + x, py + y - 0, P.BRASS[2]);
{
const m = Math.min(pw, ph * 1.6), c0 = px + pw / 2, c1 = py + ph / 2, a = m * 0.32, ink = P.BRASS[1], hi = P.BRASS[6];
const x0 = Math.round(c0 - a), x1 = Math.round(c0 + a), y0 = Math.round(c1 - a * 0.6), y1 = Math.round(c1 + a * 0.6);
L.line(x0, y1 + 1, x1, y0 + 1, hi).line(x0, y1, x1, y0, ink);                                             // the pick's haft, struck
L.line(x1, y1 + 1, x0, y0 + 1, hi).line(x1, y1, x0, y0, ink);                                             // the shovel's
L.line(x1 - 4, y0 - 1, x1 + 3, y0 + 2, ink).line(x1 - 4, y0, x1 + 2, y0 + 3, hi);                          // the pick's head
L.rect(x0 - 3, y0 - 3, 4, 4, ink).p(x0 - 3, y0 + 1, hi).p(x0 + 1, y0 - 3, hi);                             // the shovel's blade
}
{
const y26 = Math.round(H * 0.26), [, r0] = beamOf(y26), th = Math.min(6, bh - 6), ty = y26 - r0 - bh + 4 + Math.max(0, Math.floor((bh - 6 - th) / 2)), tx = Math.round(W * 0.07) + 2;
if (tx + 14 < sx[0]) {
for (let n = 0; n < 4; n++) for (let j = 0; j < th; j++) if (mole_hash(n, j, 531) < 0.85) d[(ty + j) * W + tx + n * 3] = mix(d[(ty + j) * W + tx + n * 3], '#d8d2c4', 0.7);
for (let n = 0; n < 12; n++) { const x = tx - 1 + n, y = ty + th - 1 - Math.round(n * (th - 1) / 11); if (mole_hash(n, 9, 532) < 0.85) d[y * W + x] = mix(d[y * W + x], '#d8d2c4', 0.65); }
}
}
{
const lx = Math.min(W - 6, sx[1] + sw + Math.max(5, Math.round(W * 0.04))), ly = Math.max(10, Math.round(H * 0.3)), R = Math.max(14, Math.min(46, W * 0.14));
for (let y = Math.max(0, Math.floor(ly - R)); y < Math.min(calm, ly + R); y++) for (let x = Math.max(0, Math.floor(lx - R)); x < Math.min(W, lx + R); x++) {
const dd = Math.hypot(x - lx, (y - ly - 3) * 1.2) / R; if (dd >= 1) continue;
const k = Math.pow(1 - dd, 2) * 0.42 - ((x + y * 3) % 4 === 0 && dd > 0.6 ? 0.1 : 0);
if (k > 0.02) d[y * W + x] = mole_mix(d[y * W + x], '#ffa848', k);
}
const k = W >= 240 && H >= 150 ? 2 : 1, art = [
'...n....', '...i....', '..i.....', '.i...f..', '.i..fF..', '.bBBhb..', '.bBBhb..', 'rrRRhbrr', '.bBBhb..', '.bBBhb..', '.bBBhb..', '.dddddd.', '..dddd..'];
const C = { n: P.IRON[7], i: P.IRON[5], f: '#ff9a48', F: '#fff2c8', b: P.BRASS[3], B: P.BRASS[5], h: P.BRASS[7], r: P.BRASS[2], R: P.BRASS[6], d: P.BRASS[1] };
const ox = lx - 4 * k, oy = ly - 8 * k;
art.forEach((row, j) => [...row].forEach((ch, i) => { if (C[ch]) L.rect(ox + i * k, oy + j * k, k, k, C[ch]); }));
}
L.calm = calm;
return L;
}
function door_mole(W, H, p) {
p = Math.max(0, Math.min(1, p));
const out = mole_memo(`gateout|${W}|${H}`, () => Layer(W, H)), d = out.d;
d.fill(null);
if (p >= 1) return out;
const A = mole_memo(`gate|${W}|${H}`, () => mole_gate(W, H)), src = A.d;
const g = p <= 0.2 ? 0 : 1 - Math.pow((1 - p) / 0.8, 2);
const hop = p < 0.2 && p > 0.1 ? Math.round(Math.max(2, H * 0.025) * Math.sin(Math.PI * (0.2 - p) / 0.1)) : 0;
const jx = p < 0.12 && p > 0.05 ? (p < 0.085 ? 1 : -1) : 0;
const oy = Math.round(g * (H + 2)) + hop;
for (let y = 0; y < H - oy; y++) {
const sr = (y + oy) * W, dr = y * W;
if (!jx) for (let x = 0; x < W; x++) d[dr + x] = src[sr + x];
else { const a = Math.max(0, jx), b = Math.min(W, W + jx); for (let x = a; x < b; x++) d[dr + x] = src[sr + x - jx]; if (jx > 0) d[dr] = src[sr]; else d[dr + W - 1] = src[sr + W - 1]; }
}
const foot = H - oy;
if (oy > 0 && foot > 0) {
const r = rnd(541 + (Math.round(p * 40))), n = 4 + Math.round(W / 40);
for (let i = 0; i < n; i++) { const x = Math.round(r() * W), y = foot + Math.round(r() * 6); if (y < H) out.p(x, y, r() < 0.5 ? '#5a4432' : '#3c2c22'); }
}
if (p > 0.02 && p < 0.26) {
const k = (0.26 - p) / 0.24, rs = rnd(733), n = 12 + Math.round(W / 10), big = W > 160 ? 2 : 1;
for (let i = 0; i < n; i++) {
const side = rs() < 0.5 ? -1 : 1, x0 = rs() * W, vx = side * (4 + rs() * W * 0.05), up = 2 + rs() * H * 0.06;
const x = Math.round(x0 + vx * k), y = Math.round(H - 2 - foot * 0 - up * Math.sin(Math.PI * Math.min(1, k * 1.1)));
if (y >= 0 && y < H && (k < 0.85 || rs() < 0.5)) out.rect(x, y, big, big, rs() < 0.5 ? '#8a7258' : '#b89c78');
}
}
return out;
}
function mole_tn(x, y, per, cs, seed) {
const n = Math.max(1, Math.round(per / cs)), gx = x / cs, gy = y / cs, i0 = Math.floor(gx), j0 = Math.floor(gy), fx = gx - i0, fy = gy - j0;
const h = (i, j) => mole_hash(((i % n) + n) % n, ((j % n) + n) % n, seed);
const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
return (h(i0, j0) * (1 - sx) + h(i0 + 1, j0) * sx) * (1 - sy) + (h(i0, j0 + 1) * (1 - sx) + h(i0 + 1, j0 + 1) * sx) * sy;
}
function mole_kwood(x, y, per, seed, v0 = 0.5) {
return v0 + (mole_tn(x, y * 6, per, 8, seed) - 0.5) * 0.22 + (mole_hash(((x % per) + per) % per >> 2, y, seed + 1) < 0.08 ? -0.1 : 0);
}
function mole_kitWall() {
const P = mole_P, N = 48, L = Layer(N, N), d = L.d;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
const w = (mole_tn(x, y, N, 24, 601) - 0.5) * 9 + (mole_tn(x, y, N, 8, 604) - 0.5) * 2, yy0 = ((y + w) % N + N) % N;
const tops = [0, 9, 22, 31], bed = yy0 < 9 ? 0 : yy0 < 22 ? 1 : yy0 < 31 ? 2 : 3, yy = yy0 - tops[bed];
let v = [0.42, 0.36, 0.47, 0.38][bed] + (mole_tn(x, y, N, 6, 602 + bed) - 0.5) * 0.16;
if (yy < 1) v -= 0.12; else if (yy < 2) v += 0.07;                      // the parting between beds, its lit lip
if (((x + bed * 17) % 24) === 0 && mole_hash(bed, x, 605) < 0.7) v -= 0.08; // a joint across the bed
d[y * N + x] = mole_q(bed === 2 ? P.SHALE : P.ROCK, v, x, y, 0.5);
}
for (const [x, y] of [[9, 7], [31, 19], [20, 38], [41, 31]]) {           // pick marks: a struck groove and its lit edge
L.line(x, y, x + 3, y + 2, P.ROCK[1]).line(x, y - 1, x + 3, y + 1, P.ROCK[6]);
}
for (const [x, y] of [[14, 27], [38, 9]]) L.p(x, y, P.GOLD[3]);           // a fleck of ore, barely there
return { L, cut: 0 };
}
function mole_kitTrim() {
const P = mole_P, W = 32, H = 10, L = Layer(W, H), d = L.d;
for (let x = 0; x < W; x++) {
for (let y = 0; y < 7; y++) {
let v = y === 0 ? 0.2 : y === 1 ? 0.84 : y === 6 ? 0.28 : mole_kwood(x, y, W, 611, 0.56);
d[y * W + x] = mole_q(P.TIMB, v, x, y, 0.4);
}
const hang = [1, 2, 1, 1, 3, 2, 1, 1, 2, 1, 1, 2, 3, 1, 1, 2][x >> 1];
for (let y = 7; y < 7 + hang && y < H; y++) d[y * W + x] = mole_q(y === 7 ? P.FLOOR : P.HUMUS, y === 7 ? 0.6 : 0.85, x, y, 0.3);
}
for (const x of [5, 22]) L.line(x, 7, x + 1, 9, P.ROOT ? P.ROOT[3] : P.TIMB[5]);
for (const x of [11, 27]) L.p(x, 3, P.IRON[7]).p(x + 1, 3, P.IRON[4]).p(x, 4, P.IRON[3]).p(x + 1, 4, P.IRON[1]);   // spikes
return { L, cut: 0 };
}
function mole_kitShelf() {
const P = mole_P, W = 32, H = 12, L = Layer(W, H), d = L.d;
for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
let c;
if (y === 0) c = mole_q(P.TIMB, 0.92, x, y);                                  // the top edge in the lamp
else if (y < 3) c = mole_q(P.TIMB, mole_kwood(x, y, W, 621, 0.72), x, y, 0.4); // the top, worn
else if (y === 3) c = mole_q(P.TIMB, 0.3, x, y);
else if (y < 9) {
if (y === 5) c = mole_q(P.IRON, 0.82, x, y);                                // the rail spiked along the front
else if (y === 6) c = mole_q(P.IRON, 0.5, x, y);
else if (y === 7) c = mole_q(P.IRON, 0.26, x, y);
else c = mole_q(P.TIMB, mole_kwood(x, y, W, 622, 0.48), x, y, 0.4);
} else c = mole_q(P.TIMB, 0.22 - (y - 9) * 0.06, x, y);                       // its shadow under
d[y * W + x] = c;
}
for (const x of [7, 23]) L.p(x, 4, P.IRON[6]).p(x + 1, 4, P.IRON[4]).p(x, 8, P.IRON[3]);   // the spikes
return { L, cut: 0 };
}
function mole_kitSlot(on) {
const P = mole_P, N = 28, c = 8, L = Layer(N, N), d = L.d, M = N - c * 2;
const per = v => c + ((v - c) % M + M) % M;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
const e = Math.min(x, y, N - 1 - x, N - 1 - y);
let col;
if (e < 6) {
const horiz = Math.min(y, N - 1 - y) <= Math.min(x, N - 1 - x), along = horiz ? per(x) : per(y), across = horiz ? (y < c ? y : N - 1 - y) : (x < c ? x : N - 1 - x);
let v = across === 0 ? 0.16 : across === 1 ? (y < c || x < c ? 0.82 : 0.5) : across === 5 ? 0.22 : mole_kwood(along, across + (horiz ? 0 : 9), M, 631, 0.5);
if (!horiz && y < c && across > 0) v = 0.5;                                // mitre
col = mole_q(on ? P.TIMB : P.TIMB, v * (on ? 1.18 : 1), x, y, 0.4);
} else if (e === 6) col = mole_q(P.COAL, 0.2, x, y);                         // the lip
else col = mole_q(P.CLOTH, 0.16 + (mole_hash(per(x), per(y), 632) - 0.5) * 0.06 + (e === 7 && (y < c + 1 || x < c + 1) ? -0.04 : 0), x, y, 0.4);
d[y * N + x] = col;
}
const R = on ? P.BRASS : P.IRON;
for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [N - 1, 0, -1, 1], [0, N - 1, 1, -1], [N - 1, N - 1, -1, -1]]) {
for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) if (a < 2 || b < 2 || a + b < 5) {
const lit = (sx > 0 && a === 0) || (sy > 0 && b === 0);
d[(cy + sy * b) * N + cx + sx * a] = mole_q(R, lit ? 0.82 : 0.5 - (a + b) * 0.02, cx + a, cy + b, 0.3);
}
L.p(cx + sx * 2, cy + sy * 2, R[on ? 7 : 8]).p(cx + sx * 3, cy + sy * 3, R[2]);
}
if (on) {                                                                      // the lamp glint on the picked tray
for (let x = c; x < N - c; x++) d[1 * N + x] = mole_q(P.BRASS, 0.82, x, 1);
for (let x = c; x < N - c; x++) d[6 * N + x] = mole_q(P.BRASS, 0.5, x, 6);
for (let y = c; y < N - c; y++) { d[y * N + 6] = mole_q(P.BRASS, 0.55, 6, y); d[y * N + N - 7] = mole_q(P.BRASS, 0.42, N - 7, y); }
for (let x = c; x < N - c; x++) d[(N - 7) * N + x] = mole_q(P.BRASS, 0.42, x, N - 7);
}
return { L, cut: c };
}
function mole_kitTag() {
const P = mole_P, W = 16, H = 12, L = Layer(W, H), d = L.d;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) continue;
const e = Math.min(x, y, W - 1 - x, H - 1 - y);
let v = e === 0 ? (y === 0 || x === 0 ? 0.5 : 0.24) : e === 1 ? (y === 1 || x === 1 ? 0.86 : 0.48) : 0.72 + (mole_hash(x, y, 641) - 0.5) * 0.05;
d[y * W + x] = mole_q(P.BRASS, v, x, y, 0.3);
}
L.p(2, 5, P.TIMB[1]).p(3, 5, P.TIMB[1]).p(2, 6, P.TIMB[1]).p(3, 6, P.TIMB[2]).p(2, 4, P.BRASS[4]).p(3, 7, P.BRASS[7]);   // the hole
L.p(1, 5, P.CLOTH[6]).p(0, 4, P.CLOTH[5]);                                         // its string
return { L, cut: [3, 3, 3, 6] };
}
function mole_kitCase() {
const P = mole_P, N = 48, c = 14, L = Layer(N, N), d = L.d, M = N - c * 2;
const per = v => c + ((v - c) % M + M) % M;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
const e = Math.min(x, y, N - 1 - x, N - 1 - y);
let col;
if (e < 5) {
const horiz = Math.min(y, N - 1 - y) <= Math.min(x, N - 1 - x), along = horiz ? per(x) : per(y);
const v = e === 0 ? 0.14 : e === 1 ? (y === 1 || x === 1 ? 0.84 : 0.46) : e === 4 ? 0.24 : mole_kwood(along, e + (horiz ? 0 : 7), M, 651, 0.52);
col = mole_q(P.TIMB, v, x, y, 0.4);
} else if (e === 5) col = mole_q(P.IRON, y === 5 || x === 5 ? 0.62 : 0.34, x, y);
else if (y >= 6 && y < 15 && x >= 6 && x < N - 6) {                           // the header plate
const v = y === 6 ? 0.42 : y === 14 ? 0.12 : 0.22 + (mole_hash(per(x), y, 652) - 0.5) * 0.04;
col = mole_q(P.IRON, v, x, y, 0.3);
} else col = mole_q(P.CLAY, 0.3 + (mole_hash(per(x), per(y), 653) - 0.5) * 0.06 + (y === 15 ? -0.08 : 0), x, y, 0.4);   // red baize
d[y * N + x] = col;
}
for (const [x, y] of [[7, 8], [N - 8, 8], [7, 12], [N - 8, 12]]) L.p(x, y, P.IRON[7]).p(x + 1, y + 1, P.IRON[1]);   // plate rivets
for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [N - 1, 0, -1, 1], [0, N - 1, 1, -1], [N - 1, N - 1, -1, -1]]) {   // iron corners
for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) if (a < 3 || b < 3) {
const lit = (sx > 0 && a === 0) || (sy > 0 && b === 0);
d[(cy + sy * b) * N + cx + sx * a] = mole_q(P.IRON, lit ? 0.8 : 0.5 - (a + b) * 0.015, cx + a, cy + b, 0.3);
}
L.p(cx + sx, cy + sy * 5, P.IRON[8]).p(cx + sx * 5, cy + sy, P.IRON[8]);
}
for (let k = 0; k < 6; k++) { const x = N - 7 - k, y = 16 + k; if (x > 6) d[y * N + x] = mix(d[y * N + x], '#e8e0d0', 0.22); }   // glass
return { L, cut: c };
}
function mole_kitPanel() {
const P = mole_P, N = 48, c = 14, L = Layer(N, N), d = L.d, M = N - c * 2;
const per = v => c + ((v - c) % M + M) % M;
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
const e = Math.min(x, y, N - 1 - x, N - 1 - y);
let col;
if (e < 6) {
const horiz = Math.min(y, N - 1 - y) <= Math.min(x, N - 1 - x), along = horiz ? per(x) : per(y);
const v = e === 0 ? 0.14 : e === 1 ? (y === 1 || x === 1 ? 0.86 : 0.46) : e === 5 ? 0.2 : mole_kwood(along, e + (horiz ? 0 : 7), M, 661, 0.54);
col = mole_q(P.TIMB, v, x, y, 0.4);
} else {
let v = 0.42 + (mole_hash(per(x), per(y), 662) - 0.5) * 0.06;
if (e === 6) v = y === 6 || x === 6 ? 0.2 : 0.5;
if (mole_tn(per(x) - c, per(y) - c, M, 10, 663) > 0.72) v += 0.05;          // old chalk, wiped
col = mole_q(P.SHALE, v, x, y, 0.4);
}
d[y * N + x] = col;
}
for (const [x, y] of [[3, 3], [N - 4, 3], [3, N - 4], [N - 4, N - 4]]) L.p(x, y, P.IRON[7]).p(x + 1, y + 1, P.IRON[2]);   // nails
L.rect(N - 12, N - 4, 4, 1, '#e4ded0').p(N - 8, N - 4, '#b8b2a4');
return { L, cut: c };
}
function mole_kitTab(on) {
const P = mole_P, W = 24, H = 17, c = 6, L = Layer(W, H), d = L.d, M = W - c * 2;
const per = v => c + ((v - c) % M + M) % M;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) continue;
const e = Math.min(x, y, W - 1 - x, H - 1 - y);
let col;
if (on) {
const v = e === 0 ? (y === 0 || x === 0 ? 0.5 : 0.2) : e === 1 ? (y === 1 || x === 1 ? 0.9 : 0.46) : 0.7 - y * 0.008 + (mole_hash(per(x), y, 671) - 0.5) * 0.05;
col = mole_q(P.BRASS, v, x, y, 0.3);
} else {
const v = e === 0 ? 0.12 : e === 1 ? (y === 1 ? 0.78 : x === 1 ? 0.6 : 0.3) : mole_kwood(per(x), y, M, 672, 0.52);
col = mole_q(P.TIMB, v, x, y, 0.4);
}
d[y * W + x] = col;
}
const R = on ? P.BRASS : P.IRON;
for (const x of [3, W - 4]) L.p(x, 3, R[on ? 3 : 7]).p(x + 1, 4, R[on ? 2 : 2]);
return { L, cut: c };
}
function mole_kitBtn() {
const P = mole_P, W = 24, H = 18, c = 6, L = Layer(W, H), d = L.d, M = W - c * 2;
const per = v => c + ((v - c) % M + M) % M;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if ((x === 0 || x === W - 1) && (y === 0 || y === H - 1)) continue;
const e = Math.min(x, y, W - 1 - x), lip = y >= H - 4;
let v;
if (y === H - 1 || e === 0) v = 0.14;
else if (lip) v = y === H - 4 ? 0.34 : 0.24;                                  // the thick lip under: it's pressable
else if (y === 1) v = 0.95;
else if (e === 1) v = x === 1 ? 0.84 : 0.46;
else v = 0.72 - (y - 2) * 0.012;
d[y * W + x] = mole_q(P.BRASS, v, x, y, 0.15);
}
for (const [x, y] of [[3, 3], [W - 4, 3], [3, H - 7], [W - 4, H - 7]]) L.p(x, y, P.BRASS[7]).p(x + 1, y + 1, P.BRASS[2]);
return { L, cut: [c, c, 7, c] };
}
function kit_mole() {
return mole_memo('kit', () => ({
wall: mole_kitWall(), trim: mole_kitTrim(), shelf: mole_kitShelf(),
slot: mole_kitSlot(0), slotOn: mole_kitSlot(1), tag: mole_kitTag(), case: mole_kitCase(), panel: mole_kitPanel(),
tab: mole_kitTab(0), tabOn: mole_kitTab(1), btn: mole_kitBtn(),
col: { text: '#e8dfcc', dim: '#aaa08e', title: '#f2c35c', price: '#2a1a0c', tab: '#e6d8bc', tabOn: '#2a1a0c', btn: '#2a1a0c', accent: '#ffab48' },
}));
}
function mole_gpaw(L, M, G, x, y, a, o = {}) {
const s = o.s || 1, dx = Math.cos(a), dy = Math.sin(a), px = -dy, py = dx, fan = o.fan ?? 0.2, len = (o.len || 8) * s, curl = o.curl || 0;
const pt = (f, g) => [x + dx * f + px * g, y + dy * f + py * g];
for (let k = 0; k < 5; k++) {
const g = (k - 2) * 2.5 * s, back = Math.abs(k - 2) * 0.6 * s, [kx, ky] = pt(3.4 * s - back, g);
const fa = a + (k - 2) * fan, ux = Math.cos(fa), uy = Math.sin(fa), l = len * (1 - Math.abs(k - 2) * 0.13);
const cx2 = Math.cos(fa + curl), cy2 = Math.sin(fa + curl);
mole_claw(L, M, G, 10 + k, [kx, ky], [kx + ux * l * 0.55, ky + uy * l * 0.55], [kx + ux * l * 0.6 + cx2 * l * 0.45, ky + uy * l * 0.6 + cy2 * l * 0.45], (k === 2 ? 3.9 : 3.5) * s, { soil: o.short ? 0.7 : 0.82, roll: 1 });
}
const blobs = [];
for (const g of [-3.4, 0, 3.4]) { const [bx, by] = pt(-0.6 * s, g * s); blobs.push([bx, by, 4.8 * s, 4.8 * s, 0, 1, 1.4, 0.02]); }
for (let k = 0; k < 5; k++) { const [bx, by] = pt(3.2 * s - Math.abs(k - 2) * 0.6 * s, (k - 2) * 2.5 * s); blobs.push([bx, by, 2.3 * s, 2.3 * s, 0.42, 0.6, 1, 0.03 - Math.abs(k - 2) * 0.01]); }
mole_skin(L, M, G, blobs, { wrinkle: 1 });
if (o.soil) {                                                                   // a clod scooped up in the claws
const [sx, sy] = pt(len * 0.75 + 3 * s, 0), r = rnd(o.soil);
for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) {
const dd = Math.hypot(i / 4.6, j / 3.4) + (r() - 0.5) * 0.35; if (dd > 1) continue;
const X = Math.round(sx + i), Y = Math.round(sy + j), lit = Math.max(0, -j / 4 + i * 0.08);
L.p(X, Y, mole_q(r() < 0.3 ? mole_P.CLAY : mole_P.FLOOR, 0.55 + lit * 0.35 + (r() - 0.5) * 0.2, X, Y, 0.4));
}
}
}
function mole_garm(L, M, G, sx, sy, wx, wy, a, o = {}) {
const ex = wx - sx, ey = wy - sy, ll = Math.hypot(ex, ey) || 1, ux = ex / ll, uy = ey / ll, r0 = o.r0 || 6.5, r1 = o.r1 || 4.6, ps = o.s || 1.3;
const x0 = Math.floor(Math.min(sx, wx) - r0 - 1), x1 = Math.ceil(Math.max(sx, wx) + r0 + 1), y0 = Math.floor(Math.min(sy, wy) - r0 - 1), y1 = Math.ceil(Math.max(sy, wy) + r0 + 1);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
if (x < 0 || x >= G.W || y < 0 || y >= G.H) continue;
const qx = x + 0.5 - sx, qy = y + 0.5 - sy, f = Math.max(0, Math.min(1, (qx * ux + qy * uy) / ll));
const cx = sx + ex * f, cy = sy + ey * f, r = r0 + (r1 - r0) * f, ddx = x + 0.5 - cx, ddy = y + 0.5 - cy;
if (ddx * ddx + ddy * ddy > r * r) continue;
const t = ((x + 0.5 - cx) * -uy + (y + 0.5 - cy) * ux) / r;
const n = mole_norm(-uy * t, ux * t, Math.sqrt(Math.max(0, 1 - t * t)) + 0.15);
L.p(x, y, mole_fur(G, n, x, y, 0.1)); M[y * G.W + x] = 3;
}
const r = r1 + 1.2, ccx = wx, ccy = wy;
for (let y = Math.floor(ccy - r); y <= ccy + r; y++) for (let x = Math.floor(ccx - r); x <= ccx + r; x++) {
const dd = Math.hypot(x + 0.5 - ccx, y + 0.5 - ccy) / (r + (mole_hash(x, y, 701) < 0.4 ? 0.7 : 0));
if (dd > 1 || x < 0 || x >= G.W || y < 0 || y >= G.H) continue;
const n = mole_norm((x + 0.5 - ccx) / r, (y + 0.5 - ccy) / r - 0.3, 0.8);
L.p(x, y, mole_fur(G, n, x, y, 0.12)); M[y * G.W + x] = 3;
}
mole_gpaw(L, M, G, wx + Math.cos(a) * 5.2 * ps, wy + Math.sin(a) * 5.2 * ps, a, Object.assign({}, o, { s: ps }));
}
function mole_rot(part, W, H, ang, px, py) {
if (!ang) return part;
const a = Math.tan(-ang / 2), b = Math.sin(ang), idx = [], col = [];
for (let k = 0; k < part.idx.length; k++) {
const i = part.idx[k], x = i % W - px, y = (i / W | 0) - py;
const x1 = x + Math.round(a * y), y1 = y + Math.round(b * x1), x2 = x1 + Math.round(a * y1);
const X = x2 + px, Y = y1 + py;
if (X >= 0 && Y >= 0 && X < W && Y < H) { idx.push(Y * W + X); col.push(part.col[k]); }
}
return { idx: Int32Array.from(idx), col, w: W };
}
function mole_fluff(part, W, H, ccx, ccy, seed) {
const has = new Set(part.idx), idx = [], col = [], P = mole_P;
for (let k = 0; k < part.idx.length; k++) {
const i = part.idx[k], x = i % W, y = i / W | 0;
if (has.has(i - 1) && has.has(i + 1) && has.has(i - W) && has.has(i + W)) continue;
const h = mole_hash(x, y, seed); if (h > 0.75 || y > 92) continue;
const vx = x - ccx, vy = y - ccy, vl = Math.hypot(vx, vy) || 1, n = h < 0.25 ? 3 : h < 0.5 ? 2 : 1;
for (let s = 1; s <= n; s++) {
const X = Math.round(x + vx / vl * s + (mole_hash(x, y, seed + 1) - 0.5) * s * 0.8), Y = Math.round(y + vy / vl * s), j = Y * W + X;
if (X < 0 || Y < 0 || X >= W || Y >= H || has.has(j)) continue;
idx.push(j); col.push(s === n ? P.OUT : mole_q(P.FUR, 0.28 + 0.1 * (n - s), X, Y));
}
}
return { idx: Int32Array.from(idx), col, w: W };
}
const mole_DIG = { crack: 200, burst: 700, stroke: 240, helm: 2140, nose: 2500, heave: 2950, out: 3790, shake: 3850, specs: 4200, dust: 4480, step: 4680, idle: 5000 };
function mole_digPoses() {
return mole_memo('digposes', () => {
const P = {}, HXu = -3, HY = 91;
const under = side => [HXu + side * 9, 121];                         // shoulders still down in the hole
const low = side => [under(side), [HXu + side * 7, 95], -90 - side * 12, {}];
for (let k = 0; k < 6; k++) {
const side = k % 2 ? -1 : 1, lift = k >> 1;
P['s' + k + 'a'] = { arms: [[under(side), [HXu + side * (5 + k), 86 - lift], -90 + side * 8, { fan: 0.24 }], low(-side)] };
P['s' + k + 'b'] = { arms: [[under(side), [HXu + side * (17 + 2 * k), 85 - lift * 0.5], side > 0 ? -14 : 194, { soil: 40 + k, fan: 0.16 }], low(-side)] };
}
P.punch = { arms: [[under(1), [HXu + 5, 95], -88, { fan: 0.12 }]] };
P.pushA = { back: 1, arms: [[under(-1), [HXu - 30, 80], 150, { short: 1, len: 7 }], [under(1), [HXu + 30, 80], 30, { short: 1, len: 7 }]] };
P.pushB = { back: 1, arms: [[under(-1), [HXu - 33, 80], 144, { short: 1, len: 7 }], [under(1), [HXu + 33, 80], 36, { short: 1, len: 7 }]] };
const rim = [[HXu - 37, 79], [HXu + 36, 79]];
for (const [id, by] of [['h0', 48], ['h1', 34], ['h1s', 36], ['h2', 38], ['h3', 18], ['h3s', 20], ['h4', 22], ['h5', 2]])
P[id] = { by, back: 1, arms: [['L', rim[0], 148, { short: 1, len: 7 }], ['R', rim[1], 32, { short: 1, len: 7 }]] };
P.out = { by: -4, arms: [['L', [-45, 77], 112, {}], ['R', [39, 77], 68, {}]] };
P.shk0 = { by: -4, arms: [['L', [-49, 72], 140, { fan: 0.32 }], ['R', [38, 79], 72, { fan: 0.32 }]] };
P.shk1 = { by: -4, arms: [['L', [-44, 79], 108, { fan: 0.32 }], ['R', [43, 72], 40, { fan: 0.32 }]] };
P.sp1 = { by: -4, arms: [['L', [-45, 78], 108, {}], ['R', [27, 58], -112, {}]] };
P.sp2 = { by: -4, arms: [['L', [-45, 78], 108, {}], ['R', [21, 48], -128, { curl: 0.5, len: 7 }]] };
P.sp4 = { by: -4, arms: [['L', [-45, 78], 108, {}], ['R', [33, 64], -96, {}]] };
P.du1 = { by: -4, arms: [['L', [-22, 70], 12, { fan: 0.14 }], ['R', [39, 77], 74, {}]] };
P.du2 = { by: -4, arms: [['L', [-4, 77], 26, { fan: 0.14 }], ['R', [39, 77], 74, {}]] };
P.st1 = { by: -3, arms: [['L', [-32, 76], 96, {}], ['R', [22, 70], 112, {}]] };
return P;
});
}
function mole_digAt(u, T) {
const D = mole_DIG, F = { pose: null, by: 200, bx: 0, rb: 0, rh: 0, hx: 0, hy: 0, bl: 1, sn: 0, spec: 2, lamp: 0, fluff: 0, rx: 0, crack: 0, bulge: 0, hands: null, mask: 1 };
F.crack = mole_k([[D.crack, 0], [D.burst - 60, 1]], u);
F.bulge = u < D.burst ? mole_k([[D.crack + 150, 0], [D.burst - 40, 6]], u) + (u > 450 && u < D.burst && (u / 60 | 0) % 2 ? 1 : 0) : 0;
F.rx = u < D.burst ? 0 : mole_k([[D.burst, 0], [D.burst + 60, 9], ...[0, 1, 2, 3, 4, 5].map(k => [D.burst + D.stroke * k + 230, 9 + 3.6 * (k + 1)]), [D.helm + 300, 32], [D.heave + 40, 35]], u);
F.heapL = mole_k([[D.burst, 0], [D.burst + 60, 1.5], [D.burst + D.stroke * 2, 4], [D.burst + D.stroke * 4, 6], [D.burst + D.stroke * 6, 8], [D.heave, 8.5]], u);
F.heapR = mole_k([[D.burst, 0], [D.burst + 60, 2], [D.burst + D.stroke, 4], [D.burst + D.stroke * 3, 6], [D.burst + D.stroke * 5, 8], [D.heave, 8.5]], u);
if (u < D.burst) return F;
if (u < D.helm) {
const k = Math.floor((u - D.burst) / D.stroke), f = (u - D.burst) - k * D.stroke;
F.pose = k === 0 && f < 60 ? 'punch' : 's' + k + (f < 110 ? 'a' : 'b');
return F;
}
if (u < D.nose) {                                                    // the helmet breaks the surface
F.pose = u < D.helm + 180 ? 'pushA' : 'pushB';
F.by = Math.round(mole_k([[D.helm, 86], [D.helm + 200, 74], [D.nose, 66]], u));
F.rh = u < D.helm + 150 ? -4 : u < D.helm + 300 ? -7 : 0;
return F;
}
if (u < D.heave) {                                                   // the star nose, sniffing the air
F.pose = 'pushB';
F.by = Math.round(mole_k([[D.nose, 66], [D.nose + 140, 41], [D.nose + 220, 43], [D.nose + 260, 42]], u));
const s = u - D.nose - 160;
if (s >= 0) F.sn = [1, 2, 1, 0, 1, 2, 1, 0, 0, 1, 2, 1, 0][Math.min(12, Math.floor(s / 80))];
F.rh = s < 60 ? 0 : s < 180 ? 6 : s < 280 ? -5 : 0;
F.bl = s > 40 && !(s > 230 && s < 260) ? 0 : 1;
F.lamp = u > 2820 && !(u > 2860 && u < 2890) ? 1 : 0;
return F;
}
F.lamp = 1;
if (u < D.out) {                                                     // three heaves
const seq = [[2950, 'h0', -5, 1, 0, 0], [3060, 'h1', 0, 1, 2, -2], [3190, 'h1s', 0, 0, 0, 0], [3290, 'h2', -4, 1, 0, 0], [3390, 'h3', 0, 1, 2, 2],
[3520, 'h3s', 0, 0, 0, 0], [3600, 'h4', -5, 1, 0, 0], [3690, 'h5', 2, 1, 2, -3]];
let q = seq[0]; for (const s of seq) if (u >= s[0]) q = s;
F.pose = q[1]; F.rh = q[2]; F.bl = q[3]; F.sn = q[4]; F.rb = q[5]; F.by = mole_digPoses()[q[1]].by;
F.mask = F.by > 4 ? 1 : 0;
return F;
}
F.mask = 0; F.bl = 0;
if (u < D.shake) { F.pose = 'out'; F.by = -4; return F; }
if (u < D.specs) {                                                   // the shake
const k = Math.floor((u - D.shake) / 70) % 2;
F.pose = k ? 'shk1' : 'shk0'; F.by = -4; F.rb = k ? -3 : 3; F.rh = k ? 4 : -4; F.bx = k ? -1 : 1; F.bl = 1; F.fluff = 1;
return F;
}
if (u < D.dust) {                                                    // the spectacles pushed back up
F.by = -4;
const s = u - D.specs;
F.pose = s < 90 ? 'sp1' : s < 230 ? 'sp2' : 'sp4';
F.spec = s < 120 ? 2 : s < 170 ? 1 : 0; F.rh = s >= 90 && s < 230 ? 3 : 0; F.bl = s > 170 && s < 230 ? 1 : 0;
return F;
}
F.spec = 0;
if (u < D.step) {                                                    // the apron brushed off
const s = u - D.dust;
F.by = -4; F.pose = (s / 70 | 0) % 2 ? 'du2' : 'du1'; F.rh = -3; F.hy = 1;
return F;
}
if (u < D.step + 80) { F.pose = 'st1'; F.by = -3; F.bx = -1; F.rb = 2; F.rh = 0; F.bl = 0; F.sn = 0; return F; }
F.pose = null; F.bl = T.blink; F.sn = T.sn;
F.by = Math.round(mole_k([[D.step + 80, -2], [D.step + 130, 1], [D.step + 170, 0]], u));
F.bx = u < D.step + 110 ? -1 : 0; F.rb = u < D.step + 130 ? -1 : 0;
F.hands = Math.round(mole_k([[D.step + 80, -7], [D.step + 110, -8], [D.step + 145, 1], [D.step + 170, 0]], u));
return F;
}
function mole_digParts(W, H) {
return mole_memo(`dig|${W}|${H}`, () => {
const S = mole_parts(W, H), G = S.G, cx = G.cx, P = mole_digPoses(), arms = {};
for (const id of Object.keys(P)) {
const L = Layer(W, H), M = new Uint8Array(W * H), by = P[id].by || 0;
const roots = [];
for (const [sh, wr, a, o] of P[id].arms) {
const s = sh === 'L' ? [-34, 64 + by] : sh === 'R' ? [28, 64 + by] : sh;
mole_garm(L, M, G, cx + s[0], s[1], cx + wr[0], wr[1], a * Math.PI / 180, o);
if (typeof sh === 'string') roots.push([cx + s[0], s[1]]);
}
const pre = L.d.slice();
L.outlineSel(0.86, mole_P.OUT);
for (let i = 0; i < L.d.length; i++) if (!pre[i] && L.d[i]) for (const [rx0, ry0] of roots) if (Math.hypot(i % W - rx0, (i / W | 0) - ry0) < 9.5) L.d[i] = null;
arms[id] = mole_sparse(L); arms[id].back = !!P[id].back;
}
const heads = {}, bodies = {}, piv = [cx + 4, 50], bpiv = [cx - 3, 99];
const head = (bl, sn, spec, rh) => {
const k = `${bl}|${sn}|${spec}|${rh}`;
if (!heads[k]) {
const base = spec ? (heads[`${bl}|${sn}|${spec}|0`] || (heads[`${bl}|${sn}|${spec}|0`] = mole_sparse(mole_head(W, H, G, 0, bl, sn, spec)))) : S.head[`0|${bl}|${sn}`];
heads[k] = mole_rot(base, W, H, rh * Math.PI / 180, piv[0], piv[1]);
}
return heads[k];
};
const body = (rb, fl) => {
const k = rb + '|' + fl;
if (!bodies[k]) { const r = mole_rot(S.body[0], W, H, rb * Math.PI / 180, bpiv[0], bpiv[1]); bodies[k] = fl ? { core: r, fur: mole_fluff(r, W, H, cx - 3, 66, 711) } : { core: r }; }
return bodies[k];
};
const T0 = { b: 0, blink: 0, sn: 0 };
for (let u = 0; u < mole_DIG.idle; u += 10) { const F = mole_digAt(u, T0); if (F.by < 100) { if (!F.hands) head(F.bl, F.sn, F.spec, F.rh); body(F.rb, F.fluff); } }
const cracks = [], r = rnd(721), HX = cx - 3;
for (let b = 0; b < 7; b++) {
let x = HX + (r() - 0.5) * 4, y = 90 + (r() - 0.5) * 3, dir = b % 2 ? -1 : 1, d = 0;
const n = 12 + r() * 22;
for (let s = 0; s < n; s++) {
x += dir * (0.8 + r() * 0.6); y += (r() - 0.5) * 1.3; y = Math.max(86, Math.min(95, y)); d += 1;
if (Math.abs(x - HX) > 38) break;
cracks.push([Math.round(x), Math.round(y), d / 34]);
}
}
const bb = {}, bodyB = (b, rb) => bb[b + '|' + rb] || (bb[b + '|' + rb] = { core: mole_rot(S.body[b], W, H, rb * Math.PI / 180, bpiv[0], bpiv[1]) });
for (const b of [0, 1]) for (const rb of [-1, 0]) bodyB(b, rb);
return { arms, head, body, bodyB, cracks, HX, HY: 91 };
});
}
function mole_ground(W, HX, HY, rx) {
const g = new Int16Array(W), ry = 2 + rx * 0.12;
for (let x = 0; x < W; x++) { const u = rx ? (x + 0.5 - HX) / rx : 9; g[x] = Math.abs(u) < 1 ? Math.round(HY + ry * Math.sqrt(1 - u * u)) : HY - 1; }
return g;
}
function mole_paintM(d, part, W, H, dx, dy, gr, ymax) {
const { idx, col } = part;
for (let k = 0; k < idx.length; k++) {
const i = idx[k], x = i % W + dx, y = (i / W | 0) + dy;
if (x < 0 || y < 0 || x >= W || y >= ymax || y >= H) continue;
if (gr && y >= gr[x]) continue;
d[y * W + x] = col[k];
}
}
function mole_digFloor(d, W, H, G, X, F, u) {
const P = mole_P, HX = X.HX, HY = X.HY;
if (F.crack > 0) for (const [x, y, k] of X.cracks) {
if (k > F.crack || x < 0 || x >= W) continue;
d[y * W + x] = P.FLOOR[0];
if (k < 0.35 && y + 1 < H) d[(y + 1) * W + x] = P.FLOOR[1];
if (y > 0 && mole_hash(x, y, 731) < 0.6) d[(y - 1) * W + x] = mole_mix(d[(y - 1) * W + x], '#a8825a', 0.35);
}
if (F.bulge > 0.5) {
mole_mound(d, W, G, F.bulge, 11 + F.bulge * 2, 5);
if (u > 420) for (let i = 0; i < 6; i++) {                                    // soil spilling up out of the cracks
const ph = (u + i * 97) % 260, x = HX - 14 + i * 5 + (i % 2), y = 93 - Math.round(F.bulge * 0.6) - (ph < 120 ? Math.round(Math.sin(ph / 120 * Math.PI) * 3) : 0);
if (x >= 0 && x < W) d[y * W + x] = i % 2 ? '#8a6a4a' : '#b08a62';
}
}
const rx = F.rx; if (rx <= 0) return;
const ry = 2 + rx * 0.12;
for (let x = Math.max(0, Math.floor(HX - rx - 10)); x < Math.min(W, HX + rx + 10); x++) {
const u2 = (x + 0.5 - HX) / rx, side = u2 < 0 ? F.heapL : F.heapR, e = Math.abs(u2) * rx - rx;
const h = side * (Math.exp(-(((e + 1) / 5.5) ** 2)) + 0.35 * Math.exp(-((e / 14) ** 2)) * (Math.abs(u2) < 1 ? 1 : 0)) + (mole_hash(x, 0, 741) - 0.5) * 1.2;
if (h < 0.6) continue;
const top = Math.round(HY - 1 - (Math.abs(u2) < 1 ? ry * Math.sqrt(1 - u2 * u2) : 0) - h);
for (let y = top; y <= HY + 2 && y < H; y++) {
const lit = y - top < 1 ? 0.42 : y - top < 3 ? 0.22 : 0, v = 0.6 + lit + (mole_hash(x, y, 742) - 0.5) * 0.3 - (y - top) * 0.02;
let c = mole_q(mole_hash(x >> 1, y >> 1, 743) < 0.35 ? P.CLAY : P.FLOOR, v * (0.9 + 0.7 * mole_lamp(G, x, y)), x, y, 0.5);
if (y - top < 1 && mole_hash(x, y, 745) < 0.4) c = mole_mix(c, '#c89a6a', 0.45);       // loose crumbs catching the light
d[y * W + x] = c;
}
}
for (let y = Math.floor(HY - ry); y <= Math.ceil(HY + ry) && y < H; y++) for (let x = Math.max(0, Math.floor(HX - rx)); x <= Math.min(W - 1, HX + rx); x++) {
const a = (x + 0.5 - HX) / rx, b = (y + 0.5 - HY) / ry; if (a * a + b * b > 1) continue;
const depth = (y + 0.5 - (HY - ry * Math.sqrt(1 - a * a)));                    // rows below the back rim
let c;
if (depth < 1) c = mole_q(P.FLOOR, 0.86, x, y);                                   // the crumbly lip
else if (depth < 3.5) c = mole_q(mole_hash(x >> 2, 0, 744) < 0.5 ? P.CLAY : P.FLOOR, 0.62 - depth * 0.08, x, y, 0.5);
else c = mole_q(P.HUMUS, Math.max(0, 0.5 - depth * 0.1), x, y, 0.5);
d[y * W + x] = c;
}
}
function mole_fling(d, W, H, x0, y0, side, age, n, seed) {
if (age < 0 || age > 700) return;
const r = rnd(seed), P = mole_P;
for (let i = 0; i < n; i++) {
const vx = side * (18 + r() * 40), vy = -(16 + r() * 38), dl = r() * 60, big = r() < 0.4, c = r();
const a = (age - dl) / 1000; if (a < 0) continue;
const x = Math.round(x0 + vx * a), y = Math.round(y0 + vy * a + 110 * a * a);
if (y > 92 || a > 0.65) continue;
const col = c < 0.35 ? P.CLAY[7] : c < 0.7 ? '#6a5038' : '#9a7a56';
for (const [ex, ey] of big ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[0, 0]]) { const xx = x + ex, yy = y + ey; if (xx >= 0 && xx < W && yy >= 0 && yy < H) d[yy * W + xx] = col; }
}
}
function mole_digStone(u) {
const D = mole_DIG, s = D.helm + 190;
if (u < D.helm + 60) return null;
if (u < s) return { ride: 1, x: 1, y: 0, land: -1 };
const by0 = mole_digAt(s, { b: 0, blink: 0, sn: 0 }).by - 84, f = (u - s) / 150;
if (f < 1) return { ride: 0, x: f < 0.5 ? 1 : 0, y: Math.round(by0 * (1 - f * f)), land: -1 };
const a2 = u - s - 150;
return { ride: 0, x: 0, y: a2 < 50 ? -2 : a2 < 90 ? -1 : 0, land: a2 };
}
function mole_dig(W, H, t, u) {
const S = mole_parts(W, H), G = S.G, X = mole_digParts(W, H), T = mole_time(t), F = mole_digAt(u, T), D = mole_DIG, cx = G.cx, CT = G.CT;
const out = Layer(W, H), d = out.d, base = S.base[[0, 1, 0, 2, 1, 0, 0, 1, 2][T.fk % 9]];
for (let i = 0; i < W * H; i++) d[i] = base[i];
mole_twinkle(d, W, S.room.glints, t);
mole_flame(d, W, G, T.fk);
mole_candles(d, W, G, t);
const late = !!F.hands || F.hands === 0, b = late ? T.b : 0, hk = b + '|' + F.bl + '|' + F.sn;
mole_trickle(d, F.by > 40 ? CT : Math.min(CT, S.stop[late ? hk : '0|0|0'] + Math.max(0, F.by)), W, G, t);
mole_digFloor(d, W, H, G, X, F, u);
const gr = F.mask && F.rx > 0 ? mole_ground(W, X.HX, X.HY, F.rx) : null;
if (F.by < 100) {
const bd = late ? X.bodyB(T.b, F.rb) : X.body(F.rb, F.fluff);
if (bd.fur) mole_paintM(d, bd.fur, W, H, F.bx, F.by, gr, CT);
mole_paintM(d, bd.core, W, H, F.bx, F.by, gr, CT);
if (F.pose && X.arms[F.pose].back) mole_paintM(d, X.arms[F.pose], W, H, 0, 0, gr, CT);   // paws on the rim: his snout pokes out in front of them
const hd = late ? S.head[hk] : X.head(F.bl, F.sn, F.spec, F.rh);
mole_paintM(d, hd, W, H, F.bx + F.hx, F.by + F.hy, gr, CT);
if (F.lamp) {
const hf = [0, 1, 1, 0, 2, 0, 1, 0, 0, 2, 1][Math.floor(t / 90) % 11];
mole_glow(d, null, W, H, cx + 11.5 + F.bx + F.hx + F.rh * 0.5, 18.5 - b + F.by + F.hy, 2.2, 5.5 + hf * 0.6, 0.1 + hf * 0.04, '#fff2c8');
}
}
const sto = mole_digStone(u);
if (sto && sto.ride) mole_paintM(d, S.stone[0], W, H, sto.x + F.bx, F.by + F.hy - 84 + sto.y, gr, CT);
if (F.pose && !(F.by < 100 && X.arms[F.pose].back)) mole_paintM(d, X.arms[F.pose], W, H, 0, 0, gr, CT);
mole_paint(d, S.ledge, W, H);
mole_twinkle(d, W, S.ledge.glints, t + 700);
if (sto && !sto.ride) mole_paint(d, S.stone[!sto.x && !sto.y && T.glint ? 1 : 0], W, H, sto.x, sto.y);
if (sto && sto.land >= 0) mole_puff(d, W, H, cx - 3, G.CT - 1, sto.land, 300, 10, 821, 1);
if (late) {
if (F.hands === 0 && !F.bx && !F.by) mole_crumbs(d, W, G, t);
mole_paint(d, S.hl, W, H, F.bx, F.hands); mole_paint(d, S.hr[T.rx], W, H, F.bx, F.hands);
mole_puff(d, W, H, cx - 34, CT + 1, u - D.step - 145, 160, 14, 771, 1.4);
mole_puff(d, W, H, cx + 8, CT - 1, u - D.step - 145, 160, 10, 772, 1);
}
const HX = X.HX;
if (u >= D.burst && u < D.burst + 700) { mole_clods(d, W, H, HX + 4, 88, u - D.burst, 16, 751, 0.8); }
for (let k = 0; k < 6; k++) {
const side = k % 2 ? -1 : 1, t0 = D.burst + D.stroke * k + 150;
mole_fling(d, W, H, HX + side * (26 + 2 * k), 80 - (k >> 1), side, u - t0, 12, 760 + k);
}
if (u > D.helm + 60 && u < D.nose + 300) {                                       // soil sliding off the helmet
const r = rnd(781);
for (let i = 0; i < 10; i++) {
const s0 = D.helm + 60 + r() * 420, a = (u - s0) / 1000, side = r() < 0.5 ? -1 : 1; if (a < 0 || a > 0.5) continue;
const x = Math.round(cx - 2 + side * (4 + r() * 8 + 30 * a)), y = Math.round(F.by + 10 + r() * 4 + 80 * a * a + 10 * a);
if (x >= 0 && x < W && y >= 0 && y < Math.min(H, 92)) d[y * W + x] = r() < 0.5 ? '#8a6a4a' : '#5a4432';
}
}
if (u >= D.heave && u < D.out + 100) for (const [s, sd] of [[3060, 791], [3390, 792], [3690, 793]]) {   // the rim crumbling under his paws
mole_puff(d, W, H, HX - 39, 89, u - s, 300, 8, sd, 0.8); mole_puff(d, W, H, HX + 38, 89, u - s, 300, 8, sd + 9, 0.8);
}
if (u >= D.shake - 20 && u < D.specs + 300) {                                     // the shake: dirt flying out of his fur
const r = rnd(801);
for (let i = 0; i < 34; i++) {
const s0 = D.shake + r() * 330, a = (u - s0) / 1000, ang = -Math.PI * (0.05 + r() * 0.9), sp = 30 + r() * 50, ox = (r() - 0.5) * 70, oy = 30 + r() * 40;
if (a < 0 || a > 0.55) continue;
const x = Math.round(cx - 3 + ox + Math.cos(ang) * sp * a * (ox < 0 ? -1 : 1) * Math.sign(Math.cos(ang) || 1)), y = Math.round(oy - 4 + Math.sin(ang) * sp * a + 120 * a * a);
if (x >= 0 && x < W && y >= 0 && y < Math.min(H, CT)) d[y * W + x] = r() < 0.5 ? '#8a6a4a' : (r() < 0.5 ? '#b08a62' : '#5a4432');
}
}
for (const s of [D.dust + 75, D.dust + 145]) mole_puff(d, W, H, cx + 4, 80, u - s, 260, 12, 811 + s, 1.3);   // dust off the apron
return out;
}
const home_mole_cache = new Map();
function home_mole(W, H, where) {
const key = W + 'x' + H + '|' + where;
let v = home_mole_cache.get(key);
if (!v) {
if (home_mole_cache.size >= 6) home_mole_cache.delete(home_mole_cache.keys().next().value);
v = where === 'game' ? home_mole_game(W, H) : home_mole_menu(W, H);
home_mole_cache.set(key, v);
}
return v;
}
const home_mole_M = Math, home_mole_fl = Math.floor, home_mole_imul = Math.imul;
const home_mole_sm = x => { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
const home_mole_hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 1442695041) | 0; h = home_mole_imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const home_mole_vn = (x, y, s) => {
const xi = home_mole_fl(x), yi = home_mole_fl(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
const a = home_mole_hash(xi, yi, s), b = home_mole_hash(xi + 1, yi, s), c = home_mole_hash(xi, yi + 1, s), d = home_mole_hash(xi + 1, yi + 1, s);
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const home_mole_q = (ramp, v, x, y, d) => {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return ramp[f <= 0 ? 0 : f >= n ? n : (f + 0.5) | 0];
};
const home_mole_MX = new Map();
const home_mole_mx = (a, b, t) => {
const q = (t * 64 + 0.5) | 0, k = a + b + q;
let v = home_mole_MX.get(k);
if (v === undefined) { if (home_mole_MX.size > 80000) home_mole_MX.clear(); v = mix(a, b, q / 64); home_mole_MX.set(k, v); }
return v;
};
const home_mole_HEX = new Map(), home_mole_INT = new Map();
const home_mole_hex = n => { let c = home_mole_HEX.get(n); if (c === undefined) { c = '#' + (0x1000000 | n).toString(16).slice(1); home_mole_HEX.set(n, c); } return c; };
const home_mole_int = c => { let n = home_mole_INT.get(c); if (n === undefined) { n = parseInt(c.slice(1), 16); home_mole_INT.set(c, n); } return n; };
const home_mole_qi = (ramp, v, x, y, d) => {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return f <= 0 ? 0 : f >= n ? n : (f + 0.5) | 0;
};
const home_mole_PAL = [], home_mole_PALI = new Map(), home_mole_TC = new Map();
const home_mole_pal = c => { let k = home_mole_PALI.get(c); if (k === undefined) { k = home_mole_PAL.length; home_mole_PAL.push(home_mole_int(c)); home_mole_PALI.set(c, k); } return k; };
const home_mole_rampP = ramp => ramp.map(home_mole_pal);
const home_mole_tinter = (coolC, hazeC, wmax = 0.2, cmax = 0.3, hmax = 0.28) => {
const key = coolC + hazeC + wmax + cmax + hmax;
let T = home_mole_TC.get(key);
if (!T) { T = { idx: new Int32Array(1 << 19), strs: [''], cc: home_mole_int(coolC), hc: home_mole_int(hazeC) }; home_mole_TC.set(key, T); }
const idx = T.idx, strs = T.strs, cc = T.cc, hc = T.hc, ws = 7 / wmax, cs = 7 / cmax, hs = 7 / hmax;
return (p, wt, ct, ht, dv = 0.5) => {
const wq = wt <= 0 ? 0 : wt >= wmax ? 7 : (wt * ws + dv) | 0, cq = ct <= 0 ? 0 : ct >= cmax ? 7 : (ct * cs + dv) | 0, hq = ht <= 0 ? 0 : ht >= hmax ? 7 : (ht * hs + dv) | 0;
const k = (p << 9) | (wq << 6) | (cq << 3) | hq, m = idx[k];
if (m) return strs[m];
{
const n = home_mole_PAL[p];
let r = n >> 16, g = (n >> 8) & 255, b = n & 255, t = wq / ws;
r += (255 - r) * t; g += (154 - g) * t; b += (72 - b) * t;
t = cq / cs; r += ((cc >> 16) - r) * t; g += (((cc >> 8) & 255) - g) * t; b += ((cc & 255) - b) * t;
t = hq / hs; r += ((hc >> 16) - r) * t; g += (((hc >> 8) & 255) - g) * t; b += ((hc & 255) - b) * t;
idx[k] = strs.length; strs.push(home_mole_hex(((r + 0.5) | 0) << 16 | ((g + 0.5) | 0) << 8 | ((b + 0.5) | 0)));
}
return strs[idx[k]];
};
};
const home_mole_col = (G, ramp, v, x, y, d = 0.4) => {
x = home_mole_fl(x); y = home_mole_fl(y);
if (x < 0) x = 0; else if (x >= G.W) x = G.W - 1;
if (y < 0) y = 0; else if (y >= G.H) y = G.H - 1;
const i = y * G.W + x, T = G.tl, lk = T.lamp[i], ck = T.cool[i], dk = T.cand[i];
let c = home_mole_q(ramp, v * (0.36 + 0.95 * lk + 0.3 * ck + 0.5 * dk), x, y, d);
const l = lk + 0.5 * dk;
if (l > 0.06) c = home_mole_mx(c, mole_P.WARM, l > 1 ? 0.2 : l * 0.2);
if (ck > 0.1) c = home_mole_mx(c, mole_P.COOL, ck > 0.866 ? 0.26 : ck * 0.3);
return c;
};
const home_mole_light = (W, H, o) => {
const n = W * H, lamp = new Float32Array(n), cool = new Float32Array(n), cand = new Float32Array(n), amb = new Float32Array(n);
const ex = home_mole_M.exp, sq = home_mole_M.sqrt, AX = o.ambX, AY = o.ambY;
const add = (T, sx, sy, k, fall, ky, rmax) => {
const y0 = rmax ? home_mole_M.max(0, home_mole_fl(sy - rmax / ky)) : 0, y1 = rmax ? home_mole_M.min(H - 1, home_mole_M.ceil(sy + rmax / ky)) : H - 1;
const x0 = rmax ? home_mole_M.max(0, home_mole_fl(sx - rmax)) : 0, x1 = rmax ? home_mole_M.min(W - 1, home_mole_M.ceil(sx + rmax)) : W - 1;
for (let y = y0; y <= y1; y++) {
const dy = (y + 0.5 - sy) * ky, dy2 = dy * dy, row = y * W;
for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - sx, d2 = dx * dx + dy2; if (!rmax || d2 < rmax * rmax) T[row + x] += k * ex(-sq(d2) / fall); }
}
};
const GW = (W >> 1) + 2, GH = (H >> 1) + 2, half = (srcs, ky) => {
const g = new Float32Array(GW * GH);
if (srcs.length) for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
let a = 0; const px = i * 2 + 0.5, py = j * 2 + 0.5;
for (let k = 0; k < srcs.length; k++) { const s = srcs[k], dx = px - s[0], dy = (py - s[1]) * ky; a += s[2] * ex(-sq(dx * dx + dy * dy) / s[3]); }
g[j * GW + i] = a;
}
return g;
};
const gl = half(o.lamps, 1.12), gc = half(o.cools, 1.2);
for (const s of o.cands) add(cand, s[0], s[1], s[2], 21, 1.15, 90);
for (let y = 0; y < H; y++) {
const j = y >> 1, fy = (y & 1) * 0.5, ay = AY[y], row = y * W;
for (let x = 0; x < W; x++) {
const fx = (x & 1) * 0.5, q = j * GW + (x >> 1), w00 = (1 - fx) * (1 - fy), w01 = fx * (1 - fy), w10 = (1 - fx) * fy, w11 = fx * fy, i = row + x, am = AX[x] + ay;
lamp[i] = gl[q] * w00 + gl[q + 1] * w01 + gl[q + GW] * w10 + gl[q + GW + 1] * w11;
cool[i] = gc[q] * w00 + gc[q + 1] * w01 + gc[q + GW] * w10 + gc[q + GW + 1] * w11;
amb[i] = am; cand[i] += (am - 0.36) * 2;
}
}
return { W, H, cx: 0, tl: { lamp, cool, cand }, amb, cand: o.cands.map(s => [s[0], s[1]]) };
};
const home_mole_BEDS = [['HUMUS', 0.5, 0, 10], ['CLAY', 0.66, 0, 9], ['GRAV', 0.6, 1, 5], ['SAND', 0.78, 1, 15], ['SHALE', 0.62, 0, 13],
['COAL', 0.52, 0, 4], ['MARL', 0.74, 1, 13], ['ROCK', 0.62, 1, 17], ['SHALE', 0.6, 0, 10], ['COAL', 0.5, 0, 3], ['SAND', 0.74, 1, 12],
['MARL', 0.7, 1, 11], ['ROCK', 0.62, 1, 999]];
const home_mole_bands = (x, o) => {
const BE = home_mole_BEDS, n = BE.length, B = new Float32Array(n), s = home_mole_M.sin, fold = o.fold(x);
let y = o.top;
for (let k = 0; k < n; k++) {
y += BE[k][3] * o.f;
B[k] = y + fold * (0.5 + 0.5 * k / n) + 1.3 * s(x * (0.031 + k * 0.007) + k * 1.7) + 0.7 * s(x * 0.083 + k);
}
return B;
};
const home_mole_prism = (L, G, ax, ay, dx0, dy0, len, hw, o = {}) => {
const P = mole_P, M = home_mole_M, l = M.hypot(dx0, dy0), dx = dx0 / l, dy = dy0 / l, px = -dy, py = dx;
const tx = ax + dx * len, ty = ay + dy * len, tip = M.min(len * 0.4, hw * 1.3);
const poly = [[ax + px * hw, ay + py * hw], [tx - dx * tip + px * hw, ty - dy * tip + py * hw], [tx, ty], [tx - dx * tip - px * hw, ty - dy * tip - py * hw], [ax - px * hw, ay - py * hw]];
const [bx0, by0, bx1, by1] = mole_bbox(poly), T = Layer(bx1 - bx0 + 3, by1 - by0 + 3);
const lxd = o.lit != null ? o.lit : 0.6, lyd = -0.8, litSide = (px * lxd + py * lyd) > 0 ? 1 : -1, Q = o.ramp || P.QTZ, dim = o.dim || 1;
for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
if (!mole_pip(poly, x + 0.5, y + 0.5)) continue;
const qx = x + 0.5 - ax, qy = y + 0.5 - ay, al = (qx * dx + qy * dy) / len, ac = (qx * px + qy * py) / hw * litSide;
let v = ac > 0.3 ? 0.84 : ac > -0.35 ? 0.62 : 0.34;               // the face toward the light, the front, the shadow side
if (al > 1 - tip / len) v += ac > -0.35 ? 0.12 : 0.04;             // the point catches it
if (M.abs(ac + 0.02) < 0.16 && al > 0.3 && al < 0.85) v += 0.08;   // a ghost line down the core
if (al < 0.35) v -= 0.36 * (0.35 - al) / 0.35;                     // into the dark it grows from
v *= dim;
let c = home_mole_q(Q, v, x, y, 0.3);
if (v > 0.93 && !o.noGem) c = P.GEM[v > 1.02 ? 6 : 5];
T.p(x - bx0 + 1, y - by0 + 1, c);
}
T.outlineSel(0.8, '#04060a');
L.put(T, bx0 - 1, by0 - 1);
return [tx, ty];
};
const home_mole_post = (L, G, x0, y0, y1, w = 8, seed = 0) => {
const P = mole_P, M = home_mole_M, toL = M.sign(G.LX - (x0 + w / 2)) || 1, col = home_mole_col;
for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) {
const x = x0 + i, nx = (i + 0.5) / w * 2 - 1;
let v = 0.56 + 0.36 * nx * toL - 0.2 * nx * nx + (home_mole_vn(i * 0.9 + seed, y * 0.12, 71) - 0.5) * 0.16;
if (home_mole_hash(x0 + i, M.floor(y / 5), 72 + seed) < 0.06) v -= 0.16;
if (i === (toL > 0 ? w - 1 : 0)) v += 0.06; else if (i === 0 || i === w - 1) v -= 0.16;
if ((y - y0) % 23 === 7 && i > 1 && i < w - 2 && home_mole_hash(x0, y, 73) < 0.5) v -= 0.12;
if (y > y1 - 2) v -= 0.12;
let c = col(G, P.TIMB, v, x, y, 0.4);
if (i === (toL > 0 ? 0 : w - 1) && x >= 0 && x < G.W && y >= 0 && y < G.H && G.tl.cool[y * G.W + x] > 0.12) c = home_mole_mx(c, P.RIM, 0.32);
L.p(x, y, c);
}
};
const home_mole_cap = (L, G, x0, x1, y0, h = 7) => {
const P = mole_P;
for (let x = x0; x <= x1; x++) for (let j = 0; j < h; j++) {
const y = y0 + j, ny = (j + 0.5) / h * 2 - 1;
let v = 0.4 + 0.26 * ny - 0.16 * ny * ny + (home_mole_vn(x * 0.12, j * 0.9, 74) - 0.5) * 0.18;
if (j === 0) v -= 0.12;
if (home_mole_hash(home_mole_fl(x / 6), j, 75) < 0.07) v -= 0.12;
L.p(x, y, home_mole_col(G, P.TIMB, v, x, y, 0.4));
}
};
const home_mole_drift = (L, G, x0, x1, top, bot, VY0) => {
const P = mole_P, M = home_mole_M, s = (x1 - x0) / 46, pw = M.max(4, M.round(6 * s)), ch = M.max(4, M.round(6 * s));
const VX = M.round((x0 + x1) / 2), VY = VY0 != null ? M.round(VY0) : M.round(top + (bot - top) * 0.5), ix0 = x0 + pw - 1, ix1 = x1 - pw;
const ex = ix1 - VX, eu = VY - (top + ch), ed = bot - VY, q = home_mole_q;
for (let y = top + ch - 1; y <= bot; y++) for (let x = ix0; x <= ix1; x++) {
const sy = y < VY ? (VY - y - 0.5) / eu : (y + 0.5 - VY) / ed, sd = M.max(M.abs(x + 0.5 - VX) / ex, sy);
let v = 0.04 + 0.26 * sd * sd + (home_mole_vn(x * 0.3, y * 0.3, 91) - 0.5) * 0.12 * sd;
const fg = M.hypot(x + 0.5 - (VX + 1), (y + 0.5 - (VY + 2)) * 1.3);
v += 0.42 * M.exp(-fg / (6 * s + 1));
let c = q(y > VY + 2 ? P.FLOOR : P.HUMUS, v * (0.7 + 0.5 * G.amb[y * G.W + x]), x, y, 0.5);
if (fg < 14 * s) c = home_mole_mx(c, P.WARM, 0.22 * M.exp(-fg / (5 * s)));
L.p(x, y, c);
}
for (const f of [0.68, 0.45, 0.29, 0.18]) {
const fx0 = M.round(VX + (x0 - VX) * f), fx1 = M.round(VX + (x1 - 1 - VX) * f), ft = M.round(VY + (top - VY) * f), fb = M.round(VY + (bot - VY) * f);
const w = M.max(1, M.round(pw * f)), v = 0.08 + f * 0.28 + (f === 0.45 ? 0.14 : 0);
for (let y = ft; y <= fb; y++) for (let i = 0; i < w; i++) { L.p(fx0 + i, y, q(P.TIMB, v + (i === w - 1 ? 0.06 : 0), fx0 + i, y, 0.4)); L.p(fx1 - i, y, q(P.TIMB, v - (i === w - 1 ? 0.04 : 0), fx1 - i, y, 0.4)); }
for (let x = fx0; x <= fx1; x++) for (let j = 0; j < M.max(1, M.round(ch * f)); j++) L.p(x, ft + j, q(P.TIMB, v + (j ? 0.05 : -0.03), x, ft + j, 0.4));
}
const lx = VX + 1, ly = VY - 1, lt = M.round(VY + (top - VY) * 0.45) + 1;
for (let y = lt; y < ly - 1; y++) L.p(lx, y, q(P.IRON, 0.3, 0, 0));
L.p(lx, ly - 1, P.BRASS[3]).p(lx, ly, P.FLAME[3]).p(lx, ly + 1, P.BRASS[2]);
for (const sd of [-1, 1]) for (let y = VY + 3; y <= bot; y++) {
const t = (y - VY) / (bot - VY), x = M.round(VX + sd * 12 * s * t + sd * 0.5);
L.p(x, y, q(P.IRON, 0.18 + 0.36 * t, x, y));
}
for (let y = VY + 5; y <= bot; y += 2 + M.round((y - VY) / (10 * s))) {
const t = (y - VY) / (bot - VY);
for (let x = M.round(VX - 13 * s * t); x <= M.round(VX + 13 * s * t); x++) L.p(x, y, q(P.TIMB, 0.1 + 0.18 * t, x, y));
}
home_mole_post(L, G, x0, top, bot, pw, 3); home_mole_post(L, G, x1 - pw, top, bot, pw, 5);
home_mole_cap(L, G, x0 - 3, x1 + 2, top - 1, ch);
return { VX, VY, s, lx, ly };
};
const home_mole_tools = (L, G, sb, FY) => {
const P = mole_P, col = home_mole_col;
mole_handle(L, G, sb - 1, FY - 8, sb - 13, FY - 37);
const gx = sb - 13, gy = FY - 37;
for (const [dx, dy] of [[-2, -3], [-1, -4], [0, -4], [1, -4], [2, -4], [3, -3], [-2, -2], [3, -2], [-2, -1], [3, -1]]) L.p(gx + dx, gy + dy, col(G, P.TIMB, dy === -4 ? 0.8 : 0.5, gx + dx, gy + dy, 0.2));
for (let y = FY - 9; y <= FY + 4; y++) {
const r = y - (FY - 9), hw = r < 3 ? 1 + r : r > 10 ? 4 - (r - 10) : 4, xc = sb + home_mole_M.round(r * 0.08);
for (let x = xc - hw; x <= xc + hw; x++) {
let v = 0.46 + (x - xc) * 0.06 + (r < 3 ? 0.12 : 0) - (r === 13 ? 0.2 : 0);
if (home_mole_hash(x, y, 141) < 0.2) v -= 0.12;
L.p(x, y, col(G, home_mole_hash(x >> 1, y >> 1, 142) < 0.35 ? P.RUST : P.IRON, v, x, y, 0.3));
}
}
const p0 = [sb - 10, FY + 4], p1 = [sb + 6, FY - 29];
mole_handle(L, G, p0[0], p0[1], p1[0], p1[1]);
const hx = p1[0] + 1, hy = p1[1];
const head = [[-10, 4, 0.3], [-9, 2, 0.5], [-8, 1, 0.6], [-6, 0, 0.7], [-4, -1, 0.75], [-2, -1, 0.8], [0, -1, 0.85], [2, -1, 0.85], [4, -1, 0.8], [6, 0, 0.8], [8, 1, 0.72], [10, 2, 0.6], [11, 4, 0.4]];
for (const [dx, dy, v] of head) { L.p(hx + dx, hy + dy, col(G, P.IRON, v, hx + dx, hy + dy, 0.2)); L.p(hx + dx + 1, hy + dy, col(G, P.IRON, v, hx + dx, hy + dy, 0.2)); L.p(hx + dx, hy + dy + 1, col(G, P.IRON, v * 0.5, hx + dx, hy + dy, 0.2)); }
L.rect(hx - 1, hy - 2, 3, 4, col(G, P.IRON, 0.45, hx, hy)).p(hx - 1, hy - 2, col(G, P.IRON, 0.8, hx, hy));
for (const [dx, dy] of head) if (dx < 6) L.p(hx + dx, hy + dy, mix(L.g(hx + dx, hy + dy), P.RIM, 0.4));
};
const home_mole_kibble = (L, G, kx, y0, ky) => {
const P = mole_P, M = home_mole_M, col = home_mole_col;
for (let y = y0 - 1; y <= y0 + 7; y++) for (let x = kx - 4; x <= kx + 4; x++) {
const d = M.hypot(x - kx, y + 0.5 - (y0 + 3));
if (d > 4.4) continue;
let v = d > 3.3 ? (x > kx ? 0.62 : 0.4) : d < 1.2 ? 0.6 : 0.22;
if (d <= 3.3 && d > 1.2 && (M.abs(x - kx) < 0.6 || M.abs(y - y0 - 3) < 0.6)) v = 0.42;
L.p(x, y, col(G, P.IRON, v, x, y, 0.2));
}
for (let y = y0 + 3; y <= ky - 6; y++) { const x = kx + 4; L.p(x, y, col(G, P.ROOT, 0.62, x, y, 0.3)); }
for (let y = y0 + 3; y <= y0 + 34; y++) { const x = kx - 4 + (y > y0 + 30 ? 1 : 0); L.p(x, y, col(G, P.ROOT, 0.5, x, y, 0.3)); }
const bx = kx + 4, top = ky, bw = 8;
for (const [dx, dy] of [[0, -6], [-1, -5], [1, -5], [-3, -4], [3, -4], [-5, -3], [5, -3], [-6, -2], [6, -2], [-7, -1], [7, -1]]) L.p(bx + dx, top + dy, col(G, P.IRON, dx > 0 ? 0.62 : 0.4, bx + dx, top + dy, 0.2));
for (let y = top; y <= top + 13; y++) {
const hw = bw - M.round((y - top) * 0.18);
for (let x = bx - hw; x <= bx + hw; x++) {
const f = (x - bx) / hw;
let v = 0.36 + f * 0.22 - f * f * 0.12;
if (y === top) v = 0.66; if (y === top + 1) v = 0.24;
if (y === top + 4 || y === top + 11) v += 0.12;
if (M.abs(f) > 0.92) v -= 0.12;
const rs = home_mole_vn(x * 0.4, y * 0.4, 121);
L.p(x, y, rs > 0.6 ? col(G, P.RUST, v + 0.1, x, y, 0.3) : col(G, P.IRON, v, x, y, 0.3));
}
}
};
const home_mole_nearPost = (L, G, x0, w, H, inner) => {
const P = mole_P, vn = home_mole_vn, hash = home_mole_hash, q = home_mole_q, T = G.tl;
for (let y = 0; y < H; y++) {
const facet = home_mole_fl((y + hash(x0, 0, 170) * 9) / 9), fv = (hash(facet, x0, 171) - 0.5) * 0.1;
const strap = (y % 97) >= 60 && (y % 97) < 63;
for (let i = 0; i < w; i++) {
const x = x0 + i, f = inner > 0 ? i / (w - 1) : 1 - i / (w - 1);   // 1 at the face toward the room
let v = 0.3 + 0.16 * f + fv + (vn(i * 0.7 + x0, y * 0.08, 172) - 0.5) * 0.2;
if (hash(x, home_mole_fl(y / 7), 173) < 0.06 && f > 0.15 && f < 0.8) v -= 0.12;          // checks
else if (hash(x, home_mole_fl(y / 11), 174) < 0.05 && f > 0.2) v += 0.08;                // a lighter run of grain
if (f > 0.97) v = 0.62; else if (f > 0.84) v += 0.14;
if (f < 0.05) v = 0.1;
const li = y * G.W + x, lk = T.lamp[li], ck = T.cool[li], dk = T.cand[li] - (G.amb[li] - 0.36) / 0.5;
const lit = 0.42 + (0.95 * lk + 0.4 * ck + 0.5 * dk) * (f > 0.84 ? 1.2 : 0.45);
let c = strap ? q(P.IRON, (f > 0.84 ? 0.56 : 0.3) * lit + (y % 97 === 60 ? 0.08 : 0), x, y, 0.3) : q(P.TIMB, v * lit, x, y, 0.4);
if (f > 0.84) { if (ck > 0.05) c = home_mole_mx(c, P.RIM, ck > 0.6 ? 0.42 : ck * 0.7); if (lk + 0.5 * dk > 0.05) c = home_mole_mx(c, P.WARM, home_mole_M.min(0.26, (lk + 0.5 * dk) * 0.3)); }
L.d[li] = c;
}
}
};
const home_mole_nearCap = (L, G, W, h, NW) => {
const P = mole_P, vn = home_mole_vn, hash = home_mole_hash, q = home_mole_q, T = G.tl;
for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
const f = y / (h - 1), facet = home_mole_fl((x + 3) / 11);
let v = 0.13 + 0.08 * f + (hash(facet, 0, 174) - 0.5) * 0.06 + (vn(x * 0.1, y * 0.9, 175) - 0.5) * 0.1;
if (hash(home_mole_fl(x / 7), y, 176) < 0.05) v -= 0.06;
if (y === h - 1) v = 0.38; else if (y === h - 2) v += 0.08;
const li = y * W + x, lk = T.lamp[li], ck = T.cool[li], dk = T.cand[li] - (G.amb[li] - 0.36) / 0.5;
let c = q(P.TIMB, v * (0.32 + (0.95 * lk + 0.3 * ck + 0.5 * dk) * (y >= h - 2 ? 1.1 : 0.5)), x, y, 0.4);
if (y >= h - 2) { if (ck > 0.06) c = home_mole_mx(c, P.RIM, home_mole_M.min(0.32, ck * 0.6)); if (lk > 0.06) c = home_mole_mx(c, P.WARM, home_mole_M.min(0.24, lk * 0.3)); }
L.d[li] = c;
}
for (const x0 of [NW - 4, W - NW]) for (let i = 0; i < 4; i++) { L.p(x0 + i, h - 3, q(P.IRON, 0.5, 0, 0)); L.p(x0 + i, h - 2, q(P.IRON, 0.26, 0, 0)); }
};
const home_mole_brace = (L, G, xp, yp, xc, yc, t) => {
const P = mole_P, q = home_mole_q, M = home_mole_M, T = G.tl, n = M.max(M.abs(xc - xp), M.abs(yc - yp));
for (let s = 0; s <= n; s++) {
const x = M.round(xp + (xc - xp) * s / n), y = M.round(yp + (yc - yp) * s / n);
for (let j = 0; j < t; j++) {
const yy = y - j;
if (yy < 0 || yy >= G.H || x < 0 || x >= G.W) continue;
let v = 0.14 + 0.1 * (1 - j / (t - 1)) + (home_mole_vn(s * 0.15, j * 0.9, 177) - 0.5) * 0.1;
if (j === 0) v = 0.38; if (j === t - 1) v = 0.07;
const li = yy * G.W + x, ck = T.cool[li], lk = T.lamp[li];
let c = q(P.TIMB, v * (0.36 + (0.95 * lk + 0.4 * ck) * (j === 0 ? 1.2 : 0.5)), x, yy, 0.4);
if (j === 0) { if (ck > 0.06) c = home_mole_mx(c, P.RIM, M.min(0.3, ck * 0.6)); if (lk > 0.06) c = home_mole_mx(c, P.WARM, M.min(0.24, lk * 0.3)); }
L.d[li] = c;
}
}
};
const home_mole_outline = (T, k, ink) => {
const W = T.w, H = T.h, d = T.d;
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let y = 0; y < H; y++) for (let x = 0, r = y * W; x < W; x++) if (d[r + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; }
if (x1 < 0) return T;
x0 = home_mole_M.max(0, x0 - 1); y0 = home_mole_M.max(0, y0 - 1); x1 = home_mole_M.min(W - 1, x1 + 1); y1 = home_mole_M.min(H - 1, y1 + 1);
const add = [];
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const i = y * W + x; if (d[i]) continue;
const n = (y > 0 && d[i - W]) || (x > 0 && d[i - 1]) || (x < W - 1 && d[i + 1]) || (y < H - 1 && d[i + W]);
if (n) add.push(i, n);
}
for (let a = 0; a < add.length; a += 2) d[add[a]] = home_mole_mx(add[a + 1], ink, k);
return T;
};
const home_mole_glowS = (base, W, H, x0, y0, r0, r1, k, col) => {
const idx = [], cs = [], M = home_mole_M;
for (let y = M.max(0, M.floor(y0 - r1)); y <= M.min(H - 1, y0 + r1); y++) for (let x = M.max(0, M.floor(x0 - r1)); x <= M.min(W - 1, x0 + r1); x++) {
const dd = M.hypot(x + 0.5 - x0, (y + 0.5 - y0) * 1.1);
if (dd < r0 || dd > r1 || (dd > (r0 + r1) / 2 && ((x + y) & 1))) continue;
const i = y * W + x; idx.push(i); cs.push(home_mole_mx(base[i], col, k));
}
return { idx, col: cs };
};
const home_mole_twinkle = (d, base, W, H, glints, t, slow = 1) => {
for (let i = 0; i < glints.length; i++) {
const g = glints[i], x = g[0], y = g[1];
const per = (2100 + (i * 977) % 2900) * slow, ph = (((t + i * 1531) % per) + per) % per;
if (ph >= 160 || x < 1 || x >= W - 1 || y < 1 || y >= H - 1) continue;
const k = y * W + x, c = g[2] === 2 ? g[3] : '#fff4c8';
d[k] = c;
if (ph < 80) for (const j of [k - 1, k + 1, k - W, k + W]) d[j] = home_mole_mx(d[j] || base[j], c, 0.5);
}
};
const home_mole_dust = (d, base, W, H, dust, t, LX, LY) => {
const M = home_mole_M;
for (const [a, b, sp, ph] of dust) {
const x = M.round(LX - 34 + a * 46 + 4 * M.sin(t / 2300 * sp + ph)), y = M.round(LY - 30 + ((b * 70 + t / 260 * sp) % 70));
if (x < 0 || x >= W || y < 0 || y >= H) continue;
const k = M.max(0, 1 - M.hypot(x - LX, y - LY) / 40);
if (k < 0.15) continue;
const i = y * W + x;
d[i] = home_mole_mx(d[i] || base[i], '#ffd8a0', 0.2 + 0.4 * k);
}
};
const home_mole_drips = (d, base, W, H, src, pool, t, per, phase) => {
const M = home_mole_M, [dx, dy] = src, [pcx, pcy, prx, pry] = pool, yb = pcy - 1, fall = M.max(160, M.sqrt(yb - dy) * 46);
const u = (((t + phase) % per) + per) % per;
if (u < fall) {
const f = u / fall, y = M.round(dy + (yb - dy) * f * f);
for (const [yy, k] of [[y, 0.75], [y - 1, 0.35]]) if (yy > dy && yy < H) { const i = yy * W + dx; d[i] = home_mole_mx(d[i] || base[i], '#c8f0fa', k); }
} else if (u < fall + 1000) {
const a = (u - fall) / 1000, r = 1 + a * prx * 0.55, ry = M.max(1, r * pry / prx * 1.1);
for (let s = 0; s < 32; s++) {
const ang = s / 32 * M.PI * 2, xx = M.round(dx + M.cos(ang) * r), yy = M.round(yb + M.sin(ang) * ry);
const pd = M.hypot((xx + 0.5 - pcx) / prx, (yy + 0.5 - pcy) / pry);
if (pd > 0.84 || yy < 0 || yy >= H) continue;
const i = yy * W + xx;
d[i] = home_mole_mx(d[i] || base[i], '#9ad8ea', 0.42 * (1 - a));
}
}
};
const home_mole_trickle = (d, base, W, H, t, x, top, bot) => {
const per = 13000, fall = 700, u = ((t % per) + per) % per, c0 = t - u, spawns = [];
for (let s = 6000; s < 7600; s += 50) spawns.push(s);
spawns.push(1500, 9800, 10300);
for (const c of [c0, c0 - per]) for (const s of spawns) {
const age = t - (c + s);
if (age < 0 || age > fall) continue;
const f = age / fall, y = home_mole_M.round(top + (bot - top) * f * f), k = s / 50 | 0;
if (y < 0 || y >= H) continue;
const xx = x + (home_mole_hash(k, 0, 401) < 0.3 ? 1 : 0), i = y * W + xx;
d[i] = home_mole_hash(k, 1, 401) < 0.4 ? '#f0c690' : '#a8825a';
if (f > 0.25 && y > top) d[i - W] = home_mole_mx(d[i - W] || base[i - W], '#a8825a', 0.35);
}
};
const home_mole_farLight = (d, base, W, D, t) => {
const M = home_mole_M, { lx, ly, VX, VY, s } = D, F = mole_P.FLAME;
const k = [0, 1, 0, 0, 2, 0, 1, 0][M.floor(t / 150) % 8];
d[ly * W + lx] = k === 2 ? F[2] : F[3];
const per = 27000, u = ((t % per) + per) % per;
if (u > 14000 && u < 20000) {
const a = (u - 14000) / 6000, e = M.sin(M.PI * a);
const x = M.round(VX - 4 * s + 8 * s * a + M.sin(u / 260) * 0.6), y = M.round(VY + 1 + M.sin(u / 180) * 0.5), i = y * W + x;
if (e > 0.15) { d[i] = e > 0.6 ? F[3] : F[2]; if (e > 0.5) for (const j of [i - 1, i + 1]) d[j] = home_mole_mx(d[j] || base[j], F[1], 0.4 * e); }
}
};
const home_mole_bedTex = (k, u, yy, top, bot, tex) => {
const BEDS = home_mole_BEDS, name = BEDS[k][0], alb = BEDS[k][1], vn = home_mole_vn, hash = home_mole_hash, fl = home_mole_fl, ab = home_mole_M.abs, sin = home_mole_M.sin;
const uf = fl(u), yf = fl(yy);
let a = alb;
if (name === 'HUMUS') {
a += 0.08 * (vn(u * 0.3, yy * 0.4, 21) - 0.5);
if (hash(uf, fl(yy / 3), 22) < 0.05) a += 0.14 * tex;
} else if (name === 'CLAY') {
a += 0.08 * (vn(u * 0.15, yy * 0.25, 23) - 0.5) * tex;
if (ab(vn(u * 0.14, yy * 0.4, 24) - 0.5) < 0.022 * tex) a -= 0.22;
} else if (name === 'GRAV') {
a -= 0.18;
const mid = (top + bot) / 2, i0 = fl((u + 1000) / 5);
for (let i = i0 - 1; i <= i0 + 1; i++) {
const pcx = i * 5 - 1000 + 2.5 + (hash(i, 0, 25 + k) - 0.5) * 2, pcy = mid + (hash(i, 1, 25) - 0.5) * 2;
const rx = 1.4 + hash(i, 2, 25) * 1.3, ry = 1 + hash(i, 3, 25) * 0.7, dx = (u + 0.5 - pcx) / rx, dy = (yy + 0.5 - pcy) / ry;
if (dx * dx + dy * dy <= 1) { a = alb + (0.2 * (dx * 0.5 - dy * 0.8) + hash(i, 4, 25) * 0.1) * tex; break; }
}
} else if (name === 'SAND') {
const lam = fl(yy + 1.2 * sin(u * 0.05) + 0.6 * sin(u * 0.13 + 1)), m = ((lam % 3) + 3) % 3;
a += (m === 0 ? -0.07 : m === 1 ? 0.03 : 0) * tex;
} else if (name === 'SHALE') {
a += (((yf + fl(u * 0.02)) & 1) ? 0.03 : -0.03) * tex;
if (hash(uf, k, 31) < 0.05 && vn(u * 0.1, yy * 0.25, 32) > 0.45) a -= 0.2 * tex;
} else if (name === 'COAL') {
if (hash(uf, yf, 33) < 0.08) a += 0.3 * tex;
} else if (name === 'MARL') {
const part = ab(yy + 0.5 - (top + bot) / 2 - 1.2 * sin(u * 0.07));
if (part < 0.5) a -= 0.2 * tex; else if (part < 1.4 && yy + 0.5 > (top + bot) / 2) a += 0.08 * tex;
if (hash(uf >> 1, yf, 34) < 0.05) a += 0.12 * tex; else if (hash(uf, yf, 35) < 0.05) a -= 0.1 * tex;
} else {
const n1 = vn(u * 0.08, yy * 0.11, 41 + k), c1 = ab(n1 - 0.5), c2 = ab(vn(u * 0.15, yy * 0.07, 42) - 0.5);
a += 0.16 * (n1 - 0.5);
if (c1 < 0.02 * tex || c2 < 0.014 * tex) a = 0.28;
else if (c1 < 0.045 * tex && n1 > 0.5) a += 0.1;
}
const dt = yy + 0.5 - top, db = bot - yy - 0.5;
if (BEDS[k][2]) { if (dt < 1) a += 0.18 * tex; else if (dt < 2) a += 0.07 * tex; if (db < 1) a -= 0.2 * tex; }
else if (k > 0 && BEDS[k - 1][2] && dt < 2.5) a -= 0.22 * (2.5 - dt) / 2.5;
return a;
};
const home_mole_room = (L, G, R, o) => {
const P = mole_P, M = home_mole_M, W = G.W, H = G.H, TL = G.tl, qi = home_mole_qi, tint = home_mole_tinter(P.COOL, o.hazeC), vn = home_mole_vn, hash = home_mole_hash;
const ab = M.abs, sq = M.sqrt, fl = M.floor, sm = home_mole_sm;
const { vx, vy, NW, CAP, Yf, Z, D, bx0, bx1 } = R;
const BEDS = home_mole_BEDS, nb = BEDS.length, rampsI = BEDS.map(b => home_mole_rampP(P[b[0]])), tracks = o.tracks;
const TIMB = home_mole_rampP(P.TIMB), HUMUS = home_mole_rampP(P.HUMUS), FLOOR = home_mole_rampP(P.FLOOR), IRON = home_mole_rampP(P.IRON), RUST = home_mole_rampP(P.RUST);
const RW = W + 4, RH = H + 4, RG = new Float32Array(((RW >> 1) + 2) * ((RH >> 1) + 2)), GW = (RW >> 1) + 2;
for (let j = 0; j < (RH >> 1) + 2; j++) for (let i = 0; i < GW; i++) RG[j * GW + i] = vn((i * 2 - 2) * 0.07, (j * 2 - 2) * 0.09, 3);
const RL = new Float32Array(RW * RH);
for (let y = 0; y < RH; y++) { const j = y >> 1, fy = (y & 1) * 0.5; for (let x = 0; x < RW; x++) { const i = x >> 1, fx = (x & 1) * 0.5, k = j * GW + i; RL[y * RW + x] = (RG[k] * (1 - fx) + RG[k + 1] * fx) * (1 - fy) + (RG[k + GW] * (1 - fx) + RG[k + GW + 1] * fx) * fy; } }
const zfA = new Float32Array(H + 1);
for (let y = 0; y <= H; y++) zfA[y] = y + 0.5 > vy ? (Yf - vy) / (y + 0.5 - vy) : 99;
const sl = new Int8Array(H);
for (let y = 0; y < H; y++) { const d0 = D * (zfA[y] - 1), d1 = y + 1 <= H ? D * (zfA[y + 1] - 1) : d0 - 1; if (d0 - d1 < 7 && fl(d0 / 12) !== fl(d1 / 12)) sl[y] = 1; }
const SP = 8, PR = 3.3, hz0 = o.haze0 == null ? 0.04 : o.haze0, hz1 = o.haze1 == null ? 0.14 : o.haze1;
const sx0 = o.skipX || 0, sy0 = o.skipY || 0;
const cZ = new Float32Array(W), cU = new Float32Array(W), cT = new Float32Array(W), cB = new Float32Array(W), cBd = new Float32Array(W * nb);
for (let x = 0; x < W; x++) {
const xc = x + 0.5, sd = xc < bx0 ? -1 : xc > bx1 ? 1 : 0;
let z, u;
if (sd < 0) { z = M.max(1, (vx - NW) / (vx - xc)); u = -40 - D * (z - 1); }
else if (sd > 0) { z = M.max(1, (W - NW - vx) / (xc - vx)); u = W + 40 + D * (z - 1); }
else { z = Z; u = vx + (xc - vx) * Z; }
cZ[x] = z; cU[x] = u; cT[x] = vy + (CAP - vy) / z; cB[x] = vy + (Yf - vy) / z;
const B = home_mole_bands(u, o); for (let k = 0; k < nb; k++) cBd[x * nb + k] = B[k];
}
const calmA = o.calm, half = W / 2, syX = o.skipXY || 0;
for (let y = sy0; y < H; y++) for (let x = 0; x < W; x++) {
if (y < syX && (x < sx0 || x >= W - sx0)) continue;
{
const xc = x + 0.5, z = cZ[x], u = cU[x], yT = cT[x], yB = cB[x], bo = x * nb, calmX = calmA[x], tex = 1 - 0.6 * calmX;
const lxr = x < half ? o.lx0 : o.lx1, lyr = x < half ? o.ly0 : o.ly1;
const yc = y + 0.5, li = y * W + x, lk = TL.lamp[li], ck = TL.cool[li], dk = TL.cand[li], lit = 0.36 + 0.95 * lk + 0.3 * ck + 0.5 * dk;
let n, zz;
if (yc < yT) {                                                        // the roof
const zc = (CAP - vy) / (yc - vy), d = D * (zc - 1), X = vx + (xc - vx) * zc;
const ph = ((d % SP) + SP) % SP - SP / 2, pole = fl(d / SP), dim = 1 - 0.3 * M.min(1, (zc - 1) / (Z - 1));
if (ab(ph) < PR) {
const s = ph / PR;
let v = s < -0.62 ? 0.78 : s < 0.25 ? 0.54 - 0.1 * s : 0.3 - 0.1 * s;
v += (hash(fl(X / 7), pole, 181) - 0.5) * 0.12 + (hash(fl(X / 2), pole, 185) < 0.1 ? -0.08 : 0);
if (hash(fl(X / 9), pole, 182) < 0.06) v -= 0.18;                                   // a split, a knot
n = TIMB[qi(TIMB, v * lit * dim * 1.1, x, y, 0.2)];
} else n = HUMUS[qi(HUMUS, (0.16 + 0.12 * hash(fl(X / 3), pole, 183)) * lit * dim, x, y, 0.2)];
zz = zc;
} else if (yc > yB) {                                                 // the floor
const zf = zfA[y], d = D * (zf - 1), X = vx + (xc - vx) * zf;
let a = 0.46 + 0.14 * (vn(X * 0.12, d * 0.05, 101) - 0.5) + (hash(fl(X / 2), fl(d / 4), 104) - 0.5) * 0.06, rmp = FLOOR;
if (hash(fl(X / 3), fl(d / 6), 102) < 0.05) a += 0.14;
for (let t = 0; t < tracks.length; t++) {
const tr = tracks[t];
if (zf < tr[2] || zf > tr[3]) continue;
const dx = ab(X - tr[0]), hg = tr[1], rw = M.max(1.1, zf * 0.55);
if (ab(dx - hg) < rw) { rmp = IRON; a = 0.62 + (dx < hg ? 0.08 : -0.1); break; }
if (ab(dx - hg - rw * 1.6) < rw * 0.7) { rmp = RUST; a = 0.3; break; }
if (dx < hg + 6 && sl[y]) { rmp = TIMB; a = 0.42 + (y & 1 ? 0 : 0.05); break; }
}
if (yc < yB + 1.6) a -= 0.16;                                        // the wall's foot
a *= 1 - 0.34 * sm((1 - zf) / 0.16);                                // nearer than the near set: darker
zz = zf;
n = rmp[qi(rmp, a * lit, x, y, 0.35)];
} else {                                                              // a wall
const Y = vy + (yc - vy) * z;
let k = 0; while (k < nb - 1 && Y >= cBd[bo + k]) k++;
let a = home_mole_bedTex(k, u, Y, k ? cBd[bo + k - 1] : -99, cBd[bo + k], tex), rmp = rampsI[k];
if (Y < CAP + 8) { const f = (Y - CAP) / 8; rmp = TIMB; a = 0.26 + 0.38 * f - (f > 0.86 ? 0.22 : 0) + (vn(u * 0.08, 0.5, 184) - 0.5) * 0.14; }
else if (Y < CAP + 11) a -= 0.18 * (CAP + 11 - Y) / 3;
if (Y > Yf - 3) a -= 0.2 * (Y - Yf + 3) / 3;
const ri = (y + 2) * RW + x + 2, gx = RL[ri + 1] - RL[ri - 1], gy = RL[ri + RW] - RL[ri - RW];
const dlx = lxr - x, dly = lyr - y, dl = sq(dlx * dlx + dly * dly) || 1, rel = (gx * dlx + gy * dly) / dl * 2.2 * tex;
zz = z;
n = rmp[qi(rmp, a * lit + rel * (lk + ck * 0.8 + 0.12) * 0.5, x, y, 0.35)];
}
const wl = lk + 0.5 * dk, dz = (zz - 1) / (Z - 1);
L.d[li] = tint(n, wl * 0.2, ck * 0.32, hz0 + hz1 * (dz < 0 ? 0 : dz > 1 ? 1 : dz) + 0.06 * calmX, (mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16);
}
}
for (const x of [fl(bx0), fl(bx1)]) for (let y = fl(R.by0); y <= R.by1; y++) { const i = y * W + x; L.d[i] = home_mole_mx(L.d[i], '#05040a', 0.35); }
};
const home_mole_tubEnd = (L, G, R, Xc, z0, glints) => {
const P = mole_P, M = home_mole_M, col = home_mole_col, { vx, vy, Yf, D } = R;
const z1 = z0 + 34 / D, hw = 19, Yt = Yf - 27, Yb = Yf - 8, tp = 3;
const PX = (X, z) => vx + (X - vx) / z, PY = (Y, z) => vy + (Y - vy) / z;
const T = Layer(G.W, G.H);
const fillQ = (pts, fn) => { const [x0, y0, x1, y1] = mole_bbox(pts); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (mole_pip(pts, x + 0.5, y + 0.5)) { const c = fn(x, y); if (c) T.p(x, y, c); } };
const wheel = (cx, cy, ry, rx, lit) => {
for (let y = M.floor(cy - ry); y <= cy + ry; y++) for (let x = M.floor(cx - rx); x <= cx + rx; x++) {
const e = ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2;
if (e > 1) continue;
const rim = e > 0.5, v = rim ? (y + 0.5 < cy ? 0.56 * lit : 0.3) : e < 0.12 ? 0.5 * lit : 0.14;
T.p(x, y, col(G, P.IRON, v, x, y, 0.2));
}
};
for (const Xw of [Xc - hw + tp + 3, Xc + hw - tp - 3]) wheel(PX(Xw, z0 + 4 / D), PY(Yf - 4.5, z0 + 4 / D), 4.5 / z0, 1.4, Xw > Xc ? 1 : 0.8);
for (const zw of [z0 + 7 / D, z1 - 7 / D]) { const ry = 4.6 / zw; wheel(PX(Xc - hw + tp - 0.5, zw), PY(Yf - 4.6, zw), ry, M.max(1.6, ry * 0.5), 0.9); }
const side = [[PX(Xc - hw, z0), PY(Yt, z0)], [PX(Xc - hw, z1), PY(Yt, z1)], [PX(Xc - hw + tp, z1), PY(Yb, z1)], [PX(Xc - hw + tp, z0), PY(Yb, z0)]];
fillQ(side, (x, y) => {
const z = (Xc - hw + 1.5 - vx) / (x + 0.5 - vx), Y = vy + (y + 0.5 - vy) * z, f = (z - z0) / (z1 - z0);
let v = 0.3 - f * 0.08 - (Y - Yt) * 0.004;
if (M.abs(Y - (Yt + 2.5)) < 1 || M.abs(Y - (Yb - 2.5)) < 1) v += 0.1;
if (f > 0.9) v -= 0.08;
return home_mole_vn(x * 0.4, y * 0.4, 191) > 0.6 ? col(G, P.RUST, v + 0.1, x, y, 0.3) : col(G, P.IRON, v, x, y, 0.3);
});
const lx0 = PX(Xc - hw, z0), lx1 = PX(Xc + hw, z0), bxa = PX(Xc - hw, z1), yf0 = PY(Yt, z0), yb0 = PY(Yt, z1);
for (let x = M.floor(bxa); x <= M.ceil(lx1); x++) {
const f = (x + 0.5 - lx0) / (lx1 - lx0), ff = M.max(0, M.min(1, (x + 0.5 - bxa) / (lx1 - bxa)));
const hump = (4.5 / z0) * M.sin(M.PI * ff) + 1.5 * home_mole_vn(x * 0.3, 0, 192);
const yTop = M.round(M.min(yb0, yf0) - hump), yEdge = x + 0.5 < lx0 ? yf0 - (yf0 - yb0) * (lx0 - x - 0.5) / M.max(1, lx0 - bxa) : yf0;
for (let y = yTop; y < yEdge; y++) {
const lump = home_mole_vn(x * 0.55, y * 0.55, 113), up = home_mole_vn((x + 1) * 0.55, (y - 1) * 0.55, 113);
let c = col(G, lump > 0.5 ? P.ROCK : P.GRAV, 0.56 + (lump - up) * 1.6 + (lump > 0.6 ? 0.1 : 0) + (y === yTop ? 0.12 : 0), x, y);
if (home_mole_hash(x, y, 114) < 0.08) { c = col(G, P.GOLD, 0.8, x, y, 0.2); if (home_mole_hash(x, y, 115) < 0.5) glints.push([x, y, 1]); }
T.p(x, y, c);
}
}
if (lx1 - lx0 > 26) mole_tile(T, G, M.round(lx0 + (lx1 - lx0) * 0.55), M.round(yf0) - 6, 'Q', 0.1);
const front = [[lx0, yf0], [lx1, yf0], [PX(Xc + hw - tp, z0), PY(Yb, z0)], [PX(Xc - hw + tp, z0), PY(Yb, z0)]];
fillQ(front, (x, y) => {
const X = vx + (x + 0.5 - vx) * z0, Y = vy + (y + 0.5 - vy) * z0, f = (X - (Xc - hw)) / (2 * hw);
let v = 0.42 + f * 0.2 - (Y - Yt) * 0.006;
if (f > 0.95) v = 0.62; if (f < 0.04) v = 0.24;
const band = M.abs(Y - (Yt + 2.5)) < 1 || M.abs(Y - (Yb - 2.5)) < 1;
if (band) v += 0.12;
if (band && M.floor(X) % 6 === 2) return col(G, P.IRON, 0.74, x, y);
return home_mole_vn(x * 0.35, y * 0.35, 111) > 0.62 ? col(G, P.RUST, v + 0.08, x, y) : col(G, P.IRON, v * 0.9, x, y);
});
for (let x = M.floor(lx0) - 1; x <= M.ceil(lx1); x++) T.p(x, M.round(yf0) - 1, col(G, P.IRON, 0.56 + (x - lx0) * 0.006, x, yf0 - 1));
{ const x = M.round(PX(Xc, z0)) - 2, y = M.round(PY(Yb - 3, z0)); T.rect(x, y, 4, 2, col(G, P.IRON, 0.5, x, y)); }
home_mole_outline(T, 0.7, P.OUT);
L.put(T);
};
function home_mole_menu(W, H) {
const P = mole_P, M = home_mole_M, narrow = W < 200;
const NW = narrow ? 8 : 12, CAP = narrow ? 7 : 10, vx = W / 2, D = 250;
const SWW = M.max(26, M.min(90, M.round(W * 0.18))), bx0 = NW + SWW, bx1 = W - bx0, Z = (vx - NW) / (vx - bx0);
const by1 = H - M.max(12, M.min(34, M.round(H * 0.12)));
const DW = M.max(28, M.min(56, M.round(H * 0.2))), DH = M.round(DW * 1.25);
const vy = by1 - M.round(DH * 0.6), Yf = vy + (by1 - vy) * Z, by0 = vy + (CAP - vy) / Z;
const R = { vx, vy, NW, CAP, Yf, Z, D, bx0, bx1, by0, by1 };
const PJ = (sd, u, Y) => { const z = 1 + u / D; return [sd < 0 ? vx + (NW - vx) / z : vx + (W - NW - vx) / z, vy + (Y - vy) / z]; };
const yTop = (x, z) => vy + (CAP - vy) / z, yBot = z => vy + (Yf - vy) / z;
const zAt = x => x < vx ? M.max(1, (vx - NW) / (vx - x - 0.5)) : M.max(1, (W - NW - vx) / (x + 0.5 - vx));
const Zm = M.min(1.35, 1 + (Z - 1) * 0.6);                               // the middle set of timbers
const GU = narrow ? 14 : 26, [GX, GY] = PJ(-1, GU, vy - (vy - CAP) * 0.42).map(M.round);
const GR = M.max(9, M.min(24, M.round(W * 0.1), M.round(H * 0.12)));
const LX = W - NW - 5, LY = M.round(CAP + (Yf - CAP) * 0.5);
const mx0 = M.round(vx + (NW - vx) / Zm), mw = M.max(4, M.round(NW * 0.8 / Zm)), mx1 = M.round(vx + (W - NW - vx) / Zm) - mw;
const my0 = M.round(vy + (CAP - vy) / Zm), my1 = M.round(yBot(Zm));
const CDX = mx0 + mw + 1, CDY = M.round(my0 + (my1 - my0) * 0.3);
const ambX = new Float32Array(W), ambY = new Float32Array(H), calm = new Float32Array(W);
for (let x = 0; x < W; x++) { calm[x] = home_mole_sm(1 - M.abs(x + 0.5 - vx) / (vx - bx0 * 0.7)); ambX[x] = 0.34 - 0.14 * calm[x]; }
for (let y = 0; y < H; y++) ambY[y] = -0.04 * home_mole_sm((CAP + 40 - y) / 40);
const G = home_mole_light(W, H, {
lamps: [[LX + 0.5, LY + 0.5, 1, M.min(80, 30 + H * 0.18)]],
cools: [[GX + 4, GY, 1.05, 22 + H * 0.035]],
cands: [[CDX + 0.5, CDY + 0.5, 0.9]],
ambX, ambY,
});
Object.assign(G, { LX, LY, CX: GX, CY: GY, FY: by1 });
const L = Layer(W, H), glints = [];
const XS = W - NW - 30, HGS = 13, ZT = 1.04;                              // the spur by the right wall, and the tub on it
const DX0 = M.round(vx - DW / 2), s = DW / 46;
const wo = {
top: CAP - 2, f: M.max(0.8, M.min(1.5, (Yf - CAP) / 165)),
fold: u => 5 * M.sin(u * 0.013 + 1) + 3 * M.sin(u * 0.031 + 2) + (u > W ? 6 : 0) * M.sin((u - W) * 0.04),
calm, hazeC: '#2a2427', lx0: GX, ly0: GY, lx1: LX, ly1: LY, skipX: NW - 2, skipY: CAP - 2, skipXY: M.min(H, M.round(Yf) + 1),
tracks: [[vx, 12 * s * Z, 0.5, Z + 0.02], [XS, HGS, 0.5, 1.5]],
};
home_mole_room(L, G, R, wo);
const vein = (sd, pts, seed) => mole_vein(L, G, pts.map(([u, Y]) => PJ(sd, u, Y)), glints, seed);
vein(-1, [[2, vy - 108], [26, vy - 96], [60, vy - 104], [110, vy - 86], [160, vy - 92]], 3);
vein(-1, [[4, vy + 26], [40, vy + 18], [90, vy + 30], [150, vy + 12]], 19);
vein(1, [[2, vy - 30], [30, vy - 44], [70, vy - 38], [120, vy - 58], [170, vy - 50]], 11);
vein(1, [[4, vy - 128], [50, vy - 116], [100, vy - 132]], 27);
if (H > 140) { const [ax, ay] = PJ(-1, 34, vy - (vy - CAP) * 0.7); if (ay > CAP + 30) mole_ammonite(L, G, M.round(ax), M.round(ay), M.min(8, M.round(W * 0.035))); }
for (const [sd, u, Y, pw] of [[-1, 70, vy - 70, 1], [1, 30, vy - 90, 3], [-1, 120, vy + 4, 5], [1, 90, vy + 10, 0]]) {
const [x, y] = PJ(sd, u, Y).map(M.round);
if (x > NW + 2 && x < W - NW - 3 && y > CAP + 6) mole_wallGem(L, G, x, y, pw, glints);
}
{
const rx = M.round(GR * 0.72), ry = M.round(GR * 0.62);
for (let y = GY - ry - 3; y <= GY + ry + 3; y++) for (let x = GX - rx - 3; x <= GX + rx + 3; x++) {
const d = M.hypot((x + 0.5 - GX) / rx, (y + 0.5 - GY) / ry) + (home_mole_vn(x * 0.3, y * 0.3, 201) - 0.5) * 0.24;
if (d > 1.08 || x < 0) continue;
L.d[y * W + x] = d > 0.88 ? home_mole_q(P.ROCK, y > GY ? 0.66 : 0.12, x, y, 0.4) : home_mole_q(P.QTZ, 0.04 + 0.3 * (1 - d) * (1 - d), x, y, 0.6);
}
for (let y = GY - 46; y <= GY + 48; y++) for (let x = M.max(0, GX - 50); x <= GX + 60; x++) {
const c = L.g(x, y); if (!c) continue;
const d = M.hypot(x + 0.5 - GX, (y + 0.5 - GY) * 1.15);
if (d < rx + 2 || d > rx + 26) continue;
const k = d < rx + 8 ? 0.1 : d < rx + 15 ? 0.06 : (mole_B4[((y & 3) << 2) | (x & 3)] < 5 ? 0.05 : 0);
if (k) L.d[y * W + x] = home_mole_mx(c, '#7ccbe0', k);
}
const sc = GR / 24, hs = M.max(0.75, sc);
const back = [[-4, -2, 0.5, -1, 11, 2.2], [4, -3, 0.9, -0.5, 12, 2.4], [2, 3, 1, 0.1, 10, 2]];
const roof = [[-8, -9, 0.3, 1, 8, 2], [-1, -11, 0.6, 0.9, 11, 2.4], [7, -9, 0.9, 0.7, 8, 2], [-13, -6, 0.1, 1, 6, 1.6]];
const lip = [[-12, 6, -0.45, -1, 15, 2.6], [5, 5, 0.85, -0.75, 24, 3.4], [-4, 7, 0.2, -1, 22, 3.4], [12, 6, 1, -0.25, 16, 2.8],
[1, 9, 0.6, -0.9, 14, 2.6], [-9, 9, -0.2, -0.95, 12, 2.2], [15, 9, 1, 0.25, 9, 1.8], [-15, 9, -0.8, -0.4, 7, 1.6], [8, 11, 0.9, -0.35, 8, 1.8]];
for (const [bx, by, dx, dy, len, hw] of back) home_mole_prism(L, G, GX + bx * sc, GY + by * sc, dx, dy, len * sc, hw * hs, { dim: 0.6, noGem: 1 });
for (const [bx, by, dx, dy, len, hw] of roof) home_mole_prism(L, G, GX + bx * sc, GY + by * sc, dx, dy, len * sc, hw * hs, { dim: 0.85 });
for (const [bx, by, dx, dy, len, hw] of lip) {
const [tx, ty] = home_mole_prism(L, G, GX + bx * sc, GY + by * sc, dx, dy, len * sc, hw * hs);
if (len > 13) glints.push([M.round(tx), M.round(ty) + 1, 2, '#e8fdff']);
}
for (const [bx, by, dx, dy, len] of [[-rx - 2, 3, -0.5, -1, 5], [rx + 1, -3, 0.8, -1, 6], [rx, ry + 2, 1, -0.3, 5], [-rx + 5, ry + 2, 0.2, -1, 4], [rx + 7, 5, 1, -0.6, 4]])
if (GX + bx > NW + 1) home_mole_prism(L, G, GX + bx, GY + by, dx, dy, len, 1.3);
const sx = GX + M.round(2 * sc), y1 = M.floor(yBot(zAt(sx)));
for (let y = GY + ry; y < y1; y++) {
const wob = M.round(home_mole_vn(y * 0.05, 0, 204) * 2 - 1), x = sx + wob;
if (x < NW || x > W - NW - 4) continue;
for (let i = -1; i <= 2; i++) { const j = y * W + x + i; if (L.d[j]) L.d[j] = home_mole_mx(L.d[j], '#04060c', i < 0 || i === 2 ? 0.14 : 0.3); }
const sh = home_mole_vn(y * 0.12, 0.5, 206), j = y * W + x;                // the film of water catching the pocket's light
if (sh > 0.45 && L.d[j]) L.d[j] = home_mole_mx(L.d[j], '#8ccce0', 0.1 + 0.2 * (sh - 0.45) * (1 - (y - GY) / (y1 - GY + 1)));
}
G.drip = [sx, GY + ry + 1];
const pz = zAt(sx), pry = M.max(2, M.round(5 / pz)), pcy = M.round(yBot(pz)) + pry + 1, prx = M.max(10, M.round(GR * 1.1)), pcx = sx + M.round(prx * 0.45);
G.pool = [pcx, pcy, prx, pry];
for (let y = pcy - pry; y <= pcy + pry; y++) for (let x = pcx - prx; x <= pcx + prx; x++) {
if (x < 0 || x >= W || y >= H || y < yBot(zAt(x)) + 1) continue;
const d = M.hypot((x + 0.5 - pcx) / prx, (y + 0.5 - pcy) / pry) + (home_mole_hash(x, y, 211) - 0.5) * 0.1;
if (d > 1) continue;
const wy = M.round(yBot(zAt(x))) - 1, my = M.max(0, M.round(wy - (y - (pcy - pry) + 0.5) * (wy - GY + ry * 0.6) / (2 * pry + 1))), src = L.d[my * W + x] || '#0a0c10';
let c = home_mole_mx(home_mole_mx(src, '#05080e', 0.48), '#1c4a60', 0.14);
if (d > 0.84) c = y < pcy ? home_mole_col(G, P.FLOOR, 0.14, x, y) : home_mole_col(G, P.FLOOR, 0.62, x, y);
else if ((y + (x >> 2)) % 3 === 0 && home_mole_hash(x >> 1, y, 212) < 0.25) c = home_mole_mx(c, '#8ccce0', 0.16);
L.d[y * W + x] = c;
}
}
const D0 = home_mole_drift(L, G, DX0, DX0 + DW, by1 - DH, by1 + 2, vy);
home_mole_post(L, G, mx0, my0, my1, mw, 7); home_mole_post(L, G, mx1, my0, my1, mw, 9);
home_mole_cap(L, G, mx0 - 1, mx1 + mw, my0 - 1, M.max(4, M.round(CAP * 0.8 / Zm)));
{ const bl = M.round(22 / Zm), bt = M.max(3, M.round(5 / Zm));
for (const [xp, dir] of [[mx0 + mw, 1], [mx1 - 1, -1]]) {
for (let s2 = 0; s2 <= bl; s2++) for (let j = 0; j < bt; j++) { const x = xp + dir * s2, y = my0 + 4 + bl - s2 - j; L.p(x, y, home_mole_col(G, P.TIMB, j === 0 ? 0.56 : 0.34 - j * 0.03, x, y, 0.3)); }
}
}
{
const rr = rnd(77 + W);
for (let i = 0; i < 26; i++) {
const sd = i & 1 ? 1 : -1, near = rr() < 0.6, e = near ? 0.06 + rr() * 0.5 : 0.4 + rr() * 0.5;     // how far in from the wall, as a share of the side
const z = 1 + e * (Z - 1) * 1.2, x = M.round(sd < 0 ? vx + (NW + 4 - vx) / z : vx + (W - NW - 5 - vx) / z);
const y = M.round(yTop(x, z) - 1 - rr() * 3), len = M.round((near ? 12 + rr() * 26 : 4 + rr() * 9) / z);
if (x < NW + 2 || x > W - NW - 3) continue;
mole_root(L, G, x, y, len, M.floor(rr() * 999), 1.35 / z);
}
}
const PR = Layer(W, H);
if (W >= 240) home_mole_tools(PR, G, NW + 26, M.round(yBot(zAt(NW + 26))) - 1);
if (W >= 300) { const xs = mx0 + mw + 3, yb = M.round(yBot(zAt(xs + 10))) + 3; mole_sack(PR, G, xs, yb, 11, 12, 1); mole_sack(PR, G, xs + 9, yb + 2, 13, 15, 2); }
const KX = W - NW - 30;
if (W >= 150) home_mole_kibble(PR, G, KX, CAP, M.round(CAP + (LY - CAP) * 0.5));
home_mole_outline(PR, 0.7, P.OUT);
L.put(PR);
if (W >= 150) home_mole_tubEnd(L, G, R, XS, ZT, glints);
mole_lampBody(L, G);
mole_spider(L, G, CDX, CDY, 1);
const PB = M.min(H, M.round(Yf) + 2);
home_mole_nearPost(L, G, 0, NW, PB, 1);
home_mole_nearPost(L, G, W - NW, NW, PB, -1);
home_mole_nearCap(L, G, W, CAP, NW);
const bl = M.min(34, M.round(W * 0.08), M.round(H * 0.13)), bt = narrow ? 5 : 7;
home_mole_brace(L, G, NW - 1, CAP + bl + bt, NW - 1 + bl + bt, CAP - 1, bt);
home_mole_brace(L, G, W - NW, CAP + bl + bt, W - NW - bl - bt, CAP - 1, bt);
const base = L.d;
const glow = [0, 1, 2].map(fl => home_mole_glowS(base, W, H, LX + 0.5, LY + 0.5, 3, 16 + fl * 1.5, 0.12 + fl * 0.03, '#ffb050'));
for (let k = 0; k < glow[1].idx.length; k++) base[glow[1].idx[k]] = glow[1].col[k];   // calm mode: lit at the middle breath
const dust = [];
{ const r = rnd(5150); for (let i = 0; i < 14; i++) dust.push([r(), r(), 0.6 + r() * 0.8, r() * 6.28]); }
const fx = t => {
const out = Layer(W, H), d = out.d, fk = M.floor(t / 110), fl = [0, 1, 0, 2, 1, 0, 0, 1, 2][fk % 9];
const g = glow[fl]; for (let k = 0; k < g.idx.length; k++) d[g.idx[k]] = g.col[k];
home_mole_twinkle(d, base, W, H, glints, t);
mole_flame(d, W, G, fk);
mole_candles(d, W, G, t);
home_mole_dust(d, base, W, H, dust, t, LX, LY);
home_mole_drips(d, base, W, H, G.drip, G.pool, t, 2700, 0);
home_mole_drips(d, base, W, H, [G.drip[0] + 1, G.drip[1]], G.pool, t, 4100, 1700);
home_mole_trickle(d, base, W, H, t, KX - 14, CAP + 2, M.round(yBot(1.05)));
home_mole_farLight(d, base, W, D0, t);
return out;
};
return { base: L, fx };
}
const home_mole_stal = (L, G, x0, y0, len, w, k, dir, tint, haze) => {
const P = mole_P, M = home_mole_M, R = home_mole_rampP(P.ROCKC), W = G.W, H = G.H;
for (let j = 0; j < len; j++) {
const t = j / len, hw = w * M.pow(1 - t, 0.85) + 0.35, y = y0 + dir * j, cx = x0 + M.sin(j * 0.21 + x0) * 0.6 * t;
if (y < 0 || y >= H) continue;
for (let x = M.floor(cx - hw); x <= M.ceil(cx + hw - 1); x++) {
if (x < 0 || x >= W) continue;
const f = (x + 0.5 - cx) / hw, li = y * W + x, ck = G.tl.cool[li], lk = G.tl.lamp[li];
const side = ck > lk ? (x < G.CX ? -1 : 1) : (x < G.LX ? -1 : 1);       // which side faces the light
let v = (0.34 + 0.22 * (-f * side) - 0.12 * f * f + ((j + (x0 & 3)) % 5 === 0 ? -0.05 : 0)) * k;
if (-f * side > 0.6) v += 0.12 * k;
const lit = 0.3 + 0.95 * lk + 0.75 * ck + 0.5 * G.tl.cand[li];
L.d[li] = tint(R[home_mole_qi(R, v * lit, x, y, 0.35)], lk * 0.2, ck * 0.4 * (-f * side > 0.3 ? 1.4 : 1), haze, (mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16);
}
}
};
const home_mole_druse = (L, G, x0, y0, span, ang, n, maxLen, seed, glints, o = {}) => {
const M = home_mole_M, r = rnd(seed), list = [];
for (let i = 0; i < n; i++) {
const t = r(), len = maxLen * (0.22 + 0.78 * r() * r()), a = ang + (r() - 0.5) * 1.1 + (t - 0.5) * 0.5;
list.push([x0 + (r() - 0.5) * 3, y0 + (t - 0.5) * span, M.cos(a), M.sin(a), len, M.max(1.2, len * 0.14 + 0.6)]);
}
list.sort((p, q) => q[4] - p[4]);
list.forEach(([bx, by, dx, dy, len, hw], i) => {
const [tx, ty] = home_mole_prism(L, G, bx, by, dx, dy, len, hw, { lit: o.lit, dim: (o.dim || 1) * (i < 2 ? 0.92 : 1) });
if (len > maxLen * 0.6 && glints) glints.push([M.round(tx), M.round(ty) + (dy < 0 ? 1 : -1), 2, '#e8fdff']);
});
};
const home_mole_FE = { id: 0, e: 0 };
const home_mole_facet = (x, y, cs, seed) => {
const fl = home_mole_fl, hash = home_mole_hash, gx = fl(x / cs), gy = fl(y / cs);
let d1 = 1e9, d2 = 1e9, id = 0;
for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
const a = gx + i, b = gy + j, cx = (a + 0.15 + 0.7 * hash(a, b, seed)) * cs, cy = (b + 0.15 + 0.7 * hash(a, b, seed + 1)) * cs * 1.0;
const dd = (x - cx) * (x - cx) + (y - cy) * (y - cy);
if (dd < d1) { d2 = d1; d1 = dd; id = a * 7919 + b; } else if (dd < d2) d2 = dd;
}
home_mole_FE.id = id; home_mole_FE.e = home_mole_M.sqrt(d2) - home_mole_M.sqrt(d1);
return home_mole_FE;
};
function home_mole_game(W, H) {
const P = mole_P, M = home_mole_M, narrow = W < 200, vn = home_mole_vn, hash = home_mole_hash, fl = M.floor;
const RT = M.max(7, M.min(18, M.round(H * 0.055)));                         // the roof's mean underside
const PY0 = H - M.max(6, M.min(22, M.round(H * 0.08)));                     // the pool's surface
const MW = M.max(12, M.min(50, M.round(W * 0.1)));                          // the near rock masses' width
const xL = y => MW + 9 * (vn(y * 0.022, 0.5, 601) - 0.5) * 2 + 4 * M.sin(y * 0.05 + 1) + 6 * home_mole_sm((y - PY0 + 40) / 40);
const xR = y => W - MW - 9 * (vn(y * 0.022, 0.5, 602) - 0.5) * 2 - 4 * M.sin(y * 0.045 + 2) - 6 * home_mole_sm((y - PY0 + 40) / 40);
const roof = x => RT + 3 * vn(x * 0.05, 0.5, 603) + 2 * M.sin(x * 0.13) - 3 * home_mole_sm(1 - M.abs(x + 0.5 - W / 2) / (W * 0.3));
const sc = M.max(0.5, M.min(1.15, W / 420, H / 230));
const seam = [0.2, 0.36, 0.55, 0.78].map((f, i) => { const y = M.round(RT + (PY0 - RT) * f); return [M.round(xL(y)) + 1, y, [0.55, 1, 0.7, 0.85][i]]; });
const [GXg, GYg] = seam[1];
const DWg = M.max(26, M.min(48, M.round(H * 0.17))), DHg = M.round(DWg * 1.15), DXg = M.round(W - MW - DWg - (narrow ? 2 : 8)), DBg = PY0 - M.max(3, M.round(H * 0.02));
const LXg = DXg - 3, LYg = DBg - M.round(DHg * 0.62);
const ambX = new Float32Array(W), ambY = new Float32Array(H), calm = new Float32Array(W);
for (let x = 0; x < W; x++) { calm[x] = home_mole_sm(1 - M.abs(x + 0.5 - W / 2) / (W / 2 - MW * 0.8)); ambX[x] = 0.28 - 0.14 * calm[x]; }
const G = home_mole_light(W, H, {
lamps: [[LXg + 0.5, LYg + 0.5, 0.5, 34]],
cools: seam.map(([x, y, k]) => [x + 8, y, k * 0.8, 18 + H * 0.025]).concat([[xR(RT + (PY0 - RT) * 0.22) - 6, RT + (PY0 - RT) * 0.22, 0.4, 14 + H * 0.02]]),
cands: [], ambX, ambY,
});
Object.assign(G, { LX: LXg, LY: LYg, CX: GXg, CY: GYg, FY: PY0 });
const L = Layer(W, H), glints = [], d = L.d, TL = G.tl;
const tint = home_mole_tinter('#4a9ab8', '#1c202c', 0.16, 0.36, 0.56);
const dth = (x, y) => (mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
{
const BEDS = home_mole_BEDS, nb = BEDS.length, rampsP = BEDS.map(b => home_mole_rampP(P[b[0]]));
const o = { top: -60, f: 1.25, fold: u => 8 * M.sin(u * 0.011 + 2) + 4 * M.sin(u * 0.029) };
const cBd = new Float32Array(W * nb);
for (let x = 0; x < W; x++) { const B = home_mole_bands(x + 700, o); for (let k = 0; k < nb; k++) cBd[x * nb + k] = B[k]; }
for (let y = 0; y < PY0; y++) for (let x = 0; x < W; x++) {
const li = y * W + x, bo = x * nb, Y = y + 0.5, tex = 1 - 0.8 * calm[x];
let k = 0; while (k < nb - 1 && Y >= cBd[bo + k]) k++;
const a = home_mole_bedTex(k, x + 700, Y, k ? cBd[bo + k - 1] : -99, cBd[bo + k], tex * 0.6);
const lk = TL.lamp[li], ck = TL.cool[li], lit = 0.36 + 0.95 * lk + 0.55 * ck + 0.5 * TL.cand[li], R = rampsP[k];
d[li] = tint(R[home_mole_qi(R, a * lit * 0.8, x, y, 0.3)], lk * 0.2, ck * 0.4, 0.26 + 0.14 * calm[x] + 0.2 * home_mole_sm((RT + 70 - y) / 70), dth(x, y));
}
}
for (const [pts, sd] of [[[[MW + 14, RT + 44], [MW + 44, RT + 34], [MW + 84, RT + 48]], 5], [[[W - MW - 96, RT + 60], [W - MW - 60, RT + 46], [W - MW - 20, RT + 54]], 13], [[[MW + 34, PY0 - 34], [MW + 74, PY0 - 46], [MW + 112, PY0 - 38]], 21]])
if (pts[0][1] > RT + 4 && pts[0][1] < PY0 - 4 && pts[2][0] < W - MW && pts[0][0] > MW && (sd !== 13 || W >= 240)) mole_vein(L, G, pts, glints, sd);
{
const R = home_mole_rampP(P.ROCK);
for (let x = 0; x < W; x++) { const ry = roof(x); for (let y = 0; y < M.min(H, ry); y++) { const li = y * W + x, ck = TL.cool[li]; const fe = home_mole_facet(x, y * 1.6, 9, 611); const v = (0.22 + 0.1 * hash(fe.id, 0, 612) + (fe.e < 1 ? -0.07 : 0) + (y > ry - 1.5 ? 0.12 + ck * 0.5 : 0)) * (0.36 + 0.95 * TL.lamp[li] + 0.6 * ck); d[li] = tint(R[home_mole_qi(R, v, x, y, 0.4)], TL.lamp[li] * 0.2, ck * 0.4, 0.16 + 0.1 * calm[x], dth(x, y)); } }
const r = rnd(611 + W);
for (let i = 0; i < W / 7; i++) { const x = M.round(MW + r() * (W - 2 * MW)), e = M.abs(x - W / 2) / (W / 2); home_mole_stal(L, G, x, M.round(roof(x)) - 1, M.round(3 + r() * (5 + 18 * e)), 0.9 + r() * (1 + 1.4 * e), 0.62, 1, tint, 0.32 + 0.14 * (1 - e)); }
}
let D0 = null;
if (W >= 150) {
D0 = home_mole_drift(L, G, DXg, DXg + DWg, DBg - DHg, DBg, DBg - DHg * 0.45);
for (const sd of [-1, 1]) { const x0 = D0.VX + sd * M.round(12 * DWg / 46); for (let y = DBg; y < PY0; y++) { const x = x0 + sd * (y - DBg); d[y * W + x] = home_mole_col(G, P.IRON, 0.5, x, y, 0.3); } }
for (let x = DXg - 2; x < DXg + DWg + 2; x++) for (let y = DBg + 1; y < PY0; y++) d[y * W + x] = home_mole_col(G, P.FLOOR, 0.34 + (y === DBg + 1 ? 0.12 : 0) - 0.05 * (y - DBg), x, y, 0.3);
}
{
const R = home_mole_rampP(P.ROCKC), sq = M.sqrt;
for (let y = 0; y < H; y++) {
const el = xL(y), er = xR(y);
for (let x = 0; x < W; x++) {
const inL = x + 0.5 < el, inR = x + 0.5 > er;
let inD = false;
if (D0 && !inR && x >= DXg - 7 && x < DXg + DWg + 7 && y < DBg - DHg - 6 + 10 * M.max(0, (x - (DXg + DWg)) / 7) && y > DBg - DHg - 22 - 6 * vn(x * 0.2, 0, 640)) inD = true;   // the rock over the drift's cap
if (D0 && !inR && x >= DXg + DWg - 1 && y >= DBg - DHg - 10) inD = true;
if (!inL && !inR && !inD) continue;
if (y >= PY0) continue;
const e = inL ? el - x - 0.5 : inR ? x + 0.5 - er : 3, li = y * W + x, ck = TL.cool[li], lk = TL.lamp[li];
const fe = home_mole_facet(x, y * 0.62, 15, inL ? 621 : 622), hid = fe.id, h1 = hash(hid, 1, 623) * 2 - 1, h2 = hash(hid, 2, 623) * 2 - 1;
const nx = h1 * 0.75, ny = h2 * 0.6, nz = 1, nl = sq(nx * nx + ny * ny + 1);
const lx = (inL ? GXg + 14 : LXg) - x, ly = (inL ? GYg : LYg) - y, ll = sq(lx * lx + ly * ly + 400);
const dot = (nx * lx + ny * ly + nz * 20) / (nl * ll);
let v = 0.2 + 0.34 * M.max(0, dot) + 0.08 * (hash(hid, 3, 623) - 0.5);
if (fe.e < 0.7 && hash(hid, 4, 623) < 0.45) v *= 0.6; else if (fe.e < 1.2 && dot > 0.45) v += 0.06;
v += (vn(x * 0.3, y * 0.18, 624) - 0.5) * 0.06;
if (e < 1) v += 0.26; else if (e < 2.2) v += 0.1;
const lit = 0.4 + 0.95 * lk + 0.9 * ck * (e < 3 ? 1.3 : 0.7);
d[li] = tint(R[home_mole_qi(R, v * lit, x, y, 0.4)], lk * 0.2, ck * (e < 2.2 ? 0.55 : 0.3), 0.04, dth(x, y));
}
}
}
{ const r = rnd(621 + H); for (let i = 0; i < 9; i++) for (const sd of [-1, 1]) {
const x = sd < 0 ? M.round(MW * 0.85 + r() * MW * 1.5) : M.round(W - MW * 0.85 - r() * MW * 1.5);
if (D0 && x > DXg - 10 && x < DXg + DWg + 10 && i > 3) continue;
home_mole_stal(L, G, x, M.round(roof(x)) - 2, M.round(5 + r() * r() * M.min(40, H * 0.17)), 1.4 + r() * 2.4, 0.95, 1, tint, 0.04);
} }
if (W >= 150) mole_lampBody(L, G);
{
seam.forEach(([sx, sy, k], i) => {
if (H < 150 && (i === 0 || i === 2)) return;
const rx = M.round((4 + 6 * k) * sc), ry = M.round((6 + 12 * k) * sc);
for (let y = sy - ry; y <= sy + ry; y++) for (let x = sx - rx; x <= sx + 2; x++) {
if (x < 0 || y < 0 || y >= H || x >= W) continue;
const e = ((x + 0.5 - sx) / rx) ** 2 + ((y + 0.5 - sy) / ry) ** 2 + (vn(x * 0.4, y * 0.3, 650 + i) - 0.5) * 0.4;
if (e < 1 && d[y * W + x]) d[y * W + x] = home_mole_mx(d[y * W + x], '#05070c', e < 0.6 ? 0.7 : 0.4);
}
home_mole_druse(L, G, sx - 1, sy, ry * 1.4, -0.25 + (i - 1.5) * 0.18, M.round(5 + 9 * k), (10 + 22 * k) * sc, 660 + i * 7, glints, { lit: 1, dim: 0.9 });
});
{ const y = M.round(RT + (PY0 - RT) * 0.22), x = M.round(xR(y)); home_mole_druse(L, G, x + 1, y, 12 * sc, M.PI + 0.3, 6, 13 * sc, 700, glints, { lit: -1, dim: 0.8 }); }
for (const [x0, len] of [[MW + 16, 7], [MW + 24, 5], [W - MW - 34, 6]]) { const x = M.round(x0); if (x > 0 && x < W && !(D0 && x > DXg - 8)) home_mole_prism(L, G, x, M.round(roof(x)) - 1, 0.15, 1, len * M.max(0.7, sc), 1.4, { dim: 0.7, noGem: 1 }); }
}
for (let y = M.max(0, PY0 - 10); y < PY0; y++) { const k = (y - PY0 + 10) / 10; for (let x = 0; x < W; x++) { if ((mole_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 > k * 0.9 + 0.1) continue; const li = y * W + x; d[li] = home_mole_mx(d[li], '#22323e', 0.1 + 0.08 * TL.cool[li]); } }
{
for (let y = PY0; y < H; y++) for (let x = 0; x < W; x++) {
const li = y * W + x, dy = y - PY0, sy = PY0 - 1 - dy * 2, sx = x + M.round(M.sin(y * 0.9 + x * 0.05) * 0.6);
const src = d[M.max(0, sy) * W + M.max(0, M.min(W - 1, sx))] || '#000000';
let c = home_mole_mx(home_mole_mx(src, '#03040a', 0.56), '#1c3a50', 0.1);
if (dy === 0) c = home_mole_mx(c, '#8ccce0', M.min(0.36, 0.05 + TL.cool[li] * 0.5));
d[li] = c;
}
const r = rnd(641 + W);
for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) {
const x = sd < 0 ? M.round(r() * MW * 1.7) : M.round(W - r() * MW * 1.7);
home_mole_stal(L, G, x, PY0, M.round(4 + r() * M.min(18, H * 0.07)), 1.6 + r() * 2.2, 0.85, -1, tint, 0.04);
}
}
const base = d;
const glow = [0, 1, 2].map(fl => home_mole_glowS(base, W, H, LXg + 0.5, LYg + 0.5, 3, 11 + fl, 0.08 + fl * 0.02, '#ffb050'));
if (W >= 150) for (let k = 0; k < glow[1].idx.length; k++) base[glow[1].idx[k]] = glow[1].col[k];
const drips = [[M.round(xL(RT + 10)) + 5, 0, 4300], [M.round(xR(RT + 10)) - 7, 2100, 5900], [seam[1][0] + M.round(16 * sc), 900, 7300]].map(([x, ph, per]) => {
let y = M.round(roof(x)) + 2; while (y < PY0 - 6 && base[(y + 1) * W + x] !== base[(y + 1) * W + x + 40 - 80 * (x > W / 2)]) y++;
return [x, M.min(y, M.round(roof(x)) + 30), ph, per];
});
const fx = t => {
const out = Layer(W, H), o = out.d;
if (W >= 150) {
const fk = M.floor(t / 160), f2 = [0, 1, 0, 0, 1, 0, 2, 0, 1][fk % 9], g = glow[f2];
for (let k = 0; k < g.idx.length; k++) o[g.idx[k]] = g.col[k];
const F = P.FLAME; o[LYg * W + LXg] = F[3]; o[(LYg + 1) * W + LXg] = F[2]; if (f2 !== 2) o[(LYg - 1) * W + LXg] = F[1];
}
home_mole_twinkle(o, base, W, H, glints, t, 2.6);
for (const [x, y0, ph, per] of drips) {
const u = (((t + ph) % per) + per) % per, fall = M.max(200, M.sqrt(PY0 - y0) * 52);
if (u < 500) { const i = y0 * W + x; o[i] = home_mole_mx(base[i], '#9ad8ea', 0.2 + 0.35 * u / 500); }
else if (u < 500 + fall) {
const f = (u - 500) / fall, y = M.round(y0 + (PY0 - 1 - y0) * f * f);
for (const [yy, k] of [[y, 0.55], [y - 1, 0.22]]) if (yy > y0 && yy < PY0) { const i = yy * W + x; o[i] = home_mole_mx(base[i], '#c8f0fa', k); }
} else if (u < 500 + fall + 1400) {
const a = (u - 500 - fall) / 1400, r = 1 + a * 9, ry = M.max(0.6, r * 0.22);
for (let s = 0; s < 36; s++) {
const ang = s / 36 * M.PI * 2, xx = M.round(x + M.cos(ang) * r), yy = M.round(PY0 + 1 + M.sin(ang) * ry);
if (yy < PY0 || yy >= H || xx < 0 || xx >= W) continue;
const i = yy * W + xx; o[i] = home_mole_mx(base[i], '#8ccce0', 0.28 * (1 - a));
}
}
}
return out;
};
return { base: L, fx };
}
return { scene: scene_mole, door: typeof door_mole === 'function' ? door_mole : null, kit: typeof kit_mole === 'function' ? kit_mole : null, times: typeof mole_TIMES === 'object' ? mole_TIMES : null, home: typeof home_mole === 'function' ? home_mole : null };
},
