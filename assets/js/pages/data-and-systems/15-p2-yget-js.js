/* What we do: You get as chips, like the homepage (13 Dec 2026). Page 2 only. */
(function(){var Y=[["Production pipelines","Curated datasets","Quality checks"],["KPI definitions","Dashboards","Baseline report"],["Read and write integrations","Tested on live data"]];
function run(){var s=document.querySelector('section.sky');var gs=s?s.querySelectorAll('.lp .lp-g'):[];if(!gs.length)return setTimeout(run,150);
[].forEach.call(gs,function(g,i){var c=g.children[0],v=c&&c.querySelector('.lp-v');if(!v||!Y[i])return;var d=document.createElement('div');d.className='lp-yl';d.innerHTML=Y[i].map(function(t){return '<em>'+t+'</em>'}).join('');v.replaceWith(d)})}
setTimeout(run,500)})();
