(function(){var h=document.querySelector('h1.rk-hl');function go(){if(h)h.classList.add('run')}
if(h){var d=false;var f=function(){if(d)return;d=true;requestAnimationFrame(function(){requestAnimationFrame(go)})};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(f);setTimeout(f,900)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('run');io.unobserve(e.target)}})},{threshold:.4});
document.querySelectorAll('[data-call]').forEach(function(c){io.observe(c)})})();