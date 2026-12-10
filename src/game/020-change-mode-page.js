/* ---------- Change mode page ---------- */
const GM_TAG = { daily: 'One board for everyone', classic: 'Spell across, cash in down', rot: 'Winter and summer at war', puzzle: 'Five minutes, fill the box',
  chaos: 'New rules every 35 seconds', amnesia: 'A jelly eats your letters', bounty: 'Hunt the wanted words', dig: 'Dig deep, strike gold', blitz: 'Race the clock', ranked: 'Climb the grades', random: 'A surprise mode every game' };
const gmCol = k => k === 'daily' ? DAILY_COL : k === 'ranked' ? '#9d8bff' : k === 'random' ? '#ff7ad9' : modeCol(k);
// Each card: an empty well with the mode's emblem in the middle. The picked card plays a short preview (gmpPlay).
// Drawn emblems for five modes. svg() is the 64×64 drawing; f(svg, ms, on, loopMs) sets one frame: on is the picked card
// with its preview running (ms since the preview started), off is the still frame. Timings follow GMP_SCRIPT.
const GM_EMB = (() => {
  const D = '#0d0b1f', TL = '#f0e6d2', INK = '#2a2540';
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), eo = x => 1 - Math.pow(1 - cl(x), 3);
  const eb = x => { x = cl(x); return 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); };
  const q = (el, c) => el.querySelector(c), SH = 'drop-shadow(0 10px 14px #000a)';
  const E = {};
  // Puzzle Box: a stopwatch ticking real seconds, 1:05 down to the one-minute warning, which flashes amber and holds.
  E.puzzle = {
    svg: () => `<g class="tm"><rect x="28" y="2" width="8" height="5" rx="1.5" fill="#6fe3c4" stroke="${D}" stroke-width="2"/><rect x="30" y="6" width="4" height="6" fill="#33b892" stroke="${D}" stroke-width="1.5"/>
      <rect x="47" y="9" width="7" height="5" rx="1.5" fill="#33b892" stroke="${D}" stroke-width="1.8" transform="rotate(42 50.5 11.5)"/>
      <circle cx="32" cy="36" r="25" fill="#0e2b26" stroke="${D}" stroke-width="2.5"/><circle cx="32" cy="36" r="23" fill="none" stroke="#6fe3c4" stroke-width="1" opacity=".45"/>
      <circle cx="32" cy="36" r="18" fill="none" stroke="#123a33" stroke-width="5"/>
      <circle class="arc" cx="32" cy="36" r="18" fill="none" stroke="#6fe3c4" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" transform="rotate(-90 32 36)"/>
      <text class="dg" x="32" y="40.5" text-anchor="middle" font-weight="800" font-size="12" fill="#d9fff4">1:05</text></g>`,
    f(el, t, on) {
      const TK = 1060, S0 = 65, TW = (S0 - 60) * TK;
      const secs = on ? Math.max(60, S0 - Math.floor(t / TK)) : S0, smooth = on ? Math.max(60, S0 - t / TK) : S0;
      const warn = on && t >= TW, flash = warn && t < TW + 1300, arc = q(el, '.arc'), dg = q(el, '.dg');
      arc.setAttribute('stroke-dasharray', `${(smooth / 3).toFixed(2)} 100`); arc.setAttribute('stroke', warn ? '#ffc94a' : '#6fe3c4');
      dg.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      dg.setAttribute('fill', warn ? '#ffc94a' : '#d9fff4');
      dg.style.opacity = flash ? (Math.floor((t - TW) / 160) % 2 ? 0.3 : 1) : 1;
      const sc = !on ? 1 : warn ? 1 + (flash ? 0.08 * Math.abs(Math.sin((t - TW) / 110)) : 0) : 1 + 0.06 * Math.max(0, 1 - ((t % TK) / TK) * 5);
      q(el, '.tm').setAttribute('transform', `translate(32 36) scale(${sc.toFixed(3)}) translate(-32 -36)`);
      el.style.filter = flash ? `${SH} drop-shadow(0 0 9px #ffc94aaa)` : '';
    }
  };
  // Bounty: a wanted poster with a letter for a mugshot; it swings on its pin when a bounty is posted or paid.
  E.bounty = {
    svg: () => `<g class="bp"><path d="M12 6h40v48l-4-3-4 4-4-3-4 4-4-3-4 4-4-3-4 4-4-3-4 3z" fill="#f3e2b5" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="15" y="10" width="34" height="7" rx="1" fill="#4a2c0c"/><text class="fx" x="32" y="15.7" text-anchor="middle" font-weight="900" font-size="6" textLength="29" lengthAdjust="spacingAndGlyphs" fill="#f3e2b5">WANTED</text>
      <rect x="20" y="20" width="24" height="22" rx="2" fill="#e4c98a" stroke="#4a2c0c" stroke-width="1.2"/>
      <rect x="24" y="22" width="16" height="16" rx="3.2" fill="${TL}" stroke="${D}" stroke-width="2"/><rect x="26" y="34.8" width="12" height="2" rx="1" fill="#0003"/><text x="32" y="33.2" text-anchor="middle" font-weight="800" font-size="9.3" fill="${INK}">Q</text>
      <rect x="16" y="44" width="32" height="6" rx="1" fill="#ffc94a" stroke="#4a2c0c" stroke-width="1.2"/><path d="M20 47h14" stroke="#4a2c0c" stroke-width="1.4" stroke-dasharray="2 1.5"/><text x="43" y="49.2" text-anchor="middle" font-weight="800" font-size="5.5" fill="#4a2c0c">×3</text></g>
      <circle cx="32" cy="6" r="3.5" fill="#c0392b" stroke="${D}" stroke-width="1.5"/>`,
    f(el, t, on) {
      let a = -4, glow = '';
      if (on) { const ev = [0, 2400, 4100].filter(e => t >= e).pop(), dt = t - ev; a = -4 + 9 * Math.exp(-dt / 350) * Math.sin(dt / 70); if (t >= 2400 && t < 3300) glow = `${SH} drop-shadow(0 0 9px #ffc94aaa)`; }
      q(el, '.bp').setAttribute('transform', `rotate(${a.toFixed(2)} 32 6)`);
      el.style.filter = glow;
    }
  };
  // Rot & Thaw: one tile, frozen above the crack and rotting below; it turns ice-up for the blizzard and rot-up for summer.
  const SEAM = '64,31 54,35 45,28 36,34 27,28 18,34 10,29 0,32';
  E.rot = {
    svg: () => `<defs><clipPath id="gmeRtT"><polygon points="0,0 64,0 ${SEAM}"/></clipPath><clipPath id="gmeRtB"><polygon points="0,64 64,64 ${SEAM}"/></clipPath><clipPath id="gmeRtR"><rect x="10" y="10" width="44" height="44" rx="10"/></clipPath></defs>
      <g class="rtg"><g clip-path="url(#gmeRtR)"><g clip-path="url(#gmeRtT)"><rect x="10" y="10" width="44" height="44" rx="10" fill="#bfeaff"/><polygon points="10,10 36,10 10,31" fill="#e9f8ff"/>
        <path d="M10 18C14 12 18 16 22 13S30 15 34 12 44 15 48 12 54 15 54 16V10H10Z" fill="#fff" stroke="${D}" stroke-width="1.2"/>
        <g stroke="#5cc8f5" stroke-width="1.4" stroke-linecap="round"><path d="M44 18v8M40.5 20l7 4M40.5 24l7-4"/><path d="M19 24l4 3M21 22.5l.6 4"/></g></g>
      <g clip-path="url(#gmeRtB)"><rect x="10" y="10" width="44" height="44" rx="10" fill="#a8504a"/><polygon points="54,54 28,54 54,37" fill="#83342f"/>
        <circle cx="22" cy="44" r="3.2" fill="#5e211e"/><circle cx="43" cy="47" r="2.4" fill="#5e211e"/><circle cx="48" cy="39" r="1.8" fill="#5e211e"/>
        <circle cx="30" cy="48" r="1.6" fill="#8fbf4a"/><circle cx="17" cy="38" r="1.3" fill="#8fbf4a"/><circle cx="38" cy="40" r="1.2" fill="#8fbf4a"/>
        <path d="M25 30.5l2 7 2-7M39 31.5l1.6 5 1.6-5" fill="#d6f3ff" stroke="${D}" stroke-width="1" stroke-linejoin="round"/></g></g>
      <polyline points="10,29 18,34 27,28 36,34 45,28 54,35" fill="none" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="10" y="10" width="44" height="44" rx="10" fill="none" stroke="${D}" stroke-width="2.6"/></g>`,
    f(el, t, on) {
      let a = 0, sc = 1, glow = '';
      if (on) {
        const sum = t >= 3000, x = sum ? (t - 3000) / 700 : t / 700;
        a = (sum ? 360 : 180) + 180 * eb(x); sc = 1 + 0.12 * Math.sin(Math.PI * cl(x));
        glow = `${SH} drop-shadow(0 0 9px ${sum ? '#ff8d3a' : '#5fd4ff'}aa)`;
      }
      q(el, '.rtg').setAttribute('transform', `translate(32 32) rotate(${a.toFixed(1)}) scale(${sc.toFixed(3)}) translate(-32 -32)`);
      el.style.filter = glow;
    }
  };
  // Chaos Carnage: a prize wheel; each new rule spins it onto that rule (tilt, bombs, the ×3 jackpot).
  const WC = 32, WY = 35, SP = { 2: 'tilt', 6: 'bomb', 10: 'jack' };
  const wp = (r, a) => [WC + r * Math.sin(a * Math.PI / 180), WY - r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(2));
  const th = i => -(i * 30 + 15), WEV = [0, 2300, 4200];
  const WANG = (() => { let pv = th(10); return [2, 6, 10].map(g => { const n = pv + 720 + (((th(g) - pv) % 360) + 360) % 360, r = [pv, n]; pv = n; return r; }); })();
  E.chaos = {
    svg: () => {
      const base = ['#ff4f9a', '#b8286c', '#ff8cc0'], fill = { tilt: '#ffe3ef', bomb: '#2a1830', jack: '#ffd34d' };
      let seg = '', ic = '', dv = '', bl = '';
      for (let i = 0; i < 12; i++) {
        const a0 = i * 30, k = SP[i], [px, py] = wp(21, a0);
        seg += `<path d="M${WC} ${WY}L${wp(22, a0).join(' ')}A22 22 0 0 1 ${wp(22, a0 + 30).join(' ')}Z" fill="${k ? fill[k] : base[i % 3]}"/>`;
        dv += `<path d="M${WC} ${WY}L${wp(22, a0).join(' ')}" stroke="#ffd34d" stroke-width="1"/><circle cx="${px}" cy="${py}" r="1" fill="#fff"/>`;
        const g = `<g transform="rotate(${a0 + 15} ${WC} ${WY}) translate(${WC} ${WY - 14.5})">`;
        if (k === 'tilt') ic += `${g}<path d="M-4 0h8M-4 0l2-2M-4 0l2 2M4 0l-2-2M4 0l-2 2" stroke="#b8286c" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`;
        if (k === 'bomb') ic += `${g}<circle r="2.8" cy=".6" fill="#ff4f9a"/><path d="M1.6-1.6l1.6-1.8" stroke="#ffd34d" stroke-width="1.1"/></g>`;
        if (k === 'jack') ic += `${g}<text y="2.2" text-anchor="middle" font-weight="900" font-size="6.4" fill="#5a2a00">×3</text></g>`;
        const [bx, by] = wp(25, a0 + 15); bl += `<circle class="bl" cx="${bx}" cy="${by}" r="1.35"/>`;
      }
      return `<circle cx="${WC}" cy="${WY}" r="27.5" fill="#ffc94a" stroke="${D}" stroke-width="2.4"/><circle cx="${WC}" cy="${WY}" r="23" fill="#3a0d26" stroke="${D}" stroke-width="1.4"/>${bl}
        <g class="wh">${seg}${dv}${ic}</g><circle cx="${WC}" cy="${WY}" r="22" fill="none" stroke="${D}" stroke-width="1.4"/>
        <circle cx="${WC}" cy="${WY}" r="5.5" fill="#ffc94a" stroke="${D}" stroke-width="2"/><circle cx="${WC}" cy="${WY}" r="2.2" fill="#ff4f9a"/>
        <g class="pt"><polygon points="27,1.5 37,1.5 32,13" fill="#ffd34d" stroke="${D}" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="4" r="1.8" fill="${D}"/></g>`;
    },
    f(el, t, on) {
      let ang = th(10), spin = false, x = 1, k = -1;
      if (on) { WEV.forEach((e, i) => { if (t >= e) k = i; }); if (k >= 0) { x = (t - WEV[k]) / 1500; const [pv, n] = WANG[k]; ang = pv + (n - pv) * eo(x); spin = x < 1; } }
      q(el, '.wh').setAttribute('transform', `rotate(${ang.toFixed(2)} ${WC} ${WY})`);
      const ph = (((ang % 30) + 30) % 30) / 30, kick = spin ? -26 * Math.max(0, 1 - ph * 3) * (1 - x * 0.7) : 0;
      q(el, '.pt').setAttribute('transform', `rotate(${kick.toFixed(1)} 32 4)`);
      const landed = on && k >= 0 && !spin && t - WEV[k] < 2300;
      el.querySelectorAll('.bl').forEach((b, i) => {
        const lit = spin ? (i + Math.floor(t / 80)) % 2 === 0 : landed ? Math.floor(t / 160) % 2 === 0 : (i + Math.floor(t / 600)) % 2 === 0;
        b.setAttribute('fill', lit ? '#fff7d1' : '#8a5a08');
      });
    }
  };
  // Amnesia: the tile breaks into specks from its right edge, leaving the letter's ghost, then pieces itself back together.
  let rs = 11; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  const AC = [];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) AC.push({ x: 8.8 + i * 5.8, y: 8.8 + j * 5.8, d: (1 - i / 7) * 0.72 + (j / 7) * 0.12 + rnd() * 0.16, vx: 6 + rnd() * 12, vy: -(5 + rnd() * 14) });
  E.amnesia = {
    svg: () => `<defs><mask id="gmeAmM" maskUnits="userSpaceOnUse" x="-10" y="-10" width="84" height="84"><g class="mk">${AC.map(c => `<rect x="${c.x.toFixed(2)}" y="${c.y.toFixed(2)}" width="5.9" height="5.9" fill="#fff"/>`).join('')}</g></mask></defs>
      <rect x="10" y="10" width="44" height="44" rx="9" fill="#b8a7ff14" stroke="#b8a7ff" stroke-width="1.5" stroke-dasharray="3.5 2.6"/>
      <text x="32" y="42.5" text-anchor="middle" font-weight="800" font-size="26" fill="#b8a7ff" opacity=".3">A</text>
      <g mask="url(#gmeAmM)"><rect x="10" y="10" width="44" height="44" rx="9" fill="${TL}" stroke="${D}" stroke-width="2.4"/><rect x="13" y="49" width="38" height="2.6" rx="1.2" fill="#0003"/>
        <text x="32" y="42.5" text-anchor="middle" font-weight="800" font-size="26" fill="${INK}">A</text></g>
      <g class="pp">${AC.map(() => `<rect rx="1" fill="${TL}" opacity="0"/>`).join('')}</g>`,
    f(el, t, on, L = 6830) {
      const p = !on ? 0.28 : t < 300 ? 0 : t < 2300 ? (t - 300) / 2000 : t < L - 1000 ? 1 : t < L - 300 ? 1 - (t - (L - 1000)) / 700 : 0;
      const mk = el.querySelectorAll('.mk rect'), pp = el.querySelectorAll('.pp rect');
      AC.forEach((c, i) => {
        const a = cl((p * 1.3 - c.d) / 0.3), r = pp[i];
        mk[i].setAttribute('opacity', a > 0.02 ? 0 : 1);
        if (a <= 0.02 || a >= 0.98) { r.setAttribute('opacity', 0); return; }
        const sz = 4.8 * (1 - 0.5 * a);
        r.setAttribute('x', (c.x + 0.5 + a * c.vx).toFixed(2)); r.setAttribute('y', (c.y + 0.5 + a * c.vy).toFixed(2));
        r.setAttribute('width', sz.toFixed(2)); r.setAttribute('height', sz.toFixed(2)); r.setAttribute('opacity', (1 - a).toFixed(2));
      });
      el.style.filter = on && p > 0.5 ? `${SH} drop-shadow(0 0 8px #b8a7ff99)` : '';
    }
  };
  // Gold Rush: a pickaxe over a seam of rock with a gold nugget and a gem; it swings when the preview's words break rock.
  E.dig = {
    svg: () => `<path d="M5 56l3-15 9-7 12 1 9-5 13 4 8 10 1 12z" fill="#7a5233" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M9 44l9-7 11 1 9-5 12 4" fill="none" stroke="#a8764a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M10 52l4-3M44 50l5 1M30 54l3-2" stroke="#4e321c" stroke-width="1.8" stroke-linecap="round"/>
      <g class="ng"><path d="M15 47l4-6 7-1 5 4-1 6-7 2-6-1z" fill="#ffd34d" stroke="${D}" stroke-width="1.8" stroke-linejoin="round"/><path d="M19 43.5l3.5-.6" stroke="#fff6c8" stroke-width="1.4" stroke-linecap="round"/></g>
      <path d="M40 45l4-5 5 2-1 6-5 1z" fill="#6fe8ff" stroke="${D}" stroke-width="1.6" stroke-linejoin="round"/>
      <g class="px"><path d="M53 44L31 17" stroke="${D}" stroke-width="6.4" stroke-linecap="round"/><path d="M53 44L31 17" stroke="#c08a4a" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M18 27Q20 8 42 6Q29 13 18 27z" fill="#e3e9f0" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/></g>
      <g class="sk" opacity="0" stroke="#ffe27a" stroke-width="2.2" stroke-linecap="round"><path d="M17 33l-5-5M21 31l1-7M14 37l-8-1"/></g>`,
    f(el, t, on) {
      let a = 12, hit = 0;
      if (on) {
        const ev = [1050, 2650, 4250].filter(e => t >= e).pop();
        if (ev != null) { const dt = t - ev; a = dt < 140 ? 12 - 20 * eo(dt / 140) : -8 + 20 * eo((dt - 140) / 520); hit = dt >= 110 && dt < 460 ? 1 - (dt - 110) / 350 : 0; }
      }
      q(el, '.px').setAttribute('transform', `rotate(${a.toFixed(1)} 53 44)`);
      q(el, '.sk').setAttribute('opacity', hit.toFixed(2));
      q(el, '.ng').setAttribute('transform', `translate(23 46) scale(${(1 + 0.12 * hit).toFixed(3)}) translate(-23 -46)`);
      el.style.filter = hit > 0.2 ? `${SH} drop-shadow(0 0 9px #ffd34daa)` : '';
    }
  };
  // Blitz: an hourglass with a lightning bolt; the sand runs down and jumps back up whenever the preview adds time.
  E.blitz = {
    svg: () => `<defs><clipPath id="gmeBzT"><path d="M20 10h24c0 11-8 15-10 22h-4c-2-7-10-11-10-22z"/></clipPath><clipPath id="gmeBzB"><path d="M30 32h4c2 7 10 11 10 22H20c0-11 8-15 10-22z"/></clipPath></defs>
      <g class="hg"><path d="M20 10h24c0 11-8 15-10 22 2 7 10 11 10 22H20c0-11 8-15 10-22-2-7-10-11-10-22z" fill="#16200a"/>
        <rect class="st" x="18" y="16" width="28" height="16" fill="#e8ffb0" clip-path="url(#gmeBzT)"/>
        <rect class="sb" x="18" y="48" width="28" height="6" fill="#e8ffb0" clip-path="url(#gmeBzB)"/>
        <rect class="sf" x="31.1" y="31" width="1.8" height="22" fill="#e8ffb0"/>
        <path d="M20 10h24c0 11-8 15-10 22 2 7 10 11 10 22H20c0-11 8-15 10-22-2-7-10-11-10-22z" fill="none" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M24 13c1 6 4 9 6 12" fill="none" stroke="#ffffff55" stroke-width="1.6" stroke-linecap="round"/>
        <rect x="14" y="4" width="36" height="7" rx="2.5" fill="#c8f560" stroke="${D}" stroke-width="2.2"/><rect x="14" y="53" width="36" height="7" rx="2.5" fill="#c8f560" stroke="${D}" stroke-width="2.2"/></g>
      <path class="bt" d="M49 17l-9 14h6l-3 12 10-16h-6l3-10z" fill="#f4ffd0" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`,
    f(el, t, on) {
      const EV = [1250, 2850, 4450];
      let p = 0.3, fl = 0;
      if (on) { const k = EV.filter(e => t >= e).length, dt = t - (k ? EV[k - 1] : 0); p = Math.min(0.96, (k ? 0.06 : 0.3) + dt / 2500); if (k) fl = Math.max(0, 1 - dt / 520); }
      const top = 12 + 20 * p, bot = 54 - 19 * p;
      const st = q(el, '.st'), sb = q(el, '.sb');
      st.setAttribute('y', top.toFixed(2)); st.setAttribute('height', Math.max(0, 32 - top).toFixed(2));
      sb.setAttribute('y', bot.toFixed(2)); sb.setAttribute('height', (54 - bot).toFixed(2));
      q(el, '.sf').setAttribute('opacity', p < 0.95 ? 1 : 0);
      q(el, '.hg').setAttribute('transform', `translate(32 32) scale(${(1 + 0.07 * fl).toFixed(3)}) translate(-32 -32)`);
      q(el, '.bt').setAttribute('transform', `translate(47 30) scale(${(1 + 0.25 * fl).toFixed(3)}) translate(-47 -30)`);
      el.style.filter = fl > 0.1 ? `${SH} drop-shadow(0 0 10px #c8f560cc)` : '';
    }
  };
  // Random: a die that tumbles and lands on a new face each time the preview picks a mode.
  const PIP = [[20, 20], [32, 20], [44, 20], [20, 32], [32, 32], [44, 32], [20, 44], [32, 44], [44, 44]];
  const FACE = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  E.random = {
    svg: () => `<g class="dc"><rect x="9" y="9" width="46" height="46" rx="11" fill="#fff4fb" stroke="${D}" stroke-width="2.6"/>
      <rect x="13" y="13" width="38" height="38" rx="8" fill="none" stroke="#ffc2ef" stroke-width="1.6"/><path d="M14 46q0 5 5 5h26" fill="none" stroke="#f0b3df" stroke-width="2.4" stroke-linecap="round"/>
      ${PIP.map(([x, y], i) => `<circle class="p${i}" cx="${x}" cy="${y}" r="4.6" fill="#c2369f" stroke="${D}" stroke-width="1.2"/>`).join('')}</g>
      <path class="sp" d="M53 6l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="${'#ff7ad9'}" stroke="${D}" stroke-width="1.2" opacity="0"/>`,
    f(el, t, on) {
      const EV = [400, 2100, 3800], LAND = [3, 5, 6];
      let face = 5, a = 0, hop = 0, fl = 0;
      if (on) {
        const k = EV.filter(e => t >= e).length;
        if (k) { const dt = t - EV[k - 1];
          if (dt < 520) { face = 1 + (Math.floor(dt / 70) + k * 2) % 6; a = 360 * eo(dt / 520); hop = Math.sin(Math.PI * cl(dt / 520)) * 9; } else face = LAND[k - 1];
          fl = dt >= 520 && dt < 1100 ? 1 - (dt - 520) / 580 : 0; }
        else face = 2;
      }
      PIP.forEach((_, i) => q(el, '.p' + i).setAttribute('opacity', FACE[face].includes(i) ? 1 : 0));
      q(el, '.dc').setAttribute('transform', `translate(0 ${(-hop).toFixed(1)}) rotate(${a.toFixed(1)} 32 32)`);
      q(el, '.sp').setAttribute('opacity', fl.toFixed(2));
      el.style.filter = fl > 0.1 ? `${SH} drop-shadow(0 0 10px #ff7ad9cc)` : '';
    }
  };
  return E;
})();
const gmEmbFrame = (em, t, on, L) => { const e = GM_EMB[em.dataset.e], svg = em.firstElementChild; if (e && svg) e.f(svg, t, on, L); };
function gmSprite(k) {
  const d = new Date();
  if (k === 'daily') return `<span class="pk-cal"><b>${String(d.getDate()).padStart(2, '0')}</b><small>${esc(d.toLocaleDateString(undefined, { month: 'short' }))}</small></span>`;
  if (k === 'ranked') return '<span class="pk-tiers"><i class="t1">C</i><i class="t3">B</i><i class="t2">A</i></span>';
  if (k === 'classic') return `<span class="sp-cw">${[['d', 0, 2, 1], ['w', 1, 1], ['o', 1, 2, 1], ['r', 1, 3], ['d', 1, 4], ['n', 2, 2, 1], ['e', 3, 2, 1]].map(([ch, rr, q, g]) => `<i${g ? ' class="g"' : ''} style="--r:${rr};--q:${q}">${ch}</i>`).join('')}</span>`;
  if (GM_EMB[k]) return `<span class="sp-em" data-e="${k}"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">${GM_EMB[k].svg()}</svg></span>`;
  return '';
}
function gmArt(k) {
  return `<span class="gmw" data-k="${k}"><span class="gmw-l"></span><span class="gmw-t"></span><span class="gmw-sp">${gmSprite(k)}</span><span class="gmw-fx"></span></span>`;
}
/* The preview player. A script is a list of [ms from the start, op, ...args]; pieces land on whatever is under them,
   so several can be in the air at once. Ops: d drop a piece, w score a word, s stones rise, c change tiles' look,
   b a banner, t tilt the rows, x a bomb, f forget a letter, g the emblem reacts. Then it fades and starts over. */
const GMP = { run: 0, k: null, w: null, timers: [], em: null, t0: 0, L: 0, raf: 0 };
const gmpCalm = () => document.documentElement.classList.contains('calm') || document.body.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
function gmpLater(S, ms, fn) { if (S.calm) { fn(); return; } const run = S.run; GMP.timers.push(setTimeout(() => { if (run === GMP.run) fn(); }, ms)); }
function gmpTile(S, id, x, y, ch, cls) {
  const el = document.createElement('i');
  el.className = cls || ''; el.textContent = ch; el._x = x; el._y = y;
  el.style.setProperty('--x', x); el.style.setProperty('--y', y);
  S.t.appendChild(el); S.ids[id] = el;
  return el;
}
function gmpMove(S, e, x, y, ms) {
  const dx = (e._x - x) * S.step, dy = (y - e._y) * S.step;
  e._x = x; e._y = y; e.style.setProperty('--x', x); e.style.setProperty('--y', y);
  if (!S.calm && (dx || dy)) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: ms || 170 + 45 * Math.max(Math.abs(dx), Math.abs(dy)) / S.step, easing: dy < 0 ? 'cubic-bezier(.5,0,.9,.6)' : 'cubic-bezier(.2,.7,.3,1)' });
}
const gmpTiles = S => Object.values(S.ids).filter(e => e.isConnected && !e.classList.contains('gone'));
function gmpGravity(S) {
  for (let x = 0; x < 6; x++) {
    const col = gmpTiles(S).filter(e => e._x === x).sort((p, q) => p._y - q._y);
    col.forEach((e, i) => { if (e._y !== i) gmpMove(S, e, x, i); });
    S.h[x] = col.length;
  }
}
function gmpRemove(S, els) {
  els.forEach(e => { e.classList.add('gone'); setTimeout(() => e.remove(), 280); });
  gmpLater(S, 260, () => gmpGravity(S));
}
function gmpPop(S, els, big, small, cls = '') {
  if (S.calm || !els.length) return;
  const xs = els.map(e => e._x), ys = els.map(e => e._y), p = document.createElement('span');
  p.className = 'gmw-pop ' + cls;
  p.style.setProperty('--cx', (Math.min(...xs) + Math.max(...xs) + 1) / 2); p.style.setProperty('--cy', Math.max(...ys) + 1);
  p.innerHTML = `<b>${esc(big)}</b>${small ? `<small>${esc(small)}</small>` : ''}`;
  S.fx.appendChild(p); setTimeout(() => p.remove(), 1300);
}
const GMP_OPS = {
  // A piece: letters across from column x (or down, top letter first, with {v:1}).
  d(S, id, x, str, o = {}) {
    const L = [...str], cells = [];
    if (o.v) { const y0 = S.h[x]; L.forEach((ch, j) => cells.push([x, y0 + L.length - 1 - j, ch])); S.h[x] += L.length; }
    else { const y0 = Math.max(...L.map((_, i) => S.h[x + i])); L.forEach((ch, i) => { cells.push([x + i, y0, ch]); S.h[x + i] = y0 + 1; }); }
    const top = Math.max(...cells.map(c => c[1])), dist = (S.rows + 1 - top) * S.step, dur = o.ms || 260 + 26 * (S.rows - top);
    cells.forEach(([cx, cy, ch], j) => {
      const el = gmpTile(S, id + j, cx, cy, ch, o.cls || '');
      if (S.calm) return;
      el.animate([{ transform: `translateY(${-dist}px)` }, { transform: 'none' }], { duration: dur, easing: 'cubic-bezier(.45,0,.9,.55)', fill: 'backwards' });
      el.animate([{ transform: 'scale(1.08,.84)' }, { transform: 'none' }], { duration: 170, delay: dur, easing: 'ease-out' });
    });
  },
  // A word scores: it flashes, its points float up, then it banks (a look) or clears.
  w(S, ids, look, pts, label) {
    const els = ids.map(i => S.ids[i]).filter(e => e && e.isConnected);
    els.forEach(e => e.classList.add('hit'));
    gmpPop(S, els, '+' + pts, label, look === 'gd' ? 'gold' : look === 'lit' ? 'lit' : '');
    gmpLater(S, 380, () => {
      els.forEach(e => e.classList.remove('hit'));
      if (look === 'clear') gmpRemove(S, els);
      else els.forEach(e => { e.classList.remove('ice', 'rot', 'ban', 'tg'); look.split(' ').forEach(c => c && e.classList.add(c)); });
    });
  },
  // A row of stone pushes in from the bottom.
  s(S, n = 1, cls = 'stn') {
    gmpTiles(S).forEach(e => gmpMove(S, e, e._x, e._y + n, 320));
    for (let y = 0; y < n; y++) for (let x = 0; x < 6; x++) {
      const el = gmpTile(S, `st${++S.sn}`, x, y, '', cls);
      if (!S.calm) el.animate([{ transform: `translateY(${n * S.step}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.3,1)' });
    }
    S.h = S.h.map(v => v + n);
  },
  c(S, ids, add, rem = '') { ids.forEach(i => { const e = S.ids[i]; if (!e) return; rem.split(' ').forEach(c => c && e.classList.remove(c)); add.split(' ').forEach(c => c && e.classList.add(c)); }); },
  // Puzzle Box: a block already in the box at the start (a stone, moss, or a gem square that tiles land on).
  p(S, id, x, y, ch, cls, o = {}) { gmpTile(S, id, x, y, ch, cls); if (!o.flat) S.h[x] = Math.max(S.h[x], y + 1); },
  // Moss about to spread wobbles; then new moss pops in beside it.
  k(S, id) { const e = S.ids[id]; if (e) e.classList.add('wob'); },
  m(S, id, x, y, from) {
    const f = S.ids[from]; if (f) f.classList.remove('wob');
    const el = gmpTile(S, id, x, y, '', 'moss'); S.h[x] = Math.max(S.h[x], y + 1);
    if (!S.calm) el.animate([{ transform: 'scale(.3)', filter: 'brightness(1.8)' }, { transform: 'scale(1.08)', offset: 0.7 }, { transform: 'none', filter: 'none' }], { duration: 520, easing: 'ease-out' });
  },
  b(S, big, cls = '', small = '') {
    if (S.calm) return;
    const el = document.createElement('span'); el.className = 'gmw-ban ' + cls;
    el.innerHTML = `<b>${esc(big)}</b>${small ? `<small>${esc(small)}</small>` : ''}`;
    S.fx.appendChild(el); setTimeout(() => el.remove(), 1600);
  },
  // Chaos: every row slides to one side, then the tiles settle.
  t(S, dir = -1) {
    const rows = {}; gmpTiles(S).forEach(e => (rows[e._y] = rows[e._y] || []).push(e));
    Object.values(rows).forEach(rw => { rw.sort((p, q) => p._x - q._x); if (dir > 0) rw.reverse(); rw.forEach((e, i) => { const nx = dir < 0 ? i : 5 - i; if (e._x !== nx) gmpMove(S, e, nx, e._y, 260); }); });
    gmpLater(S, 300, () => gmpGravity(S));
  },
  // Chaos: a bomb clears the tiles around it.
  x(S, id) {
    const bm = S.ids[id]; if (!bm) return;
    const near = gmpTiles(S).filter(e => Math.abs(e._x - bm._x) <= 1 && Math.abs(e._y - bm._y) <= 1);
    if (!S.calm) { const f = document.createElement('span'); f.className = 'gmw-boom'; f.style.setProperty('--cx', bm._x + 0.5); f.style.setProperty('--cy', bm._y + 0.5); S.fx.appendChild(f); setTimeout(() => f.remove(), 700);
      S.w.animate([{ transform: 'translate(2px,-1px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'none' }], { duration: 240 }); }
    gmpRemove(S, near);
  },
  // Amnesia: the Jelly eats a letter (its tiles go hollow), then gives it back.
  f(S, ch) {
    gmpTiles(S).filter(e => e.textContent === ch).forEach(e => e.classList.add('ban'));
    GMP_OPS.b(S, ch.toUpperCase(), 'amn', 'Eaten');
  },
  r(S, ch) {
    gmpTiles(S).filter(e => e.textContent === ch).forEach(e => e.classList.remove('ban'));
    GMP_OPS.b(S, ch.toUpperCase(), 'amn', 'Remembered');
  },
  g(S) { const sp = S.w.querySelector('.gmw-sp'); if (!sp || S.calm) return; sp.classList.remove('go'); void sp.offsetWidth; sp.classList.add('go'); },
  // Gold Rush: TNT goes off (the flash and the shake; the rock it breaks is cleared with w).
  y(S, x, y) {
    if (S.calm) return;
    const f = document.createElement('span'); f.className = 'gmw-boom'; f.style.setProperty('--cx', x + 0.5); f.style.setProperty('--cy', y + 0.5); S.fx.appendChild(f); setTimeout(() => f.remove(), 700);
    S.w.animate([{ transform: 'translate(2px,-1px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'none' }], { duration: 240 });
  },
};
const GMP_SCRIPT = {
  // Random: the die rolls three times, each landing on a different mode, while a couple of words go down.
  random: () => { const p = shuffled(randPool().length > 2 ? randPool() : MODE_KEYS).slice(0, 3).map(k => MODES[k].name);
    return [[0, 'd', 'a', 0, 'di'], [170, 'd', 'b', 2, 'e'], [400, 'g'], [450, 'b', p[0], 'rnd', 'This time'],
      [1000, 'w', ['a0', 'a1', 'b0'], 'b', 30, 'Banked'], [1700, 'd', 'c', 0, 'ro'], [1850, 'd', 'd', 2, 'll'], [2100, 'g'], [2150, 'b', p[1], 'rnd', 'Next time'],
      [2700, 'w', ['c0', 'c1', 'd0', 'd1'], 'b', 40, 'Banked'], [3400, 'd', 'e', 1, 'ag'], [3550, 'd', 'f', 3, 'ain'], [3800, 'g'], [3850, 'b', p[2], 'rnd', 'And after that'],
      [4500, 'w', ['e0', 'e1', 'f0', 'f1', 'f2'], 'b', 60, 'Banked']]; },
  daily: () => { const day = todayStr(), w = dailyWord(day).slice(0, 6), n = w.length, pz = dailyVariant(day) === 'puzzle';
    return [...[0, 1, 2].filter(i => w.slice(i * 2, i * 2 + 2)).map(i => [i * 170, 'd', 'abc'[i], i * 2, w.slice(i * 2, i * 2 + 2)]), [500, 'g'],
      [1100, 'w', ['a0', 'a1', 'b0', 'b1', 'c0', 'c1'].slice(0, n), 'b w', 240, pz ? 'Bonus word ×1.5' : 'Word of the day ×2'],
      [1800, 'd', 'e', 0, 'so'], [1950, 'd', 'f', 3, 'n', { v: 1 }], [2100, 'd', 'g', 2, 'w'], [2250, 'd', 'h', 4, 'it'],
      [2800, 'w', ['e0', 'e1', 'g0'], 'b', 30, 'Banked'], [3300, 's', 1], [3350, 'b', 'Hazard', 'haz', 'Stones rise'],
      [3900, 'd', 'i', 0, 'ha'], [4050, 'd', 'j', 2, 'te'], [4200, 'd', 'k', 5, 'd'], [4800, 'w', ['i0', 'i1', 'j0', 'j1', 'k0'], 'b', 60, 'Banked']]; },
  ranked: () => [[0, 'd', 'a', 0, 'cl'], [170, 'd', 'b', 2, 'imb'], [900, 'w', ['a0', 'a1', 'b0', 'b1', 'b2'], 'b', 150, 'Climb'],
    [1500, 'd', 'c', 1, 'to'], [1650, 'd', 'd', 4, 'p', { v: 1 }], [1800, 'd', 'e', 3, 'p'], [2400, 'w', ['c0', 'c1', 'e0'], 'b', 30, 'Top'],
    [2900, 'g'], [2950, 'b', 'Rank up', 'rk', 'Grade C'], [3700, 'd', 'f', 0, 'wi'], [3850, 'd', 'g', 2, 'ns'], [4500, 'w', ['f0', 'f1', 'g0', 'g1'], 'b', 40, 'Wins']],
  classic: () => [[0, 'd', 'a', 0, 'ca'], [170, 'd', 'b', 3, 'end'], [480, 'd', 'c', 2, 't'],
    [1050, 'w', ['a0', 'a1', 'c0'], 'b', 30, 'Banked'], [1300, 'w', ['b0', 'b1', 'b2'], 'b', 30, 'Banked'],
    [1650, 'd', 'e', 1, 'se', { v: 1 }], [1800, 'd', 'f', 4, 'or'], [2400, 'w', ['e0', 'e1', 'a1'], 'clear', 90, 'Cash in ×3'],
    [3200, 's', 1], [3250, 'b', 'Hazard', 'haz', 'Stones rise'],
    [3800, 'd', 'g', 0, 'ha'], [3950, 'd', 'h', 2, 't'], [4600, 'w', ['g0', 'g1', 'h0'], 'b', 30, 'Banked']],
  // Puzzle Box: stone posts (one hanging in the air), a moss block and gem squares start in the box; WORD lands on the gem (×2), SKY is
  // built against the stone (+50%), and the moss wobbles and spreads twice.
  puzzle: () => [[0, 'p', 's1', 0, 0, '', 'rk'], [0, 'p', 's2', 0, 1, '', 'rk'], [0, 'p', 'm1', 5, 0, '', 'moss'], [0, 'p', 'g1', 2, 0, '×2', 'gem', { flat: 1 }],
    [0, 'p', 's3', 0, 4, '', 'rk', { flat: 1 }], [0, 'p', 's4', 0, 5, '', 'rk', { flat: 1 }], [0, 'p', 's5', 5, 5, '', 'rk', { flat: 1 }], [0, 'p', 'g2', 5, 3, '×3', 'gem g3', { flat: 1 }],
    [150, 'd', 'a', 1, 'wo'], [300, 'd', 'b', 3, 'rd'], [450, 'g'], [700, 'c', ['a1'], 'ongem'],
    [950, 'w', ['a0', 'a1', 'b0', 'b1'], 'lit', 160, 'Gem ×2'], [1500, 'k', 'm1'], [2400, 'm', 'm2', 5, 1, 'm1'],
    [2600, 'd', 'c', 1, 'sk'], [2750, 'd', 'd', 3, 'y'], [3300, 'w', ['c0', 'c1', 'd0'], 'lit', 45, 'Stone +50%'],
    [3500, 'k', 'm2'], [4400, 'm', 'm3', 4, 1, 'm2'], [4500, 'g'], [4550, 'b', 'Moss spreads', 'pz', 'Build around it']],
  bounty: () => [[0, 'b', 'Wanted', 'bnt', 'Star · ×3 bounty'], [300, 'd', 'a', 0, 'co'], [450, 'd', 'b', 2, 'in'],
    [1050, 'w', ['a0', 'a1', 'b0', 'b1'], 'b', 40, 'Banked'], [1300, 'd', 'c', 1, 'st'], [1450, 'd', 'd', 3, 'ar'],
    [2000, 'c', ['c0', 'c1', 'd0', 'd1'], 'tg'], [2400, 'w', ['c0', 'c1', 'd0', 'd1'], 'gd', 360, 'Bounty ×3'], [2450, 'g'],
    [3200, 'd', 'e', 0, 'ga'], [3350, 'd', 'f', 4, 'te'], [3500, 'd', 'g', 2, 'l'], [4100, 'b', 'Wanted', 'bnt', 'Gold · ×4 bounty']],
  rot: () => [[0, 'b', 'Blizzard', 'frz', 'Frost creeps in'], [300, 'd', 'a', 0, 'fr'], [450, 'd', 'b', 2, 'ost'],
    [1000, 'c', ['a0', 'b2'], 'ice'], [1250, 'd', 'c', 1, 'wa'], [1400, 'd', 'd', 3, 'rm'], [1700, 'c', ['a1', 'b1', 'c0'], 'ice'],
    [2300, 'w', ['a0', 'a1', 'b0', 'b1', 'b2'], 'clear', 150, 'Ice shatters'], [3000, 'g'], [3050, 'b', 'Summer', 'thaw', 'The thaw sets in'],
    [3300, 'c', ['c1', 'd0'], 'rot'], [3700, 'd', 'e', 0, 'he'], [3850, 'd', 'f', 4, 'at'], [4500, 'w', ['c0', 'c1', 'd0', 'd1'], 'clear', 120, 'Rot burns away']],
  chaos: () => [[0, 'g'], [50, 'b', 'Tilt', 'chs', 'New rule'], [300, 'd', 'a', 1, 'ch'], [450, 'd', 'b', 4, 'os'], [600, 'd', 'c', 3, 'a'],
    [1200, 't', -1], [1700, 'w', ['a0', 'a1', 'c0', 'b0', 'b1'], 'clear', 150, 'Chaos'],
    [2300, 'g'], [2350, 'b', 'Bombs', 'chs', 'New rule'], [2600, 'd', 'e', 0, 'bo'], [2750, 'd', 'f', 2, 'mb'], [3000, 'd', 'x', 2, ' ', { cls: 'bomb' }],
    [3600, 'x', 'x0'], [4200, 'g'], [4250, 'b', 'Jackpot', 'chs', 'Every word ×3'], [4500, 'd', 'g', 2, 'win'], [5100, 'w', ['g0', 'g1', 'g2'], 'gd', 90, 'Jackpot ×3']],
  amnesia: () => [[0, 'd', 'a', 0, 'le'], [150, 'd', 'b', 2, 'mon'], [300, 'd', 'c', 5, 's'],
    [950, 'w', ['a0', 'a1', 'b0', 'b1', 'b2', 'c0'], 'b', 120, 'Banked'], [1500, 'b', 'Hunger', 'amn', 'It wants a letter'], [2100, 'g'], [2150, 'f', 'e'],
    [2800, 'd', 'd', 0, 'ma'], [2950, 'd', 'e', 2, 'ts'], [3600, 'w', ['d0', 'd1', 'e0', 'e1'], 'clear', 60, 'Belly full'],
    [4200, 'g'], [4250, 'r', 'e']],
  // Gold Rush: two layers of rock with gold, a gem and TNT. CAT breaks the rock under it (gold +150), HEN cracks the hard
  // rock and sets off the TNT, then a new layer rises and GOLD is spelled on top.
  dig: () => [...[['dg hd', 'dg', 'dg gm', 'dg', 'dg', 'dg au'], ['dg', 'dg au', 'dg', 'dg hd', 'dg tn', 'dg']].flatMap((row, y) => row.map((c, x) => [0, 'p', 'qr'[y] + x, x, y, '', c])),
    [150, 'd', 'a', 0, 'ca'], [300, 'd', 'b', 2, 't'], [900, 'w', ['a0', 'a1', 'b0'], 'b', 30, 'Banked'], [1050, 'g'],
    [1100, 'w', ['r0', 'r1', 'r2'], 'clear', 150, 'Gold +150'],
    [1800, 'd', 'c', 3, 'he'], [1950, 'd', 'd', 5, 'n'], [2500, 'w', ['c0', 'c1', 'd0'], 'b', 30, 'Banked'], [2650, 'g'],
    [2700, 'y', 4, 1], [2700, 'w', ['r3', 'r4', 'r5', 'q3', 'q4', 'q5'], 'clear', 150, 'TNT · gold +150'],
    [3300, 's', 1, 'dg'], [3320, 'c', ['st2'], 'au'], [3320, 'c', ['st5'], 'tn'], [3350, 'b', 'Rock rises', 'dig', 'Sooner every time'],
    [3700, 'd', 'e', 0, 'go'], [3850, 'd', 'f', 2, 'ld'], [4200, 'w', ['e0', 'e1', 'f0', 'f1'], 'b', 60, 'Banked'], [4250, 'g']],
  // Blitz: RUSH uses a clock tile (+5s), TIME and STOP keep the combo going, and the clock is frozen for a moment.
  blitz: () => [[0, 'b', 'Blitz', 'bz', '60 seconds on the clock'], [300, 'd', 'a', 0, 'ru'], [450, 'd', 'b', 2, 's', { cls: 'tmt' }], [600, 'd', 'c', 3, 'h'],
    [1100, 'w', ['a0', 'a1', 'b0', 'c0'], 'b', 60, '+2.5s · clock tile +4s'], [1250, 'g'],
    [1700, 'd', 'd', 0, 'ti'], [1850, 'd', 'e', 2, 'me'], [2700, 'w', ['d0', 'd1', 'e0', 'e1'], 'b', 72, 'Combo ×1.2 · +2.5s'], [2850, 'g'],
    [3300, 'd', 'f', 0, 'st'], [3450, 'd', 'g', 2, 'op'], [3600, 'b', 'Freeze', 'frz', 'The clock stops for 6s'],
    [4300, 'w', ['f0', 'f1', 'g0', 'g1'], 'b', 86, 'Combo ×1.4 · +2.5s'], [4450, 'g']],
};
function gmpStop() {
  GMP.run++; GMP.timers.forEach(clearTimeout); GMP.timers = [];
  if (GMP.w) { const t = GMP.w.querySelector('.gmw-t'), fx = GMP.w.querySelector('.gmw-fx'), sp = GMP.w.querySelector('.gmw-sp');
    t.classList.remove('fade'); t.textContent = ''; fx.textContent = ''; if (sp) sp.classList.remove('go'); }
  cancelAnimationFrame(GMP.raf);
  if (GMP.em) gmEmbFrame(GMP.em, 0, false);
  GMP.k = null; GMP.w = null; GMP.em = null;
}
function gmpPlay(card) {
  gmpStop();
  const w = card && card.querySelector('.gmw');
  if (!w || !+w.dataset.rows || $('#modesPage').hidden || !GMP_SCRIPT[card.dataset.q]) return;
  const S = { w, t: w.querySelector('.gmw-t'), fx: w.querySelector('.gmw-fx'), rows: +w.dataset.rows, step: (+w.dataset.c || 20) + (+w.dataset.g || 2),
    h: [0, 0, 0, 0, 0, 0], ids: {}, sn: 0, run: GMP.run, calm: gmpCalm() };
  GMP.k = card.dataset.q; GMP.w = w;
  const steps = GMP_SCRIPT[GMP.k](), end = Math.max(...steps.map(st => st[0]));
  // Without motion: just the preview's last frame.
  if (S.calm) { steps.forEach(([, op, ...args]) => GMP_OPS[op](S, ...args)); return; }
  GMP.em = w.querySelector('.sp-em'); GMP.t0 = performance.now(); GMP.L = end + 2380;
  if (GMP.em) { const run = GMP.run, em = GMP.em, loop = () => { if (run !== GMP.run || !em.isConnected) return; gmEmbFrame(em, performance.now() - GMP.t0, true, GMP.L); GMP.raf = requestAnimationFrame(loop); }; loop(); }
  for (const [at, op, ...args] of steps) GMP.timers.push(setTimeout(() => { if (S.run === GMP.run) GMP_OPS[op](S, ...args); }, at));
  GMP.timers.push(setTimeout(() => {
    if (S.run !== GMP.run) return;
    S.t.classList.add('fade');
    GMP.timers.push(setTimeout(() => { if (S.run === GMP.run) gmpPlay(card); }, 480));
  }, end + 1900));
}
// The picked card plays; nothing plays while the page is closed.
function gmpSync() {
  const on = $('#gmCards .gm-card.on');
  if ($('#modesPage').hidden || !on) { if (GMP.w) gmpStop(); return; }
  if (GMP.k !== on.dataset.q || !GMP.w || !GMP.w.isConnected) gmpPlay(on);
}
const gmCur = () => playTab === 'daily' || playTab === 'ranked' ? playTab : randomPick ? 'random' : pickMode;
const fixedNow = () => playTab === 'daily' || playTab === 'ranked';
function showModesPage() {
  showOv($('#modesPage'), $('#gmBack'));
  renderModesPage(true);
  const on = $('#gmCards .gm-card.on'); if (on) on.focus({ preventScroll: true });
}
// One step left or right round the carousel.
function gmStep(d) {
  const k = GM_ORDER[(GM_ORDER.indexOf(gmCur()) + d + GM_ORDER.length) % GM_ORDER.length];
  quickPick(k);
  const b = $(`#gmCards [data-q="${k}"]`); if (b && document.activeElement && document.activeElement.closest('#gmCards')) b.focus({ preventScroll: true });
}
// Each mode's blocks and powers for the details panel: [tile, name, what it does]. Tiles use the guide's rgArt tokens.
const GM_BLOCKS = {
  classic: [['c:bank', 'Gold word', 'Spell 3 to 5 letters across to bank it. A word down through gold words cashes them in for a multiplier.'],
    ['s:pw.clr', 'Clear', 'A glowing letter. Score a word with it, then use it to wipe your bottom row.'],
    ['m:pw.scr', 'Scramble', 'A glowing letter that shuffles the patch where your piece is about to land.'],
    ['#:stone', 'Stone', 'A hazard that lands on your stack. Score a word while it waits in the meter to block it.']],
  rot: [['a:ice', 'Ice letter', 'In every Blizzard piece. It spells words like any letter and holds one letter on top; with a second, it shatters after a drop that scores nothing.'],
    ['c:snow', 'Snow', 'Blizzards bury the letters already on your board.'],
    ['k:orb', 'Rot tile', 'Rots the words beside it in summer. Spell a word with it to earn Ignite.'],
    ['#:rub', 'Rubble', 'What summer leaves of a banked word. Only fire burns it away.'],
    ['f:emb', 'Ignite', 'The only power. Burns away the rot it touches, melts ice, and its words score ×3.']],
  puzzle: [['w:lit', 'Lit word', 'Every new word lights up, scores and stays in the box.'],
    ['#:rock', 'Stone', 'Never moves. A word built against one scores +50%.'],
    ['×2:gem', 'Gem square', 'A word over it scores ×2, or ×3 on a gold one.'],
    ['#:mossc', 'Moss', 'Grows into an empty square beside it every 30 seconds.'],
    ['★:wild', 'Wildcard', 'Turns into the best letter. Each bonus word you spell gives one back.']],
  bounty: [['s:tg', 'Bounty word', 'Up to three at once, 45 seconds each. Spell one for ×2 to ×4 and a bigger bounty multiplier.'],
    ['c:bank', 'Gold word', 'Bank words across and cash them in down, as in Classic.'],
    ['s:pw.clr', 'Clear and Scramble', 'Glowing letters earn the usual powers.'],
    ['#:stone', 'Stone', 'Hazards still land. In battles, a claimed bounty sends stones to the leader.']],
  chaos: [['#:bomb', 'Bomb', 'During Bombs, blasts the tiles around where it lands.'],
    ['★:wild', 'Wildcard', 'During Wildcards, turns into the best letter.'],
    ['g:giant', 'Giant piece', 'During Giants, pieces come bigger.'],
    ['#:stone', 'Rockslide', 'During Rockslide, stones tumble onto your stack.']],
  amnesia: [['e:eat', 'Eaten letter', "Hollow, and spells nothing. Fill the Jelly's belly in 25 seconds to get it back, or it's gone for good."],
    ['c:blank', 'Blank letter', 'In Fog, letters go blank once they land. They still spell what they did, and a word using one scores ×2.'],
    ['#:dead', 'Dead letter', 'In Spit, every third piece carries one. It lands as a stone.']],
  dig: [['#:dg', 'Soft rock', 'Breaks when a word touches it, and anything above falls in.'],
    ['#:dg.hd', 'Hard rock', 'Cracks on the first hit and breaks on the second.'],
    ['#:dg.au', 'Gold', 'Dig it out for 150 points.'],
    ['#:dg.gm', 'Gem', 'Dig it out for 400 points.'],
    ['#:dg.tn', 'TNT', 'Blasts all the rock around it.']],
  blitz: [['s:tmt', 'Clock tile', 'On every fourth piece. Use it in a word for 4 more seconds.'],
    ['f:pw.frz', 'Freeze', 'A power that stops the clock for 6 seconds.'],
    ['c:bank', 'Gold word', 'Every word adds time: 1.5 to 3.5 seconds, or 6 for a full row.']],
};
const gmTile = t => `<span class="rg-art gm-tl" aria-hidden="true">${rgArt([t]).replace(/^<div class="rg-row">|<\/div>$/g, '')}</span>`;
// The details beside the picked card's well.
const gmMixN = n => `${n} mode${n === 1 ? '' : 's'}`;
const gmMixChips = () => MODE_KEYS.filter(q => !isSoon(q)).map(q => { const lk = !has(q), off = randOff.has(q);
  return `<span class="gm-mx${lk ? ' lk' : off ? ' off' : ''}" data-mx="${q}" role="checkbox" aria-checked="${!lk && !off}"${lk ? ' aria-disabled="true"' : ''} tabindex="0" title="${esc(lk ? lockMsg(q) : off ? `${MODES[q].name} is left out. Click to put it back.` : `Click to leave ${MODES[q].name} out`)}"><i class="mi" data-i="${q}" aria-hidden="true"></i><span>${esc(QS_SHORT[q] || MODES[q].name)}</span></span>`; }).join('');
// Random's details: clicking a mode leaves it out of the mix (or puts it back). At least one mode always stays in.
function gmMixToggle(el) {
  const q = el.dataset.mx; if (!q || el.classList.contains('lk')) { nope(el); return; }
  if (!randOff.has(q) && randPool().length <= 1) { nope(el); toast('Random needs at least one mode in the mix', ''); return; }
  if (randOff.has(q)) randOff.delete(q); else randOff.add(q);
  store.set('wordfall-random-off', JSON.stringify([...randOff]));
  const off = randOff.has(q);
  document.querySelectorAll(`#modesPage .gm-mx[data-mx="${q}"]`).forEach(c => { c.classList.toggle('off', off); c.setAttribute('aria-checked', String(!off));
    c.title = off ? `${MODES[q].name} is left out. Click to put it back.` : `Click to leave ${MODES[q].name} out`; });
  const n = randPool().length; document.querySelectorAll('.gm-mixn').forEach(b => setText(b, gmMixN(n)));
  sfx('blip');
  renderModesPage();
}
function gmMore(k) {
  const dv = dailyVariant(todayStr()), m = k === 'daily' ? dv : k;
  const desc = k === 'ranked' ? 'Rated matches against other players and ranked bots, with grades to climb each season.'
    : k === 'daily' ? `Today it's ${MODES[dv].name}. The same board, pieces${dv === 'amnesia' ? '' : ' and bonus word'} for everyone, so scores compare fairly on the leaderboard.` : VDESC[k] || '';
  if (k === 'random') { const pool = randPool();
    return `<span class="gm-mh">Random</span><span class="gm-mt">${esc(GM_TAG.random)}</span><span class="gm-md">${esc(RANDOM_DESC)}</span>
    <span class="gm-bl"><span class="gm-bh">In the mix · <b class="gm-mixn">${gmMixN(pool.length)}</b><small>Click a mode to leave it out</small></span><span class="gm-mix" role="group" aria-label="Modes Random can pick">${gmMixChips()}</span></span>`; }
  const bl = GM_BLOCKS[m] || [];
  return `<span class="gm-mh">${esc(QS_NAME[k] || MODES[k].name)}</span><span class="gm-mt">${esc(GM_TAG[k])}${k === 'ranked' ? '' : diffTag(m)}${isWip(k) ? '<span class="dif wip">Work in progress</span>' : ''}</span><span class="gm-md">${esc(desc)}${isWip(k) ? '<span class="gm-wipn">Still in development: its rules and scoring may change.</span>' : ''}</span>
    ${bl.length ? `<span class="gm-bl"><span class="gm-bh">${k === 'daily' ? `${esc(MODES[m].name)}: blocks and powers` : 'Blocks and powers'}</span>${bl.map(([t, n, d]) => `<span class="gm-br">${gmTile(t)}<span><b>${esc(n)}</b><em>${esc(d)}</em></span></span>`).join('')}</span>` : ''}`;
}
// Carousel sizes: card width from the space there is, plus the details panel when the screen is wide enough for it.
function gmCarFit() {
  const box = $('#gmCards'), car = box && box.parentElement; if (!car || !car.clientWidth) return;
  const W = car.clientWidth, H = box.clientHeight - 20, wide = W >= 760;
  let cw, dw;
  if (wide) { cw = Math.round(Math.max(170, Math.min(H * 0.6, 380, (W / 2 - 58) / 1.6))); dw = Math.round(Math.min(cw * 0.95, 400)); }
  else { cw = Math.round(Math.max(130, Math.min(H * 0.62, W * 0.5))); dw = 0; }
  Object.assign(gmCarFit, { cw, dw });
  box.style.setProperty('--cw', cw + 'px'); box.style.setProperty('--dw', dw + 'px');
  $('#modesPage .gm-in').classList.toggle('wide', wide);
  gmCarPos();
}
// Where each card sits: the picked one in the middle, two a side stepping back and fading, the rest out of sight.
function gmCarPos() {
  const box = $('#gmCards'), cw = gmCarFit.cw, dw = gmCarFit.dw; if (!box || !cw) return;
  const n = GM_ORDER.length, c = GM_ORDER.indexOf(gmCur()), S = [1, 0.8, 0.64, 0.52], O = [1, 0.72, 0.36, 0];
  box.querySelectorAll('.gm-card').forEach(b => {
    let d = (GM_ORDER.indexOf(b.dataset.q) - c + n) % n; if (d > n / 2) d -= n;
    const a = Math.min(Math.abs(d), 3), x = d ? Math.sign(d) * ((cw + dw) / 2 + (0.2 + 0.45 * (a - 1)) * cw) : 0;
    b.style.setProperty('--x', x.toFixed(1) + 'px'); b.style.setProperty('--s', S[a]); b.style.setProperty('--o', O[a]); b.style.setProperty('--zi', 10 - a);
    b.classList.toggle('far', a >= 3); b.setAttribute('aria-hidden', String(a >= 3));
  });
}
// Change mode's Friends group (Multiplayer): host a room or join one with a code; either opens the room lobby (players,
// chat, the code and invite link, friend invites, mode and Start). In a room it shows the code and who's in, with the lobby
// and Leave. It's only redrawn when something it shows changes, so a code being typed isn't wiped.
function gmFriends() {
  const box = $('#gmFr'); if (!box || !netUp() || $('#modesPage').hidden) return;
  const stJoin = onlineState(true), stHost = onlineState(false), n = net.r ? roomPeers().length : 0;
  const sig = [net.r ? net.code : '', n, stJoin.ok, stJoin.why, stHost.ok].join('|'); if (box.dataset.sig === sig) return; box.dataset.sig = sig;
  setText($('#gmFrK'), net.r ? `Room ${net.code.toUpperCase()} · ${n} in` : 'Friends');
  box.innerHTML = net.r ? '<button class="gm-fb main" type="button" data-a="lobby">Room lobby</button><button class="gm-fb" type="button" data-a="leave">Leave</button>'
    : !stJoin.ok ? `<span class="gm-fnote">${esc(stJoin.why)}</span>${stJoin.act ? `<button class="gm-fb" type="button" data-a="${stJoin.act[0]}">${esc(stJoin.act[1])}</button>` : ''}`
    : `<button class="gm-fb main" type="button" data-a="${stHost.ok ? 'host' : stHost.act ? stHost.act[0] : 'quest'}"${stHost.ok ? '' : ` title="${esc(stHost.why)}"`}>Host a room</button>
      <form class="gm-join"><input maxlength="6" placeholder="CODE" aria-label="Room code" autocomplete="off" spellcheck="false"><button class="gm-fb" type="submit">Join</button></form>`;
  const go = async (code, btn) => { btn.disabled = true; if (await roomOpen(code)) openPage('online'); else { btn.disabled = false; if (vrMsg) toast(vrMsg, 'bad'); } };
  box.querySelectorAll('[data-a]').forEach(b => { b.onclick = async () => {
    const a = b.dataset.a;
    if (a === 'host') go('', b);
    else if (a === 'lobby') openPage('online');
    else if (a === 'leave') { b.disabled = true; await roomLeave(true); roomChanged(); }
    else if (a === 'quest') openPage('quests', { q: 'online' });
    else if (a === 'sign') openPage('settings', { sec: 'profile' });
  }; });
  const jf = box.querySelector('.gm-join');
  if (jf) jf.onsubmit = e => { e.preventDefault(); const c = jf.querySelector('input').value.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (c.length < 3) { toast('Room codes are 3 to 6 letters or numbers.', 'bad'); return; } go(c, jf.querySelector('button')); };
}
function renderModesPage(full) {
  const el = $('#modesPage'); if (!el || el.hidden) return;
  const cur = gmCur(), bests = modeBests(), cards = $('#gmCards'), vs = playTab === 'bot' || playTab === 'online', fixed = fixedNow();
  if (full || cards.children.length !== GM_ORDER.length) {
    const c0 = GM_ORDER.indexOf(cur), N = GM_ORDER.length;
    cards.innerHTML = GM_ORDER.map((k, i) => `<button class="gm-card" type="button" role="option" data-q="${k}" style="--rc:${gmCol(k)};--mc:${gmCol(k)};${k === 'rot' ? '--rs:linear-gradient(90deg,#8fdcff 50%,#e0736a 50%);' : k === 'random' ? `--rs:linear-gradient(90deg,${MODE_KEYS.map(modeCol).join(',')});` : ''}--i:${Math.min((i - c0 + N) % N, (c0 - i + N) % N)}">${isWip(k) ? `<em class="gm-wip" title="${WIP_TIP}">Work in progress</em>` : ''}
      <span class="gm-main"><span class="gm-art" aria-hidden="true">${gmArt(k)}</span>
      <span class="gm-lbl"><i class="mi" data-i="${k}" aria-hidden="true"></i><em class="gm-lock" hidden><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M5 7.2V5.4a3 3 0 0 1 6 0v1.8" fill="none" stroke="currentColor" stroke-width="1.9"/><rect x="3" y="7" width="10" height="7.6" rx="2" fill="currentColor"/></svg></em><b>${esc(QS_NAME[k] || MODES[k].name)}</b><span class="gm-best"></span></span></span><span class="gm-more">${gmMore(k)}</span></button>`).join('');
    cards.querySelectorAll('.gm-card').forEach(b => { b.onclick = () => { if (performance.now() - (gmCarFit.swiped || 0) < 300) return; quickPick(b.dataset.q); b.focus({ preventScroll: true }); }; });
    cards.querySelectorAll('.sp-em').forEach(e => gmEmbFrame(e, 0, false));
    cards.onkeydown = e => {
      const d = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : 0;
      if (!d) return;
      e.preventDefault(); gmStep(d);
    };
    $('#gmPrev').onclick = () => gmStep(-1); $('#gmNext').onclick = () => gmStep(1);
    if (!cards._mx) { cards._mx = true;
    cards.addEventListener('click', e => { const m = e.target.closest && e.target.closest('.gm-mx'); if (!m) return; e.stopPropagation(); e.preventDefault(); gmMixToggle(m); }, true);
    cards.addEventListener('keydown', e => { const m = e.target.closest && e.target.closest('.gm-mx'); if (!m || (e.key !== 'Enter' && e.key !== ' ')) return; e.stopPropagation(); e.preventDefault(); gmMixToggle(m); }, true); }
    // Swipe or a sideways scroll turns the carousel too.
    let sx = null, wt = 0;
    cards.onpointerdown = e => { sx = e.clientX; };
    cards.onpointerup = e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 40) { gmStep(dx < 0 ? 1 : -1); gmCarFit.swiped = performance.now(); } };
    cards.onpointercancel = () => { sx = null; };
    cards.onwheel = e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return; e.preventDefault(); const t = performance.now(); if (t - wt < 380) return; wt = t; gmStep(e.deltaX > 0 ? 1 : -1); };
    $('#gmOpts').innerHTML = `<div class="gm-ol"><div class="gm-o gm-wy"><span class="tc-k">Play</span><div class="seg gm-way" role="group" aria-label="Play solo or multiplayer"><button type="button" data-w="solo">Solo</button><button type="button" data-w="vs">Multiplayer</button></div></div>
      <div class="gm-o gm-vs gm-bots"><span class="tc-k">Bots <b id="gmBotsN"></b></span><div class="vs-range"><span aria-hidden="true">1</span><input type="range" id="gmBots" min="1" max="16" step="1" aria-label="Number of bots"><span aria-hidden="true">16</span></div></div>
      <div class="gm-o gm-vs gm-sk"><span class="tc-k">Bot skill</span><div class="t-lv" id="gmLv" role="group" aria-label="Bot skill">${['easy', 'normal', 'hard'].map(l => `<button type="button" data-l="${l}">${BOT_LEVELS[l].label}</button>`).join('')}</div></div>
      <div class="gm-o gm-vs gm-fr"><span class="tc-k" id="gmFrK">Friends</span><div class="gm-frb" id="gmFr"></div></div>
      <div class="gm-o gm-sd"><span class="tc-k">Seed</span>${seedField('gmSeed')}</div>
      <div class="gm-o gm-pc"><span class="tc-k">${variant === 'puzzle' && gmCur() !== 'random' ? 'Box size' : 'Speed'}</span>${paceSeg(gmCur() === 'random' ? 'classic' : variant)}</div>
      <div class="gm-o gm-pz"${gmCur() === 'random' ? '' : ' hidden'}><span class="tc-k">Box size <b>Puzzle Box</b></span>${paceSeg('puzzle')}</div></div>
      <div class="gm-go"><button class="t-play gm-play" id="gmPlay" type="button">Play</button></div>`;
    $('#gmOpts').querySelectorAll('.gm-way button').forEach(b => { b.onclick = () => {
      const w = b.dataset.w === 'vs';
      if (fixedNow() || (w ? playTab === 'bot' || playTab === 'online' : playTab === 'practice')) return;
      if (w) setPlayTab('bot'); else roomGuard(() => setPlayTab('practice'));
    }; });
    $('#gmBots').oninput = () => { const sl = $('#gmBots'); botCount = clampBots(sl.value, +sl.min); store.set('wordfall-botcount', String(botCount)); syncBotSel(); syncPlayLabel(); renderModesPage(); };
    $('#gmLv').querySelectorAll('button').forEach(b => { b.onclick = () => { botLevel = b.dataset.l; store.set('wordfall-bot', botLevel); syncBotSel(); renderModesPage(); }; });
    bindSeed($('#gmSeed').closest('.pc-seed'));
    $('#gmPlay').onclick = () => {
      if ($('#tPlay').disabled) { const c = cards.querySelector('.gm-card.on'); if (c) { c.classList.remove('nope'); void c.offsetWidth; c.classList.add('nope'); } return; }
      closeOv(true); $('#tPlay').click();
    };
    requestAnimationFrame(gmFit);
  }
  const tb = $('#tBest') ? $('#tBest').textContent.trim() : '';
  cards.querySelectorAll('.gm-card').forEach(b => {
    const k = b.dataset.q, on = k === cur, soon = isSoon(k), lock = !soon && !has(k), best = bests[k], rk = k === 'random';
    b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
    b.classList.toggle('qlock', lock); b.classList.toggle('soon', soon);
    setText(b.querySelector('.gm-best'), rk ? `${gmMixN(randPool().length)} in the mix` : soon ? 'Coming soon' : lock ? 'Unlock it in Mastery' : k === 'ranked' ? rkShort() : k === 'daily' ? (/[1-9]/.test(tb) ? `Today's best ${tb}` : 'Not played today') : best ? `Best ${n0(best.s)}` : 'Not played yet');
    const lk = b.querySelector('.gm-lock'); lk.hidden = !soon && !lock; lk.classList.toggle('q', lock);
    if (lock) b.title = lockMsg(k); else b.removeAttribute('title');
  });
  const dv = dailyVariant(todayStr());
  $('#gmDesc').classList.toggle('rnd', cur === 'random');
  if (!$('#gmDesc')._mx) { const gd = $('#gmDesc'); gd._mx = true;
    gd.addEventListener('click', e => { const m = e.target.closest && e.target.closest('.gm-mx'); if (m) gmMixToggle(m); });
    gd.addEventListener('keydown', e => { const m = e.target.closest && e.target.closest('.gm-mx'); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); gmMixToggle(m); } }); }
  $('#gmDesc').innerHTML = cur === 'ranked' ? '<b>Ranked</b>Battles of 5 against players near your rating, rated on the server, with grades to climb each season. If the lobby isn\'t full after 20 seconds, ranked bots take the empty seats.'
    : cur === 'daily' ? `<b>Today's drop · ${esc(MODES[dv].name)}</b>The same board, pieces and bonus word for everyone today, so scores compare fairly on the leaderboard.`
    : cur === 'random' ? `<span class="gm-dtx"><b>Random</b>${RANDOM_DESC}</span><span class="gm-dmix"><span class="gm-dmh"><b>Random</b>Tap a mode to leave it out · <b class="gm-mixn">${gmMixN(randPool().length)}</b> in</span><span class="gm-mix" role="group" aria-label="Modes Random can pick">${gmMixChips()}</span></span>`
    : `<b>${esc(MODES[cur].name)}</b>${VDESC[cur] || ''}`;
  setText($('#gmNow'), cur === 'daily' ? "Today's drop · Solo" : cur === 'ranked' ? (RK_ST && RK_ST.me ? 'Ranked · Season ' + RK_ST.me.season.id : 'Ranked') : `${cur === 'random' ? 'Random' : MODES[cur].name} · ${vs ? 'Multiplayer' : 'Solo'}`);
  // Options: Solo / VS (Today's drop and Ranked choose for you), bots for VS, a seed for your own games.
  const opts = $('#gmOpts');
  el.style.setProperty('--mc', gmCol(cur));
  opts.querySelectorAll('.gm-way button').forEach(b => { b.setAttribute('aria-pressed', String(!fixed && (b.dataset.w === 'vs' ? vs : playTab === 'practice'))); });
  const wy = opts.querySelector('.gm-wy'); wy.classList.toggle('off', fixed); wy.inert = fixed;
  opts.querySelectorAll('.gm-vs').forEach(o => { o.classList.toggle('off', fixed || !vs); o.inert = fixed || !vs; });
  gmFriends();
  const sl = $('#gmBots'), lo = roomOthers().length ? 0 : 1, n = clampBots(botCount, lo);
  sl.min = String(lo); sl.value = String(n); sl.style.setProperty('--fill', `${(n - lo) / (BOTS_MAX - lo) * 100}%`);
  sl.previousElementSibling.textContent = String(lo); sl.setAttribute('aria-valuetext', $('#tBots').getAttribute('aria-valuetext') || '');
  setText($('#gmBotsN'), $('#tBotsN').textContent);
  $('#gmLv').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === botLevel)));
  const sd = opts.querySelector('.gm-sd'), si = $('#gmSeed');
  const rnd = cur === 'random';
  // Random always plays a random seed, so its seed box steps aside and the Puzzle Box size takes its place (same row).
  sd.classList.toggle('off', fixed); sd.inert = fixed || rnd; sd.hidden = rnd; si.placeholder = cur === 'daily' ? 'Fixed for today' : cur === 'ranked' ? 'Set by Ranked' : 'Random seed';
  const pcx = opts.querySelector('.gm-pc'); pcx.classList.toggle('off', cur === 'ranked'); pcx.inert = cur === 'ranked';
  opts.querySelector('.gm-pz').hidden = !rnd;
  if (opts._rnd !== rnd) { opts._rnd = rnd; drawPace(); }
  const tp = $('#tPlay'), gp = $('#gmPlay');
  gp.textContent = tp.textContent; gp.disabled = tp.disabled; gp.classList.toggle('locked', tp.classList.contains('locked'));
  if (tp.title) gp.title = tp.title; else gp.removeAttribute('title');
  gmCarPos();
  requestAnimationFrame(gmpSync);
}
// Size each card's well: six lanes as wide as it allows and as many rows as fit (the cards never change size).
function gmFit() {
  gmCarFit();
  for (const w of document.querySelectorAll('#gmCards .gmw')) {
    const W = w.clientWidth, H = w.clientHeight; if (!W || !H) continue;
    const p = Math.max(4, Math.round(W * 0.045)), g = Math.max(2, Math.round(W * 0.016));
    const c = Math.max(8, Math.floor((W - 2 * p - 5 * g) / 6)), rows = Math.max(6, Math.floor((H - 2 * p + g) / (c + g)));
    const px = Math.round((W - 6 * c - 5 * g) / 2);
    w.style.setProperty('--c', c + 'px'); w.style.setProperty('--g', g + 'px'); w.style.setProperty('--p', p + 'px'); w.style.setProperty('--px', px + 'px');
    w.style.setProperty('--z', Math.max(0.62, Math.min(1.45, W / 140)).toFixed(3));
    Object.assign(w.dataset, { rows, c, g });
  }
  // Titles: one size for every card, as big as fits without breaking a word (each theme's font is a different width).
  const bs = [...document.querySelectorAll('#gmCards .gm-lbl b')];
  if (bs.length && bs[0].clientWidth) {
    for (const b of bs) b.style.fontSize = '';
    const st = getComputedStyle(bs[0]), f0 = parseFloat(st.fontSize), ls = parseFloat(st.letterSpacing) || 0;
    const cx = gmFit.cx || (gmFit.cx = document.createElement('canvas').getContext('2d'));
    cx.font = `${st.fontWeight} ${f0}px ${st.fontFamily}`;
    let need = 0;
    for (const b of bs) for (const w of b.textContent.toUpperCase().split(/\s+/)) need = Math.max(need, (cx.measureText(w).width + ls * w.length) / b.clientWidth);
    if (need > 0.97) { const f = Math.max(10, Math.floor(f0 * 0.97 / need * 2) / 2); for (const b of bs) b.style.fontSize = f + 'px'; }
  }
  if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (!$('#modesPage').hidden) gmFit(); });
}
addEventListener('resize', () => { if (!$('#modesPage').hidden) gmFit(); });
// Arena menu: every so often a rival board beside the menu fires an attack at another (sometimes across, behind the menu).
// The hit board's stack climbs, the attacker's drops, and a board that tops out is knocked out, then comes back.
setInterval(() => {
  const sc = byId('tScene');
  if (document.documentElement.dataset.skin !== 'arena' || document.hidden || !sc || !sc.offsetParent || document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wrap = document.querySelector('.title .t-wrap.home'), ww = wrap && wrap.getBoundingClientRect().width;
  if (ww) sc.style.setProperty('--home-w', Math.round(ww) + 'px');
  for (const k of sc.querySelectorAll('.ar-b.ko')) if (Math.random() < .12) { k.classList.remove('ko'); k.style.setProperty('--h', Math.round(10 + Math.random() * 25) + '%'); }
  if (Math.random() < .35) return;
  const S = sc.getBoundingClientRect(), live = [...sc.querySelectorAll('.ar-b:not(.ko)')].map(b => [b, b.getBoundingClientRect()]).filter(([, q]) => q.width && q.right > 0 && q.left < S.width && q.bottom > 0 && q.top < S.height);
  if (live.length < 4) return;
  const pick = a => a[Math.floor(Math.random() * a.length)], [A, ra] = pick(live), across = Math.random() < .35;
  const pool = live.filter(([b, q]) => b !== A && (across ? (q.left < S.width / 2) !== (ra.left < S.width / 2) : (q.left < S.width / 2) === (ra.left < S.width / 2)));
  if (!pool.length) return;
  const [T, rt] = pick(pool), c = pick(['#ffe14a', '#ff4fd8', '#39e1ff']);
  const ax = ra.left + ra.width / 2 - S.left, ay = ra.top + ra.height / 2 - S.top, bx = rt.left + rt.width / 2 - S.left, by = rt.top + rt.height / 2 - S.top;
  const ang = Math.atan2(by - ay, bx - ax), d = Math.hypot(bx - ax, by - ay), at = (x, y, sx) => `translate(${x}px,${y}px) rotate(${ang}rad) scaleX(${sx})`;
  const sh = document.createElement('i'); sh.className = 'ar-shot'; sh.style.setProperty('--c', c); sc.appendChild(sh);
  const hA = parseFloat(A.style.getPropertyValue('--h')) || 30; A.style.setProperty('--h', Math.max(8, hA - 6 - Math.random() * 8) + '%');
  sh.animate([{ transform: at(ax, ay, .2), opacity: 0 }, { transform: at(ax + (bx - ax) * .1, ay + (by - ay) * .1, 1), opacity: 1, offset: .12 }, { transform: at(bx, by, 1), opacity: 1 }],
    { duration: Math.min(1400, 380 + d * .9), easing: 'cubic-bezier(.45,0,.7,1)' }).onfinish = () => {
    sh.remove();
    if (!T.isConnected) return;
    T.animate([{ borderColor: c, boxShadow: `0 0 0 2px #06071c,0 0 16px ${c}` }, { borderColor: '#3a50d8', boxShadow: '0 0 0 2px #06071c' }], { duration: 650 });
    const h = (parseFloat(T.style.getPropertyValue('--h')) || 30) + 10 + Math.random() * 14;
    if (h >= 92) T.classList.add('ko'); else T.style.setProperty('--h', Math.round(h) + '%');
  };
}, 900);
// Today's best, Streak and Today's rank: a value too wide for its box shrinks to fit instead of being cut off
// (the pixel themes' fonts are wide). Its line keeps the same height, so the box never changes size.
function fitStat(el) {
  el.style.fontSize = el.style.lineHeight = '';
  const W = el.clientWidth; if (!W || !el.textContent.trim()) return;
  const r = document.createRange(); r.selectNodeContents(el);
  const need = r.getBoundingClientRect().width / W; if (need <= 0.99) return;
  const f0 = parseFloat(getComputedStyle(el).fontSize);
  el.style.lineHeight = el.getBoundingClientRect().height + 'px';
  el.style.fontSize = Math.max(9, Math.floor(f0 * 0.96 / need * 2) / 2) + 'px';
}
{
  const stats = [...document.querySelectorAll('.pd-stats b')], fitAll = () => stats.forEach(fitStat);
  const ro = new ResizeObserver(fitAll), mo = new MutationObserver(fitAll);
  stats.forEach(b => { ro.observe(b.parentElement); mo.observe(b, { childList: true, characterData: true, subtree: true }); });
  new MutationObserver(fitAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-skin'] });
  if (document.fonts) { document.fonts.addEventListener('loadingdone', fitAll); document.fonts.ready.then(fitAll); }
}
new MutationObserver(() => { if ($('#modesPage').hidden && GMP.w) gmpStop(); }).observe($('#modesPage'), { attributes: true, attributeFilter: ['hidden'] });
$('#gmBack').onclick = () => { closeOv(true); const pc = $('#playCard'); pc.classList.remove('flash'); void pc.offsetWidth; pc.classList.add('flash'); $('#tPlay').focus({ preventScroll: true }); };
function showPicker() {
  showModesPage(); return;
  setText($('#pkMsg'), '');
  $('#pkCards').querySelectorAll('.pk-card').forEach(c => { const on = c.dataset.m === playTab, lock = c.dataset.m !== 'ranked' && !has(c.dataset.m);
    c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); c.classList.toggle('qlock', lock); if (lock) c.title = lockMsg(c.dataset.m); else c.removeAttribute('title'); });
  showOv($('#picker'), $('#pkCards').querySelector('.pk-card.on'));
}
$('#tSwitch').onclick = () => {
  const tc = tutCard();
  if (!tc) { showPicker(); return; }
  // Tutorial card: intermediate players can skip the refresher; new players can change their level.
  if (prog().level === 'mid') { const S = prog(); S.tut = true; saveProg(); setPlayTab(playTabOk()); const pc = $('#playCard'); pc.classList.remove('flash'); void pc.offsetWidth; pc.classList.add('flash'); return; }
  showLevelPick();
};
$('#pkBack').onclick = () => {
  closeOv(true);
  const pc = $('#playCard'); pc.classList.remove('flash'); void pc.offsetWidth; pc.classList.add('flash');
  $('#tPlay').focus({ preventScroll: true });
};
$('#pkCards').querySelectorAll('.pk-card').forEach(c => {
  c.onclick = () => {
    if (c.getAttribute('aria-disabled') === 'true') {
      c.classList.remove('nope'); void c.offsetWidth; c.classList.add('nope');
      setText($('#pkMsg'), 'Ranked is coming soon: rated matches, tiers and seasons.');
      return;
    }
    if (!has(c.dataset.m)) {
      c.classList.remove('nope'); void c.offsetWidth; c.classList.add('nope');
      setText($('#pkMsg'), lockMsg(c.dataset.m));
      return;
    }
    const m = c.dataset.m, go = () => { setPlayTab(m); pkMark(); setText($('#pkMsg'), ''); };
    if (m === 'practice' || m === 'daily') roomGuard(go); else go();
  };
});
function pkMark() {
  $('#pkCards').querySelectorAll('.pk-card').forEach(c => { const on = c.dataset.m === playTab; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
}
$('#tModes').onclick = () => {
  // On the tutorial card, Change mode points at the card instead.
  if (tutCard()) { const pc = $('#playCard'); pc.classList.remove('flash'); void pc.offsetWidth; pc.classList.add('flash'); $('#tPlay').focus({ preventScroll: true }); return; }
  showPicker();
};
// A click anywhere else in the box (not on its switches, seed or Solo/VS) opens Change mode too.
$('#tModes').closest('.m-modes').addEventListener('click', e => { if (!e.target.closest('button,input,a,.pc-seed,.seg')) $('#tModes').click(); });
$('#tLb').onclick = () => openPage('lb');
for (const id of ['#picker']) $(id).addEventListener('click', e => { if (e.target === e.currentTarget || e.target.classList.contains('ov-in')) closeOv(); });
const RANDOM_DESC = "A surprise every game: a mode picked at random from the ones you've unlocked, on a random seed. Speed counts for every mode but Puzzle Box, which plays at your box size.";
const VDESC = {
  classic: 'Spell across to bank points, then spell down through them to cash in for a multiplier. Hazards hit every few blocks, faster the longer you last.',
  puzzle: 'Score as many words as you can in a limited space. Use gems and powerups to boost your score to new levels!',
  chaos: 'Another mode-shifting event. Game-changing mechanics take over mid-run to challenge you, so adapt to each new rule or get buried.',
  amnesia: 'A jellyfish hovers over your board and does something new every minute. It eats a letter: score fast enough to fill its belly and get it back, or lose it for good. It also fogs your letters blank and spits dead ones. Speed tops out at half the usual.',
  bounty: 'Word targets appear as you play. Score as many of them as you can to rack up massive multipliers.',
  rot: 'Winter and summer battle over your board. Blizzards bury your words in snow and ice, summer melts it all and sets them rotting, and only fire burns the rot away.',
  dig: 'Dig through layers of rock for gold, gems and TNT. Every word cracks the rock it touches, and new layers keep pushing up from below, sooner each time, so keep digging or get buried.',
  blitz: 'A race against the clock. It starts at 60 seconds, every word adds time and clock tiles add more, and quick words build a combo up to ×2. Run out of time and the game is over.',
};
/* The play card's stack: a half-played stack of real board cells along the bottom in the mode's look, and
   something drifting behind the card. Rot & Thaw: rubble, rotting blocks with netherrack power tiles, snow
   and ice on top, pixel snow. The others are listed in DECO_CELL. */
const DECO_LETTERS = 'etaoinsrhdlcumwfgypbvk';
function DECO_CELL(kind, i, r, n, h) {
  const top = r === n - 1, a = h(i, r + 3), b = h(i, 5), piece = a < 0.5 ? 'tile k-D' : 'tile k-L';
  switch (kind) {
    case 'daily': return r === 0 ? (b < 0.5 ? 'bank' : 'stone') : top ? (b < 0.45 ? 'star' : 'bank') : a < 0.55 ? 'bank' : piece;
    case 'amnesia': return r === 0 ? 'stone' : top ? (b < 0.4 ? 'gone' : b < 0.7 ? 'tile mem' : piece) : a < 0.3 ? 'tile mem' : a < 0.45 ? 'gone' : piece;
    case 'bounty': return r === 0 ? (b < 0.4 ? 'bank' : 'stone') : top ? (b < 0.35 ? 'coin' : b < 0.7 ? 'tg' : 'bank') : a < 0.4 ? 'bank' : piece;
    case 'puzzle': return r === 0 ? (b < 0.22 ? 'stone rock' : b < 0.34 ? 'stone mossc' : a < 0.2 ? 'tile lit litx' : 'tile lit')
      : top ? (b < 0.2 ? 'gem g2' : b < 0.27 ? 'gem g3' : b < 0.42 ? 'stone mossc' : b < 0.55 ? 'stone rock' : b < 0.7 ? piece : 'tile lit')
      : a < 0.18 ? 'stone rock' : a < 0.3 ? 'stone mossc' : 'tile lit';
    case 'chaos': return r === 0 ? (b < 0.5 ? 'hz' : 'stone') : top ? (b < 0.3 ? 'bomb' : b < 0.6 ? 'tile wild' : 'hz') : a < 0.35 ? 'hz' : piece;
    case 'dig': return r === 0 ? (b < 0.3 ? 'stone dig hard' : b < 0.42 ? 'stone dig ore-gold' : 'stone dig')
      : top ? (b < 0.3 ? 'bank' : b < 0.4 ? 'stone dig ore-tnt' : b < 0.5 ? 'stone dig ore-gem' : piece)
      : a < 0.35 ? 'stone dig' : a < 0.5 ? 'stone dig ore-gold' : piece;
    case 'blitz': return r === 0 ? (b < 0.5 ? 'bank' : 'stone') : top ? (b < 0.3 ? 'tile k-D tmt' : b < 0.55 ? 'bank' : piece) : a < 0.3 ? 'bank' : piece;
    default: return r === 0 ? 'stone' : top ? (b < 0.3 ? 'bank' : b < 0.42 ? 'tile pwr' : piece) : a < 0.25 ? 'bank' : piece;   // classic
  }
}
function rotDeco() {
  const card = $('#playCard'), d = card.querySelector('.rc'), kind = card.dataset.deco || '';
  if (!kind) { if (d.dataset.key) { d.textContent = ''; d.dataset.key = ''; } d.dataset.k = ''; return; }
  d.dataset.k = kind;
  const cs = getComputedStyle(card), t = parseFloat(cs.getPropertyValue('--rt')) || 22, rows = parseInt(cs.getPropertyValue('--rows')) || 3, w = d.clientWidth, H = d.clientHeight, gap = 2, m = 8;
  const key = `${kind}:${w}x${H}x${t}x${rows}`;
  if (!w || d.dataset.key === key) return;
  d.dataset.key = key;
  const h = (i, s = 1) => { const x = Math.sin(i * 12.9898 * s + 78.233) * 43758.5453; return x - Math.floor(x); };
  const cell = (cls, x, y, st = '') => `<i class="c ${cls}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;${st}"></i>`;
  const cols = Math.floor((w - 2 * m + gap) / (t + gap)), x0 = (w - cols * (t + gap) + gap) / 2;
  let out = '';
  if (kind !== 'rot') {
    // Puzzle Box packs its stack evenly (it's all about fitting); the others are ragged like a real game.
    for (let i = 0; i < cols; i++) {
      const n = Math.min(rows, kind === 'puzzle' ? 2 + (h(i, 7) < 0.35 ? 1 : 0) : 1 + Math.floor(h(i, 7) * 3)), x = x0 + i * (t + gap);
      for (let r = 0; r < n; r++) {
        const y = H - m - t - r * (t + gap), tilt = kind === 'chaos' && r === n - 1 ? `transform:rotate(${((h(i, 9) - 0.5) * 24).toFixed(0)}deg)` : '';
        out += cell(DECO_CELL(kind, i, r, n, h), x, y, tilt);
      }
    }
    const P = { classic: 18, daily: 22, amnesia: 14, bounty: 18, puzzle: 12, chaos: 22, dig: 16, blitz: 22 }[kind] || 16;
    for (let k = 0; k < P; k++) {
      const left = (h(k, 9) * 100).toFixed(1), dur = (6 + h(k, 4) * 6).toFixed(1), del = (h(k, 2) * 12).toFixed(1), o = (0.35 + h(k, 6) * 0.55).toFixed(2);
      if (kind === 'daily') out += `<i class="twk" style="left:${left}%;top:${(4 + h(k, 3) * (H - 140)).toFixed(0)}px;--o:${o};animation-duration:${(2 + h(k, 4) * 3).toFixed(1)}s;animation-delay:-${(h(k, 2) * 5).toFixed(1)}s">✦</i>`;
      else if (kind === 'amnesia' || kind === 'puzzle') out += `<i class="mote" style="left:${left}%;--o:${o};--rise:${H - 60}px;animation-duration:${dur}s;animation-delay:-${del}s">${kind === 'amnesia' ? DECO_LETTERS[Math.floor(h(k, 8) * DECO_LETTERS.length)] : '+'}</i>`;
      else out += `<i class="bit" style="left:${left}%;--fall:${H + 10}px;--bc:${kind === 'chaos' ? (k % 2 ? '#ff4f9a' : '#ffc94a') : kind === 'bounty' ? '#ffc94a' : kind === 'dig' ? (k % 2 ? '#ffd34d' : '#c98a55') : kind === 'blitz' ? (k % 3 ? '#c8f560' : '#f4ffd0') : k % 3 ? '#f2e9d6' : '#f1cf74'};animation-duration:${dur}s;animation-delay:-${del}s;opacity:${o}"></i>`;
    }
    d.innerHTML = out;
    return;
  }
  for (let i = 0; i < cols; i++) {
    const n = Math.min(rows, 1 + Math.floor(h(i, 7) * 3)), x = x0 + i * (t + gap), hot = h(i, 11);
    for (let r = 0; r < n; r++) {
      const y = H - m - t - r * (t + gap), top = r === n - 1;
      if (r === 0) out += cell('stone rubble', x, y);
      else if (!top) out += cell(hot < 0.45 ? 'nether' : 'tile rotting', x, y, `--rot:${(0.6 + h(i, r) * 0.4).toFixed(2)}`);
      else if (h(i, 5) < 0.5) out += cell('tile ice', x, y);
      else if (hot < 0.3) out += cell('nether', x, y);
      else out += cell('tile snowy rotting', x, y, '--snow:.9;--rot:.5');
    }
  }
  for (let k = 0; k < 26; k++) out += `<i class="flake${k % 3 ? '' : ' b'}" style="left:${(h(k, 9) * 100).toFixed(1)}%;--fall:${H + 10}px;animation-duration:${(6 + h(k, 4) * 6).toFixed(1)}s;animation-delay:-${(h(k, 2) * 12).toFixed(1)}s;opacity:${(0.35 + h(k, 6) * 0.6).toFixed(2)}"></i>`;
  d.innerHTML = out;
}
// Game-mode picker: a tile per mode (icon and name). ←/→ step through them while one is focused.
// The online room's picker can't pick coming-soon modes.
const MODE_BOARDS = {
  puzzle: 'e e e f.b f.e e e e  st lit.s lit.k lit.y e mo+wob e e  st lit.c lit.a lit.t gm.×2 mo mo e  lit.w lit.o lit.r lit.d lit.s og.i st st',   // 8 wide, like the box
  chaos: 'e e f.z e e e  e hz.! e e e e  tl.c p.h tr.a ud.o p.s e  p.b tr.o p.m p.b hz.! tl.y',
  amnesia: 'ban.q ban.z e f.a e ban.x  e e e e e e  e p.m e e p.t e  p.l p.e p.m p.o p.n p.s',
  bounty: 'e e e f.g f.o e  e e e e e e  e e tg.s tg.t tg.a tg+x3.r  gd.c gd.o gd.i gd.n p.a p.t',
  dig: 'e e f.d f.i e e  b.g b.e b.m p.s p.o e  dg dg+au dg+hd dg+ck dg+gm dg  dg+hd dg+tn dg dg+au dg dg+hd',
  blitz: 'e e f.r f+tm.u e e  e e e e e e  b.t b.i b.m b.e e e  p.f tm.a p.s p.t e e',
};
const modeBoard = (k, cells) => `<span class="ha-board" data-for="${k}" aria-hidden="true">${cells.trim().split(/\s+/).map(t => { const [c, l = ''] = t.split('.'); return c === 'p' ? `<i>${l}</i>` : `<i class="${c.replace(/\+/g, ' ')}">${l}</i>`; }).join('')}</span>`;
function setVariant(v) {
  if (rkBusy()) { rkNope(); return; }
  if (randomPick) { randomPick = false; store.set('wordfall-random', '0'); }
  pickMode = MODES[v] ? v : 'classic';
  if (!isSoon(pickMode)) { variant = pickMode; store.set('wordfall-variant', variant); }
  syncVariant();
}
function modePicker(el, room = false) {
  el.className = 'mtiles'; el.dataset.room = room ? '1' : '';
  el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Game mode');
  el.innerHTML = MODE_KEYS.map(k => {
    const soon = isSoon(k), nm = esc(MODES[k].name);
    return `<button class="mt${soon ? ' soon' : ''}" type="button" data-v="${k}" aria-pressed="false"${soon ? ` aria-label="${nm}, coming soon"` : ''}${(soon || !has(k)) && room ? ' disabled' : ''}>`
      + `<i class="mi" data-i="${k}" aria-hidden="true"></i><b>${nm}</b>${soon ? '<span class="mt-soon" aria-hidden="true">Soon</span>' : isWip(k) ? `<span class="mt-soon mt-wip" title="${WIP_TIP}">WIP</span>` : ''}</button>`;
  }).join('');
  el.querySelectorAll('.mt').forEach(b => { b.onclick = () => setVariant(b.dataset.v); });
  el.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); e.stopPropagation();
    const bs = [...el.querySelectorAll('.mt:not(:disabled)')], i = Math.max(0, bs.indexOf(document.activeElement));
    const nb = bs[(i + (e.key === 'ArrowLeft' ? -1 : 1) + bs.length) % bs.length];
    nb.focus({ preventScroll: true }); setVariant(nb.dataset.v);
  });
  drawModePicker(el);
}
function drawModePicker(el) {
  const cur = el.dataset.room ? variant : pickMode;
  el.querySelectorAll('.mt').forEach(b => { const on = b.dataset.v === cur, lock = !isSoon(b.dataset.v) && !has(b.dataset.v);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('qlock', lock); if (lock) b.title = lockMsg(b.dataset.v); });
  // On phones the tiles scroll sideways: keep the picked one in view.
  const on = el.querySelector('.mt.on');
  if (on && el.scrollWidth > el.clientWidth + 1) {
    const t = on.getBoundingClientRect(), box = el.getBoundingClientRect();
    if (t.left < box.left) el.scrollLeft += t.left - box.left - 6;
    else if (t.right > box.right) el.scrollLeft += t.right - box.right + 6;
  }
}
// Seed box: shared by the play card and the online room; every copy shows the same words.
const seedField = id => `<div class="pc-seed${seedWords ? ' set' : ''}"><svg class="ps-ic" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 14.5V8.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 9.2C7.9 6 5.7 4.1 2.2 4.2 2.2 7.5 4.5 9.4 8 9.2Z"/><path d="M8 7.9C8.2 4.7 10.3 2.7 13.8 2.8 13.8 6.1 11.5 8.1 8 7.9Z"/></svg><input class="ps-in" id="${id}" type="text" maxlength="40" placeholder="Random seed" aria-label="Seed words. Leave empty for a random seed." autocomplete="off" spellcheck="false" enterkeyhint="done" value="${esc(seedWords)}"><button class="ps-x" type="button" aria-label="Clear seed">×</button></div>`;
function setSeed(t, from) {
  seedWords = normSeed(t); store.set('wordfall-seed', seedWords);
  document.querySelectorAll('.pc-seed').forEach(f => { f.classList.toggle('set', !!seedWords); const i = f.querySelector('input'); if (i !== from && i !== document.activeElement) i.value = seedWords; });
  syncSeedText();
}
function bindSeed(f) {
  const inp = f.querySelector('input');
  inp.value = seedWords;
  inp.oninput = () => setSeed(inp.value, inp);
  inp.onkeydown = e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); inp.blur(); } };
  inp.onblur = () => { inp.value = seedWords; };
  f.querySelector('.ps-x').onclick = () => { setSeed(''); inp.value = ''; inp.focus(); };
  f.onclick = e => { if (e.target === f || e.target.classList.contains('ps-ic')) inp.focus(); };
}
function syncSeedText() {
  document.querySelectorAll('#playCard .pm-k').forEach(k => { k.textContent = `${k.dataset.play} · ${randomPick ? 'random mode' : seedWords ? 'seed: ' + seedWords : 'random seed'}`; });
}
// Scale each card's art to fit the room its pane leaves it (the box sizes never change).
// Every card's art grows to fill its art box, on every screen.
function fitArt() {
  const items = [];
  for (const a of document.querySelectorAll('.ha .pd-art:not(.vs-room)')) {
    const k = [...a.children].find(c => !c.hidden && getComputedStyle(c).display !== 'none');
    if (!k) continue;
    items.push({ a, k, grow: true, max: 2.6 });
  }
  // Reset every card's art, then measure them all, then size them all: one layout instead of one per card.
  for (const it of items) it.k.style.setProperty('--fit', '1');
  for (const it of items) {
    const cs = getComputedStyle(it.a);
    it.kr = it.k.getBoundingClientRect(); it.aw = it.a.clientWidth;
    it.ah = it.a.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  }
  for (const { k, kr, aw, ah, grow, max } of items) {
    if (!kr.height || !kr.width || !aw) continue;
    const f = Math.min(max, ah / kr.height * (grow ? 0.96 : 1), aw / kr.width * (grow ? 0.92 : 1));
    k.style.setProperty('--fit', Math.max(0.3, f).toFixed(3));
    k.style.visibility = f < 0.42 ? 'hidden' : '';
  }
}
if (window.ResizeObserver) { const ro = new ResizeObserver(() => fitArt()); document.querySelectorAll('.pd-art').forEach(a => ro.observe(a)); }
function syncVariant() {
  document.querySelectorAll('.mtiles').forEach(el => drawModePicker(el));
  if (netUp() && net.r && net.sentV !== roomV()) { net.sentV = roomV(); net.r.presence({ v: net.sentV }).catch(() => {}); }
  const rnd = randomPick && !tutCard() && playTab !== 'daily' && playTab !== 'ranked';
  const pc = $('#playCard'), dv = dailyVariant(todayStr()), tc = tutCard(), shown = tc || playTab === 'ranked' ? 'classic' : playTab === 'daily' ? dv : rnd ? 'random' : pickMode, soon = !rnd && isSoon(shown);
  pc.dataset.v = shown;
  const pmN = rnd ? 'Random' : MODES[pickMode].name;
  pc.querySelectorAll('.pm-var').forEach(el => { el.textContent = pmN; el.style.setProperty('--len', pmN.length); });
  setText($('#tcMode'), MODES[dv].name); $('#tcMode').style.setProperty('--len', MODES[dv].name.length);
  // The mode's description shows in the Change mode sheet: today's mode for the daily, else the picked one.
  const dk = playTab === 'daily' ? dv : rnd ? 'random' : pickMode;
  const vd = Object.entries({ ...VDESC, random: RANDOM_DESC }).map(([k, t]) => `<span${k === dk ? '' : ' class="off"'}>${t}</span>`).join('');
  document.querySelectorAll('.pm-vdesc').forEach(el => { el.innerHTML = vd; });
  renderModesTile();
  // Practice, Vs and Online show the mode's own icon (Rot & Thaw's cards keep their netherrack tile, in CSS).
  pc.querySelectorAll(':is([data-p="practice"],[data-p="bot"],[data-p="online"]) .pm-ic').forEach(ic => { ic.dataset.i = rnd ? 'random' : pickMode; ic.textContent = ''; });
  syncSeedText();
  pc.classList.toggle('rotframe', shown === 'rot');
  // The stack along the bottom: the mode's own; a Classic daily gets the gold daily one; none on the tutorial card.
  pc.dataset.deco = tc ? '' : shown === 'classic' && playTab === 'daily' ? 'daily' : shown;
  renderModeBest();
  requestAnimationFrame(fitArt);
  rotDeco();
  // Coming-soon modes: the card shows, but Play is locked and there's no tutorial yet. A way to play or a
  // mode still locked in Mastery says so, and Play opens its well instead.
  const play = $('#tPlay'), lk = tc ? '' : playLock(), mid = prog().level === 'mid';
  const rk = playTab === 'ranked' && !tc;
  play.disabled = soon && !tc;
  play.classList.toggle('locked', !!lk);
  play.classList.toggle('rk-cancel', rk && !!RK_ST && !!RK_ST.q);
  const WAY = { daily: 'Play Daily', practice: 'Practice', bot: 'Play Versus', online: 'Invite / Host', ranked: 'Ranked' };
  play.textContent = tc === 'run' ? '▶ Play first run' : tc ? (mid ? '🎓 Start refresher' : '🎓 Start tutorial') : rk && !lk ? rkPlayLabel() : soon ? '🔒 Coming soon' : lk ? '🔒 Unlock in Mastery' : WAY[playTab] || 'Play';
  if (rk && !lk) play.removeAttribute('title'); else if (soon && !tc) play.title = `${MODES[shown].name} is coming soon`; else if (lk) play.title = lockMsg(lk); else play.removeAttribute('title');
  setOff($('#tGuide'), soon || rk || !!tc);
  setOff($('#tPace'), rk || !!tc);
  // Puzzle Box's picker sets the box size (fixed on Today's drop); redraw it when the card's mode changes.
  { const ps = $('#tPace .pace-step'), want = shown === 'puzzle' ? (playTab === 'daily' ? 'pzd' : 'pz') : 'pace'; if (ps && ps.dataset.mode !== want) drawPace(); }
  setOff($('#pcBest'), rk);
  $('#tGuide').textContent = `🎓 Tutorial: ${TUTS[tutFor()].name}`;
  $('#tSwitch').innerHTML = tc ? (mid ? 'Skip refresher<span>Go straight to playing</span>' : 'Played before?<span>Change your level</span>') : '▦ Change mode<span>4 ways to play</span>';
  // Change mode is a tile now; the card keeps this button only for the tutorial's skip / level choice.
  $('#tSwitch').hidden = !tc;
  if (tc) drawTutCard(tc);
  // Today's drop: the day's mode as a big tile, with tomorrow's beside it.
  const tm = new Date(); tm.setDate(tm.getDate() + 1);
  const nv = dailyVariant(`${tm.getFullYear()}-${String(tm.getMonth() + 1).padStart(2, '0')}-${String(tm.getDate()).padStart(2, '0')}`);
  const dTile = (k, cls, tag) => `<span class="mt ${cls}" aria-hidden="true"><i class="mi" data-i="${k}"></i><b>${esc(MODES[k].name)}</b><span class="mt-tag">${tag}</span></span>`;
  $('#tDailyMode').innerHTML = dTile(dv, 'on', 'Today') + dTile(nv, 'next', 'Tomorrow');
  renderVsRoom(); syncBotSel(); syncPlayLabel();
  rkPane(); rkPlayBtn();
  renderModesPage();
  $('#tDailyMode').setAttribute('aria-label', `Today's game mode: ${MODES[dv].name}. Tomorrow: ${MODES[nv].name}.`);
}
