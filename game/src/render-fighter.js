export function drawFighter(ctx, fighter, frame = 0) {
  const { x, y, facing, data, pose = 'idle' } = fighter;
  const bob = pose === 'idle' ? Math.sin(frame * .08 + x) * 3 : 0;
  const limb = pose === 'attack' ? 34 : 0;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(facing * 1.12, 1.12);
  if (fighter.move && fighter.move.elapsed >= fighter.move.startup
    && fighter.move.elapsed < fighter.move.startup + fighter.move.active) {
    ctx.fillStyle = `${data.color}55`; ctx.strokeStyle = `${data.color}bb`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(fighter.move.reach * 112 / 2, -105, fighter.move.reach * 112 / 2, 45, 0, -1.05, 1.05); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#111a2b'; ctx.beginPath(); ctx.roundRect(fighter.move.reach * 56 - 57, -235, 114, 28, 7); ctx.fill();
    ctx.strokeStyle = data.color; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.scale(facing, 1);
    ctx.fillStyle = '#fff2cd'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(`REACH ${fighter.move.reach.toFixed(1)} m`, facing * fighter.move.reach * 56, -215);
    ctx.restore();
  }
  ctx.fillStyle = '#090f19'; ctx.beginPath(); ctx.ellipse(0, 0, data.shape === 'broad' ? 54 : 42, 12, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = '#151c28';
  const leg = data.shape === 'broad' ? 35 : 27;
  ctx.beginPath(); ctx.moveTo(-8, -20); ctx.lineTo(-18, -65); ctx.lineTo(-31, -8);
  ctx.moveTo(12, -20); ctx.lineTo(24, -64); ctx.lineTo(32, -8); ctx.stroke();
  ctx.lineWidth = 9; ctx.strokeStyle = data.accent;
  ctx.beginPath(); ctx.moveTo(-18, -66); ctx.lineTo(-31, -8); ctx.moveTo(24, -64); ctx.lineTo(32, -8); ctx.stroke();
  const torsoW = data.shape === 'broad' || data.shape === 'slab' ? 48 : 34;
  ctx.fillStyle = data.color; ctx.strokeStyle = '#111823'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(-torsoW / 2, -143, torsoW, 88, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = data.shade; ctx.globalAlpha = .68; ctx.fillRect(-torsoW / 2 + 5, -135, 10, 70); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#17202c'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-torsoW / 2, -125); ctx.lineTo(-35, -91); ctx.lineTo(7 + limb, -95); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(torsoW / 2, -125); ctx.lineTo(37 + limb, -108); ctx.stroke();
  ctx.fillStyle = data.color; ctx.beginPath(); ctx.arc(0, -166, data.shape === 'broad' ? 28 : 23, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = data.shade; ctx.fillRect(-16, -183, 33, 8);
  ctx.fillStyle = '#f9e9c2'; ctx.beginPath(); ctx.arc(10, -168, 4, 0, 7); ctx.fill();
  if (data.shape === 'staff') {
    ctx.strokeStyle = '#d7e5d7'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(14, -100); ctx.lineTo(142, -118); ctx.stroke();
    ctx.strokeStyle = '#66e8d6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(12, -100); ctx.lineTo(142, -118); ctx.stroke();
  } else if (data.shape === 'scarf') {
    ctx.strokeStyle = '#ffd36e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-8, -143); ctx.quadraticCurveTo(-55, -121, -83, -94); ctx.stroke();
  } else if (data.shape === 'slab') {
    ctx.fillStyle = '#bd8060'; ctx.strokeStyle = '#351f24'; ctx.lineWidth = 5; ctx.fillRect(33, -133, 34, 76); ctx.strokeRect(33, -133, 34, 76);
  } else {
    ctx.fillStyle = '#f8ae5b'; ctx.beginPath(); ctx.arc(46, -107, 17, 0, 7); ctx.fill();
  }
  ctx.restore();
}
