/* ----- claude.ai backend ----- */
function frArtStart() {
  const db = lb.db, me = fr.me;
  const slow = setTimeout(() => { if (!fr.ready) { fr.ready = true; frRender(); } }, 10000);
  fr.offs.push(db.doc('social/' + me).onSnapshot(d => { fr.mine = d.exists ? d.data() || {} : {}; frArtCompute(); }, () => {}));
  fr.offs.push(db.collection('social').where('to', 'array-contains', me).onSnapshot(snap => {
    fr.others = snap.docs.filter(d => d.exists && d.id !== me).map(d => ({ id: d.id, x: d.data() || {} }));
    if (!snap.metadata || !snap.metadata.fromCache) { fr.live = true; clearTimeout(slow); }
    frArtCompute();
  }, () => { clearTimeout(slow); fr.off = "Friends couldn't load right now."; fr.ready = true; frRender(); }));
  fr.offs.push(db.doc('dms/' + me).onSnapshot(d => { fr.mineDm = d.exists ? d.data() || {} : {}; frArtMsgs(); }, () => {}));
  fr.offs.push(db.collection('dms').where('to', 'array-contains', me).onSnapshot(snap => {
    fr.othersDm = snap.docs.filter(d => d.exists && d.id !== me).map(d => ({ id: d.id, x: d.data() || {} })); frArtMsgs();
  }, () => {}));
}
// Who's who, from your doc and the docs that mention you. A friend is someone who has you as a friend (or asked
// you) while you have them as a friend (or asked them). Your doc is tidied as answers come in.
function frArtCompute() {
  if (!fr.mine) return;
  const me = fr.me, M = fr.mine, req = new Set(frArr(M.req)), mf = new Set(frArr(M.fr)), no = new Set(frArr(M.no));
  const rel = {}, inv = [], nreq = new Set(req), nfr = new Set(mf), nno = new Set(no), seen = new Set();
  for (const { id, x } of fr.others) {
    seen.add(id);
    frPerson(id, cleanNick(x.name), x.icon);
    const A = frArr(x.fr).includes(me), B = frArr(x.req).includes(me), E = frArr(x.no).includes(me), C = mf.has(id), D = req.has(id);
    if ((A || B) && (C || D)) { rel[id] = 'friend'; nfr.add(id); nreq.delete(id); }
    else if (B && !no.has(id)) rel[id] = 'in';
    else if (D && E) nreq.delete(id);
    if (!B) nno.delete(id);
    const iv = x.inv && typeof x.inv === 'object' ? x.inv[me] : null;
    if (rel[id] === 'friend' && iv && /^[a-z0-9]{3,6}$/.test(iv.c) && Date.now() - +iv.t < INV_FRESH) inv.push({ id, code: iv.c, v: MODES[iv.v] ? iv.v : 'classic', t: +iv.t });
  }
  for (const id of nreq) if (!rel[id]) rel[id] = 'out';
  // Someone you had as a friend who no longer mentions you has unfriended you (once the list is fresh).
  if (fr.live) for (const id of mf) if (!seen.has(id)) nfr.delete(id);
  for (const id of nfr) if (!rel[id] && seen.has(id)) rel[id] = 'friend';
  fr.rel = rel; fr.inv = inv; fr.ready = true;
  const same = (a, b) => a.size === b.size && [...a].every(v => b.has(v));
  if (fr.live && (!same(nreq, req) || !same(nfr, mf) || !same(nno, no))) frArtSave({ req: [...nreq], fr: [...nfr], no: [...nno] });
  frArtMsgs();
}
function frArtMsgs() {
  const me = fr.me, out = {}, mine = fr.mineDm && fr.mineDm.m && typeof fr.mineDm.m === 'object' ? fr.mineDm.m : {};
  const add = (id, list, isMe) => { for (const m of Array.isArray(list) ? list.slice(-DM_KEEP) : []) { const b = cleanMsg(m && m.b), t = Math.floor(+(m && m.t) || 0);
    if (b && t > 0 && t < Date.now() + 60000) (out[id] = out[id] || []).push({ t, b, me: isMe }); } };
  for (const [id, list] of Object.entries(mine)) add(id, list, true);
  for (const { id, x } of fr.othersDm) add(id, x.m && typeof x.m === 'object' ? x.m[me] : null, false);
  for (const id of Object.keys(out)) out[id].sort((a, b) => a.t - b.t);
  fr.msgs = out;
  frRender();
}
// Your own doc: written whole, one write at a time, from the latest copy.
function frArtSave(patch) {
  const run = async () => {
    const ref = lb.db.doc('social/' + fr.me), snap = await ref.get(), cur = snap.exists ? snap.data() || {} : {};
    const nx = { ...cur, ...(typeof patch === 'function' ? patch(cur) : patch), name: net.nick || '', icon: myIcon, at: Date.now() };
    nx.req = frArr(nx.req); nx.fr = frArr(nx.fr); nx.no = frArr(nx.no).slice(-50);
    const inv = {}; for (const [id, v] of Object.entries(nx.inv && typeof nx.inv === 'object' ? nx.inv : {})) if (v && Date.now() - +v.t < INV_FRESH && nx.fr.includes(id)) inv[id] = v;
    nx.inv = inv;
    nx.to = [...new Set([...nx.req, ...nx.fr, ...nx.no, ...Object.keys(inv)])];
    await ref.set(nx);
    fr.mine = nx;
  };
  const p = fr.chain.then(run);
  fr.chain = p.catch(() => {});
  return p;
}
async function frArtSend(id, b) {
  const ref = lb.db.doc('dms/' + fr.me), snap = await ref.get(), cur = snap.exists ? snap.data() || {} : {};
  const m = {}, now = Date.now(), friends = new Set(frFriends());
  for (const [k, list] of Object.entries(cur.m && typeof cur.m === 'object' ? cur.m : {})) if (friends.has(k) && Array.isArray(list)) m[k] = list.slice(-DM_KEEP);
  m[id] = [...(m[id] || []), { t: now, b }].slice(-DM_KEEP);
  const nx = { name: net.nick || '', at: now, m, to: Object.keys(m) };
  await ref.set(nx);
  fr.mineDm = nx; frArtMsgs();
}

