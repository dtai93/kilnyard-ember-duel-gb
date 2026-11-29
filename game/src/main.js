import { FIELD, STEP } from './config.js';
import { seededRandom } from './random.js';
import { rosterPick } from './fighter-roster.js';
import { drawStage } from './render-stage.js';
import { drawFighter } from './render-fighter.js';

const canvas = document.querySelector('#arena'), ctx = canvas.getContext('2d');
const seed = Number(new URLSearchParams(location.search).get('seed')) || 1;
const random = seededRandom(seed);
const actors = [
  { x: 410, y: FIELD.floor, facing: 1, data: rosterPick(0), pose: 'idle' },
  { x: 870, y: FIELD.floor, facing: -1, data: rosterPick(2), pose: 'idle' },
];
let frame = 0, acc = 0, last = performance.now();

function step() {
  frame++;
  actors[0].facing = actors[0].x < actors[1].x ? 1 : -1;
  actors[1].facing = -actors[0].facing;
  random();
}
function paint() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== innerWidth * dpr || canvas.height !== innerHeight * dpr) {
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawStage(ctx, innerWidth, innerHeight, frame);
  for (const actor of actors) drawFighter(ctx, actor, frame);
}
function loop(now) {
  acc = Math.min(.25, acc + (now - last) / 1000); last = now;
  while (acc >= STEP) { step(); acc -= STEP; }
  paint(); requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
