modes: () => {
const PM = {
J: ['#02100d', '#05201b', '#0a2e27', '#103f35', '#175345', '#1f6a58', '#2a856e', '#38a287', '#4fbf9f', '#71d9b8', '#a4efd6', '#dcfff3'],
W: ['#0d0704', '#1a0f08', '#28170c', '#372011', '#472a16', '#58351c', '#6b4123', '#7f4e2b', '#94603a'],
G: ['#2a1a05', '#4a2f08', '#6e470d', '#946114', '#b77d1f', '#d99a2e', '#f2b941', '#ffd567', '#ffe9a6', '#fff7dc'],
P: ['#12040c', '#220816', '#360d22', '#4d1230', '#681843', '#871f58', '#a8286f', '#cc3485', '#ef4596', '#ff6fae', '#ffa3cc', '#ffd8ea'],
S: ['#08070a', '#121015', '#1c1a21', '#28252f', '#36323f', '#464150', '#585263', '#6d6779'],
V: ['#07050f', '#0d0a1b', '#141029', '#1c1738', '#261f4a', '#32295e', '#403574', '#51448b', '#6657a3', '#7f71bb', '#9c8fd2', '#bcb0ea', '#ddd5fb', '#f3efff'],
I: ['#04101a', '#081c2b', '#0f2c40', '#183f58', '#235673', '#316f8f', '#438aab', '#5ba7c6', '#7cc4dd', '#a3dcee', '#cdeffa', '#f1fcff'],
R: ['#120505', '#200a09', '#310f0d', '#451512', '#5a1c17', '#71251d', '#893024', '#a03d2d', '#b84e3a', '#cf634c', '#e0806a'],
F: ['#07090c', '#0f1318', '#181e25', '#222a33', '#2d3742', '#3a4553', '#4a5665', '#5c6a7a', '#73828f'],
E: ['#0b0705', '#140c08', '#1d120c', '#281911', '#342116', '#41291c', '#4f3222', '#5e3c29'],
T: ['#1a0d05', '#2b1608', '#3e200c', '#532b10', '#6a3815', '#82461b', '#9b5622', '#b4682b', '#c97e3a'],
O: ['#2a1003', '#4a1d06', '#6e2d0b', '#934012', '#b5551b', '#d66d27', '#f08638', '#ff9a4d', '#ffb77e', '#ffd5b0', '#fff0e2'],
L: ['#030802', '#071205', '#0c1d08', '#132a0d', '#1c3a12', '#284f18', '#36661f', '#4a8227', '#65a32f', '#8ac63a', '#b2e64e', '#d6ff7a', '#f2ffc8'],
K: ['#06080a', '#0d1114', '#151b20', '#1f272e', '#2a343d', '#37434e', '#465462', '#586778', '#6d7d8e'],
moss: ['#2c3312', '#414b1b', '#58642a', '#6f7d36'],
};
const pm_h = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 974634517) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function pm_kp(w, h, fn) { const L = Layer(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); if (c) L.d[y * w + x] = c; } return L; }
function pm_noise(x, y, W, H, sx, sy, seed) {
const gw = Math.round(W / sx), gh = Math.round(H / sy), fx = x / sx, fy = y / sy, x0 = Math.floor(fx), y0 = Math.floor(fy);
const tx = fx - x0, ty = fy - y0, sm = t => t * t * (3 - 2 * t), g = (i, j) => pm_h(((i % gw) + gw) % gw, ((j % gh) + gh) % gh, seed);
const a = g(x0, y0) + (g(x0 + 1, y0) - g(x0, y0)) * sm(tx), b = g(x0, y0 + 1) + (g(x0 + 1, y0 + 1) - g(x0, y0 + 1)) * sm(tx);
return a + (b - a) * sm(ty);
}
function pm_frame(C, T, fn, fill) {
const N = 2 * C + T;
const L = pm_kp(N, N, (x, y) => {
const ex = Math.min(x, N - 1 - x), ey = Math.min(y, N - 1 - y), d = Math.min(ex, ey);
if (d >= C && !fill) return null;
const s = ey <= ex ? (y < N / 2 ? 't' : 'b') : (x < N / 2 ? 'l' : 'r');
return fn({ x, y, s, d, a: s === 't' || s === 'b' ? x - C : y - C, u: ex, v: ey, cor: ex < C && ey < C, lit: s === 't' || s === 'l', cen: d >= C, N });
});
return { L, cut: C, rep: 'round', fill: !!fill };
}
function pm_bev(i, j, w, h) { return j === 0 ? 'hi' : j === h - 1 ? 'sh' : i === 0 ? 'lt' : i === w - 1 ? 'dk' : 'fc'; }
function pm_box(q, a0, al, d0, dl) {
const i = q.a - a0, k = q.d - d0;
if (i < 0 || i >= al || k < 0 || k >= dl) return null;
const [X, Y, w, h] = q.s === 't' ? [i, k, al, dl] : q.s === 'b' ? [i, dl - 1 - k, al, dl] : q.s === 'l' ? [k, i, dl, al] : [dl - 1 - k, i, dl, al];
return { r: pm_bev(X, Y, w, h), X, Y };
}
function pm_cbox(q, o, n) {
const i = q.u - o, k = q.v - o;
if (i < 0 || i >= n || k < 0 || k >= n) return null;
const X = q.x < q.N / 2 ? i : n - 1 - i, Y = q.y < q.N / 2 ? k : n - 1 - k;
return { r: pm_bev(X, Y, n, n), X, Y };
}
function pm_well(C, T, p) {
return pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return p.out;
let k = d;
if (p.rimL) { if (k === 1) return q.lit ? p.rimL : p.rimD; if (k === 2) return p.mid; if (k === 3) return p.gr; k -= 3; }
if (k === 1) return q.lit ? p.wt : p.wb;
return p.f2 && (q.x * 3 + q.y * 5) % 11 === 0 ? p.f2 : p.f;
}, true);
}
function pm_btn(p) {
const w = 24, h = 18;
const L = pm_kp(w, h, (x, y) => {
const ex = Math.min(x, w - 1 - x), ey = Math.min(y, h - 2 - y);
if (y === h - 1) return x > 1 && x < w - 2 ? p.under : null;
if (ex + ey < 2) return null;
if (ex === 0 || ey === 0 || ex + ey === 2) return p.ink;
if (y >= h - 6) return p.foot[y - (h - 6)];
if (y === 1) return p.lip;
if (x === 1) return p.lt;
if (x === w - 2) return p.rt;
return y < 6 ? p.up : p.lo;
});
return { L, cut: [6, 6, 7, 6], rep: 'repeat', fill: true };
}
function pm_strip(n, fw, fh, fn) { const L = Layer(n * fw, fh); for (let f = 0; f < n; f++) fn(f, L, f * fw); return L; }
function pm_glint(L, x, y, c, a, big) { L.p(x, y, c); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) L.p(x + dx, y + dy, a); if (big) for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) L.p(x + dx, y + dy, a); }
function pm_puzzle() {
const J = PM.J, C = 8, T = 21;
const N0 = { hi: J[8], lt: J[7], fc: J[6], dk: J[4], sh: J[3] }, N1 = { hi: J[11], lt: J[10], fc: J[9], dk: J[7], sh: J[6] };
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return J[0];
if (q.cor) {
if (u <= 6 && v <= 6) {
const b = pm_cbox(q, 1, 6);
if (b.X >= 2 && b.X <= 3 && b.Y >= 2 && b.Y <= 3) return b.X === 3 && b.Y === 3 ? J[4] : J[1];
if (b.X === 1 && b.Y === 1) return J[11];
return N1[b.r];
}
return d === 7 ? J[4] : d === 6 ? J[0] : J[1];
}
if (d === 6) return J[0];
if (d === 7) return J[4];
const k = Math.floor(q.a / 7), i = q.a % 7;
if (i === 6) return J[1];
const b = pm_box(q, k * 7, 6, 1, 5), S = k === 1 ? N1 : N0;
if (k === 1 && b.X === 1 && b.Y === 1) return J[11];
return S[b.r];
});
const grid = pm_kp(12, 12, (x, y) => x === 0 && y === 0 ? '#11382e' : x === 0 || y === 0 ? '#0a271f' : null);
const fx = pm_strip(4, 96, 96, (f, L, ox) => {
for (let n = 0; n < 3; n++) {
const gx = Math.floor(pm_h(f, n, 11) * 8), gy = Math.floor(pm_h(f, n, 12) * 8), lit = n === 0;
for (let y = 1; y < 12; y++) for (let x = 1; x < 12; x++) L.p(ox + gx * 12 + x, gy * 12 + y, y === 1 || x === 1 ? (lit ? '#1c5c4b' : '#123f34') : y === 11 || x === 11 ? '#08241d' : (lit ? '#124437' : '#0c3028'));
if (lit) L.p(ox + gx * 12 + 2, gy * 12 + 2, '#2f8a72');
}
});
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: J[0], rimL: J[7], rimD: J[3], mid: J[5], gr: J[0], wt: J[1], wb: J[4], f: '#041411', f2: '#07201a' }),
slot: pm_well(4, 8, { out: J[0], wt: J[1], wb: J[4], f: '#06190f', f2: '#0a241d' }),
btn: pm_btn({ ink: J[0], lip: J[11], lt: J[10], rt: J[8], up: J[10], lo: J[9], foot: [J[7], J[6], J[5], J[4]], under: '#010806' }),
bg: { base: '#04130f', wash: '#38a287', layers: [{ L: grid, at: 'tile' }] },
fx: { L: fx, kind: 'frames', n: 4, dur: 7.2, h: 1, o: 1 },
col: { title: '#8af0d0', text: '#d4f2e8', dim: '#78b8a6', btn: '#03241c', tab: '#cdeee3' },
};
}
function pm_bounty() {
const G = PM.G, C = 8, T = 40;
const B = ['#0b0806', '#15100c', '#1f1812', '#2a2119', '#362b20', '#443628', '#544331', '#66523c', '#7a6449'];   // weathered board
const P = ['#2a1a0e', '#5b4329', '#82663f', '#a4875a', '#bfa272', '#d4b987', '#e4cc9b', '#f1dfb4'];             // paper; P[0] is the ink
const FE = ['#141210', '#38332e', '#69625a', '#a59c90'];                                                         // nail heads
const PST = ['LLNNLL', 'LKKKKS', 'LFmmFS', 'LFmmFS', 'LFFFFS', 'LgggFS'];
const TONE = { L: P[7], F: P[6], S: P[4], K: P[0], m: P[3] };
function poster(x, y) {
if (x < 0 || x > 5 || y < 0 || y > 5) return null;
const ch = PST[y][x];
if (ch === 'N') return x === 2 ? FE[3] : FE[2];
if (ch === 'g') return x === 1 ? G[8] : G[7];
return TONE[ch];
}
const PA = 17, NAILS = [6, 33];
function rail(a, c, seed) {
const p = poster(a - PA, c);
if (p) return p;
if (a - PA === 6 && c >= 1) return B[1];                          // the poster's shadow
for (const n of NAILS) {
const i = a - n, j = c - 2;
if (i >= 0 && i <= 1 && j >= 0 && j <= 1) return i + j === 0 ? FE[3] : i + j === 1 ? FE[2] : FE[1];
if ((i === 2 && j >= 0 && j <= 2) || (j === 2 && i >= 0 && i <= 2)) return B[3];   // its shadow on the wood
}
if (a === 0) return B[1];                                           // the butt joint between planks
if (c === 0) return a === 1 ? B[8] : B[7];
if (c === 5) return B[2];
if (a === 1) return B[6];
const g = pm_h(Math.floor((a + c * 11) / 9), c, seed);
return g < 0.22 ? B[4] : B[5];
}
const STAR = ['...#...', '..###..', '#######', '.#####.', '..###..', '.##.##.', '.#...#.'];
const onS = (x, y) => x >= 0 && y >= 0 && x <= 6 && y <= 6 && STAR[y][x] === '#';
function star(x, y) {
if (!onS(x, y)) return null;
if (x === 3 && y === 3) return G[9];
if (!onS(x, y - 1) || !onS(x - 1, y)) return G[8];
if (!onS(x, y + 1) || !onS(x + 1, y)) return G[4];
return G[6];
}
const kase = pm_frame(C, T, q => {
const { u, v, d, N } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return B[0];
if (q.cor) {   // the star sits in screen space, lit from the top left in every corner
const lx = q.x < N / 2 ? q.x - 1 : q.x - (N - C), ly = q.y < N / 2 ? q.y - 1 : q.y - (N - C);
const s = star(lx, ly);
if (s) return s;
if (onS(lx - 1, ly - 1)) return B[1];
return u === 7 || v === 7 ? B[0] : B[4];
}
if (d === 7) return B[0];
const tb = q.s === 't' || q.s === 'b', c = tb ? (q.s === 't' ? d - 1 : 6 - d) : (q.s === 'l' ? d - 1 : 6 - d);
return tb ? rail(q.a, c, 7) : rail(q.a, c, 8);
});
const PW = 72, PH = 96, GH = [[6, 10], [42, 56], [54, 14], [20, 70]];
const board = pm_kp(PW, PH, (x, y) => {
for (const [gx, gy] of GH) {
const i = x - gx, j = y - gy;
if (i >= 0 && i < 8 && j >= 0 && j < 9) {
if ((i === 3 || i === 4) && j === 0) return '#060403';
if (i >= 2 && i <= 5 && j === 1 && (i + gx) % 3) return '#1d1610';
return '#150f0b';
}
}
const px = x % 12;
if (px === 0) return '#070504';
if (px === 1) return '#16100c';
if (pm_h(x, Math.floor(y / 7), 51) < 0.07) return '#0e0a07';
if (px === 6 && y % 32 === 5) return '#060403';
return null;
});
const post = pm_strip(4, PW, PH, (f, L, ox) => {
const [gx, gy] = GH[f];
for (let j = 0; j < 9; j++) for (let i = 0; i < 8; i++) {
const c = j === 0 && (i === 3 || i === 4) ? '#3b3129' : j === 1 && i >= 1 && i <= 6 ? '#140e09' : j >= 3 && j <= 5 && i >= 3 && i <= 4 ? '#1c150e'
: j === 7 && i >= 1 && i <= 3 ? '#3a2a10' : i === 0 || j === 0 ? '#2c2218' : i === 7 || j === 8 ? '#1e170f' : '#251c13';
L.p(ox + gx + i, gy + j, c);
}
});
const btn = pm_btn({ ink: P[0], lip: P[7], lt: P[7], rt: P[5], up: P[6], lo: P[6], foot: [P[4], P[3], P[2], P[1]], under: '#070504' });
for (const nx of [3, 19]) { btn.L.p(nx, 3, FE[3]); btn.L.p(nx + 1, 3, FE[2]); btn.L.p(nx, 4, FE[2]); btn.L.p(nx + 1, 4, FE[1]); }
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: B[0], rimL: B[7], rimD: B[3], mid: B[5], gr: B[0], wt: '#060403', wb: B[3], f: '#0d0a07', f2: '#120e0a' }),
slot: pm_well(4, 8, { out: B[0], wt: '#060403', wb: B[4], f: '#110d09', f2: '#16110c' }),
btn,
bg: { base: '#120d09', wash: '#e8b45a', anim: 12, layers: [{ L: post, at: 'tile', n: 4 }, { L: board, at: 'tile' }] },
fx: null,
col: { title: '#ffd567', text: '#efe2c6', dim: '#a8916f', btn: '#2a1a0e', tab: '#efe2c6' },
};
}
function pm_chaos() {
const P = PM.P, S = PM.S, C = 8, T = 24;
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return S[0];
if (q.cor) {
if (u === 7 || v === 7) return d === 7 ? P[5] : d === 6 ? S[1] : S[0];
const b = pm_cbox(q, 1, 6);
if (b.X >= 2 && b.X <= 3 && b.Y >= 2 && b.Y <= 3) return b.X === 2 && b.Y === 2 ? P[10] : b.X === 3 && b.Y === 3 ? P[5] : P[8];
return { hi: S[7], lt: S[6], fc: S[5], dk: S[3], sh: S[2] }[b.r];
}
if (d === 7) return P[6];
if (d === 6) return S[0];
if (d === 1) return q.lit ? S[6] : S[3];
const pink = (q.x + q.y) % 8 < 4, outer = d === 2, inner = d === 5;
const lit = q.lit ? outer : inner, dark = q.lit ? inner : outer;
if (pink) return lit ? P[10] : dark ? P[6] : P[8];
return lit ? S[3] : dark ? S[0] : S[1];
});
const stripes = pm_kp(16, 16, (x, y) => (x + y) % 16 < 6 ? '#24081a' : null);
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: S[0], rimL: S[6], rimD: S[2], mid: S[4], gr: S[0], wt: S[0], wb: P[4], f: '#12040c', f2: '#1c0714' }),
slot: pm_well(4, 8, { out: S[0], wt: S[0], wb: P[4], f: '#1a0611', f2: '#240a18' }),
btn: pm_btn({ ink: P[0], lip: P[11], lt: P[10], rt: P[8], up: P[10], lo: P[9], foot: [P[7], P[6], P[5], P[4]], under: '#060104' }),
bg: { base: '#15050e', wash: '#ff4f9a', layers: [] },
fx: { L: stripes, kind: 'drift', dx: -16, dy: 0, dur: 3.2, h: 1, o: 1 },
col: { title: '#ff86bb', text: '#f4d9e5', dim: '#bf86a1', btn: '#2a0518', tab: '#f4d9e5' },
};
}
function pm_amnesia() {
const V = PM.V, C = 8, T = 32;
const spiral = ['011110', '100001', '101101', '101001', '100110', '010000'];
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return V[1];
if (q.cor) {
if (u === 7 || v === 7) return d === 7 ? V[6] : d === 6 ? V[2] : V[3];
const b = pm_cbox(q, 1, 6);
if (spiral[b.Y][b.X] === '1') return V[6];
return { hi: V[12], lt: V[11], fc: V[10], dk: V[8], sh: V[7] }[b.r];
}
if (d === 7) return V[6];
if (d === 6) return V[2];
const gone = [0, 0, 0, 0.1, 0.24, 0.42][d];
if (pm_h(q.a, d, 3 + (q.s === 't' || q.s === 'b' ? 0 : 1)) < gone) return d === 5 ? V[2] : V[4];
if (d === 1) return q.lit ? V[12] : V[8];
if (d === 5) return q.lit ? V[7] : V[10];
const h = pm_h(q.a, d, 9);
return h < 0.12 ? V[11] : h > 0.9 ? V[8] : V[10];
});
const fog = pm_kp(120, 48, (x, y) => {
const n = pm_noise(x, y, 120, 48, 20, 12, 41) * 0.75 + pm_noise(x, y, 120, 48, 8, 6, 42) * 0.25;
if (n > 0.72) return (x + y) & 1 ? '#272046' : '#2e2652';
if (n > 0.62) return (x + y) & 1 ? '#1c1735' : null;
if (n > 0.56) return (x & 1) === 0 && (y & 1) === 0 ? '#1a1430' : null;
return null;
});
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: V[1], rimL: V[11], rimD: V[6], mid: V[8], gr: V[1], wt: V[2], wb: V[6], f: '#0b0818', f2: '#130f27' }),
slot: pm_well(4, 8, { out: V[1], wt: V[2], wb: V[7], f: '#100c22', f2: '#18132f' }),
btn: pm_btn({ ink: V[0], lip: V[13], lt: V[12], rt: V[10], up: V[12], lo: V[11], foot: [V[9], V[8], V[7], V[6]], under: '#030208' }),
bg: { base: '#0b0818', wash: '#9c8fd2', layers: [] },
fx: { L: fog, kind: 'drift', dx: -120, dy: 0, dur: 36, h: 1, o: 1 },
col: { title: '#cfc4ff', text: '#e0dbf4', dim: '#9a91c0', btn: '#1a1238', tab: '#e0dbf4' },
};
}
function pm_dig() {
const T0 = PM.T, F = PM.F, G = PM.G, E = PM.E, C = 8, T = 24;
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return T0[0];
if (q.cor) {
if (u === 7 || v === 7) return d === 7 ? E[5] : d === 6 ? T0[1] : T0[0];
const b = pm_cbox(q, 1, 6);
if (b.X >= 1 && b.X <= 4 && b.Y >= 1 && b.Y <= 4 && !((b.X === 1 || b.X === 4) && (b.Y === 1 || b.Y === 4))) {
return b.X + b.Y <= 3 ? G[9] : b.X + b.Y <= 4 ? G[7] : b.X + b.Y <= 6 ? G[6] : G[4];
}
return { hi: F[7], lt: F[6], fc: F[5], dk: F[3], sh: F[2] }[b.r];
}
if (d === 7) return E[5];
if (d === 6) return T0[1];
const nx = q.a - 15, ny = d - 2;
if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) return nx === 0 && ny === 0 ? G[9] : nx === 1 && ny === 1 ? G[4] : G[7];
if (d === 3 && q.a % 12 === 5) return F[8];
if (d === 4 && q.a % 12 === 5) return F[2];
const top = q.lit ? d === 1 : d === 5, bot = q.lit ? d === 5 : d === 1;
if (q.a % 12 === 11 && d >= 2 && d <= 4) return T0[1];
if (top) return T0[7];
if (bot) return T0[2];
const g = pm_h(Math.floor((q.a + d * 3) / 5), d, 17);
return g < 0.3 ? T0[4] : g > 0.85 ? T0[6] : T0[5];
});
const seams = pm_kp(64, 40, (x, y) => {
const yy = y + Math.round(2 * Math.sin(x / 64 * Math.PI * 4) + pm_noise(x, 0, 64, 1, 16, 1, 81) * 3);
const band = ((Math.floor(yy / 10) % 4) + 4) % 4, edge = ((yy % 10) + 10) % 10 === 0;
const h = pm_h(x, y, 82);
if (h < 0.006) return '#3a2a1c';
if (h < 0.012) return '#2b1e14';
if (edge) return '#0d0805';
return ['#120b07', '#160e08', '#1a110a', '#140c07'][band];
});
const fx = pm_strip(4, 64, 64, (f, L, ox) => {
for (let n = 0; n < 4; n++) {
const x = 3 + Math.floor(pm_h(f, n, 91) * 58), y = 3 + Math.floor(pm_h(f, n, 92) * 58);
if (n === 0) pm_glint(L, ox + x, y, G[9], G[6]); else { L.p(ox + x, y, G[7]); L.p(ox + x + 1, y, G[5]); }
}
});
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: T0[0], rimL: T0[6], rimD: T0[2], mid: T0[4], gr: T0[0], wt: E[0], wb: E[5], f: '#0f0905', f2: '#1a110a' }),
slot: pm_well(4, 8, { out: T0[0], wt: E[0], wb: E[6], f: '#170e08', f2: '#20150c' }),
btn: pm_btn({ ink: PM.O[0], lip: PM.O[10], lt: PM.O[9], rt: PM.O[7], up: PM.O[9], lo: PM.O[8], foot: [PM.O[6], PM.O[5], PM.O[4], PM.O[3]], under: '#0d0704' }),
bg: { base: '#110a06', wash: '#ff9a4d', layers: [{ L: seams, at: 'tile' }] },
fx: { L: fx, kind: 'frames', n: 4, dur: 5.6, h: 1, o: 1 },
col: { title: '#ffb877', text: '#f2dfcb', dim: '#b8977a', btn: '#2a1204', tab: '#f2dfcb' },
};
}
function pm_blitz() {
const L0 = PM.L, K = PM.K, C = 8, T = 16;
const bolt = ['000110', '001100', '011110', '000110', '001100', '011000'];
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return K[0];
if (q.cor) {
if (u === 7 || v === 7) return d === 7 ? L0[7] : d === 6 ? K[1] : K[0];
const b = pm_cbox(q, 1, 6);
if (bolt[b.Y][b.X] === '1') return b.Y < 2 ? L0[12] : L0[11];
return { hi: K[7], lt: K[6], fc: K[4], dk: K[3], sh: K[2] }[b.r];
}
if (d === 7) return L0[7];
if (d === 6) return K[1];
const node = q.a % 16 === 7 || q.a % 16 === 8;
if (d === 3) return node ? L0[12] : L0[10];
if (node && (d === 2 || d === 4)) return L0[8];
if (d === 1) return q.lit ? K[7] : K[4];
if (d === 5) return q.lit ? K[3] : K[5];
return (q.a + d) % 3 === 0 ? K[5] : K[4];
});
const streaks = pm_kp(64, 32, (x, y) => {
for (let n = 0; n < 5; n++) {
const sy = Math.floor(pm_h(n, 0, 101) * 32), sx = Math.floor(pm_h(n, 1, 101) * 64), len = 6 + Math.floor(pm_h(n, 2, 101) * 12);
const k = ((x - sx) % 64 + 64) % 64;
if (y === sy && k < len) return k === 0 ? '#2c7a1a' : k < 3 ? '#1d5612' : '#123a0c';
}
return null;
});
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: K[0], rimL: K[6], rimD: K[2], mid: K[4], gr: K[0], wt: K[0], wb: L0[5], f: '#050c03', f2: '#0b1807' }),
slot: pm_well(4, 8, { out: K[0], wt: K[0], wb: L0[5], f: '#081205', f2: '#0e1d09' }),
btn: pm_btn({ ink: L0[0], lip: L0[12], lt: L0[12], rt: L0[10], up: L0[11], lo: L0[10], foot: [L0[9], L0[8], L0[7], L0[6]], under: '#020401' }),
bg: { base: '#061004', wash: '#c8f560', layers: [] },
fx: { L: streaks, kind: 'drift', dx: -64, dy: 0, dur: 2.4, h: 1, o: 1 },
col: { title: '#d6ff7a', text: '#e4f2d0', dim: '#93b27a', btn: '#122504', tab: '#e4f2d0' },
};
}
Object.assign(PM, {
Tl: ['#231c2c', '#3a2f3a', '#56494d', '#75675f', '#8f806c', '#a89878', '#c4b696', '#d6c9aa', '#e2d6b8', '#eee5cc', '#f7f0de'],
Cy: ['#0b2c3a', '#124a5e', '#1b6f8c', '#2795b8', '#4bbfe0', '#8fe0f2'],
In: ['#060512', '#0a0919', '#0d0b1f', '#110f28', '#161331', '#1d1a3a', '#242049', '#2c2757', '#363065', '#413a74', '#4a4585', '#5c5499', '#7468ab'],
Gc: ['#1e1408', '#33220c', '#4e3412', '#6c4818', '#8c5e1f', '#ac772a', '#c99138', '#e2ad4c', '#f3c463', '#ffd27a', '#ffe4a8'],
Dk: ['#0a091d', '#120d2a', '#1f143e', '#28184a', '#321d57', '#3e2364', '#4b2a71', '#5a327d', '#7c4692', '#a262a2'],
Sn: ['#f2dc9c', '#eecb84', '#e9b872', '#e3a266', '#dc8c5f', '#d3775d', '#c8645f', '#b95562', '#a64a64'],
Iv: ['#120c1e', '#2a2140', '#3a2f55', '#54497a', '#766a9e', '#9a8fbe', '#bdb3d6', '#d8d2e6', '#e6e0f2', '#f4f0fb', '#ffffff'],
Sv: ['#0b0e14', '#151a24', '#1f2633', '#2b3444', '#3a4558', '#4e5b72', '#66748e', '#8492ab', '#a6b2c8', '#cbd4e4', '#eef2fa'],
Cr: ['#1a0508', '#4a0c18', '#681222', '#86182b', '#a32035', '#c8323f', '#e0414e', '#f05b65', '#ff8a8f'],
MODE: ['#6fe3c4', '#ffc94a', '#ff4f9a', '#b8a7ff', '#8fdcff', '#ff9a4d', '#c8f560'],
});
function pm_classicDusk() {
const D = PM.Dk, Sn = PM.Sn, C = 8, T = 18;
const kase = pm_frame(C, T, q => {
const { u, v, d } = q;
if (u + v < 2) return null;
if (d === 0 || u + v === 2) return D[0];
if (q.cor) {
if (u <= 6 && v <= 6) {
const b = pm_cbox(q, 1, 6), dx = b.X - 2.5, dy = b.Y - 3.2;
if (dx * dx + dy * dy <= 7 && b.Y <= 4) return b.Y === 3 ? D[2] : Sn[Math.min(8, b.Y * 2)];
return b.Y === 5 ? D[6] : D[2];
}
return d === 2 ? '#ff5fa2' : d === 5 ? '#5fd8ff' : d === 7 ? D[3] : D[1];
}
if (d === 1) return q.lit ? D[7] : D[4];
if (d === 2) return q.lit ? '#ff8fc0' : '#ff5fa2';
if (d === 3 || d === 4) return q.a % 6 === 0 ? D[5] : D[2];
if (d === 5) return q.lit ? '#8fe6ff' : '#5fd8ff';
if (d === 6) return D[1];
return D[3];
});
const floor = pm_kp(32, 44, (x, y) => {
if (y < 4) return null;
const rows = [4, 5, 7, 10, 14, 19, 26, 34, 43];
const k = rows.indexOf(y), t = (y - 4) / 40;
if (k >= 0) return t < 0.3 ? D[5] : t < 0.6 ? D[7] : D[8];
if (x % 8 === 0) return t < 0.5 ? D[4] : D[6];
return null;
});
const stars = pm_strip(4, 64, 48, (f, L, ox) => {
for (let n = 0; n < 3; n++) {
const x = 2 + Math.floor(pm_h(f, n, 141) * 60), y = 2 + Math.floor(pm_h(f, n, 142) * 44);
L.p(ox + x, y, n === 0 ? '#5d4f96' : n === 1 ? '#493d7c' : '#3b3168');
}
});
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: D[0], rimL: '#ff8fc0', rimD: D[4], mid: D[5], gr: D[0], wt: D[0], wb: '#3a9fc8', f: '#0a081a', f2: '#140f2c' }),
slot: pm_well(4, 8, { out: D[0], wt: D[0], wb: D[6], f: '#120d27', f2: '#1a1336' }),
btn: pm_btn({ ink: '#1a0d22', lip: '#ffe4a8', lt: Sn[0], rt: Sn[3], up: Sn[1], lo: Sn[2], foot: [Sn[5], Sn[6], Sn[7], Sn[8]], under: '#06040c' }),
bg: { base: '#0a091d', wash: '#ff5fa2', layers: [{ L: floor, at: 'bottom' }],
ramp: ['#0a091d', '#0d0b23', '#110e2a', '#161131', '#1c1438', '#221740', '#170f30', '#100a24'] },
fx: { L: stars, kind: 'frames', n: 4, dur: 6, h: 0.45, o: 1 },
col: { title: '#ff9e7a', text: '#ece8f4', dim: '#a99cc8', btn: '#2a1030', tab: '#ece8f4' },
};
}
const pm_ring = (q, cut) => q.cor ? Math.min(q.d, q.u + q.v - cut) : q.d;
const pm_lobe = (a, c, w, h) => { const t = Math.abs(a - c) / w; return t < 1 ? h * (0.5 + 0.5 * Math.cos(Math.PI * t)) : 0; };
const PM_SNOW = ['#3c5874', '#ffffff', '#f3f9ff', '#e4effa', '#c9dcee', '#a9c3dc'];
function pm_snow(y, D, edge) {
if (y >= D) return null;
if (y === 0 || edge) return PM_SNOW[0];
if (y === 1) return PM_SNOW[1];
if (y === D - 1) return PM_SNOW[5];
if (y === D - 2) return PM_SNOW[4];
return y === 2 ? PM_SNOW[2] : PM_SNOW[3];
}
const PM_NETHER = ['#3a1210', '#5e211e', '#83342f', '#a8504a', '#c46a5e'];
const pm_dark = (c, k) => mix(c, '#000000', k);
function pm_dieFace(n) {
const on = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 3, 6, 2, 5, 8] }[n];
return pm_kp(7, 7, (x, y) => {
if ((x === 0 || x === 6) && (y === 0 || y === 6)) return null;
if (y === 0 || x === 0) return '#ffffff';
if (y === 6 || x === 6) return '#a89e88';
const fx = x - 1, fy = y - 1;
if (fx % 2 === 0 && fy % 2 === 0 && on.includes((fy / 2) * 3 + fx / 2)) return n === 1 ? '#c8323f' : '#1d1a24';
return '#f1ead9';
});
}
function pm_randomDice() {
const V = ['#0d0b10', '#16141b', '#1d1a23', '#24212b', '#2c2934', '#36323f', '#46414f', '#5a5465'];
const C = 8, T = 24;
const kase = pm_frame(C, T, q => {
const k = q.u + q.v;
if (k < 3) return null;
if (q.d === 0 || k === 3) return V[0];
const r = pm_ring(q, 3);
if (r === 1) return q.lit ? V[7] : V[5];
if (r === 5) return V[1];
if (r === 6) return q.lit ? '#d6ccb5' : '#9a907c';
if (r === 7) return V[0];
return V[3];
});
const seq = [[5, 2, 3, 6], [5, 4, 3, 6], [1, 4, 3, 6], [1, 4, 3, 2], [1, 4, 6, 2], [1, 3, 6, 2], [4, 3, 6, 2], [4, 3, 6, 5], [4, 3, 2, 5], [4, 6, 2, 5], [3, 6, 2, 5], [3, 6, 2, 6]];
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: V[0], rimL: '#d6ccb5', rimD: V[3], mid: V[4], gr: V[0], wt: '#0a090d', wb: V[4], f: '#0f0e13', f2: '#141218' }),
slot: pm_well(4, 8, { out: V[0], wt: '#0a090d', wb: V[4], f: '#131117', f2: '#18161d' }),
btn: pm_btn({ ink: V[0], lip: '#ffffff', lt: '#ffffff', rt: '#d6ccb5', up: '#faf5ea', lo: '#f1ead9', foot: ['#bdb39d', '#9a907c', '#6f6758', '#3a3540'], under: '#050408' }),
bg: { base: '#17151c', wash: '#faf5ea', layers: [] },
fx: { kind: 'dice', faces: [1, 2, 3, 4, 5, 6].map(pm_dieFace), seq, dur: seq.length * 1.4, at: 1 },
col: { title: '#faf5ea', text: '#e6e1d8', dim: '#9a9285', btn: '#1d1a24', tab: '#e6e1d8' },
};
}
const PM_RT_COL = { title: '#dcf6ff', text: '#e6ebf2', dim: '#9aa8bd', btn: '#063a57', tab: '#e6ebf2' };
const pm_iceBtn = () => pm_btn({ ink: '#06263a', lip: '#ffffff', lt: '#f4fcff', rt: '#8fdaf8', up: '#dcf6ff', lo: '#b8ecff', foot: ['#5cc8f5', '#2f9fd6', '#1f7fb5', '#0a3550'], under: '#03060c' });
const PM_RT = {
rot: ['#120b06', '#1e140b', '#2a1e10', '#3b2d18', '#4a3a20', '#544224', '#6b552d', '#7d6436', '#8f7440', '#a3864c'],
rub: ['#140e09', '#211810', '#2e2318', '#3e2f1e', '#4c3a27', '#5a4630', '#6b5236', '#7a6040', '#8c7150'],
mould: ['#2c3312', '#414b1b', '#58642a', '#6f7d36', '#8a9a44'],
};
const PM_RT_LINE = [5, 5, 5, 4, 4, 4, 5, 6, 6, 6, 6, 5, 4, 3, 3, 3, 4, 4, 5, 5, 5, 6, 7, 7, 6, 5, 5, 4, 4, 4, 4, 5];
const PM_RT_DRIP = { 8: 2, 23: 3, 30: 1 };
function pm_rtTile(b, kind, w, h, seed) {
const I = PM.I, R = PM_RT.rot, U = PM_RT.rub, M = PM_RT.mould, { r, X, Y } = b;
if (kind === 'ice' || kind === 'ice1') {
const S = kind === 'ice1' ? { hi: I[11], lt: I[10], fc: I[9], dk: I[7], sh: I[6] } : { hi: I[9], lt: I[8], fc: I[7], dk: I[5], sh: I[4] };
if (kind === 'ice1' && X === 1 && Y === 1) return '#ffffff';
if (seed % 3 === 1 && r === 'fc' && (X - Y === 1 || (X - Y === 2 && Y === 3))) return kind === 'ice1' ? I[7] : I[5];   // a crack: it holds one letter
return S[r];
}
if (kind === 'rot' || kind === 'rot2') {
const deep = kind === 'rot2', e = pm_h(seed, 7, 420);
if (Y === 0 && (X === 0 && e < 0.5 || X === w - 1 && e > 0.6)) return null;   // rot eats the corners
const S = deep ? { hi: '#5e4c2b', lt: '#544426', fc: '#483a21', dk: '#382d1a', sh: '#271f13' }
: { hi: '#8a7444', lt: '#7a6638', fc: '#695630', dk: '#514226', sh: '#3a2e1b' };
for (let n = 0; n < (deep ? 2 : 1); n++) {
const bx = 1 + Math.floor(pm_h(seed, n, 421) * (w - 2)), by = 1 + Math.floor(pm_h(seed, n, 422) * (h - 2)), dd = Math.abs(X - bx) + Math.abs(Y - by);
if (dd === 0) return '#1c140c';
if (dd === 1 && pm_h(X, Y, seed + n) < 0.8) return '#2b1f13';
}
if (Y === 0 && pm_h(seed, 3, 423) < 0.5 && X >= 1 && X <= 2 + (seed & 1)) return M[deep ? 2 : 3];   // mould along the top
if ((r === 'fc' || r === 'dk') && pm_h(X, Y, seed + 400) < (deep ? 0.18 : 0.08)) return M[deep ? 1 : 2];
return S[r];
}
if (kind === 'rubble') {
const hh = pm_h(X, Y, seed + 500);
if (Y === 0 && hh < 0.6) return null;
if (Y === 1 && (X === 0 || X === w - 1) && hh < 0.6) return null;
const lit = X + Y < 3 ? 1 : 0;
return U[Math.max(1, Math.min(8, 3 + Math.floor(hh * 3) + lit - (Y >= h - 1 ? 2 : 0)))];
}
return null;
}
function pm_rtNether(X, Y, n) {
const N = PM_NETHER;
if (X === n - 2 && Y === 1) return '#ffd5b0';
if ((X === n - 3 || X === n - 1) && Y === 1 || X === n - 2 && (Y === 0 || Y === 2)) return '#ff9a4d';
const pit = (X === 2 && Y === 4) || (X === 3 && Y === 4) || (X === 3 && Y === 5) || (X === 6 && Y === 6) || (X === 5 && Y === 7) || (X === 6 && Y === 7);
if (pit) return N[0];
if (Y === 0) return N[4];
if (Y === n - 1) return N[0];
if (X === 0) return N[3];
if (X === n - 1) return N[1];
return (X + Y * 3) % 7 === 0 ? N[3] : N[2];
}
const PM_RT_FLAME = ['....r.....', '..r.Or..r.', '.rO.YO.rO.', 'rOYOYYOOYr'];
function pm_rtEmber(X, Y) {
const E = PM.O, G = PM.G;
if (Y < 4) return { r: E[4], O: E[6], Y: G[7] }[PM_RT_FLAME[Y][X]] || null;
const y = Y - 4;   // the block, 7 rows
if (y === 0) return X === 0 || X === 9 ? E[7] : G[8];
if (y === 6) return X === 0 || X === 9 ? null : E[2];
if (X === 0) return E[7];
if (X === 9) return E[4];
if (y >= 1 && y <= 3 && X >= 3 && X <= 5) return y === 1 || X === 3 ? G[9] : G[8];   // white-hot
if (y <= 4 && X >= 2 && X <= 6) return G[7];
return y === 5 ? E[5] : E[6];
}
function pm_rtWinter(T) {
const I = PM.I, C = 8, drift = pm_rtDrift(C);
return pm_frame(C, T, q => {
const { u, v, d } = q, k3 = u + v, top = q.y < q.N / 2;
if (k3 < 3) return null;
if (top) { const s = pm_snow(q.y, drift(q.x, q.N), d === 0 || k3 === 3); if (s) return s; }
let c;
if (d === 0 || k3 === 3) c = I[1];
else if (q.cor) {
const b = u <= 6 && v <= 6 ? pm_cbox(q, 1, 6) : null;
c = b ? pm_rtTile(b, top ? 'ice1' : 'ice', 6, 6, q.x < q.N / 2 ? 1 : 2) : d === 7 ? I[4] : I[2];
} else if (d === 6) c = I[2];
else if (d === 7) c = I[4];
else {
const k = Math.floor(q.a / 7), i = q.a % 7, side = q.s === 'l' || q.s === 'r';
c = i === 6 ? I[2] : pm_rtTile(pm_box(q, k * 7, 6, 1, 5), k % 4 === 1 ? 'ice1' : 'ice', side ? 5 : 6, side ? 6 : 5, k + (q.s === 'b' ? 5 : q.s === 'r' ? 9 : 0));
}
return top && q.y === drift(q.x, q.N) ? pm_dark(c, 0.45) : c;   // the drift's shadow
});
}
function pm_frame4(cut, T, fn) {
const [ct, cr, cb, cl] = cut, W = cl + T + cr, H = ct + T + cb;
const L = pm_kp(W, H, (x, y) => {
const ex = Math.min(x, W - 1 - x), ey = Math.min(y, H - 1 - y), d = Math.min(ex, ey);
const s = ey <= ex ? (y < H / 2 ? 't' : 'b') : (x < W / 2 ? 'l' : 'r');
const cor = (x < cl || x >= W - cr) && (y < ct || y >= H - cb);
return fn({ x, y, s, d, a: s === 't' || s === 'b' ? x - cl : y - ct, u: ex, v: ey, cor, lit: s === 't' || s === 'l', W, H, N: W });
});
return { L, cut: [ct, cr, cb, cl], rep: 'round', fill: false };
}
const PM_RT_TONGUE = [[2, 4, 3, 5, 2, 3], [0, 0, 0, 1, 2, 3]];
function pm_rtBurn(X, Y, heat) {
const E = PM.O, G = PM.G, hot = heat === 2 || X >= 3;
if (Y < 0) {
const f = PM_RT_TONGUE[heat === 2 ? 0 : 1][X];
if (-Y > f) return null;
return -Y === f ? E[4] : -Y === 1 ? G[7] : E[6];
}
if (!hot) return undefined;
if (Y === 0) return E[7];
if ((X === 1 && Y === 2) || (X === 2 && Y >= 2 && Y <= 3) || (X === 4 && Y >= 1 && Y <= 2)) return Y === 2 ? E[7] : E[5];   // glowing cracks
return Y === 4 ? '#120805' : X === 0 ? '#4a2412' : X === 5 ? '#1a0c07' : '#2a140c';
}
function pm_rtSummerCorner(q, cs, ce) {
const R = PM_RT.rot, left = q.x < q.W / 2;
const cx = left ? q.x : q.W - 1 - q.x, cy = q.y - (q.H - ce);   // cx from the card's side, cy from the corner's top
const ey = ce - 1 - cy;
if (cx + ey < 3) return null;
if (cx === 0 || ey === 0 || cx + ey === 3) return R[0];
if (cx >= 1 && cx <= 10) {
if (left && cy >= 1 && cy <= 10) return pm_rtNether(cx - 1, cy - 1, 10);
if (!left && cy <= 10) { const c = pm_rtEmber(10 - cx, cy); if (c) return c; }
}
const band = ey <= 7 || cx <= 7;
const ti = cx >= 12 && cx <= 17 ? 0 : cx >= 19 && cx <= 24 ? 1 : -1;
if (ti >= 0) {
const X = left ? cx - (ti ? 19 : 12) : (ti ? 24 : 17) - cx, Y = cy - (ce - 6);   // screen cells in the 6x5 tile
if (!left) {
const heat = ti ? 1 : 2;
if (Y < 0) { const f = pm_rtBurn(X, Y, heat); if (f) return f; }
else if (Y <= 4) { const c = pm_rtBurn(X, Y, heat); if (c !== undefined) return c; }
}
if (Y >= 0 && Y <= 4) return pm_rtTile({ r: pm_bev(X, Y, 6, 5), X, Y }, 'rot2', 6, 5, left ? 21 + ti : 31) || R[1];
}
if (!band) return null;
return ey === 7 ? R[4] : R[1];
}
function pm_rtDrift(C) {
return (x, N) => {
if (x >= C && x < N - C) { const a = x - C; return Math.round(3 + pm_lobe(a, 4, 4, 1.6) + pm_lobe(a, 13, 6, 3) + pm_lobe(a, 23, 4, 1.4)); }
const e = x < C ? x : N - 1 - x;
return Math.round(3 + pm_lobe(e, 4.5, 3.5, 2.6));
};
}
function pm_rotThaw() {
const I = PM.I, R = PM_RT.rot, U = PM_RT.rub, T = 28;
const winter = pm_rtWinter(T);
const CE = 12, CS = 25;
const summer = pm_frame4([CE, CS, CE, CS], T, q => {
const { u, v, d } = q;
if (u + v < 3) return null;
if (q.cor && q.y > q.H / 2) return pm_rtSummerCorner(q, CS, CE);
if (d >= 8) return null;
if (d === 0 || u + v === 3) return R[0];
if (q.cor || d === 6) return R[1];
if (d === 7) return R[4];
const k = Math.floor((q.a + 6) / 7), i = (q.a + 6) % 7;
if (i === 6) return R[1];
const b = pm_box(q, k * 7 - 6, 6, 1, 5), side = q.s === 'l' || q.s === 'r';
const kind = q.s === 'b' ? ['rot', 'rubble', 'rot2', 'rubble'][k % 4] : ['rot', 'rot2', 'rot', 'rubble'][k % 4];
return pm_rtTile(b, kind, side ? 5 : 6, side ? 6 : 5, k + (q.s === 'b' ? 5 : q.s === 'r' ? 9 : 0)) || R[1];
});
const flakes = pm_kp(40, 40, (x, y) => {
for (const [fx, fy, big] of [[5, 6, 1], [27, 3, 0], [18, 17, 0], [34, 24, 1], [9, 29, 0], [24, 35, 0]]) {
if (x === fx && y === fy) return big ? '#3c5078' : '#28365c';
if (big && Math.abs(x - fx) + Math.abs(y - fy) === 1) return '#212d4f';
}
return null;
});
const LW = PM_RT_LINE.length, LH = 10;
const mask = pm_kp(LW, LH, (x, y) => y >= PM_RT_LINE[x] ? '#000000' : null);
const edge = pm_kp(LW, LH, (x, y) => {
const t = PM_RT_LINE[x], dr = PM_RT_DRIP[x] || 0;
if (y === t) return x % 6 === 2 ? I[4] : I[3];   // kept dark: the line runs behind the Game modes card's text
if (y > t && y <= t + dr) return y === t + dr ? I[2] : I[3];
if (y === t + 1) return '#120c0a';
return null;
});
const spores = pm_kp(32, 32, (x, y) => {
const h = pm_h(x, y, 611);
return h < 0.012 ? '#2e1d12' : h < 0.02 ? PM_RT.mould[0] : null;
});
const heap = pm_kp(48, 7, (x, y) => {
const top = 2 + Math.round(2.4 * pm_noise(x, 0, 48, 1, 6, 1, 613) + 1.2 * pm_noise(x, 0, 48, 1, 3, 1, 614));
if (y < top) return null;
const h = pm_h(x, y, 615);
if (h < 0.025 && y > top) return PM.O[5];
return y === top ? U[3] : h < 0.3 ? U[2] : U[1];
});
return {
case: winter, band: 8,
screen: pm_well(5, 10, { out: '#070a14', rimL: '#8fdaf8', rimD: '#544224', mid: '#2a3550', gr: '#070a14', wt: '#05070d', wb: '#2a2f45', f: '#0b0e1a', f2: '#101424' }),
slot: pm_well(4, 8, { out: R[0], wt: '#0a0604', wb: R[4], f: '#170e0a', f2: '#1e130c' }),
btn: pm_iceBtn(),
bg: { base: '#10152d', wash: '#9fdcff', layers: [{ L: flakes, at: 'tile' }],
ramp: ['#161e42', '#151c3e', '#141b3a', '#131936', '#121833', '#111630', '#10152d', '#0f142a'] },
fx: null,
split: { case: summer, mask, edge, at: [0.42, 0.66], still: 0.62, dur: 40, steps: 60,
bg: { wash: '#e0734a', layers: [{ L: spores, at: 'tile' }, { L: heap, at: 'bottom' }],
ramp: ['#1b1110', '#1d1210', '#1f1310', '#22140f', '#25150f', '#28160e', '#2b170d', '#2e180c'] } },
col: PM_RT_COL,
};
}
const PRK_INK = '#04050a';
const PRK_G = ['#05070b', '#0b0f16', '#121822', '#1b2330', '#263042', '#334057', '#46546f', '#5f6f8c', '#8696b2', '#b4c0d6'];
const PRK_AU = ['#2b1c03', '#4f3507', '#78520d', '#a06f16', '#c48d22', '#e0ab36', '#f2c656', '#fbde8a', '#fff3c9'];
const PRK_BTN = ['#2e2106', '#5c420e', '#86621a', '#a77d22', '#c8962e', '#e0b24a', '#f0c75a', '#f6d77a', '#fbe8b0'];
const PRK_TIERS = ['bz', 'sv', 'gd', 'pt', 'dm', 'ms'];
const PRK_GRADE = { bz: 'D', sv: 'C', gd: 'B', pt: 'A', dm: 'S', ms: 'SS' };
const PRK_HUE = {
bz: ['#141219', '#24212b', '#38343f', '#4e4a57', '#67626f', '#827d8b', '#a7a2ae', '#d4d0da'],
sv: ['#230f07', '#41190b', '#652812', '#8c3b1a', '#b35325', '#d26f37', '#ea955c', '#f9c59b'],
gd: ['#0a1628', '#122545', '#1b3a68', '#26538e', '#356fb4', '#4f90d4', '#7cb4ec', '#c2defa'],
pt: ['#051f17', '#0a3426', '#104e38', '#196c4e', '#258c66', '#38ad80', '#64cfa1', '#adf2d1'],
dm: ['#2e1d02', '#5a3a06', '#86590c', '#ae7816', '#d29a24', '#eebb3e', '#f9d671', '#fff1bf'],
ms: ['#26072a', '#47104c', '#701a73', '#9a289b', '#c143bd', '#df6fd6', '#f3a5ea', '#ffdcf8'],
};
const PRK_Z = { L: { P: 62, c: 7, rim: 4 }, M: { P: 30, c: 3, rim: 2 }, S: { P: 18, c: 2, rim: 1 }, X: { P: 10, c: 1, rim: 1 } };
const PRK_W = 128, PRK_H = 106;   // the play card's middle, in cells
const PRK_COL = { title: '#f4f6fb', text: '#d5dcea', dim: '#8592ad', btn: '#1f1606', tab: '#d5dcea' };
function prk_put(L, S, ox, oy) { for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) { const c = S.g(x, y); if (c) L.p(ox + x, oy + y, c); } }
const prk_oct = (x, y, x0, y0, x1, y1, a) => x >= x0 && x < x1 && y >= y0 && y < y1
&& (x - x0) + (y - y0) >= a[0] && (x1 - 1 - x) + (y - y0) >= a[1] && (x1 - 1 - x) + (y1 - 1 - y) >= a[2] && (x - x0) + (y1 - 1 - y) >= a[3];
const PRK_BITS = {
D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'], C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'], A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
SS: ['.##..##', '#...#..', '#...#..', '.#...#.', '..#...#', '..#...#', '##..##.'],   // the smallest badge's SS
};
function prk_glyph(ch, w, h, t) {
const M = new Uint8Array(w * h);
if (t <= 1) { const B = PRK_BITS[ch]; for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) M[y * w + x] = B[y][x] === '#' ? 1 : 0; return M; }
const c = Math.max(1, Math.round(t * 1.1)), ci = Math.max(0, c - Math.ceil(t * 0.6)), m = Math.floor(h / 2), mt = m - Math.floor(t / 2), mb = mt + t;
const O = prk_oct;
let f;
if (ch === 'D') f = (x, y) => O(x, y, 0, 0, w, h, [0, c * 1.4, c * 1.4, 0]) && !O(x, y, t, t, w - t, h - t, [0, ci, ci, 0]);
if (ch === 'C') f = (x, y) => O(x, y, 0, 0, w, h, [c, c * 0.6, c * 0.6, c]) && !O(x, y, t, t, w - t, h - t, [ci, 0, 0, ci]) && !(x >= w - t && y >= t && y < h - t);
if (ch === 'B') {
const nd = Math.ceil(t * 0.7);
f = (x, y) => O(x, y, 0, 0, w, h, [0, c, c, 0]) && !O(x, y, t, t, w - t, mt, [0, ci, ci, 0]) && !O(x, y, t, mb, w - t, h - t, [0, ci, ci, 0])
&& !(x >= w - nd && Math.abs(y + 0.5 - m) < x - (w - nd) + 1) && !(y < m && x >= w - Math.max(1, Math.floor(t / 3)));
}
if (ch === 'A') {
const ca = w * 0.4, ca2 = Math.max(0, ca - t * 0.45), cb = Math.round(h * 0.52);
f = (x, y) => O(x, y, 0, 0, w, h, [ca, ca, 0, 0]) && !O(x, y, t, t, w - t, cb, [ca2, ca2, 0, 0]) && !(x >= t && x < w - t && y >= cb + t);
}
if (ch === 'S') {
const cs = Math.ceil(c * 0.8), ce = Math.round(t * 0.7);
f = (x, y) => {
const on = y < t || y >= h - t || (y >= mt && y < mb) || (x < t && y < mb) || (x >= w - t && y >= mt);
if (!on) return false;
if (x + y < c || (w - 1 - x) + (h - 1 - y) < c) return false;                       // its outer corners
if (y < mb && y >= mt && x + (mb - 1 - y) < cs) return false;                        // the spine's turn on the left
if (y >= mt && y < mb && (w - 1 - x) + (y - mt) < cs) return false;                   // and on the right
if (y < t && (w - 1 - x) + (t - 1 - y) < ce) return false;                            // the top stroke's end
if (y >= h - t && x + (y - (h - t)) < ce) return false;                               // the bottom stroke's end
return true;
};
}
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) M[y * w + x] = f(x, y) ? 1 : 0;
return M;
}
function prk_raise(L, m, w, h, ox, oy, E, d) {
const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && m[y * w + x] === 1;
const drop = (x, y) => { for (let k = 1; k <= d; k++) if (at(x - k, y - k)) return k; return 0; };
const any = (x, y) => at(x, y) || drop(x, y);
for (let y = -1; y <= h + d; y++) for (let x = -1; x <= w + d; x++) {
if (any(x, y)) continue;
let n = false; for (let j = -1; j <= 1 && !n; j++) for (let i = -1; i <= 1; i++) if (any(x + i, y + j)) { n = true; break; }
if (n) L.p(ox + x, oy + y, PRK_INK);
}
for (let y = 0; y < h + d; y++) for (let x = 0; x < w + d; x++) if (!at(x, y)) { const k = drop(x, y); if (k) L.p(ox + x, oy + y, k === d ? E[0] : E[1]); }
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
if (!at(x, y)) continue;
const fy = y / h, gl = Math.abs(x + y * 0.8 - w * 0.42) < Math.max(0.6, w * 0.05) && fy < 0.5;
L.p(ox + x, oy + y, !at(x, y - 1) ? E[7] : !at(x - 1, y) ? E[6] : !at(x, y + 1) ? E[3] : !at(x + 1, y) ? E[4] : gl ? E[7] : fy < 0.45 ? E[6] : fy < 0.8 ? E[5] : E[4]);
}
}
function prk_plate(L, ox, oy, z, R, g) {
const { P, c, rim } = PRK_Z[z], f0 = rim + (z === 'X' || z === 'S' ? 1 : 2), G = PRK_G;
for (let y = 0; y < P; y++) for (let x = 0; x < P; x++) {
if (!prk_oct(x, y, 0, 0, P, P, [c, c, c, c])) continue;
const e = [x, y, P - 1 - x, P - 1 - y, x + y - c, (P - 1 - x) + y - c, (P - 1 - x) + (P - 1 - y) - c, x + (P - 1 - y) - c];
const d = Math.min(...e), s = e.indexOf(d), lit = s === 0 || s === 1 || s === 4, mid = s === 5 || s === 7;
let col;
if (d === 0) col = PRK_INK;
else if (d <= rim) col = d === 1 && lit ? R[8] : lit ? (d === rim && rim > 2 ? R[6] : R[7]) : mid ? R[5] : (d === 1 ? R[2] : R[3]);
else if (d < f0) col = PRK_INK;
else {
const fx = x - f0, fy = y - f0, up = fy < (P - 2 * f0) * 0.35, grid = g && (fx % g === g - 1 || fy % g === g - 1);
col = grid ? (up ? G[3] : G[2]) : up ? G[2] : G[1];
}
L.p(ox + x, oy + y, col);
}
return f0;
}
function prk_wing(t, R) {
const lens = t === 3 ? [16, 12, 8] : t === 4 ? [21, 16, 11, 6] : [26, 21, 16, 11], hb = 6, th = 5, rise = Math.floor((lens[0] - 1) / 4);
const w = lens[0] + 1, h = rise + lens.length * hb + 1, id = new Int8Array(w * h).fill(-1), L = Layer(w, h);
lens.forEach((n, r) => { for (let j = 0; j < n; j++) {
const top = rise + r * hb - Math.floor(j / 4), tj = th - Math.max(0, j - (n - 4));
for (let q = 0; q < tj; q++) { id[(top + q) * w + j] = r; L.p(j, top + q, q === 0 ? R[8] : q === tj - 1 ? R[3] : j > n * 0.6 ? R[5] : R[6]); }
} });
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {   // ink round and between the feathers
if (id[y * w + x] >= 0) continue;
let n = false; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h && id[Y * w + X] >= 0) n = true; }
if (n) L.p(x, y, PRK_INK);
}
return { L, w, h, rise };
}
function prk_crown(t) {
const two = t === 5, w = two ? 45 : 35, h = two ? 21 : 18, band = 6, E = PRK_HUE.dm;
const pts = two ? [[2, 8], [w * 0.26, 4], [w / 2, 1], [w * 0.74, 4], [w - 3, 8]] : [[3, 5], [w / 2, 1], [w - 4, 5]];
const m = new Uint8Array(w * h);
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
m[y * w + x] = y >= h - band - 1 || pts.some(([cx, ay]) => y >= ay + 2 && Math.abs(x + 0.5 - cx) <= (y - ay - 2) * (two ? 0.62 : 0.5) + 1) ? 1 : 0;
const L = Layer(w + 2, h + 2);
prk_raise(L, m, w, h, 1, 1, E, 1);
for (const [cx, ay] of pts) {
const x = Math.round(cx), y = ay + 1;
for (const [i, j] of [[0, 0], [-1, 1], [0, 1], [1, 1], [0, 2]]) L.p(1 + x + i, y + j, PRK_INK);
L.p(1 + x, 1 + y, cx === w / 2 && two ? '#ffd6f6' : '#ffffff'); L.p(1 + x, y, PRK_INK);
}
if (two) { const gx = Math.round(w / 2) - 2, gy = h - band; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) L.p(1 + gx + i, 1 + gy + j, j === 0 || i === 0 ? '#ffc4f1' : j === 3 || i === 4 ? '#7d1a7a' : '#dd52d0'); L.p(2 + gx, 2 + gy, '#ffffff'); }
else { const gx = Math.round(w / 2) - 1, gy = h - band + 1; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) L.p(1 + gx + i, 1 + gy + j, j === 0 || i === 0 ? '#ff9a9a' : '#c4263a'); L.p(1 + gx, 1 + gy, '#ffffff'); }
return L;
}
function prk_badge(k, div, z) {
const t = PRK_TIERS.indexOf(k), { P, c } = PRK_Z[z], big = z === 'L', R = t >= 4 ? PRK_AU : PRK_G;
const bw = big && t >= 2 ? 4 : 0, wing = big && t >= 3 ? prk_wing(t, R) : null, ww = wing ? wing.w : 0;
const crown = big && t >= 4 ? prk_crown(t) : null, ch = crown ? crown.h - 3 : 0;
const W = P + 2 * (bw + ww), H = P + ch, px = bw + ww, py = ch;
const L = Layer(W, H);
if (wing) {   // the wings, their top feather level with the block's top corner
const wy = py + c + 3 - wing.rise;
for (let y = 0; y < wing.h; y++) for (let x = 0; x < wing.w; x++) { const v = wing.L.g(x, y); if (v) { L.p(px - bw - 1 - x, wy + y, v); L.p(px + P + bw + x, wy + y, v); } }
}
if (bw) for (const side of [-1, 1]) {   // the brackets
const x0 = side < 0 ? px - bw : px + P, y0 = py + Math.round(P * 0.28), h = Math.round(P * 0.44);
for (let y = 0; y < h; y++) for (let x = 0; x < bw; x++)
L.p(x0 + x, y0 + y, x === 0 || y === 0 || x === bw - 1 || y === h - 1 ? PRK_INK : y === 1 ? R[8] : y === h - 2 ? R[3] : x === (side < 0 ? 1 : bw - 2) ? R[6] : R[5]);
}
const f0 = prk_plate(L, px, py, z, R, big ? 9 : 0);
if (t >= 1 && (big || z === 'M')) {   // the studs
const s = big ? 2 : 1, o = f0 + (big ? 2 : 1);
for (const [sx, sy] of [[o, o], [P - o - s, o], [o, P - o - s], [P - o - s, P - o - s]]) for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) L.p(px + sx + i, py + sy + j, i + j === 0 ? R[8] : R[5]);
}
if (crown) prk_put(L, crown, px + Math.round((P - crown.w) / 2), 0);
const inner = P - 2 * f0, E = PRK_HUE[k], g0 = PRK_GRADE[k], two = g0 === 'SS', sign = div === 'III' ? '-' : div === 'I' ? '+' : '';
const [lw, lh, lt, d] = { L: [28, 34, 8, 3], M: [13, 16, 4, 1], S: [8, 10, 2, 1], X: [5, 7, 1, 0] }[z];
if (z === 'X') {
// SS at this size: two narrow S side by side, so it doesn't read as a plain S.
const B = two ? PRK_BITS.SS : PRK_BITS[g0], bw = B[0].length, ox = two ? 1 : 2;
for (let y = 0; y < 7; y++) for (let x = 0; x < bw; x++) if (B[y][x] === '#') L.p(px + ox + x, py + 1 + y, y === 0 ? E[7] : E[6]);
} else {
const gw = two ? Math.round(lw * 0.68) : lw, gap = big ? 2 : 1, M = prk_glyph(two ? 'S' : g0, gw, lh, two ? Math.max(1, lt - (big ? 2 : 1)) : lt);
const shift = sign && (big || z === 'M') ? -Math.round(inner * 0.08) : 0, tw = two ? gw * 2 + gap : lw;
const lx = px + f0 + Math.floor((inner - tw - d) / 2) + shift, ly = py + f0 + Math.floor((inner - lh - d) / 2);
prk_raise(L, M, gw, lh, lx, ly, E, d);
if (two) prk_raise(L, M, gw, lh, lx + gw + gap, ly, E, d);
}
if (sign && (big || z === 'M')) {
const u = big ? 3 : 2, x = Math.round(px + P - f0 - (big ? 6 : 4) - u * 1.5), y = py + f0 + (big ? 6 : 3);
const cells = sign === '+' ? [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]] : [[0, 1], [1, 1], [2, 1]], S = new Uint8Array(9 * u * u);
for (const [i, j] of cells) for (let q = 0; q < u; q++) for (let p = 0; p < u; p++) S[(j * u + q) * 3 * u + i * u + p] = 1;
prk_raise(L, S, 3 * u, 3 * u, x, y, ['#1a1d24', '#2a2e38', '#5b6070', '#8a90a0', '#b8bdc9', '#d9dde5', '#eef0f5', '#ffffff'], big ? 1 : 0);
}
return L;
}
function prk_scene(k, div) {
const W = PRK_W, H = PRK_H, E = PRK_HUE[k], { P } = PRK_Z.L, B = prk_badge(k, div, 'L');
const bx = Math.round((W - B.w) / 2), by = Math.round((H - P) / 2) - (B.h - P), cx = W / 2, cy = H / 2;
const L = pm_kp(W, H, (x, y) => {
const g = (x % 8 === 7 || y % 8 === 7) ? '#0f141d' : '#090c13';
const r = Math.max(Math.abs(x + 0.5 - cx) / 46, Math.abs(y + 0.5 - cy) / 40);   // a squared light, stepped
return r < 0.75 ? mix(g, E[4], 0.13) : r < 1 ? mix(g, E[4], 0.07) : r < 1.3 ? mix(g, E[4], 0.03) : g;
});
prk_put(L, B, bx, by);
return L;
}
function pm_rankedWall() {
const C = 8, T = 24, G = PRK_G;
const kase = pm_frame(C, T, q => {
const { x, y } = q;
if (q.d === 0) return PRK_INK;
const X = x % 8, Y = y % 8;
if (X === 0 || Y === 0) return PRK_INK;   // the seams
const v = pm_h(Math.floor(x / 8), Math.floor(y / 8), 7), f = v < 0.2 ? 2 : v < 0.6 ? 0 : 1;
const F = [[G[8], G[7], G[5], G[3], G[4]], [G[7], G[6], G[4], G[2], G[3]], [G[9], G[8], G[6], G[4], G[5]]][f];
if (X === 1 && Y === 1) return f === 2 ? '#ffffff' : F[0];
return Y === 1 ? F[0] : X === 1 ? F[1] : Y === 7 ? F[3] : X === 7 ? F[4] : F[2];
});
const grid = pm_kp(8, 8, (x, y) => x === 7 || y === 7 ? '#0e121a' : null);
const garbage = pm_kp(80, 16, (x, y) => {
const i = Math.floor(x / 8), j = Math.floor(y / 8), X = x % 8, Y = y % 8;
if ((j === 0 && (i === 3 || i === 7 || i === 8)) || (j === 1 && i === 5)) return null;   // the holes
if (X === 7 || Y === 7) return '#07090e';
return Y === 0 ? '#1d2330' : X === 0 ? '#181e2a' : Y === 6 ? '#0d1017' : '#131823';
});
const fall = pm_kp(48, 120, () => null);
for (const [i, j] of [[0, 0], [1, 0], [2, 0], [1, 1]]) for (let q = 0; q < 7; q++) for (let p = 0; p < 7; p++)
fall.p(12 + i * 8 + p, 20 + j * 8 + q, q === 0 ? '#1a2030' : p === 0 ? '#161c29' : q === 6 ? '#0e1219' : '#131925');
const A = PRK_BTN;
return {
case: kase, band: 8,
screen: pm_well(5, 10, { out: PRK_INK, rimL: G[7], rimD: G[2], mid: G[4], gr: PRK_INK, wt: '#04060a', wb: G[3], f: '#090c13', f2: '#0c1019' }),
slot: pm_well(4, 8, { out: PRK_INK, wt: '#04060a', wb: G[3], f: '#0b0f17', f2: '#0e131c' }),
btn: pm_btn({ ink: A[0], lip: A[8], lt: A[7], rt: A[4], up: A[6], lo: A[5], foot: [A[3], A[2], A[1], A[0]], under: '#03050a' }),
bg: { base: '#0a0d14', wash: '#8fa3c8', layers: [{ L: grid, at: 'tile' }, { L: garbage, at: 'bottom' }],
ramp: ['#121722', '#111620', '#10141e', '#0f131c', '#0e121a', '#0d1118', '#0c1016', '#0b0f15'] },
fx: { L: fall, kind: 'drift', dx: 0, dy: 120, dur: 40, h: 1, o: 1 },
col: PRK_COL,
};
}
function prk_icon() {
const L = Layer(16, 16), R = PRK_AU, E = PRK_HUE.dm, B = PRK_BITS.S;
for (let y = 1; y < 15; y++) for (let x = 1; x < 15; x++) {
if (!prk_oct(x, y, 1, 1, 15, 15, [2, 2, 2, 2])) continue;
const e = Math.min(x - 1, y - 1, 14 - x, 14 - y, x + y - 4, 14 - x + y - 3, 28 - x - y - 2, x + 14 - y - 3);
L.p(x, y, e <= 0 ? PRK_INK : e === 1 ? (x + y < 15 ? R[7] : R[3]) : e === 2 ? PRK_INK : y < 7 ? PRK_G[2] : PRK_G[1]);
}
for (let y = 0; y < 7; y++) for (let x = 0; x < 5; x++) if (B[y][x] === '#') { L.p(6 + x, 5 + y, PRK_INK); L.p(5 + x, 4 + y, y < 3 ? E[7] : E[6]); }
return L;
}
function prk_css(url) {
const P = ':root[data-px]:not(#hx) ', out = [], Z = (B, sel) => `${P}${sel}{width:${B.w * 2}px;height:${B.h * 2}px;--rki:${url(B)}}`;
out.push(`${P}[data-i="ranked"]{--pxm:${url(prk_icon())}}`);
out.push(`${P}.rk-scene{background:var(--rks) center/${PRK_W * 2}px ${PRK_H * 2}px no-repeat;image-rendering:pixelated}`);
for (const k of PRK_TIERS) for (const div of k === 'ms' ? [''] : ['III', 'II', 'I']) out.push(`${P}.rk-scene[data-k="${k}"][data-d="${div}"]{--rks:${url(prk_scene(k, div))}}`);
out.push(`${P}.rkb:not(.rk-slot),${P}.pk-tiers i{clip-path:none;border-radius:0;box-shadow:none;background:var(--rki) center/100% 100% no-repeat;image-rendering:pixelated;color:transparent;font-size:0}`);
out.push(`${P}.rkb:not(.rk-slot)::after{display:none}${P}.rkb.dim:not(.rk-slot){opacity:1;filter:brightness(.5) saturate(.6)}`);
for (const z of ['L', 'M', 'S', 'X']) for (const k of PRK_TIERS) for (const div of k === 'ms' ? [''] : ['', 'III', 'II', 'I'])
out.push(Z(prk_badge(k, div, z), `.rkb.${k}.rk-${z}[data-d="${div}"]`));
for (const [c, k, div, z] of [['t1', 'sv', '', 'S'], ['t3', 'gd', 'II', 'M'], ['t2', 'pt', '', 'S']]) out.push(Z(prk_badge(k, div, z), `.pk-tiers .${c}`));
return out.join('\n');
}
const PM_ALL = { classic: pm_classicDusk, puzzle: pm_puzzle, bounty: pm_bounty, chaos: pm_chaos, amnesia: pm_amnesia, rot: pm_rotThaw,
dig: pm_dig, blitz: pm_blitz, random: pm_randomDice, ranked: pm_rankedWall };   // pm_rankedWall is in ranked.js
function home_modes() {
if (!home_modes.m) { home_modes.m = {}; for (const [k, f] of Object.entries(PM_ALL)) home_modes.m[k] = f(); }
return home_modes.m;
}
return { modes: home_modes, rkb: url => prk_css(url) };
},
