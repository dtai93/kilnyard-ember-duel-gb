export const MOVES = Object.freeze({
  light: { name: 'QUICK TAP', startup: 4, active: 3, recovery: 10, damage: 6, hitstun: 15, blockstun: 8, reach: 1.15, height: 'high' },
  heavy: { name: 'KILN SWEEP', startup: 9, active: 4, recovery: 21, damage: 14, hitstun: 27, blockstun: 15, reach: 1.6, height: 'high' },
  low: { name: 'CLAY CUT', startup: 7, active: 3, recovery: 17, damage: 8, hitstun: 19, blockstun: 10, reach: 1.35, height: 'low' },
  air: { name: 'EMBER DROP', startup: 5, active: 5, recovery: 16, damage: 10, hitstun: 22, blockstun: 13, reach: 1.45, height: 'high' },
  special: { name: 'FURNACE FLARE', startup: 12, active: 5, recovery: 25, damage: 17, hitstun: 31, blockstun: 18, reach: 2, height: 'high' },
  throw: { name: 'POTTER’S GRIP', startup: 5, active: 2, recovery: 24, damage: 12, hitstun: 30, blockstun: 0, reach: .85, height: 'throw' },
});

export function moveFor(action, fighter) {
  const base = MOVES[action] ?? MOVES.light;
  const scale = fighter.data.power / 7;
  return { ...base, reach: base.reach * fighter.data.reach / 1.6, damage: Math.round(base.damage * scale), name: action === 'special' ? fighter.data.role + ' ART' : base.name };
}
