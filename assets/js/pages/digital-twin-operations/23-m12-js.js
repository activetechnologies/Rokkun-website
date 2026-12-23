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

/* ================= digital twin for operations: page parts ================= */
var OPS={"exp": [{"l": 0, "d": 0.0, "t": "Order entered", "p": "Sales enters the order with the customer’s payment term.", "r": "Sales order created", "k": ""}, {"l": 1, "d": 0.5, "t": "Credit approved", "p": "Finance checks the customer’s credit and releases the order the same day.", "r": "Credit block released", "k": "", "w": [0.5, "credit check"], "sn": "Credit check"}, {"l": 2, "d": 2.5, "t": "Shipped", "p": "Fulfilment picks, packs and ships within two days.", "r": "Goods issue posted", "k": "", "w": [2.0, "pick and ship"], "sn": "Pick and ship"}, {"l": 1, "d": 3.0, "t": "Invoice raised", "p": "Finance raises the invoice once the goods have left. Three days, end to end.", "r": "Billing document created", "k": "inv", "w": [0.5, "billing"], "sn": "Invoice"}], "obs": [{"l": 0, "d": 0.0, "t": "Order entered", "p": "Sales enters the order, but the payment term field is left blank. The system allows it.", "r": "Sales order created · day 0, 09:12 · payment term: empty", "k": ""}, {"l": 1, "d": 1.0, "t": "Returned to Sales", "p": "Finance cannot release credit without a payment term, so the order goes back to Sales. This is the handoff nobody designed.", "r": "Credit block set · day 1, 10:05 · reason: payment term missing", "k": "ret", "w": [1.0, "in queue"], "wb": 1, "sn": "Finance queue", "o": "Is this reason code used every time? The finance lead checks it against a sample of 40 orders."}, {"l": 0, "d": 3.5, "t": "Payment term added", "p": "The order waits two and a half days in a Sales queue that nobody watches for returns.", "r": "Order changed · day 3, 15:40 · field: payment term", "k": "wait", "w": [2.5, "waiting in Sales"], "sn": "Back with Sales", "why": "Sent back: payment term missing"}, {"l": 1, "d": 4.5, "t": "Credit approved", "p": "Another day in the queue. One person approves nearly every order, and was away on day 4.", "r": "Credit block released · day 4, 16:20 · same approver on 92% of orders", "k": "wait", "w": [1.0, "waiting for the only approver"], "sn": "Approver away", "why": "Only one person approves credit", "o": "Is a second approver allowed? The finance lead confirms the approval policy."}, {"l": 2, "d": 6.5, "t": "Shipped", "p": "Fulfilment picks and ships in two days, as designed. No delay here.", "r": "Goods issue posted · day 6, 11:00", "k": "", "w": [2.0, "pick and ship"], "sn": "Pick and ship"}, {"l": 1, "d": 7.0, "t": "Invoice raised", "p": "The invoice goes out on day 7, four days later than designed. The cash arrives four days later too.", "r": "Billing document created · day 7, 09:30", "k": "inv", "w": [0.5, "billing"], "sn": "Invoice"}], "opts": [{"id": "a", "tag": "Change A", "t": "Sales captures payment terms at order entry", "who": "Owned by Sales · a required field and a short briefing", "fx": {"0": "Term required", "2": "Fewer returns"}, "a": {"k": "c", "lab": "Orders entered with a correct payment term (70% today)", "lo": 70, "hi": 100, "v": 94, "unit": "%", "why": "The estimate depends most on how often Sales fills in the term correctly. A required field still allows a wrong term."}}, {"id": "b", "tag": "Change B", "t": "Finance adds a second credit approver", "who": "Owned by Finance · a delegation rule and one more trained approver", "fx": {"1": "Shorter wait", "3": "Shorter wait"}, "a": {"k": "v", "lab": "Share of the working day a second approver is available", "lo": 20, "hi": 100, "v": 70, "unit": "%", "why": "The estimate depends most on how much of the day the second approver can give to credit checks."}}, {"id": "ab", "tag": "A and B", "t": "Do both", "who": "Sales and Finance · both changes together", "fx": {"0": "Term required", "1": "Shorter wait", "2": "Fewer returns", "3": "Shorter wait"}, "a": null}], "model": {"ret": 0.3, "wait": 1.0, "base": 2.5, "sales": 2.5, "cut": 0.8, "n": 1240}, "where": [{"t": "Customer onboarding", "s": "From signed contract to first use.", "q": "Why do new accounts take three weeks to go live, and which check could run earlier?", "rec": ["CRM", "Document checks", "Billing"], "chg": "Run the document check in parallel with account set-up.", "m": "Days from contract to first use"}, {"t": "Procurement approvals", "s": "From purchase request to purchase order.", "q": "Which requests wait longest for approval, and would a higher limit for repeat suppliers help?", "rec": ["ERP", "Approval emails", "Supplier list"], "chg": "Raise the approval limit for repeat suppliers.", "m": "Days from request to purchase order"}, {"t": "Support escalations", "s": "From first ticket to resolution.", "q": "Why do so many tickets bounce between support levels, and what would a new routing rule change?", "rec": ["Helpdesk", "CRM", "Product logs"], "chg": "Route tickets by product, not by arrival order.", "m": "Reassignments per ticket, time to resolve"}, {"t": "Finance operations", "s": "From period end to closed books.", "q": "Which step holds up the month-end close, and what if two reconciliations ran in parallel?", "rec": ["ERP", "Bank feeds", "Reconciliation files"], "chg": "Start the bank reconciliation two days earlier.", "m": "Days to close the books"}]};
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


/* digital twin for operations: phone and tablet parts. Uses the engine's $, $$, RM, buzz and the page data OPS. */
/* follow one order: switch routes; each step opens to show what the records say */


/* test a change: the same sample model as desktop (illustrative); the panel opens under the chosen change */
(function(){var ul=$('#mtc');if(!ul)return;var M=OPS.model,O=OPS.opts,sel=O[0].id,P=$('#mtcP'),btns=$$('#mtc>li>button'),sl={};
 $$('.mtc-a input',P).forEach(function(inp){sl[inp.dataset.k]=inp;var o=$('#mtcV'+inp.id.slice(4));function p(){inp.style.setProperty('--p',((inp.value-inp.min)/(inp.max-inp.min)*100)+'%');o.textContent=inp.value+'%'}p();inp.addEventListener('input',function(){p();calc()})});
 function model(c,v){var ret=c==null?M.ret:1-c,w=v==null?M.wait:M.wait*(1-M.cut*v),clean=M.base+w;return {days:clean+ret*(M.sales+w),ret:ret*100,p90:ret>=.1?clean+M.sales+w:clean}}
 function val(k,dl){var i=sl[k];if(!i)return null;var x=+i.value+(dl||0);x=Math.max(+i.min,Math.min(+i.max,x));return x/100}
 function run(dl){return model(sel==='b'?null:val('c',dl),sel==='a'?null:val('v',dl))}
 function dy(m){return m!=='ret'}function f(m,x){return dy(m)?x.toFixed(1):Math.round(x)+'%'}function fr(m,a,z){return dy(m)?a.toFixed(1)+'–'+z.toFixed(1):Math.round(a)+'–'+Math.round(z)+'%'}
 function calc(){var base=model(null,null),s=run(0),lo=run(-10),hi=run(10);
  $$('.mtc-m li',P).forEach(function(li){var m=li.dataset.m,sc=m==='days'?5:m==='p90'?8:100,b=base[m],v=s[m],a=Math.min(lo[m],hi[m]),z=Math.max(lo[m],hi[m]),bb=$('.mtc-br.tb',li),ss=$('.mtc-br.ts',li);
   $('em',bb).style.setProperty('--w',(b/sc*100)+'%');$('b',bb).textContent=f(m,b)+(dy(m)?' days':'');
   $('em',ss).style.setProperty('--w',(v/sc*100)+'%');var u=$('u',ss);u.style.setProperty('--l0',(a/sc*100)+'%');u.style.setProperty('--lw',((z-a)/sc*100)+'%');
   $('b',ss).innerHTML=f(m,v)+(dy(m)?' days':'')+(f(m,a)!==f(m,z)?'<small>'+fr(m,a,z)+'</small>':'');
   var d=(dy(m)?(+v.toFixed(1))-(+b.toFixed(1)):Math.round(v)-Math.round(b)),good=d<(dy(m)?-0.05:-0.5),dl=$('.mtc-d',li);
   if(Math.abs(d)<(dy(m)?0.05:0.5)){dl.textContent='No change';dl.className='mtc-d'}else{dl.textContent=(d>0?'+':'−')+(dy(m)?Math.abs(d).toFixed(1)+' days':Math.round(Math.abs(d))+' pts');dl.className='mtc-d'+(good?' up':'')}})}
 function pick(id,focus){sel=id;var o=O.filter(function(x){return x.id===id})[0];
  btns.forEach(function(b){var on=b.dataset.o===id,li=b.parentNode;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1;li.classList.toggle('on',on);if(on){li.appendChild(P);if(focus)b.focus()}});
  $$('.mtc-st li',P).forEach(function(li){var t=o.fx[li.dataset.s];li.classList.toggle('on',!!t);li.classList.toggle('dim',!t);$('em',li).textContent=t||''});
  $$('.mtc-a',P).forEach(function(a){a.hidden=!(id==='ab'||a.dataset.for===id)});calc()}
 btns.forEach(function(b,k){b.addEventListener('click',function(){if(sel===b.dataset.o)return;pick(b.dataset.o);if(typeof buzz==='function')buzz(5);var r=b.getBoundingClientRect();if(r.top<70)scrollBy({top:r.top-90,behavior:RM?'auto':'smooth'})});
  b.addEventListener('keydown',function(e){var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:(e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:0;if(!d)return;e.preventDefault();pick(btns[(k+d+btns.length)%btns.length].dataset.o,true)})});
 pick(sel)})();

/* where else: chips fill the one display card */
(function(){var card=$('#mwe');if(!card)return;var bs=$$('#where .mwe-c button');
 var ARW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
 function esc(t){var d=document.createElement('i');d.textContent=t;return d.innerHTML}
 function show(i,focus){var w=OPS.where[i];bs.forEach(function(b,k){var on=k===i;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;if(on){if(focus)b.focus();var c=b.parentNode;if(c.scrollWidth>c.clientWidth)c.scrollTo({left:b.offsetLeft-20,behavior:RM?'auto':'smooth'})}});
  card.innerHTML='<div class="mwe-in"><span class="mwe-tg">The question leaders ask</span><p class="mwe-s">'+esc(w.t)+': '+esc(w.s.charAt(0).toLowerCase()+w.s.slice(1))+'</p><p class="mwe-q">'+esc(w.q)+'</p><dl><div><dt>Records it reads</dt><dd class="mwe-ch">'+w.rec.map(function(r){return '<span>'+esc(r)+'</span>'}).join('')+'</dd></div><div><dt>A change it could test</dt><dd>'+esc(w.chg)+'</dd></div><div><dt>What it measures</dt><dd>'+esc(w.m)+'</dd></div></dl><a class="tl" href="/contact"><span>Discuss this workflow</span>'+ARW+'</a></div>'}
 bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();show((k+d+bs.length)%bs.length,true)})});
 show(0)})();

/* next step: work moving through team lanes; now and then one item loops back, then carries on */
(function(){var sec=$('#contact'),cv=$('#opsC');if(!sec||!cv)return;var x=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),vis=false,last=0,TK=[],rows=5,gap=60;
 function lane(i){return gap*(i+.8)}
 function mk(i,x0){return {i:i,x:x0==null?Math.random()*W:x0,sp:18+Math.random()*16,lp:Math.random()<.3?(.25+Math.random()*.6)*W:-1,th:-1,tr:[]}}
 function size(){W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);rows=Math.max(5,Math.round(H/64));gap=H/(rows+.4);TK=[];for(var i=1;i<rows;i++)for(var k=0;k<2;k++)TK.push(mk(i));draw()}
 function pos(t){if(t.th<0)return [t.x,lane(t.i)];var R=gap*.42;return [t.lp-R*Math.sin(t.th),lane(t.i)-R+R*Math.cos(t.th)]}
 function step(dt){TK.forEach(function(t){if(t.th>=0){t.th+=dt*1.5;if(t.th>=Math.PI*2){t.th=-1;t.lp=-1;t.x+=1}}else{t.x+=t.sp*dt;if(t.lp>0&&t.x>=t.lp){t.x=t.lp;t.th=0}if(t.x>W+20)Object.assign(t,mk(t.i,-20))}
  var p=pos(t);t.tr.push([p[0],p[1],t.th>=0]);if(t.tr.length>22)t.tr.shift()})}
 function draw(){x.clearRect(0,0,W,H);x.lineWidth=1.5;
  for(var i=1;i<rows;i++){var y=lane(i);x.setLineDash([4,7]);x.strokeStyle='rgba(169,194,252,.75)';x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.setLineDash([]);
   for(var s=0;s<3;s++){var sx=(s+.5)/3*W;x.strokeStyle='rgba(127,208,216,.7)';x.beginPath();x.moveTo(sx,y-5);x.lineTo(sx,y+5);x.stroke()}}
  TK.forEach(function(t){for(var j=1;j<t.tr.length;j++){var a=t.tr[j-1],b=t.tr[j];x.strokeStyle=(b[2]?'rgba(232,176,75,':'rgba(56,106,248,')+(j/t.tr.length*.45)+')';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
   var p=pos(t);x.fillStyle=t.th>=0?'rgba(232,176,75,.95)':'rgba(56,106,248,.75)';x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill()})}
 function loop(n){requestAnimationFrame(loop);if(!vis)return;var dt=last?Math.min(.05,(n-last)/1000):0;last=n;step(dt);draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RM)return;new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0},{threshold:.05}).observe(sec);requestAnimationFrame(loop)})();
/* how we work: steps open and close; the first is open */
(function(){var m=document.getElementById('mpl');if(!m)return;[].slice.call(m.querySelectorAll('.mpl-s>button')).forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='true'?'false':'true');if(typeof buzz==='function')buzz(5)})})})();

/* v6: See it work: the workflow switcher (tabs on desktop, chips on phone) shows one four-step card at a time */
(function(){var se=document.querySelector('.se');if(!se)return;var bs=[].slice.call(se.querySelectorAll('[data-se]'));
 function show(k,focus){bs.forEach(function(b,i){var on=i===k;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;var p=document.getElementById('seP'+i);if(p)p.hidden=!on});
  var b=bs[k];if(focus)b.focus();if(b.scrollIntoView&&b.parentNode.scrollWidth>b.parentNode.clientWidth){var p=b.parentNode;p.scrollTo({left:b.offsetLeft-p.offsetLeft-20,behavior:'smooth'})}}
 bs.forEach(function(b,i){b.addEventListener('click',function(){show(i);if(typeof buzz==='function')buzz(5)});
  b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:-1;if(n<0&&e.key!=='ArrowLeft')return;if(n<0)n=bs.length-1;if(n>=bs.length)n=0;e.preventDefault();show(n,true)})})})();
/* see it work: four steps drive the twin picture (see, the cause, the change, tracked). Steps advance on their own once,
   when the section comes into view or a workflow is chosen; any click on a step stops that. */
(function(){var red=matchMedia('(prefers-reduced-motion: reduce)').matches,fws=[].slice.call(document.querySelectorAll('.xf'));if(!fws.length)return;
 var mob=!!document.querySelector('.se-chips');
 fws.forEach(function(f){var bs=[].slice.call(f.querySelectorAll('.xf-sb')),cap=null,tm=0;
  function go(i){f.dataset.step=i;bs.forEach(function(b,n){b.setAttribute('aria-pressed',n===i?'true':'false')})}
  function stop(){clearTimeout(tm)}
  function auto(i){stop();go(i);if(!red&&i<bs.length-1)tm=setTimeout(function(){auto(i+1)},i===0?3600:4600)}
  bs.forEach(function(b,n){b.addEventListener('click',function(){stop();go(n)})});
  f._start=function(){auto(0)};f._stop=stop;go(0)});
 var seen=false,se=document.querySelector('.se');
 function vis(){return fws.filter(function(f){return f.offsetParent!==null})[0]}
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();seen=true;var f=vis();if(f)f._start()}},{threshold:.35}).observe(se);
 [].slice.call(document.querySelectorAll('[data-se]')).forEach(function(b){b.addEventListener('click',function(){fws.forEach(function(f){f._stop()});if(seen){var f=vis();if(f)f._start()}})})})();

/* twins and AI agents: the queue clears one item at a time (flagged, agent suggests, approved, done) while on screen; Approve can be pressed */
(function(){var red=matchMedia('(prefers-reduced-motion: reduce)').matches,cs=[].slice.call(document.querySelectorAll('.aq-c'));
 cs.forEach(function(c){var its=[].slice.call(c.querySelectorAll('.aq-it')),nb=[].slice.call(c.querySelectorAll('.aq-ss b')),cur=0,tm=0,run=false,base=[14,9,5];
  function stats(done){nb[0].textContent=base[0];nb[1].textContent=base[1]+done;nb[2].textContent=Math.max(0,base[2]-done)}
  var sec=c.closest('section');
  function set(i,s){its[i].dataset.s=s;its[i].classList.toggle('on',s===1||s===2);}
  function reset(){its.forEach(function(_,i){set(i,0)});cur=0;stats(0)}
  function step(){clearTimeout(tm);if(!run)return;if(cur>=its.length){tm=setTimeout(function(){reset();tm=setTimeout(step,900)},3200);return}
   var it=its[cur],s=+it.dataset.s;
   if(s===0){set(cur,1);tm=setTimeout(step,2600)}
   else if(s===1){set(cur,2);tm=setTimeout(step,700)}
   else{set(cur,3);cur++;stats(cur);tm=setTimeout(step,700)}}
  its.forEach(function(it,i){it.querySelector('.aq-ok').addEventListener('click',function(){if(i!==cur||+it.dataset.s!==1)return;clearTimeout(tm);set(i,2);tm=setTimeout(step,500)})});
  if(red){its.forEach(function(_,i){set(i,i<2?3:(i===2?1:0))});cur=2;stats(2);return}
  reset();var L=c.querySelector('.aq-l');
  // fix the queue's height to its tallest state, so nothing around it moves while items open and close
  function fit(){if(!L.offsetParent)return;var keep=its.map(function(it){return it.dataset.s});c.classList.add('aq-ms');L.style.height='auto';var mx=0;
   for(var k=0;k<its.length;k++){its.forEach(function(it,i){it.dataset.s=i<k?3:(i===k?1:0)});mx=Math.max(mx,L.offsetHeight)}
   its.forEach(function(it,i){it.dataset.s=keep[i]});L.style.height=mx+'px';void L.offsetHeight;c.classList.remove('aq-ms')}
  fit();if(document.fonts)document.fonts.ready.then(fit);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});
  new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!run){fit();run=true;tm=setTimeout(step,600)}else if(!v&&run){run=false;clearTimeout(tm)}},{threshold:.3}).observe(c)})})();
/* how we work: the AI engineering page swimlane; hovering a step lights its column */
(function(){var g=document.getElementById('swl');if(!g)return;var cs=[].slice.call(g.querySelectorAll('[data-k]'));
cs.forEach(function(c){c.addEventListener('mouseenter',function(){g.setAttribute('data-h',c.getAttribute('data-k'))})});
g.addEventListener('mouseleave',function(){g.removeAttribute('data-h')})})();

/* under the hood: select a part to see its tools; while on screen, each part lights up in turn as a record passes through */
(function(){var g=document.getElementById('uh2');if(!g)return;var ns=[].slice.call(g.querySelectorAll('[data-i]')).filter(function(e){return e.tagName==='BUTTON'}),cps=[].slice.call(g.querySelectorAll('.uh2-cp')),k=0,tm=0,vis=false,
 red=matchMedia('(prefers-reduced-motion: reduce)').matches,order=[0,1,2,3,4,5];
 function show(i){ns.forEach(function(n){n.setAttribute('aria-pressed',n.dataset.i==i?'true':'false')});cps.forEach(function(c){c.hidden=c.dataset.i!=i})}
 ns.forEach(function(n){n.addEventListener('click',function(){show(n.dataset.i)})});
 function tick(){if(!vis)return;ns.forEach(function(n){n.classList.remove('hit')});var n=ns.filter(function(x){return x.dataset.i==order[k]})[0];if(n)n.classList.add('hit');k=(k+1)%order.length;tm=setTimeout(tick,k===0?1600:700)}
 if(red)return;new IntersectionObserver(function(es){vis=es[0].isIntersecting;clearTimeout(tm);if(vis)tick();else ns.forEach(function(n){n.classList.remove('hit')})},{threshold:.3}).observe(g)})();
/* see it work: one gradient line slides under the chosen workflow name (top edge of the row) */
(function(){var t=document.querySelector('.se-mt');if(!t)return;var ind=document.createElement('i');ind.className='se-ind';ind.setAttribute('aria-hidden','true');t.insertBefore(ind,t.firstChild);
 function place(){var b=t.querySelector('[aria-selected="true"]');if(!b)return;ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px';ind.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'}
 new MutationObserver(place).observe(t,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
 addEventListener('resize',place);if(document.fonts)document.fonts.ready.then(place);place()})();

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
