import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Row, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s8');

/** Chapter 8 – data centers and CDN */
export const S8: React.FC<{f: number}> = ({f}) => {
  const far = f >= c(6) && f < c(7);
  const copy = ip(f, [c(7) + 60, c(7) + 130], [0, 1]);
  const near = f >= c(9) && f < c(10);
  const old = f >= c(10);
  return (
    <Frame title="Explainer · Data centers & CDN" no={8} head="Where your data actually lives" f={f}>
      <View f={f} a={0} z={c(6) - 6}>
        <Box x={80} y={270} w={980} h={660} pad={30} bg="#1D2330">
          <Tag c="#8FA3C8">Data center · thousands of servers</Tag>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 20}}>
            {Array.from({length: 6}).map((_, r) => (
              <div key={r} style={{borderRadius: 12, background: '#2A3244', padding: 10, display: 'flex', flexDirection: 'column', gap: 7, opacity: pop(f, c(2) + r * 8)}}>
                {Array.from({length: 11}).map((__, k) => <div key={k} style={{height: 32, borderRadius: 6, background: '#394359', display: 'flex', alignItems: 'center', padding: '0 8px', gap: 6}}>
                  <span style={{width: 8, height: 8, borderRadius: 4, background: (Math.floor(f / 6) + r * 7 + k * 3) % 5 ? '#34A853' : '#FBBC05'}} /><span style={{flex: 1, height: 4, borderRadius: 2, background: '#55627F'}} /></div>)}
              </div>
            ))}
          </div>
        </Box>
        <Box x={1090} y={270} w={750} t={pop(f, c(3))} border={K.blue}>
          <Row n="server" c={K.blue} title="Server = a powerful computer" sub="Always on · sends data when asked" size={84} />
        </Box>
        <Box x={1090} y={470} w={750} t={pop(f, c(4))}>
          <Tag>Stored on these servers</Tag>
          <div style={{display: 'flex', gap: 14, marginTop: 14}}>{([['image', 'Photos', K.green], ['mail', 'Emails', K.coral], ['play', 'Videos', K.purple]] as const).map(([n, t, col], i) => <span key={n} style={{opacity: pop(f, c(4) + 10 + i * 26)}}><Pill c={col} s={28}><Ico n={n} size={32} c={col} sw={2.2} />{t}</Pill></span>)}</div>
        </Box>
        <Box x={1090} y={670} w={750} h={260} t={pop(f, c(5))} border={K.yellow}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Ico n="cloud" size={110} c={K.yellow} sw={1.6} /><div><Tx head s={44} w={800}>“The cloud”</Tx><Tx s={28} c={K.sub}>is just someone else’s computer</Tx></div></div>
        </Box>
      </View>
      <View f={f} a={c(6) - 6}>
        <Box x={80} y={270} w={1760} h={520} pad={0} />
        <Link a={[330, 540]} b={[1560, 540]} f={f} dots={far || old ? 3 : 0} rev c={old || far ? K.coral : '#C9D6EC'} op={far || old ? 1 : 0.6} speed={0.006} />
        <Link a={[330, 540]} b={[760, 540]} t={near ? 1 : 0} f={f} dots={3} rev c={K.green} w={9} speed={0.03} />
        <Node x={250} y={540} n="laptop" label="You" c={K.blue} size={120} />
        <Node x={1640} y={540} n="server" label="Main server" sub="thousands of km away" c={K.coral} size={130} />
        <Node x={840} y={540} n="server" label="Nearby server" sub="in or near your city" c={K.green} size={110} t={pop(f, c(7))} ring={near ? 1 : 0} />
        {copy > 0 && copy < 1 && <div style={{position: 'absolute', left: 1640 - 800 * copy - 40, top: 420, opacity: Math.sin(Math.PI * copy)}}><Pill c={K.purple} solid s={24}><Ico n="play" size={24} c="#fff" fill sw={0} />Copy</Pill></div>}
        <At x={1040} y={300} w={760} t={pop(f, c(6), c(7))}><Pill c={K.red} s={26}><Ico n="refresh" size={28} c={K.red} sw={2.4} />Every video from far away → it keeps buffering</Pill></At>
        <At x={400} y={300} w={900} t={pop(f, c(7) + 30, c(8))}><Pill c={K.purple} s={26}>Popular videos are copied to servers near you, in advance</Pill></At>
        <Box x={560} y={285} w={800} t={pop(f, c(8), c(9) + 120)} pad={22} border={K.green}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}><Tx head s={72} w={800} c={K.green} style={{lineHeight: 1}}>CDN</Tx><Tx s={30} w={600}>Content Delivery Network</Tx></div>
        </Box>
        <Box x={80} y={820} w={860} t={pop(f, c(9))} pad={24} border={near ? K.green : undefined}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico n="bolt" size={50} c={K.green} sw={2.2} /><div><Tx s={30} w={700}>Popular video · from nearby</Tx><Tx s={24} c={K.sub}>Starts almost instantly</Tx></div></div>
        </Box>
        <Box x={980} y={820} w={860} t={pop(f, c(10))} pad={24} border={old ? K.coral : undefined}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico n="refresh" size={50} c={K.coral} sw={2.2} /><div><Tx s={30} w={700}>Old or rarely watched video</Tx><Tx s={24} c={K.sub}>Comes from far away · may start a little slower</Tx></div></div>
        </Box>
      </View>
    </Frame>
  );
};
void Fact;
