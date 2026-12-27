/* Contact form, step 2: checks the email address while it is typed, and picks the country and phone code.
   Email: spelling, personal and temporary addresses are checked here at once; whether the domain can receive mail is asked from
   /api/enquiry/check. If that is unavailable the address is accepted.
   Country and phone code: ds/st-tel.js. Typing a number with + changes the code.
   Words and address lists come from src/content/pages/contact.ts through #ctData. 03-form.js uses window.ctDetails. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)},F=JSON.parse($('#ctData').textContent).form,T=F.details;
function fill(t,o){return t.replace(/\{(\w+)\}/g,function(m,k){return o[k]})}
function ask(b){var c=new AbortController(),t=setTimeout(function(){c.abort()},4000);
 return fetch('/api/enquiry/check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:c.signal}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).finally(function(){clearTimeout(t)})}
/* the line under a field: s is ok, info, bad or empty */
function note(id,s,text,btn){var i=$(id),n=$(id+'N');i.parentNode.closest('.ct-f').dataset.s=s;i.toggleAttribute('aria-invalid',false);if(s==='bad')i.setAttribute('aria-invalid','true');n.textContent=text||'';if(btn)n.appendChild(btn)}

/* ---------- email ---------- */
var mail=$('#ctEmail'),own=new RegExp(T.personal,'i'),temp=new RegExp(T.temporary,'i'),known={},tm;
function domain(v){var m=/^[^\s@,;<>"]+@((?:[^\s@.,;<>"]+\.)+[^\s@.,;<>"]{2,})$/.exec(v);return m?m[1].toLowerCase():''}
/* one slip apart: a letter missing, added, changed, or two swapped */
function near(a,b){if(a===b||Math.abs(a.length-b.length)>1)return false;var i=0,x=a.length,y=b.length;while(i<x&&a[i]===b[i])i++;while(x>i&&y>i&&a[x-1]===b[y-1]){x--;y--}
 return x-i<2&&y-i<2||(x-i===2&&y-i===2&&a[i]===b[i+1]&&a[i+1]===b[i])}
function better(d){var f=d.replace(/\.(con|cmo|ocm|comm|vom|xom|cim)$/,'.com');if(own.test(f))return f===d?'':f;
 return T.common.filter(function(c){return near(f,c)})[0]||(f===d?'':f)}
function look(left){clearTimeout(tm);var v=mail.value.trim(),d=domain(v);
 if(!d){note('#ctEmail',left&&v?'bad':'',left&&v?F.missing.email:'');return}
 if(temp.test(d)){note('#ctEmail','bad',T.temp);return}
 var g=better(d),old=$('#ctEmailN .ct-fix');if(g){if(old&&old.textContent===v.slice(0,v.lastIndexOf('@')+1)+g)return; /* redrawing it would lose the tap that is under way */
  var b=document.createElement('button');b.type='button';b.className='ct-fix';b.textContent=v.slice(0,v.lastIndexOf('@')+1)+g;
  b.addEventListener('click',function(){mail.value=b.textContent;look(true);mail.focus()});note('#ctEmail','info',T.didYouMean+' ',b);return}
 if(known[d]===false){note('#ctEmail','bad',fill(T.dead,{domain:d}));return}
 note('#ctEmail',own.test(d)?'info':known[d]?'ok':'',own.test(d)?T.own:'');
 if(known[d]===undefined&&!own.test(d))tm=setTimeout(function(){ask({email:v}).then(function(r){known[d]=typeof r.mail==='boolean'?r.mail:null;if(domain(mail.value.trim())===d)look(left)})},left?0:300)}
mail.addEventListener('input',function(){look(false)});
mail.addEventListener('blur',function(){look(true)});

/* ---------- country and phone (ds/st-tel.js). The country sets the code until a number has been typed ---------- */
var R=window.rkTel,C=R.C,land=$('#ctLand'),tel=$('#ctTel');
var phone=R.field({id:'ct',input:tel,near:function(){return land.value},changed:function(){number(true)}});
function showLand(){$('#ctLandT').textContent=C[land.value]?C[land.value].name:T.pick;$('#ctLandB').classList.toggle('none',!C[land.value])}
R.list({button:$('#ctLandB'),select:land,title:T.country,codes:false});
land.addEventListener('change',function(){showLand();if(C[land.value]&&!tel.value.trim())phone.set(land.value)});
function guess(){var t=false;land.value='';showLand();phone.set('');land.addEventListener('change',function(){t=true},{once:true});
 function find(){R.find(function(id){if(t)return;land.value=id;showLand();if(!tel.value.trim())phone.set(id)})}
 /* the server is asked only once the visitor starts the form */
 if(R.known())find();else $('#ctS1').addEventListener('focusin',find,{once:true})}
function number(left){if(!tel.value.trim()){note('#ctTel','');return}
 if(phone.good())note('#ctTel','ok');else note('#ctTel',left?'bad':'',left?phone.problem():'')}
tel.addEventListener('input',function(){number(false)});
tel.addEventListener('blur',function(){number(true)});

guess();
window.ctDetails={
 /* the first field that needs attention, or null */
 problem:function(){look(true);number(true);return [mail,tel].filter(function(i){return i.getAttribute('aria-invalid')||(i===mail&&!domain(i.value.trim()))})[0]||null},
 deadDomain:function(){var d=domain(mail.value.trim());known[d]=false;look(true);mail.focus()},
 values:function(){return {country:C[land.value]?C[land.value].name:'',phone:phone.value()}},
 reset:function(){note('#ctEmail','');note('#ctTel','');guess()}
};
})();
