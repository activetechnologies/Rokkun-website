document.addEventListener('DOMContentLoaded',function(){var sec=document.getElementById('edge');if(!sec)return;
 var words=[].slice.call(sec.querySelectorAll('.wk-reveal span')),rail=document.getElementById('wkRail'),list=sec.querySelector('.wk-list');
 var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(){var vh=window.innerHeight,r=sec.getBoundingClientRect();
  var p=Math.min(1,Math.max(0,(vh*0.85-r.top)/(vh*0.6)));var n=reduce?words.length:Math.round(p*words.length);
  words.forEach(function(w,i){w.classList.toggle('lit',i<n);});
  if(rail&&list){var lr=list.getBoundingClientRect();var line=vh*0.5;var q=Math.min(1,Math.max(0,(line-lr.top)/lr.height));rail.style.height=(q*100)+'%';var rows=[].slice.call(list.querySelectorAll('.wk-row'));var pick=0,best=1e9;rows.forEach(function(r,i){var b=r.getBoundingClientRect();var c=b.top+b.height/2;var d=Math.abs(c-line);if(d<best){best=d;pick=i;}});if(lr.bottom<line+rows[rows.length-1].getBoundingClientRect().height*0.6)pick=rows.length-1;if(lr.top>line)pick=0;rows.forEach(function(r,i){r.classList.toggle('is-on',i===pick);});}}
 window.addEventListener('scroll',tick,{passive:true});window.addEventListener('resize',tick);tick();});
