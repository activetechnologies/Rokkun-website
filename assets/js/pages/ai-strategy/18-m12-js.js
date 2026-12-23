/* Rokkun phone concept v3 — interactions */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var ARW='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
var TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>',X='<svg viewBox="0 0 12 12"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5"/></svg>';
var PAUSE='<svg viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="3" width="2.6" height="10" rx=".6"/><rect x="9.4" y="3" width="2.6" height="10" rx=".6"/></svg>',PLAY='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.4-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z"/></svg>';
function onView(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}})},{threshold:th||.25});io.observe(el)}
function vis(el,fn){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){fn(e.isIntersecting)})},{threshold:.35}).observe(el)}

/* hero */
var hx=$('#top');(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){requestAnimationFrame(function(){hx.classList.add('run')})});

/* reveal */
var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(function(el){if(RM)el.classList.add('in');else rio.observe(el)});

/* fixed heights for rotating content */
function fitH(box,items){addEventListener('fitH',function(){m()});function m(){var h=0;items.forEach(function(it){var s=it.style;s.position='relative';s.visibility='hidden';s.height='auto';s.minHeight='0';h=Math.max(h,it.offsetHeight);s.position='';s.visibility='';s.height='';s.minHeight=''});box.style.setProperty('--h',h+'px')}m();addEventListener('resize',m);document.fonts&&document.fonts.ready.then(m)}

/* ===== motion engine: scroll-linked progress ===== */
var VH=innerHeight;function setVH(){VH=innerHeight;document.documentElement.style.setProperty('--vh',VH+'px')}setVH();addEventListener('resize',setVH);
var CL=function(v){return v<0?0:v>1?1:v};
var JOBS=[];function job(el,fn){if(!el)return;var j={el:el,fn:fn,on:true};JOBS.push(j);new IntersectionObserver(function(es){j.on=es[0].isIntersecting},{rootMargin:'40% 0px 40% 0px'}).observe(el)}
var tick=false;function frame(){tick=false;for(var k=0;k<JOBS.length;k++){var j=JOBS[k];if(j.on)j.fn(j.el.getBoundingClientRect())}}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
/* progress of an element moving from the bottom (a*VH) to the top (b*VH) of the screen */
function pr(r,a,b){return CL((a*VH-r.top)/((a-b)*VH))}

/* kinetic headings: split words */
$$('.kt').forEach(function(h){var i=0;h.innerHTML=h.textContent.trim().split(/\s+/).map(function(w){return '<span class="wd"><span style="--wi:'+(i++)+'">'+w+'</span></span>'}).join(' ');h.setAttribute('aria-label',h.textContent)});
var kio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');kio.unobserve(e.target)}})},{threshold:.4});
$$('.kt').forEach(function(h){if(RM)h.classList.add('in');else kio.observe(h)});

/* odometer figures */
$$('[data-od]').forEach(function(b){var t=b.textContent,di=0;b.setAttribute('role','img');b.setAttribute('aria-label',t);b.innerHTML='<span class="od" aria-hidden="true">'+t.split('').map(function(c){if(/[0-9]/.test(c)){var col='';for(var d=0;d<=9;d++)col+='<i>'+d+'</i>';return '<span class="dg" style="--di:'+(di++)+'"><span data-v="'+c+'">'+col+'</span></span>'}return c===' '?'&nbsp;':c}).join('')+'</span>';
 onView(b,function(){$$('.dg>span',b).forEach(function(s){s.style.setProperty('--n',s.dataset.v)})},.6)});

/* hero: parallax out + live highlight cycling */
(function(){var h=$('#top');job(h,function(r){h.style.setProperty('--hy',CL(-r.top/(r.height*.8)).toFixed(3))});
 var rows=$$('.pnl .br'),k=0;if(RM||!rows.length)return;setTimeout(function(){setInterval(function(){if(document.hidden)return;rows[k].classList.remove('hot');k=(k+1)%rows.length;void rows[k].offsetWidth;rows[k].classList.add('hot')},2800)},2400)})();

/* gap: stacking cards */
['#stk','#mst'].forEach(function(sel){(function(){var st=$(sel);if(!st)return;var cs=$$(':scope>article',st),N=cs.length,TOP=sel==='#stk'?88:80;
 cs.forEach(function(c){$$('.qi path',c).forEach(function(p){try{p.style.setProperty('--len',Math.ceil(p.getTotalLength()+2))}catch(e){}});onView(c,function(){c.classList.add('in')},.5)});
 if(RM)return;
 job(st,function(){for(var i=0;i<N-1;i++){var depth=0;for(var j=i+1;j<N;j++){var t=cs[j].getBoundingClientRect().top,stick=TOP+j*14;depth+=CL((VH*.85-t)/(VH*.85-stick))}cs[i].style.setProperty('--s',(1-depth*.05).toFixed(4));cs[i].style.setProperty('--dk',(depth*.04).toFixed(3))}})})()});

/* scrubbed statement */
(function(){var p=$('#scrub');if(!p)return;var K=['decision','problem,'];var ws=p.textContent.trim().split(/\s+/);p.setAttribute('aria-label',p.textContent);
 p.innerHTML=ws.map(function(w){return '<span class="w2'+(K.indexOf(w)>-1?' k':'')+'" aria-hidden="true">'+w+'</span>'}).join(' ');var sp=$$('.w2',p),last=-1;
 if(RM){sp.forEach(function(s){s.classList.add('on')});p.style.setProperty('--sp',1);return}
 job(p,function(r){var v=pr(r,.85,.45),n=Math.round(v*sp.length);p.style.setProperty('--sp',v.toFixed(3));if(n!==last){last=n;sp.forEach(function(s,i){s.classList.toggle('on',i<n)})}})})();

/* method: pinned stage (v9: one stable height, scrubbed + smoothed, cards stack, fits every phone) */
var goPhase=function(){};
(function(){var pin=$('#pin');if(!pin)return;var stg=$('#stage'),box=$('.stg',stg),pcs=$('#pcs'),pf=$$('#pcs .pf'),tb=$$('.stg-p button'),fl=$$('.stg-p button i b'),reel=$('#reel'),stn=$('#stn'),dif=$('#dif'),de=document.documentElement;
 var SV=innerHeight,SW=innerWidth,flat=false,RH=68,Y0=600,FS=1,a=-1,tgt=0,cur=0,raf=0,on=false;
 function setSV(){de.style.setProperty('--svh',SV+'px')}setSV();
 addEventListener('resize',function(){if(innerWidth!==SW||Math.abs(innerHeight-SV)>160){SW=innerWidth;SV=innerHeight;setSV();fit()}});
 fitH(pcs,pf);
 function fit(){flat=RM||SV<560;pin.classList.toggle('flat',flat);stg.classList.remove('cmp');box.style.setProperty('--fs',1);if(flat){pin.style.marginBottom='';pf.forEach(function(c){c.style.transform='';c.style.setProperty('--dk',0)});show(a<0?0:a);return}
  pcs.style.setProperty('--h','0px');dispatchEvent(new Event('fitH'));var av=stg.clientHeight-44,nat=box.offsetHeight;if(nat>av*1.1){stg.classList.add('cmp');pcs.style.setProperty('--h','0px');dispatchEvent(new Event('fitH'));nat=box.offsetHeight}
  FS=Math.min(1,av/nat);var G=parseFloat(getComputedStyle(box).paddingLeft)||20,WB=stg.clientWidth;for(var it=0;it<3&&FS<1;it++){box.style.width=((WB-2*G)/FS+2*G).toFixed(1)+'px';box.style.maxWidth='none';box.style.transformOrigin=G+'px 0';nat=box.offsetHeight;FS=Math.min(1,av/nat)}if(FS>=1){box.style.width='';box.style.maxWidth='';box.style.transformOrigin=''}box.style.setProperty('--fs',FS.toFixed(4));RH=reel.firstElementChild.offsetHeight;
  Y0=Math.max(pcs.offsetHeight+40,(stg.clientHeight-20)/FS-pcs.offsetTop+24);var tail=stg.clientHeight-(20+(pcs.offsetTop+pcs.offsetHeight)*FS);pin.style.marginBottom=(-Math.max(0,tail-4)).toFixed(0)+'px';render(cur)}
 var S=function(t){return t*t*(3-2*t)};
 function setA(n){if(n===a)return;var first=a<0;a=n;tb.forEach(function(b,k){b.setAttribute('aria-selected',k===n)});stn.textContent='0'+(n+1);dif.classList.toggle('on',n===2);pf.forEach(function(c,k){c.style.pointerEvents=k===n?'auto':'none';c.setAttribute('aria-hidden',k!==n)});if(!first&&navigator.vibrate&&!RM)try{navigator.vibrate(5)}catch(e){}}
 function show(n){setA(n);pf.forEach(function(c,k){c.style.opacity=k===n?1:0;c.style.visibility=k===n?'visible':'hidden'});fl.forEach(function(b,k){b.style.setProperty('--f',k<=n?1:0)});reel.style.transform='translate3d(0,'+(-n*RH)+'px,0)'}
 function render(p){if(flat)return;var L=-.3+p*3.6,t=[1],sum=0,k;
  for(k=1;k<4;k++){t[k]=S(CL((L-(k-1)-.25)/.5));sum+=t[k]}
  reel.style.transform='translate3d(0,'+(-sum*RH).toFixed(2)+'px,0)';
  fl.forEach(function(b,k){b.style.setProperty('--f',CL(p*4-k).toFixed(3))});
  for(k=0;k<4;k++){var c=pf[k],d=0;for(var m=k+1;m<4;m++)d+=t[m];var y=(1-t[k])*Y0+k*8,s=1-.04*d;
   c.style.visibility=t[k]>0?'visible':'hidden';c.style.opacity=1;c.style.transform='translate3d(0,'+y.toFixed(2)+'px,0) scale('+s.toFixed(4)+')';c.style.setProperty('--dk',Math.min(.42,d*.16).toFixed(3))}
  var n=0;for(k=1;k<4;k++)if(t[k]>.5)n=k;setA(n)}
 function loop(){raf=0;var d=tgt-cur;cur=Math.abs(d)<.0004?tgt:cur+d*.2;render(cur);if(cur!==tgt)raf=requestAnimationFrame(loop)}
 job(pin,function(r){var st=r.top<70&&r.bottom>SV*.85;if(st!==on){on=st;de.classList.toggle('pinned',st)}if(flat)return;var total=pin.offsetHeight-stg.offsetHeight;tgt=CL(-(r.top-64)/total);if(!raf)raf=requestAnimationFrame(loop)});
 goPhase=function(j){if(flat){show(j);return}var top=pin.getBoundingClientRect().top+scrollY-64,total=pin.offsetHeight-stg.offsetHeight;scrollTo({top:top+total*(j+.3)/3.6,behavior:RM?'auto':'smooth'})};
 tb.forEach(function(b,j){b.addEventListener('click',function(){goPhase(j)})});
 $$('a[data-ph]').forEach(function(x){x.addEventListener('click',function(e){e.preventDefault();goPhase(+x.dataset.ph)})});
 fit();if(document.fonts)document.fonts.ready.then(fit);addEventListener('load',fit);
 if(!flat){var r=pin.getBoundingClientRect();tgt=cur=CL(-(r.top-64)/(pin.offsetHeight-stg.offsetHeight));render(cur)}})();

/* what it is not: strike lines draw with scroll */
(function(){$$('#nt .ni').forEach(function(ni){var s=$('.nw s',ni);if(RM){s.style.setProperty('--k',1);ni.classList.add('on');return}job(ni,function(r){var v=pr(r,.8,.55);s.style.setProperty('--k',v.toFixed(3));ni.classList.toggle('on',v>.98)})})})();

/* next step bars rise with scroll */
(function(){var nx=$('#contact');if(!nx)return;var bs=$$('.nx-bars i',nx);bs.forEach(function(b,i){b.style.setProperty('--hh',(.6+((i*37)%40)/100).toFixed(2))});job(nx,function(r){nx.style.setProperty('--sp',pr(r,1,.3).toFixed(3))})})();

/* velocity-aware reveals: fast scrollers get short fades */
(function(){var ly=scrollY,lt=performance.now(),to;addEventListener('scroll',function(){var t=performance.now(),v=Math.abs(scrollY-ly)/Math.max(1,t-lt);ly=scrollY;lt=t;if(v>2.2){document.documentElement.classList.add('fast');clearTimeout(to);to=setTimeout(function(){document.documentElement.classList.remove('fast')},300)}},{passive:true})})();
/* tappable dashes on swipe tracks */
$$('#rsd i').forEach(function(d,j){d.style.cursor='pointer';d.addEventListener('click',function(){var c=$$('#rs .rc')[j];$('#rs').scrollTo({left:c.offsetLeft-20,behavior:'smooth'})})});
/* ===== finder ===== */
(function(){var fd=$('#fd');if(!fd)return;var os=$$('.fo',fd),rail=$('.fd-rail b',fd),tk=$('#tk');
 var R=[{e:'Readiness unclear',t:'AI Readiness Assessment',d:'Frame phase only: a readiness score and a prioritised action plan.',p:[1,0,0,0],a:'Ask about the assessment'},
  {e:'Many ideas, no agreed plan',t:'Full AI strategy',d:'All four phases, all three offerings.',p:[1,1,1,1],a:'Ask about a full AI strategy'},
  {e:'A pilot that stalled',t:'Focused discovery',d:'All four phases, on one priority area.',p:[1,1,1,1],a:'Ask about focused discovery'}];
 var ph=$$('#ph4 i');ph.forEach(function(p,j){p.style.setProperty('--k',j)});
 function place(){var o=$('.fo.on',fd);rail.style.setProperty('--t',(o.offsetTop+(o===os[0]?0:10))+'px');rail.style.setProperty('--hh',(o.offsetHeight-(o===os[0]?10:20))+'px')}
 function set(o,first){os.forEach(function(x){var on=x===o;x.classList.toggle('on',on);x.setAttribute('aria-checked',on)});var r=R[+o.dataset.r];
  function fill(){$('#tke').textContent=r.e;$('#tkt').textContent=r.t;$('#tkd').textContent=r.d;$('#tka span').textContent=r.a;ph.forEach(function(p,j){p.classList.toggle('on',!!r.p[j])})}
  if(first){fill()}else{ph.forEach(function(p){p.classList.remove('on')});tk.classList.remove('pr');void tk.offsetWidth;tk.classList.add('pr');fill();if(navigator.vibrate&&!RM)try{navigator.vibrate(6)}catch(e){}}
  setTimeout(place,20);setTimeout(place,480)}
 os.forEach(function(o){o.addEventListener('click',function(){set(o)})});
 fd.addEventListener('keydown',function(e){var k={ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();var j=(os.indexOf($('.fo.on',fd))+k+3)%3;set(os[j]);os[j].focus()});
 ph.forEach(function(p){p.classList.remove('on')});
 set(os[0],true);ph.forEach(function(p){p.classList.remove('on')});
 onView(tk,function(){var r=R[+$('.fo.on',fd).dataset.r];setTimeout(function(){ph.forEach(function(p,j){p.classList.toggle('on',!!r.p[j])})},300)},.5);
 addEventListener('resize',place)})();

/* ===== sheet ===== */
var sh=$('#sh'),shp=$('.sh-p',sh),last=null;
function openSheet(title,html,opener){$('#sht').textContent=title;$('#shc').innerHTML=html;$('#shc').scrollTop=0;last=opener||document.activeElement;sh.classList.add('on');document.documentElement.style.overflow='hidden';setTimeout(function(){shp.focus()},50)}
function closeSheet(){sh.classList.remove('on');shp.style.removeProperty('--dy');document.documentElement.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true})}
$$('[data-x]',sh).forEach(function(b){b.addEventListener('click',closeSheet)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&sh.classList.contains('on'))closeSheet()});
(function(){var y0=null,dy=0,t0=0,last=0,lt=0;function st(e){if(!e.target.closest('.sh-g,.sh-h')&&$('#shc').scrollTop>0)return;if(!e.target.closest('.sh-g,.sh-h')&&!e.target.closest('.sh-c'))return;y0=e.touches[0].clientY;t0=lt=performance.now();last=y0;shp.classList.add('drag')}
 shp.addEventListener('touchstart',st,{passive:true});
 shp.addEventListener('touchmove',function(e){if(y0===null)return;var y=e.touches[0].clientY,d=y-y0;if(d<0)d=-Math.pow(-d,.7);if(d>0&&$('#shc').scrollTop>0){y0=null;shp.classList.remove('drag');return}dy=d;last=y;lt=performance.now();shp.style.setProperty('--dy',dy+'px');sh.querySelector('.sh-bd').style.opacity=CL(1-dy/400)},{passive:true});
 shp.addEventListener('touchend',function(e){if(y0===null)return;var v=(e.changedTouches[0].clientY-last)/Math.max(1,performance.now()-lt);y0=null;shp.classList.remove('drag');sh.querySelector('.sh-bd').style.opacity='';if(dy>120||(dy>16&&v>.45))closeSheet();else shp.style.removeProperty('--dy');dy=0})})();

var SMP=[
 ['Frame · sample','<span class="tg">Sample</span><div class="sx"><div class="sx-c"><h4>Baseline: invoice processing</h4><div class="kv"><div><span>Average handling time</span><b>14 min</b></div><div><span>Error rate</span><b>6.2%</b></div><div><span>Cases needing rework</span><b>1 in 9</b></div><div><span>Invoices per month</span><b>12,400</b></div></div></div></div><p class="fn">Measured today, so the return can be proven later.</p>'],
 ['Find · sample','<span class="tg">Sample</span><div class="sx"><div class="sx-c"><h4>Use-case portfolio, ranked</h4><ul class="rk"><li><small>1</small><span>Customer enquiry triage</span></li><li><small>2</small><span>Invoice processing</span></li><li><small>3</small><span>Sales forecasting</span></li><li><small>4</small><span>Contract review</span></li><li class="sk"><small>5</small><span>Chatbot for HR policy</span></li></ul></div></div><p class="fn">Struck from the list: anything the data can\'t support.</p>'],
 ['Test · sample','<span class="tg">Illustrative</span><div class="sx"><div class="sx-c"><h4>Tested on 200 of your past cases</h4><ul class="mt"><li>Business rules<i><b style="--w:38%"></b></i></li><li>ML model<i><b style="--w:62%"></b></i></li><li>Small LLM<i><b style="--w:78%"></b></i></li><li>Frontier LLM<i><b style="--w:92%"></b></i></li></ul><div class="mt"><div class="lg"><span>Accuracy: lower</span><span>higher</span></div></div></div></div><p class="fn">Compared on accuracy and cost per correct result. Routine cases go to a small model; hard cases to a frontier model or a person.</p>'],
 ['Fund · sample','<span class="tg">Illustrative</span><div class="sx"><div class="sx-c"><h4>Board investment case</h4><div class="kv"><div><span>Priority use case</span><b style="font-size:16px">Enquiry triage</b></div><div><span>Investment and return</span><b style="font-size:16px">Costed per stage</b></div><div><span>Payback window</span><b style="font-size:16px">Against baseline</b></div><div><span>Decision</span><b style="font-size:16px">Fund the pilot</b></div></div><h4 style="margin-top:16px">Staged roadmap</h4><ul class="gt"><li>Pilot<i style="--l:0%;--w:34%"></i></li><li>Data fixes<i style="--l:10%;--w:40%"></i></li><li>Scale-up<i style="--l:36%;--w:50%"></i></li><li>Next use case<i style="--l:62%;--w:38%"></i></li></ul></div></div><p class="fn">One decision for the board: what to fund first, and in what sequence.</p>']];
$$('.smp').forEach(function(b){b.addEventListener('click',function(){var s=SMP[+b.dataset.smp],card=b.closest('.mc')||b.closest('.pf')||b;
 if(RM){openSheet(s[0],s[1],b);return}
 var r=card.getBoundingClientRect(),mp=document.createElement('div');mp.className='mph';mp.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;border-radius:20px';document.body.appendChild(mp);
 sh.classList.add('inst');openSheet(s[0],s[1],b);var pr=shp.getBoundingClientRect();shp.style.opacity=0;
 var an=mp.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:'20px'},{left:pr.left+'px',top:pr.top+'px',width:pr.width+'px',height:pr.height+'px',borderRadius:'20px 20px 0 0'}],{duration:520,easing:'cubic-bezier(.32,.72,0,1)',fill:'forwards'});
 an.onfinish=function(){shp.style.opacity='';shp.animate([{opacity:0},{opacity:1}],{duration:160});setTimeout(function(){mp.remove();sh.classList.remove('inst')},170)}})});

/* ===== role drum ===== */
(function(){var d=$('#drum');if(!d)return;var li=$$('li',d),T=['Where AI moves the P&L, with a board-ready plan.','Investment case per priority, baseline metrics, and build-and-run costs.','Where AI lifts pipeline, conversion and customer experience.','Target architecture that scales from one agent to hundreds.','Redesigned workflows with clear human review and handoff points.'],cur=0,tm,p=$('#rlt');
 function set(n){if(n===cur)return;cur=n;li.forEach(function(l,j){l.classList.toggle('on',j===n);l.setAttribute('aria-selected',j===n)});$('#rln').textContent=li[n].textContent;p.classList.add('sw');clearTimeout(tm);tm=setTimeout(function(){p.textContent=T[n];p.classList.remove('sw')},180);if(navigator.vibrate&&!RM)try{navigator.vibrate(4)}catch(e){}}
 d.addEventListener('scroll',function(){set(Math.max(0,Math.min(4,Math.round(d.scrollTop/48))))},{passive:true});
 li.forEach(function(l,j){l.addEventListener('click',function(){d.scrollTo({top:j*48,behavior:RM?'auto':'smooth'})})});
 d.addEventListener('keydown',function(e){var k={ArrowDown:1,ArrowUp:-1}[e.key];if(!k)return;e.preventDefault();d.scrollTo({top:Math.max(0,Math.min(4,cur+k))*48,behavior:'smooth'})});
 /* one-time nudge so people see it scrolls */
 onView(d,function(){if(RM)return;setTimeout(function(){d.scrollTo({top:48,behavior:'smooth'});setTimeout(function(){d.scrollTo({top:0,behavior:'smooth'})},900)},500)},.8)})();

/* ===== kit: ticks follow the scroll ===== */
(function(){var k=$('#kit');if(!k)return;var li=$$('li',k),n=$('#kitn'),bar=$('.kit-p i',k),last=-1;
 function upd(c){if(c===last)return;last=c;li.forEach(function(l,j){l.classList.toggle('on',j<c)});n.textContent=c+' of '+li.length;bar.style.setProperty('--k',c/li.length)}
 if(RM){upd(li.length);return}upd(0);
 job(k,function(){var c=0;li.forEach(function(l){if(l.getBoundingClientRect().top<VH*.72)c++});upd(c)})})();
/* ===== ladder ===== */
(function(){var lad=$('#lad');if(!lad)return;var bs=$$('button',lad),g=$('#ladg'),f=$('.lad-f',lad),cur=-1,manual=false;
 function set(n){if(n===cur)return;cur=n;bs.forEach(function(b,j){b.classList.toggle('on',j===n);b.classList.toggle('lit',j<n)});f.style.setProperty('--p',n/3);g.style.opacity=0;setTimeout(function(){g.innerHTML=bs[n].dataset.g;g.style.opacity=1},150)}
 bs.forEach(function(b,j){b.addEventListener('click',function(){manual=true;set(j)})});set(0);
 if(!RM)job(lad,function(r){if(manual)return;set(Math.min(3,Math.floor(pr(r,.85,.35)*4)))})})();
/* ===== collapsible ===== */
$$('.xp').forEach(function(x){var b=$('button',x);b.addEventListener('click',function(){var on=!x.classList.contains('on');x.classList.toggle('on',on);b.setAttribute('aria-expanded',on)})});

/* ===== compare ===== */
(function(){var vs=$('#vs');if(!vs)return;
 var L=['Who does the work','AI experience','What you receive','Models tested on your cases','Vendor-led?','Sized for','Who owns the result'];
 var C=[['Consultants who hand over to others','Advisory, often outside the build','A strategy deck','Rarely','Often tied to alliance partners','Multi-year programmes','Often tied to their next phase'],
  ['Engineers who start from your brief','Varies by project','A quote to build what you asked for','After the contract is signed','Often tied to their own platform','One project at a time','Often a licence you rent'],
  ['A senior AI engineer, with a business analyst','Building AI for Bay Area startups whose product is AI','An investment case, a costed roadmap and a tested design','Yes, during the strategy','No. Partnered with TrustModel and Lyzr where independence matters','Growing enterprises, step by step','You: every output, and the code and IP when we build']];
 var box=$('#vsr');box.innerHTML=L.map(function(l,j){return '<div class="vs-r"><span>'+l+'</span><p><span class="ck">'+TK+'</span><span class="v">'+C[2][j]+'</span></p></div>'}).join('');
 var ps=$$('.vs-r p',box);
 var cn=2;function set(n){if(n===cn)return;cn=n;vs.classList.toggle('rk',n===2);
  ps.forEach(function(p,j){setTimeout(function(){p.classList.add('sw');setTimeout(function(){$('.v',p).textContent=C[n][j];p.classList.remove('sw')},200)},RM?0:j*35)})}
 window.__setCmp=set})();

/* ===== reasons: depth while swiping ===== */
(function(){var rs=$('#rs');if(!rs)return;var cs=$$('.rc',rs),ds=$$('#rsd i');cs.forEach(function(c,j){c.insertAdjacentHTML('afterbegin','<span class="big" aria-hidden="true">0'+(j+1)+'</span>')});
 function upd(){var x0=rs.getBoundingClientRect().left+20,best=0,bd=1e9;cs.forEach(function(c,j){var d=(c.getBoundingClientRect().left-x0)/c.offsetWidth;if(Math.abs(d)<bd){bd=Math.abs(d);best=j}c.style.setProperty('--d',Math.min(1,Math.abs(d)).toFixed(3));c.style.setProperty('--ry',(Math.max(-1,Math.min(1,d))*-8).toFixed(2))});if(rs.scrollLeft+rs.clientWidth>=rs.scrollWidth-4)best=cs.length-1;ds.forEach(function(d,j){d.classList.toggle('on',j===best)})}
 rs.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});upd();addEventListener('resize',upd)})();
/* ===== FAQ chat ===== */
(function(){var ch=$('#ch');if(!ch)return;var t=$('#cht'),q=$('#chq');
 var Q=[{q:'Are we the right fit?',fit:1,a:'<h5>The right fit when</h5><ul><li><span class="ck">'+TK+'</span>A senior sponsor owns the outcome</li><li><span class="ck">'+TK+'</span>There is a business metric AI is expected to move</li><li><span class="ck">'+TK+'</span>The teams who run the process can commit time</li></ul><h5>Not the right fit when</h5><ul><li><span class="x">'+X+'</span>You want a specific tool implemented without diagnosis</li><li><span class="x">'+X+'</span>AI is the goal, rather than a measurable return</li><li><span class="x">'+X+'</span>Leadership can\'t take part in prioritisation</li></ul>'},
  {q:'How long does it take?',a:'Typically 4–6 weeks, depending on scope and the number of processes involved.',l:['See how it works','#how']},
  {q:'How is it priced?',a:'A fixed fee, agreed upfront after the first conversation. No open-ended billing.',l:['See how it works','#how']},
  {q:'How is this different from a workshop?',a:'A workshop produces ideas. This produces a decision: a prioritised portfolio, a tested design and an investment case.',l:['See our method','#how']},
  {q:'What do you need from us?',a:'An executive sponsor, access to the people who run the processes in scope, and existing data and reports. Everything is covered by NDA and our ISO 27001 controls.',l:['See what you leave with','#outcomes']},
  {q:'We already have pilots. Can you help?',a:'Yes. We assess whether each pilot is tied to a measurable outcome, what is blocking scale, and which deserve further investment.',l:['Find your starting point','#start']},
  {q:'What happens after?',a:'You receive a pilot-ready brief. We can deliver the pilot, or hand it to your team or another partner.',l:['See the path forward','#path']}];
 Q.forEach(function(o,j){var b=document.createElement('button');b.type='button';b.style.setProperty('--k',j);b.className='qc'+(o.fit?' fit':'');b.textContent=o.q;b.id='faq-'+(j+1);b.addEventListener('click',function(){ask(j,b)});q.appendChild(b)});
 var busy=false;
 function ask(j,b){if(busy)return;busy=true;var o=Q[j];b.classList.add('gone');setTimeout(function(){b.remove();if(!$('.qc',q))q.querySelector('.lab').textContent='That\'s everything we usually get asked.'},300);
  var me=document.createElement('div');me.className='bb me';me.textContent=o.q;t.appendChild(me);
  var ty=document.createElement('div');ty.className='bb ty';ty.innerHTML='<i></i><i></i><i></i>';ty.setAttribute('aria-label','Typing');
  setTimeout(function(){t.appendChild(ty);keep(ty)},RM?0:250);
  setTimeout(function(){ty.remove();var a=document.createElement('div');a.className='bb';a.innerHTML=o.a+(o.l?'<br><a class="tl" href="'+o.l[1]+'"><span>'+o.l[0]+'</span>'+ARW+'</a>':'');t.appendChild(a);keep(a);busy=false},RM?0:900)}
 function keep(el){var r=el.getBoundingClientRect(),qb=q.getBoundingClientRect();if(qb.bottom>innerHeight-80)scrollBy({top:Math.min(r.height+8,qb.bottom-innerHeight+96),behavior:RM?'auto':'smooth'})}
 onView(ch,function(){if(RM){t.innerHTML='<div class="bb">Hi. These are the questions leaders ask us most. Tap one.</div>';q.classList.add('in');return}var ty=document.createElement('div');ty.className='bb ty';ty.innerHTML='<i></i><i></i><i></i>';t.appendChild(ty);setTimeout(function(){ty.outerHTML='<div class="bb">Hi. These are the questions leaders ask us most. Tap one.</div>';setTimeout(function(){q.classList.add('in')},250)},900)},.35);
 var m=location.hash.match(/^#faq-(\d)$/);if(m){var b=$('#faq-'+m[1]);if(b)setTimeout(function(){ch.scrollIntoView();b.click()},400)}})();

/* ===== dock + chapters ===== */
(function(){var dk=$('#dk');if(!dk)return;var secs=$$('main [data-ch]').filter(function(s){return s.id!=='top'&&s.id!=='contact'}),n=$('#dkn'),l=$('#dkl'),rg=$('.rg',dk),cur=-1,heroOut=false,endIn=false;
 function show(){var on=heroOut&&!endIn&&!sh.classList.contains('on');dk.classList.toggle('on',on);dk.setAttribute('aria-hidden',!on);$$('button,a',dk).forEach(function(e){e.tabIndex=on?0:-1})}
 new IntersectionObserver(function(es){heroOut=!es[0].isIntersecting;show()},{threshold:.05,rootMargin:'-60% 0px 0px 0px'}).observe($('#top'));
 new IntersectionObserver(function(es){endIn=es[0].isIntersecting;show()},{threshold:.15}).observe($('#contact'));
 function upd(){var y=innerHeight*.4,k=0;secs.forEach(function(s,j){if(s.getBoundingClientRect().top<y)k=j});var s=secs[k],r=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,(y-r.top)/r.height));rg.style.setProperty('--p',p.toFixed(3));if(k!==cur){cur=k;n.textContent=k+1;l.textContent=s.dataset.ch;dk.classList.add('wide');clearTimeout(dk._w);dk._w=setTimeout(function(){dk.classList.remove('wide')},1900)}}
 addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});upd();
 $('#dkc').addEventListener('click',function(){var h='<ul class="chs">'+secs.map(function(s,j){return '<li'+(j===cur?' class="on"':'')+'><button type="button" data-go="'+s.id+'"><small>'+(j+1)+'</small>'+s.dataset.ch+'<i>'+ARW+'</i></button></li>'}).join('')+'</ul>';openSheet('Chapters',h,$('#dkc'));
  $$('[data-go]',sh).forEach(function(b){b.addEventListener('click',function(){var id=b.dataset.go;closeSheet();setTimeout(function(){document.getElementById(id).scrollIntoView({behavior:RM?'auto':'smooth'})},RM?0:250)})})});
 new MutationObserver(show).observe(sh,{attributes:true,attributeFilter:['class']})})();


/* ===== v5: What we do layers ===== */
(function(){var o=$('#ofx');if(!o)return;var sl=$$('.sl',o),seg=$('.seg',o),bs=$$('button',seg),ps=$$('.op',o),pp=$('#ofp'),oc=$('#ofc'),cur=0;
 fitH(pp,ps);
 function show(n){if(n<0||n>2||n===cur)return;var dir=n>cur;cur=n;seg.style.setProperty('--i',n);bs.forEach(function(b,k){b.setAttribute('aria-selected',k===n)});sl.forEach(function(s,k){s.classList.toggle('on',k===n)});ps.forEach(function(p,k){p.classList.toggle('on',k===n);p.classList.toggle('back',k<n)});oc.textContent=(n+1)+' of 3';if(navigator.vibrate&&!RM)try{navigator.vibrate(5)}catch(e){}}
 bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)})});
 sl.forEach(function(s,k){s.addEventListener('click',function(){show(k)})});
 seg.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();show(Math.max(0,Math.min(2,cur+d)));bs[cur].focus()});
 var sx=null,sy=0;pp.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 pp.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(cur+(dx<0?1:-1))},{passive:true});
 if(RM){o.classList.add('in','done');return}
 onView(o,function(){o.classList.add('in');setTimeout(function(){o.classList.add('done','all');setTimeout(function(){o.classList.remove('all')},700)},1100)},.35)})();

/* ===== v5: Why Rokkun spectrum ===== */
(function(){var sx=$('#spx');if(!sx)return;var tr=$('#sptr'),h=$('#sph'),lb=$('#splb'),cap=$('#spcap'),POS=[0,1,.5],NAME=['Strategy firm','Build vendor','Rokkun'],
 CAP=['<b>Strategy firms</b> advise, then hand over to others to build.','<b>Build vendors</b> start from your brief and build what is specified.','<b>Rokkun</b> sits between the two: we advise and we build.'],cur=2,setRows=window.__setCmp||function(){};
 function place(p){tr.style.setProperty('--p',p);h.style.setProperty('--p',p)}
 function pick(i,anim){cur=i;sx.dataset.i=i;tr.classList.toggle('snap',anim!==false);place(POS[i]);lb.textContent=NAME[i];h.classList.toggle('edge0',i===0);h.classList.toggle('edge1',i===1);h.setAttribute('aria-valuetext',NAME[i]);h.setAttribute('aria-valuenow',[0,2,1][i]);cap.innerHTML=CAP[i];setRows(i);if(navigator.vibrate&&!RM)try{navigator.vibrate(6)}catch(e){}}
 function nearest(p){return p<.25?0:p>.75?1:2}
 var drag=false,lastN=2;
 function at(e){var r=tr.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))}
 tr.addEventListener('pointerdown',function(e){drag=true;tr.setPointerCapture(e.pointerId);tr.classList.remove('snap');var p=at(e);place(p);lastN=nearest(p)});
 tr.addEventListener('pointermove',function(e){if(!drag)return;var p=at(e);place(p);var n=nearest(p);if(n!==lastN){lastN=n;lb.textContent=NAME[n];h.classList.toggle('edge0',n===0);h.classList.toggle('edge1',n===1);setRows(n);sx.dataset.i=n;cap.innerHTML=CAP[n];if(navigator.vibrate&&!RM)try{navigator.vibrate(4)}catch(er){}}});
 function end(){if(!drag)return;drag=false;pick(lastN)}
 tr.addEventListener('pointerup',end);tr.addEventListener('pointercancel',end);
 $$('.sp-ends button',sx).forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;pick(cur===i?2:i)})});
 h.addEventListener('keydown',function(e){var order=[0,2,1],k=order.indexOf(cur),d={ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1}[e.key];if(!d)return;e.preventDefault();pick(order[Math.max(0,Math.min(2,k+d))])});
 pick(2,false);
 if(!RM)onView(sx,function(){tr.classList.remove('snap');place(0);lb.textContent=NAME[0];h.classList.add('edge0');requestAnimationFrame(function(){requestAnimationFrame(function(){tr.classList.add('snap');tr.style.transitionDuration='1.1s';pick(2)})})},.5)})();


/* ===== v6: swipe tracks (offerings, versus) ===== */
function track(el,onActive){if(!el)return;var cs=$$(':scope>article',el),ctl=$('.tc[data-t="'+el.id+'"]'),of=ctl&&$('.of',ctl),ds=ctl?$$('.dsh i',ctl):[],cur=-1;
 function upd(){var x0=el.getBoundingClientRect().left+20,best=0,bd=1e9;cs.forEach(function(c,k){var d=(c.getBoundingClientRect().left-x0)/c.offsetWidth;if(Math.abs(d)<bd){bd=Math.abs(d);best=k}c.style.setProperty('--d',Math.min(1,Math.abs(d)).toFixed(3))});
  if(el.scrollLeft+el.clientWidth>=el.scrollWidth-4)best=cs.length-1;if(best!==cur){cur=best;if(of)of.textContent=(best+1)+' of '+cs.length;ds.forEach(function(d,k){d.classList.toggle('on',k===best)});onActive&&onActive(best,cs[best])}}
 el.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});addEventListener('resize',upd);
 function go(k){k=Math.max(0,Math.min(cs.length-1,k));el.scrollTo({left:cs[k].offsetLeft-20,behavior:RM?'auto':'smooth'})}
 if(ctl)$$('[data-d]',ctl).forEach(function(b){b.addEventListener('click',function(){go(cur+(+b.dataset.d))})});
 ds.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
 upd();return{get cur(){return cur}}}


/* ===== v10: folder deck. Three offerings stacked like folders; every tab is visible, tap one or swipe the top card ===== */
function deck(el,onActive){if(!el)return;var cs=$$(':scope>article',el),N=cs.length,ctl=$('.tc[data-t="'+el.id+'"]'),of=ctl&&$('.of',ctl),ds=ctl?$$('.dsh i',ctl):[],ord=cs.map(function(_,k){return k}),busy=false,W=function(){return el.clientWidth};
 fitH(el,cs);
 function pos(r){return 'translate3d(0,'+(r*10)+'px,0) scale('+(1-r*.045).toFixed(3)+',1)'}
 function lay(){ord.forEach(function(k,r){var c=cs[k];c.style.zIndex=N-r;c.dataset.r=r;c.style.transform=pos(r);c.style.removeProperty('--rv');var b=$('.oc2-b',c),v=$('.viz',c);if(b)b.inert=r>0;c.setAttribute('aria-current',r?'false':'true')});
  var f=ord[0];if(of)of.textContent=(f+1)+' of '+N;ds.forEach(function(d,k){d.classList.toggle('on',k===f)});onActive&&onActive(f)}
 function cyc(k){ord=[];for(var i=0;i<N;i++)ord.push((k+i)%N)}
 function go(k){k=(k+N)%N;if(k===ord[0])return;cyc(k);var f=cs[k];f.classList.remove('swap');f.offsetWidth;f.classList.add('swap');lay();if(navigator.vibrate&&!RM)try{navigator.vibrate(5)}catch(e){}}
 $$('.fold',el).forEach(function(b,k){b.addEventListener('click',function(e){if(moved){e.preventDefault();return}go(k)})});
 if(ctl)$$('[data-d]',ctl).forEach(function(b){b.addEventListener('click',function(){go(ord[0]+(+b.dataset.d))})});
 ds.forEach(function(d,k){d.addEventListener('click',function(){go(k)})});
 /* drag the top card: left = next, right = previous */
 var sx=0,sy=0,dx=0,lock=0,st=0,moved=false,act=null;
 el.addEventListener('pointerdown',function(e){var c=e.target.closest('.oc2');if(!c||c!==cs[ord[0]]||e.target.closest('a'))return;act=c;sx=e.clientX;sy=e.clientY;dx=0;lock=0;moved=false;st=performance.now()});
 addEventListener('pointermove',function(e){if(!act)return;var x=e.clientX-sx,y=e.clientY-sy;if(!lock){if(Math.abs(x)<8&&Math.abs(y)<8)return;lock=Math.abs(x)>Math.abs(y)?1:2;if(lock===1){moved=true;act.classList.add('drag')}}
  if(lock!==1)return;dx=x;act.style.transform='translate3d('+(dx*.25).toFixed(1)+'px,0,0)'},{passive:true});
 function up(){if(!act)return;var c=act;act=null;if(lock!==1){c.classList.remove('drag');return}var v=dx/Math.max(1,performance.now()-st),th=W()*.18;
  c.classList.remove('drag');if(dx<-th||v<-.45)go(ord[1]);else if(dx>th||v>.45)go(ord[N-1]);else lay()
  setTimeout(function(){moved=false},50)}
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation()}},true);
 el.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(ord[1])}else if(e.key==='ArrowLeft'){go(ord[N-1])}});
 lay();return{get cur(){return ord[0]}}}

/* ===== v6: offering mini-diagrams ===== */
var VZ={};
(function(){var o=$('#otr');if(!o)return;var vis=false,act=0;
 /* rank: rows sort into order */
 (function(){var v=$('.vz-rank',o),rows=$$('.rr',v),T;var SH=[2,0,3,1];
  function shuffle(){v.classList.remove('sorted');rows.forEach(function(r,k){r.style.setProperty('--r',SH[k]);$('b',r).style.setProperty('--g2',0)})}
  function sort(){rows.forEach(function(r,k){$('b',r).style.setProperty('--g2',1)});setTimeout(function(){rows.forEach(function(r,k){r.style.setProperty('--r',k)});v.classList.add('sorted')},700)}
  VZ.rank={start:function(){clearTimeout(T);shuffle();T=setTimeout(function(){sort();T=setTimeout(function rep(){shuffle();T=setTimeout(function(){sort();T=setTimeout(rep,5200)},500)},5200)},300)},stop:function(){clearTimeout(T)}};shuffle()})();
 /* flow: packet travels, every third run goes to a person */
 (function(){var v=$('.vz-flow',o),f=$('.fl',v),N=$$('.fnd',f),dot=$('.dot',f),P=$$('path',f),run=0,T,an;
  function c(n,side){var fr=f.getBoundingClientRect(),r=n.getBoundingClientRect(),x=r.left-fr.left,y=r.top-fr.top;return side==='r'?[x+r.width,y+r.height/2]:side==='l'?[x,y+r.height/2]:side==='b'?[x+r.width/2,y+r.height]:[x+r.width/2,y]}
  function lay(){var a=c(N[0],'r'),b=c(N[1],'l'),b2=c(N[1],'r'),d=c(N[2],'l'),bb=c(N[1],'b'),e=c(N[3],'t'),er=c(N[3],'r'),dd=c(N[2],'b');
   P[0].setAttribute('d','M'+a+' L'+b);P[1].setAttribute('d','M'+b2+' L'+d);P[2].setAttribute('d','M'+bb+' L'+e);P[3].setAttribute('d','M'+er+' C'+(dd[0])+','+er[1]+' '+dd[0]+','+er[1]+' '+dd);return{a:a,b:b,b2:b2,d:d,bb:bb,e:e,er:er,dd:dd}}
  function hit(n){n.classList.add('hit');setTimeout(function(){n.classList.remove('hit')},450)}
  function go(){var L=lay(),ex=(++run%3===0);dot.classList.toggle('am',false);
   var K=ex?[[L.a,0],[L.b,.22],[L.bb,.32],[L.e,.55],[L.er,.62],[L.dd,1]]:[[L.a,0],[L.b,.4],[L.b2,.5],[L.d,1]];
   an&&an.cancel();an=dot.animate(K.map(function(k){return{transform:'translate('+k[0][0]+'px,'+k[0][1]+'px)',offset:k[1],opacity:1}}),{duration:ex?2600:1700,easing:'cubic-bezier(.45,0,.25,1)'});
   hit(N[0]);setTimeout(function(){hit(N[1])},ex?560:680);if(ex){setTimeout(function(){dot.classList.add('am');hit(N[3])},1400);setTimeout(function(){hit(N[2])},2550)}else setTimeout(function(){hit(N[2])},1650);
   T=setTimeout(go,ex?3300:2300)}
  VZ.flow={start:function(){clearTimeout(T);run=0;T=setTimeout(go,300)},stop:function(){clearTimeout(T);an&&an.cancel()}};addEventListener('resize',lay);setTimeout(lay,100)})();
 /* hub: agents plug in */
 (function(){var v=$('.vz-hub',o),svg=$('.hb-l',v),hb=$('.hb',v),nb=$('.vz-n b',v),T,k=0,NS='http://www.w3.org/2000/svg';
  function add(){var w=hb.clientWidth,h=hb.clientHeight,cx=w/2,cy=h/2,a=(k*137.5)*Math.PI/180,rx=w*.47,ry=h*.46,x=cx+Math.cos(a)*rx*(.86+((k*7)%5)/36),y=cy+Math.sin(a)*ry*(.86+((k*3)%5)/36);
   var l=document.createElementNS(NS,'line');l.setAttribute('x1',cx);l.setAttribute('y1',cy);l.setAttribute('x2',x);l.setAttribute('y2',y);svg.insertBefore(l,svg.firstChild);
   var c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',5);if(k%4===0)c.setAttribute('class','k');svg.appendChild(c);k++;nb.textContent=k}
  function loop(){if(k>=14){T=setTimeout(function(){svg.innerHTML='';k=0;nb.textContent=0;T=setTimeout(loop,500)},2400);return}add();T=setTimeout(loop,k<3?700:280)}
  VZ.hub={start:function(){clearTimeout(T);svg.innerHTML='';k=0;nb.textContent=0;T=setTimeout(loop,400)},stop:function(){clearTimeout(T)}}})();
 var keys=['rank','flow','hub'];function sync(){keys.forEach(function(kk,i){if(vis&&i===act&&!RM)VZ[kk].start();else VZ[kk].stop()})}
 deck(o,function(i){act=i;sync()});
 new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v!==vis){vis=v;sync()}},{threshold:.3}).observe(o);
 if(RM){$('.vz-rank',o).classList.add('sorted');$$('.rr',o).forEach(function(r,i){r.style.setProperty('--r',i);$('b',r).style.setProperty('--g2',1)})}})();
track($('#vtr'));

/* ===== v6: tracing beam ===== */
(function(){var bm=$('#bm');if(!bm)return;var t=$('.bm-t',bm),bi=$$('.bi',bm);
 if(RM){t.style.setProperty('--sp',1);bi.forEach(function(b){b.classList.add('on')});return}
 job(bm,function(r){var y=VH*.62,v=CL((y-r.top)/r.height);t.style.setProperty('--sp',v.toFixed(3));bi.forEach(function(b){b.classList.toggle('on',b.getBoundingClientRect().top+8<y)})})})();

/* ===== v6: FAQ fit check + accordion ===== */
(function(){var fc=$('#fc');if(!fc)return;var ins=$$('.fk input',fc),n=$('#fcn'),r=$('#fcr'),m=$('.fc-m',fc),M=["Tick what's true for you.","A good start. Worth a conversation.","Close. Worth a conversation.","A strong fit."];
 if($('.fk',fc))ins.forEach(function(i){i.addEventListener('change',function(){var c=ins.filter(function(x){return x.checked}).length;n.textContent=c+'/3';m.style.setProperty('--k',c/3);r.style.opacity=0;setTimeout(function(){r.textContent=M[c];r.style.opacity=1},150);fc.classList.toggle('full',c===3);if(navigator.vibrate&&!RM)try{navigator.vibrate(c===3?[6,40,10]:5)}catch(e){}})});
 var fa=$$('.fa');function open(a,scroll){fa.forEach(function(x){var on=x===a&&!x.classList.contains('on');x.classList.toggle('on',on);$('button',x).setAttribute('aria-expanded',on)});
  if(scroll&&a.classList.contains('on'))setTimeout(function(){var b=a.getBoundingClientRect();if(b.top<80||b.top>VH*.6)scrollBy({top:b.top-96,behavior:RM?'auto':'smooth'})},360)}
 fa.forEach(function(a){$('button',a).addEventListener('click',function(){open(a,true);if(a.classList.contains('on'))history.replaceState(null,'','#'+a.id)})});
 var h=location.hash.match(/^#faq-(\d)$/);if(h){var a=$('#faq-'+h[1]);if(a)setTimeout(function(){open(a,false);a.scrollIntoView()},300)}})();


/* ===== v6: every block rises with the scroll (scrubbed, eased with inertia) ===== */
(function(){if(RM)return;
 var T=[];$$('main section.s > .w > *, main section.s > .otr, main section.s > .vtr, main .nx .nx-c').forEach(function(el){
  if(el.matches('.stk,.pin')||el.querySelector('.sc,.stage'))return;
  el.classList.remove('rv');el.classList.add('in','scb');T.push({el:el,c:0,t:0,on:false})});
 /* children inside .hd rise one after another */
 $$('main .hd').forEach(function(h){$$(':scope>*',h).forEach(function(k,i){k.style.setProperty('--hd',i)})});
 T.forEach(function(o){new IntersectionObserver(function(es){o.on=es[0].isIntersecting;kick()},{rootMargin:'20% 0px 20% 0px'}).observe(o.el)});
 function target(o){var r=o.el.getBoundingClientRect();return CL((VH*1.02-r.top)/(VH*.32))}
 function apply(o){var v=o.c,e=1-Math.pow(1-v,3);o.el.style.transform=v>=.999?'':'translate3d(0,'+((1-e)*64).toFixed(1)+'px,0) scale('+(.965+.035*e).toFixed(4)+')';o.el.style.opacity=v>=.999?'':(.08+.92*e).toFixed(3)}
 T.forEach(function(o){o.t=o.c=target(o);apply(o)});
 var running=false;function loop(){var moving=false;for(var i=0;i<T.length;i++){var o=T[i];if(!o.on&&Math.abs(o.c-o.t)<.001)continue;if(o.on)o.t=target(o);var d=o.t-o.c;if(Math.abs(d)>.0015){o.c+=d*.12;moving=true}else o.c=o.t;apply(o)}if(moving)requestAnimationFrame(loop);else running=false}
 function kick(){if(!running){running=true;requestAnimationFrame(loop)}}
 addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick()})();


/* ===== v7: proof receipt prints as you scroll ===== */
(function(){var r=$('#rcp');if(!r)return;var cl=$('.rcp-clip',r),it=$$('.rcp-i li,.trk-g>div',r),cur=RM?1:0,tg=0,run=false;
 function set(v){cl.style.setProperty('--pp',v.toFixed(4));$('.rcp-p',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-z',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-t b',r).style.setProperty('--pp',CL((v-.85)/.15).toFixed(3));
  var H=cl.offsetHeight,cr=cl.getBoundingClientRect().top;it.forEach(function(li){var ot=li.getBoundingClientRect().top-cr,p=CL(((v*H)-ot-li.offsetHeight*.2)/(li.offsetHeight*.8));li.style.setProperty('--on',p.toFixed(3))})}
 if(RM){set(1);return}
 function tgt(){var b=r.getBoundingClientRect();return CL((VH*.9-b.top)/(b.height*.95))}
 function loop(){var d=tg-cur;if(Math.abs(d)>.001){cur+=d*.12;set(cur);requestAnimationFrame(loop)}else{cur=tg;set(cur);run=false}}
 job(r,function(){tg=tgt();if(!run){run=true;requestAnimationFrame(loop)}});set(0)})();

/* ===== footer groups ===== */
$$('footer .ga-col h4').forEach(function(h){h.setAttribute('aria-expanded','false');function t(){var c=h.parentNode,on=!c.classList.contains('open');c.classList.toggle('open',on);h.setAttribute('aria-expanded',on)}h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})});
/* v11: Why Rokkun grid lines drift with scroll */
(function(){var o=$('#rokkun');if(!o)return;job(o,function(rc){o.style.setProperty('--sp',pr(rc,1,0).toFixed(3))})})();

/* v10: dock steps aside over the footer */
(function(){var f=$('footer');if(!f)return;var de=document.documentElement,on=false;job(f,function(r){var v=r.top<VH-40;if(v!==on){on=v;de.classList.toggle('foot',v)}})})();
})();
