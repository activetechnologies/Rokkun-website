/* Rokkun phone and tablet · page 6 · interactions. Engine shared with page 1 (m4.js); page parts below it. */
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

/* ================= page 6 parts ================= */
var TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
function vis6(el,fn){if(!el)return;new IntersectionObserver(function(es){fn(es[0].isIntersecting)},{threshold:.3}).observe(el)}

/* hero must fit one screen with its facts band: drop the card when it can't */
(function(){var c=$('#lpc');if(!c)return;function fit(){hx.classList.remove('tight');if(hx.offsetHeight>innerHeight+1)hx.classList.add('tight')}fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* hero: the order system moves to its new build one part at a time; people keep using it, rollback stays ready */
(function(){var c=$('#lpc');if(!c)return;
 var R=[['Order screens','Used by 640 people'],['Billing','Used by 212 people'],['Reports','38 reports'],['Warehouse database','1.2M rows']];
 var l=$('#lpl'),bar=$('#hx6b'),t=$('#hx6t'),T,on=false,HMK='<i class="sm4" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="r" cx="8" cy="8" r="6"/><circle class="a" cx="8" cy="8" r="6" pathLength="100"/><path class="k" d="M5.2 8.3l1.9 1.9 3.8-4" pathLength="10"/></svg></i>';
 function foot(n){bar.style.setProperty('--w',(n/R.length*100)+'%');t.textContent=n?(n+' of '+R.length+' parts on the new system · Rollback ready'):'Rollback ready'}
 function fill(done){l.innerHTML=R.map(function(r){return '<li><div class="nm"><b>'+r[0]+'</b><small>'+r[1]+'</small></div><span class="tg2'+(done?' nws6':'')+'">'+HMK+'<span>'+(done?'New system':'Old system')+'</span></span></li>'}).join('');foot(done?R.length:0)}
 if(RM){fill(true);return}
 function step(k){if(document.hidden||!on){T=setTimeout(function(){step(k)},800);return}var li=$$('li',l);
  if(k===li.length){T=setTimeout(function(){fill(false);T=setTimeout(function(){step(0)},900)},3400);return}
  var x=li[k],g=$('.tg2',x);g.style.setProperty('--d','1100ms');g.classList.add('run');$('span',g).textContent='Moving';
  T=setTimeout(function(){x.classList.add('scan');g.className='tg2 nws6';$('span',g).textContent='New system';foot(k+1);T=setTimeout(function(){step(k+1)},700)},1100)}
 fill(false);vis6(c,function(v){on=v});T=setTimeout(function(){step(0)},1600)})();

/* why modernise now: the health check's findings arrive one by one; each "usually fits" chip opens that option below */
(function(){var b=$('#hc7');if(!b)return;if(RM)b.classList.add('go');else onView(b,function(){b.classList.add('go')},.2);
 $$('.hc7-f a',b).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var k=+a.dataset.op;if(window.OP7)OP7.open(k,true)})})})();

/* four options: one open at a time */
(function(){var b=$('#op7');if(!b)return;var it=$$('.op7-i',b);
 function open(k,go){it.forEach(function(x,i){var on=i===k;x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on)});
  if(go)setTimeout(function(){it[k].scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})},60)}
 it.forEach(function(x,i){$('button',x).addEventListener('click',function(){if(x.classList.contains('on')){x.classList.remove('on');$('button',x).setAttribute('aria-expanded','false')}else open(i,false);buzz(5)})});
 window.OP7={open:open}})();

/* What we do: this page's three samples */
var VZ={};
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0;
 /* 01 map: each part gets its verdict */
 (function(){var v=$('.vz-map',o),tg=$$('.v6',v),T;
  function all(){tg.forEach(function(t){t.classList.add('on')})}
  function run(){tg.forEach(function(t){t.classList.remove('on')});var k=0;(function f(){if(k===tg.length){T=setTimeout(run,2800);return}tg[k++].classList.add('on');T=setTimeout(f,480)})()}
  VZ.map={start:function(){clearTimeout(T);T=setTimeout(run,300)},stop:function(){clearTimeout(T);all()}}})();
 /* 02 old screen, new screen: tests that match the old system count up */
 (function(){var n=$('#re6n',o),T,raf;
  function run(){var t0=performance.now();cancelAnimationFrame(raf);(function f(t){var p=Math.min(1,(t-t0)/1800);n.textContent=Math.round(412*(1-Math.pow(1-p,3)));if(p<1)raf=requestAnimationFrame(f);else T=setTimeout(run,3200)})(t0)}
  VZ.re={start:function(){clearTimeout(T);run()},stop:function(){clearTimeout(T);cancelAnimationFrame(raf);n.textContent='412'}}})();
 /* 03 migration rehearsal: one flagged invoice is fixed, then every row matches */
 (function(){var r=$('#mg6r',o),n=$('#mg6n',o),s=$('#mg6s',o),T=[];
  function clr(){T.forEach(clearTimeout);T=[]}
  function done(){n.textContent='382,115';s.className='ok';s.textContent='Match';r.classList.remove('flg6')}
  function run(){clr();n.textContent='382,114';s.className='bad';s.textContent='1 flagged';r.classList.add('flg6');
   T.push(setTimeout(function(){s.className='fx';s.textContent='Fixing'},1400));T.push(setTimeout(done,2600));T.push(setTimeout(run,7000))}
  VZ.mg={start:function(){run()},stop:function(){clr();done()}}})();
 var keys=['map','re','mg'];function sync(){keys.forEach(function(kk,i){if(vis&&i===act&&!RM)VZ[kk].start();else VZ[kk].stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o)})();

/* how we work: the rail fills as the timeline scrolls past; each step lights up and its users bar fills when reached */
(function(){var b=$('#tl7');if(!b)return;var it=$$('.tl7-i',b);
 if(RM){b.style.setProperty('--p',1);it.forEach(function(x){x.classList.add('on')});return}
 job(b,function(r){var y=VH*.62,p=CL((y-r.top)/r.height);b.style.setProperty('--p',p.toFixed(3));it.forEach(function(x){var t=x.getBoundingClientRect().top+16;x.classList.toggle('on',t<y)})})})();

/* your data: the rehearsal bars grow once on screen */
(function(){var b=$('#rh7');if(!b)return;if(RM)b.classList.add('go');else onView(b,function(){b.classList.add('go')},.35)})();

/* lower risk: compare Rokkun with one alternative at a time */
(function(){var b=$('#cp7');if(!b)return;var tb=$$('.cp7-tb button',b),pill=$('.cp7-tb>i',b),n=$('#cp7n');
 function set(k){tb.forEach(function(x,i){x.setAttribute('aria-selected',i===k)});pill.style.setProperty('--k',k);n.textContent=tb[k].getAttribute('aria-label');$$('.cp7-o span',b).forEach(function(s){s.hidden=+s.dataset.k!==k})}
 tb.forEach(function(x,i){x.addEventListener('click',function(){set(i);buzz(5)})});set(0)})();

/* case study: before and after */
(function(){var b=$('#cs6');if(!b)return;var bt=$$('.sg2 button',b),pill=$('.sg2>i',b);
 function set(v){bt.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===v)});$$('.cs6-l',b).forEach(function(l){l.hidden=l.dataset.v!==v});pill.style.transform=v==='after'?'translateX(100%)':''}
 bt.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.v);buzz(5)})});set('after')})();

/* ===== page 6 phone v3 (18 Dec 2026) ===== */
/* pinned stage helper: scroll progress through a tall wrapper picks one of N steps; short screens and reduced motion get a plain list */
function pin8(root,N,onP){if(!root)return;var st=root.firstElementChild;
 function mode(){var ls=RM||VH<700;root.classList.toggle('ls',ls);return ls}
 var ls=mode();addEventListener('resize',function(){ls=mode()});
 job(root,function(r){if(ls)return;var span=r.height-(VH-72);var p=CL((72-r.top)/Math.max(1,span));onP(p,Math.min(N-1,Math.floor(p*N*.999)))});
 return function(){return ls}}

/* 2 · System X-ray */
(function(){var R=$('#xr8');if(!R)return;var cs=$$('.xr8-c',R),pg=$$('.xr8-pg i',R),scr=$('.xr8-scr',R),zs=$$('[data-z]',scr),scan=$('.xr8-scan',R);
 var ZONE=[0,1,2,3],cur=-1;
 function zone(k){return zs.filter(function(z){return +z.dataset.z===ZONE[k]})[0]}
 function show(k){if(k===cur)return;cur=k;R.classList.add('go');
  cs.forEach(function(c,i){c.classList.toggle('on',i===k)});pg.forEach(function(g,i){g.classList.toggle('on',i<=k)});
  zs.forEach(function(z){z.classList.remove('hot')});for(var i=0;i<k;i++){var s=zone(i);if(s)s.classList.add('seen')}
  var z=zone(k);if(z){z.classList.add('hot');z.classList.add('seen');scan.style.setProperty('--sy',(z.offsetTop+z.offsetHeight/2)+'px')}buzz(6)}
 var isList=pin8(R,4,function(p,k){show(k)});
 if(isList&&isList())cs.forEach(function(c){c.classList.add('on')});else show(0);
 $$('.xr8-f a',R).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=$('#op9');if(t)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});if(window.OP9)OP9.open(+a.dataset.op,true)})})})();

/* 3 · Four options: one system morphs to show each option; the picker is a 2x2 grid; it advances by itself until someone taps */
(function(){var R=$('#op9');if(!R)return;var bs=$$('.op9-b',R),ds=$$('.op9-d',R),ts=$$('.op9-t',R),st=$('.op9-st',R),cn=$('.op9-cnt b',R),
 M=['keep','stage','repl','ret'],ST=['Stays as it is, wrapped in APIs','Moves to the new build a part at a time','Rebuilt as your own software','Switched off, with the data archived'],
 cur=0,user=false,vis=false,tk=0,n=0;
 function open(k,byUser){if(byUser)user=true;cur=k;R.dataset.m=M[k];st.textContent=ST[k];
  bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false')});ds.forEach(function(d,i){d.hidden=i!==k});
  ts.forEach(function(t){t.classList.remove('nw9','gone')});n=0;cn.textContent='0';if(byUser)buzz(6)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){open(i,true)})});
 new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.3}).observe(R);
 setInterval(function(){if(!vis||document.hidden)return;tk++;
  if(M[cur]==='stage'){n=(n+1)%8;var m=Math.min(6,n);ts.forEach(function(t,i){t.classList.toggle('nw9',i<m)});cn.textContent=m}
  if(M[cur]==='ret'){var g=ts.filter(function(t){return !t.classList.contains('gone')});if(g.length)g[0].classList.add('gone');else if(tk%3===0)ts.forEach(function(t){t.classList.remove('gone')})}
  if(!user&&!RM&&tk%7===0)open((cur+1)%4)},900);
 window.OP9={open:open}})();

/* 5 · Traffic shift */
(function(){var R=$('#ts8');if(!R)return;var cs=$$('.ts8-c',R),og=$('.ts8-old .ts8-g',R),ng=$('.ts8-gn',R),old=$('.ts8-old',R),
 pc=$('.ts8-pc',R),tn=$('.ts8-tn',R),fo=$('.ts8-fo',R),fn=$('.ts8-fn',R),parts=$$('.ts8-p',R),cur=-1,moved=0;
 function flip(fn2){var a=parts.map(function(p){return p.getBoundingClientRect()});fn2();
  if(RM)return;parts.forEach(function(p,i){var b=p.getBoundingClientRect(),dx=a[i].left-b.left,dy=a[i].top-b.top;if(!dx&&!dy)return;
   p.style.transition='none';p.style.transform='translate('+dx+'px,'+dy+'px)';p.offsetWidth;p.style.transition='transform .55s cubic-bezier(.22,1,.36,1)';p.style.transform=''})}
 function setMoved(m){if(m===moved)return;flip(function(){parts.forEach(function(p,i){var tgt=i<m?ng:og;if(p.parentNode!==tgt)tgt.appendChild(p)})});moved=m;if(m)buzz(4)}
 function share(s){pc.textContent=Math.round(s*100);fo.style.setProperty('--s',s);fn.style.setProperty('--s',s)}
 var rl=$$('.ts8-rl li',R);function step(k){if(k===cur)return;cur=k;cs.forEach(function(c,i){c.classList.toggle('on',i===k)});rl.forEach(function(g,i){g.classList.toggle('on',i===k);g.classList.toggle('dn',i<k)});
  R.classList.toggle('pl',k>=1);old.classList.toggle('off',k===3)}
 var isList=pin8(R,4,function(p,k){step(k);
  tn.textContent=Math.round(412*CL(p*4));
  var m=k<2?0:k===2?Math.round(CL((p-.5)*4)*6):6;setMoved(m);share(k===3?1:m/6)});
 if(isList&&isList()){cs.forEach(function(c){c.classList.add('on')});R.classList.add('pl');
  /* list mode: the diagram plays once when it comes into view */
  var v=$('.ts8-v',R);onView(v,function(){tn.textContent='412';if(RM){setMoved(6);share(1);old.classList.add('off');return}
   var m=0;var t=setInterval(function(){m++;setMoved(m);share(m/6);if(m>=6){clearInterval(t);setTimeout(function(){old.classList.add('off')},600)}},700)},.4)}
 else step(0)})();

/* 6 · Reconciliation run */
(function(){var R=$('#rc8');if(!R)return;var tabs=$$('.rc8-tb button',R),rows=$$('.rc8-r',R),pct=$('.rc8-pct',R),fill=$('.rc8-fill',R),vd=$('.rc8-vd',R),
 RS=R.dataset.r.split(',').map(Number),run=-1,timers=[],auto=true;
 function fmt(n){return n.toLocaleString('en-GB')}
 function clear(){timers.forEach(clearTimeout);timers=[]}
 function count(el,to,ms){if(RM){el.textContent=typeof to==='number'&&to%1?to.toFixed(1):fmt(to);return}var t0=performance.now(),dec=to%1!==0;
  (function f(t){var q=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-q,3),v=to*e;el.textContent=dec?v.toFixed(1):fmt(Math.round(v));if(q<1)requestAnimationFrame(f)})(t0)}
 function go(k){clear();run=k;tabs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false')});R.classList.remove('ok');
  vd.textContent='of records match';fill.style.setProperty('--f','0%');
  rows.forEach(function(r,i){r.classList.remove('ok','bad');$('.rc8-st span',r).textContent='Checking';$('.rc8-why',r).textContent='';$('.rc8-new',r).textContent='0';
   var n=+r.dataset.n.split(',')[k],o=+r.dataset.o,w=r.dataset.w.split('|')[k];
   timers.push(setTimeout(function(){count($('.rc8-new',r),n,700);
    timers.push(setTimeout(function(){var ok=n===o;r.classList.add(ok?'ok':'bad');$('.rc8-st span',r).textContent=ok?'Match':'Fix';if(!ok)$('.rc8-why',r).textContent=w},RM?0:720))},RM?0:i*260))});
  var tot=RM?0:rows.length*260+800;
  timers.push(setTimeout(function(){count(pct,RS[k],600);fill.style.setProperty('--f',Math.max(4,(RS[k]-95)/5*100)+'%');
   var pass=RS[k]>=100;R.classList.toggle('ok',pass);vd.textContent=pass?'of records match. Passed, ready for cutover':'of records match. Below threshold, fix and run again';if(pass)buzz(10);
   if(auto&&k<2)timers.push(setTimeout(function(){go(k+1)},2400))},tot))}
 tabs.forEach(function(b,i){b.addEventListener('click',function(){auto=false;go(i)})});
 if(RM){auto=false;go(2)}else onView(R,function(){go(0)},.35)})();

/* 8 · In practice: before/after drag */
(function(){var R=$('#ba8');if(!R)return;var c=$('.ba8-cmp',R),inp=$('.ba8-in',R),touched=false,drag=false;
 function set(v){v=Math.max(4,Math.min(96,v));c.style.setProperty('--x',v+'%');inp.value=Math.round(v)}
 function at(e){var r=c.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)}
 c.addEventListener('pointerdown',function(e){touched=true;drag=true;at(e)});
 addEventListener('pointermove',function(e){if(drag)at(e)},{passive:true});
 addEventListener('pointerup',function(){drag=false});addEventListener('pointercancel',function(){drag=false});
 inp.addEventListener('input',function(){touched=true;set(+inp.value)});
 inp.style.pointerEvents='none';
 if(!RM)onView(c,function(){var seq=[[0,50],[700,82],[1500,18],[2300,50]];seq.forEach(function(s){setTimeout(function(){if(!touched){c.style.transition='none';
   var from=parseFloat(getComputedStyle(c).getPropertyValue('--x'))||50,to=s[1],t0=performance.now();(function f(t){if(touched)return;var q=Math.min(1,(t-t0)/600),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;set(from+(to-from)*e);if(q<1)requestAnimationFrame(f)})(t0)}},s[0])})},.5)})();

/* 7 · Risk register: ticks land in turn; each row opens how others handle it */
(function(){var R=$('#rg8');if(!R)return;if(RM)R.classList.add('in');else onView(R,function(){R.classList.add('in')},.2);
 $$('.rg8-tg',R).forEach(function(b){var o=document.getElementById(b.getAttribute('aria-controls'));b.addEventListener('click',function(){var on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on?'true':'false');o.hidden=!on})})})();

/* 2 · Why modernise now: each exchange plays like a chat (typing, then the message), then its sign lands */
(function(){var R=$('#cv9');if(!R)return;var xs=$$('.cv9-x',R);
 $$('.cv9-f a',R).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=$('#op9');if(t)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});if(window.OP9)OP9.open(+a.dataset.op,true)})});
 if(RM)return;
 xs.forEach(function(x){x.classList.add('pre');var ms=$$('.cv9-m',x),ty=$('.cv9-ty',x);
  onView(x,function(){var t=0;ms.forEach(function(m,j){var wait=j===0?150:900;
    if(j>0)setTimeout(function(){x.insertBefore(ty,m);ty.classList.toggle('out',m.classList.contains('cv9-out'));ty.classList.add('on')},t+200);
    t+=wait+(j>0?200:0);
    setTimeout(function(){ty.classList.remove('on');m.classList.add('cv9-on');if(j>0)buzz(4)},t)});
   setTimeout(function(){x.classList.add('done')},t+450)},.35)})})();

/* 2 · Why modernise now: the gap widens with the scroll; each sign lands in the gap */
(function(){var R=$('#gp9');if(!R)return;var cr=$('.gp9-cr',R),ms=$('.gp9-ms',R),yr=$('.gp9-yr',R),gl=$('.gp9-gl',R),mk=$$('.gp9-mk',R),cs=$$('.gp9-c',R),
 W=340,H=190,Y0=160,last=-1,lastK=-1;
 function need(t){return Y0-138*Math.pow(t,1.5)}function have(t){return Y0-12*Math.min(t,.25)/.25}
 function draw(t){t=Math.max(.04,Math.min(1,t));cr.setAttribute('width',(W*t).toFixed(1));
  var x=W*t,a=need(t),b=have(t);ms.setAttribute('x1',x);ms.setAttribute('x2',x);ms.setAttribute('y1',a+4);ms.setAttribute('y2',b-2);
  yr.textContent=t>=.995?'Today':String(2009+Math.round(17*t));
  gl.style.left=(t*100)+'%';gl.style.top=((b-13)/H*100)+'%';gl.classList.toggle('on',t>.3);
  var k=0;cs.forEach(function(c,i){if(+c.dataset.t<=t+.001)k=i});
  mk.forEach(function(m,i){m.classList.toggle('on',+m.dataset.t<=t+.001);m.classList.toggle('cur',i===k-1)});
  if(k!==lastK){lastK=k;cs.forEach(function(c,i){c.classList.toggle('on',i===k)});if(k)buzz(5)}}
 $$('.gp9-f a',R).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=$('#op9');if(t)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});if(window.OP9)OP9.open(+a.dataset.op,true)})});
 var isList=pin8(R,5,function(p){draw(p)});
 if(isList&&isList()){draw(1);cs.forEach(function(c){c.classList.add('on')});mk.forEach(function(m){m.classList.remove('cur')})}else draw(0)})();

/* 2 · Why modernise now: tick what you recognise (page 2's readiness-gap pattern) */
(function(){var sg=$('#sg');if(!sg)return;var ins=$$('.fk input',sg),n=$('#sgn'),r=$('#sgr'),m=$('.sg-m',sg),N=ins.length,
 M=['Signs your system is holding you back','One to look at first','Two to look at first','Three to look at first','Four to look at first','Five to look at first','All six. A clear case for a modernisation map'];
 ins.forEach(function(i){i.addEventListener('change',function(){var c=ins.filter(function(x){return x.checked}).length;n.textContent=c;m.style.setProperty('--k',c/N);m.classList.remove('bump');m.offsetWidth;m.classList.add('bump');r.style.opacity=0;setTimeout(function(){r.textContent=M[c];r.style.opacity=1},150);sg.classList.toggle('any',c>0);buzz(c===N?[6,40,10]:5)})})})();

/* 2 · Why modernise now: stacking question cards (earlier cards shrink and dim as later ones stack; icons draw in) */
(function(){var st=$('#ms6Stk');if(!st)return;var cs=[].slice.call(st.children),N=cs.length;
 cs.forEach(function(c){$$('.ms6-qi path,.ms6-qi circle,.ms6-qi rect',c).forEach(function(p){try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}});onView(c,function(){c.classList.add('in')},.5)});
 $$('.ms6-f',st).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=$('#op9');if(t)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});if(window.OP9)OP9.open(+a.dataset.op,true)})});
 if(RM)return;var q=false;
 function run(){q=false;if(innerWidth>=720||innerHeight<540)return;var H=innerHeight;for(var i=0;i<N-1;i++){var d=0;for(var j=i+1;j<N;j++){var t=cs[j].getBoundingClientRect().top,stick=88+j*14;d+=CL((H*.85-t)/(H*.85-stick))}cs[i].style.setProperty('--s',(1-d*.05).toFixed(4));cs[i].style.setProperty('--dk',(d*.04).toFixed(3))}}
 addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(run)}},{passive:true});addEventListener('resize',run);run()})();

/* 3 · Four options: a decision path. Answers light the path; the option it reaches opens; any end can be opened directly */
(function(){var R=$('#dp6');if(!R)return;var ns=$$('.dp6-n',R),os=$$('.dp6-o',R),lf=$$('.dp6-lf',R),rs=$('.dp6-rs',R),user=false,demo=[],tk=null,cur=-1;
 var YN={y:'Yes',n:'No'};
 function sketch(o){clearInterval(tk);var sk=$('.dp6-sk',o),ts=$$('.op9-t',sk),cn=$('.op9-cnt b',sk),m=sk.dataset.m,n=0;ts.forEach(function(t){t.classList.remove('nw9','gone')});
  if(m==='stage')tk=setInterval(function(){n=(n+1)%8;var k=Math.min(6,n);ts.forEach(function(t,i){t.classList.toggle('nw9',i<k)});cn.textContent=k},RM?4000:900);
  if(m==='ret')tk=setInterval(function(){var g=ts.filter(function(t){return !t.classList.contains('gone')});if(g.length)g[0].classList.add('gone');else{n++;if(n%3===0)ts.forEach(function(t){t.classList.remove('gone')})}},900)}
 function open(k){cur=k;os.forEach(function(o,i){var on=i===k;o.hidden=!on;o.classList.remove('in');if(on){void o.offsetWidth;o.classList.add('in');sketch(o)}});
  lf.forEach(function(b,i){b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k?'true':'false')});R.classList.toggle('has',k>=0);rs.hidden=k<0&&!$('.dp6-n.dn',R)}
 function close(){cur=-1;clearInterval(tk);os.forEach(function(o){o.hidden=true});lf.forEach(function(b){b.classList.remove('on')});R.classList.remove('has')}
 function reset(from){ns.forEach(function(n,i){if(i>=from){n.classList.remove('dn');if(i>from)n.hidden=true}});ns[from].hidden=false;close();rs.hidden=from===0}
 function answer(k,v,go){var n=ns[k];n.classList.add('dn');$('.dp6-ch span',n).textContent=YN[v];rs.hidden=false;
  if(go[0]==='q'){var nx=ns[+go[1]];nx.hidden=false;close()}else open(+go[1]);buzz(5)}
 ns.forEach(function(n,k){$$('.dp6-a button',n).forEach(function(b){b.addEventListener('click',function(){stop();answer(k,b.textContent==='Yes'?'y':'n',b.dataset.go)})});
  $('.dp6-ed',n).addEventListener('click',function(){stop();reset(k)})});
 lf.forEach(function(b,i){b.addEventListener('click',function(){stop();open(i)})});
 rs.addEventListener('click',function(){stop();reset(0)});
 function stop(){user=true;demo.forEach(clearTimeout);demo=[]}
 /* a sample path plays once on first view: yes, yes, yes -> Modernise in stages */
 if(!RM)onView(R,function(){if(user)return;var t=900;ns.forEach(function(n,k){demo.push(setTimeout(function(){if(user)return;var b=$('.dp6-a button',n);answer(k,'y',b.dataset.go)},t));t+=1300})},.45);
 window.OP9={open:function(k){stop();open(k)}}})();

/* 3 · Four options: living bento. Visuals run only while in view; a tap opens the option in the kit sheet */
(function(){var R=$('#bn6');if(!R)return;var ts=$$('.bn6-t',R),tk=null;
 new IntersectionObserver(function(es){R.classList.toggle('go',es[0].isIntersecting&&!RM)},{threshold:.15}).observe(R);
 if(RM)R.classList.add('in');else onView(R,function(){R.classList.add('in')},.15);
 function sketch(){clearInterval(tk);var sk=$('#shc .bn6-sk');if(!sk)return;var t=$$('.op9-t',sk),cn=$('.op9-cnt b',sk),m=sk.dataset.m,n=0;
  if(m==='stage')tk=setInterval(function(){if(!sh.classList.contains('on'))return clearInterval(tk);n=(n+1)%8;var k=Math.min(6,n);t.forEach(function(x,i){x.classList.toggle('nw9',i<k)});cn.textContent=k},RM?4000:900);
  if(m==='ret')tk=setInterval(function(){if(!sh.classList.contains('on'))return clearInterval(tk);var g=t.filter(function(x){return !x.classList.contains('gone')});if(g.length)g[0].classList.add('gone');else{n++;if(n%3===0)t.forEach(function(x){x.classList.remove('gone')})}},900)}
 function open(k,el){var tp=document.getElementById('bn6s'+k);if(!tp)return;ts.forEach(function(x,i){x.classList.toggle('pick',i===k)});openSheet($('.bn6-tx b',ts[k]).textContent,tp.innerHTML,el||ts[k]);sketch();buzz(6)}
 ts.forEach(function(t,k){t.addEventListener('click',function(){open(k,t)})});
 window.OP9={open:function(k){open(k)}}})();

/* v19 How we work: page 5 selectable list; tap a step to open it */
(function(){var b=document.getElementById('hw');if(!b)return;var rs=[].slice.call(b.querySelectorAll('.hw-r'));
 function set(k){rs.forEach(function(r,i){r.classList.toggle('on',i===k);r.querySelector('.hw-b').setAttribute('aria-expanded',i===k?'true':'false')})}
 rs.forEach(function(r,i){r.querySelector('.hw-b').addEventListener('click',function(){set(i);if(typeof buzz==='function')buzz(5)})});set(0)})();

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

/* Page 6 Next step (20 Dec 2026): "new growth". Unique to page 6, in place of the shared data mosaic.
   Faint outlines are the old system's parts. New lines grow up from the bottom, the way a strangler fig
   grows around its host; each part a line reaches turns into a new part. Parts no line reaches fade out
   (retired). Then small dots keep travelling up the lines. Standalone: works on desktop and phone. */
(function(){var sec=document.getElementById('contact'),cv=document.getElementById('vine');if(!sec||!cv||!cv.getContext)return;
 var x=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0,vines=[],parts=[],t=0,last=0,vis=false,started=false,
  RMv=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
  FILL=['rgba(255,230,199,.75)','rgba(205,239,243,.8)','rgba(204,221,255,.75)'],EDGE=['#F2C894','#7FD0D8','#7FA6FB'],GROW=6,RET=1.4;
 function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
 function ease(p){return p<0?0:p>1?1:1-Math.pow(1-p,3)}
 function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 function build(){var R=rnd(97),wide=W>=700,cw=wide?92:66,ch=wide?60:44,g=wide?22:14,cols=Math.max(3,Math.floor((W+g)/(cw+g))),rows=Math.max(4,Math.floor((H+g)/(ch+g))),
   ox=(W-(cols*(cw+g)-g))/2,oy=(H-(rows*(ch+g)-g))/2;parts=[];
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){if(R()<.38)continue;parts.push({x:ox+c*(cw+g),y:oy+r*(ch+g),w:cw,h:ch,k:Math.floor(R()*3),l:1+Math.floor(R()*3),at:2})}
  var n=Math.max(3,Math.round(W/(wide?150:110)));vines=[];
  for(var i=0;i<n;i++){var x0=W*(i+.5)/n+(R()-.5)*30,a=18+R()*26,f=.006+R()*.006,ph=R()*6.3,b=6+R()*8,f2=.02+R()*.015,pts=[],stop=H*(.05+R()*.35),tw=[];
   for(var y=H+12;y>=stop;y-=6)pts.push([x0+a*Math.sin(y*f+ph)+b*Math.sin(y*f2+ph*2),y]);
   for(var q=0;q<3;q++){var j=Math.floor(pts.length*(.2+.25*q+R()*.1));if(j<pts.length)tw.push({j:j,s:R()<.5?-1:1,len:14+R()*12})}
   vines.push({p:pts,tw:tw,dl:R()*.18})}
  parts.forEach(function(o){vines.forEach(function(v){var N=v.p.length;for(var j=0;j<N;j++){var p=v.p[j];if(p[0]>o.x-6&&p[0]<o.x+o.w+6&&p[1]>o.y-6&&p[1]<o.y+o.h+6){var at=v.dl+(1-v.dl)*j/N;if(at<o.at)o.at=at;break}}})})}
 function size(){W=sec.clientWidth;H=sec.clientHeight;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);build();draw()}
 function draw(){x.clearRect(0,0,W,H);var p=RMv?1:ease(t/GROW),ret=RMv?1:Math.max(0,Math.min(1,(t-GROW)/RET));
  parts.forEach(function(o){var on=o.at<=1?Math.max(0,Math.min(1,(p-o.at)/.06)):0,off=o.at>1?ret:0;
   if(on<1){x.globalAlpha=(1-on)*(1-off*.7);rr(o.x,o.y,o.w,o.h,6);x.lineWidth=1;x.strokeStyle='rgba(23,44,80,.16)';x.setLineDash([3,3]);x.stroke();x.setLineDash([]);
    x.fillStyle='rgba(23,44,80,.09)';for(var l=0;l<o.l;l++)x.fillRect(o.x+10,o.y+10+l*9,o.w*(.55-l*.12),3)}
   if(on>0){x.globalAlpha=on;rr(o.x,o.y,o.w,o.h,6);x.fillStyle=FILL[o.k];x.fill();x.lineWidth=1;x.strokeStyle=EDGE[o.k];x.stroke();
    x.fillStyle='rgba(20,61,178,.28)';for(l=0;l<o.l;l++)x.fillRect(o.x+10,o.y+10+l*9,o.w*(.55-l*.12)*on,3)}});
  x.globalAlpha=1;var gr=x.createLinearGradient(0,H,0,0);gr.addColorStop(0,'#F2C894');gr.addColorStop(.5,'#7FD0D8');gr.addColorStop(1,'#386AF8');
  x.strokeStyle=gr;x.fillStyle='#386AF8';x.lineWidth=1.6;x.lineCap='round';
  vines.forEach(function(v){var N=v.p.length,m=Math.floor(N*Math.max(0,Math.min(1,(p-v.dl)/(1-v.dl))));if(m<2)return;
   x.beginPath();x.moveTo(v.p[0][0],v.p[0][1]);for(var j=1;j<m;j++)x.lineTo(v.p[j][0],v.p[j][1]);x.stroke();
   v.tw.forEach(function(w){if(w.j>=m)return;var a=v.p[w.j],gg=Math.min(1,(m-w.j)/18),L=w.len*gg;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(a[0]+w.s*L,a[1]-L*.2,a[0]+w.s*L*.8,a[1]-L*.9);x.stroke();
    if(gg>=1){x.beginPath();x.arc(a[0]+w.s*L*.8,a[1]-L*.9,2.2,0,7);x.fill()}});
   var tip=v.p[m-1];x.beginPath();x.arc(tip[0],tip[1],2.6,0,7);x.fill();
   if(p>=1&&!RMv)for(var d=0;d<2;d++){var u=((t*.09+d*.5+v.dl*3)%1),k=Math.floor(u*(N-1)),pt=v.p[k];x.globalAlpha=Math.sin(u*Math.PI)*.9;x.beginPath();x.arc(pt[0],pt[1],2.4,0,7);x.fill();x.globalAlpha=1}})}
 function loop(n){requestAnimationFrame(loop);if(!vis)return;if(last)t+=Math.min(.05,(n-last)/1000);last=n;draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RMv||!('IntersectionObserver' in window)){t=GROW+RET;draw();return}
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0;if(vis&&!started){started=true;t=0}},{threshold:.15}).observe(sec);requestAnimationFrame(loop)})();
