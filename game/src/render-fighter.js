export function drawFighter(ctx, fighter, frame = 0) {
  const { x, y, facing, data, pose = 'idle' } = fighter;
  const state = fighter.state || pose;
  const bob = state === 'idle' ? Math.sin(frame * .08 + x) * 4 : 0;
  const attack = state === 'attack' || state === 'command-grab';
  const limb = attack ? 39 : state.indexOf('block') === 0 ? -12 : 0;
  const crouch = state === 'crouch' || state === 'block-low' ? 19 : 0;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(facing * 1.2, 1.2);
  if (fighter.move && fighter.move.elapsed >= fighter.move.startup
    && fighter.move.elapsed < fighter.move.startup + fighter.move.active) {
    ctx.fillStyle = `${data.color}55`; ctx.strokeStyle = `${data.color}bb`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(fighter.move.reach * 112 / 2, -105, fighter.move.reach * 112 / 2, 45, 0, -1.05, 1.05); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#090f19'; ctx.beginPath(); ctx.ellipse(0, 0, data.shape === 'broad' ? 54 : 42, 12, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';   ctx.lineWidth = 13; ctx.strokeStyle = '#111823';
  const leg = data.shape === 'broad' ? 38 : 30;
  const lift = attack && fighter.move?.height === 'air' ? 21 : 0;
  ctx.beginPath(); ctx.moveTo(-8, -20 + crouch); ctx.lineTo(-18 - lift, -65 + crouch); ctx.lineTo(-31, -8);
  ctx.moveTo(12, -20 + crouch); ctx.lineTo(24 + limb * .25, -64 + crouch); ctx.lineTo(32, -8); ctx.stroke();
  ctx.lineWidth = 7; ctx.strokeStyle = data.accent;
  ctx.beginPath(); ctx.moveTo(-18 - lift, -66 + crouch); ctx.lineTo(-31, -8); ctx.moveTo(24 + limb * .25, -64 + crouch); ctx.lineTo(32, -8); ctx.stroke();
  const torsoW = data.shape === 'broad' || data.shape === 'slab' ? 48 : 34;
  ctx.fillStyle = data.color; ctx.strokeStyle = '#101723'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-torsoW / 2, -143 + crouch, torsoW, 88, 15); ctx.fill(); ctx.stroke();
  ctx.fillStyle = data.shade; ctx.globalAlpha = .75; ctx.fillRect(-torsoW / 2 + 6, -135 + crouch, torsoW * .25, 68); ctx.globalAlpha = 1;
  ctx.strokeStyle = data.accent; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-torsoW / 2 + 5, -105 + crouch); ctx.lineTo(torsoW / 2 - 5, -105 + crouch); ctx.stroke();
  ctx.strokeStyle = '#17202c'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(-torsoW / 2, -125 + crouch); ctx.lineTo(-35, -91 + crouch); ctx.lineTo(7 + limb, -95 + crouch); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(torsoW / 2, -125 + crouch); ctx.lineTo(37 + limb, -108 + crouch); ctx.stroke();
  ctx.lineWidth = 7; ctx.strokeStyle = data.color;
  ctx.beginPath(); ctx.moveTo(-torsoW / 2, -125 + crouch); ctx.lineTo(-35, -91 + crouch); ctx.lineTo(7 + limb, -95 + crouch); ctx.stroke();
  ctx.fillStyle = data.color; ctx.beginPath(); ctx.arc(0, -166 + crouch, data.shape === 'broad' ? 28 : 23, 0, 7); ctx.fill();
  ctx.strokeStyle = '#101723'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = data.shade; ctx.fillRect(-16, -183 + crouch, 33, 8);
  ctx.fillStyle = '#fff0c8'; ctx.beginPath(); ctx.ellipse(10, -168 + crouch, 5, 3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#18202c'; ctx.fillRect(6, -158 + crouch, 13, 3);
  if (data.shape === 'staff') {
    ctx.strokeStyle = '#d7e5d7'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(14, -100); ctx.lineTo(142, -118); ctx.stroke();
    ctx.strokeStyle = '#66e8d6'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(12, -100); ctx.lineTo(142, -118); ctx.stroke();
  } else if (data.shape === 'scarf') {
    ctx.strokeStyle = '#ffd36e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-8, -143); ctx.quadraticCurveTo(-55, -121, -83, -94); ctx.stroke();
  } else if (data.shape === 'slab') {
    ctx.fillStyle = '#bd8060'; ctx.strokeStyle = '#351f24'; ctx.lineWidth = 5; ctx.fillRect(33, -133, 34, 76); ctx.strokeRect(33, -133, 34, 76);
  } else {
    ctx.fillStyle = '#f8ae5b'; ctx.strokeStyle = '#291d22'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(31, -124, 32, 34, 9); ctx.fill(); ctx.stroke();
  }
  if (state === 'hitstun') {
    ctx.strokeStyle = '#fff0c5'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-27, -192); ctx.lineTo(-43, -207); ctx.moveTo(28, -190); ctx.lineTo(44, -205); ctx.stroke();
  }
  ctx.restore();
}
