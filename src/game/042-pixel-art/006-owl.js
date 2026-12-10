owl: () => {
const owl_P = {
VOID: '#050609',
HAZE: ['#0b0e15', '#10141d', '#161b26', '#1d2330', '#262d3b', '#313846', '#3e4552'],
GLOW: '#bdb396',
BEAM: '#f3e6c2',
WD: ['#0b0909', '#120e0e', '#1a1414', '#241b19', '#30241f', '#3e2f27', '#4f3c30', '#634c3b'],
BOOK: [
['#1d0f12', '#33191b', '#4c2627', '#653433'],
['#0c1a1b', '#15292a', '#21403e', '#305652'],
['#251c0f', '#3e3018', '#5c4826', '#7a6234'],
['#121621', '#1d2433', '#2d3749', '#3f4a5e'],
['#15170e', '#252815', '#3a3d22', '#4f5230'],
['#1f150f', '#332319', '#4b3424', '#634532'],
['#2a2620', '#463f33', '#6a604c', '#8c8064'],
],
GILT: ['#3a2c14', '#6a5226', '#9c8040', '#c8aa60'],
SAND: ['#1e1912', '#2c241a', '#3e3324', '#544430', '#6e5a3e', '#8c7550', '#ab9366', '#c8b080', '#e2cc9c', '#f2e2b8'],
ST: ['#090b0d', '#0f1215', '#161a1e', '#1e2428', '#272e32', '#31393c', '#3d4648', '#4b5555', '#5d6764', '#737c76', '#8e9690'],
OW: ['#0b0a0d', '#131116', '#1b181e', '#242027', '#2e2930', '#39333a', '#453e43', '#534a4d', '#625858', '#736762', '#86786e', '#9b8c7e', '#b3a492'],
BR: ['#1c1718', '#29211f', '#372d28', '#463a32', '#57493d', '#6a5a4a', '#7e6d59', '#938269', '#a8987c', '#bfb093', '#d4c7ab'],
FD: ['#24201f', '#35302d', '#48423d', '#5d5650', '#746c64', '#8c847a', '#a49c90', '#bcb5a8', '#d2ccbf', '#e6e1d4'],
RUFF: ['#120a0a', '#1e1210', '#2c1a15', '#3c241b', '#4e3022', '#64402c'],
HOL: ['#060508', '#0c0a0e', '#141016', '#1c171d'],
BILL: ['#121013', '#221e21', '#36302f', '#524840', '#78684f', '#a08c66'],
EYE: ['#463c1e', '#7c7038', '#b2a45c', '#d8cc8a', '#f0e9c0', '#ffffff'],
PUP: '#030304',
CLAW: ['#060509', '#100e13', '#1e1a22', '#34303a', '#5a5460'],
RIM: ['#5e5a50', '#8a8472', '#b4ac94', '#d6cdb0'],
COOL: ['#232c3a', '#344052', '#4a586c'],
PAPER: ['#2a241b', '#4a4032', '#6e624c', '#968866', '#bcae88', '#dcd0ac', '#efe6c8'],
INK: '#231c2c',
TILE: ['#e2d6b8', '#a89878', '#6e624e'],
GEM: ['#123a5a', '#2a82ad', '#58c6e2', '#d6f6ff'],
BRASS: ['#2e2210', '#5a4420', '#8a6c34', '#bc9c54', '#e8d08c'],
GLASS: ['#141a1e', '#202a30', '#3a4a50', '#6e8484', '#b4c8c4'],
WAXR: ['#3a0e12', '#6a1a1e', '#9a2a2a', '#c8443a'],
};
const owl_L = { Math, mix, dith, Layer, rnd, owl_h, owl_h2, owl_norm, owl_dot, owl_ss, owl_pip, owl_bbox, owl_cr, owl_seg, owl_memo, owl_geo, owl_calm, owl_beam, owl_hall, owl_desk, owl_bird, owl_head, owl_spreadWing, owl_pose, owl_track, owl_move, owl_wingPose, owl_flyer, owl_spline, owl_flightAt, owl_flySprite, owl_warm, owl_shadow, owl_wake, owl_birdPx, scene_owl, owl_burst, owl_stream, owl_motes, owl_glass, owl_doorArt, door_owl, owl_kp, owl_kWall, owl_kTrim, owl_kShelf, owl_kSlot, owl_kTag, owl_kCase, owl_kPanel, owl_kTab, owl_kBtn, kit_owl };
function owl_h(n) { let x = (n | 0) * 374761393; x = (x ^ (x >>> 13)) * 1274126177; return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
function owl_h2(x, y) { const { owl_h } = owl_L; return owl_h(((x | 0) * 73856093) ^ ((y | 0) * 19349663)); }
function owl_norm(x, y, z) { const { Math } = owl_L; const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
function owl_dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function owl_ss(a, b, x) { const { Math } = owl_L; const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); }
function owl_pip(pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function owl_bbox(pts) {
const { Math } = owl_L;
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
return [Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1) + 1, Math.ceil(y1) + 1];
}
function owl_cr(pts, seg = 3) {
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
function owl_seg(px, py, ax, ay, bx, by) {
const { Math } = owl_L;
const vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy, k = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / l2));
return [Math.hypot(px - ax - vx * k, py - ay - vy * k), k];
}
function owl_memo(map, key, fn) { let v = map.get(key); if (!v) { if (map.size > 300) map.clear(); v = fn(); map.set(key, v); } return v; }
const owl_KEY = owl_norm(-0.62, -0.6, 0.5);
function owl_geo(W) {
const { Math } = owl_L;
const ox = Math.round(W / 2);
const G = { W, ox, vx: ox + 0.5, vy: 50, FL: 0.3, A: 560, C: 1.5, PL: 0.112, BS: 0.42 };
G.beams = [[-262, 9, 0.7], [-205, 6, 0.55], [-150, 11, 0.9], [-96, 5, 0.5], [-44, 10, 1], [20, 7, 0.6], [74, 10, 0.85], [138, 6, 0.6], [196, 12, 0.9], [250, 7, 0.6]]
.map(([o, w, k]) => ({ x0: G.vx + o, w, k }));
G.front = G.beams[4];          // the shaft that falls across the keeper
G.stream = G.vx - 62;
return G;
}
function owl_calm(W, x, y) {
const { Math } = owl_L;
const box = (x0, y0, x1, y1) => { const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1); return Math.max(0, 1 - Math.hypot(dx, dy) / 10); };
return Math.max(box(8, 8, 96, 40), box(W - 102, 10, W - 8, 36));
}
function owl_beam(G, x, y) {
const { Math, owl_ss, owl_calm } = owl_L;
let s = 0;
for (const b of G.beams) {
const xc = b.x0 + G.BS * y, e = Math.abs(x + 0.5 - xc) / b.w;
if (e < 1) s = Math.max(s, b.k * (e < 0.55 ? 1 : (1 - e) / 0.45));
}
return s ? s * (0.35 + 0.65 * owl_ss(0, 80, y)) * (1 - 0.9 * owl_calm(G.W, x, y)) * owl_ss(10, 44, Math.max(Math.abs(x + 0.5 - G.vx), (y + 0.5 - G.vy) / G.FL)) : 0;
}
function owl_hall(W, H, G) {
const { Math, mix, dith, Layer, owl_h, owl_ss, owl_beam } = owl_L;
const P = owl_P, L = Layer(W, H), d = L.d, { vx, vy, FL, A, C, PL } = G;
const slots = new Map();
const getSlots = (side, k, j) => {
const key = (side * 4096 + k) * 64 + j;
let s = slots.get(key);
if (s) return s;
s = []; let f = 0.075, i = 0;
while (f < 1) {
const hh = owl_h(key * 131 + i * 7 + 3), w = 0.045 + 0.08 * owl_h(key * 37 + i * 11 + 5);
let type = 'book';
if (hh < 0.07) type = 'gap'; else if (hh < 0.13) type = 'flat'; else if (hh < 0.17 && j > 1) type = 'scroll';
s.push({ f0: f, f1: Math.min(1, f + w), type, fam: Math.floor(owl_h(key * 7 + i * 19) * 7), hf: 0.62 + 0.33 * owl_h(key * 3 + i * 29 + 1), band: owl_h(key + i * 41) < 0.55, lab: owl_h(key * 5 + i * 43) < 0.35 });
f += w; i++;
}
slots.set(key, s);
return s;
};
const dune = (u, side) => 0.035 + 0.075 * (0.5 + 0.5 * Math.sin(u * 0.9 + side * 2.1 + Math.sin(u * 0.37 + side) * 1.6)) + 0.012 * Math.sin(u * 3.3 + side * 5);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const sx = x + 0.5 - vx, side = sx < 0 ? 0 : 1, dx = Math.max(0.6, Math.abs(sx)), Yw = (y + 0.5 - vy) / dx;
const u = A / dx - C, pxu = A / (dx * dx), pxg = 1 / (PL * dx);   // u and g per screen pixel
const lit = side ? 1 : 0;                                          // the right wall faces the light
let c, sand = false;
const dn = dune(u, side);
if (Yw > FL - dn) {
sand = true;
const e = (Yw - (FL - dn)) / Math.max(0.02, dn);              // 0 at the crest .. 1 where the drift meets the floor
let k = Yw > FL ? 1.7 : 3.1 - e * 1.6 + lit * 0.3;
if (Yw > FL) k += ((Math.floor((Yw - FL) * dx * 0.5 + Math.sin(u * 1.7) * 1.5)) % 4 === 0) ? -0.5 : 0;
c = P.SAND[Math.max(1, Math.min(5, Math.round(k + (dith(x, y) ? 0.25 : -0.25))))];
} else {
const k = Math.floor(u), f = u - k, hgt = (FL - Yw) / PL, j = Math.floor(hgt), g = hgt - j;
const uw = 0.07;
if (f < uw) {
const edge = f > uw - pxu * 1.1;
c = P.WD[edge ? 3 + lit : 2 + lit];
if (f < pxu * 1.1) c = P.WD[1];
} else if (g < 0.12) {
c = P.WD[2 + lit];
if (Yw > 0 && g > 0.12 - pxg * 1.1) c = P.WD[4 + lit];
if (Yw < 0 && g < pxg * 1.1) c = P.WD[1];
} else {
const sl = getSlots(side, Math.min(k, 4000), Math.min(j, 63));
let b = sl[sl.length - 1];
for (const s of sl) if (f < s.f1) { b = s; break; }
const gb = 0.12 + b.hf * 0.84, gy = (g - 0.12) / (gb - 0.12), wpx = (b.f1 - b.f0) / pxu, hpx = (gb - 0.12) / pxg;
if (b.type === 'gap' || g > gb && b.type !== 'flat') {
c = P.WD[0];
if (b.type === 'gap' && g < 0.12 + pxg * 1.5) c = P.WD[1];
} else if (b.type === 'flat') {
const n = Math.floor((g - 0.12) / 0.17), top = 0.12 + 0.17 * 3;
if (g > top) c = P.WD[0];
else {
const R = P.BOOK[(b.fam + n * 3) % 7], gg = (g - 0.12) - n * 0.17;
c = R[1 + lit];
if (gg > 0.17 - pxg) c = R[2 + lit];
if (gg < pxg) c = R[0];
}
} else if (b.type === 'scroll') {
const cw = Math.max(2, wpx / 2), ch = Math.max(2, hpx / 3);
const ix = (f - b.f0) / pxu, iy = (gb - g) / pxg;
const fx = (ix % cw) / cw - 0.5, fy = (iy % ch) / ch - 0.5;
c = fx * fx + fy * fy < 0.2 ? P.PAPER[fx * fx + fy * fy < 0.04 ? 1 : 2 + lit] : P.WD[0];
} else {
const R = P.BOOK[b.fam];
let i = 1 + lit;
if (f - b.f0 < pxu * 0.9 && wpx > 2.2) i = 0;                       // gap between books
else if (b.f1 - f < pxu * 0.9 && wpx > 3.2) i = Math.min(3, i + 1);  // the rounded spine catches light
if (gb - g < pxg * 0.95 && hpx > 4) i = Math.min(3, i + 1);          // head of the spine
if (hpx > 8 && b.band && (Math.abs(gy - 0.14) < 0.5 * pxg / (gb - 0.12) + 0.01 || Math.abs(gy - 0.86) < 0.5 * pxg / (gb - 0.12) + 0.01)) c = P.GILT[1 + lit];
else if (hpx > 11 && wpx > 3.5 && b.lab && gy > 0.45 && gy < 0.68 && f - b.f0 > pxu && b.f1 - f > pxu) c = R[Math.min(3, i + 1)];
else c = R[i];
}
}
c = mix(c, P.HAZE[1], 0.16);
}
const dd = Math.max(dx, (y + 0.5 - vy) / FL), hz = 1 - owl_ss(14, 110, dd);      // dd: how deep, in screen half-widths
if (hz > 0) c = mix(c, P.HAZE[2], hz * 0.8);
const gl = Math.max(0, 1 - Math.hypot(sx * 0.9, (y - 30) * 1.25) / 66);
if (gl > 0) c = mix(c, P.HAZE[5], 0.22 * gl * gl);
const deep = 1 - owl_ss(6, 56, dd);                                        // along the walls and the floor alike
if (deep > 0) c = mix(c, P.VOID, Math.min(0.97, deep * 1.08 + (dith(x, y) ? 0.03 : 0)));
const bk = owl_beam(G, x, y);
if (bk > 0) {
const s = sand ? 0.55 * bk : 0.22 * bk * (lit ? 1.25 : 0.8);
if (s > 0.03 || dith(x, y)) c = mix(c, P.BEAM, Math.max(0.04, s));
}
const vis = owl_ss(-6, 74, y);
const dk = (1 - vis) * 0.92;
if (dk > 0.02) c = mix(c, P.VOID, Math.min(0.95, dk + (dith(x, y) ? 0.03 : 0)));
d[y * W + x] = c;
}
{
const at = (side, uu, Yw) => { const dx = A / (uu + C); return [vx + (side ? 1 : -1) * dx, vy + Yw * dx, dx]; };
const ladder = (side, ua, ub, top, seed) => {
const W0 = P.WD;
for (const [uu, lit] of [[ua, 1], [ub, 0]]) {
const [x0, y0] = at(side, uu, top), [, y1] = at(side, uu, FL - 0.06);
for (let y = Math.max(0, Math.round(y0)); y < Math.min(H, Math.round(y1)); y++) { L.p(Math.round(x0), y, W0[lit ? 4 : 2]); L.p(Math.round(x0) + (side ? 1 : -1), y, W0[1]); }
}
for (let Yw = top + 0.03; Yw < FL - 0.07; Yw += 0.055) {
const [xa, ya] = at(side, ua, Yw), [xb, yb] = at(side, ub, Yw);
L.line(Math.round(xa), Math.round(ya), Math.round(xb), Math.round(yb), W0[3]);
}
const [rx0, ry0] = at(side, ua - 1.2, top - 0.02), [rx1, ry1] = at(side, ub + 1.6, top - 0.02);
L.line(Math.round(rx0), Math.round(ry0), Math.round(rx1), Math.round(ry1), '#2a2622');
};
ladder(1, 2.35, 2.62, -0.09, 1);
ladder(0, 5.6, 5.95, -0.04, 2);
const dune = (u, side) => 0.035 + 0.075 * (0.5 + 0.5 * Math.sin(u * 0.9 + side * 2.1 + Math.sin(u * 0.37 + side) * 1.6)) + 0.012 * Math.sin(u * 3.3 + side * 5);
{
const uu = 2.25, [bx, by] = at(1, uu, FL - dune(uu, 1) * 0.75), x = Math.round(bx), y = Math.round(by);
const R = P.BOOK[0];
L.rect(x - 5, y, 11, 2, R[2]).rect(x - 5, y + 2, 11, 1, R[1]);
L.rect(x - 4, y - 1, 4, 1, P.PAPER[3]).rect(x + 1, y - 1, 4, 1, P.PAPER[4]).p(x, y - 1, P.PAPER[1]).p(x - 4, y - 2, P.PAPER[2]).p(x + 4, y - 2, P.PAPER[4]);
for (let i = -6; i <= 6; i++) L.p(x + i, y + 2, P.SAND[2 + (Math.abs(i) < 4 ? 1 : 0)]);
}
{
const uu = 2.7, [bx, by] = at(0, uu, FL - dune(uu, 0) * 0.8), x = Math.round(bx), y = Math.round(by);
L.rect(x - 7, y, 13, 2, P.PAPER[2]).rect(x - 7, y, 13, 1, P.PAPER[3]).rect(x - 8, y, 1, 2, P.WD[4]).rect(x + 6, y, 1, 2, P.WD[3]);
for (let i = -9; i <= 8; i++) if (owl_h(i * 7) < 0.6) L.p(x + i, y + 2, P.SAND[2]);
L.rect(x - 3, y + 1, 5, 1, P.SAND[2]);
}
}
return L;
}
function owl_desk(W, H, G) {
const { Math, mix, dith, Layer, owl_h, owl_h2, owl_beam } = owl_L;
const P = owl_P, L = Layer(W, H), S = P.ST, ox = G.ox;
for (let x = 0; x < W; x++) {
const bk = owl_beam(G, x, 97), lx = Math.max(0, Math.min(1, 1 - (x - ox + 120) / 360)), lb = bk > 0.3 ? 2 : bk > 0.12 ? 1 : 0;
const chip = owl_h(x * 13 + 5) < 0.04;
L.p(x, 96, S[6 + lb + (lx > 0.5 ? 1 : 0)]);
L.p(x, 97, S[5 + lb + (lx > 0.6 ? 1 : 0)]);
L.p(x, 98, S[5 + lb]);
L.p(x, 99, chip ? S[4] : S[7 + lb + (lx > 0.5 ? 1 : 0)]);         // the rounded front edge
L.p(x, 100, chip ? S[2] : S[4]);
for (let y = 101; y < H; y++) {
const off = x - ox + 2000 + (y >= 110 ? 23 : 0), blk = Math.floor(off / 46), bx = off % 46;
let c = S[3];
if (y === 101) c = S[1];
if (y === 109) c = S[1];
else if (y === 110) c = S[4];
else if (bx === 0) c = S[1];
else if (bx === 1) c = S[4];
if (y >= 103 && y <= 106) {
const sx = ((x - ox) % 6 + 6) % 6, sy = y - 103;
if (sy === 0) c = S[2];
else if (sy === 3) c = sx === 3 ? S[1] : S[4];
else if ((sx === 0 || sx === 5) && sy < 3) c = S[2];
else if (sx === 1 && sy < 3) c = S[4];
if (sy === 2 && sx >= 2 && sx <= 4 && owl_h(Math.floor((x - ox + 600) / 6) * 7) < 0.35) c = P.SAND[3];
}
if (c === S[3] && owl_h2(x, y * 3 + blk) < 0.05) c = S[2];
if (c === S[3] && owl_h2(x * 3, y) < 0.03) c = S[4];
L.p(x, y, c);
}
}
for (let b = -12; b <= 12; b++) {
if (owl_h(b * 31 + 7) > 0.45) continue;
let x = ox + b * 46 + 8 + Math.floor(owl_h(b * 7) * 28), y = 101;
while (y < 116) { if (x >= 0 && x < W) { L.p(x, y, S[1]); L.p(x + 1, y, S[4]); } y++; if (owl_h(b * 97 + y) < 0.45) x += owl_h(b + y * 3) < 0.5 ? -1 : 1; if (y === 109) break; }
}
for (let x = ox + 46; x < ox + 74; x++) for (let y = 96; y < 99; y++) if (x >= 0 && x < W && (x < ox + 68 || dith(x, y))) L.d[y * W + x] = mix(L.d[y * W + x], P.VOID, 0.35);
for (let y = 100; y < H; y++) for (let x = 0; x < W; x++) {
const bk = owl_beam(G, x, y);
if (bk > 0.2) L.d[y * W + x] = mix(L.d[y * W + x], P.BEAM, 0.12 * bk);
if (y > 112) L.d[y * W + x] = mix(L.d[y * W + x], P.VOID, (y - 112) * 0.06);
}
{
const xc = ox - 126, hw = 50, hmax = 7.5;
const hAt = x => { const k = (x - xc) / hw; return Math.abs(k) >= 1 ? 0 : hmax * Math.pow(1 - k * k, 1.6) * (1 + 0.12 * Math.sin(x * 0.31)); };
for (let x = Math.max(0, Math.floor(xc - hw)); x < Math.min(W, Math.ceil(xc + hw)); x++) {
const h = hAt(x + 0.5), sl = hAt(x + 1.5) - hAt(x - 0.5);   // positive where the slope faces left, toward the light
if (h < 0.5) continue;
const top = Math.round(97 - h);
for (let y = top; y < 100; y++) {
const e = y - top;
let k = 4 + (sl > 0.12 ? 1 : sl < -0.12 ? -1 : 0) - (e > 2 ? 1 : 0) - (y === 99 ? 1 : 0);
if (e === 0) k += 1;
if (owl_h2(x * 3, y * 7) < 0.08) k -= 1;
L.p(x, y, P.SAND[Math.max(2, Math.min(8, k + (owl_beam(G, x, y) > 0.3 ? 2 : 0)))]);
}
}
for (let y = 100; y < 108; y++) {
const w = Math.max(0, 5 - (y - 100) * 0.6);
for (let x = Math.round(xc - 4 - w); x <= Math.round(xc - 4 + w); x++) if (x >= 0 && x < W && (y < 104 || owl_h2(x, y) < 0.6)) L.p(x, y, P.SAND[y < 102 ? 5 : 4 - (x > xc - 4 ? 1 : 0)]);
}
for (let x = Math.max(0, Math.floor(xc + hw)); x < Math.min(W, ox - 50); x++) if (owl_h(x * 17) < 0.25) L.p(x, 96 + (owl_h(x * 5) < 0.5 ? 1 : 2), P.SAND[4]);
}
{
const hx = ox + 66, WD = P.WD, GL = P.GLASS;
for (let x = hx + 3; x < hx + 12; x++) { L.p(x, 96, P.ST[4]); L.p(x, 97, P.ST[4]); }
L.rect(hx - 5, 77, 11, 1, WD[6]).rect(hx - 5, 78, 11, 1, WD[4]).rect(hx - 4, 79, 9, 1, WD[2]).p(hx + 5, 77, WD[4]);
L.rect(hx - 4, 93, 9, 1, WD[3]).rect(hx - 5, 94, 11, 1, WD[6]).rect(hx - 5, 95, 11, 1, WD[3]).p(hx + 5, 94, WD[4]);
const prof = [2.5, 3.5, 3.5, 3.5, 3, 2, 1, 0.5, 1, 2, 3, 3.5, 3.5];
prof.forEach((w, j) => {
const y = 80 + j, a = Math.round(hx - w), b = Math.round(hx + w) - (w < 1 ? 1 : 0);
for (let x = a; x <= b; x++) L.p(x, y, x === a ? GL[3] : x === b ? GL[2] : GL[1]);
if (j >= 1 && j <= 3) L.p(hx - 2, y, GL[4]);
if (j >= 9 && j <= 11) L.p(hx - 2, y, GL[3]);
});
L.rect(hx - 2, 85, 5, 1, P.SAND[6]).p(hx + 2, 85, P.SAND[5]).rect(hx - 1, 86, 3, 1, P.SAND[5]);
L.rect(hx - 1, 89, 3, 1, P.SAND[6]).rect(hx - 2, 90, 5, 1, P.SAND[6]).rect(hx - 3, 91, 7, 1, P.SAND[5]).rect(hx - 3, 92, 7, 1, P.SAND[4]);
L.p(hx - 2, 90, P.SAND[7]).p(hx + 2, 91, P.SAND[4]).p(hx + 3, 92, P.SAND[3]);
for (const [px, c0, c1] of [[hx - 5, WD[5], WD[6]], [hx + 5, WD[2], WD[3]]]) {
for (let y = 80; y < 93; y++) L.p(px, y, (y === 86) ? c1 : c0);
L.p(px, 86, P.BRASS[px < hx ? 3 : 1]);
}
}
{
const bx = ox + 80;
for (let x = bx + 26; x < bx + 34; x++) { L.p(x, 96, P.ST[4]); if (x < bx + 31) L.p(x, 97, P.ST[4]); }
const books = [[0, 92, 26, 4, 0], [2, 88, 23, 4, 3], [-1, 85, 25, 3, 4]];
for (const [dx, y0, w, h, fam] of books) {
const R = P.BOOK[fam], x0 = bx + dx;
for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
const j = y - y0;
let c = j === 0 ? R[3] : j === 1 ? R[3] : j === h - 1 ? R[0] : R[2];
if (j === 1 && h > 3) c = R[2];
if (x === x0) c = R[0];
if (x >= x0 + w - 2) c = j === 0 ? P.PAPER[3] : P.PAPER[2 + ((x + y) & 1)];        // the page edges at the end
if ((x === x0 + 3 || x === x0 + 7) && j > 0 && j < h - 1) c = P.GILT[2];         // raised bands
if (x >= x0 + 10 && x <= x0 + 15 && j === 1 && h > 3) c = P.GILT[1];             // a worn title panel
L.p(x, y, c);
}
}
for (let y = 91; y < 99; y++) L.p(bx + 14, y, P.WAXR[y < 93 ? 2 : y > 96 ? 3 : 1]);
L.p(bx + 13, 98, P.WAXR[2]);
const gx = bx + 18, gy = 84;
L.p(gx, gy - 2, P.GEM[3]).p(gx - 1, gy - 1, P.GEM[2]).p(gx, gy - 1, P.GEM[2]).p(gx + 1, gy - 1, P.GEM[1]).p(gx - 1, gy, P.GEM[1]).p(gx, gy, P.GEM[1]).p(gx + 1, gy, P.GEM[0]).p(gx - 1, gy - 2, P.GEM[2]).p(gx + 1, gy - 2, P.GEM[1]);
const tx = bx - 8, ty = 89;
L.rect(tx, ty, 7, 7, P.TILE[0]).rect(tx + 6, ty, 1, 7, P.TILE[1]).rect(tx, ty + 6, 7, 1, P.TILE[1]).text(tx + 2, ty + 1, 'O', P.INK);
L.p(tx + 7, 96, P.ST[4]).p(tx + 7, 97, P.ST[4]);
}
return L;
}
function owl_bird(W, H, G, q) {
const { Math, mix, dith, Layer, owl_h, owl_h2, owl_norm, owl_dot, owl_ss, owl_pip, owl_bbox, owl_cr, owl_head, owl_spreadWing } = owl_L;
const P = owl_P, L = Layer(W, H), M = new Uint8Array(W * H), ox = G.ox, br = q.br;
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= W || y >= H || !c) return; L.d[y * W + x] = c; M[y * W + x] = m; };
const fill = (pts, fn, m = 1) => {
const [x0, y0, x1, y1] = owl_bbox(pts);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (owl_pip(pts, x + 0.5, y + 0.5)) { const c = fn(x, y); if (c) put(x, y, c, m); }
};
const B = (x, y) => [x, y < 90 ? y - br : y], Bs = pts => pts.map(p => B(p[0], p[1]));
const ellN = (cx, cy, rx, ry, x, y) => { let u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; const r2 = u * u + v * v; if (r2 > 0.96) { const s = Math.sqrt(0.96 / r2); u *= s; v *= s; } return owl_norm(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v))); };
const lv = n => Math.max(0, Math.min(1, (owl_dot(n, owl_KEY) + 0.3) / 1.25));
const bodyN = (x, y) => ellN(ox, 66 - br, 50, 50, x, y);
const cl = (R, i) => R[Math.max(0, Math.min(R.length - 1, Math.round(i)))];
const part = q.part || '', ws = q.ws || 0, puff = q.puff || 0, turn = q.turn || 0;
if (part !== 'scroll') {
if (ws > 0) for (const s of [-1, 1]) owl_spreadWing(put, ox, br, s, ws, lv, cl);
const bodyPts = owl_cr(Bs([[ox, 34], [ox + 20, 36], [ox + 29, 40], [ox + 36, 46], [ox + 41, 54], [ox + 44.5, 64], [ox + 46.5, 76], [ox + 48, 88], [ox + 49, 98], [ox - 49, 98], [ox - 48, 88], [ox - 46.5, 76], [ox - 44.5, 64], [ox - 41, 54], [ox - 36, 46], [ox - 29, 40], [ox - 20, 36]].map(([x, y]) => [ox + (x - ox) * (1 + puff * 0.045), y < 90 ? 74 + (y - 74) * (1 + puff * 0.035) : y])), 3);
const inner = (s, y) => s * (18.5 + 5.5 * owl_ss(40, 72, y) - (y > 80 ? (y - 80) * 0.08 : 0));   // the wing's inner edge
fill(bodyPts, (x, y) => {
if (y > 97) return null;
const yy = y + br, rx = x + 0.5 - ox, s = rx < 0 ? -1 : 1, lx = rx * s, ie = inner(1, yy);
const nb = bodyN(x, y);
if (lx < ie) {
const n = ellN(ox, 70 - br, 32, 46, x, y);
let i = 0.9 + lv(n) * 7.2;
const col = Math.floor((rx + 40) / 4.5), cx = (rx + 40) - col * 4.5, ph = owl_h(col * 13 + 7) * 6;
const seg = Math.floor((yy + ph) / 6.5), sy = (yy + ph) - seg * 6.5, hs = owl_h(col * 31 + seg * 17);
const wide = yy < 66 && hs < 0.3, streak = hs < 0.58 - (yy - 50) * 0.007 && cx >= (wide ? 1.5 : 2) && cx < (wide && sy > 1.5 && sy < 4.5 ? 3.5 : 3) && sy > 0.5 && sy < 2.5 + hs * 5;
const ry = yy + rx * rx * 0.012 + owl_h(Math.floor((rx + 40) / 7) * 5) * 2, rr = Math.floor(ry / 4.2), fy = ry - rr * 4.2, rh = owl_h(rr * 11 + Math.floor((rx + 40 + (rr & 1) * 3) / 6) * 29);
if (fy < 0.9 && rh > 0.35) i -= 0.7; else if (fy > 3.2 && rh > 0.5) i += 0.5;
if (streak) i -= 3.4;
else if (((Math.floor(yy + Math.sin(rx * 0.7 + col) * 0.8)) % 4) === 0 && hs > 0.62) i -= 0.7;
else if (sy < 1 && cx > 3.2) i += 0.6;
if (ie - lx < 1.6) i -= 1.6;                                   // shadow under the edge of the wing
if (y > 84) i -= (y - 84) * 0.16;
i -= Math.pow(Math.abs(rx) / 26, 3) * 1.4;
return cl(P.BR, i);
}
const nw = ellN(ox + s * 36, 66 - br, 16, 46, x, y);
const n = owl_norm(nw[0] * 0.5 + nb[0] * 0.5, nw[1] * 0.5 + nb[1] * 0.5, nw[2] * 0.5 + nb[2] * 0.5);
let i = 1.2 + lv(n) * 8.6;
const fl = 64 + (lx - 26) * 0.7;               // where the coverts give way to the flight feathers
if (yy > fl) {
const fxs = lx + (yy - fl) * 0.06, fi = Math.floor(fxs / 4.3), fx = fxs - fi * 4.3, ph = owl_h(fi * 19 + s) * 5;
const bar = Math.floor((yy + ph) / 4.4) % 2 === 0;
if (fx > 3.4) i -= 2.2;
else if (bar) i += 0.9;
else i -= 0.5;
if (fx < 1 && bar) i += 0.5;
if (yy < fl + 1.5) i -= 1.4;                  // the coverts' shadow on the flight feathers
} else {
const yr = yy + lx * 0.2, r = Math.floor(yr / 3.6), xx = lx + (r & 1) * 2.3 + owl_h(r * 7 + s) * 2 + 400, cx = Math.floor(xx / 4.6), fx = xx - cx * 4.6, fy = yr - r * 3.6;
const h = owl_h(cx * 53 + r * 7 + (s > 0 ? 999 : 0)), h2 = owl_h(cx * 17 + r * 71 + (s > 0 ? 333 : 0));
i += (h2 - 0.5) * 1.2;
if (fy >= 2.7 && h < 0.7) i -= 1.3;
else if (fy >= 2.2 && (fx < 1 || fx >= 3.8)) i -= 0.6;
if (h < 0.2 && fy >= 1.2 && fy < 2.6 && fx >= 1.6 && fx < 3) i += 2.4;   // pale spot
else if (h > 0.86 && fy < 2.4 && fx >= 1.2 && fx < 3.4) i -= 1.4;        // dark blotch
if (n[1] < -0.45 && owl_h2(x * 7, y * 3) < 0.13) return P.SAND[4 + (owl_h2(x, y) < 0.4 ? 1 : 0)];   // dust of ages on the shoulders
}
if (lx - ie < 1.2) i += 0.8;                    // the rounded inner edge of the wing catches a little light
return cl(P.OW, i);
});
{
const hk = [];
for (let i = 0; i < 11; i++) {
const f = i / 10 - 0.5, ax = ox + f * 46, ay = 40 - br + Math.abs(f) * 4;
const ang = Math.PI / 2 + f * (1.1 + puff * 0.3), len = 9 - Math.abs(f) * 3 + owl_h(i * 7) * 2.5 + puff * 1.5;
hk.push([ax, ay, ax + Math.cos(ang) * len, ay + Math.sin(ang) * len, 5, i]);
}
hk.sort((a, b) => Math.abs(b[0] - ox) - Math.abs(a[0] - ox));
for (const [bx, by, tx, ty, w] of hk) {
const len = Math.hypot(tx - bx, ty - by), du = [(tx - bx) / len, (ty - by) / len], nr = [-du[1], du[0]], hw = w / 2;
const poly = [[bx - nr[0] * hw, by - nr[1] * hw], [bx + nr[0] * hw, by + nr[1] * hw], [tx - du[0] * 3 + nr[0] * hw * 0.6, ty - du[1] * 3 + nr[1] * hw * 0.6], [tx, ty], [tx - du[0] * 3 - nr[0] * hw * 0.6, ty - du[1] * 3 - nr[1] * hw * 0.6]];
fill(poly, (x, y) => {
const px = x + 0.5 - bx, py = y + 0.5 - by, al = (px * du[0] + py * du[1]) / len, ac = px * nr[0] + py * nr[1];
let i = 1.2 + lv(bodyN(x, y - 8)) * 6.4;
if (Math.abs(ac) < 0.5 && al > 0.15) i -= 1.6;
if (ac < -hw + 1) i -= 1.2; else if (ac > hw - 1) i += 0.8;
if (al > 0.75) i += 0.6;
return cl(P.BR, i);
}, 1);
}
}
const ca = Math.cos(q.a), sa = Math.sin(q.a), pvx = ox + q.dx, pvy = 43 - br + q.dy;
const T = (lx, ly) => [pvx + lx * ca - (ly - 16) * sa, pvy + lx * sa + (ly - 16) * ca];
const Ti = (X, Y) => { const x = X - pvx, y = Y - pvy; return [x * ca + y * sa, -x * sa + y * ca + 16]; };
const TN = n => owl_norm(n[0] * ca - n[1] * sa, n[0] * sa + n[1] * ca, n[2]);
owl_head(put, fill, T, Ti, TN, q, lv, cl);
}
const sx0 = ox - 30, sx1 = ox - 9;
if (part !== 'body') {
for (let x = sx0 - 16; x < sx0 + 2; x++) {
const e = x - (sx0 - 16);
put(x, 92, P.PAPER[3], 4); put(x, 93, P.PAPER[5], 4); put(x, 94, P.PAPER[4], 4); put(x, 95, P.PAPER[3], 4); put(x, 96, P.PAPER[1], 4);
if (e % 7 === 3) put(x, 93, P.PAPER[4], 4);
}
for (const [dx, c] of [[-17, 5], [-18, 4], [-19, 2]]) for (let y = 92; y < 97; y++) put(sx0 + dx, y, y === 92 || y === 96 ? P.WD[2] : P.WD[c], 4);
put(sx0 - 18, 93, P.BRASS[3], 4); put(sx0 - 18, 94, P.BRASS[2], 4);
for (let x = sx0 + 2; x < sx1; x++) for (let y = 95; y < 100; y++) put(x, y, P.PAPER[y === 99 ? 6 : 5], 4);
for (let y = 100; y < 117; y++) {
const sw = Math.round(Math.sin((y - 100) * 0.3) * 0.6);
for (let x = sx0 + 2; x < sx1; x++) {
let c = P.PAPER[y < 106 ? 4 : 3];
if (x === sx0 + 2) c = P.PAPER[y < 106 ? 3 : 2];
if (x === sx1 - 1) c = P.PAPER[2];
if (y === 100) c = P.PAPER[2];
if (y > 112 && c === P.PAPER[3] && dith(x, y)) c = P.PAPER[2];
if (y > 101 && y < 114 && x > sx0 + 3 && x < sx1 - 2 && (y % 2 === 1) && owl_h2(x * 3, y) < 0.6) c = P.PAPER[1];
put(x + sw, y, c, 4);
}
}
for (let x = sx0 + 2; x < sx1; x++) { put(x, 117, P.PAPER[4], 4); put(x, 118, P.PAPER[2], 4); put(x, 119, P.PAPER[1], 4); }
for (let y = 100; y < 109; y++) put(sx1 - 5, y, P.WAXR[y < 103 ? 2 : 1], 4);
put(sx1 - 6, 109, P.WAXR[2], 4); put(sx1 - 5, 109, P.WAXR[3], 4); put(sx1 - 4, 109, P.WAXR[1], 4); put(sx1 - 5, 110, P.WAXR[1], 4); put(sx1 - 6, 110, P.WAXR[0], 4); put(sx1 - 4, 110, P.WAXR[0], 4);
}
{
const was = L.d.slice();
const em = (x, y) => (x < 0 || y < 0 || x >= W || y >= H || !was[y * W + x]) ? 1 : 0;
for (let y = 0; y < 97; y++) for (let x = Math.max(1, ox - 60); x < Math.min(W - 1, ox + 60); x++) {
const i = y * W + x, mm = M[i];
if (!was[i] || mm === 4 || mm === 7) continue;
const gl = Math.max(0, 1 - Math.hypot(x - ox, y - 30) / 60);
if (em(x, y - 1)) L.d[i] = mix(was[i], P.RIM[3], 0.25 + 0.4 * gl);
else if (em(x - 1, y) && x < ox) L.d[i] = mix(was[i], P.RIM[2], 0.2 + 0.3 * gl);
else if (em(x + 1, y) && x > ox) L.d[i] = mix(was[i], gl > 0.2 ? P.RIM[1] : P.COOL[2], 0.3);
}
}
{
const b = G.front;
for (let y = 0; y < 98; y++) for (let x = Math.max(0, ox - 60); x < Math.min(W, ox + 10); x++) {
const i = y * W + x;
if (!L.d[i] || M[i] === 7) continue;
const e = Math.abs(x + 0.5 - (b.x0 + G.BS * y)) / b.w;
if (e >= 1) continue;
const k = e < 0.5 ? 1 : (1 - e) / 0.5;
if (k > 0.45 || dith(x, y)) L.d[i] = mix(L.d[i], P.BEAM, 0.1 + 0.16 * k);
}
}
L.outlineSel(0.86, '#040307');
if (part) return L;
const foot = (fx, s) => {
const sh = owl_ss(-12, 12, (fx - ox) * -1);           // the left foot sits in the shaft's light
for (let y = 91; y < 100; y++) for (let x = fx - 8; x <= fx + 8; x++) {
const u = (x + 0.5 - fx) / 8.6, v = (y + 0.5 - 99.5) / 8;
if (u * u + v * v > 1) continue;
const front = y >= 97, groove = front && (((x - fx + 8) % 5) === 0 || (y === 99 && ((x - fx + 8) % 5) === 4 && owl_h(x) < 0.5));
let k = 5.2 + sh * 0.8 - u * 1.6 - (y > 97 ? 0.8 : 0) + (v < -0.6 ? 0.8 : 0) - (groove ? 2.6 : 0);
if (owl_h2(x * 3, y * 5) < 0.22) k -= 1;
if (!front && ((x + y) % 4 === 0)) k -= 0.6;
put(x, y, cl(P.BR, k), 5);
}
for (const tx of [-5, 0, 5]) {
const cx = fx + tx - (tx < 0 ? 1 : tx > 0 ? 0 : 0), lean = tx < 0 ? -1 : tx > 0 ? 1 : 0;
const px = [[0, 99, 4], [1, 99, 3], [0, 100, 3], [1, 100, 2], [0, 101, 3], [1, 101, 1], [0, 102, 2], [1, 102, 1], [lean < 0 ? -1 : 0, 103, 2], [lean < 0 ? 0 : 1, 103, 0], [lean < 0 ? -1 : lean > 0 ? 1 : 0, 104, 1]];
for (const [dx, y, c] of px) put(cx + dx, y, P.CLAW[c], 5);
for (const [dx, y, c] of px) for (const [ax, ay] of [[-1, 0], [1, 0], [0, 1]]) {
const X = cx + dx + ax, Y = y + ay;
if (Y > 99 && M[Y * W + X] !== 5) put(X, Y, '#05040a', 5);
}
}
};
foot(ox - 18, -1); foot(ox + 17, 1);
for (let x = ox - 9; x <= ox + 8; x++) {
const h = owl_h(x * 31 + 3);
if (h < 0.55) put(x, 97, cl(P.BR, 2.4 + h * 2), 5);
if (h < 0.2) put(x, 98, P.BR[2], 5);
}
return L;
}
function owl_head(put, fill, T, Ti, TN, q, lv, cl) {
const { Math, owl_h, owl_h2, owl_norm, owl_pip, owl_bbox, owl_seg } = owl_L;
const P = owl_P, turn = q.turn || 0, yw = q.yw || 0, fx0 = yw * 2.5, fy0 = q.dn || 0;
for (const s of [-1, 1]) {
const tf = [[s * 10.5, -13, s * 25, -27, 7.4, 0], [s * 16.5, -12, s * 31.5, -20.5, 6.6, 1]];
for (const [bx, by, tx, ty, w, kk] of tf) {
const len = Math.hypot(tx - bx, ty - by), du = [(tx - bx) / len, (ty - by) / len], nr = [-du[1] * s, du[0] * s], hw = w / 2;
const loc = [[bx - nr[0] * hw, by - nr[1] * hw], [bx + nr[0] * hw, by + nr[1] * hw], [tx - du[0] * 6 + nr[0] * hw * 0.8, ty - du[1] * 6 + nr[1] * hw * 0.8], [tx + nr[0] * 0.8, ty + nr[1] * 0.8], [tx - du[0] * 2 - nr[0] * 0.6, ty - du[1] * 2 - nr[1] * 0.6], [tx - du[0] * 3.5 - nr[0] * 1.6, ty - du[1] * 3.5 - nr[1] * 1.6], [tx - du[0] * 8 - nr[0] * hw * 0.7, ty - du[1] * 8 - nr[1] * hw * 0.7]];
fill(loc.map(p => T(p[0], p[1])), (X, Y) => {
const [lx, ly] = Ti(X + 0.5, Y + 0.5), px = lx - bx, py = ly - by, al = (px * du[0] + py * du[1]) / len, ac = (px * nr[0] + py * nr[1]);
const step = Math.floor(al * len);
if (ac > hw - 1.25 && al > 0.3 && (step + kk * 2) % 5 === 1) return null;
if (ac < -hw + 1.1 && al > 0.55 && (step + kk) % 4 === 0) return null;
let i = 3.8 - kk * 0.6 + (s < 0 ? 1 : 0);
if (Math.abs(ac - 0.4) < 0.5 && al > 0.1 && al < 0.85) i -= 1.4;                   // the shaft
else if (ac > 0.9 && (Math.floor(al * len * 0.7 - ac) & 3) === 0) i -= 0.7;           // barbs on the upper vane
if (ac > hw - 1.3) i += (s < 0 ? 3.4 : 2.2);                                        // the upper edge catches the far light
else if (ac > hw - 2.4) i += 1;
if (ac < -hw + 1.2) i -= 1.2;
if (al > 0.82) i += 0.8;
return cl(P.OW, i);
});
}
}
{
const RX = 25;
const inHead = (lx, ly) => Math.pow(Math.abs(lx) / RX, 2.5) + Math.pow(Math.abs(ly - 1) / (ly < 1 ? 18.5 : 19.6), 2.3) <= 1;
const E = [[-7.7 + fx0, 1.6 + fy0], [7.7 + fx0, 1.6 + fy0]], IR = 3.75;
const lobe = (lx, ly, s) => { const u = (lx - (s * 9 + fx0 * 0.8)) / 13.2, v = (ly - (3.6 + fy0)) / 15.4; return u * u + v * v; };
const disc = (lx, ly) => Math.min(lobe(lx, ly, -1), lobe(lx, ly, 1));
const bill = [[-2.9, 4.6], [2.9, 4.6], [2.6, 7.2], [1.8, 9.8], [0.7, 12.2], [-0.2, 13.1], [-1, 12], [-2, 9.4], [-2.7, 6.8]].map(p => [p[0] + fx0, p[1] + fy0]);
const [x0, y0, x1, y1] = owl_bbox([T(-27, -21), T(27, -21), T(27, 24), T(-27, 24)]);
for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
let [lx, ly] = Ti(X + 0.5, Y + 0.5);
if (!inHead(lx, ly)) continue;
const sx = lx;
let back = false;
if (turn) {
const Rw = RX * Math.pow(Math.max(0.001, 1 - Math.pow(Math.abs(ly - 1) / (ly < 1 ? 18.5 : 19.6), 2.3)), 1 / 2.5);
const f = Math.asin(Math.max(-1, Math.min(1, lx / Rw))) - turn * Math.PI;
if (Math.cos(f) < 0.06) back = true; else lx = Rw * Math.sin(f);
}
const u = sx / RX, v = (ly - 1) / 20, w = Math.sqrt(Math.max(0.05, 1 - u * u - v * v));
const n = TN(owl_norm(u, v, w)), L0 = lv(n);
let c = null, m = 1;
if (back) {
let i = 1.6 + L0 * 8.2;
const rowy = ly - Math.abs(sx) * Math.abs(sx) * 0.018, rr = Math.floor((rowy + 40) / 3.2), fr = (rowy + 40) / 3.2 - rr;
if (fr < 0.3 && owl_h(rr * 7 + Math.floor((sx + 40) / 5)) < 0.7) i -= 1.2;
else if (fr > 0.75) i += 0.5;
if (owl_h2(Math.floor(sx * 1.1 + 64), Math.floor(ly * 1.5 + 64)) < 0.12) i -= 1.4;
if (ly > 10) i -= (ly - 10) * 0.25;
put(X, Y, n[1] < -0.7 && owl_h2(X * 5, Y * 9) < 0.08 ? P.SAND[3] : cl(P.OW, i), 1);
continue;
}
for (let e = 0; e < 2 && !c; e++) {
const s = e ? 1 : -1, [ex, ey] = E[e], sq = (yw && (yw > 0) === (e === 1)) ? 1 - 0.18 * Math.abs(yw) : 1;
const ddx = (lx - ex) / sq, ddy = ly - ey, r = Math.hypot(ddx / 1.1, ddy);
if (r >= IR) continue;
m = 7;
const lid = ey - IR + 2.0 - s * ddx * 0.22 + (q.blink || 0) * (2 * IR + 0.2);
if (ly < lid - 0.6) c = cl(P.FD, 1.6 + L0 * 2 + (q.blink || 0) * 1.6 - (r > IR - 0.8 && q.blink > 0.5 ? 0.8 : 0));   // the feathered lid
else if (ly < lid + 0.4) c = P.HOL[0];                                  // its dark edge
else {
const pr = q.pr || 0.85;
if (Math.abs(ddx) < pr && Math.abs(ddy - 0.55) < pr) c = P.PUP;
else if (ly < lid + 1.35) c = P.EYE[1];
else if (r > IR - 0.8) c = P.EYE[ddy > 1 ? 3 : 2];
else c = P.EYE[ddy > 0.9 ? 4 : 3];
if (Math.abs(ddx + 1.5) < 0.5 && Math.abs(ddy + 0.45) < 0.5 && ly > lid + 0.9) c = P.EYE[5];
}
}
if (!c) {
const dsc = disc(lx, ly);
const s = lx < fx0 ? -1 : 1, [ex, ey] = E[s < 0 ? 0 : 1], r = Math.hypot(lx - ex, ly - ey), ang = Math.atan2(ly - ey, lx - ex);
const [db, kb] = owl_seg(lx, ly, s * 0.6 + fx0, -3.2 + fy0, s * 17 + fx0, -12.6 + fy0);
const [dw, kw] = owl_seg(lx, ly, s * 1.8 + fx0, 6.2 + fy0, s * 9.5 + fx0, 12.4 + fy0);
const brow = db < 1.25 + kb * 0.9, whisk = dw < 1.5 - kw * 0.6;
const shade = ly < ey - 1.6 && ly > ey - 4.6 + (lx - ex) * s * -0.3 - 0.2 && Math.abs(lx - ex) < 5.2;   // under the brow
const ridge = (Math.abs(lx - fx0) < 2.1 - Math.max(0, ly - fy0) * 0.08 && ly > -4 + fy0 && ly < 6 + fy0);
if (owl_pip(bill, lx, ly) && ly > 5.6 + fy0) {
m = 2;
const bx = lx - fx0, by = ly - fy0;
let i = 2;
if (bx < -1) i = 3;
if (bx < -1.2 && by < 8) i = 4;
if (bx > 1.3 || by > 11.2) i = 1;
if (by > 12.3) i = 0;
c = P.BILL[i];
} else if (Math.hypot((lx - ex) / 1.1, ly - ey) < IR + 0.9 && ly > ey - 1.5 + (q.blink || 0) * 3.5) {
c = P.HOL[1];                                         // the rim of the eye
} else if (brow) {
const st = owl_h2(Math.floor(lx * 1.3 + 50), Math.floor(ly * 0.9 + 50)) < 0.28;
c = cl(P.FD, 4.8 + L0 * 3.4 - (st ? 0.9 : 0) - kb * 1.2);
} else if (shade) {
c = cl(P.FD, 1 + L0 * 1.5);
} else if (ridge || whisk) {
const st = (Math.floor(lx * 1.5 + 100) & 1) === 0;
c = cl(P.FD, 5.6 + L0 * 1.6 - (st ? 0.9 : 0) - (whisk ? kw * 1.4 : 0));
} else if (dsc < 1) {
m = 3;
if (dsc > 0.86 && ly < 8.5 + fy0 - Math.abs(lx - fx0) * -0.1) c = P.RUFF[dsc > 0.94 ? 1 : 3];
else {
const cc = ((lx - ex) * 0.62 + (ly - ey) * 0.6) / 13;      // a shallow dish: the side away from the light is lit
let k = 2.3 + L0 * 3.5 + cc * 1.4;
const rr = r + Math.sin(ang * 5 + s) * 0.35;
if (rr > 5 && ((rr / 2.9) % 1) < 0.3) k -= 1.1;          // growth rings
if (r < 5.6) k -= 0.8;
if (dsc > 0.74) k -= 0.8;
c = cl(P.FD, k);
}
} else if (ly > 9.5 + fy0) {
continue;                                             // the chin: the ruff shows through
} else {
let i = 1.4 + L0 * 8.4;
if (owl_h2(Math.floor(lx * 1.1 + 64), Math.floor(ly * 1.5 + 64)) < 0.17) i -= 1.8;
if ((Math.floor(ly * 0.75 + Math.abs(lx) * 0.3 + 64) % 3) === 0 && Math.abs(lx) > 7) i -= 0.9;
c = cl(P.OW, i);
if (n[1] < -0.7 && owl_h2(X * 5, Y * 9) < 0.08) c = P.SAND[3];
}
}
put(X, Y, c, m);
}
}
}
function owl_spreadWing(put, ox, br, s, ws, lv, cl) {
const { Math, owl_h2, owl_ss, owl_bbox } = owl_L;
const P = owl_P, a = 1.25 - ws * 1.85, Lw = 38 + ws * 58, ca = Math.cos(a), sa = Math.sin(a), sx0 = 29, sy0 = 47 - br, wx = Lw * 0.52;
const toS = (u, v) => [ox + s * (sx0 + u * ca - v * sa), sy0 + u * sa + v * ca];
const toL = (X, Y) => { const x = (X + 0.5 - ox) * s - sx0, y = Y + 0.5 - sy0; return [x * ca + y * sa, -x * sa + y * ca]; };
const [x0, y0, x1, y1] = owl_bbox([toS(-2, -5), toS(Lw + 4, -5), toS(Lw + 4, Lw * 0.62), toS(-2, Lw * 0.62)]);
const lit = s < 0 ? 0.9 : 0;
for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
const [u, v] = toL(X, Y);
if (u < -2) continue;
const le = -2.4 * Math.sin(Math.PI * Math.max(0, Math.min(1, u / (wx * 1.7))));
if (v < le) continue;
let zone = '', fi = 0, al = 0, edge = 0;
if (u <= wx) {
const depth = Lw * 0.36 * (0.82 + 0.18 * (u / wx)), sc = 1.6 * Math.abs(((u / 4.4) % 1) - 0.5) * 2;
if (v <= depth - sc) { zone = v < depth * 0.4 ? 'cov' : 'sec'; fi = Math.floor(u / 4.4); al = v / depth; edge = (u / 4.4) % 1; }
}
if (!zone) {
const du = u - wx, r = Math.hypot(du, v), ph = Math.atan2(v, du);
if (ph > -0.3 && ph < 1.55 && du > -8) {
const k = (ph + 0.3) / 0.36, i = Math.floor(k), fr = k - i, len = Lw * (0.54 - i * 0.05);
const gap = r > len * 0.6 && (fr < 0.2 || fr > 0.86);
if (i <= 4 && r < len - Math.abs(fr - 0.5) * 4 && !gap) { zone = r < Lw * 0.14 ? 'cov' : 'pri'; fi = i; al = r / len; edge = fr; }
}
}
if (!zone) continue;
let c;
if (zone === 'cov') {
let i = 6.2 + lit - (v < 1.2 ? -1 : 0) - owl_ss(0, 1, ws) * 0.6;
if (owl_h2(Math.floor(u / 2.5) + s * 50, Math.floor(v / 2)) < 0.25) i -= 1.5;
if (Math.abs(u - wx) < 4.5 && v > -1 && v < 6) i = 1.6 + lit * 0.5;
c = cl(P.BR, i);
} else {
const bar = zone === 'sec' ? Math.floor(v / 3.4 + fi * 0.37) % 2 === 0 : Math.floor(Math.hypot(u - wx, v) / 3.8) % 2 === 0;
let i = (bar ? 6.6 : 3.4) + lit - al * 1.8;
if ((zone === 'sec' && edge < 0.2) || (zone === 'pri' && edge < 0.16)) i -= 2.4;
c = bar ? cl(P.BR, i) : cl(P.OW, i + 2.5);
}
put(X, Y, c, 1);
}
}
function owl_pose(t) {
const { Math, owl_ss } = owl_L;
const u = ((t % 12000) + 12000) % 12000;
const q = { u, br: (((t % 4000) + 4000) % 4000) < 2000 ? 0 : 1, a: 0, dx: 0, dy: 0, yw: 0, dn: 0, blink: 0, pr: 0.95 };
const blink = b0 => { if (u >= b0 && u < b0 + 900) { const k = (u - b0) / 900, s = [0, 0.25, 0.55, 0.85, 1, 1, 1, 0.85, 0.55, 0.25, 0][Math.floor(k * 11)]; q.blink = s; } };
blink(1400); blink(9800);
const tl = (a0, a1, t0, t1) => { const k = owl_ss(t0, t1, u); return a0 + (a1 - a0) * k; };
if (u >= 3200 && u < 7900) q.a = Math.round((u < 5600 ? tl(0, 0.19, 3200, 4700) : tl(0.19, 0, 6400, 7900)) * 50) / 50;
if (u >= 4500 && u < 6600) q.pr = 0.6;
if (u >= 8300 && u < 9500) { q.yw = -0.9; q.dn = 1.2; q.a = -0.06; q.dy = 1; }
if ((u >= 8150 && u < 8300) || (u >= 9500 && u < 9650)) { q.yw = -0.45; q.dn = 0.6; q.a = -0.02; q.dy = 0.5; }
return q;
}
const owl_TIMES = { enter: 5000, buy: 1500, no: 1400 };
const owl_ease = k => { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); };
function owl_track(keys, ms) {
const o = {}, seen = {};
for (const [, k] of keys) for (const f in k) seen[f] = 1;
for (const f in seen) {
let a = null, b = null;
for (const [km, k] of keys) { if (!(f in k)) continue; if (km <= ms) a = [km, k[f]]; else if (!b) b = [km, k[f]]; }
if (!a) a = b;
o[f] = b && b[0] > a[0] ? a[1] + (b[1] - a[1]) * owl_ease((ms - a[0]) / (b[0] - a[0])) : a[1];
}
return o;
}
const owl_REST = q => ({ a: q.a, dx: q.dx, dy: q.dy, yw: q.yw, dn: q.dn, blink: q.blink, pr: q.pr, ws: 0, puff: 0, turn: 0 });
function owl_move(t, st) {
const { Math, owl_pose, owl_track, owl_flightAt } = owl_L;
let T, ms, K;
const qi = owl_pose(t);
if (st.in != null) {
T = owl_TIMES.enter; ms = st.in;
if (!(ms >= 0) || ms >= T) return null;
if (ms < 350) return { q: qi, hidden: 1 };
if (ms < owl_LAND) return { q: qi, fly: owl_flightAt(ms) };
const l = ms - owl_LAND, p = { a: 0, dx: 0, dy: 0, yw: 0, dn: 0, blink: 0, pr: 0.7, puff: 0, sh: 0 };
if (l >= 1270) return { q: Object.assign({}, qi, { ws: 0, puff: 0, turn: 0 }), land: l };
for (const [at, kv] of owl_LANDING) if (l >= at) Object.assign(p, kv);
const q = Object.assign({}, qi, p, { ws: 0, turn: 0 });
delete q.sh;
return { q, land: l, shake: l < 70 ? 1 : 0, sh: p.sh, wings: l < 100 ? 'land' : l < 300 ? 'land2' : l < 520 ? 'fold1' : l < 720 ? 'fold2' : '' };
} else {
T = owl_TIMES[st.act]; ms = st.at;
if (!T || !(ms >= 0) || ms >= T) return null;
const q0 = owl_REST(owl_pose(t - ms));
if (st.act === 'buy') K = [[0, q0], [140, { puff: 0.75, dy: -1.5, a: 0, blink: 0, yw: 0, dn: 0, dx: 0 }],
[480, { dy: 9, dn: 2, ws: 0.42, blink: 1, puff: 0.5 }], [800, { dy: 9.5, ws: 0.45 }],
[1020, { dy: -1.5, dn: 0, ws: 0, blink: 0, puff: 0.25 }], [1100, { dy: 0 }],
[1160, { puff: 1, dx: 1 }], [1220, { dx: -1 }], [1280, { dx: 1 }], [1340, { dx: 0, puff: 0 }], [T, owl_REST(qi)]];
else K = [[0, q0], [140, { blink: 0.42, pr: 0.6, dy: -1, a: 0, yw: 0, dn: 0, dx: 0 }], [520, { turn: 1, puff: 0.5, dy: -1 }], [680, { puff: 1, dy: -2 }], [800, { puff: 0.5, dy: -1 }],
[1000, { turn: 1, puff: 0.5 }], [1260, { turn: 0, dy: 0, puff: 0, blink: 0.42 }], [1330, { blink: 0 }], [T, owl_REST(qi)]];
}
const k = owl_track(K, ms), q = Object.assign({}, qi);
q.a = Math.round(k.a * 50) / 50; q.dx = Math.round(k.dx); q.dy = Math.round(k.dy * 2) / 2; q.dn = Math.round(k.dn * 2) / 2;
q.yw = Math.round(k.yw * 10) / 10; q.blink = Math.round(k.blink * 8) / 8; q.pr = Math.round(k.pr * 20) / 20;
q.ws = Math.round(k.ws * 20) / 20; q.puff = Math.round(k.puff * 4) / 4; q.turn = Math.round((k.turn || 0) * 10) / 10;
return { q };
}
const owl_WING = {
up: { a1: -1.0, a2: -1.3, f: 0.68, fan: 0.95, curl: 0.24, lh: 1 },
sweep: { a1: -0.22, a2: -0.14, f: 1, fan: 1, curl: 0, lh: 1 },
bent: { a1: 0.34, a2: 0.04, f: 0.92, fan: 0.9, curl: -0.4, lh: 1 },
low: { a1: 0.82, a2: 1.04, f: 0.7, fan: 0.6, curl: -0.26, lh: 0.95 },
recover: { a1: -0.5, a2: 1.15, f: 0.66, fan: 0.3, curl: 0.05, lh: 0.78 },
glide: { a1: -0.16, a2: -0.08, f: 0.95, fan: 0.88, curl: -0.12, lh: 1 },
glide2: { a1: -0.08, a2: 0.02, f: 0.95, fan: 0.92, curl: -0.2, lh: 1 },
flare1: { a1: -0.44, a2: -0.52, f: 1.02, fan: 1.1, curl: 0.12, lh: 1, legs: 0.45, tail: 0.5, bulk: 0.5 },
flare2: { a1: -0.62, a2: -0.8, f: 1.08, fan: 1.3, curl: 0.22, lh: 1, legs: 1, tail: 1, bulk: 1 },
touch: { a1: -0.6, a2: -0.72, f: 1.05, fan: 1.2, curl: 0.15, lh: 1, legs: 0.55, tail: 0.8, bulk: 1 },
land: { a1: -0.74, a2: -0.95, f: 1.08, fan: 1.3, curl: 0.26, lh: 1 },
land2: { a1: -0.42, a2: -0.5, f: 1, fan: 1.05, curl: 0.1, lh: 1 },
fold1: { a1: 0.18, a2: 0.72, f: 0.85, fan: 0.55, curl: -0.08, lh: 0.88 },
fold2: { a1: 0.72, a2: 1.28, f: 0.62, fan: 0.32, curl: 0, lh: 0.8 },
};
function owl_wingPose(tier, name) {
const F = Object.assign({ legs: 0, tail: 0, bulk: 0 }, owl_WING[name]);
const push = tier === 0 ? 1.25 : tier === 1 ? 1.1 : 1;
if (name === 'low' || name === 'bent') { F.a1 *= push; F.a2 *= push; }
if (tier === 0 && name === 'up') { F.a1 = -1.08; F.a2 = -1.22; F.curl = 0.45; F.thin = 1; }   // a clear V, the tips flung out
if (tier === 0 && name === 'recover') { F.a1 = -0.3; F.a2 = 1.2; }                            // an M: wrists up, hands hanging
if (tier === 0 && name === 'low') { F.a1 = 0.62; F.a2 = 0.8; }                                // down, but still a wing, not legs
return F;
}
function owl_flyer(tier, name, k, roll, part) {
const { Math, mix, Layer, owl_h, owl_h2, owl_norm, owl_dot, owl_ss, owl_pip, owl_bbox, owl_seg, owl_head, owl_wingPose } = owl_L;
const P = owl_P, F = owl_wingPose(tier, name);
const cl = (R, i) => R[Math.max(0, Math.min(R.length - 1, Math.round(i)))];
const R0 = Math.ceil(130 * k) + 8, LW = 2 * R0, LH = 2 * R0, cx = R0, cy = R0;
const L = Layer(LW, LH), M = new Uint8Array(LW * LH);
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= LW || y >= LH || !c) return; L.d[y * LW + x] = c; M[y * LW + x] = m; };
const fill = (pts, fn, m = 1) => {
const [x0, y0, x1, y1] = owl_bbox(pts);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (owl_pip(pts, x + 0.5, y + 0.5)) { const c = fn(x, y); if (c) put(x, y, c, m); }
};
const cr = Math.cos(roll), sr = Math.sin(roll);
const toS = (bx, by) => [cx + bx * cr - by * sr, cy + bx * sr + by * cr];
const toB = (X, Y) => { const x = X - cx, y = Y - cy; return [x * cr + y * sr, -x * sr + y * cr]; };
const scan = (pts, fn, m) => {
const [x0, y0, x1, y1] = owl_bbox(pts.map(p => toS(p[0], p[1]))), X0 = Math.max(0, x0), X1 = Math.min(LW - 1, x1);
for (let Y = Math.max(0, y0); Y <= Math.min(LH - 1, y1); Y++) {
const yy = Y + 0.5 - cy;
for (let X = X0; X <= X1; X++) {
const xx = X + 0.5 - cx, c = fn(xx * cr + yy * sr, -xx * sr + yy * cr, X, Y);
if (c) { const i = Y * LW + X; L.d[i] = c; M[i] = m; }
}
}
};
const lv = n => Math.max(0, Math.min(1, (owl_dot(n, owl_KEY) + 0.3) / 1.25));
const px1 = 1 / k;                                       // one pixel, in owl units
const lg = F.legs, tl = F.tail, bulk = F.bulk, near0 = tier === 0 ? owl_ss(0.075, 0.12, k) * 0.85 : 0;
const only = part === 'wings';
if (!only && (tier > 0 || tl > 0)) {
const tcy = 22 * k, tR = (24 + 8 * tl) * k, tA = 0.2 + 0.62 * tl, n = 12;
scan([[-tR, tcy], [tR, tcy], [tR, tcy + tR], [-tR, tcy + tR]], (bx, by) => {
const dy = by - tcy, r = Math.hypot(bx, dy), ph = Math.atan2(bx, dy);
if (dy <= 0 || Math.abs(ph) > tA) return null;
const fi = (ph + tA) / (2 * tA) * n, fr = fi - Math.floor(fi);
if (r > tR - 2.4 * k * Math.pow(2 * Math.abs(fr - 0.5), 2)) return null;
const bar = Math.floor(r / (5.4 * k)) % 2 === 0;
let i = bar ? 5.6 : 3;
if (tier === 2 && fr < 0.14) i -= 1.6;
if (r > tR - 3 * k) i -= 1;
return bar ? cl(P.BR, i) : cl(P.OW, i + 1.5);
}, 6);
}
for (const s of [-1, 1]) {
const S = [22 * k, -6 * k], La = 48 * k, f = tier === 0 ? Math.max(0.72, F.f) : F.f, lit = s < 0 ? 0.7 : 0;
const e1 = [Math.cos(F.a1), Math.sin(F.a1)], p1 = [-e1[1], e1[0]];
const Wr = [S[0] + e1[0] * La, S[1] + e1[1] * La];
const e2 = [Math.cos(F.a2), Math.sin(F.a2)], p2 = [-e2[1], e2[0]];
const H0 = [Wr[0] + e2[0] * 3 * k, Wr[1] + e2[1] * 3 * k];
const minW = tier === 0 ? 0.8 : tier === 1 ? 0.6 : 0;
const chord = u => Math.max((44 - 7 * u / La) * k, tier === 0 ? (F.thin ? 1.7 : 2.6) : 0);
const lead = Math.max(2.6 * k, tier === 0 ? 0.9 : 0.6);
const cW = chord(La), tcx = Wr[0] + p1[0] * f * cW - H0[0], tcy = Wr[1] + p1[1] * f * cW - H0[1];
const tu = tcx * e2[0] + tcy * e2[1], tv = (tcx * p2[0] + tcy * p2[1]) / f;
let phEnd = Math.atan2(tv, tu);
const lEnd = Math.hypot(tu, tv) + 3 * k, Lp = (tier === 0 ? 66 : 60) * k * F.lh;
const fe = [], npri = tier === 0 ? 3 : 5;
for (let i = 0; i < npri; i++) fe.push({ ph: -0.04 + i * (tier === 0 ? 0.32 : 0.21) * F.fan, len: Lp * (1 - 0.05 * i), hw: (tier === 0 ? 7 : 5) * k, emar: tier > 0 && i < 4, pri: 1, i });
const fl = fe[fe.length - 1];
if (phEnd < fl.ph + 0.15) phEnd = fl.ph + 0.15;
for (let j = 1; j <= 3; j++) { const t = j / 3; fe.push({ ph: fl.ph + (phEnd - fl.ph) * t, len: fl.len + (lEnd - fl.len) * t, hw: 7 * k, emar: false, pri: 0, i: npri - 1 + j }); }
let ftq = 0, fto = 0;
const featherAt = (r, ph) => {
if (r < 0.3) return -1;
for (let n = 0; n < fe.length; n++) {
const g = fe[n], qq = r / g.len;
if (qq > 1.05) continue;
const pc = g.ph + F.curl * qq * qq, hw = Math.max(g.hw * (qq < 0.55 ? 1 : g.emar ? 0.6 : 0.85), minW), off = (ph - pc) * r;
if (off > hw || off < -hw) continue;
const tip = g.len - r;
if (tip < hw && off * off + (hw - tip) * (hw - tip) > hw * hw) continue;
ftq = qq; fto = off / hw;
return n;
}
return -1;
};
const rMax = Math.max(...fe.map(g => g.len)) * 1.06;
const hull = [[S[0] - 8 * k, S[1] - 4 * k], [S[0] + p1[0] * f * 46 * k, S[1] + p1[1] * f * 46 * k], Wr, [Wr[0] + p1[0] * f * cW, Wr[1] + p1[1] * f * cW]];
for (const g of fe) for (const qq of [0.5, 1]) { const ph = g.ph + F.curl * qq * qq, r = g.len * qq, v = r * Math.sin(ph) * f, u = r * Math.cos(ph); hull.push([H0[0] + e2[0] * u + p2[0] * v, H0[1] + e2[1] * u + p2[1] * v]); }
let hx0 = Infinity, hy0 = Infinity, hx1 = -Infinity, hy1 = -Infinity;
for (const [x, y] of hull) { hx0 = Math.min(hx0, x); hy0 = Math.min(hy0, y); hx1 = Math.max(hx1, x); hy1 = Math.max(hy1, y); }
const pad = 8 * k + 2;
hx0 -= pad; hy0 -= pad; hx1 += pad; hy1 += pad;
const bw = tier === 2 ? 6.5 : 9;                // the spacing of the bars, in owl units
scan([[s * hx0, hy0], [s * hx1, hy0], [s * hx1, hy1], [s * hx0, hy1]], (bx, by) => {
const x = bx * s, y = by;
if (x < hx0 || x > hx1) return null;
const ax = x - S[0], ay = y - S[1], u1 = ax * e1[0] + ay * e1[1], v1 = (ax * p1[0] + ay * p1[1]) / f;
let zone = '', fu = 0, fv = 0, edge = 0, fi = 0, qq = 0;
if (u1 > -10 * k && u1 < La + 1.5 * k && v1 > -lead) {
const c = chord(u1), sf = u1 / (6 * k), fr = sf - Math.floor(sf), tipd = 2.6 * k * Math.pow(2 * Math.abs(fr - 0.5), 2);
if (v1 < c - tipd) {
zone = v1 < 0 ? 'lead' : v1 < 0.45 * c ? 'cov' : 'sec'; fu = u1; fv = v1 - 0.45 * c; edge = fr; fi = Math.floor(sf); qq = v1 / c;
const cu = (u1 - (La - 6.5 * k)) / (8.5 * k);
if (tier > 0 && Math.abs(cu) < 1 && v1 >= 0.6 * k && v1 < Math.max(1.2 / f, 0.6 * k + 3.6 * k * (1 - cu * cu))) zone = 'carp';
}
}
if (!zone) {
const hx = x - H0[0], hy = y - H0[1], u2 = hx * e2[0] + hy * e2[1], v2 = (hx * p2[0] + hy * p2[1]) / f;
const r = Math.sqrt(u2 * u2 + v2 * v2);
if (r > rMax && (u2 < -2 * k || u2 > Lp * 0.4 || v2 > 0)) return null;
const ph = Math.atan2(v2, u2);
if (r < 16 * k * F.lh && ph > -0.35 && ph < phEnd && (v2 > -lead || u2 < 0)) { zone = v2 < 0 ? 'lead' : (tier > 0 && r < 6 * k && v2 < 3.5 * k) ? 'carp' : 'cov'; fu = La + u2; fv = v2 - 10 * k; qq = r / (16 * k); }
else if (u2 > -2 * k && u2 < Lp * 0.4 && v2 > -lead && v2 < 0) { zone = 'lead'; fu = La + u2; }
else if (r < rMax) {
const n = featherAt(r, ph);
if (n >= 0) { const g = fe[n]; zone = g.pri ? 'pri' : 'sec'; fu = r; fv = g.pri ? r : r - 16 * k; edge = (fto + 1) / 2; fi = g.i; qq = ftq; }
}
}
if (!zone) return null;
const uo = fu * px1, vo = fv * px1;          // in owl units, so the pattern keeps its size
if (tier === 0) {
if (zone === 'cov' || zone === 'lead') return near0 > 0 ? mix(cl(P.OW, 6.6 + lit), cl(P.BR, 7.4 + lit), near0) : cl(P.OW, 6.6 + lit);
const c0 = cl(P.OW, (qq > 0.75 && zone === 'pri' ? 2.8 : 4) + lit * 0.6);
return near0 > 0 ? mix(c0, cl(P.BR, qq > 0.75 && zone === 'pri' ? 3 : 5.6 + lit), near0) : c0;
}
if (zone === 'lead') return cl(P.BR, 5 + lit);
if (zone === 'carp') return cl(P.OW, 3.6 + lit * 0.6);
if (zone === 'cov') {
let i = 7.8 + lit;
if (tier === 2) {
const rr = Math.floor(vo / 3.2), cc = Math.floor((uo + (rr & 1) * 2.2) / 4.4);
if (owl_h(cc * 53 + rr * 7 + s * 900) < 0.18) i -= 1.8;
else if (vo / 3.2 - rr > 0.74) i -= 0.8;
} else if (owl_h(Math.floor(uo / 7) * 31 + Math.floor(vo / 6) * 7 + s * 50) < 0.15) i -= 1.6;
if (qq > 0.4 && fv > -2 * k) i -= 1;
return cl(P.BR, i);
}
const bt = (zone === 'pri' ? uo : vo) / bw + (zone === 'pri' ? 0.5 + fi * 0.18 : 0), dark = bt - Math.floor(bt) < 0.36 && !(zone === 'pri' && qq < 0.32);
let i = dark ? 4 + lit * 0.6 : 6.8 + lit - qq * (zone === 'pri' ? 0.9 : 0.5);
if (tier === 2 && (zone === 'sec' ? edge < 0.12 : edge < 0.15)) i -= 1.8;
if (zone === 'pri' && qq > 0.86) return cl(P.OW, 3 + lit * 0.5);
return dark ? cl(P.OW, i) : cl(P.BR, i);
}, 1);
}
if (!only) {
const rx = (29 + 15 * bulk) * k, ry = (30 + 2 * bulk) * k, bcy = 6 * k;
scan([[-rx, bcy - ry], [rx, bcy - ry], [rx, bcy + ry], [-rx, bcy + ry]], (bx, by) => {
const u = bx / rx, v = (by - bcy) / ry, r2 = u * u + v * v;
if (r2 > 1) return null;
const n = owl_norm(u * 0.9, v * 0.9, Math.sqrt(Math.max(0.02, 1 - r2 * 0.81))), l0 = lv(n);
const ux = bx * px1, uy = by * px1, ie = 15 + 7 * Math.max(0, v) + 6 * bulk;
if (tier === 0) { const c0 = Math.abs(ux) < ie && uy > -10 ? cl(P.BR, 2.6 + l0 * 2.2) : cl(P.OW, 3 + l0 * 2.4); return near0 > 0 ? mix(c0, Math.abs(ux) < ie ? cl(P.BR, 3 + l0 * 5) : cl(P.OW, 2 + l0 * 6), near0) : c0; }
if (Math.abs(ux) < ie) {
let i = 1.4 + l0 * 6.8;
if (tier === 2) {
const col = Math.floor((ux + 40) / 4.5), cx2 = (ux + 40) - col * 4.5, seg = Math.floor((uy + 40 + owl_h(col * 13 + 7) * 6) / 6.5), sy = (uy + 40 + owl_h(col * 13 + 7) * 6) - seg * 6.5, hs = owl_h(col * 31 + seg * 17);
if (hs < 0.55 && cx2 >= 2 && cx2 < 3 && sy > 0.5 && sy < 2.5 + hs * 5) i -= 3.2;
else if (sy < 1 && cx2 > 3.2) i += 0.5;
} else if (owl_h2(Math.floor((ux + 40) / 6), Math.floor((uy + 40) / 6)) < 0.3 && ((Math.floor(uy) & 3) === 0)) i -= 2.4;
if (ie - Math.abs(ux) < 1.6) i -= 1.4;
return cl(P.BR, i);
}
let i = 1.6 + l0 * 7.6;
if (tier === 2) {
const rr = Math.floor((uy + 40) / 3.6), cc = Math.floor((Math.abs(ux) + (rr & 1) * 2.3 + 40) / 4.6);
if (owl_h(cc * 53 + rr * 7 + (ux > 0 ? 9 : 0)) < 0.2) i += 2;
else if ((uy + 40) / 3.6 - rr > 0.72) i -= 1.1;
}
return cl(P.OW, i);
}, 2);
}
if (!only) for (const s of [-1, 1]) {
const fx = s * (9 + 5 * lg) * k, fy = (29 + 6 * lg) * k, frx = (6.5 + 2.5 * lg) * k, fry = (5 + 2 * lg) * k;
const hx0 = s * 8 * k, hy0 = 18 * k;
scan([[fx - frx - 6 * k, hy0], [fx + frx + 6 * k, hy0], [fx + frx + 6 * k, fy + fry], [fx - frx - 6 * k, fy + fry]], (bx, by) => {
const u = (bx - fx) / frx, v = (by - fy) / fry, inPad = u * u + v * v <= 1;
const [dl] = owl_seg(bx, by, hx0, hy0, fx, fy), inLeg = dl < 5 * k;
if (!inPad && !inLeg) return null;
if (tier === 0) return cl(P.BR, 3);
let i = 4.6 - u * s * 0.6 + (s < 0 ? 0.8 : 0) - (inPad && v > 0.3 ? 1.2 : 0) - (inPad ? 0 : 0.6);
if (tier === 2 && owl_h2(Math.floor(bx * px1 * 0.6 + 50), Math.floor(by * px1 * 0.6 + 50)) < 0.25) i -= 1.2;
if (tier === 2 && inPad && v < -0.4) i += 1;
return cl(P.BR, i);
}, 5);
if (tier === 0) continue;
const nT = 3, len = (3.5 + 8 * lg) * k, wd = Math.max(0.6, (1.1 + 0.6 * lg) * k);
for (let j = 0; j < nT; j++) {
const ang = Math.PI / 2 + s * (j - 1) * (0.25 + 0.5 * lg), b0 = [fx + s * (j - 1) * 3.6 * k, fy + fry * 0.6];
const b1 = [b0[0] + Math.cos(ang) * len, b0[1] + Math.sin(ang) * len];
const hk = ang - s * 0.9 * (j === 1 ? 0 : 1) * (lg > 0.3 ? 1 : 0.4) + (j === 1 ? -0.9 * s : 0);
const b2 = [b1[0] + Math.cos(hk + Math.PI * 0.5 * (s > 0 ? 1 : -1) * 0.6) * len * 0.35, b1[1] + Math.sin(hk) * len * 0.3 + len * 0.12];
scan([[Math.min(b0[0], b1[0], b2[0]) - 2, b0[1] - 2], [Math.max(b0[0], b1[0], b2[0]) + 2, b0[1] - 2], [Math.max(b0[0], b1[0], b2[0]) + 2, Math.max(b1[1], b2[1]) + 2], [Math.min(b0[0], b1[0], b2[0]) - 2, Math.max(b1[1], b2[1]) + 2]], (bx, by) => {
const [d1, t1] = owl_seg(bx, by, b0[0], b0[1], b1[0], b1[1]), [d2, t2] = owl_seg(bx, by, b1[0], b1[1], b2[0], b2[1]);
if (Math.min(d1 - wd * (1 - t1 * 0.35), d2 - wd * 0.6 * (1 - t2 * 0.6)) > 0) return null;
return d1 < d2 ? (t1 < 0.45 ? P.CLAW[4] : P.CLAW[3]) : t2 < 0.4 ? P.CLAW[2] : P.CLAW[1];
}, 5);
}
}
if (tier > 0 && !only) {
for (let i = 0; i < 11; i++) {
const fq = i / 10 - 0.5, ax = fq * 46 * k, ay = (-20 + Math.abs(fq) * 4) * k, ang = Math.PI / 2 + fq * 1.2, len = (9 - Math.abs(fq) * 3 + owl_h(i * 7) * 2.5 + bulk * 1.5) * k;
const tx = ax + Math.cos(ang) * len, ty = ay + Math.sin(ang) * len, hw = 2.5 * k;
const du = [Math.cos(ang), Math.sin(ang)], nr = [-du[1], du[0]];
const poly = [[ax - nr[0] * hw, ay - nr[1] * hw], [ax + nr[0] * hw, ay + nr[1] * hw], [tx - du[0] * 3 * k + nr[0] * hw * 0.6, ty - du[1] * 3 * k + nr[1] * hw * 0.6], [tx, ty], [tx - du[0] * 3 * k - nr[0] * hw * 0.6, ty - du[1] * 3 * k - nr[1] * hw * 0.6]];
fill(poly.map(p => toS(p[0], p[1])), (X, Y) => {
const [bx, by] = toB(X + 0.5, Y + 0.5), px = bx - ax, py = by - ay, al = (px * du[0] + py * du[1]) / len, ac = (px * nr[0] + py * nr[1]) / k;
let c = 1.2 + lv(owl_norm(bx / (40 * k), (by + 12 * k) / (40 * k), 0.7)) * 6.4;
if (tier === 2 && Math.abs(ac) < 0.5 && al > 0.15) c -= 1.6;
if (ac < -1.5) c -= 1.2; else if (ac > 1.5) c += 0.8;
if (al > 0.75) c += 0.6;
return cl(P.BR, c);
}, 1);
}
}
const pv = [0, -17 * k], hk = tier === 0 ? k * 1.3 : k;
const T = (lx, ly) => toS(pv[0] + lx * hk, pv[1] + (ly - 16) * hk);
const Ti = (X, Y) => { const [bx, by] = toB(X, Y); return [(bx - pv[0]) / hk, (by - pv[1]) / hk + 16]; };
const TN = n => owl_norm(n[0] * cr - n[1] * sr, n[0] * sr + n[1] * cr, n[2]);
if (only) { /* the keeper's own body and head are drawn over these */ }
else if (tier === 2) owl_head(put, fill, T, Ti, TN, { yw: 0, dn: 0.4 + 0.6 * bulk, blink: 0, pr: 0.7, turn: 0 }, lv, cl);
else {
const inHead = (lx, ly) => Math.pow(Math.abs(lx) / 25, 2.5) + Math.pow(Math.abs(ly - 1) / (ly < 1 ? 18.5 : 19.6), 2.3) <= 1;
if (tier === 1 || k > 0.09) for (const s of [-1, 1]) {
const pts = [[s * 11, -12], [s * 20, -14], [s * (tier === 0 ? 24 : 28), -25]];
fill(pts.map(p => T(p[0], p[1])), () => cl(P.OW, tier === 0 ? 2.5 : 3.4 + (s < 0 ? 1.4 : 0)), 1);
}
scan([T(-26, -20), T(26, -20), T(26, 22), T(-26, 22)].map(p => toB(p[0], p[1])), (bx, by, X, Y) => {
const [lx, ly] = Ti(X + 0.5, Y + 0.5);
if (!inHead(lx, ly)) return null;
const n = TN(owl_norm(lx / 25, (ly - 1) / 20, Math.sqrt(Math.max(0.05, 1 - (lx / 25) ** 2 - ((ly - 1) / 20) ** 2)))), l0 = lv(n);
const lobe = s => { const u = (lx - s * 9) / 13.2, v = (ly - 3.6) / 15.4; return u * u + v * v; }, dsc = Math.min(lobe(-1), lobe(1));
if (tier === 0) return dsc < 0.8 ? cl(P.FD, 1.6 + l0 * 1.6 + near0 * 2.5) : cl(P.OW, 2.4 + l0 * 3 + near0 * 2);
if (dsc < 1) {
if (dsc > 0.82 && ly < 8.5) return P.RUFF[2];
return cl(P.FD, 3.2 + l0 * 3 + (lx < 0 ? 0.6 : 0));
}
if (ly > 9.5) return null;
return cl(P.OW, 1.8 + l0 * 7.6);
}, 3);
if (tier === 0) {
const [ax, ay] = T(-7.7, 1.6), [bx2] = T(7.7, 1.6), X0 = Math.floor(ax), X1 = Math.max(X0 + 1, Math.floor(bx2)), Y = Math.floor(ay);
put(X0, Y, P.EYE[3], 7); put(X1, Y, P.EYE[3], 7);
}
if (tier === 1) {
const big = k > 0.26;
for (const s of [-1, 1]) {
for (let t = 0; t <= 1; t += 0.5 / (13 * k)) { const [x, y] = T(s * (0.6 + 16 * t), -3.6 - 9.4 * t); put(x, y, cl(P.FD, 8.4 - t * 2), 3); }
const [ex, ey] = T(s * 7.7, 1.6), X = Math.floor(ex), Y = Math.floor(ey);
put(X, Y, P.EYE[3], 7); put(X - s, Y - 1, P.HOL[1], 7); put(X, Y - 1, P.HOL[2], 7);
if (big) { put(X + s, Y, P.EYE[2], 7); put(X, Y + 1, P.EYE[2], 7); put(X + s, Y + 1, P.EYE[1], 7); put(X - s, Y, P.HOL[1], 7); }
}
const [bx0, by0] = T(0, 6.5), X = Math.floor(bx0), Y = Math.floor(by0);
put(X, Y, P.BILL[3], 2); put(X - 1, Y, P.BILL[2], 2); put(X, Y + 1, P.BILL[1], 2);
if (big) { put(X - 1, Y + 1, P.BILL[2], 2); put(X, Y + 2, P.BILL[0], 2); }
}
}
{
const was = L.d.slice(), em = (x, y) => (x < 0 || y < 0 || x >= LW || y >= LH || !was[y * LW + x]) ? 1 : 0;
for (let y = 1; y < LH - 1; y++) for (let x = 1; x < LW - 1; x++) {
const i = y * LW + x;
if (!was[i] || M[i] === 7 || M[i] === 5) continue;
if (em(x, y - 1)) L.d[i] = mix(was[i], P.RIM[tier === 0 ? 2 : 3], tier === 0 ? 0.3 : 0.4);
else if (em(x - 1, y)) L.d[i] = mix(was[i], P.RIM[2], 0.25);
else if (em(x + 1, y) && tier > 0) L.d[i] = mix(was[i], P.COOL[2], 0.25);
}
}
if (tier > 0) L.outlineSel(0.86, '#040307');      // the far one is a shape in the haze: no ink round it
const hz = 0.5 * (1 - owl_ss(0.05, 0.32, k)), dk = tier < 2 ? 0.93 * (1 - owl_ss(0.068, 0.13, k)) : 0, memo = new Map();
const tint = (c, kind) => {
const key = c + kind;
let v = memo.get(key);
if (!v) {
const b = hz > 0 ? mix(c, P.HAZE[1], hz) : c;
if (kind === 2) v = [mix(c, P.VOID, dk * 0.3), mix(c, P.VOID, dk * 0.15), c];            // the eyes
else {
const rim = kind === 1 ? 1 : 0;
v = [mix(b, P.VOID, dk), mix(mix(b, P.VOID, dk * 0.5), P.BEAM, rim ? 0.32 : 0.1), mix(mix(b, P.VOID, dk * 0.2), P.BEAM, rim ? 0.52 : 0.2)];
}
memo.set(key, v);
}
return v;
};
const xs = [], ys = [], c0 = [], c1 = [], c2 = [];
let mnx = Infinity, mxx = -Infinity;
for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
const c = L.d[y * LW + x];
if (!c) continue;
const v = tint(c, M[y * LW + x] === 7 ? 2 : (!L.d[(y - 1) * LW + x] || !L.d[y * LW + x - 1]) ? 1 : 0);
xs.push(x - cx); ys.push(y - cy); c0.push(v[0]); c1.push(v[1]); c2.push(v[2]);
mnx = Math.min(mnx, x - cx); mxx = Math.max(mxx, x - cx);
}
return { xs, ys, c0, c1, c2, w: mxx - mnx + 1, t1: tier < 2 ? 0.08 : 0.18, t2: tier < 2 ? 0.25 : 0.45 };
}
const owl_LAND = 3700;
const owl_LANDING = [[0, { dn: 2, dy: 1, puff: 0.5, sh: 1 }], [50, { sh: 4 }], [100, { sh: 2 }], [150, { sh: -1, dy: 0 }], [200, { sh: 0 }],
[520, { dn: 1.2, yw: -0.5 }], [700, { yw: -0.8 }], [760, { sh: 1, puff: 0.25 }], [820, { sh: 0 }],
[900, { puff: 1, dx: 1 }], [960, { dx: -1 }], [1020, { dx: 1 }], [1080, { dx: 0, puff: 0.25 }],
[1110, { yw: -0.5, dn: 0.8 }], [1170, { yw: -0.2, dn: 0.3, puff: 0 }], [1220, { yw: 0, dn: 0, pr: 0.6, blink: 0.25 }]];
const owl_FLY = {
k: [[350, 0.055], [1000, 0.068], [1650, 0.095], [2100, 0.14], [2750, 0.3], [3350, 0.62], [3500, 0.8], [3650, 0.95], [3700, 1]],
x: [[350, 3], [1000, -16], [1350, -29], [1650, -26], [2100, -15], [2750, -6], [3350, -1], [3500, 0], [3700, 0]],
y: [[350, 45], [1000, 43], [1350, 42], [1650, 40], [2100, 38], [2750, 34], [3350, 40], [3500, 46], [3650, 52], [3700, 56]],
r: [[350, 0.08], [1000, 0.1], [1350, 0], [1650, -0.06], [2100, -0.1], [2750, -0.05], [3350, 0], [3700, 0]],
seg: [[350, 'beat'], [1000, 'beat'], [1650, 'glide'], [2100, 'beat'], [2750, 'beat'], [3350, 'flare1'], [3500, 'flare2'], [3650, 'touch'], [3700, '']],
};
const owl_BEAT = [[0, 'up'], [150, 'sweep'], [250, 'bent'], [350, 'low'], [500, 'recover']];
const owl_BOB = { up: 1, sweep: 0.4, bent: -0.3, low: -1, recover: -0.5, glide: 0, glide2: 0.3, flare1: 0, flare2: 0, touch: 0 };
function owl_spline(keys, ms) {
const { Math } = owl_L;
let i = 0;
while (i < keys.length - 2 && ms >= keys[i + 1][0]) i++;
const p0 = keys[Math.max(0, i - 1)], p1 = keys[i], p2 = keys[i + 1], p3 = keys[Math.min(keys.length - 1, i + 2)];
const d = p2[0] - p1[0], t = Math.max(0, Math.min(1, (ms - p1[0]) / d));
const sl = (a, b) => (b[1] - a[1]) / (b[0] - a[0]);
const m1 = (p0 === p1 ? sl(p1, p2) : sl(p0, p2)) * d, m2 = (p3 === p2 ? sl(p1, p2) : sl(p1, p3)) * d;
const t2 = t * t, t3 = t2 * t;
return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[1] + (t3 - t2) * m2;
}
function owl_flightAt(ms) {
const { Math, owl_spline } = owl_L;
const F = owl_FLY, msq = Math.floor(ms / 50) * 50;
let si = 0;
while (si < F.seg.length - 2 && msq >= F.seg[si + 1][0]) si++;
const [s0, kind] = F.seg[si];
let name = kind;
if (kind === 'beat') { const u = msq - s0; for (const [b, nm] of owl_BEAT) if (u >= b) name = nm; }
else if (kind === 'glide') name = msq - s0 < 250 ? 'glide' : 'glide2';
const kq = Math.exp(owl_spline(F.k.map(([m, v]) => [m, Math.log(v)]), msq)), k = Math.exp(owl_spline(F.k.map(([m, v]) => [m, Math.log(v)]), ms));
const tier = kq < 0.12 ? 0 : kq < 0.4 ? 1 : 2;
const bob = owl_BOB[name] * Math.max(0.6, 3.2 * k);
return { name, tier, k, kq: Math.round(kq * 200) / 200, roll: Math.round(owl_spline(F.r, msq) * 25) / 25, x: owl_spline(F.x, ms), y: owl_spline(F.y, ms) + bob, y0: owl_spline(F.y, ms) };
}
const owl_flyCache = new Map();
function owl_flySprite(f) {
const { owl_memo, owl_flyer } = owl_L;
return owl_memo(owl_flyCache, [f.tier, f.name, f.kq, f.roll, f.part || ''].join('|'), () => owl_flyer(f.tier, f.name, f.kq, f.roll, f.part));
}
const owl_warmed = new Set();
function owl_warm(W, H, G, t) {
const { owl_move, owl_flightAt, owl_flySprite, owl_birdPx } = owl_L;
const key = W + '|' + H;
if (owl_warmed.has(key)) return;
owl_warmed.add(key);
for (let ms = 350; ms < owl_LAND; ms += 50) owl_flySprite(owl_flightAt(ms));
for (let ms = owl_LAND; ms < owl_TIMES.enter; ms += 25) {
const mv = owl_move(t + ms, { in: ms });
if (mv && mv.q) owl_birdPx(W, H, G, mv.q);
if (mv && mv.wings) owl_flySprite({ tier: 2, name: mv.wings, kq: 1, roll: 0, part: 'wings' });
}
}
function owl_shadow(d, base, W, H, G, f, w) {
const { Math, mix, dith } = owl_L;
const fy = G.vy + 0.3 * 168 * f.k;
if (fy > 95) return;
const sx = f.x + G.vx + 0.42 * (fy - f.y0), rx = Math.max(2, w * 0.42), ry = Math.max(1, 6.5 * f.k + 0.6);
for (let y = Math.max(0, Math.floor(fy - ry)); y <= Math.min(95, Math.ceil(fy + ry)); y++) for (let x = Math.max(0, Math.floor(sx - rx)); x <= Math.min(W - 1, Math.ceil(sx - rx + 2 * rx)); x++) {
const ddx = (x + 0.5 - sx) / rx, core = Math.abs(ddx) < 0.22, ddy = (y + 0.5 - fy) / (ry * (core ? 1 : 0.55)), e = ddx * ddx + ddy * ddy;
if (e > 1 || y + 0.5 - G.vy < 0.24 * Math.abs(x + 0.5 - G.vx)) continue;
const i = y * W + x;
if (base.mask[i] || (e > 0.6 && !dith(x, y))) continue;
d[i] = mix(d[i], owl_P.VOID, 0.22 + 0.45 * base.beam[i]);
}
}
function owl_wake(d, base, W, H, G, ms) {
const { Math, mix, owl_h, owl_flightAt } = owl_L;
for (let j = 0; j < 16; j++) {
const lag = 110 + j * 58, m0 = ms - lag;
if (m0 < 350) break;
const p = owl_flightAt(m0), h1 = owl_h(j * 13 + 7), th = h1 * 6.283 + (lag / 160) * (h1 < 0.5 ? 1 : -1);
const r = (4 + lag / 30) * Math.max(0.3, p.k * 2.4);
const x = Math.round(G.vx + p.x + Math.cos(th) * r * 1.6), y = Math.round(p.y + Math.sin(th) * r * 0.6 + lag / 110);
if (x < 0 || x >= W || y < 0 || y >= 96) continue;
const i = y * W + x;
if (base.mask[i] || base.beam[i] < 0.15) continue;
d[i] = mix(d[i], '#fff6dc', Math.min(0.5, base.beam[i] * 0.7) * (1 - lag / 1100));
}
}
const owl_cache = { geo: new Map(), base: new Map(), bird: new Map() };
function owl_birdPx(W, H, G, q) {
const { owl_memo, owl_bird } = owl_L;
const key = [W, H, q.br, q.a, q.dx, q.dy, q.yw, q.dn, q.blink, q.pr].join('|') + (q.part || q.ws || q.puff || q.turn ? '|' + [q.part || '', q.ws || 0, q.puff || 0, q.turn || 0].join('|') : '');
return owl_memo(owl_cache.bird, key, () => {
const L = owl_bird(W, H, G, q), idx = [], col = [];
for (let i = 0; i < W * H; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx, col };
});
}
function scene_owl(W, H, t, st) {
const { Math, Layer, owl_memo, owl_geo, owl_beam, owl_hall, owl_desk, owl_pose, owl_move, owl_flySprite, owl_warm, owl_shadow, owl_wake, owl_birdPx, owl_burst, owl_stream, owl_motes, owl_glass } = owl_L;
const G = owl_memo(owl_cache.geo, W, () => owl_geo(W));
const base = owl_memo(owl_cache.base, W + '|' + H, () => {
const hall = owl_hall(W, H, G), desk = owl_desk(W, H, G), d = new Array(W * H), mask = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) { d[i] = desk.d[i] || hall.d[i]; mask[i] = desk.d[i] ? 1 : 0; }
const beam = new Float32Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) beam[y * W + x] = owl_beam(G, x, y);
return { d, mask, beam };
});
if (st && st.in >= 0 && st.in < 350) owl_warm(W, H, G, t - st.in);
const mv = st ? owl_move(t, st) : null, q = mv ? mv.q : owl_pose(t);
const out = Layer(W, H), d = out.d, N = W * H;
if (mv && mv.shake) { for (let i = 0; i < W; i++) d[i] = base.d[i]; for (let i = W; i < N; i++) d[i] = i < 96 * W ? base.d[i - W] : base.d[i]; }
else for (let i = 0; i < N; i++) d[i] = base.d[i];
owl_stream(d, base.mask, W, H, G, t);
owl_motes(d, base.mask, W, H, G, t, 0);
owl_glass(d, W, G, t);
if (!mv) {
const bird = owl_birdPx(W, H, G, q);
for (let k = 0; k < bird.idx.length; k++) d[bird.idx[k]] = bird.col[k];
} else {
if (mv.fly) {
const f = mv.fly, spr = owl_flySprite(f), X0 = G.ox + Math.round(f.x), Y0 = Math.round(f.y);
owl_shadow(d, base, W, H, G, f, spr.w);
owl_wake(d, base, W, H, G, st.in);
for (let j = 0; j < spr.xs.length; j++) {
const x = X0 + spr.xs[j], y = Y0 + spr.ys[j];
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const i = y * W + x, b = base.beam[i];
d[i] = b > spr.t2 ? spr.c2[j] : b > spr.t1 ? spr.c1[j] : spr.c0[j];
}
} else if (!mv.hidden) {
if (mv.wings) {
const spr = owl_flySprite({ tier: 2, name: mv.wings, kq: 1, roll: 0, part: 'wings' }), X0 = G.ox, Y0 = 53 - q.br + (mv.sh || 0);
for (let j = 0; j < spr.xs.length; j++) {
const x = X0 + spr.xs[j], y = Y0 + spr.ys[j];
if (x < 0 || y < 0 || x >= W || y >= 96) continue;
const i = y * W + x, b = base.beam[i];
d[i] = b > spr.t2 ? spr.c2[j] : b > spr.t1 ? spr.c1[j] : spr.c0[j];
}
}
const bird = owl_birdPx(W, H, G, q), sh = mv.sh || 0;
if (!sh) for (let k = 0; k < bird.idx.length; k++) d[bird.idx[k]] = bird.col[k];
else {
const cut = 90 + Math.min(0, sh);
for (let k = 0; k < bird.idx.length; k++) { const i = bird.idx[k]; if (i < 90 * W && i + sh * W >= 0) d[i + sh * W] = bird.col[k]; }
for (let k = 0; k < bird.idx.length; k++) { const i = bird.idx[k]; if (i >= cut * W) d[i] = bird.col[k]; }
}
}
const top = mv.fly ? N : 96 * W;
for (let i = 0; i < top; i++) if (base.mask[i]) d[i] = base.d[i];
if (mv.hidden || mv.fly) {
const sc = owl_birdPx(W, H, G, { br: 0, a: 0, dx: 0, dy: 0, yw: 0, dn: 0, blink: 0, pr: 0, part: 'scroll' });
for (let k = 0; k < sc.idx.length; k++) d[sc.idx[k]] = sc.col[k];
}
owl_glass(d, W, G, t);
if (mv.land != null) owl_burst(d, W, H, G, mv.land);
}
owl_motes(d, null, W, H, G, t, 1);
return out;
}
function owl_burst(d, W, H, G, ms) {
const { Math, mix, rnd, owl_beam } = owl_L;
const P = owl_P, ox = G.ox, rs = rnd(911), put = (x, y, c, k) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = k >= 1 ? c : mix(d[y * W + x], c, k); };
const s = ms / 1000;
if (ms < 1200) for (let i = 0; i < 5; i++) {
const x0 = ox + [-36, -24, 25, 37, 49][i], y0 = 95 - (i & 1), vx = [-24, -12, 16, 28, 38][i], vy0 = -(112 + i * 7), tau = 0.2, vt = 48 + i * 3;
const e = 1 - Math.exp(-s / tau), ph = s * 14 + i * 2.1;
const x = Math.round(x0 + vx * tau * 3 * e + Math.sin(ph) * 2.5 * Math.min(1, s * 3)), y = Math.round(y0 + vt * s + (vy0 - vt) * tau * e);
const turn = Math.cos(ph), lit = owl_beam(G, x, y) > 0.3 ? 1 : 0;
const cells = Math.abs(turn) < 0.35 ? [[0, 0, 2], [1, 0, 3], [2, 0, 2]] : turn > 0 ? [[0, 0, 5], [1, 0, 5], [2, 0, 4], [0, 1, 4], [1, 1, 4], [2, 1, 3]] : [[0, 0, 4], [1, 0, 5], [0, 1, 4], [1, 1, 4], [0, 2, 3], [1, 2, 2]];
for (const [cx, cy, c] of cells) put(x + cx, y + cy, P.PAPER[Math.min(6, c + lit)], 1);
}
if (ms > 900) return;
for (let i = 0; i < 34; i++) {
const side = i & 1 ? 1 : -1, fx = ox + side * (12 + rs() * 14), vx = side * (14 + rs() * 46), vy = -(18 + rs() * 34), g = 160;
const x = fx + vx * s, y = 96 + vy * s + 0.5 * g * s * s;
if (y > 99 && x > 0) continue;
if (ms < 600 || rs() < 0.5) put(x, y, P.SAND[5 + (i % 3)], 1);
}
if (ms < 420) for (let i = 0; i < 18; i++) {   // the dust cloud: pale, spreading, thinning
const side = i & 1 ? 1 : -1, r = 3 + ms / 40, x = ox + side * (14 + rs() * r * 1.6), y = 95 - rs() * r * 0.6;
put(x, y, P.SAND[7], 0.45 * (1 - ms / 420)); put(x + 1, y, P.SAND[6], 0.3 * (1 - ms / 420));
}
for (let i = 0; i < 26; i++) {                 // the shower from the vault
const x = ox + (rs() - 0.5) * 260, y0 = -rs() * 40, y = y0 + 0.5 * 220 * s * s + 30 * s;
if (y < 0 || y > 94) continue;
put(x, y, P.SAND[4 + (i % 3)], 0.7); if (rs() < 0.5) put(x, y - 1, P.SAND[4], 0.4);
}
}
function owl_stream(d, mask, W, H, G, t) {
const { Math, mix, owl_ss, owl_beam } = owl_L;
const x0 = Math.round(G.stream), dx = Math.abs(x0 + 0.5 - G.vx), foot = Math.round(G.vy + 0.255 * dx), P = owl_P;
if (x0 < 2 || x0 >= W - 2) return;
for (let y = 0; y < foot; y++) {
const k = y * W + x0, vis = owl_ss(-20, 50, y), lit = owl_beam(G, x0, y) > 0.2 ? 2 : 0;
const g = Math.floor(y * 1.7 - t / 26), on = ((g % 9) + 9) % 9;
if (!mask[k] && on !== 4 && on !== 7) d[k] = mix(d[k], P.SAND[(on < 3 ? 5 : 4) + lit], 0.3 + 0.55 * vis);
if (y > 14) {
const g2 = ((Math.floor(y * 2.3 - t / 19 + 5) % 11) + 11) % 11, side = g2 < 2 ? -1 : g2 > 8 ? 1 : 0;
const j = k + side;
if (side && !mask[j]) d[j] = mix(d[j], P.SAND[4 + lit], 0.35 * vis);
}
}
for (let j = 0; j < 3; j++) for (let i = -4 + j; i <= 4 - j; i++) { const k = (foot - j) * W + x0 + i; if (!mask[k]) d[k] = mix(d[k], P.SAND[j === 2 ? 5 : 4], 0.55); }
const pf = Math.floor(t / 160) % 5;
for (const [ddx, ddy] of [[-2, -3], [2, -3], [-3, -2], [1, -4], [3, -2]].slice(pf, pf + 2)) { const k = (foot + ddy) * W + x0 + ddx; if (!mask[k]) d[k] = mix(d[k], P.SAND[5], 0.3); }
}
function owl_motes(d, mask, W, H, G, t, front) {
const { Math, mix, owl_h, owl_beam } = owl_L;
const n = front ? 6 : 26;
for (let i = 0; i < n; i++) {
const seed = i * 7 + front * 101, b = G.beams[Math.floor(owl_h(seed) * G.beams.length)];
const per = 9000 + owl_h(seed + 1) * 7000, ph = (((t + owl_h(seed + 2) * per) % per) + per) % per / per;
const y = Math.round(20 + ph * 74), x = Math.round(b.x0 + G.BS * y + (owl_h(seed + 3) - 0.5) * b.w * 1.4 + Math.sin(t / 1300 + i) * 2);
if (x < 0 || x >= W || y < 0 || y >= 96) continue;
const k = y * W + x;
if (mask && mask[k]) continue;
const s = owl_beam(G, x, y);
if (s < 0.2) continue;
d[k] = mix(d[k], '#fff6dc', (ph > 0.1 && ph < 0.9 ? 0.6 : 0.3) * Math.min(1, s * 1.3));
}
}
function owl_glass(d, W, G, t) {
const { Math } = owl_L;
const hx = G.ox + 66;
for (let y = 87; y < 89; y++) if (((y + Math.floor(t / 90)) % 3) !== 0 && hx >= 0 && hx < W) d[y * W + hx] = owl_P.SAND[(y & 1) ? 7 : 6];
}
const owl_doorCache = new Map();
function owl_doorArt(W, H) {
const { Math, Layer, owl_h2, owl_seg } = owl_L;
const P = owl_P, S = P.ST, L = Layer(W, H), d = L.d, LW = Math.ceil(W / 2);
const R = Math.min(W * 0.36, H * 0.3), cx = LW, cy = Math.round(H * 0.43), thr = Math.round(H * 0.88);
const bh = Math.max(14, Math.round(H / 7)), bw = Math.max(22, Math.round(W / 4.5));
const cl = (R2, i) => R2[Math.max(0, Math.min(R2.length - 1, Math.round(i)))];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const left = x < LW, lx = left ? x : x - LW, lw = left ? LW : W - LW;   // position within its own leaf
const ex = Math.min(lx, lw - 1 - lx), ey = Math.min(y, H - 1 - y);
let v = 5.6 - (y / H) * 1.8 + (left ? 0.3 : -0.2), c;
if (y >= thr) {
c = cl(S, (y === thr ? 7 : y === thr + 1 ? 2 : 3.2) + (owl_h2(x * 3, y) < 0.06 ? -1 : 0));
if (y >= H - 3 - Math.round(1.5 + 1.5 * Math.sin(x * 0.11 + (left ? 0 : 2)))) c = P.SAND[y === H - 1 ? 3 : 4];
d[y * W + x] = c; continue;
}
const bord = 4;
if (ex < bord || y < bord) {
const e = Math.min(ex, y);
if (e === 0) c = S[1];
else if (y < bord && y <= ex) c = S[y === 1 ? 8 : 6];
else if (lx < bord) c = S[lx === 1 ? 7 : 5];
else c = S[lw - 1 - lx === 1 ? 2 : 3];
if ((left && lx >= lw - 3) || (!left && lx <= 2)) {
const k = left ? lw - 1 - lx : lx;
c = cl(P.BRASS, k === 0 ? 0 : k === 1 ? 3.4 - y / H : 2.2 - y / H);
if (k === 1 && y % Math.max(10, Math.round(H / 9)) === 5) c = P.BRASS[4];
}
d[y * W + x] = c; continue;
}
const fz = (y >= bord + 1 && y < bord + 7) ? y - bord - 1 : (y >= thr - 7 && y < thr - 1) ? y - (thr - 7) : -1;
if (fz >= 0) {
const sx = ((lx % 7) + 7) % 7;
let k = 5.4 - (y / H);
if (fz === 0) k = 2; else if (fz === 5) k = 7;
else if (sx === 0) k = 2.2; else if (sx === 1) k = 6.6; else if (fz === 4) k = sx === 4 ? 2.4 : 6.2;
else if (fz === 1 && sx >= 3 && sx <= 5) k += 0.8;
d[y * W + x] = cl(S, k); continue;
}
const row = Math.floor((y - bord - 7) / bh), by = ((y - bord - 7) % bh + bh) % bh, off = (row & 1) ? Math.round(bw / 2) : 0, bx = (lx + off) % bw, blk = Math.floor((lx + off) / bw);
if (by === 0) v -= 3; else if (by === 1) v += 1.4; else if (by === bh - 1) v -= 0.8; else if (bx === 0) v -= 2.6; else if (bx === 1) v += 1.1; else if (bx === bw - 1) v -= 0.6;
if (owl_h2(x * 7 + blk * 13, y * 3) < 0.07) v -= 0.8;
if (owl_h2(x * 3, y * 11 + row) < 0.04) v += 0.7;
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
if (r < R + 2) {
v = 5.8 - (dy / R) * 1.1 - (dx / R) * 0.4 + (owl_h2(x * 5, y * 5) < 0.06 ? -0.6 : 0);
const g = r / R;
if (r >= R) { d[y * W + x] = cl(S, dx + dy < 0 ? 8.5 : 1.5); continue; }      // the disc's edge, lit above left
if (r >= R - 1.2 && dx + dy > 0) v -= 1.2;
for (const gr of [1, 0.84, 0.69, 0.55]) {
const e = r - gr * R;
if (gr === 1) continue;
if (e > -0.6 && e < 0.6) v = 1.4;
else if (e >= 0.6 && e < 1.6 && dx + dy > -R * 0.2) v += 1.6;
else if (e <= -0.6 && e > -1.6 && dx + dy < R * 0.2) v -= 0.5;
if (e > -0.6 && e < 0.6 && dy > R * 0.35 * gr && owl_h2(x, y) < 0.7) { d[y * W + x] = P.SAND[3]; c = 1; }   // sand caught in the lower grooves
}
if (c) continue;
if (g < 0.55) {
const ey = cy - R * 0.06, er = Math.max(2.5, R * 0.14);
for (const s of [-1, 1]) {
const ex2 = cx + s * R * 0.22, de = Math.hypot(x + 0.5 - ex2, y + 0.5 - ey);
if (de < er) {
const k = (x + 0.5 - ex2 + y + 0.5 - ey) / er;
c = de > er - 1.1 ? '#0a0806' : cl(['#3a1c08', '#7a3e10', '#b8661c', '#e09a3a', '#f8cc78', '#fff0c8'], 3 - k * 1.4);
if (Math.abs(x + 0.5 - (ex2 - er * 0.35)) < 0.8 && Math.abs(y + 0.5 - (ey - er * 0.4)) < 0.8) c = '#fff6dc';
} else if (de < er + 1.2 && (x + 0.5 - ex2) + (y + 0.5 - ey) > 0) v += 1.4;
else if (de < er + 1.2) v -= 1.2;
const [db, kb] = owl_seg(x + 0.5, y + 0.5, cx + s * R * 0.04, ey - er * 1.35, cx + s * R * 0.44, ey - er * 2.4);
if (!c && db < 1.6) v = (db < 0.7 ? 8.4 : (y + 0.5 > ey - er * 1.35 - kb * er * 1.05 ? 2.4 : 7.4)) - kb * 0.8;   // a raised brow ridge
}
const bt = Math.abs(x + 0.5 - cx) < Math.max(1, R * 0.05 * (1 - (y + 0.5 - ey) / (R * 0.28))) && y + 0.5 > ey + er * 0.2 && y + 0.5 < ey + R * 0.28;
if (!c && bt) v = (x + 0.5 < cx) ? 8 : 2.6;
}
if (c) { d[y * W + x] = c; continue; }
}
const lit = Math.max(0, 1 - Math.hypot(x / W, y / H * 1.3) * 1.3);
c = cl(S, v + lit * 1.2);
d[y * W + x] = c;
}
for (let y = 4; y < thr; y++) for (const [x, k] of [[LW - 1, 0], [LW - 2, 1], [LW - 3, 2], [LW, 0], [LW + 1, 1], [LW + 2, 2]]) {
if (x < 0 || x >= W) continue;
d[y * W + x] = k === 0 ? P.BRASS[0] : cl(P.BRASS, k === 1 ? 3.4 - y / H : 2.2 - y / H);
if (k === 1 && y % Math.max(10, Math.round(H / 9)) === 5) d[y * W + x] = P.BRASS[4];
}
return { L, LW, thr };
}
function door_owl(W, H, p) {
const { Math, Layer, rnd, owl_memo, owl_doorArt } = owl_L;
p = Math.max(0, Math.min(1, p));
const out = Layer(W, H);
if (p >= 1) return out;
const A = owl_memo(owl_doorCache, W + '|' + H, () => owl_doorArt(W, H)), src = A.L.d, LW = A.LW, RW = W - LW, d = out.d, P = owl_P;
const g = p <= 0.16 ? 0 : 1 - Math.pow((1 - p) / 0.84, 2);
const bounce = p < 0.16 && p > 0.07 ? Math.round(2 * Math.sin(Math.PI * (0.16 - p) / 0.09)) : 0, jd = p < 0.1 && p >= 0.04 ? 1 : 0;
const offL = Math.round(g * LW) + bounce, offR = Math.round(g * RW) + bounce;
for (let y = 0; y < H; y++) {
const sy = Math.max(0, y - jd), row = y * W, srow = sy * W;
for (let x = 0; x < LW - offL; x++) d[row + x] = src[srow + x + offL];
for (let x = LW + offR; x < W; x++) d[row + x] = src[srow + x - offR];
}
const rs = rnd(377), put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = c; };
if (g > 0.01 && g < 0.97) for (const ex of [LW - offL - 1, LW + offR]) {
for (let y = 0; y < Math.min(H - 2, H * (0.35 + 0.6 * (1 - g))); y++) {
const ph = (y + Math.floor(p * 900)) % 7, sx = ex + (ex < LW ? -1 : 1) * (1 + (y > 8 ? (y & 1) : 0));
if (ph < 5) put(sx, y, P.SAND[ph < 2 ? 6 : 5]);
}
}
if (p < 0.16) {
const k = (0.16 - p) / 0.16, n = 14 + Math.round(H / 10);
for (let i = 0; i < n; i++) {
const y0 = rs() * A.thr, side = rs() < 0.5 ? -1 : 1, vx = side * (2 + rs() * W * 0.07);
const x = LW + vx * k, y = y0 + 10 * k * k + rs() * 2;
if (k < 0.85 || rs() < 0.5) put(x, y, rs() < 0.5 ? P.SAND[7] : P.SAND[6]);
}
for (let y = 0; y < A.thr * k; y++) if (((y + Math.floor(k * 40)) % 5) < 3) put(LW - 1 + (y & 1), y, P.SAND[5]);
}
return out;
}
function owl_kp(w, h, fn) { const { Layer } = owl_L; const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
const owl_kc = (R, i) => R[Math.max(0, Math.min(R.length - 1, Math.round(i)))];
const owl_AMB = ['#2a1606', '#5a300c', '#8e5214', '#c07a24', '#e0a23e', '#f4c468', '#fde4a4'];
function owl_kWall() {
const { Math, owl_h, owl_h2, owl_kp } = owl_L;
const S = owl_P.ST, N = 48;
return owl_kp(N, N, (x, y) => {
const row = Math.floor(y / 12), by = y % 12, bx = (x + (row & 1) * 12) % 24, blk = Math.floor((x + (row & 1) * 12) / 24) + row * 2;
if (by === 0) return owl_h2(x >> 1, y + blk) < 0.18 ? owl_P.SAND[2] : S[0];
if (bx === 0) return S[0];
let v = 2.2 + (owl_h(blk * 13 + 5) - 0.5) * 0.8;
if (by === 1) v += 0.7; else if (bx === 1) v += 0.4; else if (by === 11 || bx === 23) v -= 0.6;
if (owl_h2(x * 3, y * 7) < 0.06) v -= 0.7; else if (owl_h2(x * 5, y * 3) < 0.04) v += 0.6;
return owl_kc(S, v);
});
}
function owl_kTrim() {
const { Math, dith, owl_h, owl_kp } = owl_L;
const S = owl_P.ST, w = 42, h = 10;
return owl_kp(w, h, (x, y) => {
if (y === 9) return dith(x, y) ? S[0] : null;
if (y === 8) return S[0];
if (y === 0) return S[7];
if (y === 1) return S[5];
if (y === 7) return S[2];
const sx = x % 7, sy = y - 2;            // feather scallops carved along the band, sand in the hollows
if (sy === 0) return S[2];
if (sy === 4) return sx === 3 ? S[1] : S[5];
if (sx === 0) return S[2];
if (sx === 1) return S[6];
if (sy === 3 && sx >= 3 && sx <= 5 && owl_h(Math.floor(x / 7) * 7) < 0.4) return owl_P.SAND[3];
return S[sy === 1 ? 5 : 4];
});
}
function owl_kShelf() {
const { dith, owl_h, owl_h2, owl_kp } = owl_L;
const S = owl_P.ST, w = 32, h = 12;
return owl_kp(w, h, (x, y) => {
if (y === 11) return dith(x, y) ? S[0] : null;
if (y === 10) return S[0];
if (y === 0) return S[8];
if (y === 1) return owl_h(x * 11 + 3) < 0.12 ? owl_P.SAND[3] : S[6];
if (y === 2) return S[8];
if (y === 3) return S[6];
if (y === 6) return S[2];                // a groove run along the front
if (y === 7) return S[5];
if (y === 9) return S[1];
let v = 4.2 - (y - 4) * 0.15;
if (owl_h2(x * 3, y * 5) < 0.08) v -= 0.8;
if (x === 19 && y > 3 && y < 9) v = 2;     // a crack
return owl_kc(S, v);
});
}
function owl_kSlot(on) {
const { Math, mix, owl_h2, owl_kp } = owl_L;
const P = owl_P, S = P.ST, N = 28, b = 6;
return owl_kp(N, N, (x, y) => {
if (x === 0 || y === 0 || x === N - 1 || y === N - 1) return on ? '#3a2a12' : S[0];
const ix = x - b, iy = y - b, jx = N - 1 - b - x, jy = N - 1 - b - y;
if (ix > 0 && iy > 0 && jx > 0 && jy > 0) {
let c = owl_kc(P.HAZE, iy === 1 || ix === 1 ? 0 : 1.4);
if (on) { if (iy === 1) c = owl_AMB[4]; else if (ix === 1) c = owl_AMB[3]; else if (jx === 1 || jy === 1) c = owl_AMB[2]; else c = mix(c, '#c08a40', iy < 4 || ix < 4 ? 0.12 : 0.05); }
return c;
}
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), top = y < N / 2, lft = x < N / 2, e = Math.min(ex, ey);
let v = 4.4;
if (ey < ex) v = top ? 6 : 2.4; else v = lft ? 5.2 : 2.8;
if (e === 1) v += 1.4; else if (e === b) v -= 2.6;
if (owl_h2(x * 5, y * 3) < 0.06) v -= 0.8;
let c = owl_kc(S, v + (on ? 1.2 : 0));
if (on) c = mix(c, P.BEAM, 0.22);
if (on && e === b - 1) c = owl_kc(P.BRASS, ey < ex ? (top ? 4 : 2) : (lft ? 3 : 2));   // a gilt fillet round the picked one
return c;
});
}
function owl_kTag() {
const { Math, owl_kp } = owl_L;
const P = owl_P, w = 16, h = 12, pap = P.PAPER;
return owl_kp(w, h, (x, y) => {
if ((x === w - 1 && (y === 0 || y === h - 1))) return null;
const d = Math.hypot(x + 0.5 - 2.6, y + 0.5 - 6);
if (d < 2.5) return d > 1.8 ? P.WAXR[0] : (x + y < 7 ? P.WAXR[3] : P.WAXR[2]);
if (x < 6 && (y < 2 || y > h - 3)) return x < 1 ? null : pap[3];
if (y === 0) return pap[6];
if (y === h - 1) return pap[2];
if (x === w - 1) return pap[3];
if (y === 1) return pap[6];
return (x * 7 + y * 3) % 13 === 0 ? pap[4] : pap[5];
});
}
function owl_kCase() {
const { Math, mix, owl_kp } = owl_L;
const P = owl_P, S = P.ST, N = 48;
return owl_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey), top = y < N / 2, lft = x < N / 2;
if (e === 0) return S[0];
if (e <= 3) return owl_kc(S, (ey < ex ? (top ? 6.5 : 2.4) : (lft ? 5.5 : 3)) + (e === 1 ? 1 : 0));
if (e <= 6) {
if (ex <= 6 && ey <= 6 && ((ex === 5 && ey === 5))) return P.BRASS[4];
return owl_kc(P.BRASS, e === 4 ? (top || lft ? 3.4 : 2.2) : e === 6 ? 0.6 : (top || lft ? 2.6 : 1.6));
}
if (e === 7) return '#07090c';
const gl = ((x + y) % 23 === 0 || (x + y) % 23 === 2) && y < N * 0.6;
let c = owl_kc(P.HAZE, 1.6 + (y > N * 0.6 ? -0.6 : 0));
c = mix(c, '#0c2a2a', 0.35);
if (gl) c = mix(c, '#9ab4b4', 0.25);
return c;
});
}
function owl_kPanel() {
const { Math, owl_h2, owl_kp } = owl_L;
const P = owl_P, N = 48, LE = ['#120c0a', '#1a110e', '#231813', '#2e2019', '#3c2a20', '#4e3828'];
return owl_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), e = Math.min(ex, ey);
if (e === 0) return '#080506';
if (ex + ey <= 11 && ex <= 9 && ey <= 9) {
if (ex + ey === 11) return P.BRASS[0];
if ((ex === 3 && ey === 3)) return P.BRASS[4];
return owl_kc(P.BRASS, (y < N / 2 ? 3.2 : 2) + (ex + ey < 5 ? 0.6 : 0) - (x < N / 2 ? 0 : 0.6));
}
if (e === 1) return LE[y < N / 2 ? 5 : 3];
if (e === 2) return LE[4];
if (e === 6) return LE[0];
if (e === 7) return LE[4];
if (e === 9) return (ex === e ? y : x) % 3 === 0 ? P.GILT[1] : P.GILT[2];
return LE[owl_h2(x * 3, y * 7) < 0.1 ? 1 : owl_h2(x * 7, y * 3) < 0.05 ? 3 : 2];
});
}
function owl_kTab(on) {
const { owl_h2, owl_kp } = owl_L;
const P = owl_P, w = 24, h = 17, R = on ? P.PAPER.slice(1) : ['#130a0b', '#24120f', '#3a1c1a', '#4c2624', '#5e3430', '#6e4038'];
return owl_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return on ? P.PAPER[0] : '#0a0607';
const band = x === 3 || x === 4 || x === w - 5 || x === w - 4;
if (band) return on ? (x === 3 || x === w - 5 ? P.GILT[3] : P.GILT[1]) : (x === 3 || x === w - 5 ? R[4] : R[1]);
let i = y === 1 ? 4 : y === 2 ? 3.5 : y >= h - 3 ? 1 : 2.6;
if (!on && owl_h2(x * 3, y * 5) < 0.08) i -= 0.7;
return owl_kc(R, i);
});
}
function owl_kBtn() {
const { owl_kp } = owl_L;
const w = 24, h = 18, A = owl_AMB;
return owl_kp(w, h, (x, y) => {
if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;
if (x === 0 || y === 0 || x === w - 1 || y === h - 1) return '#1a0e04';
if ((x === 3 || x === w - 4) && (y === 3 || y === h - 7)) return A[6];
if ((x === 3 || x === w - 4) && (y === 4 || y === h - 6)) return A[1];
if (y >= h - 4) return y === h - 4 ? A[2] : A[1];   // the plaque's thickness
if (y === 1) return A[6];
if (x === 1) return A[5];
if (x === w - 2) return A[3];
return y < 6 ? A[5] : A[4];
});
}
const owl_kitCache = new Map();
function kit_owl() {
const { owl_memo, owl_kWall, owl_kTrim, owl_kShelf, owl_kSlot, owl_kTag, owl_kCase, owl_kPanel, owl_kTab, owl_kBtn } = owl_L;
return owl_memo(owl_kitCache, 'kit', () => ({
wall: { L: owl_kWall(), cut: 0 },
trim: { L: owl_kTrim(), cut: 0 },
shelf: { L: owl_kShelf(), cut: 0 },
slot: { L: owl_kSlot(0), cut: 8 },
slotOn: { L: owl_kSlot(1), cut: 8 },
tag: { L: owl_kTag(), cut: [3, 3, 3, 6] },
case: { L: owl_kCase(), cut: 14 },
panel: { L: owl_kPanel(), cut: 14 },
tab: { L: owl_kTab(0), cut: 6 },
tabOn: { L: owl_kTab(1), cut: 6 },
btn: { L: owl_kBtn(), cut: [6, 6, 7, 6] },
col: { text: '#e6dcc4', dim: '#aea28a', title: '#e8c46a', price: '#2a1c14', tab: '#dccfb2', tabOn: '#24180f', btn: '#2a1606', accent: '#f0c060' },
}));
}
const home_owl_L = { Math, Layer, GLYPH, owl_h, owl_ss };
const home_owl_C = (() => {
const P = owl_P, I = s => parseInt(s.slice(1), 16), R = a => a.map(I);
return {
VOID: I(P.VOID), HAZE: R(P.HAZE), BEAM: I(P.BEAM), DUST: I('#fff6dc'), WD: R(P.WD), BOOK: P.BOOK.map(R), GILT: R(P.GILT),
SAND: R(P.SAND), ST: R(P.ST), PAPER: R(P.PAPER), BRASS: R(P.BRASS), TILE: R(P.TILE), GEM: R(P.GEM), EYE: R(P.EYE), INK: I(P.INK),
};
})();
function home_owl_mix(a, b, t) {
if (t <= 0) return a;
if (t >= 1) return b;
const ar = a >> 16, ag = (a >> 8) & 255, ab = a & 255;
return (((ar + ((b >> 16) - ar) * t + 0.5) | 0) << 16) | (((ag + (((b >> 8) & 255) - ag) * t + 0.5) | 0) << 8) | ((ab + ((b & 255) - ab) * t + 0.5) | 0);
}
const home_owl_hex = (() => {
const m = new Map();
return c => {
let s = m.get(c);
if (s === void 0) { if (m.size > 60000) m.clear(); s = '#' + (0x1000000 | c).toString(16).slice(1); m.set(c, s); }
return s;
};
})();
function home_owl_geo(W, H, game) {
const { Math, owl_ss } = home_owl_L;
const Zs = Math.min(H / 270, (W / 2) / 150);
const vx = W / 2, vy = Math.round(H * 0.68);
const Xe = vx / Zs, Yt = vy / Zs, Yb = (H - vy) / Zs;
const FL = Math.max(0.26, Math.min(1.6, 0.9 * Yb / Xe));
const G = { W, H, game, Zs, vx, vy, Xe, Yt, Yb, FL, A: 576, C: 1.5, SH: 0.6, PL: 0.1, XP: 0.82, th: 0.05, rh: 0.15, BS: 0.36 };
const S = game ? [[1.2, -0.84, 0.06, 0.6]]
: [[0.4, -0.7, 0.05, 0.75], [0.95, -0.62, 0.04, 0.6], [1.75, -0.78, 0.06, 0.95], [3.2, -0.42, 0.06, 0.7], [5.5, -0.05, 0.07, 0.55],
[0.7, 0.55, 0.045, 0.8], [1.35, 0.8, 0.06, 0.9], [2.4, 0.88, 0.06, 0.75], [4.2, 0.66, 0.06, 0.6]];
G.beams = S.map(([u, x, w, k]) => { const D = G.A / (u + G.C); return { u, d: 0.45, x0: x * D, hw: w * D, k: k * (1 - 0.8 * owl_ss(2.5, 12, u)), end: u > 2.6 ? G.FL * D : 0 }; });
return G;
}
function home_owl_dune(u, side, G) {
const { Math } = home_owl_L;
const b = (c, w, h) => { const k = (u - c) / w; return h * Math.exp(-k * k); };
let h = 0.06 + 0.03 * Math.sin(u * 1.7 + side * 3) + 0.012 * Math.sin(u * 4.3 + side * 5);
if (G.game) h += b(side ? 2.8 : 1.6, 1.4, 0.16) + b(side ? 6 : 5, 2, 0.12);
else if (side) h += b(1.0, 1.0, 0.22) + b(3.8, 1.5, 0.3) + b(7.5, 2.5, 0.2);
else h += b(2.4, 1.5, 0.42) + b(6, 2.2, 0.22);
return Math.min(h, G.SH - G.th - 0.03);
}
function home_owl_hall(G) {
const { Math, owl_h, owl_ss } = home_owl_L;
const X = home_owl_C, mx = home_owl_mix, dune = home_owl_dune;
const { W, H, Zs, vx, vy, FL, A, C, SH, PL, XP, th, rh, BS, game } = G;
const N = W * H, col = new Int32Array(N), air = new Float32Array(N);
const WD = X.WD, SA = X.SAND, BOOK = X.BOOK, VOID = X.VOID, HZ = X.HAZE, beams = G.beams, nb = beams.length;
const RP = 0.6;   // the slope of the drifts (rise per run)
const slots = new Map();
const getSlots = (key) => {
let s = slots.get(key);
if (s) return s;
s = []; let f = 0.075, i = 0;
while (f < 1) {
const hh = owl_h(key * 131 + i * 7 + 3), w = 0.04 + 0.075 * owl_h(key * 37 + i * 11 + 5);
let type = 0;                                  // 0 book, 1 gap, 2 lying flat, 3 leaning
if (hh < 0.06) type = 1; else if (hh < 0.12) type = 2; else if (hh < 0.15) type = 3;
s.push({ f0: f, f1: Math.min(1, f + w), type, fam: Math.floor(owl_h(key * 7 + i * 19) * 7), hf: 0.6 + 0.36 * owl_h(key * 3 + i * 29 + 1), band: owl_h(key + i * 41) < 0.55, lab: owl_h(key * 5 + i * 43) < 0.35 });
f += w; i++;
}
slots.set(key, s);
return s;
};
const GAP = { type: 1, f0: 0, f1: 0.075 };
let lastKey = -1, lastSl = null;
const ladders = game ? [] : [[1, 0, 1.6, 0.3], [0, 0, 4.1, 0.32], [0, 1, 1.2, 0.3], [1, 1, 3.3, 0.3], [0, 2, 4.4, 0.3]];
const RIMW = [0, 1, 2, 3].map(l => mx(WD[5 + Math.min(l, 2)], 0x8a8472, 0.25 + 0.1 * l));
const UW = 0.075, PLINTH = 0.035, TOP = SH - th - 0.06, RAIL = TOP - 0.04;
const wall = (lv, side, n, u, Yw, pxu, pxY) => {
const Yg = FL - n * SH, hs = Yg - Yw;
const k = Math.floor(u), f = u - k;
for (let q = 0; q < ladders.length; q++) {
const L = ladders[q];
if (L[0] !== side || L[1] !== n || u < L[2] - 0.01 || u > L[2] + L[3] + 0.01 || hs > RAIL + 0.03) continue;
const rw = Math.max(0.022, pxu * 1.05), a = u - L[2], b = L[2] + L[3] - u;
if (a >= 0 && a < rw) return hs > RAIL ? X.BRASS[2 + Math.min(lv, 2)] : WD[3 + lv];
if (b >= 0 && b < rw) return hs > RAIL ? X.BRASS[1 + Math.min(lv, 2)] : WD[2 + lv];
if (a > 0 && b > 0 && hs < RAIL - 0.02) {
const r = (hs % 0.062) / 0.062, rt = Math.max(0.14, pxY * 1.05 / 0.062);
if (r < rt) return WD[2 + lv];
if (r < rt + pxY / 0.062 && side) return WD[0];   // its shadow on the books
}
}
if (hs > RAIL && hs < RAIL + Math.max(0.012, pxY * 1.05)) return X.BRASS[Math.min(4, lv + 1)];  // the ladders' brass rail
if (hs < PLINTH) return hs > PLINTH - pxY * 1.05 ? WD[2 + lv] : WD[1 + lv];
const fu = f < 0.5 ? f : f - 1;
if (n < 20 && hs > TOP - 0.09) {
const bw = UW / 2 + 0.06 * Math.max(0, Math.min(1, (hs - (TOP - 0.09)) / 0.1)), e = Math.abs(fu - UW / 2);
if (e < bw) return e > bw - pxu * 1.05 ? WD[0] : (fu < UW / 2 ? WD[2 + lv] : WD[1 + lv]);
}
if (hs > TOP) return hs < TOP + pxY * 1.05 ? WD[2 + lv] : hs > SH - th - pxY * 1.05 ? WD[0] : WD[1];   // the cornice
if (f < UW) {
if (f < pxu * 1.05) return WD[0];
if (f > UW - pxu * 1.05) return WD[2 + lv];
return Math.abs(f - UW / 2) < pxu * 0.6 && UW / pxu > 5 ? WD[0 + lv] : WD[1 + lv];
}
const hh = hs - PLINTH, j = Math.floor(hh / PL), g = hh / PL - j;
const pxg = pxY / PL, bd = 0.13;
const key = ((side * 16 + Math.min(n, 15)) * 4096 + Math.min(k, 4000)) * 8 + Math.min(j, 7);
if (g < bd) {
if (Yw > 0 && g > bd - pxg * 1.05) return WD[3 + lv];
if (Yw < 0 && g < pxg * 1.05) return WD[0];
return WD[1 + lv];
}
const sh = owl_h(key * 5 + 2);
if (sh < (n === 0 ? 0.26 : 0.12)) {
const hgt = 0.15 + 0.35 * owl_h(key * 7 + 9), ff = (f - UW) / (1 - UW), m = 2 * ff - 1 - (owl_h(key) - 0.5) * 0.8, mound = hgt * Math.max(0, 1 - m * m);
if (g - bd < mound) return g - bd > mound - pxg * 1.05 ? SA[3 + lv] : SA[1 + lv + (m < 0 ? 1 : 0)];
}
const sl = key === lastKey ? lastSl : getSlots(key);
lastKey = key; lastSl = sl;
let b = sl[sl.length - 1];
for (let q = 0; q < sl.length; q++) if (f < sl[q].f1) { b = sl[q]; break; }
if (f < 0.075) b = GAP;
const gb = bd + b.hf * (1 - bd), gy = (g - bd) / (gb - bd), wpx = (b.f1 - b.f0) / pxu, hpx = (gb - bd) / pxg;
if (b.type === 1 || (g > gb && b.type !== 2)) return g < bd + pxg * 1.2 ? WD[1] : WD[0];
const bl = Math.min(lv, 2);
if (b.type === 2) {
const t = 0.16, m = Math.floor((g - bd) / t);
if (m > 2) return WD[0];
const R = BOOK[(b.fam + m * 3) % 7], gg = (g - bd) - m * t;
if (gg > t - pxg) return R[Math.min(3, 1 + bl)];
if (gg < pxg) return R[0];
return R[bl];
}
if (b.type === 3) {
const ff = (f - b.f0) / (b.f1 - b.f0), edge = ff - (1 - gy) * 0.55;
if (edge < 0 || edge > 0.55) return WD[0];
return BOOK[b.fam][edge < 0.12 ? Math.min(3, 1 + bl) : bl];
}
const R = BOOK[b.fam];
let i = Math.max(1, bl);
if (f - b.f0 < pxu * 0.9 && wpx > 2.2) i = 0;                       // gap between books
else if (b.f1 - f < pxu * 0.9 && wpx > 3.2) i = Math.min(3, i + 1);  // the rounded spine catches light
if (gb - g < pxg * 0.95 && hpx > 4) i = Math.min(3, i + 1);          // head of the spine
if (hpx > 7 && b.band && (Math.abs(gy - 0.14) < 0.5 * pxg / (gb - bd) + 0.01 || Math.abs(gy - 0.86) < 0.5 * pxg / (gb - bd) + 0.01)) return X.GILT[Math.min(3, bl + 1)];
if (hpx > 10 && wpx > 3.5 && b.lab && gy > 0.45 && gy < 0.66 && f - b.f0 > pxu && b.f1 - f > pxu) return R[Math.min(3, i + 1)];
return R[i];
};
const front = (lv, side, nf, uf, Yf, Yg, pY, pU) => {
if (Yf >= Yg) {
const e = (Yf - Yg) / th, n = th / pY;
if (Yf > Yg + th - pY * 1.05) return WD[0];
if (Yf < Yg + pY * 1.05) return RIMW[lv];
if (n > 7) {
const per = 0.09, fs = ((uf / per) % 1 + 1) % 1, ey = (e - 0.25) / 0.6;
if (ey > 0 && ey < 1) {
const arc = Math.abs(fs - 0.5) * 2, cut = 1 - arc * arc * 0.8;
if (Math.abs(ey - cut) < pY / th * 1.6) return WD[0];
return ey > cut ? WD[1 + lv] : WD[3 + lv];
}
}
return WD[2 + lv];
}
const hr = Math.max(0.022, pY * 2.1);
if (Yf < Yg - rh + hr) return Yf < Yg - rh + pY * 1.05 ? RIMW[lv] : Yf > Yg - rh + hr - pY * 1.05 ? WD[0] : WD[3 + lv];   // the handrail
if (Yf > Yg - Math.max(0.014, pY * 1.05)) return WD[2 + lv];                                                                   // the bottom rail
const per = 0.11, fb = ((uf / per) % 1 + 1) % 1, hb = (Yf - (Yg - rh)) / rh;
const sand = Math.max(0, 0.28 * Math.sin(uf * 0.9 + nf * 2.3 + side) - 0.06);
if (hb > 1 - sand) return hb < 1 - sand + pY / rh * 1.05 ? SA[3 + lv] : SA[1 + lv];
const prof = hb < 0.1 ? 0.7 : hb < 0.28 ? 0.5 : hb < 0.88 ? 0.65 + 0.35 * Math.sin((hb - 0.28) / 0.6 * Math.PI) : 0.75;
const bw = Math.max(0.46 * prof, pU * 1.05 / per), e = fb - 0.5;
if (Math.abs(e) < bw / 2) return e < -bw / 6 ? WD[4 + lv] : e > bw / 4 ? WD[1] : WD[2 + lv];
return -1;
};
const sst = (a, b, v) => { let k = (v - a) / (b - a); k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); };
const TS = 100, T0 = 3, TN = 6700, T1 = new Float32Array(TN), T2 = new Float32Array(TN), DN0 = new Float32Array(TN), DN1 = new Float32Array(TN);
for (let i = 0; i < TN; i++) {
const v = i / TS - T0, q = ((v / 4.6) % 1 + 1) % 1;
const prof = q < 0.7 ? Math.pow(Math.sin(q / 0.7 * Math.PI / 2), 2) : Math.pow(Math.cos((q - 0.7) / 0.3 * Math.PI / 2), 2);
T1[i] = (game ? 0.035 : 0.05) * prof * (0.6 + 0.4 * Math.sin(v * 0.23 + 1));
T2[i] = 0.014 * (0.5 + 0.5 * Math.sin(v * 1.7 + 1));
DN0[i] = dune(v, 0, G); DN1[i] = dune(v, 1, G);
}
const tab = (T, v) => { let a = (v + T0) * TS; if (a < 0) a = 0; else if (a > TN - 2) a = TN - 2; const i = a | 0; return T[i] + (T[i + 1] - T[i]) * (a - i); };
const sandH = (Xa, u, side) => {
const Xs = side ? Xa : -Xa, hf = tab(T1, u + 1.5 * Xs) + tab(T2, u - 1.1 * Xs), hd = tab(side ? DN1 : DN0, u) - RP * (1 - Xa);
const d = hf - hd;
return 0.5 * (hf + hd + Math.sqrt(d * d + 0.0009));
};
const LK = [-0.62, 0.6, -0.5], LKn = Math.hypot(LK[0], LK[1], LK[2]);
const sandS = new Float32Array(N);
for (let x = 0; x < W; x++) {
const sx = (x + 0.5 - vx) / Zs, dx = Math.max(0.6, Math.abs(sx)), side = sx < 0 ? 0 : 1, kz = dx * Zs;
let s = Math.max(1e-4, FL * kz / (H - vy + 2) * 0.9), ymin = H, ds = s * 0.05;
const yAt = (s) => vy + (FL - sandH(s, A * s / dx - C, side)) / s * kz - 0.5;
let yp = yAt(s);
while (s < 1 && ymin > 0) {
let sn = Math.min(1, s + ds), yn = yAt(sn);
for (let k = 0; k < 6 && Math.abs(yn - yp) > 0.8 && sn - s > 1e-5; k++) { ds *= 0.5; sn = Math.min(1, s + ds); yn = yAt(sn); }
if (Math.abs(yn - yp) < 0.3) ds *= 1.5;
s = sn; yp = yn;
const yt = Math.max(0, Math.ceil(yn));
for (let y = yt; y < ymin; y++) sandS[y * W + x] = s;
if (yt < ymin) ymin = yt;
if (A * s / dx - C > 45) { for (let y = Math.max(0, Math.ceil(vy + FL / s * kz - 0.5)); y < ymin; y++) sandS[y * W + x] = s; break; }
}
}
const bx0 = beams.map(b => b.x0), bend = beams.map(b => b.end), bih = beams.map(b => 1 / b.hw), bu = beams.map(b => b.u), bd = beams.map(b => b.d), bk = beams.map(b => b.k);
const nTop = 40, dimAll = game ? 0.22 : 0, upEnd = -1.35 * Math.pow(Math.max(1, G.Yt / G.Xe / 0.95), 0.6), uA = new Float32Array(N), kA = new Uint8Array(N);
const VOIDc = game ? mx(mx(VOID, VOID, dimAll), HZ[1], 0.22) : VOID;
const pix = (x, y, sy, topDk, vfall) => {
const sx = (x + 0.5 - vx) / Zs, ax = Math.abs(sx), dx = Math.max(0.6, ax), side = sx < 0 ? 0 : 1;
const Yw = sy / dx, pxY = 1 / (dx * Zs), pxU = A / (dx * dx * Zs), dth = (x + y) & 1 ? 0.03 : -0.03;
let kd = 1, u = A / dx - C, Yh = Yw, s = 1, Yg = 0, nf = 0;
const Yf = Yw * XP, nn = Math.round((FL - Yf) / SH), i0 = y * W + x;
if ((Yf < upEnd * 1.07 || topDk > 0.47 || u > 44) && !sandS[i0]) { kd = 0; Yh = Yf < upEnd * 1.07 || topDk > 0.47 ? -9 : Yw; u = 99; }
else if (nn >= 1 && nn < nTop && Yf >= FL - nn * SH - rh && Yf < FL - nn * SH + th) { kd = 3; nf = nn; Yg = FL - nn * SH; u = A * XP / dx - C; Yh = Yf; s = XP; }
else {
const nu = Math.floor((FL + th - Yw) / SH), cu = FL - nu * SH + th, nd = Math.ceil((FL - Yw) / SH), Yd = FL - nd * SH;
if (nu >= 1 && cu < 0 && Yw <= cu && Yw >= cu / XP) { kd = 4; s = cu / Yw; u = A * s / dx - C; Yh = cu; Yg = cu; nf = nu; }
else if (nd >= 1 && Yd > 0 && Yw >= Yd && Yw <= Yd / XP) { kd = 5; s = Yd / Yw; u = A * s / dx - C; Yh = Yd; nf = nd; }
else if (sandS[y * W + x] > 0) { kd = 2; s = sandS[y * W + x]; u = A * s / dx - C; Yh = Yw * s; }
else if (Yw > FL) { kd = 2; s = FL / Yw; u = A * s / dx - C; Yh = FL; }
}
uA[i0] = u; kA[i0] = kd;
if (kd === 0 && Yh < -8) { col[i0] = VOIDc; air[i0] = 0; return; }
const hz = sst(2.2, 16, u), deep = Math.min(0.97, sst(3.6, game ? 20 : 26, u) * 1.06), up = Math.min(0.96, sst(0.05, upEnd, Yh) * 0.9 + topDk);
let ai = 0, pa = 0;
for (let q = 0; q < nb; q++) {
const e = Math.abs(sx - bx0[q] - BS * sy) * bih[q];
if (e >= 1) continue;
let v = bk[q] * (e < 0.55 ? 1 : (1 - e) / 0.45);
const du = u - bu[q], d = bd[q];
if (bend[q]) { v *= 1 - sst(0.3, 0.95, sy / bend[q]); if (v <= 0) continue; }
if (du > d) { if (v > ai) ai = v; }
else if (du > -d) { const p = v * Math.min(1, 1.6 * (1 - Math.abs(du) / d)); if (p > pa) pa = p; if (v * (du > 0 ? 0.8 : 0.4) > ai) ai = v * (du > 0 ? 0.8 : 0.4); }
}
ai *= vfall; pa *= vfall;
air[i0] = ai * (1 - up);
let c;
if (kd === 0 || deep > 0.95 || up > 0.94) c = VOID;
else {
const faces = kd === 4 ? 0 : kd === 2 || kd === 5 ? 1 : side ? 1 : kd === 3 ? 0.4 : 0.15;
const pl = pa * faces, lv = Math.min(3, (game ? 0 : side) + (pl > 0.6 ? 2 : pl > 0.25 ? 1 : 0));
if (kd === 1) c = u > 60 ? WD[1] : mx(wall(lv, side, Math.max(0, Math.floor((FL - Yw) / SH)), u, Yw, pxU, pxY), HZ[1], 0.16);
else if (kd === 3) {
const fc = u > 60 ? WD[1] : front(lv, side, nf, u, Yf, Yg, pxY * XP, pxU * XP);
if (fc >= 0) c = fc;
else {
kd = 1; u = A / dx - C; Yh = Yw;
c = mx(mx(wall(lv, side, Math.max(0, Math.floor((FL - Yw) / SH)), u, Yw, pxU, pxY), HZ[1], 0.16), VOID, 0.5);
}
} else if (kd === 4) {
const jo = ((u / 0.3) % 1 + 1) % 1;
c = jo < Math.max(0.16, pxU * s * 1.05 / 0.3) ? WD[2] : (Yw > Yg - pxY * 1.05 ? WD[0] : WD[1]);
} else if (kd === 5) {
const sd = (1 - s) / (1 - XP);
c = sd < 0.5 + 0.3 * Math.sin(u * 2.1 + nf) ? SA[2 + side] : (((u / 0.06) | 0) & 1 ? WD[2 + side] : WD[1 + side]);
} else {
const e1 = Math.min(0.012, s * 0.3), e2 = 0.03;
const hx1 = sandH(Math.min(1, s + e1), u, side), hx0 = sandH(s - e1, u, side), hz1 = sandH(s, u + e2, side), hz0 = sandH(s, u - e2, side);
const gX = (hx1 - hx0) / (2 * e1) * (side ? 1 : -1), gz = (hz1 - hz0) / (2 * e2 * 0.25);
const nl = Math.sqrt(gX * gX + 1 + gz * gz), lam = (-gX * LK[0] + LK[1] - gz * LK[2]) / (nl * LKn);
const Xs = side ? s : -s, h0 = (hx1 + hx0) * 0.5, slope = nl - 1;
const rp = slope > 0.1 && Math.sin(u * 0.8 + Xs * 3.1) > -0.3 ? Math.sin(h0 * 190 + u * 1.7 + Xs * 2.3) : 0;
let k = 0.55 + 3.3 * Math.max(0, lam) + (rp > 0.85 ? 0.5 : 0);
const gr = owl_h(i0 * 7 + 3);
if (gr < 0.025) k -= 0.8; else if (gr > 0.985) k += 0.8;
const ua = y > 0 ? uA[i0 - W] : 99, ka = y > 0 ? kA[i0 - W] : 0;
if (ka !== 2 || ua - u > 0.6) k += 0.9;
c = SA[Math.max(1, Math.min(7, Math.round(k + pl * 1.8)))];
}
const ne = Math.max(u < 1 ? (1 - u) * 0.45 : 0, sst(0.84, 1.02, ax / G.Xe) * 0.3);
if (ne > 0) c = mx(c, VOID, ne);                                               // the nearest bays, in shadow
if (hz > 0) c = mx(c, HZ[2], hz * 0.75);
const gl = Math.max(0, 1 - Math.sqrt(sx * sx * 0.64 + (sy + 40) * (sy + 40) * 1.44) / 90);
if (gl > 0) c = mx(c, HZ[5], 0.14 * gl * gl);
if (deep > 0) c = mx(c, VOID, deep + dth);
if (pa > 0 && kd === 2) c = mx(c, X.BEAM, pa * 0.1);
if (game) c = mx(c, HZ[1], 0.32);                                              // further in: flatter, dimmer
}
if (ai > 0.1) c = mx(c, X.BEAM, ai * 0.2);
if (up > 0.02) c = mx(c, VOID, up + dth);
if (game) c = mx(mx(c, VOID, dimAll), HZ[1], 0.22);
col[i0] = c;
};
const rowSy = y => (y + 0.5 - vy) / Zs, rowTop = y => (1 - sst(-6, H * 0.4, y)) * 0.5, rowFall = sy => 0.3 + 0.7 * sst(-G.Yt, -G.Yt * 0.3, sy);
for (let k = 1; k < 2400; k++) { const y = (k * 7919) % H, x = (k * 104723) % W, sy = rowSy(y); pix(x, y, sy, rowTop(y), rowFall(sy)); }
for (let y = 0; y < H; y++) {
const sy = rowSy(y), topDk = rowTop(y), vfall = rowFall(sy);
for (let x = 0; x < W; x++) pix(x, y, sy, topDk, vfall);
}
return { col, air, u: uA, kind: kA };
}
function home_owl_sandTop(G, B, x) {
const { W, H } = G;
for (let y = 0; y < H; y++) if (B.kind[y * W + x] === 2 && B.u[y * W + x] < 40) return y;
return H;
}
function home_owl_threads(G) {
const { Math } = home_owl_L;
if (G.game) return [Math.round(G.W * 0.075)];
const sy = (G.H * 0.36 - G.vy) / G.Zs;
return [2, 6].map(q => Math.round(G.vx + (G.beams[q].x0 + G.BS * sy) * G.Zs)).filter(x => x > 2 && x < G.W - 3);
}
function home_owl_deskD(G) { return G.A / (13 + G.C) * G.Zs; }
function home_owl_near(G, B) {
const { Math, GLYPH, owl_h } = home_owl_L;
const X = home_owl_C, mx = home_owl_mix, { W, H, Zs, vx, vy, FL, A, C, SH, th, game } = G, col = B.col, SA = X.SAND, WD = X.WD;
const put = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) col[y * W + x] = c; };
const dark = (x, y, k) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) col[y * W + x] = mx(col[y * W + x], X.VOID, k); };
if (!game) {
const D = home_owl_deskD(G), cy = vy + (FL - 0.55) * D;
for (let y = Math.max(0, Math.floor(cy - 2 * D)); y < Math.min(H, cy + 1.4 * D); y++) for (let x = Math.max(0, Math.floor(vx - 2.4 * D)); x < Math.min(W, vx + 2.4 * D); x++) {
const i = y * W + x; if (B.u[i] < 12) continue;
const r = Math.hypot((x + 0.5 - vx) / (2.3 * D), (y + 0.5 - cy) / (1.7 * D));
if (r < 1) col[i] = mx(col[i], X.HAZE[4], 0.42 * (1 - r) * (1 - r));
}
const t0 = Math.round(vy + (FL - 0.26) * D), b0 = Math.round(vy + FL * D), x0 = Math.round(vx - 0.55 * D), x1 = Math.round(vx + 0.55 * D);
const ST = X.ST, fog = c => mx(c, X.HAZE[1], 0.35);
for (let y = t0; y <= b0; y++) for (let x = x0; x <= x1; x++) {
if (x < 0 || x >= W || y < 0 || y >= H) continue;
const k = y - t0;
let c = k === 0 ? ST[6] : k === 1 ? ST[3] : (k === 3 && b0 - t0 > 5) ? ST[1] : ST[2];
if (x === x0) c = ST[1];
const sd = (x - x0) / (x1 - x0), drift = Math.round((b0 - t0) * (1.1 - sd * 2.4));
if (b0 - y < drift) c = X.SAND[b0 - y === drift - 1 ? 3 : 2];
col[y * W + x] = fog(c);
}
const hx = Math.round(vx + 0.33 * D), bx = Math.round(vx + 0.14 * D);
[[0, -1], [-1, -2], [1, -2], [0, -3], [-1, -4], [0, -4], [1, -4]].forEach(([i, j]) => put(hx + i, t0 + j, fog(j === -3 ? X.SAND[3] : ST[3])));
for (let j = 1; j <= 2; j++) for (let i = -2; i <= 2; i++) put(bx + i, t0 - j, fog(j === 2 ? X.BOOK[0][1] : X.BOOK[3][1]));
}
const pr = (side, Xa, Yd, u) => { const D = A / (u + C) * Zs; return [vx + (side ? 1 : -1) * Xa * D, vy + Yd * D, D]; };
const behind = (x, y, u) => { x = Math.round(x); y = Math.round(y); return x < 0 || y < 0 || x >= W || y >= H || B.u[y * W + x] > u - 0.05; };
if (game) {
for (let x = 0; x < W; x++) {
const e = Math.abs(x + 0.5 - W / 2) / (W / 2), hgt = H * (0.035 + 0.1 * Math.pow(e, 2.2)) + 2.2 * Math.sin(x * 0.045 + 1) + 1.4 * Math.sin(x * 0.13);
const top = Math.round(H - hgt), lt = x < W / 2 ? 1 : 0;
for (let y = Math.max(0, top); y < H; y++) {
const dd = y - top, v = dd === 0 ? 3 + lt : dd === 1 ? 2 + lt : 1.6 + ((Math.floor(x * 0.35 + dd * 0.9) % 9) === 0 ? 0.6 : 0);
col[y * W + x] = mx(SA[Math.max(1, Math.round(v + ((x + y) & 1 ? 0.12 : -0.12)))], X.VOID, Math.min(0.75, 0.45 + dd * 0.02));
}
}
}
if (!game) {
for (const [side, u0] of [[0, 1.15], [1, 0.9]]) {
const top = FL - SH + th + 0.06, rails = [u0, u0 + 0.34], lit = side;
const P = rails.map(u => [pr(side, 0.985, top, u), pr(side, 0.8, FL - 0.02, u)]);
const wpx = Math.max(2, Math.round(P[0][0][2] / 110));
for (let k = 1; k < 9; k++) {
const t = k / 9.4, a = P[0][0], b = P[0][1], c = P[1][0], d = P[1][1];
const x0 = a[0] + (b[0] - a[0]) * t, y0 = a[1] + (b[1] - a[1]) * t, x1 = c[0] + (d[0] - c[0]) * t, y1 = c[1] + (d[1] - c[1]) * t;
const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), uu = rails[0] + 0.17;
if (!behind(x0, y0, rails[0]) || !behind(x1, y1, rails[1])) continue;
for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (behind(x, y, uu)) { put(x, y, WD[5 + lit]); put(x, y + 1, WD[1]); } }
}
rails.forEach((u, r) => {
const [a, b] = P[r], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
for (let i = 0; i <= n; i++) {
const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n;
if (!behind(x, y, u)) continue;
for (let w = 0; w < wpx; w++) put(x + w * (side ? 1 : -1), y, w === 0 ? (r === 0 ? WD[6 + lit] : WD[5 + lit]) : w === wpx - 1 ? WD[2] : WD[4 + lit]);
}
put(a[0], a[1] - 1, X.BRASS[2 + lit]); put(a[0] + (side ? 1 : -1), a[1] - 2, X.BRASS[3]);
});
}
}
for (let y = H - Math.round(10 * Zs); y < H; y++) for (let x = 0; x < W; x++) dark(x, y, 0.05 * (y - (H - Math.round(10 * Zs))));
if (!game) {
const PA = X.PAPER, sc = Math.max(1.2, Math.min(2.2, Zs * 1.7)), lit = (x, y) => B.air[Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))] > 0.2 ? 1 : 0;
const mound = (cx, by, w) => { for (let i = -w; i <= w; i++) { const hgt = Math.round(1.6 * (1 - (i / w) * (i / w))); for (let j = 0; j <= hgt; j++) put(cx + i, by - j + 1, SA[j === hgt ? 4 : 3]); } };
{
const w = Math.round(7 * sc), cx = Math.round(W * 0.065), by = H - Math.round(6 * sc), R = X.BOOK[0], L = lit(cx, by);
for (let i = -w - 1; i <= w + 1; i++) { put(cx + i, by, R[2]); put(cx + i, by + 1, R[1]); }
for (let i = -w; i <= w; i++) {
const a = Math.abs(i) / w, ph = Math.round(1 + 2.6 * Math.sin(Math.PI * Math.min(1, a * 1.15)) * (i < 0 ? 1 : 0.85));
for (let j = 1; j <= ph; j++) {
let c = j === ph ? PA[5 + L] : i === 0 ? PA[1] : i < 0 ? PA[4 + L] : PA[3 + L];
if (j < ph && j > 1 && Math.abs(i) > 1 && Math.abs(i) < w - 1 && (i + j * 3) % 4 !== 0) c = mx(c, X.INK, 0.25);
put(cx + i, by - j, c);
}
}
mound(cx - w - 2, by + 2, 4); mound(cx + w + 3, by + 2, 5);
const ts = sc > 1.3 ? 9 : 7, tx = cx + w + Math.round(6 * sc), ty = H - Math.round(5 * sc) - ts + Math.round(ts * 0.2), g = GLYPH.A, TL = lit(tx, ty);
for (let j = 0; j < ts; j++) for (let i = 0; i < ts; i++) {
let c = j === 0 ? X.TILE[0] : i === ts - 1 || j === ts - 1 ? X.TILE[2] : i === 0 ? X.TILE[0] : mx(X.TILE[0], X.TILE[1], TL ? 0.15 : 0.4);
put(tx + i, ty + j, c);
}
const gx = tx + Math.floor((ts - 3) / 2), gy = ty + Math.floor((ts - 5) / 2);
g.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') put(gx + i, gy + j, X.INK); }));
for (let i = -2; i <= ts + 1; i++) { const sh = Math.round(ts * 0.8 + 0.8 * Math.sin(i * 1.3) + (i < 0 || i >= ts ? -1 : 0)); for (let j = sh; j < ts + 3; j++) put(tx + i, ty + j, SA[j === sh ? 4 : 3]); }
}
{
const hw = 4 * sc, hh = 9 * sc, cx = Math.round(W * 0.925), cy = H - Math.round(8 * sc), th0 = 0.38, R = X.BOOK[5];
const cs = Math.cos(th0), sn = Math.sin(th0), L = lit(cx, cy);
for (let y = Math.floor(cy - hh - 4); y <= cy + hh + 2; y++) for (let x = Math.floor(cx - hh - 4); x <= cx + hh + 4; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, lx = dx * cs + dy * sn, ly = -dx * sn + dy * cs;
if (Math.abs(lx) > hw || Math.abs(ly) > hh) continue;
let c = R[1 + L];
if (ly < -hh + 1.2) c = R[2 + L];                                          // the head, catching the light
else if (lx < -hw + 1.1) c = R[2 + L];                                     // the rounded spine
else if (lx > hw - 1.1) c = PA[2 + L];                                     // the page edges
else if (Math.abs(Math.abs(ly) - hh * 0.55) < 0.7) c = X.GILT[1 + L];       // gilt bands
else if (Math.abs(ly + hh * 0.15) < 1.6 && Math.abs(lx) < hw * 0.5) c = R[2 + L];   // a label
put(x, y, c);
}
for (let i = -Math.round(10 * sc); i <= Math.round(9 * sc); i++) {
const top = Math.round(cy + 2 * sc - 2.6 * sc * Math.max(0, 1 - Math.abs(i + 1) / (9 * sc)) - 0.5 * Math.sin(i * 0.9));
for (let y = top; y < H; y++) put(cx + i, y, SA[y === top ? 4 : y === top + 1 ? 3 : 2]);
}
}
}
}
function home_owl_streams(G, B) {
const { Math } = home_owl_L;
const { W, H, game, FL, SH, th, XP, vx, vy, Zs, A, C } = G;
const land = x => Math.max(8, home_owl_sandTop(G, B, Math.max(0, Math.min(W - 1, x))) + 1);
if (game) return home_owl_threads(G).map(x => ({ x, y0: 0, y1: land(x), k: 0.6 }));
const out = home_owl_threads(G).map(x => ({ x, y0: 0, y1: land(x), k: 1 }));
const u = 2.2, D = A / (u + C) * Zs, x = Math.round(vx - XP * D), y0 = Math.round(vy + (FL - SH + th) * D) + 1;
if (x > 1 && x < W / 2) out.push({ x, y0, y1: land(x), k: 0.8, spill: 1 });
return out;
}
function home_owl_fx(G, B) {
const { Math, Layer, owl_h, owl_ss } = home_owl_L;
const X = home_owl_C, mx = home_owl_mix, hex = home_owl_hex;
const { W, H, Zs, vx, vy, game } = G, col = B.col, air = B.air;
const streams = home_owl_streams(G, B);
const dD = home_owl_deskD(G), atDesk = [0.5, (vy + (G.FL - 0.6) * dD) / H];
const eyes = game ? [atDesk, [0.07, 0.08]] : [[0.91, 0.07], atDesk, [0.075, 0.12]];
const per = game ? 41000 : 27000;
return (t) => {
const L = Layer(W, H), d = L.d;
const tint = (x, y, c, k) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) { const i = y * W + x; d[i] = hex(mx(col[i], c, k)); } };
const nm = game ? 8 : Math.round(26 + W * 0.05);
for (let i = 0; i < nm; i++) {
const b = G.beams[Math.floor(owl_h(i * 7 + 1) * G.beams.length)];
const pr = (game ? 24000 : 15000) + owl_h(i * 7 + 2) * 9000, ph = (((t + owl_h(i * 7 + 3) * pr) % pr) + pr) % pr / pr;
const sy = -G.Yt + ph * (G.Yt + G.Yb), sx = b.x0 + G.BS * sy + (owl_h(i * 7 + 4) - 0.5) * b.hw * 1.5 + Math.sin(t / 1700 + i * 1.3) * 2.5;
const x = Math.round(vx + sx * Zs), y = Math.round(vy + sy * Zs);
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const s = air[y * W + x];
if (s < 0.15) continue;
tint(x, y, X.DUST, (ph > 0.08 && ph < 0.92 ? 0.55 : 0.28) * Math.min(1, s * 1.5) * (game ? 0.7 : 1));
}
for (const s of streams) {
for (let y = s.y0; y < s.y1; y++) {
const i = y * W + s.x, bk = air[i], g = owl_h(Math.floor(y * 0.7 - t / 40) * 3 + s.x);
if (bk > 0.2 ? g < 0.5 : g < 0.7) continue;
const k = (bk > 0.2 ? (0.12 + 0.5 * bk * g) * (game ? 0.6 : 1) : (0.04 + 0.07 * g) * owl_ss(s.y0, s.y0 + 60, y) + 0.08 * owl_ss(s.y1 - 40, s.y1, y)) * s.k;
d[i] = hex(mx(col[i], X.SAND[bk > 0.2 ? (g > 0.8 ? 8 : 7) : 5], k));
if (y > s.y0 + 16 && owl_h(Math.floor(y * 1.7 - t / 26) + 77) < 0.1) {
const j = i + (owl_h(y) < 0.5 ? -1 : 1);
d[j] = hex(mx(col[j], X.SAND[bk > 0.12 ? 7 : 5], 0.25 * s.k));
}
}
for (let j = 0; j < 2; j++) for (let i = -2 + j; i <= 2 - j; i++) tint(s.x + i, s.y1 - j, X.SAND[4 + j], 0.35 * s.k);
const pf = Math.floor(t / 190) % 5;
for (const [ddx, ddy] of [[-2, -2], [2, -3], [-3, -1], [1, -3], [3, -1]].slice(pf, pf + 2)) tint(s.x + ddx, s.y1 + ddy, X.SAND[5], 0.22 * s.k);
}
if (!game) {
const pp = 23000, n = Math.floor(t / pp), ms = t - n * pp - 6000;
if (ms > 0 && ms < 9000) {
const side = n & 1, s = ms / 1000;
const x0 = side ? W * (0.92 - 0.04 * owl_h(n)) : W * (0.06 + 0.05 * owl_h(n)), y0 = H * 0.2;
const x = x0 + Math.sin(s * 1.6 + n) * 7 * Zs + (side ? -1 : 1) * s * 1.2 * Zs, y = y0 + s * H * 0.075;
if (y < H - 4) {
const turn = Math.cos(s * 3.1 + n), xi = Math.round(x), yi = Math.round(y);
const lit = air[Math.max(0, Math.min(H - 1, yi)) * W + Math.max(0, Math.min(W - 1, xi))] > 0.25 ? 1 : 0;
const cells = Math.abs(turn) < 0.3 ? [[0, 0, 2], [1, 0, 3], [2, 0, 3], [3, 0, 2]]
: turn > 0 ? [[0, 0, 5], [1, 0, 5], [2, 0, 4], [3, 0, 5], [0, 1, 4], [1, 1, 4], [2, 1, 3], [3, 1, 4], [1, 2, 3], [2, 2, 3]]
: [[1, 0, 4], [2, 0, 5], [0, 1, 4], [1, 1, 4], [2, 1, 5], [0, 2, 3], [1, 2, 3], [2, 2, 4], [1, 3, 2]];
const fade = Math.min(1, ms / 600) * Math.min(1, (H - 4 - y) / 20);
for (const [cx, cy, ci] of cells) tint(xi + cx, yi + cy, X.PAPER[Math.min(6, ci + lit)], 0.85 * fade);
}
}
}
{
const n = Math.floor(t / per), ms = t - n * per - (game ? 17000 : 11000);
if (ms > 0 && ms < 3400) {
const [ex, ey] = eyes[n % eyes.length];
const x = Math.round(W * ex), y = Math.round(H * ey), gap = 2;
const k = Math.min(1, ms / 500) * Math.min(1, (3400 - ms) / 600) * (ms > 1700 && ms < 1850 ? 0 : 1);
if (k > 0) {
const c = mx(X.EYE[1], X.EYE[3], k), o = mx(X.EYE[0], X.EYE[2], k);
if (k > 0.6) { tint(x - gap - 1, y, o, k * 0.8); tint(x - gap, y, c, k * 0.9); tint(x + gap, y, c, k * 0.9); tint(x + gap + 1, y, o, k * 0.8); }
else { tint(x - gap, y, c, k * 0.9); tint(x + gap, y, c, k * 0.9); }
}
}
}
return L;
};
}
const home_owl_cache = new Map();
function home_owl(W, H, where) {
const { Layer } = home_owl_L;
const key = W + 'x' + H + where;
let v = home_owl_cache.get(key);
if (v) return v;
const G = home_owl_geo(W, H, where === 'game');
const B = home_owl_hall(G);
home_owl_near(G, B);
const base = Layer(W, H);
const hex = home_owl_hex, col = B.col, bd = base.d;
for (let i = 0; i < W * H; i++) bd[i] = hex(col[i]);
v = { base, fx: home_owl_fx(G, B) };
if (home_owl_cache.size > 12) home_owl_cache.clear();
home_owl_cache.set(key, v);
return v;
}
return { scene: scene_owl, door: typeof door_owl === 'function' ? door_owl : null, kit: typeof kit_owl === 'function' ? kit_owl : null, times: typeof owl_TIMES === 'object' ? owl_TIMES : null, home: typeof home_owl === 'function' ? home_owl : null };
},
