/* ===== AI engineering (For tech startups) · desktop page parts (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.2}).observe(el)}
/* arrow keys move between the buttons of a group (tabs and radios) */
function arrows(btns,pick){btns.forEach(function(b,i){b.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];var j=null;
 if(d)j=(i+d+btns.length)%btns.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=btns.length-1;if(j===null)return;e.preventDefault();pick(j,true);btns[j].focus()})})}

/* figures count up as they enter */
(function(){$$('[data-dtc]').forEach(function(el){var t=+el.dataset.dtc;if(!t||RM)return;el.textContent='0';var done=false;
 onScreen(el,function(){if(done)return;done=true;var t0=performance.now();(function f(n){var u=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-u,3);el.textContent=Math.round(t*e);if(u<1)requestAnimationFrame(f)})(t0)})})})();
})();

/* ===== Data engineering · desktop behaviour for this page's own blocks (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.3}).observe(el)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
})();

/* stage by stage (desktop and phone share this): pick a stage; the stack layers and the advice beside them follow */
(function(){var r=document.getElementById('sg');if(!r)return;var D=JSON.parse(r.getAttribute('data-sg')),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
 bs=[].slice.call(r.querySelectorAll('.sg-s')),ls=[].slice.call(r.querySelectorAll('.sg-ly')),w=r.querySelector('.sg-iw'),rl=r.querySelector('.sg-rl>i'),cur=0,t=0;
 var TK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function put(k){var x=D.s[k];document.getElementById('sgM').innerHTML='<b>'+esc(x.n)+'</b><span>'+esc(x.w)+'</span>';document.getElementById('sgD').textContent=x.d;document.getElementById('sgX').textContent=x.x;document.getElementById('sgN').textContent=x.nx;
  document.getElementById('sgB').innerHTML=x.b.map(function(y){return '<li>'+TK+'<span>'+esc(y)+'</span></li>'}).join('');
  document.getElementById('sgT').innerHTML=x.t.split(' · ').map(function(y){return '<li>'+esc(y)+'</li>'}).join('')}
 function layers(k){var x=D.s[k];ls.forEach(function(l,j){var st=x.l[j];l.classList.remove('z-on','z-lite','z-off');l.classList.add('z-'+st);l.querySelector('.sg-st').textContent=D.L[st]})}
 function fit(){w.style.minHeight='';var h=0;for(var i=0;i<D.s.length;i++){put(i);h=Math.max(h,w.offsetHeight)}put(cur);w.style.minHeight=h+'px'}
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.classList.toggle('done',i<k);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  if(focus)bs[k].focus();r.setAttribute('data-s',k);document.getElementById('sgp').setAttribute('aria-labelledby','sgt'+k);if(rl)rl.style.setProperty('--p',((k+1)/bs.length).toFixed(3));
  if(k===cur)return;cur=k;layers(k);if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw')},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)});
  b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!n)return;e.preventDefault();go((i+n+bs.length)%bs.length,true)})});
 go(0);var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
})();

