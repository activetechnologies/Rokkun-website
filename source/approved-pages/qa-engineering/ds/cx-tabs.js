(function(){var c='D';var s=document.querySelector('section.sky');if(!s)return;
function run(){var hs=s.querySelectorAll('.hb');if(!hs.length)return setTimeout(run,100);
var ps=s.querySelectorAll('.hb-p');
[].forEach.call(hs,function(h,i){var n=(h.querySelector('.ac-n')||{}).textContent||'';var t=(h.querySelector('.ac-t')||{}).textContent||'';var q=h.querySelector('.hb-q');q=q?q.textContent:'';
if(!q&&ps[i]){var f=ps[i].querySelector('.hb-full');var nx=f&&f.nextElementSibling;q=nx?nx.textContent:'';if(nx)nx.style.display='none'}
var html;if(c==='A')html='<span class="cxn">'+n+'</span><span class="cxt">'+t+'</span><span class="cxq">'+q+'</span>';
else if(c==='D')html='<span class="cxr"><span class="cxn">'+n+'</span><span class="cxt">'+t+'</span></span><span class="cxq">'+q+'</span>';else if(c==='B')html='<span class="cxr"><span class="cxn">'+n+'</span><span class="cxt">'+t+'</span></span><span class="cxw"><span><span class="cxq">'+q+'</span></span></span>';
else html='<span class="cxl"><span class="cxn">'+n+'</span><span>'+t+'</span></span><span class="cxq">'+q+'</span>';
h.innerHTML=html;h.setAttribute('aria-label',t+(q?'. '+q:''))});s.classList.add('cx-'+c)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,50)});else setTimeout(run,50)})();