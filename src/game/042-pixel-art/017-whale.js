whale: () => {
const whale_M = Math;
const whale_h = function (n) { let x = whale_M.imul(n | 0, 374761393); x = whale_M.imul(x ^ (x >>> 13), 1274126177); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
const whale_h2 = function (x, y) { return whale_h(whale_M.imul(x | 0, 7919) + whale_M.imul(y | 0, 104729) + 13); }
const whale_cl = function (v, a, b) { return v < a ? a : v > b ? b : v; }
const whale_ss = function (a, b, v) { const t = whale_cl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
const whale_norm = function (x, y, z) { const l = whale_M.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
const whale_vn = function (x, y, sd) {
const xi = whale_M.floor(x), yi = whale_M.floor(y), fx = x - xi, fy = y - yi;
const a = whale_h(xi * 57 + yi * 131 + sd * 977), b = whale_h((xi + 1) * 57 + yi * 131 + sd * 977), c = whale_h(xi * 57 + (yi + 1) * 131 + sd * 977), d = whale_h((xi + 1) * 57 + (yi + 1) * 131 + sd * 977);
const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
return (a + (b - a) * ux) * (1 - uy) + (c + (d - c) * ux) * uy;
}
const whale_fbm = function (x, y, sd) { return whale_vn(x, y, sd) * 0.55 + whale_vn(x * 2.03 + 5.1, y * 2.03 + 3.7, sd + 1) * 0.3 + whale_vn(x * 4.1 + 1.3, y * 4.1 + 7.9, sd + 2) * 0.15; }
const whale_mixC = new Map();
const whale_mx = function (a, b, t) {
if (t <= 0.015) return a; if (t >= 0.985) return b;
t = whale_M.round(t * 32) / 32;
const k = a + b + t; let v = whale_mixC.get(k);
if (!v) { if (whale_mixC.size > 120000) whale_mixC.clear(); v = mix(a, b, t); whale_mixC.set(k, v); }
return v;
}
const whale_BAY = [0, 0.5, 0.75, 0.25];
const whale_rp = function (R, v, x, y, dw) {
const f = whale_cl(v, 0, 0.9999) * (R.length - 1), i = whale_M.floor(f), fr = f - i, w = dw === undefined ? 0.22 : dw;
const th = 0.5 + (whale_BAY[((y & 1) << 1) | (x & 1)] - 0.375) * w * 2;
return R[whale_M.min(R.length - 1, i + (fr > th ? 1 : 0))];
}
const whale_pip = function (pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
const whale_cr = function (pts, seg, closed) {
const out = [], n = pts.length, P = i => closed ? pts[(i + n) % n] : pts[whale_cl(i, 0, n - 1)];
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
const whale_segd = function (pts, px, py) {
let best = 1e9, bs = 0, side = 1, acc = 0, tot = 0;
for (let i = 0; i + 1 < pts.length; i++) tot += whale_M.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
for (let i = 0; i + 1 < pts.length; i++) {
const a = pts[i], b = pts[i + 1], ex = b[0] - a[0], ey = b[1] - a[1], l2 = ex * ex + ey * ey || 1e-6, l = whale_M.sqrt(l2);
let t = ((px - a[0]) * ex + (py - a[1]) * ey) / l2; t = whale_cl(t, 0, 1);
const dx = px - a[0] - ex * t, dy = py - a[1] - ey * t, d = whale_M.hypot(dx, dy);
if (d < best) { best = d; bs = (acc + l * t) / (tot || 1); side = ex * dy - ey * dx < 0 ? -1 : 1; }
acc += l;
}
return [best, bs, side];
}
const whale_cache = new Map();
const whale_memo = function (key, fn) { let v = whale_cache.get(key); if (v === undefined) { if (whale_cache.size > 12) whale_cache.clear(); v = fn(); whale_cache.set(key, v); } return v; }
const whale_P = {
SEA: ['#02070c', '#040d15', '#06141e', '#081b27', '#0b2330', '#0f2c39', '#143643', '#1b424d', '#235059', '#2e6066', '#3e7474', '#548a84'],
ABY: ['#010306', '#02060a', '#040a10', '#060f17', '#09151f', '#0c1b27', '#102230', '#152a3a', '#1c3546', '#254253'],
WOOD: ['#05080a', '#0a0e10', '#0f1515', '#151d1b', '#1c2622', '#24302a', '#2e3b32', '#3a483c', '#4a5848', '#5e6c56', '#788464', '#94a078'],
WOODW: ['#070605', '#0d0a08', '#15100c', '#1d1610', '#271d14', '#33261a', '#3f2f1f', '#4d3a26', '#5e472e', '#715638', '#876844', '#a07e54'],
HIDE: ['#020509', '#050a10', '#091119', '#0e1923', '#14222e', '#1b2c39', '#233745', '#2d4351', '#38505e', '#465f6c', '#566f7b', '#68818b', '#7c939b', '#93a8ad', '#abbfc1', '#c3d4d3', '#d9e6e3', '#ebf3f0', '#f8fcf9'],
HIDEW: ['#060404', '#0d0907', '#160f0b', '#1f1610', '#291e16', '#33271d', '#3e3125', '#4a3b2e', '#574738', '#665443', '#76634f', '#88745e', '#9b866e', '#ae9a80', '#c2ae93', '#d4c2a8', '#e5d5bd', '#f2e6d2', '#fcf6e8'],
SCAR: ['#3a2a30', '#5a4048', '#7e5e64', '#a07e80', '#c0a0a0', '#dcc4c0', '#f0e2dc'],
BARN: ['#141a19', '#262f2c', '#3c4842', '#56645a', '#7a8678', '#a0aa98', '#c6cebc'],
WEED: ['#050d09', '#09150d', '#0f2013', '#162c18', '#1f3b1d', '#2b4c22', '#3b5f28', '#4f7430', '#6a8a3a'],
IRON: ['#0a0b0c', '#131414', '#1c1b1a', '#28221f', '#382a22', '#4a3426', '#5e422c'],
RUST: ['#2a1410', '#4a2014', '#6a3018', '#8a4420', '#a85e2c', '#c47c3c'],
BRASS: ['#14120b', '#252110', '#3a3317', '#534a20', '#6e632c', '#8c803c', '#ac9f56', '#cec27e'],
VERD: ['#0d211f', '#13302b', '#1b423a', '#26574b', '#346c5c', '#4a8270'],
ROPE: ['#16120c', '#262014', '#3a3020', '#52452e', '#6c5c40', '#887656', '#a69270', '#c4b08c'],
POLE: ['#120c08', '#1e140c', '#2c1e12', '#3c2a1a', '#4e3824', '#62482e'],
PAGE: ['#20241f', '#30352c', '#454a3a', '#5e604a', '#7a7a5e', '#969276', '#b2ac8e'],
BK: [['#0b1416', '#112022', '#182d2e', '#223c3b', '#2e4c48'], ['#170a0e', '#251015', '#36171c', '#4a2124', '#5e2e2c'], ['#16130a', '#241e10', '#352c18', '#493d22', '#5e512e']],
IVORY: ['#2a2218', '#4a3e2c', '#6e6046', '#948464', '#b8a886', '#d6c8a8', '#ece2c8'],
IRIS: ['#0a0204', '#1a0508', '#2e0a0e', '#4a1214', '#6c1e18', '#922e1c', '#b84824', '#d86c30', '#f09a48'],
PUP: '#010002',
LIDR: ['#2a1216', '#462026', '#663238', '#8e4e50', '#b87470', '#e0a69a'],   // the wet pink rims of the lids
SCL: ['#3a2426', '#6a4a48', '#a08078', '#c8aca0', '#e6d4c6'],               // the white of the eye
SPEC: '#fffbf0',
LAMP: ['#ffe9b0', '#ffd27a', '#f6b04c', '#d88a30', '#a8601c', '#6e3a12'],
GLOW: '#ffc870',
SHAFT: '#bfeedb',
CAUS: ['#7cc6b4', '#aee6d2', '#dcfff0'],
TILE: ['#e2d6b8', '#a89878', '#6e624e'], INK: '#231c2c',
GEM: ['#6fe3ff', '#f06bff', '#ff7a2a', '#ff6b7d', '#c48bff', '#9cff6b'],
};
const whale_barnacle = function (L, x, y, s, k) {
const B = whale_P.BARN.map(c => whale_mx(c, '#060c10', whale_cl(0.85 - (k === undefined ? 0.6 : k) * 0.8, 0.04, 0.9)));
if (s === 1) { L.p(x, y, B[4]).p(x + 1, y, B[2]).p(x, y - 1, B[5]).p(x + 1, y - 1, B[1]); return; }
L.rect(x - 1, y, 4, 1, B[2]).p(x - 1, y, B[4]).p(x, y, B[5]).p(x + 2, y, B[1]);
L.p(x - 1, y - 1, B[4]).p(x, y - 1, B[0]).p(x + 1, y - 1, B[1]).p(x + 2, y - 1, B[2]);
L.p(x, y - 2, B[6]).p(x + 1, y - 2, B[3]);
}
const whale_gem = function (L, x, y, col, s) {
const dk = mix(col, '#0a0614', 0.5), md = mix(col, '#0a0614', 0.22), lt = mix(col, '#ffffff', 0.45), put = (a, b, c) => L.p(a, b, c);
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
const whale_tile = function (L, x, y, ch, worn) {
const T = whale_P.TILE;
for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) {
let c = j === 6 || i === 6 ? T[1] : T[0];
if (j === 6 && i === 6) c = T[2];
if (i === 0 && j < 6) c = mix(T[0], '#ffffff', 0.15);
if (worn && whale_vn((x + i) * 0.6, (y + j) * 0.6, 51) < 0.3) c = mix(c, '#7a8c80', 0.3);
L.p(x + i, y + j, c);
}
L.text(x + 2, y + 1, ch, whale_P.INK);
}
const whale_book = function (L, x0, y1, w, h, cs, kind, seed) {
const PG = whale_P.PAGE;
for (let x = x0; x < x0 + w; x++) {
const u = (x + 0.5 - x0) / w, bow = whale_M.round(whale_M.sin(u * whale_M.PI) * (h > 4 ? 1.4 : 1)), top = y1 - h - bow, bot = y1 + (kind ? whale_M.round(whale_M.sin(u * whale_M.PI) * 0.6) : 0);
for (let y = top; y < bot; y++) {
const v = (y - top) / (bot - top);
let c;
if (kind === 1) {
if (y === top || y === bot - 1) c = cs[y === top ? 3 : 1];
else {
const wave = whale_M.sin(x * 0.9 + y * 2.1 + seed) * 0.5 + whale_M.sin(x * 0.37 + seed * 2) * 0.4;
let i = whale_M.round(4 - v * 2.5 + wave + (u < 0.15 ? 0.6 : u > 0.85 ? -0.8 : 0));
if (((y + whale_M.round(whale_M.sin(x * 0.7 + seed) * 0.8)) % 2) === 0) i -= 1;
if (v > 0.66) i -= 1;
c = PG[whale_cl(i, 0, 6)];
}
} else {
let i = y === top ? 4 : v < 0.35 ? 3 : v < 0.75 ? 2 : 1;
if (u < 0.08) i = whale_M.min(4, i + 1); if (u > 0.92) i = whale_M.max(0, i - 1);
if (whale_vn(x * 0.5 + seed, y * 0.5, 7) < 0.3) i = whale_M.max(0, i - 1);
c = cs[i];
if (whale_M.abs(u - 0.22) < 0.04 || whale_M.abs(u - 0.78) < 0.04) c = cs[whale_M.max(0, i - 2)];
}
L.p(x, y, c);
}
}
}
const whale_lantern = function (L, x, y, hang) {
const BR = whale_P.BRASS, IR = whale_P.IRON, LA = whale_P.LAMP;
for (let i = -5; i <= 5; i++) { L.p(x + i, y - 1, BR[i < -2 ? 3 : i < 2 ? 4 : 2]); if (whale_M.abs(i) < 5) L.p(x + i, y - 2, BR[i < -1 ? 5 : i < 3 ? 6 : 3]); }
for (let j = 3; j <= 12; j++) for (let i = -4; i <= 4; i++) {
const yy = y - j, ai = whale_M.abs(i);
let c;
const fy = (j - 3) / 9;       // 0 at the bottom of the glass, 1 at the top
const d = whale_M.hypot(i * 1.25, (j - 6.5) * 0.95);
c = d < 1.3 ? LA[0] : d < 2.4 ? LA[1] : d < 3.6 ? LA[2] : d < 4.8 ? LA[3] : LA[4];
if (ai === 4) c = IR[2];
if (i === 0 && j > 4 && j < 11 && d >= 2.4) c = IR[3];
if ((j === 3 || j === 12) && ai < 4) c = BR[j === 3 ? 4 : 3];
L.p(x + i, yy, c);
}
L.p(x, y - 5, LA[1]).p(x, y - 6, '#fff6d8').p(x, y - 7, '#fff6d8').p(x - 1, y - 6, LA[0]).p(x + 1, y - 6, LA[1]).p(x, y - 8, LA[0]);
for (let i = -5; i <= 5; i++) L.p(x + i, y - 13, BR[i < -2 ? 5 : i < 2 ? 6 : 3]);
for (let i = -4; i <= 4; i++) L.p(x + i, y - 14, BR[i < -1 ? 4 : i < 2 ? 5 : 2]);
for (let i = -2; i <= 2; i++) L.p(x + i, y - 15, BR[i < 0 ? 4 : 2]);
L.p(x - 1, y - 16, BR[3]).p(x, y - 16, BR[5]).p(x + 1, y - 16, BR[2]);
L.p(x - 1, y - 17, BR[2]).p(x + 1, y - 17, BR[2]).p(x, y - 18, BR[3]);
if (hang) for (let j = 19; j < 19 + hang; j++) L.p(x + ((j >> 1) & 1 ? 0 : 0), y - j, j & 1 ? IR[4] : IR[2]);
}
const whale_halo = function (L, cx, cy, col, r, k, skip) {
for (let y = whale_M.floor(cy - r); y <= cy + r; y++) for (let x = whale_M.floor(cx - r); x <= cx + r; x++) {
if (x < 0 || y < 0 || x >= L.w || y >= L.h) continue;
const dd = whale_M.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.1) / r; if (dd >= 1) continue;
const i = y * L.w + x; if (skip && skip[i]) continue;
let f = (1 - dd) * (1 - dd) * k;
if (dd > 0.55 && ((x + y) & 1)) f *= 0.6;
if (L.d[i]) L.d[i] = whale_mx(L.d[i], col, f);
}
}
const whale_snow = function (L, W, H, n, sd, lightAt, ymax, skip) {
const r = rnd(sd);
for (let i = 0; i < n; i++) {
const x = whale_M.floor(r() * W), y = whale_M.floor(r() * (ymax || H)), big = r() < 0.12;
const k = y * W + x; if (skip && skip[k]) continue;
const l = lightAt(x, y);
const a = whale_cl(0.12 + l * 0.6, 0, 0.75);
if (a < 0.14) continue;
const c = l > 0.5 ? '#f4e6c8' : '#cfeee4';
L.d[k] = whale_mx(L.d[k], c, a);
if (big && l > 0.3) { if (x + 1 < W) L.d[k + 1] = whale_mx(L.d[k + 1], c, a * 0.5); }
}
}
const whale_bubble = function (L, x, y, s, k) {
const put = (a, b, c, t) => { if (a < 0 || b < 0 || a >= L.w || b >= L.h) return; const i = b * L.w + a; L.d[i] = whale_mx(L.d[i], c, t * (k || 1)); };
if (s === 1) put(x, y, '#9cd8cc', 0.7);
else if (s === 2) { put(x, y, '#c8f2e8', 0.85); put(x + 1, y, '#6aa8a0', 0.6); put(x, y + 1, '#6aa8a0', 0.6); put(x + 1, y + 1, '#3e7874', 0.4); }
else { for (const [dx, dy] of [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) put(x + dx, y + dy, '#8ccac0', 0.65); put(x, y, '#e4fff6', 0.9); }
}
const whale_FISH = [['#.##.', '.####', '#.##.'], ['....##..', '#..####.', '.#######', '#..###..']];
const whale_fish = function (L, x, y, dir, s, lit) {
const sp = whale_FISH[s], w = sp[0].length, n = sp.length;
const back = whale_mx('#050d14', '#6a8a92', lit), mid = whale_mx('#07121a', '#b4cccc', lit), bel = whale_mx('#0a1820', '#e2f0ea', lit);
sp.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch !== '#') return;
const px = dir > 0 ? x + i : x + w - 1 - i;
L.p(px, y + j, j < n / 2 - 0.5 ? back : j === n - 1 ? bel : mid);
}));
const ex = dir > 0 ? x + w - 2 : x + 1; L.p(ex, y + (s ? 2 : 1), '#020406');
}
const whale_kx = function (W) { return whale_M.round(W / 2) + whale_M.max(0, whale_M.round((300 - W) * 0.15)); }
const whale_CAM = { f: 200, Z0: 200, X0: -24, phi: 0.56, cy: 50, Y0: -24, rise: 0.05, R: 72 };
const whale_EYE = { S: 0, th: 0.42 };                            // where the eye sits on the body (S along it, th round it, + = down)
const whale_FRONT = -92;                                         // the blunt front of the head (S), rounded off over whale_FR
const whale_FR = 16;
const whale_capr = function (S) { return S < whale_FRONT ? 0 : S < whale_FRONT + whale_FR ? whale_M.sqrt(1 - ((whale_FRONT + whale_FR - S) / whale_FR) ** 2) : 1; }
const whale_EO = { rx: 12.5, hu: 3.5, hl: 4.6, tilt: 1.3 };
const whale_SHAFT = { x0: -45, slope: 0.32, w: 8 };              // the shaft's middle at y = 0 (kx-relative), its slope, half width
const whale_axis = function (kx, S) {
const C = whale_CAM, cs = whale_M.cos(C.phi), sn = whale_M.sin(C.phi), Z = C.Z0 + S * sn, X = C.X0 + S * cs, Y = C.Y0 - S * C.rise + whale_bend(S);
const rl = C.f * whale_radL(S) / Z;
return { x: kx + C.f * X / Z, y: C.cy + C.f * Y / Z, r: rl, ru: C.f * whale_radU(S) / Z, rl, Z };
}
const whale_bump = function (s, c, w) { const u = (s - c) / w; return u <= -1 || u >= 1 ? 0 : (1 - u * u) * (1 - u * u); }
const whale_radU = function (s) {
let f = 1 - 0.56 * whale_ss(420, 980, s) + 0.15 * whale_bump(s, 470, 80);
for (let n = 0; n < 6; n++) f += 0.075 * (1 - n / 8) * whale_bump(s, 560 + n * 42, 18);
return whale_CAM.R * f;
}
const whale_radL = function (s) { return whale_CAM.R * (1 + 0.2 * whale_bump(s, 280, 270) - 0.6 * whale_ss(380, 960, s)); }
const whale_rad = function (s) { return whale_radL(s); }
const whale_SEND = 1060;
const whale_fade = function (s) { return whale_ss(640, 1010, s); }
const whale_rimFade = function (s) { return whale_ss(560, 830, s); }
const whale_bend = function (s) { return s > 420 ? 30 * ((s - 420) / 500) ** 2 : 0; }
const whale_front = function (th) { return whale_FRONT - 16 * whale_M.exp(-(((th + 0.05) / 0.6) ** 2)) + (th > 0 ? 46 : 36) * (1 - whale_M.cos(th)); }
const whale_FRT = (() => { const a = new Float32Array(513); for (let k = 0; k <= 512; k++) a[k] = whale_front(-whale_M.PI / 2 + k * whale_M.PI / 512); return a; })();
const whale_frontT = function (th) { const f = (th + whale_M.PI / 2) * 512 / whale_M.PI, k = whale_M.max(0, whale_M.min(511, f | 0)); return whale_FRT[k] + (whale_FRT[k + 1] - whale_FRT[k]) * (f - k); }
const whale_capd = function (d) { return d >= whale_FR ? 0 : 1 - whale_M.sqrt(1 - ((whale_FR - d) / whale_FR) ** 2); }
const whale_surf = function (a, th) { return a.y + (th < 0 ? a.ru : a.rl) * whale_M.sin(th); }
const whale_Sat = function (kx, x) {
const C = whale_CAM, cs = whale_M.cos(C.phi), sn = whale_M.sin(C.phi), dx = x + 0.5 - kx;
return (C.f * C.X0 - dx * C.Z0) / (dx * sn - C.f * cs);
}
const whale_open = function (E, x) {
const o = whale_EO, s = (x + 0.5 - E.x) / o.rx; if (whale_M.abs(s) >= 1) return null;
const ym = E.y + 0.8 - o.tilt * s, q = 1 - s * s;
return [ym - o.hu * whale_M.pow(q, 0.62) + 0.5 * s * s, ym + o.hl * whale_M.pow(q, 0.5)];
}
const whale_FOLDS = [[15, 8.5, 0.1, 3.0, 1.2, 1], [20, 12, 0.35, 2.8, 0.9, 2], [26, 16.5, 0.6, 2.55, 0.65, 3],
[15.5, 9, -2.95, -0.3, 1.0, 4], [21, 13.5, -2.65, -0.55, 0.7, 5]];
const whale_HARP = [[-24.1, -0.02, 21, -1.0, 0.55, 0], [123.1, 0.24, 22, -0.8, -0.4, 0], [201, 0.4, 13, -1.25, 0, 1],
[523, 0.64, 12, -0.95, 0.3, 0], [722, -0.06, 10, -1.35, 0, 1]];
const whale_RAKE = [[20, 150, -0.66, -0.5], [24, 160, -0.6, -0.44], [30, 150, -0.54, -0.39], [180, 330, 0.3, 0.38], [184, 320, 0.36, 0.44]];
const whale_shaftC = function (kx, W, y) {
const c0 = whale_M.max(kx + whale_SHAFT.x0, 120, 0.3 * W + 22), ce = kx + whale_SHAFT.x0 + whale_SHAFT.slope * 54;
return c0 + (ce - c0) * y / 54;
}
const whale_shaftAt = function (kx, x, y, W) {
const c = whale_shaftC(kx, W, y), hw = whale_SHAFT.w * (1 + y / 160), u = whale_M.abs(x + 0.5 - c) / hw;
return u < 1 ? 1 - u * u * 0.35 : u < 1.6 ? (1.6 - u) / 0.6 * 0.65 * (1 - (u - 1) * 0.5) : 0;
}
const whale_FISHES = [[-6, 3, -1, 1], [-3, 9, -1, 0], [-12, 11, -1, 0]];
const whale_LIGHTS = [[-52, 82, 12, 0.75, 26, 0.25], [-114, 61, 14, 0.75, 30, 0.5], [32, 66, 16, 0.9, 34, 0.55], [84, 85, 20, 0.85, 30, 0.35],
[100, 75, 10, 0.75, 22, 0], [135, 78, 22, 0.4, 22, 0.15], [150, 50, 16, 0.75, 28, 0.45]];
const whale_lightsAt = function (kx) { return whale_LIGHTS.map(([u, y, z, s, r, hk]) => [kx + u + 0.5, y, z, s, r, hk]); }
const whale_lightField = function (W, H, kx) {
const N = W * H, lw = new Float32Array(N), lc = new Float32Array(N), LS = whale_lightsAt(kx);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
let w = 0;
for (const [lx, ly, , s, r] of LS) { const d = whale_M.hypot(x + 0.5 - lx, (y + 0.5 - ly) * 1.25) / r; if (d < 1) w += s * (1 - d) ** 1.7; }
lw[y * W + x] = w;
lc[y * W + x] = whale_shaftAt(kx, x, y, W) * (y > 60 ? 0.85 : 0.6);
}
return { lw, lc };
}
const whale_BOWU = -166, whale_POOP = 100, whale_STERNU = 156;
const whale_yN = function (u) { return u < -125 ? 96 - ((-125 - u) / 41) ** 2 * 12 : 96; }
const whale_yF = function (u) { return u < -112 ? 70 - ((-112 - u) / 54) ** 2 * 11 : 70; }
const whale_yP = function (u) { return u < 114 ? 80 : 80 - ((u - 114) / 42) ** 1.8 * 18; }            // the poop's near rail, sweeping up aft
const whale_stemU = function (y) { return whale_BOWU + whale_M.max(0, (y - 84) / 36) ** 1.4 * 16; }          // the stem, raked: further aft lower down
const whale_sternEdge = function (y) { return y < 100 ? whale_STERNU : whale_STERNU - ((y - 100) / 20) ** 1.6 * 10; }
const whale_lit = function (F, W, x, y, base, Rc, Rw, haze) {
const i = y * W + x, w = F.lw[i], c = F.lc[i];
const v = whale_cl(base * (0.52 + w * 1.2 + c * 0.9), 0, 1);
const ws = w * 1.2 / (0.3 + w * 1.2 + c * 0.9);
let col = whale_mx(whale_rp(Rc, v, x, y, 0.3), whale_rp(Rw, v, x, y, 0.3), whale_M.round(ws * 4) / 4);
if (c > 0.2) col = whale_mx(col, whale_P.SHAFT, c * 0.12 * base);
if (haze) col = whale_mx(col, whale_P.ABY[3], haze);
return col;
}
const whale_R = {
woodC: ['#030607', '#060b0c', '#0a1112', '#0f1818', '#14201f', '#1a2826', '#21312e', '#2a3b36', '#34463f', '#40524a', '#4f6056', '#627062'],
brickC: ['#060607', '#0c0b0c', '#141112', '#1c1618', '#251c1d', '#302323', '#3c2b2a', '#4a3431', '#5a3f3a'],
brickW: ['#0a0504', '#160a07', '#24100a', '#34170d', '#461f11', '#5a2915', '#70341b', '#884222', '#a2552c'],
ironC: ['#050708', '#0a0d0f', '#101417', '#171c20', '#20272b', '#2b3337', '#384146', '#475156'],
ironW: ['#080605', '#0f0c0a', '#18130f', '#221b15', '#2f251c', '#3e3125', '#4f3f2f', '#63503b'],
ropeC: ['#070909', '#0e1211', '#161b19', '#1f2522', '#29302c', '#353d37', '#434b43', '#535a50'],
canC: ['#0b1214', '#121c1c', '#1a2726', '#233330', '#2e403b', '#3a4d47', '#4a5c54', '#5e6e64'],
canW: ['#0f0c09', '#1b160f', '#292116', '#392e1f', '#4a3c29', '#5d4c35', '#725e43', '#887254'],
goldC: ['#0a0a08', '#13130e', '#1d1c14', '#29271a', '#363221', '#443f29'],
};
const whale_deck = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R;
for (let x = 0; x < W; x++) {
const u = x + 0.5 - kx; if (u < whale_BOWU + 4 || u > whale_POOP) continue;
const yf = whale_yF(u), yn = whale_yN(u), y0 = whale_M.round(yf);
for (let y = y0; y < whale_M.ceil(yn); y++) {
if (y < 0 || y >= H) continue;
const dy = y - y0;
let b;
if (dy === 0) b = 0.75;                                       // the far caprail's top
else if (dy === 1) b = 0.5;
else if (dy === 2) b = 0.22;                                  // its shadow
else if (dy < 6) {                                            // the inside of the far bulwark, its stanchions
b = 0.3 + (whale_vn(x * 0.3, dy, 5) - 0.5) * 0.08;
const sm = (whale_M.round(u) + 400) % 10; if (sm === 0) b = 0.48; else if (sm === 1) b = 0.36; else if (sm === 9) b = 0.18;
} else if (dy === 6) b = 0.1;                                 // the waterway, black
else {
const t = (y - y0 - 7) / whale_M.max(1, yn - y0 - 7), pl = whale_M.pow(t, 0.75) * 8, pi = whale_M.floor(pl), pf = pl - pi;
b = 0.42 + (whale_h(pi * 13 + 7) - 0.5) * 0.1 + (whale_vn(x * 0.08 + pi * 7, pi, 31) - 0.5) * 0.12;
if (pf < 0.11 + t * 0.03) b = 0.14;
if (((whale_M.round(u) + 300 + pi * 37) % 46) === 0) b = 0.18;
if (whale_fbm(x / 12, y / 3, 33) > 0.62 - (1 - t) * 0.12) b += 0.08;
if (pi === 4 && u > -10 && u < 6) b = 0.04;
}
L.p(x, y, whale_lit(F, W, x, y, b, R.woodC, P.WOODW, dy < 7 ? 0.12 : 0));
}
}
}
const whale_cask = function (L, F, W, x, y, w, h, lying) {
const R = whale_R, P = whale_P;
for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1;
const bulge = lying ? 1 - (v * v) * 0.18 : 1 - v * v * 0.2;
if (lying ? whale_M.abs(v) > bulge : whale_M.abs(u) > bulge) continue;
let b = 0.9 - u * 0.3 - whale_M.abs(u) ** 3 * 0.25;
if ((lying ? whale_M.abs(v) : whale_M.abs(u)) > bulge - (lying ? 0.3 : 0.22) || j === 0) b = 0.12;
const along = lying ? u : v;
const hoop = whale_M.abs(whale_M.abs(along) - 0.62) < 0.12 || whale_M.abs(along) > 0.9;
if (!lying && (i % 3 === 0)) b -= 0.08;
const px = x - (w >> 1) + i, py = y - h + j;
L.p(px, py, hoop && b > 0.12 ? whale_lit(F, W, px, py, b * 0.55, R.ironC, R.ironW) : whale_lit(F, W, px, py, b, R.woodC, P.WOODW));
}
}
const whale_coil = function (L, F, W, x, y, r) {
const R = whale_R, P = whale_P;
for (let j = -whale_M.ceil(r * 0.45); j <= whale_M.ceil(r * 0.45); j++) for (let i = -r; i <= r; i++) {
const d = whale_M.hypot(i, j / 0.42); if (d > r + 0.3 || d < r * 0.3) continue;
const ring = whale_M.floor(d * 1.2), b = (ring & 1 ? 0.62 : 0.42) - j * 0.06;
L.p(x + i, y + j, whale_lit(F, W, x + i, y + j, b, R.ropeC, P.ROPE));
}
}
const whale_deckThings = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R, X = u => whale_M.round(kx + u);
const px = (x, y, b, Rc, Rw, hz) => { if (x >= 0 && y >= 0 && x < W && y < H) L.p(x, y, whale_lit(F, W, x, y, b, Rc, Rw, hz)); };
for (const [u, w, h] of [[43, 9, 11], [53, 9, 12], [63, 9, 11], [73, 9, 12]]) whale_cask(L, F, W, X(u), 82, w, h);
whale_cask(L, F, W, X(58), 70, 14, 8, true);
whale_cask(L, F, W, X(-160), 84, 8, 10); whale_cask(L, F, W, X(-156), 75, 10, 6, true);
{ const u0 = -86, u1 = -38, top = 73, bot = 87, pots = [-74, -50];
for (let x = X(-65); x <= X(-58); x++) for (let y = 57; y < top - 3; y++) {
const u = x + 0.5 - kx, row = y - 57, course = whale_M.floor(row / 3), off = course & 1 ? 3 : 0;
let b = 0.42 - (u + 65) * 0.03; if (row % 3 === 2 || ((whale_M.round(u) + off + 400) % 6) === 0) b = 0.16;
if (row < 2) b = row === 0 ? 0.55 : 0.12;
if (u < -64) b += 0.15;
px(x, y, b * (row < 6 ? 0.6 : 1), R.brickC, R.brickW);
}
for (let x = X(u0); x <= X(u1); x++) for (let y = top - 4; y < bot; y++) {
const u = x + 0.5 - kx;
if (y < top) { px(x, y, y === top - 4 ? 0.62 : 0.5 - (y - top + 4) * 0.06 + (whale_vn(x * 0.4, y, 9) - 0.5) * 0.1, R.brickC, R.brickW); continue; }
const row = y - top, course = whale_M.floor(row / 3), off = course & 1 ? 3 : 0;
let b = 0.5 + (whale_h2(whale_M.floor((u + off + 400) / 6), course) - 0.5) * 0.2;
if (row % 3 === 2 || ((whale_M.round(u) + off + 400) % 6) === 0) b = 0.2;        // the mortar
if (row === 0) b = 0.7;                                                     // the arris, catching the light
if (u < u0 + 2) b += 0.15; if (u > u1 - 2) b -= 0.18;
px(x, y, b, R.brickC, R.brickW);
}
for (const cu of pots) {
const cx = kx + cu, cy = top - 2.5;
for (let j = -4; j <= 3; j++) for (let i = -11; i <= 11; i++) {
const d = whale_M.hypot(i / 10.5, j / 3.2); if (d > 1.08) continue;
const x = whale_M.round(cx + i), y = whale_M.round(cy + j);
if (d > 0.8) L.p(x, y, j < -2 ? '#6a7a80' : j < 0 ? '#3c484e' : j < 2 ? '#2a2420' : '#7a3e22');
else L.p(x, y, j === 0 && whale_M.abs(i) < 5 ? '#1e1a12' : d < 0.55 ? '#020304' : '#07090b');
}
for (let i = -9; i <= 9; i++) L.p(whale_M.round(cx + i), whale_M.round(cy + 3.6), whale_M.abs(i) < 7 ? '#5a2a16' : '#2a1410');
}
for (let j = 0; j < 12; j++) { const x = whale_M.round(kx - 47 + j * 0.7), y = top - 3 - j; L.p(x, y, j > 9 ? '#7a8a90' : '#3c484e'); if (j < 3) L.p(x - 1, y + 1, '#1a1e20'); }
for (const [cu, open] of [[-74, 0], [-50, 1]]) for (let j = 0; j < 10; j++) for (let i = -5; i <= 5; i++) {
const x = X(cu + i), y = bot - 11 + j;
if (j < 2 && whale_M.abs(i) > 3 - j) continue;                                  // the arch
const fire = j / 9, ai = whale_M.abs(i);
let c = fire > 0.75 ? '#ffd27a' : fire > 0.5 ? '#ffa848' : fire > 0.25 ? '#e0682a' : '#8a2c12';
if (ai === 5 || j === 0 || (j === 1 && ai >= 2)) c = '#3a120a';
if (open) {
if ((i === -2 || i === 1) && j > 1 && j < 8) c = '#1a0806';                 // the grate bars
if (j >= 8 && ((i + 9) % 2 === 0)) c = '#ffe9b0';                         // the coals
} else if (j < 9 && i < 4) {                                                // the shut door: a riveted plate
c = whale_lit(F, W, x, y, 0.42 + (j === 2 || j === 7 ? 0.18 : 0) + (i === -4 ? 0.2 : 0), R.ironC, R.ironW);
if (j === 4 && i > -4 && i < 3) c = i === 2 ? '#8a2c12' : '#e0702e';      // the vent slot, a glowing crack
}
L.p(x, y, c);
}
for (let j = 1; j < 10; j++) { L.p(X(-50 + 6), bot - 11 + j, whale_lit(F, W, X(-44), bot - 11 + j, 0.75, R.ironC, R.ironW)); L.p(X(-50 + 7), bot - 11 + j, whale_lit(F, W, X(-43), bot - 11 + j, 0.35, R.ironC, R.ironW)); }
for (let i = -6; i <= 6; i++) { L.p(X(-50 + i), bot - 1, whale_M.abs(i) < 5 ? '#e07a34' : '#5a1e0c'); L.p(X(-74 + i), bot - 1, whale_M.abs(i - 3) < 2 ? '#c8582a' : '#3a140a'); }
}
{ const u0 = -142, u1 = -122; const ST = ['#0a0e10', '#182024', '#28333a', '#3c4a52', '#56666e', '#74868c', '#98a8aa'], SW = ['#0e0b09', '#211a14', '#3a2c20', '#57412c', '#78593a', '#9c7a52', '#c4a070'];
for (let u = u0 + 1; u <= u1 - 1; u += 3) {
const x = X(u), kind = whale_M.round((u - u0 - 1) / 3) % 3, top = 48 + ((u * 7) & 3);
for (let y = top + 6; y < 84; y++) { px(x, y, 0.65, R.woodC, P.WOODW, 0.05); px(x + 1, y, 0.3, R.woodC, P.WOODW, 0.05); }
const shape = kind === 0 ? ['.#..', '###.', '.#.#', '.#..', '.#..', '.#..'] : kind === 1 ? ['.#..', '.##.', '.##.', '.##.', '.#..', '.#..'] : ['.#..', '###.', '#.#.', '.#..', '.#..', '.#..'];
shape.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '#') return; const xx = x + i - 1, yy = top + j; px(xx, yy, i <= 1 && j < 3 ? 1 : 0.7, ST, SW); }));
}
for (let x = X(u0 - 1); x <= X(u1 + 1); x++) { px(x, 64, 0.75, R.woodC, P.WOODW); px(x, 65, 0.3, R.woodC, P.WOODW); }
for (const u of [u0 - 1, u1 + 1]) for (let y = 62; y < 86; y++) { px(X(u), y, 0.65, R.woodC, P.WOODW); px(X(u) + 1, y, 0.3, R.woodC, P.WOODW); }
}
{ const cx = X(-14), top = 74, bot = 87;
for (let y = top; y < bot; y++) {
const v = (y - top) / (bot - top), hw = y < top + 3 ? 6 : 4.2 + whale_M.abs(v - 0.6) * 2.4;
for (let i = -whale_M.ceil(hw); i <= whale_M.ceil(hw); i++) {
if (whale_M.abs(i) > hw) continue;
const uu = i / hw; let b = 0.6 - uu * 0.28 - whale_M.abs(uu) ** 3 * 0.2;
if (y < top + 3) b = y === top ? 0.8 : y === top + 2 ? 0.25 : 0.55;
if (y === top + 1 && (i + 20) % 3 === 0) b = 0.1;
if (y >= top + 3 && (i + 20) % 3 === 0) b -= 0.15;
px(cx + i, y, b, R.woodC, P.WOODW);
}
}
for (let i = 0; i < 12; i++) { px(cx + 6 + i, top + 1 - whale_M.round(i * 0.15), 0.6, R.woodC, P.WOODW); px(cx - 6 - i, top + 1 + whale_M.round(i * 0.08), 0.5, R.woodC, P.WOODW); }
}
whale_coil(L, F, W, X(-28), 89, 6); whale_coil(L, F, W, X(42), 87, 5); whale_coil(L, F, W, X(-100), 89, 5);
}
const whale_mast = function (L, F, W, H, x0, ybot, ytop, w, broken) {
const R = whale_R, P = whale_P;
for (let y = whale_M.max(0, ytop); y < ybot && y < H; y++) {
const ww = w - (y < ybot - 40 ? 1 : 0);
for (let i = 0; i < ww; i++) {
const x = x0 + i; if (x < 0 || x >= W) continue;
let b = i === 0 ? 0.42 : i === 1 ? 0.62 : i === ww - 1 ? 0.18 : 0.4;
if (((y + 3) % 11) < 2) b += 0.12;                                    // the iron bands
if (broken && y < ytop + 4) { const jag = whale_h(x * 7 + 3) * 4; if (y - ytop < jag) continue; b += 0.15; }
L.p(x, y, whale_lit(F, W, x, y, b, R.woodC, P.WOODW, 0.05));
}
}
}
const whale_line = function (L, F, W, H, pts, b) {
const R = whale_R, P = whale_P;
for (let s = 0; s + 1 < pts.length; s++) {
const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = whale_M.ceil(whale_M.max(whale_M.abs(x1 - x0), whale_M.abs(y1 - y0)) * 1.2) + 1;
for (let j = 0; j <= n; j++) {
const x = whale_M.round(x0 + (x1 - x0) * j / n), y = whale_M.round(y0 + (y1 - y0) * j / n);
if (x < 0 || y < 0 || x >= W || y >= H) continue;
let c = whale_lit(F, W, x, y, b, R.ropeC, P.ROPE, 0.1);
L.p(x, y, c);
}
}
}
const whale_rigging = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R, X = u => kx + u;
whale_mast(L, F, W, H, whale_M.round(X(22)), 86, 0, 5, false);
for (let x = whale_M.round(X(14)); x <= whale_M.round(X(34)); x++) { const u = x - kx; if (x < 0 || x >= W) continue; for (let y = 10; y < 13; y++) { let c = whale_lit(F, W, x, y, y === 10 ? 0.6 : 0.3, R.woodC, P.WOODW, 0.1); L.p(x, y, c); } }
{ const a = [X(-8), 34], b = [X(62), 19], n = 80;
for (let j = 0; j <= n; j++) { const x = whale_M.round(a[0] + (b[0] - a[0]) * j / n), y = whale_M.round(a[1] + (b[1] - a[1]) * j / n); if (x < 0 || x >= W) continue;
for (let t = 0; t < 2; t++) { let c = whale_lit(F, W, x, y + t, t ? 0.25 : 0.55, R.woodC, P.WOODW, 0.08); L.p(x, y + t, c); } }
whale_line(L, F, W, H, [[X(24), 12], [X(-6), 33]], 0.45);
}
const sh = [[X(22), 12, X(2), 99], [X(23), 12, X(8), 99], [X(24), 12, X(14), 99]];
for (const [x0, y0, x1, y1] of sh) whale_line(L, F, W, H, [[x0, y0], [x1, y1]], 0.5);
for (let y = 22; y < 94; y += 4) {
const xs = sh.map(([x0, y0, x1, y1]) => x0 + (x1 - x0) * (y - y0) / (y1 - y0));
whale_line(L, F, W, H, [[xs[0], y + 0.6], [xs[2], y - 0.4]], 0.38);
}
whale_mast(L, F, W, H, whale_M.round(X(-106)), 86, 45, 5, true);
for (const [i, j] of [[-1, 51], [-2, 51], [-3, 51], [-4, 51], [-5, 51], [-6, 51], [-7, 52], [-8, 52]]) { const x = whale_M.round(X(-106)) + i; L.p(x, j, whale_lit(F, W, x, j, 0.6, R.ironC, R.ironW)); }
whale_line(L, F, W, H, whale_cr([[X(-103), 48], [X(-96), 62], [X(-92), 76], [X(-88), 96]], 6, false), 0.45);
whale_line(L, F, W, H, whale_cr([[X(-102), 48], [X(-84), 58], [X(-76), 70], [X(-72), 72]], 6, false), 0.35);
whale_mast(L, F, W, H, whale_M.round(X(128)), 78, 44, 4, true);
}
const whale_rags = function (L, W, H, kx, F, sway) {
const P = whale_P, R = whale_R, X = u => kx + u;
for (const [u0, len, sd] of [[2, 9, 1], [9, 15, 2], [17, 6, 3], [36, 12, 4], [44, 18, 5], [52, 8, 6]]) {
const yb = 34 - (u0 + 8) * 15 / 70;
for (let j = 2; j < len; j++) {
const f = j / len, lift = sway > 1 ? whale_M.round(f * f * 3) : 0;
for (let i = 0; i < 4 - (j > len - 4 ? 2 : 0); i++) {
const x = whale_M.round(X(u0 + i + whale_M.sin(j * 0.4 + sd + sway * 0.7) * 0.8 + sway * f * 1.6)), y = whale_M.round(yb + j) - lift; if (x < 0 || x >= W || y < 0) continue;
if (whale_h2(x * 3 + sd, y) < 0.18) continue;
let c = whale_lit(F, W, x, y, 0.55 - i * 0.08, R.canC, R.canW, 0.25); L.p(x, y, c);
}
}
}
}
const whale_BOAT = { u0: 40, u1: 98, gun: 57, keel: 67 };
const whale_whaleboat = function (L, W, H, kx, F, dx) {
dx = dx || 0;
const P = whale_P, R = whale_R, X = u => kx + u + dx, XD = u => kx + u, { u0, u1, gun, keel } = whale_BOAT;
for (const [u, d] of [[45, -1], [93, 1]]) {
for (let y = 48; y < 71; y++) for (let t = 0; t < 2; t++) { const x = whale_M.round(XD(u)) + t; L.p(x, y, whale_lit(F, W, x, y, t ? 0.25 : 0.6, R.ironC, R.ironW, 0.1)); }
for (const [i, j] of [[0, 47], [-d, 46], [-2 * d, 46], [-3 * d, 47]]) { const x = whale_M.round(XD(u)) + i; L.p(x, j, whale_lit(F, W, x, j, 0.6, R.ironC, R.ironW, 0.1)); }
const bx = whale_M.round(XD(u)) - 3 * d; L.p(bx, 48, whale_lit(F, W, bx, 48, 0.5, R.woodC, P.WOODW)).p(bx, 49, whale_lit(F, W, bx, 49, 0.3, R.woodC, P.WOODW));
whale_line(L, F, W, H, [[bx, 50], [bx + dx, gun - 3]], 0.55);
}
for (let x = whale_M.round(X(u0)); x <= whale_M.round(X(u1)); x++) {
const u = x + 0.5 - kx - dx, f = (u - u0) / (u1 - u0), e = whale_M.abs(f - 0.5) * 2, tl = whale_M.abs(dx) > 1 ? -whale_M.sign(dx) * whale_M.round((f - 0.5) * 2 * whale_M.sign(dx) > 0.3 ? 1 : 0) : 0;
const g = gun - e ** 3 * 5 + tl, k = keel - e ** 2.4 * 9 + tl;
for (let y = whale_M.round(g); y <= whale_M.round(k); y++) {
const dy = y - g, sy = (dy - 2) % 3;
let b = dy < 1 ? 0.85 : dy < 2.2 ? 0.72 : sy < 1 ? 0.2 : 0.42 - dy * 0.01;
if (dy >= 1 && dy < 2.2) { L.p(x, y, whale_lit(F, W, x, y, b, R.canC, R.canW, 0.04)); continue; }
if (whale_M.round(k) - y < 1) b = 0.3;
L.p(x, y, whale_lit(F, W, x, y, b, R.woodC, P.WOODW, 0.04));
}
}
for (const [u, d] of [[u0, -1], [u1, 1]]) for (let j = 0; j < 4; j++) { const x = whale_M.round(X(u)) + (j > 1 ? d : 0), y = gun - 5 - j + (j > 1 ? 1 : 0); L.p(x, y + 3, whale_lit(F, W, x, y + 3, 0.6, R.woodC, P.WOODW)); }
for (let x = whale_M.round(X(u0 + 5)); x < whale_M.round(X(u1 - 3)); x++) L.p(x, gun - 1, whale_lit(F, W, x, gun - 1, 0.5, R.woodC, P.WOODW));
for (let x = whale_M.round(X(u0 + 12)); x < whale_M.round(X(u1 - 8)); x++) L.p(x, gun - 2, whale_lit(F, W, x, gun - 2, 0.35, R.woodC, P.WOODW));
}
const whale_stern = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R, X = u => kx + u, GC = R.goldC, GW = P.BRASS;
const put = (x, y, b, gold) => { if (x >= 0 && y >= 0 && x < W && y < H) L.p(x, y, gold ? whale_lit(F, W, x, y, b, GC, GW) : whale_lit(F, W, x, y, b, R.woodC, P.WOODW)); };
for (let x = whale_M.round(X(whale_POOP)); x <= whale_M.round(X(whale_STERNU - 2)); x++) {
const u = x + 0.5 - kx;
for (let y = 60; y < 80; y++) {
let b = y === 60 ? 0.75 : y === 61 ? 0.5 : y < 64 ? 0.28 : y === 64 ? 0.1 : 0.4 + ((y - 65) % 3 === 0 ? -0.2 : 0);
if (y > 61 && y < 64 && ((whale_M.round(u) + 400) % 9) === 0) b = 0.5;
put(x, y, b);
}
}
{ const cx = X(109), cy = 70, rx = 5, ry = 8;
for (let y = cy; y < 80; y++) { put(whale_M.round(cx), y, 0.5); put(whale_M.round(cx) + 1, y, 0.22); }
for (let s = 0; s < 8; s++) {
const a = s * whale_M.PI / 4 + 0.2, ca = whale_M.cos(a), sa = whale_M.sin(a);
for (let r = 0.2; r <= 1.42; r += 0.1) { if (r > 0.88 && r < 1.08) continue; const x = whale_M.round(cx + ca * rx * r), y = whale_M.round(cy + sa * ry * r); put(x, y, r > 1 ? 1.2 : 0.75); }
}
for (let a = 0; a < 6.283; a += 0.04) { const x = whale_M.round(cx + whale_M.cos(a) * rx), y = whale_M.round(cy + whale_M.sin(a) * ry); put(x, y, whale_M.cos(a) < -0.2 ? 1.25 : whale_M.cos(a) < 0.4 ? 0.9 : 0.55); }
put(whale_M.round(cx), cy, 0.9, true); put(whale_M.round(cx) + 1, cy, 0.5);
}
{ const bx = whale_M.round(X(100));
for (let y = 71; y < 80; y++) for (let i = -3; i <= 3; i++) {
if (y < 73 && whale_M.abs(i) > 2 - (y === 71 ? 1 : 0)) continue;
if (y < 74) { put(bx + i, y, y === 71 ? 1 : 0.75 - i * 0.1, true); continue; }
if (y < 77 && whale_M.abs(i) < 2) { L.p(bx + i, y, y === 75 ? '#ffe2a0' : '#f6b04c'); continue; }
put(bx + i, y, 0.6 - i * 0.1);
}
}
for (let x = whale_M.round(X(whale_POOP)); x < W; x++) {
const u = x + 0.5 - kx;
for (let y = 0; y < H; y++) {
const top = whale_yP(u); if (y < whale_M.round(top) || u > whale_sternEdge(y)) continue;
const dy = y - whale_M.round(top);
let b, gold = false;
if (dy === 0) { b = 0.95; gold = true; } else if (dy === 1) { b = 0.5; gold = true; } else if (dy === 2) b = 0.15;
else if (y >= 96 && y < 99) { gold = true; b = y === 96 ? 0.9 : y === 97 ? 0.6 : 0.3; }
else { const sy = (y + 400) % 4; b = sy === 0 ? 0.16 : 0.42 + (whale_vn(x * 0.12, y * 0.5, 61) - 0.5) * 0.12 - (sy === 3 ? 0.07 : 0); }
if (u > whale_STERNU - 2.5) { gold = true; b = u > whale_STERNU - 1 ? 0.3 : 0.8; }                 // the carved quarter piece on the corner
put(x, y, b, gold);
}
}
{ const sx = whale_M.round(X(whale_POOP));
for (const [i, j, b] of [[0, 80, 0.95], [1, 80, 0.9], [2, 80, 0.7], [3, 81, 0.6], [3, 82, 0.5], [2, 83, 0.4], [1, 83, 0.5], [1, 82, 0.95], [0, 84, 0.8], [0, 85, 0.7], [0, 86, 0.6],
[0, 87, 0.6], [1, 88, 0.6], [2, 89, 0.5], [3, 90, 0.45], [3, 91, 0.4], [2, 92, 0.5], [1, 92, 0.7], [1, 91, 0.3], [0, 89, 0.3]]) put(sx + i, j, b, true);
}
{ const g0 = 120, g1 = 150, gt = 66, gb = 92, pil = [0, 10, 20, 30];
for (let y = gt - 6; y <= gb + 9; y++) for (let x = whale_M.round(X(g0 - 3)); x <= whale_M.round(X(g1 + 1)); x++) {
const u = x + 0.5 - kx, f = (u - g0) / (g1 - g0);
if (u < g0) { if (y >= gt && y <= gb + 3 && u > g0 - 2.5) put(x, y, 0.05); continue; }   // its shadow
if (u > g1) continue;
if (y < gt) {                                                                       // the roof, an ogee dome
const k = (gt - y) / 6, hw = 0.5 * (k < 0.5 ? 1 - k * 0.4 : (1 - k) * 1.6); if (whale_M.abs(f - 0.5) > hw) continue;
put(x, y, 0.6 - (f - 0.5) * 0.7 - k * 0.1 + ((whale_M.round(u) + y) % 3 === 0 ? -0.12 : 0)); continue; }
if (y > gb) {                                                                       // the drop below
const k = (y - gb) / 9, hw = 0.5 * (1 - k) ** 1.4; if (whale_M.abs(f - 0.5) > hw) continue;
put(x, y, k > 0.7 ? 0.9 : 0.6 - (f - 0.5) * 0.6, true); continue; }
let b = 0.6 - (f - 0.5) * 0.3, gold = false;
if (y < gt + 2) { gold = true; b = y === gt ? 1 : 0.55; }
else if (y > gb - 2) { gold = true; b = y === gb - 1 ? 0.9 : 0.4; }
else if (y === gt + 20 || y === gt + 24) { gold = true; b = y === gt + 20 ? 0.8 : 0.5; }                              // a carved panel
else if (y > gt + 20 && y < gt + 24 && [5, 15, 25].some(p => whale_M.abs(u - g0 - p) < 1.2)) { gold = true; b = y === gt + 22 ? 0.95 : 0.6; }
const pd = pil.map(p => whale_M.abs(u - g0 - p - 0.5)), pm = whale_M.min(...pd);
if (pm < 1.5 && !gold) { gold = true; b = pm < 0.5 ? 0.95 : 0.45; }
put(x, y, b, gold);
}
put(whale_M.round(X((g0 + g1) / 2)), gt - 7, 0.95, true); put(whale_M.round(X((g0 + g1) / 2)), gt - 8, 0.6, true);
for (const [w0, lit] of [[2.5, 0.85], [12.5, 1], [22.5, 0.6]]) for (let j = 0; j < 16; j++) for (let i = 0; i < 6; i++) {
const x = whale_M.round(X(g0 + w0 + i)), y = gt + 3 + j; if (x < 0 || x >= W) continue;
if (j < 2 && (j === 0 ? (i < 2 || i > 3) : (i < 1 || i > 4))) continue;             // the arch
const bar = i === 3 || j === 8, edge = i === 0 || i === 5;
let c;
if (bar) c = '#2a1a0c';
else if (edge) c = '#3a220e';
else { const g = (1 - j / 22) * lit - (whale_h2(x, y) < 0.12 ? 0.25 : 0); c = g > 0.8 ? P.LAMP[1] : g > 0.6 ? P.LAMP[2] : g > 0.4 ? P.LAMP[3] : P.LAMP[4]; }
if (w0 > 20 && j > 8 && i > 3 && !bar) c = '#06080a';
L.p(x, y, c);
}
}
{ for (let x = whale_M.round(X(118)); x <= whale_M.round(X(whale_STERNU)); x++) {
const u = x + 0.5 - kx, top = whale_M.round(whale_yP(u)) - 4;
put(x, top, 0.9, true); put(x, top + 1, 0.4);
if ((whale_M.round(u) + 400) % 3 === 0) { put(x, top + 2, 0.75, true); put(x, top + 3, 0.5); }
}
const px = whale_M.round(X(150)), py = whale_M.round(whale_yP(150)) - 4;
for (let y = py - 3; y < py + 1; y++) { put(px - 1, y, 0.8, true); put(px, y, 0.55, true); put(px + 1, y, 0.25, true); }
whale_lantern(L, px, py - 3, 0);
}
}
const whale_counter = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R;
for (let x = 0; x < W; x++) {
const u = x + 0.5 - kx; if (u > whale_POOP) continue;
const yn = whale_yN(u), y0 = whale_M.round(yn);
for (let y = y0; y < H; y++) {
if (u < whale_stemU(y)) continue;
const dy = y - y0;
let b;
if (dy === 0) b = 0.92; else if (dy === 1) b = 0.7; else if (dy === 2) b = 0.55; else if (dy === 3) b = 0.12;
else {
const sy = (dy - 4) % 5; b = sy === 0 ? 0.14 : 0.42 - sy * 0.03 + (whale_vn(x * 0.1, y * 0.4, 71) - 0.5) * 0.12;
if (((whale_M.round(u) + 400 + whale_M.floor((dy - 4) / 5) * 23) % 37) === 0 && sy > 0) b = 0.16;
if (sy === 2 && ((whale_M.round(u) + 400) % 9) === 4) b = 0.62;                  // treenails
b -= (dy - 4) * 0.008;
}
if (dy < 3) b += (whale_vn(x * 0.15, dy, 72) - 0.5) * 0.1;
L.p(x, y, whale_lit(F, W, x, y, b, R.woodC, P.WOODW));
}
for (let y = whale_M.max(0, y0 - 6); y < H; y++) { const su = whale_stemU(y); if (whale_M.abs(u - su) < 1.5) L.p(x, y, whale_lit(F, W, x, y, u < su ? 0.65 : 0.35, R.woodC, P.WOODW)); }
}
{ const X = u => whale_M.round(kx + u);
for (let x = X(-4); x <= X(20); x++) { L.p(x, 100, whale_lit(F, W, x, 100, 0.75, R.woodC, P.WOODW)); L.p(x, 101, whale_lit(F, W, x, 101, 0.4, R.woodC, P.WOODW)); L.p(x, 102, '#05090a'); }
for (const u of [2, 8, 14]) {
const x = X(u);
for (const [i, j, b] of [[-1, 97, 0.5], [0, 96, 0.7], [1, 96, 0.6], [2, 97, 0.4], [-1, 98, 0.45], [2, 98, 0.3], [0, 99, 0.35], [1, 99, 0.25], [0, 97, 0.15], [1, 98, 0.15]]) L.p(x + i, j, whale_lit(F, W, x + i, j, b, R.woodC, P.WOODW));
for (let y = 102; y < 116; y++) L.p(x + (y > 108 ? 1 : 0), y, whale_lit(F, W, x, y, 0.55, R.ironC, R.ironW));
}
}
const r = rnd(77);
for (let n = 0; n < W / 10; n++) { const x = whale_M.floor(r() * W), y = 106 + whale_M.floor(r() * 12), u = x - kx; if (u > whale_POOP || u < whale_stemU(y) + 2) continue; whale_barnacle(L, x, y, r() < 0.3 ? 2 : 1, whale_cl(F.lw[y * W + x], 0.1, 0.8)); }
for (let n = 0; n < W / 40; n++) { const x = whale_M.floor(r() * W), len = 4 + whale_M.floor(r() * 6), u = x - kx; if (u > whale_POOP || u < whale_stemU(100) + 2) continue; for (let j = 0; j < len; j++) L.p(x + (j > 3 ? 1 : 0), 100 + j, P.WEED[j < 2 ? 4 : 3]); }
}
const whale_bow = function (L, W, H, kx, F) {
const P = whale_P, R = whale_R, sx = kx + whale_BOWU + 1, sy = 82;
for (let j = 0; j < 62; j++) {
const x = whale_M.round(sx - j), y = whale_M.round(sy - j * 0.42), th = j < 36 ? 3 : 2;
for (let t = 0; t < th; t++) if (x >= 0 && x < W && y + t >= 0) { let c = whale_lit(F, W, x, y + t, t === 0 ? 1.2 : t === th - 1 ? 0.3 : 0.65, R.woodC, P.WOODW); if (t === 0) c = whale_mx(c, '#5a7a80', 0.3); L.p(x, y + t, c); }
if (j === 34 || j === 35) for (let t = -1; t < 4; t++) if (x >= 0 && x < W) L.p(x, y + t, whale_lit(F, W, x, y + t, 0.6, R.ironC, R.ironW));
}
whale_line(L, F, W, H, whale_cr([[sx - 60, sy - 25], [sx - 30, sy - 22], [kx - 120, 56], [kx - 103, 48]], 8, false), 0.4);
whale_line(L, F, W, H, [[sx - 34, sy - 13], [sx - 30, sy + 4], [sx - 2, sy + 4]], 0.35);
const fig = ['..##.', '.###.', '.##..', '###..', '####.', '.###.', '..##.', '..###', '...##'];
fig.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '#') return; const x = whale_M.round(sx - 5 + i + j * 0.2), y = sy + 1 + j; if (x >= 0 && x < W) L.p(x, y, whale_lit(F, W, x, y, 0.8 - i * 0.1, whale_R.canC, whale_R.canW)); }));
}
const whale_floorFar = function (L, W, H, kx) {
const P = whale_P, A = P.ABY;
for (const [u, h, n, sp, sd] of [[-215, 34, 6, 7, 1], [-262, 22, 5, 5, 2], [212, 30, 6, 6, 3], [262, 20, 5, 5, 4]]) {
for (let k = 0; k < n; k++) {
const rx = kx + u + (k - n / 2) * sp, hh = h * (1 - whale_M.abs(k - n / 2) / n * 0.5) * (0.85 + whale_h(sd * 9 + k) * 0.3);
if (whale_h(sd * 5 + k) < 0.2) continue;
for (let j = 0; j < hh; j++) { const y = 85 - j, x = whale_M.round(rx + whale_M.sin(j / hh * 1.7) * 6); if (x >= 0 && x + 1 < W && y >= 0) { L.p(x, y, A[7]); L.p(x + 1, y, A[5]); } }
}
for (let x = whale_M.round(kx + u - n * sp / 2 - 3); x < kx + u + n * sp / 2 + 3; x++) if (x >= 0 && x < W) { L.p(x, 85, A[7]); L.p(x, 86, A[5]); }
}
for (let n = 0; n < 12; n++) {
const u = -300 + whale_h(n * 7 + 1) * 600, x0 = kx + u, h = 24 + whale_h(n * 3 + 2) * 30;
if (whale_M.abs(u) < 150) continue;
for (let j = 0; j < h; j++) { const x = whale_M.round(x0 + whale_M.sin(j * 0.18 + n) * 2.2), y = 86 - j; if (x >= 0 && x + 2 < W && y >= 0) { L.p(x, y, A[6]); if (j % 4 === 1) { L.p(x + 1, y, A[6]); L.p(x + 2, y - 1, A[6]); } } }
}
for (let x = 0; x < W; x++) for (let y = 84; y < H; y++) L.p(x, y, whale_rp(A, 0.32 + (whale_fbm(x / 14, y / 3, 64) - 0.5) * 0.2 + (y - 84) * 0.004, x, y, 0.4));
}
const whale_floorNear = function (L, W, H, kx, F) {
const P = whale_P, A = P.ABY, R = whale_R;
for (let x = 0; x < W; x++) {
const u = x + 0.5 - kx;
for (let y = 92; y < H; y++) {
if (u > whale_stemU(y) - 1 && u < whale_sternEdge(y) + 1) continue;
if (u > whale_POOP && y >= whale_yP(u)) continue;
const n = whale_fbm(x / 10, y / 2.5, 65);
L.p(x, y, whale_rp(A, 0.35 + (n - 0.5) * 0.35 + (y - 92) * 0.008, x, y, 0.4));
}
}
for (const [u, s] of [[-230, 1], [-260, -1], [205, 1], [240, -1]]) {
for (let j = 0; j < 58; j++) {
const y = 119 - j, x = whale_M.round(kx + u + s * (whale_M.sin(j / 58 * 1.9) * 12));
for (let t = 0; t < 4; t++) if (x + t >= 0 && x + t < W) L.p(x + t, y, whale_lit(F, W, x + t, y, t === 0 ? 0.7 : t === 3 ? 0.12 : 0.32, R.woodC, P.WOODW, 0.15));
}
}
for (let n = 0; n < 10; n++) {
const u = (whale_h(n * 11 + 5) < 0.5 ? -1 : 1) * (175 + whale_h(n * 5 + 3) * 120), x0 = kx + u, h = 30 + whale_h(n * 13) * 40;
for (let j = 0; j < h; j++) { const x = whale_M.round(x0 + whale_M.sin(j * 0.15 + n) * 3), y = 118 - j; if (x >= 0 && x + 3 < W && y >= 0) { L.p(x, y, P.WEED[3]); L.p(x + 1, y, P.WEED[1]);
if (j % 7 === 3) { const d = (j / 7) & 1 ? 1 : -1; for (let b = 1; b < 5; b++) if (x + d * b >= 0) L.p(x + d * b + (d > 0 ? 1 : 0), y - (b >> 1), P.WEED[b < 3 ? 4 : 3]); } } }
}
}
const whale_wares = function (W, H, kx) {
const P = whale_P, L = Layer(W, H), BR = P.BRASS, IR = P.IRON, PO = P.POLE, RO = P.ROPE;
{ const cx = kx - 100, by = 96;
for (let y = by - 9; y < by; y++) for (let x = cx - 9; x <= cx + 9; x++) { let i = 5 + (y === by - 9 ? 2 : 0) - (x === cx + 9 ? 2 : 0) - (y === by - 1 ? 2 : 0); let c = P.WOODW[whale_cl(i, 0, 10)]; if (x === cx - 5 || x === cx + 5) c = IR[4]; L.p(x, y, c); }
for (let x = cx - 9; x <= cx + 9; x++) { L.p(x + 2, by - 14, P.WOODW[6]); L.p(x + 1, by - 13, P.WOODW[5]); L.p(x + 1, by - 12, P.WOODW[4]); L.p(x, by - 11, P.WOODW[3]); L.p(x, by - 10, '#0a0604'); }
whale_gem(L, cx - 7, by - 13, P.GEM[0], 2); whale_gem(L, cx - 2, by - 14, P.GEM[1], 3); whale_gem(L, cx + 5, by - 12, P.GEM[5], 2); whale_gem(L, cx + 1, by - 11, P.GEM[2], 1); }
{ const x0 = kx - 88, by = 95;
for (let i = 0; i < 17; i++) { const f = i / 16, h = whale_M.max(1, whale_M.round(5.5 * (1 - f * f) + 0.5)), lift = whale_M.round(f * f * f * 5);
for (let j = 0; j < h; j++) L.p(x0 + i, by - lift - j, P.IVORY[whale_cl(whale_M.round(2 + j * 0.9 - f * 0.5 + (j === h - 1 ? 1 : 0)), 1, 6)]); }
for (const [i, j] of [[4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [5, 3], [6, 4], [6, 5], [7, 3]]) L.p(x0 + i, by - j, '#2a2018');
}
whale_tile(L, kx - 64, 89, 'H', true); whale_tile(L, kx - 56, 89, 'O', true);
{ const x0 = kx - 44, y = 92; for (let i = 0; i < 16; i++) { const r = 1 + i * 0.18; for (let j = -whale_M.round(r); j <= whale_M.round(r); j++) L.p(x0 + i, y - whale_M.round(i * 0.25) + j, P.IVORY[whale_cl(whale_M.round(4 - j * 1.2 - i * 0.05), 0, 6)]); } L.p(x0 + 16, y - 4, BR[5]).p(x0 + 17, y - 4, BR[3]); }
{ const ox = kx - 12, oy = 91; for (let y = oy - 4; y <= oy + 4; y++) for (let x = ox - 5; x <= ox + 5; x++) { const d = whale_M.hypot(x + 0.5 - ox, (y + 0.5 - oy) * 1.2); if (d > 5) continue; L.p(x, y, d > 3.8 ? BR[whale_cl(whale_M.round(4 - (x - ox) * 0.4 - (y - oy) * 0.4), 1, 7)] : d > 3.2 ? '#6e6a56' : '#b0ac94'); } L.p(ox, oy - 2, '#c8483a').p(ox, oy - 1, '#a83a2e').p(ox, oy, '#2a241c').p(ox, oy + 1, '#5a5444'); }
{ const x0 = kx + 24, y = 93; for (let i = 0; i < 20; i++) { const r = i < 7 ? 2 : i < 14 ? 1.6 : 1.2; for (let j = -2; j <= 2; j++) if (whale_M.abs(j) <= r) L.p(x0 + i, y + j, BR[whale_cl(whale_M.round(4 - j * 1.4 + (i === 6 || i === 13 ? 2 : 0)), 0, 7)]); } }
{ const x0 = kx + 52; for (let k = 0; k < 4; k++) for (let i = 0; i < 22; i++) L.p(x0 + i, 93 - k - whale_M.round(whale_M.sin(i / 21 * 3.1) * 2), P.IVORY[3 + (k & 1)]); for (const xx of [x0 + 5, x0 + 15]) for (let y = 89; y < 95; y++) L.p(xx, y, RO[3]); }
L.outlineSel(0.75);
return L;
}
const whale_deep = function (L, W, H, kx) {
const A = whale_P.ABY;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const n = whale_fbm(x / 40, y / 18, 81);
L.d[y * W + x] = whale_rp(A, 0.14 + (1 - y / H) * 0.12 + (n - 0.5) * 0.14, x, y, 0.5);
}
}
const whale_TIMES = { enter: 7300 };
const whale_IC = new Map(), whale_SC = new Map();
const whale_ci = function (c) { let v = whale_IC.get(c); if (v === undefined) { v = parseInt(c.slice(1), 16); whale_IC.set(c, v); } return v; }
const whale_PALS = [], whale_PALI = new Map();
const whale_pal = function (n) { let v = whale_PALI.get(n); if (v === undefined) { v = whale_PALS.length; whale_PALS.push(whale_cs(n)); whale_PALI.set(n, v); } return v; }
const whale_cs = function (n) { let v = whale_SC.get(n); if (v === undefined) { v = '#' + (0x1000000 | n).toString(16).slice(1); whale_SC.set(n, v); } return v; }
const whale_mi = function (a, b, t) {
if (t <= 0.015) return a; if (t >= 0.985) return b;
t = whale_M.round(t * 32) / 32; const u = 1 - t;
return (whale_M.round(((a >> 16) & 255) * u + ((b >> 16) & 255) * t) << 16) | (whale_M.round(((a >> 8) & 255) * u + ((b >> 8) & 255) * t) << 8) | whale_M.round((a & 255) * u + (b & 255) * t);
}
const whale_RI = new Map();
const whale_ri = function (R) { let v = whale_RI.get(R); if (!v) { v = R.map(whale_ci); whale_RI.set(R, v); } return v; }
const whale_rpi = function (R, v, x, y, dw) {
const f = whale_cl(v, 0, 0.9999) * (R.length - 1), i = whale_M.floor(f), fr = f - i, w = dw === undefined ? 0.22 : dw;
const th = 0.5 + (whale_BAY[((y & 1) << 1) | (x & 1)] - 0.375) * w * 2;
return R[whale_M.min(R.length - 1, i + (fr > th ? 1 : 0))];
}
const whale_sparse = function (L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(whale_ci(L.d[i])); }
return { idx: Int32Array.from(idx), col: Int32Array.from(col), cs: col.map(whale_cs) };
}
const whale_lay = function (buf, sp, W, H, dx, dy) {
const idx = sp.idx, col = sp.cs, n = idx.length;
if (!dx && !dy) { for (let k = 0; k < n; k++) buf[idx[k]] = col[k]; return; }
for (let k = 0; k < n; k++) { const i = idx[k], x = i % W + dx, y = ((i / W) | 0) + dy; if (x >= 0 && y >= 0 && x < W && y < H) buf[y * W + x] = col[k]; }
}
const whale_halos = function (W, H, kx) {
const out = [];
for (const [lx, ly, , s] of whale_lightsAt(kx)) for (const [col, r, k] of [[whale_P.GLOW, 22 * s + 6, 0.2 * s], ['#fff0c8', 7, 0.3 * s]]) {
const idx = [], f = [];
for (let y = whale_M.floor(ly - r); y <= ly + r; y++) for (let x = whale_M.floor(lx - r); x <= lx + r; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const dd = whale_M.hypot(x + 0.5 - lx, (y + 0.5 - ly) * 1.1) / r; if (dd >= 1) continue;
let ff = (1 - dd) * (1 - dd) * k; if (dd > 0.55 && ((x + y) & 1)) ff *= 0.6;
idx.push(y * W + x); f.push(ff);
}
out.push({ col: whale_ci(col), idx: Int32Array.from(idx), f: Float32Array.from(f) });
}
return out;
}
const whale_haloOn = function (buf, HL, mask) {
for (const h of HL) { const { idx, f, col } = h; for (let k = 0; k < idx.length; k++) { const i = idx[k]; if (mask && !mask[i]) continue; buf[i] = whale_mi(buf[i], col, f[k]); } }
}
const whale_sparseLit = function (L, HL) {
const N = L.d.length, buf = new Int32Array(N), m = new Uint8Array(N);
for (let i = 0; i < N; i++) if (L.d[i]) { buf[i] = whale_ci(L.d[i]); m[i] = 1; }
whale_haloOn(buf, HL, m);
const idx = [], col = []; for (let i = 0; i < N; i++) if (m[i]) { idx.push(i); col.push(buf[i]); }
return { idx: Int32Array.from(idx), col: Int32Array.from(col), cs: col.map(whale_cs) };
}
const whale_PC = new Map();
const whale_pm = function (key, fn) { let v = whale_PC.get(key); if (v === undefined) { if (whale_PC.size > 600) { whale_PC.clear(); whale_WARM.clear(); } v = fn(); whale_PC.set(key, v); } return v; }
const whale_TX = { s0: -112, ds: 0.75, ns: 1640, nt: 161 };
let whale_TXC = null;
const whale_tex = function () {
if (whale_TXC) return whale_TXC;
const { s0, ds, ns, nt } = whale_TX, a = new Float32Array(ns * nt), b = new Float32Array(ns * nt), dth = whale_M.PI / (nt - 1);
for (let j = 0; j < nt; j++) {
const th = -whale_M.PI / 2 + j * dth, edge = 1 - whale_ss(0.75, 1.1, whale_M.abs(th));
for (let i = 0; i < ns; i++) {
const s = s0 + i * ds, k = j * ns + i;
const ph = s / 10 + 1.3 * whale_M.sin(th * 2.2 + s * 0.012) + 3.2 * (whale_fbm(s / 34, th * 2.4, 9) - 0.5);
const fu = ph - whale_M.floor(ph), bulge = whale_M.pow(whale_M.sin(whale_M.PI * fu), 0.55) - 0.62;
const seg = whale_vn(s / 16 + whale_M.floor(ph) * 3.1, th * 2.6, 12), brk = whale_ss(0.2, 0.55, seg);
const amp = whale_ss(14, 40, s) * (0.35 + 0.65 * whale_fbm(s / 40, th * 2, 11)) * edge * (0.35 + 0.65 * brk);
a[k] = amp * 1.7 * bulge + (s < 20 ? 0.3 * whale_M.sin(th * 22 + whale_fbm(s / 20, th * 3, 13) * 3) : 0);
b[k] = (whale_fbm(s / 9, th * 8, 3) - 0.5) * 0.3;
}
}
return whale_TXC = { a, b };
}
const whale_tx = function (A, s, th) {
const { s0, ds, ns, nt } = whale_TX, span = (ns - 1) * ds;
let fs = s - s0; if (fs < 0) fs = 0; else if (fs >= span) fs %= span;
fs /= ds; const ft = (th + whale_M.PI / 2) * (nt - 1) / whale_M.PI;
const i0 = fs | 0, j0 = whale_M.min(nt - 2, whale_M.max(0, ft | 0)), fi = fs - i0, fj = whale_cl(ft - j0, 0, 1), i1 = whale_M.min(ns - 1, i0 + 1), r0 = j0 * ns, r1 = r0 + ns;
return (A[r0 + i0] * (1 - fi) + A[r0 + i1] * fi) * (1 - fj) + (A[r1 + i0] * (1 - fi) + A[r1 + i1] * fi) * fj;
}
const whale_swim = function (s) { return 0.3 + 0.7 * whale_ss(60, 700, s); }
const whale_poseY = function (S, s, pose) {
return whale_CAM.Y0 - S * whale_CAM.rise + whale_bend(s) + pose.Y + (pose.pt || 0) * s - (pose.bd || 0) * whale_M.max(0, 1 - ((s - 160) / 200) ** 2) + pose.A * whale_swim(s) * whale_M.sin(s / 150 - pose.ph);
}
const whale_axisP = function (kx, S, pose, s) {
const C = whale_CAM, cs = whale_M.cos(C.phi), sn = whale_M.sin(C.phi), Z = C.Z0 + S * sn, X = C.X0 + S * cs, Y = whale_poseY(S, s, pose), rl = C.f * whale_radL(s) / Z;
return { x: kx + C.f * X / Z, y: C.cy + C.f * Y / Z, r: rl, ru: C.f * whale_radU(s) / Z, rl, Z };
}
const whale_G = function (W, H) {
return whale_pm('G' + W + '|' + H, () => {
const kx = whale_kx(W), N = W * H, C = whale_CAM, sn = whale_M.sin(C.phi), F = whale_lightField(W, H, kx), HL = whale_halos(W, H, kx), LS = whale_lightsAt(kx);
const L0 = Layer(W, H); whale_deep(L0, W, H, kx); whale_floorFar(L0, W, H, kx);
const bg = new Int32Array(N); for (let i = 0; i < N; i++) bg[i] = whale_ci(L0.d[i]);
const S = new Float32Array(W), Zc = new Float32Array(W), kk = new Float32Array(W), far = new Float32Array(W);
for (let x = 0; x < W; x++) { S[x] = whale_Sat(kx, x); Zc[x] = C.Z0 + S[x] * sn; kk[x] = C.Z0 / Zc[x]; far[x] = whale_cl((Zc[x] - 260) / 300, 0, 1); }
const ea = whale_axis(kx, 0), E0 = { x: whale_M.round(ea.x), y: whale_M.round(whale_surf(ea, whale_EYE.th)) };
const sh = new Float32Array(N), spill = new Float32Array(N), lv = new Float32Array(N * 3);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x; sh[i] = whale_shaftAt(kx, x, y, W);
spill[i] = whale_M.exp(-(((x + 0.5 - whale_shaftC(kx, W, y)) / 30) ** 2) - (((y - E0.y) / 34) ** 2));
let vx = 0, vy = 0, vz = 0;
for (const [lx, ly, lz, s, r, hk] of LS) {
if (!hk) continue;
const dx = lx - (x + 0.5), dy = ly - (y + 0.5), dz = lz + 6, d = whale_M.sqrt(dx * dx + dy * dy + dz * dz), w = s * hk / (1 + (d / (r * 0.9)) ** 2.6) * 1.8 / d;
vx += dx * w; vy += dy * w; vz += dz * w;
}
lv[i * 3] = vx; lv[i * 3 + 1] = vy; lv[i * 3 + 2] = vz;
}
const ship = {}, rig = {};
let fire = null;
for (const k of [1, 0.15]) {
const Fk = { lw: F.lw, lc: F.lc.map(v => v * k) }, L = Layer(W, H), LR = Layer(W, H);
whale_rigging(LR, W, H, kx, Fk); whale_deck(L, W, H, kx, Fk); whale_deckThings(L, W, H, kx, Fk); whale_stern(L, W, H, kx, Fk);
whale_floorNear(L, W, H, kx, Fk); whale_counter(L, W, H, kx, Fk); whale_bow(L, W, H, kx, Fk);
{ const LL = Layer(W, H), [cx] = LS[3]; whale_lantern(LL, whale_M.round(cx - 0.5), 96, 0); LL.outlineSel(0.7); for (let i = 0; i < N; i++) if (LL.d[i]) L.d[i] = LL.d[i]; }
if (!fire) { const fi = [], fc = []; for (let i = 0; i < N; i++) { const c = L.d[i], u = i % W - kx; if (c && u > -90 && u < -34 && whale_FIRE.indexOf(c) >= 0) { fi.push(i); fc.push(whale_FIRE.indexOf(c)); } } fire = { idx: Int32Array.from(fi), lev: Int8Array.from(fc) }; }
ship[k] = whale_sparseLit(L, HL);
const rs = whale_sparseLit(LR, HL); rig[k] = {}; for (let ln = -2; ln <= 2; ln++) rig[k][ln] = whale_shear(rs, W, ln);
}
const WR = whale_wares(W, H, kx);
for (let i = 0; i < N; i++) if (WR.d[i]) { const w = whale_cl(F.lw[i], 0, 1.2), s = F.lc[i]; WR.d[i] = whale_mx(whale_mx(whale_mx(WR.d[i], whale_P.GLOW, whale_M.min(0.3, w * 0.25)), whale_P.SHAFT, s * 0.2), whale_P.ABY[2], whale_cl(0.55 - w * 0.5 - s * 0.35, 0, 0.6)); }
const wares = whale_sparseLit(WR, HL);
const cov = new Uint8Array(N), c2 = new Uint8Array(N), hid = new Uint8Array(N);
for (const i of ship[1].idx) cov[i] = 1;
for (let i = 0; i < N; i++) c2[i] = cov[i] && (i < W || cov[i - W]) ? 1 : 0;
for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
let all = 1; for (let j = -2; j <= 2 && all; j++) for (let k = -2; k <= 2; k++) if (!c2[(y + j) * W + x + k]) { all = 0; break; }
hid[y * W + x] = all;
}
return { kx, F, HL, LS, bg, S, Zc, kk, far, E0, sh, spill, lv, ship, rig, fire, wares, hid };
});
}
const whale_MASTB = 86;
const whale_shearX = function (y, ln) { return !ln || y >= whale_MASTB ? 0 : whale_M.round(ln * (whale_MASTB - y) / whale_MASTB); }
const whale_shear = function (sp, W, ln) {
if (!ln) return sp;
const idx = [], cs = [];
for (let k = 0; k < sp.idx.length; k++) { const i = sp.idx[k], y = (i / W) | 0, x = i % W + whale_shearX(y, ln); if (x >= 0 && x < W) { idx.push(y * W + x); cs.push(sp.cs[k]); } }
return { idx: Int32Array.from(idx), cs };
}
const whale_layShear = function (buf, sp, W, H, dy, ln) {
const idx = sp.idx, col = sp.cs;
for (let k = 0; k < idx.length; k++) { const i = idx[k], y0 = (i / W) | 0, x = i % W + whale_shearX(y0, ln), y = y0 + dy; if (x >= 0 && y >= 0 && x < W && y < H) buf[y * W + x] = col[k]; }
}
const whale_FIRE = ['#3a140a', '#5a1e0c', '#8a2c12', '#c8582a', '#e0682a', '#e0702e', '#e07a34', '#ffa848', '#ffd27a', '#ffe9b0'];
const whale_BARN = (() => {
const rb = rnd(5), out = [];
for (let n = 0; n < 26; n++) {
const s = -40 + rb() * 460, th = (rb() - 0.5) * 1.6, m = 3 + whale_M.floor(rb() * 6), cl = [];
for (let j = 0; j < m; j++) cl.push([(rb() - 0.5) * 8, (rb() - 0.5) * 5, rb() < 0.35 ? 2 : 1]);
out.push([s, th, cl]);
}
return out;
})();
const whale_barnI = function (buf, W, H, x, y, s, k) {
const B = whale_P.BARN.map(c => whale_ci(whale_mx(c, '#060c10', whale_cl(0.85 - k * 0.8, 0.04, 0.9))));
const p = (xx, yy, c) => { if (xx >= 0 && yy >= 0 && xx < W && yy < H) buf[yy * W + xx] = c; };
if (s === 1) { p(x, y, B[4]); p(x + 1, y, B[2]); p(x, y - 1, B[5]); p(x + 1, y - 1, B[1]); return; }
for (let i = -1; i < 3; i++) p(x + i, y, B[2]); p(x - 1, y, B[4]); p(x, y, B[5]); p(x + 2, y, B[1]);
p(x - 1, y - 1, B[4]); p(x, y - 1, B[0]); p(x + 1, y - 1, B[1]); p(x + 2, y - 1, B[2]); p(x, y - 2, B[6]); p(x + 1, y - 2, B[3]);
}
const whale_harpPtsP = function (kx, h, pose, hi) {
const [hs, ht, len, ang0, bend] = h, a = whale_axisP(kx, hs - pose.D, pose, hs), k = whale_CAM.Z0 / a.Z;
const ang = ang0 + pose.sw * whale_M.sin(pose.fw * 0.7 + hi * 1.9);
const wx = a.x, wy = whale_surf(a, ht), n = len * k * 1.15, ca = whale_M.cos(ang), sa = whale_M.sin(ang), pts = [];
for (let j = 0; j <= n; j += 0.5) {
const f = j / n, b = f < 0.36 ? whale_M.sin(f / 0.36 * whale_M.PI) * bend * 3 * k : 0, off = f < 0.36 ? 0 : bend * 0.6 * k;
pts.push([wx + j * ca - (b + off) * sa, wy + j * sa + (b + off) * ca, f]);
}
return { pts, k, wx, wy, ang };
}
const whale_part_harpoons = function (L, W, H, kx, pose) {
const P = whale_P, IR = P.IRON, PO = P.POLE, RO = P.ROPE;
let h2 = null;
whale_HARP.forEach((h, hi) => {
const { pts, k, wx, wy, ang } = whale_harpPtsP(kx, h, pose, hi), broken = h[5];
if (hi === 1) { const s = pts.find(p => p[2] >= 0.45); h2 = [s[0], s[1]]; }
if (wx < -40 || wx > W + 40 || wy < -60 || wy > H + 20) return;
const th = k > 0.95 ? 3 : k > 0.6 ? 2 : 1, end = broken ? 0.72 : 1;
let nx = -whale_M.sin(ang), ny = whale_M.cos(ang); if (ny > 0) { nx = -nx; ny = -ny; }
for (const [x, y, f] of pts) if (f > 0.05 && f < end) for (let t = 0; t < th; t++) L.p(whale_M.round(x - 1 - nx * t), whale_M.round(y + 2 - ny * t), '#060b10');
if (k > 0.5) {
const s = pts.find(p => p[2] >= 0.45), sx = s[0], sy = s[1], dir = whale_M.cos(ang) > 0 ? 1 : -1, dr = pose.dr;
if (hi !== 1) {
const ctl = hi === 0 ? [[sx, sy], [sx - 6 + dr * 8, sy + 6 - dr * 3], [sx - 14 + dr * 16, sy + 20 - dr * 8], [sx - 20 + dr * 26, sy + 46 - dr * 16]]
: [[sx, sy], [sx + dir * 3 * k + dr * 6, sy + 8 * k - dr * 2], [sx + dir * 5 * k + dr * 12, sy + 24 * k - dr * 6], [sx + dir * 3 * k + dr * 20, sy + 50 * k - dr * 12]];
const ln = whale_cr(ctl, 18, false);
ln.forEach(([x, y]) => L.p(whale_M.round(x) - 1, whale_M.round(y) + 2, '#05080c'));
ln.forEach(([x, y], j) => L.p(whale_M.round(x), whale_M.round(y), RO[(j >> 2) & 1 ? 4 : 3]));
}
}
for (const [x, y, f] of pts) {
if (f > end) break;
const iron = f < 0.36, sock = !iron && f < 0.44, seize = f >= 0.44 && f < 0.5;
if (iron) {
L.p(whale_M.round(x), whale_M.round(y), IR[f < 0.08 ? 1 : 2]);
if (k > 0.8) L.p(whale_M.round(x + nx), whale_M.round(y + ny), f > 0.1 && (whale_M.round(f * 40) % 3 === 0) ? P.RUST[3] : IR[5]);
continue;
}
const tw = th + (sock ? 1 : 0);
for (let t = 0; t < tw; t++) {
const o = (tw - 1) / 2 - t, c = sock ? IR[t === 0 ? 6 : t === tw - 1 ? 1 : 4] : seize ? RO[t === 0 ? 7 : 4] : PO[t === 0 ? 5 : t === tw - 1 ? 1 : 3];
L.p(whale_M.round(x + nx * o), whale_M.round(y + ny * o), c);
}
}
const last = pts[whale_M.min(pts.length - 1, whale_M.floor(pts.length * end))], ex = whale_M.round(last[0]), ey = whale_M.round(last[1]);
if (broken) L.p(ex, ey - 1, PO[5]).p(ex + 1, ey - 2, PO[4]).p(ex - 1, ey - 1, PO[5]).p(ex, ey - 2, PO[3]);
else L.p(ex, ey, PO[5]).p(ex + 1, ey, PO[4]);
});
return h2;
}
const whale_EF = { u0: -42, v0: -32, st: 0.25, nu: 337, nv: 257 };
let whale_EFD = null;
const whale_eyeField = function () {
if (whale_EFD) return whale_EFD;
const F = whale_EF, o = whale_EO, n = F.nu * F.nv, m = new Float32Array(n), a = new Float32Array(n), tg = new Uint8Array(n);
for (let j = 0; j < F.nv; j++) for (let k = 0; k < F.nu; k++) {
const u = F.u0 + k * F.st, v = F.v0 + j * F.st, i = j * F.nu + k;
const g = whale_M.exp(-((u / 25) ** 2 + ((v - 1) / 17) ** 2));
m[i] = 1 - 0.7 * g;
let z = 4.5 * g;
const s = u / o.rx, as = whale_M.abs(s), qq = whale_M.max(0, 1 - s * s);
const ym = 0.8 - o.tilt * s, yt = ym - o.hu * whale_M.pow(qq, 0.62) + 0.5 * s * s, yb = ym + o.hl * whale_M.pow(qq, 0.5);
const fade = 1 - whale_ss(0.95, 1.45, as), dA = yt - v, dB = v - yb;
if (as < 1 && dA < 0 && dB < 0) { tg[i] = 4; a[i] = z + 2 + 1.2 * whale_M.sqrt(qq) * whale_M.exp(-(((v - ym) / 3) ** 2)); continue; }
z += fade * (3.3 * whale_M.exp(-(((dA - 2.2) / 1.9) ** 2)) - 0.9 * whale_M.exp(-(((dA - 4.5) / 0.7) ** 2)));
z += fade * (2.5 * whale_M.exp(-(((dB - 1.8) / 1.5) ** 2)) - 0.8 * whale_M.exp(-(((dB - 3.6) / 0.6) ** 2)));
if (as < 1.05 && ((dA >= 0 && dA < 1.1) || (dB >= 0 && dB < 1.1))) tg[i] = 3;
const rr = whale_M.hypot(u, v - 0.8), th = whale_M.atan2(v - 0.8, u);
for (const [ax, ay, a0, a1, A, sd] of whale_FOLDS) {
if (th < a0 - 0.3 || th > a1 + 0.3) continue;
const wob = 1 + 0.07 * (whale_vn(th * 3 + sd * 5, sd, 40) - 0.5) * 2;
const rho = whale_M.hypot(u / (ax * wob), (v - 0.8) / (ay * wob)), d = rr * (1 - 1 / rho);
if (d < -2 || d > 6) continue;
const span = whale_ss(a0 - 0.3, a0 + 0.25, th) * (1 - whale_ss(a1 - 0.25, a1 + 0.3, th)) * (0.5 + 0.5 * whale_vn(th * 4 + sd, sd * 3, 41));
z += A * span * (whale_M.exp(-(((d - 1.4) / 1.4) ** 2)) - 0.85 * whale_M.exp(-(((d + 0.1) / 0.55) ** 2)));
}
for (const an of [-0.55, -0.2, 0.15, 0.5]) {
const cx = u - o.rx - 0.5, cy = v - (0.8 - o.tilt), ca = whale_M.cos(an), sa = whale_M.sin(an), al = cx * ca + cy * sa, pr = -cx * sa + cy * ca;
if (al > 1 && al < 13 - whale_M.abs(an) * 6) z -= 0.9 * whale_M.exp(-((pr / 0.6) ** 2)) * (1 - al / 14);
}
a[i] = z;
}
return whale_EFD = { m, a, tg };
}
const whale_part_body = function (W, H, key, pose) {
return whale_pm('B' + W + '|' + H + '|' + key, () => {
const G = whale_G(W, H), kx = G.kx, N = W * H, C = whale_CAM, sn = whale_M.sin(C.phi), P = whale_P, buf = G.bg.slice();
let E = null, h2 = null;
if (!pose.none) {
const T = whale_tex(), on = new Uint8Array(N), Z = new Float32Array(N), TH = new Float32Array(N), SM = new Float32Array(N), tag = new Uint8Array(N), vt = new Float32Array(N);
const CP = new Float32Array(N), FD = new Float32Array(W), RK = new Float32Array(W), HID = G.hid;
{ const a = whale_axisP(kx, -pose.D, pose, 0); E = { x: whale_M.round(a.x), y: whale_M.round(whale_surf(a, whale_EYE.th)), k: C.Z0 / a.Z }; }
for (let x = 0; x < W; x++) {
const S = G.S[x], s = S + pose.D; if (s > whale_SEND || s < whale_FRONT - 22) continue;
const Zx = G.Zc[x], y0 = C.cy + C.f * whale_poseY(S, s, pose) / Zx, ru = C.f * whale_radU(s) / Zx, rl = C.f * whale_radL(s) / Zx, k = G.kk[x];
FD[x] = whale_fade(s); RK[x] = 1 - whale_rimFade(s);
const wave = 1 + pose.fl * whale_M.sin(s / 25 - pose.fw), kc = k * whale_M.cos(C.phi) * 0.9;
const rk = [], hp = [];
for (const R of whale_RAKE) if (s > R[0] && s < R[1]) { const u = (s - R[0]) / (R[1] - R[0]); rk.push(R[2] + (R[3] - R[2]) * u, 0.55 + 0.4 * whale_M.sin(u * 8 + R[0])); }
for (const h of whale_HARP) if (whale_M.abs(s - h[0]) * kc < 6 * k + 2) hp.push(h);
const ri = whale_M.floor(s / 34);
const ya = whale_M.max(0, whale_M.ceil(y0 - ru - 0.5)), yb = whale_M.min(H - 1, whale_M.floor(y0 + rl - 0.5));
for (let y = ya; y <= yb; y++) {
const dy = y + 0.5 - y0, r = dy < 0 ? ru : rl, q = dy / r; if (q <= -1 || q >= 1) continue;
const th = whale_M.asin(q), dfr = s - whale_frontT(th); if (dfr < 0) continue;
const i = y * W + x;
on[i] = 1; TH[i] = th; SM[i] = s; CP[i] = dfr < whale_FR ? whale_capd(dfr) : 0;
if (HID[i]) continue;
let z = k * wave * whale_tx(T.a, s, th) + whale_tx(T.b, s, th);
for (let n = 0; n < rk.length; n += 2) {
const d = whale_M.abs(th - rk[n]) * r, w = rk[n + 1];
if (d < w + 0.8) { z += 0.7 * whale_M.exp(-((d / 0.9) ** 2)); if (d < w) tag[i] = 1; }
}
{ const rj = whale_M.floor((th + 2) * 4.5), rh = whale_h(ri * 31 + rj * 7 + 5);
if (rh < 0.12) { const c2 = (ri + 0.5) * 34 + (rh - 0.1) * 60, ct = (rj + 0.5) / 4.5 - 2, e1 = (s - c2) * k * 0.9, e2 = (th - ct) * r, d = whale_M.abs(whale_M.sqrt(e1 * e1 + e2 * e2) - (2 + rh * 8) * k); if (d < 0.6) tag[i] = 1; } }
for (let n = 0; n < hp.length; n++) {
const hs = hp[n][0], ht = hp[n][1], ds = (s - hs) * kc, dt = (th - ht) * r, d = whale_M.sqrt(ds * ds + dt * dt);
if (d < 6 * k + 1) { z += (1.4 * whale_M.exp(-(((d / k - 3.2) / 1.2) ** 2)) - 2.2 * whale_M.exp(-(((d / k) / 1.4) ** 2))) * k; if (d < 1.6 * k) tag[i] = 6; else if (d < 4.2 * k && d > 2.6 * k) tag[i] = 1; }
if (dt > 1 && dt < 26 * k && whale_M.abs(ds - whale_M.sin(dt * 0.3) * 0.6) < 1.6 * k * (1 - dt / (28 * k)) && whale_vn(s * 0.58, th * 18, 21 + hs) > 0.4) tag[i] = 2;
}
Z[i] = z;
}
}
if (E.x > -50 && E.x < W + 50 && E.y > -40 && E.y < H + 40) {
const ke = E.k, F = whale_EF, EF = whale_eyeField(), nu = F.nu, M = EF.m, A = EF.a, TG = EF.tg, fmx = nu - 1.001, fmy = F.nv - 1.001;
for (let y = whale_M.max(0, whale_M.floor(E.y - 30 * ke)); y < whale_M.min(H, E.y + 30 * ke); y++) for (let x = whale_M.max(0, whale_M.floor(E.x - 40 * ke)); x < whale_M.min(W, E.x + 40 * ke); x++) {
const i = y * W + x; if (!on[i]) continue;
let fu = ((x + 0.5 - E.x) / ke - F.u0) / F.st, fv = ((y + 0.5 - E.y) / ke - F.v0) / F.st;
fu = fu < 0 ? 0 : fu > fmx ? fmx : fu; fv = fv < 0 ? 0 : fv > fmy ? fmy : fv;
const k0 = fu | 0, j0 = fv | 0, du = fu - k0, dv = fv - j0, q = j0 * nu + k0;
const w00 = (1 - du) * (1 - dv), w10 = du * (1 - dv), w01 = (1 - du) * dv, w11 = du * dv;
const mm = M[q] * w00 + M[q + 1] * w10 + M[q + nu] * w01 + M[q + nu + 1] * w11, aa = A[q] * w00 + A[q + 1] * w10 + A[q + nu] * w01 + A[q + nu + 1] * w11;
Z[i] = Z[i] * mm + ke * aa;
const tg = TG[whale_M.round(fv) * nu + whale_M.round(fu)]; if (tg) tag[i] = tg;
}
}
const HIDE = whale_ri(P.HIDE), HIDEW = whale_ri(P.HIDEW), SCAR = whale_ri(P.SCAR), RUST = whale_ri(P.RUST), LIDR = whale_ri(P.LIDR), ABY3 = whale_ci(P.ABY[3]);
const T6 = whale_mi(whale_ci(P.RUST[1]), whale_ci('#05080a'), 0.5), LS = whale_norm(-0.25, -0.6, 0.76), shk = pose.sh, amb = pose.amb === undefined ? 1 : pose.amb;
const hx = LS[0], hy = LS[1], hz = LS[2] + 1, hl = whale_M.hypot(hx, hy, hz), E0y = G.E0.y;
const Bz = new Float32Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x; if (!on[i] || HID[i]) continue;
const zi = Z[i], a = x > 0 && on[i - 1] ? Z[i - 1] : zi, b = x < W - 1 && on[i + 1] ? Z[i + 1] : zi, c = y > 0 && on[i - W] ? Z[i - W] : zi, d = y < H - 1 && on[i + W] ? Z[i + W] : zi;
Bz[i] = (zi * 2 + a + b + c + d) / 6;
}
const band = new Float32Array(H); for (let y = 0; y < H; y++) band[y] = (0.35 + 1.25 * whale_M.exp(-(((y - E0y - 1) / 20) ** 2))) * (y < E0y - 14 ? 0.72 : 1);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x; if (!on[i] || HID[i]) continue;
const th = TH[i], cap = CP[i], cth = whale_M.cos(th), zi = Z[i], bi = Bz[i];
const gl = x > 0 && on[i - 1] ? Z[i - 1] : zi, gr = x < W - 1 && on[i + 1] ? Z[i + 1] : zi, gu = y > 0 && on[i - W] ? Z[i - W] : zi, gd = y < H - 1 && on[i + W] ? Z[i + W] : zi;
const bl = x > 0 && on[i - 1] ? Bz[i - 1] : bi, br = x < W - 1 && on[i + 1] ? Bz[i + 1] : bi, bu = y > 0 && on[i - W] ? Bz[i - W] : bi, bd = y < H - 1 && on[i + W] ? Bz[i + W] : bi;
let nx = -sn * cth * 0.55 - cap * 1.4 - (br - bl) * 0.6, ny = whale_M.sin(th) - (bd - bu) * 0.6, nz = cth * (1 - cap * 0.6);
const nl = whale_M.sqrt(nx * nx + ny * ny + nz * nz) || 1; nx /= nl; ny /= nl; nz /= nl;
const sh = G.sh[i] * shk;
const shaft = sh > 0 ? sh * whale_M.max(0, nx * LS[0] + ny * LS[1] + nz * LS[2] + 0.3) * band[y] : 0;
const spec = sh > 0 ? whale_M.pow(whale_M.max(0, (nx * hx + ny * hy + nz * hz) / hl), 26) * sh * 0.9 : 0;
const lamp = whale_M.max(0, nx * G.lv[i * 3] + ny * G.lv[i * 3 + 1] + nz * G.lv[i * 3 + 2]);
const far = G.far[x];
const sky = ((0.092 + 0.1 * whale_M.max(0, -ny * 0.8 + nz * 0.3)) * (1 - far * 0.65) * (1 - whale_ss(0.6, 1, whale_M.abs(th)) * 0.6)
+ 0.16 * whale_ss(0.55, 1.15, th) * (1 - far * 0.5)) * amb + 0.13 * G.spill[i] * shk;
const cav = (gl + gr + gu + gd) / 4 - zi;
let v = (sky + shaft + lamp) * whale_cl(1 - cav * 0.5, 0.45, 1.3) + spec;
v = 1 - whale_M.exp(-v * 1.5); v *= 1 - far * 0.45; vt[i] = v;
const wf = whale_cl(lamp / (lamp + shaft + sky + 0.0001), 0, 1);
let c = whale_mi(whale_rpi(HIDE, v, x, y, 0.16), whale_rpi(HIDEW, v, x, y, 0.16), whale_M.round(wf * wf * 4) / 4 * 0.85);
const tg = tag[i];
if (tg === 1) c = whale_mi(c, whale_rpi(SCAR, v * 1.05, x, y), 0.15 + v * 0.4);
else if (tg === 2) c = whale_mi(c, RUST[whale_cl(whale_M.round(v * 6), 0, 5)], 0.55);
else if (tg === 6) c = T6;
c = whale_mi(c, ABY3, (1 - v) * 0.3 + far * 0.25);
buf[i] = FD[x] > 0 ? whale_mi(c, buf[i], FD[x]) : c;
}
const RT = whale_ci('#6a8a92'), RB = whale_ci('#5e828a'), RF = whale_ci('#5a7a84'), ka = 0.4 + 0.6 * amb;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x; if (!on[i]) continue;
const fk = RK[x];
if (y > 0 && !on[i - W]) { buf[i] = whale_mi(buf[i], RT, 0.35 * ka * fk); if (y + 1 < H && on[i + W]) buf[i + W] = whale_mi(buf[i + W], RT, 0.18 * ka * fk); }
if (y + 1 < H && !on[i + W]) { buf[i] = whale_mi(buf[i], RB, 0.32 * ka * fk); if (y > 0 && on[i - W]) buf[i - W] = whale_mi(buf[i - W], RB, 0.16 * ka * fk); }
if (x > 0 && !on[i - 1]) { buf[i] = whale_mi(buf[i], RF, 0.4 * fk); if (x + 1 < W && on[i + 1]) buf[i + 1] = whale_mi(buf[i + 1], RF, 0.18 * fk); }
}
for (const [s0, th, cl] of whale_BARN) {
const a = whale_axisP(kx, s0 - pose.D, pose, s0), k = C.Z0 / a.Z, cx = a.x, cy = whale_surf(a, th);
if (cx < -10 || cx > W + 10 || cy < -10 || cy > H + 10) continue;
for (const [ox, oy, big] of cl) {
const x = whale_M.round(cx + ox * k), y = whale_M.round(cy + oy * k), i = y * W + x;
if (x < 0 || y < 0 || x >= W || y >= H || !on[i] || tag[i] === 4 || whale_M.hypot(x - E.x, y - E.y) < 18 * E.k) continue;
whale_barnI(buf, W, H, x, y, k > 0.8 && big === 2 ? 2 : 1, whale_cl(vt[i] * 1.3, 0, 1));
}
}
const HLy = Layer(W, H); h2 = whale_part_harpoons(HLy, W, H, kx, pose);
const GLOW = whale_ci(P.GLOW), CS = whale_ci('#b8e8dc');
for (let i = 0; i < N; i++) if (HLy.d[i]) {
const x = i % W, y = (i / W) | 0, s = G.sh[i] * shk, w = G.F.lw[i];
buf[i] = whale_mi(whale_mi(whale_mi(whale_ci(HLy.d[i]), CS, s * 0.25), GLOW, whale_M.min(0.35, w * 0.3)), ABY3, 0.38 - s * 0.32 - w * 0.25);
}
}
const SH = whale_ci(P.SHAFT);
for (let y = 0; y < 100 && y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, s = G.sh[i]; if (s > 0.05) buf[i] = whale_mi(buf[i], SH, whale_M.min(0.2, s * 0.15) * pose.sh); }
whale_haloOn(buf, G.HL);
if (pose.none) h2 = [kx + 120, -50];
const pix = new Uint16Array(N); let lc = -1, lp = 0;
for (let i = 0; i < N; i++) { const c = buf[i]; if (c !== lc) { lc = c; lp = whale_pal(c); } pix[i] = lp; }
return { pix, E, h2 };
});
}
const whale_part_eye = function (o, irx, iry, sc) {
const key = 'E' + o + '|' + irx + '|' + iry + '|' + sc;
return whale_pm(key, () => {
const P = whale_P, Eo = whale_EO, out = [], put = (x, y, c) => out.push(x, y, whale_ci(c));
if (o <= 0) {
const rx = Eo.rx * sc;
for (let x = whale_M.floor(-rx); x <= rx; x++) {
const s = (x + 0.5) / rx; if (whale_M.abs(s) >= 0.95) continue;
const y = whale_M.round(0.8 * sc - Eo.tilt * s * sc + 0.6 * sc);
put(x, y, whale_M.abs(s) < 0.75 ? '#060a0e' : '#0e161c');
if (whale_M.abs(s) < 0.6 && sc > 0.85) put(x, y - 1, '#3a5260');
}
return out;
}
const ix = -3.6 + irx, iy = 1.5 + iry, ri = 6, rxi = 8.2;
for (let x = whale_M.floor(-Eo.rx); x <= Eo.rx; x++) {
const s = (x + 0.5) / Eo.rx; if (whale_M.abs(s) >= 1) continue;
const ym = 0.8 - Eo.tilt * s, q = 1 - s * s, yt = ym - Eo.hu * o * whale_M.pow(q, 0.62) + 0.5 * s * s * whale_M.min(1, o), yb = ym + Eo.hl * o * whale_M.pow(q, 0.5);
if (yb - yt < 0.6) { put(x, whale_M.round(ym + 0.3), '#0b0306'); continue; }
for (let y = whale_M.ceil(yt - 0.5); y <= whale_M.floor(yb - 0.5); y++) {
const px = x + 0.5, py = y + 0.5, dx = px - ix, dy = py - iy, d = whale_M.hypot(dx * ri / rxi, dy), under = py - yt;
let c;
if (d < ri) {
const pu = whale_M.abs(dy - 0.3 + dx * dx * 0.016) < 1.2 && whale_M.abs(dx) < 4.1 - whale_M.abs(dy) * 0.5;
if (pu) c = P.PUP;
else {
let v = 2.5 - d / ri * 1.0 + whale_M.max(0, dy - 0.3) * 1.05 + dx * 0.12;
if (d > ri - 1.0) v = 0.8 + whale_M.max(0, dy) * 0.4;
if (whale_h2(whale_M.floor(whale_M.atan2(dy, dx) * 6 + 30), whale_M.floor(d * 1.4)) < 0.3) v -= 0.8;
c = P.IRIS[whale_cl(whale_M.round(v), 0, 8)];
}
} else {
const cn = px / Eo.rx;
c = P.SCL[whale_cl(whale_M.round(3.6 - whale_M.max(0, cn) * 2.4 - whale_M.abs(py) * 0.3), 0, 4)];
}
if (under < 1.3) c = whale_mx(c, '#040208', 0.6); else if (under < 2.3) c = whale_mx(c, '#040208', 0.3);
put(x, y, c);
}
put(x, whale_M.round(yt - 0.5), '#0b0306');
const yl = whale_M.floor(yb - 0.5);
if (whale_M.abs(s) < 0.85) put(x, yl, s > -0.45 && s < -0.05 ? P.LIDR[3] : P.LIDR[2]);
put(x, yl + 1, P.LIDR[1]);
}
{ const fx = whale_M.floor(-Eo.rx + 1), fy = whale_M.round(0.8 + Eo.tilt - 0.4); put(fx, fy, P.LIDR[4]); put(fx + 1, fy, P.LIDR[3]); }
if (o >= 0.45) {
const gx = whale_M.round(ix - 2.2), gy = whale_M.round(iy - 2.4 * whale_M.min(1, o));
put(gx, gy, P.SPEC); put(gx + 1, gy, P.SPEC); put(gx, gy + 1, '#d8fff4'); put(gx + 1, gy + 1, '#7ab8b0');
put(whale_M.round(ix + 3.4), whale_M.round(iy + 2.2), '#c8884a');
}
return out;
});
}
const whale_layEye = function (d, W, H, G, E, cells, shk) {
const SH = whale_ci(whale_P.SHAFT);
for (let k = 0; k < cells.length; k += 3) {
const x = E.x + cells[k], y = E.y + cells[k + 1]; if (x < 0 || y < 0 || x >= W || y >= H) continue;
const i = y * W + x, s = G.sh[i];
d[i] = whale_cs(s > 0.05 && y < 100 ? whale_mi(cells[k + 2], SH, whale_M.min(0.2, s * 0.15) * shk) : cells[k + 2]);
}
}
const whale_part_boat = function (W, H, dx) {
return whale_pm('W' + W + '|' + H + '|' + dx, () => { const G = whale_G(W, H), L = Layer(W, H); whale_whaleboat(L, W, H, G.kx, G.F, dx); return whale_sparseLit(L, G.HL); });
}
const whale_part_lamp = function (W, H, li, dx) {
return whale_pm('L' + W + '|' + H + '|' + li + '|' + dx, () => {
const G = whale_G(W, H), L = Layer(W, H), [lx, ly] = G.LS[li], x = whale_M.round(lx - 0.5), y = ly + 8, hang = li === 1 ? 3 : 4, IR = whale_P.IRON;
whale_lantern(L, x + dx, y, 0);
const top = y - 19 - hang + 1;
for (let j = 0; j < hang; j++) { const f = (j + 1) / (hang + 1), yy = y - 19 - j; L.p(whale_M.round(x + dx * (1 - f)), yy, j & 1 ? IR[2] : IR[4]); }
L.p(x, top - 1, IR[4]);
L.outlineSel(0.7);
return whale_sparseLit(L, G.HL);
});
}
const whale_part_rags = function (W, H, sway) {
return whale_pm('R' + W + '|' + H + '|' + sway, () => {
const G = whale_G(W, H), L = Layer(W, H); whale_rags(L, W, H, G.kx, G.F, sway); return whale_sparseLit(L, G.HL);
});
}
const whale_VEL = (() => {           // the glide: a slow start, a long slow end
const n = 400, a = new Float32Array(n + 1); let acc = 0;
for (let k = 0; k <= n; k++) { const p = k / n; a[k] = acc; acc += whale_ss(0, 0.12, p) * whale_M.pow(1 - p, 1.6) / n; }
for (let k = 0; k <= n; k++) a[k] /= acc;
return a;
})();
const whale_glide = function (p) { const f = whale_cl(p, 0, 1) * 400, k = whale_M.floor(f); return k >= 400 ? 1 : whale_VEL[k] + (whale_VEL[k + 1] - whale_VEL[k]) * (f - k); }
const whale_PASS0 = 1400, whale_PASS1 = 5700, whale_BEAT1 = 6350, whale_IDLE_N = 12, whale_IDLE_MS = 600;
const whale_passIndex = function (u) { return u < 4700 ? whale_M.floor((u - whale_PASS0) / 75) : 44 + whale_M.floor((u - 4700) / 100); }
const whale_passPose = function (pi) {
const um = pi < 44 ? whale_PASS0 + (pi + 0.5) * 75 : 4700 + (pi - 44 + 0.5) * 100, p = (um - whale_PASS0) / (whale_PASS1 - whale_PASS0), e = whale_glide(p);
const late = whale_ss(0.7, 1, p);
return {
D: -170 * (1 - e), Y: -120 * (1 - e) + 1.8 * whale_M.sin(whale_M.PI * whale_ss(0.84, 1, p)) - 6 * whale_ss(0.2, 0.5, p) * (1 - whale_ss(0.55, 0.9, p)),
A: 8 * (1 - late) + 0.6 * late, ph: um * 0.0017, fl: 0.32 * (1 - late) + 0.1 * late, fw: um * 0.0042,
sw: 0.14 * (1 - whale_ss(0.75, 1, p)), dr: 0.9 * (1 - whale_ss(0.7, 1, p)),
sh: um < 4900 ? 0.15 : 0.15 + 0.85 * whale_ss(4900, 5700, um),
pt: -0.14 * (1 - whale_ss(0.55, 0.95, p)), bd: 16 * (1 - whale_ss(0.5, 0.92, p)), amb: 0.45 + 0.55 * whale_ss(0.78, 1, p),
};
}
const whale_beatPose = function (bi) {
const um = whale_PASS1 + (bi + 0.5) * 100, q = (um - whale_PASS1) / (whale_BEAT1 - whale_PASS1), b = whale_M.sin(whale_M.PI * q);
return { D: 2.6 * b * (1 - 0.35 * q), Y: 1.2 * whale_M.sin(whale_M.PI * whale_cl(q * 1.3, 0, 1)), A: 0.6 + 4.5 * b, ph: um * 0.004, fl: 0.1 + 0.2 * b, fw: um * 0.006, sw: 0.12 * b, dr: 0, sh: 1 };
}
const whale_idlePose = function (ip) {
const a = ip / whale_IDLE_N * whale_M.PI * 2;
return { D: 0, Y: 0.55 * whale_M.sin(a), A: 0.6, ph: a, fl: 0.1, fw: a * 2, sw: 0.02, dr: 0, sh: 1 };
}
const whale_idleIndex = function (t) { return whale_M.floor((((t % (whale_IDLE_N * whale_IDLE_MS)) + whale_IDLE_N * whale_IDLE_MS) % (whale_IDLE_N * whale_IDLE_MS)) / whale_IDLE_MS); }
const whale_tellSh = function (u) { return whale_M.round((1 - 0.85 * whale_ss(300, 1300, u)) * 20) / 20; }
const whale_groan = function (u) { return whale_ss(850, 1000, u) * (1 - whale_ss(1300, 2300, u)) + 0.65 * whale_ss(2800, 2950, u) * (1 - whale_ss(3150, 4100, u)) + 0.85 * whale_ss(5800, 5900, u) * (1 - whale_ss(6100, 6800, u)); }
const whale_ring = function (u, t0, A, f, tau) { return u < t0 ? 0 : A * whale_M.sin((u - t0) / 1000 * whale_M.PI * 2 * f) * whale_M.exp(-(u - t0) / tau); }
const whale_state = function (u, t) {
const idle = u >= whale_TIMES.enter, st = {};
if (!idle && u < whale_PASS0) { const s = whale_tellSh(u); st.bodyKey = 'n' + s; st.pose = { none: true, sh: s }; }
else if (!idle && u < whale_PASS1) { const pi = whale_passIndex(u); st.bodyKey = 'p' + pi; st.pose = whale_passPose(pi); }
else if (!idle && u < whale_BEAT1) { const bi = whale_M.floor((u - whale_PASS1) / 100); st.bodyKey = 'b' + bi; st.pose = whale_beatPose(bi); }
else { const ip = whale_idleIndex(t); st.bodyKey = 'i' + ip; st.pose = whale_idlePose(ip); }
const blink = ((t % 4300) + 4300) % 4300, look = whale_h(whale_M.floor(t / 2900) + 7);
const idleEye = blink < 300 ? [[1, 0.45, 0, 0.45, 1][whale_M.floor(blink / 60)], 0, 0] : [1, look < 0.6 ? 0 : look < 0.8 ? 1 : -1, look > 0.9 ? -0.5 : 0];
if (idle || u >= 7150) st.eye = idleEye;
else if (u < 6350) st.eye = [0, 0, 0];
else if (u < 6500) st.eye = [0.22, -2.6, -0.5];
else if (u < 6650) st.eye = [0.55, -2.6, -0.5];
else if (u < 6850) st.eye = [1.2, -2.6, -0.5];
else if (u < 7000) st.eye = [1.2, -1.4, -0.2];
else st.eye = [1.12, 0, 0];
const g = idle ? 0 : whale_groan(u);
const end = idle ? 0 : 1 - whale_ss(6900, whale_TIMES.enter, u);
const bt = idle ? 0 : (whale_ring(u, 2800, 3.2, 0.85, 1300) + whale_ring(u, 5850, 3, 0.9, 900)) * end;
st.lean = idle ? 0 : whale_cl(whale_M.round((whale_ring(u, 1250, -1.4, 0.8, 600) + whale_ring(u, 1900, -2.6, 0.7, 900) + whale_ring(u, 2850, 1.8, 0.7, 800) + whale_ring(u, 5850, 2.8, 0.7, 800)) * end), -2, 2);
st.boat = whale_cl(whale_M.round(bt + 0.55 * whale_M.sin(t * 0.0013)), -3, 3);
st.lamp = [1, 2].map(li => whale_cl(whale_M.round(0.9 * whale_M.sin(t * 0.0019 + li * 1.7) + (g > 0 ? 2.6 * g * whale_M.sin(u * 0.0085 + li * 2.3) : 0)), -2, 2));
const stream = idle ? 0 : whale_ss(1600, 2200, u) * (1 - whale_ss(4300, 5200, u)) + whale_ss(5850, 6100, u) * (1 - whale_ss(6500, 7100, u));
st.rags = whale_cl(whale_M.round(0.7 * whale_M.sin(t * 0.0011) * (1 - stream) + (stream > 0 ? stream * (1.6 + 0.5 * whale_M.sin(u * 0.012)) : 0)), -1, 2);
st.dy = g > 0.55 && whale_M.floor(u / 60) % 3 === 0 ? 1 : 0;
st.hop = g;
st.u = u;
return st;
}
const whale_fishAt = function (t, u, kx, W) {
return whale_FISHES.map(([dx, dy, , s], i) => {
let x = whale_M.round(whale_shaftC(kx, W, dy)) + dx + whale_M.round(1.5 * whale_M.sin(t * 0.0007 + i * 2.1)), y = dy + whale_M.round(whale_M.sin(t * 0.0011 + i * 2));
if (u < whale_TIMES.enter) {
if (u >= 800 && u < 6300) { const k = u - 800; x -= whale_M.round(k * 0.11 * (1 + i * 0.3)); y -= whale_M.round(k * 0.035); }
else if (u >= 6300) { const e = whale_ss(6300, 7300, u); x = whale_M.round(x - (1 - e) * 70); y = whale_M.round(y - (1 - e) * 18); }
}
return [x, y, s];
});
}
const whale_SILT = (() => {
const r = rnd(23), out = [];
for (let n = 0; n < 30; n++) out.push([950 + n * 50 + r() * 80, 1700 + r() * 500, -160 + r() * 300, 80 + r() * 13, 16 + r() * 12, -6 - r() * 8, 2 + r() * 2]);
for (let n = 0; n < 20; n++) out.push([2850 + n * 60 + r() * 60, 1600 + r() * 400, -160 + r() * 300, 80 + r() * 13, 14 + r() * 12, -8 - r() * 8, 1.8 + r() * 1.8]);
for (let n = 0; n < 30; n++) out.push([5850 + n * 13 + r() * 40, 900 + r() * 100, -170 + r() * 330, 82 + r() * 14, 22 + r() * 14, -12 - r() * 10, 2.2 + r() * 2.2]);
return out;
})();
const whale_frame = function (W, H, t, u) {
const G = whale_G(W, H), N = W * H, kx = G.kx, P = whale_P, st = whale_state(u, t);
const B = whale_part_body(W, H, st.bodyKey, st.pose), shk = st.pose.sh, L = Layer(W, H), buf = L.d, bp = B.pix, PS = whale_PALS;
for (let i = 0; i < N; i++) buf[i] = PS[bp[i]];
const mixAt = (i, c, a) => { buf[i] = whale_cs(whale_mi(whale_ci(buf[i]), c, a)); };
if (B.E && B.E.x > -20 && B.E.x < W + 20 && B.E.y > -10 && B.E.y < H + 10) {
const [o, irx, iry] = st.eye, sc = o > 0 ? 1 : whale_M.round(whale_cl(B.E.k, 0.5, 1) * 10) / 10;
whale_layEye(buf, W, H, G, B.E, whale_part_eye(o, irx, iry, sc), shk);
}
if (B.h2) {
const bx = kx + whale_BOAT.u0 + 1 + st.boat, by = whale_BOAT.gun - 5 + st.dy, [sx, sy] = B.h2;
const sag = whale_M.max(2, 12 - whale_M.abs(bx - sx) * 0.04);
const ln = whale_cr([[sx, sy], [sx + (bx - sx) * 0.3, sy + sag], [sx + (bx - sx) * 0.7, by + sag * 0.4], [bx, by]], 22, false), RO = whale_P.ROPE;
ln.forEach(([x, y], j) => { const xx = whale_M.round(x), yy = whale_M.round(y); if (xx >= 0 && yy >= 0 && xx < W && yy < H) buf[yy * W + xx] = whale_mx(RO[(j >> 2) & 1 ? 4 : 3], P.ABY[3], 0.25); });
}
whale_lay(buf, whale_part_boat(W, H, st.boat), W, H, 0, st.dy);
{ const k = shk > 0.55 ? 1 : 0.15; whale_lay(buf, G.rig[k][st.lean], W, H, 0, st.dy); whale_lay(buf, G.ship[k], W, H, 0, st.dy); }
{ const f = whale_M.floor(whale_h(whale_M.floor(t / 130) + 3) * 3) - 1, { idx, lev } = G.fire;
if (f) for (let k = 0; k < idx.length; k++) { const i = idx[k], l = whale_cl(lev[k] + (whale_h(i + whale_M.floor(t / 130)) < 0.55 ? f : 0), 0, whale_FIRE.length - 1), x = i % W, y = ((i / W) | 0) + st.dy; if (y < H) buf[y * W + x] = whale_FIRE[l]; } }
whale_layShear(buf, whale_part_rags(W, H, st.rags), W, H, st.dy, st.lean);
whale_lay(buf, whale_part_lamp(W, H, 1, st.lamp[0]), W, H, whale_shearX(48, st.lean), st.dy);
whale_lay(buf, whale_part_lamp(W, H, 2, st.lamp[1]), W, H, whale_shearX(52, st.lean), st.dy);
{ const idx = G.wares.idx, col = G.wares.cs, hk = whale_M.floor(st.u / 85);
for (let k = 0; k < idx.length; k++) {
const i = idx[k], x = i % W; let y = ((i / W) | 0) + st.dy;
if (st.hop > 0.3) { const grp = whale_M.floor((x - kx + 200) / 22); if (whale_h(grp * 31 + hk) < 0.45 * st.hop) y -= 1; }
if (y >= 0 && y < H) buf[y * W + x] = col[k];
}
}
if (u < whale_TIMES.enter) {
const SI = whale_ci('#76887c'), SJ = whale_ci('#98aa9c'), SW = whale_ci('#d0b080'), SC = whale_ci('#b0d0c8'), lw = G.F.lw, sh = G.sh, end = 1 - whale_ss(6900, whale_TIMES.enter, u);
const tint = (i, c) => lw[i] > 0.22 ? SW : sh[i] * shk > 0.3 ? SC : c;
for (let n = 0; n < whale_SILT.length; n++) {
const [t0, life, hx, hy, rise, drift, sz] = whale_SILT[n], f = (u - t0) / life; if (f <= 0 || f >= 1) continue;
const cx = kx + hx + drift * f + whale_M.sin(f * 5 + n) * 1.2, cy = hy - rise * (1 - (1 - f) * (1 - f));
const a = whale_ss(0, 0.1, f) * (1 - whale_ss(0.45, 1, f)) * 0.95 * end, r = 0.8 + sz * (0.45 + 0.55 * f), c = n % 4 === 0 ? SJ : SI;
for (let y = whale_M.max(0, whale_M.floor(cy - r)); y <= cy + r && y < H; y++) for (let x = whale_M.max(0, whale_M.floor(cx - r)); x <= cx + r && x < W; x++) {
const ex = x + 0.5 - cx, ey = (y + 0.5 - cy) * 1.3, d = whale_M.sqrt(ex * ex + ey * ey) / r; if (d >= 1) continue;
let aa = a * (1 - d * d * d); if (d > 0.75 && ((x + y + n) & 1)) aa *= 0.5; if (aa < 0.05) continue;
const i = y * W + x; mixAt(i, tint(i, c), aa);
}
}
if (u > 5850) {
const A = 0.48 * whale_ss(5850, 6050, u) * (1 - whale_ss(6450, 7250, u)) * end, yc = 100 - 34 * whale_ss(5850, 7100, u), hw = 5 + 8 * whale_ss(5850, 6800, u);
if (A > 0.04) for (let y = whale_M.max(0, whale_M.floor(yc - 1.6 * hw)); y < whale_M.min(H, yc + 1.6 * hw); y++) {
const by = whale_M.exp(-(((y - yc) / hw) ** 2)) * A;
let nz = 0;
for (let x = 0; x < W; x++) {
if (!(x & 1)) nz = whale_ss(0.32, 0.78, whale_vn(x * 0.085 - u * 0.006, y * 0.2 + u * 0.0012, 77));
const a = by * nz;
if (a < 0.05 || (a < 0.2 && ((x + y) & 1))) continue;
const i = y * W + x; mixAt(i, tint(i, (x * 7 + y) % 5 ? SI : SJ), a);
}
}
}
}
{ const r = rnd(11), n = whale_M.floor(W * 0.6), CW = whale_ci('#f4e6c8'), CC = whale_ci('#cfeee4');
for (let k = 0; k < n; k++) {
const x0 = r() * W, y0 = r() * 96, sp = 0.6 + r() * 0.8, big = r() < 0.12;
const x = whale_M.floor(x0 + 1.5 * whale_M.sin(t * 0.0005 + k)), y = whale_M.floor((y0 + t * 0.0035 * sp) % 96);
if (x < 0 || x >= W) continue;
const i = y * W + x, l = whale_cl(G.sh[i] * shk * 0.8 + G.F.lw[i] * 0.6, 0, 1), a = whale_cl(0.12 + l * 0.6, 0, 0.75);
if (a < 0.14) continue;
const c = l > 0.5 ? CW : CC;
mixAt(i, c, a);
if (big && l > 0.3 && x + 1 < W) mixAt(i + 1, c, a * 0.5);
}
}
for (const [x, y, s] of whale_fishAt(t, u, kx, W)) if (x > -10 && y > -6) whale_fish(L, x, y, -1, s, 0.04);
return L;
}
const whale_WARM = new Set();
const whale_warm = function (W, H) {
const key = W + '|' + H; if (whale_WARM.has(key)) return; whale_WARM.add(key);
whale_G(W, H);
for (let k = 0; k <= 20; k++) { const s = whale_M.round((1 - 0.85 * k / 20) * 20) / 20; whale_part_body(W, H, 'n' + s, { none: true, sh: s }); }
for (let pi = 0; pi < whale_passIndex(whale_PASS1 - 1) + 1; pi++) whale_part_body(W, H, 'p' + pi, whale_passPose(pi));
for (let bi = 0; bi < (whale_BEAT1 - whale_PASS1) / 100; bi++) whale_part_body(W, H, 'b' + bi, whale_beatPose(bi));
for (let ip = 0; ip < whale_IDLE_N; ip++) whale_part_body(W, H, 'i' + ip, whale_idlePose(ip));
for (let dx = -3; dx <= 3; dx++) whale_part_boat(W, H, dx);
for (let dx = -2; dx <= 2; dx++) { whale_part_lamp(W, H, 1, dx); whale_part_lamp(W, H, 2, dx); }
for (let s = -1; s <= 2; s++) whale_part_rags(W, H, s);
const esc = (o, k) => o > 0 ? 1 : whale_M.round(whale_cl(k, 0.5, 1) * 10) / 10;
for (let u = 0; u < whale_TIMES.enter; u += 10) { const st = whale_state(u, 0), B = whale_part_body(W, H, st.bodyKey, st.pose); if (B.E) whale_part_eye(st.eye[0], st.eye[1], st.eye[2], esc(st.eye[0], B.E.k)); }
const Bi = whale_part_body(W, H, 'i0', whale_idlePose(0));
for (const [o, irx, iry] of [[1, 0, 0], [1, 1, 0], [1, -1, 0], [1, -1, -0.5], [0.45, 0, 0], [0, 0, 0]]) whale_part_eye(o, irx, iry, esc(o, Bi.E.k));
}
function scene_whale(W, H, t, st) {
const u = st && st.in != null ? whale_M.max(0, st.in) : Infinity;
whale_warm(W, H);
return whale_frame(W, H, t, u >= whale_TIMES.enter ? Infinity : u);
}
return { scene: scene_whale, door: typeof door_whale === 'function' ? door_whale : get('kraken').door, kit: typeof kit_whale === 'function' ? kit_whale : get('kraken').kit, times: typeof whale_TIMES === 'object' ? whale_TIMES : null };
},
