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
$$('[data-od]').forEach(function(b){var t=b.textContent,di=0;b.setAttribute('aria-label',t);b.innerHTML='<span class="od" aria-hidden="true">'+t.split('').map(function(c){if(/[0-9]/.test(c)){var col='';for(var d=0;d<=9;d++)col+='<i>'+d+'</i>';return '<span class="dg" style="--di:'+(di++)+'"><span data-v="'+c+'">'+col+'</span></span>'}return c===' '?'&nbsp;':c}).join('')+'</span>';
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

/* ================= Data engineering page parts ================= */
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

/* ===== Data engineering · phone and tablet behaviour (runs inside the phone engine) ===== */
/* what we build: a tile opens the shared bottom sheet with the outcome, what we build, where AI helps, tools and next / previous */
(function(){var g=document.getElementById('bxm');if(!g||typeof openSheet!=='function')return;
 var D=JSON.parse(g.getAttribute('data-bx')),L=JSON.parse(g.getAttribute('data-l')),op=null;
 function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 var AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',AL='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3M7 4L3 8l4 4"/></svg>',
  TK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
 function body(k){var x=D[k],h='<div class="bxsh"><p class="bxsh-o">'+esc(x.o)+'</p>'+
  '<div class="bxsh-r"><p class="bxsh-k">'+esc(L.build)+'</p><ul class="bxsh-ul">'+x.b.map(function(y){return '<li>'+TK+'<span>'+esc(y)+'</span></li>'}).join('')+'</ul></div>'+
  '<p class="bxsh-eg"><b>'+esc(L.ai)+'</b>'+esc(x.a)+'</p>'+
  '<div class="bxsh-r"><p class="bxsh-k">'+esc(L.tools)+'</p><ul class="bxsh-tl">'+x.t.split(' · ').map(function(y){return '<li>'+esc(y)+'</li>'}).join('')+'</ul></div>';
  if(x.h)h+='<a class="tl" href="'+esc(x.h)+'"><span>'+esc(x.x)+'</span>'+AR+'</a>';
  h+='<div class="tsh-nx">';if(k>0)h+='<button type="button" data-go="'+(k-1)+'">'+AL+'<span><small>Previous</small>'+esc(D[k-1].n)+'</span></button>';
  if(k<D.length-1)h+='<button type="button" class="nx" data-go="'+(k+1)+'"><span><small>Next</small>'+esc(D[k+1].n)+'</span>'+AR+'</button>';return h+'</div></div>'}
 function open(k,opener){openSheet(D[k].n,body(k),opener||op);op=opener||op;var c=document.getElementById('shc');
  [].slice.call(c.querySelectorAll('[data-go]')).forEach(function(b){b.addEventListener('click',function(){open(+b.getAttribute('data-go'))})});
  [].slice.call(c.querySelectorAll('a.tl')).forEach(function(a){a.addEventListener('click',function(){var x=document.querySelector('#sh [data-x]');if(x)x.click()})})}
 [].slice.call(g.querySelectorAll('.bxm-b')).forEach(function(b){b.addEventListener('click',function(){op=b;open(+b.getAttribute('data-k'),b)})});
})();
/* closing band: streams of records merging into one line (same pattern as desktop) */
(function(){var c=document.getElementById('deC');if(!c)return;var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,S=[];
 function seed(){S=[];var n=Math.max(5,Math.floor(H/40));for(var i=0;i<n;i++){var ps=[];for(var j=0;j<4;j++)ps.push(Math.random());S.push({y0:H*(i+.5)/n,ps:ps,sp:.00005+Math.random()*.00004})}}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(0)}
 function yAt(st,u){var k=u<.5?0:Math.min(1,(u-.5)/.45);k=k*k*(3-2*k);return st.y0+(H*.5-st.y0)*k}
 function frame(t){x.clearRect(0,0,W,H);S.forEach(function(st){x.beginPath();for(var u=0;u<=1.001;u+=.025){var px=u*W,py=yAt(st,u);u?x.lineTo(px,py):x.moveTo(px,py)}x.strokeStyle='rgba(23,44,80,.05)';x.lineWidth=1.5;x.stroke();
  st.ps.forEach(function(p0,j){var u=(p0+t*st.sp)%1,px=u*W,py=yAt(st,u),len=28;x.beginPath();x.moveTo(px-len,yAt(st,Math.max(0,u-len/W)));x.lineTo(px,py);
   x.strokeStyle=j%3===0?'rgba(242,200,148,.55)':'rgba(56,106,248,.22)';x.lineWidth=2;x.lineCap='round';x.stroke()})})}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;raf=requestAnimationFrame(loop)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.2}).observe(c);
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

/* Rokkun bento: What we build shared component (design-system/bento). rk_bento.py fills the four slots. */
(function(){
var CSS="/* Rokkun bento: What we build shared component (design-system/bento). Lives in a shadow root, so these short names never meet a page. */\n:host{display:block;font:400 16px/1.6 Inter,Arial,sans-serif;color:var(--body);-webkit-font-smoothing:antialiased;text-align:left;--ink:#172C50;--body:#4A5872;--mute:#6B7790;--blue:#143DB2;--acc:#386AF8;--E:cubic-bezier(.22,1,.36,1);--G:linear-gradient(90deg,#F2C894,#7FD0D8,#386AF8);--sh:0 1px 2px rgba(23,44,80,.04),0 8px 24px rgba(23,44,80,.06)}\n*{box-sizing:border-box;margin:0;padding:0}\n::selection{background:#D6E2FE;color:#172C50}\n\n/* bento */\n.bg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(312px,auto);grid-auto-flow:dense;gap:16px;position:relative}\n.t{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:20px;box-shadow:var(--sh);cursor:pointer;min-width:0}\n.t.open{cursor:default}\n.t.tl{grid-row:span 2}\n.t.tl .t-v,.t.s .t-v{height:auto;flex:1}\n.t.tl .t-tx,.t.s .t-tx{flex:0}\n.t.s .t-tx{min-height:88px}\n.t.s .t-o,.t.s .t-b{display:none}\n.t.w{grid-column:span 2;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr)}\n.t.w .t-v{order:2;height:auto;margin:8px 8px 8px 0}\n.t.w .t-tx{order:1;padding:24px 16px 24px 24px;grid-template-rows:auto auto 1fr}\n.t.w .t-n,.t.tl .t-n{align-self:start;padding-top:7px}\n.t.tl .t-tx{padding:20px 16px 24px 24px}\n.t-i{display:none}\n.t-b{grid-column:1/-1;align-self:end;margin-top:16px;padding-top:12px;border-top:1px solid rgba(23,44,80,.08);font:500 13px/1.5 Inter,Arial,sans-serif;color:#56627A}\n.t-b b{display:block;font-weight:500;color:var(--ink)}\n.t-v{position:relative;height:204px;margin:8px 8px 0;border-radius:12px;background:#F7F8FB radial-gradient(rgba(23,44,80,.09) 1px,transparent 1.2px) 0 0/16px 16px;overflow:hidden}\n.t-sc{position:absolute;left:50%;top:50%;transform-origin:center;transition:transform .7s var(--E)}\n.t-tx{padding:16px 16px 20px 24px;display:grid;grid-template-columns:minmax(0,1fr) 36px;gap:8px 12px;align-content:start;flex:1}\n.t-n{text-wrap:balance;font:500 20px/1.25 'Space Grotesk',Arial,sans-serif;letter-spacing:-.3px;color:var(--ink);transition:transform .25s var(--E);align-self:center}\n.t-o{grid-column:1/-1;font-size:15px;line-height:1.6;color:var(--body)}\n.t:not(.open):hover .t-n{transform:translateX(4px)}\n/* expand control: 36px square, 4px radius; plus turns to minus by laying its bar flat */\n.pm{grid-row:1;grid-column:2;position:relative;width:36px;height:36px;border:0;border-radius:4px;background:#F2F4F7;cursor:pointer;transition:background .25s var(--E)}\n.pm::before,.pm::after{content:\"\";position:absolute;left:50%;top:50%;width:12px;height:1.6px;margin:-.8px 0 0 -6px;border-radius:1px;background:var(--ink);transition:background .25s var(--E),transform .4s var(--E)}\n.pm::after{transform:rotate(90deg)}\n.t:not(.open):hover .pm,.pm:focus-visible,.t.open .pm{background:var(--ink)}\n.t:not(.open):hover .pm::before,.t:not(.open):hover .pm::after,.pm:focus-visible::before,.pm:focus-visible::after,.t.open .pm::before,.t.open .pm::after{background:#fff}\n.t.open .pm::after{transform:rotate(0)}\n.pm:focus-visible{outline:2px solid var(--acc);outline-offset:3px}\n\n/* closed boxes: the gradient line draws in along the top edge on hover */\n.t::before{content:\"\";position:absolute;top:0;left:12px;right:12px;height:2px;border-radius:2px;background:var(--G);z-index:2;transform:scaleX(0);transform-origin:left;transition:transform .5s var(--E)}\n.t:not(.open):hover::before,.t:not(.open):focus-within::before{transform:scaleX(1)}\n/* closed layout on desktop: list order follows the build sequence, the bento keeps its pinwheel */\n@media (min-width:981px){.bg:not(.focus)>.p7{grid-column:4;grid-row:2/span 2}.bg:not(.focus)>.p6{grid-column:1;grid-row:3}.bg:not(.focus)>.p8{grid-column:2/span 2;grid-row:3}}\n@media (min-width:600px) and (max-width:980px){.bg:not(.focus)>.t.tl{grid-row:auto;grid-column:span 2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}.bg:not(.focus)>.t.tl .t-v{order:2;height:auto;flex:none;margin:8px 8px 8px 0}.bg:not(.focus)>.t.tl .t-tx{order:1;padding:24px 16px 24px 24px;grid-template-rows:auto auto 1fr;flex:none}}\n/* opened box */\n.t-x,.t-s{display:none}\n.t.open,.t.w.open,.t.tl.open{grid-column:1/-1;grid-row:auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:stretch}\n/* gradient line: 2px on the top edge, 12px in from each side of a 20px card, drawn from the left */\n.t.open::before{transform:scaleX(1);animation:ln .5s var(--E) .3s both}\n@keyframes ln{from{transform:scaleX(0)}}\n.t.open .t-v,.t.w.open .t-v,.t.tl.open .t-v,.t.s.open .t-v{flex:none;order:0;height:auto;min-height:420px;margin:8px}\n.t.open .t-tx{display:none}\n.t.open .t-x{display:flex;flex-direction:column;padding:32px 40px 24px 32px;min-width:0}\n.x-hd{display:grid;grid-template-columns:minmax(0,1fr) 36px;gap:16px;align-items:start;margin-bottom:12px}\n.x-c{font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:var(--blue);margin-bottom:10px}\n.x-n{font:500 20px/1.25 'Space Grotesk',Arial,sans-serif;letter-spacing:-.3px;color:var(--ink)}\n.x-o{font-size:15px;line-height:1.55;color:var(--body);margin-bottom:24px}\n.lbl{font:500 13px/1.3 Inter,Arial,sans-serif;color:#6B7790;margin-bottom:10px}\n.x-ul{list-style:none;margin-bottom:24px}\n.x-ul li{position:relative;padding:9px 0 9px 28px;font-size:15px;line-height:1.55;color:var(--ink);border-top:1px solid rgba(23,44,80,.08)}\n.x-ul li:last-child{border-bottom:1px solid rgba(23,44,80,.08)}\n.x-ul li::before{content:\"\";position:absolute;left:0;top:12.5px;width:16px;height:16px;border-radius:2px;background:#E9EFFE url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.6 6.2l2.2 2.2 4.6-4.9' fill='none' stroke='%23143DB2' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/10px no-repeat}\n.x-ai{position:relative;padding:2px 0 2px 24px;margin-bottom:24px}\n.x-ai::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:2px;background:rgba(23,44,80,.08)}\n.x-ai::after{content:\"\";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:2px;background:linear-gradient(180deg,#F2C894,#7FD0D8,#386AF8);transform-origin:top;animation:rl .7s var(--E) .6s both}\n@keyframes rl{from{transform:scaleY(0)}}\n.x-ai .lbl{margin-bottom:8px}\n.x-ai p:last-child{font-size:15px;line-height:1.55;color:var(--ink)}\n.x-tw{margin-bottom:24px}\n.x-tl{display:flex;flex-wrap:wrap;gap:8px}\n.x-tl span{font:500 13px/1 Inter,Arial,sans-serif;color:var(--ink);padding:8px 10px;border-radius:4px;background:#F2F4F7}\n.x-f{margin-top:auto;padding-top:16px;border-top:1px solid rgba(23,44,80,.08);display:flex;align-items:center;gap:16px;min-height:53px}\n.x-nv{display:none;gap:8px;order:2;margin-left:auto}\n.lk{font:500 15px/1.3 Inter,Arial,sans-serif;color:var(--blue);text-decoration:none;display:inline-flex;align-items:center;gap:8px}\n.lk span{position:relative;padding-bottom:2px}\n.lk span::after{content:\"\";position:absolute;left:0;right:0;bottom:0;height:1.5px;background:var(--G);transform:scaleX(0);transform-origin:left;transition:transform .4s var(--E)}\n.lk:hover span::after{transform:scaleX(1)}\n.lk svg{width:11px;height:11px;transition:transform .25s var(--E)}\n.lk:hover svg{transform:translateX(4px)}\n.lk:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:2px}\n.ib{width:36px;height:36px;border-radius:4px;border:0;background:#F2F4F7;display:grid;place-items:center;cursor:pointer;color:var(--ink);transition:background .25s var(--E),color .25s var(--E)}\n.ib:hover{background:var(--ink);color:#fff}\n.ib svg{width:14px;height:14px}\n.ib:focus-visible{outline:2px solid var(--acc);outline-offset:3px}\n.t.open .t-x>*{animation:up .6s var(--E) .18s both}\n.t.open .t-x>*:nth-child(2){animation-delay:.23s}.t.open .t-x>*:nth-child(3){animation-delay:.28s}.t.open .t-x>*:nth-child(4){animation-delay:.33s}.t.open .t-x>*:nth-child(5){animation-delay:.38s}.t.open .t-x>*:nth-child(6){animation-delay:.43s}\n@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n\n/* focus layout (desktop and tablet): the opened box takes the grid's own footprint; the rest become a list beside it */\n.bg.focus{grid-template-columns:280px minmax(0,1fr);grid-template-rows:repeat(8,minmax(0,1fr));grid-auto-rows:auto;gap:0 24px}\n.bg.focus>.t:not(.open){grid-column:1;grid-row:auto;display:flex;background:transparent;border-radius:0 8px 8px 0;box-shadow:none;transition:background .25s var(--E)}\n.bg.focus>.t:not(.open)::after{content:\"\";position:absolute;left:24px;right:0;top:0;height:1px;background:rgba(23,44,80,.1)}\n.bg.focus>.t:first-child::after{display:none}\n.cur{display:none}\n/* selectable list (homepage Industries pattern): faint 2px rail down the list, gradient segment slides to the open row */\n.rl,.rt{display:none}\n.bg.focus>.rt{display:block;position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:2px;background:rgba(23,44,80,.08)}\n.bg.focus>.rl{display:block;position:absolute;left:0;width:2px;border-radius:2px;background:linear-gradient(180deg,#F2C894,#7FD0D8,#386AF8);transition:top .45s var(--E),height .45s var(--E);z-index:1}\n.bg.focus>.t.cur{cursor:default;background:#fff;animation:cin .45s var(--E) .2s both}\n.bg.focus>.t.cur::after,.bg.focus>.t.cur+.t.open+.t::after{opacity:0}\n.bg.focus>.t:not(.open):not(.cur):hover{background:#FBFCFD}\n@keyframes cin{from{opacity:0}}\n/* switching while open: the box stays put, only its content changes */\n.bg.sw>.t.open::before{animation:none}\n.bg.sw>.t.open .t-x>*,.bg.sw>.t.open .t-v{animation:fd .35s var(--E) both!important}\n.bg.sw>.t.cur{animation:fd .25s var(--E) both}\n@keyframes fd{from{opacity:0}}\n.bg.focus>.t:not(.open)::before{display:none}\n.bg.focus>.t:not(.open) .t-v,.bg.focus>.t:not(.open) .t-i,.bg.focus>.t:not(.open) .pm,.bg.focus>.t:not(.open) .t-b{display:none}\n.bg.focus>.t:not(.open) .t-tx{padding:10px 20px 10px 24px;align-content:center;grid-template-columns:24px minmax(0,1fr);grid-template-rows:none;gap:4px 8px;flex:1;min-height:0}\n.bg.focus>.t:not(.open) .t-tx::before{content:attr(data-n);grid-column:1;grid-row:1;align-self:baseline;font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:#6B7790;transition:color .3s}\n.bg.focus>.t.cur .t-tx::before{color:var(--blue)}\n.bg.focus>.t:not(.open) .t-n{grid-column:2;grid-row:1;font:500 18px/1.3 'Space Grotesk',Arial,sans-serif;letter-spacing:0;text-wrap:wrap;padding:0;align-self:baseline;color:#4A5872;transition:color .25s var(--E),transform .25s var(--E)}\n.bg.focus>.t:not(.open):not(.cur):hover .t-n{color:var(--ink);transform:translateX(4px)}\n.bg.focus>.t:not(.open) .t-o{display:none}\n.bg.focus>.t.cur .t-n{color:var(--ink)}\n.bg.focus>.t.cur .t-o{display:block;grid-column:2;grid-row:2;font-size:14px;line-height:1.5;color:var(--body);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.bg.focus>.t.open{grid-column:2;grid-row:1/span 8!important;grid-template-columns:minmax(0,1fr);grid-template-rows:324px minmax(0,1fr)}\n.bg.focus>.t.open .t-v{min-height:0}\n.bg.focus>.t.open .t-x{overflow:auto;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:auto auto auto 1fr auto;column-gap:48px;align-content:start;padding:28px 32px 24px}\n.bg.focus>.t.open .x-hd,.bg.focus>.t.open .x-o,.bg.focus>.t.open .x-f{grid-column:1/-1}\n.bg.focus>.t.open .x-o{margin-bottom:24px}\n.bg.focus>.t.open .x-li{grid-column:1;grid-row:3/span 2}\n.bg.focus>.t.open .x-li .x-ul{margin-bottom:0}\n.bg.focus>.t.open .x-ai{grid-column:2;grid-row:3;align-self:start}\n.bg.focus>.t.open .x-tw{grid-column:2;grid-row:4;align-self:start}\n.bg.focus>.t.open .x-f{margin-top:24px}\n.bg.focus>.t.open .x-hd{margin-bottom:6px;align-items:center}\n.bg.focus>.t.open .x-c{margin-bottom:10px}\n.bg.focus>.t.open .x-nv{display:flex}\n@media (max-width:980px){.bg.focus{grid-template-columns:208px minmax(0,1fr);gap:0 16px}.bg.focus>.t.open{grid-template-columns:1fr;grid-template-rows:260px 1fr}.bg.focus>.t.open .t-x{display:flex}.bg.focus>.t.open .x-li .x-ul{margin-bottom:24px}.bg.focus>.t:not(.open) .t-o{display:none}.bg.focus>.t:not(.open) .t-tx{padding:0 12px}.bg.focus>.t:not(.open) .t-n{font-size:16px}.bg.focus>.t:not(.open)::after{left:12px;right:12px}.bg.focus>.t.open .t-x{padding:16px 24px 24px}}\n/* ---------- sample UI (site idiom: white cards, icon tiles, status tags, one navy element) ---------- */\n.sm{font-family:Inter,Arial,sans-serif;color:var(--ink)}\n.cd{background:#fff;border-radius:12px;box-shadow:0 1px 2px rgba(23,44,80,.05),0 8px 24px rgba(23,44,80,.08)}\n.ic{flex:none;width:24px;height:24px;border-radius:6px;background:#E9EFFE;display:grid;place-items:center}\n.ic svg{width:14px;height:14px;fill:none;stroke:var(--acc);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}\n.ch{display:flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 6px;background:#fff;border-radius:8px;box-shadow:0 0 0 1px rgba(23,44,80,.1),0 1px 2px rgba(23,44,80,.04);font:500 13px/1 Inter;white-space:nowrap}\n.tg{display:inline-flex;align-items:center;gap:4px;padding:2px 6px;border-radius:4px;font:600 12px/16px Inter;white-space:nowrap}\n.tg svg{width:10px;height:10px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.ok{background:#E5F4E4;color:#2F6B33}.wn{background:#FFF3E2;color:#8A5A12}.bl{background:#E9EFFE;color:#143DB2}\n.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-bottom:1px solid rgba(23,44,80,.07);font:600 13px/1 Inter}\n.hd small{font:500 12px/1 Inter;color:var(--mute)}\n.rw{display:flex;align-items:center;gap:10px;padding:9px 14px;font:500 13px/1.2 Inter;border-bottom:1px solid rgba(23,44,80,.06)}\n.rw:last-child{border-bottom:0}\n.rw .v{margin-left:auto;font-variant-numeric:tabular-nums}\n.mu{color:var(--mute)}\n.nvy{background:var(--ink);color:#fff;border-radius:8px}\n.cb{flex:none;width:16px;height:16px;border-radius:4px;background:#fff;box-shadow:inset 0 0 0 1.5px #C5CDDB;display:grid;place-items:center;transition:background .3s,box-shadow .3s}\n.cb svg{width:10px;height:10px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .3s}\n.cb.on{background:#143DB2;box-shadow:none}.cb.on svg{opacity:1}\n.fade{opacity:0;transform:translateY(6px);transition:opacity .45s var(--E),transform .6s var(--E)}\n.fade.on{opacity:1;transform:none}\n.pulse{width:8px;height:8px;border-radius:50%;background:#2F9E5B;box-shadow:0 0 0 0 rgba(47,158,91,.45);animation:pu 1.8s infinite}\n@keyframes pu{70%{box-shadow:0 0 0 7px rgba(47,158,91,0)}100%{box-shadow:0 0 0 0 rgba(47,158,91,0)}}\n.bar{height:8px;border-radius:4px;background:#EEF1F6;overflow:hidden}\n.bar i{display:block;height:100%;border-radius:4px;background:var(--acc);transform-origin:left;transform:scaleX(0);transition:transform 1s var(--E)}\n.on-v .bar i{transform:scaleX(var(--w))}\nsvg.wire{position:absolute;inset:0;overflow:visible;pointer-events:none}\nsvg.wire path{fill:none;stroke:#C9D2E1;stroke-width:1.2}\nsvg.wire path.fl{stroke:#7FA6FB;stroke-dasharray:4 10;animation:fl 1.6s linear infinite}\n@keyframes fl{to{stroke-dashoffset:-28}}\n\n@media (max-width:980px){\n\n .bg{grid-template-columns:repeat(2,minmax(0,1fr))}.t.w{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)}\n .t.open,.t.w.open,.t.tl.open{grid-template-columns:1fr}.t.open .t-v{min-height:340px}.t.open .t-x{padding:16px 24px 24px}}\n@media (max-width:599px){\n\n /* phone: the bento stays a bento. Two columns, wide and square boxes, each with its sample peeking in */\n .bg{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:auto;gap:12px}\n .t{border-radius:16px}.t::before{left:9px;right:9px}\n .t,.t.w,.t.tl{grid-column:auto;grid-row:auto;display:flex;flex-direction:column}\n .t.p1,.t.p4,.t.solo{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr)}\n .t .t-v,.t.w .t-v,.t.tl .t-v,.t.s .t-v{order:0;flex:none;height:116px;min-height:0;margin:6px 6px 0;border-radius:12px}\n .t.p1 .t-v,.t.p4 .t-v,.t.solo .t-v{order:2;height:auto;min-height:144px;margin:6px 6px 6px 0}\n .t .t-tx,.t.w .t-tx,.t.tl .t-tx,.t.s .t-tx{order:1;flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 36px;grid-template-rows:1fr auto;gap:12px 8px;padding:12px 10px 10px 14px}\n .t.p1 .t-tx,.t.p4 .t-tx,.t.solo .t-tx{padding:16px 12px 12px 16px;grid-template-rows:auto auto 1fr auto;gap:0 8px}\n .t-s{display:none}\n .t.p1 .t-s,.t.p4 .t-s,.t.solo .t-s{display:block;grid-column:1/-1;grid-row:2;margin-top:6px;font-size:14px;line-height:1.45;color:var(--body)}\n .t.p1 .t-tx::before,.t.p4 .t-tx::before,.t.solo .t-tx::before,.t.p1 .t-tx .pm,.t.p4 .t-tx .pm,.t.solo .t-tx .pm{grid-row:4;margin-top:12px}\n .t .t-n,.t.w .t-n,.t.tl .t-n,.t.s .t-n{grid-column:1/-1;grid-row:1;align-self:start;padding:0;font-size:16px;line-height:1.25;letter-spacing:-.2px;text-wrap:pretty}\n .t-tx::before{content:attr(data-n);grid-column:1;grid-row:2;align-self:center;font:500 13px/1 'Space Grotesk',Arial,sans-serif;font-variant-numeric:tabular-nums;color:var(--blue)}\n .t-tx .pm{grid-column:2;grid-row:2}\n .t .t-o,.t.s .t-o,.t .t-b{display:none}\n .t:not(.open):hover .t-n{transform:none}\n .t:not(.open):hover .pm{background:#F2F4F7}.t:not(.open):hover .pm::before,.t:not(.open):hover .pm::after{background:var(--ink)}\n .t:not(.open):active{transform:scale(.985);transition:transform .2s var(--E)}\n /* the sample sits at near full size and runs off the edge, fading out */\n .t-v.cx{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent)}\n .t-v.cy{-webkit-mask-image:linear-gradient(#000 calc(100% - 32px),transparent);mask-image:linear-gradient(#000 calc(100% - 32px),transparent)}\n .t-v.cx.cy{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent),linear-gradient(#000 calc(100% - 32px),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent),linear-gradient(#000 calc(100% - 32px),transparent);mask-composite:intersect}\n /* opened: the box grows to the full width in its own row, sample on top, details under it */\n .bg>.t.open{grid-column:1/-1;display:flex;flex-direction:column}\n .bg>.t.open .t-v{order:0;flex:none;height:248px;min-height:0;margin:6px 6px 0}\n .bg>.t.open .t-x{display:flex;padding:20px 20px 16px}\n .bg>.t.open .x-nv{display:flex}\n .bg>.t.open .t-tx{display:none}\n .bg>.t.open .x-ul,.bg>.t.open .x-ai,.bg>.t.open .x-tw{margin-bottom:20px}\n .x-o{font-size:15px;line-height:1.55;margin-bottom:20px}}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n/* open box: close control pinned to the top-right corner, over the sample (21 Dec 2026, Akshay: close sign on top) */\n.bg>.t.open{position:relative}\n.bg>.t.open .x-hd{grid-template-columns:minmax(0,1fr)!important}\n.bg>.t.open .x-hd>.pm{position:absolute!important;top:16px!important;right:16px!important;left:auto!important;bottom:auto!important;margin:0!important;z-index:3}\n.bg>.t.open .t-x>.x-hd{animation-name:fo!important;transform:none!important}\n@keyframes fo{from{opacity:0}}\n";
var D=[["wh", "Warehouse and pipelines", "All your data in one place, refreshed on time and sized for your stage.", ["Connectors for your app, payments, CRM and partner APIs", "A warehouse or lakehouse in your own cloud", "Scheduled jobs with retries, tests and alerts"], "Drafts connectors and tests, and finds the queries that cost the most.", "Airbyte · BigQuery · Snowflake · Dagster", ["/tech-startups/devops-and-cloud-engineering", "See DevOps and cloud engineering"]], ["prod", "Product analytics", "See what users do, where they drop off and what brings them back.", ["An event tracking plan agreed before any code", "Funnels, cohorts and retention by plan and segment", "Feature adoption after every release"], "Flags missing events and unusual drops after a release.", "PostHog · Amplitude · Segment", null], ["board", "Board and investor metrics", "One set of numbers for the board, investors and the team.", ["Agreed definitions for revenue, retention and growth", "A board pack that refreshes itself every month", "Every number traceable back to its source"], "Drafts metric definitions and checks them against past reports.", "dbt · Metabase · Looker", null], ["ai", "Data for AI features", "The history, labels, embeddings and test sets your AI features run on.", ["Documents split and embedded for search and assistants", "Labelled history for predictions", "Feature pipelines that serve models in real time", "Evaluation sets built from real cases"], "Labels and cleans data at scale; an engineer checks samples before anything is used.", "pgvector · Feast · Label Studio", ["/tech-startups/ai-engineering", "See AI engineering"]], ["live", "Real-time data", "Live data where the product needs it: tracking, fraud checks, recommendations.", ["Streams that keep events in order and drop duplicates", "Change data capture from your app database", "Alerts within seconds of something going wrong"], "Spots unusual patterns in the stream as they happen.", "Kafka · Flink · Debezium", null], ["embed", "Analytics in your product", "Dashboards and reports your customers see, each limited to their own data.", ["Embedded dashboards, reports and exports", "Row-level security for every customer account", "Queries that stay fast for your largest customer"], "Lets customers ask questions about their own data in plain language.", "Cube · ClickHouse · Superset", ["/tech-startups/product-and-software-engineering", "See product and software engineering"]], ["priv", "Privacy and compliance", "Data handled the way health, finance and enterprise buyers expect.", ["Personal data masked or tokenised where it is not needed", "Access set per role, with every read logged", "Groundwork for HIPAA, PCI DSS, GDPR and SOC 2", "Consent and deletion requests handled end to end"], "Finds personal data in new tables and fields before it spreads.", "Unity Catalog · Vault · OpenLineage", null], ["mig", "Migrations and clean‑ups", "Move to a new warehouse or untangle a messy setup, with no gap in reporting.", ["Old and new running side by side until the numbers match", "Unused pipelines and tables retired", "A lower monthly bill once the move is done"], "Translates SQL between warehouses and compares results row by row.", "dbt · Datafold · Terraform", null]];
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var I={db:'<ellipse cx="7" cy="3.5" rx="4.5" ry="1.8"/><path d="M2.5 3.5v7c0 1 2 1.8 4.5 1.8s4.5-.8 4.5-1.8v-7M2.5 7c0 1 2 1.8 4.5 1.8S11.5 8 11.5 7"/>',
 card:'<rect x="1.5" y="3" width="11" height="8" rx="1.5"/><path d="M1.5 6h11"/>',
 users:'<circle cx="5" cy="5" r="2"/><path d="M1.5 11.5c.4-2 1.8-3 3.5-3s3.1 1 3.5 3M9.5 3.2a2 2 0 010 3.6M10.5 8.6c1 .4 1.7 1.3 2 2.9"/>',
 plug:'<path d="M5 1.5v3M9 1.5v3M3.5 4.5h7v2.5a3.5 3.5 0 01-7 0zM7 10.5v2"/>',
 doc:'<path d="M3.5 1.5h5l2.5 2.5v8.5h-7.5z"/><path d="M8.5 1.5V4H11M5.5 7h3M5.5 9.5h3"/>',
 search:'<circle cx="6" cy="6" r="3.8"/><path d="M9 9l3 3"/>',
 mail:'<rect x="1.5" y="3" width="11" height="8" rx="1.5"/><path d="M2 3.5l5 4 5-4"/>',
 lock:'<rect x="2.5" y="6" width="9" height="6" rx="1.5"/><path d="M4.5 6V4.5a2.5 2.5 0 015 0V6"/>',
 tick:'<path d="M2.6 6.2l2.2 2.2 4.6-4.9"/>',warn:'<path d="M6 2.5v4M6 9h.01"/>',
 act:'<path d="M1.5 7h2.5l1.5-4 3 8 1.5-4h2.5"/>',bars:'<path d="M2.5 12V8M7 12V3M11.5 12V6"/>',fun:'<path d="M1.5 2.5h11L8.5 7.5v4l-3 1v-5z"/>',swap:'<path d="M2 4.5h9L8.5 2M12 9.5H3L5.5 12"/>',win:'<rect x="1.5" y="2.5" width="11" height="9" rx="1.5"/><path d="M1.5 5.5h11"/>',
 spark:'<path d="M7 1.5l1.3 3.7 3.7 1.3-3.7 1.3L7 11.5 5.7 7.8 2 6.5l3.7-1.3z"/>'};
function ic(n){return '<span class="ic"><svg viewBox="0 0 14 14">'+I[n]+'<\/svg><\/span>'}
function tg(c,t,i){return '<span class="tg '+c+'"><svg viewBox="0 0 12 12">'+I[i||'tick']+'<\/svg>'+t+'<\/span>'}
function cb(){return '<span class="cb"><svg viewBox="0 0 12 12">'+I.tick+'<\/svg><\/span>'}

/* one sample per service: [html, natural width, natural height, start(el) -> stop] */
var X={};
function loopT(run,every){var T=[];run(T);T.push(setInterval(function(){run(T)},every));return function(){T.forEach(function(t){clearInterval(t);clearTimeout(t)})}}
/* Data engineering · What we build: one live sample per box, keyed like BD_ITEMS in content.py.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the bento engine: ic(), tg(), cb(), loopT(), I, RM. */
X.ai=['<div class="sm" style="position:relative;width:240px;height:206px">'+
 '<div class="ch" style="position:absolute;right:0;top:0;height:28px;padding:0 8px 0 4px;font-size:12px">'+ic('db')+'<b>48,210<\/b><span class="mu">chunks<\/span><\/div>'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:38px">'+
  '<div class="hd" style="justify-content:flex-start;gap:8px">'+ic('search')+'<span class="q" style="font-weight:500;font-size:12px"><\/span><\/div>'+
  ['Orders · row 4,812|0.94|db','Supplier email|0.91|mail'].map(function(r){r=r.split('|');return '<div class="rw fade">'+ic(r[2])+'<span>'+r[0]+'<\/span><span class="v tg bl">'+r[1]+'<\/span><\/div>'}).join('')+
  '<div style="padding:8px 10px 10px"><div class="nvy fade" style="display:flex;align-items:center;gap:8px;padding:9px 10px;font:500 12px/1.3 Inter"><svg viewBox="0 0 14 14" style="width:13px;height:13px;fill:none;stroke:#7FD0D8;stroke-width:1.5">'+I.spark+'<\/svg>Answer from your sources<\/div><\/div>'+
 '<\/div><\/div>',240,206,function(el){var q=el.querySelector('.q'),f=el.querySelectorAll('.fade'),s='Which orders are late?';
 if(RM){q.textContent=s;f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){q.textContent='';f.forEach(function(x){x.classList.remove('on')});var k=0,iv=setInterval(function(){k++;q.textContent=s.slice(0,k);if(k>=s.length){clearInterval(iv);f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},300+i*350))})}},50);T.push(iv)},6500)}];

X.wh=['<div class="sm" style="position:relative;width:252px;height:176px">'+
 '<svg class="wire" viewBox="0 0 252 176">'+[22,66,110,154].map(function(y){return '<path d="M94 '+y+' C 104 '+y+', 104 88, 114 88"/><path class="fl" d="M94 '+y+' C 104 '+y+', 104 88, 114 88"/>'}).join('')+'<\/svg>'+
 [['App DB','db'],['Stripe','card'],['HubSpot','users'],['APIs','plug']].map(function(s,i){return '<div class="ch" style="position:absolute;left:0;top:'+(6+i*44)+'px;width:94px;height:32px;font-size:12px;padding-right:6px">'+ic(s[1])+s[0]+'<\/div>'}).join('')+
 '<div class="cd" style="position:absolute;right:0;top:28px;width:138px"><div class="hd" style="padding:10px 10px">Warehouse<\/div>'+
 [['orders','2m'],['payments','5m'],['users','1h']].map(function(r){return '<div class="rw" style="padding:7px 10px;font-size:12px"><span class="mu">'+r[0]+'<\/span><span class="v">'+tg('ok',r[1])+'<\/span><\/div>'}).join('')+
 '<\/div><\/div>',252,176,null];

X.live=['<div class="sm cd" style="width:208px;height:145px;overflow:hidden"><div class="hd"><span style="display:flex;align-items:center;gap:8px"><span class="pulse"><\/span>Live events<\/span><small>orders<\/small><\/div><div class="ev" style="position:relative;height:108px"><\/div><\/div>',208,145,function(el){
 var box=el.querySelector('.ev'),ev=['order.created','payment.ok','rider.moved','order.updated','payment.ok','cart.viewed'],n=0,T;
 function row(){n++;var bad=n%5==0,d=new Date(Date.UTC(2026,0,1,12,4,n*3)),ts=d.toISOString().slice(11,19);
  var r=document.createElement('div');r.className='rw';r.style.cssText='position:absolute;left:0;right:0;top:0;height:36px;transition:transform .5s cubic-bezier(.22,1,.36,1),opacity .5s;transform:translateY(-36px);opacity:0;background:#fff;font-size:12px';
  r.innerHTML=bad?'<span style="font-weight:600;white-space:nowrap">card.declined<\/span><span class="v">'+tg('wn','Unusual','warn')+'<\/span>':'<span>'+ev[n%ev.length]+'<\/span><span class="v mu">'+ts+'<\/span>';
  box.insertBefore(r,box.firstChild);requestAnimationFrame(function(){var rs=box.children;for(var i=0;i<rs.length;i++){rs[i].style.transform='translateY('+(i*36)+'px)';rs[i].style.opacity=i>2?0:1}});
  while(box.children.length>6)box.removeChild(box.lastChild)}
 for(var i=0;i<4;i++)row();if(RM)return null;T=setInterval(row,1300);return function(){clearInterval(T)}}];

X.board=['<div class="sm cd" style="width:208px"><div class="hd">Board pack · Mar'+tg('bl','Today','tick')+'<\/div>'+
 [['Revenue','$182k'],['Net retention','108%'],['Runway','21 mo']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'<\/span><span class="v" style="font-weight:600">'+r[1]+'<\/span><\/div>'}).join('')+
 '<div style="display:flex;gap:4px;padding:8px 10px 10px;flex-wrap:wrap">'+['Board','Investors'].map(function(s){return '<span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'<\/svg>'+s+'<\/span>'}).join('')+'<\/div><\/div>',240,176,function(el){var f=el.querySelectorAll('.fade');
 if(RM){f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},200+i*220))})},6500)}];

X.prod=['<div class="sm cd" style="width:208px"><div class="hd">Signup funnel<small>30 days<\/small><\/div><div style="padding:4px 12px 12px">'+
 [['Visited','100%',1],['Signed up','46%',.46],['Activated','19%',.19,1],['Returned','14%',.14]].map(function(r){return '<div style="display:grid;grid-template-columns:62px 1fr 32px;align-items:center;gap:8px;padding:6px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'<\/span><span class="bar"><i style="--w:'+r[2]+(r[3]?';background:#172C50':'')+'"><\/i><\/span><span style="text-align:right;font-weight:600">'+r[1]+'<\/span><\/div>'}).join('')+
 '<div style="margin-top:6px">'+tg('wn','Biggest drop','warn')+'<\/div><\/div><\/div>',240,180,function(el){
 if(RM){el.classList.add('on-v');return null}return loopT(function(T){el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250))},6000)}];

X.embed=['<div class="sm cd" style="width:208px;overflow:hidden"><div style="display:flex;align-items:center;gap:5px;padding:8px 10px;border-bottom:1px solid rgba(23,44,80,.07)"><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"><\/i><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"><\/i><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"><\/i><span class="mu" style="margin-left:6px;font:500 12px/1 Inter">yourproduct.com/reports<\/span><\/div>'+
 '<div style="padding:10px 12px 12px"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><span class="ch" style="height:28px;padding:0 10px;font-size:12px"><span class="who">Customer A<\/span><\/span>'+tg('bl','Own data','lock')+'<\/div>'+
 '<div class="bars" style="display:flex;align-items:flex-end;gap:8px;height:64px;padding:0 2px;border-bottom:1px solid rgba(23,44,80,.1)">'+[0,1,2,3,4,5].map(function(){return '<i style="flex:1;border-radius:3px 3px 0 0;background:#9DB7FB;transition:height .7s cubic-bezier(.22,1,.36,1)"><\/i>'}).join('')+'<\/div><\/div><\/div>',240,170,function(el){
 var w=el.querySelector('.who'),b=el.querySelectorAll('.bars i'),H=[[26,44,38,56,50,62],[52,32,60,40,34,48],[20,34,30,40,54,44]],k=0,T;
 function set(){w.textContent='Customer '+'ABC'[k];b.forEach(function(x,i){x.style.height=H[k][i]+'px';x.style.background=i==5?'#172C50':'#9DB7FB'})}
 set();if(RM)return null;T=setInterval(function(){k=(k+1)%3;set()},2600);return function(){clearInterval(T)}}];

X.mig=['<div class="sm cd" style="width:240px"><div class="hd">Old vs new<small>daily check<\/small><\/div>'+
 '<div class="rw mu" style="font:500 12px/1 Inter;padding:7px 12px"><span style="width:62px">Metric<\/span><span style="width:56px;text-align:right">Old<\/span><span style="width:56px;text-align:right">New<\/span><\/div>'+
 [['Revenue','128,422'],['Orders','48,912'],['Users','9,406']].map(function(r){return '<div class="rw" style="font-size:12px;padding:8px 12px"><span style="width:62px" class="mu">'+r[0]+'<\/span><span style="width:56px;text-align:right">'+r[1]+'<\/span><span style="width:56px;text-align:right">'+r[1]+'<\/span><span style="margin-left:auto">'+cb()+'<\/span><\/div>'}).join('')+
 '<div style="padding:8px 12px 12px"><span class="fade">'+tg('ok','Numbers match')+'<\/span><\/div><\/div>',240,190,function(el){var c=el.querySelectorAll('.cb'),f=el.querySelector('.fade');
 if(RM){c.forEach(function(x){x.classList.add('on')});f.classList.add('on');return null}
 return loopT(function(T){c.forEach(function(x){x.classList.remove('on')});f.classList.remove('on');c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},500+i*500))});T.push(setTimeout(function(){f.classList.add('on')},2100))},6000)}];

X.priv=['<div class="sm" style="position:relative;width:218px;height:278px">'+
 '<div class="ch" style="position:absolute;left:0;top:0;height:30px;padding:0 10px 0 4px;font-size:12px">'+ic('users')+'Viewing as <b style="margin-left:3px">Analyst<\/b><\/div>'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:42px"><div class="hd">customers<small>row 2,481<\/small><\/div>'+
 [['Name','Priya Raman'],['Email','priya@mail.com'],['Phone','+1 415 555 0142'],['Card','4111 2222 3333 4242']].map(function(r,i){return '<div class="rw" style="font-size:12px;padding:8px 12px"><span class="mu" style="width:38px">'+r[0]+'<\/span><span class="pv" style="font-variant-numeric:tabular-nums;white-space:nowrap">'+r[1]+'<\/span>'+(i<4?'<span class="v lk2" style="opacity:0;transition:opacity .3s">'+ic('lock')+'<\/span>':'')+'<\/div>'}).join('')+
 '<\/div><div style="position:absolute;left:0;bottom:0;display:flex;gap:6px">'+tg('bl','Read logged · 10:42','tick')+'<\/div><\/div>',218,278,function(el){
 var R=['Priya Raman','priya@mail.com','+1 415 555 0142','4111 2222 3333 4242'],M=['P•••• R••••','p••••@mail.com','+1 ••• ••• 0142','•••• •••• •••• 4242'],v=el.querySelectorAll('.pv'),l=el.querySelectorAll('.lk2');
 if(RM){R.forEach(function(_,i){v[i].textContent=M[i];l[i].style.opacity=1});return null}
 return loopT(function(T){R.forEach(function(_,i){var x=v[i];x.textContent=R[i];l[i].style.opacity=0;
  T.push(setTimeout(function(){var k=0,iv=setInterval(function(){k++;x.textContent=M[i].slice(0,k)+R[i].slice(k);if(k>=M[i].length){clearInterval(iv);l[i].style.opacity=1}},30);T.push(iv)},700+i*450))})},7000)}];


/* mount a sample; closed boxes share one scale so text is the same size in every box */
var boxes=[];
function natural(box){var el=box._el;return [el.offsetWidth,el.offsetHeight]}
function fitAll(){var sc=1,m=mob.matches;boxes.forEach(function(b){if(m||!b.isConnected||b.parentNode.classList.contains('open')||!b.clientWidth)return;var n=natural(b);sc=Math.min(sc,(b.clientWidth-24)/n[0],(b.clientHeight-24)/n[1])});
 boxes.forEach(function(b){if(!b.isConnected)return;var s=sc,w=b._w,op=b.parentNode.classList.contains('open'),n=natural(b);
  if(m&&!op){var cw0=b.clientWidth,S=Math.max(.68,Math.min(.9,(cw0-12)/(n[0]*.74))),sw=n[0]*S,sh=n[1]*S,cw=b.clientWidth,ch=b.clientHeight,cx=sw>cw-12,cy=sh>ch-12;w.style.left='0';w.style.top='0';w.style.transformOrigin='0 0';
   w.style.transform='translate('+(cx?12:Math.round((cw-sw)/2))+'px,'+(cy?12:Math.round((ch-sh)/2))+'px) scale('+S+')';b.classList.toggle('cx',cx);b.classList.toggle('cy',cy);return}
  w.style.left=w.style.top=w.style.transformOrigin='';b.classList.remove('cx','cy');
  if(op){s=Math.min(1.15,(b.clientWidth-(m?24:48))/n[0],(b.clientHeight-(m?24:32))/n[1])}w.style.transform='translate(-50%,-50%) scale('+Math.max(.5,s)+')'})}
var fitQ=0;function queueFit(){if(fitQ)return;fitQ=requestAnimationFrame(function(){fitQ=0;fitAll();place()})}
var ro=new ResizeObserver(queueFit);
function mount(box,key){var x=X[key],w=document.createElement('div');w.className='t-sc';w.innerHTML=x[0];box.appendChild(w);var el=w.firstChild,stop=null;box._w=w;box._el=el;boxes.push(box);ro.observe(box);queueFit();
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!stop&&x[3])stop=x[3](el)||function(){};})},{threshold:.3});io.observe(box);box._kill=function(){io.disconnect();ro.unobserve(box);if(stop)stop()}}

/* tiles */
var SH={"ai": "Data your AI features run on.", "live": "Live events, ready in seconds.", "priv": "Ready for regulated buyers.", "board": "Numbers the board can trust.", "wh": "All your data, on time.", "prod": "See where users drop off.", "embed": "Reports your customers see.", "mig": "Move with no gap in reporting."},FB=["#contact", "Talk to a data specialist"];
var host=document.getElementById('rk-bento');if(!host||host.shadowRoot)return;var PRE=host.getAttribute('data-pre')||'build',root=host.attachShadow({mode:'open'});root.innerHTML='<style>'+CSS+'<\/style><div class="bg" id="bg"><\/div>';
var g=root.getElementById('bg'),tiles=[],openI=-1,kb=false;
D.forEach(function(d,i){var t=document.createElement('article');t.className='t p'+(i+1)+[' w',' s',' s',' w',' s',' s',' tl',' w'][i];t.id=PRE+'-'+d[0];
 var lk=d[6]||FB;
 t.innerHTML='<div class="t-v" aria-hidden="true"><\/div>'+
  '<div class="t-tx" data-n="'+String(i+1).padStart(2,'0')+'"><h3 class="t-n">'+d[1]+'<\/h3><button class="pm" aria-expanded="false" aria-controls="x-'+d[0]+'" aria-label="Open '+d[1]+'"><\/button><p class="t-s">'+SH[d[0]]+'<\/p><p class="t-o">'+d[2]+'<\/p><p class="t-b">Often built with<b>'+d[5]+'<\/b><\/p><\/div>'+
  '<div class="t-x" id="x-'+d[0]+'"><div class="x-hd"><div><p class="x-c">'+String(i+1).padStart(2,'0')+' of 08<\/p><h3 class="x-n">'+d[1]+'<\/h3><\/div><button class="pm" aria-expanded="true" aria-label="Close '+d[1]+'"><\/button><\/div>'+
  '<p class="x-o">'+d[2]+'<\/p><div class="x-li"><p class="lbl">What we build<\/p><ul class="x-ul">'+d[3].map(function(s){return '<li>'+s+'<\/li>'}).join('')+'<\/ul><\/div>'+
  '<div class="x-ai"><p class="lbl">Where AI helps<\/p><p>'+d[4]+'<\/p><\/div>'+
  '<div class="x-tw"><p class="lbl">Often built with<\/p><div class="x-tl">'+d[5].split(' · ').map(function(s){return '<span>'+s+'<\/span>'}).join('')+'<\/div><\/div>'+
  '<div class="x-f"><div class="x-nv"><button class="ib x-p" aria-label="Previous"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/><\/svg><\/button><button class="ib x-n2" aria-label="Next"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/><\/svg><\/button><\/div><a class="lk" href="'+lk[0]+'"><span>'+lk[1]+'<\/span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5"/><\/svg><\/a><\/div><\/div>';
 g.appendChild(t);tiles.push(t);mount(t.querySelector('.t-v'),d[0]);
 t.addEventListener('click',function(e){kb=e.detail===0;if(e.target.closest('a'))return;if(!mob.matches){if(e.target.closest('.x-hd .pm')){ovClose();return}if(e.target.closest('.x-p')){ovStep(-1);return}if(e.target.closest('.x-n2')){ovStep(1);return}if(e.target.closest('.t-x'))return;ovOpen(i);return}if(e.target.closest('.t-x .pm')){toggle(-1);return}if(e.target.closest('.x-p')){toggle((i+D.length-1)%D.length);return}if(e.target.closest('.x-n2')){toggle((i+1)%D.length);return}if(openI!==i)toggle(i)})});

/* the box grows into a full-width section; every other box slides to its new place (FLIP) */

/* desktop/tablet open: a copy of the box grows from the box's own outline to fill the grid */
var mob=matchMedia('(max-width:599px)'),cur=-1;
/* focus layout: the opened box takes most of the grid's own footprint; the others become a list beside it */
function flip(before){if(RM)return;tiles.forEach(function(t,k){var a=before[k],b=t.getBoundingClientRect();if(!b.width)return;
 t.animate([{transformOrigin:'0 0',transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+(a.width/b.width)+','+(a.height/b.height)+')'},{transformOrigin:'0 0',transform:'none'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
 [].forEach.call(t.children,function(c){c.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:620,easing:'linear'})})})}
var rt=document.createElement('i');rt.className='rt';var rl=document.createElement('i');rl.className='rl';g.appendChild(rt);g.appendChild(rl);
function place(){if(cur<0||!curEl.isConnected)return;rl.style.top=curEl.offsetTop+'px';rl.style.height=curEl.offsetHeight+'px'}
var curEl=document.createElement('div');curEl.className='t cur';curEl.setAttribute('aria-hidden','true');
var swT=0;
function ovOpen(i){if(cur===i)return;var before=rects(),sw=cur>=0;if(!sw)g.style.height=Math.min(g.offsetHeight,innerWidth<=980?1000:innerWidth<1100?900:784)+'px';cur=i;
 g.classList.toggle('sw',sw);clearTimeout(swT);if(sw)swT=setTimeout(function(){g.classList.remove('sw')},600);
 g.classList.add('focus');tiles.forEach(function(t,k){t.classList.toggle('open',k===i);t.style.gridRow=k+1;t.querySelector('.t-tx .pm').setAttribute('aria-expanded',k===i)});
 curEl.remove();curEl.innerHTML='<div class="t-tx" data-n="'+String(i+1).padStart(2,'0')+'"><p class="t-n">'+D[i][1]+'<\/p><p class="t-o">'+SH[D[i][0]]+'<\/p><\/div>';curEl.style.gridRow=i+1;g.insertBefore(curEl,tiles[i]);var first=!rl.style.height;if(first){rl.style.transition='none'}place();if(first){rl.offsetWidth;rl.style.transition=''}
 
 if(!sw){flip(before);var gt=g.getBoundingClientRect();if(gt.top<72||gt.bottom>innerHeight+200)scrollTo({top:scrollY+gt.top-96,behavior:RM?'auto':'smooth'})}
 if(kb)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true})}
function ovClose(){if(cur<0)return;g.classList.remove('sw');var before=rects(),i=cur;cur=-1;rl.style.height='';g.classList.remove('focus');g.style.height='';
 curEl.remove();tiles.forEach(function(t){t.classList.remove('open');t.style.gridRow='';t.querySelector('.t-tx .pm').setAttribute('aria-expanded','false')});flip(before);
 if(kb)tiles[i].querySelector('.t-tx .pm').focus({preventScroll:true})}
function ovStep(n){ovOpen((cur+n+D.length)%D.length)}
document.addEventListener('keydown',function(e){if(cur<0||mob.matches)return;if(e.key==='Escape'){kb=true;ovClose()}if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();ovStep(1)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();ovStep(-1)}});
mob.addEventListener('change',function(){if(cur>=0){kb=false;ovClose()}if(openI>=0)toggle(-1);tiles.forEach(function(t){t.classList.remove('solo')});queueFit()});
function rects(){return tiles.map(function(t){return t.getBoundingClientRect()})}
function toggle(i){
 var before=rects(),prev=openI,anc=i>=0?i:prev,aTop=anc>=0?before[anc].top:0;openI=i;
 // 1. lay out with everything closed, to find the row the clicked box sits in
 g.classList.remove('ho');tiles.forEach(function(t,k){t.classList.remove('open','solo');t.style.order=k*2});
 if(i>=0){var c=rects(),f=i;for(var j=0;j<i;j++)if(Math.abs(c[j].top-c[i].top)<2){f=j;break}
  // 2. the box takes the start of its own row and grows to full width there
  tiles[i].style.order=f*2-1;tiles[i].classList.add('open');
  var pend=null;tiles.slice().sort(function(a,b){return a.style.order-b.style.order}).forEach(function(t){var full=t.classList.contains('open')||t.classList.contains('p1')||t.classList.contains('p4');if(full){if(pend)pend.classList.add('solo');pend=null}else if(pend)pend=null;else pend=t});if(pend)pend.classList.add('solo')}
 fitAll();
 g.classList.toggle('ho',i>=0);
 tiles.forEach(function(t,k){t.querySelectorAll('.t-tx .pm').forEach(function(b){b.setAttribute('aria-expanded',k===i)})});
 // 3. keep the box where the eye is: no page jump
 if(anc>=0){var nt=tiles[anc].getBoundingClientRect().top,want=Math.max(16,Math.min(aTop,88));scrollTo({top:scrollY+nt-want,behavior:'instant'})}
 if(RM){if(kb&&i>=0)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true});return}
 // 4. every box slides from where it was; the opened box grows out of its old outline
 tiles.forEach(function(t,k){var a=before[k],b=t.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
  if(k===i){t.style.zIndex=2;t.animate([{clipPath:'inset(0 '+Math.max(0,b.width-a.width)+'px '+Math.max(0,b.height-a.height)+'px 0 round 20px)',transform:'translate('+dx+'px,'+dy+'px)'},{clipPath:'inset(0 0 0 0 round 20px)',transform:'none'}],{duration:720,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=function(){t.style.zIndex=''}}
  else if(dx||dy){t.animate([{transform:'translate('+dx+'px,'+dy+'px)',opacity:.4},{opacity:.85,offset:.6},{transform:'none',opacity:1}],{duration:720,easing:'cubic-bezier(.22,1,.36,1)'})}
  if(k===prev&&k!==i)t.querySelector('.t-tx').animate([{opacity:0},{opacity:1}],{duration:450,delay:200,fill:'backwards'})});
 if(kb){if(i>=0)tiles[i].querySelector('.x-hd .pm').focus({preventScroll:true});else if(prev>=0)tiles[prev].querySelector('.t-tx .pm').focus({preventScroll:true})}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&openI>=0){kb=true;toggle(-1)}});
})();
