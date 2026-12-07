import React from 'react';
import {At, Bar, Box, Fact, Frame, Ico, ip, K, Pill, pop, Tag, Tx, View} from '../kit';
import {loc} from '../tl';

const {c} = loc('s12');
const Field: React.FC<{label: string; t: number; hi: boolean; children: React.ReactNode}> = ({label, t, hi, children}) => (
  <div style={{opacity: t, transform: `translateY(${(1 - t) * 16}px)`, padding: '20px 26px', borderRadius: 22, background: '#fff', border: `3px solid ${hi ? K.blue : 'transparent'}`, boxShadow: '0 6px 18px rgba(30,45,90,0.07)'}}>
    <Tag c={hi ? K.blue : K.faint}>{label}</Tag><div style={{marginTop: 10}}>{children}</div>
  </div>
);
const Toggle: React.FC<{on: number}> = ({on}) => <div style={{width: 84, height: 46, borderRadius: 23, background: on > 0.5 ? K.green : '#CBD3E1', position: 'relative'}}><div style={{position: 'absolute', left: 5 + 38 * on, top: 5, width: 36, height: 36, borderRadius: 18, background: '#fff'}} /></div>;

/** Chapter 12 – Wi-Fi safety (router settings page + public Wi-Fi) */
export const S12: React.FC<{f: number}> = ({f}) => {
  const pw = 'Chai@Monsoon#2047';
  const n = Math.max(0, Math.min(pw.length, Math.floor((f - c(2) - 30) / 5)));
  const str = n / pw.length;
  const wpa3 = f >= c(3) + 150;
  const admin = ip(f, [c(4) + 150, c(4) + 165], [0, 1]);
  const guest = ip(f, [c(5) + 40, c(5) + 55], [0, 1]);
  const sec = f >= c(5) ? 4 : f >= c(4) ? 3 : f >= c(3) ? 2 : f >= c(2) ? 1 : 0;
  const unk = f >= c(10) + 150;
  return (
    <Frame title="192.168.1.1 · Router settings" no={12} head="Keep your Wi-Fi safe" f={f}>
      <View f={f} a={0} z={c(6) - 6}>
        <div style={{position: 'absolute', left: 80, top: 270, width: 1100, display: 'flex', flexDirection: 'column', gap: 16}}>
          <Field label="Wi-Fi password" t={pop(f, c(2))} hi={sec === 1}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{flex: 1, height: 60, borderRadius: 14, background: K.bg, display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: 'Inter', fontWeight: 700, fontSize: 32, letterSpacing: 2, color: K.ink}}>{pw.slice(0, n)}<span style={{width: 3, height: 34, background: K.blue, opacity: Math.floor(f / 15) % 2}} /></div>
              <div style={{width: 260}}><Bar p={str} c={str < 0.4 ? K.red : str < 0.75 ? K.yellow : K.green} /><Tx s={22} w={700} c={str < 0.4 ? K.red : str < 0.75 ? K.yellow : K.green} style={{marginTop: 6}}>{str < 0.4 ? 'Weak' : str < 0.75 ? 'Medium' : 'Strong'} · {n} characters</Tx></div>
            </div>
          </Field>
          <Field label="Security mode" t={pop(f, c(3))} hi={sec === 2}>
            <div style={{display: 'flex', gap: 14}}>{['Open', 'WPA2', 'WPA3'].map((m) => { const sel = wpa3 ? m === 'WPA3' : m === 'WPA2'; return <div key={m} style={{padding: '12px 30px', borderRadius: 14, fontSize: 30, fontWeight: 700, background: sel ? K.green : K.bg, color: sel ? '#fff' : m === 'Open' ? K.red : K.sub}}>{m}{m === 'WPA3' && sel ? ' · newest, safest' : ''}</div>; })}</div>
          </Field>
          <Field label="Router admin password" t={pop(f, c(4))} hi={sec === 3}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, fontWeight: 700}}>
              <span style={{color: admin > 0.5 ? K.faint : K.red, textDecoration: admin > 0.5 ? 'line-through' : undefined}}>admin</span>
              <span style={{opacity: admin}}>→ <span style={{color: K.green}}>••••••••••••</span></span>
              <span style={{marginLeft: 'auto'}}><Pill c={admin > 0.5 ? K.green : K.red} s={24}>{admin > 0.5 ? 'Changed' : 'Default · easy to guess'}</Pill></span>
            </div>
          </Field>
          <Field label="Guest network" t={pop(f, c(5))} hi={sec === 4}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}><Toggle on={guest} /><Tx s={30} w={700}>SharmaHome_Guest</Tx><span style={{marginLeft: 'auto', opacity: guest}}><Pill c={K.green} s={24}>Internet only · no access to your devices</Pill></span></div>
          </Field>
        </div>
        <Box x={1220} y={270} w={620} h={600} t={pop(f, c(1))} border={K.blue} pad={36}>
          <Ico n="shield" size={150} c={K.blue} sw={1.4} />
          <Tx head s={48} w={800} style={{marginTop: 14}}>Your Wi-Fi is the digital door of your home</Tx>
          <div style={{marginTop: 26, display: 'flex', flexDirection: 'column', gap: 12}}>
            {['12+ characters · letters, numbers, symbols', 'WPA2 or WPA3', 'Change the admin password', 'Guest network for visitors'].map((t, i) => <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, opacity: sec > i ? 1 : 0.25}}><Ico n="check" size={30} c={K.green} sw={3} /><Tx s={25} w={600}>{t}</Tx></div>)}
          </div>
        </Box>
      </View>
      <View f={f} a={c(6) - 6}>
        <Box x={80} y={270} w={840} h={660} t={1}>
          <Tag>Public Wi-Fi · station, cafe, airport</Tag>
          <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18}}>
            {([['Station_Free_WiFi', false], ['Station_Free_WiFi_', true], ['Cafe_Guest', false]] as [string, boolean][]).map(([nm, evil], i) => { const flag = evil && f >= c(8); return (
              <div key={nm} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '22px 22px', borderRadius: 18, background: flag ? `${K.red}14` : K.bg, border: `3px solid ${flag ? K.red : 'transparent'}`, opacity: pop(f, c(6) + i * 20)}}>
                <Ico n="wifi" size={46} c={flag ? K.red : K.sub} sw={2.2} /><Tx s={32} w={700}>{nm}</Tx>
                <span style={{marginLeft: 'auto'}}>{flag ? <Pill c={K.red} solid s={22}>Fake look-alike</Pill> : <Pill c={K.faint} s={22}>Open</Pill>}</span>
              </div>
            ); })}
          </div>
          <div style={{marginTop: 26, opacity: pop(f, c(7))}}><Pill c={K.red} s={28}><Ico n="cross" size={30} c={K.red} sw={3} />Avoid banking and payments here</Pill></div>
          <Tx s={26} c={K.sub} style={{marginTop: 16, opacity: pop(f, c(8))}}>Anyone can create a fake network with a similar name and try to watch your data</Tx>
        </Box>
        <Box x={950} y={270} w={890} h={250} t={pop(f, c(9))} border={K.green}>
          <Tag c={K.green}>Look for the lock</Tag>
          <div style={{marginTop: 16, height: 70, borderRadius: 35, background: K.bg, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 14, fontSize: 32, fontWeight: 700}}>
            <Ico n="lock" size={40} c={K.green} sw={2.4} /><span style={{color: K.green}}>https://</span><span>sbkbank.in</span>
          </div>
          <Tx s={26} c={K.sub} style={{marginTop: 14}}>Lock = your data travels locked (encrypted)</Tx>
        </Box>
        <Box x={950} y={550} w={890} h={380} t={pop(f, c(10))} border={unk ? K.red : undefined}>
          <Tag c={unk ? K.red : K.faint}>Connected devices · check now and then</Tag>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14}}>
            {([['phone', 'Sharma-Phone', false], ['laptop', 'Sharma-Laptop', false], ['tv', 'Living-Room-TV', false], ['phone', 'Unknown device', true]] as [string, string, boolean][]).map(([ic, nm, bad], i) => (
              <div key={nm} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '11px 18px', borderRadius: 14, background: bad && unk ? `${K.red}18` : K.bg, opacity: pop(f, c(10) + 20 + i * 16)}}>
                <Ico n={ic} size={36} c={bad ? K.red : K.sub} sw={2} /><Tx s={28} w={700} c={bad ? K.red : K.ink}>{nm}</Tx>{bad && unk && <span style={{marginLeft: 'auto'}}><Pill c={K.red} solid s={22}>Change the password</Pill></span>}
              </div>
            ))}
          </div>
        </Box>
      </View>
    </Frame>
  );
};
void At; void Fact;
