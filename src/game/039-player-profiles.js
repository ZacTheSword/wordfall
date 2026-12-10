/* ---------- Player profiles ---------- */
// Click a player's name or picture (in chat, on a leaderboard, in Friends) to see their profile: scores, accolades
// and recent runs, with buttons to add or remove them as a friend, message them and invite them to a game.
// Their runs come from the runs table on the website (supabase/profiles.sql lets everyone read it) and from
// prof/<id> on claude.ai, where each player's game publishes their last runs after every run.
const PF_KEEP = 10, PF_SHOW = 30;
const pf = { id: '', runs: null, best: {}, err: '', tok: 0, m: 'all', at: 0, msg: null, arm: null, armT: 0 };
const pfMine = id => !!id && id === chatMe();
function pfOpen(id, name, icon) {
  if (!id) return;
  if (name || icon) frPerson(id, cleanNick(name), icon);
  if (chat.open) chatOpen(false);
  const from = curPage === 'player' ? pageOpt.from : curPage;
  Object.assign(pf, { m: 'all', at: 0 });
  openPage('player', { id, from });
  pfLoad(id);
}
function pfWho(id) {
  const d = lb.docs.find(x => x.id === id), me = pfMine(id);
  return { d, me, name: me ? (net.nick || 'You') : (d && d.name) || frName(id), icon: me ? myIcon : (d && d.icon) || frIcon(id) };
}
// A leaderboard row or podium spot that opens that player's profile.
function pfLink(el, r, p) {
  el.classList.add('pp-link'); el.tabIndex = 0; el.title = 'See their profile';
  const go = () => pfOpen(r.id, r.name || (p && p.name) || '', r.icon);
  el.onclick = go;
  el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
}
// Someone else's run, kept to what the run views draw (numbers as numbers, words as letters, no score lines).
function pfClean(r) {
  const num = v => { const n = +v; return Number.isFinite(n) && n > 0 ? Math.min(n, 1e9) : 0; };
  const word = v => String(v || '').replace(/[^a-z]/gi, '').slice(0, 24);
  const nums = (o, keys) => { const x = {}; if (o && typeof o === 'object') for (const k of keys) if (o[k] != null) x[k] = num(o[k]); return x; };
  const o = { at: Number.isFinite(+r.at) && +r.at > 0 ? Math.floor(+r.at) : 0, mode: ['daily', 'practice', 'bot', 'online', 'ranked'].includes(r.mode) ? r.mode : 'practice', variant: MODES[r.variant] ? r.variant : 'classic',
    pace: PACES[r.pace] ? r.pace : 'normal', royale: !!r.royale, ranked: !!r.ranked, quit: !!r.quit, score: cleanScore(r.score), time: num(r.time),
    words: num(r.words), placed: num(r.placed), topStack: num(r.topStack), longest: word(r.longest), wotd: word(r.wotd), wotdHit: !!r.wotdHit,
    chains: num(r.chains), maxChain: num(r.maxChain), vert: num(r.vert), full: num(r.full), len: nums(r.len, [3, 4, 5, 6]), powers: nums(r.powers, POWERS),
    list: (Array.isArray(r.list) ? r.list : []).slice(0, 400).filter(e => Array.isArray(e) && word(e[0])).map(e => [word(e[0]).toLowerCase(), num(e[1]), e[2] === 'v' || e[2] === 'f' ? e[2] : 'h']),
    place: num(r.place), players: num(r.players), timeUp: !!r.timeUp };
  for (const k of ['iceWords', 'fireWords', 'iceThawed', 'iceMelted', 'iceShattered', 'rotted', 'rottedWords', 'burned', 'forgot', 'memWords', 'eaten', 'saved', 'blankWords', 'bounties', 'bountyMax',
    'bountyMissed', 'litWords', 'crossings', 'litTiles', 'rockWords', 'gemWords', 'mossGrown', 'events', 'blasted', 'wilds', 'tilts', 'box8', 'maxCombo', 'bonusWords', 'wildsUsed', 'taken', 'raw',
    'rockBroken', 'oreGold', 'oreGems', 'oreTnt', 'orePts', 'digRises', 'timeAdded', 'timeTiles', 'maxBlitz', 'freezes']) if (r[k] != null) o[k] = num(r[k]);
  if (r.buried) o.buried = true;
  if (r.rnd) o.rnd = true;
  if (o.variant === 'puzzle') { if (PUZZLE_SIZES[r.size]) o.size = r.size; const bx = pzBoxClean(r.box); if (bx) o.box = bx; }
  if (DAY_RE.test(r.day)) o.day = r.day;
  if (r.seed != null && Number.isFinite(+r.seed)) o.seed = (+r.seed) >>> 0;
  return o;
}
async function pfLoad(id) {
  const tok = ++pf.tok;
  Object.assign(pf, { id, runs: null, best: {}, err: '' });
  let runs = [], best = {};
  try {
    if (pfMine(id)) { runs = getRuns().filter(x => !x.onboard); best = myBestRuns(); }
    else if (lb.self) {
      const sb = await supaClient().catch(() => null);
      if (!sb) throw new Error('offline');
      const [rr, pr] = await Promise.all([
        sb.from('runs').select('at,data').eq('user_id', id).order('at', { ascending: false }).limit(PF_SHOW),
        sb.from('profiles').select('username,icon').eq('id', id).maybeSingle()]);
      if (rr.error) throw rr.error;
      if (pr && pr.data) frPerson(id, cleanNick(pr.data.username), pr.data.icon);
      runs = (rr.data || []).map(x => pfClean({ ...(x.data && typeof x.data === 'object' ? x.data : {}), at: x.at }));
      // Their top-scoring run in each mode (left-early runs don't count). supabase/best-runs.sql keeps these past the last 100.
      const bs = await Promise.all(MODE_KEYS.filter(k => !isSoon(k)).map(k => sb.from('runs').select('at,data').eq('user_id', id).eq('data->>variant', k)
        .or('data->>quit.is.null,data->>quit.eq.false').order('data->score', { ascending: false, nullsFirst: false }).limit(1).then(x => x, () => ({}))));
      for (const q of bs) { const x = q && !q.error && q.data && q.data[0]; if (!x) continue;
        const r = pfClean({ ...(x.data && typeof x.data === 'object' ? x.data : {}), at: x.at }); if (r.at && r.score && !r.quit) best[r.variant] = r; }
    } else if (lb.db) {
      const snap = await lb.db.doc('prof/' + id).get(), x = snap.exists ? snap.data() || {} : {};
      if (x.name) frPerson(id, cleanNick(x.name), x.icon);
      runs = (Array.isArray(x.runs) ? x.runs : []).filter(q => q && typeof q === 'object').map(pfClean);
      for (const r of (Array.isArray(x.best) ? x.best : []).filter(q => q && typeof q === 'object').map(pfClean))
        if (r.at && r.score && !r.quit && (!best[r.variant] || r.score > best[r.variant].score)) best[r.variant] = r;
    }
  } catch (e) { pf.err = "Their runs couldn't load right now. Try again in a bit."; }
  if (tok !== pf.tok) return;
  pf.runs = runs.filter(q => +q.at > 0).sort((a, b) => b.at - a.at).slice(0, PF_SHOW);
  // A recent run that beats the kept best (or a mode with no kept best yet) counts too.
  for (const r of pf.runs) if (!r.quit && cleanScore(r.score) && (!best[runVar(r)] || cleanScore(r.score) > cleanScore(best[runVar(r)].score))) best[runVar(r)] = r;
  pf.best = best;
  if (curPage === 'player' && pageOpt.id === id) renderPlayerPage();
}
// claude.ai: publish your last runs to prof/<your id> for your profile (after each game, and when the page opens
// if they've changed since). The website reads the runs table instead.
function profPublish() {
  if (lb.self || !lb.db || !lb.uid || lb.canWrite === false) return;
  const slim = x => { const o = { ...x }; delete o.tl; delete o.sw; o.list = (x.list || []).slice(0, 60); return o; };
  const runs = getRuns().filter(x => !x.onboard).slice(0, PF_KEEP).map(slim), best = Object.values(myBestRuns()).map(slim);
  if (!runs.length) return;
  const sig = `${lb.uid}|${net.nick}|${myIcon}|${runs.length ? runs[0].at : 0}|${best.map(x => x.at).join(',')}`;
  if (sig === store.get('wordfall-prof-sig')) return;
  lb.db.doc('prof/' + lb.uid).set({ name: net.nick || '', icon: myIcon, at: Date.now(), runs, best }).then(() => store.set('wordfall-prof-sig', sig), () => {});
}
function renderPlayerPage() {
  const id = pageOpt.id, w = pfWho(id), d = w.d, today = todayStr();
  const back = pageOpt.from ? PAGE_LIST.find(p => p[0] === pageOpt.from) : null;
  setPgHead(w.me ? 'Your profile' : w.name, w.me ? 'What other players see when they click your name.' : 'Their scores, accolades and recent runs.',
    back ? `<button class="btn sm ghostb" id="pfBack" type="button">‹ ${esc(back[2])}</button>` : '');
  if (back) $('#pfBack').onclick = () => openPage(back[0]);
  const tRows = lb.docs.filter(x => x.day === today && x.daily > 0).sort((a, b) => b.daily - a.daily), ti = tRows.findIndex(x => x.id === id);
  const aRows = lb.docs.filter(x => x.acc > 0).sort((a, b) => b.acc - a.acc), ai = aRows.findIndex(x => x.id === id);
  const runs = pf.id === id && pf.runs ? pf.runs : null, all = runs || [], loading = !runs && !pf.err;
  const by = {};
  for (const x of all) (by[runVar(x)] = by[runVar(x)] || []).push(x);
  const fav = MODE_KEYS.filter(k => by[k]).sort((a, b) => by[b].length - by[a].length)[0];
  const longest = all.reduce((b, x) => String(x.longest || '').length > b.length ? String(x.longest) : b, '');
  const bests = pf.id === id ? pf.best || {} : {};
  const best = Math.max(d ? d.best : 0, w.me ? cleanScore(store.get('wordfall-best')) : 0, ...all.map(x => +x.score || 0), ...Object.values(bests).map(x => cleanScore(x.score)));
  const their = w.me ? 'your' : 'their';
  const tiles = [
    rsTile('Best game', best ? n0(best) + (d && d.bp ? paceTag(d.bp) : '') : '–', 'any mode'),
    rsTile("Today's drop", ti >= 0 ? n0(tRows[ti].daily) : '–', ti >= 0 ? `#${ti + 1} of ${tRows.length} today` : 'Not played today'),
    rsTile('Accolades', `${n0(d ? d.acc || 0 : 0)}${accIcon()}`, ai >= 0 ? `#${ai + 1} all time` : 'None yet'),
    rsTile('Favourite mode', fav ? esc(MODES[fav].name) : '–', fav ? `${by[fav].length} of ${their} last ${all.length} runs` : ''),
    rsTile('Longest word', longest ? UP(longest) : '–', longest ? `${longest.length} letters` : ''),
    rsTile('Words scored', runs ? n0(all.reduce((t, x) => t + (+x.words || 0), 0)) : '–', runs ? `in ${their} last ${all.length} run${all.length === 1 ? '' : 's'}` : ''),
  ].join('');
  const top = pf.m !== 'all' ? bests[pf.m] || null : null;
  let list = pf.m === 'all' ? all : all.filter(x => runVar(x) === pf.m);
  if (top) list = [top, ...list.filter(x => x.at !== top.at)];
  const isTop = x => !!top && x.at === top.at;
  let sel = Math.max(0, list.findIndex(x => x.at === pf.at));
  pf.at = list[sel] ? list[sel].at : 0;
  const modes = MODE_KEYS.map(k => { const rs = by[k] || [], bk = bests[k], has = rs.length || bk;
    const hi = Math.max(bk ? cleanScore(bk.score) : 0, ...rs.map(x => +x.score || 0));
    return `<button type="button" class="hx-s${has ? '' : ' none'}" data-m="${k}" style="${rcStyle(k)}" aria-pressed="${pf.m === k}"${has ? '' : ' disabled'}><i class="mi" data-i="${k}" aria-hidden="true"></i>`
      + `<span class="hx-n">${esc(MODES[k].name)}</span><b>${has ? n0(hi) : '–'}</b><small>${rs.length ? `${rs.length} recent run${rs.length === 1 ? '' : 's'}` : bk ? 'All-time best' : 'Not played'}</small></button>`; }).join('');
  const runsHTML = loading ? '<div class="pg-card"><p class="set-note">Loading runs…</p></div>'
    : pf.err ? `<div class="pg-card"><p class="set-note">${esc(pf.err)}</p></div>`
    : !list.length ? `<div class="pg-card"><p class="set-note">${all.length ? 'No runs in this mode.' : w.me ? 'Finish a game and it shows up here.' : 'No runs to show yet.'}</p></div>`
    : `<div class="pg-split hp-split"><div class="pg-card"><h3 class="rs-h">${top ? `${w.me ? 'Your' : 'Their'} best, then newest first` : 'Recent runs'}${pf.m !== 'all' ? ' · ' + esc(MODES[pf.m].name) : ''}</h3><div class="runlist">${list.map((x, i) => runRowHTML(x, i, i === sel, {}, false, isTop(x))).join('')}</div></div>`
      + '<div class="pg-card hp-detail" id="pfDetail"></div></div>';
  pgBody.innerHTML = `<div class="pp-page">
    <div class="pg-card pp-top"><span class="pp-av">${iconHTML(w.icon, 'xxl')}</span>
      <div class="pp-id"><span class="tc-k">${w.me ? 'You' : 'Player'}</span><h3>${esc(w.name)}</h3><span class="pp-rel" id="pfRel"></span></div>
      <div class="pp-acts" id="pfActs"></div><p class="set-note pp-note" id="pfNote" aria-live="polite"></p></div>
    <div class="rs-grid pp-tiles">${tiles}</div>
    <div id="pfRk" hidden></div>
    ${w.me ? `<div class="pg-card"><h3 class="rs-h">Your look</h3>${lookRow()}</div>` : ''}
    <div class="pg-card"><div class="hx-h"><h3 class="rs-h">Best in each mode</h3>${pf.m !== 'all' ? '<button class="btn sm ghostb" id="pfAll" type="button">All modes</button>' : `<span class="hx-st">${w.me ? 'Your' : 'Their'} all-time best in each mode. Pick one to see its runs.</span>`}</div><div class="hx-sum pp-modes">${modes}</div></div>
    ${runsHTML}</div>`;
  pfActs();
  rkProfile(id);
  if (w.me) wireLook();
  pqa('.pp-modes .hx-s').forEach(b => { b.onclick = () => { pf.m = pf.m === b.dataset.m ? 'all' : b.dataset.m; pf.at = 0; renderPlayerPage(); }; });
  if (pq('#pfAll')) pq('#pfAll').onclick = () => { pf.m = 'all'; pf.at = 0; renderPlayerPage(); };
  const draw = () => { const x = list[sel], dd = pq('#pfDetail'); if (!x || !dd) return;
    dd.style.cssText = rcStyle(runVar(x));
    const n = list.filter(q => !isTop(q)).indexOf(x);
    dd.innerHTML = `<div class="hp-dh"><span class="tc-k">${isTop(x) ? 'All-time best' : `Run ${n + 1} of ${list.length - (top ? 1 : 0)}`} · ${esc(MODE_NAME(x) + tlVs(x))}</span><h3>${esc(MODES[runVar(x)].name)}</h3><b>${n0(x.score)}</b></div>${runBody(x)}`; };
  pqa('.runrow').forEach(b => { b.onclick = () => {
    sel = +b.dataset.i; pf.at = list[sel].at;
    pqa('.runrow').forEach(o => { const on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', String(on)); });
    draw();
    if (matchMedia('(max-width:820px)').matches) pq('#pfDetail').scrollIntoView({ behavior: fxCalm() ? 'auto' : 'smooth', block: 'start' });
  }; });
  draw();
}
// The profile's buttons: add or remove them as a friend, message them, invite them to a game.
function pfActs(msg = '') {
  const box = $('#pfActs'), note = $('#pfNote'), rel = $('#pfRel');
  if (!box || curPage !== 'player') return;
  // What the last button did stays up for a few seconds, through redraws as the change comes back.
  const relNow = fr.ready ? fr.rel[pageOpt.id] || '' : '';
  if (msg) pf.msg = { t: Date.now(), id: pageOpt.id, r: relNow, text: msg };
  else if (pf.msg && pf.msg.id === pageOpt.id && pf.msg.r === relNow && Date.now() - pf.msg.t < 6000) msg = pf.msg.text;
  const id = pageOpt.id, nm = pfWho(id).name;
  box.textContent = '';
  let hint = '';
  const btn = (txt, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (cls ? ' ' + cls : ''); b.textContent = txt;
    b.onclick = async () => { b.disabled = true; const m = await fn(); pfActs(m || ''); }; box.appendChild(b); return b; };
  rel.textContent = ''; rel.className = 'pp-rel';
  if (pfMine(id)) btn('Edit profile', async () => { openPage('settings', { sec: 'profile' }); return ''; }, 'ghostb');
  else {
    const can = frCan(), r = fr.ready ? fr.rel[id] : undefined;
    if (!can.ok) { hint = can.why; if (can.act) btn(can.act, async () => { openPage('settings', { sec: 'profile' }); return ''; }); }
    else if (!fr.ready) hint = 'Loading friends…';
    else {
      rel.textContent = r === 'friend' ? 'Friends' : r === 'out' ? 'Request sent' : r === 'in' ? 'Wants to be friends' : '';
      if (r) rel.classList.add(r);
      if (r === 'friend') {
        btn('Invite to a game', pfInvite);
        btn('Message', async () => { closeOv(); chatOpen(true); chat.tab = 'friends'; fr.thread = id; renderChat(); return ''; }, 'ghostb');
        const armed = pf.arm === id;
        btn(armed ? 'Click again to remove' : 'Remove friend', async () => {
          clearTimeout(pf.armT);
          if (pf.arm === id) { pf.arm = null; return frAct('unfriend', id); }
          pf.arm = id; pf.armT = setTimeout(() => { if (pf.arm === id) { pf.arm = null; if (curPage === 'player') pfActs(); } }, 3000);
          return '';
        }, 'ghostb bad' + (armed ? ' arm' : ''));
      } else {
        if (r === 'in') { btn('Accept friend request', () => frAct('accept', id)); btn('Decline', () => frAct('decline', id), 'ghostb'); }
        else if (r === 'out') btn('Cancel friend request', () => frAct('cancel', id), 'ghostb');
        else btn('Add friend', async () => { const e = await frAct('ask', id); return e || `Friend request sent to ${nm}.`; });
        const b = btn('Invite to a game', async () => '', 'ghostb'); b.disabled = true;
        hint = 'Friends can invite each other to games.';
      }
    }
  }
  setText(note, msg || hint);
}
async function pfInvite() {
  const id = pageOpt.id;
  setPlayTab('bot');
  if (!(await roomOpen())) return vrMsg || "Couldn't open a room.";
  const err = await friendInvite(id);
  if (err) return err;
  closeOv();
  toast(`Invite sent to ${frName(id)}. Your room is on the Versus card.`, 'o');
  return '';
}
// The home leaderboard card's rows open profiles too.
$('#hbLb').addEventListener('click', e => { const li = e.target.closest('[data-id]'); if (li) pfOpen(li.dataset.id); });
$('#hbLb').addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const li = e.target.closest('[data-id]'); if (li) { e.preventDefault(); pfOpen(li.dataset.id); } });

