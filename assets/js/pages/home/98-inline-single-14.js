(function(){
const sec=document.getElementById('startups');if(!sec)return;
const h=sec.querySelector('.sz-h');let n=0;h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w" aria-hidden="true" style="--i:${n++}">${w}</span>`).join(' ');
const D=[
 [{q:"We have an AI product idea. We need it built from the ground up.",a:"We'd take it from idea to launch, end to end.",p:["Shape the first version with you","AI, app and cloud in one team","Architecture that scales with you","All the IP is yours"]},
  {q:"Our MVP works. Now we need the full product, built to scale.",a:"We'd build the full product on the right architecture.",p:["Architecture planned for scale","Keep what works in your MVP","Web, mobile and cloud","Ready for enterprise customers"]},
  {q:"Our AI needs to be more accurate, and cheaper to run.",a:"We'd engineer the AI under the hood.",p:["Fine-tuned models for your tasks","The right model for each task","Rules where AI isn't needed","Tested on every change"]},
  {q:"Complex AI agents are our product.",a:"We'd build agents that hold up in front of real customers.",p:["Multi-step and multi-agent","LLMs, ML and rules together","People approve what matters","Accuracy and cost tracked live"]},
  {q:"We need part of our product built, or our old one re-architected.",a:"We'd slot in alongside your team, without stopping the product.",p:["A module built end to end","Old code re-architected","Released in small steps","Your team stays in control"]}],
 [{q:"We need senior AI engineers, and hiring is too slow.",a:"Your engineers, at your standup in five days.",p:["Top 5% vetted talent","You interview and choose","Your hours, your tools","Scale with two weeks' notice"]},
  {q:"Our team can't keep up with the roadmap.",a:"Extra senior hands, working as part of your team.",p:["Full-stack and AI engineers","Your processes, your backlog","Managed by you","Operated by us"]},
  {q:"We need a mobile team for our app.",a:"A mobile team that ships alongside your own.",p:["iOS and Android","Flutter or React Native","QA built in","All the IP is yours"]},
  {q:"We need a data team to make sense of our product data.",a:"Data engineers who turn your product data into decisions.",p:["Pipelines and warehouse","Dashboards your team uses","Ready for AI later","Joins your standups"]},
  {q:"We'd like our own engineering centre in India one day.",a:"We'd build it with you, run it, then hand it over.",p:["Start as a remote team","Your brand, a dedicated bay","We run it while it grows","Then it becomes yours"]}],
 [{q:"Our first enterprise customer wants it in their cloud.",a:"We'd set your product up in their environment, so your team doesn't have to.",p:["Their cloud, their rules","Sign-in and security set up","Connected to their systems","Support after go-live"]},
  {q:"Every enterprise customer wants the product shaped to their workflow.",a:"We'd tailor it for each customer, without forking your core product.",p:["Their workflows and fields","Configured, not forked","Tested in their setup","Your core code stays clean"]},
  {q:"A bank wants us to pass their security review.",a:"We'd get your product ready for it, with evidence they can check.",p:["Security questions answered","Deployment hardened","Data kept where they need it","Your roadmap untouched"]},
  {q:"Each customer wants us connected to their ERP and CRM.",a:"We'd build the connections once and reuse them across customers.",p:["ERP and CRM connectors","Data warehouse links","Kept out of your core code","Maintained for you"]},
  {q:"Our engineers spend more time on customer rollouts than product.",a:"We'd run every rollout, so your team can keep building.",p:["A forward deployment team","One playbook for every customer","Feedback passed to your team","You keep every customer"]}]];
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mode=0,idx=0,run=0,paused=false,seen=false,visible=false,t0=0,DUR=7600;
let lastF=performance.now();
function frame(now){const dt=Math.min(.05,(now-lastF)/1000);lastF=now;
 if(visible){V.tick(now,dt);if(!paused&&!reduce){const f=Math.min(1,(now-t0)/DUR);const bar=$('szBars').children[idx];if(bar)bar.querySelector('i').style.setProperty('--f',f);if(f>=1)go(mode,(idx+1)%D[mode].length)}}
 requestAnimationFrame(frame)}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* ---------- B: particle word ---------- */
const V=(()=>{const R=$('szR');const cv=document.createElement('canvas');cv.className='pb-c';R.appendChild(cv);const ctx=cv.getContext('2d');
 const tags=document.createElement('div');tags.className='pb-t';R.appendChild(tags);
 const WORDS=[["LAUNCH","SCALE","TUNED","AGENTS","REBUILD"],["AI TEAM","FULL STACK","APP TEAM","DATA TEAM","YOUR CENTRE"],["DEPLOY","CUSTOMISE","SECURE","INTEGRATE","ROLLOUT"]];
 let W=0,H=0,dpr=1,P=[],N=1500,mx=-999,my=-999,mode='cloud',act=-1,actT=0,cards=[];
 R.addEventListener('pointermove',e=>{const r=R.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});R.addEventListener('pointerleave',()=>{mx=my=-999});
 function size(){W=R.clientWidth;H=R.clientHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;N=W<500?900:1500;
  while(P.length<N)P.push({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,tx:Math.random()*W,ty:Math.random()*H,s:.6+Math.random()*1.3,ph:Math.random()*6.28});P.length=N}
 function targets(word){const oc=document.createElement('canvas');const tH=(tags.offsetHeight||(W<500?130:180)),top=46,bot=H-tH-(W<500?18:28),aH=Math.max(60,bot-top);const tw=Math.round(W),th=Math.round(aH);oc.width=tw;oc.height=th;const o=oc.getContext('2d');
  let fs=Math.min(th*.78,tw*1.55/Math.max(3,word.length));o.font=`700 ${fs}px 'Space Grotesk', Arial, sans-serif`;let mw=o.measureText(word).width;if(mw>tw*.88){fs*=tw*.88/mw;o.font=`700 ${fs}px 'Space Grotesk', Arial, sans-serif`}
  o.textAlign='center';o.textBaseline='middle';o.fillStyle='#000';o.fillText(word,tw/2,th/2+fs*.04);const d=o.getImageData(0,0,tw,th).data;const pts=[];const st=W<500?3:3;
  for(let y=0;y<th;y+=st)for(let x=0;x<tw;x+=st)if(d[(y*tw+x)*4+3]>128)pts.push([x,y+top]);
  for(let k=pts.length-1;k>0;k--){const j=(Math.random()*(k+1))|0;[pts[k],pts[j]]=[pts[j],pts[k]]}return pts}
 function hide(){mode='cloud';act=-1;tags.querySelectorAll('span').forEach(c=>c.classList.remove('v','on'));cards=[];P.forEach(p=>{const a=Math.random()*6.28,r=Math.min(W,H)*(.25+Math.random()*.4);p.tx=W/2+Math.cos(a)*r;p.ty=H*.42+Math.sin(a)*r*.7;p.vx+=(Math.random()-.5)*14;p.vy+=(Math.random()-.5)*14});tags.classList.remove('v')}
 async function show(it,m,i,alive){await document.fonts.ready;tags.innerHTML=it.p.map((t,k)=>`<span><i>0${k+1}</i><b>${t}</b></span>`).join('');cards=[...tags.children];await sleep(350);if(!alive())return;const pts=targets(WORDS[m][i]);mode='word';
  P.forEach((p,k)=>{if(pts.length){const q=pts[k%pts.length];p.wx=q[0]+(Math.random()-.5)*2.4;p.wy=q[1]+(Math.random()-.5)*2.4;p.tx=p.wx;p.ty=p.wy;p.msg=0}});
  await sleep(550);if(!alive())return;
  for(let k=0;k<4;k++){if(!alive())return;feed(k,46);cards[k].classList.add('v');await sleep(170)}
  act=0;actT=performance.now();setAct(0)}
 function setAct(k){cards.forEach((c,j)=>c.classList.toggle('on',j===k));feed(k,40)}
 function feed(k,n){const c=cards[k];if(!c)return;const RR=R.getBoundingClientRect(),r=c.getBoundingClientRect();const now=performance.now();
  for(let j=0;j<n;j++){const p=P[(Math.random()*P.length)|0];p.tx=r.left-RR.left+8+Math.random()*(r.width-16);p.ty=r.top-RR.top+6+Math.random()*(r.height-12);p.msg=now+700+Math.random()*500}}
 const C=[[127,208,216],[160,190,253],[56,106,248]];
 function col(t){const a=t<.5?C[0]:C[1],b=t<.5?C[1]:C[2],u=t<.5?t*2:(t-.5)*2;return`rgb(${a.map((c,i)=>Math.round(c+(b[i]-c)*u)).join(',')})`}
 const PAL=["#386AF8", "#3668F5", "#3566F2", "#3364EF", "#3262EC", "#3060E9", "#2F5EE6", "#2D5CE3", "#2B5AE0", "#2A58DD", "#2856DA", "#2754D7", "#2553D3", "#2451D0", "#224FCD", "#214DCA", "#1F4BC7", "#1D49C4", "#1C47C1", "#1A45BE", "#1943BB", "#1741B8", "#163FB5", "#143DB2"];
 let last=performance.now();
 function tick(now){const dt=Math.min(.033,(now-last)/1000);last=now;if(act>=0&&now-actT>1900){act=(act+1)%4;actT=now;setAct(act)}const t=now/1000;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  for(const p of P){if(p.msg&&now>p.msg){p.msg=0;p.tx=p.wx;p.ty=p.wy}const inCard=p.msg>0;let ax=(p.tx-p.x)*(mode==='word'?9:1.6),ay=(p.ty-p.y)*(mode==='word'?9:1.6);
   if(mode==='cloud'){ax+=Math.sin(p.y*.02+t+p.ph)*30;ay+=Math.cos(p.x*.02+t*.8)*30}
   if(mx>-999){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<7000){const f=(7000-d2)/7000*900;const d=Math.sqrt(d2)+.1;ax+=dx/d*f;ay+=dy/d*f}}
   p.vx=(p.vx+ax*dt)*Math.pow(.02,dt);p.vy=(p.vy+ay*dt)*Math.pow(.02,dt);p.x+=p.vx*dt*6;p.y+=p.vy*dt*6;
   const ci=Math.max(0,Math.min(23,Math.round((p.x/W*.8+p.y/H*.2)*23)));ctx.globalAlpha=inCard?.85:1;ctx.fillStyle=inCard?'#386AF8':PAL[ci];ctx.fillRect(p.x,p.y,p.s+.4,p.s+.4)}ctx.globalAlpha=1}
 return{hide,show,tick,size}})();

/* ---------- story ---------- */
function bars(){$('szBars').innerHTML=D[mode].map((_,k)=>`<button class="sz-bar" aria-label="Example ${k+1}"><i style="--f:${k<idx?1:0}"></i></button>`).join('');
 [...$('szBars').children].forEach((b,k)=>b.onclick=()=>go(mode,k))}
async function go(m,i){const id=++run;mode=m;idx=i;t0=performance.now()+1e9;const alive=()=>id===run;
 sec.querySelectorAll('.sz-tab').forEach((t,k)=>{t.classList.toggle('on',k===m);t.setAttribute('aria-selected',k===m)});bars();
 $('szCount').textContent=`${i+1} of ${D[m].length}`;const it=D[m][i];
 V.hide();$('szAns').classList.remove('v');
 const T=$('szTyped');T.textContent='';
 for(const ch of it.q){if(!alive())return;T.textContent+=ch;await sleep(reduce?0:22)}
 await sleep(200);if(!alive())return;
 $('szAns').textContent=it.a;$('szAns').classList.add('v');
 await V.show(it,m,i,alive);if(!alive())return;
 t0=performance.now()}
$('szPP').onclick=()=>{paused=!paused;$('szPP').setAttribute('aria-label',paused?'Play':'Pause');$('szPPi').setAttribute('d',paused?'M3 2l7 4-7 4z':'M3 2h2v8H3zM7 2h2v8H7z');if(!paused)t0=performance.now()-((parseFloat($('szBars').children[idx]?.querySelector('i').style.getPropertyValue('--f'))||0)*DUR)};
$('szPrev').onclick=()=>go(mode,(idx-1+D[mode].length)%D[mode].length);$('szNext').onclick=()=>go(mode,(idx+1)%D[mode].length);
$('szCaps').querySelector('.sz-cb').onclick=e=>{const c=$('szCaps'),o=c.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
sec.querySelectorAll('.sz-tab').forEach(t=>t.onclick=()=>go(+t.dataset.m,0));
V.size();
addEventListener('resize',()=>V.size());requestAnimationFrame(frame);
new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;if(visible&&!seen){seen=true;sec.classList.add('in');setTimeout(()=>go(0,0),400)}}),{threshold:.2}).observe(sec);
})();
