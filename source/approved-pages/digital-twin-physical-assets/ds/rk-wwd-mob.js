(function(){var m=['m3','3'];if(!m)return;var c=m[1];var s=document.querySelector('section.sky');
function run(){var hbs=s.querySelector('.hbs'),tabs=[].slice.call(s.querySelectorAll('.hb'));if(!tabs.length||!s.classList.contains('ux'))return setTimeout(run,150);
s.classList.add('mob-'+c);var mq=document.createElement('p');mq.className='mq';hbs.after(mq);
var dots=null;if(c==='2'){dots=document.createElement('div');dots.className='mdots';dots.innerHTML=tabs.map(function(){return '<i></i>'}).join('');s.querySelector('.hb-ps').after(dots)}
function cur(){return Math.max(0,tabs.findIndex(function(t){return t.classList.contains('on')}))}
function upd(){var i=cur();hbs.style.setProperty('--i',i);var q=(tabs[i].querySelector('.cxq')||{}).textContent||'';if(mq.textContent!==q){mq.classList.add('fade');setTimeout(function(){mq.textContent=q;mq.classList.remove('fade')},mq.textContent?160:0)}
if(dots)[].forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===i)})}
upd();new MutationObserver(upd).observe(hbs,{attributes:true,subtree:true,attributeFilter:['class']});
if(innerWidth>640)return;
if(c==='2'){var ps=s.querySelector('.hb-ps'),x0=null,y0=0;ps.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
ps.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){var i=cur()+(dx<0?1:-1);if(i>=0&&i<tabs.length)tabs[i].click()}},{passive:true})}
if(c==='3'){var tm;hbs.addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){var best=0,bd=1e9;tabs.forEach(function(t,k){var d=Math.abs(t.offsetLeft-16-hbs.scrollLeft);if(d<bd){bd=d;best=k}});if(best!==cur())tabs[best].click()},140)},{passive:true})}}
setTimeout(run,600)})();