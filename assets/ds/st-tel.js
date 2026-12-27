/* The phone number with its country code, one script for the contact form and the enquiry form with our AI (AskForm.tsx), and the searchable list
   of countries. Markup and words: src/components/shared/Phone.tsx. Styles: st-tel.css.
   The country is found without a question: from the browser's time zone, or from the server when the browser cannot tell. It can be changed.
   window.rkTel = {
     C           the countries by id: {id, name, code, min, max}
     known()     the country's id when the browser can tell, else nothing
     find(then)  gives the country's id. At once when the browser knows it, else the server is asked
     list({button, select, title, codes, then})  the button opens the list; the choice goes into the select, which fires `change`
     field({id, input, near, changed})  a number and its code, see below
   }
   The list is a panel under its button on larger screens, a sheet from the bottom on phones. Search finds names, short names (UK, UAE) and
   calling codes. Arrow keys, Enter and Escape work. */
(function(){
'use strict';
if(window.rkTel)return;
var $=function(s){return document.querySelector(s)};
var box=$('#ctPick'),W=JSON.parse(box.dataset.words),T=W.picker,inp=$('#ctPickI'),list=$('#ctPickL'),none=$('#ctPickN'),small=matchMedia('(max-width:640px)'),RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var o=null,act=-1,shut=false,rows=[];
function plain(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function el(t,c,x){var e=document.createElement(t);e.className=c;if(x!=null)e.textContent=x;return e}
function head(t){var e=el('li','ct-ph1',t);e.setAttribute('role','presentation');list.appendChild(e)}
function row(c){var e=el('li','ct-pr'),i=rows.length;e.id='ctPick'+i;e.dataset.id=c.id;e.setAttribute('role','option');e.setAttribute('aria-selected',c.id===o.value);
 e.appendChild(el('b','',c.name));if(o.codes)e.appendChild(el('span','','+'+c.code));e.appendChild(el('i',''));
 e.addEventListener('click',function(){done(c.id)});e.addEventListener('pointermove',function(v){if(v.pointerType==='mouse'&&act!==i)mark(i,true)});list.appendChild(e);rows.push(e)}
function mark(i,still){if(rows[act])rows[act].classList.remove('on');act=i;var r=rows[i];if(!r){inp.removeAttribute('aria-activedescendant');return}r.classList.add('on');inp.setAttribute('aria-activedescendant',r.id);if(!still)r.scrollIntoView({block:'nearest'})}
/* 0 is the best match: the start of the name or a short name, then the start of a later word, then anywhere */
function rank(c,q,n){if(n)return c.code===n?0:c.code.indexOf(n)===0?1:9;var a=plain(c.name),s=[c.id.toLowerCase()].concat((T.also[c.id]||'').split('|'));
 if(s.some(function(x){return x===q}))return 0;if(a.indexOf(q)===0)return 1;if(a.indexOf(' '+q)>-1)return 2;if(s.some(function(x){return x&&x.length>2&&x.indexOf(q)===0}))return 2;return q.length>2&&a.indexOf(q)>-1?3:9}
function draw(){var q=plain(inp.value.trim()),n=/^(\+|00)?\d+$/.test(q)?q.replace(/^(\+|00)/,''):'',by={};list.textContent='';rows=[];act=-1;
 if(!q){o.items.forEach(function(c){by[c.id]=c});head(T.first);o.first.forEach(function(id){if(by[id])row(by[id])});head(T.all);o.items.forEach(function(c){if(o.first.indexOf(c.id)<0)row(c)})}
 else o.items.map(function(c,i){return [rank(c,q,n),i,c]}).filter(function(x){return x[0]<9}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).forEach(function(x){row(x[2])});
 list.scrollTop=0;none.textContent=rows.length?'':T.none;list.hidden=!rows.length;
 var s=q?0:rows.findIndex(function(r){return r.dataset.id===o.value});mark(rows.length?Math.max(0,s):-1)}
/* phones: keep the sheet above the keyboard. Larger screens: under the field, or above it when there is no room */
function place(){if(!o)return;var v=window.visualViewport||{height:innerHeight,offsetTop:0};
 if(small.matches){box.style.cssText='height:'+Math.min(v.height-16,640)+'px;bottom:'+Math.max(0,innerHeight-v.height-v.offsetTop)+'px';return}
 var b=o.from.getBoundingClientRect(),w=Math.max(b.width,340),h=Math.min(400,innerHeight-24),y=b.bottom+8;
 if(y+h>innerHeight-8)y=b.top-8-h>72?b.top-8-h:Math.max(8,innerHeight-8-h);
 box.style.cssText='width:'+w+'px;height:'+h+'px;left:'+(Math.max(8,Math.min(b.left,document.documentElement.clientWidth-w-8))+scrollX)+'px;top:'+(y+scrollY)+'px'}
function slide(out){if(RM)return null;var s=small.matches,a=s?{transform:'translateY(100%)'}:{opacity:0,transform:'translateY(-4px)'},z=s?{transform:'none'}:{opacity:1,transform:'none'};
 return box.animate(out?[z,a]:[a,z],{duration:s?(out?300:460):(out?120:200),easing:out?'cubic-bezier(.4,0,.6,1)':'cubic-bezier(.32,.72,0,1)',fill:out?'forwards':'none'})}
function close(then){if(shut||!o)return;shut=true;var a=slide(true);function end(){if(a)a.cancel();var from=o.from;box.close();o.from.setAttribute('aria-expanded','false');o=null;shut=false;document.documentElement.classList.remove('ct-lock');from.focus({preventScroll:true});if(then)then()}
 if(a)a.finished.then(end,end);else end()}
function done(id){var p=o.pick;close(function(){p(id)})}
inp.addEventListener('input',draw);
inp.addEventListener('keydown',function(e){var k=e.key,m=rows.length;if(e.isComposing)return;
 if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();if(m)mark((act+(k==='ArrowDown'?1:m-1))%m)}else if(k==='Enter'){e.preventDefault();if(rows[act])done(rows[act].dataset.id)}});
/* Escape closes the list, not the drawer behind it */
box.addEventListener('keydown',function(e){if(e.key==='Escape')e.stopPropagation()});
box.addEventListener('cancel',function(e){e.preventDefault();close()});
box.addEventListener('click',function(e){if(e.target===box)close()});
$('#ctPickX').addEventListener('click',function(){close()});
addEventListener('resize',place);if(window.visualViewport)visualViewport.addEventListener('resize',place);
function pick(p){if(o)return;o=p;$('#ctPickT').textContent=p.title;inp.value='';place();/* in its place before it gets the focus, or the page would scroll to it */box.showModal();document.documentElement.classList.toggle('ct-lock',small.matches);place();draw();p.from.setAttribute('aria-expanded','true');slide(false);
 /* on touch screens the keyboard waits until the visitor taps the search box, so the list is seen first */
 (matchMedia('(pointer:coarse)').matches?box:inp).focus({preventScroll:true})}

/* ---------- the countries: calling code and how many digits the numbers have ---------- */
var C={},order=[],names,mine='';
'US1:10 AG1:10 AI1:10 AS1:10 BB1:10 BM1:10 BS1:10 CA1:10 DM1:10 DO1:10 GD1:10 GU1:10 JM1:10 KN1:10 KY1:10 LC1:10 MP1:10 MS1:10 PR1:10 SX1:10 TC1:10 TT1:10 VC1:10 VG1:10 VI1:10 RU7:10 KZ7:10 EG20:8-10 ZA27:5-9 GR30:10 NL31:9-11 BE32:8-9 FR33:9 ES34:9 HU36:8-9 IT39:6-12 VA39:6-11 RO40:6-9 CH41:9 AT43:4-13 GB44:9-10 GG44:10 IM44:10 JE44:10 DK45:8 SE46:7-9 NO47:8 SJ47:8 PL48:7-9 DE49:5-15 PE51:8-9 MX52:10 CU53:6-10 AR54:10-11 BR55:10-11 CL56:9 CO57:8-10 VE58:10 MY60:8-10 AU61:9 CC61:9 CX61:9 ID62:7-12 PH63:6-10 NZ64:8-10 SG65:8 TH66:8-9 JP81:9-10 KR82:5-10 VN84:9-10 CN86:7-11 TR90:10 IN91:10 PK92:9-10 AF93:9 LK94:9 MM95:6-10 IR98:6-10 SS211:9 MA212:9 EH212:9 DZ213:8-9 TN216:8 LY218:9 GM220:7-9 SN221:9 MR222:8 ML223:8 GN224:8-9 CI225:10 BF226:8 NE227:8 TG228:8 BJ229:10 MU230:7-8 LR231:7-9 SL232:8 GH233:9 NG234:10 TD235:8 CF236:8 CM237:9 CV238:7 ST239:7 GQ240:9 GA241:7-8 CG242:9 CD243:7-10 AO244:9 GW245:9 IO246:7 AC247:5 SC248:7 SD249:9 RW250:8-9 ET251:9 SO252:6-9 DJ253:8 KE254:7-9 TZ255:9 UG256:9 BI257:8 MZ258:8-9 ZM260:9 MG261:9 RE262:9 YT262:9 ZW263:9 NA264:8-9 MW265:7-9 LS266:8 BW267:7-8 SZ268:8 KM269:7 SH290:4-5 TA290:4 ER291:7 AW297:7 FO298:6 GL299:6 GI350:8 PT351:9 LU352:4-11 IE353:7-10 IS354:7-9 AL355:8-9 MT356:8 CY357:8 FI358:5-10 AX358:6-10 BG359:6-9 LT370:8 LV371:8 EE372:7-8 MD373:8 AM374:8 BY375:9 AD376:6-9 MC377:8-9 SM378:8-10 UA380:9 RS381:7-12 ME382:8 XK383:8-12 HR385:8-9 SI386:8 BA387:8-9 MK389:8 CZ420:9 SK421:6-9 LI423:7-9 FK500:5 BZ501:7 GT502:8 SV503:8 HN504:8 NI505:8 CR506:8 PA507:7-8 PM508:6-9 HT509:8 GP590:9 BL590:9 MF590:9 BO591:8 GY592:7 EC593:8-9 GF594:9 PY595:7-9 MQ596:9 SR597:6-7 UY598:8 CW599:7-8 BQ599:7 TL670:7-8 NF672:6 BN673:7 NR674:7 PG675:7-8 TO676:5-7 SB677:5-7 VU678:5-7 FJ679:7 PW680:7 WF681:6 CK682:5 NU683:4-7 WS685:5-10 KI686:5-8 NC687:6 TV688:5-7 PF689:8 TK690:4-7 FM691:7 MH692:7 KP850:8-10 HK852:8 MO853:8 KH855:8-9 LA856:8-10 BD880:6-10 TW886:8-9 MV960:7 LB961:7-8 JO962:8-9 SY963:8-9 IQ964:8-10 KW965:8 SA966:9 YE967:7-9 OM968:8 PS970:8-9 AE971:8-9 IL972:8-12 BH973:8 QA974:8 BT975:7-8 MN976:8-10 NP977:8-10 TJ992:9 TM993:8 AZ994:9 GE995:9 KG996:9 UZ998:9'.split(' ').forEach(function(x){var m=/^(..)(\d+):(\d+)-?(\d*)$/.exec(x);C[m[1]]={id:m[1],code:m[2],min:+m[3],max:+(m[4]||m[3])};order.push(C[m[1]])});
try{names=new Intl.DisplayNames('en-GB',{type:'region'})}catch(e){}
order.forEach(function(c){c.name=names?names.of(c.id):c.id});
var az=order.slice().sort(function(a,b){return a.name.localeCompare(b.name)});
/* a drawer stands in the way of a list inside it */
if(box.parentNode!==document.body)document.body.appendChild(box);

function here(){var z,i,l;try{z=Intl.DateTimeFormat().resolvedOptions().timeZone;for(i=0;i<order.length;i++){l=new Intl.Locale('und-'+order[i].id);l=l.getTimeZones?l.getTimeZones():l.timeZones;if(l&&l.indexOf(z)>-1)return order[i].id}}catch(e){}return ''}
function known(){return mine||here()}
function find(then){var h=known();function got(id){if(C[id]){mine=id;then(id)}}if(h){got(h);return}
 var c=new AbortController(),t=setTimeout(function(){c.abort()},4000);
 fetch('/api/enquiry/check',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',signal:c.signal}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}}).then(function(r){clearTimeout(t);
  got(C[r.country]?r.country:(/-([A-Z]{2})\b/.exec(navigator.language)||[])[1])})}

/* the select holds the value; the button beside it opens the list */
function choose(p){order.forEach(function(c){p.select.add(new Option(c.name,c.id))});
 p.button.addEventListener('click',function(){pick({title:p.title,codes:p.codes,items:az,value:p.select.value,from:p.button,
 first:[mine,'IN','GB','US','AE','AU'].filter(function(x,i,a){return x&&a.indexOf(x)===i}),pick:function(id){p.select.value=id;p.select.dispatchEvent(new Event('change'));if(p.then)p.then()}})})}

/* `id` names the button of the code (Phone.tsx), `near` gives the id of a country that is likely too, `changed` is called when another code is chosen.
   Returns set(id), problem() (a sentence, or nothing), good() and value() ('+91 9886873001') */
function field(p){var tel=p.input,code=$('#'+p.id+'Code'),D=W.details;
 function set(id){code.value=id;$('#'+p.id+'CodeT').textContent=C[id]?'+'+C[id].code:D.code}
 choose({button:$('#'+p.id+'CodeB'),select:code,title:D.codeTitle,codes:true,
  /* a phone opens no keyboard for a field that nobody tapped */
  then:function(){if(!matchMedia('(pointer:coarse)').matches)tel.focus({preventScroll:true})}});
 code.addEventListener('change',function(){set(code.value);if(p.changed)p.changed()});
 /* a number typed or filled in with + or 00 moves its code to the box on the left */
 tel.addEventListener('input',function(){var m=/^\s*(?:\+|00)([\d\s().-]+)$/.exec(tel.value);if(!m)return;var d=m[1].replace(/\D/g,''),c=[C[code.value],C[p.near?p.near():'']].concat(order).filter(function(x){return x&&d.indexOf(x.code)===0})[0];
  if(c){set(c.id);tel.value=d.slice(c.code.length)}});
 function digits(){var c=C[code.value],d=tel.value.replace(/\D/g,'');if(!c)return d;function fits(x){return x.length>=c.min&&x.length<=c.max}
  if(c.id!=='IT'&&d[0]==='0'&&fits(d.slice(1)))return d.slice(1);
  if(!fits(d)&&d.indexOf(c.code)===0&&fits(d.slice(c.code.length)))return d.slice(c.code.length);return d}
 function good(){var c=C[code.value],d=digits();return /^[\d\s()+.-]+$/.test(tel.value)&&!/^(\d)\1+$/.test(d)&&(c?d.length>=c.min&&d.length<=c.max:d.length>6&&d.length<16)}
 return {set:set,good:good,
  problem:function(){var c=C[code.value],d=digits();if(!tel.value.trim()||good())return '';
   return !c?D.noCode:d.length>=c.min&&d.length<=c.max?D.badPhone:D.length.replace('{code}',c.code).replace('{n}',c.min===c.max?c.min:c.min+' to '+c.max)},
  value:function(){var d=digits(),c=C[code.value];return d?(c?'+'+c.code+' ':'')+d:''}}}

window.rkTel={C:C,known:known,find:find,list:choose,field:field};
})();
