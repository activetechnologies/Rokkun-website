/* White papers: a cover links to #<paper id>. The hash opens that paper's dialog, so each paper can be shared as a link. */
(function(){
var own=new RegExp(document.getElementById('main').dataset.personal,'i'),all=[].slice.call(document.querySelectorAll('.wp-d')),y=0;
function sync(){
 var id=location.hash.slice(1),d=all.filter(function(x){return x.id===id})[0];
 all.forEach(function(x){if(x!==d&&x.open)x.close()});
 if(d&&!d.open){d.showModal();d.scrollTop=0}
}
/* phones and tablets: slide the drawer down first, then close */
var small=matchMedia('(max-width:980px)'),still=matchMedia('(prefers-reduced-motion: reduce)');
function shut(d){
 if(!small.matches||still.matches){d.close();return}
 if(d.classList.contains('out'))return;
 d.classList.add('out');setTimeout(function(){d.close()},300);
}
function pull(d){
 var bar=d.querySelector('.wp-bar'),from=null,by=0;
 bar.addEventListener('pointerdown',function(e){if(!small.matches||e.target.closest('.wp-x'))return;from=e.clientY;by=0;bar.setPointerCapture(e.pointerId);d.classList.add('drag')});
 bar.addEventListener('pointermove',function(e){if(from===null)return;by=Math.max(0,e.clientY-from);d.style.transform='translateY('+by+'px)'});
 function end(){if(from===null)return;from=null;d.classList.remove('drag');if(by>90)shut(d);else d.style.transform=''}
 bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
}
function leave(){history.replaceState(null,'',location.pathname+location.search);scrollTo(0,y)}
document.querySelectorAll('.wp-wall a').forEach(function(a){a.addEventListener('click',function(e){
 e.preventDefault();y=scrollY;history.replaceState(null,'',a.getAttribute('href'));sync();
})});
all.forEach(function(d){
 d.querySelector('.wp-x').addEventListener('click',function(){shut(d)});pull(d);
 d.addEventListener('cancel',function(e){e.preventDefault();shut(d)});
 d.addEventListener('click',function(e){if(e.target===d)shut(d)});
 d.addEventListener('close',function(){d.classList.remove('out');d.style.transform='';if(location.hash.slice(1)===d.id)leave()});
 var f=d.querySelector('form'),i=f.elements.email,m=d.querySelector('.wp-msg');
 function say(t,bad){m.textContent=t;m.classList.toggle('bad',!!bad);if(bad)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')}
 i.addEventListener('input',function(){if(m.textContent)say('')});
 /* sending is not connected yet: the form checks the address and says so */
 f.addEventListener('submit',function(e){e.preventDefault();var v=i.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){say(m.dataset.bad,true);i.focus();return}
  if(own.test(v.split('@')[1])){say(m.dataset.own,true);i.focus();return}
  say(m.dataset.ok.replace('{email}',v))});
});
addEventListener('hashchange',sync);sync();

/* closing band: loose pages drifting slowly upward. Only while on screen; still with reduced motion. */
var c=document.getElementById('wpC');if(!c)return;
var x=c.getContext('2d'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,W,H,P,on=false,last=0;
function size(){var r=c.getBoundingClientRect(),q=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;c.width=W*q;c.height=H*q;x.setTransform(q,0,0,q,0,0);
 P=[];var n=Math.max(6,Math.round(W/84));for(var k=0;k<n;k++)P.push({x:(k+.5)*W/n,y:(k*.618%1)*(H+140)-70,w:36+k*7%4*7,a:((k*5%7)-3)*.05,v:5+k*3%5*1.6,b:k%5===2});draw()}
function draw(){x.clearRect(0,0,W,H);P.forEach(function(p){var h=p.w*1.414;x.save();x.translate(p.x,p.y);x.rotate(p.a);
 x.fillStyle=p.b?'#E9EFFE':'#fff';x.strokeStyle='rgba(127,166,251,.7)';x.lineWidth=1;x.fillRect(-p.w/2,-h/2,p.w,h);x.strokeRect(-p.w/2,-h/2,p.w,h);
 x.beginPath();[.2,.32,.44].forEach(function(t,j){x.moveTo(-p.w*.34,-h/2+h*t);x.lineTo(p.w*(j===2?.06:.34),-h/2+h*t)});x.stroke();x.restore()})}
function loop(t){if(!on)return;var dt=Math.min(50,t-last||16)/1000;last=t;P.forEach(function(p){p.y-=p.v*dt;if(p.y<-70)p.y=H+70});draw();requestAnimationFrame(loop)}
addEventListener('resize',size);size();
if(!RM)new IntersectionObserver(function(es){var v=es[0].isIntersecting;if(v&&!on){on=true;last=0;requestAnimationFrame(loop)}on=v}).observe(c);
})();
