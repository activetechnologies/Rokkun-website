/* Rokkun phone and tablet · page 3 · interactions. Engine shared with page 1 (m4.js); page parts below it. */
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

/* ================= page 3 parts ================= */
var FL=[{"t": "Customer onboarding", "ind": "Fintech", "s": [["Read ID and documents", "t-doc", "Document AI", ""], ["Check policy and sanctions", "t-rules", "Business rules", ""], ["Score the risk", "t-ml", "Machine learning", ""], ["Request missing details", "t-llm", "Language model", ""], ["Investigate a flagged application", "t-agent", "Agent", "Compliance approves"]]}, {"t": "Quality inspection", "ind": "Manufacturing", "s": [["Inspect the part", "t-doc", "Computer vision", ""], ["Compare with tolerances", "t-rules", "Business rules", ""], ["Predict line drift", "t-ml", "Machine learning", ""], ["Write the shift summary", "t-llm", "Language model", ""], ["Trace a root cause across logs", "t-agent", "Agent", "Engineer approves"]]}, {"t": "Referral intake", "ind": "Healthcare", "s": [["Read the referral", "t-doc", "Document AI", ""], ["Check eligibility", "t-rules", "Business rules", ""], ["Score the urgency", "t-ml", "Machine learning", ""], ["Draft the patient message", "t-llm", "Language model", ""], ["Book across scheduling systems", "t-agent", "Agent", "Staff approve"]]}, {"t": "Invoice matching", "ind": "Finance operations", "s": [["Read the invoice", "t-doc", "Document AI", ""], ["Match it to the purchase order", "t-rules", "Business rules", ""], ["Flag an unusual amount", "t-ml", "Machine learning", ""], ["Draft a query to the supplier", "t-llm", "Language model", ""], ["Resolve a mismatch across systems", "t-agent", "Agent", "Staff approve"]]}];
var TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
var PSN='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="5.2" r="2.6"/><path d="M3 14c.6-2.8 2.6-4.2 5-4.2s4.4 1.4 5 4.2"/></svg>';

/* hero must fit one screen with its facts band: drop the card when it can't */
(function(){var c=$('#lpc');if(!c)return;function fit(){hx.classList.remove('tight');if(hx.offsetHeight>innerHeight+1)hx.classList.add('tight')}fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();

/* hero: live pilot. Cases arrive one by one and get their outcome; the card moves through three pilots (as desktop) */
(function(){var c=$('#lpc');if(!c)return;
 var P=[{k:'Live pilot · Fintech',t:'Customer onboarding',n:[184,22],u:['today','sent to staff'],r:[['APP-4821','ID and address verified','Approved','ok'],['APP-4822','Name close to a sanctions entry','Sent to staff','hold'],['APP-4823','Proof of income missing','Details requested','ok']]},
  {k:'Live pilot · Manufacturing',t:'Quality inspection',n:[2940,31],u:['parts today','sent to staff'],r:[['PART-7710','Within tolerance','Passed','ok'],['PART-7711','Surface scratch, 2.1 mm','Rejected','ok'],['PART-7712','Unclear image, glare','Sent to staff','hold']]},
  {k:'Live pilot · Finance operations',t:'Invoice matching',n:[612,18],u:['invoices today','sent to staff'],r:[['INV-3307','Matched to PO and receipt','Matched','ok'],['INV-3308','Price differs from PO by 4%','Sent to staff','hold'],['INV-3309','Duplicate of INV-3290','Held','ok']]}];
 var l=$('#lpl'),K=$('#lpk'),Tt=$('#lpt'),N=$('#lpn'),pi=0,T;
 function fill(p,done){K.textContent=p.k;Tt.textContent=p.t;N.innerHTML='<b>'+p.n[0].toLocaleString('en-US')+'</b> '+p.u[0]+' · <b>'+p.n[1]+'</b> '+p.u[1];
  l.innerHTML=p.r.map(function(r){return '<li class="'+(done?'':'in0')+'"><div class="nm"><b>'+r[0]+'</b><small>'+r[1]+'</small></div><span class="tg2'+(done?' '+r[3]:'')+'">'+TK.replace('<svg','<svg aria-hidden="true"')+'<span>'+(done?r[2]:'Checking')+'</span></span></li>'}).join('')}
 if(RM){fill(P[0],true);return}
 function step(p,k){if(document.hidden){T=setTimeout(function(){step(p,k)},800);return}var li=$$('li',l);
  if(k===li.length){T=setTimeout(function(){pi=(pi+1)%P.length;fill(P[pi],false);T=setTimeout(function(){step(P[pi],0)},500)},3200);return}
  var x=li[k];x.classList.remove('in0');T=setTimeout(function(){x.classList.add('scan');var g=$('.tg2',x);g.className='tg2 '+p.r[k][3];$('span',g).textContent=p.r[k][2];T=setTimeout(function(){step(p,k+1)},650)},450)}
 fill(P[0],false);T=setTimeout(function(){step(P[0],0)},1600)})();

/* why pilots stall: one card, In the demo / On live work. First view plays demo, then switches to live once */
(function(){var d=$('#dl2');if(!d)return;var bs=$$('.sg2 button',d),auto=true;
 function set(m){d.dataset.m=m;bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===m)})}
 bs.forEach(function(b){b.addEventListener('click',function(){auto=false;set(b.dataset.v);buzz(5)})});
 if(RM){set('live');return}
 onView(d,function(){setTimeout(function(){if(auto)set('live')},1800)},.5)})();

/* design: pick a workflow; its five steps run down the rail with the technique each one uses */
/* design: one case runs through five techniques; a beam carries it node to node */
(function(){var w=$('#wf');if(!w)return;var N=$('#bmn'),P=$('#bmp'),tb=$$('.wf-tb button',w),of=$('#bmof'),pz=$('#bmpz'),ft=$('#bmf');
 var IC={doc:'<path d="M5 2.5h6.2L15 6.3v11.2H5z"/><path d="M11 2.5v4h4M7.5 10.5h5M7.5 13.5h3.5"/>',cv:'<path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z"/><circle cx="10" cy="10" r="2.4"/>',rules:'<path d="M3 5.5l1.5 1.5 2.6-2.8M10 5.8h7M3 13l1.5 1.5 2.6-2.8M10 13.3h7"/>',ml:'<path d="M2.5 17h15"/><path d="M3 14l4-4.5 3.4 2.7L16.5 5"/><circle cx="16.5" cy="5" r="1.2"/>',llm:'<path d="M3 4h14v9H10l-4 3.2V13H3z"/><path d="M6.5 7.6h7M6.5 10h4.5"/>',agent:'<circle cx="10" cy="10" r="7"/><path d="M13 7l-1.8 4.2L7 13l1.8-4.2z"/>'};
 var SH={'Document AI':'Doc AI','Computer vision':'Vision','Business rules':'Rules','Machine learning':'ML','Language model':'LLM','Agent':'Agent'};
 var ID=['APP-4822','Part 18-204','REF-2219','INV-90311'];
 var OUT=[['Passport and utility bill read. Nine fields captured, each with its evidence.','Name checked against sanctions lists. A close match is flagged.','Risk score 0.31, against a threshold your team sets.','Message drafted asking for a recent payslip.','Looks into the flagged name across sources and writes up what it found.'],
  ['Scratch found on the surface, 2.1 mm. The image is kept as evidence.','2.1 mm is above the 1.5 mm limit, so the part is set aside.','Drift on line 3 likely within 40 minutes. Maintenance is told.','Shift summary written from 2,940 inspections.','Checks machine logs and recent changes to find the cause.'],
  ['Referral letter read. Patient, reason and referring doctor captured.','Within scheme rules and the catchment area, so eligible.','Urgency scored high. Routed to the two-week list.','Message drafted in plain language, with what happens next.','Finds a slot across two clinic systems and holds it.'],
  ['Invoice read. Supplier, lines and totals captured with evidence.','Matched to PO 4471. One line differs by 12 units.','Amount is well above this supplier\'s usual. Flagged.','Query drafted to the supplier about the 12 units.','Checks the PO, goods receipt and emails to settle the gap.']];
 var wk=0,k=0,play=!RM,vis=false,tm=0,an=null,pts=[],segs=[],L=[];
 function key(s){return s[2]==='Computer vision'?'cv':s[1].slice(2)}
 function render(){var f=FL[wk];$('#bmid').textContent=ID[wk];$('#bmt').textContent=f.t;
  N.innerHTML='<svg class="bm-l" aria-hidden="true"><defs><linearGradient id="bmg" gradientUnits="userSpaceOnUse" x1="0" x2="300" y1="0" y2="0"><stop offset="0" stop-color="#F2C894"/><stop offset=".5" stop-color="#7FD0D8"/><stop offset="1" stop-color="#386AF8"/></linearGradient></defs><g class="g0"></g><g class="g1"></g><path class="bm-bp" stroke="url(#bmg)"/></svg>'+
   f.s.map(function(s,i){return '<button type="button" class="bm-d'+(i%2?' lo':'')+(s[3]?' bm-x':'')+'" data-i="'+i+'" aria-label="Step '+(i+1)+': '+s[0]+'"><span class="bm-i"><svg viewBox="0 0 20 20">'+IC[key(s)]+'</svg></span><span class="bm-lb"><i class="'+s[1]+'"></i>'+(SH[s[2]]||s[2])+'</span></button>'}).join('');
  P.innerHTML=f.s.map(function(s,i){return '<div class="bm-c" data-i="'+i+'"><p class="bm-k"><i class="'+s[1]+'"></i>Step 0'+(i+1)+' · '+s[2]+'</p><h3>'+s[0]+'</h3><p class="bm-o">'+OUT[wk][i]+'</p>'+(s[3]?'<p class="bm-a">'+PSN+s[3]+'</p>':'')+'</div>'}).join('');
  var na=f.s.filter(function(s){return !s[3]}).length;ft.innerHTML='<b>'+na+' of 5 steps use no agent.</b> The agent step has a person approving.';
  $$('.bm-d',N).forEach(function(d){d.addEventListener('click',function(){stop();go(+d.dataset.i,true);buzz(5)})});
  geo();set(0,false)}
 function geo(){var sv=$('svg.bm-l',N),r=N.getBoundingClientRect();pts=$$('.bm-i',N).map(function(e){var b=e.getBoundingClientRect();return [b.left-r.left+b.width/2,b.top-r.top+b.height/2,b.width/2]});
  $('#bmg',N).setAttribute('x2',r.width);var d=[];for(var i=0;i<4;i++){var a=pts[i],c=pts[i+1],dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,x1=a[0]+ux*(a[2]+4),y1=a[1]+uy*(a[2]+4),x2=c[0]-ux*(c[2]+4),y2=c[1]-uy*(c[2]+4),mx=(x1+x2)/2,my=(y1+y2)/2,bend=(i%2?-1:1)*10;
   d.push('M'+x1.toFixed(1)+' '+y1.toFixed(1)+'Q'+(mx-uy*bend).toFixed(1)+' '+(my+ux*bend).toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1))}
  segs=d;$('.g0',sv).innerHTML=d.map(function(p){return '<path class="bm-bs" d="'+p+'"/>'}).join('');$('.g1',sv).innerHTML=d.map(function(p){return '<path class="bm-bd" d="'+p+'"/>'}).join('');
  L=$$('.g1 path',sv).map(function(p){return p.getTotalLength()});paint()}
 function paint(){$$('.g1 path',N).forEach(function(p,i){var l=L[i];p.style.strokeDasharray=l;p.style.strokeDashoffset=i<k?0:l})}
 function set(i,anim){k=i;$$('.bm-d',N).forEach(function(d,j){d.classList.toggle('on',j===i);d.classList.toggle('dn',j<i)});$$('.bm-c',P).forEach(function(c,j){c.classList.toggle('on',j===i)});of.textContent=(i+1)+' of 5';tb.forEach(function(t,n){$$('.wf-mx i',t).forEach(function(q,m){q.classList.toggle('on',n===wk&&m===i);q.classList.toggle('dn',n===wk&&m<i)})});paint()}
 function beam(i,cb){var bp=$('.bm-bp',N);if(an){an.cancel();an=null}if(RM||!bp.animate){cb();return}bp.setAttribute('d',segs[i]);var l=L[i],sg=Math.min(26,l*.45);bp.style.strokeDasharray=sg+' '+(l+sg);
  an=bp.animate([{strokeDashoffset:sg},{strokeDashoffset:-l}],{duration:760,easing:'cubic-bezier(.45,0,.25,1)'});an.onfinish=function(){bp.style.strokeDashoffset=sg;an=null;cb()}}
 function go(i,now){clearTimeout(tm);if(!now&&i===k+1){beam(k,function(){set(i);sched()})}else{if(an){an.cancel();an=null}set(i);sched()}}
 function sched(){clearTimeout(tm);if(!play||!vis)return;tm=setTimeout(function(){if(k<4)go(k+1);else{set(0);sched()}},k===4?3400:2400)}
 function stop(){play=false;pz.setAttribute('aria-label','Play');pz.innerHTML='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.4v9.2a.6.6 0 0 0 .9.5l7.2-4.6a.6.6 0 0 0 0-1L5.9 2.9a.6.6 0 0 0-.9.5z"/></svg>';clearTimeout(tm)}
 pz.addEventListener('click',function(){if(play)stop();else{play=true;pz.setAttribute('aria-label','Pause');pz.innerHTML='<svg viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="3.5" width="2.6" height="9" rx=".6"/><rect x="9.4" y="3.5" width="2.6" height="9" rx=".6"/></svg>';sched()}buzz(5)});
 $$('.bm-s .cb[data-d]',w).forEach(function(b){b.addEventListener('click',function(){stop();go((k+(+b.dataset.d)+5)%5,true);buzz(5)})});
 var sx=0;P.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});P.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){stop();go((k+(dx<0?1:4))%5,true)}},{passive:true});
 function pick(j){wk=j;tb.forEach(function(b,i){b.setAttribute('aria-selected',i===j)});render();sched()}
 tb.forEach(function(b,j){b.addEventListener('click',function(){pick(j);buzz(5)})});
 w.addEventListener('keydown',function(e){if(!e.target.closest('.wf-tb'))return;var i=wk;if(e.key==='ArrowRight'){pick((i+1)%4);tb[(i+1)%4].focus()}else if(e.key==='ArrowLeft'){pick((i+3)%4);tb[(i+3)%4].focus()}});
 if(RM)stop();render();
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)sched();else clearTimeout(tm)},{threshold:.35}).observe(N);
 var lw=innerWidth,rt;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(geo,150)});
 document.fonts&&document.fonts.ready.then(geo)})();

/* What we do: this page's three diagrams */
var VZ={};
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0;
 /* 3.1 document AI: each field lights up on the page, then lands in the list */
 (function(){var v=$('.vz-doc',o),F=$$('.dc-p i.f',v),X=$$('.dc-x li',v),T,k=0;
  function clr(){F.forEach(function(f){f.classList.remove('on')});X.forEach(function(x){x.classList.remove('on')})}
  function go(){if(k===3){T=setTimeout(function(){clr();k=0;T=setTimeout(go,500)},2200);return}var i=k++;F[i].classList.add('on');T=setTimeout(function(){X[i].classList.add('on');T=setTimeout(go,500)},450)}
  VZ.doc={start:function(){clearTimeout(T);clr();k=0;T=setTimeout(go,300)},stop:function(){clearTimeout(T);X.forEach(function(x){x.classList.add('on')})}}})();
 /* 3.2 agent run: steps stream in; the payment above the limit waits for an approver */
 (function(){var g=$('#ag'),s=$('#ags'),T,k=0,
  S=[['Read the claim','Done','ok'],['Query the policy system','Done','ok'],['Draft the reply','Done','ok'],['Payment above the limit','Waiting for approver','wt'],['Finance approves the payment','Approved','ok']];
  function li(x){var e=document.createElement('li');if(x[2])e.className=x[2];e.innerHTML='<i>'+TK+'</i><span>'+x[0]+'</span><em>'+x[1]+'</em>';return e}
  function add(){if(k===S.length){T=setTimeout(function(){g.innerHTML='';k=0;s.textContent='Within set limits';T=setTimeout(add,400)},2600);return}
   var x=S[k++];g.appendChild(li(x));s.textContent=x[2]==='wt'?'Waiting for a person':'Within set limits';T=setTimeout(add,x[2]==='wt'?1500:800)}
  VZ.agt={start:function(){clearTimeout(T);g.innerHTML='';k=0;T=setTimeout(add,300)},stop:function(){clearTimeout(T);if(!g.children.length)S.forEach(function(x){g.appendChild(li(x))})}};
  if(RM)VZ.agt.stop()})();
 /* 3.3 release gate: version 14 falls short on two cases and is blocked; version 15 passes and reaches 10% of live traffic */
 (function(){var r=$('#rl'),v=$('.rl-v',r),n=$('#rln'),b=$('.rl-b',r),st=$('#rls'),w=$('#rlw'),lo=$('#rlo'),T,raf;
  function run(ver,to,ok){v.textContent='Version '+ver;st.className='rl-s';st.textContent='Testing';var t0=performance.now();
   (function f(t){var q=Math.min(1,(t-t0)/1400);n.textContent=Math.round(to*q);b.style.setProperty('--p',(q*to/420).toFixed(3));if(q<1)raf=requestAnimationFrame(f);else{st.className='rl-s '+(ok?'ok':'no');st.textContent=ok?'Released':'Blocked';
    if(ok){w.style.width='10%';lo.textContent='10% on v15 · 90% on v13'}}})(t0)}
  function cyc(){w.style.width='0';lo.textContent='100% on v13';run(14,418,false);T=setTimeout(function(){run(15,420,true);T=setTimeout(cyc,3600)},2800)}
  VZ.rel={start:function(){clearTimeout(T);cancelAnimationFrame(raf);T=setTimeout(cyc,300)},stop:function(){clearTimeout(T);cancelAnimationFrame(raf);v.textContent='Version 15';n.textContent='420';b.style.setProperty('--p',1);st.className='rl-s ok';st.textContent='Released';w.style.width='10%';lo.textContent='10% on v15 · 90% on v13'}}})();
 var keys=['doc','agt','rel'];function sync(){keys.forEach(function(kk,i){if(vis&&i===act&&!RM)VZ[kk].start();else VZ[kk].stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o)})();

/* go live: rollout board. Story bars advance while on screen; 40 cases show who handles the work at each step */
(function(){var r=$('#ro');if(!r)return;var sb=$$('.ro-b',r),hs=$$('.ro-h',r),ps=$$('.ro-p',r),ts=$$('#rowf i',r),lg=$('#rolg'),pz=$('#ropz'),k=-1,play=!RM,vis=false;
 var X=[3,9,14,18,22,27,31,36];
 var LG=[[['p','Past cases, replayed in a test environment']],[['h','Live cases, handled by your team'],['sd','AI answers alongside, to compare']],[['d','AI drafts every case, staff approve it']],[['a','Routine cases, handled end to end'],['x','Exceptions, approved by staff']]];
 ts.forEach(function(t,i){t.style.setProperty('--dl',((i%10)+Math.floor(i/10))*28+'ms')});
 function cls(s,i){return 'c-'+(s===0?'p':s===1?'sd':s===2?'d':(X.indexOf(i)>-1?'x':'a'))}
 function rs(b){var f=b.querySelector('b');f.style.animation='none';void f.offsetWidth;f.style.animation=''}
 function set(i){if(i===k)return;k=i;sb.forEach(function(b,j){b.classList.toggle('on',j===i);b.classList.toggle('dn',j<i);b.setAttribute('aria-selected',j===i);rs(b)});
  hs.forEach(function(h,j){h.classList.toggle('on',j===i)});ps.forEach(function(p,j){p.classList.toggle('on',j===i)});
  ts.forEach(function(t,n){t.className=cls(i,n)});
  lg.innerHTML=LG[i].map(function(x){return '<li><i class="c-'+x[0]+'"></i>'+x[1]+'</li>'}).join('');
  $('#ron').textContent=i+1;$('#roof').textContent=(i+1)+' of 4';sync()}
 function sync(){r.classList.toggle('ro-ps0',!(play&&vis))}
 sb.forEach(function(b,j){b.querySelector('b').addEventListener('animationend',function(){if(j===k&&play)set((k+1)%4)});b.addEventListener('click',function(){stop();set(j);buzz(5)})});
 var PZ='<svg viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="3.5" width="2.6" height="9" rx=".6"/><rect x="9.4" y="3.5" width="2.6" height="9" rx=".6"/></svg>',PL='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.4v9.2a.6.6 0 0 0 .9.5l7.2-4.6a.6.6 0 0 0 0-1L5.9 2.9a.6.6 0 0 0-.9.5z"/></svg>';
 function stop(){play=false;pz.innerHTML=PL;pz.setAttribute('aria-label','Play');r.classList.add('ro-st0');sync()}
 pz.addEventListener('click',function(){if(play)stop();else{play=true;pz.innerHTML=PZ;pz.setAttribute('aria-label','Pause');r.classList.remove('ro-st0');rs(sb[k]);sync()}buzz(5)});
 $$('.ctl .cb[data-d]',r).forEach(function(b){b.addEventListener('click',function(){stop();set((k+(+b.dataset.d)+4)%4);buzz(5)})});
 var sx=0,wf=$('.ro-wf',r);wf.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});wf.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){stop();set((k+(dx<0?1:3))%4)}},{passive:true});
 if(RM)stop();set(0);
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;sync()},{threshold:.4}).observe(wf)})();

/* prove: bars fill and every target turns Met; then the gate opens. Two outcomes draw their rails */
(function(){var s=$('#sc2');if(!s)return;var ok=$('#sc2ok');
 function go(){s.classList.add('go');setTimeout(function(){ok.classList.add('on')},RM?0:2600)}
 if(RM){go();return}onView(s,go,.35)})();
(function(){var k=$('#fk');if(!k)return;if(RM){k.classList.add('in');return}onView(k,function(){k.classList.add('in')},.3)})();
(function(){var p=$('#pr');if(!p)return;if(RM){p.classList.add('in');return}onView(p,function(){p.classList.add('in')},.3)})();

/* Next step: this page's case stream behind the card (same as page 3 desktop) */
(function(){var sec=$('#contact'),cv=$('#mosaic');if(!cv||!cv.getContext)return;var cx=cv.getContext('2d');
 var C=['#F2C894','#7FD0D8','#A9C2FC','#7FA6FB','#386AF8'],W,H,cc,cy,L=[],vis=false,last=0;
 function rr(x,y,w,h,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath()}
 function build(){var d=Math.min(2,devicePixelRatio||1);W=sec.clientWidth;H=sec.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  var c=$('.nx-c',sec).getBoundingClientRect(),r=sec.getBoundingClientRect();cc=(c.left+c.right)/2-r.left;L=[];
  for(var y=12;y<H-8;y+=26){var sp=18+Math.random()*22,items=[],x=-Math.random()*160;while(x<W+160){items.push({x:x,w:18+Math.random()*26,c:C[Math.floor(Math.random()*5)],a:.16+Math.random()*.3,f:Math.random()<.08});x+=44+Math.random()*90}L.push({y:y,sp:sp,items:items})}}
 function draw(dt){cx.clearRect(0,0,W,H);
  L.forEach(function(l){l.items.forEach(function(it){it.x+=l.sp*dt;if(it.x>W+50){it.x=-60-Math.random()*90;it.f=Math.random()<.08}
   var near=1-Math.min(1,Math.abs(it.x+it.w/2-cc)/(W*.6)),y=l.y;
   if(it.f){var p=it.x/W;y=l.y-Math.sin(Math.min(1,Math.max(0,(p-.15)/.25))*Math.PI)*12}
   cx.globalAlpha=it.a*(.5+near*.7);cx.fillStyle=it.f&&it.x>W*.4?'#7FD0D8':it.c;rr(it.x,y,it.w,9,4.5);cx.fill()})});
  cx.globalAlpha=1}
 function loop(n){var dt=last?Math.min(.05,(n-last)/1000):0;last=n;draw(dt);if(vis)requestAnimationFrame(loop)}
 build();draw(0);var rt,lw=innerWidth;addEventListener('resize',function(){if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(function(){build();draw(0)},150)});
 if(RM)return;new IntersectionObserver(function(es){es.forEach(function(e){var was=vis;vis=e.isIntersecting;if(vis&&!was){last=0;requestAnimationFrame(loop)}})},{threshold:.1}).observe(sec)})();

/* Design: sentence picker for the example workflow (16 Dec 2026) */
(function(){var FULL={'Onboarding':'Customer onboarding','Inspection':'Quality inspection','Referrals':'Referral intake','Invoices':'Invoice matching'};
var DN='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
function go(tb,card){if(!tb||!card||card.previousElementSibling&&card.previousElementSibling.className==='rk-pk')return;var tabs=[].slice.call(tb.querySelectorAll('[role=tab]'));
function nm(t){var x=t.querySelector('span').textContent.trim();return FULL[x]||x}function ind(t){var s=t.querySelector('small');return s?s.textContent.trim():''}
var w=document.createElement('p');w.className='rk-pk';var id='pkm'+Math.random().toString(36).slice(2,7);
w.innerHTML='Follow one <button type="button" class="pk-b" aria-haspopup="listbox" aria-expanded="false" aria-controls="'+id+'"><span class="pk-w"></span>'+DN+'</button> case in <span class="pk-i"></span>, step by step.<ul class="pk-m" role="listbox" id="'+id+'" aria-label="Example workflows"></ul>';
var b=w.querySelector('.pk-b'),wd=w.querySelector('.pk-w'),ii=w.querySelector('.pk-i'),m=w.querySelector('.pk-m'),fo=-1;
tabs.forEach(function(t,i){var li=document.createElement('li');li.setAttribute('role','option');li.innerHTML='<span>'+nm(t)+'</span><small>'+ind(t)+'</small>';li.addEventListener('click',function(){pick(i)});m.appendChild(li)});
function cur(){for(var i=0;i<tabs.length;i++)if(tabs[i].getAttribute('aria-selected')==='true')return i;return 0}
function open(o){m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);if(o){fo=cur();mark()}}
function mark(){[].forEach.call(m.children,function(li,i){li.classList.toggle('fo',i===fo)})}
function pick(i){open(false);if(i!==cur())tabs[i].click();b.focus()}
var first=true;function sync(){var c=cur(),t=tabs[c];[].forEach.call(m.children,function(li,i){li.setAttribute('aria-selected',i===c)});
 function set(){wd.textContent=nm(t).toLowerCase();ii.textContent=ind(t).toLowerCase()}
 if(first||matchMedia('(prefers-reduced-motion:reduce)').matches){set();first=false;return}
 wd.classList.add('sw');setTimeout(function(){set();wd.classList.remove('sw')},180)}
b.addEventListener('click',function(e){e.stopPropagation();open(!m.classList.contains('on'))});
b.addEventListener('keydown',function(e){var on=m.classList.contains('on');
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!on){open(true);return}fo=(fo+(e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;mark()}
 else if((e.key==='Enter'||e.key===' ')&&on){e.preventDefault();pick(fo)}else if(e.key==='Escape'&&on){open(false)}});
document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});
card.parentNode.insertBefore(w,card);tb.style.display='none';sync();
tabs.forEach(function(t){new MutationObserver(sync).observe(t,{attributes:true,attributeFilter:['aria-selected']})})}
go(document.querySelector('.bmd-tb'),document.querySelector('#bmd'));go(document.querySelector('.wf-tb'),document.querySelector('#wf .bm-s'))})();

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
