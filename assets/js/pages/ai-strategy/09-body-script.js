{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G='linear-gradient(90deg,#143DB2,#386AF8)';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- data ---------- */
const rmap=[['Customer enquiry triage',['hi','High value'],['ok','Data ready'],['n','Build']],['Invoice and document processing',['hi','High value'],['gap','Data gaps'],['n','Build']],['Sales forecasting',['n','Medium value'],['ok','Data ready'],['n','Buy']],['Contract review',['n','Medium value'],['gap','Data gaps'],['n','Build']]];
const mini=[['Value',75],['Data',45],['Systems',60],['People',70],['Governance',35]];
const pats=[['Pilots with no path to scale','The experiment proves the technology works. It never proves the business case does.',56,'of CEOs say AI lacks a clear link to financial results'],['Capital spread too thin','Each function funds its own initiative. None is ranked against enterprise priorities.',49,'say AI isn\'t anchored to business priorities'],['Readiness discovered too late','Data quality, access and system limits surface mid-build, when they are most expensive to fix.',70,'of mid-market firms say half or more core apps aren\'t AI-ready']];
const sits=[['Too many use cases, no basis to prioritise.','Every function has ideas. There is no shared view of value, feasibility or sequence, so investment stalls or spreads too thin.'],['Pilots running, returns unproven.','Something has been built. It works in isolation, but it isn\'t tied to a business outcome or scaled across the organisation.'],['Ambition ahead of readiness.','Leadership wants to move on AI, but no one has confirmed whether the data, systems and teams can support it.']];
const nots=[['Not a strategy deck.','Every recommendation is costed and tested on your own cases.'],['Not vendor-led.','We recommend the models and tools that fit the problem, and design most of it to be built as IP you own.'],['Not a build in disguise.','Engineering starts only when the business case supports it.']];
const qs=['Where will AI create the most measurable value, and how soon?','Are our data and systems ready to support it?','What architecture lets us scale from one agent to hundreds, with cost and risk under control?','What should we fund first, and in what sequence?'];
const P=[['01','Frame','Define what success means.','Align leadership on the outcomes that matter, map how the work runs today, and establish a measured baseline of time, cost and error.','Agreed objectives, baseline metrics, and a data and systems readiness assessment'],['02','Find','Identify where value is at stake.','Map opportunities across workflows and functions, and score each on value, feasibility, risk and time to ROI. A prioritisation workshop turns the long list into a ranked portfolio.','A ranked use-case portfolio, including what not to build'],['03','Test','Validate before you commit.','Run AI options on a sample of your real cases to measure accuracy, speed, privacy and cost per outcome. Redesign the workflow, and design an architecture built to scale. A feasibility test, not a build: nothing is integrated or put into production.','Test results on your own data, a validated design and a target architecture'],['04','Fund','Build the investment case.','Bring the evidence together into a business case and a staged, costed roadmap, and present it to your leadership team.','A board-ready investment case, a rollout plan and a pilot-ready brief']];
const base=[['Average handling time',14,' min per invoice'],['Error rate',6.2,'%'],['Cases needing rework',9,'','1 in '],['Invoices per month',12400,'']];
const rank=[['Customer enquiry triage',92],['Invoice processing',84],['Sales forecasting',61],['Contract review',48],['Chatbot for HR policy',22]];
const bench=[['Business rules',55,20],['ML model',78,30],['Small LLM',86,40],['Frontier LLM',91,95]];
const gantt=[['Pilot',0,30],['Data fixes',10,35],['Scale-up',35,40],['Next use case',60,35]];
const W=[['Readiness unclear','AI Readiness Assessment','the assessment','Frame phase only: a readiness score and a prioritised action plan.'],['Many ideas, no agreed plan','Full AI strategy','a full AI strategy','All four phases, all three offerings.'],['One priority chosen, or a pilot that stalled','Focused discovery','focused discovery','All four phases, on one priority area.']];
const leave=[['A ranked use-case portfolio,','with the value, cost, risk and data needs of each.'],['A clear view of what not to build,','and why.'],['A data and systems readiness assessment,','with what to fix first.'],['Baseline metrics,','so ROI can be proven, not claimed.'],['A validated design and target architecture,','built to scale, with user journeys and a model benchmark.'],['A board-ready investment case,','with a staged roadmap, a rollout plan and a pilot-ready brief.']];
const R=[['CEO','Where AI moves the P&L, with a board-ready plan.'],['CFO','Investment case per priority, baseline metrics, and build-and-run costs.'],['CMO','Where AI lifts pipeline, conversion and customer experience.'],['CTO / CIO','Target architecture that scales from one agent to hundreds.'],['COO','Redesigned workflows with clear human review and handoff points.']];
const diffs=[['Senior engineers from day one','Led by a senior AI engineer with a business analyst, not handed down from a sales team. You meet them before you sign.'],['Proven where the bar is highest','Bay Area startups whose product is AI trust us to build and run it. That is the standard we bring to your enterprise.'],['Evidence before commitment','AI options are tested on your own cases during the strategy, so the investment case rests on evidence.'],['Independent, and yours','Not vendor-led. Every output, and the code and IP when we build, is yours. TrustModel and Lyzr where independence matters.']];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average client tenure'],['9.2','/ 10','rated by our clients'],['4.8','/ 5','on Clutch'],['ISO','','9001 and 27001']];
const RW=[['Who does the work','Consultants who hand over to others','Engineers who start from your brief','An AI consultant who is a senior AI engineer, with a business analyst'],['AI experience','Advisory, often outside the build','Varies by project','Building AI for Bay Area startups whose product is AI'],['What you receive','A strategy deck','A quote to build what you asked for','An investment case, a costed roadmap and a tested design'],['Models tested on your cases','Rarely','After the contract is signed','Yes, during the strategy'],['Vendor-led?','Often tied to alliance partners','Often tied to their own platform','No. Partnered with the best where independence matters: TrustModel and Lyzr'],['Sized for','Multi-year programmes','One project at a time','Growing enterprises, step by step'],['Who owns the result','Often tied to their next phase','Often a licence you rent','You: every output, and the code and IP when we build']];
const F=[['How long does it take?','Typically 4–6 weeks, depending on scope and the number of processes involved.'],['How is it priced?','A fixed fee, agreed upfront after the first conversation. No open-ended billing.'],['How is this different from an AI workshop?','A workshop produces ideas. This produces a decision: a prioritised portfolio, a tested design and an investment case.'],['What do you need from us?','An executive sponsor, access to the people who run the processes in scope, and existing data and reports. Everything is covered by NDA and our ISO 27001 controls.'],['We already have pilots running. Is this still useful?','Yes. We assess whether each pilot is tied to a measurable outcome, what is blocking scale, and which deserve further investment.'],['What happens after?','You receive a pilot-ready brief. We can deliver the pilot, or hand it to your team or another partner.']];
const NAV=[['gap','The gap'],['move','Rokkun MOVE'],['engagement','The engagement'],['method','Inside Measure'],['offer','Offerings'],['ways','Ways to start'],['outcomes','Outcomes'],['rokkun','Why Rokkun'],['faq','FAQ']];
const Q=[['Value','Can you name the two or three business numbers AI should move this year?'],['Value','Does each AI initiative have an owner and a measured starting point?'],['Data','Is the data for your priority processes in systems you can reach, not spreadsheets and inboxes?'],['Data','Do your teams agree on how your key business numbers are defined?'],['Systems','Can your core systems share data or accept updates through APIs?'],['People and workflows','Have you mapped how the work actually runs, including exceptions and handoffs?'],['People and workflows','Are the teams who do the work involved in shaping how AI is used?'],['Governance','Do you have rules for what data AI may use and who approves its actions?']];

/* ---------- render ---------- */
if(document.querySelector('#rmap'))$('#rmap').innerHTML=rmap.map((r,i)=>`<div class="rrow${i?'':' first'}"><span class="rk">${i+1}</span><span style="flex:1"><span style="display:block;font:500 16px Inter,Arial,sans-serif;color:#172C50">${r[0]}</span><span style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">${r.slice(1).map(c=>`<span class="chip c-${c[0]}">${c[1]}</span>`).join('')}</span></span>${i?'':'<span class="chip" style="background:#172C50;color:#fff;font-weight:600;white-space:nowrap">Pays back first</span>'}</div>`).join('');
if(document.querySelector('#mini'))$('#mini').innerHTML=mini.map((m,i)=>`<div style="display:flex;align-items:center;gap:8px;margin-top:7px"><span style="width:70px;font-size:11px;color:#56627A">${m[0]}</span><span style="flex:1;height:5px;background:#EAF0FF;border-radius:3px"><span class="bar" style="width:${m[1]}%"></span></span></div>`).join('');
if(document.querySelector('#pats'))$('#pats').innerHTML=pats.map(p=>`<div class="pat" data-in><div style="display:flex;align-items:baseline;gap:10px"><span class="num" data-count="${p[2]}">${p[2]}%</span><span style="font-size:13px;line-height:1.35;color:#56627A;max-width:170px">${p[3]}</span></div><div class="track"><span style="width:${p[2]}%"></span></div><span class="tick">${p[0]}</span><p style="margin:0;font-size:16px;line-height:1.55">${p[1]}</p></div>`).join('');
$('#sits').innerHTML=sits.map((s,i)=>`<div class="sit"><span class="n">0${i+1}</span><h3>${s[0]}</h3><p style="margin:0;font-size:16px;line-height:1.6">${s[1]}</p></div>`).join('');
$('#nots').innerHTML=nots.map(n=>`<div style="display:flex;gap:14px;padding:13px 0;border-top:1px solid rgba(23,44,80,.1)"><span class="x"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5"/></svg></span><p style="margin:0;font-size:16px;line-height:1.5"><b style="color:#172C50;font-weight:600">${n[0]}</b> ${n[1]}</p></div>`).join('');
$('#qs').innerHTML=qs.map((q,i)=>`<div class="qrow"><span>0${i+1}</span><p>${q}</p></div>`).join('');
$('#waysList').innerHTML=W.map((w,i)=>`<div class="way"><div class="w-sit"><span class="w-l">If you're here</span><p>${w[0]}</p></div><div class="w-op"><span class="w-l">Start with</span><h3 class="nm">${w[1]}</h3></div><p class="w-d">${w[3]}</p><div class="w-ft"><p class="recnote">Suggested by your self-check</p></div></div>`).join('');
$('#leave').innerHTML=leave.map((l,i)=>`<div class="leave"><span>0${i+1}</span><p style="margin:0;font-size:16px;line-height:1.5"><b style="color:#172C50;font-weight:600">${l[0]}</b> <span style="color:#56627A;font:inherit;padding:0">${l[1]}</span></p></div>`).join('');
const gHTML=gantt.map((g,i)=>`<div class="gantt"><span>${g[0]}</span><span class="g"><i style="left:${g[1]}%;width:${g[2]}%;transition-delay:${i*150}ms"></i></span></div>`).join('');
$('.gwrap').innerHTML=gHTML;
$('#diffs').innerHTML=diffs.map(d=>`<div><span class="tick">${d[0]}</span><p style="margin:0;font-size:14px;line-height:1.55">${d[1]}</p></div>`).join('');
$('#proof').innerHTML=proof.map(p=>`<div class="pc" data-in><b>${/^\d/.test(p[0])?`<span data-count="${p[0]}" style="display:inline;margin:0;font:inherit;color:inherit">${p[0]}</span>`:p[0]}${p[1]?' '+p[1]:''}</b><span>${p[2]}</span></div>`).join('');
$('#rows').innerHTML=RW.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
$('#faqList').innerHTML=F.map((f,i)=>`<div class="acc"><button aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${f[0]}<i aria-hidden="true">+</i></button><div class="ans" id="fa${i}" role="region" aria-labelledby="fq${i}"><p>${f[1]}</p></div></div>`).join('');
const bc=['#FFF1CF','#EAF0FF','#DAE5FF','#DAE5FF','#C9D9FF','#C9D9FF','#B7CCFF','#B7CCFF','#C9D9FF','#C9D9FF','#DAE5FF','#DAE5FF','#EAF0FF','#FFF1CF'];
$('#bars').innerHTML=bc.map((c,b)=>`<i style="background:${c};height:${22+Math.round(Math.sin(b/13*Math.PI)*70)}%;transition-delay:${Math.abs(b-6.5)*60}ms"></i>`).join('');
$('#pnav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-sec="${n[0]}">${n[1]}</a>`).join('');
$('#menuList').innerHTML=[['For enterprises','/'],['For tech startups','/#startups'],['Industries','/#industries-we-know'],['Insights','/#insights'],['About','/about/our-story']].map(([t,u],i)=>`<a class="mi" href="${u}" data-close><em>0${i+1}</em>${t}</a>`).join('');

/* ---------- method ---------- */
let pi=0, auto=false, timer=null, pstart=0;const DUR=7000;
$('#phs').innerHTML=P.map((p,i)=>`<button class="ph" role="tab" id="ph${i}" aria-selected="${i===0}" aria-controls="mpanel" tabindex="${i===0?0:-1}">${p[1]==='Test'?'<span class="tag">Where we differ</span>':''}${p[1]}.</button>`).join('');
function mviz(i){
 if(i===0)return `<div class="vcard"><div class="vhead"><span>Baseline: invoice processing</span><small>Sample</small></div>${base.map(b=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:11px 0;border-top:1px solid rgba(23,44,80,.08)"><span style="font-size:13px">${b[0]}</span><span style="font:500 16px 'Space Grotesk',Arial,sans-serif;color:#172C50">${b[3]||''}<span data-count="${b[1]}">${b[1]}</span>${b[2]}</span></div>`).join('')}<p style="margin:12px 0 0;font-size:13px;color:#143DB2;font-weight:500">Measured today, so the return can be proven later.</p></div>`;
 if(i===1)return `<div class="vcard"><div class="vhead"><span>Use-case portfolio</span><small>Sample</small></div>${rank.map((r,j)=>`<div class="v-r" style="display:flex;align-items:center;gap:12px;padding:9px 0;border-top:1px solid rgba(23,44,80,.08)"><span class="rk" style="width:22px;height:22px;font-size:11px;${j<2?'background:#143DB2;color:#fff':''}">${j+1}</span><span style="flex:1;font-size:13px;color:${j<2?'#172C50':j===4?'#8590A4':'#4A5872'}">${r[0]}</span><span style="width:90px;height:6px;background:#EAF0FF;border-radius:3px"><span class="bar" style="height:6px;width:${r[1]}%;${j===4?'background:#D3DAE6;':''}"></span></span></div>`).join('')}<p style="margin:12px 0 0;font-size:13px;color:#4A5872">Struck from the list: anything the data can't support.</p></div>`;
 if(i===2)return `<div class="vcard"><div class="vhead"><span>Tested on 200 of your past cases</span><small>Sample</small></div><div style="display:grid;grid-template-columns:104px minmax(0,1fr) minmax(0,1fr);gap:10px 12px;font-size:13px;color:#4A5872;margin-top:6px"><span></span><span>Accuracy</span><span>Cost per correct result</span>${bench.map((b,j)=>`<span class="v-n" style="font-size:13px;color:#172C50">${b[0]}</span><span style="height:8px;align-self:center;background:#EAF0FF;border-radius:4px"><span class="bar" style="height:8px;background:#386AF8;width:${b[1]}%"></span></span><span style="height:8px;align-self:center;background:#EAF0FF;border-radius:4px"><span class="bar" style="height:8px;background:#FFC44D;width:${b[2]}%"></span></span>`).join('')}</div><p style="margin:16px 0 0;font-size:13px;color:#143DB2;font-weight:500">Routine cases → small model. Hard cases → frontier model or a person.</p></div>`;
 return `<div class="vcard"><div class="vhead"><span>Board investment case</span><small>Sample</small></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${['Priority use case','Investment and return','Payback window'].map(k=>`<div class="kp"><span class="lb" style="font-size:13px">${k}</span><span class="sk"></span></div>`).join('')}</div><p class="lb" style="margin:16px 0 8px;font-size:13px">Staged roadmap</p><div class="in">${gHTML.replace(/transition-delay/g,'--d')}</div></div>`;
}
/* each sample plays once when it is opened: 1 the baseline is read off, 2 a loose list sorts itself into a ranking, 3 the options are tested, 4 the case fills in */
const EZ='cubic-bezier(.22,1,.36,1)';let seen=false;
function play(i){
 const v=$('#mpanel .mviz');if(RM||!v.animate)return;
 const go=(e,k,o)=>e.animate(k,{duration:900,easing:EZ,fill:'backwards',...o}),grow=(e,delay,duration)=>go(e,[{transform:'scaleX(0)'},{transform:'none'}],{delay,duration:duration||900});
 const bars=[...v.querySelectorAll('.bar,.gantt i')],note=v.querySelector('.vcard>p:last-child');bars.forEach(b=>b.style.transformOrigin='0 50%');
 if(note&&i<3)go(note,[{opacity:0},{opacity:1}],{delay:i===0?700:1900,duration:500});
 if(i===0)v.querySelectorAll('.vcard>div:not(.vhead)').forEach((r,j)=>go(r,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{delay:j*120,duration:600}));
 if(i===1){const r=[...v.querySelectorAll('.v-r')],h=r[0].offsetHeight,from=[3,1,4,0,2];
  r.forEach((e,j)=>{const y=(from[j]-j)*h;e.style.position='relative';
   go(e,[{transform:`translateY(${y}px)`,opacity:0},{transform:`translateY(${y}px)`,opacity:1,offset:.16},{transform:`translateY(${y}px)`,opacity:1,offset:.5,easing:'cubic-bezier(.6,0,.2,1)'},{transform:'none',opacity:1}],{duration:1900,easing:'linear'});
   go(e.querySelector('.rk'),[{opacity:0},{opacity:1}],{delay:1750,duration:350});grow(bars[j],250+from[j]*70)});}
 if(i===2)bars.forEach((b,j)=>grow(b,150+(j>>1)*160+(j%2)*500,1100));
 if(i===3){v.querySelectorAll('.kp').forEach((k,j)=>{const x=k.querySelector('.sk');x.style.transformOrigin='0 50%';go(k,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{delay:j*140,duration:600});grow(x,250+j*140,700)});bars.forEach((b,j)=>grow(b,800+j*260,900));}
}
function setPhase(i,user){
 pi=(i+P.length)%P.length;
 $$('.ph').forEach((b,j)=>{b.setAttribute('aria-selected',j===pi);b.tabIndex=j===pi?0:-1});
 $('#pfill').style.width=((pi+1)*25)+'%';
 const p=P[pi];
 $('#mpanel').innerHTML=`<div class="mtext swap"><p style="margin:0 0 10px;font:500 13px/1.4 Inter,Arial,sans-serif;color:#143DB2">${p[0]} · ${p[1]}</p><p style="margin:0 0 16px;font:500 28px/1.15 'Space Grotesk',Arial,sans-serif;letter-spacing:-.03em;color:#172C50">${p[2]}</p><p style="margin:0 0 28px;font-size:16px;line-height:1.6">${p[3]}</p><div class="out"><span class="lb" style="display:block">Output</span><span style="font:500 16px/1.5 Inter,Arial,sans-serif;color:#172C50">${p[4]}</span></div><div class="mctl"><button aria-label="Previous phase" data-step="-1">←</button><button aria-label="Next phase" data-step="1">→</button></div></div><div class="mviz"><div class="swap" style="width:100%;display:flex;justify-content:center">${mviz(pi)}</div></div>`;
 countIn($('#mpanel'));if(seen)play(pi);else if(!RM)$('#mpanel .mviz').classList.add('wait');
 if(user){auto=false;$('#ptimer').style.transform='scaleX(0)'}
 restartTimer();
}
function restartTimer(){cancelAnimationFrame(timer);const t=$('#ptimer');t.style.left=(pi*25)+'%';t.style.width='25%';if(!auto||!methodVisible){t.style.transform='scaleX(0)';return}pstart=performance.now();
 const tick=now=>{const k=Math.min(1,(now-pstart)/DUR);t.style.transform=`scaleX(${k})`;if(k>=1){setPhase(pi+1)}else timer=requestAnimationFrame(tick)};timer=requestAnimationFrame(tick)}
let methodVisible=false;
$('#phs').addEventListener('click',e=>{const b=e.target.closest('.ph');if(b)setPhase(+b.id.slice(2),true)});
$('#phs').addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPhase(pi+(e.key==='ArrowRight'?1:-1),true);$('#ph'+pi).focus()}});
$('#mpanel').addEventListener('click',e=>{const s=e.target.closest('[data-step]');if(s)return setPhase(pi+ +s.dataset.step,true);if(e.target.closest('[data-auto]')){auto=!auto;setPhase(pi)}});
$('#method').addEventListener('mouseenter',()=>{if(auto)cancelAnimationFrame(timer)});
$('#method').addEventListener('mouseleave',()=>{if(auto)restartTimer()});
setPhase(0);

/* ---------- roles ---------- */
let ri=0;
$('#roleBtns').innerHTML=R.map((r,j)=>`<button class="pill" role="tab" aria-selected="false" data-r="${j}">${r[0]}</button>`).join('');
const pillTl=document.querySelector('[role=tablist][aria-label="Leadership role"]');pillTl.style.position='relative';
const pillGl=document.createElement('span');pillGl.className='pill-gl';pillGl.setAttribute('aria-hidden','true');$('#roleBtns').prepend(pillGl);
let pillGlOk=false;
function movePillGl(i,anim){if(!pillGlOk)return;const b=document.querySelectorAll('#roleBtns button')[i];if(!b)return;if(!anim){pillGl.style.transition='none';requestAnimationFrame(()=>pillGl.style.transition='')}pillGl.style.left=b.offsetLeft+'px';pillGl.style.top=b.offsetTop+'px';pillGl.style.width=b.offsetWidth+'px';pillGl.style.height=b.offsetHeight+'px'}
function setRole(i){ri=i;document.querySelectorAll('#roleBtns button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));movePillGl(i,true);const t=$('#rtext');t.textContent=R[ri][1];t.classList.remove('swap');void t.offsetWidth;t.classList.add('swap')}
$('#roleBtns').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)setRole(+b.dataset.r)});setRole(0);requestAnimationFrame(()=>{pillGlOk=true;movePillGl(0,false)});
/* ---------- faq + compare ---------- */
$('#faqList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.parentElement,open=!a.classList.contains('open');$$('.acc').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(open){a.classList.add('open');b.setAttribute('aria-expanded','true')}});
$('#cmpBtn').addEventListener('click',()=>{const c=$('#cmp'),o=!c.classList.contains('open');c.classList.toggle('open',o);$('#cmpBtn').setAttribute('aria-expanded',o);$('#cmpBtn').innerHTML=`<span>${o?'Hide comparison':'How we compare'}</span> <b aria-hidden="true">${o?'↑':'↓'}</b>`});

/* ---------- header, menu, nav ---------- */
const hdr=$('#hdr'),prog=$('#prog'),links=$$('#pnav a');
function onScroll(){hdr.classList.toggle('on',scrollY>40);const h=document.documentElement;prog.style.transform=`scaleX(${Math.min(1,scrollY/(h.scrollHeight-innerHeight))})`;
 let cur=null;for(const n of NAV){const el=document.getElementById(n[0]);if(el.getBoundingClientRect().top<180)cur=n[0]}
 links.forEach(a=>a.classList.toggle('cur',a.dataset.sec===cur));const c=links.find(a=>a.dataset.sec===cur);if(c&&c.dataset.seen!=='1'){links.forEach(a=>a.dataset.seen='');c.dataset.seen='1';const nav=$('#pnav');nav.scrollTo({left:c.offsetLeft-20,behavior:'smooth'})}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const mb=$('#mbtn'),menu=$('#menu');let sy=0;
function setMenu(o){mb.setAttribute('aria-expanded',o);menu.classList.toggle('open',o);document.documentElement.style.overflow=o?'hidden':'';hdr.style.position=o?'fixed':'';hdr.style.left=hdr.style.right=o?'0':'';if(o)hdr.classList.add('on')}
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',e=>{if(e.target.closest('[data-close]'))setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>1023)setMenu(false)});

/* ---------- self-check ---------- */
let step=0,ans=[];const modal=$('#modal'),box=$('#mbox');let lastFocus=null;
function openCheck(){lastFocus=document.activeElement;step=0;ans=[];modal.classList.add('open');document.documentElement.style.overflow='hidden';drawCheck()}
function closeCheck(){modal.classList.remove('open');document.documentElement.style.overflow='';lastFocus&&lastFocus.focus()}
function drawCheck(){
 const head=`<button aria-label="Close" data-x style="position:absolute;right:18px;top:18px;width:40px;height:40px;border:0;background:#EAF0FF;color:#143DB2;cursor:pointer;font-size:18px">×</button><p class="eb">Readiness self-check</p>`;
 if(step<Q.length){const q=Q[step];box.innerHTML=head+`<div style="height:2px;background:#EAF0FF;margin:0 0 24px"><div style="height:2px;background:${G};width:${step/Q.length*100}%;transition:width .4s var(--E)"></div></div><p class="lb">Question ${step+1} of ${Q.length} · ${q[0]}</p><h2 id="mtitle" class="swap" style="margin:8px 0 28px;font:500 28px/1.2 'Space Grotesk',Arial,sans-serif;color:#172C50">${q[1]}</h2><div style="display:flex;gap:10px;flex-wrap:wrap">${['Not yet','Partly','Yes'].map((o,v)=>`<button class="opt" data-v="${v}">${o}</button>`).join('')}</div>${step?'<button class="lk" data-back style="margin-top:24px"><span>Back</span></button>':''}`;box.querySelector('.opt').focus();return}
 const total=ans.reduce((a,b)=>a+b,0),rec=total<=5?0:total<=11?1:2;
 const groups=[['Value',[0,1]],['Data',[2,3]],['Systems',[4]],['People and workflows',[5,6]],['Governance',[7]]];
 const band=[['Starting out','Start with an AI Readiness Assessment.'],['Building','A full AI strategy fits you best.'],['Ready to move','Focused discovery on your priority use case.']][rec];
 box.innerHTML=head+`<h2 id="mtitle" style="margin:0 0 6px;font:500 28px/1.2 'Space Grotesk',Arial,sans-serif;color:#172C50">${band[0]}: ${total} / 16</h2><p style="margin:0 0 24px">${band[1]}</p>${groups.map(g=>{const sc=g[1].reduce((a,i)=>a+ans[i],0),mx=g[1].length*2;return `<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span style="color:#172C50">${g[0]}</span><span>${sc} / ${mx}</span></div><div style="height:6px;background:#EAF0FF;border-radius:3px;overflow:hidden"><span class="bar" style="height:6px;width:${Math.max(4,sc/mx*100)}%;animation:grow .9s var(--E) backwards"></span></div></div>`}).join('')}<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:center;margin:24px 0 14px"><a href="#ways" class="btn" data-see><span class="btn-lb">See ${esc(W[rec][1])}</span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i></a><button class="lk" data-restart><span>Start again</span></button></div><p style="font-size:13px;color:#56627A;margin:0">A guide, not an audit. Your answers stay in this page.</p>`;
 $$('.way').forEach((w,i)=>w.classList.toggle('rec',i===rec));
}
box.addEventListener('click',e=>{const t=e.target;const o=t.closest('[data-v]');if(o){ans[step]=+o.dataset.v;step++;drawCheck();return}
 if(t.closest('[data-back]')){step--;drawCheck();return}if(t.closest('[data-restart]')){step=0;ans=[];drawCheck();return}
 if(t.closest('[data-x]')||t.closest('[data-see]'))closeCheck()});
modal.addEventListener('click',e=>{if(e.target===modal)closeCheck()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(modal.classList.contains('open'))closeCheck();else if(menu.classList.contains('open'))setMenu(false)}});
$$('[data-check]').forEach(b=>b.addEventListener('click',openCheck));

/* ---------- scroll animations (homepage rules) ---------- */
function countIn(root){if(RM)return;root.querySelectorAll('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);if(isNaN(end))return;const dec=String(el.dataset.count).includes('.')?1:0,suf=el.textContent.replace(/[\d.,]/g,''),t0=performance.now();
 const f=n=>{const k=Math.min(1,(n-t0)/1100),v=end*(1-Math.pow(1-k,3));el.textContent=(dec?v.toFixed(1):Math.round(v).toLocaleString('en-US'))+suf;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const onLoad=new Set();
[...$$('[data-rv]'),...$$('[data-stagger]')].forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)onLoad.add(el)});
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;io.unobserve(el);
 if(el.hasAttribute('data-in')){el.classList.add('in');countIn(el)}
 if(RM||onLoad.has(el))return;
 if(el.hasAttribute('data-rv'))el.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:700,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
 if(el.hasAttribute('data-stagger'))[...el.children].forEach((c,i)=>c.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*90,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
}),{threshold:.15,rootMargin:'0px 0px -40px 0px'});
$$('[data-rv],[data-stagger],[data-in]').forEach(el=>io.observe(el));
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();seen=true;const v=$('#mpanel .mviz');v.classList.remove('wait');countIn($('#mpanel'));play(pi)},{threshold:.35}).observe($('#mpanel'));
new IntersectionObserver(es=>{methodVisible=es[0].isIntersecting;restartTimer()},{threshold:.35}).observe($('#method'));
}

/* footer folding groups (phones), from the homepage */
document.querySelectorAll('footer .ga-col h4').forEach(function(h){h.setAttribute('role','button');h.setAttribute('tabindex','0');
 function t(){if(!window.matchMedia('(max-width:599px)').matches)return;var c=h.parentElement;c.classList.toggle('open');h.setAttribute('aria-expanded',c.classList.contains('open'))}
 h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
