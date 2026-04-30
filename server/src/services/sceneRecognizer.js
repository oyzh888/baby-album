/**
 * Mock scene recognizer for Demo phase.
 * Replace with Apple Vision / ML Kit / OpenAI in later phases.
 */

const SCENES = [
  { scene: 'birthday', tags: ['宝宝', '蛋糕', '派对'], caption: '生日快乐！' },
  { scene: 'sleep', tags: ['宝宝', '睡觉', '安静'], caption: '睡得好香~' },
  { scene: 'eating', tags: ['宝宝', '辅食', '餐椅'], caption: '吃得真开心！' },
  { scene: 'outing', tags: ['宝宝', '户外', '阳光'], caption: '一起出去玩~' },
  { scene: 'family', tags: ['宝宝', '爸爸', '妈妈', '合影'], caption: '全家福时光。' },
  { scene: 'bath', tags: ['宝宝', '洗澡', '泡泡'], caption: '洗香香啦！' },
  { scene: 'play', tags: ['宝宝', '玩具', '笑容'], caption: '玩得好开心~' },
];

function mockRecognize(babyAgeDays) {
  // Deterministic-ish mock based on age days
  const idx = babyAgeDays % SCENES.length;
  const s = SCENES[idx];

  // Add age-specific caption flavor
  let caption = s.caption;
  if (babyAgeDays === 100) caption = '宝宝100天啦！' + caption;
  if (babyAgeDays === 30) caption = '满月快乐！' + caption;
  if (babyAgeDays === 365) caption = '一岁生日快乐！' + caption;

  return { scene: s.scene, tags: [...s.tags], caption };
}

module.exports = { mockRecognize };
