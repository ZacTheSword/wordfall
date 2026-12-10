/* ---------- Settings page ---------- */
let setSec = 'profile';
const SET_SECS = [['profile', 'Profile'], ['themes', 'Board themes'], ['tiles', 'Letter tiles'], ['letters', 'Your letters'], ['looks', 'Shop looks'], ['sound', 'Sound'], ['game', 'Gameplay'], ['controls', 'Controls']];
const SET_LOOK = ['themes', 'tiles', 'letters', 'looks'];   // the Shop's look sections, as Settings tabs
function acctHTML() {
  if (!lb.self) return '';
  if (!acct.ready) return `<div class="acct"><p class="set-note">Checking your account…</p></div>`;
  if (!acct.avail) return '';
  if (!acct.user) {
    const up = acctMode === 'up';
    return `<div class="acct"><div class="acct-h"><h3>Account</h3><small>Sign in to post scores on the leaderboard, keep your username, and save your history and progress so they come back on any device.</small></div>
      <button class="btn acct-g" id="acG" type="button">${GOOGLE_G}<span>Continue with Google</span></button>
      <div class="acct-or">or use a username</div>
      <div class="seg" id="acMode"><button type="button" data-m="in" aria-pressed="${!up}">Sign in</button><button type="button" data-m="up" aria-pressed="${up}">Create account</button></div>
      <form class="acct-f" id="acForm" novalidate>
        <label class="field">Username<input id="acUser" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(up && USER_RE.test(net.nick) ? net.nick : '')}"></label>
        <label class="field">Password<input id="acPass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"></label>
        <button class="btn" type="submit" id="acGo">${up ? 'Create account' : 'Sign in'}</button>
      </form>
      <p class="set-note" id="acMsg" aria-live="polite">${up ? '3 to 16 letters, numbers, dots, dashes or underscores, and a password of 6 or more characters. Your username is how you sign in, so it can’t be changed later.' : ''}</p></div>`;
  }
  return `<div class="acct on"><div class="acct-h"><h3>Account</h3><small>${acct.kind === 'google' ? 'Signed in with Google' : 'Signed in with your username'}</small></div>
    ${acctName() ? '' : '<p class="set-note warn">Pick a username below to put your scores on the leaderboard.</p>'}
    <p class="set-note">${syncNote()}</p>
    <div class="btnrow"><button class="btn sm ghostb" id="acOut" type="button">Sign out</button></div></div>`;
}
function wireAcct() {
  if (pq('#acForm')) {
    pqa('#acMode button').forEach(b => { b.onclick = () => { acctMode = b.dataset.m; renderSettingsPage(); pq('#acUser').focus(); }; });
    pq('#acG').onclick = async () => { try { await acctGoogle(); } catch (e) { setText(pq('#acMsg'), e.message); } };
    pq('#acForm').onsubmit = async e => {
      e.preventDefault();
      const go = pq('#acGo'), msg = pq('#acMsg'), up = acctMode === 'up';
      go.disabled = true; setText(msg, up ? 'Creating your account…' : 'Signing in…');
      try { if (up) await acctSignUp(pq('#acUser').value, pq('#acPass').value); else await acctSignIn(pq('#acUser').value, pq('#acPass').value); }
      catch (err) { if (pq('#acGo')) { pq('#acGo').disabled = false; setText(pq('#acMsg'), err.message); } }
    };
  }
  if (pq('#acOut')) pq('#acOut').onclick = () => acctSignOut();
}
// Your look (on your own profile): your board theme, your letter tiles and your letters, each a shortcut to its Settings tab.
function lookRow() {
  const cur = document.documentElement.dataset.skin || 'classic', t = THEMES.find(q => q.id === cur) || THEMES[0];
  const n = ABC.filter(ch => letterSkins[ch]).length;
  return `<div class="pf-look">
    <button type="button" class="pf-lk" data-c="themes">${themeThumb(cur)}<b>Board themes</b><small>Using ${esc(t.name)}</small></button>
    <button type="button" class="pf-lk" data-c="tiles"><span class="pf-lk-t">${['w', 'o', 'r', 'd'].map(ch => tileHTML(ch, letterSkins[ch] || 'classic')).join('')}</span><b>Letter tiles</b><small>${ownedSkins.size} of ${SKINS.length} owned</small></button>
    <button type="button" class="pf-lk" data-c="letters"><span class="pf-lk-abc">${ABC.map(ch => tileHTML(ch, letterSkins[ch] || 'classic')).join('')}</span><b>Your letters</b><small>${n ? `${n} letter${n === 1 ? '' : 's'} styled` : 'All Cream for now'}</small></button>
  </div>`;
}
const wireLook = () => pqa('.pf-lk').forEach(b => { b.onclick = () => openPage('settings', { sec: b.dataset.c }); });
function renderSettingsPage() {
  if (pageOpt.sec) { setSec = pageOpt.sec; pageOpt.sec = null; }
  checkIconUnlocks();
  keyCap = null; kbMsg = '';
  setPgHead('Settings', 'Saved on this device as you change them.');
  const nav = `<nav class="pg-nav" aria-label="Settings sections">${SET_SECS.map(([id, n]) => `<button type="button" data-s="${id}" aria-current="${id === setSec ? 'true' : 'false'}"><span>${n}</span></button>`).join('')}</nav>`;
  const wireNav = () => pqa('.pg-nav button').forEach(b => { b.onclick = () => { setSec = b.dataset.s; renderSettingsPage(); pq(`.pg-nav [data-s="${setSec}"]`).focus(); }; });
  if (SET_LOOK.includes(setSec)) {
    const L = lookCatHTML(setSec);
    pgBody.innerHTML = `<div class="pg-side set-page set-look${L.side ? '' : ' wide'}">${nav}<div class="sh-main">${L.main}</div>${L.side ? `<aside class="pg-card sh-side">${L.side}</aside>` : ''}</div>`;
    wireNav();
    wireLookCat(setSec, renderSettingsPage, c => { setSec = c; renderSettingsPage(); });
    dsPxMount();
    return;
  }
  let body = '';
  if (setSec === 'profile') {
    const fixed = acct.user && acct.kind === 'name' && acctName();
    const nameField = fixed
      ? `<p class="set-note">Your username is how you sign in, so it can't be changed.</p>`
      : `<label class="field pf-field">${acct.user && !acctName() ? 'Pick a username' : 'Username'}<span class="pf-row"><input id="sNick" maxlength="16" value="${esc(net.nick)}" placeholder="e.g. Sam" autocomplete="off"><button class="btn" id="sNickSave" type="button">Save</button></span></label>
      <p class="set-note" id="sNickMsg">${acct.user ? '3 to 16 letters, numbers, dots, dashes or underscores. Usernames are unique.' : 'Up to 16 letters, numbers, spaces, dots, dashes or underscores.'}</p>`;
    body = acctHTML() + `<div class="pf-top">${iconHTML(myIcon, 'xxl')}<div><span class="tc-k">How others see you</span><b class="pf-name">${net.nick ? esc(net.nick) : 'No name yet'}</b><small>On the leaderboard, in online rooms and in ranked matches.</small></div></div>
      ${nameField}
      <h3>Profile icon</h3>
      <div class="ic-pick">${ICONS.map(i => { const own = ownedIcons.has(i.id);
        return `<button type="button" class="ic-b" data-id="${i.id}" aria-pressed="${i.id === myIcon}" ${own ? '' : 'aria-disabled="true"'} title="${esc(i.name)}${own ? '' : ' · ' + esc(i.ok ? i.need : 'Get it free in the Shop')}">${iconHTML(i.id, 'xl' + (own ? '' : ' lock'))}<span>${i.name}</span></button>`; }).join('')}</div>
      <p class="set-note" id="sIcMsg">Locked icons come from the Shop or from achievements.</p>
      <div class="btnrow"><button class="btn sm ghostb" id="sIcShop" type="button">🛍 Get more icons</button></div>`;
  } else if (setSec === 'sound') {
    body = `<label class="set-row"><span>Music volume</span><input type="range" id="sMusic" min="0" max="100" step="5" value="${settings.music}"><b id="sMusicV">${settings.music}%</b></label>
      <label class="set-row"><span>Sound effects</span><input type="range" id="sSfx" min="0" max="100" step="5" value="${settings.sfx}"><b id="sSfxV">${settings.sfx}%</b></label>
      <p class="set-note">Press M at any time to mute or bring back the music.</p>`;
  } else if (setSec === 'game') {
    body = `<label class="set-tog"><input type="checkbox" id="sGhost"${settings.ghost ? ' checked' : ''}><span><b>Ghost piece</b><small>Show where your falling piece will land.</small></span></label>
      <label class="set-tog"><input type="checkbox" id="sCalm"${settings.calm ? ' checked' : ''}><span><b>Reduce motion</b><small>Stops the falling letters and menu animations.</small></span></label>
      <h3>Player level</h3>
      <div class="lv-set"><span>${(LEVELS.find(l => l[0] === prog().level) || LEVELS[1])[1]} <b>${(LEVELS.find(l => l[0] === prog().level) || LEVELS[1])[2]}</b></span><button class="btn sm ghostb" id="sLevel" type="button">Change level</button></div>
      <p class="set-note">Beginners start with Classic and unlock the other modes with mastery tokens. Experienced players start with every mode and every Mastery well open. Changing level keeps your Mastery steps, gems and unlocks.</p>
      <div class="btnrow"><button class="btn sm ghostb" id="sTutAgain" type="button">🎓 Play the tutorial again</button><button class="btn sm ghostb" id="sTour" type="button">Show the menu tour</button></div>`;
  } else {
    body = `<p class="set-note">Click a key to change it, × to remove it, or + to add another. P and Esc pause the game, and M mutes the music.</p>
      <div class="kb" id="setKeys"></div>
      <p class="set-note kb-msg" id="kbMsg" aria-live="polite"></p>
      <div class="btnrow"><button class="btn sm ghostb" id="kbReset" type="button">Reset controls</button></div>
      <h3>Holding left or right</h3>
      <label class="set-row"><span>Start delay</span><input type="range" id="sDas" min="${DAS_MIN}" max="${DAS_MAX}" step="10" value="${settings.das}"><b id="sDasV">${settings.das}ms</b></label>
      <label class="set-row"><span>Step gap</span><input type="range" id="sArr" min="0" max="${ARR_MAX}" step="5" value="${settings.arr}"><b id="sArrV">${settings.arr}ms</b></label>
      <p class="set-note">How long you hold before the piece starts sliding, then the time between each step. A step gap of 0 slides straight to the wall.</p>
      <h3>Holding down</h3>
      <label class="set-tog"><input type="checkbox" id="sSoftHold"${settings.softHold ? ' checked' : ''}><span><b>Hold to keep dropping</b><small>Off: each press of soft drop moves the piece down one row, however long you hold it.</small></span></label>
      <div id="sSoftWrap"${settings.softHold ? '' : ' style="display:none"'}><label class="set-row"><span>Drop speed</span><input type="range" id="sSoft" min="${SOFT_MIN}" max="${SOFT_MAX}" step="10" value="${settings.soft}"><b id="sSoftV">${settings.soft}ms</b></label>
      <p class="set-note">The time between each row while you hold soft drop. Drag left to drop faster, right to drop slower. A quick tap always moves just one row.</p></div>`;
  }
  pgBody.innerHTML = `<div class="pg-side set-page">${nav}
    <section class="pg-card set-sec"><h3>${SET_SECS.find(s => s[0] === setSec)[1]}</h3>${body}</section></div>`;
  wireNav();
  if (setSec === 'profile') {
    const save = async () => {
      const v = pq('#sNick').value;
      if (acct.user) {
        const btn = pq('#sNickSave'); btn.disabled = true; setText(pq('#sNickMsg'), 'Saving…');
        try { await acctRename(v); acctApply(); renderSettingsPage(); setText(pq('#sNickMsg'), `Saved. You're ${acctName()} now, on the leaderboard too.`); }
        catch (e) { btn.disabled = false; setText(pq('#sNickMsg'), e.message); }
        return;
      }
      const n = cleanNick(v);
      if (!n) { setText(pq('#sNickMsg'), 'Your username needs at least one letter or number.'); return; }
      setMyName(n); renderSettingsPage();
      setText(pq('#sNickMsg'), `Saved. You're ${n} now${lb.db && lb.uid ? ', on the leaderboard too' : ''}.`);
    };
    if (pq('#sNickSave')) { pq('#sNickSave').onclick = save; pq('#sNick').onkeydown = e => { if (e.key === 'Enter') save(); }; }
    wireAcct();
    pqa('.ic-b').forEach(b => { b.onclick = () => {
      const i = ICON_BY[b.dataset.id];
      if (!ownedIcons.has(i.id)) { setText(pq('#sIcMsg'), i.ok ? `${i.name} unlocks when you ${i.need.charAt(0).toLowerCase() + i.need.slice(1)}.` : `${i.name} is free in the Shop.`); return; }
      setMyIcon(i.id); renderSettingsPage(); pq(`.ic-b[data-id="${i.id}"]`).focus();
    }; });
    pq('#sIcShop').onclick = () => openPage('shop', { cat: 'icons' });
  } else if (setSec === 'sound') {
    const vol = (id, key, after) => {
      const r = pq('#' + id);
      r.oninput = () => { settings[key] = +r.value; if (key === 'music' && settings.music > 0) settings.lastMusic = settings.music; setText(pq('#' + id + 'V'), r.value + '%'); ensureAudio(); applyVolumes(); syncMusicBtn(); };
      r.onchange = () => { saveSettings(); if (after) after(); };
    };
    vol('sMusic', 'music');
    vol('sSfx', 'sfx', () => sfx('mult'));
  } else if (setSec === 'game') {
    pq('#sGhost').onchange = e => { settings.ghost = e.target.checked; saveSettings(); };
    pq('#sLevel').onclick = () => showLevelPick();
    pq('#sTour').onclick = () => { const S = prog(); store.set(TOUR_KEY, S.level !== 'new' ? 'pro' : S.tut ? 'rest' : 'play'); closeOv(true); tourCheck(); };
    pq('#sTutAgain').onclick = () => { closeOv(true); startTutorial('basics'); };
    pq('#sCalm').onchange = e => { settings.calm = e.target.checked; saveSettings(); document.documentElement.classList.toggle('calm', settings.calm); };
  } else {
    pq('#kbReset').onclick = () => { Object.keys(KEYMAP).forEach(k => delete KEYMAP[k]); Object.assign(KEYMAP, KEY_DEFAULTS); store.set('wordfall-keys', ''); keyCap = null; kbMsg = 'Controls are back to the defaults.';
      settings.das = 150; settings.arr = 35; settings.soft = SOFT_DEF; settings.softHold = true; pq('#sSoftHold').checked = true; pq('#sSoftWrap').style.display = ''; saveSettings();
      for (const [id, k] of [['sDas', 'das'], ['sArr', 'arr'], ['sSoft', 'soft']]) { pq('#' + id).value = settings[k]; setText(pq('#' + id + 'V'), settings[k] + 'ms'); }
      drawKeys(); };
    pq('#sSoftHold').onchange = e => { settings.softHold = e.target.checked; pq('#sSoftWrap').style.display = settings.softHold ? '' : 'none'; saveSettings(); if (!settings.softHold && held.act === 'soft') holdEnd([...held.keys].find(([, a]) => a === 'soft')?.[0]); };
    for (const [id, key] of [['sDas', 'das'], ['sArr', 'arr'], ['sSoft', 'soft']]) {
      const r = pq('#' + id);
      r.oninput = () => { settings[key] = +r.value; setText(pq('#' + id + 'V'), r.value + 'ms'); };
      r.onchange = () => saveSettings();
    }
    drawKeys();
  }
}
function showSettings() { openPage('settings'); }

