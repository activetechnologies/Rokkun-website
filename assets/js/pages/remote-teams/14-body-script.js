{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[["problem", "Where it sticks"], ["offer", "What we do"], ["build", "What we build"], ["team", "Your team"], ["hours", "Time zones"], ["feature", "How we work"], ["cases", "Case studies"], ["rokkun", "Why Rokkun"], ["faq", "FAQ"]];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach the data it needs, and trust it?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone judge AI against the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside the systems your teams already use?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Scope and architecture','Fixed price or estimate'],['Tested prototype','Prioritised backlog'],['Working releases','Tests'],['Code and IP','Documentation','Runbooks']];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average engagement'],['9.2','/ 10','rated by our clients'],['ISO','','9001 and 27001']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[["All", [["How is a remote team different from outsourcing?", "With outsourcing you hand over a spec and get back a result. A remote team works inside your team: your standups, your repos, your priorities. You lead the work, and we run everything around it."], ["Who manages the engineers day to day?", "You do, like the rest of your team: priorities, sprints and code reviews. A Rokkun delivery lead checks in with you, handles anything that isn’t engineering and steps in early if something is off."], ["How fast can engineers start?", "Signed contract to first standup in five business days for most roles. You interview the shortlist before anyone joins."], ["Where do the engineers work from?", "From our Bengaluru office, in a dedicated bay with your branding if you like. They join your all-hands and team rituals like anyone else on your team."], ["Can they work from our office?", "Yes, for a visit or a stretch of work when it helps, such as a kick-off or a launch. We agree it with you, and most work runs from Bengaluru."], ["What about time zones?", "Our engineers shift their hours to overlap yours: most of the working day with Europe and APAC, and your morning with the US, while the work carries on through your night."], ["How do your engineers use AI?", "Every engineer works with AI coding agents such as Claude Code and Cursor, set up on your codebase and inside your security rules. AI drafts code, tests and reviews; engineers own what gets merged. We train every engineer in these habits, so speed goes up without quality slipping."], ["What if an engineer isn’t the right fit?", "Tell us and we replace them, with a handover so the work keeps moving. Our attrition runs below the industry average, so it rarely comes to that."], ["Who owns the code and IP?", "You do, by contract, from the first commit. The code lives in your repositories and Rokkun has no claim on it."], ["How do you keep our code and data secure?", "Rokkun is ISO 27001 certified. Engineers work on managed laptops with access through your sign-in, and AI tools are set up so your code is not used to train models."], ["Can we scale the team up or down?", "Yes, with two weeks’ notice, one engineer or a whole squad at a time. Short-term specialists can join for a few weeks when you need a skill you don’t have."], ["Can we hire the team ourselves later?", "Yes. Build-operate-transfer is designed for it: we build and run the team, then transfer the people, processes and setup to your own centre."], ["How do you bill?", "Monthly, for each dedicated engineer. You see the roles and the monthly cost before anyone starts, and you can scale up or down with two weeks’ notice."], ["How is this different from forward deployment engineering?", "A remote team builds your core product with you. Forward deployed engineers work at your customers, deploying and connecting your product in their environments. Many startups use both."]]]];

/* footer glass + bars + nav + menu (shared) */
function cols(n,bx,by,w,step,h0,hs){let o='';for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g><polygon points="${f}" fill="none" stroke="#D3DAE6"/><polygon points="${s}" fill="none" stroke="#D3DAE6"/><polygon points="${t}" fill="none" stroke="#D3DAE6"/></g>`}return o}
if($('#fglass'))$('#fglass').innerHTML=cols(5,260,400,60,120,60,40);
const bc=['#FFF3E2','#FFF3E2','#FBEFE0','#CDEFF3','#CDEFF3','#CCDDFF','#CCDDFF','#A9C2FC','#A9C2FC','#CCDDFF','#CDEFF3','#CDEFF3','#FFF3E2','#FFF3E2'];


$('#pnav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-sec="${n[0]}">${n[1]}</a>`).join('');
const hdr=$('#hdr'),prog=$('#prog'),links=$$('#pnav a');
function onScroll(){if(hdr)hdr.classList.toggle('on',scrollY>40);const h=document.documentElement;prog.style.transform=`scaleX(${Math.min(1,scrollY/(h.scrollHeight-innerHeight))})`;
 let cur=null;for(const n of NAV){const el=document.getElementById(n[0]);if(el.getBoundingClientRect().top<180)cur=n[0]}
 links.forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur));const c=links.find(a=>a.dataset.sec===cur);if(c&&c.dataset.seen!=='1'){links.forEach(a=>a.dataset.seen='');c.dataset.seen='1';$('#pnav').scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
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
 const vis=new Map();const watch=(el,on,off)=>el&&new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!vis.get(el)){vis.set(el,1);on()}else if(!e.isIntersecting&&vis.get(el)){vis.set(el,0);off&&off()}}),{threshold:.2}).observe(el);
 const count=(el,to,ms)=>{if(RM){el.textContent=(+to).toLocaleString('en-US');return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 /* 01 system map: options appear */
 const m1=$('.m1'),tags=$$('.m1-n em');let m1t=[];
 watch(m1,()=>{m1t.forEach(clearTimeout);m1t=[];tags.forEach(t=>t.classList.remove('on'));if(RM){tags.forEach(t=>t.classList.add('on'));return}tags.forEach((t,i)=>m1t.push(setTimeout(()=>t.classList.add('on'),400+i*450)))},()=>m1t.forEach(clearTimeout));
 /* 02 old vs new: tests counting */
 const m2=$('.m2'),m2t=$('#m2T');watch(m2,()=>count(m2t,412,1800),()=>{m2t.textContent='0'});
 /* 03 reconciliation: one flag fixed */
 const m3=$('.m3'),r3=$('#m3Row'),n3=$('#m3New'),s3=$('#m3St');let m3t=[];
 const m3run=()=>{m3t.forEach(clearTimeout);m3t=[];n3.textContent='382,114';s3.className='bad';s3.textContent='1 flagged';r3.classList.add('fl');
  if(RM){n3.textContent='382,115';s3.className='ok';s3.textContent='Match';r3.classList.remove('fl');return}
  m3t.push(setTimeout(()=>{s3.textContent='Fixing';},1400));
  m3t.push(setTimeout(()=>{n3.textContent='382,115';s3.className='ok';s3.textContent='Match';r3.classList.remove('fl')},2600));
  m3t.push(setTimeout(m3run,7000))};
 watch(m3,m3run,()=>m3t.forEach(clearTimeout));
})();

/* 6. reuse blocks */
(()=>{const r=$('#ig');if(!r)return;once(r,()=>r.classList.add('in'),.3)})();

/* 8. proof + roles */
if($("#proofStrip"))$("#proofStrip").innerHTML=proof.map(p=>`<div class="pc" data-in><b>${/^\d/.test(p[0])?`<span data-count="${p[0]}" style="display:inline;margin:0;font:inherit;color:inherit">${p[0]}</span>`:p[0]}${p[1]?(p[1]==='+'?'':' ')+p[1]:''}</b><span>${p[2]}</span></div>`).join('');


/* 9. faq (A1.2): one list, onward links, shareable answers */
(()=>{const L=[["See the three ways in", "#offer"], ["See sample teams", "#team"], ["See how we work", "#feature"], ["See build, operate, transfer", "#offer-3"], ["Discuss your project", "/contact"], ["See a sample day", "#hours"], ["See what our teams build", "#build"], ["See why founders choose us", "#rokkun"], ["Discuss your project", "/contact"], ["Cybersecurity and AI security", "/tech-startups/cybersecurity-and-ai-security"], ["See extend your team", "#offer-1"], ["See build, operate, transfer", "#offer-3"], ["Discuss your project", "/contact"], ["Forward deployment engineering", "/tech-startups/forward-deployment-engineering"]];const list=$('#faqList');if(!list)return;const Q=FQ.flatMap(x=>x[1]);
 list.innerHTML=Q.map((f,i)=>`<div class="fq-i" id="faq-${i+1}"><button class="fq-b" aria-expanded="false" aria-controls="fqa${i}" id="fqb${i}"><span class="fq-q">${f[0]}</span><span class="fq-c" aria-hidden="true"></span></button><div class="fq-a" id="fqa${i}" role="region" aria-labelledby="fqb${i}"><div><p>${f[1]}</p>${L[i]?`<a class="lk" href="${L[i][1]}"><span>${L[i][0]}</span> <b aria-hidden="true">→</b></a>`:''}</div></div></div>`).join('');
 const set=(it,o)=>{it.classList.toggle('open',o);it.querySelector('.fq-b').setAttribute('aria-expanded',o)};
 list.addEventListener('click',e=>{const b=e.target.closest('.fq-b');if(!b)return;const it=b.parentElement,o=!it.classList.contains('open');$$('#faqList .fq-i').forEach(x=>set(x,false));if(o){set(it,true);history.replaceState(null,'','#'+it.id)}});
 const h=location.hash.match(/^#faq-(\d+)$/);if(h){const it=$('#faq-'+h[1]);if(it){set(it,true);setTimeout(()=>it.scrollIntoView({block:'center'}),300)}}
 if(!RM){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.disconnect();[...list.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))}),{threshold:.15});io.observe(list)}
})();

/* page 6: hero before/after toggle */
(()=>{const m=$('#mx');if(!m)return;const bs=$$('.mx-seg button');let user=false;
 const set=v=>{m.dataset.v=v;bs.forEach(b=>b.setAttribute('aria-selected',b.dataset.v==v))};
 bs.forEach(b=>b.addEventListener('click',()=>{user=true;set(b.dataset.v)}));
 if(RM){set(1);return}setTimeout(()=>{if(!user)set(1)},1400)})();
/* why now: jump to the matching option */
(()=>{$$('a.mfit').forEach(a=>a.addEventListener('click',()=>{const b=$$('.ql-list button')[+a.dataset.opt];if(b)setTimeout(()=>b.click(),350)}))})();
/* page 6: four options card */
(()=>{const card=$('#qlp');if(!card)return;const bs=$$('.ql-list button');
 const V=[
 ['<div class="mo"><div class="bx old">Billing system<small>.NET, stays as it is</small></div><span class="ln"></span><span class="api">Secure API</span><span class="ln"></span><div class="bx ai">AI agent<small>reads and writes safely</small></div></div>',['Fits when it\'s stable, still supported and does the job','Every read and write is permission-checked and logged','You end up with AI working on the system you already have']],
 ['<div class="mo"><div class="mo-grid"><i class="n"></i><i class="n"></i><i class="c"></i><i></i><i></i><i></i></div></div>',['Fits when it\'s central to the business, but every change is slow','The part that hurts most goes first; the rest keeps running','You end up with a modern system, built in safe steps']],
 ['<div class="mo"><div class="bx old strk">SaaS CRM<small>per seat, rising</small></div><span class="ln"></span><div class="bx new">Your own CRM<small>your code and IP</small></div></div>',['Fits when it no longer fits how you work, or licences keep rising','Rebuilt as your own software, or moved to a product that fits','You end up owning software built around your workflows']],
 ['<div class="mo"><div class="bx old strk">Duplicate system<small>after a merger</small></div><span class="ln"></span><div class="bx">Main system<small>keeps the job</small></div><span class="arc">Old data archived</span></div>',['Fits when another system already does the same job','What\'s still needed moves across; the rest is archived','You end up with one system to run, and lower running cost']]];
 const set=i=>{bs.forEach((b,j)=>b.setAttribute('aria-selected',j===i));const v=V[i];
  card.innerHTML=`<div class="ql-art"><div class="ql-ui" role="img" aria-label="Illustration">${v[0]}</div></div><ol class="ql-flow">${v[1].map((t,k)=>`<li><b>0${k+1}</b>${t}</li>`).join('')}</ol>`};
 bs.forEach((b,i)=>b.addEventListener('click',()=>set(i)));set(0)})();
(()=>{const h=$$('.qt-hd span');$$('.qt-r:not(.qt-hd)').forEach(r=>[...r.children].forEach((c,i)=>{if(i)c.dataset.h=h[i].textContent}))})();

/* hero glass columns (enterprise page theme, from page 1) */
(()=>{const g=document.getElementById('glass');if(!g)return;let o='';const n=7,bx=110,by=760,w=76,step=112,h0=150,hs=70;
for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g style="animation-delay:${i*90}ms"><polygon points="${f}" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-opacity=".75"/><polygon points="${s}" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".6"/><polygon points="${t}" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-opacity=".85"/></g>`}
g.innerHTML=o})();
/* closing band, page 6: isometric blocks replaced slice by slice (strangler fig) */
(()=>{const sec=document.getElementById('contact'),sv=document.getElementById('cubes');if(!sec||!sv)return;
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const PAL=[['#F2F5FE','#DCE6FE','#C9D7FB'],['#F2F5FE','#DCE6FE','#C9D7FB'],['#F2F5FE','#DCE6FE','#C9D7FB'],['#E9EFFE','#C9D7FB','#A9C2FC'],['#F1FAFB','#DDF3F5','#BFE6EA'],['#FFF8EF','#FCEBD6','#F5D8B0']];
 let cols=[],ci=0,tm=0,vis=false;
 function build(){const W=sec.clientWidth,H=sec.clientHeight,s=W<640?16:22,a=s*Math.cos(Math.PI/6);
  sv.setAttribute('viewBox',`0 0 ${W} ${H}`);let o='';const byCol=new Map();
  for(let row=0,y=-s;y<H+s;row++,y+=1.5*s){const off=row%2?a:0;
   for(let x=-a+off,c=0;x<W+a;x+=2*a,c++){const p=PAL[Math.floor(Math.random()*PAL.length)];
    const t=[[x,y-s],[x+a,y-s/2],[x,y],[x-a,y-s/2]],l=[[x-a,y-s/2],[x,y],[x,y+s],[x-a,y+s/2]],r=[[x,y],[x+a,y-s/2],[x+a,y+s/2],[x,y+s]];
    const k=Math.round((x+a)/a);o+=`<g data-k="${k}" style="--t:${p[0]};--l:${p[1]};--r:${p[2]}"><polygon class="t" points="${t}"/><polygon class="l" points="${l}"/><polygon class="r" points="${r}"/></g>`}}
  sv.innerHTML=o;const gs=[...sv.querySelectorAll('g')];
  gs.forEach(g=>{const k=+g.dataset.k;if(!byCol.has(k))byCol.set(k,[]);byCol.get(k).push(g)});
  cols=[...byCol.keys()].sort((p,q)=>p-q).map(k=>byCol.get(k));
  if(RM){gs.forEach(g=>g.classList.add('n'))}else{ci=0}}
 function step(){clearTimeout(tm);if(!vis||RM)return;
  if(ci<cols.length){const slice=cols.slice(ci,ci+3);slice.flat().forEach(g=>g.classList.add('n','f'));setTimeout(()=>slice.flat().forEach(g=>g.classList.remove('f')),420);ci+=3;tm=setTimeout(step,260)}
  else{tm=setTimeout(()=>{sv.querySelectorAll('g').forEach(g=>g.classList.remove('n'));ci=0;tm=setTimeout(step,1400)},3200)}}
 build();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{build();step()},200)});
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis)step();else clearTimeout(tm)}),{threshold:.1}).observe(sec)})();

/* ===== rk-why: reusable "Why Rokkun" block · v1, 9 Dec 2026 ===== */
(()=>{const s=document.querySelector('.rkw');if(!s)return;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const E='cubic-bezier(.22,1,.36,1)';
 const count=el=>{const to=+el.dataset.to;if(RM){el.textContent=to;return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();s.classList.add('in');
  if(!RM){s.querySelectorAll('.rkw-head>*').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*90,easing:E,fill:'backwards'}));
   s.querySelectorAll('.rkw-cols li,.rkw-c').forEach((el,i)=>el.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:200+(i%5)*90,easing:E,fill:'backwards'}))}
  s.querySelectorAll('[data-to]').forEach(count)}),{threshold:.2}).observe(s)})();
/* ===== /rk-why ===== */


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
