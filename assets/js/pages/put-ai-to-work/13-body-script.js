{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['gap','Why pilots stall'],['flow','Design'],['loop','Go live'],['score','Prove'],['decide','Decide'],['build','Offerings'],['proof','Proof'],['rokkun','Why Rokkun'],['faq','FAQ']];
const OWN=[['Test set from your cases','Test results'],['Shadow comparison'],['Pilot dashboard','Staff feedback'],['Pilot report','Runbooks']];
const proof=[['19','yrs','software and data engineering'],['100','+','engineers, 40+ in AI'],['37','mo','average client tenure'],['9.2','/ 10','rated by our clients'],['ISO','','9001 and 27001']];
const FQ=[['The pilot',[['How long does a pilot take?','From a few weeks to a few months, depending on the scope: the use case, how many systems it touches and how many cases it handles. We agree the length, with the targets, before the build starts.'],['How is a pilot priced?','Either a fixed fee for an agreed scope, or time and materials when the scope is still moving. We agree which before the build starts.'],['How many people take part?','A small group who do the work today, enough to cover the cases that matter. More teams join in Run and scale.'],['What if the pilot misses its targets?','You see why: the data, the model, the workflow or adoption. We fix what can be fixed, or you stop with the evidence in hand. Either way, the decision rests on numbers.']]],
['Accuracy and models',[['Which model do you use?','The one that does each step best on your cases, weighing accuracy, speed, cost and where your data may go. Often it is a mix of rules, machine learning and one or more language models.'],['How do you stop made-up answers?','Answers come from your approved sources with citations, outputs are checked against your rules, and uncertain cases go to a person. We measure the error rate on your cases before release.'],['Do you fine-tune models?',"When prompting and retrieval aren't enough and there are enough examples. That includes fine-tuning from feedback and reinforcement learning, used only when held-out tests show it helps."],['Is our data used to train outside models?','No. We use provider terms that exclude training on your data, mask sensitive fields, and can run models in your cloud or on-premises.']]],
['Running it',[['What does it cost to run each month?','It depends on volume and the models used. We track cost per correct outcome from the first live case and show you the monthly figure before you scale.'],['Can we roll back if something goes wrong?','Yes. Every release is versioned, and one switch returns the work to your team or to the previous version.'],['What happens when a provider changes its model?','We pin model versions and re-run your test cases before any change goes live.']]]];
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


/* 1. hero live pilot: rotates through three example workflows while in view */
(()=>{const con=$('#con');if(!con)return;const UC=[{"t": "Customer onboarding", "ind": "Fintech", "k": [["Applications today", 184], ["Sent to staff", 22], ["Median time", "3m 10s"]], "r": [["APP-4821", "ID and address verified", "Approved", "ok", 94], ["APP-4822", "Name close to a sanctions entry", "Sent to staff", "hold", 58], ["APP-4823", "Proof of income missing", "Details requested", "ok", 80], ["APP-4824", "Low risk, all checks passed", "Approved", "ok", 96]]}, {"t": "Quality inspection", "ind": "Manufacturing", "k": [["Parts inspected", 2940], ["Sent to staff", 31], ["Median time", "0.8s"]], "r": [["PART-7710", "Within tolerance", "Passed", "ok", 97], ["PART-7711", "Surface scratch, 2.1 mm", "Rejected", "ok", 91], ["PART-7712", "Unclear image, glare", "Sent to staff", "hold", 52], ["PART-7713", "Within tolerance", "Passed", "ok", 95]]}, {"t": "Invoice matching", "ind": "Finance operations", "k": [["Invoices today", 312], ["Sent to staff", 27], ["Median time", "1m 40s"]], "r": [["INV-2291", "Matched to purchase order", "Posted", "ok", 96], ["INV-2292", "Amount above usual range", "Sent to staff", "hold", 61], ["INV-2293", "Same invoice sent twice", "Blocked", "ok", 92], ["INV-2294", "Supplier query drafted", "Approved", "ok", 88]]}];
 const cnt=(el,to,ms)=>{if(RM){el.textContent=to.toLocaleString('en-US');return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 const main=con.querySelector('.con-main'),st=$('#conSt'),dots=$$('#conDots button');let cur=0,tm=[],vis=false,hover=false,started=false;
 const clr=()=>{tm.forEach(clearTimeout);tm=[]};const T=(f,ms)=>tm.push(setTimeout(f,RM?0:ms));
 const fill=i=>{const u=UC[i];$('#conK').textContent='Live pilot · '+u.ind;$('#conT').textContent=u.t;
  $('#conKpi').innerHTML=u.k.map(([l,v])=>`<div><small>${l}</small><b${typeof v==='number'?` data-to="${v}"`:''}>${typeof v==='number'?0:v}</b></div>`).join('');
  $('#conSrc').innerHTML=u.r.map(([n,d,ok,k,w])=>`<li><span class="ic">${n.slice(-2)}</span><div class="nm"><b>${n}</b><small>${d}</small></div><span class="bar"><i style="--w:${w}%"></i></span><span class="spill gap" data-ok="${ok}" data-k="${k}">Checking</span></li>`).join('');
  dots.forEach((d,j)=>d.setAttribute('aria-selected',j===i));st.classList.remove('ok');st.querySelector('span').textContent='Starting';con.classList.remove('done')};
 const play=()=>{const li=$$('#con .con-src li');$$('#con [data-to]').forEach(b=>cnt(b,+b.dataset.to,2200));
  li.forEach((l,i)=>T(()=>{l.classList.add('on');T(()=>{const p=l.querySelector('.spill');p.className='spill '+p.dataset.k;p.innerHTML=(p.dataset.k==='ok'?CK:'')+p.dataset.ok},700)},400+i*550));
  T(()=>{st.classList.add('ok');st.querySelector('span').textContent='Live · pilot group';con.classList.add('done')},400+li.length*550+700);
  if(!RM)T(next,400+li.length*550+700+4200)};
 const go=i=>{clr();main.classList.add('swap');T(()=>{cur=i;fill(i);main.classList.remove('swap');play()},RM?0:320)};
 function next(){if(!vis||hover){T(next,1500);return}go((cur+1)%UC.length)}
 dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
 con.addEventListener('mouseenter',()=>hover=true);con.addEventListener('mouseleave',()=>hover=false);
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!started){started=true;play()}}),{threshold:.3}).observe(con)})();

/* 2. demo vs live, 3. five steps */
[['#dv',.35]].forEach(([s,t])=>{const el=$(s);if(el)once(el,()=>el.classList.add('in'),t)});
(()=>{const ts=$$('#flow .wf-t'),ps=$$('#flow .p5');if(!ps.length)return;const show=i=>{ts.forEach((t,j)=>t.setAttribute('aria-selected',j===i));ps.forEach((p,j)=>{p.classList.toggle('on',j===i);p.classList.remove('in')});void ps[i].offsetWidth;requestAnimationFrame(()=>ps[i].classList.add('in'))};
 ts.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+ts.length)%ts.length;show(n);ts[n].focus()})});
 once($('#flow .wf-tabs'),()=>ps[0].classList.add('in'),.3)})();

/* 4. offerings explorer */
(()=>{const ts=$$('#ox .ox-t'),ps=$$('#ox .ox-p');const sel=i=>{ts.forEach((t,j)=>t.setAttribute('aria-selected',j===i));ps.forEach((p,j)=>p.classList.toggle('on',j===i));const tr=ps[i].querySelector('.ox-cards');if(tr){tr.scrollLeft=0;tr.dispatchEvent(new Event('scroll'))}};
 ts.forEach((t,i)=>{t.addEventListener('click',()=>sel(i));
  t.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+ts.length)%ts.length;sel(n);ts[n].focus()})})})();


/* 4. what we do: list + panels */
(()=>{const rows=$$('#build .ofr-r'),chips=$$('#build .of-chip'),ps=$$('#build .ofp'),S=$('#ofs');if(!rows.length)return;
 const slide=()=>{const r=$('#build .ofr-r.on');if(!r||!r.offsetParent)return;S.style.top=r.offsetTop+'px';S.style.height=r.offsetHeight+'px'};
 const show=i=>{rows.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});chips.forEach((b,j)=>b.setAttribute('aria-selected',j===i));
  ps.forEach((p,j)=>p.classList.toggle('on',j===i));setTimeout(slide,20);setTimeout(slide,430)};
 rows.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('keydown',e=>{const k={ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+rows.length)%rows.length;show(n);rows[n].focus()})});
 chips.forEach((b,i)=>b.addEventListener('click',()=>show(i)));addEventListener('resize',slide);slide();setTimeout(slide,600)})();

/* 4b. offering cards progress (phones) */
$$('#ox .ox-p').forEach(p=>{const tr=p.querySelector('.ox-cards'),ds=[...p.querySelectorAll('.ox-dots i')];if(!ds.length)return;const up=()=>{const cs=[...tr.children];let k=0,best=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.getBoundingClientRect().left-tr.getBoundingClientRect().left-20);if(d<best){best=d;k=i}});ds.forEach((d,i)=>d.classList.toggle('on',i===k))};tr.addEventListener('scroll',()=>requestAnimationFrame(up),{passive:true});up()});

/* 5. go live dial: steps through once on view, then free to click */
(()=>{const d=$('#dial');if(!d)return;const ss=$$('#dial .dl-s'),ps=$$('#dial .dl-p');let auto=null;
 const set=i=>{d.style.setProperty('--s',i);ss.forEach((s,j)=>{s.setAttribute('aria-selected',j===i);s.classList.toggle('done',j<i)});ps.forEach((p,j)=>p.classList.toggle('on',j===i))};
 const stop=()=>{clearInterval(auto);auto=null};
 ss.forEach((s,i)=>{s.addEventListener('click',()=>{stop();set(i)});s.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();stop();const n=Math.max(0,Math.min(ss.length-1,i+k));set(n);ss[n].focus()})});
 set(0);if(RM)return;
 once(d,()=>{let k=0;auto=setInterval(()=>{k++;set(k);if(k>=ss.length-1)stop()},2600)},.45)})();

/* 6. scorecard */
(()=>{const sc=$('#sc');if(!sc)return;const g=$$('#sc .sc-g li'),n=$$('#sc ol li').length;
 once(sc,()=>{sc.classList.add('run');const t=RM?0:(n-1)*260+1700;g.forEach((s,i)=>setTimeout(()=>s.classList.add('on'),RM?0:t+i*420));setTimeout(()=>sc.classList.add('pass'),RM?0:t+g.length*420+200)},.35)})();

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
