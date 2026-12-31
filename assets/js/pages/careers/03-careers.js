/* Careers page v2 behaviour (21 Dec 2026): hero matcher console, openings card grid, job sheet with the application form
   (sent through /api/enquiry), optional AI second opinion (Claude via the artifact 'sample' capability),
   hiring path, first-year bars, bento count-up, standard FAQ, closing pattern. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,E='cubic-bezier(.22,1,.36,1)';
var R=[],ready=false,SK=window.CR_SK,TEAMS=window.CR_TEAMS;
/* the open jobs, from the site's own server (worker/jobs.ts). An empty list when there are none, on any failure and after 6 seconds */
window.RK_JOBS=new Promise(function(y){setTimeout(function(){y([])},6000);
 fetch('/api/jobs').then(function(r){return r.ok?r.json():{}}).then(function(d){y((Array.isArray(d.jobs)?d.jobs:[]).filter(function(j){return j&&typeof j.id==='string'&&typeof j.title==='string'}).map(job))}).catch(function(){y([])})});
/* a job with every field in place: what is missing is empty, and a skill this page does not know is left out */
function job(j){var r={id:j.id,title:j.title};['team','teamName','level','location','type','line','about'].forEach(function(k){r[k]=typeof j[k]==='string'?j[k]:''});
 ['do','bring','nice','req','opt','tags'].forEach(function(k){r[k]=Array.isArray(j[k])?j[k].filter(function(x){return typeof x==='string'&&x}):[]});
 ['req','opt'].forEach(function(k){r[k]=r[k].filter(function(x){return Object.prototype.hasOwnProperty.call(SK,x)})});
 r.years=Array.isArray(j.years)&&j.years.length===2&&j.years.every(isFinite)?j.years:null;return r}
var TC={ai:'#386AF8',product:'#7FA6FB',data:'#FFC44D',delivery:'#172C50',early:'#143DB2'};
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
  var all=3*r.req.length+r.opt.length,base=all?(3*rh.length+oh.length)/all:0;
  var lf=1,lnote='';
  if(y!==null&&r.years){if(y<r.years[0]){lf=Math.max(.35,1-.15*(r.years[0]-y));lnote=(y===0?'You\u2019re early in your career; this role asks for ':'Your '+y+(y===1?' year':' years')+' sit under the ')+r.years[0]+'+ years this role asks for.'}
   else if(y>r.years[1]){lf=Math.max(.35,1-.15*(y-r.years[1]));lnote=y>r.years[1]+2?'You may be more senior than this role asks for; mention the level you want in your note.':'Your experience fits the level.'}
   else lnote='Your experience fits the level.'}
  var boost=0;r.tags.forEach(function(t){if(new RegExp('(^|\\W)'+t.replace(/[^\w\s]/g,'\\$&')+'(?!\\w)','i').test(text))boost+=.06});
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
 if(!ready){window.RK_JOBS.then(runMatch);return}
 if(!R.length)return;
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
$('#crFile').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;if(/\.(pdf|docx?|txt)$/i.test(f.name)&&f.size<=4194304)cv0=f;var lbl=$('#crFileL');lbl.textContent='Reading\u2026';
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
  var brief=R.map(function(r){return {id:r.id,title:r.title,level:r.level,years:r.years?r.years[0]+'+':'',needs:r.bring,bonus:r.nice}});
  var prompt='You help candidates find the right job at Rokkun, an AI-first software engineering company operating out of the San Francisco Bay Area, London and Bengaluru. Read the candidate profile and the open roles, then pick the three best-fitting roles.\n'+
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
function drawPills(){TEAMS.forEach(function(t){if(!countTeam(t[0]))return;var b=el('button');b.type='button';b.dataset.t=t[0];b.appendChild(document.createTextNode(t[1]));b.appendChild(el('i',null,String(countTeam(t[0]))));pills.appendChild(b)})}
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
 if(!ready)return;
 var rows=R.filter(function(r){return (state.team==='all'||r.team===state.team)&&(state.lvl==='all'||r.level.toLowerCase().indexOf(state.lvl)>-1)&&(!state.q||(r.title+' '+r.line+' '+r.teamName+' '+r.bring.join(' ')).toLowerCase().indexOf(state.q)>-1)});
 if(state.match)rows.sort(function(a,b){return state.match.by[b.id].p-state.match.by[a.id].p});
 grid.innerHTML='';cnt.textContent=rows.length?(state.match?'Sorted by your fit':'All openings')+' \u00b7 '+rows.length+(rows.length===1?' role':' roles'):'';
 if(!rows.length){grid.appendChild(el('li','cr-empty','No roles match these filters. Clear the search, or send a general application below.'));return}
 rows.forEach(function(r,i){
  var li=el('li','cr-card');li.id='role-'+r.id;var s=state.match&&state.match.by[r.id];if(s&&i===0&&s.p>=25&&state.team==='all'&&!state.q)li.classList.add('best');
  var b=el('button','cr-cb');b.type='button';b.dataset.id=r.id;b.setAttribute('aria-haspopup','dialog');
  if(li.classList.contains('best'))b.appendChild(el('span','cr-best','Your best fit'));
  var top=el('div','cr-top'),tl=el('div'),tm=el('span','cr-tm',r.teamName);tm.style.setProperty('--tc',TC[r.team]||TC.ai);tl.appendChild(tm);tl.appendChild(el('h3',null,r.title));top.appendChild(tl);if(s)top.appendChild(ring(s.p));b.appendChild(top);
  b.appendChild(el('p',null,r.line));
  if(s){var mx=el('div','cr-mx');s.has.slice(0,4).forEach(function(h){mx.appendChild(chip('y',h))});s.gap.slice(0,2).forEach(function(h){mx.appendChild(chip('n',h))});if(mx.children.length)b.appendChild(mx);var wt=whyText(r);if(wt&&li.classList.contains('best'))b.appendChild(el('p','cr-whyl',wt))}
  var cf=el('div','cr-cf'),mt=el('span','cr-meta');[r.level,r.location].forEach(function(x){if(x)mt.appendChild(el('span',null,x))});cf.appendChild(mt);var ar=el('span','cr-arr');ar.innerHTML=ARR;cf.appendChild(ar);b.appendChild(cf);
  li.appendChild(b);grid.appendChild(li)});
 if(rows.length>5){$$('.cr-card',grid).forEach(function(x,i){if(i>=5)x.classList.add('more')});
  var ml=el('li','cr-morew'),mb=el('button','cr-moreb','Show all '+rows.length+' roles');mb.type='button';mb.addEventListener('click',function(){grid.classList.add('all');var f=$$('.cr-card.more .cr-cb',grid)[0];if(f)f.focus({preventScroll:true})});ml.appendChild(mb);grid.appendChild(ml)}
 if(!RM)$$('.cr-card',grid).forEach(function(x,i){x.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,delay:Math.min(i,8)*45,easing:E,fill:'backwards'})})}
grid.addEventListener('click',function(e){var b=e.target.closest('.cr-cb');if(b)openRole(b.dataset.id,b)});

/* ---------------- job pop-up: two views, the role and the application. A pop-up on desktop, a drawer from the bottom at 980px and below ---------------- */
var dw=$('#crDw'),dwB=$('#crDwB'),dwF=$('#crDwF'),bk=$('#crBk'),dwN=$('#crDwN'),cv0=null; /* cv0: the CV file, kept when the visitor moves between roles */
var PHONE='+91 98868 73001';
function addList(cls,items){var u=el('ul',cls);items.forEach(function(t){u.appendChild(el('li',null,t))});return u}
function navyBtn(label,type){var b=el('button','btn');b.type=type||'button';b.innerHTML='<span class="btn-lb"></span><i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>';b.firstChild.textContent=label;return b}
function openRole(id,from){
 var r=id?roleById(id):null;
 if(r){roleView(r);$('#crGone').hidden=true}else applyView(null);
 pop.open(from);
 if(r)history.replaceState(null,'','#role-'+r.id)}
function fresh(back,step,note){dwB.textContent='';dwF.textContent='';dwF.hidden=false;dwB.scrollTop=0;bk.hidden=!back;bk.onclick=back;dw.dataset.step=step||2;dwN.textContent=note||'';dwN.hidden=!!back||!note;
 if(!RM&&dw.classList.contains('on'))dwB.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:420,easing:E})}
function title(kicker,text){var k=el('p','cr-sh-k',kicker),h=el('h3','cr-sh-t',text);h.id='crDwT';dwB.appendChild(k);dwB.appendChild(h)}

function roleView(r){
 fresh(null,1,'Open role');title(r.teamName,r.title);
 var dl=el('dl','cr-sh-f');[['Level',r.level],['Experience',r.years?r.years[0]?r.years[0]+'+ years':'0 to '+r.years[1]+(r.years[1]===1?' year':' years'):''],['Where',r.location],['Type',r.type]].forEach(function(x){if(!x[1])return;var d=el('div');d.appendChild(el('dt',null,x[0]));d.appendChild(el('dd',null,x[1]));dl.appendChild(d)});dwB.appendChild(dl);
 if(state.match){var s=state.match.by[r.id],fit=el('div','cr-fit'),ft=el('div');fit.appendChild(ring(s.p));ft.appendChild(el('b','t','Your fit'));ft.appendChild(el('p',null,whyText(r)));fit.appendChild(ft);dwB.appendChild(fit)}
 dwB.appendChild(el('p','cr-sh-a',r.about));
 [['What you\u2019ll do',r.do],['What you\u2019ll bring',r.bring],['Nice to have',r.nice]].forEach(function(x){if(!x[1].length)return;var g=el('section','cr-sh-s');g.appendChild(el('h4',null,x[0]));g.appendChild(addList('cr-sh-l',x[1]));dwB.appendChild(g)});
 var b=navyBtn('Apply for this role');b.addEventListener('click',function(){applyView(r);$('.cr-cv input',dwB).focus({preventScroll:true})});dwF.appendChild(b);dwF.appendChild(el('span','cr-sh-n','About five minutes'))}

function field(lbl,name,type,opts){opts=opts||{};var w=el('div','cr-f'+(opts.wide?' w':'')),id='crF_'+name,l=el('label',null,lbl);l.htmlFor=id;if(opts.opt)l.appendChild(el('span',null,'Optional'));
 var i=type==='textarea'?el('textarea'):el('input');i.id=id;i.name=name;if(type!=='textarea')i.type=type;if(opts.req)i.required=true;if(opts.ac)i.autocomplete=opts.ac;if(opts.ph)i.placeholder=opts.ph;if(opts.max)i.maxLength=opts.max;
 w.appendChild(l);w.appendChild(i);return w}
function size(n){return n<1048576?Math.max(1,Math.round(n/1024))+' KB':(n/1048576).toFixed(1)+' MB'}
/* the CV: drop a file or choose one; PDF, Word or text, up to 4 MB */
function cvBox(onErr){
 var w=el('div','cr-cv'),i=el('input');i.type='file';i.id='crCvFile';i.accept='.pdf,.doc,.docx,.txt';
 var l=el('label');l.htmlFor=i.id;w.appendChild(i);w.appendChild(l);
 function take(f){if(!f)return;if(!/\.(pdf|docx?|txt)$/i.test(f.name)){onErr('Please add your CV as a PDF, Word or text file.');return}if(f.size>4194304){onErr('That file is over 4 MB. Please add a smaller one.');return}onErr('');cv0=f;show()}
 function show(){w.classList.toggle('has',!!cv0);var x=$('.cr-cv-x',w);if(x)x.remove();l.innerHTML=cv0?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg><b></b><span></span>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></svg><b></b><span></span>';
  l.children[1].textContent=cv0?cv0.name:'Add your CV';l.children[2].textContent=cv0?size(cv0.size)+' \u00b7 choose another file':'Drop it here or choose a file. PDF, Word or text, up to 4 MB.';
  if(cv0){x=el('button','cr-cv-x');x.type='button';x.setAttribute('aria-label','Remove your CV');x.addEventListener('click',function(){cv0=null;i.value='';show();i.focus()});w.appendChild(x)}}
 i.addEventListener('change',function(){take(i.files[0])});
 ['dragenter','dragover'].forEach(function(t){w.addEventListener(t,function(e){e.preventDefault();w.classList.add('over')})});
 ['dragleave','drop'].forEach(function(t){w.addEventListener(t,function(e){e.preventDefault();w.classList.remove('over')})});
 w.addEventListener('drop',function(e){take(e.dataTransfer&&e.dataTransfer.files[0])});show();return w}
function b64(f){return new Promise(function(y,n){var r=new FileReader();r.onload=function(){y(String(r.result).split(',')[1]||'')};r.onerror=n;r.readAsDataURL(f)})}
/* applications go through the site's own enquiry endpoint (worker/index.ts), marked as a job application */
function post(body){var c=new AbortController(),t=setTimeout(function(){c.abort()},30000);
 return fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:c.signal}).then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok)throw {status:r.status,error:j.error};return j})}).finally(function(){clearTimeout(t)})}

function applyView(r){
 fresh(r?function(){roleView(r);$('.btn',dwF).focus({preventScroll:true})}:null,2,'General application');
 title(r?'Apply':'General application',r?r.title:'Tell us what you\u2019d build');
 dwB.appendChild(el('p','cr-sh-i',r?'An engineer from the team reads every application.':'No opening fits yet? An engineer reads every profile, and we reach out when a role fits.'));
 var fm=el('form','cr-fm');fm.id='crFm';fm.noValidate=true;var err=el('p','cr-err');err.setAttribute('role','alert');
 function say(t){err.textContent=t}
 fm.appendChild(cvBox(say));
 var g=el('div','cr-fg');
 g.appendChild(field('Full name','name','text',{req:1,ac:'name',max:100}));g.appendChild(field('Email','email','email',{req:1,ac:'email',max:200}));
 g.appendChild(field('Phone','phone','tel',{ac:'tel',opt:1,max:40}));g.appendChild(field('LinkedIn, GitHub or portfolio','link','url',{ph:'https://',opt:1,max:300}));
 g.appendChild(field(r?'Why this role?':'What would you like to build?','note','textarea',{wide:1,opt:!!r,ph:'A few lines is enough',max:2500}));
 if(!r&&ready&&!R.length)$('textarea',g).value=ta.value.trim().slice(0,2500); /* what came along from the contact page */
 var hp=el('div','cr-hpot'),hi=el('input');hi.name='website';hi.tabIndex=-1;hi.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.appendChild(hi);g.appendChild(hp);
 var ck=el('label','cr-ck'),cb=el('input');cb.type='checkbox';cb.name='pool';ck.appendChild(cb);ck.appendChild(document.createTextNode('Keep my profile for future roles at Rokkun for up to 12 months.'));g.appendChild(ck);
 fm.appendChild(g);dwB.appendChild(fm);
 var b=navyBtn('Send application','submit');b.setAttribute('form','crFm');dwF.appendChild(b);dwF.appendChild(err);
 var busy=false;
 fm.addEventListener('submit',function(e){e.preventDefault();if(busy)return;var v=function(n){return fm.elements[n].value.trim()};
  function bad(n,t){$$('[aria-invalid]',fm).forEach(function(x){x.removeAttribute('aria-invalid')});say(t);if(n){fm.elements[n].setAttribute('aria-invalid','true');fm.elements[n].focus()}}
  if(!v('name'))return bad('name','Please add your name.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')))return bad('email','Please add a valid email address.');
  if(!cv0&&!v('link')&&v('note').length<20)return bad(null,'Please add your CV, a link to your work or a few lines about it.');
  var link=v('link');if(link&&!/^https?:\/\//i.test(link))link='https://'+link;
  if(link&&!/^https?:\/\/[^\s,;]+\.[^\s,;]+$/i.test(link))return bad('link','Please add one link, such as github.com/your-name. Others can go in the note.');
  bad(null,'');busy=true;b.disabled=true;b.firstChild.textContent='Sending\u2026';
  var s=r&&state.match?state.match.by[r.id]:null,name=v('name'),email=v('email');
  var msg=['Job application: '+(r?r.title:'General application'),v('link')?'Link: '+v('link'):'',v('note'),s?'Fit on the careers page: '+band(s.p)+' ('+s.p+'%)':'','Keep for future roles: '+(cb.checked?'yes':'no')].filter(Boolean).join('\n\n');
  (cv0?b64(cv0):Promise.resolve('')).then(function(d){return post({name:name,email:email,phone:v('phone'),message:msg,need:'Job application',application:{job:r?r.id:'',link:link,note:v('note'),fit:s?s.p:null,keep:cb.checked},website:hi.value,file:d?{name:cv0.name,data:d}:null})})
  .then(function(a){sentView(name.split(/\s+/)[0],email,a.preview);cv0=null})
  .catch(function(x){if(x&&x.error==='email_domain')bad('email','That email address can\u2019t receive mail. Please check it.');
   else say(x&&x.status===429?'Too many tries in a short time. Please wait a minute and send again.':'Your application didn\u2019t go through. Please try again, or call us on '+PHONE+'.')})
  .finally(function(){busy=false;b.disabled=false;b.firstChild.textContent='Send application'})})}

function sentView(name,email,preview){
 fresh(null,2,'Application');dwF.hidden=true;var w=el('div','cr-sent');w.tabIndex=-1;w.setAttribute('role','status');
 w.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M11 25l9 9 18-20"/></svg>';
 var h=el('h3','cr-sh-t',preview?'Preview only: nothing was sent.':'Thank you, '+name+'.');h.id='crDwT';w.appendChild(h);
 w.appendChild(el('p','cr-sh-i',preview?'This is the staging site, so your application was not sent. On the live site you would see a thank you here.':'We have your application. We\u2019ll reply to '+email+', whatever the outcome.'));
 var ol=el('ol');[['An engineer reads it','A person from the team, not a keyword filter.'],['Intro call','30 minutes on the role, the clients and your questions.'],['Technical conversation','A real problem from our work, talked through together.']].forEach(function(x){var li=el('li');li.appendChild(el('b',null,x[0]));li.appendChild(el('span',null,x[1]));ol.appendChild(li)});
 w.appendChild(el('h4',null,'What happens next'));w.appendChild(ol);dwB.appendChild(w);w.focus({preventScroll:true})}

/* the frame (open, close, Escape, backdrop, Tab, pull to close) is the shared pop-up: ds/rk-pop.js */
var pop=RK.pop(dw,{onClose:function(){if(/^#role-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#roles')}});
$$('[data-apply]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openRole(null,b)})});
/* Get in touch on this page, in the header, the menu and under the questions, is an application too: job seekers never reach the enquiry form from here.
   "Contact us" still leads to the contact page */
document.addEventListener('click',function(e){var n=e.composedPath()[0],a=n instanceof Element&&n.closest('a.rk-gt[href="/contact"],main a[href="/contact"]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();
 /* the menu closes itself first (rk-nav.js); its button gets the focus back */
 setTimeout(function(){openRole(null,a.getClientRects().length?a:document.getElementById('rk-hd').shadowRoot.getElementById('mb'))})},true);

/* a link to a role opens it; when the role is gone, the page says so and shows what is open now */
var gone=$('#crGone'),none=$('#crNone');
function see(x){x.tabIndex=-1;x.focus({preventScroll:true});x.scrollIntoView({block:'center',behavior:'instant'})}
function fromHash(){var m=location.hash.match(/^#role-([\w-]+)$/),r=m&&roleById(m[1]);if(!m||!ready)return;
 gone.hidden=!!r||!R.length;if(r)openRole(r.id);else see(R.length?gone:none)}
addEventListener('hashchange',fromHash);

/* the list has arrived: draw it, or ask for a CV when no job is open */
window.RK_JOBS.then(function(list){var box=$('#roles');R=list;ready=true;box.classList.remove('cr-wait');grid.removeAttribute('aria-busy');
 if(R.length){drawPills();syncPills();render()}else{box.classList.add('cr-no');none.hidden=false}
 if(!pop.isOpen())fromHash()}); /* never over a form that someone has opened in the meantime */

/* ---------------- benefits: three expanding panels (option B) ---------------- */
(function(){
const B=[
 {t:'Health insurance for your family',s:'Health insurance',d:'Medical cover for you, your partner, children and parents, so the people who matter are looked after.',g:0,c:'#DAE5FF',i:'<path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z"/><path d="M16 13v7M12.5 16.5h7"/>'},
 {t:'Time to recharge',s:'Time to recharge',d:'Paid leave, public holidays and flexible hours on days that need them.',g:0,c:'#DAE5FF',i:'<circle cx="16" cy="16" r="10"/><path d="M16 10v6l4 3"/>'},
 {t:'A research and development mindset',s:'R&D mindset',d:'Test new models and tools on real problems, build our reusable systems, and share what works at the quarterly research lab briefing. 11% of revenue goes into research.',g:1,c:'#EAF0FF',i:'<path d="M12 5h8M14 5v8l-7 12a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-7-12V5"/><path d="M10 20h12"/>'},
 {t:'Thought leadership',s:'Thought leadership',d:'Write, speak and publish with our backing: articles, white papers, meetups and conference talks under your own name.',g:1,c:'#EAF0FF',i:'<path d="M6 8h20v13H14l-6 5v-5H6z"/><path d="M11 13h10M11 17h6"/>'},
 {t:'Learning, paid for',s:'Paid learning',d:'Courses and certifications in AI, cloud and engineering, with time in the week to do them.',g:1,c:'#EAF0FF',i:'<path d="M4 12l12-6 12 6-12 6z"/><path d="M9 15v6c4 3 10 3 14 0v-6M28 12v7"/>'},
 {t:'Senior mentors and a clear growth path',s:'Mentors and growth',d:'A senior engineer as your buddy, a written first-year plan, and routes into tech lead, architect and engagement lead roles.',g:1,c:'#EAF0FF',i:'<path d="M6 24l7-7 5 5 9-11"/><path d="M21 11h6v6"/>'},
 {t:'Global startups and growing companies',s:'Global clients',d:'Work with Bay Area founders and growing companies in more than eight countries, from health and fintech to manufacturing.',g:2,c:'#DAE5FF',i:'<circle cx="16" cy="16" r="10"/><path d="M6 16h20M16 6c3 3 4 6.5 4 10s-1 7-4 10c-3-3-4-6.5-4-10s1-7 4-10z"/>'},
 {t:'The latest AI tools',s:'Latest AI tools',d:'Access to the AI coding assistants and model platforms you need to do your best work.',g:2,c:'#DAE5FF',i:'<rect x="6" y="6" width="20" height="20" rx="4"/><path d="M12 13l-3 3 3 3M20 13l3 3-3 3M17 11l-2 10"/>'},
 {t:'100+ engineers to learn from',s:'100+ engineers',d:'Join a team of 100+ engineers, 40+ of them in AI and ML, with peer review on every change.',g:2,c:'#DAE5FF',i:'<circle cx="11" cy="11" r="4"/><circle cx="22" cy="13" r="3"/><path d="M4 26c0-4 3-7 7-7s7 3 7 7M18 26c0-3 2-5 4-5s4 2 4 5"/>'}
];

/* B */
const S=['Health cover and time off.','Time, money and mentors to keep you learning.','Products for companies in 8+ countries.'];
const G=[['01','Care for you','p1','<circle cx="130" cy="130" r="110" fill="#C9D9FF"/><circle cx="130" cy="130" r="70" fill="#DAE5FF"/><circle cx="130" cy="130" r="30" fill="#FFC44D"/>'],
         ['02','Grow faster','p2','<rect x="30" y="150" width="50" height="90" rx="10" fill="#C9D9FF"/><rect x="100" y="100" width="50" height="140" rx="10" fill="#7FA6FB"/><rect x="170" y="40" width="50" height="200" rx="10" fill="#386AF8"/>'],
         ['03','Work that matters','p3','<circle cx="130" cy="130" r="105" fill="none" stroke="#C9D9FF" stroke-width="14"/><ellipse cx="130" cy="130" rx="50" ry="105" fill="none" stroke="#7FA6FB" stroke-width="14"/><path d="M25 130h210" stroke="#7FA6FB" stroke-width="14"/>']];
const pn=document.getElementById('crPn');
pn.innerHTML=G.map((g,k)=>`<button type="button" class="${g[2]}" aria-expanded="${k===0}"><span class="cr-pn-n">${g[0]}</span><span class="cr-pn-t">${g[1]}</span><span class="cr-pn-s">${S[k]}</span><svg class="cr-pn-art" viewBox="0 0 260 260" aria-hidden="true">${g[3]}</svg><span class="cr-pn-b">${B.filter(b=>b.g===k).map(b=>`<span class="cr-pn-c"><b>${b.s}</b><span>${b.d}</span></span>`).join('')}</span><span class="cr-pn-more">${B.filter(b=>b.g===k).length} benefits</span></button>`).join('');
const pbs=[...pn.children],open=b=>pbs.forEach(x=>x.setAttribute('aria-expanded',x===b));
pbs.forEach(b=>{b.addEventListener('click',()=>open(b));b.addEventListener('focus',()=>{if(matchMedia('(min-width:981px)').matches)open(b)}); /* on a phone a tap also brings the focus, and the card would open before its click */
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
 ST.forEach(function(s,i){
  var b=el('button','cr-hp-s');b.type='button';b.id='crHpT'+i;b.setAttribute('role','tab');b.setAttribute('aria-controls','crHpP'+i);
  b.appendChild(el('i',null,String(i+1)));b.appendChild(el('b',null,s.n));b.appendChild(el('small',null,s.t));
  b.addEventListener('click',function(){set(i,true)});map.insertBefore(b,you);tabs.push(b);
  var p=el('div','cr-hp-p');p.id='crHpP'+i;p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby','crHpT'+i);
  var l=el('div');l.appendChild(el('span','cr-hp-st','Step '+(i+1)+' of '+ST.length+' \u00b7 '+s.t));l.appendChild(el('h3',null,s.n));l.appendChild(el('p',null,s.what));
  var nx=el('button','ab-lk');nx.type='button';
  nx.appendChild(el('span',null,i<ST.length-1?'Next: '+ST[i+1].n:'Start with step 1: see open roles'));var ar=el('b',null,'\u2192');ar.setAttribute('aria-hidden','true');nx.appendChild(document.createTextNode(' '));nx.appendChild(ar);
  nx.addEventListener('click',function(){if(i<ST.length-1){set(i+1,true);tabs[i+1].focus({preventScroll:true})}else{var r=$('#roles');if(r)r.scrollIntoView({behavior:RM?'auto':'smooth'})}});
  /* phones and tablets: the site's one button; on a computer it is a text link, like every "Next" beside a list of steps */
  if(document.documentElement.classList.contains('v-m')){nx.className='btn st-nx';ar.remove();nx.firstChild.className='btn-lb';var sq=el('i');sq.setAttribute('aria-hidden','true');
   sq.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';nx.appendChild(sq)}
  l.appendChild(nx);p.appendChild(l);
  var q=el('div','cr-hp-q'),a=el('div'),c=el('div');a.appendChild(el('h4',null,'What we look at'));a.appendChild(el('p',null,s.look));
  c.appendChild(el('h4',null,'How to prepare'));c.appendChild(el('p',null,s.prep));q.appendChild(a);q.appendChild(c);p.appendChild(q);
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
  {w:'Week 1',t:'Settle in',d:'You meet your team, get set up and ship something small.',li:['Meet your team and your senior buddy','Ship a first small change','Learn how we review, test and release']},
  {w:'Month 1',t:'Join a client team',d:'You are on a live product, pairing with a senior engineer.',li:['Work on a live client product','Pair with a senior engineer','Start the AI builders course']},
  {w:'Month 3',t:'Own a feature',d:'You take a feature from idea to production and talk to the client.',li:['Take a feature from idea to production','Review other engineers\u2019 code','Speak with the client directly']},
  {w:'Month 12',t:'Lead and share',d:'You lead a workstream and pass on what you have learned.',li:['Lead a workstream or mentor a new joiner','Add to one of our 20+ reusable systems','Present at a research briefing']}];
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
  
  
  dots.forEach(function(d){if(run){d.t+=d.v*dt*3;if(d.t>1){d.t=0;d.p=Math.floor(Math.random()*paths.length)}}var q=pt(paths[d.p],d.t);cx.fillStyle=d.t>.9?'#7FA6FB':'#386AF8';cx.globalAlpha=Math.min(1,d.t*4)*.85;cx.beginPath();cx.arc(q[0],q[1],2.4,0,7);cx.fill()});cx.globalAlpha=1;
  if(run&&!RM)raf=requestAnimationFrame(draw)}
 setup();draw(0);addEventListener('resize',function(){setup();draw(performance.now())});
 new IntersectionObserver(function(es){run=es[0].isIntersecting&&!RM;cancelAnimationFrame(raf);last=0;if(run)raf=requestAnimationFrame(draw)}).observe(cv)}

})();
