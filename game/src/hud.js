import { drawFrameDataStrip } from './frame-data-strip.js';
import { drawFightReport } from './fight-report.js';
import { drawTrainingOverlay } from './training-overlay.js';

const plate = (ctx, x, y, w, h, color = '#111a2be8') => {
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = '#e9c88c88'; ctx.lineWidth = 2; ctx.stroke();
};

function bar(ctx, x, y, w, h, pct, color, trail = pct) {
  ctx.fillStyle = '#301e2b'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#d84d4d'; ctx.fillRect(x, y, w * trail, h);
  ctx.fillStyle = color; ctx.fillRect(x, y, w * pct, h);
}
export function drawHud(ctx, w, h, fighters, match, event, training = false, cpuMode = 'HUMAN') {
  const sx = w / 1280, sy = h / 800; ctx.save(); ctx.scale(sx, sy);
  for (let i = 0; i < 2; i++) {
    const f = fighters[i], x = i ? 700 : 42;
    plate(ctx, x, 20, 538, 114, '#101a2bee');
    ctx.fillStyle = f.data.color; ctx.fillRect(x + 13, 30, 8, 39);
    ctx.fillStyle = '#f5e8cf'; ctx.font = 'bold 27px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`${i ? `P2 · ${cpuMode}` : 'P1'}  ${f.data.name}`, x + 31, 57);
    ctx.textAlign = i ? 'right' : 'left'; ctx.font = 'bold 19px system-ui';
    ctx.fillText(`${Math.ceil(f.hp)}%`, i ? x + 522 : x + 515, 57);
    bar(ctx, x + 14, 70, 510, 17, f.hp / 100, f.data.color, Math.min(1, f.hp / 100 + .09));
    ctx.fillStyle = '#f8ce72'; ctx.font = 'bold 13px system-ui'; ctx.textAlign = 'left';
    ctx.fillText(`READ ${Math.floor(f.read)}  ${'◆'.repeat(match.wins[i])}${'◇'.repeat(Math.max(0, 2 - match.wins[i]))}`, x + 14, 108);
    plate(ctx, x + 9, 142, 520, 47, '#101a2be8');
    drawFrameDataStrip(ctx, f, x + 20, 162, 154);
    bar(ctx, x + 350, 169, 155, 10, f.read / 100, '#ffd36e');
  }
  plate(ctx, 582, 20, 116, 73); ctx.fillStyle = '#ffe3a2'; ctx.textAlign = 'center';
  ctx.font = 'bold 17px system-ui'; ctx.fillText(`ROUND ${match.round}`, 640, 45);
  ctx.font = 'bold 32px system-ui'; ctx.fillText(String(Math.ceil((3600 - match.frame) / 60)).padStart(2, '0'), 640, 79);
  if (event) {
    plate(ctx, 455, 205, 370, 48, '#302034ee'); ctx.fillStyle = event.type === 'blocked' ? '#93d9ff' : '#ffbd64';
    ctx.font = 'bold 25px system-ui'; ctx.fillText(event.label, 640, 237);
  }
  if (match.paused) {
    plate(ctx, 420, 204, 440, 54, '#111a2bf2'); ctx.fillStyle = '#ffe4a8';
    ctx.font = 'bold 24px system-ui'; ctx.fillText(`PAUSED  ·  C: ${cpuMode}`, 640, 239);
  }
  if (fighters.some(f => f.combo > 1)) {
    const f = fighters.find(f => f.combo > 1); plate(ctx, 856, 205, 370, 58, '#151c2dea');
    ctx.fillStyle = '#ffe08b'; ctx.font = 'bold 26px system-ui';
    ctx.fillText(`${f.combo} HITS · ${f.comboDamage} DMG`, 1041, 242);
  }
  if (match.bannerFrames > 0) {
    if (match.screen === 'report' || fighters.some(f => f.hp <= 0)) {
      plate(ctx, 565, 205, 150, 34, '#7b2725ed'); ctx.fillStyle = '#fff0d3';
      ctx.font = '900 21px system-ui'; ctx.fillText('K.O.', 640, 229);
    }
    plate(ctx, 435, 244, 410, 74, '#171b2af0'); ctx.fillStyle = '#ffe7b0';
    ctx.font = '900 38px system-ui'; ctx.fillText(match.banner, 640, 292);
  }
  plate(ctx, 160, 742, 960, 42, '#101723df'); ctx.fillStyle = '#f4e3c3';
  ctx.font = 'bold 15px system-ui'; ctx.fillText('P1  A/D MOVE · W JUMP · S LOW · F LIGHT · G HEAVY · H ART · R THROW      P2  ←/→ · ↑ · ↓ · K/L · ; · P', 640, 769);
  if (training) drawTrainingOverlay(ctx, fighters);
  if (match.screen === 'report') drawFightReport(ctx, fighters, match);
  ctx.restore();
}
