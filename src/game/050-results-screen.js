/* ---------- Results screen ---------- */
function showEnd(ctx) {
  endCtx = ctx; endTab = 'run';
  // Match history opens on the mode you just played, and on dailies if that was Today's drop.
  Object.assign(endHistF, { m: MODES[ctx.v] ? ctx.v : 'classic', k: ctx.mode === 'daily' ? 'daily' : 'all', at: ctx.rec ? ctx.rec.at : 0 });
  endEl.className = 'endscr';
  renderEnd();
  endEl.hidden = false; endEl.scrollTop = 0;
  if (!fxCalm()) endEl.animate([{ opacity: 0, transform: 'scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'ease-out' });
  endSting(ctx.newBest || ctx.win ? 'win' : 'out');
  music.resRot = !!ctx.rot;
  countUp(endEl.querySelector('.es-score'), ctx.score);
  const run = endFxRun;
  setTimeout(() => { if (run === endFxRun) document.querySelectorAll('.efx').forEach(e => e.remove()); }, 900);
  const main = endEl.querySelector('.es-acts .main');
  if (main) main.focus({ preventScroll: true });
}
function countUp(el, to) {
  if (!el) return;
  to = +to || 0;
  if (fxCalm() || !to) { el.textContent = to.toLocaleString(); return; }
  const t0 = performance.now(), dur = Math.min(1400, 500 + to / 20);
  const step = now => {
    if (!el.isConnected) return;
    const q = Math.min(1, (now - t0) / dur), e = 1 - (1 - q) ** 3;
    el.textContent = Math.round(to * e).toLocaleString();
    if (q < 1) requestAnimationFrame(step);
  };
  el.textContent = '0';
  requestAnimationFrame(step);
  setTimeout(() => { if (el.isConnected) el.textContent = to.toLocaleString(); }, dur + 400);
}
function endHero(c) {
  let i = 0;
  const d = () => `style="--d:${i++}"`;
  const score = `<b class="es-score" ${d()}>${c.score.toLocaleString()}</b>`;
  const chips = [];
  if (c.ch) { const m = c.score - c.ch.sc;
    chips.push(`<span class="es-chip ch-res${m > 0 ? ' gold' : ''}">${esc(c.ch.n)}’s score <b>${n0(c.ch.sc)}</b> · ${m > 0 ? `you won by ${n0(m)}` : m < 0 ? `${n0(-m)} short` : 'a tie'}</span>`); }
  if (c.newBest) chips.push('<span class="es-chip gold">★ New personal best</span>');
  if (c.kind === 'battle' && c.win) chips.push('<span class="es-chip gold">🏆 Winner</span>');
  if (c.bonusN != null) chips.push(`<span class="es-chip${c.bonusN ? ' good' : ''}">${c.bonusN ? `${c.bonusN} bonus word${c.bonusN === 1 ? '' : 's'} · score ×${fmtBX(PUZZLE_BONUS_X ** Math.min(40, c.bonusN))}` : 'No bonus words'}</span>`);
  else if (c.wotd) chips.push(`<span class="es-chip${c.wotdHit ? ' good' : ''}">⭐ ${esc(c.wotdLbl)}: <b>${UP(c.wotd)}</b> ${c.wotdHit ? '· ×2' : '· missed'}</span>`);
  const sbtn = c.rec || game ? seedBtn(c.rec || { sw: game.seedWords, seed: game.seed, variant: game.variant }, 'es-chip seedbtn') : '';
  if (sbtn) chips.push(sbtn);
  const rp = c.rec ? c.rec.pace : game && game.pace;
  const bz = c.rec ? (isBox(c.rec) ? c.rec.size : null) : game && game.variant === 'puzzle' ? game.pzSize : null;
  if (bz) { const S = PUZZLE_SIZES[pzSizeOf(bz)]; chips.push(`<span class="es-chip pace-chip" title="Box size and its points multiplier">${S.name} box · ${S.n}×${S.n} · ×${S.x} points</span>`); }
  else if (PACES[rp]) chips.push(`<span class="es-chip pace-chip" title="Game speed and its points bonus">${PACES[rp].name} speed · ${fmtX(PACES[rp].bonus)} points</span>`);
  if (c.unlocked && c.unlocked.length) chips.push(`<span class="es-chip gold">🎁 Unlocked: ${c.unlocked.map(esc).join(', ')}</span>`);
  for (const q of c.quests || []) chips.push(`<span class="es-chip gold q-chip">${esc(q)}</span>`);
  const sub = `<b>${c.words}</b> word${c.words === 1 ? '' : 's'} · <b>${fmtUp(c.time)}</b>${c.kind === 'solo' ? ` · best <b>${n0(c.best)}</b>` : ''}`;
  // Signed out on the website: ask once per game to sign in or make an account (No thanks hides it).
  const save = lb.self && acct.avail && acct.ready && !acct.user && c.rec && !c.noSave
    ? `<div class="es-save" ${d()}><p><b>Keep this run.</b> Sign in or make an account to save your runs and progress to it, on any device, and to put your scores on the leaderboard.</p>`
      + '<div class="es-sv-b"><button class="btn sm" type="button" data-sv="in">Sign in</button><button class="btn sm" type="button" data-sv="up">Make an account</button><button class="btn sm ghostb" type="button" data-sv="no">No thanks</button></div></div>' : '';
  return `<h2 class="es-head" ${d()}>${esc(c.head)}</h2>${score}<p class="es-sub" ${d()}>${sub}</p>${save}`
    + (c.why ? `<p class="es-sub" ${d()}>${esc(c.why)}</p>` : '')
    + (chips.length ? `<div class="es-chips" ${d()}>${chips.join('')}</div>` : '')
    + (c.stand ? `<ol class="es-stand" ${d()}>${c.stand.map((p, k) => `<li class="${p.me ? 'me' : ''}"><i>${k + 1}</i><span>${esc(p.name)}${p.me && p.name !== 'You' ? ' (you)' : p.bot ? ' · bot' : ''}</span><b>${n0(p.score)}${p.ko ? ` · ${p.ko} KO` : ''}${p.alive ? '' : ' · out'}</b></li>`).join('')}</ol>` : '');
}
function endModeName(c) {
  return c.mode === 'daily' ? "Today's drop" : c.mode === 'practice' ? 'Practice' : c.mode === 'online' ? 'Online' : c.royale ? `Battle of ${(c.stand && c.stand.length) || 8}` : 'Duel';
}
function renderEnd() {
  const c = endCtx; if (!c) return;
  const tabs = [['run', c.rk ? 'This match' : 'This run'], ['hist', 'Match history'], ['stats', 'Your stats']];
  // From a Beat my run link: a new player carries on to the menu (and its welcome); anyone else can try again.
  const fresh = c.ch && c.ch.fresh;
  const linkB = chOk(c.rec) ? `<button class="btn ghostb ch-link" type="button" data-a="link">${CH_ICON}${c.ch ? 'Send them yours' : 'Beat my run link'}</button>` : '';
  const again = c.rk ? '<button class="btn main" type="button" data-a="rk">Find next match</button>' : fresh ? '<button class="btn main" type="button" data-a="menu">Continue to the menu</button><button class="btn ghostb" type="button" data-a="again">Try again</button>'
    : c.ch ? '<button class="btn main" type="button" data-a="again">Try again</button>'
    : c.kind === 'solo' ? `<button class="btn main" type="button" data-a="again">${c.mode === 'daily' ? 'Replay today' : 'Play again'}</button>`
    : c.online ? '<button class="btn main" type="button" data-a="lobby">Back to room</button>'
    : '<button class="btn main" type="button" data-a="again">Rematch</button>';
  endEl.innerHTML = `<div class="es-in">
    <header class="es-top"><span class="es-k">${c.rk ? 'Ranked' + (c.rk.bot ? ' · vs bot' : '') : endModeName(c)} · ${modeName(MODES[c.v] ? c.v : 'classic')}</span>
      <nav class="seg es-tabs" aria-label="Results">${tabs.map(([id, nm]) => `<button type="button" data-t="${id}" aria-pressed="${id === endTab}">${nm}</button>`).join('')}</nav></header>
    <div class="es-main${c.rk ? ' rk' : ''}">${c.rk ? '' : `<section class="es-hero">${endHero(c)}</section>`}<section class="es-body" id="esBody"></section></div>
    <footer class="es-acts">${again}${linkB}<button class="btn ghostb" type="button" data-a="copy">Copy result</button>${fresh ? '' : '<button class="btn ghostb" type="button" data-a="menu">Menu</button>'}</footer>
    <pre class="es-share" id="esShare">${esc(c.share || '')}</pre></div>`;
  renderEndBody();
  endEl.querySelectorAll('.es-tabs button').forEach(b => { b.onclick = () => {
    endTab = b.dataset.t;
    endEl.querySelectorAll('.es-tabs button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    renderEndBody();
  }; });
  endEl.querySelectorAll('[data-sv]').forEach(b => { b.onclick = () => {
    if (b.dataset.sv === 'no') { c.noSave = true; const box = b.closest('.es-save'); if (box) box.remove(); return; }
    acctMode = b.dataset.sv === 'up' ? 'up' : 'in'; showMenu(false); openPage('settings', { sec: 'profile' });
  }; });
  const act = endEl.querySelector('.es-acts');
  act.querySelector('[data-a="menu"]').onclick = () => showMenu(false);
  copyBtn(act.querySelector('[data-a="copy"]'), c.share || '', $('#esShare'));
  const ag = act.querySelector('[data-a="again"]');
  if (ag) ag.onclick = () => c.kind === 'solo' ? startSolo(c.mode, false, c.ch ? { ch: c.ch } : {}) : startBot(botLevel, c.stand ? clampBots(c.stand.length - 1) : botCount);
  const rb = act.querySelector('[data-a="rk"]');
  if (rb) rb.onclick = () => rkGoPlay();
  const lk = act.querySelector('[data-a="link"]');
  if (lk) chCopy(lk, c.rec);
  const lb = act.querySelector('[data-a="lobby"]');
  if (lb) lb.onclick = () => { if (net.r) net.r.presence({ st: 'lobby', m: 0 }).catch(() => {}); showLobby(); };
}
function renderEndBody() {
  const c = endCtx, el = $('#esBody'); if (!c || !el) return;
  const runs = getRuns();
  if (endTab === 'run') {
    if (c.rk) { el.innerHTML = rkEndHTML(c); return; }
    el.innerHTML = c.rec ? `<div class="pg-card">${runBody(c.rec, { seed: false })}</div>`
      : `<div class="pg-card"><p>This run wasn’t saved, so there are no details. Tutorials and runs with no blocks placed aren’t kept.</p></div>`;
  } else if (endTab === 'hist') {
    if (!runs.length) { el.innerHTML = '<div class="pg-card"><p>No runs yet.</p></div>'; return; }
    histView(el, runs, endHistF, { detail: 'esDetail', again: renderEndBody, thisAt: c.rec && c.rec.at });
  } else {
    const x = fullStats(), s = achStats(), ws = loadJSON(WSTATS_KEY, {}), w = ws.w && typeof ws.w === 'object' ? ws.w : {};
    const v = MODES[c.v] ? c.v : 'classic', vn = MODES[v].name, mr = runs.filter(r => runVar(r) === v);
    const scores = mr.map(r => +r.score || 0), last10 = scores.slice(0, 10), avg = avgOf(last10), mb = modeBests()[v];
    const rank = c.rec ? 1 + scores.filter(n => n > c.score).length : 0;
    let topW = null, oftW = null, longW = '';
    for (const [k, e] of Object.entries(w)) { if (!Array.isArray(e)) continue;
      if (!topW || +e[2] > +topW[1][2]) topW = [k, e];
      if (!oftW || +e[0] > +oftW[1][0]) oftW = [k, e];
      if (k.length > longW.length) longW = k; }
    el.innerHTML = `${rank ? `<div class="pg-card es-rank" style="${rcStyle(v)}"><span class="tc-k">This run</span><b>#${rank}</b><span>of your last ${mr.length} ${esc(vn)} game${mr.length === 1 ? '' : 's'}${mb && c.score >= mb.s && c.score > 0 ? ` · your best ${esc(vn)} ever` : ''}</span></div>` : ''}
      <div class="hp-stats">
        ${rsTile(`Best in ${esc(vn)}`, mb ? n0(mb.s) : '–')}
        ${rsTile('Average', avg ? avg.toLocaleString() : '–', last10.length ? `last ${last10.length} ${esc(vn)} games` : '')}
        ${rsTile('Games', (+ws.runs || runs.length).toLocaleString())}
        ${rsTile('Words scored', s.words.toLocaleString())}
        ${rsTile('Daily streak', curStreak(), `best ${x.maxStreak}`)}
      </div>
      <div class="pg-card hp-chart" style="${rcStyle(v)}"><div class="hx-h"><h3 class="rs-h">Recent scores · <span class="hx-mn">${esc(vn)}</span></h3></div>${trendSVG(mr, modeCol(v), vn)}</div>
      <div class="rs-grid">
        ${rsTile('Best word', topW ? UP(topW[0]) : '–', topW ? `+${n0(topW[1][2])} in one go` : '')}
        ${rsTile('Most played', oftW ? UP(oftW[0]) : '–', oftW ? `scored ${n0(oftW[1][0])} times` : '')}
        ${rsTile('Longest ever', longW ? UP(longW) : '–', longW ? `${longW.length} letters` : '')}
        ${rsTile('Battle wins', x.wins, x.bigWins ? `${x.bigWins} in big battles` : '')}
      </div>`;
  }
}

