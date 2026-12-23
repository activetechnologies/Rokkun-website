(function(){
var w=document.getElementById('cs8');if(!w)return;var S=document.getElementById('cs8s'),AG=S.querySelector('.cs8-ag'),GT=S.querySelector('.cs8-gt'),
ERP=S.querySelector('.cs8-erp'),TS=S.querySelector('.cs8-ts'),PIN=S.querySelector('.cs8-pin'),SO=S.querySelector('.cs8-so'),PG=AG.querySelector('.cs8-pg'),
TK=AG.querySelector('.cs8-tk'),D=[].slice.call(AG.querySelectorAll('.cs8-dt li')),SP=[].slice.call(w.querySelectorAll('.cs8-sp li')),
RM=matchMedia('(prefers-reduced-motion: reduce)').matches,CK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
var L={},EV=[],T=0,last=0,run=false,vis=false,raf=0,ix=0,PH=[0,6.0,9.0,12.4],END=19;
function lay(){var W=S.clientWidth;L.W=W;L.agL=Math.round(W*.27);L.agW=Math.round(Math.min(280,W*.25));L.agR=L.agL+L.agW;
 L.gx=Math.round(L.agR+(W-24-140-L.agR)/2);L.y=91;L.yl=244;
 AG.style.left=L.agL+'px';AG.style.width=L.agW+'px';GT.style.left=L.gx+'px';TS.style.width=(L.agL+L.agW*.5-24)+'px'}
function mv(k,x,y,d,o){if(!k)return;k.style.transitionDuration=(d||0)+'s';k.style.transform='translate('+x+'px,'+y+'px)'+(o&&o.s?' scale('+o.s+')':'');if(o&&o.op!=null)k.style.opacity=o.op}
function chip(id,inv,what){var k=document.createElement('div');k.className='cs8-k';k.id='k8'+id;
 k.innerHTML='<small>'+inv+' · '+what+'</small><p><em>Account pending</em></p><span class="rf">Right first time</span><span class="fg">Flagged at the check</span>';S.appendChild(k);mv(k,-190,L.y,0,{op:0});return k}
function $(id){return document.getElementById('k8'+id)}
function acct(k,h,c){if(!k)return;var p=k.querySelector('p');p.className=c||'';p.innerHTML=h}
function dot(i){D.forEach(function(d,j){d.classList.toggle('on',j===i)})}
function tick(am){var i=document.createElement('i');if(am)i.className='am';TK.appendChild(i);while(TK.children.length>48)TK.removeChild(TK.firstChild)}
function erp(){var n=S.querySelector('.cs8-n');n.textContent=(+n.textContent.replace(',','')+1).toLocaleString('en-US');ERP.classList.add('hit');setTimeout(function(){ERP.classList.remove('hit')},350)}
function at(t,f){EV.push([t,f])}
function flow(t,id,inv,what,code,o){o=o||{};
 at(t,function(){chip(id,inv,what)});
 at(t+.05,function(){mv($(id),24,L.y,.35,{op:1})});
 at(t+.45,function(){mv($(id),L.agL-188,L.y,.8)});
 at(t+1.25,function(){mv($(id),L.agL+20,L.y,.3,{op:0,s:.85});AG.classList.add('busy')});
 [0,1,2,3].forEach(function(i){at(t+1.3+i*.13,function(){dot(i);tick(o.bad&&i===2)})});
 at(t+1.85,function(){var k=$(id);acct(k,o.bad?code:CK+code,o.bad?'':'ok');mv(k,L.agR-40,L.y,0,{op:0,s:.85})});
 at(t+1.9,function(){mv($(id),L.agR+12,L.y,.3,{op:1});AG.classList.remove('busy');dot(-1)});
 at(t+2.2,function(){mv($(id),L.gx-88,L.y,.6)});
 if(o.bad){at(t+2.85,function(){var k=$(id);if(k)k.classList.add('flag');GT.classList.add('flag');acct(k,code,'bad')});return}
 at(t+2.85,function(){var k=$(id);if(o.good&&k)k.classList.add('good')});
 at(t+(o.good?3.6:3.0),function(){mv($(id),L.W-24-160-190,L.y,.6)});
 at(t+(o.good?4.2:3.6),function(){mv($(id),L.W-24-170,L.y,.3,{op:0,s:.85});erp()});
 at(t+(o.good?4.6:4.0),function(){var k=$(id);if(k)k.remove()})}
function pin(){D[2].classList.add('miss');var s=S.getBoundingClientRect(),dt=D[2].querySelector('i').getBoundingClientRect(),
  x1=dt.left-s.left+6,y1=AG.getBoundingClientRect().bottom-s.top,x2=L.gx-88,y2=L.yl+30,l=Math.min(x1,x2),W=Math.max(1,Math.abs(x2-x1)),H=Math.max(1,y2-y1);
  PIN.style.left=l+'px';PIN.style.top=y1+'px';PIN.style.width=W+'px';PIN.style.height=H+'px';
  PIN.querySelector('svg').setAttribute('viewBox','0 0 '+W+' '+H);
  PIN.querySelector('path').setAttribute('d','M'+(x1-l)+' 0 C '+(x1-l)+' '+H*.8+' '+(x2-l-80)+' '+H+' '+(x2-l)+' '+H);
  var sp=PIN.querySelector('span');sp.style.left=(x2-l)+'px';sp.style.top=(H+44)+'px';PIN.classList.add('on')}
function build(){EV=[];
 flow(.2,1,'INV-4121','Printer paper','Office supplies');
 flow(1.5,2,'INV-4122','Cloud hosting','IT services');
 flow(2.8,3,'INV-4127','12 laptops','Office supplies',{bad:1});
 at(6.2,function(){mv($(3),L.gx-88,L.yl,.6)});
 at(6.9,function(){var k=$(3);acct(k,'<s>Office supplies</s>IT equipment','ok');if(k)k.classList.remove('flag')});
 at(7.4,pin);
 at(9.2,function(){PIN.classList.remove('on');GT.classList.remove('flag');mv($(3),L.agL+L.agW*.5+16,L.yl+4,.8)});
 at(10.0,function(){mv($(3),L.agL+L.agW*.5-120,L.yl+20,.35,{op:0,s:.5});TS.classList.add('hit','add');S.querySelector('.cs8-tn').textContent='213'});
 at(10.4,function(){TS.classList.remove('hit');var k=$(3);if(k)k.remove();PG.classList.add('on');PG.style.setProperty('--w','0%')});
 at(10.5,function(){TS.classList.add('run')});
 at(10.5,function(){PG.style.setProperty('--w','100%')});
 at(12.1,function(){PG.classList.add('ok')});
 at(12.6,function(){SO.style.left=(L.agL+L.agW/2-100)+'px';SO.style.top='8px';SO.classList.add('on')});
 at(13.3,function(){AG.classList.add('v14','up');D[2].classList.remove('miss')});
 at(14.4,function(){AG.classList.remove('up')});
 at(14.2,function(){SO.classList.remove('on');PG.classList.remove('on','ok')});
 flow(14.0,4,'INV-4185','10 laptops','IT equipment',{good:1});
 EV.sort(function(a,b){return a[0]-b[0]})}
function reset(){[].slice.call(S.querySelectorAll('.cs8-k')).forEach(function(k){k.remove()});TK.innerHTML='';
 for(var i=0;i<20;i++)tick();AG.classList.remove('v14','up','busy');D.forEach(function(d){d.classList.remove('on','miss')});
 GT.classList.remove('flag');PIN.classList.remove('on');SO.classList.remove('on');PG.classList.remove('on','ok');PG.style.setProperty('--w','0%');TS.classList.remove('add','run','hit');
 S.querySelector('.cs8-tn').textContent='212';S.querySelector('.cs8-n').textContent='1,284';T=0;ix=0}
function steps(){var p=0;for(var i=0;i<4;i++)if(T>=PH[i])p=i;var nx=p<3?PH[p+1]:END;
 SP.forEach(function(s,j){s.classList.toggle('on',j===p);s.classList.toggle('dn',j<p)});SP[p].style.setProperty('--f',Math.min(100,(T-PH[p])/(nx-PH[p])*100)+'%')}
function adv(to){while(ix<EV.length&&EV[ix][0]<=to){EV[ix][1]();ix++}T=to;steps()}
function jump(t){S.classList.add('nt');reset();adv(t);void S.offsetWidth;S.classList.remove('nt')}
function loop(n){if(!run)return;var dt=Math.min(.1,(n-last)/1000);last=n;var t=T+dt;
 if(t>=END){reset();t=0}adv(t);raf=requestAnimationFrame(loop)}
function play(){if(run||RM||!vis)return;run=true;last=performance.now();raf=requestAnimationFrame(loop)}
function stop(){run=false;cancelAnimationFrame(raf)}
window.__cs8={jump:jump,stop:stop};
lay();build();reset();steps();
if(RM)jump(17.5);
SP.forEach(function(s,i){s.addEventListener('click',function(){stop();jump(PH[i]+.01);play()});
 s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();s.click()}})});
document.getElementById('cs8r').addEventListener('click',function(){stop();jump(0);play()});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){var t=T;stop();lay();build();jump(t);play()},200)});
new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)play();else stop()},{threshold:.35}).observe(S)})();
