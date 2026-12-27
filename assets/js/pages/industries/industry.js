/* Industry page: tabs of the first step, system lines. The closing band is pattern-<id>.js, the bento is bento.js. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* questions: they stand in the page (FaqList.tsx) */
if(!$('#sg'))return; /* phones and tablets: industry-m.js */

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
})();
