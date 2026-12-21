(function(){var h=document.getElementById('top');if(!h)return;var w=h.querySelector(':scope>.wrap');if(!w)return;
var kids=[].slice.call(w.children),vis=kids[1];if(vis)vis.setAttribute('data-hvis','');var pr=document.createElement('div');pr.style.cssText='position:absolute;top:0;left:0;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none';pr.setAttribute('aria-hidden','true');document.body.appendChild(pr);
function ext(k){var r=k.getBoundingClientRect(),t=r.top,b=r.bottom;[].forEach.call(k.querySelectorAll(':scope>*,:scope>*>*'),function(d){var q=d.getBoundingClientRect();if(q.height){b=Math.max(b,q.bottom);t=Math.min(t,q.top)}});return b-t}
function keep(){return document.documentElement.classList.contains('rkm-hvis')&&innerWidth<=760}
function fit(){if(keep()){h.style.minHeight='';kids.forEach(function(k){k.style.zoom=''});if(vis)vis.classList.remove('hv-off');return}h.style.minHeight=Math.max(0,pr.offsetHeight-(h.getBoundingClientRect().top+scrollY))+'px';kids.forEach(function(k){k.style.zoom=''});if(vis)vis.classList.remove('hv-off');
var cs=getComputedStyle(w),hs=getComputedStyle(h),band=h.querySelector(':scope>.hband'),avail=pr.offsetHeight-parseFloat(hs.paddingTop)-(band?band.offsetHeight:0)-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
var stacked=getComputedStyle(w).gridTemplateColumns.split(' ').length<2&&getComputedStyle(w).display=='grid';
if(stacked&&vis){var z=(avail-ext(kids[0])-(parseFloat(cs.rowGap)||0))/ext(vis);if(innerWidth<=640||z<.45)vis.classList.add('hv-off');else if(z<1)vis.style.zoom=z.toFixed(3);return}
kids.forEach(function(k){var n=ext(k);if(n>avail&&n>0)k.style.zoom=Math.max(.6,avail/n).toFixed(3)});}
function guard(){if(keep())return;for(var i=0;i<6;i++){var over=h.getBoundingClientRect().bottom+scrollY-pr.offsetHeight;if(over<=1)return;
var tgt=(vis&&!vis.classList.contains('hv-off'))?vis:kids[0];if(!tgt)return;var z=parseFloat(tgt.style.zoom||1),vh=tgt.getBoundingClientRect().height;if(!vh)return;
var nz=z*(vh-over-2)/vh;if(tgt===vis&&nz<.45){vis.classList.add('hv-off');vis.style.zoom='';continue}if(tgt!==vis&&nz<.7)return;tgt.style.zoom=nz.toFixed(3)}}
var t;function q(){cancelAnimationFrame(t);t=requestAnimationFrame(function(){fit();guard()})}
addEventListener('resize',q);addEventListener('load',q);if(document.fonts)document.fonts.ready.then(q);q();})();
