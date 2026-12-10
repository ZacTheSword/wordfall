/* ================= Leaderboard (shared db: scores/<viewer id>) ================= */
// Views: today (Today's drop), all (accolades), ranked (still to come) and m:<mode> (everyone's best in that mode).
const lbViewOk = v => v === 'today' || v === 'all' || v === 'ranked' || (/^m:/.test(String(v)) && !!MODES[String(v).slice(2)] && !isSoon(String(v).slice(2)));
// Each player's best in each mode: { classic: { s: score, p: speed } }.
const cleanModes = m => { const o = {}; if (m && typeof m === 'object' && !Array.isArray(m)) for (const [k, x] of Object.entries(m)) if (MODES[k] && x && typeof x === 'object' && cleanScore(x.s)) o[k] = { s: cleanScore(x.s), p: PACES[x.p] ? x.p : '' }; return o; };
// The modes column comes from supabase/mode-boards.sql; until that has run, the mode boards say so.
const modesMissing = e => /\bmodes\b|p_variant/.test(`${e && e.message}`);
// Each player keeps one document: { best, day, daily } — their best game ever, and their best
// Today's drop on `day`. Names are never stored; they're resolved from ids when drawing.
const lb = { db: null, user: null, uid: null, ready: false, loaded: false, failed: false, slow: false, docs: [], view: lbViewOk(store.get('wordfall-lb')) ? store.get('wordfall-lb') : 'today', hbView: ['today', 'all', 'ranked'].includes(store.get('wordfall-hblb')) ? store.get('wordfall-hblb') : 'today', canWrite: null, chain: Promise.resolve(), synced: false, tok: 0 };
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const cleanScore = v => { const n = Math.floor(+v); return n > 0 && n < 1e8 ? n : 0; };
/* Website scores go through the server (supabase/score-guard.sql): each game gets a run ticket from the
   server when it starts, and its score is posted against that ticket, so the server knows how long the
   game really lasted and each game posts once. Until that file has run, scores post the old way. */
const guardMissing = e => /PGRST202|42883/.test(`${e && e.code}`) || /run_start|submit_score/.test(`${e && e.message}`) && /find|exist/i.test(`${e && e.message}`);
function runTicket(g) {
  if (!g || g.over || g.ticket || !lb.self || lb.noGuard || !lb.uid || !acct.sb) return;
  g.ticket = acct.sb.rpc('run_start').then(({ data, error }) => {
    if (error) { if (guardMissing(error)) lb.noGuard = true; return null; }
    return typeof data === 'string' ? data : null;
  }, () => null);
}
(async () => {
  try {
    const c = window.claude;
    if (c && typeof c.use === 'function') [lb.db, lb.user] = await Promise.all([c.use('db'), c.use('user')]);
    else { const sb = await supaClient(); if (sb) { lb.db = supaDb(sb); lb.self = true; } }
  } catch { lb.db = null; }
  if (lb.user) { lb.uid = await lb.user.id(); lb.canWrite = await lb.user.can('data.write'); }
  lb.ready = true;
  if (lb.db) subscribeBoard();
  if (lb.db && !lb.self) setTimeout(profPublish, 4000);
  renderBoard();
  if (lb.self) acctInit();
  chatInit();
})();
function subscribeBoard() {
  const t = setTimeout(() => { lb.slow = true; renderBoard(); }, 10000);
  lb.db.collection('scores').orderBy('best', 'desc').limit(500).onSnapshot(snap => {
    lb.docs = snap.docs.filter(d => d.exists).map(d => { const x = d.data() || {}; return { id: d.id, best: cleanScore(x.best), daily: cleanScore(x.daily), day: DAY_RE.test(x.day) ? x.day : '', name: cleanNick(x.name), icon: ICON_BY[x.icon] ? x.icon : '', dtl: x.dtl ? cleanTl(x.dtl) : null, bp: PACES[x.bp] ? x.bp : '', dp: PACES[x.dp] ? x.dp : '', acc: cleanAcc(x.acc), hist: x.hist && typeof x.hist === 'object' ? x.hist : null, accd: x.accd && typeof x.accd === 'object' ? x.accd : null, modes: cleanModes(x.modes || x.mb), rk: x.rk && typeof x.rk === 'object' ? x.rk : null }; });
    if (!snap.metadata.fromCache) { clearTimeout(t); lb.loaded = true; lb.slow = false; lb.failed = false; syncLocalBest(); }
    renderBoard();
  }, () => { clearTimeout(t); lb.failed = true; renderBoard(); });
}
// Your best from before the leaderboard existed counts too (once).
function syncLocalBest() {
  if (lb.synced || !lb.uid) return;
  lb.synced = true;
  const mine = lb.docs.find(d => d.id === lb.uid);
  const local = cleanScore(store.get('wordfall-best'));
  // On the website a score needs a played game behind it, so a best from before accounts stays on this device.
  if (local > (mine ? mine.best : 0) && !(lb.self && !lb.noGuard)) submitScore(local, false, null, null, null);
}
function submitScore(score, isDaily, dtl, sp, g = game) {
  score = cleanScore(score);
  if (!lb.db || !lb.uid || !score || lb.canWrite === false) return;
  if (lb.self && !lb.noGuard) {
    const ticket = g && g.ticket;
    if (g) g.ticket = Promise.resolve(null);   // a game posts once
    if (!ticket) return;
    const day = todayStr(), tl = isDaily && dtl && dtl.day === day ? { day, t: dtl.t, s: dtl.s } : null;
    lb.chain = lb.chain.then(async () => {
      const id = await ticket;
      if (!id) return;
      const args = { p_ticket: id, p_score: score, p_daily: !!isDaily, p_day: day, p_tl: tl, p_pace: PACES[sp] ? sp : null };
      if (!lb.noModes && g && MODES[g.variant]) args.p_variant = g.variant;
      const call = () => acct.sb.rpc('submit_score', args).then(x => x, e => ({ error: e }));
      let { error } = await call();
      // Before supabase/mode-boards.sql has run, the server's submit_score takes no mode: post without it.
      if (error && args.p_variant && (modesMissing(error) || /PGRST20[23]/.test(`${error.code}`))) { lb.noModes = true; delete args.p_variant; ({ error } = await call()); }
      if (error && guardMissing(error)) { lb.noGuard = true; submitScore(score, isDaily, dtl, sp, null); return; }
      if (error) { console.warn('Wordfall: the server didn\'t take that score:', error.message || error);
        // Tell the player: the server's own reasons are written to be read ("That score is too high for how long the game lasted").
        const why = error.code === 'P0001' && error.message ? error.message.replace(/\.?$/, '.') : 'Try another game, or reopen the page.';
        toast(`Your score didn't reach the leaderboard. ${why}`, 'bad'); return; }
      if (lbReload) lbReload();
    }).catch(() => {});
    return;
  }
  lb.chain = lb.chain.then(async () => {
    const ref = lb.db.doc('scores/' + lb.uid);
    const snap = await ref.get();
    const cur = snap.exists ? snap.data() || {} : {};
    const today = todayStr();
    const prevBest = cleanScore(cur.best), prevDaily = cur.day === today ? cleanScore(cur.daily) : 0;
    // A new best Today's drop brings its score-over-time line, so others can race it.
    const prevTl = cur.day === today && cur.dtl ? cleanTl(cur.dtl) : null;
    const next = { best: Math.max(prevBest, score), day: today, daily: isDaily ? Math.max(prevDaily, score) : prevDaily, name: net.nick, icon: myIcon,
      dtl: isDaily && score > prevDaily && dtl && dtl.day === today ? dtl : prevTl,
      // The speed each score was played at.
      bp: score > prevBest && PACES[sp] ? sp : PACES[cur.bp] ? cur.bp : null,
      dp: isDaily && score > prevDaily && PACES[sp] ? sp : cur.day === today && PACES[cur.dp] ? cur.dp : null };
    // Your best in each mode, for the mode boards.
    const mb = cleanModes(cur.mb), was = JSON.stringify(mb), gv = g && MODES[g.variant] ? g.variant : '';
    for (const [k, x] of Object.entries(modeBests())) if (MODES[k] && cleanScore(x.s) > (mb[k] ? mb[k].s : 0)) mb[k] = { s: cleanScore(x.s), p: PACES[x.p] ? x.p : '' };
    if (gv && score > (mb[gv] ? mb[gv].s : 0)) mb[gv] = { s: score, p: PACES[sp] ? sp : '' };
    next.mb = mb;
    if (next.best === prevBest && next.daily === prevDaily && cur.name === next.name && cur.icon === next.icon && JSON.stringify(mb) === was) return;
    Object.assign(next, accKeep(cur, next));
    if (cur.rk && typeof cur.rk === 'object') next.rk = cur.rk;   // your ranked rating rides in the same doc
    await ref.set(next);
  }).catch(e => { if (e && e.code === 'invalid_argument') { lb.canWrite = false; renderBoard(); } });
}
// A game you leave half-way still counts.
function bankLiveGame() {
  if (game && game.tut) return;
  if (game && game.me && !game.over && game.me.score > 0) {
    tlSample(true);
    const mine = versusMode() ? null : tlPack([ME]);
    submitScore(game.me.score, game.mode === 'daily', game.mode === 'daily' ? tlShort(mine) : null, game.me.pace);
    if (game.mode === 'daily') recordDaily();
    if (game.me.score > (+store.get('wordfall-best') || 0)) store.set('wordfall-best', String(game.me.score));
    recordRun(game.me, versusMode() ? { quit: true, tl: tlPack(rankBattlers()) } : { quit: true, tl: soloTl(mine, soloRivals()) });
  }
}
const fmtDay = () => new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
// Updates the home page lines (rank, side row) and, when it's open, the Leaderboard page.
async function renderBoard() {
  if (!lbViewOk(lb.view)) lb.view = 'today';
  const list = $('#tbList'), note = $('#tbNote'), pod = $('#tbPod'), all = lb.view === 'all', today = todayStr();
  const ranked = lb.view === 'ranked', mv = /^m:/.test(lb.view) ? lb.view.slice(2) : '', mName = mv ? MODES[mv].name : '';
  if (list) {
    setText($('#tbSub'), all ? "Accolades · earned by your place on Today's drop" : ranked ? rkSub() : mv ? `${mName} · everyone's best, any way they played it` : `Today's drop · ${fmtDay()}`);
    $('#tbSeg').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === lb.view)));
    document.querySelectorAll('#tbModes .hx-m').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mv)));
  }
  // Ranked has its own board, so it never waits on the daily scores.
  if (ranked && list) rkBoardPage();
  const ghosts = n => Array.from({ length: n }, () => '<li class="tb-ghost"></li>').join('');
  const wait = !lb.ready ? 'Connecting…'
    : !lb.db ? 'The leaderboard lives on the shared Wordfall page. Open it on claude.ai while signed in to see everyone\'s scores.'
    : lb.failed ? 'Scores can\'t load right now. Reopen the page to try again.'
    : !lb.loaded && !lb.docs.length ? (lb.slow ? 'Can\'t reach the scores yet. They\'ll appear once the connection is back.' : 'Loading scores…') : '';
  if (wait) {
    setText($('#hbLbNote'), wait); $('#hbLb').innerHTML = '';
    if (list && !ranked) { list.innerHTML = lb.ready && lb.db && !lb.failed ? ghosts(5) : ''; pod.innerHTML = ''; note.textContent = wait; renderLbMe(null, -1, null, -1); }
    return;
  }
  const tRows = lb.docs.filter(d => d.day === today && d.daily > 0).sort((p, q) => q.daily - p.daily);
  const ti = lb.uid ? tRows.findIndex(d => d.id === lb.uid) : -1;
  setText($('#tcRank'), ti >= 0 ? `#${ti + 1} of ${tRows.length}` : '–');
  if (ti >= 0) noteDailyRank(today, ti + 1, tRows.length, tRows[ti].daily);
  setText($('#srLb'), ti >= 0 ? `You're #${ti + 1} today` : tRows.length ? `${tRows.length} on today's board` : 'Be first on today\'s board');
  renderHomeLb(tRows, ti);
  renderHomeAcc();
  accOnBoard();
  if (!list || ranked) return;
  const mOf = d => d.modes && d.modes[mv];
  const rows = ranked ? [] : lb.docs
    .map(d => ({ id: d.id, name: d.name, icon: d.icon, score: all ? d.acc || 0 : mv ? (mOf(d) ? mOf(d).s : 0) : (d.day === today ? d.daily : 0), sp: all ? '' : mv ? (mv === 'puzzle' || !mOf(d) ? '' : mOf(d).p) : d.dp }))
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score);
  const tagOf = sp => mv ? paceTag(sp) : dayTag(sp);
  const myIdx = lb.uid ? rows.findIndex(r => r.id === lb.uid) : -1;
  const show = rows.slice(0, 10).map((r, i) => ({ ...r, rank: i + 1 }));
  if (myIdx >= 10) show.push({ ...rows[myIdx], rank: myIdx + 1, gap: true });
  const tok = ++lb.tok;
  const need = show.filter(r => !r.name || !r.icon).map(r => r.id);
  const ps = need.length && lb.user ? await lb.user.profiles(need) : {};
  if (tok !== lb.tok || !$('#tbList')) return;
  // Podium: 2nd, 1st, 3rd.
  pod.innerHTML = '';
  const top3 = show.filter(r => r.rank <= 3);
  pod.classList.toggle('none', !top3.length);
  for (const rk of [2, 1, 3]) {
    const r = top3.find(q => q.rank === rk); if (!r) continue;
    const col = document.createElement('div'); col.className = `lb-col p${rk}` + (r.id === lb.uid ? ' me' : ''); pfLink(col, r, ps[r.id]);
    const who = lbWho(r, ps[r.id] || {}, r.id === lb.uid); who.classList.add('big');
    const sc = document.createElement('b'); sc.className = 'lb-sc'; sc.textContent = r.score.toLocaleString(); if (all) sc.insertAdjacentHTML('beforeend', accIcon());
    const step = document.createElement('span'); step.className = 'lb-step'; step.textContent = rk;
    col.append(who, sc); if (r.sp) col.insertAdjacentHTML('beforeend', tagOf(r.sp)); col.append(step); pod.appendChild(col);
  }
  list.innerHTML = '';
  for (const r of show) {
    if (r.rank <= 3 && !r.gap) continue;
    if (r.gap) { const g = document.createElement('li'); g.className = 'tb-gap'; g.textContent = '···'; list.appendChild(g); }
    const me = r.id === lb.uid;
    const li = document.createElement('li');
    li.className = `tb-row r${r.rank}` + (me ? ' me' : ''); pfLink(li, r, ps[r.id]);
    const rk = document.createElement('span'); rk.className = 'tb-rk'; rk.textContent = r.rank;
    const sc = document.createElement('span'); sc.className = 'tb-sc'; sc.textContent = r.score.toLocaleString(); if (all) sc.insertAdjacentHTML('beforeend', accIcon());
    if (r.sp) sc.insertAdjacentHTML('afterbegin', tagOf(r.sp));
    li.append(rk, lbWho(r, ps[r.id] || {}, me), sc);
    list.appendChild(li);
  }
  let msg = '';
  if (ranked) msg = '';
  else if (!rows.length) msg = all ? (lb.self && lb.noAcc ? 'Accolades aren\'t switched on for this site yet.' : 'No accolades yet. Place on Today\'s drop, then claim the reward from your Inbox the next day.')
    : mv ? (lb.self && lb.noModes ? 'Mode boards switch on once this site\'s database update has run.' : `No ${mName} scores yet. Play ${mName} to set the first one.`)
    : 'No scores yet today. Play Today\'s drop to set the first one.';
  else if (myIdx < 0) msg = all ? 'Claim accolades from Today\'s drop to get on this board.' : mv ? `Play ${mName} to get on this board.` : 'Play Today\'s drop to get on today\'s board.';
  if (!lb.uid) msg = (msg ? msg + ' ' : '') + (lb.self ? 'Sign in to post your own scores.' : 'Sign in to claude.ai to post your own scores.');
  else if (lb.canWrite === false) msg = (msg ? msg + ' ' : '') + (lb.self ? 'Pick a username in Settings to post your scores.' : 'Your access can see the board but not post to it. Ask the owner for Contributor access.');
  if (lb.slow && !lb.loaded) msg = 'These scores may be out of date. ' + msg;
  note.textContent = msg;
  renderLbMe(rows, myIdx, tRows, ti);
}

