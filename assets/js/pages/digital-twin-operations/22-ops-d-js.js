window.OPS={"exp": [{"l": 0, "d": 0.0, "t": "Order entered", "p": "Sales enters the order with the customer’s payment term.", "r": "Sales order created", "k": ""}, {"l": 1, "d": 0.5, "t": "Credit approved", "p": "Finance checks the customer’s credit and releases the order the same day.", "r": "Credit block released", "k": "", "w": [0.5, "credit check"], "sn": "Credit check"}, {"l": 2, "d": 2.5, "t": "Shipped", "p": "Fulfilment picks, packs and ships within two days.", "r": "Goods issue posted", "k": "", "w": [2.0, "pick and ship"], "sn": "Pick and ship"}, {"l": 1, "d": 3.0, "t": "Invoice raised", "p": "Finance raises the invoice once the goods have left. Three days, end to end.", "r": "Billing document created", "k": "inv", "w": [0.5, "billing"], "sn": "Invoice"}], "obs": [{"l": 0, "d": 0.0, "t": "Order entered", "p": "Sales enters the order, but the payment term field is left blank. The system allows it.", "r": "Sales order created · day 0, 09:12 · payment term: empty", "k": ""}, {"l": 1, "d": 1.0, "t": "Returned to Sales", "p": "Finance cannot release credit without a payment term, so the order goes back to Sales. This is the handoff nobody designed.", "r": "Credit block set · day 1, 10:05 · reason: payment term missing", "k": "ret", "w": [1.0, "in queue"], "wb": 1, "sn": "Finance queue", "o": "Is this reason code used every time? The finance lead checks it against a sample of 40 orders."}, {"l": 0, "d": 3.5, "t": "Payment term added", "p": "The order waits two and a half days in a Sales queue that nobody watches for returns.", "r": "Order changed · day 3, 15:40 · field: payment term", "k": "wait", "w": [2.5, "waiting in Sales"], "sn": "Back with Sales", "why": "Sent back: payment term missing"}, {"l": 1, "d": 4.5, "t": "Credit approved", "p": "Another day in the queue. One person approves nearly every order, and was away on day 4.", "r": "Credit block released · day 4, 16:20 · same approver on 92% of orders", "k": "wait", "w": [1.0, "waiting for the only approver"], "sn": "Approver away", "why": "Only one person approves credit", "o": "Is a second approver allowed? The finance lead confirms the approval policy."}, {"l": 2, "d": 6.5, "t": "Shipped", "p": "Fulfilment picks and ships in two days, as designed. No delay here.", "r": "Goods issue posted · day 6, 11:00", "k": "", "w": [2.0, "pick and ship"], "sn": "Pick and ship"}, {"l": 1, "d": 7.0, "t": "Invoice raised", "p": "The invoice goes out on day 7, four days later than designed. The cash arrives four days later too.", "r": "Billing document created · day 7, 09:30", "k": "inv", "w": [0.5, "billing"], "sn": "Invoice"}], "lanes": ["Sales", "Finance", "Fulfilment"], "opts": [{"id": "a", "tag": "Change A", "t": "Sales captures payment terms at order entry", "who": "Owned by Sales · a required field and a short briefing", "fx": {"0": "Term required", "2": "Fewer returns"}, "a": {"k": "c", "lab": "Orders entered with a correct payment term (70% today)", "lo": 70, "hi": 100, "v": 94, "unit": "%", "why": "The estimate depends most on how often Sales fills in the term correctly. A required field still allows a wrong term."}}, {"id": "b", "tag": "Change B", "t": "Finance adds a second credit approver", "who": "Owned by Finance · a delegation rule and one more trained approver", "fx": {"1": "Shorter wait", "3": "Shorter wait"}, "a": {"k": "v", "lab": "Share of the working day a second approver is available", "lo": 20, "hi": 100, "v": 70, "unit": "%", "why": "The estimate depends most on how much of the day the second approver can give to credit checks."}}, {"id": "ab", "tag": "A and B", "t": "Do both", "who": "Sales and Finance · both changes together", "fx": {"0": "Term required", "1": "Shorter wait", "2": "Fewer returns", "3": "Shorter wait"}, "a": null}], "model": {"ret": 0.3, "wait": 1.0, "base": 2.5, "sales": 2.5, "cut": 0.8, "n": 1240}, "metrics": [["days", "Average days to invoice, all orders", "days"], ["ret", "Orders returned to Sales", "%"], ["p90", "Days to invoice, slowest 1 in 10 orders", "days"]], "where": [{"t": "Customer onboarding", "s": "From signed contract to first use.", "q": "Why do new accounts take three weeks to go live, and which check could run earlier?", "rec": ["CRM", "Document checks", "Billing"], "chg": "Run the document check in parallel with account set-up.", "m": "Days from contract to first use"}, {"t": "Procurement approvals", "s": "From purchase request to purchase order.", "q": "Which requests wait longest for approval, and would a higher limit for repeat suppliers help?", "rec": ["ERP", "Approval emails", "Supplier list"], "chg": "Raise the approval limit for repeat suppliers.", "m": "Days from request to purchase order"}, {"t": "Support escalations", "s": "From first ticket to resolution.", "q": "Why do so many tickets bounce between support levels, and what would a new routing rule change?", "rec": ["Helpdesk", "CRM", "Product logs"], "chg": "Route tickets by product, not by arrival order.", "m": "Reassignments per ticket, time to resolve"}, {"t": "Finance operations", "s": "From period end to closed books.", "q": "Which step holds up the month-end close, and what if two reconciliations ran in parallel?", "rec": ["ERP", "Bank feeds", "Reconciliation files"], "chg": "Start the bank reconciliation two days earlier.", "m": "Days to close the books"}], "run": [{"t": "Scope", "a": 0, "b": 1, "d": "We agree the workflow, the decision to test and the measure of success, and record today’s baseline.", "own": "A one-page scope, the measure and the baseline", "po": [0.8], "pw": "Agrees the decision to test and how success is measured."}, {"t": "Map", "a": 1, "b": 3.5, "d": "We connect read-only, build the event log and draw the real routes. Your process owner checks them.", "own": "The event log and the route map", "po": [3], "pw": "Checks the routes and the reason codes against real cases."}, {"t": "Model and test", "a": 3, "b": 6.5, "d": "We build the model, replay last quarter, then test the changes you are weighing, each with its assumption and range.", "own": "The model, the replay report and the scenarios", "po": [6], "pw": "Confirms the assumption behind each scenario."}, {"t": "Decide and track", "a": 6, "b": 8, "d": "Your owner decides and your teams make the change. The twin tracks it each week against the baseline.", "own": "A decision note and weekly tracking", "po": [7.6], "pw": "Makes the call, then reviews the weekly tracking."}]};
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
function seen(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on();else if(off)off()})},{threshold:th||.3}).observe(el)}
/* hero: the line is mirrored, a forecast shows a queue building, a what-if clears it */
(function(){var c=$('#tw');if(!c)return;var rs=$$('.tw-r',c),hot=$('.tw-st li.hot',c),T=[],on=false,base=hot?hot.style.getPropertyValue('--l'):'';
 function set(l){if(!hot)return;hot.style.setProperty('--l',l);hot.querySelector('small').textContent=l}
 function reset(){c.classList.remove('fc','wf');rs.forEach(function(r){r.classList.remove('on')});set(base)}
 if(RM){rs.forEach(function(r){r.classList.add('on')});c.classList.add('wf');set('66%');return}
 function cycle(){T.forEach(clearTimeout);T=[];reset();rs[0].classList.add('on');
  T.push(setTimeout(function(){rs[1].classList.add('on');c.classList.add('fc');set('100%')},1800));
  T.push(setTimeout(function(){rs[2].classList.add('on');c.classList.remove('fc');c.classList.add('wf');set('66%')},4200));
  T.push(setTimeout(function(){if(on)cycle()},9000))}
 seen(c,function(){if(!on){on=true;cycle()}},function(){on=false;T.forEach(clearTimeout)},.2)})();

/* what we do samples (play when their panel is on screen) */
(function(){var v1=$('.dv1');if(v1){var ems=$$('em',v1),n=$('#dv1n'),T=[],TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
  var run=function(){T.forEach(clearTimeout);T=[];ems.forEach(function(e){e.className='fz';e.textContent='Checking'});n.textContent='0 of '+ems.length+' read';
   ems.forEach(function(e,i){T.push(setTimeout(function(){e.className='fz ok';e.innerHTML=TK+e.dataset.ok;n.textContent=(i+1)+' of '+ems.length+' read'},RM?0:500+i*520))})};
  seen(v1,run,function(){T.forEach(clearTimeout)},.4)}
 var v2=$('.dv2');if(v2)seen(v2,function(){v2.classList.add('go')},function(){if(!RM)v2.classList.remove('go')},.4);
 var v3=$('.dv3');if(v3){var a=$('#dv3a'),T3=0;seen(v3,function(){clearTimeout(T3);v3.classList.remove('ok');a.classList.remove('on');a.textContent='Sign off';
   T3=setTimeout(function(){a.classList.add('on');a.textContent='Signed off';v3.classList.add('ok')},RM?0:1800)},function(){clearTimeout(T3)},.4)}})();

/* problem strip: figures count up */
(function(){$$('[data-dtc]').forEach(function(el){var t=el.dataset.dtc;if(!/^\d+$/.test(t)||RM)return;el.textContent='0';
 seen(el,function(){if(el._d)return;el._d=1;var to=+t,t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)},null,.6)})})();

})();
/* ===== Digital twin for operations · desktop page parts (20 Dec 2026). Page data: window.OPS ===== */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,D=window.OPS;
var PLAY='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 3.5v9l7.5-4.5z"/></svg>',PAUSE='<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="4" y="3.5" width="2.6" height="9" rx=".6"/><rect x="9.4" y="3.5" width="2.6" height="9" rx=".6"/></svg>';
function seen(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on();else if(off)off()})},{threshold:th||.3}).observe(el)}

/* test a change: a small sample model of last quarter's orders (illustrative) */
(function(){var tc=$('#tc');if(!tc)return;var M=D.model,O=D.opts,sel=O[0].id,btns=$$('.tc-o button'),sl={};
 $$('.tc-a input',tc).forEach(function(inp){sl[inp.dataset.k]=inp;var o=$('#tcV'+inp.id.slice(3));function p(){inp.style.setProperty('--p',((inp.value-inp.min)/(inp.max-inp.min)*100)+'%');o.textContent=inp.value+'%'}p();inp.addEventListener('input',function(){p();calc()})});
 function model(c,v){var ret=c==null?M.ret:1-c,w=v==null?M.wait:M.wait*(1-M.cut*v),clean=M.base+w;return {days:clean+ret*(M.sales+w),ret:ret*100,p90:ret>=.1?clean+M.sales+w:clean}}
 function val(k,dl){var i=sl[k];if(!i)return null;var x=+i.value+(dl||0);x=Math.max(+i.min,Math.min(+i.max,x));return x/100}
 function run(dl){var o=sel;return model(o==='b'?null:val('c',dl),o==='a'?null:val('v',dl))}
 function dy(m){return m!=='ret'}function f(m,x){return dy(m)?x.toFixed(1):Math.round(x)+'%'}function fr(m,a,z){return dy(m)?a.toFixed(1)+'–'+z.toFixed(1):Math.round(a)+'–'+Math.round(z)+'%'}
 function calc(){var base=model(null,null),s=run(0),lo=run(-10),hi=run(10);
  $$('.tc-m li',tc).forEach(function(li){var m=li.dataset.m,sc=m==='days'?5:m==='p90'?8:100,b=base[m],v=s[m],a=Math.min(lo[m],hi[m]),z=Math.max(lo[m],hi[m]);
   var bb=$('.tc-br.b',li),ss=$('.tc-br.s',li);$('em',bb).style.setProperty('--w',(b/sc*100)+'%');$('b',bb).textContent=f(m,b)+(dy(m)?' days':'');
   $('em',ss).style.setProperty('--w',(v/sc*100)+'%');var u=$('u',ss);u.style.setProperty('--l0',(a/sc*100)+'%');u.style.setProperty('--lw',((z-a)/sc*100)+'%');
   var rg=(f(m,a)!==f(m,z))?'<small>'+fr(m,a,z)+'</small>':'';$('b',ss).innerHTML=f(m,v)+(dy(m)?' days':'')+rg;
   var d=(dy(m)?(+v.toFixed(1))-(+b.toFixed(1)):Math.round(v)-Math.round(b)),good=d<(dy(m)?-0.05:-0.5),dl=$('.tc-d',li);
   if(Math.abs(d)<(dy(m)?0.05:0.5)){dl.textContent='No change';dl.className='tc-d'}else{dl.textContent=(d>0?'+':'−')+(dy(m)?Math.abs(d).toFixed(1)+' days':Math.round(Math.abs(d))+' pts');dl.className='tc-d'+(good?' up':'')}})}
 function pick(id,focus){sel=id;var o=O.filter(function(x){return x.id===id})[0];
  btns.forEach(function(b){var on=b.dataset.o===id;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
  $$('.tc-st li',tc).forEach(function(li){var t=o.fx[li.dataset.s];li.classList.toggle('on',!!t);li.classList.toggle('dim',!t);$('em',li).textContent=t||''});
  $$('.tc-a',tc).forEach(function(a){a.hidden=!(id==='ab'||a.dataset.for===id)});calc()}
 btns.forEach(function(b,k){b.addEventListener('click',function(){pick(b.dataset.o)});b.addEventListener('keydown',function(e){var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:(e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:0;if(!d)return;e.preventDefault();pick(btns[(k+d+btns.length)%btns.length].dataset.o,true)})});
 pick(sel)})();

/* where else it applies: the shared selectable list fills the question card */
(function(){var card=$('#wap');if(!card)return;var bs=$$('#where .ql-list button');
 function esc(t){var d=document.createElement('i');d.textContent=t;return d.innerHTML}
 function show(i,focus){var w=D.where[i];bs.forEach(function(b,k){b.setAttribute('aria-selected',k===i?'true':'false');b.tabIndex=k===i?0:-1;if(k===i&&focus)b.focus()});
  card.innerHTML='<div class="we-in"><span class="we-tag">The question leaders ask</span><p class="we-q">'+esc(w.q)+'</p><dl class="we-dl"><div><dt>Records it reads</dt><dd class="we-ch">'+w.rec.map(function(r){return '<span>'+esc(r)+'</span>'}).join('')+'</dd></div><div><dt>A change it could test</dt><dd>'+esc(w.chg)+'</dd></div><div><dt>What it measures</dt><dd>'+esc(w.m)+'</dd></div></dl><a href="/contact" class="lk"><span>Discuss this workflow</span> <b aria-hidden="true">→</b></a></div>'}
 bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)});b.addEventListener('keydown',function(e){var d=(e.key==='ArrowDown'||e.key==='ArrowRight')?1:(e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:0;if(!d)return;e.preventDefault();show((k+d+bs.length)%bs.length,true)})});
 show(0)})();

/* closing band: work moving through team lanes; now and then one item loops back, then carries on */
(function(){var sec=$('#contact'),cv=$('#opsC');if(!sec||!cv)return;var x=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),vis=false,last=0,TK=[],rows=5,gap=60;
 function lane(i){return gap*(i+.8)}
 function mk(i,x0){var r={i:i,x:x0==null?Math.random()*W:x0,sp:26+Math.random()*22,lp:Math.random()<.28?(.25+Math.random()*.6)*W:-1,th:-1,tr:[]};return r}
 function size(){W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);rows=Math.max(4,Math.round(H/72));gap=H/(rows+.4);TK=[];for(var i=1;i<rows;i++)for(var k=0;k<Math.max(2,Math.round(W/420));k++)TK.push(mk(i));draw()}
 function pos(t){if(t.th<0)return [t.x,lane(t.i)];var R=gap*.42;return [t.lp-R*Math.sin(t.th),lane(t.i)-R+R*Math.cos(t.th)]}
 function step(dt){TK.forEach(function(t){if(t.th>=0){t.th+=dt*1.5;if(t.th>=Math.PI*2){t.th=-1;t.lp=-1;t.x+=1}}else{t.x+=t.sp*dt;if(t.lp>0&&t.x>=t.lp){t.x=t.lp;t.th=0}if(t.x>W+20){Object.assign(t,mk(t.i,-20))}}
  var p=pos(t);t.tr.push([p[0],p[1],t.th>=0]);if(t.tr.length>26)t.tr.shift()})}
 function draw(){x.clearRect(0,0,W,H);x.lineWidth=1.5;
  for(var i=1;i<rows;i++){var y=lane(i);x.setLineDash([4,7]);x.strokeStyle='rgba(169,194,252,.75)';x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.setLineDash([]);
   for(var s=0;s<6;s++){var sx=(s+.5)/6*W;x.strokeStyle='rgba(127,208,216,.7)';x.beginPath();x.moveTo(sx,y-5);x.lineTo(sx,y+5);x.stroke()}}
  TK.forEach(function(t){for(var j=1;j<t.tr.length;j++){var a=t.tr[j-1],b=t.tr[j];x.strokeStyle=(b[2]?'rgba(232,176,75,':'rgba(56,106,248,')+(j/t.tr.length*.45)+')';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}
   var p=pos(t);x.fillStyle=t.th>=0?'rgba(232,176,75,.95)':'rgba(56,106,248,.75)';x.beginPath();x.arc(p[0],p[1],3,0,7);x.fill()})}
 function loop(n){requestAnimationFrame(loop);if(!vis)return;var dt=last?Math.min(.05,(n-last)/1000):0;last=n;step(dt);draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RM)return;new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0},{threshold:.05}).observe(sec);requestAnimationFrame(loop)})();
})();

/* under the hood: order 24117 moves down the four layers once, the rail filling behind it */
(function(){var w=document.querySelector('#hood .uh'),c=document.getElementById('uh');if(!w||!c)return;
 var rows=[].slice.call(c.querySelectorAll('.uh-r')),rail=c.querySelector('.uh-rail'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,T=[],ran=false;
 function at(i){rows.forEach(function(r,j){r.classList.toggle('on',j===i)});var r=rows[i],top=r.offsetTop+28-rail.offsetTop,h=rail.offsetHeight;
  rail.style.setProperty('--y',Math.max(0,top)+'px');rail.style.setProperty('--p',Math.min(1,Math.max(0,top/h)))}
 function run(){if(ran)return;ran=true;if(RM){w.classList.add('done');rail.style.setProperty('--p',1);return}
  w.classList.add('go');rows.forEach(function(r,i){T.push(setTimeout(function(){at(i)},300+i*1400))});
  T.push(setTimeout(function(){rail.style.setProperty('--p',1);rows.forEach(function(r){r.classList.remove('on')});w.classList.remove('go');w.classList.add('done')},300+rows.length*1400+400))}
 new IntersectionObserver(function(es){if(es[0].isIntersecting)run()},{threshold:.35}).observe(c)})();

/* how we work: bars grow once on view; a step opens its detail; the owner marks for that step light up */
(function(){var pl=document.getElementById('pl');if(!pl||!window.OPS)return;var R=OPS.run,rows=[].slice.call(pl.querySelectorAll('.pl-r:not(.pl-own)')),po=[].slice.call(pl.querySelectorAll('.pl-po')),p=document.getElementById('plp');
 var K=document.getElementById('plK'),D=document.getElementById('plD'),O=document.getElementById('plO'),Wd=document.getElementById('plW'),cur=-1;
 function wk(a,b){var s=Math.floor(a)+1,e=Math.ceil(b);return s===e?'Week '+s:'Weeks '+s+' to '+e}
 function fill(i){var r=R[i];K.textContent='0'+(i+1)+' · '+r.t+' · '+wk(r.a,r.b);D.textContent=r.d;O.textContent=r.own;Wd.textContent=r.pw}
 function set(i,focus){if(i===cur)return;cur=i;rows.forEach(function(r,j){r.classList.toggle('on',j===i);var b=r.querySelector('.pl-b');b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1;if(j===i&&focus)b.focus()});
  po.forEach(function(d){d.classList.toggle('on',+d.dataset.k===i)});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){fill(i);return}p.classList.add('sw');setTimeout(function(){fill(i);p.classList.remove('sw')},180)}
 rows.forEach(function(r,i){var b=r.querySelector('.pl-b');b.addEventListener('click',function(){set(i)});
  b.addEventListener('keydown',function(e){var d=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();set((i+d+rows.length)%rows.length,true)})});
 cur=0;fill(0);po.forEach(function(d){d.classList.toggle('on',+d.dataset.k===0)});rows.forEach(function(r,j){r.querySelector('.pl-b').tabIndex=j===0?0:-1});
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){pl.classList.add('in');o.disconnect()}},{threshold:.3}).observe(pl)})();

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
