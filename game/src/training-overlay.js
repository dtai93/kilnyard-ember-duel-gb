function plate(ctx, x, y, w, h) {
  ctx.fillStyle = '#101a2bee';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#8edfff88'; ctx.lineWidth = 2; ctx.stroke();
}

export function drawTrainingOverlay(ctx, fighters) {
  plate(ctx, 905, 420, 340, 220);
  ctx.textAlign = 'center'; ctx.fillStyle = '#a8e8ff';
  ctx.font = 'bold 18px system-ui'; ctx.fillText('TRAINING / HITBOXES', 1075, 452);
  ctx.textAlign = 'left'; ctx.font = '15px monospace'; ctx.fillStyle = '#f5ebd1';
  ctx.fillText(`P1  ${fighters[0].state.toUpperCase()} ${fighters[0].timer}f`, 925, 489);
  ctx.fillText(`P2  ${fighters[1].state.toUpperCase()} ${fighters[1].timer}f`, 925, 520);
  ctx.fillStyle = '#a8e8ff'; ctx.fillText('INPUT HISTORY · LAST ACTION', 925, 555);
  fighters.forEach((f, i) => {
    const move = f.lastMove?.name || 'WAIT / GUARD';
    ctx.fillStyle = i ? '#ffc990' : '#f5ebd1';
    ctx.fillText(`P${i + 1}  ${move.slice(0, 19)}  ${f.timer}f`, 925, 580 + i * 22);
  });
  ctx.textAlign = 'center'; ctx.fillStyle = '#b7c8d6';
  ctx.fillText('F1 CLOSE  ·  FIXED STEP 60 Hz', 1075, 626);
}
