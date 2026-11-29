import { FIELD } from './config.js';

export function drawStage(ctx, w, h, tick) {
  const sx = w / FIELD.width, sy = h / FIELD.height;
  ctx.save(); ctx.scale(sx, sy);
  const sky = ctx.createLinearGradient(0, 0, 0, 650);
  sky.addColorStop(0, '#14243b'); sky.addColorStop(.58, '#24334a'); sky.addColorStop(1, '#81442f');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#172535'; ctx.fillRect(0, 260, 1280, 390);
  for (let i = 0; i < 6; i++) {
    const x = 26 + i * 220, y = 282 + (i % 2) * 26;
    ctx.fillStyle = '#384150'; ctx.fillRect(x, y, 165, 365);
    ctx.fillStyle = '#552c2a'; ctx.fillRect(x + 13, y + 18, 139, 347);
    ctx.fillStyle = '#ff873d'; ctx.globalAlpha = .68 + Math.sin(tick * .04 + i) * .1;
    ctx.fillRect(x + 27, y + 115, 111, 226); ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffdc9a'; ctx.fillRect(x + 42, y + 174, 81, 166);
    ctx.fillStyle = '#392d36'; ctx.fillRect(x + 52, y + 202, 61, 138);
  }
  for (let i = 0; i < 9; i++) {
    const x = 54 + i * 148;
    ctx.strokeStyle = '#59606a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 210); ctx.lineTo(x, 418); ctx.stroke();
    ctx.fillStyle = '#ffce72'; ctx.beginPath(); ctx.arc(x, 231 + Math.sin(tick * .025 + i) * 3, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#ba7652'; ctx.beginPath(); ctx.ellipse(x + 38, 420, 20, 27, 0, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#342d38'; ctx.fillRect(0, 650, 1280, 150);
  ctx.strokeStyle = '#614847'; ctx.lineWidth = 2;
  for (let y = 668; y < 800; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  for (let x = 0; x < 1280; x += 94) { ctx.beginPath(); ctx.moveTo(x + ((x / 94) % 2) * 45, 650); ctx.lineTo(x + ((x / 94) % 2) * 45, 800); ctx.stroke(); }
  ctx.restore();
}
