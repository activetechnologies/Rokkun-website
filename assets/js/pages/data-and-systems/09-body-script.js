{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const once=(el,fn,th=.35)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();fn()}}),{threshold:th});o.observe(el)};
const NAV=[['signs','Signs'],['move','Rokkun MOVE™'],['ready','What ready means'],['offer','What we do'],['scope','Scope'],['run','How it runs'],['rokkun','Why Rokkun'],['faq','FAQ']];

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

/* 6. reuse blocks */
(()=>{const r=$('#ig');if(!r)return;if(RM){once(r,()=>r.classList.add('in'),.3);return}
 /* plays in a loop while in view: build, hold, fade, replay */
 let vis=false,T=0;const play=()=>{clearTimeout(T);r.classList.remove('ig-out');r.classList.add('ig-rs');r.classList.remove('in');r.offsetWidth;r.classList.remove('ig-rs');r.classList.add('in');
  T=setTimeout(()=>{r.classList.add('ig-out');T=setTimeout(()=>{if(vis)play();else T=0},500)},6500)};
 new IntersectionObserver(es=>es.forEach(e=>{vis=e.isIntersecting;if(vis&&!T)play()}),{threshold:.3}).observe(r);
 })();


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
