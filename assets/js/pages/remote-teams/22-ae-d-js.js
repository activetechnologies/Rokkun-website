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
})();

/* ===== Remote teams · desktop behaviour for this page's own blocks (21 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function seen(el,fn,th){if(!el)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn();io.disconnect()}})},{threshold:th||.3});io.observe(el)}
function tabKeys(bs,go){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})})}
function pc(h){return (h/24*100).toFixed(3)+'%'}

/* shape your team (v3 team map): pick a roadmap goal; the pod and the first weeks refill and rise in turn. On desktop,
   lines join the Rokkun pod to the goal and the goal to your side; packets carry work in (blue) and reviews out (aqua). */
(function(){var r=document.getElementById('tmx');if(!r)return;var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,
  q=function(s,x){return (x||document).querySelector(s)},qa=function(s,x){return [].slice.call((x||document).querySelectorAll(s))},
  D=JSON.parse(r.getAttribute('data-tm')),bs=qa('.tmx-t',r),map=q('#tmp'),pod=qa('.tmx-n.pod',r),you=qa('.tmx-n.you',r),ms=qa('.tmx-ms li',r),
  goal=q('.tmx-goal',r),svg=q('.tmx-ln',r),NS='http://www.w3.org/2000/svg',cur=0,t=0,L=[],on=false,raf=0,live=false;
 function put(k){var x=D[k];q('#tmQ').textContent=x.q;
  pod.forEach(function(li,j){var p=x.r[j];q('.tmx-rn',li).textContent=p[0];q('.tmx-sn',li).textContent=p[1];q('.tmx-fc',li).textContent=p[2]});
  ms.forEach(function(li,j){q('.tmx-w',li).textContent=x.m[j][0];q('.tmx-m',li).textContent=x.m[j][1]})}
 function go(k,focus){bs.forEach(function(b,i){var s=i===k;b.classList.toggle('on',s);b.setAttribute('aria-selected',s?'true':'false');b.tabIndex=s?0:-1});
  if(focus)bs[k].focus();map.setAttribute('aria-labelledby','tmt'+k);if(k===cur)return;cur=k;
  if(RM){put(k);draw();return}clearTimeout(t);map.classList.add('sw');t=setTimeout(function(){put(k);void map.offsetWidth;map.classList.remove('sw');draw()},200)}
 /* lines: only when the three columns sit side by side */
 function wide(){return getComputedStyle(map).gridTemplateColumns.split(' ').length>=3}
 function draw(){if(!svg)return;while(svg.firstChild)svg.removeChild(svg.firstChild);L=[];if(!wide())return;
  var b=map.getBoundingClientRect(),g=goal.getBoundingClientRect(),gy=g.top+g.height/2-b.top;
  function add(x1,y1,x2,y2,cls,n){var p=document.createElementNS(NS,'path'),m=(x1+x2)/2;
   p.setAttribute('d','M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2);if(cls)p.setAttribute('class',cls);svg.appendChild(p);
   var c=document.createElementNS(NS,'circle');c.setAttribute('r','4.5');if(cls)c.setAttribute('class',cls);c.style.opacity=0;svg.appendChild(c);
   L.push({p:p,c:c,len:p.getTotalLength(),n:n})}
  pod.forEach(function(li,j){var e=li.getBoundingClientRect(),y=e.top+e.height/2-b.top,gy2=gy+(j-1.5)*18;add(e.left-b.left,y,g.right-b.left,gy2,'',li)});
  you.forEach(function(li,j){var e=li.getBoundingClientRect(),y=e.top+e.height/2-b.top,gy2=gy+(j-.5)*24;add(g.left-b.left,gy2,e.right-b.left,y,'y',li)})}
 /* packets: one at a time, pod to goal then goal to your side (the review) */
 var E=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},seq=0,t0=0,ln=null;
 function next(){if(!L.length)return null;var podL=L.filter(function(l){return !l.c.classList.contains('y')}),yL=L.filter(function(l){return l.c.classList.contains('y')});
  seq++;return seq%2?podL[(seq>>1)%podL.length]:yL[(seq>>1)%yL.length]}
 function tick(ts){raf=0;if(!live)return;if(!ln){ln=next();t0=ts;if(!ln){return}}
  var d=(ts-t0)/1300;if(d>=1){ln.c.style.opacity=0;var hit=ln.c.classList.contains('y')?ln.n:goal;hit.classList.add('hit');setTimeout(function(){hit.classList.remove('hit')},420);
   ln=null;t0=ts;setTimeout(function(){if(live&&!raf)raf=requestAnimationFrame(tick)},500);return}
  var pt=ln.p.getPointAtLength(E(d)*ln.len);ln.c.setAttribute('cx',pt.x);ln.c.setAttribute('cy',pt.y);ln.c.style.opacity=1;raf=requestAnimationFrame(tick)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)});b.addEventListener('keydown',function(e){var n={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key],j=null;
  if(n)j=(i+n+bs.length)%bs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=bs.length-1;if(j===null)return;e.preventDefault();go(j,true)})});
 function fit(){map.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){put(i);h=Math.max(h,map.offsetHeight)}put(cur);map.style.minHeight=h+'px';draw()}
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 if(!RM&&'IntersectionObserver' in window){map.classList.add('sw');var first=true;
  new IntersectionObserver(function(es){es.forEach(function(e){live=e.isIntersecting;if(live&&first){first=false;map.classList.remove('sw');setTimeout(draw,500)}
   if(live&&!raf&&wide())raf=requestAnimationFrame(tick)})},{threshold:.25}).observe(map)}
})();

/* your hours, overlapped: pick a city; the two days slide along the 24-hour line, the hours together follow, the sample day refills */
(function(){var r=$('#hrx');if(!r)return;var D=JSON.parse(r.getAttribute('data-hr')),US=r.getAttribute('data-us'),its=$$('.hrx-i',r),bs=its.map(function(i){return $('button',i)}),
  card=$('#hrp'),rl=$('.hrx-rl>i',r),you=$('.hrx-bar.you',r),us=$('.hrx-bar.us',r),ov=$('#hrOv'),ev=$$('#hrE li'),cur=0,t=0;
 function bars(k){var x=D[k],o0=Math.max(x.c[0],x.u[0]),o1=Math.min(x.c[1],x.u[1]);
  you.style.left=pc(x.c[0]);you.style.width=pc(x.c[1]-x.c[0]);us.style.left=pc(x.u[0]);us.style.width=pc(x.u[1]-x.u[0]);ov.style.left=pc(o0);ov.style.width=pc(o1-o0)}
 function text(k){var x=D[k];$('#hrN').textContent=x.n;$('#hrB').textContent=US+' in Bengaluru: '+x.b;$('#hrT').textContent=x.t;
  ev.forEach(function(li,j){$('.hrx-tm',li).textContent=x.e[j][0];$('b',li).textContent=x.e[j][1];$('p span',li).textContent=x.e[j][2]})}
 function rail(){var b=bs[cur];rl.style.setProperty('--t',b.parentNode.offsetTop+'px');rl.style.setProperty('--h',b.offsetHeight+'px')}
 function go(k,focus){its.forEach(function(it,i){var on=i===k;it.classList.toggle('on',on);bs[i].setAttribute('aria-selected',on?'true':'false');bs[i].tabIndex=on?0:-1});
  if(focus)bs[k].focus();card.setAttribute('aria-labelledby','hrt'+k);if(k===cur)return;cur=k;rail();bars(k);
  if(RM){text(k);return}clearTimeout(t);card.classList.add('sw');t=setTimeout(function(){text(k);void card.offsetWidth;card.classList.remove('sw')},220)}
 function fit(){card.style.minHeight='';var h=0;for(var i=0;i<D.length;i++){text(i);h=Math.max(h,card.offsetHeight)}text(cur);card.style.minHeight=h+'px';rail()}
 bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});tabKeys(bs,go);
 var rz=0;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(fit,150)});if(document.fonts)document.fonts.ready.then(fit);fit();
 /* on first view the two days grow from the left edge into place */
 if(!RM){var k0=[you,us,ov];k0.forEach(function(e){e.dataset.w=e.style.width;e.style.width='0%'});seen(card,function(){setTimeout(function(){k0.forEach(function(e){e.style.width=e.dataset.w})},150)},.4)}
})();

})();

