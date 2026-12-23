/* Page 6 Next step (20 Dec 2026): "new growth". Unique to page 6, in place of the shared data mosaic.
   Faint outlines are the old system's parts. New lines grow up from the bottom, the way a strangler fig
   grows around its host; each part a line reaches turns into a new part. Parts no line reaches fade out
   (retired). Then small dots keep travelling up the lines. Standalone: works on desktop and phone. */
(function(){var sec=document.getElementById('contact'),cv=document.getElementById('vine');if(!sec||!cv||!cv.getContext)return;
 var x=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W=0,H=0,vines=[],parts=[],t=0,last=0,vis=false,started=false,
  RMv=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,
  FILL=['rgba(255,230,199,.75)','rgba(205,239,243,.8)','rgba(204,221,255,.75)'],EDGE=['#F2C894','#7FD0D8','#7FA6FB'],GROW=6,RET=1.4;
 function rnd(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646}}
 function ease(p){return p<0?0:p>1?1:1-Math.pow(1-p,3)}
 function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
 function build(){var R=rnd(97),wide=W>=700,cw=wide?92:66,ch=wide?60:44,g=wide?22:14,cols=Math.max(3,Math.floor((W+g)/(cw+g))),rows=Math.max(4,Math.floor((H+g)/(ch+g))),
   ox=(W-(cols*(cw+g)-g))/2,oy=(H-(rows*(ch+g)-g))/2;parts=[];
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){if(R()<.38)continue;parts.push({x:ox+c*(cw+g),y:oy+r*(ch+g),w:cw,h:ch,k:Math.floor(R()*3),l:1+Math.floor(R()*3),at:2})}
  var n=Math.max(3,Math.round(W/(wide?150:110)));vines=[];
  for(var i=0;i<n;i++){var x0=W*(i+.5)/n+(R()-.5)*30,a=18+R()*26,f=.006+R()*.006,ph=R()*6.3,b=6+R()*8,f2=.02+R()*.015,pts=[],stop=H*(.05+R()*.35),tw=[];
   for(var y=H+12;y>=stop;y-=6)pts.push([x0+a*Math.sin(y*f+ph)+b*Math.sin(y*f2+ph*2),y]);
   for(var q=0;q<3;q++){var j=Math.floor(pts.length*(.2+.25*q+R()*.1));if(j<pts.length)tw.push({j:j,s:R()<.5?-1:1,len:14+R()*12})}
   vines.push({p:pts,tw:tw,dl:R()*.18})}
  parts.forEach(function(o){vines.forEach(function(v){var N=v.p.length;for(var j=0;j<N;j++){var p=v.p[j];if(p[0]>o.x-6&&p[0]<o.x+o.w+6&&p[1]>o.y-6&&p[1]<o.y+o.h+6){var at=v.dl+(1-v.dl)*j/N;if(at<o.at)o.at=at;break}}})})}
 function size(){W=sec.clientWidth;H=sec.clientHeight;if(!W||!H)return;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);build();draw()}
 function draw(){x.clearRect(0,0,W,H);var p=RMv?1:ease(t/GROW),ret=RMv?1:Math.max(0,Math.min(1,(t-GROW)/RET));
  parts.forEach(function(o){var on=o.at<=1?Math.max(0,Math.min(1,(p-o.at)/.06)):0,off=o.at>1?ret:0;
   if(on<1){x.globalAlpha=(1-on)*(1-off*.7);rr(o.x,o.y,o.w,o.h,6);x.lineWidth=1;x.strokeStyle='rgba(23,44,80,.16)';x.setLineDash([3,3]);x.stroke();x.setLineDash([]);
    x.fillStyle='rgba(23,44,80,.09)';for(var l=0;l<o.l;l++)x.fillRect(o.x+10,o.y+10+l*9,o.w*(.55-l*.12),3)}
   if(on>0){x.globalAlpha=on;rr(o.x,o.y,o.w,o.h,6);x.fillStyle=FILL[o.k];x.fill();x.lineWidth=1;x.strokeStyle=EDGE[o.k];x.stroke();
    x.fillStyle='rgba(20,61,178,.28)';for(l=0;l<o.l;l++)x.fillRect(o.x+10,o.y+10+l*9,o.w*(.55-l*.12)*on,3)}});
  x.globalAlpha=1;var gr=x.createLinearGradient(0,H,0,0);gr.addColorStop(0,'#F2C894');gr.addColorStop(.5,'#7FD0D8');gr.addColorStop(1,'#386AF8');
  x.strokeStyle=gr;x.fillStyle='#386AF8';x.lineWidth=1.6;x.lineCap='round';
  vines.forEach(function(v){var N=v.p.length,m=Math.floor(N*Math.max(0,Math.min(1,(p-v.dl)/(1-v.dl))));if(m<2)return;
   x.beginPath();x.moveTo(v.p[0][0],v.p[0][1]);for(var j=1;j<m;j++)x.lineTo(v.p[j][0],v.p[j][1]);x.stroke();
   v.tw.forEach(function(w){if(w.j>=m)return;var a=v.p[w.j],gg=Math.min(1,(m-w.j)/18),L=w.len*gg;x.beginPath();x.moveTo(a[0],a[1]);x.quadraticCurveTo(a[0]+w.s*L,a[1]-L*.2,a[0]+w.s*L*.8,a[1]-L*.9);x.stroke();
    if(gg>=1){x.beginPath();x.arc(a[0]+w.s*L*.8,a[1]-L*.9,2.2,0,7);x.fill()}});
   var tip=v.p[m-1];x.beginPath();x.arc(tip[0],tip[1],2.6,0,7);x.fill();
   if(p>=1&&!RMv)for(var d=0;d<2;d++){var u=((t*.09+d*.5+v.dl*3)%1),k=Math.floor(u*(N-1)),pt=v.p[k];x.globalAlpha=Math.sin(u*Math.PI)*.9;x.beginPath();x.arc(pt[0],pt[1],2.4,0,7);x.fill();x.globalAlpha=1}})}
 function loop(n){requestAnimationFrame(loop);if(!vis)return;if(last)t+=Math.min(.05,(n-last)/1000);last=n;draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RMv||!('IntersectionObserver' in window)){t=GROW+RET;draw();return}
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0;if(vis&&!started){started=true;t=0}},{threshold:.15}).observe(sec);requestAnimationFrame(loop)})();
