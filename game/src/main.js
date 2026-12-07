// main.js — the lighthouse keeper game, wired together: the canvas, the game
// loop, clicks and keys, and the shot hooks the screenshots use.
// Play it: open index.html, click to begin, then click the cottage.
import { VIEW_W, VIEW_H, HOTSPOTS, ITEMS, activeHotspots } from './config.js';
import { SoundBoard } from './audio.js';
import { createState, seedScenery, say, clearDialogue, resetState } from './state.js';
import { INTRO } from './dialogue.js';
import { clickHotspot, useItemOn, walkTo } from './puzzle.js';
import { drawScene, drawHotspotRing } from './world.js';
import { drawInventory, slotRects } from './inventory.js';
import { drawDialogue, drawTitle, drawWin, drawHint, drawShotBanner } from './ui.js';
import { attachInput, toScene, hotspotAt, slotAt, isFloor, cursorFor } from './input.js';
import { applyShot, SHOT_TIME_MS } from './shots.js';
import { seedFromString } from './random.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const seedParam = params.get('seed') ?? '1';
const shotParam = params.get('shot');
const seed = /^\d+$/.test(seedParam) ? Number(seedParam) : seedFromString(seedParam);
const isShot = shotParam !== null;

const sound = new SoundBoard();
const state = createState(seed);
seedScenery(state);
if (isShot) applyShot(state, shotParam, SHOT_TIME_MS);
const epoch = performance.now();

// The game clock: frozen in shot mode so every capture renders the same frame.
function nowMs() {
  return isShot ? SHOT_TIME_MS : performance.now() - epoch;
}

let hoverId = null;
let hoverSlotId = null;
let lastStatusText = '';

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function playSound(name) {
  sound.ensure();
  if (name === 'click') sound.click();
  else if (name === 'pickup') sound.pickup();
  else if (name === 'unlock') sound.unlock();
  else if (name === 'light') sound.light();
  else if (name === 'win') sound.win();
  else if (name === 'thud') sound.thud();
}

function startGame() {
  state.screen = 'play';
  state.startedAt = nowMs();
  say(state, INTRO.speaker, INTRO.zh, INTRO.en, nowMs(), 12000);
  playSound('click');
}

function restartGame() {
  resetState(state, nowMs());
  say(state, INTRO.speaker, INTRO.zh, INTRO.en, nowMs(), 12000);
  playSound('click');
}

function onSceneClick(x, y) {
  sound.ensure();
  if (state.screen === 'title') {
    startGame();
    return;
  }
  if (state.screen === 'won') {
    restartGame();
    return;
  }
  // Inventory first: the strip is the bottom of the screen.
  const slotId = slotAt(state, x, y);
  if (slotId) {
    state.selected = state.selected === slotId ? null : slotId;
    playSound('click');
    return;
  }
  const id = hotspotAt(state, x, y);
  if (id) {
    let result;
    if (state.selected) {
      result = useItemOn(state, state.selected, id, nowMs());
      state.selected = null;
    } else {
      result = clickHotspot(state, id, nowMs());
    }
    if (result.moved) state.steps += 1;
    playSound(result.sound);
    return;
  }
  if (isFloor(state, x, y)) {
    const result = walkTo(state, x, nowMs());
    if (result.moved) state.steps += 1;
    playSound(result.sound);
  }
}

function onHover(x, y) {
  if (state.screen !== 'play') {
    hoverId = null;
    hoverSlotId = null;
    canvas.style.cursor = state.screen === 'title' || state.screen === 'won' ? 'pointer' : 'default';
    return;
  }
  hoverId = hotspotAt(state, x, y);
  hoverSlotId = slotAt(state, x, y);
  canvas.style.cursor = cursorFor(hoverId, hoverSlotId, state.selected);
}

function onKey(action, index) {
  sound.ensure();
  if (action === 'restart') {
    if (state.screen !== 'title') restartGame();
    return;
  }
  if (action === 'escape') {
    state.selected = null;
    clearDialogue(state);
    return;
  }
  if (action === 'select' && state.screen === 'play') {
    const id = state.inventory[index];
    if (id) {
      state.selected = state.selected === id ? null : id;
      playSound('click');
    }
    return;
  }
  if (action === 'advance') {
    if (state.screen === 'title') startGame();
    else if (state.screen === 'won') restartGame();
  }
}

attachInput(canvas, { onHover, onSceneClick, onKey });

// The keeper walks toward his target at a stroll; a soft tick marks his steps.
let lastStepAt = 0;
function updateKeeper(now, dt) {
  if (!state.keeperWalking) return;
  const dx = state.keeperTargetX - state.keeperX;
  const step = 240 * (dt / 1000);
  if (Math.abs(dx) <= step) {
    state.keeperX = state.keeperTargetX;
    state.keeperWalking = false;
    return;
  }
  state.keeperX += Math.sign(dx) * step;
  state.keeperFacing = dx > 0 ? 1 : -1;
  if (now - lastStepAt > 260) {
    lastStepAt = now;
    sound.step();
  }
}

// The floating label that names one hotspot, drawn above its ring.
function drawHotspotLabel(id) {
  const rect = HOTSPOTS[id];
  const label = `${rect.label} · ${rect.labelEn}`;
  ctx.save();
  ctx.font = 'bold 15px sans-serif';
  const w = ctx.measureText(label).width + 24;
  const x = Math.max(8, Math.min(VIEW_W - w - 8, rect.x + rect.w / 2 - w / 2));
  const y = rect.y - 34;
  ctx.fillStyle = 'rgba(16, 12, 8, 0.88)';
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 13);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffca6a';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w / 2, y + 14);
  ctx.restore();
}

// The floating label that names the hotspot under the cursor.
function drawHoverLabel() {
  const id = state.shotHover ?? hoverId;
  if (!id || state.screen !== 'play') return;
  drawHotspotLabel(id);
}

// Shot mode only: ring + label every hotspot that can be clicked right now,
// so a still frame shows what is usable without a cursor hovering over it.
function drawShotHotspots() {
  for (const id of activeHotspots(state)) {
    drawHotspotRing(ctx, HOTSPOTS[id]);
    drawHotspotLabel(id);
  }
}

let lastFrame = performance.now();
function frame() {
  const now = nowMs();
  const realNow = performance.now();
  const dt = isShot ? 16 : Math.min(50, realNow - lastFrame);
  lastFrame = realNow;
  if (!isShot) updateKeeper(now, dt);
  if (state.dialogue && now > state.dialogue.until) clearDialogue(state);

  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  const shownHover = state.shotHover ?? hoverId;
  drawScene(ctx, state, now, shownHover);
  if (state.screen === 'play') {
    drawDialogue(ctx, state);
    drawHint(ctx, state);
    drawInventory(ctx, state, hoverSlotId);
    if (state.shotBanner) drawShotBanner(ctx);
    if (state.shotAllHotspots) drawShotHotspots();
    else drawHoverLabel();
  } else if (state.screen === 'title') {
    drawTitle(ctx, now);
  } else if (state.screen === 'won') {
    drawWin(ctx, state, now);
  }

  // The screen-reader status line follows the dialogue.
  const statusText = state.dialogue
    ? `${state.dialogue.speaker}：${state.dialogue.zh}`
    : state.screen === 'won'
      ? '通关：天亮了，灯塔亮了。按 R 重新开始。'
      : state.screen === 'title'
        ? '灯塔守夜人：点击开始。'
        : '';
  if (statusText !== lastStatusText) {
    statusEl.textContent = statusText;
    lastStatusText = statusText;
  }
  if (!isShot) requestAnimationFrame(frame);
}

// In shot mode render exactly one frozen frame; otherwise run the loop.
if (isShot) {
  frame();
} else {
  requestAnimationFrame(frame);
}

// A handle for play-testing: the shot and test scripts read the state through it.
window.__keeper = {
  state,
  items: ITEMS,
  click: (x, y) => onSceneClick(x, y),
  key: (action, index) => onKey(action, index),
};
