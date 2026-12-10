/* ================= Full-page menu screens ================= */
// Leaderboard, History, Shop, Online, Settings and Guide each fill the screen over the menu.
// A tab strip hops between them; Esc or ‹ Menu goes back.
const PAGE_LIST = [['lb', '🏆', 'Leaderboard'], ['quests', msSvg('crown'), 'Mastery'], ['hist', '📜', 'History'], ['shop', '🛍', 'Shop'], ['online', '👥', 'Online'], ['settings', '⚙', 'Settings'], ['guide', '📖', 'Guide']];
/* ARTIFACT-ONLY */ PAGE_LIST.splice(PAGE_LIST.length - 2, 0, ['samples', '🧪', 'Samples']); /* /ARTIFACT-ONLY */
const PAGE_HIDDEN = ['player'];   // pages opened from elsewhere (a player's profile), with no tab
let curPage = null, pageOpt = {};
const pgEl = $('#pageView'), pgBody = $('#pgBody');
$('#pgTabs').innerHTML = PAGE_LIST.map(([id, ic, n]) => `<button type="button" data-pg="${id}"><i aria-hidden="true"${({ lb: ' data-em="trophy"', quests: ' data-em="crown"', hist: ' data-em="scroll"', shop: ' data-em="bag"', online: ' data-em="friends"', settings: ' data-em="gear"', guide: ' data-em="book"', samples: ' data-em="flask"' })[id] || ''}>${ic}</i><span>${n}</span></button>`).join('');
$('#pgTabs').querySelectorAll('button').forEach(b => { b.onclick = () => openPage(b.dataset.pg); });
$('#pgBack').onclick = () => closeOv();
function openPage(id, opt = {}) {
  if (!PAGE_LIST.some(p => p[0] === id) && !PAGE_HIDDEN.includes(id)) return;
  if (!titleShown()) { showMenu(false, () => openPage(id, opt)); return; }
  // The Shop opens behind its trader's door.
  if (id === 'shop' && curPage !== 'shop' && !opt.door) { const l = SHOP_LOOK[opt.tryLook] || dsLookSaved(); hxScreen(() => openPage(id, { ...opt, door: 1 })); return; }
  closeModal();
  keyCap = null;
  curPage = id; pageOpt = opt; dsTry = '';
  pgEl.dataset.pg = id;
  $('#pgTabs').querySelectorAll('button').forEach(b => { const on = b.dataset.pg === id; b.setAttribute('aria-current', on ? 'page' : 'false'); if (on) { const nav = $('#pgTabs'); nav.scrollLeft = b.offsetLeft - nav.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2; } });
  renderPage();
  if (openOv !== pgEl) showOv(pgEl, $('#pgTabs [aria-current="page"]'));
  pgEl.scrollTop = 0;
}
function setPgHead(title, sub, act = '') {
  setText($('#pgTitle'), title);
  setText($('#pgSub'), sub);
  $('#pgAct').innerHTML = act;
}
const PAGE_FNS = { lb: renderLbPage, quests: renderQuestsPage, hist: renderHistPage, shop: renderShopPage, online: renderOnlinePage, settings: renderSettingsPage, guide: renderGuidePage, player: renderPlayerPage };
function renderPage() {
  if (!curPage) return;
  PAGE_FNS[curPage]();
}
/* ARTIFACT-ONLY */
// Test samples: design mock-ups and option pages published while building Wordfall. Newest first.
// Only in the claude.ai artifact; deploy/build.py strips this block for the Netlify site.
const SAMPLES = [
  { ic: '🏟', name: 'Home Page Redesign', date: '27 Nov', url: 'https://claude.ai/artifact/VMzWm1Pwc7cADXuGdMiPBW',
    note: 'Three home page directions, each on desktop and phone: an arena hub with big tiles, Today’s drop first, and a lobby with a side menu.' },
  { ic: '🎛', name: 'Seed and Mode Picker', date: '26 Nov', url: 'https://claude.ai/artifact/JYLeAN7Aj6BMi2mWacBeax',
    note: 'Three spots for the seed box and four game-mode pickers, each shown on the real Practice card.', pick: 'Seed A with picker 1 (mode tiles)' },
  { ic: '🧊', name: 'Rot & Thaw Card Options', date: '26 Nov', url: 'https://claude.ai/artifact/D2qkKVjZw3XuY2LT6i9aoY',
    note: 'Five layouts for the Rot & Thaw play card.', pick: 'C, the buried stack, with a netherrack rim glow' },
  { ic: '🏁', name: 'Wordfall End Preview', date: '26 Nov', url: 'https://claude.ai/artifact/ATtpuBhKfjhCkdPwes44nb',
    note: 'An earlier build of the game, published to preview the end-of-game screen.' },
];
PAGE_FNS.samples = renderSamplesPage;
function renderSamplesPage() {
  setPgHead('Test samples', 'Mock-ups and option pages made while building Wordfall. Each opens in a new tab. Only on the claude.ai version.');
  pgBody.innerHTML = `<div class="smp-list">${SAMPLES.map(x => `<a class="pg-card smp" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">`
    + `<span class="smp-ic" aria-hidden="true">${x.ic}</span><div><span class="tc-k">${esc(x.date)}</span><h3>${esc(x.name)}</h3><p>${esc(x.note)}</p>`
    + `${x.pick ? `<span class="smp-pick">Picked: ${esc(x.pick)}</span>` : ''}</div><span class="smp-go">Open ↗</span></a>`).join('')}</div>`;
}
$('#tSamples').onclick = () => openPage('samples');
/* /ARTIFACT-ONLY */
const pq = s => pgBody.querySelector(s);
const pqa = s => pgBody.querySelectorAll(s);

