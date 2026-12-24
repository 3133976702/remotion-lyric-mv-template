import {Composition} from 'remotion';
import {LyricMV} from './LyricMV.jsx';
import {CONFIG, THEMES} from './config.js';

const durationInFrames = CONFIG.durationInSeconds * CONFIG.fps;

export const Root = () => (
  <>
    <Composition id="LyricMV" component={LyricMV}
      durationInFrames={durationInFrames}
      fps={CONFIG.fps} width={CONFIG.width} height={CONFIG.height}
      defaultProps={{theme: CONFIG.theme}} />
    {Object.keys(THEMES).map((name) => (
      <Composition key={name} id={`LyricMV-${name}`} component={LyricMV}
        durationInFrames={durationInFrames}
        fps={CONFIG.fps} width={CONFIG.width} height={CONFIG.height}
        defaultProps={{theme: name}} />
    ))}
  </>
);
