/* ----- Chaos Carnage: a new rule takes over every 35s ----- */
const CHAOS_FIRST = 15000;               // the first one starts 15s in
const CHAOS_LEN = 25000;                 // each lasts 25s
const CHAOS_GAP = 10000;                 // then 10s of normal play
const CHAOS_WARN = 5000;                 // a 5s warning before each
const ROCK_EVERY = 6000;                 // Rockslide: 2 stones every 6s
const CHAOS = {
  tilt: { icon: '⇆', name: 'Tilt', what: 'Tiles slide to one side after every drop' },
  bombs: { icon: '💣', name: 'Bombs', what: 'Every other piece blasts the tiles around it' },
  backwards: { icon: '↩', name: 'Backwards', what: 'Words count backwards too: TAC is CAT' },
  wild: { icon: '★', name: 'Wildcards', what: 'Every other piece has a ★: the best letter' },
  giants: { icon: '🧱', name: 'Giants', what: 'Every piece has three or four letters' },
  drought: { icon: '🏜', name: 'Vowel drought', what: 'No A, E, I, O or U fall' },
  hyper: { icon: '⚡', name: 'Hyper', what: 'Drops fall twice as fast · words score ×2' },
  jackpot: { icon: '⭐', name: 'Jackpot', what: 'Every word scores ×3' },
  rockslide: { icon: '🪨', name: 'Rockslide', what: 'Two stones tumble in every 6 seconds' },
};
// Points multiplier: +0.2 per speed-up past Normal's starting speed, so x3 at top speed.
const MULT_STEP = 0.2;
// ...and from block 40 they come faster and hit harder.
const HAZARD_TIERS = [
  { from: 0,   every: 10, stones: 2 },
  { from: 40,  every: 7,  stones: 3 },
  { from: 80,  every: 5,  stones: 3 },
  { from: 120, every: 4,  stones: 4 },
];
const hazardTier = dropped => { let t = 0; HAZARD_TIERS.forEach((x, i) => { if (dropped >= x.from) t = i; }); return t; };
// Lock delay: how long a piece can sit on the ground (and be shuffled or rotated) before it sticks.
const LOCK_MS = 400;              // after the last move or rotation
const LOCK_RESETS = 4;            // moves/rotations that restart that timer, per row reached
const LOCK_MAX_MS = 1500;         // hard limit on time spent on the ground at one height
// One speed ladder for every game speed. Rung 0 is Normal's starting speed; each rung up is 1.25x
// faster, and rung 10 (about x9.3) is the top speed for everyone.
const SPEED_STEP = 1.25;          // each speed-up is 1.25x faster
const TOP_RUNG = 10;              // the top speed: Normal reaches it at the 100th block
// Game speed, picked on every play card. All three climb the same ladder to the same top speed:
//   Slow   starts 3 rungs down; its first 3 speed-ups come every 20 blocks, then every 10 like Normal.
//   Normal starts at rung 0 and speeds up every 10 blocks.
//   Fast   starts 3 rungs up (about double speed) and speeds up every 10 blocks.
// Points follow the rung you're on (x1 up to x3, never below x1), times the speed's bonus:
// Slow x0.8, Normal x1, Fast x1.25. ms scales the short-lived caps (finale, seasons, fast drops).
const PACES = {
  slow: { name: 'Slow', start: -3, easy: 3, bonus: 0.8, ms: 2 },
  normal: { name: 'Normal', start: 0, easy: 0, bonus: 1, ms: 1 },
  fast: { name: 'Fast', start: 3, easy: 0, bonus: 1.25, ms: 0.5 },
};
// Blocks from the start of the ramp to the k-th speed-up, and speed-ups after n blocks.
function paceStepAt(p, k) { const e = PACES[p].easy; return k <= e ? 20 * k : 20 * e + 10 * (k - e); }
function paceSteps(p, n) { const P = PACES[p], e = P.easy; n = Math.max(0, n);
  return Math.min(TOP_RUNG - P.start, n < 20 * e ? Math.floor(n / 20) : e + Math.floor((n - 20 * e) / 10)); }
// The points multiplier on a rung for a speed, and how it reads (x1, x1.25, x3.75).
const rungMult = (p, r) => (1 + MULT_STEP * Math.max(0, r)) * PACES[p].bonus;
const fmtX = v => '×' + String(+(+v).toFixed(2));
const paceTag = p => PACES[p] ? `<span class="ptag p-${p}" title="Played at ${PACES[p].name} speed">${PACES[p].name}</span>` : '';
// Puzzle Box is always Slow, so its runs are tagged with the box size instead.
const boxTag = z => { const S = PUZZLE_SIZES[pzSizeOf(z)]; return `<span class="ptag p-box" title="Played in the ${S.name} box (${S.n}×${S.n})">${S.n}×${S.n}</span>`; };
const isBox = r => !!r && r.variant === 'puzzle' && !!r.box8;
const runTag = r => isBox(r) ? boxTag(r.size) : paceTag(r.pace);
const PACE_KEYS = ['slow', 'normal', 'fast'];
const paceOf = p => PACES[p] ? p : 'normal';
const blocksToTop = p => paceStepAt(paceOf(p), TOP_RUNG - PACES[paceOf(p)].start);
const INCOMING_MS = 3000;         // attacks wait this long in the meter before they land
const FINALE_MS = 60000;          // the last minute before overtime speeds everyone up             // you can hold one Clear at a time            // how long a speed-up attack lasts
const ATTACKS = ['stretch', 'stones', 'speed'];  // in a battle every power letter you score, every word down and every full row fire these in turn
// Battles: long words hit harder. 5 letters score x1.5 and send a stone, 6 or more (down) score x2 and send two.
const longX = len => len >= 6 ? 2 : len === 5 ? 1.5 : 1;
const longStones = len => len >= 6 ? 2 : len === 5 ? 1 : 0;
// More points from the scoring word = more stones (1 to 4).
const stonesFor = pts => pts >= 300 ? 4 : pts >= 120 ? 3 : pts >= 60 ? 2 : 1;
const SHAPES = {
  D: [[0,0],[1,0]],              // 2×1 pair
  L: [[0,0],[0,1],[1,1]],        // rare L
  I3: [[0,0],[1,0],[2,0]],       // stretched pair (attack)
  L4: [[0,0],[0,1],[0,2],[1,2]], // stretched L (attack)
  O: [[0,0]],                    // Puzzle Box's ★ tile
};
const ORB = {
  clear:   { icon: '⌫', name: 'Clear', what: 'Clear bottom row' },
  ignite:  { icon: '🔥', name: 'Ignite', what: 'Ignite your next block' },
  scramble:{ icon: '🔀', name: 'Scramble', what: 'Scramble landing spot' },
  stones:  { icon: '▦', name: 'Stones' },
  stretch: { icon: '⇲', name: 'Stretch' },
  speed:   { icon: '⚡', name: 'Speed-up' },
  freeze:  { icon: '', name: 'Freeze', what: 'Freeze the clock for 6s' },   // Blitz (its icon is drawn in CSS)
};
const POWERS = ['clear', 'scramble', 'ignite', 'freeze'];   // you can hold one of these at a time
// soft: the battle's opening minute, when a speed-up gives half the extra speed for SOFT_RUSH_MS.
const attackLabel = (k, n, soft) => k === 'stones' ? `${n} stone${n > 1 ? 's' : ''}` : k === 'stretch' ? 'a stretched piece' : soft ? `${SOFT_RUSH_MS / 1000}s of faster drops` : `${RUSH_MS / 1000}s of fast drops`;
/* Dominoes are real English letter pairs, weighted by how often they appear in words. */
const PAIRS = {
  th:36, he:31, in:24, er:21, an:20, re:19, on:18, at:15, en:15, nd:12, ti:13, es:13, or:13, te:12, ed:12,
  is:11, it:11, al:11, ar:11, st:10, to:10, nt:9, ng:8, se:9, ha:9, as:9, ou:8, io:6, le:8, ve:7,
  co:8, me:8, de:8, hi:8, ri:7, ro:7, ic:7, ne:7, ea:7, ra:7, ce:6, li:6, ch:6, ll:5, be:6,
  ma:6, si:5, om:5, ur:5, ow:5, ay:4, ee:4, oo:3, sh:4, ly:3, ss:3, ai:4, ie:3, ut:4, ot:4,
  ap:3, ip:3, op:3, up:3, ag:3, ig:3, og:2, ug:2, ab:3, ob:2, ad:4, id:4, od:2, am:4, um:3,
  im:3, ac:3, ec:2, el:4, il:3, ol:3, ul:2, ew:2, aw:2, ck:3, wh:2, wa:3, we:3, wi:3, fo:3,
  fa:2, fi:3, pa:3, pe:3, pi:2, po:3, pr:2, pl:2, bl:2, br:2, cr:2, gr:2, tr:3, dr:2, ga:2,
  go:2, ge:3, mo:4, mi:3, mu:2, no:4, na:3, ni:3, lo:4, la:4, lu:2, sa:3, so:3, su:2, ta:3,
  tu:2, da:2, di:3, do:3, du:2, ba:3, bo:3, bu:2, ca:4, cu:2, ho:4, hu:2, ke:2, ki:2, ye:2,
  yo:2, ts:3, rs:3, ns:2, ds:2, sp:2, sl:1, sm:1, sn:1, sw:1, of:4, if:2, ft:1, ff:1, ex:1, qu:.8,
  ze:.5, jo:.6, ja:.4, vi:1.2, va:.8, vo:.8, ov:.8, iv:.8, av:.8, ev:.8, ox:.5, ax:.5,
};
const TRIPLES = {
  the:10, and:8, ing:8, ent:5, ion:5, her:4, for:4, ter:4, est:4, ers:4, ate:4, all:4, ver:3, res:3,
  are:4, ear:4, art:3, one:4, out:4, own:3, eat:3, use:3, ice:3, age:3, ore:4, red:3, end:4, low:3,
  top:3, sea:3, tea:3, ran:3, tan:3, pan:3, cat:3, dog:2, hot:3, pin:3, sit:3, lit:3, ten:3, net:3,
  den:2, mat:3, rat:3, sat:3, men:2, hen:2, oil:2, air:2, ace:2, ape:2, ink:2, ant:3, ask:2, old:3,
};
const isV = ch => 'aeiou'.includes(ch);
const vowelCount = s => [...s].filter(isV).length;

function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function todayStr() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
// localStorage, with an in-memory copy for when the browser blocks storage.
const store = {
  mem: new Map(),
  get(k) { try { const v = localStorage.getItem(k); if (v !== null) return v; } catch {} return this.mem.has(k) ? this.mem.get(k) : null; },
  set(k, v) { this.mem.set(k, String(v)); try { localStorage.setItem(k, v); } catch {} if (syncSt) syncTouch(k); },
};
// Seed words: typed on the play card (or in an online room); empty means a fresh random seed each game.
// Control, zero-width and text-direction characters become spaces (seeds travel between players in online rooms).
const normSeed = t => String(t || '').replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁦-⁩]/g, ' ').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40);
let seedWords = normSeed(store.get('wordfall-seed'));
// "#1234567890" in the seed box replays that exact seed (the copy-seed buttons hand these out).
const seedNum = w => { const m = /^#(\d{1,10})$/.exec(String(w || '').trim()); return m && +m[1] < 2 ** 32 ? +m[1] >>> 0 : null; };
const pickSeed = () => { const sw = runSeed(), n = seedNum(sw); return n != null ? n : sw ? hashStr('wordfall-seed:' + sw) : (Math.random() * 2 ** 32) >>> 0; };
const dayOf = t => { const d = new Date(+t || 0); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
// A copied Today's drop seed brings back that day's word of the day too.
function dailyDayOf(seed) {
  const d = new Date();
  for (let k = 0; k < 400; k++) { const day = dayOf(d.getTime()); if (hashStr('wordfall3:' + day) === seed) return day; d.setDate(d.getDate() - 1); }
  return '';
}
const runWotd = seed => pickWotd(hashStr('wordfall-wotd:' + (dailyDayOf(seed) || seed)));
// Today's drop's word. On a Puzzle Box day it's the box's first bonus word (4 letters), the same for everyone;
// otherwise the 6-letter word of the day.
// A Puzzle Box day's box size, rolled from the date (29 Nov 2026 rolls Medium).
const dailyPzSize = day => PZ_KEYS[hashStr('wordfall-pzsize:' + day) % PZ_KEYS.length];
// Today's drop on the leaderboard: the box size on a Puzzle Box day (every run that day used the same box), else the speed.
const dayTag = sp => { const t = todayStr(); if (dailyVariant(t) !== 'puzzle') return paceTag(sp);
  const S = PUZZLE_SIZES[dailyPzSize(t)]; return `<span class="ptag p-box" title="Today's drop: the ${S.name} box (${S.n}×${S.n})">${S.name}</span>`; };
const dailyWord = day => { if (dailyVariant(day) !== 'puzzle') return pickWotd(hashStr('wordfall-wotd:' + day));
  const l = bonusPool(PUZZLE_BONUS_FROM).filter(w => DICT.has(w)); return l.length ? l[(hashStr('wordfall-pzbonus:' + day) >>> 0) % l.length] : 'word'; };
// What a run's copy-seed button copies: its seed words, or "#" and its seed number.
const seedCode = r => r && r.sw ? String(r.sw) : r && r.seed != null && +r.seed >= 0 ? '#' + (+r.seed >>> 0) : '';
const fmtTime = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const fmtUp = ms => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

