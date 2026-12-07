// puzzle.js — the puzzle chain itself: what happens when the player clicks a
// hotspot, or uses a selected inventory item on one. Every branch answers at
// once (a line, a sound, a state change) so the game never leaves the player
// waiting. Returns { sound, moved } for the caller to play and count.
import { LINES, keeperIdleLine } from './dialogue.js';
import { giveItem, takeItem, say } from './state.js';

function line(state, entry, nowMs) {
  say(state, entry.speaker, entry.zh, entry.en, nowMs);
  return { sound: 'click', moved: true };
}

// A hotspot was clicked with nothing (or the wrong thing) in hand.
export function clickHotspot(state, id, nowMs) {
  switch (id) {
    case 'chart': {
      if (!state.chartOpen) {
        state.chartOpen = true;
        state.lastHint = 'chart';
        return line(state, LINES.chartFirst, nowMs);
      }
      return line(state, state.hasKey ? LINES.chartAgain : LINES.chartFirst, nowMs);
    }
    case 'key': {
      if (state.chartOpen && !state.hasKey) {
        state.hasKey = true;
        giveItem(state, 'key');
        state.lastHint = 'key';
        say(state, LINES.keyTaken.speaker, LINES.keyTaken.zh, LINES.keyTaken.en, nowMs);
        return { sound: 'pickup', moved: true };
      }
      return { sound: 'thud', moved: false };
    }
    case 'drawer': {
      if (state.drawerOpen) {
        return line(state, state.hasMatches || state.hasLens ? LINES.drawerOpened : LINES.drawerEmpty, nowMs);
      }
      if (!state.hasKey) return line(state, LINES.drawerLockedNoKey, nowMs);
      return line(state, LINES.drawerLockedHasKey, nowMs);
    }
    case 'matches': {
      if (state.drawerOpen && !state.hasMatches) {
        state.hasMatches = true;
        giveItem(state, 'matches');
        state.lastHint = 'matches';
        say(state, LINES.matchesTaken.speaker, LINES.matchesTaken.zh, LINES.matchesTaken.en, nowMs);
        return { sound: 'pickup', moved: true };
      }
      return { sound: 'thud', moved: false };
    }
    case 'lens': {
      if (state.drawerOpen && !state.hasLens) {
        state.hasLens = true;
        giveItem(state, 'lens');
        state.lastHint = 'lens';
        say(state, LINES.lensTaken.speaker, LINES.lensTaken.zh, LINES.lensTaken.en, nowMs);
        return { sound: 'pickup', moved: true };
      }
      return { sound: 'thud', moved: false };
    }
    case 'lamp': {
      if (state.lampLit) return line(state, LINES.lampAlreadyLit, nowMs);
      if (!state.hasMatches) return line(state, LINES.lampDarkNoMatches, nowMs);
      return line(state, LINES.lampDarkHasMatches, nowMs);
    }
    case 'door': {
      if (state.won) return { sound: 'thud', moved: false };
      if (!state.hasLens) return line(state, LINES.doorNoLens, nowMs);
      return line(state, LINES.doorWithLens, nowMs);
    }
    case 'window': {
      return line(state, state.won || state.lampLit ? LINES.windowLit : LINES.windowDark, nowMs);
    }
    case 'keeper': {
      return line(state, keeperIdleLine(state), nowMs);
    }
    default:
      return { sound: 'thud', moved: false };
  }
}

// An inventory item, selected in the strip, was used on a hotspot.
export function useItemOn(state, itemId, hotspotId, nowMs) {
  // The key opens the drawer.
  if (itemId === 'key' && hotspotId === 'drawer' && !state.drawerOpen) {
    state.drawerOpen = true;
    takeItem(state, 'key');
    say(state, LINES.drawerOpened.speaker, LINES.drawerOpened.zh, LINES.drawerOpened.en, nowMs);
    return { sound: 'unlock', moved: true };
  }
  // Matches light the oil lamp.
  if (itemId === 'matches' && hotspotId === 'lamp' && !state.lampLit) {
    state.lampLit = true;
    takeItem(state, 'matches');
    state.lastHint = 'lamp';
    say(state, LINES.lampLit.speaker, LINES.lampLit.zh, LINES.lampLit.en, nowMs);
    return { sound: 'light', moved: true };
  }
  // The lens goes up the stair to the lamp room: the win.
  if (itemId === 'lens' && hotspotId === 'door' && !state.won) {
    state.won = true;
    state.screen = 'won';
    state.elapsedMs = nowMs - state.startedAt;
    takeItem(state, 'lens');
    return { sound: 'win', moved: true };
  }
  // Anything else: the keeper gently says it does not fit.
  return line(state, LINES.wrongUse, nowMs);
}

// The floor was clicked: the keeper walks there.
export function walkTo(state, x, nowMs) {
  state.keeperTargetX = Math.max(560, Math.min(1030, x));
  state.keeperFacing = state.keeperTargetX >= state.keeperX ? 1 : -1;
  state.keeperWalking = true;
  return line(state, LINES.walkTo, nowMs);
}
