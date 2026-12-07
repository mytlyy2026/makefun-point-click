// inventory.js — the strip at the bottom of the screen: every object the
// keeper carries, drawn as a little painted icon. Click one to pick it up in
// the hand (it glows); click it again, or press Esc, to put it back.
import { INVENTORY_Y, INVENTORY_H, ITEMS, PALETTE } from './config.js';
import { panel, roundRect } from './render.js';

const SLOT = 64;
const GAP = 14;

// The screen rectangles of the slots, so input can hit-test them.
export function slotRects(state) {
  return state.inventory.map((id, i) => {
    const x = 24 + i * (SLOT + GAP);
    return { id, x, y: INVENTORY_Y + 24, w: SLOT, h: SLOT };
  });
}

function drawKeyIcon(ctx, x, y, s) {
  ctx.fillStyle = '#d9a441';
  ctx.strokeStyle = '#a67c2e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x + s * 0.32, y + s * 0.5, s * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(x + s * 0.48, y + s * 0.45, s * 0.42, s * 0.1);
  ctx.fillRect(x + s * 0.76, y + s * 0.45, s * 0.06, s * 0.24);
  ctx.fillRect(x + s * 0.86, y + s * 0.45, s * 0.05, s * 0.18);
}

function drawMatchesIcon(ctx, x, y, s) {
  ctx.fillStyle = '#e2574c';
  roundRect(ctx, x + s * 0.18, y + s * 0.24, s * 0.64, s * 0.52, 4);
  ctx.fill();
  ctx.fillStyle = '#f4ead2';
  for (let i = 0; i < 3; i++) ctx.fillRect(x + s * (0.3 + i * 0.18), y + s * 0.34, s * 0.05, s * 0.3);
}

function drawLensIcon(ctx, x, y, s) {
  ctx.fillStyle = '#9fd8e8';
  ctx.beginPath();
  ctx.ellipse(x + s * 0.5, y + s * 0.5, s * 0.3, s * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a67c2e';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.ellipse(x + s * 0.4, y + s * 0.44, s * 0.09, s * 0.05, -0.4, 0, Math.PI * 2);
  ctx.fill();
}

const ICONS = { key: drawKeyIcon, matches: drawMatchesIcon, lens: drawLensIcon };

export function drawItemIcon(ctx, id, x, y, size) {
  const draw = ICONS[id];
  if (draw) draw(ctx, x, y, size);
}

export function drawInventory(ctx, state, hoverSlotId) {
  panel(ctx, 0, INVENTORY_Y, 1280, INVENTORY_H, 'rgba(20, 14, 9, 0.92)', PALETTE.uiBorder, 0);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('物品栏  ·  INVENTORY', 24, INVENTORY_Y + 11);
  ctx.font = '12px sans-serif';
  ctx.fillStyle = PALETTE.textDim;
  ctx.textAlign = 'right';
  ctx.fillText(state.selected ? '已选中一件物品，点击场景使用 · Esc 取消' : '点击物品选中，再点击场景使用 · 数字键 1-3 快捷选择', 1256, INVENTORY_Y + 11);
  ctx.textAlign = 'left';
  for (const slot of slotRects(state)) {
    const item = ITEMS[slot.id];
    const selected = state.selected === slot.id;
    const hovered = hoverSlotId === slot.id;
    panel(
      ctx, slot.x, slot.y, slot.w, slot.h,
      selected ? 'rgba(255, 202, 106, 0.28)' : 'rgba(255, 255, 255, 0.07)',
      selected ? PALETTE.accent : hovered ? '#c9a86a' : '#5d4a2e',
      10,
    );
    drawItemIcon(ctx, slot.id, slot.x + 10, slot.y + 4, 44);
    ctx.fillStyle = selected ? PALETTE.accent : PALETTE.text;
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.name, slot.x + slot.w / 2, slot.y + slot.h - 9);
    ctx.textAlign = 'left';
  }
  if (state.inventory.length === 0) {
    ctx.fillStyle = PALETTE.textDim;
    ctx.font = 'italic 14px sans-serif';
    ctx.fillText('空空如也——先点一点屋里的东西。', 24, INVENTORY_Y + 52);
  }
}
