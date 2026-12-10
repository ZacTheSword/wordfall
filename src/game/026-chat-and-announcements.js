/* ================= Chat & announcements (home page) =================
   On claude.ai: shared db docs chat/<viewer id> (that player's last 20 messages) and
   news/<id> (announcements the artifact's owner posts). On the website: the Supabase tables
   from supabase/chat.sql (chat_messages, read through the chat_feed view, and announcements);
   until that has run, the panel says chat isn't switched on yet. Operators (supabase/admins.sql
   on the website, the artifact's owner on claude.ai) post and remove announcements and remove
   chat messages from the panel. */
const CHAT_LEN = 200, CHAT_GAP = 3000;
const chat = { tab: ['news', 'chat', 'friends', 'inbox'].includes(store.get('wordfall-chat-tab')) ? store.get('wordfall-chat-tab') : 'chat', open: false, started: false, ready: false, newsReady: false, off: false, err: '', note: '', owner: false, sb: null,
  msgs: [], news: [], names: {}, last: 0, reload: null,
  seenChat: +store.get('wordfall-chat-seen') || 0, seenNews: +store.get('wordfall-news-seen') || 0 };
// The chat tabs' red counts (up to 99+); each tab's name says its count too.
const HC_TABS = { news: ['hcNewsN', 'Announcements'], chat: ['hcChatN', 'Global chat'], friends: ['hcFrN', 'Friends'], inbox: ['hcInN', 'Inbox'], room: ['hcRoomN', 'Room chat'] };
const cap99 = n => n > 99 ? '99+' : String(n);
function hcCount(t, n) {
  const [dot, name] = HC_TABS[t], tab = $('#hcTab-' + t);
  setText($('#' + dot), n > 0 ? cap99(n) : '');
  if (tab) tab.setAttribute('aria-label', n > 0 ? `${name}, ${cap99(n)} new` : name);
}
const cleanMsg = v => String(v || '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, CHAT_LEN);
const chatMe = () => lb.self ? (acct.user ? acct.user.id : null) : lb.uid;
function chatAgo(t) {
  const d = (Date.now() - t) / 1000;
  return d < 45 ? 'now' : d < 3600 ? Math.round(d / 60) + 'm' : d < 86400 ? Math.round(d / 3600) + 'h' : new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}
async function chatInit() {
  if (chat.started) return;
  chat.started = true;
  try { frStart(); } catch (e) {}
  if (lb.self) {
    const sb = await supaClient().catch(() => null);
    if (!sb) { chat.off = true; chat.ready = chat.newsReady = true; renderChat(); return; }
    chat.sb = sb;
    const loadChat = async () => {
      const { data, error } = await sb.from('chat_feed').select('id,user_id,body,created_at,name,icon').order('id', { ascending: false }).limit(60);
      chat.ready = true;
      if (error) { if (syncMissing(error)) chat.off = true; else chat.err = "Chat couldn't load. It'll try again soon."; renderChat(); return; }
      chat.off = false; chat.err = '';
      chat.msgs = (data || []).reverse().map(x => ({ id: 's' + x.id, uid: x.user_id, name: cleanNick(x.name), icon: ICON_BY[x.icon] ? x.icon : '', b: cleanMsg(x.body), t: Date.parse(x.created_at) || 0 })).filter(m => m.b);
      renderChat();
    };
    const loadNews = async () => {
      const { data, error } = await sb.from('announcements').select('id,title,body,created_at').order('created_at', { ascending: false }).limit(20);
      chat.newsReady = true;
      if (!error) chat.news = (data || []).map(x => ({ id: 's' + x.id, title: String(x.title || '').slice(0, 80), body: String(x.body || '').slice(0, 1000), t: Date.parse(x.created_at) || 0 })).filter(n => n.title);
      renderChat();
    };
    chat.reload = loadChat; chat.reloadNews = loadNews;
    loadChat(); loadNews(); chatAdmin();
    let tm = null;
    sb.channel('wordfall-chat')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_messages' }, () => { clearTimeout(tm); tm = setTimeout(loadChat, 200); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'announcements' }, () => loadNews())
      .subscribe();
    setInterval(() => { if (!document.hidden) { loadChat(); loadNews(); } }, 90000);
    return;
  }
  if (!lb.db) { chat.off = true; chat.ready = chat.newsReady = true; renderChat(); return; }
  chat.owner = !!(lb.user && await lb.user.isOwner().catch(() => false));
  const slow = setTimeout(() => { if (!chat.ready) { chat.err = 'Chat is taking a while to load…'; renderChat(); } }, 10000);
  lb.db.collection('chat').orderBy('at', 'desc').limit(40).onSnapshot(snap => {
    const out = [];
    for (const d of snap.docs) {
      if (!d.exists) continue;
      const x = d.data() || {}, name = cleanNick(x.name), icon = ICON_BY[x.icon] ? x.icon : '';
      for (const m of Array.isArray(x.msgs) ? x.msgs.slice(-20) : []) {
        const b = cleanMsg(m && m.b), t = Math.floor(+(m && m.t) || 0);
        if (b && t > 0 && t < Date.now() + 60000) out.push({ id: d.id + ':' + t, uid: d.id, name, icon, b, t });
      }
    }
    chat.msgs = out.sort((a, b) => a.t - b.t).slice(-80);
    if (!snap.metadata || !snap.metadata.fromCache) { clearTimeout(slow); chat.ready = true; chat.err = ''; }
    renderChat();
  }, () => { clearTimeout(slow); chat.ready = true; chat.err = "Chat couldn't load right now."; renderChat(); });
  lb.db.collection('news').orderBy('at', 'desc').limit(20).onSnapshot(snap => {
    chat.news = snap.docs.filter(d => d.exists).map(d => { const x = d.data() || {}; return { id: d.id, title: String(x.title || '').slice(0, 80), body: String(x.body || '').slice(0, 1000), t: Math.floor(+x.at || 0) }; }).filter(n => n.title).sort((a, b) => b.t - a.t);
    chat.newsReady = true; renderChat();
  }, () => { chat.newsReady = true; renderChat(); });
}
// Who may post: signed in, with a username on the website; Contributor access or better on claude.ai.
function chatCan() {
  if (chat.off) return { msg: lb.self ? "Global chat isn't switched on yet." : "Chat isn't available here." };
  if (lb.self) {
    if (!acct.ready) return { msg: 'Checking your account…' };
    if (!acct.user) return { msg: 'Sign in to chat with other players.', act: 'Sign in' };
    if (!acctName()) return { msg: 'Pick a username to chat.', act: 'Pick a username' };
    return { ok: true };
  }
  if (!lb.uid) return { msg: 'Sign in to claude.ai to chat.' };
  if (lb.canWrite === false) return { msg: 'You can read the chat but not post. Ask the owner for Contributor access.' };
  return { ok: true };
}
async function chatSend(text) {
  const b = cleanMsg(text);
  if (!b || !chatCan().ok) return false;
  const now = Date.now();
  if (now - chat.last < CHAT_GAP) { chatNote('One message every few seconds, please.'); return false; }
  chat.last = now;
  try {
    if (lb.self) {
      const { error } = await chat.sb.from('chat_messages').insert({ user_id: acct.user.id, body: b });
      if (error) throw error;
      if (chat.reload) chat.reload();
    } else {
      const ref = lb.db.doc('chat/' + lb.uid), snap = await ref.get(), cur = snap.exists ? snap.data() || {} : {};
      const msgs = [...(Array.isArray(cur.msgs) ? cur.msgs : []), { t: now, b }].slice(-20);
      await ref.set({ name: net.nick || '', icon: myIcon, at: now, msgs });
    }
    chatNote('');
    return true;
  } catch (e) {
    chat.last = 0;
    chatNote(/slow down/i.test(`${e && e.message}`) ? 'Slow down a little.' : "That message didn't send. Try again.");
    return false;
  }
}
// On the website, operators are the players listed in supabase/admins.sql; the server checks again on every post or removal.
async function chatAdmin() {
  if (!lb.self || !chat.sb) return;
  const uid = acct.user ? acct.user.id : null;
  if (chat.adminOf === uid) return;
  chat.adminOf = uid; chat.owner = false;
  if (uid) {
    const { data, error } = await chat.sb.rpc('is_admin').then(x => x, e => ({ error: e }));
    if (chat.adminOf !== uid) return;
    chat.owner = !error && data === true;
  }
  renderChat();
}
// Operators take down a message or an announcement.
async function chatGone(table, id) {
  const { data, error } = await chat.sb.from(table).delete().eq('id', +String(id).slice(1)).select('id');
  if (error || !data || !data.length) throw error || new Error('Not removed');
}
async function newsRemove(n) {
  try {
    if (lb.self) { await chatGone('announcements', n.id); chat.news = chat.news.filter(q => q.id !== n.id); renderChat(); if (chat.reloadNews) chat.reloadNews(); }
    else await lb.db.doc('news/' + n.id).delete();
  } catch { chatNote("Couldn't remove that announcement."); }
}
const TRASH_SVG = '<svg class="hc-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 6.8h15"/><path d="M9.4 6.8V4.6h5.2v2.2"/><path d="M6.6 6.8l.8 12.3a1.7 1.7 0 0 0 1.7 1.6h5.8a1.7 1.7 0 0 0 1.7-1.6l.8-12.3"/><path d="M10.2 10.6v6.2"/><path d="M13.8 10.6v6.2"/></svg>';
// The first click turns it red; a second click within a few seconds removes it.
function chatDelBtn(what, go) {
  const x = document.createElement('button'), label = t => { x.title = t; x.setAttribute('aria-label', t); };
  x.type = 'button'; x.className = 'hc-del'; x.innerHTML = TRASH_SVG; label(`Remove this ${what}`);
  let tm = 0;
  x.onclick = e => {
    e.stopPropagation();
    if (!x.classList.contains('arm')) { x.classList.add('arm'); label(`Click again to remove this ${what}`); tm = setTimeout(() => { x.classList.remove('arm'); label(`Remove this ${what}`); }, 3000); return; }
    clearTimeout(tm); x.disabled = true;
    Promise.resolve(go()).finally(() => { x.disabled = false; x.classList.remove('arm'); label(`Remove this ${what}`); });
  };
  return x;
}
async function chatRemove(m) {
  try {
    if (lb.self) { await chatGone('chat_messages', m.id); chat.msgs = chat.msgs.filter(q => q.id !== m.id); renderChat(); if (chat.reload) chat.reload(); return; }
    const ref = lb.db.doc('chat/' + m.uid), snap = await ref.get();
    if (!snap.exists) return;
    const x = snap.data() || {};
    await ref.set({ ...x, msgs: (Array.isArray(x.msgs) ? x.msgs : []).filter(q => Math.floor(+q.t) !== m.t) });
  } catch { chatNote("Couldn't remove that message."); }
}
function chatNote(t) { chat.note = t; setText($('#hcNote'), t); }
function chatNameFor(m) { return m.uid === chatMe() ? (net.nick || chat.names[m.uid] || 'You') : (m.name || chat.names[m.uid] || 'Player'); }
let chatNameAsk = null;
function chatAskNames() {
  if (lb.self || !lb.user || chatNameAsk) return;
  const need = [...new Set(chat.msgs.filter(m => !m.name && !(m.uid in chat.names)).map(m => m.uid))].slice(0, 50);
  if (!need.length) return;
  chatNameAsk = lb.user.profiles(need).then(ps => { for (const id of need) chat.names[id] = (ps[id] && ps[id].name) || ''; }, () => { for (const id of need) chat.names[id] = ''; })
    .finally(() => { chatNameAsk = null; renderChat(); });
}
function chatMarkSeen() {
  if (!chat.open) return;
  if (chat.tab === 'chat' && chat.msgs.length) { const t = chat.msgs[chat.msgs.length - 1].t; if (t > chat.seenChat) { chat.seenChat = t; store.set('wordfall-chat-seen', String(t)); } }
  if (chat.tab === 'news' && chat.news.length) { const t = chat.news[0].t; if (t > chat.seenNews) { chat.seenNews = t; store.set('wordfall-news-seen', String(t)); } }
}
function renderChat() {
  const list = $('#hcList');
  if (!list) return;
  chatAskNames();
  // The Room tab shows while you're in a room.
  const inRoom = netUp() && !!net.r, rTab = $('#hcTab-room');
  if (rTab) rTab.hidden = !inRoom;
  if (!inRoom && chat.tab === 'room') chat.tab = 'chat';
  if (inRoom && chat.open && chat.tab === 'room') net.chatUnread = 0;
  const roomN = inRoom ? net.chatUnread || 0 : 0, lastR = inRoom && roomN ? net.chat[net.chat.length - 1] : null;
  const me = chatMe(), prevSeenNews = chat.seenNews;
  const newsN = chat.news.filter(n => n.t > chat.seenNews).length;
  const chatN = chat.msgs.filter(m => m.t > chat.seenChat && m.uid !== me).length;
  // The bar: an unread announcement first, else the latest message.
  const prev = $('#hcPrev'), lastM = chat.msgs[chat.msgs.length - 1];
  // Friends' news comes first: a match invite, a friend request, then a message.
  let frN = 0, frTop = '';
  try { if (fr.ready && !fr.off) { frN = frInboxN(); const iv = frInvites()[0], rq = frIncoming()[0], um = frFriends().find(id => frUnread(id) > 0);
    frTop = iv ? `${frName(iv.id)} invited you to a ${MODES[iv.v].name} match` : rq ? `${frName(rq)} sent you a friend request` : um ? `${frName(um)}: ${fr.msgs[um][fr.msgs[um].length - 1].b}` : ''; } } catch (e) {}
  const an = accN();
  if (an) { frN += an; if (!frTop) frTop = `${an === 1 ? 'A reward' : an + ' rewards'} from Today's drop to claim`; }
  hcCount('inbox', frN);
  // The bar, while the panel is closed: the section you last had open, its latest, and a red count for each section with something new.
  let frU = 0; try { if (fr.ready && !fr.off) frU = frFriends().reduce((a, id) => a + frUnread(id), 0); } catch (e) {}
  const N = { news: newsN, chat: chatN, friends: frU, inbox: frN, room: roomN }, sec = chat.tab === 'room' && !inRoom ? 'chat' : chat.tab;
  const secEl = $('#hcSec'); if (secEl.dataset.t !== sec) { secEl.innerHTML = hcSvg(sec); secEl.dataset.t = sec; }
  setText($('#hcSecN'), HC_TABS[sec][1]);
  prev.textContent = '';
  const lead = (k, t) => { const em = document.createElement('em'); em.textContent = k; prev.append(em, t); };
  if (sec === 'chat') { if (lastM) lead(chatNameFor(lastM) + ': ', lastM.b); else prev.textContent = chat.off ? 'Announcements and chat with other players' : chat.ready ? 'No messages yet. Say hi to everyone playing!' : 'Loading chat…'; }
  else if (sec === 'news') { const n = chat.news[0]; if (n) lead(n.t > chat.seenNews ? 'New: ' : '', n.title); else prev.textContent = chat.newsReady ? 'No announcements yet' : 'Loading announcements…'; }
  else if (sec === 'friends') {
    let f = null; try { f = fr.ready && !fr.off ? frFriends().find(id => (fr.msgs[id] || []).length) : null; } catch (e) {}
    const m = f ? fr.msgs[f][fr.msgs[f].length - 1] : null;
    if (m) lead((m.me ? 'You' : frName(f)) + ': ', m.b); else prev.textContent = 'Messages with your friends';
  }
  else if (sec === 'inbox') prev.textContent = frTop || 'Nothing new: rewards, friend requests and invites land here';
  else { const m = net.chat && net.chat[net.chat.length - 1]; if (m) lead(m.name + ': ', m.b); else prev.textContent = 'Say hi to your room'; }
  const show = Object.keys(N).filter(t => N[t] > 0 && (t !== 'room' || inRoom)), key = show.map(t => t + N[t]).join(), box = $('#hcChips');
  if (box.dataset.k !== key) {
    const tot = show.reduce((a, t) => a + N[t], 0), grew = tot > (+box.dataset.tot || 0);
    box.innerHTML = show.map(t => `<button type="button" class="hc-chip${grew ? ' ping' : ''}" data-t="${t}" aria-label="${HC_TABS[t][1]}: ${cap99(N[t])} new" title="${HC_TABS[t][1]}: ${cap99(N[t])} new">${hcSvg(t)}<b>${cap99(N[t])}</b></button>`).join('');
    box.dataset.k = key; box.dataset.tot = String(tot);
  }
  $('#hcBarW').classList.toggle('has-new', show.length > 0);
  hcCount('room', roomN);
  hcCount('news', newsN);
  hcCount('chat', chat.tab !== 'chat' ? chatN : 0);
  for (const b of document.querySelectorAll('.hc-tab')) b.setAttribute('aria-selected', String(b.dataset.t === chat.tab));
  if (!chat.open) return;
  // The panel.
  const can = chatCan(), onChat = chat.tab === 'chat', onRoom = chat.tab === 'room';
  $('#hcForm').hidden = onRoom ? false : !onChat || !can.ok;
  if (onChat) $('#hcIn').placeholder = 'Say something to everyone…';
  if (onRoom) $('#hcIn').placeholder = 'Message your room…';
  $('#hcPost').hidden = chat.tab !== 'news' || !chat.owner;
  const gate = onChat && !can.ok && !chat.off;
  $('#hcGate').hidden = !gate;
  if (gate) { setText($('#hcGateT'), can.msg); const gb = $('#hcGateB'); gb.hidden = !can.act; if (can.act) setText(gb, can.act); }
  setText($('#hcNote'), chat.err || chat.note);
  const nearEnd = list.scrollHeight - list.scrollTop - list.clientHeight < 60, was = list.dataset.t;
  list.textContent = '';
  list.dataset.t = chat.tab;
  if (chat.tab === 'friends' || chat.tab === 'inbox') { frPanel(list); return; }
  if (onRoom) { roomMsgs(list); return; }
  const empty = t => { const li = document.createElement('li'); li.className = 'hc-empty'; li.textContent = t; list.appendChild(li); };
  if (onChat) {
    if (chat.off) empty(lb.self ? "Global chat isn't switched on yet. Once it is, everyone playing can talk here." : "Chat isn't available here.");
    else if (!chat.ready) empty('Loading chat…');
    else if (!chat.msgs.length) empty('No messages yet. Say hi to everyone playing!');
    let prevM = null, prevDay = '';
    for (const m of chat.msgs) {
      const day = new Date(m.t).toDateString();
      if (day !== prevDay && prevDay) { const li = document.createElement('li'); li.className = 'hc-day'; li.textContent = day === new Date().toDateString() ? 'Today' : new Date(m.t).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }); list.appendChild(li); prevM = null; }
      prevDay = day;
      const li = document.createElement('li');
      li.className = 'hc-m' + (m.uid === me ? ' me' : '') + (prevM && prevM.uid === m.uid && m.t - prevM.t < 300000 ? ' cont' : '');
      const av = document.createElement('span'); av.className = 'hc-av';
      av.innerHTML = iconHTML((m.uid === me ? myIcon : m.icon) || 'tile');
      const mb = document.createElement('div'); mb.className = 'hc-mb';
      const mh = document.createElement('span'); mh.className = 'hc-mh';
      const nm = document.createElement('b'); nm.textContent = chatNameFor(m);
      if (m.uid !== me) {
        const open = e => { e.preventDefault(); e.stopPropagation(); pfOpen(m.uid, m.name || chat.names[m.uid] || '', m.icon); };
        nm.className = 'hc-who'; nm.tabIndex = 0; nm.title = `See ${chatNameFor(m)}'s profile`; nm.setAttribute('role', 'button');
        av.classList.add('hc-who'); av.title = nm.title;
        nm.onclick = av.onclick = open;
        nm.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') open(e); };
      }
      const tm = document.createElement('time'); tm.dateTime = new Date(m.t).toISOString(); tm.textContent = chatAgo(m.t); tm.title = new Date(m.t).toLocaleString();
      mh.append(nm, tm);
      const p = document.createElement('p'); p.textContent = m.b;
      mb.append(mh, p);
      li.append(av, mb);
      if (chat.owner) li.appendChild(chatDelBtn('message', () => chatRemove(m)));
      list.appendChild(li);
      prevM = m;
    }
    if (nearEnd || was !== 'chat') list.scrollTop = list.scrollHeight;
  } else {
    if (!chat.newsReady) empty('Loading announcements…');
    else if (!chat.news.length) empty(chat.owner ? 'No announcements yet. Post one below and everyone sees it here.' : 'No announcements yet. News about the game shows up here.');
    for (const n of chat.news) {
      const li = document.createElement('li'); li.className = 'hc-n' + (n.t > prevSeenNews ? ' new' : '');
      const k = document.createElement('span'); k.className = 'hc-nk'; k.textContent = (n.t > prevSeenNews ? 'New · ' : '') + (n.t ? new Date(n.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '');
      const b = document.createElement('b'); b.textContent = n.title;
      li.append(k, b);
      if (n.body) { const p = document.createElement('p'); p.textContent = n.body; li.appendChild(p); }
      if (chat.owner) li.appendChild(chatDelBtn('announcement', () => newsRemove(n)));
      list.appendChild(li);
    }
    if (was !== 'news') list.scrollTop = 0;
  }
  chatMarkSeen();
}
function chatOpen(on) {
  const p = $('#hcPanel'), bar = $('#hcBar');
  if (on === chat.open) return;
  chat.open = on;
  bar.setAttribute('aria-expanded', String(on));
  $('#hChat').classList.toggle('open', on);
  if (on) {
    p.hidden = false;
    void p.offsetWidth;
    p.classList.add('in');
    renderChat();
    setTimeout(() => { const f = (chat.tab === 'chat' || chat.tab === 'room') && !$('#hcForm').hidden ? $('#hcIn') : $('#hcTab-' + chat.tab); if (f && chat.open) f.focus({ preventScroll: true }); }, 80);
  } else {
    p.classList.remove('in');
    setTimeout(() => { if (!chat.open) p.hidden = true; }, 300);
    renderChat();
    if (p.contains(document.activeElement)) bar.focus({ preventScroll: true });
  }
}
function chatTab(t) { chat.tab = t; store.set('wordfall-chat-tab', t); chatNote(''); if (t !== 'friends') fr.thread = null; renderChat(); }
$('#hcBar').onclick = () => chatOpen(true);
$('#hcUp').onclick = () => chatOpen(true);
// A count chip opens chat on its section.
$('#hcChips').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; chat.tab = b.dataset.t; store.set('wordfall-chat-tab', chat.tab); chatOpen(true); };
// The bar's icon for a section: the same drawing as its tab.
const hcSvg = t => { const sv = document.querySelector('#hcTab-' + t + ' svg'); return sv ? sv.outerHTML : ''; };
$('#hcClose').onclick = () => chatOpen(false);
for (const b of document.querySelectorAll('.hc-tab')) b.onclick = () => chatTab(b.dataset.t);
$('#hcPanel').addEventListener('keydown', e => {
  if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); chatOpen(false); return; }
  if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.classList.contains('hc-tab')) {
    const T = ['news', 'chat', 'friends', 'inbox', ...(netUp() && net.r ? ['room'] : [])], i = T.indexOf(chat.tab), t = T[(i + (e.key === 'ArrowLeft' ? -1 : 1) + T.length) % T.length];
    chatTab(t); $('#hcTab-' + t).focus();
  }
});
document.addEventListener('pointerdown', e => { if (chat.open && !$('#hChat').contains(e.target)) chatOpen(false); });
$('#hcForm').onsubmit = async e => {
  e.preventDefault();
  const inp = $('#hcIn'), v = inp.value;
  if (!cleanMsg(v)) return;
  inp.value = '';
  if (chat.tab === 'room') { if (!(await roomChatSend(v)) && !inp.value) inp.value = v; return; }
  if (chat.tab === 'friends' && fr.thread) { const err = await frAct('send', fr.thread, cleanMsg(v)); chatNote(err); if (err && !inp.value) inp.value = v; return; }
  if (!(await chatSend(v)) && !inp.value) inp.value = v;
};
let chatPosting = false;
$('#hcPost').onsubmit = async e => {
  e.preventDefault();
  const t = $('#hcPostT').value.trim().slice(0, 80), b = $('#hcPostB').value.trim().slice(0, 1000);
  if (!t || !chat.owner || chatPosting) return;
  chatPosting = true;
  const now = Date.now();
  try {
    if (lb.self) {
      const { error } = await chat.sb.from('announcements').insert({ title: t, body: b });
      if (error) throw error;
      if (chat.reloadNews) chat.reloadNews();
    } else await lb.db.doc('news/n' + now).set({ title: t, body: b, at: now });
    $('#hcPostT').value = ''; $('#hcPostB').value = ''; chatNote('');
  } catch (err) {
    chatNote(lb.self && err && (err.code === '42501' || /row-level security|permission/i.test(`${err.message}`)) ? "Your account can't post announcements." : "That announcement didn't post. Try again.");
  } finally { chatPosting = false; }
};
$('#hcGateB').onclick = () => { chatOpen(false); openPage('settings', { sec: 'profile' }); };
setInterval(() => { if (chat.open && chat.tab === 'chat' && !document.hidden) renderChat(); }, 60000);

