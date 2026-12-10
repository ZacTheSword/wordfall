icons: () => {
function icons_paint(L, rows, pal, dx = 0, dy = 0) {
for (let y = 0; y < rows.length; y++) {
if (rows[y].length > L.w) throw new Error('icons: row ' + y + ' is ' + rows[y].length + ' wide: ' + rows[y]);
for (let x = 0; x < rows[y].length; x++) {
const ch = rows[y][x];
if (ch === '.' || ch === ' ') continue;
const c = pal[ch];
if (!c) throw new Error('icons: no colour for "' + ch + '"');
L.p(x + dx, y + dy, c);
}
}
return L;
}
function icons_line(L, k = 0.8) { return L.outlineSel(k, '#120c18'); }
function icons_make(w, h, rows, pal) { return icons_line(icons_paint(Layer(w, h), rows, pal)); }
function icons_stack(w, h, layers) { const o = Layer(w, h); for (const L of layers) o.put(L); return o; }
function icons_tone(ramp, v) { const n = ramp.length, i = Math.round((1 - v) / 2 * (n - 1)); return ramp[Math.max(0, Math.min(n - 1, i))]; }
function icons_bevel(L, w, h, mask, R) {
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
if (!mask(x, y)) continue;
let nx = 0, ny = 0;
for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && !mask(x + i, y + j)) { nx += i; ny += j; }
if (!nx && !ny) { L.p(x, y, R[2]); continue; }
const lit = -(nx + ny) / (Math.hypot(nx, ny) * Math.SQRT2);
L.p(x, y, lit > 0.3 ? R[0] : lit < -0.3 ? R[3] : R[1]);
}
return L;
}
function icons_ball(L, cx, cy, rx, ry, ramp, bias = 0) {
for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry, q = nx * nx + ny * ny;
if (q > 1) continue;
const nz = Math.sqrt(1 - q), lam = -0.55 * nx - 0.62 * ny + 0.56 * nz;
L.p(x, y, icons_tone(ramp, lam * 1.6 - 0.35 + bias));
}
return L;
}
function home_icons() {
if (home_icons.memo) return home_icons.memo;
const CR = ['#fbf3da', '#e2d6b8', '#c4b190', '#a08b70', '#6f5c57'];   // cream: letter tiles, paper
const GM = ['#effdff', '#a5e8f4', '#58c6e2', '#2a82ad', '#1d4c7a'];   // gem
const AU = ['#fff4bf', '#f6d77a', '#dba43f', '#a2662c', '#653a26'];   // gold and brass
const FE = ['#e6e8f0', '#aeb2c4', '#767b96', '#4b4c68', '#2f2c44'];   // iron
const WD = ['#d49a5e', '#a9693b', '#7a452b', '#4b2a22'];              // wood
const RB = ['#f39aa0', '#d9566e', '#a2334f', '#5f1f3c'];              // ruby, oxblood leather
const FL = ['#fff7cf', '#ffd54d', '#ff9a3c', '#e0532f', '#992a34'];   // flame
const LF = ['#dcf78f', '#9ccf58', '#5b963f', '#335c3a'];              // leaf
const NV = ['#9a96cf', '#625d9c', '#433d72', '#2b2550'];              // night cloth
const ST = ['#c7bdd4', '#9a90b0', '#6c6588', '#47405f'];              // stone
const GL = ['#e3f4f8', '#9fc3d2', '#5f8199', '#2b3450'];              // glass
const INK = '#231c2c', HOLE = '#1a1424';
const M_CLASSIC = ['#fff3c4', '#f1cf74', '#c99a45', '#8a5a2e'];
const M_PUZZLE = ['#dcfff4', '#6fe3c4', '#33a593', '#1c6467'];
const M_BOUNTY = ['#fff1b8', '#ffc94a', '#d9902c', '#8f5223'];
const M_ROT = ['#f8b8a4', '#e0736a', '#a8474f', '#5e2838'];
const M_CHAOS = ['#ffc2dc', '#ff4f9a', '#c22d72', '#721c4f'];
const M_AMN = ['#efeaff', '#b8a7ff', '#8574d4', '#53459a', '#342a66'];
const M_DIG = ['#fff0c0', '#ffc46a', '#ff9a4d', '#c55f2e', '#7a3424'];
const M_BLITZ = ['#f3ffc8', '#c8f560', '#8cbc3a', '#527a2c'];
const ICE = ['#ffffff', '#d4eef8', '#9cc8e2', '#6a8fbd'];
const ui = {}, mode = {};
const r4 = (R) => ({ a: R[0], b: R[1], c: R[2], d: R[3] });
const bev = (R) => [R[0], R[1], R[1], R[3]];
ui.gem = icons_make(12, 12, [
'............',
'............',
'...waaaab...',
'..wwbaabcc..',
'.wwbbabbccd.',
'.bbbaaccddd.',
'..bbaaccdd..',
'...baacdd...',
'....bacd....',
'.....ad.....',
'............',
'............'], { w: GM[0], a: GM[1], b: GM[2], c: GM[3], d: GM[4] });
ui.flame = icons_make(12, 12, [
'............',
'......d.....',
'.....dr.....',
'..d..ror....',
'..rd.royr...',
'.dor.oyyor..',
'.roooyyyyor.',
'.royyyywyyr.',
'.roywwwwyor.',
'.royywwwyor.',
'..rooyyyor..',
'............'], { w: FL[0], y: FL[1], o: FL[2], r: FL[3], d: FL[4] });
ui.clock = icons_make(12, 12, [
'............',
'.....BCD....',
'....ABBBC...',
'...AWWWWFC..',
'..AWWWKFFFC.',
'..BWWFKFFGD.',
'..BWFFKKKGD.',
'..BFFFFFGGD.',
'..CFFFGGGGD.',
'...CGGGGGD..',
'....CDDDD...',
'............'], { A: AU[0], B: AU[1], C: AU[2], D: AU[3], W: CR[0], F: CR[1], G: CR[2], K: INK });
{
const G = [
'............',
'.....##.....',
'..##.##.##..',
'..########..',
'...######...',
'.####..####.',
'.####..####.',
'...######...',
'..########..',
'..##.##.##..',
'.....##.....',
'............'];
const m = (x, y) => y >= 0 && y < 12 && G[y][x] === '#';
ui.gear = icons_line(icons_bevel(Layer(12, 12), 12, 12, m, [FE[0], FE[1], FE[1], FE[3]]));
}
ui.book = icons_make(12, 12, [
'............',
'.sbLLLLLLe..',
'.sbLeeeeemp.',
'.GGeppppemP.',
'.sbepqqpemp.',
'.sbeppppemP.',
'.sbeeeeeemp.',
'.GGeeeeeemP.',
'.sbeeeeeemp.',
'.sbmmmmmmMP.',
'..pPpPpPpPp.',
'............'], { s: RB[3], b: RB[2], L: RB[0], e: RB[1], m: RB[2], M: RB[3], G: AU[1], p: CR[1], P: CR[2], q: CR[3] });
ui.scroll = icons_make(12, 12, [
'............',
'.wabbbbbbcw.',
'.Wccccccccx.',
'..abbbbbbc..',
'..addddbbc..',
'..abbbbbbc..',
'..adddbddc..',
'..abbbbbbc..',
'..addbbrbc..',
'.wabbbrRrcw.',
'.Wcccccsccx.',
'............'], { a: CR[0], b: CR[1], c: CR[2], d: CR[3], r: RB[1], R: RB[0], s: RB[2], w: WD[0], W: WD[2], x: WD[3] });
const CAPP = { H: '#d6d3f7', A: '#a19dd6', B: '#7d78b8', C: NV[2], D: NV[3], E: '#342e5c', u: AU[0], t: AU[1], T: AU[2] };
ui.cap = icons_make(12, 12, [
'............',
'.....HA.....',
'...HHAABB...',
'.HHAAuuTTTt.',
'.DDAABBBBDt.',
'...DDBBDD.t.',
'...CCDDEE.t.',
'...CCCEEE.u.',
'....CEEE..T.',
'..........T.',
'............',
'............'], CAPP);
ui.flask = icons_make(12, 12, [
'............',
'.....cC.....',
'....gGGH....',
'.....gq.....',
'.....gq.....',
'....gqqH....',
'...gqqqqH...',
'..glllllmH..',
'.gmmwmmmmnH.',
'.gmmmmmwnnH.',
'.HHHHHHHHHH.',
'............'], { c: WD[0], C: WD[2], g: GL[0], G: GL[1], H: GL[2], q: GL[3], l: LF[0], m: LF[1], n: LF[2], w: '#f4ffd8' });
ui.star = icons_make(12, 12, [
'............',
'.....ab.....',
'.....ab.....',
'....aabb....',
'.aaaaabbbbc.',
'..aaaabbbc..',
'...aabbbc...',
'...abbccc...',
'..abc..ccd..',
'..ac....cd..',
'............',
'............'], r4(AU));
ui.trophy = icons_make(12, 12, [
'............',
'..abbbbbbc..',
'.bbabbbbccc.',
'.b.abbbbc.d.',
'..babbbccd..',
'....abcc....',
'.....bc.....',
'.....bd.....',
'....abcd....',
'..wwwwwwWW..',
'..WWWWWWXX..',
'............'], { a: AU[0], b: AU[1], c: AU[2], d: AU[3], w: WD[1], W: WD[2], X: WD[3] });
ui.crown = icons_make(12, 12, [
'............',
'.a...ab...c.',
'.a...ab...c.',
'.ab.abbc.cc.',
'.abbabbcbcc.',
'.abbbbbcccd.',
'.abbbbbcccd.',
'.cccccccddd.',
'.bbrbbgbbrd.',
'.cccccccddd.',
'............',
'............'], { a: AU[0], b: AU[1], c: AU[2], d: AU[3], r: RB[1], g: GM[2] });
ui.lock = icons_make(12, 12, [
'............',
'....STTU....',
'...S....U...',
'...S....U...',
'...S....U...',
'..aaaaaaab..',
'..abbkkbbc..',
'..abbkkbbc..',
'..abbbkbcc..',
'..bcccccccd.',
'..cddddddd..',
'............'], { S: FE[0], T: FE[1], U: FE[2], a: AU[0], b: AU[1], c: AU[2], d: AU[3], k: HOLE });
ui.chat = icons_make(12, 12, [
'............',
'...abbbbbc..',
'..abbbbbbbc.',
'..abbbbbbbc.',
'..abkbkbkbc.',
'..abbbbbbbc.',
'..bccccccdd.',
'...bcccccd..',
'...bc.......',
'..b.........',
'............',
'............'], { a: CR[0], b: CR[1], c: CR[2], d: CR[3], k: INK });
{
const back = icons_make(12, 12, [
'............',
'.......ab...',
'......abbc..',
'......abbc..',
'.......cc...',
'............',
'......abbc..',
'.....abbbcd.',
'.....bbbccd.',
'.....bbccdd.',
'............',
'............'], { a: GM[1], b: GM[2], c: GM[3], d: GM[4] });
const front = icons_make(12, 12, [
'............',
'............',
'............',
'...ab.......',
'..abbc......',
'..abbc......',
'...cc.......',
'............',
'..aabc......',
'.abbbbc.....',
'.bbbccd.....',
'............'], r4(CR));
ui.friends = icons_stack(12, 12, [back, front]);
}
ui.inbox = icons_make(12, 12, [
'............',
'............',
'..abbbbbbc..',
'..bdbbbbdc..',
'..bbdbbdbc..',
'.XbbbrRbbcX.',
'.XbbbbrbbcX.',
'.wwwwwwwwwW.',
'.wWWWYYWWWX.',
'.wWWWWWWWWX.',
'.XXXXXXXXXY.',
'............'], { a: CR[0], b: CR[1], c: CR[2], d: CR[3], r: RB[1], R: RB[0], w: WD[0], W: WD[1], X: WD[2], Y: WD[3] });
ui.horn = icons_make(12, 12, [
'............',
'.........ab.',
'........abc.',
'.mAAAAAAabc.',
'.MCCCCCCbcd.',
'...rRRR.ccd.',
'...rRyR..dd.',
'...rRRR.....',
'...rRRR.....',
'...r..R.....',
'............',
'............'], { a: AU[0], b: AU[1], c: AU[2], d: AU[3], A: AU[1], C: AU[2], m: AU[2], M: AU[3], r: RB[1], R: RB[2], y: AU[1] });
ui.hourglass = icons_make(12, 12, [
'............',
'.wwwwwwwwwX.',
'..gqqqqqqG..',
'..gqssssqG..',
'...gsssSG...',
'....gsSG....',
'....gsqG....',
'...gqsqqG...',
'..gqqsSqqG..',
'..gsssSSSG..',
'.WXXXXXXXXX.',
'............'], { w: WD[0], W: WD[1], X: WD[2], g: GL[0], G: GL[2], q: GL[3], s: AU[1], S: AU[2] });
ui.bag = icons_make(12, 12, [
'............',
'...a.bb.c...',
'...abbbbc...',
'....ttTT....',
'...abbbbc...',
'..abbbbbbc..',
'.aabbbbbbcd.',
'.abbbbbbccd.',
'.abbbbbbccd.',
'.bbbbbbccdd.',
'..cccccddd..',
'............'], { a: WD[0], b: WD[1], c: WD[2], d: WD[3], t: AU[1], T: AU[2] });
ui.tiles = icons_make(12, 12, [
'............',
'.aaab..aaab.',
'.abbc..abbc.',
'.abbc..abbc.',
'.dddd..dddd.',
'............',
'............',
'.aaab..aaab.',
'.abbc..abbc.',
'.abbc..abbc.',
'.dddd..dddd.',
'............'], r4(CR));
{
const m = (x, y) => x >= 2 && y >= 1 && y <= 10 && x - 2 <= (y <= 5 ? (y - 1) * 2 : (10 - y) * 2);
ui.play = icons_line(icons_bevel(Layer(12, 12), 12, 12, m, bev(CR)));
}
ui.back = icons_make(12, 12, [
'............',
'............',
'....a.......',
'...aa.......',
'..aab.......',
'.aabbbbbbbb.',
'.bccccccccd.',
'..bcc.......',
'...cd.......',
'....d.......',
'............',
'............'], r4(CR));
ui.eye = icons_make(12, 12, [
'............',
'............',
'............',
'....DDDD....',
'..DwwIiwWD..',
'.wwwIkkiWWG.',
'.WwwIkkiWGG.',
'..WGIiiIGG..',
'....GGGG....',
'............',
'............',
'............'], { w: CR[0], W: CR[1], G: CR[2], D: CR[3], I: GM[3], i: GM[2], k: INK });
ui.podium = icons_make(12, 12, [
'............',
'....yyyy....',
'....YYYZ....',
'....abbc....',
'.sssabbc....',
'.SSTaggc....',
'.abcabbcxxx.',
'.abcabbcXXw.',
'.abcabbcdbc.',
'.abcabbcdbc.',
'.dddddddddd.',
'............'], { y: AU[1], Y: AU[2], Z: AU[3], g: AU[1], s: FE[0], S: FE[1], T: FE[2], x: WD[0], X: WD[1], w: WD[2], a: ST[0], b: ST[1], c: ST[2], d: ST[3] });
ui.globe = icons_make(12, 12, [
'............',
'....aabb....',
'..aaLaaLbb..',
'..aLaaabLb..',
'.aaLaaabLbc.',
'.aaLabbbLcc.',
'.LLLLLLLLLL.',
'.abLbbbcLcd.',
'..bLbccdLd..',
'..bcLccLdd..',
'....ccdd....',
'............'], { a: GM[1], b: GM[2], c: GM[3], d: GM[3], L: GM[4] });
ui.profile = icons_make(12, 12, [
'............',
'....abbc....',
'....abbc....',
'....abbc....',
'.....cc.....',
'............',
'..abbccbbc..',
'.abbbccbbcd.',
'.abbbbbbccd.',
'.abbbbbbccd.',
'.bbbbbbcccd.',
'............'], r4(CR));
{
const m = (x, y) => y >= 1 && y <= 10 && x >= 1 && x <= 10 && (x - y === 0 || x - y === 1 || x + y === 11 || x + y === 10) && !(y === 10 && (x === 11 || x === 0));
ui.close = icons_line(icons_bevel(Layer(12, 12), 12, 12, m, [CR[0], CR[1], CR[1], CR[2]]));
}
mode.classic = icons_make(16, 16, [
'................',
'..AAAAAAAAAAAb..',
'.aabbbbbbbbbbbc.',
'.abbbbbbbbbbbbc.',
'.abbkkbbbbkkbbc.',
'.abbkkbbbbkkbbc.',
'.abbkkbkkbkkbbc.',
'.abbkkbkkbkkbbc.',
'.abbkkkkkkkkbbc.',
'.abbbkkbbkkbbbc.',
'.abbbbbbbbbbbbc.',
'.abbbbbbbbbbbbc.',
'.bcccccccccccdd.',
'.yyyyyyyyyyyyyY.',
'..YYYYYYYYYYYY..',
'................'], { A: M_CLASSIC[0], a: CR[0], b: CR[1], c: CR[2], d: CR[3], k: INK, y: M_CLASSIC[2], Y: M_CLASSIC[3] });
{
const L = Layer(16, 16), FLOOR = '#06171a', RIM = ['#3aa890', '#14514a'];
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
if ((x === 0 || x === 15) && (y === 0 || y === 15)) continue;
const ring = x === 0 || y === 0 || x === 15 || y === 15;
L.p(x, y, ring ? (x === 0 || y === 0 ? RIM[0] : RIM[1]) : FLOOR);
}
const P = {
A: ['#f4fffb', '#b9f6e4', '#79c9b1', '#4f9c88'],
B: ['#a9f3df', '#4fd3b2', '#2a8f79', '#1d6a5a'],
C: ['#6fd3ae', '#2a9e7d', '#18624f', '#0f4638'],
W: ['#ffffff', '#e6fff7', '#a4dccb', '#a4dccb'] };
const grid = [['A', 'A', 'B'], ['A', 'W', 'B'], ['C', 'C', null]];
const at = c => 1 + c * 5;
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
const k = grid[r][c]; if (!k) continue;
const R = P[k], x0 = at(c), y0 = at(r);
for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++)
L.p(x0 + i, y0 + j, j === 3 || (i === 3 && j > 0) ? R[2] : j === 0 || i === 0 ? R[0] : R[1]);
if (c < 2 && grid[r][c + 1] === k) for (let j = 0; j < 4; j++) L.p(x0 + 4, y0 + j, R[3]);
if (r < 2 && grid[r + 1][c] === k) for (let i = 0; i < 4; i++) L.p(x0 + i, y0 + 4, R[3]);
}
L.p(at(1) + 1, at(1) + 1, '#ffffff');
const sx = at(2), sy = at(2);
for (const [i, j] of [[1, 0], [2, 0], [0, 1], [0, 2], [3, 1], [3, 2], [1, 3], [2, 3]]) L.p(sx + i, sy + j, '#3fbf9f');
mode.puzzle = L;
}
{
const L = Layer(16, 16), cx = 7.5, cy = 8.5;
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
if (r > 6.2) continue;
const lit = r > 0.01 ? -(dx + dy) / (r * Math.SQRT2) : 0;
const ramp = r > 4.7 ? CR : r > 3.3 ? RB : r > 1.9 ? CR : M_BOUNTY;
L.p(x, y, r > 5.3 ? icons_tone(ramp.slice(0, 4), lit) : icons_tone(ramp.slice(0, 4), lit * 0.6 + 0.1));
}
icons_line(L);
const A = icons_make(16, 16, [
'................',
'............ff..',
'...........fFg..',
'............gww.',
'...........wW...',
'..........wW....',
'.........wW.....',
'........kW......'], { f: M_BOUNTY[1], F: M_BOUNTY[0], g: M_BOUNTY[2], w: WD[0], W: WD[2], k: FE[3] });
mode.bounty = icons_stack(16, 16, [L, A]);
}
{
const L = Layer(16, 16), ax = 2.5, ay = 13.5, bx = 14.2, by = 1.8;
const ux = bx - ax, uy = by - ay, len = Math.hypot(ux, uy), tx = ux / len, ty = uy / len;
const at = (x, y) => { const px = x + 0.5 - ax, py = y + 0.5 - ay; return [(px * tx + py * ty) / len, px * -ty + py * tx]; };
const hwOf = u => 5.0 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.04)), 0.72);
const holes = [[4, 6], [4, 7], [8, 2], [3, 9]];
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
const [u, v] = at(x, y);
if (u < 0.02 || u > 1) continue;
const hw = hwOf(u);
if (Math.abs(v) > hw) continue;
if (holes.some(([hx, hy]) => hx === x && hy === y)) continue;
const edge = Math.abs(v) > hw - 1;
if (Math.abs(v) < 0.5) { L.p(x, y, v <= 0 ? M_ROT[3] : ICE[1]); continue; }
if (v < 0) L.p(x, y, edge ? M_ROT[2] : icons_tone(M_ROT, 0.7 - Math.abs(v) / hw * 0.6 + (1 - u) * 0.2));
else L.p(x, y, edge ? ICE[1] : icons_tone(ICE.slice(1), 0.5 - Math.abs(v) / hw * 1.0));
}
for (const [x, y] of [[5, 6], [5, 7], [6, 6], [9, 3], [9, 2], [4, 10]]) if (L.g(x, y)) L.p(x, y, '#3d2333');
for (const [x, y] of [[6, 7], [5, 8], [10, 3], [8, 3], [5, 10]]) if (L.g(x, y)) L.p(x, y, M_ROT[3]);
for (const [x, y] of [[9, 11], [11, 9], [13, 6], [7, 12]]) L.p(x, y, ICE[0]);
for (const [x, y] of [[10, 12], [12, 10], [14, 7]]) L.p(x, y, ICE[1]);
L.line(1, 14, 3, 12, WD[2]);
mode.rot = icons_line(L);
}
{
const VIO = ['#d0a8ec', '#9a62c4', '#6a3a8a', '#41215e'];
const L = Layer(16, 16), cx = 7.5, cy = 7.5, b = 3.3 / (2 * Math.PI);
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
if (r > 6.6) continue;
let th = Math.atan2(dy, dx); if (th < 0) th += 2 * Math.PI;
let best = 99, tt = 0;
for (let k = 0; k < 4; k++) { const d = Math.abs(r - (b * (th + 2 * Math.PI * k) + 0.3)); if (d < best) { best = d; tt = th + 2 * Math.PI * k; } }
if (best > 0.62 || b * tt + 0.3 > 6.6) continue;
const lit = -(dx + dy) / ((r || 1) * Math.SQRT2);
L.p(x, y, icons_tone(Math.floor(tt / 2.1) % 2 ? VIO : M_CHAOS, lit * 0.9 + 0.2));
}
icons_line(L);
const B = icons_make(16, 16, [
'................', '................', '................', '................', '................',
'................', '................', '................', '................', '................',
'................',
'...........sab..',
'..........abbbc.',
'..........bbkcc.',
'...........cdd..'], { s: M_CHAOS[2], a: AU[0], b: AU[1], c: AU[2], d: AU[3], k: HOLE });
mode.chaos = icons_stack(16, 16, [L, B]);
}
mode.amnesia = icons_make(16, 16, [
'................',
'.....aaabbb.....',
'...aaaabbbbbc...',
'..aaabbbbbbbcc..',
'..aabwwbbwwbcc..',
'.aabwbbwwbbwccd.',
'.abbbwwbbwwbccd.',
'.bbbbbbbbbbbccd.',
'.cdccdccdccdccd.',
'..c..bc..cb..c..',
'..c..cb..bc..c..',
'.c...bc..cb...c.',
'.c....cb.bc...c.',
'..c...bc..cb.c..',
'..c....b...c.c..',
'................'], { a: M_AMN[0], b: M_AMN[1], c: M_AMN[2], d: M_AMN[3], w: '#ffffff' });
{
const P = Layer(16, 16);
P.line(2, 13, 8, 7, WD[0]); P.line(3, 13, 9, 7, WD[2]); P.p(2, 14, WD[2]);
const cx = 9.5, cy = 5.5, dx = 0.7071, dy = 0.7071, nx = 0.7071, ny = -0.7071;
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
const px = x + 0.5 - cx, py = y + 0.5 - cy, t = px * dx + py * dy, s = px * nx + py * ny;
if (Math.abs(t) > 5.6) continue;
const bow = 1.6 * (1 - (t / 5.6) ** 2), th = 2.3 - 1.5 * (t / 5.6) ** 2;
if (Math.abs(s - bow) > th / 2) continue;
P.p(x, y, s - bow > 0.35 ? FE[0] : s - bow > -0.35 ? FE[1] : FE[2]);
}
P.p(9, 5, AU[2]); P.p(10, 5, AU[3]);
icons_line(P);
const N = icons_make(16, 16, [
'................', '................', '................', '................', '................',
'................', '................', '................', '................',
'..........hha...',
'.........hhabbc.',
'........haabbcd.',
'.......habbabcd.',
'.......abbbbccd.',
'........ccdddd..'], { h: M_DIG[0], a: M_DIG[1], b: M_DIG[2], c: M_DIG[3], d: M_DIG[4] });
mode.dig = icons_stack(16, 16, [P, N]);
}
{
const C = Layer(16, 16), cx = 6.5, cy = 9;
for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
if (r > 5.6) continue;
const lit = r > 0.01 ? -(dx + dy) / (r * Math.SQRT2) : 0;
C.p(x, y, r > 4.5 ? icons_tone(FE.slice(0, 4), lit) : icons_tone([CR[0], CR[1], CR[2]], lit * 0.7 + 0.2));
}
C.line(6, 5, 6, 9, INK); C.line(3, 9, 5, 9, INK);
for (const [x, y] of [[2, 9], [6, 12]]) C.p(x, y, CR[3]);
icons_line(C);
const B = icons_make(16, 16, [
'................',
'...........abbc.',
'..........abbc..',
'..........abc...',
'.........abc....',
'........aabbbbc.',
'..........abbc..',
'..........abc...',
'.........abc....',
'.........abc....',
'........abc.....',
'........ac......',
'.......ac.......',
'.......c........'], { a: M_BLITZ[0], b: M_BLITZ[1], c: M_BLITZ[2] });
mode.blitz = icons_stack(16, 16, [C, B]);
}
{
const L = Layer(16, 16);
L.poly([[8, 1], [14.5, 4.25], [8, 7.5], [1.5, 4.25]], CR[0]);
L.poly([[1.5, 4.25], [8, 7.5], [8, 15], [1.5, 11.75]], CR[1]);
L.poly([[8, 7.5], [14.5, 4.25], [14.5, 11.75], [8, 15]], CR[2]);
for (const [x, y] of [[7, 4], [8, 4]]) L.p(x, y, RB[1]);
for (const [x, y] of [[3, 7], [5, 11]]) { L.p(x, y, INK); L.p(x + 1, y, INK); L.p(x, y + 1, INK); L.p(x + 1, y + 1, INK); }
for (const [x, y] of [[12, 6], [10, 9], [9, 12]]) { L.p(x, y, INK); L.p(x + 1, y, INK); L.p(x, y + 1, INK); L.p(x + 1, y + 1, INK); }
mode.random = icons_line(L);
}
{
const page = icons_make(16, 16, [
'................',
'...i....i.......',
'.rRiRRRRiRRs....',
'.rRRRRRRRRRs....',
'.ssssssssssS....',
'.abbbbbbbbbc....',
'.abdbdbdbdbc....',
'.abbbbbbbbbc....',
'.abdbdbdbdbc....',
'.abbbbbbbbbc....',
'.abdbdbdbbbc....',
'.abbbbbbbbbc....',
'.abdbdbbbbbc....',
'.bccccccccc.....'], { i: FE[0], r: RB[0], R: RB[1], s: RB[2], S: RB[3], a: CR[0], b: CR[1], c: CR[2], d: CR[3] });
const ros = Layer(16, 16);
ros.line(10, 12, 9, 14, RB[1]); ros.line(11, 12, 10, 14, RB[2]);
ros.line(13, 12, 13, 14, RB[1]); ros.line(14, 12, 14, 14, RB[2]);
ros.ell(12, 9.5, 3, 3, RB[1]);
ros.with('in', o => { o.ell(11.5, 9, 2.6, 2.6, RB[0], (x, y) => (x + y) % 2 === 0); });
icons_ball(ros, 12, 9.5, 1.8, 1.8, [AU[0], AU[1], AU[2], AU[3]], 0.2);
icons_line(ros);
mode.daily = icons_stack(16, 16, [page, ros]);
}
mode.practice = icons_make(16, 16, [
'................',
'..........aab...',
'.........abbbc..',
'..aab...abbcc...',
'.abbbc..sbcc....',
'..bccdds........',
'.......s........',
'.......s........',
'.......s........',
'..PPPPPPPPPPPP..',
'..pDDDDDDDDDDq..',
'...pttttttttq...',
'...ptttttttqq...',
'....pttttttq....',
'....qqqqqqqq....',
'................'], { a: LF[0], b: LF[1], c: LF[2], d: LF[3], s: LF[2], P: '#e89a6a', p: '#c0663f', t: '#a8553a', q: '#6e3430', D: '#3b2a2e' });
mode.bot = icons_make(16, 16, [
'................',
'.......rR.......',
'.......ii.......',
'.......ij.......',
'...aaaaabbbbb...',
'..aabbbbbbbbbc..',
'..abbbbbbbbbbc..',
'.oakkkkkkkkkkco.',
'.oakggkkkkggkco.',
'.oakkkkkkkkkkco.',
'..abbbbbbbbbbc..',
'..abbkbkbkbkbc..',
'..abbkbkbkbkbc..',
'..bccccccccccd..',
'...dddddddddd...',
'................'], { a: FE[0], b: FE[1], c: FE[2], d: FE[3], i: FE[1], j: FE[2], o: AU[2], r: RB[0], R: RB[1], k: HOLE, g: GM[1] });
mode.online = icons_make(16, 16, [
'................',
'................',
'................',
'.aaaab....aaaab.',
'.aKKKc....aKKKc.',
'.akkkc....atttc.',
'.akkkc....aTTTc.',
'.akkkc.GG.akkkc.',
'.akkkcgGGgakkkc.',
'.akkkc.gg.akkkc.',
'.atttc....akkkc.',
'.aTTTc....akkkc.',
'.atttc....atttc.',
'.aTTTc....aTTTc.',
'.bcccd....bcccd.',
'................'], { a: ST[0], b: ST[1], c: ST[2], d: ST[3], K: HOLE, k: '#2e2640', t: CR[1], T: CR[3], g: GM[2], G: GM[0] });
mode.ranked = icons_make(16, 16, [
'................',
'.ssssssssssssss.',
'.sRRRRRRrrrrrrS.',
'.sRRRRRyyrrrrrS.',
'.sRRRRyYYyrrrrS.',
'.sRRRyYrryyrrrS.',
'.sRRyYrrrryyrrS.',
'.sRRRRRyyrrrrrS.',
'.sRRRRyYYyrrrrS.',
'.sRRRyYrryyrrrS.',
'..sRyYrrrryyrS..',
'..sRRRRrrrrrrS..',
'...sRRRrrrrrS...',
'....ssRrrrSS....',
'......sSSS......',
'................'], { s: FE[1], S: FE[2], R: RB[1], r: RB[2], y: AU[1], Y: AU[0] });
mode.tutorial = icons_make(16, 16, [
'................',
'................',
'................',
'.......HA.......',
'.....HHAABB.....',
'...HHAAAABBBB...',
'.HHAAAAuuTTTTTt.',
'.DDAAAABBBBBBDt.',
'...DDAABBBBDD.t.',
'....CDDBBDDE..t.',
'....CCCDDEEE..t.',
'....CCCEEEEE..u.',
'....CCCEEEEE.tT.',
'....DDDDDDDD.TT.',
'................',
'................'], CAPP);
home_icons.memo = { ui, mode };
return home_icons.memo;
}
return { icons: home_icons };
},
