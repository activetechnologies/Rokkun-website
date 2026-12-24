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

/* ===== Forward deployment engineering · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}

/* every customer is different: pick a customer; the layers around the product refill, the product pulses 'unchanged', the go-live list ticks */
(function(){var r=$('#fx');if(!r)return;var D=JSON.parse(r.getAttribute('data-fx')),K=JSON.parse(r.getAttribute('data-kinds')),its=$$('.fx-i',r),bs=its.map(function(i){return $('button',i)}),
  card=$('.fx-card',r),rl=$('.fx-rl>i',r),rows=$$('.fx-r',r),cks=$$('.fx-ck li span',r),core=$('.fx-core',r),cur=0,t=0;
 function put(k){var x=D[k];$('#fxN').textContent=x.n;$('#fxI').textContent=x.i;
  rows.forEach(function(row,j){$('.fx-v',row).textContent=x.r[j][0];var tg=$('.fx-tg',row);tg.className='fx-tg k-'+x.r[j][1];$('span',tg).textContent=K[x.r[j][1]];
   var ic=$('.fx-tg.k-'+x.r[j][1]+' svg',r.__ic||(r.__ic=r.cloneNode(true)));if(ic&&ic!==$('svg',tg))tg.replaceChild(ic.cloneNode(true),$('svg',tg))});
  cks.forEach(function(c,j){c.textContent=x.d[j]})}
 function rail(){var b=bs[cur];rl.style.setProperty('--t',b.parentNode.offsetTop+'px');rl.style.setProperty('--h',b.offsetHeight+'px')}
 function pulse(){core.classList.remove('pl');void core.offsetWidth;core.classList.add('pl')}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#fxp').setAttribute('aria-labelledby','fxt'+k);if(k===cur)return;cur=k;rail();
  if(RM){put(k);return}clearTimeout(t);card.classList.add('sw');card.classList.remove('go');
  t=setTimeout(function(){put(k);card.classList.remove('sw');pulse();void card.offsetWidth;card.classList.add('go')},220)}
 function fit(){card.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,card.offsetHeight)}put(cur);card.style.minHeight=h+'px';rail()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(RM)card.classList.add('go');else{card.classList.add('sw');seen(card,function(){card.classList.remove('sw');pulse();card.classList.add('go')},.4)}
})();

/* customer requests, sorted: once in view, each request leaves the inbox for its bin (one a second); pick any card to read what we did */
(function(){var r=$('#lp');if(!r)return;var D=JSON.parse(r.getAttribute('data-lp')),cs=$$('.rq-c',r),inb=$('#lpIn'),did=$('.rq-did',r),cur=0,n=0,tm=0,auto=!RM,t2=0;
 function bin(k){return $('.rq-bin[data-col="'+D[k].k+'"]',r)}
 function show(k){cur=k;cs.forEach(function(c,i){c.setAttribute('aria-pressed',i===k?'true':'false')});
  var x=D[k];clearTimeout(t2);did.classList.add('sw');t2=setTimeout(function(){$('#lpCu').textContent=x.c+' · '+x.i;$('#lpTg').textContent=x.t;$('#lpAsk').textContent='“'+x.a+'”';$('#lpDid').textContent=x.d;did.classList.remove('sw')},RM?0:200)}
 function move(k,anim){var c=cs[k],b=bin(k),dz=$('.rq-drop',b);if(c.parentNode===dz)return;
  if(!anim){dz.appendChild(c);return}
  var a=c.getBoundingClientRect();dz.appendChild(c);var z=c.getBoundingClientRect();
  c.classList.remove('fly');c.style.transform='translate('+(a.left-z.left)+'px,'+(a.top-z.top)+'px)';void c.offsetWidth;c.classList.add('fly');c.style.transform='';
  $$('.rq-bin',r).forEach(function(x){x.classList.toggle('hit',x===b)});setTimeout(function(){b.classList.remove('hit')},900)}
 function step(){if(!auto||n>=cs.length)return;move(n,true);show(n);n++;if(n<cs.length)tm=setTimeout(step,1400);else setTimeout(function(){r.classList.add('done')},700)}
 function all(){auto=false;clearTimeout(tm);for(var i=0;i<cs.length;i++)move(i,false);n=cs.length;r.classList.add('done')}
 cs.forEach(function(c,i){c.addEventListener('click',function(){all();show(i)})});
 if(RM){all();show(0);return}
 seen($('.rq-board',r),function(){tm=setTimeout(step,500)},.45);
})();

})();

