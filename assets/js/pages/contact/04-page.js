/* Contact page: the office map with local times. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function brand(c,x0,y0,x1,y1){var g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#143DB2');g.addColorStop(1,'#386AF8');return g}

/* ---------- local times: on the map labels and on a small clock for each office ---------- */
var of=all('.ct-of');
function times(){var d=new Date();all('#offices time').forEach(function(e){var p={};new Intl.DateTimeFormat('en-GB',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:e.dataset.tz}).formatToParts(d).forEach(function(x){p[x.type]=x.value});
 e.textContent=p.hour+':'+p.minute+' '+p.dayPeriod.toLowerCase();var s=e.previousElementSibling;if(!s)return;
 s.querySelector('.h').setAttribute('transform','rotate('+(p.hour%12*30+p.minute/2)+' 24 24)');s.querySelector('.m').setAttribute('transform','rotate('+p.minute*6+' 24 24)')})}

/* how far each office is from the visitor's own time */
function mins(z,d){var p={};new Intl.DateTimeFormat('en-GB',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(d).forEach(function(x){p[x.type]=+x.value});return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)/6e4}
(function(){var d=new Date(),w=$('#ctOfs').dataset,me=mins(undefined,d);of.forEach(function(e){var n=mins(e.dataset.tz,d)-me,a=Math.abs(n),h=Math.floor(a/60),m=a%60;
 e.querySelector('.ct-df').textContent=n?(n>0?w.ahead:w.behind).replace('{t}',(h?h+' h':'')+(h&&m?' ':'')+(m?m+' min':'')):w.same})})();

/* ---------- map: land as a grid of dots, two degrees apart (Natural Earth 1:110m, public domain), 130W to 154E and 64N to 40S.
   Each row is a line of hex digits, one bit per dot. The same numbers place the markers in Offices.tsx. ---------- */
var LAND='fffff00680f0000007cffffffffffffffffc,ffffc03c007000000fcffffffffffffffffc,ffffc03c800000000fc7ffffffffffffff04,fffff01fc0000003058ffffffffffffffc00,ffffff3ff0000007041ffffffffffffff800,ffffff3ff800000d9fffffffffffffffff80,7ffffffff8000001bffffffffffffffffe80,2ffffffe8c000000fffffffffffffffffe80,1fffffff82000000fffffffffffffffffc80,1ffffffec0000000feff2f9ffffffffff800,1ffffffc0000000fe33e079ffffffffff180,1ffffff80000000784deffcfffffffffc100,1fffffe00000000f805bffcffffffff08100,0fffffe0000000030e81ffcffffffffcc600,07ffffe000000003fc045ffffffffff89e00,03ffff8000000007fe001ffffffffff83000,01ffff000000000fffdefffffffffffc0000,007f80800000000fffffffbffffffffc0000,00bf00800000003fffffdfcffffffff80000,005f00000000003fffffcfe83ffffff80000,000f01800000007fffffeffe0fffffe40000,000f0c20000000fffffff7fc0ff9fe000000,000798040000007ffffff3fc07e0fd000000,0001f8000000007ffffff3f003c0fe040000,00001e00000000fffffffbc003803e040000,000006000000007ffffffd0003803f040000,0000021e0000007ffffffe60018026010000,0000015fe000003fffffffc0014024000000,0000003ff000001fffffffc0004000010000,0000003ffe00000d0fffff80000058300000,0000003fff00000003ffff00000028700000,0000007fff00000003fffe00000030f40000,0000007fffc0000007fffc00000018f03000,0000007ffff8000003fff80000000cec5700,000000fffffe000001fff8000000040203c0,0000007fffff000001fff8000000038003e0,0000003ffffe000001fff8000000001101a0,0000003ffffc000000fff800000000000000,0000001ffffc000001fff840000000003880,0000001ffffc000001fff84000000001f8c0,00000007fff8000001fff1c000000003fcc0,00000003fff8000001ffe1c000000003ffc0,00000003fff8000000ffe1800000001ffff0,00000003ffe0000000ffe1800000003ffff0,00000003ff80000000ffc1000000003ffff8,00000003ff800000007f80000000003ffffc,00000007ff000000007f80000000003ffffc,00000007ff000000003f00000000001ffffc,00000007fe000000003e00000000001e0ff8,00000007f0000000000000000000001003f0,0000000ff8000000000000000000000001f0,0000000fc000000000000000000000000000'.split(','),COLS=142,map=$('#ctMap'),pins=all('.ct-pin'),K=map.getContext('2d'),W=0,H=0,dpr=1,dots=[],arcs=[],base=document.createElement('canvas'),r=1,T0=0,on=false,raf=0,last=0;
/* Still picture: every dot, coloured by daylight now (the sun's height above it, from the date and the time in UTC). */
function build(){dpr=Math.min(2,devicePixelRatio||1);W=map.clientWidth;H=map.clientHeight;if(!W)return;map.width=base.width=W*dpr;map.height=base.height=H*dpr;
 var s=W/COLS,every=s<4?2:1,D=new Date(),dec=-.4091*Math.cos((Date.UTC(D.getUTCFullYear(),D.getUTCMonth(),D.getUTCDate())-Date.UTC(D.getUTCFullYear(),0,0)+864e6)/864e5*2*Math.PI/365),noon=(D.getUTCHours()+D.getUTCMinutes()/60)*15-180,R=Math.PI/180;
 var at=pins.map(function(p){return [parseFloat(p.style.left)/100*W,parseFloat(p.style.top)/100*H]}),h=at[0];r=Math.max(.9,s*every*.24);dots=[];
 LAND.forEach(function(row,y){if(y%every)return;for(var x=0;x<COLS;x+=every)if(parseInt(row[x>>2],16)>>(3-x%4)&1){var la=(63-2*y)*R,lo=(2*x-129+noon)*R,px=(x+.5)*s,py=(y+.5)*H/LAND.length;
  dots.push([px,py,Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(lo)>0?1:0,Math.hypot(px-h[0],py-h[1])/W])}});
 var c=base.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);[1,0].forEach(function(lit){c.fillStyle=lit?'#7FA6FB':'#D3DAE6';c.beginPath();dots.forEach(function(d){if(d[2]===lit){c.moveTo(d[0]+r,d[1]);c.arc(d[0],d[1],r,0,7)}});c.fill()});
 arcs=at.slice(1).map(function(p){return [h,[(h[0]+p[0])/2,Math.min(h[1],p[1])-Math.abs(h[0]-p[0])*.14],p]});draw(RM?1e6:T0?performance.now()-T0:0)}
function along(a,t){var u=1-t;return [u*u*a[0][0]+2*u*t*a[1][0]+t*t*a[2][0],u*u*a[0][1]+2*u*t*a[1][1]+t*t*a[2][1]]}
function ease(k){k=Math.min(1,Math.max(0,k));return 1-Math.pow(1-k,3)}
/* t is milliseconds since the map came into view: land appears outwards from Bengaluru, the lines draw to each office,
   then a ripple leaves Bengaluru every six seconds and a signal runs along each line, out and back. */
function draw(t){var c=K,still=t>=1e6,reach=still?9:ease(t/1800)*1.05;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 c.save();if(reach<1){c.beginPath();c.arc(arcs[0][0][0],arcs[0][0][1],reach*W,0,7);c.clip()}c.drawImage(base,0,0,W,H);c.restore();
 if(!still){var w=(t%6000)/6000*1.1,fade=1-w/1.1;c.fillStyle='#386AF8';dots.forEach(function(d){var g=1-Math.abs(d[3]-w)/.05;if(g>0){c.globalAlpha=g*fade*.75;c.beginPath();c.arc(d[0],d[1],r*(1+g*.7),0,7);c.fill()}});c.globalAlpha=1}
 arcs.forEach(function(a,i){var g=still?1:ease((t-900-i*300)/1400),n=60;if(!g)return;c.strokeStyle=brand(c,a[2][0],0,a[0][0],0);c.lineWidth=2;c.lineCap='round';c.beginPath();
  for(var k=0;k<=n*g;k++){var p=along(a,k/n);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
  if(still||t<2800)return;var m=((t-2800)/(3600+i*900))%2,q=m>1?2-m:m;q=q*q*(3-2*q);
  for(var j=5;j>=0;j--){var z=along(a,Math.min(1,Math.max(0,q-(m>1?-1:1)*j*.012)));c.globalAlpha=j?.3-j*.05:1;c.fillStyle='#386AF8';c.beginPath();c.arc(z[0],z[1],j?3:4,0,7);c.fill()}c.globalAlpha=1})}
function tick(n){raf=0;if(!on)return;if(n-last>30){last=n;draw(n-T0)}raf=requestAnimationFrame(tick)}
new ResizeObserver(build).observe(map);
times();setInterval(function(){times();build()},20000);
if(!RM)new IntersectionObserver(function(e){on=e[e.length-1].isIntersecting;if(on){if(!T0)T0=performance.now();if(!raf)raf=requestAnimationFrame(tick)}},{threshold:.25}).observe($('#ctWorld').parentNode);
of.forEach(function(e,i){['mouseenter','mouseleave'].forEach(function(n){e.addEventListener(n,function(){pins[i].classList.toggle('on',n==='mouseenter')})})});

/* ---------- phones: the map is wider than its frame; choosing an office (tap or swipe) glides to it ---------- */
var world=$('#ctWorld'),frame=world.parentNode,tabs=[].slice.call($('#ctTabs').children),at=0,small=matchMedia('(max-width:820px)');
function glide(i,jump){var p=pins[i],w=world.offsetWidth,h=world.offsetHeight,fw=frame.clientWidth;if(!small.matches){world.style.transform='';return}
 var x=Math.min(0,Math.max(fw-w,fw/2-parseFloat(p.style.left)/100*w)),y=frame.clientHeight*.4-parseFloat(p.style.top)/100*h;
 if(jump)world.style.transition='none';world.style.transform='translate3d('+x+'px,'+y+'px,0)';if(jump){void world.offsetWidth;world.style.transition=''}}
function pickOffice(i){at=i;tabs.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});of.forEach(function(e,k){e.classList.toggle('on',k===i)});if(small.matches)pins.forEach(function(p,k){p.classList.toggle('on',k===i)});glide(i);
 if(!RM&&small.matches)of[i].animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'})}
tabs.forEach(function(b,i){b.addEventListener('click',function(){pickOffice(i)})});
/* the office cards take the shared swipe (ds/st-fold.js); a second one here would move two offices at once */
[frame].forEach(function(e){var x0=0,y0=0;e.addEventListener('touchstart',function(v){x0=v.touches[0].clientX;y0=v.touches[0].clientY},{passive:true});
 e.addEventListener('touchend',function(v){var dx=v.changedTouches[0].clientX-x0,dy=v.changedTouches[0].clientY-y0,n=at+(dx<0?1:-1);if(small.matches&&Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy)&&pins[n])pickOffice(n)},{passive:true})});
/* the first time it is seen, the map travels from the United States to Bengaluru */
var seen=RM;glide(RM?0:2,true);
new ResizeObserver(function(){glide(seen?at:2,true)}).observe(frame);
new IntersectionObserver(function(e,o){if(!e[e.length-1].isIntersecting)return;o.disconnect();seen=true;if(small.matches)pins[at].classList.add('on');glide(at)},{threshold:.5}).observe(frame);
})();
