/* ================= Friends: requests, a friends list, private messages and match invites =================
   Click a player's name or picture (in Global chat, on a leaderboard) for their profile, where you can add them. Requests, match invites and new
   messages arrive in the chat panel's Inbox; Friends lists your friends, where you message them, invite them to a
   match or unfriend them. The Versus card lists them too, with an Invite button each.
   On claude.ai: shared db docs social/<viewer id> (your requests, friends, refusals and invites) and dms/<viewer id>
   (the messages you've sent, per friend). Anyone signed in to the page can read those, so messages there aren't
   private. On the website: the Supabase tables from supabase/friends.sql, where only the two players can read a
   message; until that has run, Friends says it isn't switched on yet. */
const DM_KEEP = 30, INV_FRESH = 30 * 60 * 1000, FR_MAX = 100;
const fr = { started: false, ready: false, live: false, off: '', me: '', people: {}, rel: {}, inv: [], sent: {}, msgs: {}, thread: null,
  mine: null, mineDm: null, others: [], othersDm: [], offs: [], chain: Promise.resolve(), sb: null, ch: null, poll: 0, reload: null,
  seen: loadJSON('wordfall-fr-seen', {}), gone: loadJSON('wordfall-fr-gone', {}), told: new Set(), loadedOnce: false };
const frArr = v => Array.isArray(v) ? v.filter(x => typeof x === 'string' && x.length < 80).slice(0, FR_MAX) : [];
const frName = id => (fr.people[id] && fr.people[id].name) || chat.names[id] || 'Player';
const frIcon = id => (fr.people[id] && fr.people[id].icon) || 'tile';
const frFriends = () => Object.keys(fr.rel).filter(id => fr.rel[id] === 'friend').sort((a, b) => frLast(b) - frLast(a) || frName(a).localeCompare(frName(b)));
const frLast = id => { const m = fr.msgs[id]; return m && m.length ? m[m.length - 1].t : 0; };
const frUnread = id => (fr.msgs[id] || []).filter(m => !m.me && m.t > (+fr.seen[id] || 0)).length;
const frInvites = () => fr.inv.filter(v => fr.rel[v.id] === 'friend' && !fr.gone[v.id + ':' + v.t] && Date.now() - v.t < INV_FRESH);
const frIncoming = () => Object.keys(fr.rel).filter(id => fr.rel[id] === 'in');
const frInboxN = () => frIncoming().length + frInvites().length + frFriends().filter(id => frUnread(id) > 0).length;
function frPerson(id, name, icon) {
  const p = fr.people[id] || (fr.people[id] = { id });
  if (name) p.name = name;
  if (icon && ICON_BY[icon]) p.icon = icon;
}
function frStop() {
  fr.offs.forEach(f => { try { f(); } catch {} }); fr.offs = [];
  if (fr.ch) { try { fr.sb.removeChannel(fr.ch); } catch {} fr.ch = null; }
  clearInterval(fr.poll); fr.poll = 0;
}
// Start (or restart, when who's signed in changes) the friends backend.
function frStart() {
  const me = lb.self ? (acct.user ? acct.user.id : '') : lb.uid || '';
  if (fr.started && me === fr.me) { frRender(); return; }
  frStop();
  Object.assign(fr, { started: true, ready: false, live: false, off: '', me, rel: {}, inv: [], msgs: {}, thread: null, mine: null, mineDm: null, others: [], othersDm: [], loadedOnce: false });
  if (!lb.db && !lb.self) fr.off = "Friends aren't available here.";
  else if (!me) fr.off = lb.self ? 'sign' : 'Sign in to claude.ai to add friends.';
  if (fr.off) { fr.ready = true; frRender(); return; }
  // A backend that can't start leaves friends off; chat carries on.
  try { if (lb.self) frSbStart(); else frArtStart(); }
  catch (e) { frStop(); Object.assign(fr, { started: true, me, off: "Friends couldn't load right now.", ready: true }); frRender(); }
}
function frCan() {
  if (fr.off === 'sign') return { why: 'Sign in to add friends and message them.', act: 'Sign in' };
  if (fr.off) return { why: fr.off };
  if (lb.self && !acctName()) return { why: 'Pick a username to add friends.', act: 'Pick a username' };
  if (!lb.self && lb.canWrite === false) return { why: 'Your access can read this page but not add friends. Ask the owner for Contributor access.' };
  return { ok: true };
}

