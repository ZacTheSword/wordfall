/* ================= Letter tiles: shop & your letters ================= */
// Clean two-tone tiles: a soft colour, a darker letter in the same family, and a solid edge.
// Most tiles are free; a few cost gems (`price`). Anyone who won one from the old quests keeps it.
const SKINS = [
  { id: 'classic', name: 'Cream',   price: 0, blurb: 'The original. Warm cream with a dark letter.' },
  { id: 'paper',   name: 'Paper',   price: 0, blurb: 'Crisp white card with a fine grey rim.' },
  { id: 'slate',   name: 'Slate',   price: 0, blurb: 'Dark grey tile, light letter. Easy on the eyes.' },
  { id: 'ink',     name: 'Ink',     price: 0, blurb: 'Near black with a bright white letter.' },
  { id: 'sage',    name: 'Sage',    price: 0, blurb: 'Muted green, deep green letter.' },
  { id: 'sky',     name: 'Sky',     price: 0, blurb: 'Pale blue, navy letter.' },
  { id: 'blush',   name: 'Blush',   price: 0, blurb: 'Soft pink, rosewood letter.' },
  { id: 'sand',    name: 'Sand',    price: 0, blurb: 'Warm beige, brown letter.' },
  { id: 'lilac',   name: 'Lilac',   price: 0, blurb: 'Pale violet, plum letter.' },
  { id: 'mint',    name: 'Mint',    price: 0, blurb: 'Fresh mint, teal letter.' },
  { id: 'coral',   name: 'Coral',   price: 0, blurb: 'Peachy coral, rust letter.' },
  { id: 'mono',    name: 'Mono',    price: 0, blurb: 'White tile, black rim, typewriter letter.' },
  { id: 'poster',  name: 'Poster',  price: 0, blurb: 'Bold red display letter on cream.' },
  { id: 'pebble',  name: 'Pebble',  price: 0, blurb: 'Soft rounded stone in light grey.' },
  { id: 'outline', name: 'Outline', price: 0, blurb: 'Just a line and a letter.' },
  // Quest rewards, or bought with gems.
  { id: 'frost',   name: 'Frost',   price: 300, blurb: 'Icy blue glass.' },
  { id: 'quill',   name: 'Quill',   price: 250, blurb: 'Old parchment, ink-brown serif letter.' },
  { id: 'gilt',    name: 'Gilt',    price: 500, blurb: 'Polished gold, bronze letter.' },
];
const SKIN_BY_ID = Object.fromEntries(SKINS.map(k => [k.id, k]));
const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
const readJSON = (k, d) => { try { const v = JSON.parse(store.get(k) || 'null'); return v == null ? d : v; } catch { return d; } };
let ownedSkins = new Set(['classic', ...[].concat(readJSON('wordfall-skins-owned', [])).filter(id => SKIN_BY_ID[id])]);
let letterSkins = {};
{ const m = readJSON('wordfall-letter-skins', {}); for (const ch of ABC) if (m && ownedSkins.has(m[ch]) && m[ch] !== 'classic') letterSkins[ch] = m[ch]; }
let skinClassFor = {};
function rebuildSkinClasses() { skinClassFor = {}; for (const ch of ABC) if (letterSkins[ch]) skinClassFor[ch] = ' ls ls-' + letterSkins[ch]; }
rebuildSkinClasses();
function skinCls(ch) { return skinClassFor[String(ch || '').toLowerCase()] || ''; }
function saveSkins() {
  store.set('wordfall-skins-owned', JSON.stringify([...ownedSkins]));
  store.set('wordfall-letter-skins', JSON.stringify(letterSkins));
  rebuildSkinClasses();
  if (game && game.me) updatePanels();
}
function setLetterSkin(letters, id) {
  for (const ch of letters) { if (id === 'classic') delete letterSkins[ch]; else letterSkins[ch] = id; }
  saveSkins();
}
const tileHTML = (ch, id) => `<span class="lt${id && id !== 'classic' ? ' ls ls-' + id : ''}">${esc(ch)}</span>`;
const invSel = new Set();
function invBody() {
  const n = invSel.size;
  return `<div class="pg-card"><p class="set-note">Pick one or more letters, then choose a tile for them. Your choices show up whenever you play.</p>
    <div class="letters" id="invLetters">${ABC.map(ch => `<button type="button" data-ch="${ch}" aria-pressed="${invSel.has(ch)}" aria-label="${ch.toUpperCase()}, ${SKIN_BY_ID[letterSkins[ch] || 'classic'].name}">${tileHTML(ch, letterSkins[ch])}</button>`).join('')}</div>
    <div class="invbar"><span id="invCount">${n ? `<b>${n}</b> letter${n === 1 ? '' : 's'} selected` : 'No letters selected'}</span>
      <button class="btn sm ghostb" id="invAll" type="button">Select all</button>
      <button class="btn sm ghostb" id="invNone" type="button">Clear selection</button></div>
    <h3 class="rs-h">Your tiles</h3>
    <div class="palette" id="invPal">${SKINS.filter(k => ownedSkins.has(k.id)).map(k => `<button type="button" data-tile="${k.id}"${n ? '' : ' disabled'}>${tileHTML('a', k.id)}${k.name}</button>`).join('')}</div>
    ${ownedSkins.size < 2 ? '<p class="set-note">You only have Cream so far. Get more under Letter tiles.</p>' : ''}
    <div class="btnrow"><button class="btn sm ghostb" id="invReset" type="button">Reset every letter to Cream</button></div></div>`;
}
function wireInv(refresh = renderShopPage) {
  pqa('#invLetters button').forEach(b => { b.onclick = () => {
    const ch = b.dataset.ch; if (invSel.has(ch)) invSel.delete(ch); else invSel.add(ch);
    refresh(); const nb = pq(`#invLetters [data-ch="${ch}"]`); if (nb) nb.focus();
  }; });
  pq('#invAll').onclick = () => { ABC.forEach(ch => invSel.add(ch)); refresh(); };
  pq('#invNone').onclick = () => { invSel.clear(); refresh(); };
  pqa('#invPal button').forEach(b => { b.onclick = () => {
    if (!invSel.size) return;
    const id = b.dataset.tile, n = invSel.size;
    setLetterSkin([...invSel], id);
    toast(`${SKIN_BY_ID[id].name} on ${n === 26 ? 'every letter' : n + ' letter' + (n === 1 ? '' : 's')}`, 'o');
    refresh(); const nb = pq(`#invPal [data-tile="${id}"]`); if (nb) nb.focus();
  }; });
  pq('#invReset').onclick = () => { setLetterSkin(ABC, 'classic'); invSel.clear(); refresh(); };
}
function showShop(cat) { openPage('shop', cat ? { cat: cat === 'shop' || cat === 'tiles' ? 'daily' : cat === 'inv' ? 'letters' : cat } : {}); }
function showThemes() { showShop('themes'); }
$('#tShop').onclick = () => openPage('shop');

