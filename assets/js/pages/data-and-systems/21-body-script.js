/* case study v2: rail draws, readiness rows flip from Gap to Confirmed; Before/After toggle replays it */
(()=>{const c=document.querySelector('.csx');if(!c)return;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const rows=[...c.querySelectorAll('.csx-rows li')],bB=c.querySelector('.csx-tog .b'),bA=c.querySelector('.csx-tog .a');let T=[];
 const clear=()=>{T.forEach(clearTimeout);T=[]};
 const mark=a=>{c.classList.toggle('done',a);bA.setAttribute('aria-pressed',a);bB.setAttribute('aria-pressed',!a)};
 const after=()=>{clear();if(RM){rows.forEach(r=>r.classList.add('ok'));mark(true);return}
  mark(true);rows.forEach((r,i)=>T.push(setTimeout(()=>r.classList.add('ok'),150+i*200)))};
 const before=()=>{clear();rows.forEach(r=>r.classList.remove('ok'));mark(false)};
 bB.addEventListener('click',before);bA.addEventListener('click',after);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.disconnect();c.classList.add('in');T.push(setTimeout(after,RM?0:600))}),{threshold:.35});io.observe(c)})();
