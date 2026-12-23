/* Contact form, two steps: tap what you need and answer one question about it, then leave your details.
   1. While the visitor types, rules in the browser find the industry and timing and tick them off under the box. Nothing is sent.
   2. Continue asks /api/enquiry/read for a better reading (Claude, on the server). If that is unavailable, the rules' reading stays.
   3. The visitor corrects it, adds a name and an email address, and /api/enquiry sends it to Rokkun's inbox.
   Job applications go to Careers instead, with the text carried over in this tab only (see js/pages/careers/05-from-contact.js).
   All words and patterns come from src/content/pages/contact.ts through #ctData. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var data=JSON.parse($('#ctData').textContent),F=data.form,L=F.labels;
var card=$('#ctCard'),s1=$('#ctS1'),ask=$('#ctAsk'),needs=[].slice.call($('#ctNeeds').children),s2=$('#ctS2'),s3=$('#ctS3'),msg=$('#ctMsg'),got=$('#ctGot'),got2=$('#ctGot2'),job=$('#ctJob'),next=$('#ctNext'),err1=$('#ctErr1'),err2=$('#ctErr2'),send=$('#ctSend');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function rx(p,f){return new RegExp(p,f||'i')}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}

/* ---------- reading the message in the browser ---------- */
var topics=F.topics.map(function(t){return {id:t.id,label:t.label,r:rx(t.m)}}),inds=F.industries.map(function(t){return {label:t.label,r:rx('\\b('+t.m+')\\b')}});
var tim=rx(F.timing),yes=rx(F.job.yes),no=rx(F.job.no),cvName=rx(F.job.file),cvText=rx(F.job.fileText,'gi');
function read(t){var o={},m,i;
 for(i=0;i<topics.length;i++)if(topics[i].r.test(t)){o.topic=topics[i];break}
 for(i=0;i<inds.length;i++)if(inds[i].r.test(t)){o.industry=inds[i].label;break}
 if((m=tim.exec(t)))o.timing=m[0].charAt(0).toUpperCase()+m[0].slice(1);
 o.job=yes.test(t)&&!no.test(t);return o}

var pick=F.needs[4];
var st={jobOff:false,file:null,fileText:'',fileJob:false,off:{},ai:null,busy:false};
var now={};
function isJob(){return !st.jobOff&&(now.job||st.fileJob)}
/* details to mention, ticked off as they are found */
function strip(o){[].forEach.call(got.querySelectorAll('[data-k]'),function(c){var v=o[c.dataset.k]||'';c.classList.toggle('on',!!v);c.lastElementChild.textContent=v||L[c.dataset.k]});
 var n=$('#ctFn');n.textContent=st.file?st.file.name:n.dataset.t;$('#ctFx').hidden=!st.file}
/* step 2: the same details as tags the visitor can remove */
function chips(o){got2.textContent='';[['need',o.need],['industry',o.industry],['timing',o.timing],['file',st.file&&st.file.name]].forEach(function(w){if(!w[1]||st.off[w[0]])return;
  var c=el('span','ct-chip'),x=el('button','ct-x');c.dataset.k=w[0];c.appendChild(el('small',null,L[w[0]]));c.appendChild(el('b',null,w[1]));
  x.type='button';x.setAttribute('aria-label',L.remove+' '+L[w[0]].toLowerCase()+': '+w[1]);x.addEventListener('click',function(){if(w[0]==='file')noFile();else st.off[w[0]]=1;chips(brief())});c.appendChild(x);got2.appendChild(c)})}
function noFile(){st.file=null;st.fileText='';st.fileJob=false;refresh()}
$('#ctFx').addEventListener('click',function(){noFile();$('#ctFile').focus()});
function brief(){var a=st.ai||{};return {need:a.need||pick.need||(now.topic&&now.topic.label)||'',industry:a.industry||now.industry||'',timing:a.timing||now.timing||''}}
function fit(){msg.style.height='auto';msg.style.height=Math.min(msg.scrollHeight,Math.max(132,innerHeight*.36))+'px'}
function refresh(){var t=msg.value;now=read(t);st.ai=null;fit();strip(brief());
 var j=isJob();if(job.hidden===j){job.hidden=!j;got.hidden=j;next.querySelector('.btn-lb').textContent=j?next.dataset.b:next.dataset.a}}
var tmr;msg.addEventListener('input',function(){err1.textContent='';fit();clearTimeout(tmr);tmr=setTimeout(refresh,180)});
msg.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();s1.requestSubmit()}});
$('#ctJobNo').addEventListener('click',function(){st.jobOff=true;refresh();msg.focus()});
/* a need opens its own question on the same screen, and the choices shrink to a row; a job goes to Careers */
var cardT=$('#ctCardT'),cardN=cardT.textContent;
function choose(i,back){var n=F.needs[i],b=needs[i];if(n.job){location.href=F.careers+'#roles';return}
 needs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});pick=n;card.classList.toggle('other',!!n.other);cardT.textContent=n.other?n.label:cardN;$('#ctMsgL').textContent=n.q;msg.placeholder=n.eg;err1.textContent='';if(ask.hidden||back){ask.hidden=false;show(s1)}else rise($('#ctMsgL'));refresh();msg.focus({preventScroll:true})}
needs.forEach(function(b,i){b.addEventListener('click',function(){choose(i)})});
/* partnership and media links further down the page open the form on that choice */
[].forEach.call(document.querySelectorAll('#others [data-need]'),function(a){a.addEventListener('click',function(e){e.preventDefault();for(var i=0;i<F.needs.length;i++)if(F.needs[i].need===a.dataset.need){choose(i,true);return}})});

/* ---------- file: a CV goes to Careers, anything else travels with the enquiry ---------- */
function pdfText(f){return import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs').then(function(p){p.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
 return f.arrayBuffer().then(function(b){return p.getDocument({data:b}).promise}).then(function(d){var a=[];for(var i=1;i<=Math.min(d.numPages,6);i++)a.push(d.getPage(i).then(function(g){return g.getTextContent()}).then(function(c){return c.items.map(function(x){return x.str}).join(' ')}));return Promise.all(a)}).then(function(a){return a.join('\n')})})}
function take(f){err1.textContent='';if(!f)return;
 if(!/\.(pdf|docx?|txt)$/i.test(f.name)){err1.textContent=F.fileType;return}
 if(f.size>4194304){err1.textContent=F.fileSize;return}
 st.file=f;st.fileText='';st.fileJob=cvName.test(f.name.replace(/\.\w+$/,''));refresh();
 (/\.pdf$/i.test(f.name)?pdfText(f):/\.txt$/i.test(f.name)?f.text():Promise.resolve('')).then(function(t){if(st.file!==f)return;st.fileText=t.slice(0,12000);
  var n={};(t.match(cvText)||[]).forEach(function(x){n[x.toLowerCase()]=1});if(Object.keys(n).length>1)st.fileJob=true;refresh()}).catch(function(){})}
$('#ctFile').addEventListener('change',function(e){take(e.target.files[0]);e.target.value=''});
['dragover','dragleave','drop'].forEach(function(n){card.addEventListener(n,function(e){if(s1.hidden||!e.dataTransfer||[].indexOf.call(e.dataTransfer.types,'Files')<0)return;e.preventDefault();card.classList.toggle('drop',n==='dragover');if(n==='drop')take(e.dataTransfer.files[0])})});

/* ---------- steps ---------- */
function rise(x){if(!RM)x.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'})}
function show(x){[s1,s2,s3].forEach(function(s){s.hidden=s!==x});card.dataset.step=x!==s1?3:ask.hidden?1:2;$('#ctBack').hidden=x!==s2;rise(x);
 var b=card.getBoundingClientRect();if(b.top<64||b.top>innerHeight*.4)scrollTo({top:Math.max(0,scrollY+b.top-96),behavior:RM?'auto':'smooth'})}
function busy(btn,txt){var l=btn.querySelector('.btn-lb'),o=l.textContent;l.textContent=txt;btn.setAttribute('aria-disabled','true');st.busy=true;return function(){l.textContent=o;btn.removeAttribute('aria-disabled');st.busy=false}}
function post(url,body,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms);
 return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:c.signal}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw {status:r.status,error:j.error};return j})}).finally(function(){clearTimeout(t)})}
function toCareers(){var t=msg.value.trim();try{sessionStorage.setItem('rk-careers-note',JSON.stringify({text:(t+(st.fileText?'\n\n'+st.fileText:'')).slice(0,12000),file:st.file?st.file.name:''}))}catch(e){}location.href=F.careers+'#match'}
s1.addEventListener('submit',function(e){e.preventDefault();if(st.busy)return;clearTimeout(tmr);refresh();var t=msg.value.trim();
 if(isJob()){toCareers();return}
 if(t.length<12&&!st.file){err1.textContent=F.tooShort;msg.focus();return}
 var done=busy(next,F.reading);
 (t.length<12||pick.other?Promise.reject():post('/api/enquiry/read',{message:(pick.need?pick.label+'. ':'')+t},9000)).then(function(a){if(a.kind==='job'&&!st.jobOff){toCareers();return}st.ai=a;two(a)}).catch(function(){two(null)}).finally(done)});
function two(a){st.off={};$('#ctQuote').textContent=msg.value.trim();var b=brief();chips(b);
 $('#ctSum').textContent=a&&a.summary?a.summary:(b.need||b.industry||b.timing)?'':F.nothing;$('#ctSum').hidden=!$('#ctSum').textContent;
 var q=(a&&a.question)||'',w=$('.ct-q');w.hidden=!q;$('#ctQ').textContent=q;$('#ctA').value='';$('#ctSumL').textContent=a&&a.summary?F.summaryAi:F.summary;answers(q&&a.answers||[]);err2.textContent='';show(s2);($('#ctAs button')||$('#ctName')).focus({preventScroll:true})}
/* the question's likely answers, to tap; the visitor can also type their own */
function answers(l){var w=$('#ctAs'),i=$('#ctA');w.textContent='';l.forEach(function(t){var b=el('button','ct-an',t);b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){i.value=i.value===t?'':t;mark()});w.appendChild(b)});
 function mark(){[].forEach.call(w.children,function(b){b.setAttribute('aria-pressed',b.textContent===i.value)})}i.oninput=mark}
function edit(){show(s1);fit();msg.focus({preventScroll:true})}
$('#ctEdit').addEventListener('click',edit);
$('#ctBack').addEventListener('click',edit);

function b64(f){return new Promise(function(y,n){var r=new FileReader();r.onload=function(){y(String(r.result).split(',')[1]||'')};r.onerror=n;r.readAsDataURL(f)})}
s2.addEventListener('submit',function(e){e.preventDefault();if(st.busy)return;var v=function(id){return $(id).value.trim()};
 var bad=!v('#ctName')?['#ctName',F.missing.name]:null,D=window.ctDetails,p=D.problem();
 $('#ctName').toggleAttribute('aria-invalid',false);if(bad)$('#ctName').setAttribute('aria-invalid','true');
 if(!bad&&p)bad=['#'+p.id,p.id==='ctEmail'&&!v('#ctEmail')?F.missing.email:$('#'+p.id+'N').textContent];
 if(bad){err2.textContent=bad[1];$(bad[0]).focus();return}err2.textContent='';
 var b=brief(),done=busy(send,F.sending),me={name:v('#ctName'),email:v('#ctEmail')},w=D.values();
 (st.file?b64(st.file):Promise.resolve(null)).then(function(d){return post('/api/enquiry',{message:msg.value.trim(),name:me.name,email:me.email,company:v('#ctCo'),phone:w.phone,country:w.country,
  need:st.off.need?'':b.need,industry:st.off.industry?'':b.industry,timing:st.off.timing?'':b.timing,question:$('.ct-q').hidden?'':$('#ctQ').textContent,answer:v('#ctA'),website:s2.elements.website.value,
  file:d?{name:st.file.name,data:d}:null},30000)})
 .then(function(r){ok(me,r.preview)}).catch(function(x){if(x&&x.error==='email_domain'){D.deadDomain();err2.textContent=$('#ctEmailN').textContent;return}err2.textContent=fill(x&&x.status===429?F.slow:F.failed,{phone:F.phone})}).finally(done)});
function ok(me,pre){me.name=me.name.split(/\s+/)[0];s3.textContent='';s3.appendChild(el('h2',null,fill(pre?F.preview:F.sent,me)));s3.appendChild(el('p',null,fill(pre?F.previewText:F.sentText,me)));
 var a=el('button','ab-lk');a.type='button';a.appendChild(el('span',null,F.another));a.addEventListener('click',function(){s1.reset();s2.reset();window.ctDetails.reset();st.file=null;st.fileText='';st.fileJob=st.jobOff=false;needs.forEach(function(x){x.removeAttribute('aria-pressed')});pick=F.needs[4];card.classList.remove('other');cardT.textContent=cardN;refresh();ask.hidden=true;show(s1);needs[0].focus({preventScroll:true})});s3.appendChild(a);
 show(s3);s3.focus({preventScroll:true})}

refresh();
})();
