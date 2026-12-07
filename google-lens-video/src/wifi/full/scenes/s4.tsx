import React from 'react';
import {At, Box, Fact, Frame, Ico, ip, K, Link, Node, Pill, pop, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s4');
const typed = (s: string, f: number, a: number, per = 3) => s.slice(0, Math.max(0, Math.floor((f - a) / per)));
const NAMES: [string, string][] = [['sharmastore.in', '203.0.113.80'], ['kirantravels.in', '198.51.100.42'], ['sbkfibernet.in', '192.0.2.15'], ['guptanews.in', '203.0.113.9']];

/** Chapter 4 – IP addresses and DNS */
export const S4: React.FC<{f: number}> = ({f}) => {
  const found = f >= c(10) + 70;
  const fail = f >= c(12);
  return (
    <Frame title="Explainer · IP Address & DNS" no={4} head="How does a packet know where to go?" f={f}>
      <View f={f} a={0} z={c(8) - 6}>
        <Box x={80} y={270} w={700} h={300} t={pop(f, c(2))}>
          <Tag c={K.blue}>Every device has an address</Tag>
          <Tx head s={66} w={800} c={K.blue} style={{marginTop: 10}}>IP Address</Tx>
          <div style={{marginTop: 14, fontFamily: 'Inter', fontWeight: 800, fontSize: 60, color: K.ink, letterSpacing: 1, opacity: pop(f, c(3))}}>
            {'203.0.113.24'.split('').map((ch, i) => <span key={i} style={{color: ch === '.' ? K.red : K.ink}}>{ch}</span>)}
          </div>
        </Box>
        <Box x={80} y={600} w={700} h={330} t={pop(f, c(7))} border={K.yellow}>
          <Tag c={K.yellow}>Think of it like this</Tag>
          <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 20}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}><Ico n="building" size={62} c={K.green} /><div><Tx s={32} w={700}>Public IP = building address</Tx><Tx s={24} c={K.sub}>The world finds your home with it</Tx></div></div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: pop(f, c(7) + 90)}}><Ico n="home" size={62} c={K.purple} /><div><Tx s={32} w={700}>Private IP = flat number</Tx><Tx s={24} c={K.sub}>Only used inside your home</Tx></div></div>
          </div>
        </Box>
        <Box x={810} y={270} w={1030} h={660} t={pop(f, c(4))} pad={0} />
        <At x={840} y={292} t={pop(f, c(4))}><Tag>Two kinds of IP address at home</Tag></At>
        <Link a={[1000, 470]} b={[1250, 470]} t={pop(f, c(5))} f={f} dots={2} c={K.green} />
        <Node x={950} y={470} n="globe" label="Internet" c={K.green} t={pop(f, c(4) + 20)} />
        <Node x={1320} y={470} n="router" label="Your router" c={K.green} t={pop(f, c(4) + 30)} />
        <At x={1420} y={420} t={pop(f, c(5))}><Pill c={K.green} solid s={24}>Public IP</Pill><Tx s={36} w={800} style={{marginTop: 6}}>203.0.113.24</Tx><Tx s={22} c={K.sub}>given by your Internet company</Tx></At>
        {([['phone', 'Phone', '192.168.1.5', 1010], ['laptop', 'Laptop', '192.168.1.7', 1320], ['tv', 'TV', '192.168.1.9', 1630]] as const).map(([n, l, ipa, x], i) => (
          <React.Fragment key={n}>
            <Link a={[1320, 570]} b={[x, 720]} t={pop(f, c(6) + i * 30)} c={K.purple} w={5} dash />
            <Node x={x} y={770} n={n} label={l} sub={ipa} c={K.purple} size={96} t={pop(f, c(6) + i * 30)} />
          </React.Fragment>
        ))}
        <At x={840} y={610} t={pop(f, c(6))}><Pill c={K.purple} solid s={24}>Private IPs · given by the router</Pill></At>
      </View>
      <View f={f} a={c(8) - 6}>
        {/* browser */}
        <Box x={80} y={270} w={1000} h={660} t={1} pad={0} style={{overflow: 'hidden'}}>
          <div style={{height: 76, background: '#EEF1F7', display: 'flex', alignItems: 'center', padding: '0 22px', gap: 14}}>
            <Ico n="refresh" size={30} c={K.faint} sw={2.2} />
            <div style={{flex: 1, height: 50, borderRadius: 25, background: '#fff', border: `2px solid ${K.blue}`, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 28, fontWeight: 600, color: K.ink}}>
              {typed('kirantravels.in', f, c(8) + 40)}<span style={{width: 2, height: 30, background: K.blue, marginLeft: 2, opacity: Math.floor(f / 15) % 2}} />
            </div>
          </div>
          <div style={{padding: 34}}>
            {!found && !fail && <Tx s={30} c={K.faint}>{f > c(10) ? 'Looking up the address…' : 'We type names, not numbers'}</Tx>}
            {found && !fail && (
              <div style={{opacity: pop(f, c(10) + 70)}}>
                <Pill c={K.green} s={26}><Ico n="check" size={28} c={K.green} sw={3} />kirantravels.in = 198.51.100.42</Pill>
                <div style={{marginTop: 26, opacity: pop(f, c(11))}}>
                  <div style={{height: 200, borderRadius: 20, background: 'linear-gradient(#8CC8FF, #D8EEFF)', position: 'relative', overflow: 'hidden'}}>
                    <svg width={932} height={200} viewBox="0 0 932 200"><path d="M0 200 L0 130 L150 60 L260 120 L400 40 L560 130 L700 70 L860 130 L932 100 L932 200 Z" fill="#6E8FB8" /><path d="M0 200 L0 170 L200 120 L360 165 L520 110 L700 170 L932 130 L932 200 Z" fill="#3F7D5A" /></svg>
                  </div>
                  <Tx s={34} w={700} style={{marginTop: 18}}>Kiran Travels</Tx><Tx s={24} c={K.sub}>The browser now talks directly to the server at 198.51.100.42</Tx>
                </div>
              </div>
            )}
            {fail && (
              <div style={{textAlign: 'center', paddingTop: 70, opacity: pop(f, c(12))}}>
                <Ico n="cross" size={110} c={K.red} sw={2.2} />
                <Tx s={40} w={800} style={{marginTop: 10}}>This site can’t be reached</Tx>
                <Tx s={28} c={K.sub} style={{marginTop: 6}}>DNS is not responding</Tx>
                <div style={{marginTop: 24}}><Pill c={K.green} s={24}>Internet: connected</Pill> <Pill c={K.red} s={24}>Name lookup: failed</Pill></div>
              </div>
            )}
          </div>
        </Box>
        {/* DNS phone book */}
        <Box x={1110} y={270} w={730} h={660} t={pop(f, c(9))} border={fail ? K.red : K.blue}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Ico n="book" size={64} c={fail ? K.red : K.blue} /><div><Tx head s={54} w={800} c={fail ? K.red : K.blue}>DNS</Tx><Tx s={25} c={K.sub}>The Internet’s phone book</Tx></div></div>
          <div style={{marginTop: 22, display: 'flex', justifyContent: 'space-between'}}><Tag>Name</Tag><Tag>IP address</Tag></div>
          <div style={{marginTop: 8, opacity: fail ? 0.3 : 1}}>
            {NAMES.map(([n, a], i) => {
              const hi = i === 1 && f >= c(10) + 30 ? pop(f, c(10) + 30) : 0;
              const scan = f >= c(10) && f < c(10) + 70 && Math.floor((f - c(10)) / 12) % 4 === i;
              return (
                <div key={n} style={{display: 'flex', justifyContent: 'space-between', padding: '20px 18px', marginTop: 8, borderRadius: 16, background: hi > 0 ? `${K.green}22` : scan ? `${K.blue}14` : K.bg, border: `3px solid ${hi > 0 ? K.green : 'transparent'}`, fontSize: 28, fontWeight: 600, color: K.ink, opacity: pop(f, c(9) + 40 + i * 14)}}>
                  <span>{n}</span><span style={{fontWeight: 800, color: hi > 0 ? K.green : K.sub}}>{a}</span>
                </div>
              );
            })}
          </div>
        </Box>
        <Fact t={pop(f, c(11), c(12))} c={K.green} n="check" y={950}>Name → IP address → straight to the right server</Fact>
        <Fact t={pop(f, c(12) + 60)} c={K.red} n="book" y={950}>No DNS = Internet is on, but websites don’t open</Fact>
      </View>
    </Frame>
  );
};
