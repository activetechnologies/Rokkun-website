/* ===== AI engineering (For tech startups) · desktop page parts (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.2}).observe(el)}
/* arrow keys move between the buttons of a group (tabs and radios) */
function arrows(btns,pick){btns.forEach(function(b,i){b.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];var j=null;
 if(d)j=(i+d+btns.length)%btns.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=btns.length-1;if(j===null)return;e.preventDefault();pick(j,true);btns[j].focus()})})}

/* figures count up as they enter */
(function(){$$('[data-dtc]').forEach(function(el){var t=+el.dataset.dtc;if(!t||RM)return;el.textContent='0';var done=false;
 onScreen(el,function(){if(done)return;done=true;var t0=performance.now();(function f(n){var u=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-u,3);el.textContent=Math.round(t*e);if(u<1)requestAnimationFrame(f)})(t0)})})})();

/* ---------- hero: prototype versus release candidate, alternating until the visitor picks one ---------- */
(function(){var h=$('#aeh');if(!h)return;var bs=$$('.aeh-seg button',h),vs=$$('.aeh-v',h),st=$('.aeh-st',h),S=JSON.parse(st.dataset.s),cur=1,t=null,user=false,hover=false;
 function set(k,anim){cur=k;h.dataset.m=k;bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false');b.tabIndex=i===k?0:-1});
  vs.forEach(function(v,i){var tx=JSON.parse(v.dataset.v)[k],ok=JSON.parse(v.dataset.ok)[k],sp=v.querySelector('span');
   function put(){sp.textContent=tx;v.classList.toggle('ok',ok);v.classList.toggle('no',!ok);v.classList.remove('sw')}
   if(anim&&!RM){v.classList.add('sw');setTimeout(put,160+i*70)}else put()});
  function ps(){st.querySelector('span').textContent=S[k];st.classList.toggle('ok',k===1)}
  if(anim&&!RM)setTimeout(ps,160+vs.length*70);else ps()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){user=true;clearInterval(t);set(i,true)})});
 arrows(bs,function(j){user=true;clearInterval(t);set(j,true)});
 h.addEventListener('mouseenter',function(){hover=true});h.addEventListener('mouseleave',function(){hover=false});
 set(0,false);
 if(!RM)onScreen(h,function(){clearInterval(t);if(!user){setTimeout(function(){if(!user)set(1,true)},900);t=setInterval(function(){if(!user&&!hover)set(cur?0:1,true)},4200)}},function(){clearInterval(t)});
 else set(1,false);
})();

/* ---------- problem cards: 'Where we start' opens the matching What we do card ---------- */
$$('a.mfit[data-ok]').forEach(function(a){a.addEventListener('click',function(){var k=+a.dataset.ok,c=$('#offer-'+(k+1));if(!c)return;
 setTimeout(function(){c.classList.add('ae-hl');setTimeout(function(){c.classList.remove('ae-hl')},1600)},500)})});

/* ---------- AI capabilities: the picked cell opens its detail strip under its own row ---------- */
(function(){var g=$('#acp');if(!g)return;var D=JSON.parse(g.dataset.caps),cs=$$('.cp-c',g),d=$('#cpd'),cur=0;
 function cols(){return getComputedStyle(g).gridTemplateColumns.split(' ').length}
 function place(){var n=cols();cs.forEach(function(c,i){c.style.order=Math.floor(i/n)*10+(i%n)});d.style.order=Math.floor(cur/n)*10+9}
 function fill(k){var x=D[k];$('#cpdN').textContent=x.n;$('#cpdB').textContent=x.b;$('#cpdF').textContent=x.f;$('#cpdK').textContent=x.t;var ul=$('#cpdM');[].slice.call(ul.querySelectorAll('li')).forEach(function(li,i){li.querySelector('em').textContent=x.m[i][0];li.querySelector('.cpm8-x').textContent=x.m[i][1]});
  var tl=$('#cpdT');tl.textContent='';x.tools.forEach(function(s){var i=document.createElement('i');i.textContent=s;tl.appendChild(i)});d.setAttribute('aria-labelledby','cpc'+k)}
 /* smooth switching: same row = the panel eases to its new height while the content swaps;
    new row = the panel folds shut, moves under the chosen row and unfolds. The chosen cell is held still on screen. */
 var inr=$('.cpd-in',d),busy=0,tm=[];
 function T(f,ms){tm.push(setTimeout(f,ms))}
 function clr(){tm.forEach(clearTimeout);tm=[]}
 function hold(c,t0,ms){var end=performance.now()+ms;(function f(){var dy=c.getBoundingClientRect().top-t0;if(Math.abs(dy)>.5){window.scrollTo({top:scrollY+dy,behavior:'instant'})}if(performance.now()<end)requestAnimationFrame(f)})()}
 function open(){d.style.height=inr.offsetHeight+'px';d.classList.remove('sw');T(function(){d.style.height='';busy=0},420)}
 function set(k){if(k===cur)return;var n=cols(),same=Math.floor(k/n)===Math.floor(cur/n),c=cs[k];cur=k;
  cs.forEach(function(x,i){x.classList.toggle('on',i===k);x.setAttribute('aria-expanded',i===k?'true':'false')});
  if(RM){fill(k);place();return}
  clr();d.style.height=d.offsetHeight+'px';void d.offsetHeight;d.classList.add('sw');
  if(same){T(function(){fill(k);place();d.classList.remove('fold');open()},150);return}
  d.classList.add('fold');var t0=c.getBoundingClientRect().top;
  T(function(){d.style.height='0px';hold(c,t0,380)},60);
  T(function(){fill(k);place();hold(c,t0,60);d.classList.remove('fold');void d.offsetHeight;open()},440)}
 cs.forEach(function(c,i){c.addEventListener('click',function(){set(i)})});
 arrows(cs,function(j){set(j)});
 place();addEventListener('resize',place);
})();

/* ---------- one feature: timeline scrubber (click, arrow keys, prev / next) ---------- */


/* ---------- before release: pick an input, the console replays in reading order ---------- */
(function(){var e=$('#aev');if(!e)return;var bs=$$('.ev-p button',e),cs=$$('.evc',e),body=$('.ev-body',e),cur=0;
 function set(k){var h0=body.offsetHeight;cur=k;bs.forEach(function(b,i){b.setAttribute('aria-checked',i===k?'true':'false');b.tabIndex=i===k?0:-1});
  cs.forEach(function(c,i){c.hidden=i!==k;c.classList.toggle('on',i===k);c.classList.remove('play')});
  if(!RM){void cs[k].offsetWidth;cs[k].classList.add('play');var h1=body.offsetHeight;body.style.height=h0+'px';void body.offsetWidth;body.style.height=h1+'px';setTimeout(function(){body.style.height=''},420)}}
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});
 arrows(bs,function(j){set(j)});
 var played=false;if(!RM)onScreen(e,function(){if(played)return;played=true;cs[cur].classList.remove('play');void cs[cur].offsetWidth;cs[cur].classList.add('play')});
})();

/* ---------- what we do samples: each plays when its card is on screen ---------- */
(function(){
 function play(root,sel,step,done){var li=$$(sel,root);var i=0;li.forEach(function(x){x.classList.remove('on')});
  (function n(){if(i<li.length){li[i].classList.add('on');step&&step(li[i],i+1,li.length);i++;setTimeout(n,RM?0:480)}else done&&done()})()}
 function run(el){if(!el||el.dataset.p==='1')return;el.dataset.p='1';var hd=el.querySelector('.dv-h b');
  var A=hd.dataset.a,B=hd.dataset.b;hd.textContent=A;
  if(el.classList.contains('ae1'))play(el,'.ae1-l li',null,function(){hd.textContent=B});
  if(el.classList.contains('ae2'))play(el,'.ae2-l li',null,function(){hd.textContent=B});
  if(el.classList.contains('ae3')){var bs=$$('.ae3-l b',el);bs.forEach(function(b){b.textContent=b.dataset.a});
   setTimeout(function(){hd.textContent=B;play(el,'.ae3-l li',function(li){var b=li.querySelector('b');b.textContent=b.dataset.b})},RM?0:900)}
  setTimeout(function(){el.dataset.p=''},8000)}
 function scan(){$$('.ae1,.ae2,.ae3').forEach(function(el){var r=el.getBoundingClientRect();if(r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&getComputedStyle(el).visibility!=='hidden')run(el)})}
 addEventListener('scroll',scan,{passive:true});setInterval(scan,1500);scan();
})();

/* ---------- closing band: a stream of tokens; every so often a cited token lights up and links back to its source ---------- */
(function(){var c=$('#aecC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,rows=[];
 function seed(){rows=[];var gap=26,n=Math.ceil(H/gap)+1;for(var r=0;r<n;r++){var y=r*gap+8,toks=[],px=-Math.random()*200;
  while(px<W+300){var w=10+Math.random()*46;toks.push({x:px,w:w,c:Math.random()<.06});px+=w+8+Math.random()*10}
  rows.push({y:y,s:(r%2?.18:.12)+Math.random()*.08,t:toks})}}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(0)}
 function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
 function frame(t){x.clearRect(0,0,W,H);var cx=W/2;
  rows.forEach(function(row){var off=(t*row.s/16)%(W+300);row.t.forEach(function(k){var px=((k.x+off)%(W+300))-150,fade=Math.min(1,Math.abs(px+k.w/2-cx)/(W*.32));
   rr(px,row.y,k.w,6,3);
   if(k.c){x.fillStyle='rgba(56,106,248,'+(.55*fade).toFixed(3)+')';x.fill();
    x.beginPath();x.moveTo(px+k.w/2,row.y+6);x.lineTo(px+k.w/2,row.y+16);x.strokeStyle='rgba(127,166,251,'+(.6*fade).toFixed(3)+')';x.lineWidth=1.2;x.stroke();
    x.beginPath();x.arc(px+k.w/2,row.y+18,2,0,6.3);x.fillStyle='rgba(255,196,77,'+(.9*fade).toFixed(3)+')';x.fill()}
   else{x.fillStyle='rgba(23,44,80,'+(.07*fade).toFixed(3)+')';x.fill()}})})}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)onScreen(c,function(){if(!on){on=true;raf=requestAnimationFrame(loop)}},function(){on=false;cancelAnimationFrame(raf)});
})();
})();




/* How we work swimlane: hovering or focusing any cell lights up that step's whole column */
(function(){var g=document.getElementById('swl');if(!g)return;var cs=[].slice.call(g.querySelectorAll('[data-k]'));
cs.forEach(function(c){c.addEventListener('mouseenter',function(){g.setAttribute('data-h',c.getAttribute('data-k'))})});
g.addEventListener('mouseleave',function(){g.removeAttribute('data-h')})})();


/* case studies v2: tabs pick the featured story */
(function(){var w=document.getElementById('csv');if(!w)return;var ts=[].slice.call(w.querySelectorAll('.csv-t')),ps=[].slice.call(w.querySelectorAll('.csv-p'));
 function go(k,f){ts.forEach(function(t,i){var on=i===k;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
  ps.forEach(function(p,i){var on=i===k;if(on){p.hidden=false;requestAnimationFrame(function(){p.classList.add('on')})}else{p.classList.remove('on');p.hidden=true}});if(f)ts[k].focus()}
 ts.forEach(function(t,i){t.addEventListener('click',function(){go(i)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();go((i+n+ts.length)%ts.length,1)}})});
})();
/* case studies: the stories play in turn while on screen (8s each); hover pauses; a click or key stops it */
(function(){var w=document.getElementById('csv');if(!w||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var ts=[].slice.call(w.querySelectorAll('.csv-t')),stop=false,vis=false;
 function cur(){for(var i=0;i<ts.length;i++)if(ts[i].classList.contains('on'))return i;return 0}
 function restart(t){var p=t.querySelector('.csv-pg');p.style.animation='none';void p.offsetWidth;p.style.animation=''}
 ts.forEach(function(t){var p=t.querySelector('.csv-pg');
  p.addEventListener('animationend',function(){if(stop||!t.classList.contains('on'))return;var n=ts[(cur()+1)%ts.length];n.click();stop=false;w.classList.add('play');restart(n)});
  t.addEventListener('click',function(e){if(e.isTrusted){stop=true;w.classList.remove('play')}});
  t.addEventListener('keydown',function(){stop=true;w.classList.remove('play')})});
 w.addEventListener('mouseenter',function(){w.classList.add('hold')});w.addEventListener('mouseleave',function(){w.classList.remove('hold')});
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!stop){if(!w.classList.contains('play')){w.classList.add('play');restart(ts[cur()])}}else if(!vis){w.classList.add('hold')}if(vis)w.classList.remove('hold')},{threshold:.4}).observe(w.querySelector('.csv-st'));
})();

/* ===== How we work · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
function view(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():off()})},{threshold:th||.25}).observe(el)}
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}
var TK='<i class="hw-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg></i>';
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}

/* Rokkun MOVE: pick a letter; gates before it show as passed, the panel refills */
(function(){var r=$('#mvx');if(!r)return;var D=JSON.parse(r.getAttribute('data-mv')),ST=r.getAttribute('data-st'),bs=$$('.mvx-t',r),gs=$$('.mvx-g',r),p=$('#mvp'),cur=0,t=0;
 function put(k){var x=D[k];$('#mvQ').textContent=x.q;$('#mvT').textContent=x.t;$('#mvW').textContent=x.w;$('#mvD').textContent=x.d;$('#mvGT').textContent=x.gt;$('#mvGL').textContent=x.gl;
  var s=$('#mvS');s.href=x.r;$('span',s).textContent=ST+': '+x.s;$('#mvG').innerHTML=x.g.map(function(g){return '<li>'+TK+'<span>'+esc(g)+'</span></li>'}).join('')}
 function gates(k){gs.forEach(function(g,i){g.classList.toggle('done',i<k)})}
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  if(focus)bs[k].focus();p.setAttribute('aria-labelledby','mvt'+k);gates(k);if(k===cur)return;cur=k;
  if(RM){put(k);return}clearTimeout(t);p.classList.add('sw');t=setTimeout(function(){put(k);void p.offsetWidth;p.classList.remove('sw')},200)}
 function fit(){p.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,p.offsetHeight)}put(cur);p.style.minHeight=h+'px'}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
})();

/* ways to work with us: three answers pick where most clients start */
(function(){var r=$('#wyx');if(!r)return;var segs=$$('.wyx-seg',r),cs=$$('.wyx-c',r),A=[0,0,0],cur='disc';
 function pick(){if(A[0]===0)return 'disc';if(A[2]===1)return 'team';return A[1]===0?'proj':'tm'}
 function show(){var k=pick();cs.forEach(function(c){var on=c.dataset.k===k,tg=$('.wyx-tag',c);c.classList.toggle('on',on);tg.textContent=on?tg.dataset.a:tg.dataset.b;
  if(on&&k!==cur&&!RM){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});cur=k}
 segs.forEach(function(s){var q=+s.dataset.q,bs=$$('button',s);
  function set(v,focus){A[q]=v;bs.forEach(function(b,i){var on=i===v;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});if(focus)bs[v].focus();show()}
  bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)});b.addEventListener('keydown',function(e){if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].indexOf(e.key)<0)return;e.preventDefault();set(i?0:1,true)})})});
 show();
})();

/* the rhythm: pick a meeting; its slots in the calendar light up, the rest step back */
(function(){var r=$('#rhx');if(!r)return;var D=JSON.parse(r.getAttribute('data-rh')),its=$$('.rhx-i',r),bs=its.map(function(i){return $('button',i)}),card=$('#rhp'),rl=$('.rhx-rl>i',r),wt=$('.rhx-wt',r),cur=0,t=0;
 function rail(){var it=its[cur];rl.style.setProperty('--t',it.offsetTop+'px');rl.style.setProperty('--h',it.offsetHeight+'px')}
 function light(k){var m=D[k].m;card.setAttribute('data-on',m);if(RM)return;$$('.rhx-pl[data-m="'+m+'"]',card).forEach(function(p,j){p.style.setProperty('--d',j);p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit')})}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();card.setAttribute('aria-labelledby','rht'+k);if(k===cur)return;cur=k;light(k);
  var x=D[k];if(RM){$('#rhW').textContent=x.w;$('#rhT').textContent=x.t;rail();return}
  clearTimeout(t);wt.classList.add('sw');t=setTimeout(function(){$('#rhW').textContent=x.w;$('#rhT').textContent=x.t;wt.classList.remove('sw')},200);
  setTimeout(rail,30);setTimeout(rail,420)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 addEventListener('resize',rail);if(document.fonts)document.fonts.ready.then(rail);rail();setTimeout(rail,500);
 seen(card,function(){light(cur)},.4);
 /* the list has room for its longest open row and the card for its longest answer, so nothing below moves */
 function fit(){var l=$('.rhx-l',r),W=$('#rhW'),T=$('#rhT'),was=[W.textContent,T.textContent],h=0,dd=0,shut=0;wt.style.minHeight='';
  D.forEach(function(x){W.textContent=x.w;T.textContent=x.t;h=Math.max(h,wt.offsetHeight)});W.textContent=was[0];T.textContent=was[1];wt.style.minHeight=h+'px';
  its.forEach(function(it,i){shut+=bs[i].offsetHeight+1;dd=Math.max(dd,$('.rhx-dd>p',it).scrollHeight+(i===cur?0:18))});l.style.minHeight=shut+1+dd+'px'}
 var fz=0;addEventListener('resize',function(){clearTimeout(fz);fz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
})();

/* who you work with: lines between each pair; the picked pair's line carries two packets, one each way */
(function(){var r=$('#ppx');if(!r)return;var PA=JSON.parse(r.getAttribute('data-pp')),P=PA.ent,map=$('.ppx-map',r),sv=$('#ppL'),ys=$$('.ppx-r.y',r),us=$$('.ppx-r.u',r),cap=$('.ppx-cap',r),cur=0,paths=[],dots=[],raf=0,on=false,t0=0,t=0;
 var NS='http://www.w3.org/2000/svg';
 function draw(){var m=map.getBoundingClientRect();sv.innerHTML='<defs><linearGradient id="ppG" gradientUnits="userSpaceOnUse" x1="0" x2="'+m.width+'"><stop offset="0" stop-color="#143DB2"/><stop offset="1" stop-color="#386AF8"/></linearGradient></defs>';paths=[];
  ys.forEach(function(y,i){var a=y.getBoundingClientRect(),b=us[i].getBoundingClientRect(),x1=a.right-m.left,y1=a.top+a.height/2-m.top,x2=b.left-m.left,y2=b.top+b.height/2-m.top,mx=(x1+x2)/2;
   var p=document.createElementNS(NS,'path');p.setAttribute('d','M'+x1+' '+y1+' C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2);if(i===cur)p.setAttribute('class','on');sv.appendChild(p);paths.push(p)});
  dots=[0,1].map(function(){var c=document.createElementNS(NS,'circle');c.setAttribute('r','4');c.style.opacity=RM?0:1;sv.appendChild(c);return c});place(0)}
 function place(ph){var p=paths[cur];if(!p||RM)return;var L=p.getTotalLength(),e=function(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};
  var a=p.getPointAtLength(L*e(ph)),b=p.getPointAtLength(L*e(1-ph));dots[0].setAttribute('cx',a.x);dots[0].setAttribute('cy',a.y);dots[1].setAttribute('cx',b.x);dots[1].setAttribute('cy',b.y);dots[1].style.fill='#7FA6FB'}
 function loop(ts){if(!on)return;if(!t0)t0=ts;place(((ts-t0)/2200)%1);raf=requestAnimationFrame(loop)}
 function go(k){if(k===cur)return;cur=k;[ys,us].forEach(function(L){L.forEach(function(b,i){var o=i===k;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o?'true':'false')})});
  paths.forEach(function(p,i){p.setAttribute('class',i===k?'on':'')});t0=0;
  if(RM){$('#ppC').textContent=P[k][2];return}clearTimeout(t);cap.classList.add('sw');t=setTimeout(function(){$('#ppC').textContent=P[k][2];cap.classList.remove('sw')},200)}
 [ys,us].forEach(function(L){L.forEach(function(b,i){b.addEventListener('click',function(){go(i)});b.addEventListener('mouseenter',function(){go(i)});b.addEventListener('focus',function(){go(i)})})});
 ys[0].classList.add('on');us[0].classList.add('on');
 $$('.ppx-aud button',r).forEach(function(b){b.addEventListener('click',function(){if(b.getAttribute('aria-checked')==='true')return;
  $$('.ppx-aud button',r).forEach(function(x){x.setAttribute('aria-checked',x===b?'true':'false')});P=PA[b.dataset.a];
  ys.forEach(function(y,i){$('b',y).textContent=P[i][0]});us.forEach(function(u,i){$('b',u).textContent=P[i][1]});
  var k=cur;cur=-1;go(0);if(k===0)$('#ppC').textContent=P[0][2];draw()})});
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(draw,120)});if(document.fonts)document.fonts.ready.then(draw);draw();
 /* the line under the map keeps the height of the longest one */
 function fit(){var C=$('#ppC'),was=C.textContent,h=0;cap.style.minHeight='';Object.keys(PA).forEach(function(a){PA[a].forEach(function(x){C.textContent=x[2];h=Math.max(h,cap.offsetHeight)})});C.textContent=was;cap.style.minHeight=h+'px'}
 var fz=0;addEventListener('resize',function(){clearTimeout(fz);fz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(!RM)view(r,function(){if(!on){on=true;raf=requestAnimationFrame(loop)}},function(){on=false;cancelAnimationFrame(raf)});
})();

/* every change, checked: one change moves along the checks; every third run a test fails and it goes back to review */
(function(){var r=$('#ckx');if(!r)return;var D=JSON.parse(r.getAttribute('data-ck')),ss=$$('.ckx-s',r),bs=ss.map(function(s){return $('button',s)}),F=$('#ckF'),S=$('#ckS'),X=$('#ckX'),N=D.length,
  at=-1,run=0,user=-1,tm=0,on=false,fail=false,L={ok:S.textContent};
 var LB={pass:'Passed',back:'Sent back',live:'Live',run:'Checking'};
 function detail(k){$('#ckN').textContent=(k<9?'0':'')+(k+1);$('#ckT').textContent=D[k][0];$('#ckD').textContent=D[k][1];$('#ckW').textContent=D[k][2];ss.forEach(function(s,i){s.classList.toggle('sel',i===k);bs[i].setAttribute('aria-pressed',i===k?'true':'false')})}
 function fill(k){F.style.setProperty('--p',(Math.max(0,k)/(N-1)*100)+'%')}
 function status(c,t){S.className='ckx-stt '+c;S.textContent=t}
 function reset(){ss.forEach(function(s){s.classList.remove('ok','no','at')});at=-1;fill(0);X.hidden=true;status('','Checking')}
 function step(){if(!on)return;
  if(at>=N-1){status('live',LB.live);tm=setTimeout(function(){run++;reset();tm=setTimeout(step,900)},2600);return}
  at++;ss.forEach(function(s,i){s.classList.toggle('at',i===at)});fill(at);if(user<0)detail(at);
  var willFail=(run%3===2)&&at===3&&!fail;
  tm=setTimeout(function(){if(willFail){fail=true;ss[at].classList.add('no');ss[at].classList.remove('at');X.hidden=false;status('no',LB.back);
    tm=setTimeout(function(){ss[2].classList.remove('ok');ss[3].classList.remove('no');at=1;fill(2);tm=setTimeout(step,500)},1600);return}
   if(at===3)X.hidden=true;ss[at].classList.add('ok');ss[at].classList.remove('at');if(at===N-1){fail=false}status('ok',LB.pass);tm=setTimeout(step,500)},900)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){user=i;detail(i)})});
 detail(0);
 /* the text beside the checks keeps the height of the longest one */
 function fit(){var d=$('.ckx-dt',r),k=Math.max(0,user<0?at:user),h=0;d.style.minHeight='';for(var i=0;i<N;i++){detail(i);h=Math.max(h,d.offsetHeight)}detail(k);d.style.minHeight=h+'px'}
 var fz=0;addEventListener('resize',function(){clearTimeout(fz);fz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(RM){ss.forEach(function(s){s.classList.add('ok')});fill(N-1);status('live',LB.live);return}
 reset();
 view(r,function(){if(!on){on=true;tm=setTimeout(step,600)}},function(){on=false;clearTimeout(tm)},.35);
})();

/* what you own: the knowledge line draws in, the handover moments arrive along it; pick one to read it */
(function(){var r=$('#owx');if(!r)return;var D=JSON.parse(r.getAttribute('data-ow')),ms=$$('.owx-m',r),dt=$('.owx-dt',r),p=$('#owP'),cur=0,t=0;
 try{p.setAttribute('pathLength','1')}catch(e){}
 if(!RM){r.classList.add('pre');seen(r,function(){requestAnimationFrame(function(){r.classList.remove('pre')})},.35)}
 function put(k){$('#owW').textContent=D[k][0];$('#owN').textContent=D[k][2];$('#owD').textContent=D[k][3]}
 function go(k){ms.forEach(function(m,i){var on=i===k;m.classList.toggle('on',on);$('button',m).setAttribute('aria-pressed',on?'true':'false')});if(k===cur)return;cur=k;
  if(RM){put(k);return}clearTimeout(t);dt.classList.add('sw');t=setTimeout(function(){put(k);dt.classList.remove('sw')},200)}
 ms.forEach(function(m,i){var b=$('button',m);b.addEventListener('click',function(){go(i)});b.addEventListener('mouseenter',function(){go(i)});b.addEventListener('focus',function(){go(i)})});
 ms[0].classList.add('on');
 function fit(){dt.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,dt.offsetHeight)}put(cur);dt.style.minHeight=h+'px'}
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
})();

/* closing band: this page's own pattern. Four working weeks laid out as a field of day cells; days fill in turn,
   demo days land in Rokkun blue with a short gradient outline, and the field resets at the end of each cycle */
window.HW_CLOSE=function(c){if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,C=[],last=0,acc=0,n=0;
 function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
 function seed(){C=[];var s=W<700?24:30,cols=Math.ceil(W/s)+1,rows=Math.ceil(H/s)+1;
  for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){var d=j%7;if(d>4)continue;C.push({x:i*s+s/2,y:j*s+s/2,o:i*5+d,demo:d===3,f:0,g:0})}
  C.sort(function(a,b){return a.o-b.o})}
 function size(){var b=c.getBoundingClientRect();W=b.width;H=b.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();n=RM?C.length:Math.floor(C.length*.35);C.forEach(function(k,i){if(i<n)k.f=1});draw()}
 function draw(){x.clearRect(0,0,W,H);C.forEach(function(k){var s=9;rr(k.x-s/2,k.y-s/2,s,s,2.5);
   if(k.f>0){x.fillStyle=k.demo?'rgba(56,106,248,'+(.42*k.f).toFixed(3)+')':'rgba(127,166,251,'+(.16*k.f).toFixed(3)+')';x.fill()}
   x.strokeStyle='rgba(23,44,80,.07)';x.lineWidth=1;x.stroke();
   if(k.g>0){var gg=x.createLinearGradient(k.x-s,0,k.x+s,0);gg.addColorStop(0,'#143DB2');gg.addColorStop(1,'#386AF8');rr(k.x-s/2-2.5,k.y-s/2-2.5,s+5,s+5,4);x.globalAlpha=k.g;x.strokeStyle=gg;x.lineWidth=1.5;x.stroke();x.globalAlpha=1}})}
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

/* ways to work: positioning map; pick a model to show its panel; a dashed path joins the four points */
(()=>{const w=document.getElementById('wmp');if(!w)return;const nd=[...w.querySelectorAll('.wmp-nd')],ps=[...w.querySelectorAll('.wmp-p')],sv=w.querySelector('.wmp-ln'),pl=w.querySelector('.wmp-plot');
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=0;
 function draw(){const r=pl.getBoundingClientRect();sv.setAttribute('viewBox','0 0 '+r.width+' '+r.height);
  const pts=nd.map(b=>{const i=b.querySelector('i').getBoundingClientRect();return [i.left+i.width/2-r.left,i.top+i.height/2-r.top]});
  let d='M'+pts[0][0]+' '+pts[0][1];for(let k=1;k<pts.length;k++){const a=pts[k-1],c=pts[k],mx=(a[0]+c[0])/2;d+=' C'+mx+' '+a[1]+' '+mx+' '+c[1]+' '+c[0]+' '+c[1]}
  sv.innerHTML='<defs><linearGradient id="wmG" gradientUnits="userSpaceOnUse" x1="0" x2="'+r.width+'"><stop offset="0" stop-color="#143DB2"/><stop offset="1" stop-color="#386AF8"/></linearGradient></defs><path d="'+d+'"/>'}
 function go(k,f){if(k===cur){if(f)nd[k].focus();return}nd.forEach((b,i)=>{const o=i===k;b.classList.toggle('on',o);b.setAttribute('aria-selected',o?'true':'false');b.tabIndex=o?0:-1});
  ps.forEach((p,i)=>{p.hidden=i!==k;if(i===k&&!RM)p.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})});cur=k;if(f)nd[k].focus()}
 nd.forEach((b,i)=>{b.addEventListener('click',()=>go(i));b.addEventListener('keydown',e=>{const n=nd.length;
  if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();go((cur+1)%n,1)}else if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();go((cur+n-1)%n,1)}else if(e.key==='Home'){e.preventDefault();go(0,1)}else if(e.key==='End'){e.preventDefault();go(n-1,1)}})});
 let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(draw,120)});if(document.fonts)document.fonts.ready.then(draw);draw();setTimeout(draw,800)})();

/* 22 Dec: Ways to work track fills with the brand gradient once the comparison is in view */
(function(){var o=document.getElementById('wcx');if(!o)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){o.classList.add('in');return}new IntersectionObserver(function(e,ob){if(e[0].isIntersecting){o.classList.add('in');ob.disconnect()}},{threshold:.3}).observe(o)})();
