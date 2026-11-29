export function applyCombat(attacker, defender, hit) {
  if (!hit) return null;
  const { move, guarding, counter, punish } = hit;
  if (guarding && move.height !== 'throw') {
    const chip = Math.max(1, Math.round(move.damage * .08));
    defender.hp = Math.max(1, defender.hp - chip);
    defender.blockstun = move.blockstun;
    defender.read = Math.min(100, defender.read + 18);
    defender.x -= defender.facing * 8;
    return { type: 'blocked', damage: chip, advantage: -6, stop: 3 };
  }
  const damage = Math.max(1, Math.round(move.damage * (counter ? 1.2 : 1)));
  defender.hp = Math.max(0, defender.hp - damage);
  defender.hitstun = move.hitstun + (counter ? 2 : 0);
  defender.vx = attacker.facing * (move.reach > 1.6 ? 8 : 5);
  defender.state = 'hitstun';
  attacker.combo++; attacker.comboDamage += damage;
  if (punish) attacker.read = Math.min(100, attacker.read + 24);
  return { type: 'hit', damage, counter, punish, stop: move.damage > 12 ? 7 : 4 };
}
