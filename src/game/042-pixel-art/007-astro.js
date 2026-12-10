astro: () => {
const astro_R = {
void: ['#020308', '#04060d', '#070914', '#0a0d1b', '#0e1223', '#13182c', '#191f36', '#202741'],
neb: ['#0a0d1b', '#100f24', '#17132c', '#1f1835', '#281d3d', '#322345', '#3d2a4c', '#493252'],
hull: ['#05060a', '#08090e', '#0c0e13', '#101318', '#14181e', '#191e25', '#1f252d', '#262d36', '#2e3640', '#37404b', '#414b56', '#4d5863', '#5b6670', '#6b767f'],
steel: ['#07070a', '#0c0c10', '#121217', '#18191f', '#202128', '#292a32', '#33343c', '#3e3f48', '#4a4c55', '#585a63', '#686a72', '#7a7c83', '#8f9196', '#a7a9ad', '#c4c5c8'],
suit: ['#13080c', '#1c0c0f', '#261011', '#311512', '#3d1a14', '#4a2016', '#582719', '#672f1c', '#763820', '#844225', '#924d2b', '#9f5932', '#ac673b', '#b97747'],
web: ['#08080a', '#0d0d10', '#131317', '#1a1a1f', '#222228', '#2b2b31', '#35353b', '#414147'],
skin: ['#140b0e', '#1d1014', '#28161a', '#351d20', '#432527', '#522e2e', '#623834', '#72433c', '#824f45', '#915c4f', '#a06a5b', '#ae7a69', '#bb8b79', '#c89d8c'],
hair: ['#0d0d11', '#141419', '#1c1c22', '#25252c', '#303037', '#3c3c43', '#494950', '#57575e', '#66666c', '#77777c', '#89898d', '#9d9da0', '#b2b2b4'],
plW: ['#0b0810', '#120c16', '#1a111b', '#241720', '#301e25', '#3e262b', '#4e3131', '#5f3d37', '#71493e', '#845748', '#986854', '#ab7b63', '#bd9076', '#cda78c', '#dcbda2'],
plC: ['#0b0810', '#110d19', '#181222', '#20172c', '#2a1d36', '#352441', '#412c4c', '#4e3657', '#5c4163', '#6b4e70', '#7b5d7e', '#8c6e8d', '#9e819e', '#b096ae', '#c2abbe'],
ring: ['#0e0e14', '#16161d', '#202029', '#2b2b35', '#383843', '#464652', '#565662', '#676773', '#797985', '#8c8b96', '#a09fa8', '#b5b3ba', '#cac7cb'],
holo: ['#06161b', '#0a2129', '#0e2d37', '#133b47', '#194b59', '#205d6c', '#287180', '#328695', '#3e9caa', '#4fb2be', '#67c8d2', '#8adbe2', '#b5ecf0', '#e0fafb'],
gem: ['#071a26', '#0b2638', '#10344b', '#16445f', '#1d5674', '#256a89', '#2e7f9e', '#3a95b2', '#49abc4', '#5ec0d4', '#7ad2e2', '#a0e2ee', '#ccf2f8', '#f0fdff'],
crate: ['#08090a', '#0d0f0e', '#131613', '#191d18', '#20251e', '#282e25', '#31382c', '#3b4334', '#464e3c', '#525a45', '#5f674f', '#6d755a'],
bone: ['#121113', '#1b191b', '#252224', '#312d2e', '#3e3939', '#4c4645', '#5b5452', '#6a6360', '#7a726e', '#8a827c', '#9a928b', '#aba39a', '#bcb4aa'],
hazard: ['#140f0a', '#1e170e', '#2a2012', '#382a16', '#47361b', '#584320', '#6a5126', '#7c602d'],
warn: ['#1a0a0d', '#2c0e13', '#45121a', '#651823', '#8a202e', '#b02a3a', '#d23a4a', '#ee5a68', '#ff8a94', '#ffc2c6'],
};
const astro_C = {
ink: '#07080c', lamp: '#dce9ef', rim: '#d99a80', rimHi: '#efc0a4', cyan: '#6fe3ff', cyanHi: '#d4fbff',
eye: '#0a0709', catch: '#e8f2f6', white: '#8d7d78', scar: '#c49686',
tile: '#e2d6b8', tile2: '#a89878', tileInk: '#231c2c',
pow: ['#6fe3ff', '#f06bff', '#ff7a2a', '#ff6b7d', '#c48bff', '#9cff6b'],
};
const astro_cache = new Map();
function astro_memo(key, fn) {
let v = astro_cache.get(key);
if (!v) { if (astro_cache.size > 600) astro_cache.clear(); v = fn(); astro_cache.set(key, v); }
return v;
}
function astro_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
const I = Int32Array.from(idx);
return { idx: I, col, w: L.w, xs: Int16Array.from(I, i => i % L.w), ys: Int16Array.from(I, i => Math.floor(i / L.w)) };
}
function astro_paint(dst, part, dx = 0, dy = 0) {
if (part.idx && (dx || dy)) {
const { xs, ys, col } = part, w = dst.w, h = dst.h;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x >= 0 && y >= 0 && x < w && y < h) dst.d[y * w + x] = col[k]; }
} else if (part.idx) { const { idx, col } = part; for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; }
else for (let i = 0; i < part.d.length; i++) if (part.d[i]) dst.d[i] = part.d[i];
}
const astro_mod = (a, m) => ((a % m) + m) % m;
const astro_ease = s => s <= 0 ? 0 : s >= 1 ? 1 : s * s * (3 - 2 * s);
const astro_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const astro_q = ((B4, M) => function (ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return ramp[M.max(0, M.min(n, M.round(f)))];
})(astro_B4, Math);
const astro_hash = ((imul) => (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; })(Math.imul);
function astro_map(L, x0, y0, rows, pal) {
rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.' || ch === ' ') continue; const c = pal[ch]; if (!c) continue; L.p(x0 + i, y0 + j, typeof c === 'function' ? c(x0 + i, y0 + j) : c); } });
}
function astro_fillMask(L, M, fn) { for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) if (M.d[y * M.w + x]) { const c = fn(x, y, M.d[y * M.w + x]); if (c) L.p(x, y, c); } }
function astro_tube(L, A, B, w0, w1, fn) {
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
function astro_box(x, y, x0, y0, x1, y1) { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 8); }
function astro_calm(x, y, W) {
if (y >= 48) return 1;
return 1 - Math.max(astro_box(x, y, 8, 8, 96, 40), astro_box(x, y, W - 102, 10, W - 8, 36));
}
function astro_geom(W, H) {
const cx = Math.round(W / 2) + Math.max(0, Math.round((300 - W) * 0.15));
const wx0 = cx - 86, wx1 = cx + 118, wy0 = 16, wy1 = 86;
return {
cx, wx0, wx1, wy0, wy1, FR: 6, CH: 8, // the viewport's glass, its frame's width, the corners' chamfer
PX: cx + 62, PY: 64, PR: 28, // the planet
LX: cx - 44, LY: -6, // the strip light in the ceiling
HX: cx - 64, // the holo emitter on the console
BX: wx1 + 13, BY: 50, // the warning beacon
};
}
function astro_inGlass(G, x, y, grow = 0) {
const x0 = G.wx0 - grow, x1 = G.wx1 + grow, y0 = G.wy0 - grow, y1 = G.wy1 + grow, c = G.CH + grow * 0.6;
if (x < x0 || x >= x1 || y < y0 || y >= y1) return false;
const l = x - x0, r = x1 - 1 - x, t = y - y0, b = y1 - 1 - y;
return l + t >= c && r + t >= c && l + b >= c && r + b >= c;
}
function astro_glassMask(W, H, G) {
return astro_memo(`glass|${W}|${H}`, () => {
const m = new Uint8Array(W * H);
for (let y = G.wy0; y < G.wy1; y++) for (let x = Math.max(0, G.wx0); x < Math.min(W, G.wx1); x++) if (astro_inGlass(G, x, y)) m[y * W + x] = 1;
return m;
});
}
function astro_lamp(G, x, y, k = 80) { const dx = x + 0.5 - G.LX, dy = (y + 0.5 - G.LY) * 1.15; return Math.exp(-Math.sqrt(dx * dx + dy * dy) / k); }
function astro_lit(G, x, y) { return 0.5 + 0.72 * astro_lamp(G, x, y, 76); }
function astro_time(t) {
const breath = astro_mod(t, 4400) < 2000 ? 1 : 0;
const cyc = 9800, u = astro_mod(t, cyc);
const blink = [1400, 4900, 8600].some(s => u >= s && u < s + 130) ? 1 : 0;
const look = u >= 5900 && u < 7300 ? 1 : 0;
const push = 1700, k = Math.floor(t / push), ph = astro_mod(t, push);
const turn = (k + astro_ease(Math.min(1, ph / 700))) * (2 * Math.PI / 9);
const thumb = ph < 700 ? 1 : 0;
return { breath, blink, look, turn, thumb };
}
function scene_astro(W, H, t, st) {
const G = astro_geom(W, H), T = astro_time(t), b = T.breath, P = astro_pose(T, st, G);
if (st && st.in === 0) astro_warm(W, H, G);
const glass = astro_glassMask(W, H, G);
const bg = astro_memo(`bg|${W}|${H}`, () => astro_bg(W, H, G, glass));
const out = Layer(W, H), od = out.d, bd = bg.d;
for (let i = 0; i < od.length; i++) od[i] = bd[i];
astro_paint(out, astro_planetGeo(W, H, G, glass).ring);
astro_paint(out, astro_planetAt(W, H, G, glass, t));
astro_rocks(out, G, glass, t);
astro_ship(out, G, glass, t);
if (P.ent >= 0) astro_tug(out, G, glass, P.ent);
astro_beacon(out, G, t);
if (P.ent >= 0) astro_hatchOpen(out, G, bd, P.ent);
if (P.man) {
const pt = astro_parts(W, H, G, b, P);
if (P.prof && P.clip) astro_paintIn(out, pt.prof, P.mx, P.my, P.clip);
else if (P.prof) astro_paint(out, pt.prof, P.mx, P.my);
else {
astro_paint(out, pt.body, P.mx, P.my);
if (!P.worn) astro_paint(out, pt.head, P.mx + P.hx, P.my + P.hy);
if (P.crys) astro_crystal(out, G, T, P.crys);
if (P.disp) astro_display(out, G, b, P.disp, P.mx, P.my);
}
}
const fg = astro_memo(`fg|${W}|${H}`, () => astro_sparse(astro_counter(W, H, G)));
astro_paint(out, fg);
if (P.helm) astro_helmetAt(out, G, P.helm.x, P.helm.y, P.helm.turn, P.clip, P.helm.under);
else astro_paint(out, astro_memo(`helm|${W}|${H}`, () => astro_sparse(astro_helmetLayer(W, H, G))), P.hdx, P.hdy);
if (P.mfist) astro_fist(out, G, P.mfist[0], P.mfist[1]);
if (P.glove) astro_glove(out, G, P.glove[0], P.glove[1]);
if (P.palm) astro_palm(out, G, P.palm[0], P.palm[1], P.palm[2]);
if (P.ent >= 0) astro_airFx(out, G, glass, P, bd);
astro_holo(out, G, t);
if (P.ent >= 0) astro_shudder(out, P.ent);
return out;
}
function astro_bg(W, H, G, glass) {
const L = Layer(W, H);
astro_space(L, W, H, G, glass);
astro_moon(L, W, G, glass);
astro_wall(L, W, H, G, glass);
astro_frame(L, W, H, G, glass);
astro_props(L, W, H, G);
astro_cable(L, G);
return L;
}
function astro_space(L, W, H, G, glass) {
const R = astro_R;
for (let y = G.wy0; y < G.wy1; y++) for (let x = 0; x < W; x++) {
if (!glass[y * W + x]) continue;
const calm = astro_calm(x, y, W);
const dpx = x + 0.5 - G.PX, dpy = y + 0.5 - G.PY, dp = Math.sqrt(dpx * dpx + dpy * dpy) - G.PR;
let v = 0.2 + 0.22 * Math.exp(-Math.max(0, dp) / 26);
const nx = x - G.cx, ny = y;
const band = Math.exp(-Math.pow((ny - 34 + nx * 0.28 + 6 * Math.sin(nx * 0.06)) / 13, 2));
const fil = 0.55 + 0.25 * Math.sin(nx * 0.17 + ny * 0.31) + 0.2 * Math.sin(nx * 0.07 - ny * 0.23 + 2);
const neb = band * fil * (nx < 30 ? 1 : Math.max(0, 1 - (nx - 30) / 40)) * calm;
let c = neb > 0.22 ? astro_q(R.neb, Math.min(1, 0.1 + neb * 0.62), x, y, 0.9) : astro_q(R.void, v * calm, x, y, 0.7);
const h = astro_hash(x, y, 3);
if (h > 0.986) {
const s = astro_hash(x, y, 4) * calm, tint = astro_hash(x, y, 5);
const base = tint < 0.2 ? '#c8a888' : tint < 0.4 ? '#98a8d8' : '#b8bcc8';
c = mix(c, base, 0.25 + s * 0.6);
}
L.p(x, y, c);
}
for (const [fx, fy, s] of [[-70, 58, 1], [-30, 24, 0], [-56, 76, 0], [34, 30, 1], [96, 40, 0], [6, 52, 0]]) {
const x = G.cx + fx, y = fy;
if (!glass[y * W + x] || astro_calm(x, y, W) < 0.9) continue;
L.p(x, y, '#eef0f6');
if (s) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (glass[(y + dy) * W + x + dx]) L.p(x + dx, y + dy, '#6c7390');
}
}
function astro_moon(L, W, G, glass) {
const R = astro_R, mx = G.cx - 42, my = 34, r = 4.2;
if (astro_calm(mx, my, W) < 0.95) return;
for (let y = Math.floor(my - r); y <= my + r; y++) for (let x = Math.floor(mx - r); x <= mx + r; x++) {
if (x < 0 || x >= W || !glass[y * W + x]) continue;
const dx = (x + 0.5 - mx) / r, dy = (y + 0.5 - my) / r, d = dx * dx + dy * dy;
if (d > 1) continue;
const nz = Math.sqrt(1 - d), lam = -dx * 0.66 - dy * 0.5 + nz * 0.2;
const c = lam > 0.42 ? (lam > 0.62 ? '#9a96a0' : '#6a6672') : lam > 0.3 ? '#38343f' : '#0d0f1a';
L.p(x, y, c);
}
}
let astro_plKey = '', astro_plVal = null;
const astro_mixCache = new Map();
function astro_mixq(a, b, t) { const k = a + b + t; let v = astro_mixCache.get(k); if (!v) { if (astro_mixCache.size > 4000) astro_mixCache.clear(); v = mix(a, b, t); astro_mixCache.set(k, v); } return v; }
function astro_planetAt(W, H, G, glass, t) {
const step = astro_mod(Math.floor(t / 700), 4000);
const key = `${W}|${H}|${step}`;
if (key !== astro_plKey) { astro_plKey = key; astro_plVal = astro_planetDisc(astro_planetGeo(W, H, G, glass), step * 0.0125); }
return astro_plVal;
}
function astro_planetGeo(W, H, G, glass) {
return astro_memo(`plgeo|${W}|${H}`, () => {
const R = astro_R, { PX, PY, PR } = G;
const sl = Math.hypot(-0.62, -0.52, 0.58), sx = -0.62 / sl, sy = -0.52 / sl, sz = 0.58 / sl;
const tilt = -0.3, ct = Math.cos(tilt), st = Math.sin(tilt), flat = 0.27, r0 = 1.36, r1 = 2.02;
const ringAt = (x, y) => {
const dx = (x + 0.5 - PX) / PR, dy = (y + 0.5 - PY) / PR;
const u = dx * ct + dy * st, v = -dx * st + dy * ct;
return { rr: Math.sqrt(u * u + (v / flat) * (v / flat)), near: v > 0, u, v };
};
const gap = (rr) => rr > 1.74 && rr < 1.81;
const ringCol = (rg, x, y, k) => {
const rr = rg.rr;
if (rr < r0 || rr > r1 || gap(rr)) return null;
const s = (rr - r0) / (r1 - r0);
let v = 0.58 + 0.14 * Math.sin(s * 21) + 0.07 * Math.sin(s * 53) - (s > 0.84 ? 0.18 : 0) - (s < 0.07 ? 0.16 : 0);
if (!rg.near && rg.u > -0.45 && rg.u < 1.65) v *= 0.32;
return astro_q(R.ring, v * k * 0.86, x, y, 0.6);
};
const ring = Layer(W, H), dIdx = [], dLat = [], dLon = [], dLi = [], dHaze = [], dK = [], dX = [], dY = [];
const x0 = Math.max(0, Math.floor(PX - PR * r1 - 2)), x1 = Math.min(W, Math.ceil(PX + PR * r1 + 2));
for (let y = G.wy0; y < G.wy1; y++) for (let x = x0; x < x1; x++) {
if (!glass[y * W + x]) continue;
const nx = (x + 0.5 - PX) / PR, ny = (y + 0.5 - PY) / PR, r2 = nx * nx + ny * ny;
const rg = ringAt(x, y), calm = astro_calm(x, y, W);
if (r2 <= 1) {
if (rg.near) { const c = ringCol(rg, x, y, 1.0); if (c) { ring.p(x, y, c); continue; } }
const nz = Math.sqrt(1 - r2), lam = nx * sx + ny * sy + nz * sz;
let li = Math.pow(Math.max(0, lam), 0.75) * (0.55 + 0.45 * Math.pow(nz, 0.35));
const sh = ringAt(x - 1, y + 3);
if (sh.near && sh.rr > r0 && sh.rr < r1 && !gap(sh.rr)) li *= 0.32;
dIdx.push(y * W + x); dX.push(x); dY.push(y);
dLat.push(Math.asin(Math.max(-1, Math.min(1, ny)))); dLon.push(Math.atan2(nx, nz));
dLi.push(li * (0.86 + 0.14 * calm)); dK.push(0);
dHaze.push(r2 > 0.84 && lam > 0.15 ? Math.round(Math.min(0.5, (r2 - 0.84) * 3.4 * lam) * 20) / 20 : 0);
} else {
const c = ringCol(rg, x, y, 0.95 * (0.8 + 0.2 * calm));
if (c) ring.p(x, y, c);
}
}
return { ring: astro_sparse(ring), idx: Int32Array.from(dIdx), xs: Int16Array.from(dX), ys: Int16Array.from(dY), lat: Float32Array.from(dLat), lon: Float32Array.from(dLon), li: Float32Array.from(dLi), haze: Float32Array.from(dHaze) };
});
}
function astro_planetDisc(P, ph) {
const R = astro_R, n = P.idx.length, col = new Array(n), sin = Math.sin;
for (let k = 0; k < n; k++) {
const lat = P.lat[k], lon = P.lon[k] + ph, x = P.xs[k], y = P.ys[k];
const w = lat * 4.4 + 0.15 * sin(lon * 3 + lat * 7) + 0.07 * sin(lon * 7 - lat * 11 + 1.3);
let alb = 0.78 + 0.13 * sin(w * 3.1) + 0.06 * sin(w * 9.3);
const cool = sin(w * 1.7 + 0.8) > 0.35;
const sdx = astro_mod(lon - 1.9 + Math.PI, 2 * Math.PI) - Math.PI, sdy = lat - 0.42;
const sd = (sdx * sdx) / 0.09 + (sdy * sdy) / 0.008;
if (sd < 1) alb += sd < 0.35 ? 0.14 : -0.12;
let c = astro_q(cool ? R.plC : R.plW, 0.05 + alb * P.li[k] * 0.8, x, y, 0.8);
if (P.haze[k]) c = astro_mixq(c, '#e6c8b4', P.haze[k]);
col[k] = c;
}
return { idx: P.idx, col };
}
function astro_rocks(L, G, glass, t) {
const R = astro_R, W = L.w, span = G.wx1 - G.wx0 + 40;
const rocks = [[3.2, 61, 0, 2400], [2.2, 44, 0.31, 1700], [1.4, 70, 0.62, 1400], [4.4, 52, 0.83, 3100], [1.6, 30, 0.47, 1300]];
rocks.forEach(([r, y0, off, per], k) => {
const s = astro_mod(t / (per * 30) + off, 1);
const x0 = G.wx1 + 20 - s * span, yc = y0 + Math.sin(s * 6 + k) * 1.5;
const rr = rnd(k * 31 + 7), bumps = [rr(), rr(), rr(), rr(), rr()];
for (let y = Math.floor(yc - r - 1); y <= yc + r + 1; y++) for (let x = Math.floor(x0 - r - 1); x <= x0 + r + 1; x++) {
if (x < 0 || x >= W || y < 0 || !glass[y * W + x]) continue;
const dx = x + 0.5 - x0, dy = y + 0.5 - yc, a = Math.atan2(dy, dx);
const rad = r * (0.82 + 0.18 * bumps[Math.floor(((a + Math.PI) / (2 * Math.PI)) * 5) % 5]);
const d = Math.sqrt(dx * dx + dy * dy);
if (d > rad) continue;
const lit = -(dx * 0.7 + dy * 0.7) / rad; // the upper left side
const v = 0.08 + Math.max(0, lit) * 0.42 + (d > rad - 1 && lit > 0.2 ? 0.2 : 0);
L.p(x, y, astro_q(R.ring, v, x, y, 0.5));
}
});
}
function astro_ship(L, G, glass, t) {
const W = L.w, per = 17000, u = astro_mod(t, per), dur = 9000;
if (u > dur) return;
const s = u / dur, x = Math.round(G.wx0 - 4 + s * (G.wx1 - G.wx0 + 8)), y = Math.round(42 - s * 6);
const put = (px, py, c) => { if (px >= 0 && px < W && glass[py * W + px]) L.p(px, py, c); };
put(x, y, '#3a3f4c'); put(x + 1, y, '#4c5262'); put(x + 2, y, '#3a3f4c'); put(x - 1, y, '#262a34');
if (astro_mod(u, 900) < 160) put(x + 3, y, '#f4f6ff');
if (astro_mod(u + 450, 900) < 160) put(x - 2, y, '#ff6a6a');
}
function astro_wall(L, W, H, G, glass) {
const R = astro_R, cx = G.cx;
const lamp = (x, y) => astro_lamp(G, x, y, 84);
const ribs = [];
for (let k = 0; k < 8; k++) { ribs.push(G.wx0 - G.FR - 40 - k * 78); ribs.push(G.wx1 + G.FR + 40 + k * 78); }
const ribAt = (x) => { for (const r of ribs) if (x >= r - 6 && x < r + 7) return x - r; return -99; };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if (glass[y * W + x]) continue;
const calm = astro_calm(x, y, W), lm = lamp(x, y);
let v, ramp = R.hull;
if (y < 9) {
v = (0.2 + lm * 0.3) * (0.6 + lm);
if (y >= 4 && y <= 6) v = (y === 4 ? 0.58 : y === 5 ? 0.4 : 0.2) * (0.5 + lm); // a pipe
if (y === 7) v = 0.08;
if (y === 8) v = (0.46 + (astro_hash(x >> 3, 1, 2) < 0.2 ? 0.1 : 0)) * (0.5 + lm); // a second pipe, under it
if (y >= 4 && y <= 8 && astro_mod(x - cx, 37) < 2) v = y === 4 ? 0.7 : 0.3; // clamps
} else {
const rb = ribAt(x);
if (rb >= 0) {
v = rb < 2 ? 0.66 : rb < 6 ? 0.46 : 0.14;
if (rb === 3 && astro_mod(y, 11) === 3) v = 0.76;
if (rb === 4 && astro_mod(y, 11) === 4) v = 0.18;
v *= 0.5 + lm * 1.1;
} else if (rb >= -6 && rb <= -2) {
const p = rb + 6; // 0..4
ramp = R.steel;
v = p === 0 ? 0.5 : p === 1 ? 0.3 : p === 2 ? 0.08 : p === 3 ? 0.42 : 0.2;
if (astro_mod(y, 23) === 0) v = 0.62; else if (astro_mod(y, 23) === 1) v = 0.12; // clamps
v *= 0.5 + lm * 1.1;
} else {
const px = astro_mod(x - cx + 12, 41), py = y < 44 ? y - 9 : y < 70 ? y - 44 : y - 70;
v = 0.44 + (astro_hash(Math.floor((x - cx + 12) / 41), y < 44 ? 0 : y < 70 ? 1 : 2, 9) - 0.5) * 0.08 - (y > 70 ? 0.05 : 0);
if (px === 0 || py === 0) v = 0.14; // seams
else if (px === 1 || py === 1) v = 0.58;
else if ((px === 3 || px === 38) && (py === 3 || py === (y < 44 ? 32 : 23))) v = 0.72; // rivets
else if ((px === 4 || px === 39) && (py === 4 || py === (y < 44 ? 33 : 24))) v = 0.2;
if (astro_hash(x, 0, 11) < 0.07 && py > 1 && py < 12) v -= 0.07; // grime streaking down from the seams
v *= 0.5 + lm * 1.15;
}
if (y >= 72 && y <= 75 && (x < G.wx0 - G.FR - 1 || x > G.wx1 + G.FR)) {
ramp = R.hull;
v = y === 72 ? 0.18 : y === 73 ? 0.8 : y === 74 ? 0.5 : 0.12;
v *= 0.5 + lm * 1.1;
if (astro_mod(x - cx, 34) < 2 && y === 75) v = 0.4;
}
if (y === 76 && (x < G.wx0 - G.FR - 1 || x > G.wx1 + G.FR)) v *= 0.5; // its shadow
}
L.p(x, y, astro_q(ramp, Math.max(0, v) * (0.6 + 0.4 * calm), x, y, 0.6));
}
ribs.forEach((r, k) => {
const x = r + 3, y = 30 + (k % 3) * 9;
if (x < 2 || x > W - 3 || astro_calm(x, y, W) < 0.95) return;
const c = k % 4 === 1 ? '#5f9a6a' : '#d0902e';
L.rect(x - 1, y - 1, 3, 3, R.steel[2]).p(x, y, c);
glow(L, x + 0.5, y + 0.5, [[5, c, 0.12]]);
});
for (let x = G.LX - 22; x <= G.LX + 22; x++) {
const end = x === G.LX - 22 || x === G.LX + 22;
L.p(x, 1, R.steel[5]).p(x, 2, end ? R.steel[4] : '#eef6f8').p(x, 3, end ? R.steel[3] : '#b8ccd4');
}
const keep = [];
for (let y = 0; y < 40; y++) for (let x = Math.max(0, G.LX - 36); x <= Math.min(W - 1, G.LX + 36); x++) if (glass[y * W + x]) keep.push(y * W + x, L.d[y * W + x]);
glow(L, G.LX, 4, [[34, '#a8bcc6', 0.1], [20, '#c0d2da', 0.1]]);
for (let k = 0; k < keep.length; k += 2) L.d[keep[k]] = keep[k + 1];
}
function astro_frame(L, W, H, G, glass) {
const R = astro_R, F = G.FR;
const lamp = (x, y) => astro_lamp(G, x, y, 90);
for (let y = Math.max(0, G.wy0 - F); y < Math.min(H, G.wy1 + F); y++) for (let x = Math.max(0, G.wx0 - F); x < Math.min(W, G.wx1 + F); x++) {
if (glass[y * W + x]) continue;
let d = -1;
for (let k = 1; k <= F; k++) if (astro_inGlass(G, x, y, k)) { d = k; break; }
if (d < 0) continue;
const up = y < G.wy0 + G.CH, down = y >= G.wy1 - G.CH, left = x < G.wx0 + G.CH, right = x >= G.wx1 - G.CH;
let v;
if (d === 1) v = 0.06; // the gasket
else if (d === 2) v = (up || left) ? 0.22 : 0.66; // the inner bevel: the bottom and right ones face the light
else if (d === F) v = (up || left) ? 0.7 : 0.16; // the outer bevel
else v = 0.46;
if (down && d > 2 && d < F) v += 0.06; // the sill's top is a little lighter
if (d === 4) {
const along = (up || down) && !(left || right) ? x - G.wx0 : y - G.wy0;
if (astro_mod(along, 14) === 6) v = 0.85;
else if (astro_mod(along, 14) === 7) v = 0.14;
}
const calm = astro_calm(x, y, W);
L.p(x, y, astro_q(R.steel, v * (0.42 + lamp(x, y) * 1.1) * (0.6 + 0.4 * calm), x, y, 0.4));
}
for (let y = G.wy0; y < G.wy1; y++) for (let x = G.wx0; x < G.wx1; x++) {
if (!glass[y * W + x]) continue;
const s = (x - G.wx0) - (y - G.wy0) * 1.6;
if ((s > 18 && s < 21) || (s > 25 && s < 26)) { const c = L.g(x, y); L.p(x, y, mix(c, '#5a6a78', astro_calm(x, y, W) * 0.14)); }
}
}
function astro_cable(L, G) {
const R = astro_R, xa = G.cx - 46, xb = G.cx + 36, ya = 9, sag = 7;
const lamp = (x, y) => astro_lamp(G, x, y, 84);
for (let x = xa; x <= xb; x++) {
const s = (x - xa) / (xb - xa), y = Math.round(ya + sag * 4 * s * (1 - s));
const v = 0.5 * (0.5 + lamp(x, y) * 1.1);
L.p(x, y, astro_q(R.web, Math.min(1, v * 1.3), x, y)).p(x, y + 1, astro_q(R.web, v * 0.5, x, y));
}
for (const x of [xa, xb]) L.rect(x - 1, ya - 1, 3, 3, R.steel[6]).p(x - 1, ya - 1, R.steel[9]);
}
function astro_props(L, W, H, G) {
const lamp = (x, y) => astro_lamp(G, x, y, 84);
const xl = G.wx0 - G.FR, xr = G.wx1 + G.FR;
astro_case(L, G, xl - 64, 70, 52, 26, lamp, 1);
astro_case(L, G, xl - 54, 53, 36, 17, lamp, 2);
astro_cylinders(L, G, xl - 104, 46, lamp);
astro_hatch(L, G, xl - 176, lamp);
astro_case(L, G, xl - 250, 70, 46, 26, lamp, 3);
astro_locker(L, G, xr + 4, lamp);
astro_spareSuit(L, G, xr + 72, lamp);
astro_case(L, G, xr + 102, 68, 48, 28, lamp, 4);
astro_case(L, G, xr + 110, 52, 32, 16, lamp, 5);
astro_cylinders(L, G, xr + 166, 46, lamp);
}
function astro_case(L, G, x0, y0, w, h, lamp, seed) {
const R = astro_R, W = L.w;
if (x0 + w < 0 || x0 >= W) return;
const rr = rnd(seed * 13);
const top = 3, strapX = x0 + Math.round(w * (0.28 + rr() * 0.1)), stY = y0 + top + Math.round(h * 0.38);
for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
const i = x - x0, j = y - y0, lm = 0.45 + lamp(x, y) * 1.1;
let v, ramp = R.crate;
if (j < top) v = j === 0 ? 0.62 : 0.52; // the lid's top
else {
v = 0.38 - (j - top) * 0.004;
if (j === top) v = 0.18; // under the lid's lip
if (i < 3 || i >= w - 3) { ramp = R.steel; v = i === 0 ? 0.5 : i === w - 1 ? 0.12 : 0.36; } // corner caps
if (j === Math.floor(h / 2) + 2) v = 0.22; // a rib
if (j === Math.floor(h / 2) + 3) v = 0.48;
}
if (i === 0 && j < top) v = 0.7;
if (x >= strapX && x < strapX + 3) { ramp = R.web; v = x === strapX ? 0.7 : 0.45; }
if (j >= stY - y0 && j < stY - y0 + 2 && i > 6 && i < w - 8 && x < strapX - 2 && astro_mod(i, 4) < 2) { ramp = R.crate; v = 0.78; }
if (j > top && astro_hash(x, y, seed) < 0.02) v += 0.12;
L.p(x, y, astro_q(ramp, v * lm, x, y, 0.4));
}
const lx = x0 + w - 12, ly = y0 + top + 1;
L.rect(lx, ly, 4, 3, astro_q(R.steel, 0.55 * (0.45 + lamp(lx, ly)), lx, ly)).rect(lx, ly + 2, 4, 1, R.steel[2]);
for (let j = 0; j < 5; j++) for (let i = 0; i < 5 - j; i++) {
const x = x0 + 3 + i, y = y0 + h - 1 - j;
L.p(x, y, astro_mod(i + j, 3) === 0 ? R.hazard[2] : astro_q(R.hazard, 0.6 * (0.45 + lamp(x, y)), x, y));
}
}
function astro_cylinders(L, G, x0, y0, lamp) {
const R = astro_R, W = L.w;
if (x0 + 40 < 0 || x0 >= W) return;
for (let k = 0; k < 3; k++) {
const bx = x0 + k * 11, bw = 9;
for (let y = y0 + 4; y < 96; y++) for (let x = bx; x < bx + bw; x++) {
const nx = (x + 0.5 - bx - bw / 2) / (bw / 2), lm = 0.4 + lamp(x, y) * 1.1;
let v = 0.2 + 0.5 * Math.max(0, 1 - Math.abs(nx + 0.35) * 1.2);
let ramp = k === 1 ? R.hazard : R.hull;
if (y > y0 + 12 && y < y0 + 15) { ramp = R.web; v *= 0.8; }
if (y > 78 && y < 81) { ramp = R.web; v *= 0.8; }
L.p(x, y, astro_q(ramp, v * lm, x, y, 0.5));
}
for (let x = bx + 1; x < bx + bw - 1; x++) L.p(x, y0 + 3, astro_q(R.hull, 0.4 * (0.4 + lamp(x, y0))));
L.rect(bx + 3, y0, 3, 3, astro_q(R.steel, 0.5 * (0.4 + lamp(bx, y0)))).p(bx + 3, y0, R.steel[9]);
}
}
function astro_hatch(L, G, x0, lamp) {
const R = astro_R, W = L.w, w = 40, y0 = 24;
if (x0 + w < 0 || x0 >= W) return;
const cxh = x0 + w / 2;
for (let y = y0; y < 96; y++) for (let x = x0; x < x0 + w; x++) {
const i = x - x0, j = y - y0, lm = 0.42 + lamp(x, y) * 1.1;
const ax = (x + 0.5 - cxh) / (w / 2), ay = (y0 + w / 2 - y - 0.5) / (w / 2);
if (j < w / 2 && ax * ax + ay * ay > 1) continue;
const inner = (Math.abs(ax) < 0.78 && (j >= w / 2 || ax * ax + ay * ay < 0.62)) && y < 93;
let v = inner ? 0.34 : 0.5;
if (!inner && (ax < -0.75 || (j < w / 2 && ay > 0.5 && ax < 0))) v = 0.62;
if (!inner && ax > 0.86) v = 0.2;
if (inner && Math.abs(ax) > 0.7) v = ax < 0 ? 0.16 : 0.48;
let ramp = R.steel;
if (y >= 86 && y < 93 && inner) { ramp = R.hazard; v = astro_mod(x + y, 6) < 3 ? 0.62 : 0.14; }
L.p(x, y, astro_q(ramp, v * lm, x, y, 0.4));
}
const wy = 58;
L.ell(cxh, wy, 7, 7, astro_q(R.steel, 0.56 * (0.42 + lamp(cxh, wy))));
L.ell(cxh, wy, 5, 5, astro_q(R.steel, 0.24 * (0.42 + lamp(cxh, wy))));
L.line(cxh - 5, wy, cxh + 4, wy, astro_q(R.steel, 0.5 * (0.42 + lamp(cxh, wy)))).line(cxh, wy - 5, cxh, wy + 4, astro_q(R.steel, 0.5 * (0.42 + lamp(cxh, wy))));
L.ell(cxh, wy, 1.6, 1.6, astro_q(R.steel, 0.7 * (0.42 + lamp(cxh, wy))));
}
function astro_locker(L, G, x0, lamp) {
const R = astro_R, W = L.w, w = 30, y0 = 60;
if (x0 >= W) return;
for (let y = y0; y < 96; y++) for (let x = x0; x < x0 + w; x++) {
const i = x - x0, j = y - y0, lm = 0.45 + lamp(x, y) * 1.1;
let v = 0.36;
if (j === 0) v = 0.62; else if (i === 0) v = 0.54; else if (i === w - 1) v = 0.12; else if (j === 1) v = 0.16;
if (i === 14 || i === 15) v = i === 14 ? 0.1 : 0.48;
if (j >= 4 && j <= 10 && (j & 1) === 0 && ((i > 3 && i < 11) || (i > 18 && i < 26))) v = 0.12;
if (j >= 17 && j <= 20 && (i === 11 || i === 18)) v = 0.7; // handles
L.p(x, y, astro_q(R.hull, v * lm, x, y, 0.4));
}
}
function astro_spareSuit(L, G, x0, lamp) {
const R = astro_R, W = L.w;
if (x0 - 24 >= W || x0 + 24 < 0) return;
const lit = (x, y) => 0.3 + lamp(x, y) * 0.8;
const M = Layer(W, L.h);
M.rect(x0 - 13, 30, 27, 30, '#000004'); // the pack behind
M.poly([[x0 - 10, 31], [x0 + 10, 31], [x0 + 14, 35], [x0 + 14, 53], [x0 + 9, 60], [x0 - 9, 60], [x0 - 14, 53], [x0 - 14, 35]], '#000001'); // hard torso
M.poly([[x0 - 9, 59], [x0 + 9, 59], [x0 + 10, 96], [x0 - 10, 96]], '#000003'); // the soft lower torso
M.poly([[x0 - 14, 36], [x0 - 18, 40], [x0 - 20, 58], [x0 - 18, 76], [x0 - 14, 76], [x0 - 15, 58], [x0 - 13, 44]], '#000002'); // arms, a little bent
M.poly([[x0 + 14, 36], [x0 + 18, 40], [x0 + 20, 58], [x0 + 18, 76], [x0 + 14, 76], [x0 + 15, 58], [x0 + 13, 44]], '#000002');
const T = Layer(W, L.h);
astro_fillMask(T, M, (x, y, k) => {
const u = x - x0, lm = lit(x, y);
if (k === '#000004') return astro_q(R.steel, (0.26 - u * 0.004) * lm, x, y, 0.4);
if (k === '#000001') {
let v = 0.42 - u * 0.016 - (y - 31) * 0.006 + (y < 35 ? 0.08 : 0);
if (Math.abs(u) > 10) v -= 0.12;
return astro_q(R.bone, v * lm, x, y, 0.5);
}
if (k === '#000002') { let v = (u < 0 ? 0.3 : 0.2) - (astro_mod(y, 4) === 0 ? 0.08 : 0); return astro_q(R.suit, v * lm, x, y, 0.4); }
let v = 0.24 - u * 0.006 - (y > 80 ? 0.04 : 0);
if (y >= 70 && y <= 72) return astro_q(R.web, 0.4 * lm, x, y);
return astro_q(R.suit, v * lm, x, y, 0.4);
});
T.rect(x0 - 4, 49, 9, 5, astro_q(R.steel, 0.22 * lit(x0, 49))).rect(x0 - 4, 49, 9, 1, astro_q(R.steel, 0.44 * lit(x0, 49))).p(x0 + 3, 51, '#4a3418');
T.line(x0 + 5, 51, x0 + 9, 55, astro_q(R.web, 0.3 * lit(x0, 52))).line(x0 + 9, 55, x0 + 12, 50, astro_q(R.web, 0.3 * lit(x0, 52)));
T.line(x0 - 9, 37, x0 - 4, 46, astro_q(R.bone, 0.22 * lit(x0, 40))).line(x0 + 9, 37, x0 + 5, 46, astro_q(R.bone, 0.18 * lit(x0, 40)));
for (let x = x0 - 8; x <= x0 + 8; x++) { T.p(x, 29, astro_q(R.steel, 0.6 * lit(x, 29))); T.p(x, 30, astro_q(R.steel, 0.3 * lit(x, 30))); }
for (let x = x0 - 6; x <= x0 + 6; x++) T.p(x, 28, R.steel[1]);
for (const gx of [x0 - 20, x0 + 14]) T.rect(gx, 76, 6, 5, astro_q(R.bone, 0.3 * lit(gx, 76))).rect(gx, 76, 6, 1, astro_q(R.bone, 0.46 * lit(gx, 76))).p(gx + 1, 81, astro_q(R.bone, 0.2)).p(gx + 3, 81, astro_q(R.bone, 0.2));
T.outlineSel(0.6, astro_C.ink);
L.put(T);
L.rect(x0 - 3, 18, 7, 2, R.steel[5]).line(x0, 20, x0, 27, R.steel[4]).p(x0 + 1, 20, R.steel[8]);
}
function astro_body(W, H, G, b, ps) {
const R = astro_R, C = astro_C, cx = G.cx, L = Layer(W, H);
const Y = (y) => y < 84 ? y - b : y;
const P = (pts) => pts.map(([x, y]) => [cx + x, Y(y)]);
const lit = (x, y) => astro_lit(G, x, y);
const M = Layer(W, H);
M.poly(P([[-11, 44], [-17, 45], [-21, 48], [-23, 53], [-22, 62], [-20, 70], [-20, 96], [20, 96], [20, 72], [22, 62], [23, 53], [21, 48], [17, 45], [11, 44]]), '#000001');
M.poly(P([[-4, 36], [5, 36], [6, 45], [-5, 45]]), '#000002');
astro_fillMask(L, M, (x, y, k) => {
const u = x - cx, yy = y + (y < 84 ? b : 0);
if (k === '#000002') return astro_q(R.skin, (0.4 + (u < 0 ? 0.12 : 0) - (yy < 41 ? 0.2 : 0)) * lit(x, y), x, y, 0.4);
const nx = u / 22;
let v = 0.4 - nx * 0.16 - Math.max(0, nx - 0.55) * 0.3;
if (yy < 50) v += 0.14 - (yy - 44) * 0.014;
const yoke = 55 + Math.abs(u) * 0.12;
if (Math.abs(yy - yoke) < 0.5) v = 0.16; else if (Math.abs(yy - yoke - 1) < 0.5) v += 0.08;
if (yy > yoke && Math.abs(Math.abs(u) - 15) < 0.5) v = 0.15;
if (yy > yoke && Math.abs(u) > 15) v -= 0.07;
if (yy >= 47 && yy < yoke && Math.abs(u) > 12) { const r = astro_mod(yy - 47, 3); if (r === 2) v -= 0.12; }
if (yy > 67 && yy < 86) {
for (const [f0, lean] of [[-5, -0.18], [-11, -0.1]]) {
const fx = f0 + (yy - 67) * lean, d = u - fx;
if (d >= 0 && d < 1) v += 0.12; else if (d >= 1 && d < 2.2) v -= 0.12;
}
if (yy > 81 && Math.abs(u) > 6 && Math.abs(u) < 17 && ((u + yy) & 3) === 0) v -= 0.08;
}
if (yy > 89) v -= 0.06;
return astro_q(R.suit, v * lit(x, y), x, y, 0.5);
});
for (let y = Y(67); y < 86; y++) { L.p(cx + 1, y, astro_q(R.suit, 0.12, cx, y)); L.p(cx + 2, y, astro_q(R.suit, 0.42 * lit(cx + 2, y), cx, y)); }
for (let y = Y(74); y < Y(81); y++) for (let x = cx - 14; x < cx - 6; x++) {
const e = x === cx - 14 || x === cx - 7 || y === Y(74) || y === Y(80);
L.p(x, y, e ? (((x + y) & 1) ? astro_q(R.suit, 0.52 * lit(x, y)) : astro_q(R.suit, 0.18)) : astro_q(R.suit, 0.3 * lit(x, y), x, y));
}
for (let x = cx - 20; x <= cx + 20; x++) for (let y = 86; y < 90; y++) L.p(x, y, astro_q(R.web, (y === 86 ? 0.6 : y === 89 ? 0.14 : 0.38) * lit(x, y) * (x < cx ? 1.05 : 0.9), x, y));
L.rect(cx - 2, 86, 6, 4, astro_q(R.steel, 0.5 * lit(cx, 86))).rect(cx - 1, 87, 4, 2, astro_q(R.steel, 0.2)).p(cx - 2, 86, astro_q(R.steel, 0.8 * lit(cx, 86)));
for (let y = 90; y < 96; y++) for (let x = cx + 8; x < cx + 16; x++) L.p(x, y, astro_q(R.suit, (y === 90 ? 0.42 : x === cx + 15 ? 0.14 : 0.28) * lit(x, y), x, y, 0.4));
for (let y = 88; y < 96; y++) for (let x = cx - 18; x < cx - 13; x++) L.p(x, y, astro_q(R.web, (x === cx - 18 ? 0.56 : y === 88 ? 0.5 : 0.3) * lit(x, y), x, y));
for (let y = 82; y < 88; y++) for (let x = cx - 17; x < cx - 14; x++) L.p(x, y, astro_q(R.steel, (y === 82 ? 0.8 : x === cx - 17 ? 0.62 : x === cx - 15 ? 0.2 : 0.42) * lit(x, y), x, y));
L.rect(cx - 17, 84, 3, 1, R.hazard[6]).p(cx - 17, 84, R.hazard[7]);
for (const [s, ax, bx] of [[-1, -12, -6], [1, 12, 6]]) {
for (let y = 45; y < 60; y++) {
const f = (y - 45) / 15, xm = ax + (bx - ax) * f;
for (let i = -1; i <= 1; i++) {
const x = cx + Math.round(xm) + i, yy = Y(y);
const v = i === -1 ? 0.6 : i === 0 ? 0.4 : 0.14;
L.p(x, yy, astro_q(R.web, v * lit(x, yy) * (s < 0 ? 1.1 : 0.9), x, yy));
}
}
}
for (let y = Y(58); y < Y(67); y++) for (let x = cx - 7; x < cx + 9; x++) {
const i = x - cx + 7, j = y - Y(58);
let v = 0.42 - i * 0.012;
if (j === 0) v = 0.74; else if (i === 0) v = 0.6; else if (i === 15 || j === 8) v = 0.12;
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
}
L.rect(cx - 4, Y(60), 7, 3, R.holo[2]).rect(cx - 3, Y(61), 3, 1, R.holo[5]).p(cx + 1, Y(61), R.holo[4]);
L.p(cx + 5, Y(60), '#b07a36').p(cx + 5, Y(62), R.holo[6]).p(cx + 3, Y(64), R.steel[2]).p(cx + 4, Y(64), R.steel[2]).p(cx + 5, Y(64), R.steel[2]);
astro_ringNeck(L, G, b);
astro_braid(L, G, b, ps && ps.br);
astro_armFlesh(L, G, b, ps && ps.fl);
astro_armCyber(L, G, b, ps && ps.cy !== "hold" ? ps.cy : null);
astro_rim(L, cx + 8, 86, 0.4);
L.outlineSel(0.7, C.ink);
return L;
}
function astro_ringNeck(L, G, b) {
const R = astro_R, cx = G.cx + 0.5, cy = 44 - b;
const lit = (x, y) => astro_lit(G, x, y);
for (let y = Math.floor(cy - 6); y <= cy + 7; y++) for (let x = Math.floor(cx - 15); x <= cx + 15; x++) {
const dx = (x + 0.5 - cx), dy = (y + 0.5 - cy);
const o = (dx * dx) / (13.5 * 13.5) + (dy * dy) / (4.4 * 4.4);
const i = (dx * dx) / (8.2 * 8.2) + ((dy + 0.6) * (dy + 0.6)) / (2.5 * 2.5);
const dyf = dy - 2.2, of = (dx * dx) / (13.5 * 13.5) + (dyf * dyf) / (4.4 * 4.4);
let v = null;
if (o <= 1 && i > 1) {
v = 0.66 - dx * 0.014 - (dy < -1.2 ? 0.16 : 0);
if (o > 0.74 && dy < 0.5) v += 0.16; // the outer bevel catching the light
if (i < 1.4 && dy > -0.4) v = 0.2; // the inner lip, in front of the neck
} else if (of <= 1 && dy > 0) {
v = 0.3 - dx * 0.01 + (of > 0.7 && dyf > 0 ? -0.12 : 0); // the front face, in its own shadow
}
if (v === null) continue;
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
}
for (const s of [-1, 1]) {
const lx = Math.round(cx + s * 12.5) - (s < 0 ? 1 : 0), ly = Math.round(cy) + 1;
L.rect(lx, ly - 1, 2, 3, astro_q(R.steel, (s < 0 ? 0.85 : 0.4) * lit(lx, ly))).p(lx + (s < 0 ? 1 : 0), ly + 1, R.steel[2]);
}
}
function astro_braid(L, G, b, br) {
if (br === 'none') return;
const R = astro_R, Hh = R.hair, cx = G.cx, sw = typeof br === 'number' ? br : br === 'up' ? 3 : 0, yEnd = br === 'up' ? 50 : 68;
const lit = (x, y) => astro_lit(G, x, y);
const path = [[7, 36], [10, 42], [12, 48], [12, 55], [11, 62], [11, 68]];
const xAt0 = (y) => { for (let k = 0; k < path.length - 1; k++) { const [ua, ya] = path[k], [ub, yb] = path[k + 1]; if (y >= ya && y <= yb) return ua + (ub - ua) * (y - ya) / (yb - ya); } return path[path.length - 1][0]; };
const xAt = (y) => xAt0(y) + (sw ? sw * Math.pow((y - 36) / 32, 1.3) : 0);
for (let y = 36; y < yEnd; y++) {
const xm = cx + Math.round(xAt(y)), yy = y - b, lobe = (y >> 1) & 1, top = (y & 1) === 0;
const w = y < 40 ? 3 : 4;
for (let i = 0; i < w; i++) {
const x = xm - 1 + i;
let v = lobe ? (i < 2 ? 0.62 : 0.4) : (i >= w - 2 ? 0.5 : 0.3);
if (top) v += 0.16; else v -= 0.06;
if (i === 0) v -= 0.08;
L.p(x, yy, astro_q(Hh, Math.max(0, v) * lit(x, yy), x, yy));
}
}
if (yEnd < 68) return;
const tx = cx + 10 + sw, ty = 68 - b;
L.rect(tx - 1, ty, 4, 2, R.suit[7]).p(tx - 1, ty, R.suit[10]).p(tx + 2, ty + 1, R.suit[3]);
astro_map(L, tx - 1, ty + 2, ['ijji', '.ijh', '.ih.', '..h.'], { i: Hh[6], j: Hh[9], h: Hh[4] });
}
function astro_armFlesh(L, G, b, fl) {
const R = astro_R, cx = G.cx;
const lit = (x, y) => astro_lit(G, x, y);
const S = [cx + 20, 51 - b];
let E = [cx + 26, 77 - b], Wr = [cx + 24, 90];
if (fl && fl !== 'rest') {
const h = fl === 'hang' ? [26, 98] : fl.split(',').map(Number);
Wr = [cx + h[0], h[1] - b];
E = h.length > 2 ? [cx + h[2], h[3] - b] : astro_ik(S, Wr, 26, 15, 1); // 'x,y,ex,ey': the elbow given
}
astro_tube(L, S, E, 9.5, 8.5, (x, y, a, s) => {
let v = a > 0.55 ? 0.3 : a > -0.55 ? 0.36 : 0.12;
if (s < 0.25 && a > -0.55) v += 0.1; // the shoulder's top
if (astro_mod(y + b, 4) === 0 && s < 0.75 && a > -0.55) v -= 0.08; // quilting
if (s > 0.82 && s < 0.88) v = 0.14; // the elbow patch's seam
return astro_q(R.suit, v * lit(x, y), x, y, 0.5);
});
astro_tube(L, E, Wr, 8.5, 7.5, (x, y, a, s) => {
let v = a > 0.4 ? 0.36 : a > -0.5 ? 0.28 : 0.12;
if (s < 0.14) v = 0.16; // the crook of the elbow
if (s > 0.78) v = s < 0.84 ? 0.12 : 0.34; // the cuff
return astro_q(R.suit, v * lit(x, y), x, y, 0.5);
});
if (fl && fl !== 'rest') return; // the hand is drawn over the helmet, or hidden behind the console
const hx = cx + 17, hy = 89;
astro_map(L, hx, hy, [
'...gGGGGGg..',
'..gGGGGGGGg.',
'.gGGGGGGGGGg',
'.ssSssSssSsg',
'.SsSSsSSsSSs',
'.dsdsdsdsdsd',
], {
g: (x, y) => astro_q(R.web, 0.3 * lit(x, y)), G: (x, y) => astro_q(R.web, 0.52 * lit(x, y), x, y),
s: (x, y) => astro_q(R.skin, 0.5 * lit(x, y)), S: (x, y) => astro_q(R.skin, 0.68 * lit(x, y)), d: (x, y) => astro_q(R.skin, 0.3 * lit(x, y)),
});
}
function astro_armCyber(L, G, b, cy) {
const R = astro_R, cx = G.cx;
const lit = (x, y) => astro_lit(G, x, y);
const Y = (y) => y - b;
const wp = cy && cy[0] === 'w' ? cy.slice(1).split(',').map(Number) : null; // 'wX,Y[,EX,EY]': the fist at (cx + X, Y), the elbow given or found
const pose = cy && (astro_CYPOSE[cy] || wp), dn = cy && cy.startsWith('open') ? +cy.slice(4) : 0;
const S = [cx - 23, Y(55)];
const Wr = wp ? [cx + wp[0], Y(wp[1])] : pose ? [cx + pose.Wr[0], Y(pose.Wr[1])] : [cx - 17, Y(67 + dn)];
const E = wp ? (wp.length > 2 ? [cx + wp[2], Y(wp[3])] : astro_ik(S, Wr, 23, 18, -1).map(Math.round)) : pose ? [cx + pose.E[0], Y(pose.E[1])] : [cx - 32, Y(76 + Math.round(dn / 2))];
const ex = E[0] - (cx - 32), ey = E[1] - Y(76);
L.line(cx - 28 + ex * 0.4, Y(61) + ey * 0.4, cx - 36 + ex, Y(71) + ey, astro_q(R.web, 0.34 * lit(cx - 33, Y(66)))).line(cx - 36 + ex, Y(71) + ey, cx - 35 + ex, Y(79) + ey, astro_q(R.web, 0.3 * lit(cx - 33, Y(66))));
L.line(cx - 27 + ex * 0.4, Y(62) + ey * 0.4, cx - 35 + ex, Y(72) + ey, astro_q(R.web, 0.16));
astro_tube(L, S, E, 7, 6, (x, y, a, s) => {
let v = a > 0.35 ? 0.74 : a > -0.25 ? 0.46 : 0.2;
if (Math.abs(s - 0.5) < 0.04) v = 0.16; // a plate seam
if (a > 0.35 && astro_hash(x, y, 51) < 0.12) v -= 0.18; // worn spots
return astro_q(R.steel, v * lit(x, y), x, y, 0.4);
});
const pa = [S[0] + (E[0] - S[0]) * 0.5, S[1] + (E[1] - S[1]) * 0.5], pb = [E[0] + (Wr[0] - E[0]) * 0.4, E[1] + (Wr[1] - E[1]) * 0.4];
L.line(pa[0] + 0.5, pa[1] + 0.5, pb[0], pb[1] + 0.6, astro_q(R.steel, 1.0 * lit(cx - 27, Y(68)))).line(pa[0] + 1.5, pa[1] + 0.5, pb[0] + 1, pb[1] + 0.6, astro_q(R.steel, 0.4 * lit(cx - 27, Y(68))));
L.rect(Math.round(pa[0]) - 0.5, Math.round(pa[1]) - 1.5, 3, 2, astro_q(R.steel, 0.3 * lit(cx - 27, Y(64))));
astro_tube(L, E, Wr, 7, 6, (x, y, a, s) => {
let v = a > 0.4 ? 0.8 : a > -0.3 ? 0.48 : 0.18;
if (Math.abs(s - 0.42) < 0.035) v = 0.18;
if (s > 0.9) v = a > 0 ? 0.5 : 0.24; // the wrist ring
if (a > 0.4 && astro_hash(x, y, 52) < 0.1) v -= 0.2;
return astro_q(R.steel, v * lit(x, y), x, y, 0.4);
});
L.ell(E[0] + 0.5, E[1] + 0.5, 3.6, 3.6, astro_q(R.steel, 0.28 * lit(E[0], E[1])));
L.ell(E[0] + 0.2, E[1] + 0.2, 1.8, 1.8, astro_q(R.steel, 0.6 * lit(E[0], E[1])));
L.p(E[0] - 1, E[1] - 1, astro_q(R.steel, 1.0 * lit(E[0], E[1])));
const ax = cx - 22, ay = Y(51);
for (let y = ay - 6; y <= ay + 6; y++) for (let x = ax - 6; x <= ax + 6; x++) {
const dx = (x + 0.5 - ax) / 6, dy = (y + 0.5 - ay) / 6, d = dx * dx + dy * dy;
if (d > 1) continue;
let v = 0.5 - dx * 0.2 - dy * 0.2;
if (d > 0.7) v = dx + dy < 0 ? 0.78 : 0.18;
if (d < 0.2) v = 0.24;
if (d < 0.05) v = 0.74;
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
}
if (pose) { astro_fist(L, G, Math.round(Wr[0]) - 1, Math.round(Wr[1]) - 4); return; }
const hx = cx - 20, hy = Y(62 + dn);
astro_map(L, hx, hy, [
'....ff.ff...',
'...fFf.fFf..',
'...fFf.fFf..',
'..kPPPPPPPk.',
'.kPPPPPPPPk.',
'kkpppppppk..',
'.kkkkkkkk...',
], {
f: (x, y) => astro_q(R.steel, 0.34 * lit(x, y)), F: (x, y) => astro_q(R.steel, 0.6 * lit(x, y)),
P: (x, y) => astro_q(R.steel, 0.52 * lit(x, y), x, y), p: (x, y) => astro_q(R.steel, 0.3 * lit(x, y)), k: (x, y) => astro_q(R.steel, 0.16 * lit(x, y)),
});
}
function astro_rim(L, xMin, yMax, k) {
const add = [];
for (let y = 0; y < Math.min(L.h, yMax); y++) for (let x = xMin; x < L.w; x++) {
const c = L.g(x, y); if (!c) continue;
if (!L.g(x + 1, y)) add.push([x, y, mix(c, astro_C.rim, k)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
const astro_HY = 20;
const astro_FACE = [
'.......hhhhh.......',
'.....hhhhhhhhh.....',
'....hhhhhhhhhhhh...',
'...hhhhhhhhhhhhhh..',
'..hhhhhhhhhhhhhhhh.',
'..Ohhhdddchhhhhhhh.',
'.Ohhddeeedcchhthhh.',
'.Ohdeeeeeddcbtthhh.',
'.Oddexeeedccbbtthh.',
'.OcBBxddddBBBbbaQho',
'.OcdLLdedLLLbbbaQqo',
'.Oc...deb...abaQqr.',
'.Oddcxdebbbcabaqqr.',
'.Oddcbdeebccbbaqro.',
'.Ocdcbbcedbbbabaro.',
'.OcbbaNNbabbabar...',
'..Ocbbbbbabbaar....',
'..Ocbnnnabbaar.....',
'...Obcppbbaar......',
'...Occbbbaar.......',
'....Obbaaar........',
'.....OOaaO.........',
];
const astro_EYES = { far: [3, 11], near: [9, 11] }; // [col, row] of each eye's left cell
function astro_head(W, H, G, b, blink, look) {
const R = astro_R, C = astro_C, cx = G.cx, L = Layer(W, H);
const S = R.skin, Hh = R.hair, x0 = cx - 9, y0 = astro_HY - b;
const hair = (x, y) => {
const c = x - x0, r = y - y0, nx = (c - 8.5) / 9.5, ny = (r - 9) / 9.5;
let v = 0.5 - nx * 0.28 - ny * 0.3;
const groove = astro_mod(c + r * 0.9 + Math.floor(c / 5), 3);
if (groove < 0.9) v -= 0.14; else if (groove > 2.1) v += 0.1;
if (c > 13) v -= 0.08;
return astro_q(Hh, Math.max(0.12, Math.min(0.95, v)), x, y, 0.3);
};
const pal = {
a: S[5], b: S[7], c: S[9], d: S[11], e: S[13],
B: mix(Hh[5], S[5], 0.35), L: S[3], r: mix(S[9], C.rim, 0.5), Q: S[9], q: S[5], x: mix(C.scar, S[13], 0.3),
n: '#2a1416', p: mix(S[9], '#b87272', 0.3), N: S[4],
h: hair, t: mix(Hh[5], S[6], 0.45), o: '#120c10', O: '#160d10',
};
astro_map(L, x0, y0, astro_FACE, pal);
const eyes = [
[astro_EYES.far, blink ? 'ccL' : look ? 'bLL' : 'bgE'],
[astro_EYES.near, blink ? 'LLc' : look ? 'LLb' : 'wgE'],
];
for (const [[ex, ey], pat] of eyes) [...pat].forEach((ch, i) => {
const x = x0 + ex + i, y = y0 + ey;
L.p(x, y, ch === 'E' ? C.eye : ch === 'g' ? C.catch : ch === 'w' ? C.white : ch === 'L' ? S[3] : ch === 'c' ? S[9] : S[7]);
});
L.rect(x0 + 15, y0 + 11, 2, 3, R.steel[3]).p(x0 + 15, y0 + 11, R.steel[8]);
L.line(x0 + 14, y0 + 14, x0 + 13, y0 + 15, R.steel[6]);
L.p(x0 + 12, y0 + 16, R.steel[9]);
L.outlineSel(0.72, C.ink);
return L;
}
function astro_crystal(L, G, T, o = {}) {
const R = astro_R, cx = G.cx + (o.dx || 0), b = T.breath, oy = (o.dy || 0) - b;
const lit = (x, y) => astro_lit(G, x, y);
const hx = cx - 20, hy = 62 + oy;
if (o.fist) { astro_fist(L, G, hx + 2, hy + 1); return; }
const show = o.show === undefined ? 1 : o.show;
const turn = T.turn + (o.spin || 0), xc = cx - 12.5, yt = 49 + oy - (o.rise || 0), rr = 3.5, body0 = yt + 4, body1 = yt + 11;
if (show) {
const C = Layer(16, 18), X0 = Math.floor(xc) - 7, Y0 = yt - 2; // drawn small, then outlined and put
const faces = [];
for (let k = 0; k < 6; k++) {
const a = turn + k * Math.PI / 3, nz = Math.cos(a), nx = Math.sin(a);
if (nz <= 0.02) continue;
const xa = xc + rr * Math.sin(a - Math.PI / 6), xb = xc + rr * Math.sin(a + Math.PI / 6);
const li = Math.max(0, -nx * 0.75 + nz * 0.5); // the key light, up and to the left
faces.push({ k, x0: Math.min(xa, xb), x1: Math.max(xa, xb), i: 1 + Math.min(3, Math.round(li * 3.2)), nz });
}
const faceAt = (x) => { for (const f of faces) if (x + 0.5 >= f.x0 && x + 0.5 < f.x1) return f; return null; };
const ax = xc + Math.round(Math.sin(turn + 0.6)); // the leaning point, a pixel either way
for (let y = yt; y <= body1 + 1; y++) {
let xl = xc - rr, xr = xc + rr;
if (y < body0) { const s = (y - yt + 1) / (body0 - yt + 1); xl = ax + (xc - rr - ax) * s; xr = ax + (xc + rr - ax) * s; }
for (let x = Math.floor(xc - rr); x <= Math.ceil(xc + rr); x++) {
if (x + 0.5 < xl - 0.2 || x + 0.5 > xr + 0.2) continue;
const f = faceAt(x); if (!f) continue;
let i = f.i + (y < body0 ? 1 : 0) - (y > body1 - 2 ? 1 : 0); // the point's faces look up into the light
if (x + 0.5 - f.x0 < 1 && f.i >= 3 && y >= body0) i = 4; // the lit edge between two faces
C.p(x - X0, y - Y0, astro_CR[Math.max(0, Math.min(4, i))]);
}
}
const f0 = faces.find(f => f.k === 0);
if (f0 && f0.nz > 0.4) { const fx = Math.round((f0.x0 + f0.x1) / 2 - 0.5) - X0; C.p(fx, yt + 7 - Y0, astro_CR[4]).p(fx, yt + 8 - Y0, astro_CR[4]); }
C.p(Math.round(ax - 0.5) - X0, yt - Y0, astro_CR[4]);
C.outlineSel(0.55, '#081216');
const lx = xc, ly = body1 - 1;
for (let y = ly - 9; y <= ly + 9; y++) for (let x = Math.floor(lx - 9); x <= lx + 9; x++) {
if (C.g(x - X0, y - Y0)) continue;
const c = L.g(x, y); if (!c) continue;
const dx = x + 0.5 - lx, dy = (y + 0.5 - ly) * (y > ly ? 0.8 : 1.3), d = Math.sqrt(dx * dx + dy * dy);
const k = d < 3.5 ? 0.24 : d < 6 ? 0.15 : d < 8.5 ? 0.07 : 0;
if (k) L.d[y * L.w + x] = astro_mixq(c, astro_CRL, k * show);
}
L.put(C, X0, Y0);
}
astro_map(L, hx, hy, ['...........', '.....FF.FF.', '.....ff.ff.'], {
F: (x, y) => astro_mixq(astro_q(R.steel, 0.66 * lit(x, y)), astro_CRL, 0.2 * show), f: (x, y) => astro_q(R.steel, 0.3 * lit(x, y)),
});
const ty = T.thumb ? hy - 1 : hy;
L.p(hx + 3, ty, astro_q(R.steel, 0.7 * lit(hx, ty))).p(hx + 3, ty + 1, astro_q(R.steel, 0.4 * lit(hx, ty))).p(hx + 2, ty + 1, R.steel[2]);
}
function astro_counter(W, H, G) {
const R = astro_R, C = astro_C, cx = G.cx, L = Layer(W, H);
const lamp = (x, y) => astro_lamp(G, x, y, 90);
const holoSpill = (x, y) => { const dx = x + 0.5 - G.HX, dy = (y + 0.5 - 95) * 1.6; return Math.exp(-Math.sqrt(dx * dx + dy * dy) / 14); };
const MW = 52, m0 = cx - 26 - MW * 6; // module width and the first module's left edge (one module centred on her)
for (let y = 96; y < H; y++) for (let x = 0; x < W; x++) {
const lm = 0.4 + lamp(x, y) * 1.25;
const mi = Math.floor((x - m0) / MW), i = x - m0 - mi * MW, kind = astro_mod(mi, 4);
let v, ramp = R.steel;
if (y === 96) v = 0.84;
else if (y < 100) v = 0.6 - (y - 97) * 0.06 + (astro_hash(x >> 2, y, 25) < 0.1 ? -0.06 : 0);
else if (y === 100) v = 0.9; // the front lip, worn bright
else if (y === 101) v = 0.16;
else if (y >= 116) v = y === 116 ? 0.5 : y === 117 ? 0.12 : 0.2; // the kick plate
else {
v = 0.32 - (y - 102) * 0.005;
if (i === 0) v = 0.12; else if (i === 1) v = 0.44; // the seam between modules
const ix = i >= 4 && i < MW - 3, iy = y >= 103 && y <= 113;
if (ix && iy) {
const top = y === 103, bot = y === 113, lef = i === 4, rig = i === MW - 4;
v = top || lef ? 0.14 : bot || rig ? 0.5 : 0.26;
if (!top && !bot && !lef && !rig) {
const j = i - 5, k = y - 104;
if (kind === 0 && k >= 1 && k <= 7 && (k & 1) === 1 && j >= 3 && j < 40) v = 0.1; // vents
else if (kind === 0 && k >= 1 && k <= 7 && (k & 1) === 0 && j >= 3 && j < 40) v = 0.36;
else if (kind === 1 && j >= 4 && j < 26 && k >= 2 && k <= 6 && ((j + k) & 1) === 0) v = 0.12; // a speaker grille
else if (kind === 2 && k >= 3 && k <= 5 && astro_mod(j, 6) < 3 && j < 30) v = k === 3 ? 0.6 : k === 5 ? 0.14 : 0.42; // switches
else if (kind === 3 && j >= 24 && j < 38 && k >= 2 && k <= 6) { ramp = R.hazard; v = (k === 2 || k === 6 || j === 24 || j === 37) ? 0.3 : astro_mod(j + k, 4) < 2 ? 0.62 : 0.24; } // a faded label
}
}
if ((i === 6 || i === MW - 6) && (y === 105 || y === 111)) v = 0.72;
const s = astro_hash(x >> 1, y, 21), wear = 0.03 + 0.04 * Math.exp(-Math.abs(x - cx) / 40);
if (s < wear) v += 0.16;
}
let c = astro_q(ramp, v * lm, x, y, 0.5);
const hs = holoSpill(x, y);
const hk = hs > 0.62 ? 0.2 : hs > 0.4 ? 0.13 : hs > 0.22 ? 0.06 : 0; // the hologram's light, in even steps
if (hk) c = astro_mixq(c, astro_CRL, hk * (y < 101 ? 1 : 0.4));
L.p(x, y, c);
}
for (let mi = 0; mi * MW + m0 < W; mi++) if (astro_mod(mi, 4) === 2) {
const x = m0 + mi * MW + 9;
for (let k = 0; k < 5; k++) { const h = astro_hash(mi, k, 23); L.p(x + k * 6 + 1, 106, h < 0.25 ? '#b08030' : h < 0.4 ? R.holo[6] : R.steel[3]); }
}
astro_emitter(L, G, lamp);
astro_tray(L, G, lamp);
astro_gems(L, G, lamp);
return L;
}
function astro_emitter(L, G, lamp) {
const R = astro_R, x0 = G.HX - 7, w = 15;
for (let y = 89; y < 96; y++) for (let x = x0; x < x0 + w; x++) {
const i = x - x0, j = y - 89, nx = (i + 0.5 - w / 2) / (w / 2);
if (j < 2 && Math.abs(nx) > 0.82) continue; // the rounded shoulder
let v = 0.52 - nx * 0.3 + (nx < -0.6 ? 0.1 : 0);
if (j === 0) v = 0.3; if (j === 1) v = 0.7; // the lens ring's rim
if (j === 4) v = 0.16; // a groove
if (j === 6) v = 0.14;
L.p(x, y, astro_q(R.steel, v * (0.45 + lamp(x, y) * 1.2), x, y, 0.4));
}
for (let k = 0; k < 4; k++) L.p(x0 + 2 + k * 3, 93, k === 1 ? astro_CR[4] : astro_CR[2]);
L.rect(G.HX - 4, 88, 9, 1, astro_CR[2]).rect(G.HX - 3, 88, 7, 1, astro_CR[3]).rect(G.HX - 1, 88, 3, 1, astro_CR[4]);
L.rect(G.HX - 4, 89, 9, 1, astro_CR[1]).rect(G.HX - 2, 89, 5, 1, astro_CR[2]);
}
function astro_tray(L, G, lamp) {
const R = astro_R, C = astro_C, x0 = G.cx - 46;
for (let x = x0; x < x0 + 22; x++) { L.p(x, 92, astro_q(R.steel, 0.5 * (0.4 + lamp(x, 92) * 1.2))); L.p(x, 95, astro_q(R.steel, 0.66 * (0.4 + lamp(x, 95) * 1.2))); }
for (let y = 93; y < 95; y++) for (let x = x0; x < x0 + 22; x++) L.p(x, y, astro_q(R.steel, 0.24 * (0.4 + lamp(x, y) * 1.2)));
const flat = (x, y, col) => { L.rect(x, y, 5, 1, C.tile).rect(x, y + 1, 5, 1, C.tile2).p(x + 4, y + 1, col); };
const stand = (x, y, ch, col) => {
L.rect(x, y, 6, 7, C.tile).rect(x, y + 6, 6, 1, C.tile2).rect(x + 5, y, 1, 7, C.tile2).rect(x, y, 6, 1, col);
GLYPH[ch].forEach((row, j) => [...row].forEach((bit, i) => { if (bit === '1') L.p(x + 1 + i, y + 1 + j, C.tileInk); }));
};
flat(x0 + 2, 93, C.pow[4]); flat(x0 + 14, 93, C.pow[5]);
stand(x0 + 6, 87, 'Q', C.pow[0]);
stand(x0 + 13, 88, 'Z', C.pow[2]);
}
function astro_helmet(L, G, lamp) {
const R = astro_R, C = astro_C, hx = G.cx + 47, hy = 83, rx = 11.5, ry = 10.5, W = L.w;
if (hx - 13 >= W) return;
const lit = (x, y) => 0.6 + lamp(x, y) * 1.2;
for (let y = Math.floor(hy - ry); y <= 95; y++) for (let x = Math.floor(hx - rx - 1); x <= hx + rx + 1; x++) {
const dx = (x + 0.5 - hx) / rx, dy = (y + 0.5 - hy) / ry, d = dx * dx + dy * dy;
if (y < 92 && d > 1) continue;
if (y >= 92) {
if (Math.abs(dx) > 0.96) continue;
const v = y === 92 ? 0.72 : y === 95 ? 0.16 : 0.44 - dx * 0.12;
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
continue;
}
const nz = Math.sqrt(Math.max(0, 1 - d));
const vx = (x + 0.5 - (hx - 2.5)) / 8, vy = (y + 0.5 - (hy + 1)) / 6, vd = vx * vx + vy * vy;
if (vd <= 1) {
let c = astro_q(R.hull, 0.08 + (1 - vd) * 0.08, x, y, 0.5);
const band = vy + vx * vx * 0.6;
if (band > -0.66 && band < -0.42 && vx < 0.5) c = mix(c, '#7a8a98', 0.5);
if (Math.abs(vx - 0.4) < 0.15 && Math.abs(vy + 0.02) < 0.15) c = mix(c, R.plW[10], 0.55);
if (vd > 0.8) c = astro_q(R.steel, 0.2 * lit(x, y), x, y);
L.p(x, y, c);
continue;
}
const li = Math.max(0, -dx * 0.55 - dy * 0.6 + nz * 0.45);
let v = 0.2 + li * 0.66;
if (astro_hash(x, y, 31) < 0.07) v -= 0.12;
if (d > 0.86) v -= 0.08;
L.p(x, y, astro_q(R.bone, v * lit(x, y) * 0.92, x, y, 0.5));
}
for (let x = hx - 9; x <= hx + 10; x++) { const y = hy - 8 + Math.round(Math.pow((x - hx) / 11, 2) * 4); const c = L.g(x, y); if (c && x > hx - 7) L.p(x, y, astro_q(R.suit, 0.6 * lit(x, y))); }
L.rect(hx + 8, hy - 3, 3, 2, R.steel[5]).p(hx + 8, hy - 3, R.steel[9]);
for (let y = Math.floor(hy - ry); y < 92; y++) for (let x = Math.ceil(hx + rx + 1); x >= hx; x--) { const c = L.g(x, y); if (c) { L.p(x, y, mix(c, C.rim, 0.4)); break; } }
}
function astro_gems(L, G, lamp) {
const R = astro_R, C = astro_C, x0 = G.cx + 68, W = L.w;
if (x0 >= W) return;
const lit = (x, y) => 0.45 + lamp(x, y) * 1.1;
for (let y = 81; y < 90; y++) for (let x = x0 + 1; x < x0 + 25; x++) L.p(x, y, astro_q(R.steel, (y === 81 ? 0.56 : x === x0 + 1 ? 0.42 : 0.24) * lit(x, y), x, y));
for (let y = 82; y < 89; y++) for (let x = x0 + 3; x < x0 + 23; x++) L.p(x, y, astro_q(R.web, 0.22, x, y, 0.4));
for (let y = 90; y < 96; y++) for (let x = x0; x < x0 + 26; x++) {
const rim = y === 90 || y === 95 || x === x0 || x === x0 + 25;
L.p(x, y, rim ? astro_q(R.steel, (y === 90 ? 0.72 : 0.3) * lit(x, y)) : astro_q(R.web, 0.18, x, y));
}
const cols = [C.pow[0], C.pow[1], C.pow[2], C.pow[3], C.pow[4], C.pow[5]];
cols.forEach((col, k) => {
const gx = x0 + 3 + (k % 3) * 7 + (k >= 3 ? 2 : 0), gy = k < 3 ? 91 : 93;
L.p(gx, gy, mix(col, '#ffffff', 0.35)).p(gx + 1, gy, mix(col, '#20141c', 0.12)).p(gx + 2, gy, mix(col, '#000000', 0.35));
L.p(gx + 1, gy + 1, mix(col, '#000000', 0.55));
});
}
function astro_holo(L, G, t) {
const W = L.w, hx = G.HX, top = 56, base = 88, gy = 67, gr = 6;
const seen = new Set(), over = (x, y, c, a, once) => { if (x < 0 || x >= W) return; if (once) { const key = y * W + x; if (seen.has(key)) return; seen.add(key); } const b = L.g(x, y); if (b) L.p(x, y, a >= 1 ? c : astro_mixq(b, c, a)); };
for (let y = top; y < base; y++) {
const s = (base - y) / (base - top), hw = 2 + s * 8;
for (let x = Math.floor(hx - hw); x <= Math.ceil(hx + hw); x++) {
const e = Math.abs(x + 0.5 - hx) / hw; if (e > 1) continue;
let k = (1 - e * e) * (1 - s * 0.55);
k = k > 0.7 ? 0.16 : k > 0.4 ? 0.1 : k > 0.15 ? 0.05 : 0;
if (k) over(x, y, astro_CRL, k * (y & 1 ? 0.7 : 1));
}
}
const ang = t / 9000 * 2 * Math.PI, ry = 2.5, rx = 11;
const ringY = (a) => gy + 1 + Math.sin(a) * ry - Math.cos(a) * 1.5;
for (let k = 0; k < 160; k++) { const a = k / 160 * 2 * Math.PI; if (Math.sin(a) <= 0) over(Math.round(hx + Math.cos(a) * rx - 0.5), Math.round(ringY(a)), astro_CR[2], 0.6, 1); }
for (let y = gy - gr - 1; y <= gy + gr + 1; y++) for (let x = Math.floor(hx - gr - 1); x <= hx + gr + 1; x++) {
const dx = (x + 0.5 - hx) / gr, dy = (y + 0.5 - gy) / gr, d2 = dx * dx + dy * dy;
if (d2 > 1) continue;
const nz = Math.sqrt(1 - d2), li = Math.max(0, -0.55 * dx - 0.55 * dy + 0.62 * nz);
let i = li > 0.75 ? 3 : li > 0.4 ? 2 : 1, a = 0.7;
const lon = Math.atan2(dx, nz) + ang, onM = Math.abs(astro_mod(lon + Math.PI / 4, Math.PI / 2) - Math.PI / 4) < 0.16 / Math.max(0.35, nz);
if (nz > 0.3 && (onM || Math.abs(dy - 0.12) < 0.09)) i = Math.min(4, i + 1);
if (d2 > 0.72) { i = Math.max(i, 3); a = 0.85; } // its rim, the way a hologram's edge holds the light
over(x, y, astro_CR[i], a);
}
for (let k = 0; k < 160; k++) { const a = k / 160 * 2 * Math.PI; if (Math.sin(a) > 0) over(Math.round(hx + Math.cos(a) * rx - 0.5), Math.round(ringY(a)), astro_CR[3], 0.85, 2); }
const ma = t / 12000 * 2 * Math.PI;
if (Math.sin(ma) > 0 || Math.abs(Math.cos(ma)) > 0.7) over(Math.round(hx + Math.cos(ma) * rx - 0.5), Math.round(ringY(ma)) - 1, astro_CR[4], 1);
}
function astro_beacon(L, G, t) {
const R = astro_R, W = L.w, x0 = G.BX, y0 = G.BY;
if (x0 + 6 < 0 || x0 >= W) return;
L.rect(x0 - 1, y0 + 5, 7, 2, R.steel[5]).rect(x0 - 1, y0 + 7, 7, 1, R.steel[2]).p(x0 - 1, y0 + 5, R.steel[8]);
const ph = astro_mod(t, 2600), on = ph < 320 ? 1 : ph < 900 ? 1 - (ph - 320) / 580 : 0;
for (let y = y0; y < y0 + 5; y++) for (let x = x0; x < x0 + 5; x++) {
const dx = x - x0 - 2, dy = y - y0 - 4;
if (dx * dx + dy * dy > 6.5) continue;
const v = 0.26 + on * 0.62 + (dx < 0 && dy < -1 ? 0.12 : 0);
L.p(x, y, astro_q(R.warn, Math.min(1, v), x, y));
}
L.p(x0 + 1, y0 + 1, R.steel[6]).p(x0 + 3, y0 + 1, R.steel[6]).line(x0, y0 + 3, x0 + 4, y0 + 3, R.steel[4]);
if (on > 0.05) glow(L, x0 + 2.5, y0 + 3, [[11, '#ff3a4a', 0.1 * on], [6, '#ff3a4a', 0.16 * on]]);
}
const astro_CR = ['#1b343c', '#2b4f58', '#3f6f76', '#5f9195', '#8fb7b5', '#c3dcd6'];
const astro_CRL = '#6e9ea0';
function astro_fist(L, G, x0, y0) {
const R = astro_R, lit = (x, y) => astro_lit(G, x, y);
astro_map(L, x0, y0, [
'.kKKKKKk.',
'kKFFkFFKk',
'kFfFkFfFk',
'kfffkfffk',
'.kpppppk.',
'..kkkkk..',
], {
k: (x, y) => astro_q(R.steel, 0.14 * lit(x, y)), K: (x, y) => astro_q(R.steel, 0.5 * lit(x, y)), F: (x, y) => astro_q(R.steel, 0.74 * lit(x, y)),
f: (x, y) => astro_q(R.steel, 0.36 * lit(x, y)), p: (x, y) => astro_q(R.steel, 0.26 * lit(x, y)),
});
}
const astro_TIMES = { enter: 5000, buy: 1500, no: 1200 };
function astro_pose(T, st, G) {
const P = { man: 1, mx: 0, my: 0, hx: 0, hy: 0, ps: null, hdx: 0, hdy: 0, worn: 0, crys: {}, disp: 0, glove: null, blink: T.blink, look: T.look };
const at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; }; // held keys
const lerp = (ms, keys) => { // eased between keys
if (ms <= keys[0][0]) return keys[0][1];
for (let i = 0; i < keys.length - 1; i++) { const [k0, a] = keys[i], [k1, c] = keys[i + 1]; if (ms < k1) { const s = astro_ease((ms - k0) / (k1 - k0)); return a.map((v, j) => v + (c[j] - v) * s); } }
return keys[keys.length - 1][1];
};
if (st && st.in !== undefined && st.in < astro_TIMES.enter) return astro_enter(P, T, Math.max(0, st.in), G);
if (st && st.act === 'buy' && st.at < astro_TIMES.buy) {
const a = Math.max(0, st.at);
const dy = at(a, [[0, 1], [140, 2], [180, -2], [260, -1], [340, 0], [770, 2], [850, 1], [950, 0]]);
const f = a >= 180 && a < 770 ? (a - 180) / 590 : -1;
const rise = f >= 0 ? Math.round(22 * (1 - (2 * f - 1) ** 2)) : 0;
const spin = f >= 0 ? 4 * Math.PI * astro_ease(f) : 0;
if (dy) P.ps = { cy: `open${dy}`, fl: 'rest' };
P.crys = { dy, rise, spin };
P.hy = at(a, [[0, 0], [820, 1], [880, 2], [960, 1], [1040, 0]]);
if (a >= 860 && a < 1000) P.blink = 1;
P.look = f >= 0.15 && f < 0.95 ? 0 : P.look;
P.disp = a >= 280 && a < 1300 ? Math.min(4, 1 + Math.floor((a - 280) / 140)) : 0;
} else if (st && st.act === 'no' && st.at < astro_TIMES.no) {
const a = Math.max(0, st.at);
const cy = at(a, [[0, 'holdFist'], [100, 'chest'], [820, 'holdFist'], [960, 'hold']]);
let hand = null;
if (a >= 120 && a < 960) hand = lerp(a, [[120, [24, 90]], [240, [25, 53]], [290, [26, 55]], [780, [26, 55]], [880, [26, 76]], [960, [24, 90]]]).map(Math.round);
const fl = hand ? `${hand[0]},${hand[1]}` : 'rest';
if (cy !== 'hold' || fl !== 'rest') P.ps = { cy, fl };
P.crys = cy === 'hold' ? { show: a < 1050 ? 0.5 : 1 } : null;
P.my = a >= 100 && a < 240 ? 1 : 0;
if (hand) P.palm = [G.cx + hand[0] + P.mx, hand[1] + P.my - T.breath, a >= 240 && a < 880 ? 1 : 0];
P.hx = at(a, [[0, 0], [300, -2], [420, 0], [500, 2], [620, 0], [700, -1], [800, 0]]);
P.hy = a >= 100 && a < 820 ? 1 : 0;
P.look = a >= 160 && a < 900 ? 1 : P.look;
P.blink = 0;
}
return P;
}
function astro_display(L, G, b, k, mx, my) {
const R = astro_R, x0 = G.cx - 4 + mx, y0 = 60 - b + my;
L.rect(x0, y0, 7, 3, R.holo[2]);
for (let i = 0; i < 3; i++) if (k > i) L.rect(x0 + 1 + i * 2, y0 + 1, 1, 1, k > 3 ? R.holo[9] : R.holo[7]);
if (k > 3) L.p(x0, y0 + 1, R.holo[9]).p(x0 + 6, y0 + 1, R.holo[9]);
}
function astro_glove(L, G, x, y) {
const R = astro_R, lit = (px, py) => astro_lit(G, px, py);
astro_map(L, x - 3, y - 2, ['.gGGg.', 'gGGGGg', 'gGGGGg', '.sSsS.', '.dsds.'], {
g: (px, py) => astro_q(R.web, 0.3 * lit(px, py)), G: (px, py) => astro_q(R.web, 0.56 * lit(px, py)),
s: (px, py) => astro_q(R.skin, 0.5 * lit(px, py)), S: (px, py) => astro_q(R.skin, 0.7 * lit(px, py)), d: (px, py) => astro_q(R.skin, 0.3 * lit(px, py)),
});
}
function astro_ik(S, Hd, l1, l2, side) {
const dx = Hd[0] - S[0], dy = Hd[1] - S[1], d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(l1 + l2 - 0.5, Math.hypot(dx, dy)));
const th = Math.atan2(dy, dx), a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
const e1 = [S[0] + l1 * Math.cos(th + a), S[1] + l1 * Math.sin(th + a)], e2 = [S[0] + l1 * Math.cos(th - a), S[1] + l1 * Math.sin(th - a)];
return (e1[0] - e2[0]) * side > 0 ? e1 : e2;
}
const astro_CYPOSE = {
down: { E: [-27, 77], Wr: [-26, 94], hand: 'fist' }, // hanging at her side as she walks
mid: { E: [-34, 80], Wr: [-24, 79], hand: 'fist' }, // coming up
holdFist: { E: [-32, 76], Wr: [-17, 67], hand: 'fist' }, // where it holds the crystal, closed
chest: { E: [-30, 73], Wr: [-11, 63], hand: 'fist' }, // pulled in to her chest
};
function astro_helmetLayer(W, H, G) {
const L = Layer(W, H);
astro_helmet(L, G, (x, y) => astro_lamp(G, x, y, 90));
return L;
}
function astro_palm(L, G, x, y, up) {
const R = astro_R, S = R.skin;
const pal = { S: S[12], s: S[10], d: S[7], k: S[5], g: R.web[3], G: R.web[5] };
const M = Layer(L.w, L.h);
if (!up) astro_map(M, x - 3, y - 2, ['.gGGg.', 'gGGGGg', 'gGGGGg', '.sSsS.', '.dsds.'], pal);
else astro_map(M, x - 4, y - 11, [
'..S.S....',
'.SsSsS.S.',
'.SsSsSsS.',
'.SdSdSdS.',
'.SsSsSsS.',
'S.SsSsSs.',
'SSssssss.',
'.Ssssssd.',
'.sssskd..',
'.gGGGGg..',
'.gGGGGg..',
'..gGGg...',
], pal);
M.outlineSel(0.7, astro_C.ink);
L.put(M);
}
const astro_at = (ms, keys) => { let v = keys[0][1]; for (const [k, x] of keys) if (ms >= k) v = x; return v; };
function astro_door(G) {
const hx = G.wx0 - G.FR - 176 + 20;
return { x: Math.max(hx, -40), vis: hx + 20 > 0 };
}
const astro_WK = { end: 3400, v: 0.12, acc: 200, dec: 360, step: 14 };
function astro_walk(G) {
const door = astro_door(G), mx0 = door.x + (door.vis ? 2 : 16) - G.cx, D = -mx0, K = astro_WK;
let v = K.v, Tw = D / v + (K.acc + K.dec) / 2;
if (K.end - Tw < 1180) { Tw = K.end - 1180; v = D / (Tw - (K.acc + K.dec) / 2); } // not before the hatch is open
return { door, mx0, D, Tw, v, t0: K.end - Tw };
}
function astro_walkDist(w, tau) {
const K = astro_WK, v = w.v;
tau = Math.max(0, Math.min(w.Tw, tau));
if (tau < K.acc) return v * tau * tau / (2 * K.acc);
if (tau < w.Tw - K.dec) return v * K.acc / 2 + v * (tau - K.acc);
const r = w.Tw - tau;
return w.D - v * r * r / (2 * K.dec);
}
function astro_enter(P, T, e, G) {
const at = astro_at, w = astro_walk(G), cx = G.cx, b = T.breath;
P.ent = e; P.crys = null; P.blink = 0; P.look = 0;
if (e < w.t0) { P.man = 0; return P; }
if (e < 3560) {
let ph, duck = 0, turn = 1;
if (e < astro_WK.end) {
const d = astro_walkDist(w, e - w.t0);
P.mx = Math.round(w.mx0 + d);
ph = astro_mod(Math.floor((d - w.D) / astro_WK.step), 8);
if (w.door.vis) {
duck = e - w.t0 < 220 ? 2 : e - w.t0 < 340 ? 1 : 0; // stooping out under the hatch's lip
if (e - w.t0 < 170) P.clip = astro_hatchIn(G);
}
} else {
ph = at(e, [[3400, 0], [3440, 1], [3490, 8]]);
if (e >= 3520) turn = 0.3;
}
P.prof = { ph, duck };
const [hu, hy] = astro_profHelm(ph, duck);
P.helm = { x: cx + P.mx + hu, y: hy, turn };
return P;
}
const K = [
[3560, [0, 30], -0.05, 'down', 'hang'],
[3600, [0, 30], -1 / 3, [-24, 64, -36, 73], [26, 66, 34, 72]],
[3640, [0, 30], -1 / 3, [-19, 44, -34, 64], [12, 42, 32, 64]],
[3800, [0, 30], -0.5, [-18, 43, -34, 63], [12, 43, 32, 64]],
[3850, [0, 30], -0.7, [-18, 42, -33, 62], [12, 44, 32, 65]],
[3960, [0, 27], -0.7, [-18, 39, -34, 58], [12, 41, 32, 60]],
[4000, [0, 19], -0.62, [-18, 31, -35, 52], [12, 33, 33, 54]],
[4040, [0, 13], -0.55, [-18, 25, -36, 47], [12, 27, 34, 49]],
[4080, [0, 11], -0.55, [-18, 23, -36, 46], [12, 25, 34, 48]],
[4110, [8, 16], -0.45, [-26, 52, -36, 62], [19, 23, 34, 44]],
[4160, [18, 28], -0.4, 'down', [29, 35, 38, 52]],
[4210, [26, 40], -1 / 3, 'down', [37, 47, 36, 64]],
[4240, [30, 48], -1 / 3, [-24, 98], [33, 38, 40, 58]],
[4290, [37, 59], -1 / 3, [-24, 98], [40, 49, null]],
[4340, [43, 70], -1 / 3, 'down', [46, 60, null]],
[4390, [47, 79], -1 / 3, 'mid', [50, 69, null]],
[4430, [47, 84], -1 / 3, 'mid', [50, 74, null]],
[4470, [47, 82], -1 / 3, 'holdFist', [50, 72, null]],
[4510, [47, 83], -1 / 3, 'holdFist', [50, 73, null]],
[4560, null, 0, 'hold', [40, 85, null]],
[4610, null, 0, 'hold', [30, 90, null]],
[4660, null, 0, 'hold', 'rest'],
];
let k = 0; while (k + 1 < K.length && e >= K[k + 1][0]) k++;
const [, hd, turn, mp, fp] = K[k], worn = e < 3960;
if (hd) P.helm = { x: cx + hd[0], y: hd[1] - (worn ? b : 0), turn, under: e >= 3960 && e < 4160 ? 1 : 0 };
P.worn = worn ? 1 : 0;
const cy = typeof mp === 'string' ? mp : `w${mp.join(',')}`;
let fl = typeof fp === 'string' ? fp : null;
if (!fl) {
fl = fp.filter(v => v !== null).join(',');
P.glove = [cx + fp[0], fp[1] - b];
}
if (e >= 3640 && e < 4110) P.mfist = [cx + mp[0] - 1, mp[1] - b - 4];
const br = e < 4120 ? 'none' : at(e, [[4120, 'up'], [4150, 5], [4190, -2], [4230, 1], [4270, null]]);
P.hx = at(e, [[3560, 0], [4110, -1], [4150, 2], [4190, -1], [4230, 1], [4270, 0]]);
P.hy = e >= 3960 && e < 4060 ? 1 : 0;
P.blink = e >= 3960 && e < 4240 ? 1 : e >= 4280 ? T.blink : 0;
P.look = e >= 4600 && e < 4880 ? 1 : e >= 4880 ? T.look : 0;
if (cy === 'hold') P.crys = { show: e < 4600 ? 0.35 : e < 4650 ? 0.7 : 1 };
if (cy !== 'hold' || fl !== 'rest' || br !== null) P.ps = { cy, fl, br };
P.hiss = e >= 3820 && e < 3980 ? e - 3820 : -1;
return P;
}
function astro_parts(W, H, G, b, P) {
const r = {};
if (P.prof) { const { ph, duck } = P.prof; r.prof = astro_memo(`prof|${W}|${H}|${ph}|${duck}`, () => astro_sparse(astro_profile(W, H, G, ph, duck))); return r; }
const ps = P.ps;
r.body = ps ? astro_memo(`body|${W}|${H}|${b}|${ps.cy}|${ps.fl}|${ps.br}`, () => astro_sparse(astro_body(W, H, G, b, ps)))
: astro_memo(`body|${W}|${H}|${b}`, () => astro_sparse(astro_body(W, H, G, b)));
if (!P.worn) r.head = astro_memo(`head|${W}|${H}|${b}|${P.blink}|${P.look}`, () => astro_sparse(astro_head(W, H, G, b, P.blink, P.look)));
return r;
}
function astro_warm(W, H, G) {
astro_memo(`warm|${W}|${H}`, () => {
for (let e = 0; e < astro_TIMES.enter; e += 10) for (const breath of [0, 1]) {
const T = { breath, blink: 0, look: 0, turn: 0, thumb: 0 };
astro_parts(W, H, G, breath, astro_pose(T, { in: e }, G));
}
for (const breath of [0, 1]) for (const blink of [0, 1]) for (const look of [0, 1]) astro_parts(W, H, G, breath, { blink, look });
for (let e = 1080; e < 2900; e += 40) scene_astro(W, H, 0, { in: e });
return 1;
});
}
const astro_WALKBOB = [1, 2, 0, -1, 1, 2, 0, -1, 0];
function astro_profGeo(ph, duck) {
return { s: ph < 8 ? Math.cos(ph * Math.PI / 4) : 0, bob: astro_WALKBOB[ph] + duck * 3, lean: 2 + duck * 2.5 };
}
function astro_profHelm(ph, duck) { const g = astro_profGeo(ph, duck); return [Math.round(1 + g.lean * 67 / 50), 30 + g.bob]; }
function astro_profile(W, H, G, ph, duck) {
const R = astro_R, C = astro_C, cx = G.cx, L = Layer(W, H), M = Layer(W, H);
const { s, bob, lean } = astro_profGeo(ph, duck);
const lit = (x, y) => astro_lit(G, x, y);
const X = (u, y) => cx + u + lean * (97 - y) / 50, Y = (y) => y + bob;
const pt = (u, y) => [X(u, y), Y(y)];
const fk = Math.max(0, -s) * 2, bk = Math.max(0, s) * 1.5; // the near thigh forward (front of the hip out) or back
{
const a = -0.34 * s, bend = 0.15 + 0.35 * Math.max(0, -s);
const S = pt(4, 51), E = [S[0] + 19 * Math.sin(a), S[1] + 19 * Math.cos(a)], Wr = [E[0] + 13 * Math.sin(a + bend), E[1] + 13 * Math.cos(a + bend)];
astro_tube(L, S, E, 8.5, 7.5, (x, y, k) => astro_q(R.suit, (k > 0.3 ? 0.27 : 0.19) * lit(x, y), x, y, 0.5));
astro_tube(L, E, Wr, 7.5, 6.5, (x, y, k, t) => astro_q(R.suit, (t > 0.8 ? 0.11 : k > 0.3 ? 0.25 : 0.17) * lit(x, y), x, y, 0.5));
const gx = Wr[0] + 2 * Math.sin(a + bend), gy = Wr[1] + 2 * Math.cos(a + bend);
L.ell(gx, gy, 2.7, 2.7, astro_q(R.web, 0.24 * lit(gx, gy)));
L.p(gx - 2, gy - 1, astro_q(R.skin, 0.4 * lit(gx, gy)));
}
M.poly([pt(-10, 44), pt(-19, 44), pt(-23, 48), pt(-24, 75), pt(-21, 80), pt(-10, 80)], '#000003');
M.poly([pt(-9, 43), pt(-12, 49), pt(-12, 62), pt(-11, 74), pt(-12, 84), pt(-13 - bk, 92), pt(-13 - bk, 99), pt(11 + fk, 99), pt(12 + fk, 92),
pt(11, 84), pt(12, 75), pt(14, 65), pt(14, 56), pt(12, 49), pt(8, 43)], '#000001');
astro_fillMask(L, M, (x, y, k) => {
const yy = y - bob, u = x - cx - lean * (97 - yy) / 50;
if (k === '#000003') {
const f = (u + 24) / 14; // 0 at the back edge (toward the light), 1 against her
let v = 0.62 - f * 0.28 - (yy - 45) * 0.004;
if (yy === 57 || yy === 69) v = 0.16; else if (yy === 58 || yy === 70) v += 0.14; // ribs
if (yy >= 60 && yy <= 66 && u > -22 && u < -17) v = (yy & 1) ? 0.14 : 0.42; // the vent
if (f < 0.1) v += 0.1;
return astro_q(R.bone, Math.max(0.08, v) * lit(x, y), x, y, 0.4);
}
let v = 0.4 - (u - 1) / 13 * 0.12;
if (yy < 50) v += 0.12 - (yy - 44) * 0.016; // the shoulder's top
if (!M.g(x - 1, y) || M.g(x - 1, y) === '#000003') v += 0.1; // her back's edge, toward the light
if (Math.abs(u + 1) < 0.5 && yy > 57 && yy < 86) v = 0.15; // the side seam
else if (Math.abs(u - 0) < 0.5 && yy > 57 && yy < 86) v += 0.1;
if (yy > 47 && yy < 56 && u > 2 && astro_mod(yy - 47, 3) === 2) v -= 0.1; // quilting over the chest
if (yy > 75 && yy < 86) {
const lean2 = s > 0 ? -0.5 : 0.5;
for (const c0 of [78, 82]) { const d = yy - (c0 + (u - 1) * lean2 * 0.3); if (d >= 0 && d < 1) v += 0.12; else if (d >= 1 && d < 2) v -= 0.12; }
}
if (yy > 90) {
v -= 0.05;
if (s < -0.3) { const d = (u - 3) - (yy - 91) * 1.2; if (d >= 0 && d < 1) v -= 0.14; else if (d >= -1 && d < 0) v += 0.1; }
if (s > 0.3) { const d = (u + 12) - (yy - 91) * 0.8; if (d >= 0 && d < 1) v -= 0.14; }
}
return astro_q(R.suit, v * lit(x, y), x, y, 0.5);
});
for (let k = 0; k <= 8; k++) {
const f = k / 8, u = -15 + 6 * f, yy = 44 - 7 * f + 4 * f * (1 - f);
const x = Math.round(X(u, yy)), y = Math.round(Y(yy));
L.p(x, y, astro_q(R.web, 0.5 * lit(x, y))).p(x, y + 1, astro_q(R.web, 0.22 * lit(x, y)));
}
{ const [vx, vy] = pt(-19, 42); L.rect(Math.round(vx), Math.round(vy), 3, 2, astro_q(R.steel, 0.5 * lit(vx, vy))).p(Math.round(vx), Math.round(vy), astro_q(R.steel, 0.9 * lit(vx, vy))); }
for (let y = 42; y <= 47; y++) for (let u = -10; u <= 11; u++) {
const du = (u - 0.5) / 10.5, w = Math.abs(du);
if (w > 1 || (y === 47 && w > 0.85)) continue;
const x = Math.round(X(u, y)), yy = Y(y);
let v = y === 42 ? 0.7 - du * 0.14 : y === 43 ? 0.5 : y === 47 ? 0.12 : 0.34 - du * 0.1 - (y - 44) * 0.04;
if (w > 0.9) v -= 0.1;
if (Math.abs(u - 8) < 1 && y >= 43 && y <= 45) v = y === 43 ? 0.85 : 0.4;
L.p(x, yy, astro_q(R.steel, v * lit(x, yy), x, yy, 0.4));
}
for (const [ua, ya, ub, yb] of [[-4, 45, 11, 58], [-6, 45, -11, 49]]) {
const n = Math.max(Math.abs(ub - ua), Math.abs(yb - ya));
for (let k = 0; k <= n; k++) {
const f = k / n, u = ua + (ub - ua) * f, yy = ya + (yb - ya) * f;
for (let i = -1; i <= 1; i++) {
const x = Math.round(X(u, yy)), y = Math.round(Y(yy)) + i;
L.p(x, y, astro_q(R.web, (i === -1 ? 0.6 : i === 0 ? 0.4 : 0.14) * lit(x, y), x, y));
}
}
}
for (let y = 57; y < 66; y++) for (let u = 11; u <= 15; u++) {
const x = Math.round(X(u, y)), yy = Y(y);
let v = y === 57 ? 0.74 : u === 15 ? 0.14 : 0.44 - (u - 11) * 0.04;
if (y === 65) v = 0.12;
L.p(x, yy, astro_q(R.steel, v * lit(x, yy), x, yy, 0.4));
}
{ const x = Math.round(X(15, 60)); L.p(x, Y(60), astro_CR[2]).p(x, Y(61), astro_CR[3]); }
for (let y = 86; y < 90; y++) for (let x = Math.floor(X(-14, y)); x <= X(14, y) + 2; x++) {
const yy = Y(y); if (!M.g(x, yy)) continue;
L.p(x, yy, astro_q(R.web, (y === 86 ? 0.6 : y === 89 ? 0.14 : 0.38) * lit(x, yy), x, yy));
}
{ const bx = Math.round(X(9, 87)); L.rect(bx, Y(86), 3, 4, astro_q(R.steel, 0.5 * lit(bx, 86))).p(bx, Y(86), astro_q(R.steel, 0.85 * lit(bx, 86))).p(bx + 2, Y(89), R.steel[2]); }
for (let y = 88; y < 97; y++) for (let u = -8; u < -2; u++) { const x = Math.round(X(u, y)), yy = Y(y); L.p(x, yy, astro_q(R.web, (u === -8 ? 0.56 : y === 88 ? 0.5 : 0.3) * lit(x, yy), x, yy)); }
for (let y = 82; y < 88; y++) for (let u = -7; u < -4; u++) { const x = Math.round(X(u, y)), yy = Y(y); L.p(x, yy, astro_q(R.steel, (y === 82 ? 0.8 : u === -7 ? 0.62 : u === -5 ? 0.2 : 0.42) * lit(x, yy), x, yy)); }
{ const x = Math.round(X(-7, 84)); L.rect(x, Y(84), 3, 1, R.hazard[6]).p(x, Y(84), R.hazard[7]); }
{
const a = 0.5 * s, bend = 0.18 + 0.55 * Math.max(0, s);
const S = pt(-1, 53), E = [S[0] + 21 * Math.sin(a), S[1] + 21 * Math.cos(a)], Wr = [E[0] + 16 * Math.sin(a + bend), E[1] + 16 * Math.cos(a + bend)];
const ca = [S[0] - 4 * Math.cos(a), S[1] + 6], cb = [E[0] - 3 * Math.cos(a) - 1, E[1] - 2];
L.line(ca[0], ca[1], cb[0], cb[1], astro_q(R.web, 0.34 * lit(ca[0], ca[1]))).line(cb[0], cb[1], cb[0] + 1, cb[1] + 6, astro_q(R.web, 0.26 * lit(cb[0], cb[1])));
astro_tube(L, S, E, 7, 6, (x, y, k, t) => {
let v = k > 0.35 ? 0.74 : k > -0.25 ? 0.46 : 0.2;
if (Math.abs(t - 0.5) < 0.05) v = 0.16;
if (k > 0.35 && astro_hash(x, y, 51) < 0.12) v -= 0.18;
return astro_q(R.steel, v * lit(x, y), x, y, 0.4);
});
const pa = [S[0] + (E[0] - S[0]) * 0.5 + 2, S[1] + (E[1] - S[1]) * 0.5], pb = [E[0] + (Wr[0] - E[0]) * 0.4 + 1.5, E[1] + (Wr[1] - E[1]) * 0.4];
L.line(pa[0], pa[1], pb[0], pb[1], astro_q(R.steel, 0.95 * lit(pa[0], pa[1]))).line(pa[0] + 1, pa[1], pb[0] + 1, pb[1], astro_q(R.steel, 0.36 * lit(pa[0], pa[1])));
astro_tube(L, E, Wr, 7, 6, (x, y, k, t) => {
let v = k > 0.4 ? 0.8 : k > -0.3 ? 0.48 : 0.18;
if (Math.abs(t - 0.42) < 0.04) v = 0.18;
if (t > 0.9) v = k > 0 ? 0.5 : 0.24;
if (k > 0.4 && astro_hash(x, y, 52) < 0.1) v -= 0.2;
return astro_q(R.steel, v * lit(x, y), x, y, 0.4);
});
L.ell(E[0] + 0.5, E[1] + 0.5, 3.6, 3.6, astro_q(R.steel, 0.28 * lit(E[0], E[1])));
L.ell(E[0] + 0.2, E[1] + 0.2, 1.8, 1.8, astro_q(R.steel, 0.6 * lit(E[0], E[1])));
L.p(E[0] - 1, E[1] - 1, astro_q(R.steel, 1.0 * lit(E[0], E[1])));
const fx = Wr[0] + 3 * Math.sin(a + bend), fy = Wr[1] + 3 * Math.cos(a + bend);
for (let y = Math.floor(fy - 4); y <= fy + 4; y++) for (let x = Math.floor(fx - 4); x <= fx + 4; x++) {
const dx = (x + 0.5 - fx) / 3.4, dy = (y + 0.5 - fy) / 3.6; if (dx * dx + dy * dy > 1) continue;
let v = 0.5 - dx * 0.2 - dy * 0.25;
if (dx * dx + dy * dy > 0.6 && dx + dy > 0.3) v = 0.16;
if (Math.abs(dy - 0.15) < 0.14 && dx > -0.3) v = 0.14; // the line of the curled fingers
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
}
const [ax0, ay] = pt(-1, 51), ax = ax0 + Math.round(s);
for (let y = Math.floor(ay - 6); y <= ay + 6; y++) for (let x = Math.floor(ax - 6); x <= ax + 6; x++) {
const dx = (x + 0.5 - ax) / 6, dy = (y + 0.5 - ay) / 6, d = dx * dx + dy * dy;
if (d > 1) continue;
let v = 0.5 - dx * 0.2 - dy * 0.2;
if (d > 0.7) v = dx + dy < 0 ? 0.78 : 0.18;
if (d < 0.2) v = 0.24;
if (d < 0.05) v = 0.74;
L.p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
}
}
astro_rim(L, cx, 97, 0.36);
L.outlineSel(0.7, C.ink);
return L;
}
function astro_helmetAt(L, G, hx, hy, turn, inside, under) {
const R = astro_R, C = astro_C, rx = 11.5, ry = 10.5;
hx = Math.round(hx); hy = Math.round(hy);
if (hx - 14 >= L.w || hx + 14 < 0) return;
const X0 = hx - 14, Y0 = hy - 12, M = Layer(30, 26);
const p = (x, y, c) => M.p(x - X0, y - Y0, c), g = (x, y) => M.g(x - X0, y - Y0);
const lamp = (x, y) => astro_lamp(G, x, y, 90), lit = (x, y) => 0.6 + lamp(x, y) * 1.2;
const tt = turn + 1 / 3, vcx = hx - 2.5 + tt * 6.75, vrx = 8 - Math.max(0, tt) * 2.2;
for (let y = Math.floor(hy - ry); y <= hy + 12; y++) for (let x = Math.floor(hx - rx - 1); x <= hx + rx + 1; x++) {
const dx = (x + 0.5 - hx) / rx, dy = (y + 0.5 - hy) / ry, d = dx * dx + dy * dy;
if (y < hy + 9 && d > 1) continue;
if (y >= hy + 9) {
if (Math.abs(dx) > 0.96) continue;
const v = y === hy + 9 ? 0.72 : y === hy + 12 ? 0.16 : 0.44 - dx * 0.12;
if (under && y > hy + 9 && Math.abs(dx) < 0.74) { p(x, y, y === hy + 10 ? R.suit[2] : R.suit[1]); continue; }
p(x, y, astro_q(R.steel, v * lit(x, y), x, y, 0.4));
continue;
}
const nz = Math.sqrt(Math.max(0, 1 - d));
const vx = (x + 0.5 - vcx) / vrx, vy = (y + 0.5 - (hy + 1)) / 6, vd = vx * vx + vy * vy;
if (vd <= 1) {
let c = astro_q(R.hull, 0.08 + (1 - vd) * 0.08, x, y, 0.5);
const band = vy + vx * vx * 0.6;
if (band > -0.66 && band < -0.42 && vx < 0.5) c = mix(c, '#7a8a98', 0.5);
if (Math.abs(vx - 0.4) < 0.15 && Math.abs(vy + 0.02) < 0.15) c = mix(c, R.plW[10], 0.55);
if (vd > 0.8) c = astro_q(R.steel, 0.2 * lit(x, y), x, y);
p(x, y, c);
continue;
}
const li = Math.max(0, -dx * 0.55 - dy * 0.6 + nz * 0.45);
let v = 0.2 + li * 0.66;
if (astro_hash(x, y, 31) < 0.07) v -= 0.12;
if (d > 0.86) v -= 0.08;
p(x, y, astro_q(R.bone, v * lit(x, y) * 0.92, x, y, 0.5));
}
for (let x = hx - 9; x <= hx + 10; x++) { const y = hy - 8 + Math.round(Math.pow((x - hx) / 11, 2) * 4); const c = g(x, y); if (c && x > hx - 7) p(x, y, astro_q(R.suit, 0.6 * lit(x, y))); }
const lx = hx + 8 - Math.round(Math.max(0, tt) * 7);
M.rect(lx - X0, hy - 3 - Y0, 3, 2, R.steel[5]).p(lx - X0, hy - 3 - Y0, R.steel[9]);
for (let y = Math.floor(hy - ry); y < hy + 9; y++) for (let x = Math.ceil(hx + rx + 1); x >= hx; x--) { const c = g(x, y); if (c) { p(x, y, mix(c, C.rim, 0.4)); break; } }
if (!inside) { L.put(M, X0, Y0); return; }
for (let y = 0; y < M.h; y++) for (let x = 0; x < M.w; x++) { const c = M.d[y * M.w + x]; if (c && inside(X0 + x, Y0 + y)) L.p(X0 + x, Y0 + y, c); }
}
const astro_TUG = {
side: [
'.......o.........................',
'.......o..oooooo.................',
'.....ooGooGGGGGGoo...............',
'....oGGGGGGWWoWWWGoooooooooooo...',
'...oGGGGGGWWWoWWWWgGGGGGGGGGGGoo.',
'..oGgggggwwwwowwwwggggggggggggggo',
'.oGgRRRRRRRRRRRRRRRRRRRRRRRRRRgoEo',
'oGgYrYrYrrrrrrrrrrrrrrrrrrrrrrgoEEo',
'oggkkkkkkkkkkkkkkkkkkkkkkkkkkkkoEo',
'.okkkkkkkkkkkkkkkkkkkkkkkkkkkkoo.',
'..ooSoooooSoooooooooooooooooooo..',
'...oSo...oSo.....................',
'....oSSSSSo......................',
],
turn: [
'.......o..................',
'.......o.ooooo............',
'.....ooGoGGGGGoo..........',
'...ooGGGGGGGGGGGoooooooo..',
'..oWWWWoWWGgGGGGGGGGGGGGo.',
'.oWWWWWoWWGgggggggggggggGo',
'oFFFFFFFFFFgRRRRRRRRRRRRgoEo',
'oFfYfYfYfFFgrrrrrrrrrrrrgoEEo',
'oFfffffffffgkkkkkkkkkkkkkoEo',
'.oFfffffffFkkkkkkkkkkkkkoo.',
'..oFFSFFFSFooooooooooooo..',
'...ooSo.oSo...............',
'.....oSSSo................',
],
};
function astro_tug(L, G, glass, e) {
if (e < 0 || e >= 1000) return;
const R = astro_R, W = L.w, cx = G.cx;
const put = (x, y, c) => { if (x >= 0 && x < W && y >= 0 && glass[y * W + x]) L.p(x, y, c); };
const xa = G.wx1 + 16, xb = cx + 30, xc = cx + 24, xd = G.wx0 - 40;
let x, y, spr, thrust = 0, retro = -1;
if (e < 640) { const s = e / 640, k = 1 - (1 - s) * (1 - s); x = xa + (xb - xa) * k; y = 41 + 6 * k; spr = 'side'; thrust = s < 0.55 ? 1 : 0; }
else if (e < 780) { const s = (e - 640) / 140; x = xb + (xc - xb) * s; y = 47 + s; spr = e < 710 ? 'side' : 'turn'; retro = e - 640; }
else { const s = (e - 780) / 220, k = s * s; x = xc + (xd - xc) * k; y = 48 + 14 * k; spr = 'turn'; thrust = 1; }
const map = astro_TUG[spr], w = Math.max(...map.map(r => r.length)), h = map.length, x0 = Math.round(x - w / 2), y0 = Math.round(y - h / 2);
const pal = {
o: '#0b0a0f', G: R.steel[11], g: R.steel[8], k: R.steel[4], R: R.suit[12], r: R.suit[9], W: '#e0b46c', w: '#9c7040', F: R.steel[12],
f: R.steel[9], Y: R.hazard[7], S: R.steel[10], E: R.steel[3],
};
map.forEach((row, j) => { for (let i = 0; i < w; i++) { const c = pal[row[i]]; if (c) put(x0 + i, y0 + j, c); } });
put(x0 + (spr === 'side' ? 11 : 3), y0 + (spr === 'side' ? 3 : 4), '#f4dca4'); // the window's bright corner
if (astro_mod(e, 420) < 120) put(x0 + w - 4, y0 + 2, '#d85a50'); // a red light on the tail
if (thrust) {
const n = 2 + (Math.floor(e / 70) & 1);
const ex = x0 + map[7].lastIndexOf('E') + 1;
for (let k = 0; k < n; k++) { put(ex + k, y0 + 7, k === 0 ? '#f4e2b8' : k === 1 ? '#d8a868' : '#a06c40'); if (k < 2) { put(ex + k, y0 + 6, k === 0 ? '#d8a868' : '#7a5236'); put(ex + k, y0 + 8, k === 0 ? '#d8a868' : '#7a5236'); } }
}
if (retro >= 0) {
const k = retro / 140, d = 2 + Math.round(k * 7);
for (const [dx, dy] of [[0, 0], [-1, -1], [-1, 1], [-3, 0], [-2, -2]]) put(x0 - d + dx, y0 + 7 + dy, k < 0.5 ? '#aab4bc' : '#6c767e');
}
}
function astro_airFx(L, G, glass, P, bd) {
const e = P.ent, W = L.w, d = L.d, door = astro_door(G);
const tabs = astro_memo(`bgt|${W}|${L.h}`, () => ({}));
const tint = (i, c, step, lv) => {
if (d[i] !== bd[i]) return astro_tint(d[i], c, step, lv);
const T = tabs[c] || (tabs[c] = []), A = T[lv] || (T[lv] = new Array(W * L.h));
return A[i] || (A[i] = astro_tint(bd[i], c, step, lv));
};
if ((e >= 1010 && e < 1040) || (e >= 1075 && e < 1100)) for (let x = G.LX - 21; x <= G.LX + 21; x++) L.p(x, 2, '#7d8b92').p(x, 3, '#5d6a72');
if (e >= 1000 && e < 2300) for (let k = 0; k < 12; k++) {
const t0 = 1000 + astro_hash(k, 1, 71) * 250, v = 0.014 + astro_hash(k, 2, 71) * 0.012, x0 = astro_hash(k, 3, 71) * W;
const tt = e - t0; if (tt < 0) continue;
const y = Math.round(9 + tt * v), x = Math.round(x0 + Math.sin(tt / 260 + k) * 2);
if (y < 95) L.p(x, y, k & 1 ? '#7a8088' : '#5a6068');
}
if (e >= 1080 && e < 2650) {
const I = Math.min(1, (e - 1080) / 120, (2650 - e) / 250), th = (e - 1080) / 640 * 2 * Math.PI, c = Math.cos(th), sn = Math.sin(th);
const xh = c > 0.15 ? door.x + 46 * sn / c : null, flash = c < -0.55 ? (-c - 0.55) * 2.2 : 0;
const x0 = Math.max(0, Math.floor(door.x - 60)), x1 = Math.min(W, Math.ceil(door.x + 240));
for (let x = x0; x < x1; x++) {
const ad = x > door.x ? x - door.x : door.x - x;
let kx = 0.1 * Math.exp(-ad / 50) + flash * 0.14 * Math.exp(-ad / 80);
if (xh !== null) { const bw = 9 + 0.3 * Math.abs(xh - door.x), q = (x - xh) / bw; kx += 0.75 * Math.exp(-q * q) * Math.exp(-ad / 170); }
kx *= I;
if (kx < 0.006) continue; // (the dither thins it out to nothing)
for (let y = 0; y < 96; y++) {
const i = y * W + x; if (glass[i] || !d[i]) continue;
const k = kx * (y < 10 ? 0.55 + y * 0.045 : y > 86 ? 1 - (y - 86) * 0.05 : 1);
let lv = (k * 15.385 + astro_B4[((y & 3) << 2) | (x & 3)] * 0.0625) | 0; if (lv > 5) lv = 5;
if (lv > 0) d[i] = tint(i, '#e0962e', 0.065, lv);
}
}
if (door.vis) { const on = c > 0.3 || flash > 0; L.rect(door.x - 2, 10, 4, 2, on ? '#f0b458' : '#8a5a24').p(door.x - 2, 10, on ? '#ffe0a0' : '#b07a36'); }
}
if (e >= 1100 && e < 3000) for (let k = 0; k < 40; k++) {
const tb = 1100 + astro_hash(k, 4, 73) * 700, life = 1000 + astro_hash(k, 5, 73) * 800, tt = e - tb;
if (tt < 0 || tt > life) continue;
const ts = tt / 1000, vx = 70 + astro_hash(k, 6, 73) * 170, f = tt / life;
const x = door.x + 4 + vx * (1 - Math.exp(-ts * 2)) / 2, y = 78 + astro_hash(k, 7, 73) * 16 - (6 + astro_hash(k, 8, 73) * 16) * ts;
const r = Math.min(9, 2.5 + astro_hash(k, 9, 73) * 2 + ts * 5), a = 0.34 * (1 - f) * Math.min(1, tt / 80);
for (let py = Math.floor(y - r); py <= y + r; py++) for (let px = Math.floor(x - r); px <= x + r; px++) {
if (px < 0 || px >= W || py < 0 || py > 99) continue;
const dd = ((px + 0.5 - x) ** 2 + (py + 0.5 - y) ** 2) / (r * r); if (dd > 1) continue;
const kk = a * (1 - dd * 0.75); let lv = (kk * 14.286 + astro_B4[((py & 3) << 2) | (px & 3)] * 0.0625) | 0; if (lv > 4) lv = 4;
const i = py * W + px; if (lv > 0 && d[i]) d[i] = tint(i, '#b2bcc2', 0.07, lv);
}
}
if (P.hiss >= 0 && P.helm) {
const k = P.hiss / 160;
for (let i = 0; i < 6; i++) {
const sd = i & 1 ? 1 : -1, j = i >> 1, x = Math.round(P.helm.x + sd * (13 + k * 7 + j * 2)), y = Math.round(P.helm.y + 10 - k * 5 - j);
L.p(x, y, k < 0.55 ? '#c2cace' : '#7e888e');
}
}
}
const astro_tints = new Map();
function astro_tint(c, tint, step, lv) {
let T = astro_tints.get(tint); if (!T) { T = new Map(); astro_tints.set(tint, T); }
let a = T.get(c); if (!a) { if (T.size > 30000) T.clear(); a = []; T.set(c, a); }
return a[lv] || (a[lv] = mix(c, tint, step * lv));
}
function astro_paintIn(dst, part, dx, dy, inside) {
const { xs, ys, col } = part, w = dst.w, h = dst.h;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x >= 0 && y >= 0 && x < w && y < h && inside(x, y)) dst.d[y * w + x] = col[k]; }
}
function astro_hatchIn(G) {
const cxh = astro_door(G).x, y0 = 24;
return (x, y) => {
const ax = (x + 0.5 - cxh) / 20, ay = (y0 + 20 - y - 0.5) / 20, j = y - y0;
return ax < 0.78 && ax > -0.78 && (j >= 20 || ax * ax + ay * ay < 0.62) && y < 93;
};
}
function astro_hatchOpen(L, G, bd, e) {
const door = astro_door(G);
if (!door.vis) return;
const o = e < 1050 ? 0 : e < 1200 ? astro_ease((e - 1050) / 150) : e < 2500 ? 1 : e < 2800 ? 1 - astro_ease((e - 2500) / 300) : 0;
if (o <= 0) return;
const R = astro_R, W = L.w, x0 = door.x - 20, y0 = 24, cxh = door.x, gp = o * 15.6;
const inner = (x, y) => {
const ax = (x + 0.5 - cxh) / 20, ay = (y0 + 20 - y - 0.5) / 20, j = y - y0;
return ax < 0.78 && ax > -0.78 && (j >= 20 || ax * ax + ay * ay < 0.62) && y < 93;
};
for (let y = y0; y < 93; y++) for (let x = Math.max(0, x0); x < Math.min(W, x0 + 40); x++) {
if (!inner(x, y)) continue;
const dx = x + 0.5 - cxh;
if (Math.abs(dx) < gp) {
const ax = Math.abs(dx) / 15.6;
let v = 0.5 - 0.22 * ax * ax - 0.22 * (y - 30) / 62;
if (y < 31 && ax < 0.5) v = 0.9; // the strip light in its ceiling
if (astro_mod(y - 28, 10) === 0) v -= 0.12; else if (astro_mod(y - 28, 10) === 1) v += 0.06; // ribs
if (ax > 0.82) v -= 0.12;
if (y > 85) v = y === 86 ? 0.44 : 0.2; // the deck
L.p(x, y, astro_q(R.steel, Math.max(0.08, v), x, y, 0.4));
} else {
const xs = Math.round(x - Math.sign(dx) * gp);
let c = inner(xs, y) ? bd[y * W + xs] : null;
if (Math.abs(dx) - gp < 1) c = R.steel[2]; // the halves' leading edges
if (c) L.p(x, y, c);
}
}
}
function astro_shudder(L, e) {
const s = e >= 1000 && e < 1150 ? astro_at(e, [[1000, 1], [1040, -1], [1080, 1], [1115, 0]]) : 0;
if (!s) return;
const W = L.w, H = L.h, d = L.d;
if (s > 0) for (let y = H - 1; y > 0; y--) for (let x = 0; x < W; x++) d[y * W + x] = d[(y - 1) * W + x];
else for (let y = 0; y < H - 1; y++) for (let x = 0; x < W; x++) d[y * W + x] = d[(y + 1) * W + x];
}
function astro_doorGeo(W, H) {
return astro_memo(`door|${W}|${H}`, () => {
const R = astro_R, cl = (v, a, b) => Math.max(a, Math.min(b, v));
const m = Math.min(W, H), sy = Math.round(H * 0.5), th = cl(Math.round(m * 0.045), 3, 8), tp = cl(Math.round(W / 6), 12, 40);
const hb = cl(Math.round(m * 0.07), 5, 14), rh = cl(Math.round(H / 6), 14, 44), kick = Math.round(H * 0.88);
const cxm = W / 2, lr = cl(Math.round(m * 0.1), 7, 18), ly = sy - Math.round(th / 2);
const seam = new Int16Array(W);
for (let x = 0; x < W; x++) {
const u = Math.abs(x + 0.5 - cxm), ph = (u % tp) / tp;
const prof = ph < 0.4 ? -1 : ph < 0.5 ? -1 + (ph - 0.4) * 20 : ph < 0.9 ? 1 : 1 - (ph - 0.9) * 20;
seam[x] = sy + Math.round(prof * th / 2);
}
const top = new Array(W * H).fill(null), bot = new Array(W * H).fill(null);
const lightY = (y) => 1.12 - 0.3 * (y / H); // the light from above, falling off down the door
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const s = seam[x], isTop = y < s, i = y * W + x;
const de = isTop ? s - 1 - y : y - s; // cells from the meeting edge
const g = astro_hash(x >> 1, y >> 2, 801);
let v, ramp = R.steel;
if (de < hb) {
if (de === 0) v = isTop ? 0.16 : 0.86;
else if (de === hb - 1) v = isTop ? 0.62 : 0.14;
else { ramp = R.hazard; const sp = hb < 9 ? 8 : 12, st = astro_mod(x + (isTop ? -y : y), sp) < sp / 2; v = st ? 0.62 + (g < 0.12 ? -0.2 : 0) : 0.12; }
} else if (!isTop && y >= kick) {
v = y === kick ? 0.6 : y === kick + 1 ? 0.12 : 0.22; // the kick plate, plain
} else {
const ry = isTop ? y : y - (sy + th + hb), rp = astro_mod(ry, rh);
v = 0.4 + (g - 0.5) * 0.06;
if (rp < 4) v = rp === 0 ? 0.74 : rp === 1 ? 0.54 : rp === 2 ? 0.42 : 0.12; // a rib, lit on top
else if (rp === 4) v = 0.24; // its shadow
else if (rp === 5) v = 0.32;
const px = astro_mod(Math.round(x - cxm) + 10000, Math.max(24, Math.round(W / 4)));
if (rp >= 4 && px === 0) v = 0.14; else if (rp >= 4 && px === 1) v = 0.56;
if (rp >= 6 && astro_hash(x, y >> 1, 802) < 0.005) v += 0.14; // a few scratches
if (rp === 2 && astro_mod(x, 9) === 4) v = 0.86; // rivets along the rib
if (rp === 3 && astro_mod(x, 9) === 4) v = 0.06;
}
const c = astro_q(ramp, Math.max(0, Math.min(1, v * lightY(y))), x, y, 0.25);
if (isTop) top[i] = c; else bot[i] = c;
}
for (let y = ly - lr - 1; y <= ly + lr + 1; y++) for (let x = Math.floor(cxm - lr - 1); x <= cxm + lr + 1; x++) {
if (x < 0 || x >= W || y < 0 || y >= H) continue;
const dx = x + 0.5 - cxm, dy = y + 0.5 - ly, d = Math.hypot(dx, dy);
if (d > lr + 0.5) continue;
let v;
if (d > lr - 0.6) v = 0.12;
else if (d > lr - 3) v = 0.62 - (dx + dy) / lr * 0.22; // the ring, lit on its upper left
else if (d > lr - 4) v = 0.1;
else if (Math.abs(dx) < 1.2 || Math.abs(dy) < 1.2) v = 0.5 - dy / lr * 0.2; // spokes
else v = 0.16;
if (d < 3.2) v = d < 2.2 ? 0.2 : 0.7; // the hub, the lamp sits in it
const c = astro_q(R.steel, v, x, y, 0.3), i = y * W + x;
if (y < seam[x]) top[i] = c; else bot[i] = c;
}
return { top, bot, seam, sy, th, hb, lr, ly, cxm };
});
}
function door_astro(W, H, p) {
p = Math.max(0, Math.min(1, p));
const out = Layer(W, H);
if (p >= 1) return out;
const D = astro_doorGeo(W, H), R = astro_R, d = out.d;
const g = p <= 0.2 ? 0 : 1 - Math.pow((1 - p) / 0.8, 2);
const bounce = p < 0.2 && p > 0.12 ? Math.round(2 * Math.sin(Math.PI * (0.2 - p) / 0.08)) : 0;
const jd = p < 0.12 && p >= 0.06 ? (p < 0.09 ? 1 : -1) : 0; // the judder as they land
const offT = -Math.round(g * (D.sy + D.th + 2)) - bounce + jd, offB = Math.round(g * (H - D.sy + D.th + 2)) + bounce + jd;
for (let y = 0; y < H; y++) {
const st = y - offT, sb = y - offB, row = y * W;
for (let x = 0; x < W; x++) {
let c = null;
const s1 = offT > 0 && st < 0 ? 0 : st, s2 = offB < 0 && sb >= H ? H - 1 : sb; // the judder never opens a gap at the screen's edges
if (s1 >= 0 && s1 < H) c = D.top[s1 * W + x];
if (!c && s2 >= 0 && s2 < H) c = D.bot[s2 * W + x];
if (!c && st >= H) c = D.top[(H - 1) * W + x]; // the top leaf's foot never leaves a gap above the screen
d[row + x] = c;
}
}
if (g === 0) for (let x = 0; x < W; x++) for (let y = D.seam[x] + offT; y < D.seam[x] + offB; y++) if (y >= 0 && y < H && !d[y * W + x]) d[y * W + x] = '#05060a';
const k = p < 0.06 ? 1 : p < 0.1 ? (0.1 - p) / 0.04 : 0;
if (k > 0 && g === 0) for (const f of [0.2, 0.8]) {
const bx = Math.round(W * f) - 1, y0 = D.seam[bx] + offT - D.hb - 2, len = D.hb + 2 + Math.round(k * D.hb);
for (let y = y0; y < y0 + len; y++) for (let i = 0; i < 4; i++) if (y >= 0 && y < H && bx + i >= 0 && bx + i < W) d[y * W + bx + i] = i === 0 ? R.steel[11] : i === 3 ? R.steel[2] : R.steel[7];
if (y0 + len < H) for (let i = 0; i < 4; i++) d[(y0 + len) * W + bx + i] = R.steel[1];
}
if (g < 0.5) {
const lx = Math.round(D.cxm) - 1, ly = D.ly - 1 + offT;
const c = k >= 1 ? ['#e04050', '#ff8a94'] : ['#c8862a', '#f0c070'];
for (const [dx, dy, j] of [[0, 0, 1], [1, 0, 0], [0, 1, 0], [1, 1, 0]]) { const x = lx + dx, y = ly + dy; if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = c[j]; }
}
if (p > 0.1 && p < 0.34) {
const kk = (p - 0.1) / 0.24, rs = rnd(911), n = 8 + Math.round(W / 14);
for (let i = 0; i < n; i++) {
const x = Math.round(rs() * W), drift = (rs() - 0.5) * 8 * kk, y = Math.round(D.sy + (offT + offB) / 2 + drift + (rs() - 0.5) * 3);
if (x < 0 || x >= W || y < 0 || y >= H || rs() < kk * 0.8) continue;
d[y * W + x] = rs() < 0.5 ? '#8a96a0' : '#5c6670';
}
}
return out;
}
function astro_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
const astro_kq = (ramp, v, x, y, d = 0) => astro_q(ramp, Math.max(0, Math.min(1, v)), x, y, d);
function astro_kWall() {
const R = astro_R, N = 48;
return astro_kp(N, N, (x, y) => {
const px = x % 24, py = y;
let v = 0.26 + (astro_hash(x >> 3, y >> 3, 811) - 0.5) * 0.04 + (x < 24 ? 0.01 : -0.01);
if (px === 0 || py === 0) v = 0.08; else if (px === 1 || py === 1) v = 0.36;
if ((px === 4 || px === 20) && (py === 4 || py === 43)) v = 0.46;
if ((px === 5 || px === 21) && (py === 5 || py === 44)) v = 0.1;
if (astro_hash(x, 0, 812) < 0.08 && py > 1 && py < 14) v -= 0.04; // streaks down from the seam
return astro_kq(R.hull, v, x, y, 0.3);
});
}
function astro_kTrim() {
const R = astro_R, w = 48, h = 10;
return astro_kp(w, h, (x, y) => {
if (y === 0) return R.steel[9];
if (y <= 4) {
const clamp = x % 24 < 3;
if (clamp) return astro_kq(R.steel, y === 1 ? 0.8 : y === 4 ? 0.16 : 0.5, x, y);
return astro_kq(R.steel, y === 1 ? 0.64 : y === 2 ? 0.46 : y === 3 ? 0.3 : 0.14, x, y);
}
if (y === 5) return R.steel[2];
if (y <= 8) return (x + y) % 8 < 4 ? astro_kq(R.hazard, 0.6, x, y) : R.hazard[1];
return R.hull[1];
});
}
function astro_kShelf() {
const R = astro_R, w = 32, h = 12;
return astro_kp(w, h, (x, y) => {
if (y === 11) return dith(x, y) ? R.hull[0] : null;
if (y === 10) return R.hull[0];
let v = y === 0 ? 0.84 : y === 1 ? 0.66 : y === 2 ? 0.6 : y === 3 ? 0.9 : y === 4 ? 0.2 : y === 9 ? 0.12 : 0.38 - (y - 5) * 0.03;
if (y <= 2 && astro_hash(x >> 2, y, 821) < 0.12) v -= 0.08; // scuffs on the top
if (y === 6 && (x === 6 || x === 22)) return R.steel[11];
if (y === 7 && (x === 6 || x === 22)) return R.steel[1];
if (x === 15 && y >= 5 && y <= 8) v = 0.14; // the seam between two lengths
return astro_kq(R.steel, v, x, y);
});
}
function astro_kSlot(on) {
const R = astro_R, N = 28, b = 6;
return astro_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (e === 0) return on ? R.steel[6] : R.steel[1];
if (e < b) {
const tl = (x < N / 2 && ex === e) || (y < N / 2 && ey === e);
let v = e === 1 ? (tl ? 0.72 : 0.22) : e === b - 1 ? (tl ? 0.12 : 0.5) : 0.4;
if (ex < 9 && ey < 9 && e >= 1 && e < b - 1) { v += 0.12; if ((ex === 3 && ey === 3)) return on ? '#d8a050' : R.steel[11]; }
return astro_kq(R.steel, v + (on ? 0.14 : 0), x, y);
}
if (on && e === b) return astro_mixq(R.web[3], astro_CRL, 0.45);
if (on && e === b + 1) return astro_mixq(R.web[2], astro_CRL, 0.18);
return (x + y * 2) % 5 === 0 ? R.web[2] : R.web[1];
});
}
function astro_kTag() {
const w = 16, h = 12, pap = ['#e6dfcf', '#d4ccba', '#bdb4a0', '#9a9080', '#6e665a'];
return astro_kp(w, h, (x, y) => {
if (x === w - 1 && y === 0) return null; // the worn corner
if (x === 0 || y === h - 1) return pap[4];
if (x <= 3) return y === 0 ? '#b2683e' : x === 3 ? '#6a3220' : (x + y) % 3 === 0 ? '#7e3a24' : '#9a4a2c';
if (y === 0) return pap[0];
if (x === w - 1) return pap[3];
if (y === h - 3 && x > 5 && x < w - 2 && x % 2 === 0) return pap[3];
return (x * 5 + y * 3) % 13 === 0 ? pap[2] : pap[1];
});
}
function astro_kCase() {
const R = astro_R, N = 48;
return astro_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (e === 0) return R.steel[1];
if (ex <= 11 && ey <= 11 && ex + ey <= 15 && e <= 7) {
if ((ex === 4 && ey === 6) || (ex === 6 && ey === 4)) return R.steel[12];
if ((ex === 5 && ey === 7) || (ex === 7 && ey === 5)) return R.steel[2];
if (ex + ey === 15) return R.steel[2];
return astro_kq(R.steel, 0.56 + (y < N / 2 ? 0.1 : -0.06) + (e === 1 ? 0.16 : 0), x, y);
}
if (e <= 5) return astro_kq(R.steel, (e === 1 ? 0.66 : e === 5 ? 0.12 : 0.4) + (y <= 5 ? 0.1 : y >= N - 6 ? -0.08 : 0), x, y);
if (e === 6) return '#9aa6ac'; // the glass lid's edge
if (e === 7) return R.hull[2];
const sheen = (x - y) > 6 && (x - y) < 9;
return sheen ? R.hull[4] : (x + y * 2) % 5 === 0 ? R.web[2] : R.web[1];
});
}
function astro_kPanel() {
const R = astro_R, N = 48;
return astro_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey), tl = (ex === e && x < N / 2) || (ey === e && y < N / 2);
if (e === 0) return R.steel[1];
if ((ex === 5) && (ey === 5)) return R.steel[11];
if ((ex === 5) && (ey === 6)) return R.steel[2];
if (e <= 3) return astro_kq(R.steel, e === 1 ? (tl ? 0.7 : 0.24) : 0.44 + (y < 4 ? 0.08 : 0), x, y);
if (y === 4 && ex > 9) return x % 6 === 0 ? '#c08a40' : R.steel[3]; // the status strip, one amber lamp in six
if (e === 4) return tl ? R.steel[1] : R.steel[6]; // the inset steps down
return (x * 3 + y) % 7 === 0 ? R.hull[3] : R.hull[2];
});
}
function astro_kTab(on) {
const R = astro_R, w = 24, h = 17;
const P = on ? [R.steel[3], '#e4e8ea', '#c6ccd0', '#b2b9be', '#7e868c'] : [R.steel[1], R.steel[8], R.steel[5], R.steel[4], R.steel[2]];
return astro_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y >= h - 2)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return P[0];
if (y === h - 2) return P[4]; // the lip
if (y === 1) return P[1];
if (x === 1) return P[1];
if (x === w - 2) return P[3];
return (x + y * 3) % 11 === 0 ? P[3] : P[2];
});
}
function astro_kBtn() {
const S = astro_R.suit, w = 24, h = 18;
return astro_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return '#1a0a08';
if ((x === 3 || x === w - 4) && (y === 3 || y === h - 7)) return '#e0aa7c';
if ((x === 3 || x === w - 4) && (y === 4 || y === h - 6)) return S[7];
if (y >= h - 4) return y === h - 4 ? S[8] : S[5]; // the lip
if (y === 1) return '#d9a072';
if (x === 1) return '#c88a58';
if (x === w - 2) return S[11];
return y < 6 ? '#c4834f' : S[13];
});
}
function kit_astro() {
return astro_memo('kit', () => ({
wall: { L: astro_kWall(), cut: 0 },
trim: { L: astro_kTrim(), cut: 0 },
shelf: { L: astro_kShelf(), cut: 0 },
slot: { L: astro_kSlot(0), cut: 8 },
slotOn: { L: astro_kSlot(1), cut: 8 },
tag: { L: astro_kTag(), cut: [3, 3, 3, 5] },
case: { L: astro_kCase(), cut: 14 },
panel: { L: astro_kPanel(), cut: 14 },
tab: { L: astro_kTab(0), cut: 6 },
tabOn: { L: astro_kTab(1), cut: 6 },
btn: { L: astro_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#d8e0e4', dim: '#8e99a1', title: '#e4b06a', price: '#1e1a1c', tab: '#c8d0d6', tabOn: '#15181d', btn: '#1a0b07', accent: '#8fc4c0' },
}));
}
function home_astro(W, H, where) {
return where === 'game' ? home_astro_game(W, H) : home_astro_menu(W, H);
}
const home_astro_cl = ((mx, mn) => (v, a, b) => mx(a, mn(b, v)))(Math.max, Math.min);
const home_astro_vn = ((floor, hash) => (x, y, s) => {
const xi = floor(x), yi = floor(y), xf = x - xi, yf = y - yi;
const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
})(Math.floor, astro_hash);
const home_astro_fbm = (x, y, s) => home_astro_vn(x, y, s) * 0.55 + home_astro_vn(x * 2.1, y * 2.1, s + 7) * 0.3 + home_astro_vn(x * 4.3, y * 4.3, s + 13) * 0.15;
const home_astro_tints = new Map();
const home_astro_tint = (c, to, k) => {
const key = c + to + k; let v = home_astro_tints.get(key);
if (v === undefined) { if (home_astro_tints.size > 30000) home_astro_tints.clear(); v = mix(c, to, k); home_astro_tints.set(key, v); }
return v;
};
const home_astro_neb = ((B, R, round) => (c, n, x, y, top = 7) => {
const f = n * top + ((B[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * 0.95, i = round(f);
return i <= 0 ? c : R[i > top ? top : i];
})(astro_B4, astro_R.neb, Math.round);
function home_astro_glow(L, cx, cy, rx, ry, col, k, skip) {
const { floor, ceil, sqrt } = Math, W = L.w, d = L.d, B = astro_B4, maps = [null, new Map(), new Map(), new Map()];
for (let y = floor(cy - ry); y <= ceil(cy + ry); y++) for (let x = floor(cx - rx); x <= ceil(cx + rx); x++) {
if (x < 0 || y < 0 || x >= W || y >= L.h) continue;
const i = y * W + x; if (!d[i] || (skip && skip(i))) continue;
const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, r = sqrt(dx * dx + dy * dy);
if (r >= 1) continue;
const lv = floor((1 - r) * 4 + (B[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.25);
if (lv > 0) { const m = maps[lv > 3 ? 3 : lv], c0 = d[i]; let c = m.get(c0); if (c === undefined) { c = mix(c0, col, (lv > 3 ? 3 : lv) * k); m.set(c0, c); } d[i] = c; }
}
}
function home_astro_planetGeo(W, H, PX, PY, PR, inSky, o = {}) {
const { sqrt, cos, sin, max, min, pow, asin, atan2, floor, ceil, round, hypot } = Math;
const R = astro_R, lv = o.light || [-0.62, -0.52, 0.58], k = o.k || 1, rk = o.rk || 0.86;
const sl = hypot(lv[0], lv[1], lv[2]), sx = lv[0] / sl, sy = lv[1] / sl, sz = lv[2] / sl;
const tilt = o.tilt !== undefined ? o.tilt : -0.3, ct = cos(tilt), st = sin(tilt), flat = o.flat || 0.27, r0 = 1.36, r1 = 2.02;
const ringAt = (x, y, out) => {
const dx = (x + 0.5 - PX) / PR, dy = (y + 0.5 - PY) / PR;
out.u = dx * ct + dy * st; out.v = -dx * st + dy * ct;
out.rr = sqrt(out.u * out.u + (out.v / flat) * (out.v / flat)); out.near = out.v > 0;
return out;
};
const gap = (rr) => rr > 1.74 && rr < 1.81;
const ringCol = (rg, x, y, kk) => {
const rr = rg.rr;
if (rr < r0 || rr > r1 || gap(rr)) return null;
const s = (rr - r0) / (r1 - r0);
let v = 0.58 + 0.14 * sin(s * 21) + 0.07 * sin(s * 53) - (s > 0.84 ? 0.18 : 0) - (s < 0.07 ? 0.16 : 0);
if (!rg.near && rg.u > -0.45 && rg.u < 1.65) v *= 0.32; // the planet's shadow on the rings behind it
return astro_q(R.ring, v * kk * rk, x, y, 0.6);
};
const ring = { d: new Array(W * H).fill(null) }, rIdx = [], dIdx = [], dLat = [], dLon = [], dLi = [], dHaze = [], dX = [], dY = [];
const ext = PR * r1 + 2, rg = {}, sh = {};
const x0 = max(0, floor(PX - ext)), x1 = min(W, ceil(PX + ext));
const y0 = max(0, floor(PY - ext)), y1 = min(H, ceil(PY + ext));
for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
if (!inSky(x, y)) continue;
const nx = (x + 0.5 - PX) / PR, ny = (y + 0.5 - PY) / PR, r2 = nx * nx + ny * ny;
ringAt(x, y, rg);
if (r2 <= 1) {
if (rg.near) { const c = ringCol(rg, x, y, k); if (c) { ring.d[y * W + x] = c; rIdx.push(y * W + x); continue; } }
const nz = sqrt(1 - r2), lam = nx * sx + ny * sy + nz * sz;
let li = o.hard ? (lam > 0 ? 0.3 + 0.7 * min(1, lam * o.hard) : 0) : pow(max(0, lam), 0.75) * (0.55 + 0.45 * pow(nz, 0.35));
ringAt(x - 1, y + 3, sh);
if (sh.near && sh.rr > r0 && sh.rr < r1 && !gap(sh.rr)) li *= 0.32;
li = max(li, (o.night || 0) * (0.5 + 0.5 * nz));
dIdx.push(y * W + x); dX.push(x); dY.push(y);
dLat.push(asin(max(-1, min(1, ny)))); dLon.push(atan2(nx, nz));
dLi.push(li * k);
dHaze.push(r2 > 0.84 && lam > 0.15 ? round(min(0.5, (r2 - 0.84) * 3.4 * lam) * 20) / 20 * (o.haze === undefined ? 1 : o.haze) : 0);
} else {
const c = ringCol(rg, x, y, 0.95 * k);
if (c) { ring.d[y * W + x] = c; rIdx.push(y * W + x); }
}
}
ring.idx = Int32Array.from(rIdx); ring.col = Array.from(ring.idx, i => ring.d[i]);
return { ring, idx: Int32Array.from(dIdx), xs: Int16Array.from(dX), ys: Int16Array.from(dY), lat: Float32Array.from(dLat), lon: Float32Array.from(dLon), li: Float32Array.from(dLi), haze: Float32Array.from(dHaze) };
}
function home_astro_rock(r, seed, k = 1) {
const { floor, sqrt, atan2, PI, max } = Math, R = astro_R, rr = rnd(seed), bumps = [rr(), rr(), rr(), rr(), rr()], out = [];
for (let y = floor(-r - 1); y <= r + 1; y++) for (let x = floor(-r - 1); x <= r + 1; x++) {
const dx = x + 0.5, dy = y + 0.5, a = atan2(dy, dx);
const rad = r * (0.8 + 0.2 * bumps[floor(((a + PI) / (2 * PI)) * 5) % 5]), d = sqrt(dx * dx + dy * dy);
if (d > rad) continue;
const lit = -(dx * 0.7 + dy * 0.7) / rad;
out.push([x, y, astro_q(R.ring, (0.07 + max(0, lit) * 0.42 + (d > rad - 1 && lit > 0.2 ? 0.18 : 0)) * k, x, y, 0.5)]);
}
return out;
}
function home_astro_mgeo(W, H) {
const { round, max, exp, sqrt } = Math, cl = home_astro_cl, cx = round(W / 2);
const NW = cl(round(W * 0.022), 3, 11); // the near girders at the screen's edges
const top = cl(round(H * 0.02), 2, 6); // the near beam across the top
const ceil = top + (H < 150 ? 10 : 13); // the ceiling's conduits end here
const deck = cl(round(H * 0.14), 12, 38);
const floor = H - deck;
const sideL = NW + cl(round(W * 0.106), 8, 52), sideR = NW + cl(round(W * 0.055), 7, 28);
const FR = 7, CH = 12;
const wx0 = sideL + FR, wx1 = W - sideR - FR;
const wy0 = ceil + 4 + FR, wy1 = max(wy0 + 14, floor - cl(round(H * 0.15), 12, 40));
const ww = wx1 - wx0, wh = wy1 - wy0, n = max(1, round(ww / 112)), MW = 6;
const mull = []; for (let k = 1; k < n; k++) mull.push(round(wx0 + ww * k / n - MW / 2));
const PR = cl(round(Math.min(wh * 0.3, W * 0.082)), 9, 38);
const PX = round(wx1 - max(PR * 1.05, ww * 0.1)), PY = round(wy0 + wh * 0.44);
const G = { W, H, cx, NW, top, ceil, deck, floor, sideL, sideR, FR, CH, wx0, wx1, wy0, wy1, ww, wh, mull, MW, PR, PX, PY };
G.LX = round(max(sideL * 0.6, W * 0.13)); G.LY = ceil - 3; G.RX = round(W * 0.86);
const lm = new Float32Array(W * H), LX = G.LX, LY = G.LY, RX = G.RX;
for (let y = 0; y < H; y++) {
const dy = (y + 0.5 - LY) * 1.1, dy2 = dy * dy, row = y * W;
const inner = y > wy0 + CH && y < wy1 - CH, ia = wx0 + CH, ib = wx1 - CH;
for (let x = 0; x < W; x++) {
const dx = x + 1 - LX, ex = x + 1 - RX, v = exp(-sqrt(dx * dx + dy2) * 0.01) + 0.4 * exp(-sqrt(ex * ex + dy2) / 70);
lm[row + x] = v;
if (inner && x > ia && x < ib - 1) lm[row + ++x] = v;
}
}
G.lm = lm;
G.lamp = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0.1 : lm[(y | 0) * W + (x | 0)];
G.hatch = sideL - NW >= 50 && floor - ceil >= 84 ? NW + 2 : -1;
return G;
}
const home_astro_inWin = (G, x, y, grow = 0) => {
const x0 = G.wx0 - grow, x1 = G.wx1 + grow, y0 = G.wy0 - grow, y1 = G.wy1 + grow, c = G.CH + grow * 0.6;
if (x < x0 || x >= x1 || y < y0 || y >= y1) return false;
const l = x - x0, r = x1 - 1 - x, t = y - y0, b = y1 - 1 - y;
return l + t >= c && r + t >= c && l + b >= c && r + b >= c;
};
function home_astro_menu(W, H) {
const G = home_astro_mgeo(W, H);
const glass = new Uint8Array(W * H);
for (let y = G.wy0; y < G.wy1; y++) for (let x = G.wx0; x < G.wx1; x++) if (home_astro_inWin(G, x, y)) glass[y * W + x] = 1;
const mullCol = new Uint8Array(W);
for (const m of G.mull) for (let i = -1; i <= G.MW; i++) mullCol[m + i] = 1;
const sky = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) if (glass[i] && !mullCol[i % W]) sky[i] = 1;
const L = Layer(W, H);
home_astro_mspace(L, G, sky);
const P = home_astro_planetGeo(W, H, G.PX, G.PY, G.PR, (x, y) => sky[y * W + x] === 1, {});
astro_paint(L, P.ring);
astro_paint(L, astro_planetDisc(P, 0));
home_astro_mmoon(L, G, sky);
const S = L.d.slice(); // the far plane alone, to find later what covers it
home_astro_mwall(L, G);
home_astro_mframe(L, G, glass);
home_astro_mpatch(L, G, sky);
home_astro_mcable(L, G);
home_astro_mdeck(L, G);
const before = L.d.slice();
const fx = home_astro_mprops(L, G);
home_astro_mrim(L, G, sky, before);
home_astro_mnear(L, G);
home_astro_mlights(L, G, glass);
const far = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) if (sky[i] && L.d[i] === S[i]) far[i] = 1;
return { base: L, fx: home_astro_mfx(G, L, far, P, fx) };
}
function home_astro_mspace(L, G, sky) {
const { exp, sqrt, max, min, round, abs } = Math, R = astro_R, W = G.W, d = L.d;
const sw = W * 0.2, pr9 = G.PR * 0.9, wide = G.wh * 0.26 + 12;
const { wx0, wx1, wy0, wy1, ww, wh, cx, PX, PY, PR } = G, void_ = R.void;
for (let y = wy0; y < wy1; y++) for (let x = wx0; x < wx1; x++) {
const i = y * W + x;
if (!sky[i]) continue;
const u = (x - wx0) / ww, mq = (x - cx) / sw, mid = exp(-mq * mq);
const dpx = x + 0.5 - PX, dpy = y + 0.5 - PY, dp = sqrt(dpx * dpx + dpy * dpy) - PR;
const val = 0.15 + 0.24 * exp(-max(0, dp) / pr9) - mid * 0.05;
let c = null;
const ny = (y - wy0) - (wh * 0.22 + (x - wx0) * 0.4), nq = ny / wide, uq = max(0, u - 0.18) / 0.2;
const band = exp(-nq * nq - uq * uq);
if (band > 0.12) {
const f = home_astro_fbm(x / 26, y / 18, 41), g = home_astro_vn(x / 7 + 3, y / 5, 43);
const lq = (ny + wide * 0.22 + (f - 0.5) * 18) / 3.2, lane = exp(-lq * lq);
const neb = band * (0.3 + f * 0.95) * (0.75 + g * 0.4) * (1 - lane * 0.75);
if (neb > 0.18) c = home_astro_neb(astro_q(R.void, val, x, y, 0.7), min(1, (neb - 0.18) * 1.05), x, y);
}
if (!c) c = astro_q(R.void, val, x, y, 0.7);
if (astro_hash(x, y, 3) > 0.985 + mid * 0.008) {
const s = astro_hash(x, y, 4) * (1 - mid * 0.6), tint = astro_hash(x, y, 5);
c = home_astro_tint(c, tint < 0.2 ? '#c8a888' : tint < 0.4 ? '#98a8d8' : '#b8bcc8', round((0.22 + s * 0.6) * 10) / 10);
}
d[i] = c;
}
const rr = rnd(77), n = round(G.ww * G.wh / 2400);
for (let k = 0; k < n; k++) {
const x = round(G.wx0 + 4 + rr() * (G.ww - 8)), y = round(G.wy0 + 3 + rr() * (G.wh - 6)), big = rr() < 0.35;
if (abs(x - G.cx) < W * 0.15 || !sky[y * W + x]) continue;
d[y * W + x] = '#eef0f6';
if (big) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (sky[(y + dy) * W + x + dx]) d[(y + dy) * W + x + dx] = '#6c7390';
}
}
function home_astro_mmoon(L, G, sky) {
const W = G.W, mx = G.wx0 + Math.round(Math.min(G.ww * 0.16, 54)) + 6, my = G.wy0 + Math.round(G.wh * 0.36), r = 5.2;
G.moon = [mx, my];
for (let y = Math.floor(my - r); y <= my + r; y++) for (let x = Math.floor(mx - r); x <= mx + r; x++) {
if (x < 0 || x >= W || !sky[y * W + x]) continue;
const dx = (x + 0.5 - mx) / r, dy = (y + 0.5 - my) / r, d = dx * dx + dy * dy;
if (d > 1) continue;
const nz = Math.sqrt(1 - d), lam = -dx * 0.66 - dy * 0.5 + nz * 0.2;
L.d[y * W + x] = lam > 0.42 ? (lam > 0.62 ? '#9a96a0' : '#6a6672') : lam > 0.3 ? '#38343f' : '#0d0f1a';
}
}
function home_astro_mwall(L, G) {
const { floor: fl, max, min } = Math, R = astro_R, W = G.W, cx = G.cx, lmap = G.lm, d = L.d, q = astro_q, md = astro_mod, hs = astro_hash;
const ribs = [], pipes = [];
const rw = W - G.sideR + Math.round((G.sideR - G.NW) / 2) - 6;
if (G.sideR - G.NW >= 14) { ribs.push([rw, 0]); pipes.push([rw - 6, 0]); G.ribR = rw; }
for (const m of G.mull) { ribs.push([m + G.MW / 2 - 6, G.wy1 + G.FR]); pipes.push([m + G.MW / 2 - 12, G.wy1 + G.FR]); }
pipes.push([G.sideL - 6, 0]);
G.pipeL = G.sideL - 6;
const ribCol = new Int8Array(W).fill(-1), ribY = new Int16Array(W), pipeCol = new Int8Array(W).fill(-1), pipeY = new Int16Array(W);
for (const [r, y0] of ribs) for (let i = 0; i < 13; i++) if (r + i >= 0 && r + i < W) { ribCol[r + i] = i; ribY[r + i] = y0; }
for (const [p, y0] of pipes) for (let i = 0; i < 5; i++) if (p + i >= 0 && p + i < W && ribCol[p + i] < 0) { pipeCol[p + i] = i; pipeY[p + i] = y0; }
const hy = G.floor - 22; // the handrail
const CEIL = [0.12, 0.58, 0.42, 0.22, 0.08, 0.48, 0.3, 0.12, 0.06];
const fx0 = G.wx0 - G.FR, fx1 = G.wx1 + G.FR, fy0 = G.wy0 - G.FR, fy1 = G.wy1 + G.FR;
const GF = G.floor, GC = G.ceil, FR = G.FR;
for (let y = 0; y < GF; y++) for (let x = 0; x < W; x++) {
if (y >= fy0 && y < fy1 && x >= fx0 && x < fx1 && home_astro_inWin(G, x, y, FR)) continue;
const lm = lmap[y * W + x], li = 0.5 + lm * 1.1;
let v, ramp = R.hull;
const rib = ribCol[x] >= 0 && y >= ribY[x];
if (y < GC) {
const j = y - (GC - 9);
v = 0.2 * (0.5 + lm);
if (j >= 0) {
v = CEIL[j] * (0.45 + lm);
if (md(x - cx, 37) < 2 && j < 8) v = j === 0 || j === 4 ? 0.7 * (0.45 + lm) : 0.3; // clamps
if (j >= 5 && j <= 6 && hs(x >> 3, 1, 2) < 0.18) v += 0.06;
}
} else if (rib) {
const rb = ribCol[x];
v = rb < 2 ? 0.66 : rb < 6 ? 0.46 : rb < 11 ? 0.32 : 0.12;
if (rb === 3 && md(y, 11) === 3) v = 0.76;
if (rb === 4 && md(y, 11) === 4) v = 0.18;
v *= li;
} else if (pipeCol[x] >= 0 && y >= pipeY[x]) {
const p = pipeCol[x]; ramp = R.steel;
v = p === 0 ? 0.5 : p === 1 ? 0.3 : p === 2 ? 0.08 : p === 3 ? 0.42 : 0.2;
if (md(y, 23) === 0) v = 0.62; else if (md(y, 23) === 1) v = 0.12;
v *= li;
} else {
const px = md(x - cx + 20, 41), py = md(y - GC, 34), pi = fl((x - cx + 20) / 41), pj = fl((y - GC) / 34);
v = 0.42 + (hs(pi, pj, 9) - 0.5) * 0.09;
if (px === 0 || py === 0) v = 0.14;
else if (px === 1 || py === 1) v = 0.56;
else if ((px === 3 || px === 38) && (py === 3 || py === 31)) v = 0.72;
else if ((px === 4 || px === 39) && (py === 4 || py === 32)) v = 0.2;
if (hs(x, pj, 11) < 0.07 && py > 1 && py < 14) v -= 0.07; // grime streaking down from the seams
if (hs(x >> 1, y >> 2, 12) < 0.01) v += 0.08; // scratches
v *= 0.48 + lm * 1.15;
}
if (y >= GC && !rib) {
if (y >= hy && y <= hy + 3) { ramp = R.hull; v = (y === hy ? 0.18 : y === hy + 1 ? 0.8 : y === hy + 2 ? 0.5 : 0.12) * li; if (md(x - cx, 34) < 2 && y === hy + 3) v = 0.4 * li; }
if (y === hy + 4) v *= 0.55;
}
const kj = y - (GF - 6);
if (kj >= 0) {
if (kj === 0) { ramp = R.steel; v = 0.2 * li; }
else if (kj <= 2) { ramp = R.hazard; v = md(x + kj, 8) < 4 ? 0.5 * li : 0.1; if (hs(x >> 1, kj, 14) < 0.15) v *= 0.6; }
else { ramp = R.steel; v = (kj === 3 ? 0.4 : kj === 5 ? 0.1 : 0.24) * li; }
}
d[y * W + x] = q(ramp, max(0, min(1, v)), x, y, 0.6);
}
const vx = G.pipeL + 2, vy = Math.round(G.wy0 + Math.min(G.wh * 0.42, 60));
G.valve = [vx, vy];
const li = 0.5 + G.lamp(vx, vy) * 1.1, sc = (v) => astro_q(R.steel, Math.min(1, v * li)), rc = (v) => astro_q(R.suit, Math.min(1, v * li));
L.rect(vx - 3, vy - 2, 7, 5, sc(0.36)).rect(vx - 3, vy - 2, 7, 1, sc(0.62)).rect(vx - 3, vy + 2, 7, 1, sc(0.1)).p(vx - 2, vy, sc(0.8)).p(vx + 2, vy, sc(0.8));
L.rect(vx - 6, vy - 1, 3, 2, sc(0.42)).rect(vx - 6, vy, 3, 1, sc(0.16));
for (let j = -4; j <= 4; j++) { const e = Math.abs(j) === 4; L.p(vx - 8, vy + j, rc(e ? 0.62 : 0.74)).p(vx - 7, vy + j, rc(e ? 0.3 : 0.42)); }
L.p(vx - 8, vy - 4, rc(0.9)).p(vx - 9, vy, sc(0.6)).p(vx - 9, vy - 1, sc(0.3)).p(vx - 9, vy + 1, sc(0.14));
if (G.hatch >= 0) {
const tx = G.hatch + 9, ty = G.floor - 96, tw = 22, th = 14;
G.term = [tx, ty, tw, th];
L.rect(tx - 2, ty - 2, tw + 4, th + 4, astro_q(R.steel, 0.3 * (0.5 + G.lamp(tx, ty) * 1.1))).rect(tx - 2, ty - 2, tw + 4, 1, astro_q(R.steel, 0.6 * (0.5 + G.lamp(tx, ty) * 1.1))).rect(tx - 2, ty + th + 1, tw + 4, 1, R.steel[1]);
L.rect(tx, ty, tw, th, astro_R.holo[0]);
for (let j = 0; j < 5; j++) { const n = [14, 9, 17, 6, 11][j]; for (let i = 0; i < n; i++) if (astro_hash(i, j, 61) > 0.25) L.p(tx + 2 + i, ty + 2 + j * 2, j === 0 ? astro_R.holo[6] : astro_R.holo[4]); }
L.rect(tx + tw - 6, ty + th - 4, 4, 2, astro_R.holo[3]);
home_astro_glow(L, tx + tw / 2, ty + th / 2, 22, 18, astro_CRL, 0.05, (i) => { const x = i % W, y = (i / W) | 0; return x >= tx && x < tx + tw && y >= ty && y < ty + th; });
}
}
function home_astro_mframe(L, G, glass) {
const { max, min } = Math, R = astro_R, W = G.W, F = G.FR, d = L.d, md = astro_mod;
for (let y = max(0, G.wy0 - F); y < min(G.H, G.wy1 + F); y++) for (let x = max(0, G.wx0 - F); x < min(W, G.wx1 + F); x++) {
if (glass[y * W + x]) continue;
let dd = -1;
for (let k = 1; k <= F; k++) if (home_astro_inWin(G, x, y, k)) { dd = k; break; }
if (dd < 0) continue;
const up = y < G.wy0 + G.CH, down = y >= G.wy1 - G.CH, left = x < G.wx0 + G.CH, right = x >= G.wx1 - G.CH;
let v;
if (dd === 1) v = 0.06;
else if (dd === 2) v = (up || left) ? 0.22 : 0.66;
else if (dd === F) v = (up || left) ? 0.7 : 0.16;
else v = 0.46;
if (down && dd > 2 && dd < F) v += 0.06;
if (dd === 4) {
const along = (up || down) && !(left || right) ? x - G.wx0 : y - G.wy0;
if (md(along, 14) === 6) v = 0.85; else if (md(along, 14) === 7) v = 0.14;
}
d[y * W + x] = astro_q(R.steel, v * (0.42 + G.lm[y * W + x] * 1.1), x, y, 0.4);
}
for (let y = G.wy0; y < G.wy1; y++) for (let x = G.wx0; x < G.wx1; x++) {
if (!glass[y * W + x]) continue;
const s = md((x - G.wx0) - (y - G.wy0) * 1.6, 160);
if ((s > 18 && s < 21) || (s > 25 && s < 26)) { const c = d[y * W + x]; if (c) d[y * W + x] = home_astro_tint(c, '#5a6a78', 0.12); }
}
for (const m of G.mull) for (let y = G.wy0; y < G.wy1; y++) for (let i = -1; i <= G.MW; i++) {
const x = m + i;
if (!glass[y * W + x]) continue;
let v = i === -1 || i === G.MW ? 0.05 : i === 0 ? 0.66 : i === 1 ? 0.5 : i === G.MW - 1 ? 0.14 : 0.38;
if (i === 2 && md(y - G.wy0, 14) === 6) v = 0.85;
if (i === 3 && md(y - G.wy0, 14) === 7) v = 0.14;
d[y * W + x] = astro_q(R.steel, v * (0.42 + G.lm[y * W + x] * 1.1), x, y, 0.4);
}
}
function home_astro_mpatch(L, G, sky) {
const { round, cos, sin, abs, PI, sqrt } = Math, R = astro_R, W = G.W, d = L.d;
if (G.ww < 110 || G.wh < 60) return;
const ix = G.wx0 + 16, iy = G.wy0 + round(G.wh * 0.58), rr = rnd(307);
const put = (x, y, w) => { const i = y * W + x; if (sky[i]) d[i] = home_astro_tint(d[i], '#b8c4cc', w); };
const shade = (x, y) => { const i = y * W + x; if (sky[i]) d[i] = home_astro_tint(d[i], '#000000', 0.4); };
const n = 9;
for (let k = 0; k < n; k++) {
let a = (k / n) * 2 * PI + rr() * 0.5, len = 6 + rr() * 22, x = ix + 0.5, y = iy + 0.5;
const kink = 3 + rr() * len * 0.6;
for (let s = 0; s < len; s++) {
if (abs(s - kink) < 0.5) a += (rr() - 0.5) * 0.9;
x += cos(a); y += sin(a);
put(round(x), round(y), s < 3 ? 0.55 : 0.4 - s / len * 0.2);
if (s > 2 && rr() < 0.5) shade(round(x + sin(a)), round(y - cos(a)));
}
}
for (const [r, a0, a1] of [[4.5, 0.3, 2.2], [4.5, 3.4, 5.4], [8.5, 1.0, 2.6], [8.5, 4.2, 5.9], [12.5, 5.2, 6.1]]) {
for (let a = a0; a <= a1; a += 0.5 / r) put(round(ix + 0.5 + cos(a) * r), round(iy + 0.5 + sin(a) * r * 0.92), 0.32);
}
put(ix, iy, 0.8); put(ix + 1, iy, 0.6); put(ix, iy + 1, 0.5);
const lit = (x, y) => 0.5 + G.lamp(x, y) * 1.0;
const tape = (ax, ay, bx, by) => {
const len = round(sqrt((bx - ax) ** 2 + (by - ay) ** 2)), ux = (bx - ax) / len, uy = (by - ay) / len;
for (let k = 0; k <= len; k++) for (let j = -1; j <= 2; j++) {
const x = round(ax + ux * k - uy * j), y = round(ay + uy * k + ux * j), i = y * W + x;
if (!sky[i] && !(G.wx0 <= x && x < G.wx1)) continue;
const v = (j === -1 ? 0.58 : j === 2 ? 0.2 : 0.42) + (k === 0 || k === len ? -0.1 : 0) + (astro_hash(x, y, 309) < 0.15 ? -0.06 : 0);
d[i] = astro_q(R.bone, v * lit(x, y), x, y, 0.4);
}
};
tape(ix - 8, iy - 7, ix + 8, iy + 8);
tape(ix - 8, iy + 7, ix + 8, iy - 7);
}
function home_astro_mcable(L, G) {
const R = astro_R, xa = G.wx0 + 30, xb = Math.min(G.wx0 + 30 + Math.round(G.ww * 0.32), G.cx - 10), ya = G.wy0 - 4, sag = 10;
if (xb - xa < 30) return;
for (let x = xa; x <= xb; x++) {
const s = (x - xa) / (xb - xa), y = Math.round(ya + sag * 4 * s * (1 - s));
const v = 0.5 * (0.5 + G.lamp(x, y) * 1.1);
L.p(x, y, astro_q(R.web, Math.min(1, v * 1.3), x, y)).p(x, y + 1, astro_q(R.web, v * 0.5, x, y));
}
for (const x of [xa, xb]) L.rect(x - 1, ya - 1, 3, 3, R.steel[6]).p(x - 1, ya - 1, R.steel[9]);
}
function home_astro_mdeck(L, G) {
const { exp, floor, max, min, abs } = Math, R = astro_R, W = G.W, d = L.d, E = 58;
const rowOf = (jj) => floor(jj / (E + jj) * 9);
for (let y = G.floor; y < G.H; y++) {
const j = y - G.floor, sc = (E + j) / E;
const seamRow = j > 5 && rowOf(j) !== rowOf(j - 1), litRow = j > 6 && rowOf(j - 1) !== rowOf(j - 2);
for (let x = 0; x < W; x++) {
const U = (x + 0.5 - G.cx) / sc, ui = astro_mod(U + 20, 41), col = floor((U + 20) / 41);
const lm = G.lm[(G.floor - 4) * W + x] * exp(-j / 50);
const gx = x < G.wx0 ? (G.wx0 - x) / 26 : x > G.wx1 ? (x - G.wx1) / 26 : 0, glassLt = exp(-gx * gx) * exp(-j / 22) * 0.2;
let v = 0.3 - j * 0.003, ramp = R.steel;
if (j < 4) v = j === 0 ? 0.05 : astro_mod(x, 3) === 0 ? 0.06 : 0.26 - j * 0.03; // a grate along the wall's foot
else if (j === 4) v = 0.12;
else if (j === 5) v = 0.5;
else {
if (seamRow) v = 0.1; else if (litRow) v = 0.4;
else if (ui < 1) v = 0.11; else if (ui < 2) v = 0.36;
else {
v += (astro_hash(col, rowOf(j), 17) - 0.5) * 0.05;
if (((col + rowOf(j)) & 1) === 0 && astro_mod(floor(U / 2) + j, 4) === 0 && (j & 1) === 0) v += 0.05;
}
if (astro_hash(x >> 1, y, 18) < 0.01) v += 0.08; // scuffs
}
d[y * W + x] = astro_q(ramp, max(0, min(1, v * (0.36 + lm * 1.05 + glassLt))), x, y, 0.5);
}
}
}
function home_astro_mprops(L, G) {
const R = astro_R, W = G.W, dy = G.floor - 96;
const draw = (x0, w, fn) => {
const ox = Math.floor((x0 - 4) / 4) * 4, T = Layer(w + 12, 100), lamp = (x, y) => Math.min(1, G.lamp(x + ox, y + dy) * 1.15 + 0.05);
fn(T, x0 - ox, lamp);
const td = T.d, tw = T.w, ld = L.d;
for (let y = 0; y < 100; y++) { const yy = y + dy; if (yy < 0 || yy >= G.H) continue; for (let x = 0; x < tw; x++) { const c = td[y * tw + x], xx = x + ox; if (c && xx >= 0 && xx < W) ld[yy * W + xx] = c; } }
};
const out = { lamps: [] };
let x = G.wx0 - 2;
if (G.hatch >= 0) {
draw(G.hatch, 40, (T, X, lamp) => astro_hatch(T, G, X, lamp));
const px = G.hatch + 42, py = G.floor - 52;
if (px + 6 <= G.pipeL) {
L.rect(px, py, 6, 12, R.steel[3]).rect(px, py, 6, 1, R.steel[7]).rect(px + 5, py, 1, 12, R.steel[1]);
out.lamps.push({ x: px + 2, y: py + 3, c: '#d0902e', per: 2300, on: 0.5, ph: 0 }, { x: px + 2, y: py + 6, c: '#5f9a6a', per: 5200, on: 0.85, ph: 900 });
L.p(px + 2, py + 9, R.steel[8]).p(px + 3, py + 9, R.steel[6]);
}
} else x = G.NW + 3;
const stack = G.floor - G.wy1 >= 30 || G.H >= 150;
if (G.floor - G.ceil >= 60) { draw(x, 33, (T, X, lamp) => astro_cylinders(T, G, X, 46, lamp)); x += 35; }
if (G.ww > 150) draw(x, 52, (T, X, lamp) => { astro_case(T, G, X, 70, 52, 26, lamp, 1); if (stack) astro_case(T, G, X + 10, 53, 36, 17, lamp, 2); });
let xr = W - G.NW - 3;
const suit = W >= 200 && G.floor - 90 >= G.PY + G.PR * 0.55;
if (!suit) { xr -= 48; draw(xr, 48, (T, X, lamp) => { astro_case(T, G, X, 68, 48, 28, lamp, 4); if (stack) astro_case(T, G, X + 8, 52, 32, 16, lamp, 5); }); }
if (suit) {
draw(xr - 58, 58, (T, X, lamp) => {
const sx = X + 28;
const sc = (v, xx, yy) => astro_q(R.steel, Math.min(1, v * (0.42 + lamp(xx, yy) * 1.1)), xx, yy);
for (const px of [sx - 25, sx + 23]) for (let yy = 8; yy < 96; yy++) {
T.p(px, yy, sc(0.6, px, yy)).p(px + 1, yy, sc(0.36, px, yy)).p(px + 2, yy, sc(0.12, px, yy));
if (astro_mod(yy, 12) === 5) T.p(px + 1, yy, sc(0.8, px, yy));
}
for (let xx = sx - 25; xx <= sx + 25; xx++) T.p(xx, 7, sc(0.7, xx, 7)).p(xx, 8, sc(0.44, xx, 8)).p(xx, 9, sc(0.4, xx, 9)).p(xx, 10, sc(0.12, xx, 10));
for (const [gx, sd] of [[sx - 22, 1], [sx + 22, -1]]) for (let k = 0; k < 4; k++) T.p(gx + sd * (3 - k), 11 + k, sc(0.3, gx, 12)); // gussets
for (let xx = sx - 27; xx <= sx + 27; xx++) T.p(xx, 93, sc(0.56, xx, 93)).p(xx, 94, sc(0.3, xx, 94)).p(xx, 95, sc(0.12, xx, 95));
astro_spareSuit(T, G, sx, lamp);
for (let yy = 11; yy < 20; yy++) T.p(sx, yy, sc(0.42, sx, yy)).p(sx + 1, yy, sc(0.16, sx, yy));
T.rect(sx - 2, 17, 5, 2, sc(0.5, sx, 18));
const hose = (ax, ay, bx, by, sag) => { for (let k = 0; k <= 24; k++) { const s = k / 24, xx = Math.round(ax + (bx - ax) * s), yy = Math.round(ay + (by - ay) * s + sag * 4 * s * (1 - s)); T.p(xx, yy, astro_q(R.web, 0.5 * (0.42 + lamp(xx, yy)), xx, yy)).p(xx, yy + 1, R.web[1]); } };
hose(sx + 13, 40, sx + 22, 30, 9); hose(sx - 13, 44, sx - 23, 36, 7);
});
xr = xr - 62 - 48;
draw(xr, 48, (T, X, lamp) => { astro_case(T, G, X, 68, 48, 28, lamp, 4); if (stack) astro_case(T, G, X + 8, 52, 32, 16, lamp, 5); });
}
if (W >= 230) draw(xr - 32, 30, (T, X, lamp) => astro_locker(T, G, X, lamp));
const wide = G.sideR - G.NW >= 12, bx = wide ? W - G.sideR + Math.round((G.sideR - G.NW - 5) / 2) : G.wx1 - 16, by = wide ? Math.round(G.wy0 + G.wh * 0.3) : G.ceil + 1;
if (!wide) L.rect(bx + 1, G.ceil - 2, 3, 3, R.steel[3]).p(bx + 1, G.ceil - 2, R.steel[7]);
L.rect(bx - 1, by + 5, 7, 2, R.steel[5]).rect(bx - 1, by + 7, 7, 1, R.steel[2]).p(bx - 1, by + 5, R.steel[8]);
out.beacon = [bx, by];
for (let yy = by; yy < by + 5; yy++) for (let xx = bx; xx < bx + 5; xx++) {
const ddx = xx - bx - 2, ddy = yy - by - 4;
if (ddx * ddx + ddy * ddy > 6.5) continue;
L.p(xx, yy, astro_q(R.warn, 0.26 + (ddx < 0 && ddy < -1 ? 0.12 : 0), xx, yy));
}
L.p(bx + 1, by + 1, R.steel[6]).p(bx + 3, by + 1, R.steel[6]).line(bx, by + 3, bx + 4, by + 3, R.steel[4]);
if (G.ribR) out.lamps.push({ x: G.ribR + 3, y: by + 26, c: '#d0902e', per: 3100, on: 0.15, ph: 400 });
for (const m of G.mull) out.lamps.push({ x: m + G.MW / 2 - 3, y: G.floor - 34, c: astro_hash(m, 1, 5) < 0.5 ? '#d0902e' : '#5f9a6a', per: 2600 + Math.round(astro_hash(m, 2, 5) * 3000), on: 0.4, ph: Math.round(astro_hash(m, 3, 5) * 2000) });
for (const l of out.lamps) L.rect(l.x - 1, l.y - 1, 3, 3, R.steel[2]).p(l.x, l.y, mix(l.c, '#000000', 0.55));
return out;
}
function home_astro_mrim(L, G, sky, before) {
const { sqrt, sign, abs, exp, max } = Math, W = G.W, d = L.d, C = astro_C;
for (let y = G.wy0; y < G.wy1; y++) for (let x = G.wx0; x < G.wx1; x++) {
const i = y * W + x;
if (d[i] === before[i]) continue; // not a prop
const tx = G.PX - x, ty = G.PY - y, dist = sqrt(tx * tx + ty * ty);
const j = (y + (abs(ty) > abs(tx) * 1.5 ? sign(ty) : 0)) * W + x + sign(tx);
if (!sky[j] || d[j] !== before[j]) continue;
const k = exp(-max(0, dist - G.PR) / (G.PR * 1.2));
if (k > 0.2) d[i] = home_astro_tint(d[i], C.rim, k > 0.6 ? 0.45 : k > 0.4 ? 0.32 : 0.2);
}
}
function home_astro_mnear(L, G) {
const { min, floor } = Math, R = astro_R, W = G.W, H = G.H, d = L.d;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if (y >= G.top && x === G.NW) x = W - G.NW; // only the girders and the beam
const e = min(x, W - 1 - x), lft = x < W / 2;
if (e >= G.NW && y >= G.top) continue;
let v;
if (y < G.top && e >= G.NW) v = y === G.top - 1 ? 0.2 : 0.07; // the beam's underside catches a little light
else if (e === G.NW - 1) v = lft ? 0.26 : 0.14; // the inner edge: a rim of the room's light
else if (e === G.NW - 2) v = 0.12;
else v = 0.05 + (astro_mod(y, 31) === 0 ? 0.06 : 0);
if (e === floor(G.NW / 2) && astro_mod(y, 31) === 15) v = 0.3; // bolts
d[y * W + x] = astro_q(R.hull, v, x, y, 0.4);
}
const cw = home_astro_cl(Math.round(W * 0.11), 16, 50), ch = home_astro_cl(Math.round(G.deck * 0.75), 9, 26), y0 = H - ch;
for (let y = y0; y < H; y++) for (let x = 0; x < cw; x++) {
const i = x, j = y - y0;
if (i + j < 0) continue;
let v = 0.09, ramp = R.crate;
if (j === 0) v = i === cw - 1 ? 0.2 : 0.32 + G.lamp(x, y) * 0.3; // the lid's lit edge
else if (j === 1) v = 0.14;
else if (j === 2) v = 0.04;
else if (i === cw - 1) v = 0.16; // its corner, the deck's light on it
else if (i >= cw - 4) { ramp = R.steel; v = 0.1; } // a corner cap
if (j > 2 && x >= cw - 14 && x < cw - 11) { ramp = R.web; v = x === cw - 14 ? 0.3 : 0.12; } // a strap
d[y * W + x] = astro_q(ramp, v, x, y, 0.4);
}
if (cw >= 30) {
const C = { tile: '#c4b99e', tile2: '#8c8068', tileInk: astro_C.tileInk, pow: astro_C.pow.map(c => mix(c, '#1a1418', 0.3)) }, tx = Math.round(cw * 0.3), ty = y0 - 2;
const flat = (x, col) => { L.rect(x, ty, 6, 1, C.tile).rect(x, ty + 1, 6, 1, C.tile2).p(x + 5, ty + 1, col).p(x, ty + 2, R.crate[1]); for (let i = 0; i < 6; i++) L.p(x + i, ty + 2, R.crate[1]); };
flat(tx, C.pow[4]); flat(tx + 13, C.pow[0]);
const sx = tx + 6, sy = ty - 6;
L.rect(sx, sy, 6, 7, C.tile).rect(sx, sy + 6, 6, 1, C.tile2).rect(sx + 5, sy, 1, 7, C.tile2).rect(sx, sy, 6, 1, C.pow[2]);
GLYPH.Q.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') L.p(sx + 1 + i, sy + 1 + j, C.tileInk); }));
for (let i = 0; i < 6; i++) L.p(sx + i, sy + 7, R.crate[1]);
}
}
function home_astro_mlights(L, G, glass) {
const R = astro_R, y = G.ceil - 2;
const skip = (i) => glass[i] === 1;
home_astro_glow(L, G.LX, y, 60, 34, '#b4c8d0', 0.035, skip);
home_astro_glow(L, G.RX, y, 40, 22, '#b4c8d0', 0.025, skip);
G.strips = [];
for (const [lx, w, hi] of [[G.LX, 22, 1], [G.RX, 15, 0]]) {
for (let x = lx - w; x <= lx + w; x++) {
const end = x === lx - w || x === lx + w;
L.p(x, y - 1, R.steel[5]).p(x, y, end ? R.steel[4] : hi ? '#eef6f8' : '#c4d4da').p(x, y + 1, end ? R.steel[3] : hi ? '#b8ccd4' : '#8ea4ae');
}
G.strips.push([lx, w]);
}
}
function home_astro_mfx(G, base, far, P, fx) {
const { round, hypot, abs, floor, sqrt, exp, min } = Math, W = G.W, H = G.H, bd = base.d, R = astro_R, B = astro_B4;
let plStep = -1, plCol = null;
const tw = [];
{ const rr = rnd(91); for (let k = 0; k < 600 && tw.length < 16; k++) { const x = round(G.wx0 + rr() * G.ww), y = round(G.wy0 + rr() * G.wh); const i = y * W + x; if (far[i] && hypot(x - G.PX, y - G.PY) > G.PR * 2.2 && abs(x - G.cx) > W * 0.12) tw.push({ i, per: 2600 + rr() * 4200, ph: rr() * 9000, c: rr() < 0.3 ? '#c8b8a8' : '#c8ccd8' }); } }
const [bx, by] = fx.beacon, glowC = [];
for (let y = by - 14; y <= by + 16; y++) for (let x = bx - 13; x <= bx + 17; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const r = hypot(x + 0.5 - bx - 2.5, (y + 0.5 - by - 3) * 1.1) / 15;
if (r >= 1) continue;
const lv = floor((1 - r) * 4 + (B[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.3);
if (lv > 0) glowC.push(y * W + x, lv);
}
const rocks = [[2.6, 0.5, 0.12, 170000, 11], [1.6, 0.72, 0.42, 130000, 12], [3.2, 0.24, 0.62, 210000, 13]].map(([r, fy, off, per, seed]) => ({ spr: home_astro_rock(r, seed), y0: G.wy0 + G.wh * fy, off, per, r }));
const [vx, vy] = G.valve || [-99, -99];
const steam = (d, t) => {
for (let k = 0; k < 4; k++) {
const per = 1700 + k * 230, u = astro_mod(t + k * 610, per * 2.4);
if (u > 2600) continue;
const s = u / 2600, x = vx + 5 + s * (10 + k * 3), y = vy - 1 - s * (16 + k * 2) - s * s * 4;
const r = 1.4 + s * 5, a = 0.42 * (1 - s) * min(1, u / 120);
for (let py = floor(y - r); py <= y + r; py++) for (let px = floor(x - r); px <= x + r; px++) {
if (px < 0 || py < 0 || px >= W || py >= H) continue;
const dd = ((px + 0.5 - x) ** 2 + (py + 0.5 - y) ** 2) / (r * r); if (dd > 1) continue;
const lv = floor((a * (1 - dd * 0.7)) * 10 + (B[((py & 3) << 2) | (px & 3)] + 0.5) / 16);
if (lv > 0) { const i = py * W + px; d[i] = home_astro_tint(d[i] || bd[i], '#b8c4ca', min(lv, 4) * 0.08); }
}
}
};
return (t) => {
const out = Layer(W, H), d = out.d;
const step = astro_mod(floor(t / 700), 4000);
if (step !== plStep) { plStep = step; plCol = astro_planetDisc(P, step * 0.0125); }
for (let k = 0; k < plCol.idx.length; k++) { const i = plCol.idx[k]; if (far[i] && plCol.col[k] !== bd[i]) d[i] = plCol.col[k]; }
for (const s of tw) { const u = astro_mod(t + s.ph, s.per) / s.per; const k = u < 0.5 ? u * 2 : 2 - u * 2; d[s.i] = home_astro_tint(bd[s.i], s.c, round(k * 4) / 8 + 0.1); }
for (const rk of rocks) {
const s = astro_mod(t / rk.per + rk.off, 1), x0 = round(G.wx1 + 8 - s * (G.ww + 16)), y0 = round(rk.y0 + Math.sin(s * 5) * 2);
for (const [dx, dy, c] of rk.spr) { const x = x0 + dx, y = y0 + dy; if (x < 0 || x >= W) continue; const i = y * W + x; if (far[i]) d[i] = c; }
}
{ const u = astro_mod(t + 6000, 27000), dur = 15000; if (u < dur) {
const s = u / dur, x = round(G.wx0 - 4 + (1 - s) * min(G.ww * 0.4, 130)), y = round(G.wy0 + G.wh * 0.12 + s * 5);
const put = (px, py, c) => { const i = py * W + px; if (px >= 0 && px < W && far[i]) d[i] = c; };
put(x, y, '#3a3f4c'); put(x + 1, y, '#4c5262'); put(x + 2, y, '#3a3f4c'); put(x - 1, y, '#262a34');
if (astro_mod(u, 900) < 160) put(x + 3, y, '#f4f6ff');
if (astro_mod(u + 450, 900) < 160) put(x - 2, y, '#ff6a6a');
} }
const ph = astro_mod(t, 2600), on = ph < 320 ? 1 : ph < 900 ? 1 - (ph - 320) / 580 : 0, lv = round(on * 4) / 4;
if (lv > 0) for (let k = 0; k < glowC.length; k += 2) { const i = glowC[k]; d[i] = home_astro_tint(bd[i], '#ff3a4a', round(lv * glowC[k + 1] * 0.06 * 100) / 100); }
for (let y = by; y < by + 5; y++) for (let x = bx; x < bx + 5; x++) {
const dx = x - bx - 2, dy = y - by - 4;
if (dx * dx + dy * dy > 6.5 || (x === bx + 1 && y === by + 1) || (x === bx + 3 && y === by + 1) || y === by + 3) continue;
d[y * W + x] = astro_q(R.warn, min(1, 0.26 + lv * 0.62 + (dx < 0 && dy < -1 ? 0.12 : 0)), x, y);
}
for (const l of fx.lamps) { const u = astro_mod(t + l.ph, l.per) / l.per; if (u < l.on) d[l.y * W + l.x] = l.c; }
if (G.valve) steam(d, t);
const st = astro_mod(t, 13000);
if (G.strips && ((st > 9000 && st < 9160) || (st > 9330 && st < 9420) || (st > 9700 && st < 9790))) {
const [lx, w] = G.strips[1], y = G.ceil - 2;
for (let x = lx - w + 1; x < lx + w; x++) { d[y * W + x] = '#5d6a72'; d[(y + 1) * W + x] = '#46525a'; }
}
return out;
};
}
function home_astro_ggeo(W, H) {
const { round, max, min } = Math, cl = home_astro_cl;
const G = { W, H, cx: round(W / 2) };
G.PR = cl(round(min(H * 0.4, W * 0.3)), 22, 112);
G.PX = round(W - G.PR * 0.42); G.PY = round(H - G.PR * 0.22);
G.RO = cl(round(min(H * 0.46, W * 0.22)), 48, 128);
G.RI = G.RO - cl(round(G.RO * 0.2), 9, 24);
G.RH = cl(round(G.RO * 0.24), 10, 30);
G.NS = 6; G.SPW = cl(round(G.RO * 0.075), 4, 9);
if (H > W * 1.2) { G.HX = -round(G.RO * 0.2); G.HY = round(G.RO * 0.1); }
else { G.HX = -round(G.RO * 0.16); G.HY = round(H * 0.46); }
G.om = -2 * Math.PI / 600000; // one turn in ten minutes
return G;
}
function home_astro_game(W, H) {
const G = home_astro_ggeo(W, H), R = astro_R, L = Layer(W, H);
home_astro_gspace(L, G);
const P = home_astro_planetGeo(W, H, G.PX, G.PY, G.PR, () => true, { light: [-0.5, -0.66, -0.58], k: 0.72, night: 0.09, rk: 0.7, haze: 1, tilt: 0.38, flat: 0.2, hard: 3 });
const rd = P.ring.d;
for (let i = 0; i < rd.length; i++) if (rd[i]) {
const x = i % W, y = (i / W) | 0, m = Math.abs(x - G.cx) / (W * 0.5), amt = home_astro_cl((0.62 - m) / 0.4, 0, 1);
const lv = Math.floor(amt * 6 + (astro_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16);
if (lv > 0) rd[i] = home_astro_tint(rd[i], '#04050b', Math.min(lv, 6) / 10);
}
P.ring.col = Array.from(P.ring.idx, i => rd[i]);
astro_paint(L, P.ring);
astro_paint(L, astro_planetDisc(P, 1.1));
home_astro_gmoon(L, G);
const S = L.d.slice(); // space, before the station
const ring = home_astro_gring(G, S);
ring.paint(L.d, 0);
return { base: L, fx: home_astro_gfx(G, L, S, ring) };
}
function home_astro_gspace(L, G) {
const { exp, sqrt, max, min, round } = Math, R = astro_R, W = G.W, H = G.H, d = L.d;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const mq = (x - G.cx) / (W * 0.22), mid = exp(-mq * mq);
const dpx = x + 0.5 - G.PX, dpy = y + 0.5 - G.PY, dp = sqrt(dpx * dpx + dpy * dpy) - G.PR;
const lim = exp(-max(0, dp) / (G.PR * 0.22)) * max(0, -(dpx + dpy) / (sqrt(dpx * dpx + dpy * dpy) + 1));
const val = 0.1 + 0.1 * exp(-max(0, dp) / (G.PR * 0.5)) + lim * 0.16 - mid * 0.05;
let c = astro_q(R.void, max(0, val), x, y, 0.7);
const ny = y - (H * 0.1 + x * 0.3), wide = H * 0.17 + 10, nq = ny / wide, uq = max(0, x / W - 0.2) / 0.16, band = exp(-nq * nq - uq * uq);
if (band > 0.15) {
const f = home_astro_fbm(x / 30, y / 20, 51), neb = band * (0.3 + f * 0.9);
if (neb > 0.24) c = home_astro_neb(c, min(1, (neb - 0.24) * 0.9), x, y, 4);
}
if (astro_hash(x, y, 23) > 0.988 + mid * 0.007) {
const s = astro_hash(x, y, 24) * (1 - mid * 0.7), tint = astro_hash(x, y, 25);
c = home_astro_tint(c, tint < 0.2 ? '#c8a888' : tint < 0.4 ? '#98a8d8' : '#b8bcc8', round((0.15 + s * 0.45) * 10) / 10);
}
d[y * W + x] = c;
}
const rr = rnd(177), n = round(W * H / 5000);
for (let k = 0; k < n; k++) {
const x = round(rr() * W), y = round(rr() * H);
if (Math.abs(x - G.cx) < W * 0.24 || x < 0 || x >= W || y >= H) continue;
d[y * W + x] = '#c8ccd8';
}
}
function home_astro_gmoon(L, G) {
const W = G.W, mx = Math.round(G.W - Math.max(14, G.W * 0.14)), my = Math.round(Math.max(9, G.H * 0.15)), r = 4.2;
for (let y = Math.floor(my - r); y <= my + r; y++) for (let x = Math.floor(mx - r); x <= mx + r; x++) {
if (x < 0 || x >= W || y < 0) continue;
const dx = (x + 0.5 - mx) / r, dy = (y + 0.5 - my) / r, dd = dx * dx + dy * dy;
if (dd > 1) continue;
const nz = Math.sqrt(1 - dd), lam = -dx * 0.75 - dy * 0.55 + nz * 0.1;
L.d[y * W + x] = lam > 0.45 ? (lam > 0.65 ? '#7e7a86' : '#56525e') : lam > 0.32 ? '#2a2733' : '#090b14';
}
}
function home_astro_gring(G, S) {
const { sqrt, atan2, floor, max, min, PI, abs, sin, cos, asin, round } = Math, R = astro_R, W = G.W, H = G.H;
const sun = [-0.55, -0.6, 0.58], sl = Math.hypot(sun[0], sun[1], sun[2]); sun[0] /= sl; sun[1] /= sl; sun[2] /= sl;
const pl = [0.62, 0.55, 0.3], pls = Math.hypot(pl[0], pl[1], pl[2]); pl[0] /= pls; pl[1] /= pls; pl[2] /= pls;
const { HX, HY, RO, RI, RH, NS, SPW } = G, T = RO - RI, RM = (RO + RI) / 2;
const NM = max(12, round(2 * PI * RM / 26)), MOD = 2 * PI / NM; // modules round the ring
const idx = [], rs = [], th = [], lam = [], rim = [], psi = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dx = x + 0.5 - HX, dy = y + 0.5 - HY, r = sqrt(dx * dx + dy * dy);
if (r >= RO + 1) continue;
const a = atan2(dy, dx);
idx.push(y * W + x); rs.push(r); th.push(a);
if (r >= RI) {
const u = (r - RM) / (T / 2), ps = asin(max(-1, min(1, u))), ca = cos(a), sa = sin(a);
const nx = ca * sin(ps), ny = sa * sin(ps), nz = cos(ps);
lam.push(nx * sun[0] + ny * sun[1] + nz * sun[2]); rim.push(max(0, nx * pl[0] + ny * pl[1] + nz * pl[2] * 0.3)); psi.push(ps);
} else if (r < RH) {
const u = r / RH, nz = sqrt(max(0, 1 - u * u * 0.6)), nx = dx / RH * 0.8, ny = dy / RH * 0.8;
lam.push(nx * sun[0] + ny * sun[1] + nz * sun[2]); rim.push(0); psi.push(0);
} else { lam.push(0); rim.push(0); psi.push(0); }
}
const n = idx.length, I = Int32Array.from(idx), RR = Float32Array.from(rs), TH = Float32Array.from(th), LA = Float32Array.from(lam), RIM = Float32Array.from(rim), PS = Float32Array.from(psi);
const mods = [];
for (let m = 0; m < NM; m++) {
const h = astro_hash(m, 0, 71), lit = h < 0.2 ? 0.1 : h < 0.7 ? 0.5 : 0.78, slots = [];
for (let k = 0; k < 6; k++) { const q = astro_hash(m, k + 1, 71); slots.push(q > lit ? 0 : q < lit * 0.15 ? 2 : astro_hash(m, k + 20, 71) < 0.25 ? 3 : 1); }
mods.push({ slots, nav: astro_hash(m, 41, 71) < 0.2 ? (astro_hash(m, 42, 71) < 0.5 ? 1 : 2) : 0, tone: (astro_hash(m, 43, 71) - 0.5) * 0.05 });
}
const berth = astro_mod(round(0.35 / MOD), NM);
const WIN = [null, '#6e5638', '#566c78', '#8e6e46'];
const B = astro_B4;
const hull = (x, y, v) => astro_q(R.hull, v < 0 ? 0 : v > 1 ? 1 : v, x, y, 0.55);
const paint = (d, t) => {
const rot = G.om * t;
const sp = []; for (let k = 0; k < NS; k++) { const a = rot + (k + 0.5) * 2 * PI / NS; sp.push([cos(a), sin(a)]); }
for (let k = 0; k < n; k++) {
const r = RR[k], i = I[k], x = i % W, y = (i / W) | 0;
if (r >= RO) { d[i] = S[i]; continue; }
if (r >= RI) {
const a = TH[k] - rot, s = a / MOD, mi = floor(s), sm = (s - mi) * MOD * RM, mm = ((mi % NM) + NM) % NM, M = mods[mm];
const ps = PS[k], li = LA[k], rm = RIM[k];
let v = 0.08 + max(0, li) * 0.52 + (li > 0.78 ? 0.1 : 0) + M.tone;
if (sm < 1) v *= 0.45; else if (sm < 2) v += 0.05; // the seam between modules, its lit lip
if (abs(ps + 0.7) < 0.09) v *= 0.55; // a groove along the inner side
let c = null;
if (ps > 0.1 && ps < 0.42) {
if (mm === berth && sm > 5 && sm < 17) c = ps < 0.26 ? '#a8bcc6' : '#728c98';
else if (mm === berth && sm >= 19 && sm < 21) c = astro_mod(t, 2600) < 600 ? '#e04858' : '#5a1820';
else if (sm > 3 && mm !== berth) { const sl = floor((sm - 3) / 3.8); if (sl < 6 && (sm - 3 - sl * 3.8) < 2.4) { const st = M.slots[sl]; c = st ? WIN[st] : R.hull[1]; } }
}
if (!c && M.nav && ps > 0.95 && sm > 12 && sm < 14) c = astro_mod(t + mm * 377, 3400) < 380 ? (M.nav === 1 ? '#d84050' : '#58b070') : (M.nav === 1 ? '#4a1820' : '#1e3a26');
if (!c) {
c = hull(x, y, v);
const lv = floor(rm * 3.2 + (B[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5);
if (lv > 0) c = home_astro_tint(c, astro_C.rim, min(lv, 3) * 0.1);
}
d[i] = c; continue;
}
if (r < RH) {
const li = LA[k], u = r / RH;
let v = 0.12 + max(0, li) * 0.5;
if (abs(u - 0.62) < 0.05 || abs(u - 0.92) < 0.05) v *= 0.55;
if (abs(u - 0.67) < 0.04) v += 0.05;
const a = TH[k] - rot, bolt = astro_mod(a * 8 / (2 * PI), 1);
if (abs(u - 0.78) < 0.05 && bolt < 0.12) v += 0.12;
let c = hull(x, y, v);
if (u < 0.14) { const on = astro_mod(t, 4200); c = on < 1400 ? '#c8b070' : '#6a5a3a'; }
d[i] = c; continue;
}
let c = S[i];
const dx = x + 0.5 - HX, dy = y + 0.5 - HY;
for (let q = 0; q < NS; q++) {
const [cx, cy] = sp[q], al = dx * cx + dy * cy;
if (al < 0) continue;
const ac = -dx * cy + dy * cx; // across: + toward the spoke's right
if (ac < -SPW / 2 || ac > SPW / 2) continue;
const sunSide = (-cy * sun[0] + cx * sun[1]) > 0 ? 1 : -1, e = ac * sunSide; // + toward the sun
if (r > RI - 3) c = hull(x, y, 0.22);
else if (r < RH + 3) c = hull(x, y, 0.2);
else if (e > SPW / 2 - 1.3) c = hull(x, y, 0.5);
else if (e < -SPW / 2 + 1.3) c = hull(x, y, 0.14);
else { const zz = astro_mod(al + (ac + SPW / 2) * 1.5, 9); if (zz < 1.4) c = hull(x, y, 0.24); }
break;
}
d[i] = c;
}
};
return { paint, n, idx: I };
}
function home_astro_gfx(G, base, S, ring) {
const { round, abs, min } = Math, W = G.W, H = G.H, bd = base.d;
const tw = [];
{ const rr = rnd(191); for (let k = 0; k < 500 && tw.length < 8; k++) { const x = round(rr() * W), y = round(rr() * H); const i = y * W + x; if (S[i] === bd[i] && abs(x - G.cx) > W * 0.26 && Math.hypot(x - G.PX, y - G.PY) > G.PR + 6) tw.push({ i, per: 4000 + rr() * 5000, ph: rr() * 9000 }); } }
return (t) => {
const out = Layer(W, H), d = out.d;
ring.paint(d, t);
for (let k = 0; k < ring.n; k++) { const i = ring.idx[k]; if (d[i] === bd[i]) d[i] = null; } // only what has moved
for (const s of tw) { const u = astro_mod(t + s.ph, s.per) / s.per; const k = u < 0.5 ? u * 2 : 2 - u * 2; d[s.i] = home_astro_tint(bd[s.i], '#b8bcc8', round(k * 3) / 10 + 0.05); }
const u = astro_mod(t + 14000, 31000), dur = 16000;
if (u < dur) {
const s = u / dur, x = round(W + 6 - s * (W + 12)), y = round(min(H * 0.04 + 3, 9) + s * 3);
const put = (px, py, c) => { if (px >= 0 && px < W && py >= 0 && py < H && d[py * W + px] === null) d[py * W + px] = c; };
put(x, y, '#2e323e'); put(x + 1, y, '#3c4250'); put(x + 2, y, '#2e323e');
if (astro_mod(u, 1100) < 150) put(x - 1, y, '#d8dcf0');
if (astro_mod(u + 550, 1100) < 150) put(x + 3, y, '#c85a5a');
}
return out;
};
}
return { scene: scene_astro, door: typeof door_astro === 'function' ? door_astro : null, kit: typeof kit_astro === 'function' ? kit_astro : null, times: typeof astro_TIMES === 'object' ? astro_TIMES : null, home: typeof home_astro === 'function' ? home_astro : null };
},
