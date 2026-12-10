dread: () => {
const dread_R = {
stone: ['#050406', '#09070a', '#0d0b0e', '#121013', '#181517', '#1f1a1b', '#272120', '#302824', '#3b3029', '#473a30', '#554536', '#65513e', '#776047', '#8a7051', '#9e815d'],
tomb: ['#060507', '#0a090b', '#0f0d0f', '#151214', '#1c1819', '#241f1e', '#2d2723', '#373028', '#433a2f', '#504536', '#5f513e', '#706047', '#837050', '#97815b', '#ab9367', '#bea574'],
moss: ['#050705', '#080b08', '#0c100b', '#11160f', '#161d13', '#1c2517', '#232e1b', '#2b381f', '#344324', '#3e4f29'],
bile: ['#070a06', '#0b1109', '#10180c', '#16200f', '#1c2913', '#233317', '#2b3d1b', '#344820', '#3e5325', '#4a5f2b', '#576c32', '#677a3a', '#7b8a45', '#929c54'],
bone: ['#110e0b', '#1b1712', '#262019', '#322a20', '#3f3628', '#4e4331', '#5e513b', '#706146', '#837252', '#97845f', '#ab976d', '#bfaa7d', '#d1bd8f', '#e0cea3', '#ecdeb8'],
linen: ['#0e0c09', '#16130f', '#1f1b15', '#29231b', '#342d22', '#40382a', '#4d4332', '#5b4f3b', '#6a5c45', '#7a6a50', '#8b795b'],
hood: ['#070405', '#0c0707', '#120a09', '#180d0c', '#1f110f', '#271613', '#2f1b17', '#38211b', '#41271f', '#4b2d24', '#553429', '#5f3b2f', '#6a4335'],
robe: ['#060506', '#0a090a', '#0f0d0d', '#151211', '#1b1815', '#221e19', '#2a251e', '#332c24', '#3d342a', '#483d31', '#544738', '#615240'],
skin: ['#0c0c0b', '#131410', '#1b1c16', '#24251d', '#2e2f25', '#39392d', '#454536', '#525240', '#60604a', '#6f6e55', '#7f7d61', '#908d6e', '#a29e7c', '#b4af8b'],
nail: ['#0d0b0a', '#1a1613', '#29231d', '#3a3128', '#4d4235'],
rust: ['#0e0706', '#170b08', '#21100b', '#2b150e', '#361a11', '#422015', '#4e2619', '#5a2d1d', '#663422', '#723c27', '#7e452d', '#8a4e33'],
iron: ['#050507', '#09090c', '#0f0f13', '#15151a', '#1c1c22', '#24242b', '#2d2d35', '#373740', '#43434c', '#505059', '#5e5e67'],
wax: ['#1b150e', '#2a2116', '#3a2e1e', '#4c3d28', '#5f4d33', '#735e3e', '#88704a', '#9d8357', '#b29665', '#c6a975', '#d7bb87', '#e5cc9c', '#f0dcb3'],
wood: ['#080605', '#0e0a08', '#150f0b', '#1d150f', '#261b13', '#302217', '#3b2a1c', '#473322'],
coin: ['#1a1208', '#2b1f0d', '#412f13', '#5a4119', '#745520', '#8f6a28', '#aa8033', '#c49841', '#dbb258', '#ecca78'],
scale: ['#090b09', '#0f120f', '#151a15', '#1c221b', '#232b22', '#2b3529', '#344031', '#3e4b3a'],
pale: ['#14110e', '#1f1a16', '#2b241e', '#382f27', '#463b31', '#55483c', '#655648', '#756555'],
oxb: ['#0e0607', '#16090a', '#1f0d0d', '#291211', '#341715', '#401d19', '#4c231e'],
cyan: ['#061216', '#0a1d23', '#102b33', '#183c47', '#22505e', '#2e6677', '#3d7f92', '#5099ab', '#6cb5c4'],
viol: ['#0d0914', '#150f20', '#1e152e', '#281c3e', '#33244f', '#3f2d61', '#4c3774', '#5c4487', '#6e559b'],
green: ['#0b1208', '#12200c', '#1b3011', '#264216', '#33561b', '#426a20', '#548026'],
amber: ['#150c05', '#241507', '#371f0a', '#4c2b0d', '#633811', '#7a4615', '#93561b'],
murk: ['#0c080e', '#140d17', '#1d1221', '#27182c', '#311e37', '#3c2543'],
tile: ['#2a251d', '#3d362a', '#544a3a', '#6c604b', '#85775d', '#9d8e70', '#b4a482', '#c8b894', '#d8c9a6'],
cold: ['#07080b', '#0b0d11', '#101318', '#161a20', '#1d2229', '#252b33', '#2e353e', '#38404a', '#434c57'],
water: ['#0a0c0c', '#111515', '#192020', '#222b2a', '#2e3936', '#3c4943', '#4e5c52', '#667263', '#848c74', '#a6a888'],
};
const dread_C = {
void: '#040304', ink: '#070506',
fl0: '#fffbe8', fl1: '#ffeaa6', fl2: '#ffc65a', fl3: '#f2902e', fl4: '#b8501a', wick: '#140c08', halo: '#ffb24a',
shine: '#e4ea8c', shine1: '#8a9452', rimG: '#7f9a46', smoke: '#4a443e', drop: '#d6cca8', drop2: '#6e7468',
tileInk: '#231c2c', cEye: '#b8be7c',
};
const dread_cache = new Map(), dread_miss = { n: 0 };
function dread_memo(key, fn) {
let v = dread_cache.get(key);
if (!v) { if (dread_cache.size > 900) dread_cache.clear(); dread_miss.n++; v = fn(); dread_cache.set(key, v); }
return v;
}
function dread_sparse(L) {
const idx = [], col = [];
for (let i = 0; i < L.d.length; i++) if (L.d[i]) { idx.push(i); col.push(L.d[i]); }
const I = Int32Array.from(idx);
return { idx: I, col, w: L.w, xs: Int16Array.from(I, i => i % L.w), ys: Int16Array.from(I, i => Math.floor(i / L.w)) };
}
function dread_paint(dst, part, dx = 0, dy = 0) {
if (dx || dy) {
const { xs, ys, col } = part, w = dst.w, h = dst.h;
for (let k = 0; k < xs.length; k++) { const x = xs[k] + dx, y = ys[k] + dy; if (x >= 0 && y >= 0 && x < w && y < h) dst.d[y * w + x] = col[k]; }
} else { const { idx, col } = part; for (let k = 0; k < idx.length; k++) dst.d[idx[k]] = col[k]; }
}
function dread_box(L) {
const d = L.d, w = L.w; let x0 = w, x1 = -1, y0 = -1, y1 = -1;
for (let i = 0; i < d.length; i++) if (d[i]) { const y = (i / w) | 0, x = i - y * w; if (y0 < 0) y0 = y; y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
return y0 < 0 ? null : [x0, y0, x1, y1];
}
function dread_outline(L, k, ink) {
const b = dread_box(L); if (!b) return L;
const w = L.w, h = L.h, d = L.d, add = [];
const X0 = Math.max(0, b[0] - 1), X1 = Math.min(w - 1, b[2] + 1), Y0 = Math.max(0, b[1] - 1), Y1 = Math.min(h - 1, b[3] + 1);
for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
const i = y * w + x; if (d[i]) continue;
const n = (y > 0 ? d[i - w] : null) || (x > 0 ? d[i - 1] : null) || (x < w - 1 ? d[i + 1] : null) || (y < h - 1 ? d[i + w] : null);
if (n) add.push(i, dread_mix(n, ink, k));
}
for (let j = 0; j < add.length; j += 2) d[add[j]] = add[j + 1];
return L;
}
function dread_put(L, S) {
if (S.w !== L.w || S.h !== L.h || L.mode !== 'over') { L.put(S); return; }
const b = dread_box(S); if (!b) return;
for (let y = b[1]; y <= b[3]; y++) for (let x = b[0]; x <= b[2]; x++) { const i = y * L.w + x, c = S.d[i]; if (c) L.d[i] = c; }
}
const dread_mod = (a, n) => ((a % n) + n) % n;
const dread_mixM = new Map();
function dread_mix(a, b, t) { const k = a + b + t; let v = dread_mixM.get(k); if (v === undefined) { if (dread_mixM.size > 20000) dread_mixM.clear(); v = mix(a, b, t); dread_mixM.set(k, v); } return v; }
const dread_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dread_bay = ((B4) => (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16)(dread_B4);
const dread_q = ((B4, M) => function (ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += ((B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5) * d;
return ramp[M.max(0, M.min(n, M.round(f)))];
})(dread_B4, Math);
const dread_hash = ((imul) => (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; })(Math.imul);
function dread_inPoly(P, x, y) {
let c = false;
for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
const xi = P[i][0], yi = P[i][1], xj = P[j][0], yj = P[j][1];
if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
}
return c;
}
function dread_segD(P, x, y) {
let best = 1e9;
for (let i = 0; i + 1 < P.length; i++) {
const [ax, ay] = P[i], [bx, by] = P[i + 1], dx = bx - ax, dy = by - ay;
const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
}
return best;
}
function dread_tube(L, ax, ay, bx, by, w0, w1, fn) {
const r = Math.max(w0, w1) / 2 + 1, dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy, len = Math.sqrt(len2), px = -dy / len, py = dx / len;
for (let y = Math.floor(Math.min(ay, by) - r); y <= Math.ceil(Math.max(ay, by) + r); y++) for (let x = Math.floor(Math.min(ax, bx) - r); x <= Math.ceil(Math.max(ax, bx) + r); x++) {
const qx = x + 0.5 - ax, qy = y + 0.5 - ay, t = Math.max(0, Math.min(1, (qx * dx + qy * dy) / len2));
const ex = qx - t * dx, ey = qy - t * dy, hw = (w0 + (w1 - w0) * t) / 2;
if (ex * ex + ey * ey > hw * hw) continue;
const c = fn(x, y, t, (ex * px + ey * py) / hw, px, py);
if (c) L.p(x, y, c);
}
}
const dread_LV = [{ I: 0.55, k: 34, fy: 78 }, { I: 0.88, k: 42, fy: 76 }, { I: 1.0, k: 46, fy: 75 }];
const dread_L = ((LV, sqrt) => function (G, lv, x, y, z, nx, ny, nz, km = 1) {
if (lv < 0) return 0;
const P = LV[lv];
if (P.c !== undefined) { const w = 0.18 + 0.82 * (nx * P.dx + ny * P.dy + nz * P.dz); return w > 0 ? P.c * w : 0; } // a level of the entrance's moving light
const lx = G.LX - x, ly = P.fy - y - 0.5, lz = G.LZ - z;
const d2 = sqrt(lx * lx + ly * ly), d3 = sqrt(d2 * d2 + lz * lz);
const dot = (nx * lx + ny * ly + nz * lz) / d3, f = d2 / (P.k * km), w = 0.18 + 0.82 * dot;
return w > 0 ? P.I / (1 + f * f) * w : 0;
})(dread_LV, Math.sqrt);
const dread_G = ((exp, sqrt) => (G, x, y) => { const dx = x + 0.5 - G.gx, dy = (y + 0.5 - G.gy) * 1.25; return exp(-sqrt(dx * dx + dy * dy) / 40); })(Math.exp, Math.sqrt);
const dread_E = ((exp, sqrt) => (G, x, y) => { const dx = x + 0.5 - G.ex, dy = (y + 0.5 - G.ey) * 1.3; return exp(-sqrt(dx * dx + dy * dy) / 24); })(Math.exp, Math.sqrt);
const dread_calm = ((M) => {
const box = (x, y, x0, y0, x1, y1) => { const dx = M.max(x0 - x, 0, x - x1), dy = M.max(y0 - y, 0, y - y1); return M.max(0, 1 - M.sqrt(dx * dx + dy * dy) / 8); };
return (x, y, W) => (y >= 48 || (x >= 104 && x <= W - 111)) ? 1 : 1 - 0.4 * M.max(box(x, y, 8, 8, 96, 40), box(x, y, W - 102, 10, W - 8, 36));
})(Math);
const dread_wg = ((M, R, bay, mixf, max, min, round) => function (ramp, vw, vg, x, y, ve = 0) {
const v = vw + vg, n = ramp.length - 1, b = bay(x, y) - 0.5;
const ci = max(0, min(n, round(v * n + b * 0.5)));
let se = 0, sg = 0, ie = 0, ig = 0;
if (ve > 0.015) { se = max(0, min(3, round(min(1, ve / v) * 3 + b * 0.9))); if (se) ie = max(0, min(11, round(v * 1.25 * 11 + b * 0.5))); }
if (vg >= 0.012) { sg = max(0, min(3, round(min(1, vg / v) * 3 + b * 0.9))); if (sg) ig = max(0, min(9, round(v * 1.5 * 9 + b * 0.5))); }
if (!se && !sg) return ramp[ci];
const key = (((((ramp === R.stone ? 0 : 1) * 16 + ci) * 4 + se) * 12 + ie) * 4 + sg) * 10 + ig;
let c = M.get(key);
if (c === undefined) {
c = ramp[ci];
if (se) c = mixf(c, R.rust[ie], se / 3 * 0.55);
if (sg) c = mixf(c, R.moss[ig], sg / 3 * 0.8);
M.set(key, c);
}
return c;
})(new Map(), dread_R, dread_bay, mix, Math.max, Math.min, Math.round);
function dread_geom(W, H) {
const cx = Math.max(Math.round(W / 2) - 4, 114); // narrow screens: sit him right so the hood clears the sign
return {
cx, W, H,
LX: cx + 42, LZ: 22, // the candle flame
PY: 57, MY: 43, // the head's pivot (the neck), the mask's middle
lidY: 92, tx0: cx - 96, tx1: cx + 96, lx0: cx - 103, lx1: cx + 89, // the lid's top plane; the chest; the lid, slid left
floorY: 88, // where the wall meets the floor
gc: cx - 116, gx: cx - 115, gy: 70, // the gate; its glow
cageX: cx - 60, dripX: cx + 66, dripY: 31, cupY: 88,
pud: [cx - 110, 104], // the puddle in front of the gate
ex: cx + 148, ey: 80, // the brazier's embers
};
}
const dread_TILT = [0, 4, 8, 12, -5];
function dread_time(t) {
const m = dread_mod;
const fk = Math.floor(t / 90), h = dread_hash(fk, 17, 3);
let fr = h < 0.17 ? 1 : h < 0.34 ? 2 : h < 0.5 ? 3 : 0;
let lv = fr === 3 || dread_hash(fk, 5, 9) < 0.22 ? 1 : 2, smoke = -1;
const gp = m(t, 8300);
if (gp >= 5200 && gp < 6100) {
const s = gp - 5200;
if (s < 140) { fr = 3; lv = 1; } else if (s < 640) { fr = 4 + (fk & 1); lv = 0; } else { fr = 3; lv = 1; }
smoke = s / 900;
}
const hp = m(t, 10400);
let tilt = 0, hdy = 0, eye = 0;
if (hp >= 2600 && hp < 3500) tilt = 1 + Math.floor((hp - 2600) / 300);
else if (hp >= 3500 && hp < 6300) tilt = 3;
else if (hp >= 6300 && hp < 7200) tilt = 3 - Math.floor((hp - 6300) / 300);
if (hp >= 8400 && hp < 8480) { tilt = 4; hdy = 1; } else if (hp >= 8550 && hp < 8610) tilt = 4;
if (tilt === 2) eye = 1; else if (tilt === 3) eye = 2;
if (hp >= 4650 && hp < 4790) eye = 0;
if (hp >= 5250 && hp < 6000) eye = 3;
const b = m(t, 4300) < 1900 ? 1 : 0;
const dp = m(t, 5900);
let drum = 0;
for (const s0 of [900, 1420]) for (let i = 0; i < 4; i++) { const s = s0 + i * 85; if (dp >= s && dp < s + 70) drum = i + 1; }
const cp = m(t, 3700);
const coin = cp >= 2300 && cp < 2300 + 8 * 80 ? Math.floor((cp - 2300) / 80) : 0;
const dr = m(t, 3300);
const cb = m(t, 4700), cblink = (cb >= 3100 && cb < 3250) ? 1 : 0;
const rp = m(t + 2600, 4900);
return { fk, fr, lv, smoke, tilt, hdy, eye, b, drum, coin, dr, cblink, rp };
}
const dread_TIMES = { enter: 5000, buy: 1500, no: 1300 };
function dread_pose(T, st) {
const P = { hide: 0, by: 0, hx: 0, hy: T.hdy, tilt: T.tilt, eye: T.eye, coin: T.coin, cdx: 0, cdy: 0, drum: T.drum, ddy: 0, dPre: 0, fly: null, fr: T.fr, lv: T.lv, smoke: T.smoke };
if (!st) return P;
const gut = () => { P.fr = 4 + (T.fk & 1); P.lv = 0; };
const roll = (a, s0) => { const k = a - s0; return k >= 0 && k < 340 && k % 85 < 70 ? 1 + Math.floor(k / 85) : 0; };
if (st.act === 'buy' && st.at >= 0 && st.at < dread_TIMES.buy) {
const a = st.at;
if (a < 150) { P.hy = -1; P.tilt = 4; P.eye = 2; P.cdy = 1; P.coin = 0; }
else if (a < 650) {
const u = (a - 150) / 500;
P.hy = -1; P.tilt = 4; P.eye = 2; P.coin = 8; P.cdy = a < 230 ? -1 : 0;
P.fly = { x: -Math.round(6 * Math.sin(Math.PI * u)), y: -Math.round(4 * 22 * u * (1 - u)), f: Math.floor((a - 150) / 70) % 8 };
} else if (a < 760) { P.hy = 0; P.tilt = 0; P.eye = 2; P.coin = 0; P.cdy = a < 700 ? 2 : 1; }
else if (a < 1180) { P.hy = a < 820 ? 2 : a < 880 ? 5 : 8; P.by = a < 820 ? 1 : a < 880 ? 2 : 3; P.tilt = 1; P.eye = 1; P.coin = 0; P.drum = roll(a, 830); }
else if (a < 1360) { P.hy = a < 1240 ? 4 : -1; P.by = a < 1240 ? 1 : -1; P.tilt = 0; P.eye = 2; P.coin = 0; }
else if (a < 1430) { P.hy = 0; P.eye = 2; }
return P;
}
if (st.act === 'no' && st.at >= 0 && st.at < dread_TIMES.no) {
const a = st.at;
if (a < 150) { P.ddy = a < 60 ? -4 : -9; P.hy = -1; P.by = -1; P.tilt = 4; P.eye = 2; P.drum = 0; }
else if (a < 210) { P.ddy = 1; P.by = 1; P.tilt = 0; P.eye = 2; P.drum = 0; gut(); }
else if (a < 270) { P.ddy = 0; P.eye = 2; P.drum = 0; gut(); }
else if (a < 1050) {
const k = Math.floor((a - 270) / 130), amp = [2, 2, 2, 1, 1, 0][k], dir = k & 1 ? -1 : 1;
P.coin = k >= 5 ? 11 : k & 1 ? 10 : 9; P.cdx = k >= 5 ? 0 : k & 1 ? 2 : -1; P.cdy = k === 0 ? 1 : 0;
P.hx = dir * amp; P.tilt = amp ? (dir > 0 ? 1 : 4) : 0; P.eye = 2; P.drum = 0;
if (a < 420) gut();
} else if (a < 1180) { P.coin = 11; P.cdy = a < 1110 ? 1 : 2; P.eye = 2; P.tilt = 0; }
else if (a < 1240) { P.coin = 0; P.cdy = -1; P.eye = 2; }
return P;
}
return P;
}
function scene_dread(W, H, t, st, ov) {
if (st && st.in !== undefined && st.in >= 0 && st.in < dread_TIMES.enter) return dread_enter(W, H, t, st.in);
const G = dread_geom(W, H), T = dread_time(t), P = dread_pose(T, st), lv = P.lv;
const m0 = dread_miss.n;
const bg = dread_memo(`bg|${W}|${H}|${lv}`, () => dread_bg(W, H, G, lv));
const bgD = dread_memo(`bg|${W}|${H}|D`, () => dread_bg(W, H, G, -1));
const out = Layer(W, H), d = out.d, bd = bg.d, dd = bgD.d, n = d.length;
for (let i = 0; i < n; i++) d[i] = bd[i];
if (!P.hide) {
const far = Math.abs(P.by) > 3, sk = dread_silKey(P, T.b, far);
const sh = dread_memo(`sh|${W}|${H}|${sk}|${P.fr}`, () => dread_shadow(W, H, G, P, T.b, far, sk));
const off = far ? Math.round(dread_SHF[P.fr][2] * P.by) * W : 0;
for (let k = 0; k < sh.core.length; k++) { const i = sh.core[k] + off; if (i >= 0 && i < n && dd[i]) d[i] = dd[i]; }
for (let k = 0; k < sh.pen.length; k++) { const i = sh.pen[k] + off; if (i >= 0 && i < n && dd[i]) d[i] = dread_mix(bd[i], dd[i], 0.55); }
}
dread_ripple(out, G, T);
dread_embers(out, G, t);
const cage = dread_memo(`cage|${W}|${H}|${lv}`, () => dread_sparse(dread_cage(W, H, G, lv)));
dread_paint(out, cage);
dread_cageEyes(out, G, T);
dread_drip(out, G, T, 0);
const by = P.by - T.b;
if (!P.hide) {
dread_paint(out, dread_part('body', W, H, G, lv, 0), 0, by);
if (ov && ov.head) dread_paint(out, ov.head, 0, by);
else dread_paint(out, dread_part('head', W, H, G, lv, P.tilt * 4 + P.eye), P.hx, P.hy + by);
dread_paint(out, dread_part('coin', W, H, G, lv, P.coin), P.cdx, P.cdy + by + (ov ? ov.cdy : 0));
if (P.fly) dread_flyCoin(out, G, P, by);
if (P.dPre) dread_paint(out, dread_part('drum', W, H, G, lv, P.drum), 0, P.ddy);
}
dread_paint(out, dread_memo(`tomb|${W}|${H}|${lv}`, () => dread_sparse(dread_tomb(W, H, G, lv))));
if (!P.hide && !P.dPre) { if (ov && ov.drum) dread_paint(out, dread_part('drum', W, H, G, lv, ov.drum[0]), 0, ov.drum[1]); else dread_paint(out, dread_part('drum', W, H, G, lv, P.drum), 0, P.ddy); }
dread_drip(out, G, T, 1);
dread_flame(out, G, P, t);
if (!st && dread_miss.n === m0) dread_warm(W, H, G);
return out;
}
const dread_WARM = [];
for (const lv of [2, 1, 0]) { for (const s of [18, 6, 2, 5]) dread_WARM.push(['head', lv, s]); for (const s of [8, 9, 10, 11]) dread_WARM.push(['coin', lv, s]); }
function dread_warm(W, H, G) {
for (const [kind, lv, s] of dread_WARM) if (!dread_cache.has(`${kind}|${W}|${H}|${lv}|${s}`)) { dread_part(kind, W, H, G, lv, s); return; }
}
function dread_part(kind, W, H, G, lv, s) {
return dread_memo(`${kind}|${W}|${H}|${lv}|${s}`, () => {
if (kind === 'body') return dread_sparse(dread_body(W, H, G, lv));
if (kind === 'head') return dread_sparse(dread_head(W, H, G, lv, Math.floor(s / 4), s % 4));
if (kind === 'coin') return dread_sparse(dread_coinArm(W, H, G, lv, s));
return dread_sparse(dread_drumHand(W, H, G, lv, s));
});
}
function dread_flyCoin(out, G, P, by) {
const R = dread_R, CF = dread_COIN[P.fly.f], cw = CF[0].length, x0 = G.cx - 7 - Math.floor(cw / 2) + P.cdx + P.fly.x, y0 = 58 + P.fly.y + by;
const cc = { a: 0.22, b: 0.42, c: 0.66, d: 0.9 }, lit = Math.max(1.05, 0.55 + dread_L(G, P.lv, G.cx - 7, 60, 8, 0.5, 0.3, 0.8, 1.6) * 1.4), back = P.fly.f >= 3 && P.fly.f <= 5 ? 0.7 : 1;
CF.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const r = CF[j + v], c2 = r && r[i + u]; if (!c2 || c2 === '.') out.p(x0 + i + u, y0 + j + v, dread_C.ink); } }));
CF.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') out.p(x0 + i, y0 + j, dread_q(R.coin, cc[ch] * back * lit, x0 + i, y0 + j)); }));
if (P.fly.f === 0 || P.fly.f === 7 || P.fly.f === 1) out.p(x0 + cw - 1 - (P.fly.f === 0 ? 1 : 0), y0 + 1, dread_C.fl1);
}
const dread_SHF = [[0, 75, 1.27], [-1, 75.5, 1.29], [1, 75.5, 1.29], [0, 76.5, 1.25], [0, 79, 1.4], [-1, 79.5, 1.44]];
function dread_silKey(P, b, far) {
const by = far ? 0 : P.by;
return `${P.tilt}|${b}|${by}|${P.hx}|${P.hy}|${P.coin >= 9 ? P.coin : 0}|${P.cdx}|${P.cdy}|${far || P.dPre ? 'x' : P.ddy}`;
}
function dread_shadow(W, H, G, P, b, far, sk) {
const S = dread_memo(`sil|${W}|${H}|${sk}`, () => {
const sil = new Uint8Array(W * H), by = (far ? 0 : P.by) - b;
let x0 = W, x1 = 0, y0 = H, y1 = 0;
const add = (part, dx, dy) => { for (let k = 0; k < part.idx.length; k++) { const x = part.xs[k] + dx, y = part.ys[k] + dy; if (y < 0 || y >= H || x < 0 || x >= W) continue; sil[y * W + x] = 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } };
add(dread_part('body', W, H, G, 1, 0), 0, by);
add(dread_part('head', W, H, G, 1, P.tilt * 4), P.hx, P.hy + by);
add(dread_part('coin', W, H, G, 1, P.coin >= 9 ? P.coin : 0), P.cdx, P.cdy + by);
if (!far && !P.dPre) add(dread_part('drum', W, H, G, 1, 0), 0, P.ddy);
return { sil, x0, x1, y0, y1 };
});
const { sil } = S, [fx, fy, s] = dread_SHF[P.fr], Cx = G.LX + 0.5 + fx, Cy = fy, s2 = s * 1.04, F = Math.floor;
const core = [], pen = [];
const bx0 = Math.max(0, F(Cx + (S.x0 - Cx) * s2) - 1), bx1 = Math.min(W - 1, Math.ceil(Cx + (S.x1 + 1 - Cx) * s2) + 1);
const by0 = Math.max(0, F(Cy + (S.y0 - Cy) * s2) - 1), by1 = Math.min(G.floorY - 1, Math.ceil(Cy + (S.y1 + 1 - Cy) * s2) + 1);
const nx = bx1 - bx0 + 1, mx1 = new Int32Array(nx), mx2 = new Int32Array(nx);
for (let x = bx0; x <= bx1; x++) { mx1[x - bx0] = F(Cx + (x + 0.5 - Cx) / s); mx2[x - bx0] = F(Cx + (x + 0.5 - Cx) / s2); }
for (let y = by0; y <= by1; y++) {
const my1 = F(Cy + (y + 0.5 - Cy) / s), my2 = F(Cy + (y + 0.5 - Cy) / s2);
const r1 = my1 >= 0 && my1 < H ? my1 * W : -1, r2 = my2 >= 0 && my2 < H ? my2 * W : -1;
for (let x = bx0; x <= bx1; x++) {
const a = mx1[x - bx0], b = mx2[x - bx0];
if (r1 >= 0 && a >= 0 && a < W && sil[r1 + a]) core.push(y * W + x);
else if (r2 >= 0 && b >= 0 && b < W && dread_bay(x, y) < 0.5 && sil[r2 + b]) pen.push(y * W + x);
}
}
return { core: Int32Array.from(core), pen: Int32Array.from(pen) };
}
function dread_blocks(W, G) {
return dread_memo(`blk|${W}`, () => {
const rows = [], HS = [12, 14, 11, 13, 12, 15, 11, 13, 14, 12];
let y = G.floorY, r = 0;
while (y > -12) { const h = HS[r % HS.length]; rows.push({ y0: y - h, y1: y, r }); y -= h; r++; }
const rowOf = new Int16Array(G.floorY + 1);
rows.forEach((R, i) => { for (let yy = Math.max(0, R.y0); yy < R.y1; yy++) rowOf[yy] = i; });
for (const R of rows) {
const x0s = new Int16Array(W), x1s = new Int16Array(W), id = new Int32Array(W);
let x = G.cx - 400 - Math.floor(dread_hash(R.r, 7, 3) * 22), k = 0;
while (x < W) {
const w = 17 + Math.floor(dread_hash(R.r, k, 11) * 20);
for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { x0s[i] = x; x1s[i] = x + w - 1; id[i] = R.r * 1000 + k; }
x += w; k++;
}
R.x0s = x0s; R.x1s = x1s; R.id = id;
}
return { rows, rowOf };
});
}
function dread_bg(W, H, G, lv) {
const L = Layer(W, H);
dread_shade(L, W, H, G, lv);
if (lv < 0) return L; // the shadow's copy: only the wall and vault it can fall on
dread_gate(L, W, G, lv);
dread_chains(L, W, G, lv);
dread_niche(L, W, G, lv);
dread_far(L, W, G, lv);
dread_floor(L, W, H, G, lv);
dread_brazier(L, W, G, lv);
return L;
}
function dread_far(L, W, G, lv) {
const R = dread_R, cx = G.cx, { RX, J } = dread_BAY, bx = RX - J;
const sc = cx - 232 + 0.5;
if (sc + bx > 0) {
for (let y = 30; y < G.floorY; y++) for (let x = Math.max(0, Math.floor(sc - bx)); x <= Math.min(W - 1, sc + bx); x++) {
const B = dread_bayAt(G, x, y); if (B.w !== 'back') continue;
const sx = Math.floor(sc + bx) - x, s = Math.floor(sx / 6), tread = G.floorY - 4 - s * 5, p = sx % 6;
if (y < tread - 1) continue; // above the steps: the wall, as drawn
const cold = Math.exp(-Math.hypot(x - (sc - bx), (y - 30) * 1.4) / 40); // the light from the top of the stair
let v;
if (y === tread - 1 || y === tread) v = (y === tread - 1 ? 0.16 : 0.1) + 0.6 * cold + (p === 5 ? -0.06 : 0); // the tread, lit from above
else v = 0.05 + 0.18 * cold - (y - tread) * 0.006; // the riser
if (dread_hash(x, y, 81) < 0.08) v *= 0.75;
v += 0.02 + dread_L(G, lv, x, y, -30, 0, -0.5, 0.8) * 0.3;
L.p(x, y, dread_q(R.cold, v * dread_calm(x, y, W), x, y, 0.5));
}
for (let y = 30; y < G.floorY; y++) for (let x = Math.max(0, Math.floor(sc - bx)); x <= Math.min(W - 1, sc + bx); x++) {
const B = dread_bayAt(G, x, y); if (B.w !== 'back') continue;
const s = Math.floor((sc + bx - x) / 6), tread = G.floorY - 4 - s * 5;
if (y >= tread - 1) continue;
const cold = Math.exp(-Math.hypot(x - (sc - bx), (y - 30) * 1.4) / 34);
if (cold > 0.25 && dread_bay(x, y) < cold * 0.6) { const c = L.g(x, y); if (c) L.p(x, y, dread_mix(c, R.cold[4], 0.35)); }
}
}
const oc = Math.floor(cx + 232);
if (oc - bx < W) {
const T = Layer(W, L.h), rr = rnd(29), hump = (x) => G.floorY - 1 - 15 * Math.sqrt(Math.max(0, 1 - ((x - oc - 4) / 40) ** 2));
const lit = (x, y, k) => (0.1 + dread_L(G, lv, x, y, -28, -0.4, -0.3, 0.85, 1.1) * 1.3 + 0.55 * dread_E(G, x, y)) * k;
for (let x = oc - 44; x <= oc + 48; x++) for (let y = Math.ceil(hump(x)); y < G.floorY; y++) {
if (x < 0 || x >= W) continue;
const h = dread_hash(x, y, 91), top = y - hump(x) < 2;
T.p(x, y, h < 0.35 ? dread_q(R.bone, lit(x, y, top ? 0.4 : 0.22), x, y) : dread_q(R.stone, lit(x, y, 0.3), x, y));
}
for (let k = 0; k < 9; k++) {
const x0 = oc - 36 + Math.floor(rr() * 76), y0 = Math.ceil(hump(x0)) + 1 + Math.floor(rr() * 4), a = (rr() - 0.5) * 1.6 + (k % 2 ? Math.PI : 0), len = 6 + Math.floor(rr() * 5);
for (let i = 0; i <= len; i++) {
const x = Math.round(x0 + Math.cos(a) * i), y = Math.round(y0 - Math.abs(Math.sin(a)) * i * 0.6);
if (x < 0 || x >= W || y >= G.floorY) continue;
const end = i === 0 || i === len;
T.p(x, y, dread_q(R.bone, lit(x, y, end ? 0.75 : 0.6), x, y));
if (end) T.p(x, y - 1, dread_q(R.bone, lit(x, y, 0.55), x, y));
}
}
const SKS = [['.aaa.', 'abbba', 'bdbdb', '.bcb.', '..a..'], ['.aaa..', 'abbbaa', 'bbdbda', '.bbcb.', '..aa..'], ['.aa..', 'abba.', 'bdbba', 'bbdba', '.abb.']];
for (let k = 0; k < 7; k++) {
const sx = oc - 30 + Math.floor(rr() * 62), M = SKS[Math.floor(rr() * 3)], sy = Math.ceil(hump(sx + 2)) - 3 + Math.floor(rr() * 3), kk = 0.55 + rr() * 0.45;
M.forEach((row, j) => [...row].forEach((ch, i) => {
const x = sx + i, y = sy + j; if (ch === '.' || x < 0 || x >= W || y >= G.floorY) return;
T.p(x, y, ch === 'd' ? R.stone[0] : dread_q(R.bone, lit(x, y, (ch === 'a' ? 0.55 : ch === 'b' ? 0.8 : 0.65) * kk), x, y));
}));
}
dread_outline(T, 0.7, dread_C.ink);
dread_put(L, T);
}
}
function dread_gate(L, W, G, lv) {
const R = dread_R, gc = G.gc, AY = 62, RR = 16, FY = G.floorY;
if (gc + 22 < 0) return;
const inOpen = (x, y) => { const u = x + 0.5 - (gc + 0.5); return Math.abs(u) <= RR && (y + 0.5 >= AY || u * u + (y + 0.5 - AY) ** 2 <= RR * RR); };
for (let y = AY - RR - 4; y < FY; y++) for (let x = gc - RR - 4; x <= gc + RR + 4; x++) {
if (x < 0 || x >= W) continue;
const u = x + 0.5 - (gc + 0.5), calm = dread_calm(x, y, W);
if (inOpen(x, y)) {
const dx = x + 0.5 - (gc + 1.5), dy = y + 0.5 - 73, HW = 4.5, TOP = 8, BOT = 8;
const a = Math.abs(dx) / HW, b = dy < 0 ? -dy / TOP : dy / BOT, m = Math.max(a, b), t = 1 / Math.max(1, m); // 1 at the far end
let v;
if (m <= 1) { // the far wall, the turn's mouth on its right
v = 0.3 + 0.22 * (dx + HW) / (2 * HW);
if (dx > 1.5 && dy > -3) v = 0.62 + 0.12 * (dy + 3) / 11;
if (dx > 0.5 && dx <= 1.5 && dy > -3) v = 0.16;
} else if (a >= b) { // a side wall: the left one faces the light
v = (dx < 0 ? 0.08 + 0.34 * t * t : 0.04 + 0.14 * t * t);
if (((1 / t) * 2.2) % 1 < 0.18) v *= 0.6;
} else if (dy < 0) v = 0.03 + 0.1 * t * t; // the ceiling
else { // the floor, wet, a streak of the light along it
v = 0.06 + 0.32 * t * t * (dx > -1 ? 1.15 : 0.8);
if (((1 / t) * 2.6) % 1 < 0.2 && dread_hash(x, y, 5) > 0.3) v += 0.1 * t;
}
L.p(x, y, dread_q(R.bile, v * calm, x, y, 0.5));
continue;
}
const ur = Math.sqrt(u * u + Math.min(0, y + 0.5 - AY) ** 2);
if (ur <= RR + 4 && (y + 0.5 >= AY - RR - 4)) {
if (y + 0.5 < AY && ur > RR + 4) continue;
const e = ur - RR; // 0 at the opening's edge .. 4 at the outside
const a = Math.atan2(Math.min(0, y + 0.5 - AY), u);
const joint = y + 0.5 < AY ? Math.abs(((a + Math.PI) / 0.33) % 1 - 0.5) > 0.42 : (y - AY) % 7 === 0;
let alb = 0.9 + 0.2 * dread_hash(Math.round(a * 3), y >> 3, 3), nx = 0, ny = 0, nz = 1;
if (e < 1.2) { nx = -u / ur * 0.7; ny = -Math.min(0, y + 0.5 - AY) / ur * 0.7; nz = 0.7; }
if (joint || e > 3.4) alb = 0.38;
const vw = 0.05 * alb + alb * dread_L(G, lv, x, y, -27, nx, ny, nz) * 1.05;
const vg = alb * (e < 1.5 ? 0.55 : 0.32) * dread_G(G, x, y);
L.p(x, y, dread_wg(R.stone, vw * calm, vg * calm, x, y));
}
}
const bars = [-13, -8, -3, 2, 7, 12];
for (let y = AY - RR; y < FY; y++) for (const bo of bars) for (let i = 0; i < 2; i++) {
const x = gc + bo + i; if (x < 0 || x >= W || !inOpen(x, y)) continue;
let v = i === 0 ? 0.16 : 0.28;
const rs = dread_hash(x, y >> 1, 23);
const warm = dread_L(G, lv, x, y, -26, i ? 0.7 : -0.7, 0, 0.7);
let c = rs < 0.2 ? dread_q(R.rust, (0.2 + warm * 1.4) * (i ? 1.15 : 0.8), x, y) : dread_q(R.iron, v + warm * 1.4, x, y);
if (i === 0 && rs > 0.5) c = mix(c, R.bile[5], 0.35);
L.p(x, y, c);
}
for (const by of [60, 79]) for (let x = gc - RR; x <= gc + RR; x++) for (let j = 0; j < 2; j++) {
if (!inOpen(x, by + j) || x < 0 || x >= W) continue;
const onBar = bars.some(b => x === gc + b || x === gc + b + 1);
const warm = dread_L(G, lv, x, by + j, -26, 0, j ? 0.6 : -0.6, 0.8);
L.p(x, by + j, onBar && j === 0 ? dread_q(R.iron, 0.4 + warm * 1.4, x, by) : dread_q(dread_hash(x, by, 4) < 0.3 ? R.rust : R.iron, (j ? 0.14 : 0.3) + warm * 1.3, x, by + j));
}
for (let i = 0; i < 9; i++) { const x = gc + 6 + i, y = 69 + Math.round(Math.sin(i * 0.7) * 1.2); if (x < W) L.p(x, y, dread_q(i & 1 ? R.iron : R.rust, i & 1 ? 0.3 : 0.45, x, y)); }
for (let y = 71; y < 77; y++) for (let x = gc + 9; x < gc + 14; x++) { if (x >= W || x < 0) continue; const e = y === 71 || x === gc + 9 || x === gc + 13; L.p(x, y, dread_q(dread_hash(x, y, 8) < 0.5 ? R.rust : R.iron, e ? 0.25 : 0.42 - (y - 71) * 0.05, x, y)); }
if (gc + 11 < W && gc + 11 >= 0) L.p(gc + 11, 74, R.rust[0]);
}
function dread_chains(L, W, G, lv) {
const R = dread_R, cx = G.cx, A = [cx + 78, 50], B = [cx + 110, 47];
const lt = (x, y) => 0.1 + dread_L(G, lv, x, y, -27, -0.5, 0.1, 0.85, 1.1) * 1.4 + 0.3 * dread_E(G, x, y);
const px = (x, y, v, rust) => { if (x >= 0 && x < W) L.p(x, y, dread_q(rust ? R.rust : R.iron, v, x, y)); };
const shade = (x, y) => { if (x >= 0 && x < W && L.g(x, y)) L.p(x, y, mix(L.g(x, y), R.stone[0], 0.45)); };
const chain = (path) => {
let d = 0, k = 0, next = 0;
for (let i = 1; i < path.length; i++) {
const [ax, ay] = path[i - 1], [bx, by] = path[i], sl = Math.hypot(bx - ax, by - ay);
while (next <= d + sl) {
const f = (next - d) / sl, x = Math.round(ax + (bx - ax) * f), y = Math.round(ay + (by - ay) * f), v = lt(x, y), rust = dread_hash(k, 3, 9) < 0.3;
shade(x + 1, y + 2); shade(x + 2, y + 2);
if (k % 2 === 0) { px(x - 1, y, v * 1.1, rust); px(x + 1, y, v * 0.6, rust); px(x, y - 1, v * 0.95, rust); px(x, y + 1, v * 0.55, rust); px(x, y, v * 0.25, 0); }
else { const ux = (bx - ax) / sl, uy = (by - ay) / sl; px(x, y, v * 1.15, rust); px(Math.round(x + ux), Math.round(y + uy), v * 0.8, rust); }
next += 2.2; k++;
}
d += sl;
}
};
const sling = [], hang = [];
for (let i = 0; i <= 40; i++) { const s = i / 40; sling.push([A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 12 * Math.sin(Math.PI * s)]); }
for (let y = B[1] + 2; y <= 73; y++) hang.push([B[0] + 1 + Math.sin(y * 0.35) * 0.6, y]);
chain(sling); chain(hang);
const mx = B[0] + 1, my = 77;
for (let a = 0; a < 28; a++) {
const an = a / 28 * Math.PI * 2; if (an > 4.4 && an < 5.4) continue;
for (const r of [2.6, 3.4]) { const x = Math.round(mx + Math.cos(an) * r * 1.2), y = Math.round(my + Math.sin(an) * r); px(x, y, lt(x, y) * (r > 3 ? 1.1 : 0.6) * (Math.cos(an) < 0 ? 1.2 : 0.8), a % 5 === 0); }
}
for (const [x0, y0] of [A, B]) { for (const [dx, dy, v] of [[-1, -1, 1.2], [0, -2, 1.1], [1, -1, 0.8], [1, 0, 0.6], [0, 1, 0.5], [-1, 0, 1]]) px(x0 + dx, y0 + dy, lt(x0, y0) * v, 0); px(x0, y0 - 1, 0.04, 0); px(x0, y0, 0.06, 0); }
}
function dread_niche(L, W, G, lv) {
const R = dread_R, x0 = G.cx + 126, y0 = 58, w = 20, h = 16;
if (x0 > W) return;
for (let y = y0 - 3; y < y0 + h + 2; y++) for (let x = x0 - 3; x < x0 + w + 3; x++) {
if (x < 0 || x >= W) continue;
const ax = x + 0.5 - x0 - w / 2, inside = Math.abs(ax) < w / 2 && y < y0 + h && (y >= y0 + 6 || (ax / (w / 2)) ** 2 + ((y + 0.5 - y0 - 6) / 6) ** 2 <= 1);
const frame = !inside && Math.abs(ax) < w / 2 + 2 && y < y0 + h + 2 && (y >= y0 + 6 || (ax / (w / 2 + 2)) ** 2 + ((y + 0.5 - y0 - 6) / 8) ** 2 <= 1);
const calm = dread_calm(x, y, W);
if (inside) {
const dep = Math.min(w / 2 - Math.abs(ax), y - y0, 4) / 4;
L.p(x, y, dread_q(R.stone, (0.035 + 0.22 * dread_L(G, lv, x, y, -40, 0, -0.4, 0.9) * (1 - dep * 0.5) + 0.12 * dread_E(G, x, y) * (y - y0) / h) * calm, x, y, 0.4));
} else if (frame) {
const sill = y >= y0 + h;
const ve = 0.25 * dread_E(G, x, y);
const vw = 0.06 + dread_L(G, lv, x, y, -25, ax < 0 ? 0.4 : -0.4, sill ? -0.7 : 0.2, 0.8) * 1.0 + ve;
L.p(x, y, dread_wg(R.stone, vw * calm * (sill ? 1.15 : 0.95), 0, x, y, ve));
}
}
const sx = x0 + 8, sy = y0 + 7;
const SK = ['..aaaa..', '.abbbba.', 'abbccbba', 'abddbcda', 'abddbdda', '.abbcba.', '..aeea..', '..e..e..'];
SK.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch === '.') return; const x = sx + i, y = sy + j; if (x >= W) return;
const warm = dread_L(G, lv, x, y, -34, 0.3, -0.2, 0.9) * 1.6;
const v = ch === 'a' ? 0.1 : ch === 'b' ? 0.18 : ch === 'c' ? 0.28 : ch === 'e' ? 0.12 : 0;
L.p(x, y, ch === 'd' ? R.stone[0] : dread_q(R.bone, (v + warm * 0.8 + 0.3 * dread_E(G, x, y)) * 0.75, x, y));
}));
for (let y = y0 + h - 4; y < y0 + h; y++) for (let x = x0 + 2; x < x0 + 5; x++) if (x < W) L.p(x, y, dread_q(R.wax, 0.1 + (x === x0 + 4 ? 0.04 : 0), x, y));
if (x0 + 3 < W) L.p(x0 + 3, y0 + h - 5, R.iron[1]);
}
function dread_geo(W, H, G) {
return dread_memo(`geo|${W}|${H}`, () => {
const N = W * H, F32 = () => new Float32Array(N);
const g = { on: new Uint8Array(N), flag: new Uint8Array(N), amb: F32(), alb: F32(), nx: F32(), ny: F32(), nz: F32(), z: F32(), km: F32(), gain: F32(), vg: F32(), ve: F32(), calm: F32() };
const put = (i, amb, alb, nx, ny, nz, z, km, gain, vg, ve, calm, flag = 0) => {
g.on[i] = 1; g.amb[i] = amb; g.alb[i] = alb; g.nx[i] = nx; g.ny[i] = ny; g.nz[i] = nz; g.z[i] = z; g.km[i] = km; g.gain[i] = gain; g.vg[i] = vg; g.ve[i] = ve; g.calm[i] = calm; g.flag[i] = flag;
};
const BA = new Array(W * G.floorY), bayAt = dread_bayAt;
for (let y = 0; y < G.floorY; y++) for (let x = 0; x < W; x++) BA[y * W + x] = bayAt(G, x, y);
dread_wallGeo(W, G, put, BA);
dread_vaultGeo(W, G, put, BA);
dread_floorGeo(W, H, G, put);
return g;
});
}
function dread_shade(L, W, H, G, lv) {
const R = dread_R, g = dread_geo(W, H, G), d = L.d, Lf = dread_L, wg = dread_wg, q = dread_q, stone = R.stone;
const { on, amb, alb, nx, ny, nz, z, km, gain, vg, ve: VE, calm: CA, flag } = g;
const x0 = lv < 0 ? Math.max(0, G.cx - 90) : 0, x1 = lv < 0 ? Math.min(W, G.cx + 70) : W, y1 = lv < 0 ? G.floorY : H;
for (let y = 0; y < y1; y++) for (let i = y * W + x0; i < y * W + x1; i++) {
if (!on[i]) continue;
const x = i - y * W, calm = CA[i], ve = VE[i];
const vw = amb[i] + alb[i] * Lf(G, lv, x, y, z[i], nx[i], ny[i], nz[i], km[i]) * gain[i] + ve;
let c = wg(stone, vw * calm, vg[i] * calm, x, y, ve);
const f = flag[i];
if (f === 1 && vw > 0.18) c = q(stone, vw * 1.6, x, y); // a damp streak's glossy edge
else if (f === 2 && vw > 0.12) c = q(stone, vw * 1.7, x, y); // a wet glint on the floor
d[i] = c;
}
}
function dread_wallGeo(W, G, put, BA) {
const hash_ = dread_hash, Gf_ = dread_G, Ef_ = dread_E, calm_ = dread_calm, mod_ = dread_mod, bayAt_ = dread_bayAt, M_ = Math;
const B = dread_blocks(W, G);
const streaks = [G.dripX + 1, G.cx - 36, G.cx + 30, G.cx - 150, G.cx + 150, G.cx + 200, G.cx - 200];
for (let y = 0; y < G.floorY; y++) {
const row = B.rows[B.rowOf[y]], by0 = row.y0, by1 = row.y1 - 1;
const sw = streaks.map(sx => [sx + M_.sin(y * 0.13 + sx * 0.7) * 1.2, 1.2 + 0.8 * M_.sin(y * 0.21 + sx)]);
for (let x = 0; x < W; x++) {
const Bq = BA[y * W + x];
if (Bq.w !== 'back') continue;
const bx0 = row.x0s[x], bx1 = row.x1s[x], id = row.id[x];
const hb = hash_(id, 1, 2);
let nx = (hb - 0.5) * 0.36, ny = (hash_(id, 5, 2) - 0.5) * 0.36, nz = 1, alb = 0.78 + 0.4 * hash_(id, 9, 4), z = -30;
const cl = x - bx0, cr = bx1 - x, ct = y - by0, cb = by1 - y;
const chip = (cl + ct < 2 + M_.floor(hb * 3)) || (cr + cb < M_.floor(hb * 7) % 3) || (cr + ct < 1 + M_.floor(hb * 5) % 2);
if (cl === 0 || ct === 0 || chip) { alb = 0.3; z = -33; nx = ny = 0; }
else if (cl === 1) { nx = -0.65; nz = 0.75; } else if (cr === 0) { nx = 0.65; nz = 0.75; }
else if (ct === 1) { ny = -0.65; nz = 0.75; } else if (cb === 0) { ny = 0.65; nz = 0.75; }
const p = hash_(x, y, 77);
if (p < 0.07) alb *= 0.62; else if (p > 0.975) alb *= 1.18;
let wet = 0;
for (let k = 0; k < sw.length; k++) { const sx = sw[k][0], w = sw[k][1], e = M_.abs(x + 0.5 - sx); if (e < w) wet = M_.max(wet, 1 - e / (w + 0.5)); }
if (wet) alb *= 1 - 0.35 * wet;
if (Bq.e < 3) alb *= 0.5 + 0.17 * Bq.e;
const foot = G.floorY - y - 3 - 4 * M_.abs(M_.sin(x * 0.37) * M_.sin(x * 0.11 + 1));
let vg = alb * 0.3 * Gf_(G, x, y) * (0.55 + 0.45 * M_.max(0, -nx + 0.3));
if (foot < 0) vg += 0.05 + 0.03 * hash_(x, y, 3);
const ve = alb * 0.2 * Ef_(G, x, y) * M_.max(0.3, nz - nx * 0.5);
put(y * W + x, 0.06 * alb, alb, nx, ny, nz, z, 1.25, 0.95, vg, ve, calm_(x, y, W), wet > 0.7 && hash_(x, y >> 1, 8) > 0.55 ? 1 : 0);
}
}
}
const dread_BAY = { AY: 33, RX: 53, RY: 27, T: 7, J: 6 };
const dread_bayAt = ((B, M) => function (G, x, y) {
const Math = M, { AY, RX, RY, T, J } = B, k = Math.round((x + 0.5 - G.cx - 0.5) / 116), bc = G.cx + 0.5 + 116 * k;
const u = x + 0.5 - bc, v = y + 0.5 - AY, au = Math.abs(u);
const inFront = au <= RX && (v >= 0 || (u / RX) ** 2 + (v / RY) ** 2 <= 1);
if (!inFront) {
if (v < 0 && (u / (RX + T)) ** 2 + (v / (RY + T)) ** 2 <= 1 && au <= RX + T) return { w: 'ring', k, bc, u, v };
if (v >= -4 && v < 0 && au > RX - 1) return { w: 'cap', k, bc, u, v };
if (v >= 0) return { w: 'pier', k, bc, u, v };
return { w: 'vault', k, bc, u, v };
}
const bx = RX - J, by = RY - J + 1;
const inBack = au <= bx && (v >= 0 || (u / bx) ** 2 + (v / by) ** 2 <= 1);
if (inBack) {
const e = v >= 0 ? bx - au : (1 - Math.sqrt((u / bx) ** 2 + (v / by) ** 2)) * by; // how far in from the back edge
return { w: 'back', k, bc, u, v, e };
}
if (v >= -1) return { w: 'jamb', k, bc, u, v };
return { w: 'soffit', k, bc, u, v };
})(dread_BAY, Math);
function dread_vaultGeo(W, G, put, BA) {
const hash_ = dread_hash, Gf_ = dread_G, Ef_ = dread_E, calm_ = dread_calm, mod_ = dread_mod, bayAt_ = dread_bayAt, M_ = Math;
const { AY, RX, RY, T } = dread_BAY;
for (let y = 0; y < G.floorY; y++) for (let x = 0; x < W; x++) {
const B = BA[y * W + x];
if (B.w === 'back') continue;
const { u, v } = B, calm = calm_(x, y, W), i = y * W + x;
if (B.w === 'vault') { put(i, 0.03 + (hash_(x >> 1, y >> 1, 31) < 0.1 ? 0.012 : 0), 1, 0, 0.7, 0.7, -40, 1.4, 0.5, 0, 0, calm); continue; }
let nx = 0, ny = 0, nz = 1, z = -18, alb = 0.9;
const a = M_.atan2(v / RY, u / RX), ja = (a + M_.PI / 2) / 0.17, sid = M_.round(ja);
const radialJoint = M_.abs(ja - sid) * 0.17 * M_.hypot(u, v) < 0.55;
if (B.w === 'ring') {
const r = (M_.sqrt((u / RX) ** 2 + (v / RY) ** 2) - 1) / (T / RX); // 0 at the inner edge .. 1 outer
alb = 0.86 + 0.24 * hash_(sid, B.k, 41);
if (r > 0.82) { nx = M_.cos(a) * 0.55; ny = M_.sin(a) * 0.55; nz = 0.83; alb *= 0.85; }
if (r < 0.14) alb *= 1.12;
if (radialJoint) { alb = 0.34; z = -20; }
} else if (B.w === 'soffit') {
const ru = u / RX, rv = v / RY, rl = M_.hypot(ru, rv) || 1;
nx = -ru / rl * 0.75; ny = -rv / rl * 0.75; nz = 0.62; z = -24;
alb = 0.78 + 0.2 * hash_(sid, B.k, 43);
if (radialJoint) alb = 0.32;
if (rl < 0.93) alb *= 0.85; // deeper in, further from us
} else if (B.w === 'jamb') {
nx = u < 0 ? 0.8 : -0.8; nz = 0.6; z = -24;
alb = 0.8 + 0.2 * hash_(M_.floor(y / 10), B.k * 2 + (u < 0 ? 0 : 1), 45);
if (y % 10 === 3) alb = 0.34;
if (M_.abs(u) > RX - 1.2) alb *= 1.1; // its front arris
} else if (B.w === 'pier') {
const pu = M_.abs(u) - RX;
alb = 0.9 + 0.15 * hash_(M_.floor(y / 9), B.k, 47);
if ((y - AY) % 9 === 8) alb = 0.36;
if (pu < 1) { nx = u < 0 ? -0.6 : 0.6; nz = 0.8; }
} else if (B.w === 'cap') {
z = -16; alb = 1;
if (v < -3) { ny = -0.7; nz = 0.7; } else if (v >= -1) { ny = 0.7; nz = 0.7; alb = 0.8; }
}
if (hash_(x, y, 13) < 0.06) alb *= 0.72;
if (hash_(x >> 1, y >> 1, 14) < 0.05) alb *= 0.8;
const ve = alb * 0.22 * Ef_(G, x, y) * M_.max(0.3, nz + nx * 0.6);
const vg = alb * 0.26 * Gf_(G, x, y) * M_.max(0.4, nz - nx * 0.8);
put(i, 0.06 * alb, alb, nx, ny, nz, z, 1.0, 1.0, vg, ve, calm);
}
}
function dread_floorGeo(W, H, G, put) {
const hash_ = dread_hash, Gf_ = dread_G, Ef_ = dread_E, calm_ = dread_calm, mod_ = dread_mod, bayAt_ = dread_bayAt, M_ = Math;
const cx = G.cx, F = G.floorY, VY = -60;
const rows = [F, F + 2, F + 5, F + 9, F + 14, F + 20, F + 27, F + 35, F + 44];
for (let y = F; y < H; y++) {
let r = 0; while (rows[r + 1] <= y) r++;
const ym = (rows[r] + rows[r + 1]) / 2, sp = 12 + (ym - F) * 1.1, off = hash_(r, 3, 7) * sp;
const z = -30 + (y - F) * 2.2;
for (let x = 0; x < W; x++) {
const xp = cx + (x + 0.5 - cx) * (ym - VY) / (y + 0.5 - VY);
const jx = mod_(xp - cx - off, sp), sid = M_.floor((xp - cx - off) / sp);
const joint = y === rows[r] || jx < 1;
let alb = joint ? 0.32 : 0.7 + 0.3 * hash_(sid, r, 5);
if (!joint && hash_(x, y, 51) < 0.08) alb *= 0.7;
const wn = M_.sin(x * 0.09 + y * 0.31) + M_.sin(x * 0.23 - y * 0.17 + 2) + M_.sin(x * 0.041 + 1.3);
const wet = wn > 1.2;
if (wet) alb *= 0.7;
let vg = 0;
const gx = G.gc + 0.5, sl = (y + 0.5 - F) / 31, px = gx + (x + 0.5 - gx) / (1 + sl * 1.3);
if (M_.abs(px - gx) < 16) {
const bo = px - gx, onBar = [-13, -8, -3, 2, 7, 12].some(b => bo >= b && bo < b + 2);
vg = (onBar ? 0.02 : 0.13) * (1 - sl * 0.75) * (1 - (M_.abs(bo) / 16) ** 3);
}
vg += alb * 0.12 * Gf_(G, x, y);
if (wet && vg > 0.1 && !joint) vg *= 1.35;
put(y * W + x, 0.05 * alb, alb, 0, -0.85, 0.5, z, 1.4, 1.0, vg * alb, alb * 0.3 * Ef_(G, x, y), 1, wet && !joint && hash_(x, y, 9) > 0.7 ? 2 : 0);
}
}
}
function dread_floor(L, W, H, G, lv) {
const R = dread_R, F = G.floorY;
const [px0, py0] = G.pud, gx = G.gc + 0.5;
for (let y = py0 - 4; y <= py0 + 4; y++) for (let x = px0 - 16; x <= px0 + 16; x++) {
if (x < 0 || x >= W || x > G.lx0 - 2) continue;
const e1 = ((x + 0.5 - px0 + 4) / 11) ** 2 + ((y + 0.5 - py0 + 0.5) / 2.6) ** 2, e2 = ((x + 0.5 - px0 - 6) / 9) ** 2 + ((y + 0.5 - py0 - 1) / 2.4) ** 2;
const e = Math.min(e1, e2);
if (e > 1) continue;
let c = dread_q(R.water, e > 0.7 ? 0.17 : 0.1, x, y, 0.4);
const bo = x + 0.5 - gx, onBar = [-13, -8, -3, 2, 7, 12].some(b => bo >= b && bo < b + 2);
const glow = Math.exp(-(((bo - 2) / 5) ** 2)); // the far wall's light, mirrored straight down
if (!onBar && glow > 0.15 && ((y + (x >> 2)) % 3) !== 0) c = dread_q(R.bile, 0.14 + 0.4 * glow, x, y, 0.4);
L.p(x, y, c);
}
const rr = rnd(7);
for (let k = 0; k < 14; k++) {
const sx = G.tx1 + 8 + Math.floor(rr() * 150), sy = F + 3 + Math.floor(rr() * 20), rw = 1.5 + rr() * 2.5, rh = 1 + rr() * 1.4;
if (sx >= W + 4) continue;
for (let y = Math.floor(sy - rh - 1); y <= sy + 1; y++) for (let x = Math.floor(sx - rw - 1); x <= sx + rw + 1; x++) {
if (x < 0 || x >= W) continue;
const e = ((x + 0.5 - sx) / rw) ** 2 + ((y + 0.5 - sy) / rh) ** 2;
if (e > 1) { if (e < 1.6 && y > sy) L.p(x, y, mix(L.g(x, y), R.stone[0], 0.5)); continue; }
const ny = (y + 0.5 - sy) / rh, nx = (x + 0.5 - sx) / rw, nz = Math.sqrt(Math.max(0, 1 - Math.min(1, nx * nx + ny * ny)));
L.p(x, y, dread_q(R.stone, 0.05 + dread_L(G, lv, x, y, -10 + (y - F) * 2, nx, ny - 0.4, nz) * 1.1, x, y, 0.3));
}
}
}
function dread_brazier(L, W, G, lv) {
const R = dread_R, ex = G.ex, ey = G.ey;
if (ex - 10 > W) return;
const T = Layer(W, L.h);
const lt = (x, y, nx, ny, nz) => 0.05 + dread_L(G, lv, x, y, -14, nx, ny, nz, 1.4) * 0.9 + 0.5 * dread_E(G, x, y) * Math.max(0, -ny + 0.2);
for (const [x0, x1] of [[-5, -8], [5, 8], [0, 1]]) for (let y = ey + 5; y <= ey + 16; y++) { const x = Math.round(ex + x0 + (x1 - x0) * (y - ey - 5) / 11); T.p(x, y, dread_q(R.iron, 0.12 + lt(x, y, 0.2, 0, 0.9) * 0.8, x, y)); }
for (let y = ey; y <= ey + 5; y++) for (let x = ex - 8; x <= ex + 8; x++) {
const u = (x + 0.5 - ex - 0.5) / 8, w = Math.sqrt(Math.max(0, 1 - ((y - ey) / 6) ** 2));
if (Math.abs(u) > w) continue;
const rim = y === ey, rs = dread_hash(x, y, 91) < 0.4;
T.p(x, y, dread_q(rs ? R.rust : R.iron, (rim ? 0.3 : 0.16) + lt(x, y, u, rim ? -0.8 : 0.3, 0.6) * (rim ? 1.4 : 0.9), x, y));
}
for (let x = ex - 6; x <= ex + 6; x++) { const hgt = Math.round(1.6 * Math.sqrt(Math.max(0, 1 - ((x + 0.5 - ex - 0.5) / 6.5) ** 2))); for (let j = 1; j <= hgt; j++) T.p(x, ey - j + 1, dread_q(R.stone, 0.12 + 0.06 * dread_hash(x, j, 3), x, ey)); }
dread_outline(T, 0.7, dread_C.ink);
dread_put(L, T);
}
function dread_embers(out, G, t) {
const ex = G.ex, ey = G.ey, E = ['#1c0806', '#3a1108', '#5e1c09', '#86290c', '#b03c12', '#d8601c', '#f08c34'];
for (const [dx, dy, ph, b] of [[-3, -1, 0.3, 3], [-1, -1, 1.7, 4], [0, -2, 2.9, 5], [2, -1, 4.1, 3], [3, 0, 5.3, 2], [-4, 0, 0.9, 2], [1, 0, 3.6, 4]]) {
const x = ex + dx, y = ey + dy; if (x < 0 || x >= out.w) continue;
const v = b + Math.round(1.2 * Math.sin(t / 900 + ph) + 0.6 * Math.sin(t / 370 + ph * 2));
out.p(x, y, E[Math.max(0, Math.min(6, v))]);
}
}
function dread_cage(W, H, G, lv) {
const R = dread_R, L = Layer(W, H), cx = G.cageX, top = 27, bot = 47;
const lit = (x, y, nx, ny) => 0.06 + dread_L(G, lv, x, y, -6, nx, ny, 0.7, 1.4) * 1.2 + 0.3 * dread_G(G, x, y) * (nx < 0 ? 1.3 : 0.6);
for (let y = 5; y < top - 3; y++) { const v = 0.18 + (y % 3 === 0 ? 0.08 : 0); L.p(cx, y, dread_q(R.iron, v + lit(cx, y, 0, 0) * 0.3, cx, y)); if (y % 3 === 0) L.p(cx - 1, y, R.iron[2]).p(cx + 1, y, R.iron[3]); }
for (let y = 34; y < bot; y++) for (let x = cx - 6; x <= cx + 5; x++) {
const u = (x + 0.5 - cx + 0.5) / 5.6, v = (y + 0.5 - 42) / 6;
const hump = u * u + v * v * (v < 0 ? 1.4 : 0.8);
if (hump > 1) continue;
const vv = 0.02 + lit(x, y, u, v) * 0.5 + (dread_hash(x, y, 61) < 0.2 ? 0.03 : 0);
L.p(x, y, dread_q(R.robe, vv * 1.6, x, y, 0.5));
}
for (const [x, y] of [[cx + 4, 39], [cx + 5, 39], [cx + 4, 41], [cx + 5, 41], [cx + 6, 41], [cx + 4, 43], [cx + 5, 43]]) L.p(x, y, dread_q(R.skin, 0.2 + lit(x, y, 0.5, 0) * 0.6, x, y));
for (let y = top; y <= bot + 1; y++) for (let x = cx - 8; x <= cx + 8; x++) {
const u = x + 0.5 - cx - 0.5, dome = y < top + 4;
let on = false, nx = u / 8;
if (dome) { const e = (u / 8) ** 2 + ((y + 0.5 - top - 4) / 4.2) ** 2; on = Math.abs(e - 1) < 0.22 || (e < 1 && (x - cx) % 4 === 0); }
else on = Math.abs(u) > 7.4 || (x - cx) % 4 === 0 && Math.abs(u) <= 8 || y === top + 4 || y === top + 11 || y >= bot;
if (Math.abs(u) > 8.4) on = false;
if (!on) continue;
const rs = dread_hash(x, y, 71) < 0.35;
const v = (y >= bot ? 0.3 : 0.22) + lit(x, y, nx, y >= bot ? 0.6 : 0) * 0.7;
L.p(x, y, dread_q(rs ? R.rust : R.iron, v, x, y));
}
L.p(cx, top - 1, R.iron[4]).p(cx - 1, top - 2, R.iron[3]).p(cx + 1, top - 2, R.iron[3]).p(cx, top - 3, R.iron[2]);
dread_outline(L, 0.7, dread_C.ink);
return L;
}
function dread_cageEyes(out, G, T, dx = 0, dy = 0) {
if (T.cblink) return;
const cx = G.cageX + dx;
out.p(cx - 2, 40 + dy, dread_C.cEye).p(cx + 1, 40 + dy, dread_C.cEye);
}
function dread_body(W, H, G, lv) {
const R = dread_R, L = Layer(W, H), cx = G.cx;
const LT = (x, y, z, nx, ny, nz, km = 1.5) => dread_L(G, lv, x, y, z, nx, ny, nz, km);
for (let y = 60; y < 96; y++) {
const hw = 15.5 + (y - 60) * 0.12;
for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) {
const s = (x + 0.5 - (cx + 0.5)) / hw; if (Math.abs(s) > 1) continue;
const nx = s * 0.85 + 0.15 * Math.sin(x * 1.1 + y * 0.05), nz = Math.sqrt(Math.max(0.05, 1 - nx * nx));
const v = 0.035 + LT(x, y, 0, nx, 0.1, nz) * 1.05 + (dread_hash(x, y, 4) < 0.12 ? -0.02 : 0) - (Math.abs(x - cx + 1) < 1 ? 0.03 : 0);
L.p(x, y, dread_q(R.robe, v, x, y, 0.4));
}
}
const sleeve = (x, y, t, s, px, py) => { const nz = Math.sqrt(Math.max(0, 1 - s * s)); return dread_q(R.robe, 0.04 + LT(x, y, -2, px * s, py * s, nz) * 1.25, x, y, 0.4); };
dread_tube(L, cx - 23, 58, cx - 29, 85, 9, 8, sleeve);
dread_tube(L, cx + 23, 58, cx + 28, 81, 9, 8, sleeve);
const top = (a) => a <= 12 ? 50.5 : a <= 22 ? 50.5 + (a - 12) * 0.22 - (a >= 19 && a <= 22 ? 1 : 0) : 52.7 + Math.pow(a - 22, 1.45) * 0.55;
const folds = [-27, -19, -11, 9, 17, 26];
for (let x = cx - 36; x <= cx + 36; x++) {
const dx = x - cx, a = Math.abs(dx), t0 = top(a);
const i = Math.floor((dx + 66) / 3), p = (dx + 66) % 3;
const hem = 70.5 + 4.5 * dread_hash(i, 2, 9) + (a < 16 ? 2.5 : 0) - (p === 1 ? 0 : 1.2) + (dread_hash(i, 7, 9) < 0.15 ? 3 : 0);
for (let y = Math.ceil(t0); y <= hem; y++) {
const up = Math.max(0, 1 - (y - t0) / 6);
let fold = 0; for (const f of folds) { const e = dx + 0.5 - f - (y - 56) * f * 0.012; if (Math.abs(e) < 2.2) fold += e / 2.2 * (1 - Math.abs(e) / 2.2) * 2.4; }
let nx = dx / 38 + 0.12 * Math.sin(dx * 0.7 + (y - 50) * 0.06) + fold * 0.5 * (1 - up), ny = -0.75 * up + 0.12;
const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
let v = 0.035 + LT(x, y, 1, nx, ny, nz) * 1.3;
const weave = ((x + y) & 1) === 0 && ((x * 3 + y) % 4 === 0);
if (weave) v *= 0.86;
if (dread_hash(x, y, 8) < 0.1) v -= 0.02;
if (y >= hem - 1 && p !== 1) v *= 0.75;
let c = dread_q(R.hood, v * 1.05, x, y, 0.45);
const py = y - 61, px = dx - 14 + Math.floor(py * 0.4);
if (px >= 0 && px <= 5 && py >= 0 && py <= 5 && !(px === 5 && py === 0) && !(px === 0 && py === 5)) {
c = dread_q(R.robe, v * 1.12 + 0.015, x, y, 0.4);
if ((px === 0 || px === 5 || py === 0 || py === 5) && (px + py) % 2 === 0) c = dread_q(R.linen, v * 1.2 + 0.03, x, y);
}
L.p(x, y, c);
}
if (dread_hash(i, 11, 9) < 0.12 && p === 1) for (let k = 1; k <= 3; k++) L.p(x + (k === 3 ? 1 : 0), Math.floor(hem) + k, dread_q(R.hood, 0.12, x, hem + k));
}
for (let y = 57; y < 74; y++) if (y < 70 || y > 72) L.p(cx - 3 + (y > 64 ? -1 : 0), y, dread_q(R.wood, 0.35 + LT(cx, y, 2, 0, 0, 1) * 0.7, cx, y));
const KEY = ['.rr.', 'r..r', '.rr.', '.r..', '.r..', '.rr.', '.r..', '.rr.'];
KEY.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'r') { const x = cx - 6 + i, y = 74 + j; L.p(x, y, dread_q(dread_hash(x, y, 3) < 0.4 ? R.rust : R.iron, 0.25 + LT(x, y, 3, 0.3, -0.2, 0.9) * 1.3, x, y)); } }));
for (const [x, y, v] of [[cx - 4, 70, 0.3], [cx - 5, 71, 0.25], [cx - 4, 71, 0.4], [cx - 3, 71, 0.5], [cx - 5, 72, 0.1], [cx - 4, 72, 0.05], [cx - 3, 72, 0.15]]) L.p(x, y, dread_q(R.coin, v * 0.7 + LT(x, y, 3, 0.4, 0, 0.9) * 0.5, x, y));
dread_rimG(L, 50, 92, 0.32);
dread_outline(L, 0.8, dread_C.ink);
return L;
}
function dread_rimG(L, y0, y1, k, fall = 0.7) {
const add = [];
for (let y = y0; y < y1; y++) for (let x = 1; x < L.w; x++) {
const c = L.g(x, y); if (!c || L.g(x - 1, y)) continue;
const kk = k * (1 - fall * (y - y0) / (y1 - y0)) * (dread_hash(x, y >> 1, 77) < 0.25 ? 0.35 : 1);
add.push([x, y, mix(c, dread_C.rimG, kk)]);
const c2 = L.g(x + 1, y); if (c2 && kk > 0.2) add.push([x + 1, y, mix(c2, dread_C.rimG, kk * 0.3)]);
}
for (const [x, y, c] of add) L.d[y * L.w + x] = c;
}
const dread_HOOD = [[-17.5, 14.5], [-18, 8], [-17.5, 1], [-16, -6], [-13.5, -12], [-10, -17], [-6.5, -20.5], [-3.5, -23], [-1.5, -24.5], [0.5, -23.5], [3.5, -21], [7.5, -17.5], [11.5, -12.5], [14.5, -6.5], [16.5, 0], [17.5, 7], [18, 14.5]];
function dread_openW(v) {
if (v < -13.5 || v > 13.5) return 0;
if (v < -3.5) return 8.6 * (1 - Math.pow((-3.5 - v) / 10, 1.6));
if (v > 8) return 8.6 * Math.sqrt(Math.max(0, 1 - ((v - 8) / 5.5) ** 2));
return 8.6;
}
function dread_maskW(v) {
if (v < -9.6 || v > 11.6) return 0;
if (v <= -1) return 6.2 * Math.sqrt(Math.max(0, 1 - ((v + 1) / 8.6) ** 2));
const s = (v + 1) / 12.6; return 6.2 * Math.sqrt(Math.max(0, 1 - s * s)) * (1 - 0.38 * s);
}
function dread_maskHt(u, v) {
const e = Math.exp;
const dome = 5 * Math.sqrt(Math.max(0, 1 - (u / 7.2) ** 2 - ((v - 0.5) / 13) ** 2));
const brow = 0.9 * e(-(((v + 2.8) / 1.1) ** 2)) * e(-((u / 5) ** 4));
const sock = -1.1 * (e(-(((u + 2.8) / 1.7) ** 2) - (((v + 0.3) / 1.2) ** 2)) + e(-(((u - 2.7) / 1.7) ** 2) - (((v - 0.2) / 1.2) ** 2)));
const nose = 0.25 * e(-((u / 1.6) ** 2)) * e(-(((v - 0.8) / 2.6) ** 2));
const cheek = 0.5 * (e(-(((u + 3.4) / 1.6) ** 2) - (((v - 2.8) / 1.6) ** 2)) + e(-(((u - 3.4) / 1.6) ** 2) - (((v - 2.8) / 1.6) ** 2)));
return dome + brow + sock + nose + cheek;
}
const dread_EYES = [[-2.7, -0.4, 1.45, 1.25, 0], [3.0, 0.75, 2.0, 0.9, 0.38]];
function dread_hole(u, v) {
for (const [cu, cv, rx, ry, a] of dread_EYES) {
const du = u - cu, dv = v - cv, c = Math.cos(a), s = Math.sin(a), p = du * c + dv * s, q = -du * s + dv * c;
if ((p / rx) ** 2 + (q / ry) ** 2 <= 1) return true;
}
return false;
}
const dread_CRACK = [[4.6, 1.5], [4.0, 3.0], [4.4, 4.6], [3.5, 6.4], [3.7, 8.6]];
function dread_head(W, H, G, lv, ti, eye) {
const R = dread_R, C = dread_C, L = Layer(W, H), cx = G.cx;
const a = dread_TILT[ti] * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
const PX = cx + 0.5, PY = G.PY, MO = G.MY - G.PY;
const rot = (nx, ny) => [nx * ca - ny * sa, nx * sa + ny * ca];
const toWorld = (u, v) => { const vv = v + MO; return [PX + u * ca - vv * sa, PY + u * sa + vv * ca]; };
for (let y = PY - 44; y <= PY + 4; y++) for (let x = cx - 30; x <= cx + 30; x++) {
const wx = x + 0.5 - PX, wy = y + 0.5 - PY, u = wx * ca + wy * sa, v = -wx * sa + wy * ca - MO;
const c = dread_headPx(G, lv, x, y, u, v, rot);
if (c) L.p(x, y, c);
}
if (eye) {
const look = eye === 3 ? [0.7, 0.35] : [0.25, 0];
dread_EYES.forEach(([cu, cv], i) => {
const [tx, ty] = toWorld(cu + look[0], cv + look[1]);
let best = null, bd = 1e9;
for (let y = Math.floor(ty) - 2; y <= ty + 2; y++) for (let x = Math.floor(tx) - 2; x <= tx + 2; x++) {
if (L.g(x, y) !== C.void) continue;
const nv = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([i, j]) => L.g(x + i, y + j) === C.void).length; // deeper in the dark
const dd = (x + 0.5 - tx) ** 2 + (y + 0.5 - ty) ** 2 - 0.7 * nv; if (dd < bd) { bd = dd; best = [x, y]; }
}
if (!best) return;
L.p(best[0], best[1], eye === 1 ? C.shine1 : C.shine);
if (eye >= 2 && i === 0 && L.g(best[0] - 1, best[1]) === C.void) L.p(best[0] - 1, best[1], mix(C.shine1, C.void, 0.45));
});
}
dread_rimG(L, 18, 58, 0.3);
dread_outline(L, 0.8, C.ink);
return L;
}
function dread_headPx(G, lv, x, y, u, v, rot) {
const R = dread_R;
const mw = dread_maskW(v);
if (mw > 0 && Math.abs(u) <= mw) return dread_maskPx(G, lv, x, y, u, v, rot);
const ow = dread_openW(v);
if (ow > 0 && Math.abs(u) <= ow) {
if (v > 4.5) { // the throat, wrapped in bandage
const k = Math.floor((v - 0.4 * u + 30) / 2.6), f = ((v - 0.4 * u + 30) / 2.6) % 1;
const ny = (f - 0.5) * 1.4, nx = u / 9, nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
const [wx, wy] = rot(nx, ny);
let v2 = 0.04 + dread_L(G, lv, x, y, 3, wx, wy, nz, 1.7) * (f > 0.62 ? 1.3 : f < 0.25 ? 0.3 : 0.75) * (0.75 + 0.25 * dread_hash(k, 3, 3));
v2 *= 1 - 0.6 * Math.max(0, (Math.abs(u) - ow + 2.5) / 2.5); // shadowed under the hood's edge
v2 *= 0.7 * Math.min(1, 0.3 + (v - 4.5) / 7); // darker up under the chin
return dread_q(R.linen, v2, x, y, 0.4);
}
return dread_q(R.hood, 0.02 + 0.05 * Math.max(0, (v + 2) / 8), x, y, 0.6);
}
if (!dread_inPoly(dread_HOOD, u, v)) return null;
let nx = u / 19 + 0.16 * Math.sin(u * 0.85 + v * 0.14), ny = (v + 3) / 24, nz;
let e = ow > 0 ? Math.abs(u) - ow : 99;
if (v < -10) e = Math.min(e, Math.hypot(u, v + 13.5) - 0.5);
if (e < 2.4) { const s = (e / 2.4) * 2 - 1; nx = Math.sign(u || 1) * s * 0.8; ny = v < -6 ? s * -0.6 : ny * 0.4; }
nz = Math.sqrt(Math.max(0.05, 1 - Math.min(0.95, nx * nx + ny * ny)));
const [wx, wy] = rot(nx, ny);
let val = 0.03 + dread_L(G, lv, x, y, 2, wx, wy, nz, 1.6) * 1.35;
if (dread_hash(x, y, 6) < 0.13) val -= 0.02;
if (e < 0.6) val *= 0.7;
return dread_q(R.hood, val, x, y, 0.45);
}
function dread_maskPx(G, lv, x, y, u, v, rot) {
const R = dread_R;
if (dread_hole(u, v)) return dread_C.void;
const h = dread_maskHt;
let nx = h(u - 0.5, v) - h(u + 0.5, v), ny = h(u, v - 0.5) - h(u, v + 0.5), nz = 1;
const n = Math.hypot(nx, ny, nz); nx /= n; ny /= n; nz /= n;
const [wx, wy] = rot(nx, ny);
let alb = 1;
for (const [cu, cv] of dread_EYES) { const dd = Math.hypot(u - cu, (v - cv) * 1.5); if (dd < 2.3) alb *= 0.82 + 0.18 * dd / 2.3; }
if (v > 0.9 && v < 6 && Math.abs(u + 2.6 + Math.sin(v * 1.3) * 0.35) < 0.55) alb *= 0.55;
if (Math.abs(v - 6.4) < 0.45 && u > -1.8 && u < 1.6) alb *= 0.78;
const cd = dread_segD(dread_CRACK, u, v);
for (const sv of [2.8, 5.4]) if (Math.abs(v - sv) < 0.55 && cd < 1.5) return mix(dread_q(R.iron, 0.12 + dread_L(G, lv, x, y, 8, wx, wy, nz, 1.9) * 0.8, x, y), R.rust[3], 0.3);
if (cd < 0.5) alb *= 0.32; else if (cd < 1.1 && u > dread_CRACK[0][0] - 1 && v > 0) alb *= 0.85;
const mw = dread_maskW(v), edge = Math.abs(u) > mw - 0.9;
const val = 0.06 + alb * dread_L(G, lv, x, y, 8, wx, wy, nz, 2.0) * 2.0 * (edge ? 0.75 : 1);
return dread_q(R.bone, val, x, y, 0.2);
}
const dread_COIN = [
['.bc.', 'acdc', 'acdc', '.bc.'], ['bc', 'cd', 'cd', 'bc'], ['b', 'd', 'c', 'b'], ['ab', 'ab', 'ab', 'ab'],
['.ab.', 'abba', 'abba', '.ab.'], ['ab', 'ab', 'ab', 'ab'], ['b', 'c', 'c', 'b'], ['bc', 'cd', 'cd', 'bc'],
];
function dread_coinArm(W, H, G, lv, coin) {
const R = dread_R, L = Layer(W, H), cx = G.cx;
const LT = (x, y, z, nx, ny, nz) => dread_L(G, lv, x, y, z, nx, ny, nz, 1.6);
const wag = coin >= 9, oy = wag ? -6 : 0, ox = wag ? 1 : 0, lean = coin === 9 ? -3 : coin === 10 ? 3 : 0;
const o = (P) => P.map(([x, y]) => [x + ox, y + oy]);
dread_tube(L, cx - 29, 85, cx - 15.5 + ox, 70.5 + oy, 7, 4.6, (x, y, t, s, px, py) => {
const nz = Math.sqrt(Math.max(0, 1 - s * s)), lt = LT(x, y, 4, px * s, py * s, nz);
const cuff = 0.5 + 0.08 * Math.sin(s * 5 + 1);
if (t < cuff) return dread_q(R.robe, 0.045 + lt * 1.35 * (t > cuff - 0.07 ? 1.3 : 1), x, y, 0.4);
const band = Math.floor(t * 13 - s * 1.3) & 1;
return dread_q(R.linen, 0.05 + lt * (band ? 1.25 : 0.95), x, y, 0.4);
});
const palm = o([[cx - 17, 70], [cx - 13, 70.5], [cx - 10, 67], [cx - 10, 63.5], [cx - 14, 62.5], [cx - 17, 65]]);
if (wag) dread_hand(L, G, lv, palm, [
o([[cx - 17, 66], [cx - 18, 68], [cx - 16, 70]]), // little, curled in
o([[cx - 15, 66], [cx - 15, 69], [cx - 14, 70]]), // ring
o([[cx - 13, 66], [cx - 12, 69], [cx - 11, 69]]), // middle
o([[cx - 10, 67], [cx - 9, 66], [cx - 10, 64]]), // thumb, over the fist
o([[cx - 12, 63], [cx - 12, 59], [cx - 12 + lean * 0.5, 55], [cx - 12 + lean, 50]]), // the first finger, up
], 1.7);
else dread_hand(L, G, lv, palm,
[
[[cx - 17, 66], [cx - 19, 68], [cx - 19, 71], [cx - 18, 73]], // little
[[cx - 15, 66], [cx - 16, 69], [cx - 15, 73], [cx - 15, 75]], // ring
[[cx - 12, 66], [cx - 11, 69], [cx - 11, 73], [cx - 12, 76]], // middle
[[cx - 11, 66], [cx - 8, 64], [cx - 7, 62]], // thumb
[[cx - 12, 63], [cx - 11, 60], [cx - 9, 58]], // first finger, over the coin
]);
if (coin < 8) {
const CF = dread_COIN[coin], cw = CF[0].length, x0 = cx - 7 - Math.floor(cw / 2), y0 = 58;
const cc = { a: 0.22, b: 0.42, c: 0.66, d: 0.9 }, lit = 0.55 + LT(cx - 7, 60, 8, 0.5, 0.3, 0.8) * 1.4, back = coin >= 3 && coin <= 5 ? 0.7 : 1;
CF.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(x0 + i, y0 + j, dread_q(R.coin, cc[ch] * back * lit, x0 + i, y0 + j)); }));
}
dread_rimG(L, 50, 92, 0.18, 0.5);
dread_outline(L, 0.82, dread_C.ink);
return L;
}
function dread_hand(L, G, lv, pal, fingers, gain = 1) {
const R = dread_R, W = L.w, H = L.h;
const LT = (x, y, nx, ny, nz) => dread_L(G, lv, x, y, 6, nx, ny, nz, 1.6) * gain;
const xs = pal.map(p => p[0]), ys = pal.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
const A = Layer(W, H);
for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) for (let x = Math.floor(Math.min(...xs)); x <= Math.max(...xs); x++) {
if (!dread_inPoly(pal, x + 0.5, y + 0.5)) continue;
const nx = (x + 0.5 - mx) / 5, ny = (y + 0.5 - my) / 6, nz = Math.sqrt(Math.max(0.1, 1 - nx * nx - ny * ny));
A.p(x, y, dread_q(R.skin, 0.12 + LT(x, y, nx, ny, nz) * 1.4, x, y, 0.4));
}
for (const P of fingers) {
const F = Layer(W, H), pts = [];
for (let i = 0; i + 1 < P.length; i++) {
const [ax, ay] = P[i], [bx, by] = P[i + 1], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
for (let k = (i ? 1 : 0); k <= n; k++) pts.push([Math.round(ax + (bx - ax) * k / n), Math.round(ay + (by - ay) * k / n), k === n && i + 1 < P.length - 1]);
}
pts.forEach(([x, y, joint], k) => {
const tip = k >= pts.length - 2, n = pts[Math.min(pts.length - 1, k + 1)], p = pts[Math.max(0, k - 1)];
const dx = n[0] - p[0], dy = n[1] - p[1], dl = Math.hypot(dx, dy) || 1; // the finger's facing: across its run, turned up a little
const v = 0.2 + LT(x, y, (gain > 1 ? Math.abs(dy) : dy) / dl * 0.6 + 0.25, -dx / dl * 0.3 - 0.2, 0.75) * 1.5 + (joint || k === 0 ? 0.12 : 0) - k * 0.008;
F.p(x, y, tip ? dread_q(R.nail, 0.2 + v * 0.7, x, y) : dread_q(R.skin, v, x, y));
});
dread_outline(F, 0.75, dread_C.ink);
dread_put(A, F);
}
dread_put(L, A);
}
function dread_drumHand(W, H, G, lv, drum) {
const R = dread_R, L = Layer(W, H), cx = G.cx;
const LT = (x, y, z, nx, ny, nz) => dread_L(G, lv, x, y, z, nx, ny, nz, 1.4);
dread_tube(L, cx + 31, 81, cx + 25, 90, 6.5, 4.6, (x, y, t, s, px, py) => {
const nz = Math.sqrt(Math.max(0, 1 - s * s)), lt = LT(x, y, 6, px * s, py * s, nz);
if (t < 0.42 + 0.1 * Math.sin(s * 4)) return dread_q(R.robe, 0.045 + lt * 1.35, x, y, 0.4);
return dread_q(R.linen, 0.05 + lt * ((Math.floor(t * 9 - s) & 1) ? 1.2 : 0.9), x, y, 0.4);
});
const F = [];
for (let i = 0; i < 4; i++) {
const x = cx + 19 + i * 2, up = drum === 4 - i, len = up ? 4 : (i === 1 || i === 2 ? 11 : 9.5), sp = (i - 1.5) * 0.9;
F.push(up ? [[x, 93], [x, 96], [x + sp * 0.3, 96 + len - 1]] : [[x, 93], [x, 96], [x + sp * 0.5, 100], [x + sp, 96 + len]]);
}
dread_hand(L, G, lv, [[cx + 19, 89], [cx + 27, 89], [cx + 29, 92], [cx + 28, 94.5], [cx + 18, 94.5], [cx + 17, 92]],
[...F, [[cx + 18, 92], [cx + 15, 94], [cx + 12, 95]]]);
dread_outline(L, 0.82, dread_C.ink);
return L;
}
function dread_tomb(W, H, G, lv, noCandle = false) {
const R = dread_R, L = Layer(W, H), cx = G.cx;
const LT = (x, y, z, nx, ny, nz) => dread_L(G, lv, x, y, z, nx, ny, nz, 1.2);
const st = (x, y, v) => dread_q(R.tomb, v, x, y, 0.5);
const crack = [[G.tx0 + 38, 100], [G.tx0 + 43, 106], [G.tx0 + 41, 111], [G.tx0 + 47, 119]];
const crack2 = [[G.tx1 - 30, 100], [G.tx1 - 33, 105], [G.tx1 - 29, 112]];
for (let y = 98; y < H; y++) for (let x = G.tx0; x <= G.tx1; x++) {
if (x < 0 || x >= W) continue;
if (y < 100 && x <= G.lx1 + 1) continue; // the lid covers it
const dx = x - G.tx0, ex = G.tx1 - x;
let nx = 0, ny = 0, nz = 1, z = 6, alb = 0.9;
if (dx <= 5 || ex <= 5) {
z = 8;
if (dx === 0 || ex === 0) { nx = dx === 0 ? -0.8 : 0.8; nz = 0.6; } else if (dx === 5 || ex === 5) { nx = dx === 5 ? 0.6 : -0.6; nz = 0.8; alb = 0.7; }
if ((y - 100) % 7 === 6) alb = 0.45;
} else if (y <= 102) {
if (y === 100) { ny = -0.75; nz = 0.65; } else if (y === 102) { ny = 0.7; nz = 0.7; alb = 0.6; } else alb = 1;
if (y === 98 || y === 99) { ny = -0.9; nz = 0.4; alb = 0.8; }
} else if (y <= 114) {
const p = (dx - 6) % 12, ac = 6.5, ay = 108;
const inArch = p >= 2 && p <= 10 && y >= 104 && (y + 0.5 >= ay || ((p + 0.5 - ac) / 4.5) ** 2 + ((y + 0.5 - ay) / 4) ** 2 <= 1) && y <= 113;
if (inArch) {
z = 3; alb = 0.55;
const ep = Math.min(p - 2, 10 - p), et = y - (ay - 4.5);
if (ep === 0) { nx = p < 6 ? 0.8 : -0.8; nz = 0.6; alb = 0.7; }
else if (y < ay && et < 1.5) { ny = 0.8; nz = 0.6; alb = 0.75; }
if (y === 113) { ny = -0.8; nz = 0.6; alb = 0.7; }
} else if (y === 114) { ny = 0.6; nz = 0.8; alb = 0.6; }
else if (p === 0 || p === 1 || p === 11) { alb = 0.95; if (p === 11) { nx = -0.5; nz = 0.85; } if (p === 1) { nx = 0.5; nz = 0.85; } }
} else {
if (y === 115) { ny = -0.7; nz = 0.7; alb = 1; }
}
if (dread_hash(x, y, 33) < 0.08) alb *= 0.7;
const cd = Math.min(dread_segD(crack, x + 0.5, y + 0.5), dread_segD(crack2, x + 0.5, y + 0.5));
if (cd < 0.6) alb = 0.25; else if (cd < 1.3) alb *= 1.1;
const slime = y > 114 + 2.5 * Math.sin(x * 0.31) + 1.5 * Math.sin(x * 0.13);
const vw = 0.07 * alb + alb * LT(x, y, z, nx, ny - 0.35, nz) * 1.2;
const vg = slime ? 0.05 + 0.04 * dread_hash(x, y, 2) : 0.012 * alb;
L.p(x, y, dread_wg(R.tomb, vw, vg, x, y));
}
for (let y = 92; y < 100; y++) for (let x = G.lx1 + 1; x <= G.tx1; x++) {
if (x >= W) continue;
const rimF = y === 99, rimB = y === 92, side = x === G.tx1 || x === G.tx1 - 1;
let c;
if (rimF || side) c = st(x, y, 0.04 + LT(x, y, 6, side ? 0.4 : 0, -0.9, 0.4) * 1.1);
else if (rimB) c = st(x, y, 0.03 + LT(x, y, -6, 0, -0.9, 0.4) * 0.8);
else c = y < 95 ? R.tomb[1] : dread_C.void;
L.p(x, y, c);
}
for (let y = 92; y < 100; y++) for (let x = G.lx0; x <= G.lx1; x++) {
if (x < 0 || x >= W) continue;
let nx = 0, ny, nz, z, alb = 0.95;
if (y <= 95) { ny = -0.95; nz = 0.3; z = 4 - (95 - y) * 3; if (y === 92) alb = 0.7; }
else if (y === 96) { ny = -0.6; nz = 0.8; z = 9; alb = 1.05; }
else if (y === 99) { ny = 0.6; nz = 0.8; z = 9; alb = 0.55; }
else { ny = 0; nz = 1; z = 9; }
if (x === G.lx0 || x === G.lx1) { nx = x === G.lx0 ? -0.7 : 0.7; alb *= 0.8; }
if (dread_hash(x, y, 41) < 0.08) alb *= 0.72;
if (y <= 95 && dread_hash(x >> 2, y, 9) < 0.06) alb *= 0.8;
const vw = 0.06 * alb + alb * LT(x, y, z, nx, ny, nz) * 1.2;
L.p(x, y, dread_wg(R.tomb, vw, 0.01 + 0.15 * dread_G(G, x, y) * alb, x, y));
}
for (let x = G.tx0; x <= G.lx1; x++) if (x >= 0 && x < W) L.p(x, 100, mix(L.g(x, 100) || R.tomb[0], R.tomb[0], 0.6));
for (let x = G.lx0; x < G.tx0; x++) if (x >= 0 && x < W) for (let y = 100; y < 104; y++) { const c = L.g(x, y); L.p(x, y, R.stone[1]); }
const Wl = Layer(W, H);
dread_books(Wl, G, lv);
dread_vials(Wl, G, lv);
dread_tiles(Wl, G, lv);
dread_dish(Wl, G, lv);
dread_candle(Wl, G, lv, noCandle ? 'stubs' : 'all');
dread_cupLock(Wl, G, lv);
dread_outline(Wl, 0.8, dread_C.ink);
dread_put(L, Wl);
const Hg = Layer(W, H);
dread_keys(Hg, G, lv);
dread_pincers(Hg, G, lv);
dread_outline(Hg, 0.75, dread_C.ink);
dread_put(L, Hg);
return L;
}
function dread_books(L, G, lv) {
const R = dread_R, cx = G.cx;
const LT = (x, y, ny, nz) => dread_L(G, lv, x, y, 8, 0.1, ny, nz, 1.3);
const book = (x0, x1, y0, y1, ramp, kind) => {
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const top = y === y0, s = (y - y0 - 0.5) / Math.max(1, y1 - y0);
const ny = top ? -0.85 : (s - 0.5) * 1.3, nz = Math.sqrt(Math.max(0.1, 1 - ny * ny));
let v = 0.05 + LT(x, y, ny, nz) * 1.25;
if (x === x0 || x === x1) v *= 0.75;
let c = null;
if (kind === 'scale' && !top && ((x + (y & 1) * 2) % 4 === 0)) v *= 0.7;
if (kind === 'scale' && !top && (x === x0 + 4 || x === x1 - 4)) v *= 1.25;
if (kind === 'stitch' && y === y0 + 2 && x > x0 + 1 && x < x1 - 1) c = (x - x0) % 3 === 0 ? R.oxb[1] : null;
if (kind === 'stitch' && (y === y0 + 1 || y === y0 + 3) && (x - x0) % 3 === 0 && x > x0 + 1 && x < x1 - 1) c = R.oxb[2];
if (kind === 'boss' && !top && (x <= x0 + 1 || x >= x1 - 1)) c = dread_q(R.iron, 0.25 + v, x, y);
L.p(x, y, c || dread_q(ramp, v, x, y, 0.3));
}
if (kind === 'boss') { const bx = Math.round((x0 + x1) / 2), by = y0 + 2; L.p(bx - 1, by, dread_q(R.coin, 0.4, bx, by)).p(bx + 1, by, dread_q(R.coin, 0.55, bx, by)).p(bx, by - 1, dread_q(R.coin, 0.6, bx, by)).p(bx, by + 1, dread_q(R.coin, 0.3, bx, by)).p(bx, by, R.oxb[0]); }
};
book(cx - 84, cx - 61, 90, 95, R.scale.map(c => mix(c, '#5a6a54', 0.12)), 'scale');
book(cx - 82, cx - 65, 86, 89, R.pale, 'stitch');
book(cx - 80, cx - 67, 82, 85, R.oxb, 'boss');
for (let y = 81; y <= 95; y++) for (let x = cx - 59; x <= cx - 55; x++) {
const v = 0.06 + LT(x, y, 0, 1) * 1.1 * (x === cx - 59 ? 0.7 : 1);
L.p(x, y, (y === 85 || y === 91) ? dread_q(R.pale, v * 1.2, x, y) : dread_q(R.robe, v, x, y));
}
}
function dread_vials(L, G, lv) {
const R = dread_R, cx = G.cx;
const LT = (x, y, nx, nz) => dread_L(G, lv, x, y, 8, nx, -0.1, nz, 1.3);
for (let x = cx - 55; x <= cx - 40; x++) { L.p(x, 94, dread_q(R.wood, 0.3 + LT(x, 94, 0, 1) * 1.2, x, 94)).p(x, 95, dread_q(R.wood, 0.2 + LT(x, 95, 0, 1), x, 95)); L.p(x, 88, dread_q(R.wood, 0.35 + LT(x, 88, 0, 1) * 1.2, x, 88)); }
for (let y = 86; y < 94; y++) for (const x of [cx - 55, cx - 40]) L.p(x, y, dread_q(R.wood, 0.25 + LT(x, y, x === cx - 40 ? 0.6 : -0.6, 0.8) * 1.2, x, y));
[[cx - 53, R.green], [cx - 49, R.amber], [cx - 45, R.murk]].forEach(([x0, liq], k) => {
for (let y = 83; y <= 94; y++) for (let x = x0; x < x0 + 4; x++) {
const i = x - x0;
if (y <= 84) { if (i === 0 || i === 3) continue; L.p(x, y, dread_q(R.wood, 0.3 + (y === 83 ? 0.2 : 0) + LT(x, y, 0, 1), x, y)); continue; } // cork
if (y <= 86 && (i === 0 || i === 3)) continue; // the neck
if (y === 94 && (i === 0 || i === 3)) continue;
const full = y >= 88 + k;
const nx = (i - 1.5) / 2, nz = Math.sqrt(1 - nx * nx * 0.8);
let c;
if (full) c = dread_q(liq, 0.25 + LT(x, y, nx, nz) * 1.6 + (k === 0 ? 0.12 : 0), x, y, 0.3);
else c = mix(R.stone[2], '#8a8878', 0.15 + LT(x, y, nx, nz) * 0.4);
if (i === 2 && y >= 87 && y <= 91) c = mix(c, '#e8dcc0', 0.25 + LT(x, y, 0.7, 0.7) * 0.9);
L.p(x, y, c);
}
});
}
function dread_tiles(L, G, lv) {
const R = dread_R, cx = G.cx;
[[cx - 25, 'Q'], [cx - 17, 'Z']].forEach(([x0, ch], k) => {
const y0 = 87 + k;
for (let y = y0; y < y0 + 8 - k; y++) for (let x = x0; x < x0 + 7; x++) {
const e = y === y0 ? -0.8 : x === x0 + 6 ? 0.7 : x === x0 ? -0.7 : 0;
const v = 0.1 + dread_L(G, lv, x, y, 10, x === x0 + 6 ? 0.7 : x === x0 ? -0.7 : 0, y === y0 ? -0.8 : 0, 0.7, 1.4) * 1.45;
L.p(x, y, dread_q(R.tile, v * (y === y0 + 7 - k ? 0.7 : 1), x, y, 0.3));
}
const g = GLYPH[ch];
g.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') L.p(x0 + 2 + i, y0 + 1 + j, mix(dread_C.tileInk, R.tile[3], 0.15)); }));
});
}
function dread_dish(L, G, lv) {
const R = dread_R, cx = G.cx;
for (let y = 91; y <= 95; y++) for (let x = cx - 7; x <= cx + 7; x++) {
const w = y === 95 ? 5 : y === 94 ? 6 : 7, u = x + 0.5 - (cx + 0.5);
if (Math.abs(u) > w) continue;
const rim = y === 91 || y === 92;
const v = 0.12 + dread_L(G, lv, x, y, 10, u / 8, rim ? -0.7 : 0.4, 0.7, 1.3) * (rim ? 1.6 : 1.1);
if (y === 91 && (x === cx - 4 || x === cx - 3)) continue; // the chip
L.p(x, y, dread_q(R.iron, v, x, y, 0.3));
}
const gem = (gx, gy, ramp) => {
const GM = ['.ab.', 'abcd', 'bcd.'];
GM.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(gx + i, gy + j, ramp[{ a: 3, b: 4, c: 6, d: 8 }[ch]]); }));
};
gem(cx - 4, 89, R.cyan);
gem(cx + 1, 89, R.viol);
}
function dread_candle(L, G, lv, part = 'all') {
const R = dread_R, cx = G.cx, P = dread_LV[lv];
if (part !== 'stubs') {
for (let y = 92; y <= 95; y++) for (let x = cx + 35; x <= cx + 49; x++) {
const w = y === 95 ? 6 : 7, u = x + 0.5 - (cx + 42.5);
if (Math.abs(u) > w) continue;
const rim = y === 92;
L.p(x, y, dread_q(rim ? R.iron : R.rust, 0.2 + dread_L(G, lv, x, y, 10, u / 9, rim ? -0.8 : 0.3, 0.6, 1.2) * (rim ? 1.3 : 0.9), x, y));
}
for (const [x, y] of [[cx + 50, 91], [cx + 51, 91], [cx + 52, 92], [cx + 52, 93], [cx + 51, 94], [cx + 50, 94]]) L.p(x, y, dread_q(R.iron, 0.3 + (y < 93 ? 0.2 : 0), x, y));
for (let y = 80; y <= 92; y++) for (let x = cx + 39; x <= cx + 45; x++) {
const i = x - (cx + 39), u = (i - 3) / 3.5;
if (y === 80 && (i === 0 || i === 6 || i === 3)) continue;
let v = 0.95 - (y - 80) * 0.045 - u * u * 0.35 - (u < 0 ? 0.08 : 0);
if (y <= 81) v = i === 3 ? 0.4 : 1;
v *= P.I;
L.p(x, y, dread_q(R.wax, v, x, y, 0.3));
}
for (const [x, y0, y1] of [[cx + 38, 84, 92], [cx + 46, 82, 89], [cx + 41, 82, 87], [cx + 44, 85, 91]]) for (let y = y0; y <= y1; y++) {
const v = (0.85 - (y - 80) * 0.045) * P.I + (x === cx + 41 || x === cx + 44 ? 0.08 : 0);
L.p(x, y, dread_q(R.wax, v, x, y));
}
for (let x = cx + 37; x <= cx + 47; x++) L.p(x, 92, dread_q(R.wax, (0.45 + (x > cx + 42 ? 0.1 : 0)) * P.I, x, 92));
}
if (part === 'carry') return;
for (let y = 89; y <= 94; y++) for (let x = cx + 54; x <= cx + 56; x++) L.p(x, y, dread_q(R.wax, 0.2 + dread_L(G, lv, x, y, 10, x === cx + 54 ? -0.7 : 0.3, 0, 0.8) * 1.2, x, y));
L.p(cx + 55, 88, dread_C.wick);
for (let x = cx + 57; x <= cx + 62; x++) for (let y = 93; y <= 95; y++) L.p(x, y, dread_q(R.wax, 0.15 + dread_L(G, lv, x, y, 10, 0, y === 93 ? -0.8 : 0.3, 0.7, 1.2) * 1.2, x, y));
}
function dread_cupLock(L, G, lv) {
const R = dread_R, cx = G.cx;
for (let y = 87; y <= 95; y++) for (let x = cx + 63; x <= cx + 70; x++) {
const i = x - (cx + 63), u = (i - 3.5) / 4;
const dent = i === 2 && y >= 90 && y <= 92;
let v = 0.18 + dread_L(G, lv, x, y, 10, u * 0.9, y === 87 ? -0.8 : 0, 0.6, 1.2) * 1.3;
if (dent) v *= 0.6;
if (y === 87) { L.p(x, y, i === 0 || i === 7 ? dread_q(R.iron, v + 0.1, x, y) : dread_q(R.water, 0.25 + v * 0.5, x, y)); continue; }
L.p(x, y, dread_q(R.iron, v, x, y, 0.3));
}
for (const [x, y] of [[cx + 71, 89], [cx + 72, 90], [cx + 72, 91], [cx + 71, 92]]) L.p(x, y, dread_q(R.iron, 0.35, x, y));
for (let y = 89; y <= 95; y++) for (let x = cx + 74; x <= cx + 81; x++) {
const i = x - (cx + 74), u = (i - 3.5) / 4;
const v = 0.2 + dread_L(G, lv, x, y, 10, u, y === 89 ? -0.8 : 0, 0.6, 1.2) * 1.3;
L.p(x, y, (i === 3 || i === 4) && y === 92 ? R.rust[0] : (i === 3 || i === 4) && y === 93 ? R.rust[1] : dread_q(dread_hash(x, y, 6) < 0.3 ? R.iron : R.rust, v * 0.82, x, y, 0.3));
}
for (const [x, y] of [[cx + 75, 88], [cx + 75, 87], [cx + 75, 86], [cx + 74, 85], [cx + 73, 84], [cx + 72, 84], [cx + 71, 85]]) L.p(x, y, dread_q(R.iron, 0.4, x, y));
}
function dread_keys(L, G, lv) {
const R = dread_R, cx = G.cx, kx = cx - 71, ky = 101;
const lt = (x, y) => 0.18 + dread_L(G, lv, x, y, 12, 0.2, -0.2, 0.9, 1.3) * 1.4;
for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2, x = Math.round(kx + Math.cos(an) * 3), y = Math.round(ky + Math.sin(an) * 3); L.p(x, y, dread_q(R.iron, lt(x, y) + (an > 4 ? 0.15 : 0), x, y)); }
L.p(kx, 97, R.iron[6]).p(kx, 98, R.iron[3]);
const key = (x0, y0, dx, len, bit) => {
for (const [i, j] of [[0, 0], [1, 0], [-1, 1], [2, 1], [0, 2], [1, 2]]) L.p(x0 + i, y0 + j, dread_q(R.iron, lt(x0 + i, y0 + j) * 1.2, x0, y0));
for (let k = 0; k < len; k++) { const x = x0 + Math.round(dx * k), y = y0 + 3 + k; L.p(x, y, dread_q(k % 3 === 1 ? R.rust : R.iron, lt(x, y) * 1.1, x, y)); }
const ex = x0 + Math.round(dx * (len - 1)), ey = y0 + 2 + len;
for (const [i, j] of bit) L.p(ex + i, ey + j, dread_q(R.iron, lt(ex + i, ey + j) * 0.9, ex, ey));
};
key(kx - 4, ky + 2, -0.15, 6, [[-1, 0], [-1, -1]]);
key(kx - 1, ky + 3, 0, 8, [[1, 0], [1, -2], [1, -1]]);
key(kx + 2, ky + 2, 0.2, 5, [[1, 0], [2, 0]]);
}
function dread_pincers(L, G, lv) {
const R = dread_R, cx = G.cx, x0 = cx + 84;
const lt = (x, y) => 0.2 + dread_L(G, lv, x, y, 12, 0.3, -0.2, 0.9, 1.3) * 1.4;
L.p(x0, 97, R.iron[6]);
const pts = [[x0, 98], [x0, 99], [x0 - 1, 100], [x0 - 1, 101], [x0 - 1, 102], [x0, 103], [x0, 104], [x0 + 1, 105], [x0 + 1, 106], [x0 + 2, 107], [x0 + 2, 108], [x0 + 1, 109],
[x0 + 2, 100], [x0 + 2, 101], [x0 + 1, 102], [x0 + 1, 103], [x0, 105], [x0 - 1, 106], [x0 - 1, 107], [x0 - 2, 108], [x0 - 1, 109]];
for (const [x, y] of pts) L.p(x, y, dread_q(dread_hash(x, y, 2) < 0.4 ? R.iron : R.rust, lt(x, y), x, y));
L.p(x0, 104, R.rust[8]);
}
const dread_FLAME = [
['.4.', '.3.', '.3.', '323', '212', '202', '.1.'],
['4..', '3..', '.3.', '32.', '212', '202', '.1.'],
['..4', '..3', '.3.', '.23', '212', '202', '.1.'],
['.3.', '323', '212', '202', '.1.'],
['.3.', '.2.', '313', '.1.'],
['3..', '.3.', '.2.', '.1.'],
];
function dread_flame(out, G, T, t, ox = 0, oy = 0, hk = 1) {
const C = dread_C, F = dread_FLAME[T.fr], x0 = G.LX - 1 + ox, yb = 79 + oy, cols = [C.fl0, C.fl1, C.fl2, C.fl3, C.fl4];
const fy = yb - F.length + 1, mx = G.LX + 0.5 + ox, my = yb - F.length / 2 + 0.5;
const rr = (T.lv === 2 ? 6 : T.lv === 1 ? 5 : 3.5) * hk;
for (let y = Math.floor(my - rr); y <= my + rr; y++) for (let x = Math.floor(mx - rr); x <= mx + rr; x++) {
const dd = Math.hypot(x + 0.5 - mx, (y + 0.5 - my) * 0.8); if (dd > rr) continue;
const c = out.g(x, y); if (!c) continue;
if (dd > rr * 0.6 && !dith(x, y)) continue;
out.d[y * out.w + x] = mix(c, C.halo, dd < rr * 0.6 ? 0.28 : 0.16);
}
out.p(G.LX + ox, yb + 1, C.wick);
F.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') out.p(x0 + i, fy + j, cols[+ch]); }));
if (T.smoke >= 0) {
for (let k = 0; k < 6; k++) {
const y = fy - 2 - k * 2 - Math.floor(T.smoke * 6), x = G.LX + ox + Math.round(Math.sin(t / 160 + k * 0.9) * (0.5 + k * 0.35));
const c = out.g(x, y); if (c) out.p(x, y, mix(c, C.smoke, 0.45 - k * 0.06));
}
}
}
function dread_drip(out, G, T, pass) {
const C = dread_C, x = G.dripX, p = T.dr, y0 = G.dripY, yc = G.cupY;
if (pass === 0) {
if (p < 2200) { out.p(x, y0, p < 900 ? C.drop2 : C.drop); if (p >= 1500) out.p(x, y0 + 1, C.drop2); }
else if (p < 2440) { const s = (p - 2200) / 240, y = Math.round(y0 + (yc - y0) * s * s); out.p(x, y, C.drop); out.p(x, y - 1, C.drop2); if (s > 0.4) out.p(x, y - 2, mix(C.drop2, '#000000', 0.4)); }
return;
}
if (p >= 2440 && p < 2560) out.p(x - 1, yc - 2, C.drop).p(x + 1, yc - 2, C.drop2).p(x, yc - 1, C.drop2);
else if (p >= 2560 && p < 2680) out.p(x - 2, yc - 3, C.drop2).p(x + 2, yc - 2, C.drop2);
if (p >= 2440 && p < 3000) { const r = 1 + Math.floor((p - 2440) / 180); for (const s of [-r, r]) { const xx = x + s; if (xx > G.cx + 63 && xx < G.cx + 70) out.p(xx, yc, mix(out.g(xx, yc) || C.drop2, C.drop, 0.5)); } }
}
function dread_ripple(out, G, T) {
if (T.rp >= 720) return;
const [px, py] = G.pud, r = 1 + T.rp / 720 * 9;
for (let a = 0; a < 40; a++) {
const an = a / 40 * Math.PI * 2, x = Math.round(px + 3 + Math.cos(an) * r), y = Math.round(py + Math.sin(an) * r * 0.28);
if (x < 0 || x >= out.w || x > G.tx0 - 8) continue;
const c = out.g(x, y); if (c) out.p(x, y, mix(c, dread_R.bile[9], 0.35 * (1 - T.rp / 720)));
}
}
function dread_slab(W, H) {
return dread_memo(`slab|${W}|${H}`, () => {
const M = Math, q = dread_q, R = dread_R, n = W * H, ht = new Float32Array(n), mat = new Uint8Array(n), alb = new Float32Array(n).fill(1);
const hash = dread_hash, m = M.min(W, H), cxx = (W - 1) / 2;
const B = M.max(4, M.round(m * 0.07)), shoe = M.max(5, M.round(H * 0.065));
const sy = M.max(5, M.round(H * 0.1)), sh = M.max(4, M.round(m * 0.045));
const rc = M.min(W * 0.34, H * 0.22), cy = M.round(H * 0.46), rr = rc * 0.4, ry = cy + rc * 0.36, th = M.max(1.3, rc * 0.075);
const ex = [M.round(W * 0.2), W - 1 - M.round(W * 0.2)];
const cracks = [];
for (let c = 0; c < 3; c++) {
let x = c === 0 ? B + 2 : c === 1 ? W - B - 3 : W * (0.3 + 0.4 * hash(c, W, H)), y = c === 2 ? H - shoe - B : c === 0 ? H * (0.7 + 0.06 * hash(c, 1, H)) : H * (0.2 + 0.05 * hash(c, 1, H));
const pts = [[x, y]], dir = c === 0 ? 1 : c === 1 ? -1 : 0;
const steps = M.max(5, M.round(m / 14));
for (let k = 0; k < steps; k++) { if (dir && M.abs(x - (dir > 0 ? 0 : W)) > W * 0.24) break; x += dir * (2 + 4 * hash(c, k, 5)) + (dir ? 0 : (hash(c, k, 6) - 0.5) * 6); y += (dir ? (hash(c, k, 7) - 0.4) * 7 : -(2 + 4 * hash(c, k, 7))); pts.push([x, y]); }
cracks.push(pts);
}
const vn = (u, v) => { const x0 = M.floor(u), y0 = M.floor(v), fx = u - x0, fy = v - y0, a = hash(x0, y0, 43), b = hash(x0 + 1, y0, 43), c = hash(x0, y0 + 1, 43), e = hash(x0 + 1, y0 + 1, 43), sx = fx * fx * (3 - 2 * fx), sy2 = fy * fy * (3 - 2 * fy); return a + (b - a) * sx + (c - a) * sy2 + (a - b - c + e) * sx * sy2; };
const crk = new Uint8Array(n);
for (const C of cracks) for (let k = 0; k + 1 < C.length; k++) {
const [ax, ay] = C[k], [bx, by] = C[k + 1], vx = bx - ax, vy = by - ay, l2 = vx * vx + vy * vy || 1;
for (let y = M.max(0, M.floor(M.min(ay, by)) - 1); y <= M.min(H - 1, M.ceil(M.max(ay, by)) + 1); y++)
for (let x = M.max(0, M.floor(M.min(ax, bx)) - 1); x <= M.min(W - 1, M.ceil(M.max(ax, bx)) + 1); x++) {
const t = M.max(0, M.min(1, ((x + 0.5 - ax) * vx + (y + 0.5 - ay) * vy) / l2)), dx = x + 0.5 - ax - t * vx, dy = y + 0.5 - ay - t * vy;
if (dx * dx + dy * dy < 0.49) crk[y * W + x] = 1;
}
}
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x;
let h = 0.05 * hash(x, y, 42) + 0.6 * vn(x / 7, y / 7) + 0.3 * vn(x / 3 + 40, y / 3);
const se = M.min(x, W - 1 - x); if (se < 2) h -= (2 - se) * 0.8;
const bx0 = B, bx1 = W - 1 - B, by0 = sy + sh + M.max(3, M.round(B * 0.6)), by1 = H - shoe - B;
const inR = x > bx0 && x < bx1 && y > by0 && y < by1;
const gx = x >= bx0 - 1 && x <= bx1 + 1 && y >= by0 - 1 && y <= by1 + 1 ? M.min(M.abs(x + 0.5 - bx0 - 1), M.abs(x + 0.5 - bx1), M.abs(y + 0.5 - by0 - 1), M.abs(y + 0.5 - by1)) : 9;
if (gx < 1.6) { h -= 2.2 * (1 - gx / 1.6); alb[i] = 0.75; } else if (inR) h -= 0.5;
const dx = x + 0.5 - cxx - 0.5, dy = y + 0.5 - cy, d = M.sqrt(dx * dx + dy * dy);
const gr = M.min(M.abs(d - rc), M.abs(d - rc * 0.74));
if (gr < 1.5) { h -= 2.2 * (1 - gr / 1.5); alb[i] = 0.75; }
else if (d > rc * 0.77 && d < rc * 0.96) { const a = (M.atan2(dy, dx) / (2 * M.PI) + 1) * 28 % 1; if (a < 0.22) { h -= 1.1; alb[i] = 0.8; } }
else if (d < rc * 0.74) h -= 0.7;
if (crk[i]) { h -= 1.4; alb[i] = 0.45; }
if (y >= sy && y < sy + sh) { mat[i] = 1; h = 1.6 - (y === sy || y === sy + sh - 1 ? 0.6 : 0); }
if (y >= H - shoe) { mat[i] = 1; h = 1.6 - (y === H - shoe ? 0.7 : 0) - (y === H - 1 ? 0.8 : 0); }
const rv = (y === sy + (sh >> 1) || y === H - shoe + (shoe >> 1)) && (x - 3) % M.max(8, M.round(W / 14)) === 0 && x > 2 && x < W - 3;
if (rv && mat[i]) h += 1.4; // rivets
if (d < rc * 0.17) { mat[i] = 1; h = 2 + 2 * M.sqrt(M.max(0, 1 - (d / (rc * 0.17)) ** 2)); }
const dr = M.hypot(dx, y + 0.5 - ry) - rr;
if (M.abs(dr) < th && y + 0.5 > cy) { mat[i] = 1; h = 3 + 1.5 * M.sqrt(M.max(0, 1 - (dr / th) ** 2)); }
if (y < sy + 1 && y > sy - 5) for (let k = 0; k < 2; k++) { const de = M.hypot(x - ex[k], y - (sy - 1)); if (de < 2.6 && de > 1.1) { mat[i] = 1; h = 2.8; } }
ht[i] = h;
}
for (let x = 0; x < W; x++) {
const g3 = M.floor((x + 1) / 3), len = hash(g3, 3, 44) < 0.22 ? (0.12 + 0.45 * hash(g3, 4, 44)) * H : 0, edge = (x + 1) % 3 === 0 ? 0.5 : 1;
for (let y = sy + sh; y < sy + sh + len && y < H - shoe; y++) alb[y * W + x] *= 1 - 0.3 * edge * (1 - (y - sy - sh) / len);
const mh = M.max(0, 6 * hash(x >> 2, 5, 44) + 3 * hash(x >> 1, 6, 44) - 3);
for (let y = H - shoe - 1; y > H - shoe - 1 - mh && y > 0; y--) if (!mat[y * W + x]) mat[y * W + x] = 3;
}
const L = Layer(W, H), dd = L.d;
const lx = 0.3, ly = 0.62, lz = 0.72; // from the candle below, in front
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, h = ht[i];
const nx = (x > 0 ? ht[i - 1] : h) - (x < W - 1 ? ht[i + 1] : h), ny = (y > 0 ? ht[i - W] : h) - (y < H - 1 ? ht[i + W] : h);
const nl = M.sqrt(nx * nx + ny * ny + 0.81), dot = M.max(0, (nx * lx + ny * ly + 0.9 * lz) / nl);
const glow = 0.3 + 0.8 * M.exp(-(((x - cxx) / (W * 0.62)) ** 2) - (((y - H * 1.02) / (H * 0.95)) ** 2));
const lit = glow * (0.2 + 0.8 * dot);
let c;
if (mat[i] === 1) { const rs = vn(x / 4 + 9, y / 4) * 0.75 + hash(x, y, 46) * 0.25 < 0.24; c = rs ? q(R.rust, 0.1 + lit * 0.8, x, y, 0.5) : dread_mix(q(R.iron, 0.1 + lit * 0.85, x, y, 0.5), '#2a1a10', 0.22); }
else if (mat[i] === 3) c = q(R.moss, 0.1 + lit * 0.55 * alb[i] + 0.15 * hash(x, y, 47), x, y, 0.6);
else c = q(R.tomb, 0.08 + lit * 0.5 * alb[i], x, y, 0.5);
dd[i] = c;
}
const C0 = dread_C.ink, I1 = R.iron[8], I2 = R.iron[6], I3 = R.iron[4];
for (const xe of ex) for (let y = 0; y < sy - 3; y++) {
const k = (y + 400) % 6;
if (k < 4) { const e = k === 0 || k === 3; L.p(xe - 2, y, C0).p(xe + 2, y, C0); L.p(xe - 1, y, e ? I1 : I2).p(xe, y, e ? I1 : C0).p(xe + 1, y, e ? I1 : I3); }
else { L.p(xe - 1, y, C0).p(xe + 1, y, C0).p(xe, y, k === 4 ? I1 : I2); }
}
for (let x = 0; x < W; x++) dd[(H - 1) * W + x] = dread_C.ink;
return L;
});
}
function door_dread(W, H, p) {
const out = Layer(W, H), d = out.d;
if (p >= 1) return out;
const S = dread_slab(W, H).d;
let g, dx = 0;
if (p >= 0.14) { const u = (1 - p) / 0.86; g = u * u; }
else if (p >= 0.05) g = 1 - 0.035 * Math.sin(Math.PI * (p - 0.05) / 0.09);
else g = 1 - 0.01 * Math.sin(Math.PI * p / 0.05);
if (p > 0 && p < 0.14) dx = Math.round(Math.sin(p * 120) * 1.4 * (1 - p / 0.14) + (p < 0.03 ? 0 : 0));
const yb = Math.max(0, Math.min(H, Math.round(H * g))), off = H - yb;
for (let y = 0; y < yb; y++) {
const r = (y + off) * W, o = y * W;
for (let x = 0; x < W; x++) { const sx = x - dx; d[o + x] = S[r + (sx < 0 ? 0 : sx >= W ? W - 1 : sx)]; }
}
if (yb > 0 && yb < H) for (let x = (yb & 1); x < W; x += 2) d[yb * W + x] = '#000000';
if (p > 0 && p < 0.14) {
const age = (0.14 - p) / 0.14;
for (let k = 0; k < Math.round(W / 4); k++) {
const h1 = dread_hash(k, 9, 71), h2 = dread_hash(k, 3, 72), x = Math.round(h1 * W + (h1 - 0.5) * age * 12), y = Math.round(yb - 2 - age * (3 + h2 * H * 0.07));
if (x < 0 || x >= W || y < 0 || y >= yb) continue;
if (h2 > 1 - age * 0.9) continue;
d[y * W + x] = h2 < 0.5 ? '#5f513e' : '#433a2f';
}
}
return out;
}
function dread_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
function kit_dread() {
return dread_memo('kit', () => {
const R = dread_R, C = dread_C, q = dread_q, hs = dread_hash, ink = C.ink;
const wall = dread_kp(48, 48, (x, y) => {
const row = Math.floor(y / 12), yy = y % 12, xo = (x + (row & 1) * 12) % 48, bx = Math.floor(xo / 24), xx = xo % 24;
if (yy === 11 || xx === 23) return R.stone[1];
const tone = 0.16 + 0.06 * hs(bx, row, 81);
let v = tone + 0.03 * hs(x, y, 82) - (yy >= 9 ? 0.02 : 0) + (yy === 0 ? 0.035 : 0) - (xx === 22 ? 0.015 : 0);
if (hs(x >> 1, y >> 1, 83) < 0.06) v -= 0.03;
return q(R.stone, v, x, y, 0.8);
});
const LINK = ['.kkkk...', 'kabbak..', 'kc..cdkk', 'kc..cdbb', 'kddddk..', '.kkkk...'];
const trim = dread_kp(32, 10, (x, y) => {
if (y === 0) return ink;
if (y <= 4) { const v = y === 1 ? 0.5 : y === 2 ? 0.4 : y === 3 ? 0.24 + 0.04 * hs(x, y, 84) : 0.1; return q(R.tomb, v + 0.02 * hs(x >> 1, y, 85), x, y, 0.6); }
const ch = LINK[y - 4] && LINK[y - 4][x % 8];
if (y === 5 && (!ch || ch === '.')) return R.stone[1];
if (!ch || ch === '.') return null;
const rs = hs(x >> 3, 2, 86) < 0.4;
return ch === 'k' ? ink : ch === 'a' ? R.iron[10] : ch === 'b' ? (rs ? R.rust[9] : R.iron[8]) : ch === 'c' ? (rs ? R.rust[6] : R.iron[6]) : R.iron[4];
});
const shelf = dread_kp(32, 12, (x, y) => {
if (y === 0) return ink;
if (y === 1) return q(R.tomb, 0.62 + 0.05 * hs(x, 1, 87), x, y);
if (y === 2) return q(R.tomb, 0.46, x, y);
if (y <= 8) { let v = 0.24 - (y - 3) * 0.018 + 0.04 * hs(x, y, 88); if ((x * 7 + y * 3) % 11 === 0) v -= 0.05; if (x % 32 === 19 && y > 4) v -= 0.06; return q(R.tomb, v, x, y, 0.6); }
if (y === 9) return ink;
return (x + y) & 1 ? null : '#000000';
});
const niche = (on) => dread_kp(28, 28, (x, y) => {
const e = Math.min(x, y, 27 - x, 27 - y);
if ((x === 0 || x === 27) && (y === 0 || y === 27)) return null;
if (e === 0) return ink;
const ix = Math.min(x, 27 - x) - 6, iy = y - 6, arch = ix < 2 && iy < 2 && ix >= 0 && iy >= 0 && (2 - ix) ** 2 + (2 - iy) ** 2 > 4.5;
if (e <= 5 || arch) {
if (e === 1 && hs(x, y, 88) < 0.12) return ink; // chipped
let v = 0.24 + 0.06 * hs(x >> 1, y >> 1, 89) + 0.02 * hs(x, y, 87);
if (y === 1 || e === 1 && y < 27 - 5) v += 0.08; // the frame's top catches light
if (27 - y <= 1) v -= 0.08;
if (e === 5) { if (y === 5 && x >= 5 && x <= 22) v = 0.04; else if (y === 22 && x >= 5 && x <= 22) v = on ? 0.55 : 0.4; else v -= 0.1; }
if (on) {
const dl = { 3: 4, 4: 2, 13: 3, 23: 5 }[x] || 0, drip = y >= 1 && y <= dl;
if (drip) return y === dl ? R.wax[8] : R.wax[11 - Math.min(2, y - 1)];
if (e === 5) return y === 5 ? R.coin[2] : y === 22 ? R.coin[8] : x < 14 ? R.coin[6] : R.coin[4];
return mix(q(R.tomb, v * 1.3 + 0.08, x, y, 0.5), '#ffb24a', 0.1);
}
return q(R.tomb, v, x, y, 0.5);
}
const v = 0.045 + (on ? 0.07 * Math.max(0, (y - 8) / 19) : 0.02 * (y - 6) / 21);
return q(on ? R.tomb : R.stone, v + 0.012 * hs(x, y, 90), x, y, 0.9);
});
const tag = dread_kp(14, 12, (x, y) => {
if ((x === 0 || x === 13) && (y === 0 || y === 11)) return null;
if (x === 0 || y === 0 || x === 13 || y === 11) return R.bone[2];
if (x === 2 && y === 5) return R.bone[2];
let v = 0.74 + 0.03 * hs(x, y, 91) - (y === 10 ? 0.1 : 0) + (y === 1 ? 0.06 : 0) - (x === 1 || x === 12 ? 0.05 : 0);
if (hs(x >> 1, y >> 1, 92) < 0.1) v -= 0.06;
return q(R.bone, v, x, y, 0.2);
});
const cas = dread_kp(48, 48, (x, y) => {
const e = Math.min(x, y, 47 - x, 47 - y), cn = Math.min(x, 47 - x) < 10 && Math.min(y, 47 - y) < 10;
if (e === 0) return ink;
if (e <= 3 || cn && e <= 5 && Math.min(x, 47 - x) + Math.min(y, 47 - y) < 14) {
let v = 0.42 + 0.06 * hs(x, y, 93) + (y <= 1 || x <= 1 ? 0.15 : 0) - (47 - y <= 1 || 47 - x <= 1 ? 0.15 : 0);
if ((e === 2 && (x % 8 === 4 || y % 8 === 4)) || cn && e === 4 && Math.min(x, 47 - x) === Math.min(y, 47 - y)) v += 0.35; // rivets
return q(hs(x >> 1, y >> 1, 94) < 0.3 ? R.rust : R.iron, v, x, y, 0.5);
}
if (e === 4) return R.oxb[0];
const u = (x + y) % 8, w = (x - y + 48) % 8;
let v = 0.24 + 0.05 * hs(x, y, 95) - (u === 0 || w === 0 ? 0.1 : 0) + (u === 1 || w === 1 ? 0.03 : 0) - (e === 5 ? 0.12 : 0);
return q(R.oxb, v, x, y, 0.5);
});
const panel = dread_kp(48, 48, (x, y) => {
const e = Math.min(x, y, 47 - x, 47 - y);
if (e === 0) return ink;
if (e <= 4) {
const hor = Math.min(y, 47 - y) <= Math.min(x, 47 - x), g = hor ? x : y;
let v = 0.68 + 0.14 * hs(g >> 2, hor ? y : x, 96) + (y === 1 ? 0.3 : 0) - (e === 4 ? 0.3 : 0) + ((g * 5) % 13 === 0 ? -0.25 : 0);
if (Math.min(x, 47 - x) <= 4 && Math.min(y, 47 - y) <= 4) { if (Math.min(x, 47 - x) === 2 && Math.min(y, 47 - y) === 2) return R.iron[8]; v += 0.08; }
return q(R.wood, v, x, y, 0.5);
}
if (e === 5) return R.robe[1];
if (e === 7 && (x + y) % 4 < 2 && Math.min(x, 47 - x) > 7 && Math.min(y, 47 - y) > 7 || e === 7 && Math.min(x, 47 - x) === 7 && Math.min(y, 47 - y) === 7) return R.linen[7];
const weave = ((x + (y >> 1)) & 1) ? 0.015 : -0.01;
return q(R.robe, 0.2 + weave + 0.03 * hs(x >> 1, y, 97) - (e === 6 ? 0.06 : 0), x, y, 0.6);
});
const tabP = (on) => dread_kp(24, 17, (x, y) => {
if (y === 0 && (x < 2 || x > 21) || y === 1 && (x === 0 || x === 23)) return null;
if (y === 0 || x === 0 || x === 23 || y === 1 && (x === 1 || x === 22)) return ink;
if (on) { let v = 0.68 + 0.025 * hs(x, y, 98) + (y <= 2 ? 0.1 : 0) - (x >= 21 ? 0.08 : 0); if (x === 3 && y === 4 || x === 20 && y === 4) v = 0.35; return q(R.bone, v, x, y, 0.15); }
if (x === 3 && y === 4 || x === 20 && y === 4) return R.iron[9];
let v = 0.36 + 0.06 * hs(x, y, 99) + (y <= 2 ? 0.25 : 0) - (y >= 15 ? 0.1 : 0) - (x >= 21 ? 0.1 : 0);
return q(hs(x >> 1, y >> 1, 100) < 0.2 ? R.rust : R.iron, v, x, y, 0.5);
});
const btn = dread_kp(24, 18, (x, y) => {
if ((x === 0 || x === 23) && (y === 0 || y === 17)) return null;
if (x === 0 || y === 0 || x === 23 || y === 17) return ink;
if (y >= 15) return q(R.coin, y === 15 ? 0.3 : 0.18, x, y);
if ((x === 3 || x === 20) && (y === 3 || y === 12)) return R.coin[9];
let v = 0.77 + (y === 1 ? 0.2 : y === 2 ? 0.08 : 0) - (x === 22 ? 0.12 : 0) - (y >= 13 ? 0.07 : 0);
if (hs(x >> 2, y >> 2, 102) < 0.25 && hs(x, y, 103) < 0.5) v -= 0.07; // tarnish
if (x <= 1 || x >= 22) v -= 0.06;
return q(R.coin, v, x, y, 0);
});
return {
wall: { L: wall, cut: 0 }, trim: { L: trim, cut: 0 }, shelf: { L: shelf, cut: 0 },
slot: { L: niche(false), cut: 8 }, slotOn: { L: niche(true), cut: 8 }, tag: { L: tag, cut: 4 },
case: { L: cas, cut: 14 }, panel: { L: panel, cut: 14 }, tab: { L: tabP(false), cut: 6 }, tabOn: { L: tabP(true), cut: 6 }, btn: { L: btn, cut: 6 },
col: { text: '#e2d6b8', dim: '#a89c80', title: '#e8c068', price: '#24160c', tab: '#d6caa8', tabOn: '#1e140c', btn: '#1e140c', accent: '#ffb24a' },
};
});
}
const dread_EJ = 3;
for (let j = 0; j <= dread_EJ; j++) dread_LV[10 + j] = { I: j / dread_EJ, k: 1e9, fy: 0, c: j / dread_EJ, dx: 0, dy: 0.28, dz: 0.96 };
function dread_eBack(W, H, G, j) {
return dread_memo(`eb|${W}|${H}|${j}`, () => {
const L = Layer(W, H), bg = dread_bg(W, H, G, 10 + j);
for (let i = 0; i < L.d.length; i++) L.d[i] = bg.d[i];
dread_paint(L, dread_sparse(dread_cage(W, H, G, 10 + j)));
return L;
});
}
function dread_eTomb(W, H, G, j) { return dread_memo(`et|${W}|${H}|${j}`, () => dread_sparse(dread_tomb(W, H, G, 10 + j, true))); }
const dread_eAmt = (x, y, lx, ly, I) => {
const dx = x + 0.5 - lx, dy = y + 0.5 - ly;
let a = I / (1 + (dx * dx + dy * dy + 324) / 2300) - 0.07;
if (dy > 2 && dx * dx < dy * dy * 2.6) a *= 0.45;
return a;
};
const dread_ES = 6;
function dread_ePairs(B, n) {
const S = dread_ES, map = new Map(), tab = [], P = [], hx = '0123456789abcdef';
const fmt = (r, g, b) => '#' + hx[r >> 4] + hx[r & 15] + hx[g >> 4] + hx[g & 15] + hx[b >> 4] + hx[b & 15];
for (let j = 0; j < dread_EJ; j++) {
const p = new Int32Array(n), A = B[j], C = B[j + 1];
for (let i = 0; i < n; i++) {
const c0 = A[i], c1 = C[i], key = c0 + c1; let k = map.get(key);
if (k === undefined) {
k = tab.length; map.set(key, k);
const v0 = parseInt(c0.slice(1), 16), v1 = parseInt(c1.slice(1), 16);
const r0 = v0 >> 16, g0 = (v0 >> 8) & 255, b0 = v0 & 255, r1 = v1 >> 16, g1 = (v1 >> 8) & 255, b1 = v1 & 255;
tab.push(c0);
for (let s = 1; s < S; s++) { const t = s / S; tab.push(fmt(Math.round(r0 + (r1 - r0) * t), Math.round(g0 + (g1 - g0) * t), Math.round(b0 + (b1 - b0) * t))); }
tab.push(c1);
}
p[i] = k;
}
P.push(p);
}
return { P, tab };
}
function dread_eRamp(W, H, G) { return dread_memo(`er|${W}|${H}`, () => dread_ePairs([0, 1, 2, 3].map(j => dread_eBack(W, H, G, j).d), W * H)); }
function dread_eTRamp(W, H, G) { return dread_memo(`etr|${W}|${H}`, () => { const T = [0, 1, 2, 3].map(j => dread_eTomb(W, H, G, j)); const R = dread_ePairs(T.map(t => t.col), T[0].col.length); R.T = T[0]; return R; }); }
function dread_eLight(out, W, H, G, lx, ly, I, sh) {
const { P, tab } = dread_eRamp(W, H, G), d = out.d, J = dread_EJ, S = dread_ES, top = P[J - 1];
for (let y = 0; y < H; y++) {
const dy = y + 0.5 - ly, dy2 = dy * dy + 324, below = dy > 2, cone = dy * dy * 2.6, row = y * W;
for (let x = 0; x < W; x++) {
const dx = x + 0.5 - lx, i = row + x;
let a = I / (1 + (dx * dx + dy2) / 2300) - 0.07;
if (below && dx * dx < cone) a *= 0.45;
if (sh) { const s = sh[i]; if (s === 1) a *= 0.1; else if (s === 2) a *= 0.45; }
if (a <= 0) { d[i] = tab[P[0][i]]; continue; }
const jf = a * J;
if (jf >= J) { d[i] = tab[top[i] + S]; continue; }
const j = jf | 0;
d[i] = tab[P[j][i] + ((jf - j) * S + 0.5 | 0)];
}
}
}
function dread_eTombPaint(out, W, H, G, lx, ly, I) {
const { P, tab, T } = dread_eTRamp(W, H, G), { idx, xs, ys } = T, d = out.d, J = dread_EJ, S = dread_ES;
for (let k = 0; k < idx.length; k++) {
const x = xs[k], y = ys[k];
const a = dread_eAmt(x, y, lx, ly, I) * (y >= 100 ? 0.2 : 1);
let c;
if (a <= 0) c = tab[P[0][k]];
else { const jf = a * J; if (jf >= J) c = tab[P[J - 1][k] + S]; else { const j = jf | 0; c = tab[P[j][k] + ((jf - j) * S + 0.5 | 0)]; } }
d[idx[k]] = c;
}
}
const dread_M = { robe: 1, cape: 2, hood: 3, hin: 4, mask: 5, void: 6, linen: 7, wrap: 8 };
function dread_cv(w, h) {
const n = w * h;
return { w, h, z: new Float32Array(n).fill(-1e9), m: new Uint8Array(n), nx: new Float32Array(n), ny: new Float32Array(n), nz: new Float32Array(n), a: new Float32Array(n), b: new Float32Array(n) };
}
const dread_mfl = Math.floor, dread_msq = Math.sqrt; // (a lookup of Math is slow where the game runs us)
function dread_cvSet(cv, x, y, z, m, nx, ny, nz, a, b) {
const M_sqrt = dread_msq;
x = dread_mfl(x); y = dread_mfl(y);
if (x < 0 || y < 0 || x >= cv.w || y >= cv.h) return;
const i = y * cv.w + x; if (z <= cv.z[i]) return;
const l = M_sqrt(nx * nx + ny * ny + nz * nz) || 1;
cv.z[i] = z; cv.m[i] = m; cv.nx[i] = nx / l; cv.ny[i] = ny / l; cv.nz[i] = nz / l; cv.a[i] = a; cv.b[i] = b;
}
function dread_cvRows(cv, AX, FY, psi, y0, y1, f) {
const M_atan2 = Math.atan2, M_cos = Math.cos, M_floor = Math.floor, M_sin = Math.sin, M_sqrt = Math.sqrt;
const cs = M_cos(psi), sn = M_sin(psi);
for (let y = M_floor(y0); y <= y1; y++) {
const r = f(y); if (!r) continue;
const ia = 1 / (r.a * r.a), ic = 1 / (r.c * r.c), xc = r.bx * cs + r.bz * sn, e = M_sqrt(r.a * r.a * cs * cs + r.c * r.c * sn * sn);
const A = sn * sn * ia + cs * cs * ic;
for (let x = M_floor(AX + xc - e - 1); x <= AX + xc + e + 1; x++) {
const X = x + 0.5 - AX, p = X * cs - r.bx, q = X * sn - r.bz;
const B = 2 * (-p * sn * ia + q * cs * ic), C = p * p * ia + q * q * ic - 1, D = B * B - 4 * A * C;
if (D < 0) continue;
const t = (-B + M_sqrt(D)) / (2 * A), xb = X * cs - t * sn, zb = X * sn + t * cs;
const ux = (xb - r.bx) / r.a, uz = (zb - r.bz) / r.c, th = M_atan2(ux, uz);
if (r.cut && r.cut(th)) continue;
let ex = ux / r.a, ez = uz / r.c;
if (r.fold) { const k = r.fold(th); ex += M_cos(th) * k / r.a; ez -= M_sin(th) * k / r.c; }
const g = M_sqrt(ex * ex + ez * ez) || 1;
dread_cvSet(cv, x, FY + y, t, r.m, (ex * cs + ez * sn) / g, r.sl || 0, (-ex * sn + ez * cs) / g, th, y);
}
}
}
function dread_cvTube(cv, AX, FY, psi, A, B, r0, r1, m) {
const M_ceil = Math.ceil, M_cos = Math.cos, M_floor = dread_mfl, M_hypot = Math.hypot, M_max = Math.max, M_sin = Math.sin, M_sqrt = dread_msq;
const cs = M_cos(psi), sn = M_sin(psi), W = (p) => [AX + p[0] * cs + p[2] * sn, FY + p[1], -p[0] * sn + p[2] * cs];
const a = W(A), b = W(B), len = M_hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = M_max(2, M_ceil(len * 0.8));
const Z = cv.z, Mm = cv.m, NX = cv.nx, NY = cv.ny, NZ = cv.nz, CA = cv.a, CB = cv.b, w = cv.w, h = cv.h;
for (let k = 0; k <= n; k++) {
const t = k / n, cx = a[0] + (b[0] - a[0]) * t, cy = a[1] + (b[1] - a[1]) * t, cz = a[2] + (b[2] - a[2]) * t, r = r0 + (r1 - r0) * t, rr = r * r, ir = 1 / r;
const ya = M_max(0, M_floor(cy - r)), yb = Math.min(h - 1, cy + r), xa = M_max(0, M_floor(cx - r)), xb = Math.min(w - 1, cx + r);
for (let y = ya; y <= yb; y++) {
const dy = y + 0.5 - cy, dy2 = dy * dy;
for (let x = xa; x <= xb; x++) {
const dx = x + 0.5 - cx, d2 = dx * dx + dy2; if (d2 > rr) continue;
const dz = M_sqrt(rr - d2), z = cz + dz, i = y * w + x; if (z <= Z[i]) continue;
Z[i] = z; Mm[i] = m; NX[i] = dx * ir; NY[i] = dy * ir; NZ[i] = dz * ir; CA[i] = t; CB[i] = 0;
}
}
}
}
const dread_HOODX = (() => {
const P = dread_HOOD, rows = [];
for (let k = 0; k <= 156; k++) {
const v = -24.5 + k * 0.25; let lo = 1e9, hi = -1e9;
for (let i = 0; i < P.length; i++) {
const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % P.length];
if ((y1 <= v && y2 > v) || (y2 <= v && y1 > v)) { const x = x1 + (v - y1) / (y2 - y1) * (x2 - x1); lo = Math.min(lo, x); hi = Math.max(hi, x); }
}
rows.push(lo < hi ? [lo, hi] : [-0.6, 0.6]);
}
return rows;
})();
let dread_HC = null;
function dread_headCloud() {
if (dread_HC) return dread_HC;
const P = [], add = (u, v, w, m, nu, nv, nw, A, B) => { const l = Math.sqrt(nu * nu + nv * nv + nw * nw) || 1; P.push(u, v, w, nu / l, nv / l, nw / l, m, A, B); };
const HX = dread_HOODX, ow = dread_openW, M = dread_M;
for (let k = 0; k <= 156; k += 2) {
const v = -24.5 + k * 0.25, [lo, hi] = HX[k], uc = (lo + hi) / 2, hem = Math.max(0, Math.min(1, (v - 8) / 6.5)), a = Math.max(0.6, (hi - lo) / 2) * (1 - 0.22 * hem);
const k0 = Math.max(0, k - 2), k1 = Math.min(156, k + 2), dv = (k1 - k0) * 0.25;
const a0 = (HX[k0][1] - HX[k0][0]) / 2, a1 = (HX[k1][1] - HX[k1][0]) / 2, da = (a1 - a0) / dv, du = ((HX[k1][0] + HX[k1][1]) - (HX[k0][0] + HX[k0][1])) / 2 / dv;
const cf = (0.62 * a + 1.5) * (1 - 0.35 * hem), cbk = 0.85 * a + 1.5, w0 = -2, o = ow(v), st = 0.42 / a;
for (let f = 0; f < 6.2832; f += st) {
const su = Math.sin(f), cu = Math.cos(f), c = cu > 0 ? cf : cbk, dc = (cu > 0 ? 0.62 : 0.85) * da;
const u = uc + a * su, w = w0 + c * cu;
if (cu > 0 && o > 0 && Math.abs(u) < o) continue; // the face opening
add(u, v, w, M.hood, c * su, -(c * su * (du + da * su) + a * cu * dc * cu), a * cu, u, cu > 0 && o > 0 ? Math.abs(u) - o : 99);
if (o > 0 && cu < 0.55) add(u * 0.88 + uc * 0.12, v, w0 + c * cu * 0.88, M.hin, -su, 0, -cu, u, v);
}
}
for (let v = 4.2; v <= 15; v += 0.3) for (let f = -1.9; f <= 1.9; f += 0.05) {
const r = 5.6 + (v - 4.2) * 0.06, u = r * Math.sin(f), w = -1.2 + r * Math.cos(f);
add(u, v, w, M.linen, Math.sin(f), 0, Math.cos(f), (v - 0.4 * u + 30) / 2.6, u);
}
const h = dread_maskHt;
for (let v = -9.6; v <= 11.6; v += 0.3) { const mw = dread_maskW(v); for (let u = -mw; u <= mw; u += 0.3) {
const w = 3 + h(u, v), m = dread_hole(u, v) ? M.void : M.mask;
add(u, v, w, m, h(u - 0.5, v) - h(u + 0.5, v), h(u, v - 0.5) - h(u, v + 0.5), 1, u, v);
if (Math.abs(u) > mw - 0.35) for (let d = 0.5; d < 2.5; d += 0.5) add(u, v, w - d, M.mask, Math.sign(u), 0, 0.3, u, v);
} }
return (dread_HC = Float32Array.from(P));
}
function dread_cvHead(cv, px, py, pz, psi, beta, rho) {
const M_cos = Math.cos, M_floor = Math.floor, M_sin = Math.sin;
const cy = M_cos(psi), sy = M_sin(psi), cb = M_cos(beta), sb = M_sin(beta), cr = M_cos(rho), sr = M_sin(rho);
const R = (u, v, w) => { const a = u * cr - v * sr, b = u * sr + v * cr, b2 = b * cb + w * sb, c2 = -b * sb + w * cb; return [a * cy + c2 * sy, b2, -a * sy + c2 * cy]; };
const [a0, a1, a2] = R(1, 0, 0), [b0, b1, b2] = R(0, 1, 0), [c0, c1, c2] = R(0, 0, 1);
const H = dread_headCloud(), W = cv.w, Hh = cv.h, Z = cv.z;
for (let i = 0; i < H.length; i += 9) {
const u = H[i], v = H[i + 1] - 14, w = H[i + 2];
const x = M_floor(px + u * a0 + v * b0 + w * c0), y = M_floor(py + u * a1 + v * b1 + w * c1), z = pz + u * a2 + v * b2 + w * c2;
if (x < 0 || y < 0 || x >= W || y >= Hh) continue;
const j = y * W + x; if (z <= Z[j]) continue;
const nu = H[i + 3], nv = H[i + 4], nw = H[i + 5];
Z[j] = z; cv.m[j] = H[i + 6]; cv.a[j] = H[i + 7]; cv.b[j] = H[i + 8];
cv.nx[j] = nu * a0 + nv * b0 + nw * c0; cv.ny[j] = nu * a1 + nv * b1 + nw * c1; cv.nz[j] = nu * a2 + nv * b2 + nw * c2;
}
}
const dread_cdM = new Map(); // the crack's distance at each point of the mask's cloud
function dread_cvShade(cv, Gs, lv, fx, py, amb, mg = 2) {
const R = dread_R, C = dread_C, M = dread_M, L = Layer(cv.w, cv.h), q = dread_q, hs = dread_hash;
for (let y = 0; y < cv.h; y++) for (let x = 0; x < cv.w; x++) {
const i = y * cv.w + x, m = cv.m[i]; if (!m) continue;
const z = cv.z[i], nx = cv.nx[i], ny = cv.ny[i], nz = cv.nz[i], A = cv.a[i], B = cv.b[i];
let lt = dread_L(Gs, lv, x, y, z, nx, ny, nz, 1.5);
if (fx !== null && y > py + 1) { const k = Math.abs(x + 0.5 - fx) / ((y - py + 17) * 0.45); if (k < 1) lt *= 0.45 + 0.55 * k * k; } // under the pan
lt += amb;
let c;
if (m === M.robe) {
let v = 0.035 + lt * 1.05; if (((x + y) & 1) === 0 && ((x * 3 + y) % 4 === 0)) v *= 0.86; if (hs(x, y, 4) < 0.12) v -= 0.02;
c = q(R.robe, v, x, y, 0.4);
} else if (m === M.cape) {
let v = 0.035 + lt * 1.3; if (((x + y) & 1) === 0 && ((x * 3 + y) % 4 === 0)) v *= 0.86; if (hs(x, y, 8) < 0.1) v -= 0.02;
c = q(R.hood, v * 1.05, x, y, 0.45);
} else if (m === M.hood) {
let v = 0.03 + lt * 1.35; if (hs(x, y, 6) < 0.13) v -= 0.02; if (B < 0.6) v *= 0.7; else if (B < 2.2) v *= 1.1;
c = q(R.hood, v, x, y, 0.45);
} else if (m === M.hin) c = q(R.hood, 0.02 + 0.04 * lt, x, y, 0.6);
else if (m === M.void) c = C.void;
else if (m === M.mask) {
const u = A, v = B; let alb = 1;
for (const [cu, cvv] of dread_EYES) { const dd = Math.hypot(u - cu, (v - cvv) * 1.5); if (dd < 2.3) alb *= 0.82 + 0.18 * dd / 2.3; }
if (v > 0.9 && v < 6 && Math.abs(u + 2.6 + Math.sin(v * 1.3) * 0.35) < 0.55) alb *= 0.55;
if (Math.abs(v - 6.4) < 0.45 && u > -1.8 && u < 1.6) alb *= 0.78;
const ck = u * 1e4 + v; let cd = dread_cdM.get(ck); if (cd === undefined) { cd = dread_segD(dread_CRACK, u, v); dread_cdM.set(ck, cd); }
if ([2.8, 5.4].some(sv => Math.abs(v - sv) < 0.55) && cd < 1.5) c = mix(q(R.iron, 0.12 + lt * 0.8, x, y), R.rust[3], 0.3);
else {
if (cd < 0.5) alb *= 0.32; else if (cd < 1.1 && u > dread_CRACK[0][0] - 1 && v > 0) alb *= 0.85;
c = q(R.bone, 0.06 + alb * lt * mg * (nz < 0.45 ? 0.75 : 1), x, y, 0.2);
}
} else if (m === M.linen) {
const band = Math.floor(A) & 1;
c = q(R.linen, 0.05 + lt * (band ? 1.25 : 0.9), x, y, 0.4);
} else if (m === M.wrap) c = q(R.linen, 0.16 + lt * 0.8, x, y, 0.4);
L.d[i] = c;
}
return L;
}
const dread_D2R = Math.PI / 180;
const dread_PAN = [-3, -45, 15], dread_ARMP = [[-13, -67, 2], [-15, -54, 8], [-6, -46, 13]];
const dread_HEADW = [52, 4, 0, 0, 0];
function dread_poseWalk(k) {
const q = k & 3, sd = k < 4 ? 1 : -1;
const plant = [13, 6, 0, -7][q], swing = [-13, -6, 0, 8][q], lift = [0, 1, 1.5, 0.5][q];
const legP = [plant * 0.5, plant, 0], legS = [swing * 0.5 + lift * 2, swing, lift];
return {
psi: 64, drop: 0, lean: 2,
legs: sd > 0 ? [[-4.5, ...legP], [4.5, ...legS]] : [[-4.5, ...legS], [4.5, ...legP]],
hem: [[-1, -2, -3, -2][q], sd * [0.5, 1, 0.5, 0][q], 0],
head: dread_HEADW,
armR: dread_ARMP, handR: 'pan',
armL: [[13, -67, -1], [17, -58, -14], [15, -53, -29]], handL: ['trail', q],
pan: dread_PAN,
};
}
const dread_STAND = { psi: 64, drop: 0, lean: 2, legs: [[-4.5, 0.5, 1, 0], [4.5, -0.5, -1, 0]], hem: [1, 0, 0], head: dread_HEADW,
armR: dread_ARMP, handR: 'pan', armL: [[13, -67, -1], [17, -58, -14], [15, -53, -29]], handL: ['trail', 0], pan: dread_PAN };
const dread_POSES = {
stand: { ...dread_STAND, psi: 56, head: [54, 6, 0, 0, 0], armL: [[13, -67, 0], [15, -55, -3], [14, -44, -2]], handL: ['hang', 0] },
strike: { ...dread_STAND, psi: 48, head: [42, 22, 0, 0, 0], armL: [[13, -67, 1], [16, -58, 12], [3, -63, 19]], handL: ['strike', 0] },
caught: { ...dread_STAND, psi: 56, head: [54, 4, 0, 0, 0], armL: [[13, -67, 0], [16, -57, -2], [15, -47, -4]], handL: ['hang', 0], eye: 2 },
stop: { ...dread_STAND, hem: [2.5, 0, 0] },
look1: { ...dread_STAND, head: [38, 4, 0, 0, 0] },
look2: { ...dread_STAND, head: [20, 3, 0, 0, 0], eye: 1 },
look3: { ...dread_STAND, psi: 58, head: [7, 2, 0, 0, 0], eye: 2 },
look4: { ...dread_STAND, psi: 54, head: [0, 2, 0, 0, 0], eye: 2 },
look5: { ...dread_STAND, psi: 54, head: [0, 3, 7, 0, 0], eye: 2 },
lower: { ...dread_STAND, psi: 62, drop: 6, lean: 12, head: [60, 26, 0, 0, 0], armR: [[-13, -67, 4], [-15, -52, 14], [-7, -38, 22]],
pan: [-4, -36, 24] },
place: { ...dread_STAND, psi: 62, drop: 12, lean: 20, head: [60, 36, 0, 0, 0], hem: [0, 0, 0],
armR: [[-13, -67, 6], [-15, -50, 18], [-9, -30, 27]], handR: 'rim', armL: [[13, -67, 2], [16, -53, -4], [15, -42, -6]], handL: ['hang', 0],
pan: [-5, -27.5, 30.4] },
turn: { psi: 34, drop: 12, lean: 7, legs: [[-5, 1, 2, 0], [5, 0, -1, 0]], hem: [1, -1, 0], head: [26, 24, 0, 0, 0],
armR: [[-14, -67, 3], [-17, -57, 8], [-11, -60, 13]], handR: 'rise', armL: [[14, -67, 2], [17, -56, 10], [12, -42, 17]], handL: 'reach' },
};
function dread_carried() {
return dread_memo('carried', () => {
const G = { cx: 100, LX: 142, LZ: 22 }, L = Layer(200, 120);
dread_candle(L, G, 2, 'carry');
dread_outline(L, 0.75, dread_C.ink);
const S = dread_sparse(L); S.ox = 142; S.oy = 93; return S;
});
}
function dread_figure(pose, cw, ch, ax, fy, light) {
const M = dread_M, cv = dread_cv(cw, ch), psi = pose.psi * dread_D2R, cs = Math.cos(psi), sn = Math.sin(psi);
const d = pose.drop, lean = pose.lean, NK = -65 + d, sh = NK - 3, hip = NK + 27, top = NK - 6;
const P = (b) => [ax + b[0] * cs + b[2] * sn, fy + b[1], -b[0] * sn + b[2] * cs];
const sp = (y) => { const t = Math.max(0, Math.min(1, (hip - y) / (hip - sh))); return lean * t * t; };
const [hz, hx, hf] = pose.hem, strip = (th) => dread_mfl((th + 3.141592653589793) / 0.32);
const legZ = pose.legs.map(([lx, kz, fz, lift]) => (y) => {
const yk = -19 - lift * 0.5 + d * 0.4, ya = -4 - lift;
if (y <= yk) return kz * Math.max(0, (y - hip) / (yk - hip));
return kz + (fz - kz) * Math.min(1, (y - yk) / (ya - yk));
});
dread_cvRows(cv, ax, fy, psi, sh, -1, (y) => {
if (y <= hip) { const t = (hip - y) / (hip - sh); return { bx: 0, bz: sp(y), a: 12.5 - 1.5 * t, c: 9, m: M.robe, fold: (th) => 0.12 * Math.sin(th * 5) }; }
const t = (y - hip) / -hip, z1 = legZ[0](y), z2 = legZ[1](y), c0 = 9 + 1.5 * t;
const fr = Math.max(Math.max(z1, z2) + 5.5, c0), bk = Math.min(Math.min(z1, z2) - 5.5, -c0), dr = y > -9 ? ((y + 9) / 8) * ((y + 9) / 8) : 0;
return { bx: hx * t * t, bz: (fr + bk) / 2 + hz * dr, a: 12.5 + 1.5 * t, c: (fr - bk) / 2, m: M.robe, sl: 0.12,
fold: (th) => 0.35 * t * Math.sin(th * 5 + 0.6), cut: (th) => y > -1.2 - 1.6 * dread_hash(strip(th), 3, 31) - hf * Math.max(0, Math.cos(th)) };
});
dread_cvRows(cv, ax, fy, psi, top + 1, top + 40, (y) => {
const k = y - top;
const a = k < 5 ? 11 + 6 * Math.sqrt(k / 5) : 17 + 0.05 * (k - 5), c = k < 5 ? 8 + 4 * Math.sqrt(k / 5) : 12 + 0.04 * (k - 5);
return { bx: 0, bz: sp(y) - 2 * Math.max(0, 1 - k / 9), a, c, m: M.cape, sl: k < 5 ? -0.85 * (1 - k / 5) : 0.06,
fold: (th) => 0.4 * Math.min(1, k / 10) * Math.sin(th * 6 + 1),
cut: (th) => k > 30 + 6 * dread_hash(strip(th), 7, 9) + (Math.abs(th) > 2 ? 3 : 0) + (dread_hash(strip(th), 2, 5) < 0.15 ? 3 : 0) };
});
const arm = (A) => {
const S = [A[0][0], A[0][1] + d, A[0][2]], E = [A[1][0], A[1][1] + d, A[1][2]], Wr = [A[2][0], A[2][1] + d, A[2][2]];
dread_cvTube(cv, ax, fy, psi, S, E, 4.2, 3.9, M.robe);
const mid = [E[0] + (Wr[0] - E[0]) * 0.32, E[1] + (Wr[1] - E[1]) * 0.32, E[2] + (Wr[2] - E[2]) * 0.32];
dread_cvTube(cv, ax, fy, psi, E, mid, 3.9, 3.5, M.robe);
dread_cvTube(cv, ax, fy, psi, [E[0], E[1] + 2, E[2] - 1], [mid[0], mid[1] + 3.5, mid[2] - 0.5], 3, 3.4, M.robe);
dread_cvTube(cv, ax, fy, psi, mid, Wr, 2.8, 2.3, M.linen);
return P(Wr);
};
const wR = arm(pose.armR), wL = arm(pose.armL);
const [hy, hb, hr, hdy, hdz] = pose.head, nk = P([0, NK + hdy, sp(NK) + 4 + hdz]);
dread_cvHead(cv, nk[0], nk[1], nk[2], hy * dread_D2R, hb * dread_D2R, hr * dread_D2R);
let Gs, lv, fx = null, fyy = null, pan = null;
if (pose.pan) { pan = P([pose.pan[0], pose.pan[1] + d, pose.pan[2]]); pan[0] = Math.round(pan[0]); pan[1] = Math.round(pan[1]); }
if (light.room) { Gs = light.G; lv = light.lv; }
else {
fx = pan[0] + 0.5; fyy = pan[1] - 17;
Gs = { LX: fx, LZ: pan[2] + 2 };
lv = dread_memo(`elv|${fyy}|${light.I}`, () => { const n = dread_LV.length; dread_LV[n] = { I: light.I, k: 30, fy: fyy }; return n; });
}
const L = dread_cvShade(cv, Gs, lv, fx, pan ? pan[1] : null, light.room ? 0 : 0.04, light.room ? 2 : 1.1);
if (pose.eye && (light.room || light.I >= 0.75)) dread_figEyes(L, cv, pose.eye);
if (pan && !light.room) {
const C = dread_carried(), k = 0.75 * (1 - light.I);
dread_paint(L, k > 0 ? { ...C, col: C.col.map(c => dread_mix(c, dread_C.ink, k)) } : C, pan[0] - C.ox, pan[1] - C.oy);
}
let topH = null;
for (const [kind, w] of [[pose.handR, wR], [pose.handL, wL]]) {
const Hd = Layer(cw, ch), k = Array.isArray(kind) ? kind[0] : kind;
dread_figHand(Hd, Gs, lv, kind, w, pan, psi);
if (k === 'trail' || k === 'hang') for (let i = 0; i < Hd.d.length; i++) { if (Hd.d[i] && cv.z[i] > w[2]) Hd.d[i] = null; }
if (k === 'rim') { dread_outline(Hd, 0.8, dread_C.ink); topH = dread_sparse(Hd); continue; }
dread_put(L, Hd);
}
dread_rimG(L, 10, fy, light.room ? 0.25 : 0.34);
dread_outline(L, 0.8, dread_C.ink);
return { L, top: topH, pan, flame: pan ? [pan[0] + 0.5, pan[1] - 17] : null };
}
function dread_figEyes(L, cv, eye) {
for (const side of [-1, 1]) {
let best = -1, bs = -1e9;
for (let i = 0; i < cv.m.length; i++) {
if (cv.m[i] !== dread_M.void || Math.sign(cv.a[i]) !== side) continue;
const x = i % cv.w, y = (i / cv.w) | 0;
const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => cv.m[(y + b) * cv.w + x + a] === dread_M.void).length;
const sc = n - Math.abs(cv.a[i] - (side < 0 ? -2.4 : 3.2)) - Math.abs(cv.b[i] - (side < 0 ? -0.2 : 0.8)) * 0.7;
if (sc > bs) { bs = sc; best = i; }
}
if (best >= 0) L.d[best] = eye === 1 ? dread_C.shine1 : dread_C.shine;
}
}
function dread_figHand(L, Gs, lv, kind, w, pan, psi) {
const k = Array.isArray(kind) ? kind[0] : kind, q = Array.isArray(kind) ? kind[1] : 0, [x, y] = w;
const dim = (fn, f = 0.3) => { const T = Layer(L.w, L.h); fn(T); for (let i = 0; i < T.d.length; i++) if (T.d[i]) T.d[i] = dread_mix(T.d[i], dread_C.ink, f); dread_put(L, T); };
if (k === 'pan' && pan) {
const [px, py] = pan;
dread_hand(L, Gs, lv, [[px - 3, py + 2], [px + 3, py + 2], [px + 4, py + 4], [px, py + 5], [px - 3, py + 4]], [
[[px + 3, py + 3], [px + 7, py + 2], [px + 8, py], [px + 6, py - 2], [px + 4, py - 2]],
[[px + 2, py + 4], [px + 7, py + 4], [px + 9, py + 2], [px + 9, py - 1], [px + 8, py - 3]],
[[px - 3, py + 3], [px - 7, py + 2], [px - 8, py], [px - 7, py - 2]],
]);
} else if (k === 'trail') dim((T) => {
const dr = [0, 1, 0, -1][q];
dread_hand(T, Gs, lv, [[x + 1, y - 2], [x + 2, y + 1], [x - 1, y + 3], [x - 4, y + 2], [x - 4, y - 1]], [
[[x - 4, y - 1], [x - 9, y - 2], [x - 14, y - 1 + dr], [x - 18, y + dr]],
[[x - 4, y + 1], [x - 10, y + 1], [x - 15, y + 3], [x - 19, y + 4 - dr]],
[[x - 3, y + 2], [x - 8, y + 4], [x - 12, y + 6 + dr], [x - 15, y + 8 + dr]],
[[x - 1, y + 3], [x - 3, y + 6], [x - 5, y + 8]],
]);
if (q & 1) for (const [gx, gy] of [[x - 19, y + 6], [x - 16, y + 10 + dr], [x - 20, y + 8]]) T.p(gx, gy, dread_R.stone[9]);
});
else if (k === 'rise') dim((T) => {
dread_hand(T, Gs, lv, [[x - 2, y], [x + 2, y], [x + 2, y - 3], [x - 2, y - 3]], [
[[x - 1, y - 2], [x - 2, y - 7], [x - 1, y - 11]], [[x + 1, y - 3], [x + 2, y - 8], [x + 3, y - 11]], [[x + 2, y - 1], [x + 5, y - 4], [x + 6, y - 7]],
]);
});
else if (k === 'hang') dim((T) => {
dread_hand(T, Gs, lv, [[x - 2, y], [x + 2, y], [x + 2, y + 3], [x - 2, y + 3]], [
[[x - 1, y + 2], [x - 2, y + 7], [x - 2, y + 11], [x - 1, y + 13]],
[[x + 1, y + 3], [x + 2, y + 8], [x + 2, y + 12], [x + 3, y + 13]],
]);
});
else if (k === 'rim' && pan) {
const [px, py] = pan;
dread_hand(L, Gs, lv, [[px - 9, py - 3], [px - 5, py - 4], [px - 4, py - 1], [px - 8, py]], [
[[px - 5, py - 2], [px - 2, py - 3], [px + 1, py - 2], [px + 2, py]],
[[px - 5, py - 1], [px - 2, py], [px, py + 1]],
[[px - 8, py - 1], [px - 9, py + 1], [px - 8, py + 2]],
]);
} else if (k === 'reach') {
dread_hand(L, Gs, lv, [[x - 2, y - 1], [x + 2, y - 1], [x + 3, y + 2], [x - 2, y + 2]], [
[[x - 1, y + 1], [x - 1, y + 5], [x, y + 9]], [[x + 1, y + 2], [x + 2, y + 6], [x + 3, y + 9]], [[x + 3, y + 1], [x + 5, y + 4], [x + 6, y + 7]],
]);
} else if (k === 'strike') {
dread_hand(L, Gs, lv, [[x - 3, y - 1], [x + 2, y - 2], [x + 3, y + 2], [x - 2, y + 3]], [
[[x - 3, y + 1], [x - 4, y + 3], [x - 2, y + 4]], [[x + 2, y + 1], [x + 3, y + 3], [x + 1, y + 4]],
]);
for (let i = -4; i <= 4; i++) L.p(x + i, y + 4 + (i > 2 ? 1 : 0), i === -4 || i === 4 ? dread_R.iron[3] : dread_R.iron[7]);
}
}
const dread_EN = { raise: 200, spark: 300, caught: 520, walk: 900, step: 600, look: 2100, back: 3300, stop: 3900, lower: 4000, set: 4140, turn: 4340, front: 4560, lift: 4640 };
const dread_ECW = 150, dread_EAX = 75, dread_EFY = 109, dread_ESTR = 28;
function dread_eFig(name, I) {
return dread_memo(`efig|${name}|${I}`, () => {
const pose = name[0] === 'w' ? dread_poseWalk(+name.slice(1)) : dread_POSES[name];
const f = dread_figure(pose, dread_ECW, 120, dread_EAX, dread_EFY, { I });
const sp = dread_sparse(f.L), sil = new Uint8Array(dread_ECW * 120);
let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
for (let k = 0; k < sp.idx.length; k++) { sil[sp.idx[k]] = 1; const x = sp.xs[k], y = sp.ys[k]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
return { sp, sil, bb: [x0, y0, x1, y1], flame: f.flame, pan: f.pan };
});
}
function dread_eFigR(W, H, G, name) {
return dread_memo(`efigR|${W}|${H}|${name}`, () => {
const X = G.cx + (name === 'place' ? 18 : -2), f = dread_figure(dread_POSES[name], W, H, X, dread_EFY, { room: true, G, lv: 2 });
return { sp: dread_sparse(f.L), top: f.top };
});
}
function dread_eHead(W, H, G, nod, eye) {
return dread_memo(`ehead|${W}|${H}|${nod}|${eye}`, () => {
const cv = dread_cv(W, H);
dread_cvHead(cv, G.cx + 0.5, G.PY, 0, 0, nod * dread_D2R, 0);
const L = dread_cvShade(cv, G, 2, null, null, 0);
if (eye) dread_figEyes(L, cv, eye);
dread_rimG(L, 18, 58, 0.3);
dread_outline(L, 0.8, dread_C.ink);
return dread_sparse(L);
});
}
function dread_eProj(W, H, G, sil, sw, ox, bb, Cx, Cy, s, fn) {
const F = Math.floor, s2 = s * 1.05, sh = sil.length / sw;
const bx0 = Math.max(0, F(Cx + (bb[0] + ox - Cx) * s2) - 1), bx1 = Math.min(W - 1, Math.ceil(Cx + (bb[2] + 1 + ox - Cx) * s2) + 1);
const by0 = Math.max(0, F(Cy + (bb[1] - Cy) * s2) - 1), by1 = Math.min(G.floorY - 1, Math.ceil(Cy + (bb[3] + 1 - Cy) * s2) + 1);
for (let y = by0; y <= by1; y++) {
const m1 = F(Cy + (y + 0.5 - Cy) / s), m2 = F(Cy + (y + 0.5 - Cy) / s2), r1 = m1 >= 0 && m1 < sh ? m1 * sw : -1, r2 = m2 >= 0 && m2 < sh ? m2 * sw : -1;
for (let x = bx0; x <= bx1; x++) {
const a = F(Cx + (x + 0.5 - Cx) / s) - ox, b = F(Cx + (x + 0.5 - Cx) / s2) - ox;
if (r1 >= 0 && a >= 0 && a < sw && sil[r1 + a]) fn(y * W + x, 1);
else if (r2 >= 0 && b >= 0 && b < sw && sil[r2 + b] && dread_bay(x, y) < 0.5) fn(y * W + x, 2);
}
}
}
function dread_eWarm(W, H, G) {
dread_eRamp(W, H, G); dread_eTRamp(W, H, G);
dread_memo(`bg|${W}|${H}|D`, () => dread_bg(W, H, G, -1)); dread_memo(`esil|${W}|${H}`, () => new Uint8Array(W * H)); dread_memo(`esh|${W}|${H}`, () => new Uint8Array(W * H));
dread_part('head', W, H, G, 1, 0); dread_part('head', W, H, G, 1, 12);
for (const [n, I] of [['stand', 0], ['strike', 0], ['strike', 0.35], ['strike', 0.5], ['caught', 0.75], ['caught', 1], ['stop', 1], ['lower', 1], ['look1', 1], ['look2', 1], ['look3', 1], ['look4', 1], ['look5', 1]]) dread_eFig(n, I);
for (let k = 0; k < 8; k++) dread_eFig('w' + k, 1);
dread_eFigR(W, H, G, 'place'); dread_eFigR(W, H, G, 'turn');
for (const [n, e] of [[24, 0], [16, 0], [9, 1], [4, 2]]) dread_eHead(W, H, G, n, e);
for (const lv of [0, 1, 2]) { dread_memo(`bg|${W}|${H}|${lv}`, () => dread_bg(W, H, G, lv)); dread_memo(`tomb|${W}|${H}|${lv}`, () => dread_sparse(dread_tomb(W, H, G, lv))); dread_memo(`cage|${W}|${H}|${lv}`, () => dread_sparse(dread_cage(W, H, G, lv))); for (const [k, s] of [['body', 0], ['head', 2], ['coin', 0], ['drum', 0], ['drum', 1], ['drum', 2], ['drum', 3], ['drum', 4]]) dread_part(k, W, H, G, lv, s); }
}
function dread_eWarmIdle(W, H, G) {
for (const fr of [0, 1, 2, 3]) for (const tilt of [0, 3]) for (const b of [0, 1]) {
const P = { tilt, by: 0, hx: 0, hy: 0, coin: 0, cdx: 0, cdy: 0, dPre: 0, ddy: 0, fr }, sk = dread_silKey(P, b, false), key = `sh|${W}|${H}|${sk}|${fr}`;
if (!dread_cache.has(key)) { dread_memo(key, () => dread_shadow(W, H, G, P, b, false, sk)); return; }
}
for (const lv of [2, 1, 0]) for (const hs of [0, 12, 14, 2]) if (!dread_cache.has(`head|${W}|${H}|${lv}|${hs}`)) { dread_part('head', W, H, G, lv, hs); return; }
}
function dread_enter(W, H, t, a) {
const G = dread_geom(W, H), T = dread_time(t), E = dread_EN, cx = G.cx;
if (a === 0) dread_eWarm(W, H, G);
if (a >= E.set) return dread_enterRoom(W, H, t, a, G, T);
const out = Layer(W, H), S = dread_ESTR, Xe = cx + 18, Xs = Xe - 3 * S, flick = dread_LV[T.lv].I, m0 = dread_miss.n;
const glide = (u) => u - 0.7 * Math.sin(6.283185307 * u) / 6.283185307; // slow away, slow to a stop
let name = null, X = Xs, I = 0, fr = 0, smoke = -1, spark = -1, lit = false;
if (a < E.spark) { name = a < E.raise ? 'stand' : 'strike'; I = 0; }
else if (a < E.caught) { const k = a - E.spark; name = 'strike'; if (k % 75 < 35) { I = 0.35; spark = Math.floor(k / 75); } }
else if (a < E.walk) {
const k = a - E.caught; lit = true;
name = k < 150 ? 'strike' : 'caught'; I = k < 150 ? 0.5 : k < 300 ? 0.75 : 1;
fr = k < 150 ? 4 + (T.fk & 1) : k < 300 ? 3 : T.fr === 3 ? 3 : 0; smoke = k < 380 ? k / 460 : -1;
} else {
I = 1; lit = true; fr = T.fk & 1 ? 1 : T.fr === 3 ? 3 : 1;
const stepName = (k, i) => 'w' + ((i & 1) * 4 + Math.floor((k % E.step) / (E.step / 4)));
if (a < E.look) { const k = a - E.walk; name = stepName(k, Math.floor(k / E.step)); X = Xs + 2 * S * glide(k / (2 * E.step)); }
else if (a < E.back) {
const k = a - E.look; X = Xs + 2 * S;
name = k < 80 ? 'stop' : k < 160 ? 'look1' : k < 240 ? 'look2' : k < 320 ? 'look3' : k < 650 ? 'look4' : k < 900 ? 'look5' : k < 980 ? 'look3' : k < 1060 ? 'look2' : k < 1140 ? 'look1' : 'stop';
fr = T.fr % 3;
} else if (a < E.stop) { const k = a - E.back; name = stepName(k, 2); X = Xs + 2 * S + S * glide(k / E.step); }
else { name = a < E.lower ? 'stop' : 'lower'; X = Xe; fr = a < E.lower ? T.fr % 3 : 2; }
}
const F = name ? dread_eFig(name, I) : null, ox = Math.round(X) - dread_EAX;
let lx = 0, ly = 0, li = 0, sh = null;
if (F) {
lx = F.flame[0] + ox; ly = F.flame[1]; li = lit ? I * flick : (spark >= 0 ? 0.35 : 0);
if (li > 0.2) {
sh = dread_memo(`esh|${W}|${H}`, () => new Uint8Array(W * H)); sh.fill(0);
dread_eProj(W, H, G, F.sil, dread_ECW, ox, F.bb, lx, ly, 2.4 + 0.12 * Math.sin(a / 230), (i, v) => { sh[i] = v; });
}
}
dread_eLight(out, W, H, G, lx, ly, li, sh);
dread_ripple(out, G, T);
dread_embers(out, G, t);
if (!F || Math.abs(X - G.cageX) > 14) dread_cageEyes(out, G, T, F ? Math.max(-1, Math.min(1, Math.round((X - G.cageX) / 30))) : 0, 0);
dread_drip(out, G, T, 0);
if (F) dread_paint(out, F.sp, ox, 0);
if (F && lit) dread_flame(out, G, { fr, lv: I < 1 ? 0 : T.lv, smoke }, t, F.pan[0] + ox - G.LX, F.pan[1] - 14 - 79, I < 1 ? 0.7 : 1);
dread_eTombPaint(out, W, H, G, lx, ly, li);
dread_drip(out, G, T, 1);
if (spark >= 0 && F) {
const sx = F.pan[0] + ox, sy = F.pan[1] - 16;
for (let k = 0; k < 6; k++) { const h = dread_hash(spark, k, 61), x = Math.round(sx + (h - 0.4) * 9), y = Math.round(sy + dread_hash(spark, k, 62) * 7 - 2); out.p(x, y, k < 2 ? dread_C.fl0 : dread_C.fl2); }
}
if (a >= E.walk && dread_miss.n === m0) dread_eWarmIdle(W, H, G);
return out;
}
function dread_enterRoom(W, H, t, a, G, T) {
const E = dread_EN;
if (a >= E.front) {
const k = a - E.front, la = a - E.lift;
if (la >= 300 && k >= 180) return scene_dread(W, H, t, {});
return scene_dread(W, H, t, {}, {
head: la < 0 ? dread_eHead(W, H, G, 24, 0) : la < 120 ? dread_eHead(W, H, G, 16, 0) : la < 220 ? dread_eHead(W, H, G, 9, 1) : la < 300 ? dread_eHead(W, H, G, 4, 2) : null,
cdy: k < 100 ? 3 : k < 180 ? 1 : 0,
drum: k < 50 ? [0, -3] : k < 90 ? [4, 0] : k < 120 ? [3, 0] : k < 150 ? [2, 0] : k < 180 ? [1, 0] : [0, 0],
});
}
let lv = T.lv, hk = 1, fr = T.fr;
if (a < E.set + 90) { lv = 2; hk = 1.7; fr = 3; } else if (a < E.set + 170) { lv = 2; hk = 1.3; }
const bg = dread_memo(`bg|${W}|${H}|${lv}`, () => dread_bg(W, H, G, lv)), bgD = dread_memo(`bg|${W}|${H}|D`, () => dread_bg(W, H, G, -1));
const out = Layer(W, H), d = out.d, bd = bg.d, dd = bgD.d, n = d.length;
for (let i = 0; i < n; i++) d[i] = bd[i];
const parts = []; let top = null;
if (a < E.turn) { const f = dread_eFigR(W, H, G, 'place'); parts.push([f.sp, 0]); top = f.top; }
else parts.push([dread_eFigR(W, H, G, 'turn').sp, 0]);
const sil = dread_memo(`esil|${W}|${H}`, () => new Uint8Array(W * H)); sil.fill(0);
let x0 = W, x1 = 0, y0 = H, y1 = 0;
const mark = (p, dy) => { for (let k = 0; k < p.idx.length; k++) { const x = p.xs[k], y = p.ys[k] + dy; if (y < 0 || y >= H) continue; sil[y * W + x] = 1; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } };
for (const [p, dy] of parts) mark(p, dy);
const [sfx, sfy, ss] = dread_SHF[fr];
dread_eProj(W, H, G, sil, W, 0, [x0, y0, x1, y1], G.LX + 0.5 + sfx, sfy, ss, (i, v) => { if (dd[i]) d[i] = v === 1 ? dd[i] : dread_mix(bd[i], dd[i], 0.55); });
dread_ripple(out, G, T);
dread_embers(out, G, t);
dread_paint(out, dread_memo(`cage|${W}|${H}|${lv}`, () => dread_sparse(dread_cage(W, H, G, lv))));
dread_cageEyes(out, G, T);
dread_drip(out, G, T, 0);
for (const [p, dy] of parts) dread_paint(out, p, 0, dy);
dread_paint(out, dread_memo(`tomb|${W}|${H}|${lv}`, () => dread_sparse(dread_tomb(W, H, G, lv))));
if (top) dread_paint(out, top);
dread_drip(out, G, T, 1);
dread_flame(out, G, { fr, lv, smoke: -1 }, t, 0, 0, hk);
return out;
}
const home_dread_cl = (v, a, b) => v < a ? a : v > b ? b : v;
const home_dread_RP = [dread_R.stone, dread_R.tomb, dread_R.bone, dread_R.iron, dread_R.rust, dread_R.wax, dread_R.bile, dread_R.water,
dread_R.cold, dread_R.moss, dread_R.robe, dread_R.skin, dread_R.linen, dread_R.murk, dread_R.wood, dread_R.hood];
const home_dread_I = { stone: 0, tomb: 1, bone: 2, iron: 3, rust: 4, wax: 5, bile: 6, water: 7, cold: 8, moss: 9, robe: 10, skin: 11, linen: 12, murk: 13, wood: 14, hood: 15 };
function home_dread_buf(W, H, lights) {
const N = W * H, S = { W, H, N, mat: new Uint8Array(N), amb: new Float32Array(N), wv: new Float32Array(N), wv2: new Float32Array(N), gv: new Float32Array(N), dz: new Float32Array(N), fx: new Array(N).fill(null), mark: new Uint16Array(N), stamp: 1 };
const K = lights.K, G = lights.G, sqrt = Math.sqrt, exp = Math.exp, max = Math.max;
const nK = K.length, KX = K.map(k => k.x), KY = K.map(k => k.y), KZ = K.map(k => k.z), KI = K.map(k => k.i), KR = K.map(k => k.r), KG = K.map(k => k.g ? 1 : 0);
const nG = G.length, GX = G.map(q => q.x), GY = G.map(q => q.y), GI = G.map(q => q.i), GR = G.map(q => q.r);
S.warm = (x, y, z, nx, ny, nz, km = 1) => {
let s = 0, s2 = 0;
for (let j = 0; j < nK; j++) {
const lx = KX[j] - x - 0.5, ly = KY[j] - y - 0.5, q = lx * lx + ly * ly, rr = KR[j] * km, cut = rr * rr * 20;
if (q > cut) continue; // past 4.5 reaches (eased out toward there, below)
const lz = KZ[j] - z, d3 = sqrt(q + lz * lz) || 1, w = 0.18 + 0.82 * (nx * lx + ny * ly + nz * lz) / d3;
if (w > 0) { const a = KI[j] / (1 + q / (rr * rr)) * w * (1 - q / cut); if (KG[j]) s2 += a; else s += a; }
}
S.w2 = s2;
return s;
};
S.green = (x, y, nx, ny, nz, km = 1) => {
let s = 0;
for (let j = 0; j < nG; j++) {
const dx = x + 0.5 - GX[j], dy = (y + 0.5 - GY[j]) * 1.25, q = dx * dx + dy * dy, rr = GR[j] * km;
if (q > rr * rr * 20) continue; // past 4.5 reaches: under 1/90 of it
const d = sqrt(q) || 1, dot = (-dx * nx - dy * ny) / d * 0.85 + nz * 0.4;
s += GI[j] * exp(-d / rr) * max(0.12, 0.25 + 0.75 * dot);
}
return s;
};
S.put = (x, y, m, alb, nx, ny, nz, z, gg = 1, wg = 1, dz = 0, am = 0.05, km = 1) => {
if (x < 0 || y < 0 || x >= W || y >= H) return;
const i = y * W + x;
S.mat[i] = m; S.fx[i] = null; S.mark[i] = S.stamp; S.dz[i] = dz;
S.amb[i] = am * alb;
if (wg && nK) { S.wv[i] = alb * wg * S.warm(x, y, z, nx, ny, nz, km); S.wv2[i] = alb * wg * S.w2; } else { S.wv[i] = 0; S.wv2[i] = 0; }
S.gv[i] = gg && nG ? alb * gg * S.green(x, y, nx, ny, nz, km) : 0;
};
S.emit = (x, y, m, v, gpart = 1, dz = 0.5) => {
if (x < 0 || y < 0 || x >= W || y >= H) return;
const i = y * W + x;
S.mat[i] = m; S.fx[i] = null; S.mark[i] = S.stamp; S.dz[i] = dz;
S.amb[i] = v * (1 - gpart); S.wv[i] = 0; S.wv2[i] = 0; S.gv[i] = v * gpart;
};
S.emitW = (x, y, m, v, dz = 0.3) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; S.mat[i] = m; S.fx[i] = null; S.mark[i] = S.stamp; S.dz[i] = dz; S.amb[i] = 0; S.wv[i] = v; S.wv2[i] = 0; S.gv[i] = 0; };
S.fix = (x, y, c) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; S.fx[i] = c; S.mark[i] = S.stamp; };
S.dim = (x, y, k, kg = k) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; S.amb[i] *= k; S.wv[i] *= k; S.wv2[i] *= k; S.gv[i] *= kg; };
S.begin = () => { S.stamp = (S.stamp + 1) & 0xffff || 1; S.bx = [W, H, -1, -1]; return S.stamp; };
S.track = (x, y) => { const b = S.bx; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; };
S.outline = (k = 0.3, only = null) => {
const st = S.stamp, b = S.bx, add = [];
for (let y = Math.max(0, b[1] - 1); y <= Math.min(H - 1, b[3] + 1); y++) for (let x = Math.max(0, b[0] - 1); x <= Math.min(W - 1, b[2] + 1); x++) {
const i = y * W + x; if (S.mark[i] === st) continue;
const ok = (j) => S.mark[j] === st && !S.fx[j];
const n = y > 0 && ok(i - W) ? i - W : x > 0 && ok(i - 1) ? i - 1 : x < W - 1 && ok(i + 1) ? i + 1 : y < H - 1 && ok(i + W) ? i + W : -1;
if (n < 0 || (only && !only(x, y))) continue;
add.push(i, n);
}
for (let a = 0; a < add.length; a += 2) {
const i = add[a], n = add[a + 1];
S.mat[i] = S.mat[n]; S.fx[i] = null; S.amb[i] = S.amb[n] * k; S.wv[i] = S.wv[n] * k; S.wv2[i] = S.wv2[n] * k; S.gv[i] = S.gv[n] * k; S.dz[i] = 0;
}
};
return S;
}
const home_dread_wg = ((round, min, R, B4, mixf) => {
const memo = new Array(2 * 16 * 4 * 10).fill(null), BAY = Float32Array.from({ length: 16 }, (_, k) => (B4[k] + 0.5) / 16 - 0.5);
return function (rk, vw, vg, x, y) {
const ramp = rk ? R.tomb : R.stone, v = vw + vg, n = ramp.length - 1, b = BAY[((y & 3) << 2) | (x & 3)];
let ci = round(v * n + b * 0.5); ci = ci < 0 ? 0 : ci > n ? n : ci;
if (vg < 0.012) return ramp[ci];
let sg = round(min(1, vg / v) * 3 + b * 0.9); sg = sg < 0 ? 0 : sg > 3 ? 3 : sg;
if (!sg) return ramp[ci];
let ig = round(v * 1.5 * 9 + b * 0.5); ig = ig < 0 ? 0 : ig > 9 ? 9 : ig;
const key = ((rk * 16 + ci) * 4 + sg) * 10 + ig;
return memo[key] || (memo[key] = mixf(ramp[ci], R.moss[ig], sg / 3 * 0.8));
};
})(Math.round, Math.min, dread_R, dread_B4, mix);
const home_dread_col = ((wg, q, mixf, RP, moss, min, round) => function (S, i, kw, kg, kt = 1) {
const f = S.fx[i]; if (f) return f;
const W = S.W, x = i % W, y = (i - x) / W, m = S.mat[i];
const vw = S.amb[i] + S.wv[i] * kw + S.wv2[i] * kt, vg = S.gv[i] * kg;
if (m < 2) return wg(m, vw, vg, x, y);
const v = vw + vg;
let c = q(RP[m], v, x, y, S.dz[i]);
if (m !== 6 && vg > 0.025 && vg > vw * 1.2) c = mixf(c, moss[min(9, round(v * 14))], 0.45);
return c;
})(home_dread_wg, dread_q, dread_mix, home_dread_RP, dread_R.moss, Math.min, Math.round);
function home_dread_bake(S) {
const L = Layer(S.W, S.H);
const col = home_dread_col, d = L.d;
for (let i = 0; i < S.N; i++) d[i] = col(S, i, 1, 1);
return L;
}
function home_dread_vary(S, base, kw, kg, which, kt = 1) {
const idx = [], col = [], src = which === 'w' ? S.wv : which === 't' ? S.wv2 : S.gv, colour = home_dread_col, fx = S.fx, bd = base.d;
for (let i = 0; i < S.N; i++) {
if (src[i] < 0.05 || fx[i]) continue; // (fainter than this, a flicker would only sparkle odd cells far off)
const c = colour(S, i, kw, kg, kt);
if (c !== bd[i]) { idx.push(i); col.push(c); }
}
return { idx: Int32Array.from(idx), col };
}
function home_dread_stamp(out, V) { const d = out.d, { idx, col } = V; for (let k = 0; k < idx.length; k++) d[idx[k]] = col[k]; }
function home_dread_courses(W, y0, seed, HS = [12, 14, 11, 13, 12, 15, 11, 13, 14, 12], wmin = 17, wvar = 20) {
const rows = [], rowOf = new Int16Array(y0 + 2);
let y = y0, r = 0;
while (y > -16) {
const h = HS[(r + seed) % HS.length], R = { y0: y - h, y1: y, r, x0s: new Int16Array(W), x1s: new Int16Array(W), id: new Int32Array(W), h1: new Float32Array(W), h5: new Float32Array(W), h9: new Float32Array(W) };
let x = -Math.floor(dread_hash(r, 7, seed) * 30), k = 0;
while (x < W) {
const w = wmin + Math.floor(dread_hash(r, k, 11 + seed) * wvar);
const id = (seed * 97 + r) * 1000 + k, h1 = dread_hash(id, 1, 2), h5 = dread_hash(id, 5, 2), h9 = dread_hash(id, 9, 4);
for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { R.x0s[i] = x; R.x1s[i] = x + w - 1; R.id[i] = id; R.h1[i] = h1; R.h5[i] = h5; R.h9[i] = h9; }
x += w; k++;
}
rows.push(R);
for (let yy = Math.max(0, R.y0); yy < Math.min(y0 + 2, R.y1); yy++) rowOf[yy] = rows.length - 1;
y -= h; r++;
}
const top = y0 + 1;
return { rows, rowOf, at: (x, y) => rows[rowOf[y < 0 ? 0 : y > top ? top : y]] };
}
const home_dread_block = ((M, hash) => function (C, x, y, out) {
const R = C.at(x, y);
const bx0 = R.x0s[x], bx1 = R.x1s[x], hb = R.h1[x];
let nx = (hb - 0.5) * 0.36, ny = (R.h5[x] - 0.5) * 0.36, nz = 1, alb = 0.78 + 0.4 * R.h9[x], dz = 0;
const cl = x - bx0, cr = bx1 - x, ct = y - R.y0, cb = R.y1 - 1 - y;
const chip = (cl + ct < 2 + M.floor(hb * 3)) || (cr + cb < M.floor(hb * 7) % 3) || (cr + ct < 1 + M.floor(hb * 5) % 2);
if (cl === 0 || ct === 0 || chip) { alb = 0.3; dz = -3; nx = ny = 0; }
else if (cl === 1) { nx = -0.65; nz = 0.75; } else if (cr === 0) { nx = 0.65; nz = 0.75; }
else if (ct === 1) { ny = -0.65; nz = 0.75; } else if (cb === 0) { ny = 0.65; nz = 0.75; }
const p = hash(x, y, 77);
if (p < 0.07) alb *= 0.62; else if (p > 0.975) alb *= 1.18;
out.nx = nx; out.ny = ny; out.nz = nz; out.alb = alb; out.dz = dz;
return out;
})(Math, dread_hash);
const home_dread_SK = [
['.aaaa.', 'abbbba', 'bdbbdb', 'bddbdd', '.bbcb.', '..ee..'],
['..aaaa..', '.abbbba.', 'abbccbba', 'abddbcda', 'abddbdda', '.abbcba.', '..aeea..', '..e..e..'],
['.aaa..', 'abbbaa', 'bbdbda', '.bbcb.', '..aa..'],
['.aa..', 'abba.', 'bdbba', 'bbdba', '.abb.'],
];
function home_dread_mgeo(W, H) {
const M = Math, rd = M.round, cl = home_dread_cl;
const F = H - cl(rd(H * 0.2), 16, 54);
const pw = cl(rd(W * 0.05), 7, 24), mp = cl(rd(W * 0.035), 7, 16), bw = cl(rd(W * 0.15), 42, 72), ed = M.max(2, rd(mp * 0.2));
const AY = F - cl(rd(F * 0.45), 34, 104);
const T = cl(rd(bw * 0.09), 5, 8), J = cl(rd(bw * 0.08), 4, 7);
const mk = (kind, x0, x1, ry, j = J) => { const RX = (x1 - x0) / 2; return { kind, x0, x1, bc: (x0 + x1) / 2, RX, AY, RY: ry || RX, T, J: j }; };
const bays = [mk('gate', pw + ed, pw + ed + bw), mk('oss', W - pw - ed - bw, W - pw - ed)];
const c0 = bays[0].x1 + mp, c1 = bays[1].x0 - mp;
if (c1 - c0 >= 40) { const RX = (c1 - c0) / 2; bays.push(mk('deep', c0, c1, M.max(14, M.min(RX * 0.75, AY - rd(H * 0.16))), cl(rd(RX * 0.08), 5, 9))); }
const nS = rd(H * 0.28), nRX = W / 2 - pw, nRY = nS + cl(rd(H * 0.04), 4, 12);
const gb = bays[0], RR = bw >= 56 ? 16 : 13, gc = M.floor(gb.bc);
const nst = cl(rd((F - AY - 2 * RR - 10) / 6), 2, 6), land = F + 3 - 5 * nst, gAY = land - (RR === 16 ? 26 : 22);
const room = (gc - RR - 4) - (pw + 2);
const cage = room >= 19 ? [M.round(pw + 2 + room / 2), gAY - RR + 12] : [gc - M.round(RR * 0.55), gAY - RR - 11];
const sl = cl(rd(bw * 0.75), 34, 60), sh = cl(rd(F * 0.1), 14, 22), sby = F + cl(rd((H - F) * 0.18), 4, 10);
const sx1 = W - pw + 4, sx0 = sx1 - sl, lidY = sby - sh - 6;
const nyb = lidY - cl(rd(F * 0.15), 16, 34);
return { W, H, F, pw, mp, bw, AY, T, J, bays, nS, nRX, nRY, RR, gc, nst, land, gAY, cage, sl, sh, sby, sx0, sx1, lidY, nyb,
pud: [gc + 2, M.min(H - 4, F + 6 + cl(rd((H - F) * 0.3), 3, 14))] };
}
function home_dread_vs(u, v, rx, ry, s) { const a = u / (rx * (1 - 0.12 * s)), b = v / (ry * (1 - 0.45 * s)); return a * a + b * b; }
function home_dread_pr(u, v) { return Math.sqrt(u * u + v * v); }
function home_dread_bars(RR) { const b = []; for (let o = -RR + 3; o <= RR - 4; o += 5) b.push(o); return b; }
function home_dread_menu(W, H) {
const vs = home_dread_vs, prl = home_dread_pr, block = home_dread_block;
const g = home_dread_mgeo(W, H), I = home_dread_I, M = Math, hash = dread_hash, rd = M.round, sqrt = M.sqrt, abs = M.abs;
const { F, pw, AY, bays, nS, nRX, nRY, RR, gc, gAY } = g, ob = bays[1];
const lights = {
K: [{ x: g.sx0 + 4, y: g.lidY - 14, z: -6, i: 1.1, r: 38 }, { x: M.floor(ob.bc) + 0.5, y: g.nyb - 12, z: -42, i: 0.45, r: 18 }],
G: [{ x: gc + 1.5, y: gAY + 9, i: 1, r: 36 }],
};
for (const T of home_dread_torches(g)) lights.K.push({ x: T.fx + 0.5, y: T.fy - 3, z: 4, i: 0.8, r: 30, g: 1 });
const S = home_dread_buf(W, H, lights);
const o = {};
const wallC = home_dread_courses(W, F, 0), backC = home_dread_courses(W, F, 3);
const streaks = [gc + RR + 6, gc - RR - 7, ob.bc - 12, ob.bc + 19, W * 0.42, W * 0.6].map(v => rd(v));
const bayAt = (B, x, y) => {
if (x < B.x0 - B.T - 2 || x > B.x1 + B.T + 2 || y < B.AY - B.RY - B.T - 1) return null;
const u = x + 0.5 - B.bc, v = y + 0.5 - B.AY, au = abs(u), { RX, RY, T, J } = B;
const inFront = au <= RX && (v >= 0 || (u / RX) ** 2 + (v / RY) ** 2 <= 1);
if (!inFront) {
if (v < 0 && au <= RX + T && (u / (RX + T)) ** 2 + (v / (RY + T)) ** 2 <= 1) return 'ring';
if (v >= -3 && v < 0 && au > RX - 1 && au <= RX + T + 1) return 'cap';
return null;
}
const bx = RX - J, by = RY - J + 1;
if (au <= bx && (v >= 0 || (u / bx) ** 2 + (v / by) ** 2 <= 1)) return 'back';
return v >= -1 ? 'jamb' : 'soffit';
};
S.bayAt = bayAt;
const SW = []; // the damp streaks' middles and widths, per row
for (let y = 0; y < F; y++) SW.push(streaks.map(sx => [sx + M.sin(y * 0.13 + sx * 0.7) * 1.2, 1.2 + 0.8 * M.sin(y * 0.21 + sx)]));
const wetAt = (x, y) => { let wet = 0; const R = SW[y]; for (let k = 0; k < R.length; k++) { const e = abs(x + 0.5 - R[k][0]), w = R[k][1]; if (e < w) { const v = 1 - e / (w + 0.5); if (v > wet) wet = v; } } return wet; };
const wallPx = (x, y, C, z, gain) => {
block(C, x, y, o);
let alb = o.alb * gain;
const wet = wetAt(x, y); if (wet) alb *= 1 - 0.35 * wet;
const foot = y < F - 8 ? 1 : F - y - 3 - 4 * abs(M.sin(x * 0.37) * M.sin(x * 0.11 + 1));
S.put(x, y, I.stone, alb, o.nx, o.ny, o.nz, z + o.dz, 0.8, 1, 0, 0.045);
const i = y * W + x;
if (foot < 0) S.gv[i] += 0.025 + 0.02 * hash(x, y, 3); // slime along the foot
if (wet > 0.7 && hash(x, y >> 1, 8) > 0.55) { S.wv[i] *= 1.6; S.gv[i] *= 1.3; } // a damp streak's glossy edge
};
const D = bays[2];
const farPx = D ? home_dread_passage(S, g, D) : null;
const took = new Uint8Array(W * H);
const nearPass = () => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
if (x === pw && W - pw > pw) x = W - pw;
const side = x < pw ? -1 : 1;
const px = side < 0 ? x : W - 1 - x, inner = pw - 1 - px;
if (y >= nS + 4 && inner <= 1 && y < H - 6) { // its return, catching the room's light
S.put(x, y, I.stone, (inner === 0 ? 0.95 : 0.7) * ((H - 1 - y) % 17 === 0 ? 0.4 : 1), side < 0 ? 0.85 : -0.85, 0, 0.5, 4, 1, 1, 0, 0.04, 1.8);
continue;
}
if (y >= nS && y < nS + 4) { // the impost
const ny = y === nS ? -0.7 : y === nS + 3 ? 0.75 : 0;
S.put(x, y, I.stone, y === nS + 3 ? 0.9 : 0.6, side * -0.3, ny, 0.7, 10, 0.6, 1, 0, 0.04, 2.2);
continue;
}
const ch = 17, row = M.floor((H - 1 - y) / ch), jy = (H - 1 - y) % ch === 0;
const jx = pw > 10 && px === (row & 1 ? M.floor(pw * 0.35) : M.floor(pw * 0.7));
let alb = 0.6 + 0.35 * hash(row, side, 61);
if (jy || jx) alb = 0.22;
if (hash(x, y, 62) < 0.08) alb *= 0.6;
const pl = y >= H - 6;
S.put(x, y, I.stone, alb * (pl ? 1.2 : 1), side * -0.15, pl && y === H - 6 ? -0.7 : 0, 1, 12, 0.4, 1, 0, 0.055, 1.6);
continue;
} };
const topPass = () => { for (let y = 0; y < M.min(nS, F); y++) for (let x = pw; x < W - pw; x++) {
const u = x + 0.5 - W / 2;
took[y * W + x] = 1;
const a = u / nRX, b = (y + 0.5 - nS) / nRY, e = a * a + b * b;
if (e > 1) {
const pr = sqrt(u * u + (y + 0.5 - nS) ** 2), dpx = pr * (1 - 1 / sqrt(e));
if (dpx < 15) { // the great arch's ring of wedge stones, its arris catching the room's light
const an = M.atan2(b, a), sid = rd(an / 0.085), jt = abs(an / 0.085 - sid) * 0.085 * pr < 0.6;
let alb = (0.55 + 0.3 * hash(sid, 0, 63)) * (1.25 - dpx / 20), nyy = 0.3, nzz = 0.95;
if (dpx < 1.4) { alb = 1; nyy = 0.75; nzz = 0.6; }
else if (jt || dpx >= 14) alb = 0.2;
if (hash(x, y, 64) < 0.07) alb *= 0.6;
S.put(x, y, I.stone, alb, -u / pr * 0.4, nyy, nzz, 10, 0.8, 1, 0, 0.055, 2);
} else {
const ch = 15, row = M.floor(y / ch), jx = ((x + (row & 1) * 11) % 22) === 0;
let alb = 0.45 + 0.2 * hash(row, M.floor((x + (row & 1) * 11) / 22), 65);
if (y % ch === 0 || jx) alb = 0.18;
S.put(x, y, I.stone, alb, 0, 0.2, 1, 14, 0.4, 1, 0, 0.05, 1.4);
}
continue;
}
const v = y + 0.5 - nS;
if (vs(u, v, nRX, nRY, 1) > 1) {
const rxm = nRX * 0.94, q = M.max(0.02, 1 - (u / rxm) ** 2);
let s = M.min(1, M.max(0, (1 - abs(v) / (nRY * sqrt(q))) / 0.45));
const f0 = vs(u, v, nRX, nRY, s) - 1, f1 = vs(u, v, nRX, nRY, s + 0.01) - 1;
if (f1 !== f0) s = M.min(1, M.max(0, s - f0 * 0.01 / (f1 - f0)));
const Zd = 1 / (1 - 0.5 * s), th = M.atan2(v / (nRY * (1 - 0.45 * s)), u / (nRX * (1 - 0.12 * s)));
const zrow = M.floor((Zd - 1) / 0.16), ts = th / 0.075 + (zrow & 1) * 0.5, tid = M.floor(ts);
const jt = ((Zd - 1) % 0.16) / 0.16 < 0.12 * Zd || (ts - tid) * 0.075 * prl(u, v) < 0.55;
let alb = jt ? 0.3 : 0.7 + 0.25 * hash(tid, zrow, 67);
let nx = -M.cos(th) * 0.8, ny = -M.sin(th) * 0.8, nz = 0.3;
const rib = abs(Zd - 1.42) < 0.05; // a rib across the vault
if (rib) { alb = 0.95; nz = Zd < 1.42 ? -0.3 : 0.7; }
if (hash(x, y, 68) < 0.06) alb *= 0.7;
S.put(x, y, I.stone, alb * (1.05 - 0.25 * s), nx, ny, nz, 10 - (Zd - 1) * 40, 0.8, 1, 0, 0.05, 1.7);
continue;
}
const eL = (u / (nRX * 0.88)) ** 2 + (v / (nRY * 0.55)) ** 2;
if (eL > 0.9) { const top = eL > 0.95; S.put(x, y, I.stone, top ? 0.9 : 0.55, 0, top ? 0.7 : -0.2, 0.7, -26, 0.8, 1, 0, 0.05, 1.3); continue; }
took[y * W + x] = 0;
} };
const floorPass = () => { for (let y = F; y < H; y++) for (let x = pw; x < W - pw; x++) {
if (!S._rows) { const rr = [F]; let inc = 2; while (rr[rr.length - 1] < H + 40) { rr.push(rr[rr.length - 1] + inc); inc++; } S._rows = rr; }
const rows = S._rows; let r = 0; while (rows[r + 1] <= y) r++;
const ym = (rows[r] + rows[r + 1]) / 2, sp = 12 + (ym - F) * 1.1, off = hash(r, 3, 7) * sp, VY = F - 150, cx = W / 2;
const xp = cx + (x + 0.5 - cx) * (ym - VY) / (y + 0.5 - VY);
const jx = ((xp - cx - off) % sp + sp) % sp, sid = M.floor((xp - cx - off) / sp);
const joint = y === rows[r] || jx < 1;
let alb = joint ? 0.3 : 0.7 + 0.3 * hash(sid, r, 5);
if (!joint && hash(x, y, 51) < 0.08) alb *= 0.7;
const wn = M.sin(x * 0.09 + y * 0.31) + M.sin(x * 0.23 - y * 0.17 + 2) + M.sin(x * 0.041 + 1.3);
const wet = wn > 1.2; if (wet) alb *= 0.7;
S.put(x, y, I.stone, alb, 0, -0.85, 0.5, -30 + (y - F) * 2.2, 0.75, 1, 0, 0.045);
const i = y * W + x;
if (wet && !joint) { S.gv[i] *= 1.35; if (hash(x, y, 9) > 0.7) { S.wv[i] *= 1.7; S.gv[i] *= 1.4; } }
const near = (y - F) / M.max(1, H - F);
if (near > 0.55) S.dim(x, y, 1 - (near - 0.55) * 1.1);
} };
const wallPass = () => { for (let y = 0; y < F; y++) for (let x = pw; x < W - pw; x++) {
if (took[y * W + x]) continue;
let done = false;
for (let bi = 0; bi < bays.length; bi++) {
const B = bays[bi], c = bayAt(B, x, y); if (!c) continue;
done = true;
const u2 = x + 0.5 - B.bc, v2 = y + 0.5 - B.AY, { RX, RY, T: BT } = B;
if (c === 'back') {
if (B.kind === 'deep') { farPx(x, y); break; }
const bx = RX - B.J, by = RY - B.J + 1;
const e = v2 >= 0 ? bx - abs(u2) : (1 - sqrt((u2 / bx) ** 2 + (v2 / by) ** 2)) * by;
wallPx(x, y, backC, -40, e < 3 ? 0.5 + 0.17 * e : 1);
break;
}
let nx = 0, ny = 0, nz = 1, z = -20, alb = 0.9;
const a = M.atan2(v2 / RY, u2 / RX), ja = (a + M.PI / 2) / 0.17, sid = rd(ja);
const radial = abs(ja - sid) * 0.17 * sqrt(u2 * u2 + v2 * v2) < 0.55;
if (c === 'ring') {
const rr = (sqrt((u2 / RX) ** 2 + (v2 / RY) ** 2) - 1) / (BT / RX);
alb = 0.86 + 0.24 * hash(sid, bi, 41);
if (rr > 0.82) { nx = M.cos(a) * 0.55; ny = M.sin(a) * 0.55; nz = 0.83; alb *= 0.85; }
if (rr < 0.14) alb *= 1.12;
if (radial) { alb = 0.34; z = -22; }
} else if (c === 'soffit') {
const ru = u2 / RX, rv = v2 / RY, rl = sqrt(ru * ru + rv * rv) || 1;
nx = -ru / rl * 0.75; ny = -rv / rl * 0.75; nz = 0.62; z = -28;
alb = 0.78 + 0.2 * hash(sid, 7, 43);
if (radial) alb = 0.32;
if (rl < 0.93) alb *= 0.85;
} else if (c === 'jamb') {
nx = u2 < 0 ? 0.8 : -0.8; nz = 0.6; z = -28;
alb = 0.8 + 0.2 * hash(M.floor(y / 10), bi * 2 + (u2 < 0 ? 0 : 1), 45);
if (y % 10 === 3) alb = 0.34;
if (abs(u2) > RX - 1.2) alb *= 1.1;
} else if (c === 'cap') {
z = -16; alb = 1;
if (v2 < -2) { ny = -0.7; nz = 0.7; } else if (v2 >= -1) { ny = 0.7; nz = 0.7; alb = 0.8; }
}
if (hash(x, y, 13) < 0.06) alb *= 0.72;
if (hash(x >> 1, y >> 1, 14) < 0.05) alb *= 0.8;
S.put(x, y, I.stone, alb, nx, ny, nz, z, 0.9, 1, 0, 0.045, B.kind === 'deep' ? 1.3 : 1);
break;
}
if (!done) wallPx(x, y, wallC, -30, y < AY - 10 ? M.max(0.5, 1 - (AY - 10 - y) / (AY * 2)) : 1);
} };
nearPass(); topPass(); floorPass(); wallPass();
home_dread_steps(S, g);
home_dread_gate(S, g);
home_dread_puddle(S, g);
home_dread_oss(S, g, ob);
home_dread_sarc(S, g);
home_dread_chains(S, g);
home_dread_cage(S, g);
home_dread_mtorch(S, g);
return { S, g, base: home_dread_bake(S) };
}
function home_dread_passage(S, g, D) {
const I = home_dread_I, M = Math, hash = dread_hash, sqrt = M.sqrt, exp = M.exp, abs = M.abs;
const f = D.RX - D.J, cx = D.bc, vy = D.AY + (g.F - D.AY) * 0.3;
const FL = (g.F - vy) / f, SP = (vy - D.AY) / f, B = (D.RY - D.J + 1) / f, B2 = B * B;
const Zs = 1.4, run = 0.27, rise = M.min(0.22, (FL + SP) * 0.13), NS = 44;
const LZ = Zs + run * 15, LY = FL - rise * 15 - 0.5; // the cold light, far up the stair
const NR = [-0.42, -0.2, 0.02, 0.24]; // the rows of niches in its walls
return (x, y) => {
const dx = (x + 0.5 - cx) / f, dy = (y + 0.5 - vy) / f;
let t = abs(dx) > 1e-6 ? 1 / abs(dx) : 1e9, surf = 0; // 0 wall, 1 vault, 2 floor, 3 riser, 4 tread
if (dy < 0) {
const a = dx * dx + dy * dy / B2, b = 2 * dy * SP / B2, c = SP * SP / B2 - 1, disc = b * b - 4 * a * c;
if (disc >= 0) { const tv = (-b + sqrt(disc)) / (2 * a); if (tv > 0 && tv < t && dy * tv < -SP) { t = tv; surf = 1; } }
}
if (dy > 0 && FL / dy < M.min(t, Zs)) { t = FL / dy; surf = 2; }
if (surf !== 2) { // the stair: the ray's height over riser k's foot grows by a fixed step a riser
const h0 = dy * Zs - FL, sl = dy * run + rise;
if (sl > 1e-9) {
const k = M.max(0, M.ceil((-rise - h0) / sl - 1e-9));
if (k < NS) {
const Zk = Zs + k * run;
if (h0 + k * sl <= 0) { if (Zk < t) { t = Zk; surf = 3; } }
else if (k > 0 && dy > 0) { const tt = (FL - k * rise) / dy; if (tt < t) { t = tt; surf = 4; } }
}
}
}
if (t > 60) { S.put(x, y, I.stone, 1, 0, 0, 1, -90, 0, 0, 0, 0); return; }
const X = dx * t, Y = dy * t, Z = t;
let nx = 0, ny = 0, nz = 0, alb = 0.85, face = 0.6;
if (surf === 0) {
nx = X < 0 ? 1 : -1;
const ch = 0.17, row = M.floor((Y + 3) / ch), cy = ((Y + 3) % ch) / ch, zo = Z + (row & 1) * 0.22, bz = (zo % 0.44) / 0.44;
const jw = M.min(0.2, 0.05 * Z);
alb = cy < jw * 1.6 || bz < jw ? 0.35 : 0.75 + 0.3 * hash(M.floor(zo / 0.44), row, 3);
const nzp = ((Z - 1.1) % 0.62) / 0.62;
for (let r = 0; r < 4; r += 2) { const y0 = NR[r], y1 = NR[r + 1];
if (Z > 1.08 && Z < Zs + 3 && Y > y0 && Y < y1 && nzp > 0.12 && nzp < 0.78) { alb = Y > y1 - 0.04 ? 0.8 : 0.22; if (Y > y1 - 0.04) ny = -0.8; }
else if (Z > 1.08 && Z < Zs + 3 && abs(Y - y1 - 0.02) < 0.02 && nzp > 0.1 && nzp < 0.8) alb = 1;
}
face = 0.55;
} else if (surf === 1) {
const an = M.atan2(-(Y + SP) / B, X), sid = M.floor(an / 0.2), ca = ((an / 0.2) % 1 + 1) % 1, zo = Z + (sid & 1) * 0.2, bz = (zo % 0.4) / 0.4;
alb = ca < 0.08 + 0.04 * Z || bz < 0.06 * Z ? 0.3 : 0.7 + 0.25 * hash(sid, M.floor(zo / 0.4), 9);
nx = -X; ny = -(Y + SP) / B2; face = 0.4;
} else if (surf === 2) {
ny = -1; face = 0.75;
const row = M.floor(Z / 0.3), xo = X + (row & 1) * 0.25;
alb = (Z % 0.3) / 0.3 < 0.08 * Z || ((xo % 0.5 + 0.5) % 0.5) / 0.5 < 0.05 * Z ? 0.35 : 0.75 + 0.25 * hash(M.floor(xo / 0.5), row, 5);
} else if (surf === 3) {
nz = -1; face = 1;
const k = M.round((Z - Zs) / run), yr = (FL - k * rise - Y) / rise; // 0 at its foot, 1 at the nosing
alb = yr > 0.82 ? 1.1 : 0.62 + 0.15 * hash(M.floor((X + 3) / 0.45 + (k & 1) * 0.5), k, 7);
if (((X + 3 + (k & 1) * 0.22) % 0.45) / 0.45 < 0.05 * Z) alb = 0.35;
} else {
ny = -1; face = 0.8; alb = 1;
}
if (abs(X) > 0.94 && surf >= 2) alb *= 0.6; // dark along the walls' foot
if (hash(x, y, 27) < 0.07) alb *= 0.75;
const amb = 0.24 * exp(-(Z - 1) / 1.2) * face;
const lx = -X, ly = LY - Y, lz = LZ - Z, ld = sqrt(lx * lx + ly * ly + lz * lz) || 1, nl = sqrt(nx * nx + ny * ny + nz * nz) || 1;
const dot = M.max(0, (nx * lx + ny * ly + nz * lz) / (ld * nl));
const cold = 0.3 * exp(-ld / 1.9) * (0.25 + 0.75 * dot);
const v = alb * (amb + cold);
if (cold > amb * 1.4) S.put(x, y, I.cold, 1, 0, 0, 1, -90, 0, 0, 0, v * 1.6);
else S.put(x, y, I.stone, 1, 0, 0, 1, -90, 0, 0, 0, v);
};
}
function home_dread_steps(S, g) {
const I = home_dread_I, M = Math, n = g.nst, gc = g.gc, RR = g.RR, bars = home_dread_bars(RR), gx = gc + 0.5;
S.begin();
for (let k = n; k >= 1; k--) { // from the top down, so the lower (nearer) steps overlap
const top = g.F + 3 - 5 * k, hw = Math.min(RR + 5 + (n - k) * 2, g.bays[0].RX + 4);
for (let y = top; y < top + 5; y++) for (let x = M.floor(gx - hw); x <= M.ceil(gx + hw); x++) {
const tread = y < top + 2, edge = x === M.floor(gx - hw) || x === M.ceil(gx + hw);
const z = -38 + (n - k) * 4 + (tread ? 0 : 2);
let alb = tread ? (y === top ? 0.85 : 1) : 0.7;
if (dread_hash(x, y, 91) < 0.1) alb *= 0.7;
if (!tread && (x + k * 7) % 13 === 0) alb = 0.35; // joints in the risers
S.put(x, y, I.stone, alb, edge ? (x < gx ? -0.7 : 0.7) : 0, tread ? -0.9 : 0, tread ? 0.4 : 1, z, 1.1, 1, 0, 0.045);
if (tread) {
const sl = (g.land - top) / 30, pxp = gx + (x + 0.5 - gx) / (1 + sl * 0.6), bo = pxp - gx;
if (M.abs(bo) < RR) { const onBar = bars.some(b => bo >= b && bo < b + 2); S.gv[y * S.W + x] += onBar ? 0 : 0.16 * (1 - (M.abs(bo) / RR) ** 3); if (onBar) S.gv[y * S.W + x] *= 0.5; }
}
if (!tread && y === top + 4 && dread_hash(x, k, 5) < 0.35) S.gv[y * S.W + x] += 0.04;
S.track(x, y);
}
}
S.outline(0.45, (x, y) => y >= g.F - 1 || y > g.land);
}
function home_dread_gate(S, g) {
const R = dread_R, I = home_dread_I, M = Math, gc = g.gc, AY = g.gAY, RR = g.RR, FY = g.land, sc = RR / 16;
const inOpen = (x, y) => { const u = x + 0.5 - (gc + 0.5); return M.abs(u) <= RR && (y + 0.5 >= AY || u * u + (y + 0.5 - AY) ** 2 <= RR * RR); };
for (let y = AY - RR - 4; y < FY; y++) for (let x = gc - RR - 4; x <= gc + RR + 4; x++) {
const u = x + 0.5 - (gc + 0.5);
if (inOpen(x, y)) {
const dx = x + 0.5 - (gc + 1.5), dy = y + 0.5 - (AY + 11 * sc), HW = 4.5 * sc, TOP = 8 * sc, BOT = (FY - AY - 11 * sc) * 0.53;
const a = M.abs(dx) / HW, b = dy < 0 ? -dy / TOP : dy / BOT, m = M.max(a, b), t = 1 / M.max(1, m);
let v;
if (m <= 1) {
v = 0.3 + 0.22 * (dx + HW) / (2 * HW);
if (dx > 1.5 && dy > -3) v = 0.62 + 0.12 * (dy + 3) / 11;
if (dx > 0.5 && dx <= 1.5 && dy > -3) v = 0.16;
} else if (a >= b) {
v = (dx < 0 ? 0.08 + 0.34 * t * t : 0.04 + 0.14 * t * t);
if (((1 / t) * 2.2) % 1 < 0.18) v *= 0.6;
} else if (dy < 0) v = 0.03 + 0.1 * t * t;
else {
v = 0.06 + 0.32 * t * t * (dx > -1 ? 1.15 : 0.8);
if (((1 / t) * 2.6) % 1 < 0.2 && dread_hash(x, y, 5) > 0.3) v += 0.1 * t;
}
S.emit(x, y, I.bile, v, 1, 0.5);
continue;
}
const ur = M.sqrt(u * u + M.min(0, y + 0.5 - AY) ** 2);
if (ur <= RR + 4 && (y + 0.5 >= AY - RR - 4)) {
const e = ur - RR, an = M.atan2(M.min(0, y + 0.5 - AY), u);
const joint = y + 0.5 < AY ? M.abs(((an + M.PI) / 0.33) % 1 - 0.5) > 0.42 : (y - AY) % 7 === 0;
let alb = 0.9 + 0.2 * dread_hash(M.round(an * 3), y >> 3, 3), nx = 0, ny = 0, nz = 1;
if (e < 1.2) { nx = -u / ur * 0.7; ny = -M.min(0, y + 0.5 - AY) / ur * 0.7; nz = 0.7; }
if (joint || e > 3.4) alb = 0.38;
S.put(x, y, I.stone, alb, nx, ny, nz, -36, e < 1.5 ? 1.6 : 1.05, 1, 0, 0.05);
}
}
const bars = home_dread_bars(RR);
for (let y = AY - RR; y < FY; y++) for (const bo of bars) for (let i = 0; i < 2; i++) {
const x = gc + bo + i; if (!inOpen(x, y)) continue;
const rs = dread_hash(x, y >> 1, 23);
S.put(x, y, rs < 0.2 ? I.rust : I.iron, i === 0 ? 0.5 : 0.75, i ? 0.7 : -0.7, 0, 0.7, -34, 0.5, 1, 0, 0.35);
if (i === 0 && rs > 0.5) S.emit(x, y, I.bile, 0.2, 1, 0);
}
for (const by of [AY - 2, AY + M.round(17 * sc)]) for (let x = gc - RR; x <= gc + RR; x++) for (let j = 0; j < 2; j++) {
if (!inOpen(x, by + j)) continue;
S.put(x, by + j, dread_hash(x, by, 4) < 0.3 ? I.rust : I.iron, j ? 0.5 : 0.85, 0, j ? 0.6 : -0.6, 0.8, -33, 0.6, 1, 0, j ? 0.3 : 0.5);
}
const cy = AY + M.round(7 * sc), off = RR === 16 ? 0 : 3;
for (let i = 0; i < 9; i++) { const x = gc + 6 + i - off, y = cy + M.round(M.sin(i * 0.7) * 1.2); S.put(x, y, i & 1 ? I.iron : I.rust, i & 1 ? 0.8 : 1, 0, -0.5, 0.8, -33, 0.7, 1, 0, 0.4); }
const lx = gc + 9 - off;
for (let y = cy + 2; y < cy + 8; y++) for (let x = lx; x < lx + 5; x++) {
const e = y === cy + 2 || x === lx || x === lx + 4;
S.put(x, y, dread_hash(x, y, 8) < 0.5 ? I.rust : I.iron, e ? 0.6 : 1 - (y - cy - 2) * 0.1, 0, 0, 1, -32, 0.6, 1, 0, 0.45);
}
S.fix(lx + 2, cy + 5, R.rust[0]);
}
function home_dread_puddle(S, g) {
const I = home_dread_I, M = Math, [px0, py0] = g.pud, sx = M.min(1.3, M.max(0.8, (g.H - g.F) / 40)), gx = g.gc + 1.5;
for (let y = py0 - 5; y <= py0 + 5; y++) for (let x = px0 - 22; x <= px0 + 22; x++) {
const e1 = ((x + 0.5 - px0 + 5) / (12 * sx)) ** 2 + ((y + 0.5 - py0 + 0.5) / (2.4 * sx)) ** 2, e2 = ((x + 0.5 - px0 - 6) / (9 * sx)) ** 2 + ((y + 0.5 - py0 - 1) / (2.2 * sx)) ** 2;
const e = M.min(e1, e2);
if (e > 1 || y >= g.H) continue;
const far = y < py0 - 1 && M.min(((x + 0.5 - px0 + 5) / (12 * sx)) ** 2 + ((y - 0.5 - py0 + 0.5) / (2.4 * sx)) ** 2, ((x + 0.5 - px0 - 6) / (9 * sx)) ** 2 + ((y - 0.5 - py0 - 1) / (2.2 * sx)) ** 2) > 1;
const bo = M.abs(x + 0.5 - gx), glow = M.exp(-((bo / 9) ** 2));
const row = y - py0, dash = (row === -1 || row === 1) && ((x + row * 3) % 7 < 4) && glow > 0.25;
if (far) S.emit(x, y, I.bile, 0.1 + 0.28 * glow, 1, 0);
else if (dash) S.emit(x, y, I.bile, 0.08 + 0.26 * glow, 1, 0);
else S.emit(x, y, I.water, e > 0.75 ? 0.15 : 0.08, 0, 0.3);
}
}
function home_dread_oss(S, g, B) {
const R = dread_R, I = home_dread_I, M = Math, hash = dread_hash;
const bc = M.floor(B.bc), bx = B.RX - B.J, iw = 2 * bx;
const inBack = (x, y) => S.bayAt(B, x, y) === 'back';
const nw = iw >= 50 ? 18 : 14, nh = iw >= 50 ? 15 : 13, nx0 = bc - nw / 2 + 0.5 | 0, nyb = g.nyb, nyt = nyb - nh;
const niche = (x0, w, yt, yb, arched, z) => {
for (let y = yt - 1; y <= yb + 1; y++) for (let x = x0 - 1; x <= x0 + w; x++) {
const ac = x0 + w / 2, ar = w / 2, inA = !arched || y >= yt + ar * 0.6 || ((x + 0.5 - ac) / ar) ** 2 + ((y + 0.5 - yt - ar * 0.6) / (ar * 0.6)) ** 2 <= 1;
const inside = x >= x0 && x < x0 + w && y >= yt && y <= yb && inA;
if (!inside) {
const ar2 = ((x + 0.5 - ac) / (ar + 1)) ** 2 + ((y + 0.5 - yt - ar * 0.6) / (ar * 0.6 + 1)) ** 2;
if (arched && y < yt + ar * 0.6 && ar2 > 1) continue;
const sill = y === yb + 1;
S.put(x, y, I.stone, sill ? 1.05 : 0.55, x < x0 ? 0.5 : x >= x0 + w ? -0.5 : 0, sill ? -0.8 : 0.4, 0.6, -38, 1, 1, 0, 0.05);
continue;
}
const d = M.min(x - x0, x0 + w - 1 - x, y - yt, 3) / 3, bot = yb - y < 1;
S.put(x, y, I.stone, (bot ? 0.75 : 0.4) * (1 - d * 0.5), x - ac < 0 ? 0.3 : -0.3, bot ? -0.7 : 0.4, 0.6, z, 0.8, 1, 0, 0.02);
}
};
niche(nx0, nw, nyt, nyb, true, -52);
S.begin();
home_dread_skull(S, home_dread_SK[2], nx0 + 1, nyb - 4, -56, 0.6);
home_dread_skull(S, home_dread_SK[3], nx0 + nw - 6, nyb - 4, -56, 0.6);
const sk = home_dread_SK[1], sx = bc - 3, sy = nyb - sk.length + 1;
home_dread_skull(S, sk, sx, sy, -46, 1.1);
const cx = bc, cy0 = sy - 5;
for (let y = cy0; y < sy; y++) for (let x = cx - 1; x <= cx; x++) { S.put(x, y, I.wax, x === cx - 1 ? 1 : 0.8, x === cx - 1 ? -0.3 : 0.4, y === cy0 ? -0.8 : 0, 0.8, -44, 0.3, 1, 0.3, 0.1); S.track(x, y); }
for (const [x, y] of [[cx - 2, sy], [cx + 1, sy], [cx - 2, sy + 1], [cx + 1, sy + 1], [cx + 2, sy + 1], [cx + 1, sy + 2], [cx - 3, sy + 2], [cx + 2, sy + 2], [cx + 2, sy + 3]]) { S.put(x, y, I.wax, 0.85, 0, -0.4, 0.8, -44, 0.3, 1, 0.3, 0.1); S.track(x, y); }
S.fix(cx, cy0 - 1, dread_C.wick);
S.outline(0.4, (x, y) => !(x === cx && y === cy0 - 1));
S.cand2 = { x: cx, y: cy0 - 2 };
const slots = [];
const lw = 13, lh = 8;
if (iw >= 56) { const off = M.round(iw / 2 - lw / 2 - 3); for (let r = 0; r < 4; r++) for (const s of [-1, 1]) slots.push([bc + s * off - (lw >> 1) + (r & 1 ? s : 0), nyb - r * 15]); for (let r = 1; r < 4; r++) slots.push([bc - (lw >> 1), nyt - 6 - (r - 1) * 15]); }
else for (let r = 0; r < 4; r++) slots.push([bc - (lw >> 1), nyt - 5 - r * 13]);
slots.forEach(([x0, yb], n) => {
const yt = yb - lh;
if (!inBack(x0 - 1, yt - 2) || !inBack(x0 + lw, yt - 2) || !inBack(x0 - 1, yb + 1) || !inBack(x0 + lw, yb + 1)) return;
if (yb > g.lidY - 10) return;
const seed = n * 13 + 5;
niche(x0, lw, yt, yb, false, -50);
const k = hash(seed, 3, 71);
S.begin();
if (k < 0.45) {
const sp = home_dread_SK[seed % 4 === 3 ? 3 : seed % 3 === 1 ? 2 : 0], sx2 = x0 + 2 + M.floor(hash(seed, 5, 2) * (lw - sp[0].length - 3)), sy2 = yb - sp.length + 1;
for (let x = x0 + 1; x < x0 + lw - 1; x++) if (hash(x, seed, 4) < 0.45) home_dread_bonePx(S, x, yb, 0.5, -50);
home_dread_skull(S, sp, sx2, sy2, -47, 0.9);
} else if (k < 0.72) {
for (let j = 0; j < 3; j++) { const yy = yb - j * 2, s0 = x0 + 1 + (j & 1), s1 = x0 + lw - 2 - (j === 2 ? 2 : 0);
for (let x = s0; x <= s1; x++) home_dread_bonePx(S, x, yy, x === s0 || x === s1 ? 0.95 : 0.65, -48);
home_dread_bonePx(S, s0, yy - 1, 0.8, -48); home_dread_bonePx(S, s1, yy - 1, 0.8, -48); }
} else if (k < 0.86) {
for (let y = yb - 4; y <= yb; y++) for (let x = x0 + 1; x < x0 + lw - 1; x++) {
const t = (x - x0) / lw, hgt = 3 + M.sin(t * M.PI) * 1.2 + (t < 0.2 ? 1 : 0);
if (yb - y > hgt) continue;
const rib = t > 0.55 && t < 0.85 && (x & 1) && y < yb - 1;
S.put(x, y, rib ? I.bone : I.linen, rib ? 0.65 : 0.85 - (yb - y) * 0.04, 0, y === M.ceil(yb - hgt) ? -0.8 : 0, 0.6, -47, 0.8, 1, 0.3, 0.04);
S.track(x, y);
}
}
if (S.bx[2] >= 0) S.outline(0.35);
});
}
function home_dread_bonePx(S, x, y, alb, z) { S.put(x, y, home_dread_I.bone, alb, 0, -0.6, 0.8, z, 0.8, 1, 0.3, 0.04); S.track(x, y); }
function home_dread_skull(S, sp, sx, sy, z, k) {
const R = dread_R;
sp.forEach((row, j) => [...row].forEach((ch, i) => {
if (ch === '.') return; const x = sx + i, y = sy + j;
if (ch === 'd') { S.fix(x, y, R.stone[0]); S.track(x, y); return; }
const alb = (ch === 'a' ? 0.6 : ch === 'b' ? 0.95 : ch === 'c' ? 0.75 : 0.45) * k;
S.put(x, y, home_dread_I.bone, alb, (i - row.length / 2) / row.length * 0.8, j < 2 ? -0.6 : j > 3 ? 0.4 : 0, 0.8, z, 0.8, 1, 0.3, 0.04);
S.track(x, y);
}));
}
function home_dread_sarc(S, g) {
const I = home_dread_I, M = Math, hash = dread_hash;
const x0 = g.sx0, x1 = g.sx1, by = g.sby, sh = g.sh, top = by - sh, lid0 = g.lidY;
const vx1 = M.min(x1, g.W - g.pw) - 1; // the last column we see before the pier
const p0 = x0 + 5, p1 = vx1 - 3, q0 = top + 3, q1 = by - 4; // the sunk panel
const NP = p1 - p0 >= 40 ? 3 : 2, pw2 = (p1 - p0 + 1 - (NP - 1) * 2) / NP; // panels, with pilasters between
const crack = [[x0 + 13, top + 2], [x0 + 15, top + 7], [x0 + 14, top + 11], [x0 + 17, by - 3]];
S.begin();
for (let y = top; y < by; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
const dx = x - x0;
let nx = 0, ny = 0, nz = 1, z = -12, alb = 0.78;
if (y >= by - 2) { alb = y === by - 2 ? 0.9 : 0.5; ny = y === by - 2 ? -0.6 : 0; nz = 0.8; if (x === x0 - 1) nx = -0.7; }
else if (x < x0 || x > x1) continue;
else if (y <= top + 1) { ny = y === top ? -0.6 : 0.6; nz = 0.75; alb = y === top ? 0.95 : 0.45; }
else if (dx <= 3) { z = -10; if (dx === 0) { nx = -0.8; nz = 0.6; alb = 0.85; } else if (dx === 3) { nx = 0.6; nz = 0.8; alb = 0.5; } }
else if (x >= p0 && x <= p1 && y >= q0 && y <= q1 && (x - p0) % (pw2 + 2) < pw2) {
const k = M.floor((x - p0) / (pw2 + 2)), a0 = M.round(p0 + k * (pw2 + 2)), a1 = M.round(p0 + k * (pw2 + 2) + pw2 - 1);
z = -14; alb = 0.6;
if (y === q0) { ny = 0.8; nz = 0.6; alb = 0.35; } else if (y === q1) { ny = -0.8; nz = 0.6; alb = 0.95; }
else if (x === a0) { nx = 0.8; nz = 0.6; alb = 0.4; } else if (x === a1) { nx = -0.8; nz = 0.6; alb = 0.8; }
else { // a lozenge cut in it, a boss in its middle
const cxp = (a0 + a1 + 1) / 2, cyp = (q0 + q1 + 1) / 2, d = M.abs(x + 0.5 - cxp) / (pw2 / 2 - 1.5) + M.abs(y + 0.5 - cyp) / ((q1 - q0) / 2 - 1.2);
if (d > 0.82 && d <= 1.08) { alb = (y + 0.5 < cyp) ? 0.3 : 0.85; nz = 0.7; ny = y + 0.5 < cyp ? 0.5 : -0.5; }
else if (d < 0.25) { z = -12; alb = 0.95; ny = -0.5; nz = 0.8; }
}
} else if (y === by - 3) { ny = 0.6; nz = 0.8; alb = 0.55; }
if (hash(x, y, 33) < 0.08) alb *= 0.7;
const cd = dread_segD(crack, x + 0.5, y + 0.5);
if (cd < 0.6) alb = 0.22; else if (cd < 1.3) alb *= 1.1;
S.put(x, y, I.tomb, alb, nx, ny - 0.15, nz, z, 0.5, 1.2, 0, 0.05);
if (y > by - 3 - 2 * M.abs(M.sin(x * 0.31))) S.gv[y * S.W + x] += 0.04;
S.track(x, y);
}
for (let y = lid0; y < top; y++) for (let x = x0 - 2; x <= x1 + 2; x++) {
let nx = 0, ny, nz, z, alb = 0.82;
if (y <= lid0 + 2) { ny = -0.95; nz = 0.3; z = -18 + (y - lid0) * 3; if (y === lid0) alb = 0.62; }
else if (y === lid0 + 3) { ny = -0.6; nz = 0.8; z = -9; alb = 0.95; }
else if (y === top - 1) { ny = 0.6; nz = 0.8; z = -9; alb = 0.42; }
else { ny = 0; nz = 1; z = -9; }
if (x === x0 - 2) { nx = -0.7; alb *= 0.85; }
if (hash(x, y, 41) < 0.08) alb *= 0.72;
S.put(x, y, I.tomb, alb, nx, ny, nz, z, 0.4, 1, 0, 0.05);
S.track(x, y);
}
for (let x = x0; x <= x1; x++) S.dim(x, top, 0.55); // the lid's shadow on the chest under its overhang
S.outline(0.35);
const ex0 = x0 + 9, ex1 = M.min(x1 - 5, vx1 - 1), len = ex1 - ex0;
if (len > 18) {
S.begin();
const H0 = [2, 3, 4, 5, 5, 6, 4, 3]; // the cushion's end, the back of the head, the brow, the nose, the chin, the neck
const prof = (x) => {
const hx = x - ex0, t = hx / len;
if (hx < 0 || hx > len) return 0;
if (hx < H0.length) return H0[hx];
if (t < 0.36) return 4;
if (t < 0.5) return t > 0.4 && t < 0.46 ? 5.4 : 4.6; // the hands folded on the breast
if (t < 0.84) return 4 - (t - 0.5) * 2.4; // the legs under the robe
if (t < 0.9) return 3;
return t > 0.95 ? 5 : 6; // the feet, up
};
for (let x = ex0; x <= ex1; x++) {
const h = M.round(prof(x)), hn = M.round(prof(x + 1)), hp = M.round(prof(x - 1)), hx = x - ex0;
for (let j = 1; j <= h; j++) {
const y = lid0 + 2 - j, topc = j === h, cushion = hx < 7 && j <= 2;
let alb = topc ? 1.05 : 0.78, nx = topc ? (hp > h ? 0.6 : hn > h ? -0.6 : 0) : 0;
if (cushion) alb = j === 2 ? 0.75 : 0.55;
if (!topc && !cushion && hx > 9 && (hx % 6 === 0) && hx < len * 0.86) alb = 0.55; // the robe's folds
if (hx === 4 && j === h - 1) alb = 0.5; // the eye
S.put(x, y, cushion ? I.linen : I.bone, alb, nx, topc ? -0.95 : -0.55, topc ? 0.3 : 0.65, -12, 0.4, 1.5, 0, 0.05);
S.track(x, y);
}
}
const hf = M.round(ex0 + len * 0.43); S.dim(hf, lid0 - 3, 0.6);
S.dim(ex1 - 1, lid0 - 3, 0.5); S.dim(ex1 - 1, lid0 - 2, 0.5);
S.outline(0.3);
}
const C = home_dread_candles(g);
S.begin();
for (const c of C) for (let y = c.y0; y <= lid0 + 1; y++) for (let x = c.x - c.w2; x <= c.x + (c.w2 ? 0 : 0) + (c.w2 ? 1 : 0); x++) {
const u = (x - c.x) / (c.w2 + 0.5);
let v = (y <= c.y0 + 1 ? (x === c.x ? 0.55 : 0.95) : 0.92 - (y - c.y0) * 0.035) - (u < 0 ? 0.1 : 0) - u * u * 0.22;
S.emitW(x, y, I.wax, v, 0.3);
S.track(x, y);
}
for (const c of C) S.fix(c.x, c.y0 - 1, dread_C.wick);
for (let x = x0 - 2; x <= x0 + 8; x++) { S.put(x, lid0 + 1, I.wax, 0.8, 0, -0.9, 0.4, -10, 0.3, 1.1, 0.3, 0.1); S.put(x, lid0 + 2, I.wax, 0.7, 0, -0.9, 0.4, -10, 0.3, 1.1, 0.3, 0.1); S.track(x, lid0 + 2); }
for (const [x, n] of [[x0 - 2, 3], [x0, 1], [x0 + 2, 5], [x0 + 5, 2], [x0 + 7, 1]]) for (let j = 0; j < n; j++) { const y = lid0 + 3 + j; S.put(x, y, I.wax, 0.72 - j * 0.04, 0, j ? 0 : -0.6, 0.85, -7, 0.3, 1.1, 0.3, 0.1); S.track(x, y); }
S.outline(0.4, (x, y) => !C.some(c => x === c.x && y === c.y0 - 1));
S.begin();
const fy = by + 2;
for (let x = x0 - 14; x <= x0 - 4; x++) home_dread_bonePx(S, x, fy + (x > x0 - 9 ? 1 : 0), x === x0 - 14 || x === x0 - 4 ? 1 : 0.75, -6);
home_dread_bonePx(S, x0 - 14, fy - 1, 0.9, -6); home_dread_bonePx(S, x0 - 4, fy, 0.9, -6);
home_dread_skull(S, home_dread_SK[2], x0 - 22, fy - 4, -5, 0.9);
S.outline(0.35);
}
function home_dread_candles(g) {
const x0 = g.sx0, lid0 = g.lidY;
return [{ x: x0, y0: lid0 - 5, w2: 1 }, { x: x0 + 4, y0: lid0 - 12, w2: 1 }, { x: x0 + 7, y0: lid0 - 7, w2: 0 }];
}
function home_dread_chain(S, path, z, am = 0.1, rustP = 0.14, km = 1) {
const I = home_dread_I, M = Math;
let d = 0, k = 0, next = 0;
for (let i = 1; i < path.length; i++) {
const [ax, ay] = path[i - 1], [bx, by] = path[i], sl = M.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / sl, uy = (by - ay) / sl;
while (next <= d + sl) {
const f = (next - d) / sl, x = M.round(ax + (bx - ax) * f), y = M.round(ay + (by - ay) * f), m = dread_hash(k, 3, 9) < rustP ? I.rust : I.iron;
const vert = M.abs(uy) > M.abs(ux);
if (k % 2 === 0) { // face on: an oval ring, 3 across and 4 along the chain
const px = vert ? [[-1, -1, -0.8, -0.3, 1], [-1, 0, -0.8, 0.2, 0.9], [1, -1, 0.8, -0.3, 0.7], [1, 0, 0.8, 0.2, 0.55], [0, -2, 0, -0.9, 0.95], [0, 1, 0, 0.9, 0.5]]
: [[-1, -1, -0.3, -0.8, 1], [0, -1, 0.2, -0.8, 0.95], [-1, 1, -0.3, 0.8, 0.55], [0, 1, 0.2, 0.8, 0.5], [-2, 0, -0.9, 0, 0.9], [1, 0, 0.9, 0, 0.6]];
for (const [dx, dy, nx, ny, a] of px) { S.put(x + dx, y + dy, m, a, nx, ny, 0.55, z, 1, 1, 0, am, km); S.track(x + dx, y + dy); }
} else { // edge on: a bar through the rings either side
S.put(x, y, m, 1, -0.3, -0.3, 0.9, z, 1, 1, 0, am, km); S.put(M.round(x - ux), M.round(y - uy), m, 0.8, 0, 0, 1, z, 1, 1, 0, am, km);
S.track(x, y);
}
next += 2.6; k++;
}
d += sl;
}
}
function home_dread_chains(S, g) {}
function home_dread_cage(S, g) {
const I = home_dread_I, M = Math, [cx, bot] = g.cage, s = g.bw >= 56 ? 1.25 : 1, R8 = M.round(8 * s), top = bot - M.round(20 * s), z = -14;
const dh = M.round(4 * s), r1 = top + dh, r2 = top + M.round(11 * s);
S.begin();
const p = []; for (let y = -2; y <= top - 3; y++) p.push([cx, y]);
home_dread_chain(S, p, z, 0.12, 0, 2.6);
S.outline(0.3);
S.begin();
const hy = top + M.round(15 * s), hr = 5.6 * s;
for (let y = r1 + 2; y < bot; y++) for (let x = cx - R8 + 2; x <= cx + R8 - 3; x++) {
const u = (x + 0.5 - cx + 0.5) / hr, v = (y + 0.5 - hy) / (6 * s), hump = u * u + v * v * (v < 0 ? 1.4 : 0.8);
const head = ((x + 0.5 - cx + 1.5) / (2.6 * s)) ** 2 + ((y + 0.5 - hy + 4.5 * s) / (2.4 * s)) ** 2 <= 1;
if (hump > 1 && !head) continue;
S.put(x, y, I.robe, 0.6 + (dread_hash(x, y, 61) < 0.2 ? 0.15 : 0), u * 0.8, head ? -0.6 : v * 0.8, 0.5, z - 2, 1.3, 1, 0.4, 0.05);
S.track(x, y);
}
const fx = cx + M.round(4 * s), fy = top + M.round(12 * s);
for (const [dx, dy] of [[0, 0], [1, 0], [0, 2], [1, 2], [2, 2], [0, 4], [1, 4], [2, 5]]) { S.put(fx + dx, fy + dy, I.skin, 0.85, 0.5, 0, 0.8, z, 1.3, 1, 0, 0.12); S.track(fx + dx, fy + dy); }
for (let y = top; y <= bot + 1; y++) for (let x = cx - R8; x <= cx + R8; x++) {
const u = x + 0.5 - cx - 0.5, dome = y < r1;
let on = false;
if (dome) { const e = (u / R8) ** 2 + ((y + 0.5 - r1) / (dh + 0.2)) ** 2; on = M.abs(e - 1) < 0.24 || (e < 1 && (x - cx) % 4 === 0); }
else on = M.abs(u) > R8 - 0.6 || (x - cx) % 4 === 0 || y === r1 || y === r2 || y >= bot;
if (M.abs(u) > R8 + 0.4 || !on) continue;
const rs = dread_hash(x, y, 71) < 0.3, edge = M.abs(u) > R8 - 0.6;
S.put(x, y, rs ? I.rust : I.iron, y >= bot ? 1 : edge ? 0.95 : 0.8, u / R8 * 0.8, y >= bot ? 0.6 : dome ? -0.6 : 0, 0.6, z, 1.6, 1, 0, 0.14);
S.track(x, y);
}
S.put(cx, top - 1, I.iron, 1, 0, -0.5, 0.8, z, 1.4, 1, 0, 0.14); S.track(cx, top - 1);
S.put(cx, top - 2, I.iron, 0.8, 0, -0.5, 0.8, z, 1.4, 1, 0, 0.12); S.track(cx, top - 2);
S.outline(0.3);
const ey = hy - M.round(4.5 * s);
S.cageEyes = [[cx - 2, ey], [cx, ey]];
}
function home_dread_torches(g) {
const M = Math, ty = M.round(g.nS + (g.AY - g.nS) * 0.5);
return [-1, 1].map(s => ({ s, bx: s < 0 ? g.pw : g.W - 1 - g.pw, ty, fx: s < 0 ? g.pw + 4 : g.W - 1 - g.pw - 4, fy: ty - 8 }));
}
function home_dread_mtorch(S, g) {
const I = home_dread_I;
for (const T of home_dread_torches(g)) {
const X = (dx) => T.bx + T.s * -dx, y0 = T.ty;
S.begin();
for (const [dx, dy] of [[2, 3], [2, 2], [3, 1], [3, 0], [3, -1], [3, -2], [4, -3], [4, -4]]) { S.put(X(dx), y0 + dy, I.wood, dy < -1 ? 1.15 : 0.95, -T.s * 0.35, -0.55, 0.75, 4, 0, 1, 0, 0.1); S.track(X(dx), y0 + dy); }
for (const [dx, dy, a] of [[0, 0, 0.7], [1, 0, 0.9], [1, -1, 0.8], [2, -1, 1], [4, -1, 0.7], [2, -2, 0.6], [4, -2, 0.5], [0, 1, 0.5]]) { S.put(X(dx), y0 + dy, I.iron, a, -T.s * 0.3, -0.5, 0.8, 5, 0, 1, 0, 0.12); S.track(X(dx), y0 + dy); }
for (const [dx, dy, a] of [[3, -5], [4, -5], [5, -5], [3, -6], [4, -6], [5, -6], [4, -7]].map(([a, b]) => [a, b, 1])) { S.put(X(dx), y0 + dy, I.hood, a, 0, -0.6, 0.8, 5, 0, 1.3, 0, 0.06); S.track(X(dx), y0 + dy); }
S.outline(0.35);
for (const [dx, dy, v] of [[3, -6, 0.3], [5, -6, 0.26], [4, -7, 0.4]]) { S.emitW(X(dx), y0 + dy, I.rust, v, 0); const i = (y0 + dy) * g.W + X(dx); S.wv2[i] = v; S.wv[i] = 0; }
}
}
function home_dread_menuFx(W, H, M0) {
const { S, g, base } = M0, Mth = Math, hash = dread_hash, C = dread_C;
const KW = [0.88, 0.95, 1.07], KG = [0.86, 0.93, 1.07, 1.14];
const KT = [0.84, 0.93, 1.08];
let VW = null, VG = null, VT = null;
const tor = home_dread_torches(g);
const cand = home_dread_candles(g).concat([{ x: S.cand2.x, y0: S.cand2.y + 2, small: 1 }]);
const get = (L, x, y) => L.g(x, y) || base.g(x, y);
return (t) => {
if (!VW) { VW = KW.map(k => home_dread_vary(S, base, k, 1, 'w')); VG = KG.map(k => home_dread_vary(S, base, 1, k, 'g')); VT = KT.map(k => home_dread_vary(S, base, 1, 1, 't', k)); }
const L = Layer(W, H);
const sil = home_dread_silPhase(t), gk = Mth.sin(t / 7300 * Mth.PI * 2);
let gi = gk < -0.6 ? 0 : gk < -0.2 ? 1 : gk < 0.2 ? -1 : gk < 0.6 ? 2 : 3;
if (sil >= 0.15 && sil < 0.85) gi = 0;
if (gi >= 0) home_dread_stamp(L, VG[gi]);
const h = hash(Mth.floor(t / 130), 23, 5), wl = h < 0.2 ? 0 : h < 0.5 ? 1 : h < 0.82 ? -1 : 2;
if (wl >= 0) home_dread_stamp(L, VW[wl]);
const ht = hash(Mth.floor(t / 150), 29, 7), tl = ht < 0.25 ? 0 : ht < 0.5 ? 1 : ht < 0.85 ? -1 : 2;
if (tl >= 0) home_dread_stamp(L, VT[tl]);
home_dread_shape(L, g, sil);
home_dread_menuDrip(L, g, t, get);
for (let k = 0; k < 8; k++) {
const per = 9000 + k * 1300, ph = ((t + k * 2711) % per) / per;
const x = Mth.round(g.sx0 + 6 - 22 + hash(k, 1, 8) * 44 + Mth.sin(t / 2300 + k) * 3), y = Mth.round(g.lidY + 4 - ph * 64);
if (x < g.pw || x >= W - g.pw || y < 0 || y >= H) continue;
const d = Mth.hypot(x - g.sx0 - 6, (y - g.lidY + 13) * 1.2), a = Mth.max(0, 1 - d / 40) * Mth.sin(ph * Mth.PI);
if (a > 0.12) L.p(x, y, dread_mix(get(L, x, y), C.fl1, 0.18 + a * 0.3));
}
const cols = [C.fl0, C.fl1, C.fl2, C.fl3, C.fl4];
cand.forEach((c, n) => {
const fr = Mth.floor(hash(Mth.floor((t + n * 47) / (100 + n * 17)), n, 31) * 4);
const F0 = c.small ? [['.3.', '323', '.2.'], ['3..', '.3.', '323'], ['..3', '.3.', '323'], ['.3.', '323', '.2.']][fr] : dread_FLAME[n === 0 ? 3 + (fr & 1) * 0 : fr];
const yb = c.y0 - 2, fy = yb - F0.length + 1, mx = c.x + 0.5, my = yb - F0.length / 2 + 0.5, rr = n === 1 ? 6 : c.small ? 4 : 4.5;
for (let y = Mth.floor(my - rr); y <= my + rr; y++) for (let x = Mth.floor(mx - rr); x <= mx + rr; x++) {
const dd = Mth.hypot(x + 0.5 - mx, (y + 0.5 - my) * 0.8); if (dd > rr || x < 0 || y < 0 || x >= W || y >= H) continue;
if (dd > rr * 0.6 && !dith(x, y)) continue;
L.p(x, y, dread_mix(get(L, x, y), C.halo, dd < rr * 0.6 ? 0.26 : 0.14));
}
F0.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(c.x - 1 + i, fy + j, cols[Mth.min(4, +ch + (c.small ? 1 : 0))]); }));
});
tor.forEach((T, n) => {
const F0 = home_dread_TORCH[Mth.floor(hash(Mth.floor((t + n * 53) / 120), n, 43) * 3)], mx = T.fx + 0.5, my = T.fy - 3, rr = 7;
for (let y = Mth.floor(my - rr); y <= my + rr; y++) for (let x = Mth.floor(mx - rr); x <= mx + rr; x++) {
const dd = Mth.hypot(x + 0.5 - mx, (y + 0.5 - my) * 0.8); if (dd > rr || x < 0 || y < 0 || x >= W || y >= H) continue;
if (dd > rr * 0.6 && !dith(x, y)) continue;
L.p(x, y, dread_mix(get(L, x, y), C.halo, dd < rr * 0.6 ? 0.22 : 0.12));
}
F0.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(T.fx - 2 + (T.s < 0 ? i : 4 - i), T.fy - F0.length + 1 + j, cols[+ch]); }));
});
const cb = t % 4700;
if (!(cb >= 3100 && cb < 3250) && S.cageEyes) for (const [x, y] of S.cageEyes) L.p(x, y, C.cEye);
return L;
};
}
function home_dread_silPhase(t) { const p = ((t + 15000) % 26000 + 26000) % 26000; return p < 4200 ? p / 4200 : -1; }
function home_dread_shape(L, g, s) {
if (s < 0) return;
const M = Math, sc = g.RR / 16, cx = g.gc + 1.5, cy = g.gAY + 11 * sc, HW = 4.5 * sc;
const x = M.round(cx + HW + 1 - s * (HW * 2 + 3)), fy = M.round(cy + 7 * sc), h = M.round(14 * sc);
const bars = home_dread_bars(g.RR), gx = g.gc + 0.5, ink = dread_R.bile[1], ink2 = dread_R.bile[3];
const step = M.floor(s * 14) & 1;
for (let j = 0; j < h; j++) {
const y = fy - j, t = j / h;
const w = t > 0.84 ? 2 : t > 0.68 ? 3 : t < 0.12 ? 3 + step : 3, lean = t > 0.72 ? -1 : 0;
for (let i = 0; i < w; i++) {
const xx = x - (w >> 1) + i + lean, bo = xx + 0.5 - gx;
if (bars.some(b => bo >= b && bo < b + 2)) continue;
if (M.abs(xx + 0.5 - cx) > HW + 1.5 || y < cy - 8 * sc + 1) continue;
L.p(xx, y, i === 0 ? ink2 : ink);
}
}
}
function home_dread_menuDrip(L, g, t, get) {
const C = dread_C, M = Math, p = (t + 1200) % 5600, x = g.gc - 6, y0 = g.gAY - g.RR + 1 + (g.RR === 16 ? 1 : 2), yc = g.land - 1;
if (p < 2600) { L.p(x, y0, p < 1100 ? C.drop2 : C.drop); if (p >= 1800) L.p(x, y0 + 1, C.drop2); }
else if (p < 2880) { const s = (p - 2600) / 280, y = M.round(y0 + (yc - y0) * s * s); L.p(x, y, C.drop); if (s > 0.3) L.p(x, y - 1, C.drop2); }
else if (p < 3000) L.p(x - 1, yc, C.drop).p(x + 1, yc, C.drop2).p(x, yc - 1, C.drop2);
else if (p < 3120) L.p(x - 2, yc - 1, C.drop2).p(x + 2, yc, C.drop2);
const q0 = (t + 4100) % 7300;
if (q0 < 900) {
const q = q0 / 900, r = 1 + q * 9, [px, py] = g.pud;
for (let a = 0; a < 40; a++) {
const an = a / 40 * M.PI * 2, xx = M.round(px - 2 + M.cos(an) * r), yy = M.round(py + M.sin(an) * r * 0.26);
if (xx < 0 || yy < 0 || xx >= L.w || yy >= L.h) continue;
L.p(xx, yy, dread_mix(get(L, xx, yy), dread_R.bile[9], 0.3 * (1 - q)));
}
}
}
function home_dread_ggeo(W, H) {
const M = Math, cx = W / 2, vy = M.round(H * 0.45), f = M.max(W * 0.48, H * 0.72);
const FL = 1.05, SP = 0.5, RIB = 2.6;
const zT = M.max(1.04, 0.92 * f / (cx - 0.085 * W)), R0x = zT - 0.15;
const TOR = [[-1, zT], [1, zT], [-1, zT + 2 * RIB], [1, zT + 2 * RIB], [-1, zT + 4 * RIB], [1, zT + 4 * RIB]];
const TY = -0.1, zL = zT;
return { W, H, cx, vy, f, FL, SP, RIB, R0: R0x, TOR, TY, proj: (X, Y, Z) => [cx + X / Z * f, vy + Y / Z * f], pud: [-0.46, Math.max(1.3, FL * f / (H - vy) * 1.05)] };
}
function home_dread_game(W, H) {
const g = home_dread_ggeo(W, H), I = home_dread_I, M = Math, hash = dread_hash, sqrt = M.sqrt, abs = M.abs, exp = M.exp;
const { cx, vy, f, FL, SP, RIB, R0, TOR, TY } = g;
const S = home_dread_buf(W, H, { K: [], G: [] });
const tl = TOR.map(([s, Z]) => ({ x: s * 0.88, y: TY, z: Z, k: Z < 3 ? 1 : 0.85 }));
const torch = (X, Y, Z, nx, ny, nz) => {
let s = 0;
for (const T of tl) {
const lx = T.x - X, ly = T.y - Y, lz = T.z - Z, d = sqrt(lx * lx + ly * ly + lz * lz) || 1;
const w = 0.15 + 0.85 * (nx * lx + ny * ly + nz * lz) / d;
if (w > 0) s += T.k / (1 + (d / 0.85) ** 2) * w;
}
return s;
};
const SKS = home_dread_SK, NROW = [-0.36, -0.17, -0.04, 0.15, 0.28, 0.47];
const zpx = (Z) => Z * Z / f; // world units along a wall per pixel, at depth Z
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, dx = (x + 0.5 - cx) / f, dy = (y + 0.5 - vy) / f;
let t = abs(dx) > 1e-6 ? 1 / abs(dx) : 1e9, surf = 0;
if (dy * t > FL) { t = FL / dy; surf = 2; }
else if (dy * t < -SP) { const a = dx * dx + dy * dy, b = 2 * dy * SP, c = SP * SP - 1; t = (-b + sqrt(b * b - 4 * a * c)) / (2 * a); surf = 1; }
const X = dx * t, Y = dy * t, Z = t;
if (Z > 30) { S.put(x, y, I.stone, 0, 0, 0, 1, 0, 0, 0, 0, 0); continue; }
let m = I.stone, alb = 0.85, nx = 0, ny = 0, nz = 0, gl = 0, skull = null;
const rz = ((Z - R0) % RIB + RIB) % RIB, rib = rz < 0.3 && Z > R0 - 0.1; // the ribs: a band across walls, vault and floor
const pxZ = zpx(Z), pxY = Z / f;
if (surf === 0) {
nx = X < 0 ? 1 : -1;
const ch = 0.125, row = M.floor((Y + 3) / ch), cy = (Y + 3) - row * ch;
const bl = 0.3 + 0.1 * hash(row, 1, 3), zo = Z + hash(row, 2, 3) * bl, bid = M.floor(zo / bl), bz = zo - bid * bl;
const jt = cy < pxY * 1.1 || bz < pxZ * 1.1;
alb = jt ? 0.3 : 0.62 + 0.4 * hash(bid, row, 3);
if (!jt && (cy < pxY * 2.1 || bz < pxZ * 2.1)) { alb *= 1.12; ny = cy < pxY * 2.1 ? -0.5 : 0; } // the blocks' top and near arrises
if (rib) { alb = 0.9; nz = rz < pxZ * 2 ? -0.85 : 0; if (rz < pxZ * 2) alb = 1.05; if (rz > 0.3 - pxZ * 1.2) alb = 0.35; }
else if (Z > 1.0) {
const span = RIB - 0.3, zz = rz - 0.3, slot = M.floor(zz / (span / 4)), sz = zz - slot * (span / 4), sl = span / 4;
for (let rr = 0; rr < 3; rr++) { const y0 = NROW[rr * 2], y1 = NROW[rr * 2 + 1];
if (Y > y0 - pxY && Y < y1 + pxY * 1.5 && sz > sl * 0.14 && sz < sl * 0.86) {
const seed = M.floor((Z - R0) / RIB) * 31 + slot * 7 + rr + (X < 0 ? 500 : 0);
if (Y > y1) { alb = 1.05; ny = -0.9; nx *= 0.3; break; } // the sill
if (Y < y0 + pxY) { alb = 0.35; break; } // the lintel's edge
alb = 0.16; dz: { }
const k = hash(seed, 4, 9);
if (Z > 2.6 && k < 0.38 && sz > sl * 0.35 && sz < sl * 0.65) { // a skull looking out
const u = (sz - sl * 0.35) / (sl * 0.3), v = (Y - (y1 - (y1 - y0) * 0.58)) / ((y1 - y0) * 0.58);
if (v >= 0) { const P = SKS[1], c = P[M.min(7, M.floor(v * 8))][M.min(7, M.floor((X < 0 ? u : 1 - u) * 8))]; if (c !== '.') skull = c; }
} else if (Z > 2.6 && k >= 0.38 && k < 0.62 && Y > y1 - (y1 - y0) * 0.3) { // bones laid along it
const bv = (Y - (y1 - (y1 - y0) * 0.3)) / ((y1 - y0) * 0.3);
if (bv > 0.4 || (sz < sl * 0.25 || sz > sl * 0.75)) skull = 'b';
}
break;
}
}
}
if (Y > FL - 0.08) alb *= 0.75;
} else if (surf === 2) {
ny = -1;
const row = M.floor(Z / 0.26), xo = X + (row & 1) * 0.18 + 3, fid = M.floor(xo / 0.36), fx = xo - fid * 0.36, fz = Z - row * 0.26;
const jt = fz < pxZ * 1.2 || fx < pxY * 1.1;
alb = jt ? 0.28 : 0.6 + 0.35 * hash(fid, row, 5);
const wn = M.sin(X * 3.1 + Z * 1.3) + M.sin(X * 7.3 - Z * 2.1 + 2) + M.sin(Z * 0.7 + 1.3);
if (wn > 1.2) { alb *= 0.7; gl = 1; } // wet: darker, and it shines where the light rakes it
if (abs(X) > 0.9) alb *= 0.65;
if (rib) alb *= 0.8;
} else {
const an = M.atan2(-(Y + SP), X), sid = M.floor(an / 0.1), ca = an - sid * 0.1;
const zo = Z + (sid & 1) * 0.17, bz = zo - M.floor(zo / 0.34) * 0.34;
const jt = ca * sqrt(X * X + (Y + SP) ** 2) < pxY * 1.1 || bz < pxZ * 1.2;
alb = jt ? 0.28 : 0.6 + 0.3 * hash(sid, M.floor(zo / 0.34), 9);
nx = -X; ny = -(Y + SP);
if (rib) { alb = 0.9; if (rz < pxZ * 2) { nz = -0.8; alb = 1.05; } if (rz > 0.3 - pxZ * 1.2) alb = 0.3; }
}
if (hash(x, y, 77) < 0.06) alb *= 0.7;
if (skull) { m = I.bone; alb = skull === 'd' ? 0 : skull === 'a' ? 0.6 : skull === 'b' ? 0.85 : skull === 'c' ? 0.7 : 0.5; ny = -0.3; nx *= 0.6; nz = -0.5; }
const nl = sqrt(nx * nx + ny * ny + nz * nz) || 1;
const lit = torch(X, Y, Z, nx / nl, ny / nl, nz / nl), fog = exp(-(Z - 1) / 7);
S.mat[i] = m; S.fx[i] = null; S.dz[i] = 0;
S.amb[i] = alb * 0.03 * fog;
S.wv[i] = alb * lit * 0.5 * fog * (gl ? 1.5 : 1);
S.gv[i] = alb * 0.06 * exp(-M.hypot(dx * 2.2, (dy - 0.12) * 3.2) * 6) * (Z > 9 ? 1 : 0);
if (skull === 'd') { S.amb[i] = 0; S.wv[i] *= 0.1; }
}
const [pX, pZ] = g.pud;
const [tx] = g.proj(tl[0].x, TY, tl[0].z), refl = [];
for (let y = vy; y < H; y++) for (let x = 0; x < cx; x++) {
const dx = (x + 0.5 - cx) / f, dy = (y + 0.5 - vy) / f; if (dy <= 0) continue;
const Z = FL / dy, X = dx * Z; if (X < -1) continue;
const e = M.min(((X - pX) / 0.2) ** 2 + ((Z - pZ) / 0.16) ** 2, ((X - pX - 0.17) / 0.13) ** 2 + ((Z - pZ - 0.06) / 0.11) ** 2); if (e > 1) continue;
const i = y * W + x;
S.mat[i] = I.stone; S.amb[i] = 0.01; S.wv[i] *= 0.3; S.gv[i] = 0; S.dz[i] = 0;
if ((y & 1) && hash(x >> 1, y, 4) > 0.45) { S.mat[i] = I.wax; S.amb[i] = 0; S.wv[i] = 0.2 * (1 - e * 0.7) * M.exp(-(((x + 0.5 - tx) / 14) ** 2)); } // the torches' light broken across it
}
const torches = [];
for (const T of tl) {
const [sx, sy] = g.proj(T.x, TY, T.z), sc = M.min(1.5, 1.5 / T.z);
if (sx < -4 || sx > W + 4) continue;
const hgt = M.max(2, M.round(9 * sc)), bx = M.round(sx), by = M.round(sy), side = T.x < 0 ? -1 : 1;
S.begin();
for (let j = 0; j < hgt; j++) {
const x = bx + M.round(-side * j * 0.3), y = by + j, head = j < M.max(1, M.round(3 * sc));
for (let k = 0; k < (head && sc > 0.8 ? 2 : 1); k++) {
if (head) S.emitW(x + k * -side, y, I.wood, 0.3 + 0.25 * (1 - j / 3), 0);
else S.emitW(x + k * -side, y, I.iron, (j < hgt * 0.55 ? 0.42 : 0.28), 0);
S.track(x + k * -side, y);
}
}
if (sc > 0.6) for (let j = M.round(hgt * 0.55); j <= hgt; j++) { const x = bx + side * M.round(2 * sc) + M.round(-side * j * 0.3), y = by + j; S.emitW(x, y, I.iron, 0.22, 0); S.track(x, y); }
S.outline(0.3);
torches.push({ x: bx, y: by - 1, sc, Z: T.z });
}
return { S, g, torches, base: home_dread_bake(S) };
}
function home_dread_gameFx(W, H, G0) {
const { S, base, torches, g } = G0, Mth = Math, C = dread_C, hash = dread_hash;
const KW = [0.92, 1.06];
let VW = null;
const get = (L, x, y) => L.g(x, y) || base.g(x, y);
const cols = [C.fl0, C.fl1, C.fl2, C.fl3, C.fl4];
return (t) => {
if (!VW) VW = KW.map(k => home_dread_vary(S, base, k, 1, 'w'));
const L = Layer(W, H);
const h = hash(Mth.floor(t / 170), 7, 3);
if (h < 0.22) home_dread_stamp(L, VW[0]); else if (h > 0.8) home_dread_stamp(L, VW[1]);
torches.forEach((T, n) => {
const fr = Mth.floor(hash(Mth.floor((t + n * 61) / 125), n, 41) * 3);
const big = T.sc > 0.9, mid = T.sc > 0.3;
const F0 = big ? home_dread_TORCH[fr] : mid ? [['.3.', '323', '.2.'], ['3..', '.3.', '323'], ['..3', '.3.', '323']][fr] : [['3'], ['2'], ['3']][fr];
const yb = T.y, fy = yb - F0.length + 1, mx = T.x + 0.5, my = yb - F0.length / 2, rr = big ? 8 : mid ? 3.5 : 1.5;
for (let y = Mth.floor(my - rr); y <= my + rr; y++) for (let x = Mth.floor(mx - rr); x <= mx + rr; x++) {
const dd = Mth.hypot(x + 0.5 - mx, (y + 0.5 - my) * 0.8); if (dd > rr || x < 0 || y < 0 || x >= W || y >= H) continue;
if (dd > rr * 0.6 && !dith(x, y)) continue;
L.p(x, y, dread_mix(get(L, x, y), C.halo, (dd < rr * 0.6 ? 0.22 : 0.12) * (big ? 1 : 0.6)));
}
const ox = Mth.floor(F0[0].length / 2);
F0.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') L.p(T.x - ox + i, fy + j, cols[Mth.min(4, +ch + (big ? 0 : 1))]); }));
});
const p = (t + 3000) % 9000;
const [px, py] = g.proj(g.pud[0] + 0.05, g.FL, g.pud[1]), x = Mth.round(px), yc = Mth.round(py);
if (p < 1500) {
const r = 1 + p / 1500 * 6, q = p / 1500;
for (let a = 0; a < 32; a++) {
const an = a / 32 * Mth.PI * 2, xx = Mth.round(x + Mth.cos(an) * r), yy = Mth.round(yc + Mth.sin(an) * r * 0.32);
if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
L.p(xx, yy, dread_mix(get(L, xx, yy), C.drop2, 0.32 * (1 - q)));
}
}
return L;
};
}
const home_dread_TORCH = [
['..4..', '..3..', '.33..', '.323.', '32123', '32023', '.212.', '..1..'],
['...4.', '..3..', '..33.', '.323.', '32123', '.2023', '.212.', '..1..'],
['.4...', '..3..', '.33..', '.3233', '3212.', '32023', '.212.', '..1..'],
];
function home_dread(W, H, where) {
if (where === 'game') { const G0 = home_dread_game(W, H); return { base: G0.base, fx: home_dread_gameFx(W, H, G0) }; }
const M0 = home_dread_menu(W, H);
return { base: M0.base, fx: home_dread_menuFx(W, H, M0) };
}
return { scene: scene_dread, door: typeof door_dread === 'function' ? door_dread : null, kit: typeof kit_dread === 'function' ? kit_dread : null, times: typeof dread_TIMES === 'object' ? dread_TIMES : null, home: typeof home_dread === 'function' ? home_dread : null };
},
