/* ===== section animations =====
   up   : cards rise as you scroll down (vertical)
   right: items slide in from the right (horizontal)
   left : items slide in from the left (horizontal)  */
(function(){
 if(!('IntersectionObserver' in window)) return;
 if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 var EASE='cubic-bezier(0.22,1,0.36,1)';
 var K={up:[{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],
        soft:[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        right:[{opacity:0,transform:'translateX(48px)'},{opacity:1,transform:'none'}],
        left:[{opacity:0,transform:'translateX(-40px)'},{opacity:1,transform:'none'}]};
 var groups=[
  ['.lg-label','soft',0],['.lg-cell','soft',35],
  ['.pl-head','up',0],['#outcome .pl-cell','right',110],
  ['.sk-head','up',0],['#capabilities .ac-item','up',90],
  ['#edge .wk-side > .eyebrow','up',0],['#edge .wk-side > p','up',80],['#edge .wk-boutique','up',0],['#edge .wk-row','right',90],['#edge .wk-fc','up',80],['#edge .wk-cl, #edge .wk-ct','left',90],
  ['.il-head','up',0],['#industries .il-row','left',60],['#industries .il-visual','right',0],['#industries .il-label','up',0],['#industries .il-stats article','up',90],
  ['.ix-head','up',0],['#insights .ix-feat','up',0],['#insights .ix-row','right',70],['#insights .ix-all','right',0],
  ['.sv-head','up',0],['#startups .sv-col','right',100],
  ['#contact .nx-card','up',0]
 ];
 var seen=new WeakSet(), io=new IntersectionObserver(function(es){
  es.forEach(function(e){ if(!e.isIntersecting) return; var el=e.target; io.unobserve(el);
   el.classList.remove('rv-wait');
   el.animate(K[el.__rk],{duration:760,easing:EASE,delay:el.__rd||0,fill:'backwards'});
  });
 },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
 groups.forEach(function(g){
  var els=document.querySelectorAll(g[0]), n=0;
  els.forEach(function(el){ if(seen.has(el)) return; seen.add(el);
   var r=el.getBoundingClientRect(); if(r.top<innerHeight*0.9 && r.bottom>0 && scrollY<10 && el.closest('#hx')) return;
   el.__rk=g[1]; el.__rd=Math.min(n++,8)*g[2]; el.classList.add('rv-wait'); io.observe(el);
  });
 });
})();
/* outcomes carousel dots (tablet + phone) */
(function(){
 var g=document.querySelector('#outcome .pl-grid'); if(!g) return;
 var cells=g.querySelectorAll('.pl-cell'), d=document.createElement('div'); d.className='pl-dots'; d.setAttribute('aria-hidden','true');
 cells.forEach(function(){ d.appendChild(document.createElement('i')); }); g.after(d);
 function upd(){ var i=Math.round(g.scrollLeft/Math.max(1,cells[0].offsetWidth)); i=Math.min(cells.length-1,Math.max(0,i));
  if(g.scrollLeft+g.clientWidth>=g.scrollWidth-4) i=cells.length-1;
  [].forEach.call(d.children,function(x,k){x.classList.toggle('on',k===i);}); }
 g.addEventListener('scroll',upd,{passive:true}); window.addEventListener('resize',upd); upd();
})();
