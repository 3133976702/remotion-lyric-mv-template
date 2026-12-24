import test from 'node:test';
import assert from 'node:assert/strict';
import {CONFIG, validateLyrics, activeLineIndex} from '../src/config.js';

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
