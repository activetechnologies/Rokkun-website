(function(){var r=document.getElementById('lpx');if(!r)return;var L=r.querySelectorAll('li'),T=r.querySelector('.lpx-tr'),k=0,t=null;
function set(i){k=i;L.forEach(function(x,j){x.classList.toggle('on',j===i)});T.style.setProperty('--k',i)}
set(0);if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
L.forEach(function(x,j){x.addEventListener('mouseenter',function(){clearInterval(t);t=null;set(j)});x.addEventListener('mouseleave',function(){go()})});
function go(){if(!t)t=setInterval(function(){set((k+1)%L.length)},2200)}
new IntersectionObserver(function(e){e[0].isIntersecting?go():(clearInterval(t),t=null)},{threshold:.4}).observe(r)})();
