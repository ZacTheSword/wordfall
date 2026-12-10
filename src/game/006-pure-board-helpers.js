/* ================= Pure board helpers (shared by players, bot and hints) ================= */
// Puzzle Box's 8-wide box has room for 7 and 8 letter words, which the main word list (3 to 6 letters)
// doesn't have. These common ones count there only, so the other modes play exactly as before.
const LONG_WORDS = new Set(('ability academy account achieve acquire address advance airline airport already amazing ancient another anxiety '
  + 'anybody arrange arrival article average awesome balance banking barrier battery bedroom benefit between bicycle billion biology blanket '
  + 'brother builder burning cabinet calling capable capital captain capture careful carrier catalog ceiling central century certain chamber '
  + 'channel chapter charity chicken circuit citizen classic climate closing clothes cluster coastal collect college combine comfort command '
  + 'comment company compare compete complex concept concern conduct confirm connect consent consist contact contain content contest context '
  + 'control convert correct council counter country courage crucial crystal culture curious current cutting dancing decline default deficit '
  + 'deliver deposit despite destroy develop diamond digital disease display distant diverse drawing driving dynamic eastern economy edition '
  + 'element emotion enhance evening exactly examine example excited exhibit expense explain explore express extreme factory failure fashion '
  + 'feature federal feeling fiction fifteen finance finding fishing fitness foreign forever formula fortune forward freedom further gallery '
  + 'garbage general genuine giraffe glacier gravity grocery growing habitat handful harmony harvest healthy hearing helpful herself highway '
  + 'himself history holiday horizon housing however hundred hunting husband imagine improve include initial insight inspire install instant '
  + 'instead intense journal journey justice kitchen landing laundry leading learned leather lecture library license limited logical machine '
  + 'manager married massive maximum meaning measure medical meeting mention message million mineral minimum miracle missing mission mistake '
  + 'mixture monitor monster morning mustard mystery natural neither network neutral nothing nowhere obvious officer opening operate opinion '
  + 'organic outcome outdoor overall package painful painter panther partner passage passion patient pattern payment penguin percent perfect '
  + 'perform perhaps picture pioneer plastic pleased popular portion poverty precise predict premium prepare present prevent primary printer '
  + 'privacy private problem proceed process produce product profile program project promise protect protein provide publish purpose pyramid '
  + 'quality quarter railway rainbow reading reality receipt recover reflect regular related release remains removal replace request require '
  + 'reserve resolve respect respond restore revenue reverse rolling routine running satisfy science section segment serious service session '
  + 'setting seventy several shelter silence similar sitting society soldier someone special squeeze stadium station stomach storage strange '
  + 'stretch student subject succeed success suggest summary support supreme surface surgery survive suspect teacher tension theater therapy '
  + 'thought through tonight totally tourism tourist trading traffic tragedy trailer trainer transit trouble typical unknown unusual utility '
  + 'variety vehicle venture version veteran victory village vintage virtual visible visitor walking warning warrior wealthy weather website '
  + 'wedding weekend welcome welfare western whisper whoever willing without witness working workout worried writing written '
  + 'absolute abstract academic accepted accident accurate activity actually addition adequate adjacent advanced advocate aircraft alliance '
  + 'although ambition analysis announce anything anywhere apparent appetite approach approval argument artistic assembly athletic attached '
  + 'attitude audience aviation backyard baseball bathroom becoming birthday blessing boundary breaking briefing brightly broccoli building '
  + 'bulletin business calendar campaign capacity cardinal carnival category cautious ceremony champion chemical children circular civilian '
  + 'clinical clothing collapse colorful commerce complete composer compound computer conclude concrete conflict congress consider constant '
  + 'consumer continue contract contrast convince corridor coverage creative criminal critical crossing cultural currency customer database '
  + 'daughter deadline decision decrease definite delicate delivery describe designer detailed dialogue diameter directly director disaster '
  + 'discount discover disorder distance distinct district division document domestic dominant donation downtown dramatic dressing driveway '
  + 'duration earnings economic educated election electric elephant elevator eligible emerging emphasis employee employer engaging engineer '
  + 'enormous entirely entrance envelope equality equation estimate evaluate everyday everyone evidence exchange exciting exercise existing '
  + 'expected explicit exposure extended external facility familiar favorite feedback festival fighting finished flexible floating football '
  + 'forecast formerly fourteen fraction frequent friendly frontier function generate generous gigantic graduate graphics grateful guidance '
  + 'handling hardware headline heritage highland historic homework hospital humanity identify identity illusion imagined increase indicate '
  + 'industry infinite informal informed innocent inspired instance interest interior internal internet interval invasion investor involved '
  + 'isolated keyboard kindness landlord language laughter lavender learning lifetime likewise literacy literary location magazine magnetic '
  + 'maintain majority marathon marriage material medicine memorial merchant midnight military minister minority mobility moderate molecule '
  + 'momentum mortgage mountain movement multiple musician national navigate negative neighbor nineteen notebook numerous obstacle occasion '
  + 'offering official opponent opposite optimism ordinary organism original outdoors overcome overlook painting parallel parental particle '
  + 'passport patience peaceful peculiar personal persuade petition physical pipeline planning platform pleasant pleasure plumbing politics '
  + 'portrait position positive possible powerful practice precious presence preserve pressure previous princess priority prisoner producer '
  + 'profound progress property proposal prospect protocol provider province purchase quantity question rational reaction received recovery '
  + 'regional register relation relative relevant reliable religion remember reminder republic research resident resource response restless '
  + 'retailer retrieve romantic sandwich schedule seasonal security sentence separate sequence shipping shortage shoulder simplify skeleton '
  + 'slightly smoothly snapshot software solution somebody somewhat southern speaking specific spectrum standard standing starting stimulus '
  + 'straight strategy strength striking stronger struggle studying suddenly suitable superior supplier supposed surprise survival survivor '
  + 'suspense symbolic sympathy teaching teammate teenager template terminal terrible thankful thinking thirteen thousand together tomorrow '
  + 'touching tracking training transfer traveler treasure triangle tropical ultimate umbrella universe unlikely upcoming vacation valuable '
  + 'variable vertical violence volcanic warranty weakness whatever whenever wherever wildlife wireless withdraw woodland workshop yourself')
  .split(' ').filter(w => /^[a-z]{7,8}$/.test(w)));
let longOn = false;
// The longest word any list holds: word scans never look for longer ones.
const WORD_MAX = Math.max(6, ...[...LONG_WORDS].map(w => w.length));
const isWord = w => DICT.has(w) || (longOn && w.length > 6 && LONG_WORDS.has(w));
// Called by every new board: Puzzle Box plays in a square box (8, 12 or 20 across), every other mode in the 6×12 well.
function setDims(v, size) {
  const n = PUZZLE_SIZES[pzSizeOf(size)].n, [c, r] = v === 'puzzle' ? [n, n] : [6, 12];
  longOn = v === 'puzzle';
  if (c === COLS && r === ROWS) return;
  COLS = c; ROWS = r;
  if (typeof rebuildWell === 'function') rebuildWell();
}
const emptyGrid = () => Array.from({ length: ROWS }, () => Array(COLS).fill(null));
const solid = c => c && !c.stone && !c.eat;   // ice letters spell words like any letter (as cracked tiles do); a tile Amnesia's Jelly has eaten spells nothing
function normalize(b) {
  const mx = Math.min(...b.map(o => o.x)), my = Math.min(...b.map(o => o.y));
  return b.map(o => ({ ...o, x: o.x - mx, y: o.y - my }));
}
const rot = b => normalize(b.map(o => ({ ...o, x: -o.y, y: o.x })));
const readOrder = b => [...b].sort((p, q) => p.y - q.y || p.x - q.x);
function fitsOn(grid, b, px, py) {
  for (const o of b) {
    const x = px + o.x, y = py + o.y;
    if (x < 0 || x >= COLS || y >= ROWS) return false;
    if (y >= 0 && grid[y][x]) return false;
  }
  return true;
}
// Across: in each run of touching letters, take the longest word, then search either side.
// rev (Chaos Carnage's Backwards): a run that spells a word right to left counts too.
const revW = w => [...w].reverse().join('');
function wordsAcross(grid, rev = false) {
  const out = [];
  for (let y = 0; y < ROWS; y++) {
    let x = 0;
    while (x < COLS) {
      if (!solid(grid[y][x])) { x++; continue; }
      const s = x;
      while (x < COLS && solid(grid[y][x])) x++;
      scanRun(grid, y, s, x - 1, out, rev);
    }
  }
  return out;
}
function scanRun(grid, y, a, b, out, rev) {
  if (b - a + 1 < 3) return;
  const row = grid[y];
  for (let len = Math.min(b - a + 1, WORD_MAX); len >= 3; len--) {
    for (let s = a; s + len - 1 <= b; s++) {
      let w = '';
      for (let i = 0; i < len; i++) w += row[s + i].ch;
      const fw = isWord(w), bw = !fw && rev && isWord(revW(w));
      if (fw || bw) {
        const cells = [];
        for (let i = 0; i < len; i++) cells.push([s + i, y]);
        out.push({ y, x: s, len, word: fw ? w : revW(w), ...(bw ? { rev: true } : {}), cells, key: cells.map(([cx, cy]) => grid[cy][cx].id).join('-') });
        scanRun(grid, y, a, s - 1, out, rev);
        scanRun(grid, y, s + len, b, out, rev);
        return;
      }
    }
  }
}
// Every word down (Puzzle Box): in each column, take the longest word in a run, then search above and below it.
function wordsDownAll(grid) {
  const out = [];
  for (let x = 0; x < COLS; x++) {
    let y = 0;
    while (y < ROWS) {
      if (!solid(grid[y][x])) { y++; continue; }
      const s = y;
      while (y < ROWS && solid(grid[y][x])) y++;
      scanCol(grid, x, s, y - 1, out);
    }
  }
  return out;
}
function scanCol(grid, x, a, b, out) {
  if (b - a + 1 < 3) return;
  for (let len = Math.min(b - a + 1, WORD_MAX); len >= 3; len--) {
    for (let s = a; s + len - 1 <= b; s++) {
      let w = '';
      for (let i = 0; i < len; i++) w += grid[s + i][x].ch;
      if (isWord(w)) {
        const cells = [];
        for (let i = 0; i < len; i++) cells.push([x, s + i]);
        out.push({ x, y: s, len, word: w, cells, key: cells.map(([cx, cy]) => grid[cy][cx].id).join('-') });
        scanCol(grid, x, a, s - 1, out);
        scanCol(grid, x, s + len, b, out);
        return;
      }
    }
  }
}
/* Puzzle Box: what one drop scores. Every new word across or down lights up. Each scoring word is worth its
   length value (puzzleVal), +50% for each lit word it crosses (words lit by this same drop count), then
   +50% for every other word scored by the same drop (the combo). In a battle, a word someone else scored
   first (bans, less the board's own: own; never the bonus word) lights up red and scores 10% less (TAKEN_X). */
const TAKEN_X = 0.9;
function puzzleDrop(g, litKeys, bans, bonus, gems, own) {
  const found = [...wordsAcross(g).map(h => ({ ...h, dir: 'h' })), ...wordsDownAll(g).map(h => ({ ...h, dir: 'v' }))];
  const fresh = found.filter(h => !litKeys.has(h.dir + h.key));
  const litH = new Set(), litV = new Set();
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { const c = g[y][x]; if (c && c.litH) litH.add(x + ',' + y); if (c && c.litV) litV.add(x + ',' + y); }
  for (const h of fresh) for (const [x, y] of h.cells) (h.dir === 'h' ? litH : litV).add(x + ',' + y);
  for (const h of fresh) h.ban = !!bans && h.word !== bonus && bans.has(h.word) && !(own && own.has(h.word));
  const n = fresh.length;
  const combo = 1 + COMBO_X * Math.max(0, n - 1);
  for (const h of fresh) {
    h.cross = h.cells.filter(([x, y]) => (h.dir === 'h' ? litV : litH).has(x + ',' + y)).length;
    // Stones it's built against: any stone touching one of its letters, counted once per stone shape.
    const grp = new Set(); h.rockCells = [];
    for (const [x, y] of h.cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = g[y + dy] && g[y + dy][x + dx];
      if (c && c.rock) { grp.add(c.grp); h.rockCells.push([x + dx, y + dy]); }
    }
    h.rock = grp.size;
    // Gem squares under its letters multiply it (×2, gold ×3; two gems multiply together).
    h.gem = gems && gems.size ? h.cells.reduce((m, [x, y]) => m * (gems.get(x + ',' + y) || 1), 1) : 1;
    h.base = Math.round(puzzleVal(h.len) * (1 + CROSS_X * h.cross + ROCK_X * h.rock) * combo * h.gem * (h.ban ? TAKEN_X : 1));
  }
  return { fresh, combo, n };
}
// Down: any 3+ letter word, top to bottom, that passes through at least one banked word.
// rev: bottom to top counts too.
function wordDown(grid, banked, rev = false) {
  const owner = new Map();
  banked.forEach((h, i) => h.cells.forEach(([x, y]) => owner.set(x + ',' + y, i)));
  let best = null;
  for (let x = 0; x < COLS; x++) {
    let y = 0;
    while (y < ROWS) {
      if (!solid(grid[y][x])) { y++; continue; }
      const s = y;
      while (y < ROWS && solid(grid[y][x])) y++;
      const e = y - 1;
      for (let a = s; a <= e; a++) {
        let w = '';
        for (let b = a; b <= e; b++) {
          w += grid[b][x].ch;
          if (w.length < 3) continue;
          const fw = DICT.has(w), bw = !fw && rev && DICT.has(revW(w));
          if (!fw && !bw) continue;
          const crossed = new Set();
          for (let k = a; k <= b; k++) { const o = owner.get(x + ',' + k); if (o !== undefined) crossed.add(o); }
          if (!crossed.size) continue;
          const cand = { x, y0: a, len: w.length, word: fw ? w : revW(w), ...(bw ? { rev: true } : {}), crossed: [...crossed].map(i => banked[i]) };
          if (!best || cand.crossed.length > best.crossed.length || (cand.crossed.length === best.crossed.length && cand.len > best.len)) best = cand;
        }
      }
    }
  }
  return best;
}
// Score what one placement would earn right away (used by the bot).
let simId = -1;
function evaluate(grid, banked, cells, rev = false) {
  const g = grid.map(r => r.slice());
  for (const c of cells) { if (c.y < 0) return null; g[c.y][c.x] = { ch: c.ch, id: simId--, ice: !!c.ice }; }
  const old = new Map(banked.map(b => [b.key, b]));
  let pts = 0, word = '';
  const nb = [];
  for (const h of wordsAcross(g, rev)) {
    if (old.has(h.key)) { h.val = old.get(h.key).val; nb.push(h); continue; }
    if (h.len === COLS) { pts += FULL_POINTS; if (h.len > word.length) word = h.word; continue; }
    h.val = H_POINTS[h.len] || H_POINTS[5]; pts += h.val; nb.push(h);
    if (h.len > word.length) word = h.word;
  }
  const v = wordDown(g, nb, rev);
  if (v) { pts += (v.len * V_PER_LETTER + v.crossed.reduce((s, h) => s + h.val, 0)) * v.crossed.length; word = v.word + ' ↓'; }
  return { pts, word, g };
}
// Rot & Thaw know-how for bots: don't overload ice, set up ice words for the thaw, rescue
// rotting words, keep clear of power letters in summer, and steer an ignited piece onto ice and rot.
function botRotValue(B, pl) {
  const cells = pl.b.map(o => ({ x: pl.px + o.x, y: pl.py + o.y, ch: o.ch, ice: !!o.ice, orb: o.orb || null }));
  if (cells.some(c => c.y < 0)) return 0;
  const fire = !!(B.cur && B.cur.fire), g = B.grid.map(r => r.slice());
  for (const c of cells) g[c.y][c.x] = { ch: c.ch, ice: c.ice, orb: c.orb, id: -9 };
  const warm = new Set(), tall = stackHeight(B.grid) >= 6;
  if (fire) for (const c of cells) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) warm.add((c.x + dx) + ',' + (c.y + dy));
  let v = 0;
  for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) {
    const c = g[y][x];
    if (!c || !c.ice) continue;
    if (warm.has(x + ',' + y)) { v += 15; continue; }          // ignited piece melts it: x1.5 words
    let above = 0;
    for (let k = y - 1; k >= 0 && g[k][x]; k--) above++;
    // A second letter on top shatters ice after a landing that scores nothing (fine when the stack is tall).
    if (above >= 2) v -= pl.pts ? 8 : tall ? 15 : 140; else if (above === 1) v -= 8;
  }
  // New words using an ignited letter score x3.
  const had = new Set(B.banked.map(h => h.key)), placed = new Set(cells.map(c => c.x + ',' + c.y));
  const lit = (x, y) => (fire && placed.has(x + ',' + y)) || (B.grid[y][x] && B.grid[y][x].ember && !B.grid[y][x].stone);
  for (const h of wordsAcross(g)) if (!had.has(h.key) && h.cells.some(([x, y]) => lit(x, y))) v += (FIRE_MULT - 1) * (H_POINTS[h.len] || H_POINTS[5]);
  // An ignited piece burns the rot it touches, and all the rot and rubble joined to it.
  if (fire) {
    const rotten = c => c && !c.ember && !c.burning && (c.rubble || (!c.stone && (c.rot || 0) >= BURN_MIN));
    const seen = new Set(), st = [];
    const visit = (x, y) => { const k = x + ',' + y; if (!seen.has(k) && !placed.has(k) && rotten(B.grid[y] && B.grid[y][x])) { seen.add(k); st.push([x, y]); } };
    for (const c of cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) visit(c.x + dx, c.y + dy);
    while (st.length) { const [x, y] = st.pop(); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) visit(x + dx, y + dy); }
    for (const k of seen) { const [x, y] = k.split(',').map(Number); v += B.grid[y][x].rubble ? 30 : 22; }
  }
  // In summer, letters dropped beside a power letter rot fast.
  if (B.season !== 'winter') { const glow = B.orbCells(); for (const c of cells) if (glow.has(c.x + ',' + c.y)) v -= 6; }
  for (const c of cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const n = B.grid[c.y + dy] && B.grid[c.y + dy][c.x + dx];
    if (!n || n.stone) continue;
    if (!fire && B.season !== 'winter' && n.rot > 0.2) v += 18 * n.rot;
  }
  return v;
}
function shapeCost(g) {
  let holes = 0, agg = 0, maxH = 0, bump = 0, prev = -1;
  for (let x = 0; x < COLS; x++) {
    let h = 0, seen = false;
    for (let y = 0; y < ROWS; y++) {
      if (g[y][x]) { if (!seen) h = ROWS - y; seen = true; if (g[y][x].stone) holes += 0.5; }
      else if (seen) holes++;
    }
    agg += h; maxH = Math.max(maxH, h);
    if (prev >= 0) bump += Math.abs(h - prev);
    prev = h;
  }
  return holes * 28 + agg * 2 + bump * 4 + (maxH > 8 ? (maxH - 8) * 45 : 0);
}
// Every place a piece could land, scored by score() (evaluate by default; Puzzle Box has its own).
function placements(grid, banked, b0, withSwap, rev = false, score = evaluate) {
  const variants = [b0];
  if (withSwap) { const sw = b0.map(o => ({ ...o })); const ord = readOrder(sw); const chs = ord.map(o => o.ch); chs.unshift(chs.pop()); ord.forEach((o, i) => { o.ch = chs[i]; }); variants.push(sw); }
  const out = [], seen = new Set();
  for (const v of variants) {
    let b = v;
    for (let r = 0; r < 4; r++, b = rot(b)) {
      const sig = readOrder(b).map(o => `${o.x}${o.y}${o.ch}`).join('');
      if (seen.has(sig)) continue;
      seen.add(sig);
      for (let px = -1; px < COLS; px++) {
        let py = -4;
        if (!fitsOn(grid, b, px, py)) continue;
        while (fitsOn(grid, b, px, py + 1)) py++;
        const cells = b.map(o => ({ x: px + o.x, y: py + o.y, ch: o.ch, ice: o.ice, orb: o.orb, tm: o.tm }));
        const ev = score(grid, banked, cells, rev);
        if (!ev) continue;
        out.push({ b, px, py, pts: ev.pts, word: ev.word, bonus: ev.bonus || 0, value: ev.pts + (ev.bonus || 0) - shapeCost(ev.g), ev });
      }
    }
  }
  return out;
}

