(function(){
 var mq=window.matchMedia('(max-width:980px)');
 /* logo marquee */
 var grid=document.querySelector('section.lg .lg-grid');
 if(grid){ var cells=[].slice.call(grid.querySelectorAll('.lg-cell svg')), box=document.createElement('div'); box.className='lg-mq'; box.setAttribute('aria-hidden','true');
  [cells.slice(0,10),cells.slice(10)].forEach(function(set,k){ var row=document.createElement('div'); row.className='lg-row'+(k?' rev':'');
   for(var r=0;r<2;r++) set.forEach(function(svg){ var sp=document.createElement('span'); var c=svg.cloneNode(true); c.removeAttribute('style'); sp.appendChild(c); row.appendChild(sp); });
   box.appendChild(row); });
  grid.after(box); }
 /* swipe tracks */
 var tracks=['#edge .wk-list','#edge .wk-fig','#industries .il-stats','#startups .sv-cols','#insights .ix-list'];
 tracks.forEach(function(sel){ var t=document.querySelector(sel); if(!t) return; t.classList.add('hs');
  if(sel==='#insights .ix-list') return; /* selector chips: no dots */
  var d=document.createElement('div'); d.className='hs-dots'; d.setAttribute('aria-hidden','true');
  [].forEach.call(t.children,function(){ d.appendChild(document.createElement('i')); }); t.after(d); });
 /* scroll-linked card motion: the card in front is full size, neighbours settle back */
 function paint(t){ if(!mq.matches){ [].forEach.call(t.children,function(c){c.style.transform='';c.style.opacity='';}); return; }
  var L=t.getBoundingClientRect().left+parseFloat(getComputedStyle(t).paddingLeft), n=t.children.length, best=0, bd=1e9;
  [].forEach.call(t.children,function(c,k){ var r=c.getBoundingClientRect(), dx=Math.abs(r.left-L), f=Math.min(1,dx/(r.width||1));
   if(dx<bd){bd=dx;best=k;}
   if(t.classList.contains('ix-list')) return;
   c.style.transform='scale('+(1-f*0.06).toFixed(3)+')'; c.style.opacity=(1-f*0.35).toFixed(3); });
  if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4) best=n-1;
  var d=t.nextElementSibling; if(d&&d.classList.contains('hs-dots')) [].forEach.call(d.children,function(x,k){x.classList.toggle('on',k===best);});
 }
 var all=[].slice.call(document.querySelectorAll('.hs, #outcome .pl-grid'));
 all.forEach(function(t){ t.addEventListener('scroll',function(){requestAnimationFrame(function(){paint(t);});},{passive:true}); paint(t); });
 window.addEventListener('resize',function(){all.forEach(paint);});
 /* chips: keep the selected one in view */
 function follow(track,cls){ if(!track) return; new MutationObserver(function(ms){ if(!mq.matches) return;
   ms.forEach(function(m){ var el=m.target; var was=(' '+(m.oldValue||'')+' ').indexOf(' '+cls+' ')>-1; if(!was&&el.classList.contains(cls)&&el.parentElement===track){ var x=el.getBoundingClientRect().left-track.getBoundingClientRect().left+track.scrollLeft-parseFloat(getComputedStyle(track).paddingLeft); track.scrollTo({left:Math.max(0,x),behavior:'smooth'}); } }); })
  .observe(track,{attributes:true,subtree:true,attributeFilter:['class'],attributeOldValue:true}); }
 follow(document.getElementById('ilList'),'on'); follow(document.querySelector('#insights .ix-list'),'cur');
 /* capabilities start folded on smaller screens */
 if(mq.matches) document.querySelectorAll('#capabilities .ac-item.open').forEach(function(it){ it.classList.remove('open'); var b=it.querySelector('.ac-bar'); b&&b.setAttribute('aria-expanded','false'); });
 /* footer folding groups (phones) */
 document.querySelectorAll('footer .ga-col h4').forEach(function(h){ h.setAttribute('role','button'); h.setAttribute('tabindex','0');
  function t(){ if(!window.matchMedia('(max-width:599px)').matches) return; var c=h.parentElement; c.classList.toggle('open'); h.setAttribute('aria-expanded',c.classList.contains('open')); }
  h.addEventListener('click',t); h.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){e.preventDefault();t();} }); });
})();
