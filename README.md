# remotion-lyric-mv-template

用 [Remotion](https://www.remotion.dev) 做竖屏歌词 MV 的参数化模板：逐句字幕逐字弹簧入场，星点 + 雪花粒子背景，改一份配置就能换歌。

## 功能

- 逐句歌词按时间轴出现，每字 spring 弹跳入场、句末淡出
- 星点闪烁 + 雪花下落两层粒子背景（种子随机，渲染稳定）
- 标题、金线、副标题入场动画；底部进度时间
- 全部参数集中在 `src/config.js`：标题、配色、粒子数量、歌词时间轴

## 安装

```bash
npm install
```

个人与 3 人以下团队使用 Remotion 免费（含商用），更大团队请看 Remotion 官方许可。

## 用法

1. 编辑 `src/config.js`：填标题、每句歌词的 `start`（秒）和文本；示例歌词是原创占位文本，请换成你有权使用的歌词。
2. 预览：`npm start` 打开 Remotion Studio 拖时间轴调参数。
3. 渲染：`npm run render` 输出 `out/lyric-mv.mp4`（720×1280，默认 12 秒）。
4. 封面帧：`npm run still` 输出 `out/cover.png`。

配乐：在 `LyricMV.jsx` 里加 Remotion 的 `<Audio src={staticFile('song.mp3')} />` 并把音频放进 `public/` 即可（注意音频版权）。

## 示例

默认配置渲染效果：深蓝星空、雪花下落，标题「星河漫游」，5 句歌词依次逐字弹入。

## 测试

```bash
npm test   # 校验歌词时间轴与当前句定位逻辑
```

## 许可

MIT
