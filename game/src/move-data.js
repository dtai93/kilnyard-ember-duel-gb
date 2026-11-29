export const MOVES = Object.freeze({
  light: { name: 'QUICK TAP', startup: 4, active: 3, recovery: 10, damage: 6, hitstun: 15, blockstun: 8, reach: 1.15, height: 'high' },
  heavy: { name: 'KILN SWEEP', startup: 9, active: 4, recovery: 21, damage: 14, hitstun: 27, blockstun: 15, reach: 1.6, height: 'high' },
  low: { name: 'CLAY CUT', startup: 7, active: 3, recovery: 17, damage: 8, hitstun: 19, blockstun: 10, reach: 1.35, height: 'low' },
  air: { name: 'EMBER DROP', startup: 5, active: 5, recovery: 16, damage: 10, hitstun: 22, blockstun: 13, reach: 1.45, height: 'high' },
  special: { name: 'CRAFT ART', startup: 12, active: 5, recovery: 25, damage: 17, hitstun: 31, blockstun: 18, reach: 2, height: 'high' },
  throw: { name: 'POTTER’S GRIP', startup: 5, active: 2, recovery: 24, damage: 12, hitstun: 30, blockstun: 0, reach: .85, height: 'throw' },
  tech: { name: 'THROW TECH', startup: 0, active: 1, recovery: 8, damage: 0, hitstun: 0, blockstun: 0, reach: 0, height: 'throw' },
  break: { name: 'EMBER BREAK', startup: 1, active: 3, recovery: 35, damage: 0, hitstun: 0, blockstun: 0, reach: 1.8, height: 'burst' },
});

const profiles = {
  vesna: { light: [1, 1, 0], heavy: [1.32, 1.25, 1.2], special: [1.7, 1.1, 1.15] },
  ogg: { light: [.88, .75, .8], heavy: [1.05, 1.15, 1.08], special: [.9, 1, 1] },
  mira: { light: [1.1, .9, .92], heavy: [1.12, 1, 1], special: [1.25, 1, 1] },
  tambo: { light: [.9, 1.15, 1.1], heavy: [1.1, 1.3, 1.3], special: [.82, 1.25, 1.4] },
};

export function moveFor(action, fighter) {
  const base = MOVES[action] || MOVES.light;
  const [reachScale, startupScale, recoveryScale] = profiles[fighter.data.id]?.[action] || [1, 1, 1];
  const reach = Math.min(fighter.data.reach, base.reach * fighter.data.reach / 1.6 * reachScale);
  const damage = Math.round(base.damage * fighter.data.power / 7);
  return {
    ...base,
    name: action === 'special' ? `${fighter.data.name} ${fighter.data.role} ART` : base.name,
    reach, damage,
    startup: Math.max(1, Math.round(base.startup * startupScale)),
    recovery: Math.max(1, Math.round(base.recovery * recoveryScale)),
    projectile: action === 'special' && fighter.data.id === 'mira',
    armor: action === 'heavy' && fighter.data.id === 'ogg',
    commandGrab: action === 'special' && fighter.data.id === 'tambo',
  };
}
