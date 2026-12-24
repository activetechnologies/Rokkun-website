{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[["problem", "Where it sticks"], ["offer", "What we do"], ["attack", "How attacks work"], ["exposure", "Exposure management"], ["redteam", "AI red teaming"], ["trust", "AI assurance"], ["tech", "Technologies"], ["feature", "How we work"], ["cases", "Case studies"], ["rokkun", "Why Rokkun"], ["faq", "FAQ"]];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach the data it needs, and trust it?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone judge AI against the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside the systems your teams already use?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Scope and architecture','Fixed price or estimate'],['Tested prototype','Prioritised backlog'],['Working releases','Tests'],['Code and IP','Documentation','Runbooks']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[["All", [["When does a startup need SOC 2?", "Usually when your first large customers ask for it. Starting the groundwork earlier costs little, and SOC 2 Type I can come first while the evidence for Type II builds up."], ["Do you run the audit or the penetration test yourselves?", "No. Audits and certified penetration tests are done by independent firms, which is what buyers trust. We get you ready, work with the firm you choose and fix every finding."], ["Our product does not use AI. Why does AI matter for our security?", "Because attackers use it. AI finds exposed keys, writes convincing phishing and turns new flaws into exploits faster, against any system. The basics matter more now, and we use AI to find your gaps first."], ["What is prompt injection, and should we worry?", "It is text, typed by a user or hidden in a document or web page, that makes your AI ignore its instructions, reveal data or misuse a tool. If your AI reads anything a user can influence, yes. We test for it before release and on every release."], ["Can you secure the AI agents we are building?", "Yes. We give each agent only the tools and data its task needs, check risky actions before they run, log every step and red team the agent the way an attacker would."], ["What does TrustModel add?", "An independent check. We build and secure your AI; TrustModel scores it across ten dimensions, monitors it in production and produces reports buyers and auditors accept."], ["Why work with ThreatWorx and TrustModel?", "Each does one job independently and well. ThreatWorx watches everything an attacker could reach and ranks it. TrustModel scores and monitors your AI. We are the engineers who fix what they find and build it into how you ship."], ["Will security slow our releases down?", "Not when it is built in. Checks run on every pull request in minutes, and only real risks block a release. Fewer emergencies usually means faster shipping."], ["Do we need a full-time security hire?", "Not at the start. We cover the specialist work and set things up so your engineers can keep it running. When a full-time hire makes sense, we help you hire and hand over."], ["Who owns the work?", "You do, from the first commit. Code, policies, evidence and runbooks live in your accounts."], ["How fast can you start, and how is it priced?", "Signed contract to first standup in five business days. A fixed fee for a scoped review or audit readiness, or a monthly team that keeps you secure as you grow."]]]];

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
(()=>{const L=[["See how we get you ready", "#offer-3"], ["See how we prepare you", "#offer-3"], ["See how attacks work now", "#attack"], ["See how we secure AI", "#offer-2"], ["See how we secure AI", "#offer-2"], ["See AI assurance with TrustModel", "#trust"], ["See exposure management", "#exposure"], ["See how we work", "#feature"], ["See how we work", "#feature"], ["See what you get", "#offer"], ["Discuss your project", "/contact"]];const list=$('#faqList');if(!list)return;const Q=FQ.flatMap(x=>x[1]);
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
