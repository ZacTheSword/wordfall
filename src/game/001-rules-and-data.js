/* ================= Rules & data ================= */
const H_POINTS = { 3: 30, 4: 60, 5: 120 };
const FULL_POINTS = 600, V_PER_LETTER = 25;
// Battles (not Puzzle Box) run 5 minutes on a countdown, then overtime until the match is decided. Their phases:
//   0:00 opening: attacks land at half strength and wait 8s in the meter, so there's time to breathe (and go for the bonus word).
//   1:00 mid game: attacks at full strength and 5s in the meter; stretched pieces always carry a power letter.
//   2:30 half time: bots start to slip up more.
//   3:00 end game: a layer of bedrock forms under everyone, then two more (3:40 and 4:20).
//   5:00 overtime: a fourth layer, ×12 speed, a red glow, and the clock counts up.
// Speed follows the clock, the same for everyone: from the game speed's start it climbs every 30s to ×9.8 at 4:30.
const MATCH_MS = 300000;
const VS_MID_MS = 60000, VS_HALF_MS = 150000, VS_END_MS = 180000;
const BED_AT = [180000, 220000, 260000, 300000];   // when each layer of bedrock forms (the last as overtime starts)
const VS_STEP_MS = 30000, VS_STEPS = 9;           // a speed-up every 30s, nine of them
const VS_TOP_X = 9.8, OT_X = 12, RUSH_TOP_X = 14; // speed at 4:30, in overtime, and the most a speed-up attack can push it
const VS_WAIT_OPEN_MS = 8000, VS_WAIT_MS = 5000;  // how long a battle's attacks wait in the meter: the first minute, then after
const QUEUE_GAP_MS = 1500;        // queued attacks land one by one, this far apart
const ORB_EVERY = 5;
const L_CHANCE = 0.12;
const RUSH_MS = 12000;
const SOFT_MS = VS_MID_MS;      // battles: attacks land at half strength for this long (the opening minute)
const SOFT_RUSH_MS = 10000;     // ...where a speed-up gives half its extra speed, for this long
const CRACK_HOLD = 3;           // a cracked tile breaks once this many letters are stacked on it
// Rot & Thaw: the seasons turn. Summer first, then a blizzard, round and round.
const ROT_SUMMER_MS = 40000;      // summer: speeds up as it goes
const ROT_WINTER_MS = 40000;      // winter (blizzard): slow drops, ice letters, snow
const ROT_WINTER_PACE = 1.7;      // winter drop interval multiplier (bigger = slower)
const ROT_SUMMER_RAMP = 0.45;     // by the end of summer drops are this much quicker
const ICE_CHANCE = 1;             // every blizzard piece carries at least one ice letter
const SNOW_MS = 10000;            // untouched letters are fully snowed in after 10s of winter
const ROT_DECAY_MS = 20000;       // summer: an untouched banked word rots into rubble after 20s
const ROT_ORB_MS = 8000;          // summer: letters next to a power letter rot much faster
const ICE_MULT = 1.5;             // words completed by thawed ice
const FIRE_MULT = 3;              // words using an ignited letter
const POWER_CD_MS = 3000;         // a power can't be used again until 3s after the last one
// Word of the day: a common six-letter word, so spelled across it fills a whole row. Score it for x2 on your final score.
const WOTD_POOL = ('action active advice almost animal answer anchor appear arrive artist autumn bakery banana barrel basket '
  + 'battle beauty before behind better beyond bottle bounce branch breath bridge bright bronze bubble bucket '
  + 'butter button camera candle canyon carpet castle cattle celery center chance change charge cheese cherry '
  + 'choice circle clever closet cloudy coffee collar comedy copper corner cotton cousin create credit cruise '
  + 'damage dancer debate decide degree desert design detail dinner direct doctor dollar domain donkey double '
  + 'dragon drawer during easily editor effort eleven empire energy engine enough escape estate except expert '
  + 'fabric family famous farmer father figure finger finish flight flower follow forest forget formal fossil '
  + 'frozen future galaxy garage garden gather gentle ginger glance global golden gravel growth guitar hammer '
  + 'handle happen harbor health heaven helmet honest island jacket jungle kettle kitten ladder launch lawyer '
  + 'leader legend lesson letter liquid little lizard lovely magnet manner marble market master meadow member '
  + 'memory method middle mirror modern moment monkey mother motion museum native nature needle normal number '
  + 'object office orange orchid oyster palace parade parent pencil pepper planet player pocket poetry potato '
  + 'public puzzle rabbit rescue record remote repair result reward ribbon rocket saddle safety salmon sample '
  + 'school screen season secret silver simple singer sister smooth spider spirit spring square stable statue '
  + 'strong studio summer sunset supply survey switch symbol talent temple tennis thirty thread throne ticket '
  + 'timber tomato travel turkey turtle useful valley velvet violet visual voyage walnut wander warmth weekly '
  + 'window winter wisdom wizard wonder yellow zipper ').trim().split(' ');
const wotdList = () => { const l = WOTD_POOL.filter(w => w.length === 6 && DICT.has(w)); return l.length ? l : ['garden']; };
const pickWotd = h => { const l = wotdList(); return l[(h >>> 0) % l.length]; };
const newRun = () => ({ len: { 3: 0, 4: 0, 5: 0, 6: 0 }, list: [], chains: 0, maxChain: 0, vert: 0, full: 0, iceWords: 0, fireWords: 0,
  iceThawed: 0, iceShattered: 0, iceMelted: 0, rotted: 0, rottedWords: 0, burned: 0, powers: {},
  forgot: 0, eaten: 0, saved: 0, blankWords: 0, bounties: 0, bountyMax: 1, bountyMissed: 0, litWords: 0, crossings: 0, rockWords: 0, gemWords: 0, mossGrown: 0, events: 0, blasted: 0, wilds: 0, tilts: 0,
  combos: 0, maxCombo: 0, bonusWords: 0, bannedHits: 0 });
const BURN_MS = 900;              // burning rot: flames, then it crumbles away
const BURN_MIN = 0.05;            // how rotten a letter must be before it can burn
const MELT_MS = 10000;            // and take 10s of summer to melt
// Game modes a board can run. (Ranked isn't a mode: it's a way to play, still to come.)
const VARIANTS = { classic: { name: 'Classic' }, rot: { name: 'Rot & Thaw', icon: '❄' }, amnesia: { name: 'Amnesia' },
  bounty: { name: 'Bounty', icon: '🎯' }, puzzle: { name: 'Puzzle Box', icon: '🧩' }, chaos: { name: 'Chaos Carnage', icon: '🌀' },
  dig: { name: 'Gold Rush' }, blitz: { name: 'Blitz' } };
// Every mode on the picker. A mode marked soon: true shows its card, but Play stays locked. One marked wip: true is playable
// but still in development, and wears a Work in progress label wherever modes are picked.
const MODES = {
  classic: { name: 'Classic', diff: 'easy' }, puzzle: { name: 'Puzzle Box', icon: '🧩', diff: 'easy' },
  bounty: { name: 'Bounty', icon: '🎯', diff: 'easy', wip: true }, rot: { name: 'Rot & Thaw', icon: '❄', diff: 'mid' },
  chaos: { name: 'Chaos Carnage', icon: '🌀', diff: 'mid', wip: true }, amnesia: { name: 'Amnesia', diff: 'hard', wip: true },
  dig: { name: 'Gold Rush', diff: 'mid', wip: true }, blitz: { name: 'Blitz', diff: 'mid' },
};
const isWip = k => !!MODES[k]?.wip;
const WIP_TIP = 'Work in progress: still in development, so its rules and scoring may change';
// How hard each mode is: shown on its card in Change mode and as a tag on the play card.
// Accolades: earned by your place on a day's Today's drop (1st 10, 2nd 7, 3rd 5, 4th to 10th 2, everyone else 1).
// A day's drop is over everywhere at 12:00 UTC the next day (the last time zone's midnight); then its reward
// waits in your Inbox until you claim it. The all-time board ranks players by the accolades they've claimed.
const ACC_PAY = [[1, 10], [2, 7], [3, 5], [10, 2], [Infinity, 1]];
const accPay = place => ACC_PAY.find(([p]) => place <= p)[1];
const ACC_DAYS = 14;                       // rewards wait two weeks to be claimed
const accReadyAt = day => Date.parse(day + 'T00:00:00Z') + 36 * 3600e3;
const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
// The accolade: a gold medal with a star, on two ribbons.
const ACC_SVG = '<path d="M7.7 12.4 5.2 20.3l3.2-.8 1.9 2.8 2.2-7.5z" fill="#ff5f8f"/><path d="M16.3 12.4l2.5 7.9-3.2-.8-1.9 2.8-2.2-7.5z" fill="#d9437a"/>'
  + '<circle cx="12" cy="9" r="7" fill="#b07a12"/><circle cx="12" cy="9" r="5.8" fill="#ffd34d"/>'
  + '<path d="M12 5.4l.85 2.43 2.57.06-2.04 1.56.74 2.46L12 10.45l-2.12 1.46.74-2.46-2.04-1.56 2.57-.06z" fill="#a8700c"/>';
const accIcon = (cls = '') => `<svg class="acc-ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ACC_SVG}</svg>`;
const acc = { pend: [], loaded: false, off: false, uid: undefined, at: 0, told: new Set() };
const DIFF = { easy: { name: 'Easy', n: 1 }, mid: { name: 'Intermediate', n: 2 }, hard: { name: 'Hard', n: 3 } };
const diffTag = (k, cls = '') => { const d = MODES[k] && DIFF[MODES[k].diff]; if (!d) return '';
  return `<span class="dif ${cls}" data-d="${MODES[k].diff}" title="Difficulty: ${d.name}">${d.name}</span>`; };
const MODE_KEYS = Object.keys(MODES), isSoon = k => !!MODES[k]?.soon;
// "❄ Rot & Thaw" for any mode but Classic (which needs no label).
const modeTag = k => MODES[k] && k !== 'classic' ? MODES[k].name : '';
// Today's drop. Up to 28 Nov 2026 it rolled a mode by the date (the newer modes joined on 28 Nov), so those days keep theirs.
// 29 and 30 Nov took turns: Puzzle Box, Classic. From 1 Dec it alternates Classic and Puzzle Box, starting with Classic.
const DAILY_V1 = ['classic', 'rot', 'classic'], DAILY_V2 = ['classic', 'rot', 'amnesia', 'bounty', 'classic', 'puzzle', 'chaos'], DAILY_V2_FROM = '2026-11-28';
const DAILY_V3 = ['puzzle', 'classic', 'rot'], DAILY_V3_FROM = '2026-11-29';
const DAILY_V4 = ['classic', 'puzzle'], DAILY_V4_FROM = '2026-12-01';
// Days since a start date, counted in whole calendar days.
const dayN = (day, from) => { const [y, m, d] = day.split('-').map(Number), [y0, m0, d0] = from.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y0, m0 - 1, d0)) / 864e5); };
const dailyVariant = day => {
  day = String(day);
  if (day >= DAILY_V4_FROM) return DAILY_V4[((dayN(day, DAILY_V4_FROM) % 2) + 2) % 2];
  if (day >= DAILY_V3_FROM) return DAILY_V3[((dayN(day, DAILY_V3_FROM) % 3) + 3) % 3];
  const L = day < DAILY_V2_FROM ? DAILY_V1 : DAILY_V2; return L[hashStr('wordfall-mode:' + day) % L.length];
};
// How common each letter is, for single letters (wildcards, fillers when a mode bans letters).
const LETTER_W = { e: 12, t: 9, a: 8, o: 8, i: 7, n: 7, s: 6, h: 6, r: 6, d: 4, l: 4, u: 3, c: 3, m: 2.5, w: 2, f: 2, g: 2, y: 2, p: 2, b: 1.5, v: 1, k: 1, j: .2, x: .2, q: .1, z: .1 };
