{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['signs','Why now'],['ready','AI-first'],['offer','What we build'],['run','How we work'],['scope','Foundations'],['ai','Lower risk'],['proof','In practice'],['rokkun','Why Rokkun'],['faq','FAQ']];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach the data it needs, and trust it?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone judge AI against the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside the systems your teams already use?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Scope and architecture','Fixed price or estimate'],['Tested prototype','Prioritised backlog'],['Working releases','Tests'],['Code and IP','Documentation','Runbooks']];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average engagement'],['9.2','/ 10','rated by our clients'],['ISO','','9001 and 27001']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[['Cost and time',[['What is AI-first software?','Software built with AI to ship faster, and designed so AI can work inside it, now or later. That covers features your users see, agents that do routine work, and the connections, permissions and logs new AI needs.'],['Isn\'t custom software too expensive for us?','Less than it used to be. AI shortens design, coding and testing, so a focused tool can be ready in weeks, and you stop paying per seat for a product you only half use.'],['How quickly can you start, and how long does it take?','Within 2 weeks of sign-off. Weeks for a focused tool, 1 to 3 months for a smaller app, and 3 to 6 months for most mid-size apps, depending on scope and platforms.'],['How much does it cost?','A fixed fee for an agreed scope, or time and materials when the scope will change as you learn. We confirm the price after Discovery, before the build starts.']]],
['Team and risk',[['Why not hire our own engineers and build with AI?','You can. A small in-house team can write code quickly with AI. The risk is everything around it: architecture, data, security, scaling, and who responds when something fails or someone leaves. We bring a team of 100+ and 19 years of running business-critical software. We also work alongside your engineers.'],['Where is the team?','Our engineers are in Bengaluru, India. We work hours that overlap with yours, and agree support SLAs that cover your time zone, round-the-clock if needed.'],['Is AI-written code safe?','A senior engineer reviews every change before it ships. Code is tested automatically, checked for security issues, and documented.']]],
['Data and ownership',[['Can you move our data from the old system?','Yes. We map it, move it, and check it record by record before you switch over, with a plan to roll back if needed.'],['Who owns the code and IP, and what happens after launch?','You own all the code, IP and documentation. After launch, your team can run it, or we support it under agreed SLAs.']]]];

/* footer glass + bars + nav + menu (shared) */
function cols(n,bx,by,w,step,h0,hs){let o='';for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g><polygon points="${f}" fill="none" stroke="#D3DAE6"/><polygon points="${s}" fill="none" stroke="#D3DAE6"/><polygon points="${t}" fill="none" stroke="#D3DAE6"/></g>`}return o}
if($('#fglass'))$('#fglass').innerHTML=cols(5,260,400,60,120,60,40);
const bc=['#FFF3E2','#FFF3E2','#FBEFE0','#CDEFF3','#CDEFF3','#CCDDFF','#CCDDFF','#A9C2FC','#A9C2FC','#CCDDFF','#CDEFF3','#CDEFF3','#FFF3E2','#FFF3E2'];


if($('#hdr')&&$('#menu')){/* pre-v2 header retired: the site header replaces it */
$('#pnav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-sec="${n[0]}">${n[1]}</a>`).join('');
$('#menuList').innerHTML=[['For enterprises','/'],['For tech startups','/#startups'],['Industries','/#industries-we-know'],['Insights','/#insights'],['About','/about/our-story']].map(([t,u],i)=>`<a class="mi" href="${u}" data-close><em>0${i+1}</em>${t}</a>`).join('');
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

/* 1. hero readiness console */
(()=>{const con=$('#con');if(!con)return;const cnt=(el,to,ms)=>{if(RM){el.textContent=to.toLocaleString('en-US');return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 once(con,()=>{const li=$$('#con .con-src li'),st=$('#conSt');$$('#con [data-to]').forEach(b=>cnt(b,+b.dataset.to,2600));
  li.forEach((l,i)=>setTimeout(()=>{l.classList.add('on');setTimeout(()=>{const p=l.querySelector('.spill');p.className='spill ok';p.innerHTML=CK+p.dataset.ok},RM?0:700)},RM?0:400+i*550));
  setTimeout(()=>{st.classList.add('ok');st.querySelector('span').textContent='Ready';con.classList.add('done')},RM?0:400+li.length*550+700)},.3)})();

/* 2. sign checklist */
(()=>{const bs=$$('.chk button'),segs=$$('.segs i'),t=$('#mtext'),cta=$('#mcta');
 const msg=['Tick the ones you recognise.','One sign. Worth a conversation.','2 of 5. Custom software is likely to pay back.','3 of 5. Custom software is likely to pay back.','4 of 5. Custom software is likely to pay back.','5 of 5. Custom software is likely to pay back.'];
 bs.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');const k=bs.filter(x=>x.getAttribute('aria-checked')==='true').length;segs.forEach((s,i)=>s.classList.toggle('on',i<k));t.textContent=msg[k];cta.classList.toggle('show',k>=2)}))})();

/* 4. bento offerings */
(()=>{const tiles=$$('#bento .bt');
 tiles.forEach(t=>new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){t.classList.add('seen');ob.disconnect()}}),{threshold:.3}).observe(t));
 tiles.forEach(t=>{t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')});
  const btn=t.querySelector('.bt-more'),x=t.querySelector('.bt-x');
  const set=o=>{t.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.querySelector('i').textContent=o?'−':'+';if(o&&innerWidth>760)setTimeout(()=>x.focus(),300)};
  btn.addEventListener('click',()=>set(!t.classList.contains('open')));x.addEventListener('click',()=>{set(false);btn.focus()});
  t.addEventListener('keydown',e=>{if(e.key==='Escape'&&t.classList.contains('open')){set(false);btn.focus()}})});
 const vis=new Map();const watch=(el,on,off)=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!vis.get(el)){vis.set(el,1);on()}else if(!e.isIntersecting&&vis.get(el)){vis.set(el,0);off&&off()}}),{threshold:.2}).observe(el);
 const count=(el,to,ms)=>{if(RM){el.textContent=(+to).toLocaleString('en-US');return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 /* 01 portal and app, in sync */
 const g1=$('.g1');let g1t=null,g1k=0;const g1set=k=>{$$('.g1 .g1-st').forEach(ol=>[...ol.children].forEach((li,i)=>{li.classList.toggle('on',i<=k);li.classList.toggle('cur',i===k)}));};
 watch(g1,()=>{g1k=0;g1set(0);if(RM){g1set(2);return}clearInterval(g1t);g1t=setInterval(()=>{g1k=(g1k+1)%4;g1set(g1k)},1600)},()=>clearInterval(g1t));
 /* 02 approval board */
 const g2=$('.g2'),mv=$('.g2-mv'),cols=$$('.g2-c');let g2t=[];
 const moveTo=c=>{const a=mv.getBoundingClientRect();cols[c].insertBefore(mv,cols[c].children[1]||null);const b=mv.getBoundingClientRect();if(!RM)mv.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'})};
 const g2run=()=>{g2t.forEach(clearTimeout);g2t=[];mv.className='g2-card g2-mv';moveTo(0);
  if(RM){mv.classList.add('s3');moveTo(2);return}
  g2t.push(setTimeout(()=>mv.classList.add('s1'),700));
  g2t.push(setTimeout(()=>{mv.classList.replace('s1','s2');moveTo(1)},1900));
  g2t.push(setTimeout(()=>{mv.classList.replace('s2','s3');moveTo(2)},3500));
  g2t.push(setTimeout(g2run,6500))};
 watch(g2,g2run,()=>g2t.forEach(clearTimeout));
 /* 03 agent reviews a contract */
 const g3=$('.g3'),hs=$$('.g3-ln i.h'),st=$$('.g3-ag li'),ap=$('.g3-ap');let g3t=[];
 const g3run=()=>{g3t.forEach(clearTimeout);g3t=[];g3.classList.remove('run');hs.forEach(h=>h.classList.remove('on'));st.forEach(s=>s.classList.remove('on'));ap.classList.remove('on');
  if(RM){hs.forEach(h=>h.classList.add('on'));st.forEach(s=>s.classList.add('on'));ap.classList.add('on');return}
  void g3.offsetWidth;g3.classList.add('run');
  hs.forEach((h,i)=>g3t.push(setTimeout(()=>h.classList.add('on'),500+i*700)));
  st.forEach((s,i)=>g3t.push(setTimeout(()=>s.classList.add('on'),700+i*750)));
  g3t.push(setTimeout(()=>ap.classList.add('on'),700+st.length*750));
  g3t.push(setTimeout(g3run,700+st.length*750+3500))};
 watch(g3,g3run,()=>g3t.forEach(clearTimeout));
})();

/* 6. reuse blocks */
(()=>{const r=$('#ig');if(!r)return;once(r,()=>r.classList.add('in'),.3)})();

/* 8. proof + roles */
$("#proofStrip").innerHTML=proof.map(p=>`<div class="pc" data-in><b>${/^\d/.test(p[0])?`<span data-count="${p[0]}" style="display:inline;margin:0;font:inherit;color:inherit">${p[0]}</span>`:p[0]}${p[1]?(p[1]==='+'?'':' ')+p[1]:''}</b><span>${p[2]}</span></div>`).join('');


/* 9. faq groups */
let fg=0;function drawFaq(g){fg=g;$('#ftabs').innerHTML=FQ.map((f,j)=>`<button class="pill" role="tab" aria-selected="${j===g}" data-g="${j}">${f[0]}</button>`).join('');
 $('#faqList').innerHTML=FQ.flatMap(x=>x[1]).map((f,i)=>`<div class="acc"><button aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${f[0]}<i aria-hidden="true">+</i></button><div class="ans" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${f[1]}</p></div></div>`).join('')}
$('#ftabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b)drawFaq(+b.dataset.g)});drawFaq(0);
$('#faqList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.parentElement,open=!a.classList.contains('open');$$('#faqList .acc').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(open){a.classList.add('open');b.setAttribute('aria-expanded','true')}});

/* page 5 v4 */
(()=>{const card=$('#qlp');if(!card)return;const bs=$$('.ql-list button');
 const S='<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';
 const V=[
 ['<p class="k">Release 12</p><ul><li>AI drafted code and tests<s>Done</s></li><li>Reviewed by a senior engineer<s>Approved</s></li><li>Automated tests<s>All passed</s></li><li>Documentation updated<s>Done</s></li></ul>',['AI drafts code, tests and documentation','A senior engineer reviews every change','You get software sooner, at lower cost']],
 ['<p class="k">Search your orders</p><div class="q">'+S+'Which orders are late this week?</div><p class="a">Three orders are late, all from one supplier. Two customers have already been told.</p>',['People ask in plain English','Documents and photos are read automatically','Predictions appear where decisions are made']],
 ['<p class="k">Agent drafted</p><p class="t">Refund £120 to Harbour Foods for the late delivery</p><div class="btns"><span class="y">Approve</span><span>Edit</span></div>',['An agent drafts the change','A person approves what matters','Every action is logged']],
 ['<p class="k">Ready for what\'s next</p><ul><li>CRM and ERP<s>Connected</s></li><li>Permissions<s>Set per role</s></li><li>Activity log<s>Every action</s></li><li>APIs for new agents<s>Ready</s></li></ul>',['Secure APIs from the first release','Permissions defined for each role','A full record of what every user and agent did']]];
 const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));const v=V[i];
  card.innerHTML=`<div class="ql-art"><div class="ql-ui" role="img" aria-label="Illustration">${v[0]}</div></div><ol class="ql-flow">${v[1].map((t,k)=>`<li><b>0${k+1}</b>${t}</li>`).join('')}</ol>`};
 bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})();
/* lower-risk table: labels for phone layout */
(()=>{const h=$$('.qt-hd span');$$('.qt-r:not(.qt-hd)').forEach(r=>[...r.children].forEach((c,i)=>{if(i)c.dataset.h=h[i].textContent}))})();


/* closing: horizontal bars, flowing (page 5) */
(()=>{const sec=$('#contact'),cv=$('#mosaic');if(!cv)return;const cx=cv.getContext('2d');
 let W,H,rows=[],vis=false,raf=0,t0=0,last=0,grad;
 const rr=(x,y,w,h)=>{if(w<=1)return;const r=Math.min(h/2,w/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();cx.fill()};
 function build(){const d=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);rows=[];
  const c=sec.querySelector('.card').getBoundingClientRect(),r=sec.getBoundingClientRect(),cl=c.left-r.left,cr=c.right-r.left;
  grad=cx.createLinearGradient(0,0,W,0);const e1=Math.max(.05,Math.min(.45,cl/W)),e2=Math.min(.95,Math.max(.55,cr/W));[[0,'#F2C894'],[e1*.55,'#7FD0D8'],[e1,'#386AF8'],[e2,'#386AF8'],[1-(1-e2)*.55,'#7FD0D8'],[1,'#F2C894']].forEach(g=>grad.addColorStop(g[0],g[1]));
  const step=W<640?20:24,bh=W<640?8:10;let ri=0;
  for(let y=10;y<H-bh;y+=step,ri++){const segs=[];let p=0;while(p<W+200){const w=30+Math.random()*(W<640?70:130);segs.push({o:p,w,a:.28+Math.random()*.34});p+=w+8}
   rows.push({y,bh,segs,P:p,dir:ri%2?-1:1,sp:10+Math.random()*16,off:Math.random()*p,del:ri*55})}}
 function draw(now){if(!t0)t0=now;const t=now-t0,dt=last?Math.min(.05,(now-last)/1000):0;last=now;cx.clearRect(0,0,W,H);cx.fillStyle=grad;
  for(const r of rows){let g=RM?1:Math.max(0,Math.min(1,(t-r.del)/900));g=1-Math.pow(1-g,3);if(!g)continue;
   if(!RM)r.off=(r.off+r.dir*r.sp*dt+r.P)%r.P;
   for(const s of r.segs){let x=s.o+r.off;if(x>W)x-=r.P;if(x+s.w<-r.P+W)x+=r.P;
    for(const xx of [x,x-r.P,x+r.P]){if(xx+s.w<0||xx>W)continue;
     const w=s.w*g,cxp=r.dir>0?xx:xx+s.w-w;cx.globalAlpha=s.a;rr(cxp,r.y,w,r.bh)}}}
  cx.globalAlpha=1;if(vis&&!RM)raf=requestAnimationFrame(draw)}
 build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();t0=performance.now()-60000;if(!vis||RM)draw(performance.now())},150)});
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;cancelAnimationFrame(raf);last=0;if(vis||RM)raf=requestAnimationFrame(draw)}),{threshold:.05}).observe(sec);
})();


/* hero: try the approval */
(()=>{const h=$('#qh');if(!h)return;const b=$('#qhAp'),st=$('#qhSt'),m=$('#qhMsg');
 const go=()=>h.classList.add('go');if(RM)go();else requestAnimationFrame(()=>setTimeout(go,250));
 b.addEventListener('click',()=>{if(b.classList.contains('done'))return;b.classList.add('done');b.textContent='Approved';st.className='ok';st.textContent='Rescheduled';m.textContent='Approved by you. Customer emailed, change logged.'})})();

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

/* stepper: this page is stage 02 */
(()=>{const pf=$('#steps');if(!pf)return;const _x=0,li=$$('#steps .pf-st li'),ns=$$('#steps .pf-n'),gs=$$('#steps .pf-g:not(.pf-on)');const CUR=1;let ran=false;
const at=k=>{li.forEach((l,i)=>{l.classList.toggle('on',i<=k);l.classList.toggle('cur',i===k)});ns.forEach((n,i)=>{n.classList.toggle('on',i<=k);n.classList.toggle('cur',i===k)})};
const run=()=>{if(ran)return;ran=true;if(RM){pf.style.setProperty('--p',CUR*.25);gs.slice(0,CUR).forEach(g=>g.classList.add('on'));at(CUR);pf.classList.add('settled');return}
 at(0);[...Array(CUR).keys()].forEach(k=>setTimeout(()=>{pf.style.setProperty('--p',(k+1)*.25);setTimeout(()=>gs[k].classList.add('on'),450);setTimeout(()=>{at(k+1);if(k===CUR-1)pf.classList.add('settled')},950)},500+k*1300))};
new IntersectionObserver((es,o)=>es.forEach(en=>{if(en.isIntersecting){run();o.disconnect()}}),{threshold:.6}).observe(pf)})();
}
