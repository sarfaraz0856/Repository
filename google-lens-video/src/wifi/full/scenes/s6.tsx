import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Node, Pill, pop, Tag, Tx, View, Waves} from '../kit';
import {loc} from '../tl';

const {c} = loc('s6');
const BITS = [1, 0, 1, 1, 0, 0, 1, 0];
const sine = (w: number, h: number, cyc: number, ph: number, amp = 1) => Array.from({length: 121}).map((_, i) => `${i ? 'L' : 'M'}${(i / 120) * w} ${h / 2 + (h / 2 - 6) * amp * Math.sin((i / 120) * cyc * 2 * Math.PI - ph)}`).join(' ');
/** wave whose phase flips with each bit (simple picture of modulation) */
const modWave = (w: number, h: number, ph: number) => Array.from({length: 241}).map((_, i) => { const u = i / 240, b = BITS[Math.min(7, Math.floor(u * 8))]; return `${i ? 'L' : 'M'}${u * w} ${h / 2 + (h / 2 - 6) * (b ? 1 : 0.35) * Math.sin(u * 32 * Math.PI - ph)}`; }).join(' ');

/** Chapter 6 – radio waves, 2.4 GHz vs 5 GHz */
export const S6: React.FC<{f: number}> = ({f}) => {
  const mw = f >= c(11);
  const bars = mw ? 1 : 3;
  // floor plan: 3 rooms, router in the left one
  const RX = 330, RY = 620;
  return (
    <Frame title="Explainer · Radio waves" no={6} head="How Wi-Fi travels through the air" f={f}>
      <View f={f} a={0} z={c(6) - 6}>
        <Box x={80} y={270} w={860} h={660} pad={0} />
        <Waves x={300} y={600} f={f} t={pop(f, c(2))} r={520} n={5} from={-50} to={50} />
        <Node x={300} y={600} n="router" label="Router" sub="antenna sends radio waves" c={K.blue} size={130} t={pop(f, c(1))} />
        <Node x={780} y={600} n="phone" label="Phone" sub={f >= c(5) ? 'antenna catches them' : ''} c={K.green} size={120} t={pop(f, c(1) + 20)} ring={f >= c(5) ? 1 : 0} />
        <Box x={970} y={270} w={870} h={300} t={pop(f, c(3))}>
          <Tag>Same kind of waves · very different frequency</Tag>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}><Pill c={K.coral} s={24} style={{width: 210, justifyContent: 'center'}}>FM radio</Pill><svg width={560} height={70}><path d={sine(560, 70, 3, f / 8)} stroke={K.coral} strokeWidth={5} fill="none" /></svg></div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}><Pill c={K.blue} s={24} style={{width: 210, justifyContent: 'center'}}>Wi-Fi</Pill><svg width={560} height={70}><path d={sine(560, 70, 22, f / 3)} stroke={K.blue} strokeWidth={4} fill="none" /></svg></div>
        </Box>
        <Box x={970} y={600} w={870} h={330} t={pop(f, c(4))} border={K.blue}>
          <Tag c={K.blue}>Data = 0s and 1s → small changes in the wave</Tag>
          <div style={{display: 'flex', marginTop: 16}}>{BITS.map((b2, i) => <div key={i} style={{width: 101, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: b2 ? K.blue : K.faint, opacity: pop(f, c(4) + 30 + i * 8)}}>{b2}</div>)}</div>
          <svg width={808} height={90} style={{marginTop: 6}}><path d={modWave(808, 90, f / 4)} stroke={K.blue} strokeWidth={4} fill="none" /></svg>
          <div style={{marginTop: 8, opacity: pop(f, c(5))}}><Pill c={K.green} s={24}><Ico n="check" size={26} c={K.green} sw={3} />Phone turns the waves back into 0s and 1s</Pill></div>
        </Box>
      </View>
      <View f={f} a={c(6) - 6}>
        {/* floor plan */}
        <Box x={80} y={270} w={1100} h={660} pad={0} style={{overflow: 'hidden'}}>
          <svg width={1100} height={660} style={{position: 'absolute', inset: 0}}>
            <rect x={40} y={70} width={1020} height={540} rx={14} fill="#FAFBFE" stroke="#B8C2D6" strokeWidth={8} />
            <line x1={420} y1={70} x2={420} y2={610} stroke="#B8C2D6" strokeWidth={14} /><line x1={760} y1={70} x2={760} y2={610} stroke="#B8C2D6" strokeWidth={14} />
            {/* 2.4 GHz: big reach */}
            {f >= c(7) && [0, 1, 2, 3].map((k) => { const u = (f / 60 + k / 4) % 1; return <circle key={k} cx={RX - 80} cy={RY - 270} r={40 + u * 900} fill="none" stroke={K.yellow} strokeWidth={7 * (1 - 0.4 * u)} opacity={(1 - u) * 0.7 * pop(f, c(7))} />; })}
            {/* 5 GHz: short reach */}
            {f >= c(8) && [0, 1, 2].map((k) => { const u = (f / 34 + k / 3) % 1; return <circle key={k} cx={RX - 80} cy={RY - 270} r={30 + u * 330} fill="none" stroke={K.purple} strokeWidth={8 * (1 - 0.4 * u)} opacity={(1 - u) * 0.8 * pop(f, c(8))} />; })}
          </svg>
          <Tag style={{position: 'absolute', left: 60, top: 26}}>Your home · router in the first room</Tag>
          {['Room 1', 'Room 2', 'Room 3'].map((r, i) => <div key={r} style={{position: 'absolute', left: 60 + [0, 380, 720][i], top: 560, fontSize: 22, fontWeight: 700, color: K.faint}}>{r}</div>)}
        </Box>
        <Node x={RX} y={RY} n="router" c={K.blue} size={96} />
        <At x={RX + 20} y={RY + 110} t={pop(f, c(9))}><Pill c={K.purple} solid s={24}>Near: use 5 GHz</Pill></At>
        <Node x={1010} y={RY} n="phone" c={K.sub} size={80} t={pop(f, c(9) + 60)} />
        <At x={870} y={RY + 100} t={pop(f, c(9) + 60)}><Pill c={K.yellow} solid s={24}>Far: use 2.4 GHz</Pill></At>
        <Box x={1210} y={270} w={630} h={200} t={pop(f, c(6) + 50)} border={K.yellow} pad={24}>
          <Tx head s={50} w={800} c={K.yellow}>2.4 GHz</Tx>
          <div style={{opacity: pop(f, c(7))}}><Tx s={27} w={600}>Goes far · passes through walls</Tx><Tx s={25} c={K.sub}>but lower speed</Tx></div>
        </Box>
        <Box x={1210} y={490} w={630} h={200} t={pop(f, c(6) + 90)} border={K.purple} pad={24}>
          <Tx head s={50} w={800} c={K.purple}>5 GHz</Tx>
          <div style={{opacity: pop(f, c(8))}}><Tx s={27} w={600}>Very fast</Tx><Tx s={25} c={K.sub}>but short range · weak through walls</Tx></div>
        </Box>
        <Box x={1210} y={710} w={630} h={220} t={pop(f, c(10))} pad={24} border={mw ? K.red : undefined}>
          <Tag c={mw ? K.red : K.faint}>{mw ? 'Microwave on → Wi-Fi slows down' : '2.4 GHz is crowded'}</Tag>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 14}}>
            <Ico n="bt" size={62} c={K.blue} sw={2} /><Ico n="microwave" size={78} c={mw ? K.red : K.sub} sw={1.7} />
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 7, marginLeft: 20}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: 20, height: 22 + k * 16, borderRadius: 5, background: k < bars ? (mw ? K.red : K.green) : 'rgba(30,40,70,0.12)'}} />)}</div>
            <Tx s={26} w={700} c={mw ? K.red : K.green}>{mw ? 'Slow' : 'OK'}</Tx>
          </div>
        </Box>
      </View>
    </Frame>
  );
};
void ip; void Fact;
