/* closing band: heartbeat lines, one pulse travelling along each */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function beat(u){ /* height of the trace at u = distance from the beat, in px */
  if(u<-34||u>40)return 0;
  if(u<-18)return -5*Math.sin((u+34)/16*Math.PI);
  if(u<-8)return 0;if(u<-3)return (u+8)*1.4;if(u<3)return 7-(u+3)*6.5;if(u<9)return -32+(u-3)*7;if(u<13)return 10-(u-9)*2.5;
  if(u<18)return 0;return -7*Math.sin((u-18)/22*Math.PI)}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var n=Math.max(6,Math.round(H/64)),gap=H/n;
  for(var i=0;i<n;i++){
   var y=gap*(i+.62),per=260+(i*67)%150,off=(i*113)%per,sp=46+(i*29)%30,head=RM?W*(.35+.1*(i%5)):((t/1000*sp+i*331)%(W+500))-100;
   var g=x.createLinearGradient(head-420,0,head+30,0);
   g.addColorStop(0,'rgba(127,166,251,.20)');g.addColorStop(.75,'rgba(127,208,216,.75)');g.addColorStop(.96,'rgba(56,106,248,.85)');g.addColorStop(1,'rgba(127,166,251,.20)');
   x.beginPath();for(var p=0;p<=W;p+=2){var u=((p-off)%per+per)%per;if(u>per/2)u-=per;var yy=y+beat(u);p?x.lineTo(p,yy):x.moveTo(p,yy)}
   x.strokeStyle=g;x.lineWidth=1.5;x.lineJoin='round';x.stroke();
  }}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
