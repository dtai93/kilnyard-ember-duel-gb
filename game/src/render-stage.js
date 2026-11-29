import { FIELD } from './config.js';

export function drawStage(ctx, w, h, tick) {
  const sx = w / FIELD.width, sy = h / FIELD.height;
  ctx.save(); ctx.scale(sx, sy);
  const sky = ctx.createLinearGradient(0, 0, 0, 650);
  sky.addColorStop(0, '#101e35'); sky.addColorStop(.55, '#223044'); sky.addColorStop(1, '#70402f');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 1280, 800);
  ctx.fillStyle = '#1a2738'; ctx.fillRect(0, 260, 1280, 390);
  // Distant roofline and kiln stacks add depth without competing with the fighters.
  ctx.fillStyle = '#131d2b';
  for (let i = 0; i < 10; i++) {
    const x = i * 145 - 20;
    ctx.fillRect(x, 226 + (i % 3) * 13, 118, 424);
    ctx.fillRect(x + 24, 195 + (i % 3) * 13, 24, 66);
  }
  ctx.globalAlpha = .2;
  for (let i = 0; i < 12; i++) {
    const drift = ((tick * (i % 3 + 1) * .22 + i * 97) % 300);
    ctx.fillStyle = i % 2 ? '#f49a63' : '#8292a8';
    ctx.beginPath(); ctx.ellipse(80 + i * 103 + Math.sin(tick * .012 + i) * 18,
      252 - drift, 18 + drift * .05, 32 + drift * .1, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const x = 26 + i * 220, y = 282 + (i % 2) * 26;
    ctx.fillStyle = '#35404e'; ctx.fillRect(x, y, 165, 365);
    ctx.fillStyle = '#63392e'; ctx.fillRect(x + 8, y + 10, 149, 355);
    for (let row = 0; row < 9; row++) {
      ctx.strokeStyle = row % 2 ? '#87513c' : '#774537'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 8, y + 18 + row * 38); ctx.lineTo(x + 157, y + 18 + row * 38); ctx.stroke();
    }
    ctx.fillStyle = '#ff873d'; ctx.globalAlpha = .45 + Math.sin(tick * .04 + i) * .09;
    ctx.fillRect(x + 25, y + 112, 115, 232); ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffd58e'; ctx.fillRect(x + 40, y + 174, 85, 170);
    ctx.fillStyle = '#342a33'; ctx.fillRect(x + 50, y + 202, 65, 142);
    ctx.fillStyle = '#f7a94e'; ctx.globalAlpha = .12; ctx.fillRect(x + 24, y + 113, 117, 230); ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 9; i++) {
    const x = 54 + i * 148, sway = Math.sin(tick * .025 + i) * 3;
    ctx.strokeStyle = '#59606a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 205); ctx.lineTo(x, 430); ctx.stroke();
    ctx.fillStyle = '#ffce72'; ctx.globalAlpha = .72 + Math.sin(tick * .07 + i) * .18;
    ctx.beginPath(); ctx.ellipse(x, 231 + sway, 13, 18, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#ba7652';
    for (let p = 0; p < 3; p++) {
      ctx.beginPath(); ctx.ellipse(x + 22 + p * 19, 411 - (p % 2) * 8, 15, 20, 0, 0, 7); ctx.fill();
    }
  }
  ctx.fillStyle = '#302b36'; ctx.fillRect(0, 650, 1280, 150);
  ctx.fillStyle = '#ca6438'; ctx.globalAlpha = .2; ctx.fillRect(0, 650, 1280, 5); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#614847'; ctx.lineWidth = 2;
  for (let y = 668; y < 800; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke(); }
  for (let x = 0; x < 1280; x += 94) { ctx.beginPath(); ctx.moveTo(x + ((x / 94) % 2) * 45, 650); ctx.lineTo(x + ((x / 94) % 2) * 45, 800); ctx.stroke(); }
  ctx.globalAlpha = .7;
  for (let i = 0; i < 24; i++) {
    const x = (i * 181 + Math.sin(tick * .03 + i) * 24) % 1280;
    const y = 610 - ((tick * (i % 3 + 1) + i * 43) % 360);
    ctx.fillStyle = i % 2 ? '#ffb452' : '#f77843';
    ctx.beginPath(); ctx.arc(x, y, i % 4 === 0 ? 3 : 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}
