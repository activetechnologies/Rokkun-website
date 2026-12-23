/* Rokkun phone and tablet · page 2 · interactions. Engine shared with page 1 (m4.js); page parts below it. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ARW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
function onView(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}})},{threshold:th||.25});io.observe(el)}
function buzz(n){if(navigator.vibrate&&!RM)try{navigator.vibrate(n)}catch(e){}}

/* ================= shared engine (same as page 1) ================= */
var hx=$('#top');(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){requestAnimationFrame(function(){hx.classList.add('run')})});
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(function(el){if(RM)el.classList.add('in');else rio.observe(el)});
function fitH(box,items){addEventListener('fitH',function(){m()});function m(){var h=0;items.forEach(function(it){var s=it.style;s.position='relative';s.visibility='hidden';s.height='auto';s.minHeight='0';h=Math.max(h,it.offsetHeight);s.position='';s.visibility='';s.height='';s.minHeight=''});box.style.setProperty('--h',h+'px')}m();addEventListener('resize',m);document.fonts&&document.fonts.ready.then(m)}
var VH=innerHeight;function setVH(){VH=innerHeight;document.documentElement.style.setProperty('--vh',VH+'px')}setVH();addEventListener('resize',setVH);
var CL=function(v){return v<0?0:v>1?1:v};
var JOBS=[];function job(el,fn){if(!el)return;var j={el:el,fn:fn,on:true};JOBS.push(j);new IntersectionObserver(function(es){j.on=es[0].isIntersecting},{rootMargin:'40% 0px 40% 0px'}).observe(el)}
var tick=false;function frame(){tick=false;for(var k=0;k<JOBS.length;k++){var j=JOBS[k];if(j.on)j.fn(j.el.getBoundingClientRect())}}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
function pr(r,a,b){return CL((a*VH-r.top)/((a-b)*VH))}
$$('.kt').forEach(function(h){var i=0;h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="wd"><span style="--wi:'+(i++)+'">'+w+'</span></span>'}).join(' ');h.setAttribute('aria-label',h.textContent)});
var kio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');kio.unobserve(e.target)}})},{threshold:.4});
$$('.kt').forEach(function(h){if(RM)h.classList.add('in');else kio.observe(h)});
$$('[data-od]').forEach(function(b){var t=b.textContent,di=0;b.setAttribute('role','img');b.setAttribute('aria-label',t);b.innerHTML='<span class="od" aria-hidden="true">'+t.split('').map(function(c){if(/[0-9]/.test(c)){var col='';for(var d=0;d<=9;d++)col+='<i>'+d+'</i>';return '<span class="dg" style="--di:'+(di++)+'"><span data-v="'+c+'">'+col+'</span></span>'}return c===' '?'&nbsp;':c}).join('')+'</span>';
 onView(b,function(){$$('.dg>span',b).forEach(function(s){s.style.setProperty('--n',s.dataset.v)})},.6)});
job(hx,function(r){hx.style.setProperty('--hy',CL(-r.top/(r.height*.8)).toFixed(3))});
(function(){var nx=$('#contact');if(!nx)return;job(nx,function(r){nx.style.setProperty('--sp',pr(r,1,.3).toFixed(3))})})();
(function(){var ly=scrollY,lt=performance.now(),to;addEventListener('scroll',function(){var t=performance.now(),v=Math.abs(scrollY-ly)/Math.max(1,t-lt);ly=scrollY;lt=t;if(v>2.2){document.documentElement.classList.add('fast');clearTimeout(to);to=setTimeout(function(){document.documentElement.classList.remove('fast')},300)}},{passive:true})})();

/* sheet */
var sh=$('#sh'),shp=$('.sh-p',sh),last=null;
function openSheet(title,html,opener){$('#sht').textContent=title;$('#shc').innerHTML=html;$('#shc').scrollTop=0;last=opener||document.activeElement;sh.classList.add('on');document.documentElement.style.overflow='hidden';setTimeout(function(){shp.focus()},50)}
function closeSheet(){sh.classList.remove('on');shp.style.removeProperty('--dy');document.documentElement.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true})}
$$('[data-x]',sh).forEach(function(b){b.addEventListener('click',closeSheet)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('on'))closeSheet()});
(function(){var y0=null,dy=0,last=0,lt=0;function st(e){if(!e.target.closest('.sh-g,.sh-h')&&$('#shc').scrollTop>0)return;if(!e.target.closest('.sh-g,.sh-h')&&!e.target.closest('.sh-c'))return;y0=e.touches[0].clientY;lt=performance.now();last=y0;shp.classList.add('drag')}
 shp.addEventListener('touchstart',st,{passive:true});
 shp.addEventListener('touchmove',function(e){if(y0===null)return;var y=e.touches[0].clientY,d=y-y0;if(d<0)d=-Math.pow(-d,.7);if(d>0&&$('#shc').scrollTop>0){y0=null;shp.classList.remove('drag');return}dy=d;last=y;lt=performance.now();shp.style.setProperty('--dy',dy+'px');sh.querySelector('.sh-bd').style.opacity=CL(1-dy/400)},{passive:true});
 shp.addEventListener('touchend',function(e){if(y0===null)return;var v=(e.changedTouches[0].clientY-last)/Math.max(1,performance.now()-lt);y0=null;shp.classList.remove('drag');sh.querySelector('.sh-bd').style.opacity='';if(dy>120||(dy>16&&v>.45))closeSheet();else shp.style.removeProperty('--dy');dy=0})})();

/* swipe track */
function track(el,onActive){if(!el)return;var cs=$$(':scope>article',el),ctl=$('.tc[data-t="'+el.id+'"]'),of=ctl&&$('.of',ctl),ds=ctl?$$('.dsh i',ctl):[],cur=-1;
 function upd(){var x0=el.getBoundingClientRect().left+parseFloat(getComputedStyle(el).paddingLeft),best=0,bd=1e9;cs.forEach(function(c,k){var d=(c.getBoundingClientRect().left-x0)/c.offsetWidth;if(Math.abs(d)<bd){bd=Math.abs(d);best=k}c.style.setProperty('--d',Math.min(1,Math.abs(d)).toFixed(3))});
  if(el.scrollLeft+el.clientWidth>=el.scrollWidth-4)best=cs.length-1;if(best!==cur){cur=best;if(of)of.textContent=(best+1)+' of '+cs.length;ds.forEach(function(d,k){d.classList.toggle('on',k===best)});onActive&&onActive(best,cs[best])}}
 el.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);
 function go(k){k=Math.max(0,Math.min(cs.length-1,k));el.scrollTo({left:cs[k].offsetLeft-parseFloat(getComputedStyle(el).paddingLeft),behavior:RM?'auto':'smooth'})}
 if(ctl)$$('[data-d]',ctl).forEach(function(b){b.addEventListener('click',function(){go(cur+(+b.dataset.d))})});
 ds.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
 upd();return{get cur(){return cur},go:go}}

/* folder deck (What we do) */
function deck(el,onActive){if(!el)return;var cs=$$(':scope>article',el),N=cs.length,ctl=$('.tc[data-t="'+el.id+'"]'),of=ctl&&$('.of',ctl),ds=ctl?$$('.dsh i',ctl):[],ord=cs.map(function(_,k){return k}),W=function(){return el.clientWidth};
 fitH(el,cs);
 function pos(r){return 'translate3d(0,'+(r*10)+'px,0) scale('+(1-r*.045).toFixed(3)+',1)'}
 function lay(){ord.forEach(function(k,r){var c=cs[k];c.style.zIndex=N-r;c.dataset.r=r;c.style.transform=pos(r);c.style.removeProperty('--rv');var b=$('.oc2-b',c);if(b)b.inert=r>0;c.setAttribute('aria-current',r?'false':'true')});
  var f=ord[0];if(of)of.textContent=(f+1)+' of '+N;ds.forEach(function(d,k){d.classList.toggle('on',k===f)});onActive&&onActive(f)}
 function cyc(k){ord=[];for(var i=0;i<N;i++)ord.push((k+i)%N)}
 function go(k){k=(k+N)%N;if(k===ord[0])return;cyc(k);var f=cs[k];f.classList.remove('swap');f.offsetWidth;f.classList.add('swap');lay();buzz(5)}
 $$('.fold',el).forEach(function(b,k){b.addEventListener('click',function(e){if(moved){e.preventDefault();return}go(k)})});
 if(ctl)$$('[data-d]',ctl).forEach(function(b){b.addEventListener('click',function(){go(ord[0]+(+b.dataset.d))})});
 ds.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
 var sx=0,sy=0,dx=0,lock=0,st=0,moved=false,act=null;
 el.addEventListener('pointerdown',function(e){var c=e.target.closest('.oc2');if(!c||c!==cs[ord[0]]||e.target.closest('a'))return;act=c;sx=e.clientX;sy=e.clientY;dx=0;lock=0;moved=false;st=performance.now()});
 addEventListener('pointermove',function(e){if(!act)return;var x=e.clientX-sx,y=e.clientY-sy;if(!lock){if(Math.abs(x)<8&&Math.abs(y)<8)return;lock=Math.abs(x)>Math.abs(y)?1:2;if(lock===1){moved=true;act.classList.add('drag')}}
  if(lock!==1)return;dx=x;act.style.transform='translate3d('+(dx*.25).toFixed(1)+'px,0,0)'},{passive:true});
 function up(){if(!act)return;var c=act;act=null;if(lock!==1){c.classList.remove('drag');return}var v=dx/Math.max(1,performance.now()-st),th=W()*.18;
  c.classList.remove('drag');if(dx<-th||v<-.45)go(ord[1]);else if(dx>th||v>.45)go(ord[N-1]);else lay();
  setTimeout(function(){moved=false},50)}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
 el.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(ord[1])}else if(e.key==='ArrowLeft'){go(ord[N-1])}});
 lay();return{get cur(){return ord[0]}}}

/* collapsible rows */
$$('.xp').forEach(function(x){var b=$('button',x);b.addEventListener('click',function(){var on=!x.classList.contains('on');x.classList.toggle('on',on);b.setAttribute('aria-expanded',on)})});

/* FAQ accordion: one open at a time, all closed at first (as page 1) */
(function(){var fa=$$('.fa');if(!fa.length)return;function open(a,scroll){fa.forEach(function(x){var on=x===a&&!x.classList.contains('on');x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on)});
  if(scroll&&a.classList.contains('on'))setTimeout(function(){var b=a.getBoundingClientRect();if(b.top<80||b.top>VH*.6)scrollBy({top:b.top-96,behavior:RM?'auto':'smooth'})},360)}
 fa.forEach(function(a){$('button',a).addEventListener('click',function(){open(a,true);if(a.classList.contains('on'))history.replaceState(null,'','#'+a.id)})});
 var h=location.hash.match(/^#faq-(\d)$/),a=h&&$('#faq-'+h[1]);if(a)setTimeout(function(){open(a,false);a.scrollIntoView()},300)})();

/* receipt prints as you scroll (Why Rokkun) */
(function(){var r=$('#rcp');if(!r)return;var cl=$('.rcp-clip',r),it=$$('.rcp-i li,.trk-g>div',r),cur=RM?1:0,tg=0,run=false;
 function set(v){cl.style.setProperty('--pp',v.toFixed(4));$('.rcp-p',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-z',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-t b',r).style.setProperty('--pp',CL((v-.85)/.15).toFixed(3));
  var H=cl.offsetHeight,cr=cl.getBoundingClientRect().top;it.forEach(function(li){var ot=li.getBoundingClientRect().top-cr,p=CL(((v*H)-ot-li.offsetHeight*.2)/(li.offsetHeight*.8));li.style.setProperty('--on',p.toFixed(3))})}
 if(RM){set(1);return}
 function tgt(){var b=r.getBoundingClientRect();return CL((VH*.9-b.top)/(b.height*.95))}
 function loop(){var d=tg-cur;if(Math.abs(d)>.001){cur+=d*.12;set(cur);requestAnimationFrame(loop)}else{cur=tg;set(cur);run=false}}
 job(r,function(){tg=tgt();if(!run){run=true;requestAnimationFrame(loop)}});set(0)})();
(function(){var o=$('#rokkun');if(!o)return;job(o,function(rc){o.style.setProperty('--sp',pr(rc,1,0).toFixed(3))})})();

/* dock + chapters */
(function(){var dk=$('#dk');if(!dk)return;var secs=$$('main [data-ch]').filter(function(s){return s.id!=='top'&&s.id!=='contact'}),n=$('#dkn'),l=$('#dkl'),rg=$('.rg',dk),cur=-1,heroOut=false,endIn=false;
 function show(){var on=heroOut&&!endIn&&!sh.classList.contains('on');dk.classList.toggle('on',on);dk.setAttribute('aria-hidden',!on);$$('button,a',dk).forEach(function(e){e.tabIndex=on?0:-1})}
 new IntersectionObserver(function(es){heroOut=!es[0].isIntersecting;show()},{threshold:.05,rootMargin:'-60% 0px 0px 0px'}).observe($('#top'));
 new IntersectionObserver(function(es){endIn=es[0].isIntersecting;show()},{threshold:.15}).observe($('#contact'));
 function upd(){var y=innerHeight*.4,k=0;secs.forEach(function(s,j){if(s.getBoundingClientRect().top<y)k=j});var s=secs[k],r=s.getBoundingClientRect(),p=CL((y-r.top)/r.height);rg.style.setProperty('--p',p.toFixed(3));if(k!==cur){cur=k;n.textContent=k+1;l.textContent=s.dataset.ch;dk.classList.add('wide');clearTimeout(dk._w);dk._w=setTimeout(function(){dk.classList.remove('wide')},1900)}}
 addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});upd();
 $('#dkc').addEventListener('click',function(){var h='<ul class="chs">'+secs.map(function(s,j){return '<li'+(j===cur?' class="on"':'')+'><button type="button" data-go="'+s.id+'"><small>'+(j+1)+'</small>'+s.dataset.ch+'<i>'+ARW+'</i></button></li>'}).join('')+'</ul>';openSheet('Chapters',h,$('#dkc'));
  $$('[data-go]',sh).forEach(function(b){b.addEventListener('click',function(){var id=b.dataset.go;closeSheet();setTimeout(function(){document.getElementById(id).scrollIntoView({behavior:RM?'auto':'smooth'})},RM?0:250)})})});
 new MutationObserver(show).observe(sh,{attributes:true,attributeFilter:['class']})})();
(function(){var f=$('footer');if(!f)return;var de=document.documentElement,on=false;job(f,function(r){var v=r.top<VH-40;if(v!==on){on=v;de.classList.toggle('foot',v)}})})();
$$('footer .ga-col h4').forEach(function(h){h.setAttribute('aria-expanded','false');function t(){var c=h.parentNode,on=!c.classList.contains('open');c.classList.toggle('open',on);h.setAttribute('aria-expanded',on)}h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});

/* ================= Product and software engineering page parts ================= */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function q(s,r){return (r||document).querySelector(s)}
function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function seen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.25}).observe(el)}

/* hero sample (tablet): prototype versus release candidate, alternating until tapped */
(function(){var h=q('#aeh');if(!h)return;var bs=qa('.aeh-seg button',h),vs=qa('.aeh-v',h),st=q('.aeh-st',h),S=JSON.parse(st.dataset.s),cur=1,t=null,user=false;
 function set(k,anim){cur=k;bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false')});
  vs.forEach(function(v){var tx=JSON.parse(v.dataset.v)[k],ok=JSON.parse(v.dataset.ok)[k],sp=v.querySelector('span');
   function put(){sp.textContent=tx;v.classList.toggle('ok',ok);v.classList.toggle('no',!ok);v.classList.remove('sw')}
   if(anim&&!RM){v.classList.add('sw');setTimeout(put,200)}else put()});
  st.querySelector('span').textContent=S[k];st.classList.toggle('ok',k===1)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){user=true;clearInterval(t);set(i,true)})});
 set(0,false);
 if(!RM&&h.offsetParent)seen(h,function(){clearInterval(t);if(!user){setTimeout(function(){if(!user)set(1,true)},900);t=setInterval(function(){if(!user)set(cur?0:1,true)},4200)}},function(){clearInterval(t)});
 else set(1,false);
})();

/* what we do: the shared deck from the engine */
(function(){var o=q('#otr');if(o&&typeof deck==='function')deck(o,function(){})})();

/* AI capabilities: accordion rows, all closed at first; one open at a time */
(function(){var rows=qa('.cpm');rows.forEach(function(r){var b=q('.cpm-h',r);b.addEventListener('click',function(){var on=!r.classList.contains('on');
 rows.forEach(function(x){x.classList.remove('on');q('.cpm-h',x).setAttribute('aria-expanded','false')});
 if(on){r.classList.add('on');b.setAttribute('aria-expanded','true')}})})})();

/* before release: the switch picks an input; the card replays top to bottom */
(function(){var e=q('#evm');if(!e)return;var bs=qa('.evm-seg button',e),cs=qa('.evm-c',e);
 function set(k){bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false')});
  cs.forEach(function(c,i){c.hidden=i!==k;c.classList.toggle('on',i===k);c.classList.remove('play')});
  if(!RM){void cs[k].offsetWidth;cs[k].classList.add('play')}}
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});
})();

/* next step: a stream of tokens; cited tokens light up and link down to their source */
(function(){var c=q('#aecC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,rows=[];
 function seed(){rows=[];var gap=24,n=Math.ceil(H/gap)+1;for(var r=0;r<n;r++){var toks=[],px=-Math.random()*120;
  while(px<W+200){var w=8+Math.random()*36;toks.push({x:px,w:w,c:Math.random()<.07});px+=w+7+Math.random()*8}
  rows.push({y:r*gap+6,s:(r%2?.14:.09)+Math.random()*.05,t:toks})}}
 function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
 function frame(t){x.clearRect(0,0,W,H);
  rows.forEach(function(row){var off=(t*row.s/16)%(W+200);row.t.forEach(function(k){var px=((k.x+off)%(W+200))-100;rr(px,row.y,k.w,5,2.5);
   if(k.c){x.fillStyle='rgba(56,106,248,.45)';x.fill();x.beginPath();x.arc(px+k.w/2,row.y+13,1.8,0,6.3);x.fillStyle='rgba(242,200,148,.9)';x.fill()}
   else{x.fillStyle='rgba(23,44,80,.06)';x.fill()}})})}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(0)}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();if(!RM)seen(c,function(){if(!on){on=true;raf=requestAnimationFrame(loop)}},function(){on=false;cancelAnimationFrame(raf)});
})();
})();





/* case studies (phone): tabs over one display card */
(function(){var w=document.getElementById('csmx');if(!w)return;var bs=[].slice.call(w.querySelectorAll('.csm-ch button')),cs=[].slice.call(w.querySelectorAll('.csm-c'));
function set(i,f){bs.forEach(function(b,j){var on=j===i;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;cs[j].hidden=!on});if(f)bs[i].focus()}
bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)});b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=(i+1)%bs.length;else if(e.key==='ArrowLeft')n=(i-1+bs.length)%bs.length;if(n!==null){e.preventDefault();set(n,true)}})})})();

/* gap after the demo: stacking cards rise and stack as you scroll */
(function(){var st=$('#stk');if(!st)return;var cs=$$(':scope>article',st),N=cs.length,TOP=88;
 cs.forEach(function(c){$$('.qi path,.qi rect,.qi circle',c).forEach(function(p){try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}});onView(c,function(){c.classList.add('in')},.5)});
 $$('.sc-f[data-ok]',st).forEach(function(a){a.addEventListener('click',function(){var t=$$('#offer button.fold')[+a.dataset.ok];if(t)setTimeout(function(){t.click()},400)})});
 if(RM)return;
 job(st,function(){for(var i=0;i<N-1;i++){var depth=0;for(var j=i+1;j<N;j++){var t=cs[j].getBoundingClientRect().top,stick=TOP+j*14;depth+=CL((VH*.85-t)/(VH*.85-stick))}cs[i].style.setProperty('--s',(1-depth*.05).toFixed(4));cs[i].style.setProperty('--dk',(depth*.04).toFixed(3))}})})();

/* ===== Product and software engineering · phone and tablet behaviour (runs inside the phone engine: $, $$, openSheet) ===== */
/* what we build: a tile opens the shared bottom sheet with what we build, where AI helps, an example and next / previous parts */
(function(){var g=document.getElementById('pmg');if(!g||typeof openSheet!=='function')return;
 var D=JSON.parse(g.getAttribute('data-pm')),L=JSON.parse(g.getAttribute('data-l')),op=null;
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 var AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',AL='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>';
 function body(k){var x=D[k],h='<div class="pmsh"><p class="pmsh-l">'+esc(x.l)+'</p>'+
  '<div class="pmsh-r"><p class="pmsh-k">'+esc(L.build)+'</p><p>'+esc(x.b)+'</p></div>'+
  '<div class="pmsh-r"><p class="pmsh-k">'+esc(L.ai)+'</p><p>'+esc(x.a)+'</p></div>'+
  '';
  if(x.h)h+='<a class="tl" href="'+esc(x.h)+'"><span>'+esc(x.t)+'</span>'+AR+'</a>';
  h+='<div class="tsh-nx">';if(k>0)h+='<button type="button" data-go="'+(k-1)+'">'+AL+'<span><small>Previous</small>'+esc(D[k-1].n)+'</span></button>';
  if(k<D.length-1)h+='<button type="button" class="nx" data-go="'+(k+1)+'"><span><small>Next</small>'+esc(D[k+1].n)+'</span>'+AR+'</button>';return h+'</div></div>'}
 function open(k,opener){openSheet(D[k].n,body(k),opener||op);op=opener||op;var c=document.getElementById('shc');
  [].slice.call(c.querySelectorAll('[data-go]')).forEach(function(b){b.addEventListener('click',function(){open(+b.getAttribute('data-go'))})});
  [].slice.call(c.querySelectorAll('a.tl')).forEach(function(a){a.addEventListener('click',function(){var x=document.querySelector('#sh [data-x]');if(x)x.click()})})}
 [].slice.call(g.querySelectorAll('.pmg-b')).forEach(function(b){b.addEventListener('click',function(){op=b;open(+b.getAttribute('data-k'),b)})});
})();

/* What we build · product window (generated by pw_build.py) */
(function(){var R=document.getElementById('pwr');if(!R)return;var PARTS=JSON.parse(R.dataset.pm);
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
/* one loop per fragment: reset, step through its list, then show the 'after' state */
function cycle(fx){fx.classList.remove('pqgo','pqrun');var st=$$('.fc-st li,.fx-tst li,.fx-sec li',fx);st.forEach(function(l){l.classList.remove('pqd')});
 if(RM){fx.classList.add('pqgo');st.forEach(function(l){l.classList.add('pqd')});return}
 void fx.offsetWidth;fx.classList.add('pqrun');st.forEach(function(l,i){setTimeout(function(){l.classList.add('pqd')},300+i*380)});
 setTimeout(function(){fx.classList.add('pqgo')},Math.max(1700,300+st.length*380+200))}
function live(fx){var s=fx.closest('.pw-sc,.pwm-sc');return fx.offsetParent!==null&&(!s||s.classList.contains('on'))}
setInterval(function(){$$('.fx').forEach(function(fx){if(live(fx))cycle(fx)})},5200);
$$('.fx').forEach(function(fx){if(live(fx))cycle(fx)});
/* api log scrolls */
setInterval(function(){$$('.fa-l').forEach(function(l){if(RM)return;var p=l.firstElementChild;p.style.transition='margin .5s cubic-bezier(.22,1,.36,1),opacity .4s';p.style.marginTop='-29px';p.style.opacity='0';
 setTimeout(function(){p.style.transition='none';p.style.marginTop='';p.style.opacity='';l.appendChild(p)},520)})},1300);
/* real-time: the driver moves along the route */
$$('.fx-rt').forEach(function(fx){var sv=$('.fr-map',fx),pa=$('.pqrd',fx),car=$('.fr-car',fx),L=pa.getTotalLength(),t0=performance.now();
 function step(now){var k=((now-t0)/9000)%1,p=pa.getPointAtLength(k*L*.92),m=sv.getScreenCTM(),o=fx.getBoundingClientRect();
  if(m){var x=p.x*m.a+m.e-o.left,y=p.y*m.d+m.f-o.top;var sc=fx.getBoundingClientRect().width/fx.offsetWidth||1;car.style.transform='translate('+x/sc+'px,'+y/sc+'px)'}
  if(!RM)requestAnimationFrame(step)}requestAnimationFrame(step)});
/* phone: the window as an app. Tab bar picks the layer, the switcher picks the part */
(function(){var w=$('.pwm-w');if(!w)return;var tb=$$('.pwm-t',w),sg=$$('.pwm-sg',w),ps=$$('.pwm-p',w),sc=$$('.pwm-sc',w),tx=$('.pwm-tx',w),cur=0,tm=0;
 function put(k){var x=PARTS[k];$('#mL').textContent=x.l;$('#mN').textContent=x.n;$('#mB').textContent=x.b;$('#mA').textContent=x.a;var lk=$('#mK');lk.hidden=!x.h;if(x.h)(lk.querySelector('span').textContent=x.t,lk.querySelector('a').setAttribute('href',x.h))}
 function pick(k){var l=Math.floor(k/3);tb.forEach(function(b,i){b.classList.toggle('on',i===l);b.setAttribute('aria-pressed',i===l)});sg.forEach(function(g,i){g.classList.toggle('on',i===l)});
  ps.forEach(function(b){var on=+b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});sc.forEach(function(s,i){s.classList.toggle('on',i===k)});
  if(k===cur)return;cur=k;cycle($('.fx',sc[k]));if(RM){put(k);return}clearTimeout(tm);tx.classList.add('pqsw');tm=setTimeout(function(){put(k);tx.classList.remove('pqsw')},180)}
 tb.forEach(function(b,i){b.addEventListener('click',function(){pick(i*3)})});
 var nx=$('#mX'),nn=$('#mXn');function nxt(){var k=(cur+1)%12;nn.textContent=PARTS[k].n}
 nx.addEventListener('click',function(){pick((cur+1)%12);nxt()});
 var st=$('.pwm-st',w),x0=null,y0=0;st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 st.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){pick((cur+(dx<0?1:11))%12);nxt()}},{passive:true});
 tb.forEach(function(b){b.addEventListener('click',nxt)});ps.forEach(function(b){b.addEventListener('click',nxt)});ps.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.k)})});
 function fit(){tx.style.minHeight='';var h=0;PARTS.forEach(function(x,i){put(i);h=Math.max(h,tx.offsetHeight)});put(cur);tx.style.minHeight=h+'px'}
 if(document.fonts)document.fonts.ready.then(fit);fit();addEventListener('resize',fit)})();
/* A: product window */
var aB=$$('.pw-i'),sc=$$('.pw-sc'),tx=$('.pw-tx'),cur=0,t=0;
function pick(k,f){var gl=aB[k].dataset.l;document.querySelectorAll('.pw-gr').forEach(function(g){g.classList.toggle('on',g.dataset.l===gl)});aB.forEach(function(b,i){b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)});sc.forEach(function(s,i){s.classList.toggle('on',i===k)});if(f)aB[k].focus();
 if(k===cur)return;cur=k;var x=PARTS[k];cycle($('.fx',sc[k]));clearTimeout(t);tx.classList.add('pqsw');
 t=setTimeout(function(){$('#aL').textContent=x.l;$('#aN').textContent=x.n;$('#aB').textContent=x.b;$('#aA').textContent=x.a;var lk=$('#aK');lk.hidden=!x.h;if(x.h)(lk.querySelector('span').textContent=x.t,lk.querySelector('a').setAttribute('href',x.h));tx.classList.remove('pqsw')},180)}
aB.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var n={ArrowDown:1,ArrowUp:-1}[e.key];if(!n)return;e.preventDefault();pick((i+n+aB.length)%aB.length,true)})});
/* keep the text area at its tallest so nothing below jumps */
function fit(){tx.style.minHeight='';var h=0,keep=cur;PARTS.forEach(function(x){$('#aB').textContent=x.b;$('#aA').textContent=x.a;h=Math.max(h,tx.offsetHeight)});var x=PARTS[keep];$('#aB').textContent=x.b;$('#aA').textContent=x.a;tx.style.minHeight=h+'px'}
if(document.fonts)document.fonts.ready.then(fit);fit();addEventListener('resize',fit);
})();

/* Design and UX: drag the handle (or use arrow keys) to wipe the screen from wireframe to shipped.
   On first view it sweeps once by itself; any touch stops that. */
(function(){var W=document.getElementById('dsnW');if(!W)return;var st=W.querySelector('.dsn-st'),ph=W.querySelector('.dsn-ph'),hd=W.querySelector('.dsn-hd'),
 RM=matchMedia('(prefers-reduced-motion: reduce)').matches,p=30,user=false,raf=0;
 function fit(){var k=Math.min(1,(st.clientWidth-28)/316);ph.style.transform=k<1?'scale('+k+')':'';st.style.height=k<1?Math.round(520*k+40)+'px':''}
 function set(v){p=Math.max(0,Math.min(100,v));var r=ph.getBoundingClientRect(),s=st.getBoundingClientRect(),k=r.width/ph.offsetWidth||1,x=r.left-s.left+r.width*p/100;hd.style.setProperty('--hx',x+'px');
  ph.style.setProperty('--x',(ph.offsetWidth*p/100)+'px');
  hd.setAttribute('aria-valuenow',Math.round(p));hd.setAttribute('aria-valuetext',p<15?'Shipped screen':p>85?'Wireframe':'Part wireframe, part shipped')}
 function at(e){var r=ph.getBoundingClientRect();return (e.clientX-r.left)/r.width*100}
 var drag=false;
 hd.addEventListener('pointerdown',function(e){user=true;cancelAnimationFrame(raf);drag=true;hd.classList.add('drag');hd.setPointerCapture(e.pointerId);e.preventDefault()});
 hd.addEventListener('pointermove',function(e){if(drag)set(at(e))});
 function up(){drag=false;hd.classList.remove('drag')}hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up);
 st.addEventListener('click',function(e){if(e.target.closest('.dsn-hd'))return;user=true;cancelAnimationFrame(raf);set(at(e))});
 hd.addEventListener('keydown',function(e){var d={ArrowLeft:-5,ArrowRight:5,Home:-100,End:100}[e.key];if(d===undefined)return;e.preventDefault();user=true;cancelAnimationFrame(raf);set(e.key==='Home'?0:e.key==='End'?100:p+d)});
 function sweep(){if(RM||user)return;var keys=[[0,30],[900,84],[2100,16],[3000,30]],t0=performance.now();
  function f(now){if(user)return;var t=now-t0,i=1;while(i<keys.length-1&&t>keys[i][0])i++;var a=keys[i-1],b=keys[i],k=Math.min(1,(t-a[0])/(b[0]-a[0])),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
   set(a[1]+(b[1]-a[1])*e);if(t<keys[keys.length-1][0])raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f)}
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();setTimeout(sweep,500)}})},{threshold:.5}).observe(st);
 addEventListener('resize',function(){fit();set(p)});fit();set(30);if(document.fonts)document.fonts.ready.then(function(){set(p)});
})();

/* Technologies section, shared component (20 Dec 2026). Phone: needs the phone engine (openSheet, $, $$) in scope; append inside the engine IIFE. */
/* 4b · technologies: filter radio group and area accordion (one open at a time) */
(function(){var t=document.getElementById('tcx');if(!t)return;var bs=[].slice.call(t.querySelectorAll('.tch-f button'));
function set(i,f){bs.forEach(function(b,j){var on=j===i;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});t.setAttribute('data-f',bs[i].getAttribute('data-f'));if(f)bs[i].focus()}
bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)});b.addEventListener('keydown',function(e){var k=e.key,n=null;
if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%bs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+bs.length)%bs.length;
if(n!==null){e.preventDefault();set(n,true)}})});
var rows=[].slice.call(t.querySelectorAll('.tcm'));rows.forEach(function(r){var h=r.querySelector('.tcm-h');h.addEventListener('click',function(){var on=!r.classList.contains('on');
rows.forEach(function(x){x.classList.remove('on');x.querySelector('.tcm-h').setAttribute('aria-expanded','false')});
if(on){r.classList.add('on');h.setAttribute('aria-expanded','true')}})})})();
/* technologies (phone): tile opens the shared bottom sheet; the filter choice is kept between areas */
(function(){var g=document.getElementById('txg');if(!g||typeof openSheet!=='function')return;
 var D=JSON.parse(g.getAttribute('data-tx')),F=JSON.parse(g.getAttribute('data-f')),f='all';
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 var AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',AL='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>';
 function body(k){var x=D[k],h='<div class="tsh" data-f="'+f+'"><p class="tsh-w">'+esc(x.w)+'</p><div class="tch-f" role="radiogroup" aria-label="Show tools">';
  F.forEach(function(o){h+='<button type="button" role="radio" aria-checked="'+(o[0]===f)+'" tabindex="'+(o[0]===f?0:-1)+'" data-f="'+o[0]+'">'+esc(o[1])+'</button>'});
  h+='</div><ul class="tcm-t">';x.t.forEach(function(t){h+='<li data-t="'+t[1]+'">'+esc(t[0])+'<span class="vh">'+(t[1]==='os'?' (open source)':' (commercial)')+'</span></li>'});
  h+='</ul><div class="tsh-nx">';if(k>0)h+='<button type="button" data-go="'+(k-1)+'">'+AL+'<span><small>Previous</small>'+esc(D[k-1].n)+'</span></button>';
  if(k<D.length-1)h+='<button type="button" class="nx" data-go="'+(k+1)+'"><span><small>Next</small>'+esc(D[k+1].n)+'</span>'+AR+'</button>';return h+'</div></div>'}
 var op=null;
 function open(k,opener){openSheet(D[k].n,body(k),opener||op);op=opener||op;var c=document.getElementById('shc'),w=c.querySelector('.tsh'),bs=[].slice.call(c.querySelectorAll('.tch-f button'));
  function setf(i,foc){bs.forEach(function(b,j){b.setAttribute('aria-checked',j===i?'true':'false');b.tabIndex=j===i?0:-1});f=bs[i].getAttribute('data-f');w.setAttribute('data-f',f);if(foc)bs[i].focus()}
  bs.forEach(function(b,i){b.addEventListener('click',function(){setf(i)});b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=(i+1)%bs.length;else if(e.key==='ArrowLeft')n=(i-1+bs.length)%bs.length;if(n!==null){e.preventDefault();setf(n,true)}})});
  [].slice.call(c.querySelectorAll('[data-go]')).forEach(function(b){b.addEventListener('click',function(){open(+b.getAttribute('data-go'))})})}
 [].slice.call(g.querySelectorAll('.txg-b')).forEach(function(b){b.addEventListener('click',function(){op=b;open(+b.getAttribute('data-k'),b)})});
})();

/* every block rises with the scroll (same as page 1); scroll-driven parts keep their own motion */
(function(){if(RM)return;
 var T=[];$$('main section.s > .w > *, main section.s > .otr, main section.s > .ctr, main .nx .nx-c').forEach(function(el){
  if(el.matches('.uc,.rn,.ctr')||el.querySelector('.hk,.ucc')||el.closest('.rkw'))return;
  el.classList.remove('rv');el.classList.add('in','scb');T.push({el:el,c:0,t:0,on:false})});
 $$('main .hd,main .hd2').forEach(function(h){$$(':scope>*',h).forEach(function(k,i){k.style.setProperty('--hd',i)})});
 T.forEach(function(o){new IntersectionObserver(function(es){o.on=es[0].isIntersecting;kick()},{rootMargin:'20% 0px 20% 0px'}).observe(o.el)});
 function target(o){var r=o.el.getBoundingClientRect();return CL((VH*1.02-r.top)/(VH*.32))}
 function apply(o){var v=o.c,e=1-Math.pow(1-v,3);o.el.style.transform=v>=.999?'':'translate3d(0,'+((1-e)*64).toFixed(1)+'px,0) scale('+(.965+.035*e).toFixed(4)+')';o.el.style.opacity=v>=.999?'':(.08+.92*e).toFixed(3)}
 T.forEach(function(o){o.t=o.c=target(o);apply(o)});
 var running=false;function loop(){var moving=false;for(var i=0;i<T.length;i++){var o=T[i];if(!o.on&&Math.abs(o.c-o.t)<.001)continue;if(o.on)o.t=target(o);var d=o.t-o.c;if(Math.abs(d)>.0015){o.c+=d*.12;moving=true}else o.c=o.t;apply(o)}if(moving)requestAnimationFrame(loop);else running=false}
 function kick(){if(!running){running=true;requestAnimationFrame(loop)}}
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick()})();
})();

/* ===== Rokkun phone and tablet: shared behaviour (from page 4, 15 Dec 2026) =====
   Append inside the page script AFTER the shared mobile engine IIFE (it uses the
   engine helpers $, $$, buzz, RM and the #dk / #dkc / #dkn / #sh markup).
   Pair with rk-m-shared.css. Class names avoid engine names (.nd, .br, .x, --rb). */
(function(){if(window.__rkKit)return;window.__rkKit=1; /* load once, even if a copied engine already carries the kit */
var $=window.$||function(s,r){return (r||document).querySelector(s)},
    $$=window.$$||function(s,r){return [].slice.call((r||document).querySelectorAll(s))},
    buzz=window.buzz||function(){},RM=window.RM||matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1 · chapter pill: "Chapters" label + up arrow; "Chapter i of N" when widened;
   first-show hint per session; sideways swipe moves chapter; list marks "You're here" */
(function(){var dk=$('#dk'),c=$('#dkc');if(!dk||!c)return;var n=$('#dkn'),sm=$('.dk-t small',c);if(!n||!sm)return;
 var secs=$$('main [data-ch]').filter(function(x){return x.id!=='top'&&x.id!=='contact'}),tot=secs.length,
     UP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg>',HINT='See all chapters';
 if(!$('.dk-k',c)){var k=document.createElement('span');k.className='dk-k';k.textContent='Chapters';c.appendChild(k);
  var u=document.createElement('i');u.className='dk-u';u.setAttribute('aria-hidden','true');u.innerHTML=UP;c.appendChild(u)}
 function idx(){return parseInt(n.textContent,10)||1}
 function lab(){if(dk.classList.contains('hn')&&innerWidth>=390){if(sm.textContent!==HINT)sm.textContent=HINT;return}
  var t='Chapter '+idx()+' of '+tot;if(sm.textContent!==t)sm.textContent=t;c.setAttribute('aria-label',t+'. Open the list of chapters')}
 lab();new MutationObserver(lab).observe(n,{childList:true,characterData:true,subtree:true});
 new MutationObserver(lab).observe(sm,{childList:true,characterData:true,subtree:true});
 /* hint: own timer (the engine uses dk._w for its widen timer; sharing it left the hint stuck) */
 var said=false;try{said=sessionStorage.getItem('rk-dk-hint')==='1'}catch(_){}
 function hint(){if(said)return;said=true;try{sessionStorage.setItem('rk-dk-hint','1')}catch(_){}
  setTimeout(function(){if(!dk.classList.contains('on'))return;if(innerWidth>=390)dk.classList.add('wide');dk.classList.add('hn');lab();
   clearTimeout(dk._rkh);dk._rkh=setTimeout(done,3200)},500)}
 function done(){clearTimeout(dk._rkh);if(!dk.classList.contains('hn'))return;dk.classList.remove('wide','hn');lab()}
 new MutationObserver(function(){if(dk.classList.contains('on'))hint();else done()}).observe(dk,{attributes:true,attributeFilter:['class']});
 /* swipe sideways on the pill = next / previous chapter (a swipe is not a tap) */
 function go(d){var i=idx()-1+d;if(i<0||i>=secs.length)return;buzz(5);secs[i].scrollIntoView({behavior:RM?'auto':'smooth'})}
 var p0=null,sw=false;
 c.addEventListener('touchstart',function(e){var t=e.touches[0];p0={x:t.clientX,y:t.clientY};sw=false},{passive:true});
 c.addEventListener('touchmove',function(e){if(!p0)return;var t=e.touches[0],dx=t.clientX-p0.x;if(!sw&&Math.abs(dx)>36&&Math.abs(dx)>Math.abs(t.clientY-p0.y)*1.5){sw=true;go(dx<0?1:-1)}},{passive:true});
 c.addEventListener('touchend',function(){p0=null},{passive:true});
 c.addEventListener('click',function(e){if(sw){sw=false;e.stopImmediatePropagation();e.preventDefault()}},true);
 var sh=$('#sh');if(sh)new MutationObserver(function(){if(!sh.classList.contains('on'))return;var on=$('#sh .chs li.on');if(on&&!$('em',on)){var b=$('button',on)||on,em=document.createElement('em');em.textContent="You're here";b.insertBefore(em,b.lastChild)}}).observe(sh,{attributes:true,attributeFilter:['class']})})();

/* 2 · drawer: soft blurred edges at the top and bottom of the content while it can scroll further */
(function(){var sh=$('#sh');if(!sh)return;var shp=$('.sh-p',sh),C=$('.sh-c',sh)||$('#shc');if(!shp||!C)return;
 var T=document.createElement('i'),B=document.createElement('i');T.className='rk-gb rk-gb-t';B.className='rk-gb rk-gb-b';
 [T,B].forEach(function(g){g.setAttribute('aria-hidden','true');shp.appendChild(g)});
 if(getComputedStyle(shp).position==='static')shp.style.position='relative';
 function edges(){var m=C.scrollHeight-C.clientHeight,y=C.scrollTop;T.style.top=C.offsetTop+'px';B.style.bottom=(shp.clientHeight-(C.offsetTop+C.offsetHeight))+'px';
  T.classList.toggle('on',y>2);B.classList.toggle('on',m-y>2)}
 var raf=0;C.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;edges()})},{passive:true});
 new MutationObserver(function(){if(sh.classList.contains('on')){requestAnimationFrame(edges);setTimeout(edges,520)}}).observe(sh,{attributes:true,attributeFilter:['class']});
 addEventListener('resize',function(){requestAnimationFrame(edges)})})();

/* 3 · long chapter names (from page 3): flag .lg when the name won't fit beside the button, before the pill widens */
(function(){var dk=$('#dk'),l=$('#dkl');if(!dk||!l)return;
 var m=document.createElement('span');m.setAttribute('aria-hidden','true');m.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0';document.body.appendChild(m);
 function fit(){var cs=getComputedStyle(l);m.style.font=cs.font;m.style.letterSpacing=cs.letterSpacing;m.textContent=l.textContent;
  var b=dk.querySelector('.btn'),u=dk.querySelector('.dk-u'),r=dk.querySelector('.rg');
  var room=dk.clientWidth-(b?b.offsetWidth:0)-(r?r.offsetWidth:0)-(u?u.offsetWidth+12:0)-40;
  dk.classList.toggle('lg',m.offsetWidth>room)}
 new MutationObserver(fit).observe(l,{childList:true,characterData:true,subtree:true});
 addEventListener('resize',fit);fit()})();
})();

/* 16 Dec 2026: What we do deck eases to the front card's own height when it changes */
(function(){document.querySelectorAll('.otr.deck').forEach(function(d){var h=d.offsetHeight,q=false,
 rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function fit(){q=false;d.style.height='';var n=d.offsetHeight;if(rm||Math.abs(n-h)<2){h=n;return}
  d.style.height=h+'px';d.offsetHeight;d.style.height=n+'px';h=n;
  clearTimeout(d._hT);d._hT=setTimeout(function(){d.style.height=''},450)}
 new MutationObserver(function(){if(!q){q=true;requestAnimationFrame(fit)}}).observe(d,{subtree:true,attributes:true,attributeFilter:['data-r']});
 addEventListener('resize',function(){if(!d.style.height)h=d.offsetHeight})})})();
/* 4 · card track (standard, 17 Dec 2026, from page 5 'How we work'): any .rk-ct on the page.
   Neighbours scale to .95 and fade to .5; prev/next + 'n of N'; the active card's gradient line draws
   once the track is in view; every sample canvas (.rk-ct-cv) takes the tallest one's height. */
(function(){[].slice.call(document.querySelectorAll('.rk-ct')).forEach(function(R){if(R._ct)return;R._ct=1;
 var t=R.querySelector('.rk-ct-tr');if(!t)return;var cs=[].slice.call(t.children),N=cs.length,cur=-1,on=false,
 pv=R.querySelector('.rk-ct-pv'),nx=R.querySelector('.rk-ct-nx'),cn=R.querySelector('.rk-ct-cn'),
 rm=matchMedia('(prefers-reduced-motion: reduce)').matches,ps=[].slice.call(t.querySelectorAll('.rk-ct-cv'));
 function eq(){ps.forEach(function(p){p.style.height=''});var m=0;ps.forEach(function(p){m=Math.max(m,p.offsetHeight)});if(m)ps.forEach(function(p){p.style.height=m+'px'})}
 function lab(i){if(cn)cn.textContent=(i+1)+' of '+N;if(pv)pv.disabled=i===0;if(nx)nx.disabled=i===N-1;cs.forEach(function(x,j){x.classList.toggle('rk-ct-act',on&&j===i);x.setAttribute('aria-hidden',j===i?'false':'true')})}
 function upd(){if(!t.offsetWidth)return;var L=t.getBoundingClientRect().left+parseFloat(getComputedStyle(t).scrollPaddingLeft||0),best=0,bd=1e9;
  cs.forEach(function(x,i){var d=x.getBoundingClientRect().left-L;x.style.setProperty('--rk-ct-v',Math.max(0,1-Math.abs(d)/x.offsetWidth));if(Math.abs(d)<bd){bd=Math.abs(d);best=i}});
  if(t.scrollLeft+t.clientWidth>=t.scrollWidth-2)best=N-1;if(best!==cur){cur=best;lab(cur)}}
 function go(i){i=Math.max(0,Math.min(N-1,i));t.scrollTo({left:cs[i].offsetLeft-cs[0].offsetLeft,behavior:rm?'auto':'smooth'})}
 if(pv)pv.onclick=function(){go(cur-1)};if(nx)nx.onclick=function(){go(cur+1)};
 cs.forEach(function(x,i){x.addEventListener('click',function(){if(i!==cur)go(i)})});
 t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
 t.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
 var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){eq();upd()},150)});
 eq();if(document.fonts)document.fonts.ready.then(function(){eq();upd()});upd();
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();on=true;lab(cur<0?0:cur)}})},{threshold:.35}).observe(t)})})();
