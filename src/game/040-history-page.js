/* ---------- History page ---------- */
// What History shows: a mode ('all', or the mode of your latest game when it first opens), how you played it, the picked run.
const histF = { m: null, k: 'all', at: 0 };
const curStreak = () => { const x = getStats(), y = new Date(); y.setDate(y.getDate() - 1);
  const yest = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  return x.lastDaily === todayStr() || x.lastDaily === yest ? x.streak : 0; };
/* Runs by mode: each mode has a colour (rows, charts, its name), History filters by mode and by how you
   played, and the chart compares one mode at a time. Dailies get their own chart: your place on each
   day's leaderboard, saved whenever the board loads (wordfall-dranks, synced with your account). */
const MODE_COL = { classic: '#f1cf74', rot: '#e0736a', puzzle: '#6fe3c4', chaos: '#ff4f9a', amnesia: '#b8a7ff', bounty: '#ffc94a', dig: '#ff9a4d', blitz: '#c8f560' };
const DAILY_COL = '#f1cf74', DRANK_KEY = 'wordfall-dranks';
const runVar = r => MODES[r.variant] ? r.variant : 'classic';
const runKind = r => r.ranked || r.mode === 'ranked' ? 'ranked' : r.mode === 'daily' ? 'daily' : r.mode === 'bot' || r.mode === 'online' ? 'multi' : 'solo';
const modeCol = v => MODE_COL[v] || MODE_COL.classic;
// Rot & Thaw's stripe is half frost, half rot.
const rcStyle = v => `--rc:${modeCol(v)}${v === 'rot' ? ';--rs:linear-gradient(#8fdcff 50%,#e0736a 50%)' : ''}`;
const modeName = v => `<span class="mtag" style="${rcStyle(v)}">${esc((MODES[v] || MODES.classic).name)}</span>`;
const HIST_KINDS = [['all', 'All'], ['solo', 'Solo'], ['multi', 'Multi'], ['ranked', 'Ranked'], ['daily', 'Daily']];
const fmtDayS = d => new Date(d + 'T12:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
const avgOf = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0;
function noteDailyRank(day, rank, of, score) {
  if (!(rank > 0) || !(of > 0)) return;
  const m = loadJSON(DRANK_KEY, {}), p = m[day], sc = cleanScore(score);
  if (Array.isArray(p) && p[0] === rank && p[1] === of && p[2] === sc) return;
  m[day] = [rank, of, sc];
  const days = Object.keys(m).sort();
  for (const d of days.slice(0, Math.max(0, days.length - 180))) delete m[d];
  store.set(DRANK_KEY, JSON.stringify(m));
}
function dailyRanks() {
  const m = loadJSON(DRANK_KEY, {});
  return Object.keys(m).filter(d => DAY_RE.test(d) && Array.isArray(m[d]) && +m[d][0] > 0 && +m[d][1] >= +m[d][0]).sort()
    .map(d => ({ day: d, rank: +m[d][0], of: +m[d][1], score: +m[d][2] || 0, v: MODES[dailyVariant(d)] ? dailyVariant(d) : 'classic' }));
}
// A dot that stays round however the chart is stretched (a zero-length line with round caps).
const dotPath = (x, y, cls, st = '') => `<path class="dot ${cls}" d="M${x} ${y}h0"${st ? ` style="${st}"` : ''}/>`;
function trendSVG(runs, col, what) {
  const pts = runs.slice(0, 30).reverse();
  if (pts.length < 2) return `<p class="set-note">Play a couple of ${what ? esc(what) + ' ' : ''}games to see your scores over time.</p>`;
  const W = 600, H = 110, mx = Math.max(1, ...pts.map(r => +r.score || 0));
  const xy = pts.map((r, i) => [Math.round(8 + i * (W - 16) / (pts.length - 1)), Math.round(H - 10 - (+r.score || 0) / mx * (H - 24))]);
  const bi = pts.reduce((b, r, i) => (+r.score || 0) > (+pts[b].score || 0) ? i : b, 0);
  return `<svg class="hp-trend" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Scores of your last ${pts.length} ${what ? esc(what) + ' ' : ''}games, oldest first"${col ? ` style="--tc:${col}"` : ''}>
    <path class="ar" d="M${xy[0][0]} ${H}L${xy.map(p => p.join(' ')).join('L')}L${xy[xy.length - 1][0]} ${H}z"/>
    <polyline points="${xy.map(p => p.join(',')).join(' ')}"/>
    ${xy.map((p, i) => dotPath(p[0], p[1], i === bi ? 'best' : '')).join('')}
  </svg><div class="hp-tl"><span>${fmtWhen(pts[0].at)}</span><span>Best shown: ${n0(pts[bi].score)}</span><span>${fmtWhen(pts[pts.length - 1].at)}</span></div>`;
}
// Your place on each day's board: 1st place along the top. Each dot is in that day's mode colour.
function rankSVG(E) {
  const pts = E.slice(-30);
  if (pts.length < 2) return `<p class="set-note">${pts.length ? `You placed <b>#${pts[0].rank} of ${pts[0].of}</b> on ${fmtDayS(pts[0].day)}. ` : ''}Your place on each day's leaderboard is saved whenever the board loads, so play Today's drop on a few days to see your ranking over time.</p>`;
  const W = 600, H = 110, fy = e => e.of > 1 ? (e.rank - 1) / (e.of - 1) : 0;
  const xy = pts.map((e, i) => [Math.round(8 + i * (W - 16) / (pts.length - 1)), Math.round(12 + fy(e) * (H - 24))]);
  const bi = pts.reduce((b, e, i) => e.rank < pts[b].rank || (e.rank === pts[b].rank && e.of > pts[b].of) ? i : b, 0);
  return `<svg class="hp-trend hp-rank" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Your place on the last ${pts.length} daily leaderboards, oldest first" style="--tc:${DAILY_COL}">
    <line class="gl" x1="0" x2="${W}" y1="12" y2="12"/>
    <path class="ar" d="M${xy[0][0]} ${H}L${xy.map(p => p.join(' ')).join('L')}L${xy[xy.length - 1][0]} ${H}z"/>
    <polyline points="${xy.map(p => p.join(',')).join(' ')}"/>
    ${xy.map((p, i) => dotPath(p[0], p[1], i === bi ? 'best' : 'md', `--pc:${modeCol(pts[i].v)}`)).join('')}
  </svg><div class="hp-tl"><span>${fmtDayS(pts[0].day)}</span><span>Top line is 1st place</span><span>${fmtDayS(pts[pts.length - 1].day)}</span></div>`;
}
const histRuns = (runs, f) => runs.filter(r => (f.k === 'all' || runKind(r) === f.k) && (f.k === 'daily' || f.m === 'all' || runVar(r) === f.m));
function histBarHTML(f) {
  const off = f.k === 'daily' ? ' disabled' : '';
  return `<div class="hx-bar"><div class="hx-modes" role="group" aria-label="Mode">
      <button type="button" class="hx-m" data-m="all" aria-pressed="${f.m === 'all'}"${off}><i class="hx-all" aria-hidden="true"></i><span>All modes</span></button>
      ${MODE_KEYS.map(k => `<button type="button" class="hx-m" data-m="${k}" style="${rcStyle(k)}" aria-pressed="${f.m === k}"${off} title="${esc(MODES[k].name)}"><i class="mi" data-i="${k}" aria-hidden="true"></i><span>${esc(MODES[k].name)}</span></button>`).join('')}
    </div><div class="seg hx-kinds" role="group" aria-label="How you played">${HIST_KINDS.map(([k, nm]) => `<button type="button" data-k="${k}" aria-pressed="${f.k === k}">${nm}</button>`).join('')}</div></div>`;
}
const KIND_WORD = { solo: 'solo ', multi: 'multiplayer ', ranked: 'ranked ', daily: 'daily ', all: '' };
function histChartHTML(list, f, best) {
  if (f.k === 'ranked') return rkHistChart(list);
  if (f.k === 'daily') {
    const E = dailyRanks(), best = E.reduce((b, e) => !b || e.rank < b.rank || (e.rank === b.rank && e.of > b.of) ? e : b, null);
    return `<div class="pg-card hp-chart" style="--rc:${DAILY_COL}"><div class="hx-h"><h3 class="rs-h">Daily ranking</h3><span class="hx-st">Every mode, since each day's drop picks its own</span></div>${rankSVG(E)}
      <div class="hx-tiles">${rsTile('Best finish', best ? '#' + best.rank : '–', best ? `of ${best.of} · ${fmtDayS(best.day)}` : '')}
        ${rsTile('Average place', E.length ? `Top ${Math.max(1, Math.round(avgOf(E.map(e => e.rank / e.of * 100))))}%` : '–', E.length ? `over ${E.length} day${E.length === 1 ? '' : 's'}` : '')}
        ${rsTile('Top 3 finishes', E.filter(e => e.rank <= 3).length)}
        ${rsTile('Daily streak', curStreak(), `best ${fullStats().maxStreak}`)}</div></div>`;
  }
  if (f.m === 'all') {
    const by = {};
    for (const r of list) (by[runVar(r)] = by[runVar(r)] || []).push(r);
    return `<div class="pg-card hp-chart"><div class="hx-h"><h3 class="rs-h">Your modes</h3><span class="hx-st">Pick one to see its scores over time</span></div><div class="hx-sum">${MODE_KEYS.map(k => {
      const rs = by[k] || [], sc = rs.map(r => +r.score || 0);
      return `<button type="button" class="hx-s${rs.length ? '' : ' none'}" data-m="${k}" style="${rcStyle(k)}"><i class="mi" data-i="${k}" aria-hidden="true"></i><span class="hx-n">${esc(MODES[k].name)}</span><b>${rs.length ? n0(Math.max(...sc)) : '–'}</b><small>${rs.length ? `${rs.length} game${rs.length === 1 ? '' : 's'} · avg ${n0(avgOf(sc.slice(0, 10)))}` : 'Not played yet'}</small></button>`;
    }).join('')}</div></div>`;
  }
  const sc = list.map(r => +r.score || 0), nm = MODES[f.m].name;
  return `<div class="pg-card hp-chart" style="${rcStyle(f.m)}"><div class="hx-h"><h3 class="rs-h">Recent scores · <span class="hx-mn">${esc(nm)}</span></h3>${list.length ? `<span class="hx-st">Best <b>${n0(Math.max(...sc, best ? cleanScore(best.score) : 0))}</b> · Average <b>${n0(avgOf(sc.slice(0, 10)))}</b> · ${list.length} game${list.length === 1 ? '' : 's'}</span>` : ''}</div>${trendSVG(list, modeCol(f.m), KIND_WORD[f.k] + nm)}</div>`;
}
function runRowHTML(r, i, on, ranks, mark, top) {
  const v = runVar(r), dr = r.mode === 'daily' && r.day ? ranks[r.day] : null, rk = Array.isArray(dr) && +dr[2] === (+r.score || 0) ? dr : null;
  return `<button class="runrow${on ? ' on' : ''}" type="button" data-i="${i}" aria-pressed="${on}" style="${rcStyle(v)}">
    <span class="rr-m"><b>${top ? '<i class="rr-best">All-time best</i>' : ''}${mark ? 'This run · ' : ''}<span class="rr-v">${esc(MODES[v].name)}</span>${runTag(r)}</b><small>${esc(MODE_NAME(r) + tlVs(r))} · ${fmtWhen(r.at)}${r.quit ? ' · left early' : ''}</small></span>
    <span class="rr-w">${tlSpark(r)}${rk ? `<i class="tl-pill rr-rk">#${+rk[0]} of ${+rk[1]}</i> ` : ''}${+r.words || 0} word${+r.words === 1 ? '' : 's'}${r.wotdHit ? ' · ⭐' : ''}${r.place ? ' ' + tlResult(r) : ''}</span>
    <b class="rr-s">${n0(r.score)}</b></button>`;
}
// The runs view (History, and the results screen's Match history): filters, the chart for that pick, the
// list and the picked run. f = {m: mode or 'all', k: kind, at: the picked run}. opt: {top, detail, again, thisAt}
// The best run for a picked mode and way of playing, from the runs here and the ones kept apart (noteBestRun).
function bestRunFor(list, f) {
  if (f.m === 'all' || f.k === 'daily' || f.k === 'ranked') return null;
  const kept = Object.values(loadJSON(BESTRUN_KEY, {})).filter(r => r && typeof r === 'object' && +r.at > 0 && histRuns([r], f).length);
  let b = null;
  for (const r of [...list, ...kept]) if (cleanScore(r.score) && !r.quit && (!b || cleanScore(r.score) > cleanScore(b.score))) b = r;
  return b;
}
function histView(root, runs, f, opt) {
  const recent = histRuns(runs, f);
  let list = recent;
  const ranks = loadJSON(DRANK_KEY, {}), newest = recent[0], best = bestRunFor(recent, f);
  if (best) list = [best, ...list.filter(r => r.at !== best.at)];
  const isBest = r => !!best && r.at === best.at;
  let sel = list.findIndex(r => r.at === f.at);
  if (sel < 0) sel = Math.max(0, list.indexOf(newest));
  f.at = list[sel] ? list[sel].at : 0;
  const empty = f.k === 'ranked' ? 'No ranked games yet.' : f.k === 'daily' ? "No dailies yet. Play Today's drop to start your record."
    : `No ${KIND_WORD[f.k]}${f.m === 'all' ? '' : esc(MODES[f.m].name) + ' '}games yet.`;
  root.innerHTML = (opt.top || '') + histBarHTML(f) + histChartHTML(recent, f, best) + (list.length ? `<div class="pg-split hp-split">
      <div class="pg-card"><h3 class="rs-h">${best ? 'Your best, then newest first' : 'Runs, newest first'}</h3><div class="runlist">${list.map((r, i) => runRowHTML(r, i, i === sel, ranks, opt.thisAt && r.at === opt.thisAt, isBest(r))).join('')}</div></div>
      <div class="pg-card hp-detail" id="${opt.detail}"></div></div>` : `<div class="pg-card"><p>${empty}</p></div>`);
  const draw = () => { const r = list[sel], d = root.querySelector('#' + opt.detail); if (!r || !d) return;
    d.style.cssText = rcStyle(runVar(r));
    d.innerHTML = (chOk(r) ? `<div class="hp-ch"><button class="btn sm ghostb" type="button" data-ch>${CH_ICON}Beat my run link</button></div>` : '') + `<div class="hp-dh"><span class="tc-k">${opt.thisAt && r.at === opt.thisAt ? 'This run' : isBest(r) ? 'All-time best' : `Run ${recent.indexOf(r) + 1} of ${recent.length}`} · ${esc(MODE_NAME(r) + tlVs(r))}</span><h3>${esc(MODES[runVar(r)].name)}</h3><b>${n0(r.score)}</b></div>${runBody(r)}`;
    const cb = d.querySelector('[data-ch]'); if (cb) chCopy(cb, r); };
  root.querySelectorAll('.runrow').forEach(b => { b.onclick = () => {
    sel = +b.dataset.i; f.at = list[sel].at;
    root.querySelectorAll('.runrow').forEach(o => { const on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', String(on)); });
    draw();
    if (matchMedia('(max-width:820px)').matches) root.querySelector('#' + opt.detail).scrollIntoView({ behavior: fxCalm() ? 'auto' : 'smooth', block: 'start' });
  }; });
  root.querySelectorAll('.hx-m,.hx-s').forEach(b => { b.onclick = () => { f.m = b.dataset.m; f.at = 0; opt.again(); }; });
  root.querySelectorAll('.hx-kinds button').forEach(b => { b.onclick = () => { f.k = b.dataset.k; f.at = 0; opt.again(); }; });
  draw();
}
function renderHistPage() {
  const runs = getRuns(), x = fullStats(), ws = loadJSON(WSTATS_KEY, {}), s = achStats();
  setPgHead('History', 'Your last 100 games and every word you\'ve ever scored.',
    `<div class="seg" id="hpTabs"><button type="button" data-h="runs" aria-pressed="${histPane === 'runs'}">Runs</button><button type="button" data-h="words" aria-pressed="${histPane === 'words'}">Wordstistics</button></div>`);
  const top = `<div class="hp-stats">
      ${rsTile('Best score', x.best ? x.best.toLocaleString() : '–')}
      ${rsTile('Daily streak', curStreak(), `best ${x.maxStreak}`)}
      ${rsTile('Games', (+ws.runs || runs.length).toLocaleString())}
      ${rsTile('Words scored', s.words.toLocaleString())}
      ${rsTile('Battle wins', x.wins, x.bigWins ? `${x.bigWins} in big battles` : '')}
    </div>`;
  if (histPane === 'words') {
    pgBody.innerHTML = top + `<div class="pg-card">${wordStatsHTML()}</div>`;
    wireWordStats();
  } else {
    if (histF.m === null) histF.m = runs.length ? runVar(runs[0]) : 'all';
    histView(pgBody, runs, histF, { top, detail: 'hpDetail', again: renderHistPage });
  }
  $('#hpTabs').querySelectorAll('button').forEach(b => { b.onclick = () => { histPane = b.dataset.h; renderHistPage(); }; });
}

