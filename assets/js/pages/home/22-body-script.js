(function(){function wrap(){document.querySelectorAll('.ix-all,.sv-link,.ix-cta').forEach(function(a){if(a.querySelector('.lt'))return;[].slice.call(a.childNodes).forEach(function(n){if(n.nodeType===3&&n.textContent.trim()){var sp=document.createElement('span');sp.className='lt';sp.textContent=n.textContent.trim();a.replaceChild(sp,n);}});});}
document.addEventListener('DOMContentLoaded',wrap);window.addEventListener('load',wrap);
new MutationObserver(wrap).observe(document.documentElement,{childList:true,subtree:true});})();
