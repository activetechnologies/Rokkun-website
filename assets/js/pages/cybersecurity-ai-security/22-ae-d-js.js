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
    x.beginPath();x.moveTo(px+k.w/2,row.y+6);x.lineTo(px+k.w/2,row.y+16);x.strokeStyle='rgba(127,208,216,'+(.6*fade).toFixed(3)+')';x.lineWidth=1.2;x.stroke();
    x.beginPath();x.arc(px+k.w/2,row.y+18,2,0,6.3);x.fillStyle='rgba(242,200,148,'+(.9*fade).toFixed(3)+')';x.fill()}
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

/* ===== Cybersecurity and AI security · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
var TK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}

/* how attacks work now: pick a step; the line fills to it and the panel shows before / with AI / what we put in the way.
   A probe travels the line and is stopped at each step's gate (only while on screen) */
(function(){var r=$('#ak');if(!r)return;var D=JSON.parse(r.getAttribute('data-ak')),bs=$$('.ak-s',r),w=$('.ak-iw',r),fl=$('.ak-fl',r),pk=$('.ak-pk',r),cur=0,t=0;
 function put(k){var x=D[k];$('#akB').textContent=x.b;$('#akN').textContent=x.w;$('#akA').textContent=x.a;$('#akW').innerHTML=x.d.map(function(y){return '<li>'+TK+'<span>'+esc(y)+'</span></li>'}).join('')}
 function fit(){w.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,w.offsetHeight)}put(cur);w.style.minHeight=h+'px'}
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.classList.toggle('done',i<k);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#akp').setAttribute('aria-labelledby','akt'+k);fl.style.setProperty('--p',(k/(bs.length-1)).toFixed(3));
  if(k===cur)return;cur=k;if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw')},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);go(0);
 var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(RM||!pk)return;var on=false,raf=0,t0=0,nd=$$('.ak-nd',r);
 /* the probe starts left of the first gate, runs to a gate, is held there, fades; then tries the next gate */
 var seg=0,SEG=2600;
 function tick(ts){if(!on)return;if(!t0)t0=ts;var u=(ts-t0)/SEG;if(u>=1){t0=ts;u=0;seg=(seg+1)%bs.length}
  var g=seg/(bs.length-1),start=Math.max(0,g-.12),p=start+(g-start)*Math.min(1,u/.55);
  pk.style.left=(p*100)+'%';pk.style.opacity=u<.08?u/.08:u>.8?Math.max(0,(1-u)/.2):1;
  nd.forEach(function(n,i){n.classList.toggle('hit',i===seg&&u>.55&&u<.85)});raf=requestAnimationFrame(tick)}
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;t0=0;raf=requestAnimationFrame(tick)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.3}).observe(r);
})();

/* AI red teaming: pick an attack (selectable list with a sliding rail); the conversation follows. The switch shows the reply
   without and with guardrails; the first time the section is seen it flips to "with" once */
(function(){var r=$('#rt');if(!r)return;var D=JSON.parse(r.getAttribute('data-rt')),L=D.L,its=$$('.rt-i',r),bs=its.map(function(i){return $('button',i)}),
  sw=$$('.rt-sw button',r),w=$('.rt-iw',r),rl=$('.rt-rl>i',r),cur=0,t=0,touched=false;
 var FILE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.8h5.5L12.5 5v9.2H4Z"/><path d="M9.5 1.8V5h3"/></svg>';
 function put(k){var x=D.i[k];$('#rtS').textContent=x.s;$('#rtX').textContent=x.x;$('#rtG').textContent=x.g;$('#rtC').textContent=x.c;
  $('#rtA').innerHTML=(x.f?'<span class="rt-file">'+FILE+'<b>'+esc(L.file)+'</b><span>'+esc(L.hidden)+'</span></span>':'')+'<span class="rt-at">'+esc(x.a)+'</span>'}
 function rail(){var b=its[cur],top=b.offsetTop,h=b.offsetHeight;rl.style.setProperty('--t',top+'px');rl.style.setProperty('--h',h+'px')}
 var ta=0;function view(v,quiet){if(String(v)===r.getAttribute('data-v'))return;var a=$('.rt-a',r);if(!quiet&&!RM){a.classList.add('ty');clearTimeout(ta);ta=setTimeout(function(){a.classList.remove('ty')},520)}r.setAttribute('data-v',v);sw.forEach(function(b){var on=+b.getAttribute('data-v')===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')})}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();$('#rtp').setAttribute('aria-labelledby','rtt'+k);setTimeout(rail,20);
  if(k===cur)return;cur=k;view(0,true);if(RM){put(k);return}clearTimeout(t);w.classList.add('sw');t=setTimeout(function(){put(k);w.classList.remove('sw');setTimeout(rail,420)},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){touched=true;go(i)})});tabKeys(bs,function(k,f){touched=true;go(k,f)});
 sw.forEach(function(b){b.addEventListener('click',function(){touched=true;view(+b.getAttribute('data-v'))})});
 function fit(){var cv=$('#rtp');cv.style.minHeight='';var h=0,v=r.getAttribute('data-v');for(var i=0;i<D.i.length;i++){put(i);['0','1'].forEach(function(z){r.setAttribute('data-v',z);h=Math.max(h,cv.offsetHeight)})}r.setAttribute('data-v',v);put(cur);cv.style.minHeight=h+'px';var ol=$('.rt-l',r),base=1,ex=0;its.forEach(function(it){base+=it.querySelector('button').offsetHeight+1;ex=Math.max(ex,$('.rt-ib>div',it).scrollHeight)});ol.style.minHeight=(base+ex)+'px';rail()}
 go(0);var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 its.forEach(function(it){$('.rt-ib',it).addEventListener('transitionend',rail)});
 seen($('.rt-card',r),function(){if(RM)return;setTimeout(function(){if(!touched)view(1)},2600)},.5);
})();

/* AI governance and assurance: startups / enterprises switch; the trust score sample fills when seen */
(function(){var r=$('#tm');if(!r)return;var bs=$$('.tm-sw button',r),ps=$$('.tm-p',r);
 function go(k,focus){bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;ps[i].hidden=!on;ps[i].classList.toggle('on',on);if(on&&!RM){ps[i].classList.remove('in');void ps[i].offsetWidth;ps[i].classList.add('in')}});if(focus)bs[k].focus()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 if(RM)r.classList.add('in');else seen($('.tm-sm',r),function(){r.classList.add('in')},.4);
})();

/* exposure management: the funnel narrows when seen */
(function(){var r=$('#tw');if(!r)return;if(RM)r.classList.add('in');else seen($('.tw-sm',r),function(){r.classList.add('in')},.4)})();

/* closing band: this page's own pattern. Probes drift in from the left; a dashed boundary stops them (they flash amber and fade),
   while steady traffic flows on the protected side in brand colours */
(function(){var c=document.getElementById('sxC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,P=[],F=[],BX=.3;
 function seed(){P=[];F=[];var n=W<700?7:12;for(var i=0;i<n;i++)P.push({y:Math.random()*H,u:Math.random()*BX,sp:.00005+Math.random()*.00005,h:0});
  var m=Math.max(4,Math.floor(H/(W<700?48:40)));for(var j=0;j<m;j++)F.push({y:H*(j+.5)/m,u:Math.random(),sp:.00003+Math.random()*.00003})}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(16)}
 var last=0;
 function frame(t){var dt=Math.min(50,t-last||16);last=t;x.clearRect(0,0,W,H);var bx=BX*W;
  x.beginPath();x.moveTo(bx,0);x.lineTo(bx,H);x.strokeStyle='rgba(56,106,248,.22)';x.lineWidth=1.5;x.setLineDash([4,6]);x.stroke();x.setLineDash([]);
  F.forEach(function(f){f.u=(f.u+f.sp*dt)%1;var px=bx+12+f.u*(W-bx-12),len=W<700?22:34,a=Math.min(1,f.u*6,(1-f.u)*6)*.5;
   x.beginPath();x.moveTo(bx+12,f.y);x.lineTo(W,f.y);x.strokeStyle='rgba(23,44,80,.045)';x.lineWidth=1.5;x.stroke();
   var g=x.createLinearGradient(px-len,0,px,0);g.addColorStop(0,'rgba(127,208,216,0)');g.addColorStop(1,'rgba(56,106,248,'+a.toFixed(3)+')');
   x.beginPath();x.moveTo(Math.max(bx+12,px-len),f.y);x.lineTo(px,f.y);x.strokeStyle=g;x.lineWidth=2;x.lineCap='round';x.stroke()});
  P.forEach(function(p){if(p.h>0){p.h-=dt;var a=Math.max(0,p.h/700);x.beginPath();x.arc(bx,p.y,3+(1-a)*6,0,6.283);x.strokeStyle='rgba(232,176,75,'+(a*.7).toFixed(3)+')';x.lineWidth=1.5;x.stroke();
     if(p.h<=0){p.u=0;p.y=Math.random()*H}return}
   p.u+=p.sp*dt;var px=p.u*W;if(px>=bx){p.h=700;return}
   var a=Math.min(1,p.u/(BX*.25))*.55;x.beginPath();x.moveTo(px-14,p.y);x.lineTo(px,p.y);x.strokeStyle='rgba(23,44,80,'+(a*.6).toFixed(3)+')';x.lineWidth=1.5;x.setLineDash([2,3]);x.stroke();x.setLineDash([]);
   x.beginPath();x.arc(px,p.y,2,0,6.283);x.fillStyle='rgba(232,176,75,'+a.toFixed(3)+')';x.fill()})}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;last=0;raf=requestAnimationFrame(loop)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.3}).observe(c);
})();

})();

/* Technologies section, shared component (20 Dec 2026). Desktop. */
/* 4b · technologies filter: a radio group (click, arrow keys) that marks open source or commercial tools */
(function(){var t=document.getElementById('tch');if(!t)return;var bs=[].slice.call(t.querySelectorAll('.tch-f button'));
function set(i,f){bs.forEach(function(b,j){var on=j===i;b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});t.setAttribute('data-f',bs[i].getAttribute('data-f'));if(f)bs[i].focus()}
bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)});b.addEventListener('keydown',function(e){var k=e.key,n=null;
if(k==='ArrowRight'||k==='ArrowDown')n=(i+1)%bs.length;else if(k==='ArrowLeft'||k==='ArrowUp')n=(i-1+bs.length)%bs.length;else if(k==='Home')n=0;else if(k==='End')n=bs.length-1;
if(n!==null){e.preventDefault();set(n,true)}})})})();
/* technologies round 3: sliding filter pill, area index that follows the scroll, chips that fade in per area */
(function(){var t=document.getElementById('tch');if(!t)return;var RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var f=t.querySelector('.tch-f'),fi=t.querySelector('.tch-fi'),bs=[].slice.call(f.querySelectorAll('button'));
 function pill(){var b=f.querySelector('button[aria-checked=true]');if(!b)return;fi.style.width=b.offsetWidth+'px';fi.style.transform='translateX('+(b.offsetLeft-4)+'px)'}
 new MutationObserver(pill).observe(t,{attributes:true,attributeFilter:['data-f']});addEventListener('resize',pill);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pill);pill();
 var rows=[].slice.call(t.querySelectorAll('.tch-r'));
 if(!RMq&&'IntersectionObserver' in window){t.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
  rows.forEach(function(r){if(r.getBoundingClientRect().top<innerHeight)r.classList.add('in');else io.observe(r)})}
 var ix=t.querySelector('.tch-ix'),rl=t.querySelector('.tch-rl'),as=[].slice.call(ix.querySelectorAll('a')),cur=-1;
 function mark(k){if(k===cur)return;cur=k;as.forEach(function(a,i){a.classList.toggle('on',i===k);if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  var a=as[k];rl.style.height=a.offsetHeight+'px';rl.style.transform='translateY('+a.offsetTop+'px)'}
 var lock=0;function spy(){if(Date.now()<lock)return;var y=200,k=0;rows.forEach(function(r,i){if(r.getBoundingClientRect().top<y)k=i});var L=rows.length-1;if(k<L&&rows[L].getBoundingClientRect().bottom<innerHeight-40)k=L;mark(k)}
 var tk=0;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;spy()})}},{passive:true});spy();
 as.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();var r=rows[i];var y=r.getBoundingClientRect().top+scrollY-168;lock=Date.now()+1200;scrollTo({top:y,behavior:RMq?'auto':'smooth'});mark(i)})});
})();
