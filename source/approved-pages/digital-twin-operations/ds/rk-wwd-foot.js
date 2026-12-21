(function(){var m=['f2','2'];if(!m)return;var s=document.querySelector('section.sky');
function run(){var gs=s.querySelectorAll('.lp .lp-g');if(!gs.length)return setTimeout(run,150);s.classList.add('ft-'+m[1]);
if(m[1]==='2')[].forEach.call(gs,function(g){var v=g.children[1]&&g.children[1].querySelector('.lp-v');if(!v||v.dataset.c)return;v.dataset.c=1;var parts=v.textContent.split(/\s*·\s*/);var d=document.createElement('div');d.className='lp-chips';parts.forEach(function(p){var sp=document.createElement('span');sp.textContent=p;d.appendChild(sp)});v.replaceWith(d)});
// ask link after footer stays last
[].forEach.call(s.querySelectorAll('.lp'),function(L){var a=L.querySelector('.lp-ask');if(a)L.appendChild(a)})}
setTimeout(run,450)})();