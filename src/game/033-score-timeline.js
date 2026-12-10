/* ---------- Score timeline (History and results) ---------- */
const TLG = { W: 480, H: 196, L: 36, R: 56, T: 12, B: 34 };
// Versus: two or more players. Solo (tl.solo): your line, plus your best run or today's top 3.
function tlOk(r) { const tl = r && r.tl; return !!(tl && Array.isArray(tl.t) && tl.t.length > 1 && Array.isArray(tl.p) && tl.p.length > (tl.solo ? 0 : 1) && tl.p.some(p => p && p.k === 'me' && Array.isArray(p.s))); }
// Values carried forward, so a knocked-out player keeps their final score.
function tlFill(s, n) { const o = []; let v = 0; for (let i = 0; i < n; i++) { if (s[i] != null) v = +s[i] || 0; o.push(v); } return o; }
// A score line read at time t (straight between samples); null once that run had ended.
function tlAt(t, ts, ss) {
  const n = ts.length; if (!n || t > ts[n - 1] + 0.05) return null;
  if (t <= ts[0]) return Math.round(+ss[0] || 0);
  let j = 1; while (j < n - 1 && ts[j] < t) j++;
  const a = ts[j - 1], b = ts[j], q = b > a ? Math.max(0, Math.min(1, (t - a) / (b - a))) : 1;
  return Math.round(ss[j - 1] + (ss[j] - ss[j - 1]) * q);
}
// A line from someone else's data: kept only if it's well formed.
function cleanTl(x) {
  if (!x || typeof x !== 'object' || !Array.isArray(x.t) || !Array.isArray(x.s)) return null;
  const n = Math.min(x.t.length, x.s.length, 200); if (n < 2) return null;
  const t = [], s = []; let lt = -1;
  for (let i = 0; i < n; i++) { const a = +x.t[i], b = Math.floor(+x.s[i]); if (!(a >= lt && a < 36000) || !(b >= 0 && b < 1e8)) return null; lt = a; t.push(Math.round(a * 10) / 10); s.push(b); }
  return { day: DAY_RE.test(x.day) ? x.day : '', t, s };
}
// Your line from a saved run, cut where that run ended.
function tlMine(r) {
  if (!tlOk(r)) return null;
  const tl = r.tl, me = tl.p.find(p => p.k === 'me'); let j = me.s.length - 1; while (j > 0 && me.s[j] == null) j--;
  return j < 1 ? null : { t: tl.t.slice(0, j + 1), s: tlFill(me.s, j + 1) };
}
// Your Today's drop line as posted with your score: at most 60 points.
function tlShort(mine) {
  if (!mine || !game) return null;
  const t = mine.t, s = tlFill(mine.p[0].s, t.length); let keep = t.map((_, i) => i);
  if (keep.length > 60) { const st = (keep.length - 1) / 59; keep = [...new Set([...Array(60)].map((_, j) => Math.round(j * st)))]; }
  return { day: game.day || todayStr(), t: keep.map(i => t[i]), s: keep.map(i => s[i]) };
}
// Who a solo run is measured against. Today's drop: the top 3 on today's board (not you).
// Otherwise, or when nobody else has played today: your best earlier run of the same kind.
function soloRivals() {
  const out = { list: [], today: null };
  if (!game || versusMode()) return out;
  if (game.ch) { out.list = [{ n: game.ch.n, k: 'ch', slot: 1, v: game.ch.sc, c: game.ch.tl }]; return out; }
  if (game.mode === 'daily' && lb.docs.length) {
    const day = game.day, rows = lb.docs.filter(d => d.day === day && d.daily > 0).sort((a, b) => b.daily - a.daily);
    const oth = rows.filter(d => d.id !== lb.uid), sc = game.me.score;
    out.today = { rank: 1 + oth.filter(d => d.daily > sc).length, of: oth.length + 1 };
    out.list = rows.map((d, k) => ({ d, rank: k + 1 })).filter(x => x.d.id !== lb.uid).slice(0, 3)
      .map(({ d, rank }, j) => ({ id: d.id, n: `#${rank} ${d.name || 'Player'}`, k: 'top', rank, slot: j + 1, v: d.daily, c: d.dtl && d.dtl.day === day ? d.dtl : null }));
    if (out.list.length) return out;
  }
  const same = getRuns().filter(x => x.mode === game.mode && (x.variant || 'classic') === game.variant && !x.quit && +x.score > 0
    && (game.mode !== 'daily' || (x.day || dayOf(x.at)) === game.day));
  const best = same.reduce((a, x) => !a || +x.score > +a.score ? x : a, null);
  if (best) out.list = [{ n: game.mode === 'daily' ? 'Your best today' : 'Your best', k: 'pb', slot: 1, v: +best.score, c: tlMine(best) }];
  return out;
}
// Your line and your rivals' lines on one shared clock. Rivals with no saved line become a
// flat line at their final score.
function soloTl(mine, R) {
  if (!mine || !mine.p || !mine.p[0]) return undefined;
  const list = (R && R.list) || [], me = { t: mine.t, s: tlFill(mine.p[0].s, mine.t.length) };
  const curves = list.filter(x => x.c), r1 = v => Math.round(v * 10) / 10;
  const all = [me, ...curves.map(x => x.c)], ends = all.map(c => r1(c.t[c.t.length - 1]));
  let grid = [...new Set(all.flatMap(c => c.t.map(r1)))].sort((a, b) => a - b);
  if (grid.length > 120) { const st = (grid.length - 1) / 119; grid = [...new Set([...Array(120)].map((_, j) => grid[Math.round(j * st)]).concat(ends))].sort((a, b) => a - b); }
  const T = grid[grid.length - 1];
  const ser = (c, n, k, extra = {}) => { const e = r1(c.t[c.t.length - 1]); return { n, k, ...extra, out: e < T - 0.5 ? e : null, s: grid.map(t => tlAt(t, c.t, c.s)) }; };
  const out = { solo: list.some(x => x.k === 'top') ? 'top' : list.some(x => x.k === 'ch') ? 'ch' : list.length ? 'pb' : 'me', t: grid, hits: (mine.hits || []).slice(0, 200),
    p: [ser(me, 'You', 'me'), ...curves.map(x => ser(x.c, x.n, x.k, { slot: x.slot }))],
    goals: list.filter(x => !x.c).map(x => ({ n: x.n, k: x.k, slot: x.slot, v: x.v })) };
  if (R && R.today) out.today = R.today;
  return out;
}
// On the hosted copy the top 3's lines are fetched once the run ends, then the chart redraws.
async function lbDailyTls(ids) {
  if (!ids.length || !lb.self || lb.noDtl) return {};
  const sb = await supaClient(); if (!sb) return {};
  const { data, error } = await sb.from('scores').select('user_id,day,daily_tl').in('user_id', ids);
  if (error) { if (dtlMissing(error)) lb.noDtl = true; return {}; }
  const out = {}; for (const x of data || []) { const c = cleanTl(x.daily_tl); if (c) out[x.user_id] = { ...c, day: String(x.day || '') }; }
  return out;
}
function saveRun(e) { const runs = getRuns(), k = runs.findIndex(x => x.at === e.at); if (k >= 0) { runs[k] = e; store.set(RUNS_KEY, JSON.stringify(runs)); } }
function tlTopFill(rec, mine, R) {
  const need = R.list.filter(x => x.k === 'top' && !x.c && x.id);
  if (!need.length || !lb.self) return;
  lbDailyTls(need.map(x => x.id)).then(map => {
    let got = false;
    const list = R.list.map(x => { const c = !x.c && map[x.id]; if (c && c.day === game.day) { got = true; return { ...x, c }; } return x; });
    if (!got) return;
    rec.tl = soloTl(mine, { ...R, list }); saveRun(rec);
    if (endCtx && endCtx.rec === rec && endTab === 'run') renderEndBody();
  }).catch(() => {});
}
function tlInfo(r) {
  const tl = r.tl, n = tl.t.length, ps = tl.p.filter(p => p && Array.isArray(p.s)), solo = tl.solo || '';
  const mi = ps.findIndex(p => p.k === 'me'), me = ps[mi];
  const full = ps.map(p => tlFill(p.s, n)), fin = full.map(f => f[n - 1]);
  const others = ps.map((_, i) => i).filter(i => i !== mi);
  const goals = solo && Array.isArray(tl.goals) ? tl.goals.filter(g => g && +g.v > 0).map(g => ({ n: String(g.n || ''), k: g.k, slot: Math.min(3, Math.max(1, +g.slot || 1)), v: +g.v })) : [];
  const place = mi + 1;
  // The rival: the winner, or the runner-up when you won. Solo: your best run, or today's #1.
  const rv = solo ? (others.length ? others[0] : -1) : mi === 0 ? others[0] : 0;
  const diff = others.length ? full[mi].map((v, i) => v - Math.max(...others.map(j => full[j][i]))) : [];
  let state = 0, changes = 0, best = 0, worst = 0; const leads = [];
  diff.forEach((d, i) => { best = Math.max(best, d); worst = Math.min(worst, d); const st = Math.sign(d);
    if (st && st !== state) { if (state) { changes++; if (st > 0) leads.push(i); } state = st; } });
  const tops = [...others.map(j => fin[j]), ...goals.map(g => g.v)];
  let end = n - 1; while (end > 0 && me.s[end] == null) end--;
  return { tl, n, ps, mi, me, full, fin, others, rv, place, changes, best, worst, leads, solo, goals,
    margin: tops.length ? fin[mi] - Math.max(...tops) : 0, myEnd: tl.t[end] };
}
// The most you scored in any 30 seconds of the run.
function tlBest30(i) {
  const t = i.tl.t, s = i.full[i.mi]; let best = 0;
  for (let a = 0; a < t.length && t[a] <= i.myEnd; a++) {
    const tb = Math.min(i.myEnd, t[a] + 30); let b = a; while (b + 1 < t.length && t[b + 1] <= tb + 0.05) b++;
    best = Math.max(best, s[b] - s[a]);
  }
  return best;
}
function tlNice(v) { const p = 10 ** Math.floor(Math.log10(Math.max(1, v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
const tlK = v => v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0).replace(/\.0$/, '') + 'k' : String(v);
const tlSec = s => fmtUp((+s || 0) * 1000);
function tlResult(r, i) {
  if (!tlOk(r)) return r.place ? `<i class="tl-pill">#${+r.place}/${+r.players}</i>` : '';
  i = i || tlInfo(r);
  const draw = i.margin === 0;
  if (r.quit) return '<i class="tl-pill">Left early</i>';
  if (i.ps.length === 2) return draw ? '<i class="tl-pill">Draw</i>' : i.place === 1 ? `<i class="tl-pill win">Won by ${n0(i.margin)}</i>` : `<i class="tl-pill loss">Lost by ${n0(-i.margin)}</i>`;
  return i.place === 1 ? `<i class="tl-pill win">Won · 1st of ${i.ps.length}</i>` : `<i class="tl-pill">${i.place === 2 ? '2nd' : i.place === 3 ? '3rd' : i.place + 'th'} of ${i.ps.length}</i>`;
}
const tlVs = r => tlOk(r) && !r.tl.solo && r.tl.p.length === 2 ? ' vs ' + r.tl.p.find(p => p.k !== 'me').n : '';
function tlSpark(r) {
  if (!tlOk(r)) return '';
  const i = tlInfo(r), w = 64, h = 22, T = Math.max(1, i.tl.t[i.n - 1]), mx = Math.max(1, ...i.fin, ...i.full.map(f => Math.max(...f)), ...i.goals.map(g => g.v));
  const pts = k => i.full[k].map((v, j) => `${(1 + i.tl.t[j] / T * (w - 2)).toFixed(1)},${(h - 1 - v / mx * (h - 2)).toFixed(1)}`).join(' ');
  return `<svg class="tl-spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${i.rv >= 0 ? `<polyline points="${pts(i.rv)}" style="stroke:var(--bad)" stroke-width="1.4" stroke-dasharray="3 2"/>` : ''}<polyline points="${pts(i.mi)}" style="stroke:var(--bank)" stroke-width="2"/></svg>`;
}
function tlHTML(r) {
  if (!tlOk(r)) return '';
  const i = tlInfo(r), { W, H, L, R, T: TP, B } = TLG, tl = i.tl, solo = !!i.solo;
  const T = Math.max(1, tl.t[i.n - 1]), raw = Math.max(1, ...i.full.map(f => Math.max(...f)), ...i.goals.map(g => g.v));
  const step = tlNice(raw / 3), ymax = Math.ceil(raw / step) * step;
  const X = t => L + t / T * (W - L - R), Y = v => H - B - v / ymax * (H - B - TP);
  const duel = !solo && i.ps.length === 2;
  const slotOf = k => Math.min(3, Math.max(1, +i.ps[k].slot || 1));
  const cls = k => k === i.mi ? 'tl-me' : solo ? 'tl-c' + slotOf(k) : k === i.rv ? 'tl-rv' : 'tl-ot';
  const grid = []; for (let v = 0; v <= ymax + 0.5; v += step) grid.push(`<line class="${v ? 'tl-gl' : 'tl-base'}" x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text class="tl-ax" x="${L - 6}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${tlK(v)}</text>`);
  const tstep = T <= 75 ? 15 : T <= 150 ? 30 : 60, xt = [];
  for (let t = 0; t <= T + 0.5; t += tstep) if (T - t > tstep * 0.4 || t === 0) xt.push(t);
  xt.push(T);
  const xticks = xt.map((t, j) => `<text class="tl-ax" x="${X(t).toFixed(1)}" y="${H - B + 16}" text-anchor="${j === 0 ? 'start' : j === xt.length - 1 ? 'end' : 'middle'}">${tlSec(t)}</text>`).join('');
  // Draw others first, then the rival, then you on top.
  const order = solo ? i.others.slice().reverse().concat([i.mi]) : i.ps.map((_, k) => k).filter(k => k !== i.mi && k !== i.rv).concat([i.rv, i.mi]);
  const line = k => { const p = i.ps[k], pts = []; p.s.forEach((v, j) => { if (v != null) pts.push(`${X(tl.t[j]).toFixed(1)},${Y(v).toFixed(1)}`); });
    return pts.length > 1 ? `<polyline class="tl-s ${cls(k)}" data-k="${k}" points="${pts.join(' ')}"/>` : ''; };
  const kos = i.ps.map((p, k) => { if (p.out == null || !(+p.out < T - 0.5)) return '';
    let j = p.s.length - 1; while (j > 0 && p.s[j] == null) j--; const x = X(tl.t[j]), y = Y(+p.s[j] || 0);
    return `<path class="tl-ko" data-k="${k}" d="M${(x - 4).toFixed(1)} ${(y - 4).toFixed(1)}l8 8M${(x + 4).toFixed(1)} ${(y - 4).toFixed(1)}l-8 8"/>`; }).join('');
  const leads = i.leads.map(j => `<circle class="tl-lead" cx="${X(tl.t[j]).toFixed(1)}" cy="${Y(i.full[i.mi][j]).toFixed(1)}" r="4.5"/>`).join('');
  const hits = (Array.isArray(tl.hits) ? tl.hits : []).filter(h => +h >= 0 && +h <= T).map(h => `<path class="tl-hit" d="M${(X(+h) - 4).toFixed(1)} ${H - B - 1}l4 -7l4 7z"/>`).join('');
  // Solo rivals without a saved line: a dotted line at their final score.
  const goals = i.goals.map(g => `<line class="tl-goal tl-c${g.slot}" x1="${L}" x2="${W - R}" y1="${Y(g.v).toFixed(1)}" y2="${Y(g.v).toFixed(1)}"/>`).join('');
  // End labels, nudged apart so they never overlap.
  const labs = [{ y: Y(i.fin[i.mi]), t: n0(i.fin[i.mi]), c: 'me' }];
  if (solo) { i.others.forEach(k => labs.push({ y: Y(i.fin[k]), t: n0(i.fin[k]), c: 'c' + slotOf(k) })); i.goals.forEach(g => labs.push({ y: Y(g.v), t: n0(g.v), c: 'c' + g.slot })); }
  else labs.push({ y: Y(i.fin[i.rv]), t: n0(i.fin[i.rv]), c: '' });
  labs.forEach(l => { l.y += 4; }); labs.sort((a, b) => a.y - b.y);
  for (let k = 1; k < labs.length; k++) labs[k].y = Math.max(labs[k].y, labs[k - 1].y + 13);
  const low = labs[labs.length - 1].y - (H - B + 4); if (low > 0) labs.forEach(l => { l.y -= low; });
  const ends = labs.map(l => `<text class="tl-end ${l.c}" x="${W - R + 6}" y="${l.y.toFixed(1)}">${l.t}</text>`).join('');
  const data = { t: tl.t, s: i.full, n: i.ps.map(p => p.n), me: i.mi, T, ymax, out: i.ps.map(p => p.out == null ? null : +p.out) };
  const rvName = i.rv >= 0 ? esc(i.ps[i.rv].n) : '', name = k => esc(i.ps[k].n) + (i.ps[k].k === 'bot' || i.ps[k].k === 'rbot' ? ' · bot' : '');
  const KO = '<svg width="10" height="10" aria-hidden="true"><path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" stroke-width="1.8"/></svg>';
  const marks = `${i.leads.length ? '<span><svg width="11" height="11" aria-hidden="true"><circle cx="5.5" cy="5.5" r="4" fill="none" stroke="var(--bank)" stroke-width="1.8"/></svg>You take the lead</span>' : ''}
    ${hits ? `<span><svg width="10" height="10" aria-hidden="true"><path d="M5 1L9 9H1z" fill="var(--muted)"/></svg>${solo ? 'Hazard' : 'Attack on you'}</span>` : ''}
    ${kos ? `<span>${KO}${solo ? 'Run ended' : 'Knocked out'}</span>` : ''}`;
  const rivals = solo ? [...i.others.map(k => ({ slot: slotOf(k), n: i.ps[k].n, flat: false })), ...i.goals.map(g => ({ slot: g.slot, n: g.n, flat: true }))].sort((a, b) => a.slot - b.slot) : [];
  const key = solo ? `<div class="tl-key"><span><i class="me"></i>${rivals.length ? 'This run' : 'You'}</span>${rivals.map(x => `<span><i class="c${x.slot}${x.flat ? ' flat' : ''}"></i>${esc(x.n)}${x.flat ? ' <small>(final score)</small>' : ''}</span>`).join('')}${marks}</div>`
    : `<div class="tl-key"><span><i class="me"></i>You</span><span><i class="rv"></i>${rvName}${duel ? '' : i.place === 1 ? ' (2nd)' : ' (winner)'}</span>${duel ? '' : '<span><i class="ot"></i>Others</span>'}${marks}</div>`;
  const label = solo ? `Score over time: you finished with ${n0(i.fin[i.mi])}${rivals.length ? `, against ${rivals.map(x => esc(x.n)).join(', ')}` : ''}.`
    : `Score over time: you finished with ${n0(i.fin[i.mi])}, ${rvName} with ${n0(i.fin[i.rv])}.`;
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + n0(Math.abs(v));
  // Solo: the tiles and the pill say how the run measured up.
  let pill = solo ? '' : tlResult(r, i), tiles = '';
  if (solo) {
    const ppm = i.myEnd >= 5 ? n0(Math.round(i.fin[i.mi] / (i.myEnd / 60))) : '–';
    if (i.solo === 'top') {
      const td = tl.today || {}, vals = [...i.others.map(k => i.fin[k]), ...i.goals.map(g => g.v)];
      tiles = rsTile('Would rank', td.rank ? '#' + td.rank : '–', td.of ? `of ${td.of} today` : '') + rsTile('Vs the top', sgn(i.margin), 'against #1 today')
        + rsTile('Top runs beaten', `${vals.filter(v => i.fin[i.mi] > v).length} of ${vals.length}`) + rsTile('Points a minute', ppm);
      pill = td.rank === 1 ? '<i class="tl-pill win">Top score today</i>' : td.rank ? `<i class="tl-pill">#${td.rank} today</i>` : '';
    } else if (i.solo === 'ch') {
      const who = esc((i.goals[0] || (i.others[0] != null ? i.ps[i.others[0]] : null) || { n: 'them' }).n);
      tiles = rsTile('Vs ' + who, sgn(i.margin), 'final score') + rsTile('Biggest lead', i.others.length && i.best > 0 ? '+' + n0(i.best) : '–')
        + rsTile('Furthest behind', i.others.length && i.worst < 0 ? '−' + n0(-i.worst) : '–') + rsTile('Points a minute', ppm);
      pill = i.margin > 0 ? `<i class="tl-pill win">Beat ${who} by ${n0(i.margin)}</i>` : i.margin < 0 ? `<i class="tl-pill">${n0(-i.margin)} short of ${who}</i>` : `<i class="tl-pill">Tied with ${who}</i>`;
    } else if (i.solo === 'pb') {
      tiles = rsTile('Vs your best', sgn(i.margin), 'final score') + rsTile('Biggest lead', i.others.length && i.best > 0 ? '+' + n0(i.best) : '–')
        + rsTile('Furthest behind', i.others.length && i.worst < 0 ? '−' + n0(-i.worst) : '–') + rsTile('Points a minute', ppm);
      pill = i.margin > 0 ? `<i class="tl-pill win">Beat your best by ${n0(i.margin)}</i>` : i.margin < 0 ? `<i class="tl-pill">${n0(-i.margin)} off your best</i>` : '<i class="tl-pill">Tied your best</i>';
    } else {
      const b30 = tlBest30(i);
      tiles = rsTile('Points a minute', ppm) + rsTile('Best 30 seconds', b30 ? '+' + n0(b30) : '–') + rsTile('Hazards', (tl.hits || []).length, 'dropped on you') + rsTile('Played', tlSec(i.myEnd));
    }
  } else tiles = rsTile('Final margin', sgn(i.margin), duel ? 'at the end' : i.place === 1 ? 'over 2nd place' : 'behind the winner') + rsTile('Biggest lead', i.best > 0 ? '+' + n0(i.best) : '–') + rsTile('Furthest behind', i.worst < 0 ? '−' + n0(-i.worst) : '–') + rsTile('Lead changes', i.changes);
  const rows = duel || solo ? '' : `<div class="tl-rows">${i.ps.map((p, k) => `<button type="button" class="tl-row${k === i.mi ? ' me' : ''}" data-k="${k}" aria-pressed="false"><span>${k + 1}</span><span>${k === i.mi ? 'You' : name(k)}${p.out != null && +p.out < T - 0.5 ? ` <small>· out at ${tlSec(p.out)}</small>` : ''}</span><b>${n0(i.fin[k])}</b></button>`).join('')}</div><div class="tl-note">Tap a player to pick out their line.</div>`;
  return `<div class="tl-box${solo ? ' solo' : ''}">
    <div class="tl-hd"><b>Score over time</b>${pill}</div>${key}
    <div class="tl-plot" data-tl="${esc(JSON.stringify(data))}">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${grid.join('')}${xticks}${hits}${goals}${order.map(line).join('')}${kos}${leads}${ends}<line class="tl-cur" x1="0" x2="0" y1="${TP}" y2="${H - B}" visibility="hidden"/></svg>
      <div class="tl-tip" hidden></div>
    </div>
    <div class="rs-grid">${tiles}</div>
    ${rows}
  </div>`;
}
// One set of listeners serves every timeline on the page: hover/tap to inspect, rows to highlight.
let tlLast = null;
function tlHover(e) {
  const plot = e.target && e.target.closest ? e.target.closest('.tl-plot') : null;
  if (tlLast && tlLast !== plot) { tlLast.querySelector('.tl-tip').hidden = true; tlLast.querySelector('.tl-cur').setAttribute('visibility', 'hidden'); tlLast = null; }
  if (!plot) return;
  let d; try { d = JSON.parse(plot.dataset.tl); } catch { return; }
  const svg = plot.querySelector('svg'), rc = svg.getBoundingClientRect(), { W, L, R } = TLG;
  const vx = (e.clientX - rc.left) / rc.width * W, t = Math.max(0, Math.min(1, (vx - L) / (W - L - R))) * d.T;
  let j = 0; d.t.forEach((x, k) => { if (Math.abs(x - t) < Math.abs(d.t[j] - t)) j = k; });
  const x = L + d.t[j] / d.T * (W - L - R), cur = plot.querySelector('.tl-cur'), tip = plot.querySelector('.tl-tip');
  cur.setAttribute('x1', x); cur.setAttribute('x2', x); cur.setAttribute('visibility', 'visible');
  const live = d.s.map((s, k) => ({ k, v: s[j], out: d.out[k] != null && d.out[k] < d.t[j] })).sort((a, b) => b.v - a.v);
  const show = live.slice(0, 3); if (!show.some(o => o.k === d.me)) show.push(live.find(o => o.k === d.me));
  tip.innerHTML = `<small>${tlSec(d.t[j])}</small>` + show.map(o => `<span class="${o.k === d.me ? 'me' : ''}">${o.k === d.me ? 'You' : esc(d.n[o.k])} ${n0(o.v)}${o.out ? ' · out' : ''}</span>`).join('<br>');
  tip.hidden = false;
  const pct = x / W * 100; tip.style.left = Math.max(14, Math.min(86, pct)) + '%';
  tlLast = plot;
}
document.addEventListener('pointermove', tlHover, { passive: true });
document.addEventListener('pointerdown', tlHover, { passive: true });
document.addEventListener('click', e => {
  const row = e.target && e.target.closest ? e.target.closest('.tl-row') : null;
  if (!row) return;
  const box = row.closest('.tl-box'), plot = box.querySelector('.tl-plot'), on = row.getAttribute('aria-pressed') !== 'true';
  box.querySelectorAll('.tl-row').forEach(o => o.setAttribute('aria-pressed', String(on && o === row)));
  plot.classList.toggle('pick', on);
  plot.querySelectorAll('[data-k]').forEach(el => el.classList.toggle('hl', on && el.dataset.k === row.dataset.k));
});
// The small copy-seed button on a run: copies the code that plays the same run again.
function seedBtn(r, cls = 'seedbtn') {
  const code = seedCode(r); if (!code) return '';
  const md = MODES[r.variant] ? MODES[r.variant].name : 'Classic';
  return `<button type="button" class="${cls}" data-seed="${esc(code)}" title="Copy this seed. Paste it into the seed box with ${esc(md)} picked to play the same run again." aria-label="Copy seed ${esc(code)}"><svg class="ps-ic" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 14.5V8.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 9.2C7.9 6 5.7 4.1 2.2 4.2 2.2 7.5 4.5 9.4 8 9.2Z"/><path d="M8 7.9C8.2 4.7 10.3 2.7 13.8 2.8 13.8 6.1 11.5 8.1 8 7.9Z"/></svg><b>${esc(code)}</b><span class="cp-ic">Copy</span></button>`;
}
/* ----- Puzzle Box: the finished box, in results and History -----
   Saved with the run as { n, g, w, c }: g has one character per cell (a letter, upper case when a wildcard
   made it, # for a stone, . for empty), w lists every word lit as [word, points, 'h' or 'v', 1 if taken],
   and c lists each lettered cell that's in a word as [cell index, word index, ...]. */
const PZW_MAX = 400;
function pzBoxOf(B) {
  const g = B.grid, n = g[0].length, c = [];
  let t = '';
  for (let y = 0; y < g.length; y++) for (let x = 0; x < n; x++) {
    const e = g[y][x];
    const gm = !e && B.gems ? B.gems.get(x + ',' + y) : 0;
    t += !e ? (gm === 3 ? '*' : gm ? '+' : '.') : e.mossc ? '%' : e.stone ? '#' : /^[a-z]$/.test(e.ch) ? (e.wc ? e.ch.toUpperCase() : e.ch) : '.';
    const wi = e && !e.stone && Array.isArray(e.wi) ? e.wi.filter(i => i < PZW_MAX) : [];
    if (wi.length) c.push([y * n + x, ...wi]);
  }
  return { n, g: t, w: (B.pzw || []).slice(0, PZW_MAX), c };
}
// Checked on the way in, so a run from someone else's profile can only ever draw letters and numbers.
function pzBoxClean(b) {
  if (!b || typeof b !== 'object') return null;
  const n = +b.n;
  if (!Object.values(PUZZLE_SIZES).some(S => S.n === n)) return null;
  const g = typeof b.g === 'string' ? b.g : '';
  if (g.length !== n * n || /[^a-zA-Z#.%+*]/.test(g)) return null;
  const w = (Array.isArray(b.w) ? b.w : []).slice(0, PZW_MAX).map(e => Array.isArray(e)
    ? [String(e[0] || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 24), Math.max(0, Math.min(1e9, Math.round(+e[1] || 0))), e[2] === 'v' ? 'v' : 'h', e[3] ? 1 : 0]
    : ['', 0, 'h', 0]);
  const c = (Array.isArray(b.c) ? b.c : []).slice(0, n * n)
    .filter(e => Array.isArray(e) && Number.isInteger(e[0]) && e[0] >= 0 && e[0] < n * n)
    .map(e => [e[0], ...e.slice(1, 13).filter(i => Number.isInteger(i) && i >= 0 && i < w.length)]);
  return { n, g, w, c };
}
const PZM_HINT = 'Hover or tap a letter to see the words it made and what they scored.';
function pzMapHTML(r) {
  const b = pzBoxClean(r.box);
  if (!b) return '';
  const at = new Map(b.c.map(([k, ...ix]) => [k, ix]));
  let t = '';
  for (let k = 0; k < b.n * b.n; k++) {
    const ch = b.g[k], ix = at.get(k) || [];
    if (ch === '.') { t += '<i class="e"></i>'; continue; }
    if (ch === '#') { t += '<i class="st"></i>'; continue; }
    if (ch === '%') { t += '<i class="ms"></i>'; continue; }
    if (ch === '+' || ch === '*') { t += `<i class="gm${ch === '*' ? ' g3' : ''}">×${ch === '*' ? 3 : 2}</i>`; continue; }
    const cls = ix.length ? (ix.some(i => !b.w[i][3]) ? ' lit' : ' lit ban') : '';
    t += `<i class="t${cls}${ch < 'a' ? ' wc' : ''}" data-k="${k}"${ix.length ? ` data-w="${ix.join(' ')}" tabindex="0"` : ''}>${ch.toUpperCase()}</i>`;
  }
  const legend = [['lit', 'Lit word'], ...(b.w.some(e => e[3]) ? [['ban', 'Already taken']] : []), ...(b.g.includes('#') ? [['st', 'Stone']] : []), ...(b.g.includes('%') ? [['ms', 'Moss']] : []), ...(/[+*]/.test(b.g) ? [['gm', 'Gem left empty']] : []),
    ...(/[A-Z]/.test(b.g) ? [['wc', 'From a wildcard']] : [])];
  return `<div class="pzm-box n${b.n}" style="${rcStyle('puzzle')}"><h3 class="rs-h">Final box</h3><div class="pzm n${b.n}" style="--n:${b.n}" data-words="${esc(JSON.stringify(b.w))}">${t}</div>
    <div class="pzm-side">
    <p class="pzm-info" aria-live="polite">${PZM_HINT}</p>
    <p class="pzm-key">${legend.map(([k, nm]) => `<span><i class="${k}"></i>${nm}</span>`).join('')}</p></div></div>`;
}
// Show one tile: light up every tile in the words it's part of, and say what they scored.
function pzmShow(m, t) {
  const W = m._w || (m._w = (() => { try { return JSON.parse(m.dataset.words || '[]'); } catch { return []; } })());
  const info = m.parentElement.querySelector('.pzm-info');
  m.querySelectorAll('.on,.sel').forEach(e => e.classList.remove('on', 'sel'));
  if (!t) { m.classList.remove('focus'); if (info) info.textContent = PZM_HINT; return; }
  const ix = (t.dataset.w || '').split(' ').filter(Boolean).map(Number).filter(i => W[i]);
  t.classList.add('sel');
  m.classList.toggle('focus', ix.length > 0);
  if (ix.length) m.querySelectorAll('[data-w]').forEach(e => { if (e.dataset.w.split(' ').some(i => ix.includes(+i))) e.classList.add('on'); });
  if (!info) return;
  const L = UP(t.textContent), wc = t.classList.contains('wc') ? ' · from a wildcard' : '';
  if (!ix.length) { info.innerHTML = `<b>${L}</b>${wc} · not part of a word`; return; }
  const pts = ix.reduce((a, i) => a + (+W[i][1] || 0), 0);
  info.innerHTML = `<b>${L}</b>${wc} · ${ix.length} word${ix.length === 1 ? '' : 's'} · <b>+${n0(pts)}</b><br>`
    + ix.map(i => { const [w, p, d, ban] = W[i]; return `<span class="pzm-w${ban ? ' ban' : ''}">${d === 'v' ? 'down ' : ''}${UP(w)} ${ban && !p ? 'taken' : '+' + n0(p) + (ban ? ' taken' : '')}</span>`; }).join(' ');
}
const pzmTile = e => e.target && e.target.closest ? e.target.closest('.pzm i.t') : null;
document.addEventListener('pointerover', e => {
  if (e.pointerType !== 'mouse') return;
  const t = pzmTile(e); if (t) pzmShow(t.parentElement, t);
});
document.addEventListener('pointerout', e => {
  if (e.pointerType !== 'mouse') return;
  const m = e.target && e.target.closest ? e.target.closest('.pzm') : null;
  if (!m || (e.relatedTarget && m.contains(e.relatedTarget))) return;
  pzmShow(m, m.querySelector('i.t.pin'));
});
document.addEventListener('click', e => {
  const t = pzmTile(e); if (!t) return;
  const m = t.parentElement, was = t.classList.contains('pin');
  m.querySelectorAll('.pin').forEach(x => x.classList.remove('pin'));
  if (was) { pzmShow(m, null); return; }
  t.classList.add('pin'); pzmShow(m, t);
});
document.addEventListener('focusin', e => { const t = pzmTile(e); if (t) pzmShow(t.parentElement, t); });

function runBody(r, opt = {}) {
  const fav = favWord(r.list), pw = r.powers || {}, used = POWERS.filter(k => +pw[k] > 0);
  const kind = k => k === 'v' ? 'v' : k === 'f' ? 'f' : 'h';
  // Puzzle Box shows its final box where the score-over-time chart goes.
  const box = isBox(r) ? pzMapHTML(r) : '', chart = box || tlHTML(r);
  return `<div class="rb${chart ? ' has-tl' : ''}${box ? ' has-box' : ''}"><div class="rb-when"><p>${fmtWhen(r.at)} · ${modeName(runVar(r))}${isBox(r) ? ` · ${PUZZLE_SIZES[pzSizeOf(r.size)].name} box, ${PUZZLE_SIZES[pzSizeOf(r.size)].n}×${PUZZLE_SIZES[pzSizeOf(r.size)].n}` : PACES[r.pace] ? ` · ${PACES[r.pace].name} speed` : ''} · ${fmtUp(+r.time || 0)}${r.place ? ` · placed #${+r.place} of ${+r.players}` : ''}${r.quit ? ' · left early' : ''}</p>${opt.seed === false ? '' : seedBtn(r)}</div>
    <div class="rb-top">${chart}
    <div class="rs-grid rb-tiles">
      ${rsTile('Words', +r.words || 0, `${+r.vert || 0} down · ${+r.full || 0} full row${+r.full === 1 ? '' : 's'}`)}
      ${rsTile('Favourite word', fav ? UP(fav[0]) : '–', fav ? (fav[1][0] > 1 ? `scored ${fav[1][0]} times` : `+${n0(fav[1][1])}`) : '')}
      ${rsTile('Longest', r.longest ? UP(r.longest) : '–', r.longest ? `${String(r.longest).length} letters` : '')}
      ${r.box8 ? '' : rsTile('Chains', +r.chains || 0, r.maxChain ? `best ×${+r.maxChain}` : '')}
      ${r.box8 ? '' : rsTile('Top stack', r.topStack ? '×' + (+r.topStack) : '–', 'words cashed in one go')}
      ${rsTile('Powers used', used.length ? used.map(k => `${ORB[k].icon} ${+pw[k]}`).join(' · ') : 'None')}
      ${r.wotd && !r.box8 ? rsTile(r.mode === 'daily' ? 'Word of the day' : 'Bonus word', UP(r.wotd), r.wotdHit ? '✓ scored · ×2' : 'not scored') : ''}
      ${rsTile('Blocks placed', +r.placed || 0)}
    </div></div>
    <div class="rb-mid"><div class="rb-col"><h3 class="rs-h">Words by length</h3>
    ${rsBars(r.len || {})}</div>
    <div class="rb-col"><h3 class="rs-h">Every word, in order</h3>
    <div class="wchips">${(r.list || []).filter(Array.isArray).map(e => `<span class="wchip ${kind(e[2])}"><b>${e[2] === 'v' ? '↓ ' : ''}${UP(e[0])}</b><i>+${n0(e[1])}</i></span>`).join('') || '<p>No words this run.</p>'}</div></div></div>
    ${r.variant === 'rot' ? `<h3 class="rs-h rs-mh" style="${rcStyle('rot')}"><i class="mi" data-i="rot" aria-hidden="true"></i>Rot &amp; Thaw</h3><div class="rs-grid">
      ${rsTile('Ice words', +r.iceWords || 0, '×1.5 each')}${rsTile('Ignited words', +r.fireWords || 0, '×3 each')}
      ${rsTile('Ice thawed', +r.iceThawed || 0)}${rsTile('Ice melted', +r.iceMelted || 0, 'by 🔥')}${rsTile('Ice shattered', +r.iceShattered || 0)}
      ${rsTile('Rotted', +r.rotted || 0, `tiles · ${+r.rottedWords || 0} word${+r.rottedWords === 1 ? '' : 's'}`)}${rsTile('Rot burned', +r.burned || 0, 'tiles')}</div>` : ''}
    ${r.variant === 'amnesia' ? `<h3 class="rs-h rs-mh" style="${rcStyle('amnesia')}"><i class="mi" data-i="amnesia" aria-hidden="true"></i>Amnesia</h3><div class="rs-grid">
      ${rsTile('Letters eaten', +r.eaten || 0)}${rsTile('Won back', +r.saved || 0)}${rsTile('Lost for good', +r.forgot || 0)}${rsTile('Blank words', +r.blankWords || 0, `×${AMN_FOG_X} each`)}</div>` : ''}
    ${r.variant === 'bounty' ? `<h3 class="rs-h rs-mh" style="${rcStyle('bounty')}"><i class="mi" data-i="bounty" aria-hidden="true"></i>Bounty</h3><div class="rs-grid">
      ${rsTile('Bounties claimed', +r.bounties || 0)}${rsTile('Top multiplier', fmtX(+r.bountyMax || 1))}${rsTile('Got away', +r.bountyMissed || 0)}</div>` : ''}
    ${r.variant === 'puzzle' ? `<h3 class="rs-h rs-mh" style="${rcStyle('puzzle')}"><i class="mi" data-i="puzzle" aria-hidden="true"></i>Puzzle Box</h3><div class="rs-grid">
      ${rsTile('Words lit', +r.litWords || 0)}${rsTile('Crossings', +r.crossings || 0, '+50% each')}${rsTile('Tiles lit', +r.litTiles || 0, 'at the end')}${rsTile('Finish', r.timeUp ? "Time's up" : 'Box full')}${r.box8
        ? `${rsTile('Bonus words', +r.bonusWords || 0, r.bonusWords ? `score ×${fmtBX(PUZZLE_BONUS_X ** Math.min(40, +r.bonusWords || 0))}` : 'none this run')}${rsTile('Best combo', +r.maxCombo >= 2 ? `${+r.maxCombo} words` : '–', +r.maxCombo >= 2 ? `×${+(1 + COMBO_X * (+r.maxCombo - 1)).toFixed(2)}` : 'in one drop')}${rsTile('Wildcards', `${+r.wildsUsed || 0} used`)}${+r.rockWords || pzSizeOf(r.size) !== 's' ? rsTile('Against stones', +r.rockWords || 0, '+50% each') : ''}${+r.gemWords ? rsTile('Gem words', +r.gemWords, '×2, gold ×3') : ''}${+r.mossGrown ? rsTile('Moss grown', +r.mossGrown, 'squares') : ''}${rsTile('Box', PUZZLE_SIZES[pzSizeOf(r.size)].name, `${PUZZLE_SIZES[pzSizeOf(r.size)].n}×${PUZZLE_SIZES[pzSizeOf(r.size)].n} · points ×${PUZZLE_SIZES[pzSizeOf(r.size)].x}`)}${+r.taken ? rsTile('Already taken', +r.taken, 'words that went red') : ''}` : ''}</div>` : ''}
    ${r.variant === 'chaos' ? `<h3 class="rs-h rs-mh" style="${rcStyle('chaos')}"><i class="mi" data-i="chaos" aria-hidden="true"></i>Chaos Carnage</h3><div class="rs-grid">
      ${rsTile('Rules faced', +r.events || 0)}${rsTile('Tiles blasted', +r.blasted || 0, 'by 💣 bombs')}${rsTile('Wildcards', +r.wilds || 0)}${rsTile('Tilts', +r.tilts || 0)}</div>` : ''}
    ${r.variant === 'dig' ? `<h3 class="rs-h rs-mh" style="${rcStyle('dig')}"><i class="mi" data-i="dig" aria-hidden="true"></i>Gold Rush</h3><div class="rs-grid">
      ${rsTile('Rock broken', +r.rockBroken || 0)}${rsTile('Gold', +r.oreGold || 0, `${DIG_ORE.gold} each`)}${rsTile('Gems', +r.oreGems || 0, `${DIG_ORE.gem} each`)}${rsTile('TNT', +r.oreTnt || 0, 'went off')}
      ${rsTile('Ore points', n0(r.orePts))}${rsTile('Rock rises', +r.digRises || 0, r.buried ? 'buried at the end' : '')}</div>` : ''}
    ${r.variant === 'blitz' ? `<h3 class="rs-h rs-mh" style="${rcStyle('blitz')}"><i class="mi" data-i="blitz" aria-hidden="true"></i>Blitz</h3><div class="rs-grid">
      ${rsTile('Time added', `${Math.round((+r.timeAdded || 0) / 1000)}s`)}${rsTile('Clock tiles', +r.timeTiles || 0, `+${BLITZ_TILE / 1000}s each`)}${rsTile('Best combo', +r.maxBlitz >= 2 ? `${+r.maxBlitz} words` : '–', +r.maxBlitz >= 2 ? `×${Math.min(2, 1 + 0.2 * (+r.maxBlitz - 1)).toFixed(1)}` : 'in a row')}
      ${rsTile('Freezes', +r.freezes || 0)}${rsTile('Finish', r.timeUp ? "Time's up" : 'Stacked out')}</div>` : ''}</div>`;
}
// Copy-seed buttons, wherever they are.
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {}
  try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return !!ok; } catch { return false; }
}
document.addEventListener('click', e => {
  const b = e.target && e.target.closest ? e.target.closest('[data-seed]') : null;
  if (!b) return;
  const ic = b.querySelector('.cp-ic');
  copyText(b.dataset.seed).then(ok => {
    clearTimeout(b._cpT); b.classList.toggle('copied', ok);
    if (ic) ic.textContent = ok ? '✓ Copied' : 'Copy blocked';
    b._cpT = setTimeout(() => { b.classList.remove('copied'); if (ic) ic.textContent = 'Copy'; }, 1800);
  });
});
let wsRows = [];
function wordStatsHTML() {
  const ws = loadJSON(WSTATS_KEY, {}), w = ws.w && typeof ws.w === 'object' ? ws.w : {};
  const rows = Object.entries(w).filter(([k, e]) => /^[a-z]{2,20}$/.test(k) && Array.isArray(e))
    .map(([k, e]) => ({ w: k, n: +e[0] || 0, tot: +e[1] || 0, best: +e[2] || 0 })).filter(r => r.n > 0);
  wsRows = rows;
  const total = rows.reduce((a, r) => a + r.n, 0), runs = +ws.runs || 0;
  const len = { 3: 0, 4: 0, 5: 0, 6: 0 }; for (const r of rows) len[Math.max(3, Math.min(6, r.w.length))] += r.n;
  const top = (f, n) => [...rows].sort(f).slice(0, n);
  const most = top((a, b) => b.n - a.n || b.tot - a.tot, 8), best = top((a, b) => b.best - a.best, 8), longest = top((a, b) => b.w.length - a.w.length || b.n - a.n, 8);
  const list = (arr, val) => arr.length ? `<ol class="ws-list">${arr.map(r => `<li><b>${r.w.toUpperCase()}</b><span>${val(r)}</span></li>`).join('')}</ol>` : '<p>Nothing yet.</p>';
  const avgLen = total ? (rows.reduce((a, r) => a + r.n * r.w.length, 0) / total).toFixed(1) : '–';
  return `<div class="rs-grid">
      ${rsTile('Different words', rows.length.toLocaleString())}
      ${rsTile('Per game', runs ? (total / runs).toFixed(1) : '–', 'words on average')}
      ${rsTile('Favourite', most[0] ? most[0].w.toUpperCase() : '–', most[0] ? `scored ${most[0].n} time${most[0].n === 1 ? '' : 's'}` : '')}
      ${rsTile('Best word', best[0] ? best[0].w.toUpperCase() : '–', best[0] ? `+${best[0].best.toLocaleString()} in one go` : '')}
      ${rsTile('Average length', avgLen, 'letters')}
    </div>
    <h3 class="rs-h">Words by length</h3>
    ${rsBars(len)}
    <div class="ws-cols">
      <div><h3 class="rs-h">Most used</h3>${list(most, r => '×' + r.n)}</div>
      <div><h3 class="rs-h">Highest scoring</h3>${list(best, r => '+' + r.best.toLocaleString())}</div>
      <div><h3 class="rs-h">Longest</h3>${list(longest, r => r.w.length + ' letters')}</div>
    </div>
    <h3 class="rs-h">All your words</h3>
    <input class="ws-q" id="wsQ" type="search" placeholder="Search your words" aria-label="Search your words" autocomplete="off">
    <div class="wchips" id="wsAll"></div>`;
}
function wireWordStats() {
  const all = [...wsRows].sort((a, b) => b.n - a.n || a.w.localeCompare(b.w));
  const draw = () => {
    const q = ($('#wsQ').value || '').toLowerCase().replace(/[^a-z]/g, '');
    const m = all.filter(r => !q || r.w.includes(q));
    const html = m.slice(0, 300).map(r => `<span class="wchip"><b>${r.w.toUpperCase()}</b><i>×${r.n}</i></span>`).join('');
    $('#wsAll').innerHTML = (html || `<p>${all.length ? 'No words match that.' : 'No words yet. Score some in a game.'}</p>`) + (m.length > 300 ? `<p>…and ${m.length - 300} more. Search to narrow it down.</p>` : '');
  };
  $('#wsQ').oninput = draw; draw();
}

