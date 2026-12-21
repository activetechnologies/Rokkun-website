(function(){var s=document.getElementById('contact');
 if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){s.classList.add('on');o.disconnect();}},{threshold:.25}).observe(s);}else s.classList.add('on');
})();
