(function(){var FULL={'Onboarding':'Customer onboarding','Inspection':'Quality inspection','Referrals':'Referral intake','Invoices':'Invoice matching'};
var DN='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
function go(tb,card){if(!tb||!card||card.previousElementSibling&&card.previousElementSibling.className==='rk-pk')return;var tabs=[].slice.call(tb.querySelectorAll('[role=tab]'));
function nm(t){var x=t.querySelector('span').textContent.trim();return FULL[x]||x}function ind(t){var s=t.querySelector('small');return s?s.textContent.trim():''}
var w=document.createElement('p');w.className='rk-pk';var id='pkm'+Math.random().toString(36).slice(2,7);
w.innerHTML='Follow one <button type="button" class="pk-b" aria-haspopup="listbox" aria-expanded="false" aria-controls="'+id+'"><span class="pk-w"></span>'+DN+'</button> case in <span class="pk-i"></span>, step by step.<ul class="pk-m" role="listbox" id="'+id+'" aria-label="Example workflows"></ul>';
var b=w.querySelector('.pk-b'),wd=w.querySelector('.pk-w'),ii=w.querySelector('.pk-i'),m=w.querySelector('.pk-m'),fo=-1;
tabs.forEach(function(t,i){var li=document.createElement('li');li.setAttribute('role','option');li.innerHTML='<span>'+nm(t)+'</span><small>'+ind(t)+'</small>';li.addEventListener('click',function(){pick(i)});m.appendChild(li)});
function cur(){for(var i=0;i<tabs.length;i++)if(tabs[i].getAttribute('aria-selected')==='true')return i;return 0}
function open(o){m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);if(o){fo=cur();mark()}}
function mark(){[].forEach.call(m.children,function(li,i){li.classList.toggle('fo',i===fo)})}
function pick(i){open(false);if(i!==cur())tabs[i].click();b.focus()}
var first=true;function sync(){var c=cur(),t=tabs[c];[].forEach.call(m.children,function(li,i){li.setAttribute('aria-selected',i===c)});
 function set(){wd.textContent=nm(t).toLowerCase();ii.textContent=ind(t).toLowerCase()}
 if(first||matchMedia('(prefers-reduced-motion:reduce)').matches){set();first=false;return}
 wd.classList.add('sw');setTimeout(function(){set();wd.classList.remove('sw')},180)}
b.addEventListener('click',function(e){e.stopPropagation();open(!m.classList.contains('on'))});
b.addEventListener('keydown',function(e){var on=m.classList.contains('on');
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!on){open(true);return}fo=(fo+(e.key==='ArrowDown'?1:-1)+tabs.length)%tabs.length;mark()}
 else if((e.key==='Enter'||e.key===' ')&&on){e.preventDefault();pick(fo)}else if(e.key==='Escape'&&on){open(false)}});
document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});
card.parentNode.insertBefore(w,card);tb.style.display='none';sync();
tabs.forEach(function(t){new MutationObserver(sync).observe(t,{attributes:true,attributeFilter:['aria-selected']})})}
go(document.querySelector('.bmd-tb'),document.querySelector('#bmd'));go(document.querySelector('.wf-tb'),document.querySelector('#wf .bm-s'))})();
