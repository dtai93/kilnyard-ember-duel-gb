const canvas = document.querySelector('#arena');
const ctx = canvas.getContext('2d');

function draw() {
  const scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * scale;
  canvas.height = innerHeight * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const w = innerWidth, h = innerHeight;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#14243a'); sky.addColorStop(.7, '#392c3b'); sky.addColorStop(1, '#9a4c24');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#1b2635';
  for (let i = 0; i < 9; i++) {
    const x = i * w / 8 - 30, y = h * (.31 + (i % 3) * .04);
    ctx.fillRect(x, y, w / 10, h * .38);
    ctx.fillStyle = '#421f23'; ctx.fillRect(x + 12, y + 15, w / 10 - 24, h * .34);
    ctx.fillStyle = '#1b2635';
  }
  const floor = h * .78;
  ctx.fillStyle = '#342d35'; ctx.fillRect(0, floor, w, h - floor);
  ctx.strokeStyle = '#6e4a42'; ctx.lineWidth = 3;
  for (let y = floor + 22; y < h; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  const fighter = (x, color, accent, facing) => {
    ctx.fillStyle = '#111923'; ctx.beginPath(); ctx.ellipse(x, floor + 3, 70, 13, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#111923'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, floor - 18); ctx.lineTo(x - 15, floor - 82);
    ctx.lineTo(x + 4, floor - 130); ctx.lineTo(x + facing * 28, floor - 168); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 10, floor - 70); ctx.lineTo(x - 35, floor - 35);
    ctx.moveTo(x - 35, floor - 35); ctx.lineTo(x - 55, floor - 18);
    ctx.moveTo(x, floor - 75); ctx.lineTo(x + facing * 39, floor - 95); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 2, floor - 130); ctx.lineTo(x - 11, floor - 155);
    ctx.arc(x + 5, floor - 171, 19, 0, 7); ctx.fillStyle = color; ctx.fill(); ctx.stroke();
    ctx.fillStyle = accent; ctx.fillRect(x - 9, floor - 116, 22, 38);
    ctx.fillStyle = '#f6dfaa'; ctx.beginPath(); ctx.arc(x + facing * 12, floor - 174, 3, 0, 7); ctx.fill();
  };
  fighter(w * .36, '#28c9bd', '#e7f2db', 1);
  fighter(w * .64, '#e58a47', '#482c30', -1);
  ctx.fillStyle = '#f7d88e'; ctx.font = `bold ${Math.max(20, w * .027)}px sans-serif`;
  ctx.textAlign = 'center'; ctx.fillText('KILNYARD  /  EMBER DUEL', w / 2, 48);
  requestAnimationFrame(draw);
}
draw();
