(()=>{const C={"kind": "p2", "box": "#bento", "sel": ".bt", "short": ["Data", "BI and analytics", "Integration"], "tags": ["Trusted data", "One set of numbers", "Connected"]};const sec=document.getElementById('offer');const box=sec.querySelector(C.box);const cards=[...box.querySelectorAll(C.sel)];
 const wrap=document.createElement('div');wrap.className='ac hbw';wrap.id='hbw';
 const bars=document.createElement('div');bars.className='hbs';bars.setAttribute('role','tablist');bars.setAttribute('aria-label','Offerings');
 const ps=document.createElement('div');ps.className='hb-ps';
 const T=(c,s)=>{const e=c.querySelector(s);return e?e.textContent.trim():''};
 cards.forEach((c,i)=>{const num=T(c,'.num'),q=T(c,'.q'),full=T(c,'h3');
  bars.insertAdjacentHTML('beforeend',`<button class="hb${i?'':' on'}" role="tab" aria-selected="${!i}" data-i="${i}"><span class="hb-top"><span class="ac-n">${num}</span><span class="hb-tag">${C.tags[i]}</span><span class="ac-plus" aria-hidden="true"><i>+</i></span></span><span class="ac-t">${C.short[i]}</span><span class="hb-q">${q}</span></button>`);
  const L=document.createElement('div');L.className='hp-l';L.innerHTML=`<p class="hb-full">${full}</p>`;
  const R=document.createElement('div');R.className='hp-r';
  if(C.kind==='p1'){['.d','.tvr'].forEach(s=>{const e=c.querySelector(s);if(e)L.appendChild(e)});const v=c.querySelector('.oviz');if(v)R.appendChild(v)}
  else{const det=c.querySelector('.bt-det > div');if(det){det.querySelectorAll('.bt-x,.dh').forEach(e=>e.remove());[...det.childNodes].forEach(n=>L.appendChild(n))}const bw=c.querySelector('.bw');if(bw)L.appendChild(bw);const v=c.querySelector('.bt-ui');if(v)R.appendChild(v)}
  [...c.children].forEach(ch=>ch.remove());
  const g=document.createElement('div');g.className='hp';g.appendChild(L);g.appendChild(R);c.appendChild(g);
  c.classList.add('hb-p');c.classList.toggle('on',i===0);c.removeAttribute('tabindex');ps.appendChild(c)});
 wrap.appendChild(bars);wrap.appendChild(ps);box.replaceWith(wrap);
 const bs=[...bars.children];
 const kick=(c,on)=>{c.dispatchEvent(new Event(on?'mouseenter':'mouseleave'))};
 const show=i=>{bs.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});cards.forEach((c,j)=>{const on=j===i;c.classList.toggle('on',on);if(C.kind==='p1')kick(c,on)})};
 bs.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+bs.length)%bs.length;show(n);bs[n].focus()})});
 if(C.kind==='p1'){new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){kick(cards[0],true);o.disconnect()}}),{threshold:.3}).observe(wrap)}
})();
