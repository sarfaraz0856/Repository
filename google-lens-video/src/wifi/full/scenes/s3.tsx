import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, lerp, Node, Pill, pop, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s3');
const COLS = ['#4285F4', '#EA4335', '#F5A400', '#34A853', '#7B61FF', '#12B5A6', '#FF6B4A', '#5B6475'];
/** a small "photo" drawn as tiles so it can be cut into pieces */
const Photo: React.FC<{x: number; y: number; size: number; split: number}> = ({x, y, size, split}) => {
  const n = 4, s = size / n;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: size, height: size}}>
      {Array.from({length: n * n}).map((_, i) => {
        const cx = i % n, cy = Math.floor(i / n);
        const sky = cy < 2, sun = cx === 2 && cy === 0, hill = cy === 2;
        return <div key={i} style={{position: 'absolute', left: cx * s + (cx - 1.5) * 26 * split, top: cy * s + (cy - 1.5) * 26 * split, width: s, height: s, borderRadius: split * 12,
          background: sun ? '#FFD76A' : sky ? '#9CCBFF' : hill ? '#6E8FB8' : '#3F7D5A', boxShadow: split > 0.1 ? '0 6px 14px rgba(30,45,90,0.18)' : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26, color: 'rgba(255,255,255,0.95)'}}>{split > 0.6 ? i + 1 : ''}</div>;
      })}
    </div>
  );
};
// network graph for view B
const SND: [number, number] = [230, 600], RCV: [number, number] = [1690, 600];
const R: [number, number][] = [[620, 400], [620, 800], [960, 330], [960, 600], [960, 870], [1300, 400], [1300, 800]];
const ROUTES = [[0, 2, 5], [1, 4, 6], [0, 3, 5], [1, 3, 6], [0, 3, 6], [1, 3, 5], [0, 2, 5], [1, 4, 6]];
const EDGES = [[0, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 5], [3, 6], [4, 6]];
const along = (pts: [number, number][], u: number): [number, number] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])); const L = seg.reduce((a, b) => a + b, 0) * Math.max(0, Math.min(1, u));
  let acc = 0;
  for (let i = 0; i < seg.length; i++) { if (acc + seg[i] >= L) { const t = (L - acc) / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; } acc += seg[i]; }
  return pts[pts.length - 1];
};

/** Chapter 3 – packets */
export const S3: React.FC<{f: number}> = ({f}) => {
  const split = ip(f, [c(2) + 60, c(2) + 100], [0, 1]);
  const lost = 4; // packet #5 gets lost once
  return (
    <Frame title="Explainer · Packets" no={3} head="Data travels in small packets" f={f}>
      <View f={f} a={0} z={c(6) - 6}>
        <Box x={80} y={270} w={760} h={660} t={pop(f, c(1))} pad={0}>
          <Tag style={{position: 'absolute', left: 30, top: 26}}>{split > 0.5 ? 'One photo → many packets' : 'One photo'}</Tag>
          <Photo x={210} y={170} size={340} split={split} />
        </Box>
        <At x={870} y={300} w={970} t={pop(f, c(3))}><Tx head s={84} w={800} c={K.blue}>Packets</Tx><Tx s={32} c={K.sub}>Small pieces of your data</Tx></At>
        <Box x={870} y={490} w={970} t={pop(f, c(4))} border={K.blue}>
          <Tag c={K.blue}>Written on every packet</Tag>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
            {([['From', '192.168.1.7 · sender', K.purple], ['To', '198.51.100.42 · receiver', K.green], ['Number', '#5 of 16', K.coral]] as const).map(([k, v, col], i) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: pop(f, c(4) + 50 + i * 45)}}><Pill c={col} solid s={26} style={{width: 130, justifyContent: 'center'}}>{k}</Pill><Tx s={32} w={600}>{v}</Tx></div>
            ))}
          </div>
        </Box>
        <Box x={870} y={800} w={970} t={pop(f, c(5))} pad={22}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            {[1, 2, 3, 4, 5].map((k) => <div key={k} style={{position: 'relative', opacity: pop(f, c(5) + 30 + k * 12)}}><Ico n="mail" size={74} c={K.yellow} sw={1.6} /><span style={{position: 'absolute', right: -4, top: -6, width: 30, height: 30, borderRadius: 15, background: K.ink, color: '#fff', fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{k}</span></div>)}
            <Tx s={27} c={K.sub} style={{marginLeft: 10}}>Like posting a book,<br />page by page</Tx>
          </div>
        </Box>
      </View>
      <View f={f} a={c(6) - 6}>
        <Box x={80} y={270} w={1760} h={640} pad={0} />
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          {[[SND, R[0]], [SND, R[1]], [R[5], RCV], [R[6], RCV]].concat(EDGES.map(([a, b2]) => [R[a], R[b2]])).map(([a, b2], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b2[0]} y2={b2[1]} stroke="#C9D6EC" strokeWidth={6} strokeLinecap="round" />)}
        </svg>
        {R.map((p, i) => <Node key={i} x={p[0]} y={p[1]} n="router" c={K.sub} size={76} t={pop(f, c(6) + i * 4)} ring={f >= c(7) ? 0.5 + 0.5 * Math.sin(f / 8 + i) : 0} />)}
        <Node x={SND[0]} y={SND[1]} n="phone" label="You" c={K.blue} size={120} />
        <Node x={RCV[0]} y={RCV[1]} n="phone" label="Your friend" c={K.green} size={120} />
        <At x={110} y={292} w={600} t={pop(f, c(7), c(8))}><Pill c={K.sub} s={24}>Routers pick the least busy path</Pill></At>
        {ROUTES.map((rt, k) => {
          const st = c(6) + 30 + k * 26, u = (f - st) / 110;
          if (u < 0) return null;
          const pts: [number, number][] = [SND, ...rt.map((i) => R[i]), RCV];
          const isLost = k === lost && f < c(9) + 70;
          const uu = isLost ? Math.min(u, 0.55) : k === lost ? (f - c(9) - 70) / 80 : u;
          if (uu >= 1) return null;
          const p = along(pts, uu);
          const gone = isLost && u > 0.55 ? ip(f, [st + 62, st + 80], [1, 0]) : 1;
          return <div key={k} style={{position: 'absolute', left: p[0] - 24, top: p[1] - 24, width: 48, height: 48, borderRadius: 12, background: COLS[k], color: '#fff', fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 14px rgba(30,45,90,0.3)', opacity: gone}}>{k + 1}</div>;
        })}
        {/* reassembly slots at the receiver */}
        <Box x={1340} y={720} w={470} t={pop(f, c(8) - 10)} pad={18}>
          <Tag c={K.green}>Put back in order</Tag>
          <div style={{display: 'flex', gap: 8, marginTop: 10}}>
            {ROUTES.map((_, k) => {
              const arr = k === lost ? c(9) + 150 : c(6) + 30 + k * 26 + 110;
              const on = f >= arr;
              return <div key={k} style={{width: 46, height: 46, borderRadius: 10, background: on ? COLS[k] : 'rgba(30,40,70,0.07)', border: !on && k === lost && f > c(9) ? `3px dashed ${K.red}` : undefined, boxSizing: 'border-box', color: '#fff', fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on ? k + 1 : ''}</div>;
            })}
          </div>
        </Box>
        <At x={560} y={720} w={640} t={pop(f, c(9), c(10))}><Pill c={K.red} solid s={28}><Ico n="refresh" size={30} c="#fff" sw={2.4} />Packet #5 lost · “send it again”</Pill></At>
        <Fact t={pop(f, c(10), c(11))} c={K.yellow} n="refresh">Weak network → packets arrive late → video buffers</Fact>
        <Fact t={pop(f, c(11))} c={K.green} n="bolt">All of this happens in a few milliseconds</Fact>
      </View>
    </Frame>
  );
};
