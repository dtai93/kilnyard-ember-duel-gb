const plate = (ctx, x, y, w, h, color = '#111a2be8') => {
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#e9c88c88'; ctx.lineWidth = 2; ctx.stroke();
};

function bar(ctx, x, y, w, h, pct, color, trail = pct) {
  ctx.fillStyle = '#301e2b'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#d84d4d'; ctx.fillRect(x, y, w * trail, h);
  ctx.fillStyle = color; ctx.fillRect(x, y, w * pct, h);
}

export function drawHud(ctx, w, h, fighters, match, event, training = false, cpuMode = 'HUMAN') {
  const sx = w / 1280, sy = h / 800; ctx.save(); ctx.scale(sx, sy);
  for (let i = 0; i < 2; i++) {
    const f = fighters[i], x = i ? 700 : 42;
    plate(ctx, x, 20, 538, 114, '#101a2bee');
    ctx.fillStyle = f.data.color; ctx.fillRect(x + 13, 30, 8, 39);
    ctx.fillStyle = '#f5e8cf'; ctx.font = 'bold 27px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`${i ? `P2 · ${cpuMode}` : 'P1'}  ${f.data.name}`, x + 31, 57);
    ctx.textAlign = i ? 'right' : 'left'; ctx.font = 'bold 19px system-ui';
    ctx.fillText(`${Math.ceil(f.hp)}%`, i ? x + 522 : x + 515, 57);
    bar(ctx, x + 14, 70, 510, 17, f.hp / 100, f.data.color, Math.min(1, f.hp / 100 + .09));
    ctx.fillStyle = '#f8ce72'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`READ ${Math.floor(f.read)}  ${'◆'.repeat(match.wins[i])}${'◇'.repeat(2 - match.wins[i])}`, x + 14, 108);
    plate(ctx, x + 9, 142, 520, 47, '#101a2be8');
    const m = f.lastMove || { name: 'NEUTRAL', startup: 0, active: 0, recovery: 0 };
    ctx.fillStyle = '#eff2ee'; ctx.font = 'bold 16px system-ui';
    ctx.fillText(`${m.name}   ${m.startup}F / ${m.active}F / ${m.recovery}F`, x + 20, 162);
    const total = Math.max(1, m.startup + m.active + m.recovery), bx = x + 20, by = 169;
    ctx.fillStyle = '#48c88a'; ctx.fillRect(bx, by, 154 * m.startup / total, 10);
    ctx.fillStyle = '#f16a50'; ctx.fillRect(bx + 154 * m.startup / total, by, 154 * m.active / total, 10);
    ctx.fillStyle = '#56a9e8'; ctx.fillRect(bx + 154 * (m.startup + m.active) / total, by, 154 * m.recovery / total, 10);
    bar(ctx, x + 350, 169, 155, 10, f.read / 100, '#ffd36e');
  }
  plate(ctx, 582, 20, 116, 73); ctx.fillStyle = '#ffe3a2'; ctx.textAlign = 'center';
  ctx.font = 'bold 17px system-ui'; ctx.fillText(`ROUND ${match.round}`, 640, 45);
  ctx.font = 'bold 32px system-ui'; ctx.fillText(String(Math.ceil((3600 - match.frame) / 60)).padStart(2, '0'), 640, 79);
  if (event) {
    plate(ctx, 455, 205, 370, 48, '#302034ee'); ctx.fillStyle = event.type === 'blocked' ? '#93d9ff' : '#ffbd64';
    ctx.font = 'bold 25px system-ui'; ctx.fillText(event.label, 640, 237);
  }
  if (match.paused) {
    plate(ctx, 420, 204, 440, 54, '#111a2bf2'); ctx.fillStyle = '#ffe4a8';
    ctx.font = 'bold 24px system-ui'; ctx.fillText(`PAUSED  ·  C: ${cpuMode}`, 640, 239);
  }
  if (fighters.some(f => f.combo > 1)) {
    const f = fighters.find(f => f.combo > 1); plate(ctx, 490, 276, 300, 58, '#151c2dea');
    ctx.fillStyle = '#ffe08b'; ctx.font = 'bold 26px system-ui';
    ctx.fillText(`${f.combo} HITS · ${f.comboDamage} DMG`, 640, 313);
  }
  if (match.bannerFrames > 0) {
    if (match.screen === 'report') {
      plate(ctx, 565, 331, 150, 34, '#7b2725ed'); ctx.fillStyle = '#fff0d3';
      ctx.font = '900 21px system-ui'; ctx.fillText('K.O.', 640, 355);
    }
    plate(ctx, 435, 365, 410, 74, '#171b2af0'); ctx.fillStyle = '#ffe7b0';
    ctx.font = '900 38px system-ui'; ctx.fillText(match.banner, 640, 413);
  }
  plate(ctx, 160, 742, 960, 42, '#101723df'); ctx.fillStyle = '#f4e3c3';
  ctx.font = 'bold 15px system-ui'; ctx.fillText('P1  A/D MOVE · W JUMP · S LOW · F LIGHT · G HEAVY · H ART · R THROW      P2  ←/→ · ↑ · ↓ · K/L · ; · P', 640, 769);
  if (training) {
    plate(ctx, 905, 420, 340, 220, '#101a2bee'); ctx.fillStyle = '#a8e8ff'; ctx.font = 'bold 18px system-ui';
    ctx.fillText('TRAINING / HITBOXES', 1075, 452);
    ctx.font = '15px monospace'; ctx.fillStyle = '#f5ebd1'; ctx.textAlign = 'left';
    ctx.fillText(`P1  G  ${fighters[0].state.toUpperCase()} ${fighters[0].timer}f`, 925, 489);
    ctx.fillText(`P2  →  ${fighters[1].state.toUpperCase()} ${fighters[1].timer}f`, 925, 520);
    ctx.fillText('INPUT HISTORY', 925, 555);
    ctx.fillText('P1  G  HEAVY · BUFFER 4f', 925, 580);
    ctx.fillText('P2  →  HOLD BACK · GUARD', 925, 605);
    ctx.textAlign = 'center'; ctx.fillText('FIXED STEP 60 Hz', 1075, 626);
  }
  ctx.restore();
}
