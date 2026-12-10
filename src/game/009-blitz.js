/* ----- Blitz: beat the clock ----- */
// A clock starts at 60 seconds and runs down, 10% faster every 30 seconds. Every word adds time (longer words more),
// clock tiles add 4 seconds, and Freeze stops the clock for a while. Score again within 6 seconds to build a combo:
// x1.2, x1.4 ... up to x2. When the clock runs out, the game is over.
const BLITZ_START = 60000;               // the clock starts here
const BLITZ_MAX = 90000;                 // and never holds more than this
const BLITZ_ADD = { 3: 1500, 4: 2500, 5: 3500 };   // a word across, by length
const BLITZ_FULL = 6000;                 // a full row
const BLITZ_DOWN = 1500;                 // a cash-in, for each word it crosses
const BLITZ_TILE = 4000;                 // a clock tile used in a word
const BLITZ_RAMP_MS = 30000, BLITZ_RAMP = 0.1, BLITZ_RAMP_MAX = 2;   // the clock runs 10% faster every 30s, up to x2
const BLITZ_TILE_EVERY = 4;              // every fourth piece has one
const BLITZ_FREEZE = 6000;               // Freeze stops the clock this long
const BLITZ_COMBO_MS = 6000;             // score again within this to keep the combo going
const BLITZ_COMBO_STEP = 0.2, BLITZ_COMBO_MAX = 2;
const BLITZ_WARN = 10000;                // the last 10 seconds: the board pulses
Object.assign(Board.prototype, {
  digInit() {
    this.digDepth = 0; this.digAt = DIG_RISE_MS; this.digRiseQ = 0; this.digFx = null; this.orePts = 0; this.buried = false;
    for (let i = 0; i < DIG_ROWS; i++) this.grid[ROWS - DIG_ROWS + i] = digLayer(this, i);
  },
  digNext() { return Math.max(0, this.digAt - this.elapsed); },
  digGap() { return Math.max(DIG_RISE_MIN, DIG_RISE_MS - DIG_RISE_STEP * (this.digDepth + this.digRiseQ + 1)); },
  digTick() {
    if (this.elapsed >= this.digAt) { const g = this.digGap(); this.digAt += g; this.digLen = g; this.digRiseQ++; }
    if (this.digRiseQ && this.phase === 'play') { this.digRiseQ--; this.digRise(); }
  },
  // A new layer of rock pushes everything (but bedrock) up a row. Anything pushed off the top ends the game.
  digRise() {
    const nb = this.bedRows(), top = this.grid.shift();
    this.digDepth++;
    this.grid.splice(ROWS - 1 - nb, 0, digLayer(this, DIG_ROWS + this.digDepth));   // in a battle's end game, above the bedrock
    this.banked = this.banked.filter(h => h.y > 0);
    for (const h of this.banked) { h.y--; h.cells = h.cells.map(([x, y]) => [x, y - 1]); }
    this.pulse = null;
    this.run.digRises = (this.run.digRises || 0) + 1;
    if (top.some(Boolean)) { this.buried = true; this.end(); return; }
    const p = this.cur;
    if (p) while (!this.fits(p.b, p.px, p.py) && p.py > -3) p.py--;
    this.h('digRise', this.digDepth);
    this.h('changed');
  },
  // A word scored: every rock touching its letters takes a hit. Returns the rock that broke (to clear away).
  digHit(cells) {
    const hit = new Set();
    for (const [x, y] of cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = this.grid[y + dy] && this.grid[y + dy][x + dx];
      if (c && c.dig) hit.add((x + dx) + ',' + (y + dy));
    }
    const broke = [];
    for (const k of hit) {
      const [x, y] = k.split(',').map(Number), c = this.grid[y][x];
      c.hp = (c.hp || 1) - 1;
      if (c.hp <= 0) broke.push([x, y]); else { c.cracked = true; this.run.rockCracked = (this.run.rockCracked || 0) + 1; }
    }
    if (hit.size && !broke.length) { this.digFx = { keys: hit, until: performance.now() + 380 }; this.h('digCrack'); }
    return this.digBreak(broke);
  },
  // Breaks rock and pays out its ore. TNT breaks all the rock around it too (and any TNT there goes off as well).
  digBreak(cells) {
    const gone = new Map(), q = cells.slice(), got = { gold: 0, gem: 0, tnt: 0 };
    while (q.length) {
      const [x, y] = q.pop(), k = x + ',' + y, c = this.grid[y] && this.grid[y][x];
      if (!c || !c.dig || gone.has(k)) continue;
      gone.set(k, c.ore || '');
      if (c.ore === 'tnt') { got.tnt++; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) q.push([x + dx, y + dy]); }
      else if (c.ore) got[c.ore]++;
    }
    if (!gone.size) return [];
    let pts = 0;
    for (const o of ['gold', 'gem']) if (got[o]) pts += this.pts(DIG_ORE[o] * got[o]);
    this.score += pts; this.orePts += pts;
    const R = this.run;
    R.rockBroken = (R.rockBroken || 0) + gone.size; R.oreGold = (R.oreGold || 0) + got.gold; R.oreGems = (R.oreGems || 0) + got.gem; R.oreTnt = (R.oreTnt || 0) + got.tnt;
    const out = [...gone].map(([k, o]) => [...k.split(',').map(Number), o]);
    this.digFx = { keys: new Set(gone.keys()), until: performance.now() + 420 };
    this.h('dug', out, got, pts);
    return out;
  },
  // Clear in Gold Rush is a pickaxe: the ore in the bottom row pays out as it goes.
  digClearPay(row) {
    let pts = 0;
    for (const c of row) if (c && c.dig && (c.ore === 'gold' || c.ore === 'gem')) {
      pts += this.pts(DIG_ORE[c.ore]);
      if (c.ore === 'gold') this.run.oreGold = (this.run.oreGold || 0) + 1; else this.run.oreGems = (this.run.oreGems || 0) + 1;
    }
    if (pts) { this.score += pts; this.orePts += pts; this.h('toast', `Ore +${pts}`, 'h'); }
  },
  blitzInit() { this.clock = BLITZ_START; this.frozen = 0; this.combo = 0; this.comboT = 0; },
  blitzTick(dt) {
    if (this.comboT > 0) { this.comboT = Math.max(0, this.comboT - dt); if (!this.comboT && this.combo) { this.combo = 0; this.h('changed'); } }
    if (this.frozen > 0) { this.frozen = Math.max(0, this.frozen - dt); if (!this.frozen) this.h('thawed'); return; }
    const rate = this.blitzRate();
    if (rate > (this.bzRate || 1)) { this.bzRate = rate; this.h('blitzRate', rate); }
    this.clock = Math.max(0, this.clock - dt * rate);
    if (!this.clock && this.phase === 'play') { this.timeUp = true; this.end(); }
  },
  blitzRate() { return Math.min(BLITZ_RAMP_MAX, 1 + BLITZ_RAMP * Math.floor(this.elapsed / BLITZ_RAMP_MS)); },
  addTime(ms) {
    const was = this.clock;
    this.clock = Math.min(BLITZ_MAX, this.clock + ms);
    const got = this.clock - was;
    if (got > 0) { this.run.timeAdded = (this.run.timeAdded || 0) + got; this.h('timeAdd', got); }
  },
  // A word scored in Blitz: time on the clock, and the combo goes up (its multiplier counts from the next word).
  blitzWord(ms) {
    this.addTime(ms);
    this.combo = this.comboT > 0 ? this.combo + 1 : 1;
    this.comboT = BLITZ_COMBO_MS;
    this.run.maxBlitz = Math.max(this.run.maxBlitz || 0, this.combo);
  },
  blitzX() { return Math.min(BLITZ_COMBO_MAX, 1 + BLITZ_COMBO_STEP * Math.max(0, this.combo)); },
  useFreeze() {
    if (this.power !== 'freeze' || this.phase === 'over' || this.powerCool() > 0) return false;
    this.spendPower('freeze');
    this.frozen = BLITZ_FREEZE;
    this.h('frozen');
    this.h('changed');
    return true;
  },
});

