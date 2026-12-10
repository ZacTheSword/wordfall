/* ================= Player level, unlocks and quests ================= */
// The first visit asks how much you've played. New players learn in a guided tutorial at Slow speed and
// unlock the rest through Quests; intermediate players get a short refresher and start with Practice,
// Today's drop and Online; experienced players start with everything. All of it is saved on this device.
var progS = null;
function prog() {
  if (progS) return progS;
  const rd = k => { try { const v = JSON.parse(store.get(k) || 'null'); return v && typeof v === 'object' ? v : null; } catch { return null; } };
  const q = rd('wordfall-quests') || {}, ob = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  let lv = store.get('wordfall-level');
  if (lv === 'mid') { lv = 'pro'; store.set('wordfall-level', lv); }
  if (!['new', 'pro', 'ask'].includes(lv)) {
    // Anyone who has played here before counts as experienced and is never asked. Everyone else is
    // asked ('ask') until they pick a level.
    const runs = rd('wordfall-runs');
    lv = (Array.isArray(runs) && runs.length) || +store.get('wordfall-best') > 0 || store.get('wordfall-tut') ? 'pro' : 'ask';
    store.set('wordfall-level', lv);
  }
  if (lv === 'ask') lv = '';
  progS = { level: lv, tut: !!q.tut, done: ob(q.done), unl: ob(q.unl), own: ob(q.own), st: ob(q.st), earn: questEarn(q),
    fresh: Array.isArray(q.fresh) ? q.fresh.filter(x => typeof x === 'string') : [], buy: questBuy(q),
    // Gems: earned from finished quests, minus everything bought.
    get gems() { return Math.max(0, questEarned(this.done) + Object.values(this.earn).reduce((a, b) => a + (+b || 0), 0) - Object.values(this.buy).reduce((a, b) => a + (+b || 0), 0)); },
    set gems(v) { this.buy.adj = (+this.buy.adj || 0) + (this.gems - Math.floor(+v || 0)); } };
  // Puzzle Box, Bounty, Chaos Carnage and Amnesia became quest unlocks later: a mode you've already played stays open.
  const played = new Set([...(Array.isArray(rd('wordfall-runs')) ? rd('wordfall-runs') : []).map(x => x && x.variant), ...Object.keys(rd('wordfall-modebest') || {})]);
  for (const k of ['puzzle', 'bounty', 'chaos', 'amnesia']) if (played.has(k)) progS.unl[k] = 1;
  return progS;
}
function saveProg() { const S = prog(); store.set('wordfall-quests', JSON.stringify({ tut: S.tut, done: S.done, unl: S.unl, own: S.own, st: S.st, fresh: S.fresh, buy: S.buy, earn: S.earn, gems: S.gems })); }
// Gems earned outside quests (one entry per run, keyed by when it ended): only whole positive numbers count.
function questEarn(q) { const e = {}; if (q && q.earn && typeof q.earn === 'object' && !Array.isArray(q.earn)) for (const [k, v] of Object.entries(q.earn)) if (Number.isFinite(+v) && +v > 0) e[k] = Math.floor(+v); return e; }
function questEarned(done) { return QUESTS.reduce((a, q) => a + (done && done[q.id] && done[q.id] !== 'free' ? q.gems : 0), 0); }
// Purchases, by item. Progress saved before purchases were kept item by item keeps what it had spent.
function questBuy(q) {
  const b = {};
  if (q.buy && typeof q.buy === 'object' && !Array.isArray(q.buy)) { for (const [k, v] of Object.entries(q.buy)) if (Number.isFinite(+v)) b[k] = +v; }
  else if (q.gems != null) { const sp = questEarned(q.done && typeof q.done === 'object' ? q.done : {}) - Math.floor(+q.gems || 0); if (sp > 0) b.legacy = sp; }
  return b;
}
