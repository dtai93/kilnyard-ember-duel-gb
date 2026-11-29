import { ROSTER } from './fighter-roster.js';
import { drawFighter } from './render-fighter.js';
import { moveFor } from './move-data.js';

export function drawSelect(ctx, w, h, frame, picks = [0, 2], cpuMode = 'CPU NORMAL') {
  ctx.save(); ctx.scale(w / 1280, h / 800);
  ctx.fillStyle = '#111d30'; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#f6d89c'; ctx.textAlign = 'center'; ctx.font = '900 38px system-ui';
  ctx.fillText('KILNYARD  /  CHOOSE YOUR CRAFT', 640, 52);
  for (let i = 0; i < ROSTER.length; i++) {
    const d = ROSTER[i], x = 33 + i * 307;
    ctx.fillStyle = '#1c2a3d'; ctx.beginPath(); ctx.roundRect(x, 76, 288, 640, 18); ctx.fill();
    ctx.strokeStyle = picks.includes(i) ? d.color : '#b59676'; ctx.lineWidth = picks.includes(i) ? 5 : 3; ctx.stroke();
    ctx.fillStyle = '#fff0bd'; ctx.font = 'bold 14px system-ui';
    if (picks[0] === i) ctx.fillText('P1', x + 24, 105);
    if (picks[1] === i) ctx.fillText('P2', x + 264, 105);
    drawFighter(ctx, { x: x + 144, y: 430, facing: 1, data: d, pose: 'idle' }, frame);
    ctx.fillStyle = d.color; ctx.font = '900 28px system-ui'; ctx.fillText(d.name, x + 144, 474);
    ctx.fillStyle = '#f3e7d0'; ctx.font = 'bold 15px system-ui'; ctx.fillText(d.role, x + 144, 498);
    const moves = [['LGT', 'light'], ['HVY', 'heavy'], ['LOW', 'low'], ['ART', 'special']];
    moves.forEach(([label, kind], j) => {
      const y = 526 + j * 19, reach = moveFor(kind, { data: d }).reach;
      ctx.textAlign = 'left'; ctx.fillStyle = '#efe5d0'; ctx.font = 'bold 11px system-ui';
      ctx.fillText(`${label} ${reach.toFixed(1)}m`, x + 16, y);
      ctx.fillStyle = '#101a29'; ctx.fillRect(x + 95, y - 10, 168, 9);
      ctx.fillStyle = d.color; ctx.fillRect(x + 95, y - 10, 168 * reach / 2.2, 9);
    });
    const stats = [['REACH', d.reach / 2.2], ['SPEED', d.speed / 5.5], ['POWER', d.power / 10], ['RECOVERY', 1 - d.recovery / 12]];
    stats.forEach(([label, amount], j) => {
      const y = 613 + j * 24; ctx.textAlign = 'left'; ctx.fillStyle = '#ded7ca';
      ctx.font = 'bold 12px system-ui'; ctx.fillText(label, x + 18, y);
      ctx.fillStyle = '#0c1624'; ctx.fillRect(x + 95, y - 11, 165, 11);
      ctx.fillStyle = d.color; ctx.fillRect(x + 95, y - 11, 165 * amount, 11);
    });
  }
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffe4ad'; ctx.font = 'bold 20px system-ui';
  ctx.fillText(`P1: ${ROSTER[picks[0]].name}  ·  P2: ${ROSTER[picks[1]].name}  ·  P2: ${cpuMode}  (CLICK MODE)`, 640, 744);
  ctx.fillStyle = '#d7e5ef'; ctx.font = 'bold 16px system-ui';
  ctx.fillText('CLICK UPPER CARD = P1  ·  LOWER CARD = P2  ·  ENTER FIGHT  ·  ESC BACK', 640, 779);
  ctx.restore();
}
