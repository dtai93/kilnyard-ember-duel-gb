import { FIELD, STEP } from './config.js';
import { seededRandom } from './random.js';
import { rosterPick } from './fighter-roster.js';
import { drawStage } from './render-stage.js';
import { drawFighter } from './render-fighter.js';
import { createKeyboard } from './input-keyboard.js';
import { createInputBuffer } from './input-buffer.js';
import { createFighter, updateFighter } from './fighter-state.js';
import { moveFor } from './move-data.js';
import { resolveHit } from './hitbox-resolver.js';
import { applyCombat } from './combat-rules.js';
import { createMatch, tickMatch, nextRound } from './round-manager.js';
import { drawHud } from './hud.js';
import { stageShot } from './shots.js';
import { drawSelect } from './render-select.js';
import { drawEffects } from './render-effects.js';
import { cpuInput } from './cpu-opponent.js';

const canvas = document.querySelector('#arena'), ctx = canvas.getContext('2d');
const seed = Number(new URLSearchParams(location.search).get('seed')) || 1;
const random = seededRandom(seed);
const fighters = [createFighter(rosterPick(0), 410, 1), createFighter(rosterPick(2), 870, -1)];
const keyboard = createKeyboard(), buffer = createInputBuffer(keyboard.controls);
const match = createMatch(), query = new URLSearchParams(location.search);
let frame = 0, acc = 0, last = performance.now(), hitStop = 0, flash = null;
let flashFrames = 0, training = false;
const shot = query.get('shot');
let cpuMode = 'HUMAN';

window.addEventListener('keydown', event => {
  if (event.repeat) return;
  if (event.code === 'F1') { training = !training; event.preventDefault(); }
  if (event.code === 'Enter') { match.paused = !match.paused; event.preventDefault(); }
  if (event.code === 'KeyC' && match.paused) {
    cpuMode = ['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'][
      (['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'].indexOf(cpuMode) + 1) % 4
    ];
  }
});

function step() {
  if (match.paused) return;
  if (hitStop > 0) { hitStop--; return; }
  frame++; random();
  const keys = keyboard.frame(); buffer.update(keys.pressed);
  if (match.screen === 'round-end') {
    if (buffer.take('p1', 'light') || match.bannerFrames <= 0) nextRound(match, fighters);
    tickMatch(match, fighters); return;
  }
  if (match.screen === 'report') return;
  const controls = ['p1', 'p2'].map((player, i) => {
    if (i === 1 && cpuMode !== 'HUMAN') return cpuInput(fighters[1], fighters[0], cpuMode, frame);
    const f = fighters[i], held = keys.state[player];
    const axis = Number(held.right) - Number(held.left);
    const back = f.facing === 1 ? held.left : held.right;
    const attackName = ['throw', 'special', 'heavy', 'light'].find(a => buffer.take(player, a));
    const attack = attackName ? moveFor(held.down && attackName === 'light' ? 'low'
      : f.y < FIELD.floor - 5 && attackName === 'light' ? 'air' : attackName, f) : null;
    return { ...held, left: axis < 0, right: axis > 0, back, jump: held.up, attack };
  });
  for (let i = 0; i < 2; i++) updateFighter(fighters[i], controls[i], fighters[1 - i]);
  let target = fighters[1];
  let result = applyCombat(fighters[0], target, resolveHit(fighters[0], target));
  if (!result) {
    target = fighters[0];
    result = applyCombat(fighters[1], target, resolveHit(fighters[1], target));
  }
  if (result) {
    flash = { type: result.type, label: result.type === 'blocked' ? `BLOCKED −${Math.abs(result.advantage)}`
      : result.counter ? 'COUNTER HIT' : result.punish ? 'PUNISH!' : `−${result.damage}`,
    x: (fighters[0].x + fighters[1].x) / 2, y: target.y - 104, damage: result.damage };
    flashFrames = 38; hitStop = result.stop;
  }
  if (flashFrames > 0) flashFrames--; else flash = null;
  tickMatch(match, fighters);
}
function paint() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== innerWidth * dpr || canvas.height !== innerHeight * dpr) {
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (shot === 'select') drawSelect(ctx, innerWidth, innerHeight, frame);
  else {
    drawStage(ctx, innerWidth, innerHeight, frame);
    for (const fighter of fighters) drawFighter(ctx, fighter, frame);
    drawEffects(ctx, innerWidth, innerHeight, flash, fighters, training, flashFrames);
    drawHud(ctx, innerWidth, innerHeight, fighters, match, flash, training, cpuMode);
  }
}
function loop(now) {
  acc = Math.min(.25, acc + (now - last) / 1000); last = now;
  if (!shot) while (acc >= STEP) { step(); acc -= STEP; }
  paint(); requestAnimationFrame(loop);
}
if (shot) { stageShot(shot, fighters, match, step); training = shot === 'block'; }
requestAnimationFrame(loop);
