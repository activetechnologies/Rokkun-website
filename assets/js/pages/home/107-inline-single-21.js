document.addEventListener('DOMContentLoaded',function(){
  /* the papers come from the phone cards in the page, so the list is written once: src/content/pages/white-papers.ts */
  var P=[].map.call(document.querySelectorAll('#hx2Deck .hx2-c>a'),function(a){function x(q){return a.querySelector(q).textContent}
    return {t:x('.hx2-m em'),title:x('.hx2-t'),s:x('.hx2-s'),art:a.querySelector('.hx2-cov').innerHTML,href:a.getAttribute('href')}});
  var sec=document.getElementById('insights'),feat=document.getElementById('ixFeat'),list=document.getElementById('ixList'),cur=-1;
  function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
  list.innerHTML=P.map(function(p,i){return '<li class="ix-row" style="--k:'+i+'"><a href="'+p.href+'" data-i="'+i+'"><span class="ix-n">0'+(i+1)+'</span><span><span class="ix-rt">'+esc(p.t)+' · White paper</span><span class="ix-rn">'+esc(p.title)+'</span></span><span class="ix-ar" aria-hidden="true">→</span></a></li>';}).join('')+'';
  list.insertAdjacentHTML('afterend','<a class="ix-all" href="'+document.querySelector('.hx2-all').getAttribute('href')+'">All white papers <i aria-hidden="true">→</i></a>');
  var rows=[].slice.call(list.querySelectorAll('.ix-row'));
  function show(i){if(i===cur)return;cur=i;var p=P[i];feat.href=p.href;
    rows.forEach(function(r,k){r.classList.toggle('cur',k===i);});
    feat.innerHTML='<div class="ix-in swap"><div class="ix-cov">'+p.art+'</div><div class="ix-meta">'+esc(p.t)+' <span>· White paper</span></div><h3 class="ix-ft">'+esc(p.title)+'</h3><p class="ix-fs">'+esc(p.s)+'</p><span class="ix-cta">Read the white paper <i aria-hidden="true">→</i></span></div>';}
  list.addEventListener('mouseover',function(e){var a=e.target.closest('a[data-i]');if(a)show(+a.dataset.i);});
  list.addEventListener('focusin',function(e){var a=e.target.closest('a[data-i]');if(a)show(+a.dataset.i);});
  show(0);
  if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){sec.classList.add('on');o.disconnect();}},{threshold:.2}).observe(sec);}else sec.classList.add('on');
});
