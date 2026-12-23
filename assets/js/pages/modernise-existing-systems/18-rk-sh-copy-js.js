(function(){var C={"signs": {"i": "Most still work. But changes take months, screens slow teams down, experts are leaving and AI can't reach the data."}, "run": {"h": "Four steps. The business keeps running throughout."}, "ai": {"h": "Big enough to carry the risk. Small enough to care.", "i": "Consultancies are priced for the Fortune 500. Freelancers rarely have the team. We've done this for 19 years."}};function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function run(){Object.keys(C).forEach(function(id){var s=document.getElementById(id);if(!s)return;var x=C[id];var h=s.querySelector('h2');var hd=h&&h.closest('.head,.qhead');var p=hd&&hd.lastElementChild&&hd.lastElementChild.tagName==='P'?hd.lastElementChild:null;
if(x.h&&h){h.innerHTML='<span class="sh-dr">'+esc(x.h)+'</span>'}
if(x.i&&p){var a=p.querySelector('a');p.innerHTML='<span class="sh-dr">'+esc(x.i)+'</span>'}
if(x.n&&p){p.insertAdjacentHTML('beforeend','<span class="sh-note"><span class="sh-dr">'+esc(x.n)+'</span></span>')}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
