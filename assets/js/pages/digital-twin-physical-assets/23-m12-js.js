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

/* ================= digital twin page parts ================= */
var DT={"states": [["Now · 10:42", ["182", "2.1", "88", "41"], ["", "", "", ""], "Live from the PLC, vibration sensor and maintenance log"], ["Forecast · next 14 days", ["184", "4.5", "91", "42"], ["", "hold", "", ""], "Bearing vibration reaches the alarm level in about 9 days"], ["What if · change in Sunday shutdown", ["192", "2.2", "90", "42"], ["hold", "", "", ""], "No line stop, about 6 hours of planned work"], ["Suggestion · for approval", ["174", "2.1", "85", "40"], ["ok", "", "", ""], "Once approved, the change is logged and its effect measured"]], "whatif": null, "usesNoun": "machines", "rows": ["", "hold", "ok"]};
/* digital twin pages: phone and tablet parts. Uses the engine's $, $$, RM, buzz, deck and the page data DT. */
function vist(el,fn,th){if(!el)return;new IntersectionObserver(function(es){fn(es[0].isIntersecting)},{threshold:th||.3}).observe(el)}

/* hero must fit one screen with its facts band: drop the card when it can't */
(function(){var c=$('#lpc');if(!c)return;function fit(){hx.classList.remove('tight');if(hx.offsetHeight>innerHeight+1)hx.classList.add('tight')}fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* hero: now, then the forecast, then the what-if */
(function(){var c=$('#lpc');if(!c)return;var li=$$('#lpl li'),T=[],on=false;
 if(RM){li.forEach(function(l){l.classList.add('on')});return}
 function cycle(){T.forEach(clearTimeout);T=[];li.forEach(function(l){l.classList.remove('on')});li[0].classList.add('on');
  li.forEach(function(l,i){if(i)T.push(setTimeout(function(){l.classList.add('on')},1600*i))});T.push(setTimeout(function(){if(on)cycle()},7600))}
 vist(c,function(v){if(v&&!on){on=true;cycle()}else if(!v){on=false;T.forEach(clearTimeout)}},.2)})();

/* signs: tick the ones that apply; what helps collects underneath */
(function(){var b=$('#sy6');if(!b)return;var rs=$$('.sy6-r',b),o=$('#sy6o'),hint=o.innerHTML;
 function upd(){var seen=[],h='';rs.forEach(function(r){if(r.getAttribute('aria-pressed')==='true'){var x=r.dataset.o;if(seen.indexOf(x)<0){seen.push(x);h+='<em>'+x+'</em>'}}});o.innerHTML=h||hint}
 rs.forEach(function(r){r.addEventListener('click',function(){r.setAttribute('aria-pressed',r.getAttribute('aria-pressed')==='true'?'false':'true');buzz(5);upd()})})})();

/* what a twin does: four modes, auto-advance while on screen, pause control */
(function(){var b=$('#tm');if(!b)return;var tb=$$('.tm-tb button',b),ds=$$('.tm-d',b),fl=$$('.tm-fl li',b),tg=$$('.tm-tg li',b),L=$('#tmL'),F=$('#tmF'),O=$('#tmO'),z=$('#tmZ'),n=tb.length,cur=0,T,T2,play=!RM,vis=false;
 var PA=z.innerHTML,PL='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.5v9l7.5-4.5z"/></svg>';
 function set(k){cur=(k+n)%n;var s=DT.states[cur];tb.forEach(function(x,i){x.setAttribute('aria-selected',i===cur)});ds.forEach(function(d,i){d.hidden=i!==cur});
  L.textContent=s[0];F.textContent=s[3];O.textContent=(cur+1)+' of '+n;
  fl.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('.fq i').style.setProperty('--l',s[1][j]+'%');li.querySelector('small').textContent=s[1][j]+'%'});
  tg.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('em').textContent=s[1][j];var pt=$('.sch-p[data-p="'+li.dataset.p+'"]',b);if(pt)pt.setAttribute('class','sch-p'+(pt.dataset.k?' k':'')+(s[2][j]?' '+s[2][j]:''))});
  clearTimeout(T2);b.classList.toggle('sg',cur===n-1);b.classList.remove('ap');if(cur===n-1)T2=setTimeout(function(){b.classList.add('ap')},RM?0:1600)}
 function loop(){clearTimeout(T);if(play&&vis)T=setTimeout(function(){set(cur+1);loop()},6000)}
 function pz(v){play=v;z.innerHTML=v?PA:PL;z.setAttribute('aria-label',v?'Pause':'Play');loop()}
 tb.forEach(function(x,i){x.addEventListener('click',function(){set(i);pz(false);buzz(5)})});
 $$('.ctl [data-d]',b).forEach(function(x){x.addEventListener('click',function(){set(cur+(+x.dataset.d));pz(false)})});
 z.addEventListener('click',function(){pz(!play)});
 set(0);pz(play);vist(b,function(v){vis=v;loop()})})();

/* What we do: this page's three samples, playing on the front card */
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0,V=[];
 (function(){var ems=$$('.fd1 em',o),T=[],TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
  function done(){T.forEach(clearTimeout);ems.forEach(function(e){e.className='ok';e.innerHTML=TK+e.dataset.ok})}
  function run(){T.forEach(clearTimeout);T=[];ems.forEach(function(e){e.className='';e.textContent='Checking'});ems.forEach(function(e,i){T.push(setTimeout(function(){e.className='ok';e.innerHTML=TK+e.dataset.ok},500+i*480))});T.push(setTimeout(run,500+ems.length*480+2600))}
  V.push({start:run,stop:done})})();
 (function(){var a=$('.fc2 .act',o),T;function run(){a.style.setProperty('--o','400');T=setTimeout(function(){a.style.setProperty('--o','0')},60)}
  V.push({start:function(){clearTimeout(T);run()},stop:function(){clearTimeout(T);a.style.setProperty('--o','0')}})})();
 (function(){var g=$('.ag3',o),T;function run(){g.classList.remove('ok');clearTimeout(T);T=setTimeout(function(){g.classList.add('ok');T=setTimeout(run,3200)},1800)}
  V.push({start:run,stop:function(){clearTimeout(T);g.classList.add('ok')}})})();
 function sync(){V.forEach(function(v,i){if(vis&&i===act&&!RM)v.start();else v.stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o)})();

/* what-if: the same sample model as desktop */
(function(){var c=$('#wi');if(!c)return;var W=DT.whatif,I=W.inputs,ctl=[],bars=$$('#wiBars li');
 I.forEach(function(inp,k){var el=$('#wi'+k);ctl.push(el);
  if(inp.type==='range'){var v=$('#wi'+k+'v');var paint=function(){el.style.setProperty('--f',((el.value-el.min)/(el.max-el.min)*100)+'%');v.textContent=inp.fmt.replace('{v}',el.value)};el.addEventListener('input',function(){paint();calc()});el._paint=paint;paint()}
  else if(inp.type==='seg'){var bs=$$('button',el),ind=$('i',el);var setS=function(val){bs.forEach(function(b,j){var on=b.dataset.v==val;b.setAttribute('aria-pressed',on);if(on)ind.style.setProperty('--k',j)});el.dataset.v=val};
   bs.forEach(function(b){b.addEventListener('click',function(){setS(b.dataset.v);buzz(5);calc()})});el._set=setS;setS(inp.value)}
  else el.addEventListener('click',function(){el.setAttribute('aria-checked',el.getAttribute('aria-checked')!=='true');buzz(5);calc()})});
 function get(){var o={grow:0,mult:1,sw:false};I.forEach(function(inp,k){var el=ctl[k];if(inp.type==='range')o.grow=+el.value;else if(inp.type==='seg')o.mult=+el.dataset.v;else o.sw=el.getAttribute('aria-checked')==='true'});return o}
 function model(o){var d=W.base*(1+o.grow/100),caps=W.caps.map(function(x,i){var c=x;if(i===W.seg_station)c*=o.mult;if(o.sw&&i===W.sw_station)c*=W.sw_factor;return c});
  var B=Math.min.apply(null,caps),bi=caps.indexOf(B),ship=Math.min(d,B*1.10),ot=Math.max(0,Math.min(d,B*1.10)-B)/W.uph;
  return {loads:caps.map(function(x){return d/x}),ontime:Math.min(98,Math.round(98*ship/d)),ot:Math.round(ot),bi:bi,bl:d/B}}
 var base=model({grow:I[0].value||0,mult:(I[1]||{}).value||1,sw:false});
 function delta(el,v,unit,goodUp){el.className='';if(!v){el.textContent='Same as the plan';return}el.textContent=(v>0?'+':'−')+Math.abs(v)+unit;el.className=(v>0)===goodUp?'up':'dn'}
 function calc(){var r=model(get()),bn=r.bl>0.9;$('#wo0').textContent=r.ontime+'%';$('#wo1').textContent=r.ot+' h';$('#wo2').textContent=bn?W.stations[r.bi]:'None';
  var d2=$('#wo2d');d2.textContent=bn?Math.round(r.bl*100)+'% loaded':'All under 90%';d2.className=bn&&r.bl>1?'dn':'';
  delta($('#wo0d'),r.ontime-base.ontime,' pts',true);delta($('#wo1d'),r.ot-base.ot,' h',false);
  bars.forEach(function(li,i){var l=r.loads[i];li.classList.toggle('bn',bn&&i===r.bi);li.querySelector('em').style.setProperty('--w',Math.min(100,l*100)+'%');li.querySelector('b').textContent=Math.round(l*100)+'%'})}
 $('#wiRs').addEventListener('click',function(){I.forEach(function(inp,k){var el=ctl[k];if(inp.type==='range'){el.value=inp.value;el._paint()}else if(inp.type==='seg')el._set(inp.value);else el.setAttribute('aria-checked','false')});calc()});
 calc()})();

/* where it pays back: filter moves matching rows to the top */
(function(){var f=$('.us-f');if(!f)return;var bs=$$('button',f),ul=$('#usL'),cnt=$('#usC'),lis=$$('li',ul);
 bs.forEach(function(b,j){b.addEventListener('click',function(){var g=b.dataset.f;bs.forEach(function(x,i){x.setAttribute('aria-pressed',i===j)});buzz(5);
  var first=new Map(lis.map(function(li){return [li,li.getBoundingClientRect().top]}));
  var on=lis.filter(function(li){return g==='all'||li.dataset.g.split(' ').indexOf(g)>-1}),ord=on.concat(lis.filter(function(li){return on.indexOf(li)<0}));
  ord.forEach(function(li,i){li.classList.toggle('off',on.indexOf(li)<0);li.querySelector('small').textContent=('0'+(i+1)).slice(-2);ul.appendChild(li)});
  cnt.textContent=g==='all'?'':on.length+' of '+lis.length+' '+(DT.usesNoun||'decisions')+' apply to '+b.textContent.toLowerCase()+'.';
  if(!RM)lis.forEach(function(li){var d=first.get(li)-li.getBoundingClientRect().top;if(d)li.animate([{transform:'translateY('+d+'px)'},{transform:'none'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'})})})})})();

/* how we work: the rail fills as the steps scroll past */
(function(){var b=$('#st4');if(!b)return;var li=$$('li',b);
 if(RM){b.style.setProperty('--p',1);li.forEach(function(l){l.classList.add('on')});return}
 function upd(){var r=b.getBoundingClientRect(),m=innerHeight*.6,p=Math.max(0,Math.min(1,(m-r.top)/r.height));b.style.setProperty('--p',p.toFixed(3));li.forEach(function(l){l.classList.toggle('on',l.getBoundingClientRect().top<m)})}
 addEventListener('scroll',upd,{passive:true});upd()})();

/* next step: live lines and their twins, tracking each other */
(function(){var sec=$('#contact'),cv=$('#dtwC');if(!sec||!cv)return;var x=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),vis=false,t=0,last=0;
 function size(){W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);draw()}
 function y0(i,px,tt){return Math.sin(px*.012+tt*.6+i*1.7)*10+Math.sin(px*.03-tt*.9+i)*5}
 function draw(){x.clearRect(0,0,W,H);var rows=Math.max(5,Math.round(H/64)),gap=H/(rows+.5);
  for(var i=0;i<rows;i++){var cy=gap*(i+.75),lag=.5+.45*Math.sin(t*.35+i*1.3),px,yy;
   x.setLineDash([]);x.lineWidth=1.5;x.strokeStyle='rgba(169,194,252,.85)';x.beginPath();for(px=0;px<=W;px+=5){yy=cy+y0(i,px,t);px?x.lineTo(px,yy):x.moveTo(px,yy)}x.stroke();
   x.setLineDash([5,6]);x.strokeStyle='rgba(127,208,216,.95)';x.beginPath();for(px=0;px<=W;px+=5){yy=cy+y0(i,px,t-lag*.8)+4;px?x.lineTo(px,yy):x.moveTo(px,yy)}x.stroke();x.setLineDash([])}}
 function loop(n){requestAnimationFrame(loop);if(!vis)return;if(last)t+=Math.min(.05,(n-last)/1000);last=n;draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RM)return;new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0},{threshold:.05}).observe(sec);requestAnimationFrame(loop)})();

/* run, grow, transform: three tabs */
(function(){var b=$('#hzm');if(!b)return;var tb=$$('.hzm-tb button',b),ps=$$('.hzm-p',b);
 function set(k){tb.forEach(function(x,i){x.setAttribute('aria-selected',i===k);x.tabIndex=i===k?0:-1});ps.forEach(function(p,i){p.hidden=i!==k})}
 tb.forEach(function(x,i){x.addEventListener('click',function(){set(i);buzz(5)});x.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();var k=(i+d+tb.length)%tb.length;set(k);tb[k].focus()})});set(0)})();


/* ===== Digital twin, asset page v2 parts (16 Dec 2026) ===== */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,EZ=function(k){return 1-Math.pow(1-k,3)};
function seen(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on();else if(off)off()})},{threshold:th||.3}).observe(el)}

/* before / after: drag the divider; it sweeps once on entry to show it moves */
(function(){var b=$('#ba');if(!b)return;var r=$('.ba-in',b),moved=false;
 function set(v){b.style.setProperty('--x',v+'%');b.dataset.side=v>50?'wo':'tw'}
 r.addEventListener('input',function(){moved=true;set(r.value)});
 if(RM)return;seen(b,function(){if(b._d||moved)return;b._d=1;var K=[[52,18,900],[18,84,1300],[84,52,900]],i=0;
  (function step(){if(moved||i>=K.length)return;var a=K[i][0],z=K[i][1],d=K[i][2],t0=performance.now();i++;
   (function f(n){if(moved)return;var k=Math.min(1,(n-t0)/d),v=a+(z-a)*EZ(k);set(v);r.value=Math.round(v);if(k<1)requestAnimationFrame(f);else setTimeout(step,150)})(t0)})()},null,.5)})();

/* run, grow, transform: expanding panels */
(function(){var w=$('#xp3s');if(!w)return;var cs=$$('.xp3',w);
 function open(i,user){var col=getComputedStyle(w).flexDirection!=='row',was=cs[i].classList.contains('on');if(col&&was&&user){cs[i].classList.remove('on');$('.xp3-b',cs[i]).setAttribute('aria-expanded',false);return}cs.forEach(function(c,j){c.classList.toggle('on',j===i);$('.xp3-b',c).setAttribute('aria-expanded',j===i)});
  if(col&&user)setTimeout(function(){var r=cs[i].getBoundingClientRect();if(r.top<80||r.top>innerHeight*.6)scrollTo({top:r.top+scrollY-90,behavior:RM?'auto':'smooth'})},480)}
 cs.forEach(function(c,i){var b=$('.xp3-b',c);b.addEventListener('click',function(){open(i,true)});
  b.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();var n=(i+d+cs.length)%cs.length;open(n);$('.xp3-b',cs[n]).focus()})});
 function fit(){if(getComputedStyle(w).flexDirection!=='row'){w.style.minHeight='';return}var m=0;cs.forEach(function(c){var on=c.classList.contains('on');var h=$('.xp3-b',c).offsetHeight+$('.xp3-in',c).scrollHeight;if(on||1)m=Math.max(m,h)});w.style.minHeight=Math.max(m,420)+'px'}
 if(document.fonts)document.fonts.ready.then(fit);var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,150)});fit()})();

/* what a twin does: steps scroll past, the pinned machine card follows */
(function(){var sc=$('#sc');if(!sc||!window.DT)return;var st=$$('.sc-s',sc),card=$('#scC'),lab=$('#scL'),ft=$('#scF'),dots=$$('.sc-d i',card),tg=$$('.sc-tg li',card),L=$('.sc-l',sc),S=DT.states,k=-1,T=0;
 var sgb=$('.sc-sg b',card);if(sgb&&DT.sg)sgb.textContent=DT.sg;
 function show(i){if(i===k)return;k=i;var s=S[i];st.forEach(function(e,j){e.classList.toggle('on',j===i)});dots.forEach(function(d,j){d.classList.toggle('on',j<=i)});
  var gp=$$('.sc-g',card),kd=$('#scK',card);gp.forEach(function(g,j){g.classList.toggle('on',j===i)});lab.textContent=gp[i]?gp[i].dataset.t:s[0];if(kd&&gp[i])kd.textContent=gp[i].dataset.kd;$$('.sc-st li',card).forEach(function(l,j){l.classList.toggle('on',j===i);l.classList.toggle('dn',j<i)});L.style.setProperty('--p',((i+1)/st.length*100)+'%');
  tg.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('em').textContent=s[1][j];var pt=$('.sch-p[data-p="'+li.dataset.p+'"]',card);if(pt)pt.setAttribute('class','sch-p'+(pt.dataset.k?' k':'')+(s[2][j]?' '+s[2][j]:''))});
  }
 var vs=$$('.sc-v',sc);vs.forEach(function(bt,j){bt.addEventListener('click',function(){show(j)});bt.addEventListener('keydown',function(ev){var d=ev.key==='ArrowDown'||ev.key==='ArrowRight'?1:ev.key==='ArrowUp'||ev.key==='ArrowLeft'?-1:0;if(!d)return;ev.preventDefault();var n=(j+d+vs.length)%vs.length;show(n);vs[n].focus()})});
 var _sh=show;show=function(i){_sh(i);vs.forEach(function(bt,j){bt.classList.toggle('on',j===i);bt.setAttribute('aria-selected',j===i?'true':'false');bt.tabIndex=j===i?0:-1});card.classList.remove('flash');void card.offsetWidth;card.classList.add('flash')};
 var NM=$$('.sc-dt .sc-dn',card).map(function(e){return e.textContent.split('·').pop().trim()});
 var _sh2=show;show=function(i){_sh2(i);var n=$('#scN',sc),x=$('#scNx',sc);if(n)n.textContent='0'+(i+1);if(x)x.textContent=i<vs.length-1?'Next: '+NM[i+1]:'Back to: '+NM[0]};
 $$('.sc-nb',sc).forEach(function(b){b.addEventListener('click',function(){var c=vs.findIndex(function(v){return v.classList.contains('on')});show((c+ +b.dataset.d+vs.length)%vs.length)})});
 $$('.sc-st button',card).forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.k)})});
 $$('.sg4-a[data-opt]').forEach(function(a){a.addEventListener('click',function(e){if(!st[+a.dataset.opt])return;e.preventDefault();show(+a.dataset.opt);sc.scrollIntoView({behavior:RM?'auto':'smooth'})})});
 show(0)})();

/* under the hood: beams between real boxes, redrawn on resize; packets travel while on screen */
(function(){var fw=$('#fw');if(!fw)return;var sv=$('#fwS'),NS='http://www.w3.org/2000/svg',ins=$$('.fw-n.i',fw),outs=$$('.fw-n.o',fw),core=$('.fw-core',fw),caps=JSON.parse(fw.dataset.caps),T=$('#fwT'),D=$('#fwD'),P=[],vis=false,raf=0,pk=[],last=0;
 function mk(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
 function draw(){sv.innerHTML='';P=[];var R=fw.getBoundingClientRect(),c=core.getBoundingClientRect();
  function rel(r){return {l:r.left-R.left,r:r.right-R.left,m:r.top-R.top+r.height/2}}
  var cc=rel(c);
  var V=ins[0].getBoundingClientRect().bottom<=c.top+1,cw=c.width,ct=c.top-R.top,cb=c.bottom-R.top,cl=c.left-R.left;
  var bi=ins.map(function(n){return n.getBoundingClientRect()}),bo=outs.map(function(n){return n.getBoundingClientRect()}),gi={l:Math.min.apply(null,bi.map(function(r){return r.left}))-R.left,b:Math.max.apply(null,bi.map(function(r){return r.bottom}))-R.top},go={l:Math.min.apply(null,bo.map(function(r){return r.left}))-R.left,t:Math.min.apply(null,bo.map(function(r){return r.top}))-R.top};gi.w=Math.max.apply(null,bi.map(function(r){return r.right}))-R.left-gi.l;go.w=Math.max.apply(null,bo.map(function(r){return r.right}))-R.left-go.l;
  function H(x1,y1,x2,y2){var mx=(x1+x2)/2;return 'M'+x1+' '+y1+'C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2}
  function Vt(x1,y1,x2,y2){var my=(y1+y2)/2;return 'M'+x1+' '+y1+'C'+x1+' '+my+' '+x2+' '+my+' '+x2+' '+y2}
  ins.forEach(function(n,i){var r=n.getBoundingClientRect(),a=rel(r),f=(i+.5)/ins.length,d=V?Vt(gi.l+gi.w*f,gi.b,cl+cw*(.2+.6*f),ct):H(a.r,a.m,cc.l,cc.m-30+60*i/(ins.length-1));var p=mk('path',{d:d,class:'ln'});sv.appendChild(p);P.push({p:p,from:n,to:core,len:p.getTotalLength()})});
  outs.forEach(function(n,i){var r=n.getBoundingClientRect(),a=rel(r),f=(i+.5)/outs.length,d=V?Vt(cl+cw*(.2+.6*f),cb,go.l+go.w*f,go.t):H(cc.r,cc.m-24+48*i/(outs.length-1),a.l,a.m);var p=mk('path',{d:d,class:'ln'});sv.appendChild(p);P.push({p:p,from:core,to:n,len:p.getTotalLength(),out:1})});
  pk=[];var g=mk('g',{});sv.appendChild(g);
  for(var i=0;i<6;i++){var c0=mk('circle',{r:4.5,class:'pk'+(i%3===2?' tr':''),cx:-9999,cy:-9999});g.appendChild(c0);pk.push({c:c0,t:-i*.55,path:null})}var se=$('.sel',fw);if(se)P.forEach(function(x){x.p.classList.toggle('on',x.from===se||x.to===se||se===core)})}
 function pick(o){var ins_=P.filter(function(x){return !x.out}),outs_=P.filter(function(x){return x.out});o.a=ins_[Math.floor(Math.random()*ins_.length)];o.b=outs_[Math.floor(Math.random()*outs_.length)]}
 function flash(el){el.classList.add('fsh');setTimeout(function(){el.classList.remove('fsh')},400)}
 function loop(n){raf=requestAnimationFrame(loop);if(!vis||!P.length)return;var dt=last?Math.min(.05,(n-last)/1000):0;last=n;
  pk.forEach(function(o){o.t+=dt*.55;if(o.t<0){o.c.setAttribute('cx',-9999);return}if(!o.a)pick(o);var seg,k;
   if(o.t<1){seg=o.a;k=EZ(o.t)}else if(o.t<1.25){if(!o.f1){o.f1=1;flash(core)}o.c.setAttribute('cx',-9999);return}else if(o.t<2.25){seg=o.b;k=EZ(o.t-1.25)}else{if(!o.f2){o.f2=1;flash(o.b.to)}o.t=-Math.random()*.8;o.a=o.b=null;o.f1=o.f2=0;o.c.setAttribute('cx',-9999);return}
   var pt=seg.p.getPointAtLength(seg.len*k);o.c.setAttribute('cx',pt.x);o.c.setAttribute('cy',pt.y)})}
 function sel(el){$$('.sel',fw).forEach(function(x){x.classList.remove('sel')});el.classList.add('sel');var c=caps[el.dataset.id];T.textContent=c[0];D.textContent=c[1];
  P.forEach(function(x){x.p.classList.toggle('on',x.from===el||x.to===el||el===core)})}
 ins.concat(outs,[core]).forEach(function(el){el.addEventListener('click',function(){sel(el)})});sel(core);
 draw();if(document.fonts)document.fonts.ready.then(draw);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(draw,120)});
 if(RM)return;seen(fw,function(){vis=true;last=0},function(){vis=false},.15);raf=requestAnimationFrame(loop)})();

/* built for your size: one toggle, two ways to buy */
(function(){var c=$('#tg2');if(!c)return;var bs=$$('.tg2-s button',c),ind=$('.tg2-s i',c);
 function set(v){c.dataset.v=v;ind.style.setProperty('--k',v);bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==v)})}
 bs.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.v)})});set(c.dataset.v)})();

/* where it pays back: filter tiles, open a machine in the drawer */
(function(){var mg=$('#mg');if(!mg)return;var lis=$$('li',mg),f=$('.mf'),fb=f?$$('button',f):[],cnt=$('#usC'),dr=$('#dr'),_0=(document.body.appendChild($('#dr')),0),M=JSON.parse(dr.dataset.m),last=null,TK='<span class="dtk"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg></span>';
 fb.forEach(function(b,j){b.addEventListener('click',function(){var g=b.dataset.f;fb.forEach(function(x,i){x.setAttribute('aria-pressed',i===j)});var n=0;
  lis.forEach(function(li){var on=g==='all'||li.dataset.g.split(' ').indexOf(g)>-1;li.classList.toggle('off',!on);if(on)n++});
  if(cnt)cnt.textContent=g==='all'?'':n+' of '+lis.length+' machines fit '+b.textContent.toLowerCase()+'.'})});
 function fill(k){var m=M[k];$('#drI').innerHTML=m.ic;$('#drT').textContent=m.n;$('#drQ').textContent=m.q;$('#drS').innerHTML=m.sig.map(function(s){return '<li>'+s+'</li>'}).join('');
  $('#drR').textContent=m.run;$('#drG').textContent=m.grow;$('#drX').textContent=m.tr;$('#drM').textContent=m.m}
 function open(k,btn){last=btn;fill(k);dr.hidden=false;document.documentElement.classList.add('dr-lock');requestAnimationFrame(function(){requestAnimationFrame(function(){dr.classList.add('dop');$('.dr-x',dr).focus({preventScroll:true})})})}
 function close(){dr.classList.remove('dop');document.documentElement.classList.remove('dr-lock');setTimeout(function(){dr.hidden=true},RM?0:300);if(last)last.focus({preventScroll:true})}
 $$('.mt',mg).forEach(function(b){b.addEventListener('click',function(){open(+b.dataset.k,b)})});
 $$('[data-x]',dr).forEach(function(x){x.addEventListener('click',close)});
 $('.dr-a',dr).addEventListener('click',close);
 dr.addEventListener('keydown',function(e){if(e.key==='Escape'){close();return}if(e.key!=='Tab')return;var fs=$$('button,a[href]',dr).filter(function(x){return x.offsetParent!==null});var a=fs[0],z=fs[fs.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}})})();

/* how we work: plan bars grow in turn */
(function(){var p=$('#pl');if(!p)return;if(RM){p.classList.add('in');return}seen(p,function(){p.classList.add('in')},null,.25)})();
})();
/* why a twin: the hidden factory */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
 var h=$('#hf');if(!h)return;var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,I=JSON.parse(h.dataset.i),sw=$('#hfSw'),bs=$$('.hf-s:not(.b),.hf-l button',h),touched=false;
 function sel(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});var x=I[k];$('#hfN').textContent=x[3];$('#hfT').textContent=x[0];$('#hfD').textContent=x[1];var a=$('#hfA');a.hidden=!x[2];$('#hfF').textContent=x[2]}
 function on(v){h.classList.toggle('on',v);sw.setAttribute('aria-checked',v)}
 bs.forEach(function(b){b.addEventListener('click',function(){touched=true;sel(b.dataset.k)})});
 sw.addEventListener('click',function(){touched=true;on(sw.getAttribute('aria-checked')!=='true')});
 sel('s0');
 if(RM){on(true);return}
 new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();h.classList.add('hf-in');setTimeout(function(){if(!touched)on(true)},2200)},{threshold:.45}).observe(h)})();
/* count-up for ranges such as 5–20 */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;[].slice.call(document.querySelectorAll('[data-dtc]')).forEach(function(el){var m=/^(\d+)–(\d+)$/.exec(el.dataset.dtc);if(!m)return;var a=+m[1],b=+m[2];el.textContent='0–0';
 new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-k,3);el.textContent=Math.round(a*e)+'–'+Math.round(b*e);if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6}).observe(el)})})();
/* why a twin: the cost iceberg */
(function(){var c=document.getElementById('ic');if(!c)return;var bs=[].slice.call(c.querySelectorAll('.ic-r')),ps=[].slice.call(c.querySelectorAll('.ic-p'));
 var w=c.querySelector('.ic-w'),v=c.querySelector('.ic-v');function wl(){v.style.setProperty('--wl',(w.offsetTop+1)+'px')}wl();addEventListener('resize',wl);if(document.fonts)document.fonts.ready.then(wl);
 function sel(i){bs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});ps.forEach(function(p,j){p.hidden=j!==i})}
 bs.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();var n=(i+d+bs.length)%bs.length;sel(n);bs[n].focus()})});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.classList.add('in');return}
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();c.classList.add('in')}},{threshold:.3}).observe(c)})();
/* why a twin: explorable shop floor */
(function(){var f=document.getElementById('flr');if(!f)return;var $$=function(s){return [].slice.call(f.querySelectorAll(s))},hs=$$('.flr-h'),ts=$$('.flr-t'),ps=$$('.flr-p'),sw=$$('.flr-sw button'),touched=false;
 function sel(k){hs.concat(ts).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==k)});ps.forEach(function(p){p.hidden=p.dataset.k!=k})}
 function mode(v){f.classList.toggle('on',v==1);sw.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==v)})}
 hs.concat(ts).forEach(function(b){b.addEventListener('click',function(){touched=true;sel(b.dataset.k)})});
 sw.forEach(function(b){b.addEventListener('click',function(){touched=true;mode(b.dataset.v)})});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var i=0,T=0,vis=false;function tour(){clearTimeout(T);if(touched||!vis)return;T=setTimeout(function(){if(touched)return;i=(i+1)%4;sel(i);tour()},4500)}
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)tour();else clearTimeout(T)},{threshold:.4}).observe(f)})();
/* why a twin: signals draw in on entry */
(function(){var g=document.getElementById('sg');if(!g)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){g.classList.add('in');return}
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();g.classList.add('in')}},{threshold:.25}).observe(g)})();
/* ===== v15 phone: Where it pays back, pick the cost to cut ===== */
(function(){var w=document.querySelector('.mcp-w');if(!w)return;var bs=[].slice.call(w.querySelectorAll('button')),lis=[].slice.call(document.querySelectorAll('#mg li')),cnt=document.getElementById('usC');
 function pick(j){var c=bs[j].dataset.c,n=0;bs.forEach(function(b,i){b.setAttribute('aria-pressed',i===j?'true':'false')});
  lis.forEach(function(li){var on=(li.dataset.c||'').split(' ').indexOf(c)>-1;li.classList.toggle('off',!on);li.dataset.on=on?c:'';if(on)n++});
  if(cnt)cnt.textContent=n+' of '+lis.length+' machines cut '+bs[j].textContent+'. Tap any machine to see what a twin does for it.'}
 bs.forEach(function(b,j){b.addEventListener('click',function(){pick(j)})});pick(0)})();
/* ===== /mcp ===== */
/* v17: the card track behaviour now comes from the shared phone kit (rk-m-shared.js, section 4). */
/* v19 How we work: page 5 selectable list; tap a step to open it */
(function(){var b=document.getElementById('hw');if(!b)return;var rs=[].slice.call(b.querySelectorAll('.hw-r'));
 function set(k){rs.forEach(function(r,i){r.classList.toggle('on',i===k);r.querySelector('.hw-b').setAttribute('aria-expanded',i===k?'true':'false')})}
 rs.forEach(function(r,i){r.querySelector('.hw-b').addEventListener('click',function(){set(i);if(typeof buzz==='function')buzz(5)})});set(0)})();
/* v20 Under the hood: page 3 go-live steps (auto-advance while on screen, pause, prev/next, swipe on the grid) */
(function(){var r=document.getElementById('uh');if(!r)return;var Q=function(s){return [].slice.call(r.querySelectorAll(s))};
 var RMq=matchMedia('(prefers-reduced-motion: reduce)').matches,bz=typeof buzz==='function'?buzz:function(){};
 var sb=Q('.uh-tb'),hs=Q('.uh-h'),ps=Q('.uh-p'),ds=Q('.uh-dg'),pz=document.getElementById('uhpz'),N=sb.length,k=-1,play=!RMq,vis=false;
 function rs(b){var f=b.querySelector('b');f.style.animation='none';void f.offsetWidth;f.style.animation=''}
 function set(i){if(i===k)return;k=i;sb.forEach(function(b,j){b.classList.toggle('on',j===i);b.classList.toggle('dn',j<i);b.setAttribute('aria-selected',j===i?'true':'false');rs(b)});
  hs.forEach(function(h,j){h.classList.toggle('on',j===i)});ps.forEach(function(p,j){p.classList.toggle('on',j===i)});
  ds.forEach(function(d,j){d.classList.toggle('on',j===i)});
  document.getElementById('uhn').textContent=i+1;document.getElementById('uhof').textContent=(i+1)+' of '+N;sync()}
 function sync(){r.classList.toggle('uh-ps0',!(play&&vis))}
 var PZ=pz.innerHTML,PL='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.4v9.2a.6.6 0 0 0 .9.5l7.2-4.6a.6.6 0 0 0 0-1L5.9 2.9a.6.6 0 0 0-.9.5z"/></svg>';
 function stop(){play=false;pz.innerHTML=PL;pz.setAttribute('aria-label','Play');r.classList.add('uh-st0');sync()}
 sb.forEach(function(b,j){b.querySelector('b').addEventListener('animationend',function(){if(j===k&&play)set((k+1)%N)});b.addEventListener('click',function(){stop();set(j);bz(5)})});
 pz.addEventListener('click',function(){if(play)stop();else{play=true;pz.innerHTML=PZ;pz.setAttribute('aria-label','Pause');r.classList.remove('uh-st0');rs(sb[k]);sync()}bz(5)});
 Q('.uh-ctl .cb[data-d]').forEach(function(b){b.addEventListener('click',function(){stop();set((k+(+b.dataset.d)+N)%N);bz(5)})});
 var sx=0,wf=document.getElementById('uhwf');wf.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});wf.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){stop();set((k+(dx<0?1:N-1))%N)}},{passive:true});
 if(RMq)stop();set(0);
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;sync()},{threshold:.4}).observe(wf)})();
/* v22 Why a twin: page 1 stacking cards (earlier cards shrink and dim as later ones stack; icons draw in) */
(function(){var st=document.getElementById('wgStk');if(!st)return;var cs=[].slice.call(st.children),N=cs.length,RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 cs.forEach(function(c){[].slice.call(c.querySelectorAll('.wg-qi path,.wg-qi circle,.wg-qi rect,.wg-qi ellipse')).forEach(function(p){try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}});
  new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){c.classList.add('in');o.disconnect()}})},{threshold:.5}).observe(c)});
 if(RMq)return;var q=false;function CL(x){return x<0?0:x>1?1:x}
 function run(){q=false;if(innerWidth>=720)return;var VH=innerHeight;for(var i=0;i<N-1;i++){var d=0;for(var j=i+1;j<N;j++){var t=cs[j].getBoundingClientRect().top,stick=88+j*14;d+=CL((VH*.85-t)/(VH*.85-stick))}cs[i].style.setProperty('--s',(1-d*.05).toFixed(4));cs[i].style.setProperty('--dk',(d*.04).toFixed(3))}}
 addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(run)}},{passive:true});addEventListener('resize',run);run()})();
/* ===== v27 phone: Where it pays back rows open the page drawer ===== */
(function(){var r=document.getElementById('pb');if(!r)return;
 [].slice.call(r.querySelectorAll('.pb-row')).forEach(function(b){b.addEventListener('click',function(){var t=b.nextElementSibling;openSheet(b.querySelector('b').textContent,t.innerHTML,b)})});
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
