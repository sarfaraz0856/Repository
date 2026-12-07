import React from 'react';
import {At, Box, Frame, Ico, ip, K, Pill, pop, Tag, Tx} from '../kit';
import {loc} from '../tl';

const {c, dur} = loc('s11');
const Q: {n: string; claim: string; fact: boolean; why: string[]; a: number; b: number; z: number}[] = [
  {n: 'wifi', claim: 'Full Wi-Fi signal means fast Internet', fact: false, why: ['Bars only show how strong the link to your router is', 'Internet speed depends on your plan'], a: 2, b: 3, z: 4},
  {n: 'book', claim: 'Wi-Fi stands for “Wireless Fidelity”', fact: false, why: ['Wi-Fi is only a brand name, chosen to be easy to remember', 'It has no full form'], a: 4, b: 5, z: 6},
  {n: 'shield', claim: 'In Incognito mode, nobody can see what you open', fact: false, why: ['It only stops your own device from saving history', 'Your Internet company can still see which sites you visit'], a: 6, b: 7, z: 8},
  {n: 'refresh', claim: 'Restarting the router sometimes fixes Wi-Fi', fact: true, why: ['A restart clears the router’s memory', 'It often picks a less crowded channel'], a: 8, b: 9, z: 99},
];

/** Chapter 11 – myth or fact (quiz-card format) */
export const S11: React.FC<{f: number}> = ({f}) => (
  <Frame title="Quiz · Myth or Fact?" no={11} head="Myth or Fact?" tag="QUICK QUIZ" f={f}>
    <div style={{position: 'absolute', left: 80, top: 280, display: 'flex', gap: 14}}>
      {Q.map((q, i) => { const done = f >= c(q.b) + 20; const cur = f >= c(q.a) && f < (q.z > 20 ? dur : c(q.z)); return (
        <div key={i} style={{width: 429, height: 16, borderRadius: 8, background: done ? (q.fact ? K.green : K.red) : cur ? K.blue : 'rgba(30,40,70,0.10)'}} />
      ); })}
    </div>
    {Q.map((q, i) => {
      const a = c(q.a), b2 = c(q.b), z = q.z > 20 ? 1e9 : c(q.z) - 4;
      if (f < a - 4 || f > z + 2) return null;
      const t = pop(f, a, z), st = ip(f, [b2, b2 + 10], [0, 1]), col = q.fact ? K.green : K.red;
      return (
        <div key={i} style={{position: 'absolute', inset: 0, opacity: t, transform: `translateX(${(1 - ip(f, [a, a + 14], [0, 1])) * 80}px)`}}>
          <Box x={80} y={330} w={1760} h={300} pad={44} border={st > 0.5 ? col : undefined}>
            <Tag c={K.blue}>Statement {i + 1} of 4</Tag>
            <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 20}}>
              <div style={{width: 130, height: 130, borderRadius: 36, background: `${K.blue}1C`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Ico n={q.n} size={80} c={K.blue} sw={1.9} /></div>
              <Tx head s={58} w={800} style={{maxWidth: 1100}}>{q.claim}</Tx>
            </div>
          </Box>
          {st > 0 && (
            <div style={{position: 'absolute', left: 1450, top: 380, transform: `rotate(-8deg) scale(${2 - st})`, opacity: st, padding: '14px 40px', borderRadius: 22, border: `9px solid ${col}`, color: col, fontFamily: 'Plus Jakarta Sans', fontWeight: 800, fontSize: 84, letterSpacing: 3, background: 'rgba(255,255,255,0.9)'}}>{q.fact ? 'FACT' : 'MYTH'}</div>
          )}
          {q.why.map((w, k) => (
            <Box key={k} x={80 + k * 895} y={670} w={865} h={200} t={pop(f, b2 + 40 + k * (c(q.z > 20 ? q.b : q.z) - b2 > 200 ? 110 : 60))} pad={30}>
              <div style={{display: 'flex', alignItems: 'center', gap: 20, height: '100%'}}><Ico n={q.fact ? 'check' : k === 0 ? 'cross' : 'check'} size={64} c={q.fact || k === 1 ? K.green : K.red} sw={2.6} /><Tx s={34} w={600}>{w}</Tx></div>
            </Box>
          ))}
        </div>
      );
    })}
    <At x={80} y={420} w={1760} center t={pop(f, c(1), c(2) - 4)}><Tx head s={120} w={800}><span style={{color: K.red}}>Myth</span> or <span style={{color: K.green}}>Fact</span>?</Tx><div style={{marginTop: 20}}><Pill c={K.blue} s={30}>4 statements · guess before the stamp appears</Pill></div></At>
  </Frame>
);
