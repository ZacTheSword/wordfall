/* ================= Beat my run =================
   A link that plays one of your runs again for someone else: the same mode, seed and speed (or box size),
   with your score to beat and your score line beside theirs in the results. On the website a run that's saved on
   the server (you're signed in; copying sends the run up if it isn't there yet) gets a short link, ?b= and the time the run ended in base 36: the
   game fetches the run and your name from the server. Anything else (a guest, claude.ai, a run that never synced)
   gets ?r=, the run packed into about 35 bytes (chPack), around 85 characters in all. Older links carried it as JSON
   (?beat=, about 365 characters). All three kinds keep working. A new player (no level picked here, not signed in) gets a quick guide to the controls first,
   then the menu's usual welcome once the run is over. */
const CH_SITE = 'https://wordfall-versus.netlify.app/';
const CH_ICON = '<svg class="ch-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>';
const chBase = () => !window.claude && /^https?:$/.test(location.protocol) ? location.origin + location.pathname : CH_SITE;
const b64u = t => btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = t => decodeURIComponent(escape(atob(String(t).replace(/-/g, '+').replace(/_/g, '/'))));
// Solo runs only (Practice and Today's drop): a battle's score depends on the bots too.
const chOk = r => !!r && (r.mode === 'practice' || r.mode === 'daily') && !r.ranked && !!cleanScore(r.score) && (!!r.sw || r.seed != null);
// What a link needs from one of your runs: mode, score, name, seed, speed or box size, and the score line (16 points).
function chObj(r, n) {
  const o = { v: runVar(r), sc: cleanScore(r.score), n };
  if (r.sw) o.w = String(r.sw).slice(0, 60); else o.s = +r.seed >>> 0;
  if (isBox(r)) o.z = pzSizeOf(r.size); else if (PACES[r.pace]) o.p = r.pace;
  const tl = tlMine(r);
  if (tl) { let k = tl.t.map((_, i) => i); if (k.length > 16) { const st = (k.length - 1) / 15; k = [...new Set([...Array(16)].map((_, j) => Math.round(j * st)))]; }
    o.t = k.map(i => Math.round(tl.t[i])); o.q = k.map(i => Math.round(tl.s[i])); }
  return o;
}
// Packed links (?r=): the run's link facts as bytes, in base64url.
//   byte 0   mode (4 bits) | speed or box size (2 bits, 3 = none) | seed kind (2 bits: 0 a number, 1 a Today's drop day, 2 seed words)
//   score    varint
//   seed     4 bytes; or the day as a varint, days since 1 Jan 2026 (that day's seed is worked out again); or words (length + UTF-8)
//   name     length + UTF-8 (0 for none)
//   line     optional: the run's length in seconds (varint), then each later point as a share of the final score (0-255),
//            points evenly spaced in time from a score of 0 at the start. Within about 1% of the real line.
const CH_MODES = ['classic', 'rot', 'amnesia', 'puzzle', 'bounty', 'chaos', 'dig', 'blitz'], CH_PACES = ['slow', 'normal', 'fast'], CH_SIZES = ['s', 'm', 'l'];
const CH_DAY0 = Date.UTC(2026, 0, 1);
const chDayNum = ds => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ds || ''); return m ? Math.round((Date.UTC(+m[1], m[2] - 1, +m[3]) - CH_DAY0) / 864e5) : -1; };
const chDayStr = n => new Date(CH_DAY0 + n * 864e5).toISOString().slice(0, 10);
const bytesB64u = b => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64uBytes = t => Uint8Array.from(atob(String(t).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
function chPack(r, name) {
  const o = chObj(r, name), b = [], vi = (n) => { n = Math.max(0, Math.floor(n)); do { let x = n & 127; n = Math.floor(n / 128); if (n) x |= 128; b.push(x); } while (n); };
  const txt = t => { const u = [...new TextEncoder().encode(t)].slice(0, 60); b.push(u.length, ...u); };
  const mi = Math.max(0, CH_MODES.indexOf(o.v)), ps = o.v === 'puzzle' ? CH_SIZES.indexOf(o.z || 's') : o.p ? CH_PACES.indexOf(o.p) : 3;
  const dn = r.mode === 'daily' && o.s != null ? chDayNum(r.day) : -1, dayOk = dn >= 0 && hashStr('wordfall3:' + chDayStr(dn)) === o.s;
  const sk = o.w ? 2 : dayOk ? 1 : 0;
  b.push(mi | (ps < 0 ? 3 : ps) << 4 | sk << 6);
  vi(o.sc);
  if (sk === 2) txt(o.w); else if (sk === 1) vi(dn); else b.push(o.s >>> 24 & 255, o.s >>> 16 & 255, o.s >>> 8 & 255, o.s & 255);
  txt(o.n || '');
  if (o.t && o.t.length >= 2 && o.q[0] === 0) { vi(o.t[o.t.length - 1]); for (let i = 1; i < o.q.length; i++) b.push(Math.max(0, Math.min(255, Math.round(o.q[i] / o.sc * 255)))); }
  return bytesB64u(b);
}
// A packed link back into the same shape as the JSON ones (chRead checks it over either way).
function chUnpack(t) {
  const b = b64uBytes(String(t).slice(0, 400)); let i = 0;
  const byte = () => { if (i >= b.length) throw new Error('short'); return b[i++]; };
  const vi = () => { let n = 0, m = 1, x; do { x = byte(); n += (x & 127) * m; m *= 128; } while (x & 128 && m < 2 ** 35); return n; };
  const txt = () => { const n = byte(); if (i + n > b.length) throw new Error('short'); const s = new TextDecoder().decode(b.slice(i, i + n)); i += n; return s; };
  const b0 = byte(), v = CH_MODES[b0 & 15] || 'classic', ps = b0 >> 4 & 3, sk = b0 >> 6;
  const o = { v, sc: vi() };
  if (v === 'puzzle') o.z = CH_SIZES[ps] || 's'; else if (ps < 3) o.p = CH_PACES[ps];
  if (sk === 2) o.w = txt(); else if (sk === 1) o.s = hashStr('wordfall3:' + chDayStr(vi())); else o.s = ((byte() << 24) | (byte() << 16) | (byte() << 8) | byte()) >>> 0;
  o.n = txt();
  if (i < b.length) {
    const T = vi(), q = [0, ...b.slice(i)].map(x => Math.round(x / 255 * o.sc)), n = q.length;
    if (n >= 2) { o.t = q.map((_, k) => Math.round(k * T / (n - 1))); o.q = q; }
  }
  return o;
}
function chLink(r) { return chOk(r) ? chBase() + '?r=' + chPack(r, cleanNick(net.nick)) : ''; }
const chShort = r => chBase() + '?b=' + Math.round(+r.at).toString(36);
// Short links (?b=) need the run on the website's server under your account. Runs found there are remembered, so a
// second copy is instant.
const chSeen = new Set();
const chWait = ms => new Promise(res => setTimeout(res, ms));
async function chHas(st, at) {
  if (chSeen.has(at)) return true;
  const { data } = await acct.sb.from('runs').select('at').eq('user_id', st.uid).eq('at', at).limit(1).then(x => x, () => ({}));
  if (data && data.length) { chSeen.add(at); return true; }
  return false;
}
// The short link for one of your runs, or '' when it can't have one (a guest, claude.ai, or a run the server no
// longer keeps). Signed in but your account still loading: wait for it. Not on the server yet (a run that has only
// just ended, or one that never went up): send it now, then look again.
async function chServerLink(r) {
  const at = Math.round(+r.at);
  if (window.claude || !acct.sb || !acct.user || !(at > 0)) return '';
  for (let i = 0; i < 30 && !(syncSt && syncSt.on); i++) await chWait(200);
  const st = syncSt; if (!st || !st.on) return '';
  if (await chHas(st, at)) return chShort(r);
  await acct.sb.from('runs').upsert({ user_id: st.uid, at, data: r }, { onConflict: 'user_id,at', ignoreDuplicates: true }).then(x => x, () => null);
  for (let i = 0; i < 4; i++) { if (syncSt !== st) return ''; if (await chHas(st, at)) return chShort(r); await chWait(600); }
  return '';
}
function chCopy(btn, r) {
  const long = chLink(r); if (!long) { btn.hidden = true; return; }
  const lbl = btn.innerHTML, at = Math.round(+r.at);
  // Look it up while you read, so the click usually has the answer already.
  if (!window.claude && acct.sb && syncSt && syncSt.on && at > 0) chHas(syncSt, at).catch(() => {});
  let busy = false;
  btn.onclick = async () => {
    if (busy) return; busy = true;
    const known = chSeen.has(at);
    // The link, at most 6 seconds away: short when the server has the run, long otherwise.
    const urlP = known ? Promise.resolve(chShort(r)) : Promise.race([chServerLink(r).catch(() => ''), chWait(6000).then(() => '')]).then(u => u || long);
    const slow = known ? 0 : setTimeout(() => { if (btn.isConnected && busy) btn.innerHTML = CH_ICON + 'Making link…'; }, 300);
    const done = url => { clearTimeout(slow); busy = false; if (!btn.isConnected) return;
      btn.innerHTML = CH_ICON + 'Link copied'; setTimeout(() => { if (btn.isConnected) btn.innerHTML = lbl; }, 2400);
      toast(url === long ? 'Link copied. Send it to a friend: it opens this run with your score to beat.' : 'Short link copied. Send it to a friend: it opens this run with your score to beat.', 'o'); };
    const fail = async () => { const url = await urlP; clearTimeout(slow); busy = false; if (btn.isConnected) btn.innerHTML = lbl; prompt('Copy this link:', url); };
    try {
      // Safari only lets a page copy straight from the click, so hand the clipboard the link's promise when it can take one.
      if (!known && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        try { await navigator.clipboard.write([new ClipboardItem({ 'text/plain': urlP.then(u => new Blob([u], { type: 'text/plain' })) })]); done(await urlP); return; } catch {}
      }
      const url = await urlP;
      await navigator.clipboard.writeText(url); done(url);
    } catch { fail(); }
  };
}
// A link's run, checked over: anything odd falls back to something safe, and a link that can't be played gives null.
function chRead(o) {
  if (!o || typeof o !== 'object') return null;
  const v = MODES[o.v] && !isSoon(o.v) ? o.v : 'classic', sc = cleanScore(o.sc);
  const w = typeof o.w === 'string' ? normSeed(o.w) : '', sd = Number.isInteger(o.s) && o.s >= 0 && o.s < 2 ** 32 ? o.s : null;
  if (!sc || (!w && sd == null)) return null;
  const n = seedNum(w), tl = Array.isArray(o.t) && Array.isArray(o.q) ? cleanTl({ t: o.t, s: o.q }) : null;
  return { v, sc, n: cleanNick(o.n) || 'Your friend', w, seed: w ? (n != null ? n : hashStr('wordfall-seed:' + w)) : sd,
    p: PACES[o.p] ? o.p : 'normal', z: pzSizeOf(o.z), tl: tl && tl.s[tl.s.length - 1] <= sc ? tl : null, fresh: false };
}
// The link this page was opened with, if any. A short link (?b=) only says which run; chalBoot fetches it. A packed
// link (?r=) or an older JSON one (?beat=) carries the run itself.
const chal = (() => {
  try {
    const q = new URLSearchParams(location.search), b = q.get('b');
    if (b && /^[0-9a-z]{6,10}$/.test(b)) return { ref: parseInt(b, 36), fresh: false };
    const pk = q.get('r'); if (pk && /^[\w-]{8,400}$/.test(pk)) return chRead(chUnpack(pk));
    const raw = q.get('beat'); if (!raw) return null;
    return chRead(JSON.parse(unb64u(raw.slice(0, 3000))));
  } catch { return null; }
})();
// A short link's run from the server, with its player's name; null if it's gone (or the server can't be reached).
async function chFetch(at) {
  const sb = await supaClient().catch(() => null); if (!sb) return null;
  const { data } = await sb.from('runs').select('user_id,data').eq('at', at).limit(5).then(x => x, () => ({}));
  const row = (data || []).find(x => x && chOk(x.data)); if (!row) return null;
  const p = await sb.from('profiles').select('username').eq('id', row.user_id).maybeSingle().then(x => x.data, () => null);
  return chRead(chObj(row.data, p && p.username));
}
// The race: beside your score, theirs as it stood at this second of their run. Before the start, after their run had
// ended, and on links without a score line, it's their final score to beat.
function chRival(B) {
  const c = game.ch, at = c.tl && !game.counting ? tlAt(Math.floor(B.elapsed / 1000), c.tl.t, c.tl.s) : null, v = at == null ? c.sc : at;
  if (at != null) game.chLive = true;
  else if (game.chLive) { game.chLive = false; if (B.phase !== 'over') toast(`${c.n}’s run ended here, on ${n0(c.sc)}`, ''); }
  setText(byId('sBestL'), at == null ? 'To beat' : c.n);
  setText(byId('sBest'), n0(v));
  byId('sBestW').classList.toggle('ahead', B.score > v);
}
// Holds the welcome sheet and the menu tour until the link's run is over.
var chalOn = !!chal;
async function chalBoot() {
  if (!chal) return;
  try { history.replaceState(null, '', location.pathname + location.hash); } catch {}
  const wait = ms => new Promise(res => setTimeout(res, ms));
  if (chal.ref) {   // a short link: fetch the run first
    const got = await chFetch(chal.ref);
    if (!got) { chalOn = false; toast("Couldn't open that Beat my run link: the run isn't on the server any more.", 'bad'); if (!prog().level) askLevel(); else tourCheck(); return; }
    Object.assign(chal, got);
  }
  // On the website the sign-in loads in the background: give it a moment, since a signed-in player skips the guide.
  for (let i = 0; i < 20 && !lb.ready; i++) await wait(150);
  for (let i = 0; i < 20 && lb.self && acct.avail && !acct.ready; i++) await wait(150);
  chal.fresh = !prog().level && !acct.user;
  document.documentElement.classList.remove('dv-intro');
  closeOv(true);
  startSolo('practice', false, { ch: chal });
}

