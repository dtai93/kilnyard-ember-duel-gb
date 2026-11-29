export function resolveHit(attacker, defender) {
  const move = attacker.move;
  if (!move || attacker.hitMove || move.elapsed < move.startup || move.elapsed >= move.startup + move.active) return null;
  const gap = Math.abs(attacker.x - defender.x);
  const inRange = gap <= move.reach * 112 && gap > 24;
  if (!inRange || (defender.state === 'crouch' && move.height === 'high')) return null;
  attacker.hitMove = true;
  const guarding = defender.state === 'block-high' && move.height !== 'low'
    || defender.state === 'block-low' && move.height === 'low';
  return { move, guarding, counter: defender.state === 'attack', punish: defender.timer === 0 && defender.lastMove?.recovery > 0 };
}
