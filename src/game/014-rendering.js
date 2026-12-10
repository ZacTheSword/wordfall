/* ================= Rendering ================= */
const well = $('#well'), wellBox = well.closest('.wellbox'), swChip = $('#swChip');
const SEASON_WARN_MS = 6000;
const cellEls = [];
// The well's cells, remade when the board size changes (Puzzle Box's box). g8 and --gn size them in CSS.
function rebuildWell() {
  for (const el of cellEls) el.remove();
  cellEls.length = 0;
  for (let i = 0; i < ROWS * COLS; i++) { const d = document.createElement('div'); d.className = 'c'; well.appendChild(d); cellEls.push(d); }
  document.documentElement.classList.toggle('g8', COLS === ROWS);
  document.documentElement.classList.toggle('gz8', COLS === 8 && ROWS === 8);
  document.documentElement.style.setProperty('--gn', COLS);
  meterGeo = null;
}
for (let i = 0; i < ROWS * COLS; i++) { const d = document.createElement('div'); d.className = 'c'; well.appendChild(d); cellEls.push(d); }

function spectateTarget() {
  if (!versusMode() || game.over || game.me.phase !== 'over' || game.koFx) return null;
  const alive = battlers().filter(p => p.alive && p.kind !== 'me');
  if (!alive.length) return null;
  return alive.find(p => p.id === game.spec) || alive.sort((a, b) => b.score - a.score)[0];
}
function drawWellStr(str) {
  str = (typeof str === 'string' ? str : '').slice(0, ROWS * COLS).padEnd(ROWS * COLS, '.');
  for (let i = 0; i < ROWS * COLS; i++) {
    const ch = str[i], el = cellEls[i];
    let cls = 'c', txt = '';
    if (ch === '#') cls = 'c stone';
    else if (/[a-z]/.test(ch)) { cls = 'c tile k-D'; txt = ch; }
    else if (/[A-Z]/.test(ch)) { cls = 'c tile bank'; txt = ch.toLowerCase(); }
    if (el.className !== cls) el.className = cls;
    if (el.textContent !== txt) el.textContent = txt;
    if (el.dataset.o) el.dataset.o = '';
  }
}
const setText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
