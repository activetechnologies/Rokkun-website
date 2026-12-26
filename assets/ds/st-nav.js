/* Studio theme for the shared header and menu (assets/ds/rk-nav.js), which draws itself in a shadow root, apart from the page's styles.
   Loaded after rk-nav.js. Links and words still come from src/content/site/navigation.ts. */
/* square corners; over a deep blue hero (header class rk-deep) the header is white until the page scrolls or a menu opens */
(()=>{let n=0;const go=()=>{const h=document.getElementById('rk-hd'),r=h&&h.shadowRoot;if(!r){if(n++<120)requestAnimationFrame(go);return}
const T=(h.classList.contains('rk-deep')?'':'.none ')+'.hd:not(.sc):not(.op)',s=document.createElement('style');s.textContent=`*,*::before,*::after{border-radius:0!important}html body .rk-gt.rk-gt,.rk-gt.rk-gt.rk-gt,.rk-gt.rk-gt.rk-gt::before{border-radius:0!important}.logo svg path,.logo svg [fill]{transition:fill .3s}.tr{transition:color .3s}${T} .tr,${T} .tr svg{color:#fff}${T} .pill{background:rgba(255,255,255,.18)}${T} .logo svg [fill="#172C50" i]{fill:#fff}${T} :focus-visible{outline-color:#fff}`;r.append(s)};go()})();
/* the blue button */
(()=>{const T='.rk-gt.rk-gt.rk-gt.rk-gt,.btn.btn.btn.btn',O=(document.getElementById('rk-hd')?.classList.contains('rk-deep')?'':'.none ')+'.hd:not(.sc):not(.op) .rk-gt.rk-gt.rk-gt.rk-gt:not(:hover):not(:focus-visible)',add=()=>{const h=document.getElementById('rk-hd'),r=h&&h.shadowRoot;if(!r)return false;const s=document.createElement('style');s.textContent=`:is(${T}),:is(${T}):is(:hover,:focus-visible){background:linear-gradient(112deg,#1D4CD0,#3565F2)!important}:is(${T}) :is(i,b){background:#fff!important;color:#2456DE!important}:is(${T}):is(:hover,:focus-visible) .btn-lb.btn-lb.btn-lb{color:#143DB2!important}:is(${T}):is(:hover,:focus-visible) :is(i,b){background:#2456DE!important;color:#fff!important}${O}{background:#fff!important}${O} .btn-lb.btn-lb.btn-lb{color:#143DB2!important}${O} :is(i,b){background:#2456DE!important;color:#fff!important}.mb.mb.mb[aria-expanded=true]{background:#2456DE!important;border-color:#2456DE!important}`;r.append(s);return true};let n=0;const go=()=>{if(!add()&&n++<120)requestAnimationFrame(go)};go()})();
/* the menu's finish: added inside the shared menu, which keeps its styles apart from the page */(()=>{const CSS=`
:host{--sky:#F1F6FF;--sky2:#E6EFFF;--mut:#56627A;--B:linear-gradient(90deg,#1D4CD0,#386AF8)}
/* the scrolled header is solid: glass lets the page show above it, behind the clock of an iPhone (st-theme.css) */
.hd.hd.sc{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}
/* header: a blue line under the open item */
.pill{display:none}.mk{height:3px;bottom:-15px;background:var(--B)}.tr{transition:color .25s!important}.hd.op .tr:is(:hover,[aria-expanded=true]){color:#143DB2}.hd.op .tr:is(:hover,[aria-expanded=true]) svg{color:#143DB2}
/* panel */
.cur{background:rgba(250,251,253,.82)}
.dd{left:0!important;width:100%!important}.pn{width:100%!important}/* a hair under solid: behind a fully solid sheet the browser may stop painting the lower part of the hero's moving background */.dd-c,.hd.op{background:rgba(255,255,255,.995)}.pn .zA.zA{background:none}.dd-c{box-shadow:0 1px 0 rgba(23,44,80,.08),0 30px 60px -30px rgba(23,44,80,.22)}
.pn :is(.zA,.zB){--pi:max(30px,calc(50% - 550px));padding:28px var(--pi) 26px}.pn .zA{background:#fff}
.pn .zB{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 24px;background:none;border-top:0;position:relative!important;padding-top:0}.pn .zB::before{content:"";position:absolute;top:0;left:calc(var(--pi) + 10px);right:calc(var(--pi) + 10px);height:1px;background:rgba(20,61,178,.14)}.pn .zB>*{margin-top:28px}.pn .gh,.pn .jr-h{border-bottom:0;padding-bottom:0}.pn .gh{margin-bottom:8px}.pn .zB>.w2{grid-column:span 2}.w2>.g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px}
/* the small box */
.bx{position:relative;overflow:hidden;isolation:isolate;display:flex;flex-direction:column;margin:0 10px;padding:22px 22px 20px;color:var(--ink);background:#EEF3FF;transition:color .3s}.pn .zB>.bx{margin-top:28px}
.bx::before{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(112deg,#1D4CD0,#3565F2);transform:scaleY(0);transform-origin:bottom;transition:transform .5s var(--E)}
.bx b{font:500 22px/1.2 'Space Grotesk',Inter,sans-serif;letter-spacing:-.025em}.bx p{color:var(--body);transition:color .3s;margin:6px 0 0;font-size:15px;line-height:1.45}
.bx .bg{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;padding-top:18px;color:#143DB2;transition:color .3s;font:500 15px/1.3 Inter,sans-serif}.bx .bg i{display:grid;place-items:center;flex:none;width:32px;height:32px;background:#2456DE;color:#fff;transition:background .3s,color .3s}.bx .bg svg{width:16px;height:16px}
.bx .bg span{padding-bottom:3px;background:linear-gradient(#fff,#fff) left bottom/0 1.5px no-repeat;transition:background-size .45s var(--E)}
a.bx:is(:hover,:focus-visible)::before{transform:none}a.bx:is(:hover,:focus-visible),a.bx:is(:hover,:focus-visible) :is(p,.bg){color:#fff}a.bx:is(:hover,:focus-visible) .bg span{background-size:100% 1.5px}a.bx:is(:hover,:focus-visible) .bg i{background:#fff;color:#143DB2}a.bx:focus-visible{outline-offset:-5px;outline-color:#fff}
.pn .it.nw:is(:hover,:focus-visible){background:var(--sky2)}
.gh,.jr-h{margin-bottom:12px;border-bottom-color:rgba(20,61,178,.14)}.gh,.jr-h h3{letter-spacing:2px}.zB .c4 .cf{margin-top:4px}
.it-t,.sv2 b{font-size:18px;letter-spacing:-.02em;transition:transform .35s var(--E),color .25s}.it-q,.sv2>span:not(.go){margin-top:4px;font-size:15px;color:var(--body)}.sv2>span:not(.go){margin:0}
.pn .it{padding:11px 8px 13px 10px}.pn .it>svg{top:16px;right:12px}.it>svg{color:#2456DE}
.hl{background:var(--sky2)}.it:is(:hover,:focus-visible) .it-t,.s.on .it-t,.sv2:is(:hover,:focus-visible) b{color:#143DB2}
/* the four steps */
.jr-h{margin-bottom:16px}.s{padding:10px 8px 16px 10px}.nd{width:38px;height:38px;margin-bottom:16px;background:var(--sky2);box-shadow:none;font-size:18px;font-weight:600;color:#143DB2}
.s::after{top:28px;left:58px;right:0;background:linear-gradient(90deg,var(--c1),var(--c2)) left/0 100% no-repeat,rgba(20,61,178,.12)}
.jr-s .s.s{--c1:#6E9CFF;--c2:#1D4CD0}
.s.lit .nd,.s.on .nd{background:linear-gradient(135deg,#1D4CD0,#4478F8);color:#fff;box-shadow:none}.s.on{background:none}
.sv2{margin:12px 0 0;padding:17px 16px 17px 10px;background:var(--sky)}.sv2:hover,.sv2:focus-visible{background:var(--sky2)}.go{font-size:15px}.go span{background-image:var(--B)}.go svg{color:#2456DE}
/* case studies: blue like the hero, not navy */
.cf{padding:22px 20px 23px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.09) 0,rgba(255,255,255,0) 48px),linear-gradient(112deg,#1D4CD0,#3565F2)}.cf .it-t{font-size:20px}.pn .cf .it-q,.cf .it-q{font-size:15px;color:#fff}.cf-go b{font-size:15px}.cf-go i{background:#fff;color:#2456DE}
.cf:is(:hover,:focus-visible) :is(.it-t,.cf-go b){color:#143DB2}.cf:is(:hover,:focus-visible) i{background:#2456DE;color:#fff}.cf-go b::after{background:var(--B)}
/* industries: the lone arrow says where it goes */
a.gh .al{display:inline-flex;align-items:center;gap:8px;margin-left:auto;font:500 14px/16px Inter,sans-serif;letter-spacing:0;text-transform:none}a.gh>svg{display:none}a.gh .al svg{opacity:1;color:#2456DE}
.big{font-size:40px;letter-spacing:-.03em;color:#143DB2}.fx i{background:var(--sky2);color:#143DB2}
@media (min-width:1024px){.pn p{font-size:15px!important}}
@media (max-width:1160px){.bx b{font-size:20px}.it-t,.sv2 b{font-size:16px}.it-q,.sv2>span:not(.go),.go{font-size:14px}.pn :is(.it-q,.cf .it-q){font-size:13px}.pn .it{padding-right:4px}.pn .it>svg{right:8px}}
/* tablet and phone */
@media (max-width:1023px){.it-t{font-size:18px}.it-q{font-size:15px}
.mz{padding-top:26px;padding-bottom:26px}.mz.g{background:#fff;border-top-color:rgba(20,61,178,.14)}.sh .cf.cf{background:#EEF3FF}.sh .cf::before{display:none}.sh .cf .it-t{color:var(--ink)}.sh .cf .it-q{color:var(--body)}.sh .cf-go b{color:#143DB2}.sh .cf-go i{background:#2456DE;color:#fff}.sh .gh{border-bottom-color:rgba(20,61,178,.14)}.mz.g .it:is(:hover,:focus-visible,:active){background:#F1F6FF}
.sh .it>svg,.vs>svg{opacity:1;color:#2456DE}.vn{width:34px;height:34px;background:linear-gradient(135deg,#1D4CD0,#4478F8);box-shadow:none;font-size:16px;font-weight:600;color:#fff}.vs:not(:last-child)::before{left:26px;top:44px;background:#8FB2FF}
.msv,.msv:active,.msv:hover{margin:14px 10px 0;padding:18px 18px 20px;background:#EEF3FF}
.chev{background:var(--sky2);color:#143DB2}.p1:active .chev{background:#2456DE}.p1{padding:22px 0;border-bottom-color:rgba(20,61,178,.12)}.p1 b{font-size:28px;letter-spacing:-.03em}.p1 small,.l2-t p{font-size:15px;color:var(--body)}
.l2-t h2{letter-spacing:-.03em}.sh-ind{width:3px;background:linear-gradient(180deg,#1D4CD0,#386AF8)}.st b{color:#56627A;letter-spacing:-.02em}.st.on b,.st:hover b{color:#143DB2}.st small{color:var(--body)}}
@media (max-width:359px){.sh .it-t{font-size:16px}.sh .it-q{font-size:14px}.p1{padding:18px 0}.p1 b{font-size:26px}}
`;let n=0;const go=()=>{const h=document.getElementById('rk-hd'),r=h&&h.shadowRoot;if(!r||!r.querySelector('.pn')){if(n++<120)requestAnimationFrame(go);return}
const s=document.createElement('style');s.textContent=CSS;r.append(s);
const $=(a,c)=>[...(c||r).querySelectorAll(a)],arr=r.querySelector('.it>svg').outerHTML,M='MOVE',pn=k=>r.querySelector(`.pn[data-p="${k}"]`);
const box=(u,t,q,go)=>`<a class="bx" href="${u}"><b>${t}</b><p>${q}</p><span class="bg"><span>${go}</span><i>${arr}</i></span></a>`;
$('.nd').forEach((e,i)=>{e.textContent=M[i];e.setAttribute('aria-hidden','true')});
const move='AI transformation with Rokkun MOVE™';r.querySelector('.jr-h h3').textContent=move;
{const p=pn('ent'),a=p.querySelector('.sv2');p.querySelector('.zB').insertAdjacentHTML('beforeend',box(a.href,a.querySelector('b').textContent,a.querySelector('b+span').textContent,'See how it stays private'));a.remove()}
const two=(p,h)=>{const z=p.querySelector('.zB'),w=document.createElement('div'),g=document.createElement('div');w.className='w2';g.className='g2';const k=$('.it',z);w.append(z.querySelector('.gh'),g);g.append(...k);z.className='zB up';z.replaceChildren(w);z.insertAdjacentHTML('beforeend',h);return g};
two(pn('stu'),box(r.querySelector('.hi>.rk-gt').href,'Building an AI product?','Tell us where you are today.','Discuss your project'));
/* Insights: the label Industries is the link to all industries; Case studies, White papers and Guides are boxes side by side */
{const p=pn('ins'),z=p.querySelector('.zB'),c=p.querySelector('.cf'),w=[...p.querySelectorAll('.zB .it:not(.cf)')],t=(a,k)=>a.querySelector(k).textContent,b=(a,go)=>box(a.href,t(a,'.it-t'),t(a,'.it-q'),go),h=document.createElement('span');h.className='gh';h.textContent='Explore more';z.className='zB up bx2';z.replaceChildren(h);z.insertAdjacentHTML('beforeend',b(c,'Read our case studies')+w.map(a=>b(a,`Read our ${t(a,'.it-t').toLowerCase()}`)).join(''))}
{const p=pn('abt'),d=p.querySelector('.c3>div:last-child'),t=$('a',p).find(a=>/trust-and-security/.test(a.href));d.insertAdjacentHTML('afterend',box(t.href,'Since 2008','Applied AI engineering for growing enterprises and startups.','ISO 27001 and ISO 9001 certified'));d.remove()}
const fix=()=>{$('.vn').forEach((e,i)=>{e.textContent=M[i%4];e.setAttribute('aria-hidden','true')});$('.sh .gh').forEach(e=>{if(e.textContent==='AI transformation')e.textContent=move});r.querySelectorAll('.st small,.p1 small,.l2-t p').forEach(e=>{if(/^Senior engineers/.test(e.textContent))e.textContent='The engineering team behind your AI product'});r.querySelectorAll('.sh a.gh:not(:has(.al))').forEach(a=>{const e=document.createElement('span');e.className='al';e.textContent='All industries';e.append(a.querySelector('svg').cloneNode(true));a.append(e)})};fix();new MutationObserver(fix).observe(r.getElementById('l2'),{childList:true})};go()})();
/* the same button rules inside the header, which keeps its styles apart from the page */(()=>{let n=0;const go=()=>{const r=document.getElementById('rk-hd')?.shadowRoot;if(!r||!r.querySelector('.pn')){if(n++<120)requestAnimationFrame(go);return}
const B='.rk-gt.rk-gt.rk-gt.rk-gt.rk-gt',T=(document.getElementById('rk-hd')?.classList.contains('rk-deep')?'':'.none ')+'.hd:not(.sc):not(.op) '+B,H=':is(:hover,:focus-visible)',s=document.createElement('style');
s.textContent=`${B} .btn-lb.btn-lb::after{background:linear-gradient(90deg,#1D4CD0,#386AF8)}${T}${H}{background:#fff!important}${T}::before{background:linear-gradient(112deg,#1D4CD0,#3565F2)}${T}${H} .btn-lb.btn-lb.btn-lb{color:#fff!important}${T} .btn-lb.btn-lb::after{background:#fff}${T}${H} :is(i,b){background:#fff!important;color:#2456DE!important}`;s.textContent+=`${B} .btn-lb.btn-lb{transition:color .3s .1s}`;r.append(s);
/* a mouse click on a menu item does not take the arrow keys away from the page */
r.querySelectorAll('.tr').forEach(b=>b.addEventListener('mousedown',e=>e.preventDefault()))};go();
/* shown inside a frame, the page takes the arrow keys as soon as the pointer is on it */
if(window!==window.top)document.addEventListener('pointerover',()=>{if(!document.hasFocus())window.focus()},{once:true})})();
/* a phone held sideways: a slimmer header, clear of the camera (its height on the page: st-low.css). Every other screen: clear of the camera only */
(()=>{let n=0;const go=()=>{const h=document.getElementById('rk-hd'),r=h&&h.shadowRoot;if(!r||!r.querySelector('.hd')){if(n++<120)requestAnimationFrame(go);return}
const s=document.createElement('style');s.textContent=`@media (min-width:641px) and (max-width:980px) and (max-height:500px){:host{--hd:52px}.hi.hi.hi{padding-inline:max(40px,env(safe-area-inset-left),env(safe-area-inset-right))}.logo.logo svg{width:124px}.mb.mb{width:40px;height:40px}}`;r.append(s)};go()})();
