(function(){var s=document.querySelector('section.sky');
function run(){var hbs=s.querySelector('.hbs'),tabs=[].slice.call(s.querySelectorAll('.hb')),wrap=s.querySelector('.hb-ps'),ps=s.querySelectorAll('.hb-p');if(!tabs.length||!s.querySelector('.lp'))return setTimeout(run,120);
s.classList.add('ux');var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* 4 ask links */
[].forEach.call(ps,function(p,i){var L=p.querySelector('.lp');if(!L||L.querySelector('.lp-ask'))return;var nm=(tabs[i].querySelector('.cxt')||{}).textContent||'this offering';var a=document.createElement('a');a.className='lp-ask';a.href='/contact';a.dataset.offer=nm;a.innerHTML='<span>Ask about '+nm.charAt(0).toLowerCase()+nm.slice(1)+'</span><i aria-hidden="true">→</i>';
if(/^[A-Z]{2}|^AI/.test(nm))a.firstChild.textContent='Ask about '+nm;
a.addEventListener('click',function(){try{sessionStorage.setItem('rk-offer',nm)}catch(e){}});L.appendChild(a)});
/* 1 smooth height */
var h0=0;hbs.addEventListener('click',function(){h0=wrap.offsetHeight},true);
hbs.addEventListener('click',function(){if(red)return;requestAnimationFrame(function(){var h1=wrap.offsetHeight;if(Math.abs(h1-h0)<2)return;wrap.animate([{height:h0+'px'},{height:h1+'px'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})})});
/* 3 keyboard + roving tabindex */
function sync(){tabs.forEach(function(t){var on=t.classList.contains('on');t.setAttribute('tabindex',on?'0':'-1');t.setAttribute('aria-selected',on?'true':'false')})}
sync();hbs.addEventListener('click',function(e){var t=e.target.closest('.hb');setTimeout(function(){sync();if(t){var i=tabs.indexOf(t);history.replaceState(null,'','#offer-'+(i+1));
if(innerWidth<=640)hbs.scrollTo({left:t.offsetLeft-16,behavior:red?'auto':'smooth'})}},0)});
new MutationObserver(function(){var i=tabs.findIndex(function(t){return t.classList.contains('on')});if(i>-1){sync();var h='#offer-'+(i+1);if(h!==location.hash&&(location.hash===''||/^#offer-/.test(location.hash)))history.replaceState(null,'',location.pathname+location.search+h)}}).observe(hbs,{attributes:true,subtree:true,attributeFilter:['class']});
/* 5 deep link: #offer-N (preview: ...&offer-N) */
var m=location.hash.match(/offer-(\d)/);if(m){var t=tabs[+m[1]-1];if(t){t.click();setTimeout(function(){s.scrollIntoView({block:'start'})},50)}}}
setTimeout(run,300)})();