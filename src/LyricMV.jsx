import {AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';
import {CONFIG, resolveTheme, validateLyrics} from './config.js';
import {Stars, Snow} from './components/Particles.jsx';
import {LyricLine} from './components/LyricLine.jsx';

validateLyrics(CONFIG.lyrics, CONFIG.durationInSeconds);

export const LyricMV = ({theme} = {}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const {colors, particles} = resolveTheme(theme || CONFIG.theme, CONFIG);
  const titleIn = spring({frame: frame - 6, fps, config:{damping:14, stiffness:80}});
  const lineWidth = interpolate(frame, [20, 55], [0, 220], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  const seconds = frame / fps;
  return (
    <AbsoluteFill style={{background:`linear-gradient(180deg, ${colors.bgTop}, ${colors.bgBottom})`, fontFamily:'sans-serif'}}>
      <Stars count={particles.stars} width={CONFIG.width} height={CONFIG.height} />
      <Snow count={particles.snow} width={CONFIG.width} height={CONFIG.height} />
      <div style={{position:'absolute', top:180, width:'100%', textAlign:'center', opacity:titleIn, transform:`translateY(${(1-titleIn)*30}px)`}}>
        <div style={{fontSize:76, fontWeight:800, color:colors.text, letterSpacing:8}}>{CONFIG.title}</div>
        <div style={{margin:'22px auto 14px', height:3, width:lineWidth, background:colors.accent, borderRadius:2}} />
        <div style={{fontSize:24, color:colors.accent, letterSpacing:6}}>{CONFIG.subtitle}</div>
      </div>
      <div style={{position:'absolute', bottom:300, width:'100%'}}>
        {CONFIG.lyrics.map((line, i) => {
          const next = CONFIG.lyrics[i + 1];
          const end = next ? next.start : CONFIG.durationInSeconds;
          return <LyricLine key={i} text={line.text} accent={colors.accent}
            startFrame={Math.round(line.start * fps)} endFrame={Math.round(end * fps)} />;
        })}
      </div>
      <div style={{position:'absolute', bottom:64, width:'100%', textAlign:'center', fontSize:22, color:'rgba(255,255,255,.65)'}}>
        {seconds.toFixed(1)}s / {CONFIG.durationInSeconds}s
      </div>
    </AbsoluteFill>
  );
};
