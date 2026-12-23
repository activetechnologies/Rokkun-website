/* Life at Rokkun v3 (21 Dec 2026): the habits scroll index, the week and the studio statement.
   Reveals, count-up and footer folding come from the About kit (ds/rk-about.js). */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}

/* habits: the index on the left follows the panel in view */
var hp=$$('.la-hp'),ix=$$('#laIdx a');if(hp.length&&ix.length){
 var on=function(k){ix.forEach(function(a,i){a.classList.toggle('on',i===k);if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})};
 on(0);var vis={},io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.dataset.i]=e.isIntersecting?e.intersectionRatio:0});
  var best=-1,bv=0;Object.keys(vis).forEach(function(k){if(vis[k]>bv){bv=vis[k];best=+k}});if(best>=0)on(best)},{rootMargin:'-30% 0px -40% 0px',threshold:[0,.25,.5,.75,1]});
 hp.forEach(function(p){io.observe(p)})}

/* week: one day is open at a time, starting with today (Monday at the weekend) */
var wk=$('#laPlan');if(wk){var ds=$$('.la-wd1',wk),bs=$$('.la-wd1 button',wk),wd=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})).getDay(),td=wd>=1&&wd<=5?wd-1:-1;
 var pick=function(k){ds.forEach(function(d,i){d.classList.toggle('on',i===k);bs[i].setAttribute('aria-expanded',i===k)})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
 if(td>=0){$('em',ds[td]).hidden=false;pick(td)}}

/* studio: the statement lights up word by word as it moves up the screen */
var say=$('#laSay');if(say){var ws=$$('.la-wd,.la-pill',say),N=ws.length;
 var lit=function(){var b=say.getBoundingClientRect(),vh=innerHeight,p=(vh*.85-b.top)/(vh*.85-vh*.35+b.height*.5);p=Math.max(0,Math.min(1,p));var n=Math.round(p*N);ws.forEach(function(w,i){w.classList.toggle('lit',i<n)})};
 if(RM)ws.forEach(function(w){w.classList.add('lit')});else{addEventListener('scroll',function(){requestAnimationFrame(lit)},{passive:true});addEventListener('resize',lit);lit()}}
})();
