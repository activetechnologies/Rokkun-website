/* closing band: floor plans that draw themselves, one flat after another, like an architect's sheet */
(function(){
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var c=document.getElementById('hcC'),x=c.getContext('2d'),W,H,D,vis=false,raf;
 function size(){if(W===c.clientWidth&&H===c.clientHeight)return;D=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*D;c.height=H*D;draw(performance.now())}
 function rnd(a,b){var v=Math.sin(a*83.1+b*197.3)*43758.5453;return v-Math.floor(v)}
 function line(a,b,k){x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k);x.stroke()}
 function draw(t){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  var w=168,h=122,g=18,cols=Math.ceil(W/(w+g))+1,rows=Math.ceil(H/(h+g))+1,ox=(W-cols*(w+g))/2;
  for(var i=0;i<cols;i++)for(var j=0;j<rows;j++){
   var X=ox+i*(w+g)+(j%2)*40-20,Y=j*(h+g)-24,k=RM?.7:((t/15000+rnd(i,j))%1),p=Math.min(1,k/.35),a=k<.85?1:1-(k-.85)/.15,m=w*(.36+.28*rnd(i,j+3)),n=h*(.38+.24*rnd(i+5,j));
   x.globalAlpha=1;x.strokeStyle='rgba(127,166,251,.22)';x.lineWidth=1;x.strokeRect(X+.5,Y+.5,w,h);
   var fill=Math.floor(rnd(i+2,j+8)*3),room=[[X,Y,m,h],[X+m,Y,w-m,n],[X+m,Y+n,w-m,h-n]][fill];
   if(k>.38){x.globalAlpha=a*Math.min(1,(k-.38)/.1)*.4;x.fillStyle=['#F2C894','#7FD0D8','#A9BFFB'][Math.floor(rnd(i,j+11)*3)];x.fillRect(room[0]+3,room[1]+3,room[2]-6,room[3]-6)}
   x.globalAlpha=a;x.strokeStyle='rgba(127,166,251,.85)';x.lineWidth=2.4;
   var s=[[[X,Y],[X+w,Y]],[[X+w,Y],[X+w,Y+h]],[[X+w,Y+h],[X+30,Y+h]],[[X,Y+h],[X,Y]],[[X+m,Y],[X+m,Y+n-26]],[[X+m,Y+n],[X+m,Y+h]],[[X+m,Y+n],[X+w,Y+n]]],q=p*s.length;
   for(var z=0;z<s.length;z++){var u=Math.max(0,Math.min(1,q-z));if(u>0)line(s[z][0],s[z][1],u)}
   if(p>=1){x.lineWidth=1.2;x.beginPath();x.moveTo(X+m,Y+n);x.arc(X+m,Y+n,26,-1.5708,-3.1416,true);x.stroke()}
   x.globalAlpha=1}
 }
 var half=matchMedia("(max-width:980px)").matches,odd=false; /* phones: every other frame, so scrolling stays smooth */
 function loop(t){if(!half||(odd=!odd))draw(t);if(vis)raf=requestAnimationFrame(loop)}
 size();addEventListener('resize',size);
 if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!vis){vis=true;raf=requestAnimationFrame(loop)}else if(!v){vis=false;cancelAnimationFrame(raf)}}).observe(c);
})();
