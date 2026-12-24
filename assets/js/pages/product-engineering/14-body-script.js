{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[["problem", "Where it sticks"], ["offer", "What we do"], ["build", "What we build"], ["design", "Design and UX"], ["reeng", "Re-engineering"], ["tech", "Technologies"], ["feature", "How we work"], ["cases", "Case studies"], ["rokkun", "Why Rokkun"], ["faq", "FAQ"]];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach the data it needs, and trust it?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone judge AI against the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside the systems your teams already use?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Scope and architecture','Fixed price or estimate'],['Tested prototype','Prioritised backlog'],['Working releases','Tests'],['Code and IP','Documentation','Runbooks']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[["All", [["Who owns the code?", "You do, from the first commit. Code, designs, infrastructure and documentation live in your repositories and cloud accounts."], ["Can you work alongside our engineers?", "Yes. We join your repository, standups and code reviews, or own a stream of the roadmap end to end and hand it over with docs. Your team keeps its focus."], ["How fast can you start, and how is it priced?", "Signed contract to first standup in five business days. A fixed fee for a scoped release, or a monthly pod for a roadmap that keeps moving."], ["How do you keep quality high when moving fast?", "Every change gets automated tests and a senior engineer’s review before it merges, and releases go out behind flags to a few users first."], ["Do you use AI to write the code?", "Yes, for drafts, tests and documentation. An engineer sets the acceptance criteria and reviews every change. AI speeds up the work; it does not decide what ships."], ["Should we rewrite our product from scratch?", "Rarely. Full rewrites stall for months while competitors ship. We usually rebuild the painful parts one at a time behind tests, and recommend a rebuild only when the numbers show it is cheaper."], ["Will our users notice the re-engineering?", "They should notice faster pages and fewer bugs, nothing else. New modules run alongside the old ones and take traffic a little at a time, so there is no big switch-over day."], ["Do you build full-stack, or only the front end or backend?", "Full-stack. One team owns the screens, the backend and APIs, the data and the cloud, so a feature ships end to end without hand-offs. If you already have engineers on one side, we can take just the other."], ["Do you design the product too, or only build it?", "Both. Our designers run research, UX and the design system in the same sprints as the engineers, so what you approve is what ships. If you already have a designer, we work from their files."], ["Monolith, microservices or serverless?", "For most startups, a well-structured monolith first: it ships fastest and is the easiest to change. We split out services or serverless functions where one part needs to scale, deploy or fail on its own, not before."], ["Do we need a mobile app, or will a web app do?", "It depends on what users do. If they need the camera, offline use, background location or push on iOS, go native or cross-platform. If not, a responsive web app or a progressive web app ships sooner and costs less to run."], ["Can you add AI to the product as we build it?", "Yes. We design the product so AI features slot in cleanly, and our AI engineers build and test them on your real data."], ["Can you help when a large customer asks about security?", "Yes. We build with secure defaults, audit trails and access controls, and lay the groundwork for SOC 2, HIPAA or PCI when your buyers need it."]]]];

/* footer glass + bars + nav + menu (shared) */
function cols(n,bx,by,w,step,h0,hs){let o='';for(let i=0;i<n;i++){const x=bx+i*step,y=by-i*18,h=h0+i*hs,d=w*.5;
 const f=[x,y,x+w,y+d*.58,x+w,y+d*.58-h,x,y-h],s=[x+w,y+d*.58,x+w+w*.7,y+d*.58-w*.4,x+w+w*.7,y+d*.58-w*.4-h,x+w,y+d*.58-h],t=[x,y-h,x+w,y+d*.58-h,x+w+w*.7,y+d*.58-w*.4-h,x+w*.7,y-w*.4-h];
 o+=`<g><polygon points="${f}" fill="none" stroke="#D3DAE6"/><polygon points="${s}" fill="none" stroke="#D3DAE6"/><polygon points="${t}" fill="none" stroke="#D3DAE6"/></g>`}return o}
if($('#fglass'))$('#fglass').innerHTML=cols(5,260,400,60,120,60,40);
const bc=['#FFF1CF','#FFF1CF','#FBEFE0','#EAF0FF','#EAF0FF','#CCDDFF','#CCDDFF','#A9C2FC','#A9C2FC','#CCDDFF','#EAF0FF','#EAF0FF','#FFF1CF','#FFF1CF'];

$('#pnav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-sec="${n[0]}">${n[1]}</a>`).join('');
const hdr=$('#hdr'),prog=$('#prog'),links=$$('#pnav a');
function onScroll(){if(hdr)hdr.classList.toggle('on',scrollY>40);const h=document.documentElement;prog.style.transform=`scaleX(${Math.min(1,scrollY/(h.scrollHeight-innerHeight))})`;
 let cur=null;for(const n of NAV){const el=document.getElementById(n[0]);if(el.getBoundingClientRect().top<180)cur=n[0]}
 links.forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur));const c=links.find(a=>a.dataset.sec===cur);if(c&&c.dataset.seen!=='1'){links.forEach(a=>a.dataset.seen='');c.dataset.seen='1';$('#pnav').scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if($('#subForm'))$('#subForm').addEventListener('submit',e=>{e.preventDefault();$('#subMsg').textContent='Thanks. This is a preview, so nothing was sent.'});
function countIn(root){if(RM)return;root.querySelectorAll('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);if(isNaN(end))return;const t0=performance.now();
 const f=n=>{const k=Math.min(1,(n-t0)/1100);el.textContent=Math.round(end*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}

/* 9. faq (A1.2): one list, onward links, shareable answers */
(()=>{const L=[["See what you get", "#offer"], ["See how we work", "#feature"], ["Discuss your project", "/contact"], ["See test and release", "#feature"], ["See who decides what", "#feature"], ["See how we re-engineer", "#reeng"], ["See the four stages", "#reeng"], ["See every layer we build", "#build"], ["See design and UX", "#design"], ["See APIs and backend", "#build"], ["See web and mobile", "#build"], ["AI engineering", "/tech-startups/ai-engineering"], ["See security and compliance", "#build"]];const list=$('#faqList');if(!list)return;const Q=FQ.flatMap(x=>x[1]);
 list.innerHTML=Q.map((f,i)=>`<div class="fq-i" id="faq-${i+1}"><button class="fq-b" aria-expanded="false" aria-controls="fqa${i}" id="fqb${i}"><span class="fq-q">${f[0]}</span><span class="fq-c" aria-hidden="true"></span></button><div class="fq-a" id="fqa${i}" role="region" aria-labelledby="fqb${i}"><div><p>${f[1]}</p>${L[i]?`<a class="lk" href="${L[i][1]}"><span>${L[i][0]}</span> <b aria-hidden="true">→</b></a>`:''}</div></div></div>`).join('');
 const set=(it,o)=>{it.classList.toggle('open',o);it.querySelector('.fq-b').setAttribute('aria-expanded',o)};
 list.addEventListener('click',e=>{const b=e.target.closest('.fq-b');if(!b)return;const it=b.parentElement,o=!it.classList.contains('open');$$('#faqList .fq-i').forEach(x=>set(x,false));if(o){set(it,true);history.replaceState(null,'','#'+it.id)}});
 const h=location.hash.match(/^#faq-(\d+)$/);if(h){const it=$('#faq-'+h[1]);if(it){set(it,true);setTimeout(()=>it.scrollIntoView({block:'center'}),300)}}
 if(!RM){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;io.disconnect();[...list.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))}),{threshold:.15});io.observe(list)}
})();
/* why now: jump to the matching option */
(()=>{})();
(()=>{const h=$$('.qt-hd span');$$('.qt-r:not(.qt-hd)').forEach(r=>[...r.children].forEach((c,i)=>{if(i)c.dataset.h=h[i].textContent}))})();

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
}
