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

/* ================= How we work page parts ================= */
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

/* ===== How we work · phone and tablet behaviour (runs inside the phone engine) for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function q(s,r){return (r||document).querySelector(s)}
function qa(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function view(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:th||.25}).observe(el)}

/* ways to work with us: three answers pick the card; the other ways sit as chips under it */
(function(){var r=q('#wym');if(!r)return;var segs=qa('.wym-seg',r),cs=qa('.wym-c',r),os=qa('.wym-o',r),A=[0,0,0],cur='disc';
 function pick(){if(A[0]===0)return 'disc';if(A[2]===1)return 'team';return A[1]===0?'proj':'tm'}
 function show(k,isPick){cs.forEach(function(c){var on=c.dataset.k===k;c.hidden=!on;if(on){var tg=q('.wym-tag',c);tg.textContent=isPick?tg.dataset.a:tg.dataset.b;tg.classList.toggle('b',!isPick);if(!RM&&k!==cur){c.classList.remove('in');void c.offsetWidth;c.classList.add('in')}}});
  os.forEach(function(o){o.hidden=o.dataset.k===k});cur=k}
 segs.forEach(function(s){var n=+s.dataset.q,bs=qa('button',s);bs.forEach(function(b,i){b.addEventListener('click',function(){A[n]=i;bs.forEach(function(x,j){x.setAttribute('aria-checked',j===i?'true':'false');x.tabIndex=j===i?0:-1});show(pick(),true)})})});
 os.forEach(function(o){o.addEventListener('click',function(){show(o.dataset.k,o.dataset.k===pick())})});
 show('disc',true);
})();

/* the rhythm: tap a meeting; its days fill in the four-week grid, the text below refills */
(function(){var r=q('#rhm');if(!r)return;var D=JSON.parse(r.getAttribute('data-rh')),cs=qa('.rhm-c',r),card=q('.rhm-card',r),ds=qa('.rhm-d',r),cur=0,t=0;
 function fill(k){var S=D[k].s;ds.forEach(function(d){d.classList.remove('on')});
  var hit=ds.filter(function(d){return S.some(function(s){return s[0]==d.dataset.w&&s[1]==d.dataset.d})});
  hit.forEach(function(d,j){if(RM)d.classList.add('on');else setTimeout(function(){d.classList.add('on')},Math.min(j,19)*35)})}
 function text(k){var x=D[k];q('#rhmN').textContent=x.n;q('#rhmO').textContent=x.o;q('#rhmX').textContent=x.x;q('#rhmW').textContent=x.w;q('#rhmT').textContent=x.t}
 function go(k){cs.forEach(function(c,i){var on=i===k;c.classList.toggle('on',on);c.setAttribute('aria-selected',on?'true':'false')});
  
  if(k===cur)return;cur=k;fill(k);if(RM){text(k);return}clearTimeout(t);card.classList.add('sw');t=setTimeout(function(){text(k);card.classList.remove('sw')},200)}
 cs.forEach(function(c,i){c.addEventListener('click',function(){go(i)})});
 function fit(){card.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){text(i);h=Math.max(h,card.offsetHeight)}text(cur);card.style.minHeight=h+'px'}
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 view(card,function(){fill(cur)},null,.4);
})();

/* every change, checked: the change moves down the line of checks; every third run a test fails and it goes back to review */
(function(){var r=q('#ckm');if(!r)return;var ss=qa('.ckm-s',r),F=q('#ckmF'),S=q('#ckmS'),X=q('#ckmX'),N=ss.length,at=-1,run=0,tm=0,on=false,fail=false;
 function fill(k){F.style.setProperty('--p',(Math.max(0,k)/(N-1)*100)+'%')}
 function status(c,t){S.className='ckm-stt '+c;S.textContent=t}
 function reset(){ss.forEach(function(s){s.classList.remove('ok','no','at')});at=-1;fill(0);X.hidden=true;status('','Checking')}
 function step(){if(!on)return;
  if(at>=N-1){status('live','Live');tm=setTimeout(function(){run++;reset();tm=setTimeout(step,900)},2600);return}
  at++;ss.forEach(function(s,i){s.classList.toggle('at',i===at)});fill(at);
  var willFail=(run%3===1)&&at===3&&!fail;
  tm=setTimeout(function(){if(willFail){fail=true;ss[at].classList.add('no');ss[at].classList.remove('at');X.hidden=false;status('no','Sent back');
    tm=setTimeout(function(){ss[2].classList.remove('ok');ss[3].classList.remove('no');at=1;fill(2);tm=setTimeout(step,500)},1600);return}
   if(at===3)X.hidden=true;ss[at].classList.add('ok');ss[at].classList.remove('at');if(at===N-1)fail=false;status('ok','Passed');tm=setTimeout(step,450)},850)}
 if(RM){ss.forEach(function(s){s.classList.add('ok')});fill(N-1);status('live','Live');return}
 reset();view(r,function(){if(!on){on=true;tm=setTimeout(step,500)}},function(){on=false;clearTimeout(tm)},.3);
})();

/* what you own: the rail fills as you scroll; each handover moment lights as the rail reaches it; the share bar grows with it */
(function(){var r=q('#owm');if(!r)return;var l=q('.owm-l',r),F=q('#owmF'),B=q('#owmB'),it=qa('.owm-i',r),raf=0;
 function upd(){raf=0;var b=l.getBoundingClientRect(),vh=innerHeight,y=vh*.62,p=Math.max(0,Math.min(1,(y-b.top)/Math.max(1,b.height-24)));
  if(RM)p=1;F.style.setProperty('--p',(p*100).toFixed(1)+'%');var n=0;it.forEach(function(i){var on=i.offsetTop<=p*(b.height-24)+4;i.classList.toggle('on',on);if(on)n++});
  B.style.setProperty('--p',Math.max(4,n/it.length*100)+'%')}
 addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd();
})();

/* closing band: the same four-week day field as desktop */
window.HW_CLOSE=function(c){if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,C=[],last=0,acc=0,n=0;
 function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
 function seed(){C=[];var s=W<700?24:30,cols=Math.ceil(W/s)+1,rows=Math.ceil(H/s)+1;
  for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var d=j%7;if(d>4)continue;C.push({x:i*s+s/2,y:j*s+s/2,o:i*5+d,demo:d===3,f:0,g:0})}
  C.sort(function(a,b){return a.o-b.o})}
 function size(){var b=c.getBoundingClientRect();W=b.width;H=b.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();n=RM?C.length:Math.floor(C.length*.35);C.forEach(function(k,i){if(i<n)k.f=1});draw()}
 function draw(){x.clearRect(0,0,W,H);C.forEach(function(k){var s=9;rr(k.x-s/2,k.y-s/2,s,s,2.5);
   if(k.f>0){x.fillStyle=k.demo?'rgba(56,106,248,'+(.42*k.f).toFixed(3)+')':'rgba(127,166,251,'+(.16*k.f).toFixed(3)+')';x.fill()}
   x.strokeStyle='rgba(23,44,80,.07)';x.lineWidth=1;x.stroke();
   if(k.g>0){var gg=x.createLinearGradient(k.x-s,0,k.x+s,0);gg.addColorStop(0,'#F2C894');gg.addColorStop(.5,'#7FD0D8');gg.addColorStop(1,'#386AF8');rr(k.x-s/2-2.5,k.y-s/2-2.5,s+5,s+5,4);x.globalAlpha=k.g;x.strokeStyle=gg;x.lineWidth=1.5;x.stroke();x.globalAlpha=1}})}
 function loop(t){if(!on)return;var dt=Math.min(50,t-last||16);last=t;acc+=dt;
  while(acc>70){acc-=70;if(n<C.length){var k=C[n++];k.f=.01;if(k.demo)k.g=1}else{C.forEach(function(k){k.f=0;k.g=0});n=0}}
  C.forEach(function(k){if(k.f>0&&k.f<1)k.f=Math.min(1,k.f+dt/500);if(k.g>0)k.g=Math.max(0,k.g-dt/1600)});draw();raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;last=0;raf=requestAnimationFrame(loop)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.3}).observe(c);
};
HW_CLOSE(document.getElementById('hwC'));

})();

/* outcome-based pricing: play the 24-month track; switch between the two outcomes */
(()=>{document.querySelectorAll('.obp').forEach(o=>{
 const cap=o.querySelector('.obp-cap'),wb=o.querySelector('.obp-w b'),bs=o.querySelectorAll('.obp-seg button');
 const set=s=>{o.dataset.s=s;bs.forEach(b=>b.setAttribute('aria-checked',b.dataset.s===s?'true':'false'));cap.textContent=cap.dataset[s];wb.textContent=wb.dataset[s];
  o.classList.remove('run');void o.offsetWidth;requestAnimationFrame(()=>o.classList.add('run'))};
 bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.s)));
 const g=o.querySelector('.obp-seg');g.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=o.dataset.s==='y'?'n':'y';set(n);g.querySelector('[data-s="'+n+'"]').focus()}});
 if(!('IntersectionObserver' in window)){o.classList.add('run');return}
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){o.classList.add('run');io.disconnect()}})},{threshold:.3});io.observe(o)})})();

/* ways to work: rows that open (one at a time) */
(()=>{const w=document.getElementById('wpa');if(!w)return;const it=[...w.querySelectorAll('.wpa-i')];
 it.forEach(i=>{const b=i.querySelector('.wpa-h');b.addEventListener('click',()=>{const open=!i.classList.contains('on');
  it.forEach(j=>{j.classList.remove('on');j.querySelector('.wpa-h').setAttribute('aria-expanded','false')});
  if(open){i.classList.add('on');b.setAttribute('aria-expanded','true')}})})})();

/* who you work with: switch between growing enterprises and tech startups */
(()=>{const s=document.getElementById('people');if(!s)return;const bs=[...s.querySelectorAll('.ppm-aud button')],sets=[...s.querySelectorAll('.ppm-set')];
 bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-checked',x===b?'true':'false'));
  sets.forEach(t=>{t.hidden=t.dataset.a!==b.dataset.a;if(!t.hidden){t.querySelectorAll('.rv,.rk-ct').forEach(e=>e.classList.add('in'));const tr=t.querySelector('.rk-ct-tr');if(tr)tr.scrollLeft=0}});
  dispatchEvent(new Event('resize'))}))})();

/* ways to work: positioning map; pick a model to show its panel; a dashed path joins the four points */
(()=>{const w=document.getElementById('wmp');if(!w)return;const nd=[...w.querySelectorAll('.wmp-nd')],ps=[...w.querySelectorAll('.wmp-p')],sv=w.querySelector('.wmp-ln'),pl=w.querySelector('.wmp-plot');
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=0;
 function draw(){const r=pl.getBoundingClientRect();sv.setAttribute('viewBox','0 0 '+r.width+' '+r.height);
  const pts=nd.map(b=>{const i=b.querySelector('i').getBoundingClientRect();return [i.left+i.width/2-r.left,i.top+i.height/2-r.top]});
  let d='M'+pts[0][0]+' '+pts[0][1];for(let k=1;k<pts.length;k++){const a=pts[k-1],c=pts[k],mx=(a[0]+c[0])/2;d+=' C'+mx+' '+a[1]+' '+mx+' '+c[1]+' '+c[0]+' '+c[1]}
  sv.innerHTML='<defs><linearGradient id="wmG" gradientUnits="userSpaceOnUse" x1="0" x2="'+r.width+'"><stop offset="0" stop-color="#F2C894"/><stop offset=".5" stop-color="#7FD0D8"/><stop offset="1" stop-color="#386AF8"/></linearGradient></defs><path d="'+d+'"/>'}
 function go(k,f){if(k===cur){if(f)nd[k].focus();return}nd.forEach((b,i)=>{const o=i===k;b.classList.toggle('on',o);b.setAttribute('aria-selected',o?'true':'false');b.tabIndex=o?0:-1});
  ps.forEach((p,i)=>{p.hidden=i!==k;if(i===k&&!RM)p.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})});cur=k;if(f)nd[k].focus()}
 nd.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{const n=nd.length;
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();go((cur+1)%n,1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();go((cur+n-1)%n,1)}else if(e.key==='Home'){e.preventDefault();go(0,1)}else if(e.key==='End'){e.preventDefault();go(n-1,1)}})});
 let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(draw,120)});if(document.fonts)document.fonts.ready.then(draw);draw();setTimeout(draw,800)})();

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
