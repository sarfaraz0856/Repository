import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s7');
// very schematic world: blobs for continents (not a real map), cables as arcs between coast points
const LANDS = ['M90 150 Q200 90 330 150 Q360 250 280 330 Q230 430 190 330 Q90 290 90 150Z', 'M250 430 Q330 420 340 520 Q310 640 270 600 Q230 520 250 430Z', 'M700 130 Q820 90 930 150 Q900 230 800 240 Q720 220 700 130Z', 'M760 280 Q880 260 930 360 Q900 520 830 560 Q760 460 760 280Z',
  'M980 120 Q1250 60 1500 150 Q1540 260 1400 300 Q1300 380 1230 300 Q1100 330 1050 250 Q980 220 980 120Z', 'M1180 320 Q1230 330 1240 420 Q1210 470 1190 400Z', 'M1440 470 Q1560 440 1620 520 Q1560 600 1460 570Z'];
const CAB: [number, number, number, number][] = [[330, 220, 720, 190], [300, 300, 770, 330], [320, 520, 780, 480], [900, 420, 1195, 400], [930, 200, 1000, 210], [1235, 410, 1450, 500], [1240, 380, 1400, 300], [1500, 200, 1640, 120], [1500, 520, 330, 560], [880, 540, 1450, 560]];
const arc = ([x1, y1, x2, y2]: [number, number, number, number]) => `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + Math.abs(x2 - x1) * 0.14} ${x2} ${y2}`;

/** Chapter 7 – undersea cables */
export const S7: React.FC<{f: number}> = ({f}) => {
  const count = Math.round(ip(f, [c(4) + 20, c(4) + 80], [0, 500]) / 10) * 10;
  const cut = f >= c(11) + 60 && f < c(11) + 170;
  return (
    <Frame title="Explainer · Undersea cables" no={7} head="How data crosses oceans" f={f}>
      <View f={f} a={0} z={c(5) - 6}>
        <Box x={80} y={270} w={1760} h={660} pad={0} bg={K.sea} style={{overflow: 'hidden'}}>
          <svg width={1760} height={660} viewBox="0 0 1760 660" style={{position: 'absolute', inset: 0}}>
            {LANDS.map((d, i) => <path key={i} d={d} fill={K.land} stroke={K.landLine} strokeWidth={3} />)}
            {CAB.map((cb, i) => { const t = ip(f, [c(3) + i * 8, c(3) + i * 8 + 40], [0, 1]); return <path key={i} d={arc(cb)} fill="none" stroke={K.blue} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${t * 1400} 1400`} />; })}
            {f > c(3) + 60 && CAB.map((cb, i) => { const u = ((f + i * 17) % 90) / 90; const [x1, y1, x2, y2] = cb; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + Math.abs(x2 - x1) * 0.14; const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2, y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2; return <circle key={'d' + i} cx={x} cy={y} r={7} fill="#fff" stroke={K.blue} strokeWidth={3} />; })}
          </svg>
          <div style={{position: 'absolute', right: 24, bottom: 16, fontSize: 19, fontWeight: 600, color: '#6E93B8'}}>Schematic map · not to scale</div>
        </Box>
        <Box x={120} y={300} w={520} t={pop(f, c(2), c(3) + 20)} pad={22} border={K.red}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{position: 'relative'}}><Ico n="sat" size={70} c={K.sub} /><div style={{position: 'absolute', inset: 0}}><Ico n="cross" size={70} c={K.red} sw={2.6} /></div></div><div><Tx s={30} w={700}>Mostly satellites?</Tx><Tx s={25} c={K.red} w={700}>No — that is a myth</Tx></div></div>
        </Box>
        <Box x={120} y={300} w={640} t={pop(f, c(3) + 30)} pad={26} border={K.blue}>
          <Tx head s={110} w={800} c={K.blue} style={{lineHeight: 1}}>95%+</Tx>
          <Tx s={29} w={600} style={{marginTop: 6}}>of international data travels through cables under the sea</Tx>
        </Box>
        <Box x={1300} y={720} w={500} t={pop(f, c(4))} pad={24}>
          <Tx head s={84} w={800} c={K.ink} style={{lineHeight: 1}}>{count}+</Tx><Tx s={27} c={K.sub}>undersea cables in service worldwide</Tx>
        </Box>
      </View>
      <View f={f} a={c(5) - 6} z={c(8) - 6}>
        <Box x={80} y={270} w={760} h={660} t={1}>
          <Tag>Inside one cable</Tag>
          <svg width={700} height={470} viewBox="0 0 700 470" style={{marginTop: 10}}>
            {([[200, '#3A3F4A', 0], [165, '#9AA6B8', 1], [125, '#2B2F37', 0], [88, '#E3C16F', 1], [52, '#F4F6FB', 0]] as [number, string, number][]).map(([r, col], i) => <circle key={i} cx={240} cy={235} r={r * ip(f, [c(6) + i * 10 - 30, c(6) + i * 10], [0.9, 1])} fill={col} opacity={pop(f, c(5) + 20 + i * 10)} />)}
            {[[-18, -10], [16, -12], [0, 16], [-20, 18], [22, 14]].map(([dx, dy], i) => <circle key={i} cx={240 + dx} cy={235 + dy} r={7} fill={K.blue} opacity={pop(f, c(6)) * (0.6 + 0.4 * Math.sin(f / 4 + i))} />)}
            {([[235, 'Glass fibers · carry light', K.blue, c(6)], [150, 'Steel wires · strength', '#7C8798', c(6) + 70], [70, 'Plastic layers · waterproof', '#3A3F4A', c(6) + 110]] as [number, string, string, number][]).map(([y, t, col, a], i) => (
              <g key={i} opacity={pop(f, a)}><line x1={[270, 380, 410][i]} y1={y} x2={470} y2={y} stroke={col} strokeWidth={3} /><text x={480} y={y + 9} fontFamily="Inter" fontWeight={700} fontSize={25} fill={K.ink}>{t.split(' · ')[0]}</text><text x={480} y={y + 38} fontFamily="Inter" fontWeight={500} fontSize={21} fill={K.sub}>{t.split(' · ')[1]}</text></g>
            ))}
          </svg>
          <Pill c={K.green} s={26}>About as thick as a garden hose</Pill>
        </Box>
        <Box x={870} y={270} w={970} h={660} t={pop(f, c(7))}>
          <Tag>Thousands of kilometres long</Tag>
          <Tx s={34} w={700} style={{marginTop: 10}}>Light gets weaker on the way</Tx>
          <svg width={910} height={300} viewBox="0 0 910 300" style={{marginTop: 30}}>
            <path d="M0 120 Q455 240 910 120" stroke="#2B2F37" strokeWidth={14} fill="none" strokeLinecap="round" />
            {[0, 1, 2].map((k) => { const u = ((f / 150 + k / 3) % 1); const x = u * 910, y = 120 + 120 * 4 * u * (1 - u) * 0.5; const seg = (u * 4) % 1; return <circle key={k} cx={x} cy={y} r={7 + 9 * (1 - seg)} fill="#fff" stroke={K.yellow} strokeWidth={5} opacity={0.45 + 0.55 * (1 - seg)} />; })}
            {[1, 2, 3].map((k) => { const u = k / 4, x = u * 910, y = 120 + 120 * 4 * u * (1 - u) * 0.5; return <g key={k}><rect x={x - 34} y={y - 22} width={68} height={44} rx={12} fill={K.blue} /><text x={x} y={y + 60} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={22} fill={K.sub}>Repeater</text></g>; })}
          </svg>
          <Pill c={K.blue} s={26}><Ico n="bolt" size={28} c={K.blue} sw={2.4} />Repeaters boost the signal again and again</Pill>
        </Box>
      </View>
      <View f={f} a={c(8) - 6}>
        <Box x={80} y={270} w={1100} h={660} pad={0} bg={K.sea} style={{overflow: 'hidden'}}>
          <svg width={1100} height={660} viewBox="0 0 1100 660" style={{position: 'absolute', inset: 0}}>
            {/* schematic India */}
            <path d="M330 40 L620 30 L760 130 L720 250 L640 330 L590 470 L540 590 L500 600 L450 480 L400 330 L330 250 L260 200 L290 110 Z" fill={K.land} stroke={K.landLine} strokeWidth={4} />
            {([[0, 300, 385, 300], [1100, 380, 628, 380], [0, 560, 478, 540]] as [number, number, number, number][]).map(([x1, y1, x2, y2], i) => <g key={i} opacity={pop(f, c(8) + i * 20)}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={cut && i === 1 ? K.red : K.blue} strokeWidth={6} strokeDasharray={cut && i === 1 ? '10 14' : undefined} />{!(cut && i === 1) && [0, 1].map((k) => { const u = ((f / 70 + k / 2) % 1); return <circle key={k} cx={x1 + (x2 - x1) * u} cy={y1 + (y2 - y1) * u} r={8} fill="#fff" stroke={K.blue} strokeWidth={4} />; })}</g>)}
            {f >= c(10) && [[385, 300, 500, 180], [628, 380, 500, 180], [478, 540, 500, 180]].map(([x1, y1, x2, y2], i) => <line key={'l' + i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * pop(f, c(10) + i * 10)} y2={y1 + (y2 - y1) * pop(f, c(10) + i * 10)} stroke={K.green} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />)}
            <text x={470} y={110} fontFamily="Inter" fontWeight={800} fontSize={30} fill="#3F7D5A">INDIA</text>
          </svg>
          <div style={{position: 'absolute', right: 20, bottom: 14, fontSize: 19, fontWeight: 600, color: '#6E93B8'}}>Schematic map · not to scale</div>
          {([['Mumbai', 385, 300, -150], ['Chennai', 628, 380, 20], ['Kochi', 478, 540, -130]] as [string, number, number, number][]).map(([n, x, y, dx], i) => (
            <React.Fragment key={n}>
              <div style={{position: 'absolute', left: x - 13, top: y - 13, width: 26, height: 26, borderRadius: 13, background: K.coral, border: '4px solid #fff', opacity: pop(f, c(9) + i * 24)}} />
              <div style={{position: 'absolute', left: x + dx, top: y - 58, padding: '6px 14px', borderRadius: 14, background: '#fff', fontSize: 24, fontWeight: 700, color: K.ink, boxShadow: '0 4px 12px rgba(0,0,0,0.12)', opacity: pop(f, c(9) + i * 24)}}>{n}</div>
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: 500 - 16, top: 180 - 16, width: 32, height: 32, borderRadius: 16, background: K.green, border: '4px solid #fff', opacity: pop(f, c(10) + 20)}} />
          <div style={{position: 'absolute', left: 530, top: 160, padding: '6px 14px', borderRadius: 14, background: '#fff', fontSize: 24, fontWeight: 700, color: K.green, opacity: pop(f, c(10) + 20)}}>Your city</div>
          {f >= c(11) && <div style={{position: 'absolute', left: 860 - (f - c(11)) * 0.4, top: 300, opacity: pop(f, c(11))}}><Ico n="ship" size={100} c={cut ? K.red : K.sub} sw={1.6} /></div>}
        </Box>
        <Box x={1210} y={270} w={630} t={pop(f, c(8))} border={K.coral}>
          <Tag c={K.coral}>Where the cable meets land</Tag><Tx head s={46} w={800} style={{marginTop: 8}}>Cable Landing Station</Tx>
          <Tx s={26} c={K.sub} style={{marginTop: 8, opacity: pop(f, c(9))}}>In India: Mumbai, Chennai, Kochi and more</Tx>
        </Box>
        <Box x={1210} y={530} w={630} t={pop(f, c(10))} border={K.green}>
          <Tx s={30} w={700}>Then under the ground</Tx><Tx s={26} c={K.sub} style={{marginTop: 4}}>Fiber cables carry it to your city, then to your street</Tx>
        </Box>
        <Box x={1210} y={740} w={630} t={pop(f, c(11))} border={cut ? K.red : K.blue}>
          <Tx s={30} w={700} c={cut ? K.red : K.ink}>{cut ? 'A ship’s anchor can cut a cable' : 'Repair ships join it again'}</Tx><Tx s={26} c={K.sub} style={{marginTop: 4}}>{cut ? 'Data is re-routed through other cables' : 'Special ships fix cables at sea'}</Tx>
        </Box>
      </View>
    </Frame>
  );
};
void At; void Fact; void Link; void Node;
