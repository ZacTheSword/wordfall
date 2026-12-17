/* ================= Self-hosted backend (Supabase) =================
   Inside claude.ai the page uses the platform's rooms and database. Anywhere else
   (the Netlify copy) it uses Supabase when WF_SUPABASE is filled in: Realtime for
   online rooms, Auth for accounts, and Postgres tables for the leaderboard
   (see supabase/schema.sql). deploy/build.py fills these values in for the hosted
   copy only; the claude.ai copy leaves them blank. */
const WF_SUPABASE = { url: '', key: '' };
// The website, once it has tried its server and couldn't reach it (no connection, or something blocking the Supabase script).
const webOff = () => !window.claude && !!WF_SUPABASE.url && lb.ready && !lb.self;
const WEB_OFF = 'Can’t reach Wordfall’s server right now. Check your connection, then reload the page.';
// The package's own UMD file (already minified), pinned by hash: if the CDN ever served anything else, the browser
// would refuse to run it. A new version needs a new hash: openssl dgst -sha384 -binary supabase.js | base64
const SUPA_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
const SUPA_SRI = 'sha384-0w2KAL2YHP6wKOkUDzkCDGgVvfmHnj02DHeQ6XcHOgTfFsGyonKOpShMH1x6nk9o';
function loadScriptOnce(src, integrity) {
  return new Promise((res, rej) => {
    const el = document.createElement('script');
    if (integrity) { el.integrity = integrity; el.crossOrigin = 'anonymous'; }
    el.src = src; el.async = true; el.onload = res; el.onerror = () => rej(new Error('load'));
    document.head.appendChild(el);
  });
}
let supaP = null;
function supaClient() {
  if (!WF_SUPABASE.url || !WF_SUPABASE.key || window.claude) return Promise.resolve(null);
  return supaP || (supaP = (async () => {
    if (!window.supabase) await loadScriptOnce(SUPA_JS, SUPA_SRI);
    return window.supabase.createClient(WF_SUPABASE.url, WF_SUPABASE.key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'wordfall-auth' },
      realtime: { params: { eventsPerSecond: 20 } },
    });
  })().catch(e => { supaP = null; throw e; }));
}

/* ----- Accounts -----
   Sign in with Google, or with a username + password. Every account has a UUID
   (Supabase Auth's user id); its profile row pairs that UUID with one unique username.
   Username accounts have no real email: the username maps to a placeholder address
   that only ever serves as the sign-in name, so "Confirm email" must be off. */
const USER_RE = /^[A-Za-z0-9_.-]{3,16}$/;
const ACCT_MAIL = u => u.toLowerCase() + '@players.wordfall.invalid';
const GOOGLE_G = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const acct = { avail: false, ready: false, sb: null, user: null, profile: null, kind: '' };
const acctName = () => (acct.profile && acct.profile.username) || '';
let acctSeq = 0, acctMode = 'in';
async function acctInit() {
  const sb = await supaClient().catch(() => null);
  if (!sb) { acct.ready = true; return; }
  acct.sb = sb; acct.avail = true;
  // Supabase asks that nothing awaits inside this callback, so hand off to a timer.
  sb.auth.onAuthStateChange((ev, session) => { setTimeout(() => acctSession(session), 0); });
  const { data } = await sb.auth.getSession().catch(() => ({ data: null }));
  await acctSession(data && data.session);
  acct.ready = true;
  acctApply();
}
async function acctSession(session) {
  const u = (session && session.user) || null;
  if ((u ? u.id : null) === (acct.user ? acct.user.id : null) && (!u || acct.profile)) return;
  const seq = ++acctSeq;
  acct.user = u; acct.profile = null;
  acct.kind = !u ? '' : (u.app_metadata && u.app_metadata.provider === 'google') ? 'google' : 'name';
  if (u) {
    const { data } = await acct.sb.from('profiles').select('id,username,icon').eq('id', u.id).maybeSingle().then(r => r, () => ({ data: null }));
    if (seq !== acctSeq) return;
    acct.profile = data || { id: u.id, username: null, icon: 'tile' };
    if (!data) await acct.sb.from('profiles').insert({ id: u.id }).then(() => {}, () => {});
    // First Google sign-in: claim the name you already play under here, if it's free.
    if (!acctName() && USER_RE.test(net.nick)) await acctRename(net.nick).catch(() => {});
    // Icon: a new account takes the one you picked here; otherwise the account's wins.
    if (acct.profile.icon === 'tile' && myIcon !== 'tile') acctSave({ icon: myIcon });
    else if (ICON_BY[acct.profile.icon]) { const ic = iconOf(acct.profile.icon); ownedIcons.add(ic); myIcon = ic; saveIcons(); }
    if (acctName()) { net.nick = acctName(); store.set('wordfall-nick', net.nick); if (net.r) net.r.presence({ nick: net.nick, ic: myIcon }).catch(() => {}); }
    if (store.get('wordfall-oauth')) { store.set('wordfall-oauth', ''); setTimeout(() => openPage('settings', { sec: 'profile' }), 700); }
  }
  if (acct.ready) acctApply();
}
function acctApply() {
  if (acct.user && (!syncSt || syncSt.uid !== acct.user.id)) syncStart();
  if (!acct.user) syncSt = null;
  lb.uid = acct.user ? acct.user.id : null;
  lb.canWrite = acct.user ? !!acctName() : null;
  lb.synced = false;
  runTicket(game);   // signed in part-way through a game: it can still post
  if (lb.loaded) syncLocalBest();
  try { if (fr.started) frStart(); } catch (e) {}
  chatAdmin();
  renderChat();
  renderMe(); renderBoard();
  // Signing out takes you out of any room you're waiting in (a match in progress can finish).
  if (!acct.user && net.r && !(game && game.mode === 'online' && !game.over)) leaveRoom().then(() => { if (curPage === 'online') renderPage(); });
  if (curPage === 'settings' || curPage === 'lb' || curPage === 'online') renderPage();
  rkAuth();
}
async function acctRename(n) {
  n = String(n || '').trim();
  if (!acct.user) throw new Error('Sign in first.');
  if (!USER_RE.test(n)) throw new Error('Usernames are 3 to 16 letters, numbers, dots, dashes or underscores.');
  if (acct.kind === 'name' && acctName()) throw new Error('Your username is how you sign in, so it can\'t be changed.');
  const { error } = await acct.sb.from('profiles').update({ username: n }).eq('id', acct.user.id);
  if (error) throw new Error(error.code === '23505' ? `${n} is taken. Try another.` : 'Couldn\'t save your username. Try again.');
  acct.profile = { ...acct.profile, username: n };
  net.nick = n; store.set('wordfall-nick', n);
  if (net.r) net.r.presence({ nick: n }).catch(() => {});
  if (lbReload) lbReload();
}
function acctSave(patch) {
  if (!acct.user) return;
  acct.profile = { ...acct.profile, ...patch };
  acct.sb.from('profiles').update(patch).eq('id', acct.user.id).then(() => { if (lbReload) lbReload(); }, () => {});
}
async function acctSignUp(name, pass) {
  name = String(name || '').trim();
  if (!USER_RE.test(name)) throw new Error('Usernames are 3 to 16 letters, numbers, dots, dashes or underscores.');
  if (String(pass).length < 6) throw new Error('Passwords need at least 6 characters.');
  const { data: taken } = await acct.sb.from('profiles').select('id').ilike('username', name.replace(/[\\%_]/g, '\\$&')).limit(1);
  if (taken && taken.length) throw new Error(`${name} is taken. Try another.`);
  const { data, error } = await acct.sb.auth.signUp({ email: ACCT_MAIL(name), password: pass, options: { data: { username: name } } });
  if (error) throw new Error(/registered|exists/i.test(error.message) ? `${name} is taken. Try another.` : error.message);
  if (!data.session) throw new Error('The account was made, but the server wants an email confirmation, which username accounts can\'t do. Turn off "Confirm email" in Supabase, then sign in.');
}
async function acctSignIn(name, pass) {
  name = String(name || '').trim();
  if (!name || !pass) throw new Error('Enter your username and password.');
  const { error } = await acct.sb.auth.signInWithPassword({ email: ACCT_MAIL(name), password: pass });
  if (error) throw new Error(/invalid/i.test(error.message) ? 'Wrong username or password.' : error.message);
}
async function acctGoogle() {
  store.set('wordfall-oauth', '1');
  const { error } = await acct.sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
  if (error) { store.set('wordfall-oauth', ''); throw new Error('Google sign-in isn\'t available right now.'); }
}
function acctSignOut() { return acct.sb.auth.signOut().catch(() => {}); }

/* ----- Your history and progress on your account -----
   Signed-in players keep their last 100 runs (a row each in `runs`) and the rest of their progress
   (one row in `player_data`: quests, gems, unlocks, level, owned tiles and icons, stats) on the server.
   Signing in merges the account's copy with this device; after that each change is saved back.
   Needs supabase/player-sync.sql; until it has run, everything stays on the device as before. */
var syncSt = null;
const SYNC_KEYS = ['wordfall-quests', 'wordfall-mastery', 'wordfall-level', 'wordfall-best', 'wordfall-modebest', 'wordfall-stats', 'wordfall-wordstats', 'wordfall-skins-owned',
  'wordfall-letter-skins', 'wordfall-icons-owned', 'wordfall-skin', 'wordfall-shop-look', 'wordfall-tut', 'wordfall-rotguide', 'wordfall-guides', 'wordfall-dranks'];
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const jsonOr = (t, d) => { try { const v = JSON.parse(t); return v == null ? d : v; } catch { return d; } };
const syncMissing = e => !!e && (['42P01', 'PGRST205', 'PGRST204', 'PGRST202'].includes(e.code) || /does not exist|could not find the table|schema cache/i.test(e.message || ''));
function mergeQuests(x, y) {
  const o = v => isObj(v) ? v : {}, bx = questBuy(x), by = questBuy(y), out = { tut: !!(x.tut || y.tut), done: {}, unl: { ...o(y.unl), ...o(x.unl) },
    own: { ...o(y.own), ...o(x.own) }, st: { ...o(y.st) }, buy: { ...by }, fresh: [...new Set([...[].concat(x.fresh || []), ...[].concat(y.fresh || [])])] };
  for (const [k, v] of Object.entries(bx)) out.buy[k] = Math.max(+out.buy[k] || 0, v);
  out.earn = { ...questEarn(y) };
  for (const [k, v] of Object.entries(questEarn(x))) out.earn[k] = Math.max(+out.earn[k] || 0, v);
  // A quest done on either device is done; one that paid its reward beats one done for free.
  for (const [id, v] of [...Object.entries(o(y.done)), ...Object.entries(o(x.done))]) {
    const p = out.done[id];
    out.done[id] = p === undefined || p === 'free' ? v : v === 'free' ? p : Math.min(+p || Date.now(), +v || Date.now());
  }
  for (const [id, st] of Object.entries(o(x.st))) if (!out.st[id] || (+(st && st.p) || 0) > (+out.st[id].p || 0)) out.st[id] = st;
  return out;
}
// a: this device, b: the account. Progress merges; preferences keep this device's choice.
function mergeKey(k, a, b) {
  if (a == null || a === '') return b;
  if (b == null || b === '') return a;
  if (k === 'wordfall-level') return ['new', 'mid', 'pro'].includes(b) ? b : a;   // the account's level wins
  if (k === 'wordfall-best') return String(Math.max(+a || 0, +b || 0));
  if (k === 'wordfall-modebest') {
    const x = jsonOr(a, {}), y = jsonOr(b, {}), out = {};
    for (const m of new Set([...Object.keys(isObj(x) ? x : {}), ...Object.keys(isObj(y) ? y : {})])) {
      const p = x[m], q = y[m];
      out[m] = !isObj(q) ? p : !isObj(p) ? q : (+q.s || 0) > (+p.s || 0) ? q : p;
    }
    return JSON.stringify(out);
  }
  if (k === 'wordfall-skins-owned' || k === 'wordfall-icons-owned') return JSON.stringify([...new Set([...[].concat(jsonOr(a, [])), ...[].concat(jsonOr(b, []))])]);
  if (k === 'wordfall-wordstats') return (+jsonOr(b, {}).runs || 0) > (+jsonOr(a, {}).runs || 0) ? b : a;
  if (k === 'wordfall-stats') {
    const x = jsonOr(a, {}), y = jsonOr(b, {}), late = String(y.lastDaily || '') > String(x.lastDaily || '') ? y : x, mx = f => Math.max(+x[f] || 0, +y[f] || 0);
    return JSON.stringify({ ...x, ...y, wins: mx('wins'), bigWins: mx('bigWins'), maxStreak: mx('maxStreak'), streak: +late.streak || 0, lastDaily: late.lastDaily || '' });
  }
  if (k === 'wordfall-quests') return JSON.stringify(mergeQuests(jsonOr(a, {}), jsonOr(b, {})));
  if (k === MS_KEY) return JSON.stringify(mergeMastery(jsonOr(a, {}), jsonOr(b, {})));
  if (k === 'wordfall-dranks') {
    // Each day keeps the rank seen latest (the board with more players on it), then the better score.
    const x = jsonOr(a, {}), y = jsonOr(b, {}), out = isObj(y) ? { ...y } : {};
    for (const [d, e] of Object.entries(isObj(x) ? x : {})) {
      const q = out[d];
      if (Array.isArray(e) && (!Array.isArray(q) || +e[1] > +q[1] || (+e[1] === +q[1] && +e[2] > +q[2]))) out[d] = e;
    }
    return JSON.stringify(out);
  }
  return a;
}
async function syncStart() {
  const sb = acct.sb, uid = acct.user && acct.user.id;
  if (!sb || !uid) return;
  const st = syncSt = { uid, on: false, t: 0, state: 'loading', at: 0 };
  let pd, rr;
  try {
    [pd, rr] = await Promise.all([
      sb.from('player_data').select('data').eq('user_id', uid).maybeSingle(),
      sb.from('runs').select('at,data').eq('user_id', uid).order('at', { ascending: false }).limit(RUNS_MAX),
    ]);
  } catch (e) { pd = rr = { error: e }; }
  if (syncSt !== st) return;
  const err = pd.error || rr.error;
  if (err) { st.state = syncMissing(err) ? 'missing' : 'error'; if (curPage === 'settings') renderPage(); return; }
  const keys = isObj(pd.data && pd.data.data) && isObj(pd.data.data.keys) ? pd.data.data.keys : {};
  // This device was last saved to a different account: show this account's progress instead of mixing them.
  const prev = store.get('wordfall-sync-uid'), swap = !!prev && prev !== uid;
  let changed = false;
  for (const k of SYNC_KEYS) {
    const a = store.get(k), b = typeof keys[k] === 'string' ? keys[k] : null, v = swap ? b : mergeKey(k, a, b);
    if ((v || '') !== (a || '')) { store.set(k, v || ''); changed = true; }
  }
  const cloud = (rr.data || []).map(x => x.data).filter(x => isObj(x) && Number.isFinite(+x.at));
  const mine = swap ? [] : getRuns(), inCloud = new Set(cloud.map(x => +x.at)), onDevice = new Set(mine.map(x => +x.at));
  const upload = mine.filter(x => Number.isFinite(+x.at) && !inCloud.has(+x.at)).slice(0, RUNS_MAX);
  // Your best runs can be older than the last 100: send them along so your profile can show them (best-runs.sql keeps them).
  const keptBest = swap ? [] : Object.values(myBestRuns()).filter(x => !inCloud.has(+x.at) && !upload.some(u => +u.at === +x.at));
  const back = cloud.filter(x => !onDevice.has(+x.at)).length;
  if (back || swap) store.set(RUNS_KEY, JSON.stringify([...cloud, ...upload].sort((p, q) => q.at - p.at).slice(0, RUNS_MAX)));
  store.set('wordfall-sync-uid', uid);
  st.on = true; st.state = 'on';
  if (changed || back || swap) syncReload();
  if (back && !swap) toast(`☁ ${back} run${back === 1 ? '' : 's'} from your account added to History`, 'o');
  // Runs played on this device before signing in join the account.
  if (upload.length || keptBest.length) {
    const rows = [...upload, ...keptBest].map(x => ({ user_id: uid, at: Math.round(+x.at), data: x }));
    const { error } = await sb.from('runs').upsert(rows, { onConflict: 'user_id,at', ignoreDuplicates: true }).then(x => x, e => ({ error: e }));
    if (error) for (const row of rows) await sb.from('runs').upsert(row, { onConflict: 'user_id,at', ignoreDuplicates: true }).then(() => {}, () => {});
  }
  syncPush();
}
// Bring what's in memory in line with storage after a merge.
function syncReload() {
  progS = null; msSt = null;
  ownedSkins = new Set(['classic', ...[].concat(readJSON('wordfall-skins-owned', [])).filter(id => SKIN_BY_ID[id])]);
  letterSkins = {};
  { const m = readJSON('wordfall-letter-skins', {}); for (const ch of ABC) if (m && ownedSkins.has(m[ch]) && m[ch] !== 'classic') letterSkins[ch] = m[ch]; }
  rebuildSkinClasses();
  ownedIcons = new Set(['tile', ...[].concat(readJSON('wordfall-icons-owned', [])).filter(id => ICON_BY[id])]);
  applySkin(store.get('wordfall-skin') || 'pxclassic');
  if (game) game.best = Math.max(+game.best || 0, modeBest(game.variant));
  if (paceLock(pace)) { pace = paceOk(pace); store.set('wordfall-pace', pace); }
  if (titleShown()) { setPlayTab(playTabOk()); drawPace(); renderHome(); }
  if (curPage) renderPage();
  if (prog().level && openOv && openOv.id === 'levelPick' && !lvFrom) lvReturn();
}
function syncTouch(k) {
  const st = syncSt;
  if (!st || !st.on || !SYNC_KEYS.includes(k)) return;
  clearTimeout(st.t);
  st.t = setTimeout(syncPush, 1500);
}
async function syncPush() {
  const st = syncSt;
  if (!st || !st.on) return;
  clearTimeout(st.t); st.t = 0;
  const keys = {};
  for (const k of SYNC_KEYS) { const v = store.get(k); if (v != null && v !== '') keys[k] = v; }
  const { error } = await acct.sb.from('player_data').upsert({ user_id: st.uid, data: { v: 1, keys }, updated_at: new Date().toISOString() }).then(x => x, e => ({ error: e }));
  if (syncSt !== st) return;
  st.state = error ? 'error' : 'on'; st.at = Date.now();
}
function syncRun(entry) {
  const st = syncSt;
  if (!st || !st.on || !entry) return;
  acct.sb.from('runs').upsert({ user_id: st.uid, at: Math.round(+entry.at), data: entry }, { onConflict: 'user_id,at', ignoreDuplicates: true })
    .then(({ error }) => { if (syncSt === st) st.state = error ? 'error' : 'on'; }, () => { if (syncSt === st) st.state = 'error'; });
}
// Save straight away if the page is closing with a change waiting.
document.addEventListener('visibilitychange', () => { if (document.hidden && syncSt && syncSt.t) syncPush(); });
function syncNote() {
  const st = syncSt;
  if (!st || st.state === 'loading') return '☁ Loading your saved history…';
  if (st.state === 'missing') return 'Your history is kept on this device only for now: saving it to accounts isn’t switched on yet.';
  if (st.state === 'error') return '☁ Couldn’t reach the server just now. Your progress is safe on this device and saves to your account when it can.';
  return '☁ Your last 100 runs, quests, gems, unlocks and stats are saved to your account, so they come back on any device.';
}

/* ----- Leaderboard storage on Supabase -----
   Gives the leaderboard code the same calls it uses on claude.ai:
   collection('scores')…onSnapshot, and doc('scores/<id>') get/set/update. */
let lbReload = null;
function supaDb(sb) {
  return {
    collection() {
      const q = { orderBy: () => q, limit: () => q, onSnapshot(cb, onErr) {
        let live = true;
        const load = async () => {
          const cols = () => 'id,best,daily,day,name,icon' + (lb.noPace ? '' : ',best_pace,daily_pace') + (lb.noAcc ? '' : ',acc') + (lb.noModes ? '' : ',modes');
          let { data, error } = await sb.from('leaderboard').select(cols()).order('best', { ascending: false }).limit(500);
          for (let t = 0; t < 3 && error; t++) {
            if (!lb.noModes && modesMissing(error)) lb.noModes = true; else if (!lb.noAcc && accMissing(error)) lb.noAcc = true; else if (!lb.noPace && paceMissing(error)) lb.noPace = true; else break;
            ({ data, error } = await sb.from('leaderboard').select(cols()).order('best', { ascending: false }).limit(500));
          }
          if (!live) return;
          if (error) { if (onErr) onErr(error); return; }
          cb({ docs: (data || []).map(r => ({ id: r.id, exists: true, data: () => ({ ...r, bp: r.best_pace, dp: r.daily_pace }) })), metadata: { fromCache: false } });
        };
        lbReload = load; load();
        const ch = sb.channel('wordfall-scores').on('postgres_changes', { event: '*', schema: 'public', table: 'scores' }, () => load()).subscribe();
        const iv = setInterval(load, 60000);
        return () => { live = false; clearInterval(iv); sb.removeChannel(ch); };
      } };
      return q;
    },
    doc(path) {
      const id = String(path).split('/')[1];
      return {
        async get() {
          const one = () => sb.from('scores').select('best,daily,day' + (lb.noDtl ? '' : ',daily_tl') + (lb.noPace ? '' : ',best_pace,daily_pace')).eq('user_id', id).maybeSingle();
          let q = await one();
          for (let t = 0; t < 2 && q.error; t++) {
            if (!lb.noDtl && dtlMissing(q.error)) lb.noDtl = true; else if (!lb.noPace && paceMissing(q.error)) lb.noPace = true; else break;
            q = await one();
          }
          if (q.error) throw q.error;
          const data = q.data;
          return { exists: !!data, data: () => data && { ...data, dtl: data.daily_tl, bp: data.best_pace, dp: data.daily_pace, name: net.nick, icon: myIcon } };
        },
        async set(v) {
          const row = { user_id: id, best: v.best, daily: v.daily, day: v.day || null, updated_at: new Date().toISOString() };
          if (!lb.noDtl) row.daily_tl = v.dtl || null;
          if (!lb.noPace) { row.best_pace = PACES[v.bp] ? v.bp : null; row.daily_pace = PACES[v.dp] ? v.dp : null; }
          let { error } = await sb.from('scores').upsert(row);
          for (let t = 0; t < 2 && error; t++) {
            if ('daily_tl' in row && dtlMissing(error)) { lb.noDtl = true; delete row.daily_tl; }
            else if ('best_pace' in row && paceMissing(error)) { lb.noPace = true; delete row.best_pace; delete row.daily_pace; }
            else break;
            ({ error } = await sb.from('scores').upsert(row));
          }
          if (error) throw error;
          if (lbReload) lbReload();
        },
        async update() {},
      };
    },
  };
}

// The daily_tl column comes from supabase/daily-timeline.sql; until that has run, scores post without it.
const dtlMissing = e => /daily_tl/.test(`${e && e.message}`) || (/42703|PGRST204/.test(`${e && e.code}`) && !/_pace/.test(`${e && e.message}`));
// The acc column comes from supabase/accolades.sql; until that has run, the all-time board is empty.
const accMissing = e => /\bacc\b/.test(`${e && e.message}`);
// best_pace and daily_pace come from supabase/score-speed.sql; until that has run, scores show no speed tag.
const paceMissing = e => /_pace/.test(`${e && e.message}`) || (/42703|PGRST204/.test(`${e && e.code}`) && !/daily_tl/.test(`${e && e.message}`));

