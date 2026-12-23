/* closing band: payments flowing along lanes; now and then one is stopped, checked and let through */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*113.5+b*271.9)*43758.5453;return v-Math.floor(v)}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var gap=30,n=Math.ceil(H/gap)+1;
  for(var r=0;r<n;r++){
   var y=r*gap+14,A=9*Math.sin(r*.8);
   function Y(X){return y+A*Math.sin(X/W*6.2832+r*.35)}
   x.beginPath();for(var p=0;p<=W;p+=12)p?x.lineTo(p,Y(p)):x.moveTo(p,Y(p));x.strokeStyle='rgba(127,166,251,.28)';x.lineWidth=1.2;x.stroke();
   for(var i=0;i<5;i++){
    var L=9000+rnd(r,i)*7000,k=RM?rnd(i,r+3):((t/L+rnd(i,r+3))%1),hold=rnd(r*7+i,2)>.8,g=.25+.5*rnd(i,r*5),u=k,wait=0;
    if(hold){if(k<.4)u=k/.4*g;else if(k<.6){u=g;wait=1}else u=g+(k-.6)/.4*(1.05-g)}
    var X=u*(W+160)-80,w=hold?34:18+rnd(i,r)*26,h=10,Z=Y(X);
    var gr=x.createLinearGradient(X-70,0,X,0);gr.addColorStop(0,'rgba(127,166,251,0)');gr.addColorStop(1,wait?'rgba(242,200,148,.0)':'rgba(127,208,216,.6)');
    x.strokeStyle=gr;x.lineWidth=2;x.beginPath();x.moveTo(X-70,Y(X-70));x.lineTo(X,Z);x.stroke();
    x.beginPath();x.arc(X,Z,h/2,1.5708,4.7124);x.arc(X+w,Z,h/2,4.7124,1.5708);x.closePath();
    x.fillStyle=wait?'#F2C894':hold&&k>=.6?'#7FD0D8':['#A9BFFB','#7FA6FB','#C9D7FB'][Math.floor(rnd(i+4,r)*3)];x.fill();
    if(wait){x.beginPath();x.arc(X+w/2,Z,24,0,6.2832);x.strokeStyle='rgba(232,176,75,.7)';x.lineWidth=1.5;x.stroke()}
   }}}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
