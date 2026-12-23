/* Industry page: tabs and use cases, entrances, system lines, FAQ. The closing band is pattern-<id>.js, the bento is bento.js. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,phone=matchMedia('(max-width:760px)');

/* use cases */
var tabs=$$('.uc-t button'),groups=$$('.uc-g');
function open(g,item){
 $$('.uc-i',g).forEach(function(x){var on=x===item;x.classList.toggle('on',on);x.classList.remove('play');$('.uc-b',x).setAttribute('aria-expanded',on)});
 if(item){void item.offsetWidth;item.classList.add('play')}
}
function tab(i,focus){
 tabs.forEach(function(t,k){t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1;groups[k].classList.toggle('on',k===i)});
 open(groups[i],$('.uc-i',groups[i]));if(focus)tabs[i].focus();
}
tabs.forEach(function(t,i){
 t.addEventListener('click',function(){tab(i)});
 t.addEventListener('keydown',function(e){var s={ArrowRight:1,ArrowLeft:tabs.length-1}[e.key];if(s){e.preventDefault();tab((i+s)%tabs.length,true)}});
});
groups.forEach(function(g){g.addEventListener('click',function(e){
 var b=e.target.closest('.uc-b');if(!b)return;var it=b.parentElement;
 if(phone.matches){var was=b.getBoundingClientRect().top;open(g,it.classList.contains('on')?null:it);scrollBy({top:b.getBoundingClientRect().top-was,behavior:'instant'})}
 else open(g,it);
})});
/* inside a tab, keep the height of its tallest use case, so nothing below jumps */
function fit(){groups.forEach(function(g){
 g.style.minHeight='';if(phone.matches)return;
 var shown=g.classList.contains('on'),it=$$('.uc-i',g),was=$('.uc-i.on',g),m=0;g.classList.add('on');
 it.forEach(function(x){it.forEach(function(y){y.classList.toggle('on',y===x)});m=Math.max(m,g.offsetHeight)});
 it.forEach(function(y){y.classList.toggle('on',y===was)});g.classList.toggle('on',shown);g.style.minHeight=m+'px';
})}
fit();if(document.fonts)document.fonts.ready.then(fit);
var w=innerWidth;addEventListener('resize',function(){if(innerWidth===w)return;w=innerWidth;fit()});
phone.addEventListener('change',function(){groups.forEach(function(g){if(!$('.uc-i.on',g))open(g,$('.uc-i',g))})});

/* a link such as #use-contract-review opens that use case */
function fromHash(){
 var it=/^#use-[a-z0-9-]+$/.test(location.hash)&&$('.uc-i'+location.hash);if(!it)return;
 var g=it.closest('.uc-g');tab(groups.indexOf(g));open(g,it);$('#use-cases').scrollIntoView();
}
addEventListener('hashchange',fromHash);addEventListener('load',fromHash);

/* entrances */
function seen(el,fn,t){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){o.disconnect();fn()}})},{threshold:t||.3}).observe(el)}
seen($('.uc-gs'),function(){var i=$('.uc-g.on .uc-i.on');if(i)i.classList.add('play')},.15);
/* first step (two kinds of organisation) and founders (four stages): tabs over panes */
function swap(tabs,panes){
 function pick(i,f){tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;panes[k].classList.toggle('on',k===i)});if(f)tabs[i].focus()}
 tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(i)});b.addEventListener('keydown',function(e){var s={ArrowRight:1,ArrowLeft:tabs.length-1}[e.key];if(s){e.preventDefault();pick((i+s)%tabs.length,true)}})});
}
swap($$('.sgm button'),$$('.st-p'));
/* systems: lines from each system to the assistant, with work travelling along them */
(function(){
 var g=$('#sg'),v=$('.sg-l',g),c=$('.sg-c',g),n=$$('ul li',g),NS='http://www.w3.org/2000/svg';
 function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
 function draw(){
  v.innerHTML='';if(getComputedStyle(v).display==='none')return;
  var r=g.getBoundingClientRect(),m=c.getBoundingClientRect();
  n.forEach(function(e,i){var q=e.getBoundingClientRect(),L=i<3,x1=(L?q.right:q.left)-r.left,y1=q.top+q.height/2-r.top,x2=(L?m.left:m.right)-r.left,y2=m.top+m.height*(.28+.22*(i%3))-r.top,h=(x1+x2)/2;
   el('path',{d:'M'+x1+' '+y1+'C'+h+' '+y1+' '+h+' '+y2+' '+x2+' '+y2},v);
   if(!RM){var back=i%3===1,a=[x1,y1,x2,y2];if(back)a=[x2,y2,x1,y1];
    var o=el('circle',{r:4,opacity:0},v),b=(i*.7)+'s';
    el('animateMotion',{dur:'4.2s',begin:b,repeatCount:'indefinite',calcMode:'spline',keyTimes:'0;.5;1',keyPoints:'0;1;1',keySplines:'.4 0 .2 1;0 0 1 1',path:'M'+a[0]+' '+a[1]+'C'+h+' '+a[1]+' '+h+' '+a[3]+' '+a[2]+' '+a[3]},o);
    el('animate',{attributeName:'opacity',dur:'4.2s',begin:b,repeatCount:'indefinite',keyTimes:'0;.05;.45;.5;1',values:'0;1;1;0;0'},o)}
  })}
 draw();addEventListener('resize',draw);if(document.fonts)document.fonts.ready.then(draw);
 if(!RM)new IntersectionObserver(function(e){e[0].isIntersecting?v.unpauseAnimations():v.pauseAnimations()}).observe(g);
})();
/* FAQ: questions come from the page's data (IndustryPage.tsx) */
var data=JSON.parse($('#hcData').textContent);
RK.faq($('#faqList'),data.faq,data.faqLinks);
})();
