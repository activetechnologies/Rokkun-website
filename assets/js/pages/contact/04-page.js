/* Contact page: the office map with local times. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(cv){var d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,c=cv.getContext('2d');cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);return {c:c,w:w,h:h}}
function brand(c,x0,y0,x1,y1){var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#F2C894');g.addColorStop(.5,'#7FD0D8');g.addColorStop(1,'#386AF8');return g}

/* ---------- local times: on the map labels and on a small clock for each office ---------- */
var of=all('.ct-of');
function times(){var d=new Date();all('#offices time').forEach(function(e){var p={};new Intl.DateTimeFormat('en-GB',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:e.dataset.tz}).formatToParts(d).forEach(function(x){p[x.type]=x.value});
 e.textContent=p.hour+':'+p.minute+' '+p.dayPeriod.toLowerCase();var s=e.previousElementSibling;if(!s)return;
 s.querySelector('.h').setAttribute('transform','rotate('+(p.hour%12*30+p.minute/2)+' 24 24)');s.querySelector('.m').setAttribute('transform','rotate('+p.minute*6+' 24 24)')})}

/* ---------- map: land as a grid of dots, two degrees apart (Natural Earth 1:110m, public domain), 130W to 154E and 64N to 40S.
   Each row is a line of hex digits, one bit per dot. The same numbers place the markers in Offices.tsx. ---------- */
var LAND='fffff00680f0000007cffffffffffffffffc,ffffc03c007000000fcffffffffffffffffc,ffffc03c800000000fc7ffffffffffffff04,fffff01fc0000003058ffffffffffffffc00,ffffff3ff0000007041ffffffffffffff800,ffffff3ff800000d9fffffffffffffffff80,7ffffffff8000001bffffffffffffffffe80,2ffffffe8c000000fffffffffffffffffe80,1fffffff82000000fffffffffffffffffc80,1ffffffec0000000feff2f9ffffffffff800,1ffffffc0000000fe33e079ffffffffff180,1ffffff80000000784deffcfffffffffc100,1fffffe00000000f805bffcffffffff08100,0fffffe0000000030e81ffcffffffffcc600,07ffffe000000003fc045ffffffffff89e00,03ffff8000000007fe001ffffffffff83000,01ffff000000000fffdefffffffffffc0000,007f80800000000fffffffbffffffffc0000,00bf00800000003fffffdfcffffffff80000,005f00000000003fffffcfe83ffffff80000,000f01800000007fffffeffe0fffffe40000,000f0c20000000fffffff7fc0ff9fe000000,000798040000007ffffff3fc07e0fd000000,0001f8000000007ffffff3f003c0fe040000,00001e00000000fffffffbc003803e040000,000006000000007ffffffd0003803f040000,0000021e0000007ffffffe60018026010000,0000015fe000003fffffffc0014024000000,0000003ff000001fffffffc0004000010000,0000003ffe00000d0fffff80000058300000,0000003fff00000003ffff00000028700000,0000007fff00000003fffe00000030f40000,0000007fffc0000007fffc00000018f03000,0000007ffff8000003fff80000000cec5700,000000fffffe000001fff8000000040203c0,0000007fffff000001fff8000000038003e0,0000003ffffe000001fff8000000001101a0,0000003ffffc000000fff800000000000000,0000001ffffc000001fff840000000003880,0000001ffffc000001fff84000000001f8c0,00000007fff8000001fff1c000000003fcc0,00000003fff8000001ffe1c000000003ffc0,00000003fff8000000ffe1800000001ffff0,00000003ffe0000000ffe1800000003ffff0,00000003ff80000000ffc1000000003ffff8,00000003ff800000007f80000000003ffffc,00000007ff000000007f80000000003ffffc,00000007ff000000003f00000000001ffffc,00000007fe000000003e00000000001e0ff8,00000007f0000000000000000000001003f0,0000000ff8000000000000000000000001f0,0000000fc000000000000000000000000000'.split(','),COLS=142,map=$('#ctMap'),pins=all('.ct-pin'),grow=RM?1:0;
function drawMap(){var f=fit(map),c=f.c,s=f.w/COLS,every=s<4?2:1,r=Math.max(.9,s*every*.24);c.clearRect(0,0,f.w,f.h);
 /* daylight now: the sun's height above each dot, from the date and the time in UTC */
 var D=new Date(),dec=-.4091*Math.cos((Date.UTC(D.getUTCFullYear(),D.getUTCMonth(),D.getUTCDate())-Date.UTC(D.getUTCFullYear(),0,0)+864e6)/864e5*2*Math.PI/365),noon=(D.getUTCHours()+D.getUTCMinutes()/60)*15-180,R=Math.PI/180;
 function day(x,y){var la=(63-2*y)*R,lo=(2*x-129+noon)*R;return Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(lo)>0}
 [1,0].forEach(function(lit){c.fillStyle=lit?'#7FA6FB':'#D3DAE6';c.beginPath();
 LAND.forEach(function(row,y){if(y%every)return;for(var x=0;x<COLS;x+=every)if(parseInt(row[x>>2],16)>>(3-x%4)&1&&+day(x,y)===lit){var px=(x+.5)*s,py=(y+.5)*f.h/LAND.length;c.moveTo(px+r,py);c.arc(px,py,r,0,7)}});c.fill()});
 var at=pins.map(function(p){return [parseFloat(p.style.left)/100*f.w,parseFloat(p.style.top)/100*f.h]}),h=at[0];
 at.slice(1).forEach(function(p){var mx=(h[0]+p[0])/2,my=Math.min(h[1],p[1])-Math.abs(h[0]-p[0])*.14,n=60;c.strokeStyle=brand(c,p[0],0,h[0],0);c.lineWidth=2;c.lineCap='round';c.beginPath();
  for(var i=0;i<=n*grow;i++){var t=i/n,u=1-t,x=u*u*h[0]+2*u*t*mx+t*t*p[0],y=u*u*h[1]+2*u*t*my+t*t*p[1];i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()})}
new ResizeObserver(drawMap).observe(map);
times();setInterval(function(){times();drawMap()},20000);
if(!RM)new IntersectionObserver(function(e,o){if(!e[e.length-1].isIntersecting)return;o.disconnect();var t0=performance.now();(function go(t){var k=Math.min(1,Math.max(0,(t-t0)/1400));grow=1-Math.pow(1-k,3);drawMap();if(k<1)requestAnimationFrame(go)})(t0)},{threshold:.4}).observe(map);
of.forEach(function(e,i){['mouseenter','mouseleave'].forEach(function(n){e.addEventListener(n,function(){pins[i].classList.toggle('on',n==='mouseenter')})})});
})();
