/* Contact page skies.
   CTSky(canvas): the first screen's sunrise, drawn on the graphics card at half size. set(0..1) raises the sun.
   CTOffice(canvas, hour): a small sky for one office, with the sun or moon where it is at that hour. Drawn once per call.
   Both stand still with prefers-reduced-motion. Without WebGL the CSS gradient behind the canvas stays. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var FS=`precision highp float;uniform vec2 r;uniform float t,p;
float h2(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 q=vec2((u.x-.5)*a,u.y);
 float R=a*1.15+.55,hz=mix(.10,.15,p);vec2 c=vec2(0.,hz-R);
 float d=length(q-c)-R,w=n(q*vec2(1.3,2.2)+vec2(t*.05,-t*.03))+.5*n(q*3.1-t*.04);
 float dd=max(0.,d+(w-.75)*.16*smoothstep(.02,.4,d));
 float sx=a*.24,sd=(q.x-sx)/(.62*a+.12),side=.28+.72*exp(-sd*sd);
 float g=mix(.8,1.06,p),k=dd/(side*g);
 vec3 col=mix(vec3(1.,.965,.89),vec3(1.,.85,.66),smoothstep(0.,.045,k));
 col=mix(col,vec3(1.,.90,.83),smoothstep(.045,.13,k));
 col=mix(col,vec3(.80,.93,.98),smoothstep(.12,.27,k));
 col=mix(col,vec3(.63,.77,1.),smoothstep(.25,.5,k));
 col=mix(col,vec3(.80,.88,1.),smoothstep(.5,.85,k));
 col=mix(col,vec3(.95,.97,1.),smoothstep(.8,1.5,k));
 float sy=c.y+sqrt(max(0.,R*R-sx*sx));vec2 s=vec2(sx,sy+mix(-.055,.10,p));float e=length(q-s),m=1./r.y;
 col=mix(col,vec3(1.,.90,.74),exp(-e*e*26.)*.75*g);
 col=mix(col,vec3(1.,.985,.94),exp(-e*e*150.)*.9);
 col=mix(col,vec3(1.,.995,.97),smoothstep(.066,.066-m*2.,e));
 vec3 G=mix(vec3(1.),mix(vec3(.80,.87,1.),vec3(1.,.88,.72),side*.8),exp(min(d,0.)*20.)*.75);
 col=mix(G,col,smoothstep(-m*1.5,m*1.5,d));
 gl_FragColor=vec4(col+(h2(gl_FragCoord.xy+fract(t))-.5)/128.,1.);}`;
window.CTSky=function(cv){
 var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'}),goal=0,p=0,on=false,raf=0,last=0,t0=performance.now(),U={};
 if(!gl)return {set:function(){}};
 var pg=gl.createProgram();
 [[gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]].forEach(function(s){var o=gl.createShader(s[0]);gl.shaderSource(o,s[1]);gl.compileShader(o);gl.attachShader(pg,o)});
 gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS)){cv.remove();return {set:function(){}}}
 gl.useProgram(pg);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 var l=gl.getAttribLocation(pg,'v');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 ['r','t','p'].forEach(function(k){U[k]=gl.getUniformLocation(pg,k)});
 function draw(now){gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.t,RM?4:4+(now-t0)/1000);gl.uniform1f(U.p,p);gl.drawArrays(gl.TRIANGLES,0,3)}
 function size(){var k=cv.clientWidth<700?1:.75;cv.width=Math.max(1,Math.round(cv.clientWidth*k));cv.height=Math.max(1,Math.round(cv.clientHeight*k));gl.viewport(0,0,cv.width,cv.height);draw(performance.now())}
 function tick(now){raf=0;if(!on)return;var dt=now-last;if(dt>30){last=now;p+=(goal-p)*(1-Math.exp(-Math.min(dt,80)/700));draw(now)}raf=requestAnimationFrame(tick)}
 new ResizeObserver(size).observe(cv);size();
 if(!RM)new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(tick)}).observe(cv);
 return {set:function(v){goal=v;if(RM){p=v;draw(0)}}}};

/* office skies: top, middle, low and horizon colour for each part of the day */
var DAY={night:[[23,44,80],[24,56,140],[56,106,248],[127,208,216]],dawn:[[150,186,255],[205,221,255],[255,226,196],[255,206,160]],day:[[128,172,255],[178,206,255],[222,234,255],[255,255,255]],dusk:[[132,170,250],[190,206,250],[250,214,170],[255,190,130]]};
window.CTPart=function(h){return h<5.5||h>=18.75?'night':h<8?'dawn':h<16.5?'day':'dusk'};
window.CTOffice=function(cv,h){
 var W=cv.clientWidth,H=cv.clientHeight,k=Math.min(2,devicePixelRatio||1),part=window.CTPart(h),S=DAY[part],x=cv.getContext('2d');if(!W)return;
 cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);
 function rgb(c,a){return 'rgba('+c.join(',')+','+a+')'}
 var R=W*1.5,top=H-W*.09,cy=top+R,g=x.createRadialGradient(W/2,cy,R,W/2,cy,R+top*1.05);
 [[0,3],[.1,2],[.42,1],[1,0]].forEach(function(s){g.addColorStop(s[0],rgb(S[s[1]],1))});x.fillStyle=g;x.fillRect(0,0,W,H);
 var night=part==='night',f=night?((h+24-18.75)%24)/10.75:(h-5.5)/13.25,sx=W*(.1+.8*f),sy=top-Math.sin(Math.PI*f)*top*(night?.5:.44)-4,rad=night?13:22;
 if(night){var q=7;for(var i=0;i<W/6;i++){q=(q*16807)%2147483647;var a=q/2147483647;q=(q*16807)%2147483647;var b=q/2147483647;x.fillStyle='rgba(255,255,255,'+(.15+.6*(1-b))*(1-b)+')';x.beginPath();x.arc(a*W,b*top*.85,i%7?.7:1.2,0,7);x.fill()}}
 var s=x.createRadialGradient(sx,sy,0,sx,sy,W*(night?.22:.42));s.addColorStop(0,night?'rgba(213,225,254,.5)':'rgba(255,244,222,.95)');s.addColorStop(.3,night?'rgba(127,164,252,.16)':'rgba(255,226,180,.4)');s.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=s;x.fillRect(0,0,W,H);
 x.fillStyle=night?'#F7F8FB':'#FFFFFF';x.beginPath();x.arc(sx,sy,rad,0,7);x.fill();
 x.fillStyle='#FFFFFF';x.beginPath();x.arc(W/2,cy,R,0,7);x.fill()};
})();
