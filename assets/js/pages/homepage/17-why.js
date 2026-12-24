/* Why Rokkun: the reasons arrive one after another; then a marker follows the scroll, or the pointer, from one to the next */(()=>{const w=document.querySelector('.wyl');if(!w)return;const l=[...w.children],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let now=-1,over=-1,q=0;
const put=()=>{const x=l[now];w.style.setProperty('--y',x.offsetTop+'px');w.style.setProperty('--k',x.offsetHeight+'px')};
const go=i=>{if(i===now)return;now=i;l.forEach((x,k)=>x.classList.toggle('now',k===i));put()};
const see=()=>{q=0;if(over>=0)return go(over);const r=w.getBoundingClientRect(),h=innerHeight,one=innerWidth>980,p=one?(h*.56-r.top)/(h*.56+60):(h*.5-r.top)/r.height;go(Math.max(0,Math.min(3,Math.floor(p*4))))};
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(see)},{passive:true});addEventListener('resize',()=>{see();put()});document.fonts&&document.fonts.ready.then(put);
l.forEach((x,i)=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=i;see()}});x.addEventListener('pointerleave',()=>over=-1)});see();
if(!calm&&innerWidth>640&&'IntersectionObserver'in window&&w.getBoundingClientRect().top>innerHeight*.8){w.classList.add('wait');new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){w.classList.remove('wait');o.disconnect()}},{threshold:.18}).observe(w)}})()
