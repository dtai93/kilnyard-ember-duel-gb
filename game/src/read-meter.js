import { moveFor } from './move-data.js';

export function grantRead(fighter, amount) {
  fighter.read = Math.min(100, fighter.read + amount);
}

export function spendEmberBreak(fighter) {
  if (fighter.read < 100 || fighter.timer > 0 || fighter.hitstun > 0) return false;
  fighter.read = 0;
  fighter.move = { ...moveFor('break', fighter), elapsed: 0 };
  fighter.lastMove = fighter.move;
  fighter.hitMove = false;
  fighter.state = 'burst';
  fighter.timer = fighter.move.startup + fighter.move.active + fighter.move.recovery;
  return true;
}

export function applyBreak(fighter, opponent) {
  if (fighter.move?.height !== 'burst' || fighter.move.hitMove) return false;
  const active = fighter.move.elapsed >= fighter.move.startup
    && fighter.move.elapsed < fighter.move.startup + fighter.move.active;
  if (!active || Math.abs(fighter.x - opponent.x) > fighter.move.reach * 112) return false;
  fighter.move.hitMove = true;
  opponent.vx = fighter.facing * 12;
  opponent.hitstun = 14;
  opponent.state = 'hitstun';
  opponent.x += fighter.facing * 24;
  return true;
}
