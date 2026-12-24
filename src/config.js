// 参数化配置：改这里就能换歌词、配色和时长，不用动组件代码。
export const CONFIG = {
  title: '星河漫游',
  subtitle: 'LYRIC MV TEMPLATE',
  fps: 30,
  width: 720,
  height: 1280,
  durationInSeconds: 12,
  colors: {bgTop:'#0b1026', bgBottom:'#1d3557', accent:'#fbbf24', text:'#ffffff'},
  particles: {stars:130, snow:110},
  // 示例歌词为原创占位文本，start 单位为秒
  lyrics: [
    {start:0.5, text:'夜色轻轻落在窗台'},
    {start:3.0, text:'星星把故事慢慢打开'},
    {start:5.5, text:'风吹过遥远的山海'},
    {start:8.0, text:'我们向着光走来'},
    {start:10.2, text:'把明天唱成现在'},
  ],
};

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
