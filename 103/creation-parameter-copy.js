(() => {
  const descriptions = {
    model: {Seedance: ['旗舰模型', '旗舰模型 · 动作自然']},
    ratio: {'9:16': ['竖屏首选', '竖屏首选 · 适配手机']},
    quality: {'480p': ['灵感试拍', '基础预览·灵感试拍'], '720p': ['高清成片', '高清成片 · 细节真实']}
  };

  const narrativeTools = new Set(['drama', 'novel', 'textvideo', 'animate', 'imgvideo']);
  const durationCopy = {
    10: ['黄金完播', '推广首选'],
    15: ['深度种草', '卖点尽显']
  };

  window.miaochuangParameterDescription = (key, value, compact = false, tool) => {
    if (key === 'model' && /^Seedance\b/i.test(value)) value = 'Seedance';
    if (key === 'duration') {
      value = parseInt(value, 10);
      const copy = value === 15 && narrativeTools.has(tool) ? ['深度叙事', '细节尽显'] : durationCopy[value];
      return copy ? (compact ? copy[1] : copy.join(' · ')) : '';
    }
    return descriptions[key]?.[value]?.[compact ? 0 : 1] || '';
  };
})();
