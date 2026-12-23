{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['signs','Signs'],['ready','What ready means'],['offer','Offerings'],['ai','Built for AI'],['scope','Scope'],['run','How it runs'],['proof','Case study'],['rokkun','Why Rokkun'],['faq','FAQ']];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach and trust your data?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone use the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside your systems?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Source map','Gap list'],['Pipelines and code','Metric definitions','Quality checks'],['Integration tests','Interface documentation'],['Baseline report','Runbooks']];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average client tenure'],['9.2','/ 10','rated by our clients'],['ISO','','9001 and 27001']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[['Integration',[['Can you connect AI to our ERP or CRM?','Yes. We integrate through the system\'s APIs, webhooks or queues, and agree the access and permissions before any build starts. Every write back is validated and logged, so a retry updates the existing record instead of creating a duplicate. Older systems are connected in stages, each tested on live traffic, with every cutover planned to avoid downtime.']]],
['Data, BI and security',[['Will our sensitive data be exposed to AI models?','Sensitive fields are masked before any model sees them, and access is checked on every record. Where data can\'t leave your environment, AI runs in your cloud or on-premises. We take only the access the agreed scope needs, in a test environment first, and remove it at the end. We\'re ISO 27001 certified.'],['Do we need perfect data before we start?','No. Data needs to be good enough, and checked, for the use case. We fix what that use case depends on first.'],['Do we need to replace our warehouse or BI tool?','Not necessarily. We work within your stack where it fits and add the layers it lacks. Where a new platform is needed, we recommend one based on your workloads, your team\'s skills and the running cost, not on a partnership.']]],
['Engagement',[['How long does it take?','A focused scope typically takes a few weeks. A wider estate takes a few months. The map sets the timeline before any build starts.'],['How is the work priced?','After the map, with a fixed fee for an agreed scope. Ranges are confirmed for each deal.'],['Who owns the code, pipelines and documentation?','You do. Everything is handed over, and you can run it with your team or keep us on for support.']]]];

/* footer glass + bars + nav + menu (shared) */
function cols(n,bx,by,w,step,h0,hs){let o='';for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g><polygon points="${f}" fill="none" stroke="#D3DAE6"/><polygon points="${s}" fill="none" stroke="#D3DAE6"/><polygon points="${t}" fill="none" stroke="#D3DAE6"/></g>`}return o}
if($('#fglass'))$('#fglass').innerHTML=cols(5,260,400,60,120,60,40);
const bc=['#FFF3E2','#FFF3E2','#FBEFE0','#CDEFF3','#CDEFF3','#CCDDFF','#CCDDFF','#A9C2FC','#A9C2FC','#CCDDFF','#CDEFF3','#CDEFF3','#FFF3E2','#FFF3E2'];
(()=>{const sec=$('#contact'),cv=$('#mosaic');if(!cv)return;const cx=cv.getContext('2d');
 const C=['#FFE6C7','#F2C894','#CDEFF3','#7FD0D8','#CCDDFF','#A9C2FC','#7FA6FB','#386AF8'],S=16,G=9;let W,H,tiles=[],t0=0,run=false,vis=false,raf=0;
 const rr=(x,y,w,h,r)=>{cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.fill()};
 function build(){const dpr=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);tiles=[];
  const c=sec.querySelector('.card').getBoundingClientRect(),r=sec.getBoundingClientRect();const cl=c.left-r.left-24,cr=c.right-r.left+24,ct=c.top-r.top-24,cb=c.bottom-r.top+24,mx=(cl+cr)/2,my=(ct+cb)/2,md=Math.hypot(W/2,H/2);
  for(let y=4;y<H;y+=S+G)for(let x=4;x<W;x+=S+G){const d=Math.hypot(x-mx,y-my),near=1-Math.min(1,d/md),q=Math.random();
   const col=near>.62?C[5+Math.floor(q*3)]:near>.42?C[2+Math.floor(q*4)]:C[Math.floor(q*4)];if(Math.random()>.45+near*.45)continue;tiles.push({x,y,col,a:.14+near*.44*(.4+q*.6),st:near,f:0})}}
 function draw(now){if(!t0)t0=now;const sw=RM?3:(now-t0)/1000*.7;cx.clearRect(0,0,W,H);let busy=false;
  for(const p of tiles){const ap=Math.min(1,Math.max(0,(sw-p.st)*2.2));if(ap<1)busy=true;let a=p.a*ap;
   if(!RM&&ap>=1){if(Math.random()<.0007)p.f=1;if(p.f>0){a=Math.min(.8,a+p.f*.4);p.f-=.018}}
   if(a<=0)continue;cx.globalAlpha=a;cx.fillStyle=p.col;const z=S*(.6+.4*ap),o=(S-z)/2;rr(p.x+o,p.y+o,z,z,4)}
  cx.globalAlpha=1;if(!RM&&vis)raf=requestAnimationFrame(draw);else if(busy&&!RM)raf=requestAnimationFrame(draw)}
 build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();if(!vis)draw(performance.now())},150)});
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}}),{threshold:.15}).observe(sec);
})();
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
 const msg=['Tick the ones you recognise.','One sign. Worth a closer look.','2 of 5. This stage is for you.','3 of 5. This stage is for you.','4 of 5. This stage is for you.','5 of 5. This stage is for you.'];
 bs.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true');const k=bs.filter(x=>x.getAttribute('aria-checked')==='true').length;segs.forEach((s,i)=>s.classList.toggle('on',i<k));t.textContent=msg[k];cta.classList.toggle('show',k>=2)}))})();

/* 3. readiness: tick one by one as you scroll; ready only when all five are confirmed */
(()=>{const doc=$('#doc'),li=$$('#doc .doc-l li'),seg=$$('#doc .doc-sg i'),sx=$('#docSx'),n=li.length;let max=0;
 const show=k=>{seg.forEach((g,i)=>g.classList.toggle('on',i<k));sx.innerHTML=k===n?'<span>Readiness</span><b>All five confirmed</b>':`<span>Not ready yet</span><b>${k} of ${n} confirmed</b>`;doc.classList.toggle('ready',k===n)};
 let done=0,busy=false;const pump=()=>{if(done>=max){busy=false;return}busy=true;const l=li[done];l.classList.add('on','flash');setTimeout(()=>l.classList.remove('flash'),1200);done++;show(done);setTimeout(pump,300)};
 const set=k=>{if(k<=max)return;max=k;if(!busy)pump()};
 if(RM){li.forEach(l=>l.classList.add('on'));show(n);max=n;return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(li.indexOf(e.target)+1)}),{rootMargin:'0px 0px -42% 0px'});li.forEach(l=>io.observe(l));
 new IntersectionObserver(es=>es.forEach(e=>{if(e.intersectionRatio>.98)setTimeout(()=>{if(max<n)set(n)},700)}),{threshold:[.98]}).observe(doc)})();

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
 /* 2.1 pipeline */
 const a=$('.bt-a');watch(a,()=>{a.querySelector('.ui-pipe').classList.add('run');a.querySelectorAll('[data-to]').forEach(b=>count(b,+b.dataset.to,b.dataset.to>9999?2400:1800))},()=>a.querySelector('.ui-pipe').classList.remove('run'));
 /* 2.2 one number */
 const bk=$('.bt-b .ui-kpi');let kt=null;const merge=()=>{bk.classList.remove('one');clearTimeout(kt);kt=setTimeout(()=>bk.classList.add('one'),RM?0:1700)};
 watch($('.bt-b'),merge,()=>{clearTimeout(kt);bk.classList.remove('one')});$('.bt-b').addEventListener('mouseenter',()=>{if(bk.classList.contains('one'))merge()});
 /* 2.3 log */
 const L=[['<span class="t">→ AI</span> POST /erp/invoices/INV-2291',''],['<span class="ok">✓ validated  ✓ permission ok  ✓ logged</span>',''],['<span class="t">→ AI</span> retry POST /erp/invoices/INV-2291',''],['<span class="ok">✓ same event id</span> <span class="m">· updated existing record</span>',''],['<span class="w">• no duplicate created</span>',''],['<span class="t">→ CRM</span> event customer.updated <span class="m">· queued · delivered</span>','']];
 const box=$('#loglines');let lt=[];const stop=()=>{lt.forEach(clearTimeout);lt=[]};
 const play=()=>{stop();box.innerHTML='';if(RM){box.innerHTML=L.map(l=>`<p>${l[0]}</p>`).join('');return}
  L.forEach((l,i)=>lt.push(setTimeout(()=>{box.querySelectorAll('.cur').forEach(c=>c.classList.remove('cur'));box.insertAdjacentHTML('beforeend',`<p class="cur">${l[0]}</p>`)},300+i*750)));lt.push(setTimeout(play,300+L.length*750+3200))};
 watch($('.bt-c'),play,stop);
})();

/* 6. reuse blocks */
(()=>{const r=$('#ig');if(!r)return;if(RM){once(r,()=>r.classList.add('in'),.3);return}
 /* plays in a loop while in view: build, hold, fade, replay */
 let vis=false,T=0;const play=()=>{clearTimeout(T);r.classList.remove('ig-out');r.classList.add('ig-rs');r.classList.remove('in');r.offsetWidth;r.classList.remove('ig-rs');r.classList.add('in');
  T=setTimeout(()=>{r.classList.add('ig-out');T=setTimeout(()=>{if(vis)play();else T=0},500)},6500)};
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!T)play()}),{threshold:.3}).observe(r);
 })();

/* 7. timeline into handover box */
(()=>{if(!$('#tl'))return;const st=$$('#tl .tstep'),own=$('#own');own.innerHTML=OWN.flat().map(x=>`<li><span class="okc">${CK}</span>${x}</li>`).join('');const items=$$('#own li');let k=0;
 const base=OWN.map((_,i)=>OWN.slice(0,i).flat().length);
 const run=()=>st.forEach((s,i)=>setTimeout(()=>{s.classList.add('on');setTimeout(()=>OWN[i].forEach((_,j)=>setTimeout(()=>items[base[i]+j].classList.add('on'),RM?0:j*140)),RM?0:450)},RM?0:300+i*900));
 once($('#tl'),run,.3)})();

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

/* stepper: this page is stage 02 */
(()=>{const pf=$('#steps');if(!pf)return;const _x=0,li=$$('#steps .pf-st li'),ns=$$('#steps .pf-n'),gs=$$('#steps .pf-g:not(.pf-on)');const CUR=1;let ran=false;
const at=k=>{li.forEach((l,i)=>{l.classList.toggle('on',i<=k);l.classList.toggle('cur',i===k)});ns.forEach((n,i)=>{n.classList.toggle('on',i<=k);n.classList.toggle('cur',i===k)})};
const run=()=>{if(ran)return;ran=true;if(RM){pf.style.setProperty('--p',CUR*.25);gs.slice(0,CUR).forEach(g=>g.classList.add('on'));at(CUR);pf.classList.add('settled');return}
 at(0);[...Array(CUR).keys()].forEach(k=>setTimeout(()=>{pf.style.setProperty('--p',(k+1)*.25);setTimeout(()=>gs[k].classList.add('on'),450);setTimeout(()=>{at(k+1);if(k===CUR-1)pf.classList.add('settled')},950)},500+k*1300))};
new IntersectionObserver((es,o)=>es.forEach(en=>{if(en.isIntersecting){run();o.disconnect()}}),{threshold:.6}).observe(pf)})();
}
