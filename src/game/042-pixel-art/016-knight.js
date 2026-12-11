knight: () => {
const knight_R = {
stone: ['#050406', '#09070a', '#0d0b0e', '#121013', '#181517', '#1f1a1b', '#272120', '#302824', '#3b3029', '#473a30', '#554536', '#65513e', '#776047', '#8a7051', '#9e815d'],
char: ['#040303', '#080505', '#0d0807', '#130c09', '#1a100c', '#22150f', '#2b1a12', '#352016', '#40271b', '#4c2e20', '#5a3726', '#69412d'],
raw: ['#1d120b', '#2c1b10', '#3d2616', '#50321d', '#644027', '#7a5032', '#90613e', '#a7744d'],
iron: ['#050507', '#09090c', '#0f0f13', '#15151a', '#1c1c22', '#24242b', '#2d2d35', '#373740', '#43434c', '#505059', '#5e5e67', '#6e6d74'],
rust: ['#0e0706', '#170b08', '#21100b', '#2b150e', '#361a11', '#422015', '#4e2619', '#5a2d1d', '#663422', '#723c27', '#7e452d', '#8a4e33'],
steel: ['#07080a', '#0b0c0f', '#101116', '#16171d', '#1c1e24', '#23252c', '#2b2d34', '#34363d', '#3e4047', '#494a50', '#55555a', '#626166', '#706e71', '#817d7e', '#948e8c', '#a8a09b'],
tab: ['#080405', '#0e0607', '#150909', '#1d0c0c', '#26100f', '#301412', '#3b1815', '#471d18', '#53221b', '#60281f', '#6e2e23', '#7c3528'],
cape: ['#040406', '#07070a', '#0b0b0f', '#0f0f15', '#14141b', '#1a1a22', '#21202a', '#282733', '#302e3b', '#393644'],
leather: ['#0a0705', '#110c09', '#1a120d', '#231912', '#2e2017', '#39281c', '#453022', '#523929'],
gold: ['#1a1208', '#2b1f0d', '#412f13', '#5a4119', '#745520', '#8f6a28', '#aa8033', '#c49841', '#dbb258', '#ecca78', '#f8e2a4'],
bone: ['#110e0b', '#1b1712', '#262019', '#322a20', '#3f3628', '#4e4331', '#5e513b', '#706146', '#837252', '#97845f', '#ab976d', '#bfaa7d', '#d1bd8f', '#e0cea3'],
wax: ['#1b150e', '#2a2116', '#3a2e1e', '#4c3d28', '#5f4d33', '#735e3e', '#88704a', '#9d8357', '#b29665', '#c6a975', '#d7bb87', '#e5cc9c', '#f0dcb3'],
tile: ['#2a251d', '#3d362a', '#544a3a', '#6c604b', '#85775d', '#9d8e70', '#b4a482', '#c8b894', '#d8c9a6'],
fire: ['#1c0905', '#310e06', '#4c1607', '#6d220a', '#91330e', '#b44a15', '#d26a1e', '#e98c30', '#f7b250', '#ffd889', '#fff3cf'],
glow: ['#0b1007', '#141d0b', '#212f10', '#334616', '#4b621e', '#6a8028', '#8fa036', '#b4bf55', '#d6dc7e', '#eef0b0'],
cold: ['#07080b', '#0b0d11', '#101318', '#161a20', '#1d2229', '#252b33', '#2e353e', '#38404a', '#434c57'],
scale: ['#0b0607', '#150a0a', '#210f0e', '#2e1512', '#3c1b15', '#4b2318', '#5b2c1c', '#6c3620', '#7d4226'],
hst: ['#040406', '#07080c', '#0a0c11', '#0e1117', '#13161c', '#181b22', '#1e2027', '#24252b', '#2b2b2f', '#333132', '#3c3835', '#46403a', '#514940', '#5d5348', '#6b5f52', '#7b6c5d'],
mud: ['#050506', '#08090b', '#0c0d10', '#101215', '#15171a', '#1b1c1f', '#222225', '#2a292a'],
cloth: ['#070405', '#0d0708', '#140a0a', '#1c0e0d', '#251210', '#2f1713', '#3a1c16', '#45221a'],
wood: ['#080605', '#0e0a08', '#150f0b', '#1d150f', '#261b13', '#302217', '#3b2a1c', '#473322'],
};
const knight_C = { void: '#040304', ink: '#070506', wick: '#140c08', halo: '#ffb24a', fl: ['#fffbe8', '#ffeaa6', '#ffc65a', '#f2902e', '#b8501a'], tileInk: '#231c2c' };
const knight_M = Math; // (the global Math is slow to reach from a script in the test harness, so the hot code goes through this)
const knight_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const knight_bay = function (x, y) { return (knight_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16; };
const knight_q = function (ramp, v, x, y, d = 0) {
const n = ramp.length - 1;
let f = v * n;
if (d) f += (knight_bay(x, y) - 0.5) * d;
return ramp[knight_M.max(0, knight_M.min(n, knight_M.round(f)))];
};
const knight_hash = function (x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = knight_M.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const knight_MM = new Map(); // a -> b -> t -> the mix (no key strings made per call)
const knight_mix = function (a, b, t) {
let m1 = knight_MM.get(a); if (m1 === undefined) { if (knight_MM.size > 6000) knight_MM.clear(); m1 = new Map(); knight_MM.set(a, m1); }
let m2 = m1.get(b); if (m2 === undefined) { m2 = new Map(); m1.set(b, m2); }
let v = m2.get(t); if (v === undefined) { v = mix(a, b, t); m2.set(t, v); }
return v;
};
const knight_cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const knight_lit = function (ramp, v, f, x, y, d = 0.5, fk = 0.72) {
const n = ramp.length - 1, b = (knight_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16 - 0.5;
let ci = knight_M.round(v * n + b * d); ci = ci < 0 ? 0 : ci > n ? n : ci;
if (!(f > 0.008)) return ramp[ci];
let s = knight_M.round(knight_M.min(1, f / knight_M.max(v, 0.001)) * 3 + b * 0.9); s = s < 0 ? 0 : s > 3 ? 3 : s;
if (!s) return ramp[ci];
let fi = knight_M.round(knight_M.min(1, v * 1.05) * 10 + b * 0.6); fi = fi < 0 ? 0 : fi > 10 ? 10 : fi;
const T = ramp.T || (ramp.T = []), k = knight_M.round(fk * 100), tk = T[k] || (T[k] = []), key = (ci * 4 + s) * 11 + fi;
let c = tk[key];
if (c === undefined) c = tk[key] = mix(ramp[ci], knight_R.fire[fi], s / 3 * fk);
return c;
};
const knight_inPoly = function (P, x, y) {
let c = false;
for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
const xi = P[i][0], yi = P[i][1], xj = P[j][0], yj = P[j][1];
if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
}
return c;
};
const knight_segD = function (P, x, y) {
let best = 1e9;
for (let i = 0; i + 1 < P.length; i++) {
const ax = P[i][0], ay = P[i][1], dx = P[i + 1][0] - ax, dy = P[i + 1][1] - ay;
const t = knight_M.max(0, knight_M.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
best = knight_M.min(best, knight_M.hypot(x - ax - t * dx, y - ay - t * dy));
}
return best;
};
const knight_box = function (L) {
const d = L.d, w = L.w; let x0 = w, x1 = -1, y0 = -1, y1 = -1;
for (let i = 0; i < d.length; i++) if (d[i]) { const y = (i / w) | 0, x = i - y * w; if (y0 < 0) y0 = y; y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
return y0 < 0 ? null : [x0, y0, x1, y1];
};
const knight_outline = function (L, k, ink) {
const b = L.box || knight_box(L); if (!b) return L;
const w = L.w, h = L.h, d = L.d, add = [];
const X0 = knight_M.max(0, b[0] - 1), X1 = knight_M.min(w - 1, b[2] + 1), Y0 = knight_M.max(0, b[1] - 1), Y1 = knight_M.min(h - 1, b[3] + 1);
for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
const i = y * w + x; if (d[i]) continue;
const n = (y > 0 ? d[i - w] : null) || (x > 0 ? d[i - 1] : null) || (x < w - 1 ? d[i + 1] : null) || (y < h - 1 ? d[i + w] : null);
if (n) add.push(i, knight_mix(n, ink, k));
}
for (let j = 0; j < add.length; j += 2) d[add[j]] = add[j + 1];
L.ol = add;
return L;
};
const knight_put = function (L, S) { const b = S.box || knight_box(S); if (!b) return; for (let y = b[1]; y <= b[3]; y++) for (let x = b[0]; x <= b[2]; x++) { const i = y * L.w + x, c = S.d[i]; if (c) L.d[i] = c; } };
const knight_shift = function (L, dx, dy, clip = 1e9) {
if (!dx && !dy && clip >= L.h) return L;
const D = Layer(L.w, L.h), b = knight_box(L); if (!b) return D;
for (let y = b[1]; y <= b[3]; y++) { const ty = y + dy; if (ty < 0 || ty >= L.h || ty > clip) continue; for (let x = b[0]; x <= b[2]; x++) { const c = L.d[y * L.w + x], tx = x + dx; if (c && tx >= 0 && tx < L.w) D.d[ty * L.w + tx] = c; } }
return D;
};
const knight_PARTS = new Map();
const knight_part = function (G, key, fn) {
const k = G.W + '|' + key; let v = knight_PARTS.get(k);
if (!v) { if (knight_PARTS.size > 900) knight_PARTS.clear(); v = fn(); knight_PARTS.set(k, v); }
return v;
};
const knight_H = {
f: 296, E: 1.6, AY: 80, CZE: -1.0, VYE: 88, // focal length (px), eye height, the row his feet stand on from z 0 in the walk; the last frame's eye (drawn back) and horizon row
HW: 4.4, HC: 11, // the hall's half width and its ceiling
ZB: 9.4, NS: 4, SR: 0.2, SD: 0.4, LH: 0.8, // the flight: first riser, steps, rise, going; the landing's height
ZG: 14.5, ZK: 12, // the gate (the hall's end wall), where he stands
TZ: [12.4, 8.4, 3.4, -1.6, -6.6, -11.6, -16.6, -21.6, -26.6, -31.6], TY: 1.55, // torches along both walls (by the steps 4 m apart, then 5); their height
DT: [0.95, 0.86, 10.95], // the torch dropped on the landing before him: where its flame is
KU: 21.1, // his drawing's units per metre (he stands KH / KU, some 4.2 m)
KH: 89, // his height in units
};
const knight_geom = function (W, H, cz = 0, vy0 = null) {
const C = knight_H, cx = knight_M.round(W / 2), ky = 0, vy = vy0 != null ? vy0 : C.AY - C.f * (C.E - C.LH) / C.ZK;
return { W, H, cx, cz, vy, ky, f: C.f, E: C.E };
};
const knight_pil = function (z) { if (z > 5.9) return z > 10.4 ? z - 12.4 : z - 8.4; const q = z - 3.4; return q - 5 * knight_M.round(q / 5); };
const knight_proj = function (G, X, Y, Z) { const zr = Z - G.cz, s = G.f / zr; return [G.cx + X * s, G.vy - (Y - G.E) * s, s]; };
const knight_floorY = function (z) { const C = knight_H; if (z < C.ZB) return 0; const i = knight_M.floor((z - C.ZB) / C.SD); return i >= C.NS - 1 ? C.LH : (i + 1) * C.SR; };
const knight_LIT = { tor: knight_H.TZ.map(() => 1), drop: 1, gate: 1, amb: 1 };
const knight_lights = function (Ls) {
const C = knight_H, out = [];
C.TZ.forEach((z, i) => {
const k = Ls.tor[i]; if (k <= 0.01) return;
for (const s of [-1, 1]) { out.push([s * (C.HW - 0.32), C.TY + 0.32, z, k * 1.5, 1.0, 3.1, 0]); out.push([s * (C.HW - 0.5), 0.25, z, k * 0.8, 1.0, 2.7, 1]); }
});
if (Ls.drop > 0.01) out.push([C.DT[0], C.DT[1], C.DT[2], Ls.drop * 1.5, 0.85, 2.9, 2]);
if (Ls.gate > 0.01) {
for (const gx of [-2.3, -1.15, 0, 1.15, 2.3]) out.push([gx, C.LH + 0.05, C.ZG - 0.18, Ls.gate * 0.5, 0.55, 1.7, 3]); // the line of fire under the leaves
out.push([0, C.LH + 1.7, C.ZG - 0.3, Ls.gate * 0.8, 1.4, 3.6, 3]); // the seam
}
return out;
};
const knight_fall = function (Lt, d2) { const e = Lt[5] * Lt[5]; if (d2 >= e) return 0; const a = 1 - d2 / e; return Lt[3] * a * a / (1 + d2 / (Lt[4] * Lt[4])); };
const knight_inShadow = function (px, py, pz, lx, ly, lz) {
const C = knight_H; if ((pz - C.ZK) * (lz - C.ZK) >= 0) return false;
const t = (C.ZK - pz) / (lz - pz), X = px + (lx - px) * t, h = py + (ly - py) * t - C.LH;
const hh = h * 3.08 / (C.KH / C.KU); if (hh < 0 || hh > 3.08) return false;
const hw = (hh < 2.35 ? 0.8 + (2.35 - hh) * 0.22 : hh < 2.62 ? 0.95 : 0.29 * knight_M.min(1, (3.08 - hh) / 0.25)) * 1.17;
return knight_M.abs(X) < hw;
};
const knight_vnoise = function (x, z, g, s) {
const X = x / g, Z = z / g, ix = knight_M.floor(X), iz = knight_M.floor(Z), fx = X - ix, fz = Z - iz, h = knight_hash;
const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
const a = h(ix, iz, s), b = h(ix + 1, iz, s), c = h(ix, iz + 1, s), d = h(ix + 1, iz + 1, s);
return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
const knight_TX = { ramp: null, alb: 1, nx: 0, ny: 0, nz: 0, em: 0, glow: 0, wet: 0 };
const knight_wallTex = function (T, z, Y, ps) {
const C = knight_H, R = knight_R, hash = knight_hash, lw = knight_M.max(0.035, ps * 0.9);
T.ramp = R.hst; T.nx = 0; T.ny = 0; T.nz = 0; T.em = 0; T.glow = 0; T.wet = 0;
const pz = knight_pil(z), apz = knight_M.abs(pz);
const soot = 1 - 0.45 * knight_cl((Y - 2.5) / 2) - 0.6 * knight_M.exp(-(pz * pz) / 0.16) * knight_cl((Y - C.TY - 0.3) / 0.9);
const damp = Y < 1.7 && hash(knight_M.floor(z / 0.19), 0, 72) > 0.6 ? 1 - 0.32 * knight_cl((1.7 - Y) / 1.1) : 1;
if (Y < 0.46) { // the plinth: a course of long dressed blocks, its top edge rounded over and lit
const bi = knight_M.floor((z + 0.3) / 1.7), bu = (z + 0.3) - bi * 1.7;
T.alb = bu < lw ? 0.3 : (0.58 + 0.12 * hash(bi, 3, 21)) * damp;
if (Y > 0.46 - lw * 1.6) { T.alb = 0.95; T.ny = 0.7; }
T.wet = Y < 0.12 ? 0.5 : 0;
return;
}
if (apz < 0.6) { // a pilaster: dressed courses, its near side face turned to us
const cr = knight_M.floor(Y / 0.62), cu = Y - cr * 0.62;
if (pz < -0.46) { T.alb = 0.75; T.nz = -1.6; } // the near side face (faces back down the hall)
else T.alb = 0.82 + 0.1 * hash(cr, knight_M.round(z), 23);
if (cu < lw || apz > 0.6 - lw) T.alb = 0.32;
else if (cu > 0.62 - lw * 1.5 && pz > -0.46) T.ny = 0.5;
if (hash(knight_M.floor(z / 0.08), knight_M.floor(Y / 0.08), 24) < 0.05) T.alb *= 0.7;
T.alb *= soot * damp;
return;
}
const cr = knight_M.floor(Y / 0.58), cu = Y - cr * 0.58, off = hash(cr, 9, 25) * 1.4, zz = z + off;
const bl = 0.95 + 0.4 * hash(cr, knight_M.floor(zz / 1.35), 26), bi = knight_M.floor(zz / bl), bu = zz - bi * bl;
if (cu < lw || bu < lw) { T.alb = 0.26; return; }
T.alb = 0.52 + 0.3 * hash(bi, cr, 27);
if (cu > 0.58 - lw * 1.6) T.ny = 0.45; else if (cu < lw * 2.2) T.ny = -0.35;
if (bu < lw * 2.2) T.nz = 0.35; else if (bu > bl - lw * 1.8) T.nz = -0.35;
if (hash(knight_M.floor(z / 0.07), knight_M.floor(Y / 0.07), 28) < 0.07) T.alb *= 0.7;
T.alb *= soot * damp;
};
const knight_ceilTex = function (T, x, z, ps) {
const C = knight_H, R = knight_R, hash = knight_hash, lw = knight_M.max(0.04, ps);
T.ramp = R.hst; T.nx = 0; T.ny = 0; T.nz = 0; T.em = 0; T.glow = 0; T.wet = 0;
const pz = knight_pil(z);
if (knight_M.abs(pz) < 0.42) { T.alb = knight_M.abs(pz) > 0.42 - lw ? 0.25 : 0.55; if (pz < -0.3) T.nz = -1; return; }
const bi = knight_M.floor((x + 9) / 1.1), bj = knight_M.floor(z / 0.7);
T.alb = ((x + 9) % 1.1 < lw || z - bj * 0.7 < lw) ? 0.18 : 0.3 + 0.16 * hash(bi, bj, 29);
};
const knight_floorTex = function (T, x, z, ps) {
const R = knight_R, hash = knight_hash, lw = knight_M.max(0.035, ps * 0.9);
T.ramp = R.hst; T.nx = 0; T.ny = 0; T.nz = 0; T.em = 0; T.glow = 0;
const wn = knight_vnoise(x, z, 0.7, 35);
T.wet = knight_cl((wn - 0.45) / 0.12);
const cr = knight_M.floor(z / 1.05), cu = z - cr * 1.05, off = hash(cr, 4, 31) * 1.2, xx = x + 20 + off;
const fw = 1.1 + 0.3 * hash(cr, 2, 32), fi = knight_M.floor(xx / fw), fu = xx - fi * fw;
if (cu < lw || fu < lw) { T.alb = 0.22; T.wet = knight_M.max(T.wet, 0.6); return; }
T.alb = (0.46 + 0.22 * hash(fi, cr, 33)) * (1 - 0.3 * T.wet);
if (cu < lw * 2) T.nz = 0.4; // the near lip of each flag
if (hash(knight_M.floor(x / 0.09), knight_M.floor(z / 0.09), 34) < 0.08) T.alb *= 0.7;
};
const knight_stepTex = function (T, x, Y, z, ps, riser, i) {
const C = knight_H, R = knight_R, hash = knight_hash, lw = knight_M.max(0.03, ps * 0.9);
T.ramp = R.hst; T.nx = 0; T.ny = 0; T.nz = 0; T.em = 0; T.glow = 0; T.wet = 0;
if (riser) {
const xx = x + 20 + i * 0.55, bi = knight_M.floor(xx / 1.3), bu = xx - bi * 1.3, top = (i + 1) * C.SR;
T.alb = bu < lw ? 0.25 : 0.5 + 0.14 * hash(bi, i, 35);
if (top - Y < lw * 1.3) { T.alb = 1.2; T.ny = 1.6; T.glow = 0.3 * knight_M.exp(-(C.ZG - z) / 4); } // the nosing's rounded front, catching the light from above
else if (top - Y < lw * 2.6) T.alb = 0.22; // the shadow under it
if (Y - i * C.SR < lw) T.alb = 0.2;
return;
}
const z0 = C.ZB + i * C.SD;
if (i < C.NS - 1 || z < z0 + 0.5) {
if (z - z0 < knight_M.max(0.06, ps * 1.2)) { T.alb = 1.35; T.ny = 0.4; T.nz = -0.5; T.glow = 0.5 * knight_M.exp(-(C.ZG - z) / 4); return; } // the nosing: a lit lip, the gate's fire along it
const xx = x + 20 + i * 0.7, bi = knight_M.floor(xx / 1.25);
T.alb = xx - bi * 1.25 < lw ? 0.3 : 0.64 + 0.16 * hash(bi, i, 36) - 0.12 * (z - z0) / C.SD;
T.wet = knight_vnoise(x, i, 0.6, 37) > 0.62 ? 0.5 : 0;
T.glow = 0.14 * knight_M.exp(-(C.ZG - z) / 3); // the gate's fire across the treads
return;
}
if (z > C.ZG - 0.42) { T.alb = z < C.ZG - 0.42 + lw ? 0.3 : 0.85; if (z > C.ZG - 0.42 + lw && z < C.ZG - 0.42 + lw * 2.5) T.nz = -0.8; return; }
const cr = knight_M.floor((z - z0) / 1.15), xx = x + 20 + cr * 0.6, bi = knight_M.floor(xx / 1.45);
if ((z - z0) - cr * 1.15 < lw || xx - bi * 1.45 < lw) { T.alb = 0.26; return; }
T.alb = 0.56 + 0.18 * hash(bi, cr, 37);
T.wet = knight_cl((knight_vnoise(x, z, 0.7, 38) - 0.5) / 0.1) * 0.8;
T.glow = 0.2 * knight_M.exp(-(C.ZG - z) / 2.2) * knight_M.exp(-(x * x) / 12);
if (hash(knight_M.floor(x / 0.08), knight_M.floor(z / 0.08), 38) < 0.07) T.alb *= 0.72;
};
const knight_RO = 3.0, knight_YS = 4.4, knight_RT = 0.8; // the opening's half width, where the arch springs, the ring's depth
const knight_GOUGE = [[[-2.62, 2.42], [-2.42, 1.9], [-2.25, 1.42], [-2.16, 1.0]], [[-2.32, 2.5], [-2.1, 1.95], [-1.94, 1.45], [-1.86, 1.08]], [[-2.02, 2.38], [-1.82, 1.9], [-1.66, 1.5], [-1.6, 1.2]]];
const knight_KNOCK = { x: 1.85, y: 2.78, r: 0.36 };
const knight_ironFire = function (ax, h, nx, ny) {
return 0.75 * knight_M.exp(-ax / 1.2) * knight_M.max(0.12, nx) + 0.6 * knight_M.exp(-h / 0.8) * knight_M.max(0.1, -ny) + 0.06;
};
const knight_gateTex = function (T, gx, gy, ps) {
const C = knight_H, R = knight_R, hash = knight_hash, ax = knight_M.abs(gx), sd = gx < 0 ? -1 : 1, Lh = C.LH, h = gy - Lh;
const Ro = knight_RO, Ys = knight_YS, RT = knight_RT, lw = knight_M.max(0.03, ps * 0.85);
T.nx = 0; T.ny = 0; T.nz = 0; T.em = 0; T.glow = 0; T.wet = 0;
const r = knight_M.hypot(gx, gy - Ys);
const open = ax < Ro && (gy < Ys || r < Ro);
if (!open) {
T.ramp = R.hst;
const inRing = gy >= Ys ? r < Ro + RT : ax < Ro + RT;
if (inRing) {
const de = gy >= Ys ? r - Ro : ax - Ro;
T.glow = 0.35 * knight_M.exp(-de / 0.22) * (0.4 + 0.6 * knight_M.exp(-h / 2.2));
if (gy >= Ys) { // the voussoirs: radial joints, a keystone at the crown
const a = knight_M.atan2(gy - Ys, gx), n = 17, k = (a / knight_M.PI) * n, ki = knight_M.floor(k), ku = (k - ki) * (knight_M.PI * r / n);
if (ku < lw || de < lw || de > RT - lw) { T.alb = 0.28; return; }
T.alb = 0.8 + 0.14 * hash(ki, 1, 41);
if (de < lw * 2.5) { T.ny = -0.5; T.alb = 1.0; } // the intrados' arris, toward the fire
else if (de > RT - lw * 2.5) { T.ny = 0.5; T.alb = 0.95; }
return;
}
if (gy > Ys - 0.24) { T.alb = gy > Ys - 0.24 + lw * 1.5 ? 1.0 : 0.3; T.ny = gy > Ys - 0.1 ? 0.7 : 0; return; }
const cr = knight_M.floor(h / 0.5), cu = h - cr * 0.5, long = cr % 2 === 0, de2 = ax - Ro;
if (cu < lw || de2 < lw || (!long && de2 > RT * 0.6 && de2 < RT * 0.6 + lw)) { T.alb = 0.28; return; }
T.alb = 0.8 + 0.12 * hash(cr, sd, 42);
if (de2 < lw * 2.5) { T.nx = -sd * 0.6; T.alb = 1.0; }
return;
}
const cr = knight_M.floor(gy / 0.58), cu = gy - cr * 0.58, xx = gx + 20 + hash(cr, 3, 43) * 1.3, bi = knight_M.floor(xx / 1.2);
T.alb = (cu < lw || xx - bi * 1.2 < lw ? 0.26 : 0.5 + 0.28 * hash(bi, cr, 44)) * (1 - 0.4 * knight_cl((gy - 3) / 2));
return;
}
if (h < knight_M.max(0.06, ps * 1.1)) { let k = 0.7 + 0.25 * knight_M.exp(-ax / 1.6) + 0.1 * hash(knight_M.floor(gx / 0.1), 3, 45); if (hash(knight_M.floor(gx / 0.32), 5, 46) < 0.2) k *= 0.6; T.em = k; return; }
const de = gy >= Ys ? Ro - r : Ro - ax;
if (ax < knight_M.max(0.045, ps * 0.6)) { T.em = 0.97 - 0.04 * h; return; }
if (de < knight_M.max(0.022, ps * 0.5)) { T.em = 0.35 + 0.4 * knight_M.exp(-h / 1.4); return; }
T.glow = 0.55 * knight_M.exp(-(ax * ax) / 0.5) * (0.35 + 0.65 * knight_M.exp(-h / 3)) + 0.6 * knight_M.exp(-ax / 0.16) + 0.55 * knight_M.exp(-h / 0.2) + 0.3 * knight_M.exp(-de / 0.12) * (0.3 + 0.7 * knight_M.exp(-h / 1.6));
let gd = 9; if (gx < -1.4 && gx > -2.8 && gy < 2.7) for (let j = 0; j < 3; j++) gd = knight_M.min(gd, knight_segD(knight_GOUGE[j], gx, gy));
if (gd < knight_M.max(0.045, ps * 0.6)) {
const mid = knight_segD(knight_GOUGE[1], gx, gy) < knight_M.max(0.045, ps * 0.6);
if (mid && gy < 1.55 && knight_M.sin(gy * 40) > -0.3) { T.em = 0.25 + 0.2 * knight_M.exp(-(gy - 1.1) / 0.3); return; }
T.ramp = R.char; T.alb = 0.15; return;
}
if (gd < 0.12) T.glow += 0.18 * knight_M.exp(-gd / 0.05) * (gy < 2.0 ? 1 : 0.2);
const KN = knight_KNOCK, mx = sd * KN.x, my = KN.y, nearK = knight_M.abs(ax - KN.x) < 0.55 && gy > my - 1.0 && gy < my + 0.5;
const rx = gx - mx, ry = gy - (my - 0.5), rr = nearK ? knight_M.hypot(rx, ry) : 9;
if (nearK && knight_M.abs(rr - KN.r) < knight_M.max(0.055, ps * 0.7)) {
T.ramp = R.iron; const nx = rx / rr, ny = ry / rr, inner = rr < KN.r;
T.alb = inner ? 0.75 : 1.15; T.nx = nx * 0.8; T.ny = ny * 0.8;
T.glow = knight_ironFire(ax, h, -sd * nx * (inner ? -1 : 1), ny * (inner ? -1 : 1));
if (!inner && ny < -0.5) T.alb = 1.35; // its underside, over the fire
return;
}
if (nearK && rr < KN.r + 0.1 && rr > KN.r - 0.1 && ry < -KN.r + 0.12 && knight_M.abs(rx) < 0.1) { T.ramp = R.char; T.alb = 0.1; return; } // the scuffed shadow it has worn
if (nearK) {
const u = (gx - mx) * sd, v = gy - my; // the mask: a broad snouted head, horns sweeping up from its brow
const head = (u * u) / (0.28 * 0.28) + (v * v) / (0.26 * 0.26) < 1 && v > -0.28;
const snout = knight_M.abs(u) < 0.14 && v < -0.05 && v > -0.4;
const horn = (v > 0.1 && v < 0.1 + 0.3 && knight_M.abs(knight_M.abs(u) - (0.2 + (v - 0.1) * 0.55)) < 0.06 * (1 - (v - 0.1) / 0.3) + 0.012);
if (head || snout || horn) {
T.ramp = R.iron; T.alb = 0.95;
const nx = u / 0.4 * 0.6, ny = v / 0.4 * 0.5;
T.nx = nx * sd; T.ny = ny;
if (horn) { T.alb = 1.15; T.ny = 0.4; }
if (knight_M.abs(v - 0.05) < knight_M.max(0.035, ps * 0.6) && knight_M.abs(u) > 0.06 && knight_M.abs(u) < 0.19) { T.alb = 0.2; T.ny = 0; } // the brow's shadowed sockets
if (knight_M.abs(v - 0.09) < knight_M.max(0.025, ps * 0.5) && knight_M.abs(u) < 0.23) { T.alb = 1.3; T.ny = 0.8; } // the brow ridge
if (snout && v < -0.28) { T.alb = 0.65; T.ny = -0.4; }
T.glow = knight_ironFire(ax, h, -nx * 0.8 + 0.2, T.ny);
return;
}
}
for (const [s0, s1] of [[1.3, 1.52], [3.15, 3.37], [5.0, 5.22], [6.85, 7.07]]) {
if (gy < s0 || gy > s1) continue;
const mid = (s0 + s1) / 2, hw2 = (s1 - s0) / 2, tip = 0.4;
if (ax < tip - hw2) continue;
if (ax < tip && knight_M.hypot(ax - tip, gy - mid) > hw2) continue;
T.ramp = R.iron; T.alb = 0.95; let ny = (gy - mid) / hw2 * 0.6, nx = ax < tip + 0.02 ? 0.6 : 0;
if (gy > s1 - lw * 1.3) { T.alb = 1.2; ny = 0.8; } else if (gy < s0 + lw * 1.3) { T.alb = 1.1; ny = -0.8; }
for (const bx of [0.7, 1.4, 2.15, 2.75]) { const br = knight_M.hypot(ax - bx, gy - mid); if (br < 0.085) { T.alb = 1.25; nx = -(ax - bx) / 0.085 * 0.8; ny = (gy - mid) / 0.085 * 0.8; } }
T.nx = -nx * sd; T.ny = ny;
T.glow = knight_ironFire(ax, h, nx, ny);
if (hash(knight_M.floor(gx / 0.06), knight_M.floor(gy / 0.06), 47) < 0.12) { T.ramp = R.rust; T.alb = 0.8; }
return;
}
if (h < 0.28) { T.ramp = R.iron; const top = h > 0.28 - lw * 1.3; T.alb = top ? 1.15 : 0.75; T.ny = top ? 0.8 : 0; const rv = (ax % 0.5); if (knight_M.abs(rv - 0.25) < 0.03 && knight_M.abs(h - 0.14) < 0.03) T.alb = 1.3; T.glow = knight_ironFire(ax, h, 0.2, -0.4) * 0.6; return; }
const pw = 0.33, pi = knight_M.floor(ax / pw), pu = ax - pi * pw;
T.ramp = R.char;
if (pu < lw) { T.alb = 0.12; if (h < 0.7) T.em = 0.14 * knight_M.exp(-h / 0.3); return; }
T.nx = (pu / pw - 0.5) * 0.7 * sd;
let alb = 0.75 + 0.3 * hash(pi, sd, 48);
alb *= 0.85 + 0.15 * knight_M.sin(gy * 23 + hash(pi, 2, 49) * 9);
alb *= 1 - 0.5 * knight_M.exp(-h / 0.6) - 0.3 * knight_M.exp(-ax / 0.3);
T.alb = alb;
};
const knight_gateHaze = function (gx, h) {
const ax = knight_M.abs(gx), top = knight_YS + knight_RO - knight_H.LH - 0.3; // (it hangs in the arch, not above it)
return (h > top ? knight_M.exp(-(h - top) / 0.5) : 1) * (0.34 * knight_M.exp(-(ax * ax) / 2.4) * (0.5 + 0.5 * knight_M.exp(-h / 2.6)) + 0.24 * knight_M.exp(-(ax * ax) / 0.3) + 0.16 * knight_M.exp(-h / 0.45) * knight_M.exp(-(ax * ax) / 9));
};
const knight_CDIR = (() => { const v = [0.3, 0.75, -0.6], n = knight_M.hypot(...v); return v.map(a => a / n); })();
const knight_mirrors = function (G, Ls) {
const C = knight_H, out = [];
const add = (X, Y, Z, k) => { const zr = Z - G.cz; if (zr < 0.6 || k <= 0.01) return; const s = G.f / zr, x = G.cx + X * s, y = G.vy + (Y + G.E) * s; out.push(x, y, knight_M.max(0.8, 0.09 * s), knight_M.max(2.5, 0.75 * s), k); };
C.TZ.forEach((z, i) => { for (const s of [-1, 1]) add(s * (C.HW - 0.32), C.TY + 0.32, z, Ls.tor[i]); });
return out;
};
const knight_hall = function (G, Ls) {
const C = knight_H, W = G.W, H = G.H, L = Layer(W, H), d = L.d, f = G.f, cx = G.cx, vy = G.vy, E = G.E, cz = G.cz;
const R = knight_R, lit = knight_lit, q = knight_q, shadow = knight_inShadow, T = knight_TX, CD = knight_CDIR, M = knight_M;
const wallT = knight_wallTex, ceilT = knight_ceilTex, floorT = knight_floorTex, stepT = knight_stepTex, gateT = knight_gateTex, decal = knight_decalAt, haze = knight_gateHaze;
const lights = knight_lights(Ls), MI = knight_mirrors(G, Ls), nMI = MI.length;
const Z0 = M.floor(cz) - 1, NB = M.ceil(C.ZG + 1 - Z0), BK = [];
for (let b = 0; b < NB; b++) { const z0 = Z0 + b, z1 = z0 + 1; for (const sd of [-1, 1]) BK.push(lights.filter(l => l[2] + l[5] > z0 && l[2] - l[5] < z1 && l[0] * sd + l[5] > 0)); }
const amb = Ls.amb, gk = Ls.gate, HW = C.HW, ZB = C.ZB, NS = C.NS, SR = C.SR, SD = C.SD, LH = C.LH, ZK = C.ZK;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dx = (x + 0.5 - cx) / f, dy = -(y + 0.5 - vy) / f;
let t = C.ZG - cz, kind = 0, step = 0;
if (dx !== 0) { const tw = HW / (dx < 0 ? -dx : dx); if (tw < t) { t = tw; kind = dx < 0 ? 1 : 2; } }
if (dy > 0) { const tc = (C.HC - E) / dy; if (tc < t) { t = tc; kind = 3; } }
else if (dy < 0) {
let tf = -E / dy, k2 = 4;
if (cz + tf >= ZB) {
for (let i = 0; i < NS; i++) {
const zr = ZB + i * SD, top = (i + 1) * SR, tr = zr - cz;
if (E + dy * tr < top) { tf = tr; k2 = 5; step = i; break; }
const tt = (top - E) / dy;
if (i === NS - 1 || cz + tt < zr + SD) { tf = tt; k2 = 6; step = i; break; }
}
}
if (tf < t) { t = tf; kind = k2; }
}
const px = dx * t, py = E + dy * t, pz = cz + t, ps = t / f;
let nx = 0, ny = 0, nz = 0;
if (kind === 0) { gateT(T, px, py, ps); nz = -1; }
else if (kind === 1 || kind === 2) { wallT(T, pz, py, ps); nx = kind === 1 ? 1 : -1; }
else if (kind === 3) { ceilT(T, px, pz, ps); ny = -1; }
else if (kind === 4) { floorT(T, px, pz, ps); ny = 1; decal(T, px, pz, ps); }
else if (kind === 5) { stepT(T, px, py, pz, ps, true, step); nz = -1; }
else { stepT(T, px, py, pz, ps, false, step); ny = 1; decal(T, px, pz, ps); }
const i = y * W + x;
if (T.em > 0) { d[i] = q(R.fire, T.em * (0.35 + 0.65 * gk), x, y, 0.5); continue; }
nx += T.nx; ny += T.ny; nz += T.nz;
const nn = M.sqrt(nx * nx + ny * ny + nz * nz); nx /= nn; ny /= nn; nz /= nn;
let vf = 0;
const Bk = BK[M.max(0, M.min(NB - 1, M.floor(pz - Z0))) * 2 + (px < 0 ? 0 : 1)], near = pz > ZB - 0.6 && px < 4 && px > -4;
for (let j = 0; j < Bk.length; j++) {
const Lt = Bk[j], lx = Lt[0] - px, ly = Lt[1] - py, lz = Lt[2] - pz, d2 = lx * lx + ly * ly + lz * lz, e2 = Lt[5] * Lt[5];
if (d2 >= e2) continue;
const dd = M.sqrt(d2), dot = (nx * lx + ny * ly + nz * lz) / dd; if (dot < -0.1) continue;
if (near && Lt[6] >= 2 && shadow(px, py, pz, Lt[0], Lt[1], Lt[2])) continue;
const a = 1 - d2 / e2;
vf += Lt[3] * a * a / (1 + d2 / (Lt[4] * Lt[4])) * (0.15 + 0.85 * (dot > 0 ? dot : 0));
}
const fogK = 1 / (1 + (t / 15) * (t / 15)), att = 1 / (1 + (t / 42) * (t / 42));
const cdot = nx * CD[0] + ny * CD[1] + nz * CD[2], cold = (0.3 + 0.1 * (cdot > 0 ? cdot : 0)) * amb * fogK;
let glow = T.glow * gk;
if (glow > 0 && near && kind >= 5 && pz < ZK && shadow(px, py, pz, 0, LH + 1.6, C.ZG - 0.3)) glow *= 0.2; // his shadow, thrown down the steps by the gate's fire
const fire = (vf + glow) * att;
let v = T.alb * (cold + fire), fv = T.alb * fire;
if (py > 4.8) { // smoke hanging under the vault, in slow banks, lit by the fire below it
const hz = knight_cl((py - 4.8) / 3.6) * (0.35 + 0.3 * knight_vnoise(x * 0.04 + pz * 0.05, y * 0.11, 1, 81));
const hf = 0.2 * M.exp(-(px * px) / 6 - (C.ZG - pz) / 2.5) * gk * (1 - knight_cl((py - 8.2) / 3)) + 0.35 * fire, hv = 0.09 * amb * fogK + hf;
v = v * (1 - hz) + hz * hv; fv = fv * (1 - hz) + hz * hf;
}
if (kind === 0) { const g = haze(px, py - LH) * gk * att; v += g; fv += g; }
if (T.wet > 0 && nMI && kind === 4) {
let rs = 0;
for (let j = 0; j < nMI; j += 5) { const ex = (x + 0.5 - MI[j]) / MI[j + 2], ey = (y + 0.5 - MI[j + 1]) / MI[j + 3]; if (ex > 3 || ex < -3 || ey > 2.5 || ey < -2.5) continue; rs += MI[j + 4] * M.exp(-ex * ex - ey * ey); }
if (rs > 0.02) { const k = rs * T.wet * 0.75 * att; v += k; fv += k; }
}
d[i] = lit(T.ramp, v, fv, x, y, 0.5, 0.6);
}
return L;
};
const knight_sconce = function (L, G, s, z, k) {
const C = knight_H, R = knight_R, [hx, hy, sc] = knight_proj(G, s * (C.HW - 0.3), C.TY + 0.12, z);
const [wx, wy] = knight_proj(G, s * C.HW, C.TY - 0.12, z), [bx, by] = knight_proj(G, s * (C.HW - 0.3), C.TY - 0.12, z);
if (hx < -10 || hx > G.W + 10 || sc < 1.2) return;
const lit = (ramp, v, x, y) => knight_lit(ramp, v, v * 0.9 * k, x, y, 0.4);
const n = knight_M.max(2, knight_M.ceil(knight_M.hypot(bx - wx, by - wy)));
for (let j = 0; j <= n; j++) { const x = knight_M.floor(wx + (bx - wx) * j / n), y = knight_M.floor(wy + (by - wy) * j / n); L.p(x, y, lit(R.iron, 0.06 + 0.5 * k, x, y)); }
for (let y = knight_M.floor(wy - 0.12 * sc); y <= knight_M.floor(wy + 0.14 * sc); y++) { const x = knight_M.floor(wx); L.p(x, y, lit(R.iron, 0.05 + 0.35 * k, x, y)); }
const sw = knight_M.max(1, 0.055 * sc), hw = knight_M.max(1, 0.1 * sc), y0 = hy, y1 = by + 0.2 * sc;
for (let y = knight_M.floor(y0); y <= knight_M.ceil(y1); y++) {
const head = y < y0 + 0.16 * sc, w = head ? hw : sw, lean = (y - y0) * 0.12 * -s;
for (let x = knight_M.floor(hx + lean - w / 2); x < hx + lean + w / 2; x++) {
const u = (x + 0.5 - (hx + lean)) / w;
L.p(x, y, head ? knight_lit(R.char, 0.05 + 0.5 * k * (1 - u * u), 0.4 * k, x, y, 0.4) : lit(R.wood, 0.05 + 0.55 * k * (0.7 - u * 0.5 * s), x, y));
}
}
};
const knight_flameAt = function (out, fx, fb, sc, lv, t, seed, lean = 0, H = 0.44) {
const C = knight_C, W = out.w, Hh = out.h, d = out.d, mixf = knight_mix;
if (lv <= 0.06) { // embers glowing in the pitch
const e = knight_M.max(1, knight_M.round(0.05 * sc));
for (let j = 0; j < e; j++) for (let i = -e; i <= e; i++) if (knight_hash(i, j, knight_M.floor(t / 230) + seed * 9) < 0.6) out.p(knight_M.floor(fx + i), knight_M.floor(fb - 1 - j), knight_R.fire[4 + ((i + j + knight_M.floor(t / 170)) & 1)]);
return;
}
const hh = H * sc * knight_M.min(1.35, lv), ww = 0.19 * sc * knight_M.min(1.1, 0.6 + 0.4 * lv);
const rr = knight_M.max(3, 0.4 * sc * knight_M.min(1.25, lv)), mx = fx, my = fb - hh * 0.45, rr2 = rr * rr, ri2 = rr2 * 0.3, fl = 0.9 + 0.1 * knight_M.sin(t / 97 + seed * 3) * knight_M.sin(t / 61 + seed);
for (let y = knight_M.floor(my - rr); y <= my + rr; y++) for (let x = knight_M.floor(mx - rr); x <= mx + rr; x++) {
if (x < 0 || y < 0 || x >= W || y >= Hh) continue;
const ax = x + 0.5 - mx, ay = (y + 0.5 - my) * 0.85, q2 = ax * ax + ay * ay; if (q2 > rr2) continue;
const c = d[y * W + x]; if (!c) continue;
const inner = q2 < ri2; if (!inner && ((x + y) & 1)) continue;
d[y * W + x] = mixf(c, C.halo, knight_M.round((inner ? 0.16 : 0.05) * fl * knight_M.min(1.2, lv) * 40) / 40);
}
const ph = t / 95 + seed * 6.3;
for (let y = knight_M.floor(fb - hh - 1); y < fb; y++) for (let x = knight_M.floor(fx - ww); x <= fx + ww; x++) {
const v = (fb - (y + 0.5)) / hh; if (v < 0 || v > 1) continue;
const sway = (knight_M.sin(ph + v * 3.1) * 0.22 + lean * 0.6) * v * v * ww * 1.6;
const hw = ww * 0.5 * knight_M.pow(knight_M.sin(knight_M.PI * knight_M.min(1, 0.18 + v * 1.25)), 0.7) * (1 - v * 0.75) + 0.35;
const u = (x + 0.5 - fx - sway) / hw; if (knight_M.abs(u) > 1) continue;
if (v > 0.6 && knight_M.abs(u) < 0.25 && knight_M.sin(ph * 1.7 + v * 9) > 0.6) continue; // a fork at the tip
const r = knight_M.abs(u) * 0.75 + v * 0.65;
out.p(x, y, C.fl[r < 0.32 ? 0 : r < 0.5 ? 1 : r < 0.7 ? 2 : r < 0.92 ? 3 : 4]);
}
};
const knight_IDLE = { hb: 0, ht: 0, sh: 0, kn: 0, sw: 0, grip: 0, cv: 1 };
const knight_poseKey = function (P) { return `${P.hb}|${P.ht}|${P.sh}|${P.kn}|${P.sw}|${P.grip}|${P.cv}`; };
const knight_klights = function (Ls) {
const C = knight_H, KU = C.KU;
return knight_lights(Ls).filter(l => (l[6] === 0 && l[2] > 10) || l[6] === 2 || l[6] === 3)
.map(([x, y, z, k, r, e, kind]) => [x * KU, C.KH - (y - C.LH) * KU, (C.ZK - z) * KU, k * (kind === 2 ? 0.75 : kind === 3 ? 0.5 : 0.24), kind === 2 ? 62 : 90, 1e4, kind]);
};
const knight_KC = (() => { const v = [-0.45, -0.8, 0.45], n = knight_M.hypot(...v); return v.map(a => a / n); })();
const knight_kshade = function (K, ramp, x, y, U, V, Z, nx, ny, nz, alb, flat = true, spec = 1) {
const n = knight_M.hypot(nx, ny, nz); nx /= n; ny /= n; nz /= n;
const Ls = K.L; let vf = 0, sp = 0;
for (let j = 0; j < Ls.length; j++) {
const l = Ls[j], lx = l[0] - U, ly = l[1] - V, lz = l[2] - Z, d2 = lx * lx + ly * ly + lz * lz, dd = knight_M.sqrt(d2);
const dot = (nx * lx + ny * ly + nz * lz) / dd; if (dot < -0.1) continue;
const e2 = l[5] * l[5]; if (d2 >= e2) continue;
const a = 1 - d2 / e2, w = l[3] * a * a / (1 + d2 / (l[4] * l[4]));
vf += w * (0.12 + 0.88 * (dot > 0 ? dot : 0));
if (spec && j === K.key) { const hx = lx / dd, hy = ly / dd, hz = lz / dd + 1, hl = knight_M.hypot(hx, hy, hz); const c = (nx * hx + ny * hy + nz * hz) / hl; if (c > 0) sp += knight_M.pow(c, 8) * 0.5 * w * spec; }
}
const C = knight_KC, cd = nx * C[0] + ny * C[1] + nz * C[2], cold = (0.04 + 0.34 * (cd > 0 ? cd * cd : 0)) * K.amb; // a cold sheen from high up on the left
const v = (cold + vf * 0.6 + sp) * alb;
return knight_lit(ramp, v, (vf * 0.3 + sp * 0.3) * alb, flat ? 1 : x, flat ? 3 : y, 0.3, 0.55);
};
const knight_paint = function (Lyr, K, u0, v0, u1, v1, fn) {
const s = K.s, ax = K.ax, ay = K.ay, KH = knight_H.KH, W = Lyr.w, H = Lyr.h, d = Lyr.d;
const x0 = knight_M.max(0, knight_M.floor(ax + u0 * s)), x1 = knight_M.min(W - 1, knight_M.ceil(ax + u1 * s));
const y0 = knight_M.max(0, knight_M.floor(ay + (v0 - KH) * s)), y1 = knight_M.min(H - 1, knight_M.ceil(ay + (v1 - KH) * s));
const bb = Lyr.bb; if (!bb) Lyr.bb = [x0, y0, x1, y1]; else { if (x0 < bb[0]) bb[0] = x0; if (y0 < bb[1]) bb[1] = y0; if (x1 > bb[2]) bb[2] = x1; if (y1 > bb[3]) bb[3] = y1; }
for (let y = y0; y <= y1; y++) { const V = KH + (y + 0.5 - ay) / s; for (let x = x0; x <= x1; x++) { const c = fn((x + 0.5 - ax) / s, V, x, y); if (c) d[y * W + x] = c; } }
};
const knight_steel = function (K, x, y, U, V, Z, nx, ny, nz, alb = 1, flat = true) { return knight_kshade(K, knight_R.steel, x, y, U, V, Z, nx, ny, nz, alb, flat); };
const knight_cape = function (Lyr, K, cv) {
const R = knight_R, st = (cv - 1) * 0.6;
knight_paint(Lyr, K, -34, 17, 34, 90, (U, V, x, y) => {
const hw = 17.5 + (V - 17) * 0.17 + (V > 66 ? st * knight_M.sin(V * 0.25 + cv) * (V - 66) / 20 : 0);
if (knight_M.abs(U) > hw) return null;
const ph = U * 0.42 + 0.25 * knight_M.sin(V * 0.06) + cv * 0.15 * (V > 60 ? 1 : 0);
const hem = 89.3 - 0.9 * (1 - knight_M.abs(knight_M.cos(ph))) + (knight_M.abs(U) > hw - 3 ? (knight_M.abs(U) - hw + 3) * 0.25 : 0);
if (V > hem) return null;
const edge = hw - knight_M.abs(U);
if (edge < 1.5 && V > 34) return knight_kshade(K, R.tab, x, y, U, V, -4, knight_M.sign(U) * 0.7, 0, 0.7, 0.75); // the lining, turned out at its edges
const nx = knight_M.cos(ph) * 0.6 + knight_M.sign(U) * 0.3, alb = 0.45 + 0.4 * knight_M.abs(knight_M.sin(ph));
return knight_kshade(K, R.cape, x, y, U, V, -6, nx, 0.05, 0.75, alb);
});
};
const knight_LEG = { hip: [6.8, 47], knee: [12.0, 66.3], ankle: [15.6, 84.2], toe: [20.6, 88.7] };
const knight_capsule = function (U, V, ax, ay, bx, by) { // distance across a segment and how far along
const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy, t = knight_cl(((U - ax) * dx + (V - ay) * dy) / l2);
const ex = U - ax - t * dx, ey = V - ay - t * dy, l = knight_M.sqrt(l2);
return [knight_M.hypot(ex, ey), t, (ex * -dy + ey * dx) / l / l * l]; // distance, along, signed across
};
const knight_legs = function (Lyr, K, kn) {
const R = knight_R, Lg = knight_LEG;
for (const s of [-1, 1]) {
const hip = [s * Lg.hip[0], Lg.hip[1] + kn], knee = [s * (Lg.knee[0] + kn * 0.45), Lg.knee[1] + kn * 0.6], ank = [s * Lg.ankle[0], Lg.ankle[1]], toe = [s * Lg.toe[0], Lg.toe[1]];
knight_paint(Lyr, K, knight_M.min(hip[0], toe[0]) - 8, hip[1] - 2, knight_M.max(hip[0], toe[0]) + 8, knight_H.KH + 0.5, (U, V, x, y) => {
if (V > ank[1] - 1) {
const a = (U - ank[0]) * s, top = ank[1] - 1 + knight_M.max(0, a) * 0.42;
if (V < top || a < -4.2 || V > knight_H.KH + 0.3) return null;
const tipw = toe[0] * s + 0.6 - (V > knight_H.KH - 1.2 ? 0 : (knight_H.KH - 1.2 - V) * 0.9);
if (a > tipw - ank[0] * s) return null;
const lame = ((V - top) / 1.25) % 1;
return knight_steel(K, x, y, U, V, 8, s * 0.3, lame < 0.3 ? -0.7 : 0.1, 0.75, lame < 0.3 ? 1.25 : 0.8);
}
const [dg, tg, cg] = knight_capsule(U, V, knee[0], knee[1], ank[0], ank[1]), [dt, tt, ct] = knight_capsule(U, V, hip[0], hip[1], knee[0], knee[1]);
const kd = knight_M.hypot(U - knee[0], V - knee[1]);
if (kd < 3.7) { // the knee cop, and its wing
const nx = (U - knee[0]) / 3.7, ny = (V - knee[1]) / 3.7;
return knight_steel(K, x, y, U, V, 9, nx, ny, 0.8, kd > 3.0 ? 0.65 : knight_M.hypot(nx + 0.3, ny + 0.4) < 0.3 ? 1.6 : 1.05);
}
const wd = knight_M.hypot(U - knee[0] - s * 3.4, V - knee[1] + 0.3);
if (wd < 2.5 && (U - knee[0]) * s > 1.5) return knight_steel(K, x, y, U, V, 7, s * 0.8, -0.2, 0.6, wd > 1.9 ? 0.6 : 0.9);
const gw = 4.1 - tg * 1.1, tw = 5.6 - tt * 0.9;
if (dg < gw && V > knee[1]) { const a = cg / gw; return knight_steel(K, x, y, U, V, 6, a * 0.85, 0.05, 0.6, knight_M.abs(a) > 0.82 ? 0.6 : 1.0 - (((V - knee[1]) / 3.4) % 1 < 0.12 ? 0.35 : 0)); }
if (dt < tw && V < knee[1] + 1) { const a = ct / tw, lame = ((V - hip[1]) / 3.1) % 1; return knight_steel(K, x, y, U, V, 7, a * 0.85, -0.1, 0.6, knight_M.abs(a) > 0.84 ? 0.6 : lame < 0.12 ? 0.55 : lame < 0.3 ? 1.2 : 0.95); }
return null;
});
}
};
const knight_tabard = function (Lyr, K, kn) {
const R = knight_R;
knight_paint(Lyr, K, -8, 46 + kn, 8, 73 + kn, (U, V, x, y) => {
const v = V - kn, hw = 6.4 - (v - 46) * 0.04, hem = 71.3 - 1.4 * knight_hash(knight_M.floor((U + 9) / 1.6), 3, 51);
if (knight_M.abs(U) > hw || v > hem) return null;
const ph = U * 0.7, nx = knight_M.cos(ph) * 0.4;
return knight_kshade(K, R.tab, x, y, U, V, 6, nx, 0, 0.9, 0.85 + 0.25 * knight_M.sin(ph));
});
};
const knight_faulds = function (Lyr, K, kn) {
const R = knight_R;
knight_paint(Lyr, K, -15, 40.5 + kn, 15, 52 + kn, (U, V, x, y) => {
const v = V - kn, a = knight_M.abs(U);
if (v < 41.2) return null;
if (v < 43) { // the belt
if (a > 11.4) return null;
const stud = knight_M.abs(((a + 1) % 3.2) - 1.6) < 0.5 && knight_M.abs(v - 42.1) < 0.5;
return stud ? knight_steel(K, x, y, U, V, 11, U / 14, -0.3, 0.9, 1.4) : knight_kshade(K, R.leather, x, y, U, V, 10, U / 14, 0, 0.9, v < 41.8 ? 1.2 : 0.9);
}
const hw = 11.6 + (v - 43) * 0.28; if (a > hw) return null;
const lame = knight_M.floor((v - 43) / 2.15), lu = (v - 43) - lame * 2.15;
if (lame >= 2 && a < 1.2) return null; // the faulds part into two tassets over the thighs
if (lame >= 3) { if (lame > 3 || lu > 1.6 - (a - 6) * (a - 6) * 0.03) return null; }
return knight_steel(K, x, y, U, V, 10, U / hw * 0.8, lu < 0.6 ? -0.6 : 0.15, 0.8, lu < 0.6 ? 1.3 : a > hw - 1 ? 0.6 : 0.95);
});
};
const knight_breast = function (Lyr, K, so) {
knight_paint(Lyr, K, -15, 18 + so, 15, 43 + so, (U, V, x, y) => {
const v = V - so; if (v < 19.6 || v > 42.2) return null;
const hw = v < 22 ? 11 + (v - 19.6) * 1.25 : v < 30 ? 14 + (v - 22) * 0.03 : 14.24 - (v - 30) * 0.28;
const a = knight_M.abs(U); if (a > hw) return null;
const plk = 33.5 + U * U * 0.014; // the plackart's edge
let nx = U / hw * 0.95, ny = (v - 31) / 22, alb = 1;
if (a < 0.7) { alb = U > 0 ? 1.35 : 0.8; nx = U > 0 ? 0.4 : -0.4; } // the keel
if (knight_M.abs(v - plk) < 0.55) { alb = 0.45; } else if (v > plk && v < plk + 1.1) { alb = 1.3; ny = -0.6; }
if (a > hw - 1.1) alb *= 0.65;
return knight_steel(K, x, y, U, V, 11 - a * 0.25, nx, ny, 0.75, alb);
});
};
const knight_pauldron = function (Lyr, K, s, so, tilt) {
knight_paint(Lyr, K, s < 0 ? -25.5 : 7, 13 + so, s < 0 ? -7 : 25.5, 37 + so, (U, V, x, y) => {
const u = U * s, lift = tilt * knight_cl((u - 8) / 15), v = V - so + lift;
if (u > 8.2 && u < 10.4 && v > 15.2 + (u - 8.2) * 0.4 && v < 23) return knight_steel(K, x, y, U, V, 9, s * (u - 9.3) * 0.6, -0.5, 0.7, v < 16.6 + (u - 8.2) * 0.4 ? 1.5 : u > 9.8 ? 0.55 : 1.05);
const cu = 16.6, cvv = 23.2, rx = 8.3, ry = 6.9, e = ((u - cu) / rx) ** 2 + ((v - cvv) / ry) ** 2;
if (e < 1 && v < 27.6) {
const nx = (u - cu) / rx, ny = (v - cvv) / ry, nz = knight_M.sqrt(knight_M.max(0.05, 1 - e));
const rim = e > 0.8, alb = rim ? 1.25 : 1;
return knight_steel(K, x, y, U, V, 8 + nz * 4, nx * s, ny, nz, rim && ny < 0 ? 1.4 : alb * (v > 26.8 ? 0.6 : 1));
}
for (let j = 0; j < 2; j++) {
const top = 26.6 + j * 2.8, ou = 24.2 + j * 0.35, iu = 9.5 + j * 0.9;
if (u < iu || u > ou) continue;
const mid = (u - (ou + iu) / 2) / ((ou - iu) / 2), t0 = top + 0.9 * (1 - mid * mid), lv = v - t0;
if (lv < 0 || lv > 2.9) continue;
return knight_steel(K, x, y, U, V, 6, mid * 0.7 * s, lv < 0.9 ? -0.5 : 0.35, 0.7, lv < 0.9 ? 1.25 : lv > 2.3 ? 0.5 : 0.9);
}
return null;
});
};
const knight_gorget = function (Lyr, K, so) {
knight_paint(Lyr, K, -12, 15 + so, 12, 22 + so, (U, V, x, y) => {
const v = V - so; if (v < 16.4 || v > 21.6) return null;
const hw = 8.4 + (v - 16.4) * 0.42; if (knight_M.abs(U) > hw) return null;
const lu = ((v - 16.4) / 2.6) % 1;
return knight_steel(K, x, y, U, V, 9, U / hw * 0.8, lu < 0.3 ? -0.7 : 0.25, 0.8, lu < 0.3 ? 1.1 : knight_M.abs(U) > hw - 0.9 ? 0.45 : 0.7);
});
};
const knight_HT = { FIN: -0.6, TOP: 3.6, DOME: 8.0, W: 6.9, BROW: [8.0, 9.0], SLIT: [9.0, 10.0], VIS: 16.0, BOT: 17.8 };
const knight_helmW = function (V) {
const H = knight_HT;
if (V < H.TOP) return 0;
if (V < H.DOME) return H.W * knight_M.pow(1 - knight_M.pow((H.DOME - V) / (H.DOME - H.TOP), 3), 1 / 3);
return H.W;
};
const knight_helm = function (Lyr, K, hb, ht, dy, which = 0) { // which: 0 the helm, 1 its face plate (a plate of its own)
const H = knight_HT, tu = ht * 2, cu = ht * 0.9;
knight_paint(Lyr, K, -9.5, -1.2 + dy, 9.5, 19 + dy, (U, V0, x, y) => {
const V = V0 - dy, a = knight_M.abs(U), fu = U - tu, af = knight_M.abs(fu);
const vw = 5.6 - knight_M.max(0, V - 13) * 0.28, vb = H.VIS + 0.55 * (1 - knight_M.min(1, af / vw)); // the face plate's half width; its lower edge
const onPlate = V >= H.SLIT[1] && V < vb && af < vw;
if (which === 1) {
if (!onPlate) return null;
if (af < 0.5) return knight_kshade(K, knight_R.steel, x, y, U, V0, 14, 0.2, -0.2 + hb * 0.35, 1, 1.6, true, 2); // the crease, raised
if (V < H.SLIT[1] + 0.7) return knight_steel(K, x, y, U, V0, 13, fu / 12, -0.8, 0.75, 1.35); // its lip under the slit
const fl = fu > 0 ? 1 : -1; // the two halves, turned a little away from the crease
return knight_kshade(K, knight_R.steel, x, y, U, V0, 13 - af * 0.3, fl * 0.42, 0.05 + (V - 11) * 0.09 + hb * 0.35, 0.85, af > vw - 0.7 || V > vb - 0.6 ? 0.6 : fl > 0 ? 1.4 : 0.95, true, 1.5);
}
const cr = U - cu, fw = 1.6;
if (which === 2) {
if (!(V < H.TOP + 1.2 && knight_M.abs(cr) < fw && V > H.FIN + knight_M.max(0, knight_M.abs(cr) - 0.9) * 1.2)) return null;
const top = V < H.FIN + 0.8 + knight_M.max(0, knight_M.abs(cr) - 0.9) * 1.2;
return knight_steel(K, x, y, U, V0, 10, cr * 0.55, top ? -0.85 : -0.25, 0.7, knight_M.abs(cr) < 0.45 ? 1.4 : cr > 0 ? (top ? 1.3 : 0.95) : (top ? 0.9 : 0.5));
}
if (onPlate) return knight_steel(K, x, y, U, V0, 9, U / 9, 0.2, 0.7, 0.4); // under the face plate
if (V > H.SLIT[1]) { // the helm's sides beside the plate, and the bevor
if (V < H.VIS) { if (a > H.W) return null; return knight_steel(K, x, y, U, V0, 9, U / H.W * 0.9, 0.1, 0.55, a > H.W - 0.8 ? 0.4 : 0.55); }
const bw = H.W + (V - H.VIS) * 0.55;
if (V > H.BOT || a > bw) return null;
const lu = V - 16.9; // one lame line, below the plate
return knight_steel(K, x, y, U, V0, 9, U / bw * 0.85, knight_M.abs(lu) < 0.45 ? -0.7 : 0.2, 0.7, knight_M.abs(lu) < 0.45 ? 1.05 : a > bw - 0.9 ? 0.45 : 0.62);
}
const hw = knight_helmW(V); if (a > hw) return null;
if (V < H.BROW[0]) { // the dome and its ridge
if (knight_M.abs(U - cu * 0.7) < 0.6) return knight_steel(K, x, y, U, V0, 11, 0.3, -0.5, 0.8, 1.3);
const nx = U / (hw + 0.8) * 0.95, ny = -(H.BROW[0] - V) / (H.DOME - H.TOP) * 1.1;
const glint = knight_M.hypot(U - 3.0, V - 5.0) < 1.0;
return knight_steel(K, x, y, U, V0, 10, nx, ny, 0.6, a > hw - 0.8 ? 0.45 : glint ? 1.5 : 1.0);
}
if (V < H.BROW[1]) { const top = V < H.BROW[0] + 0.5; return knight_steel(K, x, y, U, V0, 12, U / 9, top ? -0.8 : 0.4, 0.6, top ? 1.3 : 0.5); } // the brow ledge
return a < hw - 0.7 ? knight_C.void : knight_steel(K, x, y, U, V0, 9, knight_M.sign(U) * 0.8, 0, 0.5, 0.5); // the slit
});
};
const knight_arm = function (Lyr, K, s, sh, el, wr) {
knight_paint(Lyr, K, knight_M.min(sh[0], el[0], wr[0]) - 6, knight_M.min(sh[1], el[1], wr[1]) - 6, knight_M.max(sh[0], el[0], wr[0]) + 6, knight_M.max(sh[1], el[1], wr[1]) + 6, (U, V, x, y) => {
const ed = knight_M.hypot(U - el[0], V - el[1]);
if (ed < 3.4) { const nx = (U - el[0]) / 3.4, ny = (V - el[1]) / 3.4; return knight_steel(K, x, y, U, V, 10, nx, ny, 0.8, ed > 2.8 ? 0.55 : knight_M.hypot(nx - 0.3, ny + 0.35) < 0.38 ? 1.5 : 0.95); }
const wd = knight_M.hypot(U - el[0] - s * 3.0, V - el[1] - 0.6);
if (wd < 2.6 && (U - el[0]) * s > 1.4) return knight_steel(K, x, y, U, V, 8, s * 0.8, 0.1, 0.6, wd > 2.0 ? 0.5 : 0.85);
const [df, tf, cf] = knight_capsule(U, V, el[0], el[1], wr[0], wr[1]), fw = 3.4 - tf * 0.6;
if (df < fw) { const a = cf / fw; return knight_steel(K, x, y, U, V, 12, a * 0.5 * -s, -a * 0.75, 0.6, knight_M.abs(a) > 0.8 ? 0.5 : 0.9); }
const [du, tu2, cu2] = knight_capsule(U, V, sh[0], sh[1], el[0], el[1]);
if (du < 3.8) { const a = cu2 / 3.8; return knight_steel(K, x, y, U, V, 7, a * 0.85, 0, 0.6, knight_M.abs(a) > 0.8 ? 0.45 : 0.75); }
return null;
});
};
const knight_gauntlet = function (Lyr, K, s, cu, cv, grip, top) {
knight_paint(Lyr, K, cu - 9, cv - 5, cu + 9, cv + 5, (U, V, x, y) => {
const a = (U - cu) * s, v = V - cv; // a: toward its own arm
if (a > 2.8 && a < 7.4) { const hw = 2.2 + (a - 2.8) * 0.36; if (knight_M.abs(v + 0.1) > hw) return null; return knight_steel(K, x, y, U, V, 12, s * 0.45, v / hw * 0.7, 0.75, a > 6.6 ? 0.5 : v < -hw + 0.7 ? 1.15 : 0.8); }
if (top && knight_M.abs(a + 0.4) < 1.6 && v < -2.2 && v > -3.4) return knight_steel(K, x, y, U, V, 15, 0.2, -0.8, 0.6, 1.2); // the thumb, over the pommel
if (a < -4.4 || a > 2.9 || knight_M.abs(v) > 2.5) return null;
if (knight_M.abs(v) > 1.9 && (a < -3.8 || a > 2.4)) return null;
if (v < -1.1 + grip * 0.3) return knight_steel(K, x, y, U, V, 15, -s * 0.15, -0.75, 0.65, v < -1.8 ? 1.4 : 1.05); // the knuckles
if (knight_M.abs(v - 0.5) < 0.35) return knight_steel(K, x, y, U, V, 14, 0, 0.6, 0.6, 0.45); // where the fingers lap
return knight_steel(K, x, y, U, V, 14, -s * 0.3 + (a < -3.4 ? -s * 0.5 : 0), 0.25, 0.85, 0.85);
});
};
const knight_SW = { pommel: 31.8, guard: 47.8, floor: 89 };
const knight_sword = function (Lyr, K, sw) {
const R = knight_R, flo = knight_SW.floor;
knight_paint(Lyr, K, -13, 28 - sw, 13, 90, (U, V, x, y) => {
const v = V + sw, a = knight_M.abs(U); // v: along the sword as it hangs
if (V > flo + 0.15) return null; // the floor takes it
const pd = knight_M.hypot(U, v - knight_SW.pommel);
if (pd < 2.5) return knight_kshade(K, R.steel, x, y, U, V, 13, U / 2.5, (v - knight_SW.pommel) / 2.5, 0.7, pd > 1.9 ? 0.7 : pd < 0.8 ? 1.5 : 1.05);
if (v > 33.5 && v < 46.6 && a < 1.25) { const w = ((v * 1.3 + U) % 1.6) < 0.4; return knight_kshade(K, R.leather, x, y, U, V, 12, U / 1.4, 0, 0.8, w ? 0.6 : 1.0); }
const gv = knight_SW.guard + knight_M.max(0, a - 3.5) ** 2 * 0.028;
if (a < 11.6 && knight_M.abs(v - gv) < 1.0) return knight_steel(K, x, y, U, V, 12, U / 14, v < gv - 0.3 ? -0.7 : 0.4, 0.7, v < gv - 0.3 ? 1.35 : 0.8);
if (a > 10.4 && knight_M.hypot(a - 11.4, v - (knight_SW.guard + 1.9)) < 1.3) return knight_steel(K, x, y, U, V, 12, knight_M.sign(U) * 0.6, -0.4, 0.6, 1.2);
if (a < 2.2 && v > 46.2 && v < 50.8) return knight_steel(K, x, y, U, V, 12, U / 3, 0, 0.9, v > 50 ? 0.6 : 0.95); // the langet
if (v > 48.8) {
const hw = 2.3 - (v - 48.8) * 0.011; if (a > hw) return null;
if (a < 0.55) return knight_steel(K, x, y, U, V, 12, 0, 0, 1, 0.55); // the fuller
const edge = a > hw - 0.7;
return knight_kshade(K, R.steel, x, y, U, V, 12, knight_M.sign(U) * (edge ? 0.75 : 0.3), 0, 0.8, edge ? 1.3 : 1.0, false, 1.6);
}
return null;
});
};
const knight_rim = function (Kl, bg, s) {
const W = Kl.w, H = Kl.h, d = Kl.d, add = [], F = knight_R.fire, b = Kl.box || knight_box(Kl); if (!b) return;
const out = new Uint8Array(W * H), OL = Kl.ol || [];
for (let j = 0; j < OL.length; j += 2) out[OL[j]] = 1; // the outline's cells count as outside
const lum = (c) => { const n = parseInt(c.slice(1), 16); return (0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255)) / 255; };
const r2 = knight_M.max(2, knight_M.round(2 * s)), r3 = knight_M.max(3, knight_M.round(3 * s)), r5 = knight_M.max(4, knight_M.round(5 * s));
const o = (i) => !d[i] || out[i];
for (let y = knight_M.max(2, b[1]); y <= knight_M.min(H - 3, b[3]); y++) for (let x = knight_M.max(2, b[0]); x <= knight_M.min(W - 3, b[2]); x++) {
const i = y * W + x; if (!d[i] || out[i]) continue;
let ox = 0, oy = 0;
for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) { if ((!j && !k) || (j < 0 ? -j : j) + (k < 0 ? -k : k) > 3) continue; if (o(i + j * W + k)) { ox += k; oy += j; } }
if (!ox && !oy) continue;
const n = knight_M.hypot(ox, oy), ux = ox / n, uy = oy / n, edge = o(i + 1) || o(i - 1) || o(i + W) || o(i - W);
let f = 0;
for (const r of [r2 + 1, r3 + 1, r5 + 1]) { const c = bg.g(knight_M.round(x + ux * r), knight_M.round(y + uy * r)); if (c) f = knight_M.max(f, lum(c)); }
f = knight_M.max(0, f - 0.2) * 3.6 * (edge ? 1 : 0.3);
if (f < 0.05) continue;
add.push(i, knight_mix(d[i], F[knight_M.max(0, knight_M.min(9, knight_M.round(3 + f * 6)))], knight_M.min(0.8, f)));
}
for (let j = 0; j < add.length; j += 2) d[add[j]] = add[j + 1];
};
const knight_SCR = new Map();
const knight_scratch = function (W, H) { const k = W + 'x' + H; let L = knight_SCR.get(k); if (!L) { L = Layer(W, H); knight_SCR.set(k, L); } return L; };
const knight_figure = function (G, bg, P, s, ax, ay, Ls) {
const Lyr = Layer(G.W, G.H), kl = knight_klights(Ls);
const K = { s, ax, ay, L: kl, key: kl.findIndex(l => l[6] === 2), amb: Ls.amb };
const so = P.kn - P.sh, hdy = so + P.hb * 2;
const W = G.W, H = G.H, grow = (b) => [knight_M.max(0, b[0] - 1), knight_M.max(0, b[1] - 1), knight_M.min(W - 1, b[2] + 1), knight_M.min(H - 1, b[3] + 1)];
const T = knight_scratch(W, H);
const part = (fn, ink = 0.72) => {
T.bb = null; fn(T); if (!T.bb) return;
T.box = grow(T.bb); if (s > 0.42) knight_outline(T, ink, knight_C.ink); knight_put(Lyr, T);
const tb = T.box; for (let y = tb[1]; y <= tb[3]; y++) T.d.fill(null, y * W + tb[0], y * W + tb[2] + 1);
const bb = Lyr.bb, b = T.box; if (!bb) Lyr.bb = b.slice(); else { if (b[0] < bb[0]) bb[0] = b[0]; if (b[1] < bb[1]) bb[1] = b[1]; if (b[2] > bb[2]) bb[2] = b[2]; if (b[3] > bb[3]) bb[3] = b[3]; }
};
knight_cape(Lyr, K, P.cv);
part(T => knight_legs(T, K, P.kn));
knight_tabard(Lyr, K, P.kn);
part(T => knight_faulds(T, K, P.kn));
const hL = [-0.4, 34.6 - P.sw], hR = [0.4, 39.6 - P.sw], lift = knight_M.max(0, P.sw);
part(T => knight_breast(T, K, so));
part(T => knight_arm(T, K, -1, [-16.5, 27 + so], [-16.2 - lift * 0.25, 38.4 + so * 0.5 - lift * 0.7], [hL[0] - 4.6, hL[1] + 0.3]));
part(T => knight_arm(T, K, 1, [16.5, 27 + so], [15.2 + lift * 0.25, 41.4 + so * 0.5 - lift * 0.7], [hR[0] + 4.6, hR[1] + 0.4]));
part(T => knight_pauldron(T, K, -1, so, -so * 0.6));
part(T => knight_pauldron(T, K, 1, so, -so * 0.6));
part(T => knight_gorget(T, K, so));
part(T => knight_helm(T, K, P.hb, P.ht, hdy, 2));
part(T => knight_helm(T, K, P.hb, P.ht, hdy, 0));
part(T => knight_helm(T, K, P.hb, P.ht, hdy, 1), 0.6);
part(T => knight_sword(T, K, P.sw));
part(T => knight_gauntlet(T, K, 1, hR[0], hR[1], P.grip, false));
part(T => knight_gauntlet(T, K, -1, hL[0], hL[1], P.grip, true));
if (!Lyr.bb) return Lyr;
Lyr.box = grow(Lyr.bb);
knight_outline(Lyr, 0.82, knight_C.ink);
Lyr.box = grow(Lyr.box);
if (bg) knight_rim(Lyr, bg, s);
Lyr.box = knight_box(Lyr);
return Lyr;
};
const knight_visor = function (out, P, k, s, ax, ay) {
if (k <= 0.02) return;
const R = knight_R, H = knight_HT, KH = knight_H.KH, tu = P.ht * 2, dy = P.kn - P.sh + P.hb * 2;
const vy = (H.SLIT[0] + P.hb * 0.6 + H.SLIT[1]) / 2 + dy, y = knight_M.floor(ay + (vy - KH) * s);
const r = (2.2 + knight_M.max(0, k - 0.75) * 6) * knight_M.max(0.5, s), sp = knight_M.max(0, k - 0.75) * 10;
for (const e of [-3.2, 3.2]) {
const ex = ax + (tu + e) * s, xi = knight_M.floor(ex);
for (let x = knight_M.floor(ex - r - 1); x <= ex + r + 1; x++) {
const dd = knight_M.abs(x + 0.5 - ex) / knight_M.max(0.6, s); const i = knight_M.round((2.3 - dd) * k * 2.6);
if (i > 0) out.p(x, y, R.glow[knight_M.min(9, i)]);
}
if (sp > 0) for (const yy of [y - 1, y + 1]) for (let x = xi - 2; x <= xi + 2; x++) { const i = knight_M.round((1.8 - knight_M.abs(x - xi)) * sp), c = out.g(x, yy); if (i > 0 && c) out.p(x, yy, knight_mix(c, R.glow[knight_M.min(9, 4 + i)], knight_M.min(0.8, 0.25 * i))); }
out.p(xi, y, R.glow[knight_M.min(9, knight_M.round(2 + 7 * k))]);
}
};
const knight_ITEMS = (() => {
const L = [
['skullhelm', -2.4, 8.02, 0], ['stuck', 2.35, 8.75, 0], ['pouch', 3.0, 8.05, 0], ['shield', -3.45, 9.32, 0], ['skeleton', 4.36, 8.45, 0],
['skull', -1.7, 10.35, 1], ['helm', 2.45, 10.5, 0], ['skullhelm', -2.75, 10.75, 1], ['pouch', 3.1, 10.9, 1], ['skeleton', -4.36, 12.25, 0], ['shield', 3.75, 12.1, 1],
['skullhelm', 0.9, 6.1, 1], ['skeleton', 4.36, 2.3, 0], ['stuck', -1.5, 4.4, 1], ['helm', -2.3, 0.6, 1],
['shield', 2.6, -1.9, 1], ['skull', -0.6, -4.2, 0], ['skeleton', -4.36, -7.7, 0], ['stuck', 1.9, -10.5, 0],
['skullhelm', -2.4, -13.6, 0], ['shield', -2.9, -16.2, 1], ['skeleton', 4.36, -17.7, 0], ['helm', 1.2, -20.8, 0], ['stuck', -1.8, -24.5, 1],
];
return L.map(([k, x, z, r]) => ({ k, x, z, r }));
})();
const knight_DECALS = (() => {
const D = [['crack', 2.55, 8.75, 0.3, 0.9], ['tip', 1.75, 8.25, 1.1, 0.42], ['bones', -1.5, 8.3, 0.5, 0.42], ['bones', -2.5, 9.05, -0.4, 0.38],
['bones', 0.6, 10.8, 1.2, 0.34], ['bones', -3.0, 11.6, 0.3, 0.36], ['tip', 2.0, 11.3, -0.7, 0.4],
['crack', -1.5, 4.4, 1.2, 0.8], ['bones', 1.8, 3.4, 0.7, 0.42], ['bones', -2.6, -0.6, -0.5, 0.4], ['tip', 0.7, -3.0, 1.2, 0.45], ['crack', 1.9, -10.5, 0.4, 0.8],
['bones', 2.4, -6.0, 0.4, 0.42], ['bones', -0.9, -11.6, -0.9, 0.4], ['bones', 2.8, -15.0, 0.2, 0.4], ['crack', -1.8, -24.5, 0.9, 0.8], ['bones', -0.4, -19.0, 1.0, 0.4]];
const out = D.map(([k, x, z, a, l]) => ({ k, x, z, a, l }));
const rr = rnd(57), add = (n, x0, z0, sx, sz) => { for (let i = 0; i < n; i++) out.push({ k: 'coin', x: x0 + (rr() - 0.5) * sx, z: z0 + (rr() - 0.5) * sz, a: rr() * 3, l: 0.032 }); };
add(20, 3.3, 8.0, 1.2, 0.7); add(8, 2.8, 7.95, 0.6, 0.4); add(12, 0.4, 10.3, 2.4, 1.2); add(14, -3.7, 2.6, 1.0, 1.6); add(12, 3.6, -12.6, 1.0, 1.4); add(8, 3.25, 10.75, 0.8, 0.5);
return out;
})();
const knight_DB = (() => { const B = []; for (const g of knight_DECALS) for (let z = knight_M.floor(g.z - 0.8); z <= knight_M.floor(g.z + 0.8); z++) (B[z + 60] || (B[z + 60] = [])).push(g); return B; })();
const knight_lightAt = function (lights, px, py, pz, nx, ny, nz, amb, sp = 0) {
let vf = 0, ss = 0;
for (let j = 0; j < lights.length; j++) {
const Lt = lights[j], lx = Lt[0] - px, ly = Lt[1] - py, lz = Lt[2] - pz, d2 = lx * lx + ly * ly + lz * lz, e2 = Lt[5] * Lt[5];
if (d2 >= e2) continue;
const dd = knight_M.sqrt(d2), dot = (nx * lx + ny * ly + nz * lz) / dd; if (dot < -0.1) continue;
const a = 1 - d2 / e2, w = Lt[3] * a * a / (1 + d2 / (Lt[4] * Lt[4]));
vf += w * (0.15 + 0.85 * (dot > 0 ? dot : 0));
if (sp) { const hx = lx / dd, hy = ly / dd, hz = lz / dd - 1, hl = knight_M.hypot(hx, hy, hz), c = (nx * hx + ny * hy + nz * hz) / hl; if (c > 0) ss += w * knight_M.pow(c, 10) * sp; }
}
const C = knight_CDIR, cd = nx * C[0] + ny * C[1] + nz * C[2];
return [(0.2 + 0.12 * (cd > 0 ? cd : 0)) * amb + vf * 1.15 + ss, vf * 1.15 + ss];
};
const knight_SHAPES = {
skullhelm: (a, b, R, fl, ps) => {
const u = a * fl, th = knight_M.max(0.02, ps * 0.9);
if (b < 0) return null;
const e = (u / 0.2) ** 2 + ((b - 0.16) / 0.17) ** 2;
if (e > 1) return null;
if (knight_M.hypot(u + 0.12, b - 0.33) < 0.075) return null; // the dent, knocked in
const dentRim = knight_M.hypot(u + 0.12, b - 0.33) < 0.075 + th;
const fe = ((u - 0.012) / 0.118) ** 2 + ((b - 0.128) / 0.105) ** 2; // the face opening
if (fe < 1) {
for (const ex of [-0.044, 0.05]) if (((u - ex) / 0.033) ** 2 + ((b - 0.142) / 0.03) ** 2 < 1) return [R.bone, 0.08, 0, 0]; // the sockets
if (knight_M.abs(u - 0.004) < 0.018 && b > 0.085 && b < 0.112 - knight_M.abs(u - 0.004) * 0.6) return [R.bone, 0.1, 0, 0]; // the nose
if (b < 0.075) { if (b > 0.052 && ((u + 0.2) % 0.022) > 0.008) return [R.bone, 0.85, 0, -0.3]; return [R.iron, 0.05, 0, 0]; } // the teeth over the dark of the helm
const cheek = b < 0.12 && knight_M.abs(u - 0.004) > 0.05;
return [R.bone, cheek ? 0.62 : 0.95, (u - 0.004) / 0.12 * 0.7, (b - 0.13) / 0.1 * 0.6];
}
if (fe < 1.35) return [R.steel, u > 0 ? 1.25 : 0.55, -u / 0.13 * 0.7, -(b - 0.13) / 0.1 * 0.7, 1]; // the turned rim of the opening
const rust = knight_hash(knight_M.floor(a * 45), knight_M.floor(b * 45), 61) < 0.3;
const nx = u / 0.2 * 0.9 * fl, ny = (b - 0.16) / 0.17 * 0.8;
if (knight_M.abs(u + 0.165) < th && b > 0.04 && b < 0.26) return [R.steel, 1.2, -0.2, 0.2, 1]; // a rivet line
return [rust ? R.rust : R.steel, dentRim ? 1.3 : 0.9, nx, ny, rust ? 0 : 1];
},
helm: (a, b, R, fl, ps) => {
const u = a * fl, th = knight_M.max(0.025, ps * 1.1); if (b < 0) return null;
const tilt = u * 0.18, bb = b - tilt;
if (bb < 0.06 && bb > 0.06 - th - 0.02) { if (knight_M.abs(u) > 0.19) return null; return [R.steel, bb > 0.045 ? 1.25 : 0.6, u * 2, -0.5, 1]; } // the brim
if (bb < 0.06 - th - 0.02 || (u / 0.12) ** 2 + ((bb - 0.06) / 0.14) ** 2 > 1) return null;
if (knight_M.abs(u) < th * 0.6) return [R.steel, 1.3, 0.2, 0.4, 1]; // its comb
const rust = knight_hash(knight_M.floor(a * 45), knight_M.floor(b * 45), 66) < 0.28;
return [rust ? R.rust : R.steel, 0.95, u / 0.12 * 0.9, (bb - 0.06) / 0.14 * 0.8, rust ? 0 : 1];
},
skull: (a, b, R, fl) => {
const u = a * fl; if (b < 0) return null;
const e = ((u + 0.01) / 0.085) ** 2 + ((b - 0.08) / 0.078) ** 2;
if (e > 1) { if (b < 0.035 && u > -0.02 && u < 0.11 && b > 0.005) return [R.bone, 0.7, 0.3, -0.4]; return null; } // its jaw, fallen
if (((u - 0.03) / 0.026) ** 2 + ((b - 0.085) / 0.024) ** 2 < 1) return [R.bone, 0.08, 0, 0]; // a socket
if (((u + 0.04) / 0.02) ** 2 + ((b - 0.09) / 0.022) ** 2 < 1) return [R.bone, 0.15, 0, 0]; // the other, turned away
return [R.bone, b < 0.04 ? 0.6 : 1.0, (u + 0.01) / 0.085 * 0.8, (b - 0.08) / 0.078 * 0.8];
},
pouch: (a, b, R, fl) => {
const u = a * fl; if (b < 0) return null;
const e = ((u + 0.03) / 0.13) ** 2 + ((b - 0.075) / 0.08) ** 2;
if (e < 1) {
if (u > 0.06) return [R.gold, 1.1 + 0.3 * knight_hash(knight_M.floor(a * 70), knight_M.floor(b * 70), 62), 0.3, 0.4, 1.2]; // coin in its mouth
if (knight_M.abs(u + 0.11) < 0.012 && b > 0.02) return [R.leather, 0.35, 0, 0]; // the drawstring's gather
return [R.leather, 0.85 + 0.25 * knight_hash(knight_M.floor(a * 30), 3, 63), (u + 0.03) / 0.13 * 0.8, (b - 0.075) / 0.08 * 0.8];
}
if (u > 0.07 && u < 0.2 && b < 0.05 - (u - 0.07) * 0.3) return [R.gold, 1.05 + 0.35 * knight_hash(knight_M.floor(a * 70), knight_M.floor(b * 70), 64), 0.1, 0.6, 1.2]; // the spill
return null;
},
shield: (a, b, R, fl, ps) => {
const th = knight_M.max(0.022, ps * 0.9), sideL = a * fl < 0.006 * knight_M.sin(b * 60);
const ang = sideL ? -0.1 : 0.13, ca = knight_M.cos(ang), sa = knight_M.sin(ang);
const u = (a * fl) * ca - b * sa, v = (a * fl) * sa + b * ca; // into the half's own frame (each leans on its foot)
if (v < 0 || v > 0.62) return null;
const hw = v > 0.34 ? 0.25 : 0.25 * knight_M.sqrt(knight_M.max(0, 1 - ((0.34 - v) / 0.34) ** 2));
if (knight_M.abs(u) > hw) return null;
const sp = 0.008 * knight_M.sin(v * 60) + 0.006 * knight_M.sin(v * 140); // the split, ragged
if (sideL ? u > sp - 0.004 : u < sp + 0.004) return null;
const di = sideL ? sp - u : u - sp; // how far from the split
if (di < th) return [R.raw, 1.05, sideL ? 0.6 : -0.6, 0]; // raw wood at the split
if (hw - knight_M.abs(u) < th || 0.62 - v < th) return [knight_hash(knight_M.floor(a * 40), knight_M.floor(b * 40), 65) < 0.4 ? R.rust : R.iron, 1.15, knight_M.sign(u) * 0.6, 0.62 - v < th ? 0.6 : 0, 0.6]; // the rim
const chev = knight_M.abs(v - (0.48 - knight_M.abs(u) * 0.8)) < 0.045;
const worn = knight_vnoise(u * 9 + (sideL ? 3 : 0), v * 9, 1, 66) > 0.7;
if (worn) return [R.wood, 0.9, u * 0.8, 0];
return [chev ? R.bone : R.tab, chev ? 0.6 : 0.85, u * 1.1 + (sideL ? -0.15 : 0.15), 0.05];
},
stuck: (a, b, R, fl, ps) => {
const th = knight_M.max(0.016, ps * 0.55), u = a * fl - b * 0.16; // it leans
if (b < 0 || b > 0.74) return null;
const pd = knight_M.hypot(u, b - 0.705);
if (pd < 0.034) return [R.steel, pd < 0.014 ? 1.4 : 1.0, u / 0.034 * 0.8, (b - 0.705) / 0.034 * 0.8, 1.2]; // the pommel
if (b > 0.52 && b < 0.675 && knight_M.abs(u) < knight_M.max(0.021, th)) { const w = ((b * 90) % 1) < 0.35; return [R.leather, w ? 0.55 : 1.0, u / 0.021 * 0.7, 0]; } // the grip
const qd = b - (0.5 - (u < 0 ? (u / 0.15) ** 2 * 0.06 : (u / 0.15) ** 2 * 0.015)); // the guard, its left quillon bent down
if (knight_M.abs(u) < 0.155 && knight_M.abs(qd) < knight_M.max(0.017, th)) return [R.steel, qd > 0 ? 1.3 : 0.75, 0, qd > 0 ? 0.7 : -0.3, 1.2];
if (b < 0.49) {
const hw = knight_M.max(0.033 - (0.49 - b) * 0.012, th);
const jag = 0.006 * knight_M.sin(u * 300);
if (b < 0.02 + jag) return null; // into the crack
if (knight_M.abs(u) > hw) return null;
if (knight_M.abs(u + 0.02) < 0.012 && knight_M.abs(b - 0.3) < 0.02) return null; // a nick out of its edge
if (knight_M.abs(u) < hw * 0.3) return [R.steel, 0.55, 0, 0, 0.4]; // the fuller
return [R.steel, u > 0 ? 1.2 : 0.75, knight_M.sign(u) * 0.5, 0, 1.4];
}
return null;
},
skeleton: (a, b, R, fl, ps) => {
const u = a * fl, th = knight_M.max(0.024, ps * 0.6), M = knight_M;
if (b < 0 || b > 0.8 || u < 0 || u > 0.92) return null;
const bone = (p, q, w) => { const [dd] = knight_capsule(u, b, p[0], p[1], q[0], q[1]); return dd < M.max(w, th); };
const sk = ((u - 0.215) / 0.085) ** 2 + ((b - 0.665) / 0.09) ** 2;
if (sk < 1) {
if (((u - 0.262) / 0.026) ** 2 + ((b - 0.648) / 0.026) ** 2 < 1) return [R.bone, 0.08, 0, 0]; // its socket
if (u > 0.255 && b < 0.615) return [R.bone, 0.45, 0.3, -0.5]; // under its cheek
return [R.bone, 1.05, (u - 0.215) / 0.085 * 0.8, (b - 0.665) / 0.09 * 0.8];
}
if (u > 0.2 && u < 0.29 && b > 0.54 && b < 0.585 && !(u > 0.235 && b > 0.56)) return [R.bone, 0.8, 0.4, -0.4]; // the jaw
const mt = 0.5 + 0.03 * M.sin(u * 70);
if (u > 0.04 && u < 0.27 && b > mt && b < 0.6 - (u - 0.04) * 0.25) { const ck = ((M.floor(u / M.max(0.022, ps)) + M.floor(b / M.max(0.022, ps))) & 1); return [ck ? R.rust : R.iron, ck ? 0.8 : 1.0, (u - 0.15) * 3, 0.3]; }
if (bone([0.15, 0.53], [0.19, 0.33], 0.02) || bone([0.19, 0.33], [0.42, 0.26], 0.017)) return [R.bone, 0.95, 0.1, 0.5];
if (bone([0.42, 0.26], [0.47, 0.2], 0.013) || bone([0.42, 0.26], [0.45, 0.18], 0.012)) return [R.bone, 0.8, 0.2, 0];
if (M.hypot(u - 0.47, b - 0.29) < M.max(0.03, th)) return [R.bone, 1.1, 0.4, 0.6]; // the knee
if (bone([0.22, 0.09], [0.47, 0.29], 0.024)) return [R.bone, 0.95, 0, 0.6];
if (bone([0.47, 0.29], [0.6, 0.03], 0.02)) return [R.bone, 0.85, 0.6, 0.2];
if (bone([0.58, 0.015], [0.69, 0.012], 0.014)) return [R.bone, 0.75, 0, 0.5]; // the foot
const rc = ((u - 0.15) / 0.12) ** 2 + ((b - 0.4) / 0.13) ** 2;
if (rc < 1 && u > 0.08) { const rb = ((b - 0.27 + (u - 0.1) * 0.3) / 0.05) % 1; if (rb < 0.5) return [R.bone, 1.0 - (u - 0.08) * 0.9, (u - 0.15) * 4, 0.3]; return [R.cloth, 0.25, 0, 0]; }
if (u < 0.1 + b * 0.02 && u > 0.045 && b > 0.12 && b < 0.58) return [R.bone, ((b / 0.035) % 1) < 0.3 ? 0.45 : 0.85, 0.3, 0];
if (((u - 0.17) / 0.12) ** 2 + ((b - 0.09) / 0.065) ** 2 < 1) return [R.bone, b > 0.11 ? 1.0 : 0.7, (u - 0.17) * 3, (b - 0.09) * 8];
if (bone([0.25, 0.04], [0.62, 0.035], 0.018) || bone([0.62, 0.035], [0.88, 0.02], 0.016)) return [R.bone, 0.62, 0, 0.6];
if (b < 0.035 + 0.01 * M.sin(u * 40) && u < 0.62) return [R.cloth, 0.85 + 0.2 * M.sin(u * 55), 0, 0.8];
return null;
},
};
const knight_SIZE = { skullhelm: [0.24, 0.36], helm: [0.22, 0.3], skull: [0.12, 0.18], pouch: [0.24, 0.17], shield: [0.36, 0.66], stuck: [0.2, 0.76], skeleton: [0.95, 0.82] };
const knight_items = function (L, G, Ls, front = true) {
const C = knight_H, R = knight_R, lights = knight_lights(Ls), lit = knight_lit, shapes = knight_SHAPES, M = knight_M;
const vis = knight_ITEMS.filter(it => it.z - G.cz > 1.2 && (it.z <= C.ZK) === front).sort((p, q) => q.z - p.z);
const T = Layer(L.w, L.h);
for (const it of vis) {
const fy = knight_floorY(it.z), [bx, by, sc] = knight_proj(G, it.x, fy, it.z), [wa, hb] = knight_SIZE[it.k], sh = shapes[it.k];
if (sc < 3) continue;
const near = lights.filter(l => M.hypot(l[0] - it.x, l[2] - it.z) < l[5] + 1);
const fl = it.k === 'skeleton' ? (it.x < 0 ? 1 : -1) : it.r ? -1 : 1, ps = 1 / sc;
const x0 = M.max(0, M.floor(bx - wa * sc) - 2), x1 = M.min(L.w - 1, M.ceil(bx + wa * sc) + 2), y0 = M.max(0, M.floor(by - hb * sc) - 2), y1 = M.min(L.h - 1, M.ceil(by) + 1);
if (x0 > x1 || y0 > y1) continue;
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const a = (x + 0.5 - bx) / sc, b = (by - (y + 0.5)) / sc, s = sh(a, b, R, fl, ps); if (!s) continue;
const nx = s[2], ny = s[3], nz = -M.sqrt(M.max(0.08, 1 - nx * nx - ny * ny)), n = M.hypot(nx, ny, nz);
const [v, vf] = knight_lightAt(near, it.x + a, fy + b, it.z - 0.1, nx / n, ny / n, nz / n, Ls.amb, s[4] || 0);
T.d[y * L.w + x] = lit(s[0], s[1] * v, s[1] * vf, x, y, 0.35, 0.55);
}
T.box = [x0, y0, x1, y1];
if (sc > 5) knight_outline(T, 0.78, knight_C.ink);
knight_put(L, T);
for (let y = y0; y <= y1; y++) T.d.fill(null, y * L.w + x0, y * L.w + x1 + 1); // clear what was drawn (and its edge)
if (y0 > 0) T.d.fill(null, (y0 - 1) * L.w + x0, (y0 - 1) * L.w + x1 + 1);
T.box = null;
}
};
const knight_decalAt = function (T, x, z, ps) {
const R = knight_R, D = knight_DB[knight_M.floor(z) + 60]; if (!D) return false;
for (let i = 0; i < D.length; i++) {
const g = D[i], dx = x - g.x, dz = z - g.z; if (dx * dx + dz * dz > 0.7) continue;
if (g.k === 'coin') {
const r2 = dx * dx + dz * dz * 3, rr = knight_M.max(g.l, ps * 0.6);
if (r2 < rr * rr) { T.ramp = R.gold; T.alb = dz < 0 ? 1.0 : 1.35; T.ny = 0; T.nz = -0.4; T.wet = 0; return true; }
if (r2 < (rr + ps * 0.7) ** 2 && dz > 0) { T.alb *= 0.4; } // its shadow
continue;
}
const ca = knight_M.cos(g.a), sa = knight_M.sin(g.a), u = dx * ca + dz * sa, v = -dx * sa + dz * ca, half = g.l / 2;
if (g.k === 'crack') { // cracks running out from where the blade went in, the near lip of each catching the light
for (let j = 0; j < 5; j++) {
const an = g.a + j * 1.26 + 0.3 * knight_M.sin(j * 7), c2 = knight_M.cos(an), s2 = knight_M.sin(an), along = dx * c2 + dz * s2, across = -dx * s2 + dz * c2;
const len = half * (0.55 + 0.45 * knight_hash(j, 1, 67)); if (along < 0 || along > len) continue;
const w = knight_M.max(0.012, ps * 0.45) * (1.6 - along / len), off = 0.03 * knight_M.sin(along * 30 + j);
if (knight_M.abs(across - off) < w) { T.alb = 0.06; T.wet = 0; return true; }
if (knight_M.abs(across - off - w * 1.6) < w * 0.8) { T.alb *= 1.6; return true; }
}
if (dx * dx + dz * dz < 0.012) { T.alb = 0.05; return true; }
continue;
}
if (knight_M.abs(u) > half + 0.05) continue;
if (g.k === 'tip') { // the snapped-off end of a blade
const w = 0.03 * (1 - (u + half) / g.l * 0.85);
if (knight_M.abs(v) < knight_M.max(w, ps * 0.45) && knight_M.abs(u) < half) { T.ramp = R.steel; T.alb = knight_M.abs(v) < w * 0.4 ? 1.35 : 0.9; T.nz = -0.3; T.wet = 0; return true; }
} else if (g.k === 'bones') {
const knob = knight_M.min(knight_M.hypot(u - half, v), knight_M.hypot(u + half, v)) < knight_M.max(0.035, ps * 0.6);
if (knight_M.abs(v) < knight_M.max(0.018, ps * 0.4) || knob) { T.ramp = R.bone; T.alb = 0.85; T.wet = 0; return true; }
const v2 = v - 0.08 - u * 0.4; if (knight_M.abs(v2) < knight_M.max(0.016, ps * 0.4) && knight_M.abs(u) < half * 0.7) { T.ramp = R.bone; T.alb = 0.7; T.wet = 0; return true; }
}
}
return false;
};
const knight_dropTorch = function (L, G, k) {
const C = knight_H, R = knight_R, D = C.DT, fy = C.LH;
const [hx, hy, sc] = knight_proj(G, D[0], fy + 0.05, D[2]), [ex, ey] = knight_proj(G, D[0] + 0.42, fy + 0.03, D[2] - 0.4);
const n = knight_M.max(2, knight_M.ceil(knight_M.hypot(ex - hx, ey - hy)));
for (let j = 0; j <= n; j++) { const x = knight_M.floor(hx + (ex - hx) * j / n), y = knight_M.floor(hy + (ey - hy) * j / n), v = 0.12 + 0.6 * k * (1 - j / n); L.p(x, y, knight_lit(R.wood, v, v * 0.8, x, y, 0.4)); if (sc > 30) L.p(x, y - 1, knight_lit(R.wood, v * 1.2, v, x, y - 1, 0.4)); }
const hr = knight_M.max(1, 0.06 * sc);
for (let y = knight_M.floor(hy - hr); y <= hy; y++) for (let x = knight_M.floor(hx - hr * 1.3); x <= hx + hr * 0.6; x++) L.p(x, y, knight_q(R.fire, (0.25 + 0.4 * knight_hash(x, y, 7)) * knight_M.max(0.3, k), x, y, 0.5));
};
const knight_TIMES = { enter: 9200 };
const knight_T = { RISE: 2600, WALK: 3600, TILT: 4900, KD: 3250, SLIDE: 6100, BACK: 6750, WRENCH: 7000, SLAM: 7700, IDLE: 8240 };
const knight_CZ0 = -17, knight_CZW = 2, knight_VYW = 76, knight_VYC = 113; // the walk's start and end, its horizon; the horizon once the view has looked up
const knight_NZ = 28; // the draw back's pictures: 0 at the foot of the steps (looking up) .. NZ the last frame
const knight_camZ = function (u) {
if (u <= 150) return knight_CZ0;
if (u >= knight_T.WALK) return knight_CZW;
const q = knight_M.pow((u - 150) / (knight_T.WALK - 150), 0.8);
return knight_CZ0 + (knight_CZW - knight_CZ0) * q * q * (3 - 2 * q);
};
const knight_STEPS = (() => {
const C = knight_H, out = []; let z = knight_CZ0;
while (z < knight_CZW - 0.12) { out.push(z); z += knight_M.min(0.7, 0.03 * (C.ZK - z) * (C.ZK - z) / C.ZK); }
out.push(knight_CZW);
return out;
})();
const knight_ST0 = knight_STEPS.map((z) => { let a = 0, b = knight_T.WALK; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (knight_camZ(m) < z - 1e-9) a = m; else b = m; } return b; });
const knight_STT = knight_STEPS.map((z, k) => k + 1 < knight_STEPS.length ? (knight_ST0[k] + knight_ST0[k + 1]) / 2 : knight_T.WALK);
const knight_stepOf = function (u) { const z = knight_camZ(u), S = knight_STEPS; let k = 0; while (k + 1 < S.length && S[k + 1] <= z + 1e-9) k++; return k; };
const knight_KD = knight_T.KD;
const knight_KT = (() => { // each pair catches when the eye is some 13 m short of it (and never two at once); all burn before we look up
const C = knight_H, out = C.TZ.map(() => -1); let last = -1e9;
for (let i = C.TZ.length - 1; i >= 0; i--) {
const z = C.TZ[i] - 13; if (C.TZ[i] < knight_CZ0 + 6) continue; // behind us, or too close to see catch
let a = 0, b = knight_T.WALK; for (let j = 0; j < 40; j++) { const m = (a + b) / 2; if (knight_camZ(m) < z) a = m; else b = m; }
out[i] = knight_M.round(knight_M.min(3100, knight_M.max(250, b, last + 450)) / 10) * 10; last = out[i];
}
return out;
})();
const knight_ramp = function (u, a, b) { return knight_cl((u - a) / (b - a)); };
const knight_kindle = function (u, T0) { if (T0 < 0 || u < T0) return 0; const d = u - T0; return d < 80 ? 0.25 : d < 180 ? 0.5 : d < 300 ? 0.85 : d < 430 ? 1.2 : 1; }; // a catch, the flame climbing, a flare, settled
const knight_lightsAt = function (u) {
const qz = (v) => knight_M.round(v * 4) / 4;
return {
tor: knight_KT.map(T0 => T0 < 0 ? 0 : qz(knight_ramp(u, T0 + 60, T0 + 420))),
drop: u < knight_KD ? 0.15 : qz(0.15 + 0.85 * knight_ramp(u, knight_KD + 50, knight_KD + 350)), gate: 1,
amb: knight_M.round((0.45 + 0.55 * knight_ramp(u, 300, 3500)) * 10) / 10,
};
};
const knight_tiltVy = function (u) { const q = knight_ramp(u, knight_T.RISE, knight_T.TILT), e = q * q * (3 - 2 * q); return knight_VYW + (knight_VYC - knight_VYW) * e; };
const knight_stepRise = function (k) {
const t1 = k + 1 < knight_ST0.length ? knight_M.min(knight_ST0[k + 1], knight_T.WALK) : knight_T.WALK;
if (t1 <= knight_T.RISE) return [knight_VYW, 0];
const v0 = knight_M.floor(knight_tiltVy(knight_ST0[k])), v1 = knight_M.ceil(knight_tiltVy(t1));
return [v1, v1 - v0];
};
const knight_backI = function (u) { const q = knight_ramp(u, knight_T.SLIDE, knight_T.BACK); return knight_M.round(q * q * (3 - 2 * q) * knight_NZ); };
const knight_DORMANT = { hb: 1, ht: -1, sh: 0, kn: 0, sw: 2, grip: 0, cv: 1 };
const knight_glintsOf = function (G, Ls) {
const C = knight_H, out = [], lights = knight_lights(Ls);
for (const g of knight_DECALS) {
if (g.k !== 'coin' || g.z - G.cz < 1.2) continue;
const fy = knight_floorY(g.z), [x, y, sc] = knight_proj(G, g.x, fy, g.z);
if (sc < 14 || x < 0 || x >= G.W || y < 0 || y >= G.H) continue;
const [, vf] = knight_lightAt(lights, g.x, fy + 0.01, g.z, 0, 1, 0, 0);
if (vf > 0.25) out.push(knight_M.floor(x), knight_M.floor(y - 0.5));
}
return out;
};
const knight_SETS = new Map();
const knight_set = function (W, H, cz, vy, tag) {
const key = W + 'x' + H + '|' + tag; let S = knight_SETS.get(key);
if (S) return S;
if (knight_SETS.size > 80) knight_SETS.clear();
const C = knight_H, G = knight_geom(W, H, cz, vy), Ls = knight_LIT;
const bg = knight_hall(G, Ls);
for (const z of C.TZ.slice().sort((a, b) => b - a)) if (z - G.cz > 0.8) for (const s of [-1, 1]) knight_sconce(bg, G, s, z, 1);
knight_items(bg, G, Ls, false);
const front = Layer(W, H);
knight_dropTorch(front, G, 1);
knight_items(front, G, Ls, true);
front.box = knight_box(front);
const [ax, ay, sc] = knight_proj(G, 0, C.LH, C.ZK);
S = { G, bg, front, ax: knight_M.round(ax), ay: knight_M.round(ay), s: sc / C.KU, glints: knight_glintsOf(G, Ls), tag: tag + '|' + H };
S.cracks = knight_cracksOf(S);
knight_SETS.set(key, S);
return S;
};
const knight_static = function (W, H) { return knight_set(W, H, knight_H.CZE, knight_H.VYE, 'full'); };
const knight_close = function (W, H) { return knight_set(W, H + knight_M.ceil(knight_VYC - knight_tiltVy(knight_T.WALK)), knight_CZW, knight_VYC, 'close'); };
const knight_backSet = function (W, H, i) {
if (i <= 0) return knight_close(W, H);
if (i >= knight_NZ) return knight_static(W, H);
const C = knight_H, a = 1 / (C.ZK - knight_CZW), b = 1 / (C.ZK - C.CZE), f = i / knight_NZ;
return knight_set(W, H, C.ZK - 1 / (a + (b - a) * f), knight_VYC + (C.VYE - knight_VYC) * f, 'z' + i);
};
const knight_setAt = function (W, H, u) {
const T = knight_T;
if (u >= T.BACK) return [knight_static(W, H), 0];
if (u >= T.SLIDE) return [knight_backSet(W, H, knight_backI(u)), 0];
return [knight_close(W, H), knight_M.round(knight_VYC - knight_tiltVy(u))];
};
const knight_pose = function (S, P) {
return knight_part(S.G, 'pose|' + S.tag + '|' + knight_poseKey(P), () => {
const K = knight_figure(S.G, S.bg, P, S.s, S.ax, S.ay, knight_LIT), b = K.box, w = b[2] - b[0] + 1, h = b[3] - b[1] + 1, d = new Array(w * h);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) d[y * w + x] = K.d[(y + b[1]) * K.w + x + b[0]];
return { x0: b[0], y0: b[1], w, h, d, g: (x, y) => (x < b[0] || y < b[1] || x > b[2] || y > b[3]) ? null : d[(y - b[1]) * w + x - b[0]] };
});
};
const knight_putPose = function (out, C, dy = 0) {
const W = out.w, H = out.h, od = out.d, d = C.d;
for (let y = 0; y < C.h; y++) { const yy = y + C.y0 + dy; if (yy < 0 || yy >= H) continue; const r = yy * W + C.x0, q = y * C.w; for (let x = 0; x < C.w; x++) { const c = d[q + x]; if (c) od[r + x] = c; } }
};
const knight_walkStep = function (W, H, k) {
return knight_part({ W }, 'walk|' + H + '|' + k, () => {
const C = knight_H, [vyR, ex] = knight_stepRise(k), G = knight_geom(W, H + ex, knight_STEPS[k], vyR), Ls = knight_lightsAt(knight_STT[k]);
const bg = knight_hall(G, Ls);
for (let i = C.TZ.length - 1; i >= 0; i--) { const z = C.TZ[i]; if (z - G.cz > 0.8) for (const s of [-1, 1]) knight_sconce(bg, G, s, z, Ls.tor[i]); }
knight_items(bg, G, Ls, false);
const [ax, ay, sc] = knight_proj(G, 0, C.LH, C.ZK), s = sc / C.KU;
const K = knight_figure(G, bg, knight_DORMANT, s, ax, ay, Ls);
const comp = Layer(W, H + ex), mask = new Uint8Array(W * (H + ex)), d = comp.d, kd = K.d;
for (let i = 0; i < d.length; i++) { d[i] = bg.d[i]; if (kd[i]) { d[i] = kd[i]; mask[i] = 1; } }
const front = Layer(W, H + ex);
knight_dropTorch(front, G, Ls.drop);
knight_items(front, G, Ls, true);
for (let i = 0; i < d.length; i++) if (front.d[i]) d[i] = front.d[i];
return { G, comp, mask, ax, ay, s, ex, glints: knight_glintsOf(G, Ls) };
});
};
const knight_cracksOf = function (S) {
const G = S.G, W = G.W, H = G.H, bd = S.bg.d, rr = rnd(91), out = [], cx = S.ax, cy = S.ay, seen = new Set();
const put = (x, y, c, r) => { if (x < 0 || x >= W || y < 0 || y >= H || y < cy - 3) return; const i = y * W + x; if (seen.has(i)) return; seen.add(i); out.push(i, c, r); };
const dark = knight_R.hst[0];
for (let j = 0; j < 9; j++) {
const sd = j % 2 ? 1 : -1; let x = cx + sd, y = cy - (j < 4 ? 1 : 0), r = 0;
const len = 10 + rr() * (j < 4 ? 30 : 16), dn = j >= 6 ? 0.35 : 0.08;
while (r < len) {
x += sd; r += 1;
if (rr() < dn) y += 1; else if (rr() < 0.08 && y > cy - 2) y -= 1;
if (y >= H) break;
put(x, y, dark, r);
const lip = bd[(y + 1) * W + x]; if (lip && y + 1 < H) put(x, y + 1, knight_mix(lip, '#b48a5c', 0.35), r + 0.5); // the near lip, catching the light
if (rr() < 0.12) { // a branch
let bx = x, by = y; for (let b = 0; b < 3 + rr() * 6; b++) { bx += sd; if (rr() < 0.5) by += 1; put(bx, by, dark, r + b + 1); }
}
}
}
return out;
};
const knight_embers = function (out, G, t, k, mask) {
if (k <= 0) return;
const R = knight_R, C = knight_H;
for (let i = 0; i < 14; i++) {
const sp = 0.35 + 0.3 * knight_hash(i, 1, 5), ph = knight_hash(i, 2, 5), s = ((t / 1000) * sp / 3.2 + ph) % 1;
const gx = (knight_hash(i, 3, 5) - 0.5) * 2 * (knight_RO - 0.4) + knight_M.sin(s * 9 + i) * 0.12, gy = C.LH + 0.1 + s * 5.0;
const [x, y] = knight_proj(G, gx, gy, C.ZG - 0.3), xi = knight_M.floor(x), yi = knight_M.floor(y);
if (knight_hash(i, knight_M.floor(t / 180), 7) > k || xi < 0 || yi < 0 || xi >= G.W || yi >= G.H || (mask && mask[yi * G.W + xi])) continue;
out.p(xi, yi, R.fire[s < 0.3 ? 8 : s < 0.65 ? 6 : 4]);
}
};
const knight_glint = function (out, L, t, dy = 0) {
const g = knight_R.gold;
for (let j = 0; j < L.length; j += 2) {
const h = knight_hash(j, knight_M.floor(t / 110), 93); if (h > 0.05) continue;
const x = L[j], y = L[j + 1] + dy; out.p(x, y, g[10]);
if (h < 0.025) { const c = knight_C.fl[1]; for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const o = out.g(x + dx, y + dy); if (o) out.p(x + dx, y + dy, knight_mix(o, c, 0.6)); } }
}
};
const knight_motes = function (out, G, list, u) {
const mixf = knight_mix, Mr = knight_M.round;
for (let j = 0; j < list.length; j += 9) {
const x0 = list[j], y0 = list[j + 1], vx = list[j + 2], vy = list[j + 3], gr = list[j + 4], s = list[j + 5], life = list[j + 6], c = list[j + 7], a = list[j + 8], dt = (u - s) / 1000;
if (dt < 0 || dt * 1000 > life) continue;
const x = Mr(x0 + vx * dt), y = Mr(y0 + vy * dt + 0.5 * gr * dt * dt);
if (x < 0 || y < 0 || x >= G.W || y >= G.H) continue;
const f = 1 - dt * 1000 / life, cur = out.d[y * G.W + x]; if (!cur) continue;
out.d[y * G.W + x] = a == null ? c : mixf(cur, c, Mr(a * (0.4 + 0.6 * f) * 20) / 20);
}
};
const knight_dustOf = function (S) {
if (S.dust) return S.dust;
const K = knight_pose(S, knight_DORMANT), out = [], k = S.s;
for (let x = K.x0; x < K.x0 + K.w; x++) {
if (knight_M.abs(x - S.ax) > 26 * k) continue;
let y0 = -1; for (let y = K.y0; y < S.ay - 30 * k; y++) if (K.g(x, y)) { y0 = y + 1; break; } // under the dark outline
if (y0 < 0) continue;
for (let j = 0; j < 3; j++) {
if (j && knight_hash(x, y0 + j, 61) > (j === 1 ? 0.6 : 0.25)) continue;
const c = K.g(x, y0 + j); if (c) out.push(x, y0 + j, knight_mix(c, '#8f877c', 0.5 - j * 0.12));
}
}
S.dust = out;
return out;
};
const knight_PM = new Map();
const knight_puffs = function (S) {
const G = S.G, key = G.W + '|' + S.tag; let P = knight_PM.get(key); if (P) return P;
if (knight_PM.size > 80) knight_PM.clear();
const rr = rnd(77), R = knight_R, T = knight_T, cx = S.ax, fy = S.ay, k = S.s, tag = S.tag.split('|')[0];
let slide = [];
const sparks = [], slam = [], jump = [];
if (tag === 'close') { // the breath: the dust slides off his plates
const D = knight_dustOf(S);
for (let j = 0; j < D.length; j += 3) { const x = D[j], y = D[j + 1]; slide.push(x, y, knight_M.sign(x - cx) * (4 + rr() * 8) * k, (2 + rr() * 6) * k, 140 * k, T.SLIDE + knight_M.abs(x - cx) * 4 / k + rr() * 150, 380 + rr() * 220, '#8f877c', 0.7); }
}
else { // the same dust, seen from further back
const S0 = knight_close(G.W, G.H), L = knight_puffs(S0).slide, r = S.s / S0.s; slide = L.slice();
for (let j = 0; j < L.length; j += 9) { slide[j] = cx + (L[j] - S0.ax) * r; slide[j + 1] = fy + (L[j + 1] - S0.ay) * r; slide[j + 2] *= r; slide[j + 3] *= r; slide[j + 4] *= r; }
}
if (tag === 'full') { // the wrench: sparks off the blade's edges and chips of the landing flying from the hole
for (let i = 0; i < 30; i++) { const s = T.WRENCH + rr() * 120, a = -knight_M.PI / 2 + (rr() - 0.5) * 2.4, v = (50 + rr() * 90) * k; sparks.push(cx + (rr() - 0.5) * 4 * k, fy - 1, knight_M.cos(a) * v, knight_M.sin(a) * v, 260 * k, s, 120 + rr() * 120, knight_C.fl[knight_M.floor(rr() * 3)], null); }
for (let i = 0; i < 12; i++) { const s = T.WRENCH + 10 + rr() * 100, a = -knight_M.PI / 2 + (rr() - 0.5) * 2, v = (30 + rr() * 50) * k; sparks.push(cx + (rr() - 0.5) * 6 * k, fy - 1, knight_M.cos(a) * v, knight_M.sin(a) * v, 300 * k, s, 150 + rr() * 90, R.hst[10 + knight_M.floor(rr() * 4)], null); }
}
if (tag === 'full') { // the slam: grit skidding out low along the landing, the dust on the steps jumping, a low cloud round his feet, chips of stone
for (let i = 0; i < 28; i++) { const sd = rr() < 0.5 ? -1 : 1, a = (0.08 + rr() * 0.45), v = (30 + rr() * 50) * k; slam.push(cx + sd, fy - 1, sd * knight_M.cos(a) * v, -knight_M.sin(a) * v, 160 * k, T.SLAM + rr() * 50, 280 + rr() * 320, rr() < 0.5 ? '#d8c4a0' : '#b7a383', null); }
for (const f of [-17, 17]) for (let i = 0; i < 16; i++) slam.push(cx + f * k + (rr() - 0.5) * 10 * k, fy - rr() * 2, knight_M.sign(f) * (3 + rr() * 12) * k + (rr() - 0.5) * 6, -(4 + rr() * 9) * k, 0, T.SLAM + 10 + rr() * 60, 600 + rr() * 600, rr() < 0.5 ? '#8f8270' : '#6f6558', 0.6);
for (let i = 0; i < 14; i++) { const a = -knight_M.PI / 2 + (rr() - 0.5) * 2.6, v = (40 + rr() * 60) * k; slam.push(cx + (rr() - 0.5) * 6 * k, fy - 1, knight_M.cos(a) * v, knight_M.sin(a) * v, 320 * k, T.SLAM + rr() * 40, 250 + rr() * 200, R.hst[11 + knight_M.floor(rr() * 3)], null); }
for (let i = 0; i < 90; i++) { const x = cx + (rr() - 0.5) * 2 * (8 + rr() * 120), y = fy + 2 + knight_M.pow(rr(), 0.7) * (G.H - fy - 3); jump.push(x, y, knight_M.sign(x - cx) * rr() * 4, -(10 + rr() * 14), 170, T.SLAM + knight_M.abs(x - cx) * 1.1 + rr() * 30, 180 + rr() * 120, rr() < 0.5 ? '#8f8270' : '#6f6558', 0.65); }
}
P = { slide, sparks, slam, jump };
knight_PM.set(key, P);
return P;
};
const knight_shake = function (d, W, H, sx, sy) {
const o = d.slice();
for (let y = 0; y < H; y++) {
const ys = y - sy < 0 ? 0 : y - sy >= H ? H - 1 : y - sy, r = ys * W, w = y * W;
for (let x = 0; x < W; x++) { const xs = x - sx < 0 ? 0 : x - sx >= W ? W - 1 : x - sx; d[w + x] = o[r + xs]; }
}
};
const knight_key = function (u, K) { let v = K[0][1]; for (const [ms, val] of K) if (u >= ms) v = val; return v; }; // stepped: held drawings
const knight_idleState = function (t) {
const ph = (t % 4600) / 4600;
return {
P: { hb: 0, ht: 0, sh: ph > 0.3 && ph < 0.74 ? 1 : 0, kn: 0, sw: 0, grip: 0, cv: [1, 2, 1, 0][knight_M.floor(t / 650) % 4] },
visor: 0.55 + 0.1 * knight_M.sin(t / 2300 * knight_M.PI * 2), lvD: 1, cower: false, crackR: 99, dust: false, hole: false, shake: 0,
};
};
const knight_awake = function (u, t) {
const I = knight_idleState(t), T = knight_T;
if (u >= T.IDLE) return I;
const S = Object.assign({}, I);
S.visor = knight_key(u, [[0, 0], [4900, 0.15], [4940, 0.05], [4980, 0.4], [5020, 1], [5180, 0.9], [5260, 0.75], [5340, 0.68], [5420, I.visor]]); // a catch, a gutter, the flare, settling
const P = Object.assign({}, knight_DORMANT);
P.hb = knight_key(u, [[0, 1], [5400, 0.5], [5550, 0], [7700, 0.5], [7820, 0]]);
P.ht = knight_key(u, [[0, -1], [5700, -0.5], [5850, 0]]);
P.sh = knight_key(u, [[0, 0], [6000, 1], [6130, 2], [6250, 3], [6550, 2], [6680, 1], [7050, 2], [7370, 3], [7700, 0], [8140, I.P.sh]]);
P.cv = knight_key(u, [[0, 1], [6100, 2], [6300, 0], [6500, 2], [6700, 1], [7720, 0], [7940, 2], [8140, I.P.cv]]);
P.grip = u >= 6700 && u < 8190 ? 1 : 0;
P.kn = knight_key(u, [[0, 0], [6800, 1], [6950, 0], [7700, 2], [7900, 1], [8140, 0]]);
P.sw = knight_key(u, [[0, 2], [6950, 5], [7030, 9], [7110, 12], [7250, 11], [7480, 13], [7640, 5], [7700, -2], [7840, -1], [8040, 0]]);
S.P = P;
if (u >= T.SLAM && u < T.SLAM + 200) S.visor = knight_M.max(S.visor, 0.95 - (u - T.SLAM) / 200 * 0.3); // his eyes flare with the blow
S.lvD = knight_kindle(u, knight_KD);
S.cower = u >= T.SLAM && u < T.SLAM + 340;
S.crackR = u < T.SLAM ? 6 : 6 + 40 * knight_ramp(u, T.SLAM, T.SLAM + 160);
S.hole = P.sw >= 7;
S.dust = u < T.SLIDE;
S.shake = u >= T.SLAM && u < T.SLAM + 160 ? [1, 0, 1, 0][knight_M.floor((u - T.SLAM) / 40)] : 0;
return S;
};
const knight_flames = function (out, G, t, lvOf, lvD, cower) {
const C = knight_H;
for (let i = 0; i < C.TZ.length; i++) {
const z = C.TZ[i]; if (z - G.cz <= 0.8) continue;
const lv = lvOf(i); if (lv <= 0) continue;
for (const s of [-1, 1]) {
const [hx, hy, sc] = knight_proj(G, s * (C.HW - 0.3), C.TY + 0.12, z);
if (hx < -20 || hx > G.W + 20) continue;
knight_flameAt(out, hx + 0.5, hy + 0.5, sc, cower ? lv * 0.7 : lv, t, i * 0.37 + (s > 0 ? 0.5 : 0), cower ? -s * 0.9 : 0);
}
}
const [hx, hy, sc] = knight_proj(G, C.DT[0], C.LH + 0.04, C.DT[2]);
knight_flameAt(out, hx, hy, sc, cower ? lvD * 0.65 : lvD, t, 0.9, cower ? 0.8 : 0, 0.3);
};
const knight_walkFrame = function (W, H, t, u) {
const WS = knight_walkStep(W, H, knight_stepOf(u)), G = WS.G;
const o = WS.ex ? knight_M.max(0, knight_M.min(WS.ex, knight_M.round(G.vy - knight_tiltVy(u)))) : 0, Gw = WS.ex ? knight_geom(W, H, G.cz, G.vy - o) : G, off = o * W;
const out = Layer(W, H), d = out.d, cd = WS.comp.d;
for (let i = 0; i < d.length; i++) d[i] = cd[i + off];
knight_embers(out, Gw, t, 1, off ? WS.mask.subarray(off) : WS.mask);
knight_flames(out, Gw, t, (i) => knight_kindle(u, knight_KT[i]), u < knight_KD ? 0.05 : knight_kindle(u, knight_KD), false);
knight_glint(out, WS.glints, t, -o);
return out;
};
const knight_frame = function (S, o, W, H, t, u, st) {
const G = S.G, Gw = o ? knight_geom(W, H, G.cz, G.vy - o) : G, off = o * W;
const out = Layer(W, H), d = out.d, bd = S.bg.d;
for (let i = 0; i < d.length; i++) d[i] = bd[i + off];
knight_embers(out, Gw, t, 1, null);
const CR = S.cracks;
for (let j = 0; j < CR.length; j += 3) if (CR[j + 2] <= st.crackR) { const i = CR[j] - off; if (i >= 0 && i < d.length) d[i] = CR[j + 1]; }
if (st.hole) for (const [dx, dy] of [[-1, 0], [0, 0], [1, 0], [0, -1], [-1, -1], [1, -1]]) out.p(S.ax + dx, S.ay - o + dy, knight_R.hst[0]);
const PZ = u !== Infinity ? knight_puffs(S) : null;
if (PZ) knight_motes(out, Gw, PZ.jump, u);
knight_putPose(out, knight_pose(S, st.P), -o);
if (st.dust) { const D = knight_dustOf(S); for (let j = 0; j < D.length; j += 3) out.p(D[j], D[j + 1] - o, D[j + 2]); }
const fd = S.front.d;
for (let i = 0; i < d.length; i++) { const c = fd[i + off]; if (c) d[i] = c; }
knight_flames(out, Gw, t, () => 1, st.lvD, st.cower);
knight_glint(out, S.glints, t, -o);
knight_visor(out, st.P, st.visor, S.s, S.ax, S.ay - o);
if (PZ) { knight_motes(out, Gw, PZ.slide, u); knight_motes(out, Gw, PZ.sparks, u); knight_motes(out, Gw, PZ.slam, u); }
if (st.shake) knight_shake(d, W, H, 0, st.shake);
return out;
};
const knight_LATER = new Map();
const knight_backWork = function (W, H) {
const out = [], seen = new Set();
for (let u = knight_T.SLIDE; u < knight_T.BACK; u += 4) {
const i = knight_backI(u); if (i <= 0 || i >= knight_NZ) continue;
const P = knight_awake(u, 0).P, key = i + '|' + knight_poseKey(P);
if (!seen.has(i)) { seen.add(i); out.push(() => knight_puffs(knight_backSet(W, H, i))); }
if (!seen.has(key)) { seen.add(key); out.push(() => knight_pose(knight_backSet(W, H, i), P)); }
}
return out;
};
const knight_later = function (W, H, u) {
const T = knight_T, q = knight_LATER.get(W + 'x' + H);
if (q && q.length && ((u > 150 && u < T.RISE - 100) || (u > T.TILT && u < T.SLIDE - 50))) q.shift()();
};
const knight_letBack = function (W, H) {
if (!knight_SETS.has(W + 'x' + H + '|z1')) return;
for (let i = 1; i < knight_NZ; i++) { knight_SETS.delete(W + 'x' + H + '|z' + i); knight_PM.delete(W + '|z' + i + '|' + H); }
for (const k of [...knight_PARTS.keys()]) if (k.startsWith(W + '|pose|z')) knight_PARTS.delete(k);
};
const knight_compose = function (W, H, t, u) {
if (u === Infinity) { knight_letBack(W, H); return knight_frame(knight_static(W, H), 0, W, H, t, u, knight_idleState(t)); }
knight_later(W, H, u);
if (u < knight_T.WALK) return knight_walkFrame(W, H, t, u);
const [S, o] = knight_setAt(W, H, u);
return knight_frame(S, o, W, H, t, u, knight_awake(u, t));
};
const knight_warm = function (W, H) {
const S = knight_static(W, H), T = knight_T;
if (!S.warm) {
S.warm = true;
for (let k = 0; k < knight_STEPS.length; k++) knight_walkStep(W, H, k);
const C0 = knight_close(W, H);
for (let u = T.WALK; u < T.IDLE; u += 10) {
const i = u < T.SLIDE ? 0 : knight_backI(u);
if (i <= 0) knight_pose(C0, knight_awake(u, 0).P); else if (i >= knight_NZ) knight_pose(S, knight_awake(u, 0).P);
}
knight_dustOf(C0); knight_puffs(C0); knight_puffs(S);
for (let t = 0; t < 4600 * 2; t += 50) knight_pose(S, knight_idleState(t).P);
for (const u of [0, T.RISE + 400, T.WALK, T.SLAM + 10, T.SLAM + 50]) knight_compose(W, H, u, u);
knight_compose(W, H, 0, Infinity);
}
knight_LATER.set(W + 'x' + H, knight_backWork(W, H));
};
function scene_knight(W, H, t, st) {
const u = st && st.in != null ? knight_M.max(0, st.in) : Infinity;
if (u === 0) knight_warm(W, H);
return knight_compose(W, H, t, u >= knight_TIMES.enter ? Infinity : u);
}
return { scene: scene_knight, door: typeof door_knight === 'function' ? door_knight : get('dread').door, kit: typeof kit_knight === 'function' ? kit_knight : get('dread').kit, times: typeof knight_TIMES === 'object' ? knight_TIMES : null };
},
