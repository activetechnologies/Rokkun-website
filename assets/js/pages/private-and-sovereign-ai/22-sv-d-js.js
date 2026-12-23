window.SV={"levels": [{"n": "Secure cloud AI", "s": "Secure cloud", "k": "Option 1"}, {"n": "Private AI", "s": "Private cloud", "k": "Option 2"}, {"n": "Sovereign AI", "s": "On-premise", "k": "Option 3"}]};
/* ===== Private and sovereign AI (page 7) · desktop page parts (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.2}).observe(el)}


/* figures count up as they enter */
(function(){$$('[data-dtc]').forEach(function(el){var t=+el.dataset.dtc;if(!t||RM)return;el.textContent='0';var done=false;
 onScreen(el,function(){if(done)return;done=true;var t0=performance.now();(function f(n){var u=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-u,3);el.textContent=Math.round(t*e);if(u<1)requestAnimationFrame(f)})(t0)})})})();

/* ---------- three levels: hover a column, or pick a use case to pin its level ---------- */
(function(){var t=$('.lv-t');if(!t)return;var pin=null,ucs=$$('.uc');
 function hi(c){$$('[data-c]',t).forEach(function(x){x.classList.toggle('on',c!==null&&x.dataset.c===String(c))})}
 $$('[data-c]',t).forEach(function(x){x.addEventListener('mouseenter',function(){hi(x.dataset.c)})});
 t.addEventListener('mouseleave',function(){hi(pin)});
 function setPin(c,btn){pin=c;ucs.forEach(function(u){u.setAttribute('aria-pressed',u===btn?'true':'false')});hi(pin)}
 $$('thead th[data-c]',t).forEach(function(th){th.tabIndex=0;th.addEventListener('click',function(){setPin(pin===th.dataset.c?null:th.dataset.c,null)});
  th.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();th.click()}})});
 ucs.forEach(function(u){u.addEventListener('click',function(){var on=u.getAttribute('aria-pressed')==='true';setPin(on?null:u.dataset.c,on?null:u)})});
})();

/* ---------- what we do samples: each plays when its panel shows ---------- */
(function(){
 function play(root,sel,cls,step,done){var li=$$(sel,root);var i=0;li.forEach(function(x){x.classList.remove(cls)});
  (function n(){if(i<li.length){li[i].classList.add(cls);step&&step(i+1,li.length);i++;setTimeout(n,RM?0:420)}else done&&done()})()}
 function run(el){if(!el||el.dataset.p==='1')return;el.dataset.p='1';
  if(el.classList.contains('sv1')){var n=$('#sv1n',el)||el.querySelector('.dv-h b');n.textContent='Mapping';play(el,'.sv1-l li','on',null,function(){var w=el.querySelectorAll('.sv1-l li.warn').length;n.textContent=w+' to check'})}
  if(el.classList.contains('sv2')){var n2=el.querySelector('.dv-h b');play(el,'.sv2-l li','on',function(i,t){n2.textContent=i+' of '+t+' set'})}
  if(el.classList.contains('sv3')){var n3=el.querySelector('.dv-h b'),f=el.querySelector('.sv3-f');f.classList.remove('on');n3.textContent='Running';play(el,'.sv3-l li','on',null,function(){n3.textContent='All passed';f.classList.add('on')})}
  setTimeout(function(){el.dataset.p=''},6000)}
 function scan(){$$('.sv1,.sv2,.sv3').forEach(function(el){var r=el.getBoundingClientRect();if(r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&getComputedStyle(el).visibility!=='hidden')run(el)})}
 addEventListener('scroll',scan,{passive:true});document.addEventListener('click',function(){setTimeout(scan,350)});setInterval(scan,1500);scan();
})();
})();
