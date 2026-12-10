/* <px-home> Menu themes in pixel art. hxSet(kid) is called (after load) whenever the theme changes: it writes the kit's
   pieces and colours as CSS (once per kit), the pixel icons (once), puts your trader on the home Shop tile and runs
   the backdrop: { base, fx(t) } from the look's home(W, H, where), drawn at the door's cell size (whole screen
   pixels per cell) into two canvases, the base once per size and the moving layer about 12 times a second. */
const hx = { kid: '', raf: 0, last: 0, shopT: 0, made: new Map(), kits: new Set(), icons: false };
function hxUrl(L) { const c = document.createElement('canvas'); pxPaint(c, L); return `url(${c.toDataURL('image/png')})`; }
function hxStyle(id, css) { let el = document.head.querySelector(`style[data-hx="${id}"]`); if (!el) { el = document.createElement('style'); el.dataset.hx = id; document.head.appendChild(el); } el.textContent = css; }
function hxIcons() {
  if (hx.icons) return; hx.icons = true;
  const P = pxOf('icons'), I = P && P.icons ? P.icons() : null; if (!I) return;
  const v = [];
  for (const [k, L] of Object.entries(I.ui || {})) v.push(`--pxi-${k}:${hxUrl(L)}`);
  for (const [k, L] of Object.entries(I.mode || {})) v.push(`--pxm-${k}:${hxUrl(L)}`);
  hxStyle('icons', `:root{${v.join(';')}}`);
  document.documentElement.dataset.pxi = '1';
}
function hxKit(kid) {
  if (hx.kits.has(kid)) return; hx.kits.add(kid);
  const P = pxOf(kid), K = P && P.kit ? P.kit() : null; if (!K) return;
  const cuts = p => { const c = [].concat(p.cut ?? 0); return c.length === 1 ? [c[0], c[0], c[0], c[0]] : c; }, v = [];
  for (const k of ['panel', 'case', 'slot', 'slotOn', 'tag', 'tab', 'tabOn', 'btn']) {
    const p = K[k] || (k === 'case' ? K.panel : k === 'slotOn' ? K.slot : k === 'tabOn' ? K.tab : null); if (!p || !p.L) continue;
    const c = cuts(p); v.push(`--px-${k}:${hxUrl(p.L)} ${c.join(' ')} fill / ${c.map(n => n * 2 + 'px').join(' ')} / 0 repeat`);
    if (k === 'case') {
      // Where the frame's visible band ends on each side: walking out from the middle slice, the first cell whose colour
      // the middle slice doesn't use. The mode's lining and the card's padding sit there.
      const L = p.L, fill = new Set(), ts = [0.35, 0.5, 0.65], most = f => Math.max(...ts.map(f));
      for (let y = c[0]; y < L.h - c[2]; y++) for (let x = c[3]; x < L.w - c[1]; x++) fill.add(L.g(x, y));
      const b = [
        most(t => { const x = Math.floor(L.w * t); let n = c[0]; while (n > 0 && fill.has(L.g(x, n - 1))) n--; return n; }),
        most(t => { const y = Math.floor(L.h * t); let n = c[1]; while (n > 0 && fill.has(L.g(L.w - n, y))) n--; return n; }),
        most(t => { const x = Math.floor(L.w * t); let n = c[2]; while (n > 0 && fill.has(L.g(x, L.h - n))) n--; return n; }),
        most(t => { const y = Math.floor(L.h * t); let n = c[3]; while (n > 0 && fill.has(L.g(n - 1, y))) n--; return n; })];
      v.push(`--px-case-in:${b.map(n => n * 2 + 'px').join(' ')}`, ...['t', 'r', 'b', 'l'].map((side, i) => `--px-case-${side}:${b[i] * 2}px`));
    }
  }
  for (const k of ['wall', 'trim', 'shelf']) if (K[k] && K[k].L) { const L = K[k].L; v.push(`--px-${k}:${hxUrl(L)}`, `--px-${k}-s:${L.w * 2}px ${L.h * 2}px`); }
  const col = Object.assign({ text: '#f0e6d2', dim: '#b8ab95', title: '#ffd27a', price: '#231c2c', tab: '#d8ccb4', tabOn: '#231c2c', btn: '#231c2c', accent: '#ffd27a' }, K.col || {});
  for (const [k, c] of Object.entries(col)) if (/^#[0-9a-f]{3,8}$/i.test(c)) v.push(`--k-${k}:${c}`);
  // The board and the rest of the game take their colours from the kit: the panel's fill, the tray's lining.
  const at = (p, fx, fy) => p && p.L ? p.L.g(Math.floor(p.L.w * fx), Math.floor(p.L.h * fy)) : null;
  const panel = at(K.panel, .5, .5) || '#1d1a3a', well = at(K.slot, .5, .5) || '#0d0b1f';
  v.push(`--panel:${panel}`, `--well:${well}`, `--bg:color-mix(in srgb,${panel} 55%,#000)`, `--line:color-mix(in srgb,${col.dim} 22%,${panel})`,
    `--line2:color-mix(in srgb,${col.dim} 45%,${panel})`, `--fg:${col.text}`, `--muted:${col.dim}`, `--accent:${col.accent || col.title}`, `--glow:${panel}`);
  hxStyle('kit-' + kid, `:root[data-px="${kid}"]{${v.join(';')}}`);
}
// The game modes' card themes (home/modes.js): each mode's frame, wells, Play button, colours and inside, set on the
// play card and the Game modes card of that mode, so a card wears the coming game's theme in every menu theme (Ranked
// keys on the Ranked tab, Random on a random pick). The inside is the mode's light washing down in pixel steps over its
// pattern, some of whose layers flick through frames; over that goes a slow moving layer, or, on a split card (Rot &
// Thaw, m.split), a second frame and inside, cut away above a ragged thaw line that rides up and down with the seasons.
function hxModes(force) {
  if (hx.modes && !force) return; hx.modes = true;
  const P = pxOf('modes'); if (!P || !P.modes) return;
  const M = P.modes();
  const nine = p => { const c = [].concat(p.cut), cc = c.length === 1 ? [c[0], c[0], c[0], c[0]] : c;
    return `${hxUrl(p.L)} ${cc.join(' ')}${p.fill ? ' fill' : ''} / ${cc.map(n => n * 2 + 'px').join(' ')} / 0 ${p.rep}`; };
  const wash = (c, up) => { const a = [26, 16, 9, 4], st = [0, 6, 14, 26, 40];
    return `linear-gradient(${up ? '0deg' : '180deg'},${a.map((p, i) => `color-mix(in srgb,${c} ${p}%,transparent) ${st[i]}% ${st[i + 1]}%`).join(',')},transparent 40%)`; };
  const sels = k => k === 'ranked' ? ['.t-wrap.home .t-card.play-card[data-m="ranked"]', '.gm-card[data-q="ranked"]']
    : k === 'classic' ? ['.t-wrap.home .t-card.play-card[data-v="classic"]:not([data-m="ranked"])', '.gm-card[data-q="classic"]']
    : [`.t-wrap.home .t-card.play-card[data-v="${k}"]`, `.gm-card[data-q="${k}"]`];
  const out = [];
  for (const [k, m] of Object.entries(M)) {
    const sel = `:root[data-px]:not(#hx) :is(${sels(k).join(',')})`, b = m.band * 2 + 'px', g = m.bg;
    const bg = [wash(g.wash)], pos = ['0 0'], end = ['0 0'];
    if (g.wash2) { bg.push(wash(g.wash2, true)); pos.push('0 0'); end.push('0 0'); }
    for (const l of g.layers) {
      const y = l.at === 'bottom' ? '100%' : '0';
      bg.push(`${hxUrl(l.L)} 0 ${y}/${l.L.w * 2}px ${l.L.h * 2}px ${l.at === 'tile' ? 'repeat' : 'repeat-x'}`);
      pos.push(`0 ${y}`); end.push(l.n ? `${-l.L.w * 2}px ${y}` : `0 ${y}`);
    }
    if (g.swing) {   // winter's light from the top and summer's from the bottom, the layer sliding between them
      const cm = (c, p) => `color-mix(in srgb,${c} ${p}%,transparent)`, w = g.swing;
      bg.push(`linear-gradient(180deg,${cm(w.cold, 22)} 0 4%,${cm(w.cold, 14)} 4% 9%,${cm(w.cold, 8)} 9% 15%,${cm(w.cold, 4)} 15% 22%,transparent 22% 78%,`
        + `${cm(w.warm, 4)} 78% 85%,${cm(w.warm, 8)} 85% 91%,${cm(w.warm, 14)} 91% 96%,${cm(w.warm, 22)} 96%) 0 0/100% 200% no-repeat`);
      pos.push('0 0'); end.push('0 100%');
    }
    const r = g.ramp, fr = (g.layers.find(l => l.n) || {}).n;
    bg.push(r ? `linear-gradient(${g.dir || '180deg'},${r.map((c, i) => `${c} ${(i * 100 / r.length).toFixed(2)}% ${((i + 1) * 100 / r.length).toFixed(2)}%`).join(',')})` : g.base);
    pos.push('0 0'); end.push('0 0');
    out.push(`${sel}{--px-case:${nine(m.case)};--px-case-in:${b};`
      + `--px-screen:${nine(m.screen)};--px-slot:${nine(m.slot)};--px-btn:${nine(m.btn)};`
      + `--k-title:${m.col.title};--k-text:${m.col.text};--k-dim:${m.col.dim};--k-btn:${m.col.btn};--k-tab:${m.col.tab}}`);
    out.push(`${sel}::before{background:${bg.join(',')};image-rendering:pixelated;box-shadow:inset 0 2px 0 #0000008c${fr ? `;animation:pmbg-${k} ${g.anim}s steps(${fr}) infinite`
      : g.swing ? `;animation:pmbg-${k} ${g.swing.dur}s ease-in-out infinite alternate` : ''}}`);
    if (fr || g.swing) out.push(`@keyframes pmbg-${k}{from{background-position:${pos.join(',')}}to{background-position:${end.join(',')}}}`);
    if (m.split) {   // a split card (Rot & Thaw): a second frame and inside on ::after, cut away above a ragged line (split.mask)
      // that rides between split.at (fractions of the card's height) and rests at split.still in calm mode. It takes ::after, so no fx.
      const s = m.split, M = s.mask, hs = M.h * 2, up = { w: M.w * 2, h: hs, d: new Array(M.w * 2 * hs).fill(null) };
      for (let y = 0; y < hs; y++) for (let x = 0; x < M.w * 2; x++) up.d[y * up.w + x] = M.d[(y >> 1) * M.w + (x >> 1)];
      // the line's strip is centred on the line at t (a fraction of the card's height); the fill below starts at its foot
      const ys = t => `0 calc(${(t * 100).toFixed(2)}% + ${(t * hs - hs / 2).toFixed(1)}px)`, yf = t => `0 calc(${(100 - t * 100).toFixed(2)}% + ${hs / 2 - 2}px)`;
      const g2 = s.bg, bg2 = [], p2 = [], url = hxUrl(up);
      if (s.edge) { bg2.push(`${hxUrl(s.edge)} 0 0/${s.edge.w * 2}px ${s.edge.h * 2}px repeat-x`); p2.push(ys); }
      for (const l of g2.layers) { const y = l.at === 'bottom' ? '100%' : '0'; bg2.push(`${hxUrl(l.L)} 0 ${y}/${l.L.w * 2}px ${l.L.h * 2}px ${l.at === 'tile' ? 'repeat' : 'repeat-x'}`); p2.push(() => `0 ${y}`); }
      if (g2.wash) { bg2.push(wash(g2.wash, true)); p2.push(() => '0 0'); }
      const r2 = g2.ramp; bg2.push(r2 ? `linear-gradient(180deg,${r2.map((c, i) => `${c} ${(i * 100 / r2.length).toFixed(2)}% ${((i + 1) * 100 / r2.length).toFixed(2)}%`).join(',')})` : g2.base); p2.push(() => '0 0');
      const bp = t => p2.map(f => f(t)).join(','), mp = t => `${ys(t)},${yf(t)}`;
      const mask = t => `${url} ${ys(t)}/${M.w * 2}px ${hs}px repeat-x,linear-gradient(transparent 50%,#000 0) ${yf(t)}/100% 200% no-repeat`;
      out.push(`${sel}::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;box-sizing:border-box;padding:${b};`
        + `border-style:solid;border-color:transparent;border-width:0;border-image:${nine(s.case)};`
        + `background:${bg2.join(',')};background-position:${bp(s.still)};background-origin:border-box;background-clip:content-box;image-rendering:pixelated;`
        + `-webkit-mask:${mask(s.still)};mask:${mask(s.still)};animation:pmsp-${k} ${s.dur}s ${s.steps ? `steps(${s.steps})` : 'ease-in-out'} infinite alternate}`);
      out.push(`@keyframes pmsp-${k}{from{background-position:${bp(s.at[0])};-webkit-mask-position:${mp(s.at[0])};mask-position:${mp(s.at[0])}}`
        + `to{background-position:${bp(s.at[1])};-webkit-mask-position:${mp(s.at[1])};mask-position:${mp(s.at[1])}}}`);
    } else if (m.fx && m.fx.kind === 'dice') {   // a die in each corner of the frame, rolling to the faces in seq
      const f = m.fx, n = f.seq.length, u = f.faces.map(hxUrl), o = f.at * 2 + 'px', z = f.faces[0].w * 2 + 'px';
      out.push(`${sel}::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background-repeat:no-repeat;background-size:${z} ${z};`
        + `background-position:left ${o} top ${o},right ${o} top ${o},left ${o} bottom ${o},right ${o} bottom ${o};image-rendering:pixelated;`
        + `background-image:${f.seq[0].map(i => u[i - 1]).join(',')};animation:pmfx-${k} ${f.dur}s steps(1,end) infinite}`);
      out.push(`@keyframes pmfx-${k}{${[...f.seq, f.seq[0]].map((s, i) => `${(i * 100 / n).toFixed(2)}%{background-image:${s.map(j => u[j - 1]).join(',')}}`).join('')}}`);
    } else if (m.fx) {
      const f = m.fx, L = f.L, frames = f.kind === 'frames';
      out.push(`${sel}::after{content:'';position:absolute;left:${b};right:${b};top:${b};height:calc((100% - ${m.band * 4}px) * ${f.h});z-index:-1;pointer-events:none;`
        + `opacity:${f.o};background:${hxUrl(L)} 0 0/${L.w * 2}px ${L.h * 2}px repeat;image-rendering:pixelated;`
        + `animation:pmfx-${k} ${f.dur}s steps(${frames ? f.n : Math.max(Math.abs(f.dx), Math.abs(f.dy))}) infinite}`);
      out.push(`@keyframes pmfx-${k}{to{background-position:${frames ? `${-L.w * 2}px 0` : `${f.dx * 2}px ${f.dy * 2}px`}}}`);
    }
  }
  hxStyle('modes', out.join('\n'));
  if (P.rkb) hxStyle('rkb', P.rkb(hxUrl));   // the Ranked grade badges (home/ranked.js)
}
// A look's backdrop at this size, or (before it's drawn) its wall tiled and darkened toward the middle.
function hxHome(kid, W, H, where) {
  const key = [kid, W, H, where].join(':');
  if (hx.made.has(key)) return hx.made.get(key);
  const P = pxOf(kid); let h = null;
  try { h = P && P.home ? P.home(W, H, where) : null; } catch (e) { console.warn('backdrop', kid, e); }
  if (!h || !h.base) {
    const K = P && P.kit ? P.kit() : null, L = K && K.wall && K.wall.L, d = new Array(W * H);
    const dk = (c, k) => { const n = parseInt(c.slice(1), 16), f = q => Math.round(q * k); return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f((n >> 8) & 255) << 8) | f(n & 255)).toString(16).slice(1); };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const e = Math.min(1, Math.abs(x - W / 2) / (W / 2)), k = (where === 'game' ? .28 : .42) + .4 * e * e;
      d[y * W + x] = dk(L ? L.g(x % L.w, y % L.h) || '#141220' : '#141220', k);
    }
    h = { base: { w: W, h: H, d }, fx: null };
  }
  if (hx.made.size > 8) hx.made.delete(hx.made.keys().next().value);
  hx.made.set(key, h);
  return h;
}
function hxScene(root, where, now) {
  const b = root && root.querySelector('.hx-b'), f = root && root.querySelector('.hx-f'); if (!b || !f) return;
  const [W, H, cell] = svDoorSize(), key = [hx.kid, W, H, where].join(':'), h = hxHome(hx.kid, W, H, where);
  if (b._k !== key) {
    for (const c of [b, f]) { c.style.width = W * cell + 'px'; c.style.height = H * cell + 'px'; }
    pxPaint(b, h.base); b._k = key; f._t = -1;
  }
  const t = fxCalm() ? 0 : now;
  if (f._t === t) return;
  f._t = t;
  const X = h.fx ? h.fx(t) : null;
  if (X) pxPaint(f, X); else if (f.width) f.getContext('2d').clearRect(0, 0, f.width, f.height);
}
// The home Shop tile: your trader at their stall, idling.
function hxShopTile(now) {
  const el = $('#hbShop'); if (!el || !el.clientWidth) return;
  let cv = el.querySelector('.hx-shop');
  if (!cv) { el.innerHTML = '<canvas class="hx-shop" aria-hidden="true"></canvas>'; cv = el.querySelector('.hx-shop'); }
  if (cv._look && cv._look !== dsLookSaved().id) cv._sky = 0;
  cv._look = dsLookSaved().id;
  const look = dsLookSaved().id, P = pxOf(look); if (!P) return;
  const s = el.clientHeight >= 228 ? 2 : 1, W = Math.max(200, Math.min(560, Math.ceil(el.clientWidth / s)));
  const t = fxCalm() ? 0 : now, key = look + ':' + W + ':' + s;
  if (cv._k === key && (fxCalm() || now - hx.shopT < 120)) return;
  hx.shopT = now; cv._k = key;
  let L; try { L = P.scene(W, 120, t); pxPaint(cv, L); } catch (e) { return; }
  if (!cv._sky) { cv._sky = 1; el.style.background = L.g(2, 0) || ''; }
  cv.style.width = W * s + 'px'; cv.style.height = 120 * s + 'px';
}
function hxLoop(now) {
  hx.raf = 0;
  if (!hx.kid) return;
  const game = document.documentElement.classList.contains('ingame');
  if (now - hx.last >= 83) {
    hx.last = now;
    try {
      hxScene(byId(game ? 'gScene' : 'tScene'), game ? 'game' : 'menu', now);
      if (!game && !curPage && !byId('title').hidden) hxShopTile(now);
    } catch (e) { console.warn('backdrop', e); }
  }
  hx.raf = requestAnimationFrame(hxLoop);
}
function hxSet(kid) {
  hx.kid = kid;
  if (!kid) { const el = $('#hbShop'); if (el && el.querySelector('.hx-shop')) { el.innerHTML = shopPile(); el.style.background = ''; } return; }
  hxIcons(); hxKit(kid); hxModes();
  const sc = byId('tScene'); if (sc) { const b = sc.querySelector('.hx-b'); if (b) b._k = ''; }
  if (!hx.raf) hx.raf = requestAnimationFrame(hxLoop);
}
addEventListener('resize', () => { const k = hx.kid; if (k) hx.made.clear(); });
// Theme pictures for the menu themes: a small render of the backdrop, one per idle moment.
// The door of the menu theme's trader, if the menu theme is a trader's (their look's door pieces), else null.
function hxDoorOf() {
  const T = THEMES.find(t => t.id === document.documentElement.dataset.skin), P = T && T.look && SHOP_LOOK[T.look] ? pxOf(T.look) : null;
  return P && P.door ? P : null;
}
// A screen change from the menus (in and out of the Shop): a trader theme's door, else the falling letters. The Shop's
// trader starts their entrance as the letters drop away, and the music rests while the screen is covered.
function hxScreen(mid) {
  const T = hxDoorOf() && THEMES.find(t => t.id === document.documentElement.dataset.skin);
  if (T) { svDoorPlay(T.look, mid); return; }
  if (fxCalm() || xferBusy) { mid(); return; }
  svHush(true, XF_FILL / 1000);
  playTransition(null, () => { mid(); dsPx.in0 = Infinity; setTimeout(() => { dsPx.in0 = performance.now(); svHush(false, 1.4); }, 160); });
}
function hxThumbs() {
  const cv = document.querySelector('canvas[data-hxth]:not([data-ok])'); if (!cv) return;
  cv.dataset.ok = '1';
  const kid = cv.dataset.hxth;
  if (!hx.th) hx.th = {};
  if (!hx.th[kid]) { const P = pxOf(kid), d = new Array(128 * 96); let h = null;
    try { h = P && P.home ? P.home(128, 96, 'menu') : null; } catch (e) {}
    if (!h || !h.base) h = hxHome(kid, 128, 96, 'menu');
    const c = document.createElement('canvas'); pxPaint(c, h.base); if (h.fx) { const X = h.fx(0); if (X) { const o = document.createElement('canvas'); pxPaint(o, X); c.getContext('2d').drawImage(o, 0, 0); } }
    hx.th[kid] = c; }
  cv.width = 128; cv.height = 96; cv.getContext('2d').drawImage(hx.th[kid], 0, 0);
  (window.requestIdleCallback || setTimeout)(hxThumbs, { timeout: 400 });
}
/* </px-home> */
const DS_R = { common: 'Common', rare: 'Rare', epic: 'Epic', legendary: 'Legendary' };
const DS_KIND = { tile: 'Letter tiles', icon: 'Profile icon', theme: 'Board theme', look: 'Shop look' };
const DS_GEM = { common: 150, rare: 400, epic: 900 }, DS_ACC = { epic: 8, legendary: 15 };
// Six gem items on two shelves (three common, two rare, one epic), two accolade items in the case.
const DS_SLOTS = [['g', 'common'], ['g', 'common'], ['g', 'rare'], ['g', 'common'], ['g', 'rare'], ['g', 'epic'], ['a', 'legendary'], ['a', 'legendary']];
const DS_THEME_R = { tower: 'legendary', dive: 'legendary', blocks: 'legendary', maker: 'legendary' };
// About one day in four, the case's second slot holds a legendary shop look instead (its own price, SHOP_LOOK_ACC).
const DS_LOOK_ODDS = 0.25;
function dsPool() {
  return [
    ...SKINS.filter(k => k.id !== 'classic').map(k => ({ kind: 'tile', id: k.id, name: k.name, r: !k.price ? 'common' : k.price >= 500 ? 'epic' : 'rare' })),
    ...ICONS.filter(i => i.id !== 'tile' && !ICON_ALIAS[i.id]).map(i => ({ kind: 'icon', id: i.id, name: i.name, r: i.r })),
    ...THEMES.filter(t => t.id !== 'classic' && !t.px && !t.archived).map(t => ({ kind: 'theme', id: t.id, name: t.name, r: DS_THEME_R[t.id] || (t.price ? 'epic' : 'rare') })),
    ...SHOP_LOOKS.filter(l => l.leg).map(l => ({ kind: 'look', id: l.id, name: l.name, r: 'legendary' })),
  ];
}
let dsMemo = null;
function dsStock(day = todayStr()) {
  if (dsMemo && dsMemo.day === day) return dsMemo.items;
  const rng = mulberry32(hashStr('wordfall-shop:' + day)), pool = dsPool(), used = new Set(), items = [];
  const order = ['common', 'rare', 'epic', 'legendary'];
  const lookDay = mulberry32(hashStr('wordfall-shop-look:' + day))() < DS_LOOK_ODDS;
  let accN = 0;
  for (const [cur, r] of DS_SLOTS) {
    const lookSlot = cur === 'a' && ++accN === 2 && lookDay;
    // That rarity if there's one left, else the nearest rarity that has one.
    const near = order.slice().sort((a, b) => Math.abs(order.indexOf(a) - order.indexOf(r)) - Math.abs(order.indexOf(b) - order.indexOf(r)));
    let cand = [];
    for (const rr of near) { cand = pool.filter(it => it.r === rr && !used.has(it.kind + ':' + it.id) && (it.kind === 'look') === lookSlot); if (cand.length) break; }
    if (!cand.length) continue;
    for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
    // Mix it up: avoid the same kind twice in a row on a shelf.
    const last = items.length ? items[items.length - 1].kind : '';
    const it = cand.find(c => c.kind !== last) || cand[0];
    used.add(it.kind + ':' + it.id);
    const price = it.kind === 'look' ? SHOP_LOOK_ACC : cur === 'a' ? DS_ACC[it.r] || DS_ACC.epic : DS_GEM[it.r] || DS_GEM.epic;
    items.push({ ...it, cur, price, key: it.kind + ':' + it.id });
  }
  const sr = rng();
  dsMemo = { day, items, sr };
  return items;
}
function dsOwned(it) {
  if (it.kind === 'look') return shopLookOwn(SHOP_LOOK[it.id]);
  if (it.kind === 'tile') return ownedSkins.has(it.id);
  if (it.kind === 'icon') return ownedIcons.has(it.id);
  const t = THEMES.find(q => q.id === it.id);
  return !!prog().own['theme:' + it.id] || !!(t && t.ok(fullStats()));
}
// Accolades are earned on Today's drop (the server keeps the total). What you spend here is kept on this device
// and never lowers your place on the all-time board.
const accMine = () => { const d = lb.uid && lb.docs.find(x => x.id === lb.uid); return d ? Math.max(0, +d.acc || 0) : 0; };
const accSpentMap = () => { const m = readJSON('wordfall-acc-spent', {}); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; };
const accBal = () => Math.max(0, accMine() + msAccolades() - Object.values(accSpentMap()).reduce((a, b) => a + (+b || 0), 0));
const dsArt = (it, big) => it.kind === 'look' ? `<canvas class="sl-th ds-lk" data-look="${esc(it.id)}" aria-hidden="true"></canvas>` : it.kind === 'tile' ? `<span class="ds-fan">${['a', 'b', 'c'].map(ch => tileHTML(ch, it.id)).join('')}</span>`
  : it.kind === 'icon' ? iconHTML(it.id, big ? 'xxl' : 'xl') : themeThumb(it.id);
const dsCur = (it, n) => `${it.cur === 'a' ? accIcon() : GEM_SVG}<b>${n0(n == null ? it.price : n)}</b>`;
function dsBody() {
  const items = dsStock(), look = dsLook(), tr = SHOP_LOOK[dsTry];
  if (!items.some(it => it.key === shopPick.daily)) shopPick.daily = items[0] && items[0].key;
  const card = it => `<button type="button" class="ds-it r-${it.r}${it.kind === 'look' ? ' k-look' : ''}${it.key === shopPick.daily ? ' on' : ''}" data-k="${esc(it.key)}" aria-pressed="${it.key === shopPick.daily}">
      <span class="ds-art ${it.kind}">${dsArt(it)}</span><b>${esc(it.name)}</b><small>${DS_KIND[it.kind]} · ${DS_R[it.r]}</small>
      <span class="ds-tag">${dsCur(it)}</span>${dsOwned(it) ? '<em class="ds-own">Owned</em>' : ''}</button>`;
  const gem = items.filter(it => it.cur === 'g'), acc = items.filter(it => it.cur === 'a');
  return `<div class="ds" data-look="${look.id}">
    ${tr ? `<div class="ds-try"><p>Trying <b>${esc(tr.name)}</b>. ${esc(shopLookHow(tr))}</p><button class="btn sm ghostb" id="dsTryEnd" type="button">Stop trying</button></div>` : ''}
    <div class="ds-shelves"><div class="ds-shelf">${gem.slice(0, 3).map(card).join('')}</div><div class="ds-shelf">${gem.slice(3).map(card).join('')}</div></div>
    <div class="ds-case"><h3>Accolade case<small>The rarest stock, for accolades</small></h3><div class="ds-shelf">${acc.map(card).join('')}</div></div>
  </div>`;
}
function dsSide() {
  const it = dsStock().find(x => x.key === shopPick.daily);
  if (!it) return '';
  const own = dsOwned(it), have = it.cur === 'a' ? accBal() : prog().gems, can = have >= it.price;
  const blurb = it.kind === 'look' ? SHOP_LOOK[it.id].blurb : it.kind === 'tile' ? SKIN_BY_ID[it.id].blurb : it.kind === 'theme' ? (THEMES.find(t => t.id === it.id) || {}).blurb || '' : `A ${DS_R[it.r].toLowerCase()} profile icon. It shows next to your name everywhere.`;
  const use = it.kind === 'look' ? (dsLookSaved().id === it.id ? '' : 'Use this look') : it.kind === 'tile' ? 'Use on every letter' : it.kind === 'icon' ? (it.id === myIcon ? '' : 'Use as my icon') : ((document.documentElement.dataset.skin || 'classic') === it.id ? '' : 'Use this theme');
  return `<div class="sh-prev r-${it.r}${it.kind === 'look' ? ' k-look' : ''}"><span class="tc-k">${DS_KIND[it.kind]} · ${DS_R[it.r]}</span><div class="ds-big ${it.kind}">${dsArt(it, true)}</div>
    <b class="sh-pn">${esc(it.name)}</b><p class="set-note">${esc(blurb)}</p>
    <p class="ds-price">${dsCur(it)}<span>${it.cur === 'a' ? 'accolades' : 'gems'}</span></p>
    ${own ? `<p class="set-note ok">You already have this.</p>${use ? `<button class="btn" id="dsUse" type="button">${use}</button>` : ''}`
      : `<button class="btn" id="dsBuy" type="button"${can ? '' : ' aria-disabled="true"'}>Buy · ${n0(it.price)} ${it.cur === 'a' ? 'accolades' : 'gems'}</button>
        <p class="set-note">You have ${n0(have)} ${it.cur === 'a' ? 'accolades' : 'gems'}.${can ? '' : it.cur === 'a' ? ' Place on Today’s drop and claim accolades from your Inbox to earn more.' : ' Runs, quests and Mastery steps earn gems.'}</p>`}
    <p class="set-note">${it.cur === 'a' ? 'Spending accolades doesn’t lower your place on the all-time board.' : 'Stock changes every day at midnight.'}</p></div>`;
}
function wireDs() {
  // Picking something you can't afford gets a refusal from the trader.
  pqa('.ds-it').forEach(b => { b.onclick = () => {
    shopPick.daily = b.dataset.k; renderShopPage(); const nb = pq(`.ds-it[data-k="${b.dataset.k}"]`); if (nb) nb.focus();
    const it = dsStock().find(x => x.key === b.dataset.k);
    if (it && !dsOwned(it) && (it.cur === 'a' ? accBal() : prog().gems) < it.price) svReact('no');
  }; });
  if (pq('#dsTryEnd')) pq('#dsTryEnd').onclick = () => { dsTry = ''; renderShopPage(); };
  const it = dsStock().find(x => x.key === shopPick.daily);
  if (!it) return;
  if (pq('#dsUse')) pq('#dsUse').onclick = () => {
    if (it.kind === 'look') { store.set('wordfall-shop-look', it.id); dsTry = ''; toast(`${it.name} is your Daily shop now`, 'o'); }
    else if (it.kind === 'tile') { setLetterSkin(ABC, it.id); toast(`${it.name} on every letter`, 'o'); }
    else if (it.kind === 'icon') setMyIcon(it.id);
    else applySkin(it.id);
    renderShopPage();
  };
  if (pq('#dsBuy')) pq('#dsBuy').onclick = () => {
    const S = prog();
    if (dsOwned(it)) return;
    if ((it.cur === 'a' ? accBal() : S.gems) < it.price) { svReact('no', pq('#dsBuy')); return; }
    if (it.cur === 'a') {
      const m = accSpentMap(); m['ds:' + it.key] = (+m['ds:' + it.key] || 0) + it.price; store.set('wordfall-acc-spent', JSON.stringify(m));
    } else {
      S.buy['ds:' + it.key] = (+S.buy['ds:' + it.key] || 0) + it.price;
    }
    if (it.kind === 'tile') { ownedSkins.add(it.id); saveSkins(); }
    else if (it.kind === 'icon') { ownedIcons.add(it.id); saveIcons(); }
    else if (it.kind === 'look') S.own['look:' + it.id] = 1;
    else S.own['theme:' + it.id] = 1;
    saveProg();
    toast(`Bought ${it.name} (${DS_KIND[it.kind].toLowerCase()})`, 'o');
    renderShopPage(); svReact('buy');
  };
}
// The countdown on the shop sign, and fresh stock when the day turns.
setInterval(() => {
  if (curPage !== 'shop' && !(curPage === 'settings' && pq('.ds-left'))) return;
  if (curPage === 'shop' && dsMemo && dsMemo.day !== todayStr()) { renderShopPage(); return; }
  pqa('.ds-left').forEach(el => setText(el, nextDropIn()));
}, 20000);
const shopPick = { tiles: 'paper', icons: 'spark', themes: null, daily: '', looks: '' };
// The Shop's look sections (Shop looks, Letter tiles, Board themes and Your letters), also tabs in Settings: the main column and
// the side card for one of them.
function lookCatHTML(cat) {
  const gems = prog().gems, x = fullStats();
  let main = '', side = '';
  if (cat === 'tiles') {
    if (!SKIN_BY_ID[shopPick.tiles]) shopPick.tiles = 'paper';
    main = `<div class="sh-grid">${SKINS.map(k => `<button type="button" class="sh-item${k.id === shopPick.tiles ? ' on' : ''}" data-id="${k.id}">
        <span class="row">${['w', 'o', 'r', 'd'].map(ch => tileHTML(ch, k.id)).join('')}</span><b>${k.name}</b>
        <span class="sh-st">${ownedSkins.has(k.id) ? (skinUse(k.id) ? skinUse(k.id) : 'Owned') : k.price ? GEM_SVG + n0(k.price) : 'Free'}</span></button>`).join('')}</div>
      ${SKINS.some(k => !k.price && !ownedSkins.has(k.id)) ? '<div class="btnrow"><button class="btn sm ghostb" id="shGetAll" type="button">Get every free tile</button></div>' : ''}`;
    const k = SKIN_BY_ID[shopPick.tiles], own = ownedSkins.has(k.id);
    side = `<div class="sh-prev"><span class="tc-k">Preview</span><div class="sh-board">${['__word', '_fall_', 'tiles_'].map(r => r.split('').map(ch => ch === '_' ? '<i class="e"></i>' : tileHTML(ch, k.id)).join('')).join('')}</div>
      <b class="sh-pn">${k.name}</b><p class="set-note">${k.blurb}</p>
      ${own ? `<button class="btn" id="shAll" type="button">Use on every letter</button><button class="btn ghostb" id="shPick" type="button">Use on some letters</button>`
            : k.price ? `<button class="btn" id="shBuy" type="button"${gems < k.price ? ' aria-disabled="true"' : ''}>Get · ${GEM_SVG}${n0(k.price)}</button><p class="set-note">You have ${n0(gems)} gems.${gems < k.price ? ' Runs, quests and Mastery steps earn gems.' : ''}</p>`
            : `<button class="btn" id="shGet" type="button">Get · free</button>`}</div>`;
  } else if (cat === 'themes') {
    const cur = document.documentElement.dataset.skin || 'classic';
    if (!THEMES.some(t => t.id === shopPick.themes && !t.archived)) shopPick.themes = cur;
    main = `<div class="skins">${THEMES.filter(t => !t.archived).map(t => { const ok = t.ok(x);
        return `<button class="skin${t.id === shopPick.themes ? ' on' : ''}" data-skin="${t.id}" data-id="${t.id}" type="button">
        ${themeThumb(t.id)}<b>${t.name}</b>
        <span class="sk-st">${ok ? (t.id === cur ? 'In use' : 'Unlocked') : t.price ? GEM_SVG + n0(t.price) : msSvg('lock') + 'Locked'}</span></button>`; }).join('')}${THEMES.some(t => t.archived) ? `<div class="sk-arch-h"><b>Archived</b><span>Resting for now. If you own one, it stays yours.</span></div>${THEMES.filter(t => t.archived).map(t => `<div class="skin arch" data-skin="${t.id}" aria-disabled="true">${themeThumb(t.id)}<b>${t.name}</b><span class="sk-st">Archived</span></div>`).join('')}` : ''}</div>`;
    const t = THEMES.find(q => q.id === shopPick.themes), ok = t.ok(x);
    side = `<div class="sh-prev"><span class="tc-k">Board theme</span><span class="skin big" data-skin="${t.id}">${themeThumb(t.id)}</span>
      <b class="sh-pn">${t.name}</b><p class="set-note">${ok ? `${esc(t.blurb)}` : `Unlock it: ${esc(t.need)}${t.prog(x) ? ` (${esc(t.prog(x))})` : ''}.`}</p>
      ${t.id === cur ? '<p class="set-note ok">✓ In use</p>' : ok ? '<button class="btn" id="shTheme" type="button">Use this theme</button>'
        : t.price ? `<button class="btn" id="shBuyTheme" type="button"${gems < t.price ? ' aria-disabled="true"' : ''}>Get · ${GEM_SVG}${n0(t.price)}</button><p class="set-note">You have ${n0(gems)} gems.${gems < t.price ? ' Runs, quests and Mastery steps earn gems.' : ''}</p>` : ''}</div>`;
  } else if (cat === 'looks') {
    // Shop looks: the picked look's room, then every look as a card. Locked ones say which Mastery step pays them (or,
    // legendary ones, that they come into the Accolade case), and can be tried in the Daily shop.
    const cur = dsLookSaved().id;
    if (!SHOP_LOOK[shopPick.looks]) shopPick.looks = cur;
    const l = SHOP_LOOK[shopPick.looks], own = shopLookOwn(l), pw = !l.leg && shopLookNode(l) && shopLookWell(l), inCase = l.leg && dsStock().some(it => it.key === 'look:' + l.id);
    main = `<div class="ds sl-hero" data-look="${l.id}">${dsRoomHTML(l, dsSay(l))}</div>
      <div class="sl-grid">${SHOP_LOOKS.map(x => { const ok = shopLookOwn(x);
        return `<button type="button" class="sl-it${x.leg ? ' leg' : ''}${x.id === l.id ? ' on' : ''}${ok ? '' : ' locked'}" data-id="${x.id}" aria-pressed="${x.id === l.id}">
        <canvas class="sl-th" data-look="${x.id}" aria-hidden="true"></canvas>
        <b>${esc(x.name)}</b><span class="sk-st">${x.id === cur ? 'In use' : ok ? 'Unlocked' : x.leg ? `${msSvg('lock')}Legendary` : `${msSvg('lock')}${esc(msWellName(shopLookWell(x)))}`}</span></button>`; }).join('')}</div>`;
    side = `<div class="sh-prev${l.leg ? ' r-legendary k-look' : ''}"><span class="tc-k">${l.leg ? 'Shop look · Legendary' : 'Shop look'}</span><b class="sh-pn">${esc(l.name)}</b><p class="set-note">${esc(l.blurb)}</p>
      ${l.id === cur ? '<p class="set-note ok">In use in the Daily shop</p>' : own ? '<button class="btn" id="slUse" type="button">Use this look</button>'
        : l.leg ? `<p class="set-note">${esc(shopLookHow(l))}${inCase ? ' It’s in the case today.' : ''}</p>
          ${inCase ? '<button class="btn" id="slCase" type="button">See it in the Accolade case</button>' : ''}<button class="btn${inCase ? ' ghostb' : ''}" id="slTry" type="button">Try it in the Daily shop</button>`
        : `<p class="set-note">It comes with the last step of the ${esc(msWellName(pw))} well in Mastery: ${esc(msCrown(pw).desc)}</p>
          <button class="btn" id="slTry" type="button">Try it in the Daily shop</button><button class="btn ghostb" id="slGo" type="button">Show it in Mastery</button>`}</div>`;
  } else main = invBody();
  return { main, side };
}
function wireLookCat(cat, re, go) {
  const pick = (k, sel, after) => pqa(sel).forEach(b => { b.onclick = () => { shopPick[k] = b.dataset.id; re(); const nb = pq(`${sel}[data-id="${b.dataset.id}"]`); if (nb) nb.focus(); if (after) after(b.dataset.id); }; });
  if (cat === 'tiles') {
    pick('tiles', '.sh-item', i => { const k = SKIN_BY_ID[i]; if (k && k.price && !ownedSkins.has(i) && prog().gems < k.price) svReact('no'); });
    const id = shopPick.tiles;
    if (pq('#shGet')) pq('#shGet').onclick = () => { ownedSkins.add(id); saveSkins(); toast(`🛍 ${SKIN_BY_ID[id].name} tiles added`, 'o'); re(); };
    if (pq('#shAll')) pq('#shAll').onclick = () => { setLetterSkin(ABC, id); toast(`${SKIN_BY_ID[id].name} on every letter`, 'o'); re(); };
    if (pq('#shPick')) pq('#shPick').onclick = () => go('letters');
    if (pq('#shGetAll')) pq('#shGetAll').onclick = () => { for (const k of SKINS) if (!k.price) ownedSkins.add(k.id); saveSkins(); re(); };
    if (pq('#shBuy')) pq('#shBuy').onclick = () => { const k = SKIN_BY_ID[id], S = prog(); if (ownedSkins.has(id)) return; if (S.gems < k.price) { svReact('no', pq('#shBuy')); return; }
      S.buy['tile:' + id] = k.price; saveProg(); ownedSkins.add(id); saveSkins(); toast(`${k.name} tiles added`, 'o'); re(); svReact('buy'); };
  } else if (cat === 'themes') {
    pick('themes', '.skin:not(.arch)', i => { const t = THEMES.find(q => q.id === i); if (t && t.price && !t.ok(fullStats()) && prog().gems < t.price) svReact('no'); });
    if (pq('#shTheme')) pq('#shTheme').onclick = () => { applySkin(shopPick.themes); re(); };
    if (pq('#shBuyTheme')) pq('#shBuyTheme').onclick = () => { const t = THEMES.find(q => q.id === shopPick.themes), S = prog(); if (!t || !t.price) return; if (S.gems < t.price) { svReact('no', pq('#shBuyTheme')); return; }
      S.buy['theme:' + t.id] = t.price; S.own['theme:' + t.id] = 1; saveProg(); applySkin(t.id); re(); svReact('buy'); };
  } else if (cat === 'looks') {
    pick('looks', '.sl-it');
    const l = SHOP_LOOK[shopPick.looks];
    if (pq('#slUse')) pq('#slUse').onclick = () => { store.set('wordfall-shop-look', l.id); dsTry = ''; toast(`${l.name} is your Daily shop now`, 'o'); re(); };
    // Trying a look shows it in the Daily shop: the next tab in the Shop, or the Shop page from Settings.
    if (pq('#slTry')) pq('#slTry').onclick = () => { if (curPage === 'shop') { dsTry = l.id; go('daily'); } else openPage('shop', { cat: 'daily', tryLook: l.id }); };
    if (pq('#slGo')) pq('#slGo').onclick = () => openPage('quests', { node: shopLookNode(l) });
    if (pq('#slCase')) pq('#slCase').onclick = () => { shopPick.daily = 'look:' + l.id; dsTry = ''; if (curPage === 'shop') go('daily'); else openPage('shop', { cat: 'daily' }); };
  } else wireInv(re);
}
function renderShopPage() {
  const fresh = checkIconUnlocks();
  if (pageOpt.cat) { shopCat = pageOpt.cat; pageOpt.cat = null; }
  if (pageOpt.tryLook) { dsTry = pageOpt.tryLook; pageOpt.tryLook = null; }
  setPgHead('Shop', '', '');
  const x = fullStats();
  // Letter tiles are sold in the Daily shop; Your letters puts the ones you own on your letters.
  const cats = [['daily', 'Daily shop', nextDropIn()], ['letters', 'Your letters', ''], ['icons', 'Profile icons', `${[...ownedIcons].filter(id => !ICON_ALIAS[id]).length}/${ICONS.length}`], ['themes', 'Board themes', `${THEMES.filter(t => !t.archived && t.ok(x)).length}/${THEMES.filter(t => !t.archived).length}`], ['looks', 'Shop looks', `${SHOP_LOOKS.filter(shopLookOwn).length}/${SHOP_LOOKS.length}`]];
  if (!cats.some(c => c[0] === shopCat)) shopCat = 'daily';
  let main = '', side = '';
  if (shopCat === 'daily') { main = dsBody(); side = dsSide(); }
  else if (shopCat === 'icons') {
    if (!ICON_BY[shopPick.icons] || ICON_ALIAS[shopPick.icons]) shopPick.icons = 'spark';
    const S = achStats(), pr = i => !ownedIcons.has(i.id) && i.prog ? i.prog(S) : null;
    const bar = p => `<span class="sh-pb"><i style="width:${Math.min(100, Math.max(0, p[0] / p[1] * 100)).toFixed(1)}%"></i></span>`;
    const item = i => { const own = ownedIcons.has(i.id), lk = !own && !!i.ok, p = pr(i);
      return `<button type="button" class="sh-item ic-it${i.id === shopPick.icons ? ' on' : ''}${lk ? ' locked' : ''}" data-id="${i.id}" data-r="${i.r}">${iconHTML(i.id, 'xl' + (lk ? ' lock' : ''))}<b>${i.name}</b>
        <span class="sh-st">${i.id === myIcon ? 'Your icon' : own ? 'Owned' : p ? `${n0(Math.min(p[0], p[1]))} / ${n0(p[1])}` : lk ? 'Locked' : 'Free'}</span>${p ? bar(p) : ''}</button>`; };
    main = `<div class="sh-coll"><b>${ownedIcons.size} of ${ICONS.length} icons collected</b>${bar([ownedIcons.size, ICONS.length])}</div>`
      + Object.keys(RARITY).map(rk => { const L = ICONS.filter(i => i.r === rk);
        return `<h3 class="sh-rh r-${rk}">${RARITY[rk]}<small>${L.filter(i => ownedIcons.has(i.id)).length}/${L.length}</small></h3><div class="sh-grid ic">${L.map(item).join('')}</div>`; }).join('');
    const i = ICON_BY[shopPick.icons], own = ownedIcons.has(i.id), p = pr(i);
    side = `<div class="sh-prev r-${i.r}"><span class="tc-k">Preview</span><div class="sh-me">${iconHTML(i.id, 'xxl' + (!own && i.ok ? ' lock' : ''))}<span class="t-me-n">${net.nick ? esc(net.nick) : 'You'}</span></div>
      <b class="sh-pn">${i.name}<span class="rar">${RARITY[i.r]}</span></b><p class="set-note">${i.ok ? (own ? `Earned: ${esc(i.need)}.` : `Unlock it: ${esc(i.need)}.`) : 'A starter icon, free to pick.'}</p>
      ${p ? `<div class="sh-prog"><span>${n0(Math.min(p[0], p[1]))} / ${n0(p[1])}</span>${bar(p)}</div>` : ''}
      ${i.id === myIcon ? '<p class="set-note ok">✓ This is your icon</p>' : own ? '<button class="btn" id="shUse" type="button">Use as my icon</button>' : i.ok ? '' : '<button class="btn" id="shGetIc" type="button">Get · free</button>'}</div>`;
  } else ({ main, side } = lookCatHTML(shopCat));
  // The stage (the trader's room) stays between renders so their moves carry on; a new look brings its trader in.
  const look = svLook();
  let sv = pq('.sv-root');
  if (!sv || sv.dataset.look !== look.id) {
    svKit(look.id);
    pgBody.innerHTML = `<div class="sv-root" data-look="${look.id}"><header class="sv-bar"><button class="sv-leave" id="svLeave" type="button">‹ Leave</button><div class="sv-bal"></div></header>
      <div class="sv-stage">${dsRoomHTML(look, dsSay(look))}</div><div class="sv-trim" aria-hidden="true"></div><div class="sv-rest"></div></div>`;
    sv = pq('.sv-root'); pq('#svLeave').onclick = svLeave;
    dsPx.look = look.id; dsPx.act = null;
    // Through the door, the trader's entrance is built while it's shut. A look picked here builds it after the page has
    // painted (the room stays dark for that moment), so the click answers at once, and then they come in.
    if (svDoor.busy) dsPx.in0 = performance.now();
    else {
      dsPx.in0 = Infinity; dsPx.wait = true;
      requestAnimationFrame(() => setTimeout(() => {
        dsPx.wait = false;
        try { const cv = pq('.sv-stage canvas'); if (cv) dsPxDraw(cv, performance.now()); } finally { dsPx.in0 = performance.now(); }
      }, 0));
    }
  }
  sv.querySelector('.sv-bal').innerHTML = `<span class="gem-bal" title="Your gems">${GEM_SVG}<b>${n0(prog().gems)}</b></span><span class="gem-bal acc-bal" title="Your accolades to spend">${accIcon()}<b>${n0(accBal())}</b></span>`;
  sv.querySelector('.sv-rest').innerHTML = `<nav class="sv-tabs" aria-label="Shop sections">${cats.map(([id, n, c]) => `<button type="button" data-c="${id}" aria-current="${id === shopCat ? 'true' : 'false'}"><span>${n}</span>${c ? `<small>${c}</small>` : ''}</button>`).join('')}</nav>
    <div class="sv-body${shopCat === 'letters' ? ' wide' : ''}"><div class="sh-main">${main}</div>${side ? `<aside class="sh-side">${side}</aside>` : ''}</div>`;
  pqa('.sv-tabs button').forEach(b => { b.onclick = () => { shopCat = b.dataset.c; renderShopPage(); const nb = pq(`.sv-tabs button[data-c="${b.dataset.c}"]`); if (nb) nb.focus(); }; });
  const pick = (cat, sel) => pqa(sel).forEach(b => { b.onclick = () => { shopPick[cat] = b.dataset.id; renderShopPage(); const nb = pq(`${sel}[data-id="${b.dataset.id}"]`); if (nb) nb.focus(); }; });
  if (shopCat === 'daily') wireDs();
  else if (shopCat === 'icons') {
    pick('icons', '.sh-item');
    const id = shopPick.icons;
    if (pq('#shGetIc')) pq('#shGetIc').onclick = () => { ownedIcons.add(id); saveIcons(); toast(`🛍 ${ICON_BY[id].name} icon added`, 'o'); renderShopPage(); };
    if (pq('#shUse')) pq('#shUse').onclick = () => { setMyIcon(id); renderShopPage(); };
  } else wireLookCat(shopCat, renderShopPage, c => { shopCat = c; renderShopPage(); });
  if (fresh.length) toast(`Unlocked: ${fresh.join(', ')}`, 'o');
  dsPxMount();
}
// Which of your letters wear a skin, for the shop's status line.
function skinUse(id) {
  const n = ABC.filter(ch => (letterSkins[ch] || 'classic') === id).length;
  return n === 26 ? 'On every letter' : n ? `On ${n} letter${n === 1 ? '' : 's'}` : '';
}

