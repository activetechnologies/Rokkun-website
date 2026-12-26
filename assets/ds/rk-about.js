/* Rokkun About kit behaviour (21 Dec 2026): scroll reveals, count-up figures and footer folding on phones.
   Load after the page's own script. Markup: data-rv = the element rises in; data-st = its children rise in one by one;
   data-to="40" data-suf="+" = the figure counts up. Nothing moves with prefers-reduced-motion. */
(function(){
'use strict';
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
if(!RM){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var t=en.target;
  if(t.hasAttribute('data-rv'))t.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:700,easing:E,fill:'backwards'});
  if(t.hasAttribute('data-st'))[].slice.call(t.children).forEach(function(c,i){c.animate([{opacity:0,transform:'translateY(20px) scale(.98)'},{opacity:1,transform:'none'}],{duration:700,delay:i*70,easing:E,fill:'backwards'})})})},{root:document,rootMargin:'0px 0px 120px 0px'}); /* starts just below the screen: started in view, it would blink off first */
 $$('[data-rv],[data-st]').forEach(function(x){if(x.getBoundingClientRect().top<innerHeight)return;io.observe(x)})}
var co=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;co.unobserve(en.target);var e2=en.target,to=+e2.dataset.to,suf=e2.dataset.suf||'';
 if(RM){e2.textContent=to+suf;return}var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1300);e2.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.4});
$$('[data-to]').forEach(function(x){co.observe(x)});
$$('footer .ga-col h4').forEach(function(h){h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');
 function t(){if(!matchMedia('(max-width:599px),(min-width:641px) and (max-width:980px) and (max-height:500px)').matches)return;var c=h.parentElement;c.classList.toggle('open');h.setAttribute('aria-expanded',c.classList.contains('open'))}
 h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});

})();
