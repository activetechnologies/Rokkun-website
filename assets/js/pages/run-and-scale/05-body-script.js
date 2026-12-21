{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{if(!el)return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['gap','Why scaling stalls'],['layer','Control layer'],['build','Offerings'],['trace','Improve'],['portfolio','Prove'],['run','Run it together'],['rokkun','Why Rokkun'],['faq','FAQ']];
const OWN=[];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average client tenure'],['Zero','','clients lost over quality'],['ISO','','9001 and 27001']];
const PARTS={"team": ["AI systems, by team", "Each team's models and agents, including agents bought from other vendors. None of them connects to models or systems directly any more.", ""], "id": ["Identity and permissions", "Each agent has its own identity. Access is scoped to its task, narrowed for sensitive systems, and its credentials expire.", "4.1"], "pol": ["Policy and approvals", "Approval gates and autonomy limits are enforced here, in code, on every request. Above a limit, the work waits for a person.", "4.1"], "rt": ["Routing and cost", "Sends each task to the right-sized model, switches provider when one fails, and records cost by team and use case.", "4.3"], "mod": ["Models", "Any provider, or your own models in your cloud. Swapping a model is a change in one place, not in every system.", ""], "tool": ["Tools and systems", "Your CRM, ERP, documents and data, reached through MCP, using the connections built in Prepare your data and systems.", ""], "tr": ["Tracing", "Every run recorded step by step: inputs, sources, each model and tool call, approvals, time, cost and outcome.", "4.3"], "imp": ["Testing and improvement", "Corrected and failed runs become tests. Fixes are tested before release and signed off by a person.", "4.3"]};
const FQ=[['Pricing and support',[['How is it priced?','A fixed fee for an agreed scope, or time and materials. Managed operations are priced on scope and SLA.'],['Is support round the clock?','If you need it, with SLAs agreed for each use case, covering system performance and output quality.'],['Do we need a new platform licence?','No. We build on open standards such as OpenTelemetry and MCP, in your cloud, or work with platforms you already use.'],['Can we take it in-house later?','Yes. Handover includes the code, infrastructure as code, runbooks, test sets and training.']]],
['Governance',[['Do you only run AI you built?','No. Our systems carry built-in governance. Agents from other vendors are governed through TrustModel, and can report to the same tracing layer where they support it.'],['When does an agent get more autonomy?','When its traces show it meets the agreed quality bar at its current tier, and you sign off. It moves back if quality drops.'],['Will traces store sensitive data?','Sensitive fields are masked before storage, with retention rules and access controls you approve.']]],
['Improvement',[['What does reinforcement learning mean here?','Corrections and outcomes become signals that train a model toward better decisions. We use it where there is enough feedback and tests show a gain. Simpler fixes come first, and a person signs off every release.'],['How many use cases can one layer handle?','The layer is built to grow: each new use case registers, gets its permissions and reports its traces. Capacity is planned with you as volumes grow.'],['What happens when a provider changes its model?','We pin model versions, re-run your test sets, and route to another model if the new one does worse.']]]];
/* footer glass + bars + nav + menu (shared) */
function cols(n,bx,by,w,step,h0,hs){let o='';for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g><polygon points="${f}" fill="none" stroke="#D3DAE6"/><polygon points="${s}" fill="none" stroke="#D3DAE6"/><polygon points="${t}" fill="none" stroke="#D3DAE6"/></g>`}return o}
if($('#fglass'))$('#fglass').innerHTML=cols(5,260,400,60,120,60,40);
const bc=['#FFF3E2','#FFF3E2','#FBEFE0','#CDEFF3','#CDEFF3','#CCDDFF','#CCDDFF','#A9C2FC','#A9C2FC','#CCDDFF','#CDEFF3','#CDEFF3','#FFF3E2','#FFF3E2'];
/* closing band: case stream (page 3) */
(()=>{const sec=$('#contact'),cv=$('#mosaic');if(!cv)return;const cx=cv.getContext('2d');
 const C=['#F2C894','#7FD0D8','#A9C2FC','#7FA6FB','#386AF8'];let W,H,cc,L=[],vis=false,last=0;
 const rr=(x,y,w,h,r)=>{cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()};
 function build(){const d=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const c=sec.querySelector('.card').getBoundingClientRect(),r=sec.getBoundingClientRect();cc=(c.left+c.right)/2-r.left;L=[];
  for(let y=14;y<H-8;y+=34){const sp=22+Math.random()*26,items=[];let x=-Math.random()*200;while(x<W+200){items.push({x,w:26+Math.random()*34,c:C[Math.floor(Math.random()*5)],a:.16+Math.random()*.3,f:Math.random()<.08});x+=60+Math.random()*120}L.push({y,sp,items})}}
 function draw(dt){cx.clearRect(0,0,W,H);
  for(const l of L)for(const it of l.items){it.x+=l.sp*dt;if(it.x>W+60){it.x=-80-Math.random()*120;it.f=Math.random()<.08}
   const near=1-Math.min(1,Math.abs(it.x+it.w/2-cc)/(W*.6));let y=l.y;
   if(it.f){const p=it.x/W;y=l.y-Math.sin(Math.min(1,Math.max(0,(p-.15)/.25))*Math.PI)*16}
   cx.globalAlpha=it.a*(.5+near*.7);cx.fillStyle=it.f&&it.x>W*.4?'#7FD0D8':it.c;rr(it.x,y,it.w,12,6);cx.fill()}
  cx.globalAlpha=1}
 const loop=n=>{const dt=last?Math.min(.05,(n-last)/1000):0;last=n;draw(dt);if(vis)requestAnimationFrame(loop)};
 build();draw(0);let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();draw(0)},150)});
 if(RM)return;new IntersectionObserver(es=>es.forEach(e=>{const was=vis;vis=e.isIntersecting;if(vis&&!was){last=0;requestAnimationFrame(loop)}}),{threshold:.1}).observe(sec);
})();
if($('#hdr')&&$('#menu')){/* pre-v2 header retired: the site header replaces it */
$('#pnav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-sec="${n[0]}">${n[1]}</a>`).join('');
$('#menuList').innerHTML=['For enterprises','For tech startups','Industries','Insights','About'].map((t,i)=>`<a class="mi" href="#top" data-close><em>0${i+1}</em>${t}</a>`).join('');
const hdr=$('#hdr'),prog=$('#prog'),links=$$('#pnav a');
function onScroll(){hdr.classList.toggle('on',scrollY>40);const h=document.documentElement;prog.style.transform=`scaleX(${Math.min(1,scrollY/(h.scrollHeight-innerHeight))})`;
 let cur=null;for(const n of NAV){const el=document.getElementById(n[0]);if(el.getBoundingClientRect().top<180)cur=n[0]}
 links.forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur));const c=links.find(a=>a.dataset.sec===cur);if(c&&c.dataset.seen!=='1'){links.forEach(a=>a.dataset.seen='');c.dataset.seen='1';$('#pnav').scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=$('#mbtn'),menu=$('#menu');
function setMenu(o){mb.setAttribute('aria-expanded',o);menu.classList.toggle('open',o);document.documentElement.style.overflow=o?'hidden':'';hdr.style.position=o?'fixed':'';hdr.style.left=hdr.style.right=o?'0':'';if(o)hdr.classList.add('on')}
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',e=>{if(e.target.closest('[data-close]'))setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1023)setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))setMenu(false)});
}
if($('#subForm'))$('#subForm').addEventListener('submit',e=>{e.preventDefault();$('#subMsg').textContent='Thanks. This is a preview, so nothing was sent.'});
function countIn(root){if(RM)return;root.querySelectorAll('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);if(isNaN(end))return;const t0=performance.now();
 const f=n=>{const k=Math.min(1,(n-t0)/1100);el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}


/* 1. hero: control layer console */
(()=>{const con=$('#con');if(!con)return;const st=$('#conSt'),tk=$('#tk'),rows=$$('#sys li');
 const cnt=(el,to,ms)=>{if(RM){el.textContent=to.toLocaleString('en-US');return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 const RUNS=[['RUN-30418','Referral intake',2,4],['RUN-30419','Customer onboarding',0,-1],['RUN-30420','Quality inspection',1,-1],['RUN-30421','Lease enquiries',3,2],['RUN-30422','Vendor agent: helpdesk',4,-1]];
 let vis=false,k=0,tm=null,n=30422;
 const tick=()=>{if(!vis){tm=setTimeout(tick,1200);return}const [id,nm,row,h]=RUNS[k%RUNS.length];k++;n++;
  tk.classList.remove('done');tk.querySelector('.tk-id').textContent='RUN-'+n;tk.querySelector('.tk-n').textContent=nm;
  const s=[...tk.querySelectorAll('.tk-s i')];s.forEach(x=>x.className='');rows.forEach(r=>r.classList.remove('ping'));rows[row].classList.add('ping');
  s.forEach((x,i)=>setTimeout(()=>x.className=i===h?'hm':'on',RM?0:180*(i+1)));
  setTimeout(()=>tk.classList.add('done'),RM?0:180*s.length+200);
  const b=$$('#con .con-kpi b')[1];b.textContent=(+b.textContent.replace(/,/g,'')+1).toLocaleString('en-US');
  tm=setTimeout(tick,2600)};
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting}),{threshold:.2}).observe(con);
 once(con,()=>{con.classList.add('lv');$$('#con [data-to]').forEach(b=>cnt(b,+b.dataset.to,2000));
  setTimeout(()=>{st.classList.add('ok');st.querySelector('span').textContent='Live · 4 teams';con.classList.add('done');tick()},RM?0:1400)},.3)})();

/* 2. one use case vs twenty */
(()=>{const mx=$('#mx');if(!mx)return;const svg=$('#mxs'),sw=mx.querySelector('.sw'),bs=[...sw.querySelectorAll('button')],ps=$$('#mx .mx-r p');
 const NS='http://www.w3.org/2000/svg';const SY=['CRM','ERP','Documents','Data warehouse','Ticketing','Email'];
 const sx=408,sy=i=>28+i*46;let user=false;
 const el=(t,a,p=svg)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
 const curve=(x1,y1,x2,y2)=>`M${x1},${y1} C${(x1+x2)/2},${y1} ${(x1+x2)/2},${y2} ${x2},${y2}`;
 let seed=7;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 const draw=n=>{svg.innerHTML='';seed=7;const g=el('g',{});const lines=[];
  if(n===1){const ax=130,ay=150;[0,1,2].forEach(i=>lines.push(el('path',{d:curve(ax+12,ay,sx,sy(i)+14),class:'ln c'},g)));
   el('circle',{cx:ax,cy:ay,r:13,class:'agn'});el('text',{x:ax,y:ay+34,'text-anchor':'middle',class:'lab'}).textContent='One use case';
   el('text',{x:ax,y:ay+50,'text-anchor':'middle',class:'lab'}).textContent='3 connections, one owner'}
  else{const A=[];for(let c=0;c<4;c++)for(let r=0;r<5;r++)A.push([40+c*58+(r%2)*14,34+r*56+(c%2)*10]);
   let L=0;A.forEach(([x,y],i)=>{const m=2+Math.floor(rnd()*2);const used=new Set();for(let j=0;j<m;j++){let s=Math.floor(rnd()*6);if(used.has(s))continue;used.add(s);L++;lines.push(el('path',{d:curve(x+8,y,sx,sy(s)+14),class:'ln t'},g))}});
   [[0,6],[3,9],[7,14],[11,17],[2,15],[5,18]].forEach(([a,b])=>{lines.push(el('path',{d:curve(A[a][0],A[a][1],A[b][0],A[b][1]),class:'ln x'},g))});
   A.forEach(([x,y])=>el('circle',{cx:x,cy:y,r:8,class:'agn'}));
   [[4,'Owner?'],[10,'Cost?'],[16,'Why?']].forEach(([i,t])=>{const [x,y]=A[i];el('rect',{x:x-24,y:y-30,width:48,height:17,rx:4,class:'qb'});el('text',{x:x,y:y-18,'text-anchor':'middle',class:'q'}).textContent=t});
   el('text',{x:150,y:296,'text-anchor':'middle',class:'lab'}).textContent=`20 systems, ${L} direct connections, no shared rules`}
  SY.forEach((t,i)=>{const b=el('g',{class:'sysb'});el('rect',{x:sx,y:sy(i),width:104,height:28,rx:6},b);el('text',{x:sx+52,y:sy(i)+18,'text-anchor':'middle'},b).textContent=t});
  if(!RM)lines.forEach((p,i)=>{const l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l;p.getBoundingClientRect();p.style.transition=`stroke-dashoffset .9s cubic-bezier(.22,1,.36,1) ${i*(n===1?.15:.018)}s`;requestAnimationFrame(()=>p.style.strokeDashoffset=0)})};
 const set=n=>{const b=n===20;sw.classList.toggle('b',b);mx.classList.toggle('b',b);bs.forEach(x=>x.setAttribute('aria-selected',(+x.dataset.n===n)+''));draw(n);
  ps.forEach((p,i)=>{p.classList.add('sw-o');setTimeout(()=>{p.textContent=b?p.dataset.b:p.dataset.a;p.classList.remove('sw-o')},RM?0:180+i*60)})};
 bs.forEach(b=>b.addEventListener('click',()=>{user=true;set(+b.dataset.n)}));
 sw.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();user=true;const n=e.key==='ArrowRight'?20:1;set(n);bs[n===20?1:0].focus()}});
 draw(1);once(mx,()=>{draw(1);setTimeout(()=>{if(!user)set(20)},RM?0:2200)},.4)})();

/* 3. control layer: live diagram */
(()=>{const st=$('#clStage');if(!st)return;const svg=$('#clSvg'),NS='http://www.w3.org/2000/svg',cap=$('#clCap>div');
 const T=$$('#cl .cl-t'),q=k=>$(`#cl .cl-n[data-k="${k}"]`),GW=$('#clGw');let P={},vis=false;
 const R=e=>{const a=e.getBoundingClientRect(),s=st.getBoundingClientRect();return{l:a.left-s.left,t:a.top-s.top,r:a.right-s.left,b:a.bottom-s.top,w:a.width,h:a.height,cx:a.left-s.left+a.width/2,cy:a.top-s.top+a.height/2}};
 const V=(x1,y1,x2,y2)=>`M${x1},${y1} C${x1},${(y1+y2)/2} ${x2},${(y1+y2)/2} ${x2},${y2}`;
 const H=(x1,y1,x2,y2)=>`M${x1},${y1} C${(x1+x2)/2},${y1} ${(x1+x2)/2},${y2} ${x2},${y2}`;
 const conn=(a,b,fx)=>{const A=R(a),B=R(b);if(B.l>=A.r-4)return H(A.r,A.cy,B.l,B.cy);if(B.r<=A.l+4)return H(A.l,A.cy,B.r,B.cy);if(B.t>=A.b-2){const x=fx!=null?fx:Math.max(A.l+20,Math.min(A.r-20,B.cx));return V(x,A.b,B.cx,B.t)}return V(A.cx,A.t,B.cx,B.b)};
 const layout=()=>{svg.innerHTML='';P={};const g=R(GW);const add=(k,d,c='w')=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class',c);svg.appendChild(p);P[k]=p};
  T.forEach((t,i)=>{const a=R(t);add('t'+i,V(a.cx,a.b,Math.max(g.l+24,Math.min(g.r-24,a.cx)),g.t))});
  ['mod','tool'].forEach(k=>add(k,conn(GW,q(k))));
  const side=getComputedStyle(st).gridTemplateColumns.split(' ').length>1;
  if(side){add('tr',H(g.r,g.t+g.h*.35,R(q('tr')).l,R(q('tr')).cy));add('ti',conn(q('tr'),q('imp')));const m=R(q('imp'));add('lp',H(m.l,m.cy,g.r,g.t+g.h*.75),'w lp')}
  else{const tr=R(q('tr')),im=R(q('imp'));add('tr',`M${g.l+14},${g.b} C${g.l-4},${g.b+60} ${g.l-4},${tr.t-50} ${tr.l+28},${tr.t}`);add('ti',conn(q('tr'),q('imp')));add('lp',`M${im.r},${im.cy} C${st.clientWidth-4},${im.cy} ${st.clientWidth-4},${g.cy} ${g.r},${g.cy}`,'w lp')}};
 const fly=(k,ms,c='pk')=>new Promise(res=>{const p=P[k];if(!p){res();return}const L=p.getTotalLength(),dot=document.createElementNS(NS,'circle');dot.setAttribute('r',4.5);dot.setAttribute('class',c);svg.appendChild(dot);const t0=performance.now();
  const f=n=>{const u=Math.min(1,(n-t0)/ms),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,pt=p.getPointAtLength(e*L);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);if(u<1)requestAnimationFrame(f);else{dot.remove();res()}};requestAnimationFrame(f)});
 const hit=(el,c='hit',ms=380)=>{el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));let n=0,busy=false;
 const run=async()=>{if(busy||!vis)return;busy=true;n++;const i=n%4,t=T[i];hit(t);await fly('t'+i,650);
  const hold=n%5===3;hit(q('id'));await wait(170);if(hold){hit(q('pol'),'amb',1100);await wait(1000)}else{hit(q('pol'));await wait(170)}hit(q('rt'));await wait(140);
  const k=n%3===0?'tool':'mod';fly('tr',700,'pk tr').then(()=>{hit(q('tr'));if(n%3===1)fly('ti',500,'pk tr').then(()=>{hit(q('imp'));fly('lp',900,'pk tr').then(()=>hit(GW.querySelector('.cl-gl')||GW))})});
  await fly(k,520);hit(q(k));busy=false};
 const sel=k=>{$$('#cl .cl-n').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));const [t,d,o]=PARTS[k];
  cap.innerHTML=`<span class="cl-ct">${t}${o?`<span class="cl-o o${o.replace('.','')}">${o}</span>`:''}</span><p>${d}</p>`};
 $$('#cl .cl-n').forEach(b=>b.addEventListener('click',()=>sel(b.dataset.k)));
 const re=()=>{layout()};let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(re,120)});
 (document.fonts?document.fonts.ready:Promise.resolve()).then(re);setTimeout(re,900);re();
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting}),{threshold:.25}).observe(st);
 if(!RM)setInterval(run,1500)})();

/* 4. what we do: list + panels (same as page 3) */
(()=>{const rows=$$('#build .ofr-r'),chips=$$('#build .of-chip'),ps=$$('#build .ofp'),S=$('#ofs');if(!rows.length)return;
 const slide=()=>{const r=$('#build .ofr-r.on');if(!r||!r.offsetParent)return;S.style.top=r.offsetTop+'px';S.style.height=r.offsetHeight+'px'};
 const show=i=>{rows.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});chips.forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  ps.forEach((p,j)=>p.classList.toggle('on',j===i));setTimeout(slide,20);setTimeout(slide,430)};
 rows.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+rows.length)%rows.length;show(n);rows[n].focus()})});
 chips.forEach((b,i)=>b.addEventListener('click',()=>show(i)));addEventListener('resize',slide);slide();setTimeout(slide,600)})();

/* 5. trace waterfall + loop */
(()=>{const tw=$('#tw');if(!tw)return;const rs=$$('#tw .tw-r'),ps=$$('#tw .tw-p');let user=false;
 const sel=i=>{rs.forEach((r,j)=>r.setAttribute('aria-selected',j===i));ps.forEach((p,j)=>p.classList.toggle('on',j===i))};
 rs.forEach((r,i)=>{r.addEventListener('click',()=>{user=true;sel(i)});r.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();user=true;const n=(i+k+rs.length)%rs.length;sel(n);rs[n].focus()})});
 sel(3);once(tw,()=>{tw.classList.add('in');setTimeout(()=>{rs[3].classList.add('flag');if(!user)sel(3)},RM?0:1800);setTimeout(()=>{if(!user)sel(4)},RM?0:3600)},.35);
 const lp=$('#lp5');if(lp)once(lp,()=>lp.classList.add('in'),.3)})();

/* 6. portfolio scorecard: scrub through reviews */
(()=>{const pf=$('#po');if(!pf)return;const bs=$$('#po .po-rv button'),li=$$('#po .po-l li'),foot=$('#poF');const TI=['Suggests','Acts with approval','Acts within limits'];let user=false;
 const y=v=>8+(100-v)*32/30;
 const set=r=>{bs.forEach((b,i)=>b.setAttribute('aria-selected',i===r));
  li.forEach(l=>{const c=JSON.parse(l.dataset.c),t=JSON.parse(l.dataset.t),pts=c.slice(0,r+1).map((v,i)=>[i*40,y(v)]);
   const d=pts.map((p,i)=>(i?'L':'M')+p[0]+','+p[1]).join(' ');l.querySelector('.ln').setAttribute('d',d);
   l.querySelector('.ar').setAttribute('d',d+` L${pts[pts.length-1][0]},8 L0,8 Z`);
   const dt=l.querySelector('.po-dt');dt.style.left=pts[pts.length-1][0]/2+'%';dt.style.top=pts[pts.length-1][1]/44*100+'%';
   const v=l.querySelector('.po-v'),dv=c[r]-100;v.className='po-v'+(dv<0?' dn':dv>0?' up':'');v.textContent=r===0?'Baseline':dv<0?'↓ Lower':dv>0?'↑ Higher':'Level';
   const m=l.querySelector('.po-t');m.querySelector('.mt').className='mt l'+t[r];m.querySelector('small').textContent=TI[t[r]];m.classList.toggle('down',r>0&&t[r]<t[r-1])});
  foot.style.opacity=r>=3?1:.35};
 bs.forEach((b,i)=>b.addEventListener('click',()=>{user=true;set(i)}));
 set(RM?5:0);if(RM){set(5);return}
 once(pf,()=>{let r=0;const iv=setInterval(()=>{if(user){clearInterval(iv);return}r++;set(r);if(r>=5)clearInterval(iv)},900)},.35)})();

/* 7. who runs it */
(()=>{const rm=$('#rm');if(!rm)return;const M=JSON.parse(rm.dataset.modes),bs=$$('#rm .rm-m button'),rows=$$('#rm .rm-r');
 const set=m=>{bs.forEach((b,i)=>b.setAttribute('aria-selected',i===m));rows.forEach((r,i)=>{const s=M[m][i];r.querySelector('[data-s="y"]').classList.toggle('on',s==='y'||s==='b');r.querySelector('[data-s="r"]').classList.toggle('on',s==='r'||s==='b')})};
 bs.forEach((b,i)=>{b.addEventListener('click',()=>set(i));b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+bs.length)%bs.length;set(n);bs[n].focus()})});
 set(0)})();

/* 4c. offering question strip, synced with the list */
(()=>{const q=$$('#build .wd-q .rp-f');if(!q.length)return;const rows=$$('#build .ofr-r'),chips=$$('#build .of-chip');
 const sync=i=>q.forEach((b,j)=>b.classList.toggle('on',j===i));
 q.forEach((b,i)=>b.addEventListener('click',()=>{rows[i].click();sync(i);const g=$('#build .of-g');if(g.getBoundingClientRect().top<0)g.scrollIntoView({behavior:'smooth',block:'start'})}));
 rows.forEach((r,i)=>r.addEventListener('click',()=>sync(i)));chips.forEach((c,i)=>c.addEventListener('click',()=>sync(i)))})();

/* 4d. what we do v6: offering tabs + flip tiles */
(()=>{const ts=$$('#ow .ot'),ps=$$('#ow .op');if(!ts.length)return;
 const show=i=>{ts.forEach((t,j)=>t.setAttribute('aria-selected',j===i));ps.forEach((p,j)=>p.classList.toggle('on',j===i));$$('#ow .tl').forEach(t=>t.setAttribute('aria-expanded','false'));
  const t=ts[i],c=t.parentElement;if(c.scrollWidth>c.clientWidth)c.scrollTo({left:t.offsetLeft-c.offsetLeft-(innerWidth<641?20:40),behavior:'smooth'})};
 ts.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+ts.length)%ts.length;show(n);ts[n].focus()})});
 $$('#ow .tl').forEach(t=>t.addEventListener('click',()=>t.setAttribute('aria-expanded',t.getAttribute('aria-expanded')!=='true')))})();

/* what we do: homepage bars laid out horizontally */
(()=>{const W=$('#hbw');if(!W)return;const bs=$$('#hbw .hb'),ps=$$('#hbw .hb-p');
 const show=i=>{bs.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});ps.forEach((p,j)=>p.classList.toggle('on',j===i))};
 bs.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+bs.length)%bs.length;show(n);bs[n].focus()})});
 W.addEventListener('click',e=>{const ob=e.target.closest('.ac-o button');if(!ob)return;const o=ob.parentNode,box=o.parentNode,was=o.getAttribute('aria-expanded')==='true';box.querySelectorAll('.ac-o').forEach(x=>x.setAttribute('aria-expanded','false'));if(!was)o.setAttribute('aria-expanded','true')})})();
/* 8. proof + roles */
$("#proofStrip").innerHTML=proof.map(p=>`<div class="pc" data-in><b>${/^\d/.test(p[0])?`<span data-count="${p[0]}" style="display:inline;margin:0;font:inherit;color:inherit">${p[0]}</span>`:p[0]}${p[1]?(p[1]==='+'?'':' ')+p[1]:''}</b><span>${p[2]}</span></div>`).join('');


/* 9. faq groups */
let fg=0;function drawFaq(g){fg=g;$('#ftabs').innerHTML=FQ.map((f,j)=>`<button class="pill" role="tab" aria-selected="${j===g}" data-g="${j}">${f[0]}</button>`).join('');
 $('#faqList').innerHTML=FQ[g][1].map((f,i)=>`<div class="acc"><button aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${f[0]}<i aria-hidden="true">+</i></button><div class="ans" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${f[1]}</p></div></div>`).join('')}
$('#ftabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)drawFaq(+b.dataset.g)});drawFaq(0);
$('#faqList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.parentElement,open=!a.classList.contains('open');$$('#faqList .acc').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(open){a.classList.add('open');b.setAttribute('aria-expanded','true')}});

/* footer folding groups (phones), from the homepage */
document.querySelectorAll('footer .ga-col h4').forEach(function(h){h.setAttribute('role','button');h.setAttribute('tabindex','0');
 function t(){if(!window.matchMedia('(max-width:599px)').matches)return;var c=h.parentElement;c.classList.toggle('open');h.setAttribute('aria-expanded',c.classList.contains('open'))}
 h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
/* reveal (shared rules) */
const onLoad=new Set();[...$$('[data-rv]'),...$$('[data-stagger]')].forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)onLoad.add(el)});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;io.unobserve(el);
 if(el.hasAttribute('data-in')){el.classList.add('in');countIn(el)}
 if(RM||onLoad.has(el))return;
 if(el.hasAttribute('data-rv'))el.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
 if(el.hasAttribute('data-stagger'))[...el.children].forEach((c,i)=>c.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*90,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
$$('[data-rv],[data-stagger],[data-in]').forEach(el=>io.observe(el));

}
