/* ================= Tutorials ================= */
// Playable, slow-paced walkthroughs. A coach card gives one step at a time; action steps
// finish when you do the thing, info steps pause the game (except in versus) until Next.
const pwSum = B => Object.values(B.run.powers || {}).reduce((a, b) => a + (+b || 0), 0);
const rotted = B => B.grid.some(r => r.some(c => c && (c.rubble || (c.rot || 0) > 0.25)));
// Outlined cells for a step: [x, y, letter]. The letter shows faintly in the outline.
const cells = (y, xs, w = '') => xs.map((x, i) => [x, y, w[i] || '']);
const TUTS = {
  basics: {
    name: 'Learn to play', icon: '🎓', desc: 'A guided game: moving and dropping, words across, cash-ins, the bonus word, powers and hazards.',
    variant: 'classic', pace: 'slow', strict: true, wotd: 'planet',
    script: ['ca', 'ts', 'be', 'ar', 'du', 'ck', 'pl', 'an', 'et', 'St', 'ar', 'bo', 'at'],
    steps: [
      { t: 'Welcome to Wordfall', b: 'Letters fall in pairs. Land them to spell words. Everything here runs at Slow speed and never speeds up, and you can’t lose: if the board fills up, it just clears.' },
      { t: 'Move and drop', b: 'Move <b>CA</b> onto the glowing outline with <kbd>←</kbd> <kbd>→</kbd>, then drop it with <kbd>Space</kbd>. On a phone, swipe to move and tap Drop.', tgt: cells(11, [0, 1], 'ca') },
      { t: 'Spell a word across', b: 'Drop <b>TS</b> on the outline to spell <b>CATS</b>. Real words of 3 to 5 letters across turn <b>gold</b>: they’re banked, ready to cash in.', tgt: cells(11, [2, 3], 'ts') },
      { t: 'Stack another', b: 'Build <b>BEAR</b> on top of it: <b>BE</b> first, then <b>AR</b>.', tgt: cells(10, [0, 1, 2, 3], 'bear') },
      { t: 'Cash in down', b: 'Now <b>DUCK</b> on top. Watch the third column: <b>C</b>, <b>A</b> and <b>T</b> read down spell <b>CAT</b>. A word down cashes in every gold word it crosses, times how many it crosses.', tgt: cells(9, [0, 1, 2, 3], 'duck'), hint: [[2, 9], [2, 10], [2, 11]], done: (B, s0) => B.run.vert > s0.vert },
      { t: 'A ×3 combo!', b: '<b>CAT</b> crossed three gold words, so all three cashed in at <b>×3</b> and cleared. The more gold words you stack before you cash in, the bigger the combo.' },
      { t: 'The bonus word', b: 'Every run has a ⭐ <b>bonus word</b> of six letters, shown beside the board. Spell it across a whole row to <b>double your score</b>. Here it’s <b>PLANET</b>: drop <b>PL</b>, <b>AN</b> and <b>ET</b> along the bottom.', tgt: cells(11, [0, 1, 2, 3, 4, 5], 'planet'), done: B => B.wotdHit },
      { t: 'Glowing letters', b: 'Every fifth piece has a <b>glowing letter</b>. Use it in a word to earn its power: spell <b>STAR</b> with the glowing <b>S</b>.', tgt: cells(11, [0, 1, 2, 3], 'star'), done: B => !!B.power },
      { t: 'Use your power', b: 'You earned <span class="orbkey o-clear">⌫</span> <b>Clear</b>: it wipes your bottom row. Press <kbd>F</kbd>, or tap the power under your score.', tgt: [], oops: 'Use your power first: press F or tap it', done: (B, s0) => pwSum(B) > s0.pw },
      { t: 'Block a hazard', b: 'Two <b>stones</b> are waiting in the red meter beside your board. Score any word before they land to block them: spell <b>BOAT</b>.', tgt: cells(11, [0, 1, 2, 3], 'boat'), hold: true, enter: () => tutStones(), done: B => !B.incoming.length && !B.pending.stones },
      { t: 'Blocked!', b: 'Hazards you don’t block land on your board: <b>stones</b> take up space until a word clears next to them, a <b>stretched piece</b> adds a hard letter, and <b>fast drops</b> hurry you for a while. Bigger words block more.' },
      { t: 'It speeds up', b: 'In a real run the drops get faster as you place blocks, and words score more. Pick a speed on the play card: Slow starts gentle, Fast starts near the top, and all three climb to the same top speed.' },
      { t: 'Your first run', b: 'From here the pieces are random, hazards arrive on their own and the speed ramps up. If the stack reaches the top, the run ends. Good luck!', end: true },
    ],
  },
  // Intermediate players: the same board at Normal speed, fewer stops.
  refresh: {
    name: 'Refresher', icon: '🎓', desc: 'The basics at Normal speed, with fewer prompts.',
    variant: 'classic', pace: 'normal', strict: true, wotd: 'planet',
    script: ['ca', 'ts', 'be', 'ar', 'du', 'ck', 'pl', 'an', 'et', 'St', 'ar', 'bo', 'at'],
    steps: [
      { t: 'Quick refresher', b: 'The basics at Normal speed. Follow the outlines; your first run starts on this board when you’re done.' },
      { t: 'Bank words across', b: 'Spell <b>CATS</b> along the bottom, then <b>BEAR</b> on top. Words across turn gold.', tgt: [...cells(11, [0, 1, 2, 3], 'cats'), ...cells(10, [0, 1, 2, 3], 'bear')] },
      { t: 'Cash in down', b: 'Add <b>DUCK</b>: <b>CAT</b> reads down the third column through all three gold words for a <b>×3</b> combo.', tgt: cells(9, [0, 1, 2, 3], 'duck'), hint: [[2, 9], [2, 10], [2, 11]], done: (B, s0) => B.run.vert > s0.vert },
      { t: 'Bonus word', b: 'The ⭐ bonus word across a full row doubles your score. Spell <b>PLANET</b>.', tgt: cells(11, [0, 1, 2, 3, 4, 5], 'planet'), done: B => B.wotdHit },
      { t: 'Powers', b: 'Spell <b>STAR</b> with the glowing S to earn a Clear, then press <kbd>F</kbd> to use it.', tgt: cells(11, [0, 1, 2, 3], 'star'), oops: 'Use your power first: press F or tap it', done: (B, s0) => pwSum(B) > s0.pw },
      { t: 'Block a hazard', b: 'Stones are waiting in the meter: spell <b>BOAT</b> to block them.', tgt: cells(11, [0, 1, 2, 3], 'boat'), hold: true, enter: () => tutStones(), done: B => !B.incoming.length && !B.pending.stones },
      { t: 'Your first run', b: 'Random pieces from here, hazards arrive on their own and the speed ramps up. Good luck!', end: true },
    ],
  },
  rot: {
    name: 'Rot & Thaw', icon: '❄', desc: 'Seasons, rot, ice, rot tiles and Ignite, with 30-second seasons.',
    variant: 'rot', seasons: [30000, 30000], script: ['we', 'bs'],
    steps: [
      { t: 'Rot & Thaw', b: 'The seasons turn: summer, then a blizzard, then summer again. Here each lasts 30 seconds and drops are slow.' },
      { t: 'Bank a word', b: 'Drop <b>WE</b> and <b>BS</b> along the bottom to bank <b>WEBS</b>.', tgt: cells(11, [0, 1, 2, 3]), done: (B, s0) => B.placed >= s0.placed + 2 },
      { t: 'Summer rots', b: 'In summer, gold words slowly <b>rot</b> into rubble, fastest next to <i class="rotchip"></i> <b>rot tiles</b>. Keep playing and watch it creep in. Cash words in before they rot.', done: B => rotted(B) || B.season === 'winter' },
      { t: 'Here comes winter', b: 'Keep going until the blizzard hits. The music turns and the board frosts over.', done: B => B.season === 'winter' },
      { t: 'Ice and snow', b: 'Blizzards slow the drops and put an <b>ice letter</b> in every piece. Ice letters count in words like any letter. Ice holds one letter: with a second on it, it shatters after your next drop that scores nothing. Letters you leave alone snow over after 10 seconds.' },
      { t: 'Hold out', b: 'Use the ice letters in words and survive until the thaw.', done: B => B.season === 'summer' },
      { t: 'Rot tiles and Ignite', b: 'Every fifth piece carries a <i class="rotchip"></i> <b>rot tile</b>, the only power here. Score a word with it to earn 🔥 Ignite, then press <kbd>F</kbd>: your next block burns away rot it touches, melts ice, and its words score <b>×3</b>.', done: (B, s0) => pwSum(B) > s0.pw },
      { t: 'You’ve got it', b: 'In a real game each season lasts 40 seconds and summer speeds up as it goes. Pick <b>❄ Rot &amp; Thaw</b> under Game mode for Practice, Vs bots or Online.', end: true },
    ],
  },
  bot: {
    name: 'Vs bot', icon: '🤖', desc: 'A slow duel against an easy bot: attacks, blocking and the clock.',
    variant: 'classic', versus: true, script: ['ca', 'ts'],
    steps: [
      { t: 'Your rival', b: 'The board on the right is your rival’s. Whoever has the <b>highest score</b> wins. After 5 minutes it’s overtime: bedrock has formed under everyone and the speed jumps to ×12 until the match is decided. Topping out ends your run in a real match; here your board just clears.' },
      { t: 'Take the lead', b: 'Drop <b>CA</b> and <b>TS</b> along the bottom to bank <b>CATS</b>, or score any word.', tgt: cells(11, [0, 1, 2, 3]), done: (B, s0) => B.score > s0.score || B.banked.length > s0.banked },
      { t: 'Powers attack', b: 'In versus, every glowing power letter you score also fires an attack at your target, taking turns: <span class="orbkey o-stretch">⇲</span> a stretched piece, <span class="orbkey o-stones">▦</span> stones, <span class="orbkey o-speed">⚡</span> fast drops.', done: (B, s0) => (game.tut.sent || 0) > s0.sent },
      { t: 'Incoming!', b: 'Your rival just sent you <b>stones</b>. They wait in the red meter beside your board for 3 seconds: score any word to block them.', enter: () => { const b = game.bots[0]; if (b) deliver({ kind: 'me' }, 'stones', 2, { id: b.id, name: b.name, kind: 'bot' }); }, done: (B, s0, ms) => ms > 4000 && !B.incoming.length },
      { t: 'Big plays fight back', b: 'Long words hit hardest: 5 letters score ×1.5 and send a stone, 6 or more (down) score ×2 and send two. A full row, or a word down through 3 or more gold words, sends stones too. Clears fire attacks too: a word down through 1 or 2 gold words fires 1, through 3 fires 2, through 4 or more fires 3, and a full row fires 2 (two at once fire 6). Each clear in a chain counts again. A row of stone rises under everyone at 4:00, and two more at 7:00.' },
      { t: 'Finish the duel', b: 'Play out the match or leave whenever you like. Nothing in a tutorial counts toward your stats.', end: true },
    ],
  },
};
const coachEl = document.createElement('aside');
coachEl.className = 'panel coach'; coachEl.hidden = true; coachEl.setAttribute('aria-live', 'polite');
$('.right').prepend(coachEl);
function startTutorial(id, opt = {}) {
  const T = TUTS[id]; if (!T) return;
  closeModal();
  playTransition('Tutorial', () => startTutorialNow(id, opt));
}
function startTutorialNow(id, opt = {}) {
  const T = TUTS[id];
  bankLiveGame();
  const seed = (Math.random() * 2 ** 32) >>> 0, v = T.variant;
  if (T.versus) {
    hideEnd(); game = { mode: 'bot', royale: false, variant: v, me: null, bots: [], over: false, outAt: {}, finale: false };
    game.wotd = pickWotd((Math.random() * 2 ** 32) >>> 0);
    game.me = new Board({ seed, orbKinds: ['clear', 'scramble'], attacks: true, hooks: myHooks(), hazards: false, variant: v, wotd: game.wotd, slow: 1.6, script: T.script }); runTicket(game);
    const b = makeBot('bot-0', 'Bolt', 'easy', seed ^ 0x9e3779b9);
    b.board.slow = 1.8;
    game.bots.push(b);
  } else {
    // Guided tutorials (with a pace) run at that speed and never speed up; the others are just slowed down.
    hideEnd(); game = { mode: 'practice', day: todayStr(), variant: v, me: null, bots: [], over: false, outAt: {}, pace: T.pace || 'normal' };
    game.wotd = T.wotd || pickWotd((Math.random() * 2 ** 32) >>> 0);
    game.me = new Board({ seed, orbKinds: ['clear', 'scramble'], hooks: myHooks(), hazards: false, variant: v, wotd: game.wotd, slow: T.pace ? 1 : 1.7, seasonMs: T.seasons, script: T.script, pace: T.pace, ramp: !T.pace }); runTicket(game);
  }
  game.best = +(store.get('wordfall-best') || 0);
  game.tut = { id, i: -1, tgt: null, hint: null, sent: 0, onboard: !!opt.onboard };
  paused = false;
  setLayout();
  if (T.versus) buildOpps();
  updatePanels();
  closeModal(); hideTitle();
  if (T.versus) startCount(game, countFrom());
  tutGo(0);
}
function tutSnap(B) { return { placed: B.placed, score: B.score, banked: B.banked.length, pw: pwSum(B), power: B.power, sent: game.tut.sent || 0, vert: B.run.vert }; }
// Outlined steps keep a checkpoint of the board before each drop. A piece dropped off the outline (or with
// its letters the wrong way round) is put back at the top to try again.
function tutCheck(B) {
  return { placed: B.placed, score: B.score, words: B.words, ids: new Set(B.grid.flat().filter(Boolean).map(c => c.id)),
    grid: B.grid.map(r => r.map(c => c && { ...c })), banked: B.banked.map(h => ({ ...h, cells: h.cells.map(p => p.slice()) })),
    run: JSON.stringify(B.run), log: B.log.length, power: B.power, longest: B.longest, topStack: B.topStack,
    piece: B.cur && { ...B.cur, b: B.cur.b.map(o => ({ ...o })) } };
}
function tutUndo(B, cp) {
  Object.assign(B, { grid: cp.grid.map(r => r.map(c => c && { ...c })), banked: cp.banked.map(h => ({ ...h, cells: h.cells.map(p => p.slice()) })),
    placed: cp.placed, score: cp.score, words: cp.words, run: JSON.parse(cp.run), power: cp.power, longest: cp.longest, topStack: cp.topStack, pulse: null });
  B.log.length = Math.min(B.log.length, cp.log);
  if (B.cur) B.queue.unshift(B.cur);
  if (cp.piece) B.place({ ...cp.piece, b: cp.piece.b.map(o => ({ ...o })) });
  B.h('changed');
}
// Did the last drop put a letter anywhere but on the outline, or the wrong letter on it?
function tutOff(B, tu) {
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const c = B.grid[y][x];
    if (!c || c.stone || tu.cp.ids.has(c.id)) continue;
    const want = tu.tgt.get(x + ',' + y);
    if (want === undefined || (want && c.ch !== want)) return true;
  }
  return false;
}
const tutFilled = (B, tgt) => [...tgt].every(([k, l]) => { const [x, y] = k.split(',').map(Number), c = B.grid[y][x]; return c && !c.stone && (!l || c.ch === l); });
function tutClear(B) { B.grid = emptyGrid(); B.banked = []; B.incoming = []; B.pending.stones = 0; B.h('changed'); }
// The hazard lesson: two stones wait in the meter (held there until you block them).
function tutStones() { const B = game.me; B.incoming = [{ kind: 'stones', n: 2, t: INCOMING_MS }]; sfx('hazard'); B.h('changed'); }
function tutGo(i) {
  const g = game, tu = g && g.tut; if (!tu) return;
  const T = TUTS[tu.id], st = T.steps[i];
  if (!st) { tutEnd(); return; }
  tu.i = i; tu.s0 = tutSnap(g.me); tu.at = performance.now(); tu.ok = false; tu.cp = null;
  tu.tgt = st.tgt ? new Map(st.tgt.map(([x, y, l]) => [x + ',' + y, l || ''])) : null;
  tu.hint = st.hint ? new Set(st.hint.map(([x, y]) => x + ',' + y)) : null;
  g.me.holdInc = !!st.hold;
  // An outlined cell already taken (it shouldn't be): start the step on a clear board.
  if (st.tgt && st.tgt.some(([x, y]) => g.me.grid[y][x])) tutClear(g.me);
  if (st.enter) st.enter();
  const info = !st.done && !st.tgt;
  if (modal.hidden) paused = !T.versus && info && (!st.end || !!T.pace);
  const html = (st, i) => `<button class="co-x" type="button" aria-label="Leave the tutorial">×</button>
    <span class="co-k">${T.icon} Tutorial · ${esc(T.name)}</span><h3>${esc(st.t)}</h3><p>${st.b}</p>
    <div class="co-dots" aria-hidden="true">${T.steps.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="co-btns">${st.end ? (T.pace ? `<button class="btn sm" type="button" data-a="run">Start my run</button>${tu.onboard ? '' : '<button class="btn sm ghostb" type="button" data-a="menu">Back to menu</button>'}` : '<button class="btn sm" type="button" data-a="menu">Back to menu</button><button class="btn sm ghostb" type="button" data-a="hide">Keep playing</button>')
      : !st.done && !st.tgt ? '<button class="btn sm" type="button" data-a="next">Next</button>'
      : `<span class="co-wait">Your move…</span>${!T.strict ? '<button class="btn sm ghostb" type="button" data-a="next">Skip</button>' : T.pace ? '<button class="btn sm ghostb" type="button" data-a="run">Skip tutorial</button>' : ''}`}</div>`;
  coachEl.hidden = false; document.body.classList.add('tutoring');
  // The box keeps the height of its tallest step, so it never jumps between steps.
  coachEl.style.minHeight = '';
  let tall = 0;
  T.steps.forEach((s2, k) => { coachEl.innerHTML = html(s2, k); tall = Math.max(tall, coachEl.offsetHeight); });
  if (tall) { coachEl.style.minHeight = tall + 'px'; document.body.style.setProperty('--coachH', tall + 'px'); }
  coachEl.innerHTML = html(st, i);
  coachEl.hidden = false; document.body.classList.add('tutoring');
  coachEl.classList.remove('ok'); void coachEl.offsetWidth; coachEl.classList.add('in');
  coachEl.querySelector('.co-x').onclick = () => { tutEnd(); showMenu(false); };
  coachEl.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => {
    const a = b.dataset.a;
    if (a === 'menu') { tutEnd(); showMenu(false); }
    else if (a === 'run') tutToRun();
    else if (a === 'hide') { coachEl.hidden = true; document.body.classList.remove('tutoring'); tu.tgt = null; tu.hint = null; paused = false; }
    else { paused = false; tutGo(i + 1); }
  }; });
  if (info) coachEl.querySelector('[data-a]').focus({ preventScroll: true });
}
function tutTick() {
  const tu = game.tut, st = tu && TUTS[tu.id].steps[tu.i], B = game.me;
  if (!st || tu.ok || coachEl.hidden || (!st.done && !st.tgt)) return;
  // Guided tutorials (strict) check every drop against the outline; the others only guide.
  const strict = st.tgt && TUTS[tu.id].strict;
  if (strict) {
    B.canHold = false;
    // Wait until the last drop has finished (words banked, cashed in and cleared).
    if (B.phase !== 'play' || !B.cur) return;
    if (!tu.cp) tu.cp = tutCheck(B);
  }
  if (st.done ? st.done(B, tu.s0, performance.now() - tu.at) : tutFilled(B, tu.tgt)) {
    tu.ok = true; tu.tgt = null; tu.hint = null;
    coachEl.classList.add('ok');
    sfx('power');
    const g = game, i = tu.i;
    if (!TUTS[tu.id].versus) paused = true;   // hold the next piece until the next step is up
    setTimeout(() => { if (game === g && g.tut && g.tut.i === i) tutGo(i + 1); }, 800);
    return;
  }
  if (strict && B.placed > tu.cp.placed) {
    if (tutOff(B, tu)) {
      const msg = st.oops && tutFilled(B, tu.tgt) ? st.oops : 'Not quite: drop it on the outline, letters matching';
      tutUndo(B, tu.cp);
      toast(msg, 'bad');
    }
    tu.cp = tutCheck(B);
  }
}
function tutEnd() { coachEl.hidden = true; document.body.classList.remove('tutoring'); if (game && game.tut) { game.tut.tgt = null; game.tut.hint = null; game.tut.i = 99; } if (game && game.me) game.me.holdInc = false; paused = false; }
// The end of the first tutorial: the same board carries on as your first real run. Score and clock start
// from zero, hazards arrive on their own, the speed starts ramping up and there's a new bonus word.
function tutToRun() {
  const g = game, B = g && g.me; if (!B || !g.tut) return;
  const S = prog();
  if (!S.tut) { S.tut = true; if (S.level === 'new') S.unl.normal = 1; saveProg(); }
  tutEnd();
  g.tut = null; g.onboard = true; g.pace = B.pace; g.recorded = null;
  Object.assign(B, { script: null, holdInc: false, canHold: true, slow: 1,
    hazards: true, dropped: 0, hazardIdx: 0, hzLevel: 0, hazardAt: HAZARD_TIERS[0].every,
    ramp: true, placed: 0, rampAt: 0, pieceCount: 0,
    score: 0, words: 0, elapsed: 0, lastPowerAt: -1e9, longest: '', topStack: 0, dropFrac: 0, log: [], run: newRun(), wotdHit: false, wotdX: 1, incoming: [] });
  B.pending.stones = 0;
  g.wotd = B.wotd = pickWotd((Math.random() * 2 ** 32) >>> 0);
  paused = false;
  updatePanels();
  announce('YOUR FIRST RUN', 'Random pieces from here · good luck!', 'wotd');
}
// Topping out in a tutorial: clear the board and carry on.
function tutRescue() {
  const B = game && game.me; if (!B || !game.tut) return;
  B.grid = emptyGrid(); B.banked = []; B.incoming = []; B.cur = null; B.phase = 'play'; B.lowY = -99;
  B.spawn();
  toast('Board cleared · keep going', 'o');
  updatePanels();
}
// The Tutorial button teaches whatever the play box is set to: Rot & Thaw, a bot duel, or the basics.
function tutFor() {
  const v = playTab === 'daily' ? dailyVariant(todayStr()) : variant;
  return v === 'rot' ? 'rot' : playTab === 'bot' ? 'bot' : 'basics';
}

