import { ROSTER } from './fighter-roster.js';
import { drawFighter } from './render-fighter.js';

export function drawSelect(ctx, w, h, frame) {
  ctx.save(); ctx.scale(w / 1280, h / 800);
  ctx.fillStyle = '#111d30'; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#f6d89c'; ctx.textAlign = 'center'; ctx.font = '900 38px system-ui';
  ctx.fillText('KILNYARD  /  CHOOSE YOUR CRAFT', 640, 52);
  for (let i = 0; i < ROSTER.length; i++) {
    const d = ROSTER[i], x = 33 + i * 307;
    ctx.fillStyle = '#1c2a3d'; ctx.beginPath(); ctx.roundRect(x, 76, 288, 640, 18); ctx.fill();
    ctx.strokeStyle = i === 0 || i === 2 ? d.color : '#b59676'; ctx.lineWidth = 3; ctx.stroke();
    drawFighter(ctx, { x: x + 144, y: 430, facing: 1, data: d, pose: 'idle' }, frame);
    ctx.fillStyle = d.color; ctx.font = '900 28px system-ui'; ctx.fillText(d.name, x + 144, 495);
    ctx.fillStyle = '#f3e7d0'; ctx.font = 'bold 15px system-ui'; ctx.fillText(d.role, x + 144, 522);
    const stats = [['REACH', d.reach / 2.2], ['SPEED', d.speed / 5.5], ['POWER', d.power / 10], ['RECOVERY', 1 - d.recovery / 12]];
    stats.forEach(([label, amount], j) => {
      const y = 555 + j * 28; ctx.textAlign = 'left'; ctx.fillStyle = '#ded7ca';
      ctx.font = 'bold 13px system-ui'; ctx.fillText(label, x + 18, y);
      ctx.fillStyle = '#0c1624'; ctx.fillRect(x + 95, y - 11, 165, 13);
      ctx.fillStyle = d.color; ctx.fillRect(x + 95, y - 11, 165 * amount, 13);
    });
  }
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffe4ad'; ctx.font = 'bold 20px system-ui';
  ctx.fillText('P1: VESNA   ·   P2: MIRA   ·   P2: CPU NORMAL  (C TO CYCLE)', 640, 744);
  ctx.fillStyle = '#d7e5ef'; ctx.font = 'bold 16px system-ui';
  ctx.fillText('LIGHT · QUICK TAP     HEAVY · KILN SWEEP     SPECIAL · CRAFT ART     THROW · POTTER’S GRIP', 640, 779);
  ctx.restore();
}
