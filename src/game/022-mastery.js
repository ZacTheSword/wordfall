/* ================= Mastery =================
   Mastery replaces the Quests board. Every game mode has a well of five steps, read top to bottom like the board,
   with a crown at the bottom. A Multiplayer tab has wells for Duels, Battles and Online (Ranked is coming soon), a
   Prestige tab has a tougher well for each mode, and a Quests tab holds the daily and weekly quests and this week's
   track. Finished runs fill the steps' goals (msAfterRun) in every open well; steps are claimed in order on the
   Mastery page. A mode's crown pays a mastery token, and a token unlocks any locked mode.
   Beginners start with Classic (its first step is the tutorial) and Duels and Battles; a Duel win opens Online.
   Experienced players start with every well open at its first step. A mode's prestige well opens once its own crown
   is claimed, for everyone. Saved as wordfall-mastery (synced). Gems go in prog().earn, keyed by what paid them, so
   two devices add up instead of paying twice; weekly accolades count toward the accolades you can spend. */
const MS_KEY = 'wordfall-mastery', MS_STEPS = 5, MS_DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const MS_MODES = ['classic', 'puzzle', 'bounty', 'rot', 'chaos', 'amnesia', 'dig', 'blitz'];
const MS_IC = {
  play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>',
  star: '<path d="M12 2.8l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.4l-5.4 2.9 1.2-6-4.5-4.2 6.1-.7z" fill="currentColor"/>',
  flag: '<path d="M6 21V3.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M6.6 4.4h11.4l-2.7 4 2.7 4H6.6z" fill="currentColor"/>',
  cap: '<path d="M12 4 1.8 9 12 14l10.2-5z" fill="currentColor"/><path d="M5.6 11v5.2c1.6 1.8 4 2.8 6.4 2.8s4.8-1 6.4-2.8V11L12 14.2z" fill="currentColor" opacity=".75"/><path d="M21.2 9.4v6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  bolt: '<path d="M13.6 2.4 4.8 13.6h6.1l-1.3 8 8.8-11.4h-6.1z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7.2V12l3.4 2.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  crown: '<path d="M3.4 7.8l4.8 3.8L12 4.6l3.8 7 4.8-3.8-1.9 10.4H5.3z" fill="currentColor"/><rect x="5.3" y="19.4" width="13.4" height="2.2" rx="1.1" fill="currentColor"/>',
  lock: '<rect x="5" y="10.4" width="14" height="10.2" rx="2.4" fill="currentColor"/><path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.6 0v2.4" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  check: '<path d="M5 12.6l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
  gem: '<path d="M7 4h10l4.2 5.2L12 20.4 2.8 9.2z" fill="currentColor"/><path d="M2.8 9.2h18.4M9.2 4 12 20.4 14.8 4" fill="none" stroke="#0005" stroke-width="1.2"/>',
  gift: '<rect x="3.6" y="9.4" width="16.8" height="11.2" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.8 9.4h18.4M12 9.4v11.2" stroke="currentColor" stroke-width="2"/><path d="M12 9.2C9.6 9.2 7 8.4 7 6.4S10.4 4.4 12 9.2C13.6 4.4 17 4.4 17 6.4s-2.6 2.8-5 2.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  slots: '<rect x="3.4" y="3.4" width="7.6" height="7.6" rx="2" fill="currentColor"/><rect x="13" y="3.4" width="7.6" height="7.6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3.4" y="13" width="7.6" height="7.6" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13" y="13" width="7.6" height="7.6" rx="2" fill="currentColor"/>',
  // the Gamemodes tab: three wells side by side, filling with gold
  wells: '<rect x="2.6" y="3.4" width="5.2" height="17.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="9.4" y="3.4" width="5.2" height="17.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="16.2" y="3.4" width="5.2" height="17.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="11" y="5" width="2" height="3.4" rx=".6" fill="currentColor"/><rect x="11" y="9.6" width="2" height="3.4" rx=".6" fill="currentColor"/><rect x="4.2" y="5" width="2" height="3.4" rx=".6" fill="currentColor"/>',
  // the Multiplayer tab: two players
  players: '<circle cx="8.6" cy="7.8" r="3.5" fill="currentColor"/><path d="M2.4 19.8c.6-3.7 3-5.8 6.2-5.8s5.6 2.1 6.2 5.8z" fill="currentColor"/><circle cx="16.8" cy="8.6" r="2.9" fill="currentColor" opacity=".65"/><path d="M15.7 14.1c3.2-.5 5.5 1.5 6.1 5.7h-5.1c-.2-2.3-.5-4-1-5.7z" fill="currentColor" opacity=".65"/>',
  // the Prestige tab: a medal on a ribbon
  medal: '<path d="M6.6 2.6h4.2l2.4 5.8-3.5 1.6zM17.4 2.6h-4.2l-1 2.5 2.2 5z" fill="currentColor" opacity=".65"/><circle cx="12" cy="15.2" r="6.6" fill="currentColor"/><path d="M12 11.1l1.25 2.6 2.8.35-2.05 1.95.5 2.8L12 17.45l-2.5 1.35.5-2.8-2.05-1.95 2.8-.35z" fill="#14122a"/>',
  // the Quests tab: a clipboard with ticks
  quests: '<rect x="4.4" y="3.8" width="15.2" height="17.6" rx="2.4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8.6" y="2.2" width="6.8" height="3.6" rx="1.2" fill="currentColor"/><path d="M7.6 10.6l1.6 1.6 2.8-3M7.6 16.2l1.6 1.6 2.8-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.8 10.8h3M13.8 16.4h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  // a word step: a letter tile
  spell: '<rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8.3 16.8 12 7.4l3.7 9.4M9.7 13.5h4.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  // long words: a row of letter tiles
  long: '<rect x="1.6" y="7.4" width="6.2" height="9.2" rx="1.6" fill="currentColor"/><rect x="8.9" y="7.4" width="6.2" height="9.2" rx="1.6" fill="currentColor" opacity=".8"/><rect x="16.2" y="7.4" width="6.2" height="9.2" rx="1.6" fill="currentColor" opacity=".6"/><path d="M2 19.6h20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  cal: '<rect x="3.6" y="5" width="16.8" height="15.4" rx="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.6 9.6h16.8" stroke="currentColor" stroke-width="2"/><path d="M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="13.4" y="13" width="4" height="4" rx="1" fill="currentColor"/>',
  // the accolade: a laurel wreath round a star
  laurel: '<path d="M7.2 19.6C3.6 17.4 2.6 12.6 4.6 8.4M16.8 19.6c3.6-2.2 4.6-7 2.6-11.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4.2 12.4c-1.6-.6-2.4-1.9-2.2-3.4 1.5.2 2.6 1.2 2.9 2.7zM5.4 15.8c-1.7 0-2.9-.9-3.3-2.4 1.5-.2 2.8.5 3.5 1.9zM8 18.6c-1.5.6-3 .3-3.9-.9 1.3-.8 2.8-.7 3.9.3zM19.8 12.4c1.6-.6 2.4-1.9 2.2-3.4-1.5.2-2.6 1.2-2.9 2.7zM18.6 15.8c1.7 0 2.9-.9 3.3-2.4-1.5-.2-2.8.5-3.5 1.9zM16 18.6c1.5.6 3 .3 3.9-.9-1.3-.8-2.8-.7-3.9.3z" fill="currentColor"/><path d="M12 6.2l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="currentColor"/>',
  // a prestige star (its own colours)
  pstar: '<path d="M12 2.4l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17l-5.8 3.2 1.2-6.5-4.8-4.5 6.5-.8z" fill="#f1cf74" stroke="#8a5a00" stroke-width="1.3" stroke-linejoin="round"/>',
  duel: '<rect x="2.4" y="4.2" width="8" height="15.6" rx="2" fill="currentColor"/><rect x="13.6" y="4.2" width="8" height="15.6" rx="2" fill="currentColor" opacity=".55"/><rect x="4.2" y="14.4" width="4.4" height="3.6" rx=".8" fill="#fff" opacity=".7"/><rect x="15.4" y="12.2" width="4.4" height="5.8" rx=".8" fill="#fff" opacity=".5"/>',
  swords: '<path d="M4.2 4.2l10.6 10.6M19.8 4.2 9.2 14.8" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M13 17.6l4.6-4.6M6.4 13l4.6 4.6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M16.4 16.4l3.4 3.4M7.6 16.4l-3.4 3.4" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
  globe: '<circle cx="12" cy="12" r="8.8" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="12" cy="12" rx="3.8" ry="8.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.6 9h16.8M3.6 15h16.8" stroke="currentColor" stroke-width="1.8"/>',
  snow: '<path d="M12 2.6v18.8M3.9 7.3l16.2 9.4M3.9 16.7l16.2-9.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M9.4 4.2 12 6.6l2.6-2.4M9.4 19.8 12 17.4l2.6 2.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  flame: '<path d="M12 2.4c1 3.5 5.8 5.8 5.8 11a5.8 5.8 0 0 1-11.6 0c0-2.7 1.4-4.4 2.7-5.6.2 1.9.9 3 2.1 3.5-.4-3.3.2-6.2 1-8.9z" fill="currentColor"/>',
  target: '<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="12" cy="12" r="1.7" fill="currentColor"/>',
  pick: '<path d="M3.2 9.6C6.8 4.4 13.6 2.8 19.4 5c-4.8.5-9.4 2.7-13 6.8z" fill="currentColor"/><path d="M10.4 8.4 20.4 20.6" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/>',
  eye: '<path d="M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12z" fill="none" stroke="currentColor" stroke-width="2.1"/><circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M4.2 19.8 19.8 4.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  warn: '<path d="M12 3.2 21.6 20H2.4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9.6v4.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/>',
  clear: '<rect x="3" y="15" width="18" height="5.6" rx="1.6" fill="currentColor"/><path d="M12 12.4V3.6M8 7.4l4-3.8 4 3.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>',
  scramble: '<path d="M3 7h4.4c3.2 0 4.6 10 8.2 10H21M3 17h4.4c3.2 0 4.6-10 8.2-10H21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M18.4 4.4 21 7l-2.6 2.6M18.4 14.4 21 17l-2.6 2.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  // the mastery token: a gold coin stamped with a crown (its own colours)
  token: '<circle cx="12" cy="12" r="10" fill="#b88a1c"/><circle cx="12" cy="11.4" r="9.4" fill="#f1cf74"/><circle cx="12" cy="11.4" r="7.2" fill="none" stroke="#c99a26" stroke-width="1.3"/><path d="M7.4 9.4l2.3 1.8L12 7.2l2.3 4 2.3-1.8-.9 5.2H8.3z" fill="#8a5a00"/><rect x="8.3" y="15.2" width="7.4" height="1.4" rx=".7" fill="#8a5a00"/>',
};
// a shop look: an awning over a stall
MS_IC.shop = '<path d="M4.2 3.6h15.6l1.8 5.2H2.4z" fill="currentColor"/><path d="M2.4 8.8a3.2 3.2 0 0 0 6.4 0 3.2 3.2 0 0 0 6.4 0 3.2 3.2 0 0 0 6.4 0z" fill="currentColor" opacity=".7"/><path d="M4.4 12.6v7.8h15.2v-7.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="9.8" y="14.8" width="4.4" height="5.6" rx=".8" fill="currentColor"/>';
const msSvg = (k, cls = '') => `<svg class="ms-ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${MS_IC[k] || ''}</svg>`;
const msFmt = n => Math.round(+n || 0).toLocaleString('en-US');
const msLenAtLeast = (r, n) => (r.list || []).filter(x => x && String(x[0]).length >= n).length;
const msSaid = (r, w) => (r.list || []).some(x => x && x[0] === w);
const msDuel = r => r.mode === 'bot' && !r.royale, msWon = r => r.place === 1;
// A step: goals (reqs: [label, target]), what one run adds (f: run -> values, or null when the run doesn't count
// for it), whether values add up across runs (sum) or come from your best single run, and the gems it pays.
const MSN = (id, name, desc, ic, reqs, f, sum, gems) => ({ id, name, desc, ic, reqs, f, sum: !!sum, gems: gems || 0 });
const msInMode = (k, g) => r => r.variant === k ? g(r) : null;
const msArm = (p, k, mode, words, sc, sp, crown) => [
  MSN(`${p}-tut`, 'First game', `Play a game of ${mode}.`, 'play', [[`${mode} games`, 1]], msInMode(k, () => [1]), 1, 0),
  MSN(`${p}-words`, `${words[0]} and ${words[1]}`, `Spell ${words[0]} and ${words[1]} in one ${mode} run.`, 'spell', [[words[0], 1], [words[1], 1]],
    msInMode(k, r => words.map(w => msSaid(r, w.toLowerCase()) ? 1 : 0)), 0, 25),
  MSN(`${p}-score`, 'High score', `Score ${msFmt(sc)} in one ${mode} run.`, 'star', [['Points in one run', sc]], msInMode(k, r => [+r.score || 0]), 0, 40),
  MSN(`${p}-sp`, sp[0], sp[1], sp[2], [[sp[3], sp[4]]], msInMode(k, r => [sp[5](r)]), 0, 60),
  MSN(`${p}-crown`, `${mode} master`, `Score ${msFmt(crown)} in one ${mode} run.`, 'crown', [['Points in one run', crown]], msInMode(k, r => [+r.score || 0]), 0, 100)];
const MS_TREES = [
  { k: 'classic', name: 'Classic', col: '#f1cf74', blurb: 'Spell across to bank gold words, then cash them in by spelling down through them.', nodes: [
    { ...MSN('cl-first', 'First steps', 'Finish the tutorial. Claiming it is your first step in Mastery.', 'flag', [['Tutorial', 1]], null, 0, 0), live: () => [prog().tut || prog().level !== 'new' ? 1 : 0] },
    MSN('cl-warm', 'Warm up', 'Play 5 games of Classic.', 'play', [['Classic games', 5]], msInMode('classic', () => [1]), 1, 25),
    MSN('cl-daily', 'Daily habit', 'Score 2,500 in one Classic run.', 'star', [['Points in one run', 2500]], msInMode('classic', r => [+r.score || 0]), 0, 40),
    MSN('cl-fast', 'Need for speed', 'Score 5,000 in one Classic run.', 'bolt', [['Points in one run', 5000]], msInMode('classic', r => [+r.score || 0]), 0, 60),
    MSN('cl-crown', 'Classic master', 'Score 10,000 in one Classic run.', 'crown', [['Points in one run', 10000]], msInMode('classic', r => [+r.score || 0]), 0, 100)] },
  { k: 'puzzle', name: 'Puzzle Box', col: '#6fe3c4', blurb: 'Five minutes in a box at Slow speed. Every word you build lights up, scores and stays.',
    nodes: msArm('pz', 'puzzle', 'Puzzle Box', ['FIT', 'TIME'], 5000, ['Wild thing', 'Use the Wildcard power 3 times in one Puzzle Box run.', 'star', 'Wildcards used', 3, r => +r.wildsUsed || 0], 9000) },
  { k: 'bounty', name: 'Bounty', col: '#ffc94a', blurb: 'Spell the bounty words before their timers run out to raise your multiplier.',
    nodes: msArm('bo', 'bounty', 'Bounty', ['HUNT', 'LOOT'], 4000, ['Multiplier', 'Reach a ×3 bounty multiplier in one run.', 'target', 'Bounty multiplier', 3, r => +r.bountyMax || 1], 10000) },
  { k: 'rot', name: 'Rot & Thaw', col: '#e0736a', blurb: 'The seasons turn every 40 seconds: summer rots your words, blizzards bring ice and snow.',
    nodes: msArm('rt', 'rot', 'Rot & Thaw', ['ROT', 'THAW'], 5000, ['Fire starter', 'Use Ignite 3 times in one Rot & Thaw run.', 'flame', 'Ignites in one run', 3, r => (r.powers && +r.powers.ignite) || 0], 12000) },
  { k: 'chaos', name: 'Chaos Carnage', col: '#ff4f9a', blurb: 'Every 35 seconds a new rule takes over the board for 25.',
    nodes: msArm('ch', 'chaos', 'Chaos Carnage', ['RIOT', 'MESS'], 5000, ['Ride it out', 'Last through 3 rule changes in one Chaos Carnage run.', 'warn', 'Rules survived', 3, r => +r.events || 0], 12000) },
  { k: 'amnesia', name: 'Amnesia', col: '#b8a7ff', blurb: 'A jellyfish eats your letters. Score fast to fill its belly and get them back.',
    nodes: msArm('am', 'amnesia', 'Amnesia', ['LOST', 'MIND'], 6000, ['Total recall', 'Win back 3 letters from the Jelly in one Amnesia run.', 'eye', 'Letters won back', 3, r => +r.saved || 0], 14000) },
  { k: 'dig', name: 'Gold Rush', col: '#ff9a4d', blurb: 'Dig through layers of rock with your words to mine gold and gems.',
    nodes: msArm('gr', 'dig', 'Gold Rush', ['GOLD', 'MINE'], 5000, ['Strike gold', 'Mine 5 gold in one Gold Rush run.', 'pick', 'Gold mined', 5, r => +r.oreGold || 0], 12000) },
  { k: 'blitz', name: 'Blitz', col: '#c8f560', blurb: 'A clock that only words refill, running faster every 30 seconds.',
    nodes: msArm('bz', 'blitz', 'Blitz', ['FAST', 'TICK'], 4000, ['Overtime', 'Keep the clock going for 3 minutes in one Blitz run.', 'clock', 'Minutes', 3, r => Math.floor((+r.time || 0) / 60000)], 10000) },
].map(t => ({ ...t, tab: 'modes', em: `<i class="mi" data-i="${t.k}"></i>` }));
const msMx = (ic, col) => `<i class="mi ms-mx" style="--c:${col}">${msSvg(ic)}</i>`;
const msCount = g => r => g(r) ? [1] : null;
const MS_MULTI = [
  { k: 'mp-duel', name: 'Duels', col: '#7aa8ff', em: msMx('duel', '#7aa8ff'), blurb: 'You against one bot. The higher score wins, and topping out loses.', nodes: [
    MSN('du-1', 'First duel', 'Play a Duel against a bot.', 'play', [['Duels played', 1]], r => msDuel(r) ? [1] : null, 1, 0),
    MSN('du-2', 'Ready for rivals', 'Win a Duel against a Normal or Hard bot.', 'flag', [['Wins against Normal or Hard', 1]], msCount(r => msDuel(r) && msWon(r) && ['normal', 'hard'].includes(r.botLv)), 1, 30),
    MSN('du-3', 'Hat trick', 'Win 3 Duels.', 'star', [['Duels won', 3]], msCount(r => msDuel(r) && msWon(r)), 1, 40),
    MSN('du-4', 'Step up', 'Win a Duel against a Hard bot.', 'bolt', [['Wins against Hard', 1]], msCount(r => msDuel(r) && msWon(r) && r.botLv === 'hard'), 1, 60),
    MSN('du-crown', 'Duel master', 'Win 10 Duels.', 'crown', [['Duels won', 10]], msCount(r => msDuel(r) && msWon(r)), 1, 150)] },
  { k: 'mp-battle', name: 'Battles', col: '#ff7a7a', em: msMx('swords', '#ff7a7a'), blurb: 'Up to 16 players for five minutes. Long words send stones at your rivals.', nodes: [
    MSN('ba-1', 'Into the fray', 'Play a battle.', 'play', [['Battles played', 1]], r => r.royale ? [1] : null, 1, 0),
    MSN('ba-2', 'Podium', 'Finish in the top 3 of a battle.', 'star', [['Top 3 finishes', 1]], msCount(r => r.royale && r.place >= 1 && r.place <= 3), 1, 30),
    MSN('ba-3', 'Knockout', 'Knock out 3 players in battles.', 'target', [['Knockouts', 3]], r => r.royale ? [+r.kos || 0] : null, 1, 40),
    MSN('ba-4', 'Last one standing', 'Win a battle of 4 or more players.', 'flag', [['Wins with 4 or more', 1]], msCount(r => r.royale && msWon(r) && (+r.players || 0) >= 4), 1, 60),
    MSN('ba-crown', 'Champion', 'Win a battle of 8 or more players.', 'crown', [['Wins with 8 or more', 1]], msCount(r => r.royale && msWon(r) && (+r.players || 0) >= 8), 1, 150)] },
  { k: 'mp-online', name: 'Online', col: '#4fd1e8', em: msMx('globe', '#4fd1e8'), gate: 'du-2', blurb: 'Rooms with friends and other players, in any mode you have unlocked.', nodes: [
    MSN('on-1', 'Say hello', 'Play a match in an online room.', 'play', [['Online matches', 1]], r => r.mode === 'online' ? [1] : null, 1, 0),
    MSN('on-2', 'Regular', 'Play 5 online matches.', 'clock', [['Online matches', 5]], r => r.mode === 'online' ? [1] : null, 1, 30),
    MSN('on-3', 'Rival', 'Win an online match.', 'flag', [['Online wins', 1]], msCount(r => r.mode === 'online' && msWon(r)), 1, 40),
    MSN('on-4', 'Host', 'Host an online match with 3 or more players.', 'star', [['Players in your match', 3]], r => r.mode === 'online' && r.host ? [+r.players || 0] : null, 0, 60),
    MSN('on-crown', 'Online master', 'Win 10 online matches.', 'crown', [['Online wins', 10]], msCount(r => r.mode === 'online' && msWon(r)), 1, 150)] },
  { k: 'mp-ranked', name: 'Ranked', col: '#b8a7ff', em: '<i class="mi" data-i="ranked"></i>', gate: 'du-2', blurb: 'Rated duels against players near your level. Climb the grades each season.', nodes: [
    MSN('rk-1', 'First ranked', 'Play a ranked match.', 'play', [['Ranked matches', 1]], r => r.ranked ? [1] : null, 1, 0),
    { ...MSN('rk-2', 'Placed', 'Finish your placement matches to get your first grade.', 'flag', [['Placement matches', 5]], null, 0, 30), live: () => [rkLife().pl] },
    { ...MSN('rk-3', 'Climber', 'Win 10 ranked matches.', 'star', [['Ranked wins', 10]], null, 0, 40), live: () => [rkLifeWins()] },
    { ...MSN('rk-4', 'Grade B', 'Reach grade B in a season.', 'medal', [['Reach grade B', 1]], null, 0, 60), live: () => [rkLife().pk >= 1400 ? 1 : 0] },
    { ...MSN('rk-crown', 'Ranked master', 'Reach grade S in a season.', 'crown', [['Reach grade S', 1]], null, 0, 150), live: () => [rkLife().pk >= 1800 ? 1 : 0] }] },
].map(w => ({ ...w, tab: 'multi' }));
// Shop looks: how the Shop is dressed. Each is a pixel-art trader of our own with their door, shelves, tune and lines (say:
// the day's line, buy: after a sale, no: when you can't afford it). The Book Pedlar is everyone's; the others are paid by
// the last step of a well in Mastery (mode: that mode's prestige well; node: another crown), so they only come from Mastery.
const SHOP_LOOKS = [
  { id: 'pedlar', name: 'The Book Pedlar', blurb: 'A travelling bookseller from a Tuscan village of stone cutters, his basket of books still on his back, at his stall in the square at dusk.',
    say: ['Carried this one over two mountains.', 'Books by the basketful.', 'A good book weighs nothing.', 'New stock at midnight, next town over.', 'No charge for looking.'],
    buy: ['Sold, and worth the walk.', 'A fine choice. Grazie.', 'Wrapped and yours.'], no: ['Not enough, friend. Not yet.', 'A little short. Come back soon.', 'Looking is still free.'] },
  { id: 'copyist', name: 'The Harbour Copyist', mode: 'classic', blurb: 'An ibis-headed scribe copying by lamplight at a window over the night harbour, where the lighthouse burns. Alexandria’s library copied every book that came in on a ship.',
    say: ['Every ship pays in pages.', 'Copied by hand, checked twice.', 'The originals stay here. Mostly.', 'Mind the ink. It isn’t dry yet.', 'New copies at midnight.', 'The case takes accolades only.'],
    buy: ['Sealed and yours.', 'A fair copy, fairly paid.', 'Mind the wax. It’s still warm.'], no: ['Not enough for the ink, I’m afraid.', 'Come back when your ship comes in.', 'The copy will wait for you.'] },
  { id: 'binder', name: 'The Moth Binder', mode: 'puzzle', blurb: 'A moth who used to eat books and now mends them, sewing bindings by candlelight in a bindery full of presses and marbled paper.',
    say: ['I used to eat these. Now I mend them.', 'Every spine sewn by hand.', 'Fresh bindings at midnight.', 'Don’t mind me. The candle is lovely.', 'The case takes accolades only.'],
    buy: ['Sewn, pressed and yours.', 'Lovely. Mind the candle on your way out.', 'I’ll wrap it in marbled paper.'], no: ['Not quite enough, I’m afraid.', 'I can’t take promises. Not any more.', 'Bring a little more, dear.'] },
  { id: 'broker', name: 'The Corvid Broker', mode: 'bounty', blurb: 'A raven who weighs every offer on a brass balance, in an attic full of everything shiny it ever found.',
    say: ['Something shiny for something rare.', 'I weigh every offer.', 'Everything has a price. Even buttons.', 'New finds at midnight.', 'Accolades for the case. Shiny ones.'],
    buy: ['Weighed and sold.', 'Shiny. A pleasure.', 'The scales agree.'], no: ['The scales say no.', 'Too light. Come back heavier.', 'Not shiny enough. Yet.'] },
  { id: 'smuggler', name: 'The Book Smuggler', mode: 'rot', blurb: 'A smuggler of banned books, selling from a barn on a snowy night, his stock sewn into his coat.',
    say: ['Keep your voice down. What are you after?', 'You didn’t get these from me.', 'New stock crosses at midnight.', 'Quick, before the patrol comes by.', 'The case is for accolades.'],
    buy: ['Done. You never saw me.', 'Under your coat. Go.', 'Pleasure. Now keep moving.'], no: ['That won’t cover it.', 'Short. Come back with more.', 'Not for that. Keep walking.'] },
  { id: 'owl', name: 'The Library Owl', node: 'rk-crown', blurb: 'A vast old owl who keeps a library half buried in the sand, weighing every reader from behind a stone desk.',
    say: ['Knowledge has a price.', 'Every book here was carried out of the sand.', 'Read quietly. I am listening.', 'New stock at midnight, if it is worthy.', 'The case is for accolades.'],
    buy: ['Wisely chosen.', 'Take it. Treat it well.', 'A fair price for what it knows.'], no: ['Knowledge is not given away.', 'You lack the price, not the wish.', 'Come back when you can pay.'] },
  { id: 'astro', name: 'The Space Trader', node: 'on-crown', blurb: 'A salvage trader at a station window over a ringed giant, turning a crystal in her metal hand. Her stock comes off wrecks along the freight lanes.',
    say: ['Fresh off the freight lane.', 'Pulled from a wreck, good as new.', 'Mind the airlock on your way out.', 'New salvage docks at midnight.', 'The case is for accolades.'],
    buy: ['Logged and yours.', 'Good trade. Fly safe.', 'Sealed for the trip home.'], no: ['Credits short. No deal.', 'That won’t cover the fuel.', 'Come back when the lane pays.'] },
  { id: 'kraken', name: 'The Sunken Kraken', mode: 'amnesia', blurb: 'An old octopus keeping shop in the hold of a sunken ship, a ware in every arm and the gems in a giant clam.',
    say: ['Everything sinks to me eventually.', 'Salvaged from a hundred wrecks.', 'Mind the barnacles.', 'New wrecks settle at midnight.', 'The case is for accolades.'],
    buy: ['Yours. Mind the water.', 'A fair trade, from the deep.', 'Take it up to the light.'], no: ['Not enough. The sea keeps it.', 'Short. Even the tide comes back.', 'Come back with more.'] },
  { id: 'dread', name: 'The Dungeon Merchant', mode: 'chaos', blurb: 'A masked merchant selling off a stone tomb in a candlelit crypt, where everything costs something.',
    say: ['Everything costs something down here.', 'Found on those who came before you.', 'Don’t mind the cage.', 'New stock comes down at midnight.', 'The case is for accolades.'],
    buy: ['Yours. For now.', 'A fair price, down here.', 'Take it, and go carefully.'], no: ['Not enough. Never enough.', 'You can’t pay for this.', 'Come back with more. If you come back.'] },
  { id: 'skyship', name: 'The Sky Merchant', mode: 'blitz', blurb: 'A sky captain trading off the deck of her airship at sunset, above the clouds.',
    say: ['Mind the edge. It’s a long way down.', 'Fresh from the trade winds.', 'We cast off at midnight with new stock.', 'Hold on to your hat.', 'The case is for accolades.'],
    buy: ['Sold. Fair winds.', 'Stowed and yours.', 'Good trade. Mind the gangplank.'], no: ['That won’t buy passage.', 'Short. Catch me next port.', 'Not enough, friend.'] },
  { id: 'mole', name: 'The Mole Prospector', mode: 'dig', blurb: 'A burly old mole in a miner’s helmet, raking treasure out of a timbered tunnel through seams of gold.',
    say: ['Dug this one up this morning.', 'Gold in the walls, books in the floor.', 'Mind your head on the timbers.', 'New finds come up at midnight.', 'The case is for accolades.'],
    buy: ['Dug up and yours.', 'Good find. Mind the cart.', 'Sold, straight out of the ground.'], no: ['Not enough. Keep digging.', 'Short. The seam can wait.', 'Come back with more.'] },
  { id: 'spider', name: 'The Spider', node: 'ba-crown', blurb: 'A huge old spider who has taken a mine gallery where it broke into a chasm. Her stock comes wrapped in silk, and her young are never far away.',
    say: ['Mind the threads, little fly.', 'Everything here is wrapped for someone.', 'My young do the fetching.', 'New stock is spun at midnight.', 'The case is for accolades.'],
    buy: ['Wrapped and yours.', 'Sold. Mind the threads on your way out.', 'A fair catch.'], no: ['Not enough. Come back plumper.', 'Short. The web can wait.', 'Nothing is free in my web.'] },
  // Legendary looks (leg): bought for accolades when they rotate into the Daily shop's Accolade case.
  { id: 'knight', name: 'The Grand Knight', leg: 1, blurb: 'A towering knight who guards the gate to the dragon’s cave at the end of a torchlit hall. He wakes for anyone who comes to trade.',
    say: ['The gate takes a toll. Gold, or bones.', 'None pass without paying.', 'I have stood here a thousand years.', 'New tolls are set at midnight.', 'The case is for accolades.'],
    buy: ['Paid. You may pass. This once.', 'A fair toll.', 'Take it, and turn back.'], no: ['Not enough. Turn back.', 'The toll stands.', 'Come back with more, or don’t come back.'] },
  { id: 'whale', name: 'The White Whale', leg: 1, blurb: 'A white whale so vast you only ever see its eye, watching from the dark over the deck of the great whaling ship it sank.',
    say: ['Every ship that hunted me is mine now.', 'I have been watching you trade.', 'All of it came down with the ships.', 'New wrecks settle at midnight.', 'The case is for accolades.'],
    buy: ['Take it up to the light.', 'Yours. I will remember.', 'A fair trade, from the deep.'], no: ['Not enough. The sea keeps it.', 'Short. I can wait. I always wait.', 'Come back with more.'] },
  { id: 'wizard', name: 'The Celestial Astronomer', leg: 1, blurb: 'An old astronomer-wizard who keeps shop in the observatory at the top of his sea-cliff tower, under a great brass astrolabe and the open dome. He flies in on his broom.',
    say: ['The stars are set. Now, what do you seek?', 'Every star up there has its price. So does all of this.', 'Mind the telescope. It sees further than you.', 'New stock rises at midnight, with the stars.', 'The case is for accolades.'],
    buy: ['Written in the stars. It is yours.', 'A fine choice. The heavens approve.', 'Take it, and mind the dark.'], no: ['Not enough. The stars can wait.', 'Short. Come back when they align.', 'Your purse is lighter than starlight.'] },
];
const SHOP_LOOK = Object.fromEntries(SHOP_LOOKS.map(l => [l.id, l]));
const shopLookFor = mode => SHOP_LOOKS.find(l => l.mode === mode);
const shopLookNode = l => l.node || (l.mode ? 'pr-' + l.mode + '-crown' : '');
const shopLookAt = id => SHOP_LOOKS.find(l => shopLookNode(l) === id);
const shopLookWell = l => MS_WELLS[MS_NODE[shopLookNode(l)].w];
const SHOP_LOOK_ACC = 100;
const shopLookHow = l => l.leg ? `A legendary look. It comes into the Daily shop’s Accolade case now and then, for ${SHOP_LOOK_ACC} accolades.`
  : `It comes with the last step of the ${msWellName(shopLookWell(l))} well in Mastery.`;
// Prestige: tougher goals in a mode, opened by claiming that mode's crown. Its crown is the mode's prestige star.
const msPrest = (p, k, mode, cs) => [
  MSN(`${p}-1`, 'Seasoned', `Play 25 games of ${mode}.`, 'play', [[`${mode} games`, 25]], msInMode(k, () => [1]), 1, 50),
  MSN(`${p}-2`, 'Long words', `Spell 3 words of 7 or more letters in one ${mode} run.`, 'long', [['Words of 7 or more letters', 3]], msInMode(k, r => [msLenAtLeast(r, 7)]), 0, 75),
  MSN(`${p}-3`, 'Battle-tested', `Win 5 battles in ${mode}.`, 'flag', [[`${mode} battle wins`, 5]], msInMode(k, r => [r.royale && msWon(r) ? 1 : 0]), 1, 100),
  MSN(`${p}-4`, 'Record run', `Score ${msFmt(cs * 1.5)} in one ${mode} run.`, 'star', [['Points in one run', cs * 1.5]], msInMode(k, r => [+r.score || 0]), 0, 150),
  MSN(`${p}-crown`, `${mode} prestige`, `Score ${msFmt(cs * 2)} in one ${mode} run.`, 'crown', [['Points in one run', cs * 2]], msInMode(k, r => [+r.score || 0]), 0, 250)];
const MS_PRESTIGE = MS_TREES.map(t => ({ k: 'pr-' + t.k, mode: t.k, tab: 'prestige', name: t.name, col: t.col, gate: t.nodes[MS_STEPS - 1].id,
  em: `<i class="mi" data-i="${t.k}"><b class="ms-pb">${msSvg('pstar')}</b></i>`, blurb: `Tougher goals in ${t.name}, once you have mastered it.${shopLookFor(t.k) ? ` Its last step pays a shop look: ${shopLookFor(t.k).name}.` : ''}`,
  nodes: msPrest('pr-' + t.k, t.k, t.name, t.nodes[MS_STEPS - 1].reqs[0][1]) }));
const MS_WELLS = [...MS_TREES, ...MS_MULTI, ...MS_PRESTIGE], MS_WELL = {}, MS_NODE = {};
MS_WELLS.forEach((w, wi) => { MS_WELL[w.k] = w; w.nodes.forEach((n, i) => { Object.assign(n, { w: wi, i, kind: i === MS_STEPS - 1 ? 'crown' : 'sq' }); MS_NODE[n.id] = n; }); });
const msWOf = n => MS_WELLS[n.w];
const msCrown = w => w.nodes[MS_STEPS - 1];
const msPrev = n => n.i ? msWOf(n).nodes[n.i - 1] : null;
const msNext = n => n.i < MS_STEPS - 1 ? msWOf(n).nodes[n.i + 1] : null;

// Daily quests (3 a day: 10, 20 and 30 points, 30, 40 and 50 gems) and weekly quests (4 a week: 60 points and 150
// gems each) fill this week's track. Every run pays gems too (runGems: 2 to 60, about 15 to 25 for a typical run),
// so a day's dailies pay 120 and a weekly 150 to stay worth chasing. The track's last tier, the accolade, needs half
// of what dailies can give in a week plus every weekly:
// 420 / 2 + 240 = 450 points, 10 tiers of 45. The week starts on Monday, local time.
const MS_DAILY = [
  { id: 'd1', name: 'Today’s drop', desc: 'Play Today’s drop.', ic: 'cal', goal: 1, pts: 10, gems: 30, unit: 'Today’s drop played', f: r => r.mode === 'daily' ? 1 : 0 },
  { id: 'd2', name: 'Long words', desc: 'Spell 10 words of 5 or more letters.', ic: 'star', goal: 10, pts: 20, gems: 40, unit: 'Words of 5 or more letters', f: r => msLenAtLeast(r, 5) },
  { id: 'd3', name: 'Big score', desc: 'Score 4,000 in one run.', ic: 'bolt', goal: 4000, pts: 30, gems: 50, unit: 'Best run today', max: true, f: r => +r.score || 0 },
];
const MS_WEEKLY = [
  { id: 'w1', name: 'Regular', desc: 'Play 20 games in any mode.', ic: 'play', goal: 20, pts: 60, gems: 150, unit: 'Games played', f: () => 1 },
  { id: 'w2', name: 'Banker', desc: 'Cash in 25 gold words.', ic: 'target', goal: 25, pts: 60, gems: 150, unit: 'Gold words cashed in', f: r => +r.cashed || 0 },
  { id: 'w3', name: 'Competitor', desc: 'Win 5 Duels or battles.', ic: 'swords', goal: 5, pts: 60, gems: 150, unit: 'Duels and battles won', f: r => (r.mode === 'bot' || r.mode === 'online') && msWon(r) ? 1 : 0 },
  { id: 'w4', name: 'Climber', desc: 'Claim 2 mastery steps.', ic: 'wells', goal: 2, pts: 60, gems: 150, unit: 'Mastery steps claimed', f: () => 0 },
];
const MS_QUEST = {}; [...MS_DAILY, ...MS_WEEKLY].forEach(q => { MS_QUEST[q.id] = q; q.k = MS_DAILY.includes(q) ? 'd' : 'w'; });
const MS_DAYS = 7, MS_DAILY_MAX = MS_DAILY.reduce((a, q) => a + q.pts, 0) * MS_DAYS, MS_WEEKLY_MAX = MS_WEEKLY.reduce((a, q) => a + q.pts, 0);
const MS_TRACK_MAX = MS_DAILY_MAX / 2 + MS_WEEKLY_MAX, MS_TIER_GEMS = [20, 20, 30, 30, 40, 40, 50, 50, 60, 0], MS_TIERS = MS_TIER_GEMS.length, MS_STEP_PTS = MS_TRACK_MAX / MS_TIERS;
const MS_QCOL = { d: '#58c4e0', w: '#b8a7ff', t: '#ffc94a' };

// ---------- saved state ----------
// c: steps claimed (when), v: each step's progress, u: modes bought with tokens, acc: weeks whose accolade you
// earned, q: this week's quests (day, today's dailies, week, weeklies, daily points by day, tiers claimed).
var msSt = null;
function msClean(o) {
  const ob = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {}, num = v => Object.fromEntries(Object.entries(ob(v)).filter(([, x]) => Number.isFinite(+x)).map(([k, x]) => [k, +x]));
  o = ob(o); const q = ob(o.q), vals = {};
  for (const [id, a] of Object.entries(ob(o.v))) if (MS_NODE[id] && Array.isArray(a)) vals[id] = a.map(x => Math.max(0, +x || 0));
  return { c: Object.fromEntries(Object.entries(num(o.c)).filter(([id]) => MS_NODE[id])), v: vals, u: Object.fromEntries(Object.keys(ob(o.u)).filter(k => MS_MODES.includes(k)).map(k => [k, 1])),
    acc: Object.fromEntries(Object.keys(ob(o.acc)).filter(k => MS_DAY_RE.test(k)).map(k => [k, 1])),
    q: { day: MS_DAY_RE.test(q.day) ? q.day : '', d: num(q.d), wk: MS_DAY_RE.test(q.wk) ? q.wk : '', w: num(q.w), dd: num(q.dd), tc: Math.max(0, Math.min(MS_TIERS, Math.floor(+q.tc || 0))) } };
}
function msS() {
  if (msSt) return msSt;
  let o = null; try { o = JSON.parse(store.get(MS_KEY) || 'null'); } catch { o = null; }
  msSt = msClean(o); msRoll(true);
  return msSt;
}
function msSave() { store.set(MS_KEY, JSON.stringify(msS())); }
// Two devices: every claim and unlock is kept, progress keeps the higher value, and this week's quests merge.
function mergeMastery(a, b) {
  const x = msClean(a), y = msClean(b), out = msClean({});
  for (const s of [x, y]) {
    for (const [id, t] of Object.entries(s.c)) out.c[id] = out.c[id] ? Math.min(out.c[id], t) : t;
    for (const [id, v] of Object.entries(s.v)) out.v[id] = v.map((n, j) => Math.max(n, +(out.v[id] || [])[j] || 0));
    Object.assign(out.u, s.u); Object.assign(out.acc, s.acc);
  }
  const [qa, qb] = x.q.wk === y.q.wk ? [x.q, y.q] : x.q.wk > y.q.wk ? [x.q, null] : [y.q, null];
  out.q = { ...qa, d: { ...qa.d }, w: { ...qa.w }, dd: { ...qa.dd } };
  if (qb) {
    if (qb.day > qa.day) { out.q.day = qb.day; out.q.d = { ...qb.d }; } else if (qb.day === qa.day) for (const [k, v] of Object.entries(qb.d)) out.q.d[k] = Math.max(+out.q.d[k] || 0, v);
    for (const [k, v] of Object.entries(qb.w)) out.q.w[k] = Math.max(+out.q.w[k] || 0, v);
    for (const [k, v] of Object.entries(qb.dd)) out.q.dd[k] = Math.max(+out.q.dd[k] || 0, v);
    out.q.tc = Math.max(qa.tc, qb.tc);
  }
  return out;
}
// Dates: today and the Monday this week started on, both local.
const msDayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function msWeekStart(d = new Date()) { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate()); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m; }
// A new day clears the dailies; a new week clears the weeklies, the track and its daily points.
function msRoll(quiet) {
  const S = msSt || msS(), now = new Date(), day = msDayStr(now), wk = msDayStr(msWeekStart(now));
  let ch = false;
  if (S.q.wk !== wk) { S.q.wk = wk; S.q.w = {}; S.q.dd = {}; S.q.tc = 0; ch = true; }
  if (S.q.day !== day) { S.q.day = day; S.q.d = {}; ch = true; }
  if (ch && !quiet) msSave();
  return ch;
}
const msUntil = ms => { const m = Math.max(1, Math.ceil(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `${d}d ${h}h` : h ? `${h}h ${m % 60}m` : `${m}m`; };
const msDayLeft = () => { const n = new Date(); return msUntil(new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1) - n); };
const msWeekLeft = () => { const m = msWeekStart(); m.setDate(m.getDate() + 7); return msUntil(m - new Date()); };
const msWeekDay = () => (new Date().getDay() + 6) % 7 + 1;

// ---------- reading it ----------
const msPro = () => prog().level !== 'new';
function msOpenW(w) {
  if (w.tab === 'modes') return msPro() || w.k === 'classic' || !!msS().u[w.k] || !!prog().unl[w.k];
  if (w.tab === 'prestige') return !!msS().c[w.gate];
  if (w.soon) return false;
  if (w.gate) return msPro() || !!msS().c[w.gate] || !!prog().unl.online;
  return true;
}
const msOpenMode = k => msOpenW(MS_WELL[k]);
const msMastered = w => !!msS().c[msCrown(w).id];
const msTokens = () => Math.max(0, MS_TREES.filter(msMastered).length - Object.keys(msS().u).length);
const msVal = (n, j) => n.live ? n.live()[j] || 0 : +((msS().v[n.id] || [])[j]) || 0;
const msMet = n => n.reqs.every(([, g], j) => msVal(n, j) >= g);
const msFrac = n => n.reqs.reduce((a, [, g], j) => a + Math.min(1, msVal(n, j) / g), 0) / n.reqs.length;
const msFracOf = (n, v) => n.reqs.reduce((a, [, g], j) => a + Math.min(1, (+v[j] || 0) / g), 0) / n.reqs.length;
function msStatus(n) {
  if (msS().c[n.id]) return 'claimed';
  const p = msPrev(n);
  if (!msOpenW(msWOf(n)) || (p && !msS().c[p.id])) return 'locked';
  return msMet(n) ? 'ready' : 'open';
}
const msReady = () => MS_WELLS.filter(msOpenW).map(w => w.nodes.find(n => !msS().c[n.id])).filter(n => n && msStatus(n) === 'ready');
const msQVal = q => Math.min(q.goal, +(q.k === 'd' ? msS().q.d : msS().q.w)[q.id] || 0), msQDone = q => msQVal(q) >= q.goal;
const msDailyPts = () => Object.values(msS().q.dd).reduce((a, b) => a + (+b || 0), 0);
const msWeeklyPts = () => MS_WEEKLY.filter(msQDone).reduce((a, q) => a + q.pts, 0);
const msQPts = () => Math.min(MS_TRACK_MAX, msDailyPts() + msWeeklyPts());
function msTierSt(i) { const pts = msQPts(), tc = msS().q.tc; if (i <= tc) return 'claimed'; if (pts >= i * MS_STEP_PTS) return 'ready'; return i === Math.floor(pts / MS_STEP_PTS) + 1 ? 'open' : 'locked'; }
const msReadyTiers = () => Array.from({ length: MS_TIERS }, (_, j) => j + 1).filter(i => msTierSt(i) === 'ready');
const msAccolades = () => Object.keys(msS().acc).length;

// ---------- after a run ----------
// Every open well's unclaimed steps take the run (so a later step can already be done when you reach it), then
// the daily and weekly quests. Returns lines for the results screen.
function msQBump(q, by, news) {
  const S = msS(), m = q.k === 'd' ? S.q.d : S.q.w, was = msQDone(q);
  m[q.id] = Math.min(q.goal, q.max ? Math.max(+m[q.id] || 0, by) : (+m[q.id] || 0) + by);
  if (was || !msQDone(q)) return;
  if (q.k === 'd') S.q.dd[S.q.day] = (+S.q.dd[S.q.day] || 0) + q.pts;
  // Paid once per day (dailies) or week (weeklies), keyed so two devices don't pay it twice.
  if (q.gems) { const P = prog(); P.earn['mq:' + (q.k === 'd' ? S.q.day : S.q.wk) + ':' + q.id] = q.gems; saveProg(); }
  if (news) news.push(`Quest done: ${q.name} · +${q.gems} gems · +${q.pts} track points`);
}
function msAfterRun(r) {
  const news = [];
  if (!r || r.quit || (game && game.tut)) return news;
  msRoll();
  const S = msS(), was = new Set(msReady().map(n => n.id)), tiersWere = msReadyTiers().length;
  for (const w of MS_WELLS) {
    if (!msOpenW(w)) continue;
    for (const n of w.nodes) {
      if (S.c[n.id] || !n.f) continue;
      const v = n.f(r); if (!v) continue;
      const old = S.v[n.id] || [];
      if (n.sum) S.v[n.id] = n.reqs.map(([, g], j) => Math.min(g, (+old[j] || 0) + (+v[j] || 0)));
      else if (msFracOf(n, v) > msFracOf(n, old)) S.v[n.id] = n.reqs.map(([, g], j) => Math.min(g, +v[j] || 0));
    }
  }
  for (const q of [...MS_DAILY, ...MS_WEEKLY]) { const x = q.f(r); if (x > 0) msQBump(q, x, news); }
  msSave();
  for (const n of msReady()) if (!was.has(n.id)) news.push(`Mastery: ${n.name} is ready to claim`);
  if (msReadyTiers().length > tiersWere) news.push('Mastery: a track tier is ready to claim');
  return news;
}

// Mastery page: a rail (Gamemodes, Multiplayer, Prestige, Quests), a Next up bar over a row of wells (open wells on
// the left) or the quest track, and a side bar with the selected step. On a phone the side bar opens over the page.
const MS_TABS = {
  modes: { name: 'Gamemodes', icon: 'wells' },
  multi: { name: 'Multiplayer', icon: 'players' },
  prestige: { name: 'Prestige', icon: 'medal' },
  quests: { name: 'Quests', icon: 'quests' },
};
const MS_ST_NAME = { locked: 'Coming up', open: 'Next up', ready: 'Ready to claim', claimed: 'Claimed' };
const msUI = { view: 'modes', sel: '', qsel: 'track', drawn: '', fresh: null, freeing: new Set() };
const msq = s => pgBody.querySelector(s);
const msPhone = () => { const r = msq('#msRoot'); return !!r && r.clientWidth <= 760; };
const msAnim = (el, ks, o) => { if (el && !fxCalm()) el.animate(ks, o); };
const msSorted = tab => { const ws = MS_WELLS.filter(w => w.tab === tab); return [...ws.filter(msOpenW), ...ws.filter(w => !msOpenW(w))]; };
const msWellName = w => w.tab === 'prestige' ? `${w.name} prestige` : w.name;
const msOpensBy = n => MS_WELLS.filter(x => x.gate === n.id && !msOpenW(x));
const msCanUnlock = () => !msPro() && MS_TREES.some(t => !msOpenW(t));

// A step is a square tile: a dark tile with the step's icon, in a bevel that fills with progress (--p).
function msTile(o) {
  const p = o.st === 'claimed' || o.st === 'ready' ? 100 : o.st === 'open' ? Math.round(Math.min(1, o.f || 0) * 100) : 0;
  const cls = `ms-tl ms-${o.kind} ms-st-${o.st}${o.sel ? ' ms-sel' : ''}${o.mini ? ' ms-mini' : ''}${o.drop != null ? ' ms-drop' : ''}`;
  const sty = `--mc:${o.col};--msp:${p}%${o.drop != null ? `;--d:${o.drop}ms;--i:${o.i || 0}` : ''}`;
  const inner = `<span class="ms-fc">${msSvg(o.ic)}</span>`;
  const attr = o.data || (o.id ? `data-id="${o.id}"` : '');
  return attr ? `<button class="${cls}" type="button" ${attr} style="${sty}" title="${esc(o.title || '')}" aria-label="${esc(o.label)}">${inner}</button>`
    : `<span class="${cls}" style="${sty}" aria-hidden="true">${inner}</span>`;
}
function msTileHtml(n, opts = {}) {
  const w = msWOf(n), st = msStatus(n);
  return msTile({ st, kind: n.kind, ic: n.ic, f: msFrac(n), col: w.col, id: opts.mini ? null : n.id, sel: !opts.mini && msUI.sel === n.id, mini: opts.mini, drop: opts.drop, i: n.i,
    title: n.name, label: `${w.name}, step ${n.i + 1} of ${MS_STEPS}: ${n.name}. ${MS_ST_NAME[st]}` });
}
// After a claim: the trail into the claimed step draws in, the step flashes, the trail on to the next step draws
// itself in, and the next step wakes up. axis 'y' for a well, 'x' for the quest track.
function msStepFx(el, nxt, axis) {
  if (!el || fxCalm()) return;
  const trOf = t => t && t.previousElementSibling && t.previousElementSibling.classList.contains('ms-tr') ? t.previousElementSibling : null;
  const S = axis === 'y' ? 'scaleY' : 'scaleX', O = axis === 'y' ? 'center top' : 'left center', above = trOf(el), below = trOf(nxt);
  if (above) { above.style.transformOrigin = O; above.animate([{ transform: `${S}(0)` }, { transform: 'none' }], { duration: 280, easing: 'ease-out', fill: 'backwards' }); }
  el.animate([{ transform: 'none', filter: 'none' }, { transform: 'scale(1.14)', filter: 'brightness(1.8)', offset: .35 }, { transform: 'none', filter: 'none' }], { duration: 520, delay: 180, easing: 'ease-out' });
  if (below) { below.style.transformOrigin = O; below.animate([{ transform: `${S}(0)` }, { transform: 'none' }], { duration: 340, delay: 600, easing: 'ease-in-out', fill: 'backwards' }); }
  if (nxt) nxt.animate([{ filter: 'grayscale(1) brightness(.5)', transform: 'scale(.86)' }, { filter: 'brightness(1.45)', transform: 'scale(1.08)', offset: .6 }, { filter: 'none', transform: 'none' }],
    { duration: 560, delay: 900, easing: 'ease-out', fill: 'backwards' });
}
// The trail between two steps: gold once the lower one is claimed, a moving arrow into the step you're on, dashes after that.
const msTrail = (a, b) => msS().c[b.id] ? 'gold' : msS().c[a.id] ? 'lead' : 'off';
function msWellHtml(w, tk) {
  const open = msOpenW(w), m = msMastered(w), done = w.nodes.filter(n => msS().c[n.id]).length, fresh = msUI.fresh === w.k, freeing = open && msUI.freeing.has(w.k);
  // A well that has just come free (.ms-freeing) is drawn open with its steps' faces fading in.
  const d0 = freeing ? 200 : 0, anim = fresh || freeing, can = w.tab === 'modes' && tk > 0;
  const body = open
    ? w.nodes.map((n, i) => (i ? `<i class="ms-tr ms-tr-${msTrail(w.nodes[i - 1], n)}${anim ? ' ms-drop' : ''}" style="--mc:${w.col};--d:${d0 + i * 60}ms"></i>` : '')
      + msTileHtml(n, { drop: freeing ? d0 + i * 60 : fresh ? i * 60 : undefined })).join('')
    : w.nodes.map((n, i) => (i ? '<i class="ms-tr ms-tr-stone"></i>' : '')
      + `<button class="ms-tl ms-${n.kind} ms-st-locked ms-sealed" type="button" data-seal="${w.k}" data-i="${i}" style="--mc:${w.col};--msp:0%;--i:${i}" title="${w.soon ? 'Coming soon' : can ? 'Unlock it with a mastery token' : 'Locked: see what opens it'}" aria-label="${esc(w.name)}, step ${i + 1}: ${w.soon ? 'coming soon' : can ? 'locked. Unlock it with a mastery token' : 'locked'}"><span class="ms-fc">${msSvg(w.soon ? 'clock' : 'lock')}</span></button>`).join('');
  return `<section class="ms-wl${open ? '' : ' ms-lk'}${m ? ' ms-done' : ''}${freeing ? ' ms-freeing' : ''}${msUI.sel === 'gate:' + w.k ? ' ms-wsel' : ''}" data-well="${w.k}" style="--mc:${w.col}">`
    + `<button class="ms-wl-hd" type="button" data-gate="${w.k}" aria-label="${esc(w.name)}: ${m ? 'complete' : open ? `${done} of ${MS_STEPS} claimed` : w.soon ? 'coming soon' : 'locked'}"><span class="ms-wl-em">${w.em}${m ? `<i class="ms-wl-cr">${msSvg('crown')}</i>` : ''}</span><b>${esc(w.name)}</b></button>`
    + `<div class="ms-wl-bd">${body}</div></section>`;
}
// The one thing to do now in this tab: a step ready to claim, then a token to spend, then the open step you're closest to.
function msNextUp(tab) {
  const ws = MS_WELLS.filter(w => w.tab === tab);
  const cur = ws.filter(msOpenW).map(w => w.nodes.find(n => !msS().c[n.id])).filter(Boolean);
  const r = cur.find(n => msStatus(n) === 'ready'); if (r) return { k: 'ready', n: r };
  if (tab === 'modes') { const tk = msTokens(); if (tk && msCanUnlock()) return { k: 'token', tk }; }
  if (cur.length) return { k: 'open', n: cur.slice().sort((a, b) => msFrac(b) - msFrac(a))[0] };
  if (tab === 'prestige' && ws.some(w => !msOpenW(w))) return { k: 'pre', any: ws.some(msOpenW) };
  return { k: 'done' };
}
function msDefaultSel(tab) {
  const x = msNextUp(tab);
  if (x.n) return x.n.id;
  if (x.k === 'token') return 'hub';
  const ws = msSorted(tab); return 'gate:' + (ws.find(w => !msOpenW(w)) || ws[0]).k;
}
const msGoBtn = n => {
  const w = msWOf(n);
  if (n.id === 'cl-first' && !prog().tut && !msPro()) return `<button class="ms-go ms-alt" type="button" data-tutorial="1">${msSvg('cap')}Tutorial</button>`;
  if (w.tab === 'modes' || w.tab === 'prestige') return `<button class="ms-go ms-alt" type="button" data-playmode="${w.tab === 'modes' ? w.k : w.mode}">${msSvg('play')}Play</button>`;
  return `<button class="ms-go ms-alt" type="button" data-show="${n.id}">Details</button>`;
};
function msNextHtml() {
  const tab = msUI.view, x = msNextUp(tab);
  if (x.k === 'token') return `<div class="ms-nx ms-gold"><span class="ms-nx-ic">${msSvg('token')}</span><span class="ms-nx-t"><small>You have ${x.tk} mastery token${x.tk === 1 ? '' : 's'}</small><b>Spend it on any stone well. Its mode and its steps open.</b></span><button class="ms-go" type="button" data-hub="1">Unlock a new mode</button></div>`;
  if (x.k === 'pre') return `<div class="ms-nx" style="--mc:#f1cf74"><span class="ms-nx-ic">${msSvg('pstar')}</span><span class="ms-nx-t"><small>Prestige</small><b>${x.any ? 'Clear another mode’s well in Gamemodes to open its prestige well.' : 'Clear a mode’s well to the end in Gamemodes to open its prestige well.'}</b></span><button class="ms-go ms-alt" type="button" data-view="modes">Go to Gamemodes</button></div>`;
  if (x.k === 'done') return `<div class="ms-nx ms-gold"><span class="ms-nx-ic">${msSvg('crown')}</span><span class="ms-nx-t"><small>All done</small><b>${tab === 'modes' ? 'Every mode is mastered.' : tab === 'multi' ? 'Every multiplayer well is complete.' : 'Every prestige well is complete.'}</b></span></div>`;
  const n = x.n, w = msWOf(n), tok = n.kind === 'crown' && tab === 'modes';
  if (x.k === 'ready') return `<div class="ms-nx ms-gold" style="--mc:${w.col}"><span class="ms-nx-ic">${msTileHtml(n, { mini: 1 })}</span><span class="ms-nx-t"><small>Ready to claim · ${esc(w.name)}</small><b>${esc(n.name)} <em>${tok ? 'Earns a mastery token.' : esc(n.desc)}</em></b></span><button class="ms-go" type="button" data-claim="${n.id}">${tok ? msSvg('token') : ''}Claim</button></div>`;
  const g = n.reqs[0][1], pr = n.reqs.length === 1 && g > 1 ? ` <em>${msFmt(Math.min(msVal(n, 0), g))} / ${msFmt(g)}</em>` : '';
  return `<div class="ms-nx" style="--mc:${w.col}"><span class="ms-nx-ic">${msTileHtml(n, { mini: 1 })}</span><span class="ms-nx-t"><small>Next up · ${esc(w.name)}</small><b>${esc(n.desc)}${pr}</b></span>${msGoBtn(n)}</div>`;
}
function msRenderMap() {
  const map = msq('#msMap'), old = map.querySelector('.ms-wells'), sl = old && msUI.drawn === msUI.view ? old.scrollLeft : 0, tk = msCanUnlock() ? msTokens() : 0, ws = msSorted(msUI.view);
  map.innerHTML = msNextHtml() + `<div class="ms-wells" style="--n:${ws.length}">${ws.map(w => msWellHtml(w, tk)).join('')}</div>`;
  map.querySelector('.ms-wells').scrollLeft = sl; msUI.drawn = msUI.view;
  map.querySelectorAll('.ms-freeing').forEach(el => msUI.freeing.delete(el.dataset.well));
}
// Bring the selected well into view when the row scrolls (phone, narrow windows).
function msFocusSel(smooth = true) {
  if (msUI.view === 'quests') return msFocusTrack(smooth);
  const W = msq('.ms-wells'); if (!W) return;
  const k = msUI.sel === 'hub' ? null : msUI.sel.startsWith('gate:') ? msUI.sel.slice(5) : MS_NODE[msUI.sel] ? msWOf(MS_NODE[msUI.sel]).k : null;
  const el = k ? W.querySelector(`[data-well="${k}"]`) : W.querySelector('.ms-wl.ms-lk');
  if (!el) return;
  const l = el.offsetLeft - 12, r = el.offsetLeft + el.offsetWidth + 12;
  if (l < W.scrollLeft || r > W.scrollLeft + W.clientWidth) W.scrollTo({ left: Math.max(0, l), behavior: smooth && !fxCalm() ? 'smooth' : 'auto' });
}
function msRewards(n) {
  const w = msWOf(n), out = [];
  if (n.kind === 'crown' && w.tab === 'modes') out.push(`<span class="ms-chip">${msSvg('token')}1 mastery token</span>`);
  if (n.gems) out.push(`<span class="ms-chip">${msSvg('gem', 'ms-gmi')}${n.gems} gems</span>`);
  if (n.kind === 'crown' && w.tab === 'prestige') out.push(`<span class="ms-chip">${msSvg('pstar', 'ms-goldic')}${esc(w.name)} prestige star</span>`);
  const sl = n.kind === 'crown' && shopLookAt(n.id);
  if (sl) out.push(`<span class="ms-chip">${msSvg('shop')}${esc(sl.name)} shop look</span>`);
  return out.length ? `<div class="ms-chips">${out.join('')}</div>` : '<p class="ms-none">No reward of its own. It opens the next step.</p>';
}
const msBack = (t = 'the wells') => `<button class="ms-back" type="button" data-back="1">${msSvg('back')}Back to ${t}</button>`;
function msRenderSide() {
  const side = msq('#msSide');
  if (msUI.view === 'quests') { side.innerHTML = msQuestSide(); return; }
  if (msUI.sel === 'hub') { side.style.setProperty('--mc', '#f1cf74'); side.innerHTML = msHubSide(); return; }
  if (msUI.sel.startsWith('gate:')) { const w = MS_WELL[msUI.sel.slice(5)]; side.style.setProperty('--mc', w.col); side.innerHTML = msGateSide(w); return; }
  const n = MS_NODE[msUI.sel], w = msWOf(n), st = msStatus(n), lk = !msOpenW(w), p = msPrev(n), nx = msNext(n), also = msOpensBy(n);
  side.style.setProperty('--mc', w.col);
  const reqs = n.reqs.map(([lb, g], j) => {
    const v = st === 'claimed' ? g : Math.min(msVal(n, j), g), ok = v >= g;
    return `<li class="${ok ? 'ms-ok' : ''}"><span class="ms-rq-l">${ok ? msSvg('check') : ''}<span>${esc(lb)}</span></span><b>${g === 1 ? (ok ? 'Done' : 'Not yet') : `${msFmt(v)} / ${msFmt(g)}`}</b><span class="ms-bar"><i style="width:${Math.round(v / g * 100)}%"></i></span></li>`;
  }).join('');
  const opens = lk ? `<p class="ms-t">${esc(msWellName(w))} is locked.</p>` : p && !msS().c[p.id] ? `<p class="ms-t">Claim <b>${esc(p.name)}</b>, the step above, first.</p>` : '';
  const after = nx ? esc(nx.name) : w.tab === 'modes' ? (msCanUnlock() ? 'A mastery token, to unlock any mode you choose' : `${esc(w.name)}’s prestige well`) : w.tab === 'prestige' ? `${esc(w.name)}’s prestige star` : 'This is the last step in the well';
  const tok = n.kind === 'crown' && w.tab === 'modes' && msCanUnlock();
  const btn = st === 'ready' ? `<button class="ms-claim" type="button" data-doclaim="${n.id}">${tok ? msSvg('token') : ''}Claim</button>`
    : lk ? `<button class="ms-claim" type="button" data-sel="gate:${w.k}">See how to open ${esc(msWellName(w))}</button>`
    : `<button class="ms-claim" type="button" disabled>${st === 'claimed' ? 'Claimed' : 'Claim'}</button>`;
  const play = st === 'open' || (st === 'locked' && !lk) ? msGoBtn(n).replace('ms-go ms-alt', 'ms-claim ms-alt').replace('>Details<', ' hidden>Details<') : '';
  const hint = st === 'open' ? '<p class="ms-hint">Claim lights up when every goal is done.</p>' : st === 'locked' && !lk ? '<p class="ms-hint">Claim the step above it to open this one.</p>' : '';
  side.innerHTML = `<div class="ms-sd-body">${msBack()}
      <p class="ms-eye">${esc(msWellName(w))} · ${n.kind === 'crown' ? `Crown, step ${MS_STEPS} of ${MS_STEPS}` : `Step ${n.i + 1} of ${MS_STEPS}`}</p>
      <div class="ms-hero">${msTileHtml(n, { mini: 1 })}<div><h3>${esc(n.name)}</h3><span class="ms-pill ms-p-${st}">${lk ? 'Well locked' : MS_ST_NAME[st]}</span></div></div>
      <p class="ms-desc">${esc(n.desc)}</p>
      <div><h4>Goals</h4><ul class="ms-reqs">${reqs}</ul></div>
      ${opens ? `<div><h4>To open it</h4>${opens}</div>` : ''}
      <div><h4>Rewards</h4>${msRewards(n)}</div>
      <div><h4>Leads to</h4><p class="ms-t">${after}</p>${also.length ? `<p class="ms-t">Also opens ${also.map(x => `<b>${esc(msWellName(x))}</b>`).join(', ')}${also[0].tab !== w.tab ? ` in ${MS_TABS[also[0].tab].name}` : ''}.</p>` : ''}</div>
    </div>
    <div class="ms-sd-foot">${play}${btn}${hint}</div>`;
}
function msHubSide() {
  const tk = msTokens(), locked = MS_TREES.filter(t => !msOpenW(t));
  return `<div class="ms-sd-body">${msBack()}<p class="ms-eye">Mastery tokens</p>
    <div class="ms-hero"><svg class="ms-ic ms-bigtok" viewBox="0 0 24 24" aria-hidden="true">${MS_IC.token}</svg><div><h3>${tk ? `${tk} token${tk === 1 ? '' : 's'} to spend` : 'No tokens yet'}</h3><span class="ms-pill ms-p-${tk ? 'ready' : 'locked'}">${tk ? 'Ready to spend' : 'Claim a crown'}</span></div></div>
    <p class="ms-desc">Claim the crown at the bottom of any mode’s well to earn a token. Spend it on any locked mode: that opens the mode to play and its well.</p>
    <div><h4>Locked modes · ${locked.length}</h4>${locked.length ? `<ul class="ms-ulist${tk ? ' ms-can' : ''}">${locked.map(t => `<li><button type="button" data-sel="gate:${t.k}">${t.em}${esc(t.name)}<em>${tk ? 'Unlock' : 'Locked'}</em></button></li>`).join('')}</ul>` : '<p class="ms-t">Every mode is unlocked.</p>'}</div>
  </div><div class="ms-sd-foot"></div>`;
}
function msGateSide(w) {
  const open = msOpenW(w), m = msMastered(w), tk = msTokens(), done = w.nodes.filter(n => msS().c[n.id]).length, nextN = w.nodes.find(n => !msS().c[n.id]);
  const pill = m ? `<span class="ms-pill ms-p-claimed">${w.tab === 'modes' ? 'Mastered' : 'Complete'}</span>` : open ? `<span class="ms-pill ms-p-open">${done} of ${MS_STEPS} claimed</span>` : `<span class="ms-pill ms-p-locked">${w.soon ? 'Coming soon' : 'Locked'}</span>`;
  const hero = `<div class="ms-hero"><span class="ms-wic${open ? '' : ' ms-lkd'}" style="--pc:${w.col}">${w.em}</span><div><h3>${esc(msWellName(w))}</h3>${pill}</div></div>`;
  if (!open && w.tab === 'modes') return `<div class="ms-sd-body">${msBack()}<p class="ms-eye">Locked mode</p>${hero}<p class="ms-desc">${esc(w.blurb)}</p>
      <div><h4>Unlocking it opens</h4><ul class="ms-opens">
        <li>${msSvg('play')}<span>${esc(w.name)} to play, solo, against bots and online</span></li>
        <li>${msSvg('crown')}<span>Its well: five steps down to a crown, which earns another token</span></li></ul></div></div>
    <div class="ms-sd-foot">${tk ? `<button class="ms-claim" type="button" data-unlock="${w.k}">${msSvg('token')}Unlock for 1 token</button><p class="ms-hint">You have ${tk} token${tk === 1 ? '' : 's'}.</p>` : '<button class="ms-claim" type="button" disabled>Needs a mastery token</button><p class="ms-hint">Claim the crown of any open mode to earn one.</p>'}</div>`;
  if (!open && w.soon) return `<div class="ms-sd-body">${msBack()}<p class="ms-eye">Coming soon</p>${hero}<p class="ms-desc">${esc(w.blurb)}</p>
      <div><h4>When it arrives</h4><p class="ms-t">Its well opens here, with five steps down to a crown.</p></div></div><div class="ms-sd-foot"></div>`;
  if (!open) {
    // The button goes where you can make progress: the gate step itself, the step you're on before it, or the locked mode.
    const gn = MS_NODE[w.gate], gw = msWOf(gn), cur = gw.nodes.find(n => !msS().c[n.id]) || gn;
    const go = !msOpenW(gw) ? `<button class="ms-claim" type="button" data-gw="${gw.k}">Go to ${esc(gw.name)}</button>`
      : `<button class="ms-claim" type="button" data-go="${msStatus(gn) === 'locked' ? cur.id : gn.id}">Go to ${esc(msStatus(gn) === 'locked' ? gw.name : gn.name)}</button>`;
    return `<div class="ms-sd-body">${msBack()}<p class="ms-eye">Locked</p>${hero}<p class="ms-desc">${esc(w.blurb)}</p>
      <div><h4>To open it</h4><p class="ms-t">Claim <b>${esc(gn.name)}</b>, step ${gn.i + 1} in ${esc(msWellName(gw))}${gw.tab !== w.tab ? ` (${MS_TABS[gw.tab].name})` : ''}. No token needed.</p></div></div>
    <div class="ms-sd-foot">${go}</div>`;
  }
  const eye = w.k === 'classic' && !msPro() ? 'Opened by the tutorial' : w.tab === 'modes' ? 'Mode' : w.tab === 'prestige' ? 'Prestige well' : 'Open';
  return `<div class="ms-sd-body">${msBack()}<p class="ms-eye">${eye}</p>${hero}<p class="ms-desc">${esc(w.blurb)}</p>
      <div><h4>${m ? 'Crown' : 'Next step'}</h4><p class="ms-t">${m ? (w.tab === 'modes' ? 'Claimed. This mode is mastered.' : 'Claimed. This well is complete.') : esc(nextN.name) + ': ' + esc(nextN.desc)}</p></div></div>
    <div class="ms-sd-foot">${m ? '' : `<button class="ms-claim" type="button" data-go="${nextN.id}">Go to ${esc(nextN.name)}</button>`}</div>`;
}

// ---------- the Quests tab ----------
function msQNextHtml() {
  const r = msReadyTiers(), pts = msQPts(), tc = msS().q.tc;
  if (r.length) {
    const g = r.reduce((a, i) => a + MS_TIER_GEMS[i - 1], 0), acc = r.includes(MS_TIERS);
    return `<div class="ms-nx ms-gold" style="--mc:${MS_QCOL.t}"><span class="ms-nx-ic">${msTierTile(r[r.length - 1], { mini: 1 })}</span><span class="ms-nx-t"><small>Ready to claim · Tier${r.length > 1 ? `s ${r[0]} to ${r[r.length - 1]}` : ` ${r[0]}`}</small><b>${acc ? `This week’s accolade${g ? ` and ${g} gems` : ''}` : `${g} gems`}</b></span><button class="ms-go" type="button" data-claimtiers="1">Claim</button></div>`;
  }
  if (tc >= MS_TIERS) return `<div class="ms-nx ms-gold" style="--mc:${MS_QCOL.t}"><span class="ms-nx-ic">${msSvg('laurel', 'ms-goldic')}</span><span class="ms-nx-t"><small>Track complete</small><b>You have this week’s accolade. A new track starts in ${msWeekLeft()}.</b></span></div>`;
  const n = Math.min(MS_TIERS, Math.max(tc, Math.floor(pts / MS_STEP_PTS)) + 1), need = n * MS_STEP_PTS - pts;
  return `<div class="ms-nx" style="--mc:${MS_QCOL.t}"><span class="ms-nx-ic">${msTierTile(n, { mini: 1 })}</span><span class="ms-nx-t"><small>Next tier · Tier ${n} of ${MS_TIERS}</small><b>${need} more points for ${n === MS_TIERS ? 'this week’s accolade' : `${MS_TIER_GEMS[n - 1]} gems`} <em>${pts} / ${n * MS_STEP_PTS}</em></b></span><button class="ms-go ms-alt" type="button" data-tier="${n}">Details</button></div>`;
}
function msTierTile(i, o = {}) {
  const st = msTierSt(i), acc = i === MS_TIERS, pts = msQPts();
  return msTile({ st, kind: acc ? 'crown' : 'sq', ic: acc ? 'laurel' : 'gem', col: MS_QCOL.t, title: acc ? 'Accolade' : `Tier ${i}: ${MS_TIER_GEMS[i - 1]} gems`,
    f: st === 'open' ? (pts - (i - 1) * MS_STEP_PTS) / MS_STEP_PTS : 0, mini: o.mini, data: o.mini ? '' : `data-tier="${i}"`, sel: !o.mini && msUI.qsel === 'tier:' + i,
    label: `Tier ${i} of ${MS_TIERS}, ${i * MS_STEP_PTS} points: ${acc ? 'the accolade' : MS_TIER_GEMS[i - 1] + ' gems'}. ${MS_ST_NAME[st]}` });
}
function msQCard(q) {
  const v = msQVal(q), dn = msQDone(q);
  return `<button class="ms-qc${dn ? ' ms-dn' : ''}${msUI.qsel === 'q:' + q.id ? ' ms-qsel' : ''}" type="button" data-quest="${q.id}" style="--mc:${MS_QCOL[q.k]}">`
    + msTile({ st: dn ? 'claimed' : 'open', kind: 'sq', ic: q.ic, f: v / q.goal, col: MS_QCOL[q.k], mini: 1 })
    + `<span class="ms-qc-t"><b>${esc(q.name)}</b><small>${esc(q.desc)}</small><span class="ms-qc-bar"><i style="width:${Math.round(v / q.goal * 100)}%"></i></span></span>`
    + `<span class="ms-qc-r">${q.gems ? `<em class="ms-gm">${msSvg('gem')}${q.gems}</em>` : ''}<em>+${q.pts} pts</em></span></button>`;
}
function msQList(k) {
  const L = k === 'd' ? MS_DAILY : MS_WEEKLY, done = L.filter(msQDone).length;
  return `<section class="ms-ql" style="--mc:${MS_QCOL[k]}"><div class="ms-ql-hd"><h3>${k === 'd' ? 'Daily quests' : 'Weekly quests'}</h3><span>${done} of ${L.length} done · new in ${k === 'd' ? msDayLeft() : msWeekLeft()}</span></div>${L.map(msQCard).join('')}</section>`;
}
function msRenderQuests() {
  const map = msq('#msMap'), pts = msQPts(), old = map.querySelector('.ms-trk-wrap'), sl = old && msUI.drawn === 'quests' ? old.scrollLeft : 0;
  let trk = '';
  for (let i = 1; i <= MS_TIERS; i++) {
    if (i > 1) { const a = msTierSt(i - 1), b = msTierSt(i); trk += `<i class="ms-tr ms-tr-${b === 'claimed' ? 'gold' : a === 'claimed' || a === 'ready' ? 'lead' : 'off'}"></i>`; }
    trk += msTierTile(i);
  }
  for (let i = 1; i <= MS_TIERS; i++) trk += `<span class="ms-tk-l${pts >= i * MS_STEP_PTS ? ' ms-on' : ''}" style="grid-column:${2 * i - 1}">${i * MS_STEP_PTS}</span>`;
  map.innerHTML = msQNextHtml()
    + `<section class="ms-tkp"><div class="ms-tk-hd"><button type="button" data-track="1">This week’s track</button><span><b>${pts}</b> / ${MS_TRACK_MAX} points</span><span class="ms-tk-rs">${msSvg('clock')}Day ${msWeekDay()} of ${MS_DAYS} · resets in ${msWeekLeft()}</span></div>`
    + `<div class="ms-trk-wrap"><div class="ms-trk" style="--mc:${MS_QCOL.t}">${trk}</div></div></section>`
    + `<div class="ms-qcols">${msQList('d')}${msQList('w')}</div>`;
  map.querySelector('.ms-trk-wrap').scrollLeft = sl; msUI.drawn = 'quests';
}
// Narrow screens: bring the next tier on the track into view.
function msFocusTrack(smooth) {
  const W = msq('.ms-trk-wrap'); if (!W) return;
  const i = msUI.qsel.startsWith('tier:') ? +msUI.qsel.slice(5) : Math.min(MS_TIERS, msS().q.tc + 1), el = W.querySelector(`[data-tier="${i}"]`);
  if (!el) return;
  const x = el.offsetLeft - W.offsetLeft;
  if (x < W.scrollLeft || x + el.offsetWidth > W.scrollLeft + W.clientWidth) W.scrollTo({ left: Math.max(0, x - 60), behavior: smooth && !fxCalm() ? 'smooth' : 'auto' });
}
function msQuestSide() {
  const side = msq('#msSide'), pts = msQPts(), r = msReadyTiers(), back = msBack('the quests');
  const claimBtn = r.length ? `<button class="ms-claim" type="button" data-claimtiers="1">Claim ${r.length > 1 ? `${r.length} tiers` : `tier ${r[0]}`}</button>` : '';
  if (msUI.qsel.startsWith('tier:')) {
    const i = +msUI.qsel.slice(5), st = msTierSt(i), acc = i === MS_TIERS, need = i * MS_STEP_PTS, v = Math.min(pts, need);
    side.style.setProperty('--mc', MS_QCOL.t);
    return `<div class="ms-sd-body">${back}<p class="ms-eye">This week’s track · Tier ${i} of ${MS_TIERS}</p>
      <div class="ms-hero">${msTierTile(i, { mini: 1 })}<div><h3>${acc ? 'Accolade' : `${MS_TIER_GEMS[i - 1]} gems`}</h3><span class="ms-pill ms-p-${st}">${MS_ST_NAME[st]}</span></div></div>
      <p class="ms-desc">Reach ${need} points on this week’s track.</p>
      <div><h4>Goals</h4><ul class="ms-reqs"><li class="${v >= need ? 'ms-ok' : ''}"><span class="ms-rq-l">${v >= need ? msSvg('check') : ''}<span>Points this week</span></span><b>${v} / ${need}</b><span class="ms-bar"><i style="width:${Math.round(v / need * 100)}%"></i></span></li></ul></div>
      <div><h4>Reward</h4><div class="ms-chips">${acc ? `<span class="ms-chip">${msSvg('laurel', 'ms-goldic')}This week’s accolade</span>` : `<span class="ms-chip">${msSvg('gem', 'ms-gmi')}${MS_TIER_GEMS[i - 1]} gems</span>`}</div></div>
      ${acc ? `<div><h4>How to reach it</h4><p class="ms-t">About half of the daily quests (${MS_DAILY_MAX / 2} of ${MS_DAILY_MAX} points) plus every weekly quest (${MS_WEEKLY_MAX}). Accolades can be spent in the Daily shop.</p></div>` : ''}
    </div><div class="ms-sd-foot">${st === 'ready' ? claimBtn : `<button class="ms-claim" type="button" disabled>${st === 'claimed' ? 'Claimed' : 'Claim'}</button>`}${st === 'open' || st === 'locked' ? `<p class="ms-hint">${need - pts} more points to go.</p>` : ''}</div>`;
  }
  if (msUI.qsel.startsWith('q:')) {
    const q = MS_QUEST[msUI.qsel.slice(2)], v = msQVal(q), dn = msQDone(q);
    side.style.setProperty('--mc', MS_QCOL[q.k]);
    return `<div class="ms-sd-body">${back}<p class="ms-eye">${q.k === 'd' ? `Daily quest · new in ${msDayLeft()}` : `Weekly quest · new in ${msWeekLeft()}`}</p>
      <div class="ms-hero">${msTile({ st: dn ? 'claimed' : 'open', kind: 'sq', ic: q.ic, f: v / q.goal, col: MS_QCOL[q.k], mini: 1 })}<div><h3>${esc(q.name)}</h3><span class="ms-pill ms-p-${dn ? 'claimed' : 'open'}">${dn ? 'Done' : 'In progress'}</span></div></div>
      <p class="ms-desc">${esc(q.desc)}</p>
      <div><h4>Goals</h4><ul class="ms-reqs"><li class="${dn ? 'ms-ok' : ''}"><span class="ms-rq-l">${dn ? msSvg('check') : ''}<span>${esc(q.unit)}</span></span><b>${q.goal === 1 ? (dn ? 'Done' : 'Not yet') : `${msFmt(v)} / ${msFmt(q.goal)}`}</b><span class="ms-bar"><i style="width:${Math.round(v / q.goal * 100)}%"></i></span></li></ul></div>
      <div><h4>Rewards</h4><div class="ms-chips">${q.gems ? `<span class="ms-chip">${msSvg('gem', 'ms-gmi')}${q.gems} gems</span>` : ''}<span class="ms-chip">${msSvg('star')}${q.pts} track points</span></div></div>
    </div><div class="ms-sd-foot"><p class="ms-hint">${dn ? 'Done. Its points are on the track.' : 'Its rewards land as soon as it’s done. Nothing to claim.'}</p></div>`;
  }
  const dP = Math.min(MS_DAILY_MAX, msDailyPts()), wP = msWeeklyPts(), tc = msS().q.tc, reached = Math.min(MS_TIERS, Math.floor(pts / MS_STEP_PTS)), na = msAccolades();
  side.style.setProperty('--mc', MS_QCOL.t);
  const row = (lb, v, g) => `<li class="${v >= g ? 'ms-ok' : ''}"><span class="ms-rq-l"><span>${lb}</span></span><b>${v} / ${g}</b><span class="ms-bar"><i style="width:${Math.round(Math.min(1, v / g) * 100)}%"></i></span></li>`;
  return `<div class="ms-sd-body">${back}<p class="ms-eye">This week’s track</p>
    <div class="ms-hero">${msTile({ st: tc >= MS_TIERS ? 'claimed' : 'open', kind: 'crown', ic: 'laurel', f: pts / MS_TRACK_MAX, col: MS_QCOL.t, mini: 1 })}<div><h3>${pts} of ${MS_TRACK_MAX} points</h3><span class="ms-pill ms-p-${tc >= MS_TIERS ? 'claimed' : 'open'}">Tier ${reached} of ${MS_TIERS}</span></div></div>
    <p class="ms-desc">Every daily and weekly quest pays gems when it’s done and adds points here. Every tier pays more gems, and the last tier is this week’s accolade.</p>
    <div><h4>Points this week</h4><ul class="ms-reqs">${row('From daily quests', dP, MS_DAILY_MAX)}${row('From weekly quests', wP, MS_WEEKLY_MAX)}</ul></div>
    <div><h4>The accolade</h4><p class="ms-t">Tier ${MS_TIERS} needs ${MS_TRACK_MAX} points: about half of what daily quests can give this week (${MS_DAILY_MAX / 2} of ${MS_DAILY_MAX}) plus every weekly quest (${MS_WEEKLY_MAX}). You’ve earned ${na} from the track so far.</p></div>
    <div><h4>Resets</h4><p class="ms-t">Daily quests in ${msDayLeft()}. The track and weekly quests in ${msWeekLeft()}.</p></div>
  </div><div class="ms-sd-foot">${claimBtn}</div>`;
}

// ---------- drawing the page ----------
function msHeadAct() {
  const tk = msTokens(), m = MS_TREES.filter(msMastered).length, can = msCanUnlock();
  return (can ? `<button class="ms-tok${tk && can ? ' ms-has' : ''}" type="button" data-mshub="1" aria-label="Mastery tokens: ${tk}. See what they unlock">${msSvg('token')}<span><b>${tk}</b> mastery token${tk === 1 ? '' : 's'}</span></button>` : '')
    + `<span class="ms-gemp" title="Gems">${msSvg('gem', 'ms-gmi')}<span><b>${n0(prog().gems)}</b> gems</span></span><span class="ms-mast"><b>${m}</b> of ${MS_TREES.length} modes mastered</span>`;
}
function msRenderAll() {
  if (curPage !== 'quests' || !msq('#msRoot')) return;
  $('#pgAct').innerHTML = msHeadAct();
  msq('.ms-rail').querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === msUI.view)));
  if (msUI.view === 'quests') msRenderQuests(); else msRenderMap();
  msRenderSide();
}
function msToast(msg) {
  const el = msq('#msToast'); if (!el) return;
  el.textContent = msg; el.classList.add('ms-on'); clearTimeout(msToast.t); msToast.t = setTimeout(() => el.classList.remove('ms-on'), 3400);
}
function msSelect(sel) { msUI.sel = sel; msRenderAll(); msFocusSel(); if (msPhone()) msq('#msRoot').classList.add('ms-sheet'); }
function msSelectQ(x) { msUI.qsel = x; msRenderAll(); msFocusTrack(true); if (msPhone()) msq('#msRoot').classList.add('ms-sheet'); }
function msShowTab(v, sel) {
  msUI.view = v; msq('#msRoot').classList.remove('ms-sheet');
  if (v === 'quests') msUI.qsel = sel || 'track'; else msUI.sel = sel || msDefaultSel(v);
  msRenderAll(); requestAnimationFrame(() => msFocusSel(false));
}
const msGoNode = id => msShowTab(msWOf(MS_NODE[id]).tab, id);
// Claim a step: its gems land at once, a crown in Gamemodes adds a token, and the light moves on to the next step.
function msClaim(id) {
  const n = MS_NODE[id]; if (!n || msStatus(n) !== 'ready') return;
  const S = msS(), w = msWOf(n), also = msOpensBy(n);
  S.c[id] = Date.now();
  for (const x of also) msUI.freeing.add(x.k);
  if (n.gems) { const P = prog(); P.earn['ms:' + id] = n.gems; saveProg(); }
  const qn = []; msQBump(MS_QUEST.w4, 1, qn);
  msSave();
  const extra = (n.gems ? ` +${n.gems} gems.` : '') + (also.length ? ` ${also.map(msWellName).join(', ')} ${also.length === 1 ? 'is' : 'are'} now open${also[0].tab !== w.tab ? ` in ${MS_TABS[also[0].tab].name}` : ''}.` : '') + (qn.length ? ` ${qn[0]}.` : '');
  if (n.kind === 'crown' && w.tab === 'modes') {
    const can = msCanUnlock();
    msToast(`${w.name} mastered.${can ? ' +1 mastery token: spend it on any stone well.' : ''}${extra}`);
    msUI.sel = can ? 'hub' : id;
  } else if (n.kind === 'crown') { const sl = shopLookAt(id); msToast(`${msWellName(w)} complete.${extra}${sl ? ` New shop look: ${sl.name}. Pick it in the Shop.` : ''}`); msUI.sel = id; }
  else { msToast(`Claimed ${n.name}.${extra}`); msUI.sel = msNext(n).id; }
  msq('#msRoot').classList.remove('ms-sheet');
  msRenderAll(); renderQuestTile();
  const map = msq('#msMap');
  msStepFx(map.querySelector(`[data-id="${id}"]`), msNext(n) && map.querySelector(`[data-id="${msNext(n).id}"]`), 'y');
  if (n.kind === 'crown') {
    // Cash in: the gold runs down the well, and a token lands in the header.
    map.querySelectorAll(`[data-well="${w.k}"] .ms-tl, [data-well="${w.k}"] .ms-tr`).forEach((el, i) => msAnim(el, [{ filter: 'none' }, { filter: 'brightness(1.45) drop-shadow(0 0 10px #f1cf74)' }, { filter: 'none' }], { duration: 520, delay: i * 50, easing: 'ease-out' }));
    if (w.tab === 'modes') msAnim($('#pgAct .ms-tok'), [{ transform: 'none' }, { transform: 'scale(1.2)' }, { transform: 'none' }], { duration: 480, delay: 560, easing: 'cubic-bezier(.2,.8,.3,1.2)' });
    msFocusSel();
  }
}
// Spend a token on a locked mode: its steps strain and their locks shrink away, the well slides over to join the
// open ones, and its steps' icons pop in.
// A step of a locked well: with a mastery token (Gamemodes) clicking it unlocks the mode; otherwise it rattles and
// the side card says what opens it.
const MS_RATTLE = [{ translate: '0 0', rotate: '0deg' }, { translate: '-3px 0', rotate: '-3deg' }, { translate: '3px 0', rotate: '3deg' }, { translate: '-3px 0', rotate: '-2deg' }, { translate: '2px 0', rotate: '2deg' }, { translate: '0 0', rotate: '0deg' }];
function msSealClick(k, i) {
  const w = MS_WELL[k]; if (!w || msOpenW(w)) return;
  if (w.tab === 'modes' && msCanUnlock() && msTokens() > 0) return msUnlock(k);
  msSelect('gate:' + k);
  msAnim(msq(`[data-well="${k}"] .ms-sealed[data-i="${i}"]`), MS_RATTLE, { duration: 420, easing: 'ease-in-out' });
}
function msUnlock(k) {
  const w = MS_WELL[k]; if (!w || w.tab !== 'modes' || msOpenW(w) || msTokens() < 1) return;
  const map = msq('#msMap');
  const go = () => {
    const was = {}; map.querySelectorAll('.ms-wl').forEach(el => { was[el.dataset.well] = el.getBoundingClientRect().left; });
    msS().u[k] = 1; msSave(); msUI.fresh = k; msUI.sel = w.nodes[0].id;
    msToast(`${w.name} unlocked: the mode and its well are open.`);
    msRenderAll(); renderQuestTile(); msFocusSel(false);
    if (typeof syncVariant === 'function') syncVariant();
    if (!fxCalm()) map.querySelectorAll('.ms-wl').forEach(el => { const dx = (was[el.dataset.well] ?? 0) - el.getBoundingClientRect().left; if (Math.abs(dx) > 1) el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,.9,.3,1)' }); });
    setTimeout(() => { msUI.fresh = null; }, 1300);
  };
  msq('#msRoot').classList.remove('ms-sheet');
  const sec = map.querySelector(`[data-well="${k}"]`);
  if (fxCalm() || !sec) return go();
  sec.classList.add('ms-breaking');
  setTimeout(go, 860);
}
function msClaimTiers() {
  const r = msReadyTiers(); if (!r.length) return;
  const S = msS(), P = prog(), g = r.reduce((a, i) => a + MS_TIER_GEMS[i - 1], 0), acc = r.includes(MS_TIERS);
  for (const i of r) if (MS_TIER_GEMS[i - 1]) P.earn['mt:' + S.q.wk + ':' + i] = MS_TIER_GEMS[i - 1];
  if (acc) S.acc[S.q.wk] = 1;
  S.q.tc = r[r.length - 1]; saveProg(); msSave();
  msToast(acc ? `Track complete: this week’s accolade is yours${g ? `, with ${g} gems` : ''}. Spend accolades in the Daily shop.` : `Claimed tier${r.length > 1 ? `s ${r[0]} to ${r[r.length - 1]}` : ` ${r[0]}`}: +${g} gems.`);
  msq('#msRoot').classList.remove('ms-sheet'); msUI.qsel = 'track'; msRenderAll(); renderQuestTile();
  const map = msq('#msMap'), last = r[r.length - 1];
  r.slice(0, -1).forEach((i, j) => msAnim(map.querySelector(`[data-tier="${i}"]`), [{ transform: 'scale(1.14)', filter: 'brightness(1.6)' }, { transform: 'none', filter: 'none' }], { duration: 440, delay: j * 90, easing: 'ease-out' }));
  msStepFx(map.querySelector(`[data-tier="${last}"]`), last < MS_TIERS && map.querySelector(`[data-tier="${last + 1}"]`), 'x');
  msAnim($('#pgAct .ms-gemp'), [{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 440, delay: 200, easing: 'cubic-bezier(.2,.8,.3,1.2)' });
}
// Quests page id stays 'quests', so older links (locks, the top bar) land here. pageOpt.q names a well to show.
function renderQuestsPage() {
  msRoll();
  const o = LOCK_Q[pageOpt.q] || pageOpt.q; pageOpt.q = null;
  if (o && MS_WELL[o]) { msUI.view = MS_WELL[o].tab; msUI.sel = 'gate:' + o; }
  // pageOpt.node names a step to show (a closed well shows what opens it).
  if (pageOpt.node && MS_NODE[pageOpt.node]) { const n = MS_NODE[pageOpt.node], w = msWOf(n); msUI.view = w.tab; msUI.sel = msOpenW(w) ? n.id : 'gate:' + w.k; }
  pageOpt.node = null;
  const ok = s => s === 'hub' || (s.startsWith('gate:') && MS_WELL[s.slice(5)]) || MS_NODE[s];
  if (msUI.view !== 'quests' && (!msUI.sel || !ok(msUI.sel))) msUI.sel = msDefaultSel(msUI.view);
  setPgHead('Mastery', msPro() ? 'Work down every mode’s well. Claim a crown to open that mode’s prestige well.' : 'Claim a crown to earn a token. Spend it to unlock any mode.', '');
  msUI.drawn = '';
  pgBody.innerHTML = `<div class="ms-root" id="msRoot"><div class="ms-body">
      <nav class="ms-rail" aria-label="Mastery views">${Object.entries(MS_TABS).map(([v, t]) => `<button class="ms-rt" type="button" data-view="${v}" aria-pressed="false">${msSvg(t.icon)}<span>${t.name}</span></button>`).join('')}</nav>
      <div class="ms-stage"><div class="ms-map" id="msMap"></div></div>
      <aside class="ms-side" id="msSide" aria-live="polite"></aside>
    </div><div class="ms-toast" id="msToast" role="status"></div></div>`;
  const root = msq('#msRoot');
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.seal) msSealClick(d.seal, d.i);
    else if (d.view) msShowTab(d.view);
    else if (d.claimtiers) msClaimTiers();
    else if (d.tier || d.quest || d.track) msSelectQ(d.tier ? 'tier:' + d.tier : d.quest ? 'q:' + d.quest : 'track');
    else if (d.claim || d.doclaim) msClaim(d.claim || d.doclaim);
    else if (d.unlock) msUnlock(d.unlock);
    else if (d.go) msGoNode(d.go);
    else if (d.gw) msShowTab(MS_WELL[d.gw].tab, 'gate:' + d.gw);
    else if (d.back) root.classList.remove('ms-sheet');
    else if (d.playmode) { const k = d.playmode; closeOv(true); quickPick(k); }
    else if (d.tutorial) { closeOv(true); startTutorial('basics', { onboard: true }); }
    else if (d.sel) msSelect(d.sel);
    else if (d.hub) msSelect('hub');
    else if (d.gate) msSelect('gate:' + d.gate);
    else if (d.id || d.show) msSelect(d.id || d.show);
  });
  $('#pgAct').onclick = e => { if (curPage !== 'quests' || !e.target.closest('[data-mshub]')) return; if (msUI.view !== 'modes') msShowTab('modes', 'hub'); else msSelect('hub'); };
  msRenderAll();
  requestAnimationFrame(() => msFocusSel(false));
}
// Home tile and top bar: the one thing to do next in Mastery, and the modes mastered.
function renderQuestTile() {
  const S = prog(), m = MS_TREES.filter(msMastered).length, steps = MS_TREES.reduce((a, t) => a + t.nodes.filter(n => msS().c[n.id]).length, 0), all = MS_TREES.length * MS_STEPS;
  const tk = msCanUnlock() ? msTokens() : 0, tiers = msReadyTiers().length, x = msNextUp('modes'), f = steps / all, gold = '#f1cf74';
  // In order: a step ready to claim, a token to spend, a quest track tier to claim, the open step you're closest
  // to, then a crown once every mode is mastered.
  const kick = (em, a, b) => `<span class="hm-k">${em}<span>${a}${b ? `<em> · ${b}</em>` : ''}</span></span>`;
  const step = n => { const w = msWOf(n); return { col: w.col, k: kick(w.em, esc(w.name), `step ${n.i + 1} of ${MS_STEPS}`), t: msTile({ st: msStatus(n), kind: n.kind, ic: n.ic, f: msFrac(n), col: w.col }), name: esc(n.name) }; };
  let c, badge, dim = false;
  if (x.k === 'ready') { c = step(x.n); badge = 'Ready to claim'; }
  else if (tk) { c = { col: gold, k: kick(msSvg('token'), 'Mastery token'), t: msTile({ st: 'ready', kind: 'crown', ic: 'token', col: gold }), name: 'Unlock a mode' }; badge = `${tk} token${tk === 1 ? '' : 's'} to spend`; }
  else if (tiers) { c = { col: gold, k: kick(msSvg('quests'), 'Quests', 'this week'), t: msTile({ st: 'ready', kind: 'step', ic: 'gift', col: gold }), name: 'Track tier' }; badge = 'Ready to claim'; }
  else if (x.n) { const n = x.n, g = n.reqs[0][1]; c = step(n); dim = true; badge = n.reqs.length === 1 && g > 1 ? `${msFmt(Math.min(msVal(n, 0), g))} / ${msFmt(g)}` : 'Next up'; }
  else { c = { col: gold, k: kick(msSvg('crown'), 'Mastery'), t: msTile({ st: 'claimed', kind: 'crown', ic: 'crown', col: gold }), name: 'All mastered' }; badge = 'Try Prestige'; }
  const q = $('#hbQuest');
  q.style.setProperty('--nc', c.col);
  q.innerHTML = `<div class="hm-in">` + c.k + `<span class="hm-big">${c.t}</span><b class="hm-n">${c.name}</b><span class="hm-badge${dim ? ' hm-dim' : ''}">${badge}</span>`
    + `<span class="hm-cr" title="${m} of ${MS_TREES.length} modes mastered">${MS_TREES.map(t => `<i${msMastered(t) ? ' class="on"' : ''} aria-hidden="true">${msSvg('crown')}</i>`).join('')}<small>${m}/${MS_TREES.length} mastered</small></span></div>`;
  const L = LEVELS.find(l => l[0] === S.level);
  setText($('#hbLv'), L ? L[2] : 'Player');
  $('#hbBar').style.width = (f * 100).toFixed(1) + '%';
  setText($('#hbQ'), `${m} / ${MS_TREES.length} mastered`);
  $('#hbLvBtn').title = 'Mastery';
  setText($('#hbGems'), n0(S.gems));
}

// What each level starts with; experienced players (and anyone not asked yet) have everything.
const LOCKABLE = ['normal', 'fast', 'practice', 'daily', 'bot', 'online', 'rot', 'puzzle', 'bounty', 'chaos', 'amnesia'];
// The old quests are retired: Mastery (above) decides what a beginner has. Beginners start with Classic, every
// speed and Duels and Battles; a mastery token opens each other mode, and claiming a Duel win in Mastery opens
// Online. Experienced players start with everything. Old quest unlocks still count.
const LV_START = { new: [], mid: ['normal', 'practice', 'daily', 'online'] };
function has(k) { if (msPro()) return true; if (MS_MODES.includes(k)) return msOpenMode(k); if (k === 'online') return msOpenW(MS_WELL['mp-online']); if (k === 'ranked') return msOpenW(MS_WELL['mp-ranked']); return true; }
const LOCK_Q = { ...Object.fromEntries(MS_MODES.map(k => [k, k])), online: 'mp-online', ranked: 'mp-ranked' };   // what's locked -> the Mastery well that opens it
const UNLOCK_NAME = { practice: '🎯 Practice', normal: 'Normal speed', daily: "📅 Today's drop", fast: 'Fast speed', bot: '🤖 Vs bots', online: '👥 Online', rot: '❄ Rot & Thaw', puzzle: '🧩 Puzzle Box', bounty: '🎯 Bounty', chaos: '🌀 Chaos Carnage', amnesia: '🧠 Amnesia' };
const questById = id => QUESTS.find(q => q.id === id);
function lockMsg(k) {
  const w = MS_WELL[LOCK_Q[k]]; if (!w || has(k)) return '';
  if (w.tab === 'modes') return `Locked: unlock ${w.name} with a mastery token. Claim a mode's crown in Mastery to earn one.`;
  const g = MS_NODE[w.gate]; return `Locked: claim ${g.name} in Mastery (${g.desc.replace(/\.$/, '').toLowerCase()}) to open ${w.name}.`;
}
// The Tutorial card: new players see it until their first run is done (lessons first, then the run);
// intermediate players until they finish or skip the refresher.
function tutCard() {
  const S = prog();
  // Finishing the tutorial moves a beginner on (it's the first step in Mastery).
  if (S.level === 'new') return S.done.first || S.tut ? '' : 'tut';
  return '';
}
function paceLock(k) { return k === 'slow' || has(k) ? '' : k === 'normal' ? 'After the tutorial' : 'Score 5,000'; }
// What still locks the play card's pick: the way to play, or its game mode.
function playLock() {
  if (!has(playTab)) return playTab;
  if (playTab !== 'daily' && playTab !== 'ranked' && !randomPick && !isSoon(pickMode) && !has(pickMode)) return pickMode;
  return '';
}
const playTabOk = () => has(playTab) ? playTab : PLAY_MODES.find(m => has(m)) || playTab;

// Quests: finish one in any run and its rewards arrive straight away. The first group unlocks ways to play;
// experienced players start with those, so they can still finish them but get nothing for it.
const n5 = r => (r.list || []).filter(w => String(w[0]).length >= 5).length;
const said = (r, w) => (r.list || []).some(x => x[0] === w);
const QUESTS = [
  { id: 'first', path: true, icon: '🎓', name: 'First steps', desc: 'Finish the tutorial and play your first run.', gems: 25, unlock: ['practice', 'normal'],
    parts: r => [['First run', r.onboard || prog().tut || prog().level === 'pro' ? 1 : 0, 1]] },
  { id: 'daily', path: true, icon: '📅', name: 'Daily habit', desc: 'Score 2,500 in one run.', gems: 50, unlock: ['daily'],
    parts: r => [['Points in one run', r.score, 2500]] },
  { id: 'fast', path: true, icon: '💨', name: 'Need for speed', desc: 'Score 5,000 in one run.', gems: 50, unlock: ['fast'],
    parts: r => [['Points in one run', r.score, 5000]] },
  { id: 'bots', path: true, icon: '🤖', name: 'Sparring partner', desc: 'Spell three words of 5 or more letters and score 4,000, in one run.', gems: 75, unlock: ['bot'],
    parts: r => [['Words of 5+ letters', n5(r), 3], ['Points', r.score, 4000]] },
  { id: 'online', path: true, icon: '👥', name: 'Ready for rivals', desc: 'Win a Duel against a Normal or Hard bot.', gems: 100, unlock: ['online'], needs: 'bot',
    parts: r => [['Duel win', r.mode === 'bot' && !r.royale && r.place === 1 && ['normal', 'hard'].includes(r.botLv) ? 1 : 0, 1]] },
  { id: 'puzzle', path: true, icon: '🧩', mode: 'puzzle', name: 'Puzzle Box', desc: 'Spell FIT and TIME and score 5,000, all in one run.', gems: 150, unlock: ['puzzle'],
    parts: r => [['FIT', said(r, 'fit') ? 1 : 0, 1], ['TIME', said(r, 'time') ? 1 : 0, 1], ['Points', r.score, 5000]] },
  { id: 'bounty', path: true, icon: '🎯', mode: 'bounty', name: 'Bounty', desc: 'Spell HUNT and LOOT and score 6,000, all in one run.', gems: 150, unlock: ['bounty'],
    parts: r => [['HUNT', said(r, 'hunt') ? 1 : 0, 1], ['LOOT', said(r, 'loot') ? 1 : 0, 1], ['Points', r.score, 6000]] },
  { id: 'rot', path: true, icon: '❄', mode: 'rot', name: 'Rot & Thaw', desc: 'Spell ROT and THAW and score 10,000, all in one run.', gems: 250, unlock: ['rot'], theme: 'dive', tile: 'frost',
    parts: r => [['ROT', said(r, 'rot') ? 1 : 0, 1], ['THAW', said(r, 'thaw') ? 1 : 0, 1], ['Points', r.score, 10000]] },
  { id: 'chaos', path: true, icon: '🌀', mode: 'chaos', name: 'Chaos Carnage', desc: 'Spell RIOT and MESS and score 10,000, all in one run.', gems: 250, unlock: ['chaos'],
    parts: r => [['RIOT', said(r, 'riot') ? 1 : 0, 1], ['MESS', said(r, 'mess') ? 1 : 0, 1], ['Points', r.score, 10000]] },
  { id: 'amnesia', path: true, icon: '🧠', mode: 'amnesia', name: 'Amnesia', desc: 'Spell LOST and MIND and score 14,000, all in one run.', gems: 300, unlock: ['amnesia'],
    parts: r => [['LOST', said(r, 'lost') ? 1 : 0, 1], ['MIND', said(r, 'mind') ? 1 : 0, 1], ['Points', r.score, 14000]] },
  { id: 'stack', icon: '🔗', name: 'Triple stack', desc: 'Cash in a word down through 3 gold words at once.', gems: 100,
    parts: r => [['Gold words crossed', +r.topStack || 0, 3]] },
  { id: 'long', icon: '📏', name: 'Wordsmith', desc: 'Spell a word of six letters.', gems: 75, tile: 'quill',
    parts: r => [['Six-letter word', +(r.len && r.len[6]) || 0, 1]] },
  { id: 'bonus', icon: '⭐', name: 'Bonus hunter', desc: 'Score the bonus word (or the word of the day).', gems: 100,
    parts: r => [['Bonus word', r.wotdHit ? 1 : 0, 1]] },
  { id: 'chain', icon: '💥', name: 'Chain reaction', desc: 'Set off two cash-ins from one drop.', gems: 100,
    parts: r => [['Cash-ins in a chain', +r.maxChain || 0, 2]] },
  { id: 'marathon', icon: '⏱', name: 'Marathon', desc: 'Last 6 minutes in one run.', gems: 150,
    parts: r => [['Minutes', Math.floor((+r.time || 0) / 60000), 6]] },
  { id: 'streak', icon: '🔥', name: 'On a roll', desc: "Play Today's drop 3 days in a row.", gems: 150, needs: 'daily',
    parts: () => [['Days in a row', getStats().maxStreak, 3]] },
  { id: 'speed', icon: '🚀', name: 'Speed demon', desc: 'Score 12,000 in one run on Fast.', gems: 300, theme: 'crt', needs: 'fast',
    parts: r => [['Points on Fast', r.pace === 'fast' ? r.score : 0, 12000]] },
  { id: 'champ', icon: '🏆', name: 'Champion', desc: 'Win a battle of 8 or more players.', gems: 300, needs: 'bot',
    parts: r => [['Battle of 8+ win', r.royale && r.place === 1 && (+r.players || 8) >= 8 ? 1 : 0, 1]] },
  { id: 'master', icon: '👑', name: 'Grandmaster', desc: 'Score 25,000 in one run on Normal or Fast.', gems: 500, theme: 'lantern', tile: 'gilt', needs: 'normal',
    parts: r => [['Points on Normal or Fast', r.pace !== 'slow' ? r.score : 0, 25000]] },
];
const themeName = id => (THEMES.find(t => t.id === id) || { name: id }).name;
// Unlocks the player's level already starts with aren't listed as rewards.
const questRewards = q => [...(q.unlock || []).filter(k => !(LV_START[prog().level] || []).includes(k)).map(k => UNLOCK_NAME[k]), ...(q.theme ? [`🎨 ${themeName(q.theme)} theme`] : []),
  ...(q.tile ? [`🔤 ${SKIN_BY_ID[q.tile].name} tiles`] : []), `💎 ${q.gems}`];
const questFrac = parts => parts.reduce((a, [, v, g]) => a + Math.min(1, (+v || 0) / g), 0) / parts.length;
// After every recorded run: keep each quest's closest run so far, and pay out the ones it finished.
function questsAfterRun(r) {
  const S = prog(), news = [];
  for (const q of QUESTS) {
    if (S.done[q.id]) continue;
    const parts = q.parts(r), f = questFrac(parts), prev = S.st[q.id];
    if (!prev || f > prev.p) S.st[q.id] = { p: +f.toFixed(3), v: parts.map(x => +x[1] || 0) };
    if (parts.every(([, v, g]) => (+v || 0) >= g)) news.push(questDone(q));
  }
  saveProg();
  return news;
}
function questDone(q) {
  const S = prog(), free = q.path && S.level === 'pro';
  // Experienced players already have what the unlock quests give, so they get nothing else for them. The
  // unlock is still kept, in case they change level later.
  S.done[q.id] = free ? 'free' : Date.now();
  S.fresh = [...S.fresh.filter(x => x !== q.id), q.id];
  for (const k of q.unlock || []) S.unl[k] = 1;
  if (free) return `${q.icon} Quest done: ${q.name}`;
  if (q.theme) S.own['theme:' + q.theme] = 1;
  if (q.tile && !ownedSkins.has(q.tile)) { ownedSkins.add(q.tile); saveSkins(); }
  if (q.id === 'first' && !has(playTab)) { playTab = 'practice'; store.set('wordfall-playtab', playTab); }
  return `${q.icon} ${q.name} done · ${questRewards(q).join(' · ')}`;
}
function questNews() { const n = (game && game.questNews) || []; if (game) game.questNews = null; return n; }

// First visit: three big cards. Later, Settings opens the same sheet to change level.
const LV_SPROUT = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 29V15" fill="none" stroke="#3f9a4e" stroke-width="3" stroke-linecap="round"/><path d="M16 18C16 12 12 9 5 9c0 6.5 4 9 11 9z" fill="#7be08a"/><path d="M16 15c0-6.5 4-10 11-10 0 6.5-4 10-11 10z" fill="#4cc46a"/></svg>';
const LV_CUP = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M9 7H5v2.5a5.5 5.5 0 0 0 5.5 5.5M23 7h4v2.5a5.5 5.5 0 0 1-5.5 5.5" fill="none" stroke="#f0b400" stroke-width="2.6"/><path d="M9 4h14v7.5a7 7 0 0 1-14 0z" fill="#ffd23f"/><path d="M14 18h4v5h-4z" fill="#e0a800"/><rect x="9.5" y="23" width="13" height="4.5" rx="1.6" fill="#ffd23f"/></svg>';
const LEVELS = [
  ['new', LV_SPROUT, 'Beginner', "I'm new to Wordfall.", ['A guided tutorial at Slow speed first', 'Then a tour of the menu, step by step', 'Then Classic, with new modes to unlock in Mastery']],
  ['pro', LV_CUP, 'Experienced', 'I know how to play.', ['Every mode and Mastery well open from the start', 'A quick tour of the menu: where things are, solo, multiplayer and switching modes']],
];
let lvFrom = null;
function askLevel() { if (!chalOn && !prog().level && titleShown() && !openOv && modal.hidden) showLevelPick(); }
function showLevelPick() {
  const S = prog();
  lvFrom = curPage ? { id: curPage, opt: curPage === 'settings' ? { sec: setSec } : {} } : null;
  $('#lvCards').innerHTML = LEVELS.map(([k, ic, n, line, pts], i) => `<button class="lv-card m-lv-${k}${S.level === k ? ' on' : ''}" type="button" data-lv="${k}" style="--i:${i}">`
    + `<span class="lv-ic" aria-hidden="true">${ic}</span><b>${n}</b><span class="lv-line">${esc(line)}</span><ul>${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`
    + `<span class="lv-go">${S.level === k ? '✓ Current' : 'Choose'}</span></button>`).join('');
  $('#lvBack').hidden = !S.level;
  $('#lvSignIn').hidden = !!S.level || !acct.avail || !!acct.user;
  $('#lvSub').textContent = S.level ? 'Change how much of the game starts unlocked. Your quests, gems and unlocks are kept.' : 'Pick one and we’ll set the game up to match.';
  showOv($('#levelPick'), $('#lvCards .lv-card.on') || $('#lvCards .lv-card'));
}
function lvReturn() {
  closeOv(true);
  if (paceLock(pace)) { pace = paceOk(pace); store.set('wordfall-pace', pace); }
  setPlayTab(playTabOk()); drawPace(); renderHome();
  if (lvFrom) openPage(lvFrom.id, lvFrom.opt);
  lvFrom = null;
}
function setLevel(lv) {
  if (!['new', 'pro'].includes(lv)) return;
  const S = prog(), first = !S.level;
  S.level = lv; store.set('wordfall-level', lv); saveProg();
  if (first) { pace = lv === 'new' ? 'slow' : 'normal'; store.set('wordfall-pace', pace); }
  const from = lvFrom;
  lvReturn();
  if (!from && titleShown()) { const pc = $('#playCard'); pc.classList.remove('flash'); void pc.offsetWidth; pc.classList.add('flash'); $('#tPlay').focus({ preventScroll: true }); }
  // The first pick starts the menu tour: beginners are pointed at the tutorial first, experienced players get the whole tour.
  if (first) { store.set(TOUR_KEY, lv === 'new' ? 'play' : 'pro'); tourCheck(); }
}
$('#lvCards').addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (b) setLevel(b.dataset.lv); });
$('#lvBack').onclick = () => lvReturn();
$('#lvSignIn').onclick = () => openPage('settings', { sec: 'profile' });

/* ---------- The menu tour ----------
   After the first level pick: a ring around each part of the menu and a card saying what it does. Beginners are
   pointed at the tutorial's Play button first and get the rest once the tutorial is done. Stages (saved on this
   device): play (point at the tutorial), tut (waiting for it), rest (the beginner's tour), pro (the experienced
   tour), done. Settings › Gameplay can show it again. */
const TOUR_KEY = 'wordfall-tour';
const TOUR_TAIL = [
  { sel: '.h2t.m-modes', t: 'Switch modes', b: lv => `Classic, Puzzle Box, Bounty and the rest: tap one here to switch the play card straight to it. The <b>Change mode</b> button on the play card does the same, with a description of each.${lv === 'new' ? ' Locked modes open with a mastery token from Mastery.' : ''}` },
  { sel: '#tQuestsTile', t: 'Mastery', b: lv => lv === 'new' ? 'Work down each mode’s well to its crown. A crown earns a <b>mastery token</b>, and a token unlocks a new mode. Daily and weekly <b>quests</b> are here too, and every step pays <b>gems</b>.' : 'Every mode’s well is open: work down it to the crown, and a crown opens that mode’s <b>prestige</b> well. Daily and weekly <b>quests</b> are here too, and every step pays <b>gems</b>.' },
  { sel: '.h2t.m-hist', t: 'History', b: () => 'Your recent games with every word you scored, plus your stats and your most-used words.' },
  { sel: '.h2t.m-shop', t: 'Shop', b: () => 'Spend gems on themes, letter tiles and icons.' },
  { sel: '.t-lbr', t: 'Leaderboard', b: () => '<b>Daily</b> ranks everyone on <b>Today’s drop</b>, the same board for everyone. Placing there earns <b>Accolades</b>, and <b>Full leaderboard</b> has a board for each mode too.' },
  { sel: '#hChat', t: 'Chat', b: () => 'Announcements, chat with everyone, your friends and your messages.' },
  { sel: '.hb-me', t: 'You', b: () => 'Your icon and name: click to see your profile. The bar fills as you claim Mastery steps.' },
  { sel: '.tt-right', t: 'Help and settings', b: () => '<b>Guide</b> explains every mode, the gear opens Settings (sound, controls, your player level) and <b>?</b> has the full rules. That’s the tour: have fun!' },
];
// The quick guide for a new player arriving from a Beat my run link: the controls and the parts of the game screen.
const keysLine = () => '<kbd>←</kbd> <kbd>→</kbd> move, <kbd>↑</kbd> rotates, <kbd>Z</kbd> swaps the two letters, <kbd>↓</kbd> drops faster and <kbd>Space</kbd> drops it.';
const GAME_STEPS = [
  { sel: '#well', t: 'The board', b: () => 'Letter blocks fall here. Line letters up to spell words: <b>3 to 5 letters across</b> bank a gold word, and <b>a word down</b> through gold words cashes them all in for big points.' },
  { sel: '#pad|#well', t: 'Controls', b: () => matchMedia('(pointer:coarse)').matches ? 'Use the buttons: <b>◀ ▶</b> move, <b>⟳</b> rotates, <b>AB</b> swaps the two letters, <b>Drop</b> drops it. <b>Hold</b> keeps a block for later.' : keysLine() + ' <kbd>C</kbd> holds a block for later.' },
  { sel: '.next-panel|.hold-panel', t: 'What’s coming', b: () => 'The next blocks show here, and <b>Hold</b> keeps one for later.' },
  { sel: '.powers-panel|#powChip', t: 'Powers', b: () => 'Every fifth block has a glowing letter. Score a word with it to earn a power, then press <kbd>F</kbd> (or tap it) to use it.' },
  { sel: '#scoreCard', t: 'The score to beat', b: () => `Your score, and <b>${esc(game && game.ch ? game.ch.n : 'their')}</b>’s to beat: <b>${n0(game && game.ch ? game.ch.sc : 0)}</b>.${game && game.ch && game.ch.tl ? ' Once you start, theirs climbs beside yours the way it did in their run.' : ''} The game speeds up as you go, and it ends when the stack reaches the top. Good luck!`, next: 'Start' },
];
const TOUR_STEPS = {
  game: GAME_STEPS,
  play: [{ sel: '#tPlay', t: 'Start here', b: () => 'Press <b>Play</b> to learn the basics in a short guided game at Slow speed. Once you’ve finished it, we’ll show you around the menu.', click: true, next: 'Later' }],
  rest: [
    { sel: '#playCard', t: 'Your first run', b: () => 'Nice work! Next up is your first real run at Slow speed: press <b>Play</b> when you’re ready. Practice and Normal speed unlock when it ends.' },
    { sel: '#tSwitch|.h2t.m-modes', t: 'Ways to play', b: () => '<b>Change mode</b> lists every way to play. On your own: <b>Today’s drop</b> and <b>Practice</b>. Against others: <b>Vs bots</b> and <b>Online</b>. Mastery opens them as you go.' },
    ...TOUR_TAIL],
  pro: [
    { sel: '#playCard', t: 'The play card', b: () => 'Everything starts here. The card shows the mode you’re on, and <b>Play</b> starts it.' },
    { sel: '#tPace', t: 'Speed', b: () => 'Pick <b>Slow</b>, <b>Normal</b> or <b>Fast</b> with − and +. Faster speeds earn more points.' },
    { sel: '#tSwitch|.h2t.m-modes', t: 'Playing solo', b: () => 'Open <b>Change mode</b> and pick <b>Today’s drop</b> (one board a day, the same for everyone) or <b>Practice</b> (a new board each time), then press Play.' },
    { sel: '#tSwitch|.h2t.m-modes', t: 'Playing others', b: () => 'In <b>Change mode</b>, <b>Vs bots</b> is a duel or a battle against 1 to 16 bots, and <b>Online</b> lets you host a room for friends or join one. Highest score wins.' },
    ...TOUR_TAIL],
};
let tour = null, tourT = 0;
const tourEl = document.createElement('div');
tourEl.className = 'tour'; tourEl.hidden = true;
tourEl.innerHTML = '<i class="tr-bk" data-s="t"></i><i class="tr-bk" data-s="b"></i><i class="tr-bk" data-s="l"></i><i class="tr-bk" data-s="r"></i><i class="tr-bk tr-cover"></i><i class="tr-ring"></i>'
  + '<div class="tr-card coach" role="dialog" aria-modal="false" aria-labelledby="trT"><span class="co-k" id="trK"></span><h3 id="trT"></h3><p id="trB"></p>'
  + '<div class="tr-btns"><button class="btn sm ghostb" type="button" data-tr="skip">Skip tour</button><span class="tr-sp"></span><button class="btn sm ghostb" type="button" data-tr="back">Back</button><button class="btn sm" type="button" data-tr="next">Next</button></div></div>';
document.body.appendChild(tourEl);
const tourHome = () => titleShown() && !openOv && modal.hidden && endEl.hidden && !document.documentElement.classList.contains('dv-intro');
// A step's target: the first visible one of its selectors (sel: 'a|b'), since phones and desktops lay the menu out differently.
const tourFind = sel => sel.split('|').map(q => $(q)).find(e => tourVis(e)) || null;
const tourVis = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden'; };
// Starts the tour that's due, once the menu is up and nothing covers it (a page, a sheet, Deep Dive's opening).
function tourCheck() {
  let st = store.get(TOUR_KEY) || '';
  if (st === 'tut' && prog().tut) { st = 'rest'; store.set(TOUR_KEY, st); }
  if (!TOUR_STEPS[st] || tour || chalOn) return;
  clearTimeout(tourT);
  const wait = () => { if (tour || !TOUR_STEPS[store.get(TOUR_KEY) || '']) return; if (!tourHome()) { if (titleShown()) tourT = setTimeout(wait, 300); return; } tourT = setTimeout(() => { if (tourHome() && !tour) tourStart(st); else wait(); }, 500); };
  wait();
}
function tourStart(st, done) {
  const lv = prog().level || 'pro', steps = TOUR_STEPS[st].filter(x => tourFind(x.sel));
  if (!steps.length) { if (done) done(); else tourEnd(); return; }
  tour = { st, lv, steps, i: 0, game: st === 'game', done };
  tourEl.hidden = false; document.body.classList.add('touring');
  tourShow();
}
function tourShow() {
  const x = tour.steps[tour.i], n = tour.steps.length, el = tourFind(x.sel);
  if (!tourVis(el)) { if (tour.i < n - 1) { tour.i++; tourShow(); } else tourEnd(); return; }
  el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  const kk = tour.game ? 'Quick guide' : 'Menu tour';
  setText($('#trK'), n > 1 ? `${kk} · ${tour.i + 1} of ${n}` : kk);
  setText($('#trT'), x.t);
  $('#trB').innerHTML = x.b(tour.lv);
  const bk = tourEl.querySelector('[data-tr="back"]'), nx = tourEl.querySelector('[data-tr="next"]');
  bk.hidden = !tour.i; nx.textContent = x.next || (tour.i === n - 1 ? 'Done' : 'Next');
  const sk = tourEl.querySelector('[data-tr="skip"]'); sk.hidden = n === 1; sk.textContent = tour.game ? 'Skip' : 'Skip tour';
  tourEl.classList.toggle('tr-click', !!x.click);
  const card = tourEl.querySelector('.tr-card'); card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  tourPlace();
  nx.focus({ preventScroll: true });
}
// Rings the step's target, dims the rest (four blockers around it, so a clickable step can be clicked) and puts the card beside it.
function tourPlace() {
  if (!tour) return;
  if ((tour.game ? titleShown() : !titleShown()) || !endEl.hidden) { tourEnd(); return; }
  const el = tourFind(tour.steps[tour.i].sel); if (!el) return;
  const r = el.getBoundingClientRect(), pad = 6, W = innerWidth, H = innerHeight;
  const L = Math.max(0, r.left - pad), T = Math.max(0, r.top - pad), R = Math.min(W, r.right + pad), B = Math.min(H, r.bottom + pad);
  const set = (e, x, y, w, h) => { e.style.cssText = `left:${x}px;top:${y}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; };
  const bk = tourEl.querySelectorAll('.tr-bk');
  set(bk[0], 0, 0, W, T); set(bk[1], 0, B, W, H - B); set(bk[2], 0, T, L, B - T); set(bk[3], R, T, W - R, B - T); set(bk[4], L, T, R - L, B - T);
  set(tourEl.querySelector('.tr-ring'), L, T, R - L, B - T);
  const card = tourEl.querySelector('.tr-card'), cw = card.offsetWidth, ch = card.offsetHeight, g = 14;
  let x, y;
  if (H - B >= ch + g) { y = B + g; x = r.left + r.width / 2 - cw / 2; }
  else if (T >= ch + g) { y = T - g - ch; x = r.left + r.width / 2 - cw / 2; }
  else if (W - R >= cw + g) { x = R + g; y = r.top + r.height / 2 - ch / 2; }
  else if (L >= cw + g) { x = L - g - cw; y = r.top + r.height / 2 - ch / 2; }
  else { x = W / 2 - cw / 2; y = H - ch - 16; }
  card.style.left = Math.round(Math.max(12, Math.min(W - cw - 12, x))) + 'px';
  card.style.top = Math.round(Math.max(12, Math.min(H - ch - 12, y))) + 'px';
}
function tourEnd(skipped) {
  if (tour && tour.game) { const done = tour.done; tour = null; tourEl.hidden = true; document.body.classList.remove('touring'); if (done) done(); return; }
  const st = tour ? tour.st : store.get(TOUR_KEY);
  store.set(TOUR_KEY, st === 'play' ? 'tut' : 'done');
  tour = null; tourEl.hidden = true; document.body.classList.remove('touring');
  if (skipped !== 'quiet' && titleShown()) $('#tPlay').focus({ preventScroll: true });
}
function tourStep(d) {
  if (!tour) return;
  const n = tour.steps.length;
  if (d > 0 && tour.i >= n - 1) { tourEnd(); return; }
  tour.i = Math.max(0, Math.min(n - 1, tour.i + d)); sfx('blip'); tourShow();
}
tourEl.addEventListener('click', e => {
  const b = e.target.closest('[data-tr]'); if (!b) return;
  if (b.dataset.tr === 'skip') tourEnd(true); else tourStep(b.dataset.tr === 'back' ? -1 : 1);
});
// A clickable step (the tutorial's Play button): clicking it ends the tour step and plays.
$('#tPlay').addEventListener('click', () => { if (tour && tour.steps[tour.i].click) tourEnd('quiet'); }, true);
document.addEventListener('keydown', e => {
  if (!tour) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); tourEnd(true); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); tourStep(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopImmediatePropagation(); tourStep(-1); }
}, true);
addEventListener('resize', () => { if (tour) requestAnimationFrame(tourPlace); });
document.addEventListener('scroll', () => { if (tour) requestAnimationFrame(tourPlace); }, true);
setInterval(() => { if (tour) tourPlace(); }, 400);

// The Tutorial card on the play box.
const TUT_TOPICS = ['Move and drop', 'Spell across', 'Cash in down', '⭐ Bonus word', 'Powers', 'Block hazards', 'First run'];
function drawTutCard(tc) {
  const mid = prog().level === 'mid';
  setText($('#tutK'), tc === 'run' ? 'Lessons done' : mid ? 'Before you start' : 'Start here');
  setText($('#tutName'), tc === 'run' ? 'Your first run' : mid ? 'Quick refresher' : 'Learn to play');
  setText($('#tutDesc'), tc === 'run' ? 'Play your first run at Slow speed. When it ends, Practice and Normal speed unlock, and Mastery unlocks the rest.'
    : mid ? 'A short run through the basics at Normal speed, with fewer prompts. Your first run starts on the same board. Practice, Today’s drop and Online are already open, so skip it if you like.'
    : 'A guided game on an easy board at Slow speed that never speeds up. Glowing outlines show where each piece goes, and your first real run starts on the same board when you’re done.');
  $('#tutList').innerHTML = (tc === 'run' ? ['Slow speed', 'Random pieces', 'Hazards on', 'Unlocks Practice'] : TUT_TOPICS)
    .map((t, i) => `<li>${tc === 'run' ? '' : `<b>${i + 1}</b>`}${esc(t)}</li>`).join('');
}

// Game speed picker: on the play card and in online rooms. Every copy shows the same pick; a locked
// speed says what unlocks it.
function paceOk(p) { return paceLock(paceOf(p)) ? PACE_KEYS.find(k => !paceLock(k)) || 'slow' : paceOf(p); }
// − slower, + faster; the middle shows the speed and its points bonus.
// v: the mode it's for. Puzzle Box always plays at Slow, so there the − and + pick the box size instead
// (fixed on Today's drop, where the date picks it: daily, true).
let pzSize = pzSizeOf(store.get('wordfall-pzsize'));
function paceSeg(v = variant, daily = false) {
  if (v === 'puzzle') {
    const cur = daily ? dailyPzSize(todayStr()) : pzSize, i = PZ_KEYS.indexOf(cur), S = PUZZLE_SIZES[cur];
    const mid = `<span class="pst-v" aria-live="polite"><b>${S.name}</b><small>${S.n}×${S.n} box</small></span>`;
    if (daily) {
      const gap = '<span class="pst-b pst-gap" aria-hidden="true"></span>';
      return `<div class="pace-step pst-fixed" role="group" aria-label="Box size: ${S.name}, ${S.n} by ${S.n}" data-mode="pzd">${gap}${mid}${gap}</div>`;
    }
    const side = (d, sym) => {
      const k = PZ_KEYS[i + d], lbl = !k ? `Already the ${d < 0 ? 'smallest' : 'largest'} box` : `${d < 0 ? 'Smaller' : 'Bigger'} box: ${PUZZLE_SIZES[k].name}, ${PUZZLE_SIZES[k].n} by ${PUZZLE_SIZES[k].n}`;
      return `<button type="button" class="pst-b" data-pz-step="${d}"${!k ? ' aria-disabled="true"' : ''} aria-label="${lbl}" title="${lbl}">${sym}</button>`;
    };
    return `<div class="pace-step" role="group" aria-label="Box size" data-mode="pz" data-pace="slow">${side(-1, '−')}${mid}${side(1, '+')}</div>`;
  }
  const cur = paceOk(pace), i = PACE_KEYS.indexOf(cur), P = PACES[cur];
  const side = (d, sym, word) => {
    const k = PACE_KEYS[i + d], lock = k ? paceLock(k) : '';
    const lbl = !k ? `Already the ${d < 0 ? 'slowest' : 'fastest'} speed` : lock ? `${PACES[k].name} speed is locked: ${lock}` : `${word}: ${PACES[k].name} speed, ${fmtX(PACES[k].bonus)} points`;
    return `<button type="button" class="pst-b${lock ? ' lock' : ''}" data-pace-step="${d}"${!k || lock ? ' aria-disabled="true"' : ''} aria-label="${esc(lbl)}" title="${esc(lbl)}">${sym}${lock ? '<i class="pst-lk" aria-hidden="true">🔒</i>' : ''}</button>`;
  };
  return `<div class="pace-step" role="group" aria-label="Game speed" data-mode="pace" data-pace="${cur}">${side(-1, '−', 'Slower')}`
    + `<span class="pst-v" aria-live="polite"><b>${P.name}</b><small>${fmtX(P.bonus)} points</small></span>${side(1, '+', 'Faster')}</div>`;
}
function drawPace() {
  // The play card's picker follows the mode the card shows (today's mode on the Today's drop tab).
  const rnd = randomPick && playTab !== 'daily' && playTab !== 'ranked';
  document.querySelectorAll('.pace-step').forEach(el => { const card = !!el.closest('#tPace');
    el.outerHTML = paceSeg(card ? $('#playCard').dataset.v || variant : el.closest('.gm-pz') ? 'puzzle' : el.closest('.gm-pc') && rnd ? 'classic' : variant, card && playTab === 'daily'); });
  // The game modes page names the picker for what it sets.
  document.querySelectorAll('.gm-pc > .tc-k').forEach(el => setText(el, variant === 'puzzle' && !rnd ? 'Box size' : 'Speed'));
}
function setPace(k, btn) {
  if (rkBusy()) { rkNope(); return; }
  if (!PACES[k] || paceLock(k)) return;
  pace = paceOf(k); store.set('wordfall-pace', pace);
  drawPace();
}
function nope(el) { el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); }
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.pace-step [data-pz-step]'); if (!b) return;
  const d = +b.dataset.pzStep, k = PZ_KEYS[PZ_KEYS.indexOf(pzSize) + d];
  if (!k) return;
  pzSize = k; store.set('wordfall-pzsize', k);
  const inLobby = !!b.closest('.pc-field');
  drawPace();
  const nb = document.querySelector(`${inLobby ? '.pc-field ' : b.closest('#tPace') ? '#tPace ' : b.closest('.gm-pz') ? '.gm-pz ' : '.gm-pc '}.pace-step [data-pz-step="${d}"]`);
  if (nb) nb.focus({ preventScroll: true });
});
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.pace-step [data-pace-step]'); if (!b) return;
  const d = +b.dataset.paceStep, box = b.closest('.pace-step'), k = PACE_KEYS[PACE_KEYS.indexOf(paceOk(pace)) + d];
  if (!k) return;
  if (paceLock(k)) { nope(box); toast(`🔒 ${PACES[k].name} speed: ${lockMsg(k) || paceLock(k)}`); return; }
  // Keep focus on the same side after the redraw, so − and + can be pressed again.
  const inLobby = !!b.closest('.pc-field'), side = d;
  setPace(k);
  const nb = document.querySelector(`${inLobby ? '.pc-field ' : '#tPace '}.pace-step [data-pace-step="${side}"]`);
  if (nb) nb.focus({ preventScroll: true });
});
$('#tPace').insertAdjacentHTML('beforeend', paceSeg($('#playCard').dataset.v || variant));
modePicker($('#tVariant'));
$('#playCard [data-p="practice"] .pd-art').insertAdjacentHTML('beforeend', Object.entries(MODE_BOARDS).map(([k, c]) => modeBoard(k, c)).join(''));
bindSeed($('#pcSeed'));
syncSeedText();
syncVariant();
if (window.ResizeObserver) new ResizeObserver(() => rotDeco()).observe($('#playCard'));
document.fonts?.ready.then(rotDeco);
$('#tLevels').querySelectorAll('button').forEach(b => { b.onclick = () => { botLevel = b.dataset.l; store.set('wordfall-bot', botLevel); syncBotSel(); }; });
$('#tQuests').onclick = () => openPage('quests');
$('#hbLvBtn').onclick = () => openPage('quests');
$('#tHow').onclick = () => showHowTo();
$('#tTut').onclick = () => showTutorial();
$('#tTutNew').hidden = !!store.get('wordfall-tut');
$('#tGuide').onclick = () => startTutorial(tutFor());
let histPane = 'runs';
$('#tHistory').onclick = () => { histPane = 'runs'; openPage('hist'); };

$('#tSettings').onclick = () => showSettings();
buildRain();

