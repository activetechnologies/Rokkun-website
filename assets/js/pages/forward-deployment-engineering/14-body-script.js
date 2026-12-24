{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[["problem", "Where it sticks"], ["offer", "What we do"], ["build", "What we build"], ["fit", "Every customer"], ["loop", "Customer requests"], ["feature", "How we work"], ["cases", "Case studies"], ["rokkun", "Why Rokkun"], ["faq", "FAQ"]];
const O=[{num:'2.1',t:'Data engineering',name:'Data engineering and AI readiness',q:'Can AI reach the data it needs, and trust it?',d:['Batch and streaming pipelines from your CRM, ERP, databases, files and APIs','Warehouses and lakehouses, with business models built in dbt','Quality checks, lineage and freshness monitoring on every pipeline','Documents indexed for AI, with each source\'s access rules kept'],b:'Snowflake · Databricks · BigQuery · dbt',g:'A governed data platform, documented pipelines, and an ingestion layer AI can use.'},
{num:'2.2',t:'BI and analytics',name:'BI and analytics',q:'Will everyone judge AI against the same numbers?',d:['KPI definitions agreed with your leaders, built once in a governed semantic layer','Dashboards and operational alerts for the teams that act on them','A baseline report before any AI goes live, so the return can be proven'],b:'Tableau · Power BI · Apache Superset · Grafana',g:'KPI definitions, a governed semantic layer, dashboards, and a baseline report.'},
{num:'2.3',t:'Systems integration',name:'Systems integration',q:'Can AI work inside the systems your teams already use?',d:['API integration with your CRM, ERP, databases and industry systems','Events and queues, so systems share changes as they happen','Controlled writeback: every write validated, permission-checked and logged, so a retry never creates a duplicate record','Where an older system can\'t connect, the parts it needs modernised in stages, with cutover planned to avoid downtime'],b:'Node.js · Python · REST APIs · Kafka',g:'Integrations AI can read from and write to, documented interfaces, and tests on live data.'}];
const OWN=[['Scope and architecture','Fixed price or estimate'],['Tested prototype','Prioritised backlog'],['Working releases','Tests'],['Code and IP','Documentation','Runbooks']];
const R=[['CEO','Confidence that the AI you fund runs on data the business already trusts.'],['CFO','One agreed set of numbers, a baseline for the return, and a foundation the next use case reuses.'],['CTO / CIO','Pipelines, integrations and access controls your team can run, documented and handed over.'],['COO','Systems that share data without manual exports, so AI fits into how work already runs.']];
const FQ=[["All", [["What is forward deployment engineering?", "Engineers who work at the customer end of your product. They install it in each customer’s environment, connect it to their systems and stay until it is used. Palantir made the role famous. We give you that team without hiring it."], ["How is this different from a remote team?", "A remote team builds your core product with you. Forward deployed engineers work at your customers: deployments, integrations and rollouts. Many startups use both."], ["Who does my customer deal with?", "You. You keep the relationship and the contract. Our engineers work under your name and your processes, or as your named deployment partner if you prefer."], ["Won’t this turn my product into custom versions?", "That is the main risk, and we work against it. Every request is sorted into a setting, a reusable piece, your roadmap or an answer without code, and customer-specific code stays out of your core product."], ["How does AI change deployment work?", "AI drafts install code, connectors, data mappings and security answers in hours instead of days. Engineers check every one, because a mistake in a customer’s system costs trust. That is how a small team covers more customers."], ["Can you deploy an AI product into a customer’s private cloud?", "Yes. We install in their AWS, Azure or Google Cloud, in a private network or on their own servers, with a private model when data can’t leave. Your AI is tested on their real questions before go-live."], ["Can you handle the security review?", "Yes. We answer questionnaires from your evidence, join calls with their security team and fix what comes up. Penetration tests and certifications sit with our cybersecurity team and independent firms."], ["Do your engineers go on site?", "Most deployment work runs remotely, in hours that overlap your customer’s day. When a customer needs someone on site, we agree it for that deployment."], ["Can you build custom features for one customer?", "Yes. Workflows, fields, reports and AI behaviour a customer needs are built as extensions on your product, or as settings when the product already allows it. Your team reviews any change to the core, and the extension is tested on every upgrade."], ["Who owns the code?", "You do. Install kits, extensions, connectors and runbooks live in your repositories. Rokkun has no claim on your IP."], ["How do you bill?", "Two ways. Dedicated forward deployed engineers with knowledge of your domain, allocated to you and billed monthly, suit startups with a steady flow of customers. Time and materials against a statement of work for each deployment, with a minimum monthly commitment, suits startups landing customers one at a time."], ["How do we start?", "Usually with one customer that is waiting to go live. Signed contract to first standup in five business days."]]]];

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
(()=>{const L=[["See the three ways in", "#offer"], ["Product and software engineering", "/tech-startups/product-and-software-engineering"], ["See why founders choose us", "#rokkun"], ["See how we sort requests", "#loop"], ["See how we work", "#feature"], ["AI engineering", "/tech-startups/ai-engineering"], ["Cybersecurity and AI security", "/tech-startups/cybersecurity-and-ai-security"], ["Discuss your project", "/contact"], ["See customise and connect", "#offer-2"], ["See what we build", "#build"], ["Discuss your project", "/contact"], ["Discuss your project", "/contact"]];const list=$('#faqList');if(!list)return;const Q=FQ.flatMap(x=>x[1]);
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
