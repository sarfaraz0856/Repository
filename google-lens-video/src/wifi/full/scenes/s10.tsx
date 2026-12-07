import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Pill, pop, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s10');
const Gauge: React.FC<{v: number; max: number; col: string}> = ({v, max, col}) => {
  const a = -210 + 240 * Math.min(1, v / max), R = 190;
  const pt = (deg: number, r: number) => [260 + r * Math.cos((deg * Math.PI) / 180), 250 + r * Math.sin((deg * Math.PI) / 180)];
  const [sx, sy] = pt(-210, R), [ex, ey] = pt(30, R), [vx, vy] = pt(a, R), [nx, ny] = pt(a, R - 40);
  return (
    <svg width={520} height={400} viewBox="0 0 520 400">
      <path d={`M${sx} ${sy} A${R} ${R} 0 1 1 ${ex} ${ey}`} stroke="#E3E8F1" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${sx} ${sy} A${R} ${R} 0 ${a + 210 > 180 ? 1 : 0} 1 ${vx} ${vy}`} stroke={col} strokeWidth={30} fill="none" strokeLinecap="round" />
      <line x1={260} y1={250} x2={nx} y2={ny} stroke={K.ink} strokeWidth={9} strokeLinecap="round" /><circle cx={260} cy={250} r={17} fill={K.ink} />
    </svg>
  );
};

/** Chapter 10 – speed test lab */
export const S10: React.FC<{f: number}> = ({f}) => {
  const phase = f >= c(5) ? 2 : f >= c(4) ? 1 : 0;
  const dl = ip(f, [c(3), c(3) + 70], [0, 96.4]) + (f > c(3) + 70 ? Math.sin(f / 5) * 0.6 : 0);
  const ul = ip(f, [c(4), c(4) + 70], [0, 48.2]);
  const ping = Math.round(ip(f, [c(5), c(5) + 40], [0, 12]));
  const T = [['Download', 'down', K.blue, `${dl.toFixed(1)}`, 'Mbps', 'Internet → your device', 'Watching video', c(3)], ['Upload', 'up', K.purple, `${ul.toFixed(1)}`, 'Mbps', 'Your device → Internet', 'Video calls', c(4)], ['Ping', 'refresh', K.coral, `${ping}`, 'ms', 'Round-trip time of a packet', 'Lower is better', c(5)]] as const;
  return (
    <Frame title="Speed Test Lab" no={10} head="Speed Test Lab: reading the numbers" f={f}>
      <View f={f} a={0} z={c(6) - 6}>
        <Box x={80} y={270} w={620} h={660} t={pop(f, c(1))}>
          <Tag>Speed test · SBK Fibernet (illustrative)</Tag>
          <Gauge v={phase === 0 ? dl : phase === 1 ? ul : 100 - ping * 5} max={100} col={[K.blue, K.purple, K.coral][phase]} />
          <div style={{textAlign: 'center', marginTop: -90}}>
            <Tx head s={86} w={800} style={{lineHeight: 1}}>{phase === 0 ? dl.toFixed(1) : phase === 1 ? ul.toFixed(1) : ping}</Tx>
            <Tx s={28} w={700} c={K.sub}>{phase === 2 ? 'ms · Ping' : phase === 1 ? 'Mbps · Upload' : 'Mbps · Download'}</Tx>
          </div>
        </Box>
        {T.map(([n, ic, col, v, u, d1, d2, a], i) => {
          const act = phase === i && f >= c(3);
          return (
            <Box key={n} x={730} y={270 + i * 224} w={1110} h={204} t={pop(f, c(2) + 30 + i * 30)} border={act ? col : undefined} pad={26}>
              <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
                <div style={{width: 96, height: 96, borderRadius: 26, background: `${col}22`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Ico n={ic} size={58} c={col} sw={2.4} /></div>
                <div style={{flex: 1}}><Tx head s={46} w={800}>{n}</Tx><div style={{opacity: pop(f, a + 10)}}><Tx s={27} w={600}>{d1}</Tx><Tx s={24} c={K.sub}>{d2}</Tx></div></div>
                <div style={{textAlign: 'right', opacity: f >= a ? 1 : 0.25}}><Tx head s={64} w={800} c={col} style={{lineHeight: 1}}>{f >= a ? v : '—'}</Tx><Tx s={24} w={700} c={K.sub}>{u}</Tx></div>
              </div>
            </Box>
          );
        })}
      </View>
      <View f={f} a={c(6) - 6}>
        <Box x={80} y={270} w={860} h={300} t={pop(f, c(6))} border={K.red}>
          <Tag c={K.red}>Often confused</Tag>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 14}}>
            <div><Tx head s={84} w={800} c={K.blue} style={{lineHeight: 1}}>Mb</Tx><Tx s={26} w={700}>megabit · speed</Tx></div>
            <Tx head s={90} w={800} c={K.red}>≠</Tx>
            <div><Tx head s={84} w={800} c={K.purple} style={{lineHeight: 1}}>MB</Tx><Tx s={26} w={700}>megabyte · file size</Tx></div>
          </div>
        </Box>
        <Box x={80} y={600} w={860} h={330} t={pop(f, c(7))}>
          <Tag>1 byte = 8 bits</Tag>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 20}}>
            {Array.from({length: 8}).map((_, k) => <div key={k} style={{width: 56, height: 56, borderRadius: 12, background: K.blue, opacity: pop(f, c(7) + 60 + k * 6), color: '#fff', fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>bit</div>)}
            <Tx s={50} w={800} style={{margin: '0 6px'}}>=</Tx>
            <div style={{width: 150, height: 76, borderRadius: 16, background: K.purple, color: '#fff', fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: pop(f, c(7) + 130)}}>1 byte</div>
          </div>
          <Tx s={26} c={K.sub} style={{marginTop: 22}}>Speed is measured in megabits, file size in megabytes</Tx>
        </Box>
        <Box x={970} y={270} w={870} h={300} t={pop(f, c(8))} border={K.green}>
          <Tag c={K.green}>A 100 Mbps plan</Tag>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14, fontFamily: 'Inter', fontWeight: 800, color: K.ink}}>
            <span style={{fontSize: 64}}>100</span><span style={{fontSize: 44, color: K.sub}}>÷ 8 =</span><span style={{fontSize: 84, color: K.green, opacity: pop(f, c(8) + 110)}}>12.5</span><span style={{fontSize: 34, color: K.sub, opacity: pop(f, c(8) + 110)}}>MB per second</span>
          </div>
          <Tx s={26} c={K.sub} style={{marginTop: 8}}>That is the fastest a file can download</Tx>
        </Box>
        <Box x={970} y={600} w={870} h={150} t={pop(f, c(9))} pad={24}>
          <div style={{display: 'flex', gap: 20, alignItems: 'center'}}><Pill c={K.blue} s={30}>HD video ≈ 5 Mbps</Pill><span style={{opacity: pop(f, c(9) + 110)}}><Pill c={K.purple} s={30}>4K video ≈ 20 Mbps</Pill></span></div>
        </Box>
        <Box x={970} y={780} w={870} h={150} t={pop(f, c(10))} pad={22}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            {(['phone', 'laptop', 'tv', 'phone'] as const).map((n, k) => <div key={k} style={{flex: 1, opacity: pop(f, c(10) + 50 + k * 22), textAlign: 'center', padding: '8px 0', borderRadius: 16, background: `${[K.blue, K.purple, K.coral, K.green][k]}1F`}}><Ico n={n} size={40} c={[K.blue, K.purple, K.coral, K.green][k]} sw={2} /><div style={{fontSize: 22, fontWeight: 800, color: K.ink}}>25 Mbps</div></div>)}
            <Tx s={24} w={600} c={K.sub} style={{width: 250}}>The plan is shared by every device</Tx>
          </div>
        </Box>
      </View>
    </Frame>
  );
};
void At; void Fact;
