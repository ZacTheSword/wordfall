/* ----- Gold Rush: dig through rock for gold, gems and TNT while the rock rises ----- */
// The board starts with layers of rock. Every word scored cracks the rock touching its letters: soft rock breaks at
// once, hard rock (darker, banded) takes two hits. Breaking ore pays out, TNT blasts all the rock around it, and
// anything above falls into the gap (which can set off more words: a chain). Every 25 seconds a new layer pushes up
// from below (a second sooner each time, down to every 12 seconds), and anything pushed off the top buries you.
const DIG_ROWS = 4;                      // rock layers at the start
const DIG_RISE_MS = 25000;               // the first new layer pushes up after this long
const DIG_RISE_STEP = 1000, DIG_RISE_MIN = 12000;   // each one after comes a second sooner, down to 12s
const DIG_WARN = 5000;                   // the board warns 5s before
const DIG_ORE = { gold: 150, gem: 400 }; // points per ore (times the points multiplier)
// A layer of rock. The deeper it is, the more of it is hard rock; ore always breaks at the first hit. The layers come
// from the match's seed, so everyone in a battle digs through the same rock.
function digLayer(B, depth) {
  const r = B.mrng, row = [];
  for (let x = 0; x < COLS; x++) {
    const o = r(), hard = r() < Math.min(0.62, 0.18 + depth * 0.035);
    const ore = o < 0.13 ? 'gold' : o < 0.185 ? 'gem' : o < 0.22 ? 'tnt' : null;
    row.push({ stone: true, dig: true, ch: '', id: B.uid++, hp: !ore && hard ? 2 : 1, ore, hard: !ore && hard });
  }
  return row;
}
// Stones from attacks (and a battle's rising floor) are plain soft rock in Gold Rush.
const digRock = B => ({ stone: true, dig: true, ch: '', id: B.uid++, hp: 1, ore: null, hard: false });
