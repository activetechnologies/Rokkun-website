(function(){function eq(){var bars=[].slice.call(document.querySelectorAll('#capabilities .ac-bar'));if(!bars.length)return;bars.forEach(function(b){b.style.minHeight='';});
 if(window.innerWidth<980)return;var subs=bars.map(function(b){return b.querySelector('.ac-sub');});var h=0;
 bars.forEach(function(b){var o=b.parentNode.classList.contains('open');if(o)b.parentNode.classList.remove('open');h=Math.max(h,b.offsetHeight);if(o)b.parentNode.classList.add('open');});
 bars.forEach(function(b){b.style.minHeight=h+'px';});}
 window.addEventListener('load',eq);window.addEventListener('resize',eq);})();
