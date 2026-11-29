export function drawFrameDataStrip(ctx, fighter, x, y, width = 154) {
  const move = fighter.lastMove || { name: 'NEUTRAL', startup: 0, active: 0, recovery: 0 };
  const total = Math.max(1, move.startup + move.active + move.recovery);
  ctx.fillStyle = '#eef2ec';
  ctx.font = 'bold 16px system-ui';
  ctx.textAlign = 'left';
  ctx.fillText(`${move.name}  ${move.startup}F / ${move.active}F / ${move.recovery}F`, x, y);
  ctx.fillStyle = '#48c88a';
  ctx.fillRect(x, y + 7, width * move.startup / total, 10);
  ctx.fillStyle = '#f16a50';
  ctx.fillRect(x + width * move.startup / total, y + 7, width * move.active / total, 10);
  ctx.fillStyle = '#56a9e8';
  ctx.fillRect(x + width * (move.startup + move.active) / total, y + 7, width * move.recovery / total, 10);
  ctx.fillStyle = '#d1dce7';
  ctx.font = 'bold 11px system-ui';
  ctx.fillText(`BLOCK ADV  −${move.blockstun ? Math.max(1, move.recovery - move.blockstun) : 0}F`, x + width + 10, y + 14);
}
