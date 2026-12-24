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
 var f=d.querySelector('form'),i=f.elements.email,m=d.querySelector('.wp-msg');
 function say(t,bad){m.textContent=t;m.classList.toggle('bad',!!bad);if(bad)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')}
 i.addEventListener('input',function(){if(m.textContent)say('')});
 /* the server sends the paper and repeats these checks: worker/index.ts */
 f.addEventListener('submit',function(e){e.preventDefault();var v=i.value.trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){say(m.dataset.bad,true);i.focus();return}
  if(own.test(v.split('@')[1])){say(m.dataset.own,true);i.focus();return}
  var b=f.querySelector('button'),tx=m.dataset;if(b.disabled)return;b.disabled=true;say(tx.sending);
  fetch('/api/paper',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paper:d.id,email:v,updates:f.elements.updates.checked,website:f.elements.website.value})})
   .then(function(r){return r.json()}).catch(function(){return{}}).then(function(o){b.disabled=false;
    if(o.sent||o.preview)return say((o.sent?tx.done:tx.preview).replace('{email}',v));
    var t={invalid:tx.bad,work_only:tx.own,email_domain:tx.nomail}[o.error];
    if(t){say(t,true);i.focus()}else{say(o.error==='not_ready'?tx.wait:tx.failed);m.classList.add('bad')}
   })});
});
addEventListener('hashchange',function(){sync()});sync();
})();
