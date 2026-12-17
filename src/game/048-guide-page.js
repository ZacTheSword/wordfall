/* ---------- Guide page ---------- */
let guideCh = 'start';
const GUIDE_CH = [['start', 'Getting started'], ['scoring', 'Scoring and keys'], ['rot', 'Rot & Thaw'], ['amnesia', 'Amnesia'], ['bounty', 'Bounty'],
  ['puzzle', 'Puzzle Box'], ['chaos', 'Chaos Carnage'], ['dig', 'Gold Rush'], ['blitz', 'Blitz'], ['rules', 'Full rules']];
const SCORING_HTML = `<dl class="rules">
  <dt><i></i><i></i><i></i></dt><dd>3 across, banked</dd><dd class="p">30</dd>
  <dt><i></i><i></i><i></i><i></i></dt><dd>4 across, banked</dd><dd class="p">60</dd>
  <dt><i></i><i></i><i></i><i></i><i></i></dt><dd>5 across, banked</dd><dd class="p">120</dd>
  <dt><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></dt><dd>Full row, clears now</dd><dd class="p">600</dd>
  <dt><i class="v"></i></dt><dd>Word down through banked words</dd><dd class="p">× stack</dd></dl>`;
function renderGuidePage() {
  if (pageOpt.ch) { guideCh = pageOpt.ch; pageOpt.ch = null; }
  store.set('wordfall-tut', '1'); $('#tTutNew').hidden = true;
  setPgHead('Guide', 'Everything about Wordfall, one chapter at a time.');
  const steps = list => list.map((g, i) => `<article class="gd-step"><div class="rg-art" aria-hidden="true">${g.art}</div><div class="rg-txt"><span class="tc-k">${i + 1} of ${list.length}</span><h3>${g.t}</h3>${g.p}</div></article>`).join('');
  const keysFor = a => Object.keys(KEYMAP).filter(k => KEYMAP[k] === a).map(keyName).join(' / ');
  const body = guideCh === 'start' ? steps(TUTORIAL) : MODE_GUIDES[guideCh] ? steps(MODE_GUIDES[guideCh])
    : guideCh === 'rules' ? `<div class="pg-card gd-rules">${HOWTO_HTML}</div>`
    : `<div class="gd-two"><div class="pg-card"><h3 class="rs-h">Scoring</h3>${SCORING_HTML}<p class="set-note">Word points go up ×0.2 every 10 blocks (up to ×3), and the ⭐ bonus word doubles your final score.</p></div>
       <div class="pg-card"><h3 class="rs-h">Your keys</h3><dl class="pz-keys">${KEY_ACTS.map(([a, n]) => `<dt>${n}</dt><dd>${keysFor(a)}</dd>`).join('')}<dt>Pause</dt><dd>P / Esc</dd><dt>Music</dt><dd>M</dd></dl>
       <div class="btnrow"><button class="btn sm ghostb" id="gdKeys" type="button">Change controls</button></div></div></div>`;
  const i = GUIDE_CH.findIndex(c => c[0] === guideCh), nx = GUIDE_CH[i + 1];
  pgBody.innerHTML = `<div class="pg-side gd-page"><nav class="pg-nav" aria-label="Guide chapters">${GUIDE_CH.map(([id, n], k) => `<button type="button" data-g="${id}" aria-current="${id === guideCh ? 'true' : 'false'}"><small>${k + 1}</small>${MODES[id] ? `<i class="mi gd-mi" data-i="${id}" aria-hidden="true"></i>` : ''}<span>${n}</span></button>`).join('')}</nav>
    <div class="gd-main">${body}${nx ? `<button class="btn gd-next" id="gdNext" type="button">Next: ${nx[1]} ›</button>` : '<button class="btn gd-next" id="gdPlay" type="button">Play</button>'}</div></div>`;
  pqa('.pg-nav button').forEach(b => { b.onclick = () => { guideCh = b.dataset.g; renderGuidePage(); pgEl.scrollTop = 0; }; });
  if (pq('#gdNext')) pq('#gdNext').onclick = () => { guideCh = nx[0]; renderGuidePage(); pgEl.scrollTop = 0; };
  if (pq('#gdPlay')) pq('#gdPlay').onclick = () => { closeOv(); $('#tPlay').focus(); };
  if (pq('#gdKeys')) pq('#gdKeys').onclick = () => openPage('settings', { sec: 'controls' });
}
function showTutorial() { openPage('guide', { ch: 'start' }); }
function showHowTo() { openPage('guide', { ch: 'rules' }); }

$('#tBots').oninput = () => { botCount = clampBots($('#tBots').value, +$('#tBots').min); store.set('wordfall-botcount', String(botCount)); syncBotSel(); syncPlayLabel(); };
$('#specSkip').onclick = () => { if (game && game.mode === 'bot' && !game.over) finishBattle('skip'); };
function pauseGame() {
  if (!game || game.over || paused || game.mode === 'online' || game.rk || game.me.phase === 'over') return;
  paused = true;
  if (game.counting && countRun) { stopCount(); game.countHeld = true; }

  const B = game.me, keysFor = a => Object.keys(KEYMAP).filter(k => KEYMAP[k] === a).map(keyName).join(' / ');
  const recent = B.log.slice(-5).map(e => `<div class="e ${e.kind}"><i>${ICON[e.kind]}</i><b>${e.word}</b><span>${e.mult ? '×' + e.mult + ' ' : ''}+${e.pts}</span></div>`).join('');
  openModal(`<h2>Paused</h2>
    <div class="pz-sum"><span><b>${B.score.toLocaleString()}</b> points</span><span><b>${B.words}</b> word${B.words === 1 ? '' : 's'}</span><span>Best <b>${Math.max(game.best || 0, B.score).toLocaleString()}</b></span><span>${B.variant === 'puzzle' ? `At the end <b>${B.total().toLocaleString()}</b>` : `Top stack <b>${B.topStack ? '×' + B.topStack : '–'}</b>`}</span></div>
    ${recent ? `<div class="pz-words"><h3 class="label">Live words</h3><div class="log">${recent}</div></div>` : ''}
    <div class="btnrow"><button class="btn" id="mResume" type="button">Resume</button><button class="btn ghostb" id="mMenu" type="button">Menu</button><button class="btn ghostb" id="mRestart" type="button">Restart</button><button class="btn ghostb" id="mMusic" type="button">${music.on ? '♪ Music on' : '♪ Music off'}</button>${MODE_GUIDES[game.variant] ? `<button class="btn ghostb" id="mGuide" type="button"><i class="mi gd-mi" data-i="${game.variant}" aria-hidden="true"></i>Guide</button>` : ''}</div>
    <div class="pz-ref">
      <div><h3 class="label">Scoring</h3><dl class="rules">
        <dt><i></i><i></i><i></i></dt><dd>3 across, banked</dd><dd class="p">30</dd>
        <dt><i></i><i></i><i></i><i></i></dt><dd>4 across, banked</dd><dd class="p">60</dd>
        <dt><i></i><i></i><i></i><i></i><i></i></dt><dd>5 across, banked</dd><dd class="p">120</dd>
        <dt><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i><i class="f"></i></dt><dd>Full row, clears now</dd><dd class="p">600</dd>
        <dt><i class="v"></i></dt><dd>Word down through banked words</dd><dd class="p">× stack</dd>
      </dl></div>
      <div class="pz-ctl"><h3 class="label">Controls</h3><dl class="pz-keys">${KEY_ACTS.map(([a, n]) => `<dt>${n}</dt><dd>${keysFor(a)}</dd>`).join('')}<dt>Pause</dt><dd>P / Esc</dd><dt>Music</dt><dd>M</dd></dl></div>
    </div>`, 'wide');
  $('#mMusic').onclick = () => { toggleMusic(); setText($('#mMusic'), music.on ? '♪ Music on' : '♪ Music off'); };
  $('#mResume').onclick = resumeGame; $('#mResume').focus();
  if ($('#mGuide')) $('#mGuide').onclick = () => showModeGuide(game.variant, () => { paused = false; pauseGame(); });
  $('#mMenu').onclick = () => confirmQuit();
  $('#mRestart').onclick = () => game.mode === 'bot' ? startBot(botLevel, game.bots.length) : startSolo(game.mode);
}
function resumeGame() { paused = false; closeModal(); hideTitle(); }
// Runs can't be saved, so leaving one mid-way ends it. Ask first.
function confirmQuit() {
  if (!game || game.over) { showMenu(false); return; }
  if (game.rk) { rkConfirmQuit(); return; }
  const online = game.mode === 'online';
  if (!online) paused = true;
  const sc = game.me.score, daily = game.mode === 'daily';
  openModal(`<h2>Quit this run?</h2>
    <p>Runs can't be saved, so you won't be able to come back to this one.${sc > 0 ? ` Your <b>${sc.toLocaleString()}</b> points so far still count toward your best${daily ? ", today's leaderboard" : ''} and History.` : ''}</p>
    <div class="btnrow"><button class="btn" id="mKeep" type="button">Keep playing</button><button class="btn ghostb quitb" id="mQuit" type="button">Quit to menu</button></div>`);
  $('#mKeep').onclick = resumeGame;
  $('#mQuit').onclick = () => {
    const room = online && net.r;
    bankLiveGame(); if (game) game.over = true;
    if (room) net.r.presence({ st: 'lobby', m: 0 }).catch(() => {});
    showMenu(false, room ? () => openPage('online') : null);
  };
  $('#mKeep').focus();
}

const wotdLabel = () => game && game.mode === 'daily' ? 'Word of the day' : 'Bonus word';
function soloShareText() {
  const B = game.me;
  return [
    ...(B.variant === 'puzzle' ? [`⭐ Puzzle Box · ${B.bonusN} bonus word${B.bonusN === 1 ? '' : 's'} (score ×${fmtBX(B.bonusX())}) · best combo ${B.run.maxCombo || 0}`]
      : B.wotd ? [`⭐ ${wotdLabel()} ${B.wotdHit ? '✓ ×2' : '✗'}`] : []),
    `Wordfall ${game.mode === 'daily' ? game.day : 'practice'}${B.variant === 'puzzle' ? '' : ' · ' + MODES[B.variant].name} · ${B.score.toLocaleString()} pts`,
    `🔤 ${B.words} word${B.words === 1 ? '' : 's'} · ⏱ ${fmtUp(B.elapsed)}`,
    `📏 Longest: ${B.longest ? B.longest.toUpperCase() : '–'}`,
    ...(B.variant === 'puzzle' ? [] : [`🔗 Top stack: ${B.topStack ? '×' + B.topStack : '–'}`]),
    ...(game.mode !== 'daily' && seedCode({ sw: game.seedWords, seed: game.seed }) ? [`🌱 Seed: ${seedCode({ sw: game.seedWords, seed: game.seed })}`] : []),
    chBase(),
  ].join('\n');
}
function copyBtn(btn, txt, pre) {
  btn.onclick = () => {
    const fallback = () => { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected, press Ctrl+C'; };
    try { navigator.clipboard.writeText(txt).then(() => { btn.textContent = 'Copied'; }, fallback); } catch { fallback(); }
  };
}
function showSoloEnd(newBest, unlocked = []) {
  const B = game.me, ch = game.ch;
  if (ch) chalOn = false;
  const chHead = ch ? (B.score > ch.sc ? `You beat ${ch.n}!` : B.score === ch.sc ? `Tied with ${ch.n}` : `${ch.n} wins this one`) : '';
  showEnd({ ch,
    kind: 'solo', mode: game.mode, rot: game.variant === 'rot', v: game.variant, rec: game.recorded, score: B.score, words: B.words, time: B.elapsed,
    best: game.best, newBest, unlocked, quests: questNews(), wotd: B.wotd, wotdHit: B.wotdHit, wotdLbl: wotdLabel(), share: soloShareText(),
    bonusN: B.variant === 'puzzle' ? B.bonusN : null,
    head: chHead || (newBest ? 'New best!' : game.variant === 'puzzle' ? (B.timeUp ? "Time's up" : 'Box full') : game.variant === 'blitz' && B.timeUp ? "Time's up"
      : game.variant === 'dig' && B.buried ? 'Buried' : B.placed ? 'Stacked out' : 'Game over'),
  });
}
function showBattleEnd(ranked, place, reason, unlocked) {
  const n = ranked.length, win = ranked[0], online = game.mode === 'online', me = game.me;
  const draw = n > 1 && ranked[0].score === ranked[1].score && ranked[0].alive === ranked[1].alive;
  const head = draw ? 'Dead heat' : place === 1 ? 'You win!' : n === 2 ? `${win.name} wins` : `#${place} of ${n}`;
  const why = reason === 'time' ? 'Time\'s up. Highest score wins.' : reason === 'skip' ? 'Ended early. Everyone is ranked by their score so far.'
    : reason === 'last' ? 'The last player still going passed everyone else\'s score.' : 'Everyone topped out. Highest score wins.';
  showEnd({
    kind: 'battle', mode: game.mode, royale: !!game.royale, online, rot: game.variant === 'rot', v: game.variant, rec: game.recorded, score: me.score, words: me.words,
    time: me.elapsed, best: game.best, newBest: false, unlocked, quests: questNews(), head, why, place, n, win: place === 1 && !draw,
    stand: ranked.map(r => ({ name: r.name, score: r.score, alive: r.alive, me: r.kind === 'me', bot: r.kind === 'bot' || r.kind === 'rbot', ko: (game.vs && game.vs.ko[r.id]) || 0 })),
    share: `Wordfall ${online ? 'online' : game.royale ? `Battle of ${n}` : 'duel'} · ${MODES[game.variant].name} · #${place}/${n} · ${me.score.toLocaleString()} pts\n${chBase()}`,
  });
}

