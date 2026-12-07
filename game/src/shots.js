// shots.js — deterministic states for the screenshots, driven by the URL:
//   ?shot=start|play|puzzle|end&seed=1
// Each shot puts the game in one exact, repeatable moment, so two captures of
// the same shot are byte-identical. Nothing here is random beyond the seed.
import { INTRO, LINES } from './dialogue.js';
import { giveItem, say } from './state.js';

// The fixed game-clock time every shot renders at, so lamp flicker, the
// keeper's idle sway and the sweeping beam never vary between captures.
export const SHOT_TIME_MS = 42000;

export function applyShot(state, name, nowMs) {
  state.screen = 'play';
  state.startedAt = nowMs - 120000;
  switch (name) {
    case 'start': {
      // Cover: an in-progress frame, not the title card. The dialogue bar
      // shows the INTRO line, the strip already holds matches + lens, and
      // every active hotspot is ringed and labelled (shotAllHotspots); the
      // only title is the slim banner strip at the top.
      state.hasMatches = true;
      state.hasLens = true;
      giveItem(state, 'matches');
      giveItem(state, 'lens');
      say(state, INTRO.speaker, INTRO.zh, INTRO.en, nowMs, 600000);
      state.shotAllHotspots = true;
      state.shotBanner = true;
      state.steps = 2;
      break;
    }
    case 'play': {
      // Mid-game: the drawer is open, matches and lens are in the strip,
      // and the keeper has just spoken about the lens.
      state.chartOpen = true;
      state.hasKey = true;
      state.drawerOpen = true;
      state.hasMatches = true;
      state.hasLens = true;
      giveItem(state, 'matches');
      giveItem(state, 'lens');
      say(state, LINES.lensTaken.speaker, LINES.lensTaken.zh, LINES.lensTaken.en, nowMs, 600000);
      state.shotAllHotspots = true;
      state.steps = 6;
      break;
    }
    case 'puzzle': {
      // The decisive moment: the lens is selected in the hand, the stair
      // door glows, and the keeper urges the player up to the lamp room.
      state.chartOpen = true;
      state.hasKey = true;
      state.drawerOpen = true;
      state.hasMatches = true;
      state.hasLens = true;
      giveItem(state, 'matches');
      giveItem(state, 'lens');
      state.selected = 'lens';
      state.shotHover = 'door';
      say(state, LINES.doorWithLens.speaker, LINES.doorWithLens.zh, LINES.doorWithLens.en, nowMs, 600000);
      state.shotAllHotspots = true;
      state.steps = 9;
      break;
    }
    case 'end': {
      // Dawn: the tower is lit, the beam sweeps, the win card is up.
      state.chartOpen = true;
      state.drawerOpen = true;
      state.hasKey = true;
      state.hasMatches = true;
      state.hasLens = true;
      state.lampLit = true;
      state.won = true;
      state.screen = 'won';
      state.elapsedMs = 187000;
      state.steps = 14;
      // The keeper stands to the right of the win card, watching the sea.
      state.keeperX = 1010;
      state.keeperTargetX = 1010;
      break;
    }
    default:
      break;
  }
}
