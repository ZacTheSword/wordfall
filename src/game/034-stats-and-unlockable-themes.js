/* ================= Stats & unlockable themes ================= */
function getStats() {
  try {
    const x = JSON.parse(store.get('wordfall-stats') || '{}') || {};
    return { wins: +x.wins || 0, bigWins: +x.bigWins || 0, streak: +x.streak || 0, maxStreak: +x.maxStreak || 0, lastDaily: DAY_RE.test(x.lastDaily) ? x.lastDaily : '' };
  } catch { return { wins: 0, bigWins: 0, streak: 0, maxStreak: 0, lastDaily: '' }; }
}
const putStats = x => store.set('wordfall-stats', JSON.stringify(x));
const THEMES = [
  { id: 'classic', blurb: 'A synthwave sunset over a glowing grid.', name: 'Classic', need: 'Yours from the start', ok: () => true, prog: () => '' },
  { id: 'arena', blurb: 'You against a crowd of boards, all firing at each other.', name: 'Arena', need: 'Win a bot or online battle', ok: x => x.wins >= 1, prog: () => 'no wins yet' },
  { id: 'note', blurb: 'Doodles and sticky notes on night-blue graph paper.', name: 'Notebook', need: 'Play Today\'s drop 3 days in a row', ok: x => x.maxStreak >= 3, prog: x => `streak ${x.streak}` },
  { id: 'tower', blurb: 'Wobbly towers on floating islands, built and toppled by wizards.', name: 'Spellstack', need: 'Win a battle with 6 or more players', ok: x => x.bigWins >= 1, prog: () => 'no big wins yet' },
  { id: 'cosmos', blurb: 'Pixel stars, a ringed planet and a passing ship.', name: 'Pixel Cosmos', need: 'Score 3,000 in one run', ok: x => x.best >= 3000, prog: x => `best ${n0(x.best || 0)}` },
  // Bought with gems in the Shop; anyone who won one from the old quests keeps it. Old theme keys (frost, ember, royal)
  // carry over to their replacements.
  { id: 'dive', blurb: 'Dive from the surface to the seabed, deeper as the day goes on.', name: 'Deep Dive', price: 600, need: 'Buy it for 600 gems', ok: () => ownTheme('dive', 'frost'), prog: () => '' },
  { id: 'crt', blurb: 'An old arcade cabinet, scanlines and all.', name: 'Arcade CRT', price: 600, need: 'Buy it for 600 gems', ok: () => ownTheme('crt', 'ember'), prog: () => '' },
  { id: 'lantern', blurb: 'Paper lanterns and ink hills under the moon.', name: 'Lantern Garden', price: 1000, need: 'Buy it for 1,000 gems', ok: () => ownTheme('lantern', 'royal'), prog: () => '' },
  { id: 'blocks', blurb: 'A blocky world that digs a realm deeper as your run speeds up.', name: 'Blocklands', price: 800, need: 'Buy it for 800 gems', ok: () => ownTheme('blocks'), prog: () => '' },
  { id: 'maker', blurb: 'Build a course block by block, then run it to the flag.', name: 'Course Builder', price: 800, need: 'Buy it for 800 gems', ok: () => ownTheme('maker'), prog: () => '' },

  // Menu themes in pixel art: the home, pages and pop-ups are built from a kit and sit over a pixel backdrop
  // (px: the kit). Each trader's comes with that trader's shop look.
  { id: 'pxclassic', px: 'classic', name: 'Wordfall', blurb: 'Letter tiles falling through a pixel dusk over the glowing grid.', need: 'Yours from the start', ok: () => true, prog: () => '' },
  { id: 'm-pedlar', px: 'pedlar', look: 'pedlar', name: 'The Book Pedlar', blurb: 'The hill town at dusk, washing strung over the street and the bell tower beyond.' },
  { id: 'm-copyist', px: 'copyist', look: 'copyist', name: 'The Harbour Copyist', blurb: 'A limestone scriptorium of scroll niches, over the night harbour where the lighthouse burns.' },
  { id: 'm-binder', px: 'binder', look: 'binder', name: 'The Moth Binder', blurb: 'A candlelit bindery of presses, shelves and drying sheets, moths about the lamp.' },
  { id: 'm-broker', px: 'broker', look: 'broker', name: 'The Corvid Broker', blurb: 'A walnut attic of drawers, keys and scales under a round moon window.' },
  { id: 'm-smuggler', px: 'smuggler', look: 'smuggler', name: 'The Book Smuggler', blurb: 'A lantern-lit barn on a snowy night, the door ajar onto the fields.' },
  { id: 'm-owl', px: 'owl', look: 'owl', name: 'The Library Owl', blurb: 'A vast hall of shelves half buried in sand, cut by shafts of light.' },
  { id: 'm-astro', px: 'astro', look: 'astro', name: 'The Space Trader', blurb: 'A salvage station over a ringed giant, out on the freight lanes.' },
  { id: 'm-kraken', px: 'kraken', look: 'kraken', name: 'The Sunken Kraken', blurb: 'The hold of a sunken ship, green light through the broken hull.' },
  { id: 'm-dread', px: 'dread', look: 'dread', name: 'The Dungeon Merchant', blurb: 'A candlelit crypt of tombs and vaults, where everything costs something.' },
  { id: 'm-skyship', px: 'skyship', look: 'skyship', name: 'The Sky Merchant', blurb: 'An airship deck at sunset, rigging over a sea of clouds.' },
  { id: 'm-mole', px: 'mole', look: 'mole', name: 'The Mole Prospector', blurb: 'A timbered mine through seams of gold, lanterns and crystals in the rock.' },
];
// A trader's menu theme comes with their shop look (shopLookOwn is defined further down, so check it lazily).
THEMES.forEach(t => { if (t.look) { t.need = 'Comes with ' + t.name + ' in the Shop'; t.prog = () => ''; t.ok = () => { try { return shopLookOwn(SHOP_LOOK[t.look]); } catch (e) { return t.look === 'pedlar'; } }; } });
// The Board themes list runs: the menu themes, then the older board themes still in use, then the archive. Archived
// themes rest for now: greyed out at the bottom of the list, never applied or sold. Anyone who owns one keeps it.
const THEMES_ARCHIVED = ['arena', 'note', 'tower', 'lantern', 'maker'];
{
  const ord = ['pxclassic', 'm-pedlar', 'm-copyist', 'm-binder', 'm-broker', 'm-smuggler', 'm-owl', 'm-astro', 'm-kraken', 'm-dread', 'm-skyship', 'm-mole', 'classic', 'dive', 'cosmos', 'crt', 'blocks', ...THEMES_ARCHIVED];
  const at = t => { const i = ord.indexOf(t.id); return i < 0 ? ord.length : i; };
  THEMES.sort((a, b) => at(a) - at(b));
  THEMES.forEach(t => { t.archived = THEMES_ARCHIVED.includes(t.id); });
}
const THEMES_FREE = true;
if (THEMES_FREE) THEMES.forEach(t => { t.ok = () => true; });
const themeThumb = id => { const hxT = THEMES.find(t => t.id === id && t.px); if (hxT) { setTimeout(hxThumbs, 30); return `<span class="th-thumb hx-thumb" data-skin="${id}" aria-hidden="true"><canvas data-hxth="${hxT.px}"></canvas></span>`; } return themeThumbStd(id); };
const themeThumbStd = id => `<span class="th-thumb" data-skin="${id}" aria-hidden="true"><i class="tb-a"></i><i class="tb-b"></i><i class="tb-p"><i></i><i></i><i></i><i></i></i></span>`;
function ownTheme(id, was) { const o = prog().own; return !!(o['theme:' + id] || o['theme:' + was]); }
const fullStats = () => ({ ...getStats(), best: cleanScore(store.get('wordfall-best')) });
const unlockedIds = () => { const x = fullStats(); return THEMES.filter(t => t.ok(x)).map(t => t.id); };
const newlyUnlocked = before => { const now = unlockedIds(); return THEMES.filter(t => now.includes(t.id) && !before.includes(t.id)).map(t => t.name + ' theme'); };
function recordBattle(place, n) {
  const x = getStats();
  if (place === 1) { x.wins++; if (n >= 6) x.bigWins++; putStats(x); }
}
function recordDaily() {
  const x = getStats(), today = todayStr();
  if (x.lastDaily === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yest = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  x.streak = x.lastDaily === yest ? x.streak + 1 : 1;
  x.maxStreak = Math.max(x.maxStreak, x.streak);
  x.lastDaily = today;
  putStats(x);
}
/* ---------- Deep Dive: a pixel ocean on a canvas that sinks with the time of day ----------
   One tall column of sea, measured in screen heights (d). Sky and sun fill the top 63% of the first screen, with the
   boat on the surface. The first time the menu shows in a visit, WORDFALL sits in the sky and the screen sinks to the
   hour's seabed, with a glowing krill keeping you company. Morning (5:00 to 11:59) stops on a sunlit blue reef,
   afternoon (12:00 to 17:59) on a kelp reef, night on the glowing floor of the deep. The menu fades in once you reach
   the bottom; a click or a key gets there at once. A game's backdrop sits on that seabed. Boxes keep their colours. */
// The scene toggle's pick for a theme ('' rotates through its parts, or follows the clock), kept across visits.
const scenePick = (id, ok) => { try { const z = (JSON.parse(store.get('wordfall-scene') || '{}') || {})[id]; return typeof z === 'string' && ok(z) ? z : ''; } catch { return ''; } };
const DIVE = (() => {
  const SURF = .63, CAMS = { morning: 1.05, afternoon: 2.2, night: 3.5 }, BAND = .04;
  const zoneNow = () => { const h = new Date().getHours(); return h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 18 ? 'afternoon' : 'night'; };
  const R = mulberry32(4242), rr = (a, b) => a + R() * (b - a), N = k => Array.from({ length: k }, (_, i) => i);
  const hx = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const rgba = (c, a) => { const [r, g, b] = hx(c); return `rgba(${r},${g},${b},${a})`; };
  const mix = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const lut = (L, d) => { if (d <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (d <= L[i][0]) return mix(L[i - 1][1], L[i][1], (d - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; };
  const SKY = [[0, '#74bfe4'], [.3, '#9ed6ef'], [.55, '#cdeaf6'], [SURF, '#e4f4fa']];
  const SEA = [[SURF, '#21557c'], [SURF + .1, '#2a6e98'], [1.2, '#2f8ab6'], [1.75, '#267ca8'], [2.2, '#1b6088'], [2.75, '#12466a'], [3.15, '#0b2c47'], [3.55, '#061728'], [4.05, '#030b16'], [4.6, '#02060c']];
  const cols = new Map();
  const band = (sky, b) => { const k = (sky ? 's' : '') + b; if (!cols.has(k)) cols.set(k, lut(sky ? SKY : SEA, (b + .5) * BAND)); return cols.get(k); };
  const wave = (v, k) => Math.sin(v * 9.1 + k) * .5 + Math.sin(v * 23.7 + k * 2.3) * .3 + Math.sin(v * 51.3 + k * 4.1) * .2;
  // ----- sprites: rows of letters, each a colour; drawn facing right unless flipped -----
  const SP = {
    krill: [' ppppp a', 'pppppep ', ' l l l  '],
    fish: ['t  sss  ', 'ttsssses', 't  sss  '],
    tang: ['  sss   ', 't sssss ', 'ttssssse', 't sssss ', '  sss   '],
    clown: [' o w o ', 'towowoe', ' o w o '],
    lantern: ['  ddd  ', 'tdddddE', ' g d g '],
    turtle: [['     ssssss       ', '   ssSsSSsSss  kk ', '  sSSsSSsSSsSs kke', ' sssssssssssssskkk', 'ff bbbbbbbbbbb ff ', 'f    ff     fff   '],
      ['     ssssss       ', '   ssSsSSsSss  kk ', '  sSSsSSsSSsSs kke', ' sssssssssssssskkk', ' f bbbbbbbbbbb  f ', '  ff         ff   ']],
    dolphin: ['       d        ', '   dddddddd     ', 't ddddddddddeddd', 'tt bbbbbbbbbb   ', 't     d         '],
    shark: ['           d          ', '          ddd         ', 't    dddddddddddddd   ', 'tt dddddddddddddddeddd', 't    bbbbbbbbbbbbbbbb ', '        d      d      '],
    dumbo: [['   ooooo   ', ' eoooooooe ', 'eeoooooooee', '  owooowo  ', '  ooooooo  ', '   ooooo   ', '  o o o o  ', ' o  o o  o '],
      ['   ooooo   ', '  ooooooo  ', ' eoooooooe ', 'eeowooowoee', '  ooooooo  ', '   ooooo   ', '  o o o o  ', '  o o o o  ']],
    puffer: [['  sss  ', ' ssssE ', 'tsssss ', ' sbbbs ', '  sss  '], ['  k k k  ', ' sssssss ', 'kssssssEk', 'sssssssss', 'ksbbbbbsk', ' sbbbbbs ', '  k k k  ']],
    seahorse: [' yy ', 'yyyk', ' yy ', ' yyy', '  y ', ' yy ', 'y y ', ' y  '],
    star: ['  o  ', ' ooo ', 'ooooo', ' o o ', 'o   o'],
    urchin: ['k k k', ' kkk ', 'kkkkk', ' kkk '],
    gull: [['w   w', ' w w '], [' w w ', 'w   w']],
    boat: ['          ff                ', '          fff               ', '          ffff              ', '          m                 ', '          m        ss       ',
      '       ccccccc     ss       ', '       cwcwcwc     ss       ', '      ccccccccccccccc       ', 'hhhhhhhhhhhhhhhhhhhhhhhhhhh ', ' hhhhhhhhhhhhhhhhhhhhhhhhh  ', '  hhhhhhhhhhhhhhhhhhhhhhh   '],
    angler: ['   bbbbbbb    ', ' bbbbbbbbbbbb ', 'bbbbbbbbbbbbbb', 'bwbwbwbbbbbbbt', 'bbbbbbbbbbbbtt', ' bbbbbbbbbbb t', '   bbbbbbb    '],
  };
  const PAL = {
    krill: { p: '#ff6f91', e: '#07141f', a: '#ffd0dc', l: '#ffb3c4' }, buddy: { p: '#ff4f6d', e: '#1a0610', a: '#ffc2cf', l: '#ff8fa3' },
    sardine: { s: '#d6ecf6', t: '#9fc3d8', e: '#10202c' }, tang: { s: '#ffd23f', t: '#f0a020', e: '#10202c' }, clown: { o: '#ff8a2a', w: '#ffffff', t: '#e06a10', e: '#10202c' },
    lantern: { d: '#1c2c3a', t: '#1c2c3a', E: '#7fe2ff', g: '#7fe2ff' }, turtle: { s: '#3f7a4a', S: '#7fb35a', k: '#9bc97e', e: '#10202c', b: '#d8c98a', f: '#8cbf6e' },
    dolphin: { d: '#5f86a8', t: '#5f86a8', b: '#c9dbe6', e: '#0a1520' }, shark: { d: '#3a5a70', t: '#3a5a70', b: '#9fb6c4', e: '#0a1520' },
    deepShark: { d: '#15232d', t: '#15232d', b: '#243845', e: '#7fe2ff' },
    dumbo: { o: '#ff9fb8', e: '#ffc9d6', w: '#2a0d18' }, puffer: { s: '#e8c46a', b: '#fff2c8', k: '#a8843c', E: '#10202c', t: '#d0a848' },
    seahorse: { y: '#ffb347', k: '#3a1d00' }, star: { o: '#ff8a4d' }, urchin: { k: '#2a1d3a' }, gull: { w: '#4f6170' },
    boat: { f: '#ff6f91', m: '#1b2944', c: '#1b2944', w: '#8fd3ff', s: '#1b2944', h: '#1b2944' }, angler: { b: '#1a2c36', w: '#e8f2f5', t: '#0f1c24' },
  };
  // ----- the sky: big soft clouds, drawn once each -----
  const CLOUDS = N(6).map(i => {
    const w = Math.round(rr(70, 130)), h = Math.round(w * .4), c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), blobs = N(6 + Math.floor(R() * 4)).map(() => { const r = rr(h * .22, h * .5); return [rr(r, w - r), h - r * .95 - rr(0, h * .12), r]; });
    const inside = (x, y) => blobs.some(([cx, cy, r]) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inside(x, y)) { g.fillStyle = !inside(x, y + 2) ? '#b9d9ec' : y > h * .66 ? '#d8edf7' : '#ffffff'; g.fillRect(x, y, 1, 1); }
    return { c, fx: (i + .3) / 6 + rr(-.06, .06), d: rr(.04, .42), sp: rr(.8, 2.2) };
  });
  // ----- free swimmers, by depth -----
  const KRILL = N(240).map(() => ({ r: 4 + R() * 46, a: R() * 6.28, w: (.25 + R() * .35) * (R() < .5 ? 1 : -1), e: .35 + R() * .3, z: R() }));
  const NKRILL = N(26).map(() => ({ r: 4 + R() * 22, a: R() * 6.28, w: (.25 + R() * .35) * (R() < .5 ? 1 : -1), e: .4 + R() * .3, z: R() }));
  const SCHOOL = n => N(n).map(() => ({ ox: rr(-1, 1), oy: rr(-1, 1), ph: R() * 6 }));
  const SARD = [SCHOOL(26), SCHOOL(34)], TANGS = SCHOOL(14), LANT = SCHOOL(18);
  const JELLY = [{ fx: .14, d: 1.3, c: '#ffb3d0' }, { fx: .86, d: 1.62, c: '#d6c2ff' }, { fx: .2, d: 3.62, c: '#ff6f91', glow: 1 }, { fx: .84, d: 3.58, c: '#7fe2ff', glow: 1 },
    { fx: .32, d: 3.98, c: '#b8a7ff', glow: 1 }, { fx: .7, d: 4.08, c: '#9dff8a', glow: 1 }].map(j => ({ ...j, ph: R() * 6 }));
  const SNOW = N(170).map(() => ({ fx: R(), d0: rr(2.5, 4.5), sp: rr(.004, .012), ph: R() * 100, glow: R() }));
  const SHIM = N(60).map(() => ({ fx: R(), dd: rr(.01, .14), w: 1 + Math.floor(R() * 4), ph: R() * 6 }));
  // ----- the seabed for each zone: its shape, colours and what lives on it -----
  const coralClump = (cs, tip, big) => { const px = [];
    for (let b = 0; b < (big ? 4 : 3) + R() * 3; b++) { let x = Math.round(rr(-3, 3)), y = 0; const len = 4 + Math.floor(R() * (big ? 12 : 8)), c = cs[Math.floor(R() * cs.length)];
      for (let i = 0; i < len; i++) { px.push([x, y, i === len - 1 ? tip : c]); if (R() < .3) px.push([x + (R() < .5 ? -1 : 1), y, c]); y--; if (R() < .35) x += R() < .5 ? -1 : 1; } }
    return px; };
  const BED = {
    morning: { top: '#8fd3e0', body: '#2f6f92', dot: '#3f86a8', far: '#3f8fb8', items: [] },
    afternoon: { top: '#5fa3b8', body: '#173f5c', dot: '#24577a', far: '#21587a', items: [] },
    night: { top: '#1d3242', body: '#0b1621', dot: '#132634', far: '#081b2b', items: [] },
  };
  const put = (z, o) => BED[z].items.push({ fx: rr(.02, .98), ...o });
  for (let k = 0; k < 7; k++) put('morning', { k: 'brain', r: 3 + Math.floor(R() * 4), c: ['#ff8fb1', '#ffb36b', '#c9a6ff', '#ffd66b'][k % 4] });
  for (let k = 0; k < 8; k++) put('morning', { k: 'coral', px: coralClump(['#ff6f91', '#ff9a4d', '#b8a7ff', '#ffcf5a'], '#fff0d0', true) });
  for (let k = 0; k < 4; k++) put('morning', { k: 'fan', h: 10 + Math.floor(R() * 8), c: k % 2 ? '#c86bd8' : '#ff6f91', ph: R() * 6 });
  for (let k = 0; k < 12; k++) put('morning', { k: 'grass', n: 3 + Math.floor(R() * 3), h: 6 + Math.floor(R() * 8), ph: R() * 6 });
  for (let k = 0; k < 4; k++) put('morning', { k: 'star' });
  for (let k = 0; k < 6; k++) put('morning', { k: 'shell' });
  for (let k = 0; k < 9; k++) put('afternoon', { k: 'kelp', h: 50 + R() * 90, ph: R() * 6, c: R() < .5 ? '#2a8a5a' : '#3aa36a' });
  for (let k = 0; k < 4; k++) put('afternoon', { k: 'anemone', c: k % 2 ? '#c86bd8' : '#ff8fb1', ph: R() * 6 });
  for (let k = 0; k < 6; k++) put('afternoon', { k: 'rock', w: 8 + Math.floor(R() * 14) });
  for (let k = 0; k < 4; k++) put('afternoon', { k: 'coral', px: coralClump(['#ff9a4d', '#ffcf5a', '#ff6f91'], '#fff0d0') });
  for (let k = 0; k < 4; k++) put('afternoon', { k: 'urchin' });
  put('afternoon', { k: 'chest', fx: .18 }); put('afternoon', { k: 'seahorse', fx: .86 });
  for (let k = 0; k < 8; k++) put('night', R() < .45 ? { k: 'worms', n: 3 + Math.floor(R() * 3) } : { k: 'coral', px: coralClump(['#ff6f91', '#39c6ef', '#9dff8a', '#b8a7ff'], '#ffffff'), glow: true });
  put('night', { k: 'vent', fx: .12 }); put('night', { k: 'vent', fx: .9 }); put('night', { k: 'wreck', fx: .3 });
  const SHARKS = [{ d: 1.32, fx: .1, sp: -.03, s: 2 }, { d: 1.72, fx: .6, sp: .02, s: 1, a: .7 }, { d: 2.5, fx: .3, sp: .028, s: 2 },
    { d: 2.8, fx: .8, sp: -.017, s: 1, a: .6 }, { d: 2.98, fx: .55, sp: -.034, s: 2 }, { d: 3.82, fx: .2, sp: .014, s: 2, deep: 1 }, { d: 4.1, fx: .7, sp: -.011, s: 1, a: .7, deep: 1 }];
  const BUBBLES = N(30).map(() => ({ fx: R(), sp: rr(.025, .05), ph: R() * 6, len: rr(.5, 1) }));

  // ----- drawing -----
  function draw(cv, cam, t, zone, buddy) {
    const S = Math.max(2, Math.round(innerWidth / 480)), cw = Math.ceil(cv.clientWidth / S), ch = Math.ceil(cv.clientHeight / S);
    if (!cw || !ch) return;
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    const g = cv.getContext('2d'), Y = d => (d - cam) * ch, vis = (d, m = .12) => d > cam - m && d < cam + 1 + m, many = Math.min(1.3, cw / 480);
    const FL = CAMS[zone] + .86, floorD = fx => FL + .022 * wave(fx * 4, 2) + .008 * wave(fx * 13, 7), bed = BED[zone];
    const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    const spr = (rows, x, y, pal, flip, s = 1) => { x = Math.round(x); y = Math.round(y);
      for (let j = 0; j < rows.length; j++) { const row = rows[j], n = row.length; for (let i = 0; i < n; i++) { const c = pal[row[i]]; if (c) { g.fillStyle = c; g.fillRect(x + (flip ? n - 1 - i : i) * s, y + j * s, s, s); } } } };
    const glow = (x, y, r, c, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(c, a)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
    const swim = (fx, sp, m = 40) => { const span = cw + 2 * m; return ((fx * cw + sp * cw * t) % span + span) % span - m; };
    // Sky and water, in pixel bands with a dithered seam between each.
    let y = 0, prev = null;
    while (y < ch) {
      const d = cam + y / ch, sky = d < SURF, b = Math.floor(d / BAND), col = band(sky, b);
      let y2 = y + 1; while (y2 < ch) { const d2 = cam + y2 / ch; if ((d2 < SURF) !== sky || Math.floor(d2 / BAND) !== b) break; y2++; }
      g.fillStyle = col; g.fillRect(0, y, cw, y2 - y);
      if (prev && prev.sky === sky) { g.fillStyle = prev.col; for (let x = b & 1; x < cw; x += 2) g.fillRect(x, y, 1, 1); }
      prev = { col, sky }; y = y2;
    }
    const sy = Y(SURF);
    // Above the water: the sun, clouds and gulls.
    if (sy > 0) {
      const sx = cw * .83, sunY = Y(.1), r = Math.max(12, Math.round(cw * .05));
      glow(sx, sunY, r * 3.4, '#fff4c2', .55);
      for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); rect(sx - w, sunY + j, w * 2, 1, Math.abs(j) > r * .82 || w > r * .9 ? '#ffe48a' : '#fff3b8'); }
      for (const c of CLOUDS) { const span = cw + c.c.width + 20, x = ((c.fx * cw + t * c.sp) % span + span) % span - c.c.width - 10; g.drawImage(c.c, Math.round(x), Math.round(Y(c.d))); }
      for (let i = 0; i < 3; i++) spr(SP.gull[Math.floor(t * 3 + i) % 2], swim(.15 + i * .31, .02 + i * .006), Y(.24 + i * .05) + Math.sin(t + i) * 2, PAL.gull);
    }
    // Light from the surface: pale through the morning, golden by the afternoon reef, gone in the deep.
    if (cam < 3.2) {
      const top = Math.max(0, sy), bot = Y(SURF + 2.6), a = .07 * Math.min(1, Math.max(0, 1 - (cam - 1.2) / 2)), warm = Math.min(1, Math.max(0, (cam - 1.3) / .8));
      g.fillStyle = rgba(mix('#e8fbff', '#ffe2a0', warm), a);
      for (let i = 0; i < 6; i++) { const x = (i + .5) * cw / 6 + Math.sin(t * .2 + i) * 10; g.beginPath(); g.moveTo(x - 5, top); g.lineTo(x + 6, top); g.lineTo(x + 46, bot); g.lineTo(x + 18, bot); g.fill(); }
    }
    // Glints just under the surface.
    if (vis(SURF + .1)) for (const s of SHIM) { const a = Math.max(0, Math.sin(t * 1.3 + s.ph)); if (a > .2) rect(((s.fx * cw + t * 3) % cw), Y(SURF + s.dd), s.w, 1, rgba('#9fd6f0', .45 * a)); }
    // Far away: the blue whale and a reef shark, a little faded.
    if (vis(1.75, .3)) { const ph = (t % 46) / 46; g.globalAlpha = .85; whale(rect, cw + 30 - ph * (cw + 200), Y(1.75) + Math.sin(t * .6) * 2, 2); g.globalAlpha = 1; }
    for (const k of SHARKS) if (vis(k.d)) { g.globalAlpha = k.a || 1;
      spr(SP.shark, swim(k.fx, k.sp, 30 * k.s), Y(k.d) + Math.sin(t * .7 + k.fx * 9) * 3, k.deep ? PAL.deepShark : PAL.shark, k.sp < 0, k.s); g.globalAlpha = 1; }
    // Drifting snow below the reef; it glows in the deep.
    for (const p of SNOW) { let d = p.d0 + (t * p.sp) % 2; if (d > 4.5) d -= 2; if (!vis(d, 0)) continue;
      const x = p.fx * cw + Math.sin(t * .5 + p.ph) * 2, yy = Y(d);
      if (d > 3.4) { const a = .35 + .65 * Math.abs(Math.sin(t * 1.4 + p.ph)); rect(x, yy, 1, 1, rgba(p.glow < .5 ? '#7fe2ff' : '#9dff8a', a)); if (p.glow > .9) glow(x, yy, 4, '#7fe2ff', .25 * a); }
      else rect(x, yy, 1, 1, rgba('#cfefff', .3)); }
    // The far seabed: a hazy ridge behind everything that lives on the bottom.
    const fy = fx => Y(floorD(fx));
    if (fy(.5) < ch + 40) for (let x = 0; x < cw; x++) { const top = Math.round(Y(FL - .07 + .03 * wave(x / cw * 2.2, 5))); rect(x, top, 1, Math.max(0, ch - top), bed.far); }
    if (zone === 'night' && fy(.5) < ch + 40) wreck(rect, glow, cw * .3, Y(FL - .02), t);
    // Fish and friends.
    const school = (list, d, fx, sp, pal, rows, w, h) => { if (!vis(d, .15)) return; const cx = swim(fx, sp, 60), cy = Y(d) + Math.sin(t * .4 + fx * 9) * 6;
      for (const f of list) spr(rows, cx + f.ox * w + Math.sin(t * 2 + f.ph) * 1.5, cy + f.oy * h + Math.cos(t * 1.7 + f.ph) * 1, pal, sp < 0); };
    school(SARD[0], .86, .2, .03, PAL.sardine, SP.fish, 22, 7);
    school(SARD[1].slice(0, Math.round(34 * Math.min(1, many))), 1.2, .7, -.04, PAL.sardine, SP.fish, 28, 9);
    school(TANGS, 2.36, .3, .022, PAL.tang, SP.tang, 26, 10);
    school(LANT, 3.78, .6, -.015, PAL.lantern, SP.lantern, 30, 12);
    if (vis(1.12)) for (let i = 0; i < 2; i++) spr(SP.dolphin, swim(.5 + i * .04, .05, 30), Y(1.12) + Math.sin(t * 1.6 + i) * 4 + i * 7, PAL.dolphin, false);
    for (const j of JELLY) if (vis(j.d)) jelly(rect, glow, j.fx * cw + Math.sin(t * .3 + j.ph) * 10, Y(j.d) + Math.sin(t * .5 + j.ph) * 6, j, t);
    const krill = (list, d, glowy, n) => { if (!vis(d, .3)) return; const cx = cw * .5 + Math.sin(t * .09) * cw * .28, cy = Y(d) + Math.sin(t * .13) * 18;
      for (let i = 0; i < n; i++) { const k = list[i], a = k.a + t * k.w, x = cx + Math.cos(a) * k.r * 1.6, yy = cy + Math.sin(a) * k.r * k.e + Math.sin(t * 3 + k.a) * .6, flip = Math.sin(a) * k.w > 0;
        if (glowy) glow(x + 3, yy + 1, 6, '#ff6f91', .22);
        if (k.z > .55 || glowy) spr(SP.krill, x, yy, PAL.krill, flip); else rect(x, yy, 2, 1, rgba(k.z < .25 ? '#ff6f91' : '#ff8fa8', .55 + k.z * .5)); } };
    krill(KRILL, 1.48, false, Math.round(KRILL.length * Math.min(1, many)));
    krill(NKRILL, 3.68, true, NKRILL.length);
    if (vis(2.45)) spr(SP.turtle[Math.floor(t * 2) % 2], swim(.15, .018, 50), Y(2.45) + Math.sin(t * .8) * 3, PAL.turtle, false, 2);
    if (vis(2.74)) manta(rect, swim(.8, -.026, 60), Y(2.74) + Math.sin(t * .5) * 4, t, 2);
    if (vis(2.58)) { const big = Math.sin(t * .45) > .72, x = cw * .64 + Math.sin(t * .12) * cw * .12, yy = Y(2.58) + Math.sin(t * .7) * 4;
      spr(SP.puffer[big ? 1 : 0], x - (big ? 2 : 0), yy - (big ? 2 : 0), PAL.puffer, Math.cos(t * .12) < 0, 2); }
    if (vis(4.02)) { const x = cw * .8 + Math.sin(t * .2) * cw * .06, yy = Y(4.02) + Math.sin(t * .9) * 5; glow(x + 9, yy + 6, 14, '#ff9fb8', .18); spr(SP.dumbo[Math.floor(t * 2.5) % 2], x - 2, yy, PAL.dumbo, false, 2); }
    // The seabed under you, and what lives on it.
    if (fy(.5) < ch + 40) {
      for (let x = 0; x < cw; x++) { const top = Math.round(fy(x / cw)); if (top >= ch) continue; rect(x, top, 1, ch - top, bed.body); rect(x, top, 1, 1, bed.top);
        if ((x * 7) % 5 === 0) rect(x, top + 3 + (x * 13) % 9, 1, 1, bed.dot); if ((x * 11) % 7 === 0) rect(x, top + 8 + (x * 5) % 13, 1, 1, bed.dot); }
      for (const o of bed.items) { const x = Math.round(o.fx * cw), yy = Math.round(fy(o.fx));
        if (o.k === 'coral') for (const [dx, dy, c] of o.px) { rect(x + dx, yy - 1 + dy, 1, 1, c); if (o.glow) glow(x + dx, yy + dy, 3, c, .12); }
        else if (o.k === 'brain') { for (let j = 0; j < o.r; j++) { const w = Math.round(Math.sqrt(o.r * o.r - j * j)); rect(x - w, yy - 1 - j, w * 2, 1, j % 2 ? o.c : mix(o.c, '#ffffff', .25)); } }
        else if (o.k === 'fan') for (let k = 0; k < 7; k++) { const a = -1.2 + k * .4 + Math.sin(t * .8 + o.ph) * .05; for (let j = 0; j < o.h; j++) rect(x + Math.sin(a) * j, yy - 1 - Math.cos(a) * j, 1, 1, o.c); }
        else if (o.k === 'grass') for (let k = 0; k < o.n; k++) for (let j = 0; j < o.h - k; j++) rect(x + k * 2 - o.n + Math.round(Math.sin(t * 1.4 + o.ph + k) * j * .12), yy - 1 - j, 1, 1, k % 2 ? '#3f9a5a' : '#5fbf6a');
        else if (o.k === 'star') spr(SP.star, x, yy - 4, PAL.star, false);
        else if (o.k === 'shell') { rect(x, yy - 2, 3, 2, '#f4e2d0'); rect(x + 1, yy - 3, 1, 1, '#f4e2d0'); }
        else if (o.k === 'rock') { for (let j = 0; j < o.w / 2.5; j++) rect(x - o.w / 2 + j, yy - 1 - j * .6, o.w - j * 2, 1, j ? '#3d5a66' : '#2c4550'); }
        else if (o.k === 'urchin') spr(SP.urchin, x, yy - 4, PAL.urchin, false);
        else if (o.k === 'kelp') for (let k = 0; k < o.h; k++) { const kx = x + Math.round(Math.sin(t * 1.2 + o.ph + k * .12) * k * .06 * 2.5); rect(kx, yy - 1 - k, 1, 1, o.c); if (k % 4 === 2) rect(kx + (k % 8 < 4 ? 1 : -1), yy - 1 - k, 2, 1, o.c); }
        else if (o.k === 'anemone') { rect(x - 3, yy - 1, 7, 1, mix(o.c, '#000000', .3)); for (let k = 0; k < 7; k++) for (let j = 1; j < 6; j++) rect(x - 3 + k + Math.round(Math.sin(t * 2 + k + j * .5 + o.ph) * j * .25), yy - 1 - j, 1, 1, o.c);
          spr(SP.clown, x - 3 + Math.sin(t * .9 + o.ph) * 9, yy - 10 + Math.sin(t * 1.7 + o.ph) * 3, PAL.clown, Math.cos(t * .9 + o.ph) < 0); }
        else if (o.k === 'chest') { rect(x, yy - 6, 13, 6, '#6b3f1e'); rect(x, yy - 6, 13, 2, '#8a5a2b'); rect(x + 6, yy - 4, 2, 2, '#ffcf5a'); if (Math.sin(t * 2) > .6) rect(x + 11, yy - 8, 1, 1, '#fff6c8'); }
        else if (o.k === 'seahorse') { for (let k = 0; k < 30; k++) rect(x + 3 + Math.round(Math.sin(t + k * .2) * k * .04), yy - 1 - k, 1, 1, '#2a8a5a'); spr(SP.seahorse, x, yy - 22 + Math.sin(t * 1.3) * 2, PAL.seahorse, true); }
        else if (o.k === 'worms') for (let k = 0; k < o.n; k++) { const h = 6 + (k * 3) % 5, wx = x + k * 2; rect(wx, yy - h, 1, h, '#e8e2d0'); rect(wx - 1, yy - h - 1, 3, 2, '#ff4f6d'); glow(wx, yy - h, 3, '#ff4f6d', .2); }
        else if (o.k === 'vent') { for (let j = 0; j < 14; j++) rect(x - 4 + j * .15, yy - 1 - j, 8 - j * .3, 1, j % 3 ? '#1b2a33' : '#24363f'); glow(x, yy - 15, 10, '#ff8a4d', .35);
          for (let k = 0; k < 8; k++) { const q = ((t * .35 + k / 8) % 1); rect(x - 2 + Math.sin(t + k) * q * 6, yy - 16 - q * ch * .35, 3, 2, rgba('#3a4a55', .6 * (1 - q))); } }
      }
    }
    if (zone === 'night' && fy(.4) < ch + 30) angler(rect, spr, glow, cw * .4, fy(.4) - 24, t);
    // Bubbles rising from the seabed.
    for (const b of BUBBLES) { const d = floorD(b.fx) - ((t * b.sp + b.ph) % b.len); if (!vis(d, 0)) continue; const x = b.fx * cw + Math.sin(t * 2 + b.ph) * 1.5, yy = Y(d), c = rgba('#bfefff', .7);
      rect(x, yy - 1, 1, 1, c); rect(x - 1, yy, 1, 1, c); rect(x + 1, yy, 1, 1, c); rect(x, yy + 1, 1, 1, c); }
    // The surface line, and the boat riding it.
    if (sy > -14 && sy < ch + 2) {
      for (let x = 0; x < cw; x++) { const yy = Math.round(sy + Math.sin(x * .05 + t * 1.2) + Math.sin(x * .013 - t * .6) * 1.5); rect(x, yy, 1, 1, '#9fd0ea'); rect(x, yy + 1, 1, 1, '#3f7fa8'); }
      spr(SP.boat, cw * .25, sy - 10 + Math.round(Math.sin(t * 1.3)), PAL.boat, false);
    }
    // Your krill, with you all the way down.
    if (buddy) { const bx = cw * .64 + Math.sin(t * .7) * 4, by = ch * .81 + Math.sin(t * 1.3) * 3, pulse = .5 + .5 * Math.sin(t * 2.4);
      glow(bx + 8, by + 3, 22, '#ff4f6d', .28 + .12 * pulse);
      g.strokeStyle = rgba('#ff4f6d', .35 + .25 * pulse); g.lineWidth = 1; g.beginPath(); g.arc(bx + 8, by + 3, 11 + pulse * 2, 0, 6.29); g.stroke();
      spr(SP.krill, bx, by, PAL.buddy, Math.cos(t * .7) < 0, 2); }
  }
  function whale(rect, x, y, s) {
    for (let i = 0; i < 64; i++) { const tt = i / 64, hh = i < 52 ? Math.sin(Math.PI * Math.min(1, (tt + .08) / .9)) * 8 * (1 - tt * .55) : 1.4;
      for (let j = -Math.ceil(hh); j <= Math.ceil(hh * .7); j++) rect(x + i * s, y + j * s, s, s, j > hh * .2 ? '#7fb3d4' : '#2a5f8f'); }
    for (let k = 0; k < 6; k++) { rect(x + (64 + k) * s, y - (k + 1) * s * .8, s, s * 2, '#2a5f8f'); rect(x + (64 + k) * s, y + k * s * .5, s, s * 2, '#2a5f8f'); }
    rect(x + 40 * s, y - 7 * s, s * 3, s * 2, '#2a5f8f'); rect(x + 6 * s, y - 3 * s, s, s, '#cfefff');
    for (let k = 0; k < 4; k++) rect(x + (4 + k * 3) * s, y + (3 + k % 2) * s, s * 2, 1, 'rgba(255,255,255,.25)');
  }
  function manta(rect0, x, y, t, s = 1) {   // seen from above, swimming left: wings sweep back and flap in and out
    const rect = (a, b, w, h, c) => rect0(x + a * s, y + b * s, w * s, h * s, c), span = Math.round(13 * (.72 + .28 * Math.sin(t * 2.2)));
    for (let j = -span; j <= span; j++) { const a = Math.abs(j) / span, w = Math.max(1, Math.round(7 * (1 - a))), back = Math.round(a * 5);
      rect(back, j, w, 1, a > .85 ? '#2e4a62' : '#1f3447'); if (a < .9) rect(back, j, 1, 1, '#4a6a84'); }
    rect(-2, -2, 2, 1, '#1f3447'); rect(-2, 2, 2, 1, '#1f3447'); rect(1, -1, 1, 1, '#d6e4ec'); rect(1, 1, 1, 1, '#d6e4ec');
    for (let k = 0; k < 12; k++) rect(7 + k, Math.round(Math.sin(t * 3 + k * .5) * .6), 1, 1, '#1f3447');
  }
  function jelly(rect, glow, bx, by, j, t) {
    const pulse = Math.sin(t * 2 + j.ph), w = 9 + Math.round(pulse); by -= pulse * 1.5;
    if (j.glow) glow(bx, by + 2, 16, j.c, .35);
    for (let y = 0; y < 5; y++) { const ww = Math.round(w * Math.sqrt(1 - ((4 - y) / 5) ** 2)); rect(bx - ww / 2, by + y, ww, 1, rgba(j.c, y ? .85 : .7)); }
    for (let k = 0; k < 4; k++) for (let y = 0; y < 10; y++) rect(bx - 4 + k * 2.6 + Math.sin(t * 2 + y * .6 + k) * 1.2, by + 5 + y, 1, 1, rgba(j.c, .7 - y * .06));
  }
  function angler(rect, spr, glow, x, y, t) {
    const lx = x - 8 + Math.sin(t * 1.3) * 4, ly = y - 14 + Math.cos(t * 1.3) * 2;
    glow(lx, ly, 30, '#9dff8a', .5);
    for (let i = 0; i <= 12; i++) { const q = i / 12; rect(x + 6 + (lx - x - 6) * q, y + 1 + (ly - y - 1) * q - Math.sin(q * 3.1) * 6, 1, 1, '#3a6a5a'); }
    rect(lx - 1, ly - 1, 3, 3, '#e8ffdc');
    spr(SP.angler, x, y, PAL.angler, false, 2); rect(x + 8, y + 4, 2, 2, '#9dff8a');
  }
  function wreck(rect, glow, x, y, t) {   // a sunken ship, half buried, lights still flickering in its portholes
    for (let i = 0; i < 70; i++) { const h = Math.round(12 - Math.abs(i - 30) * .12 - (i > 60 ? (i - 60) * 1.2 : 0)); rect(x + i, y - h - i * .12, 1, h + 8, '#0a1a26'); }
    rect(x + 30, y - 42, 2, 34, '#0a1a26'); rect(x + 18, y - 34, 26, 1, '#0a1a26'); rect(x + 31, y - 46, 1, 4, '#0a1a26');
    for (let k = 0; k < 4; k++) { const on = Math.sin(t * 1.7 + k * 2.1) > -.3, px = x + 14 + k * 11, py = y - 8 - (14 + k * 11) * .12; rect(px, py, 2, 2, on ? '#ffcf5a' : '#4a3a1a'); if (on) glow(px + 1, py + 1, 6, '#ffcf5a', .25); }
  }
  // ----- the loop, the opening dive, and the menu fading in at the bottom -----
  const boot = ['dive', 'frost'].includes(store.get('wordfall-skin'));
  let force = scenePick('dive', z => z in CAMS), zone = force || zoneNow(), cam = boot ? 0 : CAMS[zone], anim = null, intro = boot ? 'wait' : 'done', raf = 0, lastF = 0, introEnd = 0;
  const root = document.documentElement;
  if (boot) root.classList.add('dv-intro');   // the menu stays hidden from the very first frame
  function endIntro() { if (intro !== 'run') return; intro = 'done'; root.classList.remove('dv-intro'); clearTimeout(introEnd); }
  let lastHit = 0;
  const hit = e => { if (intro !== 'run') return; e.preventDefault(); e.stopPropagation(); if (e.repeat) return;
    const now = performance.now(); if (now - lastHit < 400) { lastHit = 0; endIntro(); } else lastHit = now; };
  addEventListener('pointerdown', hit, true);
  addEventListener('keydown', hit, true);
  function loop(now) {
    raf = 0;
    if (root.dataset.skin !== 'dive') { if (intro !== 'done') { intro = 'run'; endIntro(); } return; }
    raf = requestAnimationFrame(loop);
    const calm = fxCalm();
    if (now - lastF < (calm ? 1000 : 32)) return;
    lastF = now;
    const t = calm ? 9 : now / 1000, tc = document.querySelector('#tScene .dv-cv'), gc = document.querySelector('#gScene .dv-cv');
    if (tc && tc.offsetParent && titleShown()) {
      if (intro === 'wait' && !titleEl.querySelector('.t-ov:not([hidden])') && modal.hidden) {   // wait for the first-visit picker to close
        if (calm) { intro = 'done'; cam = CAMS[zone]; root.classList.remove('dv-intro'); }
        else { intro = 'run'; cam = 0; root.classList.add('dv-intro'); const dur = 2600 + 1300 * CAMS[zone];
          anim = { from: 0, to: CAMS[zone], t0: now + 900, dur }; introEnd = setTimeout(endIntro, 900 + dur + 4000); }
      }
      if (anim) { const io = k => k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, e0 = now - anim.t0;
        if (anim.mid != null && e0 < anim.d1) cam = anim.from + (anim.mid - anim.from) * io(Math.max(0, e0 / anim.d1));   // up, clear of both seabeds
        else { if (anim.z) { zone = anim.z; anim.z = ''; } const k = Math.min(1, Math.max(0, anim.mid != null ? (e0 - anim.d1) / (anim.dur - anim.d1) : e0 / anim.dur)), a0 = anim.mid ?? anim.from;
          cam = a0 + (anim.to - a0) * io(k); if (k >= 1) { anim = null; endIntro(); } } }
      draw(tc, cam, t, zone, true);
    }
    if (gc && gc.offsetParent) { const z = anim && anim.z || zone; draw(gc, CAMS[z], t, z, true); }
  }
  // The hour moves on (morning into afternoon, say): the scene moves to the next seabed, unless one is held.
  setInterval(() => { const z = force || zoneNow(); if (z === zone || anim && anim.z) return; zone = z; if (intro !== 'run') { anim = null; cam = CAMS[z]; } }, 60000);
  // The scene toggle: hold a depth ('' follows the clock again). Behind the menus the camera rises until both seabeds are
  // out of sight, swaps them, then dives to the new one, the way the opening dive does.
  function pick(z) {
    force = CAMS[z] ? z : ''; const to = force || zoneNow(), cur = anim && anim.z || zone; if (to === cur) return;
    const tc = document.querySelector('#tScene .dv-cv');
    if (intro === 'wait' || fxCalm() || !(tc && tc.offsetParent && titleShown())) { zone = to; if (intro === 'done') { anim = null; cam = CAMS[to]; } return; }
    const from = cam, mid = Math.min(CAMS[zone], CAMS[to]) - .45, d1 = 500 + 700 * Math.max(0, from - mid), d2 = 700 + 900 * (CAMS[to] - mid);
    anim = { from, mid, to: CAMS[to], t0: performance.now(), d1, dur: d1 + d2, z: to }; this.kick();
  }
  return { kick() { if (!raf) raf = requestAnimationFrame(loop); }, get zone() { return anim && anim.z || zone; }, get picked() { return force; }, pick,
    replay(z) { if (CAMS[z]) zone = z; intro = 'wait'; anim = null; cam = 0; root.classList.add('dv-intro'); this.kick(); } };
})();
/* ---------- Spellstack: a homage to Tricky Towers, which helped inspire Wordfall ----------
   A canvas scene in the spirit of Deep Dive. Behind the menus two wizards on clouds race to stack towers of Wordfall's own
   blocks (stone, moss, rot, ice, power tiles, gold) on rock islands. The blocks are real little bodies: they land, slide,
   lean and tip, so a tower stands only if it could. Past seven or eight blocks a tower goes over, and its wizard starts again.
   Now and then a wizard spins a Chaos Carnage wheel for a spell: moss that binds their bricks, stone that fixes their last
   brick in place, rot that takes back a bad brick; or, at the rival, a giant brick, slippery glass, a bubble that floats their
   last brick away, hyper drops or a spinning brick. A line follows the taller tower. Behind a game there are no wizards, just
   the sky of the hour: a red sun after midnight, blue sky mid-morning and late afternoon, moonlight from noon, golden haze in
   the evening. Draws #tScene behind the menus and #gScene behind a game; each canvas keeps its own world. */
const SPELL = (() => {
  const TAU = Math.PI * 2, OUT = '#1d1640';
  const hx = c => { const n = parseInt(c.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const rgba = (c, a) => { const [r, g, b] = hx(c); return `rgba(${r},${g},${b},${a})`; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rrect = (g, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const R = mulberry32(9071), rr = (a, b) => a + R() * (b - a), pick = a => a[Math.floor(R() * a.length)];
  const mkCanvas = (w, h, dpr) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w * dpr)); c.height = Math.max(1, Math.ceil(h * dpr)); const g = c.getContext('2d'); g.scale(dpr, dpr); return [c, g]; };
  // A smooth closed shape through the midpoints of a list of points.
  const blob = (g, p) => { const n = p.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(p[n - 1], p[0]); g.beginPath(); g.moveTo(s[0], s[1]);
    for (let i = 0; i < n; i++) { const q = m(p[i], p[(i + 1) % n]); g.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]); } g.closePath(); };
  // A smooth open line through a list of points (first and last are kept).
  const line = (g, p) => { g.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); g.lineTo(p[p.length - 1][0], p[p.length - 1][1]); };
  const circ = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, TAU); g.fill(); };
  const vgrad = (g, y0, y1, stops) => { const gr = g.createLinearGradient(0, y0, 0, y1); for (const [o, c] of stops) gr.addColorStop(o, c); return gr; };

  // ----- the hour -----
  // After midnight to 9am a red sun; 9 to noon and 4 to 6pm blue sky; noon to 4pm moonlight; 6pm to midnight golden haze.
  const zoneNow = () => { const h = new Date().getHours(); return h < 9 ? 'eclipse' : h < 12 ? 'sky' : h < 16 ? 'moon' : h < 18 ? 'sky' : 'haze'; };
  let force = scenePick('tower', z => ['eclipse', 'sky', 'moon', 'haze'].includes(z));
  const zone = () => force || zoneNow();
  const PAL = {
    eclipse: { sky: [[0, '#86204f'], [.22, '#a82652'], [.42, '#cf3554'], [.6, '#e04a5a'], [.72, '#ea6a72'], [.8, '#f2958c'], [.86, '#f7bf9c']], band: '#ff8fa6',
      far: '#e2687c', farHi: '#f08c97', rock: ['#a7385d', '#c9567c', '#80264a'], near: ['#7a2147', '#a03a63', '#5c1636'], hole: '#4a0f2b', haze: '#f07d88',
      ground: [[0, '#fde3b4'], [.18, '#f8cb94'], [.5, '#ef9f72'], [1, '#d0664f']], isle: { rock: ['#b44c6c', '#86304f', '#d47490'], cap: ['#f6c79a', '#d28d68'] }, surf: '#fff1d6', line: 'laser' },
    haze: { sky: [[0, '#f5cf99'], [.2, '#f6c59f'], [.36, '#f3b4a9'], [.5, '#f5c2ad'], [.64, '#f9d4ba'], [.78, '#fce3c8'], [.86, '#fff0d9']], band: '#ffd6c8',
      far: '#f0c0aa', farHi: '#f8d7c4', rock: ['#e19c88', '#f3c0a9', '#c97f6d'], near: ['#d0846f', '#e9a891', '#a9604f'], hole: '#9d5547', haze: '#fbe2c8',
      ground: [[0, '#fff0d4'], [.22, '#fad29e'], [.55, '#ef925c'], [1, '#d2563a']], isle: { rock: ['#dc9a84', '#b2705f', '#f2bfa8'], cap: ['#fbe2b4', '#dcab78'] }, surf: '#fff6e4', line: 'gold' },
    sky: { sky: [[0, '#5888ee'], [.38, '#77a2f4'], [.62, '#98b1f3'], [.84, '#b2b5ef']], cloud: ['#ffffff', '#cfd1f6', '#b4b7ee'],
      bank: ['#aab0f1', '#bfc3f6', '#cfd2f9'], cliff: ['#8a7bcf', '#6c5cba', '#a698e0'], leaf: ['#4e9c8f', '#77c67c', '#b7ea76', '#e2fb9c'],
      water: ['#9597e6', '#8384da', '#7172cf'], deep: '#3b2a8a', isle: { rock: ['#8b7cd0', '#6a5ab6', '#a99ce2'], cap: ['#86d870', '#4f9f6e'] }, surf: '#ffffff', line: 'dash' },
    moon: { sky: [[0, '#2c2264'], [.3, '#3d2c8e'], [.52, '#5136a8'], [.7, '#6046b6'], [.8, '#6b54bd']], cloud: ['#42338a', '#382a78', '#2f2369'],
      bank: ['#5e4cae', '#6a59ba', '#7766c4'], mtn: ['#6a58ad', '#53439a', '#8471c6'], cap: ['#88c1c9', '#6aa0b0'], tree: '#2e255e',
      mist: ['#9d8ce0', '#cfc3f6', '#ece6ff'], isle: { rock: ['#7a69b8', '#56479a', '#9a8ad0'], cap: ['#8cc6cc', '#5a8f9e'] }, surf: '#efe9ff', line: 'dash' },
  };
  function layout(W, H) {
    const u = clamp(Math.round(H * .03), 13, 28), gy = Math.round(H * .845), baseY = gy - Math.round(u * 2.6);
    const m = Math.max(3.4 * u, (W - 1320) / 4), xs = W >= 1100 ? [m, W - m] : [W * .25, W * .75];
    return { u, gy, baseY, xs: xs.map(Math.round) };
  }

  // ----- painting the backgrounds (drawn once per size and hour) -----
  // A rock stack (a hoodoo in the desert, a karst pillar by moonlight): rounded slabs that narrow as they rise,
  // lit from the left, each casting a dark crease on the one below. Night pillars wear a teal crown with a few pines.
  function stack(g, x, by, w, h, col, r, crown) {
    const n = 3 + Math.floor(r() * 3), segs = []; let y = by, ww = w;
    for (let i = 0; i < n; i++) { const sh = h / n * (.75 + r() * .5) * (i === n - 1 ? 1.15 : 1), cx = x + (r() - .5) * w * .16;
      segs.push({ cx, y0: y, y1: y - sh, w: ww * (.92 + r() * .14) }); y -= sh * .86; ww *= .74 + r() * .14; }
    const slab = (q, k) => { const top = k === segs.length - 1; g.beginPath(); const hw = q.w / 2, rad = Math.min(hw * (top ? .9 : .45), (q.y0 - q.y1) * .5);
      g.moveTo(q.cx - hw * 1.02, q.y0 + 2); g.lineTo(q.cx - hw, q.y1 + rad); g.quadraticCurveTo(q.cx - hw, q.y1, q.cx - hw + rad, q.y1 - (top ? rad * .15 : 0));
      g.lineTo(q.cx + hw - rad, q.y1 + (top ? -rad * .1 : 0)); g.quadraticCurveTo(q.cx + hw, q.y1, q.cx + hw, q.y1 + rad); g.lineTo(q.cx + hw * 1.02, q.y0 + 2); g.closePath(); };
    segs.forEach((q, k) => {
      slab(q, k); const gr = g.createLinearGradient(q.cx - q.w / 2, 0, q.cx + q.w / 2, 0); gr.addColorStop(0, col[1]); gr.addColorStop(.32, col[0]); gr.addColorStop(1, col[2]); g.fillStyle = gr; g.fill();
      g.save(); slab(q, k); g.clip();
      if (k < segs.length - 1) { const nx = segs[k + 1]; g.fillStyle = rgba(col[2], .7); g.beginPath(); g.ellipse(nx.cx + nx.w * .08, q.y1 + (q.y0 - q.y1) * .08, nx.w * .62, (q.y0 - q.y1) * .16, 0, 0, TAU); g.fill(); }
      g.strokeStyle = rgba(col[1], .55); g.lineWidth = Math.max(1, w * .03); g.beginPath(); g.moveTo(q.cx - q.w * .42, q.y0); g.lineTo(q.cx - q.w * .4, q.y1 + (q.y0 - q.y1) * .3); g.stroke();
      g.strokeStyle = rgba(col[2], .45); g.lineWidth = Math.max(1, w * .025); for (let j = 0; j < 2; j++) { const xx = q.cx + q.w * (.05 + j * .2); g.beginPath(); g.moveTo(xx, q.y1 + (q.y0 - q.y1) * .4); g.lineTo(xx + q.w * .03, q.y0); g.stroke(); }
      g.restore(); });
    const tq = segs[segs.length - 1];
    if (crown) { g.save(); slab(tq, segs.length - 1); g.clip(); const ch = (tq.y0 - tq.y1) * .38;
      g.fillStyle = crown[1]; g.beginPath(); g.moveTo(tq.cx - tq.w, tq.y1 - 5); g.lineTo(tq.cx + tq.w, tq.y1 - 5); g.lineTo(tq.cx + tq.w, tq.y1 + ch * .8);
      for (let i = 8; i >= 0; i--) g.lineTo(tq.cx - tq.w / 2 + tq.w * i / 8, tq.y1 + ch * (.7 + (i % 2) * .45)); g.closePath(); g.fill();
      g.fillStyle = crown[0]; g.beginPath(); g.ellipse(tq.cx - tq.w * .12, tq.y1 + ch * .25, tq.w * .3, ch * .4, 0, 0, TAU); g.fill(); g.restore();
      g.fillStyle = crown[2]; for (let i = 0; i < 3; i++) { const xx = tq.cx - tq.w * .3 + r() * tq.w * .6, yy = tq.y1 + 2, s = Math.max(2.5, tq.w * .06);
        g.beginPath(); g.moveTo(xx, yy - s * 2.6); g.lineTo(xx + s * .8, yy); g.lineTo(xx - s * .8, yy); g.closePath(); g.fill(); } }
    return tq.y1;
  }
  // A boulder: a lumpy round rock, lit top-left; with a hole worn through it if asked.
  function boulder(g, x, y, rad, col, r, hole) {
    const n = 9, p = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, k = 1 + (r() - .5) * .22; p.push([x + Math.cos(a) * rad * k, y + Math.sin(a) * rad * k * .9]); }
    g.save(); blob(g, p); const gr = g.createRadialGradient(x - rad * .4, y - rad * .45, rad * .1, x, y, rad * 1.15); gr.addColorStop(0, col[1]); gr.addColorStop(.55, col[0]); gr.addColorStop(1, col[2]);
    g.fillStyle = gr; g.fill(); g.clip();
    g.fillStyle = rgba(col[2], .5); g.beginPath(); g.ellipse(x + rad * .25, y + rad * .7, rad * .95, rad * .4, -.2, 0, TAU); g.fill();
    if (hole) { const hx_ = x + rad * .12, hy = y + rad * .05; g.fillStyle = rgba(col[2], .9); g.beginPath(); g.ellipse(hx_, hy, rad * .4, rad * .34, -.3, 0, TAU); g.fill();
      g.fillStyle = hole; g.beginPath(); g.ellipse(hx_ + rad * .05, hy + rad * .03, rad * .3, rad * .25, -.3, 0, TAU); g.fill();
      g.strokeStyle = rgba(col[1], .8); g.lineWidth = Math.max(1.5, rad * .05); g.beginPath(); g.ellipse(hx_, hy, rad * .42, rad * .36, -.3, Math.PI * .65, Math.PI * 1.45); g.stroke(); }
    g.restore();
  }
  function paintDesert(g, W, H, L, P, r) {
    const gy = L.gy, hz = gy - H * .05;
    // Far mesas along the horizon, flat-topped and pale.
    for (const [col, lift, sc] of [[P.farHi, .0, .8], [P.far, .012, 1]]) {
      const p = [[-10, hz + 4]]; let x = -10;
      while (x < W + 10) { const w = W * rr2(r, .05, .12), h = H * rr2(r, .02, .06) * sc; p.push([x + w * .1, hz - h * .2], [x + w * .2, hz - h], [x + w * .8, hz - h * rr2(r, .9, 1.05)], [x + w * .92, hz - h * .25]); x += w; }
      p.push([W + 10, hz + 4]); g.fillStyle = col; g.beginPath(); g.moveTo(p[0][0], p[0][1]); line(g, p.map(([a, b]) => [a, b + H * lift])); g.closePath(); g.fill(); }
    // A thin rope bridge or two between the spires.
    // Spires in the middle distance, some with a rock floating over them (drawn as it bobs, later).
    const far = P.rock.map(c => mixc(c, P.haze, .45));
    for (const [fx, fw, fh] of [[.08, .05, .1], [.28, .04, .09], [.32, .05, .12], [.43, .035, .07], [.6, .05, .11], [.64, .04, .07], [.93, .045, .09]]) stack(g, W * fx, hz + H * .01, W * fw, H * fh, far, r);
    const sp = [[.14, .06, .2], [.165, .075, .3], [.21, .05, .22], [.245, .04, .13], [.37, .035, .1], [.48, .06, .16], [.5, .055, .22], [.54, .035, .09], [.7, .05, .18], [.745, .065, .24], [.775, .07, .31], [.82, .05, .17], [.87, .035, .11]];
    w0 = []; for (const [fx, fw, fh] of sp) w0.push([W * fx, stack(g, W * fx, hz + H * .02, W * fw, H * fh, P.rock, r)]);
    g.strokeStyle = rgba(P.rock[2], .55); g.lineWidth = 1.5;
    for (const [a, b, y] of [[.2, .25, .66], [.76, .81, .6]]) { g.beginPath(); g.moveTo(W * a, H * y); g.quadraticCurveTo(W * (a + b) / 2, H * (y + .025), W * b, H * (y + .01)); g.stroke(); }
    // Haze over the feet of the spires.
    g.fillStyle = vgrad(g, hz - H * .16, hz + H * .03, [[0, rgba(P.haze, 0)], [.7, rgba(P.haze, .55)], [1, rgba(P.haze, .85)]]); g.fillRect(0, hz - H * .16, W, H * .19);
    // Tall rock columns at both edges, each crowned by a great holed boulder.
    for (const side of [-1, 1]) { const cx = side < 0 ? W * .04 : W * .96, cw = W * .1;
      const p = [[cx - cw * .55, H], [cx - cw * .5, H * .78], [cx - cw * .58, H * .62], [cx - cw * .4, H * .5], [cx - cw * .3, H * .44], [cx + cw * .32, H * .44], [cx + cw * .45, H * .52], [cx + cw * .38, H * .66], [cx + cw * .52, H * .8], [cx + cw * .5, H]];
      g.save(); g.beginPath(); g.moveTo(p[0][0], p[0][1]); line(g, p); g.closePath();
      const gr = g.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0); gr.addColorStop(0, side < 0 ? P.near[2] : P.near[1]); gr.addColorStop(.5, P.near[0]); gr.addColorStop(1, side < 0 ? P.near[1] : P.near[2]);
      g.fillStyle = gr; g.fill(); g.restore();
      boulder(g, cx + side * W * .012, H * .37, Math.min(W * .065, H * .11), P.near, r, P.hole);
      boulder(g, cx - side * cw * .35, H * .6, Math.min(W * .03, H * .05), P.near, r); }
    // The sand: a glowing band at the horizon, warmer towards the front.
    g.fillStyle = vgrad(g, hz, H, P.ground.map(([o, c]) => [o, c])); g.fillRect(0, hz, W, H - hz);
    g.fillStyle = vgrad(g, hz - H * .02, hz + H * .05, [[0, rgba('#ffffff', 0)], [.45, rgba('#fff6e6', .55)], [1, rgba('#ffffff', 0)]]); g.fillRect(0, hz - H * .02, W, H * .07);
    for (let i = 0; i < 5; i++) { const y = hz + (H - hz) * (.25 + i * .15); g.strokeStyle = rgba('#ffffff', .12); g.lineWidth = 2; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * .3, y - H * .01, W * .6, y + H * .012, W, y - H * .004); g.stroke(); }
  }
  const rr2 = (r, a, b) => a + r() * (b - a);
  const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  let w0 = [];
  // A cumulus heap on a flat base: a tall middle puff, two shoulders and small ends; white on top, lavender underneath,
  // with faint creases where the puffs overlap. Night clouds use the same shape in dark violet.
  function cloudSprite(w, cols, dpr, seed) {
    const r = mulberry32(seed), h = Math.round(w * .42), [c, g] = mkCanvas(w, h, dpr), base = h * .94, R0 = w * .18, cx = w * (.46 + r() * .08);
    const pf = [[cx, base - R0 * .6, R0], [cx - R0 * (.92 + r() * .15), base - R0 * .34, R0 * (.64 + r() * .1)], [cx + R0 * (.95 + r() * .15), base - R0 * .4, R0 * (.7 + r() * .1)],
      [cx - R0 * (1.66 + r() * .12), base - R0 * .14, R0 * (.4 + r() * .06)], [cx + R0 * (1.74 + r() * .1), base - R0 * .12, R0 * (.42 + r() * .06)]];
    if (r() < .5) pf.push([cx + R0 * (.3 + r() * .2), base - R0 * 1.05, R0 * .55]);
    g.save(); g.beginPath(); g.rect(0, 0, w, base); g.clip();
    g.fillStyle = cols[2]; for (const [x, y, q] of pf) { g.beginPath(); g.arc(x, y, q + Math.max(1, h * .012), 0, TAU); g.fill(); }
    g.fillStyle = cols[1]; for (const [x, y, q] of pf) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
    g.fillStyle = cols[0]; for (const [x, y, q] of pf) { g.beginPath(); g.arc(x - q * .04, y - q * .17, q * .9, 0, TAU); g.fill(); }
    g.restore();
    g.strokeStyle = rgba(cols[1], .85); g.lineWidth = Math.max(1, h * .02); g.lineCap = 'round';
    for (const [x, y, q] of pf.slice(1, 3)) { const left = x < cx; g.beginPath(); g.arc(x - q * .04, y - q * .17, q * .9, left ? Math.PI * 1.55 : Math.PI * 1.2, left ? Math.PI * 1.8 : Math.PI * 1.45); g.stroke(); }
    g.fillStyle = cols[2]; g.fillRect(pf[3][0] - pf[3][2] * .6, base - Math.max(1.5, h * .03), pf[4][0] - pf[3][0] + (pf[3][2] + pf[4][2]) * .6, Math.max(1.5, h * .03));
    return { c, w, h };
  }
  // A green island in the sky map: a lavender cliff under round clusters of leaves.
  function bushIsle(g, x0, x1, top, gy, P, r) {
    const w = x1 - x0, cl = P.cliff, lf = P.leaf, p = [[x0, gy + 2]];
    for (let i = 0; i <= 6; i++) { const t = i / 6, bump = Math.sin(Math.PI * t); p.push([x0 + w * t, gy - (gy - top) * (.55 + .45 * bump) * (.92 + r() * .16)]); }
    p.push([x1, gy + 2]);
    g.save(); g.beginPath(); g.moveTo(p[0][0], p[0][1]); line(g, p); g.closePath();
    const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, cl[2]); gr.addColorStop(.45, cl[0]); gr.addColorStop(1, cl[1]); g.fillStyle = gr; g.fill(); g.clip();
    g.strokeStyle = rgba(cl[1], .7); g.lineWidth = 2; g.lineCap = 'round';
    for (let i = 0; i < 5; i++) { const x = x0 + w * (.15 + i * .17), y = top + (gy - top) * (.45 + r() * .3); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * .04, y + (gy - top) * .1, x + w * .02, y + (gy - top) * .22); g.stroke(); }
    g.restore();
    // Leaves: shade, body, light, sparkle, cluster by cluster along the top and down the sides.
    // Clusters follow the cliff's top edge, thick on top and thinning down the sides.
    const edge = t => { const k = t * (p.length - 3) + 1, i = Math.floor(k), f = k - i, a = p[i], b = p[Math.min(p.length - 2, i + 1)]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
    const hh = gy - top, big = clamp(g.canvas.height / (g.getTransform().d || 1) * .034, 7, 40) * clamp(w / (hh * 2.2), .55, 1), cls = [], N = Math.round(w * hh / (big * big) * .55) + 10;
    for (let i = 0; i < N; i++) { const t = r(), [ex, ey] = edge(t), side = Math.min(t, 1 - t), depth = hh * (side < .18 ? .7 - side * 1.5 : .38) * Math.pow(r(), 1.2);
      cls.push({ x: ex + (r() - .5) * big * .8, y: ey + big * .35 + depth, rad: big * (.6 + r() * .6) * (1 - depth / hh * .45) }); }
    for (let i = 0; i <= 14; i++) { const [ex, ey] = edge(i / 14); cls.push({ x: ex, y: ey + big * .2, rad: big * (.75 + r() * .35) }); }
    cls.sort((a, b) => b.y - a.y);
    for (const q of cls) circ(g, q.x + q.rad * .12, q.y + q.rad * .16, q.rad * 1.08, lf[0]);
    for (const q of cls) circ(g, q.x, q.y, q.rad * .92, lf[1]);
    for (const q of cls) circ(g, q.x - q.rad * .24, q.y - q.rad * .28, q.rad * .5, lf[2]);
    for (const q of cls) if (r() < .5) circ(g, q.x - q.rad * .34, q.y - q.rad * .4, q.rad * .17, lf[3]);
  }
  function paintSky(g, W, H, L, P, r) {
    const gy = L.gy;
    // Cloud banks low behind the islands, two layers.
    for (const [col, lift, k] of [[P.bank[2], .2, .9], [P.bank[1], .12, 1], [P.bank[0], .05, 1.1]]) {
      g.fillStyle = col; let x = -W * .05;
      while (x < W * 1.05) { const rad = H * rr2(r, .06, .13) * k; g.beginPath(); g.arc(x, gy - H * lift - rad * .3 + r() * H * .05, rad, 0, TAU); g.fill(); x += rad * rr2(r, .9, 1.5); }
      g.fillRect(0, gy - H * lift, W, H * lift + 2); }
    // The islands: big ones at the edges, small ones between.
    bushIsle(g, W * .13, W * .34, gy - H * .14, gy, P, r);
    bushIsle(g, W * .46, W * .53, gy - H * .05, gy, P, r);
    bushIsle(g, W * .62, W * .84, gy - H * .29, gy, P, r);
    bushIsle(g, -W * .04, W * .13, gy - H * .3, gy, P, r);
    bushIsle(g, W * .84, W * 1.04, gy - H * .46, gy, P, r);
    // The sea, with a bright edge and a deep band at the front.
    g.fillStyle = vgrad(g, gy, H, [[0, P.water[0]], [.5, P.water[1]], [1, P.water[2]]]); g.fillRect(0, gy, W, H - gy);
    g.fillStyle = rgba('#e6e7ff', .55); g.fillRect(0, gy, W, 3);
    g.fillStyle = rgba('#d5d7ff', .35); g.fillRect(0, gy + 3, W, H * .012);
    const dy = gy + (H - gy) * .62; g.fillStyle = P.deep; g.fillRect(0, dy, W, H - dy); g.fillStyle = rgba('#8d86e6', .7); g.fillRect(0, dy, W, 3);
  }
  // A jagged peak for the moonlit map, with a teal crown and a few little pines.
  function peak(g, x, by, w, h, P, r, round) {
    const p = [[x - w / 2, by]], k = round ? 5 : 7;
    for (let i = 1; i < k; i++) { const t = i / k, up = round ? Math.sin(Math.PI * t) : Math.pow(Math.sin(Math.PI * t), 2.2); p.push([x - w / 2 + w * t + (r() - .5) * w * .05, by - h * up * (.85 + r() * .25)]); }
    p.push([x + w / 2, by]);
    g.save(); g.beginPath(); g.moveTo(p[0][0], p[0][1]); line(g, p); g.closePath();
    const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, P.mtn[2]); gr.addColorStop(.45, P.mtn[0]); gr.addColorStop(1, P.mtn[1]); g.fillStyle = gr; g.fill(); g.clip();
    // The crown: a teal cap over the top, lit on the left.
    const topY = Math.min(...p.map(q => q[1]));
    g.fillStyle = P.cap[1]; g.beginPath(); g.moveTo(x - w, topY - 4); g.lineTo(x + w, topY - 4); g.lineTo(x + w, topY + h * .16);
    for (let i = 8; i >= 0; i--) g.lineTo(x - w / 2 + w * i / 8, topY + h * (.12 + (i % 2) * .07 + r() * .04)); g.closePath(); g.fill();
    g.fillStyle = rgba(P.cap[0], .9); g.beginPath(); g.ellipse(x - w * .14, topY + h * .05, w * .22, h * .07, 0, 0, TAU); g.fill();
    g.strokeStyle = rgba(P.mtn[1], .7); g.lineWidth = 2; for (let i = 0; i < 3; i++) { const xx = x - w * .2 + i * w * .18; g.beginPath(); g.moveTo(xx, topY + h * (.3 + i * .12)); g.lineTo(xx + w * .05, by); g.stroke(); }
    g.restore();
    // Pines along the crown.
    g.fillStyle = P.tree; for (let i = 0; i < 3; i++) { const xx = x - w * .18 + r() * w * .36, yy = topY + h * (.02 + r() * .06), s = Math.max(3, w * .035);
      g.beginPath(); g.moveTo(xx, yy - s * 2.2); g.lineTo(xx + s * .8, yy); g.lineTo(xx - s * .8, yy); g.closePath(); g.fill(); }
  }
  function paintMoon(g, W, H, L, P, r) {
    const gy = L.gy, mb = gy - H * .07;
    // Cloud banks behind the peaks.
    for (const [col, lift] of [[P.bank[2], .24], [P.bank[1], .17]]) { g.fillStyle = col; let x = -W * .05;
      while (x < W * 1.05) { const rad = H * rr2(r, .05, .1); g.beginPath(); g.arc(x, mb - H * lift + r() * H * .05, rad, 0, TAU); g.fill(); x += rad * rr2(r, 1, 1.6); }
      g.fillRect(0, mb - H * lift, W, H * lift + 2); }
    // Peaks: tall and sharp to the left, rounder to the right.
    const crown = [P.cap[0], P.cap[1], P.tree], back = P.mtn.map(c => mixc(c, P.bank[1], .45));
    for (const [fx, fw, fh] of [[.05, .05, .26], [.22, .05, .3], [.35, .04, .2], [.6, .04, .18], [.83, .06, .24], [.97, .05, .2]]) stack(g, W * fx, mb + H * .04, W * fw, H * fh, back, r, [mixc(P.cap[0], P.bank[1], .4), mixc(P.cap[1], P.bank[1], .4), mixc(P.tree, P.bank[1], .4)]);
    for (const [fx, fw, fh] of [[.1, .05, .34], [.15, .07, .44], [.21, .04, .26], [.27, .06, .38], [.33, .035, .2], [.69, .025, .28], [.765, .1, .36], [.86, .08, .26]])
      stack(g, W * fx, mb + H * .04, W * fw, H * fh, P.mtn, r, crown);
    // The sea of fog below: a glowing band whose top is rows of soft cloud puffs, brightest in the middle.
    const fy = mb - H * .005;
    g.fillStyle = vgrad(g, fy, H, [[0, P.mist[0]], [.2, P.mist[1]], [.48, P.mist[2]], [1, P.mist[1]]]); g.fillRect(0, fy + H * .025, W, H);
    for (const [lift, sz, col, a] of [[.04, .075, P.mist[0], .8], [.012, .066, P.mist[1], .88], [-.02, .058, P.mist[2], .85]]) {
      let x = -W * .03; while (x < W * 1.03) { const rad = H * sz * rr2(r, .7, 1.25); fog(g, x, fy - H * lift + rad * .35, rad, col, a); x += rad * rr2(r, .8, 1.2); } }
    const gl = g.createRadialGradient(W * .5, H * .93, 0, W * .5, H * .93, W * .55); gl.addColorStop(0, 'rgba(255,255,255,.4)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(0, fy, W, H - fy);
  }
  // A soft puff of fog: dense in the middle, fading to nothing at the edge.
  function fog(g, x, y, rad, col, a) { const gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, rgba(col, a)); gr.addColorStop(.55, rgba(col, a * .88)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
  // Fog in front of the islands' feet, so they rise out of it.
  function fogFront(g, W, H, L, P, r) {
    let x = -W * .02; while (x < W * 1.02) { const rad = H * .05 * rr2(r, .75, 1.2); fog(g, x, L.gy + L.u * .2, rad, P.mist[2], .85); x += rad * rr2(r, .8, 1.1); }
    g.fillStyle = vgrad(g, L.gy + L.u * .4, H, [[0, rgba(P.mist[2], 0)], [.25, rgba(P.mist[2], .9)], [1, rgba(P.mist[1], .95)]]); g.fillRect(0, L.gy + L.u * .4, W, H);
  }
  // The island under a tower: a pedestal of the map's own rock in three chunky tiers, darker than the rock behind so it
  // stands out in front, with a flat top for the bricks: grass and leaves in the blue sky, a sandstone lip in the
  // desert, a teal moss crown by moonlight. Its foot stands in the water (or the sand, or the mist).
  function baseIsle(g, cx, top, gy, u, z, P, r) {
    const tw = u * 5.4, bot = gy + u * .9, lit = z === 'moon' ? .1 : z === 'sky' ? .14 : .3;
    const base = z === 'sky' ? [P.cliff[0], P.cliff[2], P.cliff[1]] : z === 'moon' ? P.mtn : P.rock, col = base.map(c => mixc(c, '#1a0b2e', lit));
    const tiers = [{ w: tw * 1.02, y0: gy - u * 1.05, y1: bot, dx: (r() - .5) * u * .3 }, { w: tw * .86, y0: top + u * .85, y1: gy - u * .75, dx: (r() - .5) * u * .3 }, { w: tw * 1.0, y0: top, y1: top + u * 1.1, dx: 0 }];
    tiers.forEach((q, k) => { const x0 = cx - q.w / 2 + q.dx, rad = u * .5, slab = () => { g.beginPath(); rrect(g, x0, q.y0, q.w, q.y1 - q.y0, rad); };
      slab(); const gr = g.createLinearGradient(x0, 0, x0 + q.w, 0); gr.addColorStop(0, col[1]); gr.addColorStop(.3, col[0]); gr.addColorStop(1, col[2]); g.fillStyle = gr; g.fill();
      g.save(); slab(); g.clip();
      if (k < 2) { const nx = tiers[k + 1]; g.fillStyle = rgba(col[2], .75); g.beginPath(); g.ellipse(cx + nx.dx + u * .2, q.y0 + u * .05, nx.w * .56, u * .38, 0, 0, TAU); g.fill(); }
      g.fillStyle = vgrad(g, q.y1 - u * .6, q.y1, [[0, rgba(col[2], 0)], [1, rgba(col[2], .55)]]); g.fillRect(x0, q.y1 - u * .6, q.w, u * .6);
      g.strokeStyle = rgba(col[2], .55); g.lineWidth = Math.max(1.5, u * .07); g.lineCap = 'round';
      for (let j = 0; j < 3; j++) { const xx = x0 + q.w * (.3 + j * .2 + (r() - .5) * .08), ya = q.y0 + (q.y1 - q.y0) * (.3 + r() * .2); g.beginPath(); g.moveTo(xx, ya); g.lineTo(xx + u * .1, ya + (q.y1 - q.y0) * .4); g.stroke(); }
      g.strokeStyle = rgba(col[1], .8); g.lineWidth = Math.max(1.5, u * .08); g.beginPath(); g.moveTo(x0 + u * .2, q.y0 + rad); g.lineTo(x0 + u * .2, q.y1 - rad); g.stroke();
      g.restore(); });
    // The top face.
    if (z === 'sky') { const lf = P.leaf;
      g.fillStyle = lf[0]; g.beginPath(); rrect(g, cx - tw * .53, top - u * .14, tw * 1.06, u * .62, u * .28); g.fill();
      g.fillStyle = lf[1]; g.beginPath(); rrect(g, cx - tw * .52, top - u * .2, tw * 1.04, u * .44, u * .22); g.fill();
      g.fillStyle = lf[2]; g.beginPath(); rrect(g, cx - tw * .44, top - u * .16, tw * .6, u * .11, u * .05); g.fill();
      const cl = []; for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) cl.push({ x: cx + sd * tw * (.47 + r() * .06), y: top + u * (.25 + i * .38), rad: u * (.4 - i * .06) });
      for (const q of cl) circ(g, q.x + q.rad * .12, q.y + q.rad * .16, q.rad * 1.08, lf[0]);
      for (const q of cl) circ(g, q.x, q.y, q.rad * .92, lf[1]);
      for (const q of cl) circ(g, q.x - q.rad * .24, q.y - q.rad * .28, q.rad * .5, lf[2]); }
    else if (z === 'moon') { g.fillStyle = P.cap[1]; g.beginPath(); g.moveTo(cx - tw * .52, top - u * .12); g.lineTo(cx + tw * .52, top - u * .12);
      for (let i = 10; i >= 0; i--) g.lineTo(cx - tw * .52 + tw * 1.04 * i / 10, top + u * (.4 + (i % 2) * .32 + r() * .18)); g.closePath(); g.fill();
      g.fillStyle = P.cap[0]; g.beginPath(); rrect(g, cx - tw * .51, top - u * .18, tw * 1.02, u * .34, u * .16); g.fill();
      g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); rrect(g, cx - tw * .4, top - u * .14, tw * .5, u * .09, u * .04); g.fill(); }
    else { const lip = mixc(col[1], '#ffffff', .25);
      g.fillStyle = col[2]; g.beginPath(); rrect(g, cx - tw * .52, top - u * .12, tw * 1.04, u * .5, u * .24); g.fill();
      g.fillStyle = lip; g.beginPath(); rrect(g, cx - tw * .51, top - u * .18, tw * 1.02, u * .32, u * .16); g.fill();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); rrect(g, cx - tw * .4, top - u * .14, tw * .5, u * .08, u * .04); g.fill(); }
  }
  // Everything that holds still, in two layers: the sky (so stars and suns can go between) and the rest.
  function paint(W, H, dpr, z, L, withIsles) {
    const P = PAL[z], r = mulberry32({ eclipse: 51, sky: 52, moon: 53, haze: 54 }[z]);
    const [sky, gs] = mkCanvas(W, H, dpr), [front, g] = mkCanvas(W, H, dpr);
    gs.fillStyle = vgrad(gs, 0, L.gy, P.sky); gs.fillRect(0, 0, W, H);
    // Soft bands across the desert skies.
    if (P.band) for (const [y, a] of [[.3, .1], [.44, .12], [.56, .1]]) { gs.fillStyle = vgrad(gs, H * (y - .04), H * (y + .04), [[0, rgba(P.band, 0)], [.5, rgba(P.band, a)], [1, rgba(P.band, 0)]]); gs.fillRect(0, H * (y - .04), W, H * .08); }
    if (z === 'eclipse' || z === 'haze') paintDesert(g, W, H, L, P, r);
    if (z === 'sky') paintSky(g, W, H, L, P, r);
    if (z === 'moon') { paintMoonSky(gs, W, H, P, r); paintMoon(g, W, H, L, P, r); }
    if (withIsles) for (const x of L.xs) baseIsle(g, x, L.baseY, L.gy, L.u, z, P, mulberry32(x | 0));
    if (z === 'moon') fogFront(g, W, H, L, P, r);
    return { sky, front };
  }
  function paintMoonSky(g, W, H, P, r) {
    const mx = W * .09, my = H * .13, mr = Math.min(W, H) * .07;
    const gl = g.createRadialGradient(mx, my, mr * .6, mx, my, mr * 3); gl.addColorStop(0, 'rgba(255,246,200,.32)'); gl.addColorStop(1, 'rgba(255,246,200,0)'); g.fillStyle = gl; g.fillRect(mx - mr * 3, my - mr * 3, mr * 6, mr * 6);
    const [m, q] = mkCanvas(mr * 2.4, mr * 2.4, 2); const c = mr * 1.2;
    q.fillStyle = '#fdf6cf'; q.beginPath(); q.arc(c, c, mr, 0, TAU); q.fill(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(c + mr * .42, c - mr * .26, mr * .9, 0, TAU); q.fill();
    g.drawImage(m, mx - c, my - c, mr * 2.4, mr * 2.4);
  }

  // ----- blocks -----
  const KINDS = ['stone', 'stone', 'moss', 'rot', 'ice', 'power', 'gold', 'stone'];
  const POW = ['#6fe3ff', '#f06bff', '#ff7a2a', '#9cff6b', '#c48bff'];
  const CELL = new Map();
  function cell(kind, s, dpr, v = 0) {
    if (kind !== 'power') v = 0;
    const key = `${kind}|${s}|${dpr}|${v}`; let c = CELL.get(key); if (c) return c;
    let g; [c, g] = mkCanvas(s, s, dpr);
    const lw = Math.max(1.6, s * .075), x0 = lw / 2, w = s - lw, rad = s * .2;
    const box = () => { g.beginPath(); rrect(g, x0, x0, w, w, rad); };
    const P = { stone: ['#7d76a0', '#4c4766', '#b0a9d6'], moss: ['#726c96', '#46405f', '#a39cc8'], rot: ['#a8504a', '#6c2825', '#de8476'], ice: ['#b8ecff', '#2f9fd6', '#ffffff'],
      gold: ['#ffcf4a', '#b8861a', '#fff3b8'], glass: ['rgba(190,242,255,.5)', 'rgba(70,190,230,.55)', 'rgba(255,255,255,.95)'], power: [POW[v % POW.length], '#00000055', '#ffffffcc'] }[kind];
    box();
    if (kind === 'ice') { const gr = g.createLinearGradient(0, 0, s * .4, s); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.45, '#b8ecff'); gr.addColorStop(1, '#5cc8f5'); g.fillStyle = gr; } else g.fillStyle = P[0];
    g.fill(); g.save(); box(); g.clip();
    g.fillStyle = P[1]; g.fillRect(0, s * .76, s, s);
    g.fillStyle = P[2]; g.globalAlpha = kind === 'glass' ? 1 : .85; g.fillRect(s * .18, s * .13, s * .64, Math.max(1.5, s * .07)); g.globalAlpha = 1;
    const dot = (x, y, r, col) => circ(g, x * s, y * s, r * s, col);
    if (kind === 'stone') { dot(.3, .5, .07, P[1]); dot(.68, .38, .05, P[1]); g.strokeStyle = P[1]; g.lineWidth = s * .05; g.lineCap = 'round'; g.beginPath(); g.moveTo(s * .6, s * .52); g.lineTo(s * .52, s * .62); g.lineTo(s * .6, s * .68); g.stroke(); }
    if (kind === 'moss') { g.fillStyle = '#3f9a4a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(s, 0); g.lineTo(s, s * .4);
      g.quadraticCurveTo(s * .86, s * .5, s * .78, s * .4); g.lineTo(s * .74, s * .62); g.quadraticCurveTo(s * .68, s * .7, s * .63, s * .6); g.lineTo(s * .6, s * .42);
      g.quadraticCurveTo(s * .4, s * .54, s * .3, s * .4); g.lineTo(s * .26, s * .55); g.quadraticCurveTo(s * .2, s * .62, s * .16, s * .52); g.lineTo(s * .14, s * .38); g.lineTo(0, s * .44); g.closePath(); g.fill();
      dot(.3, .2, .08, '#8fd97a'); dot(.66, .24, .06, '#8fd97a'); dot(.48, .3, .04, '#2a6e34'); }
    if (kind === 'rot') { dot(.28, .36, .09, '#5e211e'); dot(.66, .56, .11, '#5e211e'); dot(.4, .66, .05, '#5e211e'); dot(.72, .28, .04, '#f3b0a0'); }
    if (kind === 'ice') { g.strokeStyle = '#ffffffcc'; g.lineWidth = s * .06; g.beginPath(); g.moveTo(s * .22, s * .7); g.lineTo(s * .5, s * .26); g.stroke();
      g.strokeStyle = '#0a6fa8aa'; g.lineWidth = s * .035; for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; g.beginPath(); g.moveTo(s * (.72 + Math.cos(a) * .1), s * (.34 + Math.sin(a) * .1)); g.lineTo(s * (.72 - Math.cos(a) * .1), s * (.34 - Math.sin(a) * .1)); g.stroke(); } }
    if (kind === 'gold') { dot(.3, .58, .06, P[1]); dot(.62, .66, .05, P[1]); g.fillStyle = '#ffffff'; g.beginPath(); const cx = s * .68, cy = s * .34, q = s * .13;
      g.moveTo(cx, cy - q); g.quadraticCurveTo(cx, cy, cx + q, cy); g.quadraticCurveTo(cx, cy, cx, cy + q); g.quadraticCurveTo(cx, cy, cx - q, cy); g.quadraticCurveTo(cx, cy, cx, cy - q); g.fill(); }
    if (kind === 'power') { const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s * .5); gr.addColorStop(0, '#ffffffcc'); gr.addColorStop(.5, '#ffffff22'); gr.addColorStop(1, '#ffffff00');
      g.fillStyle = gr; g.fillRect(0, 0, s, s); g.strokeStyle = '#ffffff'; g.lineWidth = s * .08; g.beginPath(); g.arc(s / 2, s / 2, s * .24, 0, TAU); g.stroke(); dot(.5, .5, .09, '#ffffff'); }
    if (kind === 'glass') { g.strokeStyle = '#ffffffdd'; g.lineWidth = s * .07; g.lineCap = 'round'; g.beginPath(); g.moveTo(s * .2, s * .62); g.lineTo(s * .5, s * .2); g.moveTo(s * .4, s * .74); g.lineTo(s * .62, s * .42); g.stroke(); }
    g.restore();
    box(); g.strokeStyle = kind === 'glass' ? '#4fc6ee' : kind === 'ice' ? '#2f8fc6' : OUT; g.lineWidth = lw; g.stroke();
    CELL.set(key, c); return c;
  }
  // Moss vines drawn over bricks that the moss spell has bound together.
  let VINE = null;
  function vine(s, dpr) {
    const key = s + '|' + dpr; if (VINE && VINE.key === key) return VINE.c;
    const [c, g] = mkCanvas(s, s, dpr); g.strokeStyle = '#2f8a3a'; g.lineWidth = Math.max(1.4, s * .08); g.lineCap = 'round';
    g.beginPath(); g.moveTo(-s * .05, s * .3); g.bezierCurveTo(s * .3, s * .1, s * .5, s * .7, s * 1.05, s * .45); g.stroke();
    for (const [x, y, a] of [[.22, .22, -.6], [.5, .45, .5], [.78, .5, -.4]]) { g.fillStyle = '#7fd85a'; g.beginPath(); g.ellipse(x * s, y * s, s * .12, s * .065, a, 0, TAU); g.fill(); }
    VINE = { key, c }; return c;
  }

  // ----- physics: little rigid bodies made of boxes (sequential impulses, after Box2D Lite) -----
  const G = 22, ITER = 10, STEP = 1 / 60;
  const BASE = { I: [[0, 0], [1, 0], [2, 0], [3, 0]], O: [[0, 0], [1, 0], [0, 1], [1, 1]], T: [[0, 0], [1, 0], [2, 0], [1, 1]], L: [[0, 0], [1, 0], [2, 0], [2, 1]],
    J: [[0, 0], [1, 0], [2, 0], [0, 1]], S: [[0, 0], [1, 0], [1, 1], [2, 1]], Z: [[1, 0], [2, 0], [0, 1], [1, 1]] };
  const norm = c => { const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
  const TURNS = Object.fromEntries(Object.entries(BASE).map(([k, c]) => { const out = []; let cur = c; for (let i = 0; i < 4; i++) { const n = norm(cur); if (!out.some(o => JSON.stringify(o) === JSON.stringify(n))) out.push(n); cur = cur.map(([x, y]) => [y, -x]); } return [k, out]; }));
  // Cells to as few boxes as possible: runs along each row, stacked where the runs match.
  function boxes(cells) {
    const ys = [...new Set(cells.map(c => c[1]))].sort((a, b) => a - b), runs = [];
    for (const y of ys) { const xs = cells.filter(c => c[1] === y).map(c => c[0]).sort((a, b) => a - b); let st = xs[0], pv = xs[0];
      for (let i = 1; i <= xs.length; i++) { if (i < xs.length && xs[i] === pv + 1) { pv = xs[i]; continue; }
        const prev = runs.find(q => q.x0 === st && q.x1 === pv && q.y1 === y - 1); if (prev) prev.y1 = y; else runs.push({ x0: st, x1: pv, y0: y, y1: y });
        if (i < xs.length) st = pv = xs[i]; } }
    return runs;
  }
  let BID = 1;
  function makeBody(cells, s, kind, v, left, bottom) {
    const n = cells.length; let mx = 0, my = 0; for (const [cx, cy] of cells) { mx += cx + .5; my += cy + .5; } mx = mx / n * s; my = my / n * s;
    const m = n * s * s; let I = 0;
    const cl = cells.map(([cx, cy]) => { const x = (cx + .5) * s - mx, y = (cy + .5) * s - my; I += s * s * (s * s / 6) + s * s * (x * x + y * y); return { x, y, s, a: 0, kind, v, ivy: false }; });
    const parts = boxes(cells).map(q => ({ cx: (q.x0 + q.x1 + 1) / 2 * s - mx, cy: (q.y0 + q.y1 + 1) / 2 * s - my, hw: (q.x1 - q.x0 + 1) * s / 2, hh: (q.y1 - q.y0 + 1) * s / 2, a: 0 }));
    return { id: BID++, x: left + mx, y: bottom + my, a: 0, vx: 0, vy: 0, w: 0, m, invM: 1 / m, invI: 1 / I, I, fr: kind === 'glass' ? .03 : .75, parts, cells: cl, kind, ghost: false, held: true, placed: 0 };
  }
  function staticBox(cx, cy, hw, hh) { return { id: BID++, x: cx, y: cy, a: 0, vx: 0, vy: 0, w: 0, m: 0, invM: 0, invI: 0, I: 0, fr: .8, parts: [{ cx: 0, cy: 0, hw, hh, a: 0 }], cells: [], ground: true }; }
  // World boxes of a body: centre, angle, half sizes, and a radius for a quick reject.
  function obbs(b) { const c = Math.cos(b.a), s = Math.sin(b.a);
    return b.parts.map((p, i) => ({ i, x: b.x + c * p.cx - s * p.cy, y: b.y + s * p.cx + c * p.cy, a: b.a + p.a, hw: p.hw, hh: p.hh, rad: Math.hypot(p.hw, p.hh) })); }
  // Box against box: the contact points (up to two) on the reference face, normal from A to B.
  function clipSeg(vIn, nx, ny, off, edge) {
    const out = [], d0 = nx * vIn[0].x + ny * vIn[0].y - off, d1 = nx * vIn[1].x + ny * vIn[1].y - off;
    if (d0 <= 0) out.push(vIn[0]); if (d1 <= 0) out.push(vIn[1]);
    if (d0 * d1 < 0) { const k = d0 / (d0 - d1), v = { x: vIn[0].x + k * (vIn[1].x - vIn[0].x), y: vIn[0].y + k * (vIn[1].y - vIn[0].y) };
      v.f = d0 > 0 ? { ...vIn[0].f, i1: edge, i2: 0 } : { ...vIn[1].f, o1: edge, o2: 0 }; out.push(v); }
    return out;
  }
  function incident(h, px, py, a, nx, ny) {
    const c = Math.cos(a), s = Math.sin(a), lx = -(c * nx + s * ny), ly = -(-s * nx + c * ny); let v;
    if (Math.abs(lx) > Math.abs(ly)) v = lx > 0 ? [[h.x, -h.y, 3, 4], [h.x, h.y, 4, 1]] : [[-h.x, h.y, 1, 2], [-h.x, -h.y, 2, 3]];
    else v = ly > 0 ? [[h.x, h.y, 4, 1], [-h.x, h.y, 1, 2]] : [[-h.x, -h.y, 2, 3], [h.x, -h.y, 3, 4]];
    return v.map(([x, y, i2, o2]) => ({ x: px + c * x - s * y, y: py + s * x + c * y, f: { i1: 0, o1: 0, i2, o2 } }));
  }
  function collide(A, B) {
    const hA = { x: A.hw, y: A.hh }, hB = { x: B.hw, y: B.hh }, cA = Math.cos(A.a), sA = Math.sin(A.a), cB = Math.cos(B.a), sB = Math.sin(B.a);
    const dpx = B.x - A.x, dpy = B.y - A.y, dAx = cA * dpx + sA * dpy, dAy = -sA * dpx + cA * dpy, dBx = cB * dpx + sB * dpy, dBy = -sB * dpx + cB * dpy;
    const C11 = cA * cB + sA * sB, C12 = -cA * sB + sA * cB, C21 = -sA * cB + cA * sB, C22 = sA * sB + cA * cB;
    const a11 = Math.abs(C11), a12 = Math.abs(C12), a21 = Math.abs(C21), a22 = Math.abs(C22);
    const fAx = Math.abs(dAx) - hA.x - (a11 * hB.x + a12 * hB.y), fAy = Math.abs(dAy) - hA.y - (a21 * hB.x + a22 * hB.y);
    if (fAx > 0 || fAy > 0) return null;
    const fBx = Math.abs(dBx) - (a11 * hA.x + a21 * hA.y) - hB.x, fBy = Math.abs(dBy) - (a12 * hA.x + a22 * hA.y) - hB.y;
    if (fBx > 0 || fBy > 0) return null;
    let axis = 0, sep = fAx, nx = dAx > 0 ? cA : -cA, ny = dAx > 0 ? sA : -sA; const rt = .95, at = .01;
    if (fAy > rt * sep + at * hA.y) { axis = 1; sep = fAy; nx = dAy > 0 ? -sA : sA; ny = dAy > 0 ? cA : -cA; }
    if (fBx > rt * sep + at * hB.x) { axis = 2; sep = fBx; nx = dBx > 0 ? cB : -cB; ny = dBx > 0 ? sB : -sB; }
    if (fBy > rt * sep + at * hB.y) { axis = 3; sep = fBy; nx = dBy > 0 ? -sB : sB; ny = dBy > 0 ? cB : -cB; }
    let fnx, fny, front, snx, sny, negSide, posSide, negE, posE, inc;
    if (axis === 0) { fnx = nx; fny = ny; front = A.x * fnx + A.y * fny + hA.x; snx = -sA; sny = cA; const sd = A.x * snx + A.y * sny; negSide = -sd + hA.y; posSide = sd + hA.y; negE = 3; posE = 1; inc = incident(hB, B.x, B.y, B.a, fnx, fny); }
    else if (axis === 1) { fnx = nx; fny = ny; front = A.x * fnx + A.y * fny + hA.y; snx = cA; sny = sA; const sd = A.x * snx + A.y * sny; negSide = -sd + hA.x; posSide = sd + hA.x; negE = 2; posE = 4; inc = incident(hB, B.x, B.y, B.a, fnx, fny); }
    else if (axis === 2) { fnx = -nx; fny = -ny; front = B.x * fnx + B.y * fny + hB.x; snx = -sB; sny = cB; const sd = B.x * snx + B.y * sny; negSide = -sd + hB.y; posSide = sd + hB.y; negE = 3; posE = 1; inc = incident(hA, A.x, A.y, A.a, fnx, fny); }
    else { fnx = -nx; fny = -ny; front = B.x * fnx + B.y * fny + hB.y; snx = cB; sny = sB; const sd = B.x * snx + B.y * sny; negSide = -sd + hB.x; posSide = sd + hB.x; negE = 2; posE = 4; inc = incident(hA, A.x, A.y, A.a, fnx, fny); }
    let cp = clipSeg(inc, -snx, -sny, negSide, negE); if (cp.length < 2) return null;
    cp = clipSeg(cp, snx, sny, posSide, posE); if (cp.length < 2) return null;
    const out = [];
    for (const v of cp) { const s = fnx * v.x + fny * v.y - front; if (s > 0) continue;
      let f = v.f || { i1: 0, o1: 0, i2: 0, o2: 0 }; if (axis >= 2) f = { i1: f.i2, i2: f.i1, o1: f.o2, o2: f.o1 };
      out.push({ x: v.x - s * fnx, y: v.y - s * fny, nx, ny, sep: s, key: ((f.i1 * 5 + f.o1) * 5 + f.i2) * 5 + f.o2 }); }
    return out;
  }
  // One physics step for a tower's world: find contacts, keep last step's impulses for matching ones, solve, move.
  function stepWorld(Wd, dt) {
    const bs = Wd.bodies, inv = 1 / dt, arbs = new Map();
    const ob = bs.map(b => b.ghost ? null : obbs(b));
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) {
      const A = bs[i], B = bs[j]; if (!ob[i] || !ob[j] || (!A.invM && !B.invM)) continue;
      const cs = [];
      for (const pa of ob[i]) for (const pb of ob[j]) { if (Math.abs(pa.x - pb.x) > pa.rad + pb.rad || Math.abs(pa.y - pb.y) > pa.rad + pb.rad) continue;
        const c = collide(pa, pb); if (c) for (const k of c) { k.key += (pa.i * 32 + pb.i) * 1000; cs.push(k); } }
      if (!cs.length) continue;
      const id = A.id + ':' + B.id, old = Wd.arbs.get(id), fr = Math.sqrt(A.fr * B.fr);
      for (const c of cs) { const o = old && old.cs.find(q => q.key === c.key); c.Pn = o ? o.Pn : 0; c.Pt = o ? o.Pt : 0; }
      arbs.set(id, { A, B, cs, fr });
    }
    Wd.arbs = arbs;
    for (const b of bs) { b.touch = false; if (!b.invM || b.ghost) continue; b.vy -= (b.held ? 0 : G) * dt; if (b.push) b.vx += b.push * dt; }
    for (const ar of arbs.values()) { ar.A.touch = ar.B.touch = true; const { A, B } = ar;
      for (const c of ar.cs) { const r1x = c.x - A.x, r1y = c.y - A.y, r2x = c.x - B.x, r2y = c.y - B.y, tx = c.ny, ty = -c.nx;
        const rn1 = r1x * c.nx + r1y * c.ny, rn2 = r2x * c.nx + r2y * c.ny, rt1 = r1x * tx + r1y * ty, rt2 = r2x * tx + r2y * ty, r11 = r1x * r1x + r1y * r1y, r22 = r2x * r2x + r2y * r2y;
        c.mn = 1 / (A.invM + B.invM + A.invI * (r11 - rn1 * rn1) + B.invI * (r22 - rn2 * rn2));
        c.mt = 1 / (A.invM + B.invM + A.invI * (r11 - rt1 * rt1) + B.invI * (r22 - rt2 * rt2));
        c.bias = -.2 * inv * Math.min(0, c.sep + .01);
        const Px = c.Pn * c.nx + c.Pt * tx, Py = c.Pn * c.ny + c.Pt * ty;
        A.vx -= A.invM * Px; A.vy -= A.invM * Py; A.w -= A.invI * (r1x * Py - r1y * Px); B.vx += B.invM * Px; B.vy += B.invM * Py; B.w += B.invI * (r2x * Py - r2y * Px); } }
    for (let it = 0; it < ITER; it++) for (const ar of arbs.values()) { const { A, B } = ar;
      for (const c of ar.cs) { const r1x = c.x - A.x, r1y = c.y - A.y, r2x = c.x - B.x, r2y = c.y - B.y;
        let dvx = B.vx - B.w * r2y - A.vx + A.w * r1y, dvy = B.vy + B.w * r2x - A.vy - A.w * r1x;
        let dPn = c.mn * (-(dvx * c.nx + dvy * c.ny) + c.bias); const P0 = c.Pn; c.Pn = Math.max(P0 + dPn, 0); dPn = c.Pn - P0;
        let Px = dPn * c.nx, Py = dPn * c.ny;
        A.vx -= A.invM * Px; A.vy -= A.invM * Py; A.w -= A.invI * (r1x * Py - r1y * Px); B.vx += B.invM * Px; B.vy += B.invM * Py; B.w += B.invI * (r2x * Py - r2y * Px);
        dvx = B.vx - B.w * r2y - A.vx + A.w * r1y; dvy = B.vy + B.w * r2x - A.vy - A.w * r1x;
        const tx = c.ny, ty = -c.nx, mx = ar.fr * c.Pn; let dPt = c.mt * -(dvx * tx + dvy * ty); const T0 = c.Pt; c.Pt = clamp(T0 + dPt, -mx, mx); dPt = c.Pt - T0;
        Px = dPt * tx; Py = dPt * ty;
        A.vx -= A.invM * Px; A.vy -= A.invM * Py; A.w -= A.invI * (r1x * Py - r1y * Px); B.vx += B.invM * Px; B.vy += B.invM * Py; B.w += B.invI * (r2x * Py - r2y * Px); } }
    for (const b of bs) { if (!b.invM || b.ghost) continue; b.vx *= .999; b.w *= .995; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; }
  }

  // ----- the towers -----
  const LIGHT = ['moss', 'stone', 'rot'], DARK = ['giant', 'glass', 'bubble', 'hyper', 'spin'];
  const SLICES = ['giant', 'moss', 'glass', 'bubble', 'stone', 'hyper', 'giant', 'spin', 'glass', 'rot', 'moss', 'bubble'];
  const PCOL = { giant: '#ffd34d', glass: '#bff4ff', bubble: '#9fe8ff', hyper: '#ffe45a', spin: '#ff9fe0', moss: '#7fd85a', stone: '#c9c3ea', rot: '#e07a6a' };
  const PNAME = { giant: 'GIANT!', glass: 'GLASS!', bubble: 'BUBBLE!', hyper: 'HYPER!', spin: 'SPIN!', moss: 'MOSS!', stone: 'STONE!', rot: 'ROT!' };
  const WIZ = [{ hat: '#7650e6', hatDk: '#5233b8', robe: '#6a45d6', robeDk: '#4a2ea6', trim: '#ffd23f' }, { hat: '#e0523e', hatDk: '#ac3328', robe: '#d24a3a', robeDk: '#9c2f26', trim: '#ffe48a' }];
  function makeTower(i, x) {
    const Wd = { bodies: [staticBox(0, -1, 2.5, 1)], arbs: new Map(), acc: 0 };
    return { i, x, Wd, held: null, next: '', limit: 7 + R(), state: 'build', dropAt: rr(.6, 1.6), castAt: rr(4, 9) + i * 4, hyperUntil: 0, collapse: null, h: 0, last: null,
      wiz: { x, y: 0, tx: x, ph: R() * 6, col: WIZ[i % 2], sadUntil: 0, castUntil: 0, wheel: null, blink: rr(1, 4) } };
  }
  const resting = T => T.Wd.bodies.filter(b => !b.ground && !b.held && !b.ghost && !b.dying);
  // The tower's height: the top of its highest resting brick over the island.
  function height(T) { let h = 0; for (const b of resting(T)) { if (Math.abs(b.x) > 4) continue; for (const o of obbs(b)) { const c = Math.abs(Math.cos(o.a)), s = Math.abs(Math.sin(o.a)); h = Math.max(h, o.y + o.hw * s + o.hh * c); } } return h; }
  // The top of the tower along the island, in half-cell columns, for choosing where the next brick goes.
  function profile(T) {
    const xs = []; for (let x = -3.5; x <= 3.5001; x += .5) xs.push(x);
    const top = xs.map(x => Math.abs(x) <= 2.5 ? 0 : -9);
    for (const b of resting(T)) for (const o of obbs(b)) { const c = Math.abs(Math.cos(o.a)), s = Math.abs(Math.sin(o.a)), ex = o.hw * c + o.hh * s, ey = o.hw * s + o.hh * c;
      xs.forEach((x, k) => { if (x > o.x - ex + .05 && x < o.x + ex - .05) top[k] = Math.max(top[k], o.y + ey); }); }
    return { xs, top };
  }
  // Pick a brick and where it goes: low, centred, resting on something under its middle, with a little wizardly whim.
  function choose(T, giant) {
    const pr = profile(T), s = giant ? 2 : 1, keys = giant ? ['O', 'T', 'S', 'Z', 'L', 'J'] : Object.keys(BASE), shape = pick(keys);
    let best = null;
    for (const cells of TURNS[shape]) {
      const w = (Math.max(...cells.map(c => c[0])) + 1) * s;
      for (let left = -3.5; left + w <= 3.5001; left += .5) {
        let y0 = -9; const under = [];
        for (const [cx, cy] of cells) for (let k = 0; k < s * 2; k++) { const x = left + cx * s + k * .5 + .25, col = Math.round((x + 3.5) / .5 - .5), t = pr.top[clamp(col, 0, pr.top.length - 1)]; y0 = Math.max(y0, t - cy * s); under.push([x, t, cy]); }
        if (y0 < -.5) continue;
        const sup = under.filter(([, t, cy]) => Math.abs(t - (y0 + cy * s)) < .3).map(q => q[0]); if (!sup.length) continue;
        const com = left + cells.reduce((a, c) => a + c[0] + .5, 0) / cells.length * s;
        if (com < Math.min(...sup) - .15 || com > Math.max(...sup) + .15) continue;
        const gaps = under.filter(([, t, cy]) => y0 + cy * s - t > .3).length * .5;
        const out = under.filter(([x]) => Math.abs(x) > 2.5).length * .25;
        const topY = y0 + (Math.max(...cells.map(c => c[1])) + 1) * s;
        const sc = topY + gaps * .8 + out * 1.2 + Math.abs(com) * .25 + R() * 1.6;
        if (!best || sc < best.sc) best = { sc, cells, left, y0, s };
      }
    }
    return best;
  }
  function plan(w, T, t) {
    const p = choose(T, T.next === 'giant'); if (!p) { T.dropAt = t + 1; return; }
    const hyper = T.hyperUntil > t; p.left += hyper ? rr(-.6, .6) : rr(-.18, .18);
    p.cx = p.left + (Math.max(...p.cells.map(c => c[0])) + 1) * p.s / 2; T.plan = p; T.wiz.tx = T.x + p.cx * w.L.u;
  }
  function drop(w, T, t) {
    const p = T.plan, spin = T.next === 'spin', glass = T.next === 'glass'; T.plan = null; T.next = '';
    const b = makeBody(p.cells, p.s, glass ? 'glass' : pick(KINDS), Math.floor(R() * 5), p.left, 0);
    const ph = (Math.max(...p.cells.map(c => c[1])) + 1) * p.s, top = (w.L.baseY - T.wiz.y) / w.L.u - .7;
    b.y += Math.max(height(T) + 1.5, top - ph); b.fall = T.hyperUntil > t ? 11 : 4.2; b.held = true;
    if (spin) { b.w = rr(2.4, 3.4) * (R() < .5 ? -1 : 1); b.spin = true; }
    T.Wd.bodies.push(b); T.held = b; T.wiz.castUntil = t + .6;
  }
  function towerStep(w, T, t, dt) {
    const Wd = T.Wd, L = w.L, u = L.u;
    // The held brick sinks steadily until it touches something, then it's on its own.
    const hb = T.held;
    if (hb) { hb.vx = 0; hb.vy = -hb.fall; if (!hb.spin) hb.w = 0;
      if (hb.touch || hb.y < -1) { hb.held = false; hb.placed = t; T.held = null; T.last = hb; T.dropAt = t + (T.hyperUntil > t ? rr(.5, .9) : rr(1.3, 2.2)); } }
    // Topple: once the tower passes its limit it sways, then goes over.
    const c = T.collapse;
    for (const b of Wd.bodies) b.push = 0;
    if (c) { const e = t - c.t0;
      if (e < 1.4) for (const b of resting(T)) b.push = c.dir * G * (e < .5 ? .25 : .55) * clamp(b.y / Math.max(3, T.h), 0, 1.2);
      if (e > 3.2) { for (const b of resting(T)) b.dying = t; T.collapse = null; T.state = 'reset'; T.resetAt = t + .8; } }
    Wd.acc += dt; let n = 0;
    while (Wd.acc >= STEP && n < 4) { stepWorld(Wd, STEP); Wd.acc -= STEP; n++; }
    if (n === 4) Wd.acc = 0;
    // Bricks that leave the island fall into the sea (or the sand, or the mist) and are gone.
    for (const b of Wd.bodies) {
      if (b.ground || b.held) continue;
      if (b.y < -2.9 || Math.abs(b.x) > 14) { b.gone = true; splash(w, T, b, t); }
      if (b.dying && t - b.dying > .7) { b.gone = true; crumble(w, T, b); }
      if (b.bubble) { const e = t - b.bubble; b.x += Math.sin(t * 2.4) * .01; b.y += .9 * dt; b.a += Math.sin(t * 1.7) * .004;
        if (e > 2.8) { b.bubble = 0; b.ghost = false; b.vx = b.vy = b.w = 0; pop(w, T, b); } }
    }
    if (Wd.bodies.some(b => b.gone)) { Wd.bodies = Wd.bodies.filter(b => !b.gone); if (T.last && T.last.gone) T.last = null; }
    T.h = height(T);
    if (T.state === 'build') {
      if (!T.held && !T.plan && !T.collapse && t >= T.dropAt - .8) plan(w, T, t);
      if (!T.held && T.plan && !T.collapse && t >= T.dropAt && Math.abs(T.wiz.x - T.wiz.tx) < w.L.u * .4) drop(w, T, t);
      if (!T.collapse && T.h >= T.limit && !T.held) { T.collapse = { t0: t, dir: R() < .5 ? -1 : 1 }; T.wiz.sadUntil = t + 3.6; }
    } else if (T.state === 'reset' && t >= T.resetAt) { T.state = 'build'; T.limit = 7 + R(); T.dropAt = t + .5; }
  }
  function splash(w, T, b, t) {
    const L = w.L, u = L.u, sx = T.x + b.x * u;
    w.rips.push({ x: sx, t0: t });
    for (let k = 0; k < 8; k++) w.drops.push({ x: sx + rr(-.5, .5) * u, y: L.gy, vx: rr(-1, 1) * u * 3, vy: -rr(2, 6) * u, life: 0 });
    for (const c of b.cells) { const cs = Math.cos(b.a), sn = Math.sin(b.a), x = b.x + cs * c.x - sn * c.y, y = b.y + sn * c.x + cs * c.y;
      w.sink.push({ x: T.x + x * u, y: L.baseY - y * u, a: -(b.a + c.a), kind: c.kind, v: c.v, s: c.s, t0: t }); }
  }
  function crumble(w, T, b) { const L = w.L, u = L.u;
    for (const c of b.cells) { const cs = Math.cos(b.a), sn = Math.sin(b.a), x = b.x + cs * c.x - sn * c.y, y = b.y + sn * c.x + cs * c.y;
      for (let k = 0; k < 4; k++) w.bits.push({ x: T.x + (x + rr(-.4, .4)) * u, y: L.baseY - (y + rr(-.4, .4)) * u, vx: rr(-1, 1) * u, vy: -rr(0, 2) * u, life: 0, col: c.kind === 'rot' ? '#a8504a' : '#ffffff' }); } }
  function pop(w, T, b) { const u = w.L.u; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; w.bits.push({ x: T.x + b.x * u + Math.cos(a) * u, y: w.L.baseY - b.y * u + Math.sin(a) * u, vx: Math.cos(a) * u * 3, vy: Math.sin(a) * u * 3, life: 0, col: '#dff8ff' }); } }
  // A spell lands on a tower.
  function cast(w, from, to, power, t) {
    const last = to.last && !to.last.gone && !to.last.held ? to.last : null;
    if (power === 'giant' || power === 'glass' || power === 'spin') to.next = power;
    if (power === 'hyper') to.hyperUntil = t + 8;
    if (power === 'bubble' && last) { last.bubble = t; last.ghost = true; last.vx = last.vy = last.w = 0; }
    if (power === 'stone' && last) { for (const c of last.cells) c.kind = 'stone'; last.invM = last.invI = 0; last.vx = last.vy = last.w = 0; last.petrified = true; }
    if (power === 'rot' && last) { for (const c of last.cells) c.kind = 'rot'; last.dying = t; }
    if (power === 'moss') bind(to);
  }
  // Moss: every resting brick on the tower is bound into one body, so it can only lean or fall as one.
  function bind(T) {
    const bs = resting(T).filter(b => b.invM && !b.bubble); if (bs.length < 2) { for (const b of bs) for (const c of b.cells) c.ivy = true; return; }
    let m = 0, mx = 0, my = 0, px = 0, py = 0; for (const b of bs) { m += b.m; mx += b.x * b.m; my += b.y * b.m; px += b.vx * b.m; py += b.vy * b.m; } mx /= m; my /= m;
    const parts = [], cells = []; let I = 0;
    for (const b of bs) { const c = Math.cos(b.a), s = Math.sin(b.a); I += b.I + b.m * ((b.x - mx) ** 2 + (b.y - my) ** 2);
      for (const p of b.parts) parts.push({ cx: b.x + c * p.cx - s * p.cy - mx, cy: b.y + s * p.cx + c * p.cy - my, hw: p.hw, hh: p.hh, a: b.a + p.a });
      for (const q of b.cells) cells.push({ ...q, x: b.x + c * q.x - s * q.y - mx, y: b.y + s * q.x + c * q.y - my, a: b.a + q.a, ivy: true }); }
    const nb = { id: BID++, x: mx, y: my, a: 0, vx: px / m, vy: py / m, w: 0, m, invM: 1 / m, I, invI: 1 / I, fr: .8, parts: parts.slice(0, 31), cells, kind: 'moss', ghost: false, held: false, placed: 0 };
    T.Wd.bodies = T.Wd.bodies.filter(b => !bs.includes(b)); T.Wd.bodies.push(nb); T.Wd.arbs = new Map(); T.last = nb;
  }

  // ----- a world per canvas -----
  function makeWorld(W, H, menu) {
    const L = layout(W, H), w = { W, H, L, menu, clock: 0, rips: [], drops: [], sink: [], bits: [], bolts: [], lineY: 0, shoot: [], nextShoot: 3 };
    w.towers = menu ? L.xs.map((x, i) => makeTower(i, x)) : [];
    for (const T of w.towers) { T.wiz.y = wizY(w, T); T.wiz.x = T.x; }
    const r = mulberry32(77); w.clouds = Array.from({ length: 7 }, (_, k) => ({ fx: r() * 1.2 - .1, fy: .04 + r() * .3, w: .13 + r() * .1, sp: 6 + r() * 10, seed: 300 + k }));
    w.rocks = [];
    return w;
  }
  const wizY = (w, T) => Math.max(w.H * .16, w.L.baseY - (Math.max(T.h || 0, 1.5) + (T.next === 'giant' ? 7 : 5.2)) * w.L.u);
  function step(w, dt) {
    if (!dt) return;
    w.clock += dt; const t = w.clock, u = w.L.u;
    for (const T of w.towers) {
      towerStep(w, T, t, dt);
      const wz = T.wiz;
      // The wheel: pop in, spin onto a spell, show its name, send it off.
      if (wz.wheel) { const e = t - wz.wheel.t0, wh = wz.wheel, to = w.towers[wh.to];
        if (e > 2.05 && !wh.sent) { wh.sent = true; if (to !== T) w.bolts.push({ from: T.i, to: to.i, t0: t, kind: wh.power }); }
        if (e > (to === T ? 2.1 : 2.65) && !wh.done) { wh.done = true; cast(w, T, to, wh.power, t); }
        if (e > 3.1) wz.wheel = null; }
      else if (T.state === 'build' && t >= T.castAt && w.towers.length > 1 && resting(T).length) {
        const light = R() < .4, power = pick(light ? LIGHT : DARK), to = light ? T.i : 1 - T.i;
        const idx = pick(SLICES.map((p, k) => p === power ? k : -1).filter(k => k >= 0)), a0 = R() * TAU;
        const a1 = a0 + TAU * 3 + ((-(idx * Math.PI / 6 + Math.PI / 12) - a0) % TAU + TAU) % TAU;
        wz.wheel = { t0: t, power, to, a0, a1 }; wz.castUntil = t + 2.4; T.castAt = t + rr(8, 14);
      }
      // The wizard floats over the tower, moving over to where the next brick goes.
      const ty = wizY(w, T), tx = T.held ? T.x + T.held.x * u : T.plan ? wz.tx : wz.tx + Math.sin(t * .5 + wz.ph) * u * .3;
      wz.y += (ty - wz.y) * Math.min(1, dt * 1.8); wz.x += (tx - wz.x) * Math.min(1, dt * 2.2);
    }
    // The line follows the taller tower.
    if (w.towers.length) { const top = Math.max(...w.towers.map(T => T.h)), ly = w.L.baseY - Math.max(top, .3) * u; w.lineY = w.lineY ? w.lineY + (ly - w.lineY) * Math.min(1, dt * 3) : ly; }
    for (const p of w.drops) { p.vy += u * 26 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life += dt; }
    w.drops = w.drops.filter(p => p.y < w.L.gy + 2 || p.life < .15);
    for (const p of w.bits) { p.vy += u * 20 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life += dt; }
    w.bits = w.bits.filter(p => p.life < .8);
    w.sink = w.sink.filter(d => t - d.t0 < 1.4); w.rips = w.rips.filter(r => t - r.t0 < 1.4); w.bolts = w.bolts.filter(b => t - b.t0 < .7);
    for (const c of w.clouds) c.fx = (c.fx + .2 + c.sp * dt / w.W) % 1.4 - .2;
    // Shooting stars on the moonlit map.
    if (t > w.nextShoot) { w.nextShoot = t + rr(2.5, 6); w.shoot.push({ x: rr(.2, 1) * w.W, y: rr(.02, .3) * w.H, t0: t, len: rr(.08, .16) * w.W }); }
    w.shoot = w.shoot.filter(s => t - s.t0 < 1);
  }

  // ----- drawing -----
  function cloudSeat(g, x, y, s, front) {
    // The wizard's little cloud: back puffs, then (after the wizard) the front puffs.
    const pts = front ? [[-.75, .1, .38], [-.25, .22, .42], [.3, .2, .4], [.8, .1, .34]] : [[-1, -.05, .36], [-.45, -.22, .48], [.15, -.26, .5], [.7, -.15, .42], [1.08, .0, .3]];
    for (const [dx, dy, r] of pts) circ(g, x + dx * s, y + dy * s + s * .05, r * s + 1.5, '#b9bce8');
    for (const [dx, dy, r] of pts) circ(g, x + dx * s, y + dy * s, r * s, '#e9eafc');
    for (const [dx, dy, r] of pts) circ(g, x + dx * s - r * s * .15, y + dy * s - r * s * .2, r * s * .72, '#ffffff');
  }
  function drawWizard(g, w, T, t) {
    const wz = T.wiz, s = w.L.u * 1.3, C = wz.col, sad = wz.sadUntil > t;
    const x = wz.x + (sad ? Math.sin(t * 30) * s * .03 : 0), y = wz.y + Math.sin(t * 1.5 + wz.ph) * s * .08, lw = Math.max(1.4, s * .075);
    const cast = wz.castUntil > t || !!T.held;
    cloudSeat(g, x, y, s, false);
    g.lineJoin = 'round'; g.lineCap = 'round'; g.lineWidth = lw; g.strokeStyle = OUT;
    // Robe: a bell from the shoulders to the cloud, shaded on the right.
    const robe = () => { g.beginPath(); g.moveTo(x - s * .78, y + s * .05); g.bezierCurveTo(x - s * .72, y - s * .6, x - s * .55, y - s * 1.15, x - s * .3, y - s * 1.38);
      g.quadraticCurveTo(x, y - s * 1.55, x + s * .3, y - s * 1.38); g.bezierCurveTo(x + s * .55, y - s * 1.15, x + s * .72, y - s * .6, x + s * .78, y + s * .05); g.quadraticCurveTo(x, y + s * .16, x - s * .78, y + s * .05); g.closePath(); };
    robe(); g.fillStyle = C.robe; g.fill();
    g.save(); robe(); g.clip(); g.fillStyle = C.robeDk; g.beginPath(); g.ellipse(x + s * .62, y - s * .45, s * .36, s * 1.1, -.12, 0, TAU); g.fill();
    g.fillStyle = C.trim; g.fillRect(x - s, y - s * .1, s * 2, s * .14);
    g.fillStyle = rgba('#ffffff', .18); g.beginPath(); g.ellipse(x - s * .5, y - s * .7, s * .1, s * .45, .2, 0, TAU); g.fill(); g.restore();
    robe(); g.stroke();
    // The sleeve and hand that hold the wand, raised while a brick is conjured.
    const sx0 = x + s * .32, sy0 = y - s * 1.12, up = cast ? 1 : 0, ha = cast ? -1.0 : -.15 + Math.sin(t * 2 + wz.ph) * .06;
    const hx_ = x + s * (.78 + up * .12), hy = y - s * (.62 + up * .72);
    g.fillStyle = C.robe; g.beginPath(); g.moveTo(sx0 - s * .14, sy0 - s * .05); g.quadraticCurveTo(hx_ - s * .1, hy - s * .3, hx_ + s * .05, hy - s * .2);
    g.lineTo(hx_ + s * .2, hy + s * .08); g.quadraticCurveTo(hx_ - s * .2, hy + s * .2, sx0 + s * .05, sy0 + s * .32); g.closePath(); g.fill(); g.stroke();
    const tx = hx_ + Math.cos(ha) * s * .95, ty = hy + Math.sin(ha) * s * .95;
    g.strokeStyle = '#6b3f1e'; g.lineWidth = s * .11; g.beginPath(); g.moveTo(hx_, hy); g.lineTo(tx, ty); g.stroke();
    g.strokeStyle = OUT; g.lineWidth = lw; circ(g, hx_, hy, s * .14, '#ffd2b0'); g.beginPath(); g.arc(hx_, hy, s * .14, 0, TAU); g.stroke();
    const gl = g.createRadialGradient(tx, ty, 0, tx, ty, s * (cast ? .75 : .42)); gl.addColorStop(0, 'rgba(255,246,168,.95)'); gl.addColorStop(1, 'rgba(255,246,168,0)');
    g.fillStyle = gl; g.fillRect(tx - s, ty - s, s * 2, s * 2); star(g, tx, ty, s * (cast ? .2 : .14), '#fffbd6', t * 2);
    // The beard: a big white scallop over the chest.
    const by = y - s * 1.3;
    const beard = () => { g.beginPath(); g.moveTo(x - s * .44, by - s * .12); g.quadraticCurveTo(x - s * .5, by + s * .35, x - s * .3, by + s * .55); g.quadraticCurveTo(x - s * .22, by + s * .74, x - s * .08, by + s * .66);
      g.quadraticCurveTo(x, by + s * .86, x + s * .1, by + s * .66); g.quadraticCurveTo(x + s * .24, by + s * .74, x + s * .3, by + s * .54); g.quadraticCurveTo(x + s * .5, by + s * .35, x + s * .44, by - s * .12); g.closePath(); };
    beard(); g.fillStyle = '#f7f6ff'; g.fill(); g.save(); beard(); g.clip(); g.fillStyle = '#d8d6f2'; g.beginPath(); g.ellipse(x + s * .32, by + s * .3, s * .2, s * .5, 0, 0, TAU); g.fill();
    g.strokeStyle = '#cfcdec'; g.lineWidth = lw * .7; for (const d of [-.16, .04, .2]) { g.beginPath(); g.moveTo(x + d * s, by + s * .2); g.quadraticCurveTo(x + (d + .05) * s, by + s * .4, x + d * s, by + s * .55); g.stroke(); } g.restore();
    g.strokeStyle = OUT; g.lineWidth = lw; beard(); g.stroke();
    // Face under the brim: cheeks, a round nose, eyes in the brim's shade.
    const fy = by - s * .2;
    circ(g, x - s * .25, fy + s * .02, s * .13, '#ffc1a6'); circ(g, x + s * .25, fy + s * .02, s * .13, '#ffc1a6');
    g.fillStyle = OUT;
    if (sad) { g.lineWidth = lw * .9; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * s * .2 - s * .07, fy - s * .1); g.lineTo(x + d * s * .2 + s * .07, fy - s * .05); g.stroke(); } }
    else if ((t + wz.ph) % 4.2 < .12) { g.lineWidth = lw * .9; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * s * .18 - s * .06, fy - s * .08); g.lineTo(x + d * s * .18 + s * .06, fy - s * .08); g.stroke(); } }
    else for (const d of [-1, 1]) { g.beginPath(); g.ellipse(x + d * s * .18, fy - s * .08, s * .05, s * .07, 0, 0, TAU); g.fill(); circ(g, x + d * s * .18 - s * .015, fy - s * .1, s * .018, '#ffffff'); g.fillStyle = OUT; }
    g.lineWidth = lw; circ(g, x, fy + s * .04, s * .13, '#ffad8a'); g.beginPath(); g.arc(x, fy + s * .04, s * .13, 0, TAU); g.stroke(); circ(g, x - s * .04, fy, s * .04, '#ffffffaa');
    // Eyebrows: two bushy white tufts tucked under the brim.
    for (const d of [-1, 1]) { g.fillStyle = '#f7f6ff'; g.beginPath(); g.ellipse(x + d * s * .2, fy - s * .2, s * .14, s * .06, d * -.25, 0, TAU); g.fill(); }
    // The hat: a wide brim and a tall cone that bends over at the tip, with a band and a star.
    const hb = fy - s * .24, tipx = x + s * .62, tipy = hb - s * 1.35;
    const cone = () => { g.beginPath(); g.moveTo(x - s * .5, hb); g.bezierCurveTo(x - s * .34, hb - s * .6, x - s * .12, hb - s * 1.2, x + s * .18, hb - s * 1.5);
      g.quadraticCurveTo(x + s * .4, hb - s * 1.62, tipx, tipy); g.quadraticCurveTo(x + s * .36, hb - s * 1.2, x + s * .3, hb - s * .8); g.quadraticCurveTo(x + s * .32, hb - s * .35, x + s * .52, hb); g.closePath(); };
    cone(); g.fillStyle = C.hat; g.fill(); g.save(); cone(); g.clip(); g.fillStyle = C.hatDk; g.beginPath(); g.ellipse(x + s * .42, hb - s * .55, s * .26, s * .9, -.2, 0, TAU); g.fill();
    g.fillStyle = C.trim; g.beginPath(); g.moveTo(x - s * .6, hb - s * .06); g.quadraticCurveTo(x, hb - s * .26, x + s * .6, hb - s * .08); g.lineTo(x + s * .6, hb - s * .3); g.quadraticCurveTo(x, hb - s * .48, x - s * .6, hb - s * .26); g.closePath(); g.fill();
    g.fillStyle = rgba('#ffffff', .22); g.beginPath(); g.ellipse(x - s * .2, hb - s * .8, s * .07, s * .34, .45, 0, TAU); g.fill(); g.restore();
    g.strokeStyle = OUT; g.lineWidth = lw; cone(); g.stroke();
    star(g, x - s * .02, hb - s * .62, s * .14, C.trim, 0);
    g.beginPath(); g.ellipse(x, hb, s * .78, s * .19, 0, 0, TAU); g.fillStyle = C.hat; g.fill(); g.save(); g.clip(); g.fillStyle = C.hatDk; g.fillRect(x - s, hb + s * .02, s * 2, s * .3); g.restore(); g.stroke();
    circ(g, tipx, tipy, s * .1, C.trim); g.beginPath(); g.arc(tipx, tipy, s * .1, 0, TAU); g.stroke();
    cloudSeat(g, x, y, s, true);
  }
  function star(g, x, y, r, col, rot) { g.fillStyle = col; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + rot + k * Math.PI / 5, q = k % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); }
  // The Chaos Carnage wheel, as on the mode's card: each slice a spell.
  function drawWheel(g, x, y, Rr, ang, glowOn, now) {
    const lw = Math.max(1.5, Rr * .07);
    g.fillStyle = '#ffc94a'; g.strokeStyle = OUT; g.lineWidth = lw * 1.3; g.beginPath(); g.arc(x, y, Rr, 0, TAU); g.fill(); g.stroke();
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + Math.PI / 12; circ(g, x + Math.cos(a) * Rr * .9, y + Math.sin(a) * Rr * .9, Rr * .06, (k + Math.floor(now / 180)) % 2 ? '#fff6c8' : '#ff8a3d'); }
    circ(g, x, y, Rr * .8, '#3a0d26');
    for (let k = 0; k < 12; k++) { const a0 = ang + k * Math.PI / 6 - Math.PI / 2, a1 = a0 + Math.PI / 6, P = SLICES[k];
      g.fillStyle = ['#ff4f9a', '#b8286c', '#ff8cc0'][k % 3]; g.beginPath(); g.moveTo(x, y); g.arc(x, y, Rr * .76, a0, a1); g.closePath(); g.fill();
      g.strokeStyle = '#ffd34d'; g.lineWidth = Math.max(1, Rr * .025); g.stroke();
      const am = (a0 + a1) / 2; circ(g, x + Math.cos(am) * Rr * .54, y + Math.sin(am) * Rr * .54, Rr * .1, PCOL[P]); }
    g.strokeStyle = OUT; g.lineWidth = lw; g.beginPath(); g.arc(x, y, Rr * .76, 0, TAU); g.stroke();
    circ(g, x, y, Rr * .2, '#ffc94a'); g.beginPath(); g.arc(x, y, Rr * .2, 0, TAU); g.stroke(); circ(g, x, y, Rr * .08, '#ff4f9a');
    g.fillStyle = '#ffd34d'; g.beginPath(); g.moveTo(x - Rr * .2, y - Rr * 1.08); g.lineTo(x + Rr * .2, y - Rr * 1.08); g.lineTo(x, y - Rr * .66); g.closePath(); g.fill(); g.stroke();
    if (glowOn) { const gr = g.createRadialGradient(x, y, Rr * .8, x, y, Rr * 1.6); gr.addColorStop(0, 'rgba(255,211,77,.45)'); gr.addColorStop(1, 'rgba(255,211,77,0)'); g.fillStyle = gr; g.fillRect(x - Rr * 1.6, y - Rr * 1.6, Rr * 3.2, Rr * 3.2); }
  }
  function drawBody(g, w, T, b, dpr, t) {
    const u = w.L.u, sx = T.x + b.x * u, sy = w.L.baseY - b.y * u;
    const fade = b.dying ? Math.max(0, 1 - (t - b.dying) / .7) : 1;
    if (fade < 1) g.globalAlpha = fade;
    g.save(); g.translate(sx, sy); g.rotate(-b.a);
    for (const c of b.cells) { const sz = c.s * u, img = cell(c.kind, Math.round(sz), dpr, c.v);
      if (c.a) { g.save(); g.translate(c.x * u, -c.y * u); g.rotate(-c.a); g.drawImage(img, -sz / 2, -sz / 2, sz, sz); if (c.ivy) g.drawImage(vine(Math.round(sz), dpr), -sz / 2, -sz / 2, sz, sz); g.restore(); }
      else { g.drawImage(img, c.x * u - sz / 2, -c.y * u - sz / 2, sz, sz); if (c.ivy) g.drawImage(vine(Math.round(sz), dpr), c.x * u - sz / 2, -c.y * u - sz / 2, sz, sz); } }
    g.restore(); g.globalAlpha = 1;
    if (b.bubble) { const rad = (Math.max(...b.cells.map(c => Math.hypot(c.x, c.y))) + .9) * u;
      const gr = g.createRadialGradient(sx - rad * .3, sy - rad * .35, rad * .1, sx, sy, rad); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(.7, 'rgba(160,230,255,.12)'); gr.addColorStop(1, 'rgba(160,230,255,.4)');
      g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, rad, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.arc(sx, sy, rad * .78, Math.PI * 1.1, Math.PI * 1.35); g.stroke(); }
  }
  function drawLine(g, w, z, t) {
    const W = w.W, u = w.L.u, ly = w.lineY, kind = PAL[z].line;
    if (kind === 'laser') { for (const [lw, a, col] of [[u * .55, .14, '#ffb3c4'], [u * .24, .4, '#ffd6e0'], [u * .09, 1, '#fff6f8']]) { g.fillStyle = rgba(col, a); g.fillRect(0, ly - lw / 2, W, lw); } }
    else if (kind === 'gold') { g.fillStyle = 'rgba(255,214,120,.25)'; g.fillRect(0, ly - u * .2, W, u * .4); g.strokeStyle = '#fff1c4'; g.lineWidth = Math.max(2, u * .1); g.setLineDash([u * .6, u * .3]); g.lineDashOffset = -t * u * 1.5; g.beginPath(); g.moveTo(0, ly); g.lineTo(W, ly); g.stroke(); g.setLineDash([]); }
    else if (kind === 'dash') { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = Math.max(2, u * .1); g.setLineDash([u * .5, u * .35]); g.lineDashOffset = -t * u; g.beginPath(); g.moveTo(0, ly); g.lineTo(W, ly); g.stroke(); g.setLineDash([]); }
    else for (let x = u * .3, k = 0; x < W; x += u * .55, k++) { g.fillStyle = `hsl(${(k * 24 + t * 60) % 360} 90% 72%)`; const q = u * .15; g.beginPath(); g.moveTo(x, ly - q); g.lineTo(x + q, ly); g.lineTo(x, ly + q); g.lineTo(x - q, ly); g.closePath(); g.fill(); }
  }
  // The sky's moving parts: the sun, stars, clouds, floating rocks, mist and water.
  function drawSun(g, w, z, t) {
    const W = w.W, H = w.H;
    if (z === 'eclipse') { const x = W * .5, y = H * .2, r = Math.min(W * .085, H * .125), br = 1 + Math.sin(t * 1.2) * .035;
      const haze = g.createRadialGradient(x, y, r, x, y, r * 2.7 * br); haze.addColorStop(0, 'rgba(255,170,192,.34)'); haze.addColorStop(1, 'rgba(255,150,175,0)'); g.fillStyle = haze; g.fillRect(x - r * 2.8, y - r * 2.8, r * 5.6, r * 5.6);
      const glow = g.createRadialGradient(x, y, r * .98, x, y, r * 1.42 * br); glow.addColorStop(0, 'rgba(255,248,250,.95)'); glow.addColorStop(.28, 'rgba(255,226,234,.55)'); glow.addColorStop(1, 'rgba(255,200,215,0)');
      circ(g, x, y, r * 1.45 * br, glow);
      // Now and then a ring of light swells out from the rim.
      const k = (t % 4.5) / 4.5; g.strokeStyle = `rgba(255,236,242,${.3 * (1 - k)})`; g.lineWidth = r * .05 * (1 - k) + 1; g.beginPath(); g.arc(x, y, r * (1.08 + k * 1.3), 0, TAU); g.stroke();
      circ(g, x, y, r * 1.035, '#fff6f8');
      const d = g.createRadialGradient(x - r * .22, y - r * .28, r * .05, x, y, r); d.addColorStop(0, '#b8305f'); d.addColorStop(.7, '#951f4e'); d.addColorStop(1, '#841a45'); circ(g, x, y, r, d);
      g.strokeStyle = 'rgba(105,12,48,.35)'; g.lineWidth = r * .06; g.beginPath(); g.arc(x, y, r * .95, 0, TAU); g.stroke(); }
    if (z === 'haze') { const x = W * .5, y = H * .2, r = Math.min(W * .075, H * .11), br = 1 + Math.sin(t * 1.1) * .05;
      const bloom = g.createRadialGradient(x, y, 0, x, y, r * 3.8 * br); bloom.addColorStop(0, 'rgba(255,255,248,.95)'); bloom.addColorStop(.2, 'rgba(255,252,232,.85)'); bloom.addColorStop(.36, 'rgba(255,246,214,.45)'); bloom.addColorStop(.62, 'rgba(255,236,200,.14)'); bloom.addColorStop(1, 'rgba(255,230,195,0)');
      g.fillStyle = bloom; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
      const k = (t % 5) / 5; g.strokeStyle = `rgba(255,252,235,${.35 * (1 - k)})`; g.lineWidth = r * .08 * (1 - k) + 1; g.beginPath(); g.arc(x, y, r * (1.2 + k * 1.6), 0, TAU); g.stroke();
      const core = g.createRadialGradient(x, y, 0, x, y, r * 1.08); core.addColorStop(0, '#ffffff'); core.addColorStop(.78, '#fffef6'); core.addColorStop(1, 'rgba(255,250,232,0)'); circ(g, x, y, r * 1.08, core); }
    if (z === 'moon') { const r = mulberry32(5); g.fillStyle = '#ffffff';
      for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H * .55, s = r() < .12 ? 2.4 : r() < .5 ? 1.6 : 1.1, tw = .45 + .55 * Math.abs(Math.sin(t * (.8 + r() * 1.6) + i));
        g.globalAlpha = tw; if (s > 2) { g.fillRect(x - s * 1.6, y - .5, s * 3.2, 1); g.fillRect(x - .5, y - s * 1.6, 1, s * 3.2); } g.fillRect(x - s / 2, y - s / 2, s, s); }
      g.globalAlpha = 1;
      for (const sh of w.shoot) { const k = (t - sh.t0), x = sh.x - k * sh.len * 1.6, y = sh.y + k * sh.len * .55, a = Math.max(0, 1 - k);
        const gr = g.createLinearGradient(x, y, x + sh.len * .5, y - sh.len * .17); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.strokeStyle = gr; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + sh.len * .5, y - sh.len * .17); g.stroke(); circ(g, x, y, 1.8, `rgba(255,255,255,${a})`); } }
  }
  const BG = new WeakMap();
  function render(cv, dt, now, menu) {
    const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    let st = BG.get(cv);
    if (!st || st.W !== W || st.H !== H) { st = { W, H, w: makeWorld(W, H, menu), z: '' }; BG.set(cv, st); }
    const w = st.w, z = zone(), P = PAL[z], L = w.L, u = L.u;
    if (document.documentElement.dataset.sp !== z) document.documentElement.dataset.sp = z;
    if (st.z !== z || st.dpr !== dpr) { Object.assign(st, paint(W, H, dpr, z, L, menu)); st.z = z; st.dpr = dpr;
      const rk = mulberry32(31); w.rocks = (z === 'eclipse' || z === 'haze') ? w0.filter((q, k) => [1, 3, 6, 9, 10, 12].includes(k)).map(([x, top], k) => ({ fx: x / W, fy: (top - H * (.035 + rk() * .03)) / H, fr: .006 + rk() * .01, ph: k * 1.3 })) : [];
      const cc = z === 'moon' ? P.cloud : z === 'sky' ? P.cloud : null;
      st.clouds = cc ? w.clouds.map(c => cloudSprite(Math.round(W * c.w * (z === 'moon' ? 1.25 : 1.15)), cc, dpr, c.seed)) : [];
      st.rocks = z === 'eclipse' || z === 'haze' ? w.rocks.map((q, k) => { const rad = Math.min(W, H * 1.6) * q.fr, [c, g2] = mkCanvas(rad * 2.6, rad * 2.6, dpr); boulder(g2, rad * 1.3, rad * 1.3, rad, P.rock, mulberry32(k + 9)); return { c, rad }; }) : []; }
    step(w, dt);
    const g = cv.getContext('2d'), t = w.clock;
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(st.sky, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSun(g, w, z, t);
    w.clouds.forEach((c, k) => { const sp = st.clouds[k]; if (sp) g.drawImage(sp.c, c.fx * W, c.fy * H, sp.w, sp.h); });
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(st.front, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Rocks hovering over the desert spires.
    st.rocks.forEach((q, k) => { const R0 = w.rocks[k], x = R0.fx * W, y = R0.fy * H + Math.sin(t * .8 + R0.ph) * H * .008;
      g.drawImage(q.c, x - q.rad * 1.3, y - q.rad * 1.3, q.rad * 2.6, q.rad * 2.6); });
    // Water glints, drifting mist or heat shimmer.
    if (z === 'sky') { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(1.5, u * .07); g.lineCap = 'round';
      for (let k = 0; k < 12; k++) { const yy = L.gy + (k % 3 + 1) * (H - L.gy) * .16, x = ((k * 211 + t * (10 + k % 3 * 5)) % (W + 80)) - 40, ww = u * (.5 + k % 3 * .25);
        g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + ww / 2, yy - u * .12, x + ww, yy); g.stroke(); } }
    if (z === 'moon') for (let k = 0; k < 6; k++) { const yy = L.gy - H * .03 + (k % 3) * H * .028, x = ((t * (5 + k * 2.5) + k * W * .37) % (W * 1.5)) - W * .25, rad = H * (.045 + (k % 2) * .015);
      fog(g, x - rad * .85, yy, rad * .8, '#f1ecff', .4); fog(g, x, yy - rad * .3, rad, '#f1ecff', .45); fog(g, x + rad * .9, yy, rad * .85, '#f1ecff', .4); }
    if (z === 'eclipse' || z === 'haze') { g.strokeStyle = rgba('#ffffff', .18); g.lineWidth = 2; for (let k = 0; k < 5; k++) { const yy = L.gy - H * .045 + k * H * .012, x0 = ((t * 30 + k * 260) % (W + 300)) - 150;
      g.beginPath(); for (let x = 0; x <= 140; x += 10) g.lineTo(x0 + x, yy + Math.sin((x + t * 60) / 18) * 1.5); g.stroke(); } }
    if (!w.menu) return;
    // The menu scene: the line, the islands' feet, the towers, the wizards and their spells.
    if (w.lineY) drawLine(g, w, z, t);
    if (z !== 'moon') for (const T of w.towers) { const fa = .8; g.lineWidth = Math.max(2, u * .1);
      g.strokeStyle = rgba(P.surf, fa); g.beginPath(); g.ellipse(T.x, L.gy + u * .3, u * (2.95 + Math.sin(t * 2 + T.i) * .06), u * .38, 0, 0, Math.PI); g.stroke();
      for (const k of [0, .5]) { const q = (t * .45 + k + T.i * .3) % 1; g.strokeStyle = rgba(P.surf, fa * .6 * (1 - q)); g.beginPath(); g.ellipse(T.x, L.gy + u * .3, u * (3.15 + q * 1.6), u * (.44 + q * .3), 0, 0, Math.PI); g.stroke(); } }
    if (z !== 'moon') for (const r of w.rips) { const k = (t - r.t0) / 1.4; g.strokeStyle = rgba(P.surf, .7 * (1 - k)); g.lineWidth = 2; g.beginPath(); g.ellipse(r.x, L.gy + 2, u * (.4 + k * 2.2), u * (.1 + k * .45), 0, 0, TAU); g.stroke(); }
    for (const d of w.sink) { const k = (t - d.t0) / 1.4, sz = u * d.s, img = cell(d.kind, Math.round(sz), dpr, d.v); g.save(); g.globalAlpha = Math.max(0, .6 * (1 - k)); g.translate(d.x, Math.max(d.y, L.gy) + k * u * 1.2); g.rotate(d.a + k); g.drawImage(img, -sz / 2, -sz / 2, sz, sz); g.restore(); }
    for (const T of w.towers) for (const b of T.Wd.bodies) if (!b.ground) drawBody(g, w, T, b, dpr, t);
    for (const p of w.drops) circ(g, p.x, p.y, Math.max(1.5, u * .09), rgba(P.surf, .9));
    for (const p of w.bits) { g.globalAlpha = Math.max(0, 1 - p.life / .8); g.fillStyle = p.col; g.fillRect(p.x - u * .08, p.y - u * .08, u * .16, u * .16); } g.globalAlpha = 1;
    for (const T of w.towers) drawWizard(g, w, T, t);
    for (const T of w.towers) { const wh = T.wiz.wheel; if (!wh) continue; const e = t - wh.t0, Rr = u * 1.3, x = T.wiz.x, y = T.wiz.y - u * 5.9;
      const sc = e < .25 ? e / .25 : e > 2.85 ? Math.max(0, 1 - (e - 2.85) / .25) : 1, sp = Math.min(1, Math.max(0, (e - .25) / 1.6)), a = wh.a0 + (wh.a1 - wh.a0) * (1 - (1 - sp) ** 3);
      g.save(); g.translate(x, y); g.scale(sc, sc); drawWheel(g, 0, 0, Rr, a, sp >= 1, now);
      if (sp >= 1) { const k = Math.min(1, (e - 1.85) / .2), fs = Math.round(u * .95); g.font = `${fs}px 'Lilita One','Bungee',sans-serif`; g.textAlign = 'center'; g.lineJoin = 'round';
        g.lineWidth = fs * .22; g.strokeStyle = OUT; g.fillStyle = PCOL[wh.power]; const yy = -Rr * 1.35 - k * u * .3; g.globalAlpha = k; g.strokeText(PNAME[wh.power], 0, yy); g.fillText(PNAME[wh.power], 0, yy); g.globalAlpha = 1; }
      g.restore(); }
    for (const b of w.bolts) { const A = w.towers[b.from].wiz, B = w.towers[b.to].wiz, k = Math.min(1, (t - b.t0) / .6), x0 = A.x, y0 = A.y - u * 5.9, x1 = B.x, y1 = B.y - u * 1.6, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - u * 4;
      for (let j = 0; j < 10; j++) { const q = k - j * .04; if (q < 0) continue; const x = (1 - q) ** 2 * x0 + 2 * (1 - q) * q * cx + q * q * x1, y = (1 - q) ** 2 * y0 + 2 * (1 - q) * q * cy + q * q * y1;
        circ(g, x, y, u * (.24 - j * .016), rgba(PCOL[b.kind], 1 - j * .09)); } }
  }
  // ----- the loop -----
  let raf = 0, lastF = 0, spd = 1;
  function loop(now) {
    raf = 0;
    if (document.documentElement.dataset.skin !== 'tower') return;
    raf = requestAnimationFrame(loop);
    const calm = fxCalm();
    if (now - lastF < (calm ? 1000 : 32)) return;
    const dt = calm || !lastF ? 0 : Math.min(.1, (now - lastF) / 1000) * spd; lastF = now;
    const tc = document.querySelector('#tScene .sp-cv'), gc = document.querySelector('#gScene .sp-cv');
    if (tc && tc.offsetParent && titleShown()) render(tc, dt, now, true);
    if (gc && gc.offsetParent) render(gc, dt, now, false);
  }
  return { kick() { document.documentElement.dataset.sp = zone(); if (!raf) { lastF = 0; raf = requestAnimationFrame(loop); } }, get zone() { return zone(); },
    // The preview buttons (and tests) pick an hour's map; '' goes back to the clock.
    preview(z) { force = PAL[z] ? z : ''; this.kick(); }, pick(z) { this.preview(z); }, get picked() { return force; }, set speed(v) { spd = v; } };
})();
/* ---------- Blocklands: a pixel world of big chunky blocks that a game digs down through ----------
   Six realms, painted at a low resolution and scaled up with hard edges, in the side-on style of a block game's
   promo art: the Surface (a moonlit pine wood with a campfire), the Lush hollow (moss, glowing berry vines, big
   leaves), the Mineshaft (timber props, rails, torches and one big amethyst), the Glow deep (old ruins lit by glowing
   roots), the Ember depths (a lava sea under a burning ceiling) and the Starfall isles (pale islands floating in a
   starry void). Each has its own creatures wandering about. Behind a game it starts on the Surface and digs one realm
   deeper with every second speed-up: the ground rumbles, then the camera slides down through the rock. Behind the
   menus it does the same on its own every 20 seconds, and from the Starfall isles a portal opens back to the Surface. */
const BLK = (() => {
  const REALMS = ['surface', 'lush', 'mine', 'deep', 'ember', 'void'], TAU = Math.PI * 2;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
  const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const rgba = (c, a) => { const [r, g, b] = hex(c); return `rgba(${r},${g},${b},${a})`; };
  const rc = (g, x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const dot = (g, x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
  const hsh = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) % 4; };
  const clampX = (S, x) => Math.max(0, Math.min(S.AW - 1, Math.round(x)));

  // ----- blocks: 16 by 16, a dark seam on the right and bottom and a faint light edge on the top and left -----
  const KIND = {
    dirt: { t: 'speck', c: ['#6b4a2e', '#8a6440', '#4e3420'], line: '#38241a' },
    grass: { t: 'grass', c: ['#6b4a2e', '#8a6440', '#4e3420'], top: ['#3e8f68', '#5db585', '#2b6a4c'], line: '#38241a' },
    stone: { t: 'cobble', c: ['#70737c', '#878a93', '#55585f'], line: '#3c3e45' },
    logTop: { t: 'ring', c: ['#b08a55', '#c9a46a', '#7e5f38'], line: '#4e3820' },
    logH: { t: 'logh', c: ['#5a3d24', '#7a5531', '#432c19'], line: '#2c1c10' },
    plank: { t: 'plank', c: ['#94703f', '#ae8652', '#755630'], line: '#4a341e' },
    moss: { t: 'speck', c: ['#4f8a34', '#69a843', '#3c6e28'], line: '#2a4d1c' },
    mossTop: { t: 'grass', c: ['#6d7280', '#7f8494', '#5a5e6a'], top: ['#4f8a34', '#6db046', '#3a6a26'], line: '#3a3d47' },
    clay: { t: 'speck', c: ['#8b93a6', '#a0a8ba', '#767d90'], line: '#575e70' },
    slate: { t: 'strata', c: ['#3e4a66', '#4d5b7b', '#323d56'], line: '#1c2232' },
    deep: { t: 'strata', c: ['#2f3442', '#3c4253', '#242834'], line: '#161922' },
    brick: { t: 'brick', c: ['#3f4556', '#4d5468', '#2e3341'], line: '#1a1d26' },
    vein: { t: 'speck', c: ['#0d1c28', '#1d4a58', '#07111a'], line: '#04090e' },
    brickC: { t: 'brickc', c: ['#3f4556', '#4d5468', '#2e3341'], line: '#1a1d26' },
    ember: { t: 'speck', c: ['#6a2420', '#84302a', '#4e1816'], line: '#320d0c' },
    magma: { t: 'magma', c: ['#4e1a10', '#ff9a2a', '#2e0e08'], line: '#220a05' },
    amber: { t: 'speck', c: ['#d9922e', '#ffe08a', '#a8661a'], line: '#6a3a0c' },
    basaltS: { t: 'speck', c: ['#3d3c44', '#4b4a53', '#302f36'], line: '#1f1e24' },
    pale: { t: 'speck', c: ['#d6cf96', '#e8e2ae', '#bdb57c'], line: '#8a8354' },
    obsid: { t: 'crystal', c: ['#1d1530', '#30244a', '#120c20'], line: '#08050e' },
  };
  const BC = new Map();
  function bc(kind, v = 0) {
    const key = kind + v; let c = BC.get(key); if (c) return c;
    const K = KIND[kind], [cv, g] = mk(16, 16), r = mulberry32(v * 977 + kind.length * 131 + kind.charCodeAt(0) * 7 + kind.charCodeAt(1)), [b, hi, lo] = K.c;
    const p = (x, y, w, h, col) => rc(g, x, y, w, h, col);
    const specks = (n, cols) => { for (let i = 0; i < n; i++) { const s = r() < .55 ? 1 : 2; p(r() * (16 - s) | 0, r() * (16 - s) | 0, s, s, cols[r() * cols.length | 0]); } };
    p(0, 0, 16, 16, b);
    switch (K.t) {
      case 'speck': specks(16, [hi, lo]); break;
      case 'strata': for (let y = 3; y < 15; y += 4) { p(0, y, 16, 1, lo); p(r() * 11 | 0, y, 2 + (r() * 4 | 0), 1, b); } specks(6, [hi]); break;
      case 'brick': case 'brickc':
        for (let y = 3; y < 16; y += 4) p(0, y, 16, 1, lo);
        for (let row = 0; row < 4; row++) p(row % 2 ? 7 : 15, row * 4, 1, 3, lo);
        specks(5, [hi]);
        if (K.t === 'brickc') { let x = 3 + (r() * 9 | 0), y = 0; while (y < 16) { p(x, y, 1, 1, '#14161e'); y++; x += r() < .5 ? 1 : -1; x = Math.max(1, Math.min(14, x)); } }
        break;
      case 'plank': for (let y = 3; y < 16; y += 4) p(0, y, 16, 1, lo); for (let row = 0; row < 4; row++) { const x = row % 2 ? 5 : 11; p(x, row * 4, 1, 3, lo); } specks(5, [hi]); break;
      case 'logh': for (let y = 1; y < 16; y += 3) p(0, y, 16, 1, lo); for (let i = 0; i < 8; i++) p(r() * 14 | 0, r() * 15 | 0, 2, 1, hi); break;
      case 'ring': p(1, 1, 14, 14, lo); p(2, 2, 12, 12, b); p(4, 4, 8, 8, lo); p(5, 5, 6, 6, hi); p(7, 7, 2, 2, lo); break;
      case 'cobble': { const st = [[0, 0, 7, 5], [7, 0, 9, 6], [0, 5, 5, 6], [5, 6, 6, 5], [11, 6, 5, 5], [0, 11, 8, 5], [8, 11, 8, 5]];
        for (const [x, y, w, h] of st) { p(x, y, w, h, r() < .5 ? b : hi); p(x, y + h - 1, w, 1, lo); p(x + w - 1, y, 1, h, lo); } specks(4, [lo]); break; }
      case 'crystal': for (let d = -16; d < 16; d += 5) for (let k = 0; k < 16; k++) { const y = k + d; if (y >= 0 && y < 16) p(k, y, 1, 1, hi); if (y + 1 >= 0 && y + 1 < 16) p(k, y + 1, 1, 1, lo); } break;
      case 'grass': { specks(12, [hi, lo]); const [tb, th, tl] = K.top;
        for (let x = 0; x < 16; x++) { const d = 3 + (r() < .45 ? 1 : 0) + (r() < .2 ? 1 : 0); p(x, 0, 1, d, tb); p(x, d - 1, 1, 1, tl); }
        for (let i = 0; i < 6; i++) p(r() * 15 | 0, r() * 2 | 0, 1, 1, th); break; }
      case 'magma': specks(8, [lo]); for (let i = 0; i < 4; i++) { let x = r() * 16 | 0, y = r() * 16 | 0; for (let k = 0; k < 7; k++) { p(x, y, 1, 1, hi); x = (x + (r() < .6 ? 1 : 0)) % 16; y = (y + (r() < .5 ? 1 : 15)) % 16; } } break;
    }
    p(0, 15, 16, 1, K.line); p(15, 0, 1, 16, K.line);
    if (K.t !== 'grass') { g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(0, 0, 15, 1); g.fillRect(0, 0, 1, 15); }
    BC.set(key, cv); return cv;
  }
  const blk = (g, kind, x, y) => g.drawImage(bc(kind, hsh(x, y)), x, y);
  function wall(g, x0, y0, x1, y1, kinds, r) { const tot = kinds.reduce((s, k) => s + k[1], 0);
    for (let y = y0; y < y1; y += 16) for (let x = x0; x < x1; x += 16) { let q = r() * tot, k = kinds[0][0]; for (const [kk, w] of kinds) { if ((q -= w) < 0) { k = kk; break; } } blk(g, k, x, y); } }
  function tint(g, x, y, w, h, col, a) { g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = rgba(col, a); g.fillRect(x, y, w, h); g.restore(); }
  function bands(g, W, H, stops, step) {
    const col = q => { for (let i = 1; i < stops.length; i++) if (q <= stops[i][0]) { const [a0, c0] = stops[i - 1], [a1, c1] = stops[i]; return mix(c0, c1, (q - a0) / Math.max(1e-6, a1 - a0)); } return stops[stops.length - 1][1]; };
    for (let y = 0; y < H; y += step) { rc(g, 0, y, W, step, col(y / H)); const n = col(Math.min(1, (y + step) / H)); g.fillStyle = n; for (let x = (y / step) % 2; x < W; x += 2) g.fillRect(x, y + step - 1, 1, 1); }
  }
  // A spruce built like the promo art's: a trunk under flat slabs of leaves, wide then narrow, shrinking to a spike.
  function spruce(g, x, base, h, col, hi, lo, r) {
    h = Math.round(h); x = Math.round(x); const W0 = Math.max(8, Math.round(h * .3)), tw = Math.max(2, Math.round(h * .03) * 2), trunkH = Math.round(h * .16);
    rc(g, x - tw / 2, base - trunkH - 6, tw, trunkH + 6, lo); rc(g, x - tw / 2, base - trunkH - 6, 1, trunkH + 6, mix(lo, hi, .4));
    let y = base - trunkH, k = 0; const n = Math.max(3, Math.round(h / 22));
    while (y > base - h + 6) { const q = k / n, w = Math.max(4, Math.round(W0 * (1 - q * .82))), sh = Math.max(4, Math.round(h * .085 * (1 - q * .35)));
      const x0 = x - (w >> 1);
      for (let yy = 0; yy < sh; yy++) { const inset = yy === 0 || yy === sh - 1 ? 1 : 0, l = x0 + inset + (r() < .25 ? 1 : 0), rr = x0 + w - inset - (r() < .25 ? 1 : 0); rc(g, l, y - sh + yy, rr - l, 1, col); }
      for (let i = 0; i < w * sh * .05; i++) dot(g, x0 + 1 + (r() * (w - 2) | 0), y - sh + 1 + (r() * (sh - 2) | 0), r() < .3 ? hi : lo);
      rc(g, x0 + 1, y - sh, Math.round(w * .45), 1, hi); rc(g, x0 + 2, y - 1, w - 4, 1, lo);
      y -= sh; const nw = Math.max(2, Math.round(w * .5)); rc(g, x - (nw >> 1), y - 2, nw, 2, col); y -= 2; k++; }
    rc(g, x - 1, y - 6, 2, 7, col); dot(g, x - 1, y - 6, hi);
  }
  function pine(g, x, base, h, col, r) {   // the small far pines: tiers of rows, widest at the bottom
    h = Math.round(h); x = Math.round(x); const trunkH = Math.round(h * .14), tw = h > 30 ? 2 : 1, tiers = h > 30 ? 4 : 3, th = (h - trunkH) / tiers;
    rc(g, x - (tw >> 1), base - trunkH - 4, tw, trunkH + 4, col);
    for (let k = 0; k < tiers; k++) { const yb = Math.round(base - trunkH - k * th * .9), yt = Math.round(yb - th * 1.2), wBot = Math.max(2, h * (.36 - k * .05)), wTop = Math.max(1, wBot * .42);
      for (let y = yt; y <= yb; y++) { const q = (y - yt) / Math.max(1, yb - yt), hw = Math.max(1, Math.round((wTop + (wBot - wTop) * q) / 2)), l = x - hw - (r() < .3 ? 1 : 0), rr = x + hw + (r() < .3 ? 1 : 0); rc(g, l, y, rr - l, 1, col); } }
    rc(g, x, base - h - 3, 1, 4, col);
  }
  function cloudSpr(w, base, hi, lo, r) {
    const h = 12, [c, g] = mk(w, h); const steps = [[0, 1, 7], [.12 + r() * .08, .82 - r() * .08, 4], [.3 + r() * .1, .62 - r() * .06, 1]];
    for (const [a, b, y] of steps) { const x0 = Math.round(w * a), x1 = Math.round(w * b); rc(g, x0, y, x1 - x0, h - y, base); rc(g, x0, y, x1 - x0, 1, hi); }
    rc(g, 0, h - 2, w, 2, lo); return c;
  }
  function stalac(g, x, y, w, len, cols, down) {   // a dripstone spike: rows narrowing to a point
    for (let i = 0; i < len; i++) { const q = i / len, hw = Math.max(0, Math.round(w / 2 * (1 - q) ** .9)), yy = down ? y + i : y - i;
      rc(g, x - hw, yy, hw * 2 + 1, 1, cols[0]); if (hw > 0) { dot(g, x - hw, yy, cols[1]); dot(g, x + hw, yy, cols[2]); } if (i % 4 === 2 && hw > 1) dot(g, x, yy, cols[2]); }
  }
  function blob(g, cx, cy, rx, ry, cols, r) {
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const e = (x / rx) ** 2 + (y / ry) ** 2; if (e > 1 + (r() - .5) * .25) continue;
      dot(g, cx + x, cy + y, y < -ry * .45 && r() < .5 ? cols[1] : r() < .22 ? cols[2] : cols[0]); }
  }
  // Record a solid floor (top y) or ceiling (bottom y) over a run of columns.
  const setCol = (arr, x0, x1, y) => { for (let x = Math.max(0, x0 | 0); x < Math.min(arr.length, x1); x++) arr[x] = y; };

  // ----- creatures: rows of pixels by palette letter, drawn facing right and flipped to walk left -----
  const UNDEAD_LEGS = [['..pp.pp...', '..pp..pp..', '.pp...pp..', '.ff....ff.'], ['...ppp....', '...pp.....', '...pp.....', '...fff....']];
  const legs = (top, k) => UNDEAD_LEGS.map(l => top.concat(l.map(r => r.replace(/p/g, k))));
  const ZTOP = ['..hhhh....', '.hhhhhh...', '.hssses...', '.hsssss...', '..sSSs....', '..cccsssss', '..ccCSSSSS', '..cccc....', '..cCcc....', '..ccCc....', '..pppp....', '..pPpp....'];
  const ATOP = ['..iiii....', '.iiiiii...', '.Isssse...', '.Isssss...', '..sSSs....', '..iiisssss', '..iIISSSSS', '..iiii....', '..IiiI....', '..iiii....', '..pppp....', '..pPpp....'];
  const MTOP = ['...yyyy....', '..yyyyyyl..', '..ysssse...', '..ssssss...', '...sSSs....', '...ccccsssw', '...cocoSSSw', '...oooo...w', '...oOoo..mmm', '...oooo....', '...oooo....', '...oOoo....'];
  const UNDEAD = { s: '#8aa070', S: '#667a52', e: '#c0302a', p: '#3a3644', P: '#2a2733', f: '#221e1a' };
  const SPR = {
    fox: { pal: { o: '#e2762a', O: '#b4561a', w: '#f2ece0', k: '#2a1810', e: '#120804' }, f: [
      ['............k.k.', '............o.o.', '...........ooooo', '..........oooeok', 'ww.......Oooww..', 'wwo...ooooooooo.', '.wOoooooooooOO..', '.....k.k...k.k..', '.....k.k...k.k..'],
      ['............k.k.', '............o.o.', '...........ooooo', '..........oooeok', 'ww.......Oooww..', 'wwo...ooooooooo.', '.wOoooooooooOO..', '......kk....kk..', '......kk....kk..']] },
    zombie: { pal: { ...UNDEAD, h: '#2e2a22', c: '#6e5236', C: '#4e3a26' }, f: legs(ZTOP, 'p') },
    armored: { pal: { ...UNDEAD, i: '#c4c8d0', I: '#8a8e98' }, f: legs(ATOP, 'p') },
    miner: { pal: { ...UNDEAD, y: '#d8a83a', l: '#fff2a0', c: '#7a2a24', o: '#6a4a2e', O: '#4a321e', w: '#7a5531', m: '#9a9ca6' }, f: legs(MTOP, 'o') },
    skeleton: { pal: { b: '#dcdcd0', B: '#a4a498', k: '#18181a', w: '#7a5531', t: '#d8d8d8' }, f: [
      ['..bbbb....', '.bbbbbb...', '.bbbkbk...', '.bbbbbb...', '..bBbB..w.', '...bb....w', '..bkbbbbtw', '..bbkb..tw', '..bkbk...w', '...bb...w.', '..bbbb....', '..b..b....', '..b..b....', '..b...b...', '.b....b...', '.bb...bb..'],
      ['..bbbb....', '.bbbbbb...', '.bbbkbk...', '.bbbbbb...', '..bBbB..w.', '...bb....w', '..bkbbbbtw', '..bbkb..tw', '..bkbk...w', '...bb...w.', '..bbbb....', '..b..b....', '...bb.....', '...bb.....', '...bb.....', '...bbb....']] },
    axolotl: { pal: { a: '#f4a6c0', A: '#d07a9a', g: '#e0507a', k: '#1a0a10' }, f: [
      ['.........g.g', '........gaaag', 'aa...aaaaaka', '.aaaaaaaaaaa', '..AAaaaaAAa.', '...a.a..a.a.'], ['.........g.g', '........gaaag', 'aa...aaaaaka', '.aaaaaaaaaaa', '..AAaaaaAAa.', '..a.a....a.a']] },
    slime: { pal: { g: '#6cc04a', G: '#4a9a34', l: '#b8f098', k: '#1a3a12' }, f: [
      ['...ggggg...', '..glllggg..', '.glggggggg.', '.gggkgggkg.', '.ggggggggg.', '.gGgggggGg.', '..GGGGGGG..'],
      ['...........', '...........', '..ggggggg..', '.glllggggg.', 'gggkggggkgg', 'ggggggggggg', 'GGGGGGGGGGG']] },
    tortoise: { pal: { m: '#4f8a34', M: '#3a6a26', l: '#ef86c6', t: '#6e5a3a', s: '#8a8a62', k: '#1a1a10' }, f: [
      ['....mmlmm.......', '..mmmmmmMmm.....', '.mMmmmmmmmMm....', 'mmmmMmmmmmmmm.ss', 'ttttttttttttttssk', '.ss.ss....ss.ss..'],
      ['....mmlmm.......', '..mmmmmmMmm.....', '.mMmmmmmmmMm....', 'mmmmMmmmmmmmm.ss', 'ttttttttttttttssk', '..ss.ss..ss.ss...']] },
    spider: { pal: { k: '#3a3036', D: '#5a4a52', r: '#ff3a2a' }, f: [
      ['....kkkk......', '..kkDDDkkkkkr.', '.kkkkkkkkkkkrr', '..kkkkkkkkkkk.', '.k.k.k..k.k.k.', 'k..k..k..k..k.', 'k.k...k.k...k.'],
      ['....kkkk......', '..kkDDDkkkkkr.', '.kkkkkkkkkkkrr', '..kkkkkkkkkkk.', '..k.k.k..k.k.k', '.k..k..k..k..k', '.k.k...k.k...k']] },
    cart: { pal: { m: '#8a8d96', M: '#55585f', d: '#2c2e33', w: '#17181c', o: '#9862e2', O: '#d2a8ff', k: '#3a3e4a' }, f: [
      ['..oO.o..Oo.oO...', '.oOOoOo.OoOooO..', 'mmmmmmmmmmmmmmmm', 'mMMMMMMMMMMMMMMm', 'mMkMMMMMMMMMMkMm', 'mMMMMMMMMMMMMMMm', 'mmmmmmmmmmmmmmmm', '.kwwk......kwwk.', '..ww........ww..']] },
    giant: { gen: genGiant, w: 38, h: 50, n: 2 },
    bed: { pal: { w: '#f2ece0', r: '#c8302a', R: '#9a2420', l: '#7a5531' }, f: [['.wwrrrrr', 'wwwRrrrr', 'llllllll', 'l......l']] },
    imp: { pal: { r: '#c8342a', R: '#8a1e18', k: '#2a1010', y: '#ffd23a', t: '#8a1e18' }, f: [
      ['..k...k.', '..rrrrr.', '.rrryryr', '.rrrrrrr', '...RrR..', '..rrrrrr', '.rRrrr.r', 't..rrr..', '.t.r.r..', '..tr..r.', '...k..k.'],
      ['..k...k.', '..rrrrr.', '.rrryryr', '.rrrrrrr', '...RrR..', '..rrrrrr', '.rRrrr.r', 't..rrr..', '.t.r.r..', '..t.rr..', '....kk..']] },
    ghost: { gen: genGhost, w: 26, h: 30, n: 2 },
    knight: { pal: { a: '#c4c8d0', A: '#8a8e98', v: '#1a1a22', r: '#d0402a', c: '#8a1e2a', C: '#6a1420', g: '#ffd27a', l: '#5a4028' }, f: [
      ['....rr....', '...rr.....', '..aaaa....', '.aaaaaa...', '.aaavvv...', '.aaaaaa...', 'c.aaaa....', 'caaaaaaa..', 'caAaaaaaa.', 'caaaaa.a..', 'cCaaaa....', 'cCAaaA....', '.c.aa.a...', '..aa..aa..', '..aa..aa..', '..ll..ll..'],
      ['....rr....', '...rr..a..', '..aaaa.a..', '.aaaaaaa..', '.aaavvva..', '.aaaaaa...', 'c.aaaa....', 'caaaaa....', 'caAaaa....', 'caaaaa....', 'cCaaaa....', 'cCAaaA....', '.c.aa.a...', '..aa..aa..', '..aa..aa..', '..ll..ll..']] },
  };
  // A stone giant built of big blocks: a square head with a heavy brow and glowing eyes, a broad body of dark stone
  // courses, long block arms and legs, and glowing cracks.
  function genGiant(g, fr) {
    const G = '#353a48', L = '#4c5366', D = '#262a35', K = '#14161c', C = '#3ff0e8', E = '#d8fffc', lo = fr ? 2 : -2;
    const block = (x, y, w, h, base, top) => { rc(g, x, y, w, h, K); rc(g, x + 1, y + 1, w - 2, h - 2, base); rc(g, x + 1, y + 1, w - 2, 1, top); rc(g, x + w - 2, y + 2, 1, h - 3, D); };
    block(1, 17, 9, 25, D, G); block(9 + lo, 37, 10, 13, D, G); block(20 - lo, 37, 10, 13, G, L);
    block(5, 15, 27, 24, G, L); block(18, 1, 17, 16, G, L); block(28, 17, 10, 26, G, L);
    for (let y = 21; y < 38; y += 6) rc(g, 6, y, 24, 1, D); for (let y = 21; y < 37; y += 12) { rc(g, 14, y + 1, 1, 5, D); rc(g, 23, y + 7, 1, 5, D); }
    for (let y = 23; y < 42; y += 6) rc(g, 29, y, 7, 1, D); for (let y = 23; y < 41; y += 6) rc(g, 2, y, 7, 1, K);
    rc(g, 19, 6, 15, 2, K); rc(g, 25, 8, 3, 2, E); rc(g, 30, 8, 3, 2, E); rc(g, 24, 13, 9, 1, K);
    const crack = pts => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let k = 0; k <= n; k++) dot(g, Math.round(ax + (bx - ax) * k / n), Math.round(ay + (by - ay) * k / n), C); } };
    crack([[9, 17], [11, 22], [9, 27], [12, 33]]); crack([[19, 19], [21, 24], [18, 29], [20, 35]]); crack([[31, 20], [33, 26], [31, 31], [34, 38]]); crack([[21, 2], [22, 5]]); crack([[12, 39], [13, 44]]);
  }
  // A boxy white ghost: a square sheet with clipped top corners, a stepped hem that ripples, and big dark eyes with a glint.
  function genGhost(g, fr) {
    const W = '#f2f0ec', S = '#d2ccc6', T = '#ffffff', K = '#2a2026';
    rc(g, 2, 1, 22, 22, W); rc(g, 21, 1, 3, 22, S); rc(g, 2, 19, 22, 4, S); rc(g, 3, 2, 17, 1, T);
    for (let x = 2; x < 24; x++) { const d = Math.floor((x - 2 + fr * 2) / 4) % 2 ? 4 : 1; rc(g, x, 23, 1, d, S); }
    g.clearRect(2, 1, 2, 1); g.clearRect(2, 1, 1, 2); g.clearRect(22, 1, 2, 1); g.clearRect(23, 1, 1, 2);
    rc(g, 6, 7, 4, 6, K); rc(g, 16, 7, 4, 6, K); dot(g, 7, 8, T); dot(g, 17, 8, T); rc(g, 11, 15, 4, 2, K);
  }
  const SC = new Map();
  function sprImg(name, fr) {
    const key = name + fr; let c = SC.get(key); if (c) return c; const S = SPR[name]; let g;
    if (S.gen) { [c, g] = mk(S.w, S.h); S.gen(g, fr % (S.n || 1)); SC.set(key, c); return c; }
    const rows = S.f[fr % S.f.length], w = Math.max(...rows.map(r => r.length)); [c, g] = mk(w, rows.length);
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (S.pal[ch]) dot(g, x, y, S.pal[ch]); })); SC.set(key, c); return c;
  }
  // A creature: walkers and hoppers keep to the floor of their stretch of ground (or the rails, for lane 'rail'), flyers
  // keep to their patch of air, a dangler hangs on a thread, and the giant rises out of the floor, roams, then sinks.
  function mob(kind, how, x, a, b, extra) { return { kind, how, x, a, b, dir: Math.random() < .5 ? -1 : 1, fr: 0, ft: 0, y: 0, by: null, rest: Math.random() * 2, hop: -1, p: Math.random() * 9, sc: 1, sp: 3, ...extra }; }
  const ground = (S, m, w) => m.lane === 'rail' ? S.rail : S.floor[clampX(S, m.x + w / 2)];
  function stepMob(S, m, t, dt) {
    const img = sprImg(m.kind, 0), w = img.width * m.sc, h = img.height * m.sc;
    const settle = ty => (m.by = m.by == null || !dt ? ty : m.by + (ty - m.by) * Math.min(1, dt * 14));
    if (m.how === 'hop') {
      if (m.hop < 0) { m.rest -= dt; m.fr = m.restFr || 0; if (m.rest <= 0) { m.hop = 0; if (m.x <= m.a + 2) m.dir = 1; else if (m.x >= m.b - w - 2) m.dir = -1; else if (Math.random() < .3) m.dir = -m.dir; } }
      if (m.hop >= 0) { m.hop += dt / (m.hopT || .45); m.x += m.dir * (m.sp || 18) * dt; m.fr = m.hopFr ?? 1; if (m.hop >= 1) { m.hop = -1; m.rest = .5 + Math.random() * 1.8; } }
      m.x = Math.max(m.a, Math.min(m.b - w, m.x)); m.y = settle(ground(S, m, w) - h) - (m.hop >= 0 ? Math.sin(m.hop * Math.PI) * (m.hopH || 5) : 0);
    } else if (m.how === 'walk' || m.how === 'emerge') {
      if (m.how === 'emerge') {
        m.tt = (m.tt ?? 1) - dt; m.st = m.st || 'under';
        const dust = () => { if (Math.random() < dt * 24) S.parts.push({ x: m.x + Math.random() * w, y: m.base - 1, vx: (Math.random() - .5) * 12, vy: -8 - Math.random() * 12, g: 40, age: 0, life: .9, col: Math.random() < .3 ? '#3ff0e8' : '#4a5064', s: Math.random() < .4 ? 2 : 1 }); };
        if (m.st === 'under') { m.vis = 0; if (m.tt <= 0) { m.st = 'rise'; m.tt = 3; m.x = m.a + Math.random() * Math.max(0, m.b - m.a - w); } }
        else if (m.st === 'rise') { m.vis = 1 - Math.max(0, m.tt) / 3; dust(); if (m.tt <= 0) { m.st = 'roam'; m.tt = 14 + Math.random() * 10; } }
        else if (m.st === 'roam') { m.vis = 1; if (m.tt <= 0) { m.st = 'sink'; m.tt = 2.5; } }
        else { m.vis = Math.max(0, m.tt / 2.5); dust(); if (m.tt <= 0) { m.st = 'under'; m.tt = 4 + Math.random() * 5; } }
      }
      if (m.how === 'walk' || m.st === 'roam') {
        if (m.rest > 0) m.rest -= dt; else { m.x += m.dir * m.sp * dt; m.ft += dt; if (m.ft > (m.ftT || .25)) { m.ft = 0; m.fr ^= 1; } if (Math.random() < dt * .15) m.rest = 1 + Math.random() * 2; }
        if (Math.random() < dt * .05) m.dir = -m.dir;
      }
      if (m.b - m.a <= w) m.x = (m.a + m.b - w) / 2; else { if (m.x <= m.a) { m.x = m.a; m.dir = 1; } if (m.x >= m.b - w) { m.x = m.b - w; m.dir = -1; } }
      m.base = ground(S, m, w); m.y = settle(m.base - h) + (m.how === 'emerge' ? h * (1 - m.vis) : 0);
    } else if (m.how === 'cart') {
      m.x += m.dir * m.sp * dt; if (m.x < m.a) m.dir = 1; if (m.x > m.b - w) m.dir = -1; m.y = ground(S, m, w) - h; m.fr = 0;
    } else if (m.how === 'dangle') {   // on a thread from m.top, slowly down and back up
      m.ft += dt; if (m.ft > .3) { m.ft = 0; m.fr ^= 1; } m.y = m.top + 2 + (Math.sin(t * .45 + m.p) * .5 + .5) * m.len;
    } else {   // flying or floating
      m.ft += dt; if (m.ft > (m.flap || .14)) { m.ft = 0; m.fr ^= 1; }
      m.x += m.dir * m.sp * dt; if (m.x < m.a) m.dir = 1; if (m.x > m.b - w) m.dir = -1; if (Math.random() < dt * .3) m.dir = -m.dir;
      m.y = m.y0 + Math.sin(t * (m.bob || 1.5) + m.p) * (m.amp || 4);
      if (m.trail && Math.random() < dt * m.trail[1]) S.parts.push({ x: m.x + w * (.25 + Math.random() * .5), y: m.y + h * .9, vx: (Math.random() - .5) * 2, vy: -2 - Math.random() * 2, age: 0, life: 2.5, col: m.trail[0], s: Math.random() < .5 ? 2 : 1 });
    }
  }
  const flipped = m => m.dir < 0 && m.how !== 'float' && m.how !== 'dangle';
  function drawMob(c, S, m) {
    if (m.how === 'emerge' && !m.vis) return;
    const img = sprImg(m.kind, m.fr), P = S.P, W = img.width * P * m.sc, H = img.height * P * m.sc, X = Math.round(m.x * P), Y = Math.round(m.y * P);
    if (m.how === 'dangle') { c.fillStyle = 'rgba(214,220,234,.55)'; c.fillRect(Math.round((m.x + img.width * m.sc / 2) * P), Math.round(m.top * P), Math.max(1, P >> 2), Y - Math.round(m.top * P) + 2); }
    const clip = m.how === 'emerge'; if (clip) { c.save(); c.beginPath(); c.rect(0, 0, S.AW * P, Math.round(m.base * P)); c.clip(); }
    if (flipped(m)) { c.save(); c.translate(X + W, Y); c.scale(-1, 1); c.drawImage(img, 0, 0, W, H); c.restore(); } else c.drawImage(img, X, Y, W, H);
    if (clip) c.restore();
  }
  function mobGlow(c, S, m) { if (!m.gl || (m.how === 'emerge' && !m.vis)) return; const w = sprImg(m.kind, 0).width, fl = flipped(m);
    for (const [dx, dy, rad, col, a] of m.gl) S.glow(c, m.x + (fl ? w - dx : dx) * m.sc, m.y + dy * m.sc, rad * m.sc, col, a * (m.vis ?? 1)); }
  // Stretches of ground to wander on: the visible sides, where the panels don't cover them.
  const sides = (S, l0, l1, r0, r1) => [[S.AW * l0, S.AW * l1], [S.AW * r0, S.AW * r1]];

  // ----- the six realms: paint() makes the still layers, mid() and top() draw what moves -----
  const PAINT = {}, DRAW = {};
  PAINT.surface = (S, r) => {
    const { AW, AH } = S, gy = S.gy = AH - 26, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    bands(b, AW, AH, [[0, '#0b1236'], [.45, '#1a2a70'], [.8, '#2d4aa0'], [1, '#3656ae']], 6);
    S.stars = [];
    for (let i = 0; i < AW * AH / 420; i++) { const x = r() * AW | 0, y = r() * AH * .55 | 0, q = r(); dot(b, x, y, q < .2 ? '#dfe6ff' : q < .55 ? '#8fa2e6' : '#5a6fc0'); if (q < .14) S.stars.push([x, y, r() * 7]); }
    const mx = Math.round(Math.max(16, AW * .09)), my = Math.round(AH * .07) + 4;
    b.fillStyle = 'rgba(180,198,255,.06)'; b.fillRect(mx - 18, my - 18, 48, 48); b.fillStyle = 'rgba(180,198,255,.1)'; b.fillRect(mx - 10, my - 10, 32, 32); b.fillStyle = 'rgba(200,214,255,.16)'; b.fillRect(mx - 4, my - 4, 20, 20);
    rc(b, mx, my, 12, 12, '#eef2ff'); rc(b, mx + 9, my, 3, 12, '#cfd7f2'); rc(b, mx, my + 9, 12, 3, '#cfd7f2'); rc(b, mx + 2, my + 3, 3, 2, '#d9dff5'); rc(b, mx + 6, my + 6, 2, 2, '#d9dff5'); dot(b, mx + 7, my + 2, '#d9dff5');
    S.moon = [mx + 6, my + 6];
    const far = '#2c45a4'; rc(b, 0, gy - 6, AW, AH, far);
    for (let x = -6; x < AW + 6; x += 4 + (r() * 6 | 0)) pine(b, x, gy - 4, 12 + r() * 18, far, r);
    const mid = '#1c2c72'; rc(b, 0, gy, AW, AH, mid);
    for (let x = -10; x < AW + 10; x += 22 + (r() * 26 | 0)) spruce(b, x, gy + 2, 36 + r() * 44, mid, '#26398c', '#16235e', r);
    const tx = [AW * .045, AW * .2, AW * .37, AW * .6, AW * .785, AW * .955];
    for (const x of tx) spruce(f, x + (r() - .5) * 8, gy, AH * (.78 + r() * .35), '#0f1844', '#1c2a64', '#0a1032', r);
    for (let x = 0; x < AW; x += 16) { blk(f, 'grass', x, gy); for (let y = gy + 16; y < AH; y += 16) blk(f, 'dirt', x, y); }
    S.floor.fill(gy);
    const sx = Math.floor((AW - 34) / 16) * 16;
    for (let x = sx; x < AW; x += 16) { blk(f, 'grass', x, gy - 16); blk(f, 'dirt', x, gy); }
    blk(f, 'stone', sx - 16, gy - 16); blk(f, 'logTop', sx, gy - 32); if (sx + 16 < AW) blk(f, 'logH', sx + 16, gy - 32);
    setCol(S.floor, sx - 16, AW, gy - 16); setCol(S.floor, sx, sx + 32, gy - 32);
    tint(f, 0, gy - 32, AW, AH, '#0d1640', .32);
    for (let x = 2; x < AW; x += 3 + (r() * 7 | 0)) { if (x >= sx - 16 && x < sx + 32) continue; rc(f, x, S.floor[x] - 1 - (r() * 2 | 0), 1, 2, '#5db585'); }
    const fx = Math.max(14, Math.round(AW * .06)), bx = fx + 20;
    rc(f, fx - 7, gy - 3, 14, 2, '#5a3d24'); rc(f, fx - 5, gy - 5, 10, 2, '#6e4b2d'); rc(f, fx - 7, gy - 2, 14, 1, '#3e2814');
    for (const [dx, c] of [[-9, '#6d7079'], [-8, '#878a93'], [8, '#6d7079'], [9, '#55585f']]) rc(f, fx + dx, gy - 2, 1, 2, c);
    S.fire = [fx, gy - 5];
    blob(f, bx, gy - 5, 7, 5, ['#2f6e3a', '#3f8a4a', '#24552e'], r);
    for (let i = 0; i < 7; i++) { const x = bx - 5 + (r() * 10 | 0), y = gy - 8 + (r() * 6 | 0); rc(f, x, y, 2, 2, '#c4303a'); dot(f, x, y, '#f07070'); }
    S.flies = Array.from({ length: 12 }, (_, i) => ({ x: i % 2 ? AW - r() * AW * .22 : r() * AW * .22, y: gy - 8 - r() * 40, p: r() * 9, s: .5 + r() }));
    S.clouds = Array.from({ length: Math.max(4, Math.round(AW / 55)) }, () => { const w = 26 + (r() * 50 | 0); return { x: r() * (AW + 60) - 30, y: 6 + (r() * AH * .3 | 0), w, sp: 1.2 + r() * 2.4, spr: cloudSpr(w, '#2c3f92', '#3e55ad', '#23347e', r) }; });
    S.mobs = [mob('fox', 'walk', bx + 12, bx + 10, AW * .3, { sp: 8, ftT: .13 }), mob('zombie', 'walk', AW * .2, bx + 10, AW * .32, { sp: 2.2, ftT: .4, gl: [[5, 2, 2, '#ff3a2a', .35]] }),
      mob('skeleton', 'walk', AW * .74, AW * .66, sx - 18, { sp: 3, ftT: .3 })];
    S.back = back; S.front = front;
  };
  DRAW.surface = {
    mid(c, S, t, dt) {
      for (const [x, y, p] of S.stars) { const k = Math.sin(t * 1.6 + p); if (k > .55) S.px(c, x, y, 1, 1, k > .85 ? '#ffffff' : '#c9d3ff'); }
      for (const q of S.clouds) { q.x += q.sp * dt; if (q.x > S.AW + 4) q.x = -q.w - 4; S.spr(c, q.spr, q.x, q.y); }
      if (!S.shoot || t - S.shoot.t0 > 1.2) { if (!S.nextShoot) S.nextShoot = t + 3 + Math.random() * 6; if (t > S.nextShoot) { S.shoot = { t0: t, x: S.AW * (.2 + Math.random() * .6), y: 4 + Math.random() * S.AH * .2 }; S.nextShoot = t + 6 + Math.random() * 9; } }
      if (S.shoot && t - S.shoot.t0 < 1.2) { const k = (t - S.shoot.t0) / 1.2, x = S.shoot.x + k * 50, y = S.shoot.y + k * 18; for (let i = 0; i < 10; i++) S.px(c, x - i * 2.6, y - i * .94, 1, 1, i < 2 ? '#ffffff' : rgba('#c9d3ff', 1 - i / 10)); }
    },
    top(c, S, t, dt) {
      const [fx, fy] = S.fire, fl = (n, a) => Math.max(1, Math.round(n + Math.sin(t * 9 + a) * 1.2 + Math.sin(t * 13.7 + a * 3) * .8));
      for (const [col, w, h] of [['#ff6a1f', 6, 9], ['#ffa62b', 4, 7], ['#ffe27a', 2, 4]]) for (let i = 0; i < w; i++) { const hh = fl(h - Math.abs(i - (w - 1) / 2) * 1.3, i); S.px(c, fx - w / 2 + i, fy - hh, 1, hh, col); }
      if (Math.random() < dt * 6) S.parts.push({ x: fx + (Math.random() - .5) * 4, y: fy - 6, vx: (Math.random() - .5) * 3, vy: -8 - Math.random() * 8, age: 0, life: 1 + Math.random(), col: Math.random() < .5 ? '#ffd27a' : '#ff8a2a', s: 1 });
      for (const q of S.flies) { const x = q.x + Math.sin(t * .6 * q.s + q.p) * 8, y = q.y + Math.sin(t * .9 * q.s + q.p * 2) * 5, on = Math.sin(t * 2.2 * q.s + q.p) > .2; if (on) S.px(c, x, y, 1, 1, '#d9ff8a'); q.cx = x; q.cy = y; q.on = on; }
    },
    glow(c, S, t) {
      const [fx, fy] = S.fire; S.glow(c, fx, fy - 2, 34, '#ff8a2a', .5 + Math.sin(t * 11) * .06 + Math.sin(t * 7.3) * .04); S.glow(c, fx, fy - 3, 10, '#ffd27a', .55);
      S.glow(c, S.moon[0], S.moon[1], 30, '#9fb2ff', .2);
      for (const q of S.flies) if (q.on) S.glow(c, q.cx, q.cy, 4, '#c8ff70', .55);
    },
    dust: '#8a6440',
  };

  PAINT.lush = (S, r) => {
    const { AW, AH } = S, gy = S.gy = AH - 26, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    wall(b, 0, 0, AW, AH, [['stone', 1]], r); tint(b, 0, 0, AW, AH, '#06201a', .8);
    for (let i = 0; i < AW * AH / 900; i++) { const x = r() * AW, y = r() * AH; for (let k = 0; k < 30; k++) dot(b, x + (r() - .5) * 14 | 0, y + (r() - .5) * 8 | 0, r() < .5 ? '#163a22' : '#1d4a2a'); }
    for (let i = 0; i < AW / 40; i++) { const x = (r() * AW / 16 | 0) * 16, y = 16 + (r() * (AH - 70) / 16 | 0) * 16, w = 16 * (1 + (r() * 3 | 0)), h = 16 * (1 + (r() * 2 | 0)); rc(b, x, y, w, h, 'rgba(2,10,8,.5)'); }
    for (let x = 4; x < AW; x += 9 + (r() * 14 | 0)) { const len = 20 + r() * 60; for (let y = 0; y < len; y++) dot(b, x + (Math.sin(y * .3) > .6 ? 1 : 0), y, '#123c2a'); }
    // The ceiling: blocks hanging down unevenly, fringed with moss underneath.
    for (let x = 0; x < AW; x += 16) { const d = 1 + (r() < .5 ? 1 : 0) + (r() < .2 ? 1 : 0); for (let k = 0; k < d; k++) blk(f, 'stone', x, k * 16); const by = d * 16; rc(f, x, by - 3, 16, 3, '#3c6e28'); setCol(S.ceil, x, x + 16, by);
      for (let i = 0; i < 16; i++) if (r() < .55) rc(f, x + i, by, 1, 1 + (r() * 5 | 0), r() < .5 ? '#3c6e28' : '#4f8a34'); }
    // The floor: moss on stone, a step up at each side.
    for (let x = 0; x < AW; x += 16) { const side = x < AW * .16 || x > AW * .84 - 16 ? 16 : 0; blk(f, 'mossTop', x, gy - side); setCol(S.floor, x, x + 16, gy - side); for (let y = gy - side + 16; y < AH; y += 16) blk(f, r() < .3 ? 'clay' : 'stone', x, y); }
    tint(f, 0, 0, AW, AH, '#06150f', .58);
    // A pool on the low floor on the left.
    let px0 = Math.round(AW * .2); while (px0 < AW && S.floor[px0] !== gy) px0++; const pw = Math.max(26, Math.round(AW * .1));
    rc(f, px0, gy, pw, 5, '#1d5a7a'); rc(f, px0, gy, pw, 1, '#4fa3c4'); rc(f, px0 - 1, gy, 1, 4, '#2a4d1c'); rc(f, px0 + pw, gy, 1, 4, '#2a4d1c'); S.pool = [px0, gy, pw];
    // Big leaves on stalks and flowering bushes, all standing on the floor.
    const leaf = (x, h, w) => { const base = S.floor[clampX(S, x)]; rc(f, x, base - h, 1, h, '#2a6a26'); const y = base - h; rc(f, x - w, y - 1, w * 2 + 1, 3, '#4f9a3a'); rc(f, x - w, y - 1, w * 2 + 1, 1, '#76c34c'); rc(f, x - w + 1, y + 2, w * 2 - 1, 1, '#2f6e28'); };
    for (const x of [AW * .05, AW * .12, AW * .885, AW * .95]) leaf(Math.round(x), 14 + (r() * 22 | 0), 4 + (r() * 3 | 0));
    for (const x of [AW * .085, AW * .92]) { const cx = Math.round(x), base = S.floor[clampX(S, cx)]; blob(f, cx, base - 6, 8, 6, ['#3a7d34', '#55a344', '#2a5e26'], r); for (let i = 0; i < 8; i++) { const xx = cx - 6 + (r() * 12 | 0), yy = base - 10 + (r() * 8 | 0); dot(f, xx, yy, '#ef86c6'); dot(f, xx + 1, yy, '#ffb3dc'); } }
    for (let x = 3; x < AW; x += 4 + (r() * 6 | 0)) { if (x >= px0 - 1 && x <= px0 + pw) continue; rc(f, x, S.floor[x] - 1 - (r() * 2 | 0), 1, 2, '#6db046'); }
    S.vines = []; for (let x = 6; x < AW; x += 7 + (r() * 12 | 0)) { if (x > AW * .3 && x < AW * .7 && r() < .55) continue; const top = S.ceil[x], len = 14 + (r() * (AH * .42) | 0), berries = []; for (let y = 6; y < len; y += 5 + (r() * 9 | 0)) if (r() < .6) berries.push(y); S.vines.push({ x, top, len, p: r() * 9, berries }); }
    const [L, R] = sides(S, 0, .3, .7, 1);
    setCol(S.floor, px0 + 2, px0 + pw - 2, gy + 3);
    const slime = { how: 'hop', restFr: 1, hopFr: 0, hopH: 9, hopT: .55, sp: 14 };
    S.mobs = [mob('slime', 'hop', AW * .04, 2, px0 - 2, { ...slime, sc: 2, hopH: 12, sp: 10 }), mob('slime', 'hop', AW * .13, 2, px0 - 2, slime), mob('slime', 'hop', AW * .9, AW * .78, AW - 2, slime),
      mob('axolotl', 'walk', px0 + 4, px0 - 12, px0 + pw + 16, { sp: 3.5, ftT: .3 }), mob('axolotl', 'walk', px0 + pw - 10, px0 - 12, px0 + pw + 16, { sp: 3, ftT: .3 }),
      mob('tortoise', 'walk', AW * .74, R[0], R[1] - 2, { sp: 1.4, ftT: .5 })];
    S.back = back; S.front = front;
  };
  DRAW.lush = {
    mid() {},
    top(c, S, t, dt) {
      for (const v of S.vines) { v.lit = []; for (let y = 0; y < v.len; y++) { const dx = Math.round(Math.sin(t * .9 + v.p + y * .05) * (y / v.len) * 2.2), yy = v.top + y;
        S.px(c, v.x + dx, yy, 1, 1, y % 7 === 3 ? '#3a7a30' : '#1f5420'); if (y % 6 === 2) S.px(c, v.x + dx + (y % 12 === 2 ? 1 : -1), yy, 1, 1, '#2c6a28');
        if (v.berries.includes(y)) { S.px(c, v.x + dx - 1, yy, 2, 2, '#ffae34'); S.px(c, v.x + dx - 1, yy, 1, 1, '#ffe48a'); v.lit.push([v.x + dx, yy + 1]); } } }
      const [px0, py, pw] = S.pool; for (let i = 0; i < 3; i++) { const x = px0 + 2 + ((t * 4 + i * pw / 3) % (pw - 4)); S.px(c, x, py + 1 + i % 2, 2, 1, '#8fd4ec'); }
      if (Math.random() < dt * 5) S.parts.push({ x: Math.random() * S.AW, y: 20 + Math.random() * 20, vx: (Math.random() - .5) * 2, vy: 3 + Math.random() * 3, age: 0, life: 6 + Math.random() * 4, col: Math.random() < .5 ? '#9fe07a' : '#d6f7a8', s: 1 });
    },
    over(c, S) { const [px0, py, pw] = S.pool; S.px(c, px0, py, pw, 5, 'rgba(29,90,122,.55)'); S.px(c, px0, py, pw, 1, 'rgba(79,163,196,.85)'); },
    glow(c, S, t) { for (const v of S.vines) for (const [x, y] of v.lit || []) S.glow(c, x, y, 9, '#ffb347', .42 + Math.sin(t * 2 + x) * .08); const [px0, py, pw] = S.pool; S.glow(c, px0 + pw / 2, py + 2, pw * .8, '#4fb3d4', .18); },
    dust: '#55585f',
  };

  // The Mineshaft: a low timber corridor (three blocks tall, like the real thing) with a plank floor that runs out over a
  // big open cave on log legs. An amethyst geode is broken open in the rock of the cave's left wall.
  PAINT.mine = (S, r) => {
    const { AW, AH } = S, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    const rockH = Math.max(16, Math.round(AH * .17 / 16) * 16), fy = rockH + 44, deck = fy + 5, gy = S.gy = AH - 22;
    const DS = ['#2a2630', '#34303a', '#201c26'], SC = ['#7a5e48', '#957358', '#5a4434'];
    const rock = (x, y) => blk(f, r() < .25 ? 'deep' : 'slate', x, y);
    // The far wall of the cave, dark, with dripstone in silhouette rising from the bottom.
    wall(b, 0, 0, AW, AH, [['deep', 3], ['slate', 1]], r); tint(b, 0, 0, AW, AH, '#020409', .72);
    for (let x = 6; x < AW; x += 14 + (r() * 22 | 0)) stalac(b, x, AH, 4 + (r() * 6 | 0), 14 + r() * 40, DS, false);
    tint(b, 0, deck, AW, AH, '#03050b', .3);
    const wood = (x, y, w, h) => { rc(f, x, y, w, h, '#8a6a42'); rc(f, x, y, w, 1, '#ad8a58'); rc(f, x, y + h - 1, w, 1, '#5a4228'); rc(f, x, y, 1, h, '#a8844f'); rc(f, x + w - 1, y, 1, h, '#5a4228');
      if (w > h) for (let i = 8; i < w; i += 16) { rc(f, x + i, y + 1, 1, h - 2, '#6e5230'); dot(f, x + i - 2, y + 2, '#c9b08a'); } else for (let i = 5; i < h; i += 11) rc(f, x + 1, y + i, w - 2, 1, '#6e5230'); };
    // Rock above the corridor.
    for (let x = 0; x < AW; x += 16) for (let y = 0; y < rockH; y += 16) rock(x, y);
    // The cave's walls under the corridor floor: a thick, ragged left wall that holds the geode and a thinner right one.
    const narrow = AW < 160, WL = narrow ? 16 : Math.max(32, Math.round(AW * .2 / 16) * 16), rows = Math.ceil((gy - deck) / 16), rx = Math.max(12, Math.round(WL * .46)), ry = Math.max(10, Math.min(Math.round(rx * .8), Math.round((gy - deck) / 2) - 8));
    const gx = Math.round(rx * .72), gcy = Math.round((deck + gy) / 2);
    const lw = [], rwN = [];
    for (let k = 0; k < rows; k++) { const y = deck + k * 16, nearG = y + 16 > gcy - ry - 6 && y < gcy + ry + 6; lw.push(nearG ? WL / 16 + (r() < .5 ? 1 : 0) : Math.max(1, WL / 16 - 1 - (r() < .5 ? 1 : 0))); rwN.push(narrow ? 1 : 1 + (k < 2 ? 1 : 0) + (r() < .35 ? 1 : 0)); }
    lw.forEach((n, k) => { for (let i = 0; i < n; i++) rock(i * 16, deck + k * 16); rc(b, n * 16, deck + k * 16, 4, 16, 'rgba(0,0,0,.4)'); });
    rwN.forEach((n, k) => { for (let i = 0; i < n; i++) rock(AW - 16 * (i + 1), deck + k * 16); rc(b, AW - n * 16 - 4, deck + k * 16, 4, 16, 'rgba(0,0,0,.4)'); });
    rc(b, 0, deck, AW, 5, 'rgba(0,0,0,.35)');
    // The cave floor, uneven, with dripstone and a pool the planks drip into.
    S.floor.fill(gy);
    for (let x = 0; x < AW; x += 16) { const up = (x > AW * .4 && x < AW * .5) || (x > AW * .62 && x < AW * .7 && r() < .7) ? 16 : 0; if (up) { rock(x, gy - 16); setCol(S.floor, x, x + 16, gy - 16); } for (let y = gy; y < AH; y += 16) rock(x, y); }
    const pw = Math.max(16, Math.round(AW * .08)), px0 = Math.round(Math.max(WL + 18, AW * .27)); rc(f, px0, gy, pw, 4, '#16405e'); rc(f, px0, gy, pw, 1, '#3e86ac'); S.pool = [px0, gy, pw];
    for (let x = WL + 24; x < AW - 24; x += 26 + (r() * 30 | 0)) { if (x > px0 - 8 && x < px0 + pw + 8) continue; stalac(f, x, S.floor[x], 5 + (r() * 5 | 0), 8 + r() * 16, SC, false); }
    // The corridor: a beam held up by posts with knee braces, a plank deck with rails, and log legs down to the cave floor.
    wood(0, rockH, AW, 6); setCol(S.ceil, 0, AW, rockH + 6);
    S.posts = []; for (let x = 8 + (r() * 10 | 0); x < AW + 4; x += 58 + (r() * 16 | 0)) S.posts.push(x);
    for (const x of S.posts) { wood(x, rockH + 6, 5, fy - rockH - 6); for (let i = 0; i < 7; i++) { rc(f, x - 1 - i, rockH + 11 - i, 2, 2, '#6e5230'); rc(f, x + 4 + i, rockH + 11 - i, 2, 2, '#6e5230'); } }
    const lwTop = lw[0] * 16, rwTop = AW - rwN[0] * 16;
    S.posts.forEach((x, i) => { if (i % 2 || x < lwTop + 10 || x > rwTop - 12) return; const lx = Math.abs(x + 3 - (px0 + pw / 2)) < pw ? x + pw + 8 : x;
      wood(lx, deck, 6, S.floor[clampX(S, lx + 3)] - deck); for (let k = 0; k < 9; k++) { rc(f, lx - 1 - k, deck + 9 - k, 2, 2, '#6e5230'); rc(f, lx + 5 + k, deck + 9 - k, 2, 2, '#6e5230'); } });
    wood(0, fy, AW, 5); for (let x = 3; x < AW; x += 16) rc(f, x, deck, 3, 2, '#3a2814');
    for (let x = 0; x < AW; x += 5) { rc(f, x, fy - 2, 3, 2, '#5e3f24'); dot(f, x, fy - 2, '#7a5531'); }
    rc(f, 0, fy - 3, AW, 1, '#b4b6be'); rc(f, 0, fy - 2, AW, 1, '#5d6069'); S.rail = fy - 3;
    for (const x of S.posts) if (r() < .5) { const sd = r() < .5 ? -1 : 1, x0 = sd < 0 ? x - 1 : x + 5, y0 = rockH + 6;
      for (let k = 4; k < 13; k += 3) for (let i = 0; i <= k; i++) dot(f, x0 + sd * i, y0 + k - i, 'rgba(214,220,234,.5)');
      for (let i = 0; i < 13; i++) { dot(f, x0 + sd * i, y0, 'rgba(214,220,234,.35)'); dot(f, x0, y0 + i, 'rgba(214,220,234,.35)'); } }
    tint(f, 0, 0, AW, AH, '#080b14', .3); tint(f, 0, deck, AW, AH, '#04060c', .25);
    // Torches on every other post, each lighting a warm square of the wall behind.
    S.torches = S.posts.filter((x, i) => i % 2 === 1).map(x => { const ty = fy - 20, tx = x + 7;
      for (const [w, a] of [[44, .05], [30, .07], [18, .09]]) rc(b, tx - w / 2, ty - w / 2, w, w, `rgba(255,150,60,${a})`);
      rc(f, x + 5, ty + 3, 3, 1, '#3a3e4a'); rc(f, tx - 1, ty - 3, 2, 7, '#6e4b2d'); return [tx, ty - 3]; });
    // The geode, broken open in the left wall: a ragged dark rind, a grey shell, a purple lining and wide crystals
    // pointing in from all round the hollow; a few of the wall's blocks still overlap its rim.
    S.gems = [];
    const spike = (x, y, ux, uy, len, w) => { const n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n;
      for (let j = 0; j < len; j += .5) { const hw = j > len - w ? (len - j) / w * w / 2 : w / 2;
        for (let o = -hw; o <= hw; o += .5) { const q = (o + hw) / (2 * hw || 1); dot(f, Math.round(x + ux * j - uy * o), Math.round(y + uy * j + ux * o), j > len - 1.5 ? '#f4e8ff' : q < .3 ? '#d2a8ff' : q > .78 ? '#5e33a8' : '#9862e2'); } } };
    const NL = 16, lump = []; for (let i = 0; i < NL; i++) lump.push(.78 + r() * .32);
    const rad = a => { const u = (a / TAU * NL + NL) % NL, i = Math.floor(u), k = u - i; return lump[i] * (1 - k) + lump[(i + 1) % NL] * k; };
    const gk = (x, y) => Math.sqrt(((x - gx) / rx) ** 2 + ((y - gcy) / ry) ** 2) / rad(Math.atan2((y - gcy) / ry, (x - gx) / rx));
    for (let y = gcy - ry - 8; y <= gcy + ry + 8; y++) for (let x = gx - rx - 8; x <= gx + rx + 8; x++) { const k = gk(x, y); if (k > 1.2) continue;
      dot(f, x, y, k > 1.07 ? (r() < .3 ? '#1c1a22' : '#26232c') : k > .97 ? (r() < .4 ? '#7d7f88' : '#999ba3') : k > .82 ? (r() < .35 ? '#8a5ed4' : '#5e38a0') : (r() < .12 ? '#2e1a4a' : '#1e1034')); }
    const nC = Math.max(10, Math.round(rx * .75));
    for (let i = 0; i < nC; i++) { const a = i / nC * TAU + (r() - .5) * .5, m = rad(a) * .86, x = gx + Math.cos(a) * rx * m, y = gcy + Math.sin(a) * ry * m, big = r() < .28,
      len = big ? Math.min(rx, ry) * (.5 + r() * .25) : 5 + r() * Math.min(9, rx * .35), w = big ? 6 + (r() * 3 | 0) : 3 + (r() * 3 | 0), tx = gx + (r() - .5) * rx * .5, ty = gcy + (r() - .5) * ry * .5;
      spike(x, y, tx - x, ty - y, len, w); if (big || i % 3 === 0) { const d = Math.hypot(tx - x, ty - y) || 1; S.gems.push([x + (tx - x) / d * len * .7, y + (ty - y) / d * len * .7]); } }
    for (let k = 0; k < rows; k++) for (let i = 0; i < lw[k]; i++) { const cx = i * 16 + 8, cy = deck + k * 16 + 8, q = gk(cx, cy); if (q > .95 && q < 1.35 && r() < .55) { rock(i * 16, deck + k * 16); tint(f, i * 16, deck + k * 16, 16, 16, '#04060c', .45); } }
    S.drips = [0, 1].map(i => ({ x: px0 + 3 + Math.round((pw - 6) * (i ? .75 : .25)), p: r() * 3, per: 2.6 + r() * 1.2 }));
    const rwMax = AW - Math.max(...rwN) * 16, und = { sp: 2.2, ftT: .4, gl: [[5, 2, 2, '#ff3a2a', .35]] };
    S.mobs = [mob('cart', 'cart', AW * .4, AW * .3, AW * .72, { sp: 6, dir: 1, lane: 'rail' }),
      mob('miner', 'walk', AW * .1, 4, AW * .28, { ...und, lane: 'rail', gl: [[8, 1, 10, '#fff2a0', .55], [6, 2, 2, '#ff3a2a', .35]] }), mob('armored', 'walk', AW * .86, AW * .74, AW - 4, { ...und, lane: 'rail' }),
      mob('armored', 'walk', rwMax - 20, AW * .68, rwMax - 2, und), mob('spider', 'walk', AW * .72, AW * .62, rwMax - 2, { sp: 7, ftT: .12 }),
      mob('spider', 'dangle', lw[0] * 16 + 4, 0, AW, { top: deck, len: 34 }), mob('spider', 'dangle', AW * .82, 0, AW, { top: deck, len: 26 })];
    S.back = back; S.front = front;
  };
  DRAW.mine = {
    mid() {},
    top(c, S, t, dt) {
      for (const [x, y] of S.torches) { const h = 3 + Math.round(Math.sin(t * 10 + x) * .7 + .7); S.px(c, x - 1, y - h, 2, h, '#ff8a2a'); S.px(c, x - 2, y - h + 2, 4, h - 2, '#ff8a2a'); S.px(c, x - 1, y - h + 1, 2, h - 1, '#ffe27a'); }
      for (let i = 0; i < S.gems.length; i++) { const k = Math.sin(t * 1.4 + i * 2.1); if (k > .93) { const [x, y] = S.gems[i]; S.px(c, x, y - 1, 1, 3, '#ffffff'); S.px(c, x - 1, y, 3, 1, '#ffffff'); } }
      const [px0, py, pw] = S.pool; for (let i = 0; i < 2; i++) S.px(c, px0 + 2 + ((t * 3 + i * pw / 2) % (pw - 4)), py + 2, 2, 1, '#5fa6cc');
      const y0 = S.rail + 8, D = Math.max(1, py - y0), tf = Math.sqrt(2 * D / 90);
      for (const q of S.drips) { const ph = (t + q.p) % q.per; if (ph < tf) S.px(c, q.x, y0 + 45 * ph * ph, 1, 2, '#9fd4ff');
        else if (ph < tf + .25) { const k = (ph - tf) / .25, hy = py - 1 - 3 * k * (1 - k) * 2; S.px(c, q.x - 1 - k * 2, hy, 1, 1, '#9fd4ff'); S.px(c, q.x + 1 + k * 2, hy, 1, 1, '#9fd4ff'); } }
    },
    glow(c, S, t) { for (const [x, y] of S.torches) { S.glow(c, x, y - 2, 30, '#ff9a3a', .4 + Math.sin(t * 9 + x) * .05); S.glow(c, x, y - 3, 7, '#ffd27a', .5); }
      S.gems.forEach(([x, y], i) => S.glow(c, x, y, 14, '#9a5cff', .26 + Math.sin(t * .8 + i) * .06)); },
    dust: '#6d7079',
  };

  PAINT.deep = (S, r) => {
    const { AW, AH } = S, gy = S.gy = AH - 26, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    wall(b, 0, 0, AW, AH, [['deep', 5], ['brick', 2]], r); tint(b, 0, 0, AW, AH, '#03050b', .7);
    for (let x = 10; x < AW; x += 60 + (r() * 30 | 0)) { const h = 50 + r() * 50; rc(b, x, gy - h, 6, h, '#0b0f19'); rc(b, x + 30, gy - h, 6, h, '#0b0f19'); for (let i = 0; i < 18; i++) rc(b, x + 6 + i, gy - h - Math.round(Math.sin(i / 17 * Math.PI) * 8) - 2, 1, 4, '#0b0f19'); }
    S.veins = []; for (let i = 0; i < AW / 22; i++) { let x = r() * AW, y = r() * AH * .8; for (let k = 0; k < 18 + r() * 20; k++) { dot(b, x | 0, y | 0, '#0f4a50'); S.veins.push([x | 0, y | 0]); x += r() < .5 ? 1 : -1; y += r() < .6 ? 1 : 0; } }
    for (let x = 0; x < AW; x += 16) { const d = 1 + (r() < .5 ? 1 : 0); for (let k = 0; k < d; k++) blk(f, 'deep', x, k * 16); setCol(S.ceil, x, x + 16, d * 16); blk(f, r() < .4 ? 'brickC' : 'brick', x, gy); for (let y = gy + 16; y < AH; y += 16) blk(f, 'deep', x, y);
      for (let i = 0; i < 16; i++) if (r() < .5) rc(f, x + i, gy - 1, 1, 1 + (r() < .3 ? 1 : 0), r() < .3 ? '#4fe3e0' : '#1f7f84'); }
    const rx0 = Math.round((AW * .9) / 16) * 16; S.vspots = [];
    const vein = (x, y) => { blk(f, 'vein', x, y); for (let i = 0; i < 5; i++) S.vspots.push([x + 2 + (r() * 12 | 0), y + 2 + (r() * 12 | 0), r() * 9]); };
    for (let x = Math.round(AW * .56 / 16) * 16; x < rx0; x += 16) if (r() < .8) vein(x, gy);
    S.floor.fill(gy);
    const column = (x, h, cap) => { for (let k = 0; k < h; k++) blk(f, r() < .35 ? 'brickC' : 'brick', x, gy - 16 * (k + 1)); setCol(S.floor, x, x + 16, gy - 16 * h); if (cap) { blk(f, 'deep', x - 4, gy - 16 * (h + 1)); setCol(S.floor, x - 4, x + 12, gy - 16 * (h + 1)); } };
    const lx = Math.max(0, Math.round(AW * .04 / 16) * 16), rx = Math.round((AW * .9) / 16) * 16;
    column(lx, 5, true); column(lx + 48, 5, false); for (let i = 0; i < 3; i++) blk(f, 'brick', lx + 16 + i * 16 - 4, gy - 16 * 6); column(rx, 4, false); vein(rx, gy - 16); vein(lx + 16, gy); vein(lx + 32, gy);
    S.shrooms = []; const shroom = x => { const base = S.floor[clampX(S, x)]; rc(f, x, base - 4, 1, 4, '#c8d8dc'); rc(f, x - 2, base - 6, 5, 2, '#22b8b4'); dot(f, x - 1, base - 6, '#a8fff8'); dot(f, x + 1, base - 5, '#a8fff8'); S.shrooms.push([x, base - 5]); };
    for (const x of [AW * .03 + 20, AW * .14, AW * .2, AW * .97]) shroom(Math.round(x));
    shroom(lx + 6); shroom(rx + 8);
    S.roots = []; for (let x = 5; x < AW; x += 6 + (r() * 12 | 0)) { if (x > AW * .32 && x < AW * .68 && r() < .6) continue; const top = S.ceil[x], len = Math.round(8 + r() * 40); S.roots.push({ x, top, len, p: r() * 9 }); for (let y = 0; y < len; y++) dot(f, x + (y % 9 > 6 ? 1 : 0), top + y, '#16232c'); }
    S.mobs = [mob('giant', 'emerge', AW * .66, AW * .56, rx - 2, { sp: 2.4, ftT: .5, gl: [[31.5, 9, 6, '#3ff0e8', .6], [26.5, 9, 6, '#3ff0e8', .6], [20, 27, 18, '#3ff0e8', .2]] })];
    S.back = back; S.front = front;
  };
  DRAW.deep = {
    mid(c, S, t) { const k = .35 + .35 * Math.sin(t * 1.1); for (let i = 0; i < S.veins.length; i++) { const [x, y] = S.veins[i]; if ((i + Math.floor(t * 8)) % 23 < 6) S.px(c, x, y, 1, 1, rgba('#2fd6d0', k)); } },
    top(c, S, t, dt) {
      for (const [x, y, p] of S.vspots) { const k = Math.max(0, Math.sin(t * 1.8 + p)); if (k > .05) S.px(c, x, y, 1, 1, rgba('#3ff0e8', .25 + .75 * k)); }
      for (const q of S.roots) { const on = .6 + .4 * Math.sin(t * 2 + q.p); S.px(c, q.x + ((q.len - 1) % 9 > 6 ? 1 : 0), q.top + q.len, 1, 2, rgba('#7ffcf4', on)); }
      if (Math.random() < dt * 4) S.parts.push({ x: Math.random() * S.AW, y: S.gy - Math.random() * 10, vx: (Math.random() - .5) * 2, vy: -3 - Math.random() * 4, age: 0, life: 5 + Math.random() * 4, col: '#5ff0e8', s: 1 });
    },
    glow(c, S, t) { S.shrooms.forEach(([x, y], i) => S.glow(c, x, y, 12, '#2fd6d0', .4 + Math.sin(t * 1.3 + i) * .1)); for (const q of S.roots) S.glow(c, q.x, q.top + q.len + 1, 5, '#5ff0e8', .3);
      S.vspots.forEach(([x, y, p], i) => { if (i % 3 === 0) S.glow(c, x, y, 5, '#3ff0e8', .3 * Math.max(0, Math.sin(t * 1.8 + p))); }); },
    dust: '#3c4253',
  };

  PAINT.ember = (S, r) => {
    const { AW, AH } = S, gy = S.gy = AH - 20, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    bands(b, AW, AH, [[0, '#160404'], [.4, '#3c0b08'], [.75, '#6a190d'], [1, '#a4340f']], 6);
    for (let x = -4; x < AW; x += 5 + (r() * 9 | 0)) { const h = 20 + r() * AH * .45, w = 4 + (r() * 5 | 0), col = r() < .5 ? '#2a0908' : '#360c09'; rc(b, x, gy - h, w, AH, col); rc(b, x, gy - h, w, 1, '#4a1410'); }
    for (let x = 0; x < AW; x += 3 + (r() * 6 | 0)) { const h = 4 + r() * 16; rc(b, x, 0, 3, h, '#240706'); }
    S.ambers = [];
    for (let x = 0; x < AW; x += 16) { const d = 1 + (r() < .5 ? 1 : 0) + (r() < .25 ? 1 : 0); for (let k = 0; k < d; k++) blk(f, k === d - 1 && r() < .35 ? 'amber' : 'ember', x, k * 16); const by = d * 16; setCol(S.ceil, x, x + 16, by);
      if (r() < .45) { const cx = x + 4 + (r() * 8 | 0); blob(f, cx, by + 2, 4, 3, ['#e2a13a', '#ffd970', '#b4761e'], r); S.ambers.push([cx, by + 2]); }
      for (let i = 0; i < 16; i++) if (r() < .3) rc(f, x + i, by, 1, 1 + (r() * 5 | 0), '#4e1816'); }
    const L = Math.round(AW * .2 / 16) * 16 || 16, Rr = AW - (Math.round(AW * .2 / 16) * 16 || 16);
    for (let x = 0; x < L; x += 16) { blk(f, x === L - 16 ? 'magma' : 'ember', x, gy - 16); for (let y = gy; y < AH; y += 16) blk(f, 'ember', x, y); if (x < L - 16) blk(f, 'ember', x, gy - 32); }
    for (let x = Rr; x < AW + 16; x += 16) { blk(f, x === Rr ? 'magma' : 'ember', x, gy - 16); for (let y = gy; y < AH; y += 16) blk(f, 'ember', x, y); }
    S.floor.fill(AH); setCol(S.floor, 0, L - 16, gy - 32); setCol(S.floor, L - 16, L, gy - 16); setCol(S.floor, Rr, AW, gy - 16);
    S.lava = [L, Rr]; S.sea = gy + 4;
    const fungus = (x, h) => { const base = S.floor[clampX(S, x)]; rc(f, x - 2, base - h, 4, h, '#6e3a4a'); rc(f, x - 1, base - h, 1, h, '#8a4f5e'); const cy = base - h - 4; blob(f, x, cy, 13, 5, ['#a8262e', '#d0404a', '#7a1a22'], r); rc(f, x - 12, cy + 3, 25, 2, '#5e141a');
      for (let i = 0; i < 6; i++) { const xx = x - 10 + (r() * 20 | 0); rc(f, xx, cy + 4, 1, 2 + (r() * 6 | 0), '#8e1e26'); } for (let i = 0; i < 4; i++) { const xx = x - 9 + (r() * 18 | 0), yy = cy - 3 + (r() * 4 | 0); rc(f, xx, yy, 2, 2, '#ffb86a'); S.ambers.push([xx, yy]); } };
    fungus(Math.round((L - 16) * .5), 18 + (r() * 10 | 0)); fungus(Math.round(Rr + (AW - Rr) * .55), 22 + (r() * 10 | 0));
    S.falls = [{ x: Math.round(L * .8), w: 6 }, { x: Math.round(Rr + 6), w: 5 }].filter(q => q.x > 0 && q.x < AW - 4).map(q => ({ ...q, top: Math.max(S.ceil[q.x], S.ceil[Math.min(AW - 1, q.x + q.w - 1)]) - 1 }));
    const imp = { sp: 4, ftT: .2, gl: [[5, 2, 3, '#ffd23a', .35]] };
    S.mobs = [mob('imp', 'walk', 4, 2, L - 18, imp), mob('imp', 'walk', L * .5, 2, L - 18, imp), mob('imp', 'walk', Rr + 10, Rr + 2, AW - 2, imp),
      mob('ghost', 'float', AW * .1, AW * .03, AW * .97, { y0: Math.round(AH * .26), sp: 4, bob: .6, amp: 6, flap: .45, trail: ['#e8e4e0', 3], gl: [[13, 12, 20, '#fff0e0', .2]] })];
    S.back = back; S.front = front;
  };
  DRAW.ember = {
    mid(c, S, t) {
      for (const q of S.falls) { S.px(c, q.x, q.top, q.w, S.sea - q.top, '#ff7a1a'); S.px(c, q.x + 1, q.top, q.w - 2, S.sea - q.top, '#ffa33a');
        for (let y = q.top + ((t * 7) % 12); y < S.sea; y += 12) S.px(c, q.x + 1 + ((Math.round(y) * 7) % Math.max(1, q.w - 2)), y, 1, 4, '#ffe08a'); }
    },
    top(c, S, t, dt) {
      const [L, Rr] = S.lava, y0 = S.sea; S.px(c, L, y0, Rr - L, S.AH - y0, '#e84f12');
      for (let x = L; x < Rr; x += 2) { const h = Math.round(1.5 + Math.sin(x * .25 + t * 1.4) * 1.2 + Math.sin(x * .07 - t * .8)); S.px(c, x, y0 - h, 2, h + 1, '#ff8a22'); S.px(c, x, y0 - h, 2, 1, '#ffd36a'); }
      for (let i = 0; i < 6; i++) { const ph = (t * .4 + i * .37) % 1, x = L + ((i * 97 + Math.floor(t * .4 + i * .37) * 53) % Math.max(1, Rr - L)); if (ph < .6) S.px(c, x, y0 + 2 - ph * 3, 2, 2, '#ffd36a'); }
      if (Math.random() < dt * 8) S.parts.push({ x: Math.random() * S.AW, y: S.AH - 4, vx: (Math.random() - .5) * 4, vy: -8 - Math.random() * 10, age: 0, life: 3 + Math.random() * 3, col: Math.random() < .5 ? '#ff9a3a' : '#ffd36a', s: 1 });
    },
    glow(c, S, t) { const [L, Rr] = S.lava; for (let x = L + 10; x < Rr; x += 24) S.glow(c, x, S.sea, 26, '#ff6a1f', .3 + Math.sin(t * 1.5 + x) * .05); for (const q of S.falls) S.glow(c, q.x + q.w / 2, S.sea - 30, 26, '#ff7a1a', .32);
      S.ambers.forEach(([x, y], i) => S.glow(c, x, y, 9, '#ffc04a', .35 + Math.sin(t * 2 + i) * .07)); },
    dust: '#84302a',
  };

  PAINT.void = (S, r) => {
    const { AW, AH } = S, gy = S.gy = AH - 34, [back, b] = mk(AW, AH), [front, f] = mk(AW, AH);
    bands(b, AW, AH, [[0, '#05030b'], [.5, '#120a26'], [1, '#22103e']], 6);
    for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) { const d = Math.abs((y - AH * .35) - (x - AW * .5) * -.35) / (AH * .16); if (d > 1) continue; const q = r(); if (q < (1 - d) * .5) dot(b, x, y, q < (1 - d) * .12 ? '#7a3f9e' : q < (1 - d) * .3 ? '#4a2470' : '#2f1752'); }
    S.stars = []; for (let i = 0; i < AW * AH / 90; i++) { const x = r() * AW | 0, y = r() * AH | 0, q = r(); dot(b, x, y, q < .2 ? '#ffffff' : q < .5 ? '#c9b8ff' : '#6e5aa8'); if (q < .08) S.stars.push([x, y, r() * 7]); }
    const farIsle = (cx, top, w) => { const rows = Math.max(3, Math.round(w / 5)); for (let k = 0; k < rows; k++) { const hw = Math.round(w / 2 * (1 - k / rows) ** .8); rc(b, cx - hw, top + k * 2, hw * 2, 2, k === 0 ? '#3a2860' : '#2a1a48'); } };
    for (let i = 0; i < 6; i++) farIsle(r() * AW, AH * (.2 + r() * .5), 10 + r() * 24);
    S.floor.fill(AH + 40);
    const island = (x0, cols, top) => { for (let k = 0; k < cols; k++) blk(f, 'pale', x0 + k * 16, top); setCol(S.floor, x0, x0 + cols * 16, top);
      const w = cols * 16, cx = x0 + w / 2, depth = Math.round(w * .55);
      for (let k = 0; k < depth; k++) { const q = k / depth, hw = Math.round(w / 2 * (1 - q) ** 1.15 / 2) * 2 + (r() < .3 ? 1 : 0), col = mix('#b4ad74', '#3e3858', q * .9);
        rc(f, cx - hw, top + 16 + k, hw * 2, 1, col); if (r() < .4) dot(f, cx - hw + (r() * hw * 2 | 0), top + 16 + k, mix(col, '#000000', .2)); dot(f, cx - hw, top + 16 + k, mix(col, '#ffffff', .1)); }
      for (let i = 0; i < cols * 2; i++) { const xx = x0 + 4 + (r() * (w - 8) | 0), qq = Math.abs(xx - cx) / (w / 2), yy = top + 16 + Math.round(depth * (1 - qq) ** .87 * .9); rc(f, xx, yy, 1, 1 + (r() * 4 | 0), '#4a4266'); }
      return [x0, x0 + w]; };
    S.cryst = [];
    const lc = Math.max(3, Math.round(AW * .22 / 16)), rcN = Math.max(3, Math.round(AW * .2 / 16)), lx = -16, rx = AW - rcN * 16 + 16;
    const [la, lb] = island(lx, lc, gy), [ra, rb] = island(rx, rcN, gy + 8);
    const pillar = (x, h, gem) => { const top = S.floor[clampX(S, x + 8)]; for (let k = 1; k <= h; k++) blk(f, 'obsid', x, top - 16 * k); if (gem) S.cryst.push([x + 8, top - 16 * h - 9]); return top - 16 * h; };
    const towerTop = pillar(lx + 32, 5, false), bs = 16 / 5; S.hero = { x: lx + 32 - bs / 2 - 5, y: gy, base: gy, colX: lx + 32 - bs, bs, n: Math.round((gy - towerTop) / bs), d: 1 }; pillar(rx + 16, 3, true);
    island(Math.round(AW * .17), 2, Math.round(AH * .3)); island(Math.round(AW * .78), 1, Math.round(AH * .18));
    // Purple plants rooted in the islands' tops.
    const plant = (x, h) => { const base = S.floor[clampX(S, x)] - 1; let xx = x; for (let y = 0; y < h; y++) { rc(f, xx, base - y, 2, 1, y % 5 === 0 ? '#93609f' : '#7a4a8e'); if (y % 6 === 5) { const d = r() < .5 ? -1 : 1, bl = 2 + (r() * 3 | 0); for (let i = 1; i <= bl; i++) dot(f, xx + d * i + (d > 0 ? 1 : 0), base - y, '#7a4a8e'); rc(f, xx + d * (bl + 1) - (d < 0 ? 1 : 0), base - y - 2, 2, 2, '#d9b3ff'); } if (r() < .2 && y > 2) xx += r() < .5 ? -1 : 1; } rc(f, xx - 1, base - h - 2, 4, 3, '#e6c8ff'); };
    for (const x of [lx + 58, lb - 12]) if (x > la + 4 && x < lb - 4 && Math.abs(x - (lx + 40)) > 10) plant(x, 16 + (r() * 12 | 0));
    for (const x of [ra + 36, rb - 22]) if (x > ra + 4 && x < Math.min(AW, rb) - 4 && Math.abs(x - (rx + 24)) > 10) plant(x, 14 + (r() * 10 | 0));
    S.portal = [lx + 80, gy - 18];
    S.back = back; S.front = front;
  };
  DRAW.void = {
    mid(c, S, t) {
      for (const [x, y, p] of S.stars) { const k = Math.sin(t * 1.4 + p); if (k > .5) S.px(c, x, y, 1, 1, '#ffffff'); if (k > .9) { S.px(c, x - 1, y, 3, 1, '#e8dcff'); S.px(c, x, y - 1, 1, 3, '#e8dcff'); } }
      if (!S.shoot || t - S.shoot.t0 > 1) { if (!S.nextShoot) S.nextShoot = t + 2; if (t > S.nextShoot) { S.shoot = { t0: t, x: S.AW * Math.random(), y: Math.random() * S.AH * .4 }; S.nextShoot = t + 3 + Math.random() * 5; } }
      if (S.shoot && t - S.shoot.t0 < 1) { const k = t - S.shoot.t0, x = S.shoot.x - k * 60, y = S.shoot.y + k * 30; for (let i = 0; i < 12; i++) S.px(c, x + i * 2, y - i, 1, 1, rgba('#f0d8ff', 1 - i / 12)); }
    },
    top(c, S, t, dt) {
      S.cryst.forEach(([x, y], i) => { const yy = y + Math.round(Math.sin(t * 1.6 + i) * 1.5), w = [5, 3, 1, 3][Math.floor(t * 4 + i) % 4];
        S.px(c, x - 3, yy - 3, 6, 6, '#3a1440'); S.px(c, x - w / 2, yy - 4, w, 8, '#ff7ad9'); S.px(c, x - 4, yy - w / 2, 8, w, '#ff7ad9'); S.px(c, x - 1, yy - 1, 2, 2, '#ffffff'); });
      if (Math.random() < dt * 4) S.parts.push({ x: Math.random() * S.AW, y: S.AH, vx: (Math.random() - .5) * 2, vy: -4 - Math.random() * 5, age: 0, life: 8, col: Math.random() < .5 ? '#b58aff' : '#ff9ae8', s: 1 });
      fight(c, S, t, dt);
    },
    glow(c, S, t) { S.cryst.forEach(([x, y], i) => S.glow(c, x, y + Math.sin(t * 1.6 + i) * 1.5, 24, '#ff5ad0', .42 + Math.sin(t * 3 + i) * .06)); fightGlow(c, S, t); },
    dust: '#bdb57c',
  };

  // ----- the Starfall dragon and the knight fighting it from the top of a tower -----
  function fillPoly(c, S, pts, col) {
    let y0 = Infinity, y1 = -Infinity; for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + .5, xs = [];
      for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= yc) !== (by <= yc)) xs.push(ax + (yc - ay) / (by - ay) * (bx - ax)); }
      xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) { const a = Math.round(xs[k]), b = Math.round(xs[k + 1]); if (b > a) S.px(c, a, y, b - a, 1, col); } }
  }
  function disc(c, S, cx, cy, rx, ry, col) { for (let y = -Math.ceil(ry); y < Math.ceil(ry); y++) { const q = 1 - ((y + .5) / ry) ** 2; if (q <= 0) continue; const hw = rx * Math.sqrt(q); S.px(c, Math.round(cx - hw), Math.round(cy) + y, Math.max(1, Math.round(hw * 2)), 1, col); } }
  function seg(c, S, x0, y0, x1, y1, col) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) S.px(c, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, col); }
  // A big black dragon seen side-on: a long swaying tail, a spined body, a neck and horned head, and two bat wings
  // beating slowly. d is the way it faces; lit 1 tints it for a hit, lit 2 turns it white as it dies.
  function dragon(c, S, x, y, d, t, lit) {
    const [B, B2, SP, M, MF] = lit === 2 ? ['#f4eeff', '#ffffff', '#ffffff', '#dcd4f4', '#b8b0d0'] : lit ? ['#3a2836', '#4a3444', '#a08ca8', '#2c1e2a', '#1c141c'] : ['#0d0b14', '#262234', '#5e5876', '#17121f', '#09070e'];
    const X = v => x + d * v, f = Math.sin(t * 3.4), sx = Math.max(.15, Math.abs(d));
    const box = (ax, ay, bx, by, col) => S.px(c, Math.min(X(ax), X(bx)), y + ay, Math.abs(X(bx) - X(ax)), by - ay, col);
    const wing = (ox, mem, bone) => { const sx = 1 + ox, sy = -3, ex = sx - 4, ey = sy - 2 - 12 * f, tx = ex - 16, ty = ey - 2 - 5 * f, mx = -10 + ox, my = 0;
      const p1 = [tx + (mx - tx) * .33, ty + (my - ty) * .33 + 4], p2 = [tx + (mx - tx) * .66, ty + (my - ty) * .66 + 2];
      fillPoly(c, S, [[X(sx), y + sy], [X(ex), y + ey], [X(tx), y + ty], [X(p1[0]), y + p1[1]], [X(p2[0]), y + p2[1]], [X(mx), y + my]], mem);
      seg(c, S, X(sx), y + sy, X(ex), y + ey, bone); seg(c, S, X(ex), y + ey, X(tx), y + ty, bone); seg(c, S, X(ex), y + ey, X(p1[0]), y + p1[1], bone); seg(c, S, X(ex), y + ey, X(p2[0]), y + p2[1], bone); };
    wing(5, MF, B2);
    for (let i = 16; i >= 0; i--) { const u = i / 16, tx = -8 - u * 30, ty = 1 + Math.sin(t * 2.2 - u * 4) * 3 * u + u * 2, r = 3.2 * (1 - u) + .8; disc(c, S, X(tx), y + ty, r * sx, r, B); if (i % 2 === 0 && i < 15) S.px(c, X(tx), y + ty - r - 1, 1, 1, SP); }
    box(-7, 2, -3, 8, B); box(-8, 8, -2, 9, SP); box(3, 2, 6, 7, B); box(3, 7, 8, 8, SP);
    disc(c, S, X(0), y, 10 * sx, 4.5, B); box(-6, 3, 7, 4, B2); for (let i = -8; i <= 8; i += 3) S.px(c, X(i), y - 5, 1, 1, SP);
    const sway = Math.sin(t * 1.5);
    for (let i = 0; i <= 8; i++) { const u = i / 8, nx = 8 + u * 10, ny = -1 - u * 7 + sway * u, r = 3 - u * .8; disc(c, S, X(nx), y + ny, r * sx, r, B); if (i % 2) S.px(c, X(nx), y + ny - r - 1, 1, 1, SP); }
    const hx = 21, hy = -9 + sway;
    fillPoly(c, S, [[X(hx - 3), y + hy - 3], [X(hx + 4), y + hy - 3], [X(hx + 9), y + hy - 1], [X(hx + 9), y + hy + 1], [X(hx + 2), y + hy + 2], [X(hx - 3), y + hy + 2]], B);
    box(hx + 1, hy + 2, hx + 8, hy + 3, B2); seg(c, S, X(hx - 2), y + hy - 3, X(hx - 7), y + hy - 7, SP); seg(c, S, X(hx), y + hy - 3, X(hx - 4), y + hy - 8, SP);
    wing(0, M, SP);
    const ex = X(hx + 4), ey = y + hy - 2; S.px(c, ex, ey, 1, 1, lit === 2 ? '#ffffff' : '#ffb03a'); return [ex + .5, ey + .5];
  }
  // The fight, after a speedrunner's zero cycle: the dragon flies in from off the top right and glides round a slow, wide
  // loop across the sky, coming down near the knight's tower each lap and turning gradually. Meanwhile the knight builds a
  // column of small blocks against the tower's side, jumping and placing one under himself each time, until he stands
  // level with its top, then sets two blocks of cover beside him. Whenever the swoop brings the dragon within reach he
  // sets off bed after bed against it. Behind the menus that first pass kills it: it falls, a portal opens past the
  // tower and the knight leaps in (then the portal carries the view home). Behind a game the fight never ends.
  function fight(c, S, t, dt) {
    const H = S.hero, P = S.P, F = S.fight || (S.fight = { t0: t, hp: 5, ph: 'climb', step: 0, built: 0, cover: 0, put: false, pt: 0, next: 0, bolts: [], booms: [], lit: 0, throwT: 0, x: S.AW + 70, y: S.AH * .08, d: -1, fs: -1 });
    const burst = (x, y, n, cols, v) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = v * (.3 + Math.random()); S.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: 20, age: 0, life: .5 + Math.random() * .6, col: cols[i % cols.length], s: Math.random() < .4 ? 2 : 1 }); } };
    const bs = H.bs, top = H.base - bs * H.n;
    F.pt += dt; F.lit = Math.max(0, F.lit - dt); F.throwT = Math.max(0, F.throwT - dt);
    if (F.ph === 'climb') { const k = Math.min(1, F.pt / .42);
      if (k >= .5 && !F.put) { F.put = true; F.built++; burst(H.colX + bs / 2, H.base - bs * F.built + bs / 2, 3, ['#9a9ca6', '#6d7079', '#c4c6cc'], 8); }
      H.y = H.base - bs * F.step - bs * k - 3 * Math.sin(k * Math.PI);
      if (k >= 1) { F.step++; F.pt = 0; F.put = false; if (F.step >= H.n) F.ph = 'cover'; } }
    else if (F.ph !== 'jump') H.y = top;
    if (F.ph === 'cover' && F.pt >= .4) { F.pt = 0; F.cover++; F.throwT = .2; if (F.cover >= 2) F.ph = 'fight'; }
    // The loop: its left end dips to just over the knight's head; the right end rides high. In from off-screen first.
    if (F.ph !== 'dying' && F.ph !== 'portal' && F.ph !== 'jump' && F.ph !== 'done') {
      const xL = H.x + 28, xR = S.AW * .9, yL = top - 28, yR = S.AH * .18, w = TAU / 18, th = Math.max(0, t - F.t0 - 4) * w;
      let nx = (xL + xR) / 2 + (xR - xL) / 2 * Math.cos(th), ny = yR + (yL - yR) * (1 - Math.cos(th)) / 2 + S.AH * .06 * Math.sin(th);
      const ek = Math.min(1, (t - F.t0) / 4); if (ek < 1) { const e = ek * ek * (3 - 2 * ek); nx = S.AW + 70 + (nx - S.AW - 70) * e; ny = S.AH * .08 + (ny - S.AH * .08) * e; }
      if (dt && Math.abs(nx - F.x) > 1e-3) F.d = nx > F.x ? 1 : -1; F.x = nx; F.y = ny; }
    else if (F.ph === 'dying') F.y -= dt * 3;
    F.fs += (F.d - F.fs) * Math.min(1, dt * 3);
    H.d = F.ph === 'jump' ? (S.portal[0] >= H.x ? 1 : -1) : F.x > H.x + 5 ? 1 : -1;
    // Beds go off one after another while the dragon is within reach.
    const hx0 = H.x + (H.d > 0 ? 8 : 1), hy0 = H.y - 14;
    if (F.ph === 'fight' && dt) { F.next -= dt; if (F.next <= 0 && Math.hypot(F.x - hx0, F.y - hy0) < 38) { F.next = .45; F.throwT = .2; F.bolts.push({ x: hx0, y: hy0, age: 0 }); } }
    for (const b of F.bolts) { const dx = F.x - b.x, dy = F.y - b.y, dd = Math.hypot(dx, dy) || 1, step = Math.min(dd, 160 * dt); b.x += dx / dd * step; b.y += dy / dd * step; b.age += dt;
      if (dd < 5 || dd <= 160 * dt) { b.hit = true; F.booms.push({ x: b.x, y: b.y, age: 0 }); F.lit = .14; burst(b.x, b.y, 22, ['#ffb03a', '#ff6a1a', '#c8302a', '#ffd8a0'], 30); if (S.finale && F.ph === 'fight' && --F.hp <= 0) { F.ph = 'dying'; F.pt = 0; F.bolts = []; } } }
    F.bolts = F.bolts.filter(b => !b.hit && b.age < 1.5);
    for (const b of F.booms) b.age += dt; F.booms = F.booms.filter(b => b.age < .5);
    if (F.ph === 'dying') { if (Math.random() < dt * 30) burst(F.x + (Math.random() - .5) * 30, F.y + (Math.random() - .5) * 10, 3, ['#f0d8ff', '#ffffff', '#b58aff'], 18);
      if (F.pt >= 3) { burst(F.x, F.y, 60, ['#f0d8ff', '#ffffff', '#b58aff', '#ff7ad9'], 45); F.ph = 'portal'; F.pt = 0; } }
    else if (F.ph === 'portal' && F.pt >= 1.2) { F.ph = 'jump'; F.pt = 0; }
    else if (F.ph === 'jump' && F.pt >= 1.3) { F.ph = 'done'; F.pt = 0; }
    // The knight's column and his two blocks of cover on the tower top.
    for (let i = 0; i < F.built; i++) { const x = H.colX, y = H.base - bs * (i + 1);
      S.px(c, x, y, bs, bs, i % 3 ? '#7d7f88' : '#878a93'); S.px(c, x, y, bs, bs * .25, '#9a9ca6'); S.px(c, x + bs * .7, y, bs * .3, bs, '#5d6068'); S.px(c, x, y + bs * .8, bs, bs * .2, '#44464e'); }
    for (let i = 0; i < F.cover; i++) { const x = H.colX + bs, y = top - bs * (i + 1); S.px(c, x, y, bs, bs, '#241a34'); S.px(c, x, y, bs, bs * .25, '#3e2e58'); S.px(c, x + bs * .7, y, bs * .3, bs, '#140e1e'); }
    if (F.ph === 'climb' || F.ph === 'cover' || F.ph === 'fight' || F.ph === 'dying') F.eye = dragon(c, S, F.x, F.y, F.fs, t, F.ph === 'dying' ? (Math.floor(F.pt * 9) % 2 === 0 ? 2 : 0) : F.lit > 0 ? 1 : 0);
    { const img = sprImg('bed', 0), W = img.width * P, Hb = img.height * P;   // the beds tumble end over end
      for (const b of F.bolts) { c.save(); c.translate(Math.round(b.x * P), Math.round(b.y * P)); c.rotate(Math.floor(b.age / .06) % 4 * Math.PI / 2); c.drawImage(img, -W / 2, -Hb / 2, W, Hb); c.restore(); } }
    for (const b of F.booms) { const r = 2 + b.age * 30; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; S.px(c, b.x + Math.cos(a) * r, b.y + Math.sin(a) * r, 1, 1, b.age < .2 ? '#ffc070' : '#ff8a3a'); } }
    if (F.ph === 'portal' || F.ph === 'jump' || F.ph === 'done') { const k = F.ph === 'portal' ? Math.min(1, F.pt) : 1; ring(c, S.portal[0] * P, S.portal[1] * P, (1 - (1 - k) ** 3) * 14 * P, t, P, null); }
    if (F.ph !== 'done' && !(F.ph === 'jump' && F.pt > 1.1)) {
      let hx = H.x, hy = H.y - 16; const fr = (F.ph === 'fight' || F.ph === 'cover') && F.throwT > 0 ? 1 : 0;
      if (F.ph === 'jump') { const k = Math.min(1, F.pt / 1.1), [px, py] = S.portal; hx = H.x + (px - 5 - H.x) * k; hy = H.y - 16 + (py - 8 - (H.y - 16)) * k * k - Math.sin(k * Math.PI) * 22; }
      const img = sprImg('knight', fr), X = Math.round(hx * P), Y = Math.round(hy * P), W = img.width * P, Hh = img.height * P;
      if (H.d < 0) { c.save(); c.translate(X + W, Y); c.scale(-1, 1); c.drawImage(img, 0, 0, W, Hh); c.restore(); } else c.drawImage(img, X, Y, W, Hh);
      if (F.ph === 'jump' && F.pt > .9) burst(hx + 5, hy + 8, 2, ['#7af0e0', '#d8c8ff'], 12);
    }
  }
  function fightGlow(c, S, t) {
    const F = S.fight; if (!F) return;
    for (const b of F.booms) S.glow(c, b.x, b.y, 26 * (1 - b.age / .5) + 6, '#ff7a2a', .55 * (1 - b.age / .5));
    if (F.eye && F.ph !== 'portal' && F.ph !== 'jump' && F.ph !== 'done') S.glow(c, F.eye[0], F.eye[1], 4, '#ffb03a', .7);
    if (F.ph === 'dying') { const k = Math.min(1, F.pt / 3), P = S.P; c.globalAlpha = .3 * k; c.fillStyle = '#f0d8ff';
      for (let i = 0; i < 10; i++) { c.save(); c.translate(F.x * P, F.y * P); c.rotate(i / 10 * TAU + t * .7); c.fillRect(0, -P * (1 + k * 2), P * (24 + 50 * k), P * (2 + k * 4)); c.restore(); }
      S.glow(c, F.x, F.y, 30 + 30 * k, '#d8b8ff', .5 * k); }
    if (F.ph === 'portal' || F.ph === 'jump' || F.ph === 'done') S.glow(c, S.portal[0], S.portal[1], 30, '#5ad8d0', .45);
  }

  // ----- one scene for each realm and canvas size -----
  function scene(z, Wd, Hd, P) {
    const AW = Math.ceil(Wd / P), AH = Math.ceil(Hd / P), S = { z, AW, AH, P, parts: [], mobs: [], floor: new Int16Array(AW), ceil: new Int16Array(AW) };
    S.px = (c, x, y, w, h, col) => { c.fillStyle = col; const X = Math.round(x * P), Y = Math.round(y * P); c.fillRect(X, Y, Math.round((x + w) * P) - X, Math.round((y + h) * P) - Y); };
    S.spr = (c, img, x, y) => c.drawImage(img, Math.round(x * P), Math.round(y * P), img.width * P, img.height * P);
    S.glow = (c, x, y, rad, col, a) => { c.globalAlpha = Math.max(0, Math.min(1, a)); const s = rad * P * 2; c.drawImage(glowSpr(col), x * P - s / 2, y * P - s / 2, s, s); };
    PAINT[z](S, mulberry32(REALMS.indexOf(z) * 7919 + AW * 13 + AH));
    for (const m of S.mobs) { m.y0 = m.y0 || 0; stepMob(S, m, 0, 0); }
    return S;
  }
  const GL = new Map();
  function glowSpr(col) { let c = GL.get(col); if (c) return c; let g; [c, g] = mk(64, 64); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, rgba(col, 1)); gr.addColorStop(.3, rgba(col, .5)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); GL.set(col, c); return c; }
  function drawScene(c, S, t, dt) {
    c.imageSmoothingEnabled = false; c.drawImage(S.back, 0, 0, S.AW * S.P, S.AH * S.P);
    DRAW[S.z].mid(c, S, t, dt);
    c.drawImage(S.front, 0, 0, S.AW * S.P, S.AH * S.P);
    DRAW[S.z].top(c, S, t, dt);
    for (const m of S.mobs) { stepMob(S, m, t, dt); drawMob(c, S, m); }
    if (DRAW[S.z].over) DRAW[S.z].over(c, S, t);
    S.parts = S.parts.filter(q => (q.age += dt) < q.life && q.y > -4 && q.y < S.AH + 4); for (const q of S.parts) { q.vy += (q.g || 0) * dt; q.x += q.vx * dt; q.y += q.vy * dt; c.globalAlpha = Math.min(1, 2 * (1 - q.age / q.life)); S.px(c, q.x, q.y, q.s, q.s, q.col); } c.globalAlpha = 1;
    c.save(); c.globalCompositeOperation = 'lighter'; c.imageSmoothingEnabled = true; DRAW[S.z].glow(c, S, t); for (const m of S.mobs) mobGlow(c, S, m); c.restore(); c.globalAlpha = 1;
  }
  // The rumble before a realm changes: the view shakes and grit falls from the ceiling (or jumps off the ground).
  function rumble(S, k, dt) {
    if (Math.random() > dt * 16) return; const x = Math.random() * S.AW, top = S.ceil[clampX(S, x)];
    S.parts.push(top ? { x, y: top, vx: 0, vy: 4, g: 90, age: 0, life: 1.4, col: DRAW[S.z].dust, s: Math.random() < .3 ? 2 : 1 }
      : { x, y: Math.min(S.AH - 2, S.floor[clampX(S, x)]) - 1, vx: (Math.random() - .5) * 8, vy: -14 - Math.random() * 10, g: 70, age: 0, life: 1, col: DRAW[S.z].dust, s: 1 });
  }
  // The band of rock the camera slides through between two realms.
  const BAND = new Map();
  function band(c, to, Wd, y, h, P) {
    const AW = Math.ceil(Wd / P), AHb = Math.ceil(h / P) + 2, key = to + AW + 'x' + AHb; let img = BAND.get(key);
    if (!img) { let g; [img, g] = mk(AW, AHb); const seq = { surface: ['dirt', 'stone'], lush: ['stone', 'clay'], mine: ['slate', 'deep'], deep: ['deep', 'brick'], ember: ['ember', 'basaltS'], void: ['obsid', 'basaltS'] }[to];
      const r = mulberry32(AW + AHb); for (let yy = 0; yy < AHb; yy += 16) for (let x = 0; x < AW; x += 16) blk(g, seq[(yy / 16 + (r() < .3 ? 1 : 0)) % 2], x, yy); tint(g, 0, 0, AW, AHb, '#000000', .5); BAND.set(key, img); }
    c.imageSmoothingEnabled = false; c.drawImage(img, 0, Math.round(y), AW * P, AHb * P);
  }
  // The portal home from the Starfall isles: a starry ring opens over the left island, spins up, then swells past the
  // edges of the view with the Surface waiting inside it.
  function ring(c, cx, cy, R, t, P, inside) {
    if (R < 1) return;
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
    c.fillStyle = '#040a10'; c.fillRect(cx - R, cy - R, R * 2, R * 2);
    for (let i = 0; i < 90; i++) { const rr = ((i * 0.618) % 1 + t * .12) % 1, a = i * 2.4 + t * (1.4 - rr), d = R * (1 - rr), q = (i % 7) / 7;
      c.fillStyle = q < .35 ? '#7af0e0' : q < .7 ? '#3a8a9a' : '#d8c8ff'; c.fillRect(Math.round((cx + Math.cos(a) * d) / P) * P, Math.round((cy + Math.sin(a) * d) / P) * P, P, P); }
    if (inside) inside();
    c.restore();
    const n = Math.max(12, Math.round(TAU * R / (P * 2)));
    for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .6, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; c.fillStyle = i % 3 ? '#7af0e0' : '#c9a0ff'; c.fillRect(Math.round(x / P) * P - P / 2, Math.round(y / P) * P - P / 2, P, P); }
  }
  function portal(c, A, B, t, dt, k, Wd, Hd) {
    drawScene(c, A, t, dt);
    const P = A.P, cx = A.portal[0] * P, cy = A.portal[1] * P, r0 = 14 * P, far = Math.hypot(Math.max(cx, Wd - cx), Math.max(cy, Hd - cy)) + 6 * P;
    const open = Math.min(1, k / .3), grow = Math.max(0, (k - .45) / .55), eo = 1 - (1 - open) ** 3, eg = grow < .5 ? 4 * grow ** 3 : 1 - (-2 * grow + 2) ** 3 / 2;
    const R = r0 * eo + (far - r0) * eg; if (R < 1) return;
    const inner = R - 6 * P; ring(c, cx, cy, R, t, P, grow > 0 && inner > 0 ? () => { c.beginPath(); c.arc(cx, cy, inner, 0, TAU); c.clip(); drawScene(c, B, t, dt); } : null);
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .5 * (1 - grow); const s = R * 2.6; c.imageSmoothingEnabled = true; c.drawImage(glowSpr('#5ad8d0'), cx - s / 2, cy - s / 2, s, s); c.restore(); c.globalAlpha = 1;
  }

  // ----- which realm to show -----
  let force = scenePick('blocks', z => REALMS.includes(z)), menuCur = 0;
  const deepKey = 'wordfall-bl-deep';
  const lastDeep = () => { try { return Math.max(0, Math.min(5, +localStorage.getItem(deepKey) || 0)); } catch (e) { return 0; } };
  const saveDeep = n => { try { localStorage.setItem(deepKey, String(n)); } catch (e) {} };
  // How deep a game has dug: a realm deeper every two speed-ups. Puzzle Box never speeds up, so it digs with its clock
  // instead: a realm deeper every sixth of the time, reaching the last one near the end.
  function gameDepth() { try {
    const B = typeof game !== 'undefined' && game && game.me; if (!B) return 0;
    if (B.variant === 'puzzle') { const left = puzzleLeft(B); return left === Infinity ? 0 : Math.max(0, Math.min(5, Math.floor(6 * (1 - left / (B.timeLimit || PUZZLE_MS))))); }
    return Math.max(0, Math.min(5, Math.floor(B.rung() / 2)));
  } catch (e) { return 0; } }

  const ST = new WeakMap();
  function render(cv, dt, now, menu) {
    const dpr = Math.min(2, devicePixelRatio || 1), Wc = cv.clientWidth, Hc = cv.clientHeight; if (!Wc || !Hc) return;
    const Wd = Math.round(Wc * dpr), Hd = Math.round(Hc * dpr); if (cv.width !== Wd || cv.height !== Hd) { cv.width = Wd; cv.height = Hd; }
    let st = ST.get(cv); if (!st) ST.set(cv, st = { clock: 0, scenes: {}, cur: -1, from: -1, k: 1, rum: -1, pend: -1, gate: -1, next: 0 });
    st.clock += dt; const t = st.clock, P = Math.max(2, Math.round(Math.max(3, Math.round(Hc / 170)) * dpr)), calm = fxCalm();
    const fi = force ? REALMS.indexOf(force) : -1, busy = st.k < 1 || st.rum >= 0 || st.gate >= 0;
    const get = i => { const z = REALMS[i], key = z + Wd + 'x' + Hd + 'p' + P; let S = st.scenes[key]; if (!S) { for (const k in st.scenes) if (k.startsWith(z)) delete st.scenes[k]; S = st.scenes[key] = scene(z, Wd, Hd, P); } return S; };
    let want = st.cur;
    if (menu) {   // behind the menus: a picked realm holds still; otherwise move on every 20 seconds
      if (st.cur < 0) { st.cur = fi >= 0 ? fi : lastDeep(); st.next = t + 20; }
      if (fi >= 0) { if (st.rum >= 0) st.pend = fi; else if (st.cur !== fi && !busy) { if (calm) { st.cur = fi; st.k = 1; } else { st.rum = 0; st.pend = fi; } st.next = t + 20; } }
      else if (st.cur === 5) { const F = get(5).fight; if (!calm && !busy && F && F.ph === 'done') { st.from = 5; st.cur = 0; st.gate = .3; st.next = t + 20; } }
      else if (!calm && !busy && t >= st.next) { st.rum = 0; st.pend = st.cur + 1; }
      menuCur = st.cur;
    } else {   // behind a game: start where it started (a picked realm, or the Surface) and dig with the speed
      const gm = typeof game !== 'undefined' ? game : null; if (st.gm !== gm) { st.gm = gm; st.max = 0; st.cur = -1; st.rum = st.gate = -1; st.k = 1; if (gm && fi < 0) saveDeep(0); }
      const d = gameDepth(); want = Math.max(fi, d); if (gm && fi < 0 && d > st.max) { st.max = d; saveDeep(d); }
      if (st.cur < 0 || calm) { st.cur = want; st.k = 1; st.rum = -1; }
      else if (want !== st.cur && !busy) { st.rum = 0; st.pend = want; }
    }
    if (st.rum >= 0 && (st.rum += dt) >= .9) { st.rum = -1; const to = menu ? st.pend : want;
      if (to !== st.cur) { st.from = st.cur; st.cur = to; st.k = 0; } st.next = t + 20; }
    // Arriving in the Starfall isles starts the fight afresh; it can only end behind the menus when no realm is pinned.
    if (st.seen !== st.cur) { st.seen = st.cur; if (st.cur === 5) get(5).fight = null; }
    if (st.cur === 5 || st.from === 5) get(5).finale = menu && fi < 0;
    const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
    let shown = st.cur;
    if (st.gate >= 0) {
      st.gate = Math.min(1, st.gate + dt / 3); portal(c, get(st.from), get(st.cur), t, dt, st.gate, Wd, Hd); if (st.gate < .6) shown = st.from; if (st.gate >= 1) st.gate = -1;
    } else if (st.k < 1) {
      st.k = Math.min(1, st.k + dt / 1.8); const e = st.k < .5 ? 4 * st.k ** 3 : 1 - (-2 * st.k + 2) ** 3 / 2, bh = Hd * .45, D = Hd + bh, y = -e * D, down = st.cur > st.from;
      c.save(); c.translate(0, down ? y : -y); drawScene(c, get(st.from), t, dt); c.restore();
      band(c, REALMS[down ? st.cur : st.from], Wd, down ? Hd + y : -bh - y, bh, P);
      c.save(); c.translate(0, down ? Hd + bh + y : -(Hd + bh) - y); drawScene(c, get(st.cur), t, dt); c.restore();
      if (st.k < .5) shown = st.from;
    } else {
      const S = get(st.cur);
      if (st.rum >= 0) { const k = st.rum / .9, a = Math.min(1, k / .25) * Math.min(1, (1 - k) / .2) * P * .45; rumble(S, k, dt);
        c.save(); c.translate(Wd / 2 + Math.sin(t * 43) * a, Hd / 2 + Math.cos(t * 37) * a * .6); c.scale(1.005, 1.005); c.translate(-Wd / 2, -Hd / 2); drawScene(c, S, t, dt); c.restore(); }
      else drawScene(c, S, t, dt);
    }
    // The page's colours follow the realm on screen, swapping while the rock (or the portal) fills the view.
    const z = REALMS[shown]; if (document.documentElement.dataset.bl !== z) document.documentElement.dataset.bl = z;
  }

  let raf = 0, lastF = 0, spd = 1;
  function loop(now) {
    raf = 0;
    if (document.documentElement.dataset.skin !== 'blocks') return;
    raf = requestAnimationFrame(loop);
    const calm = fxCalm();
    if (now - lastF < (calm ? 1000 : 32)) return;
    const dt = calm || !lastF ? 0 : Math.min(.1, (now - lastF) / 1000) * spd; lastF = now;
    const tc = document.querySelector('#tScene .bl-cv'), gc = document.querySelector('#gScene .bl-cv');
    if (tc && tc.offsetParent && titleShown()) render(tc, dt, now, true);
    if (gc && gc.offsetParent) render(gc, dt, now, false);
  }
  return { REALMS, kick() { if (!raf) { lastF = 0; raf = requestAnimationFrame(loop); } },
    get realm() { return REALMS[menuCur] || 'surface'; }, get picked() { return force; },
    // The preview buttons (and tests) pin a realm: the menu holds on it and a game starts there (and still digs on);
    // picking it again lets the menu move on by itself.
    preview(z) { force = REALMS.includes(z) && force !== z ? z : ''; this.kick(); }, pick(z) { force = REALMS.includes(z) ? z : ''; this.kick(); },
    set speed(v) { spd = v; } };
})();
// The scene toggle on the home bar. Closed it shows one button: the arrows while the theme rotates (or follows the clock),
// or the number it holds. Clicking that opens it: the arrows, every number and the eye. Opening it from the arrows holds
// scene 1 straight away; picking a number holds that one and closes it; the arrows let the theme rotate again and close it.
// A click anywhere else closes it too. The pick is kept per theme.
const SCENE_MOD = { blocks: () => BLK, dive: () => DIVE, tower: () => SPELL };
let scnOpen = false;
const scnPeek = byId('scnPeek'), menuHidden = () => document.documentElement.classList.contains('sp-hide');
// Hide menu: shows the whole scene with only the toggle left on top; the eye stays out while the menu is hidden.
function hideMenu(on) {
  document.documentElement.classList.toggle('sp-hide', on); scnPeek.setAttribute('aria-pressed', String(on));
  const t = on ? 'Show menu' : 'Hide menu'; scnPeek.title = t; scnPeek.setAttribute('aria-label', t); markScene();
}
function markScene() {
  const id = document.documentElement.dataset.skin, M = SCENE_MOD[id] && SCENE_MOD[id]();
  if (!M) { scnOpen = false; if (menuHidden()) hideMenu(false); return; }
  const box = byId('scnBox'), set = box.querySelector(`.scn-set[data-for="${id}"]`), auto = set.querySelector('.scn-auto'), held = M.picked, open = scnOpen;
  const off = (el, v) => el.classList.toggle('scn-off', v), t = open ? auto.dataset.o : auto.dataset.t, eye = open || menuHidden();
  off(auto, !open && !!held); off(set.querySelector('.scn-sep'), !open); off(scnPeek, !eye); off(byId('scnPkSep'), !eye);
  set.querySelectorAll('.scn-nums button').forEach(b => { off(b, !open && b.dataset.z !== held); b.setAttribute('aria-pressed', String(open && b.dataset.z === held)); });
  box.toggleAttribute('data-open', open); auto.setAttribute('aria-expanded', String(open)); auto.title = t; auto.setAttribute('aria-label', t);
}
byId('scnBox').addEventListener('click', e => {
  const id = document.documentElement.dataset.skin; if (!SCENE_MOD[id]) return;
  if (e.target.closest('#scnPeek')) { hideMenu(!menuHidden()); return; }
  const b = e.target.closest('button[data-z]'); if (!b) return;
  const M = SCENE_MOD[id](), first = b.closest('.scn-set').querySelector('.scn-nums button').dataset.z;
  const z = !scnOpen ? (M.picked || first) : b.classList.contains('scn-auto') ? '' : b.dataset.z;
  scnOpen = !scnOpen;
  if (z !== M.picked) { M.pick(z); let all = {}; try { all = JSON.parse(store.get('wordfall-scene') || '{}') || {}; } catch {} all[id] = M.picked; store.set('wordfall-scene', JSON.stringify(all)); }
  markScene();
});
document.addEventListener('pointerdown', e => { if (scnOpen && !byId('scnBox').contains(e.target)) { scnOpen = false; markScene(); } }, true);
const SKIN_WAS = { frost: 'dive', ember: 'crt', royal: 'lantern', neon: 'arena', pocket: 'note' };
function applySkin(id) {
  id = SKIN_WAS[id] || id;
  const hxArch = THEMES.some(t => t.id === id && t.archived);
  if (!THEMES.some(t => t.id === id) || !unlockedIds().includes(id) || hxArch) id = 'pxclassic';
  const was = document.documentElement.dataset.skin;
  document.documentElement.dataset.skin = id;
  const hxT = THEMES.find(t => t.id === id), hxK = hxT && hxT.px || '';
  if (hxK) document.documentElement.dataset.px = hxK; else delete document.documentElement.dataset.px;
  setTimeout(() => hxSet(hxK));
  if (!hxArch) store.set('wordfall-skin', id);
  if (id !== 'dive') document.documentElement.classList.remove('dv-intro');
  if (was !== id || !byId('gScene').childElementCount) { byId('tScene').innerHTML = themeScene(id, 'menu'); byId('gScene').innerHTML = themeScene(id, 'game'); }
  scnOpen = false; markScene();
}
// Each theme's scene: behind the menus (#tScene) and, quieter, behind a game (#gScene). Classic's menu scene is the
// sun, grid floor and tile rain already in the page. Pixel pieces are drawn as crisp SVG rectangles.
function themeScene(id, where) {
  const G = where === 'game', R = mulberry32(G ? 11 : 7), r = (a, b) => a + R() * (b - a), n = k => Array.from({ length: k }, (_, i) => i);
  const f1 = v => v.toFixed(1), side = () => R() < .5 ? r(1, 9) : r(89, 98), pick = a => a[Math.floor(R() * a.length)];
  const rc = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const pix = (cls, w, h, k, body, style = '') => `<svg class="${cls}"${style ? ` style="${style}"` : ''} width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${body}</svg>`;
  // A pixel disc drawn row by row; fill(dx, dy) returns a colour (dx, dy from -1 to 1) or null.
  const disc = (rad, ox, oy, fill) => { let b = '';
    for (let y = 0; y < 2 * rad; y++) { let run = null;
      for (let x = 0; x <= 2 * rad; x++) { const dx = (x - rad + .5) / rad, dy = (y - rad + .5) / rad, c = x < 2 * rad && dx * dx + dy * dy <= 1 ? fill(dx, dy) : null;
        if (run && run.c === c) { run.w++; continue; } if (run && run.c) b += rc(ox + run.x, oy + y, run.w, 1, run.c); run = { x, w: 1, c }; } }
    return b; };
  if (THEMES.some(t => t.id === id && t.px)) return '<canvas class="hx-cv hx-b" aria-hidden="true"></canvas><canvas class="hx-cv hx-f" aria-hidden="true"></canvas>';
  if (id === 'classic') return G ? '<div class="cl-sun"></div><div class="cl-hz"></div><div class="cl-floor"><i></i></div>' : '';
  if (id === 'dive') { setTimeout(() => DIVE.kick()); return '<canvas class="dv-cv" aria-hidden="true"></canvas><i class="dv-scan"></i>'
    + (G ? '' : '<div class="dv-logo"><b>WORDFALL</b><i>Spell across · cash in down</i><small>' + (matchMedia('(pointer: coarse)').matches ? 'Double-tap' : 'Double-click') + ' to open the menu</small></div>'); }
  if (id === 'arena') {
    const crowd = (s, cc) => `<div class="ar-crowd ${s}" style="--cc:${cc}">${n(cc * 22).map(() => { const ko = R() < .1, hit = !ko && R() < .08;
      return `<i class="${ko ? 'ko' : hit ? 'hit' : ''}" style="--h:${Math.round(r(15, 85))}%;animation-delay:-${f1(r(0, 3))}s"></i>`; }).join('')}</div>`;
    return n(G ? 50 : 70).map(() => `<i class="ar-star" style="left:${f1(r(0, 100))}%;top:${f1(r(0, 100))}%;opacity:${r(.2, .9).toFixed(2)}"></i>`).join('')
      + '<div class="ar-ring"></div><div class="ar-ring b"></div><i class="ar-spot l"></i><i class="ar-spot r"></i>'
      + (G ? crowd('l', 4) + crowd('r', 4) : ['l', 'r'].map(s => `<div class="ar-side ${s}">${n(96).map(() => `<i class="ar-b${R() < .05 ? ' ko' : ''}" style="--h:${Math.round(r(10, 62))}%"></i>`).join('')}</div>`).join(''));
  }
  if (id === 'note') {
    const C = ['#ffe46b', '#ff8fb1', '#7ce0a0', '#8fd3ff', '#f3f1ea'];
    const D = [[50, 50, 'M25 5c8 6 10 18 6 30H19C15 23 17 11 25 5zM19 35l-6 8h8M31 35l6 8h-8'], [40, 40, 'M20 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'],
      [90, 40, 'M5 30c20-20 40 10 60-8M58 14l8 8-10 4'], [44, 44, 'M6 22a16 16 0 1032 0a16 16 0 10-32 0M16 18h.1M28 18h.1M15 28c4 4 10 4 14 0'],
      [52, 40, 'M6 34l5-22 10 12 5-18 5 18 10-12 5 22z'], [34, 48, 'M20 3L6 27h10l-4 18 17-26H18z'], [56, 36, 'M12 30a9 9 0 010-18 12 12 0 0122-4 9 9 0 019 13 7 7 0 01-3 9z'],
      [44, 44, 'M22 22m-3 0a3 3 0 106 0a7 7 0 10-14 0a11 11 0 1022 0a15 15 0 10-30 0'], [48, 30, 'M4 22q6-14 10 0t10 0 10 0 10 0'], [40, 40, 'M20 34S6 25 6 15a7 7 0 0114-3 7 7 0 0114 3c0 10-14 19-14 19z']];
    const dd = k => { const [w, h, p] = D[k % D.length]; return `<svg class="nb-doodle" style="left:${f1(side())}%;top:${f1(r(3, 90))}%;stroke:${C[k % C.length]};rotate:${Math.round(r(-18, 18))}deg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${p}"/></svg>`; };
    return '<div class="nb-margin"></div>' + [14, 50, 86].map(y => `<i class="nb-hole" style="top:${y}%"></i>`).join('') + n(G ? 10 : 12).map(dd).join('')
      + (G ? '' : [['#ffe46b', 3, 70, -6], ['#ff8fb1', 92, 30, 5], ['#7ce0a0', 91, 82, -4]].map(([c, x, y, a]) => `<i class="nb-sticky" style="--c:${c};left:${x}%;top:${y}%;rotate:${a}deg"></i>`).join(''));
  }
  if (id === 'crt') return '<div class="cr-pgrid"></div><div class="cr-vig"></div><div class="cr-bezel"></div>';
  if (id === 'lantern') {
    const lan = c => `<svg width="36" height="58" viewBox="0 0 30 48"><rect x="11" y="0" width="8" height="3" fill="#3a2a1a"/><ellipse cx="15" cy="19" rx="18" ry="20" fill="${c}" opacity=".16"/><rect x="2" y="3" width="26" height="32" rx="12" fill="${c}"/><path d="M4 11h22M4 19h22M4 27h22" stroke="#00000033" stroke-width="1.2"/><rect x="11" y="35" width="8" height="3" fill="#3a2a1a"/><path d="M15 38v8" stroke="${c}" stroke-width="2"/></svg>`;
    const L = G ? [[3, 10], [7, 26], [93, 16], [97, 5]] : [[3, 6], [6.5, 20], [10, 4], [90, 12], [93.5, 24], [97, 6]], cols = ['#e0453a', '#ff7a4a', '#ffb04a'];
    return '<div class="ln-moon"></div><div class="ln-mist"></div><svg class="ln-hills" viewBox="0 0 1200 320" preserveAspectRatio="none"><path d="M0 320V150l120-70 110 60 140-110 160 120 110-50 170 90 130-80 140 70 120-40v180z" fill="#1d2848"/><path d="M0 320V220l180-60 160 50 200-80 220 90 160-40 280 50v90z" fill="#27325a"/><path d="M0 320v-50l260-30 300 30 330-40 310 40v50z" fill="#30304f"/></svg>'
      + L.map(([x, d], i) => `<span class="ln-hang" style="left:calc(${x}% - 18px);--d:${d}vh;animation-delay:-${f1(i * .7)}s"><i></i>${lan(cols[i % 3])}</span>`).join('')
      + n(G ? 8 : 12).map(() => `<i class="ln-petal" style="left:${f1(r(10, 100))}%;animation-duration:${f1(r(10, 18))}s;animation-delay:-${f1(r(0, 18))}s"></i>`).join('')
      + n(G ? 10 : 14).map(() => `<i class="ln-fly" style="left:${f1(side())}%;top:${f1(r(30, 90))}%;animation-delay:-${f1(r(0, 5))}s"></i>`).join('');
  }
  if (id === 'blocks') { setTimeout(() => BLK.kick()); return '<canvas class="bl-cv" aria-hidden="true"></canvas>'; }
  if (id === 'tower') { setTimeout(() => SPELL.kick()); return '<canvas class="sp-cv" aria-hidden="true"></canvas>'; }
  if (id === 'cosmos') {
    const ring = (front, cx, cy, rx, ry) => { let b = '';
      for (let y = -ry; y < ry; y++) { if (front ? y < 0 : y >= 0) continue; let run = null;
        for (let x = -rx; x <= rx; x++) { const e = ((x + .5) / rx) ** 2 + ((y + .5) / ry) ** 2, c = x < rx && e <= 1 && e >= .55 ? (e > .85 ? '#c9902a' : '#ffd166') : null;
          if (run && run.c === c) { run.w++; continue; } if (run && run.c) b += rc(cx + run.x, cy + y, run.w, 1, run.c); run = { x, w: 1, c }; } }
      return b; };
    const planet = (dx, dy) => { const l = -(dx * .62 + dy * .78), band = dy > .05 && dy < .22;
      if (l < -.5) return '#2e2370'; if (l < -.15) return band ? '#c2508f' : '#4a3aa8'; if (l > .62) return '#b7a8ff'; return band ? '#ff7ab8' : (Math.floor((dy + 1) * 6) % 2 ? '#6a4fd6' : '#5d45c4'); };
    const moon = (dx, dy) => { const l = -(dx * .7 + dy * .7), cr = (dx + .3) ** 2 + (dy - .1) ** 2 < .05 || (dx - .35) ** 2 + (dy + .3) ** 2 < .03; return cr ? '#8a86a0' : l > .5 ? '#ece8f6' : l < -.4 ? '#6e6a80' : '#bcb8cc'; };
    const k = G ? 4 : 3, ship = '<svg class="cs-ship" width="72" height="36" viewBox="0 0 18 9" shape-rendering="crispEdges"><g class="fl"><rect x="0" y="3" width="3" height="3" fill="#ff9f43"/><rect x="0" y="4" width="1" height="1" fill="#ffd166"/></g>'
      + rc(6, 0, 3, 1, '#8f7bff') + rc(6, 1, 4, 1, '#8f7bff') + rc(5, 2, 8, 1, '#cfd6ff') + rc(4, 3, 11, 1, '#e8ecff') + rc(4, 4, 13, 1, '#e8ecff') + rc(17, 4, 1, 1, '#e8ecff') + rc(4, 5, 11, 1, '#b8c0e8') + rc(5, 6, 8, 1, '#cfd6ff') + rc(6, 7, 4, 1, '#8f7bff') + rc(6, 8, 3, 1, '#8f7bff') + rc(11, 3, 2, 2, '#5ef2c8') + '</svg>';
    return '<div class="cs-neb"></div>' + n(G ? 70 : 90).map(() => { const t = R(); return `<i class="cs-st${t < .12 ? ' x' : t < .4 ? ' b' : ''}${R() < .3 ? ' tw' : ''}" style="left:${f1(r(0, 100))}%;top:${f1(r(0, 100))}%;animation-delay:-${f1(r(0, 2.2))}s"></i>`; }).join('')
      + pix('cs-planet', 100, 60, k, ring(false, 50, 30, 46, 9) + disc(20, 30, 10, planet) + ring(true, 50, 30, 46, 9)) + pix('cs-moon', 16, 16, k, disc(7, 1, 1, moon))
      + ship + n(2).map(i => `<i class="cs-shoot" style="left:${70 + i * 15}%;top:${8 + i * 20}%;animation-delay:-${i * 4.5}s"></i>`).join('');
  }
  if (id === 'maker') {
    // Course parts drawn on a 24px grid: grass ground, dirt, hard block, ice, wood.
    const B = 24, T = G ? 'mkg' : 'mkm';
    const bev = (x, y, lt, dk) => `<path d="M${x} ${y}h${B}l-4 4h${8 - B}v${B - 8}l-4 4z" fill="${lt}"/><path d="M${x + B} ${y + B}h${-B}l4 -4h${B - 8}v${8 - B}l4 -4z" fill="${dk}"/>`;
    const ol = (x, y) => `<rect x="${x + 1}" y="${y + 1}" width="${B - 2}" height="${B - 2}" rx="2" fill="none" stroke="#2a1606" stroke-width="2"/>`;
    const blk = (x, y, k) => {
      if (k === 'g') return `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="#c98a4b"/><rect x="${x}" y="${y}" width="${B}" height="8" fill="#58c444"/><path d="M${x + 1} ${y + 8}h4v2h5v-2h5v2h5v-2h3" fill="none" stroke="#2f8a2a" stroke-width="2"/><rect x="${x + 5}" y="${y + 14}" width="2" height="2" fill="#a2622c"/><rect x="${x + 15}" y="${y + 17}" width="2" height="2" fill="#a2622c"/><rect x="${x + 10}" y="${y + 20}" width="2" height="2" fill="#a2622c"/>` + ol(x, y);
      if (k === 'd') return `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="#c98a4b"/><rect x="${x + 6}" y="${y + 5}" width="2" height="2" fill="#a2622c"/><rect x="${x + 16}" y="${y + 10}" width="2" height="2" fill="#a2622c"/><rect x="${x + 8}" y="${y + 17}" width="2" height="2" fill="#a2622c"/>` + ol(x, y);
      if (k === 'h') return `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="#b9bfce"/>${bev(x, y, '#eef1f8', '#7d8496')}<rect x="${x + 7}" y="${y + 7}" width="${B - 14}" height="${B - 14}" fill="#c9ced9"/>` + ol(x, y);
      if (k === 'i') return `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="#8fe0ff"/><path d="M${x + 4} ${y + 12}l8 -8h4l-12 12zM${x + 10} ${y + 20}l10 -10v3l-7 7z" fill="#ffffffb0"/>` + ol(x, y);
      if (k === 'w') return `<rect x="${x}" y="${y}" width="${B}" height="${B}" fill="#c47a3a"/><path d="M${x} ${y + 8}h${B}M${x} ${y + 16}h${B}" stroke="#93531f" stroke-width="2"/><circle cx="${x + 5}" cy="${y + 4}" r="1.2" fill="#93531f"/><circle cx="${x + 19}" cy="${y + 12}" r="1.2" fill="#93531f"/>` + ol(x, y);
      return ''; };
    const coin = (x, y) => `<ellipse class="mkb-coin" cx="${x}" cy="${y}" rx="6" ry="8" fill="#ffd21f" stroke="#2a1606" stroke-width="2"/>`;
    const cloud = () => `<i class="mkb-cloud" style="--w:${Math.round(r(90, 170))}px;top:${f1(r(6, G ? 40 : 46))}%;animation-duration:${Math.round(r(90, 150))}s;animation-delay:-${Math.round(r(0, 150))}s"></i>`;
    const hills = [[2, 150, 90, 'b'], [9, 110, 62, ''], [86, 170, 110, 'b'], [93, 120, 70, '']].map(([x, w, h, b]) => `<i class="mkb-hill ${b}" style="left:${x}%;width:${w}px;height:${h}px"></i>`).join('');
    const ground = `<svg class="mkb-ground" width="100%" height="48"><defs><pattern id="${T}g" width="${B}" height="${B}" patternUnits="userSpaceOnUse">${blk(0, 0, 'g')}</pattern><pattern id="${T}d" width="${B}" height="${B}" patternUnits="userSpaceOnUse">${blk(0, 0, 'd')}</pattern></defs><rect width="100%" height="${B}" fill="url(#${T}g)"/><rect y="${B}" width="100%" height="${B}" fill="url(#${T}d)"/></svg>`;
    if (G) return n(4).map(cloud).join('') + hills + ground;
    // Left: editing. A parts palette, a half-built course, and the cursor dropping a block into the dashed slot.
    const slot = (i, body, on) => `<rect x="${22 + i * 44}" y="18" width="36" height="36" rx="9" fill="#f4f6fb" stroke="${on ? '#ffd21f' : '#0b1228'}" stroke-width="${on ? 4 : 2}"/>${body}`;
    const mini = (i, k) => `<g transform="translate(${28 + i * 44} 24)">${blk(0, 0, k)}</g>`;
    const edit = `<svg class="mkb-edit" width="290" height="300" viewBox="0 0 290 300">
      <rect x="10" y="8" width="230" height="56" rx="16" fill="#16203ccc" stroke="#0b1228" stroke-width="3"/>
      ${slot(0, mini(0, 'g'), true)}${slot(1, mini(1, 'h'))}${slot(2, `<ellipse cx="128" cy="36" rx="7" ry="9.5" fill="#ffd21f" stroke="#2a1606" stroke-width="2"/>`)}
      ${slot(3, mini(3, 'i'))}${slot(4, `<path d="M198 46h12M204 46V28M204 28l9 5-9 5" fill="none" stroke="#2a1606" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M204 28l9 5-9 5z" fill="#ff8a3d"/>`)}
      ${blk(20, 276, 'g')}${blk(44, 252, 'g')}${blk(44, 276, 'd')}${blk(68, 228, 'g')}${blk(68, 252, 'd')}${blk(68, 276, 'd')}
      ${blk(122, 170, 'h')}${blk(146, 170, 'h')}<rect class="mkb-slot" x="171" y="171" width="22" height="22" rx="3" fill="#ffffff22" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>
      <g class="mkb-pop">${blk(170, 170, 'h')}</g>${coin(146, 140)}${coin(170, 128)}</svg>`;
    const cur = `<i class="mkb-cur"><svg width="30" height="34" viewBox="0 0 15 17"><path d="M1 1v12.5l3.2-3 2.2 5.2 2.3-1-2.2-5.1h4.4z" fill="#fff" stroke="#0b1228" stroke-width="1.3" stroke-linejoin="round"/></svg><b><svg width="24" height="24" viewBox="0 0 24 24">${blk(0, 0, 'h')}</svg></b></i>`;
    // Right: test play. A start arrow, platforms, the run's dotted trail, and a goal gate with its moving bar.
    const trail = 'M30 249L50 249Q72 150 94 179L130 179Q150 92 170 119L186 119Q214 70 228 249L252 249';
    const play = `<svg class="mkb-play" width="290" height="260" viewBox="0 0 290 260">
      <path d="M22 260V214" stroke="#6b3f1e" stroke-width="5"/><path d="M8 196h22l10 10-10 10H8z" fill="#ff8a3d" stroke="#2a1606" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 206h14M23 201l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      ${blk(70, 190, 'w')}${blk(94, 190, 'w')}${blk(118, 190, 'w')}${blk(150, 130, 'i')}${blk(174, 130, 'i')}
      <path d="${trail}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 9" opacity=".9"/>
      ${coin(94, 150)}${coin(150, 96)}${coin(210, 120)}
      <rect x="234" y="112" width="8" height="148" rx="3" fill="#3a3f52" stroke="#0b1228" stroke-width="2"/><rect x="270" y="112" width="8" height="148" rx="3" fill="#3a3f52" stroke="#0b1228" stroke-width="2"/>
      <circle cx="238" cy="110" r="6" fill="#ffd21f" stroke="#0b1228" stroke-width="2"/><circle cx="274" cy="110" r="6" fill="#ffd21f" stroke="#0b1228" stroke-width="2"/>
      <rect class="mkb-tape" x="242" y="130" width="28" height="7" rx="2" fill="#ff5a4e" stroke="#0b1228" stroke-width="1.6"/></svg>
      <i class="mkb-run"><b>W</b></i>
      <svg class="mkb-clap" width="52" height="46" viewBox="0 0 26 23"><rect x="2" y="9" width="22" height="13" rx="2" fill="#24304f" stroke="#0b1228" stroke-width="1.6"/><g class="mkb-clapt"><path d="M2 8.5l21 -5 1 4 -21 5z" fill="#f7f7f7" stroke="#0b1228" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 7.6l2.6 3.6M11 6.4l2.6 3.6M16 5.2l2.6 3.6" stroke="#161616" stroke-width="2.4"/></g><path d="M11 13v6l5-3z" fill="#ffd21f"/></svg>`;
    return n(5).map(cloud).join('') + hills + `<div class="mkb-l">${edit}${cur}</div><div class="mkb-r">${play}</div>` + ground;
  }
  return '';
}
applySkin(store.get('wordfall-skin') || 'pxclassic');
