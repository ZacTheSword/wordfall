/* ----- drawing ----- */
// Toasts for new invites and requests, once each.
function frTell() {
  if (!fr.ready || fr.off) return;
  for (const v of frInvites()) { const k = 'i' + v.id + v.t; if (!fr.told.has(k)) { fr.told.add(k); toast(`${frName(v.id)} invited you to a ${MODES[v.v].name} match. Open Chat › Inbox to join.`, 'o'); } }
  for (const id of frIncoming()) { const k = 'r' + id; if (!fr.told.has(k)) { fr.told.add(k); if (fr.loadedOnce) toast(`${frName(id)} sent you a friend request.`, 'o'); } }
  fr.loadedOnce = true;
}
function frRender() {
  hcCount('friends', frFriends().reduce((t, id) => t + frUnread(id), 0));
  hcCount('inbox', frInboxN() + accN());
  frTell();
  if (curPage === 'player') pfActs();
  if (typeof renderVsRoom === 'function' && titleShown()) renderVsRoom();
  renderChat();
}
const frEl = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
// Unfriend: the first click turns the button red, a second click within a few seconds unfriends.
function frArmBtn(id) {
  const armed = fr.arm === id, b = frBtn(armed ? 'Click again to unfriend' : 'Unfriend', async () => {
    clearTimeout(fr.armT);
    if (fr.arm === id) { fr.arm = null; return frAct('unfriend', id); }
    fr.arm = id; fr.armT = setTimeout(() => { if (fr.arm === id) { fr.arm = null; renderChat(); } }, 3000);
    renderChat(); return '';
  });
  if (armed) b.classList.add('arm');
  return b;
}
function frBtn(txt, fn, main) { const b = frEl('button', 'fr-b' + (main ? ' main' : ''), txt); b.type = 'button'; b.onclick = async e => { e.stopPropagation(); b.disabled = true; const err = await fn(); chatNote(err || ''); b.disabled = false; }; return b; }
function frRow(id, sub, acts, onOpen, cls = '') {
  const li = frEl('li', 'fr-row' + (cls ? ' ' + cls : ''));
  const av = frEl('span', 'hc-av hc-who'); av.innerHTML = iconHTML(frIcon(id));
  const nm = frEl('b', 'hc-who', frName(id));
  frSee(id, av, nm);
  const t = frEl('span', 'fr-t'); t.append(nm, frEl('small', '', sub));
  const a = frEl('span', 'fr-acts'); acts.forEach(b => a.appendChild(b));
  li.append(av, t, a);
  if (onOpen) { li.tabIndex = 0; li.classList.add('open'); li.onclick = onOpen; li.onkeydown = e => { if (e.key === 'Enter') onOpen(); }; }
  return li;
}
// A friend's picture and name open their profile.
function frSee(id, ...els) {
  const go = e => { e.preventDefault(); e.stopPropagation(); pfOpen(id); };
  for (const el of els) { el.title = `See ${frName(id)}'s profile`; el.onclick = go; }
  const nm = els[els.length - 1]; nm.tabIndex = 0; nm.setAttribute('role', 'button');
  nm.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') go(e); };
}
// The Friends and Inbox tabs of the chat panel.
function frPanel(list) {
  const can = frCan(), form = $('#hcForm'), inp = $('#hcIn');
  list.textContent = '';
  const empty = (t, act) => { const li = frEl('li', 'hc-empty', t); if (act) { li.appendChild(document.createElement('br')); const b = frEl('button', 'fr-b main', act); b.type = 'button'; b.onclick = () => { chatOpen(false); openPage('settings', { sec: 'profile' }); }; li.appendChild(b); } list.appendChild(li); };
  form.hidden = true;
  // Rewards come first in the Inbox, whether or not friends are switched on.
  const rw = chat.tab === 'inbox' ? accRows(list) : 0;
  if (!fr.ready) { if (!rw) empty('Loading friends…'); return; }
  if (!can.ok) { if (!rw) empty(can.why, can.act); return; }
  const sec = t => list.appendChild(frEl('li', 'fr-sec', t));
  if (chat.tab === 'inbox') {
    const ins = frIncoming(), invs = frInvites(), unread = frFriends().filter(id => frUnread(id) > 0), outs = Object.keys(fr.rel).filter(id => fr.rel[id] === 'out');
    if (invs.length) { sec('Match invites'); for (const v of invs) list.appendChild(frRow(v.id, `Invited you to a ${MODES[v.v].name} match · ${chatAgo(v.t)}`, [frBtn('Join', async () => { await frJoin(v); return ''; }, true), frBtn('Dismiss', async () => { fr.gone[v.id + ':' + v.t] = 1; store.set('wordfall-fr-gone', JSON.stringify(fr.gone)); frRender(); return ''; })])); }
    if (ins.length) { sec('Friend requests'); for (const id of ins) list.appendChild(frRow(id, 'Wants to be your friend', [frBtn('Accept', () => frAct('accept', id), true), frBtn('Decline', () => frAct('decline', id))])); }
    if (unread.length) { sec('New messages'); for (const id of unread) { const m = fr.msgs[id][fr.msgs[id].length - 1]; list.appendChild(frRow(id, m.b, [], () => { chat.tab = 'friends'; fr.thread = id; renderChat(); }, 'unread')); } }
    if (outs.length) { sec('Requests you sent'); for (const id of outs) list.appendChild(frRow(id, 'Waiting for them to accept', [frBtn('Cancel', () => frAct('cancel', id))])); }
    if (!rw && !invs.length && !ins.length && !unread.length && !outs.length) empty('Nothing new. Accolades from Today\'s drop, friend requests, match invites and messages from friends show up here.');
    return;
  }
  // Friends: a conversation, or the list.
  const id = fr.thread && fr.rel[fr.thread] === 'friend' ? fr.thread : null;
  if (!id) {
    fr.thread = null;
    const F = frFriends();
    if (!F.length) { empty("No friends yet. Click a player's name in Global chat or on the leaderboard to see their profile and add them."); return; }
    for (const f of F) {
      const m = (fr.msgs[f] || []).slice(-1)[0], u = frUnread(f);
      list.appendChild(frRow(f, m ? (m.me ? 'You: ' : '') + m.b : 'Say hi', [frBtn('Invite', async () => { setPlayTab('bot'); if (!(await roomOpen())) return vrMsg || "Couldn't open a room."; const err = await friendInvite(f); return err || `Invite sent to ${frName(f)}. Your room is on the Versus card.`; })],
        () => { fr.thread = f; renderChat(); }, u ? 'unread' : ''));
    }
    return;
  }
  const head = frEl('li', 'fr-th');
  const back = frEl('button', 'fr-back', '‹ Friends'); back.type = 'button'; back.onclick = () => { fr.thread = null; renderChat(); };
  const av = frEl('span', 'hc-av hc-who'); av.innerHTML = iconHTML(frIcon(id));
  const tn = frEl('b', 'hc-who', frName(id));
  frSee(id, av, tn);
  head.append(back, av, tn,
    frBtn('Invite to a match', async () => { setPlayTab('bot'); if (!(await roomOpen())) return vrMsg || "Couldn't open a room."; const err = await friendInvite(id); return err || 'Invite sent. Your room is on the Versus card.'; }, true),
    frArmBtn(id));
  list.appendChild(head);
  if (!lb.self) list.appendChild(frEl('li', 'fr-priv', 'Messages on this page can be read by anyone with access to it.'));
  const ms = fr.msgs[id] || [], box = frEl('li', 'fr-dm');
  if (!ms.length) box.appendChild(frEl('span', 'fr-priv', `No messages yet. Say hi to ${frName(id)}.`));
  let prevT = 0;
  for (const m of ms) {
    if (m.t - prevT > 20 * 60000) { const tm = frEl('time', '', chatAgo(m.t)); tm.dateTime = new Date(m.t).toISOString(); box.appendChild(tm); }
    prevT = m.t;
    box.appendChild(frEl('p', m.me ? 'me' : '', m.b));
  }
  list.appendChild(box);
  list.scrollTop = list.scrollHeight;
  if (ms.length) { const t = ms[ms.length - 1].t; if (t > (+fr.seen[id] || 0)) { fr.seen[id] = t; store.set('wordfall-fr-seen', JSON.stringify(fr.seen)); setTimeout(frRender, 0); } }
  form.hidden = false; inp.placeholder = `Message ${frName(id)}…`;
}

