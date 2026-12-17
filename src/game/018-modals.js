/* ================= Modals ================= */
const modal = $('#modal'), card = $('#card');
function openModal(html, cls = '') { card.className = 'card' + (cls ? ' ' + cls : ''); card.innerHTML = html; modal.classList.toggle('sheet', titleShown()); modal.hidden = false; }
function closeModal() { modal.hidden = true; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Title screen (the front menu) */
const titleEl = $('#title');
const titleShown = () => !titleEl.hidden;
function buildRain() {
  const L = 'wordfallthinerasoute', kinds = ['', '', 'bank', '', 'orb', 'bank'], orbs = ['clear', 'stones', 'stretch', 'speed'];
  let h = '';
  for (let i = 0; i < 22; i++) {
    const sz = 20 + Math.random() * 28, k = kinds[i % kinds.length];
    const cls = k === 'orb' ? `orb o-${orbs[i % orbs.length]}` : k;
    h += `<i class="t-tile ${cls}" style="left:${(i * 4.5 + Math.random() * 3).toFixed(1)}%;--s:${sz.toFixed(0)}px;--d:${(10 + Math.random() * 10).toFixed(1)}s;--dl:${(-Math.random() * 20).toFixed(1)}s;--r0:${(Math.random() * 40 - 20).toFixed(0)}deg;--r1:${(Math.random() * 90 - 45).toFixed(0)}deg;opacity:${(0.18 + sz / 90).toFixed(2)}">${L[Math.floor(Math.random() * L.length)]}</i>`;
  }
  $('#tRain').innerHTML = h;
}
// Home page: the live bits on the Today's drop card and the hub tiles.
function nextDropIn() {
  const now = new Date(), next = new Date(now); next.setHours(24, 0, 0, 0);
  const m = Math.max(0, Math.floor((next - now) / 60000));
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}
// The Shop tile: a still pile of things from the shop. Board themes at the back, profile icons on them, letter tiles
// in front and one tumbled on top. [id, x, y, turn] on a 260 x 160 plan that scales with the tile.
const SHOP_PILE = {
  themes: [['dive', 22, 2, -20], ['cosmos', 95, -6, 3], ['blocks', 166, 0, 17]],
  icons: [['flame', 12, 92, -16], ['crown', 52, 68, -9], ['nova', 120, 54, 7, 1], ['gem', 184, 78, 14]],
  tiles: [['ink', 'x', 50, 118, 10], ['gilt', 'q', 88, 108, -8], ['frost', 'z', 124, 117, 6], ['poster', 'w', 160, 109, -14], ['quill', 'k', 198, 120, 12], ['mint', 'a', 224, 98, -20], ['coral', 'j', 96, 82, 22]],
};
function shopPile() {
  const at = (x, y, r) => `style="--x:${x};--y:${y};--r:${r}deg"`;
  return '<span class="sp-pile" aria-hidden="true">'
    + SHOP_PILE.themes.map(([id, x, y, r]) => `<span class="sp-th sp-at" data-skin="${id}" ${at(x, y, r)}><i class="s"></i><i class="g"><b></b><b class="b"></b><b class="v"></b><b class="f"></b><b></b><b class="b"></b></i></span>`).join('')
    + SHOP_PILE.icons.map(([id, x, y, r, big]) => `<span class="sp-ic sp-at${big ? ' big' : ''}" ${at(x, y, r)}>${iconHTML(id)}</span>`).join('')
    + SHOP_PILE.tiles.map(([id, ch, x, y, r]) => `<span class="lt ls ls-${id} sp-lt sp-at" ${at(x, y, r)}>${ch}</span>`).join('')
    + '</span>';
}
// Home tiles: History (last run, runs, Wordstistics) and Shop (the pile, drawn once).
function renderHist() {
  const runs = getRuns(), last = runs[0];
  if (last) {
    // A new best beats every other run of its mode here, and the mode's record if that run has left History.
    const sc = +last.score || 0, rest = runs.slice(1).filter(r => r.variant === last.variant), rec = modeBests()[last.variant || 'classic'];
    const best = rest.length > 0 && sc > 0 && rest.every(r => (+r.score || 0) < sc) && !(rec && rec.s >= sc && rec.at !== last.at);
    $('#hbHist').innerHTML = `<span class="ha-k">${best ? '★ New best!' : 'Last run'}</span><b class="ha-big">${n0(last.score)}</b>`
      + `<span class="ha-s">${esc(MODE_NAME(last))} · ${+last.words || 0} word${+last.words === 1 ? '' : 's'}${runTag(last)}</span>`
      + `<span class="h2-chips"><span class="h2-chip"><i class="em" data-em="scroll" aria-hidden="true">📜</i> ${runs.length} run${runs.length === 1 ? '' : 's'}</span><button class="h2-chip" id="hbWords" type="button"><i class="em" data-em="book" aria-hidden="true">📊</i> Wordstistics</button></span>`;
    $('#hbWords').onclick = () => { histPane = 'words'; openPage('hist'); };
  } else $('#hbHist').innerHTML = '<span class="ha-k">No runs yet</span><span class="ha-s">Finish a game and it shows up here, with every word you scored.</span>';
  if (!$('#hbShop').firstChild) $('#hbShop').innerHTML = shopPile();
}
// Change mode tile: switch in place. Today's drop, the six modes and Ranked; a seed for your own games; Solo or VS.
// Picking a mode while on Today's drop or Ranked plays it the way you last picked (Solo or VS).
const QS_LATER = ['dig', 'blitz'];   // the newest modes: on the Change mode page, not the quick switch (yet)
const QS = ['daily', ...MODE_KEYS.slice(0, 3), 'ranked', ...MODE_KEYS.slice(3).filter(k => !QS_LATER.includes(k))];
const GM_ORDER = ['daily', 'ranked', ...MODE_KEYS, 'random'];
const QS_NAME = { daily: "Today's drop", ranked: 'Ranked', random: 'Random' };
const QS_SHORT = { daily: 'Daily', classic: 'Classic', rot: 'Rot & Thaw', puzzle: 'Puzzle', chaos: 'Chaos', amnesia: 'Amnesia', bounty: 'Bounty', dig: 'Gold Rush', blitz: 'Blitz', ranked: 'Ranked' };
function quickPick(k) {
  if (rkBusy()) { rkNope(); return; }
  if (k === 'daily' || k === 'ranked') { setPlayTab(k); return; }
  if (k === 'random') {
    randomPick = true; store.set('wordfall-random', '1');
    if (playTab === 'daily' || playTab === 'ranked') setPlayTab(playVs ? 'bot' : 'practice'); else syncVariant();
    return;
  }
  setVariant(k);
  if (playTab === 'daily' || playTab === 'ranked') setPlayTab(playVs ? 'bot' : 'practice');
}
function renderModesTile() {
  const el = $('#hbModes'); if (!el) return;
  if (!el.firstElementChild) {
    el.innerHTML = `<div class="qs-grid" role="group" aria-label="Switch mode">${QS.map(k => `<button class="qs" type="button" data-q="${k}" aria-pressed="false" title="${esc(QS_NAME[k] || MODES[k].name)}${isWip(k) ? ' · work in progress' : ''}"><i class="mi" data-i="${k}" aria-hidden="true"></i><span>${esc(QS_SHORT[k])}</span>${isWip(k) ? '<em class="qs-soon qs-wip">WIP</em>' : ''}</button>`).join('')}</div>
      ${seedField('hbSeed')}
      <div class="seg qs-way" role="group" aria-label="Play solo or multiplayer"><button type="button" data-w="solo" aria-pressed="false">Solo</button><button type="button" data-w="vs" aria-pressed="false">Multiplayer</button></div>`;
    el.querySelectorAll('.qs').forEach(b => { b.onclick = () => b.dataset.q === 'daily' ? roomGuard(() => quickPick('daily')) : quickPick(b.dataset.q); });
    el.querySelectorAll('.qs-way button').forEach(b => { b.onclick = () => {
      const vs = b.dataset.w === 'vs';
      if (vs ? playTab === 'bot' || playTab === 'online' : playTab === 'practice') return;
      if (vs) setPlayTab('bot'); else roomGuard(() => setPlayTab('practice'));
    }; });
    bindSeed(el.querySelector('.pc-seed'));
  }
  const tc = tutCard(), cur = playTab === 'daily' || playTab === 'ranked' ? playTab : pickMode;
  el.querySelectorAll('.qs').forEach(b => { const on = !tc && b.dataset.q === cur, lk = !has(b.dataset.q);
    b.setAttribute('aria-pressed', String(on)); b.classList.toggle('qlock', lk); });
  // Today's drop and Ranked choose their own seed.
  const fixed = playTab === 'daily' || playTab === 'ranked', f = el.querySelector('.pc-seed'), inp = f.querySelector('input');
  f.classList.toggle('dis', fixed); inp.disabled = fixed; f.querySelector('.ps-x').disabled = fixed;
  inp.placeholder = playTab === 'daily' ? 'Same seed for everyone today' : playTab === 'ranked' ? 'Ranked picks the seed' : 'Random seed';
  el.querySelectorAll('.qs-way button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.w === 'vs' ? playTab === 'bot' || playTab === 'online' : playTab === 'practice')));
  el.classList.toggle('daily', playTab === 'daily' && !tc);
  const tile = el.closest('.m-modes'), pc = $('#playCard');
  if (tile && pc) { tile.dataset.v = pc.dataset.v || 'classic'; tile.dataset.m = pc.dataset.m || 'daily'; }
}
function renderHome() {
  setText($('#tCountdown'), nextDropIn());
  setText($('#tcDate'), fmtDay());
  setText($('#hbDate'), fmtDay());
  const x = getStats(), today = todayStr(), y = new Date(); y.setDate(y.getDate() - 1);
  const yest = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  const streak = x.lastDaily === today || x.lastDaily === yest ? x.streak : 0;
  $('#tcDots').innerHTML = Array.from({ length: 7 }, (_, i) => `<i class="${i < streak ? 'on' : ''}"></i>`).join('');
  setText($('#tcStreak'), streak ? `${streak} day${streak === 1 ? '' : 's'}` : '0');
  setText($('#hbStreak'), String(streak));
  const w = dailyWord(today), pzDay = dailyVariant(today) === 'puzzle', wn = $('#tcWotd').parentElement.querySelector('small');
  $('#tcWotd').innerHTML = w.split('').map(ch => `<i>${ch}</i>`).join('');
  if (wn) setText(wn, pzDay ? "Today's first bonus word. Spell it for ×1.5 at the end and a wildcard." : 'Score it today for ×2 on your final score.');
  $('#pkWotd').innerHTML = w.split('').map(ch => `<i>${ch}</i>`).join('');
  const now = new Date();
  setText($('#pkDay'), String(now.getDate()).padStart(2, '0'));
  setText($('#pkMon'), now.toLocaleDateString(undefined, { month: 'short' }));
  const L = (ch, c = '') => `<i class="${c}">${ch}</i>`, E = '<i class="e"></i>';
  renderMe();
  renderQuestTile();
  renderModeBest();
  $('#pdBoard').innerHTML = [E, E, L('t', 'f'), L('h', 'f'), E, E, E, E, E, E, E, E, E, E, E, E, E, E, E, L('o'), E, E, E, E, L('r'), L('a'), E, L('e'), E, L('s'), ...w.split('').map(ch => L(ch, 'b w'))].join('');
  renderHist();
  renderModesTile();
}
setInterval(() => { if (titleShown()) setText($('#tCountdown'), nextDropIn()); }, 20000);
function showMenu(resumable, then) {
  if (game && game.tut) tutEnd();
  if (titleEl.hidden && booted) { playTransition(null, () => { showMenuNow(resumable, true); if (then) then(); }, { after: 'intro' }); return; }
  showMenuNow(resumable);
  if (then) then();
}
function showMenuNow(resumable, noIntro = false) {
  hideEnd();
  const fromGame = titleEl.hidden;
  closeModal();
  paused = true;
  { const td = todayStr(), tb = getRuns().reduce((m, x) => x.mode === 'daily' && x.day === td ? Math.max(m, cleanScore(x.score)) : m, 0);
    $('#tBest').textContent = tb ? tb.toLocaleString() : '–'; }
  renderHome();
  $('#tDay').innerHTML = String(new Date().getDate()).padStart(2, '0').split('').map(d => `<i>${d}</i>`).join('');
  syncBotSel();
  setPlayTab(playTabOk());
  drawPace();
  renderBoard();
  titleEl.hidden = false;
  $('#app').inert = true;
  document.documentElement.classList.remove('ingame');
  titleEl.scrollTop = 0;
  $('#tPlay').focus({ preventScroll: true });
  if (fromGame && !noIntro) requestAnimationFrame(() => playIntro(booted ? 'return' : 'boot'));
  // First visit: ask how much they've played once the menu is up.
  if (!prog().level) setTimeout(askLevel, booted ? 200 : 1400);
  else setTimeout(tourCheck, booted ? 300 : 1500);
  booted = true;
}
function hideTitle() { closeOv(true); titleEl.hidden = true; $('#app').inert = false; document.documentElement.classList.add('ingame'); scrollTo(0, 0); }
/* Rot & Thaw guide: a few illustrated pages. Art rows: tokens "letter:class.class", _ = empty, # = no letter, > = caption. */
const rgArt = rows => rows.map(r => r[0] === '>' ? `<div class="rg-cap">${r.slice(1)}</div>` : `<div class="rg-row">${r.split(' ').map(t => {
  const [ch, cl = ''] = t.split(':');
  return ch === '_' ? '<i class="e"></i>' : `<i class="${cl.replace(/\./g, ' ')}">${ch === '#' ? '' : ch}</i>`;
}).join('')}</div>`).join('');
// One line about each newer mode, shown as a battle in it starts.
const MODE_TIP = {
  amnesia: 'The Jelly eats a letter · fill its belly in 25s to get it back · Fog blanks score ×2',
  bounty: 'Spell the bounty words · each one claimed raises your multiplier and stones your target',
  puzzle: 'Nothing clears · long words and combos score big · bonus words ×1.5 each at the end · 5:00',
  chaos: 'A new rule takes over every 35 seconds · watch the panel above your board',
  dig: 'Words crack the rock they touch · gold 150, gems 400, TNT blasts · the rock rises, sooner each time',
  blitz: '60 seconds on the clock, running faster every 30s · every word adds time · score fast for a combo up to ×2',
};
const ROT_GUIDE = [
  { t: 'Two seasons', art: `<div class="rg-season"><span class="sum">☀ Summer<small>40s · speeds up</small></span><b>⇄</b><span class="win">❄ Blizzard<small>40s · slows down</small></span></div>`,
    p: `<p>The seasons swap every <b>40 seconds</b>. The <b>Season</b> row on the left shows which one you're in and how long is left.</p><p>Summer gets faster the longer it lasts. Blizzards slow everything down. Hazards build up half as fast as in Classic.</p>` },
  { t: 'Blizzard: ice letters', art: rgArt(['_ _ s _ _', '_ _ o _ e', 'a:ice _ n:ice.crk _ ✷:shat', '>holds · cracked · shatters']),
    p: `<p>Every piece that falls in a blizzard has at least one <b>ice letter</b>. Ice counts in words like any letter, so spell with it.</p><p>Ice is fragile: it holds <b>one</b> letter on top (it cracks). Stack a second and it <b>shatters</b> after your next drop that scores nothing; a drop that spells a word pays out first and keeps it whole.</p>` },
  { t: 'Blizzard: snow', art: rgArt(['_ _ i n _', 'c:snow a:snow t:snow s:half _', '>old letters vanish · new ones stay clear']),
    p: `<p>Letters already on the board <b>snow over</b> and are hidden completely after <b>10 seconds</b>.</p><p>Landing next to them won't uncover them. Letters you land during the blizzard stay clear until the thaw.</p>` },
  { t: 'The thaw', art: rgArt(['c a:ice t', '>☀ thaw', 'c:bank a:bank t:bank', '>❄ ×1.5']),
    p: `<p>When summer arrives the snow melts away over 10 seconds, and ice turns into ordinary letters.</p><p>Any word a thawed letter completes scores <b>×1.5</b>.</p>` },
  { t: 'Summer rot', art: rgArt(['_ _ _ k:orb _', 'c:bank.rot a:bank.rot t:bank.rot d:scorch.rotb o:scorch.rotb', '#:rub #:rub #:rub _ _', '>slow rot · fast by rot tiles · rubble']),
    p: `<p>Banked words you leave alone slowly <b>rot</b>, then crumble into <b>rubble</b> after 20 seconds.</p><p>Letters next to a <i class="rotchip"></i> <b>rot tile</b> rot <b>much faster</b> (8 seconds). Land a piece against a rotting word, or cash it in, to save it.</p>` },
  { t: '🔥 Ignite', art: rgArt(['_ f:emb i:emb _ _', '#:burn r:burn.rotb #:burn e n', '>burns joined rot · words ×3']),
    p: `<p>Score a word with a <i class="rotchip"></i> <b>rot tile</b> (every fifth piece has one) to earn <b>Ignite</b>, the only power in this mode, then press <b>F</b>. Your falling block catches fire.</p><p>Where it lands it <b>burns away any rot it touches</b>, along with all the rot and rubble joined to it. It also melts nearby ice, keeps its neighbours free of snow and rot, and any word using its letters scores <b>×3</b>.</p>` },
];
const AMNESIA_GUIDE = [
  { t: 'The Jelly', art: `<div class="rg-amn"><span>Nap<small>first 20s</small></span><span class="h">Hunger<small>1 min</small></span><span>Fog, Spit or Nap<small>1 min</small></span><span class="h">Hunger<small>1 min</small></span></div>`,
    p: `<p>A jellyfish hovers over your board. It naps for the first 20 seconds, then does something new every <b>minute</b>: <b>Hunger</b> every other minute, and <b>Fog</b>, <b>Spit</b> or <b>Nap</b> in between.</p><p>The chips over the board say what it's doing, what's next and when. Speed tops out at <b>half</b> the usual, and there are no hazards and no bonus word.</p>` },
  { t: 'Hunger', art: rgArt(['l a k e:doom', '>the letter it wants glows', 'l a k e:eat', '>eaten: hollow, spells nothing']),
    p: `<p>Twice each Hunger minute it picks a letter on your board. Its tiles glow pink for 5 seconds, then it <b>eats</b> them: they go hollow and spell nothing, and that letter stops falling.</p><p>Score points to fill its <b>belly</b> (the bar under its name) within <b>25 seconds</b> and the letter comes back. If not, it's <b>gone for good</b> and its tiles crumble. It never takes more than one vowel for good.</p>` },
  { t: 'Fog and Spit', art: rgArt(['c:blank a:blank t s', '>Fog: letters go blank', 'h #:dead t', '>Spit: dead letters']),
    p: `<p><b>Fog</b>: letters go blank 3 seconds after they land. They still spell what they did, so remember them: a word using a blank scores <b>×2</b>. They show again when the fog lifts.</p><p><b>Spit</b>: every third piece carries a <b>dead letter</b>. It lands as a stone, which crumbles when a word beside it clears.</p>` },
  { t: 'Nap', art: rgArt(['>lost for good', 'r:eat', '>fill its belly to win it back']),
    p: `<p>A nap is a breather. If it has taken a letter for good, fill its belly before it wakes and the oldest one falls again.</p><p>Everything else is Classic: bank words across and cash them in down.</p>` },
];
const BOUNTY_GUIDE = [
  { t: 'Bounty words', art: rgArt(['s:tg t:tg a:tg r:tg', '>STAR ×3 · 45s left', 'c:tg a:tg t:tg _', '>CAT ×2']),
    p: `<p>Up to <b>three bounty words</b> show above your board, each with a timer. A new one arrives a few seconds after one goes.</p><p>Spell one to claim it: across, down, or inside a longer word (STARS claims STAR).</p>` },
  { t: 'Build your multiplier', art: `<div class="rg-season col"><span class="bt1">🎯 ×1<small>to start</small></span><b>claim CAT · +0.5</b><span class="bt2">🎯 ×1.5</span><b>claim STARE · +1</b><span class="bt3">🎯 ×2.5</span></div>`,
    p: `<p>The claiming word scores <b>×2</b> (3 letters), <b>×3</b> (4) or <b>×4</b> (5).</p><p>Every claim also raises your <b>bounty multiplier</b> by 0.5 (or 1 for five letters), and it counts on every point you score after. Let a bounty run out and it drops by 0.5. Keep claiming and it gets huge.</p>` },
  { t: 'Lucky letters', art: rgArt(['s:tg t:tg a:tg r:tg', '>bounty: STAR', '_ s:fall t:fall _', '>next piece: S T']),
    p: `<p>Pieces often come <b>straight out of a bounty word</b>, so watch Next for the letters you need.</p><p>In a battle everyone gets the same bounties, and claiming one sends <b>stones</b> to your target.</p>` },
];
const PUZZLE_GUIDE = [
  { t: 'Fill the box', art: rgArt(['s:lit k:lit y:lit _ _ _', 'c:lit a:lit t:lit _ _ _', 'w:lit o:lit r:lit d:lit _ _', '>words light up and stay']),
    p: `<p>You have <b>5 minutes</b> to fill a box: <b>Small 8×8</b>, <b>Medium 10×10</b> or <b>Large 12×12</b> (pick it with − and + where the speed usually is). The smaller the box, the bigger your points multiplier: <b>×8</b>, <b>×6</b> or <b>×4</b>. Medium and Large start with <b>stones</b> (about 15% of the box, on the floor or hanging in the air), <b>gem squares</b> and <b>moss</b>; Small gets just a few. Tiles fall at <b>Slow</b> and never speed up, and <b>nothing ever clears</b>: every word you make lights up, scores, and stays put.</p><p>The game ends when the clock runs out or no tile can be placed. You get a warning with a minute to go.</p>` },
  { t: 'Long words and combos', art: rgArt(['_ c:lit _ _ _', 'h:lit a:lit.x t:lit _ _', '_ r:lit _ _ _', '>HAT and CAR in one drop · combo']),
    p: `<p>Words count <b>across and down</b>, and longer ones are worth far more: <b>30, 80, 180, 350, 600 and 1,000</b> for 3 to 8 letters, times your box's multiplier.</p><p>Every lit word a new word crosses adds <b>+50%</b>, and every extra word from the <b>same drop</b> adds <b>+50%</b> to all of them. Build it like a crossword.</p>` },
  { t: 'Stones', art: rgArt(['_ _ _ #:rock _', 'c:lit a:lit t:lit #:rock _', '_ _ #:rock #:rock _', '>CAT is built against a stone · +50%']),
    p: `<p>The <b>Medium</b> and <b>Large</b> boxes start with <b>stones</b>, about 15% of the box: towers up from the floor and structures hanging in the air (never in the top three rows). They never move or break, and a word can't run through one.</p><p>Build up against them: a word with a letter touching a stone scores <b>+50%</b> for each stone it touches, on top of crossings and combos. The stone flashes gold when it counts.</p>` },
  { t: 'Gems and moss', art: rgArt(['_ _ ×2:gem.g2 _ _', '#:mossc #:mossc _ _ ×3:gem.g3', '#:rock #:mossc _ _ _', '>gems multiply a word · moss spreads']),
    p: `<p><b>Gem squares</b> start in the box. A word with a letter on one scores <b>×2</b>, or <b>×3</b> on a gold one, and two gems in one word multiply together. They're empty squares, so you have to get a letter onto them.</p><p><b>Moss</b> spreads. Every moss block grows a new one into an empty square around it every <b>30 seconds</b>, and the new moss spreads too. Moss starts in the bottom half of the box. A moss block wobbles just before it spreads. Words stop at moss, and it can cover a gem. Fill every square around a moss block and it can't spread at all.</p>` },
  { t: 'Wildcards, holds and bonus words', art: rgArt(['★:wild a t _ _', '>★ becomes the best letter', 'd:lit.ban o:lit.ban g:lit.ban _ _', '>battles: taken words score 90%']),
    p: `<p>No power letters fall. You start with <b>3, 4 or 5 wildcards</b> (F), by box size, and can have up to <b>5</b>: each turns your piece into one <b>★</b> tile that becomes the best letter where it lands. <b>Hold</b> keeps up to <b>2</b> pieces.</p><p>The <b>bonus word</b> starts at 4 letters and each one after is a letter longer, up to 8. It counts inside a longer word too: SEALS gets SEAL. Each one you spell gives you a <b>wildcard back</b> and multiplies your <b>final score by 1.5</b>, worked out at the end. In a battle, whoever spells a word first takes it: it lights up red for everyone else and scores them 10% less.</p>` },
];
const CHAOS_GUIDE = [
  { t: 'The rules change', art: `<div class="rg-season"><span class="calm">Normal<small>10s</small></span><b>⇄</b><span class="chaos">🌀 Chaos<small>25s</small></span></div>`,
    p: `<p>Every <b>35 seconds</b> a new rule takes over for <b>25 seconds</b>. The panel above your board names it and counts it down, and the board warns you 5 seconds before the next one.</p><p>Hazards build up half as fast as in Classic.</p>` },
  { t: 'Board shakers', art: rgArt(['_ 💣:bomb _ _ _', '>💣 blasts the tiles around it', 't:bank a:bank c:bank _ _', '>↩ TAC counts as CAT']),
    p: `<p><b>⇆ Tilt:</b> after every drop the tiles slide to one side, then fall.<br><b>💣 Bombs:</b> every other piece blasts the tiles around where it lands.<br><b>↩ Backwards:</b> words count read right to left (and bottom to top) too.<br><b>🪨 Rockslide:</b> two stones tumble in every 6 seconds.</p>` },
  { t: 'Piece twisters', art: rgArt(['★:wild a t _ _', '>★ becomes the best letter', 'g:giant i:giant a:giant n:giant _', '>🧱 Giants: big pieces']),
    p: `<p><b>★ Wildcards:</b> every other piece has a ★ that turns into whichever letter makes the best word where it lands.<br><b>🧱 Giants:</b> every piece has three or four letters.<br><b>🏜 Vowel drought:</b> no A, E, I, O or U fall.<br><b>⚡ Hyper:</b> drops fall twice as fast, words score ×2.<br><b>⭐ Jackpot:</b> every word scores ×3.</p>` },
];
const DIG_GUIDE = [
  { t: 'Dig for gold', art: rgArt(['_ c:bank a:bank t:bank _', '#:dg #:dg.ck #:dg.au #:dg #:dg.hd', '>words crack the rock they touch']),
    p: `<p>The board starts with <b>four layers of rock</b>. Every word you score hits the rock touching its letters: below, above or beside them.</p><p><b>Soft rock</b> breaks straight away, and anything above it falls into the gap. That can spell new words for a <b>chain</b>. <b>Hard rock</b> is darker, with bands: the first hit cracks it, the second breaks it.</p>` },
  { t: 'Gold, gems and TNT', art: rgArt(['#:dg.au #:dg #:dg.gm #:dg #:dg.tn', '>gold 150 · gem 400 · TNT blasts']),
    p: `<p>Break <b>gold</b> for <b>150</b> points and a <b>gem</b> for <b>400</b>, times your points multiplier. Deeper rock holds the same riches but more of it is hard.</p><p><b>TNT</b> blasts all the rock around it, and anything the blast breaks pays out too, other TNT included. Find one next to a gem and you're rich.</p>` },
  { t: 'The rock rises', art: rgArt(['_ _ s _ _', 'h:bank o:bank t:bank _ _', '#:dg #:dg.hd #:dg #:dg.au #:dg', '#:dg.hd #:dg #:dg.tn #:dg #:dg.hd', '>a new layer, sooner each time']),
    p: `<p>After <b>25 seconds</b> a new layer of rock pushes up from below, and everything on your board moves up a row. Each layer after comes <b>a second sooner</b>, down to one every 12 seconds. The floor glows and the board counts down <b>5 seconds</b> before each one.</p><p>If anything is pushed off the top, you're <b>buried</b> and the game is over. Keep digging to stay ahead of it.</p>` },
  { t: 'Clear, battles and no hazards', art: rgArt(['r e s:pw.clr t _', '>Clear digs out the bottom row', '#:dg.au #:dg #:dg #:dg.gm #:dg']),
    p: `<p><b>Clear</b> wipes your bottom row, and any gold or gems in it pay out as it goes. There are no hazards in Gold Rush: the rock is the hazard.</p><p>In a battle everyone digs through the <b>same rock</b>, and the stones your rivals send land as soft rock, so dig through those too.</p>` },
];
const BLITZ_GUIDE = [
  { t: 'Beat the clock', art: `<div class="rg-season"><span class="bz1">60s<small>to start</small></span><b>every word adds time</b><span class="bz2">90s<small>at most</small></span></div>`,
    p: `<p>The clock starts at <b>60 seconds</b> and never stops, and every <b>30 seconds</b> it runs 10% faster (up to twice as fast). When it reaches zero, your game is over.</p><p>Every word adds time: <b>1.5 seconds</b> for three letters, <b>2.5</b> for four, <b>3.5</b> for five and <b>6</b> for a full row. A word down adds <b>1.5 seconds</b> for each word it cashes in. The clock holds 90 seconds at most.</p>` },
  { t: 'Clock tiles', art: rgArt(['_ _ _ _ _', 'r u s:tmt h _', '>use the clock tile in a word: +4s']),
    p: `<p><b>Every fourth piece</b> has a <b>clock tile</b>, marked with a small green stopwatch. Use it in a word for <b>4 more seconds</b>.</p><p>Time is points too: the longer your clock lasts, the more words you get to score.</p>` },
  { t: 'Keep the combo', art: `<div class="rg-season col"><span class="bz1">×1<small>your first word</small></span><b>score again within 6s</b><span class="bz2">×1.2</span><b>and again</b><span class="bz3">×1.4 … ×2</span></div>`,
    p: `<p>Score again within <b>6 seconds</b> and your combo goes up: the next word scores <b>×1.2</b>, then <b>×1.4</b>, all the way to <b>×2</b>. Wait too long and it drops back to ×1.</p><p>The panel above your board shows the clock, how full it is and your combo, with a bar that runs down until the combo ends.</p>` },
  { t: 'Freeze', art: rgArt(['_ _ _ _ _', 'f:pw.frz r o _ _', '>Freeze stops the clock for 6s']),
    p: `<p>Glowing letters in Blitz give <b>Clear</b> or <b>Freeze</b>. Press <b>F</b> and Freeze stops the clock for <b>6 seconds</b>, so save it for when time runs low.</p><p>There are no hazards in Blitz: the clock is the danger. In a battle, run out of time and you're out.</p>` },
];
// Every mode with a guide. The first time you play one, its guide opens first.
const MODE_GUIDES = { rot: ROT_GUIDE, amnesia: AMNESIA_GUIDE, bounty: BOUNTY_GUIDE, puzzle: PUZZLE_GUIDE, chaos: CHAOS_GUIDE, dig: DIG_GUIDE, blitz: BLITZ_GUIDE };
function showModeGuide(mk, done) {
  const G = MODE_GUIDES[mk] || ROT_GUIDE, M = MODES[mk] || MODES.rot;
  let i = 0;
  const n = G.length;
  const draw = () => {
    const g = G[i];
    openModal(`<h2 class="rg-h"><i class="mi" data-i="${MODES[mk] ? mk : 'rot'}" aria-hidden="true"></i> ${esc(M.name)} <span class="rg-n">${i + 1} / ${n}</span></h2>
      <div class="rg-page"><div class="rg-art" aria-hidden="true">${g.art}</div><div class="rg-txt"><h3>${g.t}</h3>${g.p}</div></div>
      <div class="rg-steps">${G.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="btnrow"><button class="btn ghostb" id="rgBack" type="button"${i ? '' : ' disabled'}>Back</button><button class="btn" id="rgNext" type="button">${i < n - 1 ? 'Next' : 'Got it'}</button></div>`, 'rguide');
    $('#rgBack').onclick = () => { i--; draw(); };
    $('#rgNext').onclick = () => { if (i < n - 1) { i++; draw(); } else (done || closeModal)(); };
    $('#rgNext').focus();
  };
  draw();
}
/* Beginner guide: the same illustrated pager as the Rot & Thaw guide, for the core game. */
const TUTORIAL = [
  { t: 'Letters fall in pairs', art: rgArt(['_ t:fall h:fall _ _', '_ _ ↓:arw _ _', '_ _ _ _ _', 'c a _ _ _', '>↑ rotates · Z swaps the two letters']),
    p: `<p>Pieces are common letter pairs like <b>TH</b>, <b>ER</b> and <b>IN</b>, with the odd three-letter L.</p><p>Move with <b>← →</b>, rotate with <b>↑</b>, swap the letters with <b>Z</b> and drop with <b>Space</b>. On a phone, swipe on the board to move and tap it to rotate, or use the buttons.</p>` },
  { t: 'Spell across to bank', art: rgArt(['c a t _ _', '>3–5 letters in a row', 'c:bank a:bank t:bank _ _', '>turn gold and bank']),
    p: `<p>Line up a real word of <b>3 to 5 letters</b> across and it turns <b>gold</b>. Gold words are banked: they stay on the board, waiting to be cashed in.</p><p>Fill a whole row of <b>six</b> letters with a word and it scores <b>600</b> and clears.</p>` },
  { t: 'Cash in down', art: rgArt(['h:bank a:bank.dn t:bank', '_ r:dn _', 'f:bank e:bank.dn w:bank', '>ARE down crosses HAT + FEW · ×2']),
    p: `<p>Spell a word <b>down</b> through your gold words to cash them all in at once.</p><p>Points are <b>multiplied by how many gold words</b> the down word crosses, so build a few before you cash in.</p>` },
  { t: 'Glowing letters', art: rgArt(['_ _ _ _ _', 'r e s:pw.clr t _', '>⌫ Clear · 🔀 Scramble', 'm:pw.scr a p _ _']),
    p: `<p><b>Every fifth piece</b> has a glowing letter. Score a word using it to earn its power, then press <b>F</b> to use it.</p><p><span class="orbkey o-clear">⌫</span> Clear wipes your bottom row. <span class="orbkey o-scramble">🔀</span> Scramble shuffles the letters where your piece will land. Powers need <b>3 seconds</b> to cool down.</p>` },
  { t: 'It speeds up', art: rgArt(['_ _ _ _ _', '#:stone _ _ #:stone _', 'b:bank e:bank d:bank #:stone o', 'w i n:bank d:bank s:bank', '>stones land · the clock speeds up']),
    p: `<p>Every <b>10 blocks</b> the game gets faster and words score more. Hazards like <b>stones</b> drop in too: score any word while they wait in the meter to block them.</p><p>If the stack reaches the top, your run ends.</p>` },
  { t: 'Bonus word and modes', art: rgArt(['c:gold r:gold a:gold n:gold e:gold', '>⭐ word of the day · score ×2']),
    p: `<p>Every game has a six-letter <b>⭐ word of the day</b>, shown above your board. Spell it across (it fills the whole row) or down and your <b>final score doubles</b>.</p><p>Pick <b>Today's drop</b>, <b>Practice</b> or <b>Vs bots</b> in the Play card, or race friends in <b>Online</b>. Try <b>❄ Rot &amp; Thaw</b> for seasons, ice and rot.</p>` },
];
const HOWTO_HTML = `
    <ol>
      <li><b>Pieces are common letter pairs</b> like TH, ER and IN, with the odd three-letter L. Rotate to flip them, or press Z to swap the letters.</li>
      <li><b>3–5 letters across</b> bank a gold word. <b>A full row of six</b> scores 600 and clears.</li>
      <li><b>A word down</b> through gold words cashes them all in, multiplied by how many it crossed.</li>
      <li><b>Every fifth piece has a glowing letter.</b> Score a word with it:
        <span class="orbkey o-clear">⌫</span> earns a Clear that wipes your bottom row (no points), and <span class="orbkey o-scramble">🔀</span> earns a Scramble that shuffles the 3×3 patch where your piece is about to land (dashed outline), hunting for new words. You hold one power at a time: press <b>F</b> (or <b>1</b>) to use it. After using a power, the next one needs a <b>3 second</b> cooldown. In versus, every power letter you score also fires an attack at your target, taking turns:
        <span class="orbkey o-stretch">⇲</span> their next piece grows one hard letter, <span class="orbkey o-stones">▦</span> 1–4 stones land on them (bigger words, more stones), <span class="orbkey o-speed">⚡</span> their drops speed up for 12s. Attacks go to your <b>target</b>: the leader, unless you switch (press <b>T</b> or use the Target buttons) to whoever is attacking you, whoever is closest to topping out, or someone at random. Click a board to lock on to that player. Knock someone out (they top out within 15 seconds of your hit) to earn a <b>KO badge</b>: each one adds a stone to your stone attacks, up to +2. Send emotes with the buttons beside your board or keys 5 to 0. Stones crumble when a word clears next to them.</li>
      <li><b>Pick a speed on the play card with − and +.</b> All three climb to the same top speed. <b>Slow</b> starts at half speed and eases in, <b>Normal</b> is the classic game, and <b>Fast</b> starts at double speed. Points get a bonus for the speed you pick: Slow ×0.8, Normal ×1, Fast ×1.25.</li>
      <li><b>Every 10 blocks you place, the game gets 1.25× faster</b> (Slow’s first three speed-ups take 20), up to about ×9.3. Once you’re past Normal’s starting speed, <b>word points go up</b> with each speed-up, up to 3 times as much at the top. The Speed and Points chips under your score show where you are.</li>
      <li><b>Incoming attacks queue in the meter</b> beside your board: the first lands after 3 seconds, the rest one by one after it. Score any word to block them: bigger words block more.</li>
      <li><b>Big plays fight back:</b> a full row, or a word down through 3 or more words, sends stones to your target. In versus, <b>clears fire attacks</b> in turn too: a word down through 1 or 2 gold words fires 1 attack, through 3 fires 2, and through 4 or more fires 3. A full row fires 2, two full rows at once fire 6, and three or more fire 12. Each clear in a chain counts again, so a chain of two words down through 3 gold words each fires 4. In battles, <b>long words hit hardest</b>: 5 letters score ×1.5 and send a stone, 6 or more (down) score ×2 and send two.</li>
      <li><b>Battles</b> pit you against 1 to 16 bots, or friends online. <b>Highest score wins.</b> Topping out ends your run, so staying alive gives you more time to score. Battles run 5 minutes on a countdown, and the speed climbs every 30 seconds for everyone, up to ×9.8. For the first minute attacks land at half strength and give you 8 seconds to block them; from 1:00 (mid game) they’re full strength with 5 seconds, and stretched pieces carry a power letter. From 3:00 (end game) layers of bedrock form under everyone (no word breaks it, Clear can’t lift it): at 3:00, 3:40 and 4:20, and a fourth as <b>overtime</b> starts at 5:00, when the speed jumps to ×12 until the match is decided. There are no hazards of their own: every attack comes from another player. Your board flashes red when the stack nears the top. Knocked out? Click any board to watch it.</li>
      <li><b>⭐ Word of the day:</b> every game shows a six-letter bonus word above the board (Today's drop shares one word for everyone; practice and battles roll a random one). Spell it across (it fills the whole row, so it clears too) or down and your <b>final score doubles</b>.</li>
      <li><b>History</b> on the menu keeps your last 50 games with their stats (Runs) and every word you've ever scored (Wordstistics).</li>
      <li><b>Unlock themes</b> by winning battles, keeping a daily streak and setting big scores.</li>
      <li><b>Amnesia:</b> a jellyfish hovers over the board and does something new every minute. <b>Hunger</b> (every other minute): it eats a letter twice; the letter's tiles go hollow and it stops falling, and filling its belly with points within 25 seconds brings it back, or it's gone for good (one vowel at most). <b>Fog</b>: letters go blank 3 seconds after they land, and a word using a blank scores <b>×2</b>. <b>Spit</b>: every third piece carries a dead letter that lands as a stone. <b>Nap</b>: a breather, and filling its belly wins back the oldest lost letter. Speed tops out at half the usual; no hazards and no word of the day.</li>
      <li><b>🎯 Bounty:</b> up to three bounty words show above the board, each with a 45s timer. Spell one (it can sit inside a longer word) to claim it: that word scores ×2 to ×4, and your <b>bounty multiplier</b> on every point goes up by 0.5 (1 for five letters). A bounty that gets away takes 0.5 off. In battles, claiming one sends stones to the leader.</li>
      <li><b>🧩 Puzzle Box:</b> 5 minutes in a Small 8×8, Medium 10×10 or Large 12×12 box (points ×8, ×6 or ×4; Medium and Large start with stones, about 15% of the box, on the floor or hanging in the air, that never move, and a word built against one scores +50%; there are also gem squares, where a word scores ×2 or ×3 on a gold one, and moss blocks that grow new moss into an empty square around them every 30 seconds, and the new moss spreads too; Small gets fewer of each), always at Slow speed, with no hazards, no power letters and nothing clearing. Every new word across or down lights up, scores and stays: 30, 80, 180, 350, 600 and 1,000 points for 3 to 8 letters, +50% for each lit word it crosses, and +50% on every word for each extra word from the same drop. You start with 3, 4 or 5 wildcards by box size and can have up to 5 (your piece becomes a ★ tile that turns into the best letter), and can hold 2 pieces. Each bonus word you spell (on its own or inside a longer word) gives a wildcard back and multiplies your final score by 1.5 at the end; the first has 4 letters and each one after is a letter longer, up to 8. On Today's drop the date picks the box size, the same for everyone. A warning sounds at one minute left. Battles have no attacks: same tiles, and each word scores once, for whoever spells it first; after that it lights up red for everyone else.</li>
      <li><b>🌀 Chaos Carnage:</b> every 35 seconds a rule takes over for 25: Tilt, Bombs, Backwards, Wildcards, Giants, Vowel drought, Hyper, Jackpot or Rockslide. The panel above the board shows it, and a chip warns you 5 seconds ahead. Hazards build half as fast.</li>
      <li><b>Gold Rush:</b> the board starts with four layers of rock, and every word you score hits the rock touching its letters. Soft rock breaks (anything above falls in, which can set off a chain), hard rock cracks first, gold pays 150, gems 400, and TNT blasts all the rock around it. A new layer pushes up after 25 seconds, then a second sooner each time (down to every 12): anything pushed off the top buries you. Clear pays out the ore in your bottom row. No hazards.</li>
      <li><b>Blitz:</b> a clock starts at 60 seconds and runs down, 10% faster every 30 seconds. Words add time (1.5 to 3.5 seconds across, 6 for a full row, 1.5 for each word a cash-in crosses), clock tiles on every fourth piece add 4, and the Freeze power stops the clock for 6. Score again within 6 seconds to build a combo up to ×2. When the clock reaches zero the game is over. No hazards.</li>
      <li><b>❄ Rot &amp; Thaw mode</b> (pick it on the menu for Practice, Vs bots or Online; Today's drop sometimes rolls it): the seasons turn every 40s. <b>Blizzards</b> slow the drops, put a fragile <b>ice letter</b> in every piece (it spells words like any letter and holds one letter on top; with a second, it shatters after a drop that scores nothing) and snow over the letters already on the board. <b>Summer</b> speeds up and <b>rots</b> banked words into rubble, fastest next to the burning red <i class="rotchip"></i> <b>rot tiles</b>. Score a word with a rot tile to earn 🔥 <b>Ignite</b>, the only power: the ignited block burns away rot it touches, melts ice, and its words score <b>×3</b>. The <b>Tutorial</b> button on the menu walks you through it.</li>
      <li><b>Shop:</b> pick up letter skins (free for now) and choose a look for each letter in Inventory. Words you line up still turn gold and power-up letters still glow, so the board stays easy to read.</li>
      <li><b>Playing solo, a hazard joins the meter every 10 blocks</b>, cycling through the same three: a stretched piece, stones, then 12s of fast drops. <b>They ramp up:</b> from block 40 they come every 7 blocks with 3 stones, from 80 every 5, and from 120 every 4 with 4 stones. The Hazards panel counts down to the next one.</li>
      <li><b>Pieces lock quickly once they touch down:</b> you get a few moves or turns on the ground, then it sticks.</li>
    </ol>
    <div class="example">
      <div class="ex"><i class="v">C</i><i>A</i><i>T</i><i class="v">O</i><i>R</i><i>E</i><i class="v">W</i><i>E</i><i>B</i></div>
      <p>CAT, ORE and WEB are banked. COW reading down through all three clears the lot at ×3.</p>
    </div>
    <p class="keys"><kbd>←</kbd><kbd>→</kbd> move &nbsp;<kbd>↑</kbd> rotate &nbsp;<kbd>Z</kbd> swap &nbsp;<kbd>↓</kbd> soft drop &nbsp;<kbd>Space</kbd> hard drop &nbsp;<kbd>F</kbd> use power &nbsp;<kbd>C</kbd> hold &nbsp;<kbd>M</kbd> music &nbsp;<kbd>P</kbd> pause</p>`;
// The Play now card: pick Today's drop, Practice or Vs bots, then one button starts it.
// Play box parts stay in the layout when switched off, so the box never changes size.
function setOff(el, off) { el.classList.toggle('off', off); el.inert = off; el.setAttribute('aria-hidden', String(off)); }
function setPlayTab(m) {
  if (rkBusy() && m !== 'ranked') { rkNope(); m = 'ranked'; }
  playTab = PLAY_MODES.includes(m) ? m : 'daily';
  store.set('wordfall-playtab', playTab);
  if (playTab === 'practice' || playTab === 'bot' || playTab === 'online') { playVs = playTab !== 'practice'; store.set('wordfall-vs', playVs ? '1' : '0'); }
  // New and intermediate players see the Tutorial card in its place until they've done it.
  const pc = $('#playCard'), cur = tutCard() ? 'tut' : playTab;
  pc.dataset.m = cur;
  pc.querySelectorAll('.pc-pane').forEach(p => setOff(p, p.dataset.p !== cur));
  setOff($('#pcMode'), cur === 'daily' || cur === 'tut');
  setOff($('#pcDaily'), cur !== 'daily');
  syncVariant();
}
// The Versus card's room panel: play with friends. Open a room, invite friends (from the friends list), join with a
// code, and see who's in. Play then starts the match for everyone in the room, with the card's bots added.
// (The play card first draws before the online code has started, so these check it's there.)
const netUp = () => { try { return !!net; } catch (e) { return false; } };
const roomOthers = () => netUp() && net.r ? roomPeers().filter(p => !p.sameTab && p.presence.st !== 'play') : [];
function onlineState(join) {
  if (onlineForce && net.ready && net.lobby) return { ok: true };
  if (!has('online') && !join) return { why: 'Playing with friends opens when you claim a Duel win in Mastery.', act: ['quest', 'See Mastery'] };
  if (!net.ready) return { why: 'Connecting…' };
  if (!net.lobby) return { why: window.claude ? 'Playing with friends needs you signed in to claude.ai, with access to this page.' : webOff() ? 'Can’t reach the server right now.' : "This copy can't host online rooms." };
  if (!window.claude && (!acct.ready || !acct.user || !acctName())) return !acct.ready ? { why: 'Checking your account…' } : { why: acct.user ? 'Pick a username to play with friends.' : 'Sign in to play with friends.', act: ['sign', acct.user ? 'Pick a username' : 'Sign in'] };
  if (!net.nick) return { why: 'Pick a username so friends know who you are.', act: ['sign', 'Pick a username'] };
  return { ok: true };
}
let vrMsg = '';
const vrNote = t => { vrMsg = t; const n = $('#vrMsg'); if (n) setText(n, t); };
let onlineForce = false;   // local test hook only
async function roomOpen(code) {
  if (rkBusy()) { rkNope(); return false; }
  const st = onlineState(!!code);
  if (!st.ok) { vrNote(st.why); return false; }
  if (net.r) return true;
  try { await joinRoom(net.nick, String(code || randCode()).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6)); vrNote(''); return true; }
  catch (e) { vrNote(e && e.code === 'not_permitted' ? "This account can't join rooms on this page." : "Couldn't open a room right now. Try again in a moment."); return false; }
  finally { roomChanged(); }
}
// Start the room's match: everyone in the room who isn't mid-game, plus the bots. Returns an error to show, or ''.
async function roomStart(nBots) {
  if (!isRoomHost()) { const h = roomHost(); return `Only the host${h ? `, ${peerNick(h)},` : ''} can start the match.`; }
  const ids = roomPeers().filter(p => p.presence.st !== 'play').map(p => p.peer);
  if (ids.length < (nBots ? 1 : 2)) return 'Waiting for at least one more player.';
  const names = shuffled(BOT_NAMES);
  const bots = Array.from({ length: clampBots(nBots, 0) }, (_, i) => ({ id: 'bot-' + i, name: names[i], level: botLevel }));
  try { await net.r.emit('start', { seed: runSeed() ? pickSeed() : (Math.random() * 2 ** 31) | 0, mid: (Math.random() * 2 ** 31) | 0, sw: runSeed(), ids, host: net.myPeer, bots, variant, pz: pzSize, pace: paceOk(pace) }); return ''; }
  catch (e) { return e && e.code === 'not_permitted' ? "Your access can't start matches. Ask the owner to share the page with edit access." : "Couldn't start. Try again."; }
}
// The room's host: whoever has been in it longest (the one who opened it, until they leave).
function roomHost() {
  const ps = roomPeers(); if (!ps.length) return null;
  return ps.slice().sort((a, b) => ((+a.presence.j || 9e15) - (+b.presence.j || 9e15)) || (a.peer < b.peer ? -1 : 1))[0];
}
const isRoomHost = () => { const h = netUp() && net.r ? roomHost() : null; return !!h && h.sameTab; };
const roomV = () => randomPick ? 'random' : variant;
const roomVName = v => v === 'random' ? 'Random' : MODES[v] ? MODES[v].name : 'Classic';
// The host's Start: before the room's first match everyone gets a five-second countdown (topic 'pre'); after
// that, matches start straight away.
const ROOM_COUNT = 5;
let roomCount = null, roomCountBots = 0;
async function roomGo(nBots) {
  if (!isRoomHost()) { showLobby(); return; }
  if (net.played) { const err = await roomStart(nBots); if (err) { vrNote(err); if ($('#lMsg')) setText($('#lMsg'), err); } return; }
  if (roomCount) return;
  roomCountBots = nBots;
  try { await net.r.emit('pre', { id: (Math.random() * 2 ** 31) | 0, by: net.nick, v: roomV(), n: ROOM_COUNT }); }
  catch (e) { roomCountEnd(); vrNote(e && e.code === 'not_permitted' ? "Your access can't start matches." : "Couldn't start. Try again."); }
}
function onRoomPre(msg) {
  const d = msg.data || {};
  if (typeof d.id !== 'number') return;
  if (d.cancel) { if (roomCount && roomCount.id === d.id) { roomCountEnd(); if (!msg.sameTab) vrNote('The host stopped the countdown.'); } return; }
  if (!titleShown() || (roomCount && roomCount.mine)) return;
  const by = msg.sameTab ? net.nick : cleanNick(d.by) || peerNick(net.peers.find(p => p.peer === msg.peer));
  roomCountShow(d.id, typeof d.v === 'string' ? d.v : 'classic', by, msg.sameTab);
}
function roomCountShow(id, v, by, mine) {
  roomCountEnd();
  const rc = roomCount = { id, mine, end: performance.now() + ROOM_COUNT * 1000, shown: -1, fired: false, iv: 0 };
  const people = roomOthers().length + 1, bots = mine ? roomCountBots : 0;
  openModal(`<h2 class="rc-h">${mine ? 'Starting the match' : `${esc(by)} is starting the match`}</h2>
    <div class="rc-n" id="rcN" aria-live="polite">${ROOM_COUNT}</div>
    <p class="rc-sub">${esc(roomVName(v))} · ${people} player${people === 1 ? '' : 's'}${bots ? ` + ${bots} bot${bots === 1 ? '' : 's'}` : ''}</p>
    <div class="btnrow"><button class="btn ghostb" id="rcX" type="button">${mine ? 'Cancel' : 'Leave room'}</button></div>`, 'rcount');
  card.style.setProperty('--mc', v === 'random' ? '#ff7ad9' : modeCol(MODES[v] ? v : 'classic'));
  $('#rcX').onclick = () => { if (mine) roomCountCancel(); else { roomCountEnd(); roomLeave(false).then(() => { roomChanged(); if (curPage === 'online') renderPage(); }); } };
  $('#rcX').focus({ preventScroll: true });
  const tick = () => {
    if (roomCount !== rc) return;
    // Closed some other way (Escape): the host's closing cancels it for everyone.
    if (modal.hidden || !card.classList.contains('rcount')) { if (mine) roomCountCancel(); else roomCountEnd(); return; }
    const left = rc.end - performance.now(), n = Math.max(0, Math.ceil(left / 1000));
    if (n !== rc.shown) { rc.shown = n; const el = $('#rcN'); if (el) { el.textContent = n ? String(n) : 'GO'; el.classList.remove('beat'); void el.offsetWidth; el.classList.add('beat'); } }
    if (left <= 0 && !rc.fired) { rc.fired = true; if (mine) roomStart(roomCountBots).then(err => { if (err && roomCount === rc) { roomCountCancel(); vrNote(err); } }); }
    if (left < -5000) { roomCountEnd(); vrNote("The match didn't start. Ask the host to try again."); }
  };
  rc.iv = setInterval(tick, 100); tick();
  syncPlayLabel();
}
function roomCountEnd() {
  if (!roomCount) return;
  clearInterval(roomCount.iv); roomCount = null;
  if (!modal.hidden && card.classList.contains('rcount')) closeModal();
  if (titleShown()) syncPlayLabel();
}
function roomCountCancel() { const rc = roomCount; roomCountEnd(); if (rc && net.r) net.r.emit('pre', { id: rc.id, cancel: true }).catch(() => {}); }
// Leaving: the host with others in the room closes it for everyone (topic 'room', kind 'disband').
async function roomLeave(disband) {
  if (net.r && disband && isRoomHost() && roomPeers().length > 1) await net.r.emit('room', { kind: 'disband', by: net.nick }).catch(() => {});
  await leaveRoom(); vrNote('');
}
function onRoomMsg(msg) {
  const d = msg.data || {};
  if (msg.sameTab || d.kind !== 'disband') return;
  const h = roomHost(); if (h && h.peer !== msg.peer) return;
  if (game && game.mode === 'online' && !game.over && game.me.phase !== 'over') return;   // finish the match first
  const who = cleanNick(d.by) || 'The host';
  roomCountEnd();
  leaveRoom().then(() => { vrNote(`${who} closed the room.`); toast(`${who} closed the room`, ''); if (curPage === 'online') renderPage(); });
}
// Switching to Solo or Today's drop while in a room asks first; yes leaves (the host's room closes for everyone).
function roomGuard(go) {
  if (!netUp() || !net.r) { go(); return; }
  const host = isRoomHost() && roomPeers().length > 1, C = esc(net.code.toUpperCase());
  openModal(`<h2>${host ? 'Close your room?' : 'Leave the room?'}</h2>
    <p>${host ? `You're the host of room <b>${C}</b>. Playing solo closes it for everyone in it.` : `You're in room <b>${C}</b>. Playing solo takes you out of it.`}</p>
    <div class="btnrow"><button class="btn quitb" id="rgYes" type="button">${host ? 'Close room' : 'Leave room'}</button><button class="btn ghostb" id="rgNo" type="button">Stay in the room</button></div>`);
  $('#rgNo').onclick = () => closeModal();
  $('#rgYes').onclick = async () => { closeModal(); await roomLeave(true); go(); roomChanged(); };
  $('#rgNo').focus({ preventScroll: true });
}
// Room chat: messages to whoever is in the room, sent over the room itself. Nothing is stored, so they're gone
// once you leave; the newest 60 are kept.
const ROOM_CHAT_GAP = 1000;
function onRoomChat(msg) {
  const d = msg.data || {}, b = cleanMsg(d.b);
  if (!b) return;
  const p = net.peers.find(x => x.peer === msg.peer);
  net.chat.push({ me: msg.sameTab, peer: msg.peer, name: msg.sameTab ? net.nick : cleanNick(d.n) || peerNick(p), ic: msg.sameTab ? myIcon : ICON_BY[d.ic] ? d.ic : 'tile', b, t: Date.now() });
  if (net.chat.length > 60) net.chat.shift();
  const seen = ($('#rcList') && curPage === 'online') || (chat.open && chat.tab === 'room');
  if (!msg.sameTab && !seen) net.chatUnread = (net.chatUnread || 0) + 1;
  roomChatDraw();
}
async function roomChatSend(v) {
  const b = cleanMsg(v);
  if (!b || !net.r) return false;
  const now = Date.now();
  if (now - (net.chatAt || 0) < ROOM_CHAT_GAP) { rcNote('One message a second, please.'); return false; }
  net.chatAt = now;
  try { await net.r.emit('chat', { b, n: net.nick, ic: myIcon }); rcNote(''); return true; }
  catch { net.chatAt = 0; rcNote("That message didn't send. Try again."); return false; }
}
function rcNote(t) { const n = $('#rcNote'); if (n) setText(n, t); if (chat.tab === 'room') chatNote(t); }
function roomMsgs(list) {
  const near = list.scrollHeight - list.scrollTop - list.clientHeight < 60;
  list.textContent = '';
  if (!net.chat.length) { const li = document.createElement('li'); li.className = 'hc-empty'; li.textContent = 'No messages yet. Only players in this room see what you write here.'; list.appendChild(li); return; }
  let prev = null;
  for (const m of net.chat) {
    const li = document.createElement('li');
    li.className = 'hc-m' + (m.me ? ' me' : '') + (prev && prev.peer === m.peer && m.t - prev.t < 300000 ? ' cont' : '');
    const av = document.createElement('span'); av.className = 'hc-av'; av.innerHTML = iconHTML(m.ic || 'tile');
    const mb = document.createElement('div'); mb.className = 'hc-mb';
    const mh = document.createElement('span'); mh.className = 'hc-mh';
    const nm = document.createElement('b'); nm.textContent = m.name || 'Player';
    const tm = document.createElement('time'); tm.dateTime = new Date(m.t).toISOString(); tm.textContent = chatAgo(m.t);
    mh.append(nm, tm);
    const pp = document.createElement('p'); pp.textContent = m.b;
    mb.append(mh, pp); li.append(av, mb); list.appendChild(li);
    prev = m;
  }
  if (near || list.dataset.n !== String(net.chat.length - 1)) list.scrollTop = list.scrollHeight;
  list.dataset.n = String(net.chat.length);
}
function roomChatDraw() {
  const rl = $('#rcList');
  if (rl && curPage === 'online') { roomMsgs(rl); net.chatUnread = 0; }
  renderChat();
  if (titleShown() && !curPage) renderVsRoom();
}
function roomChanged() {
  if (!titleShown()) return;
  renderVsRoom(); syncBotSel(); syncPlayLabel();
  rkPane(); rkPlayBtn();
  renderModesPage();
}
function renderVsRoom() {
  gmFriends();
  const el = $('#vsRoom'); if (!el || !netUp()) return;
  const stJoin = onlineState(true), stHost = onlineState(false), F = typeof friendsToInvite === 'function' ? friendsToInvite() : [];
  let h = '';
  if (net.r) {
    const ps = roomPeers(), host = roomHost(), me = !!host && host.sameTab, others = ps.length > 1, unread = net.chatUnread || 0;
    h += `<div class="vr-head"><span class="tc-k">Room</span><b class="vr-code" id="vrCode">${esc(net.code.toUpperCase())}</b><button class="vr-b" type="button" data-a="copy">Copy code</button>${window.claude ? '' : '<button class="vr-b" type="button" data-a="link">Copy link</button>'}</div>
      <p class="vr-st">${!others ? 'Invite friends below, or send them the code or link.' : me ? "You're the host. Press Start match when everyone's in." : `${esc(peerNick(host))} is the host and starts the match.`}</p>
      <ul class="vr-list vr-in">${ps.map(p => `<li class="${p.sameTab ? 'me' : ''}">${iconHTML(ICON_BY[p.presence.ic] ? p.presence.ic : 'tile', 'sm')}<b>${esc(peerNick(p))}${p.sameTab ? ' (you)' : ''}</b>${host && p.peer === host.peer ? '<em class="vr-host">Host</em>' : ''}<small>${p.presence.st === 'play' ? 'Playing' : 'Ready'}</small></li>`).join('')}</ul>
      <div class="vr-acts"><button class="vr-b" type="button" data-a="lobby">Room lobby · mode</button><button class="vr-b" type="button" data-a="chat">Room chat${unread ? `<i class="vr-dot">${cap99(unread)}</i>` : ''}</button><button class="vr-b" type="button" data-a="leave">${me && others ? 'Close room' : 'Leave'}</button></div>`;
  } else h += `<div class="vr-head"><span class="tc-k">Play with friends</span></div>`;
  if (!stJoin.ok) h += `<p class="vr-note">${esc(stJoin.why)}${stJoin.act ? ` <button class="vr-link" type="button" data-a="${stJoin.act[0]}">${esc(stJoin.act[1])}</button>` : ''}</p>`;
  else {
    if (!net.r) h += `<div class="vr-two">${stHost.ok ? '<button class="vr-big main" type="button" data-a="host"><b>Host a room</b><small>Get a code to share</small></button>'
        : `<button class="vr-big" type="button" data-a="${stHost.act ? stHost.act[0] : 'quest'}"><b>Host a room</b><small>${esc(stHost.why)}</small></button>`}
      <form class="vr-big vr-join" id="vrJoin"><b>Join a room</b><span class="vr-jr"><input class="code" maxlength="6" placeholder="CODE" aria-label="Room code" autocomplete="off"><button class="vr-b main" type="submit">Join</button></span></form></div>`;
    const out = stHost.ok || net.r ? F.filter(f => !net.r || !roomPeers().some(p => p.presence.uid === f.id)) : [];
    if (out.length) h += `<span class="tc-k vr-k">${net.r ? 'Invite friends' : 'Invite a friend · opens a room for you'}</span><ul class="vr-list vr-fr">${out.map(f => `<li>${iconHTML(f.icon || 'tile', 'sm')}<b>${esc(f.name)}</b><button class="vr-b${f.sent ? '' : ' main'}" type="button" data-inv="${esc(f.id)}"${f.sent ? ' disabled' : ''}>${f.sent ? 'Invited' : 'Invite'}</button></li>`).join('')}</ul>`;
    else if (!net.r) h += `<p class="vr-note">To add friends, click a player's name in Global chat.</p>`;
  }
  h += `<p class="vr-msg" id="vrMsg" aria-live="polite">${esc(vrMsg)}</p>`;
  el.innerHTML = h;
  el.querySelectorAll('[data-a]').forEach(b => { b.onclick = async () => {
    const a = b.dataset.a;
    if (a === 'host') { b.disabled = true; if (await roomOpen()) vrNote('Room open. Invite friends, or send them the code.'); }
    else if (a === 'leave') { await roomLeave(true); roomChanged(); }
    else if (a === 'copy') { try { await navigator.clipboard.writeText(net.code.toUpperCase()); vrNote('Room code copied.'); } catch { vrNote(`The code is ${net.code.toUpperCase()}.`); } }
    else if (a === 'link') { try { await navigator.clipboard.writeText(inviteLink()); vrNote('Invite link copied. Anyone who opens it joins this room.'); } catch { vrNote(inviteLink()); } }
    else if (a === 'lobby') showLobby();
    else if (a === 'chat') { chatOpen(true); chatTab('room'); }
    else if (a === 'quest') openPage('quests', { q: 'online' });
    else if (a === 'sign') openPage('settings', { sec: 'profile' });
  }; });
  el.querySelectorAll('[data-inv]').forEach(b => { b.onclick = async () => {
    b.disabled = true;
    if (!(await roomOpen())) { b.disabled = false; return; }
    const err = typeof friendInvite === 'function' ? await friendInvite(b.dataset.inv) : 'Friends are not available here.';
    vrNote(err || 'Invite sent. They can join from their inbox.'); renderVsRoom();
  }; });
  const jf = el.querySelector('#vrJoin');
  if (jf) jf.onsubmit = async e => { e.preventDefault(); const c = jf.querySelector('input').value.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (c.length < 3) { vrNote('Room codes are 3 to 6 letters or numbers.'); return; }
    jf.querySelector('button').disabled = true; if (await roomOpen(c)) vrNote(`You joined room ${c.toUpperCase()}.`); };
}
const inviteLink = () => location.origin + location.pathname + '?join=' + net.code.toUpperCase();
// An invite link (?join=CODE) opens the Versus card and joins that room as soon as you can.
let joinAsk = (() => { try { const c = new URLSearchParams(location.search).get('join'); return c ? String(c).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6) : ''; } catch { return ''; } })(), joinTold = false;
function tryJoinLink() {
  if (!joinAsk || !netUp() || !net.ready || !titleShown()) return;
  if (net.r) { joinAsk = ''; return; }
  const st = onlineState(true);
  if (!st.ok) {
    if (!joinTold && !/…$/.test(st.why)) { joinTold = true; setPlayTab('bot'); vrNote(`You're invited to room ${joinAsk.toUpperCase()}. ${st.why}`); renderVsRoom(); }
    return;
  }
  const c = joinAsk; joinAsk = '';
  try { history.replaceState(null, '', location.pathname + location.hash); } catch {}
  setPlayTab('bot');
  roomOpen(c).then(ok => { if (ok) vrNote(`You joined room ${c.toUpperCase()}.`); });
}
if (joinAsk) { const jl = setInterval(() => { if (!joinAsk) { clearInterval(jl); return; } tryJoinLink(); }, 1200); }
// Play on the Versus card: a room match when friends are in the room, else a bot match.
function syncPlayLabel() {
  const play = $('#tPlay');
  if (!play || playTab !== 'bot' || tutCard() || play.disabled || play.classList.contains('locked')) return;
  const n = roomOthers().length;
  play.textContent = !n ? 'Play Versus' : !isRoomHost() ? 'Open room lobby' : roomCount ? 'Starting…' : 'Start match';
  const gp = $('#gmPlay'); if (gp) gp.textContent = play.textContent;
}
function syncBotSel() {
  $('#tLevels').querySelectorAll('button').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.l === botLevel)); b.classList.toggle('last', b.dataset.l === botLevel); });
  // In a room with friends the match can have no bots at all.
  const sl = $('#tBots'), lo = roomOthers().length ? 0 : 1;
  sl.min = String(lo); botCount = clampBots(botCount, lo); sl.value = String(botCount);
  sl.style.setProperty('--fill', `${(botCount - lo) / (BOTS_MAX - lo) * 100}%`);
  const people = roomOthers().length + 1, lbl = !botCount ? 'No bots' : `${botCount} bot${botCount === 1 ? '' : 's'}`;
  const all = people + botCount;
  setText($('#tBotsN'), `${lbl} · ${all <= 2 ? 'Duel' : `Battle of ${all}`}`);
  sl.setAttribute('aria-valuetext', `${lbl}, ${all <= 2 ? 'a duel' : `a battle of ${all}`}`);
}
$('#tPlay').onclick = () => {
  if ($('#tPlay').disabled) return;
  const tc = tutCard();
  if (tc === 'tut') { startTutorial(prog().level === 'mid' ? 'refresh' : 'basics', { onboard: true }); return; }
  if (tc === 'run') { startSolo('practice', false, { onboard: true }); return; }
  // Still locked: show the Mastery well that opens it.
  const lk = playLock();
  if (lk) { openPage('quests', { q: LOCK_Q[lk] }); return; }
  if (playTab === 'ranked') { rkPlay(); return; }
  // A solo game while in a room: leave the room first (asks).
  if (netUp() && net.r && (playTab === 'practice' || playTab === 'daily')) { roomGuard(() => $('#tPlay').click()); return; }
  // In a room with friends only the host starts; anyone else's Play opens the room lobby.
  if (playTab === 'bot' && netUp() && net.r && roomOthers().length && !isRoomHost()) { showLobby(); return; }
  if (playTab === 'bot' && roomCount) return;
  if (randomPick && (playTab === 'practice' || playTab === 'bot')) {
    const pool = randPool(), fresh = pool.length > 1 ? pool.filter(k => k !== randLast) : pool;
    if (fresh.length) { variant = fresh[Math.floor(Math.random() * fresh.length)]; randLast = variant; }
  }
  if (playTab === 'bot' && roomOthers().length) { roomGo(botCount); return; }
  if (playTab === 'online') showOnline(); else if (playTab === 'bot') startBot(botLevel, clampBots(botCount)); else startSolo(playTab);
};
// Full-screen sheets on the home page: the mode picker and the leaderboard.
function showOv(el, focusEl) {
  if (openOv) closeOv(true);
  ovReturn = document.activeElement;
  el.hidden = false; openOv = el;
  $('.t-wrap.home').inert = true;
  (focusEl || el.querySelector('button')).focus({ preventScroll: true });
}
function closeOv(silent) {
  if (!openOv) return;
  const wasPage = openOv === pgEl;
  openOv.hidden = true; openOv = null;
  $('.t-wrap.home').inert = false;
  if (wasPage) { curPage = null; keyCap = null; pgBody.innerHTML = ''; renderHome(); if (!prog().level) setTimeout(askLevel, 200); else setTimeout(tourCheck, 300); }
  if (!silent && ovReturn && document.contains(ovReturn)) ovReturn.focus({ preventScroll: true });
}
