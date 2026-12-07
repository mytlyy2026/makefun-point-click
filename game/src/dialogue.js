// dialogue.js — every line anybody says in the cottage. Old Zhou, the keeper,
// remembers what you have done: the same click gives him a different line once
// the lamp is lit, once the drawer is open, and once the key is found.
export const SPEAKER = {
  KEEPER: '守夜人老周',
  NARRATOR: '旁白',
};

// The opening line, shown when the game starts.
export const INTRO = {
  speaker: SPEAKER.KEEPER,
  zh: '天快亮了，可灯塔还黑着。今晚必须让它亮起来——先四处看看吧。',
  en: 'Dawn is coming, but the lighthouse is still dark. It must shine tonight — look around first.',
};

export const LINES = {
  chartFirst: {
    speaker: SPEAKER.NARRATOR,
    zh: '旧海图被海风吹得卷了角。你把它掀开——后面藏着一把铜钥匙！',
    en: 'The old sea chart curls at the corner. You lift it — a brass key hides behind it!',
  },
  chartAgain: {
    speaker: SPEAKER.NARRATOR,
    zh: '海图上画着暗礁与航线。钥匙已经拿走了，这里没什么了。',
    en: 'The chart shows reefs and shipping lanes. The key is already gone.',
  },
  keyTaken: {
    speaker: SPEAKER.KEEPER,
    zh: '一把铜钥匙……抽屉的锁眼正好是这个尺寸。',
    en: 'A brass key… the drawer’s keyhole is exactly this size.',
  },
  drawerLockedNoKey: {
    speaker: SPEAKER.NARRATOR,
    zh: '抽屉锁着。锁眼里有股咸腥的海风味。得找把钥匙。',
    en: 'The drawer is locked. Sea air sighs through the keyhole. A key is needed.',
  },
  drawerLockedHasKey: {
    speaker: SPEAKER.KEEPER,
    zh: '钥匙就在你手里——先在物品栏里点选它，再点抽屉。',
    en: 'The key is in your hand — select it in the inventory first, then click the drawer.',
  },
  drawerOpened: {
    speaker: SPEAKER.NARRATOR,
    zh: '咔哒。抽屉开了：里面躺着一盒火柴，和一副擦得锃亮的透镜。',
    en: 'Click. The drawer opens: a box of matches, and a freshly polished lens.',
  },
  drawerEmpty: {
    speaker: SPEAKER.NARRATOR,
    zh: '抽屉空了，只剩一股樟脑味。',
    en: 'The drawer is empty now, smelling faintly of camphor.',
  },
  matchesTaken: {
    speaker: SPEAKER.KEEPER,
    zh: '火柴还干着。好，油灯就靠它了。',
    en: 'The matches are still dry. Good — the oil lamp needs them.',
  },
  lensTaken: {
    speaker: SPEAKER.KEEPER,
    zh: '这透镜是灯室的眼睛。没有它，光聚不起来。',
    en: 'This lens is the eye of the lamp room. Without it the light cannot gather.',
  },
  lampDarkNoMatches: {
    speaker: SPEAKER.NARRATOR,
    zh: '油灯是灭的，灯芯还剩一点油。需要火。',
    en: 'The oil lamp is out, though the wick still holds oil. It needs fire.',
  },
  lampDarkHasMatches: {
    speaker: SPEAKER.KEEPER,
    zh: '火柴在手里——点选它，再点油灯。',
    en: 'Matches in hand — select them, then click the oil lamp.',
  },
  lampLit: {
    speaker: SPEAKER.KEEPER,
    zh: '暖黄的光漫开来。老周笑了：“这才像个守夜人的家。”',
    en: 'Warm yellow light spreads. Old Zhou smiles: “Now this feels like a keeper’s home.”',
  },
  lampAlreadyLit: {
    speaker: SPEAKER.NARRATOR,
    zh: '油灯稳稳地亮着，火苗一动不动地守着夜。',
    en: 'The oil lamp burns steady, its flame keeping the night watch.',
  },
  doorNoLens: {
    speaker: SPEAKER.NARRATOR,
    zh: '木楼梯通向灯室，吱呀作响。透镜还没装好，上去了也是白去。',
    en: 'Wooden stairs climb to the lamp room, creaking. The lens is not fitted yet — no point going up.',
  },
  doorWithLens: {
    speaker: SPEAKER.KEEPER,
    zh: '透镜选好了——点楼梯门，我带你上去，把光还给大海。',
    en: 'Lens selected — click the stair door and I will take you up, to give the light back to the sea.',
  },
  windowDark: {
    speaker: SPEAKER.NARRATOR,
    zh: '窗外，灯塔黑黢黢地立在海边，像一根没点着的蜡烛。',
    en: 'Outside, the lighthouse stands black against the sea, like an unlit candle.',
  },
  windowLit: {
    speaker: SPEAKER.NARRATOR,
    zh: '窗外海面泛着微光。灯塔的光一会儿就会扫过这片海。',
    en: 'The sea outside glimmers faintly. The lighthouse beam will sweep it soon.',
  },
  keeperIdle0: {
    speaker: SPEAKER.KEEPER,
    zh: '我守这座塔四十年了。灯一灭，船就找不着家。',
    en: 'Forty years I have kept this light. When it goes out, the ships cannot find home.',
  },
  keeperIdleKey: {
    speaker: SPEAKER.KEEPER,
    zh: '钥匙找到了？好。抽屉里有我藏的东西，快打开看看。',
    en: 'Found the key? Good. Something of mine is in the drawer — open it and see.',
  },
  keeperIdleLens: {
    speaker: SPEAKER.KEEPER,
    zh: '透镜到手了。装上它，灯塔才能把光送到十里外。',
    en: 'The lens is yours. Fit it, and the lighthouse can throw its light ten miles out.',
  },
  keeperIdleLit: {
    speaker: SPEAKER.KEEPER,
    zh: '灯亮了，屋里暖和了。只差最后一步：把透镜送上灯室。',
    en: 'The lamp is lit and the room is warm. One last step: carry the lens up to the lamp room.',
  },
  walkTo: {
    speaker: SPEAKER.NARRATOR,
    zh: '老周踱了过去，靴子在木地板上轻轻作响。',
    en: 'Old Zhou strolls over, his boots soft on the wooden floor.',
  },
  wrongUse: {
    speaker: SPEAKER.KEEPER,
    zh: '这东西用不到这儿。先想想：钥匙开锁，火柴点灯，透镜上灯室。',
    en: 'That does not belong here. Think: the key opens the lock, matches light the lamp, the lens goes to the lamp room.',
  },
};

// The keeper's idle line depends on how far the puzzle chain has gone, so he
// remembers what you did instead of repeating himself.
export function keeperIdleLine(state) {
  if (state.lampLit) return LINES.keeperIdleLit;
  if (state.hasLens) return LINES.keeperIdleLens;
  if (state.hasKey || state.drawerOpen) return LINES.keeperIdleKey;
  return LINES.keeperIdle0;
}
