/* Contact form, step 2: checks the email address while it is typed, and picks the country and phone code.
   Email: spelling, personal and temporary addresses are checked here at once; whether the domain can receive mail is asked from
   /api/enquiry/check. If that is unavailable the address is accepted.
   Country: from the browser's time zone, or from the server when the browser cannot tell. Typing a number with + changes the code.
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

/* ---------- country and phone. Each entry is a country, its calling code and how many digits its numbers have ---------- */
var C={},order=[],land=$('#ctLand'),code=$('#ctCode'),tel=$('#ctTel'),names;
'US1:10 AG1:10 AI1:10 AS1:10 BB1:10 BM1:10 BS1:10 CA1:10 DM1:10 DO1:10 GD1:10 GU1:10 JM1:10 KN1:10 KY1:10 LC1:10 MP1:10 MS1:10 PR1:10 SX1:10 TC1:10 TT1:10 VC1:10 VG1:10 VI1:10 RU7:10 KZ7:10 EG20:8-10 ZA27:5-9 GR30:10 NL31:9-11 BE32:8-9 FR33:9 ES34:9 HU36:8-9 IT39:6-12 VA39:6-11 RO40:6-9 CH41:9 AT43:4-13 GB44:9-10 GG44:10 IM44:10 JE44:10 DK45:8 SE46:7-9 NO47:8 SJ47:8 PL48:7-9 DE49:5-15 PE51:8-9 MX52:10 CU53:6-10 AR54:10-11 BR55:10-11 CL56:9 CO57:8-10 VE58:10 MY60:8-10 AU61:9 CC61:9 CX61:9 ID62:7-12 PH63:6-10 NZ64:8-10 SG65:8 TH66:8-9 JP81:9-10 KR82:5-10 VN84:9-10 CN86:7-11 TR90:10 IN91:10 PK92:9-10 AF93:9 LK94:9 MM95:6-10 IR98:6-10 SS211:9 MA212:9 EH212:9 DZ213:8-9 TN216:8 LY218:9 GM220:7-9 SN221:9 MR222:8 ML223:8 GN224:8-9 CI225:10 BF226:8 NE227:8 TG228:8 BJ229:10 MU230:7-8 LR231:7-9 SL232:8 GH233:9 NG234:10 TD235:8 CF236:8 CM237:9 CV238:7 ST239:7 GQ240:9 GA241:7-8 CG242:9 CD243:7-10 AO244:9 GW245:9 IO246:7 AC247:5 SC248:7 SD249:9 RW250:8-9 ET251:9 SO252:6-9 DJ253:8 KE254:7-9 TZ255:9 UG256:9 BI257:8 MZ258:8-9 ZM260:9 MG261:9 RE262:9 YT262:9 ZW263:9 NA264:8-9 MW265:7-9 LS266:8 BW267:7-8 SZ268:8 KM269:7 SH290:4-5 TA290:4 ER291:7 AW297:7 FO298:6 GL299:6 GI350:8 PT351:9 LU352:4-11 IE353:7-10 IS354:7-9 AL355:8-9 MT356:8 CY357:8 FI358:5-10 AX358:6-10 BG359:6-9 LT370:8 LV371:8 EE372:7-8 MD373:8 AM374:8 BY375:9 AD376:6-9 MC377:8-9 SM378:8-10 UA380:9 RS381:7-12 ME382:8 XK383:8-12 HR385:8-9 SI386:8 BA387:8-9 MK389:8 CZ420:9 SK421:6-9 LI423:7-9 FK500:5 BZ501:7 GT502:8 SV503:8 HN504:8 NI505:8 CR506:8 PA507:7-8 PM508:6-9 HT509:8 GP590:9 BL590:9 MF590:9 BO591:8 GY592:7 EC593:8-9 GF594:9 PY595:7-9 MQ596:9 SR597:6-7 UY598:8 CW599:7-8 BQ599:7 TL670:7-8 NF672:6 BN673:7 NR674:7 PG675:7-8 TO676:5-7 SB677:5-7 VU678:5-7 FJ679:7 PW680:7 WF681:6 CK682:5 NU683:4-7 WS685:5-10 KI686:5-8 NC687:6 TV688:5-7 PF689:8 TK690:4-7 FM691:7 MH692:7 KP850:8-10 HK852:8 MO853:8 KH855:8-9 LA856:8-10 BD880:6-10 TW886:8-9 MV960:7 LB961:7-8 JO962:8-9 SY963:8-9 IQ964:8-10 KW965:8 SA966:9 YE967:7-9 OM968:8 PS970:8-9 AE971:8-9 IL972:8-12 BH973:8 QA974:8 BT975:7-8 MN976:8-10 NP977:8-10 TJ992:9 TM993:8 AZ994:9 GE995:9 KG996:9 UZ998:9'.split(' ').forEach(function(x){var m=/^(..)(\d+):(\d+)-?(\d*)$/.exec(x);C[m[1]]={id:m[1],code:m[2],min:+m[3],max:+(m[4]||m[3])};order.push(C[m[1]])});
try{names=new Intl.DisplayNames('en-GB',{type:'region'})}catch(e){}
order.forEach(function(c){c.name=names?names.of(c.id):c.id});
order.forEach(function(c){land.add(new Option(c.name,c.id));code.add(new Option(c.name,c.id))});
/* the two selects hold the values, so that the browser can fill them in; the buttons beside them open the searchable list */
function setCode(id){code.value=id;$('#ctCodeT').textContent=C[id]?'+'+C[id].code:T.code}
function showLand(){$('#ctLandT').textContent=C[land.value]?C[land.value].name:T.pick;$('#ctLandB').classList.toggle('none',!C[land.value])}
var az=order.slice().sort(function(a,b){return a.name.localeCompare(b.name)}),mine='';
function list(b,sel,title,codes,then){b.addEventListener('click',function(){window.ctPicker({title:title,codes:codes,items:az,value:sel.value,from:b,
 first:[mine,'IN','GB','US','AE','AU'].filter(function(x,i,a){return x&&a.indexOf(x)===i}),pick:function(id){sel.value=id;sel.dispatchEvent(new Event('change'));if(then)then()}})})}
list($('#ctLandB'),land,T.country,false);list($('#ctCodeB'),code,T.codeTitle,true,function(){tel.focus({preventScroll:true})});
function setLand(id){if(!C[id])return;mine=id;land.value=id;showLand();if(!tel.value.trim())setCode(id)}
function here(){var z,i,l;try{z=Intl.DateTimeFormat().resolvedOptions().timeZone;for(i=0;i<order.length;i++){l=new Intl.Locale('und-'+order[i].id);l=l.getTimeZones?l.getTimeZones():l.timeZones;if(l&&l.indexOf(z)>-1)return order[i].id}}catch(e){}return ''}
function guess(){var h=here(),t=false;land.value='';showLand();setCode('');if(h){setLand(h);return}
 land.addEventListener('change',function(){t=true},{once:true});
 /* only once the visitor starts the form */
 $('#ctNeeds').addEventListener('click',function(){ask({}).then(function(r){if(!t)setLand(C[r.country]?r.country:(/-([A-Z]{2})\b/.exec(navigator.language)||[])[1])})},{once:true})}
land.addEventListener('change',function(){showLand();if(C[land.value]&&!tel.value.trim())setCode(land.value)});
code.addEventListener('change',function(){setCode(code.value);number(true)});
/* a number typed or filled in with + or 00 moves its code to the box on the left */
function split(){var m=/^\s*(?:\+|00)([\d\s().-]+)$/.exec(tel.value);if(!m)return;var d=m[1].replace(/\D/g,''),c=[C[code.value],C[land.value]].concat(order).filter(function(x){return x&&d.indexOf(x.code)===0})[0];
 if(c){setCode(c.id);tel.value=d.slice(c.code.length)}}
function digits(){var c=C[code.value],d=tel.value.replace(/\D/g,'');if(!c)return d;function fits(x){return x.length>=c.min&&x.length<=c.max}
 if(c.id!=='IT'&&d[0]==='0'&&fits(d.slice(1)))return d.slice(1);
 if(!fits(d)&&d.indexOf(c.code)===0&&fits(d.slice(c.code.length)))return d.slice(c.code.length);return d}
function number(left){var c=C[code.value],d=digits();if(!tel.value.trim()){note('#ctTel','');return}
 var good=/^[\d\s()+.-]+$/.test(tel.value)&&!/^(\d)\1+$/.test(d)&&(c?d.length>=c.min&&d.length<=c.max:d.length>6&&d.length<16);
 if(good)note('#ctTel','ok');else if(!left)note('#ctTel','');
 else note('#ctTel','bad',!c?T.noCode:d.length>=c.min&&d.length<=c.max?T.badPhone:fill(T.length,{code:c.code,n:c.min===c.max?c.min:c.min+' to '+c.max}))}
tel.addEventListener('input',function(){split();number(false)});
tel.addEventListener('blur',function(){number(true)});

guess();
window.ctDetails={
 /* the first field that needs attention, or null */
 problem:function(){look(true);number(true);return [mail,tel].filter(function(i){return i.getAttribute('aria-invalid')||(i===mail&&!domain(i.value.trim()))})[0]||null},
 deadDomain:function(){var d=domain(mail.value.trim());known[d]=false;look(true);mail.focus()},
 values:function(){var d=digits(),c=C[code.value];return {country:C[land.value]?C[land.value].name:'',phone:d?(c?'+'+c.code+' ':'')+d:''}},
 reset:function(){note('#ctEmail','');note('#ctTel','');guess()}
};
})();
