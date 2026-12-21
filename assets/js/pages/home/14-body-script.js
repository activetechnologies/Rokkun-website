(function(){var h=document.getElementById('hx');requestAnimationFrame(function(){setTimeout(function(){h.classList.add('on')},60)});
 var t;h.addEventListener('mousemove',function(e){var r=h.getBoundingClientRect();var y=((e.clientY-r.top)/r.height-.5)*20;h.style.setProperty('--py',y.toFixed(1)+'px');h.classList.add('moving');clearTimeout(t);});
 window.addEventListener('scroll',function(){h.style.setProperty('--py',(-window.scrollY/12).toFixed(1)+'px');h.classList.add('moving');},{passive:true});
})();

(function(){var n=document.querySelector('header.nav');if(!n)return;function f(){n.classList.toggle('scrolled',window.scrollY>20)}f();window.addEventListener('scroll',f,{passive:true});})();
