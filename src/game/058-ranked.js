/* ================= Ranked =================
   Battles of 5 rated with Glicko-2, in seasons of four weeks. On the website the server does it all (supabase/ranked.sql
   and ranked-battles.sql): it gathers up to 4 other players near your rating, picks the match's mode, speed and seed,
   and rates the match once everyone's game has reported. 20 seconds into a search the match starts with whoever is
   there, and ranked bots take the empty seats: a bot's skill follows its rating, games against bots count half and
   can't lift you past grade B. Each player is rated against everyone else in the match: finishing above them is a win
   against them, below a loss. On claude.ai, players meet in a shared queue room (wordfall-rankq) and each game rates
   itself, kept in the player's scores doc (rk). While you search or play, the play card's setup is locked.
   Everything here is declared with function or var, so the play card can ask about Ranked before this part runs. */
var RK_ST = null, RK_UP = false;
// The grades, lowest first (their keys are the old tiers': Bronze to Master).
var RK_TIERS = [['bz', 'D'], ['sv', 'C'], ['gd', 'B'], ['pt', 'A'], ['dm', 'S'], ['ms', 'SS']];
var RK_DIV = ['III', 'II', 'I'], RK_SIGN = { III: '−', II: '', I: '+' }, RK_STEP = 200 / 3, RK_GEMS = [50, 100, 150, 250, 400, 600];
var RK_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.6 9.1l5.8-.8z"/></svg>';
// The strongest ranked bot, for players rated 1900 and up (Hard is 1600; see rkBotLv).
var RK_BOT_X = { label: 'Ranked', think: 700, pick: 1, clear: 1, attackDelay: 1000, blunder: 0, look: 6, hold: 1, smart: true, beat: 0.4, min: 350, panic: 0.12, half: 0.04, ot: 0.06 };
// claude.ai seasons: four weeks each from this day (UTC).
var RK_EPOCH = Date.UTC(2026, 11, 5), RK_LEN = 28 * 864e5;
function rk() { return RK_ST || (RK_ST = { me: null, meAt: 0, err: '', missing: false, loading: null, q: null, m: null, join: null, sum: {}, rows: null, rowsP: null, lrow: null, tok: '' }); }
function rkBusy() { const R = RK_ST; return !!(R && (R.q || R.m)); }
function rkNope() { toast(RK_ST && RK_ST.q ? 'Your setup is locked while you search for a ranked match. Cancel the search to change it.' : 'Your setup is locked during a ranked match.', 'bad'); }
// The account, boards and rooms are declared further down the page. While the page is still starting up (the play card
// can open on Ranked before they exist), Ranked reads as connecting.
function rkLive() { try { return !!(acct && lb && net); } catch (e) { return false; } }
function rkWhere() { return !rkLive() ? '' : window.claude ? 'ai' : lb.self ? 'web' : ''; }

// ---------- tiers ----------
// Grade D under 1200, then 200 points a grade up to SS at 2000. Each grade below SS has three steps (divisions III, II,
// I), shown as −, plain and +: B−, B, B+.
function rkTier(r) {
  r = +r || 0;
  const t = r < 1200 ? 0 : Math.min(5, Math.floor((r - 1000) / 200)), k = RK_TIERS[t][0], name = RK_TIERS[t][1];
  if (t === 5) return { t, k, name, div: '', full: name, frac: 1, to: 0, toName: '' };
  const lo = 1000 + 200 * t, d = Math.max(0, Math.min(2, Math.floor((r - lo) / RK_STEP))), top = lo + (d + 1) * RK_STEP;
  return { t, k, name, div: RK_DIV[d], full: name + RK_SIGN[RK_DIV[d]], frac: Math.max(0, Math.min(1, (r - top + RK_STEP) / RK_STEP)),
    to: Math.max(1, Math.ceil(top - r)), toName: d < 2 ? name + RK_SIGN[RK_DIV[d + 1]] : RK_TIERS[t + 1][1] + (t + 1 < 5 ? RK_SIGN.III : '') };
}
// A grade's badge, s px across: its letter and step in a hexagon of its colour. The pixel menu themes draw their own
// for each size (rk-L for 80px and up, rk-M from 50, rk-S from 28, rk-X below) and step (data-d).
function rkGrade(T) { return (RK_TIERS.find(x => x[0] === T.k) || ['', ''])[1] + (RK_SIGN[T.div] || ''); }
function rkBadge(T, s, cls = '') { return `<i class="rkb ${T.k} rk-${s >= 80 ? 'L' : s >= 50 ? 'M' : s >= 28 ? 'S' : 'X'}${cls ? ' ' + cls : ''}" data-d="${T.div || ''}" style="--s:${s}px" aria-hidden="true">${rkGrade(T)}</i>`; }
const rkTierAt = (t, s, cls) => rkBadge({ k: RK_TIERS[t][0], div: '' }, s, cls);
function rkPlaced(c) { return !!c && c.games >= c.need; }
function rkLeft(ends) {
  const ms = ends - Date.now() + ((RK_ST && RK_ST.me && RK_ST.me.skew) || 0);
  if (ms <= 0) return 'ending now';
  const d = Math.floor(ms / 864e5), h = Math.ceil(ms / 36e5);
  return d >= 1 ? `${d} day${d === 1 ? '' : 's'}` : `${h} hour${h === 1 ? '' : 's'}`;
}
const rkSign = d => (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(Math.round(d));
const rkBar = (T, cls = '') => `<div class="rk-bar ${T.k}${cls}"><i style="width:${Math.round(T.frac * 100)}%"></i></div>`;
const rkToNext = (T, r) => T.t === 5 ? `<b>${n0(Math.round(r))}</b> · the top grade` : `<b>${T.to}</b> point${T.to === 1 ? '' : 's'} to ${esc(T.toName)}`;
// The three badges on the play card: the tier below, yours, the tier above.
function rkTrio(T, big, ring) {
  const lo = Math.max(0, T.t - 1), hi = Math.min(5, T.t + 1);
  return `<div class="rk-badges rk-hex">${T.t > 0 ? rkTierAt(lo, Math.round(big * 0.56), 'dim') : '<i class="rk-sp"></i>'}<span class="${ring ? 'rk-ring' : ''}">${rkBadge(T, big)}</span>${T.t < 5 ? rkTierAt(hi, Math.round(big * 0.56), 'dim') : '<i class="rk-sp"></i>'}</div>`;
}
// In the pixel menu themes the play card's middle is your badge on the board instead (the scene for your grade and step,
// drawn by prk_css in the pixel block), with the progress bar, if any, over its foot; srch: it pulses while you search.
function rkPx(T, prog = '', srch = false) { return `<div class="rk-px"><i class="rk-scene${srch ? ' rk-srch' : ''}" data-k="${T.k}" data-d="${T.div || ''}"></i>${prog}</div>`; }
// Placement: one slot a match, a tick for a win and a cross for a loss (in the order played on this device when known).
function rkSlots(c, s = 46) {
  const need = c ? c.need : 5, done = c ? Math.min(need, c.games) : 0, seq = rkRecent(done);
  const tick = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', cross = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>', eq = '<svg viewBox="0 0 24 24"><path d="M6 9.5h12M6 14.5h12"/></svg>';
  return `<div class="rk-badges rk-slots">${Array.from({ length: need }, (_, i) => { const x = i < done ? seq[i] || (i < c.wins ? 'w' : i < c.wins + c.losses ? 'l' : 'd') : '';
    return `<i class="rkb rk-slot${x ? ' ' + x : ''}" style="--s:${s}px">${x === 'w' ? tick : x === 'l' ? cross : x === 'd' ? eq : i + 1}</i>`; }).join('')}</div>`;
}
// Results of your last n ranked matches on this device, oldest first ('w', 'l' or 'd').
function rkRecent(n) {
  const out = []; if (!n) return out;
  for (const r of getRuns()) { if (!r.ranked || !r.rk || r.rk.w == null) continue; out.unshift(r.rk.w === 1 ? 'w' : r.rk.w === 0 ? 'l' : 'd'); if (out.length >= n) break; }
  return out.length === n ? out : [];
}

// ---------- bots ----------
// A ranked bot's skill follows its rating: Easy at 1000, Normal at 1300, Hard at 1600, the strongest at 1900,
// blended in between.
function rkBotLv(r) {
  const A = [[1000, BOT_LEVELS.easy], [1300, BOT_LEVELS.normal], [1600, BOT_LEVELS.hard], [1900, RK_BOT_X]];
  const x = Math.max(1000, Math.min(1900, +r || 1500)), i = Math.min(2, Math.floor((x - 1000) / 300)), f = (x - A[i][0]) / 300, a = A[i][1], b = A[i + 1][1];
  const mix = k => a[k] + (b[k] - a[k]) * f, out = { label: 'Ranked' };
  for (const k of ['think', 'clear', 'attackDelay', 'blunder', 'hold', 'beat', 'min', 'panic', 'half', 'ot']) out[k] = mix(k);
  out.pick = Math.round(mix('pick')); out.look = Math.round(mix('look')); out.smart = f < 0.5 ? a.smart : b.smart;
  return out;
}

// ---------- server data ----------
const rkNum = (v, lo, hi, d) => { const n = +v; return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
function rkCardClean(c) {
  if (!c || typeof c !== 'object') return null;
  const i = (v, d = 0) => Math.floor(rkNum(v, 0, 1e7, d));
  const p = c.place && typeof c.place === 'object' && +c.place.rank > 0 ? { rank: i(c.place.rank), of: i(c.place.of) } : null;
  return { rating: rkNum(c.rating, 0, 5000, 1500), rd: rkNum(c.rd, 0, 400, 350), games: i(c.games), wins: i(c.wins), losses: i(c.losses), draws: i(c.draws),
    need: i(c.need, 5), peak: rkNum(c.peak, 0, 5000, 0), streak: Math.floor(rkNum(c.streak, -1e5, 1e5, 0)), place: p };
}
function rkMeClean(d) {
  const s = d && d.season || {}, t = v => { const n = Date.parse(v); return Number.isFinite(n) ? n : 0; };
  const now = t(d && d.now);
  return { season: { id: Math.floor(rkNum(s.id, 1, 1e6, 1)), starts: t(s.starts), ends: t(s.ends) || Date.now() + RK_LEN, modes: Array.isArray(s.modes) && s.modes.length ? s.modes.filter(k => MODES[k]) : ['classic'], pace: PACES[s.pace] ? s.pace : 'normal' },
    card: rkCardClean(d && d.card), queued: !!(d && d.queued), skew: now ? now - Date.now() : 0 };
}
// A match from the server: its players (you among them), the ranked bots in the empty seats, and m.opp, the others.
function rkMatchClean(d) {
  const t = v => { const n = Date.parse(v); return Number.isFinite(n) ? n : 0; }, me = chatMe() || '';
  const players = (Array.isArray(d.players) ? d.players : []).filter(p => p && typeof p === 'object' && p.id).slice(0, 5)
    .map(p => ({ id: String(p.id), name: cleanNick(p.name) || 'Player', icon: ICON_BY[p.icon] ? p.icon : 'tile', rating: rkNum(p.rating, 0, 5000, 1500), rd: rkNum(p.rd, 45, 350, 350), host: !!p.host }));
  const bots = (Array.isArray(d.bots) ? d.bots : []).filter(b => b && typeof b === 'object' && /^bot-\d$/.test(b.id)).slice(0, 4)
    .map(b => ({ id: b.id, n: cleanNick(b.n) || 'Bot', r: rkNum(b.r, 0, 5000, 1500) }));
  const mine = players.find(p => p.id === me);
  return { id: String(d.id || ''), season: Math.floor(rkNum(d.season, 1, 1e6, 1)), mode: MODES[d.mode] ? d.mode : 'classic', pace: PACES[d.pace] ? d.pace : 'normal',
    seed: Number(d.seed) >>> 0, host: !!d.host, created: t(d.created) || Date.now(), deadline: t(d.deadline) || Date.now() + 9 * 60000, rating: rkNum(d.rating, 0, 5000, 1500),
    rd: mine ? mine.rd : 350, players, bots, opp: players.filter(p => p.id !== me), started: Array.isArray(d.started) ? d.started.map(String) : null };
}
async function rkRpc(fn, args) {
  if (!acct.sb) throw Object.assign(new Error('offline'), { code: 'offline' });
  const { data, error } = await acct.sb.rpc(fn, args || {});
  if (error) {
    if (/PGRST202|42883|42P01/.test(`${error.code}`)) rk().missing = true;
    throw Object.assign(new Error(error.message || 'error'), { code: error.code });
  }
  return data;
}
const rkWhy = e => e && e.code === 'P0001' && e.message ? e.message.replace(/\.?$/, '.') : "Ranked can't reach the server right now. Try again in a moment.";
// What stops you playing Ranked here, if anything.
function rkGate() {
  if (!rkLive()) return { why: 'Connecting…', off: true };
  const R = rk(), w = rkWhere();
  if (!w) return { why: !lb.ready ? 'Connecting…' : webOff() ? WEB_OFF : "This copy of the game can't play Ranked.", off: true };
  if (!lb.ready || (w === 'web' && !acct.ready)) return { why: 'Connecting…', off: true };
  if (w === 'web') {
    if (!acct.sb) return { why: "Ranked can't reach the server from here.", off: true };
    if (R.missing) return { why: "Ranked switches on once this site's database update has run.", off: true };
    if (!acct.user) return { why: 'Sign in to play Ranked. Your rating is kept with your account.', act: 'sign', btn: 'Sign in to play' };
    if (!acctName()) return { why: 'Pick a username to play Ranked, so your opponents know who they played.', act: 'sign', btn: 'Pick a username' };
  } else {
    if (!lb.db || !lb.uid) return { why: 'Ranked needs you signed in to claude.ai, with access to this page.', off: true };
    if (lb.canWrite === false) return { why: "Your access can't save a rating on this page. Ask the owner for Contributor access.", off: true };
    if (!net.nick) return { why: 'Pick a username so your opponents know who they played.', act: 'sign', btn: 'Pick a username' };
  }
  if (!net.ready) return { why: 'Connecting…', off: true };
  if (!net.lobby) return { why: "Ranked needs live rooms, and they aren't available here.", off: true };
  return { ok: true };
}
async function rkLoad(force) {
  const R = rk();
  if (R.loading) return R.loading;
  if (!force && R.me && Date.now() - R.meAt < 60000) return R.me;
  const w = rkWhere();
  if (!w || !lb.ready || (w === 'web' && (!acct.ready || !acct.sb)) || (w === 'ai' && !lb.db)) return R.me;
  R.loading = (async () => {
    try {
      if (w === 'web') {
        const d = await rkRpc('ranked_me');
        R.me = rkMeClean(d); R.missing = false;
        if (R.me.queued && !R.q) rkRpc('ranked_cancel').catch(() => {});
        if (acct.user) rkRewards();
      } else R.me = rkLocalMe();
      R.meAt = Date.now(); R.err = '';
      rkLifeNote(R.me.card, R.me.season.id);
    } catch (e) { R.err = R.missing ? '' : rkWhy(e); }
    finally { R.loading = null; }
    rkDraw();
    if (R.me) rkRows();
    return R.me;
  })();
  return R.loading;
}
// The season's board: placed players by rating (the top 100).
async function rkRows(force) {
  const R = rk(), sid = R.me && R.me.season.id;
  if (!sid) return null;
  if (!force && R.rows && R.rows.s === sid && Date.now() - R.rows.at < 60000) return R.rows;
  if (R.rowsP) return R.rowsP;
  R.rowsP = (async () => {
    try {
      let list = [];
      if (rkWhere() === 'web') {
        const { data, error } = await acct.sb.from('ranked_board').select('id,name,icon,rating,games,wins,losses,draws,need,peak,streak')
          .eq('season', sid).eq('placed', true).order('rating', { ascending: false }).limit(100);
        if (error) throw error;
        list = (data || []).map(x => ({ id: String(x.id), name: cleanNick(x.name) || 'Player', icon: ICON_BY[x.icon] ? x.icon : 'tile', ...rkCardClean(x) }));
      } else {
        for (const d of lb.docs) { const x = d.id === lb.uid && R.lrow ? R.lrow : rkLocalRaw(d); if (!x || x.s !== sid || x.g < x.n) continue;
          list.push({ id: d.id, name: d.id === lb.uid ? net.nick || d.name : d.name || 'Player', icon: d.id === lb.uid ? myIcon : d.icon || 'tile', ...rkLocalCard(x, true) }); }
        list.sort((a, b) => b.rating - a.rating); list = list.slice(0, 100);
      }
      R.rows = { s: sid, list, at: Date.now() };
    } catch (e) { if (!R.rows || R.rows.s !== sid) R.rows = { s: sid, list: [], at: Date.now(), err: true }; }
    finally { R.rowsP = null; }
    rkHome(); rkLbRefresh();
    return R.rows;
  })();
  return R.rowsP;
}
// Season rewards: your peak tier pays once a season ends (the server checks and keeps the claim).
async function rkRewards() {
  const R = rk(); if (R.rwAt && Date.now() - R.rwAt < 6 * 36e5) return; R.rwAt = Date.now();
  try {
    const { data, error } = await acct.sb.rpc('ranked_reward_pending');
    if (error || !Array.isArray(data)) return;
    for (const p of data) {
      const s = Math.floor(+p.season); if (!(s > 0)) continue;
      const g = await rkRpc('ranked_reward_claim', { p_season: s }).catch(() => 0);
      if (+g > 0) rkPay(s, +g, +p.tier);
    }
  } catch (e) {}
}
function rkPay(season, gems, t) {
  const P = prog(); if (P.earn['rk:' + season]) return;
  P.earn['rk:' + season] = gems; saveProg();
  const name = RK_TIERS[Math.max(0, Math.min(5, Math.floor(t) || 0))][1];
  toast(`Season ${season} is over. You peaked at grade ${name}: +${gems} gems`, 'o');
}
// Lifetime ranked progress on this device, for the Mastery well: placement done, wins, best peak.
function rkLife() { let o; try { o = JSON.parse(store.get('wordfall-rk-life') || '{}') || {}; } catch (e) { o = {}; } return { pl: +o.pl || 0, ws: o.ws && typeof o.ws === 'object' ? o.ws : {}, pk: +o.pk || 0 }; }
function rkLifeNote(c, sid) {
  if (!c || !sid) return;
  const L = rkLife(); let ch = false;
  const pl = rkPlaced(c) ? 5 : Math.min(5, c.games);
  if (pl > L.pl) { L.pl = pl; ch = true; }
  if ((+L.ws[sid] || 0) < c.wins) { L.ws[sid] = c.wins; ch = true; }
  const pk = rkPlaced(c) ? Math.max(c.peak, c.rating) : 0;
  if (pk > L.pk) { L.pk = pk; ch = true; }
  if (ch) store.set('wordfall-rk-life', JSON.stringify(L));
}
const rkLifeWins = () => Object.values(rkLife().ws).reduce((a, b) => a + (+b || 0), 0);

// ---------- claude.ai: seasons from a fixed day, ratings in your scores doc, rated by each game ----------
function rkLocalSeason(now = Date.now()) {
  const id = Math.max(1, Math.floor((now - RK_EPOCH) / RK_LEN) + 1);
  return { id, starts: RK_EPOCH + (id - 1) * RK_LEN, ends: RK_EPOCH + id * RK_LEN, modes: ['classic'], pace: 'normal' };
}
function rkLocalRaw(d) {
  const x = d && d.rk; if (!x || typeof x !== 'object') return null;
  const i = (v, lo, hi, df) => Math.floor(rkNum(v, lo, hi, df));
  return { s: i(x.s, 1, 1e6, 1), r: rkNum(x.r, 0, 5000, 1500), rd: rkNum(x.rd, 45, 350, 350), v: rkNum(x.v, 0.01, 0.2, 0.06), g: i(x.g, 0, 1e6, 0), w: i(x.w, 0, 1e6, 0),
    l: i(x.l, 0, 1e6, 0), d: i(x.d, 0, 1e6, 0), bg: i(x.bg, 0, 1e6, 0), n: i(x.n, 0, 5, 5), pk: rkNum(x.pk, 0, 5000, 0), st: i(x.st, -1e5, 1e5, 0), at: i(x.at, 0, 1e13, 0) };
}
const rkLocalNew = s => ({ s, r: 1500, rd: 350, v: 0.06, g: 0, w: 0, l: 0, d: 0, bg: 0, n: 5, pk: 0, st: 0, at: 0 });
// A new season: halfway back to 1500, unsure again, 3 placement matches. Last season's peak pays out.
function rkLocalRoll(x, sid) {
  if (x.g >= x.n && x.pk > 0) { const t = rkTier(x.pk).t; rkPay(x.s, RK_GEMS[t], t); }
  return { ...rkLocalNew(sid), r: 1500 + (x.r - 1500) / 2, rd: Math.max(250, x.rd), v: x.v, n: 3 };
}
function rkLocalRow() {
  const S = rkLocalSeason(), R = rk(), mine = lb.docs.find(d => d.id === lb.uid);
  let x = R.lrow && R.lrow.at >= ((rkLocalRaw(mine) || {}).at || 0) ? R.lrow : rkLocalRaw(mine);
  if (x && x.s < S.id) x = rkLocalRoll(x, S.id);
  return x && x.s === S.id ? x : null;
}
function rkLocalCard(x, noPlace) {
  const c = { rating: x.r, rd: x.rd, games: x.g, wins: x.w, losses: x.l, draws: x.d, need: x.n, peak: x.pk, streak: x.st, place: null };
  if (!noPlace && x.g >= x.n) {
    const others = lb.docs.filter(d => d.id !== lb.uid).map(rkLocalRaw).filter(o => o && o.s === x.s && o.g >= o.n);
    c.place = { rank: 1 + others.filter(o => o.r > x.r).length, of: others.length + 1 };
  }
  return c;
}
function rkLocalMe() { const x = rkLocalRow(); return { season: rkLocalSeason(), card: x ? rkLocalCard(x) : null, queued: false, skew: 0 }; }
// Glicko-2 for several games at once (as ranked_glicko_n in ranked-battles.sql). games: [{ r, d, s, w }], w weighing
// each game (bot games 0.5). Idle days widen your RD first.
function rkGlickoN(r, rd, vol, games, idle) {
  const Q = 173.7178, TAU = 0.5, mu = (r - 1500) / Q;
  let phi = Math.min(rd, 350) / Q, vs = 0, ds = 0;
  if (idle > 0) phi = Math.min(350 / Q, Math.sqrt(phi * phi + vol * vol * Math.min(idle, 365)));
  for (const x of games) {
    const pj = Math.min(x.d, 350) / Q, g = 1 / Math.sqrt(1 + 3 * pj * pj / (Math.PI * Math.PI)), e = 1 / (1 + Math.exp(-g * (mu - (x.r - 1500) / Q))), w = x.w == null ? 1 : x.w;
    vs += w * g * g * e * (1 - e); ds += w * g * (x.s - e);
  }
  if (vs <= 0) return { r, rd: Math.max(45, Math.min(350, Q * phi)), vol };
  const v = 1 / vs, dlt = v * ds, a = Math.log(vol * vol);
  const f = x => Math.exp(x) * (dlt * dlt - phi * phi - v - Math.exp(x)) / (2 * (phi * phi + v + Math.exp(x)) ** 2) - (x - a) / (TAU * TAU);
  let A = a, B, k = 1;
  if (dlt * dlt > phi * phi + v) B = Math.log(dlt * dlt - phi * phi - v); else { while (f(a - k * TAU) < 0 && k < 60) k++; B = a - k * TAU; }
  let fA = f(A), fB = f(B);
  for (let i = 0; i < 100 && Math.abs(B - A) > 1e-6 && fB !== fA; i++) { const C = A + (A - B) * fA / (fB - fA), fC = f(C); if (fC * fB <= 0) { A = B; fA = fB; } else fA /= 2; B = C; fB = fC; }
  const sig = Math.min(0.2, Math.exp(A / 2)), phis = Math.sqrt(phi * phi + sig * sig), phin = 1 / Math.sqrt(1 / (phis * phis) + 1 / v);
  return { r: 1500 + Q * (mu + phin * phin * ds), rd: Math.max(45, Math.min(350, Q * phin)), vol: sig };
}
// Places in a match: everyone who stayed above everyone who left, then by score (level scores share a place).
function rkPlaces(rows) { for (const p of rows) p.p = 1 + rows.filter(q => q !== p && (q.l !== p.l ? !q.l : q.sc > p.sc)).length; return rows; }
// Rates a finished claude.ai match into your scores doc, against everyone else in it. Same rules as the server's.
function rkLocalRate(T, left) {
  const S = rkLocalSeason(), x = rkLocalRow() || rkLocalNew(S.id);
  const all = rkPlaces(T.table.map(p => ({ ...p, l: p.me ? !!left : !!p.l }))), me = all.find(p => p.me);
  const idle = x.at ? Math.max(0, (Date.now() - x.at) / 864e5) : 0, gh = [], ga = [];
  for (const p of all) {
    if (p.me) continue;
    const s = me.p < p.p ? 1 : me.p > p.p ? 0 : 0.5;
    if (!p.bot) { gh.push({ r: p.rating, d: p.rd || 350, s, w: 1 }); ga.push({ r: p.rating, d: p.rd || 350, s, w: 1 }); }
    else if (x.r < 1600) ga.push({ r: p.rating, d: 80, s, w: 0.5 });
  }
  const nh = rkGlickoN(x.r, x.rd, x.v, gh, idle), na = rkGlickoN(x.r, x.rd, x.v, ga, idle);
  let r = na.r;
  if (r > 1599.9 && r > nh.r) r = Math.max(nh.r, 1599.9);   // bots can't lift you past grade B
  const s = me.p !== 1 ? 0 : all.filter(p => p.p === 1).length > 1 ? 0.5 : 1;
  const y = { ...x, s: S.id, r, rd: na.rd, v: na.vol, g: x.g + 1, w: x.w + (s === 1), l: x.l + (s === 0), d: x.d + (s === 0.5), bg: x.bg + (T.bots ? 1 : 0),
    st: s === 1 ? Math.max(x.st, 0) + 1 : s === 0 ? Math.min(x.st, 0) - 1 : 0, pk: x.g + 1 >= x.n ? Math.max(x.pk, r) : x.pk, at: Date.now() };
  const R = rk(); R.lrow = y;
  lb.chain = lb.chain.then(async () => {
    const ref = lb.db.doc('scores/' + lb.uid), snap = await ref.get(), cur = snap.exists ? snap.data() || {} : {};
    await ref.set({ ...cur, name: net.nick, icon: myIcon, rk: y });
  }).catch(() => {});
  R.me = rkLocalMe(); R.meAt = Date.now();
  return { state: 'rated', result: { place: me.p, of: all.length, delta: r - x.r, after: r, mine: me.sc, st: left ? 'left' : 'rated' },
    outcome: all.slice().sort((a, b) => a.p - b.p || b.sc - a.sc).map(p => ({ id: p.me ? 'me' : p.key, n: p.name, s: p.sc, p: p.p, l: p.l, h: !p.bot })), card: R.me.card };
}
// The claude.ai queue: everyone searching sits in one room, and every game works out the same groups from it. Oldest
// first, each player gathers the closest-rated others in range (either one's range will do; ranges widen the longer
// you wait), up to 5. A group starts once it's full, or once its oldest player has waited 20 seconds (ranked bots take
// the empty seats), and its oldest player starts it. Returns your group if you're to start it now.
function rkLocalGroup(all) {
  const now = Date.now(), rj = p => +p.presence.rj || now, rr = p => +p.presence.rr || 1500;
  const wait = p => Math.max(0, (now - rj(p)) / 1000), rng = p => Math.min(400, 100 + 10 * wait(p));
  const qs = all.slice().sort((a, b) => (rj(a) - rj(b)) || (a.peer < b.peer ? -1 : 1)), used = new Set();
  for (const a of qs) {
    if (used.has(a.peer)) continue;
    const g = [a], uids = new Set([a.presence.uid]);
    const near = qs.filter(b => b !== a && !used.has(b.peer) && Math.abs(rr(b) - rr(a)) <= Math.max(rng(a), rng(b)))
      .sort((x, y) => (Math.abs(rr(x) - rr(a)) - Math.abs(rr(y) - rr(a))) || (rj(x) - rj(y)));
    for (const b of near) if (g.length < 5 && !uids.has(b.presence.uid)) { uids.add(b.presence.uid); g.push(b); }
    if (g.length < 5 && wait(a) < 20) continue;
    for (const p of g) used.add(p.peer);
    if (g.some(p => p.sameTab)) return a.sameTab ? g : null;
  }
  return null;
}
async function rkLocalQueue() {
  const R = rk(), q = R.q;
  try { if (net.r) await leaveRoom(); if (R.q !== q) return; await joinRoom(net.nick, 'rankq'); }
  catch (e) { if (R.q === q) { R.q = null; R.err = "Couldn't reach the ranked queue. Try again in a moment."; rkDraw(); toast(R.err, 'bad'); } return; }
  if (R.q !== q) { rkLeaveRoom(); return; }
  net.rk = 'q';
  const c = R.me.card; q.rr = c ? c.rating : 1500; q.rd = c ? c.rd : 350;
  net.r.presence({ st: 'rkq', rr: Math.round(q.rr), rd: Math.round(q.rd), rs: R.me.season.id, rj: q.t0 }).catch(() => {});
  rkLocalTick();
}
function rkLocalTick() {
  const R = rk(), q = R.q; if (!q || !net.r) return;
  clearTimeout(q.t);
  const waited = (Date.now() - q.t0) / 1000, sid = R.me.season.id, rng = Math.min(400, Math.round(100 + 10 * waited)), me = chatMe();
  const all = roomPeers().filter(p => p.presence && p.presence.st === 'rkq' && p.presence.rs === sid && p.presence.uid);
  const near = new Set(all.filter(p => !p.sameTab && p.presence.uid !== me && Math.abs((+p.presence.rr || 1500) - q.rr) <= rng).map(p => p.presence.uid));
  q.w = { waited, range: rng, searching: all.length, found: Math.min(5, 1 + near.size), bot_in: Math.max(0, Math.round(20 - waited)) };
  const G = net.myPeer ? rkLocalGroup(all) : null;
  if (G && G.length > 1) {
    if (Date.now() - (q.sent || 0) > 4000) {
      q.sent = Date.now();
      const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8), rr = p => Math.round(+p.presence.rr || 1500);
      const mean = G.reduce((a, p) => a + rr(p), 0) / G.length, names = shuffled(BOT_NAMES);
      net.r.emit('start', { seed: (Math.random() * 2 ** 31) | 0, mid: rkMid(id), sw: '', ids: G.map(p => p.peer), host: net.myPeer, variant: 'classic', pz: pzSize, pace: 'normal', rk: id,
        bots: Array.from({ length: 5 - G.length }, (_, i) => ({ id: 'bot-' + i, name: names[i], level: 'hard', r: Math.round(mean + Math.random() * 120 - 60) })),
        rq: { s: sid, p: G.map(p => [p.peer, rr(p), Math.round(+p.presence.rd || 350), String(p.presence.uid)]) } }).catch(() => {});
    }
  } else if (G) {
    // Nobody near you: four ranked bots near your rating fill the lobby.
    R.q = null;
    net.r.presence({ st: 'lobby' }).catch(() => {});
    const names = shuffled(BOT_NAMES);
    rkMatch({ local: true, id: 'c' + Date.now().toString(36), season: sid, mode: 'classic', pace: 'normal', seed: (Math.random() * 2 ** 31) | 0, host: true, created: Date.now(), deadline: Date.now() + 9 * 60000,
      rating: q.rr, rd: q.rd, players: [], opp: [], bots: names.slice(0, 4).map((n, i) => ({ id: 'bot-' + i, n, r: Math.round(q.rr + Math.random() * 120 - 60) })) });
    return;
  }
  rkDraw();
  q.t = setTimeout(rkLocalTick, 1000);
}
// A start from the queue room with you in its group: it becomes your match.
function rkLocalAccept(d) {
  const R = rk(), x = d.rq; if (!x || typeof x !== 'object' || !Array.isArray(x.p)) return false;
  const P = x.p.filter(a => Array.isArray(a) && typeof a[0] === 'string').slice(0, 5), mine = P.find(a => a[0] === net.myPeer);
  if (!mine || +x.s !== R.me.season.id) return false;
  const bots = (Array.isArray(d.bots) ? d.bots : []).filter(b => b && /^bot-\d$/.test(b.id)).slice(0, 4).map(b => ({ id: b.id, n: cleanNick(b.name) || 'Bot', r: rkNum(b.r, 0, 5000, 1500) }));
  const opp = P.filter(a => a !== mine).map(a => { const p = net.peers.find(q => q.peer === a[0]), pr = (p && p.presence) || {};
    return { id: String(a[3] || pr.uid || a[0]), peer: a[0], name: peerNick(p), icon: ICON_BY[pr.ic] ? pr.ic : 'tile', rating: rkNum(a[1], 0, 5000, 1500), rd: rkNum(a[2], 45, 350, 350) }; });
  clearTimeout(R.q.t); R.q = null;
  R.m = { id: d.rk, season: +x.s, mode: 'classic', pace: 'normal', seed: d.seed >>> 0, host: d.host === net.myPeer, created: Date.now(), deadline: Date.now() + 9 * 60000,
    rating: rkNum(mine[1], 0, 5000, 1500), rd: rkNum(mine[2], 45, 350, 350), players: [], bots, opp, local: true };
  return true;
}

// ---------- searching ----------
function rkPlay() {
  const R = rk();
  if (R.q) { rkCancel(); return; }
  if (R.m) return;
  const g = rkGate();
  if (!g.ok) { if (g.act === 'sign') openPage('settings', { sec: 'profile' }); return; }
  if (netUp() && net.r && !net.rk) { roomGuard(() => rkSearch()); return; }
  rkSearch();
}
async function rkSearch() {
  const R = rk();
  if (R.q || R.m || !rkGate().ok) return;
  if (game && !game.over && game.me && game.me.phase !== 'over' && titleEl.hidden) return;
  const q = { t0: Date.now(), w: null, errs: 0, t: 0 };
  R.q = q; R.err = '';
  rkDraw();
  if (!R.me || Date.now() - R.meAt > 120000) await rkLoad(true);
  if (R.q !== q) return;
  if (!R.me) { R.q = null; rkDraw(); toast(R.err || "Ranked can't reach the server right now.", 'bad'); return; }
  q.t0 = Date.now();
  if (rkWhere() === 'ai') rkLocalQueue(); else rkPoll();
}
async function rkPoll() {
  const R = rk(), q = R.q; if (!q) return;
  let d = null;
  try { d = await rkRpc('ranked_find'); }
  catch (e) {
    if (R.q !== q) return;
    if (e.code === 'P0001' || ++q.errs >= 3) { R.q = null; R.err = rkWhy(e); rkDraw(); toast(R.err, 'bad'); return; }
    q.t = setTimeout(rkPoll, 3000); return;
  }
  if (R.q !== q) return;
  q.errs = 0;
  // A match without a player list comes from the one-on-one server: call it off until ranked-battles.sql has run.
  if (d && d.state === 'match' && !Array.isArray(d.players)) { R.q = null; R.missing = true; rkRpc('ranked_cancel').catch(() => {}); rkDraw(); toast(rkGate().why, 'bad'); return; }
  if (d && d.state === 'match') { R.q = null; rkMatch(d); return; }
  q.w = d && typeof d === 'object' ? d : null;
  rkDraw();
  q.t = setTimeout(rkPoll, 2000);
}
function rkCancel() {
  const R = rk(), q = R.q; if (!q) return;
  clearTimeout(q.t); R.q = null; rkDraw();
  if (rkWhere() === 'web') rkRpc('ranked_cancel').catch(() => {}); else rkLeaveRoom();
}
const rkMid = id => hashStr('wordfall-rk:' + id) >>> 0;
async function rkLeaveRoom() { if (netUp() && net.r && net.rk) { net.rk = ''; await leaveRoom(); } }
// Leaves this ranked room a little later, unless you've moved on to another room by then.
function rkLeaveLater(ms) { const r = net.r; setTimeout(() => { if (net.r === r) rkLeaveRoom(); }, ms); }

// ---------- the match ----------
async function rkMatch(d) {
  const R = rk(), m = d && d.local ? d : rkMatchClean(d);
  R.m = m; R.join = null; rkDraw();
  if (rkWhere() === 'web') acct.sb.auth.getSession().then(({ data }) => { R.tok = (data && data.session && data.session.access_token) || ''; }, () => {});
  // Nobody else in the lobby: a battle against the ranked bots, played here.
  if (!m.opp.length) {
    if (rkWhere() === 'ai') rkLeaveRoom(); else rkRpc('ranked_start', { p_match: m.id, p_ids: [chatMe()] }).catch(() => {});
    rkBotGo(m); return;
  }
  try { if (net.r) await leaveRoom(); await joinRoom(net.nick, 'rk' + m.id.replace(/[^a-z0-9]/gi, '').slice(0, 12).toLowerCase()); }
  catch (e) { if (R.m === m) { R.m = null; rkDraw(); toast("Couldn't join that match, so it won't count. Try again.", 'bad'); rkRpc('ranked_cancel').catch(() => {}); } return; }
  if (R.m !== m) { leaveRoom(); return; }
  net.rk = m.id;
  R.join = { t0: Date.now(), sent: 0, t: 0, told: false };
  rkJoinTick();
}
// Everyone joins the match's room. The host starts the match once all the others are in it, or after 12 seconds with
// whoever is (the bots play either way), and tells the server who started.
function rkJoinTick() {
  const R = rk(), m = R.m, j = R.join;
  if (!m || !j || !m.opp.length) return;
  clearTimeout(j.t);
  if (game && game.rk && game.rk.id === m.id) return;
  const want = new Set(m.opp.map(p => p.id)), got = [], seen = new Set();
  if (net.r && net.myPeer) for (const p of roomPeers()) { const u = p.presence && p.presence.uid; if (!p.sameTab && want.has(u) && !seen.has(u)) { seen.add(u); got.push(p); } }
  const age = Date.now() - j.t0;
  if (m.host && Date.now() - j.sent > 3000 && (got.length === want.size || (age > 12000 && (got.length || m.bots.length)))) {
    j.sent = Date.now();
    const ids = [chatMe(), ...got.map(p => String(p.presence.uid))];
    net.r.emit('start', { seed: m.seed, mid: rkMid(m.id), sw: '', ids: [net.myPeer, ...got.map(p => p.peer)], host: net.myPeer, variant: m.mode, pz: pzSize, pace: m.pace, rk: m.id,
      bots: m.bots.map(b => ({ id: b.id, name: b.n, level: 'hard', r: b.r })) })
      .then(() => { if (!j.told) { j.told = true; rkRpc('ranked_start', { p_match: m.id, p_ids: ids }).catch(() => {}); } }, () => { j.sent = 0; });
  }
  if (age > (m.host ? 20000 : 25000)) { rkNoShow(); return; }
  j.t = setTimeout(rkJoinTick, 400);
}
async function rkNoShow() {
  const R = rk(), m = R.m; if (!m) return;
  let d = null;
  if (rkWhere() === 'web') { try { d = await rkRpc('ranked_noshow', { p_match: m.id }); } catch (e) {} }
  if (R.m !== m || (game && game.rk && game.rk.id === m.id)) return;
  const missed = !!(d && Array.isArray(d.started) && !d.started.map(String).includes(chatMe() || ''));
  if (d && d.state === 'match' && !missed && Date.now() - m.created < 40000) { R.join.t = setTimeout(rkNoShow, 3000); return; }
  await rkLeaveRoom();
  if (R.m !== m) return;
  R.m = null; R.join = null; rkDraw();
  toast(missed ? "That match started without you, so it doesn't count. Searching again." : m.host ? "The other players didn't join, so that match doesn't count. Searching again." : "That match didn't start, so it doesn't count. Searching again.", '');
  rkSearch();
}
// Ranked start messages: only the match you were given, with the server's mode, speed and seed. An ordinary room
// start never lands in a ranked room.
function rkNetOk(d) {
  const R = RK_ST, m = R && R.m;
  if (!d.rk) return !(m || (netUp() && net.rk));
  if (typeof d.rk !== 'string') return false;
  if (m && m.opp.length) return d.rk === m.id && (d.seed >>> 0) === m.seed && d.variant === m.mode && d.pace === m.pace;
  if (R && R.q && d.rq && rkWhere() === 'ai' && net.rk === 'q') return rkLocalAccept(d);
  return false;
}
// What the game keeps about its ranked match: everyone else in it (user ids, or bot ids for the bots) and your rating.
function rkTag(m) {
  const R = rk(), c = R.me && R.me.card;
  const others = [...m.opp.map(p => ({ key: p.id, peer: p.peer || '', name: p.name, icon: p.icon, rating: p.rating, rd: p.rd, bot: false })),
    ...m.bots.map(b => ({ key: b.id, peer: '', name: b.n, icon: 'tile', rating: b.r, rd: 80, bot: true }))];
  return { id: m.id, solo: !m.opp.length, bots: m.bots.length, season: m.season, mode: m.mode, pace: m.pace, deadline: m.deadline, rating: m.rating, rd: m.rd || (c ? c.rd : 350),
    local: rkWhere() === 'ai', others, before: c ? { ...c } : null, t0: performance.now(), mid: 0 };
}
function rkOnStart(d) {
  const R = rk(); if (!game || !R.m) return;
  game.rk = rkTag(R.m); game.rk.mid = net.match ? net.match.mid : 0;
  if (R.join) clearTimeout(R.join.t);
  R.join = null; rkDraw();
}
// A battle against ranked bots only: the server's seed, mode and speed, each bot's skill following its rating.
function rkBotGo(m) {
  const v = m.mode;
  playTransition('Ranked', () => {
    if (rk().m !== m) return;
    bankLiveGame();
    hideEnd();
    game = { mode: 'bot', royale: false, variant: v, pzSize, me: null, bots: [], over: false, outAt: {}, finale: false, seedWords: '', rnd: false, seed: m.seed, pace: paceFor(v, m.pace), bans: v === 'puzzle' ? new Set() : null, rk: rkTag(m) };
    game.wotd = runWotd(m.seed);
    game.me = new Board({ seed: m.seed, ...modeOpts(v, true), hooks: myHooks(), variant: v, wotd: game.wotd, pace: game.pace, mseed: m.seed }); runTicket(game);
    m.bots.forEach((x, i) => { const b = makeBot(x.id, x.n, 'hard', m.seed ^ Math.imul(0x9e3779b9, i + 1)); b.lv = rkBotLv(x.r); game.bots.push(b); });
    game.best = modeBest(game.variant);
    paused = false;
    setLayout(); buildOpps(); updatePanels();
    closeModal(); hideTitle();
    startCount(game, countFrom());
  }, { variant: v, vs: true });
}
// An online ranked match whose host never turned up: called off, back to searching.
function rkGhost() {
  const g = game, T = g.rk; if (T.done) return;
  T.done = true; g.over = true;
  if (rkWhere() === 'web') rkRpc('ranked_noshow', { p_match: T.id }).catch(() => {});
  rkLeaveRoom();
  const R = rk(); R.m = null; R.join = null;
  showMenu(false);
  toast("The match's host didn't turn up, so it doesn't count. Searching again.", '');
  setTimeout(() => { setPlayTab('ranked'); rkSearch(); }, 700);
}
function rkTick() {
  const R = RK_ST; if (!R || !RK_UP) return;
  if (R.q) { rkPane(); rkPlayBtn(); }
  const g = game;
  if (g && g.rk && !g.rk.solo && g.mode === 'online' && !g.over && !g.counting && net.match && !net.match.roster.size && !(isHost() && net.match.bots.length) && performance.now() - g.rk.t0 > 22000) rkGhost();
  // Refresh now and then while the home page shows Ranked.
  if (titleShown() && !R.q && !R.m && R.me && Date.now() - R.meAt > 120000 && (playTab === 'ranked' || lb.hbView === 'ranked')) rkLoad(true);
}

// ---------- leaving and the end ----------
function rkBeacon(fn, args) {
  try {
    const tok = rk().tok; if (!tok || !WF_SUPABASE.url) return;
    fetch(`${WF_SUPABASE.url}/rest/v1/rpc/${fn}`, { method: 'POST', keepalive: true, headers: { apikey: WF_SUPABASE.key, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(args) }).catch(() => {});
  } catch (e) {}
}
// Leaving a ranked match puts you last in it.
function rkForfeit(beacon) {
  const g = game, T = g && g.rk; if (!T || T.done || g.over) return;
  T.done = true; T.left = true;
  const R = rk(); R.m = null; R.join = null;
  if (rkWhere() === 'web') {
    const args = { p_match: T.id, p_score: Math.max(0, Math.floor(g.me.score) || 0), p_seen: {}, p_final: false, p_left: true, p_mode: g.variant, p_pace: g.pace };
    if (beacon) rkBeacon('ranked_report', args);
    else rkRpc('ranked_report', args).then(d => rkGot(T, d), () => {});
  } else { T.table = rkTable(rankBattlers()); rkGot(T, rkLocalRate(T, true)); }
  rkDraw();
}
function rkConfirmQuit() {
  openModal(`<h2>Leave this ranked match?</h2>
    <p>Leaving puts you last in this match, below everyone who stays, and your rating changes to match.</p>
    <div class="btnrow"><button class="btn" id="mKeep" type="button">Keep playing</button><button class="btn ghostb quitb" id="mQuit" type="button">Leave and place last</button></div>`);
  $('#mKeep').onclick = resumeGame;
  $('#mQuit').onclick = () => {
    const online = game.mode === 'online' && net.r && net.match;
    rkForfeit(false);
    if (online) net.r.emit('bye', { m: net.match.mid }).catch(() => {});
    bankLiveGame(); if (game) game.over = true;
    rkLeaveLater(800);
    showMenu(false);
  };
  $('#mKeep').focus();
}
function rkPageHide() { if (game && game.rk && !game.over) rkForfeit(true); }
function rkWordStats(B) {
  const l = (B.run && B.run.list) || []; let bw = null;
  for (const e of l) if (e && (!bw || (+e[1] || 0) > bw[1])) bw = [String(e[0]), +e[1] || 0];
  return { sc: Math.floor(B.score) || 0, w: B.words || 0, lo: B.longest || '', bw, v: (B.run && B.run.vert) || 0, ch: (B.run && B.run.chains) || 0, t: Math.round(B.elapsed || 0) };
}
const rkOrd = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const rkList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
// The match's players as Ranked keeps them, from the game's standings: user id (bot id for a bot), name, rating,
// score, and whether they left (dropped out of the room mid-match).
function rkTable(ranked) {
  const T = game.rk, mp = game.mode === 'online' && net.match ? matchPeers() : [];
  return ranked.map(p => {
    const me = p.kind === 'me', bot = p.kind === 'bot' || p.kind === 'rbot', x = mp.find(q => q.peer === p.id);
    const pr = (x && x.presence) || ((net.peers.find(q => q.peer === p.id) || {}).presence) || {};
    const o = me ? null : T.others.find(y => bot ? y.key === p.id : y.peer === p.id || (!!pr.uid && y.key === String(pr.uid))) || null;
    return { key: me ? 'me' : o ? o.key : bot ? p.id : String(pr.uid || p.id), peer: p.kind === 'peer' ? p.id : '', name: me ? net.nick || 'You' : o ? o.name : p.name,
      icon: me ? myIcon : o ? o.icon : ICON_BY[pr.ic] ? pr.ic : 'tile', rating: me ? T.rating : o ? o.rating : 1500, rd: me ? T.rd : o ? o.rd : 350, bot, me,
      sc: Math.max(0, Math.floor(p.score) || 0), alive: !!p.alive, l: !!(x && x.lost && !['out', 'done'].includes(x.presence.st)) };
  });
}
// Everyone's end-of-match summary (final score and words), riding on the attack topic. The host's carries its bots' too.
function rkSumIn(msg) {
  const d = msg.data || {}, R = rk();
  if (msg.sameTab || !net.match || d.m !== net.match.mid || !net.match.ids.includes(msg.peer)) return;
  const word = v => String(v || '').replace(/[^a-z]/gi, '').slice(0, 24).toLowerCase(), num = v => Math.max(0, Math.min(1e8, Math.floor(+v) || 0));
  const clean = x => x && typeof x === 'object' ? { sc: num(x.sc), w: num(x.w), lo: word(x.lo), bw: Array.isArray(x.bw) && word(x.bw[0]) ? [word(x.bw[0]), num(x.bw[1])] : null, v: num(x.v), ch: num(x.ch), t: num(x.t) } : null;
  const S = R.sum[d.m] || (R.sum[d.m] = {});
  S[msg.peer] = clean(d);
  if (msg.peer === net.match.host && d.bs && typeof d.bs === 'object') for (const b of net.match.bots) { const x = clean(d.bs[b.id]); if (x) S[b.id] = x; }
  if (endCtx && endCtx.rk && endCtx.rk.mid === d.m) renderEndBody();
}
// Final scores, from the others' own summaries where they've arrived, and your place among them.
function rkScore(T) {
  const S = rk().sum[T.mid] || {};
  for (const p of T.table) { const s = p.me ? null : S[p.peer || p.key]; if (s) p.sc = s.sc; }
  const me = T.table.find(p => p.me); if (me) me.l = !!T.left;
  rkPlaces(T.table);
  T.mine = me ? me.sc : 0; T.place = me ? me.p : T.table.length; T.of = T.table.length;
}
// The match is over: tell the others your summary, report to the server, then show the results.
function rkEnd(ranked, place, reason, unl) {
  const g = game, T = g.rk, R = rk();
  T.table = rkTable(ranked); T.reason = reason;
  T.stats = { me: rkWordStats(g.me) };
  for (const b of g.bots) T.stats[b.id] = rkWordStats(b.board);
  rkScore(T);
  T.state = 'wait';
  if (!T.solo && net.r && net.match) {
    const bs = {}; for (const b of g.bots) bs[b.id] = { ...T.stats[b.id], sc: Math.floor(b.board.total()) || 0 };
    net.r.emit('attack', { kind: 'sum', m: net.match.mid, ...T.stats.me, sc: T.mine, ...(g.bots.length ? { bs } : {}) }).catch(() => {});
  }
  R.m = null; R.join = null; rkDraw();
  // A moment for the others' summaries to arrive, so the server sees everyone's final scores.
  setTimeout(() => rkReport(T), T.solo ? 0 : 1500);
  if (!T.solo) rkLeaveLater(6000);
  endSequence(() => rkShowEnd(T, ranked, place, reason, unl));
}
async function rkReport(T) {
  if (T.done) return; T.done = true;
  rkScore(T);
  if (T.local) { rkGot(T, rkLocalRate(T, false)); return; }
  const S = rk().sum[T.mid] || {}, seen = {};
  for (const p of T.table) if (!p.me) seen[p.key] = p.sc;
  const fin = T.table.every(p => p.me || p.bot || !!S[p.peer]);
  let d = null;
  for (let i = 0; i < 3 && !d; i++) {
    try { d = await rkRpc('ranked_report', { p_match: T.id, p_score: T.mine, p_seen: seen, p_final: fin, p_left: false, p_mode: T.mode, p_pace: T.pace }); }
    catch (e) { if (e.code === 'P0001') { T.err = rkWhy(e); break; } await new Promise(r => setTimeout(r, 1500)); }
  }
  if (!d && !T.err) T.err = "Your result didn't reach the server. The others' results still rate the match.";
  rkGot(T, d);
}
function rkGot(T, d) {
  const R = rk();
  if (d && d.card && R.me) { R.me.card = rkCardClean(d.card); rkLifeNote(R.me.card, R.me.season.id); }
  const st = d && d.state, x = d && d.result;
  if (st === 'rated' && x && (x.st === 'disputed' || x.st === 'noshow')) T.state = x.st === 'noshow' ? 'cancelled' : 'disputed';
  else if (st === 'rated' && x) {
    if (Array.isArray(d.outcome)) T.out = d.outcome.slice(0, 5).filter(o => o && typeof o === 'object')
      .map(o => ({ id: String(o.id || ''), n: cleanNick(o.n) || 'Player', s: Math.max(0, Math.floor(+o.s) || 0), p: Math.max(1, Math.floor(+o.p) || 1), l: !!o.l, h: !!o.h }));
    T.res = { place: Math.max(1, Math.floor(+x.place) || 1), of: Math.max(1, Math.floor(+x.of) || 1), delta: +x.delta || 0, after: +x.after || 0, left: x.st === 'left',
      tie: !!T.out && T.out.filter(o => o.p === 1).length > 1 };
    T.state = 'rated';
    rkPatchRun(T);
    if (T.left && !(endCtx && endCtx.rk === T)) toast(`Ranked: ${rkSign(T.res.delta)} for leaving`, 'bad');
    rkRows(true);
  } else if (st === 'void' || st === 'cancelled') T.state = st;
  else if (T.err && !d) T.state = 'error';
  else if (!T.local) {
    T.state = 'wait';
    clearTimeout(T.pt);
    if (Date.now() < T.deadline + 3 * 60000) T.pt = setTimeout(async () => { let y = null; try { y = await rkRpc('ranked_result', { p_match: T.id }); } catch (e) {} rkGot(T, y); }, 3000);
    else T.state = 'late';
  }
  if (endCtx && endCtx.rk === T) renderEndBody();
  rkDraw();
}
// The run in History gets its place and rating change once the server has them.
function rkPatchRun(T) {
  const runs = getRuns(), r = runs.find(x => x.ranked && x.rk && x.rk.id === T.id); if (!r || !T.res) return;
  r.rk.d = Math.round(T.res.delta * 10) / 10; r.rk.a = Math.round(T.res.after * 10) / 10; r.rk.p = T.res.place;
  r.rk.w = T.res.place !== 1 ? 0 : T.res.tie ? 0.5 : 1;
  store.set(RUNS_KEY, JSON.stringify(runs));
}
function rkShowEnd(T, ranked, place, reason, unl) {
  const me = game.me, head = T.left ? 'Defeat' : T.place === 1 ? 'Victory' : rkOrd(T.place) + ' place';
  showEnd({ kind: 'battle', rk: T, mode: game.mode, online: game.mode === 'online', v: game.variant, rec: game.recorded, score: T.mine, words: me.words, time: me.elapsed, best: game.best,
    newBest: false, unlocked: unl, quests: questNews(), head, place, n: ranked.length, win: T.place === 1 && !T.left,
    stand: ranked.map(r => ({ name: r.name, score: r.score, alive: r.alive, me: r.kind === 'me', bot: r.kind === 'bot' || r.kind === 'rbot' })),
    share: `Wordfall Ranked · ${rkOrd(T.place)} of ${T.of} · ${n0(T.mine)} pts\n${chBase()}` });
}
// The results screen's main view: your place, all the players with their tier and score, your rank (live: it fills in
// when the server rates the match), the score-over-time chart and everyone's words.
function rkEndHTML(c) {
  const T = c.rk, S = rk().sum[T.mid] || {}, me = chatMe();
  if (T.state === 'wait' && !T.done) rkScore(T);
  const rows = T.table.map(p => {
    const o = T.out && T.out.find(x => p.me ? x.id === me || x.id === 'me' : x.id === p.key);
    return { ...p, sc: o ? o.s : p.sc, pl: o ? o.p : p.p || 0, l: o ? o.l : p.l, st: p.me ? T.stats.me : S[p.peer || p.key] || T.stats[p.key] || null };
  }).sort((a, b) => ((a.pl || 9) - (b.pl || 9)) || (b.sc - a.sc));
  const mine = rows.find(r => r.me), pl = (mine && mine.pl) || T.place, top = rows.find(r => !r.me && r.pl === 1), next = rows.find(r => !r.me);
  const tie = rows.filter(r => r.pl === 1).length > 1;
  const [h, cls] = T.left ? ['Defeat', 'loss'] : pl === 1 ? (tie ? ['Draw', 'draw'] : ['Victory', 'win']) : [rkOrd(pl) + ' place', pl <= 3 ? 'draw' : 'loss'];
  const why = T.left ? 'You left the match, so you place last.'
    : (T.reason === 'time' ? "Time's up. " : T.reason === 'out' ? 'Everyone topped out. ' : '')
      + (pl === 1 ? (tie ? `Level at the top with ${esc(top ? top.name : next.name)}.` : `You beat ${esc(next.name)} by ${n0(mine.sc - next.sc)}.`)
        : `${esc(rows[0].name)} won with ${n0(rows[0].sc)}. You finished ${rkOrd(pl)} of ${rows.length}.`);
  const card = r => {
    const Tr = rkTier(r.rating), st = r.l ? ' · left' : !r.alive ? ' · out' : '';
    const sub = r.bot ? `${rkBadge(Tr, 16)}Bot · ${n0(Math.round(r.rating))}${st}` : r.me && !rkPlaced(T.before) ? `Placement · ${n0(Math.round(r.rating))}${st}` : `${rkBadge(Tr, 16)}${esc(Tr.full)} · ${n0(Math.round(r.rating))}${st}`;
    return `<div class="rke-c${r.me ? ' me' : ''}${r.pl === 1 && !r.l ? ' won' : ''}"><span class="rke-pos">${r.pl ? rkOrd(r.pl) : '–'}</span>${iconHTML(r.icon || 'tile', 'lg')}<div class="rke-who"><b>${esc(r.name)}${r.me ? ' <small>(you)</small>' : ''}</b><span>${sub}</span></div><b class="rke-sc">${n0(r.sc)}</b></div>`;
  };
  const best = f => Math.max(0, ...rows.map(r => r.st ? f(r.st) : 0)), bW = best(s => s.w), bL = best(s => s.lo.length), bB = best(s => s.bw ? s.bw[1] : 0);
  const up = (s, f, b) => s && b > 0 && f(s) === b ? ' class="up"' : '';
  const words = `<table class="rke-tab"><thead><tr><th>Player</th><th>Words</th><th>Longest</th><th>Best word</th></tr></thead><tbody>${rows.map(r => { const s = r.st;
    return `<tr${r.me ? ' class="me"' : ''}><td>${esc(r.me ? 'You' : r.name)}</td><td${up(s, x => x.w, bW)}>${s ? n0(s.w) : '–'}</td><td${up(s, x => x.lo.length, bL)}>${s && s.lo ? `${UP(s.lo)}<small>${s.lo.length} letters</small>` : '–'}</td><td${up(s, x => x.bw ? x.bw[1] : 0, bB)}>${s && s.bw ? `${UP(s.bw[0])}<small>+${n0(s.bw[1])}</small>` : '–'}</td></tr>`; }).join('')}</tbody></table>`
    + (rows.some(r => !r.st) ? `<p class="set-note">Some players' words didn't arrive${rows.some(r => !r.st && r.l) ? ': they left before the end' : ''}.</p>` : '');
  const chart = c.rec && c.rec.tl ? tlHTML(c.rec) : '<p class="set-note">No score-over-time chart for this match.</p>';
  return `<div class="rke">
    <div class="rke-hero ${cls}"><h2>${h}</h2><p>${why}</p></div>
    <div class="rke-five" style="--n:${rows.length}">${rows.map(card).join('')}</div>
    <div class="rke-rank" id="rkeRank">${rkRankBox(T)}</div>
    <div class="rke-grid"><div class="pg-card">${chart}</div><div class="pg-card"><h3 class="rs-h">Words</h3>${words}</div></div></div>`;
}
function rkRankBox(T) {
  const R = rk(), c = R.me && R.me.card, sid = T.season, b0 = T.before;
  if (T.state === 'rated' && T.res && c) {
    const r1 = T.res.after, r0 = r1 - T.res.delta, d = T.res.delta, placed = rkPlaced(c), T1 = rkTier(r1);
    const capped = !T.bots ? '' : r0 >= 1600 ? "Games against ranked bots don't count from grade A up." : "Games against ranked bots count half, and can't lift you past grade B.";
    const p0 = b0 && b0.place ? b0.place.rank : 0, p1 = c.place ? c.place.rank : 0;
    const move = p1 && p0 ? (p1 < p0 ? `up ${p1 === 1 ? 'to the top' : p0 - p1}` : p1 > p0 ? `down ${p1 - p0}` : 'no change') : p1 ? 'new on the board' : '';
    const head = placed ? `${rkBadge(T1, 62)}<div><span class="tc-k">Your rank · Season ${sid}</span><h4>${esc(T1.full)}</h4>${rkBar(T1)}<span class="rk-k">${n0(Math.round(r0))} → <b>${n0(Math.round(r1))}</b> · ${rkToNext(T1, r1)}</span>${capped ? `<small class="rke-cap">${capped}</small>` : ''}</div>`
      : `${rkSlots(c, 30)}<div><span class="tc-k">Placement · Season ${sid}</span><h4>${Math.min(c.games, c.need)} of ${c.need} played</h4><span class="rk-k">Your grade shows after ${c.need - c.games} more match${c.need - c.games === 1 ? '' : 'es'}.</span>${capped ? `<small class="rke-cap">${capped}</small>` : ''}</div>`;
    return `${head}<b class="rke-d ${d > 0.05 ? 'up' : d < -0.05 ? 'dn' : ''}">${rkSign(d)}</b>
      <div class="rke-pl"><span class="tc-k">Placement</span><b>${p1 ? '#' + p1 : '–'}</b><small>${p1 ? `of ${n0(c.place.of)} this season${move ? ' · ' + move : ''}` : placed ? '' : 'after placement'}</small></div>`;
  }
  const msg = T.state === 'disputed' ? ['Not rated', "Your score didn't match what the other players saw, so this match doesn't count for you."]
    : T.state === 'void' ? ['Not rated', "Nobody in this match could be rated, so it doesn't count."]
    : T.state === 'cancelled' ? ['Called off', "This match was called off, so it doesn't count."]
    : T.state === 'error' ? ['Not reported', T.err || "Your result didn't reach the server."]
    : T.state === 'late' ? ['Not rated yet', 'The server hasn\'t rated this match yet. Your rank updates once it has.']
    : ['Rating the match…', T.solo || T.local ? 'Working out your new rating.' : `Waiting for the other players' results. If one doesn't come, the match is rated at ${new Date(T.deadline + 2 * 60000).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}.`];
  const Tb = rkTier(T.rating);
  return `${rkBadge(Tb, 62, T.state === 'wait' ? 'rk-pulse' : 'dim')}<div><span class="tc-k">Your rank · Season ${sid}</span><h4>${msg[0]}</h4><span class="rk-k">${msg[1]}</span></div><b class="rke-d">${T.state === 'wait' ? '…' : '±0'}</b><div class="rke-pl"><span class="tc-k">Placement</span><b>${b0 && b0.place ? '#' + b0.place.rank : '–'}</b><small>${b0 && b0.place ? `of ${n0(b0.place.of)}` : ''}</small></div>`;
}

// ---------- drawing: the play card, the home board, the leaderboard page, profiles, History ----------
function rkDraw() {
  if (!RK_UP) return;
  rkPane(); rkPlayBtn(); rkHome();
  try { renderModesTile(); } catch (e) {}
}
function rkStat(k, v, sub = '') { return `<div><span class="tc-k">${k}</span><b>${v}</b>${sub ? `<small>${sub}</small>` : ''}</div>`; }
function rkPane() {
  if (!RK_UP) return;
  const P = document.querySelector('.pc-pane[data-p="ranked"]'); if (!P) return;
  const R = rk(), g = rkGate();
  if (playTab === 'ranked' && g.ok && !R.me && !R.loading && !R.err) rkLoad();
  if (rkWhere() === 'ai' && R.me && !R.q && !R.m && lb.loaded) R.me = rkLocalMe();   // claude.ai: your rating is in the board's docs
  const S = R.me && R.me.season, c = R.me && R.me.card, q = R.q, m = R.m;
  const modeN = S ? S.modes.map(k => MODES[k].name).join(', ') : 'Classic', paceN = S ? PACES[S.pace].name : 'Normal';
  let k = S ? `Ranked · Season ${S.id}` : 'Ranked', name = 'Ranked', desc, art, stats;
  const T = c && rkPlaced(c) ? rkTier(c.rating) : null, rate = c ? c.rating : 1500;
  if (q) {
    const w = q.w || {}, rng = Math.round(+w.range || 100), botIn = Math.max(0, Math.round(w.bot_in != null ? +w.bot_in : 20 - (Date.now() - q.t0) / 1000));
    const found = Math.max(1, Math.min(5, Math.round(+w.found || 1)));
    k = 'Ranked · searching'; name = fmtUp(Date.now() - q.t0);
    desc = `Looking for up to 4 players near ${n0(Math.round(rate))}, within ±${rng}. After 20 seconds the match starts with whoever is here, and ranked bots take the empty seats.`;
    // The pixel scene has to stay a direct child of the art box (.pd-art:has(>.rk-px) positions it), so it sits
    // beside the wrapped trio, not inside it.
    art = T ? `<div class="rk-art rk-hex">${rkTrio(T, 96, true)}</div>${rkPx(T, '', true)}` : `<div class="rk-badges"><span class="rk-ring">${rkSlots(c, 40)}</span></div>`;
    stats = rkStat('Found', `${found} of 5`) + rkStat('Searching', w.searching != null ? `${n0(w.searching)} now` : '–') + rkStat('Bots in', fmtUp(botIn * 1000));
  } else if (m) {
    const nb = m.bots.length, hum = m.opp.length + 1;
    k = 'Ranked · match found'; name = m.opp.length ? `${hum} players` : 'Ranked bots';
    desc = !m.opp.length ? `Nobody near your rating turned up, so ${nb} ranked bots rated near you fill the lobby. Games against bots count half.`
      : `With ${esc(rkList(m.opp.map(p => p.name)))}${nb ? ` and ${nb} ranked bot${nb === 1 ? '' : 's'}` : ''}. Joining the match…`;
    art = `<div class="rk-badges">${rkBadge(rkTier(rate), 60, T ? '' : 'dim')}<span class="rk-vs">vs</span>${[...m.opp.map(p => p.rating), ...m.bots.map(b => b.r)].map(r => rkBadge(rkTier(r), 38)).join('')}</div>`;
    stats = rkStat('Mode', esc(MODES[m.mode].name)) + rkStat('Speed', esc(PACES[m.pace].name)) + rkStat('Lobby', nb ? `${hum} + ${nb} bot${nb === 1 ? '' : 's'}` : `${hum} players`);
  } else if (!g.ok || !R.me) {
    desc = !g.ok ? esc(g.why) : R.err ? esc(R.err) : 'Loading your season…';
    art = `<div class="rk-badges rk-hex">${rkTierAt(1, 54, 'dim')}${rkBadge({ k: 'gd', div: 'II' }, 96)}${rkTierAt(3, 54, 'dim')}</div>${rkPx({ k: 'gd', div: 'II' })}`;
    stats = rkStat('Rating', '–') + rkStat('Season', '–') + rkStat('Rank', '–');
  } else if (!T) {
    name = 'Placement';
    desc = `Win or lose, your first ${c ? c.need : 5} matches set where you start. Battles of 5 in ${esc(modeN)} at ${esc(paceN)} speed. Season ${S.id} ends in ${rkLeft(S.ends)}.`;
    art = `<div class="rk-art">${rkSlots(c)}<div class="rk-prog"><span class="rk-k">Match <b>${Math.min((c ? c.games : 0) + 1, c ? c.need : 5)}</b> of ${c ? c.need : 5} next</span></div></div>`;
    stats = rkStat('Played', `${c ? c.games : 0} of ${c ? c.need : 5}`) + rkStat('Won', n0(c ? c.wins : 0)) + rkStat('Lost', n0(c ? c.losses : 0));
  } else {
    name = T.full;
    desc = `Battles of 5 in ${esc(modeN)} at ${esc(paceN)} speed, against players near your rating. Season ${S.id} ends in ${rkLeft(S.ends)}.`;
    const prog = `<div class="rk-prog">${rkBar(T)}<span class="rk-k">${rkToNext(T, c.rating)}</span></div>`;
    art = `<div class="rk-art rk-hex">${rkTrio(T, 96)}${prog}</div>${rkPx(T, prog)}`;
    stats = rkStat('Rating', n0(Math.round(c.rating))) + rkStat('Season', `${c.wins}–${c.losses}`) + rkStat('Rank', c.place ? '#' + n0(c.place.rank) : '–');
  }
  if ((q && !T) || m) art = `<div class="rk-art">${art}</div>`;
  setText(P.querySelector('#rkK'), k);
  const nm = P.querySelector('#rkName'); setText(nm, name); nm.style.setProperty('--len', name.length);
  const sig = desc + '|' + art + '|' + stats;
  if (P.dataset.sig !== sig) { P.dataset.sig = sig; P.querySelector('#rkDesc').innerHTML = desc; P.querySelector('#rkArt').innerHTML = art; P.querySelector('#rkStats').innerHTML = stats; requestAnimationFrame(fitArt); }
}
// Play on the Ranked card: Find match, Cancel search, or what you need first.
function rkPlayLabel() {
  const R = rk(), g = rkGate();
  return R.q ? 'Cancel search' : R.m ? 'Joining match…' : !g.ok ? g.btn || 'Ranked' : 'Find match';
}
function rkPlayBtn() {
  const play = $('#tPlay'); if (!play || playTab !== 'ranked' || tutCard() || playLock()) return;
  const R = rk(), g = rkGate();
  setText(play, rkPlayLabel());
  play.disabled = !!R.m || (!g.ok && !g.act);
  play.classList.toggle('rk-cancel', !!R.q);
  if (!g.ok) play.title = g.why; else play.removeAttribute('title');
  const gp = $('#gmPlay'); if (gp && playTab === 'ranked') gp.textContent = play.textContent;
}
// The home card's Ranked tab: the top three this season, and you.
function rkHome() {
  const el = $('#hbRkV'); if (!el || !RK_UP) return;
  const R = rk(), S = R.me && R.me.season, rows = S && R.rows && R.rows.s === S.id ? R.rows.list : null, c = R.me && R.me.card;
  if (!rows) {
    const g = rkGate();
    el.innerHTML = `<div class="lbr-soon">${RK_STAR}<b>Ranked</b><span>${esc(R.err || (rkWhere() ? (g.ok || g.act ? 'Loading this season’s board…' : g.why) : !lb.ready ? 'Connecting…' : webOff() ? WEB_OFF : "This copy of the game can't play Ranked."))}</span></div>`;
    return;
  }
  const mi = lb.uid ? rows.findIndex(r => r.id === lb.uid) : -1;
  const row = (r, i, me) => { const T = rkTier(r.rating);
    return `<li class="lbr-row r${i + 1}${me ? ' me' : ''}" data-id="${esc(r.id)}" tabindex="0" title="See ${me ? 'your' : 'their'} profile"><span class="lbr-rk">${i + 1}</span>${iconHTML(me ? myIcon : r.icon || 'tile', 'sm')}`
      + `<span class="lbr-who"><span class="lbr-nm">${me ? 'You' : esc(r.name)}</span><span class="lbr-sc rk-row-sc" title="${esc(T.full)}">${rkBadge(T, 18)}${n0(Math.round(r.rating))}</span></span></li>`; };
  let h = rows.slice(0, 3).map((r, i) => row(r, i, r.id === lb.uid)).join('');
  if (mi >= 3) h += `<li class="lbr-gap" aria-hidden="true"></li>${row(rows[mi], mi, true)}`;
  else if (mi < 0 && c && c.place && lb.uid) h += `<li class="lbr-gap" aria-hidden="true"></li>${row({ id: lb.uid, name: net.nick, icon: myIcon, rating: c.rating }, c.place.rank - 1, true)}`;
  else if (mi < 0 && c && lb.uid) h += `<li class="lbr-gap" aria-hidden="true"></li><li class="lbr-row me none"><span class="lbr-rk">–</span>${iconHTML(myIcon, 'sm')}<span class="lbr-who"><span class="lbr-nm">You</span><span class="lbr-sc lbr-x">${rkPlaced(c) ? `${esc(rkTier(c.rating).full)} · ${n0(Math.round(c.rating))}` : `Placement ${Math.min(c.games, c.need)} of ${c.need}`}</span></span></li>`;
  const of = c && c.place ? c.place.of : rows.length;
  el.innerHTML = `<ol class="lbr-list">${h}</ol><p class="lbr-note">${rows.length ? `Season ${S.id} · ${n0(of)} placed · ends in ${rkLeft(S.ends)}` : `No one has placed in Season ${S.id} yet. Play 5 ranked matches to be first on the board.`}</p>`;
}
const rkSub = () => { const S = RK_ST && RK_ST.me && RK_ST.me.season; return S ? `Ranked · Season ${S.id} · ends in ${rkLeft(S.ends)}` : 'Ranked · battles of 5, rated on the server'; };
function rkLbRefresh() { if (RK_UP && typeof curPage !== 'undefined' && curPage === 'lb' && lb.view === 'ranked') rkBoardPage(); }
// The Leaderboard page's Ranked view: the season's top 100 by rating, with tier, record and win rate.
async function rkBoardPage() {
  const list = $('#tbList'), pod = $('#tbPod'), note = $('#tbNote'); if (!list) return;
  pod.innerHTML = ''; pod.classList.add('none');
  setText($('#tbSub'), rkSub());
  const R = rk();
  if (!R.me) {
    list.innerHTML = `<li class="lb-soon">${RK_STAR}<b>Ranked</b><span>${esc(R.err || rkGate().why || 'Loading this season…')}</span></li>`; note.textContent = ''; rkLbMe();
    if (!R.loading && rkGate().ok !== undefined) rkLoad();
    return;
  }
  const S = R.me.season, rows = R.rows && R.rows.s === S.id ? R.rows.list : null;
  if (!rows) { list.innerHTML = '<li class="tb-ghost"></li>'.repeat(5); rkRows(); rkLbMe(); return; }
  const mi = lb.uid ? rows.findIndex(r => r.id === lb.uid) : -1, c = R.me.card;
  const pct = r => r.wins + r.losses ? Math.round(100 * r.wins / (r.wins + r.losses)) + '%' : '–';
  const tr = (r, i, me) => { const T = rkTier(r.rating);
    return `<li class="rk-tr${me ? ' me' : ''}${i < 3 ? ' rk-top' : ''}" data-id="${esc(r.id)}" data-n="${esc(r.name)}" data-ic="${esc(r.icon || 'tile')}"><span class="tb-rk">${i + 1}</span>${iconHTML(me ? myIcon : r.icon || 'tile', 'sm')}<span class="tb-nm">${esc(me ? net.nick || r.name : r.name)}${me ? '<span class="tb-you"> (you)</span>' : ''}</span>`
      + `<span class="rk-tier">${rkBadge(T, 22)}<span>${esc(T.full)}</span></span><b class="tb-sc">${n0(Math.round(r.rating))}</b><span class="tb-sc rk-wl">${r.wins}–${r.losses}</span><span class="tb-sc rk-wl">${pct(r)}</span></li>`; };
  let h = '<li class="rk-th" aria-hidden="true"><span>#</span><span></span><span>Player</span><span>Grade</span><span>Rating</span><span>W–L</span><span>Win</span></li>';
  h += rows.map((r, i) => tr(r, i, r.id === lb.uid)).join('');
  if (mi < 0 && c && rkPlaced(c) && c.place) h += `<li class="rk-gap" aria-hidden="true">···</li>${tr({ id: lb.uid || '', name: net.nick || 'You', icon: myIcon, ...c }, c.place.rank - 1, true)}`;
  list.innerHTML = rows.length ? h : `<li class="lb-soon">${RK_STAR}<b>No one has placed yet</b><span>Season ${S.id} started ${new Date(S.starts || Date.now()).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}. Play 5 ranked matches to be first on the board.</span></li>`;
  list.querySelectorAll('.rk-tr[data-id]').forEach(li => { if (li.dataset.id) pfLink(li, { id: li.dataset.id, name: li.dataset.n, icon: li.dataset.ic }); });
  note.textContent = rows.length ? `${n0(c && c.place ? c.place.of : rows.length)} placed this season.${R.rows.err ? ' The board may be out of date.' : ''}` : '';
  rkLbMe();
}
function rkLbMe() {
  const box = $('#tbMe'); if (!box) return;
  const R = rk(), c = R.me && R.me.card, S = R.me && R.me.season, g = rkGate(), T = c && rkPlaced(c) ? rkTier(c.rating) : null;
  const top = T ? `<div class="rk-me-top">${rkBadge(T, 58)}<div><span class="tc-k">Season ${S.id}</span><b>${esc(T.full)}</b></div></div><div class="rk-prog rk-prog-l">${rkBar(T)}<span class="rk-k">${rkToNext(T, c.rating)}</span></div>`
    : `<div class="rk-me-top">${rkSlots(c, 30)}</div><p class="set-note">${c ? `Placement: ${Math.min(c.games, c.need)} of ${c.need} played. Your grade shows once they're done.` : 'Play 5 ranked matches to get your first grade.'}</p>`;
  box.innerHTML = `<div class="lbm-head">${iconHTML(myIcon, 'lg')}<div><span class="tc-k">You</span><b>${net.nick ? esc(net.nick) : 'No name yet'}</b></div></div>${S ? top : ''}
    <div class="lbm-stats"><div><span class="tc-k">Rank</span><b>${c && c.place ? '#' + n0(c.place.rank) : '–'}</b><small>${c && c.place ? 'of ' + n0(c.place.of) : ''}</small></div>
      <div><span class="tc-k">Rating</span><b>${c ? n0(Math.round(c.rating)) : '–'}</b></div>
      <div><span class="tc-k">Season</span><b>${c ? `${c.wins}–${c.losses}` : '–'}</b><small>${c && c.wins + c.losses ? Math.round(100 * c.wins / (c.wins + c.losses)) + '% won' : ''}</small></div>
      <div><span class="tc-k">Peak</span><b>${c && c.peak ? n0(Math.round(c.peak)) : '–'}</b><small>${c && c.peak ? esc(rkTier(c.peak).full) : ''}</small></div></div>
    ${g.ok ? '' : `<p class="set-note">${esc(g.why)}</p>`}
    <button class="btn sm" id="lbRk" type="button"${!g.ok && !g.act || !has('ranked') && g.ok ? '' : ''}>${!has('ranked') ? 'Unlock in Mastery' : g.ok ? 'Find match' : g.btn || 'Play Ranked'}</button>`;
  $('#lbRk').onclick = () => rkGoPlay();
}
// From a page: to the play card's Ranked tab (or the Mastery well that opens it), and start searching.
function rkGoPlay(noSearch) {
  if (!has('ranked')) { openPage('quests', { q: LOCK_Q.ranked }); return; }
  const g = rkGate();
  if (!g.ok) { if (g.act === 'sign') openPage('settings', { sec: 'profile' }); else toast(g.why, 'bad'); return; }
  closeOv(true); showMenu(false);
  if (!rkBusy()) setPlayTab('ranked');
  if (!noSearch && !rkBusy()) rkPlay();
}
// A player's profile: their rank this season and the peak tier of seasons before.
async function rkProfile(id) {
  const el = pq('#pfRk'); if (!el) return;
  await rkLoad();
  const R = rk(), S = R.me && R.me.season; if (!S || pq('#pfRk') !== el) return;
  let c = null, past = [];
  try {
    if (pfMine(id) && R.me.card) c = R.me.card;
    else if (rkWhere() === 'web') {
      const { data } = await acct.sb.from('ranked_board').select('rating,games,wins,losses,draws,need,peak,streak').eq('season', S.id).eq('id', id).maybeSingle();
      if (data) c = rkCardClean(data);
    } else { const x = rkLocalRaw(lb.docs.find(d => d.id === id)); if (x && x.s === S.id) c = rkLocalCard(x, true); }
    if (rkWhere() === 'web') {
      const { data } = await acct.sb.from('ranked_players').select('season,peak,games,need').eq('user_id', id).lt('season', S.id).order('season', { ascending: false }).limit(8);
      past = (data || []).filter(p => +p.games >= +p.need && +p.peak > 0);
    }
  } catch (e) {}
  if (pq('#pfRk') !== el) return;
  if (!c && !past.length) { el.hidden = true; return; }
  const rows = R.rows && R.rows.s === S.id ? R.rows.list : [], ri = rows.findIndex(r => r.id === id);
  const rank = pfMine(id) && c && c.place ? c.place : ri >= 0 ? { rank: ri + 1, of: (R.me.card && R.me.card.place && R.me.card.place.of) || rows.length } : null;
  const T = c && rkPlaced(c) ? rkTier(c.rating) : null;
  const st = c ? (c.streak > 1 ? `W${c.streak}` : c.streak < -1 ? `L${-c.streak}` : '–') : '–';
  el.hidden = false; el.className = 'pg-card rk-pf';
  el.innerHTML = `${T ? rkBadge(T, 76) : rkSlots(c, 26)}
    <div><span class="tc-k">Ranked · Season ${S.id}</span><h4>${T ? esc(T.full) : c ? 'Placement' : 'Not played'}</h4><span class="rk-k">${c ? `<b>${n0(Math.round(c.rating))}</b>${rank ? ` · #${n0(rank.rank)} of ${n0(rank.of)}` : ''}` : 'No ranked matches this season'}</span></div>
    <div class="lbm-stats"><div><span class="tc-k">Season</span><b>${c ? `${c.wins}–${c.losses}` : '–'}</b><small>${c && c.wins + c.losses ? Math.round(100 * c.wins / (c.wins + c.losses)) + '% won' : ''}</small></div>
      <div><span class="tc-k">Peak</span><b>${c && c.peak ? n0(Math.round(c.peak)) : '–'}</b><small>${c && c.peak ? esc(rkTier(c.peak).full) : ''}</small></div>
      <div><span class="tc-k">Streak</span><b>${st}</b><small>${c && c.streak > 1 ? `last ${c.streak} won` : c && c.streak < -1 ? `last ${-c.streak} lost` : ''}</small></div></div>
    ${past.length ? `<div class="rk-past"><span class="tc-k">Past seasons</span><div class="rk-past-row">${past.map(p => { const Tp = rkTier(+p.peak); return `<span class="rk-pst" title="Season ${+p.season}: peaked in ${esc(Tp.full)}">${rkBadge(Tp, 30)}<small>S${+p.season}</small></span>`; }).join('')}</div></div>` : ''}`;
}
// History's Ranked chart: your rating after each ranked match on this device.
function rkHistChart(list) {
  const R = rk(), c = R.me && R.me.card, S = R.me && R.me.season;
  const pts = list.filter(r => r.ranked && r.rk && Number.isFinite(+r.rk.a) && +r.rk.a > 0).slice(0, 30).reverse();
  let svg = '<p class="set-note">Play a couple of ranked matches to see your rating over time.</p>';
  if (pts.length >= 2) {
    const W = 600, H = 110, vs = pts.map(r => +r.rk.a), lo = Math.min(...vs) - 20, hi = Math.max(...vs) + 20;
    const xy = vs.map((v, i) => [Math.round(8 + i * (W - 16) / (vs.length - 1)), Math.round(H - 10 - (v - lo) / (hi - lo) * (H - 24))]);
    svg = `<svg class="hp-trend" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Your rating after each of your last ${pts.length} ranked matches, oldest first" style="--tc:#b8a7ff">
      <path class="ar" d="M${xy[0][0]} ${H}L${xy.map(p => p.join(' ')).join('L')}L${xy[xy.length - 1][0]} ${H}z"/><polyline points="${xy.map(p => p.join(',')).join(' ')}"/>
      ${xy.map((p, i) => dotPath(p[0], p[1], pts[i].rk.w === 1 ? 'best' : '')).join('')}</svg>
      <div class="hp-tl"><span>${fmtWhen(pts[0].at)}</span><span>${n0(Math.round(vs[0]))} → ${n0(Math.round(vs[vs.length - 1]))}</span><span>${fmtWhen(pts[pts.length - 1].at)}</span></div>`;
  }
  const T = c && rkPlaced(c) ? rkTier(c.rating) : null;
  return `<div class="pg-card hp-chart" style="--rc:#b8a7ff"><div class="hx-h"><h3 class="rs-h">Rating</h3><span class="hx-st">${S ? `Season ${S.id} · ends in ${rkLeft(S.ends)}` : 'Ranked'}</span></div>${svg}
    <div class="hx-tiles">${rsTile('Grade', T ? esc(T.full) : c ? 'Placement' : '–', c ? `${n0(Math.round(c.rating))} rating` : '')}${rsTile('Season', c ? `${c.wins}–${c.losses}` : '–', c && c.draws ? `${c.draws} drawn` : c ? `${c.games} played` : '')}${rsTile('Peak', c && c.peak ? n0(Math.round(c.peak)) : '–', c && c.peak ? esc(rkTier(c.peak).full) : '')}${rsTile('Rank', c && c.place ? '#' + n0(c.place.rank) : '–', c && c.place ? `of ${n0(c.place.of)} this season` : '')}</div></div>`;
}
// What the Change mode page says under the Ranked card.
function rkShort() {
  const c = RK_ST && RK_ST.me && RK_ST.me.card;
  return !c ? 'Not played yet' : rkPlaced(c) ? `${rkTier(c.rating).full} · ${n0(Math.round(c.rating))}` : `Placement ${Math.min(c.games, c.need)} of ${c.need}`;
}
// The Online page's Ranked card.
function rkOnlineCard() {
  const R = rk(), c = R.me && R.me.card, T = c && rkPlaced(c) ? rkTier(c.rating) : null;
  return `<div class="pg-card on-ranked">${T ? rkBadge(T, 48) : rkTierAt(2, 48)}<div><h3>Ranked${T ? ' · ' + esc(T.full) : ''}</h3><p>Battles of 5 against players near your rating, rated on the server. Climb the grades each season.</p></div><button class="btn sm" type="button" data-rk-go>${has('ranked') ? 'Play Ranked' : 'Unlock in Mastery'}</button></div>`;
}
// Signing in or out (or picking a username): a different player's season, or the same one redrawn.
function rkAuth() {
  if (!RK_UP) return;
  const R = rk(), uid = (acct.user && acct.user.id) || '';
  if (R.uid !== uid) { R.uid = uid; if (R.q) rkCancel(); R.me = null; R.meAt = 0; R.rows = null; R.err = ''; R.lrow = null; }
  rkDraw();
  if (!R.me) rkLoad(true);
}
// Starts Ranked once the page is up: data loads when the account and boards are ready, the clock ticks.
RK_UP = true;
setInterval(rkTick, 1000);
{
  const boot = setInterval(() => { if (!lb.ready || (rkWhere() === 'web' && !acct.ready)) return; clearInterval(boot); if (rkWhere()) rkLoad(true); }, 500);
  const hb = $('#hbRkV');
  if (hb) {
    hb.addEventListener('click', e => { const li = e.target.closest('[data-id]'); if (li) pfOpen(li.dataset.id); });
    hb.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const li = e.target.closest('[data-id]'); if (li) { e.preventDefault(); pfOpen(li.dataset.id); } });
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-rk-go]'); if (b) rkGoPlay(true); });
}

startSolo('daily', true);
paused = true;
showMenu(false);
requestAnimationFrame(frame);
if (chal) setTimeout(chalBoot, 400);

/* Test hook for automated checks. Only on this computer (localhost or a file), never on the website or claude.ai,
   where it would let anyone set their level, score or saved data from the console. */
if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:') window.__wordfall = { get game() { return game; }, spell: SPELL, blk: BLK, botStep, BOT_LEVELS, endSting, tlSample, tlHit, playStep, get net() { return net; }, joinRoom, leaveRoom, get paused() { return paused; }, set paused(v) { paused = !!v; }, tutTick, startTutorialNow, musicTick, get music() { return music; }, Board, wordsAcross, wordDown, placements, startBot, startSolo, usePower, showMenu, renderBoard, get lb() { return lb; }, battlers, finishBattle, showThemes, applySkin, getStats, showShop, acct, openPage, get curPage() { return curPage; }, get syncSt() { return syncSt; }, set syncSt(v) { syncSt = v; }, ch: { pack: chPack, unpack: chUnpack, read: chRead, link: chLink, beat: t => chRead(JSON.parse(unb64u(t))), get chal() { return chal; } }, ms: { has, prog, S: () => msS(), afterRun: msAfterRun, ready: msReady, claim: msClaim, tokens: msTokens, canUnlock: () => msCanUnlock(), openW: k => msOpenW(MS_WELL[k]), showTab: msShowTab, select: msSelect, ui: msUI }, checkIconUnlocks, setMyName, setMyIcon, get letterSkins() { return letterSkins; }, botRotValue, DICT, store, prog, setLevel, showLevelPick, tutToRun, questsAfterRun, mergeKey, syncStart, get syncSt() { return syncSt; }, get QUESTS() { return QUESTS; }, get pace() { return pace; }, chat, chatInit, chatAdmin, renderChat, chatOpen, onNetStart, setPlayTab, setVariant, get playTab() { return playTab; }, get fr() { return fr; }, DIVE, roomHost, renderVsRoom, roomGo, roomGuard, set onlineForce(v) { onlineForce = !!v; }, get roomCount() { return roomCount; }, renderLobbyList, inkCentre };
