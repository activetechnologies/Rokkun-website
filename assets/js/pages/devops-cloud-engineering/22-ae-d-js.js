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

/* ===== DevOps and cloud engineering · desktop behaviour for this page's own blocks (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.3}).observe(el)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}

/* security reviews: pick a question in the questionnaire; the answer beside it follows. Up and down arrows move between questions */
(function(){var r=document.getElementById('rv');if(!r)return;var D=JSON.parse(r.getAttribute('data-q')),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
 bs=[].slice.call(r.querySelectorAll('.rv-b')),w=r.querySelector('.rv-in'),p=document.getElementById('rvp'),cur=0,t=0,FB=document.querySelector('#rvF>b'),FL=FB?FB.textContent:'';
 var TK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>',DC=(document.querySelector('#rvP svg')||{}).outerHTML||'';
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function put(k){var x=D[k];document.getElementById('rvH').textContent=x.q;document.getElementById('rvC').textContent=x.c;
  document.getElementById('rvB').innerHTML=x.b.map(function(y){return '<li>'+TK+'<span>'+esc(y)+'</span></li>'}).join('');
  document.getElementById('rvP').innerHTML=x.p.map(function(y){return '<li>'+DC+'<span>'+esc(y)+'</span></li>'}).join('');
  document.getElementById('rvT').innerHTML=x.t.split(' · ').map(function(y){return '<li>'+esc(y)+'</li>'}).join('');var F=document.getElementById('rvF');if(F){F.hidden=!x.f;F.innerHTML='<b>'+esc(FL)+'</b><span>'+esc(x.f)+'</span>'+(x.s?' <a class="rv-so" href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.s)+' \u2197</a>':'')}}
 function fit(){w.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,w.offsetHeight)}put(cur);w.style.minHeight=h+'px'}
 function go(k,focus){if(k===cur){if(focus)bs[k].focus();return}cur=k;bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  p.setAttribute('aria-labelledby','rvt'+k);if(focus)bs[k].focus();
  if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw')},160)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)});
  b.addEventListener('keydown',function(e){var n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})});
 var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
})();

})();

