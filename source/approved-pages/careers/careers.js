/* Careers page v2 behaviour (21 Dec 2026): hero matcher console, openings card grid, job sheet with apply form,
   optional AI second opinion and note drafting (Claude via the artifact 'sample' capability; on the live site a server endpoint),
   hiring path, first-year bars, bento count-up, standard FAQ, closing pattern. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
var R=window.CR_ROLES,SK=window.CR_SK,TEAMS=window.CR_TEAMS;
var TC={ai:'#386AF8',product:'#7FD0D8',data:'#F2C894',delivery:'#172C50',early:'#2F6B33'};
var APPLY_TO='hello@rokkun.io'; /* placeholder inbox until the careers address or ATS is confirmed */
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
var TICK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 6.2l2.2 2.2 4.6-4.9"/></svg>',DASH='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 6h6"/></svg>';
var ARR='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
function chip(kind,label){var s=el('span','cr-ch '+kind);s.innerHTML=kind==='y'?TICK:DASH;s.appendChild(document.createTextNode(label));return s}
function ring(p){var w=el('span','cr-ring');w.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" cx="24" cy="24" r="20"/></svg>';w.appendChild(el('b',null,p+'%'));w.setAttribute('aria-label',p+'% fit');
 requestAnimationFrame(function(){requestAnimationFrame(function(){$('.fg',w).style.strokeDashoffset=(125.7*(1-p/100)).toFixed(1)})});return w}

/* ---------------- matcher (runs in the browser) ---------------- */
function readYears(t){
 if(/\b(fresher|fresh graduate|new grad|final[- ]year|student|intern(ship)?|no experience|recent graduate|just graduated)\b/i.test(t))return 0;
 var best=null,m,re=/(\d{1,2})(?:\.\d)?\s*\+?\s*(?:years?|yrs?)\b/gi;
 while((m=re.exec(t))){var n=+m[1];if(n<=40&&(best===null||n>best))best=n}
 return best}
function analyse(text){
 var found={};Object.keys(SK).forEach(function(k){if(SK[k][1].test(text))found[k]=1});
 var y=readYears(text),wantsAI=/\b(ai|genai|llm|machine learning|agents?)\b/i.test(text);
 var scores=R.map(function(r){
  var rh=r.req.filter(function(k){return found[k]}),oh=r.opt.filter(function(k){return found[k]});
  var base=(3*rh.length+oh.length)/(3*r.req.length+r.opt.length);
  var lf=1,lnote='';
  if(y!==null){if(y<r.years[0]){lf=Math.max(.35,1-.15*(r.years[0]-y));lnote=(y===0?'You\u2019re early in your career; this role asks for ':'Your '+y+(y===1?' year':' years')+' sit under the ')+r.years[0]+'+ years this role asks for.'}
   else if(y>r.years[1]){lf=Math.max(.35,1-.15*(y-r.years[1]));lnote=y>r.years[1]+2?'You may be more senior than this role asks for; mention the level you want in your note.':'Your experience fits the level.'}
   else lnote='Your experience fits the level.'}
  var boost=0;r.tags.forEach(function(t){if(new RegExp('\\b'+t+'\\b','i').test(text))boost+=.06});
  if(wantsAI&&r.team==='ai')boost+=.04;
  var p=Math.round(Math.min(.97,base*lf+Math.min(.15,boost))*100);
  return {id:r.id,p:p,has:rh.concat(oh).filter(function(k){return k!=='coding'&&k!=='backend'}).map(function(k){return SK[k][0]}),gap:r.req.filter(function(k){return !found[k]}).map(function(k){return SK[k][0]}),lnote:lnote}});
 var by={};scores.forEach(function(s){by[s.id]=s});
 return {by:by,order:scores.slice().sort(function(a,b){return b.p-a.p}),skills:Object.keys(found).filter(function(k){return k!=='coding'&&k!=='backend'}).map(function(k){return SK[k][0]}),years:y}}
function band(p){return p>=70?'Strong fit':p>=45?'Good fit':p>=25?'Partial fit':'Stretch'}


var state={team:'all',lvl:'all',q:'',match:null,ai:null,profile:''};
var ta=$('#crTa'),res=$('#crRes');
function roleById(id){return R.find(function(r){return r.id===id})}
function runMatch(){
 var t=ta.value.trim();state.profile=t;state.ai=null;res.innerHTML='';res.classList.remove('on');void res.offsetWidth;
 if(t.length<25){res.appendChild(el('p',null,'Add a little more: your main skills, tools and years of experience. Two or three sentences are enough.'));res.classList.add('on');return}
 state.match=analyse(t);var top=state.match.order[0],role=roleById(top.id),strong=state.match.order.filter(function(s){return s.p>=45}).length;
 var hd=el('div','cr-res-t');hd.appendChild(ring(top.p));var tx=el('div');tx.appendChild(el('small',null,top.p>=25?'Your best fit':'No close match yet'));tx.appendChild(el('h3',null,top.p>=25?role.title:'Try a general application'));hd.appendChild(tx);res.appendChild(hd);
 var bits=[];if(state.match.years!==null)bits.push(state.match.years===0?'early career':state.match.years+(state.match.years===1?' year':' years'));
 if(state.match.skills.length)bits.push(state.match.skills.slice(0,5).join(', '));
 res.appendChild(el('p',null,(bits.length?'We read: '+bits.join(' \u00b7 ')+'. ':'')+(strong?strong+(strong===1?' role fits well.':' roles fit well.'):'')));
 var go=el('a','ab-lk');go.href='#roles';go.innerHTML='<span>See every role, sorted by your fit</span> <b aria-hidden="true">\u2193</b>';res.appendChild(go);
 aiCtl();res.classList.add('on');state.team='all';syncPills();render()}
$('#crGo').addEventListener('click',runMatch);
ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();runMatch()}});
$$('.cr-try button').forEach(function(b){b.addEventListener('click',function(){ta.value=b.dataset.t;runMatch()})});

/* CV upload: text files directly; PDF via pdf.js when it loads, otherwise ask for a paste */
$('#crFile').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var lbl=$('#crFileL');lbl.textContent='Reading\u2026';
 function done(t){ta.value=t.replace(/\s+\n/g,'\n').replace(/[ \t]{2,}/g,' ').trim().slice(0,12000);lbl.textContent=f.name.length>26?f.name.slice(0,23)+'\u2026':f.name;runMatch()}
 function fail(){lbl.textContent='Upload your CV';res.innerHTML='';res.appendChild(el('p','cr-err','We couldn\u2019t read that file here. Paste the text of your CV instead.'));res.classList.add('on')}
 if(/\.pdf$/i.test(f.name)||f.type==='application/pdf'){
  import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs').then(function(pdfjs){
   pdfjs.GlobalWorkerOptions.workerSrc='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
   return f.arrayBuffer().then(function(buf){return pdfjs.getDocument({data:buf}).promise}).then(function(doc){var ps=[];for(var i=1;i<=Math.min(doc.numPages,6);i++)ps.push(doc.getPage(i).then(function(pg){return pg.getTextContent()}).then(function(c){return c.items.map(function(it){return it.str}).join(' ')}));return Promise.all(ps)}).then(function(a){var t=a.join('\n');if(t.trim().length<25)throw 0;done(t)})}).catch(fail)}
 else f.text().then(done).catch(fail);
 e.target.value=''});

/* ---------------- optional AI second opinion ---------------- */
var sample=null;
if(window.claude&&window.claude.use)window.claude.use('sample').then(function(s){sample=s;aiCtl()}).catch(function(){});
function aiCtl(){
 if(!sample||!state.match||$('.cr-ai',res))return;
 var w=el('div','cr-ai');var b=el('button','ab-lk');b.type='button';b.innerHTML='<span>Ask AI for a second opinion</span> <b aria-hidden="true">\u2192</b>';
 w.appendChild(b);w.appendChild(el('p','ab-note','Sends the text above to Claude to explain your fit. Nothing is saved.'));res.appendChild(w);
 b.addEventListener('click',function(){
  w.innerHTML='';var bz=el('span','cr-busy');bz.innerHTML='<i aria-hidden="true"></i>';bz.appendChild(document.createTextNode('Reading your profile against the roles\u2026'));w.appendChild(bz);
  var brief=R.map(function(r){return {id:r.id,title:r.title,level:r.level,years:r.years[0]+'+',needs:r.bring,bonus:r.nice}});
  var prompt='You help candidates find the right job at Rokkun, an AI-first software engineering company in Bengaluru. Read the candidate profile and the open roles, then pick the three best-fitting roles.\n'+
  'Be honest and specific; use only facts in the profile; never invent experience. Write to the candidate as "you", in plain British English, short sentences.\n'+
  'Return JSON only: {"summary":"one or two sentences on where they fit best","matches":[{"id":"role id","fit":0-100,"why":"one sentence on why it fits","prepare":"one sentence on what to brush up on before interviews"}]}\n\n'+
  'ROLES:\n'+JSON.stringify(brief)+'\n\nPROFILE:\n'+state.profile.slice(0,6000);
  sample.json(prompt,{modelTier:'default'}).then(function(v){
   if(!v||!Array.isArray(v.matches))throw {code:'bad'};
   state.ai={};v.matches.forEach(function(m){if(m&&state.match.by[m.id])state.ai[m.id]=m});
   w.innerHTML='';w.appendChild(el('span','cr-ql','AI second opinion'));w.appendChild(el('p',null,String(v.summary||'')));render()})
  .catch(function(e){w.innerHTML='';w.appendChild(el('p','ab-note',e&&e.code==='rate_limited'?'The AI is busy right now. Your match above still stands; try again in a minute.':'The AI second opinion isn\u2019t available right now. Your match above still stands.'))})})}

/* ---------------- openings: pills, search, level, card grid ---------------- */
var pills=$('#crPills'),grid=$('#crGrid'),cnt=$('#crCnt');
function countTeam(t){return t==='all'?R.length:R.filter(function(r){return r.team===t}).length}
TEAMS.forEach(function(t){var b=el('button');b.type='button';b.dataset.t=t[0];b.appendChild(document.createTextNode(t[1]));b.appendChild(el('i',null,String(countTeam(t[0]))));pills.appendChild(b)});
function syncPills(){$$('button',pills).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===state.team)})}
pills.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.team=b.dataset.t;syncPills();render()});
$('#crQ').addEventListener('input',function(e){state.q=e.target.value.trim().toLowerCase();render()});
$('#crLv').addEventListener('change',function(e){state.lvl=e.target.value;render()});
/* custom level dropdown (one look on desktop and phone); the hidden select keeps the value */
(function(){var dd=$('#crDd'),b=$('#crLvB'),l=$('#crLvL'),t=$('#crLvT'),sel=$('#crLv'),os=$$('[role=option]',l),act=0;
 function mark(i){act=i;os.forEach(function(o,k){o.classList.toggle('act',k===i)});l.setAttribute('aria-activedescendant',os[i].id);os[i].scrollIntoView({block:'nearest'})}
 function show(o){if(o===!l.hidden)return;l.hidden=!o;b.setAttribute('aria-expanded',o);dd.classList.toggle('open',o);
  if(o){mark(Math.max(0,os.findIndex(function(x){return x.getAttribute('aria-selected')==='true'})));l.focus({preventScroll:true})}}
 function pick(i,quiet){os.forEach(function(o,k){o.setAttribute('aria-selected',k===i)});t.textContent=os[i].textContent;dd.classList.toggle('set',i>0);
  if(!quiet){sel.value=os[i].dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}))}}
 b.addEventListener('click',function(){show(l.hidden)});
 b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();show(true)}});
 os.forEach(function(o,i){o.addEventListener('click',function(){pick(i);show(false);b.focus({preventScroll:true})});o.addEventListener('pointermove',function(){if(act!==i)mark(i)})});
 l.addEventListener('keydown',function(e){var k=e.key;
  if(k==='ArrowDown'){e.preventDefault();mark(Math.min(os.length-1,act+1))}
  else if(k==='ArrowUp'){e.preventDefault();mark(Math.max(0,act-1))}
  else if(k==='Home'){e.preventDefault();mark(0)}else if(k==='End'){e.preventDefault();mark(os.length-1)}
  else if(k==='Enter'||k===' '){e.preventDefault();pick(act);show(false);b.focus({preventScroll:true})}
  else if(k==='Escape'){e.preventDefault();show(false);b.focus({preventScroll:true})}
  else if(k==='Tab'){show(false)}});
 document.addEventListener('pointerdown',function(e){if(!l.hidden&&!dd.contains(e.target))show(false)});
 setTimeout(function(){var i=os.findIndex(function(o){return o.dataset.v===sel.value});if(i>0){pick(i,true);state.lvl=sel.value;render()}},400);
})();
function whyText(r){var s=state.match.by[r.id],ai=state.ai&&state.ai[r.id];
 if(ai)return 'AI: '+ai.why+(ai.prepare?' To prepare: '+ai.prepare:'');
 return ((s.has.length?'Matches '+s.has.slice(0,3).join(', ')+'. ':'')+(s.gap.length?'To brush up: '+s.gap.slice(0,2).join(', ')+'. ':'')+s.lnote).trim()}
function render(){
 var rows=R.filter(function(r){return (state.team==='all'||r.team===state.team)&&(state.lvl==='all'||r.level.toLowerCase().indexOf(state.lvl)>-1)&&(!state.q||(r.title+' '+r.line+' '+r.teamName+' '+r.bring.join(' ')).toLowerCase().indexOf(state.q)>-1)});
 if(state.match)rows.sort(function(a,b){return state.match.by[b.id].p-state.match.by[a.id].p});
 grid.innerHTML='';cnt.textContent=rows.length?(state.match?'Sorted by your fit':'All openings')+' \u00b7 '+rows.length+(rows.length===1?' role':' roles'):'';
 if(!rows.length){grid.appendChild(el('li','cr-empty','No roles match these filters. Clear the search, or send a general application below.'));return}
 rows.forEach(function(r,i){
  var li=el('li','cr-card');li.id='role-'+r.id;var s=state.match&&state.match.by[r.id];if(s&&i===0&&s.p>=25&&state.team==='all'&&!state.q)li.classList.add('best');
  var b=el('button','cr-cb');b.type='button';b.dataset.id=r.id;b.setAttribute('aria-haspopup','dialog');
  if(li.classList.contains('best'))b.appendChild(el('span','cr-best','Your best fit'));
  var top=el('div','cr-top'),tl=el('div'),tm=el('span','cr-tm',r.teamName);tm.style.setProperty('--tc',TC[r.team]);tl.appendChild(tm);tl.appendChild(el('h3',null,r.title));top.appendChild(tl);if(s)top.appendChild(ring(s.p));b.appendChild(top);
  b.appendChild(el('p',null,r.line));
  if(s){var mx=el('div','cr-mx');s.has.slice(0,4).forEach(function(h){mx.appendChild(chip('y',h))});s.gap.slice(0,2).forEach(function(h){mx.appendChild(chip('n',h))});if(mx.children.length)b.appendChild(mx);var wt=whyText(r);if(wt&&li.classList.contains('best'))b.appendChild(el('p','cr-whyl',wt))}
  var cf=el('div','cr-cf'),mt=el('span','cr-meta');mt.appendChild(el('span',null,r.level));mt.appendChild(el('span',null,r.location));cf.appendChild(mt);var ar=el('span','cr-arr');ar.innerHTML=ARR;cf.appendChild(ar);b.appendChild(cf);
  li.appendChild(b);grid.appendChild(li)});
 if(rows.length>5){$$('.cr-card',grid).forEach(function(x,i){if(i>=5)x.classList.add('more')});
  var ml=el('li','cr-morew'),mb=el('button','cr-moreb','Show all '+rows.length+' roles');mb.type='button';mb.addEventListener('click',function(){grid.classList.add('all');var f=$$('.cr-card.more .cr-cb',grid)[0];if(f)f.focus({preventScroll:true})});ml.appendChild(mb);grid.appendChild(ml)}
 if(!RM)$$('.cr-card',grid).forEach(function(x,i){x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,delay:Math.min(i,8)*45,easing:E,fill:'backwards'})})}
grid.addEventListener('click',function(e){var b=e.target.closest('.cr-cb');if(b)openRole(b.dataset.id,b)});
syncPills();render();

/* ---------------- job sheet ---------------- */
var dw=$('#crDw'),dwB=$('#crDwB'),lastFocus=null;
function addList(cls,items){var u=el('ul',cls);items.forEach(function(t){u.appendChild(el('li',null,t))});return u}
function openRole(id,from){
 var r=id?roleById(id):null;lastFocus=from||document.activeElement;
 var tm=$('#crDwEb');tm.textContent=r?r.teamName:'General application';tm.style.setProperty('--tc',r?TC[r.team]:'#386AF8');
 $('#crDwT').textContent=r?r.title:'Tell us what you\u2019d build';dwB.innerHTML='';dwB.scrollTop=0;
 var L=el('div','cr-dw-l'),Rt=el('div','cr-dw-r');
 if(r){var f=el('div','cr-facts');[r.level,r.years[0]?r.years[0]+'+ years':'0 to 1 year',r.location,r.type].forEach(function(x){f.appendChild(el('span',null,x))});L.appendChild(f);
  if(state.match){var s=state.match.by[r.id],fit=el('div','cr-fit'),ft=el('div');fit.appendChild(ring(s.p));ft.appendChild(el('b','t','Your fit'));ft.appendChild(el('p',null,whyText(r)));fit.appendChild(ft);L.appendChild(fit)}
  L.appendChild(el('h4',null,'About the role'));L.appendChild(el('p',null,r.about));
  L.appendChild(el('h4',null,'What you\u2019ll do'));L.appendChild(addList('cr-ul',r.do));
  L.appendChild(el('h4',null,'What you\u2019ll bring'));L.appendChild(addList('cr-ul',r.bring));
  L.appendChild(el('h4',null,'Nice to have'));L.appendChild(addList('cr-ul d',r.nice));
  L.appendChild(el('h4',null,'Skills we look for'));var ch=el('div','cr-chips');r.req.concat(r.opt).forEach(function(k){ch.appendChild(el('span',null,SK[k][0]))});L.appendChild(ch)}
 else{L.appendChild(el('h4',null,'No opening fits yet?'));L.appendChild(el('p',null,'Tell us about your work and what you\u2019d like to build. An engineer reads every application, and we reach out when a role fits.'));
  L.appendChild(el('h4',null,'What helps'));L.appendChild(addList('cr-ul',['A few lines on the work you\u2019re proudest of','The kind of problems you want to work on next','A GitHub, portfolio or LinkedIn link']))}
 Rt.appendChild(applyForm(r));dwB.appendChild(L);dwB.appendChild(Rt);
 dw.classList.add('on');dw.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';
 if(r)history.replaceState(null,'','#role-'+r.id);setTimeout(function(){$('#crX').focus()},60)}
function closeRole(){if(!dw.classList.contains('on'))return;dw.classList.remove('on');dw.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';
 if(/^#role-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#roles');
 if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
$('#crX').addEventListener('click',closeRole);$('.cr-dw-s',dw).addEventListener('click',closeRole);
document.addEventListener('keydown',function(e){if(!dw.classList.contains('on'))return;if(e.key==='Escape')closeRole();
 if(e.key==='Tab'){var f=$$('button,input,textarea,a[href]',$('.cr-dw-p',dw)).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$$('[data-apply]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openRole(null,b)})});

function field(lbl,name,type,opts){var w=el('div','cr-f'+(opts&&opts.wide?' w':''));var id='crF_'+name;var l=el('label',null,lbl);l.htmlFor=id;
 var i=type==='textarea'?el('textarea'):el('input');i.id=id;i.name=name;if(type!=='textarea')i.type=type;if(opts&&opts.req)i.required=true;if(opts&&opts.ac)i.autocomplete=opts.ac;if(opts&&opts.ph)i.placeholder=opts.ph;
 if(opts&&opts.top){var tr=el('div','cr-row2');tr.appendChild(l);tr.appendChild(opts.top);w.appendChild(tr)}else w.appendChild(l);w.appendChild(i);return w}
function applyForm(r){
 var box=el('section','cr-ap');box.setAttribute('aria-label','Apply');
 box.appendChild(el('h4',null,r?'Apply for this role':'Send your profile'));
 box.appendChild(el('p',null,'Five minutes. An engineer from the team reads every application.'));
 var fm=el('form');fm.noValidate=true;var g=el('div','cr-fg');
 g.appendChild(field('Full name','name','text',{req:1,ac:'name'}));g.appendChild(field('Email','email','email',{req:1,ac:'email'}));
 g.appendChild(field('Phone (optional)','phone','tel',{ac:'tel'}));g.appendChild(field('LinkedIn, GitHub or portfolio','link','url',{ph:'https://'}));
 var draft=null;if(sample){draft=el('button','ab-lk');draft.type='button';draft.innerHTML='<span>Draft it from my profile</span> <b aria-hidden="true">\u2192</b>';draft.style.fontSize='13px'}
 var note=field(r?'Why this role? A few lines is enough':'What would you like to build?','note','textarea',{wide:1,top:draft});g.appendChild(note);
 var ck=el('label','cr-ck');var cb=el('input');cb.type='checkbox';cb.name='pool';ck.appendChild(cb);ck.appendChild(document.createTextNode('Keep my profile for future roles at Rokkun for up to 12 months.'));g.appendChild(ck);
 fm.appendChild(g);
 var err=el('p','cr-err');err.setAttribute('role','alert');err.style.marginTop='8px';fm.appendChild(err);
 var btn=el('button','btn');btn.type='submit';btn.innerHTML='<span class="btn-lb">Send application</span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>';fm.appendChild(btn);
 var ok=el('div','cr-ok');ok.setAttribute('role','status');ok.appendChild(el('b',null,'Almost done: attach your CV and send'));ok.appendChild(el('p',null,'We prepared the application as an email to '+APPLY_TO+'. If your email app didn\u2019t open, copy the text below into an email to that address, attach your CV and send it. You\u2019ll hear from an engineer, whatever the outcome.'));
 var cp=el('button','ab-lk');cp.type='button';cp.innerHTML='<span>Copy application text</span> <b aria-hidden="true">\u2192</b>';cp.style.marginTop='12px';ok.appendChild(cp);var body='';
 cp.addEventListener('click',function(){navigator.clipboard.writeText('To: '+APPLY_TO+'\n\n'+body).then(function(){cp.firstChild.textContent='Copied'}).catch(function(){cp.firstChild.textContent='Copy failed: select the text in your note instead'})});
 box.appendChild(fm);box.appendChild(ok);
 if(draft)draft.addEventListener('click',function(){var ta2=note.querySelector('textarea');
  if(state.profile.length<25){err.textContent='Describe your work in the matcher above first, then we can draft this from it.';return}
  err.textContent='';draft.disabled=true;ta2.value='Drafting\u2026';
  sample('Write a short application note (70 to 110 words) in the first person for the role "'+(r?r.title:'a general application at Rokkun, an AI-first engineering company')+'". Use only facts from the profile below; never invent employers, numbers or skills. Plain British English, warm and direct, no clich\u00e9s, no greeting or sign-off. Return the note text only.\n\nPROFILE:\n'+state.profile.slice(0,5000),{modelTier:'default',onText:function(x){ta2.value=x.text}})
  .then(function(o){ta2.value=o.text.trim();draft.disabled=false}).catch(function(){ta2.value='';err.textContent='The AI draft isn\u2019t available right now. A few lines in your own words work just as well.';draft.disabled=false})});
 fm.addEventListener('submit',function(e){e.preventDefault();var d={};$$('input,textarea',fm).forEach(function(i){d[i.name]=i.type==='checkbox'?i.checked:i.value.trim()});
  if(!d.name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){err.textContent='Please add your name and a valid email.';return}err.textContent='';
  var s=r&&state.match?state.match.by[r.id]:null;
  body=['Role: '+(r?r.title:'General application'),'Name: '+d.name,'Email: '+d.email,d.phone?'Phone: '+d.phone:'',d.link?'Link: '+d.link:'','',d.note||'',s?'\nMatcher: '+band(s.p)+' ('+s.p+'%)':'','Keep for future roles: '+(d.pool?'yes':'no'),'','(Please attach your CV.)'].filter(function(x,i,a){return x!==''||a[i-1]!==''}).join('\n');
  location.href='mailto:'+APPLY_TO+'?subject='+encodeURIComponent('Application: '+(r?r.title:'General application'))+'&body='+encodeURIComponent(body);
  box.classList.add('done')});
 return box}

function fromHash(){var m=location.hash.match(/^#role-([\w-]+)$/);if(m&&roleById(m[1]))openRole(m[1])}
fromHash();addEventListener('hashchange',fromHash);

/* ---------------- benefits: three expanding panels (option B) ---------------- */
(function(){
const B=[
 {t:'Health insurance for your family',s:'Health insurance',d:'Medical cover for you, your partner, children and parents, so the people who matter are looked after.',g:0,c:'#FBE1BD',i:'<path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z"/><path d="M16 13v7M12.5 16.5h7"/>'},
 {t:'Time to recharge',s:'Time to recharge',d:'Paid leave, public holidays and flexible hours on days that need them.',g:0,c:'#FBE1BD',i:'<circle cx="16" cy="16" r="10"/><path d="M16 10v6l4 3"/>'},
 {t:'A research and development mindset',s:'R&D mindset',d:'Test new models and tools on real problems, build our reusable systems, and share what works at the quarterly research lab briefing. 11% of revenue goes into research.',g:1,c:'#CDEDF0',i:'<path d="M12 5h8M14 5v8l-7 12a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-7-12V5"/><path d="M10 20h12"/>'},
 {t:'Thought leadership',s:'Thought leadership',d:'Write, speak and publish with our backing: articles, white papers, meetups and conference talks under your own name.',g:1,c:'#CDEDF0',i:'<path d="M6 8h20v13H14l-6 5v-5H6z"/><path d="M11 13h10M11 17h6"/>'},
 {t:'Learning, paid for',s:'Paid learning',d:'Courses and certifications in AI, cloud and engineering, with time in the week to do them.',g:1,c:'#CDEDF0',i:'<path d="M4 12l12-6 12 6-12 6z"/><path d="M9 15v6c4 3 10 3 14 0v-6M28 12v7"/>'},
 {t:'Senior mentors and a clear growth path',s:'Mentors and growth',d:'A senior engineer as your buddy, a written first-year plan, and routes into tech lead, architect and engagement lead roles.',g:1,c:'#CDEDF0',i:'<path d="M6 24l7-7 5 5 9-11"/><path d="M21 11h6v6"/>'},
 {t:'Global startups and growing companies',s:'Global clients',d:'Work with Bay Area founders and growing companies in more than eight countries, from health and fintech to manufacturing.',g:2,c:'#D5E1FE',i:'<circle cx="16" cy="16" r="10"/><path d="M6 16h20M16 6c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z"/>'},
 {t:'The latest AI tools',s:'Latest AI tools',d:'Access to the AI coding assistants and model platforms you need to do your best work.',g:2,c:'#D5E1FE',i:'<rect x="6" y="6" width="20" height="20" rx="4"/><path d="M12 13l-3 3 3 3M20 13l3 3-3 3M17 11l-2 10"/>'},
 {t:'100+ engineers to learn from',s:'100+ engineers',d:'Join a team of 100+ engineers, 40+ of them in AI and ML, with peer review on every change.',g:2,c:'#D5E1FE',i:'<circle cx="11" cy="11" r="4"/><circle cx="22" cy="13" r="3"/><path d="M4 26c0-4 3-7 7-7s7 3 7 7M18 26c0-3 2-5 4-5s4 2 4 5"/>'}
];

/* B */
const S=['Health cover and time off, so life outside work is looked after.','Time, money and mentors to keep you learning.','Real products for startups and growing companies in 8+ countries.'];
const G=[['01','Care for you','p1','<circle cx="130" cy="130" r="110" fill="#F8CE95"/><circle cx="130" cy="130" r="70" fill="#FBE1BD"/><circle cx="130" cy="130" r="30" fill="#F2B866"/>'],
         ['02','Grow faster','p2','<rect x="30" y="150" width="50" height="90" rx="10" fill="#9FDDE3"/><rect x="100" y="100" width="50" height="140" rx="10" fill="#7FD0D8"/><rect x="170" y="40" width="50" height="200" rx="10" fill="#5BBFCA"/>'],
         ['03','Work that matters','p3','<circle cx="130" cy="130" r="105" fill="none" stroke="#9DBBFB" stroke-width="14"/><ellipse cx="130" cy="130" rx="50" ry="105" fill="none" stroke="#7FA6FB" stroke-width="14"/><path d="M25 130h210" stroke="#7FA6FB" stroke-width="14"/>']];
const pn=document.getElementById('crPn');
pn.innerHTML=G.map((g,k)=>`<button type="button" class="${g[2]}" aria-expanded="${k===0}"><span class="cr-pn-n">${g[0]}</span><span class="cr-pn-t">${g[1]}</span><span class="cr-pn-s">${S[k]}</span><svg class="cr-pn-art" viewBox="0 0 260 260" aria-hidden="true">${g[3]}</svg><span class="cr-pn-b">${B.filter(b=>b.g===k).map(b=>`<span class="cr-pn-c"><b>${b.s}</b><span>${b.d}</span></span>`).join('')}</span><span class="cr-pn-more">${B.filter(b=>b.g===k).length} benefits</span></button>`).join('');
const pbs=[...pn.children],open=b=>pbs.forEach(x=>x.setAttribute('aria-expanded',x===b));
pbs.forEach(b=>{b.addEventListener('click',()=>open(b));b.addEventListener('focus',()=>open(b));
 if(matchMedia('(hover:hover) and (min-width:981px)').matches)b.addEventListener('pointerenter',()=>open(b))});

})();

/* ---------------- how we hire: stepping-stone path, one detail card ---------------- */
var ST=[
 {n:'Apply',t:'5 minutes',what:'Match yourself to a role, or send a general profile. A person reads every application, not a keyword filter.',look:'The work you\u2019ve built and how you describe it.',prep:'A CV or a few lines on your best project. A GitHub, portfolio or LinkedIn link helps.'},
 {n:'Intro call',t:'30 minutes',what:'A call with an engineer from the team you\u2019d join: the role, the clients, the team, and your questions.',look:'What you want to work on next, and how clearly you explain past work.',prep:'One project you can talk about in depth: the problem, your part and what you\u2019d change.'},
 {n:'Technical conversation',t:'60 to 90 minutes',what:'We talk through a real problem from our work together. No puzzles and no trick questions.',look:'How you break a problem down, the trade-offs you weigh, and when you\u2019d reach for an LLM, a classic model or plain code.',prep:'Refresh the basics of your stack and think aloud. Asking questions is part of it.'},
 {n:'Build session',t:'About 2 hours',what:'Pair with a senior engineer on a small task in your own setup. AI coding tools are welcome, as in daily work.',look:'Readable code, tests, and how you check what an AI tool gives you.',prep:'Have your usual editor, language and tools ready.'},
 {n:'Meet and offer',t:'45 minutes',what:'Meet a practice head or founder. If it\u2019s a yes, you get the role, level and first-year plan in writing.',look:'Ownership, honesty with clients and care for quality.',prep:'Bring your questions on how we work, grow and decide.'}];
(function(){
 var map=$('#crHpMap'),card=$('#crHpCard');if(!map||!card)return;
 var svg=$('.cr-hp-ln',map),bg=$('.bg',svg),fg=$('.fg',svg),you=$('#crHpYou'),grad=$('#crHpG'),tabs=[],pans=[],at=0;
 var EYE='<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 14s4-7 11-7 11 7 11 7-4 7-11 7S3 14 3 14z"/><circle cx="14" cy="14" r="3.2"/></svg>',
     BAG='<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="9" width="20" height="14" rx="3"/><path d="M10 9V7a2 2 0 012-2h4a2 2 0 012 2v2M4 15h20"/></svg>';
 ST.forEach(function(s,i){
  var b=el('button','cr-hp-s');b.type='button';b.id='crHpT'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','crHpP'+i);
  b.appendChild(el('i',null,String(i+1)));b.appendChild(el('b',null,s.n));b.appendChild(el('small',null,s.t));
  b.addEventListener('click',function(){set(i,true)});map.insertBefore(b,you);tabs.push(b);
  var p=el('div','cr-hp-p');p.id='crHpP'+i;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','crHpT'+i);
  var l=el('div');l.appendChild(el('span','cr-hp-st','Step '+(i+1)+' of '+ST.length+' \u00b7 '+s.t));l.appendChild(el('h3',null,s.n));l.appendChild(el('p',null,s.what));
  var nx=el('button','ab-lk');nx.type='button';
  nx.appendChild(el('span',null,i<ST.length-1?'Next: '+ST[i+1].n:'Start with step 1: see open roles'));var ar=el('b',null,'\u2192');ar.setAttribute('aria-hidden','true');nx.appendChild(document.createTextNode(' '));nx.appendChild(ar);
  nx.addEventListener('click',function(){if(i<ST.length-1){set(i+1,true);tabs[i+1].focus({preventScroll:true})}else{var r=$('#roles');if(r)r.scrollIntoView({behavior:RM?'auto':'smooth'})}});
  l.appendChild(nx);p.appendChild(l);
  var q=el('div','cr-hp-q'),a=el('div'),c=el('div');a.innerHTML=EYE;a.appendChild(el('h4',null,'What we look at'));a.appendChild(el('p',null,s.look));
  c.innerHTML=BAG;c.appendChild(el('h4',null,'How to prepare'));c.appendChild(el('p',null,s.prep));q.appendChild(a);q.appendChild(c);p.appendChild(q);
  card.appendChild(p);pans.push(p)});
 function centre(i){var m=map.getBoundingClientRect(),r=$('i',tabs[i]).getBoundingClientRect();return [r.left-m.left+r.width/2,r.top-m.top+r.height/2,r.height/2]}
 function line(){var m=map.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+m.width+' '+m.height);
  var pts=tabs.map(function(_,i){return centre(i)}),d='M'+pts[0][0]+' '+pts[0][1];
  for(var i=1;i<pts.length;i++){var a=pts[i-1],b=pts[i],mx=(a[0]+b[0])/2;d+=' C'+mx+' '+a[1]+' '+mx+' '+b[1]+' '+b[0]+' '+b[1]}
  bg.setAttribute('d',d);fg.setAttribute('d',d);grad.setAttribute('x1',pts[0][0]);grad.setAttribute('x2',pts[pts.length-1][0]);place()}
 function place(){var c=centre(at);you.style.transform='translate('+Math.round(c[0]-you.offsetWidth/2)+'px,'+Math.round(c[1]-c[2]-you.offsetHeight-12)+'px)';you.classList.add('on')}
 function set(i,anim){at=i;tabs.forEach(function(b,k){var on=k===i;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;b.classList.toggle('done',k<i)});
  pans.forEach(function(p,k){var on=k===i;p.classList.toggle('on',on);p.hidden=false;p.setAttribute('aria-hidden',!on);
   if(on&&anim&&!RM)[].slice.call(p.children).forEach(function(c,j){c.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,delay:j*70,easing:E,fill:'backwards'})})});
  fg.style.strokeDashoffset=4-i;place()}
 map.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;e.preventDefault();var n=Math.max(0,Math.min(ST.length-1,at+d));set(n,true);tabs[n].focus()});
 set(0,false);line();addEventListener('resize',line);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(line);
 if(window.ResizeObserver)new ResizeObserver(line).observe(map);
})();

/* ---------------- your first year: slide through the year, the checklist fills up ---------------- */
(function(){
 var fy=$('#crFy');if(!fy)return;
 var Y=[
  {w:'Week 1',t:'Settle in',d:'You meet your team, get set up and ship something small.',li:['Meet your team and your senior buddy','Set up and ship a first small change','Learn how we review, test and release']},
  {w:'Month 1',t:'Join a client team',d:'You are on a live product, pairing with a senior engineer.',li:['Work on a live client product','Pair with a senior engineer every day','Start the AI builders programme']},
  {w:'Month 3',t:'Own a feature',d:'You take a feature from idea to production and talk to the client.',li:['Take a feature from idea to production','Review other engineers\u2019 code','Speak with the client directly']},
  {w:'Month 12',t:'Lead and share',d:'You lead a workstream and pass on what you have learned.',li:['Lead a workstream or mentor a new joiner','Add to one of our 20+ reusable systems','Present at the research lab briefing']}];
 var rg=$('#crFyR'),tk=$('#crFyTk'),ol=$('#crFyLi'),W=$('#crFyW'),T=$('#crFyT'),D=$('#crFyD'),N=$('#crFyN'),items=[],btns=[],cur=-1;
 Y.forEach(function(s,i){s.li.forEach(function(x){var li=el('li',null,x);li.dataset.s=i;ol.appendChild(li);items.push(li)});
  var b=el('button',null,s.w);b.type='button';b.addEventListener('click',function(){rg.value=i;set(i)});tk.appendChild(b);btns.push(b)});
 function set(i){i=+i;if(i===cur)return;var fwd=i>cur,first=cur<0;cur=i;var s=Y[i];
  fy.className=fy.className.replace(/\bs\d\b/,'s'+i);W.textContent=s.w;T.textContent=s.t;D.textContent=s.d;
  rg.style.setProperty('--v',(i/3*100)+'%');rg.setAttribute('aria-valuetext',s.w+': '+s.t);
  btns.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
  var n=0,k=0;items.forEach(function(li){var on=+li.dataset.s<=i,was=li.classList.contains('on');if(on)n++;
   li.style.transitionDelay=(on&&!was&&fwd&&!first&&!RM)?(k++*60)+'ms':'0ms';li.classList.toggle('on',on)});
  N.textContent=n;
  if(!first&&!RM)[W,T,D].forEach(function(e,j){e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,delay:j*50,easing:E,fill:'backwards'})})}
 rg.addEventListener('input',function(){set(rg.value)});set(rg.value||0);
})();

/* ---------------- FAQ (design-system RK.faq) ---------------- */
if(window.RK&&RK.faq)RK.faq($('#faqList'),[
 ['Do I need AI experience to join?','Not for most roles. Product, data, cloud, QA and design engineers learn to build with AI through our AI builders programme. The AI engineering roles ask for hands-on work with LLMs or machine learning.'],
 ['Is there a coding test?','No puzzles or trick questions. The technical conversation is a real problem from our work, and the build session is pair work with a senior engineer, with AI coding tools welcome.'],
 ['How does the matcher use my CV?','Matching runs in your browser: your text is not sent or saved. The AI second opinion sends your text to an AI model only when you choose it. When you apply, we use your details only for hiring at Rokkun, and keep them for future roles only if you tick the box.'],
 ['Where will I work?','The roles listed are based at our engineering office in Bengaluru, and some include travel to client sites. Ask about working arrangements in your intro call.'],
 ['Will I work with clients in other time zones?','Often. Many teams work with startups and companies in the US, UK, Europe and Asia Pacific, with a daily overlap agreed for each team.'],
 ['Can I apply for more than one role?','Yes. Apply for the closest fit and mention the others in your note. We\u2019ll consider you for every role that fits.'],
 ['Do you hire graduates?','Yes. The graduate engineer role has a structured first year: a client team, a senior engineer to pair with, and the AI builders programme.'],
 ['What if no role fits me today?','Send a general application. An engineer reads it, and we\u2019ll reach out when a role opens that fits.']
],[['See how you grow','#grow'],['See the five steps','#hire'],null,null,null,['See open roles','#roles'],['See open roles','#roles'],null]);


/* ---------------- closing band: many paths, one team (unique to this page) ---------------- */
var cv=$('#crCv');if(cv){var cx=cv.getContext('2d'),W=0,H=0,dpr=1,paths=[],dots=[],run=false,raf=0,last=0;
 function setup(){var r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);
  var n=W<640?10:18,ex=W*.5,ey=H+6;paths=[];
  for(var i=0;i<n;i++){var lft=i%2===0,k=Math.floor(i/2)/(n/2);var x0=lft?-10:W+10,yy=H*(.05+.8*k);
   paths.push({a:[x0,yy],c1:[x0+(ex-x0)*.45,yy],c2:[ex-(ex-x0)*.3,ey+(yy-ey)*.15],b:[ex,ey]})}
  dots=[];for(var j=0;j<n*2;j++)dots.push({p:j%n,t:Math.random(),v:.05+Math.random()*.05})}
 function pt(p,t){var u=1-t;return [u*u*u*p.a[0]+3*u*u*t*p.c1[0]+3*u*t*t*p.c2[0]+t*t*t*p.b[0],u*u*u*p.a[1]+3*u*u*t*p.c1[1]+3*u*t*t*p.c2[1]+t*t*t*p.b[1]]}
 function draw(ts){var dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;cx.clearRect(0,0,W,H);
  cx.lineWidth=1.2;cx.strokeStyle='rgba(56,106,248,.13)';paths.forEach(function(p){cx.beginPath();cx.moveTo(p.a[0],p.a[1]);cx.bezierCurveTo(p.c1[0],p.c1[1],p.c2[0],p.c2[1],p.b[0],p.b[1]);cx.stroke()});
  
  
  dots.forEach(function(d){if(run){d.t+=d.v*dt*3;if(d.t>1){d.t=0;d.p=Math.floor(Math.random()*paths.length)}}var q=pt(paths[d.p],d.t);cx.fillStyle=d.t>.9?'#7FD0D8':'#386AF8';cx.globalAlpha=Math.min(1,d.t*4)*.85;cx.beginPath();cx.arc(q[0],q[1],2.4,0,7);cx.fill()});cx.globalAlpha=1;
  if(run&&!RM)raf=requestAnimationFrame(draw)}
 setup();draw(0);addEventListener('resize',function(){setup();draw(performance.now())});
 new IntersectionObserver(function(es){run=es[0].isIntersecting&&!RM;cancelAnimationFrame(raf);last=0;if(run)raf=requestAnimationFrame(draw)}).observe(cv)}

})();
