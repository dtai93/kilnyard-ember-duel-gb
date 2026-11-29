export function applyCombat(attacker, defender, hit) {
  if (!hit) return null;
  const { move, guarding, counter, punish, tech, grab } = hit;
  if (tech) return { type: 'tech', damage: 0, advantage: 0, stop: 2 };
  if (guarding && move.height !== 'throw') {
    const chip = Math.max(1, Math.round(move.damage * .08));
    defender.hp = Math.max(1, defender.hp - chip);
    defender.blockstun = move.blockstun;
    defender.read = Math.min(100, defender.read + 18);
    defender.blocks++;
    defender.x -= defender.facing * 8;
    return { type: 'blocked', damage: chip, advantage: -6, stop: 3 };
  }
  if (defender.armor > 0) {
    defender.armor--;
    defender.x -= defender.facing * 12;
    return { type: 'armored', damage: 0, advantage: 0, stop: 2 };
  }
  const damage = Math.max(1, Math.round(move.damage * (counter ? 1.2 : 1)));
  defender.hp = Math.max(0, defender.hp - damage);
  defender.hitstun = move.hitstun + (counter ? 2 : 0);
  defender.vx = attacker.facing * (move.reach > 1.6 ? 8 : 5);
  defender.state = 'hitstun';
  if (grab) { defender.hitstun += 8; defender.x = attacker.x + attacker.facing * 46; attacker.throws++; }
  attacker.combo++; attacker.comboDamage += damage;
  attacker.attacksLanded++; attacker.damageDealt += damage;
  attacker.maxCombo = Math.max(attacker.maxCombo, attacker.combo);
  if (punish) { attacker.read = Math.min(100, attacker.read + 24); attacker.punishes++; }
  return { type: 'hit', damage, counter, punish, stop: (move.damage > 12 ? 7 : 4) + (counter ? 2 : 0) };
}
