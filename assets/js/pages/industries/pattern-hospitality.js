/* closing band: hotel fronts at dusk; windows light up and go dark one by one */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*91.7+b*233.3)*43758.5453;return v-Math.floor(v)}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var cw=26,ch=34,X=0,b=0;
  while(X<W){
   var n=4+Math.floor(rnd(b,1)*4),w=n*cw+18,h=H*(.45+.47*rnd(b,2)),top=H-h;
   x.fillStyle='rgba(233,239,254,.45)';x.fillRect(X,top,w,h);
   x.strokeStyle='rgba(127,166,251,.45)';x.lineWidth=1.2;x.strokeRect(X+.5,top+.5,w,h+2);
   for(var r=0;top+18+r*ch<H;r++)for(var i=0;i<n;i++){
    var s=rnd(b*17+i,r+5),k=((RM?0:t/11000)+s)%1,a=k<.05?k/.05:k<.38?1:k<.46?1-(k-.38)/.08:0,q=Math.floor(rnd(i+b,r*3)*4);
    var px=X+9+i*cw+6,py=top+18+r*ch;
    x.fillStyle='#fff';x.fillRect(px,py,14,18);
    if(a>0){x.globalAlpha=.8*a;x.fillStyle=['#F2C894','#F2C894','#7FD0D8','#7FA6FB'][q];x.fillRect(px,py,14,18);x.globalAlpha=1}
    x.strokeStyle='rgba(127,166,251,.4)';x.lineWidth=1;x.strokeRect(px+.5,py+.5,13,17);
   }
   X+=w+14;b++;
  }}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
