// world.js — paints the cottage at night: wooden walls, the big arched window
// with the sea and the dark lighthouse tower, the desk with its oil lamp and
// drawer, the old sea chart, the stair door, and Old Zhou the keeper himself.
// Everything is drawn with canvas shapes, so the game needs no image files.
import { FLOOR_Y, PALETTE, HOTSPOTS } from './config.js';
import { glow, shadow } from './render.js';

const P = PALETTE;

// The night sky through the window, with seeded stars and a slow sea.
function drawWindow(ctx, state, t) {
  const win = HOTSPOTS.window;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(win.x, win.y, win.w, win.h, [70, 70, 8, 8]);
  ctx.clip();
  const sky = ctx.createLinearGradient(0, win.y, 0, win.y + win.h);
  sky.addColorStop(0, P.nightDeep);
  sky.addColorStop(1, P.night);
  ctx.fillStyle = sky;
  ctx.fillRect(win.x, win.y, win.w, win.h);
  // Stars, twinkling on the seeded phase.
  for (const s of state.stars) {
    const a = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.001 + s.tw));
    ctx.globalAlpha = a;
    ctx.fillStyle = P.star;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // A low moon.
  ctx.fillStyle = '#f4e9c8';
  ctx.beginPath();
  ctx.arc(win.x + 268, win.y + 52, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.nightDeep;
  ctx.beginPath();
  ctx.arc(win.x + 260, win.y + 46, 18, 0, Math.PI * 2);
  ctx.fill();
  // The sea.
  ctx.fillStyle = P.sea;
  ctx.fillRect(win.x, win.y + 218, win.w, win.h - 218);
  ctx.strokeStyle = P.seaLight;
  ctx.lineWidth = 2;
  for (const w of state.waves) {
    const wob = Math.sin(t * 0.0012 + w.ph) * 4;
    ctx.beginPath();
    ctx.moveTo(w.x, w.y + wob);
    ctx.quadraticCurveTo(w.x + w.len / 2, w.y - 5 + wob, w.x + w.len, w.y + wob);
    ctx.stroke();
  }
  // The lighthouse tower, dark until the beam is lit.
  const tx = win.x + 96;
  ctx.fillStyle = state.won ? '#3d3428' : '#101820';
  ctx.beginPath();
  ctx.moveTo(tx - 26, win.y + win.h);
  ctx.lineTo(tx - 16, win.y + 96);
  ctx.lineTo(tx + 16, win.y + 96);
  ctx.lineTo(tx + 26, win.y + win.h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = state.won ? '#ffe9a8' : '#1c2733';
  ctx.fillRect(tx - 18, win.y + 76, 36, 22);
  ctx.fillStyle = state.won ? '#ffca6a' : '#141d28';
  ctx.beginPath();
  ctx.moveTo(tx - 20, win.y + 76);
  ctx.lineTo(tx, win.y + 58);
  ctx.lineTo(tx + 20, win.y + 76);
  ctx.closePath();
  ctx.fill();
  // The beam, sweeping once the tower is lit.
  if (state.won) {
    const ang = Math.sin(t * 0.0006) * 0.5;
    ctx.save();
    ctx.translate(tx, win.y + 86);
    ctx.rotate(ang - 0.35);
    const beam = ctx.createLinearGradient(0, 0, 300, 0);
    beam.addColorStop(0, 'rgba(255, 220, 130, 0.85)');
    beam.addColorStop(1, 'rgba(255, 220, 130, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(300, -42);
    ctx.lineTo(300, 42);
    ctx.lineTo(0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = P.woodDark;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(win.x, win.y, win.w, win.h, [70, 70, 8, 8]);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(win.x + win.w / 2, win.y);
  ctx.lineTo(win.x + win.w / 2, win.y + win.h);
  ctx.moveTo(win.x, win.y + 218);
  ctx.lineTo(win.x + win.w, win.y + 218);
  ctx.stroke();
}

// The old sea chart, pinned to the wall; it swings open to reveal the key.
function drawChart(ctx, state, hover) {
  const c = HOTSPOTS.chart;
  ctx.save();
  ctx.fillStyle = P.paper;
  ctx.strokeStyle = P.paperDark;
  ctx.lineWidth = 3;
  if (state.chartOpen) {
    // Folded back to the left: a curled sheet showing half a compass rose,
    // with the wall — and the key — revealed on its right.
    ctx.beginPath();
    ctx.moveTo(c.x, c.y);
    ctx.lineTo(c.x + 112, c.y + 4);
    ctx.lineTo(c.x + 112, c.y + c.h);
    ctx.lineTo(c.x, c.y + c.h - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#4a3a28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c.x + 62, c.y + 62, 30, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c.x + 62, c.y + 32);
    ctx.lineTo(c.x + 62, c.y + 92);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c.x + 10, c.y + 118);
    ctx.quadraticCurveTo(c.x + 56, c.y + 100, c.x + 104, c.y + 126);
    ctx.stroke();
    ctx.fillStyle = '#4a3a28';
    ctx.font = 'bold 14px serif';
    ctx.fillText('暗 礁', c.x + 12, c.y + 30);
    // The nail the key hung from, and its shadow on the wall.
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(214, 212, 20, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = P.brassDark;
    ctx.beginPath();
    ctx.arc(200, 200, 3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillRect(c.x, c.y, c.w, c.h);
    ctx.strokeRect(c.x, c.y, c.w, c.h);
    // Compass rose and coastline, drawn in ink.
    ctx.strokeStyle = '#4a3a28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c.x + 150, c.y + 62, 34, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c.x + 150, c.y + 22);
    ctx.lineTo(c.x + 150, c.y + 102);
    ctx.moveTo(c.x + 110, c.y + 62);
    ctx.lineTo(c.x + 190, c.y + 62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c.x + 16, c.y + 118);
    ctx.quadraticCurveTo(c.x + 90, c.y + 96, c.x + 150, c.y + 128);
    ctx.quadraticCurveTo(c.x + 190, c.y + 142, c.x + 202, c.y + 120);
    ctx.stroke();
    ctx.fillStyle = '#4a3a28';
    ctx.font = 'bold 15px serif';
    ctx.fillText('暗 礁 湾', c.x + 22, c.y + 34);
    ctx.font = '13px serif';
    ctx.fillText('北', c.x + 144, c.y + 18);
  }
  ctx.restore();
  if (hover) drawHotspotRing(ctx, c);
}

// The brass key, hidden behind the chart until it is lifted.
function drawKey(ctx, state) {
  if (!state.chartOpen || state.hasKey) return;
  const k = HOTSPOTS.key;
  ctx.save();
  ctx.fillStyle = P.brass;
  ctx.strokeStyle = P.brassDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(k.x + 12, k.y + 13, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(k.x + 20, k.y + 10, 22, 6);
  ctx.fillRect(k.x + 34, k.y + 10, 5, 12);
  ctx.fillRect(k.x + 42, k.y + 10, 4, 9);
  ctx.restore();
}

// The desk with the oil lamp and the drawer.
function drawDesk(ctx, state, t, hoverLamp, hoverDrawer) {
  // Desk body.
  ctx.fillStyle = P.wood;
  ctx.fillRect(300, 560, 240, 16);
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(312, 576, 16, 92);
  ctx.fillRect(512, 576, 16, 92);
  // The drawer front, sliding open when unlocked.
  const d = HOTSPOTS.drawer;
  ctx.fillStyle = state.drawerOpen ? '#8a5f36' : P.wood;
  ctx.strokeStyle = P.woodDark;
  ctx.lineWidth = 3;
  const openShift = state.drawerOpen ? 26 : 0;
  ctx.fillRect(d.x, d.y + openShift * 0.4, d.w, d.h - openShift * 0.4);
  ctx.strokeRect(d.x, d.y + openShift * 0.4, d.w, d.h - openShift * 0.4);
  ctx.fillStyle = P.brass;
  ctx.beginPath();
  ctx.arc(d.x + d.w / 2, d.y + 34 + openShift * 0.4, 8, 0, Math.PI * 2);
  ctx.fill();
  if (state.drawerOpen) {
    // Matches and lens lying in the open drawer.
    if (!state.hasMatches) {
      const m = HOTSPOTS.matches;
      ctx.fillStyle = '#e2574c';
      ctx.fillRect(m.x, m.y, m.w, m.h);
      ctx.fillStyle = '#f4ead2';
      for (let i = 0; i < 4; i++) ctx.fillRect(m.x + 6 + i * 11, m.y + 8, 3, 14);
    }
    if (!state.hasLens) {
      const l = HOTSPOTS.lens;
      ctx.fillStyle = '#9fd8e8';
      ctx.beginPath();
      ctx.ellipse(l.x + 29, l.y + 17, 26, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = P.brassDark;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.ellipse(l.x + 20, l.y + 11, 8, 4, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (hoverDrawer) drawHotspotRing(ctx, d);
  // The oil lamp on the desk.
  const lamp = HOTSPOTS.lamp;
  if (state.lampLit) {
    const flick = 0.85 + 0.15 * Math.sin(t * 0.008) * Math.sin(t * 0.0031);
    glow(ctx, lamp.x + 59, lamp.y + 26, 150 * flick, '#ffca6a', 0.5);
  }
  ctx.fillStyle = '#2e2a24';
  ctx.fillRect(lamp.x + 14, lamp.y + 108, 90, 12);
  ctx.fillStyle = P.brass;
  ctx.beginPath();
  ctx.ellipse(lamp.x + 59, lamp.y + 96, 42, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(lamp.x + 52, lamp.y + 52, 14, 44);
  ctx.fillStyle = '#f4e9c8';
  ctx.beginPath();
  ctx.ellipse(lamp.x + 59, lamp.y + 44, 12, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  if (state.lampLit) {
    const fl = 1 + 0.12 * Math.sin(t * 0.01);
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.ellipse(lamp.x + 59, lamp.y + 34, 7 * fl, 16 * fl, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(lamp.x + 59, lamp.y + 38, 3.5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  if (hoverLamp) drawHotspotRing(ctx, lamp);
}

// The stair door to the lamp room, with a small round window.
function drawDoor(ctx, state, hover) {
  const d = HOTSPOTS.door;
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(d.x - 8, d.y - 8, d.w + 16, d.h + 8);
  ctx.fillStyle = state.won ? '#7d5a33' : '#5d4229';
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = P.wood;
  ctx.lineWidth = 3;
  ctx.strokeRect(d.x + 14, d.y + 16, d.w - 28, d.h - 32);
  ctx.beginPath();
  ctx.arc(d.x + d.w / 2, d.y + 96, 26, 0, Math.PI * 2);
  ctx.fillStyle = state.won ? '#ffe9a8' : P.night;
  ctx.fill();
  ctx.strokeStyle = P.brass;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = P.brass;
  ctx.beginPath();
  ctx.arc(d.x + 26, d.y + 330, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.paper;
  ctx.font = 'bold 16px serif';
  ctx.fillText('灯 室', d.x + d.w / 2 - 20, d.y + 210);
  if (hover) drawHotspotRing(ctx, d);
}

// Old Zhou, the keeper: wide-brim hat, grey beard, blue coat, readable by
// silhouette. He bobs gently as he walks and faces where he is going.
export function drawKeeper(ctx, state, t) {
  const x = state.keeperX;
  const bob = state.keeperWalking ? Math.abs(Math.sin(t * 0.012)) * 5 : Math.sin(t * 0.0016) * 2;
  const y = FLOOR_Y - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(state.keeperFacing, 1);
  shadow(ctx, 0, 6, 46, 0.3);
  // Coat.
  ctx.fillStyle = P.keeperCoat;
  ctx.beginPath();
  ctx.moveTo(-34, -6);
  ctx.lineTo(-26, -118);
  ctx.quadraticCurveTo(0, -132, 26, -118);
  ctx.lineTo(34, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.keeperCoatDark;
  ctx.fillRect(-26, -118, 52, 10);
  // Brass buttons.
  ctx.fillStyle = P.brass;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, -96 + i * 22, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Arms: one rests on a hip, the other holds a small lantern.
  ctx.strokeStyle = P.keeperCoatDark;
  ctx.lineWidth = 12;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -104);
  ctx.quadraticCurveTo(-40, -70, -30, -40);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(24, -104);
  ctx.quadraticCurveTo(40, -78, 34, -52);
  ctx.stroke();
  // Head and beard.
  ctx.fillStyle = P.keeperSkin;
  ctx.beginPath();
  ctx.arc(0, -146, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.keeperBeard;
  ctx.beginPath();
  ctx.moveTo(-16, -140);
  ctx.quadraticCurveTo(-14, -116, 0, -112);
  ctx.quadraticCurveTo(14, -116, 16, -140);
  ctx.quadraticCurveTo(0, -132, -16, -140);
  ctx.closePath();
  ctx.fill();
  // Eyes and moustache.
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(-7, -150, 2.2, 0, Math.PI * 2);
  ctx.arc(7, -150, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = P.keeperBeard;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-8, -138);
  ctx.lineTo(8, -138);
  ctx.stroke();
  // Wide-brim hat.
  ctx.fillStyle = '#3a2c1c';
  ctx.beginPath();
  ctx.ellipse(0, -162, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-20, -162);
  ctx.quadraticCurveTo(-18, -186, 0, -186);
  ctx.quadraticCurveTo(18, -186, 20, -162);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// A dashed golden ring that marks the hotspot under the cursor.
export function drawHotspotRing(ctx, rect) {
  ctx.save();
  ctx.strokeStyle = '#ffca6a';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.roundRect(rect.x - 8, rect.y - 8, rect.w + 16, rect.h + 16, 14);
  ctx.stroke();
  ctx.restore();
}

// The whole scene, in paint order: walls, window, furniture, keeper, motes.
export function drawScene(ctx, state, t, hoverId) {
  // Walls.
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, P.wallLight);
  wall.addColorStop(1, P.wall);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, FLOOR_Y);
  // Wooden planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 2;
  for (let y = 48; y < FLOOR_Y; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // A framed picture of a sailing ship, for warmth.
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(1080, 90, 120, 84);
  ctx.fillStyle = P.paper;
  ctx.fillRect(1088, 98, 104, 68);
  ctx.fillStyle = '#33506b';
  ctx.beginPath();
  ctx.moveTo(1120, 156);
  ctx.lineTo(1150, 116);
  ctx.lineTo(1180, 156);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = P.sea;
  ctx.fillRect(1088, 150, 104, 16);
  // Floor.
  ctx.fillStyle = P.floor;
  ctx.fillRect(0, FLOOR_Y, 1280, 860 - FLOOR_Y);
  ctx.fillStyle = P.floorLight;
  for (let i = 0; i < 8; i++) ctx.fillRect(0, FLOOR_Y + 18 + i * 22, 1280, 3);
  drawWindow(ctx, state, t);
  drawChart(ctx, state, hoverId === 'chart');
  drawKey(ctx, state);
  drawDesk(ctx, state, t, hoverId === 'lamp', hoverId === 'drawer');
  drawDoor(ctx, state, hoverId === 'door');
  // Hover rings for the keeper and the window.
  if (hoverId === 'keeper') drawHotspotRing(ctx, HOTSPOTS.keeper);
  if (hoverId === 'window') drawHotspotRing(ctx, HOTSPOTS.window);
  drawKeeper(ctx, state, t);
  // Dust motes drifting in the lamplight.
  ctx.fillStyle = 'rgba(255, 220, 150, 0.5)';
  for (const m of state.motes) {
    const yy = m.y + Math.sin(t * 0.0004 * m.sp * 10 + m.ph) * 8;
    ctx.beginPath();
    ctx.arc(m.x, yy, m.r, 0, Math.PI * 2);
    ctx.fill();
  }
  // When the lamp is lit, the whole room warms up.
  if (state.lampLit && !state.won) {
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#ffca6a';
    ctx.fillRect(0, 0, 1280, 860);
    ctx.restore();
  }
}
