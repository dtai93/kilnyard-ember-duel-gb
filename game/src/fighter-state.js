import { FIELD, clamp } from './config.js';

export function createFighter(data, x, facing) {
  return { data, x, y: FIELD.floor, vx: 0, vy: 0, facing, hp: 100, wins: 0, state: 'idle', timer: 0, move: null, hitstun: 0, blockstun: 0, combo: 0, comboDamage: 0, lastMove: null, read: 0, armor: 0, throwTech: 0, attacksLanded: 0, blocks: 0, punishes: 0, throws: 0, damageDealt: 0, maxCombo: 0, lowCount: 0 };
}

export function beginMove(fighter, move) {
  if (fighter.timer > 0 || fighter.hitstun > 0 || fighter.blockstun > 0) return false;
  fighter.move = { ...move, elapsed: 0 }; fighter.lastMove = move; fighter.hitMove = false; fighter.state = 'attack';
  fighter.timer = move.startup + move.active + move.recovery;
  fighter.armor = move.armor ? 1 : 0;
  fighter.lowCount = move.height === 'low' ? fighter.lowCount + 1 : 0;
  if (move.commandGrab) fighter.state = 'command-grab';
  return true;
}

export function updateFighter(fighter, input, opponent) {
  const grounded = fighter.y >= FIELD.floor;
  fighter.facing = fighter.x < opponent.x ? 1 : -1;
  if (fighter.hitstun > 0) {
    fighter.hitstun--; fighter.state = fighter.hitstun ? 'hitstun' : 'idle';
    fighter.x = clamp(fighter.x + fighter.vx, 95, FIELD.width - 95); fighter.vx *= .84;
  } else if (fighter.blockstun > 0) {
    fighter.blockstun--; fighter.state = 'blockstun';
  } else {
    const axis = Number(input.right) - Number(input.left);
    if (fighter.timer > 0) {
      fighter.timer--; fighter.move.elapsed++; if (!fighter.timer) { fighter.state = 'idle'; fighter.move = null; }
    } else if (input.attack) beginMove(fighter, input.attack);
    else if (!grounded) fighter.state = 'air';
    else if (input.jump) { fighter.vy = -13; fighter.state = 'air'; }
    else if (input.down) fighter.state = input.back ? 'block-low' : 'crouch';
    else if (input.back) fighter.state = 'block-high';
    else if (axis) { fighter.state = 'walk'; fighter.x += axis * fighter.data.speed * 1.65; }
    else fighter.state = 'idle';
  }
  if (!grounded || fighter.vy < 0) {
    fighter.y += fighter.vy; fighter.vy += .58;
    if (fighter.y >= FIELD.floor) { fighter.y = FIELD.floor; fighter.vy = 0; }
  }
  fighter.x = clamp(fighter.x, 100, FIELD.width - 100);
  if (fighter.throwTech > 0) fighter.throwTech--;
}
