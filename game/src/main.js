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
import { launchProjectile, updateProjectiles, drawProjectiles } from './projectiles.js';
import { spendEmberBreak, applyBreak } from './read-meter.js';
import { drawTitleScreen } from './screens.js';
import { startAudio, playSound } from './audio.js';

const canvas = document.querySelector('#arena'), ctx = canvas.getContext('2d');
const seed = Number(new URLSearchParams(location.search).get('seed')) || 1;
const random = seededRandom(seed);
const fighters = [createFighter(rosterPick(0), 410, 1), createFighter(rosterPick(2), 870, -1)];
const picks = [0, 2];
const keyboard = createKeyboard(), buffer = createInputBuffer(keyboard.controls);
const match = createMatch(), query = new URLSearchParams(location.search);
let frame = 0, acc = 0, last = performance.now(), hitStop = 0, flash = null;
let flashFrames = 0, training = false, shakeFrames = 0, shakeX = 0, shakeY = 0;
let projectiles = [];
const shot = query.get('shot');
let cpuMode = 'HUMAN';

window.addEventListener('keydown', event => {
  if (event.repeat) return;
  startAudio();
  if (event.code === 'F1') { training = !training; event.preventDefault(); }
  if (event.code === 'Escape') {
    match.screen = match.screen === 'title' ? 'select' : 'title';
    match.paused = false;
  }
  if (event.code === 'Enter') {
    if (match.screen === 'title') match.screen = 'select';
    else if (match.screen === 'select') {
      match.screen = 'fight'; match.round = 1; match.frame = 0; match.wins = [0, 0];
      match.banner = 'ROUND 1'; match.bannerFrames = 100;
      fighters.forEach((f, i) => { f.hp = 100; f.x = i ? 870 : 410; f.timer = 0; f.hitstun = 0; f.blockstun = 0; });
    } else match.paused = !match.paused;
    event.preventDefault();
  }
  if (event.code === 'KeyC' && (match.paused || match.screen === 'select')) {
    cpuMode = ['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'][
      (['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'].indexOf(cpuMode) + 1) % 4
    ];
  }
});
canvas.addEventListener('click', event => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * 1280;
  const y = (event.clientY - rect.top) / rect.height * 800;
  if (match.screen === 'title') { match.screen = 'select'; return; }
  if (match.screen !== 'select') return;
  if (y > 720) { cpuMode = ['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'][(['HUMAN', 'CPU EASY', 'CPU NORMAL', 'CPU HARD'].indexOf(cpuMode) + 1) % 4]; return; }
  const index = Math.max(0, Math.min(3, Math.floor((x - 30) / 307)));
  const player = y < 390 ? 0 : 1;
  picks[player] = index;
  fighters[player].data = rosterPick(index);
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
  if (match.screen === 'title' || match.screen === 'select') return;
  const controls = ['p1', 'p2'].map((player, i) => {
    if (i === 1 && cpuMode !== 'HUMAN') return cpuInput(fighters[1], fighters[0], cpuMode, frame);
    const f = fighters[i], held = keys.state[player];
    const axis = Number(held.right) - Number(held.left);
    const back = f.facing === 1 ? held.left : held.right;
    const attackName = ['throw', 'special', 'heavy', 'light'].find(a => buffer.take(player, a));
    const attack = attackName === 'special' && f.read >= 100 ? (spendEmberBreak(f), null)
      : attackName ? moveFor(held.down && attackName === 'light' ? 'low'
        : f.y < FIELD.floor - 5 && attackName === 'light' ? 'air' : attackName, f) : null;
    return { ...held, left: axis < 0, right: axis > 0, back, jump: held.up, attack };
  });
  for (let i = 0; i < 2; i++) updateFighter(fighters[i], controls[i], fighters[1 - i]);
  for (let i = 0; i < 2; i++) {
    if (fighters[i].move?.projectile && fighters[i].move.elapsed === fighters[i].move.startup && !fighters[i].projectileMade) {
      projectiles.push(launchProjectile(fighters[i], fighters[1 - i]));
      fighters[i].projectileMade = true;
    }
    if (!fighters[i].move) fighters[i].projectileMade = false;
    applyBreak(fighters[i], fighters[1 - i]);
  }
  projectiles = updateProjectiles(projectiles);
  let attacker = fighters[0], target = fighters[1];
  let result = applyCombat(attacker, target, resolveHit(attacker, target));
  if (!result) {
    attacker = fighters[1]; target = fighters[0];
    result = applyCombat(attacker, target, resolveHit(attacker, target));
  }
  if (result) {
    flash = { type: result.type, label: result.type === 'blocked' ? `BLOCKED −${Math.abs(result.advantage)}`
      : result.type === 'tech' ? 'THROW TECH!'
      : result.type === 'armored' ? 'ARMOR ABSORBED'
      : result.counter ? 'COUNTER HIT' : result.punish ? 'PUNISH!' : `−${result.damage}`,
    x: (fighters[0].x + fighters[1].x) / 2, y: target.y - 104, damage: result.damage, actor: attacker };
    flashFrames = 38; hitStop = result.stop;
    playSound(result.type === 'blocked' ? 'blocked' : attacker.lastMove?.damage > 12 ? 'heavy' : 'hit');
    if (result.type === 'hit' && attacker.lastMove?.damage > 12) shakeFrames = 8;
    if (shakeFrames > 0) { shakeX = (random() - .5) * 13; shakeY = (random() - .5) * 9; }
  }
  if (flashFrames > 0) flashFrames--; else flash = null;
  const previousScreen = match.screen;
  tickMatch(match, fighters);
  if (match.screen !== previousScreen) playSound(match.screen === 'report' || match.screen === 'round-end' ? 'ko' : 'round');
  if (shakeFrames > 0) shakeFrames--;
}
function paint() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== innerWidth * dpr || canvas.height !== innerHeight * dpr) {
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (shakeFrames > 0) ctx.translate(shakeX * shakeFrames / 8, shakeY * shakeFrames / 8);
  if (shot === 'select') drawSelect(ctx, innerWidth, innerHeight, frame);
  else if (match.screen === 'title') drawTitleScreen(ctx, innerWidth, innerHeight, frame);
  else if (match.screen === 'select') drawSelect(ctx, innerWidth, innerHeight, frame, picks, cpuMode);
  else {
    drawStage(ctx, innerWidth, innerHeight, frame);
    for (const fighter of fighters) drawFighter(ctx, fighter, frame);
    drawProjectiles(ctx, projectiles);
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
