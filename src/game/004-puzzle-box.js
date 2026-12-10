/* ----- Puzzle Box: five minutes to pack a box with words ----- */
const PUZZLE_MS = 300000;                // the clock (solo, and a battle's round)
const PUZZLE_WARN_MS = 60000;            // the one-minute warning
// Three box sizes. A smaller box starts with fewer wildcards but a bigger points multiplier; the bigger
// boxes have stones dropped in (up to `stones`, in clumps) to build around. Today's drop takes the size the date rolls (dailyPzSize).
const PUZZLE_SIZES = {
  // Pre-placed blocks: stones (about 15% of Medium and Large), gem squares, and moss blocks that spread.
  // Small gets far fewer of each, but all three kinds.
  s: { n: 8, name: 'Small', wilds: 3, x: 8, stones: 3, gems: 2, moss: 1, kinds: 3 },
  m: { n: 10, name: 'Medium', wilds: 4, x: 6, stones: 15, gems: 3, moss: 1, kinds: 3 },
  l: { n: 12, name: 'Large', wilds: 5, x: 4, stones: 22, gems: 4, moss: 2, kinds: 3 },
};
const PZ_KEYS = ['s', 'm', 'l'];
const pzSizeOf = k => PUZZLE_SIZES[k] ? k : 's';
const PUZZLE_WILDS = PUZZLE_SIZES.s.wilds;   // wildcards to spend (by box size): each turns your piece into a ★ tile
const PUZZLE_WILD_MAX = 5;                   // bonus words give wildcards back, but you never hold more than 5
const PUZZLE_HOLDS = 2;                  // pieces you can keep in Hold
const CROSS_X = 0.5;                     // +50% for each lit word a new word crosses
const ROCK_X = 0.5;                      // +50% for each stone a new word is built against
// Gem squares: a word with a letter on one scores ×2 (×3 on a gold one; several gems multiply). About one in
// four is gold.
const GEM_GOLD = 0.25;
// Moss: every moss block grows moss into one empty square of the 8 around it every 30s, and the new moss grows
// too. Moss is a block: words stop at it.
const MOSS_MS = 30000;
// The stones' shapes, by size; each one stands on the floor of the box (y counts down from its top row).
const ROCK_SHAPES = {
  2: [[[0, 0], [0, 1]]],
  3: [[[0, 0], [0, 1], [0, 2]], [[0, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]]],
  4: [[[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [2, 1]], [[2, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 2]]],
};
const COMBO_X = 0.5;                     // +50% on every word for each extra word from the same drop
// Longer words are worth a lot more: 3 letters 30, 4 is 80, 5 is 180, 6 is 350, 7 is 600, 8 is 1,000.
const PUZZLE_LEN = { 3: 30, 4: 80, 5: 180, 6: 350, 7: 600, 8: 1000 };
const puzzleVal = n => PUZZLE_LEN[Math.max(3, Math.min(8, n))];
// The bonus words: the first has 4 letters and each one after is a letter longer, up to 8 (then 8 every time).
// Each one you spell gives a wildcard back (up to 5) and multiplies your final score by 1.5: that's worked out at
// the end, apart from the box multiplier.
const PUZZLE_BONUS_FROM = 4, PUZZLE_BONUS_MAX = 8, PUZZLE_BONUS_X = 1.5;
const fmtBX = x => +x.toFixed(2);
const bonusPool = n => n <= 5 ? BOUNTY_WORDS.filter(w => w.length === n) : n === 6 ? wotdList() : [...LONG_WORDS].filter(w => w.length === n);
// A battle's round: Puzzle Box runs its full five minutes.
const roundMs = () => game && game.variant === 'puzzle' ? PUZZLE_MS : MATCH_MS;
