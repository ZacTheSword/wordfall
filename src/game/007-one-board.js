/* ================= One board (you, the bot, or anyone) ================= */
const FLASH_MS = 560, POP_MS = 240;
class Board {
  constructor({ seed, orbKinds, hooks, hazards, attacks, variant, wotd, slow, seasonMs, script, pace, ramp, mseed, timeLimit, bans, size, bot, orbEvery }) {
    const puzzle = variant === 'puzzle', pz = PUZZLE_SIZES[pzSizeOf(size)];
    setDims(VARIANTS[variant] ? variant : 'classic', size);
    if (puzzle) pace = 'slow';   // Puzzle Box always plays at Slow, with no speed bonus
    Object.assign(this, {
      rng: mulberry32(seed), grid: emptyGrid(), queue: [], cur: null, hold: null, canHold: true,
      banked: [], log: [], fx: null, pulse: null,
      score: 0, words: 0, topStack: 0, longest: '', chain: 0,
      phase: 'play', dropAcc: 0, groundT: 0, lockResets: 0, elapsed: 0,
      pieceCount: 0, placed: 0, bedQ: 0, uid: 1, power: null, scrFx: null, pending: { stones: 0 }, attackIdx: 0, rush: 0,
      hazards: !!hazards, attacks: !!attacks, overtime: false, dropped: 0, hazardIdx: 0, hazardAt: HAZARD_TIERS[0].every, hzLevel: 0, groundTotal: 0, lowY: -99, incoming: [], finale: false,
      orbKinds, hooks: hooks || {}, lastEvent: '',
      // Bots play at any speed without feeling it, so they get no speed multiplier. orbEvery: pieces between power letters.
      isBot: !!bot, orbEvery: +orbEvery > 0 ? +orbEvery : ORB_EVERY, soft: { stones: 0.5 }, softTold: false, stretchN: 0, rushSoft: 0,
      variant: VARIANTS[variant] ? variant : 'classic', season: 'summer', keepCur: false,
      wotd: typeof wotd === 'string' && variant !== 'amnesia' ? wotd : null, wotdX: 1, wotdHit: false, lastPowerAt: -1e9, run: newRun(),
      // Tutorials: slower drops, shorter seasons, and a fixed opening set of letter pairs.
      slow: +slow > 0 ? +slow : 1, sumMs: seasonMs ? seasonMs[0] : ROT_SUMMER_MS, winMs: seasonMs ? seasonMs[1] : ROT_WINTER_MS, script: Array.isArray(script) ? script.slice() : null,
      // Game speed (see PACES). ramp:false holds the speed steady (the first tutorial); rampAt is the block
      // count the speed-ups count from. dropFrac carries part-points from drops at Slow and Fast.
      // The speed and the points both come from the rung (see PACES).
      pace: paceOf(pace), ramp: ramp !== false, rampAt: 0, dropFrac: 0,
      // Puzzle Box's clock (0: no clock). timeUp says the clock ran out rather than the board filling up.
      timeLimit: +timeLimit > 0 ? +timeLimit : 0, timeUp: false,
      // Puzzle Box: the box size (with its wildcards and points multiplier), two hold slots, and (in a battle)
      // the words anyone has scored.
      pzSize: puzzle ? pzSizeOf(size) : null, sizeX: puzzle ? pz.x : 1,
      holds: [], wilds: puzzle ? pz.wilds : 0, bans: puzzle && bans instanceof Set ? bans : null, bonusDone: false,
    });
    // The modes' own events (letters forgotten, bounties, chaos) come from mseed, the match's seed, so
    // everyone in a battle (bots too) and everyone on the same daily gets the same ones.
    this.modeInit(mseed == null ? seed : mseed);
    this.queue = [this.nextPiece(), this.nextPiece()];
    this.spawn();
  }
  h(name, ...a) { const f = this.hooks[name]; if (f) f(...a); }
  pickW(tbl) {
    let tot = 0; for (const k in tbl) tot += tbl[k];
    let r = this.rng() * tot;
    for (const k in tbl) { r -= tbl[k]; if (r <= 0) return k; }
    return Object.keys(tbl)[0];
  }
  vowelShare() {
    let v = 0, n = 0;
    for (const row of this.grid) for (const c of row) if (solid(c)) { n++; if (isV(c.ch)) v++; }
    return n < 6 ? 0.42 : v / n;
  }
  genLetters(n) {
    // Bounty: now and then a piece comes straight out of one of the bounty words.
    if (this.variant === 'bounty' && this.bounties.length && this.rng() < BOUNTY_BIAS) {
      const w = this.bounties[Math.floor(this.rng() * this.bounties.length)].word;
      if (w.length >= n) { const i = Math.floor(this.rng() * (w.length - n + 1)); return w.slice(i, i + n).split(''); }
    }
    const src = n === 2 ? PAIRS : TRIPLES, share = this.vowelShare(), tbl = {};
    for (const k in src) {
      if (![...k].every(ch => this.letterOk(ch))) continue;   // Amnesia's forgotten letters, Chaos's vowel drought
      const vc = vowelCount(k); let w = src[k];
      if (share < 0.34) w *= vc === 0 ? 0.15 : 1.3;
      if (share > 0.55) w *= vc === k.length ? 0.15 : vc === 1 ? 1.3 : 1;
      tbl[k] = w;
    }
    if (!Object.keys(tbl).length) return n === 3 ? [...this.genLetters(2), ...this.someLetters(1)] : this.someLetters(n);
    return this.pickW(tbl).split('');
  }
  // Single letters, as common as they are in English, from the letters still allowed to fall.
  someLetters(n) {
    const tbl = {};
    for (const k in LETTER_W) if (this.letterOk(k)) tbl[k] = LETTER_W[k];
    if (!Object.keys(tbl).length) tbl.e = 1;
    return Array.from({ length: n }, () => this.pickW(tbl));
  }
  letterOk(ch) {
    if (this.variant === 'amnesia' && (this.lost.includes(ch) || (this.meal && this.meal.eaten && this.meal.ch === ch))) return false;
    if (this.variant === 'chaos' && this.chaosOn('drought') && isV(ch)) return false;
    return true;
  }
  hardLetters(n) {
    const con = [...'bcdfghjklmnpqrstvwxyz'].filter(c => this.letterOk(c)), vow = [...'aeiou'].filter(c => this.letterOk(c)), out = [];
    for (let i = 0; i < n; i++) {
      const pool = this.rng() < 0.2 && vow.length ? vow : con.length ? con : null;
      out.push(pool ? pool[Math.floor(this.rng() * pool.length)] : this.someLetters(1)[0]);
    }
    return out;
  }
  makePiece(type, letters) {
    let b = SHAPES[type].map(([x, y]) => ({ x, y, ch: '' }));
    if (type === 'L' || type === 'L4') { const r = Math.floor(this.rng() * 4); for (let i = 0; i < r; i++) b = rot(b); }
    readOrder(b).forEach((o, i) => { o.ch = letters[i]; });
    return { type, b, px: 0, py: 0 };
  }
  nextPiece() {
    this.pieceCount++;
    // Scripted pieces (tutorials): two letters; a capital letter glows (a Clear).
    if (this.script && this.script.length) {
      const w = this.script.shift(), p = this.makePiece('D', w.toLowerCase().split(''));
      readOrder(p.b).forEach((o, i) => { if (w[i] && w[i] !== w[i].toLowerCase()) o.orb = 'clear'; });
      return p;
    }
    const type = this.rng() < L_CHANCE ? 'L' : 'D';
    let p = this.makePiece(type, this.genLetters(SHAPES[type].length));
    if (this.orbKinds && this.orbKinds.length && this.pieceCount % this.orbEvery === 0) {
      const kind = this.orbKind();
      p.b[Math.floor(this.rng() * p.b.length)].orb = kind;
    }
    p.n = this.pieceCount;
    if (this.variant === 'chaos') { if (this.chaosOn('giants')) p = this.makeGiant(p); this.decorate(p); }
    if (this.variant === 'amnesia') this.amnDecorate(p);
    if (this.variant === 'rot' && this.season === 'winter' && this.rng() < ICE_CHANCE) {
      const plain = p.b.filter(o => !o.orb);
      if (plain.length) plain[Math.floor(this.rng() * plain.length)].ice = true;
    }
    // Blitz: every fourth piece carries a clock tile (+5s when it's used in a word).
    if (this.variant === 'blitz' && this.pieceCount % BLITZ_TILE_EVERY === 1) {
      const plain = p.b.filter(o => !o.orb);
      if (plain.length) plain[Math.floor(this.rng() * plain.length)].tm = true;
    }
    return p;
  }
  // Stretch attack: a pair becomes a 3-long bar, an L becomes a 4-cell L. One extra hard letter.
  // In a battle the extra letter runs on from the piece's last two letters (read either way) like in real words, so
  // the piece can still be used (no RXEE), and from the mid game on a stretched piece always carries a power letter
  // (the cracked letter can be it). Solo hazards keep the hard letter (and the daily's pieces stay the same).
  makeStretch(p, crack) {
    const ord = readOrder(p.b), chs = ord.map(o => o.ch);
    const orbAt = ord.findIndex(o => o.orb), orb = orbAt >= 0 ? ord[orbAt].orb : null;
    const s = this.makePiece(p.type === 'L' ? 'L4' : 'I3', chs.concat(this.attacks ? this.stretchLetter(chs) : this.hardLetters(1)));
    if (orb) readOrder(s.b)[orbAt].orb = orb;
    ord.forEach((o, i) => { if (o.dead) { const d = readOrder(s.b)[i]; d.dead = true; d.ch = ''; } });
    if (crack) { const ex = readOrder(s.b)[ord.length]; if (ex) ex.crk = true; s.cracked = true; }
    if (this.attacks && !orb && this.elapsed >= VS_MID_MS && this.orbKinds && this.orbKinds.length) { const k = this.orbKind(); s.b[Math.floor(this.rng() * s.b.length)].orb = k; }
    s.stretched = true;
    return s;
  }
  stretchLetter(chs) {
    const a = chs[chs.length - 2], b = chs[chs.length - 1], tbl = {};
    for (const c of 'abcdefghijklmnopqrstuvwxyz') {
      if (!this.letterOk(c)) continue;
      const w = (TRIPLES[a + b + c] || 0) + (TRIPLES[c + b + a] || 0);
      if (w > 0) tbl[c] = w;
    }
    return Object.keys(tbl).length ? this.pickW(tbl) : this.someLetters(1)[0];
  }
  // The power a power letter carries: Rot & Thaw's Ignite, Blitz's Freeze (or Clear), otherwise Clear or Scramble.
  orbKind() { const pr = this.rng(); return this.variant === 'rot' ? 'ignite' : this.variant === 'blitz' ? (pr < 0.55 ? 'freeze' : 'clear') : (pr < 0.5 ? 'clear' : 'scramble'); }
  // Chaos Carnage's Giants: a three-letter bar or a four-letter L, built from a real letter triple.
  makeGiant(p) {
    const big = this.rng() < 0.5 ? 'I3' : 'L4';
    const g = this.makePiece(big, big === 'I3' ? this.genLetters(3) : [...this.genLetters(3), ...this.someLetters(1)]);
    const orb = p.b.find(o => o.orb);
    if (orb) readOrder(g.b)[0].orb = orb.orb;
    g.stretched = true; g.giant = true; g.n = p.n;
    return g;
  }
  // Chaos Carnage's Bombs and Wildcards ride on every other piece while they're on.
  decorate(p) {
    if (!p || this.variant !== 'chaos') return;
    const plain = p.b.filter(o => !o.orb && !o.bomb && !o.wild);
    if (!plain.length) return;
    if (this.chaosOn('bombs') && p.n % 2 === 0 && !p.b.some(o => o.bomb)) plain[Math.floor(this.rng() * plain.length)].bomb = true;
    if (this.chaosOn('wild') && p.n % 2 === 1 && !p.b.some(o => o.wild)) { const o = plain[Math.floor(this.rng() * plain.length)]; o.wild = true; o.ch = '?'; }
  }
  // New letters for a waiting piece whose letters can't fall any more (same shape and power letter).
  relabel(p) {
    const ord = readOrder(p.b), n = ord.length;
    const L = n <= 3 ? this.genLetters(n) : [...this.genLetters(3), ...this.someLetters(n - 3)];
    ord.forEach((o, i) => { if (!o.wild && !o.dead) o.ch = L[i]; });
  }
  // When a rule changes, the two pieces waiting in Next follow it straight away.
  refreshQueue() {
    this.queue = this.queue.map(p => {
      if (this.chaosOn('giants') && !p.stretched) p = this.makeGiant(p);
      if (p.b.some(o => !o.wild && !o.dead && !this.letterOk(o.ch))) this.relabel(p);
      this.decorate(p); this.amnDecorate(p);
      return p;
    });
  }
  fits(b, px, py) { return fitsOn(this.grid, b, px, py); }
  cellsOf(p, py = p.py) { return p.b.map(o => ({ x: p.px + o.x, y: py + o.y, ch: o.ch, orb: o.orb, ice: o.ice, wild: o.wild, bomb: o.bomb, tm: o.tm, crk: o.crk, dead: o.dead })); }
  grounded() { return !this.fits(this.cur.b, this.cur.px, this.cur.py + 1); }
  ensureIce(p) {
    if (!p || this.variant !== 'rot' || this.season !== 'winter' || p.b.some(o => o.ice)) return;
    const plain = p.b.filter(o => !o.orb), pick = plain.length ? plain : p.b;
    pick[Math.floor(this.rng() * pick.length)].ice = true;
  }
  place(p) {
    this.ensureIce(p);
    const w = Math.max(...p.b.map(o => o.x)) + 1;
    p.px = Math.floor((COLS - w) / 2); p.py = 0;
    this.cur = p; this.groundT = 0; this.lockResets = 0; this.dropAcc = 0; this.groundTotal = 0; this.lowY = p.py;
    if (!this.fits(p.b, p.px, p.py)) { p.py = -1; if (!this.fits(p.b, p.px, p.py)) { this.end(); return; } }
  }
  spawn() {
    const p = this.queue.shift();
    this.queue.push(this.nextPiece());
    this.place(p);
    this.h('changed');
  }
  nudge() { if (this.grounded() && this.lockResets < LOCK_RESETS) { this.groundT = 0; this.lockResets++; } }
  move(dx, dy) {
    const p = this.cur;
    if (p && this.fits(p.b, p.px + dx, p.py + dy)) {
      p.px += dx; p.py += dy;
      if (p.py > this.lowY) { this.lowY = p.py; this.lockResets = 0; this.groundTotal = 0; }
      if (dx) this.nudge();
      return true;
    }
    return false;
  }
  rotate() {
    const p = this.cur, nb = rot(p.b);
    for (const [kx, ky] of [[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1],[-1,-1]]) {
      if (this.fits(nb, p.px + kx, p.py + ky)) { p.b = nb; p.px += kx; p.py += ky; this.nudge(); return; }
    }
  }
  swapLetters() {
    const ord = readOrder(this.cur.b), items = ord.map(o => ({ ch: o.ch, orb: o.orb, wild: o.wild, bomb: o.bomb, tm: o.tm, dead: o.dead }));
    items.unshift(items.pop());
    ord.forEach((o, i) => { o.ch = items[i].ch; o.orb = items[i].orb; o.wild = items[i].wild; o.bomb = items[i].bomb; o.tm = items[i].tm; o.dead = items[i].dead; });
  }
  hardDrop() { while (this.move(0, 1)) this.dropPts(2 * this.wotdX); this.lock(); }
  softDrop() { if (this.move(0, 1)) { this.dropPts(this.wotdX); this.dropAcc = 0; } }
  dropPts(v) { if (this.variant === 'puzzle') return;   // Puzzle Box scores words only
    this.dropFrac += v * PACES[this.pace].bonus; const n = Math.floor(this.dropFrac + 1e-9); this.dropFrac -= n; this.score += n; }
  holdPiece() {
    // Puzzle Box: two hold slots and no limit per piece. With room, the piece goes in and the next one drops;
    // with both full, it swaps for the one held longest.
    if (this.variant === 'puzzle') {
      const cur = this.cur;
      if (!cur || this.phase !== 'play') return;
      if (this.holds.length < PUZZLE_HOLDS) { this.holds.push(cur); this.spawn(); }
      else { const out = this.holds.shift(); this.holds.push(cur); this.place(out); }
      this.h('changed');
      return;
    }
    if (!this.canHold) return;
    const cur = this.cur;
    if (this.hold) { const h = this.hold; this.hold = cur; this.place(h); } else { this.hold = cur; this.spawn(); }
    this.canHold = false;
    this.h('changed');
  }
  lock() {
    const p = this.cur;
    let over = false;
    for (const c of this.cellsOf(p)) {
      if (c.y < 0) { over = true; continue; }
      if (c.dead) { this.grid[c.y][c.x] = { stone: true, ch: '', id: this.uid++, spit: true }; continue; }
      this.grid[c.y][c.x] = { ch: c.ch, k: p.type, id: this.uid++, orb: c.orb || null, ice: !!c.ice, ember: !!p.fire, fresh: this.variant === 'rot' && this.season === 'winter',
        ...(c.wild ? { wild: true } : {}), ...(c.bomb ? { bomb: true } : {}), ...(c.tm ? { tm: true } : {}), ...(c.crk ? { crk: true, crkN: 0 } : {}) };
      if (this.variant === 'amnesia' && this.amnPhase() === 'fog') this.grid[c.y][c.x].fogT = this.elapsed + AMN_FOG_MS;
    }
    this.cur = null; this.canHold = true;
    if (over) { this.end(); return; }
    if (this.variant === 'chaos') this.chaosLanded();
    if (this.variant === 'rot') {
      // An ignited block burns any rot it lands against.
      if (p.fire) this.burnCheck();
      // In summer, landing next to a word freshens it (stops it rotting). In a blizzard it does nothing.
      else if (this.season !== 'winter') for (const c of this.cellsOf(p)) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = this.grid[c.y + dy] && this.grid[c.y + dy][c.x + dx];
        if (n && n.rot) n.rot = 0;
      }
      if (p.fire) this.h('emberLit', this.cellsOf(p).map(c => [c.x, c.y]));
      this.meltNearEmbers();
      this.checkIce(false);   // just the cracked look for now; it breaks (or not) in settle, once the words are in
    }
    this.crkDue = true; this.landWords = false;   // cracked tiles are checked once the landing's words are in (see settle)
    this.chain = 0;
    const r0 = this.rung();
    this.placed++;
    if (this.rung() > r0) this.h('speedup', this.speedX(), this.multX(), this.rung() >= TOP_RUNG);
    if (this.hazards) {
      this.dropped++;
      const now = this.hazardLevel(), T = this.hzTiers();
      if (now > this.hzLevel) {
        // Moving up a level pulls the next hazard in if it's further away than the new gap.
        this.hzLevel = now;
        this.hazardAt = Math.min(this.hazardAt, this.dropped + T[now].every);
        this.h('hazardup', now);
      }
      if (this.dropped >= this.hazardAt) { this.hazard(); this.hazardAt = this.dropped + T[now].every; }
    }
    this.settle();
  }
  // The rung on the shared speed ladder: where this speed starts, plus the speed-ups so far.
  steps() { return this.ramp ? paceSteps(this.pace, this.placed - this.rampAt) : 0; }
  // Battles (not Puzzle Box): speed follows the match clock instead of the blocks placed (see vsX), and the rung is
  // the one nearest that speed (it sets the points multiplier).
  rung() {
    if (this.attacks) return Math.max(PACES[this.pace].start, Math.min(TOP_RUNG, Math.round(Math.log(this.vsX()) / Math.log(SPEED_STEP))));
    return this.overtime ? TOP_RUNG : PACES[this.pace].start + this.steps();
  }
  speed() {
    const v = this.attacks ? this.vsX() : SPEED_STEP ** this.rung();
    // Amnesia: the speed tops out at half the usual (the points multiplier still climbs).
    return this.variant === 'amnesia' ? Math.min(v, AMN_SPEED * (this.attacks ? (this.overtime ? OT_X : VS_TOP_X) : SPEED_STEP ** TOP_RUNG)) : v;
  }
  // A battle's speed: from the game speed's start it climbs every VS_STEP_MS to VS_TOP_X, then OT_X in overtime.
  // vsT: the match clock (set each frame, so speed-ups land with the phases); the board's own play time otherwise.
  vsTime() { return this.vsT ?? this.elapsed; }
  vsStep() { return Math.min(VS_STEPS, Math.floor(this.vsTime() / VS_STEP_MS)); }
  vsX() { if (this.overtime) return OT_X; const b = SPEED_STEP ** PACES[this.pace].start; return b * (VS_TOP_X / b) ** (this.vsStep() / VS_STEPS); }
  // What the Speed and Points chips show: speed against Normal's start, and the points multiplier.
  speedX() { return this.speed(); }
  multX() { return this.variant === 'puzzle' ? this.sizeX : rungMult(this.pace, this.rung()); }   // Puzzle Box: the box size's multiplier, no speed bonus; bots: none
  // Puzzle Box's bonus words double the final score, worked out at the end. total() is the score with that
  // doubling (what battles rank by); applyBonus() makes it the score once the board is done.
  bonusX() { return this.variant === 'puzzle' ? PUZZLE_BONUS_X ** Math.min(40, this.bonusN || 0) : 1; }
  total() { return this.variant === 'puzzle' && !this.bonusDone ? Math.round(this.score * this.bonusX()) : this.score; }
  applyBonus() { if (this.variant !== 'puzzle' || this.bonusDone) return; this.rawScore = this.score; this.score = this.total(); this.bonusDone = true; }
  pts(base) { return Math.round(base * this.multX() * this.wotdX * this.modeX()); }
  // The mode's own multiplier: Bounty's run multiplier, Chaos Carnage's Jackpot (×3) and Hyper (×2).
  modeX() {
    if (this.variant === 'bounty') return this.bountyX;
    if (this.variant === 'chaos') return this.chaosOn('jackpot') ? 3 : this.chaosOn('hyper') ? 2 : 1;
    if (this.variant === 'blitz') return this.blitzX();
    return 1;
  }
  // Blocks in the stretch you're on now, for the bar under the chips.
  stepLen() { const k = this.steps(); return paceStepAt(this.pace, k + 1) - paceStepAt(this.pace, k); }
  // Word of the day: scoring it doubles everything you've scored and everything you score after.
  checkWotd(word) {
    if (!this.wotd || !word.includes(this.wotd)) return;   // a longer word with it inside counts too (SEALS for SEAL)
    // Puzzle Box: every bonus word gives a wildcard back (up to 5) and multiplies the final score by 1.5 (worked
    // out at the end); the next one is a letter longer, up to 8.
    if (this.variant === 'puzzle') {
      const w0 = this.wilds; this.bonusN++; this.wotdHit = true; this.wilds = Math.min(PUZZLE_WILD_MAX, this.wilds + 1); this.wildGot = this.wilds > w0; this.run.bonusWords = this.bonusN;
      this.wotd = this.bonusDraw(Math.min(PUZZLE_BONUS_MAX, this.wotd.length + 1));
      this.h('wotd', word);
      return;
    }
    if (this.wotdHit) return;
    this.wotdHit = true; this.wotdX = 2; this.score *= 2;
    this.h('wotd', word);
  }
  powerCool() { return Math.max(0, this.lastPowerAt + POWER_CD_MS - this.elapsed); }
  spendPower(k) { this.power = null; this.lastPowerAt = this.elapsed; this.run.powers[k] = (this.run.powers[k] || 0) + 1; }
  noteBoost(bx, n) { if (bx.ice) this.run.iceWords += n; if (bx.fire) this.run.fireWords += n; }
  // Blocks until the next speed-up: 0 at top speed, -1 when the speed is held steady.
  speedIn() { if (!this.ramp || this.attacks) return -1; if (this.rung() >= TOP_RUNG) return 0; return paceStepAt(this.pace, this.steps() + 1) - Math.max(0, this.placed - this.rampAt); }
  level() { return 1 + Math.floor(this.score / 800); }
  interval() {
    // Every floor scales with the game speed, and a floor never slows a drop that is already faster.
    const m = PACES[this.pace].ms, cap = (v, f, k) => Math.max(Math.min(v, f * m), v * k);
    let base = Math.max(this.attacks ? 950 / RUSH_TOP_X : 90, 950 / this.speed()) * this.slow;
    // Puzzle Box: tiles fall at half of Slow, so there's time to think about where each one goes.
    if (this.variant === 'puzzle') base *= 2;
    if (this.finale && !this.attacks && this.variant !== 'puzzle') base = cap(base, 80, 0.6);
    if (this.variant === 'rot') base = cap(base, 80, this.seasonPace());
    if (this.variant === 'chaos' && this.chaosOn('hyper')) base *= 0.5;
    // A speed-up: up to 2.5x faster (in a battle, never past ×14).
    const rushed = () => this.attacks ? Math.max(950 / RUSH_TOP_X, base * 0.4) : cap(base, 70, 0.4);
    if (this.rush > 0) return Math.max(45, rushed());
    // A softened speed-up: half the extra speed (speed is 1 / interval, so average the two speeds).
    if (this.rushSoft > 0) { const fast = rushed(); return Math.max(45, 2 / (1 / base + 1 / fast)); }
    return Math.max(45, base);
  }
  multTag() { const x = this.multX() * this.modeX(); return Math.abs(x - 1) > 1e-9 ? `  (pts ${fmtX(x)})` : ''; }
  noteWord(w) { if (w.length > this.longest.length) this.longest = w; }
  addLog(kind, word, pts, mult) { const R = this.run; R.list.push([word, pts, kind]); R.len[Math.max(3, Math.min(6, word.length))]++; if (kind === 'v') R.vert++; if (kind === 'f') R.full++;
    this.log.push({ kind, word, pts, mult }); if (this.log.length > 60) this.log.shift(); this.lastEvent = (kind === 'v' ? '↓ ' : '') + word.toUpperCase() + ' +' + pts; }
  // A glowing letter used in a scoring word: its power is banked, and in a battle it also fires the next attack in turn.
  grant(cells, pts) {
    for (const [x, y] of cells) {
      const c = this.grid[y][x];
      // Blitz: a clock tile used in a word adds time (once).
      if (c && c.tm) { c.tm = false; this.run.timeTiles = (this.run.timeTiles || 0) + 1; this.h('clockTile', x, y); this.addTime(BLITZ_TILE); }
      if (c && c.orb) {
        const k = c.orb; c.orb = null;
        if (POWERS.includes(k)) {
          if (this.attacks) { this.h('attack', ATTACKS[this.attackIdx % ATTACKS.length], pts || 0, x, y); this.attackIdx++; }
          if (this.power) { this.h('toast', `${ORB[k].icon} Lost: you're already holding ${ORB[this.power].name}`, ''); continue; }
          this.power = k; this.h('earned', k);
        }
        else this.h('attack', k, pts || 0, x, y);
      }
    }
  }
  // Battles: clears fire the next attacks in turn. A word down through gold words fires 1 attack for 1 or 2 gold words,
  // 2 for 3, and 3 for 4 or more. A full row fires 2, two at once 6, three or more at once 12. Each clear in a chain
  // counts again.
  fireAttacks(k, pts, x, y) {
    if (!this.attacks) return;
    for (let i = 0; i < k; i++) { this.h('attack', ATTACKS[this.attackIdx % ATTACKS.length], pts || 0, x, y); this.attackIdx++; }
  }
  flash(cells, cls, done) {
    this.fx = { keys: new Set(cells.map(([x, y]) => x + ',' + y)), cls };
    setTimeout(() => {
      if (this.phase === 'over') { this.fx = null; return; }
      this.fx.cls = cls + ' pop';
      setTimeout(() => { this.fx = null; if (this.phase !== 'over') done(); }, POP_MS);
    }, FLASH_MS);
  }
  removeAndDrop(cells) {
    const rm = new Set(cells.map(([x, y]) => x + ',' + y));
    let crumbled = 0;
    for (const [x, y] of cells) for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && this.grid[ny][nx]?.stone && !this.grid[ny][nx].dig && !this.grid[ny][nx].bed && !rm.has(nx + ',' + ny)) { rm.add(nx + ',' + ny); crumbled++; }
    }
    for (const k of rm) { const [x, y] = k.split(',').map(Number); if (!this.grid[y][x]?.bed) this.grid[y][x] = null; }
    for (let x = 0; x < COLS; x++) {
      let w = ROWS - 1;
      for (let y = ROWS - 1; y >= 0; y--) if (this.grid[y][x]) { const c = this.grid[y][x]; this.grid[y][x] = null; this.grid[w][x] = c; w--; }
    }
    if (crumbled) this.h('toast', `${crumbled} stone${crumbled > 1 ? 's' : ''} crumbled`, '');
  }
  settle() {
    if (this.phase === 'over') return;
    this.phase = 'resolve';
    if (this.variant === 'puzzle') { this.settlePuzzle(); return; }
    const rev = this.variant === 'chaos' && this.chaosOn('backwards');
    const across = wordsAcross(this.grid, rev);
    const chainMult = this.chain + 1;

    // 1. A word filling the whole row clears straight away.
    const full = across.filter(h => h.len === COLS);
    if (full.length) {
      this.landWords = true;
      const cells = full.flatMap(h => h.cells), bx = this.boost(cells, full.map(h => h.word)), each = Math.round(FULL_POINTS * chainMult * bx.x);
      this.noteBoost(bx, full.length);
      const got = this.pts(each), mx = this.multTag();
      this.score += got * full.length; this.words += full.length;
      full.forEach(h => { this.noteWord(h.word); this.addLog('f', h.word, got, chainMult > 1 ? chainMult : 0); this.h('toast', `FULL ROW  ${h.rev ? '↩ ' : ''}${h.word.toUpperCase()}  +${got}${bx.tag}${mx}`, 'f'); this.checkWotd(h.word); });
      this.grant(cells, each);
      const nr = Math.min(3, full.length); this.fireAttacks(nr * (nr + 1), each, cells[0][0], cells[0][1]);
      this.block(stonesFor(each) * full.length);
      this.h('bigplay', Math.min(4, 1 + full.length + (chainMult > 1 ? 1 : 0)));
      this.banked = this.banked.filter(b => !full.some(f => f.key === b.key));
      // Gold Rush: the row cracks the rock touching it (what breaks goes with the row). Blitz: a full row is 8s on the clock.
      const dugF = this.variant === 'dig' ? this.digHit(cells) : [];
      if (this.variant === 'blitz') this.blitzWord(BLITZ_FULL * full.length);
      this.h('changed');
      this.flash(cells, 'full', () => { this.removeAndDrop(cells.concat(dugF)); this.chain++; this.settle(); });
      return;
    }

    // 2. Bank new words across (each is paid once, tracked by its tiles).
    const old = new Map(this.banked.map(b => [b.key, b]));
    const fresh = [];
    this.banked = across.map(h => {
      if (old.has(h.key)) { h.val = old.get(h.key).val; return h; }
      const bx = this.boost(h.cells, [h.word]), lx = this.attacks ? longX(h.len) : 1; this.noteBoost(bx, 1);
      h.val = Math.round((H_POINTS[h.len] || H_POINTS[5]) * bx.x * lx); h.tag = bx.tag + (lx > 1 ? `  LONG ×${lx}` : ''); fresh.push(h); return h;
    });
    if (fresh.length) this.landWords = true;
    for (const h of fresh) {
      const got = this.pts(h.val);
      this.score += got; this.words++; this.noteWord(h.word);
      this.addLog('h', h.word, got, 0);
      this.checkWotd(h.word);
      this.h('toast', `+${got}  ${h.rev ? '↩ ' : ''}${h.word.toUpperCase()}${h.tag}${this.multTag()}`, 'h');
      this.grant(h.cells, h.val);
      this.block(stonesFor(h.val));
      if (this.attacks && longStones(h.len)) this.h('longword', longStones(h.len));
      if (this.variant === 'blitz') this.blitzWord(BLITZ_ADD[h.len] || BLITZ_ADD[5]);
    }
    if (fresh.length) this.pulse = { keys: new Set(fresh.flatMap(h => h.cells.map(([x, y]) => x + ',' + y))), until: performance.now() + 520 };
    // Gold Rush: new words crack the rock touching them. What breaks clears away and everything above falls in
    // (which can spell more words: a chain).
    if (this.variant === 'dig' && fresh.length) {
      const dug = this.digHit(fresh.flatMap(h => h.cells));
      if (dug.length) {
        this.h('changed');
        setTimeout(() => { if (this.phase === 'over') return; this.removeAndDrop(dug); this.chain++; this.settle(); }, 420);
        return;
      }
    }

    // 3. A word down through banked words cashes them all in.
    const v = wordDown(this.grid, this.banked, rev);
    if (v) {
      this.landWords = true;
      const stack = v.crossed.length;
      const vb = this.boost(Array.from({ length: v.len }, (_, i) => [v.x, v.y0 + i]), [v.word]);
      this.noteBoost(vb, 1);
      const lx = this.attacks ? longX(v.len) : 1;
      const pts = Math.round((v.len * V_PER_LETTER + v.crossed.reduce((s, h) => s + h.val, 0)) * stack * chainMult * vb.x * lx);
      const got = this.pts(pts);
      this.score += got; this.words++; this.noteWord(v.word);
      this.topStack = Math.max(this.topStack, stack);
      this.run.cashed = (this.run.cashed || 0) + stack;
      this.addLog('v', v.word, got, stack * chainMult);
      this.checkWotd(v.word);
      this.h('toast', `↓ ${v.rev ? '↩ ' : ''}${v.word.toUpperCase()}  ×${stack * chainMult}  +${got}${vb.tag}${lx > 1 ? `  LONG ×${lx}` : ''}${this.multTag()}`, 'v');
      const seen = new Set(), cells = [];
      const add = ([x, y]) => { const k = x + ',' + y; if (!seen.has(k)) { seen.add(k); cells.push([x, y]); } };
      for (let i = 0; i < v.len; i++) add([v.x, v.y0 + i]);
      v.crossed.forEach(h => h.cells.forEach(add));
      this.grant(cells, pts);
      this.fireAttacks(stack >= 4 ? 3 : stack >= 3 ? 2 : 1, pts, v.x, v.y0);
      this.block(stonesFor(pts));
      if (this.attacks && longStones(v.len)) this.h('longword', longStones(v.len));
      if (stack >= 3) this.h('bigplay', Math.min(4, stack - 1 + (chainMult > 1 ? 1 : 0)));
      this.banked = this.banked.filter(b => !v.crossed.includes(b));
      const dugV = this.variant === 'dig' ? this.digHit(cells) : [];
      if (this.variant === 'blitz') this.blitzWord(BLITZ_DOWN * stack);
      this.h('changed');
      setTimeout(() => this.flash(cells, 'vert', () => { this.removeAndDrop(cells.concat(dugV)); this.chain++; this.settle(); }), fresh.length ? 320 : 0);
      return;
    }

    // Cracked tiles and ice: now the landing's words are in, an overloaded one breaks if nothing scored (what falls
    // can still spell words).
    if (this.crkDue) {
      this.crkDue = false;
      const brk = !this.landWords;
      const cr = this.grid.some(r => r.some(c => c && c.crk)) && this.checkCracks(brk);
      const ic = this.grid.some(r => r.some(c => c && c.ice)) && this.checkIce(brk);
      if (cr || ic) { this.h('changed'); this.settle(); return; }
    }
    if (this.chain > 1) { this.h('toast', `Chain ×${this.chain}`, 'f'); this.run.chains++; this.run.maxChain = Math.max(this.run.maxChain, this.chain); }
    if (this.keepCur) {
      this.keepCur = false;
      for (const row of this.grid) for (const c of row) if (c && c.bonus) c.bonus = false;
      this.phase = 'play';
      const p = this.cur;
      if (p) while (!this.fits(p.b, p.px, p.py) && p.py > -3) p.py--;
      this.h('changed');
      return;
    }
    for (const row of this.grid) for (const c of row) if (c && c.bonus) c.bonus = false;
    this.landStones();
    if (this.phase === 'over') return;
    this.phase = 'play';
    this.spawn();
  }
  hasBonus(cells) { return cells.some(([x, y]) => this.grid[y] && this.grid[y][x] && this.grid[y][x].bonus); }
  // Rot & Thaw word bonuses: thawed ice x1.5, a word using an ignited letter x3. They stack.
  ignitedIn(cells) { return this.variant === 'rot' && cells.some(([x, y]) => { const c = this.grid[y] && this.grid[y][x]; return c && c.ember && !c.stone; }); }
  // Word bonuses, all stacking. Rot & Thaw: thawed ice ×1.5, an ignited letter ×3. Amnesia: a blank letter
  // (Fog) ×2. Bounty: a word containing a bounty claims it (×2 to ×4, and the run's multiplier goes up).
  boost(cells, words = []) {
    const ice = this.hasBonus(cells), fire = this.ignitedIn(cells);
    const blank = this.variant === 'amnesia' && cells.some(([x, y]) => { const c = this.grid[y] && this.grid[y][x]; return c && c.blank; });
    const bty = this.variant === 'bounty' ? this.bountyHit(words) : 0;
    if (blank) this.run.blankWords++;
    return { ice, fire, x: (ice ? ICE_MULT : 1) * (fire ? FIRE_MULT : 1) * (blank ? AMN_FOG_X : 1) * (bty || 1),
      tag: (ice ? `  ❄×${ICE_MULT}` : '') + (fire ? `  🔥×${FIRE_MULT}` : '') + (blank ? `  BLANK ×${AMN_FOG_X}` : '') + (bty ? `  🎯×${bty}` : '') };
  }
  /* ----- The newer modes ----- */
  modeInit(ms) {
    this.mrng = mulberry32((ms >>> 0) ^ 0x6d0de5);
    const mix = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(this.mrng() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    this.mix = mix;
    if (this.variant === 'amnesia') this.amnInit(ms);
    if (this.variant === 'bounty') { this.bounties = []; this.bountyX = 1; this.bountyAt = 0; this.bountyN = 0; this.bountyBag = []; }
    if (this.variant === 'puzzle') { this.litKeys = new Set(); this.own = new Set(); this.pzw = []; this.bonusN = 0; this.bonusBag = {};
      // The first bonus word comes from the bag, unless the game was handed a 4-letter one (Today's drop), which goes first
      // and leaves the bag otherwise as it was.
      const given = this.wotd; this.wotd = this.bonusDraw(PUZZLE_BONUS_FROM);
      if (given && given !== this.wotd && given.length === PUZZLE_BONUS_FROM && /^[a-z]+$/.test(given)) {
        const bag = this.bonusBag[PUZZLE_BONUS_FROM], i = bag.indexOf(given); if (i >= 0) bag.splice(i, 1); bag.unshift(this.wotd); this.wotd = given; }
      this.pzExtras(); }
    if (this.variant === 'chaos') { this.chaos = null; this.chaosAt = CHAOS_FIRST; this.chaosBag = []; this.chaosLast = ''; this.chaosNext = this.chaosDraw(); }
    if (this.variant === 'dig') this.digInit();
    if (this.variant === 'blitz') this.blitzInit();
  }
  modeTick(dt) {
    if (this.variant === 'amnesia') this.amnesiaTick();
    else if (this.variant === 'bounty') this.bountyTick();
    else if (this.variant === 'chaos') this.chaosTick();
    else if (this.variant === 'dig') this.digTick();
    else if (this.variant === 'blitz') this.blitzTick(dt);
  }
  /* Amnesia: the Jelly. Its phases come from the match's seed (Hunger every other minute, Fog, Spit and Nap shuffled
     in between), so everyone in a battle gets the same ones at the same times. */
  amnInit(ms) {
    const plan = ['nap'];
    let bag = [];
    for (let i = 0; i < 80; i++) { if (i % 2 === 0) plan.push('hunger'); else { if (!bag.length) bag = this.mix(['fog', 'spit', 'nap']); plan.push(bag.shift()); } }
    Object.assign(this, { amnPlan: plan, amnI: 0, lost: [], meal: null, mealAt: [], mealN: 0, nap: null, mealRng: mulberry32((ms >>> 0) ^ 0x3e11ab) });
  }
  amnPhase() { return this.amnPlan ? this.amnPlan[Math.min(this.amnI, this.amnPlan.length - 1)] : null; }
  amnStart(i = this.amnI) { return i === 0 ? 0 : AMN_INTRO + (i - 1) * AMN_PHASE; }
  amnEnd(i = this.amnI) { return AMN_INTRO + i * AMN_PHASE; }
  amnNext() { return this.amnPlan[Math.min(this.amnI + 1, this.amnPlan.length - 1)]; }
  amnLeft() { return Math.max(0, this.amnEnd() - this.elapsed); }
  // Points to fill its belly: more each meal.
  amnNeed() { return Math.round(Math.min(AMN_BELLY_MAX, AMN_BELLY + AMN_BELLY_UP * this.mealN) * this.multX()); }
  // The belly: how full it is (0 to 1) and what filling it wins back, or null when there's nothing to win.
  amnBelly() {
    const b = this.meal && this.meal.eaten ? this.meal : this.nap;
    return b ? { f: Math.min(1, Math.max(0, (this.score - b.from) / b.need)), ch: b.ch, left: b.until ? Math.max(0, b.until - this.elapsed) : this.amnLeft(), need: b.need, got: Math.max(0, this.score - b.from) } : null;
  }
  amnesiaTick() {
    if (this.phase === 'over') return;
    const t = this.elapsed, play = this.phase === 'play';
    // A meal: the warning, then it eats, then its belly is full in time (the letter comes back) or not (it's lost).
    const m = this.meal;
    if (m && !m.eaten && t >= m.at && play) this.amnEat();
    else if (m && m.eaten && play) {
      if (this.score - m.from >= m.need) this.amnFed();
      else if (t >= m.until) this.amnStarve();
    }
    if (this.nap && play && this.score - this.nap.from >= this.nap.need) this.amnRecall();
    // Fog: letters go blank a few seconds after they land.
    if (this.amnPhase() === 'fog') this.amnFog(t);
    // The next phase.
    if (t >= this.amnEnd() && (play || t >= this.amnEnd() + 3000)) {
      const was = this.amnPhase();
      this.amnI++;
      this.amnLeave(was);
      this.amnEnter(this.amnPhase());
    }
    if (this.amnPhase() === 'hunger' && !this.meal && this.mealAt.length && t >= this.mealAt[0] && play) { this.mealAt.shift(); this.amnWarn(); }
  }
  amnEnter(ph) {
    const S = this.amnStart();
    if (ph === 'hunger') this.mealAt = [S, S + AMN_PHASE / 2];
    if (ph === 'spit') this.refreshQueue();
    // Nap: filling its belly wins back the oldest letter it took for good.
    if (ph === 'nap' && this.lost.length) this.nap = { ch: this.lost[0], from: this.score, need: this.amnNeed() };
    this.h('amnPhase', ph);
    this.h('changed');
  }
  amnLeave(ph) {
    if (ph === 'hunger') { this.mealAt = []; if (this.meal && !this.meal.eaten) this.meal = null; }   // a meal still to come is called off (one it has eaten runs its course)
    if (ph === 'nap') this.nap = null;
    if (ph === 'fog') { for (const r of this.grid) for (const c of r) if (c) { c.blank = false; delete c.fogT; } this.h('amnClear'); }
    if (ph === 'spit') this.queue.forEach(p => this.amnDecorate(p, true));
  }
  amnFog(t) {
    let n = 0;
    for (const r of this.grid) for (const c of r) if (c && c.fogT != null && t >= c.fogT) { if (!c.eat && !c.stone) { c.blank = true; n++; } delete c.fogT; }
    if (n) this.h('changed');
  }
  // Spit: every third piece carries a dead letter (a stone once it lands). off: take them out again.
  amnDecorate(p, off) {
    if (!p || this.variant !== 'amnesia') return;
    if (off || this.amnPhase() !== 'spit') { for (const o of p.b) if (o.dead) { o.dead = false; o.ch = this.someLetters(1)[0]; } return; }
    if (p.n % AMN_SPIT_EVERY !== 0 || p.b.some(o => o.dead)) return;
    const plain = p.b.filter(o => !o.orb && !o.wild && !o.bomb);
    if (plain.length) { const o = plain[Math.floor(this.rng() * plain.length)]; o.dead = true; o.ch = ''; }
  }
  // The letter it's about to eat: one on your board (the more tiles of it, the likelier), and once a vowel is lost
  // for good, never another vowel. With nothing worth eating on the board, any common letter.
  amnPick() {
    const lostV = this.lost.some(isV), ok = ch => ch && !this.lost.includes(ch) && !'jqxz'.includes(ch) && !(lostV && isV(ch));
    const n = {};
    for (const r of this.grid) for (const c of r) if (c && !c.stone && !c.eat && ok(c.ch)) n[c.ch] = (n[c.ch] || 0) + 1;
    const tbl = {};
    for (const ch in n) tbl[ch] = n[ch] * (LETTER_W[ch] || 1);
    if (!Object.keys(tbl).length) for (const ch in LETTER_W) if (ok(ch) && LETTER_W[ch] >= 2) tbl[ch] = LETTER_W[ch];
    let tot = 0; for (const k in tbl) tot += tbl[k];
    let r = this.mealRng() * tot;
    for (const k in tbl) { r -= tbl[k]; if (r <= 0) return k; }
    return Object.keys(tbl)[0] || null;
  }
  amnWarn() {
    const ch = this.amnPick();
    if (!ch) return;
    this.meal = { ch, at: this.elapsed + AMN_WARN, eaten: false };
    this.h('amnWarn', ch);
    this.h('changed');
  }
  amnEat() {
    const m = this.meal, cells = [], ids = new Set();
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const c = this.grid[y][x];
      if (c && !c.stone && !c.eat && c.ch === m.ch) { c.eat = true; c.blank = false; delete c.fogT; cells.push([x, y]); ids.add(c.id); }
    }
    // Words those tiles were in stop counting. If the letter comes back they count again, without paying twice.
    m.bank = this.banked.filter(h => h.cells.some(([x, y]) => this.grid[y][x] && ids.has(this.grid[y][x].id)));
    this.banked = this.banked.filter(h => !m.bank.includes(h));
    Object.assign(m, { eaten: true, from: this.score, need: this.amnNeed(), until: this.elapsed + AMN_MEAL });
    this.mealN++; this.run.eaten++;
    // The letter stops falling: the pieces waiting (and the one falling) get new letters.
    this.refreshQueue();
    for (const p of [this.cur, this.hold]) if (p && p.b.some(o => !o.wild && !o.dead && o.ch === m.ch)) this.relabel(p);
    this.h('amnEat', m.ch, cells);
    this.h('changed');
  }
  // Tiles it has eaten: where they are now.
  amnEatenCells() { const out = []; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (this.grid[y][x] && this.grid[y][x].eat) out.push([x, y]); return out; }
  // The letter comes back: its tiles spell again (words they were in count again, unpaid; new ones score).
  amnGiveBack(m) {
    const cells = this.amnEatenCells();
    for (const [x, y] of cells) this.grid[y][x].eat = false;
    this.meal = null;
    this.banked.push(...(m.bank || []));
    if (this.phase === 'play' && this.cur) { this.chain = 0; this.keepCur = true; this.settle(); }
    return cells;
  }
  amnFed() {
    const m = this.meal;
    this.run.saved++;
    this.h('amnBack', m.ch, this.amnEatenCells(), true);
    this.amnGiveBack(m);
    this.h('changed');
  }
  amnStarve() {
    const m = this.meal, ch = m.ch;
    // It's full: past the limit (or a second vowel) it spits the letter back out.
    if (this.lost.length >= AMN_LOST_MAX || (isV(ch) && this.lost.some(isV))) { this.h('amnBack', ch, this.amnEatenCells(), false); this.amnGiveBack(m); this.h('changed'); return; }
    const cells = this.amnEatenCells();
    this.h('amnLost', ch, cells);
    for (const [x, y] of cells) this.grid[y][x] = null;
    for (let x = 0; x < COLS; x++) { let w = ROWS - 1; for (let y = ROWS - 1; y >= 0; y--) if (this.grid[y][x]) { const c = this.grid[y][x]; this.grid[y][x] = null; this.grid[w][x] = c; w--; } }
    this.meal = null; this.lost.push(ch); this.run.forgot++;
    if (this.phase === 'play' && this.cur) { this.chain = 0; this.keepCur = true; this.settle(); }
    this.h('changed');
  }
  // Nap: a full belly brings back the oldest lost letter.
  amnRecall() {
    const ch = this.nap.ch;
    this.nap = null; this.lost = this.lost.filter(c => c !== ch); this.run.saved++;
    this.h('amnBack', ch, [], true);
    this.h('changed');
  }
  /* Bounty: up to three target words at a time. */
  bountyDraw() {
    for (let t = 0; t < 60; t++) {
      if (!this.bountyBag.length) this.bountyBag = this.mix(BOUNTY_WORDS);
      const w = this.bountyBag.shift();
      if (this.bounties.some(b => b.word === w)) continue;
      if (this.bountyN < 2 && w.length > 4) { this.bountyBag.push(w); continue; }   // the first two are short
      return w;
    }
    return 'star';
  }
  addBounty() {
    const word = this.bountyDraw(), life = Math.round(BOUNTY_LIFE * (this.pace === 'slow' ? 1.3 : this.pace === 'fast' ? 0.85 : 1));
    this.bountyN++;
    this.bounties.push({ id: this.bountyN, word, val: BOUNTY_X[word.length] || 4, until: this.elapsed + life, life });
    this.h('bountyNew', word);
    this.h('changed');
  }
  bountyTick() {
    const now = this.elapsed;
    for (const b of this.bounties.slice()) {
      if (now < b.until) continue;
      this.bounties = this.bounties.filter(x => x !== b);
      this.bountyX = Math.max(1, +(this.bountyX - BOUNTY_DOWN).toFixed(2));
      this.run.bountyMissed++;
      this.bountyAt = Math.max(this.bountyAt, now + BOUNTY_GAP);
      this.h('bountyLost', b.word, this.bountyX);
      this.h('toast', `⌛ ${b.word.toUpperCase()} got away · bounty ${fmtX(this.bountyX)}`, 'bad');
      this.h('changed');
    }
    if (this.bounties.length < BOUNTY_MAX && now >= this.bountyAt) { this.addBounty(); this.bountyAt = now + BOUNTY_STEP; }
  }
  // Words just scored: any that contains a bounty word claims it. Returns the claiming word's bonus (0: none).
  bountyHit(words) {
    const hits = this.bounties.filter(b => words.some(w => w && w.includes(b.word)));
    if (!hits.length) return 0;
    this.bounties = this.bounties.filter(b => !hits.includes(b));
    for (const b of hits) this.bountyX = +(this.bountyX + (BOUNTY_UP[b.word.length] || 1)).toFixed(2);
    this.run.bounties += hits.length;
    this.run.bountyMax = Math.max(this.run.bountyMax || 1, this.bountyX);
    this.bountyAt = Math.max(this.bountyAt, this.elapsed + BOUNTY_GAP);
    this.h('bounty', hits.map(b => b.word), this.bountyX);
    // In a battle, claiming a bounty sends stones at your target.
    this.h('bigplay', Math.min(4, hits.reduce((n, b) => n + (b.word.length >= 5 ? 2 : 1), 0)));
    return Math.max(...hits.map(b => b.val));
  }
  /* Puzzle Box: nothing clears. Every new word across or down lights up and stays; see puzzleDrop for the points. */
  settlePuzzle() {
    const g = this.grid, wild = [];
    // A ★ tile becomes the letter that scores best where it landed.
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (g[y][x] && g[y][x].wild) wild.push([x, y]);
    for (const [x, y] of wild) this.resolveWildPuzzle(x, y);
    if (wild.length) { this.run.wilds += wild.length; this.h('wild', wild); this.h('toast', `★ became ${wild.map(([x, y]) => g[y][x].ch.toUpperCase()).join(' and ')}`, 'o'); }
    const { fresh, combo, n } = puzzleDrop(g, this.litKeys, this.bans, this.wotd, this.gems, this.own);
    for (const h of fresh) {
      this.litKeys.add(h.dir + h.key);
      // Every word lit, and which tiles it used, for the finished box in results and History.
      h.wi = this.pzw.push([h.word, 0, h.dir, h.ban ? 1 : 0]) - 1;
      for (const [x, y] of h.cells) { const c = g[y][x]; (c.wi || (c.wi = [])).push(h.wi); c.lit = true; c[h.dir === 'h' ? 'litH' : 'litV'] = true; if (!h.ban) c.litOk = true; }
    }
    const rockHit = new Set();
    for (const h of fresh) {
      if (h.ban) this.run.bannedHits++;
      const got = this.pts(h.base), mult = +((1 + CROSS_X * h.cross + ROCK_X * h.rock) * combo * h.gem * (h.ban ? TAKEN_X : 1)).toFixed(2);
      this.pzw[h.wi][1] = got;
      this.score += got; this.words++; this.noteWord(h.word);
      this.run.litWords++; this.run.crossings += h.cross;
      if (h.rock) { this.run.rockWords = (this.run.rockWords || 0) + 1; for (const [x, y] of h.rockCells) rockHit.add(x + ',' + y); }
      if (h.gem > 1) this.run.gemWords = (this.run.gemWords || 0) + 1;
      this.addLog(h.dir === 'v' ? 'v' : h.len >= COLS ? 'f' : 'h', h.word, got, mult > 1 ? mult : 0);
      this.h('toast', `${h.dir === 'v' ? '↓ ' : ''}${h.word.toUpperCase()}  +${got.toLocaleString()}${h.ban ? '  taken −10%' : ''}${h.cross ? `  crosses ${h.cross}` : ''}${h.rock ? `  against ${h.rock > 1 ? h.rock + ' stones' : 'a stone'}` : ''}${h.gem > 1 ? `  gem ×${h.gem}` : ''}`, h.dir === 'v' ? 'v' : 'h');
      // In a battle, the first board to score a word takes it: everyone else scores it 10% less (never the bonus word).
      if (this.bans && h.word !== this.wotd && !this.bans.has(h.word)) { this.bans.add(h.word); if (this.own) this.own.add(h.word); this.h('banned', h.word); }
      this.checkWotd(h.word);
    }
    if (n >= 2) {
      this.run.combos++; this.run.maxCombo = Math.max(this.run.maxCombo || 0, n);
      this.h('toast', `COMBO ×${+combo.toFixed(2)} · ${n} words from one drop`, 'f');
    }
    if (fresh.length) this.pulse = { keys: new Set(fresh.flatMap(h => h.cells.map(([x, y]) => x + ',' + y))), until: performance.now() + 520 };
    if (rockHit.size) this.rockFx = { keys: rockHit, until: performance.now() + 900 };
    this.landStones();
    if (this.phase === 'over') return;
    this.phase = 'play';
    this.spawn();
  }
  // Puzzle Box's ★: try every letter and keep the one that scores most right now (the bonus word counts most).
  resolveWildPuzzle(x, y) {
    const c = this.grid[y][x];
    let best = 'e', bv = -1;
    c.wild = false;
    for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
      c.ch = ch;
      let v = (LETTER_W[ch] || 0) / 100;
      for (const h of puzzleDrop(this.grid, this.litKeys, this.bans, this.wotd, this.gems, this.own).fresh) v += h.base + (this.wotd && h.word.includes(this.wotd) ? 1e6 : 0);
      if (v > bv) { bv = v; best = ch; }
    }
    c.ch = best; c.wc = true; c.id = this.uid++; c.wildFx = performance.now() + 900;
  }
  // Puzzle Box's power: the falling piece becomes a single ★ tile where it is. Three to spend each game.
  useWild() {
    const p = this.cur;
    if (!p || this.wilds <= 0 || this.phase !== 'play' || (p.b.length === 1 && p.b[0].wild)) return false;
    const o = readOrder(p.b)[0];
    this.cur = { type: 'O', b: [{ x: 0, y: 0, ch: '?', wild: true }], px: p.px + o.x, py: p.py + o.y, n: p.n };
    this.wilds--; this.lastPowerAt = this.elapsed; this.run.powers.wild = (this.run.powers.wild || 0) + 1;
    this.groundT = 0;
    this.h('changed');
    return true;
  }
  // Stones: about 15% of Medium and Large (14 or 15, 21 or 22), a few in Small. Shapes (posts, L shapes, blocks,
  // T shapes) either dropped onto the floor or other stones, building towers with valleys between, or hung in
  // the air as structures to build around and under. Never in the top three rows, no shape right beside
  // another, and the columns where pieces come in keep their stones to the bottom two rows so the box doesn't
  // fill early. They never move or break, and words stop at them; a word built against one scores +50%
  // (ROCK_X). Set by the match seed, so a battle's boxes all match.
  pzStones(max) {
    if (!max) return;
    const R = () => this.mrng(), want = max - Math.floor(R() * 2), lim = ROWS - Math.ceil(ROWS * 0.6), TOP = 3;
    const mid = Math.floor((COLS - 2) / 2), drop = X => X >= mid - 1 && X <= mid + 2;
    const all = [2, 3, 4].flatMap(k => ROCK_SHAPES[k]);
    const at = (x, y) => y >= 0 && y < ROWS && x >= 0 && x < COLS ? this.grid[y][x] : null;
    let left = want, gi = 0;
    for (let tries = 0; left > 0 && tries < 3000; tries++) {
      const pool = all.filter(sh => sh.length <= left && left - sh.length !== 1);
      if (!pool.length) break;
      // Bigger shapes more often, so they read as a few real obstacles rather than a field of posts.
      const big = pool.filter(sh => sh.length === Math.max(...pool.map(q => q.length)));
      const shp = (R() < 0.5 ? big : pool)[Math.floor(R() * (R() < 0.5 ? big : pool).length)] || pool[0];
      const w = Math.max(...shp.map(c => c[0])) + 1, h = Math.max(...shp.map(c => c[1])) + 1, x = Math.floor(R() * (COLS - w + 1));
      const fits = top => shp.every(([dx, dy]) => top + dy < ROWS && !at(x + dx, top + dy));
      const air = R() < 0.5;
      let top;
      if (air) { top = TOP + Math.floor(R() * (ROWS - h - TOP + 1)); if (!fits(top)) continue; }
      else { if (!fits(0)) continue; top = 0; while (fits(top + 1)) top++; if (top < Math.max(TOP, lim)) continue; }
      if (top < TOP) continue;
      const mine = new Set(shp.map(([dx, dy]) => (x + dx) + ',' + (top + dy)));
      // Dropped ones rest on something everywhere; none sits right beside another shape (that rule eases
      // off if the box is too crowded to reach the count without it).
      const apart = tries < 1500;
      const ok = shp.every(([dx, dy]) => {
        const X = x + dx, Y = top + dy, below = Y + 1;
        if (drop(X) && Y < ROWS - 2) return false;
        if (!air && !mine.has(X + ',' + below) && below < ROWS && !(at(X, below) && at(X, below).rock)) return false;
        return !apart || [-1, 1].every(d => mine.has((X + d) + ',' + Y) || !(at(X + d, Y) && at(X + d, Y).stone));
      });
      if (!ok) continue;
      for (const [dx, dy] of shp) this.grid[top + dy][x + dx] = { stone: true, fixed: true, rock: true, grp: gi, ch: '', id: this.uid++ };
      gi++; left -= shp.length;
    }
    this.rockGrp = gi;
  }
  // The box's pre-placed blocks, all from the match seed. Small picks two of the three kinds.
  pzExtras() {
    const S = PUZZLE_SIZES[this.pzSize];
    this.gems = new Map(); this.mossSrc = []; this.rockGrp = 0;
    const kinds = this.mix(['stones', 'gems', 'moss']).slice(0, S.kinds || 3);
    this.pzKinds = kinds;
    if (kinds.includes('stones')) this.pzStones(S.stones);
    if (kinds.includes('moss')) this.pzMoss(S.moss);
    if (kinds.includes('gems')) this.pzGems(S.gems);
  }
  // Moss blocks: the box starts with one or two, on the floor or in the air (never in the top three rows or the
  // drop columns), each with room around it to grow.
  pzMoss(n) {
    const R = () => this.mrng(), mid = Math.floor((COLS - 2) / 2), drop = X => X >= mid - 1 && X <= mid + 2;
    const room = (x, y) => { let k = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if ((dx || dy) && Y >= 0 && Y < ROWS && X >= 0 && X < COLS && !this.grid[Y][X]) k++; } return k; };
    for (let i = 0; i < n; i++) {
      const can = [];
      for (let y = Math.max(3, Math.ceil(ROWS / 2)); y < ROWS; y++) for (let x = 0; x < COLS; x++) if (!this.grid[y][x] && !drop(x) && room(x, y) >= 4 && !this.mossSrc.some(m => Math.abs(m.x - x) + Math.abs(m.y - y) < 4)) can.push([x, y]);
      if (!can.length) continue;
      const [x, y] = can[Math.floor(R() * can.length)];
      this.grid[y][x] = { stone: true, fixed: true, mossc: true, ch: '', id: this.uid++ };
      this.mossSrc.push({ x, y, t: 0, ms: MOSS_MS });
    }
  }
  // Gem squares: empty squares below the top three rows, about half of them right beside a stone.
  pzGems(n) {
    const R = () => this.mrng(), free = [], near = [];
    const nextTo = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const c = this.grid[y + dy] && this.grid[y + dy][x + dx]; return c && c.stone; });
    for (let y = 3; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (!this.grid[y][x]) (nextTo(x, y) ? near : free).push([x, y]);
    for (let i = 0; i < n; i++) {
      const pool = (near.length && (R() < 0.5 || !free.length)) ? near : free;
      if (!pool.length) break;
      const [x, y] = pool.splice(Math.floor(R() * pool.length), 1)[0];
      for (const p of [near, free]) for (let j = p.length - 1; j >= 0; j--) if (Math.abs(p[j][0] - x) <= 1 && Math.abs(p[j][1] - y) <= 1) p.splice(j, 1);
      this.gems.set(x + ',' + y, R() < GEM_GOLD ? 3 : 2);
    }
  }
  // Moss grows: every moss block (the starting ones and every one grown since) fills one empty square of the 8
  // around it when its 30s timer runs out; with no room around it, it waits. New moss starts its own timer.
  mossTick(dt) {
    const cur = this.cur ? new Set(this.cellsOf(this.cur).map(c => c.x + ',' + c.y)) : null, n0 = this.mossSrc.length;
    for (let i = 0; i < n0; i++) {
      const m = this.mossSrc[i], ring = [];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = m.x + dx, Y = m.y + dy;
        if ((!dx && !dy) || Y < 0 || Y >= ROWS || X < 0 || X >= COLS) continue;
        const c = this.grid[Y][X];
        if (!c && (!cur || !cur.has(X + ',' + Y))) ring.push([X, Y]);
      }
      m.ms = MOSS_MS;
      m.room = ring.length > 0;
      if (!ring.length) { m.t = Math.min(m.t, m.ms); continue; }
      m.t += dt;
      if (m.t < m.ms) continue;
      m.t = 0;
      const [X, Y] = ring[Math.floor(this.mrng() * ring.length)];
      this.grid[Y][X] = { stone: true, fixed: true, mossc: true, ch: '', id: this.uid++, born: performance.now() };
      this.mossSrc.push({ x: X, y: Y, t: 0, ms: MOSS_MS, room: true });
      this.gems.delete(X + ',' + Y);
      this.run.mossGrown = (this.run.mossGrown || 0) + 1;
      this.h('moss', X, Y);
    }
  }
  bonusDraw(n) {
    if (!this.bonusBag[n] || !this.bonusBag[n].length) this.bonusBag[n] = this.mix(bonusPool(n));
    return this.bonusBag[n].shift() || 'word';
  }
  litCount() { let n = 0; for (const row of this.grid) for (const c of row) if (c && c.lit) n++; return n; }
  /* Chaos Carnage: a new rule every 35s, in an order set by the seed. */
  chaosOn(k) { return !!this.chaos && this.chaos.k === k; }
  chaosDraw() {
    if (!this.chaosBag.length) {
      const b = this.mix(Object.keys(CHAOS));
      if (b[0] === this.chaosLast) b.push(b.shift());
      this.chaosBag = b;
    }
    return this.chaosBag.shift();
  }
  chaosTick() {
    const t = this.elapsed;
    if (this.phase !== 'play') return;
    if (this.chaos && t >= this.chaos.until) this.chaosEnd();
    if (!this.chaos && t >= this.chaosAt) this.chaosStart();
    if (this.chaosOn('rockslide') && t >= this.chaos.rockAt) {
      this.chaos.rockAt += ROCK_EVERY;
      this.pending.stones = Math.min(8, this.pending.stones + 2);
      this.h('toast', '🪨 Rockslide: 2 stones land after your next drop', 'bad');
      this.h('changed');
    }
  }
  chaosStart() {
    const k = this.chaosNext || this.chaosDraw();
    this.chaosLast = k; this.chaosNext = this.chaosDraw();
    this.chaos = { k, at: this.elapsed, until: this.elapsed + CHAOS_LEN, dir: this.mrng() < 0.5 ? -1 : 1, rockAt: this.elapsed + 2000 };
    this.run.events++;
    this.refreshQueue();
    this.h('chaos', k, this.chaos.dir);
    this.h('changed');
  }
  chaosEnd() {
    const k = this.chaos.k;
    this.chaos = null; this.chaosAt = this.elapsed + CHAOS_GAP;
    if (k === 'backwards') this.banked = this.banked.filter(h => !h.rev);   // words read backwards stop counting
    this.h('chaosEnd', k);
    this.h('changed');
  }
  // After a piece lands: wildcards pick their letter, bombs go off, and a tilted board slides.
  chaosLanded() {
    const g = this.grid, wild = [], bombs = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = g[y][x]; if (c && c.wild) wild.push([x, y]); if (c && c.bomb) bombs.push([x, y]); }
    for (const [x, y] of wild) this.resolveWild(x, y);
    if (wild.length) {
      this.run.wilds += wild.length;
      this.h('wild', wild);
      this.h('toast', `★ became ${wild.map(([x, y]) => g[y][x].ch.toUpperCase()).join(' and ')}`, 'o');
    }
    if (bombs.length) this.blast(bombs);
    if (this.chaosOn('tilt') && this.tiltBoard(this.chaos.dir)) { this.run.tilts++; this.h('tilted', this.chaos.dir); }
  }
  // A wildcard becomes the letter that makes the longest words through it (or a common letter if none do).
  resolveWild(x, y) {
    const g = this.grid, c = g[y][x], rev = this.chaosOn('backwards');
    let a = y, b = y;
    while (a > 0 && solid(g[a - 1][x])) a--;
    while (b < ROWS - 1 && solid(g[b + 1][x])) b++;
    let best = 'e', bv = -1;
    for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
      c.ch = ch;
      let v = (LETTER_W[ch] || 0) / 100;
      for (const h of wordsAcross(g, rev)) if (h.y === y && x >= h.x && x < h.x + h.len) v += h.len * h.len;
      for (let s = a; s <= y; s++) for (let e = Math.max(y, s + 2); e <= b; e++) {
        let w = '';
        for (let k = s; k <= e; k++) w += g[k][x].ch;
        if (DICT.has(w) || (rev && DICT.has(revW(w)))) v += (e - s + 1) ** 2;
      }
      if (v > bv) { bv = v; best = ch; }
    }
    c.ch = best; c.wild = false; c.id = this.uid++; c.wildFx = performance.now() + 900;
  }
  // Bombs blast the 3×3 around where they land (themselves too). No points, just room.
  blast(spots) {
    const g = this.grid, hit = new Set();
    for (const [x, y] of spots) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx >= 0 && nx < COLS && ny >= 0 && ny < ROWS && g[ny][nx]) hit.add(nx + ',' + ny);
    }
    const cells = [...hit].map(k => k.split(',').map(Number));
    this.h('blast', cells);
    for (const [x, y] of cells) g[y][x] = null;
    this.fall();
    this.run.blasted += cells.length;
    this.h('toast', `💣 Boom! ${cells.length} tile${cells.length === 1 ? '' : 's'} blasted`, 'o');
  }
  // Everything drops to the floor of its column. True if anything moved.
  fall() {
    let moved = false;
    for (let x = 0; x < COLS; x++) {
      let w = ROWS - 1;
      for (let y = ROWS - 1; y >= 0; y--) if (this.grid[y][x]) { const c = this.grid[y][x]; if (w !== y) { this.grid[y][x] = null; this.grid[w][x] = c; moved = true; } w--; }
    }
    return moved;
  }
  // Tilt: every row's tiles slide to one side (dir -1 left, 1 right), then fall, until nothing moves.
  tiltBoard(dir) {
    let moved = false;
    for (let pass = 0; pass < 8; pass++) {
      let any = false;
      for (let y = 0; y < ROWS; y++) {
        const row = this.grid[y], tiles = row.filter(Boolean);
        if (!tiles.length || tiles.length === COLS) continue;
        const pad = Array(COLS - tiles.length).fill(null), nr = dir < 0 ? [...tiles, ...pad] : [...pad, ...tiles];
        if (nr.some((c, x) => c !== row[x])) { this.grid[y] = nr; any = true; }
      }
      if (this.fall()) any = true;
      if (!any) break;
      moved = true;
    }
    return moved;
  }
  /* ----- Rot & Thaw ----- */
  seasonAt() {
    const S = this.sumMs, cyc = S + this.winMs, t = this.elapsed % cyc;
    return t < S ? { name: 'summer', left: S - t, frac: t / S }
      : { name: 'winter', left: cyc - t, frac: (t - S) / this.winMs };
  }
  seasonPace() {
    if (this.season === 'winter') return ROT_WINTER_PACE;
    const s = this.seasonAt();
    return s.name === 'summer' ? 1 - ROT_SUMMER_RAMP * s.frac : 1 - ROT_SUMMER_RAMP;
  }
  seasonTick(dt) {
    const want = this.seasonAt().name;
    if (want !== this.season) {
      if (want === 'winter') { this.season = 'winter'; for (const p of [this.cur, ...this.queue]) this.ensureIce(p); this.h('season', 'winter'); this.h('changed'); }
      else if (this.phase === 'play' && this.cur) { this.season = 'summer'; this.h('season', 'summer'); this.thaw(); }
    }
    // Burning rot: flames for BURN_MS, then it crumbles once play allows.
    if (this.burnLeft > 0) { this.burnLeft = Math.max(0, this.burnLeft - dt); if (!this.burnLeft) this.burnDue = true; }
    if (this.burnDue) { if (this.phase === 'play' && this.cur) { this.burnDue = false; this.finishBurn(); } }
    else if (!this.burnLeft) this.burnCheck();
    const winter = this.season === 'winter';
    const warm = this.warmCells(), glow = this.orbCells(), banked = new Set(this.banked.flatMap(h => h.cells.map(([x, y]) => x + ',' + y)));
    const rotted = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const c = this.grid[y][x];
      if (!c || c.stone || c.ice || c.burning) continue;
      const k = x + ',' + y;
      if (warm.has(k)) { c.snow = 0; continue; }
      if (winter) {
        if (c.fresh) continue;                                  // landed this blizzard
        if ((c.snow || 0) < 1) c.snow = Math.min(1, (c.snow || 0) + dt / SNOW_MS);
      } else {
        if (c.snow) c.snow = Math.max(0, c.snow - dt / MELT_MS);
        // Summer heat: banked words left alone rot slowly; anything next to a power letter rots fast.
        const rate = glow.has(k) && !c.orb ? 1 / ROT_ORB_MS : banked.has(k) ? 1 / ROT_DECAY_MS : 0;
        if (rate && this.phase === 'play') { c.rot = Math.min(1, (c.rot || 0) + rate * dt); if (c.rot >= 1) rotted.push([x, y]); }
      }
    }
    if (rotted.length) this.rubble(rotted);
    if (warm.size) this.meltNearEmbers();
  }
  rubble(cells) {
    const keys = new Set(cells.map(([x, y]) => x + ',' + y));
    const words = this.banked.filter(h => h.cells.some(([x, y]) => keys.has(x + ',' + y)));
    // The whole word goes at once.
    for (const h of words) for (const [x, y] of h.cells) { const c = this.grid[y][x]; if (c && !c.stone && !c.burning) { this.grid[y][x] = { stone: true, rubble: true, ch: '', id: this.uid++ }; keys.add(x + ',' + y); } }
    for (const [x, y] of cells) { const c = this.grid[y][x]; if (c && !c.stone && !c.burning) this.grid[y][x] = { stone: true, rubble: true, ch: '', id: this.uid++ }; }
    this.banked = this.banked.filter(h => !words.includes(h));
    this.run.rotted += keys.size; this.run.rottedWords += words.length;
    this.h('rotted', [...keys].map(k => k.split(',').map(Number)));
    this.h('toast', `🍂 ${words.length ? words.map(h => h.word.toUpperCase()).join(', ') : 'A word'} rotted into rubble`, 'bad');
    this.h('changed');
  }
  // Ignited letters burn rot they touch, and the fire spreads through all rot and rubble joined to it.
  burnCheck() {
    if (this.burnLeft > 0 || this.burnDue) return 0;
    const g = this.grid, at = (x, y) => g[y] && g[y][x];
    const rotten = c => c && !c.ember && !c.burning && (c.rubble || (!c.stone && (c.rot || 0) >= BURN_MIN));
    const seen = new Set(), stack = [];
    const visit = (x, y) => { const k = x + ',' + y; if (!seen.has(k) && rotten(at(x, y))) { seen.add(k); stack.push([x, y]); } };
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const c = g[y][x];
      if (c && c.ember && !c.stone) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) visit(x + dx, y + dy);
    }
    while (stack.length) { const [x, y] = stack.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) visit(x + dx, y + dy); }
    if (!seen.size) return 0;
    const cells = [...seen].map(k => k.split(',').map(Number));
    for (const [x, y] of cells) g[y][x].burning = true;
    this.burnLeft = BURN_MS;
    this.run.burned += cells.length;
    this.h('burning', cells);
    this.h('toast', `🔥 Burning ${cells.length} rotten tile${cells.length > 1 ? 's' : ''}`, 'o');
    this.h('changed');
    return cells.length;
  }
  finishBurn() {
    const cells = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (this.grid[y][x] && this.grid[y][x].burning) { cells.push([x, y]); this.grid[y][x] = null; }
    if (!cells.length) return;
    for (let x = 0; x < COLS; x++) {
      let w = ROWS - 1;
      for (let y = ROWS - 1; y >= 0; y--) if (this.grid[y][x]) { const c = this.grid[y][x]; this.grid[y][x] = null; this.grid[w][x] = c; w--; }
    }
    this.h('burnt', cells);
    this.h('changed');
    this.chain = 0; this.keepCur = true; this.settle();
  }
  // Placed power letters: the 3x3 around each one (not counting itself) rots fast in summer.
  orbCells() {
    const out = new Set();
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const c = this.grid[y][x];
      if (!c || !c.orb || !POWERS.includes(c.orb)) continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) out.add((x + dx) + ',' + (y + dy));
    }
    return out;
  }
  /* Ignite: an ember block keeps the 3x3 around it warm (no snow) and melts nearby ice. */
  warmCells() {
    const out = new Set();
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      if (!this.grid[y][x] || !this.grid[y][x].ember) continue;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) out.add((x + dx) + ',' + (y + dy));
    }
    return out;
  }
  meltNearEmbers() {
    const warm = this.warmCells(), melted = [];
    if (!warm.size) return 0;
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const c = this.grid[y][x];
      if (c && c.ice && warm.has(x + ',' + y)) { c.ice = false; c.cracked = false; c.bonus = true; c.snow = 0; melted.push([x, y]); }
    }
    if (melted.length) { this.run.iceMelted += melted.length; this.h('melted', melted); this.h('toast', `🔥 Melted ${melted.length} ice letter${melted.length > 1 ? 's' : ''} · words score ×${ICE_MULT}`, 'o'); }
    return melted.length;
  }
  useIgnite() {
    if (this.power !== 'ignite' || this.phase !== 'play' || !this.cur || this.powerCool() > 0) return false;
    this.spendPower('ignite');
    this.cur.fire = true;
    this.h('ignited');
    this.h('toast', '🔥 Ignited! Land it on rot to burn it away · melts ice · its words score ×3', 'o');
    this.h('changed');
    return true;
  }
  // A cracked tile (from a stretch attack) scores like any letter. Once CRACK_HOLD letters are stacked on it, it breaks
  // after the next landing that scores no word (brk); the letters above it drop one row. Returns whether one broke.
  checkCracks(brk = true) {
    for (let x = 0; x < COLS; x++) for (let y = ROWS - 1; y >= 0; y--) {
      const c = this.grid[y][x];
      if (!c || !c.crk) continue;
      let above = 0;
      for (let k = y - 1; k >= 0 && this.grid[k][x]; k--) above++;
      c.crkN = Math.min(CRACK_HOLD - 1, above);
      if (above < CRACK_HOLD || !brk) continue;
      for (let k = y; k > y - above; k--) this.grid[k][x] = this.grid[k - 1][x];
      this.grid[y - above][x] = null;
      this.pulse = null;
      this.h('crackBreak', [[x, y]]);
      this.h('toast', 'A cracked tile broke', 'o');
      this.checkCracks();
      return true;
    }
    return false;
  }
  // Ice holds one letter on top (it cracks). With two or more on it, it shatters after the next landing that scores no
  // word, the same as a cracked tile (brk); a landing that scores keeps it whole, and its words are paid first.
  // Returns whether any shattered.
  checkIce(brk = true) {
    const broke = [];
    for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) {
      const c = this.grid[y][x];
      if (!c || !c.ice) continue;
      let above = 0;
      for (let k = y - 1; k >= 0 && this.grid[k][x]; k--) above++;
      c.cracked = above >= 1;
      if (above >= 2) broke.push([x, y]);
    }
    if (!broke.length || !brk) return false;
    for (const [x, y] of broke) this.grid[y][x] = null;
    for (let x = 0; x < COLS; x++) {
      let w = ROWS - 1;
      for (let y = ROWS - 1; y >= 0; y--) if (this.grid[y][x]) { const c = this.grid[y][x]; this.grid[y][x] = null; this.grid[w][x] = c; w--; }
    }
    this.run.iceShattered += broke.length;
    this.h('iceBreak', broke);
    this.h('toast', `❄ ${broke.length} ice letter${broke.length > 1 ? 's' : ''} shattered`, 'bad');
    this.checkIce();
    return true;
  }
  // End of the blizzard: ice turns to ordinary letters, and any new word it completes then scores the ice bonus.
  thaw() {
    let n = 0;
    for (const row of this.grid) for (const c of row) { if (c) c.fresh = false; if (c && c.ice) { c.ice = false; c.cracked = false; c.bonus = true; n++; } }
    this.run.iceThawed += n;
    for (const p of [this.cur, this.hold, ...this.queue]) if (p) for (const o of p.b) o.ice = false;
    this.h('changed');
    if (n && this.phase === 'play' && this.cur) { this.chain = 0; this.keepCur = true; this.settle(); }
  }
  landStones() {
    const n = this.pending.stones;
    if (!n) return;
    this.pending.stones = 0;
    const struck = [];
    for (let i = 0; i < n; i++) {
      const cols = [...Array(COLS).keys()].filter(x => !this.grid[0][x]);
      if (!cols.length) { this.end(); return; }
      const x = cols[Math.floor(this.rng() * cols.length)];
      let y = ROWS - 1; while (this.grid[y][x]) y--;
      this.grid[y][x] = this.variant === 'dig' ? digRock(this) : { stone: true, ch: '', id: this.uid++ };
      struck.push([x, y]);
    }
    this.h('stoned', struck);
    this.h('toast', `${n} stones landed`, 'bad');
    this.h('changed');
  }
  // Solo hazard: the multiplayer attacks, in turn, on a fixed beat (same for everyone on the daily).
  hazardNext() { return ATTACKS[this.hazardIdx % ATTACKS.length]; }
  hazardIn() { return Math.max(1, this.hazardAt - this.dropped); }
  hzTiers() { return HAZARD_TIERS; }
  hzScale() { return this.variant === 'rot' || this.variant === 'chaos' ? 2 : 1; }   // Rot & Thaw and Chaos Carnage ramp hazards half as fast
  hazardLevel() { return hazardTier(Math.floor(this.dropped / this.hzScale())); }
  hazard() {
    const k = this.hazardNext(); this.hazardIdx++;
    const n = k === 'stones' ? this.hzTiers()[this.hazardLevel()].stones : 1;
    this.receive(k, n);
    this.h('hazard', k, n);
    this.h('toast', `⚠ Hazard incoming: ${attackLabel(k, n)}`, 'bad');
  }
  // Attacks (and solo hazards) queue in the incoming meter, so a quick word can block them. The first lands after
  // INCOMING_MS, the rest one by one after it.
  receive(kind, n) {
    if (this.phase === 'over' || this.incoming.length >= 8) return;
    // Battles start gently: for the opening minute attacks land at half strength (half the stones; stretches
    // and speed-ups are softened when they land, see apply).
    if (this.attacks && this.elapsed < SOFT_MS) {
      if (!this.softTold) { this.softTold = true; this.h('toast', 'Attacks land at half strength for the first minute', 'o'); }
      if (kind === 'stones') {
        this.soft.stones += Math.max(1, n || 1) / 2;
        const got = Math.floor(this.soft.stones); this.soft.stones -= got;
        if (!got) { this.h('changed'); return; }
        n = got;
      }
    }
    const t = this.incoming.length ? QUEUE_GAP_MS : this.attacks ? (this.elapsed < VS_MID_MS ? VS_WAIT_OPEN_MS : VS_WAIT_MS) : INCOMING_MS;
    this.incoming.push({ kind, n: Math.max(1, n || 1), t, eta0: this.incoming.reduce((a, x) => a + x.t, 0) + t });
    this.h('changed');
  }
  apply(kind, n) {
    if (kind === 'stones') this.pending.stones = Math.min(8, this.pending.stones + (n || 1));
    if (kind === 'stretch') {
      // Battles: in the opening minute every stretch's extra letter is a cracked tile (it can break once letters stack
      // on it); after that, every other one is.
      const crack = this.attacks && (this.elapsed < SOFT_MS || this.stretchN++ % 2 === 1);
      const i = this.queue.findIndex(p => !p.stretched);
      if (i >= 0) this.queue[i] = this.makeStretch(this.queue[i], crack);
      this.h('toast', crack ? `⇲ Your next piece is stretched · its extra letter is cracked: under ${CRACK_HOLD} letters it breaks unless a word scores` : '⇲ Your next piece is stretched', 'bad');
    }
    if (kind === 'speed') {
      // Battles' opening minute: half the extra speed, for 10s.
      if (this.attacks && this.elapsed < SOFT_MS) { this.rushSoft = Math.min(30000, this.rushSoft + SOFT_RUSH_MS); this.h('toast', `⚡ Faster drops for ${SOFT_RUSH_MS / 1000}s (half strength)`, 'bad'); }
      else { this.rush = Math.min(30000, this.rush + RUSH_MS); this.h('toast', `⚡ Fast drops for ${RUSH_MS / 1000}s`, 'bad'); }
    }
    this.h('changed');
  }
  // Every scoring word blocks incoming attacks: 1 point of power per stone, 2 for a stretch or speed-up.
  block(power) {
    let stones = 0, other = 0;
    while (power > 0) {
      const it = this.incoming[0];
      if (it) {
        if (it.kind === 'stones') { const k = Math.min(power, it.n); it.n -= k; power -= k; stones += k; if (!it.n) this.incoming.shift(); }
        else if (power >= 2) { power -= 2; other++; this.incoming.shift(); }
        else break;
      } else if (this.pending.stones) { const k = Math.min(power, this.pending.stones); this.pending.stones -= k; power -= k; stones += k; }
      else break;
    }
    if (!stones && !other) return;
    const parts = [];
    if (stones) parts.push(`${stones} stone${stones > 1 ? 's' : ''}`);
    if (other) parts.push(`${other} attack${other > 1 ? 's' : ''}`);
    this.h('toast', `🛡 Blocked ${parts.join(' + ')}`, 'o');
  }
  // Battles' end game: a layer of bedrock forms under everyone. It takes over the lowest row that isn't bedrock yet
  // (whatever was there is gone) and nothing moves up. No word crumbles it and Clear can't lift it.
  addBedrock() { if (this.phase !== 'over') this.bedQ++; }
  bedRows() { let n = 0; while (n < ROWS && this.grid[ROWS - 1 - n].every(c => c && c.bed)) n++; return n; }
  layBedrock() {
    const y = ROWS - 1 - this.bedRows();
    if (y < 1) { this.end(); return; }
    const was = this.grid[y].map((c, x) => c ? [x, y] : null).filter(Boolean);
    this.grid[y] = Array.from({ length: COLS }, () => ({ stone: true, bed: true, ch: '', id: this.uid++ }));
    this.banked = this.banked.filter(h => h.y !== y);
    this.pulse = null;
    const p = this.cur;
    if (p) while (!this.fits(p.b, p.px, p.py) && p.py > -3) p.py--;
    this.h('bedrock', y, was);
    this.h('changed');
  }
  // Clear power: wipe the lowest row (above any bedrock) for no points; everything above drops one row.
  useClear() {
    if (this.power !== 'clear' || this.phase !== 'play' || this.powerCool() > 0) return false;
    const y0 = ROWS - 1 - this.bedRows();
    if (y0 < 0) return false;
    if (!this.grid[y0].some(Boolean)) { this.h('toast', 'Bottom row is already empty', ''); return false; }
    if (this.grid[y0].some(c => c && c.bed)) { this.h('toast', 'Bedrock can’t be cleared', ''); return false; }
    this.spendPower('clear');
    if (this.variant === 'dig') this.digClearPay(this.grid[y0]);
    this.banked = this.banked.filter(h => h.y !== y0);
    for (let y = y0; y > 0; y--) this.grid[y] = this.grid[y - 1];
    this.grid[0] = Array(COLS).fill(null);
    for (const h of this.banked) { h.y++; h.cells = h.cells.map(([x, y]) => [x, y + 1]); }
    this.pulse = null;
    const p = this.cur;
    if (p) while (!this.fits(p.b, p.px, p.py) && p.py > -3) p.py--;
    this.h('cleared');
    this.h('toast', '⌫ Bottom row cleared', 'o');
    this.h('changed');
    return true;
  }
  // The 3x3 patch of board where the falling piece will land (centred on the surface under it).
  scrambleArea() {
    const p = this.cur;
    if (!p) return null;
    let gy = p.py;
    while (this.fits(p.b, p.px, gy + 1)) gy++;
    const cs = this.cellsOf(p, gy), xs = cs.map(c => c.x), ys = cs.map(c => c.y);
    const cx = Math.round((Math.min(...xs) + Math.max(...xs)) / 2), cy = Math.max(...ys) + 1;
    const x0 = Math.max(0, Math.min(COLS - 3, cx - 1)), y0 = Math.max(0, Math.min(ROWS - 3, cy - 1));
    const keys = [];
    for (let y = y0; y < y0 + 3; y++) for (let x = x0; x < x0 + 3; x++) keys.push([x, y]);
    return keys;
  }
  // Scramble: shuffle the letters in that patch. It tries a few dozen shuffles and keeps the
  // one that spells the most across, so it usually helps. New words score when the piece lands.
  useScramble() {
    if (this.power !== 'scramble' || this.phase !== 'play' || this.powerCool() > 0) return false;
    const area = this.scrambleArea() || [];
    const spots = area.map(([x, y]) => this.grid[y][x]).filter(c => c && !c.stone && !c.lit && !c.eat);
    if (spots.length < 2) { this.h('toast', 'Not enough letters there yet. Move over some tiles first', ''); return false; }
    this.spendPower('scramble');
    const letters = spots.map(c => c.ch), orig = letters.join('');
    const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    let best = null, bestScore = -1;
    for (let t = 0; t < 40; t++) {
      const perm = shuffle(letters);
      if (perm.join('') === orig && new Set(letters).size > 1) continue;
      spots.forEach((c, i) => { c.ch = perm[i]; });
      const sc = wordsAcross(this.grid, this.variant === 'chaos' && this.chaosOn('backwards')).reduce((n, h) => n + h.len * h.len, 0) + Math.random();
      if (sc > bestScore) { bestScore = sc; best = perm; }
    }
    if (!best) best = letters;
    spots.forEach((c, i) => { c.ch = best[i]; c.id = this.uid++; });
    const inArea = new Set(area.map(([x, y]) => x + ',' + y));
    this.banked = this.banked.filter(h => !h.cells.some(([x, y]) => inArea.has(x + ',' + y)));
    this.pulse = null;
    this.scrFx = { keys: inArea, until: performance.now() + 650 };
    this.h('scrambled');
    this.h('toast', `🔀 Scrambled ${spots.length} letters · new words count when you land`, 'o');
    this.h('changed');
    return true;
  }
  tick(dt) {
    if (this.phase === 'play' || this.phase === 'resolve') {
      this.elapsed += dt;
      if (this.variant === 'rot') this.seasonTick(dt);
      else if (this.variant !== 'classic' && this.variant !== 'puzzle') { this.modeTick(dt); if (this.phase === 'over') return; }
      else if (this.variant === 'puzzle' && this.mossSrc && this.mossSrc.length && this.phase === 'play') this.mossTick(dt);
      // Puzzle Box: the clock runs out (between drops, so the last word still counts).
      if (this.timeLimit && this.elapsed >= this.timeLimit && this.phase === 'play') { this.timeUp = true; this.end(); return; }
      if (this.rush > 0) { this.rush = Math.max(0, this.rush - dt); if (!this.rush) this.h('changed'); }
      if (this.rushSoft > 0) { this.rushSoft = Math.max(0, this.rushSoft - dt); if (!this.rushSoft) this.h('changed'); }
      if (this.bedQ && this.phase === 'play') { this.bedQ--; this.layBedrock(); if (this.phase === 'over') return; }
      if (this.incoming.length && !this.holdInc) {
        this.incoming[0].t -= dt;
        while (this.incoming.length && this.incoming[0].t <= 0) { const it = this.incoming.shift(); this.apply(it.kind, it.n); }
      }
    }
    if (this.phase !== 'play' || !this.cur) return;
    this.dropAcc += dt;
    if (this.grounded()) { this.groundT += dt; this.groundTotal += dt; if (this.groundT >= LOCK_MS || this.groundTotal >= LOCK_MAX_MS) this.lock(); }
    else { this.groundT = 0; if (this.dropAcc >= this.interval()) { this.dropAcc = 0; this.move(0, 1); } }
  }
  end() {
    if (this.phase === 'over') return;
    this.phase = 'over'; this.cur = null;
    this.applyBonus();
    this.h('over');
  }
  // 72-character snapshot for opponents' mini boards.
  encode() {
    const g = this.grid.map(r => r.map(c => !c ? '.' : c.stone ? '#' : c.ch));
    for (const h of this.banked) for (const [x, y] of h.cells) if (g[y][x] !== '.' && g[y][x] !== '#') g[y][x] = g[y][x].toUpperCase();
    if (this.variant === 'puzzle') for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (this.grid[y][x] && this.grid[y][x].lit) g[y][x] = g[y][x].toUpperCase();
    if (this.cur) for (const c of this.cellsOf(this.cur)) if (c.y >= 0) g[c.y][c.x] = c.ch;
    return g.map(r => r.join('')).join('');
  }
}

