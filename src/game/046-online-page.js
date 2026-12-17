/* ---------- Online page ---------- */
function renderOnlinePage() {
  if (!net.r && !has('online')) {
    setPgHead('Online', 'Race friends who have this page open, with a room code.');
    pgBody.innerHTML = `<div class="pg-card on-msg q-lock"><h3>Online opens through Mastery</h3><p>${esc(lockMsg('online'))}</p>
      <div class="btnrow"><button class="btn" id="onQ" type="button">See Mastery</button></div></div>`;
    pq('#onQ').onclick = () => openPage('quests', { q: 'online' });
    return;
  }
  if (net.r) { renderLobbyPage(); return; }
  setPgHead('Online', 'Race friends who have this page open. One of you makes a room, everyone else joins with its code.');
  if (!net.ready) { pgBody.innerHTML = '<div class="pg-card"><p>Connecting…</p></div>'; return; }
  if (!net.lobby) {
    pgBody.innerHTML = `<div class="pg-card on-msg"><h3>Online can't connect here</h3><p>${window.claude ? 'On claude.ai, online matches need you to be signed in and invited to this page. A public link can\'t join rooms.' : webOff() ? WEB_OFF : 'This copy has no online server set up, so it can\'t join rooms.'} You can still play the bots.</p>
      <div class="btnrow"><button class="btn" id="onBot" type="button">Play the bots instead</button></div></div>${rankedCard()}`;
    pq('#onBot').onclick = () => { closeOv(true); startBot(botLevel); };
    pq('#onBot').hidden = !has('bot');
    return;
  }
  // Self-hosted copy: online rooms are for signed-in players with a username.
  if (!window.claude && !acct.ready) { pgBody.innerHTML = '<div class="pg-card"><p>Checking your account…</p></div>'; return; }
  if (!window.claude && (!acct.user || !acctName())) {
    const signed = !!acct.user;
    pgBody.innerHTML = `<div class="pg-card on-msg"><h3>${signed ? 'Pick a username to play online' : 'Sign in to play online'}</h3>
      <p>${signed ? 'Everyone in a room sees your username, so pick one first.' : 'Online matches are for players with an account, so everyone in a room has a real username. Today’s drop, Practice and the bots all work without one.'}</p>
      <div class="btnrow"><button class="btn" id="onSign" type="button">${signed ? 'Pick a username' : 'Sign in or create an account'}</button><button class="btn ghostb" id="onBot" type="button">Play the bots instead</button></div></div>${rankedCard()}`;
    pq('#onSign').onclick = () => openPage('settings', { sec: 'profile' });
    pq('#onBot').onclick = () => { closeOv(true); startBot(botLevel); };
    pq('#onBot').hidden = !has('bot');
    return;
  }
  const code = (net.code || randCode()).toUpperCase();
  pgBody.innerHTML = `<div class="pg-card on-me">${iconHTML(myIcon, 'lg')}<div class="on-me-t"><span class="tc-k">Playing as</span>
      ${net.nick ? `<b>${esc(net.nick)}</b>` : '<label class="field">Pick a username<input id="onNick" maxlength="16" placeholder="e.g. Sam" autocomplete="off"></label>'}</div>
      <button class="btn sm ghostb" id="onEdit" type="button">Edit profile</button></div>
    <div class="on-grid">
      <div class="pg-card on-opt"><span class="tc-k">Host</span><h3>Create a room</h3><p>Start a room with this code, then share it with friends.</p><b class="on-code" id="onNew">${esc(code)}</b>
        <div class="btnrow"><button class="btn" id="onCreate" type="button">Create room</button><button class="btn sm ghostb" id="onReroll" type="button">New code</button></div></div>
      <div class="pg-card on-opt"><span class="tc-k">Join</span><h3>Join with a code</h3><p>Got a code from a friend? Type it in.</p>
        <input id="onCode" class="code on-in" maxlength="6" placeholder="ABCD" autocomplete="off" aria-label="Room code">
        <div class="btnrow"><button class="btn" id="onJoin" type="button">Join room</button></div></div>
    </div>
    <p class="pkmsg" id="onMsg" aria-live="polite"></p>${rankedCard()}`;
  let newCode = code;
  pq('#onEdit').onclick = () => openPage('settings', { sec: 'profile' });
  pq('#onReroll').onclick = () => { newCode = randCode(); setText(pq('#onNew'), newCode); };
  const go = async (raw, btn) => {
    if (rkBusy()) { rkNope(); return; }
    const msg = pq('#onMsg');
    let nick = net.nick;
    if (!nick) { nick = cleanNick(pq('#onNick').value); if (!nick) { msg.textContent = 'Pick a username first so others know who you are.'; pq('#onNick').focus(); return; } setMyName(nick); }
    const c = String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6);
    if (c.length < 3) { msg.textContent = 'Room codes are 3 to 6 letters or numbers.'; return; }
    btn.disabled = true; msg.textContent = 'Joining…';
    try { await joinRoom(nick, c); if (curPage === 'online') renderPage(); }
    catch (e) { btn.disabled = false; msg.textContent = e && e.code === 'not_permitted' ? 'This account can\'t join rooms on this page.' : 'Couldn\'t join right now. Try again in a moment.'; }
  };
  pq('#onCreate').onclick = e => go(newCode, e.currentTarget);
  pq('#onJoin').onclick = e => go(pq('#onCode').value, e.currentTarget);
  pq('#onCode').onkeydown = e => { if (e.key === 'Enter') go(pq('#onCode').value, pq('#onJoin')); };
}
const rankedCard = () => rkOnlineCard();
function renderLobbyPage() {
  const C = esc(net.code.toUpperCase());
  setPgHead(`Room ${C}`, 'Invite friends below or send them the code or link. They join from Change mode or the Versus card: pick Multiplayer, then type this code.');
  pgBody.innerHTML = `<div class="pg-split on-lobby">
      <div class="on-main">
        <div class="pg-card"><h3 class="rs-h">Players</h3><ul class="players lobby" id="plist"></ul><p class="pkmsg" id="lMsg"></p></div>
        <div class="pg-card on-chat"><h3 class="rs-h">Room chat</h3><ol class="hc-list rc-list" id="rcList" role="log" aria-live="polite" tabindex="0"></ol>
          <form class="hc-form rc-form" id="rcForm" autocomplete="off"><input id="rcIn" type="text" maxlength="200" placeholder="Message the room…" aria-label="Message the room"><button class="btn" type="submit">Send</button></form>
          <p class="hc-note" id="rcNote" role="status"></p></div>
      </div>
      <aside class="pg-card on-side"><span class="tc-k">Room code</span><b class="on-code">${C}</b>
        <div class="btnrow on-cp"><button class="btn sm ghostb" id="lCopy" type="button">Copy code</button>${window.claude ? '' : '<button class="btn sm ghostb" id="lLink" type="button">Copy invite link</button>'}</div>
        <div class="on-inv" id="lInv"></div>
        <div class="on-hostonly">
          <label class="chk"><input type="checkbox" id="fBots"${net.fill ? ' checked' : ''}> Add ${botCount} ${BOT_LEVELS[botLevel].label.toLowerCase()} bot${botCount === 1 ? '' : 's'} (set on the Versus card)</label>
          <div class="pc-field"><span class="tc-k">Game mode</span><div id="lVar"></div></div>
          <div class="pc-field"><span class="tc-k">Speed</span>${paceSeg()}</div>
          <div class="pc-field"><span class="tc-k">Seed</span>${seedField('lSeed')}</div>
        </div>
        <div class="on-guestonly" hidden><div class="pc-field"><span class="tc-k">Game mode · the host's pick</span><b class="on-hv" id="lHostV"></b></div><p class="pkmsg" id="lHostN"></p></div>
        <div class="btnrow"><button class="btn on-hostonly" id="mStart" type="button">Start match</button><button class="btn ghostb quitb" id="mLeave" type="button">Leave room</button></div>
      </aside></div>`;
  modePicker(pq('#lVar'), true);
  bindSeed(pq('#lSeed').parentNode);
  copyBtn(pq('#lCopy'), net.code.toUpperCase(), pq('.on-side .on-code'));
  if (pq('#lLink')) pq('#lLink').onclick = async () => { try { await navigator.clipboard.writeText(inviteLink()); setText(pq('#lLink'), 'Link copied'); } catch { setText(pq('#lMsg'), inviteLink()); } };
  pq('#mStart').onclick = async () => {
    if (!isRoomHost()) return;
    pq('#mStart').disabled = true;
    await roomGo(net.fill ? botCount : 0);
    if (pq('#mStart')) renderLobbyList();
  };
  pq('#fBots').onchange = () => { net.fill = pq('#fBots').checked; store.set('wordfall-fill', net.fill ? 'on' : 'off'); renderLobbyList(); };
  pq('#mLeave').onclick = async () => { await roomLeave(true); renderPage(); };
  pq('#rcForm').onsubmit = async e => {
    e.preventDefault();
    const inp = pq('#rcIn'), v = inp.value;
    if (!cleanMsg(v)) return;
    inp.value = '';
    if (!(await roomChatSend(v)) && !inp.value) inp.value = v;
  };
  roomMsgs(pq('#rcList')); net.chatUnread = 0; renderChat();
  renderLobbyList();
}
function showOnline() { openPage('online'); }
function showLobby() { openPage('online'); }

