// config.js — the fixed numbers of the lighthouse keeper's cottage: the canvas
// size, the palette, and where every hotspot lives in the painted scene.
export const VIEW_W = 1280;
export const VIEW_H = 860;
export const FLOOR_Y = 668;
export const INVENTORY_Y = 764;
export const INVENTORY_H = 96;
export const DIALOGUE_Y = 622;
export const DIALOGUE_H = 132;

export const PALETTE = {
  wall: '#7a5a3c',
  wallDark: '#5d4229',
  wallLight: '#96714a',
  floor: '#4a3220',
  floorLight: '#5d4028',
  wood: '#6b4423',
  woodDark: '#4e3018',
  brass: '#d9a441',
  brassDark: '#a67c2e',
  night: '#0d1b33',
  nightDeep: '#070f1e',
  sea: '#12283f',
  seaLight: '#1d3a5c',
  star: '#ffe9b0',
  lampGlow: '#ffca6a',
  paper: '#e8d9b0',
  paperDark: '#c9b586',
  ink: '#2c2118',
  keeperCoat: '#33506b',
  keeperCoatDark: '#22384e',
  keeperSkin: '#e8b98a',
  keeperBeard: '#d8d2c4',
  text: '#f4ead2',
  textDim: '#cbbd97',
  uiPanel: 'rgba(16, 12, 8, 0.82)',
  uiBorder: '#8a6d3b',
  accent: '#ffca6a',
  danger: '#ff8a6a',
};

// Hotspot rectangles in scene coordinates. Each one is a thing in the painting
// that looks usable; the input layer turns a click inside one into a verb.
export const HOTSPOTS = {
  chart: { x: 76, y: 128, w: 218, h: 158, label: '旧海图', labelEn: 'Old sea chart' },
  key: { x: 196, y: 196, w: 46, h: 26, label: '铜钥匙', labelEn: 'Brass key' },
  lamp: { x: 356, y: 428, w: 118, h: 132, label: '油灯', labelEn: 'Oil lamp' },
  drawer: { x: 330, y: 566, w: 176, h: 84, label: '抽屉', labelEn: 'Drawer' },
  matches: { x: 352, y: 588, w: 52, h: 30, label: '火柴', labelEn: 'Matches' },
  lens: { x: 428, y: 584, w: 58, h: 34, label: '透镜', labelEn: 'Lens' },
  door: { x: 1052, y: 178, w: 158, h: 472, label: '灯室楼梯', labelEn: 'Stair to the lamp room' },
  window: { x: 640, y: 96, w: 340, h: 330, label: '窗外的灯塔', labelEn: 'The lighthouse' },
  keeper: { x: 596, y: 330, w: 128, h: 330, label: '守夜人老周', labelEn: 'Old Zhou, the keeper' },
};

// Inventory item definitions: id, name, and the colour the strip paints it in.
export const ITEMS = {
  key: { name: '铜钥匙', nameEn: 'Brass key', color: '#d9a441' },
  matches: { name: '火柴', nameEn: 'Matches', color: '#e2574c' },
  lens: { name: '透镜', nameEn: 'Lens', color: '#9fd8e8' },
};

// Which hotspots can be clicked right now, given the state. The scene paints
// only these with their hover glow; the rest stay quiet paint.
export function activeHotspots(state) {
  const list = ['chart', 'lamp', 'drawer', 'door', 'window', 'keeper'];
  if (state.chartOpen && !state.hasKey) list.push('key');
  if (state.drawerOpen && !state.hasMatches) list.push('matches');
  if (state.drawerOpen && !state.hasLens) list.push('lens');
  return list;
}
