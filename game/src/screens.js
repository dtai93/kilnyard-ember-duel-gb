export function drawTitleScreen(ctx, width, height, frame) {
  ctx.save();
  ctx.scale(width / 1280, height / 800);
  ctx.fillStyle = '#101b2c';
  ctx.fillRect(0, 0, 1280, 800);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#713a2d' : '#a74f31';
    ctx.fillRect(i * 170, 390 + Math.sin(frame / 24 + i) * 5, 130, 270);
    ctx.fillStyle = '#ffb755';
    ctx.fillRect(i * 170 + 30, 475, 70, 165);
  }
  ctx.fillStyle = '#111a2bde';
  ctx.beginPath(); ctx.roundRect(235, 130, 810, 430, 28); ctx.fill();
  ctx.strokeStyle = '#eec98c'; ctx.lineWidth = 3; ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffdfa2';
  ctx.font = '900 62px system-ui'; ctx.fillText('KILNYARD', 640, 250);
  ctx.font = '900 35px system-ui'; ctx.fillStyle = '#f2e7d2'; ctx.fillText('EMBER DUEL', 640, 303);
  ctx.font = 'bold 20px system-ui'; ctx.fillStyle = '#9be3d3';
  ctx.fillText('FOUR CRAFTS · ONE GLOWING YARD · BEST OF THREE', 640, 372);
  ctx.fillStyle = '#ffe4ad'; ctx.font = '900 24px system-ui';
  ctx.fillText('ENTER  ·  FIGHTERS', 640, 458);
  ctx.font = 'bold 16px system-ui'; ctx.fillStyle = '#d6dfe7';
  ctx.fillText('P1 A/D/W/S + F/G/H/R     P2 ARROWS + K/L/; /P     M MUTE · F1 TRAINING', 640, 510);
  ctx.restore();
}
