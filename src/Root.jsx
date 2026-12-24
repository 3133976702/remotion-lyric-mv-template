import {Composition} from 'remotion';
import {LyricMV} from './LyricMV.jsx';
import {CONFIG} from './config.js';
export const Root = () => (
  <Composition id="LyricMV" component={LyricMV}
    durationInFrames={CONFIG.durationInSeconds * CONFIG.fps}
    fps={CONFIG.fps} width={CONFIG.width} height={CONFIG.height} />
);
