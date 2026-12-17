/* ================= Run history & Wordstistics ================= */
const RUNS_KEY = 'wordfall-runs', WSTATS_KEY = 'wordfall-wordstats', RUNS_MAX = 100;
function loadJSON(k, d) { try { const v = JSON.parse(store.get(k) || 'null'); return v && typeof v === 'object' ? v : d; } catch { return d; } }
// Saved runs, parsed once each time they change: going back to the home screen used to parse the whole history
// (up to 100 runs) four times. Callers get their own array, but the runs in it are shared, so don't change them.
// A function declaration with the key spelled out, because modeBests() calls it while the page is still starting.
function savedRuns() {
  const raw = store.get('wordfall-runs'), m = savedRuns.memo;
  if (m && m.raw === raw) return m.runs;
  let r = null;
  try { r = JSON.parse(raw || 'null'); } catch {}
  savedRuns.memo = { raw, runs: Array.isArray(r) ? r.filter(x => x && typeof x === 'object') : [] };
  return savedRuns.memo.runs;
}
// Your best score in each game mode (Classic, Bounty, Rot & Thaw…), whichever way you played it.
// (Called while the page is still starting, so it uses only hoisted functions.)
function modeBests() {
  const cs = v => { const n = Math.floor(+v); return n > 0 && n < 1e8 ? n : 0; };
  const saved = loadJSON('wordfall-modebest', {}), m = {}, rs = savedRuns();
  for (const [v, x] of Object.entries(saved)) if (MODES[v] && x && cs(x.s)) m[v] = { s: cs(x.s), p: PACES[x.p] ? x.p : 'normal', at: +x.at || 0, ...(v === 'puzzle' && x.z ? { z: pzSizeOf(x.z) } : {}) };
  // Runs this device remembers count too (older runs, or ones brought back from your account).
  for (const x of Array.isArray(rs) ? rs : []) {
    if (!x || typeof x !== 'object' || x.quit) continue;   // a run you left early is never a record
    const v = MODES[x.variant] ? x.variant : 'classic', sc = cs(x.score);
    if (sc && (!m[v] || sc > m[v].s)) m[v] = { s: sc, p: PACES[x.pace] ? x.pace : 'normal', at: +x.at || 0, ...(isBox(x) ? { z: pzSizeOf(x.size) } : {}) };
  }
  return m;
}
// The score to beat in a mode while you play it. Unlike the record on the menu, a run you left early counts here.
function modeBest(v) {
  return savedRuns().reduce((n, x) => (MODES[x.variant] ? x.variant : 'classic') === v ? Math.max(n, cleanScore(x.score)) : n, (modeBests()[v] || { s: 0 }).s);
}
// Your best score in any mode, for the leaderboard and unlocks.
function noteBest(sc) { if (sc > (+store.get('wordfall-best') || 0)) store.set('wordfall-best', String(sc)); }
// Saved after every run, whether or not it's a new best: History only keeps the last 100 runs, so the run that
// holds the record drops off in the end.
function noteModeBest(e) {
  const m = modeBests(), v = e.variant || 'classic', sc = cleanScore(e.score);
  if (sc && !e.quit && !(m[v] && +m[v].s >= sc)) m[v] = { s: sc, p: e.pace || 'normal', at: e.at || Date.now(), ...(isBox(e) ? { z: pzSizeOf(e.size) } : {}) };
  store.set('wordfall-modebest', JSON.stringify(m));
}
function renderModeBest() {
  const pc = $('#playCard'); if (!pc) return;
  const v = pc.dataset.v || 'classic', b = modeBests()[v], el = $('#pcBest');
  el.classList.toggle('none', !b);
  $('#pcBestV').innerHTML = b ? `${(+b.s || 0).toLocaleString()} ${v === 'puzzle' && b.z ? boxTag(b.z) : paceTag(b.p)}` : 'No runs yet';
}
const getRuns = () => savedRuns().slice();
// Your best run in each mode and way of playing (solo, multi, daily), the whole run, kept apart from the
// last 100 so History can always show it at the top of that mode's runs.
const BESTRUN_KEY = 'wordfall-bestruns';
function noteBestRun(e) {
  if (!e) return;
  const v = MODES[e.variant] ? e.variant : 'classic', k = runKind(e), sc = cleanScore(e.score);
  if (!sc || k === 'ranked' || e.quit || e.onboard) return;   // a run you left early is never a record
  const m = loadJSON(BESTRUN_KEY, {}), id = v + '|' + k, o = m[id];
  if (o && cleanScore(o.score) >= sc) return;
  m[id] = e;
  try { store.set(BESTRUN_KEY, JSON.stringify(m)); } catch {}
}
// Your best run in each mode, whichever way you played it, from the runs kept apart and the last 100 (for your profile).
function myBestRuns() {
  const b = {};
  for (const r of [...Object.values(loadJSON(BESTRUN_KEY, {})), ...getRuns()]) {
    if (!r || typeof r !== 'object' || r.quit || r.onboard || !(+r.at > 0) || !cleanScore(r.score)) continue;
    const v = MODES[r.variant] ? r.variant : 'classic';
    if (!b[v] || cleanScore(r.score) > cleanScore(b[v].score)) b[v] = r;
  }
  return b;
}
// A run's stats for its mode (saved with the run, shown in History).
function modeStats(B, v) {
  const r = B.run;
  if (v === 'amnesia') return { forgot: r.forgot, eaten: r.eaten, saved: r.saved, blankWords: r.blankWords };
  if (v === 'bounty') return { bounties: r.bounties, bountyMax: r.bountyMax, bountyMissed: r.bountyMissed };
  if (v === 'puzzle') return { litWords: r.litWords, crossings: r.crossings, litTiles: B.litCount(), timeUp: !!B.timeUp,
    maxCombo: r.maxCombo || 0, bonusWords: r.bonusWords || 0, wildsUsed: (r.powers && r.powers.wild) || 0, taken: r.bannedHits || 0, box8: 1, rockWords: r.rockWords || 0, gemWords: r.gemWords || 0, mossGrown: r.mossGrown || 0,
    size: B.pzSize || 's', raw: B.bonusDone ? B.rawScore : B.score, box: pzBoxOf(B) };
  if (v === 'chaos') return { events: r.events, blasted: r.blasted, wilds: r.wilds, tilts: r.tilts };
  if (v === 'dig') return { rockBroken: r.rockBroken || 0, oreGold: r.oreGold || 0, oreGems: r.oreGems || 0, oreTnt: r.oreTnt || 0, orePts: B.orePts || 0, digRises: r.digRises || 0, buried: !!B.buried };
  if (v === 'blitz') return { timeAdded: Math.round(r.timeAdded || 0), timeTiles: r.timeTiles || 0, maxBlitz: r.maxBlitz || 0, freezes: (r.powers && r.powers.freeze) || 0, timeUp: !!B.timeUp };
  return {};
}
// Save the run you just played (once), and add its words to your all-time word stats.
function recordRun(B, extra = {}) {
  if (!game || !B) return null;
  if (game.recorded) return game.recorded;
  if (!B.placed) return null;
  const r = B.run;
  const entry = {
    at: Date.now(), mode: game.mode, variant: game.variant, pace: B.pace, royale: !!game.royale, score: B.score,
    ...(game.onboard ? { onboard: true } : {}), ...(game.rnd ? { rnd: true } : {}), ...(game.mode === 'bot' && game.bots[0] ? { botLv: game.bots[0].level } : {}), time: Math.round(B.elapsed),
    words: B.words, placed: B.placed, topStack: B.topStack, longest: B.longest, wotd: B.wotd, wotdHit: B.wotdHit,
    len: r.len, chains: r.chains, maxChain: r.maxChain, vert: r.vert, full: r.full, iceWords: r.iceWords, fireWords: r.fireWords,
    iceThawed: r.iceThawed, iceShattered: r.iceShattered, iceMelted: r.iceMelted, rotted: r.rotted, rottedWords: r.rottedWords,
    burned: r.burned, cashed: r.cashed || 0, powers: r.powers, list: r.list.slice(0, 400), ...modeStats(B, game.variant),
    ...(game.seed != null ? { seed: game.seed >>> 0 } : {}), ...(game.seedWords ? { sw: game.seedWords } : {}), ...(game.mode === 'daily' ? { day: game.day } : {}), ...(game.rk ? { ranked: true, rk: { id: game.rk.id, b: game.rk.bots } } : {}), ...extra,
  };
  game.recorded = entry;
  noteModeBest(entry);   // before the oldest run goes
  store.set(RUNS_KEY, JSON.stringify([entry, ...getRuns()].slice(0, RUNS_MAX)));
  noteBestRun(entry);
  syncRun(entry);
  profPublish();
  const ws = loadJSON(WSTATS_KEY, {});
  ws.runs = (+ws.runs || 0) + 1;
  ws.w = ws.w && typeof ws.w === 'object' ? ws.w : {};
  for (const [w, p] of r.list) { const e = Array.isArray(ws.w[w]) ? ws.w[w] : (ws.w[w] = [0, 0, 0]); e[0]++; e[1] += p; e[2] = Math.max(e[2], p); }
  store.set(WSTATS_KEY, JSON.stringify(ws));
  game.questNews = msAfterRun(entry);
  const gems = runGems(entry);
  if (gems > 0) { const S = prog(); S.earn['run:' + entry.at] = gems; saveProg(); game.questNews.push(`+${gems} gems`); }
  return entry;
}
// Gems for a finished run: 1 for every 250 points (at least 2 once you score, at most 60), and 15 more for winning a battle.
const RUN_GEM_PTS = 250, RUN_GEM_MAX = 60, RUN_GEM_WIN = 15;
function runGems(r) {
  if (!r || game.tut) return 0;
  const sc = Math.max(0, +r.score || 0);
  let g = sc > 0 ? Math.min(RUN_GEM_MAX, Math.max(2, Math.floor(sc / RUN_GEM_PTS))) : 0;
  if (+r.place === 1 && (+r.players || 0) > 1) g += RUN_GEM_WIN;
  return g;
}
const MODE_NAME = r => r.ranked ? 'Ranked' : r.mode === 'daily' ? "Today's drop" : r.mode === 'practice' ? (r.rnd ? 'Random' : 'Practice') : r.mode === 'online' ? 'Online' : (r.rnd ? 'Random · ' : '') + (r.royale ? `Battle of ${+r.players || 8}` : 'Duel');
const fmtWhen = t => new Date(+t || 0).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const UP = w => esc(String(w || '').toUpperCase());
const n0 = v => (+v || 0).toLocaleString();
const rsTile = (k, v, sub = '') => `<div class="rs-t"><span>${k}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`;
const rsBars = len => { const ks = [3, 4, 5, 6], mx = Math.max(1, ...ks.map(k => +len[k] || 0));
  return `<div class="rs-bars">${ks.map(k => { const n = +len[k] || 0;
    return `<div class="rs-bar"><span>${k === 6 ? '6+' : k} letters</span><i>${n ? `<u style="width:${Math.max(1, n / mx * 100).toFixed(0)}%"></u>` : ''}</i><b>${n}</b></div>`; }).join('')}</div>`; };
// Favourite word: the one you scored most often (ties go to the one that earned most).
function favWord(list) {
  const m = new Map();
  for (const e of list || []) { if (!Array.isArray(e)) continue; const x = m.get(e[0]) || [0, 0]; x[0]++; x[1] += +e[1] || 0; m.set(e[0], x); }
  let best = null;
  for (const [w, x] of m) if (!best || x[0] > best[1][0] || (x[0] === best[1][0] && x[1] > best[1][1])) best = [w, x];
  return best;
}
