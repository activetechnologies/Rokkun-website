/* White papers: a cover links to #<paper id>. The hash opens that paper's pop-up, so each paper can be shared as a link. */
(function(){
var own=new RegExp(document.getElementById('main').dataset.personal,'i'),all=[].slice.call(document.querySelectorAll('.wp-d')),pops={},y=0;
/* the frame (open, close, Escape, backdrop, Tab, pull to close) is the shared pop-up: ds/rk-pop.js */
function sync(from){
 var id=location.hash.slice(1);
 all.forEach(function(d){if(d.id!==id)pops[d.id].close()});
 if(pops[id]&&!pops[id].isOpen()){document.getElementById(id).querySelector('.rk-pop-b').scrollTop=0;pops[id].open(from)}
}
function leave(){history.replaceState(null,'',location.pathname+location.search);scrollTo(0,y)}
document.querySelectorAll('.wp-wall a').forEach(function(a){a.addEventListener('click',function(e){
 e.preventDefault();y=scrollY;history.replaceState(null,'',a.getAttribute('href'));sync(a);
})});
all.forEach(function(d){
 pops[d.id]=RK.pop(d,{onClose:function(){if(location.hash.slice(1)===d.id)leave()}});
 var f=d.querySelector('form'),el=f.elements,three=[el.namedItem('name'),el.company,el.email],m=d.querySelector('.wp-msg');
 /* at: the field to put right */
 function say(t,at){m.textContent=t;m.classList.toggle('bad',!!at);three.forEach(function(i){if(i===at)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')});if(at)at.focus()}
 three.forEach(function(i){i.addEventListener('input',function(){if(m.textContent)say('')})});
 /* the server sends the paper and repeats these checks: worker/index.ts */
 f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button'),tx=m.dataset,n=three[0].value.trim(),co=three[1].value.trim(),i=three[2],v=i.value.trim();if(b.disabled)return;
  if(!n)return say(tx.name,three[0]);
  if(!co)return say(tx.company,three[1]);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return say(tx.bad,i);
  if(own.test(v.split('@')[1]))return say(tx.own,i);
  b.disabled=true;say(tx.sending);
  fetch('/api/paper',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paper:d.id,name:n,company:co,email:v,updates:el.updates.checked,website:el.website.value,visit:window.rkVisit?window.rkVisit('paper'):null})})
   .then(function(r){return r.json()}).catch(function(){return{}}).then(function(o){b.disabled=false;
    if(o.sent||o.preview)all.forEach(function(x){if(x===d)return;var y=x.querySelector('form').elements;y.namedItem('name').value=n;y.company.value=co;y.email.value=v}); /* the next paper needs no typing */
    if(o.sent||o.preview)return say((o.sent?tx.done:tx.preview).replace('{email}',v));
    var t={name:[tx.name,three[0]],company:[tx.company,three[1]],invalid:[tx.bad,i],work_only:[tx.own,i],email_domain:[tx.nomail,i]}[o.error];
    if(t)say(t[0],t[1]);else{say(o.error==='not_ready'?tx.wait:tx.failed);m.classList.add('bad')}
   })});
});
addEventListener('hashchange',function(){sync()});sync();
})();
