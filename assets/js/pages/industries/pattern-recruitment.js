/* closing band: rows of people; a search passes over them and now and then someone stands out */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*37.9+b*211.7)*43758.5453;return v-Math.floor(v)}
 function man(X,Y,s){x.beginPath();x.arc(X,Y-s*.42,s*.27,0,6.2832);x.fill();x.beginPath();x.moveTo(X-s*.5,Y+s*.62);x.bezierCurveTo(X-s*.5,Y-.16*s+4,X+s*.5,Y-.16*s+4,X+s*.5,Y+s*.62);x.closePath();x.fill()}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var g=62,s=36,cols=Math.ceil(W/g)+2,rows=Math.ceil(H/70)+1,sw=RM?W*.8:((t/9000)%1.25)*(W+300)-150;
  for(var j=0;j<rows;j++)for(var i=0;i<cols;i++){
   var X=i*g-(j%2)*g/2,Y=j*70+22,r=rnd(i,j),d=sw-X+(j-rows/2)*18,near=Math.max(0,1-Math.abs(d)/90),pick=r>.86;
   var on=pick&&d>0?Math.min(1,d/60)*Math.max(0,1-(d-W*.55)/200):0;if(on>1)on=1;
   x.fillStyle='rgba(169,191,251,'+(.3+near*.45)+')';man(X,Y,s);
   if(on>0){var col=r>.95?'#F2C894':r>.9?'#7FD0D8':'#7FA6FB';x.globalAlpha=on;x.fillStyle=col;man(X,Y-on*5,s);x.strokeStyle='rgba(56,106,248,.65)';x.lineWidth=1.5;x.beginPath();x.arc(X,Y-on*5,s*.86,0,6.2832);x.stroke();x.globalAlpha=1}
  }}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
