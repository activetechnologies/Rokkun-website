/* closing band: pages of text; line after line is read, and now and then a clause is marked */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*61.7+b*149.3)*43758.5453;return v-Math.floor(v)}
 function bar(a,b,w,h){x.beginPath();x.arc(a+h/2,b+h/2,h/2,1.5708,4.7124);x.arc(a+w-h/2,b+h/2,h/2,4.7124,1.5708);x.closePath();x.fill()}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var pw=190,ph=236,g=22,cols=Math.ceil(W/(pw+g))+1,rows=Math.ceil(H/(ph+g))+1,ox=(W-cols*(pw+g))/2;
  for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){
   var X=ox+i*(pw+g),Y=j*(ph+g)-(i%2?90:30),k=RM?.75:((t/14000+rnd(i,j))%1),n=13,at=Math.min(1,k/.8)*n,fade=k>.9?(1-k)/.1:1;
   x.fillStyle='rgba(255,255,255,.75)';x.fillRect(X,Y,pw,ph);x.strokeStyle='rgba(127,166,251,.4)';x.lineWidth=1.2;x.strokeRect(X+.5,Y+.5,pw,ph);
   var m=3+Math.floor(rnd(i+3,j)*6),len=2+Math.floor(rnd(i,j+5)*2),col=rnd(i+9,j)>.5?'242,200,148':'127,208,216';
   for(var l=0;l<n;l++){
    var w=(l==m+len||rnd(i*9+j,l)>.86)?70+rnd(i,l)*40:pw-36-rnd(l,i+j)*22,y=Y+22+l*15.5,u=Math.max(0,Math.min(1,at-l)),mark=l>=m&&l<m+len;
    x.fillStyle='rgba(169,191,251,.32)';bar(X+16,y,w,5);
    if(u>0.05){x.globalAlpha=fade;if(mark){x.fillStyle='rgba('+col+',.38)';x.fillRect(X+11,y-5,(w+10)*u,15.5)}x.fillStyle=mark?'rgba(56,106,248,.75)':'rgba(127,166,251,.6)';bar(X+16,y,Math.max(6,w*u),5);x.globalAlpha=1}
   }}}
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
