import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {EIO, ip} from '../../anim';
import {useFonts} from '../WifiLensSample';
import {WifiLensFullScene} from '../WifiLensPCSample';
import {FT} from './tl';
import {SCENES} from './scenes';

/** Full Wi-Fi & Internet video: scene 1 = approved full-screen sample (no caption strip), then 13 chapters.
 *  Transition: the next "window" slides in from the right while the old one slides away. */
export const WifiFull: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => {
  useFonts();
  const f = useCurrentFrame();
  const total = FT.durationInFrames;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#DFE5EF'}}>
      {withAudio && <Audio src={staticFile('wifi/full_soundtrack.wav')} />}
      {FT.scenes.map((s, i) => {
        const lf = f - s.from;
        if (lf < -10 || lf >= s.dur + 10) return null;
        const inn = i === 0 ? 1 : ip(lf, [-10, 10], [0, 1], EIO), out = i === FT.scenes.length - 1 ? 0 : ip(lf, [s.dur - 10, s.dur + 10], [0, 1], EIO);
        const st: React.CSSProperties = {transform: `translateX(${(1 - inn) * 1920 - out * 480}px) scale(${1 - 0.06 * out})`, opacity: 1 - out * 0.6, boxShadow: '-30px 0 80px rgba(30,45,90,0.25)', zIndex: i};
        if (s.id === 's1') return <AbsoluteFill key={s.id} style={st}><WifiLensFullScene f={f} caps={false} full /></AbsoluteFill>;
        const Sc = SCENES[s.id];
        return <AbsoluteFill key={s.id} style={st}>{Sc ? <Sc f={Math.max(0, lf)} /> : null}</AbsoluteFill>;
      })}
      <AbsoluteFill style={{background: '#05070C', opacity: ip(f, [total - 40, total - 1], [0, 1], EIO), zIndex: 99}} />
    </AbsoluteFill>
  );
};
