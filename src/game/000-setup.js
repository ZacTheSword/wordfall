// The board: 6 wide and 12 tall, except Puzzle Box's square box (8, 12 or 20 across). Every board in a game plays the same mode,
// so the size is set when a board is made (setDims) and read live everywhere else.
let COLS = 6, ROWS = 12;
const $ = s => document.querySelector(s);
// By id, remembered for the game's per-frame updates; looked up again if the element was replaced.
const byIdMemo = new Map();
const byId = id => { let e = byIdMemo.get(id); if (!e || !e.isConnected) { e = document.getElementById(id); if (e) byIdMemo.set(id, e); } return e; };
const DICT = new Set(window.WF_WORDS.split(' '));
// After that, let the 180 KB word string and its script tag go.
try { delete window.WF_WORDS; const w = document.currentScript && document.currentScript.previousElementSibling;
  if (w && w.tagName === 'SCRIPT' && w.textContent.startsWith('window.WF_WORDS=')) w.remove(); } catch {}

