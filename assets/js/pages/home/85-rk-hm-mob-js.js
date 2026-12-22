/* homepage phone/tablet: receipt (port of page 1 v7 script), odometers, insights entrance */
(function(){var mq=matchMedia('(max-width:980px)'),done=false;
function init(){if(done)return;done=true;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,VH=innerHeight;addEventListener('resize',function(){VH=innerHeight});
var CL=function(v){return v<0?0:v>1?1:v};
var JOBS=[];function job(el,fn){if(!el)return;var j={el:el,fn:fn,on:true};JOBS.push(j);new IntersectionObserver(function(es){j.on=es[0].isIntersecting},{rootMargin:'40% 0px 40% 0px'}).observe(el)}
var tick=false;function frame(){tick=false;JOBS.forEach(function(j){if(j.on)j.fn(j.el.getBoundingClientRect())})}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
function onView(el,fn,th){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){fn(e.target);io.unobserve(e.target)}})},{threshold:th||.25});io.observe(el)}
/* odometer figures */
$$('.hmw [data-od]').forEach(function(b){var t=b.textContent,di=0;b.setAttribute('role','img');b.setAttribute('aria-label',t);b.innerHTML='<span class="od" aria-hidden="true">'+t.split('').map(function(c){if(/[0-9]/.test(c)){var col='';for(var d=0;d<=9;d++)col+='<i>'+d+'</i>';return '<span class="dg" style="--di:'+(di++)+'"><span data-v="'+c+'">'+col+'</span></span>'}return c}).join('')+'</span>';
 onView(b,function(){$$('.dg>span',b).forEach(function(s){s.style.setProperty('--n',s.dataset.v)})},.6)});
/* proof receipt prints as you scroll (page 1 v7) */
(function(){var r=$('#hmWhy .rcp');if(!r)return;var cl=$('.rcp-clip',r),it=$$('.rcp-i li,.trk-g>div',r),cur=RM?1:0,tg=0,run=false;
 function set(v){cl.style.setProperty('--pp',v.toFixed(4));$('.rcp-p',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-z',r).style.setProperty('--pp',v.toFixed(4));$('.rcp-t b',r).style.setProperty('--pp',CL((v-.85)/.15).toFixed(3));
  var H=cl.offsetHeight,cr=cl.getBoundingClientRect().top;it.forEach(function(li){var ot=li.getBoundingClientRect().top-cr,p=CL(((v*H)-ot-li.offsetHeight*.2)/(li.offsetHeight*.8));li.style.setProperty('--on',p.toFixed(3))})}
 if(RM){set(1);return}
 function tgt(){var b=r.getBoundingClientRect();return CL((VH*.9-b.top)/(b.height*.95))}
 function loop(){var d=tg-cur;if(Math.abs(d)>.001){cur+=d*.12;set(cur);requestAnimationFrame(loop)}else{cur=tg;set(cur);run=false}}
 job(r,function(){tg=tgt();if(!run){run=true;requestAnimationFrame(loop)}});set(0);req()})();
/* ===== For tech startups: card tabs, edge-peek scroller (chosen 13 Dec 2026) =====
   scrolling tabs, number above name (same height as the Results tabs); one gradient line on the card's top edge stretches to the chosen tab
*/
(function(){var sec=$('#startups');if(!sec)return;var st=$('.sz-st',sec),tb=$('.sz-tabs',sec),tabs=$$('.sz-tab',tb),bars=$('#szBars');if(!st||!tabs.length)return;
 var N=tabs.map(function(t){return t.querySelector('b').textContent});
 function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
 function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
 function keys(list){list.forEach(function(b,k){b.addEventListener('keydown',function(e){var d=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:0;if(!d)return;e.preventDefault();var j=(k+d+list.length)%list.length;tabs[j].click();list[j].focus()})})}
 /* A */
 var A=el('<div class="szt szt-a"><div class="sc" role="tablist" aria-label="Ways we work with startups">'+N.map(function(n,k){return '<button type="button" role="tab" data-k="'+k+'"><small>0'+(k+1)+'</small>'+esc(n)+'</button>'}).join('')+'</div><i class="ln" aria-hidden="true"><i></i></i></div>');
 var sc=$('.sc',A),ba=$$('button',A),ln=$('.ln',A);
 [ba].forEach(function(l){l.forEach(function(b,k){b.addEventListener('click',function(){if(!b.classList.contains('on'))tabs[k].click()})});keys(l)});
 st.insertBefore(A,st.firstChild);
 var cur=-1,lx=null;
 function lineTo(anim){var b=ba[cur];if(!b||!A.offsetWidth)return;var g=(parseFloat(getComputedStyle(sc).columnGap)||28)/2,x=b.offsetLeft-sc.scrollLeft-g,w=b.offsetWidth+2*g;if(cur===0)x=0;if(cur===ba.length-1)w=A.offsetWidth-x;
  /* round ends stay clear of the card's 20px corners: 11px in */
  var L=Math.max(11,x),R=Math.min(A.offsetWidth-11,x+w);if(R<L+8){R=L+8}
  if(anim&&lx&&!RM){var a=Math.min(lx[0],L),z=Math.max(lx[1],R);
   ln.animate([{left:lx[0]+'px',width:(lx[1]-lx[0])+'px'},{left:a+'px',width:(z-a)+'px',offset:.45},{left:L+'px',width:(R-L)+'px'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'})}
  ln.style.left=L+'px';ln.style.width=(R-L)+'px';lx=[L,R]}
 function sync(){var k=Math.max(0,tabs.findIndex(function(t){return t.classList.contains('on')}));if(k===cur)return;cur=k;
  [ba].forEach(function(l){l.forEach(function(b,i){b.classList.toggle('on',i===k);b.setAttribute('aria-selected',i===k);b.tabIndex=i===k?0:-1})});
  var b=ba[k];if(b&&(b.offsetLeft<sc.scrollLeft+16||b.offsetLeft+b.offsetWidth+16>sc.scrollLeft+sc.clientWidth))sc.scrollTo({left:Math.max(0,b.offsetLeft-(sc.clientWidth-b.offsetWidth)/2),behavior:RM?'auto':'smooth'});
  lineTo(true)}
 sc.addEventListener('scroll',function(){lineTo(false)},{passive:true});
 new MutationObserver(sync).observe(tb,{subtree:true,attributes:true,attributeFilter:['class']});
 addEventListener('resize',function(){lineTo(false)});document.fonts&&document.fonts.ready.then(function(){lineTo(false)});
 /* the gradient fills as the five founder questions play */
 var vis=false;new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:0}).observe(sec);
 function prog(){if(vis&&bars){var bs=$$('.sz-bar i',bars),n=bs.length,s=0;bs.forEach(function(i){s+=parseFloat(i.style.getPropertyValue('--f'))||0});var p=n?(s/n).toFixed(3):0;
   ln.style.setProperty('--p',p);}
  requestAnimationFrame(prog)}
 requestAnimationFrame(prog);
 sync();
})();

/* ===== Insights v2: vertical swipe stack ===== */
(function(){var w=$('#hmIns');if(!w)return;var dk=$('#hx2Deck',w),cs=$$('.hx2-c',dk),rl=$$('.hx2-rail i',w),up=$('#hx2Up',w),dn=$('#hx2Dn',w),n=$('#hx2N',w),hint=$('.hx2-hint',w),H=0,at=-1;
 function fit(){var h=0;cs.forEach(function(c){c.style.height='auto';var a=c.firstElementChild;a.style.height='auto';h=Math.max(h,a.offsetHeight);c.style.height='';a.style.height=''});H=h;dk.style.setProperty('--ch',h+'px');upd()}
 function step(){return H}
 function upd(){var y=dk.scrollTop,S=step(),p=S?y/S:0,k=Math.max(0,Math.min(cs.length-1,Math.round(p)));
  cs.forEach(function(c,i){var b=CL(p-i);c.firstElementChild.style.setProperty('--b',RM?0:b.toFixed(3))});
  rl.forEach(function(r,i){r.style.setProperty('--f',CL(p-i+1).toFixed(3))});
  if(k!==at){at=k;n.textContent=('0'+(k+1)).slice(-2);up.disabled=k===0;dn.disabled=k===cs.length-1;if(k>0)hint.style.visibility='hidden'}}
 function go(k){k=Math.max(0,Math.min(cs.length-1,k));dk.scrollTo({top:k*step(),behavior:RM?'auto':'smooth'})}
 dk.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
 up.addEventListener('click',function(){go(at-1)});dn.addEventListener('click',function(){go(at+1)});
 dk.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();go(at+1)}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();go(at-1)}});
 fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit)})();
}
if(mq.matches)init();
/* crossing 981px switches layout: reload, as on pages 1-3 */
var m0=mq.matches;mq.addEventListener('change',function(){if(mq.matches!==m0)location.reload()});
})();
