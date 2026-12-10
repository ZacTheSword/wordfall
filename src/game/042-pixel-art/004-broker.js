broker: () => {
const raven_P = {
EYE: { d: '#2e1c14', l: '#4a2c1c', p: '#0b0606', c: '#efe4d2' },
NIC: ['#8c98ac', '#b4bfd0', '#dfe6ef'],
LEG: ['#09090c', '#131217', '#1d1c22', '#29272f', '#3b3843', '#55515c'],
GLASS: ['#2e5c4c', '#4f9a7c', '#8fd8b4', '#d8fff0'],
BRASS: ['#3e2c14', '#6e5226', '#a8823e', '#d8b866', '#f6e2a0'],
CAP: ['#4a1418', '#8e2c2c', '#c84a3e', '#f08a70'],
GEM: ['#123a5a', '#2a82ad', '#58c6e2', '#d6f6ff'],
RUBY: ['#5a1424', '#a33450', '#d9566e', '#ffc0c8'],
IRON: ['#1c1c24', '#3a3a46', '#5e5e6a', '#8e8e98', '#c0c0c8'],
CORD: ['#24160e', '#4a3020', '#6e4c30'],
WALL: ['#0f0b0e', '#171014', '#1f171b', '#281e21', '#322527', '#3d2d2c', '#4a3632'],
ROOF: ['#08060a', '#0d0a0e', '#130f13', '#1b1518'],
TRUNK: ['#140d0b', '#2a1c15', '#3c281d', '#523726'],
BEAM: ['#0b080c', '#130e14', '#1c1519', '#271c20', '#352628', '#4a3430'],
SKY: ['#0a1030', '#0e163c', '#131d48', '#1a2756', '#223266'],
STAR: ['#4c5c98', '#8ea0d6', '#e0e8ff'],
MOON: ['#4a5276', '#9a9c9c', '#d4d0bc', '#f2eedc'],
CITY: ['#05071a', '#080b22', '#0c112c'],
WOOD: ['#0a0708', '#140e0f', '#1f1514', '#2c1e1a', '#3c2922', '#50372b', '#6c4a34', '#8e6242'],
PAPER: ['#1e1b1c', '#322d2c', '#4a433e', '#665c52', '#867a68', '#a89a80'],
INK: '#231c2c',
TILE: ['#e2d6b8', '#a89878', '#6e624e'],
WAX: ['#4e4036', '#86745e', '#b8a484', '#e2d2b0', '#f6ecd4'],
FLAME: ['#c8401c', '#ff7a2a', '#ffb347', '#ffe39a', '#fffbe8'],
RED: ['#1c0a0e', '#34141a', '#4e2024', '#6a3030'],
GRN: ['#0a1410', '#13221b', '#1e3328', '#2c4836'],
GOLD: ['#4a3618', '#7a5a2c', '#a8844a'],
WARM: '#ff9a4a',
K: ['#06050a', '#0c0b13', '#13121d', '#1b1a28', '#252437', '#302f46'],
SV: ['#2b2b56', '#423f84', '#6a64ae'],
ST: ['#19363f', '#255a62', '#4a8f8e'],
WR: ['#4a3034', '#8a5a40', '#c4844e'],
CR: ['#34426a', '#647eb2', '#a6bce2'],
BL: ['#08070b', '#111015', '#1b1920', '#29262f', '#3c3842', '#5c5560', '#9a8476'],
LEATHER: ['#26140c', '#442416', '#64381f', '#86522e'],
TAN: ['#2a1e16', '#4a3626', '#6a503a', '#8a6a4c'],
};
function raven_norm(x, y, z) { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
const raven_KEY = raven_norm(0.8, -0.1, 0.6);
function raven_pip(pts, px, py) {
let c = false;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function raven_cr(pts, seg = 3) {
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
function raven_hull(pts) {
const p = pts.map(a => [a[0], a[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const lo = [], up = [];
for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
return lo.slice(0, -1).concat(up.slice(0, -1));
}
function raven_bbox(pts) {
let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
return [Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1) + 1, Math.ceil(y1) + 1];
}
function raven_ellN(cx, cy, rx, ry, x, y, flat = 1) {
let u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; const r2 = u * u + v * v;
if (r2 > 0.96) { const s = Math.sqrt(0.96 / r2); u *= s; v *= s; }
return raven_norm(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v)) * flat);
}
function raven_dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function raven_h(n) { let x = (n | 0) * 374761393; x = (x ^ (x >>> 13)) * 1274126177; return ((x ^ (x >>> 16)) >>> 0) / 4294967296; }
function raven_room(W, H, t, ox) {
const P = raven_P, L = Layer(W, H), WL = P.WALL, BM = P.BEAM, RF = P.ROOF, WD = P.WOOD, C = P.BRASS;
const fx = ox + 72, fy = 80, wx = ox - 40, wy = 38, wr = 18;
const gl = y => ox - 55 - y * 2.19, gr = y => ox + 62 + y * 2.25;     // gable edges
const vx = ox + 4, vy = 60;                                            // vanishing point of the roof
const glints = [];
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const col = Math.floor((x - ox + 900) / 9), k = ((x - ox) % 9 + 9) % 9, jo = (col * 37) & 31, rj = (y + jo) % 46;
let v = 2 + (Math.hypot(x - wx, (y - wy) * 1.2) < 44 ? 1 : 0);
let c = WL[v];
if (k === 0) c = WL[v - 2];
else if (k === 1) c = WL[v + 1];
else if (rj === 0) c = WL[v - 1];
else if (rj === 2 && (k === 2 || k === 7)) c = WL[v + 1];
else if (k === 5 && raven_h(col * 13 + Math.floor(y / 6)) < 0.25) c = WL[v - 1];
L.p(x, y, c);
}
for (let y = 0; y < 62; y++) for (let x = 0; x < W; x++) {
const a = gl(y), b = gr(y);
if (x >= a - 3 && x <= b + 3) continue;
const d = x < a ? (a - x) * 0.9 : (x - b) * 0.91;
const ang = Math.atan2(y + 0.5 - vy, x + 0.5 - vx);
const raf = Math.abs(((ang * 9) % 1 + 1) % 1 - 0.5) > 0.44;
const pur = [7, 17, 31, 50, 76].some(p => d > p && d < p + 2.2);
let c = d < 7 ? RF[2] : d < 30 ? RF[1] : RF[0];
if (pur) c = d < 30 ? RF[3] : RF[2];
if (raf) c = RF[0];
L.p(x, y, c);
}
for (let y = 0; y < 62; y++) for (const side of [-1, 1]) {   // barge boards along the gable edges
const e = side < 0 ? gl(y) : gr(y);
for (let i = 0; i < 3; i++) L.p(Math.round(e) + side * i, y, i === 1 ? BM[3] : BM[1]);
}
for (let x = 0; x < W; x++) { L.p(x, 0, BM[2]); L.p(x, 1, BM[3]); for (let y = 2; y < 6; y++) L.p(x, y, BM[2]); L.p(x, 6, BM[0]); if (raven_h(x * 7) < 0.07) L.p(x, 3, BM[1]); }
const mx = wx + 5, my = wy - 8;
for (let y = wy - wr - 5; y <= wy + wr + 5; y++) for (let x = wx - wr - 5; x <= wx + wr + 5; x++) {
const d = Math.hypot(x + 0.5 - wx, y + 0.5 - wy);
if (d <= wr) {
const dm = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
let s = dm < 8 ? 4 : dm < 13 ? 3 : dm < 21 ? 2 : 1;
if (dm >= 13 && dm < 14.5 && dith(x, y)) s = 3;
if (y > wy + 8) s = Math.max(s, 2);
let c = P.SKY[s];
if (s <= 2 && raven_h(x * 911 + y * 77) < 0.03) c = P.STAR[raven_h(x + y * 3) < 0.3 ? 2 : 1];
L.p(x, y, c);
} else if (d <= wr + 3.2) {
const ang = Math.atan2(y + 0.5 - wy, x + 0.5 - wx);
L.p(x, y, d > wr + 2.4 ? BM[0] : d < wr + 1 ? (Math.cos(ang) < -0.3 ? BM[4] : BM[1]) : (Math.cos(ang) > 0.3 ? BM[3] : BM[2]));
}
}
for (let x = wx - wr; x <= wx + wr; x++) {
const rx = x - wx;
let top = wy + 12 - (rx > -14 && rx < -4 ? 3 : 0) - (rx >= 2 && rx < 12 ? 5 - Math.abs(rx - 7) * 0.6 : 0);
if (rx === -10 || rx === -9) top = wy + 2 + (rx === -9 ? 0 : 1);
for (let y = Math.floor(top); y <= wy + wr; y++) if (Math.hypot(x + 0.5 - wx, y + 0.5 - wy) <= wr) L.p(x, y, y > top + 3 ? P.CITY[0] : P.CITY[1]);
if (rx === 6) L.p(x, wy + 11, '#c08a40');
}
for (let y = my - 5; y <= my + 5; y++) for (let x = mx - 5; x <= mx + 5; x++) {
const d = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
if (d > 4.6) continue;
const sh = Math.hypot(x + 0.5 - mx - 2.6, y + 0.5 - my + 0.8) < 4.2;
L.p(x, y, sh ? P.MOON[0] : d > 3.6 ? P.MOON[2] : P.MOON[3]);
}
L.p(mx - 2, my - 1, P.MOON[2]).p(mx - 1, my + 2, P.MOON[2]);
for (let i = -wr; i <= wr; i++) if (Math.abs(i) < wr - 0.5) { L.p(wx - 1, wy + i, BM[1]); L.p(wx, wy + i, BM[2]); L.p(wx + i, wy - 1, BM[2]); L.p(wx + i, wy, BM[1]); }
L.rect(wx - 12, wy + wr + 2, 24, 2, BM[3]).rect(wx - 12, wy + wr + 4, 24, 1, BM[0]);
{
const c0 = ox - 148, c1 = ox - 88, ct = 53;
L.rect(c0 - 2, ct - 3, c1 - c0 + 4, 3, WD[4]).rect(c0 - 2, ct - 3, c1 - c0 + 4, 1, WD[5]).rect(c0 - 2, ct - 1, c1 - c0 + 4, 1, WD[2]);
L.rect(c0, ct, c1 - c0, 96 - ct, WD[1]).rect(c1 - 2, ct, 2, 96 - ct, WD[3]).rect(c0, ct, 1, 96 - ct, WD[0]);
for (let r = 0; r < 6; r++) for (let cc = 0; cc < 5; cc++) {
const dx0 = c0 + 2 + cc * 11, dy0 = ct + 2 + r * 7, open = r === 2 && cc === 3, oy = open ? 1 : 0;
if (open) L.rect(dx0, dy0, 10, 2, '#080506');
L.rect(dx0, dy0 + oy, 10, 6, (r + cc) % 3 ? WD[3] : WD[2]).rect(dx0, dy0 + oy, 10, 1, WD[4]).rect(dx0, dy0 + 5 + oy, 10, 1, WD[1]).rect(dx0 + 9, dy0 + oy, 1, 6, WD[4]);
L.rect(dx0 + 3, dy0 + 1 + oy, 4, 1, mix(P.PAPER[2], WD[2], 0.35));
L.rect(dx0 + 4, dy0 + 3 + oy, 2, 1, C[1]).p(dx0 + 5, dy0 + 3 + oy, C[2]);
if ((r * 5 + cc) % 4 === 1) glints.push([dx0 + 5, dy0 + 3 + oy, 0]);
if (open) L.rect(dx0 + 2, dy0 - 1, 4, 1, P.IRON[2]).p(dx0 + 6, dy0 - 2, P.IRON[3]);
}
const gx = c0 + 11, gy = ct - 9;   // globe on a brass stand
L.rect(gx - 3, ct - 4, 7, 1, C[1]).p(gx, ct - 5, C[1]);
for (let y = gy - 5; y <= gy + 5; y++) for (let x = gx - 5; x <= gx + 5; x++) {
const d = Math.hypot(x + 0.5 - gx, y + 0.5 - gy);
if (d > 4.6) continue;
const land = raven_h(Math.floor((x - gx + 9) / 2) * 7 + Math.floor((y - gy + 9) / 2) * 31) < 0.4, lit = x > gx;
L.p(x, y, land ? (lit ? '#5c5a3a' : '#3c3c28') : (lit ? '#2e5664' : '#1c3440'));
}
for (let a = -1.9; a <= 1.9; a += 0.12) L.p(Math.round(gx + Math.sin(a) * 6), Math.round(gy - Math.cos(a) * 6), C[2]);
glints.push([gx + 2, gy - 3, 1]);
const m0 = c0 + 22, m1 = c0 + 48;   // a rolled map, tied, one end coming loose over the edge
L.rect(m0, ct - 6, m1 - m0, 1, P.PAPER[4]).rect(m0, ct - 5, m1 - m0, 2, P.PAPER[3]).rect(m0, ct - 3, m1 - m0, 1, P.PAPER[2]);
L.rect(m0 - 1, ct - 5, 1, 2, P.PAPER[1]).p(m0, ct - 4, P.PAPER[0]).rect(m1, ct - 5, 1, 2, P.PAPER[2]);
L.rect(m0 + 11, ct - 6, 1, 4, P.CAP[1]).p(m0 + 11, ct - 6, P.CAP[2]);
L.rect(m1 + 1, ct - 3, 3, 1, P.PAPER[3]).rect(m1 + 2, ct - 2, 3, 6, P.PAPER[3]).rect(m1 + 4, ct - 2, 1, 6, P.PAPER[2]).p(m1 + 3, ct, P.PAPER[1]).p(m1 + 3, ct + 2, P.PAPER[1]);
}
{
const t0 = ox - 94, t1 = ox - 44, tt = 79, TR = P.TRUNK;
for (let x = t0; x <= t1; x++) {
const top = tt - Math.round(2.4 * Math.sin(Math.PI * (x - t0) / (t1 - t0)));
for (let y = top; y < 96; y++) {
let c = y < tt + 4 ? (y === top ? TR[3] : TR[2]) : ((y - tt) % 4 === 0 ? TR[0] : TR[1]);
if (y === tt + 4) c = TR[0];
if (x === t0 || x === t1) c = TR[0];
if (Math.abs(x - (t0 + 7)) < 1 || Math.abs(x - (t1 - 7)) < 1) c = y === top ? P.IRON[3] : P.IRON[1];
L.p(x, y, c);
}
}
const lx = (t0 + t1) >> 1;
L.rect(lx - 2, tt + 3, 5, 5, C[1]).rect(lx - 2, tt + 3, 5, 1, C[2]).p(lx, tt + 5, '#080506').p(lx, tt + 6, '#080506');
for (const [x, y] of [[t0, tt + 5], [t1 - 2, tt + 5]]) L.rect(x, y, 3, 3, C[1]).p(x + 1, y, C[2]);
glints.push([lx + 1, tt + 3, 1]);
}
{
const s0 = ox + 84, s1 = ox + 172, sy = 58;
L.rect(s0, sy, s1 - s0, 2, WD[4]).rect(s0, sy, s1 - s0, 1, WD[5]).rect(s0, sy + 2, s1 - s0, 1, WL[0]);
for (const bx of [s0 + 6, s1 - 10]) for (let i = 0; i < 5; i++) L.rect(bx, sy + 2 + i, 5 - i, 1, WD[2]);
const G = { g: ['#13241c', '#1e3a2c', '#2e5a42', '#7cc4a0'], b: ['#22150e', '#382214', '#5a3a1e', '#d0a060'], c: ['#181c22', '#262c34', '#3a444e', '#c4d2dc'], u: ['#0f1830', '#182848', '#26407a', '#9ab8ee'] };
const jars = [[3, 5, 9, 'c', 'btn'], [10, 3, 14, 'g', 'neck'], [15, 6, 7, 'u', 'marb'], [23, 4, 12, 'b', 'neck'], [29, 6, 10, 'c', 'eye'], [37, 3, 8, 'u', 'neck'], [42, 6, 8, 'b', 'keys'], [51, 4, 13, 'c', 'neck'], [57, 6, 6, 'g', 'pot'], [65, 3, 11, 'g', 'neck'], [70, 6, 9, 'c', 'btn'], [78, 4, 7, 'b', 'pot']];
for (const [dx, w, h, gk, kind] of jars) {
const x0 = s0 + dx, y1 = sy - 1, g = G[gk], neck = kind === 'neck';
for (let y = y1 - h + 1; y <= y1; y++) for (let x = x0; x < x0 + w; x++) {
const top = y1 - h + 1, inNeck = neck && y < top + 4;
if (inNeck && (x < x0 + Math.floor(w / 2) - 0 || x > x0 + Math.floor(w / 2))) continue;
let c = x === x0 + w - 1 ? g[0] : g[1];
if (x === x0 && !inNeck) c = g[2];
L.p(x, y, c);
}
const top = y1 - h + 1, mid = x0 + Math.floor(w / 2);
if (neck) L.p(mid, top - 1, P.WOOD[4]);
else { L.rect(x0, top - 1, w, 1, kind === 'pot' ? WD[2] : P.WOOD[4]); }
if (kind === 'btn') { L.p(x0 + 1, y1 - 2, C[2]).p(x0 + 3, y1 - 1, P.PAPER[4]).p(x0 + 2, y1 - 3, P.CAP[1]); }
if (kind === 'marb') { L.p(x0 + 1, y1 - 1, P.CAP[2]).p(x0 + 3, y1 - 2, '#4a8456').p(x0 + 4, y1 - 1, C[3]).p(x0 + 2, y1 - 3, '#5a7ad0'); }
if (kind === 'eye') { L.rect(x0 + 2, y1 - 5, 2, 2, '#c8c0a8').p(x0 + 3, y1 - 4, '#1a1010'); }
if (kind === 'keys') { L.p(x0 + 1, y1 - 2, C[2]).p(x0 + 2, y1 - 1, C[2]).p(x0 + 3, y1 - 3, P.IRON[3]); }
L.p(x0 + (w > 3 ? 1 : 0), top + (neck ? 4 : 1), g[3]);
glints.push([x0 + (w > 3 ? 1 : 0), top + (neck ? 4 : 1), 1]);
}
}
const nx = ox + 122, ny = 82;
for (const [x0, y0, w, h, col] of [[nx - 24, 87, 48, 5, P.RED], [nx - 21, 92, 44, 4, P.GRN]]) { L.rect(x0, y0, w, h, col[1]).rect(x0, y0, w, 1, col[2]).rect(x0, y0 + h - 1, w, 1, col[0]).rect(x0 + w - 3, y0 + 1, 2, h - 2, P.PAPER[1]); }
for (let y = ny - 5; y <= ny + 5; y++) for (let x = nx - 19; x <= nx + 19; x++) {
const u = (x + 0.5 - nx) / 18.5, v = (y + 0.5 - (ny - 4)) / 9.5;
if (y < ny - 4 || u * u + v * v > 1) continue;
const sv = y + 1.1 * Math.sin((x - nx) * 0.32 + Math.floor(y / 2) * 1.7), strip = Math.floor(sv / 2);
const pg = raven_h(strip * 97 + Math.floor((x + strip * 5) / 7) * 13);
let k = pg < 0.3 ? 1 : pg < 0.75 ? 2 : 3;
if (sv - Math.floor(sv / 2) * 2 < 0.55) k = 0;
if (u < -0.35 && k > 0 && y < ny) k += 1;
if (u > 0.45 || y > ny + 2) k = Math.max(0, k - 1);
let c = P.PAPER[k];
if (k >= 2 && raven_h(x * 7 + y * 131) < 0.12) c = P.PAPER[k - 2];
L.p(x, y, c);
}
for (let x = nx - 16; x <= nx + 16; x++) { L.p(x, ny - 5, Math.abs(x - nx) < 15 ? WL[0] : P.PAPER[2]); L.p(x, ny - 4, Math.abs(x - nx) < 13 ? P.PAPER[1] : P.PAPER[2]); }
for (let x = nx - 13; x <= nx + 13; x++) L.p(x, ny - 6, Math.abs(x - nx) < 11 ? WL[0] : P.PAPER[2]);
for (const [x0, y0, x1, y1] of [[nx - 23, ny - 2, nx - 14, ny - 5], [nx + 13, ny - 6, nx + 22, ny - 1], [nx - 5, ny + 3, nx + 7, ny + 1]]) L.line(x0, y0, x1, y1, P.WOOD[3]);
{
const hy = ny - 6, dm = c => mix(c, '#140f18', 0.3), T0 = dm(P.TILE[0]), T1 = dm(P.TILE[1]);
L.rect(nx - 17, hy - 4, 7, 5, T0).rect(nx - 11, hy - 4, 1, 5, T1).text(nx - 15, hy - 4, 'A', P.INK);
L.rect(nx - 6, hy - 7, 7, 7, T0).rect(nx, hy - 7, 1, 7, T1).rect(nx - 6, hy - 1, 7, 1, T1).text(nx - 4, hy - 6, 'R', P.INK);
L.rect(nx - 9, hy - 2, 3, 3, C[2]).p(nx - 9, hy - 2, C[3]).p(nx - 8, hy - 1, C[0]).p(nx - 7, hy, C[1]);
L.rect(nx + 2, hy - 3, 3, 3, P.IRON[2]).rect(nx + 2, hy - 3, 3, 1, P.IRON[3]).p(nx + 2, hy - 2, P.IRON[3]).p(nx + 4, hy - 1, P.IRON[1]).p(nx + 3, hy - 1, P.IRON[1]);
L.rect(nx + 5, hy - 1, 4, 2, P.CAP[1]).p(nx + 5, hy - 1, P.CAP[2]).p(nx + 7, hy - 2, P.CAP[2]).p(nx + 6, hy - 2, P.CAP[1]);
for (const [dx, dy] of [[9, -1], [10, -2], [11, -1], [9, 0], [11, 0], [10, 1]]) L.p(nx + dx, hy + dy, P.GOLD[2]);
L.p(nx + 10, hy - 3, P.RUBY[2]);
L.line(nx + 12, hy, nx + 17, hy - 2, P.IRON[2]).rect(nx + 17, hy - 4, 3, 3, P.IRON[2]).p(nx + 18, hy - 3, WL[0]).p(nx + 13, hy + 1, P.IRON[2]);
L.rect(nx + 15, hy + 1, 3, 2, '#2e5a3a').p(nx + 15, hy + 1, '#4a8456');
L.rect(nx - 20, hy + 1, 3, 2, P.PAPER[4]).p(nx - 19, hy + 1, P.PAPER[2]);
glints.push([nx + 10, hy - 2, 1], [nx + 3, hy - 3, 1]);
}
L.line(nx - 18, ny + 4, nx - 8, ny + 4, P.K[3]).line(nx - 17, ny + 3, nx - 10, ny + 3, P.K[2]).p(nx - 19, ny + 4, P.K[4]);
{
const kx = ox - 54, top = 20, bot = 44, rx = 7, dark = BM[0], bar = '#3a2e22', lit = '#6a5434';
for (let y = 7; y < top - 1; y++) L.p(kx, y, (y & 1) ? P.IRON[2] : P.IRON[1]);
L.rect(kx - 1, top - 2, 3, 2, C[1]).p(kx + 1, top - 2, C[2]);
for (let bx = -rx; bx <= rx; bx += 2) {
if (bx === -1 || bx === 1) { for (let y = top + 3; y < top + 8; y++) L.p(kx + bx, y, bar); continue; }   // the doorway
const y0 = Math.round(top + 6 - 6 * Math.sqrt(Math.max(0, 1 - (bx / (rx + 0.5)) ** 2)));
for (let y = y0; y <= bot; y++) L.p(kx + bx, y, bx > 2 ? lit : bar);
}
for (const hy of [top + 6, top + 14]) for (let x = kx - rx; x <= kx + rx; x++) if (hy !== top + 14 || x < kx - 2 || x > kx + 2) L.p(x, hy, bar);
L.rect(kx - rx - 1, bot + 1, 2 * rx + 3, 1, lit).rect(kx - rx - 1, bot + 2, 2 * rx + 3, 1, dark).rect(kx - 2, top + 5, 5, 1, bar);
L.line(kx - rx + 2, bot - 6, kx + rx - 2, bot - 6, bar);                              // the empty perch
for (let i = 0; i < 3; i++) L.line(kx - 2 - i * 2, top + 8, kx - 3 - i * 2, bot - 2, bar);   // door swung open
L.line(kx - 2, top + 8, kx - 7, top + 8, bar).line(kx - 3, bot - 2, kx - 7, bot - 2, bar);
glints.push([kx + rx, top + 6, 0]);
}
{
const str = (x, y0, y1, items) => {
for (let y = y0; y <= y1; y++) L.p(x + (y > y0 + 6 ? ((y >> 2) & 1) - 0 : 0), y, P.CORD[1]);
items.forEach(([dy, kind], i) => {
const y = y0 + dy, xx = x + (i & 1 ? 1 : -1);
if (kind === 'key') { L.rect(xx - 1, y, 3, 3, C[2]).p(xx, y + 1, WL[0]).rect(xx, y + 3, 1, 4, C[2]).p(xx + 1, y + 5, C[2]).p(xx + 1, y + 6, C[1]); glints.push([xx + 1, y, 1]); }
if (kind === 'spoon') { L.rect(xx, y, 1, 5, P.IRON[3]).rect(xx - 1, y + 5, 3, 3, P.IRON[2]).p(xx, y + 5, P.IRON[4]); glints.push([xx, y + 6, 1]); }
if (kind === 'button') { L.rect(xx - 1, y, 3, 3, P.PAPER[3]).p(xx, y + 1, P.PAPER[1]).p(xx - 1, y, P.PAPER[4]); }
if (kind === 'bb') { L.rect(xx - 1, y, 3, 3, C[1]).p(xx - 1, y, C[3]).p(xx, y + 1, C[0]); glints.push([xx - 1, y, 1]); }
if (kind === 'cap') { L.rect(xx - 1, y, 3, 2, P.CAP[1]).p(xx - 1, y, P.CAP[2]); }
});
};
str(ox + 55, 7, 34, [[4, 'button'], [10, 'key'], [19, 'bb'], [24, 'spoon']]);
str(ox + 65, 7, 22, [[5, 'cap'], [10, 'spoon'], [17, 'button']]);
str(ox + 155, 44, 62, [[3, 'bb'], [8, 'key'], [15, 'cap']]);
}
{
const sh = [[wx - 14, wy + 3], [wx + 12, wy + 8], [wx - 2, 96], [wx - 36, 96]];
const xl = y => sh[0][0] + (sh[3][0] - sh[0][0]) * (y - sh[0][1]) / (96 - sh[0][1]), xr = y => sh[1][0] + (sh[2][0] - sh[1][0]) * (y - sh[1][1]) / (96 - sh[1][1]);
for (let y = wy; y < 96; y++) for (let x = Math.floor(xl(y)) - 1; x <= Math.ceil(xr(y)) + 1; x++) {
if (x < 0 || x >= W || Math.hypot(x + 0.5 - wx, y + 0.5 - wy) <= wr + 3.2 || !raven_pip(sh, x + 0.5, y + 0.5)) continue;
const e = Math.min(x + 0.5 - xl(y + 0.5), xr(y + 0.5) - x - 0.5), k = e < 1.5 ? (dith(x, y) ? 0.09 : 0) : e < 4 ? 0.11 : 0.17;
if (k) L.d[y * W + x] = mix(L.d[y * W + x], '#8c9ccc', k + (y > 74 ? 0.04 : 0));
}
}
raven_pool(L, fx, fy);
L.glints = glints;
return L;
}
function raven_pool(L, fx, fy) {
for (let y = 0; y < 96; y++) for (let x = 0; x < L.w; x++) {
const d = Math.hypot(x - fx, (y - fy) * 1.3), c = L.g(x, y);
if (!c || d > 96) continue;
const k = d < 14 ? 0.26 : d < 28 ? 0.17 : d < 46 ? 0.11 : d < 70 ? 0.06 : d < 84 ? 0.03 : (dith(x, y) ? 0.03 : 0);
if (k) L.d[y * L.w + x] = mix(c, raven_P.WARM, k);
}
}
function raven_warm(L, fx, fy, k) {
for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
const d = Math.hypot(x - fx, (y - fy) * 1.15), c = L.g(x, y);
if (!c || d > 44) continue;
L.d[y * L.w + x] = mix(c, raven_P.WARM, k * (d < 10 ? 0.24 : d < 22 ? 0.12 : d < 34 ? 0.06 : (dith(x, y) ? 0.03 : 0)));
}
}
function raven_scaleGeo(ox, q) {
const sx = ox + 47, by = 49, dl = q.pan, lp = [sx - 12, by + 9 + dl], rp = [sx + 12, by + 9 - dl];
return { sx, by, dl, lp, rp, coin: [lp[0], lp[1] - 2] };
}
function raven_desk(W, H, fl, tall, ox, q) {
const P = raven_P, L = Layer(W, H), WD = P.WOOD, C = P.BRASS;
const fx = ox + 72;
for (let x = 0; x < W; x++) {
const lit = Math.max(0, 1 - Math.abs(x - fx) / 120);
const g = raven_h(Math.floor(x / 5) * 13) < 0.3;
L.p(x, 96, lit > 0.55 ? WD[7] : lit > 0.2 ? WD[6] : WD[5]);
L.p(x, 97, lit > 0.45 ? WD[5] : WD[4]);
L.p(x, 98, g ? WD[3] : (lit > 0.45 ? WD[5] : WD[4]));
L.p(x, 99, lit > 0.3 ? WD[6] : WD[5]);
L.p(x, 100, WD[1]);
for (let y = 101; y < H; y++) {
const pk = ((x - ox + 300) % 64);
let c = WD[2];
if (y === 101) c = WD[3];
if (pk < 4) c = pk === 0 ? WD[1] : pk === 3 ? WD[1] : WD[3];
else if (y >= 104 && y <= 115 && pk >= 7 && pk <= 60) {
c = WD[2];
if (y === 104 || pk === 7) c = WD[1];
else if (y === 115 || pk === 60) c = WD[3];
else if (y === 105 || pk === 8) c = WD[1];
}
if (y >= 117) c = y === 117 ? WD[1] : WD[2];
if (c === WD[2] && raven_h(x * 31 + y * 7) < 0.06) c = WD[1];
L.p(x, y, c);
}
}
for (let x = ox - 80; x < ox - 34; x++) for (let y = 96; y < 100; y++) { const e = Math.min(x - (ox - 80), ox - 35 - x); const k = e < 2 ? (dith(x, y) ? 0.12 : 0) : e < 6 ? 0.14 : 0.22; if (k) L.d[y * W + x] = mix(L.d[y * W + x], '#9aaad6', k); }
for (let x = ox - 40; x < ox - 8; x++) { L.p(x, 96, WD[3]); L.p(x, 97, WD[2]); if (x > ox - 30) L.p(x, 98, WD[3]); }
for (const [x0, y0, w, h, col] of [[ox - 8, 93, 36, 3, P.RED], [ox - 6, 90, 32, 3, P.TAN]]) {
L.rect(x0, y0, w, h, col[1]).rect(x0, y0, w, 1, col[2]).rect(x0, y0 + h - 1, w, 1, col[0]).rect(x0, y0, 1, h, col[0]);
L.rect(x0 + w - 3, y0 + 1, 2, h - 1, P.PAPER[3]).p(x0 + w - 2, y0 + 1, P.PAPER[4]).rect(x0 + w - 1, y0, 1, h, col[0]);
for (const bx of [4, 7, w - 9]) L.rect(x0 + bx, y0 + 1, 1, h - 1, P.GOLD[h > 3 ? 1 : 0]);
}
for (let x = ox - 6; x < ox + 1; x++) L.p(x, 90, P.TAN[1]);          // the bird's shadow on the top book
{
const g = raven_scaleGeo(ox, q), sx = g.sx, by = g.by, dl = g.dl;
L.rect(sx - 8, 92, 17, 4, WD[4]).rect(sx - 8, 92, 17, 1, WD[6]).rect(sx - 8, 95, 17, 1, WD[2]).rect(sx + 7, 93, 2, 2, WD[5]);
L.rect(sx - 3, 90, 7, 2, C[2]).rect(sx - 3, 90, 7, 1, C[3]).p(sx + 3, 91, C[1]);
for (let y = by + 1; y < 90; y++) { L.p(sx - 1, y, C[1]); L.p(sx, y, C[2]); L.p(sx + 1, y, C[3]); }
L.rect(sx - 2, 72, 5, 2, C[2]).rect(sx - 2, 72, 5, 1, C[3]).p(sx + 2, 73, C[4]);
L.rect(sx - 1, by - 4, 3, 3, C[2]).p(sx, by - 4, C[3]).p(sx + 1, by - 3, C[4]).p(sx, by - 5, C[3]);
L.line(sx - 12, by + dl, sx + 12, by - dl, C[3]); L.line(sx - 12, by + dl + 1, sx + 12, by - dl + 1, C[1]);
L.rect(sx - 1, by - 1, 3, 3, C[2]).p(sx, by, C[0]).p(sx + 1, by - 1, C[4]);
for (const [px, py, ey] of [[g.lp[0], g.lp[1], by + dl], [g.rp[0], g.rp[1], by - dl]]) {
L.line(px, ey + 1, px - 4, py - 1, P.IRON[2]); L.line(px, ey + 1, px + 4, py - 1, P.IRON[3]);
L.rect(px - 5, py, 11, 1, C[3]).rect(px - 4, py + 1, 9, 1, C[2]).rect(px - 2, py + 2, 5, 1, C[1]).p(px + 5, py, C[4]).p(px - 5, py, C[2]);
}
const rp = g.rp;   // little brass weights on the right pan
L.rect(rp[0] - 3, rp[1] - 3, 3, 3, C[1]).rect(rp[0] - 2, rp[1] - 3, 2, 1, C[3]).p(rp[0] - 2, rp[1] - 4, C[2]).rect(rp[0] + 1, rp[1] - 2, 2, 2, C[1]).p(rp[0] + 2, rp[1] - 2, C[3]);
if (q.coin === 'pan') { const [cx, cy] = g.coin; L.rect(cx - 1, cy, 3, 1, C[3]).p(cx + 1, cy, C[4]).rect(cx - 1, cy + 1, 3, 1, C[1]); }
}
L.rect(ox + 63, 91, 19, 5, P.RED[2]).rect(ox + 63, 91, 19, 1, P.RED[3]).rect(ox + 63, 95, 19, 1, P.RED[1]).rect(ox + 67, 92, 1, 3, P.GOLD[1]).rect(ox + 78, 92, 2, 3, P.PAPER[3]);
const cx = ox + 70;
L.rect(cx - 2, 90, 10, 1, P.WAX[2]).rect(cx, 84, 6, 6, P.WAX[2]).rect(cx, 84, 1, 6, P.WAX[1]).rect(cx + 5, 85, 1, 5, P.WAX[3]).rect(cx + 1, 84, 4, 1, P.WAX[4]).p(cx + 1, 85, P.WAX[3]);
L.p(cx - 1, 85, P.WAX[2]).p(cx - 1, 86, P.WAX[1]).p(cx + 6, 87, P.WAX[3]);
L.p(cx + 2, 83, P.WOOD[0]).p(cx + 3, 83, P.WOOD[1]);
const f0 = cx + 2;
L.rect(f0, 78, 2, 5, P.FLAME[2]).rect(f0, 79, 2, 3, P.FLAME[3]).p(f0, 80, P.FLAME[4]);
L.p(f0 - 1, 80, P.FLAME[1]).p(f0 + 2, 80, P.FLAME[1]).p(f0 + 2, 81, P.FLAME[1]).p(f0 - 1, 81, P.FLAME[1]);
L.p(f0 + fl, 77, P.FLAME[2]).p(f0 + 1 + fl, 77, P.FLAME[1]); if (tall) L.p(f0 + fl, 76, P.FLAME[1]);
L.p(f0, 82, '#3a3e78');
const ob = ox - 84;
L.rect(ob, 95, 26, 1, P.RED[1]).rect(ob + 1, 94, 24, 1, P.PAPER[2]);
for (let i = 0; i < 12; i++) { const y = 92 + (i < 2 ? 1 : 0) + (i > 9 ? 1 : 0); L.rect(ob + 1 + i, y, 1, 94 - y, P.PAPER[3]); }
for (let i = 0; i < 12; i++) { const y = 92 + (i < 2 ? 1 : 0) + (i > 9 ? 1 : 0); L.rect(ob + 13 + i, y, 1, 94 - y, P.PAPER[4]); }
L.rect(ob + 12, 93, 2, 2, P.PAPER[1]);
for (const x of [3, 5, 6, 8, 15, 17, 18, 21]) L.p(ob + x, 93, P.PAPER[1]);
for (const [x, h] of [[14, 2], [15, 1], [16, 2]]) L.rect(ob + x, 92 - h, 1, h, P.PAPER[5]);
L.rect(ob - 1, 95, 1, 1, P.RED[0]).rect(ob + 26, 95, 1, 1, P.RED[0]);
raven_warm(L, fx, 80, 0.6);
return L;
}
function raven_bird(W, H, t, ox, q) {
const P = raven_P, K = P.K, SV = P.SV, ST = P.ST, BL = P.BL;
const L = Layer(W, H), M = new Uint8Array(W * H);   // 1 plumage 2 bill 4 metal/leather 5 leg 7 eye
let TL = L, TM = M;                                  // where put draws (a spare layer while a wing is drawn to be raised)
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= W || y >= H || !c) return; TL.d[y * W + x] = c; TM[y * W + x] = m; };
const fill = (pts, fn, m = 1) => {
const [x0, y0, x1, y1] = raven_bbox(pts);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (raven_pip(pts, x + 0.5, y + 0.5)) put(x, y, fn(x, y), m);
};
const br = q.br, B = (x, y) => [x, y < 80 ? y - br : y], Bs = pts => pts.map(p => B(p[0], p[1]));
const band = d => d < -0.05 ? 1 : d < 0.3 ? 2 : d < 0.58 ? 3 : 4;
const bodyN = (x, y) => raven_ellN(ox - 1, 62 - br, 22, 26, x, y);
const lit = (x, y, bias = 0) => raven_dot(bodyN(x, y), raven_KEY) + bias;
const raised = (rot, sx, sy, dark) => {
const keep = [TL, TM], tmp = Layer(W, H), tm = new Uint8Array(W * H);
TL = tmp; TM = tm; foldWing(); TL = keep[0]; TM = keep[1];
const px0 = ox - 2, py0 = 44 - br, ca2 = Math.cos(rot), sa2 = Math.sin(rot);
for (let y = 0; y < 100; y++) for (let x = Math.max(0, ox - 70); x < Math.min(W, ox + 30); x++) {
const dx = x + 0.5 - px0 - sx, dy = y + 0.5 - py0 - sy, u = Math.floor(px0 + dx * ca2 + dy * sa2), v = Math.floor(py0 - dx * sa2 + dy * ca2);
if (u < 0 || v < 0 || u >= W || v >= H) continue;
const c = tmp.d[v * W + u];
if (c) put(x, y, dark ? mix(c, '#05040a', dark) : c, tm[v * W + u]);
}
};
if (q.lift2) raised(q.lift2, 6, -3, 0.45);   // the far wing, behind the body
const tail = [[ox - 23, 77], [ox - 12, 83], [ox - 15, 90], [ox - 21, 96], [ox - 28, 99], [ox - 32.5, 97.5], [ox - 33, 90.5], [ox - 29, 83]];
{
const ta = [ox - 18, 80], tb = [ox - 29, 99], tl = Math.hypot(tb[0] - ta[0], tb[1] - ta[1]), tu = [(tb[0] - ta[0]) / tl, (tb[1] - ta[1]) / tl], tv = [tu[1], -tu[0]];
fill(tail, (x, y) => {
const px = x + 0.5 - ta[0], py = y + 0.5 - ta[1], al = (px * tu[0] + py * tu[1]) / tl, ac = px * tv[0] + py * tv[1];
for (const b of [-4.4, -1.6, 1.4, 4.2]) {
const dd = ac - b;
if (al > 0.22 && Math.abs(dd) < 0.5) return K[1];
if (al > 0.22 && al < 0.75 && dd > 0.5 && dd < 1.5) return ST[0];
}
return ac > 1 ? K[3] : K[2];
});
}
const leg = (x0, y0, y1, w, near) => {
for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) {
let c = i === w - 1 ? P.LEG[near ? 5 : 4] : i === 0 ? P.LEG[near ? 2 : 1] : P.LEG[near ? 4 : 3];
if ((y - y0) % 2 === 1 && i < w - 1) c = P.LEG[near ? 2 : 1];
put(x0 + i, y, c, 5);
}
};
const body = raven_cr(Bs([[ox + 2, 36], [ox - 6, 39], [ox - 12, 46], [ox - 17, 55], [ox - 21, 65], [ox - 23, 75], [ox - 21, 82], [ox - 14, 86.5], [ox - 5, 87], [ox + 3, 84.5], [ox + 10, 79], [ox + 16, 71], [ox + 19.5, 62], [ox + 20, 53], [ox + 17.5, 45.5], [ox + 12, 39.5]]), 3);
fill(body, (x, y) => {
let i = band(lit(x, y));
if (i >= 2 && x > ox - 4) {   // rows of scalloped breast feathers, curving round the breast, tips glossed blue-violet
const cxp = x - (ox + 6), yy = y + br - cxp * cxp * 0.012, r = Math.floor(yy / 4), xx = x + (r & 1) * 2.5;
const cx = Math.floor(xx / 5), fx = Math.floor(xx - cx * 5), fy = yy - r * 4;
if (raven_h(cx * 31 + r * 17) > 0.12) {
if (fy >= 3 && fx === 2) return i >= 4 ? SV[1] : i === 3 ? SV[0] : K[3];
if (fy >= 3 && (fx === 1 || fx === 3)) return i >= 3 ? SV[0] : K[3];
if (fy >= 2 && fy < 3 && (fx === 0 || fx === 4)) return i >= 4 ? SV[0] : i === 3 ? K[4] : K[i];
if (fy < 1 && fx >= 1 && fx <= 3) return K[i - 1];
}
}
return K[i];
});
leg(ox, 81, 89, 3, false); leg(ox + 7, 81, 89, 3, true);
const thigh = [[ox - 6, 76], [ox + 4, 74], [ox + 11, 77], [ox + 12, 80.5], [ox + 11, 84], [ox + 9.5, 82.6], [ox + 8.5, 85.2], [ox + 6.5, 83], [ox + 4.5, 85.2], [ox + 2.5, 83], [ox + 0.5, 84.8], [ox - 1.5, 82.8], [ox - 3.5, 84], [ox - 6, 80]];
fill(thigh, (x, y) => { let i = band(lit(x, y - 3)); if (((x * 3 + (y >> 1)) % 4) === 0) i = Math.max(1, i - 1); return K[i]; });
function foldWing() {
const feathers = [[ox - 16, 58, ox - 23.5, 86, 4.2, 0], [ox - 13, 58, ox - 21.5, 91.5, 4.2, 0], [ox - 9, 60, ox - 27, 98, 4.4, 1], [ox - 6, 60, ox - 21.5, 95.5, 4.4, 1], [ox - 3, 59, ox - 14, 89.5, 4.2, 2], [ox, 58, ox - 8, 83, 4.2, 2], [ox + 3, 57, ox - 1.5, 76, 4, 2]];
for (const [bx, by, tx, ty, w, kind] of feathers) {
const [b0, b1] = B(bx, by), [t0, t1] = B(tx, ty), len = Math.hypot(t0 - b0, t1 - b1), du = [(t0 - b0) / len, (t1 - b1) / len], fr = [du[1], -du[0]], hw = w / 2;
const k0 = [t0 - du[0] * 3.2, t1 - du[1] * 3.2];
const poly = [[b0 - fr[0] * hw, b1 - fr[1] * hw], [b0 + fr[0] * hw, b1 + fr[1] * hw], [k0[0] + fr[0] * hw * 0.8, k0[1] + fr[1] * hw * 0.8], [t0, t1], [k0[0] - fr[0] * hw * 0.8, k0[1] - fr[1] * hw * 0.8]];
fill(poly, (x, y) => {
const px = x + 0.5 - b0, py = y + 0.5 - b1, ac = px * fr[0] + py * fr[1], al = (px * du[0] + py * du[1]) / len, d = lit(x, y, -0.12);
if (ac > hw - 1.2) return al < 0.8 ? ST[d > 0.3 ? 1 : 0] : K[3];
if (ac < -hw + 1) return K[0];
if (kind === 1 && Math.abs(ac + 0.3) < 0.4 && al > 0.3) return K[1];
return K[d < 0.15 ? 1 : d < 0.45 ? 2 : 3];
});
}
const cov = Bs([[ox - 6, 39.5], [ox - 1, 41.5], [ox + 3, 45.5], [ox + 5, 50], [ox + 5.5, 55], [ox + 4.5, 59.5], [ox + 3, 62.5], [ox + 1, 61.8], [ox - 1, 64.3], [ox - 3, 63.4], [ox - 5, 66], [ox - 7, 65], [ox - 9, 67.5], [ox - 11, 66.5], [ox - 13, 69], [ox - 15, 68], [ox - 17, 70], [ox - 19.5, 68], [ox - 21, 63], [ox - 19.5, 55], [ox - 16, 47.5], [ox - 11, 42]]);
const inCov = (x, y) => raven_pip(cov, x + 0.5, y + 0.5);
fill(cov, (x, y) => {
const d = lit(x, y, -0.04);
let i = band(d);
if (!inCov(x, y + 1)) return d > 0.35 ? SV[1] : d > 0 ? SV[0] : K[3];                 // rounded tips of the greater coverts
if (!inCov(x, y + 2)) return K[Math.max(1, i - 1)];
if (!inCov(x + 1, y) && y > 44 - br) return d > 0.3 ? SV[1] : SV[0];   // the lit leading edge of the wing
const yy = y + br, r = Math.floor(yy / 3), xx = x + (r & 1) * 2, cx = Math.floor(xx / 4), fx = xx - cx * 4, fy = yy - r * 3;
if (raven_h(cx * 53 + r * 7) > 0.5) {
if (fy === 2 && (fx === 1 || fx === 2)) return i >= 4 ? SV[1] : i >= 3 ? SV[0] : K[i + 1];
if (fy === 0 && (fx === 1 || fx === 2)) return K[Math.max(1, i - 1)];
}
return K[i];
});
for (let y = 55; y < 74; y++) for (let x = ox - 23; x <= ox + 7; x++) if (!inCov(x, y) && inCov(x, y - 1) && TL.g(x, y)) put(x, y, K[0]);
for (let y = 42; y < 70; y++) for (let x = ox; x <= ox + 9; x++) if (!inCov(x, y) && inCov(x - 1, y) && TM[y * W + x] === 1 && x > ox) put(x, y, K[1]);
}
if (q.wing) { /* the near wing is open, drawn later */ } else if (q.lift) raised(q.lift, 0, 0, 0); else foldWing();
const ca = Math.cos(q.a), sa = Math.sin(q.a);
const hx = ox + 8 + q.dx, hy = 24 - br + q.dy;
const T = (lx, ly) => [hx + lx * ca - ly * sa, hy + lx * sa + ly * ca];
const Ti = (sx, sy) => { const x = sx - hx, y = sy - hy; return [x * ca + y * sa, -x * sa + y * ca]; };
const TN = n => raven_norm(n[0] * ca - n[1] * sa, n[0] * sa + n[1] * ca, n[2]);
const neck = raven_hull([T(-10, -5), T(-11, 1), T(-9.5, 6), T(-3, 8.6), T(5, 8.4), T(8.5, 5.5), B(ox - 8, 40), B(ox - 2, 37), B(ox + 8, 37.5), B(ox + 16, 43)]);
{
const mid = T(-1, 6), ncx = (mid[0] + ox + 2) / 2, ncy = (mid[1] + 40 - br) / 2;
fill(neck, (x, y) => {
let i = band(raven_dot(raven_ellN(ncx, ncy, 14, 13, x, y), raven_KEY));
if (x < ncx - 6 && (Math.floor(y * 0.5 + x * 0.25) % 4 === 0) && (x + y) % 2 === 0) return ST[0];          // teal gloss on the nape
return K[i];
});
}
{
const c = T(9.4, 6.6), k = B(ox + 19.5, 47), pf = q.puff, hk = [];
for (let i = 0; i < 5; i++) {
const f = i / 4.2, bx = c[0] + (k[0] - c[0]) * f - 2, by2 = c[1] + (k[1] - c[1]) * f - 0.5;
const len = 9 + (i % 2) * 1.5 - i * 0.4 + pf * 2.5, ang = 0.62 - i * 0.03 - pf * 0.2;           // angle below horizontal
hk.push([bx, by2, bx + Math.cos(ang) * len, by2 + Math.sin(ang) * len, 3.6 + pf * 0.4, i]);
}
hk.push([c[0] - 6, c[1] - 0.5, c[0] + 1, c[1] + 5.5, 4, 9]);
for (const [bx, by2, tx, ty, w, i] of hk.reverse()) {
const len = Math.hypot(tx - bx, ty - by2), du = [(tx - bx) / len, (ty - by2) / len], up = [du[1], -du[0]], hw = w / 2;
const poly = [[bx - up[0] * hw, by2 - up[1] * hw], [bx + up[0] * hw, by2 + up[1] * hw], [tx - du[0] * 2.5 + up[0] * hw * 0.6, ty - du[1] * 2.5 + up[1] * hw * 0.6], [tx, ty], [tx - du[0] * 2.5 - up[0] * hw * 0.6, ty - du[1] * 2.5 - up[1] * hw * 0.6]];
fill(poly, (x, y) => {
const px = x + 0.5 - bx, py = y + 0.5 - by2, ac = px * up[0] + py * up[1], al = (px * du[0] + py * du[1]) / len;
if (al > 0.8) return i % 2 ? SV[1] : SV[2];            // the glossy point
if (ac > hw - 1.1) return al > 0.4 ? SV[0] : K[5];     // upper edge catches the light
if (ac < -hw + 0.9) return K[0];                       // dark underside
return al > 0.5 ? K[4] : K[3];
});
}
}
{
const cord = [B(ox + 3, 42), B(ox + 6, 47.5), B(ox + 9, 51.5), B(ox + 12, 53), B(ox + 15, 52), B(ox + 18, 48.5)];
for (let i = 0; i + 1 < cord.length; i++) {
const [a0, a1] = cord[i], [b0, b1] = cord[i + 1];
for (let s = 0; s <= 6; s++) { const x = a0 + (b0 - a0) * s / 6, y = a1 + (b1 - a1) * s / 6; if (M[Math.floor(y) * W + Math.floor(x)] !== 5) put(x, y, (i + s) % 3 ? P.CORD[1] : P.CORD[2], 4); }
}
const [kx, ky] = B(ox + 10, 53).map(Math.round), C = P.BRASS;    // key: round bow, shaft, bit
for (const [dx, dy, c] of [[0, 0, 3], [1, 0, 3], [-1, 1, 2], [2, 1, 4], [0, 2, 1], [1, 2, 2], [-1, 2, 1], [2, 2, 3]]) put(kx + dx, ky + dy, C[c], 4);
put(kx, ky + 1, K[0], 4); put(kx + 1, ky + 1, K[0], 4);
for (let j = 3; j < 9; j++) put(kx + 1, ky + j, j === 3 ? C[3] : C[2], 4);
put(kx + 2, ky + 7, C[3], 4); put(kx + 2, ky + 8, C[2], 4); put(kx + 2, ky + 5, C[2], 4);
const [px, py] = B(ox + 15, 53).map(Math.round), LE = P.LEATHER;   // purse: gathered neck, round belly
for (const [dx, dy, c] of [[0, 0, 2], [1, 0, 3], [-1, 1, 1], [0, 1, 2], [1, 1, 2], [2, 1, 3], [-2, 2, 1], [-1, 2, 1], [0, 2, 2], [1, 2, 2], [2, 2, 3], [3, 2, 3], [-2, 3, 0], [-1, 3, 1], [0, 3, 1], [1, 3, 2], [2, 3, 2], [3, 3, 3], [-1, 4, 0], [0, 4, 1], [1, 4, 1], [2, 4, 2]]) put(px + dx, py + dy, LE[c], 4);
put(px - 1, py, P.CORD[2], 4); put(px + 2, py, P.CORD[2], 4); put(px + 1, py - 1, C[3], 4);
}
raven_head(put, T, Ti, TN, q);
if (q.wing) raven_wing(put, q.wing);
if (q.ruff) {
const add = [];
for (let y = 8; y < 92; y++) for (let x = Math.max(1, ox - 44); x < Math.min(W - 1, ox + 52); x++) {
if (L.d[y * W + x]) continue;
let nx = 0, ny = 0, n = 0;
for (const [ddx, ddy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (M[(y + ddy) * W + x + ddx] === 1) { nx -= ddx; ny -= ddy; n++; }
if (!n) continue;
const h = raven_h(x * 131 + y * 71 + q.ruff * 977);
if (h < 0.5) add.push([x, y, h < 0.22 ? K[3] : K[2]]);
if (h < 0.22) add.push([x + Math.sign(nx), y + Math.sign(ny), K[2]]);
if (h < 0.08) add.push([x + 2 * Math.sign(nx), y + 2 * Math.sign(ny), K[1]]);
}
for (const [x, y, c] of add) put(x, y, c, 1);
}
const was = L.d.slice();
const em = (x, y) => (x < 0 || y < 0 || x >= W || y >= H || !was[y * W + x]) ? 1 : 0;
const wx = ox - 38, wy = 38;
for (let y = 0; y < 98; y++) for (let x = Math.max(0, ox - 30); x < Math.min(W, ox + 45); x++) {
const i = y * W + x, mm = M[i];
if (!was[i] || mm === 4 || mm === 7 || mm === 5) continue;
if (!(em(x - 1, y) || em(x, y - 1))) continue;
let nx = 0, ny = 0;
for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) if (em(x + k, y + j)) { nx -= k; ny -= j; }
if (nx < 0 || ny < 1) continue;
const a = (nx + ny) / Math.hypot(nx, ny), near = Math.hypot(x - wx, y - wy) < 46;
if (a < 1.0) continue;
const head = y < hy + 8;
if (!head && a < 1.25) continue;
L.d[i] = mm === 2 ? P.CR[0] : head ? P.CR[a > 1.2 ? 2 : 1] : (near && y < 60 ? P.CR[1] : P.CR[0]);
if (mm === 1 && head && a > 1.25 && was[i + W + 1] && !em(x + 1, y + 1)) L.d[i + W + 1] = mix(was[i + W + 1], P.CR[0], 0.5);
}
const fx = ox + 72, fy = 80;
for (let y = 10; y < 92; y++) for (let x = ox - 10; x < ox + 45; x++) {
const i = y * W + x, mm = M[i];
if (!was[i] || mm === 4 || mm === 7 || !em(x + 1, y)) continue;
const dd = Math.hypot(x - fx, y - fy);
if (dd > 80) continue;
L.d[i] = mix(L.d[i], P.WR[2], (dd < 55 ? 0.4 : 0.28) * (mm === 2 ? 0.55 : 1));
if (mm === 1 && y > 44 && y < 84 && was[i - 1] && M[i - 1] === 1) L.d[i - 1] = mix(was[i - 1], P.WR[1], 0.32);
}
L.outlineSel(0.88, '#04030a');
const foot = (x0, near) => {
const LG = P.LEG, y0 = 90, hi = near ? '#6a5048' : LG[4], mid = LG[near ? 4 : 3], dk = LG[near ? 2 : 1], cl = '#16141b', ch = BL[near ? 5 : 4], o = '#04030a';
const px = [
[-5, 0, cl], [-4, 0, dk], [-3, 0, mid], [-2, 0, mid], [-1, 0, mid],              // hind toe along the top of the book
[0, 0, hi], [1, 0, hi], [2, 0, hi], [3, 0, mid], [4, 0, hi], [5, 0, mid], [6, 0, mid],
[0, 1, mid], [1, 1, dk], [0, 2, mid], [1, 2, dk], [0, 3, ch], [-1, 4, cl],          // three thick toes hooked over the edge
[3, 1, mid], [4, 1, dk], [3, 2, mid], [4, 2, dk], [3, 3, ch], [3, 4, cl],
[6, 1, mid], [6, 2, dk], [6, 3, ch], [5, 4, cl]];
for (const [dx, dy, c] of px) put(x0 + dx, y0 + dy, c, 5);
for (const [dx, dy] of [[-6, 0], [-1, 1], [-1, 2], [-1, 3], [-2, 4], [2, 1], [2, 2], [2, 3], [5, 1], [5, 2], [5, 3], [7, 1], [7, 2], [7, 3], [6, 4], [0, 4], [4, 4]]) if (M[(y0 + dy) * W + x0 + dx] !== 5) put(x0 + dx, y0 + dy, o, 5);
};
foot(ox, false); foot(ox + 7, true);
return L;
}
function raven_head(put, T, Ti, TN, q) {
const P = raven_P, K = P.K, SV = P.SV, ST = P.ST, BL = P.BL;
const band = d => d < -0.05 ? 1 : d < 0.3 ? 2 : d < 0.58 ? 3 : 4;
const skull = raven_cr([[-11, 1.5], [-10.5, -4], [-8, -7.8], [-3.5, -9.6], [2, -9.8], [6.5, -9], [8.4, -7], [9.2, -4.2], [9.6, 0], [9.4, 3.5], [8, 6.5], [3.5, 8.6], [-3, 8.8], [-8, 6.5]], 3);
const upper = [[9, -3.8], [13, -4.1], [17, -3.8], [21, -2.8], [25, -0.9], [28, 1.6], [30.2, 4.4], [31, 7], [30.2, 7.8], [29.6, 6.3], [28.2, 4.9], [23.5, 3.7], [17, 3.2], [12, 3], [9.4, 2.8]];
const gp = q.gape || 0;
const lower = [[10, 3.1], [17, 3.4 + gp * 0.5], [23.5, 3.9 + gp * 1.2], [27.6, 5.0 + gp * 1.6], [28.6, 5.8 + gp * 1.7], [26.5, 6.4 + gp * 1.5], [21, 6.8 + gp], [15, 6.9 + gp * 0.4], [10.5, 6.6]];
const brist = [[7.6, -5.2], [11, -5.0], [14, -4.6], [16.6, -3.7], [15.2, -3.0], [16.8, -2.1], [14.2, -1.3], [15.4, -0.4], [12, 0.5], [9, 0.8]];
const culm = upper.slice(0, 8), tom = [[9.4, 2.8], [12, 3], [17, 3.2], [23.5, 3.7], [28.2, 4.9], [29.6, 6.3]];
const yAt = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 0; i + 1 < pts.length; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]) return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return pts[pts.length - 1][1]; };
const [hx0, hy0, hx1, hy1] = raven_bbox([T(-13, -13), T(33, -13), T(33, 12), T(-13, 12)]);
for (let y = hy0; y <= hy1; y++) for (let x = hx0; x <= hx1; x++) {
const [lx, ly] = Ti(x + 0.5, y + 0.5);
if (raven_pip(brist, lx, ly)) {
const streak = (Math.floor(ly * 1.3 + lx * 0.25) & 1) === 0;
put(x, y, ly < -4.2 ? SV[1] : lx > 13.6 ? (streak ? K[5] : K[1]) : (streak ? K[4] : K[2]), 1);
} else if (raven_pip(upper, lx, ly)) {
const dd = ly - yAt(culm, lx), dt = yAt(tom, lx) - ly;
let i = dd < 1.1 ? (lx > 19 && lx < 26.5 ? 5 : 4) : dd < 2.6 ? 3 : 2;
if (dd < 1.1 && lx > 22 && lx < 24.6) i = 6;
if (lx > 28.6) i = ly < 5.2 ? 4 : 3;
if (dt < 0.9) i = 0;
put(x, y, BL[i], 2);
} else if (raven_pip(lower, lx, ly)) {
put(x, y, BL[ly < 3.9 + gp * 1.2 && lx > 12 ? 0 : 2], 2);
} else if (raven_pip(skull, lx, ly)) {
const u = (lx - 0.5) / 12, v = (ly + 0.5) / 12, w = Math.sqrt(Math.max(0.04, 1 - u * u - v * v));
const d = raven_dot(TN([u, v, w]), raven_KEY);
let c = K[band(d)];
if (ly < -7.9 && lx > -6.5 && lx < 7.5) c = (lx > 0.5 && lx < 5 && ly < -8.9) ? SV[2] : SV[d > 0.2 ? 1 : 0];   // gloss along the crown
else if (lx < -7.6 && ly > -6 && ly < 4 && Math.floor(ly + lx * 0.5) % 4 === 0) c = ST[ly < 0 ? 1 : 0];   // teal gloss on the nape
else if (lx > 7.4 && ly < -4.6) c = K[4];                                                                   // the steep forehead takes the light
if (Math.hypot(lx - 3, (ly - 0.2) * 1.2) < 2.3) c = K[1];                                                     // dark round the eye
if (ly > -2.8 && ly < -1.7 && lx > 0.8 && lx < 5.6) c = K[1];                                               // brow
if (lx > 6.5 && lx < 9.6 && Math.abs(ly - (2.9 - (9.5 - lx) * 0.2)) < 0.45) c = BL[0];                     // the gape runs back toward the eye
put(x, y, c, 1);
}
}
if (q.puff >= 1) for (const [lx, ly] of [[-5, -10.6], [-6.5, -10], [-4, -11.2]]) { const [x, y] = T(lx, ly); put(x, y, K[3], 1); }
if (q.ears) for (const [lx, ly, c] of [[-1, -10.6, K[3]], [-1.5, -11.7, K[2]], [0.5, -10.8, SV[0]], [-2.5, -11.2, K[2]], [-2, -12.6, K[3]], [1.6, -10.4, K[3]]]) { const [x, y] = T(lx, ly); put(x, y, c, 1); }
{
const [ex, ey] = T(2.8, -0.3).map(Math.round), E = P.EYE;
const px = [[ex, ey, E.d], [ex + 1, ey, E.c], [ex, ey + 1, E.p], [ex + 1, ey + 1, E.l]];
for (const [x, y, c] of px) {
let cc = c;
if (q.blink && (x === ex + 1 || q.blink >= 2)) cc = (x === ex + 1 && q.blink >= 2) ? P.NIC[1] : P.NIC[2];
put(x, y, cc, 7);
}
put(ex - 1, ey, K[0], 1); put(ex - 1, ey + 1, K[0], 1); put(ex, ey + 2, K[3], 1); put(ex + 1, ey + 2, K[2], 1);
}
const coinAt = (x, y) => { x = Math.round(x); y = Math.round(y); const C = P.BRASS; put(x - 1, y, C[2], 4); put(x, y, C[3], 4); put(x + 1, y, C[4], 4); put(x, y - 1, C[3], 4); put(x, y + 1, C[1], 4); put(x - 1, y + 1, C[0], 4); put(x + 1, y + 1, C[1], 4); if (q.u % 2400 < 160) put(x + 1, y - 1, '#fff8e0', 4); };
const inBill = T(27.4, 6.4);
if (q.coin === 'bill') coinAt(inBill[0], inBill[1] + 0.6);
}
function raven_wing(put, w) {
const P = raven_P, K = P.K, SV = P.SV, ST = P.ST, dk = w.dk || 0;
const cu = Math.cos(w.th), su = Math.sin(w.th), Ux = cu * w.f, Uy = su * w.f, Vx = -su * w.sv, Vy = cu * w.sv, det = Ux * Vy - Uy * Vx;
const S = (u, v) => [w.x + u * Ux + v * Vx, w.y + u * Uy + v * Vy];
const len = w.len, s = w.s, A = len * 0.42, c = len * 0.37, hu = A - 1, hv = -0.8, np = 6, ph = [], pl = [];
for (let i = 0; i < np; i++) {   // primaries, 0 the innermost .. 5 the wingtip, fanned round the hand
const k = i / (np - 1);
ph.push((1.0 - 0.93 * k) * s + (0.6 - 0.42 * k) * (1 - s));
pl.push(len * (0.44 + 0.18 * k - (i === np - 1 ? 0.035 : 0)));
}
const rnd = f => { f -= Math.floor(f); return Math.sqrt(Math.max(0, 1 - (2 * f - 1) ** 2)); };   // a rounded feather tip
const sample = (u, v) => {
const le = -0.6 - 3.4 * Math.sin(Math.PI * 0.5 * Math.max(0, Math.min(1, (u + 1) / (A + 2)))) + (u > A + 2 ? Math.min(2.2, (u - A - 2) * 0.12) : 0);
if (v < le || u < -1.5 - 3.5 * Math.max(0, v) / c) return null;
const su2 = u + (v - c) * 0.16, te = c * (0.8 + 0.2 * Math.sin(Math.PI * Math.min(1, (u + 4) / (A + 6)))) - 1.7 * (1 - rnd(su2 / 3.3));
const inArm = u <= A + 1 + 7 * Math.max(0, v) / c && v <= te;
const r = Math.hypot(u - hu, v - hv), phi = Math.atan2(v - hv, u - hu);
let bi = -1, bd = 0, bw = 0;
if (u > hu - 6) for (let i = 0; i < np; i++) {
const d = (phi - ph[i]) * r, hw = (r < pl[i] * 0.55 ? 2.5 + r * 0.04 : (i >= 1 ? 1.55 : 2.3)) * Math.min(1, (pl[i] - r) / 3.5);
if (r < pl[i] && Math.abs(d) < hw && (bi < 0 || Math.abs(d) < Math.abs(bd))) { bi = i; bd = d; bw = hw; }
}
if (!inArm && bi < 0) {
if (!(u > A - 3 && u < A + len * 0.2 && v < hv + 3 && v >= le - 0.6 && r < len * 0.22)) return null;
}
const gc = (c * 0.46 + 1.4 * rnd((u + 1.4) / 3.7)) * (u <= A ? 1 : Math.max(0, 1 - (u - A) / (len * 0.26)));   // tips of the coverts, tapering along the hand
const covert = v < gc || (bi < 0 && !inArm);
if (covert) {
if (v < le + 1.1) return u > A * 0.15 && u < A + 3 ? SV[2 - dk] : SV[1 - dk];   // the lit leading edge
if (inArm && v < c * 0.24) {                                        // lesser coverts: scaled like mail
const row = Math.floor((v - le) / 2.2), uu = u + (row & 1) * 1.6, fu = uu / 3.2 - Math.floor(uu / 3.2), fv = (v - le) / 2.2 - row;
if (fv > 0.62 && fu > 0.3 && fu < 0.75) return (row + Math.floor(uu / 3.2)) % 3 ? K[4 - dk] : SV[0];
return K[3 - dk];
}
const edge = gc - v;
const fu = (u + v * 0.2) / 3.7 - Math.floor((u + v * 0.2) / 3.7);
if (edge < 1.1) return fu > 0.3 && fu < 0.7 ? SV[0] : K[4 - dk];     // the rounded covert tips catch a little light
if (edge < 2) return K[4 - dk];
return fu < 0.14 ? K[2] : K[3 - dk];
}
if (inArm && (bi < 0 || u < hu)) {                                     // secondaries
const f = su2 / 3.3 - Math.floor(su2 / 3.3), alt = Math.floor(su2 / 3.3) & 1;
if (f < 0.13) return K[1];
if (te - v < 1) return K[3 - dk];
if (f > 0.62 && f < 0.85) return alt && v > c * 0.62 && v < c * 0.86 ? ST[0] : K[3 - dk];
return K[2 - dk];
}
const al = r / pl[bi];
if (Math.abs(bd) > bw - 0.8) return bd < 0 ? (al > 0.3 && al < 0.8 && bi % 2 ? ST[1 - dk] : K[3 - dk]) : K[1];
if (Math.abs(bd) < 0.45 && al > 0.25 && al < 0.75) return K[3 - dk];   // the shaft
return al > 0.88 ? K[1] : K[2 - dk];
};
const [x0, y0, x1, y1] = raven_bbox([S(-3, -6), S(len + 3, -6), S(len + 3, len * 0.75), S(-3, len * 0.75)]);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const px = x + 0.5 - w.x, py = y + 0.5 - w.y, col = sample((px * Vy - py * Vx) / det, (Ux * py - Uy * px) / det);
if (col) put(x, y, col, 1);
}
}
const raven_FLY = {
up: { pitch: 0.3, near: { at: [3, -7], th: -2.1, f: 0.8, sv: -1, s: 0.9, len: 54 }, far: { at: [8, -10], th: -1.6, f: 0.6, sv: -1, s: 0.8, len: 46 }, tail: 0, legs: 0, head: 0.08 },
dn: { pitch: 0.16, near: { at: [3, -4], th: 1.95, f: 0.8, sv: 1, s: 0.8, len: 54 }, far: { at: [8, -8], th: -1.95, f: 0.34, sv: -1, s: 0.6, len: 42 }, tail: 0, legs: 0, head: 0.12 },
brake: { pitch: -0.85, near: { at: [4, -7], th: -1.25, f: 0.95, sv: -1, s: 1, len: 56 }, far: { at: [9, -10], th: -1.5, f: 0.62, sv: -1, s: 0.9, len: 48 }, tail: 1, legs: 1, head: 0.3 },
};
function raven_flyer(kind, coin) {
const P = raven_P, K = P.K, SV = P.SV, ST = P.ST, F = raven_FLY[kind];
const LW = 170, LH = 150, cx = 85, cy = 80, L = Layer(LW, LH), M = new Uint8Array(LW * LH);
const put = (x, y, c, m = 1) => { x = Math.floor(x); y = Math.floor(y); if (x < 0 || y < 0 || x >= LW || y >= LH || !c) return; L.d[y * LW + x] = c; M[y * LW + x] = m; };
const fill = (pts, fn, m = 1) => {
const [x0, y0, x1, y1] = raven_bbox(pts);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (raven_pip(pts, x + 0.5, y + 0.5)) put(x, y, fn(x, y), m);
};
const band = d => d < -0.05 ? 1 : d < 0.3 ? 2 : d < 0.58 ? 3 : 4;
const pc = Math.cos(F.pitch), ps = Math.sin(F.pitch);
const R = (x, y) => [cx + x * pc - y * ps, cy + x * ps + y * pc];             // body frame (x forward, y down) to layer
const Ri = (sx, sy) => { const x = sx - cx, y = sy - cy; return [x * pc + y * ps, -x * ps + y * pc]; };
const rotN = n => raven_norm(n[0] * pc - n[1] * ps, n[0] * ps + n[1] * pc, n[2]);
const wingAt = (o, dk) => { const [x, y] = R(o.at[0], o.at[1]); return Object.assign({}, o, { x, y, dk }); };
raven_wing(put, wingAt(F.far, 1));
{
const fw = F.tail ? 1.55 : 1, tl = F.tail ? 0.3 : 0;
const pts = [[-17, -3.8], [-29, -6.8 * fw], [-36, -2.6 * fw], [-38.5, 0.5], [-36, 3.3 * fw], [-29, 7 * fw], [-17, 3.8]].map(([x, y]) => R(x, y + (x + 17) * -tl));
const base = R(-14, 0);
fill(pts, (x, y) => {
const [lx, ly] = Ri(x + 0.5, y + 0.5), r = (ly - (lx + 17) * -tl) / Math.max(1, -lx - 15);
for (const b of [-0.36, -0.12, 0.12, 0.36]) if (Math.abs(r - b * fw) < 0.045 && lx < -21) return K[1];
return r < -0.1 ? K[3] : K[2];
});
}
if (F.legs) {
const [lx0, ly0] = R(3, 9);
for (const [ox2, near] of [[0, 0], [4, 1]]) {
const x0 = lx0 + ox2, y0 = ly0 - ox2 * 0.3;
for (let i = 0; i <= 12; i++) { const x = x0 + i * 0.45, y = y0 + i; put(x, y, P.LEG[near ? 4 : 3], 5); put(x + 1, y, P.LEG[near ? 2 : 1], 5); put(x + 2, y, P.LEG[near ? 5 : 4], 5); }
const fx = Math.round(x0 + 6), fy = Math.round(y0 + 13);
for (const [dx, dy, c] of [[-3, 0, P.LEG[2]], [-4, 1, '#16141b'], [1, 0, P.LEG[4]], [2, 1, P.LEG[4]], [3, 1, P.LEG[3]], [4, 2, '#16141b'], [1, 1, P.LEG[3]], [1, 2, P.LEG[3]], [1, 3, '#16141b'], [3, 0, P.LEG[near ? 5 : 4]], [-1, 0, P.LEG[3]], [-2, 0, P.LEG[3]]]) put(fx + dx, fy + dy, c, 5);
}
}
const body = raven_cr([[20, -5.5], [13, -11], [0, -12.5], [-12, -10.5], [-19, -5.5], [-21.5, 0], [-18, 6], [-6, 11], [7, 12], [15, 9], [21, 3]], 3).map(([x, y]) => R(x, y));
fill(body, (x, y) => {
const [lx, ly] = Ri(x + 0.5, y + 0.5), i = band(raven_dot(rotN(raven_ellN(0, 0, 23, 12.5, lx, ly)), raven_KEY));
const r = Math.floor((ly + 12) / 3), xx = lx + (r & 1) * 2, c = Math.floor((xx + 40) / 4), fx = xx + 40 - c * 4, fy = ly + 12 - r * 3;
if (ly < -4 && fy > 2 && fx > 1 && fx < 3 && raven_h(c * 31 + r * 7) > 0.35) return i >= 3 ? SV[1] : SV[0];
if (ly > 3 && fy > 2 && fx > 1 && fx < 3 && raven_h(c * 17 + r * 5) > 0.5) return K[Math.max(1, i - 1)];
return K[i];
});
const ha = F.pitch * 0.3 + F.head, ca = Math.cos(ha), sa = Math.sin(ha), [hx, hy] = R(25, -7);
const T = (lx, ly) => [hx + lx * ca - ly * sa, hy + lx * sa + ly * ca];
const Ti = (sx, sy) => { const x = sx - hx, y = sy - hy; return [x * ca + y * sa, -x * sa + y * ca]; };
const TN = n => raven_norm(n[0] * ca - n[1] * sa, n[0] * sa + n[1] * ca, n[2]);
const neck = raven_hull([T(-10, -5), T(-11, 1), T(-9.5, 6), T(-3, 8.6), T(5, 8.4), T(7, 5), R(9, -11), R(16, -8), R(20, 3), R(13, 9.5)]);
const nc = R(18, -1);
fill(neck, (x, y) => K[band(raven_dot(raven_ellN(nc[0], nc[1], 12, 10, x, y), raven_KEY))]);
for (let i = 0; i < 3; i++) {
const [bx, by] = T(4 - i * 4, 7.5 + i * 0.6), [tx, ty] = T(-4 - i * 4, 11 + i * 0.4);
fill([[bx, by - 1.5], [bx, by + 1.5], [tx, ty]], () => i === 0 ? SV[0] : K[3]);
}
raven_head(put, T, Ti, TN, { gape: 0, blink: 0, puff: 0, coin: coin ? 'bill' : '', u: 1000 });
raven_wing(put, wingAt(F.near, 0));
const was = L.d.slice(), em = (x, y) => (x < 0 || y < 0 || x >= LW || y >= LH || !was[y * LW + x]) ? 1 : 0;
for (let y = 1; y < LH - 1; y++) for (let x = 1; x < LW - 1; x++) {
const i = y * LW + x, mm = M[i];
if (!was[i] || mm === 4 || mm === 7 || mm === 5) continue;
if (em(x - 1, y) && em(x, y - 1)) L.d[i] = mm === 2 ? P.CR[0] : P.CR[y < cy - 10 ? 1 : 0];
else if (em(x, y - 1) && em(x - 1, y - 1) && (x + y) % 2 === 0) L.d[i] = mix(was[i], P.CR[0], 0.6);
else if (em(x + 1, y)) L.d[i] = mix(was[i], P.WR[2], 0.3 * (mm === 2 ? 0.55 : 1));
}
L.outlineSel(0.88, '#04030a');
const px = [];
for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) { const c = L.d[y * LW + x]; if (c) px.push(x - cx, y - cy, c); }
return px;
}
function raven_pose(t) {
const u = ((t % 10000) + 10000) % 10000;
const q = { u, br: (((t % 3600) + 3600) % 3600) < 1800 ? 0 : 1, a: 0, dx: 0, dy: 0, blink: 0, puff: 0, gape: 0, coin: 'bill', fall: 0, pan: -1 };
const lean = k => { q.a = 0.3 * k; q.dx = 3 * k; q.dy = 3 * k; };
if (u >= 1400 && u < 1560) { q.a = 0.13; q.dy = 0.5; }                  // a curious tilt, in two quick steps
else if (u >= 1560 && u < 2900) { q.a = 0.27; q.dx = 1; q.dy = 1; }
else if (u >= 2900 && u < 3020) { q.a = 0.13; q.dy = 0.5; }
else if (u >= 3700 && u < 3840) lean(1);                                 // leans over the balance...
else if (u >= 3840 && u < 4500) lean(2);                                 // ...and lets the coin drop
else if (u >= 4500 && u < 4640) lean(1);
else if (u >= 5300 && u < 5420) q.puff = 0.5;                            // hackles puff, as if about to speak
else if (u >= 5420 && u < 6500) { q.puff = 1; if (u >= 5750 && u < 6250) q.gape = 1; }
else if (u >= 6500 && u < 6620) q.puff = 0.5;
else if (u >= 8000 && u < 8140) lean(1);                                 // takes the coin back
else if (u >= 8140 && u < 8300) lean(2);
else if (u >= 8300 && u < 8440) lean(2.5);
else if (u >= 8440 && u < 8700) lean(2);
else if (u >= 8700 && u < 8840) lean(1);
if (u >= 4180 && u < 8360) q.coin = 'pan';
if (u >= 4180 && u < 4360) { q.coin = 'fall'; q.fall = (u - 4180) / 180; }
if (q.coin === 'pan') q.pan = u < 4460 ? 3 : u < 4560 ? 0 : 1;          // the pan dips, bounces, settles
if (u >= 8360 && u < 8460) q.pan = -2;                                    // and springs back when it's lifted
for (const b0 of [2200, 7000, 9300, 9500]) if (u >= b0 && u < b0 + 160) q.blink = [1, 2, 2, 1][Math.floor((u - b0) / 40)];
return q;
}
const raven_TIMES = { enter: 2400, buy: 1700, no: 1500 };
function raven_ease(k) { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); }
const raven_STEP = { coin: 1, pan: 1, gape: 1, ears: 1, fallAt: 1 };
function raven_track(keys, ms) {
keys = keys.slice().sort((p, q) => p[0] - q[0]);
const o = {}, seen = {};
for (const [, k] of keys) for (const f in k) seen[f] = 1;
for (const f in seen) {
let a = null, b = null;
for (const [km, k] of keys) { if (!(f in k)) continue; if (km <= ms) a = [km, k[f]]; else { b = [km, k[f]]; break; } }
if (!a) a = b;
o[f] = (b && !raven_STEP[f] && typeof a[1] === 'number' && typeof b[1] === 'number' && b[0] > a[0]) ? a[1] + (b[1] - a[1]) * raven_ease((ms - a[0]) / (b[0] - a[0])) : a[1];
}
return o;
}
const raven_lean = k => ({ a: 0.3 * k, dx: 3 * k, dy: 3 * k });
function raven_kDrop(K, d, big) {
K.push([d, { a: 0, dx: 0, dy: 0 }], [d + 90, raven_lean(1.1)], [d + 170, raven_lean(2)], [d + 170, { coin: 'fall', fallAt: d + 170 }],
[d + 260, { coin: 'pan', pan: big ? 5 : 4 }], [d + 310, { pan: 0 }], [d + 370, { pan: 2 }], [d + 430, { pan: 1 }],
[d + 290, raven_lean(2)], [d + 400, { a: 0.05, dx: 1, dy: 0 }]);
}
function raven_kPick(K, d) {
K.push([d, { a: 0, dx: 0, dy: 0 }], [d + 90, raven_lean(1.1)], [d + 180, raven_lean(2.5)],
[d + 200, { coin: 'bill', pan: -3 }], [d + 250, { pan: 0 }], [d + 300, { pan: -2 }], [d + 350, { pan: -1 }],
[d + 230, raven_lean(2.4)], [d + 330, { a: 0.05, dx: 1, dy: 0 }], [d + 400, { a: 0, dx: 0, dy: 0 }]);
}
function raven_kBob(K, d, croak) {
K.push([d, { a: 0, dx: 0, dy: 0, puff: 0, by: 0 }],
[d + 110, { a: -0.18, dx: -1, dy: -4, puff: 1, ears: 1, by: -1 }],
[d + 230, { a: 0.4, dx: 4, dy: 6, by: 2 }],
[d + 330, { a: -0.14, dx: 0, dy: -3, by: -1, gape: croak ? 1 : 0 }],
[d + 450, { a: 0.4, dx: 4, dy: 6, by: 2, gape: 0 }],
[d + 550, { a: -0.1, dx: 0, dy: -2, by: 0, gape: croak ? 1 : 0 }],
[d + 630, { gape: 0, ears: 0, puff: 0.5 }], [d + 650, { a: 0, dx: 0, dy: 0 }]);
}
function raven_kMantle(K, d, hold, snap) {
K.push([d, { w: 0, a: 0, dx: 0, dy: 0, bx: 0, by: 0 }],
[d + 90, { w: 0.22, a: -0.15, dx: -2, dy: -2, by: -1 }],
[d + 170, { w: 0.6, bx: 1, by: 0 }],
[d + 250, { w: 1.1, a: -0.55, dx: -3, dy: -1, bx: 2, by: 1, gape: snap ? 2 : 0 }],
[d + 330, { w: 1, a: -0.45, gape: 0 }],
[d + 400, { a: -0.62 }], [d + 470, { a: -0.42 }], [d + 540, { a: -0.55 }],
...(hold > 300 ? [[d + 540 + hold * 0.45, { a: -0.5, dy: -1 }], [d + 600 + hold * 0.45, { a: -0.25, dy: 0, gape: 0 }], [d + 680 + hold * 0.45, { a: -0.6, dy: -2, gape: snap ? 2 : 0 }], [d + 750 + hold * 0.45, { a: -0.5, dy: -1, gape: 0 }]] : []),
[d + 540 + hold, { w: 1, a: -0.5, dx: -3, dy: -1, bx: 2, by: 1 }],
[d + 640 + hold, { w: 0.45, a: -0.2, dx: -1, dy: 0, bx: 1, by: 0 }],
[d + 720 + hold, { w: 0, a: 0, dx: 0, dy: 0, bx: 0 }]);
}
function raven_mantleWing(ox, br, w) {
const P = [[0.2, 1.6, 0.6, 0.3, 44], [0.55, 0.85, 0.8, 0.55, 50], [1, 0.2, 0.97, 0.8, 56], [1.1, 0.1, 1, 0.86, 57]];
let i = 0; while (i < P.length - 2 && w > P[i + 1][0]) i++;
const a = P[i], b = P[i + 1], k = Math.max(0, Math.min(1, (w - a[0]) / (b[0] - a[0])));
const g = j => a[j] + (b[j] - a[j]) * k;
return { x: ox - 1, y: 44 - br, th: g(1), f: g(2), sv: 1, s: g(3), len: g(4) };
}
function raven_move(W, t, st) {
const ox = Math.round(W / 2) - 8;
if (st.in != null) return st.in >= 0 && st.in < raven_TIMES.enter ? raven_enter(ox, t, st.in) : null;
const T = raven_TIMES[st.act];
if (!T || !(st.at >= 0) || st.at >= T) return null;
const ms = st.at, ts = t - ms, q0 = raven_pose(ts), q1 = raven_pose(ts + T), qi = raven_pose(t);
const s0 = q0.coin === 'bill' ? 'bill' : 'pan', s1 = q1.coin === 'pan' ? 'pan' : 'bill';
const K = [[0, { a: q0.a, dx: q0.dx, dy: q0.dy, puff: q0.puff, coin: s0, pan: s0 === 'pan' ? Math.max(0, q0.pan) : q0.pan, gape: q0.gape, ears: 0, bx: 0, by: 0, w: 0 }]];
const toggle = (s, d, big) => { if (s === 'bill') raven_kDrop(K, d, big); else raven_kPick(K, d); return s === 'bill' ? 'pan' : 'bill'; };
if (st.act === 'buy') {
let s = toggle(s0, 60, 1);
raven_kBob(K, 480, s === 'pan');
if (s !== s1) s = toggle(s, 1130, 0);
else K.push([1150, { a: 0.14, dx: 1, dy: 1 }], [1260, { a: 0.27, dx: 1, dy: 1 }], [1420, { a: 0.27, dx: 1, dy: 1 }], [1500, { a: 0, dx: 0, dy: 0 }]);
} else {
let d = 60;
if (s0 !== s1) { toggle(s0, 30, 0); d = 400; }
raven_kMantle(K, d, T - 200 - 720 - d, s1 === 'pan');
}
K.push([T, { a: qi.a, dx: qi.dx, dy: qi.dy, puff: qi.puff, bx: 0, by: 0, w: 0 }]);
const k = raven_track(K, ms), q = Object.assign({}, qi);
q.a = Math.round(k.a * 100) / 100; q.dx = Math.round(k.dx * 2) / 2; q.dy = Math.round(k.dy * 2) / 2; q.puff = Math.round(k.puff * 4) / 4;
q.coin = k.coin; q.pan = k.pan; q.gape = k.gape; q.ears = k.ears;
if (k.coin === 'fall') q.fall = Math.min(1, (ms - k.fallAt) / 90);
const w = Math.round(k.w * 10) / 10;
if (w >= 0.1) q.wing = raven_mantleWing(ox, q.br, Math.max(0.2, w));
return { q, bx: Math.round(k.bx), by: Math.round(k.by), perch: 1, spark: q.coin === 'pan' && k.pan >= 4 };
}
function raven_enter(ox, t, ms) {
const T = raven_TIMES.enter, qe = raven_pose(t - ms + T), qi = raven_pose(t);
const carry = qe.coin !== 'pan', q = Object.assign({}, qi, { coin: carry ? 'bill' : 'pan', pan: carry ? -1 : 1, a: 0, dx: 0, dy: 0, puff: 0, gape: 0 });
if (ms < 420) return { q: Object.assign(q, { coin: carry ? '' : 'pan' }), perch: 0 };
if (ms < 960) {   // in the air: glide down from the beams, one beat of the wings, then the flare
const kind = ms < 600 ? 'up' : ms < 680 ? 'dn' : ms < 800 ? 'up' : 'brake';
let x, y;
if (ms < 800) {   // the glide, easing out to a point above and behind the perch
const u = 1 - (1 - (ms - 420) / 380) ** 1.7, p0 = [ox - 110, -36], p1 = [ox - 60, 36], p2 = [ox - 24, 44];
x = (1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0]; y = (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1];
} else {          // the flare: it drops onto the books, feet first, faster as it comes
const k = ((ms - 800) / 160) ** 1.6;
x = ox - 24 + 6 * k; y = 44 + 23 * k;
}
return { q: Object.assign(q, { coin: carry ? '' : 'pan' }), perch: 0, fly: { kind, coin: carry, x: Math.round(x), y: Math.round(y) } };
}
const K = [[960, { bx: -7, by: -4, br: 0, lift: 1.75, lift2: 2, a: -0.15, dx: 0, dy: 0, puff: 0.5 }],
[1010, { by: 1, br: -2, lift: 1.35, lift2: 1.6 }], [1080, { by: 0, br: 0, lift: 0.8, lift2: 0.9, a: 0 }], [1150, { lift: 0.25, lift2: 0 }], [1200, { lift: 0 }],
[1250, { bx: -4, by: -5, br: 1, lift: 0.45 }], [1310, { bx: 0, by: 0, br: -1, lift: 0 }], [1380, { br: 0, puff: 0 }],
[1500, { a: 0.05, dy: 0, puff: 0.5 }], [1560, { a: -0.1, dy: -1, puff: 1, ears: 1 }],
[2000, { a: -0.1, dy: -1, puff: 1, ears: 0 }], [2100, { a: 0, dy: 0, puff: 0.5 }],
[T, { a: qi.a, dx: qi.dx, dy: qi.dy, puff: qi.puff, br: qi.br, bx: 0, by: 0 }]];
const k = raven_track(K, ms);
q.a = Math.round(k.a * 100) / 100; q.dx = Math.round(k.dx * 2) / 2; q.dy = Math.round(k.dy * 2) / 2; q.puff = Math.round(k.puff * 4) / 4;
q.br = Math.round(k.br); q.ears = k.ears;
let bx = Math.round(k.bx);
if (ms >= 1560 && ms < 2000) { const f = Math.floor((ms - 1560) / 60); q.ruff = 1 + (f & 1); bx += (f & 1) ? 1 : -1; q.dx += (f & 1) ? -1 : 1; q.br = Math.max(q.br, 1); }
const lift = Math.round(k.lift * 20) / 20, lift2 = Math.round(k.lift2 * 20) / 20;
if (lift > 0) q.lift = lift;
if (lift2 > 0) q.lift2 = lift2;
if (ms >= T - 300) { q.coin = qi.coin; q.pan = qi.pan; q.fall = qi.fall; }
return { q, bx, by: Math.round(k.by), perch: 1 };
}
const raven_cache = { room: new Map(), base: new Map(), bird: new Map(), fly: new Map() };
function raven_memo(map, key, fn) {
let v = map.get(key);
if (!v) { if (map.size > 400) map.clear(); v = fn(); map.set(key, v); }
return v;
}
function raven_fallCoin(out, W, H, ox, q) {
const ca = Math.cos(q.a), sa = Math.sin(q.a), hx = ox + 8 + q.dx, hy = 24 - q.br + q.dy;
const ib = [hx + 27.4 * ca - 6.4 * sa, hy + 27.4 * sa + 6.4 * ca], pan = raven_scaleGeo(ox, q).coin, f = q.fall;
const x = Math.round(ib[0] + (pan[0] - ib[0]) * f), y = Math.round(ib[1] + 0.6 + (pan[1] - ib[1] - 0.6) * f * f), C = raven_P.BRASS;
const put = (px, py, c) => { px = Math.floor(px); py = Math.floor(py); if (px < 0 || py < 0 || px >= W || py >= H || !c) return; out.d[py * W + px] = c; };
put(x - 1, y, C[2]); put(x, y, C[3]); put(x + 1, y, C[4]); put(x, y - 1, C[3]); put(x, y + 1, C[1]); put(x - 1, y + 1, C[0]); put(x + 1, y + 1, C[1]);
if (q.u % 2400 < 160) put(x + 1, y - 1, '#fff8e0');
}
function raven_motes(d, mask, W, ox, t) {
const wx = ox - 40, wy = 38;
for (let i = 0; i < 8; i++) {
const per = 6800 + i * 1150, ph = (((t + i * 2917) % per) + per) % per / per;
if (ph < 0.06 || ph > 0.94) continue;
const yy = wy + 10 + ph * 46, f = (yy - wy - 5) / (91 - wy), xl = wx - 14 - 22 * f, xr = wx + 12 - 14 * f;
const x = Math.round(xl + 3 + (xr - xl - 6) * raven_h(i * 71 + 5) + Math.sin(t / 1100 + i * 2.3) * 1.5), y = Math.round(yy), k = y * W + x;
if (x < 0 || x >= W || y >= 96 || mask[k]) continue;
d[k] = mix(d[k], '#d0daf4', ph > 0.2 && ph < 0.8 ? 0.55 : 0.3);
}
}
function raven_twinkle(d, mask, W, glints, t) {
glints.forEach(([x, y, warm], i) => {
const per = 2300 + (i * 977) % 2600, ph = (((t + i * 1531) % per) + per) % per;
if (ph >= 150 || x < 0 || x >= W) return;
const k = y * W + x;
if (mask[k]) return;
d[k] = warm ? '#fff2d0' : '#e2eaff';
if (ph < 70) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, j = (y + dy) * W + xx; if (xx >= 0 && xx < W && !mask[j]) d[j] = mix(d[j], d[k], 0.45); }
});
}
function raven_spark(d, W, H, x, y) {
const C = raven_P.BRASS;
for (const [dx, dy, c] of [[0, 0, '#fff8e0'], [-1, 0, C[4]], [1, 0, C[4]], [0, -1, C[4]], [0, 1, C[4]], [-2, 0, C[3]], [2, 0, C[3]], [0, -2, C[3]], [0, -3, C[2]]]) {
const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H) d[yy * W + xx] = c;
}
}
function scene_raven(W, H, t, st) {
const ox = Math.round(W / 2) - 8, mv = st ? raven_move(W, t, st) : null, q = mv ? mv.q : raven_pose(t);
const fl = [0, 1, 0, -1, 0, 0, 1][Math.floor(t / 110) % 7], tall = [0, 1, 1, 0, 1, 0, 0][Math.floor(t / 150) % 7];
const base = raven_memo(raven_cache.base, [W, H, fl, tall, q.pan, q.coin === 'pan' ? 1 : 0].join('|'), () => {
const room = raven_memo(raven_cache.room, W + '|' + H, () => raven_room(W, H, 0, ox)), desk = raven_desk(W, H, fl, tall, ox, q), d = new Array(W * H), mask = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) { d[i] = desk.d[i] || room.d[i]; mask[i] = desk.d[i] ? 1 : 0; }
return { d, mask, glints: room.glints };
});
const out = Layer(W, H), d = out.d;
for (let i = 0; i < W * H; i++) d[i] = base.d[i];
raven_motes(d, base.mask, W, ox, t);
raven_twinkle(d, base.mask, W, base.glints, t);
if (!mv || mv.perch) {
const inBill = q.coin === 'bill', glint = inBill && q.u % 2400 < 160;
let key = [W, H, q.br, q.a, q.dx, q.dy, q.blink, q.puff, q.gape, inBill ? (glint ? 2 : 1) : 0].join('|');
if (q.wing || q.lift || q.lift2 || q.ruff || q.ears) key += '|' + JSON.stringify([q.wing, q.lift, q.lift2, q.ruff, q.ears]);
const bird = raven_memo(raven_cache.bird, key, () => {
const L = raven_bird(W, H, t, ox, q), idx = [], col = [];
for (let i = 0; i < W * H; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
return { idx, col };
});
const off = mv ? mv.by * W + mv.bx : 0, n = W * H;
for (let k = 0; k < bird.idx.length; k++) { const j = bird.idx[k] + off; if (j >= 0 && j < n) d[j] = bird.col[k]; }
}
if (mv && mv.fly) {
const f = mv.fly, px = raven_memo(raven_cache.fly, f.kind + (f.coin ? '|c' : ''), () => raven_flyer(f.kind, f.coin));
for (let k = 0; k < px.length; k += 3) { const x = f.x + px[k], y = f.y + px[k + 1]; if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = px[k + 2]; }
}
if (q.coin === 'fall') raven_fallCoin(out, W, H, ox, q);
if (mv && mv.spark) { const c = raven_scaleGeo(ox, q).coin; raven_spark(d, W, H, c[0] + 1, c[1] - 1); }
return out;
}
const raven_doorCache = new Map();
function raven_doorArt(W, H) {
const P = raven_P, WD = P.WOOD, C = P.BRASS, K = P.K, SV = P.SV, L = Layer(W, H), d = L.d;
const small = W < 160, pw = small ? 10 : 14, mid = Math.floor(W / 2), kick = Math.max(6, Math.round(H * 0.035)), bh = small ? 8 : 11;
const ledges = (H > 150 ? [0.13, 0.5, 0.8] : [0.18, 0.72]).map(f => Math.round(H * f - bh / 2));
const lockY = Math.round(H * (H > 150 ? 0.64 : 0.45));
for (let x = 0; x < W; x++) {
const xr = x - mid, pi = Math.floor(xr / pw), k = xr - pi * pw, tone = raven_h(pi * 7 + 3);
const kx = pi * pw + 3 + Math.floor(raven_h(pi * 13) * (pw - 6)), ky = Math.floor(raven_h(pi * 29 + 1) * H);
for (let y = 0; y < H; y++) {
let v = tone < 0.3 ? 3 : tone < 0.8 ? 4 : 5;
const g1 = 2 + Math.round((pw - 5) * raven_h(pi * 5 + 2) + Math.sin(y * 0.045 + pi * 1.7) * 1.2), g2 = g1 + 3 + Math.round(Math.sin(y * 0.07 + pi) * 0.8);
if (k === g1 || (k === g2 && Math.sin(y * 0.021 + pi * 3) > -0.2)) v -= 1;
else if (k === g1 + 1 && Math.sin(y * 0.033 + pi * 2) > 0.5) v += 1;
const kd = Math.hypot(x - kx, (y - ky) * 0.45);
if (kd < 1.8) v = 1; else if (kd < 3) v = 2; else if (kd < 4.6 && (k === g1 || k === g2 || Math.abs(Math.sin((y - ky) * 0.5)) > 0.75)) v -= 1;
if (k === 0) v = 0; else if (k === 1) v = Math.min(7, v + 2); else if (k === pw - 1) v = Math.max(1, v - 1);
const lx = (x - W * 0.42) / (W * 0.55), ly = (y - H * 0.3) / (H * 0.85), fall = lx * lx + ly * ly;
if (k > 1) {
if (fall > 1.12 || (fall > 1.02 && dith(x, y))) v -= 1;
if (fall > 2 || (fall > 1.88 && dith(x, y))) v -= 1;
if (fall < 0.15 || (fall < 0.19 && dith(x, y))) v += 1;
}
d[y * W + x] = WD[Math.max(0, Math.min(7, v))];
}
}
const stud = (x, y, n) => {   // a domed brass nail; every so often a tarnished one, or one gone
const t = raven_h(n * 37 + 11);
if (t < 0.07) { L.p(x, y, WD[1]).p(x + 1, y + 1, WD[2]); return; }
const B = t < 0.2 ? [C[0], C[1], C[1], C[2], C[2]] : C;
L.p(x - 1, y, B[2]).p(x, y, B[3]).p(x + 1, y, B[2]).p(x, y - 1, B[3]).p(x - 1, y - 1, B[4]).p(x + 1, y - 1, B[2]).p(x - 1, y + 1, B[1]).p(x, y + 1, B[1]).p(x + 1, y + 1, B[0]).p(x + 2, y + 1, WD[1]).p(x + 1, y + 2, WD[1]);
};
ledges.forEach((y0, li) => {
for (let x = 0; x < W; x++) {
const edge = Math.abs(x - W * 0.42) / (W * 0.6);
for (let j = 0; j < bh; j++) {
let c = j === 0 ? WD[edge > 0.8 ? 6 : 7] : j === 1 ? WD[6] : j === bh - 1 ? WD[1] : j === bh - 2 ? WD[3] : WD[(Math.sin(x * 0.06 + j * 1.9 + y0) > 0.8) ? 4 : edge > 0.85 && dith(x, j) ? 4 : 5];
if (j > 1 && j < bh - 2 && raven_h(x * 17 + y0 * 3 + j) < 0.04) c = WD[3];
d[(y0 + j) * W + x] = c;
}
if (y0 > 0) d[(y0 - 1) * W + x] = WD[1];
d[(y0 + bh) * W + x] = WD[0]; d[(y0 + bh + 1) * W + x] = WD[1];
if (dith(x, y0 + bh + 2)) d[(y0 + bh + 2) * W + x] = WD[2];
}
let n = li * 50;
for (let x = mid % pw + Math.floor(pw / 2) - pw; x < W; x += pw) if (x > 2 && x < W - 3) { stud(x, y0 + 3, n++); if (!small) stud(x, y0 + bh - 4, n++); }
});
for (const [sx, sy] of [[mid + pw * 1.6, ledges[0] + bh + Math.round(H * 0.08)], [mid - pw * 3.3, lockY + Math.round(H * 0.1)]]) {
for (let i = 0; i < 3; i++) for (let j = 0; j < (small ? 7 : 10); j++) {
const x = Math.round(sx + i * 2 + j * 0.45), y = Math.round(sy + j + i);
if (x < 1 || x >= W - 1 || y >= H) continue;
d[y * W + x] = WD[1]; d[y * W + x + 1] = WD[6];
}
}
for (let x = 0; x < W; x++) for (let j = 0; j < kick; j++) {
const y = H - kick + j;
d[y * W + x] = j === 0 ? C[0] : j === 1 ? C[4] : j === 2 ? C[3] : j === kick - 1 ? C[0] : j === kick - 2 ? C[1] : ((x + j * 3) % 23 === 0 ? C[3] : C[2]);
}
for (let x = 6; x < W - 4; x += 16) { L.p(x, H - kick + 3, C[1]).p(x - 1, H - kick + 3, C[4]); }
for (let x = 0; x < W; x++) { d[(H - kick - 1) * W + x] = WD[0]; if (dith(x, 1)) d[(H - kick - 2) * W + x] = WD[1]; }
{
const lw = small ? 13 : 17, lh = small ? 19 : 25, x0 = mid - Math.floor(lw / 2), y0 = lockY - Math.floor(lh / 2), hw = lw / 2;
const inside = (x, y) => { const u = (x + 0.5 - hw) / hw, v = (y + 0.5) / lh; return v < 0.25 ? u * u + ((0.25 - v) / 0.25) ** 2 * 0.55 < 1 : Math.abs(u) < 1 - Math.max(0, (v - 0.62) / 0.38) * 0.85 && v < 1; };
for (let y = -1; y <= lh; y++) for (let x = -1; x <= lw; x++) {
if (!inside(x, y)) { if (inside(x - 1, y - 1) && x > 0 && y > 0) L.p(x0 + x, y0 + y, WD[0]); continue; }
const e = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
const e2 = !inside(x - 2, y) || !inside(x + 2, y) || !inside(x, y - 2) || !inside(x, y + 2);
const lit = !inside(x - 1, y) || !inside(x, y - 1);
let c = e ? (lit ? C[4] : C[0]) : e2 ? (lit ? C[3] : C[1]) : C[2];
if (!e && !e2 && (!inside(x - 3, y) || !inside(x + 3, y) || !inside(x, y - 3) || !inside(x, y + 3))) c = C[1];   // engraved line
if (!e && !e2 && c === C[2] && (x * 3 + y * 5) % 11 === 0) c = C[3];
L.p(x0 + x, y0 + y, c);
}
for (const [x, y] of [[3, 4], [lw - 4, 4]]) L.p(x0 + x, y0 + y, C[4]).p(x0 + x + 1, y0 + y + 1, C[0]).p(x0 + x + 1, y0 + y, C[1]);
const kx = mid, ky = y0 + Math.floor(lh * 0.36);
L.rect(kx - 1, ky - 1, 3, 3, '#080506').rect(kx, ky + 2, 1, 3, '#080506').p(kx - 1, ky - 2, C[1]).p(kx + 1, ky - 2, C[1]);
for (let j = 0; j < (small ? 9 : 12); j++) L.p(kx, ky + j, j % 3 === 2 ? C[2] : C[3]).p(kx + 1, ky + j, C[0]);
const by = ky + (small ? 12 : 15), br = small ? 2.6 : 3.4;
L.rect(kx - 1, by - br - 2, 3, 1, C[3]).p(kx + 2, by - br - 2, C[0]);
for (let a = 0; a < 6.283; a += 0.06) {
const x = Math.round(kx + 0.5 + Math.sin(a) * br - 0.5), y = Math.round(by + Math.cos(a + 3.14159) * br);
L.p(x, y, Math.sin(a) < -0.3 || Math.cos(a) > 0.5 ? C[4] : Math.sin(a) > 0.4 ? C[1] : C[3]);
}
for (let a = 0.3; a < 2.8; a += 0.1) L.p(Math.round(kx + 1 + Math.sin(a) * (br + 1)), Math.round(by + 1 - Math.cos(a) * (br + 1)), WD[1]);
L.p(kx + 2, by + br + 1, P.CORD[2]).p(kx + 3, by + br + 2, P.CORD[1]).p(kx + 3, by + br + 3, P.CORD[2]).p(kx + 2, by + br + 4, P.CORD[1]);
}
{
const rx = mid, r = small ? 3.5 : 5, ry = H - kick - r - 3;
L.rect(rx - 2, H - kick - 3, 5, 3, C[1]).p(rx - 2, H - kick - 3, C[3]).p(rx + 2, H - kick - 1, C[0]);
for (let a = 0.3; a < 2.9; a += 0.1) L.p(Math.round(rx + 1 + Math.sin(a) * (r + 1)), Math.round(ry + 1 - Math.cos(a) * (r + 1) * 1.1), WD[0]);
for (let a = 0; a < 6.283; a += 0.06) {
const x = Math.round(rx + Math.sin(a) * r), y = Math.round(ry - Math.cos(a) * r * 1.1);
L.p(x, y, Math.cos(a) > 0.3 && Math.sin(a) < 0.2 ? C[4] : Math.sin(a) > 0.3 ? C[1] : C[3]);
}
}
{
const fx = mid - pw * 2, fy = ledges[0] + bh + 2, n = small ? 12 : 17;
for (let i = 0; i < n; i++) {
const x = fx + Math.round(i * 0.5), y = fy + i, w2 = i < 2 ? 0 : i < n - 3 ? 2 : 1;
for (let j = -w2; j <= w2; j++) L.p(x + j, y, j === -w2 ? SV[1] : j === w2 ? K[0] : (i + j) % 4 === 0 ? K[1] : K[3]);
if (i >= 2 && i < n - 1) L.p(x, y, i < 4 ? '#6a6070' : K[4]);
if (w2) L.p(x + w2 + 1, y + 1, WD[1]);
}
}
return L;
}
function door_raven(W, H, p) {
p = Math.max(0, Math.min(1, p));
const key = W + '|' + H;
let art = raven_doorCache.get(key);
if (!art) { if (raven_doorCache.size > 8) raven_doorCache.clear(); art = raven_doorArt(W, H); raven_doorCache.set(key, art); }
let edge;
if (p < 0.1) edge = H - (p > 0.02 && p < 0.08 ? Math.round(Math.max(3, H * 0.02) * Math.sin(Math.PI * (p - 0.02) / 0.06)) : 0);
else { const e = (p - 0.1) / 0.9; edge = Math.round(H * (1 - e) * (1 - e)); }
const L = Layer(W, H), d = L.d, ad = art.d, off = (H - edge) * W;
for (let i = 0, n = edge * W; i < n; i++) d[i] = ad[i + off];
if (edge > 0 && edge < H) {   // its shadow on the screen below, a solid row then a dithered one
for (let x = 0; x < W; x++) { d[edge * W + x] = '#07050a'; if (edge + 1 < H && dith(x, edge + 1)) d[(edge + 1) * W + x] = '#07050a'; }
}
return L;
}
const raven_VEL = ['#08110d', '#0d1a14', '#13241b', '#1a3124', '#244232', '#335a44'];
function raven_grain(x, y, s) { return Math.sin(y * 0.19 + Math.sin(x * 0.7 + s) * 1.4 + s * 2.3); }
function kit_raven() {
const P = raven_P, WD = P.WOOD, C = P.BRASS, V = raven_VEL, INK = '#231c2c';
const stud = (L, x, y, big) => {
L.p(x, y, C[3]).p(x + 1, y, C[2]).p(x, y + 1, C[1]).p(x + 1, y + 1, C[0]);
if (big) L.p(x - 1, y, C[2]).p(x, y - 1, C[4]).p(x - 1, y + 1, C[1]);
};
const wall = Layer(48, 48);
for (let x = 0; x < 48; x++) for (let y = 0; y < 48; y++) {
const pi = Math.floor(x / 12), k = x % 12, jy = (pi * 19 + 7) % 48, tone = [2, 3, 2, 2][pi];
let v = tone;
const wob = Math.round(Math.sin((y + pi * 13) * 0.1309 * (1 + (pi & 1))) * 0.9);
if (k === 4 + (pi % 3) + wob || k === 8 + wob - (pi & 1) && (y + pi * 7) % 48 > 14) v = tone - 1;
else if (k === 6 + wob && (y + pi * 5) % 48 < 20) v = tone + 1;
if (k === 0) v = 0; else if (k === 1) v = tone + 1; else if (k === 11) v = 1;
if (y === jy && k > 0) v = 0; else if (y === (jy + 1) % 48 && k > 0) v = Math.min(4, tone + 1);
wall.p(x, y, WD[Math.max(0, v)]);
}
for (let pi = 0; pi < 4; pi++) { const jy = (pi * 19 + 7) % 48, x = pi * 12 + 3; for (const xx of [x, x + 6]) wall.p(xx, (jy + 3) % 48, C[1]).p(xx + 1, (jy + 3) % 48, WD[1]).p(xx, (jy + 2) % 48, C[2]); }
const trim = Layer(32, 10);
for (let x = 0; x < 32; x++) {
const col = [WD[1], WD[6], WD[5], WD[4], WD[3], C[3], C[1]];
col.forEach((c, y) => trim.p(x, y, y === 3 && raven_grain(x, 3, 1) > 0.8 ? WD[3] : c));
if (x % 2 === 0) trim.p(x, 5, C[x % 8 === 0 ? 4 : 3]);
const sc = 1.6 * Math.sin(Math.PI * ((x + 0.5) % 16) / 16), bottom = 7 + Math.round(sc);
for (let y = 7; y < 10; y++) if (y <= bottom + 1) trim.p(x, y, y === 7 ? V[4] : y > bottom ? V[1] : V[3]);
}
for (const x of [4, 20]) stud(trim, x, 2, false);
const shelf = Layer(32, 12);
for (let x = 0; x < 32; x++) {
const g = raven_grain(x, 0, 3);
const rows = [WD[7], WD[6], WD[5], WD[5], WD[2], g > 0.7 ? WD[3] : WD[4], g < -0.8 ? WD[3] : WD[4], WD[4], C[3], C[1], WD[0], WD[1]];
rows.forEach((c, y) => shelf.p(x, y, c));
if ((x * 7) % 11 === 0) shelf.p(x, 2, WD[6]);
shelf.p(x, 11, x % 2 ? WD[2] : WD[1]);
}
for (const x of [7, 23]) shelf.p(x, 8, C[4]).p(x + 1, 8, C[2]);
const tray = on => {
const n = 26, L = Layer(n, n);
for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
const e = Math.min(x, y, n - 1 - x, n - 1 - y);
let c;
if (e === 0) c = on ? C[0] : WD[0];
else if (e <= 3) {   // the frame, lit from the upper left
const top = y === e && y <= x && y <= n - 1 - x, left = x === e && x <= y && x <= n - 1 - y;
if (on) c = top || left ? (e === 1 ? C[4] : C[3]) : (e === 1 ? C[1] : C[2]);
else c = top ? (e === 1 ? WD[6] : WD[5]) : left ? WD[4] : (e === 1 ? WD[2] : WD[3]);
if (!on && e === 2 && raven_grain(x, y, 5) > 0.85) c = WD[2];
} else if (e === 4) c = on ? C[3] : C[1];                                  // a brass fillet
else if (e === 5) c = y === 5 || x === 5 ? V[0] : (on ? V[3] : V[2]);      // the velvet falls into shadow at the top
else c = on ? V[2] : V[1];
L.p(x, y, c);
}
for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [n - 1, 0, -1, 1], [0, n - 1, 1, -1], [n - 1, n - 1, -1, -1]]) {
for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i < 3 || j < 3) {
const c = (i === 0 || j === 0) ? C[0] : (sy > 0 ? j === 1 : j === 2) || (sx > 0 ? i === 1 : i === 2) ? C[4] : C[2];
L.p(cx + sx * i, cy + sy * j, (i === 0 && j === 0) ? C[0] : c);
}
L.p(cx + sx * 1, cy + sy * 1, C[1]);
}
return { L, cut: 8 };
};
const tag = Layer(16, 12);
for (let y = 0; y < 12; y++) for (let x = 0; x < 16; x++) {
const clip = x < 4 && (y < 3 - x || y > 8 + x);
if (clip) continue;
const edge = x === 0 || y === 0 || x === 15 || y === 11 || (x < 4 && (y === 3 - x || y === 8 + x));
let c = edge ? C[0] : y === 1 ? C[4] : y >= 9 ? C[1] : y === 8 ? C[2] : C[3];
if (!edge && x === 1) c = C[2];
tag.p(x, y, c);
}
tag.p(2, 5, '#140c06').p(2, 6, '#140c06').p(3, 5, C[1]).p(3, 6, C[4]).p(1, 5, C[1]);
tag.p(0, 4, P.CORD[2]).p(0, 7, P.CORD[1]);
const cs = Layer(48, 48);
for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) {
const e = Math.min(x, y, 47 - x, 47 - y);
let c;
if (e === 0) c = WD[0];
else if (e <= 4) c = (y === e && y <= Math.min(x, 47 - x)) ? (e === 1 ? WD[6] : WD[5]) : (x === e && x <= y) ? WD[4] : (e === 1 ? WD[1] : WD[3]);
else if (y <= 15) c = y === 5 ? WD[1] : y === 15 ? C[1] : y === 14 ? C[3] : y === 6 ? WD[3] : (raven_grain(x, y, 7) > 0.8 ? WD[1] : WD[2]);   // the nameboard
else if (e === 5) c = C[2];
else {
c = y === 16 || x === 6 ? V[0] : V[1];                                   // velvet behind the glass
const r = (x + y) % 16;
if (y > 17 && (r === 3 || r === 5)) c = mix(c, '#9ab0c8', 0.1);         // faint streaks on the glass
}
cs.p(x, y, c);
}
for (const [cx, cy, sx, sy] of [[0, 0, 1, 1], [47, 0, -1, 1], [0, 47, 1, -1], [47, 47, -1, -1]]) {
for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
if (!((i < 3 && j < 12 - i) || (j < 3 && i < 12 - j))) continue;   // an L-shaped brass strap round each corner
const lit = sy > 0 ? (j === 1 && i > 0) || (i === 1 && sx > 0 && j > 0) : (i === 1 && sx > 0 && j > 0);
let c = i === 0 || j === 0 ? C[0] : lit ? C[4] : (i === 2 || j === 2) ? C[1] : C[2];
if ((i === 11 - j) && (i < 3 || j < 3)) c = C[0];
cs.p(cx + sx * i, cy + sy * j, c);
}
stud(cs, cx + sx * 8 - (sx < 0 ? 1 : 0), cy + sy * 1 - (sy < 0 ? 1 : 0), false); stud(cs, cx + sx * 1 - (sx < 0 ? 1 : 0), cy + sy * 8 - (sy < 0 ? 1 : 0), false);
}
for (const x of [20, 27]) stud(cs, x, 2, false);
const panel = Layer(48, 48);
for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) {
const e = Math.min(x, y, 47 - x, 47 - y);
let c;
if (e === 0) c = WD[0];
else if (e <= 4) c = (y === e && y <= Math.min(x, 47 - x)) ? (e === 1 ? WD[6] : WD[5]) : (x === e && x <= y && x <= 47 - y) ? WD[4] : (e === 1 ? WD[1] : WD[3]);
else if (e === 5) c = (x === 5 || y === 5) && e === 5 ? C[3] : C[1];
else if (e === 6) c = y === 6 || x === 6 ? V[0] : V[1];
else c = V[1];
if (e > 1 && e <= 3 && raven_h(x * 31 + y * 17) < 0.05) c = WD[2];
panel.p(x, y, c);
}
for (const [x, y] of [[2, 2], [44, 2], [2, 44], [44, 44], [22, 2], [22, 44], [2, 22], [44, 22]]) stud(panel, x, y, false);
const tabL = on => {
const L = Layer(24, 17);
for (let y = 0; y < 17; y++) for (let x = 0; x < 24; x++) {
if ((y === 0 && (x < 2 || x > 21)) || (y === 1 && (x < 1 || x > 22))) continue;
const edge = y === 0 || x === 0 || x === 23 || (y === 1 && (x === 1 || x === 22));
let c;
if (on) c = edge ? C[0] : y === 1 || (y === 2 && x > 1 && x < 22) ? C[4] : x === 1 ? C[4] : x === 22 ? C[1] : y >= 15 ? C[2] : C[3];
else c = edge ? WD[0] : y === 1 || y === 2 ? WD[6] : x === 1 ? WD[5] : x === 22 ? WD[2] : y >= 15 ? WD[2] : (raven_grain(x, y, 13) > 0.85 ? WD[2] : WD[3]);
L.p(x, y, c);
}
if (on) stud(L, 3, 4, false), stud(L, 19, 4, false);
return { L, cut: [6, 6, 4, 6] };
};
const btn = Layer(24, 18);
for (let y = 0; y < 18; y++) for (let x = 0; x < 24; x++) {
if ((x === 0 || x === 23) && (y === 0 || y === 17)) continue;
const edge = x === 0 || x === 23 || y === 0 || y === 17;
let c = edge ? C[0] : y === 1 ? C[4] : y >= 14 ? (y === 16 ? C[0] : C[1]) : y === 13 ? C[2] : x === 1 ? C[4] : x === 22 ? C[2] : C[3];
btn.p(x, y, c);
}
for (const [x, y] of [[3, 3], [19, 3], [3, 10], [19, 10]]) btn.p(x, y, C[1]).p(x + 1, y, C[2]).p(x, y - 1, C[4]);
return {
wall: { L: wall, cut: 0 }, trim: { L: trim, cut: 0 }, shelf: { L: shelf, cut: 0 },
slot: tray(false), slotOn: tray(true), tag: { L: tag, cut: [3, 3, 3, 5] },
case: { L: cs, cut: 16 }, panel: { L: panel, cut: 14 }, tab: tabL(false), tabOn: tabL(true), btn: { L: btn, cut: [5, 6, 6, 6] },
col: { text: '#efe4d2', dim: '#b9aa8c', title: '#e8c070', price: INK, tab: '#d8c8a8', tabOn: INK, btn: INK, accent: '#8ea0d6' },
};
}
const home_raven_MIX = new Map();
function home_raven_mx(a, b, t) {
let m = home_raven_MIX.get(b);
if (!m) { m = new Map(); home_raven_MIX.set(b, m); }
let arr = m.get(a);
if (!arr) { if (m.size > 20000) m.clear(); arr = []; m.set(a, arr); }
const ti = Math.round(t * 100);
let v = arr[ti];
if (v === undefined) v = arr[ti] = mix(a, b, ti / 100);
return v;
}
function home_raven_cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function home_raven_geo(W, H) {
const cl = home_raven_cl, nar = W < 170, R = nar ? 18 : 23;
const fh = cl(Math.round(H * 0.13), 16, 36), fy = H - fh;                                  // floor line
const wx = cl(Math.round(W * 0.135), R + 13, 66), wy = cl(Math.round(H * 0.31), R + 24, 98);   // the window
const sl = 0.62, hk = Math.hypot(1, sl), gy0 = wy + sl * wx - (R + 10) * hk;               // gable edge y = gy0 - sl*x
const gN = Math.round(gy0 * 0.5), wN = nar ? 8 : 11, dN = (gy0 - gN) / hk;                   // the near rafter
const yc = Math.max(6, Math.round(gN * 0.36)), pw = nar ? 4 : 7;                              // collar top, post width
const vx = W / 2, vy = wy;                                                                   // vanishing point
const py = fy + Math.round(fh * 0.55), px = Math.round(wx + 0.3 * (py - wy));                // the moon's pool
const prx = Math.round(R * 1.3), pry = Math.max(4, Math.round(fh * 0.28));
const cw = nar ? 40 : 52, cx0 = pw + 4, ct = Math.max(wy + R + 20, fy - 88);                 // drawer cabinet
let dw = nar ? 50 : 64; const dx1 = W - pw - 4;                                              // counting desk
let dx0 = dx1 - dw;
if (dx0 < cx0 + cw + 6) { dx0 = cx0 + cw + 6; dw = dx1 - dx0; }
const dt = fy - (nar ? 26 : 30);
const kx = wx + R - 3, kt = wy - Math.round(R * 0.62), kb = kt + (nar ? 24 : 30);              // the cage
const st = dt - (nar ? 40 : 46), st2 = st - (nar ? 32 : 38);                                 // shelves
const cfx = dx1 - 10, cfy = dt - 12;                                                         // the candle's wick
return { W, H, nar, R, fh, fy, wx, wy, sl, hk, gy0, gN, wN, dN, yc, pw, vx, vy, px, py, prx, pry, cw, cx0, ct, dw, dx0, dx1, dt, kx, kt, kb, st, st2, cfx, cfy };
}
function home_raven_roofAt(g, x, y) {
const a = y < g.gy0 - g.sl * x, b = y < g.gy0 - g.sl * (g.W - 1 - x);
if (a && b) return x * 2 < g.W - 1 ? -1 : 1;
return a ? -1 : b ? 1 : 0;
}
function home_raven_roofD(g, x, y, s) { return (g.gy0 - g.sl * (s < 0 ? x : g.W - 1 - x) - y) / g.hk; }
function home_raven_shell(L, g) {
const P = raven_P, WL = P.WALL, RF = P.ROOF, BM = P.BEAM, WD = P.WOOD, W = g.W, H = g.H, d = L.d, sl = g.sl, hk = g.hk;
const rafters = [[0.07, 1.4], [0.17, 1.8], [0.3, 2.4], [0.47, 3.2], [0.7, 4.2]], nr = rafters.length;
const rcL = home_raven_mx(BM[4], '#8c9ccc', 0.15), rcR = home_raven_mx(BM[4], P.WARM, 0.1);
const cCol = new Int32Array(W), cK = new Int32Array(W), cJo = new Int32Array(W), cTone = new Float64Array(W), cKy = new Int32Array(W);
for (let x = 0; x < W; x++) { const col = Math.floor(x / 9); cCol[x] = col; cK[x] = x - col * 9; cJo[x] = ((col * 37) & 31) * 3; cTone[x] = raven_h(col * 7 + 1); cKy[x] = Math.floor(raven_h(col * 29 + 3) * 300); }
for (let y = 0; y < g.fy; y++) {
const aL = (g.gy0 - y) / sl, aR = W - 1 - aL, sL = (g.gy0 - y + 2) / sl, sR = W - 1 - sL;
for (let x = 0; x < W; x++) {
const i = y * W + x;
let s = x < aL ? -1 : 0;
if (x > aR) s = s && x * 2 < W - 1 ? -1 : 1;
if (s) {
const dd = (g.gy0 - sl * (s < 0 ? x : W - 1 - x) - y) / hk, f = dd / g.dN;
if (f >= 1) { d[i] = RF[0]; continue; }
const ang = Math.atan2(y + 0.5 - g.vy, x + 0.5 - g.vx), r = ((ang * 15) % 1 + 1) % 1;
let v = f < 0.12 ? 3 : f < 0.4 ? 2 : f < 0.75 ? 1 : 0, c = WL[v];
if (r < 0.07) c = RF[v > 1 ? 1 : 0];
else if (r > 0.5 && r < 0.56 && v > 0) c = WL[v - 1];
for (let q = 0; q < nr; q++) {
const w = rafters[q][1], e = dd - rafters[q][0] * g.dN;
if (e >= -1 && e < 0) c = RF[0];                                     // the shadow a rafter throws toward the gable
else if (e >= 0 && e < w) c = e < 1 ? (s < 0 ? rcL : rcR) : e < w - 1 ? BM[3] : BM[2];
}
if (dd < 1.6) c = BM[1];                                               // the gable's top board, in shadow
d[i] = c;
continue;
}
const col = cCol[x], k = cK[x], tone = cTone[x], rj = (y + cJo[x]) % 46;
const ex = x + 0.5 - g.wx, ey = (y + 0.5 - g.wy) * 0.85, cx = x - g.cfx, cy = (y - g.cfy) * 1.3;
const dm = Math.sqrt(ex * ex + ey * ey) - g.R, dc = Math.sqrt(cx * cx + cy * cy);
let v = 1;
if (dm < 8 || (dm < 10 && dith(x, y))) v = 3; else if (dm < 28 || (dm < 32 && dith(x, y))) v = 2;
if (dc < 36 || (dc < 40 && dith(x, y))) v = Math.max(v, 3); else if (dc < 74 || (dc < 80 && dith(x, y))) v = Math.max(v, 2);
if (tone < 0.22 && v > 0) v--;
let c = WL[v];
if (k === 0) c = WL[Math.max(0, v - 2)];
else if (k === 1) c = tone > 0.45 ? WL[v + 1] : WL[v];
else if (rj === 0) c = WL[Math.max(0, v - 1)];
else if (rj === 3 && (k === 3 || k === 7) && (col & 1)) c = WL[v + 1];
else if (k === 5 && rj > 6 && rj < 40 && raven_h(col * 13 + Math.floor(y / 6)) < 0.25) c = WL[Math.max(0, v - 1)];
if (tone > 0.6) {
const kx2 = x - col * 9 - 4.5, ky2 = (y - cKy[x]) * 0.5, kd = kx2 * kx2 + ky2 * ky2;
if (kd < 1.7 || (kd < 4.8 && dith(x, y))) c = WL[Math.max(0, v - 1)];
}
if (x < sL || x > sR) c = WL[Math.max(0, v - 1)];                         // shadow under the roof's edge
d[i] = c;
}
}
for (let x = 0; x < W; x++) { d[(g.fy - 4) * W + x] = WD[3]; d[(g.fy - 3) * W + x] = WD[2]; d[(g.fy - 2) * W + x] = WD[2]; d[(g.fy - 1) * W + x] = WD[1]; }
const bw = 12;
for (let y = g.fy; y < H; y++) {
const sc = (y + 0.5 - g.vy) / (g.fy - g.vy);
for (let x = 0; x < W; x++) {
const u = g.vx + (x + 0.5 - g.vx) / sc, u1 = g.vx + (x - 0.5 - g.vx) / sc, bi = Math.floor(u / bw);
let c = raven_h(bi * 7 + 3) < 0.35 ? WD[3] : WD[2];
if (bi !== Math.floor(u1 / bw)) c = WD[0];
else {
const jy = g.fy + 3 + Math.floor(raven_h(bi * 13 + 5) * (g.fh - 6));
if (y === jy) c = WD[1];
else if (y === jy + 1 && raven_h(bi) < 0.5) c = WD[4];
else if (raven_h(x * 31 + y * 7) < 0.012) c = WD[1];
}
if (y === g.fy) c = WD[0]; else if (y === g.fy + 1 && c !== WD[0]) c = WD[1];
d[y * W + x] = c;
}
}
}
function home_raven_window(L, g, info) {
const P = raven_P, BM = P.BEAM, W = g.W, { wx, wy, R } = g, d = L.d, C = P.BRASS;
const mx = wx - Math.round(R * 0.3), my = wy - Math.round(R * 0.4), mr = g.nar ? 4.5 : 5.5;
info.moon = [mx, my, mr];
const rl = new Map();
for (let x = wx - R; x <= wx + R; x++) {
const u = (x - wx) / R;
let h = 0.42 - 0.08 * Math.abs(Math.sin(u * 7.3)) - (u > -0.15 && u < 0.35 ? 0.12 - Math.abs(u - 0.1) * 0.5 : 0);
if (u > -0.62 && u < -0.5) h = 0.42 - 0.62 * (1 - Math.abs(u + 0.56) / 0.06);                   // the spire
if (u > -0.66 && u < -0.46 && h > 0.26) h = Math.min(h, 0.28);
if (u > 0.52 && u < 0.62) h = Math.min(h, 0.16 + (u - 0.52) * 0.6);                              // the leaning tower
if (Math.abs(u - 0.28) < 0.03 || Math.abs(u + 0.2) < 0.025) h = Math.min(h, 0.2);                 // chimneys
rl.set(x, wy + Math.round(h * R));
}
info.sky = new Map(); info.stars = [];
for (let y = wy - R - 5; y <= wy + R + 5; y++) for (let x = wx - R - 5; x <= wx + R + 5; x++) {
if (x < 0 || y < 0 || x >= W) continue;
const dd = Math.hypot(x + 0.5 - wx, y + 0.5 - wy), i = y * W + x;
if (dd <= R) {
const dm = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
let s = dm < mr + 3 ? 4 : dm < mr + 8 ? 3 : dm < mr + 16 ? 2 : 1;
if ((dm >= mr + 8 && dm < mr + 9.5 && dith(x, y)) || (dm >= mr + 16 && dm < mr + 17.5 && dith(x, y))) s++;
if (y > wy + R * 0.2) s = Math.max(s, 2);
let c = P.SKY[s];
if (s <= 2 && dm > mr + 5 && raven_h(x * 911 + y * 77) < 0.035) { c = P.STAR[raven_h(x + y * 3) < 0.3 ? 2 : 1]; info.stars.push(i); }
if (dm <= mr) {   // a gibbous moon, the dark limb on the right, a few seas
const sh = Math.hypot(x + 0.5 - (mx - mr * 0.7), y + 0.5 - (my - mr * 0.2)) > mr * 1.55;
c = sh ? P.MOON[0] : dm > mr - 1 ? P.MOON[2] : P.MOON[3];
const lx = x - mx, ly = y - my;
if (!sh && ((lx === -3 && ly === -1) || (lx === -2 && ly === -2) || (lx === -2 && ly === -1) || (lx === -1 && ly === -2) || (lx === 0 && ly === 1) || (lx === 1 && ly === 1) || (lx === 1 && ly === 2))) c = dm > mr - 1 ? P.MOON[1] : home_raven_mx(P.MOON[1], P.MOON[3], 0.4);
}
const top = rl.get(x);
if (y >= top) {
c = y === top ? P.CITY[2] : P.CITY[y - top < 3 ? 1 : 0];
if ((x - wx === 6 && y === top + 4) || (x - wx === -9 && y === top + 6) || (x - wx === 14 && y === top + 3)) c = '#b07a38';
if (x - wx === -15 && y === top + 9) c = '#7a5228';
}
d[i] = c; info.sky.set(i, c);
} else if (dd <= R + 4) {
const ang = Math.atan2(y + 0.5 - wy, x + 0.5 - wx), ca = Math.cos(ang), sa = Math.sin(ang);
let c = dd > R + 3.1 ? BM[0] : dd < R + 1 ? (ca < -0.3 || sa < -0.6 ? BM[4] : BM[1]) : (ca > 0.4 ? BM[3] : BM[2]);
d[i] = c;
}
}
for (const a of [0.785, 2.356, 3.927, 5.498]) { const x = Math.round(wx + Math.cos(a) * (R + 2)), y = Math.round(wy + Math.sin(a) * (R + 2)); L.p(x, y, C[1]).p(x, y - 1, C[2]); }
for (let i = -R; i <= R; i++) if (Math.abs(i) < R - 0.5) {
for (const [x, y, c] of [[wx - 1, wy + i, BM[1]], [wx, wy + i, BM[2]], [wx + i, wy - 1, BM[2]], [wx + i, wy, BM[1]]]) { const k = y * W + x; d[k] = c; info.sky.delete(k); }
}
const sy = wy + R + 5;
L.rect(wx - R + 2, sy, 2 * R - 3, 1, BM[4]).rect(wx - R + 2, sy + 1, 2 * R - 3, 2, BM[2]).rect(wx - R + 2, sy + 3, 2 * R - 3, 1, BM[0]);
const PA = P.PAPER, kx = wx - 9, ky = sy - 4;
for (const [dx, dy, c] of [[1, 0, PA[4]], [2, 0, PA[5]], [3, 0, PA[5]], [0, 1, PA[3]], [1, 1, P.K[0]], [2, 1, PA[5]], [3, 1, PA[5]], [4, 1, PA[4]], [5, 1, PA[4]], [6, 1, PA[3]], [7, 2, PA[3]], [8, 2, PA[2]],
[0, 2, PA[2]], [1, 2, PA[4]], [2, 2, PA[4]], [3, 2, PA[3]], [4, 2, PA[3]], [5, 2, PA[3]], [6, 2, PA[2]], [1, 3, PA[2]], [3, 3, PA[2]], [4, 3, PA[1]], [5, 3, PA[1]]]) L.p(kx + dx, ky + dy, c);
const W2 = P.WAX, cx = wx + 8;
L.rect(cx, sy - 5, 3, 5, W2[1]).p(cx, sy - 5, W2[2]).p(cx + 1, sy - 5, W2[2]).p(cx - 1, sy - 1, W2[1]).p(cx + 3, sy - 2, W2[0]).p(cx + 1, sy - 6, P.WOOD[0]);
info.glints.push([wx - R + 4, sy, 0]);
}
function home_raven_book(L, x0, y0, w, h, col, P, gilt) {
L.rect(x0, y0, w, h, col[1]).rect(x0, y0, w, 1, col[2]).rect(x0, y0 + h - 1, w, 1, col[0]).rect(x0, y0, 1, h, col[0]);
L.rect(x0 + w - 3, y0 + 1, 2, Math.max(1, h - 2), P.PAPER[3]).p(x0 + w - 2, y0 + 1, P.PAPER[4]).rect(x0 + w - 1, y0, 1, h, col[0]);
if (gilt) for (const bx of [3, 5, w - 8]) if (bx > 0 && bx < w - 3) L.rect(x0 + bx, y0 + 1, 1, Math.max(1, h - 2), P.GOLD[h > 3 ? 1 : 0]);
}
function home_raven_left(L, g, info) {
const P = raven_P, WD = P.WOOD, C = P.BRASS, x0 = g.cx0, w = g.cw, top = g.ct, bot = g.fy;
const rows = Math.floor((bot - top - 3 - 6) / 7), cols = Math.floor((w - 2) / 10);
if (rows >= 2) {
L.rect(x0, top + 3, w, bot - top - 3, WD[1]).rect(x0 + w - 1, top + 3, 1, bot - top - 3, WD[3]).rect(x0, top + 3, 1, bot - top - 3, WD[0]);
L.rect(x0 - 2, top, w + 4, 3, WD[4]).rect(x0 - 2, top, w + 4, 1, WD[5]).rect(x0 - 2, top + 2, w + 4, 1, WD[2]);
const open = [[Math.floor(rows * 0.3), cols - 2], [Math.floor(rows * 0.7), 1]];
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
const dx = x0 + 1 + c * 10, dy = top + 4 + r * 7, op = open.findIndex(([a, b]) => a === r && b === c), oy = op >= 0 ? 1 : 0;
if (oy) L.rect(dx, dy, 9, 2, '#080506');
L.rect(dx, dy + oy, 9, 6, (r + c) % 3 ? WD[3] : WD[2]).rect(dx, dy + oy, 9, 1, WD[4]).rect(dx, dy + 5 + oy, 9, 1, WD[1]).rect(dx + 8, dy + oy, 1, 6, WD[4]);
L.rect(dx + 3, dy + 1 + oy, 3, 1, home_raven_mx(P.PAPER[2], WD[2], 0.35));
L.rect(dx + 3, dy + 3 + oy, 2, 1, C[0]).p(dx + 4, dy + 3 + oy, C[1]);
if ((r * 5 + c) % 7 === 3) info.glints.push([dx + 4, dy + 3 + oy, 0]);
if (op === 0) { L.rect(dx + 2, dy - 1, 2, 2, P.IRON[2]).p(dx + 4, dy - 2, P.IRON[3]).p(dx + 5, dy - 1, C[2]); info.glints.push([dx + 5, dy - 1, 0]); }
if (op === 1) { const T = P.TILE; L.rect(dx + 2, dy - 4, 5, 5, T[1]).rect(dx + 2, dy - 4, 4, 4, T[0]).p(dx + 3, dy - 3, P.INK).p(dx + 4, dy - 3, P.INK).p(dx + 3, dy - 2, P.INK).p(dx + 3, dy - 1, P.INK); }
}
L.rect(x0 - 1, bot - 5, w + 2, 2, WD[4]).rect(x0 - 1, bot - 5, w + 2, 1, WD[5]).rect(x0, bot - 3, w, 3, WD[1]).rect(x0 + 2, bot - 3, 4, 3, WD[3]).rect(x0 + w - 6, bot - 3, 4, 3, WD[3]);
const by = top - 1;
home_raven_book(L, x0 + 1, by - 3, 22, 4, P.RED, P, true);
home_raven_book(L, x0 + 3, by - 6, 19, 3, P.TAN, P, true);
home_raven_book(L, x0 + 0, by - 10, 21, 4, P.GRN, P, true);
home_raven_book(L, x0 + 4, by - 13, 16, 3, P.LEATHER, P, false);
const jx = x0 + w - 10, jb = by;
L.rect(jx - 6, jb - 1, 13, 2, WD[3]).rect(jx - 6, jb - 1, 13, 1, WD[5]);
for (let i = 0; i < 12; i++) { const y = jb - 2 - i, f = Math.max(0, Math.min(1, (i - 2) / 10)); L.p(jx + (i > 6 ? Math.round((i - 6) * 0.2) : 0), y, i < 2 ? P.K[0] : i % 3 === 0 ? P.SV[0] : P.K[3]); if (i > 1 && i < 10) { L.p(jx - 1, y, P.K[2]); L.p(jx + 1, y, i > 4 ? P.SV[1] : P.K[3]); } }
for (let i = 0; i < 15; i++) {   // the glass: just its edges, catching the moon
const y = jb - 2 - i, hw = i < 10 ? 5 : Math.round(5 * Math.sqrt(Math.max(0, 1 - ((i - 9) / 6) ** 2)));
if (i === 14) { for (let x = -2; x <= 2; x++) L.p(jx + x, y, '#4a5468'); continue; }
L.p(jx - hw, y, i > 6 ? '#7c8aa6' : '#4a5468'); L.p(jx + hw, y, '#323a4c');
}
L.p(jx - 3, jb - 13, '#a6bce2').p(jx - 4, jb - 11, '#a6bce2').p(jx - 4, jb - 10, '#7c8aa6');
info.glints.push([jx - 3, jb - 13, 0]);
}
const lx = x0 + w + 4, cols2 = [P.RED, P.TAN, P.GRN, P.LEATHER, P.RED];
if (lx + 24 < g.dx0) {
let y = g.fy;
[[0, 24, 4], [2, 21, 4], [-1, 23, 3], [3, 18, 4], [1, 20, 3]].forEach(([o, bw, bh], i) => { y -= bh; home_raven_book(L, lx + o, y, bw, bh, cols2[i], P, i % 2 === 0); });
}
}
function home_raven_right(L, g, info, game) {
const P = raven_P, WD = P.WOOD, C = P.BRASS, x0 = g.dx0, x1 = g.dx1, t = g.dt, bot = g.fy, W = g.W;
if (x1 - x0 < 30) return;
const shelf = (sy, items) => {
const s0 = x0 - 2, s1 = x1 + 1;
L.rect(s0, sy, s1 - s0, 1, WD[5]).rect(s0, sy + 1, s1 - s0, 1, WD[4]).rect(s0, sy + 2, s1 - s0, 1, WD[2]).rect(s0, sy + 3, s1 - s0, 1, P.WALL[0]);
for (const bx of [s0 + 4, s1 - 9]) for (let i = 0; i < 5; i++) L.rect(bx + i, sy + 3 + i, 5 - i, 1, i ? WD[2] : WD[3]);
items(s0, s1, sy - 1);
};
const G = { g: ['#13241c', '#1e3a2c', '#2e5a42', '#7cc4a0'], b: ['#22150e', '#382214', '#5a3a1e', '#d0a060'], c: ['#181c22', '#262c34', '#3a444e', '#c4d2dc'], u: ['#0f1830', '#182848', '#26407a', '#9ab8ee'] };
const jar = (x0j, y1, w, h, gk, neck) => {
const gg = G[gk], topY = y1 - h + 1;
for (let y = topY; y <= y1; y++) for (let x = x0j; x < x0j + w; x++) {
const inNeck = neck && y < topY + 4;
if (inNeck && (x < x0j + Math.floor(w / 2) || x > x0j + Math.floor(w / 2))) continue;
L.p(x, y, x === x0j + w - 1 ? gg[0] : x === x0j && !inNeck ? gg[2] : gg[1]);
}
if (neck) L.p(x0j + Math.floor(w / 2), topY - 1, WD[4]); else L.rect(x0j, topY - 1, w, 1, WD[4]);
L.p(x0j + w - 2, topY + (neck ? 4 : 1), gg[3]);
info.glints.push([x0j + w - 2, topY + (neck ? 4 : 1), 1]);
};
if (g.st > g.yc + 70) shelf(g.st, (s0, s1, y1) => {
const list = [[2, 5, 9, 'c'], [8, 3, 14, 'g', 1], [12, 6, 7, 'u'], [20, 4, 12, 'b', 1], [26, 6, 10, 'c'], [34, 3, 8, 'u', 1], [39, 6, 8, 'b'], [47, 4, 13, 'c', 1], [53, 6, 6, 'g'], [60, 3, 11, 'g', 1]];
for (const [dx, w, h, gk, nk] of list) if (s0 + dx + w < s1 - 1) jar(s0 + dx, y1, w, h, gk, nk);
const bx = s0 + 30, gg = G.c;
if (bx + 7 < s1) {
for (let y = y1 - 5; y <= y1; y++) for (let x = bx; x < bx + 7; x++) L.p(x, y, x === bx ? gg[2] : x === bx + 6 ? gg[0] : gg[1]);
L.rect(bx, y1 - 6, 7, 1, WD[4]).p(bx + 1, y1 - 1, P.CAP[1]).p(bx + 2, y1 - 2, P.PAPER[4]).p(bx + 4, y1 - 1, C[2]).p(bx + 3, y1 - 1, P.CAP[2]).p(bx + 5, y1 - 2, '#4a8456').p(bx + 2, y1, C[1]).p(bx + 5, y1 - 4, gg[3]);
}
});
if (g.st2 > g.yc + 66) shelf(g.st2, (s0, s1, y1) => {
const cols = [P.RED, P.GRN, P.TAN, P.LEATHER, P.BL, P.RED, P.TAN, P.GRN];
let x = s0 + 2, i = 0;
while (x < s1 - 6) {
const h = 9 + Math.floor(raven_h(i * 17 + 4) * 6), w = 3 + Math.floor(raven_h(i * 5 + 1) * 3), col = cols[i % cols.length];
if (raven_h(i * 23) < 0.15 && i > 1) { for (let j = 0; j < h; j++) L.rect(x + Math.round(j * 0.35), y1 - j, w, 1, j === h - 1 ? col[2] : col[1]); x += w + 4; i++; continue; }   // one leaning
L.rect(x, y1 - h + 1, w, h, col[1]).rect(x, y1 - h + 1, w, 1, col[2]).rect(x + w - 1, y1 - h + 1, 1, h, col[0]);
L.rect(x, y1 - h + 3, w - 1, 1, P.GOLD[1]).rect(x, y1 - 2, w - 1, 1, P.GOLD[0]);
x += w + (raven_h(i * 3) < 0.2 ? 1 : 0); i++;
}
});
L.rect(x0 - 2, t, x1 - x0 + 4, 1, WD[6]).rect(x0 - 2, t + 1, x1 - x0 + 4, 1, WD[5]).rect(x0 - 2, t + 2, x1 - x0 + 4, 1, WD[3]).rect(x0 - 2, t + 3, x1 - x0 + 4, 1, WD[1]);
L.rect(x0, t + 4, x1 - x0, 6, WD[2]).rect(x0, t + 9, x1 - x0, 1, WD[1]);
const dwW = Math.floor((x1 - x0 - 9) / 2);
for (const dx of [x0 + 3, x0 + 6 + dwW]) { L.rect(dx, t + 5, dwW, 4, WD[3]).rect(dx, t + 5, dwW, 1, WD[4]).rect(dx + Math.floor(dwW / 2) - 1, t + 7, 3, 1, C[1]).p(dx + Math.floor(dwW / 2), t + 7, C[3]); }
for (const lx of [x0, x1 - 3]) for (let y = t + 10; y < bot; y++) { const b = (y - t) % 9 === 0 || (y - t) % 9 === 1; L.rect(lx, y, 3, 1, b ? WD[4] : WD[2]).p(lx + 2, y, b ? WD[5] : WD[3]).p(lx - (b ? 1 : 0), y, b ? WD[3] : WD[2]); }
for (let y = t + 10; y < bot; y++) for (let x = x0 + 3; x < x1 - 3; x++) { const k = y * W + x; L.d[k] = home_raven_mx(L.d[k], '#07050a', y < t + 14 ? 0.55 : 0.4); }
{
const bx0 = x0 + 6, bx1 = Math.min(x1 - 6, bx0 + 22), by0 = bot - 11, IR = P.IRON, TR = P.TRUNK;
for (let y = by0; y < bot; y++) for (let x = bx0; x < bx1; x++) {
let c = y === by0 ? TR[3] : (y - by0) % 4 === 0 ? TR[0] : TR[1];
if (x === bx0 + 3 || x === bx1 - 4) c = y === by0 ? IR[3] : IR[1];
if (y === by0 + 3) c = IR[1];
if (x === bx0 || x === bx1 - 1) c = TR[0];
L.p(x, y, c);
}
const lk = (bx0 + bx1) >> 1;
L.rect(lk - 1, by0 + 2, 3, 4, C[1]).p(lk - 1, by0 + 2, C[3]).p(lk, by0 + 4, '#080506');
info.glints.push([lk - 1, by0 + 2, 1]);
let y = bot;
if (bx1 + 16 < x1 - 3) [[0, 13, 3, P.GRN], [1, 12, 3, P.RED], [0, 13, 2, P.TAN]].forEach(([o, bw, bh, col]) => { y -= bh; home_raven_book(L, bx1 + 2 + o, y, bw, bh, col, P, false); });
}
const top = t - 1;
{
const sx = x0 + (g.nar ? 11 : 14), by = top - 24, arm = g.nar ? 9 : 11, dl = 1;
L.rect(sx - 4, top - 1, 9, 2, WD[4]).rect(sx - 4, top - 1, 9, 1, WD[6]);
L.rect(sx - 2, top - 3, 5, 2, C[2]).rect(sx - 2, top - 3, 5, 1, C[3]);
for (let y = by + 1; y < top - 3; y++) { L.p(sx - 1, y, C[1]); L.p(sx, y, C[2]); L.p(sx + 1, y, C[3]); }
L.rect(sx - 2, by + 9, 5, 1, C[3]).rect(sx - 1, by - 4, 3, 3, C[2]).p(sx, by - 4, C[3]).p(sx + 1, by - 3, C[4]).p(sx, by - 5, C[3]);
L.line(sx - arm, by + dl, sx + arm, by - dl, C[3]); L.line(sx - arm, by + dl + 1, sx + arm, by - dl + 1, C[1]);
L.rect(sx - 1, by - 1, 3, 3, C[2]).p(sx, by, C[0]).p(sx + 1, by - 1, C[4]);
const pans = [[sx - arm, by + dl + 9, by + dl], [sx + arm, by - dl + 9, by - dl]];
for (const [ppx, ppy, ey] of pans) {
L.line(ppx, ey + 1, ppx - 3, ppy - 1, P.IRON[2]); L.line(ppx, ey + 1, ppx + 3, ppy - 1, P.IRON[3]);
L.rect(ppx - 4, ppy, 9, 1, C[3]).rect(ppx - 3, ppy + 1, 7, 1, C[2]).rect(ppx - 1, ppy + 2, 3, 1, C[1]).p(ppx + 4, ppy, C[4]);
}
const [gpx, gpy] = pans[0], GM = P.GEM;   // a cut blue gem on the left pan
L.rect(gpx - 1, gpy - 3, 3, 1, GM[3]).rect(gpx - 2, gpy - 2, 5, 1, GM[2]).p(gpx - 2, gpy - 2, GM[3]).rect(gpx - 1, gpy - 1, 3, 1, GM[1]).p(gpx + 1, gpy - 2, GM[1]);
const [rpx, rpy] = pans[1];
L.rect(rpx - 3, rpy - 3, 3, 3, C[1]).rect(rpx - 2, rpy - 3, 2, 1, C[3]).p(rpx - 2, rpy - 4, C[2]).rect(rpx + 1, rpy - 2, 2, 2, C[1]).p(rpx + 2, rpy - 2, C[3]);
info.glints.push([sx + arm, by - dl, 1], [gpx - 1, gpy - 3, 1], [sx, by - 5, 1]);
}
{
const ob = x0 + (g.nar ? 21 : 28), ow = g.nar ? 14 : 20, hw = ow >> 1;   // the open ledger
L.rect(ob - 1, top, ow + 4, 1, P.RED[1]).p(ob - 1, top, P.RED[0]).p(ob + ow + 2, top, P.RED[2]);
for (let i = 0; i < ow + 2; i++) {   // two pages curling up from the gutter, columns of figures in faded ink
const right = i > hw, u = right ? (i - hw - 1) / (ow - hw) : 1 - i / hw, h = 1 + Math.round(2.6 * Math.sin(Math.PI * Math.min(1, 0.15 + u * 0.8)));
if (i === hw || i === hw + 1) { L.p(ob + i, top - 1, P.PAPER[1]); continue; }
for (let j = 1; j <= h; j++) {
let c = j === h ? P.PAPER[right ? 5 : 4] : right ? P.PAPER[4] : P.PAPER[3];
if (j < h && j > 1 && (i % 3) !== 0 && raven_h(i * 7 + j * 3) < 0.55) c = right ? P.PAPER[2] : P.PAPER[1];
L.p(ob + i, top - j, c);
}
}
for (let i = 0; i < 3; i++) L.rect(ob - 6, top - 1 - i, 4, 1, i % 2 ? C[2] : C[3]);   // a little stack of coins
L.p(ob - 6, top - 3, C[4]);
info.glints.push([ob - 6, top - 3, 1]);
}
{
const cx = g.cfx - 2, ch = 9;
L.rect(cx - 3, top, 9, 1, C[1]).rect(cx - 2, top - 1, 7, 1, C[2]).p(cx - 2, top - 1, C[3]).p(cx + 4, top - 1, C[3]);
L.rect(cx + 5, top - 3, 2, 1, C[2]).p(cx + 6, top - 2, C[1]);
L.rect(cx, top - 1 - ch, 4, ch, P.WAX[2]).rect(cx, top - 1 - ch, 1, ch, P.WAX[1]).rect(cx + 3, top - ch, 1, ch - 1, P.WAX[3]).rect(cx + 1, top - 1 - ch, 2, 1, P.WAX[4]);
L.p(cx - 1, top - ch + 1, P.WAX[2]).p(cx - 1, top - ch + 2, P.WAX[1]).p(cx + 4, top - ch + 3, P.WAX[3]);
L.p(cx + 1, top - 2 - ch, P.WOOD[0]).p(cx + 2, top - 2 - ch, P.WOOD[1]);
info.flame = [cx + 1, top - 2 - ch];
}
}
function home_raven_clock(L, g) {
if (g.W < 300) return;
const P = raven_P, WD = P.WOOD, C = P.BRASS, PA = P.PAPER, cx = g.dx0 - 26, bot = g.fy, hgt = Math.min(78, g.fy - g.yc - 44), top = bot - hgt;
if (hgt < 50) return;
L.rect(cx - 8, bot - 9, 17, 9, WD[2]).rect(cx - 8, bot - 9, 17, 1, WD[4]).rect(cx - 8, bot - 1, 17, 1, WD[1]).rect(cx - 8, bot - 9, 1, 9, WD[1]).rect(cx + 8, bot - 9, 1, 9, WD[4]);
L.rect(cx - 6, top + 21, 13, hgt - 30, WD[2]).rect(cx - 6, top + 21, 1, hgt - 30, WD[1]).rect(cx + 6, top + 21, 1, hgt - 30, WD[4]);
L.rect(cx - 4, top + 25, 9, hgt - 39, WD[1]).rect(cx - 3, top + 26, 7, hgt - 41, WD[3]).rect(cx + 3, top + 26, 1, hgt - 41, WD[4]);
const by = bot - 17;   // a little glass in the door, the pendulum's bob hanging still behind it
L.ell(cx + 0.5, by, 2.2, 3.2, '#121018').p(cx, by - 1, C[1]).p(cx + 1, by - 1, C[2]).p(cx, by, C[1]).p(cx, by - 4, '#3a3444');
L.rect(cx - 8, top + 4, 17, 17, WD[2]).rect(cx - 8, top + 4, 17, 1, WD[5]).rect(cx - 8, top + 20, 17, 1, WD[1]).rect(cx - 8, top + 4, 1, 17, WD[1]).rect(cx + 8, top + 4, 1, 17, WD[4]);
for (let x = -7; x <= 7; x++) { const h = Math.round(4 * Math.sqrt(Math.max(0, 1 - (x / 7.5) ** 2))); for (let y = top + 4 - h; y < top + 4; y++) L.p(cx + x, y, y === top + 4 - h ? WD[4] : WD[2]); }
L.p(cx, top - 1, C[2]).p(cx, top - 2, C[3]).p(cx + 1, top - 1, C[1]);
L.ell(cx + 0.5, top + 12.5, 5.6, 5.6, C[0]).ell(cx + 0.5, top + 12.5, 4.7, 4.7, PA[3]);
for (let h = 0; h < 12; h++) { const a = h / 12 * 6.2832; L.p(Math.round(cx + 0.5 + Math.sin(a) * 3.6 - 0.5), Math.round(top + 12.5 - Math.cos(a) * 3.6 - 0.5), PA[1]); }
L.rect(cx, top + 9, 1, 4, P.INK).p(cx - 1, top + 12, PA[4]).p(cx + 1, top + 11, PA[4]).p(cx, top + 12, C[1]);
L.p(cx - 1, top + 9, PA[4]).p(cx - 2, top + 10, PA[4]);
}
function home_raven_cage(L, g, info) {
const P = raven_P, C = P.BRASS, kx = g.kx, top = g.kt, bot = g.kb, rx = g.nar ? 6 : 8;
const inGlass = (x, y) => Math.hypot(x + 0.5 - g.wx, y + 0.5 - g.wy) <= g.R + 0.5;
const sil = ['#05071a', '#0a0e26', '#1c2a52'];
const put = (x, y, c, k) => L.p(x, y, inGlass(x, y) ? sil[k] : c);   // k: 0 bar, 1 tray, 2 rim
const bar = '#3a2e22', lit = '#6a5434', dark = P.BEAM[0];
for (let y = g.yc + 9; y < top - 3; y++) put(kx, y, (y & 1) ? P.IRON[1] : P.CORD[0], 0);
put(kx - 1, top - 4, C[1], 0); put(kx + 1, top - 4, C[1], 0); put(kx, top - 5, C[2], 2); put(kx, top - 3, C[1], 0);   // the ring
for (let bx = -rx; bx <= rx; bx += 2) {
const y0 = Math.round(top + 7 - 8 * Math.sqrt(Math.max(0, 1 - (bx / (rx + 0.5)) ** 2)));
for (let y = y0; y <= bot; y++) {
if ((bx === -1 || bx === 1 || bx === -3) && y > top + 8 && y < bot - 1) continue;   // the doorway
put(kx + bx, y, bx > 2 ? lit : bar, bx < -4 && y < top + 12 ? 2 : 0);
}
}
for (const hy of [top + 8, top + 18]) for (let x = kx - rx; x <= kx + rx; x++) put(x, hy, bar, 0);
for (let x = kx - rx - 1; x <= kx + rx + 1; x++) { put(x, bot + 1, lit, 1); put(x, bot + 2, dark, 1); }
for (let x = kx - rx + 2; x <= kx + rx - 2; x++) put(x, bot - 8, bar, 0);                    // the empty perch
for (let i = 0; i < 3; i++) for (let y = top + 9; y < bot - 1; y++) put(kx - 6 - i * 2 - Math.round((y - top) * 0.06), y, bar, 0);   // the door swung out
for (let x = kx - 11; x <= kx - 5; x++) { put(x, top + 9, bar, 0); put(x, bot - 2, bar, 0); }
for (let i = 0; i < 6; i++) put(kx + 1 + i, bot - Math.round(i * 0.4), i % 2 ? P.SV[0] : P.K[3], 2);   // one black feather left behind
info.glints.push([kx + rx + 1, bot + 1, 1]);
}
function home_raven_trinket(put, x, y, kind, back, glints) {
const P = raven_P, C = P.BRASS, IR = P.IRON, S = back ? ['#0a0c1a', '#141a30', '#2a3456', '#4a5a8a', '#8ea0d6'] : null;
const b = (i) => back ? S[Math.min(4, Math.max(0, i - 1))] : C[i], ir = (i) => back ? S[Math.min(4, Math.max(0, i - 1))] : IR[i];
if (kind === 'key') { put(x - 1, y, b(2)); put(x, y, b(3)); put(x + 1, y, b(2)); put(x - 1, y + 1, b(2)); put(x + 1, y + 1, b(1)); put(x - 1, y + 2, b(1)); put(x, y + 2, b(2)); put(x + 1, y + 2, b(1)); for (let j = 3; j < 8; j++) put(x, y + j, b(2)); put(x + 1, y + 6, b(2)); put(x + 1, y + 7, b(1)); if (glints) glints.push([x, y, 1]); return 8; }
if (kind === 'ikey') { const I = [null, IR[1], IR[2], IR[3], IR[4]], ib = i => back ? S[Math.min(4, Math.max(0, i - 1))] : I[Math.max(1, i)]; put(x - 1, y, ib(2)); put(x, y, ib(3)); put(x + 1, y, ib(2)); put(x - 1, y + 1, ib(2)); put(x + 1, y + 1, ib(1)); put(x - 1, y + 2, ib(1)); put(x, y + 2, ib(2)); put(x + 1, y + 2, ib(1)); for (let j = 3; j < 9; j++) put(x, y + j, ib(2)); put(x + 1, y + 6, ib(2)); put(x + 1, y + 8, ib(2)); put(x + 2, y + 8, ib(1)); if (glints) glints.push([x, y, 0]); return 9; }
if (kind === 'big') { for (const [dx, dy] of [[-1, 0], [0, 0], [1, 0], [-2, 1], [2, 1], [-2, 2], [2, 2], [-1, 3], [1, 3], [0, 3]]) put(x + dx, y + dy, b(dy < 2 ? 3 : 2)); put(x - 1, y, b(4)); put(x, y + 4, b(2)); for (let j = 5; j < 11; j++) put(x, y + j, b(j % 3 ? 2 : 3)); put(x + 1, y + 8, b(2)); put(x + 1, y + 10, b(2)); put(x + 2, y + 10, b(1)); put(x + 1, y + 9, b(1)); if (glints) glints.push([x - 1, y, 1]); return 11; }
if (kind === 'spoon') { for (let j = 0; j < 5; j++) put(x, y + j, ir(3)); put(x - 1, y + 5, ir(2)); put(x, y + 5, ir(4)); put(x + 1, y + 5, ir(2)); put(x - 1, y + 6, ir(2)); put(x, y + 6, ir(3)); put(x + 1, y + 6, ir(1)); put(x, y + 7, ir(2)); if (glints) glints.push([x, y + 5, 1]); return 8; }
if (kind === 'button') { put(x - 1, y, back ? S[2] : P.PAPER[4]); put(x, y, back ? S[2] : P.PAPER[3]); put(x - 1, y + 1, back ? S[1] : P.PAPER[3]); put(x, y + 1, back ? S[0] : P.PAPER[1]); put(x + 1, y + 1, back ? S[1] : P.PAPER[3]); put(x, y + 2, back ? S[1] : P.PAPER[2]); return 3; }
if (kind === 'cap') { put(x - 1, y, back ? S[2] : P.CAP[2]); put(x, y, back ? S[1] : P.CAP[1]); put(x + 1, y, back ? S[1] : P.CAP[1]); put(x - 1, y + 1, back ? S[1] : P.CAP[1]); put(x, y + 1, back ? S[0] : P.CAP[0]); put(x + 1, y + 1, back ? S[0] : P.CAP[0]); return 2; }
if (kind === 'shard') { put(x, y, back ? S[3] : '#9aa8c0'); put(x, y + 1, back ? S[2] : '#c4d2dc'); put(x + 1, y + 1, back ? S[2] : '#6a7890'); put(x, y + 2, back ? S[2] : '#6a7890'); put(x + 1, y + 2, back ? S[1] : '#4a5468'); put(x, y + 3, back ? S[1] : '#4a5468'); if (glints) glints.push([x, y + 1, 0]); return 4; }
if (kind === 'bell') { put(x, y, b(2)); put(x - 1, y + 1, b(3)); put(x, y + 1, b(3)); put(x + 1, y + 1, b(2)); put(x - 1, y + 2, b(2)); put(x, y + 2, b(3)); put(x + 1, y + 2, b(1)); put(x - 2, y + 3, b(2)); put(x - 1, y + 3, b(2)); put(x, y + 3, b(2)); put(x + 1, y + 3, b(1)); put(x + 2, y + 3, b(1)); put(x, y + 4, b(1)); if (glints) glints.push([x - 1, y + 1, 1]); return 5; }
return 0;
}
function home_raven_string(put, x, y0, len, items, back, glints) {
const P = raven_P, cd = back ? '#0e1020' : P.CORD[1], cd2 = back ? '#181c34' : P.CORD[2];
for (let y = y0; y <= y0 + len; y++) put(x, y, (y - y0) % 5 === 4 ? cd2 : cd);
items.forEach(([dy, kind], i) => { const xx = x + (i & 1 ? 1 : 0); put(xx, y0 + dy - 1, cd); home_raven_trinket(put, xx, y0 + dy, kind, back, glints); });
}
function home_raven_strings(g) {
const W = g.W, y0 = g.yc + 9, R = g.R, list = [], n = g.nar;
list.push({ x: g.wx - R + 5, len: g.wy - y0 + 4, items: [[g.wy - y0 - 6, 'key'], [g.wy - y0 - 16, 'button'], [8, 'cap']] });
list.push({ x: g.wx + R + 15, len: Math.round(R * 1.7), items: [[8, 'key'], [15, 'cap'], [Math.round(R * 1.7) - 8, 'spoon']] });
const rs = n ? [[10, 40, 'a'], [19, 30, 's'], [28, 22, 'b'], [37, 34, 'c']] : [[12, 58, 'a'], [21, 40, 's'], [30, 26, 'b'], [39, 50, 'c'], [49, 32, 'd'], [60, 44, 'e'], [72, 22, 'b']];
const sets = {
a: L => [[8, 'big'], [20, 'spoon'], [L - 12, 'ikey'], [L - 3, 'cap']], s: L => [[9, 'key'], [18, 'bell'], [L - 10, 'big']], b: L => [[6, 'button'], [L - 9, 'ikey']],
c: L => [[5, 'cap'], [14, 'ikey'], [26, 'shard'], [L - 9, 'big']], d: L => [[7, 'key'], [L - 8, 'spoon']], e: L => [[10, 'bell'], [22, 'ikey'], [L - 10, 'key'], [L - 2, 'button']],
};
const shelfTop = g.st2 > g.yc + 66 ? g.st2 : g.st > g.yc + 70 ? g.st : g.dt, sc = Math.min(1, (shelfTop - 18 - y0) / 58);
for (const [dx, l0, k] of rs) {
const len = Math.max(12, Math.round(l0 * sc)), x = W - g.pw - dx;
if (x > g.dx0 - 30 && x > g.wx + R + 22) list.push({ x, len, items: sets[k](len).filter(([dy]) => dy > 2 && dy < len), sway: k === 's' });
}
for (const s of list) s.y0 = y0;
return list;
}
function home_raven_near(L, g) {
const P = raven_P, BM = P.BEAM, W = g.W, H = g.H, d = L.d, cool = '#8ea0d6', warm = P.WARM;
const rows = [BM[0], BM[2], BM[3], BM[2], BM[1], BM[2], BM[2], BM[3], BM[0]], ch = rows.length;
for (let x = 0; x < W; x++) {
rows.forEach((c, j) => {
let cc = c;
if (j > 1 && j < 7 && raven_h(Math.floor(x / 3) * 7 + j) < 0.1) cc = BM[1];
if (j === 7) cc = x < W * 0.4 ? home_raven_mx(BM[4], cool, 0.15) : x > W * 0.6 ? home_raven_mx(BM[4], warm, 0.1) : BM[3];
d[(g.yc + j) * W + x] = cc;
});
const pg = ((x - Math.round(W / 2)) % 37 + 37) % 37;
if (pg === 18 || pg === 19) { d[(g.yc + 3) * W + x] = pg === 18 ? BM[0] : BM[4]; d[(g.yc + 4) * W + x] = BM[0]; }
}
g.yc2 = g.yc + ch;
const kx = Math.round(W / 2) - 4;
for (let y = 0; y < g.yc; y++) for (let i = 0; i < 8; i++) d[y * W + kx + i] = i === 0 ? BM[0] : i === 7 ? BM[3] : i === 6 ? BM[2] : BM[1];
for (let y = 0; y < g.gN + 2; y++) {
const aL = (g.gy0 - y) / g.sl, aR = W - 1 - aL;
for (let x = 0; x < W; x++) {
let s = x < aL ? -1 : 0;
if (x > aR) s = s && x * 2 < W - 1 ? -1 : 1;
if (!s) continue;
const e = home_raven_roofD(g, x, y, s) - g.dN;
if (e < 0) continue;
let c;
if (e < g.wN) c = e < 1 ? home_raven_mx(BM[4], s < 0 ? cool : warm, s < 0 ? 0.22 : 0.14) : e < 2 ? BM[3] : e < 3 ? BM[2] : e > g.wN - 1 ? BM[0] : (raven_h(Math.floor((x * 0.85 + y * 0.53) / 2.5) * 11) < 0.15 ? BM[0] : BM[1]);
else c = e < g.wN + 1 ? '#050407' : ((Math.atan2(y + 0.5 - g.vy, x + 0.5 - g.vx) * 9) % 1 + 1) % 1 < 0.08 ? '#050407' : P.ROOF[0];
d[y * W + x] = c;
}
}
for (const side of [-1, 1]) {
const yTop = Math.max(0, g.gN - Math.round(g.wN * g.hk) - 1);
for (let y = yTop; y < H; y++) for (let i = 0; i < g.pw; i++) {
const x = side < 0 ? i : W - 1 - i, inner = i === g.pw - 1, k = y * W + x;
let c = i === 0 ? BM[0] : inner ? BM[3] : i === g.pw - 2 ? BM[2] : BM[1];
if (!inner && i > 0 && raven_h(Math.floor(y / 5) * 7 + i * 3 + side) < 0.12) c = BM[0];
if (inner && side < 0 && y > g.wy - g.R && y < g.fy) c = home_raven_mx(BM[3], cool, y < g.wy + g.R + 30 ? 0.22 : 0.12);
if (inner && side > 0 && Math.abs(y - g.cfy) < 50) c = home_raven_mx(BM[3], warm, Math.abs(y - g.cfy) < 24 ? 0.22 : 0.12);
if (y >= g.fy) c = i === 0 ? BM[0] : i === g.pw - 1 ? BM[2] : BM[1];
d[k] = c;
}
const bl = g.nar ? 12 : 20, bt = g.nar ? 4 : 5, x0 = side < 0 ? g.pw : W - 1 - g.pw, y0 = g.gN + Math.round(bl * 1.1);
for (let j = 0; j < bl + bt; j++) for (let w = 0; w < bt; w++) {
const x = x0 + side * j, y = y0 - j + w - bt;
if (x < 0 || x >= W || y < 0 || j - w > bl || home_raven_roofD(g, x, y, side) >= g.dN + g.wN) continue;
d[y * W + x] = w === bt - 1 ? (side < 0 ? home_raven_mx(BM[3], cool, 0.15) : home_raven_mx(BM[3], warm, 0.12)) : w === 0 ? BM[0] : BM[1];
}
}
}
function home_raven_nearPile(L, g) {
const P = raven_P, W = g.W, H = g.H, k = g.nar ? 0.62 : Math.max(0.66, Math.min(1, H / 270)), cool = '#8ea0d6';
const ink = ['#08070b', '#0d0b11', '#131118'], books = [[-14, 66, 12, 0.0], [-1, 47, 9, 0.0], [-21, 63, 11, 0.0], [-7, 44, 10, -0.07]];
let y = H + 2;
books.forEach(([ox, w, h, tilt], n) => {
w = Math.round(w * k); h = Math.round(h * k); y -= h;
const x1 = ox + w, y0 = y;
for (let x = Math.max(0, ox); x < Math.min(W, x1); x++) {
const lift = Math.round((x - ox) * tilt), top = y0 + lift;
for (let yy = top; yy < y0 + h + (n === books.length - 1 ? 0 : 0); yy++) {
if (yy < 0 || yy >= H) continue;
const side = yy - top, end = x >= x1 - 4;
let c = side === h - 1 ? '#040306' : ink[side < 2 ? 2 : (n & 1)];
if (end) c = x === x1 - 4 ? ink[0] : side === 0 || side >= h - 2 ? ink[1] : home_raven_mx(side % 2 ? P.PAPER[0] : P.PAPER[1], cool, x === x1 - 1 ? 0.25 : 0.1);
else if (side === 0) c = home_raven_mx(P.BL[2], cool, x > x1 - 20 ? 0.26 : 0.12);
else if ((x - ox === 7 || x - ox === 10) && side > 1 && side < h - 2) c = home_raven_mx(P.GOLD[0], ink[0], 0.4);
L.d[yy * W + x] = c;
}
}
if (n === 1) for (let j = 0; j < Math.round(7 * k); j++) { const x = x1 - 7, yy = y0 + h - 1 + j; if (x >= 0 && yy < H) L.d[yy * W + x] = j === 0 ? P.RED[2] : home_raven_mx(P.RED[2], '#08070b', 0.3); }   // a ribbon marker
if (n === 0 || n === 2) for (let j = 0; j < 4; j++) {   // loose sheets poking out of the pile
const x = x1 - 2 + j, yy = y0 + (n ? 1 : 2) + (j >> 1);
if (x >= 0 && x < W && yy >= 0 && yy < H) L.d[yy * W + x] = home_raven_mx(j < 2 ? P.PAPER[2] : P.PAPER[1], cool, 0.15);
}
if (n === books.length - 1) {   // a long black feather laid across the top, its vane catching the moon
const fl = Math.round(26 * k), fx0 = ox + Math.round(w * 0.35), fy0 = y0 - 1 + Math.round((fx0 - ox) * tilt);
for (let j = 0; j < fl; j++) {
const x = fx0 + j, u = j / fl, yy = fy0 - Math.round(j * 0.1 + Math.max(0, u - 0.8) * 6), up = u < 0.15 ? 0 : Math.round(2.6 * Math.sin(Math.PI * Math.min(1, (u - 0.1) / 0.92)));
if (x < 0 || x >= W || yy - up < 0) continue;
L.d[yy * W + x] = u < 0.15 ? '#4a4452' : '#24202c';                       // the shaft, pale at the quill
for (let v = 1; v <= up; v++) L.d[(yy - v) * W + x] = v === up ? home_raven_mx(P.SV[0], cool, 0.18) : (x + v) % 4 === 0 ? P.K[1] : P.K[3];
if (up > 1 && yy + 1 < H) L.d[(yy + 1) * W + x] = P.K[2];
}
}
});
}
function home_raven_beam(L, g, info) {
const W = g.W, d = L.d, ax = g.px - g.wx, ay = g.py - g.wy, al = Math.hypot(ax, ay), ux = ax / al, uy = ay / al;
const r0 = g.R * 0.92, r1 = Math.sqrt((g.prx * uy) ** 2 + (g.pry * ux) ** 2);
const x0 = Math.max(0, Math.floor(Math.min(g.wx - r0, g.px - g.prx)) - 1), x1 = Math.min(W - 1, Math.ceil(Math.max(g.wx + r0, g.px + g.prx)) + 1);
const y0 = Math.max(0, Math.floor(g.wy - r0)), y1 = Math.min(g.H - 1, g.py + g.pry + 1);
const cells = [], pre = [], rr = (g.R + 4.2) ** 2;
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const X = x + 0.5, Y = y + 0.5, rx = X - g.wx, ry = Y - g.wy;
if (rx * rx + ry * ry <= rr) continue;
const sp = (rx * ux + ry * uy) / al, q = Math.abs(rx * uy - ry * ux), u = (X - g.px) / g.prx, v = (Y - g.py) / g.pry, el = Math.sqrt(u * u + v * v);
let e = -1, hw = r0;
if (sp >= 0 && sp <= 1) { hw = r0 + (r1 - r0) * sp; e = hw - q; }
if (el <= 1) e = Math.max(e, (1 - el) * Math.min(g.prx, g.pry) * 2);
if (e <= 0) continue;
const pool = y >= g.fy && el <= 1, qs = (rx * uy - ry * ux) / hw;
let k = e < 1.5 ? (dith(x, y) ? 0.07 : 0) : e < hw * 0.3 ? 0.11 : 0.15;
if (e >= 1.5) {
if (Math.abs(qs + 0.04) < 0.05) k -= 0.05;                                   // the glazing bars' shadow down the beam
else if (Math.abs(qs - 0.42) < 0.12 || Math.abs(qs + 0.5) < 0.07) k += 0.03;  // brighter streaks where the dust is thick
if (sp < 0.35) k += 0.03;
}
let tint = '#8c9ccc';
if (pool) {
const cross = Math.abs(Y - g.py) < 0.6 || Math.abs(X - (g.px + (Y - g.py) * 0.3)) < 0.7;
k = cross ? 0.1 : el > 0.86 ? (dith(x, y) ? 0.26 : 0.14) : 0.34;
tint = '#9aaad6';
}
if (!k) continue;
const i = y * W + x;
pre.push(d[i]); cells.push(i);
d[i] = home_raven_mx(d[i], tint, k);
}
info.beam = { cells, pre, ux, uy, al, r0, r1 };
}
function home_raven_pool(L, g) {
const W = g.W, d = L.d, fx = g.cfx, fy = g.cfy - 3, warm = raven_P.WARM;
for (let y = Math.max(0, Math.floor(fy - 80)); y < g.H; y++) for (let x = Math.max(0, Math.floor(fx - 100)); x < W; x++) {
const dd = Math.hypot(x - fx, (y - fy) * 1.3), i = y * W + x;
if (dd > 100) continue;
const k = dd < 10 ? 0.28 : dd < 20 ? 0.19 : dd < 34 ? 0.12 : dd < 54 ? 0.07 : dd < 76 ? 0.04 : (dith(x, y) ? 0.03 : 0);
if (k) d[i] = home_raven_mx(d[i], warm, k);
}
}
const home_raven_GR = new Map();
function home_raven_grade(g, c, x, y, beam) {
const cen = 1 - Math.min(1, Math.abs(x + 0.5 - g.W / 2) / (g.W * 0.42));
const ki = Math.round((0.64 + 0.18 * cen - (beam & 1 ? 0.26 : 0) + (beam & 2 ? 0.12 : 0)) * 20);
let arr = home_raven_GR.get(c);
if (!arr) { arr = []; home_raven_GR.set(c, arr); }
let v = arr[ki];
if (v === undefined) {
const n = parseInt(c.slice(1), 16), r = n >> 16, gg = (n >> 8) & 255, b = n & 255, l = r * 0.3 + gg * 0.59 + b * 0.11, k = ki / 20;
const ch = (a, night) => Math.max(0, Math.min(255, Math.round((a + (l - a) * 0.55) * (1 - k) + night * k)));
v = arr[ki] = '#' + ((1 << 24) | (ch(r, 6) << 16) | (ch(gg, 6) << 8) | ch(b + 6, 14)).toString(16).slice(1);
}
return v;
}
function home_raven(W, H, where) {
const g = home_raven_geo(W, H), game = where === 'game', P = raven_P;
const L = Layer(W, H), info = { glints: [] };
home_raven_shell(L, g);
home_raven_window(L, g, info);
home_raven_left(L, g, info);
home_raven_right(L, g, info, game);
home_raven_cage(L, g, info);
home_raven_clock(L, g);
const put = (x, y, c) => L.p(x, y, c);
const strings = home_raven_strings(g);
for (const s of strings) if (!s.sway) {
const lit = [], dark = [];
home_raven_string((x, y, c) => lit.push([x, y, c]), s.x, s.y0, s.len, s.items, false, game ? null : info.glints);
home_raven_string((x, y, c) => dark.push([x, y, c]), s.x, s.y0, s.len, s.items, true, null);
lit.forEach(([x, y, c], k) => L.p(x, y, Math.hypot(x + 0.5 - g.wx, y + 0.5 - g.wy) <= g.R + 0.5 ? dark[k][2] : c));
}
home_raven_beam(L, g, info);
if (!game) home_raven_pool(L, g);
const lit = L.d.slice();
home_raven_near(L, g);
home_raven_nearPile(L, g);
const nearM = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) if (L.d[i] !== lit[i]) nearM[i] = 1;
const sky = new Map(), air = new Uint8Array(W * H);
for (const [i, c] of info.sky) if (L.d[i] === c) sky.set(i, 1);
for (const i of info.beam.cells) if (L.d[i] === lit[i]) air[i] = 1;
if (game) {
const inBeam = new Uint8Array(W * H);
for (const i of info.beam.cells) inBeam[i] = 1;
let lc = null, lb = -1, lx = -9, lv = null;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, c = L.d[i];
if (sky.has(i)) { L.d[i] = home_raven_mx(c, '#0a1030', 0.35); continue; }
const tag = inBeam[i] + nearM[i] * 2;
if (c === lc && tag === lb && x === lx + 1 && (x & 7)) { L.d[i] = lv; lx = x; continue; }
lc = c; lb = tag; lx = x; lv = L.d[i] = home_raven_grade(g, c, x, y, tag);
}
}
const base = L;
let M = null;
const build = () => {
const b = info.beam, cells = b.cells, n = cells.length, offs = new Array(n);
for (let k = 0; k < n; k++) { const i = cells[k], x = i % W, y = (i - x) / W; offs[k] = game ? home_raven_grade(g, b.pre[k], x, y, 0) : b.pre[k]; }
const clouds = [0, 1, 2].map(v => {
const cw = Math.round(g.R * (1.5 + v * 0.2)), pts = [], inC = new Set();
const puffs = [[0.12, 1.2, 1.6], [0.3, 0, 2.6 + v * 0.4], [0.52, -0.6 + v * 0.3, 3.1], [0.72, 0.4, 2.3], [0.9, 1.3, 1.5]];
for (let y = -5; y <= 5; y++) for (let x = -2; x <= cw + 2; x++) {
let ins = Math.abs(y - 1.6) < 1 && x > cw * 0.05 && x < cw * 1.02;                 // a long flat base
for (const [fx, fy, r] of puffs) { const dx = (x + 0.5 - fx * cw) / (r * 2.1), dy = (y + 0.5 - fy) / r; if (dx * dx + dy * dy <= 1) ins = true; }
if (ins) inC.add(x + ',' + y);
}
for (const key of inC) { const [x, y] = key.split(',').map(Number); pts.push(x, y, !inC.has(x + ',' + (y - 1)) ? 0 : !inC.has(x + ',' + (y + 1)) ? 2 : 1); }
return { cw, pts };
});
const moonCells = [];
for (let y = Math.floor(info.moon[1] - info.moon[2]); y <= info.moon[1] + info.moon[2]; y++) for (let x = Math.floor(info.moon[0] - info.moon[2]); x <= info.moon[0] + info.moon[2]; x++) if (Math.hypot(x + 0.5 - info.moon[0], y + 0.5 - info.moon[1]) <= info.moon[2]) moonCells.push(y * W + x);
const { ux, uy, al } = b;
const sw = strings.find(s => s.sway), swing = new Map();
let swSprite = null;
if (sw && !game) {
const pts = [];
home_raven_string((x, y, c) => pts.push([x, y, c]), sw.x, sw.y0, sw.len, sw.items, false, null);
swSprite = pts;
}
let halo = null;
if (info.flame && !game) {
const [fx0, fy0] = info.flame, cellsH = [], c1 = [], c2 = [], c3 = [];
for (let y = fy0 - 12; y <= fy0 + 8; y++) for (let x = fx0 - 10; x <= fx0 + 10; x++) {
if (x < 0 || y < 0 || x >= W || y >= H) continue;
const dd = Math.hypot(x + 0.5 - fx0 - 1, (y + 0.5 - fy0 + 3) * 1.2);
if (dd < 2.5 || dd > 9) continue;
const i = y * W + x, c = base.d[i];
cellsH.push(i); c1.push(c); c2.push(home_raven_mx(c, P.WARM, dd < 5 ? 0.12 : 0.06)); c3.push(home_raven_mx(c, '#ffd08a', dd < 5 ? 0.2 : dith(x, y) ? 0.1 : 0.05));
}
halo = { cells: cellsH, lv: [c1, c2, c3] };
}
const bird = [];
for (const ph of [1.0, 0.35, -0.35, -0.6]) {
const B = Layer(16, 12), ox = 8, oy = 6, dk = '#05071a';
B.ell(ox, oy, 3.2, 1.3, dk).ell(ox - 3.4, oy - 0.6, 1.2, 1.1, dk);
B.poly([[ox - 4.2, oy - 1], [ox - 6.2, oy - 0.2], [ox - 4.2, oy + 0.2]], dk);
B.poly([[ox + 2, oy - 0.8], [ox + 6, oy - 1.4], [ox + 6.4, oy + 0.9], [ox + 2, oy + 0.9]], dk);
const tx = ox + 1.6, ty = oy - 0.3 - 5.2 * ph;
B.poly([[ox - 1.6, oy - 0.6], [ox + 1.4, oy - 0.4], [tx + 1.2, ty], [tx - 0.2, ty + (ph > 0 ? 0.6 : -0.6)]], dk);
const px = [];
for (let y = 0; y < 12; y++) for (let x = 0; x < 16; x++) if (B.d[y * 16 + x]) px.push(x - ox, y - oy);
bird.push(px);
}
const stars = info.stars.filter(i => sky.has(i));
const dims = [null];
for (let lv = 1; lv <= 5; lv++) dims.push(cells.map((i, k) => home_raven_mx(base.d[i], offs[k], lv / 10)));
M = { out: Layer(W, H), offs, dims, clouds, moonCells, ux, uy, al, sw, swSprite, swing, halo, bird, stars: stars.slice(0, 6) };
};
const [mx, my, mr] = info.moon;
const fx = (t) => {
if (!M) build();
const out = M.out, d = out.d, b = info.beam;   // one layer reused, wiped each call: no garbage at 12 frames a second
d.fill(null);
const cper = game ? 47000 : 34000, cdur = 17000, cu = ((t + cper - 9000) % cper + cper) % cper, cn = Math.floor((t + cper - 9000) / cper);
let cover = 0;
if (cu < cdur) {
const cl = M.clouds[((cn % 3) + 3) % 3], span = 2 * g.R + cl.cw + 8, cx0 = Math.round(g.wx - g.R - cl.cw - 4 + span * cu / cdur), cy0 = my - 1 + Math.floor(raven_h(cn * 7 + 1) * 4);
const p = cl.pts;
for (let k = 0; k < p.length; k += 3) {
const x = cx0 + p[k], y = cy0 + p[k + 1], i = y * W + x;
if (x < 0 || x >= W || !sky.has(i)) continue;
const dx = x + 0.5 - mx, dy = y + 0.5 - my, near = dx * dx + dy * dy < (mr + 7) ** 2, on = dx * dx + dy * dy <= mr * mr, c = base.d[i], kind = p[k + 2];
d[i] = kind === 0 ? home_raven_mx(c, near ? '#c0c4d4' : '#5a6488', near ? 0.55 : 0.45) : kind === 2 ? home_raven_mx(c, '#0c1028', 0.5) : home_raven_mx(c, near ? '#3e4670' : '#2c3460', on ? 0.72 : 0.6);
}
let over = 0;
for (const i of M.moonCells) if (d[i]) over++;
cover = over / M.moonCells.length;
}
const lv = Math.min(5, Math.round(cover * 6));          // the beam dims a tenth at a time, at most by half
if (lv) {
let arr = M.dims[lv];
if (!arr) { arr = M.dims[lv] = b.cells.map((i, k) => home_raven_mx(base.d[i], M.offs[k], lv / 10)); }
for (let k = 0; k < b.cells.length; k++) d[b.cells[k]] = arr[k];
}
const rper = game ? 61000 : 27000, ru = ((t + rper - 14000) % rper + rper) % rper, rdur = 3200;
if (ru < rdur) {
const f = ru / rdur, x = Math.round(g.wx + g.R + 8 - (2 * g.R + 16) * f), y = Math.round(my + 5 - Math.sin(f * Math.PI) * 4 + Math.sin(ru / 140) * 0.6);
const fr = M.bird[Math.floor(ru / 120) % 4];
for (let k = 0; k < fr.length; k += 2) { const xx = x + fr[k], yy = y + fr[k + 1], i = yy * W + xx; if (xx >= 0 && xx < W && sky.has(i)) d[i] = game ? '#070918' : '#05071a'; }
}
const nm = game ? 9 : 16, hwAt = s => b.r0 * (1 - s) + b.r1 * s;
for (let m = 0; m < nm; m++) {
const life = 8000 + raven_h(m * 13 + 2) * 6000, off = raven_h(m * 29 + 7) * life, tt = t + off, n = Math.floor(tt / life), ph = (tt - n * life) / life;
const sd = m * 131 + n * 977, s = 0.12 + raven_h(sd) * 0.7 + ph * 0.07, q = (raven_h(sd + 1) - 0.5) * 1.5 + Math.sin(ph * 6.283 + raven_h(sd + 2) * 6) * 0.14;
const hw = hwAt(s), x = Math.round(g.wx + M.ux * s * M.al - M.uy * q * hw), y = Math.round(g.wy + M.uy * s * M.al + M.ux * q * hw), i = y * W + x;
if (x < 0 || x >= W || y < 0 || y >= H || !air[i]) continue;
const fade = ph < 0.15 || ph > 0.85 ? 0.22 : 0.48, k = (game ? 0.6 : 1) * fade * (1 - lv * 0.12);
d[i] = home_raven_mx(d[i] || base.d[i], '#dfe6ff', Math.round(k * 20) / 20);
}
M.stars.forEach((i, k) => { const per = 3100 + k * 1300, u = ((t + k * 2111) % per + per) % per; if (u < 380 && !d[i]) d[i] = home_raven_mx(base.d[i], '#0a1030', 0.5); });
if (!game) {
if (info.flame && M.halo) {
const [f0, fy0] = info.flame, step = Math.floor(t / 110), fl = [0, 1, 0, -1, 0, 0, 1][step % 7], tall = [0, 1, 1, 0, 1, 0, 0][Math.floor(t / 150) % 7];
const hl = [1, 2, 1, 1, 2, 0, 1][Math.floor(t / 130) % 7], H2 = M.halo;
for (let k = 0; k < H2.cells.length; k++) d[H2.cells[k]] = H2.lv[hl][k];
const F = P.FLAME, fp = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = c; };
fp(f0, fy0, '#3a3e78'); fp(f0 + 1, fy0, F[1]);
for (let y = fy0 - 5; y < fy0; y++) { fp(f0, y, F[2]); fp(f0 + 1, y, F[2]); }
for (let y = fy0 - 4; y < fy0 - 1; y++) { fp(f0, y, F[3]); fp(f0 + 1, y, F[3]); }
fp(f0, fy0 - 3, F[4]); fp(f0 - 1, fy0 - 3, F[1]); fp(f0 + 2, fy0 - 3, F[1]); fp(f0 + 2, fy0 - 2, F[1]); fp(f0 - 1, fy0 - 2, F[1]);
fp(f0 + fl, fy0 - 6, F[2]); fp(f0 + 1 + fl, fy0 - 6, F[1]); if (tall) fp(f0 + fl, fy0 - 7, F[1]);
}
if (M.swSprite) {
const th = 0.05 * Math.sin(t / 4800 * 6.283) + 0.018 * Math.sin(t / 1900 * 6.283 + 1), q = Math.round(th / 0.012), key = q;
let px = M.swing.get(key);
if (!px) {
const a = q * 0.012, ca = Math.cos(a), sa = Math.sin(a), pvx = M.sw.x + 0.5, pvy = M.sw.y0, src = new Map();
for (const [x, y, c] of M.swSprite) src.set(x + ',' + y, c);
px = [];
let x0 = Infinity, x1 = -Infinity, y1 = -Infinity;
for (const [x, y] of M.swSprite) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
for (let y = M.sw.y0; y <= y1 + 2; y++) for (let x = x0 - 4; x <= x1 + 4; x++) {
const dx = x + 0.5 - pvx, dy = y + 0.5 - pvy, sx = Math.floor(pvx + dx * ca + dy * sa), sy = Math.floor(pvy - dx * sa + dy * ca), c = src.get(sx + ',' + sy);
if (c) px.push(x, y, c);
}
M.swing.set(key, px);
}
for (let k = 0; k < px.length; k += 3) { const x = px[k], y = px[k + 1]; if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = px[k + 2]; }
if (Math.abs(q) >= 5) { const last = px.length - 3; if (last >= 0) { const x = px[last], y = px[last + 1]; if (x >= 0 && x < W && y >= 0 && y < H) d[y * W + x] = '#fff2d0'; } }
}
info.glints.forEach(([x, y, warm], k) => {
if (k % 3) return;
const per = 6100 + (k * 977) % 5300, u = ((t + k * 1531) % per + per) % per;
if (u >= 150 || x < 0 || x >= W || y < 0 || y >= H) return;
d[y * W + x] = warm ? '#f6e2a0' : '#c8d4f0';
});
}
return out;
};
return { base, fx };
}
return { scene: scene_raven, door: typeof door_raven === 'function' ? door_raven : null, kit: typeof kit_raven === 'function' ? kit_raven : null, times: typeof raven_TIMES === 'object' ? raven_TIMES : null, home: typeof home_raven === 'function' ? home_raven : null };
},
