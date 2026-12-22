(function(){
  var rows=document.querySelectorAll('.wk-row');
  if(!('IntersectionObserver' in window)) return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ rows.forEach(function(r){r.classList.toggle('is-on', r===e.target);}); } });
  },{rootMargin:'-45% 0px -45% 0px',threshold:0});
  /* replaced by scroll-based selection in the Why Rokkun script */
})();
