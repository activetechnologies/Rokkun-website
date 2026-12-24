/* Data engineering · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "Where AI helps",
  ask: ["/contact", "Talk to a data specialist"],
  items: [
    ["wh", "Warehouse and pipelines", "All your data in one place, refreshed on time and sized for your stage.", ["Connectors for your app, payments, CRM and partner APIs", "A warehouse or lakehouse in your own cloud", "Scheduled jobs with retries, tests and alerts"], "Drafts connectors and tests, and finds the queries that cost the most.", "Airbyte · BigQuery · Snowflake · Dagster", ["/tech-startups/devops-and-cloud-engineering", "See DevOps and cloud engineering"]],
    ["prod", "Product analytics", "See what users do, where they drop off and what brings them back.", ["An event tracking plan agreed before any code", "Funnels, cohorts and retention by plan and segment", "Feature adoption after every release"], "Flags missing events and unusual drops after a release.", "PostHog · Amplitude · Segment", null],
    ["board", "Board and investor metrics", "One set of numbers for the board, investors and the team.", ["Agreed definitions for revenue, retention and growth", "A board pack that refreshes itself every month", "Every number traceable back to its source"], "Drafts metric definitions and checks them against past reports.", "dbt · Metabase · Looker", null],
    ["ai", "Data for AI features", "The history, labels, embeddings and test sets your AI features run on.", ["Documents split and embedded for search and assistants", "Labelled history for predictions", "Feature pipelines that serve models in real time", "Evaluation sets built from real cases"], "Labels and cleans data at scale; an engineer checks samples before anything is used.", "pgvector · Feast · Label Studio", ["/tech-startups/ai-engineering", "See AI engineering"]],
    ["live", "Real-time data", "Live data where the product needs it: tracking, fraud checks, recommendations.", ["Streams that keep events in order and drop duplicates", "Change data capture from your app database", "Alerts within seconds of something going wrong"], "Spots unusual patterns in the stream as they happen.", "Kafka · Flink · Debezium", null],
    ["embed", "Analytics in your product", "Dashboards and reports your customers see, each limited to their own data.", ["Embedded dashboards, reports and exports", "Row-level security for every customer account", "Queries that stay fast for your largest customer"], "Lets customers ask questions about their own data in plain language.", "Cube · ClickHouse · Superset", ["/tech-startups/product-and-software-engineering", "See product and software engineering"]],
    ["priv", "Privacy and compliance", "Data handled the way health, finance and enterprise buyers expect.", ["Personal data masked or tokenised where it is not needed", "Access set per role, with every read logged", "Groundwork for HIPAA, PCI DSS, GDPR and SOC 2", "Consent and deletion requests handled end to end"], "Finds personal data in new tables and fields before it spreads.", "Unity Catalog · Vault · OpenLineage", null],
    ["mig", "Migrations and clean‑ups", "Move to a new warehouse or untangle a messy setup, with no gap in reporting.", ["Old and new running side by side until the numbers match", "Unused pipelines and tables retired", "A lower monthly bill once the move is done"], "Translates SQL between warehouses and compares results row by row.", "dbt · Datafold · Terraform", null],
  ],
  short: {
    ai: "Data your AI features run on.",
    live: "Live events, ready in seconds.",
    priv: "Ready for regulated buyers.",
    board: "Numbers the board can trust.",
    wh: "All your data, on time.",
    prod: "See where users drop off.",
    embed: "Reports your customers see.",
    mig: "Move with no gap in reporting.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* Data engineering · What we build: one live sample per box.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the bento engine: ic(), tg(), cb(), loopT(), I, RM. */
X.ai=['<div class="sm" style="position:relative;width:240px;height:206px">'+
 '<div class="ch" style="position:absolute;right:0;top:0;height:28px;padding:0 8px 0 4px;font-size:12px">'+ic('db')+'<b>48,210</b><span class="mu">chunks</span></div>'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:38px">'+
  '<div class="hd" style="justify-content:flex-start;gap:8px">'+ic('search')+'<span class="q" style="font-weight:500;font-size:12px"></span></div>'+
  ['Orders · row 4,812|0.94|db','Supplier email|0.91|mail'].map(function(r){r=r.split('|');return '<div class="rw fade">'+ic(r[2])+'<span>'+r[0]+'</span><span class="v tg bl">'+r[1]+'</span></div>'}).join('')+
  '<div style="padding:8px 10px 10px"><div class="nvy fade" style="display:flex;align-items:center;gap:8px;padding:9px 10px;font:500 12px/1.3 Inter"><svg viewBox="0 0 14 14" style="width:13px;height:13px;fill:none;stroke:#C9D9FF;stroke-width:1.5">'+I.spark+'</svg>Answer from your sources</div></div>'+
 '</div></div>',240,206,function(el){var q=el.querySelector('.q'),f=el.querySelectorAll('.fade'),s='Which orders are late?';
 if(RM){q.textContent=s;f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){q.textContent='';f.forEach(function(x){x.classList.remove('on')});var k=0,iv=setInterval(function(){k++;q.textContent=s.slice(0,k);if(k>=s.length){clearInterval(iv);f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},300+i*350))})}},50);T.push(iv)},6500)}];

X.wh=['<div class="sm" style="position:relative;width:252px;height:176px">'+
 '<svg class="wire" viewBox="0 0 252 176">'+[22,66,110,154].map(function(y){return '<path d="M94 '+y+' C 104 '+y+', 104 88, 114 88"/><path class="fl" d="M94 '+y+' C 104 '+y+', 104 88, 114 88"/>'}).join('')+'</svg>'+
 [['App DB','db'],['Stripe','card'],['HubSpot','users'],['APIs','plug']].map(function(s,i){return '<div class="ch" style="position:absolute;left:0;top:'+(6+i*44)+'px;width:94px;height:32px;font-size:12px;padding-right:6px">'+ic(s[1])+s[0]+'</div>'}).join('')+
 '<div class="cd" style="position:absolute;right:0;top:28px;width:138px"><div class="hd" style="padding:10px 10px">Warehouse</div>'+
 [['orders','2m'],['payments','5m'],['users','1h']].map(function(r){return '<div class="rw" style="padding:7px 10px;font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg('ok',r[1])+'</span></div>'}).join('')+
 '</div></div>',252,176,null];

X.live=['<div class="sm cd" style="width:208px;height:145px;overflow:hidden"><div class="hd"><span style="display:flex;align-items:center;gap:8px"><span class="pulse"></span>Live events</span><small>orders</small></div><div class="ev" style="position:relative;height:108px"></div></div>',208,145,function(el){
 var box=el.querySelector('.ev'),ev=['order.created','payment.ok','rider.moved','order.updated','payment.ok','cart.viewed'],n=0,T;
 function row(){n++;var bad=n%5==0,d=new Date(Date.UTC(2026,0,1,12,4,n*3)),ts=d.toISOString().slice(11,19);
  var r=document.createElement('div');r.className='rw';r.style.cssText='position:absolute;left:0;right:0;top:0;height:36px;transition:transform .5s cubic-bezier(.22,1,.36,1),opacity .5s;transform:translateY(-36px);opacity:0;background:#fff;font-size:12px';
  r.innerHTML=bad?'<span style="font-weight:600;white-space:nowrap">card.declined</span><span class="v">'+tg('wn','Unusual','warn')+'</span>':'<span>'+ev[n%ev.length]+'</span><span class="v mu">'+ts+'</span>';
  box.insertBefore(r,box.firstChild);requestAnimationFrame(function(){var rs=box.children;for(var i=0;i<rs.length;i++){rs[i].style.transform='translateY('+(i*36)+'px)';rs[i].style.opacity=i>2?0:1}});
  while(box.children.length>6)box.removeChild(box.lastChild)}
 for(var i=0;i<4;i++)row();if(RM)return null;T=setInterval(row,1300);return function(){clearInterval(T)}}];

X.board=['<div class="sm cd" style="width:208px"><div class="hd">Board pack · Mar'+tg('bl','Today','tick')+'</div>'+
 [['Revenue','$182k'],['Net retention','108%'],['Runway','21 mo']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v" style="font-weight:600">'+r[1]+'</span></div>'}).join('')+
 '<div style="display:flex;gap:4px;padding:8px 10px 10px;flex-wrap:wrap">'+['Board','Investors'].map(function(s){return '<span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>'+s+'</span>'}).join('')+'</div></div>',240,176,function(el){var f=el.querySelectorAll('.fade');
 if(RM){f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},200+i*220))})},6500)}];

X.prod=['<div class="sm cd" style="width:208px"><div class="hd">Signup funnel<small>30 days</small></div><div style="padding:4px 12px 12px">'+
 [['Visited','100%',1],['Signed up','46%',.46],['Activated','19%',.19,1],['Returned','14%',.14]].map(function(r){return '<div style="display:grid;grid-template-columns:62px 1fr 38px;align-items:center;gap:8px;padding:6px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'</span><span class="bar"><i style="--w:'+r[2]+(r[3]?';background:#143DB2':'')+'"></i></span><span style="text-align:right;font-weight:600">'+r[1]+'</span></div>'}).join('')+
 '<div style="margin-top:6px">'+tg('wn','Biggest drop','warn')+'</div></div></div>',240,180,function(el){
 if(RM){el.classList.add('on-v');return null}return loopT(function(T){el.classList.remove('on-v');T.push(setTimeout(function(){el.classList.add('on-v')},250))},6000)}];

X.embed=['<div class="sm cd" style="width:208px;overflow:hidden"><div style="display:flex;align-items:center;gap:5px;padding:8px 10px;border-bottom:1px solid rgba(23,44,80,.07)"><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"></i><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"></i><i style="width:6px;height:6px;border-radius:50%;background:#E1E6EE"></i><span class="mu" style="margin-left:6px;font:500 12px/1 Inter">yourproduct.com/reports</span></div>'+
 '<div style="padding:10px 12px 12px"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><span class="ch" style="height:28px;padding:0 10px;font-size:12px"><span class="who">Customer A</span></span>'+tg('bl','Own data','lock')+'</div>'+
 '<div class="bars" style="display:flex;align-items:flex-end;gap:8px;height:64px;padding:0 2px;border-bottom:1px solid rgba(23,44,80,.1)">'+[0,1,2,3,4,5].map(function(){return '<i style="flex:1;background:#9DB7FB;transition:height .7s cubic-bezier(.22,1,.36,1)"></i>'}).join('')+'</div></div></div>',240,170,function(el){
 var w=el.querySelector('.who'),b=el.querySelectorAll('.bars i'),H=[[26,44,38,56,50,62],[52,32,60,40,34,48],[20,34,30,40,54,44]],k=0,T;
 function set(){w.textContent='Customer '+'ABC'[k];b.forEach(function(x,i){x.style.height=H[k][i]+'px';x.style.background=i==5?'#172C50':'#9DB7FB'})}
 set();if(RM)return null;T=setInterval(function(){k=(k+1)%3;set()},2600);return function(){clearInterval(T)}}];

X.mig=['<div class="sm cd" style="width:240px"><div class="hd">Old vs new<small>daily check</small></div>'+
 '<div class="rw mu" style="font:500 12px/1 Inter;padding:7px 12px"><span style="width:62px">Metric</span><span style="width:56px;text-align:right">Old</span><span style="width:56px;text-align:right">New</span></div>'+
 [['Revenue','128,422'],['Orders','48,912'],['Users','9,406']].map(function(r){return '<div class="rw" style="font-size:12px;padding:8px 12px"><span style="width:62px" class="mu">'+r[0]+'</span><span style="width:56px;text-align:right">'+r[1]+'</span><span style="width:56px;text-align:right">'+r[1]+'</span><span style="margin-left:auto">'+cb()+'</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px"><span class="fade">'+tg('ok','Numbers match')+'</span></div></div>',240,190,function(el){var c=el.querySelectorAll('.cb'),f=el.querySelector('.fade');
 if(RM){c.forEach(function(x){x.classList.add('on')});f.classList.add('on');return null}
 return loopT(function(T){c.forEach(function(x){x.classList.remove('on')});f.classList.remove('on');c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},500+i*500))});T.push(setTimeout(function(){f.classList.add('on')},2100))},6000)}];

X.priv=['<div class="sm" style="position:relative;width:218px;height:278px">'+
 '<div class="ch" style="position:absolute;left:0;top:0;height:30px;padding:0 10px 0 4px;font-size:12px">'+ic('users')+'Viewing as <b style="margin-left:3px">Analyst</b></div>'+
 '<div class="cd" style="position:absolute;left:0;right:0;top:42px"><div class="hd">customers<small>row 2,481</small></div>'+
 [['Name','Priya Raman'],['Email','priya@mail.com'],['Phone','+1 415 555 0142'],['Card','4111 2222 3333 4242']].map(function(r,i){return '<div class="rw" style="font-size:12px;padding:8px 12px"><span class="mu" style="width:38px">'+r[0]+'</span><span class="pv" style="font-variant-numeric:tabular-nums;white-space:nowrap">'+r[1]+'</span>'+(i<4?'<span class="v lk2" style="opacity:0;transition:opacity .3s">'+ic('lock')+'</span>':'')+'</div>'}).join('')+
 '</div><div style="position:absolute;left:0;bottom:0;display:flex;gap:6px">'+tg('bl','Read logged · 10:42','tick')+'</div></div>',218,278,function(el){
 var R=['Priya Raman','priya@mail.com','+1 415 555 0142','4111 2222 3333 4242'],M=['P•••• R••••','p••••@mail.com','+1 ••• ••• 0142','•••• •••• •••• 4242'],v=el.querySelectorAll('.pv'),l=el.querySelectorAll('.lk2');
 if(RM){R.forEach(function(_,i){v[i].textContent=M[i];l[i].style.opacity=1});return null}
 return loopT(function(T){R.forEach(function(_,i){var x=v[i];x.textContent=R[i];l[i].style.opacity=0;
  T.push(setTimeout(function(){var k=0,iv=setInterval(function(){k++;x.textContent=M[i].slice(0,k)+R[i].slice(k);if(k>=M[i].length){clearInterval(iv);l[i].style.opacity=1}},30);T.push(iv)},700+i*450))})},7000)}];
return X;
  },
};
