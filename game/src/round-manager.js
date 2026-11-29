import { ROUND_FRAMES } from './config.js';

export function createMatch() {
  return { round: 1, frame: 0, wins: [0, 0], screen: 'fight', banner: 'ROUND 1', bannerFrames: 100, winner: -1, history: [] };
}

export function tickMatch(match, fighters) {
  if (match.screen !== 'fight') {
    if (match.bannerFrames > 0) match.bannerFrames--;
    return;
  }
  match.frame++;
  if (match.frame % 30 === 0) match.history.push([match.round, fighters[0].hp, fighters[1].hp]);
  if (fighters[0].hp <= 0 || fighters[1].hp <= 0 || match.frame >= ROUND_FRAMES) {
    const winner = fighters[0].hp === fighters[1].hp ? 0
      : fighters[0].hp <= 0 ? 1 : fighters[1].hp <= 0 ? 0
      : fighters[0].hp > fighters[1].hp ? 0 : 1;
    match.wins[winner]++;
    match.winner = winner;
    match.screen = match.wins[winner] >= 2 ? 'report' : 'round-end';
    match.banner = match.screen === 'report' ? `${fighters[winner].data.name} WINS ${match.wins[0]}-${match.wins[1]}` : 'K.O.';
    match.bannerFrames = 220;
    return;
  }
  if (match.bannerFrames > 0) match.bannerFrames--;
}

export function nextRound(match, fighters) {
  match.round++; match.frame = 0; match.screen = 'fight';
  match.history.push([match.round, 100, 100]);
  match.banner = `ROUND ${match.round}`; match.bannerFrames = 100;
  for (const fighter of fighters) {
    fighter.hp = 100; fighter.x = fighter === fighters[0] ? 390 : 890;
    fighter.y = 650; fighter.timer = 0; fighter.hitstun = 0; fighter.blockstun = 0;
  }
}
