// ui.js — the screens around the scene: the title card, the dialogue box
// with its speaker and bilingual line, the hint bar, and the dawn win screen.
import { DIALOGUE_Y, DIALOGUE_H, PALETTE } from './config.js';
import { panel, wrapText } from './render.js';

const P = PALETTE;

// The dialogue box: speaker name, the Chinese line, and a small English line
// under it, so the scene reads in either language.
export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  panel(ctx, 40, DIALOGUE_Y, 1200, DIALOGUE_H, P.uiPanel, P.uiBorder, 14);
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(d.speaker, 64, DIALOGUE_Y + 14);
  ctx.fillStyle = P.text;
  ctx.font = '20px sans-serif';
  const zhLines = wrapText(ctx, d.zh, 1150);
  zhLines.forEach((ln, i) => ctx.fillText(ln, 64, DIALOGUE_Y + 44 + i * 26));
  ctx.fillStyle = P.textDim;
  ctx.font = 'italic 14px sans-serif';
  const enLines = wrapText(ctx, d.en, 1150);
  enLines.forEach((ln, i) => ctx.fillText(ln, 64, DIALOGUE_Y + 44 + zhLines.length * 26 + i * 20));
}

// The slim title strip used only by the cover shot: the game's name across
// the top of the frame, leaving the scene, dialogue bar and inventory fully
// visible — no full-screen title card.
export function drawShotBanner(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(16, 12, 8, 0.82)';
  ctx.fillRect(0, 0, 1280, 46);
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 22px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('灯塔守夜人 · The Lighthouse Keeper', 640, 24);
  ctx.restore();
}

// The title screen: the game's name, what to do, and how to play.
export function drawTitle(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(5, 8, 16, 0.55)';
  ctx.fillRect(0, 0, 1280, 860);
  const bob = Math.sin(t * 0.0012) * 4;
  panel(ctx, 200, 168 + bob, 640, 420, 'rgba(18, 13, 9, 0.94)', P.uiBorder, 18);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 54px serif';
  ctx.fillText('灯塔守夜人', 520, 218 + bob);
  ctx.fillStyle = P.textDim;
  ctx.font = 'italic 20px serif';
  ctx.fillText('The Lighthouse Keeper', 520, 268 + bob);
  ctx.fillStyle = P.text;
  ctx.font = '18px sans-serif';
  ctx.fillText('天亮之前，点亮灯塔。', 520, 318 + bob);
  ctx.fillText('Light the lighthouse before dawn.', 520, 346 + bob);
  ctx.font = '15px sans-serif';
  ctx.fillStyle = P.textDim;
  ctx.fillText('点击场景里的东西与人交谈 · 收集物品，在物品栏点选后再使用', 520, 396 + bob);
  ctx.fillText('Click things to talk and explore · Select an item, then click where to use it', 520, 420 + bob);
  ctx.fillText('数字键 1-3 选物品 · Esc 取消选择 · R 重新开始', 520, 444 + bob);
  const pulse = 0.6 + 0.4 * Math.sin(t * 0.004);
  ctx.globalAlpha = pulse;
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('— 点击开始 —', 520, 516 + bob);
  ctx.restore();
}

// The win screen: dawn breaks, the beam sweeps, and the run is scored.
export function drawWin(ctx, state, t) {
  const dawn = ctx.createLinearGradient(0, 0, 0, 860);
  dawn.addColorStop(0, 'rgba(255, 183, 94, 0.55)');
  dawn.addColorStop(0.55, 'rgba(255, 150, 110, 0.28)');
  dawn.addColorStop(1, 'rgba(20, 30, 60, 0.1)');
  ctx.fillStyle = dawn;
  ctx.fillRect(0, 0, 1280, 860);
  panel(ctx, 340, 150, 600, 430, 'rgba(18, 13, 9, 0.94)', P.accent, 18);
  ctx.textAlign = 'center';
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 46px serif';
  ctx.fillText('天亮了，灯塔亮了', 640, 200);
  ctx.fillStyle = P.textDim;
  ctx.font = 'italic 19px serif';
  ctx.fillText('The lighthouse shines again.', 640, 252);
  ctx.fillStyle = P.text;
  ctx.font = '18px sans-serif';
  const secs = Math.max(1, Math.round(state.elapsedMs / 1000));
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  ctx.fillText(`用时 ${mm}:${ss}  ·  ${state.steps} 步操作`, 640, 312);
  ctx.fillText(`Time ${mm}:${ss}  ·  ${state.steps} moves`, 640, 340);
  ctx.font = '16px sans-serif';
  ctx.fillStyle = P.textDim;
  ctx.fillText('老周望着海面：“船看见光了。', 640, 392);
  ctx.fillText('今晚，你就是守夜人。”', 640, 418);
  ctx.fillText('Old Zhou watches the sea: “The ships see the light.', 640, 448);
  ctx.fillText('Tonight, you are the keeper.”', 640, 472);
  // Full-strength gold, like the title: the frozen shot clock used to catch
  // this line at the dimmest point of its pulse, so it read as dark gold on
  // dark brown in the thumbnail.
  ctx.globalAlpha = 1;
  ctx.fillStyle = P.accent;
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('按 R 或点击这里，再守一夜', 640, 528);
  ctx.restore();
}

// The small hint line under the dialogue box when nothing is being said.
export function drawHint(ctx, state) {
  if (state.dialogue) return;
  const hints = {
    intro: '先点一点屋里的东西：旧海图、油灯、抽屉、楼梯门……',
    chart: '海图后面有东西在反光。',
    key: '钥匙有了——抽屉的锁正等着它。',
    matches: '火柴到手，油灯还灭着。',
    lens: '透镜到手——该上灯室了。',
    lamp: '屋里亮了。最后一步：把透镜送上灯室。',
  };
  ctx.fillStyle = 'rgba(16, 12, 8, 0.7)';
  ctx.font = '15px sans-serif';
  ctx.textAlign = 'center';
  const text = hints[state.lastHint] || hints.intro;
  const w = ctx.measureText(text).width + 36;
  panel(ctx, 640 - w / 2, DIALOGUE_Y + 44, w, 34, 'rgba(16, 12, 8, 0.7)', null, 17);
  ctx.fillStyle = P.textDim;
  ctx.fillText(text, 640, DIALOGUE_Y + 62);
  ctx.textAlign = 'left';
}
