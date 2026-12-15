"""Adds the motion-graphics layer to scenes_light.html: Ken Burns camera per scene, camera push toward the active
element, pop/slide entrances, highlight pulse, scene wipe, drifting colour blobs. Idempotent on the v1 file."""
import re, sys
p = 'graphics/scenes_light.html'; h = open(p, encoding='utf-8').read()
CSS = """
  /* ---- effects layer ---- */
  #blobs{position:absolute;inset:0;overflow:hidden}
  .blob{position:absolute;width:900px;height:900px;border-radius:50%;filter:blur(90px);opacity:.55;mix-blend-mode:multiply}
  .b0{background:radial-gradient(circle,#FBE3D6 0%,rgba(251,227,214,0) 70%)}
  .b1{background:radial-gradient(circle,#F6ECCF 0%,rgba(246,236,207,0) 70%)}
  .b2{background:radial-gradient(circle,#E3E9F4 0%,rgba(227,233,244,0) 70%)}
  #wipe{position:absolute;top:0;bottom:0;width:260px;left:-300px;background:linear-gradient(90deg,rgba(217,119,87,0),rgba(217,119,87,.55),rgba(217,119,87,0));opacity:0;pointer-events:none}
  #vig{position:absolute;inset:0;background:radial-gradient(1500px 900px at 50% 50%,rgba(0,0,0,0) 60%,rgba(60,40,20,.08) 100%);pointer-events:none}
  .scene{will-change:transform,opacity,filter}
  .on{box-shadow:0 0 0 var(--ring,5px) rgba(217,119,87,var(--ringa,.18)),0 18px 40px rgba(60,50,40,.10)}
  .hdr h1,.big{will-change:clip-path,transform}
"""
h = h.replace('</style>', CSS + '</style>', 1)
h = h.replace('<div id="dots"></div>', '<div id="blobs"><div class="blob b0"></div><div class="blob b1"></div><div class="blob b2"></div></div>\n<div id="dots"></div>', 1)
h = h.replace('<div id="sect">', '<div id="vig"></div><div id="wipe"></div>\n<div id="sect">', 1) if '<div id="sect">' in h else h.replace('</div>\n</body>', '<div id="vig"></div><div id="wipe"></div>\n</div>\n</body>', 1)
JS = r"""<script>
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const easeOut=x=>1-Math.pow(1-x,3);
const back=x=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)}; // overshoot
function win(t,a,b,d=.35){if(t<a-d||t>b+d)return 0;if(t<a)return easeOut((t-(a-d))/d);if(t>b)return 1-easeOut((t-b)/d);return 1}
let PH={},SC=[],EL=[],BARS=[],ACT=[],SCENES={},POS=new Map();
const S=id=>PH[id].start, E=id=>PH[id].end;
window.init=function(){
  for(const p of TIM.timings)PH[p.id]=p; SC=TIM.scenes;
  document.querySelectorAll('.scene').forEach(s=>SCENES[s.dataset.scene]=s);
  document.querySelectorAll('[data-at]').forEach(e=>{ if(e.classList.contains('bar'))return; EL.push(e) });
  document.querySelectorAll('.bar').forEach(e=>BARS.push(e));
  document.querySelectorAll('[data-act]').forEach(e=>ACT.push(e));
  const d=document.getElementById('dots'); for(let i=0;i<34;i++){const x=document.createElement('div');x.className='dot';d.appendChild(x)}
  // remember any authored inline transform so the animation can compose with it
  for(const e of [...EL,...ACT]) if(!e.dataset.tf) e.dataset.tf=e.style.transform||'';
};
function at(e){const id=e.dataset.at;const p=PH[id];if(!p)return 0;const sc=p.orig_dur?(p.end-p.start)/p.orig_dur:1;return p.start+parseFloat(e.dataset.off||0)*sc}
// layout position (ignores transforms) of an element's centre inside the 1920x1080 stage
function centre(e){if(POS.has(e))return POS.get(e);let x=e.offsetWidth/2,y=e.offsetHeight/2,n=e;
  while(n&&n.id!=='stage'&&!n.classList.contains('scene')){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}
  if(e.offsetWidth>0){POS.set(e,[x,y]);return [x,y]}return [960,540]}
const KB=[[-22,-12,1.05],[20,-8,1.045],[-16,14,1.055],[18,12,1.05]]; // Ken Burns drift (px) + end scale per scene
window.render=async function(t){
  // drifting colour blobs + floating dots
  const bl=document.querySelectorAll('.blob'); bl.forEach((b,i)=>{const sp=[0.07,0.05,0.06][i];
    b.style.transform=`translate(${[-200,1000,400][i]+Math.sin(t*sp+i*2)*260}px,${[-300,200,500][i]+Math.cos(t*sp*0.8+i)*200}px) scale(${1+0.12*Math.sin(t*0.09+i)})`});
  document.querySelectorAll('.dot').forEach((x,i)=>{const sx=(i*137)%1920, sy=(i*271)%1080;
    x.style.transform=`translate(${(sx+Math.sin(t*0.13+i)*60+ t*6*(i%3+1))%1940-10}px,${(sy+Math.cos(t*0.11+i*1.7)*50)%1100-10}px) rotate(${t*8+i*20}deg)`});
  let cur=null;
  // scene wipe band: sweeps across at every scene start
  const wp=document.getElementById('wipe'); let wo=0,wx=-300;
  for(const s of SC){const k=(t-(s.start-0.35))/0.55; if(k>=0&&k<=1){wo=Math.sin(Math.PI*k);wx=-300+k*2500}}
  wp.style.opacity=wo; wp.style.transform=`translateX(${wx}px) skewX(-12deg)`;
  SC.forEach((s,si)=>{const el=SCENES[s.id]; if(!el)return; const o=win(t,s.start-0.15,s.end-0.1,.35);
    el.style.display=o>0?'block':'none'; el.style.opacity=o;
    if(o>0){const len=Math.max(1,s.end-s.start), pr=clamp((t-s.start)/len,0,1);
      const [dx,dy,ks]=KB[si%KB.length]; let k=1+(ks-1)*pr, tx=dx*pr, ty=dy*pr;
      // camera push toward the element being talked about
      let px=0,py=0,pz=0; for(const e of ACT){ if(!el.contains(e))continue; const ids=e.dataset.act.split(',');const a=S(ids[0]),b=E(ids[ids.length-1]);
        if(t>=a&&t<=b+0.2){const w=easeOut(clamp((t-a)/0.8,0,1))*(1-easeOut(clamp((t-b-0.2+0.6)/0.6,0,1)));const [cx,cy]=centre(e);
          if(w>pz){pz=w;px=cx;py=cy}}}
      if(pz>0){const z=0.035*pz;k*=1+z;tx+=(960-px)*z*0.6;ty+=(540-py)*z*0.6}
      // entry: slide + scale + blur in; exit: scale up + blur out
      const ein=1-o; const dir=si%2?1:-1; const entering=t<s.start+0.5;
      const sx=entering?dir*70*ein:0, sc=entering?1-0.06*ein:1+0.05*ein;
      el.querySelector('.content').style.transform=`translate(${tx+sx}px,${ty}px) scale(${k*sc})`;
      el.style.filter=ein>0.02?`blur(${ein*7}px)`:'none';
      if(o>0.5)cur=s}});
  for(const e of EL){const a=at(e); let o=clamp((t-a)/0.55,0,1); const eo=easeOut(o), eb=back(o);
    if(e.dataset.out&&PH[e.dataset.out]){const b=S(e.dataset.out); o*=1-easeOut(clamp((t-b+0.2)/0.4,0,1))}
    if(e.classList.contains('tok'))e.style.display=o>0?'inline-block':'none';
    e.style.opacity=eo*(e.dataset.out?o/(o||1):1);
    const base=e.dataset.tf||''; let tf;
    if(e.classList.contains('chip')||e.classList.contains('arrow')) tf=`translateX(${(1-eb)*-60}px) scale(${0.7+0.3*eb})`;
    else if(e.classList.contains('card')||e.classList.contains('node')) tf=`translateY(${(1-eo)*60}px) scale(${0.88+0.12*eb})`;
    else if(e.classList.contains('hdr')||e.classList.contains('big')) tf=`translateX(${(1-eo)*-40}px)`;
    else tf=`translateY(${(1-eo)*26}px) scale(${0.96+0.04*eb})`;
    e.style.transform=(base+' '+tf).trim();
    if(e.classList.contains('hdr')||e.classList.contains('big')){const r=clamp((t-a)/0.7,0,1);e.style.clipPath=r<1?`inset(-20px ${(1-easeOut(r))*100}% -20px -20px)`:'none'}}
  for(const b of BARS){const a=at(b); let w=parseFloat(b.dataset.w)*easeOut(clamp((t-a)/0.9,0,1));
    if(b.dataset.at2&&PH[b.dataset.at2]){const a2=S(b.dataset.at2);w+= (parseFloat(b.dataset.w2)-parseFloat(b.dataset.w))*ease(clamp((t-a2)/Math.max(1,E(b.dataset.at2)-a2),0,1))}
    b.style.width=w+'%'}
  for(const e of ACT){const ids=e.dataset.act.split(',');const a=S(ids[0]),b=E(ids[ids.length-1]);const on=t>=a&&t<=b+0.2;e.classList.toggle('on',on);
    if(on){const k=clamp((t-a)/0.5,0,1);const ring=5+14*Math.sin(Math.PI*k)*(1-k*0.3);e.style.setProperty('--ring',ring+'px');e.style.setProperty('--ringa',(0.18+0.25*Math.sin(Math.PI*k)).toFixed(3));
      const pop=1+0.025*Math.sin(Math.PI*k); if(!EL.includes(e)) e.style.transform=((e.dataset.tf||'')+` scale(${pop})`).trim(); else if(k<1) e.style.transform+=` scale(${pop})`}
    else if(!EL.includes(e)) e.style.transform=e.dataset.tf||''}
  const tm=document.getElementById('thinkTimer'); if(tm&&PH.th1){tm.textContent=Math.max(0,Math.floor(t-S('th1')-2.2))+'s'}
  const er=document.querySelectorAll('#effortRow .node'); if(er.length&&PH.th3){const k=Math.floor(clamp((t-S('th3'))/Math.max(1,E('th3')-S('th3')),0,0.999)*5);er.forEach((n,i)=>n.classList.toggle('on',t>=S('th3')&&i===k))}
  document.querySelectorAll('.blink').forEach(c=>c.style.opacity=(Math.floor(t*2)%2)?0.2:1);
  const sb=document.getElementById('subBtn'); if(sb&&PH.o2){const t0=S('o2')+2.6; if(t>t0) sb.style.transform=`scale(${1+.05*Math.sin((t-t0)*9)*Math.exp(-(t-t0)*1.5)})`}
  const st=document.getElementById('sect'); if(cur&&cur.id!=='intro'&&cur.id!=='outro'){const [n,...r]=cur.chapter.split(' ');st.innerHTML=`<b>${n}</b>&nbsp; ${r.join(' ')}`;const so=win(t,cur.start,cur.end-0.1,.3);st.style.opacity=so;st.style.transform=`translateX(-50%) translateY(${(1-so)*-30}px)`}else st.style.opacity=0;
  return true;
};
</script>"""
h = re.sub(r'<script>.*?</script>', lambda m: JS, h, count=1, flags=re.S)
open(p, 'w', encoding='utf-8').write(h); print('patched', len(h))
