/* closing band: rows of exam answer bubbles; in each row one answer fills in, row after row */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var gap=34,q=gap*5,cols=Math.ceil(W/q)+1,rows=Math.ceil(H/gap)+1,L=9000,ox=(W-cols*q)/2;
  for(var g=0;g<cols;g++)for(var r=0;r<rows;r++){
   var y=r*gap+gap/2,k=RM?.6:((t/L+rnd(g,1)-r/rows*.55)%1+1)%1,a=RM?(rnd(g,r)>.4?1:0):k<.06?k/.06:k<.62?1:k<.75?1-(k-.62)/.13:0;
   var pick=Math.floor(rnd(g+3,r+7)*4),cl=['#F2C894','#7FD0D8','#7FA6FB','#386AF8'][Math.floor(rnd(g+11,r)*4)];
   for(var o=0;o<4;o++){var px=ox+g*q+o*gap+gap/2;
    x.beginPath();x.arc(px,y,8,0,6.2832);x.strokeStyle='rgba(127,166,251,.34)';x.lineWidth=1.2;x.stroke();
    if(o===pick&&a>0){x.globalAlpha=.75*a;x.beginPath();x.arc(px,y,5.5*(.5+.5*a),0,6.2832);x.fillStyle=cl;x.fill();x.globalAlpha=1}}
  }}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
