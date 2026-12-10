/* ================= Self-hosted rooms (Supabase Realtime) =================
   Inside claude.ai the page uses the platform's live rooms. Anywhere else (a copy
   hosted on Netlify, say) it falls back to Supabase Realtime when WF_SUPABASE is
   filled in. The adapter offers the same calls the game uses: join, presence,
   onPeers, emit, on and leave. The connection itself (WF_SUPABASE, supaClient)
   is set up next to the leaderboard. */
async function supabaseRooms() {
  const client = await supaClient();
  if (!client) return null;
  const me = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2)) ;
  // Supabase lets each client update its presence only 5 times in 30 seconds, and closes the
  // channel past that, which froze every board a few seconds into a match. So presence here
  // only says who is in the room: one track on joining, and again (at most every 7.5 s) when
  // the player's status changes. The state the game sets many times a second (score, board)
  // travels as a broadcast instead: sent when it changes, a few times a second at most, and
  // repeated every few seconds so a dropped message or a newcomer catches up.
  const join = name => new Promise((resolve, reject) => {
    const ch = client.channel(name, { config: { presence: { key: me }, broadcast: { self: false } } });
    const topics = new Map(), watchers = new Set(), states = new Map();
    let keys = [], metas = {}, mine = {}, done = false, live = false, gone = false;
    let sentAt = 0, sendT = 0, trackAt = -1e9, trackT = 0, needTrack = false, tellQ = false;
    const deliver = (t, data, from) => {
      const msg = { topic: t, data, peer: from, sameTab: from === me, by: null, guest: false, at: Date.now() };
      (topics.get(t) || []).slice().forEach(fn => { try { fn(msg); } catch (e) { console.error(e); } });
    };
    // Who is here: everyone in the room's presence, anyone whose state arrived in the last few
    // seconds (their presence may be catching up after a reconnect), and this tab while its
    // channel is connected. A tab that has lost its connection doesn't list itself.
    const peersNow = () => {
      const now = Date.now(), ids = new Set(keys);
      for (const [k, v] of states) if (now - v.at < 6000) ids.add(k);
      if (live) ids.add(me); else ids.delete(me);
      return [...ids].map(k => ({ peer: k, kind: 'viewer', sameTab: k === me, isMe: k === me, guest: false, by: null,
        presence: k === me ? { ...mine } : { ...(states.get(k)?.p || metas[k] || {}) } }));
    };
    const tell = () => {
      if (tellQ || gone) return;
      tellQ = true;
      queueMicrotask(() => {
        tellQ = false;
        if (gone) return;
        const peers = peersNow();
        watchers.forEach(fn => { try { fn({ peers, joined: [], updated: [], left: [] }); } catch (e) { console.error(e); } });
      });
    };
    const sendState = () => {
      clearTimeout(sendT); sendT = 0;
      if (gone || !live) return;
      sentAt = Date.now();
      ch.send({ type: 'broadcast', event: 's', payload: { from: me, p: mine } }).catch(() => {});
    };
    // More players, longer gaps, so the room stays well inside Supabase's message limits.
    const queueState = () => {
      if (sendT || gone) return;
      const wait = Math.max(250, 120 * keys.length) - (Date.now() - sentAt);
      if (wait <= 0) sendState(); else sendT = setTimeout(sendState, wait);
    };
    const track = () => {
      clearTimeout(trackT); trackT = 0;
      if (gone || !live) return;
      const wait = trackAt + 7500 - Date.now();
      if (wait > 0) { trackT = setTimeout(track, wait); return; }
      trackAt = Date.now(); needTrack = false;
      ch.track({ p: mine }).catch(() => {});
    };
    const beat = setInterval(() => { if (live && Date.now() - sentAt > 4000) queueState(); tell(); }, 2000);
    ch.on('presence', { event: 'sync' }, () => {
      const st = ch.presenceState();
      keys = Object.keys(st);
      metas = {};
      for (const k of keys) { const m = st[k] || [], last = m[m.length - 1] || {}; metas[k] = last.p && typeof last.p === 'object' ? last.p : {}; }
      tell();
    });
    ch.on('presence', { event: 'join' }, ({ key }) => { if (key !== me) queueState(); });   // greet newcomers
    ch.on('presence', { event: 'leave' }, ({ key, currentPresences }) => { if (key !== me && !(currentPresences || []).length) states.delete(key); });   // gone, not just re-tracked
    ch.on('broadcast', { event: 's' }, ({ payload }) => {
      if (!payload || typeof payload.from !== 'string' || payload.from === me || !payload.p || typeof payload.p !== 'object') return;
      states.set(payload.from, { p: payload.p, at: Date.now() });
      tell();
    });
    ch.on('broadcast', { event: 'm' }, ({ payload }) => {
      if (!payload || typeof payload.t !== 'string' || typeof payload.from !== 'string') return;
      deliver(payload.t, payload.d, payload.from);
    });
    const api = Object.freeze({
      name,
      async presence(patch) {
        let status = false;
        for (const [k, v] of Object.entries(patch || {})) {
          if (!['score', 'b', 'hb', 'tg'].includes(k)) status = true;
          if (v === null) delete mine[k]; else mine[k] = v;
        }
        if (status || needTrack) track();
        queueState(); tell();
      },
      onPeers(fn) { watchers.add(fn); setTimeout(() => { if (!gone && watchers.has(fn)) fn({ peers: peersNow(), joined: [], updated: [], left: [] }); }, 0); return () => watchers.delete(fn); },
      on(t, fn) { if (!topics.has(t)) topics.set(t, []); topics.get(t).push(fn); return () => { const a = topics.get(t) || []; const i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }; },
      async emit(t, data) {
        deliver(t, data, me);   // the sender hears its own events, like the platform's rooms
        const r = await ch.send({ type: 'broadcast', event: 'm', payload: { t, d: data === undefined ? null : data, from: me } });
        if (r !== 'ok') throw Object.assign(new Error('send failed'), { code: 'upstream_error' });
      },
      async leave() {
        gone = true; live = false;
        clearInterval(beat); clearTimeout(sendT); clearTimeout(trackT);
        watchers.clear(); topics.clear();
        try { await client.removeChannel(ch); } catch {}
      },
    });
    // Supabase rejoins a dropped channel by itself; each time it's back, re-announce this tab.
    ch.subscribe(status => {
      if (gone) return;
      if (status === 'SUBSCRIBED') {
        live = true; needTrack = true;
        if (Object.keys(mine).length) { track(); sendState(); }
        tell();
        if (!done) { done = true; resolve(api); }
      } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
        if (!done) { done = true; reject(Object.assign(new Error(status), { code: 'upstream_error' })); return; }
        live = false; tell();
      }
    });
  });
  return { join, selfHosted: true };
}

const net = { chat: [], chatUnread: 0, played: false, lobby: null, ready: false, r: null, code: '', nick: store.get('wordfall-nick') || '', myPeer: null, peers: [], match: null, offs: [], lastPush: 0, pushT: null, botStates: new Map(), fill: store.get('wordfall-fill') !== 'off' };
(async () => {
  try {
    const c = window.claude;
    if (c && typeof c.use === 'function') net.lobby = await c.use('room');
    else net.lobby = await supabaseRooms();
  } catch (e) { console.warn('Online unavailable', e); net.lobby = null; }
  net.ready = true;
  if (curPage === 'online') renderPage();
  roomChanged();
})();
const randCode = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random() * 23)]).join('');
const cleanNick = s => String(s || '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16);
const peerNick = p => cleanNick(p && p.presence && p.presence.nick) || 'Player';

async function joinRoom(nick, code) {
  net.nick = nick; store.set('wordfall-nick', nick);
  net.code = code;
  const r = await net.lobby.join('wordfall-' + code);
  net.r = r;
  net.offs.push(r.onPeers(ch => {
    net.peers = ch.peers;
    const me = ch.peers.find(p => p.sameTab);
    if (me) net.myPeer = me.peer;
    if ($('#plist')) renderLobbyList();
    roomChanged();
    checkBattleEnd();
  }));
  net.offs.push(r.on('start', msg => onNetStart(msg)));
  net.offs.push(r.on('pre', msg => onRoomPre(msg)));
  net.offs.push(r.on('room', msg => onRoomMsg(msg)));
  net.offs.push(r.on('chat', msg => onRoomChat(msg)));
  net.offs.push(r.on('attack', msg => onNetAttack(msg)));
  net.offs.push(r.on('bots', msg => onNetBots(msg)));
  net.offs.push(r.on('bye', msg => {
    const x = !msg.sameTab && net.match && msg.data && msg.data.m === net.match.mid && net.match.roster.get(msg.peer);
    if (x) { x.left = true; checkBattleEnd(); }
  }));
  net.sentV = roomV();
  await r.presence({ nick, ic: myIcon, st: 'lobby', score: 0, b: '', m: 0, uid: chatMe() || '', j: Date.now(), v: net.sentV });
}
async function leaveRoom() {
  net.offs.forEach(f => { try { f(); } catch {} });
  net.offs = [];
  if (net.r) { try { await net.r.leave(); } catch {} }
  net.r = null; net.peers = []; net.match = null; net.played = false; net.rk = ''; net.chat = []; net.chatUnread = 0;
  roomCountEnd();
  roomChanged(); renderChat();
}
// A closing tab says goodbye, so the rest of the match counts it out at once instead of
// waiting out the grace period, then leaves the room.
addEventListener('pagehide', () => {
  rkPageHide();
  if (!net.r) return;
  if (net.match && game && game.mode === 'online' && !game.over) net.r.emit('bye', { m: net.match.mid }).catch(() => {});
  leaveRoom();
});
const roomPeers = () => net.peers.filter(p => p.kind === 'viewer');
// The lobby's Invite friends list: friends who aren't in the room yet, each with an Invite button (it lands in their inbox).
function lobbyInvites() {
  const el = $('#lInv'); if (!el || !net.r) return;
  const out = friendsToInvite().filter(f => !roomPeers().some(p => p.presence.uid === f.id));
  const sig = out.map(f => f.id + (f.sent ? 1 : 0)).join(',') + '|' + (frCan().ok ? 1 : 0); if (el.dataset.sig === sig) return; el.dataset.sig = sig;
  el.innerHTML = out.length ? `<span class="tc-k">Invite friends</span><ul class="vr-list vr-fr">${out.map(f => `<li>${iconHTML(f.icon || 'tile', 'sm')}<b>${esc(f.name)}</b><button class="vr-b${f.sent ? '' : ' main'}" type="button" data-inv="${esc(f.id)}"${f.sent ? ' disabled' : ''}>${f.sent ? 'Invited' : 'Invite'}</button></li>`).join('')}</ul>`
    : `<p class="pkmsg">${frCan().ok ? 'No friends to invite yet. To add one, click a player\'s name in Global chat.' : 'Send friends the code or the invite link.'}</p>`;
  el.querySelectorAll('[data-inv]').forEach(b => { b.onclick = async () => {
    b.disabled = true; const err = await friendInvite(b.dataset.inv);
    setText($('#lMsg'), err || 'Invite sent. They can join from their inbox.'); el.dataset.sig = ''; lobbyInvites();
  }; });
}
function renderLobbyList() {
  const ul = $('#plist'); if (!ul) return;
  const ps = roomPeers(), host = roomHost(), me = !!host && host.sameTab;
  ul.innerHTML = '';
  for (const p of ps) {
    const li = document.createElement('li');
    if (p.sameTab) li.className = 'me';
    const st = p.presence.st || 'lobby';
    li.insertAdjacentHTML('beforeend', iconHTML(ICON_BY[p.presence.ic] ? p.presence.ic : 'tile'));
    const nm = document.createElement('b'); nm.textContent = peerNick(p) + (p.sameTab ? ' (you)' : '');
    li.appendChild(nm);
    if (host && p.peer === host.peer) li.insertAdjacentHTML('beforeend', '<em class="vr-host">Host</em>');
    const s = document.createElement('span'); s.textContent = st === 'play' ? 'Playing' : 'Ready';
    li.appendChild(s);
    ul.appendChild(li);
  }
  document.querySelectorAll('.on-hostonly').forEach(e => { e.hidden = !me; });
  document.querySelectorAll('.on-guestonly').forEach(e => { e.hidden = me; });
  const hn = host ? peerNick(host) : 'the host';
  lobbyInvites();
  setText($('#lHostV'), roomVName(host && host.presence.v));
  setText($('#lHostN'), `Only ${hn}, the host, can change the mode and start the match.`);
  const ready = ps.filter(p => p.presence.st !== 'play').length;
  const busy = ps.some(p => p.presence.st === 'play');
  const bots = net.fill ? botCount : 0, need = bots ? 1 : 2;
  $('#mStart').disabled = ready < need || !!roomCount;
  $('#lMsg').textContent = busy && ready < need ? 'A match is running. The next one can start when it ends.'
    : !me ? `Waiting for ${hn} to start the match.`
    : ready < need ? 'Waiting for at least one more player.'
    : `${ready} player${ready === 1 ? '' : 's'} ready${bots ? ` + ${bots} bot${bots === 1 ? '' : 's'}` : ''}.${net.played ? '' : ' Everyone gets a 5-second countdown.'}`;
}
function onNetStart(msg) {
  const d = msg.data || {};
  if (typeof d.seed !== 'number' || !Array.isArray(d.ids) || !d.ids.includes(net.myPeer)) return;
  if (!rkNetOk(d)) return;
  // The same start heard twice, or a game still being played here: leave it. A player already knocked out of
  // the last match (watching the rest, or on its results) goes straight into the new one.
  if (net.match && typeof d.mid === 'number' && net.match.mid === d.mid >>> 0 && game && game.mode === 'online') return;
  if (game && !game.over && game.me && game.me.phase !== 'over' && titleEl.hidden && !game.tut) return;
  roomCountEnd();
  // A screen change still running here (the trip back to the room, say) must not land on top of the match,
  // and a box that had the keyboard (a code, a chat message) lets go of it.
  xferGen++;
  holdClear();
  if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
  net.played = true;
  bankLiveGame();
  const seed = d.seed >>> 0, mid = typeof d.mid === 'number' ? d.mid >>> 0 : seed;
  const bots = (Array.isArray(d.bots) ? d.bots : []).slice(0, BOTS_MAX)
    .filter(b => b && typeof b.id === 'string' && /^bot-\d{1,2}$/.test(b.id))
    .map(b => ({ id: b.id, name: cleanNick(b.name) || 'Bot', level: BOT_LEVELS[b.level] ? b.level : 'easy', r: d.rk ? rkNum(b.r, 0, 5000, 1500) : 0 }));
  const t0 = performance.now();
  net.match = { seed, mid, ids: d.ids.filter(x => typeof x === 'string').slice(0, 16), host: typeof d.host === 'string' ? d.host : '', bots,
    roster: new Map(), hostSeen: t0, botsAt: t0 + 4000 };
  net.botStates = new Map();
  const nv = VARIANTS[d.variant] ? d.variant : 'classic';
  hideEnd(); game = { mode: 'online', variant: nv, pzSize: pzSizeOf(d.pz), me: null, bots: [], over: false, outAt: {}, finale: false, seedWords: normSeed(typeof d.sw === 'string' ? d.sw : ''), seed, pace: paceFor(nv, paceOf(d.pace)), bans: nv === 'puzzle' ? new Set() : null };
  game.wotd = pickWotd(hashStr('wordfall-wotd:' + seed));
  game.me = new Board({ seed, ...modeOpts(nv, true), hooks: { ...myHooks(), changed: () => { updatePanels(); netPush(); } }, variant: nv, wotd: game.wotd, pace: game.pace, mseed: seed }); runTicket(game);
  if (d.rk) rkOnStart(d);   // before the screen is laid out, so it reads as Ranked
  if (isHost()) game.bots = bots.map((b, i) => { const x = makeBot(b.id, b.name, b.level, seed ^ Math.imul(0x85ebca6b, i + 1)); if (d.rk) x.lv = rkBotLv(b.r); return x; });
  game.best = +(store.get('wordfall-best') || 0);
  paused = false;
  setLayout();
  buildOpps();
  updatePanels();
  closeModal(); hideTitle();
  net.r.presence({ st: 'play', score: 0, b: game.me.encode(), m: mid }).catch(() => {});
  // Counted from when the start arrived, not from when this screen gets through its loading screen.
  startCount(game, t0 + XF_REVEAL + COUNT_LEAD);
  playTransition(d.rk ? 'Ranked' : runLabel('online'), null, { start: true, t0, variant: nv, vs: true });
}
function netPush() {
  if (!net.r || !game || !game.me || game.mode !== 'online') return;
  clearTimeout(net.pushT);
  const go = () => { net.lastPush = performance.now(); if (net.r && game && game.mode === 'online' && !game.over) net.r.presence({ score: game.me.total(), b: game.me.encode() }).catch(() => {}); };
  if (performance.now() - net.lastPush > 250) go(); else net.pushT = setTimeout(go, 250);
}
// The match roster: every player who has started this match, with the last state heard from
// them. Someone who drops out of the room for a moment keeps their place; a player missing for
// longer than NET_GRACE, silent while "playing" for longer than NET_STALE (boards send a
// heartbeat every NET_BEAT), back in the lobby, or gone with a goodbye (their tab closed)
// counts as out with their last score. While
// this tab is offline itself the clocks stand still, so a dropped connection can't hand
// anyone a win; the round timer still ends the match.
const NET_GRACE = 8000, NET_STALE = 10000, NET_BEAT = 3000;
function noteRoster() {
  const M = net.match; if (!M) return;
  const now = performance.now();
  if (!net.peers.some(p => p.sameTab)) {
    for (const x of M.roster.values()) { x.seen = now; x.heard = now; }
    M.hostSeen = now; M.botsAt = Math.max(M.botsAt, now);
    return;
  }
  for (const p of net.peers) {
    if (p.sameTab || p.kind !== 'viewer' || !M.ids.includes(p.peer)) continue;
    const pr = p.presence || {}, x = M.roster.get(p.peer);
    if (p.peer === M.host) M.hostSeen = now;
    if (pr.m !== M.mid) { if (x && pr.st === 'lobby') x.left = true; continue; }
    const key = `${pr.st}|${pr.score}|${pr.hb}|${pr.b}`;
    if (!x) M.roster.set(p.peer, { peer: p.peer, presence: pr, seen: now, heard: now, key, left: false });
    else { x.presence = pr; x.seen = now; if (x.key !== key) { x.key = key; x.heard = now; } }
  }
}
function matchPeers() {
  const M = net.match;
  if (!M) return [];
  noteRoster();
  const now = performance.now();
  return [...M.roster.values()].map(x => ({ peer: x.peer, presence: x.presence,
    lost: x.left || now - x.seen > NET_GRACE || (x.presence.st === 'play' && now - x.heard > NET_STALE) }));
}
// The host's bots count as out once the host has left, or its bot updates stop coming.
function hostBotsLive() {
  const M = net.match, now = performance.now();
  return !!M && !M.roster.get(M.host)?.left && now - M.hostSeen < NET_GRACE && now - M.botsAt < NET_STALE;
}
// While a match runs, every board re-sends its state every few seconds even when nothing
// changed, so the others can tell a quiet board from a dropped connection.
setInterval(() => {
  if (net.r && net.match && game && game.mode === 'online' && !game.over) {
    net.hb = ((net.hb || 0) + 1) % 1000;
    net.r.presence({ hb: net.hb }).catch(() => {});
  }
}, NET_BEAT);
// The host shares its bots' boards with the room twice a second.
let botCastAt = 0;
function broadcastBots(force) {
  if (!isHost() || !net.r || !game.bots.length) return;
  const now = performance.now();
  if (!force && now - botCastAt < 500) return;
  botCastAt = now;
  net.r.emit('bots', { m: net.match.mid, list: game.bots.map(b => ({ id: b.id, s: b.board.total(), b: b.board.encode(), st: b.board.phase === 'over' ? 'out' : 'play', t: b.tgt === 'me' ? net.myPeer : b.tgt || '' })) }).catch(() => {});
}
function onNetBots(msg) {
  const d = msg.data || {};
  if (msg.sameTab || !net.match || msg.peer !== net.match.host || d.m !== net.match.mid || !Array.isArray(d.list)) return;
  net.match.botsAt = performance.now();
  for (const x of d.list.slice(0, 12)) {
    if (!x || !net.match.bots.some(b => b.id === x.id)) continue;
    net.botStates.set(x.id, { s: cleanScore(x.s), b: typeof x.b === 'string' ? x.b.slice(0, ROWS * COLS) : '', st: x.st === 'out' ? 'out' : 'play', t: typeof x.t === 'string' ? x.t.slice(0, 40) : '' });
  }
}
function netAttack(target, kind, n, botId) {
  if (!net.r) return;
  net.r.emit('attack', { to: target.id, kind, n, bot: botId || '' }).then(() => {
    if (!botId) toast(`${ORB[kind].icon} Sent ${attackLabel(kind, n)} to ${target.name}`, 'o');
  }).catch(e => {
    if (!botId) toast(e && e.code === 'not_permitted' ? 'Your access can\'t send attacks here' : 'Attack didn\'t send', 'bad');
  });
}
// Puzzle Box battles: a scored word is banned for everyone in the room. It rides on the attack topic
// (kind 'ban') so rooms need no new topic, and older copies of the game simply ignore it.
function netBan(w) {
  if (!game || game.mode !== 'online' || !net.r || !net.match || game.over) return;
  net.r.emit('attack', { kind: 'ban', w, m: net.match.mid }).catch(() => {});
}
function onNetAttack(msg) {
  const d = msg.data || {};
  if (d.kind === 'sum') { rkSumIn(msg); return; }
  if (msg.sameTab || !game || game.mode !== 'online' || game.over || !net.match) return;
  if (d.kind === 'end') {
    if (d.m === net.match.mid) finishBattle(['time', 'last', 'out'].includes(d.why) ? d.why : 'time', true);
    return;
  }
  if (d.kind === 'ban') {
    if (game.bans && d.m === net.match.mid && typeof d.w === 'string' && /^[a-z]{3,8}$/.test(d.w)) game.bans.add(d.w);
    return;
  }
  // Emotes and knockouts ride on the attack topic too (older copies of the game ignore kinds they don't know).
  const hostBot = typeof d.bot === 'string' && d.bot && msg.peer === net.match.host ? net.match.bots.find(b => b.id === d.bot) : null;
  if (d.kind === 'emote') {
    if (d.m !== net.match.mid || typeof d.e !== 'string' || !EMO_SVG[d.e] || (d.bot && !hostBot)) return;
    const from = hostBot ? hostBot.id : msg.peer, vs = vsState(), now = performance.now();
    if (now - (vs.heard[from] || 0) < 900) return;
    vs.heard[from] = now;
    showEmote(from, d.e, d.to === net.myPeer, hostBot ? hostBot.name : peerNick(net.peers.find(p => p.peer === msg.peer)));
    if (isHost() && !hostBot) botsHear(msg.peer, d.e, typeof d.to === 'string' ? d.to : null);
    return;
  }
  if (d.kind === 'ko') {
    if (d.m !== net.match.mid) return;
    const victim = d.v ? (msg.peer === net.match.host && net.match.bots.some(b => b.id === d.v) ? d.v : null) : msg.peer;
    if (!victim) return;
    const vs = vsState();
    if (vs.koSeen[victim]) return;
    vs.koSeen[victim] = 1;
    const by = d.by === net.myPeer ? 'me' : typeof d.by === 'string' ? d.by.slice(0, 40) : '';
    if (by && by !== victim) addKO(by, victim);
    return;
  }
  if (!ATTACKS.includes(d.kind)) return;
  const n = Math.max(1, Math.min(6, Math.floor(+d.n) || 1));
  const nb = d.bot ? net.match.bots.find(b => b.id === d.bot) : null;
  const who = nb ? nb.name : peerNick(net.peers.find(p => p.peer === msg.peer)), from = nb ? nb.id : msg.peer;
  if (d.to === net.myPeer) {
    if (game.me.phase === 'over') return;
    game.me.receive(d.kind, n);
    noteHit('me', from);
    tlHit();
    toast(hitMessage(who, d.kind, n), 'bad');
    atkFx(from, 'me', d.kind);
    const v = oppViews.get(from); if (v) v.ev.textContent = `${ORB[d.kind].icon} sent you ${attackLabel(d.kind, n)}`;
    return;
  }
  if (isHost()) {
    const b = game.bots.find(x => x.id === d.to);
    if (b && b.board.phase !== 'over') { b.board.receive(d.kind, n); noteHit(b.id, from); b.board.lastEvent = `${ORB[d.kind].icon} hit by ${who}`; }
  }
  // Attacks between other players fly across the screen too.
  if (typeof d.to === 'string') atkFx(from, d.to, d.kind);
}

