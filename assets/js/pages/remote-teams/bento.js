/* Build remote teams · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "Where AI helps",
  ask: ["/contact", "Talk to a specialist"],
  items: [
    ["product", "Product features", "Your roadmap, shipped sprint by sprint.", ["Features across front end and back end", "APIs and integrations with the tools you use", "Performance and reliability fixes", "Code your own team is happy to own"], "Drafts code, tests and pull request notes from the ticket. An engineer reviews every change.", "React · Next.js · Node.js · Python", ["/tech-startups/product-and-software-engineering", "Product and software engineering"]],
    ["ai", "AI features", "Agents, search and copilots in your product.", ["Agents and copilots inside your product", "Search over your customers’ data", "Evaluations that catch bad answers"], "Scores answers on real questions in minutes. Engineers set the bar and review every miss.", "LangGraph · OpenAI · Claude", ["/tech-startups/ai-engineering", "AI engineering"]],
    ["mobile", "Mobile apps", "iOS and Android from one team.", ["iOS and Android apps", "Offline mode and push notifications", "Releases through both stores"], "Generates UI tests across devices and screen sizes.", "Flutter · React Native · Swift · Kotlin", ["/tech-startups/product-and-software-engineering", "Product and software engineering"]],
    ["data", "Data and analytics", "Clean data behind your product and your board deck.", ["Pipelines from your product and tools", "A warehouse your team can query", "Dashboards for product and revenue", "Data ready for your AI features"], "Drafts models and checks, and flags broken data early.", "dbt · Snowflake · BigQuery", ["/tech-startups/data-engineering", "Data engineering"]],
    ["cloud", "Cloud and DevOps", "Calm releases, any day.", ["Release pipelines", "Infrastructure written as code", "Monitoring and on-call"], "Drafts infrastructure code and groups alerts.", "AWS · Terraform · Kubernetes", ["/tech-startups/devops-and-cloud-engineering", "DevOps and cloud engineering"]],
    ["qa", "Test automation", "Fewer bugs reach your customers.", ["Automated tests for web, mobile and APIs", "Tests on every pull request", "Checks before every release"], "Writes test cases from the ticket and keeps them up to date.", "Playwright · Cypress · Appium", ["/tech-startups/qa-engineering", "QA engineering"]],
    ["design", "Design and front end", "Screens your users get without a manual.", ["A design system and components", "Prototypes tested with users", "Fast, accessible front end", "Designs built exactly as drawn"], "Drafts screens and variants. Designers decide what ships.", "Figma · React · Tailwind", null],
    ["legacy", "Re-engineering", "The old platform rebuilt, one piece at a time.", ["The old code mapped and documented", "Modules moved to a modern stack, piece by piece", "Releases that keep customers running", "AI added where it earns its place"], "Reads the old code and drafts the map and the migration. Engineers review each move.", ".NET · Java · PHP · Node.js", ["/tech-startups/product-and-software-engineering", "Product and software engineering"]],
  ],
  short: {
    product: "Your roadmap, shipped.",
    ai: "Agents and copilots.",
    mobile: "iOS and Android.",
    data: "Pipelines to dashboards.",
    cloud: "Calm releases.",
    qa: "Tests on every change.",
    design: "Screens that explain themselves.",
    legacy: "Old platform, rebuilt.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* Remote teams · What we build: one live sample per box.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the shared bento engine: ic(), tg(), cb(), loopT(), I, RM.
   Box sizes by position: product wide, ai and mobile square, data wide, cloud and qa square, design tall, legacy wide. */
function seq(el,gap,every){var f=el.querySelectorAll('.fade');
 if(RM){f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){f.forEach(function(x){x.classList.remove('on')});f.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},250+i*gap))})},every)}
function ticks(el,gap,every){var c=el.querySelectorAll('.cb'),f=el.querySelectorAll('.fade');
 if(RM){c.forEach(function(x){x.classList.add('on')});f.forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){c.forEach(function(x){x.classList.remove('on')});f.forEach(function(x){x.classList.remove('on')});
  c.forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},450+i*gap))});f.forEach(function(x){T.push(setTimeout(function(){x.classList.add('on')},450+c.length*gap))})},every)}
function bars(el,every){if(RM){el.classList.add('on-v');el.querySelectorAll('.fade').forEach(function(x){x.classList.add('on')});return null}
 return loopT(function(T){el.classList.remove('on-v');el.querySelectorAll('.fade').forEach(function(x){x.classList.remove('on')});T.push(setTimeout(function(){el.classList.add('on-v')},250));
  el.querySelectorAll('.fade').forEach(function(x,i){T.push(setTimeout(function(){x.classList.add('on')},1400+i*500))})},every)}

/* 1 deployment in their cloud (wide): an install into the customer's own cloud, step by step */

/* Each sample shows the piece of work the way a remote team does it: who from Rokkun does it, what AI drafts,
   and who on your side signs it off. who(role) is the Rokkun engineer row; you(t) is your side. */
var PER='<circle cx="7" cy="4.8" r="2.3"/><path d="M2.6 12c.5-2.3 2.3-3.5 4.4-3.5s3.9 1.2 4.4 3.5"/>';
function who(role,c){return '<div class="hd" style="justify-content:flex-start;gap:8px"><span class="ic"><svg viewBox="0 0 14 14">'+PER+'</svg></span><span style="display:flex;flex-direction:column;gap:2px"><span>'+role+'</span><small style="margin:0">'+(c||'Rokkun engineer')+'</small></span></div>'}
function row(a,b,cls){return '<div class="rw'+(cls?' '+cls:'')+'" style="padding:7px 14px;font-size:12px">'+a+(b?'<span class="v">'+b+'</span>':'')+'</div>'}
function you(t){return '<div class="fade" style="padding:8px 14px 12px"><span class="tg ok"><svg viewBox="0 0 12 12">'+I.tick+'</svg>'+t+'</span></div>'}

/* 1 product features (wide): a pull request from your Rokkun engineer, AI-drafted tests, approved by your tech lead */
X.product=['<div class="sm cd" style="width:252px">'+who('Full-stack engineer')+
 row(cb()+'<span>Saved searches, PR #482</span>')+row(cb()+'<span>Tests and notes drafted by AI</span>')+row(cb()+'<span>Reviewed by your tech lead</span>')+
 you('Merged to your main branch')+'</div>',252,196,function(el){return ticks(el,600,6500)}];

/* 2 AI features (square): your AI feature scored on real questions before your product lead signs off */
X.ai=['<div class="sm cd" style="width:208px">'+who('AI engineer')+
 [['Answers scored','ok','Passed'],['Sources cited','ok','Yes'],['Cost per answer','bl','Tracked','act']].map(function(r){return row('<span class="mu">'+r[0]+'</span>',tg(r[1],r[2],r[3]),'fade')}).join('')+
 you('Your product lead signs off')+'</div>',208,196,function(el){return seq(el,550,6500)}];

/* 3 mobile apps (square): the mobile engineer ships one release to both stores */
X.mobile=['<div class="sm cd" style="width:208px">'+who('Mobile engineer')+
 [['iOS 3.2','ok','Submitted'],['Android 3.2','ok','Live'],['UI tests','ok','Passed']].map(function(r){return row('<span class="mu">'+r[0]+'</span>',tg(r[1],r[2]),'fade')}).join('')+
 you('Your QA lead approved')+'</div>',208,196,function(el){return seq(el,550,6500)}];

/* 4 data and analytics (wide): the data engineer's dashboard for your board, sources checked */
X.data=['<div class="sm cd" style="width:248px">'+who('Data engineer')+
 [['Product events','ok','Fresh'],['Stripe revenue','ok','Fresh'],['HubSpot deals','wn','Late','warn']].map(function(r){return row('<span class="mu">'+r[0]+'</span>',tg(r[1],r[2],r[3]),'fade')}).join('')+
 you('Board dashboard ready')+'</div>',248,196,function(el){return seq(el,500,6500)}];

/* 5 cloud and DevOps (square): this week's on-call engineer takes a release out */
X.cloud=['<div class="sm cd" style="width:208px">'+who('DevOps engineer','On call this week')+
 ['Build and tests','Staging','Production'].map(function(s){return row(cb()+'<span>'+s+'</span>')}).join('')+
 you('Released, no downtime')+'</div>',208,196,function(el){return ticks(el,550,6000)}];

/* 6 test automation (square): the QA engineer's tests on the same pull request */
X.qa=['<div class="sm cd" style="width:208px">'+who('QA engineer')+'<div style="padding:8px 14px 2px">'+
 [['Unit',.96],['API',.88],['Web',.74]].map(function(r){return '<div style="display:grid;grid-template-columns:44px 1fr;align-items:center;gap:8px;padding:5px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'</span><span class="bar"><i style="--w:'+r[1]+'"></i></span></div>'}).join('')+
 '</div>'+you('PR #482 ready to merge')+'</div>',208,196,function(el){return bars(el,6000)}];

/* 7 design and front end (tall): the designer takes one screen from idea to shipped, with your PM deciding */
X.design=['<div class="sm cd" style="width:218px">'+who('Product designer')+
 '<div style="padding:10px 14px 4px;font:600 12px/1.3 Inter">New checkout</div>'+
 ['Variants drafted with AI','Tested with five users','Your PM picked one','Built as designed'].map(function(s){return row(cb()+'<span>'+s+'</span>')}).join('')+
 you('Live for every user')+'</div>',218,262,function(el){return ticks(el,550,7000)}];

/* 8 re-engineering (wide): back-end engineers move old modules one at a time, customers unaffected */
X.legacy=['<div class="sm cd" style="width:252px">'+who('Back-end engineers','Rokkun, .NET to Node.js')+
 ['Accounts module moved','Billing module moved','Reports module moved'].map(function(s){return row(cb()+'<span>'+s+'</span>')}).join('')+
 you('Customers unaffected')+'</div>',252,196,function(el){return ticks(el,600,6500)}];
return X;
  },
};
