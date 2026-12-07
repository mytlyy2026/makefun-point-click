// state.js — the whole game state in one plain object, plus the small helpers
// that change it. Nothing here touches the canvas; rendering reads it.
import { mulberry32 } from './random.js';

export function createState(seed) {
  return {
    seed,
    screen: 'title', // 'title' | 'play' | 'won'
    startedAt: 0, // ms timestamp of the first click on the title screen
    elapsedMs: 0, // play time, frozen when the game is won
    steps: 0, // counted clicks that did something
    // The puzzle chain, in order: chart -> key -> drawer -> matches + lens -> lamp -> door.
    chartOpen: false,
    hasKey: false,
    drawerOpen: false,
    hasMatches: false,
    hasLens: false,
    lampLit: false,
    won: false,
    // Inventory: item ids in the order they were picked up.
    inventory: [],
    selected: null, // the item id currently picked up in the hand, or null
    // The keeper's walk: he strolls to wherever the floor was clicked.
    keeperX: 660,
    keeperTargetX: 660,
    keeperFacing: 1, // 1 = right, -1 = left
    keeperWalking: false,
    // Dialogue: one line at a time, {speaker, zh, en, until}.
    dialogue: null,
    // The last hint the game showed, so the keeper can repeat it.
    lastHint: 'intro',
    // Seeded decoration: stars, waves and dust motes, fixed per seed.
    rng: mulberry32(seed),
    stars: [],
    waves: [],
    motes: [],
  };
}

// Fill the seeded decoration lists once, at the start of a run.
export function seedScenery(state) {
  const rng = state.rng;
  state.stars = [];
  for (let i = 0; i < 90; i++) {
    state.stars.push({
      x: 648 + rng() * 324,
      y: 104 + rng() * 180,
      r: 0.6 + rng() * 1.5,
      tw: rng() * Math.PI * 2,
    });
  }
  state.waves = [];
  for (let i = 0; i < 7; i++) {
    state.waves.push({ x: 648 + rng() * 320, y: 330 + rng() * 84, len: 26 + rng() * 44, ph: rng() * Math.PI * 2 });
  }
  state.motes = [];
  for (let i = 0; i < 26; i++) {
    state.motes.push({ x: rng() * 1280, y: 120 + rng() * 520, r: 1 + rng() * 2.2, sp: 0.12 + rng() * 0.3, ph: rng() * Math.PI * 2 });
  }
}

// Put an item in the inventory, unless it is already there.
export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

// Take an item out of the inventory (used up, or fitted somewhere).
export function takeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

// Show a dialogue line. `until` is a game-clock time in ms; the render loop
// clears the line when the clock passes it.
export function say(state, speaker, zh, en, nowMs, holdMs = 9000) {
  state.dialogue = { speaker, zh, en, until: nowMs + holdMs };
}

export function clearDialogue(state) {
  state.dialogue = null;
}

// Reset for a fresh run, keeping the same seed so the night looks the same.
export function resetState(state, nowMs) {
  const fresh = createState(state.seed);
  seedScenery(fresh);
  fresh.screen = 'play';
  fresh.startedAt = nowMs;
  Object.keys(fresh).forEach((k) => {
    state[k] = fresh[k];
  });
}
