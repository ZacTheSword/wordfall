/* ----- Battles: targeting, knockouts and emotes ----- */
// Who your attacks go to. Leader: the top score still playing. Attackers: whoever hit you last. KOs: whoever is
// closest to topping out. Random: someone new every few seconds. Clicking a board locks on to that player instead.
// Bots each have a favourite of these (their style), and a bot you taunt comes after you for a while.
const TGT_MODES = ['leader', 'attackers', 'kos', 'random'];
const TGT = {
  leader: { name: 'Leader', what: 'the top score still playing' },
  attackers: { name: 'Attackers', what: 'whoever hit you last' },
  kos: { name: 'KOs', what: 'whoever is closest to topping out' },
  random: { name: 'Random', what: 'someone new every few seconds' },
};
let tgtMode = TGT_MODES.includes(store.get('wordfall-tgt')) ? store.get('wordfall-tgt') : 'leader';
const GRUDGE_MS = 20000;   // how long a hit (or a taunt) is remembered
const KO_MS = 15000;       // the last hit within this long before someone tops out wins the knockout
const RND_MS = 7000;       // Random keeps the same target this long
const KO_BOOST_MAX = 2;    // each knockout adds a stone to your stone attacks, up to +2
let vsTickAt = 0;          // when vsTick last ran (0: run it on the next frame)
// A player's aim: a locked target (yours), the current random pick, who hit them lately, and a taunt to answer.
const newAim = () => ({ lock: null, rnd: null, rndAt: 0, grudge: {}, taunt: null });
// The match's own bookkeeping: your aim, the last hit on each player (for knockouts), knockouts so far, emote timing.
function vsState() {
  if (!game.vs) game.vs = { me: newAim(), last: {}, ko: {}, koSeen: {}, tgt: null, myEmoAt: -1e9, botEmoAt: -1e9, heard: {} };
  return game.vs;
}
// The target for an attack from fromId, by mode, using that player's aim memory. all: battlers(), when already made.
// avoid: players to pass over (bots spreading their attacks), unless nobody else is left.
function pickTarget(fromId, mode, mem, all, avoid) {
  let opp = (all || battlers()).filter(p => p.alive && p.id !== fromId);
  if (!opp.length) return null;
  const now = performance.now(), find = id => id ? opp.find(p => p.id === id) : null;
  const lead = () => opp.reduce((a, p) => p.score > a.score ? p : a);
  if (mem.lock) { const l = find(mem.lock); if (l) return l; mem.lock = null; }
  if (mem.taunt && now < mem.taunt.until) { const t = find(mem.taunt.id); if (t) return t; }
  if (avoid) { const o2 = opp.filter(p => !avoid.has(p.id)); if (o2.length) opp = o2; }
  if (mode === 'attackers') {
    let best = null, at = 0;
    for (const p of opp) { const g = mem.grudge[p.id]; if (g && now - g.at < GRUDGE_MS && g.at > at) { best = p; at = g.at; } }
    return best || lead();
  }
  if (mode === 'kos') {
    let best = null, bh = -1;
    for (const p of opp) { const h = heightOf(p.str || ''); if (h > bh || (h === bh && p.score < best.score)) { best = p; bh = h; } }
    return best;
  }
  if (mode === 'random') {
    let t = find(mem.rnd);
    if (!t || now > mem.rndAt) { t = opp[Math.floor(Math.random() * opp.length)]; mem.rnd = t.id; mem.rndAt = now + RND_MS; }
    return t;
  }
  return lead();
}
const myTarget = all => pickTarget('me', tgtMode, vsState().me, all);
const koBoost = id => Math.min(KO_BOOST_MAX, (game.vs && game.vs.ko[id]) || 0);
// Remember who hit whom: knockout credit, and grudges for the Attackers target.
function noteHit(victim, by) {
  if (!victim || !by || victim === by) return;
  const vs = vsState(), now = performance.now();
  vs.last[victim] = { by, at: now };
  const mem = victim === 'me' ? vs.me : (game.bots.find(b => b.id === victim) || {}).mem;
  if (mem) { const g = mem.grudge[by] || (mem.grudge[by] = { n: 0, at: 0 }); g.n++; g.at = now; }
}
function deliver(t, k, n, src) {
  const tid = t.kind === 'me' ? 'me' : t.id;
  noteHit(tid, src.id);
  if (t.kind === 'me') { game.me.receive(k, n); tlHit(); toast(hitMessage(src.name, k, n), 'bad'); atkFx(src.id, 'me', k); return; }
  if (t.kind === 'bot') {
    t.bot.board.receive(k, n);
    t.bot.board.lastEvent = `${ORB[k].icon} hit by ${src.kind === 'me' ? 'you' : src.name}`;
    if (src.kind === 'me') { toast(`${ORB[k].icon} Sent ${attackLabel(k, n)} to ${t.name}`, 'o'); botHit(t.bot); }
    else atkFx(src.id, t.id, k);
    return;
  }
  netAttack(t, k, n, src.kind === 'bot' ? src.id : null);
  if (src.kind === 'bot') atkFx(src.id, t.id, k);
}
function sendAttack(k, n, big, x, y) {
  if (!versusMode() || game.over || game.counting) return;
  if (game.tut) game.tut.sent = (game.tut.sent || 0) + 1;
  const t = myTarget();
  if (!t) return;
  if (big) toast('💥 Big play!', 'f');
  if (k === 'stones') n += koBoost('me');
  deliver(t, k, n, ME);
  atkSend(t.id, k, x, y);
}
// A knockout goes to whoever hit the player last, if that was within KO_MS.
function creditKO(victim) {
  const vs = vsState(), h = vs.last[victim];
  if (vs.koSeen[victim]) return null;
  vs.koSeen[victim] = 1;
  if (!h || performance.now() - h.at > KO_MS || h.by === victim) return null;
  addKO(h.by, victim);
  return h.by;
}
const nameOf = (id, all) => id === 'me' ? 'you' : ((all || battlers()).find(p => p.id === id) || {}).name || 'someone';
function addKO(by, victim) {
  const vs = vsState();
  vs.ko[by] = (vs.ko[by] || 0) + 1;
  const all = battlers();
  if (by === 'me') {
    const k = koBoost('me');
    toast(`KO! You knocked out ${nameOf(victim, all)}${k ? ` · your stones +${k}` : ''}`, 'f');
    sfx('ko');
  } else if (victim === 'me') toast(`${nameOf(by, all)} knocked you out`, 'bad');
  const txt = `KO by ${nameOf(by, all)}`, bot = game.bots.find(x => x.id === victim), v = oppViews.get(victim);
  if (bot) bot.board.lastEvent = txt; else if (v) setText(v.ev, txt);
}
// You topped out: the knockout goes to whoever hit you last (online, everyone hears who).
function meKO() {
  const by = creditKO('me');
  if (game.mode === 'online' && net.r && net.match) net.r.emit('attack', { kind: 'ko', by: by || '', m: net.match.mid }).catch(() => {});
  const b = by && game.bots.find(x => x.id === by);
  if (b) botSay(b, Math.random() < 0.7 ? 'gg' : 'wow', 700, 0.7, 'me');
  return by;
}
// A bot topped out: the same, and it might say GG (to you, if you knocked it out).
function botKO(b) {
  const by = creditKO(b.id);
  if (game.mode === 'online' && isHost() && net.r && net.match) net.r.emit('attack', { kind: 'ko', by: by === 'me' ? net.myPeer : by || '', v: b.id, m: net.match.mid }).catch(() => {});
  botSay(b, Math.random() < 0.65 ? 'gg' : 'oops', 500, 0.6, by === 'me' ? 'me' : null);
}
function setTgt(m, quiet) {
  if (!TGT[m]) return;
  tgtMode = m; store.set('wordfall-tgt', m);
  if (game && game.vs) { const a = game.vs.me; a.lock = null; a.rnd = null; a.rndAt = 0; }
  vsTickAt = 0; syncTgtUi();
  if (!quiet && versusMode()) { toast(`Target: ${TGT[m].name} · ${TGT[m].what}`, 'o'); sfx('blip'); }
}
const cycleTgt = () => setTgt(TGT_MODES[(TGT_MODES.indexOf(tgtMode) + 1) % TGT_MODES.length]);
// Clicking a board: while you play it locks your attacks on that player (click again to let go); once you're out it watches them.
function oppClick(id) {
  if (!game || game.over || !versusMode()) return;
  if (game.me.phase === 'over') { game.spec = id; return; }
  if (game.variant === 'puzzle') return;
  const a = vsState().me, all = battlers(), p = all.find(x => x.id === id);
  if (!p || !p.alive) return;
  if (a.lock === id) { a.lock = null; toast(`Target: ${TGT[tgtMode].name} again`, 'o'); }
  else { a.lock = id; toast(`Locked on ${p.name} · click again to let go`, 'o'); }
  vsTickAt = 0; sfx('blip');
}
// A few times a second: every bot's current target (for the markers), and yours (online, the room hears it).
function vsTick(now) {
  if (now - vsTickAt < 350) return;
  vsTickAt = now;
  const vs = vsState(), all = battlers();
  // Bots spread their attacks: no more than a quarter of them (at least one) aim at the same player, so the leader
  // (often you) isn't the only one under fire. A bot you taunted still comes after you.
  const live = game.bots.filter(b => b.board.phase !== 'over'), cap = Math.max(1, Math.ceil(live.length / 4)), aim = {};
  for (const b of game.bots) {
    if (b.board.phase === 'over') { b.tgt = null; continue; }
    const mem = b.mem || (b.mem = newAim());
    let t = pickTarget(b.id, b.style || 'leader', mem, all);
    const taunted = t && mem.taunt && performance.now() < mem.taunt.until && mem.taunt.id === t.id;
    if (t && !taunted && (aim[t.id] || 0) >= cap) t = pickTarget(b.id, b.style || 'leader', mem, all, new Set(Object.keys(aim).filter(id => aim[id] >= cap))) || t;
    if (t) aim[t.id] = (aim[t.id] || 0) + 1;
    b.tgt = t ? t.id : null;
  }
  const t = game.me.phase !== 'over' && game.variant !== 'puzzle' ? myTarget(all) : null, id = t ? t.id : null;
  if (vs.tgt !== id) { vs.tgt = id; if (game.mode === 'online' && net.r) net.r.presence({ tg: id || '' }).catch(() => {}); }
}

/* Emotes: six quick messages, each with a drawn icon. They pop up over the sender's board for a moment.
   Bots send them too, and answer yours: a taunt makes that bot come after you. */
const EMO_SVG = {
  gg: '<path d="M3.6 1.2v13.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M4.2 1.8h8.6l-2.3 3.2 2.3 3.2H4.2z"/>',
  nice: '<path d="M8 1.1l2.05 4.3 4.65.55-3.45 3.15 .95 4.6L8 11.4l-4.2 2.3.95-4.6L1.3 5.95l4.65-.55z"/>',
  wow: '<path d="M7.2.6c.65 4.1 2.2 5.65 6.3 6.3-4.1.65-5.65 2.2-6.3 6.3-.65-4.1-2.2-5.65-6.3-6.3C5 6.25 6.55 4.7 7.2.6z"/><circle cx="13.3" cy="13.2" r="1.7"/>',
  oops: '<path d="M8 .9C6.1 4.8 3.5 7.4 3.5 10.4a4.5 4.5 0 0 0 9 0C12.5 7.4 9.9 4.8 8 .9z"/>',
  bring: '<path d="M9.8.5L2.6 9.3h4.6l-1.2 6.2 7.4-9.2H9z"/>',
  thx: '<path d="M8 14.6S1.2 10.3 1.2 5.6A3.5 3.5 0 0 1 8 4.1a3.5 3.5 0 0 1 6.8 1.5c0 4.7-6.8 9-6.8 9z"/>',
};
const EMOTES = [{ id: 'gg', t: 'GG' }, { id: 'nice', t: 'Nice!' }, { id: 'wow', t: 'Wow' }, { id: 'oops', t: 'Oops' }, { id: 'bring', t: 'Bring it' }, { id: 'thx', t: 'Thanks' }];
const EMO_KEYS = ['5', '6', '7', '8', '9', '0'];
const EMO_MS = 2600, EMO_GAP = 1500, BOT_EMO_GAP = 2500, BOT_EMO_EACH = 10000;
const emoIcon = id => `<svg class="emo-ic" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">${EMO_SVG[id] || ''}</svg>`;
const emoText = id => (EMOTES.find(e => e.id === id) || {}).t || '';
function popBubble(el, html, cls) {
  el.innerHTML = html; el.className = 'emo-bub ' + cls;
  void el.offsetWidth; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), EMO_MS);
}
// Shows an emote: over the sender's board, and beside yours when it's yours or aimed at you.
function showEmote(from, id, toMe, name) {
  if (!game || !versusMode() || !EMO_SVG[id]) return;
  if (from !== 'me' && !settings.emotes) return;
  const body = `${emoIcon(id)}<span>${esc(emoText(id))}</span>`;
  if (from === 'me' || toMe) popBubble(byId('emoMe'), (from === 'me' ? '' : `<b>${esc(name || '')}</b>`) + body, 'me e-' + id);
  if (from !== 'me') { const v = oppViews.get(from); if (v) popBubble(v.bub, body, 'e-' + id); if (toMe) sfx('emote'); }
}
function sendEmote(id) {
  if (!game || !versusMode() || !EMO_SVG[id]) return;
  const vs = vsState(), now = performance.now();
  if (now - vs.myEmoAt < EMO_GAP) return;
  vs.myEmoAt = now;
  const t = !game.over && game.me.phase !== 'over' ? myTarget() : null;
  showEmote('me', id);
  sfx('emote');
  if (game.mode === 'online' && net.r && net.match) net.r.emit('attack', { kind: 'emote', e: id, m: net.match.mid, to: t ? t.id : '' }).catch(() => {});
  botsHear('me', id, t ? t.id : null);
}
// Bots answer: GG with GG, praise with thanks, a taunt with one back (and that bot targets the taunter for a while).
function botsHear(from, id, to) {
  if (!game || !game.bots.length) return;
  const aimed = to ? game.bots.find(b => b.id === to) : null;
  if (id === 'bring') { if (aimed && aimed.board.phase !== 'over') { aimed.mem.taunt = { id: from, until: performance.now() + GRUDGE_MS }; botSay(aimed, Math.random() < 0.7 ? 'bring' : 'wow', 700, 0.85, from); } return; }
  if (id === 'nice' || id === 'wow') { if (aimed) botSay(aimed, 'thx', 700, 0.7, from); return; }
  if (id === 'thx') { if (aimed) botSay(aimed, Math.random() < 0.5 ? 'gg' : 'nice', 700, 0.45, from); return; }
  if (id === 'gg') { shuffled(game.bots).slice(0, 2).forEach((b, i) => botSay(b, Math.random() < 0.75 ? 'gg' : 'thx', 700 + i * 1300, 0.8, from)); return; }
  if (id === 'oops') { const b = shuffled(game.bots)[0]; if (b) botSay(b, 'oops', 900, 0.25, from); }
}
// A bot sends an emote after a short pause, unless it (or any bot) spoke very recently. to: who it's aimed at.
function botSay(b, id, delay = 0, chance = 1, to = null) {
  if (!game || !b || Math.random() >= chance || (game.mode === 'bot' && !settings.emotes)) return;
  const g = game;
  setTimeout(() => {
    if (game !== g || !versusMode() || (b.board.phase === 'over' && !['gg', 'oops', 'thx'].includes(id))) return;
    const vs = vsState(), now = performance.now();
    if (now - (b.saidAt || -1e9) < BOT_EMO_EACH || now - vs.botEmoAt < BOT_EMO_GAP) return;
    b.saidAt = now; vs.botEmoAt = now;
    showEmote(b.id, id, to === 'me', b.name);
    if (game.mode === 'online' && isHost() && net.r && net.match) net.r.emit('attack', { kind: 'emote', e: id, m: net.match.mid, bot: b.id, to: to === 'me' ? net.myPeer : to || '' }).catch(() => {});
    if (id === 'bring' && to) b.mem.taunt = { id: to, until: now + GRUDGE_MS };
  }, delay + Math.random() * 600);
}
// You hit a bot: now and then it grumbles, or (a hard bot) taunts you back and comes after you.
function botHit(b) {
  if (b.board.phase === 'over') return;
  const hard = b.level === 'hard' && Math.random() < 0.5;
  botSay(b, hard ? 'bring' : 'oops', 600, 0.16, 'me');
}
// Someone made a big play: now and then a bot cheers (or gasps).
function cheer(id) {
  if (!versusMode() || !game.bots.length) return;
  const others = game.bots.filter(b => b.id !== id && b.board.phase !== 'over');
  const b = others[Math.floor(Math.random() * others.length)];
  if (b) botSay(b, Math.random() < 0.6 ? 'nice' : 'wow', 800, id === 'me' ? 0.3 : 0.1, id);
}
// Keys in a battle: T changes your target, 5 to 0 send the emotes (when those keys aren't bound to something else).
function vsKey(k) {
  if (!game || !versusMode() || game.over || game.tut) return false;
  if (k === 't' && game.variant !== 'puzzle' && game.me.phase !== 'over') { cycleTgt(); return true; }
  const i = EMO_KEYS.indexOf(k);
  if (i >= 0) { sendEmote(EMOTES[i].id); return true; }
  return false;
}
// What each mode changes about a board. vs: a battle (bots or online). Puzzle Box has no hazards, no power
// letters and, in a battle, no attacks (same tiles, best box wins); it always plays at Slow and never speeds up.
// In a Puzzle Box battle every board shares one set of scored words (game.bans): whoever scores a word first takes it, and anyone else scores it 10% less.
function modeOpts(v, vs) {
  const puzzle = v === 'puzzle';
  return {
    // Gold Rush, Blitz and Amnesia have no hazards: the rising rock, the clock and the Jelly are the danger.
    // Battles have none of their own either: every attack comes from another player.
    hazards: !(puzzle || v === 'dig' || v === 'blitz' || v === 'amnesia' || vs),
    orbKinds: puzzle ? [] : ['clear', 'scramble'], attacks: vs && !puzzle, orbEvery: vs ? 4 : ORB_EVERY,   // battles: a power letter every 4 pieces, not 5 (25% more)
    ...(puzzle ? { ramp: false, timeLimit: vs ? 0 : PUZZLE_MS, pace: 'slow', size: game && game.pzSize, ...(vs && game && game.bans ? { bans: game.bans } : {}) } : {}),
  };
}
// The speed a game is played at: Puzzle Box is always Slow.
const paceFor = (v, p) => v === 'puzzle' ? 'slow' : p;
// The first time you play a mode, its guide opens first.
const guideSeen = k => k === 'rot' ? !!store.get('wordfall-rotguide') : !!loadJSON('wordfall-guides', {})[k];
function markGuide(k) {
  if (k === 'rot') { store.set('wordfall-rotguide', '1'); return; }
  const g = loadJSON('wordfall-guides', {}); g[k] = 1; store.set('wordfall-guides', JSON.stringify(g));
}
const runLabel = (mode, count) => mode === 'daily' ? "Today's drop" : mode === 'practice' ? 'Practice' : mode === 'online' ? 'Online match' : count > 1 ? `Battle of ${count + 1}` : 'Duel';
function startSolo(mode, boot = false, opt = {}) {
  if (!boot && rkBusy()) { rkNope(); return; }
  if (boot) { startSoloNow(mode, true); return; }
  if (opt.ch) { playTransition('Beat ' + opt.ch.n, () => startSoloNow(mode, false, opt), { variant: opt.ch.v }); return; }
  playTransition(randomPick && mode === 'practice' ? 'Random' : runLabel(mode), () => startSoloNow(mode, false, opt), { variant: mode === 'daily' ? dailyVariant(todayStr()) : variant });
}
function startBot(level, count = botCount) {
  if (rkBusy()) { rkNope(); return; }
  const go = () => playTransition((randomPick ? 'Random · ' : '') + runLabel('bot', clampBots(count)), () => startBotNow(level, count), { variant, vs: true });
  if (MODE_GUIDES[variant] && !guideSeen(variant)) { markGuide(variant); showModeGuide(variant, () => { closeModal(); go(); }); return; }
  go();
}
function startSoloNow(mode, boot = false, opt = {}) {
  bankLiveGame();
  const day = todayStr();
  // A Beat my run link (opt.ch) plays the sender's run: their mode, seed, speed or box size.
  const ch = mode !== 'daily' && opt.ch ? opt.ch : null;
  const seed = mode === 'daily' ? hashStr('wordfall3:' + day) : ch ? ch.seed : pickSeed();
  const v = mode === 'daily' ? dailyVariant(day) : ch ? ch.v : variant;
  hideEnd(); game = { mode, day, variant: v, pzSize: mode === 'daily' ? dailyPzSize(day) : ch && v === 'puzzle' ? pzSizeOf(ch.z) : pzSize, me: null, bots: [], over: false, outAt: {}, seedWords: mode === 'daily' ? '' : ch ? ch.w : runSeed(), rnd: !ch && mode !== 'daily' && randomPick, seed, pace: paceFor(v, ch ? ch.p : opt.onboard ? (prog().level === 'mid' ? 'normal' : 'slow') : paceOk(pace)), onboard: !!opt.onboard, ch };
  game.wotd = mode === 'daily' ? dailyWord(day) : runWotd(seed);
  game.me = new Board({ seed, ...modeOpts(v, false), hooks: myHooks(), variant: v, wotd: game.wotd, pace: game.pace, mseed: seed }); runTicket(game);
  game.best = +(store.get('wordfall-best') || 0);
  paused = false;
  setLayout();
  updatePanels();
  closeModal(); hideTitle();
  if (boot) return;
  if (ch) chalOn = false;
  // A new player arriving from a Beat my run link: a quick guide to the controls and the screen first.
  if (ch && ch.fresh && !ch.guided) {
    ch.guided = true;
    paused = true; game.counting = true; game.countHeld = true;
    tourStart('game', () => {
      if (MODE_GUIDES[v] && !guideSeen(v)) { markGuide(v); showModeGuide(v, () => { closeModal(); paused = false; }); }
      else paused = false;
    });
    return;
  }
  // The first time you play a mode its guide opens first, and the countdown starts once it's closed.
  if (MODE_GUIDES[v] && !guideSeen(v)) {
    markGuide(v);
    paused = true; game.counting = true; game.countHeld = true;
    showModeGuide(v, () => { closeModal(); paused = false; });
  } else startCount(game, countFrom());
}
// Bots' favourite targets by skill: easy bots mostly pick at random; the others go for the leader, hit back, or
// hunt knockouts.
const BOT_STYLES = { easy: ['random', 'random', 'leader'], normal: ['leader', 'leader', 'attackers', 'kos', 'random'], hard: ['leader', 'attackers', 'kos', 'leader'] };
function makeBot(id, name, level, seed) {
  const lv = BOT_LEVELS[level] ? level : 'normal', st = BOT_STYLES[lv];
  const b = { id, name, level: lv, board: null, ctl: { plan: null, piece: null, wait: 0, held: -1 }, style: st[(seed >>> 0) % st.length], mem: newAim(), saidAt: -1e9, tgt: null };
  const v = game && game.variant;
  b.board = new Board({ seed: seed >>> 0, ...modeOpts(v, true), bot: true, hooks: botHooks(b), variant: v, wotd: game && game.wotd, pace: game && game.pace, mseed: game && game.seed != null ? game.seed : seed });
  return b;
}
function startBotNow(level, count = botCount) {
  bankLiveGame();
  botLevel = BOT_LEVELS[level] ? level : 'normal'; store.set('wordfall-bot', botLevel);
  botCount = clampBots(count); store.set('wordfall-botcount', String(botCount));
  const seed = pickSeed();
  hideEnd(); game = { mode: 'bot', royale: botCount > 1, variant, pzSize, me: null, bots: [], over: false, outAt: {}, finale: false, seedWords: runSeed(), rnd: randomPick, seed, pace: paceFor(variant, paceOk(pace)), bans: variant === 'puzzle' ? new Set() : null };
  game.wotd = runWotd(seed);
  game.me = new Board({ seed, ...modeOpts(variant, true), hooks: myHooks(), variant, wotd: game.wotd, pace: game.pace, mseed: seed }); runTicket(game);
  const names = shuffled(BOT_NAMES);
  for (let i = 0; i < botCount; i++) game.bots.push(makeBot('bot-' + i, names[i], botLevel, seed ^ Math.imul(0x9e3779b9, i + 1)));
  game.best = +(store.get('wordfall-best') || 0);
  paused = false;
  setLayout();
  buildOpps();
  updatePanels();
  closeModal(); hideTitle();
  startCount(game, countFrom());
}
function botHooks(b) {
  const fire = (k, n) => {
    const g = game;
    setTimeout(() => {
      if (game !== g || g.over || g.counting || b.board.phase === 'over') return;
      // At whoever it's aiming at (see vsTick), or a fresh pick if they're gone.
      const all = battlers(), t = (b.tgt && all.find(p => p.id === b.tgt && p.alive)) || pickTarget(b.id, b.style || 'leader', b.mem || (b.mem = newAim()), all);
      if (!t) return;
      if (k === 'stones') n += koBoost(b.id);
      deliver(t, k, n, { id: b.id, name: b.name, kind: 'bot' });
      b.board.lastEvent = `${ORB[k].icon} → ${t.kind === 'me' ? 'you' : t.name}`;
    }, (b.lv || BOT_LEVELS[b.level]).attackDelay);
  };
  return {
    over: () => onBotOut(b),
    attack: (k, pts) => fire(k, k === 'stones' ? stonesFor(pts) : 1),
    bigplay: n => { fire('stones', n); cheer(b.id); },
    longword: n => fire('stones', n),
    banned: w => netBan(w),   // a host's bots share their scored words with the room too
  };
}
// Puzzle Box for bots: the points a placement would score right now (with the same combos, crossings and
// banned words as a player), and a big pull towards the bonus word.
const puzzleScore = B => (grid, banked, cells) => {
  const g = grid.map(r => r.slice());
  for (const c of cells) { if (c.y < 0) return null; g[c.y][c.x] = { ch: c.ch, id: simId-- }; }
  let pts = 0, word = '';
  for (const h of puzzleDrop(g, B.litKeys, B.bans, B.wotd, B.gems, B.own).fresh) {
    pts += h.base + (B.wotd && h.word.includes(B.wotd) ? 3000 : 0);
    if (h.len > word.length) word = h.word;
  }
  return { pts: Math.round(pts * 1.6), word, g };
};
// Bounty for bots: claiming one is worth a lot, and lining up part of one a little.
function botBountyValue(B, pl) {
  if (!B.bounties.length) return 0;
  const cells = pl.b.map(o => ({ x: pl.px + o.x, y: pl.py + o.y, ch: o.ch }));
  if (cells.some(c => c.y < 0)) return 0;
  const g = B.grid.map(r => r.slice());
  for (const c of cells) g[c.y][c.x] = { ch: c.ch, id: -7 };
  const had = new Set(B.banked.map(h => h.key)), hit = w => B.bounties.find(b => w.includes(b.word));
  let v = 0;
  for (const h of wordsAcross(g)) if (!had.has(h.key)) { const b = hit(h.word); if (b) v += 250 * b.val; }
  const d = wordDown(g, B.banked);
  if (d) { const b = hit(d.word); if (b) v += 250 * b.val; }
  for (const c of cells) {
    let a = c.x, z = c.x;
    while (a > 0 && solid(g[c.y][a - 1])) a--;
    while (z < COLS - 1 && solid(g[c.y][z + 1])) z++;
    let run = '';
    for (let x = a; x <= z; x++) run += g[c.y][x].ch;
    if (run.length >= 2 && B.bounties.some(b => b.word.includes(run))) v += 12 * run.length;
  }
  return v;
}
const stackHeight = g => { for (let y = 0; y < ROWS; y++) if (g[y].some(Boolean)) return ROWS - y; return 0; };
// Gold Rush for bots: a word that hits rock is worth more, much more when the rock holds ore or TNT.
function botDigValue(B, pl) {
  if (!pl.pts || !pl.ev || !pl.ev.g) return 0;
  const g = pl.ev.g, had = new Set(B.banked.map(h => h.key)), seen = new Set();
  let v = 0;
  for (const h of wordsAcross(g)) {
    if (had.has(h.key)) continue;
    for (const [x, y] of h.cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = (x + dx) + ',' + (y + dy), c = g[y + dy] && g[y + dy][x + dx];
      if (!c || !c.dig || seen.has(k)) continue;
      seen.add(k);
      v += c.ore === 'gem' ? 240 : c.ore === 'gold' ? 110 : c.ore === 'tnt' ? 150 : c.hp > 1 ? 10 : 24;
    }
  }
  return v;
}
// Blitz for bots: time on the clock is life, so words and clock tiles that add time count for more as the clock runs low.
function botBlitzValue(B, pl) {
  if (!pl.pts || !pl.ev || !pl.ev.g) return 0;
  const g = pl.ev.g, had = new Set(B.banked.map(h => h.key)), urg = B.clock < 15000 ? 2.4 : B.clock < 35000 ? 1.3 : 0.6;
  let ms = 0;
  for (const h of wordsAcross(g)) {
    if (had.has(h.key)) continue;
    ms += h.len === COLS ? BLITZ_FULL : BLITZ_ADD[h.len] || BLITZ_ADD[5];
    for (const [x, y] of h.cells) if (g[y][x] && g[y][x].tm) ms += BLITZ_TILE;
  }
  return urg * ms / 100;
}
// What a smarter bot sees in a placement on top of its points: the bonus word (it doubles the whole score), Amnesia's
// blank letters (x2), power letters it would pick up, and attacks waiting in its meter that a word would block.
const ORB_V = { stones: 70, stretch: 55, speed: 55, clear: 45, scramble: 30, ignite: 40 };
const botScore = B => (grid, banked, cells, rev) => {
  const g = grid.map(r => r.slice());
  for (const c of cells) { if (c.y < 0) return null; g[c.y][c.x] = c.dead ? { stone: true, ch: '', id: simId-- } : { ch: c.ch, id: simId--, ice: !!c.ice, orb: c.orb || null, tm: !!c.tm }; }
  const old = new Map(banked.map(b => [b.key, b])), mem = B.variant === 'amnesia';
  const wo = B.wotd && !B.wotdHit && B.variant !== 'puzzle' ? B.wotd : null, used = [];
  const memX = hc => mem && hc.some(([x, y]) => g[y][x] && g[y][x].blank) ? AMN_FOG_X : 1;
  let pts = 0, word = '', bonus = 0, wot = false;
  const nb = [];
  for (const h of wordsAcross(g, rev)) {
    if (old.has(h.key)) { h.val = old.get(h.key).val; nb.push(h); continue; }
    const full = h.len === COLS;
    h.val = Math.round((full ? FULL_POINTS : H_POINTS[h.len] || H_POINTS[5]) * memX(h.cells));
    pts += h.val; used.push(...h.cells);
    if (!full) nb.push(h);
    if (wo && h.word.includes(wo)) wot = true;
    if (h.len > word.length) word = h.word;
  }
  const v = wordDown(g, nb, rev);
  if (v) {
    const vc = Array.from({ length: v.len }, (_, i) => [v.x, v.y0 + i]);
    pts += Math.round((v.len * V_PER_LETTER + v.crossed.reduce((s, h) => s + h.val, 0)) * v.crossed.length * memX(vc));
    used.push(...vc); v.crossed.forEach(h => used.push(...h.cells));
    if (wo && v.word.includes(wo)) wot = true;
    word = v.word + ' ↓';
  }
  if (wot) bonus += B.score + 900;
  const seen = new Set();
  for (const [x, y] of used) {
    const k = x + ',' + y, c = g[y][x];
    if (seen.has(k) || !c || !c.orb) continue;
    seen.add(k);
    bonus += POWERS.includes(c.orb) && B.power ? 0 : ORB_V[c.orb] || 30;
  }
  if (pts > 0 && B.incoming.length) bonus += Math.min(B.incoming.reduce((s, it) => s + (it.kind === 'stones' ? it.n : 2), 0), stonesFor(pts)) * 40;
  return { pts, word, g, bonus };
};
// A row on its way to spelling the bonus word (every letter in it in the right place): worth keeping open.
function botWotdLine(B, g) {
  const w = B.wotd;
  if (!w || B.wotdHit || w.length !== COLS) return 0;
  let v = 0;
  for (let y = 0; y < ROWS; y++) {
    let m = 0, bad = false;
    for (let x = 0; x < COLS && !bad; x++) { const c = g[y][x]; if (!c) continue; if (c.stone || c.ch !== w[x]) bad = true; else m++; }
    if (!bad && m >= 3) v += 5 * m * m;
  }
  return v;
}
// The board after a placement once its words have cleared (one round, no chains): where the look-ahead plays the next piece.
function botAfter(ev, banked, rev) {
  const g = ev.g.map(r => r.slice()), rm = new Set();
  let nb = [];
  for (const h of wordsAcross(g, rev)) if (h.len === COLS) h.cells.forEach(([x, y]) => rm.add(x + ',' + y));
  if (!rm.size) {
    const old = new Map(banked.map(b => [b.key, b]));
    nb = wordsAcross(g, rev).map(h => { h.val = old.has(h.key) ? old.get(h.key).val : H_POINTS[h.len] || H_POINTS[5]; return h; });
    const v = wordDown(g, nb, rev);
    if (!v) return { g, banked: nb };
    for (let i = 0; i < v.len; i++) rm.add(v.x + ',' + (v.y0 + i));
    v.crossed.forEach(h => h.cells.forEach(([x, y]) => rm.add(x + ',' + y)));
  }
  for (const k of rm) { const [x, y] = k.split(',').map(Number); g[y][x] = null; }
  for (let x = 0; x < COLS; x++) { let w = ROWS - 1; for (let y = ROWS - 1; y >= 0; y--) if (g[y][x]) { const c = g[y][x]; g[y][x] = null; g[w][x] = c; w--; } }
  return { g, banked: wordsAcross(g, rev).map(h => { h.val = H_POINTS[h.len] || H_POINTS[5]; return h; }) };
}
// Every spot for a piece, best first: the points, a tidy board, what the mode rewards and, for the hardest bots,
// a look one piece ahead (the best few spots are re-ranked by where the next piece could go after them).
function botPlan(B, piece, lvl, quick) {
  if (B.variant === 'puzzle') return placements(B.grid, [], piece, true, false, puzzleScore(B)).sort((a, c) => c.value - a.value);
  const rev = B.variant === 'chaos' && B.chaosOn('backwards'), score = lvl.smart ? botScore(B) : evaluate;
  const list = placements(B.grid, B.banked, piece, true, rev, score);
  for (const pl of list) {
    let x = 0;
    if (B.variant === 'rot') x += botRotValue(B, pl);
    if (B.variant === 'bounty') x += botBountyValue(B, pl);
    if (B.variant === 'dig') x += botDigValue(B, pl);
    if (B.variant === 'blitz' && lvl.smart) x += botBlitzValue(B, pl);
    if (lvl.smart) x += botWotdLine(B, pl.ev.g);
    pl.extra = x; pl.value += x;
  }
  list.sort((a, c) => c.value - a.value);
  const nx = B.queue[0];
  if (quick || !lvl.look || !nx || list.length < 2) return list;
  const top = list.slice(0, lvl.look);
  for (const pl of top) {
    const af = botAfter(pl.ev, B.banked, rev);
    let best = -2000;
    for (const q of placements(af.g, af.banked, nx.b, true, rev, score)) if (q.value > best) best = q.value;
    pl.ahead = pl.pts + pl.bonus + pl.extra + 0.85 * best;
  }
  top.sort((a, c) => c.ahead - a.ahead);
  return top.concat(list.slice(top.length));
}
function botStep(b, dt) {
  const B = b.board, ctl = b.ctl, lvl = b.lv || BOT_LEVELS[b.level];
  if (!B || B.phase !== 'play' || !B.cur) { ctl.plan = null; return; }
  if (ctl.piece !== B.cur) {
    ctl.piece = B.cur;
    // It thinks faster as drops speed up, but only so much faster: near top speed, with a tall stack, a piece can land
    // before it has made up its mind.
    ctl.wait = Math.max(Math.min(lvl.think * (0.7 + Math.random() * 0.6), B.interval() * ROWS * lvl.beat), lvl.min);
    const h = stackHeight(B.grid), floorStones = B.grid[ROWS - 1].filter(c => c && c.stone).length;
    if (B.power === 'clear' && (h >= (lvl.smart ? 8 : 7) || (lvl.smart && h >= 5 && floorStones >= 3)) && Math.random() < lvl.clear) {
      if (B.useClear()) B.lastEvent = '⌫ cleared its bottom row';
    }
    if (!lvl.smart && B.power === 'scramble' && h >= 4 && Math.random() < lvl.clear) {
      if (B.useScramble()) B.lastEvent = '🔀 scrambled its letters';
    }
    if (B.power === 'ignite' && ((B.season === 'winter' && B.grid.flat().filter(c => c && c.ice).length >= 2) || B.grid.flat().filter(c => c && (c.rubble || (!c.stone && c.rot > 0.3))).length >= 3) && Math.random() < lvl.clear + 0.3) {
      if (B.useIgnite()) B.lastEvent = '🔥 ignited a block';
    }
    // Blitz: Freeze once the clock runs low (a smarter bot doesn't leave it so late).
    if (B.power === 'freeze' && B.clock < (lvl.smart ? 14000 : 9000) && Math.random() < lvl.clear + 0.35) {
      if (B.useFreeze()) B.lastEvent = 'froze its clock';
    }
    if (h >= ROWS - 2) botSay(b, 'oops', 300, 0.05);
    const list = botPlan(B, B.cur.b, lvl);
    // Hold: a smarter bot checks whether the held piece (or the next one, with nothing held) has a better spot.
    if (lvl.hold && list.length && ctl.held !== B.placed && Math.random() < lvl.hold) {
      const alt = B.variant === 'puzzle' ? (B.holds.length >= PUZZLE_HOLDS ? B.holds[0] : B.queue[0]) : B.canHold ? (B.hold || B.queue[0]) : null;
      if (alt) {
        const l2 = botPlan(B, alt.b, lvl, true);
        if (l2.length && l2[0].value > list[0].value + 30) { ctl.held = B.placed; B.holdPiece(); ctl.piece = null; ctl.plan = null; return; }
      }
    }
    // Easier bots sometimes just drop the piece wherever, and any bot can fumble: from halfway up the speed ladder, a
    // growing chance (lvl.panic at top speed) that it settles for one of its dozen or so best-looking spots. In a
    // battle it slips up more from half time, and more again the longer overtime goes on.
    const fast = Math.max(0, Math.min(1, (B.rung() - TOP_RUNG / 2) / (TOP_RUNG / 2)));
    const slip = lvl.panic * fast + (B.attacks && B.elapsed >= VS_HALF_MS ? lvl.half : 0) + (B.overtime ? lvl.ot * Math.max(0, B.elapsed - MATCH_MS) / 10000 : 0);
    const pool = Math.random() < lvl.blunder ? list.length : Math.random() < slip ? Math.min(12, list.length) : Math.min(lvl.pick, list.length);
    ctl.plan = list[Math.floor(Math.random() * pool)] || null;
  }
  ctl.wait -= dt;
  if (ctl.wait > 0) return;
  const p = B.cur, pl = ctl.plan;
  // A smarter bot scrambles right before a drop that scores nothing, when there are letters there to mix.
  if (lvl.smart && pl && !pl.pts && B.power === 'scramble' && Math.random() < lvl.clear) {
    const area = B.scrambleArea() || [];
    if (area.filter(([x, y]) => B.grid[y][x] && !B.grid[y][x].stone).length >= 4 && B.useScramble()) B.lastEvent = '🔀 scrambled its letters';
  }
  ctl.plan = null;
  // Then it puts the piece straight on its spot and drops it (if the piece has already come down past where that spot
  // fits, it drops where it is).
  if (pl && fitsOn(B.grid, pl.b, pl.px, p.py)) { p.b = pl.b.map(o => ({ ...o })); p.px = pl.px; }
  B.hardDrop();
}
function onMeOver() {
  if (!game) return;
  if (game.tut) { const g = game; setTimeout(() => { if (game === g) tutRescue(); }, 450); return; }
  if (versusMode()) {
    game.outAt.me = performance.now();
    const by = meKO();
    if (game.mode === 'online' && net.r) net.r.presence({ st: 'out', score: game.me.total(), b: game.me.encode() }).catch(() => {});
    checkBattleEnd();
    // If the match goes on without you, your board's knockout plays out before you watch the rest.
    if (!game.over && battlers().some(p => p.alive)) koSequence(by);
    return;
  }
  tlSample(true);
  game.over = true;
  const mine = tlPack([ME]), riv = soloRivals();
  const before = unlockedIds();
  const newBest = game.me.score > game.best;
  if (newBest) { game.best = game.me.score; store.set('wordfall-best', String(game.me.score)); }
  if (game.mode === 'daily' && game.me.score > 0) recordDaily();
  const unlocked = newlyUnlocked(before);
  submitScore(game.me.score, game.mode === 'daily', game.mode === 'daily' ? tlShort(mine) : null, game.me.pace);
  const rec = recordRun(game.me, { tl: soloTl(mine, riv), ...(game.ch ? { beat: { n: game.ch.n, sc: game.ch.sc } } : {}) });
  if (rec) tlTopFill(rec, mine, riv);
  updatePanels();
  const unl = [...unlocked, ...checkIconUnlocks()];
  endSequence(() => showSoloEnd(newBest, unl));
}
function onBotOut(b) {
  if (!game || game.over) return;
  game.outAt[b.id] = performance.now();
  botKO(b);
  if (game.mode === 'online') broadcastBots(true);
  const left = battlers().filter(p => p.alive).length;
  if (left > 1 && game.me.phase !== 'over') toast(`${b.name} is out · ${left} left`, '');
  checkBattleEnd();
}
function checkBattleEnd() {
  if (!versusMode() || game.over || game.counting) return;
  const all = battlers(), alive = all.filter(p => p.alive).length;
  if (game.roundEndAt && performance.now() >= game.roundEndAt) {
    if (game.variant === 'puzzle') { finishBattle('time'); return; }
    if (!game.overtime) startOvertime();
  }
  if (alive === 0) { finishBattle('out'); return; }
  // Highest score wins. Topping out just ends your run, so the match only ends early
  // once the last player still going has already passed everyone else's final score.
  if (all.length > 1 && alive === 1) {
    const s = all.find(p => p.alive), top = Math.max(...all.filter(p => !p.alive).map(p => p.score));
    if (s.score > top) finishBattle('last');
  }
}
// Ranking: by score. Ties go to whoever survived longer.
function rankBattlers() {
  const outAt = id => game.outAt[id] || Infinity;
  return battlers().sort((a, b) => (b.score - a.score) || (b.alive - a.alive) || (outAt(b.id) - outAt(a.id)));
}
// Score timeline for History: everyone's score every few seconds of a versus match, or your
// own score every few seconds of play in Practice and Today's drop.
const TL_EVERY = 3;
const tlNow = () => versusMode() ? Math.max(0, Math.round((performance.now() - (game.roundEndAt - roundMs())) / 100) / 10) : Math.round(game.me.elapsed / 100) / 10;
const tlOn = () => !!game && !game.tut && !game.counting && !!game.me && (!versusMode() || !!game.roundEndAt);
function tlSample(force) {
  if (!tlOn()) return;
  const tl = game.tl || (game.tl = { t: [], p: {}, hits: [] });
  const t = tlNow();
  let i = tl.t.length;
  if (i && t - tl.t[i - 1] < (force ? 0.1 : TL_EVERY)) { if (!force) return; i--; } else tl.t.push(t);
  const who = versusMode() ? battlers() : [{ ...ME, score: game.me.score, alive: game.me.phase !== 'over' }];
  for (const b of who) {
    const p = tl.p[b.id] || (tl.p[b.id] = { n: String(b.name || '?').slice(0, 24), k: b.kind, s: [], out: null });
    while (p.s.length < i) p.s.push(null);
    if (p.out == null) { p.s[i] = Math.max(0, Math.round(+b.score || 0)); if (!b.alive) p.out = t; }
  }
}
function tlHit() {
  if (!tlOn()) return;
  const tl = game.tl || (game.tl = { t: [], p: {}, hits: [] });
  if (tl.hits.length < 200) tl.hits.push(tlNow());
}
// Packs the timeline for the saved run, players in finishing order.
function tlPack(ranked) {
  const tl = game && game.tl;
  if (!tl || tl.t.length < 2) return undefined;
  const ids = ranked.map(r => r.id).filter(id => tl.p[id]);
  for (const id in tl.p) if (!ids.includes(id)) ids.push(id);
  let keep = tl.t.map((_, i) => i);
  if (keep.length > 120) { const st = keep.length / 120; keep = [...new Set([...Array(120)].map((_, j) => Math.round(j * st)).concat(keep.length - 1))]; }
  return {
    t: keep.map(i => tl.t[i]), hits: tl.hits.slice(),
    p: ids.slice(0, 8).map(id => { const p = tl.p[id]; return { n: p.n, k: p.k, out: p.out, s: keep.map(i => p.s[i] == null ? null : p.s[i]) }; }),
  };
}
// Time into a battle (ms since its countdown ended).
const vsAt = () => performance.now() - (game.roundEndAt - MATCH_MS);
// A battle's phases (see MATCH_MS): the banners, bedrock under everyone still playing, the end game's music and
// border, and a speed-up every 30s (shown with the phase banner when one lands at the same time).
const VS_PHASES = [
  [VS_MID_MS, 'MID GAME', () => `Attacks at full strength · ${VS_WAIT_MS / 1000}s to block them · stretched pieces carry a power letter`],
  [VS_HALF_MS, 'HALF TIME', () => `Bedrock starts forming at ${fmtTime(VS_END_MS)}${game.bots.length || (game.mode === 'online' && net.match && net.match.bots.length) ? ' · bots start to slip up' : ''}`],
  [VS_END_MS, 'END GAME', () => `A layer of bedrock forms under everyone · two more by ${fmtTime(BED_AT[2])} · overtime at ${fmtTime(MATCH_MS)}`],
];
function updatePhases() {
  if (!versusMode() || game.over || game.counting || game.variant === 'puzzle' || !game.roundEndAt) return;
  const at = vsAt(), me = game.me.phase !== 'over', ph = game.ph || (game.ph = { n: 0, bed: 0, k: game.me.vsStep() });
  while (ph.bed < BED_AT.length && at >= BED_AT[ph.bed]) {
    ph.bed++;
    if (me) game.me.addBedrock();
    for (const b of game.bots) if (b.board.phase !== 'over') b.board.addBedrock();
    if (me && ph.bed > 1 && ph.bed < BED_AT.length) { toast(`A layer of bedrock forms · ${ph.bed} of ${BED_AT.length - 1}`, 'bad'); sfx('hazard'); }
  }
  let banner = null;
  while (ph.n < VS_PHASES.length && at >= VS_PHASES[ph.n][0]) {
    const [t0, title, sub] = VS_PHASES[ph.n++];
    if (t0 === VS_END_MS) { game.finale = true; game.me.finale = true; for (const b of game.bots) b.board.finale = true; document.body.classList.add('finale'); }
    if (me) banner = [title, sub()];
  }
  const k = game.me.vsStep(), up = me && !game.overtime && k > ph.k;
  ph.k = Math.max(ph.k, k);
  if (banner) { announce(banner[0], banner[1], 'rise', up ? `SPEED ×${game.me.speedX().toFixed(1)} · POINTS ${fmtX(game.me.multX())}` : ''); sfx('hazard'); if (up) bumpSpeed(); }
  else if (up) announceSpeed(game.me.speedX(), game.me.multX(), false);
}
// 5:00: overtime. ×12 speed, the fourth layer of bedrock (see updatePhases), a red glow, and the clock counts up.
function startOvertime() {
  game.overtime = true;
  game.me.overtime = true;
  for (const b of game.bots) b.board.overtime = true;
  if (game.me.phase !== 'over') { announce('OVERTIME', `A fourth layer of bedrock · speed ×${OT_X} · the clock counts up`, 'haz'); sfx('hazard'); }
}
// heard: the end came from another player's game in this match (see onNetAttack), so it isn't passed on again.
function finishBattle(reason, heard) {
  if (game.over) return;
  tlSample(true);
  game.me.applyBonus(); for (const b of game.bots) b.board.applyBonus();
  if (isHost()) broadcastBots(true);
  const ranked = rankBattlers();
  game.over = true;
  // Online, the first game to end the match tells the others in it, so everyone gets the results together
  // instead of each game waiting to reach the same decision from its own (slightly late) view of the others.
  if (game.mode === 'online' && !heard && net.r && net.match && reason !== 'skip') net.r.emit('attack', { kind: 'end', m: net.match.mid, why: reason }).catch(() => {});
  const me = game.me, meAlive = me.phase !== 'over';
  me.phase = 'over'; me.cur = null;
  for (const b of game.bots) { b.board.phase = 'over'; b.board.cur = null; }
  const before = unlockedIds(), real = !game.tut;
  if (real && me.score > game.best) { game.best = me.score; store.set('wordfall-best', String(me.score)); }
  if (real) submitScore(me.score, false, null, me.pace);
  const place = ranked.findIndex(p => p.kind === 'me') + 1;
  if (real) recordBattle(place, ranked.length);
  const unlocked = newlyUnlocked(before);
  if (game.mode === 'online' && net.r) net.r.presence({ st: meAlive ? 'done' : 'out', score: me.score, b: me.encode() }).catch(() => {});
  document.body.classList.remove('finale'); $('#app').classList.remove('ot');
  if (real) recordRun(me, { place, players: ranked.length, tl: tlPack(ranked), kos: (game.vs && game.vs.ko && game.vs.ko.me) || 0, ...(isHost() ? { host: true } : {}) });
  updatePanels();
  const unl = [...unlocked, ...checkIconUnlocks()];
  if (game.rk && real) { rkEnd(ranked, place, reason, unl); return; }
  endSequence(() => showBattleEnd(ranked, place, reason, unl));
}


