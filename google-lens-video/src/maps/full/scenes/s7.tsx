import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {loc} from '../tl';
import {C, Card, Chapter, Note, pop, T} from '../kit';

const win = (f: number, a: number, z: number) => Math.min(ip(f, [a, a + 14], [0, 1]), ip(f, [z - 12, z], [1, 0], EIO));

// road network (screen space): nodes + edges [a, b, km, minutes]
const N: [number, number][] = [[200, 560], [420, 360], [430, 760], [680, 250], [700, 560], [690, 880], [960, 380], [980, 700], [1220, 240], [1230, 540], [1240, 860], [1480, 380], [1500, 700], [1720, 560]];
const E: [number, number, number, number][] = [[0, 1, 2, 6], [0, 2, 1, 5], [1, 3, 2, 7], [1, 4, 2, 6], [2, 4, 2, 4], [2, 5, 2, 5], [3, 6, 2, 9], [4, 6, 2, 5], [4, 7, 2, 4], [5, 7, 2, 4],
  [6, 8, 2, 8], [6, 9, 2, 6], [7, 9, 2, 3], [7, 10, 2, 3], [8, 11, 2, 7], [9, 11, 2, 5], [9, 12, 2, 4], [10, 12, 2, 3], [11, 13, 2, 6], [12, 13, 2, 3], [4, 9, 2, 14]];
const SRC = 0, DST = 13;
// Dijkstra on minutes (pre-computed order + best paths)
const dij = (() => {
  const d = N.map(() => Infinity), prev = N.map(() => -1), done: number[] = []; d[SRC] = 0;
  const seen = new Set<number>();
  while (seen.size < N.length) {
    let u = -1; for (let i = 0; i < N.length; i++) if (!seen.has(i) && (u < 0 || d[i] < d[u])) u = i;
    seen.add(u); done.push(u);
    for (const [a, b, , m] of E) { const v = a === u ? b : b === u ? a : -1; if (v >= 0 && d[u] + m < d[v]) { d[v] = d[u] + m; prev[v] = u; } }
  }
  const path: number[] = []; for (let v = DST; v >= 0; v = prev[v]) path.unshift(v);
  return {d, order: done, path};
})();
const onPath = (a: number, b: number) => dij.path.some((v, i) => i > 0 && ((dij.path[i - 1] === a && v === b) || (dij.path[i - 1] === b && v === a)));
const SHORT = [0, 2, 4, 9, 11, 13]; // via the direct but jammed edge 4-9 (fewer km, more minutes)
const sumP = (p: number[], k: 2 | 3) => p.slice(1).reduce((t, v, i) => t + (E.find(([a, b]) => (a === p[i] && b === v) || (b === p[i] && a === v))![k] as number), 0);
const onShort = (a: number, b: number) => SHORT.some((v, i) => i > 0 && ((SHORT[i - 1] === a && v === b) || (SHORT[i - 1] === b && v === a)));

export const S7: React.FC<{f: number}> = ({f}) => {
  const {c, w, dur} = loc('s7');
  const G = win(f, 0, c(14) - 2);
  const nodesO = pop(f, w(3, 'Point'));
  const edgesP = ip(f, [w(4, 'Line'), w(4, 'Line') + 30], [0, 1]);
  const labels = f < c(5) ? 0 : f < c(7) ? 1 : 2; // 1 = km, 2 = minutes
  const cmp = Math.min(pop(f, c(8)), 1 - ip(f, [c(10) - 6, c(10) + 6], [0, 1]));
  const dStart = w(12, 'धीरे'), dEnd = c(13) - 10;
  const dK = Math.floor(ip(f, [dStart, dEnd], [0, N.length], (t) => t));
  const astar = f >= c(13);
  const best = ip(f, [c(13) + 40, c(13) + 80], [0, 1]);
  const H = win(f, c(14) - 6, dur + 20);
  return (
    <AbsoluteFill>
      {G > 0 && (
        <AbsoluteFill style={{opacity: G}}>
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
            {E.map(([a, b, km, m], i) => {
              const jam = a === 4 && b === 9;
              const showShort = f > c(8) && f < c(10);
              const col = showShort && onShort(a, b) ? C.red : (f > c(10) && f < c(11)) && onPath(a, b) ? C.forest : best > 0 && onPath(a, b) ? C.route : C.roadEdge;
              const [x1, y1] = N[a], [x2, y2] = N[b];
              if (edgesP <= 0) return null;
              return (
                <g key={i}>
                  <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * edgesP} y2={y1 + (y2 - y1) * edgesP} stroke={col} strokeWidth={col === C.roadEdge ? 12 : 18} strokeLinecap="round" />
                  {labels > 0 && <g opacity={pop(f, labels === 1 ? w(5, 'लंबाई') : c(7))}>
                    <rect x={(x1 + x2) / 2 - 46} y={(y1 + y2) / 2 - 24} width={92} height={46} rx={12} fill={jam && labels === 2 ? C.red : '#FFFBF0'} stroke={C.ink} strokeWidth={2.5} />
                    <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 11} fontFamily="Mukta" fontWeight={700} fontSize={28} textAnchor="middle" fill={jam && labels === 2 ? '#fff' : C.ink}>{labels === 1 ? `${km} km` : `${m} min`}</text>
                  </g>}
                </g>
              );
            })}
            {N.map(([x, y], i) => {
              const k = dij.order.indexOf(i);
              const visited = f >= dStart && k < dK && (!astar || x >= 420 || i === SRC);
              const dimA = astar && !(i === SRC || dij.path.includes(i) || Math.abs(y - 560) < 260 && x > 600);
              return (
                <g key={i} opacity={nodesO * (astar && dimA ? 0.35 : 1)}>
                  <circle cx={x} cy={y} r={i === SRC || i === DST ? 34 : 24} fill={i === SRC ? C.route : i === DST ? C.terracotta : visited ? C.amber : '#fff'} stroke={C.ink} strokeWidth={5} />
                  {visited && f < c(13) && <text x={x} y={y - 40} fontFamily="Baloo 2" fontWeight={800} fontSize={30} textAnchor="middle" fill={C.ink}>{dij.d[i]}m</text>}
                </g>
              );
            })}
          </svg>
          <div style={{position: 'absolute', left: N[SRC][0] - 70, top: N[SRC][1] + 40, opacity: nodesO}}><T s={34} w={800} head c={C.route}>📍 आप</T></div>
          <div style={{position: 'absolute', left: N[DST][0] - 60, top: N[DST][1] + 40, opacity: nodesO}}><T s={34} w={800} head c={C.terracotta}>🏠 मंज़िल</T></div>
          <Card x={1440} y={110} w={420} o={pop(f, w(3, 'Node'), c(5))} pad={18}><T s={36} w={800} head>⚪ Node = चौराहा</T><T s={36} w={800} head style={{opacity: pop(f, w(4, 'Edge'))}}>➖ Edge = सड़क</T></Card>
          <Card x={60} y={880} w={1800} o={pop(f, w(5, 'जानकारी'), c(6))} pad={18}><T s={38} w={700} style={{textAlign: 'center'}}>📏 लंबाई · 🚦 Speed Limit · ⬆️ One Way · ⛔ Turn मना</T></Card>
          <Card x={60} y={880} w={1800} o={pop(f, c(6), c(8))} pad={18} border={C.terracotta}><T s={44} w={800} head style={{textAlign: 'center'}}>❌ सबसे छोटा नहीं → ✅ सबसे <span style={{color: C.forest}}>Fast</span> रास्ता · कीमत = ⏱️ Time</T></Card>
          {cmp > 0 && (
            <div style={{position: 'absolute', left: 60, top: 880, right: 60, display: 'flex', gap: 30, opacity: cmp}}>
              <Card x={0} y={0} w={880} pad={18} border={C.red} style={{position: 'relative'}}><T s={40} w={800} head c={C.red}>छोटा रास्ता: {sumP(SHORT, 2)} km · Traffic · {sumP(SHORT, 3)} min</T></Card>
              <Card x={0} y={0} w={880} pad={18} border={C.forest} style={{position: 'relative', opacity: pop(f, c(9))}}><T s={40} w={800} head c={C.forest}>लंबा, खाली रास्ता: {sumP(dij.path, 2)} km · {sumP(dij.path, 3)} min ✓</T></Card>
            </div>
          )}
          <Card x={60} y={880} w={1800} o={pop(f, c(11), c(14) - 4)} pad={18} border={C.amber}>
            <T s={40} w={800} head style={{textAlign: 'center'}}>{astar ? '⭐ A Star: पहले मंज़िल की तरफ़ वाले रास्ते' : f >= dStart ? '🔍 Dijkstra: हर Point तक सबसे कम Time याद रखो' : '🧠 Algorithms: Dijkstra · A Star'}</T>
          </Card>
        </AbsoluteFill>
      )}
      {H > 0 && (
        <AbsoluteFill style={{opacity: H}}>
          {/* hierarchy: local roads vs highway shortcuts */}
          <svg width={1920} height={760} style={{position: 'absolute', left: 0, top: 160}}>
            {[400, 480, 560].map((y) => <line key={y} x1={120} y1={y} x2={1800} y2={y} stroke={C.roadEdge} strokeWidth={10} strokeLinecap="round" />)}{Array.from({length: 13}).map((_, i) => <line key={'v' + i} x1={160 + i * 135} y1={380} x2={160 + i * 135} y2={580} stroke={C.roadEdge} strokeWidth={8} strokeLinecap="round" />)}{Array.from({length: 13}).map((_, i) => <circle key={'n' + i} cx={160 + i * 135} cy={480} r={12} fill="#fff" stroke={C.ink} strokeWidth={4} />)}
            <path d="M 120 470 C 600 200, 1300 200, 1820 470" stroke={C.forest} strokeWidth={22} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray={`${ip(f, [w(15, 'Highways'), w(15, 'Highways') + 40], [0, 100])} 200`} />
            <text x={960} y={250} fontFamily="Baloo 2" fontWeight={800} fontSize={44} textAnchor="middle" fill={C.forest} opacity={pop(f, w(15, 'Shortcuts'))}>🛣️ पहले से बना Shortcut</text>
          </svg>
          <Card x={140} y={170} w={760} o={pop(f, c(14), c(16))} pad={20} border={C.red}><T s={40} w={800} head>करोड़ों सड़कें × हर बार = 😓 भारी</T></Card>
          <Card x={560} y={180} w={800} o={pop(f, c(16), c(17))} pad={20} border={C.forest}><T s={46} w={800} head style={{textAlign: 'center'}}>⚡ सैकड़ों km का रास्ता → कुछ Seconds</T></Card>
          {/* route options */}
          {([['🚗 20 min', '6.2 km · सबसे Fast', C.route], ['🚗 24 min', '5.1 km · Signals ज़्यादा', C.inkSoft], ['🚗 27 min', '7.8 km · Highway', C.inkSoft]] as [string, string, string][]).map(([t, s, col], i) => (
            <Card key={t} x={200 + i * 540} y={760} w={500} o={pop(f, c(17) + i * 8)} pad={20} border={col} bg={i === 0 ? '#EAF1FE' : '#FFFBF0'}>
              <T s={52} w={800} head c={col}>{t}</T><T s={32} w={600}>{s}</T>
            </Card>
          ))}
        </AbsoluteFill>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: pop(f, 40, w(3, 'Point') - 4)}}>
        <div style={{fontSize: 150}}>🧭</div>
        <T s={84} w={800} head>सबसे अच्छा <span style={{color: C.forest}}>रास्ता</span> कैसे निकलता है?</T>
        <T s={50} w={700} c={C.inkSoft} style={{opacity: pop(f, c(2))}}>Computer के लिए Map = एक बड़ा Network 🕸️</T>
      </div>
      <Chapter id="s7" f={f} dur={dur} />
    </AbsoluteFill>
  );
};
