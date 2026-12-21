window.SV={"levels": [{"n": "Secure cloud AI", "s": "Secure cloud", "k": "Option 1"}, {"n": "Private AI", "s": "Private cloud", "k": "Option 2"}, {"n": "Sovereign AI", "s": "On-premise", "k": "Option 3"}]};
/* ===== Private and sovereign AI (page 7) · desktop page parts (20 Dec 2026) ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function onScreen(el,on,off){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?on():(off&&off())})},{threshold:.2}).observe(el)}


/* figures count up as they enter */
(function(){$$('[data-dtc]').forEach(function(el){var t=+el.dataset.dtc;if(!t||RM)return;el.textContent='0';var done=false;
 onScreen(el,function(){if(done)return;done=true;var t0=performance.now();(function f(n){var u=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-u,3);el.textContent=Math.round(t*e);if(u<1)requestAnimationFrame(f)})(t0)})})})();

/* ---------- hero: the same assistant at three levels, cycling until the visitor picks one ---------- */
(function(){var h=$('#svh');if(!h)return;var bs=$$('.svh-seg button',h),vs=$$('.svh-v',h),cur=0,t=null,user=false,hover=false;
 function set(k,anim){cur=k;h.dataset.l=k;bs.forEach(function(b,i){b.setAttribute('aria-selected',i===k?'true':'false')});
  vs.forEach(function(v,i){var tx=JSON.parse(v.dataset.v)[k],st=JSON.parse(v.dataset.s)[k],sp=v.querySelector('span');
   function put(){sp.textContent=tx;v.classList.toggle('ok',st==='ok');v.classList.toggle('sh',st!=='ok');v.classList.remove('sw')}
   if(anim&&!RM){v.classList.add('sw');setTimeout(put,180+i*60)}else put()})}
 function tick(){if(!user&&!hover)set((cur+1)%3,true)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){user=true;clearInterval(t);set(i,true)})});
 h.addEventListener('mouseenter',function(){hover=true});h.addEventListener('mouseleave',function(){hover=false});
 set(0,false);if(!RM)onScreen(h,function(){clearInterval(t);if(!user)t=setInterval(tick,3600)},function(){clearInterval(t)});
})();

/* ---------- three levels: hover a column, or pick a use case to pin its level ---------- */
(function(){var t=$('.lv-t');if(!t)return;var pin=null,ucs=$$('.uc');
 function hi(c){$$('[data-c]',t).forEach(function(x){x.classList.toggle('on',c!==null&&x.dataset.c===String(c))})}
 $$('[data-c]',t).forEach(function(x){x.addEventListener('mouseenter',function(){hi(x.dataset.c)})});
 t.addEventListener('mouseleave',function(){hi(pin)});
 function setPin(c,btn){pin=c;ucs.forEach(function(u){u.setAttribute('aria-pressed',u===btn?'true':'false')});hi(pin)}
 $$('thead th[data-c]',t).forEach(function(th){th.tabIndex=0;th.addEventListener('click',function(){setPin(pin===th.dataset.c?null:th.dataset.c,null)});
  th.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();th.click()}})});
 ucs.forEach(function(u){u.addEventListener('click',function(){var on=u.getAttribute('aria-pressed')==='true';setPin(on?null:u.dataset.c,on?null:u)})});
})();

/* ---------- what we do samples: each plays when its panel shows ---------- */
(function(){
 function play(root,sel,cls,step,done){var li=$$(sel,root);var i=0;li.forEach(function(x){x.classList.remove(cls)});
  (function n(){if(i<li.length){li[i].classList.add(cls);step&&step(i+1,li.length);i++;setTimeout(n,RM?0:420)}else done&&done()})()}
 function run(el){if(!el||el.dataset.p==='1')return;el.dataset.p='1';
  if(el.classList.contains('sv1')){var n=$('#sv1n',el)||el.querySelector('.dv-h b');n.textContent='Mapping';play(el,'.sv1-l li','on',null,function(){var w=el.querySelectorAll('.sv1-l li.warn').length;n.textContent=w+' to check'})}
  if(el.classList.contains('sv2')){var n2=el.querySelector('.dv-h b');play(el,'.sv2-l li','on',function(i,t){n2.textContent=i+' of '+t+' set'})}
  if(el.classList.contains('sv3')){var n3=el.querySelector('.dv-h b'),f=el.querySelector('.sv3-f');f.classList.remove('on');n3.textContent='Running';play(el,'.sv3-l li','on',null,function(){n3.textContent='All passed';f.classList.add('on')})}
  setTimeout(function(){el.dataset.p=''},6000)}
 function scan(){$$('.sv1,.sv2,.sv3').forEach(function(el){var r=el.getBoundingClientRect();if(r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&getComputedStyle(el).visibility!=='hidden')run(el)})}
 addEventListener('scroll',scan,{passive:true});document.addEventListener('click',function(){setTimeout(scan,350)});setInterval(scan,1500);scan();
})();

/* ---------- closing band: boundaries settle around a core, one ring at a time ---------- */
(function(){var c=$('#svcC');if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),t0=0,on=false,raf=0;
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);if(RM||!on)frame(4000)}
 function rr(cx,cy,w,h,r){x.beginPath();x.moveTo(cx-w/2+r,cy-h/2);x.arcTo(cx+w/2,cy-h/2,cx+w/2,cy+h/2,r);x.arcTo(cx+w/2,cy+h/2,cx-w/2,cy+h/2,r);x.arcTo(cx-w/2,cy+h/2,cx-w/2,cy-h/2,r);x.arcTo(cx-w/2,cy-h/2,cx+w/2,cy-h/2,r);x.closePath()}
 function frame(t){x.clearRect(0,0,W,H);var cx=W/2,cy=H/2,n=9,per=1400;
  for(var i=0;i<n;i++){var k=(t/per+i)%n/n,s=.28+k*1.1,a=(1-k)*.22;
   rr(cx,cy,W*.56*s+40,H*.62*s+30,24*s);x.strokeStyle='rgba(56,106,248,'+a.toFixed(3)+')';x.lineWidth=1.2;x.setLineDash(i%3===0?[4,6]:[]);x.stroke()}
  x.setLineDash([]);
  for(var j=0;j<26;j++){var ang=j*2.399+t/9000,rad=(.36+(j%5)*.11),px=cx+Math.cos(ang)*W*rad*.5,py=cy+Math.sin(ang)*H*rad*.5;
   x.beginPath();x.arc(px,py,1.6,0,6.3);x.fillStyle=j%7===0?'rgba(242,200,148,.8)':'rgba(127,208,216,.55)';x.fill()}}
 function loop(t){if(!on)return;frame(t);raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)onScreen(c,function(){if(!on){on=true;raf=requestAnimationFrame(loop)}},function(){on=false;cancelAnimationFrame(raf)});
})();
})();
