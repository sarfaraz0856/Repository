import React from 'react';
import {At, Bar, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Tag, Tx, Waves} from '../kit';
import {loc} from '../tl';

const {c} = loc('s9');

/** Chapter 9 – mobile data vs Wi-Fi */
export const S9: React.FC<{f: number}> = ({f}) => {
  const hi = f >= c(4) && f < c(5);
  const hot = f >= c(8);
  const crowd = f >= c(6);
  return (
    <Frame title="Explainer · Mobile data vs Wi-Fi" no={9} head="No Wi-Fi outside? Mobile data takes over" f={f}>
      <Box x={80} y={270} w={1760} h={470} pad={0} />
      {/* row 1: Wi-Fi */}
      <At x={110} y={292} t={pop(f, c(1))}><Pill c={K.blue} solid s={24}>At home · Wi-Fi</Pill></At>
      <Waves x={520} y={400} f={f} r={230} from={150} to={210} c={K.blue} t={pop(f, c(1))} />
      <Node x={280} y={400} n="phone" c={K.blue} size={84} t={pop(f, c(1))} />
      <Node x={520} y={400} n="router" c={K.blue} size={84} t={pop(f, c(1))} />
      <Link a={[570, 400]} b={[1560, 400]} f={f} dots={4} c={K.green} t={pop(f, c(1))} />
      {/* row 2: mobile */}
      <At x={110} y={520} t={pop(f, c(2))}><Pill c={K.coral} solid s={24}>Outside · Mobile data (4G / 5G)</Pill></At>
      <Waves x={760} y={620} f={f} r={470} from={165} to={195} c={K.coral} t={pop(f, c(2))} />
      <Node x={280} y={630} n={hot ? 'router' : 'phone'} c={K.coral} size={84} t={pop(f, c(1) + 60)} ring={hot ? 1 : 0} />
      <Node x={760} y={620} n="tower" c={K.coral} size={96} t={pop(f, c(2))} />
      <Link a={[815, 620]} b={[1480, 620]} f={f} dots={3} c={K.green} t={pop(f, c(3))} />
      <Link a={[1480, 620]} b={[1560, 440]} f={f} c={K.green} t={pop(f, c(3) + 16)} />
      <Node x={1660} y={400} n="globe" label="Internet" sub="the same network" c={K.green} size={120} />
      <At x={900} y={335} t={pop(f, c(3))}><Tx s={24} w={700} c={K.green}>Fiber cable</Tx></At>
      <At x={980} y={640} t={pop(f, c(3))}><Tx s={24} w={700} c={K.green}>Fiber cable from the tower</Tx></At>
      {/* only the last hop is wireless */}
      {hi && <><div style={{position: 'absolute', left: 215, top: 340, width: 370, height: 120, borderRadius: 24, border: `4px dashed ${K.blue}`, opacity: pop(f, c(4))}} /><div style={{position: 'absolute', left: 215, top: 560, width: 610, height: 130, borderRadius: 24, border: `4px dashed ${K.coral}`, opacity: pop(f, c(4) + 20)}} /></>}
      {hot && <><Waves x={280} y={630} f={f} r={150} from={200} to={340} c={K.purple} /><Node x={150} y={690} n="laptop" c={K.purple} size={64} t={pop(f, c(8) + 30)} /></>}
      {/* bottom cards */}
      <Fact t={pop(f, c(4), c(5))} n="wifi" y={780}>Only the last hop is wireless · everything else is cable</Fact>
      <Box x={80} y={770} w={860} h={200} t={pop(f, c(5), c(8))} pad={24}>
        <Tag>Range</Tag>
        <div style={{display: 'grid', gridTemplateColumns: '210px 1fr 190px', alignItems: 'center', rowGap: 14, marginTop: 12, fontSize: 26, fontWeight: 700, color: K.ink}}>
          <span>Wi-Fi router</span><Bar p={0.06 * pop(f, c(5) + 40)} c={K.blue} /><span style={{textAlign: 'right', color: K.sub}}>a few metres</span>
          <span>Mobile tower</span><Bar p={pop(f, c(5) + 120, 1e9, 40)} c={K.coral} /><span style={{textAlign: 'right', color: K.sub}}>several km</span>
        </div>
      </Box>
      <Box x={980} y={770} w={860} h={200} t={pop(f, c(6), c(8))} pad={24} border={f >= c(7) ? K.red : undefined}>
        <Tag c={f >= c(7) ? K.red : K.faint}>{f >= c(7) ? 'Crowded place → mobile data slows down' : 'Who shares it?'}</Tag>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 10}}>
          <div><div style={{display: 'flex', gap: 4}}>{[0, 1, 2, 3].map((k) => <Ico key={k} n="user" size={34} c={K.blue} sw={2.2} />)}</div><Tx s={22} c={K.sub}>Wi-Fi: your home</Tx></div>
          <div><div style={{display: 'flex', flexWrap: 'wrap', width: 470, gap: 2}}>{Array.from({length: 30}).map((_, k) => <span key={k} style={{opacity: crowd ? ip(f, [c(6) + 60 + k * 3, c(6) + 70 + k * 3], [0, 1]) : 0}}><Ico n="user" size={27} c={K.coral} sw={2.2} /></span>)}</div><Tx s={22} c={K.sub}>Tower: hundreds of people at once</Tx></div>
        </div>
      </Box>
      <Fact t={pop(f, c(8))} n="router" c={K.purple} y={800}>Hotspot on → your phone becomes a small Wi-Fi router</Fact>
    </Frame>
  );
};
