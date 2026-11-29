export function launchProjectile(fighter, target) {
  const direction = fighter.facing;
  return {
    x: fighter.x + direction * 38,
    y: fighter.y - 112,
    vx: direction * 8,
    owner: fighter,
    target,
    damage: Math.max(8, fighter.move.damage - 3),
    life: 80,
    color: fighter.data.color,
  };
}

export function updateProjectiles(projectiles) {
  for (const shot of projectiles) {
    shot.x += shot.vx;
    shot.life--;
    if (shot.life > 0 && Math.abs(shot.x - shot.target.x) < 34 && Math.abs(shot.y - (shot.target.y - 90)) < 70) {
      shot.target.hp = Math.max(0, shot.target.hp - shot.damage);
      shot.target.hitstun = 20;
      shot.target.state = 'hitstun';
      shot.target.vx = Math.sign(shot.vx) * 5;
      shot.owner.attacksLanded++;
      shot.owner.damageDealt += shot.damage;
      shot.owner.combo++;
      shot.owner.comboDamage += shot.damage;
      shot.owner.maxCombo = Math.max(shot.owner.maxCombo, shot.owner.combo);
      shot.life = 0;
      shot.hit = true;
    }
  }
  return projectiles.filter(shot => shot.life > 0);
}

export function drawProjectiles(ctx, projectiles) {
  for (const shot of projectiles) {
    ctx.save();
    ctx.shadowColor = shot.color;
    ctx.shadowBlur = 24;
    ctx.fillStyle = shot.color;
    ctx.beginPath();
    ctx.ellipse(shot.x, shot.y, 22, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
