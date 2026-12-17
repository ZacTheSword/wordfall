/* ================= Input ================= */
function act(a) {
  if (!game || paused || game.over || game.counting) return;
  const B = game.me;
  if (B.phase !== 'play' || !B.cur) return;
  switch (a) {
    case 'left': B.move(-1, 0); break;
    case 'right': B.move(1, 0); break;
    case 'soft': B.softDrop(); break;
    case 'hard': B.hardDrop(); break;
    case 'rot': B.rotate(); break;
    case 'cycle': B.swapLetters(); break;
    case 'hold': B.holdPiece(); break;
    case 'power': usePower(); return;
  }
  if (game.mode === 'online') netPush();
}
const KEY_DEFAULTS = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowDown: 'soft', s: 'soft', ArrowUp: 'rot', w: 'rot', x: 'rot', ' ': 'hard', '1': 'power', f: 'power', z: 'cycle', c: 'hold', Shift: 'hold' };
const KEY_ACTS = [['left', 'Move left'], ['right', 'Move right'], ['soft', 'Soft drop'], ['hard', 'Hard drop'], ['rot', 'Rotate'], ['cycle', 'Swap letters'], ['hold', 'Hold piece'], ['power', 'Use power']];
const KEYMAP = {};
function loadKeys() {
  for (const k of Object.keys(KEYMAP)) delete KEYMAP[k];
  const saved = loadJSON('wordfall-keys', null), acts = new Set(KEY_ACTS.map(a => a[0]));
  const ok = saved && Object.entries(saved).every(([k, a]) => typeof k === 'string' && k.length <= 20 && acts.has(a)) && KEY_ACTS.every(([a]) => Object.values(saved).includes(a));
  Object.assign(KEYMAP, ok ? saved : KEY_DEFAULTS);
}
loadKeys();
const keyName = k => ({ ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', ' ': 'Space' })[k] || (k.length === 1 ? k.toUpperCase() : k);
document.addEventListener('keydown', e => {
  // Typing in a box goes to the box. A box that was hidden when a game took the screen lets go of the keys.
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
    if (e.target.checkVisibility ? e.target.checkVisibility() : e.target.offsetParent) return;
    e.target.blur();
  }
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (openOv && modal.hidden) { if (k === 'Escape') { e.preventDefault(); if (openOv === pgEl && curPage === 'shop') svLeave(); else if (openOv.id !== 'levelPick') closeOv(); else if (prog().level) lvReturn(); } return; }
  if (k === 'm' && !e.repeat) { toggleMusic(); return; }
  if (endFxOn) { e.preventDefault(); return; }
  if (!endEl.hidden && modal.hidden) { if (k === 'Escape') { e.preventDefault(); showMenu(false); } return; }
  if (!modal.hidden) {
    if (titleShown()) { if (k === 'Escape') closeModal(); return; }
    if ((k === 'p' || k === 'Escape') && paused && game && !game.over) { e.preventDefault(); resumeGame(); }
    return;
  }
  if (titleShown()) return;
  if (k === 'p' || k === 'Escape') { e.preventDefault(); pauseGame(); return; }
  if (!KEYMAP[k] && !e.repeat && vsKey(k)) { e.preventDefault(); return; }
  const a = KEYMAP[k];
  if (!a) return;
  e.preventDefault();
  if (e.repeat) return;               // held keys repeat on our own timer (holdTick), not the system's
  act(a);
  if (HOLD_ACTS.has(a) && (a !== 'soft' || settings.softHold)) holdStart(k, a);
});
document.addEventListener('keyup', e => holdEnd(e.key.length === 1 ? e.key.toLowerCase() : e.key));
// Held keys: left, right and soft drop repeat on the game clock instead of the system's key repeat, which waits
// about half a second and then runs at whatever rate the computer is set to. The last direction pressed wins;
// let go of it while still holding the other one and that one takes over.
const HOLD_ACTS = new Set(['left', 'right', 'soft']);
const SOFT_DAS = 220;  // soft drop: a tap moves one row; hold past this and it steps at the Drop speed setting
const held = { keys: new Map(), act: null, t: 0, armed: false };
function holdStart(k, a) { held.keys.delete(k); held.keys.set(k, a); held.act = a; held.t = 0; held.armed = false; }
function holdEnd(k) {
  if (!held.keys.delete(k)) return;
  const a = [...held.keys.values()].pop() || null;
  if (a !== held.act) { held.act = a; held.t = 0; held.armed = false; }
}
function holdClear() { held.keys.clear(); held.act = null; held.t = 0; held.armed = false; }
function holdTick(dt) {
  const a = held.act, B = game && game.me;
  if (!a || !B || B.phase !== 'play' || !B.cur) return;
  const soft = a === 'soft', das = soft ? SOFT_DAS : settings.das, arr = soft ? settings.soft : settings.arr;
  held.t += dt;
  if (!held.armed) { if (held.t < das) return; held.armed = true; held.t = arr; }  // first step lands right on the delay
  if (arr <= 0) {                     // 0: slide to the wall (keeps trying, so it follows gaps as the piece falls)
    const dx = a === 'left' ? -1 : 1;
    let moved = false;
    while (B.move(dx, 0)) moved = true;
    if (moved && game.mode === 'online') netPush();
    return;
  }
  for (let n = 0; held.t >= arr && n < 8; n++) { held.t -= arr; act(a); }
  if (held.t >= arr) held.t = 0;      // a long hitch doesn't bank a burst of moves
}
let repT = null;
const stopRep = () => { clearTimeout(repT); clearInterval(repT); repT = null; };
document.querySelectorAll('#pad button').forEach(b => {
  b.addEventListener('pointerdown', e => {
    e.preventDefault();
    const a = b.dataset.act; act(a); stopRep();
    if (a === 'left' || a === 'right' || (a === 'soft' && settings.softHold)) repT = setTimeout(() => { repT = setInterval(() => act(a), a === 'soft' ? settings.soft : 75); }, a === 'soft' ? SOFT_DAS : 170);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stopRep));
});
// Touch: swipe on the board to move the block a column at a time (down steps it a row), tap to rotate. A swipe keeps
// to one direction and ends with the block it started on, so it can't slide or drop the next one.
let swipe = null;
wellBox.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || !game || e.target.closest('button')) return;
  if (swipe && !e.isPrimary) return;   // one finger at a time (a primary touch means no other finger is down, so that swipe is over)
  swipe = { id: e.pointerId, x: e.clientX, y: e.clientY, at: performance.now(), n: game.me.placed, ax: '' };
});
addEventListener('pointermove', e => {
  if (!swipe || e.pointerId !== swipe.id || !game) return;
  const cell = well.clientWidth / COLS;
  while (game.me.placed === swipe.n) {
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    if (swipe.ax !== 'y' && Math.abs(dx) >= cell && (swipe.ax || Math.abs(dx) >= Math.abs(dy))) { swipe.ax = 'x'; swipe.x += Math.sign(dx) * cell; act(dx < 0 ? 'left' : 'right'); }
    else if (swipe.ax !== 'x' && dy >= cell) { swipe.ax = 'y'; swipe.y += cell; act('soft'); }
    else break;
  }
});
['pointerup', 'pointercancel'].forEach(ev => addEventListener(ev, e => {
  if (!swipe || e.pointerId !== swipe.id) return;
  const s = swipe; swipe = null;
  if (ev === 'pointerup' && !s.ax && game && game.me.placed === s.n && performance.now() - s.at < 300 && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 12) act('rot');
}));
$('#btnMenu').onclick = () => {
  const live = game && !game.over && game.me.phase !== 'over';
  if (live) { confirmQuit(); return; }
  else showMenu(false);
};
$('#btnPause').onclick = () => pauseGame();
window.addEventListener('blur', () => { holdClear(); swipe = null; pauseGame(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { holdClear(); swipe = null; pauseGame(); } });

