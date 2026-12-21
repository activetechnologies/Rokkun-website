window.DT={"states": [["Now · 10:42", ["182", "2.1", "88", "41"], ["", "", "", ""], "Live from the PLC, vibration sensor and maintenance log"], ["Forecast · next 14 days", ["184", "4.5", "91", "42"], ["", "hold", "", ""], "Bearing vibration reaches the alarm level in about 9 days"], ["What if · change in Sunday shutdown", ["192", "2.2", "90", "42"], ["hold", "", "", ""], "No line stop, about 6 hours of planned work"], ["Suggestion · for approval", ["174", "2.1", "85", "40"], ["ok", "", "", ""], "Once approved, the change is logged and its effect measured"]], "sg": "Change the drive-end bearing in Sunday’s shutdown", "whatif": null, "usesNoun": "machines", "nmodes": 4};
/* ===== Digital twin pages · desktop page parts (16 Dec 2026) ===== */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
function seen(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on();else if(off)off()})},{threshold:th||.3}).observe(el)}

/* hero: the line is mirrored, a forecast shows a queue building, a what-if clears it */
(function(){var c=$('#tw');if(!c)return;var rs=$$('.tw-r',c),hot=$('.tw-st li.hot',c),T=[],on=false,base=hot?hot.style.getPropertyValue('--l'):'';
 function set(l){if(!hot)return;hot.style.setProperty('--l',l);hot.querySelector('small').textContent=l}
 function reset(){c.classList.remove('fc','wf');rs.forEach(function(r){r.classList.remove('on')});set(base)}
 if(RM){rs.forEach(function(r){r.classList.add('on')});c.classList.add('wf');set('66%');return}
 function cycle(){T.forEach(clearTimeout);T=[];reset();rs[0].classList.add('on');
  T.push(setTimeout(function(){rs[1].classList.add('on');c.classList.add('fc');set('100%')},1800));
  T.push(setTimeout(function(){rs[2].classList.add('on');c.classList.remove('fc');c.classList.add('wf');set('66%')},4200));
  T.push(setTimeout(function(){if(on)cycle()},9000))}
 seen(c,function(){if(!on){on=true;cycle()}},function(){on=false;T.forEach(clearTimeout)},.2)})();

/* what a twin does: four modes, auto-advancing every 7s, pause on hover and with the control */
(function(){var L=$('.tv-list');if(!L||!window.DT)return;var bs=$$('button',L),card=$('#twv'),fl=$$('.tv-fl li',card),tg=$$('.tv-tg li',card),lab=$('#tvLab'),ft=$('#tvF'),of=$('#tvOf'),pb=$('#tvP'),sgT=$('#tvSgT');
 var S=DT.states,n=bs.length,k=0,t0=0,acc=0,raf=0,hover=false,paused=false,vis=false,T=0,D=7000;
 var PAUSE=pb.innerHTML,PLAY='<svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 3.5v9l7-4.5z"/></svg>';
 sgT.textContent=DT.sg;
 function show(i){k=(i+n)%n;bs.forEach(function(b,j){b.setAttribute('aria-selected',j===k);b.tabIndex=j===k?0:-1;b.style.setProperty('--p',j===k?(RM||paused?1:0):1)});
  var s=S[k];lab.textContent=s[0];ft.textContent=s[3];of.textContent=(k+1)+' of '+n;
  fl.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('i').style.height=s[1][j]+'%';li.querySelector('small').textContent=s[1][j]+'%'});
  tg.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('em').textContent=s[1][j];var pt=$('.sch-p[data-p="'+li.dataset.p+'"]',card);if(pt)pt.setAttribute('class','sch-p'+(pt.dataset.k?' k':'')+(s[2][j]?' '+s[2][j]:''))});
  clearTimeout(T);card.classList.toggle('sg',k===n-1);card.classList.remove('ap');if(k===n-1)T=setTimeout(function(){card.classList.add('ap')},RM?0:1800);acc=0;t0=performance.now()}
 function tick(now){raf=requestAnimationFrame(tick);if(!vis||hover||paused||RM){t0=now;return}acc+=now-t0;t0=now;var b=bs[k];b.style.setProperty('--p',Math.min(1,acc/D));if(acc>=D)show(k+1)}
 bs.forEach(function(b,i){b.addEventListener('click',function(){show(i)});b.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();show(k+d);bs[k].focus()})});
 $$('.tv-b[data-d]').forEach(function(b){b.addEventListener('click',function(){show(k+(+b.dataset.d))})});
 pb.addEventListener('click',function(){paused=!paused;pb.innerHTML=paused?PLAY:PAUSE;pb.setAttribute('aria-label',paused?'Play':'Pause');bs[k].style.setProperty('--p',paused?1:Math.min(1,acc/D))});
 var sec=$('#twin');sec.addEventListener('pointerenter',function(){hover=true});sec.addEventListener('pointerleave',function(){hover=false});
 sec.addEventListener('focusin',function(){hover=true});sec.addEventListener('focusout',function(){hover=false});
 $$('a.mfit[data-opt]').forEach(function(a){a.addEventListener('click',function(){var i=+a.dataset.opt;setTimeout(function(){show(i)},350)})});
 show(0);seen(card,function(){vis=true},function(){vis=false},.25);raf=requestAnimationFrame(tick)})();

/* what we do samples (play when their panel is on screen) */
(function(){var v1=$('.dv1');if(v1){var ems=$$('em',v1),n=$('#dv1n'),T=[],TK='<svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>';
  var run=function(){T.forEach(clearTimeout);T=[];ems.forEach(function(e){e.className='fz';e.textContent='Checking'});n.textContent='0 of '+ems.length+' fresh';
   ems.forEach(function(e,i){T.push(setTimeout(function(){e.className='fz ok';e.innerHTML=TK+e.dataset.ok;n.textContent=(i+1)+' of '+ems.length+' fresh'},RM?0:500+i*520))})};
  seen(v1,run,function(){T.forEach(clearTimeout)},.4)}
 var v2=$('.dv2');if(v2)seen(v2,function(){v2.classList.add('go')},function(){if(!RM)v2.classList.remove('go')},.4);
 var v3=$('.dv3');if(v3){var a=$('#dv3a'),T3=0;seen(v3,function(){clearTimeout(T3);v3.classList.remove('ok');a.classList.remove('on');a.textContent='Approve';
   T3=setTimeout(function(){a.classList.add('on');a.textContent='Approved';v3.classList.add('ok')},RM?0:1800)},function(){clearTimeout(T3)},.4)}})();

/* what-if: a small sample model of the line (illustrative figures) */
(function(){var c=$('#wi');if(!c||!window.DT)return;var W=DT.whatif,I=W.inputs,ctl=[],bars=$$('#wiBars li');
 I.forEach(function(inp,k){var el=$('#wi'+k);ctl.push(el);
  if(inp.type==='range'){var v=$('#wi'+k+'v');var paint=function(){var f=(el.value-el.min)/(el.max-el.min)*100;el.style.setProperty('--f',f+'%');v.textContent=inp.fmt.replace('{v}',el.value)};el.addEventListener('input',function(){paint();calc()});el._paint=paint;paint()}
  else if(inp.type==='seg'){var bs=$$('button',el),ind=$('i',el);var setS=function(val){bs.forEach(function(b,j){var on=b.dataset.v==val;b.setAttribute('aria-pressed',on);if(on)ind.style.setProperty('--k',j)});el.dataset.v=val};
   bs.forEach(function(b){b.addEventListener('click',function(){setS(b.dataset.v);calc()})});el._set=setS;setS(inp.value)}
  else{el.addEventListener('click',function(){el.setAttribute('aria-checked',el.getAttribute('aria-checked')!=='true');calc()})}});
 function get(){var o={grow:0,mult:1,sw:false};I.forEach(function(inp,k){var el=ctl[k];if(inp.type==='range')o.grow=+el.value;else if(inp.type==='seg')o.mult=+el.dataset.v;else o.sw=el.getAttribute('aria-checked')==='true'});return o}
 function model(o){var d=W.base*(1+o.grow/100),caps=W.caps.map(function(x,i){var c=x;if(i===W.seg_station)c*=o.mult;if(o.sw&&i===W.sw_station)c*=W.sw_factor;return c});
  var B=Math.min.apply(null,caps),bi=caps.indexOf(B),ship=Math.min(d,B*1.10),ot=Math.max(0,Math.min(d,B*1.10)-B)/W.uph;
  return {loads:caps.map(function(x){return d/x}),ontime:Math.min(98,Math.round(98*ship/d)),ot:Math.round(ot),bi:bi,bl:d/B}}
 var base=model({grow:I[0].value||0,mult:(I[1]||{}).value||1,sw:false});
 var o0=$('#wo0'),o1=$('#wo1'),o2=$('#wo2'),d0=$('#wo0d'),d1=$('#wo1d'),d2=$('#wo2d');
 function delta(el,v,unit,goodUp){el.className='';if(!v){el.textContent='Same as the plan';return}el.textContent=(v>0?'+':'−')+Math.abs(v)+unit+' vs the plan';el.className=(v>0)===goodUp?'up':'dn'}
 function calc(){var r=model(get());o0.textContent=r.ontime+'%';o1.textContent=r.ot+' h';
  var bn=r.bl>0.9;o2.textContent=bn?W.stations[r.bi]:'None';d2.textContent=bn?Math.round(r.bl*100)+'% loaded':'Every station under 90%';d2.className=bn&&r.bl>1?'dn':'';
  delta(d0,r.ontime-base.ontime,' pts',true);delta(d1,r.ot-base.ot,' h',false);
  bars.forEach(function(li,i){var l=r.loads[i];li.classList.toggle('bn',bn&&i===r.bi);li.querySelector('em').style.setProperty('--w',Math.min(100,l*100)+'%');li.querySelector('b').textContent=Math.round(l*100)+'%'})}
 $('#wiRs').addEventListener('click',function(){I.forEach(function(inp,k){var el=ctl[k];if(inp.type==='range'){el.value=inp.value;el._paint()}else if(inp.type==='seg')el._set(inp.value);else el.setAttribute('aria-checked','false')});calc()});
 calc()})();

/* where it pays back: filter chips move matching rows to the top (FLIP) */
(function(){var f=$('.us-f');if(!f)return;var bs=$$('button',f),ind=$('i',f),ul=$('#usL'),cnt=$('#usC'),lis=$$('li',ul);
 function apply(g,j){bs.forEach(function(b,i){b.setAttribute('aria-pressed',i===j)});ind.style.setProperty('--k',j);
  var first=new Map(lis.map(function(li){return [li,li.getBoundingClientRect().top]}));
  var on=lis.filter(function(li){return g==='all'||li.dataset.g.split(' ').indexOf(g)>-1});
  var ord=on.concat(lis.filter(function(li){return on.indexOf(li)<0}));ord.forEach(function(li){li.classList.toggle('off',on.indexOf(li)<0);ul.appendChild(li)});
  ord.forEach(function(li,i){li.querySelector('small').textContent=('0'+(i+1)).slice(-2)});
  cnt.textContent=g==='all'?'':on.length+' of '+lis.length+' '+((window.DT&&DT.usesNoun)||'decisions')+' apply to '+bs[j].textContent.toLowerCase()+'.';
  if(!RM)lis.forEach(function(li){var d=first.get(li)-li.getBoundingClientRect().top;if(d)li.animate([{transform:'translateY('+d+'px)'},{transform:'none'}],{duration:450,easing:E})})}
 bs.forEach(function(b,j){b.addEventListener('click',function(){apply(b.dataset.f,j)})})})();

/* problem strip: figures count up */
(function(){$$('[data-dtc]').forEach(function(el){var t=el.dataset.dtc;if(!/^\d+$/.test(t)||RM)return;el.textContent='0';
 seen(el,function(){if(el._d)return;el._d=1;var to=+t,t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)},null,.6)})})();

/* closing band: live lines and their twins, tracking each other */
(function(){var sec=$('#contact'),cv=$('#dtwC');if(!sec||!cv)return;var x=cv.getContext('2d'),W=0,H=0,dpr=Math.min(2,devicePixelRatio||1),vis=false,raf=0,t=0,last=0;
 function size(){W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);draw()}
 function y0(i,px,tt){return Math.sin(px*.006+tt*.6+i*1.7)*14+Math.sin(px*.017-tt*.9+i)*7+Math.sin(px*.0023+i*2.1)*10}
 function draw(){x.clearRect(0,0,W,H);var rows=Math.max(4,Math.round(H/70)),gap=H/(rows+.5);
  for(var i=0;i<rows;i++){var cy=gap*(i+.75),lag=.5+.45*Math.sin(t*.35+i*1.3);
   x.setLineDash([]);x.lineWidth=1.5;x.strokeStyle='rgba(169,194,252,.85)';x.beginPath();for(var px=0;px<=W;px+=6){var yy=cy+y0(i,px,t);px?x.lineTo(px,yy):x.moveTo(px,yy)}x.stroke();
   x.setLineDash([5,6]);x.strokeStyle='rgba(127,208,216,.95)';x.beginPath();for(px=0;px<=W;px+=6){yy=cy+y0(i,px,t-lag*.8)+4;px?x.lineTo(px,yy):x.moveTo(px,yy)}x.stroke();
   x.setLineDash([]);for(var k=0;k<4;k++){var nx=((k+.5)/4*W+i*53+t*30)%W,ny=cy+y0(i,nx,t),a=.35+.65*Math.max(0,Math.sin(t*1.4+k+i));x.fillStyle='rgba(56,106,248,'+(.25+a*.5)+')';x.beginPath();x.arc(nx,ny,2.6,0,7);x.fill()}}}
 function loop(n){raf=requestAnimationFrame(loop);if(!vis)return;if(last)t+=Math.min(.05,(n-last)/1000);last=n;draw()}
 size();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,150)});
 if(RM)return;new IntersectionObserver(function(es){vis=es[0].isIntersecting;last=0},{threshold:.05}).observe(sec);raf=requestAnimationFrame(loop)})();

/* under the hood and size table: draw their lines once on entry */
(function(){[$('#hd'),$('.sz')].forEach(function(el){if(!el)return;if(RM){el.classList.add('in');return}seen(el,function(){el.classList.add('in')},null,.25)})})();
})();

/* ===== Digital twin, asset page v2 parts (16 Dec 2026) ===== */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,EZ=function(k){return 1-Math.pow(1-k,3)};
function seen(el,on,off,th){if(!el)return;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on();else if(off)off()})},{threshold:th||.3}).observe(el)}

/* before / after: drag the divider; it sweeps once on entry to show it moves */
(function(){var b=$('#ba');if(!b)return;var r=$('.ba-in',b),moved=false;
 function set(v){b.style.setProperty('--x',v+'%');b.dataset.side=v>50?'wo':'tw'}
 r.addEventListener('input',function(){moved=true;set(r.value)});
 if(RM)return;seen(b,function(){if(b._d||moved)return;b._d=1;var K=[[52,18,900],[18,84,1300],[84,52,900]],i=0;
  (function step(){if(moved||i>=K.length)return;var a=K[i][0],z=K[i][1],d=K[i][2],t0=performance.now();i++;
   (function f(n){if(moved)return;var k=Math.min(1,(n-t0)/d),v=a+(z-a)*EZ(k);set(v);r.value=Math.round(v);if(k<1)requestAnimationFrame(f);else setTimeout(step,150)})(t0)})()},null,.5)})();

/* run, grow, transform: expanding panels */
(function(){var w=$('#xp3s');if(!w)return;var cs=$$('.xp3',w);
 function open(i,user){var col=getComputedStyle(w).flexDirection!=='row',was=cs[i].classList.contains('on');if(col&&was&&user){cs[i].classList.remove('on');$('.xp3-b',cs[i]).setAttribute('aria-expanded',false);return}cs.forEach(function(c,j){c.classList.toggle('on',j===i);$('.xp3-b',c).setAttribute('aria-expanded',j===i)});
  if(col&&user)setTimeout(function(){var r=cs[i].getBoundingClientRect();if(r.top<80||r.top>innerHeight*.6)scrollTo({top:r.top+scrollY-90,behavior:RM?'auto':'smooth'})},480)}
 cs.forEach(function(c,i){var b=$('.xp3-b',c);b.addEventListener('click',function(){open(i,true)});
  b.addEventListener('keydown',function(e){var d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();var n=(i+d+cs.length)%cs.length;open(n);$('.xp3-b',cs[n]).focus()})});
 function fit(){if(getComputedStyle(w).flexDirection!=='row'){w.style.minHeight='';return}var m=0;cs.forEach(function(c){var on=c.classList.contains('on');var h=$('.xp3-b',c).offsetHeight+$('.xp3-in',c).scrollHeight;if(on||1)m=Math.max(m,h)});w.style.minHeight=Math.max(m,420)+'px'}
 if(document.fonts)document.fonts.ready.then(fit);var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,150)});fit()})();

/* what a twin does: steps scroll past, the pinned machine card follows */
(function(){var sc=$('#sc');if(!sc||!window.DT)return;var st=$$('.sc-s',sc),card=$('#scC'),lab=$('#scL'),ft=$('#scF'),dots=$$('.sc-d i',card),tg=$$('.sc-tg li',card),L=$('.sc-l',sc),S=DT.states,k=-1,T=0;
 var sgb=$('.sc-sg b',card);if(sgb&&DT.sg)sgb.textContent=DT.sg;
 function show(i){if(i===k)return;k=i;var s=S[i];st.forEach(function(e,j){e.classList.toggle('on',j===i)});dots.forEach(function(d,j){d.classList.toggle('on',j<=i)});
  var gp=$$('.sc-g',card),kd=$('#scK',card);gp.forEach(function(g,j){g.classList.toggle('on',j===i)});lab.textContent=gp[i]?gp[i].dataset.t:s[0];if(kd&&gp[i])kd.textContent=gp[i].dataset.kd;$$('.sc-st li',card).forEach(function(l,j){l.classList.toggle('on',j===i);l.classList.toggle('dn',j<i)});L.style.setProperty('--p',((i+1)/st.length*100)+'%');
  tg.forEach(function(li,j){li.className=s[2][j]||'';li.querySelector('em').textContent=s[1][j];var pt=$('.sch-p[data-p="'+li.dataset.p+'"]',card);if(pt)pt.setAttribute('class','sch-p'+(pt.dataset.k?' k':'')+(s[2][j]?' '+s[2][j]:''))});
  }
 var vs=$$('.sc-v',sc);vs.forEach(function(bt,j){bt.addEventListener('click',function(){show(j)});bt.addEventListener('keydown',function(ev){var d=ev.key==='ArrowDown'||ev.key==='ArrowRight'?1:ev.key==='ArrowUp'||ev.key==='ArrowLeft'?-1:0;if(!d)return;ev.preventDefault();var n=(j+d+vs.length)%vs.length;show(n);vs[n].focus()})});
 var _sh=show;show=function(i){_sh(i);vs.forEach(function(bt,j){bt.classList.toggle('on',j===i);bt.setAttribute('aria-selected',j===i?'true':'false');bt.tabIndex=j===i?0:-1});card.classList.remove('flash');void card.offsetWidth;card.classList.add('flash')};
 var NM=$$('.sc-dt .sc-dn',card).map(function(e){return e.textContent.split('·').pop().trim()});
 var _sh2=show;show=function(i){_sh2(i);var n=$('#scN',sc),x=$('#scNx',sc);if(n)n.textContent='0'+(i+1);if(x)x.textContent=i<vs.length-1?'Next: '+NM[i+1]:'Back to: '+NM[0]};
 $$('.sc-nb',sc).forEach(function(b){b.addEventListener('click',function(){var c=vs.findIndex(function(v){return v.classList.contains('on')});show((c+ +b.dataset.d+vs.length)%vs.length)})});
 $$('.sc-st button',card).forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.k)})});
 $$('.sg4-a[data-opt]').forEach(function(a){a.addEventListener('click',function(e){if(!st[+a.dataset.opt])return;e.preventDefault();show(+a.dataset.opt);sc.scrollIntoView({behavior:RM?'auto':'smooth'})})});
 show(0)})();

/* under the hood: beams between real boxes, redrawn on resize; packets travel while on screen */
(function(){var fw=$('#fw');if(!fw)return;var sv=$('#fwS'),NS='http://www.w3.org/2000/svg',ins=$$('.fw-n.i',fw),outs=$$('.fw-n.o',fw),core=$('.fw-core',fw),caps=JSON.parse(fw.dataset.caps),T=$('#fwT'),D=$('#fwD'),P=[],vis=false,raf=0,pk=[],last=0;
 function mk(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
 function draw(){sv.innerHTML='';P=[];var R=fw.getBoundingClientRect(),c=core.getBoundingClientRect();
  function rel(r){return {l:r.left-R.left,r:r.right-R.left,m:r.top-R.top+r.height/2}}
  var cc=rel(c);
  var V=ins[0].getBoundingClientRect().bottom<=c.top+1,cw=c.width,ct=c.top-R.top,cb=c.bottom-R.top,cl=c.left-R.left;
  var bi=ins.map(function(n){return n.getBoundingClientRect()}),bo=outs.map(function(n){return n.getBoundingClientRect()}),gi={l:Math.min.apply(null,bi.map(function(r){return r.left}))-R.left,b:Math.max.apply(null,bi.map(function(r){return r.bottom}))-R.top},go={l:Math.min.apply(null,bo.map(function(r){return r.left}))-R.left,t:Math.min.apply(null,bo.map(function(r){return r.top}))-R.top};gi.w=Math.max.apply(null,bi.map(function(r){return r.right}))-R.left-gi.l;go.w=Math.max.apply(null,bo.map(function(r){return r.right}))-R.left-go.l;
  function H(x1,y1,x2,y2){var mx=(x1+x2)/2;return 'M'+x1+' '+y1+'C'+mx+' '+y1+' '+mx+' '+y2+' '+x2+' '+y2}
  function Vt(x1,y1,x2,y2){var my=(y1+y2)/2;return 'M'+x1+' '+y1+'C'+x1+' '+my+' '+x2+' '+my+' '+x2+' '+y2}
  ins.forEach(function(n,i){var r=n.getBoundingClientRect(),a=rel(r),f=(i+.5)/ins.length,d=V?Vt(gi.l+gi.w*f,gi.b,cl+cw*(.2+.6*f),ct):H(a.r,a.m,cc.l,cc.m-30+60*i/(ins.length-1));var p=mk('path',{d:d,class:'ln'});sv.appendChild(p);P.push({p:p,from:n,to:core,len:p.getTotalLength()})});
  outs.forEach(function(n,i){var r=n.getBoundingClientRect(),a=rel(r),f=(i+.5)/outs.length,d=V?Vt(cl+cw*(.2+.6*f),cb,go.l+go.w*f,go.t):H(cc.r,cc.m-24+48*i/(outs.length-1),a.l,a.m);var p=mk('path',{d:d,class:'ln'});sv.appendChild(p);P.push({p:p,from:core,to:n,len:p.getTotalLength(),out:1})});
  pk=[];var g=mk('g',{});sv.appendChild(g);
  for(var i=0;i<6;i++){var c0=mk('circle',{r:4.5,class:'pk'+(i%3===2?' tr':''),cx:-9999,cy:-9999});g.appendChild(c0);pk.push({c:c0,t:-i*.55,path:null})}var se=$('.sel',fw);if(se)P.forEach(function(x){x.p.classList.toggle('on',x.from===se||x.to===se||se===core)})}
 function pick(o){var ins_=P.filter(function(x){return !x.out}),outs_=P.filter(function(x){return x.out});o.a=ins_[Math.floor(Math.random()*ins_.length)];o.b=outs_[Math.floor(Math.random()*outs_.length)]}
 function flash(el){el.classList.add('fsh');setTimeout(function(){el.classList.remove('fsh')},400)}
 function loop(n){raf=requestAnimationFrame(loop);if(!vis||!P.length)return;var dt=last?Math.min(.05,(n-last)/1000):0;last=n;
  pk.forEach(function(o){o.t+=dt*.55;if(o.t<0){o.c.setAttribute('cx',-9999);return}if(!o.a)pick(o);var seg,k;
   if(o.t<1){seg=o.a;k=EZ(o.t)}else if(o.t<1.25){if(!o.f1){o.f1=1;flash(core)}o.c.setAttribute('cx',-9999);return}else if(o.t<2.25){seg=o.b;k=EZ(o.t-1.25)}else{if(!o.f2){o.f2=1;flash(o.b.to)}o.t=-Math.random()*.8;o.a=o.b=null;o.f1=o.f2=0;o.c.setAttribute('cx',-9999);return}
   var pt=seg.p.getPointAtLength(seg.len*k);o.c.setAttribute('cx',pt.x);o.c.setAttribute('cy',pt.y)})}
 function sel(el){$$('.sel',fw).forEach(function(x){x.classList.remove('sel')});el.classList.add('sel');var c=caps[el.dataset.id];T.textContent=c[0];D.textContent=c[1];
  P.forEach(function(x){x.p.classList.toggle('on',x.from===el||x.to===el||el===core)})}
 ins.concat(outs,[core]).forEach(function(el){el.addEventListener('click',function(){sel(el)})});sel(core);
 draw();if(document.fonts)document.fonts.ready.then(draw);var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(draw,120)});
 if(RM)return;seen(fw,function(){vis=true;last=0},function(){vis=false},.15);raf=requestAnimationFrame(loop)})();

/* built for your size: one toggle, two ways to buy */
(function(){var c=$('#tg2');if(!c)return;var bs=$$('.tg2-s button',c),ind=$('.tg2-s i',c);
 function set(v){c.dataset.v=v;ind.style.setProperty('--k',v);bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==v)})}
 bs.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.v)})});set(c.dataset.v)})();

/* where it pays back: filter tiles, open a machine in the drawer */
(function(){var mg=$('#mg');if(!mg)return;var lis=$$('li',mg),f=$('.mf'),fb=f?$$('button',f):[],cnt=$('#usC'),dr=$('#dr'),_0=(document.body.appendChild($('#dr')),0),M=JSON.parse(dr.dataset.m),last=null,TK='<span class="dtk"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg></span>';
 fb.forEach(function(b,j){b.addEventListener('click',function(){var g=b.dataset.f;fb.forEach(function(x,i){x.setAttribute('aria-pressed',i===j)});var n=0;
  lis.forEach(function(li){var on=g==='all'||li.dataset.g.split(' ').indexOf(g)>-1;li.classList.toggle('off',!on);if(on)n++});
  if(cnt)cnt.textContent=g==='all'?'':n+' of '+lis.length+' machines fit '+b.textContent.toLowerCase()+'.'})});
 function fill(k){var m=M[k];$('#drI').innerHTML=m.ic;$('#drT').textContent=m.n;$('#drQ').textContent=m.q;$('#drS').innerHTML=m.sig.map(function(s){return '<li>'+s+'</li>'}).join('');
  $('#drR').textContent=m.run;$('#drG').textContent=m.grow;$('#drX').textContent=m.tr;$('#drM').textContent=m.m}
 function open(k,btn){last=btn;fill(k);dr.hidden=false;document.documentElement.classList.add('dr-lock');requestAnimationFrame(function(){requestAnimationFrame(function(){dr.classList.add('dop');$('.dr-x',dr).focus({preventScroll:true})})})}
 function close(){dr.classList.remove('dop');document.documentElement.classList.remove('dr-lock');setTimeout(function(){dr.hidden=true},RM?0:300);if(last)last.focus({preventScroll:true})}
 $$('.mt',mg).forEach(function(b){b.addEventListener('click',function(){open(+b.dataset.k,b)})});
 $$('[data-x]',dr).forEach(function(x){x.addEventListener('click',close)});
 $('.dr-a',dr).addEventListener('click',close);
 dr.addEventListener('keydown',function(e){if(e.key==='Escape'){close();return}if(e.key!=='Tab')return;var fs=$$('button,a[href]',dr).filter(function(x){return x.offsetParent!==null});var a=fs[0],z=fs[fs.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}})})();

/* how we work: plan bars grow in turn */
(function(){var p=$('#pl');if(!p)return;if(RM){p.classList.add('in');return}seen(p,function(){p.classList.add('in')},null,.25)})();
})();
/* why a twin: the hidden factory */
(function(){var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
 var h=$('#hf');if(!h)return;var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,I=JSON.parse(h.dataset.i),sw=$('#hfSw'),bs=$$('.hf-s:not(.b),.hf-l button',h),touched=false;
 function sel(k){bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});var x=I[k];$('#hfN').textContent=x[3];$('#hfT').textContent=x[0];$('#hfD').textContent=x[1];var a=$('#hfA');a.hidden=!x[2];$('#hfF').textContent=x[2]}
 function on(v){h.classList.toggle('on',v);sw.setAttribute('aria-checked',v)}
 bs.forEach(function(b){b.addEventListener('click',function(){touched=true;sel(b.dataset.k)})});
 sw.addEventListener('click',function(){touched=true;on(sw.getAttribute('aria-checked')!=='true')});
 sel('s0');
 if(RM){on(true);return}
 new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();h.classList.add('hf-in');setTimeout(function(){if(!touched)on(true)},2200)},{threshold:.45}).observe(h)})();
/* count-up for ranges such as 5–20 */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;[].slice.call(document.querySelectorAll('[data-dtc]')).forEach(function(el){var m=/^(\d+)–(\d+)$/.exec(el.dataset.dtc);if(!m)return;var a=+m[1],b=+m[2];el.textContent='0–0';
 new IntersectionObserver(function(es,o){if(!es[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(n){var k=Math.min(1,(n-t0)/1200),e=1-Math.pow(1-k,3);el.textContent=Math.round(a*e)+'–'+Math.round(b*e);if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.6}).observe(el)})})();
/* why a twin: the cost iceberg */
(function(){var c=document.getElementById('ic');if(!c)return;var bs=[].slice.call(c.querySelectorAll('.ic-r')),ps=[].slice.call(c.querySelectorAll('.ic-p'));
 var w=c.querySelector('.ic-w'),v=c.querySelector('.ic-v');function wl(){v.style.setProperty('--wl',(w.offsetTop+1)+'px')}wl();addEventListener('resize',wl);if(document.fonts)document.fonts.ready.then(wl);
 function sel(i){bs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});ps.forEach(function(p,j){p.hidden=j!==i})}
 bs.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(e){var d={ArrowDown:1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();var n=(i+d+bs.length)%bs.length;sel(n);bs[n].focus()})});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.classList.add('in');return}
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();c.classList.add('in')}},{threshold:.3}).observe(c)})();
/* why a twin: explorable shop floor */
(function(){var f=document.getElementById('flr');if(!f)return;var $$=function(s){return [].slice.call(f.querySelectorAll(s))},hs=$$('.flr-h'),ts=$$('.flr-t'),ps=$$('.flr-p'),sw=$$('.flr-sw button'),touched=false;
 function sel(k){hs.concat(ts).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k==k)});ps.forEach(function(p){p.hidden=p.dataset.k!=k})}
 function mode(v){f.classList.toggle('on',v==1);sw.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v==v)})}
 hs.concat(ts).forEach(function(b){b.addEventListener('click',function(){touched=true;sel(b.dataset.k)})});
 sw.forEach(function(b){b.addEventListener('click',function(){touched=true;mode(b.dataset.v)})});
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var i=0,T=0,vis=false;function tour(){clearTimeout(T);if(touched||!vis)return;T=setTimeout(function(){if(touched)return;i=(i+1)%4;sel(i);tour()},4500)}
 new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)tour();else clearTimeout(T)},{threshold:.4}).observe(f)})();
/* why a twin: signals draw in on entry */
(function(){var g=document.getElementById('sg');if(!g)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){g.classList.add('in');return}
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();g.classList.add('in')}},{threshold:.25}).observe(g)})();
/* Where it pays back, desktop: goal list switches the machine group; machine tabs switch the detail. Each machine takes its own height (no empty space under a short one). */
(function(){var r=document.getElementById('pbd');if(!r)return;
 var gbs=[].slice.call(r.querySelectorAll('.pbd-gb')),gps=[].slice.call(r.querySelectorAll('.pbd-gp'));
 function fit(){gps.forEach(function(gp){var ds=gp.querySelector('.pbd-ds'),h=0,hid=gp.hidden;gp.hidden=false;ds.style.minHeight='';
  [].slice.call(ds.children).forEach(function(d){var w=d.hidden;d.hidden=false;h=Math.max(h,d.offsetHeight);d.hidden=w});gp.hidden=hid;ds.style.minHeight=h+'px'})}
 gbs.forEach(function(b){b.addEventListener('click',function(){gbs.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
  gps.forEach(function(p,k){p.hidden=String(k)!==b.dataset.g})})});
 gps.forEach(function(gp){var ts=[].slice.call(gp.querySelectorAll('.pbd-t'));
  function sel(t,focus){ts.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
  ts.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var j=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(j===null)return;e.preventDefault();sel(ts[(j+ts.length)%ts.length],true)})})});
 })();
/* Under the hood, desktop: one row open at a time; the first is open on load. */
(function(){var r=document.getElementById('uhd');if(!r)return;var rows=[].slice.call(r.querySelectorAll('.uhd-r'));
 rows.forEach(function(row){row.querySelector('.uhd-h').addEventListener('click',function(){var open=!row.classList.contains('on');
  rows.forEach(function(x){var on=x===row&&open;x.classList.toggle('on',on);x.querySelector('.uhd-h').setAttribute('aria-expanded',on)})})})})();
(function(){var r=document.getElementById('uhd');if(!r)return;if(!('IntersectionObserver' in window)){r.classList.add('in');return}
 new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();setTimeout(function(){r.classList.add('in')},250)}})},{threshold:.25}).observe(r)})();
/* v69 desktop How we work: step sheet above, rotating step tabs below (timer line, prev / pause / next, n of N) */
(function(){var w=document.getElementById('hwd');if(!w)return;var rs=[].slice.call(w.querySelectorAll('.hwd-r')),ps=[].slice.call(w.querySelectorAll('.hwd-p')),ct=w.querySelector('.hwk-ct b'),pp=w.querySelector('.hwk-pp');
 var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=8000,cur=0,t0=0,el=0,paused=RM,hover=false,seen=false,raf=0;
 function set(k,f){cur=k;el=0;t0=performance.now();rs.forEach(function(r,i){r.classList.toggle('on',i===k);r.classList.toggle('dn',i<k);var b=r.querySelector('.hwd-b');b.setAttribute('aria-selected',i===k?'true':'false');b.tabIndex=i===k?0:-1;if(f&&i===k)b.focus();r.style.setProperty('--f',i===k&&paused?1:0)});ps.forEach(function(p,i){p.classList.toggle('on',i===k)});if(ct)ct.textContent=k+1}
 function stop(){paused=true;upd()}
 function upd(){pp.classList.toggle('pl',paused);pp.setAttribute('aria-label',paused?'Play':'Pause')}
 function tick(n){raf=requestAnimationFrame(tick);if(paused||hover||!seen){t0=n-el;return}el=n-t0;var f=Math.min(1,el/DUR);rs[cur].style.setProperty('--f',f);if(f>=1)set((cur+1)%rs.length)}
 rs.forEach(function(r,i){var b=r.querySelector('.hwd-b');b.addEventListener('click',function(){stop();set(i)});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();set((i+d+rs.length)%rs.length,true)})});
 w.querySelectorAll('.hwd-nx2').forEach(function(b){b.addEventListener('click',function(){stop();set(+b.dataset.k)})});
 w.querySelector('.hwk-pv').addEventListener('click',function(){stop();set((cur-1+rs.length)%rs.length)});
 w.querySelector('.hwk-nx').addEventListener('click',function(){stop();set((cur+1)%rs.length)});
 pp.addEventListener('click',function(){paused=!paused;upd();if(paused)rs[cur].style.setProperty('--f',1);else set(cur)});
 var tr=w.querySelector('.hwk-rw');tr.addEventListener('mouseenter',function(){hover=true});tr.addEventListener('mouseleave',function(){hover=false});
 new IntersectionObserver(function(es){seen=es[0].isIntersecting},{threshold:.35}).observe(w);
 set(0);upd();if(!RM)raf=requestAnimationFrame(tick)})();
/* v73 desktop What a twin does: a machine dropdown and a segmented job switch; the drawing, readings and sample follow */
(function(){var r=document.getElementById('t3');if(!r)return;var q=function(s,e){return [].slice.call((e||r).querySelectorAll(s))};
 var vs=q('.t3-v'),ds=q('.t3-d'),ms=q('.t3-m'),gss=q('.t3-gs'),k=0,mi=0,
  K=document.getElementById('t3K'),T=document.getElementById('t3T'),MN=document.getElementById('t3MN'),
  dd=r.querySelector('.t3-dd'),db=r.querySelector('.t3-ddb'),ops=q('.t3-ddm li[data-m]');
 function paint(){var m=ms[mi],S=JSON.parse(m.dataset.s),gs=q('.t3-g',gss[mi]),tg=q('.t3-tg li',m),st=q('.t3-st',m);
  gs.forEach(function(g,j){g.classList.toggle('on',j===k)});
  if(K&&gs[k])K.textContent=gs[k].dataset.kd;if(T&&gs[k])T.textContent=gs[k].dataset.t;
  tg.forEach(function(li,j){var f=S[k][1][j]||'';li.className='t3-pin '+(li.classList.contains('dn')?'dn ':'up ')+f;if(st[j])st[j].className='t3-st '+f;li.querySelector('em').textContent=S[k][0][j];
   var pt=m.querySelector('.sch-p[data-p="'+li.dataset.p+'"]');if(pt)pt.setAttribute('class','sch-p'+(pt.dataset.k?' k':'')+(f?' '+f:''))})}
 function show(i){k=(i+vs.length)%vs.length;
  vs.forEach(function(v,j){v.classList.toggle('on',j===k);v.setAttribute('aria-selected',j===k?'true':'false');v.tabIndex=j===k?0:-1});
  ds.forEach(function(d,j){d.classList.toggle('on',j===k)});paint()}
 function pick(i){mi=i;ms.forEach(function(m,j){m.classList.toggle('on',j===i)});gss.forEach(function(g,j){g.classList.toggle('on',j===i)});
  ops.forEach(function(o,j){o.setAttribute('aria-selected',j===i?'true':'false')});if(MN)MN.textContent=ms[i].dataset.name;paint()}
 function open(o){dd.classList.toggle('open',o);db.setAttribute('aria-expanded',o?'true':'false');if(o){var c=ops[mi]||ops[0];c.focus()}}
 vs.forEach(function(v,j){v.addEventListener('click',function(){show(j)});v.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(!d)return;e.preventDefault();show(k+d);vs[k].focus()})});
 if(db){db.addEventListener('click',function(){open(!dd.classList.contains('open'))});
  ops.forEach(function(o,j){o.addEventListener('click',function(){pick(j);open(false);db.focus()});
   o.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(j);open(false);db.focus()}else if(e.key==='ArrowDown'){e.preventDefault();(ops[j+1]||ops[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(ops[j-1]||ops[ops.length-1]).focus()}else if(e.key==='Escape'){open(false);db.focus()}})});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))open(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dd.classList.contains('open')){open(false);db.focus()}})}
 pick(0);show(0)})();
