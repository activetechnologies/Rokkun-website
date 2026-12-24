/* ===== Life at Rokkun · closing band pattern (21 Dec 2026): strings of festival lights, like the ones left up in our
   office after a celebration. Thin wires sag across the band; bulbs glow softly in the brand colours, and every few seconds
   a wave of light runs along one string. Runs only while on screen; still with reduced motion. ===== */
(function(){
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function LA_CLOSE(c){if(!c)return;var x=c.getContext('2d'),W,H,dpr=Math.min(2,devicePixelRatio||1),on=false,raf=0,S=[],last=0,acc=0,wave=null,T=0;
 var COL=[[255,207,107],[127,166,251],[56,106,248]];
 function seed(){S=[];var n=W<700?4:5;for(var i=0;i<n;i++){var y0=H*(.1+i*(.8/(n-1))),sag=28+((i*37)%5)*9,x0=-40,x1=W+40,tilt=((i%2)?1:-1)*H*.06,b=[],step=W<700?26:34;
   for(var s=x0;s<=x1;s+=step){var t=(s-x0)/(x1-x0),y=y0+tilt*t+4*sag*t*(1-t);b.push({x:s,y:y,c:COL[(((Math.floor(s/step)+i)%3)+3)%3],ph:Math.random()*6.28,g:0})}
   S.push({y0:y0,sag:sag,tilt:tilt,x0:x0,x1:x1,b:b})}}
 function size(){var r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);seed();draw()}
 function draw(){x.clearRect(0,0,W,H);
  S.forEach(function(s){x.beginPath();for(var k=0;k<=40;k++){var t=k/40,px=s.x0+(s.x1-s.x0)*t,py=s.y0+s.tilt*t+4*s.sag*t*(1-t);k?x.lineTo(px,py):x.moveTo(px,py)}
   x.strokeStyle='rgba(23,44,80,.10)';x.lineWidth=1;x.stroke();
   s.b.forEach(function(b){var tw=RM?.5:.5+.5*Math.sin(T/900+b.ph),a=.10+.16*tw+.55*b.g,r=2.6+1.4*b.g,c=b.c;
    if(b.g>0.02){var gr=x.createRadialGradient(b.x,b.y+5,0,b.x,b.y+5,16);gr.addColorStop(0,'rgba('+c+','+(.35*b.g).toFixed(3)+')');gr.addColorStop(1,'rgba('+c+',0)');x.fillStyle=gr;x.fillRect(b.x-16,b.y-11,32,32)}
    x.beginPath();x.moveTo(b.x,b.y);x.lineTo(b.x,b.y+2);x.strokeStyle='rgba(23,44,80,.12)';x.stroke();
    x.beginPath();x.arc(b.x,b.y+5,r,0,6.283);x.fillStyle='rgba('+c+','+a.toFixed(3)+')';x.fill()})})}
 function loop(t){if(!on)return;var dt=Math.min(50,t-last||16);last=t;T+=dt;acc+=dt;
  if(!wave&&acc>2600){acc=0;wave={s:S[Math.floor(Math.random()*S.length)],p:-60,d:Math.random()<.5?1:-1}}
  if(wave){wave.p+=dt*.45;var s=wave.s;s.b.forEach(function(b){var pos=wave.d>0?b.x:W-b.x,d=Math.abs(pos-wave.p);if(d<50)b.g=Math.max(b.g,1-d/50)});if(wave.p>W+80)wave=null}
  S.forEach(function(s){s.b.forEach(function(b){if(b.g>0)b.g=Math.max(0,b.g-dt/1400)})});draw();raf=requestAnimationFrame(loop)}
 addEventListener('resize',size);size();
 if(!RM)new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){if(!on){on=true;last=0;raf=requestAnimationFrame(loop)}}else{on=false;cancelAnimationFrame(raf)}})},{threshold:.2}).observe(c)}
LA_CLOSE(document.getElementById('laC'));
})();
