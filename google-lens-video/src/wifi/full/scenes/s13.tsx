import React from 'react';
import {Box, Frame, Ico, K, pop, Tx} from '../kit';
import {loc} from '../tl';

const {c} = loc('s13');
const TIPS: [string, string, string, string][] = [
  ['home', 'Centre of the home, a little high', 'Not in a corner or inside a cupboard', K.blue],
  ['microwave', 'Away from microwave, thick walls, metal', 'They block or disturb the signal', K.coral],
  ['wifi', 'Near: 5 GHz · Far room: 2.4 GHz', 'Pick the band by distance', K.purple],
  ['tv', 'Use a LAN cable for TV and PC', 'A cable is always more reliable than Wi-Fi', K.green],
  ['router', 'Big home? Use Mesh Wi-Fi', '2–3 small routers give even signal everywhere', K.teal],
  ['refresh', 'Keep the router software updated', 'Updates fix bugs and security holes', K.yellow],
];

/** Chapter 13 – home Wi-Fi tips (checklist grid) */
export const S13: React.FC<{f: number}> = ({f}) => (
  <Frame title="Checklist · Faster Wi-Fi at home" no={13} head="6 easy tips for faster Wi-Fi at home" tag="CHECKLIST" f={f}>
    {TIPS.map(([n, t, s, col], i) => {
      const a = c(i + 2), cur = f >= a && f < c(i + 3), done = f >= c(i + 3);
      return (
        <Box key={i} x={80 + (i % 2) * 895} y={280 + Math.floor(i / 2) * 226} w={865} h={206} t={pop(f, a)} pad={26} border={cur ? col : undefined}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24, height: '100%'}}>
            <div style={{position: 'relative', width: 120, height: 120, borderRadius: 32, background: `linear-gradient(140deg, ${col}BB, ${col})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 10px 22px ${col}44`}}>
              <Ico n={n} size={70} c="#fff" sw={1.9} />
              <span style={{position: 'absolute', left: -12, top: -12, width: 46, height: 46, borderRadius: 23, background: done ? K.green : K.ink, color: '#fff', fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #fff'}}>{done ? '✓' : i + 1}</span>
            </div>
            <div><Tx s={34} w={800}>{t}</Tx><Tx s={25} c={K.sub} style={{marginTop: 6}}>{s}</Tx></div>
          </div>
        </Box>
      );
    })}
  </Frame>
);
