/* ----- website (Supabase) backend ----- */
async function frSbStart() {
  const sb = acct.sb || await supaClient().catch(() => null), me = fr.me;
  if (!sb) { fr.off = "Friends aren't available here."; fr.ready = true; frRender(); return; }
  fr.sb = sb;
  const UUID = /^[0-9a-f-]{36}$/i;
  const load = async () => {
    if (fr.me !== me) return;
    const [L, M] = await Promise.all([
      sb.from('friend_links').select('a,b,status'),
      sb.from('direct_messages').select('id,sender,recipient,body,kind,code,mode,created_at').order('id', { ascending: false }).limit(400),
    ]);
    if (fr.me !== me) return;
    const err = L.error || M.error;
    if (err) { fr.off = syncMissing(err) ? "Friends aren't switched on yet." : "Friends couldn't load right now."; fr.ready = true; frRender(); return; }
    fr.off = '';
    const rel = {};
    for (const x of L.data || []) { const o = x.a === me ? x.b : x.a; if (UUID.test(o)) rel[o] = x.status === 'accepted' ? 'friend' : x.a === me ? 'out' : 'in'; }
    const need = Object.keys(rel).filter(id => !fr.people[id] || !fr.people[id].name);
    if (need.length) { const { data } = await sb.from('profiles').select('id,username,icon').in('id', need.slice(0, 100)); for (const p of data || []) frPerson(p.id, cleanNick(p.username), p.icon); }
    const msgs = {}, inv = [];
    for (const x of (M.data || []).slice().reverse()) {
      const o = x.sender === me ? x.recipient : x.sender, t = Date.parse(x.created_at) || 0;
      if (x.kind === 'invite') { if (x.recipient === me && /^[a-z0-9]{3,6}$/.test(x.code || '')) inv.push({ id: o, code: x.code, v: MODES[x.mode] ? x.mode : 'classic', t }); continue; }
      const b = cleanMsg(x.body); if (b) (msgs[o] = msgs[o] || []).push({ t, b, me: x.sender === me });
    }
    fr.rel = rel; fr.msgs = msgs; fr.inv = inv; fr.ready = true;
    frRender();
  };
  fr.reload = load;
  await load();
  let tm = 0;
  const soon = () => { clearTimeout(tm); tm = setTimeout(load, 250); };
  fr.ch = sb.channel('wordfall-friends-' + me)
    .on('postgres_changes', { event: '*', schema: 'public', table: 'friend_links' }, soon)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'direct_messages' }, soon)
    .subscribe();
  fr.poll = setInterval(() => { if (!document.hidden) load(); }, 45000);
}

