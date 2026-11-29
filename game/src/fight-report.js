function plate(ctx, x, y, w, h) {
  ctx.fillStyle = '#111a2bf2';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill();
  ctx.strokeStyle = '#f0ce91'; ctx.lineWidth = 2; ctx.stroke();
}

export function drawFightReport(ctx, fighters, match) {
  plate(ctx, 565, 184, 150, 34);
  ctx.textAlign = 'center'; ctx.fillStyle = '#ff9270';
  ctx.font = '900 21px system-ui'; ctx.fillText('K.O.', 640, 208);
  plate(ctx, 300, 225, 680, 385);
  ctx.textAlign = 'center'; ctx.fillStyle = '#ffe4aa';
  ctx.font = '900 34px system-ui'; ctx.fillText(match.banner, 640, 275);
  ctx.font = 'bold 16px system-ui'; ctx.fillStyle = '#d9e3ed';
  ctx.fillText('MATCH REPORT  ·  HITS / BLOCKS / PUNISHES / THROWS / MAX COMBO / DAMAGE', 640, 307);
  fighters.forEach((f, i) => {
    const x = i ? 675 : 420;
    ctx.fillStyle = f.data.color; ctx.font = '900 23px system-ui';
    ctx.fillText(f.data.name, x, 350);
    ctx.fillStyle = '#f4e7d0'; ctx.font = 'bold 16px system-ui';
    ctx.fillText(`${f.attacksLanded} / ${f.blocks} / ${f.punishes} / ${f.throws}`, x, 382);
    ctx.fillText(`MAX ${f.maxCombo} HITS  ·  ${f.damageDealt} DMG`, x, 408);
  });
  plate(ctx, 385, 430, 510, 142);
  ctx.textAlign = 'left'; ctx.fillStyle = '#9db1c5'; ctx.font = 'bold 13px system-ui';
  ctx.fillText('HEALTH OVER TIME  ·  ROUND BOUNDARIES', 407, 454);
  ctx.strokeStyle = '#59677b'; ctx.beginPath(); ctx.moveTo(410, 548); ctx.lineTo(870, 548); ctx.stroke();
  const history = match.history || [];
  const denominator = Math.max(1, history.length - 1);
  for (let i = 1; i < history.length; i++) {
    if (history[i][0] !== history[i - 1][0]) {
      const x = 410 + i / denominator * 460;
      ctx.strokeStyle = '#f0ce91'; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x, 465); ctx.lineTo(x, 548); ctx.stroke();
    }
  }
  ctx.setLineDash([]);
  fighters.forEach((f, player) => {
    ctx.strokeStyle = f.data.color; ctx.lineWidth = 4; ctx.beginPath();
    history.forEach((sample, index) => {
      const x = 410 + index / denominator * 460;
      const y = 548 - sample[player + 1] / 100 * 82;
      index ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    if (history.length) ctx.stroke();
  });
}
