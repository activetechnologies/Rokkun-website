/* Contact page globe (canvas 2D): land as points, offices as pins, routes to headquarters as arcs, and a point of light
   that travels a route on request. Used twice: as the horizon behind the message box and as the map beside the offices.
   Draws only while on screen; with prefers-reduced-motion it draws once and jumps instead of turning. */
(function(){
'use strict';
var D=Math.PI/180,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var land=(function(){var s=atob(window.CT_LAND),b=new Uint8Array(s.length);for(var i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
 var u=new Uint16Array(b.buffer),v=new Float32Array(u.length/2*3);
 for(var k=0,j=0;k<u.length;k+=2){var p=vec(u[k+1]/100-90,u[k]/100-180);v[j++]=p[0];v[j++]=p[1];v[j++]=p[2]}return v})();
function vec(lat,lon){var a=lat*D,o=lon*D;return [Math.cos(a)*Math.sin(o),Math.sin(a),Math.cos(a)*Math.cos(o)]}
var STOPS=[[242,200,148],[127,208,216],[56,106,248]];
function mix(t){var i=t<.5?0:1,f=(t-i*.5)*2,a=STOPS[i],b=STOPS[i+1];return a.map(function(x,k){return Math.round(x+(b[k]-x)*f)}).join(',')}

window.CTGlobe=function(cv,o){
 var cx=cv.getContext('2d'),W=0,H=0,g={},lat=o.lat,lon=o.lon,tLat=lat,tLon=lon,on=false,raf=0,pulses=[],sel=o.sel||null,drag=null,last=0;
 var pins=o.offices.map(function(p){return {id:p.id,name:p.country,hq:p.hq,v:vec(p.lat,p.lon),lat:p.lat,lon:p.lon}});
 var hq=pins.filter(function(p){return p.hq})[0],routes=pins.filter(function(p){return !p.hq}).map(function(p){return {from:p,pts:arc(p.v,hq.v)}});
 function arc(a,b){var w=Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2]))),s=Math.sin(w),out=[],n=56;
  for(var i=0;i<=n;i++){var t=i/n,k1=Math.sin((1-t)*w)/s,k2=Math.sin(t*w)/s,h=1+w*o.lift*Math.sin(Math.PI*t);out.push([(a[0]*k1+b[0]*k2)*h,(a[1]*k1+b[1]*k2)*h,(a[2]*k1+b[2]*k2)*h])}return out}
 var so,co,sa,ca;
 function view(la,lo){so=Math.sin(lo*D);co=Math.cos(lo*D);sa=Math.sin(la*D);ca=Math.cos(la*D)}
 function pr(x,y,z){var x1=x*co-z*so,z1=x*so+z*co;return [g.x+x1*g.r,g.y-(y*ca-z1*sa)*g.r,y*sa+z1*ca]}
 function seen(p){if(p[2]>0)return true;var dx=p[0]-g.x,dy=p[1]-g.y;return dx*dx+dy*dy>g.r*g.r}
 function size(){var b=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!b.width)return;W=b.width;H=b.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);cx.setTransform(d,0,0,d,0,0);g=o.layout(W,H);draw(performance.now())}
 function draw(now){
  cx.clearRect(0,0,W,H);view(lat+(o.sway&&!RM?Math.sin(now/7000)*1.2:0),lon+(o.sway&&!RM?Math.sin(now/9000)*4:0));
  var gr=cx.createRadialGradient(g.x-g.r*.3,g.y-g.r*.5,g.r*.1,g.x,g.y,g.r);gr.addColorStop(0,'rgba(255,255,255,'+o.body+')');gr.addColorStop(1,'rgba(255,255,255,'+o.body*.45+')');
  cx.beginPath();cx.arc(g.x,g.y,g.r,0,7);cx.fillStyle=gr;cx.fill();cx.strokeStyle='rgba(56,106,248,.22)';cx.lineWidth=1;cx.stroke();
  var s=Math.max(1.5,g.r/o.dot);
  for(var band=0;band<3;band++){cx.fillStyle='rgba(20,61,178,'+[.16,.32,.5][band]+')';
   for(var i=0;i<land.length;i+=3){var x=land[i],y=land[i+1],z=land[i+2],z1=x*so+z*co,dz=y*sa+z1*ca;if(dz<=0)continue;var bn=dz<.3?0:dz<.6?1:2;if(bn!==band)continue;
    var py=g.y-(y*ca-z1*sa)*g.r;if(py>H+4)continue;var px=g.x+(x*co-z*so)*g.r;if(px<-4||px>W+4)continue;cx.fillRect(px-s/2,py-s/2,s,s)}}
  cx.lineCap='round';
  routes.forEach(function(r){var q=r.pts.map(function(p){return pr(p[0],p[1],p[2])});r.q=q;cx.lineWidth=2;
   for(var i=1;i<q.length;i++){if(!seen(q[i])||!seen(q[i-1]))continue;cx.strokeStyle='rgba('+mix(i/q.length)+',.85)';cx.beginPath();cx.moveTo(q[i-1][0],q[i-1][1]);cx.lineTo(q[i][0],q[i][1]);cx.stroke()}});
  pulses=pulses.filter(function(p){return now-p.t<p.d});
  pulses.forEach(function(p){var k=(now-p.t)/p.d;if(k<0)return;k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;var q=p.r.q,n=q.length-1;
   for(var j=0;j<16;j++){var f=(k-j*.006)*n;if(f<0)continue;var a=q[Math.floor(f)],b=q[Math.min(n,Math.floor(f)+1)],m=f%1;if(!seen(a))continue;
    cx.beginPath();cx.arc(a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,(p.big?6:4.5)*(1-j*.05),0,7);cx.fillStyle='rgba(20,61,178,'+(1-j*.06)+')';cx.fill()}});
  pins.forEach(function(p){var q=pr(p.v[0],p.v[1],p.v[2]);if(q[2]<=.02)return;var act=p.id===sel||(!sel&&p.hq);
   if(act&&!RM){var w=(now%2400)/2400;cx.beginPath();cx.arc(q[0],q[1],6+w*20,0,7);cx.strokeStyle='rgba(20,61,178,'+(.5*(1-w))+')';cx.lineWidth=1.5;cx.stroke()}
   cx.beginPath();cx.arc(q[0],q[1],act?6:5,0,7);cx.fillStyle=act?'#143DB2':'#172C50';cx.fill();cx.lineWidth=2.5;cx.strokeStyle='#fff';cx.stroke();
   if(o.labels&&W>=o.labels){var name=p.hq?'Bengaluru':p.name;cx.font='500 14px Inter,Arial,sans-serif';var tw=cx.measureText(name).width,lx=q[0]+14,ly=q[1];if(lx+tw+20>W)lx=q[0]-tw-34;
    cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(lx,ly-15,tw+20,30,4);cx.fill();cx.fillStyle='#172C50';cx.textBaseline='middle';cx.fillText(name,lx+10,ly+1)}})}
 function tick(now){raf=0;if(!on)return;var dt=Math.min(50,now-last);last=now;var k=1-Math.exp(-dt/260);
  if(!drag){lat+=(tLat-lat)*k;var dl=((tLon-lon+540)%360)-180;lon+=dl*k}
  draw(now);raf=requestAnimationFrame(tick)}
 function start(){if(on&&!raf&&!RM){last=performance.now();raf=requestAnimationFrame(tick)}}
 new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;start()}).observe(cv);
 new ResizeObserver(size).observe(cv);size();if(document.fonts)document.fonts.ready.then(function(){if(RM)draw(0)});
 if(o.drag){cv.style.touchAction='pan-y';
  cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,lat:lat,lon:lon};cv.setPointerCapture(e.pointerId);cv.classList.add('on')});
  cv.addEventListener('pointermove',function(e){if(!drag)return;lon=tLon=drag.lon-(e.clientX-drag.x)/g.r/D;lat=tLat=Math.max(-70,Math.min(70,drag.lat+(e.clientY-drag.y)/g.r/D));if(RM)draw(0)});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){drag=null;cv.classList.remove('on')})})}
 return {
  aim:function(id){var p=pins.filter(function(x){return x.id===id})[0];if(!p)return;sel=id;tLat=p.lat*.6+4;tLon=p.lon;if(RM){lat=tLat;lon=tLon;draw(0)}},
  pulse:function(big){if(RM)return;var r=routes[Math.floor(Math.random()*routes.length)];(big?routes:[r]).forEach(function(x,i){pulses.push({r:x,t:performance.now()+i*160,d:big?1900:1500,big:big})})}
 }};
})();
