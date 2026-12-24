import {useCurrentFrame, useVideoConfig, spring, interpolate} from 'remotion';

// 单句歌词：逐字弹簧弹跳入场，唱完后淡出
export const LyricLine = ({text, startFrame, endFrame, accent}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - startFrame;
  if (local < 0 || frame > endFrame + fps * 0.4) return null;
  const fadeOut = interpolate(frame, [endFrame, endFrame + fps * 0.4], [1, 0], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
  return (
    <div style={{display:'flex', justifyContent:'center', opacity:fadeOut, padding:'0 48px'}}>
      {[...text].map((ch, i) => {
        const s = spring({frame: local - i * 3, fps, config:{damping:12, stiffness:120}});
        return (
          <span key={i} style={{
            fontSize:54, fontWeight:700, color:'#fff', lineHeight:1.4,
            textShadow:`0 2px 18px rgba(0,0,0,.55), 0 0 2px ${accent}`,
            transform:`translateY(${(1 - s) * 46}px) scale(${0.6 + 0.4 * s}) rotate(${(1 - s) * -6}deg)`,
            opacity:s, display:'inline-block',
          }}>{ch}</span>
        );
      })}
    </div>
  );
};
