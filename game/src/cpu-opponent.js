import { moveFor } from './move-data.js';

export function cpuInput(fighter, opponent, mode, frame) {
  const gap = Math.abs(fighter.x - opponent.x);
  const difficulty = mode === 'CPU HARD' ? 2 : mode === 'CPU NORMAL' ? 1 : 0;
  const reactEvery = [10, 5, 2][difficulty];
  const threat = opponent.move && opponent.move.elapsed >= opponent.move.startup
    && opponent.move.elapsed < opponent.move.startup + opponent.move.active
    && gap < opponent.move.reach * 112 + 40;
  const input = { left: false, right: false, up: false, down: false, back: false, jump: false, attack: null };
  const oftenLow = opponent.lastMove?.height === 'low' && (opponent.lowCount || 0) >= 2;
  if (difficulty === 2 && opponent.y < 650 && gap < 240 && frame % reactEvery === 0) {
    input.attack = moveFor('heavy', fighter);
  } else if (threat && frame % reactEvery === 0) {
    input.back = true; input.down = opponent.move.height === 'low';
  } else if (difficulty === 2 && oftenLow && frame % 3 === 0) {
    input.back = true; input.down = true;
  } else if (gap > fighter.data.reach * 112 * .85) {
    input[fighter.x < opponent.x ? 'right' : 'left'] = true;
  } else if (frame % (difficulty === 2 ? 30 : difficulty === 1 ? 48 : 78) === 0) {
    input.attack = moveFor(gap < 100 ? 'light' : difficulty === 0 ? 'light' : 'heavy', fighter);
  }
  return input;
}
