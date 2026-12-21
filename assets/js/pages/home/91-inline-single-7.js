(()=>{const S=[
[["CEO","Which AI projects will actually pay back?","A ranked list, measured first"],
 ["Board","We need an AI plan the board can defend.","A roadmap with each use case valued"],
 ["CFO","We can't tell which AI spend is paying off.","A baseline to measure every use case"],
 ["COO","Teams are running AI pilots that go nowhere.","One prioritised plan across teams"],
 ["CTO","We don't know which model or stack to pick.","The right model for each task"]],
[["Finance","Month-end reporting takes us a full week.","Connected data and live dashboards"],
 ["Marketing and sales","Half our leads are never followed up.","One clean lead record, scored"],
 ["Operations","Our data sits in a dozen systems.","A single trusted data platform"],
 ["CTO","Our systems don't talk to each other.","Your core systems, connected"],
 ["Leadership","Every team reports a different number.","One source of truth, with live BI"]],
[["Customer service","We answer the same questions all day.","An AI agent that escalates hard cases"],
 ["Finance","We match invoices to orders by hand.","Document AI that flags mismatches"],
 ["Field service","Job reports get written hours later.","A voice assistant that fills them in"],
 ["Operations","We overstock slow sellers, run out of fast ones.","Demand forecasting, item by item"],
 ["Manufacturing","We only catch bad welds at the leak test.","Camera checks at the welding robot"],
 ["Healthcare","Discharge summaries take hours to write.","A private model, on your own servers"]],
[["IT","AI costs keep rising and no one checks answers.","Monitoring, evals and cost controls"],
 ["Risk and compliance","No one governs our agents from three vendors.","One registry with a full audit trail"],
 ["CISO","We can't show auditors how our AI decides.","Audit trails and assurance reports"],
 ["Operations","Staff stopped using the AI tool we launched.","Adoption support and clear handover"],
 ["CIO","Our AI answers are drifting over time.","Evaluations that catch drift early"]]];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function build(){document.querySelectorAll('#acList .ac-item').forEach((it,k)=>{if(!S[k]||it.querySelector('.ey-say'))return;const L=it.querySelector('.ac-grid>div');if(!L)return;
 const d=document.createElement('div');d.className='ey-say';
 d.innerHTML='<b><span class="ey-lb">What leaders ask<em class="ey-chip">'+S[k][0][0]+'</em></span>'+(S[k].length>1?'<span class="ey-nv"><button type="button" aria-label="Previous">←</button><i>1 of '+S[k].length+'</i><button type="button" aria-label="Next">→</button></span>':'')+'</b><div class="ey-st">'+S[k].map((e,j)=>'<div class="ey-it'+(j?'':' on')+'"><p>“'+e[1]+'”</p><div class="ey-wd"><small>How we solve it</small><em>'+e[2]+'</em></div></div>').join('')+'</div>';
 L.appendChild(d);if(S[k].length<2)return;let i=0,hov=false,last=Date.now();d.onmouseenter=()=>hov=true;d.onmouseleave=()=>hov=false;
 const go=n=>{const xs=d.querySelectorAll('.ey-it');xs[i].classList.remove('on');i=(n+xs.length)%xs.length;xs[i].classList.add('on');d.querySelector('b i').textContent=(i+1)+' of '+xs.length;d.querySelector('.ey-chip').textContent=S[k][i][0];last=Date.now()};
 const bs=d.querySelectorAll('.ey-nv button');bs[0].onclick=e=>{e.stopPropagation();go(i-1)};bs[1].onclick=e=>{e.stopPropagation();go(i+1)};
 if(reduce)return;setInterval(()=>{if(hov||!it.classList.contains('open')||Date.now()-last<4400)return;go(i+1)},500)})}
build();const A=document.getElementById('acList');A&&new MutationObserver(build).observe(A,{childList:true,subtree:true});})();
