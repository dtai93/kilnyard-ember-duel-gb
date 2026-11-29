export function resolveHit(attacker, defender) {
  const move = attacker.move;
  if (!move || attacker.hitMove || move.elapsed < move.startup || move.elapsed >= move.startup + move.active) return null;
  const gap = Math.abs(attacker.x - defender.x);
  const inRange = gap <= move.reach * 112 && gap > 24;
  if (!inRange || (defender.state === 'crouch' && move.height === 'high')) return null;
  if ((move.height === 'throw' || move.commandGrab) && defender.state === 'attack') return null;
  attacker.hitMove = true;
  const defenderThrow = defender.move?.height === 'throw'
    && defender.move.elapsed >= defender.move.startup
    && defender.move.elapsed < defender.move.startup + defender.move.active;
  if ((move.height === 'throw' || move.commandGrab) && defenderThrow) {
    attacker.throwTech = 8; defender.throwTech = 8;
    attacker.read = Math.min(100, attacker.read + 24);
    defender.read = Math.min(100, defender.read + 24);
    defender.hitMove = true;
    return { move, tech: true };
  }
  const guarding = defender.state === 'block-high' && move.height !== 'low'
    || defender.state === 'block-low' && move.height === 'low';
  if (move.commandGrab) return { move, guarding: false, grab: true };
  return { move, guarding, counter: defender.state === 'attack', punish: defender.timer === 0 && defender.lastMove?.recovery > 0 };
}
