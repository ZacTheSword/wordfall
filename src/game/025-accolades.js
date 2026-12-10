/* ================= Accolades =================
   Website: supabase/accolades.sql keeps every day's board (daily_scores) and pays out (accolade_claim(), which
   works out the place itself). claude.ai: each player's scores doc keeps hist (their daily bests from the last
   two weeks, so a day's board survives `daily` moving on), acc (their total) and accd (the days they've claimed). */
const cleanAcc = v => { const n = Math.floor(+v); return n > 0 && n < 1e7 ? n : 0; };
const dayAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const accdClean = v => { const o = {}, cut = dayAgo(ACC_DAYS + 2); if (v && typeof v === 'object') for (const d of Object.keys(v)) if (DAY_RE.test(d) && d >= cut && cleanAcc(v[d])) o[d] = cleanAcc(v[d]); return o; };
function accKeep(cur, next) {
  const cut = dayAgo(ACC_DAYS), h = cur.hist && typeof cur.hist === 'object' ? cur.hist : {}, hist = {};
  for (const d of Object.keys(h)) if (DAY_RE.test(d) && d >= cut && cleanScore(h[d])) hist[d] = cleanScore(h[d]);
  if (DAY_RE.test(cur.day) && cur.day >= cut && cleanScore(cur.daily)) hist[cur.day] = Math.max(hist[cur.day] || 0, cleanScore(cur.daily));
  if (next.daily) hist[next.day] = Math.max(hist[next.day] || 0, next.daily);
  return { hist, acc: cleanAcc(cur.acc), accd: accdClean(cur.accd) };
}
// A player's best Today's drop on `day`, and where a score places on that day's board (ties share the better place).
const dayScore = (d, day) => Math.max(d.hist ? cleanScore(d.hist[day]) : 0, d.day === day ? d.daily : 0);
function accPlace(day, mine) {
  let place = 1, of = 0;
  for (const d of lb.docs) { const v = dayScore(d, day); if (v > 0) { of++; if (v > mine) place++; } }
  return { place, of: Math.max(1, of) };
}
function accPendLocal() {
  const me = lb.uid ? lb.docs.find(d => d.id === lb.uid) : null;
  if (!me) return [];
  const cut = dayAgo(ACC_DAYS), got = me.accd || {}, days = new Set(Object.keys(me.hist || {}));
  if (me.day && me.daily) days.add(me.day);
  return [...days].filter(d => DAY_RE.test(d) && d >= cut && !got[d]).map(d => {
    const score = dayScore(me, d), p = accPlace(d, score);
    return { day: d, score, place: p.place, of: p.of, amt: accPay(p.place), at: accReadyAt(d) };
  }).filter(x => x.score > 0).sort((a, b) => a.day < b.day ? 1 : -1);
}
const accN = () => acc.pend.filter(x => Date.now() >= x.at).length;
// Called whenever the board changes: claude.ai works the rewards out from the board; the website asks the server
// (at most every few minutes, and straight away when you sign in or out).
function accOnBoard() {
  if (!lb.self) { acc.pend = lb.db && lb.uid ? accPendLocal() : []; acc.loaded = true; accRender(); return; }
  const uid = lb.uid || null;
  if (uid !== acc.uid) { acc.uid = uid; acc.pend = []; acc.at = 0; accRender(); }
  if (uid && Date.now() - acc.at > 180000) { acc.at = Date.now(); accLoad(); }
}
async function accLoad() {
  const sb = await supaClient().catch(() => null);
  if (!sb || !lb.uid) return;
  const uid = lb.uid, { data, error } = await sb.rpc('accolade_pending');
  if (uid !== lb.uid) return;
  acc.loaded = true;
  if (error) { acc.off = /PGRST202|42883/.test(`${error.code}`) || /accolade_pending/.test(`${error.message}`); accRender(); return; }
  acc.off = false;
  acc.pend = (data || []).map(x => ({ day: String(x.day), place: +x.place, of: +x.players, amt: +x.amount, at: Date.parse(x.ready_at) || accReadyAt(String(x.day)) }))
    .filter(x => DAY_RE.test(x.day) && x.place > 0 && x.amt > 0);
  accRender();
}
async function accClaim(day) {
  const it = acc.pend.find(x => x.day === day);
  if (!it || Date.now() < it.at) return "That day's rewards aren't out yet.";
  let n = 0;
  if (lb.self) {
    const sb = await supaClient().catch(() => null);
    if (!sb) return "Can't reach the server right now. Try again soon.";
    const { data, error } = await sb.rpc('accolade_claim', { p_day: day });
    if (error) return (error.message && error.code === 'P0001' ? error.message : "Couldn't claim that. Try again soon.");
    n = +data || 0;
    if (lbReload) lbReload();
    acc.at = 0;
  } else {
    // claude.ai: the place is worked out from the board now, and added to your own scores doc.
    const job = lb.chain.then(async () => {
      const ref = lb.db.doc('scores/' + lb.uid), snap = await ref.get(), cur = snap.exists ? snap.data() || {} : {};
      const accd = accdClean(cur.accd);
      if (accd[day]) return;
      n = accPay(accPlace(day, it.score).place);
      accd[day] = n;
      await ref.set({ ...cur, acc: cleanAcc(cur.acc) + n, accd });
    });
    lb.chain = job.catch(() => {});
    try { await job; } catch (e) { return "Couldn't claim that. Try again soon."; }
  }
  acc.pend = acc.pend.filter(x => x.day !== day);
  if (n) toast(`+${n} accolade${n === 1 ? '' : 's'} for ${fmtDayS(day)}'s drop`, 'o');
  accRender();
  return '';
}
const accLeft = at => { const m = Math.max(1, Math.ceil((at - Date.now()) / 60000)); return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m` : `${m}m`; };
// The Inbox's Rewards: each finished day's drop to claim, and one still finishing in other time zones.
function accRows(list) {
  const today = todayStr(), now = Date.now(), items = acc.pend.filter(x => x.day < today);
  if (!items.length) return 0;
  list.appendChild(frEl('li', 'fr-sec', 'Rewards'));
  for (const x of items) {
    const ready = now >= x.at, li = frEl('li', 'fr-row acc-row' + (ready ? ' unread' : ''));
    const av = frEl('span', 'hc-av acc-av'); av.innerHTML = accIcon();
    const t = frEl('span', 'fr-t');
    t.append(frEl('b', '', `Today's drop · ${fmtDayS(x.day)}`),
      frEl('small', '', ready ? `${ordinal(x.place)} of ${x.of} · ${x.amt} accolade${x.amt === 1 ? '' : 's'}` : `${ordinal(x.place)} of ${x.of} so far · paid out in ${accLeft(x.at)}`));
    const a = frEl('span', 'fr-acts');
    if (ready) a.appendChild(frBtn(`Claim +${x.amt}`, () => accClaim(x.day), true));
    li.append(av, t, a);
    list.appendChild(li);
  }
  return items.length;
}
// One toast when rewards are ready to claim (on the home page, not mid-game).
function accTell() {
  if (!titleShown()) return;
  const fresh = acc.pend.filter(x => Date.now() >= x.at && !acc.told.has(x.day));
  if (!fresh.length) return;
  fresh.forEach(x => acc.told.add(x.day));
  const n = fresh.reduce((t, x) => t + x.amt, 0);
  toast(`${n} accolade${n === 1 ? '' : 's'} from Today's drop to claim · Chat › Inbox`, 'o');
}
function accRender() {
  accTell();
  renderHomeAcc();
  renderChat();
}
setInterval(() => { if (acc.pend.length) accRender(); }, 60000);

// The leaderboard card's tabs: Daily, Accolades and Ranked. The views share one spot, so switching never resizes the card.
// Full leaderboard opens on the same view.
{
  const tabs = [...document.querySelectorAll('.lbr-tabs [role="tab"]')], V = { today: ['hbLbV', "Today's leaderboard"], all: ['hbAccV', 'Accolades'], ranked: ['hbRkV', 'Ranked'] };
  const pick = b => { const v = b.dataset.v; lb.hbView = v; store.set('wordfall-hblb', v);
    tabs.forEach(t => { const on = t === b; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    for (const [k, [id]] of Object.entries(V)) $('#' + id).classList.toggle('off', k !== v);
    setText($('#hbLbH'), V[v][1]); };
  pick(tabs.find(t => t.dataset.v === lb.hbView) || tabs[0]);
  $('#tLb').addEventListener('click', () => { lb.view = lb.hbView; store.set('wordfall-lb', lb.view); }, true);
  tabs.forEach((b, i) => { b.onclick = () => pick(b);
    b.onkeydown = e => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; e.preventDefault(); const nb = tabs[(i + 1) % tabs.length]; pick(nb); nb.focus(); }; });
}

