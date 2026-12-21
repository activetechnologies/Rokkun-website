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

/* ===== Product and software engineering · desktop behaviour for this page's own blocks (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.3}).observe(el)}

/* what we build: pick a part; its layer lights up and the detail panel at the foot of the frame follows.
   The panel keeps the height of its tallest part, so nothing below jumps. Arrow keys move across every part. */
(function(){var m=$('#pm');if(!m)return;var D=JSON.parse(m.dataset.pm),bs=$$('.psd-n',m),ls=$$('.psd-r',m),d=$('#pmd'),w=$('.pm-dw',d),cur=0,t=0;
 var sd=$('.psd',m),sv=$('.psd-ln',m),u=$('.psd-u',m),NS='http://www.w3.org/2000/svg',lanes=[],run=false,raf=0,tmr=0,n=0;
 function put(k){var x=D[k];$('#pmL').textContent=x.l;$('#pmN').textContent=x.n;$('#pmB').textContent=x.b;$('#pmA').textContent=x.a;
  var lk=$('#pmK');if(x.h){lk.hidden=false;lk.querySelector('a').setAttribute('href',x.h);lk.querySelector('a span').textContent=x.t}else lk.hidden=true}
 function box(el){var a=el.getBoundingClientRect(),o=sd.getBoundingClientRect();return {x:a.left-o.left,y:a.top-o.top,w:a.width,h:a.height,cx:a.left-o.left+a.width/2}}
 /* lines: the users pill fans out to the three front-end parts, then three lanes drop through logic and data; a dashed line marks ship-and-run under them */
 function draw(){while(sv.firstChild)sv.removeChild(sv.firstChild);lanes=[];var U=box(u),R=[0,1,2].map(function(l){return bs.filter(function(b){return +b.dataset.l===l}).map(box)});
  for(var c=0;c<3;c++){var a=R[0][c],sy=U.y+U.h,ty=a.y,mid=(sy+ty)/2;
   var p1='M'+U.cx+' '+sy+' C'+U.cx+' '+mid+' '+a.cx+' '+mid+' '+a.cx+' '+ty;
   var p2='M'+a.cx+' '+(a.y+a.h)+' L'+a.cx+' '+(R[2][c].y);
   [p1,p2].forEach(function(p){var e=document.createElementNS(NS,'path');e.setAttribute('d',p);sv.appendChild(e)});
   var all=document.createElementNS(NS,'path');all.setAttribute('d',p1+' L'+R[2][c].cx+' '+(R[2][c].y+R[2][c].h/2));lanes.push(all)}
  var B=box($('.psd-base',m)),r2=R[2];
  for(var c2=0;c2<3;c2++){var e=document.createElementNS(NS,'path');e.setAttribute('class','lp');e.setAttribute('d','M'+r2[c2].cx+' '+(r2[c2].y+r2[c2].h)+' L'+r2[c2].cx+' '+B.y);sv.appendChild(e)}}
 function flash(b){b.classList.add('hit');setTimeout(function(){b.classList.remove('hit')},400)}
 function packet(){if(!run||!lanes.length)return;var c=n%3===0?1:Math.floor(Math.random()*3),L=lanes[c],len=L.getTotalLength(),dot=document.createElementNS(NS,'circle');n++;
  dot.setAttribute('r','4.5');if(n%4===0)dot.setAttribute('class','tr');sv.appendChild(dot);
  var col=bs.filter(function(b){return +b.dataset.c===c&&+b.dataset.l<3}),ys=col.map(function(b){var q=box(b);return q.y}),hit=[0,0,0],t0=performance.now(),dur=2600;
  (function step(now){var k=Math.min(1,(now-t0)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,p=L.getPointAtLength(e*len);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);
   for(var i=0;i<3;i++)if(!hit[i]&&p.y>=ys[i]){hit[i]=1;flash(col[i])}
   if(k<1&&run)requestAnimationFrame(step);else sv.removeChild(dot)})(t0)}
 function start(){if(RM||run)return;run=true;packet();tmr=setInterval(packet,1500)}
 function stop(){run=false;clearInterval(tmr)}
 function fit(){w.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,w.offsetHeight)}put(cur);w.style.minHeight=h+'px';var f=$('.pm-f',m),s=$('.pm-side',m);if(f&&s){s.style.setProperty('--pm-off','0px');s.style.setProperty('--pm-off',(f.getBoundingClientRect().top-s.getBoundingClientRect().top)+'px')}draw()}
 function pick(k,focus){var l=+bs[k].dataset.l;bs.forEach(function(b,i){var on=i===k;b.classList.toggle('on',on);b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1});
  ls.forEach(function(x,i){x.classList.toggle('on',i===l)});if(focus)bs[k].focus();if(k===cur)return;cur=k;
  if(RM){put(k);return}clearTimeout(t);d.classList.add('sw');t=setTimeout(function(){put(k);d.classList.remove('sw')},200)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});
  b.addEventListener('keydown',function(e){var n2={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.key];var j2=null;if(n2)j2=(i+n2+bs.length)%bs.length;else if(e.key==='Home')j2=0;else if(e.key==='End')j2=bs.length-1;
   if(j2===null)return;e.preventDefault();pick(j2,true)})});
 var rt=0;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();setTimeout(draw,1600);
 onScreen(sd,start,stop);
})();

/* re-engineering: four stages; the module map changes with the stage. Plays in turn while on screen until the visitor picks one */
(function(){var r=$('#rgx');if(!r)return;var ls=$$('.rgx-s',r),bs=$$('.rgx-s>button',r),rl=$('.rgx-rl>i',r),st=$('#rgxS'),S=JSON.parse(st.dataset.s),cur=0,tm=null,user=false,hover=false,vis=false;
 function rail(){var a=ls[cur],h=a.querySelector('button');rl.style.setProperty('--y',a.offsetTop+'px');rl.style.setProperty('--h',h.offsetHeight+'px')}
 function set(k,focus){cur=k;r.dataset.s=k;ls.forEach(function(l,i){l.classList.toggle('on',i===k)});
  bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false');b.tabIndex=i===k?0:-1});$('#rgxm').setAttribute('aria-labelledby','rgxt'+k);
  if(focus)bs[k].focus();var p=st.parentNode;if(RM){st.textContent=S[k]}else{p.classList.add('sw');setTimeout(function(){st.textContent=S[k];p.classList.remove('sw')},200)}
  rail();setTimeout(rail,470)}
 function stop(){user=true;clearInterval(tm)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){stop();set(i)});
  b.addEventListener('keydown',function(e){var n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!n)return;e.preventDefault();stop();set((i+n+bs.length)%bs.length,true)})});
 r.addEventListener('mouseenter',function(){hover=true});r.addEventListener('mouseleave',function(){hover=false});
 addEventListener('resize',rail);if(document.fonts)document.fonts.ready.then(rail);set(0);
 if(!RM)onScreen(r,function(){if(vis||user)return;vis=true;clearInterval(tm);tm=setInterval(function(){if(!user&&!hover)set((cur+1)%bs.length)},4800)},function(){vis=false;clearInterval(tm)});
})();

/* closing band: this page's own pattern, a branch graph. Feature branches leave the main line, carry commits and merge back; each merge lights a release */
(function(){var c=$('#peC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,L=[];
 function seed(){L=[];var gap=46,n=Math.max(3,Math.floor(H/gap));for(var i=0;i<n;i++){var y=gap/2+i*gap+((i%2)?6:0),br=[],px=-Math.random()*240;
  while(px<W+400){var len=90+Math.random()*160,up=Math.random()<.5?-1:1;br.push({x:px,len:len,d:up*(14+Math.random()*6),k:2+Math.floor(Math.random()*3)});px+=len+60+Math.random()*120}
  L.push({y:y,s:.10+Math.random()*.06,b:br})}}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(0)}
 function fadeAt(px){return Math.min(1,Math.abs(px-W/2)/(W*.3))}
 function frame(t){x.clearRect(0,0,W,H);var span=W+400;
  L.forEach(function(l){var off=(t*l.s/16)%span;
   x.beginPath();x.moveTo(0,l.y);x.lineTo(W,l.y);x.strokeStyle='rgba(23,44,80,.06)';x.lineWidth=1.5;x.stroke();
   l.b.forEach(function(b){var sx=((b.x+off)%span)-200,ex=sx+b.len,f=fadeAt(sx+b.len/2),by=l.y+b.d;
    x.beginPath();x.moveTo(sx,l.y);x.bezierCurveTo(sx+24,l.y,sx+18,by,sx+42,by);x.lineTo(ex-42,by);x.bezierCurveTo(ex-18,by,ex-24,l.y,ex,l.y);
    x.strokeStyle='rgba(56,106,248,'+(.22*f).toFixed(3)+')';x.lineWidth=1.5;x.stroke();
    for(var j=0;j<b.k;j++){var cx=sx+42+(b.len-84)*(j+.5)/b.k;x.beginPath();x.arc(cx,by,2.6,0,6.3);x.fillStyle='rgba(127,208,216,'+(.7*f).toFixed(3)+')';x.fill()}
    x.beginPath();x.arc(ex,l.y,3.4,0,6.3);x.fillStyle='rgba(242,200,148,'+(.9*f).toFixed(3)+')';x.fill()})});}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)onScreen(c,function(){if(!on){on=true;raf=requestAnimationFrame(loop)}},function(){on=false;cancelAnimationFrame(raf)});
})();
})();

/* What we build · product window (generated by pw_build.py) */
(function(){var R=document.getElementById('pwr');if(!R)return;var PARTS=JSON.parse(R.dataset.pm);
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
/* one loop per fragment: reset, step through its list, then show the 'after' state */
function cycle(fx){fx.classList.remove('pqgo','pqrun');var st=$$('.fc-st li,.fx-tst li,.fx-sec li',fx);st.forEach(function(l){l.classList.remove('pqd')});
 if(RM){fx.classList.add('pqgo');st.forEach(function(l){l.classList.add('pqd')});return}
 void fx.offsetWidth;fx.classList.add('pqrun');st.forEach(function(l,i){setTimeout(function(){l.classList.add('pqd')},300+i*380)});
 setTimeout(function(){fx.classList.add('pqgo')},Math.max(1700,300+st.length*380+200))}
function live(fx){var s=fx.closest('.pw-sc,.pwm-sc');return fx.offsetParent!==null&&(!s||s.classList.contains('on'))}
setInterval(function(){$$('.fx').forEach(function(fx){if(live(fx))cycle(fx)})},5200);
$$('.fx').forEach(function(fx){if(live(fx))cycle(fx)});
/* api log scrolls */
setInterval(function(){$$('.fa-l').forEach(function(l){if(RM)return;var p=l.firstElementChild;p.style.transition='margin .5s cubic-bezier(.22,1,.36,1),opacity .4s';p.style.marginTop='-29px';p.style.opacity='0';
 setTimeout(function(){p.style.transition='none';p.style.marginTop='';p.style.opacity='';l.appendChild(p)},520)})},1300);
/* real-time: the driver moves along the route */
$$('.fx-rt').forEach(function(fx){var sv=$('.fr-map',fx),pa=$('.pqrd',fx),car=$('.fr-car',fx),L=pa.getTotalLength(),t0=performance.now();
 function step(now){var k=((now-t0)/9000)%1,p=pa.getPointAtLength(k*L*.92),m=sv.getScreenCTM(),o=fx.getBoundingClientRect();
  if(m){var x=p.x*m.a+m.e-o.left,y=p.y*m.d+m.f-o.top;var sc=fx.getBoundingClientRect().width/fx.offsetWidth||1;car.style.transform='translate('+x/sc+'px,'+y/sc+'px)'}
  if(!RM)requestAnimationFrame(step)}requestAnimationFrame(step)});
/* phone: the window as an app. Tab bar picks the layer, the switcher picks the part */
(function(){var w=$('.pwm-w');if(!w)return;var tb=$$('.pwm-t',w),sg=$$('.pwm-sg',w),ps=$$('.pwm-p',w),sc=$$('.pwm-sc',w),tx=$('.pwm-tx',w),cur=0,tm=0;
 function put(k){var x=PARTS[k];$('#mL').textContent=x.l;$('#mN').textContent=x.n;$('#mB').textContent=x.b;$('#mA').textContent=x.a;var lk=$('#mK');lk.hidden=!x.h;if(x.h)(lk.querySelector('span').textContent=x.t,lk.querySelector('a').setAttribute('href',x.h))}
 function pick(k){var l=Math.floor(k/3);tb.forEach(function(b,i){b.classList.toggle('on',i===l);b.setAttribute('aria-pressed',i===l)});sg.forEach(function(g,i){g.classList.toggle('on',i===l)});
  ps.forEach(function(b){var on=+b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});sc.forEach(function(s,i){s.classList.toggle('on',i===k)});
  if(k===cur)return;cur=k;cycle($('.fx',sc[k]));if(RM){put(k);return}clearTimeout(tm);tx.classList.add('pqsw');tm=setTimeout(function(){put(k);tx.classList.remove('pqsw')},180)}
 tb.forEach(function(b,i){b.addEventListener('click',function(){pick(i*3)})});
 var nx=$('#mX'),nn=$('#mXn');function nxt(){var k=(cur+1)%12;nn.textContent=PARTS[k].n}
 nx.addEventListener('click',function(){pick((cur+1)%12);nxt()});
 var st=$('.pwm-st',w),x0=null,y0=0;st.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 st.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){pick((cur+(dx<0?1:11))%12);nxt()}},{passive:true});
 tb.forEach(function(b){b.addEventListener('click',nxt)});ps.forEach(function(b){b.addEventListener('click',nxt)});ps.forEach(function(b){b.addEventListener('click',function(){pick(+b.dataset.k)})});
 function fit(){tx.style.minHeight='';var h=0;PARTS.forEach(function(x,i){put(i);h=Math.max(h,tx.offsetHeight)});put(cur);tx.style.minHeight=h+'px'}
 if(document.fonts)document.fonts.ready.then(fit);fit();addEventListener('resize',fit)})();
/* A: product window */
var aB=$$('.pw-i'),sc=$$('.pw-sc'),tx=$('.pw-tx'),cur=0,t=0;
function pick(k,f){var gl=aB[k].dataset.l;document.querySelectorAll('.pw-gr').forEach(function(g){g.classList.toggle('on',g.dataset.l===gl)});aB.forEach(function(b,i){b.classList.toggle('on',i===k);b.setAttribute('aria-pressed',i===k)});sc.forEach(function(s,i){s.classList.toggle('on',i===k)});if(f)aB[k].focus();
 if(k===cur)return;cur=k;var x=PARTS[k];cycle($('.fx',sc[k]));clearTimeout(t);tx.classList.add('pqsw');
 t=setTimeout(function(){$('#aL').textContent=x.l;$('#aN').textContent=x.n;$('#aB').textContent=x.b;$('#aA').textContent=x.a;var lk=$('#aK');lk.hidden=!x.h;if(x.h)(lk.querySelector('span').textContent=x.t,lk.querySelector('a').setAttribute('href',x.h));tx.classList.remove('pqsw')},180)}
aB.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var n={ArrowDown:1,ArrowUp:-1}[e.key];if(!n)return;e.preventDefault();pick((i+n+aB.length)%aB.length,true)})});
/* keep the text area at its tallest so nothing below jumps */
function fit(){tx.style.minHeight='';var h=0,keep=cur;PARTS.forEach(function(x){$('#aB').textContent=x.b;$('#aA').textContent=x.a;h=Math.max(h,tx.offsetHeight)});var x=PARTS[keep];$('#aB').textContent=x.b;$('#aA').textContent=x.a;tx.style.minHeight=h+'px'}
if(document.fonts)document.fonts.ready.then(fit);fit();addEventListener('resize',fit);
})();

/* Design and UX: drag the handle (or use arrow keys) to wipe the screen from wireframe to shipped.
   On first view it sweeps once by itself; any touch stops that. */
(function(){var W=document.getElementById('dsnW');if(!W)return;var st=W.querySelector('.dsn-st'),ph=W.querySelector('.dsn-ph'),hd=W.querySelector('.dsn-hd'),
 RM=matchMedia('(prefers-reduced-motion: reduce)').matches,p=30,user=false,raf=0;
 function fit(){var k=Math.min(1,(st.clientWidth-28)/316);ph.style.transform=k<1?'scale('+k+')':'';st.style.height=k<1?Math.round(520*k+40)+'px':''}
 function set(v){p=Math.max(0,Math.min(100,v));var r=ph.getBoundingClientRect(),s=st.getBoundingClientRect(),k=r.width/ph.offsetWidth||1,x=r.left-s.left+r.width*p/100;hd.style.setProperty('--hx',x+'px');
  ph.style.setProperty('--x',(ph.offsetWidth*p/100)+'px');
  hd.setAttribute('aria-valuenow',Math.round(p));hd.setAttribute('aria-valuetext',p<15?'Shipped screen':p>85?'Wireframe':'Part wireframe, part shipped')}
 function at(e){var r=ph.getBoundingClientRect();return (e.clientX-r.left)/r.width*100}
 var drag=false;
 hd.addEventListener('pointerdown',function(e){user=true;cancelAnimationFrame(raf);drag=true;hd.classList.add('drag');hd.setPointerCapture(e.pointerId);e.preventDefault()});
 hd.addEventListener('pointermove',function(e){if(drag)set(at(e))});
 function up(){drag=false;hd.classList.remove('drag')}hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up);
 st.addEventListener('click',function(e){if(e.target.closest('.dsn-hd'))return;user=true;cancelAnimationFrame(raf);set(at(e))});
 hd.addEventListener('keydown',function(e){var d={ArrowLeft:-5,ArrowRight:5,Home:-100,End:100}[e.key];if(d===undefined)return;e.preventDefault();user=true;cancelAnimationFrame(raf);set(e.key==='Home'?0:e.key==='End'?100:p+d)});
 function sweep(){if(RM||user)return;var keys=[[0,30],[900,84],[2100,16],[3000,30]],t0=performance.now();
  function f(now){if(user)return;var t=now-t0,i=1;while(i<keys.length-1&&t>keys[i][0])i++;var a=keys[i-1],b=keys[i],k=Math.min(1,(t-a[0])/(b[0]-a[0])),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
   set(a[1]+(b[1]-a[1])*e);if(t<keys[keys.length-1][0])raf=requestAnimationFrame(f)}raf=requestAnimationFrame(f)}
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();setTimeout(sweep,500)}})},{threshold:.5}).observe(st);
 addEventListener('resize',function(){fit();set(p)});fit();set(30);if(document.fonts)document.fonts.ready.then(function(){set(p)});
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
