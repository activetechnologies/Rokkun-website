(function(){var f=document.querySelector('#decide .dfork');if(!f)return;var sv=f.querySelector('.df-l'),card=f.querySelector('.df-card'),rows=f.querySelectorAll('.df-o li'),dots=f.querySelectorAll('.df-t i'),st=f.querySelector('.df-s'),pk=sv.querySelector('.pk');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E=function(t){return 1-Math.pow(1-t,3)};
function draw(){if(getComputedStyle(sv).display==='none')return;var R=sv.getBoundingClientRect(),c=card.getBoundingClientRect(),y0=c.top+c.height/2-R.top;
[0,1].forEach(function(i){var r=rows[i].querySelector('.df-ic').getBoundingClientRect(),y=r.top+r.height/2-R.top,d='M-24 '+y0+' C 44 '+y0+', 44 '+y+', 90 '+y;
['b','p'].forEach(function(k){var p=sv.querySelector('.'+k+(i+1));p.setAttribute('d',d);if(k==='p'){var L=p.getTotalLength();p.style.setProperty('--len',L);p.style.strokeDashoffset=L}})})}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
function travel(i){return new Promise(function(res){var p=sv.querySelector('.p'+(i+1));if(getComputedStyle(sv).display==='none'||!p.getAttribute('d')){setTimeout(res,400);return}var L=p.getTotalLength(),t0=performance.now(),D=1100;pk.style.fill=i?'#FFC44D':'#386AF8';pk.style.opacity=1;
(function step(n){var t=Math.min(1,(n-t0)/D),e=E(t),pt=p.getPointAtLength(L*e);pk.setAttribute('cx',pt.x);pk.setAttribute('cy',pt.y);p.style.strokeDashoffset=L*(1-e);if(t<1)requestAnimationFrame(step);else{pk.style.opacity=0;res()}})(t0)})}
var run=false,vis=false;
async function cycle(){if(run)return;run=true;var k=0;while(vis){var miss=(k%3===2);
 dots.forEach(function(d){d.className=''});st.className='df-s';st.innerHTML='<em>Checking targets</em>';rows.forEach(function(r){r.classList.remove('flash')});
 [0,1].forEach(function(i){var p=sv.querySelector('.p'+(i+1));p.style.strokeDashoffset=p.style.getPropertyValue('--len')});
 await wait(500);for(var j=0;j<4;j++){await wait(380);dots[j].className=(miss&&j===2)?'miss':'ok'}
 await wait(350);st.className='df-s '+(miss?'no':'met');st.innerHTML='<em>'+(miss?'3 of 4 targets met':'All 4 targets met')+'</em>';
 await wait(250);var i=miss?1:0;draw();await travel(i);rows[i].classList.add('flash');await wait(2600);k++}
 run=false}
function still(){dots.forEach(function(d){d.className='ok'});st.className='df-s met';st.innerHTML='<em>All 4 targets met</em>';var p=sv.querySelector('.p1');if(p)p.style.strokeDashoffset=0}
draw();addEventListener('resize',draw);document.fonts&&document.fonts.ready.then(draw);
if(RM){still();return}
new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)cycle()},{threshold:.35}).observe(f)})();
