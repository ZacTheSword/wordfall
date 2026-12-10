/* <px-scenes> Shop looks: the pixel-art traders, our own drawings. Each look gives { scene, door, kit, times, home }:
   scene(W, H, t, st) a layer of #rrggbb cells (H = 120, W from 200 up; st is the trader coming in or reacting),
   door(W, H, p) its full-screen door (p 0 shut, 1 open), kit() the pixel pieces its shop is built from, the
   lengths of its moves, and home(W, H, where) its menu theme's backdrop ({ base, fx(t) }, where = menu or game).
   classic is the Wordfall kit and backdrop; icons are the pixel icons. Built on first use.
   Generated from art/shop-trader (px.js, lib/*.js, home/*.js): edit those, then run python art/shop-trader/home/build.py --ship. */
const PXS = (() => {
function Layer(w, h) {
const d = new Array(w * h).fill(null);
const o = { w, h, d, mode: 'over' };
o.p = (x, y, c) => {
x = Math.floor(x); y = Math.floor(y);
if (x < 0 || y < 0 || x >= w || y >= h || !c) return o;
const i = y * w + x;
if (o.mode === 'in' && !d[i]) return o;
if (o.mode === 'under' && d[i]) return o;
d[i] = c;
return o;
};
o.g = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? null : d[y * w + x];
o.rect = (x, y, rw, rh, c, pat) => { for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) if (!pat || pat(x + i, y + j)) o.p(x + i, y + j, c); return o; };
o.poly = (pts, c, pat) => {
let y0 = Infinity, y1 = -Infinity;
for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
const yc = y + 0.5, xs = [];
for (let i = 0; i < pts.length; i++) {
const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
if ((ay <= yc && by > yc) || (by <= yc && ay > yc)) xs.push(ax + (yc - ay) / (by - ay) * (bx - ax));
}
xs.sort((a, b) => a - b);
for (let k = 0; k + 1 < xs.length; k += 2)
for (let x = Math.ceil(xs[k] - 0.5); x <= Math.floor(xs[k + 1] - 0.5); x++) if (!pat || pat(x, y)) o.p(x, y, c);
}
return o;
};
o.ell = (cx, cy, rx, ry, c, pat) => {
for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
if (dx * dx + dy * dy <= 1 && (!pat || pat(x, y))) o.p(x, y, c);
}
return o;
};
o.line = (x0, y0, x1, y1, c, wd = 1) => {
x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
let e = dx + dy;
for (;;) {
o.rect(x0, y0, wd, wd, c);
if (x0 === x1 && y0 === y1) break;
const e2 = 2 * e;
if (e2 >= dy) { e += dy; x0 += sx; }
if (e2 <= dx) { e += dx; y0 += sy; }
}
return o;
};
o.outline = (c) => {
const add = [];
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!d[y * w + x] && (o.g(x - 1, y) || o.g(x + 1, y) || o.g(x, y - 1) || o.g(x, y + 1))) add.push([x, y]);
for (const [x, y] of add) d[y * w + x] = c;
return o;
};
o.text = (x, y, s, c) => {
for (const ch of s) { const g = GLYPH[ch]; if (g) g.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') o.p(x + i, y + j, c); })); x += (g ? g[0].length : 3) + 1; }
return o;
};
o.with = (mode, fn) => { const m = o.mode; o.mode = mode; fn(o); o.mode = m; return o; };
o.outlineSel = (k = 0.72, ink = '#0b0a10') => {
const add = [];
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
if (d[y * w + x]) continue;
const n = o.g(x, y - 1) || o.g(x - 1, y) || o.g(x + 1, y) || o.g(x, y + 1);
if (n) add.push([x, y, mix(n, ink, k)]);
}
for (const [x, y, c] of add) d[y * w + x] = c;
return o;
};
o.put = (L, dx = 0, dy = 0) => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { const c = L.d[y * L.w + x]; if (c) o.p(x + dx, y + dy, c); } return o; };
return o;
}
const GLYPH = {
W: ['10001', '10001', '10101', '10101', '01010'], M5: ['10001', '11011', '10101', '10001', '10001'], O: ['111', '101', '101', '101', '111'], R: ['110', '101', '110', '101', '101'], D: ['110', '101', '101', '101', '110'],
A: ['010', '101', '111', '101', '101'], S: ['011', '100', '010', '001', '110'], E: ['111', '100', '110', '100', '111'], L: ['100', '100', '100', '100', '111'],
T: ['111', '010', '010', '010', '010'], G: ['011', '100', '101', '101', '011'], M: ['101', '111', '101', '101', '101'], Q: ['111', '101', '101', '111', '001'],
Z: ['111', '001', '010', '100', '111'], K: ['101', '110', '100', '110', '101'], X: ['101', '101', '010', '101', '101'], F: ['111', '100', '110', '100', '100'],
B: ['110', '101', '110', '101', '110'], C: ['011', '100', '100', '100', '011'], H: ['101', '101', '111', '101', '101'], I: ['111', '010', '010', '010', '111'],
J: ['001', '001', '001', '101', '010'], N: ['101', '111', '111', '101', '101'], P: ['110', '101', '110', '100', '100'], U: ['101', '101', '101', '101', '111'],
V: ['101', '101', '101', '101', '010'], Y: ['101', '101', '010', '010', '010'],
};
const dith = (x, y) => ((x + y) & 1) === 0;          // checkerboard
const dith4 = (x, y) => (x & 1) === 0 && (y & 1) === 0; // one in four
const stack = (w, h, layers) => { const out = Layer(w, h); for (const L of layers) for (let i = 0; i < L.d.length; i++) if (L.d[i]) out.d[i] = L.d[i]; return out; };
function paint(canvas, L) {
canvas.width = L.w; canvas.height = L.h;
const cx = canvas.getContext('2d'), im = cx.createImageData(L.w, L.h);
for (let i = 0; i < L.d.length; i++) {
const c = L.d[i]; if (!c) continue;
const n = parseInt(c.slice(1), 16);
im.data[i * 4] = n >> 16; im.data[i * 4 + 1] = (n >> 8) & 255; im.data[i * 4 + 2] = n & 255; im.data[i * 4 + 3] = 255;
}
cx.putImageData(im, 0, 0);
}
function rnd(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function sky(L, bands, x0 = 0, x1 = L.w) {
for (let y = 0; y < L.h; y++) {
let bi = 0; for (let i = 0; i < bands.length; i++) if (y >= bands[i][0]) bi = i;
const nb = bands[bi + 1];
for (let x = x0; x < x1; x++) L.p(x, y, nb && y >= nb[0] - 2 && dith(x, y) ? nb[1] : nb && y === nb[0] - 3 && dith4(x, y) ? nb[1] : bands[bi][1]);
}
}
function mix(a, b, t) {
const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
const ch = s => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t);
return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
}
function glow(L, cx, cy, rings) {
rings.forEach(([r, c, t], k) => {
for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, cur = L.g(x, y);
if (!cur || dx * dx + dy * dy > r * r) continue;
if (k === 0 && !dith(x, y)) continue;
L.d[y * L.w + x] = mix(cur, c, t);
}
});
}
const LOAD = {
