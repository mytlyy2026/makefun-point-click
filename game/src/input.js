// input.js — mouse and keyboard for a desktop point and click game: hover
// highlights with a hand cursor, click to use, number keys to pick inventory
// items, Esc to put an item back, R to start over. Coordinates are converted
// from the page into the game's fixed 1280x860 scene space.
import { VIEW_W, VIEW_H, HOTSPOTS, INVENTORY_Y } from './config.js';
import { activeHotspots } from './config.js';
import { slotRects } from './inventory.js';

export function toScene(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW_W,
    y: ((clientY - rect.top) / rect.height) * VIEW_H,
  };
}

// Which hotspot, if any, is under the scene point (topmost first).
export function hotspotAt(state, x, y) {
  const ids = activeHotspots(state);
  // Small takeable things sit on top of the furniture beneath them.
  const order = ['key', 'matches', 'lens', 'lamp', 'drawer', 'chart', 'door', 'window', 'keeper'];
  for (const id of order) {
    if (!ids.includes(id)) continue;
    const r = HOTSPOTS[id];
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return id;
  }
  return null;
}

export function slotAt(state, x, y) {
  for (const slot of slotRects(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot.id;
  }
  return null;
}

export function isFloor(state, x, y) {
  return y > 668 && y < INVENTORY_Y && x > 60 && x < 1240;
}

// Wire the canvas and the keyboard to the game's callbacks. `hooks` carries
// onHover(id|null), onSceneClick(x, y, hotspotId|null), onSlotClick(itemId),
// onKey(action) for 'restart' | 'escape' | 'select' | 'advance'.
export function attachInput(canvas, hooks) {
  canvas.addEventListener('pointermove', (e) => {
    const p = toScene(canvas, e.clientX, e.clientY);
    hooks.onHover(p.x, p.y);
  });
  canvas.addEventListener('pointerdown', (e) => {
    const p = toScene(canvas, e.clientX, e.clientY);
    hooks.onSceneClick(p.x, p.y);
  });
  canvas.addEventListener('pointerleave', () => hooks.onHover(-1, -1));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hooks.onKey('escape');
    else if (e.key === 'r' || e.key === 'R') hooks.onKey('restart');
    else if (e.key >= '1' && e.key <= '3') hooks.onKey('select', Number(e.key) - 1);
    else if (e.key === 'Enter' || e.key === ' ') hooks.onKey('advance');
  });
}

// The cursor the game shows: a hand over anything usable, the item's name
// while one is carried, plain otherwise.
export function cursorFor(hoverId, hoverSlotId, selected) {
  if (selected) return 'pointer';
  if (hoverId || hoverSlotId) return 'pointer';
  return 'default';
}
