import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Tag, Tx, View, Waves} from '../kit';
import {loc} from '../tl';

const {c} = loc('s2');
const DOTS: [number, number][] = Array.from({length: 24}).map((_, i) => [1090 + (i % 6) * 134 + ((i * 37) % 50) - 25, 360 + Math.floor(i / 6) * 160 + ((i * 53) % 60) - 30]);
const NB = (i: number) => [i % 6 < 5 ? i + 1 : -1, i + 6 < 24 ? i + 6 : -1, i % 6 < 5 && i + 7 < 24 && i % 2 ? i + 7 : -1].filter((k) => k >= 0);

/** Chapter 2 – Wi-Fi and Internet are not the same thing */
export const S2: React.FC<{f: number}> = ({f}) => {
  const broken = ip(f, [c(7) + 50, c(7) + 70], [0, 1]);
  return (
    <Frame title="Explainer · Wi-Fi vs Internet" no={2} head="Wi-Fi and Internet are not the same" f={f}>
      <View f={f} a={0} z={c(5) - 6}>
        <Box x={80} y={270} w={400} h={250} t={pop(f, c(1) + 20)} border={K.blue}>
          <Ico n="wifi" size={84} c={K.blue} sw={2} /><Tx head s={54} w={800} style={{marginTop: 10}}>Wi-Fi</Tx>
        </Box>
        <At x={496} y={350} t={pop(f, c(1) + 70)}><Tx head s={90} w={800} c={K.red}>≠</Tx></At>
        <Box x={580} y={270} w={400} h={250} t={pop(f, c(1) + 50)} border={K.green}>
          <Ico n="globe" size={84} c={K.green} sw={2} /><Tx head s={54} w={800} style={{marginTop: 10}}>Internet</Tx>
        </Box>
        <Box x={80} y={560} w={900} t={pop(f, c(2))}>
          <Tag c={K.green}>Internet</Tag>
          <Tx s={36} w={700} style={{marginTop: 8}}>A giant network of billions of connected computers</Tx>
          <div style={{display: 'flex', gap: 14, marginTop: 20, flexWrap: 'wrap'}}>
            {([['phone', 'Phones'], ['laptop', 'Laptops'], ['server', 'Servers']] as const).map(([n, t], i) => (
              <span key={n} style={{opacity: pop(f, c(3) + i * 18)}}><Pill c={[K.blue, K.purple, K.coral][i]} s={26}><Ico n={n} size={30} c={[K.blue, K.purple, K.coral][i]} sw={2.2} />{t}</Pill></span>
            ))}
          </div>
          <div style={{marginTop: 20, opacity: pop(f, c(4))}}><Tx s={28} c={K.sub}>Joined mostly by cables · under the ground and under the sea</Tx></div>
        </Box>
        {/* world network */}
        <Box x={1010} y={270} w={830} h={650} t={pop(f, c(2) - 10)} pad={0} bg="#EAF2FF" style={{overflow: 'hidden'}}>
          <svg width={830} height={650} style={{position: 'absolute', inset: 0}}>
            {DOTS.map((p, i) => NB(i).map((k, j) => { const q = DOTS[k];
              const t = ip(f, [c(2) + i * 4, c(2) + i * 4 + 20], [0, 1]);
              const cable = f >= c(4);
              return <line key={`${i}-${j}`} x1={p[0] - 1010} y1={p[1] - 270} x2={p[0] - 1010 + (q[0] - p[0]) * t} y2={p[1] - 270 + (q[1] - p[1]) * t} stroke={cable ? K.blue : '#A9C1E8'} strokeWidth={cable ? 3.5 : 2.5} opacity={0.75} />;
            }))}
            {DOTS.map((p, i) => <circle key={i} cx={p[0] - 1010} cy={p[1] - 270} r={(i % 5 === 0 ? 15 : 9) * ip(f, [c(2) + i * 4, c(2) + i * 4 + 12], [0, 1])} fill={i % 5 === 0 ? K.coral : i % 2 ? K.blue : K.purple} stroke="#fff" strokeWidth={3} />)}
            {DOTS.map((p, i) => { const q = DOTS[NB(i)[0] ?? i]; const u = ((f + i * 23) % 70) / 70; return f > c(3) ? <circle key={'m' + i} cx={p[0] - 1010 + (q[0] - p[0]) * u} cy={p[1] - 270 + (q[1] - p[1]) * u} r={5} fill="#fff" stroke={K.green} strokeWidth={3} /> : null; })}
          </svg>
        </Box>
      </View>
      <View f={f} a={c(5) - 6} z={c(9) - 6}>
        {/* device ~~ router —— ISP —— internet */}
        <Box x={80} y={270} w={1760} h={520} pad={0} />
        <div style={{position: 'absolute', left: 110, top: 300, width: 500, height: 460, borderRadius: 22, background: `${K.blue}14`, border: `3px dashed ${K.blue}`, opacity: pop(f, c(5) + 20)}} />
        <At x={110} y={316} w={500} center t={pop(f, c(5) + 20)}><Pill c={K.blue} solid s={26}>{f >= c(6) + 50 ? 'Your lane = Wi-Fi' : 'Wi-Fi · last few metres'}</Pill></At>
        <div style={{position: 'absolute', left: 640, top: 300, width: 1170, height: 460, borderRadius: 22, background: `${K.green}12`, border: `3px dashed ${K.green}`, opacity: pop(f, c(6))}} />
        <At x={640} y={316} w={1170} center t={pop(f, c(6))}><Pill c={K.green} solid s={26}>Highway = Internet</Pill></At>
        <Waves x={470} y={560} f={f} t={pop(f, c(5) + 10)} r={250} from={130} to={230} />
        <Link a={[540, 560]} b={[880, 560]} f={f} dots={broken > 0.5 ? 0 : 2} c={broken > 0.5 ? K.red : K.green} dash={broken > 0.5} />
        <Link a={[960, 560]} b={[1280, 560]} f={f} dots={broken > 0.5 ? 0 : 2} c={K.green} op={1 - 0.6 * broken} />
        <Link a={[1360, 560]} b={[1640, 560]} f={f} dots={broken > 0.5 ? 0 : 2} c={K.green} op={1 - 0.6 * broken} />
        <Node x={230} y={560} n="phone" label="Your device" c={K.blue} />
        <Node x={470} y={560} n="router" label="Router" c={K.blue} />
        <Node x={920} y={560} n="building" label="Internet company" c={K.green} dim={broken} />
        <Node x={1320} y={560} n="server" label="Networks" c={K.green} dim={broken} />
        <Node x={1680} y={560} n="globe" label="The world" c={K.green} dim={broken} />
        {broken > 0 && <At x={672} y={510} t={broken}><div style={{width: 80, height: 80, borderRadius: 40, background: K.red, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 10px ${K.red}33`}}><Ico n="cross" size={48} c="#fff" sw={3} /></div></At>}
        <Box x={80} y={820} w={860} t={pop(f, c(7))} pad={24}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico n="wifi" size={54} c={K.green} sw={2.4} /><Tx s={32} w={700}>Wi-Fi signal: Full</Tx><Pill c={K.green} s={22}>Connected</Pill></div>
        </Box>
        <Box x={980} y={820} w={860} t={pop(f, c(7) + 50)} pad={24} border={K.red}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico n="globe" size={54} c={K.red} sw={2.2} /><Tx s={32} w={700}>No Internet</Tx><Pill c={K.red} s={22}>{f >= c(8) ? 'Lane is fine · highway link is broken' : 'Not reachable'}</Pill></div>
        </Box>
      </View>
      <View f={f} a={c(9) - 6}>
        <Box x={360} y={300} w={1200} h={460} t={pop(f, c(9))} pad={50}>
          <Tag c={K.green}>Who gives you Internet?</Tag>
          <Tx head s={130} w={800} c={K.green} style={{marginTop: 6, lineHeight: 1.1}}>ISP</Tx>
          <div style={{display: 'flex', gap: 14, marginTop: 10}}>{['Internet', 'Service', 'Provider'].map((w, i) => <span key={w} style={{opacity: pop(f, c(9) + 70 + i * 16)}}><Tx s={50} w={700}>{w}</Tx></span>)}</div>
          <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, opacity: pop(f, c(9) + 130)}}><Ico n="building" size={44} c={K.sub} /><Tx s={30} c={K.sub}>Example on this screen: SBK Fibernet (illustrative name)</Tx></div>
        </Box>
        <Fact t={pop(f, c(10))} n="mail" y={830}>Next: how data actually moves on this network</Fact>
      </View>
    </Frame>
  );
};
