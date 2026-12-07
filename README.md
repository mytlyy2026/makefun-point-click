# 灯塔守夜人 · The Lighthouse Keeper

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mytlyy2026/makefun-point-click/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mytlyy2026/makefun-point-click/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

一款原创指向点击冒险小游戏：守夜人老周要在天亮前点亮灯塔。

A complete original point-and-click adventure: Old Zhou, the lighthouse keeper,
must light the lighthouse before dawn.

## 玩法

- 点击屋里的东西探索：旧海图、油灯、抽屉、灯室楼梯、窗外的灯塔，还能和守夜人老周聊天——他会记住你做过的事。
- 物品栏：先在物品栏点选一件物品，再点击场景使用它。
- 解谜链：掀开海图找铜钥匙 → 开抽屉拿火柴和透镜 → 点亮油灯 → 带透镜上灯室，点亮灯塔，通关。
- 桌面浏览器、鼠标 + 键盘（数字键 1–3 选物品，Esc 取消，R 重新开始），Canvas 渲染，零网络请求，音效由 WebAudio 合成。

## 本地运行

```sh
node serve.ts
# 打开 http://localhost:8080
```

截图是确定性的：`?shot=start|play|puzzle|end&seed=1`，见 `shots.json`。

## 提交

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` 把 `game/` 与 `screenshots/` 复制到输出目录，并用 `vendor/makefun-game.ts` 的 `buildDossier` 写出 `dossier.json`。
