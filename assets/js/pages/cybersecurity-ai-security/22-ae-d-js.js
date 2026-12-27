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

/* ===== Cybersecurity and AI security · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
var TK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}

/* how attacks work now: pick a step; the line fills to it and the panel shows before / with AI / what we put in the way.
   A probe travels the line and is stopped at each step's gate (only while on screen) */
(function(){var r=$('#ak');if(!r)return;var D=JSON.parse(r.getAttribute('data-ak')),bs=$$('.ak-s',r),w=$('.ak-iw',r),fl=$('.ak-fl',r),pk=$('.ak-pk',r),cur=0,t=0;
 function put(k){var x=D[k];$('#akB').textContent=x.b;$('#akN').textContent=x.w;$('#akA').textContent=x.a;$('#akW').innerHTML=x.d.map(function(y){return '<li>'+TK+'<span>'+esc(y)+'</span></li>'}).join('')}
 function fit(){w.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,w.offsetHeight)}put(cur);w.style.minHeight=h+'px'}
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.classList.toggle('done',i<k);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#akp').setAttribute('aria-labelledby','akt'+k);fl.style.setProperty('--p',(k/(bs.length-1)).toFixed(3));
  if(k===cur)return;cur=k;if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw')},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);go(0);
 var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(RM||!pk)return;var on=false,raf=0,t0=0,nd=$$('.ak-nd',r);
 /* the probe starts left of the first gate, runs to a gate, is held there, fades; then tries the next gate */
 var seg=0,SEG=2600;
 function tick(ts){if(!on)return;if(!t0)t0=ts;var u=(ts-t0)/SEG;if(u>=1){t0=ts;u=0;seg=(seg+1)%bs.length}
  var g=seg/(bs.length-1),start=Math.max(0,g-.12),p=start+(g-start)*Math.min(1,u/.55);
  pk.style.left=(p*100)+'%';pk.style.opacity=u<.08?u/.08:u>.8?Math.max(0,(1-u)/.2):1;
  nd.forEach(function(n,i){n.classList.toggle('hit',i===seg&&u>.55&&u<.85)});raf=requestAnimationFrame(tick)}
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;t0=0;raf=requestAnimationFrame(tick)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.3}).observe(r);
})();

/* AI red teaming: pick an attack (selectable list with a sliding rail); the conversation follows. The switch shows the reply
   without and with guardrails; the first time the section is seen it flips to "with" once */
(function(){var r=$('#rt');if(!r)return;var D=JSON.parse(r.getAttribute('data-rt')),L=D.L,its=$$('.rt-i',r),bs=its.map(function(i){return $('button',i)}),
  sw=$$('.rt-sw button',r),w=$('.rt-iw',r),rl=$('.rt-rl>i',r),cur=0,t=0,touched=false;
 var FILE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.8h5.5L12.5 5v9.2H4Z"/><path d="M9.5 1.8V5h3"/></svg>';
 function put(k){var x=D.i[k];$('#rtS').textContent=x.s;$('#rtX').textContent=x.x;$('#rtG').textContent=x.g;$('#rtC').textContent=x.c;
  $('#rtA').innerHTML=(x.f?'<span class="rt-file">'+FILE+'<b>'+esc(L.file)+'</b><span>'+esc(L.hidden)+'</span></span>':'')+'<span class="rt-at">'+esc(x.a)+'</span>'}
 function rail(){var b=its[cur],top=b.offsetTop,h=b.offsetHeight;rl.style.setProperty('--t',top+'px');rl.style.setProperty('--h',h+'px')}
 var ta=0;function view(v,quiet){if(String(v)===r.getAttribute('data-v'))return;var a=$('.rt-a',r);if(!quiet&&!RM){a.classList.add('ty');clearTimeout(ta);ta=setTimeout(function(){a.classList.remove('ty')},520)}r.setAttribute('data-v',v);sw.forEach(function(b){var on=+b.getAttribute('data-v')===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')})}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#rtp').setAttribute('aria-labelledby','rtt'+k);setTimeout(rail,20);
  if(k===cur)return;cur=k;view(0,true);if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw');setTimeout(rail,420)},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){touched=true;go(i)})});tabKeys(bs,function(k,f){touched=true;go(k,f)});
 sw.forEach(function(b){b.addEventListener('click',function(){touched=true;view(+b.getAttribute('data-v'))})});
 function fit(){var cv=$('#rtp'),cg=$('.rt-cg',r);cv.style.minHeight=cg.style.minHeight='';var h=0,g=0,v=r.getAttribute('data-v');for(var i=0;i<D.i.length;i++){put(i);['0','1'].forEach(function(z){r.setAttribute('data-v',z);h=Math.max(h,cv.offsetHeight);g=Math.max(g,cg.offsetHeight)})}r.setAttribute('data-v',v);put(cur);cv.style.minHeight=h+'px';cg.style.minHeight=g+'px';var ol=$('.rt-l',r),base=1,ex=0;its.forEach(function(it){base+=it.querySelector('button').offsetHeight+1;ex=Math.max(ex,$('.rt-ib>div',it).scrollHeight)});ol.style.minHeight=(base+ex)+'px';rail()}
 go(0);var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 its.forEach(function(it){$('.rt-ib',it).addEventListener('transitionend',rail)});
 seen($('.rt-card',r),function(){if(RM)return;setTimeout(function(){if(!touched)view(1)},2600)},.5);
})();

/* AI governance and assurance: startups / enterprises switch; the trust score sample fills when seen */
(function(){var r=$('#tm');if(!r)return;var bs=$$('.tm-sw button',r),ps=$$('.tm-p',r);
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;ps[i].hidden=!on;ps[i].classList.toggle('on',on);if(on&&!RM){ps[i].classList.remove('in');void ps[i].offsetWidth;ps[i].classList.add('in')}});if(focus)bs[k].focus()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 if(RM)r.classList.add('in');else seen($('.tm-sm',r),function(){r.classList.add('in')},.4);
})();

/* exposure management: the funnel narrows when seen */
(function(){var r=$('#tw');if(!r)return;if(RM)r.classList.add('in');else seen($('.tw-sm',r),function(){r.classList.add('in')},.4)})();

})();

/* Technologies section, shared component (20 Dec 2026). Desktop. */
/* 4b · technologies filter: a radio group (click, arrow keys) that marks open source or commercial tools */
(function(){var t=document.getElementById('tch');if(!t)return;var bs=[].slice.call(t.querySelectorAll('.tch-f button'));
function set(i,f){bs.forEach(function(b,j){var on=j===i;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});t.setAttribute('data-f',bs[i].getAttribute('data-f'));if(f)bs[i].focus()}
bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)});b.addEventListener('keydown',function(e){var k=e.key,n=null;
if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%bs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+bs.length)%bs.length;else if(k==='Home')n=0;else if(k==='End')n=bs.length-1;
if(n!==null){e.preventDefault();set(n,true)}})})})();
/* technologies round 3: sliding filter pill, area index that follows the scroll, chips that fade in per area */
(function(){var t=document.getElementById('tch');if(!t)return;var RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var f=t.querySelector('.tch-f'),fi=t.querySelector('.tch-fi'),bs=[].slice.call(f.querySelectorAll('button'));
 function pill(){var b=f.querySelector('button[aria-checked=true]');if(!b)return;fi.style.width=b.offsetWidth+'px';fi.style.transform='translateX('+(b.offsetLeft-4)+'px)'}
 new MutationObserver(pill).observe(t,{attributes:true,attributeFilter:['data-f']});addEventListener('resize',pill);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pill);pill();
 var rows=[].slice.call(t.querySelectorAll('.tch-r'));
 if(!RMq&&'IntersectionObserver' in window){t.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
  rows.forEach(function(r){if(r.getBoundingClientRect().top<innerHeight)r.classList.add('in');else io.observe(r)})}
 var ix=t.querySelector('.tch-ix'),rl=t.querySelector('.tch-rl'),as=[].slice.call(ix.querySelectorAll('a')),cur=-1;
 function mark(k){if(k===cur)return;cur=k;as.forEach(function(a,i){a.classList.toggle('on',i===k);if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  var a=as[k];rl.style.height=a.offsetHeight+'px';rl.style.transform='translateY('+a.offsetTop+'px)'}
 var lock=0;function spy(){if(Date.now()<lock)return;var y=200,k=0;rows.forEach(function(r,i){if(r.getBoundingClientRect().top<y)k=i});var L=rows.length-1;if(k<L&&rows[L].getBoundingClientRect().bottom<innerHeight-40)k=L;mark(k)}
 var tk=0;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;spy()})}},{passive:true});spy();
 as.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();var r=rows[i];var y=r.getBoundingClientRect().top+scrollY-168;lock=Date.now()+1200;scrollTo({top:y,behavior:RMq?'auto':'smooth'});mark(i)})});
})();
