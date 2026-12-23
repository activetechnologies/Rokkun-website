/* Rokkun phone and tablet · page 4 · interactions. Engine shared with page 1 (m4.js); page parts below it. */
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

/* ================= page 4 parts ================= */
var TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';

/* hero must fit one screen with its facts band: drop the card when it can't */
(function(){var c=$('#lpc');if(!c)return;var hi=$('.hx-in',hx);function fit(){hx.classList.remove('tight');if((hi||hx).offsetHeight>innerHeight+1)hx.classList.add('tight')}fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* hero: the control layer traces a run, holds a payment for approval, then releases a tested fix */
(function(){var c=$('#lpc');if(!c)return;
 var P=[{n:[14,9412],r:[['Customer onboarding','Operations · 412 runs today','Traced','ok','Tracing'],['Supplier payment','Above its limit · Finance lead','Approved','ok','Waiting'],['Referral intake','Correction became a test','Fix released','ok','Testing']]},
  {n:[14,9437],r:[['Lease enquiries','Sales · Routed to a small model','Traced','ok','Tracing'],['Helpdesk agent','Other vendor · New tool access','Approved','ok','Waiting'],['Quality inspection','Tested on past failures','Fix released','ok','Testing']]}];
 var l=$('#lpl'),N=$('#lpn'),pi=0,T,HMK='<i class="sm4" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="r" cx="8" cy="8" r="6"/><circle class="a" cx="8" cy="8" r="6" pathLength="100"/><path class="k" d="M5.2 8.3l1.9 1.9 3.8-4" pathLength="10"/></svg></i>';
 function fill(p,done){N.innerHTML='<b>'+p.n[0]+'</b> systems live · <b>'+p.n[1].toLocaleString('en-US')+'</b> runs traced today';
  l.innerHTML=p.r.map(function(r){return '<li class="'+(done?'':'pd')+'"><div class="nm"><b>'+r[0]+'</b><small>'+r[1]+'</small></div><span class="tg2'+(done?' '+r[3]:(r[4]==='Waiting'?' hold':''))+'">'+HMK+'<span>'+(done?r[2]:r[4])+'</span></span></li>'}).join('')}
 if(RM){fill(P[0],true);return}
 function step(p,k){if(document.hidden){T=setTimeout(function(){step(p,k)},800);return}var li=$$('li',l);
  if(k===li.length){T=setTimeout(function(){pi=(pi+1)%P.length;fill(P[pi],false);T=setTimeout(function(){step(P[pi],0)},500)},3200);return}
  var x=li[k],g=$('.tg2',x),d=p.r[k][4]==='Waiting'?1500:950;x.classList.remove('pd');g.style.setProperty('--d',d+'ms');g.classList.add('run');
  T=setTimeout(function(){x.classList.add('scan');g.className='tg2 '+p.r[k][3];$('span',g).textContent=p.r[k][2];T=setTimeout(function(){step(p,k+1)},650)},d)}
 fill(P[0],false);T=setTimeout(function(){step(P[0],0)},1600)})();

/* why scaling stalls: scrolling through the card grows one use case into twenty across four teams; each row turns to what it needs at scale */
(function(){var d=$('#sp4');if(!d)return;var svg=$('#sp4g'),NS='http://www.w3.org/2000/svg',R=$$('.sp4-r li',d),N=$('#sp4n'),U=$('#sp4u'),Lc=$('#sp4l'),Rr=$('#sp4r'),last=-1;
 function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
 var SY=['CRM','ERP','Documents','Data','Tickets','Email'],tx=216,ty=function(i){return 3+i*24.5};
 var gl=el('g',{}),gn=el('g',{}),gt=el('g',{});
 SY.forEach(function(s,i){el('rect',{x:tx,y:ty(i),width:82,height:21,rx:4,'class':'tb'},gt);var t=el('text',{x:tx+41,y:ty(i)+9.5,'text-anchor':'middle','dominant-baseline':'central'},gt);t.textContent=s});
 var seed=7,rnd=function(){seed=(seed*9301+49297)%233280;return seed/233280};
 var CNT=[3,3,2,2,2,3,2,2,2,2,3,2,2,2,2,2,2,2,2,2],NODES=[],TOT=[],run=0;
 var POS=[];for(var g=0;g<20;g++)POS.push([10+(g%4)*28,12+Math.floor(g/4)*31]);var ORD=[9].concat(POS.map(function(_,i){return i}).filter(function(i){return i!==9}));
 for(var k=0;k<20;k++){var x=POS[ORD[k]][0],y=POS[ORD[k]][1];
  var ls=[],used={},base=Math.round((y-12)/31*5/4);for(var q=0;q<CNT[k];q++){var j=k===0?[0,2,5][q]:Math.max(0,Math.min(5,base+[0,1,-1,2,-2][Math.floor(rnd()*5)]));while(used[j])j=(j+1)%6;used[j]=1;
   ls.push(el('path',{d:'M'+x+' '+y+' C '+(x+60)+' '+y+' '+(tx-50)+' '+(ty(j)+10.5)+' '+tx+' '+(ty(j)+10.5),'class':'ln'+(k===0?' f':'')},gl))}
  NODES.push({c:el('circle',{cx:x,cy:y,r:k===0?7:5,'class':'nd'},gn),l:ls});run+=CNT[k];TOT.push(run)}
 /* the question each part raises, pinned on the lines between the use cases and the systems, clear of the dots (same tags as desktop) */
 var gq=el('g',{}),QT=[];R.forEach(function(r){var t=r.dataset.tag;if(!t)return;var at=+r.dataset.at,w=70,x=158-w/2,y=[8,58,108][QT.length],g=el('g',{'class':'qt'},gq);
  el('rect',{x:x,y:y,width:w,height:20,rx:4},g);var tx2=el('text',{x:x+w/2,y:y+10,'text-anchor':'middle','dominant-baseline':'central'},g);tx2.textContent=t;QT.push({g:g,at:at})});
 function set(n){if(n===last)return;last=n;N.textContent=n;U.textContent=n===1?'use case live':'use cases live';Lc.textContent=TOT[n-1];
  Rr.textContent=Math.min(4,1+Math.floor((n-1)/5));
  NODES.forEach(function(o,k){var on=k<n;o.c.classList.toggle('on',on);o.l.forEach(function(l){l.classList.toggle('on',on)})});
  NODES[0].l.forEach(function(l){l.classList.toggle('f',n<3)});
  R.forEach(function(r){r.classList.toggle('on4',n>=+r.dataset.at)});QT.forEach(function(q){var on=n>=q.at;q.g.classList.toggle('on',on);NODES[q.at-1].l.forEach(function(l){l.classList.toggle('w',on)})});d.style.setProperty('--p',((n-1)/19).toFixed(3));d.classList.toggle('done',n===20)}
 var B=$$('.sp4-sw button',d),tm=0;
 function sel(m){B.forEach(function(b){b.setAttribute('aria-selected',String(+b.dataset.n===m))});var w=$('.sp4-sw',d);if(w)w.classList.toggle('b',m===20)}
 function go(to){clearInterval(tm);sel(to);if(RM){set(to);return}var n=last<1?1:last,st=to>n?1:-1;if(n===to){set(to);return}
  tm=setInterval(function(){n+=st;set(n);if(n===to)clearInterval(tm)},st>0?95:35)}
 B.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.n)})});
 set(1);if(RM){sel(20);set(20);return}
 onView(d,function(){setTimeout(function(){if(last===1)go(20)},900)},.4)})();
(function(){var c=$('#call4');if(!c)return;if(RM){c.classList.add('on');return}onView(c,function(){c.classList.add('on')},.5)})();

/* the approach: one request travels down the layer; each part stamps the ticket. the part it is at is described under the rail */
(function(){var t=$('#tk4');if(!t)return;var L=$$('#tk4r li',t),X=$('#tk4x'),S=$('#tk4s'),O=$('#tk4o'),rail=$('#tk4r'),T,k=-1,auto=!RM,vis=false,MK4=null;
 var CK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
 var ST=[[['Sent by the Finance agent','']],[['Identity checked','ok'],['Scope: supplier payments','']],[['Above its 10,000 limit','wt'],['Approved by a finance lead','ok']],[['Routed to a small model','']],[['ERP updated','ok']],[['7 steps traced','']],[['Added to the test set','ok']],[['Shown against the baseline','ok']]];
 var OUT=['Leaving the Finance agent','At identity and permissions','Waiting for a person','Choosing the model','Calling the ERP','Writing the trace','Testing the next version','Done. The result shows on the Outcome layer'];
 function stamp(x,i){var s=document.createElement('span');s.className=x[1];s.style.setProperty('--r',(i%2?1.5:-2)+'deg');s.innerHTML=(x[1]==='ok'?CK:'')+x[0];S.appendChild(s)}
 function at(i,full){k=i;L.forEach(function(l,j){l.classList.toggle('on',j===i);l.classList.toggle('dn',j<i)});
  var li=L[i],cy=li.offsetTop+li.querySelector('.tk4-b').offsetHeight/2;rail.style.setProperty('--rp',Math.max(0,cy-18)+'px');
  if(!MK4){MK4=document.createElement('i');MK4.className='tk4-mk';MK4.setAttribute('aria-hidden','true');rail.appendChild(MK4)}
  var was=MK4._y;MK4._y=cy;MK4.style.setProperty('--my',(cy-8)+'px');if(was!=null&&was!==cy&&!RM){MK4.classList.remove('mv');void MK4.offsetWidth;MK4.classList.add('mv')}
  O.querySelector('span').textContent=OUT[i];X.textContent=$('.tk4-d',li).textContent;O.classList.toggle('dn',i===L.length-1);
  if(full){S.innerHTML='';for(var j=0;j<=i;j++)ST[j].forEach(stamp)}else ST[i].forEach(stamp)}
 /* the stamp area keeps the height of the full ticket, so nothing jumps */
 function fit(){S.style.removeProperty('--sh5');var keep=S.innerHTML;S.innerHTML='';ST.forEach(function(g){g.forEach(stamp)});$$('span',S).forEach(function(s){s.style.animation='none'});var h=S.offsetHeight;S.innerHTML=keep;S.style.setProperty('--sh5',h+'px');var xh=0,kx=X.textContent;L.forEach(function(l){X.textContent=$('.tk4-d',l).textContent;xh=Math.max(xh,X.offsetHeight)});X.textContent=kx;X.style.setProperty('--xh',xh+'px')}
 function step(){if(!(auto&&vis))return;if(k>=L.length-1){T=setTimeout(function(){S.innerHTML='';at(0);T=setTimeout(step,1300)},2600);return}
  var nx=k+1;at(nx);T=setTimeout(step,nx===2?2200:1300)}
 fit();addEventListener('resize',function(){fit();at(k<0?0:k,true)});document.fonts&&document.fonts.ready.then(fit);
 if(RM){at(L.length-1,true);return}
 at(0);new IntersectionObserver(function(es){vis=es[0].isIntersecting;clearTimeout(T);if(vis)T=setTimeout(step,900)},{threshold:.35}).observe(t)})();

/* What we do: this page's three samples */
var VZ={};
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0;
 /* 4.1 registry: a request arrives, the agent's limit is checked, it waits for a person, then is approved */
 (function(){var v=$('.vz-reg',o),rows=$$('.rg4 li',v),rq=$('.rq4',v),st=$('.st5',rq),T;
  function clr(){rows.forEach(function(r){r.classList.remove('on')});rq.classList.remove('on')}
  function run(){clr();T=setTimeout(function(){rows[0].classList.add('on');rq.classList.add('on');st.className='st5';st.textContent='Checking limit';
   T=setTimeout(function(){st.className='st5 wt';st.textContent='Above limit · waits for a person';
    T=setTimeout(function(){st.className='st5 ok';st.innerHTML=TK.replace('<svg','<svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"')+'Approved by finance';T=setTimeout(run,2600)},1800)},1100)},400)}
  VZ.reg={start:function(){clearTimeout(T);run()},stop:function(){clearTimeout(T);rows[0].classList.add('on');rq.classList.add('on');st.className='st5 wt';st.textContent='Above limit · waits for a person'}}})();
 /* 4.2 rollout: team by team, shadow then assist then live; later teams reuse the platform */
 (function(){var v=$('.vz-rol',o),R=$$('.rl4 li',v),T;
  function clr(){R.forEach(function(r){$$('.sg i',r).forEach(function(i){i.classList.remove('on')});var u=$('.ru',r);if(u)u.classList.remove('on')})}
  var seq=[];R.forEach(function(r,i){$$('.sg i',r).forEach(function(s){seq.push(s)});var u=$('.ru',r);if(u)seq.push(u)});
  function run(){clr();var k=0;(function f(){if(k===seq.length){T=setTimeout(run,2400);return}seq[k++].classList.add('on');T=setTimeout(f,seq[k-1].classList.contains('ru')?600:420)})()}
  VZ.rol={start:function(){clearTimeout(T);T=setTimeout(run,300)},stop:function(){clearTimeout(T);seq.forEach(function(s){s.classList.add('on')})}}})();
 /* 4.3 operations: corrections rise after a form change, the owner is alerted, a tested fix brings them down */
 (function(){var v=$('.vz-ops',o),m=$('.mo4',v),ln=$('.mo4 .ln',v),L=ln.getTotalLength?ln.getTotalLength():400,T,an;
  m.style.setProperty('--L',L);
  function run(){m.classList.remove('p1','p2');if(an)an.cancel();
   an=ln.animate([{strokeDashoffset:L},{strokeDashoffset:L*.45,offset:.55},{strokeDashoffset:0}],{duration:3600,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
   T=setTimeout(function(){m.classList.add('p1');T=setTimeout(function(){m.classList.add('p2');T=setTimeout(run,3000)},1700)},1900)}
  VZ.ops={start:function(){clearTimeout(T);run()},stop:function(){clearTimeout(T);if(an)an.cancel();ln.style.strokeDashoffset=0;m.classList.add('p1','p2')}}})();
 var keys=['reg','rol','ops'];function sync(){keys.forEach(function(kk,i){if(vis&&i===act&&!RM)VZ[kk].start();else VZ[kk].stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o)})();

/* continuous improvement: the trace is a waterfall; the corrected step stays open under it */
(function(){var t=$('#tr4');if(!t)return;var B=$$('.tr4-l .tr4-i',t),D=$('#tr4d');
 var S=[["Step 01 · Input","Invoice received","A supplier invoice arrives in the accounts payable inbox.","Invoice record created","The starting point every later step is linked to.",0],
  ["Step 02 · Document AI","Invoice read","Invoice, two pages, scanned.","Supplier, amounts, tax and 14 line items, each linked to its page","Shows which page each field came from, so a wrong field is traced to the scan or the model.",0],
  ["Step 03 · Rules","Matched to the PO","Invoice lines, purchase order and goods receipt.","Three-way match passed","A rule, not a model: cheap, exact and easy to audit.",0],
  ["Step 04 · Model","Account coded","Line items and the supplier's history.","Suggested: office supplies","The step staff corrected. The trace keeps the model, version and inputs that produced it.",0],
  ["Step 05 · Person","Accounts payable review","Suggested account and the evidence behind it.","Changed to IT equipment. Reason: the lines are laptops on an IT purchase order","The correction is linked to this run and becomes a new test case, and a training signal.",1],
  ["Step 06 · Tool · ERP","Posted to the ERP","Coded invoice and its approval.","Invoice posted, payment scheduled","A write to your ERP, logged against the agent and its permissions.",0]];
 var TG='<div class="tg4"><span class="st5 ok">'+TK.replace('<svg','<svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"')+'Added to the test set</span><span class="st5">Training signal</span></div>';
 function html(s){return '<small>'+s[0]+'</small><h3>'+s[1]+'</h3><dl><dt>In</dt><dd>'+s[2]+'</dd><dt>Out</dt><dd>'+s[3]+'</dd></dl><p>'+s[4]+'</p>'+(s[5]?TG:'')}
 /* the run plays back step by step on a scrubber: the playhead draws each bar as its step happens and the panel below shows that step. Anyone can take over: drag the knob or the rows, tap a row, or use the arrow keys. */
 var L=$('.tr4-l',t),F=$('.tr4-f',t),ph=document.createElement('i'),act=-1,f=97,T=0,R=0,TA=[2,38,41,58,86,97],TB=[0,2,38,41,58,86],DUR=[700,1300,600,1000,1300,900];
 var BI=B.map(function(b){return $('.bar i',b)});
 ph.className='tr4-ph';ph.setAttribute('aria-hidden','true');L.appendChild(ph);
 var SC=document.createElement('div');SC.className='tr4-sc';
 var MK='<i class="sm4" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="r" cx="8" cy="8" r="6"/><circle class="a" cx="8" cy="8" r="6" pathLength="100"/><path class="k" d="M5.2 8.3l1.9 1.9 3.8-4" pathLength="10"/></svg></i>';
 /* each step's time cell gets a status mark (idle ring, progress arc, check) and a clock that counts up while the step runs */
 var TS=B.map(function(b){var tm=$('.tm',b),v=tm.textContent,n=parseFloat(v);tm.innerHTML=MK+'<b>'+v+'</b>';return {el:tm,v:v,n:isNaN(n)?null:n,c:$('.a',tm),b:$('b',tm)}});
 var TOT=TS.reduce(function(a,x){return a+(x.n||0)},0);
 SC.innerHTML='<p class="tr4-hn tr4-cl">'+MK+'<span class="cl"></span><span class="hr"></span></p><div class="tr4-rl" role="slider" tabindex="0" aria-label="Step through the run" aria-valuemin="1" aria-valuemax="6"><i class="tr4-tk"><i></i></i><i class="tr4-kb"></i></div>';
 L.parentNode.insertBefore(SC,L);var RL=$('.tr4-rl',SC),HL=$('.tr4-cl',SC),CL=$('.cl',HL),HR=$('.hr',HL),HC=$('.a',HL),PL=0;
 function hint(p){PL=p;HR.textContent=p?'Drag to take over':'Drag to replay';clock()}
 /* header line: a live clock of AI time while the run plays; it folds into one summary line when the run is done */
 function clock(){var sec=0,q;TS.forEach(function(x,n){q=Math.max(0,Math.min(1,(f-TB[n])/(TA[n]-TB[n])));if(x.n)sec+=x.n*q});
  var full=f>=96.9;HL.classList.toggle('ok',full);HL.classList.toggle('go',!full&&f>0);HC.style.strokeDashoffset=(100-100*f/97).toFixed(1);
  CL.textContent=full?'Run complete · '+TOT.toFixed(1)+'s':(PL?'Running':'Step '+(act+1)+' of 6')+' · '+sec.toFixed(1)+'s'}
 function txt(i){D.classList.remove('sw');void D.offsetWidth;D.innerHTML=html(S[i]);D.classList.add('sw')}
 function which(v){var j=0;TB.forEach(function(x,n){if(v>x)j=n});return j}
 function draw(v){f=Math.max(0,Math.min(97,v));var w=L.clientWidth,px=(w*f/100).toFixed(1)+'px',j=which(f);
  BI.forEach(function(i,n){var q=Math.max(0,Math.min(1,(f-TB[n])/(TA[n]-TB[n])));i.style.transform='scaleX('+q.toFixed(3)+')';B[n].classList.toggle('nx',q===0&&n!==j);B[n].classList.toggle('dn',q>0);
   var x=TS[n],st=q>=1?'ok':q>0?'go':'';if(x.st!==st){x.st=st;x.el.className='tm'+(st?' '+st:'')}x.c.style.strokeDashoffset=(100-100*q).toFixed(1);
   x.b.textContent=q>=1||x.n===null?(q>0||x.n===null?x.v:'–'):q>0?(x.n*q).toFixed(1)+'s':'–'});
  ph.style.transform='translateX('+px+')';RL.style.setProperty('--x',px);RL.style.setProperty('--f',(f/97).toFixed(3));
  if(j!==act){act=j;B.forEach(function(b,n){b.classList.toggle('on',n===j)});txt(j);F.classList.toggle('on',j>=4);RL.setAttribute('aria-valuenow',j+1);RL.setAttribute('aria-valuetext','Step '+(j+1)+': '+S[j][1])}clock()}
 function stop(){clearTimeout(T);cancelAnimationFrame(R);T=R=0}
 function tween(to,d,cb){var fr=f,t0=0;cancelAnimationFrame(R);(function go(ts){if(!t0)t0=ts;var q=Math.min(1,(ts-t0)/d);draw(fr+(to-fr)*(d>400?q:1-Math.pow(1-q,3)));if(q<1)R=requestAnimationFrame(go);else if(cb)cb()})(performance.now())}
 function play(){stop();t.classList.remove('end','usr');hint(1);var j=0;
  (function seg(){draw(TB[j]+.01);tween(TA[j],DUR[j],function(){j++;if(j<6)T=setTimeout(seg,j===5?1900:1100);else done()})})()}
 function done(){t.classList.add('end');hint(0)}
 function take(){if(t.classList.contains('usr'))return;stop();t.classList.add('end','usr');hint(0)}
 function at(x){var r=L.getBoundingClientRect();return (x-r.left)/r.width*100}
 /* the knob and rail: drag anywhere on them */
 RL.addEventListener('pointerdown',function(e){take();RL.setPointerCapture(e.pointerId);RL.classList.add('dg');draw(at(e.clientX))});
 RL.addEventListener('pointermove',function(e){if(!RL.classList.contains('dg'))return;var r=at(e.clientX);draw(r);rubber(RL,r<0?r:r>97?r-97:0,L.clientWidth/100)});
 function up(){if(RL.classList.contains('dg')){RL.classList.remove('dg');rubber(RL,0,0);buzz(5)}}
 RL.addEventListener('pointerup',up);RL.addEventListener('pointercancel',up);
 RL.addEventListener('keydown',function(e){var j=act,n={ArrowRight:j+1,ArrowUp:j+1,ArrowLeft:j-1,ArrowDown:j-1,Home:0,End:5}[e.key];if(n==null)return;e.preventDefault();take();n=Math.max(0,Math.min(5,n));tween(TA[n],280)});
 /* the rows: a sideways drag scrubs, a tap jumps to that step; up and down still scroll */
 var p0=null;
 L.addEventListener('pointerdown',function(e){p0={x:e.clientX,y:e.clientY,id:e.pointerId,s:0}});
 L.addEventListener('pointermove',function(e){if(!p0)return;var dx=e.clientX-p0.x,dy=e.clientY-p0.y;
  if(!p0.s&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){p0.s=1;take();try{L.setPointerCapture(p0.id)}catch(_){}}if(p0.s)draw(at(e.clientX))});
 L.addEventListener('pointerup',function(e){if(p0&&!p0.s){var r=e.target.closest('.tr4-i'),n=B.indexOf(r);if(n>-1){take();tween(TA[n],320);buzz(5)}}p0=null});
 L.addEventListener('pointercancel',function(){p0=null});
 function fit(){var h=0;S.forEach(function(s){D.innerHTML=html(s);h=Math.max(h,D.offsetHeight)});D.style.setProperty('--dh',h+'px');act=-1;draw(f)}
 t.rk=function(){stop();t.classList.add('pl');if(RM){draw(97);done();return}act=-1;f=0;draw(0);hint(1);T=setTimeout(function(){fit();play()},560)};
 t.classList.add('pl');hint(0);fit();addEventListener('resize',function(){var a=act;fit()});
 new MutationObserver(function(){if(!t.closest('#sh.on'))stop()}).observe(document.getElementById('sh'),{attributes:true,attributeFilter:['class']});
 t.classList.add('in')})();

/* rubber band for the draggable handles: past either end the knob follows with resistance and stretches, then springs home */
function rubber(el,over,unit){var px=over*unit,a=Math.abs(px),d=(px<0?-1:1)*16*(1-Math.exp(-a/70));
 if(!over){el.classList.add('sp');el.style.setProperty('--rb4','0px');el.style.setProperty('--sx4',1);el.style.setProperty('--sy4',1);clearTimeout(el._sp);el._sp=setTimeout(function(){el.classList.remove('sp')},500);return}
 el.classList.remove('sp');el.style.setProperty('--rb4',d.toFixed(1)+'px');var k=Math.abs(d)/16;el.style.setProperty('--sx4',(1+.22*k).toFixed(3));el.style.setProperty('--sy4',(1-.14*k).toFixed(3))}
/* the improvement loop: in the drawer, a release note writes itself line by line, then the version ships */
(function(){var o=$('#rn4');if(!o)return;var P=$$('.rn4-p li',o),L=$$('.rn4-l li',o),A=$('#rn4a'),B=$('#rn4b'),v=3,k=-1,T,vis=false;
 /* a status line above the steps (like an agent's reasoning header): it follows the note as it writes, and once the version ships it folds the five steps into one line. Tap it to open them again. */
 var UL=$('.rn4-l',o),W=document.createElement('div'),TL=document.createElement('button'),F2=0;
 W.className='rn4-w';W.id='rn4w';UL.parentNode.insertBefore(W,UL);var Wi=document.createElement('div');W.appendChild(Wi);Wi.appendChild(UL);
 TL.type='button';TL.className='rn4-tl';TL.setAttribute('aria-controls','rn4w');TL.setAttribute('aria-expanded','true');
 TL.innerHTML='<i class="sm4" aria-hidden="true"><svg viewBox="0 0 16 16"><circle class="r" cx="8" cy="8" r="6"/><circle class="a" cx="8" cy="8" r="6" pathLength="100"/><path class="k" d="M5.2 8.3l1.9 1.9 3.8-4" pathLength="10"/></svg></i><span class="t"></span><i class="pm" aria-hidden="true"></i>';
 W.parentNode.insertBefore(TL,W);var TT=$('.t',TL),TA4=$('.a',TL);
 function open(x){o.classList.toggle('fd',!x);TL.setAttribute('aria-expanded',x?'true':'false')}
 TL.addEventListener('click',function(){clearTimeout(F2);open(o.classList.contains('fd'));buzz(5)});
 function line(n){TL.classList.toggle('ok',n>=4);TL.classList.toggle('go',n>=0&&n<4);TA4.style.strokeDashoffset=(100-20*(n+1)).toFixed(0);
  TT.innerHTML=n>=4?'<b>v1.'+(v+1)+' released</b> · 5 steps':n<0?'Starting from RUN-30418':'Writing the release note · step '+(n+1)+' of 5'}
 function show(n){k=n;P.forEach(function(x,j){x.classList.toggle('dn',j<=n)});L.forEach(function(x,j){x.classList.toggle('dn',j<=n);x.classList.toggle('on',j===n)});o.classList.toggle('rel',n===4);line(n);
  clearTimeout(F2);if(n===4&&!RM)F2=setTimeout(function(){open(false)},1700)}
 function ver(){A.textContent='v1.'+v;B.textContent='v1.'+(v+1)}
 function tick(){if(!vis||k>=4)return;show(k+1);T=setTimeout(tick,k===3?1600:1900)}
 o.rk=function(){clearTimeout(T);open(true);show(RM?4:-1)};
 ver();if(RM){show(4);return}show(-1);
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;clearTimeout(T);if(vis)T=setTimeout(tick,700)},{threshold:.35}).observe(o)})();

/* prove: a return map; each use case moves right as cost falls and up as autonomy is earned; it plays review by review while on screen, holds, then plays again */
(function(){var o=$('#rm4');if(!o)return;var D=JSON.parse(o.dataset.sc),dots=$$('.rm4-d',o),PL=$$('polyline',o),RR=$$('.rm4-r',o),N=$('#rm4n'),F=$('#rm4f'),PR=$$('.rm4-pr i',o),r=0,T,vis=false;
 var TI=['Suggests','Acts with approval','Acts within limits'],OFF=[-10.5,-3.5,3.5,10.5];
 var NOTE=['Every system starts at its baseline from AI strategy.','Cost per correct outcome falls as fixes ship.','Customer onboarding earns more autonomy. Quality inspection holds its tier.','Referral intake steps back a tier after a quality dip.','Referral intake is retested before its limits widen again.','Referral intake moves back up once the fix passes its tests.'];
 function xy(c,t,k){return [6+(100-c)/30*88,(2-t)*33.333+16.667+OFF[k]]}
 function set(i){r=i;N.textContent='Review '+(i+1)+' of 6';F.textContent=NOTE[i];PR.forEach(function(p,j){p.classList.toggle('on',j<=i)});
  D.forEach(function(d,k){var c=d[0],t=d[1],p=xy(c[i],t[i],k);dots[k].style.setProperty('--x',p[0]+'%');dots[k].style.setProperty('--y',p[1]+'%');
   PL[k].setAttribute('points',c.slice(0,i+1).map(function(v,j){var q=xy(v,t[j],k);return q[0].toFixed(1)+','+q[1].toFixed(1)}).join(' '));
   var v=$('.rm4-v',RR[k]);$('b',v).textContent=i===0?'Baseline':'↓ '+(100-c[i])+'% cost';$('small',v).textContent=TI[t[i]]})}
 function tick(){if(!vis)return;if(r>=5){T=setTimeout(function(){set(0);T=setTimeout(tick,1500)},4000);return}set(r+1);T=setTimeout(tick,1700)}
 function fit(){var h=0;NOTE.forEach(function(n){F.textContent=n;h=Math.max(h,F.offsetHeight)});F.style.setProperty('--fh',h+'px');F.textContent=NOTE[r]}
 set(RM?5:0);fit();addEventListener('resize',fit);if(RM)return;
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;clearTimeout(T);if(vis)T=setTimeout(tick,1200)},{threshold:.35}).observe(o)})();

/* run it together: a timeline; the knob moves from We run it to You run it and the six jobs move between Rokkun, shared and your team */
(function(){var o=$('#sh4');if(!o)return;var D=JSON.parse(o.dataset.d),B=$$('.sh4-st',o),K=$('.sh4-k',o),R={},J=$$('.sh4-t',o),P=$('#sh4d'),m=0,T,vis=false,
 M=[["y","r","r","r","r","b"],["y","y","r","r","y","b"],["y","y","y","y","y","y"]];
 $$('.sh4-r',o).forEach(function(r){R[r.dataset.s]=r});
 function set(i,anim){m=i;B.forEach(function(b,j){b.classList.toggle('on',j===i)});
  K.style.setProperty('--kxn',i/2);P.textContent=D[i];if(anim&&!RM&&KN&&!K.classList.contains('dg')){KN.classList.remove('mv');void KN.offsetWidth;KN.classList.add('mv')}
  var first=J.map(function(t){return t.getBoundingClientRect()});
  Object.keys(R).forEach(function(k){var u=$('ul',R[k]);J.forEach(function(t,j){if(M[i][j]===k)u.appendChild(t)});
   var n=u.children.length;$('p span',R[k]).textContent=n?n+(n===1?' job':' jobs'):'';R[k].classList.toggle('em',!n)});
  if(!anim||RM)return;
  J.forEach(function(t,j){var l=t.getBoundingClientRect(),dx=first[j].left-l.left,dy=first[j].top-l.top;if(!dx&&!dy)return;
   t.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)',delay:j*50,fill:'backwards'})})}
 function fit(){var h=0;D.forEach(function(d){P.textContent=d;h=Math.max(h,P.offsetHeight)});P.style.setProperty('--dh',h+'px');P.textContent=D[m]}
 var usr=false,TR=$('.sh4-tr',K),KN=$('.sh4-kn',K),HN=document.createElement('p');
 HN.className='tr4-hn sh4-hn';HN.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5 2 8l3 3M11 5l3 3-3 3M2 8h12"/></svg><span>Drag the dial to see who runs what</span>';o.insertBefore(HN,K);
 K.setAttribute('role','slider');K.tabIndex=0;K.setAttribute('aria-label','Who runs it');K.setAttribute('aria-valuemin','1');K.setAttribute('aria-valuemax','3');
 function aria(){K.setAttribute('aria-valuenow',m+1);K.setAttribute('aria-valuetext',$('span',B[m]).textContent)}
 function tick(){if(!vis||usr)return;set((m+1)%3,true);aria();T=setTimeout(tick,m===2?4200:3200)}
 function take(){usr=true;clearTimeout(T);o.classList.add('usr')}
 function v(x){var r=TR.getBoundingClientRect();return Math.max(0,Math.min(1,(x-r.left)/r.width))}
 function go(i){if(i!==m){set(i,true);aria();buzz(5)}}
 /* drag the knob (or sideways anywhere on the dial); it follows the finger and settles on the nearest stop. A tap picks the stop under it. */
 var p0=null;
 K.addEventListener('pointerdown',function(e){p0={x:e.clientX,y:e.clientY,id:e.pointerId,s:e.target===KN};if(p0.s)start()});
 function start(){take();p0.s=1;K.classList.add('dg');try{K.setPointerCapture(p0.id)}catch(_){}}
 K.addEventListener('pointermove',function(e){if(!p0)return;var dx=e.clientX-p0.x,dy=e.clientY-p0.y;if(!p0.s&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy))start();
  if(p0.s){var r=TR.getBoundingClientRect(),raw=(e.clientX-r.left)/r.width,q=Math.max(0,Math.min(1,raw));go(Math.round(q*2));K.style.setProperty('--kxn',q);rubber(K,raw<0?raw:raw>1?raw-1:0,r.width)}});
 function up(e){if(!p0)return;if(!p0.s){take();go(Math.round(v(e.clientX)*2))}K.classList.remove('dg');K.style.setProperty('--kxn',m/2);rubber(K,0,0);p0=null}
 K.addEventListener('pointerup',up);K.addEventListener('pointercancel',function(){K.classList.remove('dg');K.style.setProperty('--kxn',m/2);rubber(K,0,0);p0=null});
 K.addEventListener('keydown',function(e){var n={ArrowRight:m+1,ArrowUp:m+1,ArrowLeft:m-1,ArrowDown:m-1,Home:0,End:2}[e.key];if(n==null)return;e.preventDefault();take();go(Math.max(0,Math.min(2,n)))});
 set(RM?2:0,false);aria();fit();addEventListener('resize',fit);if(RM)return;
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;clearTimeout(T);if(vis){o.classList.add('nud4');if(!usr)T=setTimeout(tick,2600)}},{threshold:.35}).observe(o)})();

/* research figures (strip and rows): count up once when they come on screen */
[['#rs4','.rs4-n b','in'],['#st4','b','cu']].forEach(function(q){var s=$(q[0]);if(!s)return;var B=$$(q[1],s);
 if(RM){s.classList.add(q[2]);return}
 B.forEach(function(b){b.textContent='0'+b.dataset.u});
 onView(s,function(){s.classList.add(q[2]);var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-k,3);
  B.forEach(function(b){b.textContent=Math.round(b.dataset.n*e)+b.dataset.u});if(k<1)requestAnimationFrame(f)})(t0)},.5)});

/* continuous improvement: each strip row opens the drawer with its card. The drawer gets its own header (section, title, one line), a footer that steps between the two cards, and a softer backdrop */
(function(){var s=$('#ci4');if(!s)return;var sh=$('#sh'),shp=$('.sh-p',sh),hh=$('.sh-h',sh),T=$('#sht'),C=$('#shc'),cur=-1,tm;
 var D=[{k:'tr4',t:'Example trace',s:'One invoice, six steps, each one recorded.'},{k:'rn4',t:'The improvement loop',s:'How that correction ships as a new version.'}];
 D.forEach(function(d){d.n=$('#'+d.k)});
 var AR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',AL='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4"/></svg>';
 function thumb(i){var r=$$('li',s)[i],t=r&&$('.ci4-pk',r);if(!t)return document.createElement('span');var c=t.cloneNode(true);c.classList.add('ci4-pkc');return c}
 function deco(i){clearTimeout(tm);tm=0;sh.classList.remove('fo');sh.classList.add('ci4s');var hd=$('.ci4-hd',sh);
  if(!hd){hd=document.createElement('div');hd.className='ci4-hd';hd.innerHTML='<div class="ci4-tx"></div>';hh.insertBefore(hd,hh.firstChild);var tx=$('.ci4-tx',hd);tx.appendChild(T);var sp=document.createElement('p');sp.className='ci4-sub';tx.appendChild(sp)}
  $('.ci4-sub',hd).textContent=D[i].s;T.textContent=D[i].t;
  var ft=$('.ci4-ft',shp);if(!ft){ft=document.createElement('div');ft.className='ci4-ft';shp.appendChild(ft)}
  var o=1-i;
  ft.innerHTML=i===0?'<button type="button" class="ci4-ln" data-go="1"><span>Next: '+D[1].t+'</span>'+AR+'</button>':'<button type="button" class="ci4-ln bk" data-go="0">'+AL+'<span>Back: '+D[0].t+'</span></button>';
  $$('[data-go]',ft).forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.go);buzz(5)})});
  var dn=$('.ci4-dn',ft);if(dn)dn.addEventListener('click',closeSheet)}
 var rows=$$('li',s),pr;
 function rect(i){var r=rows[i]&&$('.ci4-pk',rows[i]);if(!r)return null;var q=r.getBoundingClientRect();return q.bottom>0&&q.top<innerHeight?q:null}
 function clip(q){var P=shp.getBoundingClientRect();return 'inset('+(q.top-P.top)+'px '+(P.right-q.right)+'px '+(P.bottom-q.bottom)+'px '+(q.left-P.left)+'px round 12px)'}
 var FULL='inset(0px 0px 0px 0px round 20px 20px 0px 0px)';
 /* open and close are a plain slide: up from the bottom, back down; no morph from the card */
 function fold(){}
 var GT=document.createElement('i'),GB=document.createElement('i');GT.className='gb4 gb4-t';GB.className='gb4 gb4-b';[GT,GB].forEach(function(g){g.setAttribute('aria-hidden','true')});
 function edges(){if(!sh.classList.contains('ci4s'))return;if(GT.parentNode!==shp){shp.appendChild(GT);shp.appendChild(GB)}
  var top=C.offsetTop,bot=shp.clientHeight-(C.offsetTop+C.offsetHeight),m=C.scrollHeight-C.clientHeight,y=C.scrollTop;
  GT.style.top=top+'px';GB.style.bottom=bot+'px';GT.classList.toggle('on',y>2);GB.classList.toggle('on',m-y>2)}
 var raf=0;function sp(){raf=0;var m=C.scrollHeight-C.clientHeight;if(pr)pr.firstChild.style.transform='scaleY('+(m>0?(C.scrollTop/m).toFixed(3):1)+')';edges()}
 C.addEventListener('scroll',function(){if(sh.classList.contains('ci4s')&&!raf)raf=requestAnimationFrame(sp)},{passive:true});
 /* in these drawers only the grabber and header drag the drawer down; touches on the content scroll it and nothing else */
 C.addEventListener('touchstart',function(e){if(sh.classList.contains('ci4s'))e.stopPropagation()},{passive:true});
 function show(i,opener){var d=D[i];if(!d.n)return;var was=sh.classList.contains('on');cur=i;
  if(!was){openSheet(d.t,'',opener)}else{C.innerHTML='';C.scrollTop=0}
  C.appendChild(d.n);deco(i);C.classList.remove('in5');if(was){void C.offsetWidth;C.classList.add('in5')}
  if(d.n.rk)d.n.rk();dispatchEvent(new Event('resize'));requestAnimationFrame(edges);setTimeout(edges,520)}
 addEventListener('resize',function(){requestAnimationFrame(edges)});
 $$('button',s).forEach(function(b,i){b.addEventListener('click',function(){show(i,b);buzz(5)})});
 /* when the drawer closes, hand it back to the rest of the page as it was */
 new MutationObserver(function(){if(sh.classList.contains('on')||!sh.classList.contains('ci4s')||tm)return;fold();tm=setTimeout(function(){tm=0;if(sh.classList.contains('on'))return;
  sh.classList.remove('ci4s');var hd=$('.ci4-hd',sh);if(hd){hh.insertBefore(T,hd);hd.remove()}var ft=$('.ci4-ft',shp);if(ft)ft.remove();if(pr){pr.remove();pr=null}sh.classList.remove('cd');sh.classList.remove('fo');C.classList.remove('in5')},520)}).observe(sh,{attributes:true,attributeFilter:['class']})})();

/* chapter pill: make it plain that it opens the list of chapters. Collapsed it reads "Chapters" with an up arrow; when it widens it shows "Chapter 2 of 8" and the name */
(function(){var c=$('#dkc');if(!c)return;var n=$('#dkn'),sm=$('.dk-t small',c),tot=$$('main [data-ch]').filter(function(x){return x.id!=='top'&&x.id!=='contact'}).length,UP='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 10l4-4 4 4"/></svg>';
 var k=document.createElement('span');k.className='dk-k';k.textContent='Chapters';c.appendChild(k);
 var u=document.createElement('i');u.className='dk-u';u.setAttribute('aria-hidden','true');u.innerHTML=UP;c.appendChild(u);
 function lab(){var i=parseInt(n.textContent,10)||1;sm.textContent='Chapter '+i+' of '+tot;c.setAttribute('aria-label','Chapter '+i+' of '+tot+'. Open the list of chapters')}
 lab();new MutationObserver(lab).observe(n,{childList:true,characterData:true,subtree:true})})();

/* chapter pill, part 2: the first time it appears it says what it does; a sideways swipe on it moves to the next or previous chapter; the list marks where you are */
(function(){var dk=$('#dk'),c=$('#dkc');if(!dk||!c)return;var sm=$('.dk-t small',c),n=$('#dkn'),said=false;
 try{said=sessionStorage.getItem('rk-dk-hint')==='1'}catch(_){}
 var secs=$$('main [data-ch]').filter(function(x){return x.id!=='top'&&x.id!=='contact'});
 function hint(){if(said)return;said=true;try{sessionStorage.setItem('rk-dk-hint','1')}catch(_){}
  /* own timer (the engine uses dk._w for its widen timer, which cancelled ours and left the hint stuck); under 360px the arrow pulses with no text, as the text has no room */
  setTimeout(function(){if(!dk.classList.contains('on'))return;var tiny=innerWidth<390;if(!tiny){sm.textContent='See all chapters';dk.classList.add('wide')}dk.classList.add('hn');clearTimeout(dk._h4);
   dk._h4=setTimeout(done,3200)},500)}
 function done(){clearTimeout(dk._h4);if(!dk.classList.contains('hn'))return;dk.classList.remove('wide','hn');var i=parseInt(n.textContent,10)||1;sm.textContent='Chapter '+i+' of '+secs.length}
 new MutationObserver(function(){if(dk.classList.contains('on'))hint();else done()}).observe(dk,{attributes:true,attributeFilter:['class']});
 /* the chapter count rewrites the label: keep the hint text until the hint ends */
 new MutationObserver(function(){if(dk.classList.contains('hn')&&innerWidth>=390&&sm.textContent!=='See all chapters')sm.textContent='See all chapters'}).observe(sm,{childList:true,characterData:true,subtree:true});
 function go(d){var i=(parseInt(n.textContent,10)||1)-1+d;if(i<0||i>=secs.length)return;buzz(5);secs[i].scrollIntoView({behavior:RM?'auto':'smooth'})}
 var p0=null,sw=false;
 c.addEventListener('touchstart',function(e){var t=e.touches[0];p0={x:t.clientX,y:t.clientY};sw=false},{passive:true});
 c.addEventListener('touchmove',function(e){if(!p0)return;var t=e.touches[0],dx=t.clientX-p0.x;if(!sw&&Math.abs(dx)>36&&Math.abs(dx)>Math.abs(t.clientY-p0.y)*1.5){sw=true;go(dx<0?1:-1)}},{passive:true});
 c.addEventListener('touchend',function(){p0=null},{passive:true});
 /* a swipe is not a tap: stop the list opening after one */
 c.addEventListener('click',function(e){if(sw){sw=false;e.stopImmediatePropagation();e.preventDefault()}},true);
 new MutationObserver(function(){if(!sh.classList.contains('on'))return;var on=$('#sh .chs li.on');if(on&&!$('em',on)){var b=$('button',on),em=document.createElement('em');em.textContent="You're here";b.insertBefore(em,b.lastChild)}}).observe(sh,{attributes:true,attributeFilter:['class']})})();


/* 16 Dec 2026: What we do deck eases to the front card's own height when it changes */
(function(){document.querySelectorAll('.otr.deck').forEach(function(d){var h=d.offsetHeight,q=false,
 rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function fit(){q=false;d.style.height='';var n=d.offsetHeight;if(rm||Math.abs(n-h)<2){h=n;return}
  d.style.height=h+'px';d.offsetHeight;d.style.height=n+'px';h=n;
  clearTimeout(d._hT);d._hT=setTimeout(function(){d.style.height=''},450)}
 new MutationObserver(function(){if(!q){q=true;requestAnimationFrame(fit)}}).observe(d,{subtree:true,attributes:true,attributeFilter:['data-r']});
 addEventListener('resize',function(){if(!d.style.height)h=d.offsetHeight})})})();

/* closing band: improvement loops (page 4). Runs circle the control layer on looping tracks; each lap passes a check gate at the top and briefly turns aqua (traced and tested) */
(function(){var sec=document.getElementById('contact'),cv=document.getElementById('mosaic');if(!cv)return;var cx=cv.getContext('2d');
 var RMQ=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var C=['#F2C894','#7FD0D8','#A9C2FC','#7FA6FB','#386AF8'];var W,H,T=[],vis=false,last=0,mx,my;
 function pt(tr,t){var L=tr.L,R=tr.R,P=tr.P,d=((t%1)+1)%1*P;
  if(d<2*L)return[mx-L+d,my-R];d-=2*L;
  if(d<Math.PI*R){var a=-Math.PI/2+d/R;return[mx+L+Math.cos(a)*R,my+Math.sin(a)*R]}d-=Math.PI*R;
  if(d<2*L)return[mx+L-d,my+R];d-=2*L;var b=Math.PI/2+d/R;return[mx-L+Math.cos(b)*R,my+Math.sin(b)*R]}
 function build(){var k=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*k;cv.height=H*k;cx.setTransform(k,0,0,k,0,0);
  var card=sec.querySelector('.card,.nx-c'),c=card.getBoundingClientRect(),r=sec.getBoundingClientRect();
  mx=(c.left+c.right)/2-r.left;my=(c.top+c.bottom)/2-r.top;var ch=c.height,cw=c.width,ph=W<700;T=[];
  var n=ph?12:9,gap=ph?24:30;
  for(var i=0;i<n;i++){var R=ch/2+(ph?18:26)+i*gap,L=Math.max(0,cw/2-ch/2+i*(ph?0:10)),P=4*L+2*Math.PI*R,m=Math.max(3,Math.round(P/(ph?120:150))),D=[];
   for(var j=0;j<m;j++)D.push({t:(j+Math.random()*.7)/m,c:C[Math.floor(Math.random()*5)],a:.22+Math.random()*.3,len:16+Math.random()*28,f:0});
   T.push({R:R,L:L,P:P,v:(i%2?-1:1)*(24+Math.random()*16)/P,D:D,o:Math.max(.25,1-i*.07)})}}
 function seg(tr,d){var s=d.len/tr.P,p=[];for(var q=0;q<=6;q++)p.push(pt(tr,d.t-s*q/6));return p}
 function draw(dt){cx.clearRect(0,0,W,H);cx.lineCap='round';cx.lineJoin='round';
  for(var i=0;i<T.length;i++){var tr=T[i];
   cx.globalAlpha=1;cx.strokeStyle='rgba(23,44,80,.05)';cx.lineWidth=1;cx.beginPath();
   for(var q=0;q<=120;q++){var a=pt(tr,q/120);q?cx.lineTo(a[0],a[1]):cx.moveTo(a[0],a[1])}cx.stroke();
   var g=pt(tr,tr.L/tr.P);cx.fillStyle='#fff';cx.strokeStyle='rgba(23,44,80,.12)';cx.beginPath();cx.arc(g[0],g[1],3,0,7);cx.fill();cx.stroke();
   for(var j=0;j<tr.D.length;j++){var d=tr.D[j],t0=d.t;d.t+=tr.v*dt;
    var tg=tr.L/tr.P,crossed=tr.v>0?(((t0-tg)%1+1)%1>.9&&((d.t-tg)%1+1)%1<.1):(((t0-tg)%1+1)%1<.1&&((d.t-tg)%1+1)%1>.9);
    if(crossed)d.f=1;d.f=Math.max(0,d.f-dt*.6);
    var p=seg(tr,d);cx.globalAlpha=d.a*tr.o+d.f*.35;cx.strokeStyle=d.f>.05?'#7FD0D8':d.c;cx.lineWidth=7;cx.beginPath();
    for(var q=0;q<p.length;q++)q?cx.lineTo(p[q][0],p[q][1]):cx.moveTo(p[q][0],p[q][1]);cx.stroke()}}
  cx.globalAlpha=1}
 function loop(n){var dt=last?Math.min(.05,(n-last)/1000):0;last=n;draw(dt);if(vis)requestAnimationFrame(loop)}
 build();draw(0);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();draw(0)},150)});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){build();draw(0)});
 if(RMQ)return;new IntersectionObserver(function(es){es.forEach(function(e){var was=vis;vis=e.isIntersecting;if(vis&&!was){last=0;requestAnimationFrame(loop)}})},{threshold:.1}).observe(sec);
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
