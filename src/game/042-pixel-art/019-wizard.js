wizard: () => {
const wizard_M = Math;
const wizard_R = {
robe: ['#061012', '#09181a', '#0c2023', '#10292c', '#143336', '#183d40', '#1d484a', '#235354', '#2a5f5f', '#326b6a', '#3c7876', '#478583', '#55948f', '#68a69e'],
mantle: ['#040a0b', '#071012', '#0a1719', '#0e1f21', '#12282a', '#173133', '#1c3b3c', '#224546', '#295051', '#315b5b', '#3a6666', '#467373'],
inner: ['#070c10', '#0b1218', '#101a21', '#15222b', '#1b2b35', '#22343f', '#2a3e4a', '#334955', '#3d5461'],
lining: ['#04090a', '#071012', '#0b1719', '#0f1e21', '#142729', '#193032', '#1f3a3b', '#264444'],
sash: ['#050708', '#090c0e', '#0e1215', '#14191c', '#1a2124', '#21292d', '#293236', '#323c40'],
gold: ['#1a1005', '#2a1b08', '#3d290c', '#523811', '#694916', '#815b1c', '#9a6f23', '#b3842c', '#cb9a38', '#ddb04a', '#ecc764', '#f6dc88', '#fdf0bc'],
thread: ['#1c180c', '#2a2412', '#3a3218', '#4c421f', '#5e5228', '#716232', '#84733e', '#97844b', '#aa955a', '#bca66a', '#cdb87e'],
hat: ['#080b0c', '#0d1214', '#12191b', '#182023', '#1e282b', '#253134', '#2c3a3d', '#344447', '#3d4e50', '#475959', '#526464', '#5e7070', '#6c7e7c'],
felt: ['#0d0c09', '#15130f', '#1e1b15', '#28241c', '#332e23', '#3e382a', '#4a4332', '#574e3b', '#645a44', '#71664e'],
staff: ['#0a0706', '#120d0a', '#1b130f', '#251a14', '#30221a', '#3c2b20', '#4a3527', '#583f2e', '#674a36', '#77563f', '#88634a', '#9a7256'],
leather: ['#0c0807', '#140d0b', '#1d130f', '#271913', '#321f17', '#3e271c', '#4c3022', '#5c3a29', '#6e4631', '#7f5339', '#906142'],
bronze: ['#170e07', '#24170b', '#352210', '#4a3016', '#5e3e1d', '#765026', '#8e6430', '#a87a3c', '#c2924c', '#d8ac62', '#eac67e', '#f8e2a8'],
straw: ['#120d08', '#1e160d', '#2b2013', '#3a2c19', '#4a3920', '#5c4828', '#6e5831', '#82693b', '#967b47', '#aa8e55', '#bea266', '#d2b77a'], // the broom's birch twigs
wood: ['#060506', '#0b080a', '#110c0e', '#181113', '#201719', '#291d1f', '#322426', '#3d2c2c', '#493533', '#573f3a', '#664a42', '#76564b', '#886354'],
stone: ['#080708', '#0d0b0d', '#131012', '#1a1619', '#211c20', '#292227', '#312a2f', '#3a3238', '#433b41', '#4d444b', '#584e55', '#635860', '#6f646b'],
sky: ['#04060f', '#070b1a', '#0a1124', '#0e1830', '#13203c', '#1a2a4c', '#22365e', '#2c4472', '#385488'],
iron: ['#07070b', '#0d0e14', '#14161e', '#1c1f2a', '#262a37', '#323746', '#404657', '#50576a', '#626a7e', '#7a8296'],
parch: ['#18110d', '#241a13', '#33251a', '#443222', '#56412d', '#6a5139', '#806447', '#987856', '#ae8d68', '#c2a27c', '#d4b892', '#e4cca8'],
wax: ['#1e1712', '#30261c', '#463828', '#5e4c36', '#786248', '#94795a', '#ae926e', '#c6ab86', '#dac29e', '#eadab8'],
glass: ['#0c0c16', '#161624', '#222236', '#33334c', '#4a4a66', '#666684', '#8a8aa6', '#b4b4cc'],
globe: ['#05070f', '#0a0e1c', '#0f1528', '#151d36', '#1c2646', '#243156', '#2e3d68'],
tile: ['#5a5040', '#7c705a', '#a89878', '#c8baa0', '#e2d6b8', '#f0e8d4'],
};
const wizard_C = {
ink: '#06080a', orbInk: '#08302c', tileInk: '#231c2c',
orb: ['#06302e', '#0a4846', '#0e625e', '#147e78', '#22988f', '#3cb2a6', '#62cabd', '#90dfd3', '#c6f3ea', '#ffffff'],
lav: '#8ee8dc', amber: '#ffb45a', cool: '#7d9ad6', star: ['#3a4a78', '#6878a8', '#a4b2dc', '#e4ecff'],
rim: ['#5aa69c', '#c4f6ee'],
flame: ['#fffbe8', '#ffe9a0', '#ffc65a', '#f2902e', '#b8501a'],
};
const wizard_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const wizard_bay = function (x, y) { return (wizard_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16; };
const wizard_hash = function (x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = wizard_M.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const wizard_MM = new Map(); // a -> b -> step -> the mix
const wizard_mix = function (a, b, t) {
const k = wizard_M.round(t * 32);
if (k <= 0) return a; if (k >= 32) return b;
let m1 = wizard_MM.get(a); if (m1 === undefined) { if (wizard_MM.size > 4000) wizard_MM.clear(); m1 = new Map(); wizard_MM.set(a, m1); }
let m2 = m1.get(b); if (m2 === undefined) { m2 = []; m1.set(b, m2); }
let v = m2[k]; if (v === undefined) v = m2[k] = mix(a, b, k / 32);
return v;
};
const wizard_cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const wizard_ss = function (a, b, x) { const k = wizard_cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const wizard_q = function (ramp, v, x, y, d = 0.5) {
const n = ramp.length - 1; let f = v * n + (wizard_bay(x, y) - 0.5) * d;
f = wizard_M.round(f); return ramp[f < 0 ? 0 : f > n ? n : f];
};
const wizard_pip = function (P, x, y) {
let c = false;
for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
const xi = P[i][0], yi = P[i][1], xj = P[j][0], yj = P[j][1];
if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
}
return c;
};
const wizard_fill = function (P, fn) {
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
for (const [x, y] of P) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
for (let y = wizard_M.floor(y0); y <= wizard_M.ceil(y1); y++) for (let x = wizard_M.floor(x0); x <= wizard_M.ceil(x1); x++)
if (wizard_pip(P, x + 0.5, y + 0.5)) fn(x, y);
};
const wizard_CALM = new Map();
const wizard_calm = function (W, x, y) {
const M = wizard_M;
x = M.floor(x); y = M.floor(y);
if (y < 0 || y >= 52 || x < 0 || x >= W) return 0;
let A = wizard_CALM.get(W);
if (!A) {
A = new Float32Array(W * 52);
const box = (x, y, x0, y0, x1, y1) => { const dx = M.max(x0 - x, 0, x - x1), dy = M.max(y0 - y, 0, y - y1); return M.max(0, 1 - M.hypot(dx, dy) / 10); };
for (let j = 0; j < 52; j++) for (let i = 0; i < W; i++) A[j * W + i] = M.max(box(i, j, 8, 8, 96, 40), box(i, j, W - 102, 10, W - 8, 36));
wizard_CALM.set(W, A);
}
return A[y * W + x];
};
const wizard_geo = function (W, H, S, V) {
const M = wizard_M, cx = W / 2, vy = 64, f = 150, ax = M.round(W / 2) + 12, nar = W < 300;
const G = { W, H, cx, vy, f, ax, S, V, fy: nar ? 21 : 0, bw: V.bw };
G.proj = (P) => [cx + f * P[0] / P[2], vy - f * P[1] / P[2], P[2]];
G.unproj = (x, y, Z) => [(x - cx) * Z / f, -(y - vy) * Z / f, Z];
G.room = { Zc: 4.6, R: 7.2, Hd: 10.5, Yf: -1.55, Ys: 1.15, phiS: 0.2, sw: 0.3 + 1.6 * S.open, sh: 0.5 };
const od = nar ? 6 : 0;
G.oyF = 25 + od; // the orb, caught in the staff's head
G.ox = ax - 51; G.oy = G.oyF + G.fy;
G.Zo = 3.0; G.Zf = 3.45; // the orb's depth and his
G.O3 = G.unproj(G.ox + 0.5, G.oy + 0.5, G.Zo);
G.astro = [G.ox, 50 + G.fy + (nar ? 4 : 0), nar ? 32 : 36]; G.ox0 = G.ox; // the astrolabe on the wall: centre and radius
G.candle = [ax + 58, 86];
G.C3 = G.unproj(G.candle[0] + 0.5, G.candle[1], 2.3);
G.moon = [ax + 30, 12, 5];
G.lamp = [ax - 146, 50];
G.L3 = G.unproj(G.lamp[0] + 0.5, G.lamp[1] + 0.5, 7.0);
return G;
};
const wizard_RG = 6.4, wizard_GAL = [0.88, 1.04, 1.64], wizard_GPH = [-2.3, 1.36]; // its radius; fascia foot, floor, rail top; its ends
const wizard_galEl = function (phi, y) { // what the gallery's rail is at (phi, y): [ramp, albedo] or null (see through)
const G = wizard_GAL, R = wizard_R;
if (phi < wizard_GPH[0] || phi > wizard_GPH[1] || y < G[0] || y > G[2]) return null;
const s = phi * wizard_RG, fr = (v, p) => ((v / p) % 1 + 1) % 1;
if (y < G[1]) return [R.wood, y > G[1] - 0.035 ? 1.3 : fr(s, 0.9) < 0.04 ? 0.5 : 0.85 + 0.12 * wizard_hash(wizard_M.floor(s / 0.9), 0, 71)];
if (y > G[2] - 0.08) return [R.wood, y > G[2] - 0.03 ? 1.35 : 0.8];
if (fr(s, 2.88) < 0.04) return [R.wood, 1.0];
const f = fr(s, 0.36); if (f < 0.2) return [R.iron, f < 0.09 ? 1.2 : 0.75];
if (y > G[2] - 0.22 && y < G[2] - 0.17) return [R.iron, 0.95];
return null;
};
const wizard_galHit = function (ox, oy, oz, dx, dy, dz, Zc, RR, tmax) {
const M = wizard_M, Rg = wizard_RG, GL = wizard_GAL, ez = oz - Zc;
let best = null, bt = tmax;
const A = dx * dx + dz * dz, B = 2 * (ox * dx + ez * dz), C = ox * ox + ez * ez - Rg * Rg, q = B * B - 4 * A * C;
if (q > 0 && A > 1e-9) { const sq = M.sqrt(q);
for (const tt of [(-B - sq) / (2 * A), (-B + sq) / (2 * A)]) {
if (tt <= 1e-4 || tt >= bt) continue; const y = oy + dy * tt; if (y < GL[0] || y > GL[2]) continue;
const x = ox + dx * tt, z = oz + dz * tt, e = wizard_galEl(M.atan2(x, z - Zc), y); if (!e) continue;
const sn = dx * x + dz * (z - Zc) > 0 ? -1 : 1; bt = tt; best = [tt, x, y, z, sn * x / Rg, 0, sn * (z - Zc) / Rg, e[0], e[1]]; break;
} }
if (M.abs(dy) > 1e-6) for (const [yp, up] of [[GL[0], -1], [GL[1], 1]]) { // its floor, from under and from above
if ((up < 0) !== (oy < yp)) continue; const tt = (yp - oy) / dy; if (tt <= 1e-4 || tt >= bt) continue;
const x = ox + dx * tt, z = oz + dz * tt, r = M.hypot(x, z - Zc); if (r < Rg || r > RR) continue;
const phi = M.atan2(x, z - Zc); if (phi < wizard_GPH[0] || phi > wizard_GPH[1]) continue;
const jf = ((phi * r / 0.6) % 1 + 1) % 1; bt = tt; best = [tt, x, yp, z, 0, up, 0, wizard_R.wood, up < 0 ? (jf < 0.15 ? 0.8 : 0.45) : (jf < 0.06 ? 0.5 : 0.9)];
}
return best;
};
const wizard_track = function (el, s, Hd) {
const M = wizard_M, R = wizard_R; if (el >= 0.075) return null;
if (el < 0.032) { const rf = ((s / 1.1) % 1 + 1) % 1, rd = M.hypot((rf - 0.5) * 1.1, (el - 0.016) * Hd); return rd < 0.15 ? [R.bronze, rd < 0.05 ? 1.35 : rd > 0.115 ? 0.7 : 1.05] : [R.iron, 0.35]; }
const tf = ((s / 0.26) % 1 + 1) % 1;
if (el < 0.047) return [R.iron, tf < 0.5 ? 1.15 : 0.3];
return [R.iron, el > 0.068 ? 1.25 : ((s / 0.9) % 1 + 1) % 1 < 0.06 ? 1.35 : 0.8];
};
const wizard_GEO = new Map();
const wizard_roomCast = function (G) {
const W = G.W, H = G.H, Rm = G.room, key = W + 'x' + H + ':' + Rm.sw.toFixed(3);
let T = wizard_GEO.get(key); if (T) return T;
const M = wizard_M, R = wizard_R, N = W * H;
const Zc = Rm.Zc, RR = Rm.R, Hd = Rm.Hd, Yf = Rm.Yf, Ys = Rm.Ys, phiS = Rm.phiS, sw = Rm.sw, sh = Rm.sh, f = G.f, cx = G.cx, vy = G.vy;
const rib = 2 * M.PI / 24, Bq = -2 * Zc, Cq = Zc * Zc - RR * RR, iR2 = 1 / (RR * RR), iH2 = 1 / (Hd * Hd);
T = { P: new Float32Array(N * 3), Nn: new Float32Array(N * 3), alb: new Float32Array(N), cool: new Float32Array(N), emis: new Float32Array(N), kind: new Uint8Array(N), mat: new Array(N), sky: new Array(N) };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const i = y * W + x, dx = (x + 0.5 - cx) / f, dy = -(y + 0.5 - vy) / f, A = dx * dx + 1;
let t = (-Bq + M.sqrt(Bq * Bq - 4 * A * Cq)) / (2 * A);
let px = dx * t, py = dy * t, pz = t, kind = 1, nx, ny, nz;
if (py < Yf) { t = Yf / dy; px = dx * t; py = Yf; pz = t; kind = 2; nx = 0; ny = 1; nz = 0; }
else if (py > Ys) { // the dome: half an upright ellipsoid, taller than wide
const a2 = (dx * dx + 1) * iR2 + dy * dy * iH2, b2 = -2 * Zc * iR2 - 2 * Ys * dy * iH2, c2 = Zc * Zc * iR2 + Ys * Ys * iH2 - 1;
t = (-b2 + M.sqrt(b2 * b2 - 4 * a2 * c2)) / (2 * a2);
px = dx * t; py = dy * t; pz = t; kind = 0;
nx = -px * iR2; ny = -(py - Ys) * iH2; nz = -(pz - Zc) * iR2;
const l = M.sqrt(nx * nx + ny * ny + nz * nz); nx /= l; ny /= l; nz /= l;
} else { nx = -px / RR; ny = 0; nz = -(pz - Zc) / RR; }
const gh = wizard_galHit(0, 0, 0, dx, dy, 1, Zc, RR, pz);
if (gh) { T.P[i * 3] = gh[1]; T.P[i * 3 + 1] = gh[2]; T.P[i * 3 + 2] = gh[3]; T.Nn[i * 3] = gh[4]; T.Nn[i * 3 + 1] = gh[5]; T.Nn[i * 3 + 2] = gh[6]; T.alb[i] = gh[8]; T.cool[i] = 0.05; T.emis[i] = 0; T.kind[i] = 1; T.mat[i] = gh[7]; continue; }
const phi = M.atan2(px, pz - Zc);
let alb = 1, mat = R.stone, cool = 0, emis = 0;
if (kind === 0) {
const el = M.asin(wizard_cl((py - Ys) / Hd, -1, 1)), ce = M.max(0.08, M.cos(el));
const ds = (phi - phiS) * RR * ce, ads = M.abs(ds), e = ads - sw; // across the opening, metres
if (e < 0 && el > 0.075) { T.sky[i] = wizard_skyAt(G, dx, dy, x, y); T.kind[i] = 3; continue; }
mat = R.wood;
const tk = wizard_track(el, phi * RR, Hd);
if (tk) { mat = tk[0]; alb = tk[1]; cool = 0.06; }
else if (e < 0) { alb = 1.2; cool = 0.5; } // the sill
else if (e < 0.13) { alb = 1.35 - e * 3; cool = e < 0.05 ? 0.7 : 0.3; } // the opening's heavy frame, starlit
else if (e < 0.13 + sh) { // a shutter leaf folded back against the dome: planks along it, iron straps across
const pe = (e - 0.13) / 0.17, fp = pe - M.floor(pe), es = el * Hd / 0.95, fs = es - M.floor(es);
if (fs < 0.1) { mat = R.iron; alb = fs < 0.04 ? 1.3 : 0.9; if (fp > 0.42 && fp < 0.58) alb = 1.5; } // strap, a rivet
else alb = 0.95 + 0.12 * wizard_hash(M.floor(pe), M.floor(es), 5) - (fp < 0.12 ? 0.3 : 0);
cool = 0.32 * M.exp(-e * 1.5);
} else {
const k = M.round(phi / rib), dp = (phi - k * rib) * RR * ce; // across a rib, metres
const band = [0.2, 0.47, 0.74].find(b => M.abs(el - b) < 0.028);
if (band !== undefined) { // an iron band round the dome, riveted at each rib
mat = R.iron; alb = el > band ? 0.9 : 1.25;
if (M.abs(dp) < 0.07) alb = 1.45;
} else if (M.abs(dp) < 0.13) { // a timber rib sweeping up into the dome
alb = 1.35 + (dp > 0 ? -0.35 : 0.15);
const sg = dp > 0 ? 0.3 : -0.3; nx += sg * M.cos(phi); nz -= sg * M.sin(phi);
const l = M.sqrt(nx * nx + ny * ny + nz * nz); nx /= l; ny /= l; nz /= l;
} else {
const bi = M.floor(el * Hd / 0.3), fr = el * Hd / 0.3 - bi;
alb = 0.72 + 0.12 * wizard_hash(k, bi, 3) - (fr < 0.12 ? 0.22 : 0);
if (M.abs(dp) < 0.17) alb *= 0.75; // contact shadow beside the ribs
}
cool = 0.16 * M.exp(-e * 0.7);
}
} else if (kind === 1) {
const sArc = phi * RR;
if (py > Ys - 0.3) { mat = R.wood; alb = py > Ys - 0.07 ? 1.3 : py < Ys - 0.25 ? 0.6 : 1.0; } // the wall plate
else {
const crs = M.floor((py - Yf) / 0.36), fy = (py - Yf) / 0.36 - crs;
const bx = sArc / 0.72 + (crs & 1) * 0.5, bi = M.floor(bx), fx = bx - bi;
alb = 0.88 + 0.16 * wizard_hash(bi, crs, 5);
if (fy < 0.09 || fx < 0.05) alb = 0.5; else if (fy > 0.86) alb *= 1.08;
const k = M.round(phi / rib), dp = (phi - k * rib) * RR; // corbels under the ribs
if (py > Ys - 0.75 && M.abs(dp) < 0.1 + (py - (Ys - 0.75)) * 0.25) { mat = R.wood; alb = dp > 0 ? 0.85 : 1.15; }
const w = wizard_wallThing(G, phi, py, x, y);
if (w) { mat = w[0]; alb = w[1]; if (w[2]) emis = w[2] * alb; }
}
} else {
const gx = px / 0.8, gz = pz / 0.8, fx = gx - M.floor(gx), fz = gz - M.floor(gz);
alb = 0.8 + 0.15 * wizard_hash(M.floor(gx), M.floor(gz), 9);
if (fx < 0.06 || fz < 0.06) alb = 0.45;
if (M.abs(px - 0.9) < 0.05) { mat = R.bronze; alb = 0.55; }
}
T.P[i * 3] = px; T.P[i * 3 + 1] = py; T.P[i * 3 + 2] = pz; T.Nn[i * 3] = nx; T.Nn[i * 3 + 1] = ny; T.Nn[i * 3 + 2] = nz;
T.alb[i] = alb; T.cool[i] = cool; T.emis[i] = emis; T.kind[i] = kind; T.mat[i] = mat;
}
if (wizard_GEO.size > 8) wizard_GEO.clear();
wizard_GEO.set(key, T);
return T;
};
const wizard_room = function (G) {
const M = wizard_M, S = G.S, W = G.W, H = G.H, out = Layer(W, H), D = out.d, T = wizard_roomCast(G);
const O = G.O3, C = G.C3, Q3 = G.L3, cool0 = wizard_C.cool, Rm = G.room;
const sp = [Rm.R * 0.62 * M.sin(Rm.phiS), Rm.Ys + Rm.Hd * 0.55, Rm.Zc + Rm.R * 0.62 * M.cos(Rm.phiS)];
G.sky = new Uint8Array(W * H);
const so = S.orb * 3.2, sc = S.candle, ss = S.star * (0.35 + 0.65 * S.open);
for (let i = 0; i < W * H; i++) {
const kind = T.kind[i], x = i % W, y = (i / W) | 0;
if (kind === 3) { D[i] = T.sky[i]; G.sky[i] = 1; continue; }
const px = T.P[i * 3], py = T.P[i * 3 + 1], pz = T.P[i * 3 + 2], nx = T.Nn[i * 3], ny = T.Nn[i * 3 + 1], nz = T.Nn[i * 3 + 2];
const alb = T.alb[i], cool = T.cool[i];
let lo = 0, lc = 0, ls = 0;
if (so > 0) {
const Lx = O[0] - px, Ly = O[1] - py, Lz = O[2] - pz, d2 = Lx * Lx + Ly * Ly + Lz * Lz, d = M.sqrt(d2);
const lam = (nx * Lx + ny * Ly + nz * Lz) / d;
if (lam > -0.3) lo = so * (0.3 + 0.7 * M.max(0, lam)) * (lam < 0 ? 1 + lam / 0.3 : 1) / (1 + d2 / 15);
}
{ // starlight from the opening
const Lx = sp[0] - px, Ly = sp[1] - py, Lz = sp[2] - pz, d2 = Lx * Lx + Ly * Ly + Lz * Lz;
const lam = (nx * Lx + ny * Ly + nz * Lz) / M.sqrt(d2);
ls = ss * 0.34 * (0.35 + 0.65 * M.max(0, lam)) / (1 + d2 / 70);
}
if (sc > 0) {
const Lx = C[0] - px, Ly = C[1] - py, Lz = C[2] - pz, d2 = Lx * Lx + Ly * Ly + Lz * Lz;
const lam = (nx * Lx + ny * Ly + nz * Lz) / M.sqrt(d2);
if (lam > 0) lc = sc * 0.9 * lam / (1 + d2 / 2.25);
const Kx = Q3[0] - px, Ky = Q3[1] - py, Kz = Q3[2] - pz, e2 = Kx * Kx + Ky * Ky + Kz * Kz;
const lam2 = M.max(0, (nx * Kx + ny * Ky + nz * Kz) / M.sqrt(e2));
lc += sc * 1.1 * (0.25 + 0.75 * lam2) / (1 + e2 / 1.21);
}
let v = ((0.065 + cool * 0.65 * ss + ls * 0.9) * S.amb + 0.035 * M.min(1, S.orb) + lo + lc) * alb * 0.94 + T.emis[i];
const yy = y - (G.yoff || 0); if (yy >= 0 && yy < 52) v *= 1 - 0.66 * wizard_calm(W, x, yy);
let c = wizard_q(T.mat[i], wizard_cl(v * 0.95), x, y, 0.7);
const tot = lo + lc + ls + cool * ss + 0.001;
if (lo > 0.1 && lo / tot > 0.4) c = wizard_mix(c, '#2e7c78', wizard_cl((lo - 0.1) * 0.3, 0, 0.1 + 0.12 * wizard_cl(1 - wizard_M.hypot(x - G.ox, (yy - G.oy) * 1.4) / 70)));
if (lc > 0.05 && lc / tot > 0.4) c = wizard_mix(c, '#d0803a', wizard_cl(lc * 0.7, 0, 0.32));
if ((ls + cool * ss) / tot > 0.4) c = wizard_mix(c, cool0, wizard_cl((ls + cool * ss) * 0.4, 0, 0.09));
D[i] = c;
}
return out;
};
const wizard_wallThing = function (G, phi, Y, x, y) {
const M = wizard_M, R = wizard_R, Rm = G.room, RR = Rm.R;
if (phi > -1.5 && phi < -1.08 && Y < Rm.Ys - 0.42 && Y > Rm.Yf + 0.02) {
const s = (phi + 1.5) * RR, sy = Y - Rm.Yf, cw = 0.6, ch = 0.5;
const ci = M.floor(s / cw), ri = M.floor(sy / ch), fx = s - ci * cw, fy = sy - ri * ch;
if (fx < 0.07 || fy < 0.07 || s > 0.44 * RR - 0.07) return [R.wood, fy < 0.07 ? 1.25 : 0.95];
const n = 2 + M.floor(wizard_hash(ci, ri, 7) * 3);
for (let k = 0; k < n; k++) {
const rx = 0.14 + k * 0.15 + 0.03 * wizard_hash(ci, ri, k), ry = 0.12 + (k & 1) * 0.11, rad = 0.065;
const d = M.hypot(fx - rx, fy - ry);
if (d < rad) return [R.parch, d < rad * 0.45 ? 0.55 : 1.05];
}
return [R.wood, 0.4];
}
for (const [p0, p1, y0, y1, sd] of [[0.63, 0.8, 0.0, 0.62, 1], [0.84, 1.0, -0.08, 0.5, 2], [1.03, 1.15, 0.1, 0.66, 3]]) {
if (phi < p0 || phi > p1 || Y < y0 || Y > y1) continue;
const u = (phi - p0) / (p1 - p0), v = (Y - y0) / (y1 - y0), w = (p1 - p0) * RR, hh = y1 - y0;
if ((u < 0.08 || u > 0.92) && (v < 0.1 || v > 0.9)) return [R.bronze, 1.4]; // the pins
const st = wizard_hash(M.floor(u * w / 0.06), M.floor(v * hh / 0.06), 80 + sd), ring = M.abs(M.hypot((u - 0.5) * w, (v - 0.55) * hh) - M.min(w, hh) * 0.32) < 0.025;
let a = 0.95 + 0.1 * wizard_hash(M.floor(u * 6), M.floor(v * 6), 90 + sd) - (u < 0.04 || u > 0.96 || v < 0.05 ? 0.25 : 0) - (v > 0.93 ? 0.35 : 0);
if (st < 0.07) a = 0.5; else if (ring) a = 0.72;
return [R.parch, a];
}
if (phi > 0.66 && phi < 1.1 && Y < -0.14 && Y > Rm.Yf + 0.02) {
const s = (phi - 0.66) * RR, sy = Y - Rm.Yf, sh = 0.55;
const ri = M.floor(sy / sh), fy = sy - ri * sh;
if (fy < 0.06) return [R.wood, 1.2];
if (s < 0.06 || s > 0.44 * RR - 0.06) return [R.wood, 0.9];
const slot = M.floor(s / 0.38), fs = s - slot * 0.38, kind = M.floor(wizard_hash(slot, ri, 11) * 4);
if (kind === 0) { const d = M.hypot(fs - 0.19, fy - 0.2); if (d < 0.13) return [R.bronze, d < 0.11 ? 0.8 : 1.1]; if (fs > 0.17 && fs < 0.21 && fy < 0.09) return [R.bronze, 0.8]; }
else if (kind === 1) { if (fs > 0.1 && fs < 0.27 && fy < 0.3 - M.abs(fs - 0.185) * 0.6) return [R.glass, fs < 0.15 ? 1.25 : 0.85]; }
else if (kind === 2) { if (fy < 0.36 && M.abs(fs - 0.19) < 0.03) return [R.bronze, 0.9]; if (M.abs(M.hypot(fs - 0.19, fy - 0.36) - 0.12) < 0.025 && fy > 0.36) return [R.bronze, 1.15]; }
else { if (fy < 0.2 && fs > 0.06 && fs < 0.32) return [R.leather, 0.9 + ((fs * 20) | 0) % 2 * 0.2]; }
return [R.wood, 0.35];
}
if (phi > -2.0 && phi < -1.76 && Y > Rm.Yf + 0.55 && Y < Rm.Ys - 0.35) {
const s = (phi + 1.88) * RR, top = Rm.Ys - 0.35 - M.max(0, 0.1 - s * s * 0.9) * 0, arch = Rm.Ys - 0.55 + M.sqrt(M.max(0, 0.36 * 0.36 - s * s)) * 0.6;
if (M.abs(s) > 0.6 || Y > arch + 0.15) return null;
if (M.abs(s) > 0.38 || Y > arch || Y < Rm.Yf + 0.7) return [R.stone, M.abs(s) > 0.5 ? 1.1 : 0.55];
const lead = M.abs(((s + 0.4) / 0.19) % 1 - 0.5) > 0.44 || M.abs(((Y + 3) / 0.24) % 1 - 0.5) > 0.44;
if (lead) return [R.stone, 0.35];
return [R.sky, 0.55 + 0.25 * wizard_hash(M.floor(s * 20), M.floor(Y * 20), 13) + (Y - Rm.Yf) * 0.05, 0.42];
}
if (phi > 1.18 && phi < 1.6 && Y < Rm.Ys - 0.42 && Y > Rm.Yf + 0.02) {
const s = (phi - 1.18) * RR, sy = Y - Rm.Yf, sh = 0.42, ri = M.floor(sy / sh), fy = sy - ri * sh;
if (fy < 0.06 || s < 0.07 || s > 0.42 * RR - 0.07) return [R.wood, fy < 0.06 ? 1.2 : 0.9];
const bk = M.floor(s / 0.085), h = wizard_hash(bk, ri, 17);
if (fy > 0.3 + h * 0.08 || h < 0.06) return [R.wood, 0.3];
return [[R.leather, R.wood, R.stone, R.parch][M.floor(h * 4)], 0.75 + 0.3 * ((s / 0.085) % 1 < 0.25 ? -0.6 : h)];
}
return null;
};
const wizard_skyAt = function (G, dx, dy, x, y) {
const M = wizard_M, R = wizard_R, C = wizard_C;
const el = M.atan2(dy, M.sqrt(dx * dx + 1));
const u = (x - G.ax - 6) * 0.9 + (y - 20) * 0.75, band = M.exp(-M.pow(u / 16, 2)); // the Milky Way, slanting across
const nb = M.exp(-(M.pow((x - G.ax - 2) / 13, 2) + M.pow((y - 22) / 9, 2))); // the nebula's heart
const nb2 = M.exp(-(M.pow((x - G.ax - 16) / 9, 2) + M.pow((y - 38) / 7, 2)));
let c = wizard_q(R.sky, wizard_cl(0.42 + band * 0.22 - el * 0.25 + nb * 0.12), x, y, 0.35);
if (nb > 0.12) c = wizard_mix(c, '#3a5cb8', wizard_cl((nb - 0.12) * 0.6, 0, 0.42));
if (nb2 > 0.15) c = wizard_mix(c, '#2f8aa0', wizard_cl((nb2 - 0.15) * 0.5, 0, 0.3));
const h = wizard_hash(x, y, 21);
if (h < 0.022 + band * 0.05) c = C.star[h < 0.005 ? 2 : h < 0.011 ? 1 : 0];
const [mx, my, mr] = G.moon, md = wizard_calm(G.W, mx, my) > 0 ? 1e9 : M.hypot(x + 0.5 - mx, y + 0.5 - my); // (no moon behind a box)
if (md < mr) {
const lx = (x + 0.5 - mx) / mr, ly = (y + 0.5 - my) / mr, lit = 0.85 - lx * 0.25 - ly * 0.1;
const sea = wizard_hash(M.floor((lx + 2) * 3), M.floor((ly + 2) * 3), 23) < 0.35 && md < mr - 1;
c = wizard_q(['#4a4a6e', '#6e6e94', '#9a9ab8', '#c4c4da', '#e4e2f2', '#f8f6ff'], wizard_cl(lit - (sea ? 0.22 : 0) - (md > mr - 0.8 ? 0.15 : 0)), x, y, 0.3);
} else if (md < mr + 5) c = wizard_mix(c, '#b8b8e0', wizard_cl((mr + 5 - md) / 5 * 0.3, 0, 0.3));
return c;
};
const wizard_stars = function (G, out) {
const M = wizard_M, C = wizard_C, W = G.W, H = G.H;
for (let y = 1; y < 64; y++) for (let x = 1; x < W - 1; x++) {
const h = wizard_hash(x, y, 77);
if (h > 0.9955 && G.sky[y * W + x] && G.sky[y * W + x - 1] && G.sky[y * W + x + 1] && G.sky[(y - 1) * W + x] && G.sky[(y + 1) * W + x] && wizard_calm(W, x, y) < 0.3) {
out.p(x, y, C.star[3]);
for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) out.p(x + i, y + j, C.star[1]);
}
}
};
const wizard_FLAMES = [ // star pointers on the rete: [root angle, root radius, direction, length, curl, base width]
[-2.5, 0.84, 2.2, 0.2, 0.7, 0.05], [-1.9, 0.84, 1.1, 0.17, -0.8, 0.045], [-0.9, 0.84, 2.6, 0.2, 0.6, 0.05],
[-0.2, 0.84, 3.6, 0.16, -0.7, 0.045], [0.55, 0.84, 3.2, 0.21, 0.8, 0.05], [1.3, 0.84, 4.2, 0.18, -0.6, 0.045],
[2.0, 0.84, 4.9, 0.2, 0.7, 0.05], [2.75, 0.84, 5.8, 0.16, -0.7, 0.045], [1.57, 0.3, 0.6, 0.16, 0.9, 0.04],
[3.3, 0.45, 5.0, 0.15, -0.8, 0.04],
];
const wizard_brass = function (G, S, x, y, nx, ny, nz, alb, d = 0.3) {
const M = wizard_M;
const Lx = G.ox - x, Ly = G.oy - y, Lz = 24, dl = M.hypot(Lx, Ly, Lz), lam = M.max(0, (nx * Lx + ny * Ly + nz * Lz) / dl);
const lo = S.orb * 1.05 * lam / (1 + (dl / 70) * (dl / 70));
const Kx = G.candle[0] - x, Ky = G.candle[1] - y, Kz = 26, dk = M.hypot(Kx, Ky, Kz);
const lc = S.candle * 0.9 * M.max(0, (nx * Kx + ny * Ky + nz * Kz) / dk) / (1 + (dk / 60) * (dk / 60));
const ls = S.star * (0.3 + 0.7 * S.open) * 0.22 * M.max(0, -ny * 0.7 + nz * 0.5);
const spec = lam > 0.97 && S.orb > 0.5 ? 0.25 : 0;
let c = wizard_q(wizard_R.bronze, wizard_cl((0.05 + 0.07 * M.min(1, S.orb + S.candle) + lo + lc + ls) * alb + spec), x, y, d);
if (lo > 0.12 && lo > lc) c = wizard_mix(c, '#86dccf', wizard_cl((lo - 0.12) * 0.4, 0, 0.26));
else if (lc > 0.1) c = wizard_mix(c, '#ffb060', wizard_cl(lc * 0.3, 0, 0.2));
if (ls > lo + lc && ls > 0.08) c = wizard_mix(c, wizard_C.cool, 0.15);
const cm = wizard_calm(G.W, x, y); // quiet behind the sign
return cm > 0 ? wizard_mix(c, '#0e0b14', cm * 0.55) : c;
};
const wizard_plateAlb = function (u, v, r, Ar, fine) {
const M = wizard_M; let alb = 0.44;
if (fine) {
for (let k = 0; k < 8; k++) { const t = k / 7, cy = 0.3 - 0.62 * t, rk = 0.74 * (1 - t) + 0.02; if (M.abs(M.hypot(u, v - cy) - rk) * Ar < (k === 0 ? 0.75 : 0.5)) alb = k === 0 ? 0.68 : 0.6; }
if (M.abs(r - 0.62) * Ar < 0.5 || M.abs(r - 0.38) * Ar < 0.5) alb = 0.6;
}
return alb;
};
const wizard_astrolabe = function (G, out, S, base) { // base: without the turning rete (drawn over it each frame)
const M = wizard_M, R = wizard_R, W = G.W, H = G.H, [Ax, Ay, Ar] = G.astro;
const x0 = M.max(0, M.floor(Ax - Ar - 2)), x1 = M.min(W - 1, M.ceil(Ax + Ar + 2)), y0 = M.max(0, M.floor(Ay - Ar * 1.45)), y1 = M.min(H - 1, M.ceil(Ay + Ar + 2));
const bw = x1 - x0 + 1, bh = y1 - y0 + 1, part = new Uint8Array(bw * bh); // 1 plate, 2 limb, 3 rete, 4 rule, 5 pin, 6 throne, 7 ring
const rr = S.rete, cr = M.cos(rr), sr = M.sin(rr), rule = 0.6, cu = M.cos(rule), su = M.sin(rule);
const flame = new Set();
for (const [ra, rd, dir, L, curl, w0] of wizard_FLAMES) {
const bx = M.cos(ra) * rd, by = M.sin(ra) * rd, dxF = M.cos(dir), dyF = M.sin(dir);
for (let s = 0; s <= 1; s += 0.04) {
const px = bx + dxF * s * L - dyF * curl * s * s * L, py = by + dyF * s * L + dxF * curl * s * s * L, w = w0 * M.pow(1 - s, 0.8) + 0.008;
const X = Ax + (px * cr - py * sr) * Ar, Y = Ay + (px * sr + py * cr) * Ar, rw = w * Ar;
for (let yy = M.floor(Y - rw); yy <= M.ceil(Y + rw); yy++) for (let xx = M.floor(X - rw); xx <= M.ceil(X + rw); xx++)
if (M.hypot(xx + 0.5 - X, yy + 0.5 - Y) <= rw + 0.25) flame.add(yy * W + xx);
}
}
const P = (x, y) => (x < x0 || y < y0 || x > x1 || y > y1) ? 0 : part[(y - y0) * bw + (x - x0)];
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const u = (x + 0.5 - Ax) / Ar, v = (y + 0.5 - Ay) / Ar, r = M.hypot(u, v);
let p = 0;
if (r < 1) {
p = r > 0.885 ? 2 : 1;
const ur = u * cr + v * sr, vr = -u * sr + v * cr; // in the rete's own frame
if (p === 1) {
const rz = M.hypot(ur, vr + 0.26);
if ((r > 0.815 && r < 0.875) || (!base && ((rz > 0.52 && rz < 0.6) || (M.abs(vr) < 0.022 && r < 0.84) || (M.abs(ur) < 0.02 && r < 0.84 && vr > -0.3) || flame.has(y * W + x)))) p = 3;
const along = u * cu + v * su, acr = -u * su + v * cu, tip = 1 - M.max(0, (M.abs(along) - 0.78) / 0.15);
if (M.abs(along) < 0.93 && M.abs(acr) < 0.045 * tip + 0.004) p = 4;
if (r < 0.065) p = 5;
}
} else if (v < -0.95 && v > -1.42) { // the throne and its ring
const t = (-v - 0.95) / 0.32, hw = 0.2 * (1 - t * 0.55) + 0.07 * M.exp(-M.pow((t - 0.25) / 0.16, 2));
if (t <= 1 && M.abs(u) < hw && M.hypot(u, v + 1.12) > 0.045) p = 6;
for (const sx of [-1, 1]) if (M.hypot(u - sx * 0.19, v + 1.0) < 0.06) p = 6; // two scrolls at its foot
if (M.abs(M.hypot(u, (v + 1.33) * 0.85) - 0.065) < 0.022) p = 7; // the shackle ring
}
part[(y - y0) * bw + (x - x0)] = p;
}
const lit = (x, y, nx, ny, nz, alb, d = 0.3) => wizard_brass(G, S, x, y, nx, ny, nz, alb, d);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const p = P(x, y); if (!p) continue;
const u = (x + 0.5 - Ax) / Ar, v = (y + 0.5 - Ay) / Ar, r = M.hypot(u, v), cm = wizard_calm(W, x, y), fine = cm < 0.15;
const ul = P(x - 1, y - 1), dr = P(x + 1, y + 1);
let c;
if (p === 1) { // the plate: engraved circles of altitude, the tropics; shadows of what stands over it
let alb = wizard_plateAlb(u, v, r, Ar, fine);
if (ul >= 3 || P(x - 2, y - 2) >= 4) alb *= 0.5; // the rete and rule stand off the plate: their shadows
c = lit(x, y, 0, 0, 1, alb, 0.25);
} else if (p === 2) { // the limb: an inner bevel, a flat engraved with the degree scale, a rounded outer edge
if (r < 0.905) c = lit(x, y, -u / r * 0.7, -v / r * 0.7, 0.7, 0.8);
else if (r > 0.97) c = lit(x, y, u / r * 0.75, v / r * 0.75, 0.66, 1.0);
else {
const a = (M.atan2(v, u) / (2 * M.PI) + 1) * 72, fa = a - M.floor(a), big = M.floor(a + 0.5) % 6 === 0;
const tick = fine && (fa < 0.22 || fa > 0.97) && (big ? r < 0.965 : r < 0.94);
c = lit(x, y, 0, 0, 1, tick ? 0.55 : 1.1);
}
} else if (p === 3 || p === 4 || p === 6 || p === 7) { // raised brass: lit along its upper left edges, dark along its lower right
let alb = p === 4 ? 1.15 : 1.05;
if (ul !== p && ul < p) alb = 1.4; else if (dr !== p && dr < p) alb = 0.65;
if (p === 3 && fine) { // the zodiac ring's divisions
const ur = u * cr + v * sr, vr = -u * sr + v * cr, rz = M.hypot(ur, vr + 0.26);
if (rz > 0.52 && rz < 0.6) { const az = (M.atan2(vr + 0.26, ur) / (2 * M.PI) + 1) * 12; if (az - M.floor(az) < 0.08) alb = 0.55; }
}
if (p === 4) { const along = u * cu + v * su, acr = -u * su + v * cu; if (M.abs(acr) * Ar < 0.4 && M.abs(along) < 0.85) alb = 0.8; } // the rule's fiducial edge
c = lit(x, y, 0, 0, 1, alb);
} else { // the pin, a domed boss
c = lit(x, y, u / 0.065 * 0.6, v / 0.065 * 0.6, 0.6, 1.3);
}
out.p(x, y, c);
}
return { x0, y0, x1, y1, bw, bh, part };
};
const wizard_pp = function (G, S, ramp, x, y, nx, ny, nz, alb) {
const k = y < 52 ? 1 - 0.55 * wizard_calm(G.W, x, y) : 1;
return wizard_lit(G, S, ramp, x, y, nx, ny, nz, alb * k, 0.4);
};
const wizard_wallP = function (G, phi, Y, r) { const Rm = G.room; return G.proj([r * wizard_M.sin(phi), Y, Rm.Zc + r * wizard_M.cos(phi)]); };
const wizard_stair = function (G, out, S) {
const M = wizard_M, R = wizard_R, Rm = G.room, PH = 1.33, Rs = 5.85, X0 = Rs * M.sin(PH), Z0 = Rm.Zc + Rs * M.cos(PH);
const n = 13, rise = (wizard_GAL[1] - Rm.Yf) / n, P = (r, th, Y) => G.proj([X0 + r * M.sin(th), Y, Z0 + r * M.cos(th)]);
const th0 = 1.2, dth = 0.47, tr = [];
for (let k = 0; k < n; k++) tr.push(k);
tr.sort((a, b) => M.cos(th0 + b * dth + 0.24) - M.cos(th0 + a * dth + 0.24));
const nb = G.proj([X0, 0, Z0]);
for (let y = M.floor(P(0, 0, wizard_GAL[2] + 0.3)[1]); y < M.ceil(P(0, 0, Rm.Yf)[1]); y++) for (let x = M.floor(nb[0] - 1); x <= nb[0] + 1; x++) out.p(x, y, wizard_pp(G, S, R.iron, x, y, (x + 0.5 - nb[0]) * 0.6, 0, 0.8, 0.9));
for (const k of tr) {
const a = th0 + k * dth, Y = Rm.Yf + (k + 1) * rise, near = M.cos(a + 0.24) < 0, top = Y < 0;
const poly = [P(0.07, a, Y), P(0.8, a, Y), P(0.8, a + 0.26, Y), P(0.8, a + 0.5, Y), P(0.07, a + 0.5, Y)], lip = poly.map(([x, y]) => [x, y + 1.2]);
wizard_fill(lip, (x, y) => out.p(x, y, wizard_pp(G, S, R.iron, x, y, 0, 0, 1, 0.55)));
wizard_fill(poly, (x, y) => out.p(x, y, wizard_pp(G, S, R.iron, x, y, 0, top ? -1 : 1, 0.3, (top ? 0.55 : 1.0) + ((x + y) % 4 === 0 ? -0.15 : 0))));
const b0 = P(0.78, a, Y), b1 = P(0.78, a, Y + 0.85);
for (let y = M.floor(b1[1]); y <= b0[1]; y++) out.p(M.floor(b0[0]), y, wizard_pp(G, S, R.iron, b0[0], y, M.sin(a), 0, -M.cos(a), near ? 1.05 : 0.7));
}
let last = null; // the handrail
for (let a = th0; a <= th0 + (n - 0.5) * dth; a += 0.02) {
const Y = Rm.Yf + ((a - th0) / dth + 1) * rise + 0.85, [x, y] = P(0.8, a, Y), xi = M.floor(x), yi = M.floor(y);
if (last && last[0] === xi && last[1] === yi) continue; last = [xi, yi];
out.p(xi, yi, wizard_pp(G, S, R.wood, xi, yi, 0, -0.7, 0.7, 1.25)); out.p(xi, yi + 1, wizard_pp(G, S, R.wood, xi, yi + 1, 0, 0.3, 0.9, 0.7));
}
};
const wizard_drive = function (G, out, S) {
const M = wizard_M, R = wizard_R, [gx, gy, gz] = wizard_wallP(G, -0.93, 0.74, wizard_RG), k = G.f / gz;
const r1 = 0.3 * k, r2 = 0.17 * k, px2 = gx + r1 + r2 * 0.6, py2 = gy - r1 * 0.75;
const gear = (cx, cy, r, teeth, alb) => {
for (let y = M.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = M.floor(cx - r - 1); x <= cx + r + 1; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = M.hypot(dx, dy), an = M.atan2(dy, dx), tooth = M.cos(an * teeth) > 0.2;
if (d > r + (tooth ? 0.9 : 0)) continue;
const rim = d > r - 1.1, hub = d < 1.3, spoke = M.abs(M.sin(an * 2)) < 0.25;
if (!rim && !hub && !spoke) continue;
out.p(x, y, wizard_pp(G, S, hub ? R.bronze : R.iron, x, y, dx / (r + 1) * 0.6, dy / (r + 1) * 0.6, 0.7, (hub ? 1.3 : 1.0) * alb));
}
};
const top = wizard_wallP(G, -0.93, wizard_GAL[2] + 0.4, wizard_RG)[1];
for (let y = M.floor(top); y < py2; y++) out.p(M.floor(px2), y, wizard_pp(G, S, R.iron, px2, y, 0.5, 0, 0.8, 1.1));
wizard_fill([[gx - r1 - 1, gy - r1 * 0.4], [px2, py2 - r2 - 1], [px2 + r2 + 1, py2], [gx + 1, gy + r1 + 1]], (x, y) => out.p(x, y, wizard_pp(G, S, R.iron, x, y, 0, 0, 1, 0.45)));
gear(px2, py2, r2, 9, 0.95); gear(gx, gy, r1, 14, 1.0);
for (let q = 0; q < 7; q++) { const x = M.floor(gx - q * 0.75), y = M.floor(gy + q * 0.55); out.p(x, y, wizard_pp(G, S, R.iron, x, y, -0.3, -0.6, 0.7, 1.15)); } // the crank arm
for (const [dx, dy] of [[-6, 3], [-7, 3], [-6, 4], [-7, 4]]) { const x = M.floor(gx + dx), y = M.floor(gy + dy); out.p(x, y, wizard_pp(G, S, R.wood, x, y, -0.4, -0.5, 0.8, dy === 3 ? 1.3 : 0.9)); }
const bot = M.min(G.H - 22, gy + 34), L = M.floor(gx - r1 - 0.5), Rr = M.floor(gx + r1 + 0.5);
const link = (x, y, j) => out.p(x, y, wizard_pp(G, S, R.iron, x, y, 0.3, -0.2, 0.9, j % 2 ? 1.25 : 0.6));
for (let y = M.floor(gy); y < bot; y++) { link(L + (y > bot - 6 ? 1 : 0), y, y); link(Rr - (y > bot - 6 ? 1 : 0), y, y + 1); }
for (let x = L + 1; x <= Rr - 1; x++) link(x, bot + (x > L + 1 && x < Rr - 1 ? 1 : 0), x);
};
const wizard_hung = function (G, out, S) {
const M = wizard_M, R = wizard_R;
for (const [Y, kind] of [[0.5, 0], [-0.3, 1]]) {
const [hx, hy, hz] = wizard_wallP(G, -1.04, Y, G.room.R - 0.05), k = G.f / hz, r = 0.38 * k;
const put = (x, y, alb, ramp = R.bronze) => { x = M.floor(x); y = M.floor(y); out.p(x, y, wizard_pp(G, S, ramp, x, y, -0.2, -0.5, 0.8, alb)); };
put(hx, hy - 1, 0.8, R.iron); put(hx, hy - 2, 1.1, R.iron); // the hook
if (kind === 0) { // the quadrant: a quarter circle hung by its corner, its arc ticked, a plumb line from the corner
for (let q = 0; q <= r; q += 0.5) { put(hx + q, hy, 1.15); put(hx, hy + q, 0.9); }
for (let a = 0; a <= M.PI / 2; a += 0.04) { put(hx + M.cos(a) * r, hy + M.sin(a) * r, M.floor(a * 25) % 3 ? 1.0 : 1.4); put(hx + M.cos(a) * (r - 1), hy + M.sin(a) * (r - 1), 0.6); }
for (let q = 0; q < r * 0.9; q += 0.5) put(hx + q * 0.35, hy + q, 0.7, R.parch);
} else { // the sextant: a sixth of a circle, apex up, its arc below, the index arm across, a little telescope
for (let q = 0; q <= r; q += 0.5) { put(hx - q * 0.5, hy + q * 0.87, 1.1); put(hx + q * 0.5, hy + q * 0.87, 0.9); put(hx + q * 0.18, hy + q, 1.2); }
for (let a = M.PI / 3; a <= M.PI * 2 / 3; a += 0.03) put(hx + M.cos(a) * r, hy + M.sin(a) * r, M.floor(a * 30) % 3 ? 1.0 : 1.4);
for (let q = -2; q <= 2; q += 0.5) put(hx + q, hy + r * 0.45, 1.25, R.iron);
}
}
};
const wizard_telescope = function (G, out, S) {
const M = wizard_M, R = wizard_R, ax = G.ax;
const e = [ax + 112, 88], o = [ax + 50, 21]; // the eyepiece end and the objective end
const dx = o[0] - e[0], dy = o[1] - e[1], L = M.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
const lit = (x, y, nx, ny, nz, alb, ramp = R.bronze) => {
const Lx = G.ox - x, Ly = G.oy - y, Lz = 30, d = M.hypot(Lx, Ly, Lz);
const lo = S.orb * 1.3 * M.max(0, (nx * Lx + ny * Ly + nz * Lz) / d) / (1 + (d / 90) * (d / 90));
const Kx = G.candle[0] - x, Ky = G.candle[1] - y, Kz = 14, dk = M.hypot(Kx, Ky, Kz);
const lc = S.candle * 1.1 * M.max(0, (nx * Kx + ny * Ky + nz * Kz) / dk) / (1 + (dk / 40) * (dk / 40));
const ls = S.star * (0.3 + 0.7 * S.open) * 0.3 * M.max(0, -ny * 0.8 - nx * 0.2);
const k = y < 52 ? 1 - 0.5 * wizard_calm(G.W, x, y) : 1;
let c = wizard_q(ramp, wizard_cl((0.1 + lo + lc + ls) * alb * k), x, y, 0.3);
if (ls > lo + lc && ls > 0.08) c = wizard_mix(c, wizard_C.cool, wizard_cl(ls * 0.6, 0, 0.3));
else if (lc > lo && lc > 0.1) c = wizard_mix(c, '#ffb060', wizard_cl(lc * 0.25, 0, 0.2));
else if (lo > 0.1) c = wizard_mix(c, '#86dccf', wizard_cl(lo * 0.3, 0, 0.2));
return c;
};
const tb = 0.44, mc = [e[0] + ux * L * tb + px * 7.5, e[1] + uy * L * tb + py * 7.5]; // the mount's head, under the tube
const mx = M.round(mc[0] + 3), my = M.round(mc[1] + 6);
for (let y = my; y < 100; y++) { const hw = 3.6 + (y > 92 ? (y - 92) * 0.7 : 0) + (y < my + 3 ? 1.4 : 0);
for (let x = M.floor(mx - hw); x <= mx + hw; x++) { const X = (x + 0.5 - mx) / hw, band = y === my + 3 || y === 91;
out.p(x, y, lit(x, y, X, band ? -0.4 : 0, M.sqrt(M.max(0.05, 1 - X * X)), band ? 1.15 : 0.9, R.iron)); } }
const cw = [0.55, 0.83], cl = 22;
for (let q = 0; q < cl; q += 0.5) { const x = M.floor(mc[0] + cw[0] * q), y = M.floor(mc[1] + cw[1] * q); out.p(x, y, lit(x, y, 0.3, -0.5, 0.8, 1.1, R.iron)); }
for (const [q, r] of [[14, 4.2], [19.5, 3.6]]) { const cx = mc[0] + cw[0] * q, cy = mc[1] + cw[1] * q;
for (let y = M.floor(cy - r * 0.6 - 1); y <= cy + r * 0.6 + 1; y++) for (let x = M.floor(cx - r - 1); x <= cx + r + 1; x++) {
const a = (x + 0.5 - cx) / r, b = (y + 0.5 - cy) / (r * 0.6); if (a * a + b * b > 1) continue;
out.p(x, y, lit(x, y, a * 0.7, b < -0.4 ? -0.8 : 0.2, 0.6, b < -0.4 ? 1.2 : 0.8, R.iron)); } }
for (let y = M.floor(mc[1] - 4); y <= mc[1] + 6; y++) for (let x = M.floor(mc[0] - 6); x <= mc[0] + 7; x++) {
const X = x + 0.5 - mc[0], Y = y + 0.5 - mc[1]; if (M.abs(X - Y * 0.35) > 6) continue;
const r = M.hypot(X - 1, Y - 1.5), wheel = r < 4.6, tooth = wheel && r > 3.6 && (M.floor(M.atan2(Y - 1.5, X - 1) * 6) & 1);
out.p(x, y, lit(x, y, X * 0.08, Y < -3 ? -0.8 : 0.1, 0.8, wheel ? (r < 1.2 ? 1.4 : tooth ? 1.25 : 0.95) : Y < -3 ? 1.1 : 0.7, wheel ? R.bronze : R.iron));
}
for (let s = -5; s <= L + 1; s += 0.45) {
const t = s / L, rad = 3.4 + t * 2.4 + (t > 0.87 ? 1.1 : 0) - (t < 0.03 ? 1.2 : 0);
for (let q = -rad; q <= rad; q += 0.45) {
const x = M.floor(e[0] + ux * s + px * q), y = M.floor(e[1] + uy * s + py * q), n = q / rad;
const ring = M.abs(t - 0.18) < 0.012 || M.abs(t - tb - 0.04) < 0.035 || M.abs(t - tb + 0.06) < 0.02 || M.abs(t - 0.7) < 0.012 || (t > 0.86 && t < 0.875);
const nx = px * n, ny = py * n, nz = M.sqrt(M.max(0.05, 1 - n * n));
let c = t > 0.995 && M.abs(n) < 0.72 ? '#0c0816' : lit(x, y, nx, ny, nz, ring ? 1.3 : t > 0.87 ? 0.72 : 1.0, t > 0.87 ? R.wood : R.bronze);
if (t < -0.02) c = lit(x, y, nx, ny, nz, 0.75, R.iron); // the eyepiece
out.p(x, y, c);
}
}
{ const cx = e[0] + ux * L * (tb + 0.04) + px * 4.8, cy = e[1] + uy * L * (tb + 0.04) + py * 4.8;
for (let y = M.floor(cy - 6); y <= cy + 6; y++) for (let x = M.floor(cx - 6); x <= cx + 6; x++) { const r = M.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.25); if (r > 5.2 || (r < 3.6 && r > 1.3)) continue;
const tk = r > 4.4 && (M.floor(M.atan2(y + 0.5 - cy, x + 0.5 - cx) * 9) & 1); out.p(x, y, lit(x, y, (x - cx) * 0.1, (y - cy) * 0.15 - 0.3, 0.8, r < 1.3 ? 1.4 : tk ? 1.35 : 1.0)); } }
for (let s = L * 0.52; s < L * 0.8; s += 0.3) for (let q = -1.2; q <= 1.2; q += 0.5) {
const off = 6.2 + 1.1 * (s / L), x = M.floor(e[0] + ux * s + px * -(off + q)), y = M.floor(e[1] + uy * s + py * -(off + q));
out.p(x, y, lit(x, y, -px * q, -py * q - 0.3, 0.8, s > L * 0.78 ? 0.6 : 1.05));
}
for (const [a, b] of [[2, 4], [2, 5], [3, 4], [3, 5]]) { const x = M.floor(e[0] + ux * a + px * b), y = M.floor(e[1] + uy * a + py * b); out.p(x, y, lit(x, y, 0.4, -0.5, 0.7, 1.2)); }
};
const wizard_MAT = { robe: 1, mantle: 2, hat: 3, inner: 4, gold: 5, thread: 6, sash: 7, leather: 8, bronze: 9, felt: 10, fix: 11, lining: 12 };
const wizard_RAMPOF = ['', 'robe', 'mantle', 'hat', 'inner', 'gold', 'thread', 'sash', 'leather', 'bronze', 'felt', '', 'lining'];
const wizard_buf = function (W, H) {
const N = W * H;
return { W, H, part: new Uint8Array(N), mat: new Uint8Array(N), nx: new Float32Array(N), ny: new Float32Array(N), nz: new Float32Array(N), alb: new Float32Array(N), lv: new Float32Array(N), z: new Float32Array(N), fix: new Array(N) };
};
const wizard_gp = function (B, x, y, part, mat, nx, ny, nz, alb, z) {
x |= 0; y |= 0; if (x < 0 || y < 0 || x >= B.W || y >= B.H) return;
const i = y * B.W + x, l = wizard_M.hypot(nx, ny, nz) || 1;
B.part[i] = part; B.mat[i] = mat; B.nx[i] = nx / l; B.ny[i] = ny / l; B.nz[i] = nz / l; B.alb[i] = alb; B.lv[i] = -1; B.z[i] = z;
};
const wizard_gf = function (B, x, y, part, c, z) {
x |= 0; y |= 0; if (x < 0 || y < 0 || x >= B.W || y >= B.H) return;
const i = y * B.W + x; B.part[i] = part; B.mat[i] = wizard_MAT.fix; B.fix[i] = c; B.lv[i] = 0; B.z[i] = z; B.nx[i] = 0; B.ny[i] = 0; B.nz[i] = 1; B.alb[i] = 1;
};
const wizard_fillB = function (G, P, fn) {
const ax = G.ax;
wizard_fill(P.map(([X, Y]) => [ax + X, Y]), (x, y) => fn(x, y, x + 0.5 - ax, y + 0.5));
};
const wizard_fold = function (u, F, sharp = 0.8) {
const n = F.length;
if (u <= F[0] || u >= F[n - 1]) return [0, 0];
let i = 0; while (u > F[i + 1]) i++;
const a = F[i], b = F[i + 1], s = (u - a) / (b - a), w = b - a;
const tilt = -wizard_M.cos(wizard_M.PI * s) * wizard_M.min(1, w / 5);
const dc = wizard_M.min(u - a, b - u);
return [tilt, dc < sharp ? 1 - dc / sharp : 0];
};
const wizard_seg = function (px, py, a, b) {
const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, L = wizard_M.sqrt(L2);
const t = ((px - a[0]) * dx + (py - a[1]) * dy) / L2;
return [t, ((px - a[0]) * dy - (py - a[1]) * dx) / L, L];
};
const wizard_CEN = (Y) => -6.5 - (Y - 46) * 0.02;
const wizard_stitch = function (G, B, X, Y, kind, parts) {
const x0 = wizard_M.floor(G.ax + X), y0 = wizard_M.floor(Y);
const pts = kind === 2 ? [[0, -1, 1.2], [-1, 0, 1.3], [-1, 1, 1.1], [0, 2, 0.9], [1, 2, 0.8]]
: kind === 1 ? [[0, 0, 1.3], [-1, 0, 0.85], [1, 0, 0.85], [0, -1, 0.85], [0, 1, 0.85]] : [[0, 0, 1.2]];
for (const [i, j, a] of pts) {
const x = x0 + i, y = y0 + j; if (x < 0 || y < 0 || x >= B.W || y >= B.H) continue;
const k = y * B.W + x; if (!parts.includes(B.part[k])) continue;
B.mat[k] = wizard_MAT.thread; B.alb[k] = a; B.lv[k] = -1;
}
};
const wizard_mantleBack = function (G, B) {
const M = wizard_M, Z = G.Zf + 0.2, MT = wizard_MAT;
const dr = G.draft || 0;
wizard_fillB(G, [[4, 46], [13, 46.5], [20, 49.5], [25, 55], [28, 64], [30, 78], [32 + dr * 0.8, 90], [34 + dr * 1.6, 98 - dr * 0.4], [10 + dr * 0.5, 98], [13.5, 80], [15.5, 62], [11, 52]], (x, y, X, Y) => {
const s = wizard_cl((Y - 48) / 50), xl = 12.5 - s, xr = 25 + s * 9, u = wizard_cl((X - xl) / (xr - xl));
const [tl, cr] = wizard_fold(u * 10, [-1, 2.6, 5.8, 8.4, 11], 0.7 + s * 0.4);
const th = 0.2 + u * 0.9 + 0.45 * tl * wizard_ss(54, 64, Y);
wizard_gp(B, x, y, 5, MT.mantle, M.sin(th), Y < 54 ? -0.5 : 0.05, M.cos(th), 1.05 - 0.38 * cr * wizard_ss(54, 62, Y), Z);
});
};
const wizard_ROBE = [[-21, 49], [-15, 45.5], [-5, 45], [5, 45.5], [13, 47], [18, 50.5], [19, 58], [18, 70], [17.5, 80], [19, 88], [21, 98], [-22, 98], [-20.5, 88], [-19.5, 80], [-20, 70], [-21, 58]];
const wizard_robe = function (G, B) {
const M = wizard_M, Z = G.Zf, MT = wizard_MAT, sw = G.sw || 0;
const P = sw ? wizard_ROBE.map(([X, Y]) => [X + sw * wizard_cl((Y - 80) / 18), Y]) : wizard_ROBE;
wizard_fillB(G, P, (x, y, X, Y) => {
const u = wizard_cl((X + 21) / 40);
let th = -1.25 + u * 2.6, ny = Y < 50 ? -0.6 : Y < 55 ? -0.25 : 0.05, alb = 1;
if (Y > 85) { const [tl, cr] = wizard_fold(X + (Y - 85) * (X + 3) * 0.02, [-28, -20.5, -14.5, -9.5, 1.5, 7.5, 13.5, 19.5, 27]); th += 0.5 * tl; alb -= 0.3 * cr; }
else if (Y > 58 && X < -10) { const [tl, cr] = wizard_fold(X - (Y - 58) * 0.15, [-26, -19.5, -14, -10], 0.7); th += 0.35 * tl; alb -= 0.22 * cr; }
if (X > 4 && Y > 54 && Y < 86) alb *= 0.62 - 0.15 * wizard_cl((X - 4) / 10); // in the shade of the near arm
wizard_gp(B, x, y, 10, MT.robe, M.sin(th), ny, M.cos(th), alb, Z);
});
for (let y = 47; y < G.H; y++) {
const Y = y + 0.5, c = G.ax + wizard_CEN(Y), hw = Y < 84 ? 2.0 + (Y - 47) * 0.025 : 2.9 + (Y - 84) * 0.12;
for (let x = M.floor(c - hw - 2); x <= M.ceil(c + hw + 2); x++) {
const d = x + 0.5 - c, a = M.abs(d);
if (a < hw) {
const [tl, cr] = wizard_fold(d + 0.7 * M.sin(Y * 0.17), [-hw - 0.5, -hw * 0.2, hw * 0.55, hw + 0.5], 0.55);
wizard_gp(B, x, y, 12, MT.inner, -0.35 + d * 0.06 + 0.35 * tl, -0.05, 0.9, 1.0 - 0.3 * cr, Z - 0.1);
} else if (a < hw + 1.15) wizard_gp(B, x, y, 13, MT.gold, d < 0 ? -0.55 : 0.35, -0.1, 0.85, d < 0 ? 1.1 : 0.85, Z - 0.12);
}
}
};
const wizard_sashY = (X) => 80 + 2.6 * wizard_M.cos(wizard_cl((X + 5) / 26, -1, 1) * wizard_M.PI / 2);
const wizard_sash = function (G, B) {
const M = wizard_M, Z = G.Zf - 0.15, MT = wizard_MAT;
wizard_fillB(G, [[-20.5, 78], [18.5, 78], [18.5, 90], [-20.5, 90]], (x, y, X, Y) => {
if (!wizard_pip(wizard_ROBE, X, Y)) return;
const j = Y - wizard_sashY(X); if (j < 0 || j > 4.2) return;
const th = -1.2 + wizard_cl((X + 20) / 38) * 2.5, [tl, cr] = wizard_fold(X * 0.6 + j * 1.3, [-14, -9, -4, 1, 6, 11], 0.5);
wizard_gp(B, x, y, 20, MT.sash, M.sin(th) + 0.2 * tl, j < 1 ? -0.7 : 0.1, M.cos(th), (j < 1 ? 1.3 : j > 3.2 ? 0.6 : 0.95) - 0.25 * cr, Z);
});
wizard_fillB(G, [[-17.5, 83], [-14.5, 83], [-14, 93], [-15.2, 92], [-16.4, 94], [-17.8, 92.4]], (x, y, X, Y) => {
wizard_gp(B, x, y, 21, MT.sash, -0.5 + (X + 16) * 0.2, 0.05, 0.8, 0.85, Z - 0.02);
});
const bX = wizard_CEN(82), bx = G.ax + bX, by = wizard_sashY(bX) + 2;
for (let y = M.floor(by - 4); y <= by + 4; y++) for (let x = M.floor(bx - 4); x <= bx + 4; x++) {
const dx = x + 0.5 - bx, dy = y + 0.5 - by, d = M.hypot(dx, dy), d2 = M.hypot(dx - 1.3, dy - 0.6);
if (d < 3.3 && d2 > 2.6) wizard_gp(B, x, y, 24, MT.gold, dx / d * 0.8 - 0.3, dy / d * 0.8, 0.6, 1.25, Z - 0.2);
}
};
const wizard_yoke = function (G, B) {
const M = wizard_M, Z = G.Zf - 0.15, MT = wizard_MAT;
const P = [[-1, 46.5], [5, 45.3], [12, 45.8], [18, 48.2], [22.2, 52.4], [24, 57.4], [20.5, 58.8], [15.5, 58.6], [10, 57.2], [5, 55], [1, 52]];
wizard_fillB(G, P, (x, y, X, Y) => {
const edge = !wizard_pip(P, X, Y + 1.2), ang = M.atan2(Y - 38, X - 2);
const [tl, cr] = wizard_fold(ang * 12, [6, 8.8, 11.6, 14, 16.5], 0.6);
if (edge) wizard_gp(B, x, y, 30, MT.gold, M.cos(ang) * 0.5, 0.3, 0.75, 0.95, Z);
else wizard_gp(B, x, y, 30, MT.mantle, M.cos(ang) * 0.55 + 0.25 * tl, -0.6 + 0.3 * tl, 0.65, 1.1 - 0.32 * cr, Z);
});
};
const wizard_COLLAR = [[-6.8, 51], [-6.6, 46.5], [-5.6, 43], [-3.6, 40], [-1.2, 37.6], [0.6, 36.4], [1.6, 38.6], [2.4, 42.4], [4.2, 45.6], [6.4, 47.6], [2.4, 49.2], [0.2, 51.5]];
const wizard_collar = function (G, B) {
const M = wizard_M, MT = wizard_MAT, Z = G.Zf - 0.2, P = wizard_COLLAR;
wizard_fillB(G, P, (x, y, X, Y) => {
const top = !wizard_pip(P, X, Y - 1.1), front = !wizard_pip(P, X - 1.1, Y);
const u = wizard_cl((X + 6) / 7);
if (top || front) wizard_gp(B, x, y, 34, MT.gold, -0.6 + u * 0.6, top ? -0.7 : 0, 0.7, 1.1, Z);
else wizard_gp(B, x, y, 34, MT.robe, -0.55 + u * 0.9, -0.15, 0.7, 0.95 - 0.25 * wizard_cl((Y - 44) / 7), Z);
});
const F = [[-27.4, 53], [-29.2, 48], [-29.4, 43], [-27.8, 44], [-26.2, 48], [-25.6, 53]];
wizard_fillB(G, F, (x, y, X, Y) => {
const edge = !wizard_pip(F, X - 1, Y) || !wizard_pip(F, X, Y - 1);
wizard_gp(B, x, y, 33, edge ? MT.gold : MT.lining, -0.7, -0.2, 0.6, edge ? 1.1 : 0.8, Z);
});
};
const wizard_clasp = function (G, B) { // a gold crescent on a dark plate, opening toward his near side
const MT = wizard_MAT, Z = G.Zf - 0.5, x0 = G.ax - 7, y0 = 45;
for (let j = 1; j < 4; j++) for (let i = 1; i < 3; i++) wizard_gp(B, x0 + i, y0 + j, 49, MT.lining, 0, 0, 1, 0.3, Z);
for (const [i, j, a] of [[1, 0, 1.25], [2, 0, 1.0], [0, 1, 1.45], [0, 2, 1.35], [0, 3, 1.15], [1, 4, 0.9], [2, 4, 0.7]]) wizard_gp(B, x0 + i, y0 + j, 49, MT.gold, -0.5, -0.3, 0.8, a, Z);
};
const wizard_SLEEVE = [[-16, 47.6], [-21.5, 49], [-25.5, 50.6], [-30.5, 54.2], [-35.5, 58.2], [-39.3, 60.6], [-41, 63.4], [-40, 66.2], [-37.5, 67], [-33.5, 65.8], [-28, 62.6], [-22.5, 59.4]];
const wizard_DRAPE = [[-41.8, 62.2], [-44, 66], [-44.6, 71.5], [-43.8, 77.5], [-41.6, 82.4], [-38.2, 85.2], [-34.6, 84], [-32.2, 79], [-31.4, 72.4], [-32.4, 67.2], [-35.4, 66.2], [-38.4, 66.8]];
const wizard_MOUTH = [-40.2, 62.6];
const wizard_armFar = function (G, B) {
const M = wizard_M, ax = G.ax, MT = wizard_MAT, Z = 3.1;
const S0 = [ax - 20, 53.5], E0 = [ax - 38.5, 63.2], P = wizard_SLEEVE.map(([X, Y]) => [ax + X, Y]);
const Pd = wizard_DRAPE.map(([X, Y]) => [ax + X, Y]);
wizard_fill(Pd, (x, y) => {
const X = x + 0.5 - ax, Y = y + 0.5, ang = M.atan2(Y - 63, X + 38.5), u = wizard_cl((ang - 0.75) / 1.55); // 0 by his side .. 1 the outer edge
const dE = M.hypot(X + 38.5, Y - 63), [tl, cr] = wizard_fold(u * 10 + 0.3 * M.sin(dE * 0.3), [-1, 2.6, 5.4, 8, 11], 1.0);
const hem = !wizard_pip(Pd, x + 0.5, y + 1.6) || (!wizard_pip(Pd, x - 0.7, y + 1.2) && Y > 76);
if (hem && Y > 72) { wizard_gp(B, x, y, 42, MT.gold, -0.3, 0.5, 0.8, 0.95, Z); return; }
let mat = MT.robe, nx = -0.15 - 0.3 * u + 0.85 * tl, ny = 0.12 - 0.4 * M.max(0, -tl), alb = 0.62 + 0.14 * u + 0.28 * M.max(0, -tl) - 0.5 * cr - wizard_cl((Y - 72) / 14) * 0.12;
if (Y > 68 && !wizard_pip(Pd, x + 2.6, y + 0.5) && u < 0.4) { mat = MT.lining; alb = 0.35; nx = 0.4; ny = 0.1; } // the inside
wizard_gp(B, x, y, 42, mat, nx, ny, 0.6, alb, Z);
});
wizard_fill(P, (x, y) => {
const [t, q] = wizard_seg(x + 0.5, y + 0.5, S0, E0);
const a = wizard_cl((-q + 4.2) / 8.4); // 0 underside .. 1 top
const w = t * 13 + (1 - a) * 4.5 * t;
const [tl, cr] = wizard_fold(w, [-3, 3, 6.4, 9.2, 11.4, 13.4, 20], 0.55);
wizard_gp(B, x, y, 41, MT.robe, -0.35 + 0.35 * tl, 0.7 - 1.5 * a, 0.65, (0.62 + 0.45 * a) * (1 - 0.42 * cr * wizard_ss(0.25, 0.6, t)), Z);
});
const [mx, my] = [ax + wizard_MOUTH[0], wizard_MOUTH[1]];
for (let y = M.floor(my - 4); y <= my + 4; y++) for (let x = M.floor(mx - 5); x <= mx + 5; x++) {
const dx = x + 0.5 - mx, dy = y + 0.5 - my, u = dx * 0.75 + dy * 0.66, v = -dx * 0.66 + dy * 0.75, rr = M.hypot(u / 2.2, v / 3.6);
if (rr > 1) continue;
if (rr > 0.6) wizard_gp(B, x, y, 43, MT.gold, -0.4, -0.3, 0.8, 1.1, Z - 0.05);
else wizard_gp(B, x, y, 43, MT.lining, 0.2, 0.3, 0.9, 0.3, Z - 0.05);
}
const a = [G.ox + 5, 51.5 + (G.sdy || 0)], b = [ax - 39.4, 61.6];
for (let y = 46; y < 66; y++) for (let x = ax - 49; x < ax - 34; x++) {
const [t, q] = wizard_seg(x + 0.5, y + 0.5, a, b); if (t < -0.02 || t > 1) continue;
const half = 1.9 + t * 0.6; if (M.abs(q) > half) continue;
const s = q / half; // -1 .. 1 across, - on the side toward the orb
if (t < 0.16) { wizard_gp(B, x, y, 44, MT.gold, s * 0.6, -0.4, 0.7, t < 0.08 ? 1.3 : 0.9, Z - 0.3); continue; }
const [tl, cr] = wizard_fold(t * 12 + s * 2, [0.8, 4, 6.6, 9.4, 13], 0.55);
wizard_gp(B, x, y, 44, MT.inner, s * 0.8 + 0.25 * tl, -0.35 + 0.3 * tl, M.sqrt(M.max(0.1, 1 - s * s)), (s < -0.45 ? 1.05 : s > 0.45 ? 0.55 : 0.8) - 0.2 * cr, Z - 0.3);
}
};
const wizard_NEAR = [[8, 51.5], [15, 53.5], [19, 59], [20.5, 67], [21, 75], [20.5, 83], [19, 90], [16, 94.5], [12.5, 95], [9.5, 92], [8.4, 87], [8.2, 82], [8.2, 79], [9.6, 75], [13, 72], [12.5, 64], [10, 57]];
const wizard_armNear = function (G, B) {
const M = wizard_M, Z = G.Zf - 0.3, MT = wizard_MAT, P = wizard_NEAR;
const Sh = [13, 56], E = [17.5, 73], Wr = [9.2, 78];
wizard_fillB(G, P, (x, y, X, Y) => {
let nx, ny, nz = 0.7, alb;
const [tu, qu] = wizard_seg(X, Y, Sh, E), [tf, qf] = wizard_seg(X, Y, E, Wr);
if (tf > -0.1 && tf < 1.05 && qf > -3.4 && qf < 1.4) { // the forearm under the sleeve: its top lit
const a = wizard_cl((qf + 3.4) / 4.8);
const [tl, cr] = wizard_fold(tf * 10 + a * 2, [-2, 2.5, 5.5, 8.5, 12], 0.55);
nx = -0.1 + 0.25 * tl; ny = -0.9 + 1.2 * a; nz = 0.6; alb = 1.1 - 0.25 * cr;
} else if (Y < 72 && qu > -6) { // the upper arm, hanging from the shoulder: round, the outer side toward the candles
const a = wizard_cl((-qu + 4.5) / 9), [tl, cr] = wizard_fold(a * 8 + tu * 2, [-1, 2.4, 5.2, 9], 0.6);
nx = -0.75 + 1.6 * a + 0.2 * tl; ny = -0.2; alb = 0.95 - 0.25 * cr;
} else { // the sleeve hanging under the forearm, in folds
const [tl, cr] = wizard_fold(X + (Y - 78) * (X - 13) * 0.04, [4, 9, 13.5, 18, 25], 0.8);
nx = 0.25 + 0.5 * tl; ny = 0.2; alb = 0.95 - 0.35 * cr - wizard_cl((Y - 84) / 12) * 0.15;
}
const edge = !wizard_pip(P, X, Y + 1.3) && Y > 88;
wizard_gp(B, x, y, 45, edge ? MT.gold : MT.robe, nx, ny, nz, edge ? 0.95 : alb * 1.15, Z);
});
wizard_fillB(G, [[7.4, 75.6], [10.2, 75], [10.8, 82], [8.2, 82.6]], (x, y, X, Y) => {
const inner = X > 9.1 && Y > 76.6 && Y < 81.6;
wizard_gp(B, x, y, 46, inner ? MT.lining : MT.gold, -0.6, 0, 0.7, inner ? 0.5 : 1.1, Z - 0.05);
});
};
const wizard_ASTRO = [4.6, 88.8, 5.0]; // its centre (across from ax) and radius
const wizard_handAstro = function (G, B) {
const M = wizard_M, MT = wizard_MAT, Z = G.Zf - 0.5, [ax0, cy, r] = wizard_ASTRO, cx = G.ax + ax0;
for (let y = M.floor(cy - r - 4); y <= cy + r; y++) for (let x = M.floor(cx - r); x <= cx + r; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = M.hypot(dx, dy);
if (d <= r) {
const rete = M.abs(M.hypot(dx * 1.05, dy + 1.0) - 2.3) < 0.5, rule = M.abs(dx * 0.55 - dy * 0.83) < 0.5 && d < r - 1.2;
if (d > r - 1.2) wizard_gp(B, x, y, 47, MT.bronze, dx / d * 0.8, dy / d * 0.8, 0.6, 1.2, Z);
else if (d < 0.75) wizard_gp(B, x, y, 47, MT.bronze, -0.3, -0.3, 0.9, 1.4, Z);
else wizard_gp(B, x, y, 47, MT.bronze, 0, 0, 1, rete || rule ? 1.2 : 0.5, Z);
} else if (dy < 0 && dy > -r - 1.5 && M.abs(dx) < 1.6 - (dy + r) * 0.4) wizard_gp(B, x, y, 47, MT.bronze, dx * 0.4, -0.6, 0.6, 1.15, Z); // the throne
else if (M.abs(M.hypot(dx, dy + r + 2.4) - 1.2) < 0.5) wizard_gp(B, x, y, 47, MT.bronze, dx * 0.4, -0.6, 0.6, 1.25, Z); // its ring
}
for (let y = M.floor(cy - r - 5.6); y < cy - r - 3.4; y++) wizard_gp(B, M.floor(cx), y, 47, MT.gold, -0.4, 0, 0.9, (y & 1) ? 1.3 : 0.85, Z);
};
const wizard_ink = '#0a0c0e';
const wizard_code = function (G, ch) {
const V = G.V, C = wizard_C, k = ch.charCodeAt(0);
let ramp = null, i = 0;
if (k >= 65 && k <= 77) { ramp = V.skin; i = k - 65; }
else if (k >= 97 && k <= 110) { ramp = V.hair; i = k - 97; }
if (ramp) {
const c = ramp[wizard_M.min(ramp.length - 1, i)];
if (ramp === V.skin && i >= 8) return wizard_mix(c, C.lav, 0.06 * (i - 7));
if (ramp === V.hair && i >= 7) return wizard_mix(c, C.lav, 0.04 * (i - 6));
return c;
}
if (ch === '!' || ch === '~') return C.rim[ch === '!' ? 1 : 0];
if (ch === '^') return wizard_mix(V.hair[12], C.lav, 0.45);
return ch === '=' ? V.lid : ch === '@' ? V.iris : ch === '%' ? wizard_mix(V.iris, wizard_ink, 0.5) : ch === '*' ? '#f4fffc' : ch === '&' ? V.white : ch === '-' ? V.mouth : wizard_ink;
};
const wizard_EYE = '*@%&';
const wizard_putMap = function (G, B, map, x0, y0, part, z) {
const down = !G.S.eyes;
map.forEach((row, j) => { for (let i = 0; i < row.length; i++) {
let ch = row[i]; if (ch === '.') continue;
if (wizard_EYE.includes(ch)) {
if (G.eyeRec) G.eyeRec.push(x0 + i, y0 + j, wizard_code(G, ch === '&' ? 'D' : '='));
if (down) ch = ch === '&' ? 'D' : '='; // eyes lowered to the staff
}
wizard_gf(B, x0 + i, y0 + j, part, wizard_code(G, ch), z);
} });
};
const wizard_head = function (G, B) {
const hx = G.hx || 0, hy = G.hy || 0;
wizard_putMap(G, B, wizard_HAIR, G.ax - 11 + hx, 22 + hy, 31, G.Zf - 0.1);
wizard_putMap(G, B, wizard_FACE, G.ax - 29 + hx, 22 + hy, 36, 1.9);
};
const wizard_beard = function (G, B) { wizard_putMap(G, B, wizard_BEARDS[G.draft || 0], G.ax - 29 + (G.hx || 0), 34 + (G.hy || 0), 48, 1.85); };
const wizard_hands = function (G, B) {
wizard_putMap(G, B, wizard_FIST, G.ox - 2, 44 + (G.sdy || 0), 58, 2.4);
wizard_putMap(G, B, wizard_HAND_NEAR, G.ax + 1, 76, 47, G.Zf - 0.6);
};
const wizard_FACE = [
'.......CCDDDDDCCCBB.',
'......CDEEEEDDDCCBB.',
'.....CDEFFEDEDDCCBB.',
'...jkkjiGFhiiihgfDCB',
'..~hgE==HGF===gfEDCB',
'..!IF*%FJHE*@&DEDECB',
'..!JIGHKLGFGHGEDFEDC',
'..!IHKLKFGHIJIHFEEDC',
'.!KLMKHEFGGFEFEEDDCB',
'!LMJFDEFGFEEDEEDDCCB',
'.~EDjkllkjiihhggffed',
'.^jklmlkjjiihhggfedc',
];
const wizard_BEARD = [
'.^mkmlklhihmkkijihgghff..',
'.^mkmlggllkifkikihgghef..',
'..^kmiklmlllkgjjhhfhgef..',
'..^kmlklmlllkijjhgfhfff..',
'..^kmlklmkmkkijihfghffe..',
'..^kmkkkllmjjikihfggff...',
'..^kmkkkllljjikhifhffd...',
'..^klkkkkmljijjhifhffc...',
'..^kljllkmkjijjhiggff....',
'...^ljllkmkkijihigfff....',
'...^kklklmjkijiihgffc....',
'...^jkkklljkijhihgfgb....',
'.^kkjkjklljkijhiffff.....',
'.^kkjlikmkkkijhiefff.....',
'.^jjkkikmkkjjihieegc.....',
'.^ijkjhklkkjjiiidegb.....',
'.^hjkigklkkjhiiidcg......',
'.^hjkigkljkjhhiid.g......',
'.^gkjh.iljki.hih..f......',
'.h.kif.iljkg.hih.........',
'.h.ki...kjki.hih.........',
'.h.jh...kjli.fjg.........',
'.h.gh...ijli..jg.........',
'.f.......jli..jg.........',
'.........^li..if.........',
'.........^li..gf.........',
'..........^h...c.........',
'..........^h.............',
'..........^h.............',
'...........h.............',
'...........h.............',
];
const wizard_BEARDS = [0, 1, 2].map(d => wizard_BEARD.map((row, r) => {
const k = d ? wizard_M.round(d * wizard_cl((r - 13) / 12) * 0.9) : 0;
return k ? '.'.repeat(k) + row.slice(0, row.length - k) : row;
}));
const wizard_HAIR = [
'.fefeeeedec...........',
'.eefeeeedec...........',
'ffffeeeedec...........',
'egffeeeedecb..........',
'egffeeeededc..........',
'egfeeeecdedc..........',
'egfeeeeddedc..........',
'effeeefddeecc.........',
'effeeefdddecc.........',
'effefdfeddedc.........',
'.fgefeeeddeecd........',
'.egefeeedddecd........',
'.efeffefdddedda.......',
'..ffefdfeddeecd.......',
'..ffefdeedeaedda......',
'...fefeeedeaeddd......',
'...defeefded.edd......',
'...deffdfedeacdda.....',
'....effdeedea.ddd.....',
'....cefeefded.bdea....',
'.....efedfdeda.dec....',
'.....cfedeedea.add....',
'......ffdcedec..dd....',
'......efdcededa.bea...',
'......cfeecdeda..ec...',
'.......fee.deea..ec...',
'.......dee.beec...c...',
'........eeb.dec...c...',
'........eeb.bec...c...',
'........ced..ed.......',
'.........ee..ed.......',
'.........ee..cd.......',
'.........ee...d.......',
'.........ce...d.......',
'..........d...........',
'..........b...........',
];
const wizard_FIST = [
'...IJ...',
'..JLKJI.',
'.!KLKJIH',
'.~GFFEFG',
'.!JKJIHG',
'..FEEDEF',
'..IJIHGF',
'...GFEED',
];
const wizard_HAND_NEAR = [
'..GHHGFE',
'.HIJIHGF',
'GIIHHGFE',
'EHDGDFE.',
'.DFDEC..',
];
const wizard_BX = -11.5, wizard_BY = 20, wizard_BA = 27.5;
const wizard_brim = function (X, ph = 0) { // [top, bottom] of the brim at X, or null (ph: a draft rippling it)
const M = wizard_M, u = (X - wizard_BX) / wizard_BA;
if (u <= -1 || u >= 1) return null;
const e = M.sqrt(1 - u * u), droop = 3.0 * u * u + 2.4 * M.pow(M.max(0, -u), 3) + 0.4 * M.sin(X * 0.55 + 1.2), wave = M.sin(u * 6 + 1 + ph);
return [wizard_BY - 3.8 * e + droop + 0.5 * wave, wizard_BY + 3.2 * e + droop + 1.0 * wave + 1.4 * (1 - e)];
};
const wizard_CROWN = [[-12, 19, 11.5], [-11, 14, 9], [-9.6, 9.5, 7], [-8, 6, 5.4], [-6, 3.8, 4.5], [-3, 2.8, 4], [0, 3.8, 3.5], [1.8, 6.4, 3], [2.6, 9.4, 2.4], [2.8, 12.2, 1.8], [2.4, 14.6, 1.2], [1.8, 16.4, 0.7]];
const wizard_hat = function (G, B) {
const M = wizard_M, ax = G.ax + (G.hx || 0), hy = G.hy || 0, ph = [0, 0.45, 0.9][G.draft || 0], MT = wizard_MAT, Z = 1.8, SP = wizard_CROWN;
const S = []; for (let i = 0; i + 1 < SP.length; i++) for (let k = 0; k < 8; k++) { const t = k / 8, a = SP[i], b = SP[i + 1]; S.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, (i + t) / (SP.length - 1)]); }
S.push([...SP[SP.length - 1], 1]);
const base = (X) => { const u = (X + 12) / 11.5; return M.abs(u) < 1 ? 19 + 2 * M.sqrt(1 - u * u) : -1; }; // the crown's base, its front edge
for (let y = M.max(0, hy); y < 34 + hy; y++) for (let x = ax - 44; x < ax + 20; x++) {
const X = x + 0.5 - ax, Y = y + 0.5 - hy, bt = wizard_brim(X, ph), yb = base(X);
let best = 1e9, bp = null;
for (const p of S) { const d = M.hypot(X - p[0], Y - p[1]) - p[2]; if (d < best) { best = d; bp = p; } }
if (best <= 0 && (bp[3] > 0.3 || Y < yb)) { // the crown
const dx = (X - bp[0]) / bp[2], dy = (Y - bp[1]) / bp[2];
let alb = 1, mat = MT.hat, nx = dx * 0.85, ny = dy * 0.6 - 0.2, nz = 0.6;
if (bp[3] < 0.12 && Y > yb - 3.2) { mat = MT.leather; alb = Y > yb - 1 ? 0.65 : Y < yb - 2.2 ? 1.2 : 0.95; }
else {
if (bp[3] > 0.45) alb = 0.78 + 0.3 * M.max(0, -dy); // the slumped top, hanging in its own shade
if (M.abs(bp[3] - 0.42) < 0.03 && dy < 0.6) alb = 0.5; // the crease where it folds over
const dent = X - (-9 + (17 - Y) * 0.25);
if (Y > 7 && Y < 15.5 && M.abs(dent) < 0.6) alb = 0.66; else if (Y > 7 && Y < 15.5 && dent > 0.6 && dent < 1.7) alb = 1.2;
if (X > -19.5 && X < -14 && Y > 9 && Y < 13.5) { mat = MT.felt; alb = (X < -18.5 || X > -15 || Y < 10 || Y > 12.5) && ((x + y) & 1) ? 1.35 : 0.95; } // a patch, stitched on
}
if (mat === MT.hat) alb *= 0.92 + 0.16 * wizard_hash(x >> 1, y >> 1, 43);
wizard_gp(B, x, y, 52, mat, nx, ny, nz, alb, Z);
continue;
}
if (bt && Y >= bt[0] && Y < bt[1] + 1) { // the brim: its top, then its rolled front edge
if (M.abs(X + 33) < 0.6 && Y > bt[1] - 0.5) continue; // a nick out of the edge
if (M.abs(X - 11) < 0.6 && Y < bt[0] + 1) continue;
const edge = Y >= bt[1] - 0.3, u = (X - wizard_BX) / wizard_BA;
if (edge) wizard_gp(B, x, y, 56, MT.hat, -0.45, 0.2, 0.85, 1.15, Z - 0.2);
else {
const v = (Y - bt[0]) / M.max(1, bt[1] - bt[0]); // 0 at the far edge .. 1 at the front
const wear = 0.08 * (wizard_hash(x >> 1, y >> 1, 41) - 0.5);
wizard_gp(B, x, y, 54, MT.hat, -0.75 - u * 0.2, -0.45 + v * 0.3, 0.45, 0.5 + 0.2 * v + wear - (M.abs(v - 0.55) < 0.08 && u < -0.3 ? 0.15 : 0), Z - 0.1);
}
}
}
const cx = ax - 19, cy = M.round(base(-18.5)) - 2 + hy;
for (const [i, j, v] of [[0, -1, 1.35], [-1, 0, 1.25], [-1, 1, 1.0], [0, 2, 0.8], [1, 2, 0.7]]) wizard_gp(B, cx + i, cy + j, 53, MT.gold, -0.4, -0.4, 0.8, v, Z - 0.1);
};
const wizard_HATC = new Map();
const wizard_hatC = function (G, B) {
const key = [B.W, B.H, G.ax + (G.hx || 0), G.hy || 0, G.draft || 0].join(',');
let R = wizard_HATC.get(key);
if (!R) {
const T = wizard_buf(B.W, B.H); wizard_hat(G, T); R = [];
for (let i = 0; i < T.part.length; i++) if (T.part[i]) R.push(i, T.part[i], T.mat[i], T.nx[i], T.ny[i], T.nz[i], T.alb[i], T.z[i]);
wizard_HATC.set(key, R);
}
for (let k = 0; k < R.length; k += 8) { const i = R[k]; B.part[i] = R[k + 1]; B.mat[i] = R[k + 2]; B.nx[i] = R[k + 3]; B.ny[i] = R[k + 4]; B.nz[i] = R[k + 5]; B.alb[i] = R[k + 6]; B.lv[i] = -1; B.z[i] = R[k + 7]; }
};
const wizard_ROOTS = [
[0.88, 1.0, [[-0.6, 9], [-4, 7], [-7, 4], [-8.6, 0], [-8.8, -4], [-7.6, -7.6], [-5, -9.8], [-2, -10.2], [0.4, -8.8], [0.8, -6.6]]],
[1, 1.0, [[1.2, 9], [4.4, 7.2], [6.4, 4.4], [7, 1], [7.4, -3], [8.6, -7], [10.2, -10.4], [11, -13]]],
[1, 0.55, [[-8.7, -2], [-10.8, -3.4], [-12.2, -3], [-12.8, -4.4]]],
[0, 0.75, [[-1, 8.6], [-3.6, 6.4], [-4.6, 3.4], [-3.8, 0.6], [-1.4, -1.4], [1.6, -2.6], [4.6, -3], [6.8, -2.2]]],
];
const wizard_staff = function (G, B) {
const M = wizard_M, R = wizard_R, ox = G.ox + 0.5, oy = G.oyF + (G.sdy || 0) + 0.5, Z = 2.6, ramp = R.staff, so = M.min(1, G.S.orb);
const xs = (Y) => ox + 1 + (Y - oy - 9) * 0.03 + 0.6 * M.sin(Y * 0.23 + 1);
const V = G.veins = [];
for (let y = M.floor(oy + 8); y < G.H; y++) {
const Y = y + 0.5, c = xs(Y), knot = M.exp(-M.pow((Y - oy - 40) / 1.6, 2)) + M.exp(-M.pow((Y - oy - 61) / 1.4, 2));
const hw = 1.55 + M.max(0, (oy + 14 - Y)) * 0.12, hl = hw + knot * 1.1;
for (let x = M.floor(c - hl - 1); x <= M.ceil(c + hw + 1); x++) {
const d = x + 0.5 - c; if (d < -hl || d > hw) continue;
const s = d / hw, near = 1 / (1 + M.pow((Y - oy) / 40, 2));
let v = 0.2 + (0.45 * near * M.max(0, -s * 0.8 + 0.3) + 0.12 * M.max(0, -s)) * (0.35 + 0.65 * so);
const neck = Y < oy + 16, gp = neck ? (Y * 0.9 + s * 2.4) / 2.4 : (Y * 0.55 + s * 1.6) / 2.6, gf = gp - M.floor(gp);
const grain = gf < (neck ? 0.29 : 0.21);
if (grain) v *= 0.7;
if (knot > 0.4 && d < -hw + 0.6) v = (0.5 * near + 0.25) * (0.5 + 0.5 * so);
if (knot > 0.6 && M.abs(d + hw - 0.3) < 0.8) v *= 0.55;
wizard_gf(B, x, y, 42, wizard_q(ramp, wizard_cl(v), x, y, 0.3), Z);
}
}
for (let k = 0; k < 3; k++) {
let ph = k * 2.1 + 0.6, px = null;
for (let y = M.floor(oy + 8); y < oy + 78; y++) {
const Y = y + 0.5, hw = 1.55 + M.max(0, (oy + 14 - Y)) * 0.12;
ph += Y < oy + 16 ? 0.62 : 0.4;
const turn = M.floor((ph + 1.6) / (2 * M.PI)), on = M.cos(ph) > -0.15 && wizard_hash(k, turn, 5) > 0.28;
const xv = M.floor(xs(Y) + hw * 0.9 * M.sin(ph) + 0.5);
if (on) {
V.push([xv, y, Y < oy + 16 ? 1 : 0.9, Y - oy - 8]);
if (px !== null && M.abs(xv - px) > 1) V.push([(xv + px) >> 1, y, 0.8, Y - oy - 8]);
px = xv;
} else px = null;
}
}
for (const [ff, w0, pts] of wizard_ROOTS) {
const n = pts.length - 1, seen = new Set();
for (let k = 0; k < n; k++) for (let s = 0; s <= 1; s += 0.1) {
const [ax0, ay0] = pts[k], [ax1, ay1] = pts[k + 1], px = ox + ax0 + (ax1 - ax0) * s, py = oy + ay0 + (ay1 - ay0) * s;
const tt = (k + s) / n, front = tt >= ff, w = w0 * (1 - tt) + 0.5, tx = ax1 - ax0, ty = ay1 - ay0, tl = M.hypot(tx, ty);
for (let y = M.floor(py - w - 1); y <= py + w + 1; y++) for (let x = M.floor(px - w - 1); x <= px + w + 1; x++) {
const dx = x + 0.5 - px, dy = y + 0.5 - py, dd = M.hypot(dx, dy); if (dd > w) continue;
const key = y * B.W + x; if (seen.has(key)) continue; seen.add(key);
const across = (dx * ty - dy * tx) / tl / w; // -1 .. 1
const toO = M.hypot(x + 0.5 - ox, y + 0.5 - oy), inner = (-(x + 0.5 - ox) * (dx) - (y + 0.5 - oy) * dy) / (toO * (dd || 1) + 0.01);
let c;
if (front) { // dark against the orb's light, a thin lit edge on the side away from its centre
c = wizard_q(ramp, 0.22 + 0.14 * wizard_cl(-inner) * so + 0.06 * across, x, y, 0.2);
} else {
const fall = M.exp(-M.max(0, toO - 6) / 6), lit = wizard_cl(0.22 + 0.7 * M.max(0, inner) * fall * so);
c = wizard_q(ramp, lit, x, y, 0.3);
if (inner > 0.35) c = wizard_mix(c, '#7ee2d4', wizard_cl(0.5 * inner * fall * so, 0, 0.42));
}
wizard_gf(B, x, y, front ? 60 : 42, c, Z - (front ? 0.2 : -0.1));
if (dd < 0.5 && !front && w0 > 0.6) V.push([x, y, 0.7, -2 + tt * -6]);
}
}
}
};
const wizard_shadeFig = function (G, B) {
const M = wizard_M, R = wizard_R, S = G.S, W = G.W, H = G.H, out = Layer(W, H), MT = wizard_MAT, C = wizard_C;
const ox = G.ox + 0.5, oy = G.oy + 0.5, oz = G.oz == null ? 22 : G.oz, cx = G.candle[0] + 0.5, cy = G.candle[1], cz = 40, so = M.min(1, S.orb);
const dim = G.dim = wizard_cl(0.82 - 0.82 * so - 0.3 * S.candle); // how far his own-coloured parts sink before the light comes
for (let i = 0; i < W * H; i++) {
if (!B.part[i]) continue;
const x = i % W, y = (i / W) | 0, mat = B.mat[i];
if (mat === MT.fix) { out.d[i] = dim > 0 ? wizard_mix(B.fix[i], '#07090b', dim) : B.fix[i]; continue; }
const ramp = R[wizard_RAMPOF[mat]];
const Lx = ox - x - 0.5, Ly = oy - y - 0.5, Lz = oz, d = M.hypot(Lx, Ly, Lz), att = 1 / (1 + (d / 60) * (d / 60));
const Kx = cx - x - 0.5, Ky = cy - y - 0.5, Kz = cz, dk = M.hypot(Kx, Ky, Kz), kr = mat === MT.mantle ? 46 : 44, attk = 1 / (1 + (dk / kr) * (dk / kr));
const nx = B.nx[i], ny = B.ny[i], nz = B.nz[i];
const lam = M.max(0, (nx * Lx + ny * Ly + nz * Lz) / d), lamk = M.max(0, (nx * Kx + ny * Ky + nz * Kz) / dk);
const lo = S.orb * 1.8 * att * lam * M.sqrt(lam) * B.alb[i];
const lc = S.candle * (mat === MT.mantle ? 0.7 : 0.95) * attk * lamk * lamk * B.alb[i];
const amb = (mat === MT.mantle ? 0.12 : 0.09) * B.alb[i] * (0.55 + 0.45 * M.max(so, S.candle)) * S.amb;
const glint = mat === MT.thread ? S.glint * 0.22 * (0.4 + lam) : 0; // the stitched stars catch the light
const v = amb + lo + lc + glint;
let c = wizard_q(ramp, wizard_cl(v), x, y, 0.25);
const tot = lo + lc + 0.001, cloth = mat === MT.robe || mat === MT.mantle || mat === MT.hat || mat === MT.inner;
if (lc / tot > 0.5 && lc > 0.06) c = wizard_mix(c, cloth ? '#c88a6a' : C.amber, wizard_cl((lc / tot - 0.5) * 0.4, 0, cloth ? 0.07 : 0.14));
if (lo / tot > 0.6 && lo > 0.3) c = wizard_mix(c, C.lav, wizard_cl((lo - 0.3) * 0.3, 0, mat === MT.robe || mat === MT.hat ? 0.1 : 0.16));
if (mat === MT.mantle && B.ny[i] < -0.3) c = wizard_mix(c, C.cool, wizard_cl(-B.ny[i] * 0.22, 0, 0.18) * S.star);
out.d[i] = c;
}
const add = [];
for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
const i = y * W + x, p = B.part[i]; if (!p) continue;
let front = false;
for (const j of [i - 1, i + 1, i - W, i + W]) { const q = B.part[j]; if (q && q > p + 1 && B.mat[j] !== B.mat[i] && p !== 42 && q !== 60 && !(G.back && q === 42)) front = true; }
if (front) add.push(i);
}
for (const i of add) out.d[i] = wizard_mix(out.d[i], C.ink, 0.4);
for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
const i = y * W + x; if (!B.part[i] || B.mat[i] === MT.fix || x > G.ax + 2 || y > 92) continue;
if (B.part[i - 1] && B.part[i - W] && B.part[i - W - 1]) continue;
const d = M.hypot(x - ox, (y - oy) * 0.8), k = wizard_cl(0.75 - d / 90) * so;
if (k > 0.05) out.d[i] = wizard_mix(out.d[i], C.lav, k * (B.part[i - 1] ? 0.6 : 1));
}
for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
const i = y * W + x; if (!B.part[i] || x < G.ax - 6 || y > 92) continue;
if (!B.part[i + 1] || (!B.part[i - W] && x > G.ax)) out.d[i] = wizard_mix(out.d[i], C.cool, 0.4 * S.star * (0.4 + 0.6 * S.open) * S.amb);
}
return out;
};
const wizard_STARS = [
[-15.5, 12.5, 1], [-6.5, 8, 0], [-11, 16, 0], [-3.5, 13, 2], [-29, 22.5, 1], [2.5, 20, 0], [-22, 20.5, 0], [8, 21.5, 1], // the hat
[-15, 70, 1], [-18, 77, 0], [-12, 66, 0], [6, 62, 2], [10, 68, 0], [-17, 63, 2],                                         // the robe's chest
[-39.5, 72, 1], [-35.5, 79, 0], [-41.5, 79, 2], [-36, 69, 0], [-28, 57, 0], [-33, 60.5, 1],                              // the far sleeve
[20, 62, 0], [24, 73, 1], [27.5, 86, 0], [16, 52, 1],                                                                    // the mantle
[13, 84, 1], [16.5, 79, 0], [11, 90, 0], [17, 66, 2],                                                                    // the near sleeve
[-10, 91, 0], [-17, 89, 1], [10.5, 93, 0],                                                                               // the skirts
];
const wizard_embroider = function (G, B) {
for (const [X, Y, kind] of wizard_STARS) wizard_stitch(G, B, X, Y, kind, [5, 10, 30, 41, 42, 45, 52, 54]);
for (let Y = 66; Y < 96; Y += 7) wizard_stitch(G, B, wizard_CEN(Y) - 0.5, Y, (Y - 66) % 14 === 0 ? 1 : 0, [12]);
};
const wizard_shiftB = function (B, dy) {
if (!dy) return;
const W = B.W, H = B.H, k = wizard_M.abs(dy) * W, N = W * H;
for (const a of [B.part, B.mat, B.nx, B.ny, B.nz, B.alb, B.lv, B.z, B.fix]) {
if (dy > 0) { a.copyWithin(k, 0, N - k); a.fill(a === B.fix ? undefined : 0, 0, k); }
else { a.copyWithin(0, k, N); a.fill(a === B.fix ? undefined : 0, N - k, N); }
}
};
const wizard_figure = function (G, S) {
const B = wizard_buf(G.W, G.H);
wizard_mantleBack(G, B);
wizard_robe(G, B);
wizard_sash(G, B);
wizard_yoke(G, B);
wizard_armFar(G, B);
wizard_staff(G, B);
wizard_head(G, B);
wizard_collar(G, B);
wizard_beard(G, B);
wizard_clasp(G, B);
wizard_hatC(G, B);
wizard_armNear(G, B);
wizard_handAstro(G, B);
wizard_hands(G, B);
wizard_embroider(G, B);
wizard_shiftB(B, G.fy + (G.bob || 0));
return B;
};
const wizard_glow = function (out, cx, cy, r, c, k, pw = 2) {
const M = wizard_M, W = out.w, H = out.h;
for (let y = M.max(0, M.floor(cy - r)); y <= M.min(H - 1, M.ceil(cy + r)); y++) for (let x = M.max(0, M.floor(cx - r)); x <= M.min(W - 1, M.ceil(cx + r)); x++) {
const d = M.hypot(x + 0.5 - cx, y + 0.5 - cy) / r; if (d >= 1) continue;
const cur = out.d[y * W + x]; if (!cur) continue;
const a = k * wizard_M.pow(1 - d, pw), q = M.floor(a * 12 + wizard_bay(x, y) * 0.999) / 12;
if (q > 0) out.d[y * W + x] = wizard_mix(cur, c, q);
}
};
const wizard_halo = function (G, out, S) {
if (!S.orb) return;
const ox = G.ox + 0.5, oy = G.oy + 0.5, k = S.orb;
wizard_glow(out, ox, oy, 40 * S.orbR, '#1c6a66', 0.34 * k, 1.5);
wizard_glow(out, ox, oy, 15 * S.orbR, '#6ed8cc', 0.48 * k, 1.6);
};
const wizard_orb = function (G, out, S) {
const M = wizard_M, C = wizard_C, ox = G.ox + 0.5, oy = G.oy + 0.5, r = 5.5 * S.orbR, O = C.orb;
if (r < 0.5) return;
for (let y = M.floor(oy - r - 1); y <= M.ceil(oy + r + 1); y++) for (let x = M.floor(ox - r - 1); x <= M.ceil(ox + r + 1); x++) {
const dx = x + 0.5 - ox, dy = y + 0.5 - oy, d = M.hypot(dx, dy) / r;
if (d > 1.0) continue;
const a = M.atan2(dy, dx);
let v = 0.92 - d * 0.62 - M.max(0, (dx + dy * 0.8) / r) * 0.22;
const s1 = M.sin(a * 1 + d * 6.0 + 0.4), s2 = M.sin(a * 1 - d * 5.2 + 3.6);
if (d > 0.3 && d < 0.9 && s1 > 0.8) v += 0.22;
if (d > 0.35 && d < 0.85 && s2 > 0.86) v += 0.16;
let idx = M.round(wizard_cl(v) * 9 + (wizard_bay(x, y) - 0.5) * 0.5);
if (d < 0.4) idx = 9; else if (d < 0.55 && idx < 8) idx = 8;
if (d > 0.8) idx = (dx + dy) < -r * 0.5 ? 8 : (dx + dy) > r * 0.4 ? 4 : M.max(5, M.min(idx, 6));
out.p(x, y, O[M.max(0, M.min(9, idx))]);
}
};
const wizard_smoke = function (G, out, S) {
if (!S.smoke) return;
const M = wizard_M, ox = G.ox + 0.5, oy = G.oy + 0.5, W = G.W, H = G.H;
const wisps = [[0.3, 1.0, 26, 0.26, 0.2, 1.5], [-2.2, 0.8, 18, 0.38, 2.3, 1.1], [2.4, 0.7, 15, 0.45, 4.2, 1.0]];
const acc = new Map();
for (const [x0, amp, len, fr, ph, w0] of wisps) {
const L = len * S.smoke;
for (let j = 0; j < L * 4; j++) {
const s = j / 4, y = oy - 5 * S.orbR - s, k = 1 - s / L;
const x = ox + x0 + M.sin(s * fr + ph + (S.sph || 0)) * (0.5 + s * 0.13) * amp * 2.6;
const w = w0 * (0.7 + 0.5 * M.sin(s * 0.5 + ph)) * (1 + s * 0.03);
for (let py = M.floor(y - w); py <= M.ceil(y + w); py++) for (let px = M.floor(x - w); px <= M.ceil(x + w); px++) {
const d = M.hypot(px + 0.5 - x, py + 0.5 - y) / w; if (d > 1) continue;
const a = (1 - d) * (0.25 + 0.6 * k * k), key = py * W + px;
if (!(acc.get(key) >= a)) acc.set(key, a);
}
}
}
for (const [key, a] of acc) {
const x = key % W, y = (key / W) | 0; if (x < 0 || y < 0 || y >= H) continue;
const cur = out.d[key]; if (!cur) continue;
const q = M.floor(wizard_cl(a) * 8 + wizard_bay(x, y) * 0.999) / 8 * (1 - wizard_calm(W, x, y));
if (q > 0) out.d[key] = wizard_mix(cur, a > 0.45 ? '#b8f4ea' : '#5ec4b8', q * 0.9);
}
};
const wizard_CONST = [
{ p: [[1, 3], [4, 1], [8, 2], [12, 0], [15, 2]], e: [[0, 1], [1, 2], [2, 3], [3, 4]] },
{ p: [[2, 0], [7, 1], [3, 4], [8, 4], [4, 2], [5, 2], [6, 2]], e: [[0, 4], [4, 5], [5, 6], [6, 1], [4, 2], [6, 3]] },
{ p: [[1, 1], [4, 1], [6, 2], [9, 2], [10, 4], [14, 4], [13, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]] },
{ p: [[7, 0], [7, 4], [3, 2], [11, 2], [7, 2]], e: [[0, 4], [4, 1], [2, 4], [4, 3]] },
{ p: [[1, 4], [3, 2], [6, 1], [9, 2], [11, 4], [6, 4]], e: [[0, 1], [1, 2], [2, 3], [3, 4]] },
];
const wizard_carveMap = function (W) {
const M = wizard_M, span = 40, n = M.ceil(1800 / span), map = new Map();
for (let i = 0; i < n; i++) {
const C = wizard_CONST[(i * 3 + (i >> 2)) % wizard_CONST.length], x0 = i * span + 8 + (i % 3) * 3;
for (const [a, b] of C.e) {
const [x1, y1] = C.p[a], [x2, y2] = C.p[b], L = M.max(M.abs(x2 - x1), M.abs(y2 - y1));
for (let k = 0; k <= L; k++) { const x = M.round(x1 + (x2 - x1) * k / L), y = M.round(y1 + (y2 - y1) * k / L); map.set((x0 + x) * 8 + y, 1); }
}
for (const [x, y] of C.p) map.set((x0 + x) * 8 + y, 2);
const rx = x0 + 28; for (const [dx, dy, v] of [[0, 2, 2], [-1, 2, 1], [1, 2, 1], [0, 1, 1], [0, 3, 1]]) map.set((rx + dx) * 8 + dy, v);
}
return map;
};
const wizard_counter = function (G, out, S) {
const M = wizard_M, R = wizard_R, W = G.W, H = G.H, ax = G.ax, D = out.d;
const ox = G.ox, cdx = G.candle[0], lx = G.lamp[0], Rw = M.max(W * 0.75, 260);
const carve = G.carve || (G.carve = wizard_carveMap(W));
for (let y = 96; y < H; y++) for (let x = 0; x < W; x++) {
const lo = S.orb * 0.95 / (1 + M.pow((x - ox) / 65, 2) + M.pow((y - 96) / 40, 2));
const lc = S.candle * (1.15 / (1 + M.pow((x - cdx) / 24, 2) + M.pow((y - 97) / 11, 2)) + 0.3 / (1 + M.pow((x - lx) / 40, 2)));
const q = wizard_cl((x + 0.5 - ax) / Rw, -0.97, 0.97), ang = M.asin(q), face = M.cos(ang), arc = ang * Rw + 900;
const L = (0.2 + lo * 0.6 + lc * 0.95) * (0.45 + 0.55 * face);
let v, inlay = false;
if (y < 103) { // the top: a worn slab, lit from above
v = 0.2 + lo * 0.45 + lc * 0.6;
if (y === 102) v *= 0.92;
const k = M.floor(arc / 46); if (M.floor(arc % 46) === 0) v *= 0.72;
v *= 0.93 + 0.08 * wizard_hash(k, 0, 61);
} else if (y === 103) v = 1.25 * L;      // the rounded front edge of the slab, catching the light
else if (y === 104) v = 0.7 * L;
else if (y === 105) v = 0.2 * L;         // the shadow under it
else if (y < 113) { // the carved band, sunk under the slab's edge: constellations cut in it, their stars inlaid brass
const j = y - 106;
if (j === 0) v = 0.22 * L;
else if (j === 6) v = 0.85 * L;        // its lower lip, lit
else {
const m = carve.get(M.round(arc) * 8 + (j - 1)) || 0;
if (m === 2) inlay = true;
v = m === 1 ? 0.12 * L : 0.62 * L;
}
} else { // the plinth: big blocks
const cr = y < 117 ? 0 : 1, bx = ((arc + cr * 19) % 38 + 38) % 38;
v = 0.5 * L * (0.88 + 0.16 * wizard_hash(M.floor((arc + cr * 19) / 38), cr, 63));
if (y === 113 || y === 117 || bx < 1) v *= 0.5;
v *= 1 - (y - 113) * 0.04;
}
if (inlay) { D[y * W + x] = wizard_q(R.bronze, wizard_cl(0.45 + 0.7 * M.min(1, lo + lc)), x, y, 0); continue; }
let c = wizard_q(R.stone, wizard_cl(v), x, y, 0.55);
if (lc > lo * 0.5 && lc > 0.06) c = wizard_mix(c, '#d08038', wizard_cl(lc * 0.42, 0, 0.36));
else if (lo > 0.12) c = wizard_mix(c, '#2a8880', wizard_cl(lo * 0.26, 0, 0.2));
D[y * W + x] = c;
}
wizard_charts(G, out, S);
wizard_globe(G, out, S, ax - 122, 86);
wizard_hourglass(G, out, S, ax - 80, 85);
wizard_dividers(G, out, S, ax - 34, 98);
wizard_tiles(G, out, S, ax + 22, 92);
wizard_candles(G, out, S);
wizard_orrery(G, out, S, ax - 196, 84);
wizard_atlas(G, out, S, ax + 140, 89);
};
const wizard_orrery = function (G, out, S, x0, y0) {
const M = wizard_M, R = wizard_R;
for (let y = y0; y < 101; y++) { const hw = y > 98 ? 5 : y > 96 ? 2 : 0.6; for (let x = x0 - 5; x <= x0 + 5; x++) if (M.abs(x + 0.5 - x0) <= hw + 0.5) out.p(x, y, wizard_lit(G, S, y > 96 ? R.wood : R.bronze, x, y, (x - x0) * 0.2, y > 98 ? -0.6 : 0, 0.8, 1)); }
for (let y = y0 - 3; y <= y0 + 3; y++) for (let x = x0 - 3; x <= x0 + 3; x++) { const dx = x + 0.5 - x0, dy = y + 0.5 - y0, d = M.hypot(dx, dy); if (d < 3) out.p(x, y, wizard_lit(G, S, R.bronze, x, y, dx / 3, dy / 3, M.sqrt(M.max(0, 1 - d * d / 9)), 1.3)); }
for (const [r, a, pr] of [[7, 0.5, 1.2], [11, 2.6, 1.6], [15, 4.2, 1.1]]) {
for (let t = 0; t < M.PI * 2; t += 0.03) { const x = x0 + M.cos(t) * r, y = y0 + M.sin(t) * r * 0.22; if (M.sin(t) > -0.2 || M.abs(M.cos(t)) > 0.5) out.p(x, y, wizard_lit(G, S, R.bronze, x, y, 0, -0.8, 0.5, 0.75)); }
const px = x0 + M.cos(a) * r, py = y0 + M.sin(a) * r * 0.22;
for (let y = M.floor(py - pr); y <= py + pr; y++) for (let x = M.floor(px - pr); x <= px + pr; x++) { const d = M.hypot(x + 0.5 - px, y + 0.5 - py); if (d <= pr) out.p(x, y, wizard_lit(G, S, [R.globe, R.bronze, R.glass][r % 3], x, y, (x - px) / 2, (y - py) / 2, 0.7, 1.2)); }
}
};
const wizard_atlas = function (G, out, S, x0, y0) {
const M = wizard_M, R = wizard_R;
const books = [[0, 101, 20, 3, R.leather], [1, 98, 18, 3, R.globe], [-1, 95, 19, 3, R.wood]];
for (const [dx, yb, w, h, rp] of books) for (let y = yb; y < yb + h; y++) for (let x = x0 + dx; x < x0 + dx + w; x++) {
const edge = y === yb, page = x > x0 + dx + w - 3 && y > yb;
out.p(x, y, wizard_lit(G, S, page ? R.parch : rp, x, y, 0, edge ? -0.8 : 0.3, 0.7, edge ? 1.3 : 0.9));
}
const gx = x0 + 9, gy = 91;
const pts = [[0, -4], [3, -1], [2, 3], [-2, 3], [-3, -1]];
const [lo, lc] = wizard_propLight(G, S, gx, gy, -0.3, -0.5, 0.8), k = wizard_cl(0.25 + (lo + lc) * 1.6);
wizard_fill(pts.map(([a, b]) => [gx + a, gy + b]), (x, y) => { const v = (x - gx + y - gy) < 0 ? 3 : (x > gx ? 1 : 2); out.p(x, y, wizard_mix('#06080e', ['#123a5a', '#2a82ad', '#58c6e2', '#d6f6ff'][v], k)); });
};
const wizard_propLight = function (G, S, x, y, nx, ny, nz) {
const M = wizard_M;
const Lx = G.ox - x, Ly = G.oy - y, Lz = 30, d = M.hypot(Lx, Ly, Lz);
const Kx = G.candle[0] - x, Ky = G.candle[1] - y, Kz = 10, dk = M.hypot(Kx, Ky, Kz);
const lo = S.orb * 1.4 * M.max(0, (nx * Lx + ny * Ly + nz * Lz) / d) / (1 + (d / 70) * (d / 70));
const lc = S.candle * 1.0 * M.max(0, (nx * Kx + ny * Ky + nz * Kz) / dk) / (1 + (dk / 30) * (dk / 30));
return [lo, lc];
};
const wizard_lit = function (G, S, ramp, x, y, nx, ny, nz, alb = 1, d = 0.4) {
const [lo, lc] = wizard_propLight(G, S, x, y, nx, ny, nz);
let c = wizard_q(ramp, wizard_cl((0.08 + lo + lc) * alb), x, y, d);
if (lc > lo && lc > 0.1) c = wizard_mix(c, wizard_C.amber, wizard_cl(lc * 0.25, 0, 0.22));
return c;
};
const wizard_charts = function (G, out, S) {
const M = wizard_M, R = wizard_R, ax = G.ax;
const sheets = [[ax - 104, 97, 40, 6, -0.03], [ax - 60, 98, 24, 5, 0], [ax - 30, 97, 26, 5, -0.01]];
sheets.forEach(([x0, y0, w, h, sk], k) => {
for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
const xx = x + M.round((y - y0) * sk * 10);
const curl = (x === x0 + w - 1 && y === y0);
let alb = 0.85 + 0.1 * ((x + k) % 7 === 0 ? -1 : 0);
if (curl) alb = 1.2;
let c = wizard_lit(G, S, R.parch, xx, y, 0, -1, 0.4, alb, 0.3);
const h1 = wizard_hash(x, y, 70 + k);
if (h1 < 0.025) c = wizard_mix(c, '#2a1c2a', 0.55);
out.p(xx, y, c);
}
const pts = [[6, 1], [12, 3], [17, 2], [23, 4], [29, 2]].slice(0, 3 + k);
for (let i = 0; i + 1 < pts.length; i++) {
const [a1, b1] = pts[i], [a2, b2] = pts[i + 1];
for (let s = 0; s <= 1; s += 0.1) { const x = M.round(x0 + a1 + (a2 - a1) * s), y = M.round(y0 + b1 + (b2 - b1) * s * 0.5); if (y < y0 + h) out.p(x, y, wizard_mix(out.g(x, y) || '#000000', '#3a2a34', 0.5)); }
}
});
for (let x = ax - 112; x < ax - 86; x++) for (let j = 0; j < 4; j++) {
const y = 99 + j, c = wizard_lit(G, S, R.parch, x, y, 0, j < 2 ? -0.8 : 0.5, 0.6, j === 1 ? 1.1 : 0.8, 0.3);
out.p(x, y, x === ax - 112 ? wizard_mix(c, '#000000', 0.3) : c);
}
out.p(ax - 99, 99, '#8a2a2a'); out.p(ax - 99, 100, '#6a1a1e'); out.p(ax - 99, 101, '#6a1a1e'); out.p(ax - 99, 102, '#4a1216');
const hx0 = ax - 60, hw = 24, hyb = 116, cg = hx0 + 11;
const edgeL = y => M.round(0.5 * M.sin(y * 0.5)), edgeR = y => M.round((y - 104) * 0.1);
const bot = x => hyb - 2 + M.round((x - hx0) * 0.13 + 0.5 * M.sin(x * 0.8)); // it hangs askew, lower on the right
for (let y = 105; y <= hyb + 1; y++) for (let x = hx0 + hw + edgeR(y); x < hx0 + hw + edgeR(y) + 3; x++) {
const c = out.g(x, y); if (c) out.p(x, y, wizard_mix(c, '#05040a', 0.5 - (x - hx0 - hw - edgeR(y)) * 0.15));
}
const ink = (c, k) => wizard_mix(c, '#2a1a24', k);
const STARS = [[3, 107], [6, 106], [8, 109], [5, 111], [15, 107], [18, 108], [17, 111], [20, 110], [12, 113], [9, 114], [2, 113]];
const LINES = [[0, 1], [1, 2], [2, 3], [4, 5], [5, 7], [7, 6], [6, 4]];
for (let y = 103; y <= hyb; y++) {
const xl = hx0 + (y > 104 ? edgeL(y) : 0), xr = hx0 + hw + (y > 104 ? edgeR(y) : 0);
for (let x = xl; x < xr; x++) {
const u = (x - xl) / (xr - xl), yb = bot(x - xl + hx0); if (y > yb) continue;
let c;
const lo = S.orb * 0.95 / (1 + M.pow((x - G.ox) / 65, 2) + M.pow((y - 96) / 40, 2));
const lc = S.candle * 1.15 / (1 + M.pow((x - G.candle[0]) / 24, 2) + M.pow((y - 97) / 11, 2));
const Lp = 0.2 + lo * 0.75 + lc * 0.9, tilt = 0.12 * M.sin(u * 7.5 + 0.6);
const curl = y === yb, hollow = y === yb - 1; // its foot curls toward us: a lit edge over a shadowed hollow
const a = y === 103 ? 1.0 : y === 104 ? 0.82 : curl ? 0.92 : hollow ? 0.45 : 0.72 + tilt - (y - 104) * 0.012;
c = wizard_q(R.parch, wizard_cl(Lp * a), x, y, 0.15);
if (lc > lo && lc > 0.1) c = wizard_mix(c, wizard_C.amber, wizard_cl(lc * 0.25, 0, 0.22));
if (y > 104 && !curl) {
{
const dx = x + 0.5 - cg, mer = M.abs(M.abs(dx) - (6 - (y - 104) * 0.25 + (y - 104) * (y - 104) * 0.035)) < 0.5 && y > 105;
if (mer || (y === 112 && (x & 1))) c = ink(c, 0.25);
}
}
if (x === xl || x === xr - 1) c = wizard_mix(c, '#1a1210', 0.25);
out.p(x, y, c);
}
}
for (const [a, b] of LINES) {
const [x1, y1] = STARS[a], [x2, y2] = STARS[b], n = M.max(M.abs(x2 - x1), M.abs(y2 - y1));
for (let i = 1; i < n; i++) { const x = hx0 + M.round(x1 + (x2 - x1) * i / n), y = M.round(y1 + (y2 - y1) * i / n); out.p(x, y, ink(out.g(x, y), 0.32)); }
}
for (const [a, b] of STARS) { const x = hx0 + a; if (b < bot(x) - 1) out.p(x, b, ink(out.g(x, b), 0.7)); }
};
const wizard_globe = function (G, out, S, gx, gy) {
const M = wizard_M, R = wizard_R, r = 8.5;
for (let y = gy + 8; y < 101; y++) for (let x = gx - 6; x <= gx + 6; x++) {
const hw = y > 98 ? 6 : y > 96 ? 2 : 1.2; if (M.abs(x + 0.5 - gx) > hw) continue;
out.p(x, y, wizard_lit(G, S, R.wood, x, y, (x + 0.5 - gx) / 6, y > 98 ? -0.6 : 0, 0.8, 1.1));
}
for (let y = gy - r; y <= gy + r; y++) for (let x = gx - r; x <= gx + r; x++) {
const dx = (x + 0.5 - gx) / r, dy = (y + 0.5 - gy) / r, d2 = dx * dx + dy * dy; if (d2 > 1) continue;
const nz = M.sqrt(1 - d2);
let c = wizard_lit(G, S, R.globe, x, y, dx, dy, nz, 1.2, 0.5);
const lon = M.atan2(dx, nz) + 0.4, lat = M.asin(dy);
if (wizard_hash(M.floor(lon * 9), M.floor(lat * 9), 81) < 0.16 && ((x + y) & 1)) c = wizard_lit(G, S, R.bronze, x, y, dx, dy, nz, 1.2);
out.p(x, y, c);
}
for (let a = 0; a < M.PI * 2; a += 0.02) {
const x = gx + M.cos(a) * (r + 1.3) * 0.32, y = gy + M.sin(a) * (r + 1.3);
if (M.cos(a) > -0.2 || M.abs(M.sin(a)) > 0.6) out.p(x, y, wizard_lit(G, S, R.bronze, x, y, -0.6, M.sin(a) * 0.4, 0.6, 1.1));
}
for (let x = gx - r - 2; x <= gx + r + 2; x++) { out.p(x, gy + 2, wizard_lit(G, S, R.bronze, x, gy + 2, 0, -1, 0.3, 1.1)); out.p(x, gy + 3, wizard_lit(G, S, R.bronze, x, gy + 3, 0, 0.5, 0.8, 0.7)); }
};
const wizard_hourglass = function (G, out, S, hx, hy) {
const M = wizard_M, R = wizard_R;
for (let y = hy; y < hy + 15; y++) for (let x = hx - 5; x <= hx + 5; x++) {
const X = x + 0.5 - hx, j = y - hy;
if (j < 2 || j > 12) { if (M.abs(X) < 5) out.p(x, y, wizard_lit(G, S, R.wood, x, y, X / 5, j < 2 ? -0.8 : -0.4, 0.6, j === 0 || j === 13 ? 1.2 : 0.8)); continue; }
if (M.abs(X) > 3.5 && M.abs(X) < 4.6) { out.p(x, y, wizard_lit(G, S, R.wood, x, y, X > 0 ? 0.6 : -0.6, 0, 0.6, 0.9)); continue; }
const neck = 0.8 + M.abs(j - 7) * 0.55;
if (M.abs(X) > neck) continue;
const sand = (j > 9 && M.abs(X) < neck - 0.2) || (j >= 4 && j < 6 && M.abs(X) < neck - 0.5) || (j === 7 && M.abs(X) < 0.6);
const c = sand ? wizard_lit(G, S, R.parch, x, y, X / 3, -0.5, 0.6, 1.2) : wizard_lit(G, S, R.glass, x, y, X / 3, -0.3, 0.7, X < -1 ? 1.4 : 0.7);
out.p(x, y, c);
}
};
const wizard_dividers = function (G, out, S, x0, y0) {
const R = wizard_R;
const legs = [[[x0, y0], [x0 - 9, y0 + 4]], [[x0, y0], [x0 + 8, y0 + 3]]];
for (const [[a, b], [c, d]] of legs) for (let s = 0; s <= 1; s += 0.06) {
const x = Math.round(a + (c - a) * s), y = Math.round(b + (d - b) * s);
out.p(x, y, wizard_lit(G, S, R.bronze, x, y, 0, -1, 0.5, s < 0.1 ? 1.2 : 1));
}
out.p(x0, y0 - 1, wizard_lit(G, S, R.bronze, x0, y0 - 1, 0, -1, 0.5, 1.3));
};
const wizard_tiles = function (G, out, S, x0, y0) {
const R = wizard_R, C = wizard_C;
['S', 'T'].forEach((ch, k) => {
const tx = x0 + k * 9, ty = y0 + (k ? 1 : 0);
for (let y = ty; y < ty + 8; y++) for (let x = tx; x < tx + 8; x++) {
const side = y >= ty + 7, edge = x === tx || x === tx + 7;
out.p(x, y, wizard_lit(G, S, R.tile, x, y, 0, side ? 0.5 : -0.4, 0.8, side ? 0.55 : edge ? 0.8 : 1.0, 0.2));
}
const g = GLYPH[ch]; g.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') out.p(tx + 2 + i, ty + 1 + j, C.tileInk); }));
});
};
const wizard_candles = function (G, out, S) {
const M = wizard_M, R = wizard_R, C = wizard_C, [cx0, cy0] = G.candle;
const cs = [[cx0 - 4, 9, 2], [cx0, 13, 2], [cx0 + 4, 6, 2]];
for (let x = cx0 - 9; x <= cx0 + 9; x++) for (let y = 97; y < 100; y++) {
if (y === 99 && M.abs(x - cx0) > 7) continue;
out.p(x, y, wizard_lit(G, S, R.bronze, x, y, 0, y === 97 ? -0.8 : 0.4, 0.6, y === 97 ? 1.2 : 0.75));
}
for (const [x, h, w] of cs) {
const top = 97 - h;
for (let y = top; y < 97; y++) for (let i = 0; i < w + 1; i++) {
const X = x - 1 + i, drip = (i === 0 && y > top + 2 && wizard_hash(X, y, 91) < 0.3);
const lv = S.candle ? (y < top + 2 ? 0.95 : 0.75 - (y - top) * 0.02) : 0.25;
out.p(X, y, wizard_q(R.wax, wizard_cl(lv * (i === 0 ? 1 : i === 1 ? 0.85 : 0.65) + (drip ? 0.08 : 0)), X, y, 0.3));
}
out.p(x, top - 1, '#2a1a12'); // wick
if (S.candle > 0 && S.flames !== false) {
out.p(x, top - 2, C.flame[1]); out.p(x, top - 3, C.flame[0]); out.p(x, top - 4, C.flame[2]); out.p(x, top - 5, C.flame[3]);
out.p(x - 1, top - 3, C.flame[3]); out.p(x + 1, top - 3, C.flame[4]);
}
}
};
const wizard_lantern = function (G, out, S) {
const M = wizard_M, R = wizard_R, C = wizard_C, [lx, ly] = G.lamp, on = S.candle;
if (on) { wizard_glow(out, lx + 0.5, ly + 1, 18, '#7a4a24', 0.35 * on); wizard_glow(out, lx + 0.5, ly + 1, 8, '#d09040', 0.3 * on); }
for (let x = lx - 1; x <= lx + 7; x++) out.p(x, ly - 8, wizard_q(R.wood, 0.22 + 0.25 * on, x, 0, 0));
out.p(lx + 7, ly - 7, wizard_q(R.wood, 0.2, 0, 0, 0)); out.p(lx + 7, ly - 6, wizard_q(R.wood, 0.2, 0, 0, 0));
out.p(lx, ly - 7, '#5e3e1d'); out.p(lx, ly - 6, '#8e6430');
for (let y = ly - 5; y <= ly + 5; y++) for (let x = lx - 3; x <= lx + 3; x++) {
const X = x - lx, j = y - ly;
if (j < -3) { if (M.abs(X) <= 1 + (j + 5)) out.p(x, y, wizard_q(R.bronze, (X < 0 ? 0.55 : 0.35) * (0.4 + 0.6 * on), x, y, 0)); continue; }
if (j > 3) { if (M.abs(X) <= (j === 4 ? 3 : 2)) out.p(x, y, wizard_q(R.bronze, (j === 4 ? 0.5 : 0.3) * (0.4 + 0.6 * on), x, y, 0)); continue; }
if (M.abs(X) === 3 || X === 0) { out.p(x, y, wizard_q(R.bronze, (X < 0 ? 0.5 : 0.32) * (0.4 + 0.6 * on), x, y, 0)); continue; }
const hot = on ? (M.abs(X) === 1 && j >= -1 && j <= 1 ? C.flame[1] : j > 1 ? '#e08a3a' : '#f2b25a') : '#2a1c14';
out.p(x, y, hot);
}
};
const wizard_mistAt = function (G, S, x, y, c) {
const M = wizard_M, k = 0.35 + 0.65 * S.orb;
const top = 84 - 3 * M.sin(x * 0.07 + 1.3) - 2 * M.sin(x * 0.19 + 0.4) - 4 * M.exp(-M.pow((x - G.ox0) / 40, 2));
const d = (y - top) / (96 - top);
if (d < 0) return c;
const a = wizard_cl(d * 1.3) * (0.16 + 0.22 * M.exp(-M.pow((x - G.ox0 - 20) / 70, 2))) * k;
if (a < 0.04) return c;
const lvl = M.round(a * 8 + (wizard_bay(x, y) - 0.5)) / 8;
if (lvl <= 0) return c;
return wizard_mix(c, d > 0.6 ? '#7894a0' : '#4a6270', lvl);
};
const wizard_mist = function (G, out, S) {
const W = G.W, D = out.d;
for (let y = 74; y < 96; y++) for (let x = 0; x < W; x++) { const i = y * W + x, c = D[i]; if (c) D[i] = wizard_mistAt(G, S, x, y, c); }
};
const wizard_quiet = function (G, out) {
const W = G.W, D = out.d; wizard_calm(W, 0, 0);
const A = wizard_CALM.get(W);
for (let i = 0; i < W * 50; i++) { const cm = A[i]; if (cm > 0 && D[i]) D[i] = wizard_mix(D[i], '#0a0810', cm * 0.45); }
};
const wizard_V = {
id: 'green', bw: 1,
skin: ['#140b0e', '#221315', '#301b1c', '#3e2323', '#4c2b2a', '#603a34', '#73483f', '#86574a', '#9a6654', '#ab7c6a', '#bc937f', '#ceaa94', '#dfc0aa'],
hair: ['#141517', '#1e2023', '#292b2f', '#35383c', '#42454a', '#505358', '#5f6267', '#6f7277', '#808388', '#929599', '#a5a8ab', '#b9bbbd', '#cdcfcf', '#e2e3e1'],
iris: '#86bcc6', white: '#4a4442', lid: '#1c100e', mouth: '#2a1612',
};
const wizard_TIMES = { enter: 8700, buy: 1500, no: 1300 };
const wizard_LIT0 = { sb: 0, open: 1, orb: 1, orbR: 1, vein: 1, glint: 0.4, eyes: 1, candle: 1, amb: 1, rete: 0, smoke: 0.55, star: 1, motes: 1 };
const wizard_GG = new Map();
const wizard_G0 = function (W, H) {
const k = W * 1000 + H; let G = wizard_GG.get(k);
if (!G) { G = wizard_geo(W, H, wizard_LIT0, wizard_V); G.ax0 = G.ax; G.oy0 = G.oy; wizard_GG.set(k, G); }
return G;
};
const wizard_lightG = function (W, H, L) {
const G0 = wizard_G0(W, H), S = Object.assign({}, wizard_LIT0, L);
const G = Object.assign({}, G0, { S, ox: L.ox == null ? G0.ox : L.ox, oy: L.oy == null ? G0.oy : L.oy });
G.O3 = G.unproj(G.ox + 0.5, G.oy + 0.5, G.Zo);
return G;
};
const wizard_lkey = (L) => [L.ox, L.oy, L.orb, L.orbR, L.candle, L.amb, L.star].join(',');
const wizard_BG = new Map();
const wizard_bg = function (W, H, L) {
const key = W + 'x' + H + '|' + wizard_lkey(L); let B = wizard_BG.get(key);
if (B) return B;
if (wizard_BG.size > 48) wizard_BG.clear();
const G = wizard_lightG(W, H, L), S = G.S;
const out = wizard_room(G);
wizard_stars(G, out);
wizard_stair(G, out, S); wizard_drive(G, out, S); wizard_hung(G, out, S);
const A = wizard_astrolabe(G, out, S, true);
wizard_telescope(G, out, S);
wizard_lantern(G, out, S);
wizard_halo(G, out, S);
wizard_mist(G, out, S);
B = { G, S, d: out.d, A };
wizard_BG.set(key, B);
return B;
};
const wizard_post = function (G, S, x, y, c) {
const M = wizard_M;
if (S.orb) {
const ox = G.ox + 0.5, oy = G.oy + 0.5, b = wizard_bay(x, y) * 0.999, dd = M.hypot(x + 0.5 - ox, y + 0.5 - oy);
let d = dd / (40 * S.orbR);
if (d < 1) { const q = M.floor(0.34 * S.orb * M.pow(1 - d, 1.5) * 12 + b) / 12; if (q > 0) c = wizard_mix(c, '#1c6a66', q); }
d = dd / (15 * S.orbR);
if (d < 1) { const q = M.floor(0.48 * S.orb * M.pow(1 - d, 1.6) * 12 + b) / 12; if (q > 0) c = wizard_mix(c, '#6ed8cc', q); }
}
return y >= 74 && y < 96 ? wizard_mistAt(G, S, x, y, c) : c;
};
const wizard_rete = function (G, S, A, d, ang, flare = 0) {
const M = wizard_M, W = G.W, [Ax, Ay, Ar] = G.astro, cr = M.cos(ang), sr = M.sin(ang);
const { x0, y0, x1, y1, bw, part } = A;
const fl = new Uint8Array(part.length);
for (const [ra, rd, dir, L, curl, w0] of wizard_FLAMES) {
const bx = M.cos(ra) * rd, by = M.sin(ra) * rd, dxF = M.cos(dir), dyF = M.sin(dir);
for (let s = 0; s <= 1; s += 0.04) {
const px = bx + dxF * s * L - dyF * curl * s * s * L, py = by + dyF * s * L + dxF * curl * s * s * L, w = w0 * M.pow(1 - s, 0.8) + 0.008;
const X = Ax + (px * cr - py * sr) * Ar, Y = Ay + (px * sr + py * cr) * Ar, rw = w * Ar;
for (let yy = M.floor(Y - rw); yy <= M.ceil(Y + rw); yy++) for (let xx = M.floor(X - rw); xx <= M.ceil(X + rw); xx++)
if (xx >= x0 && xx <= x1 && yy >= y0 && yy <= y1 && M.hypot(xx + 0.5 - X, yy + 0.5 - Y) <= rw + 0.25) fl[(yy - y0) * bw + xx - x0] = 1;
}
}
const rp = new Uint8Array(part.length);
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const j = (y - y0) * bw + x - x0; if (part[j] !== 1) continue;
const u = (x + 0.5 - Ax) / Ar, v = (y + 0.5 - Ay) / Ar, r = M.hypot(u, v), ur = u * cr + v * sr, vr = -u * sr + v * cr, rz = M.hypot(ur, vr + 0.26);
if ((rz > 0.52 && rz < 0.6) || (M.abs(vr) < 0.022 && r < 0.84) || (M.abs(ur) < 0.02 && r < 0.84 && vr > -0.3) || fl[j]) rp[j] = 1;
}
const P = (x, y) => { if (x < x0 || y < y0 || x > x1 || y > y1) return 0; const j = (y - y0) * bw + x - x0; return rp[j] ? 3 : part[j]; };
const P0 = (x, y) => (x < x0 || y < y0 || x > x1 || y > y1) ? 0 : part[(y - y0) * bw + x - x0];
const lit = (x, y, alb, dd = 0.3) => { let c = wizard_post(G, S, x, y, wizard_brass(G, S, x, y, 0, 0, 1, alb, dd)); return c; };
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const j = (y - y0) * bw + x - x0, p0 = part[j];
if (!rp[j] && p0 !== 1 && p0 !== 3) continue;
const ul = P(x - 1, y - 1), dr = P(x + 1, y + 1);
if (rp[j] || p0 === 3) { // the rete, and the fixed outer ring where the rete beside it changes its edges
if (!rp[j] && ul === P0(x - 1, y - 1) && dr === P0(x + 1, y + 1)) continue;
const u = (x + 0.5 - Ax) / Ar, v = (y + 0.5 - Ay) / Ar;
let alb = 1.05;
if (ul !== 3 && ul < 3) alb = 1.4; else if (dr !== 3 && dr < 3) alb = 0.65;
if (wizard_calm(W, x, y) < 0.15) {
const ur = u * cr + v * sr, vr = -u * sr + v * cr, rz = M.hypot(ur, vr + 0.26);
if (rz > 0.52 && rz < 0.6) { const az = (M.atan2(vr + 0.26, ur) / (2 * M.PI) + 1) * 12; if (az - M.floor(az) < 0.08) alb = 0.55; }
}
d[y * W + x] = lit(x, y, alb);
} else if (ul === 3 && P0(x - 1, y - 1) < 3 && P0(x - 2, y - 2) < 4) { // the plate in the rete's shadow
const u = (x + 0.5 - Ax) / Ar, v = (y + 0.5 - Ay) / Ar;
d[y * W + x] = lit(x, y, wizard_plateAlb(u, v, M.hypot(u, v), Ar, wizard_calm(W, x, y) < 0.15) * 0.5, 0.25);
}
}
if (flare > 0) { // the brass flares where the staff touches it, the flare spreading over the face
const [fx, fy] = G.touch || [Ax, Ay];
for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
const j = (y - y0) * bw + x - x0, p = rp[j] ? 3 : part[j]; if (!p) continue;
const k = flare * (p === 1 ? 0.3 : 0.85) * M.exp(-M.hypot(x - fx, y - fy) / (5 + 16 * flare));
if (k > 0.05) { const i = y * W + x; d[i] = wizard_mix(d[i], p === 1 ? '#c89a48' : '#ffeeb8', M.round(k * 8) / 8 * 0.9); }
}
}
};
const wizard_SPR = new Map();
const wizard_pkey = (P) => Object.keys(P).sort().map(k => k + ':' + (typeof P[k] === 'object' ? JSON.stringify(P[k]) : P[k])).join('|');
const wizard_sprite = function (W, H, P) {
const key = W + 'x' + H + '|' + wizard_pkey(P); let Sp = wizard_SPR.get(key);
if (Sp) return Sp;
if (wizard_SPR.size > 260) wizard_SPR.clear();
Sp = P.view === 'back' ? wizard_buildBack(W, H, P) : wizard_buildFront(W, H, P);
wizard_SPR.set(key, Sp);
return Sp;
};
const wizard_poseG = function (W, H, P) {
const G0 = wizard_G0(W, H), S = Object.assign({}, wizard_LIT0, { orb: P.orb == null ? 1 : P.orb, candle: P.candle == null ? 1 : P.candle, eyes: P.eyes == null ? 1 : P.eyes });
const ax = G0.ax0 + (P.dx || 0);
const G = Object.assign({}, G0, { S, ax, ox: ax - 51 + (P.sox || 0), hx: P.hx || 0, hy: P.hy || 0, sdy: P.sdy || 0, draft: P.draft || 0, sw: P.sw || 0, bob: P.bob || 0, oz: P.oz == null ? 22 : P.oz, eyeRec: [] });
G.oy = G.oyF + G.sdy + G.fy + G.bob;
return G;
};
const wizard_buildFront = function (W, H, P) {
const G = wizard_poseG(W, H, P), B = wizard_figure(G, G.S); G.B = B;
const fig = wizard_shadeFig(G, B);
fig.outlineSel(0.7, wizard_C.ink);
return wizard_cut(G, B, fig, 58 + G.fy + G.bob);
};
const wizard_cut = function (G, B, fig, breathY) {
const W = G.W, H = G.H, MT = wizard_MAT, fd = fig.d, dy = G.fy + (G.bob || 0);
let x0 = W, y0 = H, x1 = -1, y1 = -1;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (fd[y * W + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
const w = x1 - x0 + 1, h = y1 - y0 + 1, d = new Array(w * h).fill(null), m = new Uint8Array(w * h);
const staff = (i) => { const p = B.part[i]; return p === 60 || p === 58 || p === 59 || (p === 42 && B.mat[i] === MT.fix); };
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
const i = (y + y0) * W + x + x0, c = fd[i]; if (!c) continue;
d[y * w + x] = c;
if (B.part[i]) m[y * w + x] = staff(i) ? 2 : 1;
else { // an outline cell: the staff's if only the staff is beside it
let body = false, st = false;
for (const k of [i - 1, i + 1, i - W, i + W]) if (k >= 0 && k < W * H && B.part[k]) { if (staff(k)) st = true; else body = true; }
m[y * w + x] = body || !st ? 3 : 4;
}
}
const f60 = [], f58 = [], thread = [];
for (let i = 0; i < W * H; i++) {
const p = B.part[i]; if (!p) continue;
if (p === 60) f60.push(i, fd[i]); else if (p === 58 || p === 59) f58.push(i, fd[i]);
if (B.mat[i] === MT.thread) thread.push(i);
}
const eyes = [];
const R = G.eyeRec || [];
for (let k = 0; k < R.length; k += 3) {
const x = R[k], y = R[k + 1] + dy, i = y * W + x; if (y < 0 || y >= H || B.part[i] !== 36) continue;
eyes.push(i, G.dim > 0 ? wizard_mix(R[k + 2], '#07090b', G.dim) : R[k + 2]);
}
const veins = [];
for (const [x, yv, k, dist] of (G.veins || [])) {
const y = yv + dy, i = y * W + x; if (y < 0 || y >= H) continue;
const p = B.part[i]; if (p !== 42 && p !== 60) continue;
veins.push(i, k, dist);
}
return { x0, y0, w, h, d, m, f60, f58, thread, eyes, veins, ox: G.ox, oy: G.oy, breathY, sdy: G.sdy || 0, W };
};
const wizard_putSprite = function (d, W, Sp, breath) {
const { x0, y0, w, h, m } = Sp, sd = Sp.d, yb = breath ? Sp.breathY - y0 : -1;
for (let y = breath && y0 > 0 ? -1 : 0; y < h; y++) {
const r = (y + y0) * W + x0, q = y * w;
for (let x = 0; x < w; x++) {
let c;
if (y < yb) { // these rows rise a pixel: each takes the body below it; the staff stays where it is
const here = y >= 0 ? m[q + x] : 0, m2 = m[q + w + x];
c = (here === 2 || here === 4) ? sd[q + x] : (m2 === 1 || m2 === 3) ? sd[q + w + x] : (here === 1 || here === 3) ? sd[q + x] : null;
} else c = sd[q + x];
if (c) d[r + x] = c;
}
}
};
const wizard_putOff = function (d, W, H, Sp, ox, oy, sh) {
const { x0, y0, w, h } = Sp, sd = Sp.d;
for (let y = 0; y < h; y++) {
const Y = y0 + y + oy; if (Y < 0 || Y >= H) continue;
const dx = x0 + ox + wizard_M.round(sh * (h - y)), r = Y * W;
for (let x = 0; x < w; x++) { const c = sd[y * w + x], X = dx + x; if (c && X >= 0 && X < W) d[r + X] = c; }
}
};
const wizard_inSprite = function (Sp, W, x, y) {
const X = x - Sp.x0, Y = y - Sp.y0;
if (X < 0 || Y < 0 || X >= Sp.w || Y >= Sp.h) return false; const mm = Sp.m[Y * Sp.w + X]; return mm === 1 || mm === 2;
};
const wizard_CT = new Map();
const wizard_counterL = function (W, H, L) {
const key = W + 'x' + H + '|' + [L.ox, L.orb, L.candle].join(','); let T = wizard_CT.get(key);
if (T) return T;
if (wizard_CT.size > 40) wizard_CT.clear();
const G = wizard_lightG(W, H, L), S = Object.assign({}, G.S, { flames: false }), out = Layer(W, H);
wizard_counter(G, out, S);
let y0 = H; for (let i = 0; i < W * H; i++) if (out.d[i]) { y0 = (i / W) | 0; break; }
T = { i0: y0 * W, d: out.d.slice(y0 * W) };
wizard_CT.set(key, T);
return T;
};
const wizard_flicker = function (t, k) {
const M = wizard_M, s = M.floor(t / 90);
return 0.5 + 0.28 * M.sin(t * 0.0071 + k * 2.1) + 0.22 * (wizard_hash(s, k, 515) - 0.5) * 2;
};
const wizard_flames = function (G, d, t, lvs) {
const M = wizard_M, C = wizard_C, W = G.W, [cx0] = G.candle;
const cs = [[cx0 - 4, 9], [cx0, 13], [cx0 + 4, 6]];
cs.forEach(([x, h], k) => {
const lv = lvs[k]; if (lv <= 0) return;
const top = 97 - h, f = t === 0 ? 0.5 : wizard_flicker(t, k), tall = lv < 0.5 ? 2 : f > 0.78 ? 5 : f < 0.25 ? 3 : 4;
const lean = t === 0 ? 0 : (wizard_hash(M.floor(t / 140), k, 77) < 0.25 ? (k & 1 ? 1 : -1) : 0);
const put = (x, y, c) => { if (x >= 0 && x < W && y >= 0) d[y * W + x] = c; };
put(x, top - 2, C.flame[1]);
if (tall >= 3) put(x, top - 3, lv < 1 ? C.flame[1] : C.flame[0]);
if (tall >= 4) { put(x + lean, top - 4, C.flame[2]); put(x - 1, top - 3, C.flame[3]); put(x + 1, top - 3, C.flame[4]); }
if (tall >= 4) put(x + lean, top - 5, C.flame[3]);
if (tall >= 5) put(x + lean, top - 6, C.flame[4]);
if (tall === 2) put(x, top - 3, C.flame[3]);
});
};
const wizard_lanternFl = function (G, d, t, on) {
if (!on || t === 0) return;
const C = wizard_C, W = G.W, [lx, ly] = G.lamp, f = wizard_flicker(t, 7);
for (let j = -3; j <= 3; j++) for (const X of [-2, -1, 1, 2]) {
const x = lx + X, y = ly + j; if (x < 0 || x >= W) continue;
const core = wizard_M.abs(X) === 1 && j >= -1 && j <= 1;
d[y * W + x] = core ? (f > 0.7 ? C.flame[0] : f < 0.3 ? C.flame[2] : C.flame[1]) : j > 1 ? (f < 0.3 ? '#c87830' : '#e08a3a') : (f > 0.7 ? '#f8c068' : f < 0.3 ? '#e0a04a' : '#f2b25a');
}
};
const wizard_motesT = function (G, d, t, S, Sp, dens = 1) {
const M = wizard_M, W = G.W, n = M.round(W * 0.1 * dens);
for (let k = 0; k < n * 3; k++) {
const sp = 0.6 + wizard_hash(k, 6, 306) * 1.4, ph = wizard_hash(k, 7, 307) * 6.28;
const x = M.floor(wizard_hash(k, 1, 301) * W + (t ? M.sin(t * 0.0006 * sp + ph) * 3 - M.sin(ph) * 3 : 0));
let y = M.floor(wizard_hash(k, 2, 302) * 92 - t * 0.004 * sp); y = ((y % 92) + 92) % 92;
const dO = M.hypot(x - G.ox, y - G.oy), near = M.exp(-dO / 45) * S.orb, sky = M.exp(-M.pow((x - G.ax0 - 4) / 40, 2)) * 0.5 * S.open;
if (wizard_hash(k, 3, 303) > (near + sky) * 1.4 || dO < 10) continue;
if (wizard_calm(W, x, y) > 0 || x < 1 || x >= W - 1 || (Sp && wizard_inSprite(Sp, W, x, y))) continue;
const i = y * W + x, c0 = d[i]; if (!c0) continue;
const col = near > sky ? (wizard_hash(k, 4, 304) < 0.3 ? '#fff0c8' : '#d0fff4') : '#d8e4ff';
const b = t ? wizard_cl(wizard_hash(k, 5, 305) + 0.25 * M.sin(t * 0.004 + ph)) : wizard_hash(k, 5, 305);
d[i] = wizard_mix(c0, col, 0.4 + 0.45 * b);
if (b > 0.86) for (const j of [i - 1, i + 1, i - W, i + W]) { const c1 = d[j]; if (c1) d[j] = wizard_mix(c1, col, 0.3); }
}
};
const wizard_TW = new Map();
const wizard_twinkle = function (G, d, t, sky) {
if (!t) return;
const M = wizard_M, W = G.W; let L = wizard_TW.get(W);
if (!L) {
L = [];
for (let y = 1; y < 64; y++) for (let x = 1; x < W - 1; x++) {
const i = y * W + x; if (!sky[i] || wizard_calm(W, x, y) >= 0.3) continue;
const h = wizard_hash(x, y, 77);
if (h > 0.9955 && sky[i - 1] && sky[i + 1] && sky[i - W] && sky[i + W]) L.push(i, 2);
else if (wizard_hash(x, y, 21) < 0.004) L.push(i, 1);
}
wizard_TW.set(W, L);
}
const C = wizard_C;
for (let k = 0; k < L.length; k += 2) {
const i = L[k], h = wizard_hash(k, M.floor((t + k * 37) / 260), 99);
if (L[k + 1] === 2) { if (h < 0.22) { d[i] = C.star[2]; for (const j of [i - 1, i + 1, i - W, i + W]) d[j] = wizard_mix(d[j], C.star[0], 0.5); } else if (h > 0.9) for (const j of [i - 1, i + 1, i - W, i + W]) d[j] = C.star[2]; }
else if (h > 0.8) d[i] = h > 0.95 ? C.star[2] : C.star[1];
}
};
const wizard_veinsD = function (d, Sp, orb, lv, reach, pulse) {
const M = wizard_M, V = Sp.veins;
for (let k = 0; k < V.length; k += 3) {
const i = V[k], kk = V[k + 1], dist = V[k + 2];
if (dist > reach) continue;
const front = reach < 1e6 ? M.exp(-M.pow((reach - dist) / 4, 2)) : 0;
const pu = pulse > -50 ? M.exp(-M.pow((dist - pulse) / 5, 2)) : 0;
const a = kk * (M.exp(-M.max(0, dist) / 26) * 0.85 + 0.12) * M.min(1, orb + 0.3) * lv + front * 0.6 + pu * 0.75;
if (a < 0.08) continue;
d[i] = wizard_mix(d[i], a > 0.6 ? '#d8fff6' : '#6fe0d0', wizard_cl(a, 0, 0.95));
}
};
const wizard_roomFrame = function (W, H, t, F) {
const M = wizard_M, BG = wizard_bg(W, H, F.L), G = Object.assign({}, BG.G), S = BG.S;
const Sp = F.Sp || wizard_sprite(W, H, F.P), out = Layer(W, H), d = out.d, bd = BG.d;
for (let i = 0; i < d.length; i++) d[i] = bd[i];
G.touch = F.touch;
wizard_rete(G, S, BG.A, d, F.rete || 0, F.flare || 0);
if (F.under) F.under(G, d, Sp);
if (F.off) wizard_putOff(d, W, H, Sp, F.off[0], F.off[1], F.shear || 0); else wizard_putSprite(d, W, Sp, F.breath);
if (F.blink) for (let k = 0; k < Sp.eyes.length; k += 2) d[Sp.eyes[k]] = Sp.eyes[k + 1];
if (F.sparkle) F.sparkle(G, d, Sp);
const O = Object.assign({}, S, F.orb || {}), Go = Object.assign({}, G, { ox: Sp.ox, oy: Sp.oy });
if (O.orb > 0) wizard_glow(out, Sp.ox + 0.5, Sp.oy + 0.5, 11 * O.orbR, '#a6f2e6', 0.28 * M.min(1.4, O.orb));
if (O.orb > 0) wizard_orb(Go, out, O);
for (let k = 0; k < Sp.f60.length; k += 2) d[Sp.f60[k]] = Sp.f60[k + 1];
const V = F.vein || { lv: 1, reach: Infinity, pulse: -99 };
wizard_veinsD(d, Sp, O.orb, V.lv, V.reach, V.pulse);
for (let k = 0; k < Sp.f58.length; k += 2) d[Sp.f58[k]] = Sp.f58[k + 1];
wizard_smoke(Go, out, Object.assign({}, O, { sph: F.sph || 0, smoke: F.smoke == null ? S.smoke : F.smoke }));
if (F.mid) F.mid(G, d, Sp);
const T = wizard_counterL(W, H, F.L), td = T.d, i0 = T.i0;
for (let i = 0; i < td.length; i++) { const c = td[i]; if (c) d[i0 + i] = c; }
wizard_flames(G, d, t, F.cand || [1, 1, 1]);
wizard_lanternFl(G, d, t, F.lamp == null ? 1 : F.lamp);
wizard_motesT(G, d, t, S, Sp, F.motes == null ? 1 : F.motes);
wizard_twinkle(G, d, t, G.sky);
if (F.extra) F.extra(G, d, Sp);
if (!F.noQuiet) wizard_quiet(G, out);
return out;
};
const wizard_creep = (t) => wizard_M.round(t * 0.000012 / 0.012) * 0.012;
const wizard_CANDLV = [0.88, 1, 1.12];
const wizard_candleLv = (t) => { if (!t) return 1; const f = (wizard_flicker(t, 0) + wizard_flicker(t, 1) + wizard_flicker(t, 2)) / 3; return f > 0.62 ? 2 : f < 0.36 ? 0 : 1; };
const wizard_idle = function (t) {
const M = wizard_M;
const br = (t % 4600) / 4600, breath = br > 0.38 && br < 0.82 ? 1 : 0;
const bk = t % 5300, bk2 = t % 16900, blink = (bk > 5150 && bk < 5280) || (bk2 > 16420 && bk2 < 16520) ? 1 : 0;
const dt = t % 9700, draft = dt < 6200 ? 0 : [1, 2, 2, 1, 2, 1, 1, 0][M.min(7, M.floor((dt - 6200) / 260))] || 0;
const pt = t % 3900, pulse = pt > 2100 && pt < 3500 ? (pt - 2100) / 1000 * 48 - 6 : -99;
const ob = M.sin(t / 3100 * M.PI * 2);
return {
L: {}, P: { draft, candle: wizard_CANDLV[wizard_candleLv(t)] }, rete: wizard_creep(t), breath, blink,
orb: { orbR: t ? M.round((1 + 0.06 * ob) * 20) / 20 : 1, orb: t ? 1 + 0.12 * ob : 1 }, vein: { lv: t ? 1 + 0.15 * ob : 1, reach: Infinity, pulse },
sph: t / 1700,
};
};
const wizard_BEARDE = [
'.^klki',
'.^klji',
'.^klji',
'.^kkji',
'.^kki.',
'.^kki.',
'.^kjj.',
'.^kjj.',
'.^kjj.',
'.^kjh.',
'.^jjh.',
'.^jjg.',
'.^jj..',
'.^jj..',
'.^jj..',
'.^ji..',
'.^jg..',
'.^jf..',
'.^j...',
'.^j...',
'.^j...',
'..i...',
'..h...',
'..f...',
'......',
];
const wizard_BEARDP = [
'.^lmlmllljhhif.',
'.^mllmklljhihf.',
'.^mllmklkihihf.',
'.^mkmllljihigf.',
'.^llmllljhhigg.',
'.^klmklkjhiifg.',
'.^kllklkjhihf..',
'.^kmklljkhigg..',
'.^jmklkjkhige..',
'.^ilklkjjhige..',
'.^ikkljkhihge..',
'.^iklljkfigg...',
'.^iklkjkfigg...',
'.^jklkjjfhge...',
'.^jkljkighge...',
'.^jkljkgggg....',
'.^jlkjkffgg....',
'.^hlkjjf.gg....',
'.^hljjj..ge....',
'.^hljki..h.....',
'.i.kjkg..h.....',
'.i.kjkf..h.....',
'...^jkf........',
'...^jj.........',
'....^j.........',
'....^j.........',
'....^i.........',
'.....h.........',
'...............',
];
const wizard_CHEEK = ['.ED', 'EFD', 'DEC', '.DC', '.DC'];
const wizard_FACEP = [
'....CCDDDDCCBb.',
'...CDEEEDDCCBbb',
'...DEFFEEDDCBbc',
'..kjjiFEEDDCBbc',
'..~hg=EFEDCBbcd',
'..!I*%FEDDCBbcd',
'.!JKHGFEDCCBbcd',
'!KLJGFFEDCCBbcd',
'LMKIFFEDDCBBbcd',
'!KJGEDEDDCBBbcd',
'.~ED^jkjihgfcbc',
'..^klkjjihgfecb',
];
const wizard_FISTB = ['.GHHG.', '!IJIHF', '!JKJIG', '~HIHGE', '.FGFED', '..EED.'];
const wizard_staffR = function (G, B, ox, oy, ang, len = 96) {
const M = wizard_M, ramp = wizard_R.staff, Z = 2.6, so = M.min(1, G.S.orb), V = G.veins = [];
const ca = M.cos(ang), sa = M.sin(ang); // along it (sa, ca); across it, to its right (ca, -sa)
const bc = (a) => 1 + (a - 9) * 0.03 + 0.6 * M.sin((a + oy) * 0.23 + 1), hwOf = (a) => 1.55 + M.max(0, 14 - a) * 0.12;
const ex = ox + sa * len, ey = oy + ca * len;
const xa = M.max(0, M.floor(M.min(ox, ex) - 5)), xb = M.min(G.W - 1, M.ceil(M.max(ox, ex) + 5)), ya = M.max(0, M.floor(M.min(oy, ey) - 5)), yb = M.min(G.H - 1, M.ceil(M.max(oy, ey) + 5));
for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) {
const rx = x + 0.5 - ox, ry = y + 0.5 - oy, a = rx * sa + ry * ca; if (a < 8 || a > len) continue;
const b = rx * ca - ry * sa, knot = M.exp(-M.pow((a - 40) / 1.6, 2)) + M.exp(-M.pow((a - 61) / 1.4, 2)), hw = hwOf(a), hl = hw + knot * 1.1, dd = b - bc(a);
if (dd < -hl || dd > hw) continue;
const s = dd / hw, near = 1 / (1 + M.pow(a / 40, 2));
let v = 0.2 + (0.45 * near * M.max(0, -s * 0.8 + 0.3) + 0.12 * M.max(0, -s)) * (0.35 + 0.65 * so);
const neck = a < 16, gp = neck ? (a * 0.9 + s * 2.4) / 2.4 : (a * 0.55 + s * 1.6) / 2.6;
if (gp - M.floor(gp) < (neck ? 0.29 : 0.21)) v *= 0.7;
if (knot > 0.4 && dd < -hw + 0.6) v = (0.5 * near + 0.25) * (0.5 + 0.5 * so);
if (knot > 0.6 && M.abs(dd + hw - 0.3) < 0.8) v *= 0.55;
wizard_gf(B, x, y, 42, wizard_q(ramp, wizard_cl(v), x, y, 0.3), Z);
}
for (let k = 0; k < 3; k++) { // the veins: three threads spiralling down the grain
let ph = k * 2.1 + 0.6, px = null, py = null;
for (let a = 8; a < 78; a++) {
const A = a + 0.5, hw = hwOf(A); ph += A < 16 ? 0.62 : 0.4;
const turn = M.floor((ph + 1.6) / (2 * M.PI)), on = M.cos(ph) > -0.15 && wizard_hash(k, turn, 5) > 0.28;
const b = bc(A) + hw * 0.9 * M.sin(ph), x = M.floor(ox + sa * A + ca * b), y = M.floor(oy + ca * A - sa * b);
if (on) { V.push([x, y, A < 16 ? 1 : 0.9, A - 8]); if (px !== null && (M.abs(x - px) > 1 || M.abs(y - py) > 1)) V.push([(x + px) >> 1, (y + py) >> 1, 0.8, A - 8]); px = x; py = y; } else px = null;
}
}
for (const [ff, w0, pts0] of wizard_ROOTS) { // the roots, turned with it
const pts = pts0.map(([dx, dy]) => [dx * ca + dy * sa, -dx * sa + dy * ca]), n = pts.length - 1, seen = new Set();
for (let k = 0; k < n; k++) for (let s = 0; s <= 1; s += 0.1) {
const [ax0, ay0] = pts[k], [ax1, ay1] = pts[k + 1], px = ox + ax0 + (ax1 - ax0) * s, py = oy + ay0 + (ay1 - ay0) * s;
const tt = (k + s) / n, front = tt >= ff, w = w0 * (1 - tt) + 0.5, tx = ax1 - ax0, ty = ay1 - ay0, tl = M.hypot(tx, ty);
for (let y = M.floor(py - w - 1); y <= py + w + 1; y++) for (let x = M.floor(px - w - 1); x <= px + w + 1; x++) {
const dx = x + 0.5 - px, dy = y + 0.5 - py, dd = M.hypot(dx, dy); if (dd > w) continue;
const key = y * B.W + x; if (seen.has(key)) continue; seen.add(key);
const across = (dx * ty - dy * tx) / tl / w;
const toO = M.hypot(x + 0.5 - ox, y + 0.5 - oy), inner = (-(x + 0.5 - ox) * dx - (y + 0.5 - oy) * dy) / (toO * (dd || 1) + 0.01);
let c;
if (front) c = wizard_q(ramp, 0.22 + 0.14 * wizard_cl(-inner) * so + 0.06 * across, x, y, 0.2);
else {
const fall = M.exp(-M.max(0, toO - 6) / 6), lit = wizard_cl(0.22 + 0.7 * M.max(0, inner) * fall * so);
c = wizard_q(ramp, lit, x, y, 0.3);
if (inner > 0.35) c = wizard_mix(c, '#7ee2d4', wizard_cl(0.5 * inner * fall * so, 0, 0.42));
}
wizard_gf(B, x, y, front ? 60 : 42, c, Z - (front ? 0.2 : -0.1));
if (dd < 0.5 && !front && w0 > 0.6) V.push([x, y, 0.7, -2 + tt * -6]);
}
}
}
};
const wizard_MANTLEB = [[-16, 46], [-9, 43.8], [0, 43.2], [8, 44], [15, 46.2], [19.5, 51], [21.5, 60], [22.5, 72], [24, 85], [26, 98], [-20, 98], [-19, 86], [-18.2, 72], [-17.6, 60], [-17.4, 51]];
const wizard_STARSB = [[-12, 58, 1], [-4, 66, 0], [5, 60, 2], [12, 70, 1], [-9, 78, 0], [2, 84, 1], [15, 88, 0], [-14, 90, 2], [8, 52, 0], [19, 79, 0], [-2, 93, 0], [-16, 70, 0]];
const wizard_FACEB = [
'..^ged.',
'.^hgfd.',
'..~HFd.',
'...EDd.',
'..~GEd.',
'.~IHEd.',
'!KIGDd.',
'.~GDCd.',
'.^hgdd.',
];
const wizard_CROWNB = [[0, 24, 10.5], [0.4, 19.5, 9.3], [1, 15, 7.4], [1.6, 11, 5.6], [3, 7.6, 4], [5.8, 5.8, 3.1], [9.2, 6.6, 2.6], [11.8, 9.2, 2.1], [13.3, 12.4, 1.6], [13.8, 15.2, 1.1]];
const wizard_hatBack = function (G, B, cx, hy, flat = 0) {
const M = wizard_M, MT = wizard_MAT, Z = 1.8, SP = flat ? wizard_CROWNB.map(([x, y, r], i) => [x - flat * 1.2 * M.max(0, i - 3), y + flat * 1.6 * M.max(0, i - 3), r]) : wizard_CROWNB, S = [];
for (let i = 0; i + 1 < SP.length; i++) for (let k = 0; k < 6; k++) { const t = k / 6, a = SP[i], b = SP[i + 1]; S.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, i + t]); }
S.push([...SP[SP.length - 1], SP.length - 1]);
const brim = (X) => { const u = X / 28; if (M.abs(u) >= 1) return null; const q = M.sqrt(1 - u * u), dr = (4.6 * u * u * u * u + 0.7 * M.sin(X * 0.33 + 0.6)) * (1 - 0.7 * flat) - flat * 1.2 * u * u;
return [24.6 - 2.2 * q + dr, 28.4 + 2.1 * q + dr]; };
for (let y = M.max(0, hy); y < hy + 36; y++) for (let x = cx - 30; x < cx + 30; x++) {
const X = x + 0.5 - cx, Y = y + 0.5 - hy;
let best = 1e9, bp = null; for (const p of S) { const d = M.hypot(X - p[0], Y - p[1]) - p[2]; if (d < best) { best = d; bp = p; } }
if (best <= 0 && Y < 25.5) { // the crown
const dx = (X - bp[0]) / bp[2], dy = (Y - bp[1]) / bp[2];
let mat = MT.hat, alb = 0.92 + 0.16 * wizard_hash(x >> 1, y >> 1, 47), nx = dx * 0.85, ny = dy * 0.5 - 0.25, nz = 0.6;
if (Y > 20.6) { mat = MT.leather; alb = Y < 21.8 ? 1.2 : 0.85; } // the band
else if (bp[3] >= 4.6) { alb *= bp[3] < 5.4 ? 0.55 : 0.85; ny += 0.3; } // the slumped tip, its fold in shade
else { const dent = X - (1.5 + (Y - 12) * 0.35); if (Y > 9 && Y < 19 && M.abs(dent) < 0.6) alb = 0.62; else if (Y > 9 && Y < 19 && dent > 0.6 && dent < 1.8) alb *= 1.18; }
wizard_gp(B, x, y, 52, mat, nx, ny, nz, alb, Z);
}
const br = brim(X); if (!br || Y < br[0] || Y >= br[1] + 1) continue;
if ((M.abs(X + 17) < 0.6 || M.abs(X - 9) < 0.6) && Y > br[1] - 0.5) continue; // nicks out of the edge
if (Y >= br[1] - 0.6) wizard_gp(B, x, y, 56, MT.hat, X / 40, 0.55, 0.8, 1.12, Z - 0.2); // the rolled near edge
else { const v = (Y - br[0]) / M.max(1, br[1] - br[0]); wizard_gp(B, x, y, 54, MT.hat, X / 50, 0.9, 0.3, 0.5 + 0.25 * v + 0.06 * (wizard_hash(x >> 1, y, 48) - 0.5), Z - 0.1); }
}
};
const wizard_hairBack = function (G, B, A, hy) {
const M = wizard_M, V = G.V.hair;
for (const [X0, len, w, tone] of [[-3, 14, 2.3, 0.44], [1.6, 22, 3.0, 0.58], [6.6, 25, 3.1, 0.62], [11.2, 19, 2.6, 0.52], [14.8, 11, 1.8, 0.42]]) {
for (let Y = 28; Y < 28 + len; Y++) {
const k = (Y - 28) / len, c = X0 + 0.1 * (Y - 28) + 0.7 * M.sin(Y * 0.28 + X0), hw = w * (1 - M.pow(k, 1.6)) + 0.4;
for (let x = M.floor(A + c - hw); x <= A + c + hw; x++) {
const s = (x + 0.5 - A - c) / hw; if (M.abs(s) > 1) continue;
let v = tone - 0.14 * s - 0.22 * k + (((x * 3 + (Y >> 2)) % 5) === 0 ? -0.1 : 0.03);
if (M.abs(s) > 0.72) v -= 0.18; if (Y < 31) v -= 0.22; // its edges; the brim's shadow
wizard_gf(B, x, Y + hy, 31, wizard_q(V, wizard_cl(v), x, Y, 0.3), 1.95);
}
}
}
};
const wizard_figureBack = function (G, S, P) {
const M = wizard_M, MT = wizard_MAT, B = wizard_buf(G.W, G.H), A = G.ax, Z = G.Zf, hem = P.hem || 0;
const [sox, soy, sang] = P.staff;
G.back = true;
if (!P.ride) wizard_staffR(G, B, sox, soy, sang); // in front of him where it crosses him: hidden there (riding, there is none yet)
const SR = [[11, 49], [18, 50.5], [22.5, 56], [24.5, 66], [25.5, 78], [25, 87], [21.5, 90], [17, 89], [15, 80], [13.5, 68], [12, 58]];
wizard_fillB(G, SR, (x, y, X, Y) => {
const hm = !wizard_pip(SR, X, Y + 1.3) && Y > 84, [tl, cr] = wizard_fold(Y * 0.6 + X * 0.3, [20, 26, 31, 37, 44, 52, 60], 0.6);
wizard_gp(B, x, y, 4, hm ? MT.gold : MT.robe, 0.55 + 0.3 * tl, 0.05, 0.75, hm ? 0.95 : 0.85 - 0.3 * cr, Z + 0.2);
});
const RB = [[-20, 52], [-14, 50], [-13, 98], [-22.5, 98], [-21, 80], [-20.5, 64]];
wizard_fillB(G, RB, (x, y, X, Y) => {
const [tl, cr] = wizard_fold(X + (Y - 60) * 0.06, [-26, -20.5, -17, -13], 0.6);
wizard_gp(B, x, y, 6, MT.robe, -0.8 + 0.3 * tl, 0.05, 0.6, 0.95 - 0.3 * cr, Z + 0.1);
});
if (P.turn) { // turning to us: the front of his robe comes round at the near side, its gold bands and slate panel, the sash and its buckle
const RF = [[-24, 50], [-9, 47], [-7, 98], [-25.5, 98], [-24.5, 80], [-24, 64]];
wizard_fillB(G, RF, (x, y, X, Y) => {
const ex = X - (-20 + (Y > 72 ? (Y - 72) * -0.08 : 0)), sash = Y > 66 && Y < 70.5, side = X < -21.5 + (Y > 72 ? (Y - 72) * -0.08 : 0) ? 1 : 0;
if (sash) { const bk = ex > -0.5 && ex < 6 && Y > 66.6 && Y < 70; wizard_gp(B, x, y, 6, bk ? MT.gold : MT.sash, -0.5 + 0.15 * ex, Y < 67 ? -0.5 : 0.1, 0.75, bk ? (ex > 1 && ex < 4.5 && Y > 67.5 && Y < 69.2 ? 0.7 : 1.3) : 0.95, Z + 0.05); return; }
if (ex >= 0 && ex < 1.3) wizard_gp(B, x, y, 6, MT.gold, -0.6, 0, 0.7, 1.15, Z + 0.05);
else if (ex >= 1.3 && ex < 5.2) wizard_gp(B, x, y, 6, MT.inner, -0.4, 0, 0.8, 1.0, Z + 0.05);
else if (ex >= 5.2 && ex < 6.4) wizard_gp(B, x, y, 6, MT.gold, -0.3, 0, 0.85, 1.05, Z + 0.05);
else { const [tl, cr] = wizard_fold(X * 0.8 + (Y - 60) * 0.05, [-22, -16, -12.5, -9], 0.6); wizard_gp(B, x, y, 6, MT.robe, side ? -0.9 : -0.35 + 0.3 * tl, 0.05, side ? 0.4 : 0.8, 0.95 - 0.3 * cr, Z + 0.05); }
});
}
const ca = M.cos(sang), sa = M.sin(sang), F = [sox + sa * 21.5, soy + ca * 21.5], Sh = [A - 14, 49.5];
const l1 = 15, l2 = 16.5, ddx = F[0] - Sh[0], ddy = F[1] - Sh[1], dl = M.max(1, M.hypot(ddx, ddy)), dc = M.min(dl, l1 + l2 - 0.5);
const a0 = M.atan2(ddy, ddx), al = M.acos(wizard_cl((l1 * l1 + dc * dc - l2 * l2) / (2 * l1 * dc), -1, 1));
const e1 = [Sh[0] + l1 * M.cos(a0 + al), Sh[1] + l1 * M.sin(a0 + al)], e2 = [Sh[0] + l1 * M.cos(a0 - al), Sh[1] + l1 * M.sin(a0 - al)];
const E = e1[1] > e2[1] ? e1 : e2, low = M.max(Sh[1], E[1]);
const DR = [[Sh[0] + 3, Sh[1] + 2], [E[0] + 1, E[1] + 1.5], [E[0] - 1.5, E[1] + 7], [E[0] + 1.5, low + 14], [(Sh[0] + E[0]) / 2 + 1, low + 15.5], [Sh[0] + 2, Sh[1] + 12]];
const tube = (x, y, a, b, r0, r1) => { const [t, q] = wizard_seg(x, y, a, b); if (t < -0.15 || t > 1.08) return null; const r = r0 + (r1 - r0) * wizard_cl(t); return M.abs(q) <= r ? [t, q / r] : null; };
wizard_fill(DR.map(([X, Y]) => [X, Y]), (x, y) => {
const X = x + 0.5, Y = y + 0.5, u = wizard_cl((X - E[0] + 2) / (Sh[0] - E[0] + 4)), hm = !wizard_pip(DR, X, Y + 1.4) && Y > low + 6;
const [tl, cr] = wizard_fold(u * 9 + (Y - low) * 0.12, [-1, 2.4, 5, 7.4, 10], 0.8);
wizard_gp(B, x, y, 7, hm ? MT.gold : MT.robe, -0.5 + 0.6 * tl, 0.15, 0.7, hm ? 0.95 : 0.8 - 0.4 * cr, Z - 0.1);
});
const bx0 = M.floor(M.min(Sh[0], E[0], F[0]) - 6), bx1 = M.ceil(M.max(Sh[0], E[0], F[0]) + 6), by0 = M.floor(M.min(Sh[1], E[1], F[1]) - 6), by1 = M.ceil(M.max(Sh[1], E[1], F[1]) + 6);
for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
const X = x + 0.5, Y = y + 0.5;
const up = tube(X, Y, Sh, E, 4.6, 4.0), fo = tube(X, Y, E, F, 2.9, 2.3);
if (up) { const [t, s] = up, [tl, cr] = wizard_fold(t * 8 + s * 1.5, [-1, 2.2, 4.4, 6.6, 9], 0.6); wizard_gp(B, x, y, 8, MT.robe, s * 0.7 + 0.2 * tl, -0.55 + 0.4 * M.abs(s), 0.6, 0.95 - 0.3 * cr, Z - 0.15); }
else if (fo) { const [t, s] = fo; wizard_gp(B, x, y, 9, t > 0.8 ? MT.gold : MT.inner, s * 0.8, -0.4, 0.6, t > 0.8 ? (t > 0.9 ? 1.25 : 0.9) : 0.9, Z - 0.2); }
}
const turn = P.turn || 0, rp = P.ph || 0, MB = wizard_MANTLEB.map(([X, Y]) => Y > 80 ? [X + (X > 0 ? 1 : -1) * hem * (Y - 80) / 18 * 1.8, Y - hem * 0.7 * (Y - 80) / 18] : [X, Y]).map(([X, Y]) => turn ? [X * 0.84 + 5 + (Y - 46) * 0.06, Y] : [X, Y])
.map(([X, Y]) => P.ride && Y > 66 ? [X * 1.1 + (X > 0 ? 1 : -1) * (Y - 66) * 0.22, 66 + (Y - 66) * 0.6 + 1.6 * M.sin(X * 0.32 + rp * 2.1)] : [X, Y]); // riding: streaming back and out, rippling
wizard_fillB(G, MB, (x, y, X, Y) => {
const u = wizard_cl((X + 18) / 42), eL = !wizard_pip(MB, X - 1.1, Y), eR = !wizard_pip(MB, X + 1.1, Y), eB = !wizard_pip(MB, X, Y + 1.2);
let th = -1.0 + u * 1.9, alb = 1;
const ny = Y < 48 ? -0.75 : Y < 53 ? -0.35 : 0.02;
if (Y > 53) { const w = X + (Y - 53) * X * 0.011, [tl, cr] = wizard_fold(w, [-24, -14.5, -9, -3.5, 2, 7.5, 13, 19, 30], 0.7 + (Y - 53) * 0.01); th += 0.45 * tl * wizard_ss(53, 66, Y); alb -= 0.36 * cr * wizard_ss(53, 64, Y); }
{ const fd = X - (7 - (Y - 47) * 0.22 + (turn ? 3 : 0)); if (Y > 48) { if (M.abs(fd) < 0.7) alb -= 0.42; else if (fd > 0.7 && fd < 2.6) th += 0.5; else if (fd < -0.7 && fd > -2.4) alb -= 0.12; } } // one long fold from his far shoulder to the hem
if (((eL || eR) && Y > 47) || eB) wizard_gp(B, x, y, 10, MT.gold, M.sin(th), ny, M.cos(th), 0.9, Z);
else wizard_gp(B, x, y, 10, MT.mantle, M.sin(th), ny, M.cos(th), alb * 1.05, Z);
});
const CB = [[-7.5, 46], [-8, 41], [-6.5, 37.5], [-2, 35.8], [3, 36], [6, 38], [7, 42], [6.8, 46]];
wizard_fillB(G, CB, (x, y, X, Y) => {
const top = !wizard_pip(CB, X, Y - 1.1);
wizard_gp(B, x, y, 12, top ? MT.gold : MT.robe, X / 9, top ? -0.7 : -0.2, 0.7, top ? 1.05 : 0.85, Z - 0.1);
});
for (const [X, Y, k] of wizard_STARSB) wizard_stitch(G, B, X, Y, k, [10]);
const head = P.head || 0, hx = G.hx || 0, hy = G.hy || 0;
if (head === 0) { // turned away: the side of his head, the edge of his profile past the cheek, his beard's edge, the hair down his back
for (let Y = 27; Y < 39; Y++) for (let X = -10; X < -2; X++) wizard_gf(B, A + X + hx, Y + hy, 30, wizard_code(G, (X + Y) % 3 ? 'c' : 'd'), 1.98);
wizard_putMap(G, B, wizard_FACEB, A - 16 + hx, 28 + hy, 33, 2.0);
wizard_putMap(G, B, wizard_BEARDE.slice(4), A - 15 + hx, 37 + hy, 34, 2.0);
wizard_hairBack(G, B, A + hx, hy);
wizard_hatBack(G, B, A + 2 + hx, hy - 3, P.flat || 0);
for (const [X, Y, k] of [[-4, 12, 1], [5, 7, 0], [-2, 6, 2], [-15, 24, 0], [12, 25, 1], [20, 27, 0]]) wizard_stitch(Object.assign({}, G, { ax: A + 2 + hx }), B, X, Y + hy, k, [52, 54]);
} else {
if (head === 1) {
wizard_hairBack(G, B, A + 4 + hx, hy - 3);
wizard_putMap(G, B, wizard_FACEP, A - 16 + hx, 22 + hy, 36, 1.85);
wizard_putMap(G, B, wizard_BEARDP, A - 17 + hx, 34 + hy, 48, 1.8);
} else {
wizard_putMap(G, B, wizard_HAIR.map(r => r.slice(0, 14)), A + hx, 22 + hy, 32, 1.88);
wizard_putMap(G, B, wizard_FACE, A - 18 + hx, 22 + hy, 36, 1.85);
wizard_putMap(G, B, wizard_BEARD.slice(0, 23).map(r => r.slice(0, 15)), A - 18 + hx, 34 + hy, 48, 1.8);
}
const Gh = Object.assign({}, G, { ax: A + 11 });
wizard_hatC(Gh, B);
for (const [X, Y, k] of wizard_STARS.slice(0, 8)) wizard_stitch(Gh, B, X + hx, Y + hy, k, [52, 54]);
}
if (!P.ride) wizard_putMap(G, B, wizard_FISTB, M.round(F[0] - 3), M.round(F[1] - 3), 58, 2.4);
if (P.ride) for (let y = 74; y < G.H; y++) for (let x = 0; x < G.W; x++) { const i = y * G.W + x; if (B.part[i] !== 10) B.part[i] = 0; } // below his seat only the mantle, streaming over the broom
wizard_shiftB(B, G.fy + (G.bob || 0));
return B;
};
const wizard_buildBack = function (W, H, P) {
const G0 = wizard_G0(W, H), S = Object.assign({}, wizard_LIT0, { orb: P.orb == null ? 1 : P.orb, candle: P.candle == null ? 1 : P.candle, eyes: P.eyes == null ? 1 : P.eyes });
const A = G0.ax0 + (P.dx || 0);
const G = Object.assign({}, G0, { S, ax: A, hx: P.hx || 0, hy: P.hy || 0, draft: 0, bob: P.bob || 0, oz: -8, eyeRec: [] });
G.ox = P.staff[0]; G.oyF = P.staff[1]; G.oy = P.staff[1] + G.fy + G.bob;
const B = wizard_figureBack(G, S, P); G.B = B;
const fig = wizard_shadeFig(G, B);
fig.outlineSel(0.7, wizard_C.ink);
const Sp = wizard_cut(G, B, fig, 58 + G.fy + G.bob); Sp.sa = P.staff[2];
return Sp;
};
const wizard_parts = function (d, W, H, list, u, Sp) {
const M = wizard_M;
for (let j = 0; j < list.length; j += 9) {
const s = list[j + 5], life = list[j + 6], dt = (u - s) / 1000;
if (dt < 0 || dt * 1000 > life) continue;
const x = M.round(list[j] + list[j + 2] * dt), y = M.round(list[j + 1] + list[j + 3] * dt + 0.5 * list[j + 4] * dt * dt);
if (x < 0 || y < 0 || x >= W || y >= H || (Sp && list[j + 8] != null && wizard_inSprite(Sp, W, x, y))) continue;
const i = y * W + x, c = list[j + 7], a = list[j + 8], cur = d[i]; if (!cur) continue;
d[i] = a == null ? c : wizard_mix(cur, c, M.round(a * (0.4 + 0.6 * (1 - dt * 1000 / life)) * 16) / 16);
}
};
const wizard_AT = new Map();
const wizard_at = function (W, H) {
const key = W * 1000 + H; let T = wizard_AT.get(key); if (T) return T;
const M = wizard_M, G0 = wizard_G0(W, H), [Ax, Ay0, Ar] = G0.astro, Ay = Ay0 - G0.fy, A = G0.ax0 - 12, oyF = G0.oyF;
const ring = 0.76 * Ar, F = [A - 34, oyF + 30];
const touch = (k) => { const a = M.PI + 0.52 * k, ox = Ax + M.cos(a) * ring, oy = Ay + M.sin(a) * ring; return [M.round(ox), M.round(oy), M.round(M.atan2(F[0] - ox, F[1] - oy) * 100) / 100]; };
T = { A, dx: -12, Ax, Ay, Ar, planted: [A - 46, oyF, 0.03], raise1: [A - 45, oyF - (W < 300 ? 3 : 6), -0.05], raise2: [A - 38, oyF - (W < 300 ? 6 : 12), -0.16], lower: [A - 43, oyF - 4, 0.2], touch };
wizard_AT.set(key, T);
return T;
};
const wizard_K3 = [
[5950, { st: 'planted', hem: 4, bob: -9 }], [5995, { st: 'planted', hem: 3, bob: -3 }], [6040, { st: 'planted', hem: 2, bob: 2 }],
[6120, { st: 'planted', hem: 1, bob: 1 }], [6210, { st: 'planted' }],
[6470, { st: 'raise1' }], [6590, { st: 'raise2' }],
[6760, { st: 'touch', k: 0 }], [6880, { st: 'touch', k: 0.16 }], [6980, { st: 'touch', k: 0.34 }], [7080, { st: 'touch', k: 0.54 }],
[7180, { st: 'touch', k: 0.74 }], [7270, { st: 'touch', k: 0.92 }], [7340, { st: 'touch', k: 1.05 }], [7400, { st: 'touch', k: 1 }],
[7720, { st: 'lower' }], [7850, { st: 'planted' }],
[8120, { st: 'planted', head: 1 }], [8250, { st: 'planted', head: 2 }],
[8420, { st: 'planted', head: 2, turn: 1 }], [8520, { f: 1, dx: -13, sw: 3, smear: 1 }], [8590, { f: 1, dx: -12, sw: -1.8 }], [8670, { f: 1, dx: -12, sw: 0.8 }],
[8750, { f: 1, dx: -9, bob: -1, sw: -1.5, sdy: -2 }], [8860, { f: 1, dx: -6, sw: 1.2 }],
[8970, { f: 1, dx: -3, bob: -1, sw: -1.5, sdy: -2 }], [9080, { f: 1, dx: 0, sw: 1.2 }], [9220, { f: 1, bob: 1, sw: 0.6, sdy: 1 }],
[9400, null],
];
const wizard_TOUCH = 6760, wizard_CLICK = 7400;
const wizard_key3 = function (u) { let v = wizard_K3[0][1]; for (const [ms, k] of wizard_K3) if (u >= ms) v = k; return v; };
const wizard_cand3 = (u) => { const g = u >= 6040 && u < 6110 ? 0.5 : u >= 6110 && u < 6180 ? 0.75 : 1; return [g, g, g]; }; // lit in the dive; they bow in the gust of his landing
const wizard_PZ = new Map();
const wizard_puffs3 = function (W, H) {
const key = W * 1000 + H; let P = wizard_PZ.get(key); if (P) return P;
const M = wizard_M, rr = rnd(4242), AT = wizard_at(W, H), G0 = wizard_G0(W, H), fy = G0.fy;
const land = [], touch = [], dust = [], click = [];
for (let i = 0; i < 34; i++) { const sd = rr() < 0.5 ? -1 : 1, x = AT.A + sd * (6 + rr() * 16); land.push(x, 94 - rr() * 3, sd * (8 + rr() * 26), -(4 + rr() * 10), 18, 6040 + rr() * 70, 400 + rr() * 500, rr() < 0.5 ? '#8a8476' : '#6d685e', 0.55); }
const [tx, ty] = AT.touch(0);
for (let i = 0; i < 14; i++) { const a = rr() * M.PI * 2, v = 20 + rr() * 40; touch.push(tx, ty + fy, M.cos(a) * v, M.sin(a) * v, 40, wizard_TOUCH + rr() * 60, 160 + rr() * 220, rr() < 0.4 ? '#ffffff' : rr() < 0.5 ? '#c6f3ea' : '#62cabd', null); }
for (let i = 0; i < 44; i++) {
const a = M.PI * (0.55 + rr() * 0.95), r = AT.Ar * (0.55 + rr() * 0.32), x = AT.Ax + M.cos(a) * r, y = AT.Ay + fy + M.sin(a) * r;
dust.push(x, y, (rr() - 0.5) * 4, 3 + rr() * 6, 26, wizard_TOUCH + 80 + rr() * 640, 500 + rr() * 700, rr() < 0.5 ? '#9a8a64' : '#7a6e58', 0.6);
}
const [cx, cy] = AT.touch(1);
for (let i = 0; i < 56; i++) { const a = rr() * M.PI * 2, v = 40 + rr() * 90; click.push(cx, cy + fy, M.cos(a) * v, M.sin(a) * v, 70, wizard_CLICK + rr() * 50, 200 + rr() * 380, rr() < 0.35 ? '#ffffff' : rr() < 0.6 ? '#c6f3ea' : '#3cb2a6', null); }
for (let i = 0; i < 20; i++) { const a = M.PI * (0.55 + rr() * 0.95), r = AT.Ar * (0.5 + rr() * 0.38); dust.push(AT.Ax + M.cos(a) * r, AT.Ay + fy + M.sin(a) * r, (rr() - 0.5) * 8, 2 + rr() * 8, 34, wizard_CLICK + rr() * 90, 500 + rr() * 600, '#a89870', 0.65); }
P = { land, touch, dust, click };
wizard_PZ.set(key, P);
return P;
};
const wizard_ring = function (d, W, H, x0, y0, r, c, k) {
const M = wizard_M;
for (let a = 0; a < M.PI * 2; a += 0.6 / r) {
const x = M.round(x0 + M.cos(a) * r), y = M.round(y0 + M.sin(a) * r); if (x < 0 || y < 0 || x >= W || y >= H) continue;
const i = y * W + x; if (d[i]) d[i] = wizard_mix(d[i], c, k);
}
};
const wizard_smear = function (d, W, H, Sp, dir) {
let S = Sp.smear;
if (!S) { // kept with the drawing: for each pixel it drags over, the strongest colour and how much of it
const { x0, y0, w, h, m } = Sp, sd = Sp.d, best = new Map();
for (let y = 0; y < h; y++) {
const lag = 2 + ((y * 7) % 3) + (y > h * 0.55 ? 2 : 0);
for (let x = 0; x < w; x++) {
const mm = m[y * w + x]; if (mm !== 1 && mm !== 3) continue;
for (let k = 1; k <= lag; k++) {
const X = x0 + x - dir * k; if (X < 0 || X >= W || wizard_inSprite(Sp, W, X, y + y0)) continue;
const i = (y + y0) * W + X, a = 0.55 * (1 - k / (lag + 1)), o = best.get(i); if (!o || o[1] < a) best.set(i, [sd[y * w + x], a]);
}
}
}
S = Sp.smear = []; for (const [i, [c, a]] of best) S.push(i, c, wizard_M.round(a * 8) / 8);
}
for (let k = 0; k < S.length; k += 3) { const i = S[k]; if (d[i]) d[i] = wizard_mix(d[i], S[k + 1], S[k + 2]); }
};
const wizard_qL = function (G0, x, y, cl) {
const M = wizard_M, qx = M.round((x - G0.ox) / 16) * 16, qy = M.round((y - G0.oy) / 16) * 16, L = {};
if (qx) L.ox = G0.ox + qx; if (qy) L.oy = G0.oy + qy; if (cl !== 1) L.candle = cl;
return L;
};
const wizard_act3 = function (W, H, t, u) {
const M = wizard_M, K = wizard_key3(u), I = wizard_idle(t);
if (!K) return I;
const AT = wizard_at(W, H), G0 = wizard_G0(W, H), fy = G0.fy, cand = wizard_cand3(u);
const cl = M.round((cand[0] + cand[1] + cand[2]) / 3 * 3) / 3;
let P, L, st = null;
if (!K.f) {
st = K.st === 'touch' ? AT.touch(K.k) : AT[K.st];
P = { view: 'back', dx: AT.dx, staff: st, hem: K.hem || 0, bob: K.bob || 0, head: K.head || 0, candle: cl };
if (K.turn) P.turn = 1;
L = cl !== 1 ? { candle: cl } : {}; // the room keeps the still's light (the orb's own glow goes with it): near the brass it would wash it out
} else {
P = { dx: K.dx || 0, bob: K.bob || 0, sw: K.sw || 0, sdy: K.sdy || 0, candle: cl };
L = wizard_qL(G0, G0.ax0 + P.dx - 51, G0.oyF + P.sdy + fy + P.bob, cl);
}
const kk = u < wizard_TOUCH ? 0 : K.st === 'touch' ? K.k : 1;
const rete = I.rete - 0.52 * (1 - kk);
let flare = 0, orb = 1, pulse = -99;
if (u >= wizard_TOUCH && u < wizard_CLICK) { flare = 0.25 + 0.75 * M.exp(-(u - wizard_TOUCH) / 200); orb = u < wizard_TOUCH + 120 ? 1.3 : 1.05; }
else if (u >= wizard_CLICK && u < wizard_CLICK + 900) { flare = M.exp(-(u - wizard_CLICK) / 230); orb = 1 + 0.4 * M.exp(-(u - wizard_CLICK) / 200); pulse = (u - wizard_CLICK) / 1000 * 75 - 4; }
flare = M.round(flare * 8) / 8;
const PZ = wizard_puffs3(W, H), touch = st ? [st[0], st[1] + fy] : null;
return {
L, P, rete, flare, touch, breath: 0, blink: 0, cand, lamp: 1, sph: I.sph,
orb: { orb: M.round(orb * 10) / 10, orbR: orb > 1.2 ? 1.1 : 1 }, vein: { lv: 1, reach: Infinity, pulse },
under: (G, d) => wizard_parts(d, W, H, PZ.dust, u, null),
mid: (G, d, Sp) => {
if (K.smear) wizard_smear(d, W, H, Sp, 1);
wizard_parts(d, W, H, PZ.touch, u, null);
wizard_parts(d, W, H, PZ.click, u, null);
if (u >= wizard_CLICK && u < wizard_CLICK + 320 && touch) { // the click: a ring of light going out, and a brief star of rays
const k = (u - wizard_CLICK) / 320, cx = touch[0] + 0.5, cy = touch[1] + 0.5;
wizard_ring(d, W, H, cx, cy, 5 + k * 24, '#e8fff8', 0.85 * (1 - k)); wizard_ring(d, W, H, cx, cy, 4 + k * 24, '#6fe0d0', 0.6 * (1 - k));
if (k < 0.4) for (let a = 0; a < 8; a++) { const ang = a * wizard_M.PI / 4 + 0.2, L = (a & 1 ? 7 : 12) * (1 - k); for (let r = 6; r < 6 + L; r++) { const x = wizard_M.round(cx + wizard_M.cos(ang) * r), y = wizard_M.round(cy + wizard_M.sin(ang) * r); if (x >= 0 && y >= 0 && x < W && y < H) { const i = y * W + x; d[i] = wizard_mix(d[i], '#ffffff', 0.85 * (1 - (r - 6) / L)); } } }
}
},
};
};
const wizard_FR = {
sea: ['#020409', '#040810', '#060c17', '#09111f', '#0c1728', '#101e32', '#15263d', '#1b2f49', '#223a56', '#2b4664', '#365474', '#446486', '#567899'],
rock: ['#030407', '#06070b', '#090b10', '#0d1016', '#12151d', '#181c25', '#1f242e', '#272d38', '#303744', '#3b4351', '#47505f', '#55606f', '#667282'],
grass: ['#050707', '#080b0b', '#0c100f', '#111614', '#161d1a', '#1c2420', '#232c27', '#2a342e'],
tower: ['#09080b', '#0f0d11', '#161317', '#1d1a1e', '#252125', '#2e292d', '#383236', '#433c40', '#4f474b', '#5c5357', '#6a6064', '#796e71'],
sky: ['#02030a', '#040612', '#060a1a', '#090e23', '#0c142d', '#111b39', '#162346', '#1d2c54', '#253764'],
foam: ['#3c4c60', '#5a6c82', '#7f92a8', '#a8b8ca', '#ced9e4', '#eef3f8'],
glow: ['#120c08', '#24180e', '#3a2714', '#553a1a', '#73501f', '#946a28', '#b88a38', '#d8aa52', '#f0c674', '#ffe0a0'],
};
const wizard_FLY = 4500, wizard_GAP = 5000, wizard_DROP = 5320, wizard_IN = 5950, wizard_FSTEP = 90;
const wizard_TZ = 10, wizard_TR = 7, wizard_TTOP = 59, wizard_DR = 7.6, wizard_DH = 8.6;
const wizard_PATH = [[0, -560, 12, 10], [800, -520, 12.5, 14], [1800, -330, 15, -12], [2800, -170, 21, 9], [3400, -95, 30, -4], [3900, -40, 47, 2], [4300, -14, 58.5, 0.5], [4600, -5, 62, 0], [4850, 0.5, 62.8, 0], [5000, 2.9, 63, 0]];
const wizard_path = function (u) {
const P = wizard_PATH; let i = 0; while (i + 2 < P.length && u >= P[i + 1][0]) i++;
const a = P[i], b = P[i + 1], s = wizard_cl((u - a[0]) / (b[0] - a[0])), e = s * s * (3 - 2 * s), l = s * 0.6 + e * 0.4;
return [a[1] + (b[1] - a[1]) * l, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e];
};
const wizard_ctop = function (X) {
const M = wizard_M; let t = 44 + 1.6 * M.sin(X * 0.21 + 1) + 0.9 * M.sin(X * 0.53) + 0.45 * M.sin(X * 1.7 + 2);
if (X < -40) { const e = -40 - X; t -= e * 1.05 + 3.5 * M.sin(e * 0.28) + (e > 18 ? 6 : 0); }
if (X > 34) { const e = X - 34; t -= e * 0.62 + 2.5 * M.sin(e * 0.4) + (e > 30 ? 5 : 0); }
return t;
};
const wizard_cam = function (W, H, u) {
const M = wizard_M, [z, h, x] = wizard_path(u), f = 150, Dz = wizard_TZ - wizard_DR - z;
const close = wizard_ss(2500, 4000, u), yt = 50 + 4 * (1 - close);
let vy = 52 + 1.6 * M.sin(u / 240) * (1 - close * 0.6);
vy = vy * (1 - close) + (yt + f * (63 - h) / M.max(4, Dz + 4)) * close;
const cx = W / 2 + 7 * M.sin(u / 820 + 0.4) * (1 - close) + f * x / M.max(12, Dz);
return { u, x, h, z, f, cx: M.round(cx * 2) / 2, vy: M.round(vy * 2) / 2, dk: wizard_ss(120, 820, u), W, H };
};
const wizard_skyF = function (Cm, x, y) {
const M = wizard_M, R = wizard_FR, e = (Cm.vy - y) / Cm.f;
const sx = x - M.round(Cm.cx), sy = y - M.round(Cm.vy);
const band = M.exp(-M.pow((sx * 0.55 + sy * 0.95 + 30) / 22, 2));
let c = wizard_q(R.sky, wizard_cl((0.62 - e * 1.6 + band * 0.22) * (0.3 + 0.7 * Cm.dk)), x, y, 0.4);
if (e < 0.03) c = wizard_mix(c, '#1c2c48', wizard_cl((0.03 - e) * 14, 0, 0.55) * Cm.dk);
const h = wizard_hash(sx, sy, 931);
if (h < 0.012 + band * 0.03) c = wizard_C.star[h < 0.002 ? 3 : h < 0.006 ? 2 : 1];
const mx = Cm.cx + 54, my = Cm.vy - 38, md = M.hypot(x + 0.5 - mx, y + 0.5 - my);
if (md < 5.5) { const lx = (x + 0.5 - mx) / 5.5, ly = (y + 0.5 - my) / 5.5; c = wizard_q(['#4a4a6e', '#6e6e94', '#9a9ab8', '#c4c4da', '#e4e2f2', '#f8f6ff'], wizard_cl(0.9 - lx * 0.25 - ly * 0.1 - (wizard_hash(M.floor((lx + 2) * 3), M.floor((ly + 2) * 3), 23) < 0.35 ? 0.2 : 0)), x, y, 0.3); }
else if (md < 14) c = wizard_mix(c, '#9aa6d8', wizard_cl((14 - md) / 14 * 0.32, 0, 0.32));
return c;
};
const wizard_inside = function (x, y, X, Y, Z, el, lv) {
const M = wizard_M, R = wizard_R, phi = M.atan2(X, Z - wizard_TZ);
if (Y < wizard_TTOP) { // the room's far wall, warm with candlelight; shelves and the hanging lantern's glow
const k = wizard_cl((Y - (wizard_TTOP - 7)) / 7), sh = ((Y * 2.2) % 1) < 0.14;
return wizard_mix(wizard_q(wizard_FR.glow, wizard_cl((0.56 - k * 0.3) * (sh ? 0.6 : 1)), x, y, 0.4), '#04060a', 0.5 - 0.4 * lv);
}
const rb = M.abs(((phi + M.PI) / (2 * M.PI) * 16) % 1 - 0.5) > 0.42;
const v = (rb ? 0.5 : 0.3) * (1 - el * 0.55);
let c = wizard_q(R.wood, wizard_cl(v * 1.4), x, y, 0.4);
c = wizard_mix(c, el > 0.45 ? '#2a8a80' : '#d09a50', 0.32);
return wizard_mix(c, '#04060a', 0.45 - 0.45 * lv);
};
const wizard_SKYT = new Map();
const wizard_skyFly = function (Cm, x, y) {
if (Cm.dk < 1) return wizard_skyF(Cm, x, y);
const W = Cm.W, TW = W + 120, OX = (W >> 1) + 60, sx = x - wizard_M.round(Cm.cx), sy = y - wizard_M.round(Cm.vy);
let T = wizard_SKYT.get(W); if (!T) { T = new Array(TW * 460); wizard_SKYT.set(W, T); }
if (sx + OX < 0 || sx + OX >= TW || sy + 300 < 0 || sy + 300 >= 460) return wizard_skyF(Cm, x, y);
const k = (sy + 300) * TW + sx + OX; let c = T[k];
if (c === undefined) { c = wizard_skyF({ cx: wizard_M.round(Cm.cx), vy: wizard_M.round(Cm.vy), f: Cm.f, dk: 1 }, x, y); T[k] = c; }
return c;
};
const wizard_FLS = new Map();
const wizard_flyStep = function (W, H, u) {
const key = W + 'x' + H + '|' + u; let L = wizard_FLS.get(key);
if (L) return L;
const M = wizard_M, R = wizard_FR, Cm = wizard_cam(W, H, u), out = Layer(W, H), D = out.d;
const { f, cx, vy, h, z: cz, x: cxw, dk } = Cm;
const TZ = wizard_TZ, TR = wizard_TR, TT = wizard_TTOP, DR = wizard_DR, DH = wizard_DH;
const Dface = -cz, moonX = cx + 54, lv = 0.25 + 0.75 * dk;
const orbL = 0, ox = W / 2 + M.min(44, W * 0.13), oyS = 84;
const ir = 1 / (DR * DR), ih = 1 / (DH * DH);
const surge = [];
for (let k = 0; k < 6; k++) { const s = ((u / 2300 + k * 0.37) % 1); surge.push(-70 + k * 27 + 7 * M.sin(k * 2.3), s < 0.55 ? 13 * M.sin(M.PI * s / 0.55) : 0, 8 + 5 * wizard_hash(k, 0, 51)); }
let bx0 = 0, bx1 = W, by0 = 0, by1 = H;
{ const zs = [TZ - DR - cz, TZ + DR - cz]; if (zs[0] > 0.5) { bx0 = 1e9; bx1 = -1e9; by0 = 1e9; by1 = -1e9;
for (const dz of zs) for (const X of [-DR, DR]) for (const Y of [38, TT + DH]) { const sx = cx + f * (X - cxw) / dz, sy = vy - f * (Y - h) / dz; bx0 = M.min(bx0, sx); bx1 = M.max(bx1, sx); by0 = M.min(by0, sy); by1 = M.max(by1, sy); }
bx0 = M.floor(bx0) - 1; bx1 = M.ceil(bx1) + 1; by0 = M.floor(by0) - 1; by1 = M.ceil(by1) + 1; } }
const tF = -cz, FXc = new Float64Array(W), TOPc = new Float64Array(W);
const fdF = M.exp(-tF / 160), OGs = new Float64Array(W), OGc = new Float64Array(W);
for (let x = 0; x < W; x++) { FXc[x] = cxw + (x + 0.5 - cx) / f * tF; TOPc[x] = wizard_ctop(FXc[x]); OGs[x] = M.exp(-M.pow((x - ox) / 60, 2)); OGc[x] = M.exp(-M.pow((x - ox) / 70, 2)); }
for (let y = 0; y < H; y++) {
const dyR = -(y + 0.5 - vy) / f, inBy = y >= by0 && y <= by1, rowS = wizard_cl((y - vy) / (H - vy)), gw = 3 + 26 * rowS, ogR = M.exp(-M.pow((y - oyS + 20) / 50, 2));
for (let x = 0; x < W; x++) {
const i = y * W + x, dxR = (x + 0.5 - cx) / f, inB = inBy && x >= bx0 && x <= bx1;
let hit = 0, tT = 1e9, nX = 0, nY = 0, nZ = 0, HX = 0, HY = 0, HZ = 0, el = 0, fa = 0, fb = 0, fq = 0;
if (inB) { const a = dxR * dxR + 1, b = 2 * (cxw * dxR + (cz - TZ)), c = cxw * cxw + (cz - TZ) * (cz - TZ) - TR * TR, q = b * b - 4 * a * c;
if (q > 0) { const t = (-b - M.sqrt(q)) / (2 * a), Y = h + dyR * t; if (t > 0.3 && Y >= 38 && Y <= TT) { tT = t; hit = 1; HX = cxw + dxR * t; HY = Y; HZ = cz + t; nX = HX / TR; nZ = (HZ - TZ) / TR; } } }
if (inB) { const oy = h - TT, oz = cz - TZ, a = (dxR * dxR + 1) * ir + dyR * dyR * ih, b = 2 * ((cxw * dxR + oz) * ir + oy * dyR * ih), c = (cxw * cxw + oz * oz) * ir + oy * oy * ih - 1, q = b * b - 4 * a * c;
if (q > 0) {
const sq = M.sqrt(q), t = (-b - sq) / (2 * a), Y = h + dyR * t;
if (t > 0.3 && Y >= TT && t < tT) {
const X = cxw + dxR * t, Z = cz + t, phi = M.atan2(X, Z - TZ), ap = M.abs(M.abs(phi) - M.PI);
el = M.asin(wizard_cl((Y - TT) / DH, -1, 1)); tT = t; HX = X; HY = Y; HZ = Z;
if (ap < 0.3 && el > 0.07 && el < 0.92) { hit = 3; fa = a; fb = b; fq = sq; }
else { hit = 2; nX = X * ir; nY = (Y - TT) * ih; nZ = (Z - TZ) * ir; const l = M.hypot(nX, nY, nZ); nX /= l; nY /= l; nZ /= l; }
}
}
}
const FX = FXc[x], FY = h + dyR * tF, top = TOPc[x];
const faceHit = tF > 0.5 && FY >= 0 && FY <= top;
let tP = 1e9; if (h > 30 && dyR < 0 && FY > top) { const t = (44 - h) / dyR; if (t > tF && t < tF + 60) { const X = cxw + dxR * t, tp = wizard_ctop(X) - (t - tF) * 0.05; if (tp > 30) { const t2 = (tp - h) / dyR; if (t2 > tF && t2 < tT) tP = t2; } } }
const tS = dyR < 0 ? -h / dyR : 1e9;
let c;
if (hit && tT < (faceHit ? tF : 1e9) && tT < tS && tT < tP) {
if (hit === 3) { // through the slot
const t2 = (-fb + fq) / (2 * fa); let Y2 = h + dyR * t2, X2 = cxw + dxR * t2, Z2 = cz + t2, el2 = M.asin(wizard_cl((Y2 - TT) / DH, -1, 1));
if (Y2 < TT) { // under the dome's spring: the cylinder's far wall
const a = dxR * dxR + 1, b = 2 * (cxw * dxR + (cz - TZ)), cc = cxw * cxw + (cz - TZ) * (cz - TZ) - TR * TR, q = b * b - 4 * a * cc;
const tc = q > 0 ? (-b + M.sqrt(q)) / (2 * a) : t2; X2 = cxw + dxR * tc; Y2 = h + dyR * tc; Z2 = cz + tc; el2 = 0;
}
c = wizard_inside(x, y, X2, Y2, Z2, el2, lv);
const ap = M.abs(M.abs(M.atan2(HX, HZ - TZ)) - M.PI);
if (ap > 0.27 || el < 0.1) c = wizard_mix(c, '#ffe0a0', 0.5); // the slot's edge, lit
} else if (hit === 1) { // stone: courses and blocks, two lit windows, the cornice under the dome
const phi = M.atan2(HX, HZ - TZ), crs = M.floor((HY - 38) / 0.6), fr = (HY - 38) / 0.6 - crs, bx = (phi * TR) / 0.95 + (crs & 1) * 0.5, fbx = bx - M.floor(bx);
let alb = 0.85 + 0.25 * wizard_hash(M.floor(bx), crs, 3); if (fr < 0.14 || fbx < 0.08) alb = 0.45;
if (HY > TT - 0.8) alb = HY > TT - 0.3 ? 1.35 : 0.55;
const lam = wizard_cl(0.1 + 0.85 * (nX * 0.75 - nZ * 0.3)), glow = wizard_cl(1 - (TT - HY) / 5) * 0.12;
const v = (0.07 + lam * 0.4 + glow) * alb * lv;
const wA = M.abs(phi + 2.72) < 0.085 && HY > 48 && HY < 51, wB = M.abs(phi - 2.58) < 0.075 && HY > 52.5 && HY < 55;
if (wA || wB) { const top = wA ? 51 : 55, ar = top - HY < 0.5; c = ar ? '#5c3418' : HY < top - 2.2 ? '#c27a34' : '#f2b25a'; }
else c = wizard_q(R.tower, wizard_cl(v), x, y, 0.5);
} else { // the dome: timber planking and ribs, iron bands, the shutter leaves folded back beside the slot
const phi = M.atan2(HX, HZ - TZ), ap = M.abs(M.abs(phi) - M.PI);
let ramp = wizard_R.wood, alb = 0.75;
const lam = wizard_cl(0.12 + 0.8 * (nX * 0.7 + nY * 0.35 - nZ * 0.2));
if (ap < 0.46) { // a shutter leaf: planks, and its inner edge lit from the room
alb = 0.65 + 0.15 * ((M.floor(el * 30) & 1)); if (ap < 0.33) alb = 1.6;
if (ap > 0.43) alb = 1.2;
} else {
const rb = M.abs(((phi + M.PI) / (2 * M.PI) * 20) % 1 - 0.5); if (rb > 0.42) alb = 1.25;
else alb = 0.7 + 0.12 * wizard_hash(M.floor(phi * 40), M.floor(el * 14), 3);
if (M.abs(el - 0.22) < 0.028 || M.abs(el - 0.55) < 0.024) { ramp = wizard_R.iron; alb = 1.15; }
}
if (HY < TT + 0.35) { ramp = wizard_R.wood; alb = 0.45; } // the eaves' shadow
c = wizard_q(ramp, wizard_cl((0.08 + lam * 0.5) * alb * lv), x, y, 0.5);
if (ap < 0.33) c = wizard_mix(c, '#ffcf80', 0.45);
else if (ap < 0.6) c = wizard_mix(c, '#c88a40', 0.22 * (0.6 - ap) / 0.27);
}
} else if (faceHit && tF < tS && tF < tP) { // the cliff's face: buttresses and gullies lit from the moon on the right, ledges, a wet foot, surf
const fd = fdF, w1 = FX * 0.35 + 0.6 * M.sin(FY * 0.13), w2 = FX * 0.9 + 2 + 0.4 * M.sin(FY * 0.3), w3 = FX * 2.1 + FY * 0.2;
const g = M.sin(w1) + 0.6 * M.sin(w2) + 0.35 * fd * M.sin(w3), nx = 0.35 * M.cos(w1) + 0.54 * M.cos(w2) + 0.73 * fd * M.cos(w3);
const lsY = FY + 1.2 * M.sin(FX * 0.15) + 0.6 * g, band = ((lsY / 3.8) % 1 + 1) % 1;
const lt = wizard_cl(0.5 + nx * 0.45); let v = 0.07 + 0.5 * lt * lt + 0.05 * g;
if (band < 0.07) v += 0.2; else if (band < 0.2) v -= 0.06; // a ledge, lit on top, shadowed under
if (top - FY < 0.7) v += 0.22; // the lip, catching the moon
if (FX > 30 && top - FY < 4) v += 0.1 * wizard_cl(1 - (top - FY) / 4);
v *= lv * (FY < 5 ? 0.7 : 1);
c = wizard_q(R.rock, wizard_cl(v), x, y, 0.55);
let foamH = 1.4 + 0.9 * M.sin(FX * 0.31 + u * 0.004) + 0.7 * wizard_hash(M.floor(FX * 1.5), M.floor(u / 150), 41);
for (let k = 0; k < surge.length; k += 3) { const dd = M.abs(FX - surge[k]) / surge[k + 2]; if (dd < 1) foamH = M.max(foamH, surge[k + 1] * M.sqrt(1 - dd * dd) * (0.85 + 0.15 * M.sin(FX * 1.9 + k))); }
if (FY < foamH) {
const hh = wizard_hash(M.floor(FX * 3), M.floor(FY * 2 + u / 70), 44), edge = foamH - FY < 1.5;
if (!edge || hh > 0.35) c = wizard_q(R.foam, wizard_cl(0.5 + 0.45 * hh - (FY / M.max(1, foamH)) * 0.2), x, y, 0.4);
} else if (FY < foamH + 4) { c = wizard_mix(c, '#7d92a8', wizard_cl((foamH + 4 - FY) / 4 * 0.3)); if (foamH > 4 && wizard_hash(M.floor(FX * 3), M.floor(FY * 3 + u / 60), 45) < 0.22 * (foamH + 4 - FY) / 4) c = '#ced9e4'; }
const og = orbL * M.exp(-tF / 50) * OGc[x] * ogR;
if (og > 0.05) c = wizard_mix(c, '#5ec4b8', wizard_cl(og * 0.7, 0, 0.4));
} else if (tP < tS) { // the headland's top: dark turf, rocks, lit warm round the tower's foot
const X = cxw + dxR * tP, Z = cz + tP, dT = M.hypot(X, Z - TZ), hh = wizard_hash(M.floor(X * 1.5), M.floor(Z * 1.5), 8);
let v = (0.16 + 0.14 * hh + (hh > 0.93 ? 0.25 : 0)) * lv;
c = wizard_q(hh > 0.93 ? R.rock : R.grass, wizard_cl(v), x, y, 0.5);
if (dT < 16) c = wizard_mix(c, '#b08850', wizard_cl((16 - dT) / 16 * 0.32));
if (tP - tF < 1) c = wizard_mix(c, '#7a8aa0', 0.4 * lv); // the cliff's edge, starlit
} else if (tS < 1e8) { // the sea: long swells rolling in, lit from the sky ahead, a glitter path under the moon
const Z = tS, X = cxw + dxR * Z, wz = cz + Z, fade = M.exp(-Z / 240);
const p1 = wz * 0.09 + X * 0.025 - u * 0.0018, p2 = wz * 0.21 - X * 0.07 + 1.3 + u * 0.0012, p3 = wz * 0.55 + X * 0.31 + u * 0.003;
const s1 = M.cos(p1), sl = (0.6 * 0.09 * M.sin(p1) + 0.3 * 0.21 * M.sin(p2) + 0.15 * 0.55 * fade * M.sin(p3)) / 0.18; // facets tipped away from us show the brighter sky
let v = (0.3 + 0.16 * sl * fade + 0.08 * (s1 > 0.9 ? 1 : 0) * fade + 0.17 * (1 - fade)) * lv;
if (Dface > 0 && M.abs(X) < 95 && Z > Dface - 12 && wizard_ctop(X) > 2) { const k = wizard_cl(1 - (Dface - Z) / 12); v += k * 0.2; if (wizard_hash(M.floor(X * 2), M.floor(wz * 2 + u / 120), 49) < k * 0.6) v = 0.85; } // whitewash at the foot
c = wizard_q(R.sea, wizard_cl(v), x, y, 0.6);
const gd = M.abs(x + 0.5 - moonX - (y - vy) * 0.08);
if (gd < gw) {
const kg = 1 - gd / gw, hh = wizard_hash(M.floor((x + (y & 1)) / 2), y, 17 + M.floor(u / 120));
if (M.abs(sl - 0.45) < 0.25 * kg && hh < 0.55 * kg) c = hh < 0.12 ? '#eef2ff' : hh < 0.3 ? '#b8c6ea' : '#7a8cbc';
else c = wizard_mix(c, '#3a4a7a', wizard_cl(kg * 0.35 * lv));
}
const og = orbL * rowS * OGs[x];
if (og > 0.05) { c = wizard_mix(c, '#1f6a66', wizard_cl(og * 0.3, 0, 0.25)); if (sl > 0.55 && wizard_hash(x, y, 77 + M.floor(u / 120)) < og * 0.7) c = wizard_mix(c, '#9cf0e4', 0.7); }
} else c = wizard_skyFly(Cm, x, y);
D[i] = c;
}
}
{ const Y = TT + 3.4, t = TZ - DR + 0.3 - cz, sx = cx + f * (0 - cxw) / t, sy = vy - f * (Y - h) / t, r = M.min(80, 6 + 900 / M.max(4, t));
if (t > 1) { wizard_glow(out, sx, sy, r, '#7ee2d4', 0.2 * lv); wizard_glow(out, sx, sy + r * 0.15, r * 0.45, '#ffd890', 0.22 * lv); } }
if (wizard_FLS.size > 400) wizard_FLS.clear();
L = { d: D, Cm };
wizard_FLS.set(key, L);
return L;
};
const wizard_FGB = new Map();
const wizard_fgBroom = function (W, H, lv, warm) {
const key = W + 'x' + H + '|' + lv + '|' + warm; let F = wizard_FGB.get(key); if (F) return F;
const M = wizard_M, R = wizard_R, V = wizard_V, out = Layer(W, H), d = out.d;
const N = [W / 2 - 26, H + 30], T = [W / 2 + 16, H * 0.52]; // the handle's near end (under us, to the left) and its tip, ahead
const len = M.hypot(T[0] - N[0], T[1] - N[1]), ux = (T[0] - N[0]) / len, uy = (T[1] - N[1]) / len, px = -uy, py = ux; // p: across, to the upper left... (px < 0)
const hw = (a) => 6.2 - 4.2 * a, cr = (a) => 1.4 * M.sin(a * 4.4 + 0.5) * (1 - a * 0.4); // tapering into the distance, a little crooked
const tint = (c, k) => wizard_mix(c, warm > 0 ? '#ffb070' : '#9fb4d8', (warm > 0 ? 0.16 * warm : 0.1) * k);
const at = (a, b) => [N[0] + ux * a * len + px * b, N[1] + uy * a * len + py * b];
const ell = (cx, cy, ax, ay, ra, rb, fn) => { const R2 = M.max(ra, rb) + 1; for (let y = M.floor(cy - R2); y <= cy + R2; y++) for (let x = M.floor(cx - R2); x <= cx + R2; x++) {
if (y < 0 || y >= H || x < 0 || x >= W) continue; const rx = x + 0.5 - cx, ry = y + 0.5 - cy, a = (rx * ax + ry * ay) / ra, b = (rx * -ay + ry * ax) / rb, r2 = a * a + b * b; if (r2 <= 1) fn(x, y, a, b, r2); } };
const skin = (x, y, v) => { d[y * W + x] = tint(wizard_q(V.skin, 0.2 + wizard_cl(v * (0.35 + 0.65 * lv)) * 0.74, x, y, 0.35), 0.7); };
const sleeve = (Wr, Ed, s) => {
const sx0 = Ed[0] - Wr[0], sy0 = Ed[1] - Wr[1], sl = M.hypot(sx0, sy0), sx = sx0 / sl, sy = sy0 / sl, nx = -sy, ny = sx;
const SL = [[Wr[0] + nx * 5.5 * s, Wr[1] + ny * 5.5 * s], [Ed[0] + nx * 11, Ed[1] + ny * 11], [Ed[0] - nx * 11, Ed[1] - ny * 11], [Wr[0] - nx * 5.5 * s, Wr[1] - ny * 5.5 * s]];
wizard_fill(SL, (x, y) => {
if (y >= H || x < 0 || x >= W) return;
const rx = x + 0.5 - Wr[0], ry = y + 0.5 - Wr[1], al = rx * sx + ry * sy, ac = rx * nx + ry * ny, half = 5.5 * s + al * 0.12, k = ac / half, [tl, cf] = wizard_fold(al * 0.35 + ac * 0.5, [2, 6, 10, 14, 18], 0.7);
let v = 0.15 + 0.38 * lv * wizard_cl(0.5 - k * 0.6 * (nx < 0 ? -1 : 1)) * M.exp(-al / 70) + 0.1 * tl - 0.12 * cf;
if (M.abs(k) > 0.84) v *= 0.6;
let c = wizard_q(R.robe, wizard_cl(v), x, y, 0.4);
if (al < 3.6 * s) c = wizard_q(R.gold, wizard_cl((al < 1 || al > 2.8 * s ? 0.28 : 0.5) + 0.35 * lv * wizard_cl(0.5 - k * 0.5)), x, y, 0.3);
d[y * W + x] = tint(c, 1);
});
};
const hand = (a0, s, side) => {
const C = at(a0, cr(a0)), h = hw(a0), sx = px * side, sy = py * side;
ell(C[0] + sx * (h + 2.6) * s - ux * 1.2 * s, C[1] + sy * (h + 2.6) * s - uy * 1.2 * s, ux, uy, 4.6 * s, 4 * s, (x, y, a, b, r2) => { // the back of the hand
let v = 0.36 + 0.3 * (-a * 0.4 + b * side * 0.3) + 0.25 * M.sqrt(1 - r2); if (r2 > 0.7) v -= 0.16; skin(x, y, v); });
for (let k = 0; k < 4; k++) { // the fingers, wrapped round the handle
const fc = [C[0] + ux * (k - 1.6) * 2.35 * s, C[1] + uy * (k - 1.6) * 2.35 * s];
for (let q = -(h + 2.6) * s; q <= (h + 1.4) * s; q += 0.45) for (let w = -1.1 * s; w <= 1.1 * s; w += 0.45) {
const x = M.floor(fc[0] + ux * w + sx * -q), y = M.floor(fc[1] + uy * w + sy * -q); if (y < 0 || y >= H || x < 0 || x >= W) continue;
const across = q / ((h + 2) * s); let v = 0.62 - 0.38 * across * across - (M.abs(w) > 0.75 * s ? 0.24 : 0);
if (across < -0.75) v += 0.12; // the knuckle
skin(x, y, v);
}
}
ell(C[0] + ux * 5.4 * s + sx * h * 0.55 * s, C[1] + uy * 5.4 * s + sy * h * 0.55 * s, ux, uy, 3.4 * s, 1.6 * s, (x, y, a, b, r2) => { // the thumb
skin(x, y, a > 0.55 && M.abs(b) < 0.6 ? 0.84 : 0.5 + 0.25 * M.sqrt(1 - r2)); });
return [C[0] + sx * (h + 3) * s - ux * 5 * s, C[1] + sy * (h + 3) * s - uy * 5 * s]; // the wrist
};
const an = 0.49, af = 0.71, sn = 1.05, sf = 0.82, Wn = [at(an, 0)[0] + px * (hw(an) + 3) * sn - ux * 5 * sn, at(an, 0)[1] + py * (hw(an) + 3) * sn - uy * 5 * sn];
const Wf = [at(af, 0)[0] - px * (hw(af) + 3) * sf - ux * 5 * sf, at(af, 0)[1] - py * (hw(af) + 3) * sf - uy * 5 * sf];
sleeve(Wn, [W / 2 - 92, H + 24], sn); sleeve(Wf, [W / 2 + 90, H + 24], sf);
for (let y = M.floor(T[1] - 6); y < H; y++) for (let x = M.floor(M.min(T[0], N[0]) - 12); x < M.max(T[0], N[0]) + 12 && x < W; x++) {
const rx = x + 0.5 - N[0], ry = y + 0.5 - N[1], a = (rx * ux + ry * uy) / len, b = rx * px + ry * py; if (a < -0.05 || a > 1) continue;
const sb = (b - cr(a)) / hw(a); if (M.abs(sb) > 1) continue;
let v = 0.42 + 0.5 * lv * M.max(0, -sb * 0.55 + 0.45) * (0.75 + 0.25 * a), ramp = R.wood;
if (((a * 70 + sb * 1.3) % 3.1) < 0.7) v *= 0.82;
if (M.abs(a - 0.5) < 0.012 && sb < 0.4) v *= 0.55;
if (a > 0.9 && a < 0.94) { ramp = R.bronze; v = 0.3 + 0.55 * lv * M.max(0, -sb * 0.6 + 0.4) + (a < 0.905 || a > 0.935 ? -0.12 : 0); }
if (a > 0.985) v *= 0.7;
if (M.abs(sb) > 0.84) v *= 0.62;
d[y * W + x] = tint(wizard_q(ramp, wizard_cl(v), x, y, 0.3), 1);
}
hand(af, sf, -1); hand(an, sn, 1);
out.outlineSel(0.7, wizard_C.ink);
F = { d, tip: at(0.94, 0), lv };
if (wizard_FGB.size > 60) wizard_FGB.clear();
wizard_FGB.set(key, F);
return F;
};
const wizard_fgBroomDraw = function (out, W, H, u, lv, warm, dy = 0) {
const M = wizard_M, d = out.d, F = wizard_fgBroom(W, H, lv, warm), o = dy * W;
for (let i = o; i < d.length; i++) { const c = F.d[i - o]; if (c) d[i] = c; }
const sw = 0.5 * M.sin(u / 170) + 0.3 * M.sin(u / 97), [tx, t0] = F.tip, ty = t0 + dy;
let x = tx, y = ty + 1;
for (let k = 0; k < 4; k++) { x += M.sin(sw) * 0.9; y += M.cos(sw) * 0.9; const i = M.round(y) * W + M.round(x); if (M.round(y) < H) d[i] = wizard_mix('#3a2a1a', '#c09050', 0.4 * lv); }
const cx = M.round(x + M.sin(sw) * 2), cy = M.round(y + M.cos(sw) * 2), gl = 0.35 + 0.65 * lv;
for (const [i, j, c] of [[0, 0, '#fff0b0'], [-1, 0, '#e0b050'], [1, 0, '#e0b050'], [0, -1, '#e0b050'], [0, 1, '#c89838'], [-2, 0, '#8a6424'], [2, 0, '#8a6424'], [0, -2, '#8a6424'], [0, 2, '#8a6424'], [-1, 1, '#6a4a1a'], [1, 1, '#6a4a1a']]) {
const X = cx + i, Y = cy + j; if (X >= 0 && Y >= 0 && X < W && Y < H) d[Y * W + X] = wizard_mix(c, '#06060a', 0.6 * (1 - gl));
}
};
const wizard_GUSTS = [[850, 650], [2150, 560], [3200, 520], [4300, 480]];
const wizard_gust = function (u, lag) {
for (const [t0, dur] of wizard_GUSTS) { const s = (u - t0 - lag) / dur; if (s > 0 && s < 1) return wizard_M.pow(wizard_M.sin(wizard_M.PI * s), 0.7); }
return 0;
};
const wizard_brimFG = function (d, W, H, u, g, lv) {
if (g < 0.04) return;
const M = wizard_M, R = wizard_R, len = M.min(W * 0.37, 124) * (0.55 + 0.45 * g), dep = 42 * g;
const edge = (x) => { const t = x / len; if (t >= 1) return -1; const q = M.sqrt(1 - t * t); return dep * q * (0.82 + 0.18 * q) + (2.2 * M.sin(x * 0.1 + u * 0.007) + 1.2 * M.sin(x * 0.27 + 1.3)) * q - (wizard_hash(M.floor(x / 6), 0, 811) > 0.86 ? 2 : 0); };
for (let x = 0; x < len && x < W; x++) {
const e = edge(x); if (e < 0.5) continue;
for (let y = 0; y < e && y < H; y++) {
const fromE = e - y - 0.5; let c;
if (fromE < 1) c = wizard_mix(wizard_q(R.hat, 0.55 + 0.3 * lv, x, y, 0.3), '#7ee2d4', 0.42 * lv); // the lip, catching the orb
else if (fromE < 2) c = wizard_mix(wizard_q(R.hat, 0.42 + 0.25 * lv, x, y, 0.3), '#5ec4b8', 0.25 * lv);
else if (fromE < 3.6) c = wizard_q(R.hat, 0.24 + 0.16 * lv, x, y, 0.4); // the roll, turning away
else if (fromE < 4.8) c = wizard_q(R.hat, 0.06, x, y, 0.4); // its shadow
else { const k = wizard_cl(1 - fromE / 22), cr = M.abs(fromE - 10 - 1.5 * M.sin(x * 0.05)) < 0.6 || M.abs(fromE - 19 - 2 * M.sin(x * 0.04 + 1)) < 0.6; c = wizard_mix(wizard_q(R.hat, wizard_cl(0.06 + 0.26 * k * lv - (cr ? 0.08 : 0) + 0.03 * (wizard_hash(x >> 1, y >> 1, 815) - 0.5)), x, y, 0.5), '#2a8a80', 0.42 * k * k * lv * (cr ? 0.5 : 1)); } // creases in the felt
d[y * W + x] = c;
}
if (wizard_hash(x, 1, 812) < 0.05 && e > 3) for (let j = 0; j <= (wizard_hash(x, 2, 813) * 3 | 0); j++) { const y = M.floor(e) + j; if (y < H) d[y * W + x] = wizard_q(R.hat, 0.25 + 0.2 * lv, x, y, 0.4); } // loose threads
}
const px0 = M.round(len * 0.3), pe = edge(px0); // a ragged patch of browner felt, sewn on with big gold stitches
if (pe > 16) for (let j = 0; j < 9; j++) for (let i = -1; i < 12; i++) {
const l = (j * 0.4 | 0) - (j === 3 ? 1 : 0), r = 10 - (j > 6 ? 1 : 0) + (j === 2 ? 1 : 0); if (i < l || i > r) continue;
const x = px0 - 5 + i, y = M.round(pe) - 16 + j; if (x < 0 || y < 0 || x >= W) continue;
const rim = i === l || i === r || j === 0 || j === 8;
let c = wizard_q(R.felt, wizard_cl((0.3 + 0.32 * (j / 8) + 0.1 * (wizard_hash(i >> 1, j >> 1, 814) - 0.5) - (rim ? 0.14 : 0)) * (0.45 + 0.55 * lv)), x, y, 0.4);
if (!rim && (i === l + 1 || i === r - 1 || j === 1 || j === 7) && ((i + j) % 3 === 0)) c = wizard_mix('#d8ae5a', '#04060a', 0.5 - 0.45 * lv); // stitches
d[y * W + x] = c;
}
const sx = M.round(len * 0.62), se = edge(sx); // a gold star stitched by the edge
if (se > 8) { const y = M.round(se) - 5; for (const [i, j, c] of [[0, 0, '#ffe8a0'], [-1, 0, '#d9a848'], [1, 0, '#d9a848'], [0, -1, '#d9a848'], [0, 1, '#d9a848'], [-2, 0, '#a87a2a'], [2, 0, '#a87a2a'], [0, -2, '#a87a2a'], [0, 2, '#a87a2a']]) { const X = sx + i, Y = y + j; if (X >= 0 && Y >= 0 && X < W && Y < H) d[Y * W + X] = wizard_mix(c, '#04060a', 0.45 - 0.45 * lv); } }
};
const wizard_beardFG = function (d, W, H, u, g, lv) {
if (g < 0.05) return;
const M = wizard_M, V = wizard_V.hair, L = 46 * g, y0 = H * 0.84, ph = u * 0.028, dim = 0.4 + 0.6 * lv;
const cl = (s) => { const k = s / L; return [-4 + s * 0.95, y0 - s * 0.22 - 0.009 * s * s + (1 + 3 * k) * k * M.sin(s * 0.13 - ph)]; };
const put = (x, y, v) => { x = M.round(x); y = M.round(y); if (x >= 0 && y >= 0 && x < W && y < H) d[y * W + x] = wizard_q(V, wizard_cl(v * dim), x, y, 0.3); };
const N = 7, len = [], o0 = [];
for (let j = 0; j < N; j++) { len.push(L * (j === 3 ? 1 : 0.84 + 0.12 * wizard_hash(j, 7, 825))); o0.push((j - (N - 1) / 2) * 0.95); }
for (let pass = 0; pass < 2; pass++) for (let j = 0; j < N; j++) for (let s = 0; s < len[j]; s += 0.4) {
const k = s / len[j], [cx, cy] = cl(s), [ax, ay] = cl(s + 0.5), tl = M.hypot(ax - cx, ay - cy) || 1, nx = -(ay - cy) / tl, ny = (ax - cx) / tl;
const o = o0[j] * M.pow(M.max(0, 1 - s / L), 0.7) + 0.3 * M.sin(s * 0.3 + j * 1.7 - ph * 1.2) * k;
if (pass === 0) { if (j === N - 1) put(cx + nx * (o + 1), cy + ny * (o + 1), 0.16); continue; } // the shadow under the lock
put(cx + nx * o, cy + ny * o, 0.86 - j * 0.075 - 0.18 * k + ((j + M.floor(s / 3)) % 4 === 0 ? -0.08 : 0));
}
for (const [j, dir] of [[0, -1]]) { // a stray lifting off its edge
const s0 = L * (j ? 0.5 : 0.35);
for (let s = s0; s < s0 + L * 0.35; s += 0.5) { const t = (s - s0) / (L * 0.35), [cx, cy] = cl(s); put(cx, cy + dir * (3.4 * (1 - s / L * 0.55) + 1 + 2.2 * t), 0.58 - 0.2 * t); }
}
};
const wizard_windFG = function (d, W, H, u, Cm, sp, lv) {
const M = wizard_M, fx = Cm.cx, fy = Cm.vy - 12;
for (let k = 0; k < 26; k++) {
const a = wizard_hash(k, 1, 611) * M.PI * 2, v = (0.06 + 0.08 * wizard_hash(k, 2, 612)) * sp, r = ((u * v + wizard_hash(k, 3, 613) * 260) % 260) + 20, L = 3 + r * 0.06 * sp;
for (let s = 0; s < L; s++) {
const x = M.round(fx + M.cos(a) * (r + s)), y = M.round(fy + M.sin(a) * (r + s) * 0.62); if (x < 0 || y < 0 || x >= W || y >= H) continue;
const i = y * W + x; d[i] = wizard_mix(d[i], '#a8bcd8', 0.28 * lv * (1 - s / L));
}
}
};
const wizard_sprayFG = function (d, W, H, u, Cm, k) {
if (k <= 0) return;
const M = wizard_M;
for (let j = 0; j < 40; j++) {
const ph = wizard_hash(j, 1, 621), sx = (wizard_hash(j, 2, 622) - 0.5) * 2, life = 380 + ph * 300, tt = ((u + ph * life) % life) / life;
const x = M.round(Cm.cx + sx * (12 + tt * 160)), y = M.round(Cm.vy + 26 + tt * (H - Cm.vy) - 26 * tt * (1 - tt) * wizard_hash(j, 3, 623)); if (x < 0 || y < 0 || x >= W || y >= H) continue;
if (wizard_hash(j, M.floor((u + ph * life) / life), 624) > k) continue;
const i = y * W + x; d[i] = wizard_mix(d[i], tt < 0.5 ? '#eef3f8' : '#a8b8ca', 0.7);
if (tt > 0.6 && x + 1 < W) d[i + 1] = wizard_mix(d[i + 1], '#a8b8ca', 0.5);
}
};
const wizard_flyU = (u) => 2600 + u * 1.2;
const wizard_flyFrame = function (W, H, t, u) {
const M = wizard_M, uo = wizard_flyU(u), us = M.min(M.floor(uo / wizard_FSTEP), M.floor((wizard_GAP - 1) / wizard_FSTEP)) * wizard_FSTEP, S0 = wizard_flyStep(W, H, us), Cm = S0.Cm;
const out = Layer(W, H), d = out.d, sd = S0.d;
for (let i = 0; i < d.length; i++) d[i] = sd[i];
const sp = 1.8 - 0.6 * wizard_ss(4300, 4900, uo), lvN = Cm.dk;
wizard_windFG(d, W, H, uo, Cm, sp, lvN);
wizard_sprayFG(d, W, H, uo, Cm, Cm.h < 24 ? 1 - Cm.h / 30 : 0);
const glow = wizard_ss(4150, 4950, uo), lv = M.round(wizard_cl(0.3 + 0.35 * lvN + 0.35 * glow) * 8) / 8, warm = M.round(glow * 4) / 4;
wizard_fgBroomDraw(out, W, H, uo, lv, warm);
wizard_beardFG(d, W, H, uo, wizard_gust(uo, 60), lvN);
wizard_brimFG(d, W, H, uo, wizard_gust(uo, 0), lvN);
return out;
};
const wizard_DROPK = [[5000, 1.3, 3.6, 10.9, 3.14, -0.25], [5160, 1.0, 3.0, 9.0, 3.06, -0.6], [5320, 0.75, 2.3, 7.0, 2.96, -0.72], [5480, 0.6, 1.7, 4.9, 2.95, -0.55], [5620, -0.4, 1.4, 4.6, 4.1, -0.45], [5740, -1.3, 1.05, 4.5, 5.5, -0.15], [5860, -1.75, 0.95, 4.2, 6.1, -0.03]];
const wizard_dropCam = function (u, AT) {
const P = wizard_DROPK.slice(); P[6] = [5860, AT.X * 0.6, 0.95, 4.2, 2 * wizard_M.PI + wizard_M.atan2(AT.X * 0.4, AT.Z - 4.2), wizard_M.atan2(AT.Y - 0.95, AT.Z - 4.2)]; let i = 0; while (i + 2 < P.length && u >= P[i + 1][0]) i++;
const a = P[i], b = P[i + 1], s = wizard_cl((u - a[0]) / (b[0] - a[0])), e = s * s * (3 - 2 * s), l = i === 0 ? s : e;
return a.slice(1).map((v, j) => v + (b[j + 1] - v) * (j < 3 ? (s + l) / 2 : l));
};
const wizard_ATX = new Map();
const wizard_astroTex = function (W, H) {
const key = W * 1000 + H; let T = wizard_ATX.get(key); if (T) return T;
const M = wizard_M, G0 = wizard_G0(W, H), S = Object.assign({}, wizard_LIT0, { rete: -0.52 }), out = Layer(W, H), [ax, ay, ar] = G0.astro, Rm = G0.room;
wizard_astrolabe(G0, out, S, false);
const dx = (ax + 0.5 - G0.cx) / G0.f, dy = -(ay - G0.fy - (W < 300 ? 4 : 0) + 0.5 - G0.vy) / G0.f, A = dx * dx + 1, B = -2 * Rm.Zc, C = Rm.Zc * Rm.Zc - Rm.R * Rm.R, Z = ((-B + M.sqrt(B * B - 4 * A * C)) / (2 * A)) * 0.82;
T = { d: out.d, ax: ax + 0.5, ay: ay + 0.5, ar, X: dx * Z, Y: dy * Z, Z, R: ar * Z / G0.f };
wizard_ATX.set(key, T);
return T;
};
const wizard_TL3 = new Map();
const wizard_tel3 = function (W, H) {
const key = W * 1000 + H; let T = wizard_TL3.get(key); if (T) return T;
const M = wizard_M, G0 = wizard_G0(W, H), e = G0.unproj(G0.ax + 112, 88, 4.4), sl = [1.4, 6, 11.6];
const dx = sl[0] - e[0], dy = sl[1] - e[1], dz = sl[2] - e[2], l = M.hypot(dx, dy, dz), ax = [dx / l, dy / l, dz / l], L = 3.3;
const m = [e[0] + ax[0] * L * 0.44, e[1] + ax[1] * L * 0.44 - 0.3, e[2] + ax[2] * L * 0.44];
T = { e, ax, L, m };
wizard_TL3.set(key, T);
return T;
};
const wizard_cylHit = function (ox, oy, oz, dx, dy, dz, P0, A, L, r, tmax) {
const M = wizard_M, wx = ox - P0[0], wy = oy - P0[1], wz = oz - P0[2], da = dx * A[0] + dy * A[1] + dz * A[2], wa = wx * A[0] + wy * A[1] + wz * A[2];
const ax = dx - da * A[0], ay = dy - da * A[1], az = dz - da * A[2], bx = wx - wa * A[0], by = wy - wa * A[1], bz = wz - wa * A[2];
const a = ax * ax + ay * ay + az * az, b = 2 * (ax * bx + ay * by + az * bz), c = bx * bx + by * by + bz * bz - r * r, q = b * b - 4 * a * c;
if (q < 0 || a < 1e-9) return null;
const t = (-b - M.sqrt(q)) / (2 * a); if (t <= 1e-4 || t >= tmax) return null;
const h = wa + t * da; if (h < 0 || h > L) return null;
const nx = (bx + t * ax) / r, ny = (by + t * ay) / r, nz = (bz + t * az) / r;
return [t, h, nx, ny, nz];
};
const wizard_facing = (kind, nx, ny, nz, lx, ly, lz, dl) => kind === 1 ? wizard_M.max(0, (nx * lx + nz * lz) / dl) * 0.8 + 0.2 : kind === 3 || kind === 4 ? wizard_M.max(0, ly / dl) : kind >= 5 ? wizard_M.max(0.35, (-lz + ly * 0.3) / dl) : wizard_M.max(0.2, (nx * lx + ny * ly + nz * lz) / dl);
const wizard_DSTEP = 110, wizard_DRS = new Map();
const wizard_dropStep = function (W, H, u) {
const key = W + 'x' + H + '|' + u; let L = wizard_DRS.get(key); if (L) return L;
const M = wizard_M, R = wizard_R, G0 = wizard_G0(W, H), Rm = G0.room, out = Layer(W, H), D = out.d;
const AT = wizard_astroTex(W, H), [px, py, pz, yaw, pit] = wizard_dropCam(u, AT), f = 150, cx = W / 2, vy = H / 2;
const fw = [M.sin(yaw) * M.cos(pit), M.sin(pit), M.cos(yaw) * M.cos(pit)], rt = [M.cos(yaw), 0, -M.sin(yaw)], up = [-M.sin(yaw) * M.sin(pit), M.cos(pit), -M.cos(yaw) * M.sin(pit)];
const Zc = Rm.Zc, RR = Rm.R, Hd = Rm.Hd, Yf = Rm.Yf, Ys = Rm.Ys, iR2 = 1 / (RR * RR), iH2 = 1 / (Hd * Hd);
const TZ0 = 6.3, TR1 = 4.15, TR0 = 3.0, TY = -0.49; // the worktable: an arc round his place
const AX = AT.X, AY = AT.Y, AZ = AT.Z, AR = AT.R; // the astrolabe on the far wall, as the shop draws it
const cand = [[1.0, 2.55], [1.07, 2.5], [1.14, 2.56]], CH = [0.26, 0.34, 0.22], nlit = 3;
const TL = wizard_tel3(W, H), PIER = [TL.m[0], Yf, TL.m[2]], SPH = 1.33, SX = 5.85 * M.sin(SPH), SZ = Zc + 5.85 * M.cos(SPH), SN = 13, SRISE = (wizard_GAL[1] - Yf) / SN;
const LT = G0.L3; // the lantern
const sky = { cx, vy: vy + 40, f, dk: 1, W };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const a = (x + 0.5 - cx) / f, b = -(y + 0.5 - vy) / f;
const dx = fw[0] + rt[0] * a + up[0] * b, dy = fw[1] + rt[1] * a + up[1] * b, dz = fw[2] + rt[2] * a + up[2] * b;
let t = 1e9, kind = 0, nx = 0, ny = 0, nz = 0;
{ const A = dx * dx + dz * dz, Bq = 2 * (px * dx + (pz - Zc) * dz), Cq = px * px + (pz - Zc) * (pz - Zc) - RR * RR, q = Bq * Bq - 4 * A * Cq;
if (q > 0) { const tw = (-Bq + M.sqrt(q)) / (2 * A), Y = py + dy * tw; if (tw > 0 && Y <= Ys) { t = tw; kind = 1; } } }
if (kind !== 1) { const ox = px, oy = py - Ys, oz = pz - Zc, A = (dx * dx + dz * dz) * iR2 + dy * dy * iH2, Bq = 2 * ((ox * dx + oz * dz) * iR2 + oy * dy * iH2), Cq = (ox * ox + oz * oz) * iR2 + oy * oy * iH2 - 1, q = Bq * Bq - 4 * A * Cq;
if (q > 0) { const tw = (-Bq + M.sqrt(q)) / (2 * A); if (tw > 0 && t > tw) { t = tw; kind = 2; } } }
if (dy < 0) { const tf = (Yf - py) / dy; if (tf > 0 && tf < t) { t = tf; kind = 3; } }
if (dy < 0 && py > TY) { const tt = (TY - py) / dy, X = px + dx * tt, Z = pz + dz * tt, r = M.hypot(X, Z - TZ0), an = M.atan2(X, TZ0 - Z); if (tt > 0 && tt < t && r > TR0 && r < TR1 && M.abs(an) < 0.95) { t = tt; kind = 4; } }
if (dy < 0) { const tq = (TY + 0.17 - py) / dy, qx = px + dx * tq - 1.07, qz = pz + dz * tq - 2.53; if (tq > 0 && qx * qx + qz * qz < 0.6) for (let k = 0; k < 3; k++) { // the candles: wax sticks on the table, wicks dark
const [ccx, ccz] = cand[k], hc = [0.26, 0.34, 0.22][k], ox = px - ccx, oz = pz - ccz, A = dx * dx + dz * dz, Bq = 2 * (ox * dx + oz * dz), Cq = ox * ox + oz * oz - 0.04 * 0.04, q = Bq * Bq - 4 * A * Cq;
let tc = 1e9; if (q > 0) { const t0 = (-Bq - M.sqrt(q)) / (2 * A), Y = py + dy * t0; if (t0 > 0 && Y > TY && Y < TY + hc) tc = t0; }
if (dy < 0) { const t1 = (TY + hc - py) / dy, X = px + dx * t1, Z = pz + dz * t1; if (t1 > 0 && t1 < tc && M.hypot(X - ccx, Z - ccz) < 0.04) tc = t1; }
if (tc < t) { t = tc; kind = 7; }
} }
let tex = null; if (dz > 1e-3) { const ta = (AZ - pz) / dz; if (ta > 0 && ta < t) { const X = px + dx * ta, Y = py + dy * ta, tx = M.floor(AT.ax + (X - AX) / AR * AT.ar), ty = M.floor(AT.ay - (Y - AY) / AR * AT.ar); if (tx >= 0 && ty >= 0 && tx < W && ty < H && AT.d[ty * W + tx]) { t = ta; kind = 5; tex = AT.d[ty * W + tx]; } } }
let gal = wizard_galHit(px, py, pz, dx, dy, dz, Zc, RR, t), tel = null;
if (gal) { t = gal[0]; kind = 8; tex = null; }
const near = (qx, qy, qz, r) => { const wx = qx - px, wy = qy - py, wz = qz - pz, dd = dx * dx + dy * dy + dz * dz, k = (wx * dx + wy * dy + wz * dz) / dd; if (k < 0) return wx * wx + wy * wy + wz * wz < r * r; const ex = wx - dx * k, ey = wy - dy * k, ez = wz - dz * k; return ex * ex + ey * ey + ez * ez < r * r; };
if (near(TL.m[0], (TL.m[1] + Yf) / 2 + 0.6, TL.m[2], 2.6)) { const h1 = wizard_cylHit(px, py, pz, dx, dy, dz, TL.e, TL.ax, TL.L, 0.2, t); if (h1) { t = h1[0]; kind = 9; tex = null; tel = [h1[1] / TL.L, h1[2], h1[3], h1[4]]; }
const h2 = wizard_cylHit(px, py, pz, dx, dy, dz, PIER, [0, 1, 0], TL.m[1] - Yf, 0.13, t); if (h2) { t = h2[0]; kind = 9; tex = null; tel = [-1, h2[2], h2[3], h2[4]]; } }
if ((() => { const wx = SX - px, wz = SZ - pz, dd = dx * dx + dz * dz, k = M.max(0, (wx * dx + wz * dz) / dd), ex = wx - dx * k, ez = wz - dz * k; return ex * ex + ez * ez < 0.7; })()) { const h3 = wizard_cylHit(px, py, pz, dx, dy, dz, [SX, Yf, SZ], [0, 1, 0], wizard_GAL[2] + 0.3 - Yf, 0.07, t); if (h3) { t = h3[0]; kind = 10; tex = null; tel = [h3[2], h3[4]]; }
if (M.abs(dy) > 1e-4) for (let k = 0; k < SN; k++) { const Yk = Yf + (k + 1) * SRISE, tt = (Yk - py) / dy; if (tt <= 1e-4 || tt >= t) continue;
const qx = px + dx * tt - SX, qz = pz + dz * tt - SZ, r = M.hypot(qx, qz); if (r < 0.07 || r > 0.8) continue;
const an = ((M.atan2(qx, qz) - (1.2 + k * 0.47)) % (2 * M.PI) + 4 * M.PI) % (2 * M.PI); if (an > 0.5) continue;
t = tt; kind = 11; tex = null; tel = [dy < 0 ? 1 : -1, r]; } }
const X = px + dx * t, Y = py + dy * t, Z = pz + dz * t;
let ramp = R.stone, alb = 1, cool = 0, c = null, wick = false;
if (kind === 1) { const phi = M.atan2(X, Z - Zc); nx = -X / RR; nz = -(Z - Zc) / RR; const w = wizard_wallThing(G0, phi, Y, x, y); if (w) { ramp = w[0]; alb = w[1]; } else { const crs = M.floor((Y - Yf) / 0.36), bx = phi * RR / 0.72 + (crs & 1) * 0.5; alb = 0.85 + 0.15 * wizard_hash(M.floor(bx), crs, 5); if ((Y - Yf) / 0.36 - crs < 0.09 || bx - M.floor(bx) < 0.05) alb = 0.5; } if (Y > Ys - 0.3) { ramp = R.wood; alb = 1.1; } }
else if (kind === 2) { const phi = M.atan2(X, Z - Zc), el = M.asin(wizard_cl((Y - Ys) / Hd, -1, 1)), ds = M.abs(phi - Rm.phiS) * RR * M.max(0.08, M.cos(el)); nx = -X * iR2; ny = -(Y - Ys) * iH2; nz = -(Z - Zc) * iR2; const l = M.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
const tk = wizard_track(el, phi * RR, Hd);
if (tk) { ramp = tk[0]; alb = tk[1]; }
else if (ds < Rm.sw && el > 0.075) c = wizard_skyFly(sky, x, y); else { ramp = R.wood; const rb = M.abs(((phi + M.PI) / (2 * M.PI) * 24) % 1 - 0.5); alb = rb > 0.4 ? 1.3 : 0.75 + 0.1 * wizard_hash(M.floor(phi * 60), M.floor(el * 20), 4); if (ds < Rm.sw + 0.12) alb = 1.4; cool = 0.2; } }
else if (kind === 3) { ny = 1; const gx = X / 0.8 + (M.floor(Z / 0.8) & 1) * 0.5, gz = Z / 0.8; alb = 0.8 + 0.15 * wizard_hash(M.floor(gx), M.floor(gz), 9); if (gx - M.floor(gx) < 0.06 || gz - M.floor(gz) < 0.06) alb = 0.45; if (M.abs(X - 0.15) < 0.035) { ramp = R.bronze; alb = 0.9; }
const rr0 = M.hypot(X, Z - Zc), ra = M.atan2(X, Z - Zc); if (M.abs(rr0 - 2.3) < 0.04 || M.abs(rr0 - 2.75) < 0.04 || (rr0 > 2.3 && rr0 < 2.75 && M.abs(((ra / (M.PI / 6)) % 1 + 1) % 1 - 0.5) > 0.47)) { ramp = R.bronze; alb = 0.95; } } // a zodiac ring inlaid in the floor
else if (kind === 4) { ny = 1; const r = M.hypot(X, Z - TZ0), an = M.atan2(X, TZ0 - Z); ramp = R.wood; alb = r > TR1 - 0.06 || r < TR0 + 0.05 ? 1.35 : 0.9 + 0.08 * wizard_hash(M.floor(an * 30), 0, 61);
if ((an > -0.6 && an < -0.18 && r < 3.95 && r > 3.2) || (an > -0.12 && an < 0.08 && r < 3.9 && r > 3.3) || (an > 0.4 && an < 0.6 && r < 3.7 && r > 3.25)) { ramp = R.parch; alb = 0.9 + (wizard_hash(M.floor(X * 40), M.floor(Z * 40), 62) < 0.05 ? 0.4 : 0); } // charts
for (const [cxx, czz] of cand) { const dc = M.hypot(X - cxx, Z - czz); if (dc < 0.05) { ramp = R.wax; alb = dc < 0.035 ? 1.2 : 0.8; if (dc < 0.012) wick = true; } } }
else if (kind === 5) nz = -1;
else if (kind === 8) { ramp = gal[7]; alb = gal[8]; nx = gal[4]; ny = gal[5]; nz = gal[6]; }
else if (kind === 9) { ramp = R.bronze; nx = tel[1]; ny = tel[2]; nz = tel[3]; const h = tel[0]; if (h < 0) { ramp = R.iron; alb = 0.8; } else { alb = M.abs(h - 0.18) < 0.012 || M.abs(h - 0.48) < 0.03 || M.abs(h - 0.7) < 0.012 ? 1.35 : h > 0.87 ? 0.7 : 1.05; if (h > 0.87) ramp = R.wood; } }
else if (kind === 10) { ramp = R.iron; nx = tel[0]; nz = tel[1]; alb = 0.9; }
else if (kind === 11) { ramp = R.iron; ny = tel[0]; alb = tel[1] > 0.74 ? 1.25 : 0.85; }
else if (kind === 7) { ramp = R.wax; ny = 0.6; nz = -0.6; alb = 1.1; const X7 = px + dx * t, Z7 = pz + dz * t, Y7 = py + dy * t; for (let k = 0; k < 3; k++) if (M.hypot(X7 - cand[k][0], Z7 - cand[k][1]) < 0.012 && Y7 > TY + [0.26, 0.34, 0.22][k] - 0.005) wick = true; }
if (!c) {
if (kind === 0) c = '#05040a';
else if (wick) c = '#1a120c';
else {
const lo = 0.3 * wizard_facing(kind, nx, ny, nz, -0.25, 0.9, 0.35, 1); // moonlight from the slot
const Mx = LT[0] - X, My = LT[1] - Y, Mz = LT[2] - Z, m2 = Mx * Mx + My * My + Mz * Mz, ll = 1.5 * wizard_facing(kind, nx, ny, nz, Mx, My, Mz, M.sqrt(m2) || 1) / (1 + m2 / 24);
let lc = 0; if (nlit) { const Cx = 1.07 - X, Cy = -0.2 - Y, Cz = 2.53 - Z, c2 = Cx * Cx + Cy * Cy + Cz * Cz; if (c2 < 16) lc = 0.6 * nlit * wizard_facing(kind, nx, ny, nz, Cx, Cy, Cz, M.sqrt(c2) || 1) / (1 + c2 / 2.2); }
const val = (0.2 + lo + ll + lc) * alb;
c = tex ? wizard_mix('#05040a', tex, wizard_cl(0.42 + (lo + ll + lc) * 0.9)) : wizard_q(ramp, wizard_cl(1 - M.exp(-1.7 * val)), x, y, 0.5);
if (lo > 0.1) c = wizard_mix(c, wizard_C.cool, wizard_cl(lo * 0.4, 0, 0.18));
if (ll + lc > 0.1) c = wizard_mix(c, '#ffb060', wizard_cl((ll + lc) * 0.4, 0, 0.3));
if (cool) c = wizard_mix(c, wizard_C.cool, 0.12);
}
}
D[y * W + x] = c;
}
for (let k = 0; k < nlit; k++) {
const rx = cand[k][0] - px, ry = TY + CH[k] + 0.02 - py, rz = cand[k][1] - pz, zf = rx * fw[0] + ry * fw[1] + rz * fw[2]; if (zf < 0.2) continue;
const sx = cx + f * (rx * rt[0] + ry * rt[1] + rz * rt[2]) / zf, sy = vy - f * (rx * up[0] + ry * up[1] + rz * up[2]) / zf, fresh = false;
wizard_glow(out, sx, sy - 1, (fresh ? 16 : 10) + 30 / zf, '#ffb060', fresh ? 0.55 : 0.38);
const hgt = M.max(4, M.round(0.16 * f / zf)) + (fresh ? 2 : 0), X0 = M.round(sx);
for (let j = 0; j < hgt; j++) { const y = M.round(sy) - j, w = j < hgt * 0.6 ? 1 : 0; if (y < 0 || y >= H) continue;
for (let i = -w; i <= w; i++) { const x = X0 + i; if (x < 0 || x >= W) continue; D[y * W + x] = i === 0 && j < hgt - 1 ? (j < 2 ? '#fff6d8' : '#ffd890') : '#ff9a40'; } }
}
L = { d: D };
if (wizard_DRS.size > 80) wizard_DRS.clear();
wizard_DRS.set(key, L);
return L;
};
const wizard_FLC = new Map();
const wizard_flashOf = function (W, H) {
let F = wizard_FLC.get(W * 1000 + H); if (F) return F;
const M = wizard_M, R0 = W * 0.55; F = { a: new Float32Array(W * H), c: new Array(W * H) };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const r = M.hypot(x - W / 2, (y - H * 0.55) * 1.6) / R0, i = y * W + x;
F.a[i] = 0.75 * M.max(0, 1 - r * r * 0.7);
F.c[i] = wizard_mix(wizard_mix('#a6f2e6', '#ffd890', M.round(wizard_cl((y / H - 0.25) * 2) * 8) / 8), '#fff0c0', M.round(wizard_cl(1 - r * 1.5) * 8) / 8);
}
wizard_FLC.set(W * 1000 + H, F);
return F;
};
const wizard_LIFT = (AT) => ({ view: 'back', dx: AT.dx, staff: [AT.A - 4, 42, 0], ride: 1, hem: 5, ph: 0, flat: 1, orb: 0, candle: 1 });
const wizard_diveFrame = function (W, H, t, u) {
const M = wizard_M, out = Layer(W, H), d = out.d, us = wizard_GAP + M.min(M.floor((u - wizard_GAP) / wizard_DSTEP), M.floor((wizard_IN - 1 - wizard_GAP) / wizard_DSTEP)) * wizard_DSTEP;
const sd = wizard_dropStep(W, H, us).d; for (let i = 0; i < d.length; i++) d[i] = sd[i];
const k = (u - wizard_GAP) / 130;
if (k < 1) { // the shutters' edges, flung out past both sides
const e = M.round(W * (0.3 - 0.36 * k * k)), R = wizard_R;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const dd = x < W / 2 ? e - x : x - (W - 1 - e); if (dd < 0) continue;
d[y * W + x] = dd < 2 ? wizard_mix(wizard_q(R.wood, 0.75, x, y, 0.4), '#ffcf80', 0.5) : wizard_q(R.wood, wizard_cl(0.28 + 0.06 * M.sin(y * 0.8)), x, y, 0.4);
}
}
if (u < wizard_GAP + 160) { // the gap's light flashing over us: teal from the dome, gold from the room below
const kf = 1 - (u - wizard_GAP) / 160, FL = wizard_flashOf(W, H);
for (let i = 0; i < d.length; i++) { const ab = FL.a[i]; if (!ab) continue; const a = M.floor(kf * ab * 6 + wizard_bay(i % W, (i / W) | 0) * 0.999) / 6; if (a > 0) d[i] = wizard_mix(d[i], FL.c[i], a); }
}
if (u < wizard_GAP + 300) { // the rush: streaks from where we are diving
const s = 1 - (u - wizard_GAP) / 300;
for (let j = 0; j < 30; j++) {
const a = wizard_hash(j, 1, 711) * M.PI * 2, r0 = 20 + ((u * 0.25 + wizard_hash(j, 2, 712) * 200) % 200), L = 6 + r0 * 0.12;
for (let q = 0; q < L; q++) { const x = M.round(W / 2 + M.cos(a) * (r0 + q)), y = M.round(H / 2 + M.sin(a) * (r0 + q) * 0.6); if (x < 0 || y < 0 || x >= W || y >= H) continue; d[y * W + x] = wizard_mix(d[y * W + x], j % 3 ? '#d8e4ff' : '#ffe0a0', 0.5 * s * (1 - q / L)); }
}
}
const lk = wizard_cl((u - 5800) / 150), le = lk * lk * (3 - 2 * lk);
wizard_fgBroomDraw(out, W, H, u, 0.75, 1, M.round(lk * lk * 80)); // first person falling away as we rise out of his head
if (lk > 0) { // his hat's crown, then his shoulders and the broom's handle come up into the bottom of the view
const AT = wizard_at(W, H), Sp = wizard_sprite(W, H, wizard_LIFT(AT)), rise = M.round(le * 62), ox = M.round(W / 2 - 4 - (AT.A + 2)), oy = H - rise - Sp.y0;
wizard_broom(d, W, H, [W / 2 + 14, H - rise + 46], [W / 2 + 30, H + 30], [W / 2 + 36, H + 50], 6, 0.8, 1);
wizard_putOff(d, W, H, Sp, ox, oy, 0);
}
return out;
};
const wizard_E = { fly: 2000, dive: 2950, pull: 4300, vanish: 4700, summon: 5650 }, wizard_SHIFT = 820;
const wizard_TALL = 72, wizard_RTOP = new Map();
const wizard_roomTop = function (W, H, L) {
const key = W + 'x' + H + '|' + wizard_lkey(L); let T = wizard_RTOP.get(key); if (T) return T;
const G = wizard_lightG(W, H, L), Gt = Object.assign({}, G, { H: wizard_TALL, vy: G.vy + wizard_TALL, yoff: wizard_TALL });
T = wizard_room(Gt).d; wizard_RTOP.set(key, T);
return T;
};
const wizard_RIDE = new Map();
const wizard_riderSp = function (pose) {
let S = wizard_RIDE.get(pose); if (S) return S;
const M = wizard_M, R = wizard_R, V = wizard_V, w = 120, h = 96, ax = 62, ay = 58, out = Layer(w, h);
const Q = { dive: { pt: 0.38, ln: 0.25, up: 0, mt: 1, kn: 0 }, curve: { pt: 0.04, ln: 0.12, up: 0, mt: 0, kn: 0 }, flare: { pt: -0.42, ln: -0.3, up: 0, mt: 2, kn: 1 }, step: { pt: -0.08, ln: -0.08, up: 9, mt: 3, kn: 2 } }[pose];
const rot = (x, y, a) => [x * M.cos(a) - y * M.sin(a), x * M.sin(a) + y * M.cos(a)];
const P = (pts, lean = 0, dy = 0) => pts.map(([x, y]) => { let [X, Y] = lean ? rot(x, y + dy, lean) : [x, y + dy]; [X, Y] = rot(X, Y, Q.pt); return [X + ax, Y + ay]; });
const part = (poly, ramp, base, hi = 0.18, lo = 0.14, fn) => wizard_fill(poly, (x, y) => {
if (x < 0 || y < 0 || x >= w || y >= h) return;
const top = !wizard_pip(poly, x + 0.5, y - 0.5), bot = !wizard_pip(poly, x + 0.5, y + 1.5);
let v = base + (top ? hi : 0) - (bot ? lo : 0); if (fn) { const r = fn(x, y, top, bot); if (r === null) return; if (typeof r === 'string') { out.p(x, y, r); return; } v += r; }
out.p(x, y, wizard_q(ramp, wizard_cl(v), x, y, 0.3));
});
const up = Q.up, ln = Q.ln;
const B0 = [-15, 3], Tp = [50, -3];
for (let j = 0; j < 11; j++) { const o = (j / 10 - 0.5) * 2, pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([B0[0] - 27 * q, B0[1] + 3 * q + o * (1.5 + 7 * q * q) + 1.2 * M.sin(j * 2.1 + q * 3)]);
const pp = P(pts); for (let k = 0; k + 1 < pp.length; k++) for (let t = 0; t < 1; t += 0.34) { const x = M.floor(pp[k][0] + (pp[k + 1][0] - pp[k][0]) * t), y = M.floor(pp[k][1] + (pp[k + 1][1] - pp[k][1]) * t); out.p(x, y, wizard_q(R.straw, wizard_cl(0.78 - 0.32 * (o * 0.5 + 0.5) - (j % 3 ? 0 : 0.1) - k * 0.008), x, y, 0.3)); } }
part(P([[-17, -0.8], [-12, -0.8], [-12, 6.5], [-17, 6.8]]), R.bronze, 0.62, 0.25, 0.25, (x) => (x & 1) ? -0.12 : 0);
part(P([[-12, 0.2], [Tp[0], Tp[1] - 1.1], [Tp[0], Tp[1] + 1.1], [-12, 3.6]]), R.wood, 0.55, 0.22, 0.25);
part(P([[Tp[0] - 7, Tp[1] - 1.6], [Tp[0] - 4, Tp[1] - 1.6], [Tp[0] - 4, Tp[1] + 1.6], [Tp[0] - 7, Tp[1] + 1.6]]), R.bronze, 0.7, 0.2, 0.25);
const mt = [[[8, -24], [-4, -26], [-24, -21], [-42, -12], [-50, -3], [-38, -4], [-24, -6], [-8, -6]],
[[8, -24], [-4, -27], [-20, -32], [-38, -34], [-48, -28], [-36, -22], [-22, -14], [-8, -8]],
[[6, -24], [-2, -28], [-10, -40], [-22, -44], [-30, -36], [-24, -24], [-16, -12], [-8, -4]],
[[4, -22], [-4, -24], [-14, -18], [-22, -6], [-20, 6], [-12, 6], [-8, 0], [-4, -4]]][Q.mt];
const mp = P(mt, ln, -up);
part(mp, R.mantle, 0.42, 0.14, 0.16, (x, y, top, bot) => (top || bot || !wizard_pip(mp, x - 0.5, y + 0.5) || !wizard_pip(mp, x + 1.5, y + 0.5)) ? wizard_q(R.gold, 0.5, x, y, 0.3) : ((x + y * 2) % 9 === 0 ? -0.1 : 0));
part(P(Q.kn === 2 ? [[0, 6], [5, 6], [6, 14], [0, 14]] : [[3, 7], [8, 7], [9, 12], [3, 12]]), R.leather, 0.18, 0.1, 0.05);
const kneeP = Q.kn === 1 ? [16, 8] : Q.kn === 2 ? [10, 10] : [14, 3], ank = Q.kn === 1 ? [17, 18] : Q.kn === 2 ? [7, 22 - up * 0.2] : [11, 13];
part(P([[-7, 0], [6, 0], [kneeP[0] + 2, kneeP[1] - 3], [kneeP[0] + 2, kneeP[1] + 3], [ank[0] + 3, ank[1] - 2], [ank[0] - 2, ank[1] - 2], [kneeP[0] - 4, kneeP[1] + 4], [-6, 6]], 0, -up * 0.6), R.robe, 0.36, 0.2, 0.14, (x, y) => ((x * 3 + y) % 7 === 0 ? -0.08 : 0));
part(P([[ank[0] - 3, ank[1] - 2], [ank[0] + 2, ank[1] - 2], [ank[0] + 7, ank[1] + 2], [ank[0] + 7, ank[1] + 4], [ank[0] - 3, ank[1] + 4]], 0, -up * 0.6), R.leather, 0.3, 0.18, 0.1);
const body = P([[-6, 0], [9, 1], [13, -13], [11, -23], [1, -25], [-6, -14]], ln, -up);
part(body, R.robe, 0.4, 0.18, 0.12, (x, y) => ((x + y) % 11 === 0 ? -0.1 : 0));
part(P([[11, -22], [5, -26], [-3, -25], [-5, -19], [3, -18]], ln, -up), R.mantle, 0.46, 0.2, 0.1);
part(P([[16, -27], [12, -32], [6, -32], [-6, -27], [-14, -22], [-6, -22], [4, -23]], ln, -up), V.hair, 0.6, 0.18, 0.2, (x, y) => ((x * 2 + y) % 5 === 0 ? -0.14 : 0));
const hd = P([[18, -36], [20, -31], [21.5, -29], [19, -27], [14, -26], [9, -29], [9, -35], [13, -38]], ln, -up);
part(hd, V.skin, 0.5, 0.18, 0.18, (x) => x < hd.reduce((a, p) => a + p[0], 0) / hd.length + 1 ? null : 0);
part(P([[15, -37], [10, -36], [8, -30], [11, -26], [14, -30]], ln, -up), V.hair, 0.55, 0.2, 0.15);
const br = P([[-6, -36.5], [6, -39], [24, -38.5], [29, -36.5], [22, -34.5], [4, -34.5]], ln, -up);
part(br, R.hat, 0.36, 0.2, 0.22, (x, y, top, bot) => bot ? wizard_mix(wizard_q(R.hat, 0.5, x, y, 0.3), '#5ec4b8', 0.25) : 0);
const cr = P([[4, -38.5], [17, -38.5], [14, -45], [6, -50], [-4, -53], [-10, -51], [-2, -47], [5, -42]], ln, -up);
part(cr, R.hat, 0.4, 0.2, 0.12, (x, y) => ((x + y) % 13 === 0 ? -0.1 : 0));
part(P([[4, -38.6], [17, -38.6], [16.5, -40.2], [4.5, -40.2]], ln, -up), R.leather, 0.32, 0.2, 0.1);
{ const [sx, sy] = P([[9, -45]], ln, -up)[0]; for (const [i, j, c] of [[0, 0, '#f0d080'], [-1, 0, '#b88a30'], [1, 0, '#b88a30'], [0, -1, '#b88a30'], [0, 1, '#b88a30']]) out.p(M.floor(sx) + i, M.floor(sy) + j, c); }
const hand = Q.kn === 2 ? [26, -10] : [27, -3];
part(P([[11, -22], [6, -20], [12, -12], [hand[0] - 6, hand[1] + 1], [hand[0] - 3, hand[1] - 4], [16, -16]], ln, -up), R.robe, 0.46, 0.18, 0.14);
part(P([[hand[0] - 6, hand[1] + 1], [hand[0] - 3, hand[1] - 4], [hand[0] - 1.5, hand[1] - 3], [hand[0] - 4.5, hand[1] + 2]], ln, -up), R.gold, 0.5, 0.2, 0.15);
part(P([[hand[0] - 3, hand[1] - 3], [hand[0] + 2, hand[1] - 3.5], [hand[0] + 3, hand[1] + 1], [hand[0] - 2, hand[1] + 2]], ln, -up), V.skin, 0.55, 0.15, 0.2);
out.outlineSel(0.7, wizard_C.ink);
const fd = new Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) fd[j * w + w - 1 - i] = out.d[j * w + i]; // flying to the left
S = { d: fd, w, h, ax: w - 1 - ax, ay };
wizard_RIDE.set(pose, S);
return S;
};
const wizard_SW = [[3050, 112, -86, 'dive'], [3230, 92, -58, 'dive'], [3400, 64, -32, 'curve'], [3560, 36, -14, 'curve'], [3680, 14, -7, 'flare'], [3760, 2, -2, 'step']];
const wizard_TDOWN = 3790; // his feet on the floor
const wizard_sw = function (u) {
const K = wizard_SW, M = wizard_M; let i = 0; while (i + 2 < K.length && u >= K[i + 1][0]) i++;
const a = K[M.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[M.min(K.length - 1, i + 2)], s = wizard_cl((u - b[0]) / (c[0] - b[0]));
const cr = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * s + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * s * s + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * s * s * s);
let pose = b[3]; for (const k of K) if (u >= k[0]) pose = k[3];
return [cr(1), cr(2), pose];
};
const wizard_tilt = (u) => { const e = wizard_cl((u - 3050) / 1000); return wizard_M.round(wizard_TALL * e * e * (3 - 2 * e)); };
const wizard_broom = function (d, W, H, T, Bd, E, sp, lv, part, dv = 0, seed = 0) {
const M = wizard_M, R = wizard_R, put = (x, y, c, s) => {
x = M.round(x); y = M.round(y); if (x < 0 || y < 0 || x >= W || y >= H) return;
if (dv > 0) { const th = s + 0.22 * wizard_hash(x, y, 77 + seed); if (th < dv * 1.25) return; if (th < dv * 1.25 + 0.07) c = th < dv * 1.25 + 0.035 ? '#e8fff8' : wizard_mix(c, '#6fe0d0', 0.7); }
d[y * W + x] = c;
};
const hx = Bd[0] - T[0], hy = Bd[1] - T[1], hl = M.hypot(hx, hy), ux = hx / hl, uy = hy / hl, nx = -uy, ny = ux;
if (part & 1) for (let q = 0; q <= hl; q += 0.5) { // the handle: thicker toward us
const k = q / hl, w = (0.9 + 1.3 * k) * (part === 3 ? 0.75 : 1), off = 0.9 * M.sin(k * 5.3 + 0.4), cx = T[0] + ux * q + nx * off, cy = T[1] + uy * q + ny * off;
for (let j = -w; j <= w + 0.01; j += 0.5) {
const top = j < -w * 0.3, v = (top ? 0.72 : j > w * 0.4 ? 0.3 : 0.52) * lv + (M.abs(k - 0.36) < 0.015 ? -0.12 : 0);
put(cx + nx * j, cy + ny * j, wizard_q(R.wood, wizard_cl(v + 0.2), M.round(cx), M.round(cy + j), 0.3), k * 0.8);
}
}
if (part & 2) { // the head: twigs fanning from the binding, light along the top, dark under; the brass wrap and cord
const ex = E[0] - Bd[0], ey = E[1] - Bd[1], el = M.hypot(ex, ey), vx = ex / el, vy = ey / el, mx = -vy, my = vx;
for (let j = 0; j < 13; j++) {
const o = (j / 12 - 0.5) * 2, bend = 0.8 * M.sin(j * 2.3 + seed), len = el * (0.86 + 0.14 * wizard_hash(j, 3, 71 + seed));
for (let q = 0; q <= len; q += 0.5) {
const k = q / el, w = sp * (0.32 + 0.68 * k * k) * o + bend * k, x = Bd[0] + vx * q + mx * w, y = Bd[1] + vy * q + my * w;
const v = (0.62 - 0.36 * (o * (my > 0 ? 1 : -1) * 0.5 + 0.5) - (j % 3 === 0 ? 0.1 : 0)) * lv * (k > 0.9 ? 0.8 : 1);
put(x, y, wizard_q(R.straw, wizard_cl(v + 0.22), M.round(x), M.round(y), 0.3), 0.8 + 0.2 * k);
}
}
for (let q = 0; q < 3.5; q += 0.5) for (let j = -sp * 0.4 - 0.6; j <= sp * 0.4 + 0.6; j += 0.5) {
const x = Bd[0] + vx * q + mx * j, y = Bd[1] + vy * q + my * j, cord = q > 2.5;
put(x, y, cord ? wizard_q(R.leather, 0.3 * lv + 0.1, M.round(x), M.round(y), 0.3) : wizard_q(R.bronze, wizard_cl((j < 0 ? 0.75 : 0.4) * lv + 0.15), M.round(x), M.round(y), 0.3), 0.8);
}
}
};
const wizard_PB = new Map();
const wizard_pb = function (W, H) {
const key = W * 1000 + H; let P = wizard_PB.get(key); if (P) return P;
const M = wizard_M, rr = rnd(5151), AT = wizard_at(W, H), G0 = wizard_G0(W, H), fy = G0.fy, F = wizard_hand(W, H);
const land = [], motes = [], gather = [];
for (let i = 0; i < 38; i++) { const sd = rr() < 0.5 ? -1 : 1, x = AT.A + sd * (5 + rr() * 18); land.push(x, 93 + fy * 0 - rr() * 3, sd * (10 + rr() * 30), -(5 + rr() * 12), 18, wizard_TDOWN + rr() * 70, 400 + rr() * 520, rr() < 0.5 ? '#8a8476' : '#6d685e', 0.55); }
const B = wizard_hoverAt(F, 0);
for (let i = 0; i < 90; i++) {
const s = rr(), onHead = s > 0.62, x = B.T[0] + (B.E[0] - B.T[0]) * s + (onHead ? (rr() - 0.5) * 8 : 0), y = B.T[1] + (B.E[1] - B.T[1]) * s + (rr() - 0.5) * (onHead ? 9 : 2);
motes.push(x, y, (rr() - 0.5) * 14, -(10 + rr() * 24), -8, wizard_E.pull + 120 + s * 260 + rr() * 60, 500 + rr() * 600, rr() < 0.3 ? '#e8fff8' : rr() < 0.5 ? '#9ff0e2' : '#4fbfb0', 0.85);
}
for (let i = 0; i < 46; i++) {
const a = rr() * M.PI * 2, r = 18 + rr() * 26, life = 220 + rr() * 140, st = wizard_E.vanish + 30 + rr() * 200;
gather.push(F[0] + M.cos(a) * r, F[1] + M.sin(a) * r, -M.cos(a) * r / life * 1000, -M.sin(a) * r / life * 1000, 0, st, life, rr() < 0.4 ? '#e8fff8' : '#6fe0d0', 0.9);
}
P = { land, motes, gather };
wizard_PB.set(key, P);
return P;
};
const wizard_hand = function (W, H) {
const AT = wizard_at(W, H), G0 = wizard_G0(W, H), [sx, sy, sa] = AT.planted;
return [sx + wizard_M.sin(sa) * 21.5 + 0.5, sy + wizard_M.cos(sa) * 21.5 + G0.fy + 0.5];
};
const wizard_hoverAt = function (F, bob) { return { T: [F[0] - 30, F[1] - 13 + bob], Bd: [F[0] + 6, F[1] + 9 + bob], E: [F[0] + 13, F[1] + 22 + bob] }; };
const wizard_revSp = function (Sp, rho) {
if (rho >= 2) return Sp;
Sp._rev = Sp._rev || new Map(); let R = Sp._rev.get(rho); if (R) return R;
const M = wizard_M, { x0, y0, w, h, m } = Sp, W = Sp.W, ox = Sp.ox + 0.5, oy = Sp.oy + 0.5, dx = M.sin(Sp.sa), dy = M.cos(Sp.sa), Fx = ox + dx * 21.5, Fy = oy + dy * 21.5;
const sh = M.min(1, rho), hv = M.max(0, rho - 1);
const state = (X, Y) => { // 0 hidden, 1 shown, 2 its lit edge
const dh = M.hypot(X + 0.5 - ox, Y + 0.5 - oy);
if (dh < 11) { if (hv <= 0) return 0; const an = ((M.atan2(X + 0.5 - ox, Y + 0.5 - oy) + 2 * M.PI) % (2 * M.PI)) / (2 * M.PI); return an < hv - 0.08 ? 1 : an < hv ? 2 : 0; }
const s = (X + 0.5 - Fx) * dx + (Y + 0.5 - Fy) * dy, reach = s < 0 ? sh * 13 : sh * 82, a = M.abs(s);
return a < reach - 2 ? 1 : a < reach ? 2 : 0;
};
const d = Sp.d.slice();
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
const mm = m[y * w + x]; if (mm !== 2 && mm !== 4) continue;
const st = state(x + x0, y + y0); if (st === 0) d[y * w + x] = null; else if (st === 2) d[y * w + x] = mm === 4 ? '#6fe0d0' : '#e8fff8';
}
const f60 = []; for (let k = 0; k < Sp.f60.length; k += 2) { const i = Sp.f60[k], st = state(i % W, (i / W) | 0); if (st) f60.push(i, st === 2 ? '#e8fff8' : Sp.f60[k + 1]); }
const veins = []; for (let k = 0; k < Sp.veins.length; k += 3) { const i = Sp.veins[k]; if (state(i % W, (i / W) | 0) === 1) veins.push(i, Sp.veins[k + 1], Sp.veins[k + 2]); }
R = Object.assign({}, Sp, { d, f60, veins });
Sp._rev.set(rho, R);
return R;
};
const wizard_pullF = function (W, H, t, u) {
const M = wizard_M, AT = wizard_at(W, H), G0 = wizard_G0(W, H), I = wizard_idle(t), PB = wizard_pb(W, H), F = wizard_hand(W, H), E = wizard_E;
const rete = I.rete - 0.52, planted = AT.planted;
let P, Sp = null, off = null, shear = 0, under = null, over = null, extra = null, L = { orb: 0, amb: 3, candle: 1.3 }, orb = { orb: 0, orbR: 0 }, vein = { lv: 1, reach: -1, pulse: -99 }, smoke = 0;
const cand = u < wizard_TDOWN ? [1, 1, 1] : u < wizard_TDOWN + 70 ? [0.5, 0.5, 0.5] : u < wizard_TDOWN + 140 ? [0.75, 0.75, 0.75] : [1, 1, 1];
if (u < wizard_TDOWN) { // on the broom: drawn over the tall room (wizard_putRider)
Sp = wizard_NOSP;
} else {
const ud = u - wizard_TDOWN, hem = ud < 110 ? 4 : ud < 240 ? 2 : 0, bob = hem;
const K0 = 5400, ko = u < K0 ? 0 : u < K0 + 60 ? 1 : u < K0 + 120 ? 2 : u < K0 + 200 ? 3 : 4;
const lvl = [0, 0.5, 0.5, 1, 1][ko];
P = { view: 'back', dx: AT.dx, staff: planted, hem, bob, head: 0, candle: 1 };
if (ko < 2) P.orb = 0;
L = ko >= 3 ? {} : { orb: lvl, amb: [3, 2, 2][ko], candle: [1.3, 1.15, 1.15][ko] };
const rho = u < 4950 ? 0 : u < 5250 ? M.round((u - 4950) / 300 * 10) / 10 : u < 5400 ? 1 + M.round((u - 5250) / 150 * 10) / 10 : 2;
Sp = wizard_revSp(wizard_sprite(W, H, P), rho);
orb = { orb: [0, 0.4, 0.8, 1.15, 1][ko], orbR: [0, 0.3, 0.6, 1, 1][ko] };
vein = { lv: 1, reach: u < K0 + 40 ? -1 : u < 5650 ? (u - K0 - 40) / 210 * 70 : Infinity, pulse: -99 };
smoke = ko >= 3 ? 0.55 * M.min(1, (u - K0 - 120) / 400) : 0;
const bobB = M.round(M.sin((u - wizard_TDOWN) / 260) * 1.2), B = wizard_hoverAt(F, bobB + (ud < 110 ? 2 : 0));
const dv = u < E.pull + 120 ? 0 : M.min(1.01, (u - E.pull - 120) / 300);
if (u < E.vanish) under = (G, d) => wizard_broom(d, W, H, B.T, B.Bd, B.E, 6.5, 0.9, 3, dv, 3);
extra = (G, d) => {
if (u >= E.vanish - 20 && u < K0 + 40) { // light at his hand, gathering, then running along the staff as it forms
const k = wizard_cl((u - E.vanish) / 250) * (u > 5300 ? M.max(0, 1 - (u - 5300) / 140) : 1);
if (k > 0) wizard_glow({ d, w: W, h: H }, F[0], F[1], 4 + 9 * k, '#a6f2e6', 0.5 * k);
}
if (u >= K0 - 30 && u < K0 + 60) { const i = M.round(Sp.oy) * W + M.round(Sp.ox), on = (u / 30 | 0) % 2; d[i] = on ? '#ffffff' : '#c6f3ea'; if (on) for (const j of [i - 1, i + 1, i - W, i + W]) d[j] = wizard_mix(d[j], '#6ed8cc', 0.7); }
wizard_parts(d, W, H, PB.motes, u, null);
wizard_parts(d, W, H, PB.gather, u, null);
};
}
return {
L, P, Sp, off, shear, rete, flare: 0, breath: 0, blink: 0, cand, lamp: 1, sph: I.sph, orb, vein, smoke, noQuiet: 1,
under: (G, d, S) => { if (under) under(G, d, S); },
mid: (G, d, S) => { if (over) over(G, d, S); wizard_parts(d, W, H, PB.land, u, null); },
extra,
};
};
const wizard_NOSP = { x0: 0, y0: 0, w: 0, h: 0, d: [], m: new Uint8Array(0), f60: [], f58: [], thread: [], eyes: [], veins: [], ox: 0, oy: 0, breathY: 0, sdy: 0 };
const wizard_putRider = function (C, W, H, u, L) {
const M = wizard_M, AT = wizard_at(W, H), G0 = wizard_G0(W, H), TT = wizard_TALL, [sx, sy, pose] = wizard_sw(u), S = wizard_riderSp(pose);
const X0 = M.round(AT.A + 2 + sx) - S.ax, Y0 = M.round(70 + G0.fy + sy) - S.ay, CT = wizard_counterL(W, H, L), td = CT.d, i0 = CT.i0;
for (let j = 0; j < S.h; j++) { const Yn = Y0 + j, Yt = Yn + TT; if (Yt < 0 || Yt >= H + TT) continue;
for (let i = 0; i < S.w; i++) { const c = S.d[j * S.w + i], X = X0 + i; if (!c || X < 0 || X >= W) continue;
if (Yn >= 0) { const k = Yn * W + X - i0; if (k >= 0 && k < td.length && td[k]) continue; }
C[Yt * W + X] = c; } }
};
const wizard_vblur = function (src, W, H, K) {
const out = Layer(W, H), d = out.d, r = new Float64Array(H + 1), g = new Float64Array(H + 1), b = new Float64Array(H + 1), h = K >> 1;
for (let x = 0; x < W; x++) {
for (let y = 0; y < H; y++) { const n = parseInt((src[y * W + x] || '#000000').slice(1), 16); r[y + 1] = r[y] + (n >> 16); g[y + 1] = g[y] + ((n >> 8) & 255); b[y + 1] = b[y] + (n & 255); }
for (let y = 0; y < H; y++) { const a = wizard_M.max(0, y - h), e = wizard_M.min(H, y + h + 1), n = e - a;
d[y * W + x] = '#' + ((1 << 24) + (wizard_M.round((r[e] - r[a]) / n) << 16) + (wizard_M.round((g[e] - g[a]) / n) << 8) + wizard_M.round((b[e] - b[a]) / n)).toString(16).slice(1); }
}
return out;
};
const wizard_WH = 3050, wizard_WHC = new Map(); // the whip ends: the view looks down from the dome's top
const wizard_pullFrame = function (W, H, t, u) {
if (u < wizard_WH) { // the whip: two frames of the dive's last look streaking away, one of the dome arriving (kept)
const k = u < 2985 ? 0 : u < 3020 ? 1 : 2, key = W * 1000 + H * 10 + k; let L = wizard_WHC.get(key);
if (!L) { const src = k < 2 ? wizard_diveFrame(W, H, 0, wizard_E.dive + 2999).d : wizard_pullFrame(W, H, 0, wizard_WH).d; L = wizard_vblur(src, W, H, [22, 46, 26][k]); wizard_WHC.set(key, L); }
return L;
}
const F = wizard_pullF(W, H, t, u), N = wizard_roomFrame(W, H, t, F), off = wizard_tilt(u), TT = wizard_TALL;
let out = N;
if (off < TT) {
const C = new Array(W * (H + TT)), top = wizard_roomTop(W, H, F.L), nd = N.d;
for (let i = 0; i < W * TT; i++) C[i] = top[i];
for (let i = 0; i < W * H; i++) C[W * TT + i] = nd[i];
if (u < wizard_TDOWN) wizard_putRider(C, W, H, u, F.L);
out = Layer(W, H); const d = out.d, o = off * W; for (let i = 0; i < W * H; i++) d[i] = C[o + i];
}
wizard_quiet(wizard_bg(W, H, F.L).G, out);
return out;
};
const wizard_RK = {
buy: [[0, { sdy: -2 }], [90, { sdy: -4, hy: -1 }], [170, { sdy: 1 }], [240, {}], [560, { hy: 1, eyes: 0 }], [660, { hy: 2, eyes: 0 }],
[840, { hy: 1, eyes: 0 }], [940, {}], [1060, { hy: 1 }], [1150, {}]],
no: [[0, {}], [80, { hx: -1 }], [170, { hx: -2 }], [300, { hx: -1 }], [380, {}], [460, { hx: 1 }], [550, { hx: 2 }], [680, { hx: 1 }], [760, {}],
[840, { hx: -1 }], [930, {}], [980, { hy: 1, eyes: 0 }], [1120, { eyes: 0 }], [1200, {}]],
};
const wizard_rkey = function (act, a) { let v = {}; for (const [ms, k] of wizard_RK[act]) if (a >= ms) v = k; return v; };
const wizard_react = function (W, H, t, act, a) {
const M = wizard_M, F = wizard_idle(t), K = wizard_rkey(act, a);
F.P = { draft: 0, candle: 1, sdy: K.sdy || 0, hx: K.hx || 0, hy: K.hy || 0, eyes: K.eyes == null ? 1 : K.eyes }; // (the draft and the candles' flicker on him rest meanwhile)
F.breath = 0; F.blink = 0;
if (act === 'buy') {
const k = a < 170 ? 0 : M.exp(-(a - 170) / 260);
F.orb = { orb: M.round((1 + 0.75 * k) * 10) / 10, orbR: M.round((1 + 0.16 * k) * 20) / 20 };
F.L = a >= 170 && a < 480 ? { orb: 1.25 } : {};
if (a >= 170 && a < 1100) F.vein = { lv: 1 + 0.4 * k, reach: Infinity, pulse: (a - 170) / 1000 * 80 - 4 };
const r = (a - 200) * 0.12;
if (r > 0) {
F.sparkle = (G, d, Sp) => { // the stitched stars catching the light, a ripple outward from the staff
const Th = Sp.thread, sx = Sp.ox + 0.5, sy = Sp.oy + 34;
for (let j = 0; j < Th.length; j++) {
const i = Th[j], x = i % W, y = (i / W) | 0, dd = M.hypot(x - sx, (y - sy) * 0.8), e = M.exp(-M.pow((dd - r) / 5, 2));
if (e > 0.25 && d[i]) d[i] = wizard_mix(d[i], e > 0.7 ? '#fff4c8' : '#f6dc88', wizard_cl(e, 0, 0.9));
}
};
F.extra = (G, d, Sp) => { // and a few of them glint
const Th = Sp.thread, sx = Sp.ox + 0.5, sy = Sp.oy + 34;
for (let j = 0; j < Th.length; j += 7) {
const i = Th[j]; if (wizard_hash(i, 3, 951) > 0.22) continue;
const x = i % W, y = (i / W) | 0, dd = M.hypot(x - sx, (y - sy) * 0.8), e = r - dd; if (e < 0 || e > 14) continue;
const arm = e < 5 ? 2 : 1, c = e < 7 ? '#ffffff' : '#fff4c8';
d[i] = c; for (let q = 1; q <= arm; q++) for (const o of [q, -q, q * W, -q * W]) { const n = i + o; if (n >= 0 && n < d.length && d[n]) d[n] = wizard_mix(d[n], c, q === 1 ? 0.8 : 0.45); }
}
};
}
} else {
const k = a < 150 ? a / 150 : a < 760 ? 1 : M.max(0, 1 - (a - 760) / 380);
F.orb = { orb: M.round((1 - 0.5 * k) * 10) / 10, orbR: M.round((1 - 0.08 * k) * 20) / 20 };
F.L = k > 0.5 ? { orb: 0.6 } : {};
F.vein = { lv: 1 - 0.55 * k, reach: Infinity, pulse: -99 };
F.smoke = 0.55 * (1 - 0.6 * k);
}
return F;
};
const wizard_WARM = new Set();
const wizard_warm = function (W, H) {
const key = W * 1000 + H; if (wizard_WARM.has(key)) return; wizard_WARM.add(key);
const M = wizard_M, build = (F) => { wizard_bg(W, H, F.L); if (!F.Sp) wizard_sprite(W, H, F.P); wizard_counterL(W, H, F.L); };
for (let us = M.floor(wizard_flyU(0) / wizard_FSTEP) * wizard_FSTEP; us <= M.floor((wizard_GAP - 1) / wizard_FSTEP) * wizard_FSTEP; us += wizard_FSTEP) wizard_flyStep(W, H, us);
const fg = new Set(['0.75|1']);
for (let u = 0; u < wizard_E.fly; u += 10) { const uo = wizard_flyU(u), us = M.min(M.floor(uo / wizard_FSTEP), M.floor((wizard_GAP - 1) / wizard_FSTEP)) * wizard_FSTEP, dk = wizard_flyStep(W, H, us).Cm.dk, gl = wizard_ss(4150, 4950, uo); fg.add(M.round(wizard_cl(0.3 + 0.35 * dk + 0.35 * gl) * 8) / 8 + '|' + M.round(gl * 4) / 4); }
for (const k of fg) { const [lv, wa] = k.split('|').map(Number); wizard_fgBroom(W, H, lv, wa); }
for (let u = wizard_GAP; u < wizard_IN; u += wizard_DSTEP) wizard_dropStep(W, H, u);
wizard_astroTex(W, H); wizard_puffs3(W, H); wizard_flashOf(W, H); wizard_pb(W, H);
for (const k of ['dive', 'curve', 'flare', 'step']) wizard_riderSp(k);
wizard_sprite(W, H, wizard_LIFT(wizard_at(W, H))); wizard_roomTop(W, H, wizard_pullF(W, H, 0, wizard_WH).L);
for (const u of [2960, 3000, 3030]) wizard_pullFrame(W, H, 0, u);
for (let u = wizard_E.dive; u < wizard_E.summon; u += 10) build(wizard_pullF(W, H, 0, u));
for (const [ms] of wizard_K3) if (ms >= wizard_E.summon + wizard_SHIFT) build(wizard_act3(W, H, ms, ms));
scene_wizard(W, H, 7700, { in: 7700 }); // (the smear, kept with its drawing)
for (const d of [0, 1, 2]) for (const c of wizard_CANDLV) wizard_sprite(W, H, { draft: d, candle: c });
for (const act of ['buy', 'no']) { for (const [ms] of wizard_RK[act]) build(wizard_react(W, H, 0, act, ms)); build(wizard_react(W, H, 0, act, act === 'buy' ? 300 : 400)); }
};
function scene_wizard(W, H, t, st) {
if (st && st.in != null) {
const u = wizard_M.max(0, st.in), E = wizard_E;
if (u === 0) wizard_warm(W, H);
if (u < E.fly) return wizard_flyFrame(W, H, t, u);
if (u < E.dive) return wizard_diveFrame(W, H, t, u + 3000); // (the dive runs on the old clock)
if (u < E.summon) return wizard_pullFrame(W, H, t, u);
if (u < wizard_TIMES.enter) return wizard_roomFrame(W, H, t, wizard_act3(W, H, t, u + wizard_SHIFT));
} else if (st && st.act && st.at != null && st.at >= 0 && st.at < (wizard_TIMES[st.act] || 0)) return wizard_roomFrame(W, H, t, wizard_react(W, H, t, st.act, st.at));
return wizard_roomFrame(W, H, t, wizard_idle(t));
}
return { scene: scene_wizard, door: typeof door_wizard === 'function' ? door_wizard : get('owl').door, kit: typeof kit_wizard === 'function' ? kit_wizard : get('owl').kit, times: typeof wizard_TIMES === 'object' ? wizard_TIMES : null };
}
/* </boss-traders> */
};
const made = {};
const get = id => made[id] || (LOAD[id] ? (made[id] = LOAD[id]()) : null);
return get;
})();
/* </px-scenes> */
