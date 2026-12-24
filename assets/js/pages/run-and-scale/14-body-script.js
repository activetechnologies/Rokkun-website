{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const once=(el,fn,th=.35)=>{if(!el)return;const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['gap','Why scaling stalls'],['layer','Rokkun ONICX™'],['build','What we do'],['portfolio','Prove'],['trace','Improve'],['run','Run it together'],['rokkun','Why Rokkun'],['faq','FAQ']];
const FQ=[['Pricing and support',[['How do we know the return is growing?','At every review, you see each system against its AI strategy baseline: cost per correct outcome, accuracy and how much it does alone.'],['How is it priced?','Outcome driven: we agree the metric and its baseline first, then scope the work to move it. Managed operations are priced on scope and SLA.'],['Is support round the clock?','If you need it, with SLAs agreed for each use case, covering system performance and output quality.'],['Do we need a new platform licence?','No. We build in your cloud on Rokkun ONICX™, our AI engineering stack, using open standards such as OpenTelemetry and MCP.'],['Can we take it in-house later?','Yes. Handover includes the code, infrastructure as code, runbooks, test sets and training.']]],
['Governance',[['Do you only run AI you built?','No. Agents we build run on Rokkun ONICX™. Agents from other vendors join its Govern rail through TrustModel, and report their traces where they support it.'],['When does an agent get more autonomy?','When its traces show it meets the agreed quality bar at its current tier, and you sign off. It moves back if quality drops.'],['Will traces store sensitive data?','Sensitive fields are masked before storage, with retention rules and access controls you approve.']]],
['Improvement',[['What does reinforcement learning mean here?','Corrections and outcomes become signals that train a model toward better decisions. We use it where there is enough feedback and tests show a gain. Simpler fixes come first, and a person signs off every release.'],['How many use cases can we scale to?','It is built to grow: each new use case registers, gets its permissions and reports its traces. Capacity is planned with you as volumes grow.'],['What happens when a provider changes its model?','We pin model versions, re-run your test sets, and route to another model if the new one does worse.']]]];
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

/* 2. one use case vs twenty */
(()=>{const mx=$('#mx');if(!mx)return;const svg=$('#mxs'),sw=mx.querySelector('.sw'),bs=[...sw.querySelectorAll('button')],ps=$$('#mx .mx-r p');
 /* each row keeps the height of its longer text, so nothing below moves */
 const fit=()=>ps.forEach(p=>{const was=p.textContent;p.style.minHeight='';p.style.minHeight=Math.max(...[p.dataset.a,p.dataset.b].map(t=>{p.textContent=t;return p.offsetHeight}))+'px';p.textContent=was});
 fit();addEventListener('resize',fit);document.fonts?.ready.then(fit);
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
   el('text',{x:12,y:296,class:'lab'}).textContent=`20 systems, ${L} direct connections, no shared rules`}
  SY.forEach((t,i)=>{const b=el('g',{class:'sysb'});el('rect',{x:sx,y:sy(i),width:104,height:28,rx:6},b);el('text',{x:sx+52,y:sy(i)+18,'text-anchor':'middle'},b).textContent=t});
  if(!RM)lines.forEach((p,i)=>{const l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l;p.getBoundingClientRect();p.style.transition=`stroke-dashoffset .9s cubic-bezier(.22,1,.36,1) ${i*(n===1?.15:.018)}s`;requestAnimationFrame(()=>p.style.strokeDashoffset=0)})};
 const set=n=>{const b=n===20;sw.classList.toggle('b',b);mx.classList.toggle('b',b);bs.forEach(x=>x.setAttribute('aria-selected',(+x.dataset.n===n)+''));draw(n);
  ps.forEach((p,i)=>{p.classList.add('sw-o');setTimeout(()=>{p.textContent=b?p.dataset.b:p.dataset.a;p.classList.remove('sw-o')},RM?0:180+i*60)})};
 bs.forEach(b=>b.addEventListener('click',()=>{user=true;set(+b.dataset.n)}));
 sw.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();user=true;const n=e.key==='ArrowRight'?20:1;set(n);bs[n===20?1:0].focus()}});
 draw(1);once(mx,()=>{draw(1);setTimeout(()=>{if(!user)set(20)},RM?0:2200)},.4)})();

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
