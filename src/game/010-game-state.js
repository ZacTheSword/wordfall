/* ================= Game state ================= */
let game = null;
let paused = false;
// Bot skill. think: ms to plan each piece; pick: how many of its best spots it chooses between; blunder: chance it
// drops a piece just anywhere; look: how many of its best spots it checks against the next piece too; hold: chance it
// weighs up the held piece; smart: it knows each mode's extras (the bonus word, power letters, forgotten letters,
// blocking attacks); clear: chance it uses a power when it should.
const BOT_LEVELS = {
  // Bots think, then put the piece straight on its spot and drop it. Thinking gets quicker as drops speed up: at most
  // `beat` of the time a piece takes to fall the empty board, never under `min` ms, so a piece can land before a bot
  // has made up its mind (it stays where it fell). Fumbles (settling for one of its dozen or so best-looking spots):
  // `panic` is the chance at top speed, `half` is added from half time, and `ot` more for every 10s of overtime.
  easy:   { label: 'Easy',   think: 2200, pick: 3,  clear: 0,   attackDelay: 3500, blunder: 0.03, look: 0, hold: 0,   smart: false, beat: 0.45, min: 900, panic: 0.3,  half: 0.1,  ot: 0.1 },
  normal: { label: 'Normal', think: 1600, pick: 2,  clear: 0.6, attackDelay: 2200, blunder: 0.08, look: 0, hold: 0.6, smart: true,  beat: 0.45, min: 700, panic: 0.1,  half: 0.08, ot: 0.1 },
  hard:   { label: 'Hard',   think: 950,  pick: 2,  clear: 1,   attackDelay: 1300, blunder: 0,    look: 4, hold: 1,   smart: true,  beat: 0.45, min: 450, panic: 0.18, half: 0.06, ot: 0.08 },
};
let botLevel = store.get('wordfall-bot') || 'normal';
if (!BOT_LEVELS[botLevel]) botLevel = 'normal';
// How many bots a Versus match has: 1 (a duel) to 16. In a room with friends it can be 0.
const BOTS_MAX = 16, clampBots = (n, lo = 1) => Math.max(lo, Math.min(BOTS_MAX, Math.round(+n) || 0));
let botCount = clampBots(+store.get('wordfall-botcount') || 1);
let variant = (v => VARIANTS[v] && MODES[v] && !MODES[v].soon ? v : 'classic')(store.get('wordfall-variant'));
let pickMode = variant; // the mode the play card shows; a coming-soon pick is never saved
// Random: each Practice or Vs game plays a mode picked at random from the ones you've unlocked (never Today's drop or
// Ranked), always on a random seed. Speed is for every mode but Puzzle Box, which plays at the box size you pick.
let randomPick = store.get('wordfall-random') === '1';
const randOff = new Set((() => { try { const a = JSON.parse(store.get('wordfall-random-off') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } })());
const randPool = () => MODE_KEYS.filter(k => !isSoon(k) && has(k) && !randOff.has(k));
const runSeed = () => randomPick ? '' : seedWords;   // Random games never use the seed box
let randLast = '';   // the mode Random picked last, so the next pick is a different one
const PLAY_MODES = ['daily', 'practice', 'bot', 'online', 'ranked'];
// Solo or VS: what picking a game mode on the Change mode tile plays it as.
let playVs = store.get('wordfall-vs') === '1';
let playTab = PLAY_MODES.includes(store.get('wordfall-playtab')) ? store.get('wordfall-playtab') : 'daily';
let pace = paceOf(store.get('wordfall-pace')); // Slow / Normal / Fast for every card
let openOv = null, ovReturn = null;
const BOT_NAMES = ['Kai', 'Noor', 'Leo', 'Mia', 'Zed', 'Ola', 'Rin', 'Ivy', 'Bo', 'Sol', 'Tam', 'Uma', 'Pip', 'Rex', 'Lux', 'Ada', 'Gus', 'Fen', 'Juno', 'Vik'];
const shuffled = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const versusMode = () => !!game && (game.mode === 'bot' || game.mode === 'online');
const isHost = () => !!(game && game.mode === 'online' && net.match && net.match.host === net.myPeer);
const ME = { id: 'me', name: 'You', kind: 'me' };

function myHooks() {
  return {
    toast, changed: updatePanels, over: () => onMeOver(), earned: k => flashPower(k), cleared: sweepFx,
    wotd: w => {
      const B = game.me;
      if (B.variant === 'puzzle') announce(`BONUS WORD ${B.bonusN}`, `${w.toUpperCase()} · ×${fmtBX(B.bonusX())} at the end${B.wildGot ? ' · +1 wildcard' : ''}`, 'wotd');
      else announce(wotdLabel().toUpperCase(), `${w.toUpperCase()} · final score ×2`, 'wotd');
      sfx('power'); updatePanels();
    },
    banned: w => netBan(w),
    attack: (k, pts, x, y) => sendAttack(k, k === 'stones' ? stonesFor(pts) : 1, false, x, y),
    bigplay: n => { sendAttack('stones', n, true); cheer('me'); },
    longword: n => sendAttack('stones', n),
    speedup: announceSpeed,
    scrambled: () => sfx('scramble'),
    season: k => {
      if (k === 'winter') { announce('BLIZZARD', 'Slower drops · every piece has ice · old words snow over in 10s', 'winter'); sfx('winter'); }
      else { announce('THAW', 'Ice words score ×1.5 · snow melts · old words rot', 'thaw'); sfx('thaw'); }
    },
    iceBreak: cells => { cells.forEach(([x, y]) => shatter(x, y)); sfx('ice'); music.chime = 1; },
    rotted: cells => { cells.forEach(([x, y]) => shatter(x, y, 'rot')); sfx('rot'); },
    melted: cells => { cells.forEach(([x, y]) => shatter(x, y, 'steam')); sfx('melt'); },
    ignited: () => sfx('ignite'),
    emberLit: cells => cells.forEach(([x, y]) => shatter(x, y, 'spark')),
    burning: cells => { cells.forEach(([x, y]) => shatter(x, y, 'spark')); sfx('burn'); },
    burnt: cells => { cells.forEach(([x, y]) => { shatter(x, y, 'ash'); shatter(x, y, 'rot'); }); sfx('crumble'); },
    hazardup: lv => { const t = game.me.hzTiers()[lv]; announce('HAZARDS UP', `Level ${lv + 1} · every ${t.every} blocks · ${t.stones} stone${t.stones > 1 ? 's' : ''}`, 'haz'); sfx('hazard'); },
    stoned: zapStones,
    bedrock: (y, was) => { was.forEach(([x]) => shatter(x, y, 'rock')); zapStones(Array.from({ length: COLS }, (_, x) => [x, y])); sfx('rumble'); },
    hazard: () => { if (!versusMode()) tlHit(); },
    amnPhase: ph => monPhase(ph),
    amnWarn: () => sfx('hazard'),
    amnEat: (ch, cells) => { monEat(ch, cells); monSay(`Ate your ${ch.toUpperCase()}s · fill its belly`, 'bad'); sfx('forget'); },
    amnBack: (ch, cells, fed) => { monBack(ch, cells); const C = ch.toUpperCase();
      monSay(!cells.length ? `Remembered · ${C} falls again` : fed ? `Belly full · your ${C}s are back` : `Spat out · your ${C}s are back`, 'amn'); sfx('thaw'); },
    amnLost: (ch, cells) => { monLost(ch, cells); monSay(`Forgotten · ${ch.toUpperCase()} is gone for good`, 'bad'); sfx('crumble'); },
    amnClear: () => sfx('melt'),
    bounty: (ws, x) => { announce('BOUNTY CLAIMED', `${ws.map(w => w.toUpperCase()).join(' + ')} · multiplier ${fmtX(x)}`, 'bty'); sfx('bounty'); },
    bountyNew: () => sfx('blip'),
    chaos: (k, dir) => { const c = CHAOS[k]; announce(`${c.icon} ${c.name.toUpperCase()}${k === 'tilt' ? (dir < 0 ? ' ←' : ' →') : ''}`, c.what, 'chaos'); sfx('chaos'); },
    chaosEnd: k => toast(`${CHAOS[k].icon} ${CHAOS[k].name} is over`, ''),
    blast: cells => { cells.forEach(([x, y]) => { shatter(x, y, 'spark'); shatter(x, y); }); sfx('boom'); },
    tilted: () => sfx('rumble'),
    wild: cells => { cells.forEach(([x, y]) => shatter(x, y, 'spark')); sfx('power'); },
    // Gold Rush
    dug: (cells, got, pts) => {
      cells.forEach(([x, y, o]) => shatter(x, y, o === 'gold' ? 'gold' : o === 'gem' ? 'gem' : o === 'tnt' ? 'spark' : 'rock'));
      sfx(got.tnt ? 'tnt' : got.gem ? 'gem' : got.gold ? 'gold' : 'dig');
      if (got.tnt) { digShake(); toast(`TNT! ${cells.length} rock blasted`, 'f'); }
      if (pts) toast(`${oreLine(got)}  +${pts.toLocaleString()}`, 'h');
    },
    digCrack: () => sfx('crack'),
    digRise: d => { announce('ROCK RISES', `Depth ${d} · keep digging or get buried`, 'dig'); sfx('rumble'); digRiseFx(); },
    // Blitz
    timeAdd: ms => bzPop(ms),
    clockTile: (x, y) => { shatter(x, y, 'tick'); sfx('tick'); },
    frozen: () => { announce('CLOCK FROZEN', `The clock stops for ${BLITZ_FREEZE / 1000} seconds`, 'frz'); sfx('freeze'); },
    thawed: () => { toast('The clock is running again', ''); sfx('blip'); },
    blitzRate: r => { toast(`The clock runs faster · ×${r.toFixed(1)}`, 'bad'); sfx('hazard'); },
  };
}
// Gold Rush: what a break paid out (for the toast), TNT's shake, and the board sliding up a row as the rock rises.
const oreLine = got => [got.gold ? `Gold${got.gold > 1 ? ' ×' + got.gold : ''}` : '', got.gem ? `Gem${got.gem > 1 ? 's ×' + got.gem : ''}` : ''].filter(Boolean).join(' + ') || 'Ore';
function digShake() { wellBox.classList.remove('dig-shake'); void wellBox.offsetWidth; wellBox.classList.add('dig-shake'); clearTimeout(wellBox._dsT); wellBox._dsT = setTimeout(() => wellBox.classList.remove('dig-shake'), 400); }
function digRiseFx() { well.classList.remove('digrise'); void well.offsetWidth; well.classList.add('digrise'); clearTimeout(well._drT); well._drT = setTimeout(() => well.classList.remove('digrise'), 420); }
// Blitz: the time a word adds floats up over the board.
function bzPop(ms) {
  if (!game || game.variant !== 'blitz' || ms < 500) return;
  const p = document.createElement('span');
  p.className = 'bz-pop' + (ms >= BLITZ_TILE ? ' big' : '');
  p.textContent = `+${Math.round(ms / 100) / 10}s`;
  wellBox._bzN = ((wellBox._bzN || 0) + 1) % 3;
  p.style.setProperty('--dx', (wellBox._bzN - 1) * 38 + 'px');
  wellBox.appendChild(p);
  setTimeout(() => p.remove(), 1000);
}
function hitMessage(who, k, n) {
  return k === 'stones' ? `${who} is sending ${n} stone${n > 1 ? 's' : ''}` : k === 'stretch' ? `${who} is stretching your next piece` : `${who} is speeding up your drops`;
}
// Everyone in the current match, from this player's point of view. tg: who that player is aiming at ('me' is you).
function battlers() {
  if (!versusMode()) return [];
  const out = [{ ...ME, name: game.mode === 'online' ? (net.nick || 'You') : 'You', score: game.me.total(), alive: game.me.phase !== 'over', str: game.me.encode(), tg: game.vs ? game.vs.tgt : null }];
  for (const b of game.bots) out.push({ id: b.id, name: b.name, kind: 'bot', score: b.board.total(), alive: b.board.phase !== 'over', str: b.board.encode(), bot: b, tg: b.tgt || null });
  if (game.mode === 'online' && net.match) {
    const loc = t => typeof t === 'string' && t ? (t === net.myPeer ? 'me' : t.slice(0, 40)) : null;
    for (const p of matchPeers()) out.push({ id: p.peer, name: peerNick(p), kind: 'peer', score: +p.presence.score || 0, alive: p.presence.st === 'play' && !p.lost, str: typeof p.presence.b === 'string' ? p.presence.b : '', tg: loc(p.presence.tg) });
    if (!isHost()) {
      const hostOk = hostBotsLive();
      for (const nb of net.match.bots) {
        const st = net.botStates.get(nb.id) || { s: 0, b: '', st: 'play' };
        out.push({ id: nb.id, name: nb.name, kind: 'rbot', score: st.s, alive: hostOk && st.st === 'play', str: st.b, tg: loc(st.t) });
      }
    }
  }
  return out;
}

