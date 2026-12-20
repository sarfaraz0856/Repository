// ---- demo screen engine: builds a recreated chat screen per scene from DEMO and animates it statelessly from t ----
const DS={}, WAY=[]; window.DEMO_CUES={clicks:[],pops:[],chips:[]};
const TT=a=>{const p=PH[a[0]]; return p.start+(a[1]/10)*(p.end-p.start)};
const fchip=f=>`<span class="fc"><b class="${f.k.toLowerCase()}">${f.k}</b>${f.n}</span>`;
function buildDemo(){
  const stage=document.getElementById('stage'), outro=document.querySelector('.scene[data-scene="outro"]');
  for(const [id,cfg] of Object.entries(DEMO)){
    let sec=document.querySelector(`.scene[data-scene="${id}"]`), content;
    if(!sec){sec=document.createElement('section');sec.className='scene';sec.dataset.scene=id;sec.dataset.still='1';
      content=document.createElement('div');content.className='content app-c';sec.appendChild(content);stage.insertBefore(sec,outro)}
    else content=sec.querySelector('.content');
    const hp=cfg.steps.some(s=>s.panel!==undefined);
    const rec=(cfg.recents||['Leave email to manager','Agreement summary','Photosynthesis notes','March sales analysis','EMI calculator']);
    const rl=cfg.title?[cfg.title,...rec.filter(r=>r!==cfg.title)].slice(0,5):rec;const app=document.createElement('div');app.className='app';
    app.innerHTML=`<div class="side"><div class="brand">Claude</div><div class="nb newchat"><i>+</i>New chat</div>
      <div class="nav n-chats">Chats</div><div class="nav n-projects">Projects</div><div class="nav n-art">Artifacts</div>
      <div class="lbl">RECENTS</div>${rl.map((r,i)=>`<div class="rc${i===0&&cfg.title?' act':''}">${r}</div>`).join('')}
      <div class="me"><b>LV</b>Learn Vexa</div></div>
      <div class="main${hp?' hp':''}"><div class="top"><span class="ttl">${cfg.title||'New chat'}</span><span class="demo">DEMO · SCREEN RECREATED FOR THIS TUTORIAL</span></div>
      <div class="ccol"><div class="view"><div class="conv"></div></div>
      <div class="comp"><div class="fcs"></div><div class="inp"><span class="hint">How can I help you today?</span><span class="txt"></span><span class="caret"></span></div>
      <div class="tools"><span class="b plus">+</span><span class="b ws">Web search</span><span class="b rs">Research</span><span class="send">↑</span></div></div></div>
      ${hp?'<div class="panel"><div class="ph2"><span class="pt"></span><span class="share">Share</span></div><div class="pb"></div></div>':''}</div>`;
    content.appendChild(app);
    const caps=document.createElement('div');caps.className='caps';content.appendChild(caps);
    const conv=app.querySelector('.conv'), st={id,cfg,sec,app,conv,view:app.querySelector('.view'),msgs:[],users:[],caps:[],sets:[],clss:[],clears:[],panel:null,from:cfg.from};
    for(const s of cfg.steps){
      if(s.u!==undefined){const m=document.createElement('div');m.className='msg u';
        m.innerHTML=`${s.img?`<div>${s.img}</div>`:''}${s.files?`<div class="fcs">${s.files.map(fchip).join('')}</div>`:''}<div class="bub"></div>`;
        m.querySelector('.bub').textContent=s.u;conv.appendChild(m);st.users.push({s,m});st.msgs.push({el:m,s,kind:'u'})}
      else if(s.a!==undefined){const m=document.createElement('div');m.className='msg a'+(s.cont?' cont':'');
        m.innerHTML=`<div class="av">C</div><div class="body">${s.a}</div>`;conv.appendChild(m);
        // wrap words so the answer can stream; remember for every element how many words come before it
        const words=[],els=[];(function walk(n){for(const c of [...n.childNodes]){
          if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const fr=document.createDocumentFragment();
            for(const p of parts){if(!p)continue;if(/^\s+$/.test(p)){fr.append(p);continue}const w=document.createElement('span');w.textContent=p;w.style.opacity=0;words.push(w);fr.append(w)}c.replaceWith(fr)}
          else if(c.nodeType===1){if(c.classList.contains('bar')||c.dataset.at){continue}els.push([c,words.length]);walk(c)}}})(m.querySelector('.body'));
        st.msgs.push({el:m,s,kind:'a',words,els,n:-1})}
      else if(s.panel!==undefined){const p=app.querySelector('.panel');p.querySelector('.pt').textContent=s.title||'';p.querySelector('.pb').innerHTML=s.panel;st.panel={el:p,s}}
      else if(s.cap!==undefined){const c=document.createElement('div');c.className='cap';c.innerHTML=s.cap;caps.appendChild(c);st.caps.push({el:c,s})}
      else if(s.set!==undefined)st.sets.push(s); else if(s.cls!==undefined)st.clss.push(s); else if(s.clear!==undefined)st.clears.push(s);
    }
    const d=document.createElement('div');d.className='dots3';d.innerHTML='<i></i><i></i><i></i>';conv.appendChild(d);st.dots=d;
    DS[id]=st;
  }
}
function timeDemo(){
  const C=window.DEMO_CUES;
  for(const st of Object.values(DS)){const sc=SC.find(s=>s.id===st.id); if(!sc)continue; st.t0=st.from?TT([st.from,0]):sc.start; st.t1=sc.end;
    const q=s=>st.sec.querySelector(s);
    WAY.push({t:st.t0+0.1,el:st.view,sc:st,click:false,rest:true});
    st.clears.forEach(s=>{s.t=TT(s.clear);WAY.push({t:s.t,el:q('.newchat'),sc:st,click:true})});
    for(const u of st.users){const s=u.s;let t=TT(s.at);u.t0=t;u.files=[];
      for(const f of (s.files||[])){u.files.push({t:t+0.25,f});WAY.push({t:t,el:q('.plus'),sc:st,click:true});t+=0.75}
      if(s.img&&!s.files){u.imgT=t+0.25;WAY.push({t:t,el:q('.plus'),sc:st,click:true});t+=0.75}
      u.ty0=t+0.15;u.ty1=u.ty0+(s.dur||s.u.length/26);u.send=s.send?TT(s.send):u.ty1+0.55;
      WAY.push({t:t,el:q('.inp'),sc:st,click:true,dx:-0.3});WAY.push({t:u.send,el:q('.send'),sc:st,click:true});
      u.m.t=u.send;C.pops.push(u.send)}
    let lastClear=-1;
    for(const m of st.msgs){m.t=m.kind==='u'?m.el.t:TT(m.s.at);
      if(m.kind==='a'){const end=m.s.end?TT(m.s.end):m.t+m.words.length/(m.s.wps||11);m.wps=m.words.length/Math.max(0.2,end-m.t);m.end=end}
      const cl=st.clears.map(c=>c.t).filter(c=>c>m.t-1e-6).sort((a,b)=>a-b)[0];m.until=cl===undefined?1e9:cl}
    if(st.panel){st.panel.t=TT(st.panel.s.at);C.chips.push(st.panel.t)}
    st.caps.forEach(c=>{c.t=TT(c.s.at);c.out=c.s.out?TT(c.s.out):c.t+(c.s.hold||4.5);C.chips.push(c.t)});
    st.sets.forEach(s=>{s.t=TT(s.at);s.el=q(s.set);s.orig=s.el.innerHTML});
    st.clss.forEach(s=>{s.t=TT(s.at);s.el=q(s.cls)});
    for(const s of st.cfg.steps) if(s.click!==undefined) WAY.push({t:TT(s.at),el:null,sel:s.click,sc:st,click:true});
  }
  WAY.sort((a,b)=>a.t-b.t); for(const w of WAY) if(w.click) C.clicks.push(+w.t.toFixed(3));
}
function wpos(w){const el=w.el||w.sc.sec.querySelector(w.sel); if(el){const r=el.getBoundingClientRect(); if(r.width>0)return [r.left+r.width*(0.5+(w.dx||0)),r.top+r.height*0.5]}
  const r=w.sc.view.getBoundingClientRect(); return r.width>0?[r.left+r.width*0.6,r.top+r.height*0.6]:[1100,560]}
function demoRender(t){
  let active=null;
  for(const st of Object.values(DS)){ if(st.t0===undefined||st.sec.style.display==='none')continue;
    const ao=st.from?easeOut(clamp((t-st.t0)/0.6,0,1)):1; st.app.style.opacity=ao; st.app.style.transform=st.from?`translateY(${(1-ao)*40}px) scale(${0.97+0.03*ao})`:'';
    if(t>=st.t0-0.2&&t<=st.t1)active=st;
    // composer
    let txt='',chips='';const typing=st.users.find(u=>t>=u.t0-0.3&&t<u.send);
    if(typing){const k=clamp((t-typing.ty0)/(typing.ty1-typing.ty0),0,1);txt=typing.s.u.slice(0,Math.floor(typing.s.u.length*k));
      chips=typing.files.filter(f=>t>=f.t).map(f=>fchip(f.f)).join('')+(typing.imgT&&t>=typing.imgT?'<span class="fc"><b class="img">IMG</b>photo.jpg</span>':'')}
    const inp=st.app.querySelector('.inp');const key=txt+'|'+chips;
    if(inp._k!==key){inp._k=key;inp.querySelector('.txt').textContent=txt;inp.querySelector('.hint').style.display=txt?'none':'inline';st.app.querySelector('.comp .fcs').innerHTML=chips}
    inp.querySelector('.caret').style.opacity=(typing&&t>=typing.ty0-0.1&&Math.floor(t*2.2)%2===0)?1:0;
    // messages
    let waiting=false;
    for(const m of st.msgs){const on=t>=m.t&&t<m.until;m.el.style.display=on?'':'none';if(!on)continue;
      if(m.kind==='u'){const k=easeOut(clamp((t-m.t)/0.3,0,1));m.el.style.opacity=k;m.el.style.transform=`translateY(${(1-k)*18}px)`}
      else{const n=Math.min(m.words.length,Math.floor((t-m.t)*m.wps)+1);
        if(m.n!==n){m.n=n;m.words.forEach((w,i)=>w.style.opacity=i<n?1:0);for(const [e,i] of m.els)e.style.display=(n>i||n>=m.words.length)?'':'none'}}}
    for(const u of st.users){ if(t>=u.send&&t<(st.clears.map(c=>c.t).filter(c=>c>u.send).sort((a,b)=>a-b)[0]||1e9)){
        const nx=st.msgs.filter(m=>m.kind==='a'&&m.t>=u.send).sort((a,b)=>a.t-b.t)[0]; if(nx&&t<nx.t)waiting=true}}
    st.dots.style.display=waiting?'flex':'none'; if(waiting)[...st.dots.children].forEach((d,i)=>d.style.opacity=0.3+0.7*Math.max(0,Math.sin(t*7-i*0.9)));
    // sets / classes / panel / captions
    const bySel=new Map();for(const s of st.sets){if(!bySel.has(s.el))bySel.set(s.el,{orig:s.orig,html:null,t:-1});const b=bySel.get(s.el);if(t>=s.t&&s.t>b.t){b.t=s.t;b.html=s.html}}
    for(const [el,b] of bySel){const h=b.html===null?b.orig:b.html;if(el._h!==h){el._h=h;el.innerHTML=h}}
    for(const s of st.clss)s.el.classList.toggle(s.add,t>=s.t&&(!s.until||t<TT(s.until)));
    if(st.panel){const k=easeOut(clamp((t-st.panel.t)/0.55,0,1));st.panel.el.style.opacity=k;st.panel.el.style.transform=`translateX(${(1-k)*60}px)`}
    for(const c of st.caps){const k=win(t,c.t,c.out,.35);c.el.style.opacity=k;c.el.style.transform=`translateX(-50%) translateY(${(1-k)*20}px)`}
    // keep the newest message in view
    st.conv.style.transform='';const h=st.conv.scrollHeight,vh=st.view.clientHeight;st.conv.style.transform=h>vh?`translateY(${vh-h}px)`:'';
  }
  // cursor
  const ms=document.getElementById('mouse'),rp=document.getElementById('rip');
  if(!active){ms.style.opacity=0;rp.style.opacity=0;return}
  const ws=WAY.filter(w=>w.sc===active);let i=ws.findIndex(w=>w.t>=t);let x,y;
  if(i===-1){[x,y]=wpos(ws[ws.length-1])}else if(i===0){[x,y]=wpos(ws[0])}
  else{const a=ws[i-1],b=ws[i];const d=Math.min(0.75,Math.max(0.25,b.t-a.t));const k=ease(clamp((t-(b.t-d))/d,0,1));const [ax,ay]=wpos(a),[bx,by]=wpos(b);
    x=ax+(bx-ax)*k;y=ay+(by-ay)*k-Math.sin(Math.PI*k)*Math.min(40,Math.abs(bx-ax)*0.08)}
  ms.style.opacity=clamp((t-active.t0)/0.4,0,1)*clamp((active.t1-t)/0.3,0,1);ms.style.transform=`translate(${x-3}px,${y-2}px)`;
  const lc=ws.filter(w=>w.click&&w.t<=t).pop();
  if(lc&&t-lc.t<0.4){const k=(t-lc.t)/0.4;const [cx,cy]=wpos(lc);rp.style.opacity=(1-k)*0.8;rp.style.transform=`translate(${cx}px,${cy}px) scale(${0.3+k*0.9})`}else rp.style.opacity=0;
}
const _init0=window.init,_render0=window.render;
window.init=function(){buildDemo();_init0();timeDemo()};
window.render=async function(t){await _render0(t);demoRender(t);return true};
