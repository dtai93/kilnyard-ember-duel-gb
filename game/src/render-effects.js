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
  for (const f of fighters) {
    const m = f.move;
    if (flash && flash.actor && flash.actor !== f) continue;
    if (!m || m.elapsed < m.startup || m.elapsed >= m.startup + m.active) continue;
    const x = f.x * (w / 1280), y = (f.y - 215) * (h / 800);
    const reach = m.reach * 112 * (w / 1280);
    ctx.globalAlpha = .32; ctx.fillStyle = f.data.color;
    ctx.beginPath(); ctx.ellipse(x + f.facing * reach / 2, y + 80 * h / 800, reach / 2, 54 * h / 800, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = .95; ctx.strokeStyle = f.data.color; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y + 80 * h / 800); ctx.lineTo(x + f.facing * reach, y + 80 * h / 800); ctx.stroke();
    const tagX = x;
    const tagY = y - 58 * h / 800;
    ctx.fillStyle = '#101723e8'; ctx.beginPath();
    ctx.roundRect(tagX - 68, tagY - 14, 136, 28, 8); ctx.fill();
    ctx.fillStyle = '#fff1c8'; ctx.font = 'bold 16px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(`REACH ${m.reach.toFixed(1)} m`, tagX, tagY + 5);
  }
  if (flash) {
    const x = flash.x, y = flash.y, alpha = Math.min(1, flashFrames / 10);
    ctx.globalAlpha = alpha;
    if (flash.type === 'blocked') {
      ctx.fillStyle = '#64caff66'; ctx.strokeStyle = '#9ce7ff'; ctx.lineWidth = 5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const px = x + Math.cos(a) * 45, py = y + Math.sin(a) * 45; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#b7edff'; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3, r = 51;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        ctx.lineTo(x + Math.cos(a) * (r + 18), y + Math.sin(a) * (r + 18)); ctx.stroke();
      }
    } else {
      ctx.strokeStyle = '#fff2c4'; ctx.lineWidth = 4;
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5, inner = 56, outer = 78 + (i % 2) * 12;
        ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
        ctx.lineTo(x + Math.cos(a) * outer, y + Math.sin(a) * outer); ctx.stroke();
      }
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
