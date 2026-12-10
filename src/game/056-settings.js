/* ================= Settings ================= */
let keyCap = null, kbMsg = '';
function drawKeys() {
  const box = $('#setKeys');
  if (!box) return;
  box.innerHTML = KEY_ACTS.map(([a, name]) => {
    const keys = Object.keys(KEYMAP).filter(k => KEYMAP[k] === a);
    const adding = keyCap && keyCap.act === a && keyCap.old == null;
    return `<div class="kb-row"><span class="kb-n">${name}</span><span class="kb-keys">${keys.map(k => {
      const cap = keyCap && keyCap.old === k;
      return `<span class="kb-chip${cap ? ' cap' : ''}"><button type="button" class="kb-k" data-a="${a}" data-k="${esc(k)}" title="Change">${cap ? 'Press a key…' : esc(keyName(k))}</button><button type="button" class="kb-x" data-k="${esc(k)}" aria-label="Remove ${esc(keyName(k))} from ${name}">×</button></span>`;
    }).join('')}${keys.length < 3 ? `<button type="button" class="kb-add${adding ? ' cap' : ''}" data-a="${a}" aria-label="Add a key for ${name}">${adding ? 'Press a key…' : '+'}</button>` : ''}</span></div>`;
  }).join('');
  setText($('#kbMsg'), kbMsg);
  box.querySelectorAll('.kb-k').forEach(b => { b.onclick = () => { keyCap = { act: b.dataset.a, old: b.dataset.k }; kbMsg = 'Press the new key, or Esc to cancel.'; drawKeys(); }; });
  box.querySelectorAll('.kb-add').forEach(b => { b.onclick = () => { keyCap = { act: b.dataset.a, old: null }; kbMsg = 'Press the new key, or Esc to cancel.'; drawKeys(); }; });
  box.querySelectorAll('.kb-x').forEach(b => { b.onclick = () => {
    const k = b.dataset.k, a = KEYMAP[k];
    if (Object.values(KEYMAP).filter(v => v === a).length <= 1) { kbMsg = 'Each action needs at least one key.'; drawKeys(); return; }
    delete KEYMAP[k]; saveKeys(); kbMsg = ''; drawKeys();
  }; });
}
const saveKeys = () => store.set('wordfall-keys', JSON.stringify(KEYMAP));
addEventListener('keydown', e => {
  if (!keyCap) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === 'Escape') { keyCap = null; kbMsg = ''; drawKeys(); return; }
  if (['Tab', 'Enter', 'Meta', 'Control', 'Alt', 'AltGraph', 'CapsLock', 'Dead', 'Unidentified', 'ContextMenu', 'OS'].includes(k)) { kbMsg = `${k} can't be used. Try another key.`; drawKeys(); return; }
  if (k === 'p' || k === 'm') { kbMsg = 'P pauses and M mutes the music, so they stay as they are.'; drawKeys(); return; }
  const was = KEYMAP[k], act = keyCap.act, old = keyCap.old;
  const actName = a => KEY_ACTS.find(x => x[0] === a)[1];
  kbMsg = '';
  if (was && was !== act) {
    const onlyKey = Object.values(KEYMAP).filter(v => v === was).length <= 1;
    if (onlyKey && old == null) { kbMsg = `${keyName(k)} is the only key for ${actName(was)}. Give that a different key first.`; drawKeys(); return; }
    if (onlyKey) { KEYMAP[old] = was; kbMsg = `Swapped: ${keyName(old)} is now ${actName(was)}.`; }
    else { if (old != null) delete KEYMAP[old]; kbMsg = `${keyName(k)} moved from ${actName(was)}.`; }
  } else if (old != null && old !== k) delete KEYMAP[old];
  KEYMAP[k] = act;
  keyCap = null; saveKeys(); drawKeys();
}, true);

