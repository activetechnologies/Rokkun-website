/* Industries overview page: the problem tabs. */
(function(){
'use strict';
var tabs=[].slice.call(document.querySelectorAll('.sp-t button')),panes=[].slice.call(document.querySelectorAll('.sp-p'));
function pick(i,f){tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;panes[k].classList.toggle('on',k===i)});if(f)tabs[i].focus()}
tabs.forEach(function(b,i){
 b.addEventListener('click',function(){pick(i)});
 b.addEventListener('keydown',function(e){var s={ArrowRight:1,ArrowLeft:tabs.length-1}[e.key];if(s){e.preventDefault();pick((i+s)%tabs.length,true)}});
});
})();
