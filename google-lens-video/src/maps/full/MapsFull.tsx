import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, ip} from '../../anim';
import {SampleScene} from '../MapsSample';
import {C, Paper, useMapFonts} from '../world';
import {FT} from './tl';
import {SCENES} from './scenes';

/** scene transition: a paper sheet with a terracotta edge sweeps across (direction alternates per scene) */
const Wipe: React.FC<{p: number; dir: number}> = ({p, dir}) => {
  if (p <= 0 || p >= 1) return null;
  const x = dir > 0 ? -2400 + p * 4400 : 2000 - p * 4400;
  return (
    <div style={{position: 'absolute', top: -200, left: x, width: 2300, height: 1500, transform: 'rotate(8deg)', zIndex: 100}}>
      <div style={{position: 'absolute', inset: 0, background: C.paper2}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, [dir > 0 ? 'right' : 'left']: 0, width: 46, background: C.terracotta}} />
      <div style={{position: 'absolute', top: 0, bottom: 0, [dir > 0 ? 'right' : 'left']: 46, width: 18, background: C.ink}} />
    </div>
  );
};

export const MapsFull: React.FC = () => {
  useMapFonts();
  const f = useCurrentFrame();
  const total = FT.durationInFrames;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: C.paper}}>
      <Audio src={staticFile('maps/full_soundtrack.wav')} />
      <Paper />
      {FT.scenes.map((s, i) => {
        const lf = f - s.from;
        if (lf < -14 || lf >= s.dur + 14) return null;
        const vis = Math.min(ip(lf, [-14, 2], [0, 1]), ip(lf, [s.dur - 2, s.dur + 14], [1, 0]));
        if (s.id === 's1') return <AbsoluteFill key={s.id} style={{opacity: vis}}><SampleScene f={f} full /></AbsoluteFill>;
        const Sc = SCENES[s.id];
        return <AbsoluteFill key={s.id} style={{opacity: vis}}><Sc f={Math.max(0, lf)} /></AbsoluteFill>;
      })}
      {FT.scenes.slice(1).map((s, i) => <Wipe key={s.id} p={ip(f, [s.from - 16, s.from + 16], [0, 1], EIO)} dir={i % 2 ? -1 : 1} />)}
      <AbsoluteFill style={{background: C.ink, opacity: ip(f, [total - 40, total - 1], [0, 1], EIO)}} />
    </AbsoluteFill>
  );
};
