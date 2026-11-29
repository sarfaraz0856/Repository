import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EIO, ip} from '../../../anim';
import {loc} from '../tl';
import {C, Chapter, pop, T} from '../kit';

/** Chapter 10 – Myth vs Fact: one big card per myth, flips to the fact */
export const S11: React.FC<{f: number}> = ({f}) => {
  const {c, dur} = loc('s11');
  const M: {myth: string; fact: string; extra: string; e: string; a: number; flip: number; z: number}[] = [
    {myth: 'GPS चलाने के लिए Internet चाहिए', fact: 'GPS Signal सीधे Satellites से आता है', extra: 'Internet सिर्फ़ Map Tiles · Traffic · Search के लिए', e: '🌐', a: c(2), flip: c(3), z: c(5)},
    {myth: 'Satellite मुझे Track करता है', fact: 'Satellites सिर्फ़ Signal भेजते हैं, कुछ Receive नहीं करते', extra: 'Location App जान सकता है (Permission से), Satellite नहीं', e: '🛰️', a: c(5), flip: c(6), z: c(8)},
    {myth: 'लाल Line = आगे Accident', fact: 'लाल Line = गाड़ियाँ बहुत धीरे', extra: 'वजह कुछ भी हो सकती है', e: '🔴', a: c(8), flip: c(9), z: c(10)},
    {myth: 'Maps हमेशा सबसे छोटा रास्ता दिखाता है', fact: 'Maps आमतौर पर सबसे Fast रास्ता दिखाता है', extra: 'जो कई बार थोड़ा लंबा भी हो सकता है', e: '🛣️', a: c(10), flip: c(11), z: dur + 30},
  ];
  const intro = pop(f, 30, c(2));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: intro, transform: `scale(${0.8 + 0.2 * intro})`}}>
        <T s={150} w={800} head><span style={{color: C.red}}>Myth</span> <span style={{fontSize: 90}}>vs</span> <span style={{color: C.forest}}>Fact</span></T>
      </div>
      {/* progress dots */}
      <div style={{position: 'absolute', right: 80, top: 60, display: 'flex', gap: 16, opacity: pop(f, c(2))}}>
        {M.map((m, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${C.ink}`, background: f >= m.flip ? C.forest : f >= m.a ? C.red : '#fff'}} />)}
      </div>
      {M.map((m, i) => {
        const o = Math.min(ip(f, [m.a - 4, m.a + 12], [0, 1]), ip(f, [m.z - 12, m.z], [1, 0], EIO));
        if (o <= 0) return null;
        const flip = ip(f, [m.flip - 6, m.flip + 12], [0, 180], EIO);
        const front = flip < 90;
        return (
          <div key={i} style={{position: 'absolute', left: 260, top: 200, width: 1400, height: 680, opacity: o, perspective: 1800}}>
            <div style={{position: 'absolute', inset: 0, transform: `rotateY(${flip}deg) translateY(${(1 - o) * 40}px)`, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 34, background: '#FFF4EE', border: `5px solid ${C.red}`, boxShadow: '14px 16px 0 rgba(31,42,68,0.16)', padding: 60, boxSizing: 'border-box', display: front ? 'block' : 'none'}}>
                <T s={44} w={800} head c={C.red}>MYTH #{i + 1}</T>
                <div style={{fontSize: 130, marginTop: 20}}>{m.e}</div>
                <T s={76} w={800} head style={{marginTop: 20}}>“{m.myth}”</T>
                <div style={{position: 'absolute', right: 70, top: 60, padding: '10px 30px', border: `8px solid ${C.red}`, borderRadius: 16, color: C.red, fontFamily: "'Baloo 2'", fontWeight: 800, fontSize: 80, transform: `rotate(-12deg) scale(${ip(f, [m.a + 16, m.a + 26], [2, 1])})`, opacity: ip(f, [m.a + 16, m.a + 22], [0, 1])}}>✗ MYTH</div>
              </div>
              <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 34, background: '#EEF7EF', border: `5px solid ${C.forest}`, boxShadow: '14px 16px 0 rgba(31,42,68,0.16)', padding: 60, boxSizing: 'border-box', display: front ? 'none' : 'block'}}>
                <T s={44} w={800} head c={C.forest}>FACT ✓</T>
                <T s={72} w={800} head style={{marginTop: 40}}>{m.fact}</T>
                <T s={50} w={700} c={C.inkSoft} style={{marginTop: 40, opacity: pop(f, m.flip + 30)}}>👉 {m.extra}</T>
              </div>
            </div>
          </div>
        );
      })}
      <Chapter id="s11" f={f} dur={dur} accent={C.red} />
    </AbsoluteFill>
  );
};
