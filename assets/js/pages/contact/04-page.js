/* Contact page: offices (selecting one turns the globe), local times, copy number, and the closing pattern:
   level lines that a voice moves through. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var data=JSON.parse($('#ctData').textContent);
var globe=window.CTGlobe($('#ctGlobe'),{offices:data.offices,lat:12,lon:77.6,sel:'in',body:.95,dot:190,lift:.05,labels:300,drag:true,layout:function(w,h){return {x:w/2,y:h/2,r:Math.min(w,h)*.44}}});
var bs=[].slice.call(document.querySelectorAll('.ct-of'));
bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});globe.aim(b.dataset.o)})});
globe.aim('in');
function clock(){document.querySelectorAll('[data-tz]').forEach(function(e){e.textContent=new Intl.DateTimeFormat('en-GB',{hour:'numeric',minute:'2-digit',hour12:true,weekday:'short',timeZone:e.dataset.tz}).format(new Date())})}
clock();setInterval(clock,15000);
var cp=$('#ctCopy');cp.addEventListener('click',function(){var s=cp.firstElementChild,t=s.textContent;navigator.clipboard.writeText(cp.dataset.n).then(function(){s.textContent=cp.dataset.ok;setTimeout(function(){s.textContent=t},1800)}).catch(function(){})});

var cv=$('#ctVoice'),cx=cv.getContext('2d'),W=0,H=0,on=false,raf=0;
function size(){var d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);draw(1800)}
function draw(t){cx.clearRect(0,0,W,H);var n=W<700?9:13,gr=cx.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#F2C894');gr.addColorStop(.5,'#7FD0D8');gr.addColorStop(1,'#386AF8');cx.strokeStyle=gr;cx.lineWidth=1.5;
 for(var i=0;i<n;i++){var y0=H*(i+.5)/n,edge=Math.abs(i-(n-1)/2)/((n-1)/2);cx.globalAlpha=.16+.5*edge;cx.beginPath();
  for(var x=0;x<=W;x+=6){var u=x/W,env=Math.pow(Math.sin(Math.PI*u),2)*(.55+.45*Math.sin(t/1400+i*.5)),y=y0+env*(H/n)*.9*Math.sin(u*(16+i)+t/520+i*.7)*Math.sin(u*5-t/1900);x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}cx.globalAlpha=1}
function tick(t){raf=0;if(!on)return;draw(t);raf=requestAnimationFrame(tick)}
new ResizeObserver(size).observe(cv);
if(!RM)new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(tick)}).observe(cv);
})();
