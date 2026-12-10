/* ----- actions (both backends). Each returns '' or a message to show. ----- */
const frFail = e => /slow down/i.test(`${e && e.message}`) ? 'Slow down a little.' : e && e.code === 'not_permitted' ? "Your access can't do that on this page." : "That didn't go through. Try again.";
async function frAct(kind, id, x) {
  const can = frCan();
  if (!can.ok) return can.why;
  if (!id || id === fr.me) return '';
  try {
    if (lb.self) {
      const sb = fr.sb, me = fr.me;
      if (kind === 'ask') {
        if (fr.rel[id] === 'in') return frAct('accept', id);
        const { error } = await sb.from('friend_links').insert({ a: me, b: id });
        if (error && error.code !== '23505') throw error;
      } else if (kind === 'accept') { const { error } = await sb.from('friend_links').update({ status: 'accepted' }).eq('a', id).eq('b', me); if (error) throw error; }
      else if (kind === 'decline') { const { error } = await sb.from('friend_links').delete().eq('a', id).eq('b', me); if (error) throw error; }
      else if (kind === 'cancel') { const { error } = await sb.from('friend_links').delete().eq('a', me).eq('b', id); if (error) throw error; }
      else if (kind === 'unfriend') { const { error } = await sb.from('friend_links').delete().or(`and(a.eq.${me},b.eq.${id}),and(a.eq.${id},b.eq.${me})`); if (error) throw error; }
      else if (kind === 'send') { const { error } = await sb.from('direct_messages').insert({ sender: me, recipient: id, body: x }); if (error) throw error; }
      else if (kind === 'invite') { const { error } = await sb.from('direct_messages').insert({ sender: me, recipient: id, body: 'Join my match', kind: 'invite', code: x.code, mode: x.v }); if (error) throw error; }
      if (fr.reload) fr.reload();
    } else {
      const del = (a, v) => frArr(a).filter(q => q !== v);
      if (kind === 'ask') await frArtSave(c => fr.rel[id] === 'in' ? { fr: [...frArr(c.fr), id], no: del(c.no, id) } : { req: [...new Set([...frArr(c.req), id])], no: del(c.no, id) });
      else if (kind === 'accept') await frArtSave(c => ({ fr: [...new Set([...frArr(c.fr), id])], no: del(c.no, id) }));
      else if (kind === 'decline') await frArtSave(c => ({ no: [...new Set([...frArr(c.no), id])], fr: del(c.fr, id) }));
      else if (kind === 'cancel') await frArtSave(c => ({ req: del(c.req, id) }));
      else if (kind === 'unfriend') await frArtSave(c => { const inv = { ...(c.inv || {}) }; delete inv[id]; return { fr: del(c.fr, id), req: del(c.req, id), inv }; });
      else if (kind === 'send') await frArtSend(id, x);
      else if (kind === 'invite') await frArtSave(c => ({ inv: { ...(c.inv && typeof c.inv === 'object' ? c.inv : {}), [id]: { c: x.code, v: x.v, t: Date.now() } } }));
    }
    if (kind === 'ask') fr.rel[id] = fr.rel[id] === 'in' ? 'friend' : 'out';
    else if (kind === 'accept') fr.rel[id] = 'friend';
    else if (kind === 'decline' || kind === 'cancel' || kind === 'unfriend') { delete fr.rel[id]; if (fr.thread === id) fr.thread = null; }
    frRender();
    return '';
  } catch (e) { return frFail(e); }
}
// The Versus card's list, and its Invite button (the room is already open).
function friendsToInvite() { return frCan().ok ? frFriends().map(id => ({ id, name: frName(id), icon: frIcon(id), sent: Date.now() - (fr.sent[id] || 0) < INV_FRESH })) : []; }
async function friendInvite(id) {
  if (!net.r) return 'Open a room first.';
  const err = await frAct('invite', id, { code: net.code, v: variant });
  if (!err) fr.sent[id] = Date.now();
  return err;
}
async function frJoin(v) {
  fr.gone[v.id + ':' + v.t] = 1; store.set('wordfall-fr-gone', JSON.stringify(fr.gone));
  chatOpen(false);
  if (net.r && net.code === v.code) { setPlayTab('bot'); return; }
  if (net.r) await leaveRoom();
  setPlayTab('bot');
  if (await roomOpen(v.code)) vrNote(`You joined ${frName(v.id)}'s room.`);
}

