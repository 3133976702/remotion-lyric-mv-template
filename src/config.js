// 参数化配置：改这里就能换歌词、配色和时长，不用动组件代码。

// 主题预设：name → 配色 + 粒子数量，新增主题只要在这里加一项
export const THEMES = {
  midnight: {
    name: 'midnight',
    label: '深蓝金',
    colors: {bgTop:'#0b1026', bgBottom:'#1d3557', accent:'#fbbf24', text:'#ffffff'},
    particles: {stars:130, snow:110},
  },
  sakura: {
    name: 'sakura',
    label: '樱粉',
    colors: {bgTop:'#2b1626', bgBottom:'#5c2a44', accent:'#ffb3cd', text:'#ffffff'},
    particles: {stars:90, snow:150},
  },
  forest: {
    name: 'forest',
    label: '森绿',
    colors: {bgTop:'#07130d', bgBottom:'#1b3b25', accent:'#7ddc8f', text:'#f0fff4'},
    particles: {stars:70, snow:60},
  },
  sunset: {
    name: 'sunset',
    label: '落日橙',
    colors: {bgTop:'#1a0b2e', bgBottom:'#c2410c', accent:'#ffd166', text:'#fff7ed'},
    particles: {stars:100, snow:80},
  },
};

export const CONFIG = {
  title: '星河漫游',
  subtitle: 'LYRIC MV TEMPLATE',
  fps: 30,
  width: 720,
  height: 1280,
  durationInSeconds: 12,
  theme: 'midnight',
  // 可选覆盖项：只写想改的字段即可，null 表示完全沿用主题预设
  colors: null,
  particles: null,
  // 示例歌词为原创占位文本，start 单位为秒
  lyrics: [
    {start:0.5, text:'夜色轻轻落在窗台'},
    {start:3.0, text:'星星把故事慢慢打开'},
    {start:5.5, text:'风吹过遥远的山海'},
    {start:8.0, text:'我们向着光走来'},
    {start:10.2, text:'把明天唱成现在'},
  ],
};

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// 只覆盖 base 里已有的键，undefined/null 视为不覆盖
const mergeDefined = (base, overrides) => {
  const merged = {...base};
  if (isPlainObject(overrides)) {
    for (const key of Object.keys(overrides)) {
      if (!Object.hasOwn(merged, key)) throw new Error(`未知覆盖字段：${key}（拼写错误？）`);
    }
    for (const key of Object.keys(merged)) {
      const value = overrides[key];
      if (value !== undefined && value !== null) merged[key] = value;
    }
  }
  return merged;
};

// 按主题名取预设并合并局部覆盖，未知主题名直接抛错
export function resolveTheme(name, overrides = {}) {
  if (!Object.hasOwn(THEMES, name)) throw new Error(`未知主题：${name}`);
  const base = THEMES[name];
  if (!base) throw new Error(`未知主题：${name}`);
  const patch = isPlainObject(overrides) ? overrides : {};
  return {
    name: base.name,
    label: base.label,
    colors: mergeDefined(base.colors, patch.colors),
    particles: mergeDefined(base.particles, patch.particles),
  };
}

export function validateLyrics(lyrics, durationInSeconds) {
  if (!Array.isArray(lyrics) || lyrics.length === 0) throw new Error('lyrics 不能为空');
  let prev = -Infinity;
  for (const line of lyrics) {
    if (typeof line.text !== 'string' || !line.text.trim()) throw new Error('歌词文本不能为空');
    if (typeof line.start !== 'number' || line.start < 0) throw new Error('start 必须是非负数');
    if (line.start < prev) throw new Error('歌词必须按 start 升序排列');
    if (durationInSeconds && line.start >= durationInSeconds) throw new Error('歌词 start 超出总时长');
    prev = line.start;
  }
  return true;
}

// 给定当前秒数，返回正在演唱的那一句下标（还没开始返回 -1）
export function activeLineIndex(lyrics, seconds) {
  let idx = -1;
  lyrics.forEach((line, i) => { if (seconds >= line.start) idx = i; });
  return idx;
}
