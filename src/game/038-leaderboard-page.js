/* ---------- Leaderboard page ---------- */
function renderLbPage() {
  if (pageOpt.view && lbViewOk(pageOpt.view)) { lb.view = pageOpt.view; pageOpt.view = null; }
  setPgHead('Leaderboard', 'Daily is Today\'s drop, the same board for everyone. Accolades are earned by placing there. Each mode also has a board of everyone\'s best.',
    `<div class="seg tb-seg" id="tbSeg"><button type="button" data-v="today">Daily</button><button type="button" data-v="all">Accolades</button><button type="button" data-v="ranked">Ranked</button></div>`);
  pgBody.innerHTML = `<div class="pg-split lb-page">
      <div class="pg-card lb-main"><div class="hx-modes lb-modes" id="tbModes" role="group" aria-label="Board for a mode">${MODE_KEYS.filter(k => !isSoon(k)).map(k => `<button type="button" class="hx-m" data-m="${k}" style="${rcStyle(k)}" aria-pressed="false" title="${esc(MODES[k].name)} board"><i class="mi" data-i="${k}" aria-hidden="true"></i><span>${esc(MODES[k].name)}</span></button>`).join('')}</div><p class="tb-sub" id="tbSub"></p><div class="lb-pod" id="tbPod"></div><ol class="tb-list" id="tbList"></ol><p class="tb-note" id="tbNote" aria-live="polite"></p></div>
      <aside class="pg-card lb-me" id="tbMe"></aside>
    </div>`;
  $('#tbSeg').querySelectorAll('button').forEach(b => { b.onclick = () => { lb.view = b.dataset.v; store.set('wordfall-lb', lb.view); renderBoard(); }; });
  pgBody.querySelectorAll('#tbModes .hx-m').forEach(b => { b.onclick = () => { lb.view = 'm:' + b.dataset.m; store.set('wordfall-lb', lb.view); renderBoard(); }; });
  renderBoard();
}
// The home card's Accolades tab: the top three by accolades, and you.
function renderHomeAcc() {
  const ol = $('#hbAcc'); if (!ol) return;
  const rows = lb.docs.filter(d => d.acc > 0).sort((a, b) => b.acc - a.acc), mi = lb.uid ? rows.findIndex(d => d.id === lb.uid) : -1;
  const row = (d, i, me) => `<li class="lbr-row r${i + 1}${me ? ' me' : ''}" data-id="${esc(d.id)}" tabindex="0" title="See ${me ? 'your' : 'their'} profile"><span class="lbr-rk">${i + 1}</span>${iconHTML(me ? myIcon : d.icon || 'tile', 'sm')}`
    + `<span class="lbr-who"><span class="lbr-nm">${me ? 'You' : esc(d.name || 'Player')}</span><span class="lbr-sc">${n0(d.acc)}${accIcon()}</span></span></li>`;
  ol.innerHTML = rows.slice(0, 3).map((d, i) => row(d, i, d.id === lb.uid)).join('') + (mi >= 3 ? `<li class="lbr-gap" aria-hidden="true"></li>${row(rows[mi], mi, true)}` : '');
  const mine = mi >= 0 ? rows[mi].acc : 0;
  $('#hbAccNote').innerHTML = (rows.length ? '' : 'No accolades yet. ') + `Place on Today’s drop to earn them: 1st 10, 2nd 7, 3rd 5, top 10 2, everyone else 1.${lb.uid && mine ? ` You have <b>${n0(mine)}</b>.` : ''}`;
}
function renderHomeLb(tRows, ti) {
  const ol = $('#hbLb'); if (!ol) return;
  const row = (d, i, me) => `<li class="lbr-row r${i + 1}${me ? ' me' : ''}" data-id="${esc(d.id)}" tabindex="0" title="See ${me ? 'your' : 'their'} profile"><span class="lbr-rk">${i + 1}</span>${iconHTML(me ? myIcon : d.icon || 'tile', 'sm')}`
    + `<span class="lbr-who"><span class="lbr-nm">${me ? 'You' : esc(d.name || 'Player')}</span><span class="lbr-sc">${n0(d.daily)}${d.dp ? dayTag(d.dp) : ''}</span></span></li>`;
  ol.innerHTML = tRows.slice(0, 3).map((d, i) => row(d, i, d.id === lb.uid)).join('') + (ti >= 3 ? `<li class="lbr-gap" aria-hidden="true"></li>${row(tRows[ti], ti, true)}` : '')
    + (ti < 0 && tRows.length ? `<li class="lbr-gap" aria-hidden="true"></li><li class="lbr-row me none"><span class="lbr-rk">–</span>${iconHTML(myIcon, 'sm')}<span class="lbr-who"><span class="lbr-nm">You</span><span class="lbr-sc lbr-x">Not on today's board yet</span></span></li>` : '');
  setText($('#hbLbNote'), tRows.length ? '' : "No scores yet today. Play Today's drop to set the first one.");
}
function lbWho(r, p, me) {
  const name = me ? (net.nick || p.name || 'You') : (r.name || p.name || 'Player');
  const ic = me ? myIcon : r.icon;
  const wrap = document.createElement('span'); wrap.className = 'lb-who';
  if (ic) wrap.insertAdjacentHTML('beforeend', iconHTML(ic, 'sm'));
  else { const av = document.createElement('img'); av.className = 'tb-av'; av.alt = ''; if (p.avatarUrl) av.src = p.avatarUrl; wrap.appendChild(av); }
  const nm = document.createElement('span'); nm.className = 'tb-nm'; nm.textContent = name;
  if (me) { const y = document.createElement('span'); y.className = 'tb-you'; y.textContent = ' (you)'; nm.appendChild(y); }
  wrap.appendChild(nm);
  return wrap;
}
function renderLbMe(rows, myIdx, tRows, ti) {
  const box = $('#tbMe'); if (!box) return;
  const mine = lb.docs.find(d => d.id === lb.uid), today = todayStr();
  const best = Math.max(cleanScore(store.get('wordfall-best')), mine ? mine.best : 0);
  const dBest = mine && mine.day === today ? mine.daily : 0;
  const mv = /^m:/.test(lb.view) ? lb.view.slice(2) : '', mName = mv ? MODES[mv].name : '', mBest = mv ? Math.max(modeBests()[mv] ? modeBests()[mv].s : 0, mine && mine.modes && mine.modes[mv] ? mine.modes[mv].s : 0) : 0;
  box.innerHTML = `<div class="lbm-head">${iconHTML(myIcon, 'lg')}<div><span class="tc-k">You</span><b>${net.nick ? esc(net.nick) : 'No name yet'}</b></div></div>
    <div class="lbm-stats">
      ${mv ? `<div><span class="tc-k">${esc(mName)} rank</span><b>${rows && myIdx >= 0 ? '#' + (myIdx + 1) : '–'}</b><small>${rows ? `of ${rows.length}` : ''}</small></div>
      <div><span class="tc-k">Your ${esc(mName)} best</span><b>${mBest ? mBest.toLocaleString() : '–'}</b></div>`
      : `<div><span class="tc-k">Today's rank</span><b>${ti >= 0 ? '#' + (ti + 1) : '–'}</b><small>${tRows ? `of ${tRows.length}` : ''}</small></div>
      <div><span class="tc-k">Today's best</span><b>${dBest ? dBest.toLocaleString() : '–'}</b></div>`}
      <div><span class="tc-k">Best ever</span><b>${best ? best.toLocaleString() : '–'}</b></div>
      <div><span class="tc-k">Accolades</span><b class="lbm-acc">${n0(mine ? mine.acc || 0 : 0)}${accIcon()}</b></div>
    </div>
    <p class="set-note">${net.nick ? 'Your username and icon show next to your scores.' : 'Pick a username so people know whose score it is.'}</p>
    <button class="btn sm ghostb" id="lbEdit" type="button">${lb.self && acct.ready && !acct.user ? 'Sign in to post scores' : net.nick ? 'Edit profile' : 'Set a username'}</button>
    <button class="btn sm" id="lbPlay" type="button">${mv ? `Play ${esc(mName)}` : "Play Today's drop"}</button>`;
  $('#lbEdit').onclick = () => openPage('settings', { sec: 'profile' });
  $('#lbPlay').onclick = () => { if (mv) { if (!has(mv)) { openPage('quests', { q: LOCK_Q[mv] }); return; } closeOv(true); quickPick(mv); return; }
    if (!has('daily')) { openPage('quests', { q: LOCK_Q.daily }); return; } closeOv(true); setPlayTab('daily'); startSolo('daily'); };
}

