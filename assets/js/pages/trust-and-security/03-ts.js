/* Trust and security, v4 (21 Dec 2026): behaviour for this page's own components. Data in window.TS (build.py). */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,D=window.TS||{};
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
var TICK='<i class="ts-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg></i>';
function tabKeys(list,sel,go,vert){list.addEventListener('keydown',function(e){var b=$$(sel,list),i=b.indexOf(document.activeElement);if(i<0)return;
 var k=e.key,n=null;if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%b.length;else if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+b.length)%b.length;else if(k==='Home')n=0;else if(k==='End')n=b.length-1;
 if(n===null)return;e.preventDefault();b[n].focus();go(n)})}

/* 1 · record journey */
(function(){var J=$('#tsJ');if(!J||!D.stops)return;var S=D.stops,btn=$$('.ts-j-s',J),cur=0,list=$('.ts-j-list',J),P=$('#tsJp');
 function set(k,anim){cur=(k+S.length)%S.length;var s=S[cur];
  btn.forEach(function(b,i){var on=i===cur;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  $('#tsJn').textContent=cur+1;$('#tsJh').textContent=s.n;$('#tsJw').textContent=s.w;$('#tsJc').textContent=s.c;
  $('#tsJl').innerHTML=s.p.map(function(x){return '<li>'+TICK+'<span>'+esc(x)+'</span></li>'}).join('');
  P.setAttribute('aria-labelledby','tsJt'+cur);
  var pc=(cur+1)/S.length*100;$('#tsJbar').style.width=pc+'%';
  var b=btn[cur];list.style.setProperty('--jp',(b.parentNode.offsetTop+b.offsetHeight)+'px');
  if(anim&&!RM)[$('#tsJh'),$('#tsJw'),$('.ts-j-c',J)].forEach(function(e,j){e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,delay:j*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})})}
 btn.forEach(function(b,i){b.addEventListener('click',function(){set(i,true)})});
 tabKeys(list,'.ts-j-s',function(n){set(n,true)});
 $('#tsJb').addEventListener('click',function(){set(cur-1,true)});$('#tsJf').addEventListener('click',function(){set(cur+1,true)});
 /* the panel keeps the height of its longest step, so nothing below moves */
 function fit(){var k=cur,h=0;P.style.minHeight='';for(var i=0;i<S.length;i++){set(i,false);h=Math.max(h,P.offsetHeight)}P.style.minHeight=h+'px';set(k,false)}
 fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
})();

/* 2 · standards board, region filter */
(function(){var G=$('#tsRg');if(!G)return;var bs=$$('button',G),its=$$('.ts-it'),O=$('#tsRgO');
 var NM={all:'everywhere',in:'India',eu:'the EU and UK',us:'the United States',ae:'the UAE'};
 function set(i){var r=bs[i].dataset.r,n=0;
  bs.forEach(function(b,j){var on=j===i;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});
  its.forEach(function(it){var ir=it.dataset.r,ok=r==='all'||ir==='all'||ir===r;it.classList.toggle('off',!ok);it.classList.toggle('hit',r!=='all'&&ir===r);if(ok)n++});
  $$('.ts-col').forEach(function(c){var t=$$('.ts-it',c).length,k=$$('.ts-it:not(.off)',c).length;$('.ts-cnt',c).textContent=r==='all'?t:k+' of '+t});
  O.textContent=r==='all'?'Showing all '+its.length+' standards.':n+' of '+its.length+' apply to users in '+NM[r]+'. Highlighted: rules for '+NM[r]+' only.'}
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});
 tabKeys(G,'button',set);set(0);
})();

/* 3 · questionnaire tabs + progress fill */
(function(){var T=$('#tsQt');if(!T)return;var bs=$$('button',T),ps=$$('.ts-qp');
 function set(i,anim){bs.forEach(function(b,j){var on=j===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  ps.forEach(function(p,j){p.hidden=j!==i});
  if(anim&&!RM)$$('.ts-qr',ps[i]).forEach(function(r,j){r.animate([{opacity:0,transform:'translateX(-12px)'},{opacity:1,transform:'none'}],{duration:450,delay:j*60,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})})}
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i,true)})});tabKeys(T,'button',function(n){set(n,true)});
 /* every group keeps the height of the longest one, so nothing below moves */
 function fit(){var h=0;ps.forEach(function(p){var was=p.hidden;p.hidden=false;p.style.minHeight='';h=Math.max(h,p.offsetHeight);p.hidden=was});ps.forEach(function(p){p.style.minHeight=h+'px'})}
 fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
 var q=$('.ts-q'),N=$('#tsQn'),tot=+N.textContent,bar=$('.ts-q-bar');
 if(!RM&&q.getBoundingClientRect().top>innerHeight){bar.style.setProperty('--qp',0);N.textContent='0';
  var io=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;io.disconnect();bar.style.setProperty('--qp',1);var t0=performance.now();
   (function f(t){var k=Math.min(1,(t-t0)/1200);N.textContent=Math.round(tot*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.3});io.observe(q)}
})();

/* 4 · security pack request */
(function(){var L=$('#tsDocs');if(!L)return;var go=$('#tsDgo');
 function upd(){var c=$$('input:checked',L).map(function(i){return i.value});
  $('#tsDn').textContent=c.length;$('#tsDw').textContent=c.length===1?'document':'documents';
  $('#tsDs').innerHTML=c.length?c.map(function(x){return '<li>'+TICK+'<span>'+esc(x)+'</span></li>'}).join(''):'<li class="e">Tick at least one document.</li>';
  var body='Hello Rokkun team,\n\nFor our security review, please send:\n'+c.map(function(x){return '- '+x}).join('\n')+'\n\nCompany:\nYour name and role:\n\nThank you.';
  go.href='/contact';
  go.setAttribute('aria-disabled',c.length?'false':'true');go.style.opacity=c.length?'':'.5';go.style.pointerEvents=c.length?'':'none'}
 L.addEventListener('change',upd);upd();
})();

/* FAQ (design-system RK.faq) */
if(window.RK&&RK.faq&&D.faq)RK.faq($('#faqList'),D.faq,D.faqL);

/* closing band: a field of padlocks that close as a sweep passes (unique to this page) */
(function(){var c=$('#tsC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,L=[];
 function seed(){L=[];var gx=Math.max(40,W/30),gy=44;for(var yy=gy/2;yy<H+gy;yy+=gy)for(var xx=(Math.round(yy/gy)%2)*gx/2;xx<W+gx;xx+=gx)L.push({x:xx,y:yy})}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();if(RM||!on)frame(RM?99999:0)}
 function lock(px,py,s,cl,a,hot){x.save();x.translate(px,py);x.lineWidth=1.2;
  x.strokeStyle=hot?'rgba(56,106,248,'+a+')':'rgba(23,44,80,'+(a*.55)+')';
  x.beginPath();x.rect(-s*.5,-s*.1,s,s*.72);x.stroke();
  var lift=(1-cl)*s*.28;x.beginPath();x.moveTo(-s*.3,-s*.1);x.lineTo(-s*.3,-s*.34-lift);x.arc(0,-s*.34-lift,s*.3,Math.PI,0);x.lineTo(s*.3,-s*.1-(cl<1?lift*.9:0));x.stroke();
  if(cl>.98){x.beginPath();x.arc(0,s*.22,1.4,0,6.3);x.fillStyle=hot?'rgba(255,196,77,'+a+')':'rgba(23,44,80,'+(a*.4)+')';x.fill()}
  x.restore()}
 function frame(t){x.clearRect(0,0,W,H);var cx=W/2,cy=H/2,sw=((t/9000)%1)*(W+400)-200,nar=W<700;
  L.forEach(function(l){var d=Math.hypot((l.x-cx)/(W*(nar?.6:.34)),(l.y-cy)/(H*(nar?.5:.62))),fade=Math.max(0,Math.min(1,d-.55))*.9;if(fade<.02)return;
   var dx=l.x-sw,cl=dx<0?1:Math.max(0,1-dx/160),hot=dx<0&&dx>-120;if(RM)cl=1;
   lock(l.x,l.y,12,cl,.22*fade+(hot?.35*fade:0),hot)})}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!on){on=true;raf=requestAnimationFrame(loop)}else if(!v){on=false;cancelAnimationFrame(raf)}},{threshold:.05}).observe(c);
})();
})();
