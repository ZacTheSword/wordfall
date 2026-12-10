/* ================= Loop ================= */
let last = performance.now();
function frame(t) {
  const raw = t - last, dt = Math.min(100, raw); last = t;
  // A bot battle's clock only runs while the game does: paused (or in a background tab) it waits, so the phases and
  // bedrock stay in step with the speed, which follows each board's own play time.
  if (game && game.mode === 'bot' && game.roundEndAt && !game.over && !game.counting) game.roundEndAt += paused ? raw : raw - dt;
  // The home screen covers the board, so a paused game behind it isn't redrawn (it was a full layout every frame).
  const draw = !paused || !titleShown();
  if (draw && game && game.me) measureMeter();
  if (game && game.countHeld && !paused && !game.over && modal.hidden && titleEl.hidden) startCount(game, countFrom());
  // An online match never pauses: if something left it paused with nothing over the board, carry on.
  if (game && game.mode === 'online' && paused && !game.over && modal.hidden && titleEl.hidden && !openOv && !xferBusy) paused = false;
  if (game && !paused && !game.over && !game.counting) {
    if (versusMode() && game.roundEndAt) { const at = vsAt(); game.me.vsT = at; for (const b of game.bots) b.board.vsT = at; }
    if (game.me.phase !== 'over') { holdTick(dt); game.me.tick(dt); }
    for (const b of game.bots) if (!game.over && b.board.phase !== 'over') { b.board.tick(dt); botStep(b, dt); }
    if (game.tut) tutTick(); else if (!coachEl.hidden) { coachEl.hidden = true; document.body.classList.remove('tutoring'); }
    if (versusMode() && !game.over) { vsTick(t); tlSample(false); updatePhases(); broadcastBots(false); checkBattleEnd(); }
    else if (!game.over && !game.tut) tlSample(false);
  }
  musicTick();
  if (draw) render(t);
  if (draw && game && game.me) hqTick();
  requestAnimationFrame(frame);
}

