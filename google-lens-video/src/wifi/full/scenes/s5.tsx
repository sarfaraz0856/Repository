import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Tag, Tx} from '../kit';
import {loc} from '../tl';

const {c} = loc('s5');

/** Chapter 5 – inside the home: fibre → ONT → router → devices */
export const S5: React.FC<{f: number}> = ({f}) => {
  const merge = ip(f, [c(10) + 30, c(10) + 70], [0, 1]);
  const DEV: [string, string, number, string][] = [['phone', 'Phone', 380, K.blue], ['laptop', 'Laptop', 580, K.purple], ['tv', 'TV', 780, K.coral]];
  const turn = Math.floor(Math.max(0, f - c(9)) / 50) % 3;
  return (
    <Frame title="Explainer · Inside your home" no={5} head="From the street cable to your devices" f={f}>
      <Box x={80} y={270} w={1760} h={700} pad={0} />
      {/* street → fibre */}
      <Link a={[150, 580]} b={[560 + 250 * merge, 580]} t={pop(f, c(2))} f={f} dots={3} c={K.yellow} w={8} />
      <Node x={150} y={580} n="building" label="Street" sub="Internet company" c={K.sub} size={96} t={pop(f, c(1))} />
      <At x={250} y={500} t={pop(f, c(2))}><Pill c={K.yellow} solid s={24}>Fiber cable</Pill></At>
      {/* fibre close-up */}
      <Box x={130} y={750} w={520} t={pop(f, c(3), c(6))} pad={20} border={K.yellow}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <svg width={150} height={90} viewBox="0 0 150 90">
            <rect x={0} y={25} width={150} height={40} rx={20} fill="#2B2F37" /><rect x={0} y={37} width={150} height={16} fill="#BFE4FF" />
            {[0, 1, 2].map((k) => <circle key={k} cx={((f * 4 + k * 50) % 150)} cy={45} r={7} fill="#fff" stroke={K.yellow} strokeWidth={3} />)}
          </svg>
          <div><Tx s={27} w={700}>Glass thread, thin as a hair</Tx><Tx s={23} c={K.sub}>Data travels as light</Tx></div>
        </div>
      </Box>
      {/* ONT */}
      <Node x={lerpx(640, 870, merge)} y={580} n="server" label={merge > 0.5 ? '' : 'ONT'} sub={merge > 0.5 ? '' : 'light → electrical'} c={K.yellow} size={120} t={pop(f, c(4)) * (1 - merge)} ring={f >= c(5) && f < c(6) ? 1 : 0} />
      <At x={470} y={300} w={360} center t={pop(f, c(5), c(7))}>
        <Box x={0} y={0} w={360} pad={18} t={1} style={{position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Ico n="bolt" size={44} c={K.yellow} fill sw={0} /><Tx s={34} w={800}>→</Tx><Ico n="gauge" size={44} c={K.blue} sw={2.2} /></div>
          <Tx s={23} c={K.sub} style={{marginTop: 4}}>Light signal → electrical signal</Tx>
        </Box>
      </At>
      <At x={130} y={750} w={520} t={pop(f, c(6), c(7))}><Box x={0} y={0} w={520} pad={20} t={1} style={{position: 'relative'}}><Tx s={27} w={700}>Old copper lines</Tx><Tx s={23} c={K.sub}>A modem did this same job</Tx></Box></At>
      {/* router */}
      <Link a={[720, 580]} b={[900, 580]} t={pop(f, c(7)) * (1 - merge)} f={f} dots={2} c={K.blue} />
      <Node x={lerpx(980, 930, merge)} y={580} n="router" label={merge > 0.5 ? 'ONT + Router in one box' : 'Router'} sub={merge > 0.5 ? 'common with many providers' : 'traffic police of your home'} c={K.blue} size={130} t={pop(f, c(7))} ring={f >= c(7) && f < c(8) ? 1 : 0} />
      {DEV.map(([n, l, y, col], i) => (
        <React.Fragment key={n}>
          <Link a={[1070, 580]} b={[1500, y]} t={pop(f, c(8) + i * 22)} f={f} dots={f >= c(9) ? (turn === i ? 3 : 0) : 2} c={col} w={5} dash />
          <Node x={1580} y={y} n={n} c={col} size={100} t={pop(f, c(8) + i * 22)} ring={f >= c(9) && turn === i ? 1 : 0} />
          <At x={1660} y={y - 34} t={pop(f, c(8) + i * 22)}><Tx s={28} w={700}>{l}</Tx><Tx s={22} c={K.sub}>192.168.1.{5 + i * 2}</Tx></At>
        </React.Fragment>
      ))}
      <At x={940} y={292} w={560} t={pop(f, c(8), c(9))}><Pill c={K.blue} s={26}>One connection, shared by all devices</Pill></At>
      {/* who asked for what */}
      <Box x={740} y={745} w={400} t={pop(f, c(9))} pad={16} border={K.blue}>
        <Tag c={K.blue}>Router remembers</Tag>
        {['Video → Phone', 'Email → Laptop', 'Movie → TV'].map((t, i) => <div key={t} style={{marginTop: 8, padding: '8px 14px', borderRadius: 12, background: turn === i ? `${DEV[i][3]}22` : K.bg, fontSize: 25, fontWeight: 700, color: turn === i ? DEV[i][3] : K.sub}}>{t}</div>)}
      </Box>
      <Fact t={pop(f, c(9) + 150, c(10))} n="check" c={K.green}>Your video reaches your phone, not someone else’s</Fact>
    </Frame>
  );
};
function lerpx(a: number, b: number, t: number) { return a + (b - a) * t; }
