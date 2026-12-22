/* Contact form: one message box that becomes a short form.
   1. While the visitor types, rules in the browser find the need, industry and timing and underline those words. Nothing is sent.
   2. Continue asks /api/enquiry/read for a better reading (Claude, on the server). If that is unavailable, the rules' reading stays.
   3. The visitor corrects it, adds a name and an email address, and /api/enquiry sends it to Rokkun's inbox.
   Job applications go to Careers instead, with the text carried over in this tab only (see js/pages/careers/05-from-contact.js).
   All words and patterns come from src/content/pages/contact.ts through #ctData. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var data=JSON.parse($('#ctData').textContent),F=data.form,L=F.labels;
var hero=$('#contact'),s1=$('#ctS1'),s2=$('#ctS2'),s3=$('#ctS3'),msg=$('#ctMsg'),mir=$('#ctMir'),got=$('#ctGot'),got2=$('#ctGot2'),job=$('#ctJob'),next=$('#ctNext'),err1=$('#ctErr1'),err2=$('#ctErr2'),send=$('#ctSend');
var sky=window.CTGlobe($('#ctSky'),{offices:data.offices,lat:-40,lon:47,body:.5,dot:420,lift:.05,labels:900,sway:true,layout:function(w,h){var r=w<700?w*.86:Math.min(w*.62,1100);return {x:w/2,y:h-Math.min(h*.36,r*.42)+r,r:r}}});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function rx(p,f){return new RegExp(p,f||'i')}
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}

/* ---------- reading the message in the browser ---------- */
var topics=F.topics.map(function(t){return {id:t.id,label:t.label,q:t.q,r:rx(t.m)}}),inds=F.industries.map(function(t){return {label:t.label,r:rx('\\b('+t.m+')\\b')}});
var tim=rx(F.timing),yes=rx(F.job.yes),no=rx(F.job.no),cvName=rx(F.job.file),cvText=rx(F.job.fileText,'gi');
function hit(r,t){var m=r.exec(t);return m?{i:m.index,n:m[0].length,t:m[0]}:null}
function read(t){var o={spans:[]},m,i;
 for(i=0;i<topics.length;i++)if((m=hit(topics[i].r,t))){o.topic=topics[i];o.spans.push(m);break}
 for(i=0;i<inds.length;i++)if((m=hit(inds[i].r,t))){o.industry=inds[i].label;o.spans.push(m);break}
 if((m=hit(tim,t))){o.timing=m.t.charAt(0).toUpperCase()+m.t.slice(1);o.spans.push(m)}
 o.job=yes.test(t)&&!no.test(t);return o}

var st={jobOff:false,file:null,fileText:'',fileJob:false,off:{},seen:{},ai:null,busy:false};
var now={spans:[]};
function isJob(){return !st.jobOff&&(now.job||st.fileJob)}
function chips(box,o,edit){
 var want=[['need',o.need],['industry',o.industry],['timing',o.timing],['file',st.file&&st.file.name]].filter(function(x){return x[1]&&!st.off[x[0]]});
 [].slice.call(box.children).forEach(function(c){if(!want.some(function(w){return w[0]===c.dataset.k&&w[1]===c.dataset.v}))c.remove()});
 want.forEach(function(w){if([].some.call(box.children,function(c){return c.dataset.k===w[0]}))return;
  var c=el('span','ct-chip');c.dataset.k=w[0];c.dataset.v=w[1];c.appendChild(el('small',null,L[w[0]]));c.appendChild(el('b',null,w[1]));
  if(edit||w[0]==='file'){var x=el('button','ct-x');x.type='button';x.setAttribute('aria-label',L.remove+' '+L[w[0]].toLowerCase()+': '+w[1]);x.addEventListener('click',function(){if(w[0]==='file'){st.file=null;st.fileText='';st.fileJob=false;refresh()}else st.off[w[0]]=1;c.remove();if(edit)chips(got2,brief(),true)});c.appendChild(x)}
  box.appendChild(c);if(!RM)c.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'})})}
function brief(){var a=st.ai||{};return {need:a.need||(now.topic&&now.topic.label)||'',industry:a.industry||now.industry||'',timing:a.timing||now.timing||''}}
function mirror(t){mir.textContent='';var p=0;now.spans.slice().sort(function(a,b){return a.i-b.i}).forEach(function(s){if(s.i<p)return;mir.appendChild(document.createTextNode(t.slice(p,s.i)));mir.appendChild(el('mark',null,t.substr(s.i,s.n)));p=s.i+s.n});mir.appendChild(document.createTextNode(t.slice(p)+'\n'))}
function fit(){msg.style.height='auto';msg.style.height=Math.min(msg.scrollHeight,innerHeight*.42)+'px';mir.scrollTop=msg.scrollTop}
function refresh(){var t=msg.value;now=read(t);st.ai=null;mirror(t);fit();chips(got,brief(),false);
 now.spans.forEach(function(s){var k=s.t.toLowerCase();if(!st.seen[k]){st.seen[k]=1;sky.pulse()}});
 var j=isJob();if(job.hidden===j){job.hidden=!j;next.querySelector('.btn-lb').textContent=j?next.dataset.b:next.dataset.a}
 hero.classList.toggle('typing',!!t)}
var tmr;msg.addEventListener('input',function(){stopDemo();err1.textContent='';mirror(msg.value);fit();clearTimeout(tmr);tmr=setTimeout(refresh,180)});
msg.addEventListener('scroll',function(){mir.scrollTop=msg.scrollTop});
msg.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();s1.requestSubmit()}});
$('#ctJobNo').addEventListener('click',function(){st.jobOff=true;refresh();msg.focus()});
[].forEach.call($('#ctSt').children,function(b){b.addEventListener('click',function(){stopDemo();if(!msg.value.trim()||[].some.call($('#ctSt').children,function(x){return x.dataset.t===msg.value}))msg.value=b.dataset.t;else msg.value=msg.value.replace(/\s*$/,' ')+b.dataset.t;msg.focus();msg.setSelectionRange(msg.value.length,msg.value.length);refresh()})});

/* example messages type themselves into the empty box: three, then they stop */
var demo=0;function stopDemo(){clearTimeout(demo);demo=-1;msg.placeholder=F.examples[0]}
if(!RM){var k=0,ch=0;(function type(){if(demo===-1)return;var s=F.examples[k];ch++;msg.placeholder=s.slice(0,ch);if(ch<s.length)demo=setTimeout(type,34);else if(k<F.examples.length-1){k++;ch=0;demo=setTimeout(type,2400)}})();msg.addEventListener('focus',stopDemo,{once:true})}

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
var card=$('#ctCard');['dragover','dragleave','drop'].forEach(function(n){card.addEventListener(n,function(e){if(s1.hidden||!e.dataTransfer||[].indexOf.call(e.dataTransfer.types,'Files')<0)return;e.preventDefault();card.classList.toggle('drop',n==='dragover');if(n==='drop')take(e.dataTransfer.files[0])})});

/* ---------- steps ---------- */
function show(x){[s1,s2,s3].forEach(function(s){s.hidden=s!==x});hero.classList.toggle('two',x!==s1);
 if(!RM)x.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'});
 var b=card.getBoundingClientRect();if(b.top<80||b.bottom>innerHeight)scrollTo({top:Math.max(0,scrollY+b.top-96),behavior:RM?'auto':'smooth'})}
function busy(btn,txt){var l=btn.querySelector('.btn-lb'),o=l.textContent;l.textContent=txt;btn.setAttribute('aria-disabled','true');st.busy=true;return function(){l.textContent=o;btn.removeAttribute('aria-disabled');st.busy=false}}
function post(url,body,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms);
 return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:c.signal}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw {status:r.status,error:j.error};return j})}).finally(function(){clearTimeout(t)})}
function toCareers(){var t=msg.value.trim();try{sessionStorage.setItem('rk-careers-note',JSON.stringify({text:(t+(st.fileText?'\n\n'+st.fileText:'')).slice(0,12000),file:st.file?st.file.name:''}))}catch(e){}location.href=F.careers+'#match'}
s1.addEventListener('submit',function(e){e.preventDefault();if(st.busy)return;clearTimeout(tmr);refresh();var t=msg.value.trim();
 if(isJob()){toCareers();return}
 if(t.length<12&&!st.file){err1.textContent=F.tooShort;msg.focus();return}
 var done=busy(next,F.reading);sky.pulse(true);
 (t.length<12?Promise.reject():post('/api/enquiry/read',{message:t},9000)).then(function(a){if(a.kind==='job'&&!st.jobOff){toCareers();return}st.ai=a;two(a)}).catch(function(){two(null)}).finally(done)});
function two(a){st.off={};$('#ctQuote').textContent=msg.value.trim();var b=brief();got2.textContent='';chips(got2,b,true);
 $('#ctSum').textContent=a&&a.summary?a.summary:(b.need||b.industry||b.timing)?'':F.nothing;$('#ctSum').hidden=!$('#ctSum').textContent;
 var q=(a&&a.question)||(now.topic&&now.topic.q)||'',w=$('.ct-q');w.hidden=!q;$('#ctQ').textContent=q;$('#ctA').value='';err2.textContent='';show(s2);$('#ctName').focus({preventScroll:true})}
$('#ctEdit').addEventListener('click',function(){show(s1);fit();msg.focus({preventScroll:true})});

function b64(f){return new Promise(function(y,n){var r=new FileReader();r.onload=function(){y(String(r.result).split(',')[1]||'')};r.onerror=n;r.readAsDataURL(f)})}
s2.addEventListener('submit',function(e){e.preventDefault();if(st.busy)return;var v=function(id){return $(id).value.trim()};
 var bad=!v('#ctName')?['#ctName',F.missing.name]:!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('#ctEmail'))?['#ctEmail',F.missing.email]:null;
 ['#ctName','#ctEmail'].forEach(function(i){$(i).toggleAttribute('aria-invalid',!!bad&&bad[0]===i);if(bad&&bad[0]===i)$(i).setAttribute('aria-invalid','true')});
 if(bad){err2.textContent=bad[1];$(bad[0]).focus();return}err2.textContent='';
 var b=brief(),done=busy(send,F.sending),me={name:v('#ctName'),email:v('#ctEmail')};
 (st.file?b64(st.file):Promise.resolve(null)).then(function(d){return post('/api/enquiry',{message:msg.value.trim(),name:me.name,email:me.email,company:v('#ctCo'),phone:v('#ctTel'),
  need:st.off.need?'':b.need,industry:st.off.industry?'':b.industry,timing:st.off.timing?'':b.timing,question:$('.ct-q').hidden?'':$('#ctQ').textContent,answer:v('#ctA'),website:s2.elements.website.value,
  file:d?{name:st.file.name,data:d}:null},30000)})
 .then(function(r){ok(me,r.preview)}).catch(function(x){err2.textContent=fill(x&&x.status===429?F.slow:F.failed,{phone:F.phone})}).finally(done)});
function ok(me,pre){me.name=me.name.split(/\s+/)[0];s3.textContent='';s3.appendChild(el('h2',null,fill(pre?F.preview:F.sent,me)));s3.appendChild(el('p',null,fill(pre?F.previewText:F.sentText,me)));
 var a=el('button','ab-lk');a.type='button';a.appendChild(el('span',null,F.another));a.addEventListener('click',function(){s1.reset();s2.reset();st.file=null;st.fileText='';st.fileJob=st.jobOff=false;refresh();show(s1);msg.focus()});s3.appendChild(a);
 show(s3);s3.focus({preventScroll:true});sky.pulse(true);setTimeout(function(){sky.pulse(true)},700)}

/* 'Get in touch' in the header points at #contact: put the cursor in the box */
addEventListener('hashchange',function(){if(location.hash==='#contact'&&!s1.hidden)msg.focus()});
refresh();
})();
