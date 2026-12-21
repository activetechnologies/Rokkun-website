/* Life at Rokkun v3 (21 Dec 2026): the habits scroll index, the week planner, the moments grid and the studio statement.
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

/* week: today is lit; the legend highlights one kind of work; on tablet and phone one day shows at a time */
var cal=$('#laPlan');if(cal){var ds=$$('.la-day',cal),ps=$$('#laPick button'),wd=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})).getDay(),td=wd>=1&&wd<=5?wd-1:-1;
 if(td>=0){$$('[data-d="'+td+'"]',cal).forEach(function(x){if(!x.matches('button'))x.classList.add('today')});$$('.la-today',cal).forEach(function(t){if(t.closest('[data-d="'+td+'"]'))t.hidden=false});ps[td].classList.add('tdy')}
 var pick=function(k){ds.forEach(function(d,i){d.classList.toggle('sel',i===k)});ps.forEach(function(b,i){b.setAttribute('aria-selected',i===k)})};
 ps.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});pick(td>=0?td:0);
 var lg=$$('.la-lg',cal),evs=$$('.la-ev',cal),cur=null;
 lg.forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-t');cur=cur===t?null:t;
  lg.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-t')===cur)});cal.classList.toggle('flt',!!cur);
  evs.forEach(function(e){e.classList.toggle('hit',e.getAttribute('data-t')===cur)})})})}

/* moments: the filter shows festivals or sport */
var mo=$('#laMo');if(mo){var rs=$$('.la-ph',mo),sg=$$('.la-seg button');
 sg.forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-f');sg.forEach(function(x){x.setAttribute('aria-pressed',x===b)});rs.forEach(function(r){r.classList.toggle('off',k!=='all'&&r.getAttribute('data-kind')!==k)})})})}

/* studio: the statement lights up word by word as it moves up the screen */
var say=$('#laSay');if(say){var ws=$$('.la-wd,.la-pill',say),N=ws.length;
 var lit=function(){var b=say.getBoundingClientRect(),vh=innerHeight,p=(vh*.85-b.top)/(vh*.85-vh*.35+b.height*.5);p=Math.max(0,Math.min(1,p));var n=Math.round(p*N);ws.forEach(function(w,i){w.classList.toggle('lit',i<n)})};
 if(RM)ws.forEach(function(w){w.classList.add('lit')});else{addEventListener('scroll',function(){requestAnimationFrame(lit)},{passive:true});addEventListener('resize',lit);lit()}}
})();
