export function drawEffects(ctx, w, h, flash, fighters, training, flashFrames) {
  if (!flash && !training) return;
  ctx.save(); ctx.scale(w / 1280, h / 800);
  if (training) {
    for (const f of fighters) {
      ctx.strokeStyle = '#7ceaff'; ctx.lineWidth = 3; ctx.setLineDash([8, 5]);
      ctx.strokeRect(f.x - 42, f.y - 185, 84, 180);
      ctx.strokeStyle = '#ff6a63'; ctx.strokeRect(f.x - (f.move?.reach ?? 1) * 112 * f.facing, f.y - 146, (f.move?.reach ?? 1) * 112, 52);
    }
    ctx.setLineDash([]);
  }
  if (flash) {
    const x = flash.x, y = flash.y, alpha = Math.min(1, flashFrames / 10);
    ctx.globalAlpha = alpha;
    if (flash.type === 'blocked') {
      ctx.fillStyle = '#64caff66'; ctx.strokeStyle = '#9ce7ff'; ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const px = x + Math.cos(a) * 45, py = y + Math.sin(a) * 45; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = '#ffb34e'; ctx.strokeStyle = '#fff0bd'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 17 : 50; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#171d2b'; ctx.beginPath(); ctx.roundRect(x - 51, y - 79, 102, 34, 8); ctx.fill();
    ctx.fillStyle = flash.type === 'blocked' ? '#9ce7ff' : '#ffe4a8';
    ctx.font = '900 23px system-ui'; ctx.textAlign = 'center'; ctx.fillText(flash.type === 'blocked' ? 'CHIP' : `−${flash.damage}`, x, y - 55);
  }
  ctx.restore();
}
