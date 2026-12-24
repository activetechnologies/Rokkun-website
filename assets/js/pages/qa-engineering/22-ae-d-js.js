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

/* ===== QA engineering · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}

/* where bugs get caught (refined 21 Dec): pick a bug (hairline list with a sliding rail, the picked row opens); the bug report follows and
   both lanes replay. Today the bug runs to the customer; with us it stops at the stage that catches it */
(function(){var r=$('#ct');if(!r)return;var D=JSON.parse(r.getAttribute('data-ct')),S=JSON.parse(r.getAttribute('data-st')),its=$$('.ct-i',r),bs=its.map(function(i){return $('button',i)}),
  w=$('.ct-iw',r),cg=$('.ct-cg',r),rl=$('.ct-rl>i',r),T=$('.ct-today',r),U=$('.ct-us',r),cur=0,t=0,tt=[];
 function lane(L,k,after){var ns=$$('.ct-n',L);L.classList.remove('hit');$('.ct-fl',L).style.setProperty('--p',(k/4).toFixed(3));$('.ct-bug',L).style.setProperty('--b',(k*25)+'%');
  ns.forEach(function(n,i){n.classList.toggle('past',i<=k);n.classList.toggle('after',!!after&&i>k)})}
 function play(k){tt.forEach(clearTimeout);tt=[];var c=D[k].c;
  if(RM){lane(T,4);lane(U,c,1);T.classList.add('hit');U.classList.add('hit');return}
  lane(T,0);lane(U,0);
  tt.push(setTimeout(function(){lane(T,4);lane(U,c,1)},120));
  tt.push(setTimeout(function(){T.classList.add('hit');U.classList.add('hit')},1050))}
 function put(k){var x=D[k];$('#ctT').textContent=x.n;$('#ctI').textContent=x.i;$('#ctF').textContent=x.f;$('#ctC').textContent=S[x.c];$('#ctX').textContent=x.t}
 function rail(){var li=its[cur];rl.style.setProperty('--t',li.offsetTop+'px');rl.style.setProperty('--h',li.offsetHeight+'px')}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#ctp').setAttribute('aria-labelledby','ctt'+k);setTimeout(rail,20);if(k===cur)return;cur=k;
  if(RM){put(k);play(k);return}clearTimeout(t);w.classList.add('sw');cg.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw');cg.classList.remove('sw');play(k);setTimeout(rail,420)},200)}
 function fit(){var cd=$('.ct-card',r);cd.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,cd.offsetHeight)}put(cur);cd.style.minHeight=h+'px';
  var ol=$('.ct-lf',r),base=1,ex=0;its.forEach(function(it){base+=it.querySelector('button').offsetHeight+1;ex=Math.max(ex,$('.ct-ib>div',it).scrollHeight)});ol.style.minHeight=(base+ex)+'px';rail()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 go(0);lane(T,0);lane(U,0);
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 its.forEach(function(it){$('.ct-ib',it).addEventListener('transitionend',rail)});
 seen($('.ct-card',r),function(){play(cur)},.45);
})();

/* end-to-end testing with Covlant: three joined tabs walk one pull request through, on click or arrow keys only */
(function(){var r=$('#cv');if(!r)return;var bs=$$('.cv-t',r),ds=$$('.cv-d',r),vs=$$('.cv-v',r),cur=0;
 function go(k,focus){cur=k;bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  ds.forEach(function(d,i){d.classList.toggle('on',i===k)});vs.forEach(function(v,i){v.classList.toggle('on',i===k)});
  $('#cvp').setAttribute('aria-labelledby','cvt'+k);if(focus)bs[k].focus();}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 go(0);
 if(!RM)seen($('.cv-card',r),function(){vs[cur].classList.remove('on');void vs[cur].offsetWidth;vs[cur].classList.add('on')},.45);
})();

})();

