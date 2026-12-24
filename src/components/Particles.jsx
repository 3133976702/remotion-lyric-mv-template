import {AbsoluteFill, useCurrentFrame, random} from 'remotion';

// 星点背景：固定种子随机，每帧位置稳定、只闪烁
export const Stars = ({count = 130, width = 720, height = 1280}) => {
  const frame = useCurrentFrame();
  const stars = Array.from({length: count}, (_, i) => {
    const x = random(`sx${i}`) * width;
    const y = random(`sy${i}`) * height * 0.75;
    const r = 0.8 + random(`sr${i}`) * 2.2;
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / 18 + i * 1.7));
    return <circle key={i} cx={x} cy={y} r={r} fill="#dbeafe" opacity={tw * 0.9} />;
  });
  return <svg width={width} height={height} style={{position:'absolute'}}>{stars}</svg>;
};

// 雪花/粒子下落：速度、大小、透明度各不相同，带横向摆动
export const Snow = ({count = 110, width = 720, height = 1280}) => {
  const frame = useCurrentFrame();
  const flakes = Array.from({length: count}, (_, i) => {
    const speed = 1.1 + random(`fv${i}`) * 2.4;
    const size = 2 + random(`fs${i}`) * 5;
    const x0 = random(`fx${i}`) * width;
    const y = ((random(`fy${i}`) * height + frame * speed) % (height + 60)) - 30;
    const x = x0 + Math.sin(frame / 22 + i) * 16;
    const op = 0.35 + random(`fo${i}`) * 0.6;
    return <div key={i} style={{position:'absolute', left:x, top:y, width:size, height:size, borderRadius:'50%', background:'white', opacity:op, filter:'blur(0.6px)'}} />;
  });
  return <AbsoluteFill>{flakes}</AbsoluteFill>;
};
