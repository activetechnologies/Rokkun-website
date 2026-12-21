(function(){return;var f=document.querySelector('#decide .dfork');if(!f)return;var sv=f.querySelector('.df-l'),n=f.querySelector('.df-n'),rows=f.querySelectorAll('.df-o li');
function draw(){if(getComputedStyle(sv).display==='none')return;var R=sv.getBoundingClientRect(),y0=n.getBoundingClientRect().top+8-R.top;
[0,1].forEach(function(i){var r=rows[i].querySelector('.oc-k').getBoundingClientRect(),y=r.top+r.height/2-R.top,p=sv.querySelector('.p'+(i+1));
p.setAttribute('d','M-48 '+y0+' C 40 '+y0+', 40 '+y+', 92 '+y);var L=p.getTotalLength();p.style.setProperty('--len',L)})}
draw();addEventListener('resize',draw);document.fonts&&document.fonts.ready.then(draw);
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){draw();f.classList.add('on');o.disconnect()}},{threshold:.4}).observe(f)})();
