export const ROSTER = [
  { id: 'vesna', name: 'VESNA', role: 'GLASSBLOWER', color: '#34d7c6', shade: '#e8fff3', accent: '#16867d', reach: 2.1, speed: 3.6, power: 6, recovery: 8, shape: 'staff' },
  { id: 'ogg', name: 'OGG', role: 'STOKER', color: '#ff914d', shade: '#40252b', accent: '#ffd36e', reach: 1.2, speed: 5.2, power: 9, recovery: 4, shape: 'broad' },
  { id: 'mira', name: 'MIRA', role: 'GLAZE PAINTER', color: '#bb84ff', shade: '#ffe2a8', accent: '#7044b4', reach: 1.6, speed: 4.5, power: 7, recovery: 6, shape: 'scarf' },
  { id: 'tambo', name: 'TAMBO', role: 'CLAY PORTER', color: '#a9bd65', shade: '#713f36', accent: '#db8e59', reach: 1.5, speed: 2.8, power: 10, recovery: 9, shape: 'slab' },
];

export function rosterPick(index) {
  return ROSTER[((index % ROSTER.length) + ROSTER.length) % ROSTER.length];
}
