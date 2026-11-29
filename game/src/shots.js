import { rosterPick } from './fighter-roster.js';
import { nextRound } from './round-manager.js';

function key(code, down) {
  window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code, bubbles: true }));
}

export function stageShot(name, fighters, match, step) {
  if (!['cover', 'block', 'ko', 'select'].includes(name)) return false;
  const picks = name === 'block' ? [1, 3] : name === 'ko' ? [2, 3] : [0, 2];
  for (let i = 0; i < 2; i++) fighters[i].data = rosterPick(picks[i]);
  fighters[0].x = name === 'block' ? 560 : 535;
  fighters[1].x = name === 'block' ? 690 : name === 'ko' ? 650 : 735;
  fighters[0].facing = 1; fighters[1].facing = -1;
  match.frame = name === 'cover' ? 1380 : name === 'ko' ? 3500 : 600;
  match.round = name === 'cover' ? 2 : name === 'ko' ? 3 : 1;
  match.wins = name === 'cover' ? [1, 0] : name === 'ko' ? [1, 1] : [0, 0];
  match.history = name === 'ko'
    ? [[1, 100, 100], [1, 84, 92], [1, 61, 75], [2, 100, 100], [2, 78, 64], [2, 46, 31], [3, 100, 100], [3, 64, 5]]
    : [[1, 100, 100], [1, 88, 91], [1, 82, 71]];
  match.banner = name === 'cover' ? 'ROUND 2 · FIGHT' : name === 'ko' ? 'ROUND 3 · FINAL' : 'FIGHT';
  match.bannerFrames = 0; match.screen = 'fight';
  if (name === 'cover') {
    fighters[0].hp = 82; fighters[1].hp = 71; fighters[0].combo = 2; fighters[0].comboDamage = 14;
    key('ArrowUp', true); step(); key('ArrowUp', false);
    key('KeyG', true); step(); key('KeyG', false);
    key('KeyK', true);
  } else if (name === 'block') {
    fighters[0].hp = 86; fighters[1].hp = 74;
    key('ArrowRight', true); key('KeyG', true);
  } else if (name === 'ko') {
    fighters[0].hp = 64; fighters[1].hp = 5;
    key('KeyH', true);
  } else return true;
  for (let i = 0; i < 13; i++) step();
  key('ArrowRight', false); key('KeyL', false); key('KeyG', false);
  key('KeyK', false); key('KeyH', false);
  if (name === 'ko' && fighters[1].hp <= 0) {
    match.screen = 'report'; match.banner = 'MIRA WINS 2-1'; match.bannerFrames = 220;
  }
  if (name === 'block') fighters[1].state = 'block-high';
  return true;
}
