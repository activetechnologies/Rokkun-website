/* Forward deployment engineering · What we build: the eight boxes and their samples, for ds/st-bento.js.
   A box: key, name, sentence, what we build, where AI helps, often built with, link. A sample: [html, width, height, start(el) -> stop]. */
window.rkBento = {
  ai: "Where AI helps",
  ask: ["/contact", "Talk to a deployment specialist"],
  css: '@media (max-width:599px){.bg>.t.open .t-v{padding-top:48px;box-sizing:border-box}}',
  items: [
    ["env", "Deployment in their cloud", "Your product running in their AWS, Azure, Google Cloud or on their servers.", ["An install kit per environment, written as code", "Private network and on-premises installs", "Upgrades in one step, with a way back", "Health checks their IT team can see"], "Drafts infrastructure code from your setup and their requirements. An engineer reviews every change.", "Terraform · Helm · Kubernetes", ["/tech-startups/devops-and-cloud-engineering", "DevOps and cloud engineering"]],
    ["sso", "Sign-in and access", "Their people sign in the way they already do.", ["SSO with Okta, Entra ID or Google", "Users added and removed automatically", "Roles mapped to their teams"], "Maps their groups to your roles and flags the ones that don’t fit.", "SAML · OIDC · SCIM", null],
    ["review", "Security review", "The questionnaire answered, the deal unblocked.", ["Answers to security questionnaires, from your evidence", "Architecture and data flow documents", "Fixes for what their review finds"], "Drafts answers from your policies and past questionnaires. An engineer checks each one.", "Vanta · Drata · OWASP ZAP", ["/tech-startups/cybersecurity-and-ai-security", "Cybersecurity and AI security"]],
    ["int", "System integrations", "Your product talks to their ERP, CRM and tools.", ["Connectors to SAP, Salesforce, ServiceNow and Workday", "Sync with retries, alerts and an audit trail", "Their own APIs and file drops", "A connector library the next customer reuses"], "Reads their API docs and drafts the connector and its tests.", "REST · Kafka · Airbyte", null],
    ["data", "Data onboarding", "Their history in your product on day one.", ["Imports from their old tools and spreadsheets", "Mapping and clean-up rules", "A check they sign off before go-live"], "Matches their fields to yours and flags records that don’t fit.", "dbt · Airbyte · Python", ["/tech-startups/data-engineering", "Data engineering"]],
    ["custom", "Customer customisations", "What each customer asked for, without forking your product.", ["Workflows, fields and reports for each customer", "Extensions on your product’s plug-in points", "Tests that run them on every upgrade"], "Drafts the extension and its tests from the customer’s request.", "Your SDK · Webhooks · Feature flags", ["#loop", "See how requests are sorted"]],
    ["ai", "Your AI on their data", "AI features that stay accurate on their documents and rules.", ["Search tuned to their documents and permissions", "Test sets from their real questions", "Their choice of model, private if data can’t leave", "Answers checked before every go-live"], "Scores answers on their questions in minutes. Engineers set the bar and review every miss.", "LangGraph · Ragas · vLLM", ["/tech-startups/ai-engineering", "AI engineering"]],
    ["run", "Run, upgrade and support", "Every customer on the latest version, watched day and night.", ["Monitoring for each customer environment", "Upgrades rolled out customer by customer", "Second-line support with your team", "Runbooks for every environment"], "Groups alerts and tickets across customers and drafts the fix.", "Datadog · PagerDuty · Argo CD", null],
  ],
  short: {
    env: "Their cloud or servers.",
    sso: "Their sign-in, their roles.",
    review: "The deal unblocked.",
    int: "ERP, CRM and APIs.",
    data: "Their history on day one.",
    custom: "Built their way.",
    ai: "Accurate on their data.",
    run: "Watched day and night.",
  },
  samples: function (kit) {
var I = kit.I, RM = kit.RM, ic = kit.ic, tg = kit.tg, cb = kit.cb, loopT = kit.loopT, X = {};
/* Forward deployment engineering · What we build: one live sample per box.
   X.key=[html, natural width, natural height, start(el) -> stop]. Helpers from the shared bento engine: ic(), tg(), cb(), loopT(), I, RM.
   Box sizes by position: env wide, sso and review square, int wide, data and pilot square, ai tall, run wide. */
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
X.env=['<div class="sm cd" style="width:252px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('lock')+'Hospital network</span><small>their Azure</small></div>'+
 ['Private network','Cluster and database','Your product, v4.2','Health checks for their IT'].map(function(s){return '<div class="rw" style="padding:7px 14px;font-size:12px">'+cb()+'<span>'+s+'</span></div>'}).join('')+
 '<div style="padding:8px 14px 12px"><span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Live in their cloud</span></div></div>',252,196,function(el){return ticks(el,550,6500)}];

/* 2 sign-in and access (square): their SSO, their groups mapped to your roles */
X.sso=['<div class="sm cd" style="width:208px"><div class="hd">Sign-in<small>Okta</small></div>'+
 [['Finance team','Admin'],['Ops team','Editor'],['Contractors','Viewer']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg('bl',r[1],'users')+'</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px" class="fade"><span class="tg ok"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Users sync daily</span></div></div>',208,170,function(el){return seq(el,500,6500)}];

/* 3 security review (square): the questionnaire, answers going to ready */
X.review=['<div class="sm cd" style="width:208px"><div class="hd">Security review<small>their form</small></div>'+
 [['Where data is kept'],['Who can access it'],['Encryption'],['Incident response']].map(function(r){return '<div class="rw" style="font-size:12px;padding:7px 12px">'+cb()+'<span>'+r[0]+'</span></div>'}).join('')+
 '</div>',208,176,function(el){return ticks(el,500,6000)}];

/* 4 integrations with their systems (wide): your product wired to their systems */
X.int=['<div class="sm cd" style="width:248px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('plug')+'Connectors</span><small>reusable</small></div>'+
 [['SAP · orders','ok','Synced','tick'],['Salesforce · accounts','ok','Synced','tick'],['ServiceNow · tickets','ok','Synced','tick'],['Their API · prices','bl','Mapping','swap']].map(function(r){return '<div class="rw fade" style="padding:7px 14px;font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[1],r[2],r[3])+'</span></div>'}).join('')+
 '</div>',248,182,function(el){return seq(el,450,6500)}];

/* 5 data onboarding (square): their history matched to your fields */
X.data=['<div class="sm cd" style="width:208px"><div class="hd">Import<small>their old tool</small></div><div style="padding:8px 12px 4px">'+
 [['Matched',.94],['Cleaned',.8],['Signed off',.7]].map(function(r){return '<div style="display:grid;grid-template-columns:72px 1fr;align-items:center;gap:8px;padding:6px 0;font:500 12px/1 Inter"><span class="mu">'+r[0]+'</span><span class="bar"><i style="--w:'+r[1]+'"></i></span></div>'}).join('')+
 '</div><div class="rw fade" style="font-size:12px;border-bottom:0"><span class="mu">Odd records</span><span class="v">'+tg('wn','To review','warn')+'</span></div></div>',208,160,function(el){return bars(el,6000)}];

/* 6 customer customisations (square): one customer's asks built as extensions, every one passing on upgrade */
X.custom=['<div class="sm cd" style="width:208px"><div class="hd">Hotel group<small>extensions</small></div>'+
 [['Loyalty tiers','ok','Live'],['Refund approval','ok','Live'],['Night audit report','bl','Building','swap']].map(function(r){return '<div class="rw fade" style="font-size:12px"><span class="mu">'+r[0]+'</span><span class="v">'+tg(r[1],r[2],r[3])+'</span></div>'}).join('')+
 '<div style="padding:8px 12px 12px;font:500 12px/1.4 Inter;color:#56627A" class="fade">Core product: v4.2, unchanged.</div></div>',208,170,function(el){return seq(el,500,6500)}];

/* 7 your AI on their data (tall): their questions scored before go-live */
X.ai=['<div class="sm cd" style="width:218px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('spark')+'Test set</span><small>their files</small></div>'+
 '<div style="padding:12px 14px 6px;font:500 12px/1.3 Inter;color:#56627A">Scored on their documents</div><div style="padding:0 14px 6px">'+
 [['Correct',.93,'93%'],['From their files',.97,'97%'],['Made up',.02,'2%']].map(function(r,i){return '<div style="padding:6px 0;font:500 12px/1 Inter"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><span class="mu">'+r[0]+'</span><b>'+r[2]+'</b></div><span class="bar"><i style="--w:'+r[1]+(i==2?';background:#FFC44D':'')+'"></i></span></div>'}).join('')+
 '</div><div class="rw fade" style="font-size:12px"><span class="mu">Permissions</span><span class="v">'+tg('ok','Respected')+'</span></div>'+
 '<div class="rw fade" style="font-size:12px;border-bottom:0"><span class="mu">Go-live</span><span class="v">'+tg('bl','Ready','tick')+'</span></div></div>',218,262,function(el){return bars(el,7000)}];

/* 8 run, upgrade and support (wide): an upgrade rolling out customer by customer */
X.run=['<div class="sm cd" style="width:252px"><div class="hd"><span style="display:flex;align-items:center;gap:8px">'+ic('act')+'Upgrade to v4.3</span><small>by customer</small></div>'+
 ['Freight forwarder','Hotel group','Regional bank'].map(function(s){return '<div class="rw" style="padding:7px 14px;font-size:12px">'+cb()+'<span>'+s+'</span><span class="v mu">healthy</span></div>'}).join('')+
 '<div style="padding:8px 14px 12px"><span class="tg ok fade"><svg viewBox="0 0 12 12">'+I.tick+'</svg>Every customer on v4.3</span></div></div>',252,170,function(el){return ticks(el,600,6500)}];
return X;
  },
};
