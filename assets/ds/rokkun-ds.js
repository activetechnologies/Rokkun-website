/* Rokkun design system · v1 · 9 Dec 2026 · pairs with rokkun-ds.css */
/* button: panel starts on the arrow square */
(function(){function m(){document.querySelectorAll('.btn,.rk-gt,.nx-btn').forEach(function(a){var q=a.querySelector('i,b,.b-ar');if(!q||!a.offsetWidth)return;var A=a.getBoundingClientRect(),Q=q.getBoundingClientRect();a.style.setProperty('--sq-t',(Q.top-A.top)+'px');a.style.setProperty('--sq-r',(A.right-Q.right)+'px');a.style.setProperty('--sq-w',Q.width+'px')})}if(document.readyState!=='loading')m();else document.addEventListener('DOMContentLoaded',m);addEventListener('load',m);addEventListener('resize',m);if(document.fonts)document.fonts.ready.then(m);new MutationObserver(function(){clearTimeout(window.__bh);window.__bh=setTimeout(m,60)}).observe(document.documentElement,{childList:true,subtree:true})})();
/* emphasis: hero lines, callout rails; statement (.qpull) gets .in when seen */
(function(){var h=document.querySelector('h1.rk-hl');function go(){if(h)h.classList.add('run')}
if(h){var d=false;var f=function(){if(d)return;d=true;requestAnimationFrame(function(){requestAnimationFrame(go)})};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(f);setTimeout(f,900)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('run');io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('[data-call]').forEach(function(c){io.observe(c)})})();
(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.5});document.querySelectorAll('.qpull').forEach(function(q){io.observe(q)})})();
/* FAQ: RK.faq(listElement, [[question, answer],...], [[linkLabel, href] or null,...]). Without questions it opens and closes those already in the page (FaqList.tsx). */
window.RK=window.RK||{};
RK.faq=function(list,Q,L){L=L||[];var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(Q)list.innerHTML=Q.map(function(f,i){var l=L[i];return '<div class="fq-i" id="faq-'+(i+1)+'"><button class="fq-b" aria-expanded="false" aria-controls="fqa'+i+'" id="fqb'+i+'"><span class="fq-q">'+f[0]+'</span><span class="fq-c" aria-hidden="true"></span></button><div class="fq-a" id="fqa'+i+'" role="region" aria-labelledby="fqb'+i+'"><div><p>'+f[1]+'</p>'+(l?'<a class="lk" href="'+l[1]+'"><span>'+l[0]+'</span> <b aria-hidden="true">\u2192</b></a>':'<span class="fq-sp"></span>')+'</div></div></div>'}).join('');
 function set(it,o){it.classList.toggle('open',o);it.querySelector('.fq-b').setAttribute('aria-expanded',o)}
 /* each row listens for itself: on a phone the later ones move into a drawer (st-fold.js), out of the list */
 list.querySelectorAll('.fq-b').forEach(function(b){b.addEventListener('click',function(){var it=b.parentElement,o=!it.classList.contains('open');it.parentElement.querySelectorAll('.fq-i').forEach(function(x){set(x,false)});if(o){set(it,true);history.replaceState(null,'','#'+it.id)}})});
 var h=location.hash.match(/^#faq-(\d+)$/);if(h){var it=document.getElementById('faq-'+h[1]);if(it){set(it,true);setTimeout(function(){it.scrollIntoView({block:'center'})},300)}}
 if(!RM){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.disconnect();[].slice.call(list.children).forEach(function(el,i){el.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})})})},{root:document,rootMargin:'0px 0px 120px 0px'});io.observe(list)}}; /* starts just below the screen, so no row shows and then blinks off */
/* selectable list: first item selected on load */
document.querySelectorAll('.rk-sel').forEach(function(s){var bs=[].slice.call(s.querySelectorAll('button'));function sel(b){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)})}bs.forEach(function(b){b.addEventListener('click',function(){sel(b)})});if(bs[0])sel(bs[0])});
/* expand control demo toggles */
document.querySelectorAll('button.rk-ctl').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')})});
/* Why Rokkun */
/* ===== rk-why: reusable "Why Rokkun" block · v1, 9 Dec 2026 ===== */
(()=>{const s=document.querySelector('.rkw');if(!s)return;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const E='cubic-bezier(.22,1,.36,1)';
 const count=el=>{const to=+el.dataset.to;if(RM){el.textContent=to;return}const t0=performance.now();const f=n=>{const k=Math.min(1,(n-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();s.classList.add('in');
  if(!RM){const seen=el=>innerWidth<981&&el.getBoundingClientRect().top<innerHeight; /* phones: what is already on screen stays put */
   s.querySelectorAll('.rkw-head>*').forEach((el,i)=>seen(el)||el.animate([{opacity:0,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*90,easing:E,fill:'backwards'}));
   s.querySelectorAll('.rkw-cols li,.rkw-c').forEach((el,i)=>seen(el)||el.animate([{opacity:0,transform:'translateX(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:200+(i%5)*90,easing:E,fill:'backwards'}))}
  s.querySelectorAll('[data-to]').forEach(count)}),{threshold:.2}).observe(s)})();
/* ===== /rk-why ===== */
