/* closing band: conveyor belts; parts travel along, and turn blue as they pass the check point of their belt */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*97.3+b*211.9)*43758.5453;return v-Math.floor(v)}
 function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var gap=74,n=Math.ceil(H/gap)+1,s=26,st=92;
  for(var r=0;r<n;r++){
   var y=r*gap+46,dir=r%2?-1:1,sp=16+rnd(r,1)*12,off=RM?rnd(r,2)*st:(t/1000*sp+rnd(r,2)*999),gate=W*(.12+.76*rnd(r,4));
   x.strokeStyle='rgba(127,166,251,.38)';x.lineWidth=1.4;x.beginPath();x.moveTo(0,y+.5);x.lineTo(W,y+.5);x.stroke();
   for(var k=14;k<W;k+=28){x.beginPath();x.arc(k,y+7,3.2,0,6.2832);x.stroke()}
   x.strokeStyle='rgba(56,106,248,.45)';x.setLineDash([3,4]);x.beginPath();x.moveTo(gate,y-40);x.lineTo(gate,y);x.stroke();x.setLineDash([]);
   var first=Math.floor(-off/st)-1;
   for(var i=first;i*st+off<W+s;i++){var px=i*st+off;if(px<-s*2)continue;var X=dir>0?px:W-px-s,past=dir>0?X-gate:gate-X-s,a=Math.max(0,Math.min(1,past/40+.2)),bad=rnd(i,r)>.9;
    rr(X,y-s-1,s,s,5);x.fillStyle='rgba(255,255,255,.9)';x.fill();
    if(a>0){x.globalAlpha=.75*a;x.fillStyle=bad?'#F2C894':['#7FA6FB','#7FD0D8','#A9BFFB'][Math.floor(rnd(i,r+9)*3)];x.fill();x.globalAlpha=1}
    x.strokeStyle='rgba(127,166,251,.6)';x.lineWidth=1.2;x.stroke();x.beginPath();x.arc(X+s/2,y-s/2-1,5.5,0,6.2832);x.fillStyle='rgba(255,255,255,.9)';x.fill();x.stroke()}
  }}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
