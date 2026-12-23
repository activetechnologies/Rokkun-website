/* Rokkun phone and tablet · page 5 · interactions. Engine shared with page 1 (m4.js); page parts below it. */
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

/* ================= page 5 parts ================= */
function vis5(el,fn,th){if(!el)return;new IntersectionObserver(function(es){fn(es[0].isIntersecting)},{threshold:th||.3}).observe(el)}

/* hero must fit one screen with its facts band: drop the card when it can't */
(function(){var c=$('#lpc');if(!c)return;function fit(){hx.classList.remove('tight');if(hx.offsetHeight>innerHeight+1)hx.classList.add('tight')}fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* hero: AI drafts a change to the delayed order; a person approves it (tap Approve, or it plays on its own) */
(function(){var c=$('#lpc');if(!c)return;var b=$('#hx5b'),m=$('#hx5m'),s=$('#hx5s'),r=$('#hx5r'),a=$('#hx5a'),T,on=false,mine=false;
 var Q=m.textContent;
 function reset(){b.classList.remove('done');b.textContent='Approve';b.disabled=false;m.textContent=Q;s.className='tg2 hold';$('span',s).textContent='Delayed';r.classList.remove('scan');a.classList.remove('ok')}
 function ok(){b.classList.add('done');b.textContent='Approved';b.disabled=true;s.className='tg2 ok';$('span',s).textContent='Rescheduled';m.textContent='Approved by you. Customer emailed, change logged.';r.classList.add('scan');a.classList.add('ok')}
 b.addEventListener('click',function(){mine=true;clearTimeout(T);ok();buzz(6)});
 if(RM){ok();return}
 function loop(){clearTimeout(T);if(mine)return;if(document.hidden||!on){T=setTimeout(loop,900);return}
  T=setTimeout(function(){if(mine)return;b.classList.add('press');setTimeout(function(){b.classList.remove('press');ok();T=setTimeout(function(){if(mine)return;reset();loop()},4200)},260)},2600)}
 vis5(c,function(v){on=v});loop()})();

/* why now: as each row scrolls up, the old answer is struck through and the new one lands */
(function(){var b=$('#tn5');if(!b)return;var li=$$('li',b);
 if(RM){li.forEach(function(x){x.classList.add('on')});return}
 li.forEach(function(x){vis5(x,function(v){if(v&&!x.classList.contains('on')){x.classList.add('on');buzz(3)}},.6)})})();

/* AI-first: selectable list; it walks down once on screen, until someone taps */
(function(){var b=$('#ly5');if(!b)return;var rs=$$('.ly5-r',b),cur=0,T,auto=true,vis=false;
 function set(k){cur=k;rs.forEach(function(r,i){r.classList.toggle('on',i===k);$('.ly5-b',r).setAttribute('aria-expanded',i===k)})}
 function loop(){clearTimeout(T);return;T=setTimeout(function(){set((cur+1)%rs.length);loop()},4200)}
 rs.forEach(function(r,i){$('.ly5-b',r).addEventListener('click',function(){auto=false;clearTimeout(T);set(i);buzz(5)})});
 set(0);vis5(b,function(v){vis=v;loop()})})();

/* What we build: this page's three samples */
var VZ={};
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0;
 /* 01 portal: the order moves along its steps, then the customer asks and AI answers from the policy */
 (function(){var v=$('.vz-pt',o),st=$$('.pt5-st li',v),T=[];
  function clr(){T.forEach(clearTimeout);T=[]}
  function all(){st.forEach(function(x){x.classList.add('on')});v.classList.add('qa')}
  function run(){clr();st.forEach(function(x){x.classList.remove('on')});v.classList.remove('qa');
   st.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},300+i*520))});
   T.push(setTimeout(function(){v.classList.add('qa')},2500));T.push(setTimeout(run,7200))}
  VZ.pt={start:run,stop:function(){clr();all()}}})();
 /* 02 approvals: AI scores the new request, then it is approved */
 (function(){var s=$('#ap5s',o),r=$('#ap5r',o),T=[];
  function clr(){T.forEach(clearTimeout);T=[]}
  function set(c,t){s.className=c;s.textContent=t}
  function done(){set('ok','Approved');r.classList.remove('hl')}
  function run(){clr();set('rq','Requested');r.classList.add('hl');
   T.push(setTimeout(function(){set('ai','AI risk: low')},1300));T.push(setTimeout(done,2800));T.push(setTimeout(run,6800))}
  VZ.ap={start:run,stop:function(){clr();done()}}})();
 /* 03 contract agent: the steps tick one by one, then it waits for Legal */
 (function(){var v=$('.vz-ag',o),li=$$('.ag5 li',v),T=[];
  function clr(){T.forEach(clearTimeout);T=[]}
  function all(){li.forEach(function(x){x.classList.add('on')});v.classList.add('wt')}
  function run(){clr();li.forEach(function(x){x.classList.remove('on')});v.classList.remove('wt');
   li.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},400+i*650))});
   T.push(setTimeout(function(){v.classList.add('wt')},400+li.length*650));T.push(setTimeout(run,7600))}
  VZ.ag={start:run,stop:function(){clr();all()}}})();
 var keys=['pt','ap','ag'];function sync(){keys.forEach(function(kk,i){if(vis&&i===act&&!RM)VZ[kk].start();else VZ[kk].stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o)})();

/* how we work: timeline scrubber. Plays once when seen; drag the thumb, tap a step or use the arrow keys to take over.
   What you own collects in the folder as each step is reached. */
(function(){var b=$('#sc5');if(!b)return;var tr=$('#sc5tr'),th=$('#sc5th'),st=$$('.sc5-st',b),ps=$$('.sc5-p',b),fl=$$('#sc5l li',b),c=$('#sc5c'),N=st.length,cur=-1,T,mine=false,played=false;
 function pos(p){b.style.setProperty('--p',p)}
 function set(k,anim){k=Math.max(0,Math.min(N-1,k));if(k!==cur){var was=cur;cur=k;
   st.forEach(function(s,i){s.classList.toggle('past',i<=k);s.classList.toggle('cur',i===k)});ps.forEach(function(p,i){p.hidden=i!==k});
   fl.forEach(function(f,i){var on=i<=k;if(on&&!f.classList.contains('on')&&was>=0){f.classList.remove('new');f.offsetWidth;f.classList.add('new')}f.classList.toggle('on',on)});
   c.textContent=(k+1)+' of '+N;th.setAttribute('aria-valuenow',k+1);th.setAttribute('aria-valuetext','Step '+(k+1)+', '+$('h3',ps[k]).textContent);if(was>=0)buzz(4)}
  if(anim!==false)pos(k/(N-1))}
 function stop(){mine=true;clearTimeout(T)}
 function px(x){var r=tr.getBoundingClientRect();return Math.max(0,Math.min(1,(x-r.left)/r.width))}
 var drag=false;
 tr.addEventListener('pointerdown',function(e){stop();drag=true;b.classList.add('drag');tr.setPointerCapture(e.pointerId);var p=px(e.clientX);pos(p);set(Math.round(p*(N-1)),false)});
 tr.addEventListener('pointermove',function(e){if(!drag)return;var p=px(e.clientX);pos(p);set(Math.round(p*(N-1)),false)});
 function up(){if(!drag)return;drag=false;b.classList.remove('drag');set(cur)}
 tr.addEventListener('pointerup',up);tr.addEventListener('pointercancel',up);
 st.forEach(function(s,i){s.addEventListener('click',function(){stop();set(i)})});
 th.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(e.key==='Home')d=-N;if(e.key==='End')d=N;if(!d)return;e.preventDefault();stop();set(cur+d)});
 set(0);if(RM){return}
 function play(k){if(mine)return;set(k);if(k<N-1)T=setTimeout(function(){play(k+1)},2600)}
 vis5(b,function(v){if(v&&!played&&!mine){played=true;T=setTimeout(function(){play(1)},1400)}},.5)})();

/* built right: the six foundations are laid as the blueprint scrolls through the screen */
(function(){var b=$('#fd5');if(!b)return;var li=$$('.fd5-g li',b),n=$('#fd5n');
 function set(k){li.forEach(function(x,i){x.classList.toggle('on',i<k)});n.textContent=k;b.classList.toggle('done',k===li.length)}
 if(RM){set(li.length);return}
 var last=-1;job(b,function(r){var k=Math.round(pr(r,.85,.3)*li.length);if(k!==last){last=k;set(k);if(k)buzz(3)}})})();

/* lower risk: pick who to compare with; Rokkun stays beside it. Steps through the three once on screen, until someone taps */
(function(){var b=$('#vs5');if(!b)return;var tb=$$('.vs5-sg button',b),pill=$('.vs5-sg>i',b),w=$('#vs5w'),cur=0,T,auto=true,vis=false;
 function set(k){cur=k;tb.forEach(function(x,i){x.setAttribute('aria-selected',i===k)});pill.style.setProperty('--k',k);w.textContent=tb[k].getAttribute('aria-label');
  $$('.vs5-o p span',b).forEach(function(s){s.hidden=+s.dataset.k!==k})}
 function loop(){clearTimeout(T);if(!auto||!vis||RM||cur>=tb.length-1)return;T=setTimeout(function(){set(cur+1);loop()},3800)}
 tb.forEach(function(x,i){x.addEventListener('click',function(){auto=false;clearTimeout(T);set(i);buzz(5)})});
 set(0);vis5(b,function(v){vis=v;loop()})})();

/* in practice: the two cost lines draw when the chart comes on screen */
(function(){var c=$('.cs5-ch');if(!c)return;if(RM){c.classList.add('on');return}vis5(c,function(v){if(v)c.classList.add('on')},.5)})();

(function(){
 var R=document.getElementById('rwpk');if(!R)return;
 var C=function(n){return 'rw-'+n},Q=function(el,s){return el.querySelector(s.replace(/\.([a-z][\w-]*)/g,'.rw-$1'))},QA=function(el,s){return [].slice.call(el.querySelectorAll(s.replace(/\.([a-z][\w-]*)/g,'.rw-$1')))};
 var TK='<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
 QA(R,'.ck').forEach(function(c){c.innerHTML=TK;c.setAttribute('aria-hidden','true')});
 var OK=['Approved','Approved','Accepted','Live'];
 var TH=[[0,.04,.16,.26,.32,.38,.44,.5,.6,.74],[0,.04,.16,.24,.32,.44,.52,.62],[0,.12,.2,.3,.38,.44,.52],[0,.1,.42,.5,.78,.84,.92]];
 var GATE=[[.62,.74],[.62,.74],[.6,.72],[.6,.76]];
 var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function cl(x){return x<0?0:x>1?1:x}
 function ease(x){x=cl(x);return 1-Math.pow(1-x,3)}
 function fmt(n){return Math.round(n).toLocaleString('en-US')}
 function setPh(s,n){for(var i=0;i<12;i++)s.classList.toggle(C('p'+i),i<=n)}
 function scene(s,k,p){
  var th=TH[k],n=-1;for(var i=0;i<th.length;i++)if(p>=th[i])n=i;
  if(k===0&&p>=GATE[0][1])n=9;setPh(s,n);
  var g=Q(s,'.gate');g.classList.toggle(C('in'),p>=GATE[k][0]);var ok=p>=GATE[k][1];g.classList.toggle(C('ok'),ok);
  var gl=Q(g,'.gl');if(!g.dataset.l)g.dataset.l=gl.textContent;gl.textContent=ok?OK[k]:g.dataset.l;
  Q(g,'.gb').style.setProperty('--rw-ar',cl((p-GATE[k][0])/(GATE[k][1]-GATE[k][0])));
  if(k===2){var b=QA(s,'.ci b'),ps=QA(s,'.ci p');b[0].textContent=fmt(148*ease((p-.3)/.16));b[1].textContent=fmt(200*ease((p-.44)/.14));ps[0].classList.toggle(C('ok'),p>=.46);ps[1].classList.toggle(C('ok'),p>=.58);Q(s,'.rel b').textContent='Release '+(p<.2?1:p<.4?2:3)}
  if(k===3){QA(s,'.tb').forEach(function(t,i){var a=.1+i*.1,e=ease((p-a)/.12);Q(t,'.v').textContent=fmt(+t.dataset.n*e);Q(t,'.m i').style.setProperty('--rw-v',e);t.classList.toggle(C('ok'),e>=1)})}
 }
 var runs=new Map();
 function play(card){var k=+card.dataset.k,s=Q(card,'.scn');if(runs.get(card))cancelAnimationFrame(runs.get(card));if(rm){scene(s,k,1);card.style.setProperty('--rw-p',1);return}var t0=null;function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/4200);scene(s,k,p);card.style.setProperty('--rw-p',p);if(p<1)runs.set(card,requestAnimationFrame(f))}runs.set(card,requestAnimationFrame(f))}
 function done(card){var k=+card.dataset.k;if(runs.get(card))cancelAnimationFrame(runs.get(card));scene(Q(card,'.scn'),k,1);card.style.setProperty('--rw-p',1)}
 var t=document.getElementById('rw-pk'),cs=[].slice.call(t.children),cur=-1,started=false,c=Q(R,'.ctl'),pv=Q(c,'.pv'),nx=Q(c,'.nx'),cn=Q(c,'.cn');
 cs.forEach(done);
 function lab(i){cn.textContent=(i+1)+' of 4';pv.disabled=i===0;nx.disabled=i===3;cs.forEach(function(x,j){x.classList.toggle(C('act'),j===i);x.setAttribute('aria-hidden',j===i?'false':'true')})}
 function upd(){var L=t.getBoundingClientRect().left+parseFloat(getComputedStyle(t).scrollPaddingLeft||0),best=0,bd=1e9;
  cs.forEach(function(x,i){var d=x.getBoundingClientRect().left-L;x.style.setProperty('--rw-v',Math.max(0,1-Math.abs(d)/x.offsetWidth));if(Math.abs(d)<bd){bd=Math.abs(d);best=i}});
  if(t.scrollLeft+t.clientWidth>=t.scrollWidth-2)best=Math.max(best,cs.length-1);
  if(best!==cur){cur=best;lab(cur);if(started)play(cs[cur])}}
 function go(i){i=Math.max(0,Math.min(3,i));t.scrollTo({left:cs[i].offsetLeft-cs[0].offsetLeft,behavior:rm?'auto':'smooth'})}
 pv.onclick=function(){go(cur-1)};nx.onclick=function(){go(cur+1)};
 cs.forEach(function(x,i){x.addEventListener('click',function(){if(i!==cur)go(i)})});
 t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
 t.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);upd();
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();started=true;play(cs[cur])}})},{threshold:.35}).observe(t);
})();
/* Next step: data mosaic behind the card (same as page 2 desktop) */
(function(){var sec=$('#contact'),cv=$('#mosaic');if(!cv||!cv.getContext)return;var cx=cv.getContext('2d');
 var C=['#FFE6C7','#F2C894','#CDEFF3','#7FD0D8','#CCDDFF','#A9C2FC','#7FA6FB','#386AF8'],S=14,G=8,W,H,tiles=[],t0=0,vis=false,raf=0;
 function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.fill()}
 function build(){var dpr=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);tiles=[];
  var c=$('.nx-c',sec).getBoundingClientRect(),r=sec.getBoundingClientRect(),mx=(c.left+c.right)/2-r.left,my=(c.top+c.bottom)/2-r.top,md=Math.hypot(W/2,H/2);
  for(var y=4;y<H;y+=S+G)for(var x=4;x<W;x+=S+G){var d=Math.hypot(x-mx,y-my),near=1-Math.min(1,d/md),q=Math.random();
   var col=near>.62?C[5+Math.floor(q*3)]:near>.42?C[2+Math.floor(q*4)]:C[Math.floor(q*4)];if(Math.random()>.45+near*.45)continue;tiles.push({x:x,y:y,col:col,a:.14+near*.44*(.4+q*.6),st:near,f:0})}}
 function draw(now){if(!t0)t0=now;var sw=RM?3:(now-t0)/1000*.7,busy=false;cx.clearRect(0,0,W,H);
  tiles.forEach(function(p){var ap=Math.min(1,Math.max(0,(sw-p.st)*2.2));if(ap<1)busy=true;var a=p.a*ap;
   if(!RM&&ap>=1){if(Math.random()<.0007)p.f=1;if(p.f>0){a=Math.min(.8,a+p.f*.4);p.f-=.018}}
   if(a<=0)return;cx.globalAlpha=a;cx.fillStyle=p.col;var z=S*(.6+.4*ap),o=(S-z)/2;rr(p.x+o,p.y+o,z,z,4)});
  cx.globalAlpha=1;if(!RM&&(vis||busy))raf=requestAnimationFrame(draw)}
 build();var rt,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){build();if(!vis)draw(performance.now())},150)});
 if(RM){draw(performance.now());return}
 new IntersectionObserver(function(es){es.forEach(function(e){vis=e.isIntersecting;if(vis){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}})},{threshold:.15}).observe(sec)})();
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
