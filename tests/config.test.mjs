import test from 'node:test';
import assert from 'node:assert/strict';
import {CONFIG, THEMES, resolveTheme, validateLyrics, activeLineIndex} from '../src/config.js';

test('示例配置合法', () => {
  assert.equal(validateLyrics(CONFIG.lyrics, CONFIG.durationInSeconds), true);
});
test('乱序歌词会被拒绝', () => {
  assert.throws(() => validateLyrics([{start:2,text:'a'},{start:1,text:'b'}], 10));
});
test('activeLineIndex 定位当前句', () => {
  assert.equal(activeLineIndex(CONFIG.lyrics, 0), -1);
  assert.equal(activeLineIndex(CONFIG.lyrics, 3.5), 1);
  assert.equal(activeLineIndex(CONFIG.lyrics, 99), CONFIG.lyrics.length - 1);
});

test('内置主题预设齐全', () => {
  for (const name of ['midnight', 'sakura', 'forest', 'sunset']) {
    assert.ok(THEMES[name], `缺少主题 ${name}`);
  }
  for (const [name, theme] of Object.entries(THEMES)) {
    assert.equal(theme.name, name);
    assert.equal(typeof theme.label, 'string');
    assert.ok(theme.label.trim(), `${name} 缺少 label`);
    for (const key of ['bgTop', 'bgBottom', 'accent', 'text']) {
      assert.equal(typeof theme.colors[key], 'string', `${name}.colors.${key} 缺失`);
      assert.match(theme.colors[key], /^#[0-9a-fA-F]{3,8}$/, `${name}.colors.${key} 不是颜色值`);
    }
    assert.equal(typeof theme.particles.stars, 'number');
    assert.equal(typeof theme.particles.snow, 'number');
  }
});

test('CONFIG.theme 指向已存在的主题', () => {
  assert.ok(THEMES[CONFIG.theme], `CONFIG.theme=${CONFIG.theme} 未定义`);
});

test('resolveTheme 默认取主题预设', () => {
  const resolved = resolveTheme('midnight', CONFIG);
  assert.equal(resolved.name, 'midnight');
  assert.equal(resolved.label, THEMES.midnight.label);
  assert.deepEqual(resolved.colors, THEMES.midnight.colors);
  assert.deepEqual(resolved.particles, THEMES.midnight.particles);
});

test('resolveTheme 合并局部覆盖', () => {
  const resolved = resolveTheme('sakura', {
    colors: {accent: '#123456'},
    particles: {stars: 7},
  });
  assert.equal(resolved.colors.accent, '#123456');
  assert.equal(resolved.colors.bgTop, THEMES.sakura.colors.bgTop);
  assert.equal(resolved.colors.text, THEMES.sakura.colors.text);
  assert.equal(resolved.particles.stars, 7);
  assert.equal(resolved.particles.snow, THEMES.sakura.particles.snow);
});

test('resolveTheme 的 null 覆盖被忽略且不污染预设', () => {
  const resolved = resolveTheme('forest', {colors: {accent: null, bgTop: undefined}, particles: null});
  assert.deepEqual(resolved.colors, THEMES.forest.colors);
  assert.deepEqual(resolved.particles, THEMES.forest.particles);
  assert.notEqual(resolved.colors, THEMES.forest.colors);
});

test('resolveTheme 遇到未知主题抛错', () => {
  assert.throws(() => resolveTheme('no-such-theme'), /未知主题/);
  assert.throws(() => resolveTheme(undefined), /未知主题/);
});
